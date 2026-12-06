import { describe, expect, it } from 'vitest';
import { buildHomeReferenceData } from '../../src/core/home-reference';
import { cities, dataDate, extras, samples } from '../../src/data';

describe('홈 정적 가격 사례', () => {
  const reference = buildHomeReferenceData(cities, samples, extras, dataDate);

  it('도쿄·오사카·방콕·파리·뉴욕·로마의 계산기 기준 합계를 만든다', () => {
    expect(reference.rows.map((row) => row.cityId)).toEqual(['tokyo', 'osaka', 'bangkok', 'paris', 'new-york', 'rome']);
    for (const row of reference.rows) {
      expect(row.total.min).toBeCloseTo(row.food.min + row.transport.min + row.attraction.price.min);
      expect(row.total.max).toBeCloseTo(row.food.max + row.transport.max + row.attraction.price.max);
      expect(row.attraction.sourceUrl).toMatch(/^https?:\/\//);
    }
  });

  it('계산기와 같은 방법으로 오사카 3박 4일 예시를 만든다', () => {
    expect(reference.tripExample).toMatchObject({ cityId: 'osaka', nights: 3, days: 4, adults: 2, currency: 'JPY' });
    expect(reference.tripExample?.total.min).toBeGreaterThan(reference.tripExample?.food.min ?? 0);
  });
});
