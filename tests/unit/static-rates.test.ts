import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { STATIC_RATES, isRatesStale, ratesAgeDays, supportedCurrencyCount } from '../../src/core/rates/static';
import { COMMON_CURRENCIES } from '../../src/ui/currencies';
import { ko } from '../../src/i18n/ko';
import { en } from '../../src/i18n/en';

/**
 * 환율표는 scripts/rates-update.mjs 가 매일 새로 만든다. 그래서 값·기준일을 고정하지 않고
 * "형식·구조·상식 범위·도시 통화 누락 없음"만 검사한다(자동 갱신 때 테스트를 고칠 필요가 없게).
 */
describe('조사 고정 환율표', () => {
  const r = STATIC_RATES.rates;

  it('통화 목록의 모든 통화가 양수 환율로 들어 있다', () => {
    for (const code of COMMON_CURRENCIES) expect(r[code], code).toBeGreaterThan(0);
    expect(r.USD).toBe(1);
  });

  it('도시가 쓰는 통화가 모두 표에 있다(환산 불가 도시 없음)', () => {
    const cities = JSON.parse(readFileSync('src/data/generated/cities.json', 'utf8')) as Array<{ currency: string; id: string }>;
    const missing = [...new Set(cities.map((c) => c.currency))].filter((code) => !(r[code]! > 0));
    expect(missing).toEqual([]);
    expect(r.MAD, '마라케시(MAD)').toBeGreaterThan(0);
    expect(supportedCurrencyCount).toBe(Object.keys(r).length);
  });

  it('교차 확인: 원/달러는 상식 범위 안, 홍콩달러는 연동 범위 안, 마카오는 홍콩달러×1.03, 고정 환율 통화는 고정값', () => {
    expect(r.KRW!, 'USD/KRW').toBeGreaterThan(800);
    expect(r.KRW!, 'USD/KRW').toBeLessThan(2500);
    expect(Math.abs(r.MOP! / (r.HKD! * 1.03) - 1)).toBeLessThan(0.005);
    expect(r.HKD!).toBeGreaterThanOrEqual(7.75);
    expect(r.HKD!).toBeLessThanOrEqual(7.85);
    expect(r.AED).toBe(3.6725);
    expect(r.SAR).toBe(3.75);
  });

  it('기준일·출처가 붙어 있고 형식이 맞다', () => {
    expect(STATIC_RATES.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(STATIC_RATES.fetchedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(STATIC_RATES.source.url).toMatch(/^https:\/\/www\.ecb\.europa\.eu\//);
    expect(STATIC_RATES.stale).toBe(false);
  });

  it('기준일이 14일을 넘으면 낡은 값으로 본다', () => {
    const asOf = '2026-01-01';
    const day = 86_400_000;
    const at = (addDays: number) => Date.parse(`${asOf}T00:00:00Z`) + addDays * day;
    expect(ratesAgeDays(asOf, at(0))).toBe(0);
    expect(isRatesStale(asOf, false, at(10))).toBe(false);
    expect(isRatesStale(asOf, false, at(14))).toBe(false);
    expect(isRatesStale(asOf, false, at(15))).toBe(true);
    expect(isRatesStale(asOf, true, at(0))).toBe(true);
  });

  it('화면 문구의 통화 수가 실제 표와 같다', () => {
    expect(ko.meta.description).toContain(`${supportedCurrencyCount}개 통화`);
    expect(en.meta.description).toContain(`${supportedCurrencyCount} currencies`);
  });
});
