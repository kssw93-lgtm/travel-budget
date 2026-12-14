/** 사이트 페이지 목록(계산기 + 정적 안내 페이지 + 도시 가이드 + 칼럼). 주소·정적 HTML·메타가 모두 이 목록을 따른다. */
export type PageId = 'calculator' | 'about' | 'privacy' | 'terms' | 'guides' | 'method' | 'compare' | 'guide' | 'currency' | 'articles';

export const PAGE_PATHS: Record<Exclude<PageId, 'guide' | 'articles'>, string> = {
  calculator: '/',
  about: '/about',
  privacy: '/privacy',
  terms: '/terms',
  guides: '/guides',
  method: '/how-it-works',
  compare: '/compare',
  currency: '/guide/currency',
};

/** 여행 경비 칼럼 목록 주소(개별 글은 `/articles/{slug}`) */
export const ARTICLES_PATH = '/articles';

export interface Route {
  page: PageId;
  /** 도시 가이드(page === 'guide')의 도시 */
  cityId?: string;
  /** 칼럼(page === 'articles')의 글 주소 조각. 목록이면 없음 */
  slug?: string;
}

const normalize = (pathname: string) => pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** 주소 → 페이지. 없는 도시의 가이드나 모르는 주소는 계산기로 보낸다 */
export function routeOf(pathname: string, cityIds: readonly string[]): Route {
  const p = normalize(pathname);
  const guide = /^\/guide\/([a-z0-9-]+)$/.exec(p);
  if (guide?.[1] && cityIds.includes(guide[1])) return { page: 'guide', cityId: guide[1] };
  const article = /^\/articles\/([a-z0-9-]+)$/.exec(p);
  if (article?.[1]) return { page: 'articles', slug: article[1] };
  const hit = (Object.keys(PAGE_PATHS) as Array<keyof typeof PAGE_PATHS>).find((id) => PAGE_PATHS[id] === p)
    ?? (p === ARTICLES_PATH ? 'articles' : undefined);
  return { page: hit ?? 'calculator' };
}

export const routePath = (r: Route): string =>
  r.page === 'guide' ? `/guide/${r.cityId}` : r.page === 'articles' ? (r.slug ? `${ARTICLES_PATH}/${r.slug}` : ARTICLES_PATH) : PAGE_PATHS[r.page];

/** 문의 이메일(빌드 시 VITE_CONTACT_EMAIL). 없으면 null — 화면에 "운영 시작 시 기재" 로 표시 */
export const contactEmail: string | null = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || null;
