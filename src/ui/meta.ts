import type { City } from '../core/types';
import { localizedPageUrl } from '../core/site-url';
import { cities } from '../data/catalog';
import { citySeoCopy } from '../data/city-seo';
import { isIndexedCity } from '../core/index-policy';
import { ARTICLE_UI, articleBySlug } from '../content/articles';
import { fmt, LOCALES, messages, type Lang } from '../i18n';
import { CURRENCY_GUIDE } from '../content/currency-guide';
import { cityName } from './TripForm';
import { routePath, type Route } from './pages';

const OG_LOCALE_ALTERNATES = {
  ko: ['en_US', 'ja_JP', 'zh_TW'],
  en: ['ko_KR', 'ja_JP', 'zh_TW'],
  ja: ['ko_KR', 'en_US', 'zh_TW'],
  'zh-TW': ['ko_KR', 'en_US', 'ja_JP'],
} as const;

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** 페이지·언어에 맞춰 문서 언어, 제목, 설명, Open Graph, canonical 을 갱신한다. */
export function applyMeta(lang: Lang, route: Route, city?: City) {
  const t = messages[lang];
  const name = city ? cityName(city, lang) : '';
  const page = route.page;
  const article = page === 'articles' && route.slug ? articleBySlug(route.slug) : undefined;
  const articleUi = ARTICLE_UI[lang];
  const pageTitle = page === 'guide' ? '' : page === 'currency' ? CURRENCY_GUIDE[lang].title : page === 'articles' ? (article?.title ?? articleUi.hubTitle) : ({
    calculator: '',
    about: t.about.title,
    privacy: t.privacy.title,
    terms: t.terms.title,
    guides: t.cityGuide.indexTitle,
    method: t.method.title,
    compare: t.compare.title,
  }[page as Exclude<typeof page, 'guide' | 'currency' | 'articles'>]);
  const guideSeo = page === 'guide' && city ? citySeoCopy(city.id, lang) : undefined;
  const titleText = guideSeo?.title ? fmt(guideSeo.title, { city: name }) : page === 'guide' ? fmt(t.cityGuide.metaTitle, { city: name }) : pageTitle;
  const title = page === 'currency' ? `${CURRENCY_GUIDE[lang].title} — ${t.meta.brand}` : titleText ? `${titleText} — ${t.meta.brand}` : t.meta.title;
  const description = page === 'currency' ? CURRENCY_GUIDE[lang].description : page === 'articles'
    ? (article?.description ?? articleUi.hubDescription)
    : guideSeo?.description
    ? fmt(guideSeo.description, { city: name })
    : {
    calculator: t.meta.description,
    about: t.meta.aboutDescription,
    privacy: t.meta.privacyDescription,
    terms: t.meta.termsDescription,
    guides: t.cityGuide.indexDescription,
    method: t.method.description,
    compare: fmt(t.compare.description, { n: cities.length }),
    guide: fmt(t.cityGuide.metaDescription, { city: name }),
  }[page as Exclude<typeof page, 'currency' | 'articles'>]!;
  // 칼럼 본문은 한국어로만 쓴다 → 화면 언어를 바꿔도 문서 언어·canonical 은 한국어 주소를 가리킨다
  document.documentElement.lang = page === 'articles' ? 'ko' : lang;
  document.title = title;
  // 핵심 도시가 아닌 가이드, 한국어로만 있는 칼럼의 다른 언어 화면은 색인에서 뺀다(정적 HTML 과 같은 지시)
  const noindex = lang === 'zh-TW' || (page === 'guide' && city && !isIndexedCity(city.id)) || (page === 'articles' && lang !== 'ko');
  setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
  setMeta('name', 'description', description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:site_name', t.meta.brand);
  setMeta('property', 'og:locale', LOCALES[lang].replace('-', '_'));
  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((el) => el.remove());
  for (const locale of OG_LOCALE_ALTERNATES[lang]) {
    const alternate = document.createElement('meta');
    alternate.setAttribute('property', 'og:locale:alternate');
    alternate.content = locale;
    document.head.appendChild(alternate);
  }
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  const socialCard = {
    ko: { image: '/og-image.png?v=20261110', alt: '여행 경비 계산기 — 식비·교통·관광지 입장료' },
    en: { image: '/og-image-en.png?v=20261110', alt: 'Travel Budget Calculator — meals, transit, and attraction tickets' },
    ja: { image: '/og-image-ja.png?v=20261110', alt: '旅行費用計算機 — 食事・交通・観光施設の入場料' },
    'zh-TW': { image: '/og-image-en.png', alt: '旅遊預算計算機 — 餐飲、當地交通與景點門票' },
  }[lang];
  setMeta('property', 'og:image', new URL(socialCard.image, window.location.origin).href);
  setMeta('property', 'og:image:alt', socialCard.alt);
  setMeta('name', 'twitter:image', new URL(socialCard.image, window.location.origin).href);
  setMeta('name', 'twitter:image:alt', socialCard.alt);
  // canonical 은 빌드 시 SITE_URL 이 있을 때만 존재한다(data-base 에 사이트 주소)
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"][data-base]');
  if (canonical) canonical.href = localizedPageUrl(canonical.dataset.base ?? '', routePath(route), page === 'articles' ? 'ko' : lang);
}
