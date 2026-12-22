/** 사이트 안 통합 검색: 도시 가이드·가이드 본문 주제·칼럼을 한 번에 찾는다. */
export type SiteSearchKind = 'city' | 'topic' | 'article';

export interface SiteSearchEntry {
  kind: SiteSearchKind;
  title: string;
  snippet: string;
  href: string;
  /** 제목·요약 외에 찾을 수 있는 말(다른 언어 이름, 본문 등) */
  keywords: string;
}

export interface SiteSearchHit extends SiteSearchEntry {
  score: number;
}

/** 대소문자·공백·구두점 차이를 없애 '센소 지'와 '센소지'를 같게 본다 */
export const normalizeSearchText = (value: string): string =>
  value.toLowerCase().normalize('NFKC').replace(/[\s\p{P}\p{S}]+/gu, '');

const tokensOf = (query: string): string[] =>
  query.trim().split(/\s+/).map(normalizeSearchText).filter(Boolean);

/**
 * 모든 검색어가 제목·요약·키워드 어딘가에 있어야 결과로 낸다(AND).
 * 제목에 걸리면 가장 위, 그다음 요약, 본문 순으로 정렬한다.
 */
export function searchSite(entries: readonly SiteSearchEntry[], query: string, limit = 30): SiteSearchHit[] {
  const tokens = tokensOf(query);
  if (tokens.length === 0) return [];
  const hits: SiteSearchHit[] = [];
  for (const entry of entries) {
    const title = normalizeSearchText(entry.title);
    const snippet = normalizeSearchText(entry.snippet);
    const keywords = normalizeSearchText(entry.keywords);
    let score = 0;
    let matched = true;
    for (const token of tokens) {
      if (title.includes(token)) score += title === token ? 100 : title.startsWith(token) ? 60 : 40;
      else if (snippet.includes(token)) score += 15;
      else if (keywords.includes(token)) score += 5;
      else {
        matched = false;
        break;
      }
    }
    // 같은 점수면 도시 가이드 자체를 본문 조각보다 먼저 보여 준다
    if (matched) hits.push({ ...entry, score: score + (entry.kind === 'city' ? 3 : entry.kind === 'article' ? 2 : 0) });
  }
  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}
