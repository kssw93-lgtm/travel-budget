import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { CURRENCY_COUNT, expect, fillTrip, mockRates, test } from './helpers';

const axe = (page: Page) => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);

test.describe('접근성(axe, WCAG 2.1 AA)', () => {
  const cases: Array<[string, (p: Page) => Promise<void>]> = [
    ['계산기 · 계산 가능 결과', async (p) => { await p.goto('/'); await fillTrip(p); await expect(p.getByTestId('total')).toBeVisible(); }],
    ['계산기 · 자세히 설정 펼침', async (p) => { await p.goto('/?city=tokyo&tm=pass&pass=TYO-TR-003&dk=Beer~600&drink=1'); await expect(p.getByTestId('plan-drinks')).toBeVisible(); }],
    ['계산기 · 입력 오류', async (p) => { await p.goto('/'); await fillTrip(p, { nights: '0' }); await expect(p.locator('#err-nights')).toBeVisible(); }],
    ['도시 가이드', async (p) => { await p.goto('/guide/bangkok'); await expect(p.getByTestId('guide-notes')).toBeVisible(); }],
    ['사이트 소개', async (p) => { await p.goto('/about'); await expect(p.getByTestId('about')).toBeVisible(); }],
    ['개인정보처리방침', async (p) => { await p.goto('/privacy'); await expect(p.getByTestId('privacy')).toBeVisible(); }],
  ];
  for (const lang of ['ko', 'en'] as const) {
    for (const [name, open] of cases) {
      test(`${lang} · ${name}`, async ({ page }) => {
        await mockRates(page);
        await page.addInitScript((l) => localStorage.setItem('lang', l), lang);
        await open(page);
        await page.locator('details').evaluateAll((ds) => ds.forEach((d) => d.setAttribute('open', '')));
        const { violations } = await axe(page).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      });
    }
  }

  test('키보드만으로 입력·스타일 선택·언어 전환이 가능하고 포커스가 보인다', async ({ page }) => {
    await mockRates(page);
    await page.goto('/');
    // 화면(React)이 붙은 뒤에 Tab 을 눌러야 첫 초점이 건너뛰기 링크로 간다(그 전에는 정적 HTML 만 있다)
    await page.getByRole('link', { name: '본문으로 건너뛰기' }).waitFor({ state: 'attached' });
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: '본문으로 건너뛰기' })).toBeFocused();
    await page.locator('input[name="style"][value="standard"]').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('input[name="style"][value="comfort"]')).toBeChecked();
    await page.getByRole('button', { name: 'English' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test.describe('URL 입력 상태 보존', () => {
  test('입력·언어·통화가 URL 에 담겨 새로고침 후에도 유지된다', async ({ page }) => {
    await mockRates(page);
    await page.goto('/');
    await fillTrip(page, { city: 'paris', nights: '5', adults: '3', children: '1' });
    await page.getByLabel('여유형').check({ force: true });
    await page.selectOption('#currency', 'JPY');
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page).toHaveURL(/city=paris/);
    await expect(page).toHaveURL(/cur=JPY/);
    await expect(page).toHaveURL(/lang=en/);
    await page.reload();
    await expect(page.locator('#city')).toHaveValue('paris');
    await expect(page.locator('#date')).toHaveValue('2026-11-04');
    await expect(page.locator('#nights')).toHaveValue('5');
    await expect(page.locator('#adults')).toHaveValue('3');
    await expect(page.locator('#children')).toHaveValue('1');
    await expect(page.locator('input[name="style"][value="comfort"]')).toBeChecked();
    await expect(page.locator('#currency')).toHaveValue('JPY');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('공유 링크로 바로 열면 그 조건으로 계산된다(언어와 통화는 서로 독립)', async ({ page }) => {
    await mockRates(page);
    await page.goto('/?lang=ko&city=london&date=2026-12-01&nights=2&adults=1&children=0&style=budget&cur=USD');
    await expect(page.locator('#city')).toHaveValue('london');
    await expect(page.locator('#currency')).toHaveValue('USD');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('현지에서 얼마나');
    await expect(page.getByTestId('result')).toContainText('런던');
  });

  test('잘못된 URL 값은 무시하고 기본값을 쓴다', async ({ page }) => {
    await mockRates(page);
    await page.goto('/?city=atlantis&style=luxury&cur=<script>&lang=xx');
    await expect(page.locator('#city')).toHaveValue('');
    await expect(page.locator('input[name="style"][value="standard"]')).toBeChecked();
    await expect(page.locator('#currency')).toHaveValue('KRW');
  });

  test('소개 페이지에 다녀와도 계산기 입력이 유지된다', async ({ page }) => {
    await mockRates(page);
    await page.goto('/');
    await fillTrip(page, { city: 'bangkok', nights: '6' });
    await page.getByRole('navigation').getByRole('link', { name: '사이트 소개' }).click();
    await expect(page).toHaveURL(/\/about\?lang=ko/);
    await page.getByRole('navigation').getByRole('link', { name: '계산기' }).click();
    await expect(page.locator('#city')).toHaveValue('bangkok');
    await expect(page.locator('#nights')).toHaveValue('6');
    await page.goBack();
    await page.goBack();
    await expect(page.locator('#city')).toHaveValue('bangkok');
  });
});

test.describe('광고 자리 CLS', () => {
  test('가격 표본을 따로 받아도 레이아웃 이동(CLS)이 0.1 미만이고 빈 광고 자리는 숨긴다', async ({ page }) => {
    await mockRates(page);
    await page.addInitScript(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as Array<PerformanceEntry & { value: number; hadRecentInput: boolean }>) {
          if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/?city=tokyo&date=2026-11-04&nights=3&adults=2&children=0&style=standard&cur=KRW');
    await expect(page.getByTestId('total')).toBeVisible({ timeout: 5000 });
    await expect(page.getByTestId('total')).toContainText('₩', { timeout: 5000 }); // 환율 적용 후 선택 통화 금액
    await page.waitForTimeout(300);
    const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
    expect(cls).toBeLessThan(0.1);
    for (const slot of await page.locator('.ad-slot').all()) {
      await expect(slot).toHaveAttribute('data-state', 'placeholder');
      await expect(slot).toHaveAttribute('aria-hidden', 'true');
      expect(await slot.boundingBox()).toBeNull();
    }
  });
});

test.describe('SEO 메타', () => {
  test('홈의 도시 표·3박 4일 예시·FAQ가 화면에도 보이고 빈 광고·제휴 링크는 없다', async ({ page }) => {
    await mockRates(page);
    await page.goto('/?lang=ko&city=tokyo&date=2026-11-04&nights=3&adults=1&children=0&style=standard&cur=JPY');
    const reference = page.getByTestId('home-reference');
    await expect(reference).toBeVisible();
    await expect(reference.locator('[data-home-city]')).toHaveCount(6);
    await expect(page.getByTestId('home-trip-example')).toContainText('오사카 3박 4일 계산 예시');
    await expect(page.getByTestId('home-faq').locator('details')).toHaveCount(5);
    await expect(page.locator('[data-ad-slot]:visible')).toHaveCount(0);
    await expect(page.locator('a[href*="Allianceid"], a[href*="trip_sub"]')).toHaveCount(0);
  });

  test('계산기: 언어별 제목·설명·OG·lang 이 바뀐다', async ({ page }) => {
    await mockRates(page);
    await page.goto('/?lang=ko');
    await expect(page).toHaveTitle('여행 경비 계산기 | 189개 도시 현지 물가');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /식비·교통비·관광지 입장료/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', '여행 경비 계산기 | 189개 도시 현지 물가');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'ko_KR');
    await expect(page.locator('meta[property="og:locale:alternate"][content="en_US"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:locale:alternate"][content="ja_JP"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:locale:alternate"][content="zh_TW"]')).toHaveCount(1);
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page).toHaveTitle(/Travel Budget Calculator/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', new RegExp(`meals, transit and attraction costs in 189 cities across ${CURRENCY_COUNT} currencies`));
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveCount(3);
    await expect(page.locator('meta[property="og:locale:alternate"][content="ko_KR"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:locale:alternate"][content="ja_JP"]')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.getByRole('button', { name: '日本語' }).click();
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'ja_JP');
    await page.getByRole('button', { name: '繁體中文' }).click();
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'zh_TW');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW');
    await expect(page.locator('meta[property="og:locale:alternate"][content="ko_KR"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:locale:alternate"][content="en_US"]')).toHaveCount(1);
  });

  test('소개·개인정보 페이지는 정적 HTML 부터 자체 제목·설명을 가진다', async ({ page, request }) => {
    for (const [file, title] of [['/about.html', '사이트 소개'], ['/privacy.html', '개인정보처리방침'], ['/terms.html', '이용약관']] as const) {
      const html = await (await request.get(file)).text();
      expect(html).toContain(`<title>${title} — 여행 경비 계산기`);
      expect(html).toContain('application/ld+json');
    }
    await mockRates(page);
    await page.goto('/about?lang=ko');
    await expect(page).toHaveTitle('사이트 소개 — 여행 경비 계산기');
    await page.goto('/privacy?lang=en');
    await expect(page).toHaveTitle(/^Privacy Policy — /);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /[Pp]rivacy/);
    await page.goto('/terms?lang=ko');
    await expect(page).toHaveTitle('이용약관 — 여행 경비 계산기');
    await expect(page.getByTestId('terms')).toContainText('예약이나 결제를 받지 않습니다');
  });

  test('robots.txt 와 정적 대체 본문이 있다', async ({ request }) => {
    expect(await (await request.get('/robots.txt')).text()).toContain('User-agent: *');
    const index = await (await request.get('/')).text();
    expect(index).toContain('<title>여행 경비 계산기 | 189개 도시 현지 물가</title>');
    expect(index).toContain(`189개 도시의 식비·교통비·관광지 입장료를 ${CURRENCY_COUNT}개 통화로 계산하세요.`);
    expect(index).toContain('<h1>현지에서 얼마나 쓸까?</h1>');
    expect(index).toContain('<h2>이 예상액은 이렇게 만들어집니다</h2>');
    expect(index).toContain('application/ld+json');
    expect(index).toContain('google-adsense-account');
    const homeHead = index.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? '';
    expect(homeHead).toContain('<script nonce="__CSP_NONCE__" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8704899603701516" crossorigin="anonymous"></script>');
    expect(homeHead.match(/adsbygoogle\.js/g)).toHaveLength(1);
    expect(index.match(/data-home-city=/g)).toHaveLength(6);
    for (const cityId of ['tokyo', 'osaka', 'bangkok', 'paris', 'new-york', 'rome']) expect(index).toContain(`data-home-city="${cityId}"`);
    expect(index).toContain('오사카 3박 4일 계산 예시');
    expect(index).toContain('자주 묻는 질문');
    expect(index.match(/<summary>/g)?.length).toBeGreaterThanOrEqual(4);
    for (const [lang, file] of [['en', 'dist/_l/en/index.html'], ['ja', 'dist/_l/ja/index.html']] as const) {
      const localizedHome = readFileSync(file, 'utf8');
      const localizedHead = localizedHome.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? '';
      expect(localizedHead).toContain('adsbygoogle.js?client=ca-pub-8704899603701516');
      expect(localizedHead.match(/adsbygoogle\.js/g)).toHaveLength(1);
      expect(localizedHome.match(/data-home-city=/g)).toHaveLength(6);
      expect(localizedHome).toContain(lang === 'en' ? 'Frequently asked questions' : 'よくある質問');
      expect(localizedHome.match(/<summary>/g)?.length).toBeGreaterThanOrEqual(4);
    }
    expect(readFileSync('dist/how-it-works.html', 'utf8')).toContain('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-');
    expect(readFileSync('dist/guide/rome.html', 'utf8')).toContain('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-');
    for (const file of [
      'dist/about.html', 'dist/privacy.html', 'dist/terms.html', 'dist/guides.html',
      'dist/_l/en/about.html', 'dist/_l/en/privacy.html', 'dist/_l/en/terms.html', 'dist/_l/en/guides.html',
      'dist/_l/ja/about.html', 'dist/_l/ja/privacy.html', 'dist/_l/ja/terms.html', 'dist/_l/ja/guides.html',
    ]) {
      expect(readFileSync(file, 'utf8')).not.toContain('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-');
    }
    for (const file of ['dist/guides.html', 'dist/_l/en/guides.html', 'dist/_l/ja/guides.html']) {
      const html = readFileSync(file, 'utf8');
      const groups = [...html.matchAll(/<h2[^>]*>[\s\S]*?<\/h2>\s*<ul>([\s\S]*?)<\/ul>/gi)];
      expect(groups.length).toBeGreaterThan(0);
      expect(groups.every((group) => /<li>/.test(group[1] ?? ''))).toBe(true);
    }
  });

  test('여행 경비 칼럼: 목록·글 정적 HTML 과 화면이 있고, 색인에서 뺀 도시 가이드는 noindex 다', async ({ page, request }) => {
    const hub = await (await request.get('/articles?lang=ko')).text();
    expect(hub).toContain('<title>여행 경비 칼럼 — 여행 경비 계산기</title>');
    expect(hub).toContain('<h1>여행 경비 칼럼</h1>');
    for (const slug of ['exchange-and-card-fees', 'japan-transit-pass', 'new-rules-2026-2027']) {
      expect(hub).toContain(`/articles/${slug}?lang=ko`);
    }
    const article = await (await request.get('/articles/japan-transit-pass?lang=ko')).text();
    expect(article).toContain('<title>도쿄·오사카·교토·후쿠오카 교통패스');
    expect(article).toContain('<table>');
    expect(article).toContain('자주 묻는 질문');
    expect(article).toContain('application/ld+json');
    expect(article).toContain('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-');
    expect(article).not.toContain('hreflang="en"');

    const indexed = await (await request.get('/guide/tokyo?lang=ko')).text();
    expect(indexed).toContain('<meta name="robots" content="index, follow" />');
    const noindexed = await (await request.get('/guide/berlin?lang=ko')).text();
    expect(noindexed).toContain('<meta name="robots" content="noindex, follow" />');
    expect(noindexed.match(/<meta name="robots"/g)).toHaveLength(1);
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap.match(/<loc>/g)!.length).toBeLessThan(200);
    expect(sitemap).not.toContain('/guide/berlin');
    expect(sitemap).toContain('/articles/japan-transit-pass?lang=ko');

    await mockRates(page);
    await page.goto('/articles?lang=ko');
    await expect(page.getByTestId('articles-hub')).toBeVisible();
    await page.getByRole('link', { name: /교통패스/ }).first().click();
    await expect(page.getByTestId('article')).toBeVisible();
    await expect(page).toHaveURL(/\/articles\/japan-transit-pass/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('교통패스');
    await expect(page.locator('main table')).toHaveCount(4);
  });

  test('도시 가이드와 번역 홈은 페이지·언어에 맞는 JSON-LD를 내보낸다', async () => {
    // Vite preview does not run the Worker that maps public language URLs to these assets.
    const guideHtml = readFileSync('dist/_l/en/guide/rome.html', 'utf8');
    const guideJson = guideHtml.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)?.[1];
    expect(guideJson).toBeTruthy();
    const guideSchema = JSON.parse(guideJson!);
    expect(guideSchema['@graph']).toEqual(expect.arrayContaining([
      expect.objectContaining({ '@type': 'Article', inLanguage: 'en' }),
    ]));

    const homeHtml = readFileSync('dist/_l/ja/index.html', 'utf8');
    const homeJson = homeHtml.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)?.[1];
    expect(homeJson).toBeTruthy();
    const homeSchema = JSON.parse(homeJson!);
    expect(homeSchema).toMatchObject({ '@type': 'WebApplication', inLanguage: 'ja' });
  });
});

test.describe('외부 링크', () => {
  test('모든 외부 링크는 http(s)이고 새 창·opener 차단·새 창 안내가 있다', async ({ page }) => {
    await mockRates(page);
    for (const [url, min] of [['/?city=tokyo&date=2026-11-04', 5], ['/privacy', 1]] as const) {
      await page.goto(url);
      // Calculator source links are rendered after the price bundle is loaded on demand.
      await expect.poll(() => page.locator('main a[target="_blank"], main a[href^="http"]').count()).toBeGreaterThan(min);
      await page.locator('details').evaluateAll((ds) => ds.forEach((d) => d.setAttribute('open', '')));
      const links = page.locator('main a[target="_blank"], main a[href^="http"]');
      for (const a of await links.all()) {
        await expect(a).toHaveAttribute('href', /^https?:\/\//);
        await expect(a).toHaveAttribute('target', '_blank');
        await expect(a).toHaveAttribute('rel', /noopener/);
        expect(await a.locator('.sr-only').count()).toBe(1);
      }
    }
  });
});
