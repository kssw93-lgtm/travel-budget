import { attractionOptions } from './attractions';
import { estimateTrip } from './estimate';
import { METHOD_EXAMPLE, methodExample } from './method';
import { MODEL } from './model-config';
import type { City, ExtraSample, PriceSample, Range } from './types';
import { CITY_JA, CITY_ZH_TW } from '../i18n/places';

const HOME_CITIES = [
  ['tokyo', 'TYO-AT-001'],
  ['osaka', 'OSA-AT-004'],
  ['bangkok', 'BKK-AT-001'],
  ['paris', 'PAR-AT-005'],
  ['new-york', 'NYC-AT-001'],
  ['rome', 'ROM-AT-001'],
] as const;

export interface HomeReferenceRow {
  cityId: string;
  cityName: { ko: string; en: string; ja: string; 'zh-TW': string };
  currency: string;
  food: Range;
  transport: Range;
  attraction: { name: { ko: string; en: string; ja: string; 'zh-TW': string }; price: Range; sourceUrl: string };
  total: Range;
}

export interface HomeTripExample {
  cityId: string;
  cityName: { ko: string; en: string; ja: string; 'zh-TW': string };
  currency: string;
  nights: number;
  days: number;
  adults: number;
  /** 계산기 링크에 넘기는 방문일(내부 계산용 기준일) */
  refDate: string;
  /** 화면에 보이는 가격 자료 기준일(가장 최근 확인일) */
  priceDate: string;
  food: Range;
  transport: Range;
  contingency: Range;
  total: Range;
}

export interface HomeReferenceData {
  /** 내부 계산용 기준일(표본 적용·방문일 판정) */
  refDate: string;
  /** 화면에 보이는 가격 자료 기준일(푸터·도시 가이드와 같은 값) */
  priceDate: string;
  rows: HomeReferenceRow[];
  tripExample: HomeTripExample | null;
}

const add = (a: Range, b: Range): Range => ({ min: a.min + b.min, max: a.max + b.max });
const scale = (a: Range, factor: number): Range => ({ min: a.min * factor, max: a.max * factor });
const localizedCity = (city: City) => ({ ko: city.nameKo, en: city.nameEn, ja: CITY_JA[city.id] ?? city.nameEn, 'zh-TW': CITY_ZH_TW[city.id] ?? city.nameEn });

/** 홈 가격 표: 계산기와 같은 표본·가정을 쓰는 성인 1명 표준형 1일 계산(3끼·간식·교통 3회·대표 입장권 1장).
 * 계산은 refDate(표본 기준일)로 하고, 화면에 보이는 기준일은 priceDate(가장 최근 확인일)를 쓴다. */
export function buildHomeReferenceData(
  cities: City[],
  samples: PriceSample[],
  extras: ExtraSample[],
  refDate: string,
  priceDate: string = refDate,
): HomeReferenceData {
  const rows = HOME_CITIES.flatMap(([cityId, attractionId]): HomeReferenceRow[] => {
    const city = cities.find((candidate) => candidate.id === cityId);
    if (!city) return [];
    const attraction = attractionOptions(city, samples).find((option) => option.id === attractionId);
    if (!attraction) return [];
    const estimate = estimateTrip(
      { cityId, visitDate: refDate, nights: 1, adults: 1, children: 0, style: 'standard', attractionIds: [attractionId] },
      city,
      samples,
      extras,
    );
    const foodTotal = estimate.categories.food.total;
    const transportTotal = estimate.categories.transport.total;
    const admission = estimate.categories.attraction.total;
    if (!foodTotal || !transportTotal || !admission) return [];

    // A one-night sample has two 60%-weighted travel days for food and attractions; normalize food to one full day.
    // Transit is not edge-weighted, while one selected attraction is charged once for the trip.
    const food = scale(foodTotal, 1 / (estimate.days * MODEL.edgeDayFactor));
    const transport = scale(transportTotal, 1 / estimate.days);
    const name = attraction.adult.sample;
    return [{
      cityId,
      cityName: localizedCity(city),
      currency: city.currency,
      food,
      transport,
      attraction: {
        name: { ko: name.nameKo, en: name.nameEn, ja: name.nameJa ?? name.nameEn, 'zh-TW': name.nameEn },
        price: admission,
        sourceUrl: name.sourceUrl,
      },
      total: add(add(food, transport), admission),
    }];
  });

  const example = methodExample(cities, samples, extras, refDate, priceDate);
  return {
    refDate,
    priceDate,
    rows,
    tripExample: example
      ? {
          cityId: example.city.id,
          cityName: localizedCity(example.city),
          currency: example.city.currency,
          nights: METHOD_EXAMPLE.nights,
          days: example.days,
          adults: METHOD_EXAMPLE.adults,
          refDate,
          priceDate,
          food: example.food,
          transport: example.transport,
          contingency: example.contingency,
          total: example.total,
        }
      : null,
  };
}
