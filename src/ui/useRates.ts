import type { RatesPayload } from '../core/types';
import { STATIC_RATES, isRatesStale } from '../core/rates/static';

export type RatesState = { status: 'loading' } | { status: 'ok'; data: RatesPayload } | { status: 'error'; preview?: true };

/**
 * 조사해서 고정한 환율표를 쓴다(data/rates/rates-current.json, 매일 자동 갱신).
 * 낡음(stale) 여부는 화면을 연 시점 기준으로 다시 계산한다 — 배포 없이 시간이 지나도 경고가 뜨도록.
 */
const STATE: RatesState = { status: 'ok', data: { ...STATIC_RATES, stale: isRatesStale(STATIC_RATES.asOf, STATIC_RATES.stale) } };

/** 외부 환율 API 는 부르지 않는다(개인정보처리방침: 환율을 위한 별도 요청 없음) */
export function useRates(): RatesState {
  return STATE;
}
