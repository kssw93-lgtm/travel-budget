import { estimateTrip } from './estimate';
import { STATIC_RATES } from './rates/static';
import { cityRows } from './city-rows';
import { priceGuide } from './price-guide';
import { selectUsable } from './pool';
import type { City, ExtraSample, PriceSample, Range } from './types';

/** 도시별 비교 조건: 성인 1명, 3박 4일, 일반형(보통). 계산기와 같은 엔진·같은 표본으로 계산한다 */
export const COMPARE_TRIP = { nights: 3, adults: 1, children: 0, style: 'standard' as const };

/** 189개 공개 도시의 1인 1일 경비(USD 환산) 중앙값과 비교한 물가 등급. 비교표·도시 가이드의 배지에 쓴다 */
export type PriceGrade = 'budget' | 'moderate' | 'expensive';

export interface CompareRow {
  city: City;
  /** 1인 1일 현지 체류비(외식·현지 교통·예비비, 현지 통화) */
  perDay: Range;
  /** 대표 한 끼 메뉴 가격 중앙값(현지 통화, 세금·팁 가산 전) */
  meal: number | null;
  /** 대중교통 1회 요금 중앙값(현지 통화) */
  ride: number | null;
  /** 공식 가격 표본에서 확인한 커피·카페 음료 가격 범위(현지 통화). 용량·상품이 같다는 뜻은 아님 */
  coffee: Range | null;
  /** 공식 가격 표본에서 확인한 생수 가격 범위(현지 통화). 용량이 같다는 뜻은 아님 */
  bottledWater: Range | null;
  /** 전체 도시 중앙값 대비 물가 등급(1인 1일 경비 USD 환산 중앙값 기준, 하위 1/3·중간 1/3·상위 1/3) */
  grade?: PriceGrade;
  /** 등급을 매긴 전체 도시 1인 1일 경비(USD) 중앙값 */
  globalMedianUsd?: number;
  /** 1인 1일 경비(USD 환산)가 싼 순서로 몇 번째인지(1부터). 가이드의 물가 요약에 쓴다 */
  rankUsd?: number;
  /** 순위를 매긴 도시 수 */
  countUsd?: number;
}

const EXAMPLE_PATTERNS = {
  coffee: /coffee|café|cafe|latte|espresso|cappuccino|americano|flat white|mocha|cold brew|drip coffee|brewed coffee|아메리카노|커피|라떼|에스프레소|카푸치노|콜드브루|플랫화이트|モカ|コーヒー|カフェラテ|エスプレッソ|フラットホワイト/i,
  bottledWater: /bottled water|mineral water|water bottle|생수|미네랄워터|ミネラルウォーター/i,
} as const;

/** 같은 나라 표본을 포함한 현지 가격 예시 범위. 다른 용량·상품 간 가격 분포임을 UI에서 안내한다. */
function exampleRange(city: City, samples: PriceSample[], pattern: RegExp): Range | null {
  const pool = selectUsable(cityRows(city, samples).rows.filter((row) =>
    row.usable && row.audience === 'adult' && row.basket === 'snack' &&
    pattern.test(`${row.sample.nameKo} ${row.sample.nameEn} ${row.sample.nameJa ?? ''}`),
  ));
  const unique = new Map(pool.map((row) => [row.productKey, row.sample]));
  const prices = [...unique.values()].slice(0, 5);
  return prices.length
    ? { min: Math.min(...prices.map((sample) => sample.min)), max: Math.max(...prices.map((sample) => sample.max)) }
    : null;
}

/** 공개 도시 전체의 비교표. 계산할 수 없는 도시는 빠진다 */
export function costComparison(cities: City[], samples: PriceSample[], extras: ExtraSample[], refDate: string): CompareRow[] {
  const out: CompareRow[] = [];
  for (const city of cities) {
    const e = estimateTrip({ cityId: city.id, visitDate: refDate, ...COMPARE_TRIP }, city, samples, extras);
    if (!e.total) continue;
    const pg = priceGuide(city, samples);
    out.push({
      city,
      perDay: { min: e.total.min / e.days, max: e.total.max / e.days },
      meal: pg.find((p) => p.basket === 'meal')?.median ?? null,
      ride: pg.find((p) => p.basket === 'ride')?.median ?? null,
      coffee: exampleRange(city, samples, EXAMPLE_PATTERNS.coffee),
      bottledWater: exampleRange(city, samples, EXAMPLE_PATTERNS.bottledWater),
    });
  }
  // 전체 도시 1인 1일 경비(USD 환산)의 중앙값을 기준으로 하위·중간·상위 1/3 등급을 매긴다.
  const rates = STATIC_RATES.rates;
  const usd = out
    .map((row) => convertAmount((row.perDay.min + row.perDay.max) / 2, row.city.currency, 'USD', rates))
    .filter((v): v is number => v !== null)
    .sort((a, b) => a - b);
  if (usd.length >= 6) {
    const at = (q: number) => usd[Math.min(usd.length - 1, Math.max(0, Math.floor(q * (usd.length - 1))))]!;
    const low = at(1 / 3);
    const high = at(2 / 3);
    const median = at(0.5);
    for (const row of out) {
      const v = convertAmount((row.perDay.min + row.perDay.max) / 2, row.city.currency, 'USD', rates);
      if (v === null) continue;
      row.grade = v <= low ? 'budget' : v >= high ? 'expensive' : 'moderate';
      row.globalMedianUsd = median;
    }
    // 물가 요약에 쓸 순위: 1인 1일 경비를 USD로 환산해 싼 순서로 센다.
    const ordered = out
      .map((row) => ({ row, usd: convertAmount((row.perDay.min + row.perDay.max) / 2, row.city.currency, 'USD', rates) }))
      .filter((x): x is { row: CompareRow; usd: number } => x.usd !== null)
      .sort((a, b) => a.usd - b.usd);
    ordered.forEach((x, i) => {
      x.row.rankUsd = i + 1;
      x.row.countUsd = ordered.length;
    });
  }
  return out;
}

/** 현지 통화 금액을 다른 통화로(1 USD 기준 환율표). 환율이 없으면 null */
export function convertAmount(amount: number, from: string, to: string, rates: Record<string, number>): number | null {
  const a = rates[from];
  const b = rates[to];
  return a && b ? (amount / a) * b : null;
}

/** 비교표 금액 표기: 100 이상은 정수, 그보다 작으면 소수 둘째 자리까지(필요할 때만) */
export function formatCompareMoney(amount: number, currency: string, locale: string): string {
  const big = Math.abs(amount) >= 100;
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: big ? 0 : 2 }).format(amount);
  } catch {
    return `${(big ? Math.round(amount) : Math.round(amount * 100) / 100).toLocaleString(locale)} ${currency}`;
  }
}
