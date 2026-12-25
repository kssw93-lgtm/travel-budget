import { describe, expect, it } from 'vitest';
import { ARTICLES, ARTICLE_UI, articleBySlug, articlePath, ARTICLE_HUB_PATH } from '../../src/content/articles';
import { articleCharCount } from '../../src/content/articles/types';
import { articleHubMeta, articlePageMeta } from '../../scripts/article-pages';
import { pageHtml, sitemapXml } from '../../scripts/site-files';
import { guidePageMeta } from '../../scripts/guide-pages';
import { INDEXED_CITY_COUNT, isIndexedCity } from '../../src/core/index-policy';
import { cities, extras, foods, memos, samples, dataDate, dataMeta } from '../../src/data';
import { hasPublisherContent } from '../../src/core/ad-policy';

const guideData = { cities, samples, foods, extras, memos, refDate: dataMeta.date || dataDate, updated: dataDate };
const cityIds = cities.map((c) => c.id);

describe('색인 정책(핵심 도시만 색인)', () => {
  it('핵심 도시는 30곳이고 모두 공개 도시에 있다', () => {
    expect(INDEXED_CITY_COUNT).toBe(30);
    for (const id of ['tokyo', 'osaka', 'bangkok', 'da-nang', 'paris', 'new-york', 'sydney', 'seoul']) {
      expect(isIndexedCity(id)).toBe(true);
      expect(cityIds).toContain(id);
    }
    expect(isIndexedCity('berlin')).toBe(false);
  });

  it('핵심 도시 가이드는 index, 나머지는 noindex, follow', () => {
    const tokyo = guidePageMeta(cities.find((c) => c.id === 'tokyo')!, guideData);
    const berlin = guidePageMeta(cities.find((c) => c.id === 'berlin')!, guideData);
    expect(tokyo.robots).toBeUndefined();
    expect(berlin.robots).toBe('noindex, follow');
    // 본문은 그대로 남는다(계산기·내부 링크 유지)
    expect(berlin.fallbackHtml).toContain('베를린');
  });

  it('사이트맵은 핵심 도시 가이드만 담는다', () => {
    const pages = [
      { file: 'index.html', path: '/' },
      { file: 'guide/tokyo.html', path: '/guide/tokyo' },
      { file: 'guide/berlin.html', path: '/guide/berlin' },
      { file: 'articles.html', path: ARTICLE_HUB_PATH, langs: ['ko' as const] },
      { file: 'articles/a.html', path: articlePath('a'), langs: ['ko' as const] },
    ].filter((p) => !p.path.startsWith('/guide/') || isIndexedCity(p.path.slice('/guide/'.length)));
    const xml = sitemapXml('https://example.com', pages);
    expect(xml).toContain('https://example.com/guide/tokyo?lang=ja');
    expect(xml).not.toContain('/guide/berlin');
    // 한국어로만 있는 글은 언어별 URL 을 만들지 않고 대체 언어도 ko 하나만 알린다
    expect(xml.match(/<loc>https:\/\/example.com\/articles\/a\?lang=/g)).toHaveLength(1);
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="ko" href="https://example.com/articles/a?lang=ko"/>');
    expect(xml).not.toContain('href="https://example.com/articles/a?lang=en"');
  });

  it('noindex 페이지의 정적 HTML 은 기존 robots 지시를 하나로 바꾼다', () => {
    const index = '<html><head><meta name="robots" content="index, follow" /><title>x</title></head><body><div class="fallback"><h1>x</h1><noscript>js</noscript></div></body></html>';
    const html = pageHtml(index, { title: '베를린', description: 'd', path: '/guide/berlin', ld: {}, fallbackHtml: '<h1>베를린</h1>', robots: 'noindex, follow' }, 'https://example.com');
    expect(html.match(/<meta name="robots"/g)).toHaveLength(1);
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
  });
});

describe('여행 경비 칼럼', () => {
  it('12편이 있고 주소가 겹치지 않는다', () => {
    expect(ARTICLES).toHaveLength(12);
    expect(new Set(ARTICLES.map((a) => a.slug)).size).toBe(12);
    for (const article of ARTICLES) {
      expect(articleBySlug(article.slug)).toBe(article);
      expect(articlePath(article.slug)).toBe(`/articles/${article.slug}`);
    }
  });

  it('편마다 본문 1,500자 이상·표 1개 이상·FAQ 3개 이상·관련 도시가 있다', () => {
    for (const article of ARTICLES) {
      expect(articleCharCount(article), article.slug).toBeGreaterThanOrEqual(1500);
      const tables = article.blocks.filter((b) => b.k === 'table');
      expect(tables.length, article.slug).toBeGreaterThanOrEqual(1);
      expect(article.faq.length, article.slug).toBeGreaterThanOrEqual(3);
      expect(article.cities.length, article.slug).toBeGreaterThan(0);
      for (const id of article.cities) expect(isIndexedCity(id), `${article.slug}: ${id}`).toBe(true);
      expect(article.sources.length, article.slug).toBeGreaterThan(0);
      expect(article.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('본문 안의 내부 링크는 이 사이트의 실제 주소만 가리킨다', () => {
    const known = new Set(['/', '/guides', '/compare', '/how-it-works', '/guide/currency', '/articles', ...ARTICLES.map((a) => `/articles/${a.slug}`), ...cityIds.map((id) => `/guide/${id}`)]);
    for (const article of ARTICLES) {
      const text = article.blocks
        .map((b) => (b.k === 'p' ? b.text : b.k === 'ul' || b.k === 'ol' ? b.items.join(' ') : ''))
        .join(' ');
      for (const match of text.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)) {
        const href = match[1] ?? '';
        expect(href.startsWith('/') || href.startsWith('https://'), `${article.slug}: ${href}`).toBe(true);
        if (href.startsWith('/')) {
          expect(known, `${article.slug}: ${href}`).toContain(href.split('?')[0]);
          expect(href).not.toContain('?lang=');
        }
      }
    }
  });

  it('정적 HTML 은 제목·설명·Article·FAQ 스키마·표·FAQ 본문을 담고 대체 언어는 ko 하나', () => {
    const article = ARTICLES[0]!;
    const meta = articlePageMeta(article);
    expect(meta.path).toBe('/articles/' + article.slug);
    expect(meta.title).toBe(`${article.title} — 여행 경비 계산기`);
    expect(meta.description).toBe(article.description);
    expect(meta.alternates).toEqual(['ko']);
    const graph = (meta.ld as { '@graph': Array<Record<string, unknown>> })['@graph'];
    expect(graph.some((node) => node['@type'] === 'Article' && node.inLanguage === 'ko')).toBe(true);
    expect(graph.some((node) => node['@type'] === 'FAQPage')).toBe(true);
    expect(meta.fallbackHtml).toContain('<table>');
    expect(meta.fallbackHtml).toContain('<h1>');
    expect(meta.fallbackHtml).toContain('자주 묻는 질문');

    const index = '<html lang="ko"><head><meta charset="UTF-8" /><meta name="robots" content="index, follow" /><title>계산기</title><meta name="description" content="x" /><meta property="og:title" content="x" /><meta property="og:site_name" content="여행 경비 계산기" /><meta property="og:locale" content="ko_KR" /><script nonce="__CSP_NONCE__" type="application/ld+json">{}</script></head><body><div class="fallback"><h1>계산기</h1><noscript>js</noscript></div></body></html>';
    const html = pageHtml(index, meta, 'https://example.com');
    expect(html).toContain(`<link rel="canonical" data-base="https://example.com" href="https://example.com/articles/${article.slug}?lang=ko" />`);
    expect(html).toContain('<link rel="alternate" hreflang="ko"');
    expect(html).not.toContain('hreflang="en"');
    expect(html).toContain(`<h1>${article.title}</h1>`);
  });

  it('목록 페이지는 편마다 제목·설명·확인일을 보여 주고 광고를 넣지 않는다', () => {
    const meta = articleHubMeta();
    expect(meta.path).toBe('/articles');
    for (const article of ARTICLES) expect(meta.fallbackHtml).toContain(`/articles/${article.slug}?lang=ko`);
    expect(hasPublisherContent('/articles')).toBe(false);
    expect(hasPublisherContent('/articles/exchange-and-card-fees')).toBe(true);
    expect(hasPublisherContent('/articles.html')).toBe(false);
  });

  it('화면 문구는 세 언어가 모두 있다', () => {
    for (const lang of ['ko', 'en', 'ja'] as const) {
      expect(ARTICLE_UI[lang].navLabel).toBeTruthy();
      expect(ARTICLE_UI[lang].faqTitle).toBeTruthy();
      expect(ARTICLE_UI[lang].hubTitle).toBeTruthy();
    }
    expect(ARTICLE_UI.en.koreanOnlyNotice).toContain('Korean');
    expect(ARTICLE_UI.ja.koreanOnlyNotice).toContain('韓国語');
  });
});


describe('숙소 큐레이션 칼럼 연동', () => {
  it('숙소 총액 칼럼에 큐레이션·제휴 고지·sponsored 링크가 있다', () => {
    const article = articleBySlug('hotel-total-price')!;
    expect(article.blocks.some((b) => b.k === 'hotelCuration')).toBe(true);
    const html = articlePageMeta(article).fallbackHtml;
    expect(html).toContain('예산 적합도 100점 산식');
    expect(html).toContain('광고·제휴 링크입니다');
    expect(html).toContain('rel="sponsored noopener noreferrer"');
    expect(html).toContain('kr.trip.com/hotels/tokyo-hotels-list-228');
    expect(html).not.toContain('AggregateRating');
  });
});
