import { resolve } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { MSG, comparePageMeta, currencyPageMeta, methodPageMeta, guideIndexMeta, guidePageMeta, homeFallbackHtml, type GuideData } from './scripts/guide-pages';
import { STATIC_RATES, supportedCurrencyCount } from './src/core/rates/static';
import { SITE_PAGES, adsTxt, escapeHtml, notFoundHtml, adsenseMeta, adsenseScript, headTags, infoFallbackHtml, normalizeSite, pageHtml, replaceFallback, robotsTxt, rssXml, sitemapXml, staticFooter, llmsTxt } from './scripts/site-files';
import { articleHubMeta, articlePageMeta } from './scripts/article-pages';
import { ARTICLES, ARTICLE_HUB_PATH, articlePath } from './src/content/articles';
import { isIndexedCity } from './src/core/index-policy';
import { ko } from './src/i18n/ko';
import { guidePath } from './src/core/guide';
import { costComparison } from './src/core/compare';
import { buildHomeReferenceData } from './src/core/home-reference';
import { cities, dataDate, dataMeta, extras, foods, memos, samples } from './src/data';
import { PRIVACY_EFFECTIVE, TERMS_EFFECTIVE } from './src/ui/policy';
import { KEYWORDS } from './src/core/model-config';

const MODEL_TAX_EXCLUDED = KEYWORDS.taxExcluded;

/**
 * SEO·광고 보조 파일. SITE_URL(예: https://example.com)이 있으면 canonical·hreflang·og:url 과 sitemap.xml,
 * ADSENSE_PUBLISHER_ID 가 있으면 ads.txt, 모든 페이지의 소유권 메타 태그와 콘텐츠 페이지용 AdSense 스크립트를 만든다.
 * 없으면 robots.txt 만 만든다(값을 지어내지 않는다). 소개·개인정보처리방침 정적 HTML 에는 화면과 같은 전문을 넣는다.
 */
const seo = (siteUrl: string | undefined, publisherId: string | undefined, contactEmail: string | undefined): Plugin => {
  const site = normalizeSite(siteUrl);
  const ads = adsTxt(publisherId);
  const adsMeta = adsenseMeta(publisherId);
  const email = contactEmail?.trim() || null;
  const contact = { title: ko.info.contactTitle, label: ko.info.contactLabel, email };
  const addPageAdsScript = (html: string, path: string) => {
    const script = adsenseScript(publisherId, path);
    return script ? html.replace('</head>', '    ' + script + '\n  </head>') : html;
  };
  const guideData: GuideData = { cities, samples, foods, extras, memos, refDate: dataMeta.date || dataDate, updated: dataDate };
  const infoHtml: Record<string, string> = {
    'index.html': homeFallbackHtml(guideData),
    'about.html': infoFallbackHtml(ko.about, { cities: cities.map((c) => c.nameKo).join('·'), n: cities.length, currencies: supportedCurrencyCount }, contact),
    'privacy.html': infoFallbackHtml(ko.privacy, { date: PRIVACY_EFFECTIVE }, contact),
    'terms.html': infoFallbackHtml(ko.terms, { date: TERMS_EFFECTIVE }, contact),
  };
  return {
    name: 'seo-files',
    resolveId(id) {
      return id === 'virtual:home-reference' ? '\0virtual:home-reference' : id === 'virtual:cost-ranks' ? '\0virtual:cost-ranks' : null;
    },
    load(id) {
      if (id === '\0virtual:home-reference') {
        return `export const homeReference = ${JSON.stringify(buildHomeReferenceData(cities, samples, extras, guideData.refDate, guideData.updated))};`;
      }
      // 도시 가이드의 물가 순위는 전체 표본이 필요하다 → 빌드 때 한 번 계산해 작은 표만 넣는다
      if (id === '\0virtual:cost-ranks') {
        const rows = costComparison(cities, samples, extras, guideData.refDate);
        const ranks = Object.fromEntries(rows.filter((row) => row.rankUsd).map((row) => [row.city.id, { rank: row.rankUsd, count: row.countUsd ?? rows.length }]));
        return `export const costRanks = ${JSON.stringify(ranks)};`;
      }
      return null;
    },
    transformIndexHtml(html, ctx) {
      const page = SITE_PAGES.find((p) => ctx.filename.endsWith(p.file)) ?? SITE_PAGES[0]!;
      const tags = [...(site ? headTags(site, page) : []), ...(adsMeta ? [adsMeta] : [])];
      const withInfo = infoHtml[page.file] ? replaceFallback(html, infoHtml[page.file]!, staticFooter('ko')) : html;
      const withTags = tags.length ? withInfo.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`) : withInfo;
      // Worker가 HTML 응답마다 임의 nonce로 교체한다. 빌드 시점 고정 nonce는 사용하지 않는다.
      return withTags.replace(/<script\b(?![^>]*\bnonce=)/gi, '<script nonce="__CSP_NONCE__"');
    },
    generateBundle: {
      // 도시 가이드 정적 HTML 은 빌드된 index.html(스크립트·스타일 경로 포함)을 바탕으로 만드므로 마지막에 실행
      order: 'post',
      handler(_, bundle) {
        const guidePages = [{ file: 'guides.html', path: '/guides' }, { file: 'how-it-works.html', path: '/how-it-works' }, { file: 'compare.html', path: '/compare' }, { file: 'guide/currency.html', path: '/guide/currency' }, ...cities.map((c) => ({ file: `guide/${c.id}.html`, path: guidePath(c.id) }))];
        // 사이트맵에는 핵심 도시 가이드와 칼럼만 넣는다(나머지 도시는 noindex, follow 로 열어 둔다)
        const sitemapPages = [
          ...SITE_PAGES,
          ...guidePages.filter((p) => !p.path.startsWith('/guide/') || p.path === '/guide/currency' || isIndexedCity(p.path.slice('/guide/'.length))),
          { file: 'articles.html', path: ARTICLE_HUB_PATH, langs: ['ko' as const] },
          ...ARTICLES.map((article) => ({ file: `articles/${article.slug}.html`, path: articlePath(article.slug), langs: ['ko' as const] })),
        ];
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(site) });
        // 사이트맵 lastmod: 도시 가이드는 그 도시 표본의 최근 확인일, 나머지 페이지는 가격 자료 기준일
        const lastChecked = new Map<string, string>();
        for (const s of samples) {
          const prev = lastChecked.get(s.cityId);
          if (!prev || s.checkedAt > prev) lastChecked.set(s.cityId, s.checkedAt);
        }
        const articleUpdated = new Map(ARTICLES.map((a) => [articlePath(a.slug), a.updated]));
        const lastmod = (p: { path: string }) =>
          articleUpdated.get(p.path) ??
          (p.path.startsWith('/guide/') ? (lastChecked.get(p.path.slice('/guide/'.length)) ?? guideData.updated) : guideData.updated);
        if (site) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml(site, sitemapPages, lastmod) });
        if (ads) this.emitFile({ type: 'asset', fileName: 'ads.txt', source: ads });
        if (site) this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(site, cities.filter((c) => isIndexedCity(c.id)).map((c) => ({ path: guidePath(c.id), name: c.nameEn, country: c.countryEn })), guideData.updated, { asOf: STATIC_RATES.asOf, count: supportedCurrencyCount }, ARTICLES.map((article) => ({ path: articlePath(article.slug), title: article.title }))) });
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || typeof index.source !== 'string') return;
        const baseIndexHtml = index.source;
        index.source = addPageAdsScript(baseIndexHtml, '/');
        const data = guideData;
        if (site) {
          const rssItems = [
            guideIndexMeta(data),
            methodPageMeta(data),
            comparePageMeta(data),
            currencyPageMeta('ko'),
            articleHubMeta(),
            ...ARTICLES.map((article) => articlePageMeta(article)),
            ...cities.filter((c) => isIndexedCity(c.id)).map((c) => guidePageMeta(c, data)),
          ].map((m) => ({ title: m.title, path: m.path, description: m.description }));
          this.emitFile({ type: 'asset', fileName: 'rss.xml', source: rssXml(site, rssItems, data.updated) });
        }
        this.emitFile({ type: 'asset', fileName: 'guides.html', source: addPageAdsScript(pageHtml(baseIndexHtml, guideIndexMeta(data), site), '/guides') });
        this.emitFile({ type: 'asset', fileName: 'how-it-works.html', source: addPageAdsScript(pageHtml(baseIndexHtml, methodPageMeta(data), site), '/how-it-works') });
        this.emitFile({ type: 'asset', fileName: 'compare.html', source: addPageAdsScript(pageHtml(baseIndexHtml, comparePageMeta(data), site), '/compare') });
        this.emitFile({ type: 'asset', fileName: 'guide/currency.html', source: addPageAdsScript(pageHtml(baseIndexHtml, currencyPageMeta('ko'), site), '/guide/currency') });
        for (const c of cities) {
          this.emitFile({ type: 'asset', fileName: 'guide/' + c.id + '.html', source: addPageAdsScript(pageHtml(baseIndexHtml, guidePageMeta(c, data), site), guidePath(c.id)) });
        }
        // 여행 경비 칼럼: 목록과 글마다 정적 HTML(한국어만). 그 밖의 언어 주소는 Worker 가 한국어로 돌린다
        this.emitFile({ type: 'asset', fileName: 'articles.html', source: addPageAdsScript(pageHtml(baseIndexHtml, articleHubMeta(), site), ARTICLE_HUB_PATH) });
        for (const article of ARTICLES) {
          this.emitFile({
            type: 'asset',
            fileName: `articles/${article.slug}.html`,
            source: addPageAdsScript(pageHtml(baseIndexHtml, articlePageMeta(article), site), articlePath(article.slug)),
          });
        }
        // 영어·일본어·번체 정적 HTML(같은 주소 ?lang=en|ja|zh-TW 로 Worker 가 골라 보낸다). /_l/ 는 직접 열 수 없다
        for (const lang of ['en', 'ja', 'zh-TW'] as const) {
          const m = MSG[lang];
          const pageLd = (name: string, description: string, type: 'AboutPage' | 'WebPage' = 'WebPage') => ({ '@context': 'https://schema.org', '@type': type, name, description, inLanguage: lang });
          const appLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: m.meta.brand, applicationCategory: 'TravelApplication', operatingSystem: 'Any', inLanguage: lang, isAccessibleForFree: true, description: m.meta.description };
          const contactL = { title: m.info.contactTitle, label: m.info.contactLabel, email };
          const info = [
            { file: 'index.html', path: '/', title: m.meta.title, description: m.meta.description, html: homeFallbackHtml(data, lang) },
            { file: 'about.html', path: '/about', title: `${m.about.title} — ${m.meta.brand}`, description: m.meta.aboutDescription, html: infoFallbackHtml(m.about, { cities: cities.map((c) => c.nameEn).join(', '), n: cities.length, currencies: supportedCurrencyCount }, contactL) },
            { file: 'privacy.html', path: '/privacy', title: `${m.privacy.title} — ${m.meta.brand}`, description: m.meta.privacyDescription, html: infoFallbackHtml(m.privacy, { date: PRIVACY_EFFECTIVE }, contactL) },
            { file: 'terms.html', path: '/terms', title: `${m.terms.title} — ${m.meta.brand}`, description: m.meta.termsDescription, html: infoFallbackHtml(m.terms, { date: TERMS_EFFECTIVE }, contactL) },
          ];
          for (const p of info) {
            const ld = p.file === 'index.html' ? appLd : pageLd(p.title, p.description, p.file === 'about.html' ? 'AboutPage' : 'WebPage');
            const localizedHtml = pageHtml(baseIndexHtml, { title: p.title, description: p.description, path: p.path, lang, ld, fallbackHtml: p.html, ...(lang === 'zh-TW' ? { robots: 'noindex, follow' } : {}) }, site);
            this.emitFile({ type: 'asset', fileName: `_l/${lang}/${p.file}`, source: addPageAdsScript(localizedHtml, p.path) });
          }
          this.emitFile({ type: 'asset', fileName: `_l/${lang}/guides.html`, source: pageHtml(baseIndexHtml, guideIndexMeta(data, lang), site) });
          this.emitFile({ type: 'asset', fileName: '_l/' + lang + '/how-it-works.html', source: addPageAdsScript(pageHtml(baseIndexHtml, methodPageMeta(data, lang), site), '/how-it-works') });
          this.emitFile({ type: 'asset', fileName: '_l/' + lang + '/compare.html', source: addPageAdsScript(pageHtml(baseIndexHtml, comparePageMeta(data, lang), site), '/compare') });
          this.emitFile({ type: 'asset', fileName: `_l/${lang}/guide/currency.html`, source: addPageAdsScript(pageHtml(baseIndexHtml, currencyPageMeta(lang), site), '/guide/currency') });
          for (const c of cities) {
            this.emitFile({ type: 'asset', fileName: '_l/' + lang + '/guide/' + c.id + '.html', source: addPageAdsScript(pageHtml(baseIndexHtml, guidePageMeta(c, data, lang), site), guidePath(c.id)) });
          }
        }
        this.emitFile({ type: 'asset', fileName: '404.html', source: notFoundHtml(escapeHtml) });
      },
    },
  };
};

/**
 * 배포 번들 가볍게: 가격 표본의 note(수집 메모·원문 인용, 화면에 쓰지 않음)를 뺀다.
 * 화면이 쓰는 유일한 용도(세금·서비스료 별도 판정)는 짧은 표시로 남긴다. 테스트(vitest)·스크립트는 원본을 그대로 쓴다.
 */
const slimData = (): Plugin => ({
  name: 'slim-data',
  apply: 'build',
  enforce: 'pre',
  transform(code, id) {
    // samples.json(전체)과 나라별 청크(samples-*.json) 모두 같은 규칙으로 note 를 덜어 낸다
    if (!/\/src\/data\/generated\/samples(-[a-z0-9-]+)?\.json$/.test(id.replace(/\\/g, '/'))) return null;
    const rows = JSON.parse(code) as Array<{ note?: string; unit?: string }>;
    for (const r of rows) r.note = MODEL_TAX_EXCLUDED.test(`${r.note ?? ''} ${r.unit ?? ''}`) ? '세금·서비스료 별도' : '';
    return { code: JSON.stringify(rows), map: null };
  },
});

// 개발 중에는 `npm run dev:worker`(wrangler dev, 8787)로 /api/* 를 프록시한다.
export default defineConfig(({ mode }) => ({
  plugins: [slimData(), react(), seo(process.env.SITE_URL ?? 'https://howmuchthere.com', process.env.ADSENSE_PUBLISHER_ID ?? 'pub-8704899603701516', process.env.VITE_CONTACT_EMAIL ?? loadEnv(mode, process.cwd(), 'VITE_').VITE_CONTACT_EMAIL)],
  build: {
    rollupOptions: {
      input: Object.fromEntries(SITE_PAGES.map((p) => [p.file.replace('.html', ''), resolve(__dirname, p.file)])),
    },
  },
  server: { proxy: { '/api': 'http://127.0.0.1:8787' } },
  preview: { port: 4173 },
}));
