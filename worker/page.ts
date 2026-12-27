import cities from '../src/data/generated/cities.json';
import type { City } from '../src/core/types';
import { CITY_JA, CITY_ZH_TW } from '../src/i18n/places';
import { shareMeta } from './share-meta';
import { pageContentSecurityPolicy } from './security';
import { localizedPagePath, type SiteLanguage } from '../src/core/site-url';

/** 정식 주소(검색엔진·공유용). workers.dev 로 들어오면 이 주소로 영구 이동한다 */
export const CANONICAL_ORIGIN = 'https://howmuchthere.com';

function createNonce(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(18));
  return btoa(String.fromCharCode(...bytes));
}

const PAGE_PATHS = new Set(['/', '/en', '/ja', '/guides', '/how-it-works', '/compare', '/about', '/privacy', '/terms', '/guide/currency', '/articles']);
const isPage = (p: string) => PAGE_PATHS.has(p) || /^\/guide\/[a-z0-9-]+$/.test(p) || /^\/articles\/[a-z0-9-]+$/.test(p);
const homeAliasLang = (pathname: string): 'en' | 'ja' | null =>
  pathname === '/en' ? 'en' : pathname === '/ja' ? 'ja' : null;

/** X 카드가 쿼리 URL을 하나의 낡은 카드로 합치지 않도록 홈의 언어별 별칭 주소를 사용한다. */
function localizedOgUrl(html: string, url: URL): string {
  const aliasLang = homeAliasLang(url.pathname);
  const queryLang = url.searchParams.get('lang');
  const lang = aliasLang ?? (queryLang === 'en' || queryLang === 'ja' || queryLang === 'zh-TW' ? queryLang : null);
  if (!lang) return html;

  const cardUrl = new URL(url);
  if (url.pathname === '/' || aliasLang) cardUrl.pathname = '/' + lang;
  if (!cardUrl.searchParams.has('lang')) cardUrl.searchParams.set('lang', lang);
  const escapedUrl = cardUrl.toString().replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  let result = html.replace(/(<meta property="og:url" content=")[^"]*(")/, (_match, prefix, suffix) => prefix + escapedUrl + suffix);

  const card = {
    en: { image: 'og-image-en.png?v=20261110', alt: 'Travel Budget Calculator — meals, transit, and attraction tickets' },
    ja: { image: 'og-image-ja.png?v=20261110', alt: '旅行費用計算機 — 食事・交通・観光施設の入場料' },
    'zh-TW': { image: 'og-image-en.png', alt: '旅遊預算計算機 — 餐飲、當地交通與景點門票' },
  }[lang as 'en' | 'ja' | 'zh-TW'];
  if (card) {
    const imageUrl = `${url.origin}/${card.image}`;
    const imageTags = [
      `<meta property="og:image" content="${imageUrl}" />`,
      `<meta property="og:image:alt" content="${card.alt}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta name="twitter:image" content="${imageUrl}" />`,
      `<meta name="twitter:image:alt" content="${card.alt}" />`,
    ].join('');
    result = result
      .replace(/\s*<meta property="og:image(?:[^"]+)?"[^>]*>/g, '')
      .replace(/\s*<meta name="twitter:image(?::alt)?"[^>]*>/g, '')
      .replace('</head>', `${imageTags}</head>`);
  }

  if (url.pathname === '/' || aliasLang) {
    const canonicalUrl = new URL(url);
    canonicalUrl.pathname = localizedPagePath('/', lang);
    canonicalUrl.search = '';
    canonicalUrl.searchParams.set('lang', lang);
    const escapedCanonical = canonicalUrl.toString().replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    result = result.replace(/(<link rel="canonical"[^>]*href=")[^"]*(")/, (_match, prefix, suffix) => prefix + escapedCanonical + suffix);
    const homeLanguageUrl = (language: SiteLanguage) => {
      const alternateUrl = new URL(url);
      alternateUrl.pathname = localizedPagePath('/', language);
      alternateUrl.search = '';
      alternateUrl.searchParams.set('lang', language);
      return alternateUrl.toString().replace(/&/g, '&amp;');
    };
    for (const language of ['ko', 'en', 'ja', 'zh-TW'] as const) {
      const escapedAlternate = homeLanguageUrl(language);
      result = result.replace(
        new RegExp(`(<link rel="alternate" hreflang="${language}" href=")[^"]*(")`),
        (_match, prefix, suffix) => prefix + escapedAlternate + suffix,
      );
    }
    const escapedDefault = homeLanguageUrl('ko');
    result = result.replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, (_match, prefix, suffix) => prefix + escapedDefault + suffix);
  }
  return result;
}

/** 페이지 요청 처리: 정식 주소로 이동, 언어별 정적 HTML 선택, 공유 링크 미리보기 */
export async function page(request: Request, assets: Fetcher): Promise<Response> {
  const url = new URL(request.url);
  if (url.hostname.endsWith('.workers.dev') && (request.method === 'GET' || request.method === 'HEAD')) {
    return Response.redirect(CANONICAL_ORIGIN + url.pathname + url.search, 301);
  }
  const aliasLang = homeAliasLang(url.pathname);
  if (aliasLang && (request.method === 'GET' || request.method === 'HEAD') && url.searchParams.get('lang') !== aliasLang) {
    const target = new URL(url);
    target.searchParams.set('lang', aliasLang);
    return Response.redirect(target.toString(), 301);
  }
  // 옛 도시 주소(/city/<id>)는 네이버에 색인된 채 404 였다 → 현재 가이드 주소로 영구 이동한다.
  // 언어 없는 페이지 주소도 canonical(?lang=ko)과 같은 주소로 모아 중복 제목·메타·canonical 경고를 없앤다.
  if (request.method === 'GET' || request.method === 'HEAD') {
    const validLang = ['ko', 'en', 'ja', 'zh-TW'].includes(url.searchParams.get('lang') ?? '');
    const cityMatch = /^\/city\/([a-z0-9-]+?)(?:\.html|\/)?$/.exec(url.pathname);
    if (cityMatch) {
      const target = new URL(url);
      target.pathname = `/guide/${cityMatch[1]}`;
      if (!validLang) target.searchParams.set('lang', 'ko');
      return Response.redirect(target.toString(), 301);
    }
    const cleanPath = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;
    if (isPage(cleanPath) && (cleanPath !== url.pathname || !validLang)) {
      const target = new URL(url);
      target.pathname = cleanPath;
      if (!validLang) target.searchParams.set('lang', 'ko');
      return Response.redirect(target.toString(), 301);
    }
  }
  const legacyChristmasPath = url.pathname.replace(/\/+$/, '');
  if (legacyChristmasPath === '/christmas-markets' || legacyChristmasPath === '/christmas-markets.html') {
    const target = new URL('/guides', url);
    const lang = url.searchParams.get('lang');
    if (lang === 'ko' || lang === 'en' || lang === 'ja' || lang === 'zh-TW') target.searchParams.set('lang', lang);
    return Response.redirect(target.toString(), 301);
  }
  // 언어별 정적 파일 폴더는 직접 열 수 없다(같은 내용이 두 주소로 색인되지 않게). .html 주소는 확장자 없는 주소로
  if (url.pathname.startsWith('/_l/')) return assets.fetch(new Request(new URL('/__not_found__', url), request));
  // 칼럼은 한국어로만 쓴다 → 그 밖의 언어 주소는 한국어 주소로 돌려 같은 글을 보여 준다(빈 페이지·중복 색인 방지)
  if (/^\/articles(?:\/[a-z0-9-]+)?$/.test(url.pathname) && (aliasLang || url.searchParams.get('lang') === 'en' || url.searchParams.get('lang') === 'ja' || url.searchParams.get('lang') === 'zh-TW')) {
    const target = new URL(url);
    target.searchParams.set('lang', 'ko');
    return Response.redirect(target.toString(), 301);
  }
  if (url.pathname.endsWith('.html') && url.pathname !== '/404.html') {
    const clean = url.pathname.replace(/(index)?\.html$/, '') || '/';
    const target = new URL(clean, url);
    target.search = url.search;
    if (isPage(clean) && !['ko', 'en', 'ja', 'zh-TW'].includes(target.searchParams.get('lang') ?? '')) target.searchParams.set('lang', 'ko');
    return Response.redirect(target.toString(), 301);
  }
  const lang = aliasLang ?? url.searchParams.get('lang');
  let res: Response;
  if ((lang === 'en' || lang === 'ja' || lang === 'zh-TW') && isPage(url.pathname)) {
    const target = new URL(aliasLang ? '/_l/' + aliasLang + '/' : url.pathname === '/' ? '/_l/' + lang + '/' : '/_l/' + lang + url.pathname, url);
    res = await assets.fetch(new Request(target, request));
  } else {
    res = await assets.fetch(request);
  }
  if (!res.ok || !(res.headers.get('content-type') ?? '').includes('text/html')) return res;

  let html = await res.text();
  // X 등 공유 크롤러가 정적 파일의 기본 한국어 og:url 을 읽지 않도록 요청 언어와 주소를 맞춘다.
  html = localizedOgUrl(html, url);
  // 첫 화면: 공유 링크의 도시·일정을 미리보기 제목·설명에 넣는다
  if ((url.pathname === '/' || aliasLang) && url.searchParams.has('city')) {
    html = shareMeta(html, url, cities as City[], CITY_JA, CITY_ZH_TW);
  }
  // 본문을 읽은 Response 는 그대로 반환할 수 없으므로 새 응답으로 감싼다.
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  const nonce = createNonce();
  html = html.replaceAll('__CSP_NONCE__', nonce);
  headers.set('Content-Security-Policy', pageContentSecurityPolicy(nonce));
  return new Response(html, { status: res.status, statusText: res.statusText, headers });
}
