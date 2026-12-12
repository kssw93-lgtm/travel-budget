import { test as base, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

/**
 * 화면이 지원한다고 말하는 통화 수. 환율표(data/rates/rates-current.json)에서 세어
 * ECB 고시 통화 + ECB 미고시 통화 + EUR 이다(src/core/rates/static.ts 와 같은 규칙).
 * 환율표는 매일 자동 갱신되므로 테스트에 숫자를 박지 않는다.
 */
const RATES_TABLE = JSON.parse(readFileSync('data/rates/rates-current.json', 'utf8')) as {
  ecb: { perEUR: Record<string, number> };
  perUSD: Record<string, unknown>;
};
export const CURRENCY_COUNT = new Set([...Object.keys(RATES_TABLE.ecb.perEUR), ...Object.keys(RATES_TABLE.perUSD), 'EUR']).size;

/** 브라우저가 직접 부르는 공개 환율 API(서버 장애 시 대체). 테스트는 외부 네트워크에 기대지 않도록 모두 가로챈다 */
export const PUBLIC_RATE_HOSTS = ['open.er-api.com', 'api.frankfurter.dev', 'cdn.jsdelivr.net'];

/**
 * 외부 공개 환율 API(open.er-api.com 등)를 막는다. 페이지는 환율을 서버에서 받지 않고 빌드된 고정표를 쓰므로,
 * 브라우저가 실수로 외부 환율 API 를 부르는 회귀가 나면 이 차단이 콘솔 오류로 드러난다.
 */
export async function mockRates(page: Page) {
  await page.route(/open\.er-api\.com|api\.frankfurter\.dev|cdn\.jsdelivr\.net\/npm\/@fawazahmed0/, (route) =>
    route.fulfill({ status: 503, headers: { 'access-control-allow-origin': '*' }, body: '' }),
  );
}

export async function fillTrip(page: Page, o: { city?: string; date?: string; nights?: string; adults?: string; children?: string } = {}) {
  await page.selectOption('#city', o.city ?? 'tokyo');
  await page.fill('#date', o.date ?? '2026-11-04');
  await page.fill('#nights', o.nights ?? '3');
  await page.fill('#adults', o.adults ?? '2');
  await page.fill('#children', o.children ?? '0');
}

/**
 * 모든 테스트에서 브라우저 콘솔 오류와 처리되지 않은 예외를 모아, 테스트가 끝날 때 하나라도 있으면 실패시킨다.
 * 예외: 환율 장애를 일부러 흉내 낸 /api/rates 503 응답의 리소스 로드 오류.
 */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [
    async ({ page }, use) => {
      // 음식 사진(위키미디어 공용)은 테스트 환경에서 외부 접속이 막혀 있으므로 1×1 PNG 로 대신 응답한다
      await page.route('https://upload.wikimedia.org/**', (route) =>
        route.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64') }),
      );
      await page.route('https://pagead2.googlesyndication.com/**', (route) =>
        route.fulfill({ contentType: 'application/javascript', body: '' }),
      );
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() !== 'error') return;
        const where = msg.location().url;
        if (where.includes('/api/rates') || PUBLIC_RATE_HOSTS.some((h) => where.includes(h))) return;
        errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
      await use(errors);
      expect(errors, '브라우저 콘솔 오류').toEqual([]);
    },
    { auto: true },
  ],
});
export { expect };
