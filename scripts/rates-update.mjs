#!/usr/bin/env node
/**
 * 환율 고정표 자동 갱신. GitHub Actions(.github/workflows/rates.yml)가 매일 08:30 KST 에 돌린다.
 *
 * 1) ECB 일일 기준환율 XML(공식·키 없음)에서 1 EUR 당 값 29개를 받는다.
 * 2) ECB 가 고시하지 않는 통화(TWD·VND·AED·SAR·MOP·MNT·LAK·KZT·UZS·GEL·EGP·MAD)는
 *    ExchangeRate-API 무료 엔드포인트의 1 USD 당 시장 환율로 채우고 통화별 name 에 출처를 구분해 적는다.
 *    MOP 는 ECB EUR/HKD 와 AMCM 의 고정 관계(HKD 1 = MOP 1.03)로 교차 계산하고 시장 값과 대조한다.
 * 3) 상식 범위·고정 환율·전일 대비 변동폭·도시 통화 누락을 검증한다.
 * 4) 기준일이 지금 표와 같으면(주말·공휴일) 아무것도 쓰지 않고 끝낸다.
 *
 * 쓰는 파일: data/rates/rates-<기준일>.json(기록) 과 data/rates/rates-current.json(화면이 쓰는 표).
 * 사용: node scripts/rates-update.mjs [--force]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RATES_DIR = `${root}/data/rates`;
const CURRENT = `${RATES_DIR}/rates-current.json`;
const ECB_DAILY = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';
const ECB_PAGE = 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html';
const ER_API = 'https://open.er-api.com/v6/latest/USD';
const ER_API_DOC = 'https://www.exchangerate-api.com/docs/free';
const AMCM_PEG = 'https://cdn.amcm.gov.mo/uploads/media/research_and_stats/annual_reports/2024/annual_report_2024_en_web.pdf';
const force = process.argv.includes('--force');

/** ECB 표에 없는 통화: 1 USD 당 값과 한국어 설명 */
const EXTRA = {
  AED: { label: '아랍에미리트 디르함', note: 'UAE 중앙은행 고정 환율(3.6725 AED/USD)' },
  EGP: { label: '이집트 파운드', note: '이집트 중앙은행 시장 환율' },
  GEL: { label: '조지아 라리', note: '조지아 국립은행 공식 환율' },
  KZT: { label: '카자흐스탄 텡게', note: '카자흐스탄 국립은행 공식 시장 환율' },
  LAK: { label: '라오스 킵', note: '라오스 중앙은행 기준환율' },
  MAD: { label: '모로코 디르함', note: '모로코 중앙은행(Bank Al-Maghrib) 기준 시장 환율' },
  MNT: { label: '몽골 투그릭', note: '몽골 중앙은행 공식 환율' },
  MOP: { label: '마카오 파타카', note: 'ECB EUR/HKD 와 AMCM 고정 관계(HKD 1 = MOP 1.03)로 교차 계산' },
  SAR: { label: '사우디 리얄', note: 'SAMA 고정 환율(3.7500 SAR/USD)' },
  TWD: { label: '대만 달러', note: '대만 중앙은행 은행간 환율' },
  UZS: { label: '우즈베키스탄 숨', note: '우즈베키스탄 중앙은행 공식 환율' },
  VND: { label: '베트남 동', note: '베트남 중앙은행(NHNN) 평균 은행간 환율' },
};

/** 상식 범위(1 USD 당). 이 범위를 벗어나면 수집 오류로 보고 실패한다 */
const SANITY = {
  KRW: [900, 2200],
  JPY: [80, 250],
  EUR: [0.6, 1.6],
  GBP: [0.5, 1.4],
  TWD: [20, 50],
  VND: [15000, 45000],
  IDR: [10000, 25000],
};
/** 고정 환율 통화: 값이 이 비율 안에서 움직여야 한다 */
const PEGS = { AED: [3.6725, 0.002], SAR: [3.75, 0.01], MOP: [null, 0.01] };
/** 하루 최대 변동 허용치(이보다 크면 원자료 오류로 보고 실패) */
const MAX_DAILY_MOVE = 0.1;

const fail = (message) => {
  console.error(`::error::${message}`);
  process.exitCode = 1;
  throw new Error(message);
};

async function get(url, kind = 'text') {
  const res = await fetch(url, { headers: { 'user-agent': 'howmuchthere-rates/1.0 (+https://howmuchthere.com)' }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${url} HTTP ${res.status}`);
  return kind === 'json' ? res.json() : res.text();
}

/** 1 EUR 당 ECB 값 → 1 USD 당 값 */
function usdRates(perEUR) {
  const usdPerEur = perEUR.USD;
  const out = { USD: 1, EUR: 1 / usdPerEur };
  for (const [code, perEur] of Object.entries(perEUR)) if (code !== 'USD') out[code] = perEur / usdPerEur;
  return out;
}

const cityCurrencies = () => {
  const cities = JSON.parse(readFileSync(`${root}/src/data/generated/cities.json`, 'utf8'));
  return [...new Set(cities.map((c) => c.currency))].sort();
};

const xml = await get(ECB_DAILY);
const date = /time='(\d{4}-\d{2}-\d{2})'/.exec(xml)?.[1];
if (!date) fail('ECB 기준일을 찾지 못했습니다');
const perEUR = {};
for (const [, code, rate] of xml.matchAll(/currency='([A-Z]{3})' rate='([0-9.]+)'/g)) perEUR[code] = Number(rate);
if (!perEUR.USD || Object.keys(perEUR).length < 25) fail(`ECB 통화 수가 예상과 다릅니다(${Object.keys(perEUR).length}개)`);

const previous = existsSync(CURRENT) ? JSON.parse(readFileSync(CURRENT, 'utf8')) : null;
if (!force && previous?.asOf === date) {
  console.log(`기준일 ${date} 은 이미 반영돼 있습니다. 갱신하지 않습니다.`);
  process.exit(0);
}

const er = await get(ER_API, 'json');
if (er.result !== 'success' || !er.rates) fail('ExchangeRate-API 응답 오류');
const erDate = Number.isNaN(Date.parse(er.time_last_update_utc ?? '')) ? null : new Date(er.time_last_update_utc).toISOString().slice(0, 10);
if (!erDate) fail('ExchangeRate-API 기준일을 찾지 못했습니다');

// 원자료가 앞뒤로 어긋나면(ECB 보다 너무 오래된 시장 값) 표시하지 않는다
const dayGap = (a, b) => Math.abs((Date.parse(a) - Date.parse(b)) / 86400000);
if (dayGap(erDate, date) > 3) fail(`ExchangeRate-API 기준일(${erDate})이 ECB 기준일(${date})과 ${dayGap(erDate, date)}일 차이납니다`);

const ratesEcb = usdRates(perEUR);
const hkdPerUsd = ratesEcb.HKD;
const perUSD = {};
const problems = [];
for (const [code, meta] of Object.entries(EXTRA)) {
  const market = er.rates[code];
  if (!(typeof market === 'number' && market > 0)) {
    problems.push(`${code} 값을 받지 못했습니다`);
    continue;
  }
  if (code === 'MOP') {
    const pegged = hkdPerUsd * 1.03;
    if (Math.abs(market / pegged - 1) > PEGS.MOP[1]) problems.push(`MOP 고정 관계 이탈(시장 ${market}, 계산 ${pegged.toFixed(4)})`);
    perUSD[code] = {
      rate: Math.round(pegged * 1e8) / 1e8,
      url: `${ECB_PAGE}; ${AMCM_PEG}`,
      date,
      name: `${meta.label} — ${meta.note} (ECB EUR/HKD ${ratesEcb.HKD.toFixed(4)}, EUR/USD ${perEUR.USD})`,
    };
    continue;
  }
  perUSD[code] = {
    rate: Math.round(market * 1e6) / 1e6,
    url: ER_API_DOC,
    date: erDate,
    name: `${meta.label} — ECB 미고시 통화, ${meta.note} (ExchangeRate-API 시장 환율)`,
  };
}
if (problems.length) fail(problems.join(' / '));

const rates = { ...ratesEcb, ...Object.fromEntries(Object.entries(perUSD).map(([code, v]) => [code, v.rate])) };

// 도시 통화가 하나라도 빠지면 계산기에서 그 도시만 환산이 안 되므로 실패로 막는다
const missing = cityCurrencies().filter((code) => !(rates[code] > 0));
if (missing.length) fail(`도시가 쓰는 통화가 표에 없습니다: ${missing.join(', ')}`);

for (const [code, [min, max]] of Object.entries(SANITY)) {
  if (!(rates[code] >= min && rates[code] <= max)) fail(`${code} 값 ${rates[code]} 이 상식 범위(${min}~${max})를 벗어났습니다`);
}
for (const [code, [fixed, tolerance]] of Object.entries(PEGS)) {
  if (code === 'MOP' || fixed === null) continue;
  if (Math.abs(rates[code] / fixed - 1) > tolerance) fail(`${code} 고정 환율(${fixed})과 ${((rates[code] / fixed - 1) * 100).toFixed(2)}% 차이납니다`);
}
// ECB 와 시장 값이 크게 어긋나면 어느 한쪽이 오염된 것이므로 실패한다
if (Math.abs((rates.KRW / er.rates.KRW) - 1) > 0.02) fail(`USD/KRW 교차 확인 실패(ECB ${rates.KRW.toFixed(2)}, 시장 ${er.rates.KRW.toFixed(2)})`);

if (previous?.ecb?.perEUR) {
  const before = usdRates(previous.ecb.perEUR);
  const moved = Object.entries(rates)
    .filter(([code, v]) => before[code] > 0 && Math.abs(v / before[code] - 1) > MAX_DAILY_MOVE)
    .map(([code, v]) => `${code} ${before[code]}→${v}`);
  if (moved.length) fail(`전일 대비 10% 넘게 움직인 통화가 있습니다: ${moved.join(', ')}`);
}

const out = {
  asOf: date,
  researchedAt: new Date().toISOString().slice(0, 10),
  note:
    `${date} ECB 기준환율 ${Object.keys(perEUR).length}개를 원값 그대로 보존하고, ECB 표에 없는 ${Object.keys(perUSD).length}개 통화는 ` +
    'ExchangeRate-API 무료 엔드포인트의 1 USD 당 시장 환율로 채웠다. 사이트 표시값은 1 USD 기준이며 EUR 는 EUR/USD 의 역수다. ' +
    '자동 갱신 스크립트(scripts/rates-update.mjs)가 만든 파일이며, 환율은 예산 참고값이라 실제 환전 매매율·수수료와 다를 수 있다.',
  ecb: {
    name: 'European Central Bank euro foreign exchange reference rates',
    url: ECB_PAGE,
    date,
    perEUR,
  },
  perUSD,
};

writeFileSync(`${RATES_DIR}/rates-${date}.json`, `${JSON.stringify(out, null, 2)}\n`);
writeFileSync(CURRENT, `${JSON.stringify(out, null, 2)}\n`);

const archive = readdirSync(RATES_DIR).filter((f) => /^rates-\d{4}-\d{2}-\d{2}\.json$/.test(f));
console.log(`환율 갱신: 기준일 ${date} · 통화 ${Object.keys(rates).length}개 · 기록 ${archive.length}개`);
console.log(`  USD/KRW ${rates.KRW.toFixed(2)}원 · 1엔 ${(rates.KRW / rates.JPY).toFixed(2)}원 · 1유로 ${(rates.KRW / rates.EUR).toFixed(2)}원`);
