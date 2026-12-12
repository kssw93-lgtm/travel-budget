import table from '../../../data/rates/rates-current.json';
import type { RatesPayload } from '../types';

/** 기준일이 이 일수를 넘으면 화면에 "자동 갱신이 멈췄다"는 경고를 띄운다(자동화가 도는데도 이 값이면 원자료 문제) */
export const STALE_DAYS = 14;

/** 기준일(YYYY-MM-DD)로부터 지난 일수. 읽을 수 없는 값이면 null */
export function ratesAgeDays(asOf: string, now: number = Date.now()): number | null {
  const t = Date.parse(`${asOf}T00:00:00Z`);
  return Number.isNaN(t) ? null : Math.floor((now - t) / 86_400_000);
}

/** 이 환율표를 낡은 값으로 봐야 하는지. 기준일이 14일을 넘으면 true */
export function isRatesStale(asOf: string, stale = false, now: number = Date.now()): boolean {
  const age = ratesAgeDays(asOf, now);
  return stale || (age !== null && age > STALE_DAYS);
}

/**
 * 조사해서 고정한 환율표(외부 API 를 부르지 않는다). 원자료와 출처는 data/rates/ 에 있고
 * scripts/rates-update.mjs 가 매일 새로 만든다. 화면은 rates-current.json 만 읽는다.
 * ECB 기준환율(1 EUR 당)을 1 USD 기준으로 나누고, ECB 에 없는 통화는 1 USD 당 값을 그대로 쓴다.
 */
export function staticRates(now: number = Date.now()): RatesPayload {
  const usdPerEur = table.ecb.perEUR.USD;
  const rates: Record<string, number> = { USD: 1, EUR: 1 / usdPerEur };
  for (const [code, perEur] of Object.entries(table.ecb.perEUR)) if (code !== 'USD') rates[code] = perEur / usdPerEur;
  for (const [code, v] of Object.entries(table.perUSD)) rates[code] = v.rate;
  return {
    base: 'USD',
    rates,
    asOf: table.asOf,
    fetchedAt: `${table.researchedAt}T00:00:00Z`,
    source: { id: 'research', name: 'ECB reference rates & official sources', url: table.ecb.url },
    stale: isRatesStale(table.asOf, false, now),
  };
}

export const STATIC_RATES: RatesPayload = staticRates();
export const supportedCurrencyCount = Object.keys(STATIC_RATES.rates).length;
