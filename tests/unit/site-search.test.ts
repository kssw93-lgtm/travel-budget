import { describe, expect, it } from 'vitest';
import { normalizeSearchText, searchSite, type SiteSearchEntry } from '../../src/core/site-search';

const entries: SiteSearchEntry[] = [
  { kind: 'city', title: '도쿄 여행 경비 가이드', snippet: '일본', href: '/guide/tokyo', keywords: 'Tokyo 東京 일본 Japan' },
  { kind: 'topic', title: '도쿄 · 아사쿠사 센소지', snippet: '도쿄에서 가장 오래된 절', href: '/guide/tokyo#sights', keywords: 'Senso-ji Asakusa 浅草' },
  { kind: 'article', title: '여행자보험, 보장 네 가지', snippet: '청구 서류', href: '/articles/travel-insurance-guide', keywords: '보험료 보장' },
];

describe('site search', () => {
  it('공백·구두점 차이를 무시한다', () => {
    expect(normalizeSearchText('센소 지!')).toBe(normalizeSearchText('센소지'));
    expect(searchSite(entries, '센소 지')[0]?.href).toBe('/guide/tokyo#sights');
  });

  it('여러 검색어는 모두 맞아야 한다', () => {
    expect(searchSite(entries, '도쿄 센소지')).toHaveLength(1);
    expect(searchSite(entries, '도쿄 보험')).toHaveLength(0);
  });

  it('제목 일치를 본문 일치보다 앞에 둔다', () => {
    const hits = searchSite(entries, '도쿄');
    expect(hits[0]?.kind).toBe('city');
  });

  it('빈 검색어는 결과가 없다', () => {
    expect(searchSite(entries, '  ')).toEqual([]);
  });
});
