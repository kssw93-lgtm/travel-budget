import foodsJson from './generated/foods.json';
import memosJson from './generated/memos.json';

import extrasJson from './generated/extras.json';
import samplesJson from './generated/samples.json';
import type { CityMemo, ExtraSample, FoodRecommendation, PriceSample } from '../core/types';

/** 사용자가 도시를 고른 뒤에만 읽는 계산기 전용 대용량 자료. */
export const calculatorData = {
  foods: foodsJson as FoodRecommendation[],
  memos: memosJson as CityMemo[],
  extras: extrasJson as ExtraSample[],
  samples: samplesJson as PriceSample[],
};
