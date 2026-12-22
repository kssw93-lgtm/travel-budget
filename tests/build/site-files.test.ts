import { describe, expect, it } from 'vitest';
import { SITE_PAGES, adsTxt, adsenseMeta, adsenseScript, headTags, infoFallbackHtml, normalizeSite, pageHtml, replaceFallback, robotsTxt, sitemapXml, staticFooter, llmsTxt } from '../../scripts/site-files';
import { checkAdsenseReady } from '../../scripts/adsense-ready';
import { hasPublisherContent } from '../../src/core/ad-policy';

describe('배포 보조 파일', () => {
  it('사이트 주소가 없으면 sitemap 줄 없는 robots.txt', () => {
    const robots = robotsTxt(normalizeSite(undefined));
    expect(robots.startsWith('User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /_l/\n')).toBe(true);
    expect(robots).not.toContain('Sitemap:');
    expect(normalizeSite('  ')).toBeUndefined();
  });

  it('robots.txt 는 계산기 조합 쿼리만 막고 언어 쿼리는 통과시킨다', () => {
    const robots = robotsTxt('https://example.com');
    for (const p of ['city', 'nights', 'adults', 'children', 'style', 'cur', 'attr', 'apt', 'car', 'shop', 'meals']) expect(robots).toContain(`Disallow: /*?*${p}=`);
    for (const line of robots.split('\n').filter((l) => l.startsWith('Disallow:'))) expect(line).not.toContain('lang');
    const blocked = (url: string) =>
      robots
        .split('\n')
        .filter((l) => l.startsWith('Disallow: '))
        .map((l) => l.slice('Disallow: '.length))
        .some((pattern) => new RegExp('^' + pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')).test(url));
    // 계산기 조합 URL 은 차단
    for (const url of ['/?lang=ko&city=york&nights=1', '/en?lang=en&city=tokyo&adults=2', '/?city=paris', '/?lang=ko&style=comfort&cur=USD']) expect(blocked(url)).toBe(true);
    // 언어별 정상 주소는 허용
    for (const url of ['/guides?lang=ko', '/guide/tokyo?lang=en', '/compare?lang=ja', '/?lang=ko', '/how-it-works?lang=en', '/?lang=zh-TW', '/guide/taipei?lang=zh-TW']) expect(blocked(url)).toBe(false);
  });

  it('사이트 주소가 있으면 robots 에 sitemap, sitemap 에 4개 안내 페이지 × 4개 언어', () => {
    const site = normalizeSite('https://example.com/')!;
    expect(robotsTxt(site)).toContain('Sitemap: https://example.com/sitemap.xml');
    const xml = sitemapXml(site);
    expect(xml.match(/<loc>/g)).toHaveLength(SITE_PAGES.length * 4);
    expect(xml).toContain('<loc>https://example.com/en?lang=en</loc>');
    expect(xml).toContain('<loc>https://example.com/ja?lang=ja</loc>');
    expect(xml).toContain('hreflang="en" href="https://example.com/en?lang=en"');
    for (const p of ['/about', '/privacy', '/terms']) expect(xml).toContain(`<loc>https://example.com${p}?lang=en</loc>`);
    expect(xml).toContain('hreflang="ja"');
    expect(xml).toContain('<loc>https://example.com/?lang=zh-TW</loc>');
    expect(xml).toContain('hreflang="zh-TW" href="https://example.com/?lang=zh-TW"');
    expect(xml).not.toContain('/zh-TW?lang=zh-TW');
    expect(xml).not.toContain('<lastmod>');
  });

  it('사이트맵 lastmod 는 페이지별 날짜가 있을 때만 넣고 언어 주소마다 같은 값을 준다', () => {
    const xml = sitemapXml('https://example.com', SITE_PAGES, (p) => (p.path === '/about' ? '2026-11-30' : undefined));
    expect(xml.match(/<lastmod>2026-11-30<\/lastmod>/g)).toHaveLength(4);
    for (const lang of ['ko', 'en', 'ja', 'zh-TW'])
      expect(xml).toContain(`<loc>https://example.com/about?lang=${lang}</loc><lastmod>2026-11-30</lastmod>`);
    expect(xml.match(/<lastmod>/g)).toHaveLength(4);
  });

  it('정적 푸터는 소개·정책·가이드·비교 링크를 JS 없이 보이는 자리에 둔다', () => {
    const koFooter = staticFooter('ko');
    for (const path of ['/guides', '/compare', '/about', '/privacy', '/terms']) expect(koFooter).toContain(`href="${path}?lang=ko"`);
    expect(staticFooter('en')).toContain('href="/privacy?lang=en"');
    expect(staticFooter('ja')).toContain('href="/terms?lang=ja"');
    expect(staticFooter('zh-TW')).toContain('href="/guides?lang=zh-TW"');
    expect(staticFooter('zh-TW')).toContain('旅遊花費專欄（韓文）');
    const html = replaceFallback('<div class="fallback"><h1>x</h1><noscript>js</noscript></div>', '<h1>y</h1>', koFooter);
    expect(html).toContain('<h1>y</h1>');
    expect(html).toContain('data-static-footer');
    expect(html.indexOf('data-static-footer')).toBeLessThan(html.indexOf('<noscript>'));
  });

  it('canonical 태그는 페이지 경로를 쓴다', () => {
    const tags = headTags('https://example.com', SITE_PAGES.find((p) => p.file === 'privacy.html')!);
    expect(tags[0]).toBe('<link rel="canonical" data-base="https://example.com" href="https://example.com/privacy?lang=ko" />');
  });

  it('홈 canonical과 언어 대체 주소는 영어·일본어 경로 별칭을 쓴다', () => {
    const home = SITE_PAGES[0]!;
    const en = headTags('https://example.com', home, 'en');
    const ja = headTags('https://example.com', home, 'ja');
    expect(en[0]).toBe('<link rel="canonical" data-base="https://example.com" href="https://example.com/en?lang=en" />');
    expect(en).toContain('<link rel="alternate" hreflang="ko" href="https://example.com/?lang=ko" />');
    expect(en).toContain('<link rel="alternate" hreflang="ja" href="https://example.com/ja?lang=ja" />');
    expect(ja[0]).toBe('<link rel="canonical" data-base="https://example.com" href="https://example.com/ja?lang=ja" />');
    const zh = headTags('https://example.com', home, 'zh-TW');
    expect(zh[0]).toBe('<link rel="canonical" data-base="https://example.com" href="https://example.com/?lang=zh-TW" />');
    expect(zh).toContain('<link rel="alternate" hreflang="en" href="https://example.com/en?lang=en" />');
  });

  it('공유 이미지는 언어별 파일을 가리킨다', () => {
    const page = SITE_PAGES[0]!;
    expect(headTags('https://example.com', page, 'ko')).toContain('<meta property="og:image" content="https://example.com/og-image.png?v=20261110" />');
    expect(headTags('https://example.com', page, 'en')).toContain('<meta property="og:image" content="https://example.com/og-image-en.png?v=20261110" />');
    expect(headTags('https://example.com', page, 'ja')).toContain('<meta name="twitter:image" content="https://example.com/og-image-ja.png?v=20261110" />');
    expect(headTags('https://example.com', page, 'zh-TW')).toContain('<meta property="og:image" content="https://example.com/og-image-en.png" />');
  });

  it('ads.txt 는 게시자 ID 가 있을 때만, 형식이 맞을 때만 만든다', () => {
    expect(adsTxt(undefined)).toBeNull();
    expect(adsTxt('')).toBeNull();
    expect(adsTxt('pub-0000000000000000')).toBe('google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n');
    expect(adsTxt('ca-pub-0000000000000000')).toContain('pub-0000000000000000');
    expect(() => adsTxt('pub-123')).toThrow();
  });

  it('AdSense 스크립트는 ads.txt 와 같은 게시자 ID 를 쓴다', () => {
    expect(adsenseScript(undefined, '/guide/rome')).toBeNull();
    expect(adsenseScript('pub-0000000000000000', '/')).toContain('adsbygoogle.js?client=ca-pub-0000000000000000');
    expect(adsenseScript('pub-0000000000000000', '/guides')).toBeNull();
    expect(adsenseScript('pub-0000000000000000', '/guide/rome?lang=en')).toBe('<script nonce="__CSP_NONCE__" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-0000000000000000" crossorigin="anonymous"></script>');
  });

  it('본문이 충분한 페이지에서만 자동 광고를 허용한다', () => {
    expect(hasPublisherContent('/?lang=ja')).toBe(true);
    expect(hasPublisherContent('/how-it-works?lang=en')).toBe(true);
    expect(hasPublisherContent('/compare')).toBe(true);
    expect(hasPublisherContent('/guide/rome.html')).toBe(true);
    for (const path of ['/about', '/guides', '/privacy', '/terms', '/404.html']) {
      expect(hasPublisherContent(path)).toBe(false);
    }
  });
});

describe('정적 페이지 HTML', () => {
  const index = '<html lang="ko"><head><title>계산기</title><meta name="description" content="x" /><meta property="og:title" content="x" /><meta property="og:site_name" content="여행 경비 계산기" /><meta property="og:locale" content="ko_KR" /><meta property="og:locale:alternate" content="en_US" /><script nonce="__CSP_NONCE__" type="application/ld+json">{"@type":"WebApplication"}</script><link rel="canonical" data-base="https://a.com" href="https://a.com/?lang=ko" /></head><body><div id="root"><div class="fallback"><h1>계산기</h1><noscript>js</noscript></div></div></body></html>';
  it('제목·설명·JSON-LD·canonical·본문을 페이지 것으로 바꾸고 스크립트는 둔다', () => {
    const html = pageHtml(index, { title: '도쿄 <가이드>', description: '"설명"', path: '/guide/tokyo', ld: { a: '</script>' }, fallbackHtml: '<h1>도쿄</h1>' }, 'https://a.com');
    expect(html).toContain('<title>도쿄 &lt;가이드&gt;</title>');
    expect(html).toContain('content="&quot;설명&quot;"');
    expect(html).not.toContain('</script></script>');
    expect(html).toContain('{"a":"\\u003c/script>"}');
    expect(html).not.toContain('"@type":"WebApplication"');
    expect(html).toContain('href="https://a.com/guide/tokyo?lang=ko"');
    expect(html).not.toContain('href="https://a.com/?lang=ko"');
    expect(html).toContain('<h1>도쿄</h1>');
    expect(html).not.toContain('<h1>계산기</h1>');
    expect(html).toContain('<script nonce="__CSP_NONCE__" type="application/ld+json">');
  });

  it('메타 설명 속 통화기호 $를 바꾸거나 지우지 않는다', () => {
    const html = pageHtml(index, { title: 'New York', description: 'Meal $12.52 · range $212.52–$279.34', path: '/guide/new-york', ld: {}, fallbackHtml: '<h1>New York</h1>' }, 'https://a.com');
    expect(html).toContain('content="Meal $12.52 · range $212.52–$279.34"');
  });

  it('영어·일본어·번체 정적 공유 메타데이터에도 해당 언어 이미지를 넣는다', () => {
    const en = pageHtml(index, { title: 'Travel Budget', description: 'Estimate local trip costs.', path: '/', lang: 'en', ld: {}, fallbackHtml: '<h1>Travel Budget</h1>' }, 'https://a.com');
    const ja = pageHtml(index, { title: '旅行費用計算機', description: '現地の旅行費用を計算します。', path: '/', lang: 'ja', ld: {}, fallbackHtml: '<h1>旅行費用計算機</h1>' }, 'https://a.com');
    expect(en).toContain('<meta property="og:site_name" content="Travel Budget Calculator" />');
    expect(en).toContain('<meta property="og:image" content="https://a.com/og-image-en.png?v=20261110" />');
    expect(en).toContain('<meta property="og:locale:alternate" content="ko_KR" />');
    expect(en).toContain('<meta property="og:locale:alternate" content="ja_JP" />');
    expect(en).not.toContain('<meta property="og:locale:alternate" content="en_US" />');
    expect(ja).toContain('<meta property="og:site_name" content="旅行費用計算機" />');
    expect(ja).toContain('<meta property="og:image" content="https://a.com/og-image-ja.png?v=20261110" />');
    expect(ja).toContain('<meta property="og:locale:alternate" content="ko_KR" />');
    expect(ja).toContain('<meta property="og:locale:alternate" content="en_US" />');
    expect(ja).not.toContain('<meta property="og:locale:alternate" content="ja_JP" />');
    expect(en).toContain('<meta property="og:locale:alternate" content="zh_TW" />');
    expect(en.match(/property="og:locale:alternate"/g)).toHaveLength(3);
    expect(ja.match(/property="og:locale:alternate"/g)).toHaveLength(3);
    const zh = pageHtml(index, { title: '旅遊預算計算機', description: '估算當地旅遊花費。', path: '/', lang: 'zh-TW', ld: {}, fallbackHtml: '<h1>旅遊預算計算機</h1>' }, 'https://a.com');
    expect(zh).toContain('<html lang="zh-TW">');
    expect(zh).toContain('<meta property="og:locale" content="zh_TW" />');
    expect(zh).toContain('<meta property="og:image" content="https://a.com/og-image-en.png" />');
    expect(zh).toContain('href="https://a.com/?lang=zh-TW"');
    expect(zh.match(/property="og:locale:alternate"/g)).toHaveLength(3);
    expect(en.match(/name="twitter:image:alt"/g)).toHaveLength(1);
  });
});

describe('AdSense 신청 준비', () => {
  it('소유권 확인 메타 태그는 게시자 ID 가 있을 때만, 형식이 맞을 때만', () => {
    expect(adsenseMeta(undefined)).toBeNull();
    expect(adsenseMeta('pub-1234567890123456')).toBe('<meta name="google-adsense-account" content="ca-pub-1234567890123456" />');
    expect(adsenseMeta('ca-pub-1234567890123456')).toContain('content="ca-pub-1234567890123456"');
    expect(() => adsenseMeta('pub-1')).toThrow();
  });

  it('자동 광고 스크립트는 등록된 게시자 ID로만 표준 head 코드를 만든다', () => {
    expect(adsenseScript(undefined, '/compare')).toBeNull();
    expect(adsenseScript('pub-1234567890123456', '/compare')).toBe('<script nonce="__CSP_NONCE__" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456" crossorigin="anonymous"></script>');
    expect(adsenseScript('pub-1234567890123456', '/about')).toBeNull();
    expect(() => adsenseScript('pub-1', '/guide/tokyo')).toThrow();
  });

  it('안내 페이지 정적 본문: 화면과 같은 문구·자리표시자 채움·이스케이프·문의처', () => {
    const text = { title: '방침 <A>', lead: '{n}개 도시', effective: '시행일 {date}', sections: [{ h: '쿠키', body: ['Google 광고'] }] };
    const contact = { title: '문의', label: '이메일:', email: null };
    const html = infoFallbackHtml(text, { n: 16, date: '2026-10-02' }, contact);
    expect(html).toContain('<h1>방침 &lt;A&gt;</h1>');
    expect(html).toContain('<p>16개 도시</p>');
    expect(html).toContain('<p>시행일 2026-10-02</p>');
    expect(html).toContain('<h2>쿠키</h2>');
    expect(html).not.toContain('<h2>문의</h2>'); // 이메일이 없으면 문의 절 없음
    expect(infoFallbackHtml(text, {}, { ...contact, email: 'a@b.kr' })).toContain('<p>이메일: a@b.kr</p>');
  });

  it('신청 전 점검은 빈 빌드 결과에서 실패 항목과 할 일을 알려 준다', () => {
    const results = checkAdsenseReady('/nonexistent-dist');
    expect(results.some((r) => !r.ok && r.fix.includes('npm run build'))).toBe(true);
    expect(results.find((r) => r.item.includes('ads.txt'))?.ok).toBe(false);
  });
});

describe('RSS 피드(네이버 서치어드바이저 제출용)', () => {
  it('도시 가이드마다 item 이 있고 제목·설명은 XML 이스케이프된다', async () => {
    const { rssXml } = await import('../../scripts/site-files');
    const xml = rssXml('https://example.com', [{ title: 'A & B <도쿄>', path: '/guide/tokyo', description: '"설명"' }], '2026-10-16');
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain('<link>https://example.com/guide/tokyo?lang=ko</link>');
    expect(xml).toContain('A &amp; B &lt;도쿄&gt;');
    expect(xml).toContain('&quot;설명&quot;');
    expect(xml).toContain('<pubDate>Thu, 15 Oct 2026 15:00:00 GMT</pubDate>');
  });

  it('llms.txt: 요약·주요 페이지·도시 가이드 영어 주소, 나라와 같은 이름은 한 번만', () => {
    const txt = llmsTxt('https://example.com', [{ path: '/guide/tokyo', name: 'Tokyo', country: 'Japan' }, { path: '/guide/singapore', name: 'Singapore', country: 'Singapore' }], '2026-10-17', { asOf: '2026-10-16', count: 42 });
    expect(txt).toMatch(/^# Travel Budget Calculator/);
    expect(txt).toContain('in 2 cities');
    expect(txt).toContain('- [Tokyo, Japan](https://example.com/guide/tokyo?lang=en)');
    expect(txt).toContain('- [Singapore](https://example.com/guide/singapore?lang=en)');
    expect(txt).toContain('Price data as of 2026-10-17');
    expect(txt).toContain('exchange rates as of 2026-10-16 (42 currencies');
    expect(txt).toContain('/guide/currency?lang=en');
  });
});
