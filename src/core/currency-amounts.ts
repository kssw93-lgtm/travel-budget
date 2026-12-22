import { convert, formatMoney } from './money';
import { STATIC_RATES } from './rates/static';

/** 여행에서 자주 묻는 금액: 100달러·1만 엔 등이 원화로 얼마인지 */
export const CONVERSION_ROWS = [
  { amount: 100, currency: 'USD' },
  { amount: 100, currency: 'EUR' },
  { amount: 10000, currency: 'JPY' },
  { amount: 100, currency: 'GBP' },
  { amount: 1000, currency: 'THB' },
  { amount: 1000000, currency: 'VND' },
] as const;

/** 반대로 10만 원·50만 원이 주요 외화로 얼마인지 */
export const REVERSE_ROWS = [100000, 500000] as const;
export const REVERSE_CURRENCIES = ['USD', 'JPY', 'EUR'] as const;

/** 환전 가이드 표: 현지 금액 → 기준 통화(기본 원화, zh-TW 는 TWD) */
export function conversionRows(locale: string, target = 'KRW'): Array<{ from: string; to: string }> {
  return CONVERSION_ROWS.map(({ amount, currency }) => {
    const converted = convert(amount, currency, target, STATIC_RATES);
    return { from: formatMoney(amount, currency, locale), to: converted === null ? '–' : formatMoney(converted, target, locale) };
  });
}

/** 환전 가이드 표: 기준 통화 → 주요 외화 */
export function reverseRows(locale: string, base = 'KRW'): Array<{ from: string; to: string }> {
  const amounts = base === 'TWD' ? [10000, 50000] : REVERSE_ROWS;
  return amounts.map((amount) => ({
    from: formatMoney(amount, base, locale),
    to: REVERSE_CURRENCIES.map((code) => {
      const value = convert(amount, base, code, STATIC_RATES);
      return value === null ? null : formatMoney(value, code, locale);
    })
      .filter((value): value is string => value !== null)
      .join(' · '),
  }));
}
