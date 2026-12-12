import extrasJson from './generated/extras.json';
import memosJson from './generated/memos.json';
import type { CityMemo, ExtraSample } from '../core/types';

/**
 * 공항이동·렌터카 표본과 도시 메모. 가격 표본·음식 추천은 나라별 동적 청크로 따로 받는다(`samples.ts`).
 */
export const extras = extrasJson as ExtraSample[];
export const memos = memosJson as CityMemo[];
