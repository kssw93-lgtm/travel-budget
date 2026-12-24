import { describe, expect, it } from 'vitest';
import { guidePageMeta, type GuideData } from '../../scripts/guide-pages';
import { cities, dataDate, dataMeta, extras, foods, memos, samples } from '../../src/data';
import { cityGuide } from '../../src/core/guide';
import { STATIC_RATES } from '../../src/core/rates/static';
import { CITY_INTROS } from '../../src/data/city-intros';
import { CITY_SEO_COPY } from '../../src/data/city-seo';
import { INDEXED_CITY_IDS } from '../../src/core/index-policy';
import type { City, Range } from '../../src/core/types';

/**
 * 제목·메타 설명에 숫자를 적은 도시(코타키나발루·울란바토르)의 약속이 실제 표본과 어긋나지 않는지 본다.
 * 환율이 조금 움직여도 통과하도록 6% 허용하고, 표본이 크게 바뀌면 실패해 문구를 고치게 한다.
 */
const data: GuideData = { cities, samples, foods, extras, memos, refDate: dataMeta.date || dataDate, updated: dataDate };
const TOLERANCE = 0.06;

const cityById = (id: string): City => {
  const city = cities.find((c) => c.id === id);
  if (!city) throw new Error(`도시 없음: ${id}`);
  return city;
};

/** 원화 금액으로 바꾼다(빌드·화면과 같은 환율표) */
const toKrw = (value: number, currency: string): number => {
  const from = STATIC_RATES.rates[currency];
  const to = STATIC_RATES.rates.KRW;
  if (!from || !to) throw new Error(`환율 없음: ${currency}`);
  return (value / from) * to;
};

/** '5만8천', '6만', '23만', '8,000원', '370원' 같은 표기를 숫자로 읽는다 */
function amountsIn(text: string): number[] {
  const out: number[] = [];
  const pattern = /(?:(\d[\d,]*(?:\.\d+)?)만)?\s*(?:(\d[\d,]*)천)?\s*(?:(\d[\d,]*)원)?/g;
  const stripped = text.replace(/\d[\d,]*\s*(?:MYR|MNT|USD|JPY|EUR)/g, ' ').replace(/(\d+(?:\.\d+)?)~(?=[\d.]+만원)/g, '$1만원~');
  for (const match of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?만(?:\s*\d[\d,]*천)?|\d[\d,]*천|\d[\d,]*원)/g)) {
    const token = match[0];
    const part = new RegExp(pattern.source).exec(token);
    if (!part) continue;
    const toNumber = (v: string | undefined) => Number((v ?? '').replace(/,/g, ''));
    const man = toNumber(part[1]);
    const cheon = toNumber(part[2]);
    const won = toNumber(part[3]);
    const total = man * 10_000 + cheon * 1_000 + won;
    if (total > 0) out.push(total);
  }
  return out;
}

const expectCredible = (text: string, label: string, expected: number) => {
  const values = amountsIn(text);
  const close = values.some((v) => Math.abs(v - expected) / expected <= TOLERANCE);
  expect(close, `${label}: ${Math.round(expected).toLocaleString()}원 근처 값이 문구에 없다 → ${text}`).toBe(true);
};

const perDayAndTrip = (city: City) => {
  const localFoodIds = foods.filter((food) => food.cityId === city.id).flatMap((food) => food.linkedPriceIds);
  const g = cityGuide(city, samples, data.refDate, extras, localFoodIds);
  const std = g.styles.find((x) => x.style === 'standard');
  const perDay: Range | undefined = std?.perDay ?? undefined;
  const days = CITY_INTROS[city.id]?.d[1];
  const trip = perDay && days ? { min: perDay.min * days, max: perDay.max * days } : null;
  const meal = g.prices.find((p) => p.basket === 'meal');
  const ride = g.prices.find((p) => p.basket === 'ride');
  return { perDay, trip, meal, ride, attractions: g.attractions };
};

describe('도시 가이드 제목·설명', () => {
  it('코타키나발루: 물가·1일 경비·3박 4일 총액이 표본과 맞는다', () => {
    const city = cityById('kota-kinabalu');
    const meta = guidePageMeta(city, data);
    const { perDay, trip, attractions } = perDayAndTrip(city);
    expect(meta.title).toContain('코타키나발루 물가');
    expect(meta.title).toContain('3박 4일');
    expect(perDay && trip).toBeTruthy();
    expectCredible(meta.title, '제목 3박 4일 총액', toKrw(trip!.min, city.currency));
    expectCredible(meta.description, '1일 최소', toKrw(perDay!.min, city.currency));
    expectCredible(meta.description, '1일 최대', toKrw(perDay!.max, city.currency));
    expectCredible(meta.description, '3박 4일 최소', toKrw(trip!.min, city.currency));
    expectCredible(meta.description, '3박 4일 최대', toKrw(trip!.max, city.currency));
    for (const name of ['툰쿠 압둘 라만 해양공원', '키나발루 공원']) {
      const found = attractions.find((a) => a.adult.sample.nameKo.includes(name));
      expect(found, `${name} 표본 없음`).toBeTruthy();
      expectCredible(meta.description, `${name} 입장료`, toKrw(found!.adult.sample.min, city.currency));
    }
  });

  it('울란바토르: 몽골 여행 비용·1일 경비·5박 6일 총액이 표본과 맞는다', () => {
    const city = cityById('ulaanbaatar');
    const meta = guidePageMeta(city, data);
    const { perDay, trip, ride, attractions } = perDayAndTrip(city);
    expect(meta.title).toContain('몽골 여행 비용');
    expect(meta.title).toContain('울란바토르');
    expect(meta.title).toContain('5박 6일');
    expect(perDay && trip && ride).toBeTruthy();
    expectCredible(meta.title, '제목 5박 6일 총액', toKrw(trip!.min, city.currency));
    expectCredible(meta.description, '1일 최소', toKrw(perDay!.min, city.currency));
    expectCredible(meta.description, '1일 최대', toKrw(perDay!.max, city.currency));
    expectCredible(meta.description, '5박 6일 최소', toKrw(trip!.min, city.currency));
    expectCredible(meta.description, '5박 6일 최대', toKrw(trip!.max, city.currency));
    expectCredible(meta.description, '시내버스 1회', toKrw(ride!.median, city.currency));
    const museum = attractions.find((a) => a.adult.sample.nameKo.includes('칭기즈칸 국립박물관'));
    expect(museum, '칭기즈칸 박물관 표본 없음').toBeTruthy();
    expectCredible(meta.description, '칭기즈칸 박물관 입장료', toKrw(museum!.adult.sample.min, city.currency));
  });

  it('제목·설명에 화면이 채우지 못하는 자리표시자가 없다', () => {
    // city-seo 는 빌드(서버)와 화면(React, meta.ts)이 같은 문장을 쓴다.
    // 화면은 {city} 만 채우므로 다른 자리표시자를 두면 제목에 그대로 노출된다.
    for (const [cityId, langs] of Object.entries(CITY_SEO_COPY)) {
      for (const [lang, copy] of Object.entries(langs)) {
        for (const text of [copy?.title ?? '', copy?.description ?? '']) {
          const tokens = [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
          expect(tokens.every((token) => token === 'city'), `${cityId}/${lang}: ${text}`).toBe(true);
        }
      }
    }
  });

  it('핵심 도시 30곳 한국어 제목·설명에 표본 금액이 있다', () => {
    for (const id of INDEXED_CITY_IDS) {
      const city = cityById(id);
      const meta = guidePageMeta(city, data);
      const { perDay, trip } = perDayAndTrip(city);
      expect(perDay && trip, id).toBeTruthy();
      expectCredible(meta.title, `${id} 제목 총액`, toKrw(trip!.min, city.currency));
      expectCredible(meta.description, `${id} 설명 1일 최소`, toKrw(perDay!.min, city.currency));
      const body = meta.title.replace(/ — .*$/, '');
      expect(body.length, `${id}: ${body}`).toBeLessThanOrEqual(45);
    }
  }, 30_000);

  it('한국어 제목은 검색 결과에서 잘리지 않을 길이로 둔다', () => {
    for (const id of ['kota-kinabalu', 'ulaanbaatar']) {
      const meta = guidePageMeta(cityById(id), data);
      // 브랜드 꼬리표(" — 여행 경비 계산기")를 빼고 본문 제목만 본다
      const body = meta.title.replace(/ — .*$/, '');
      expect(body.length, `${id}: ${body}`).toBeLessThanOrEqual(45);
    }
  });
});
