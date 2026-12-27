import { describe, expect, it, vi } from 'vitest';
import { page } from '../../worker/page';

describe('worker page redirects', () => {
  it('moves legacy Christmas market URLs to the guide list and preserves a valid language', async () => {
    const assets = { fetch: vi.fn() } as unknown as Fetcher;
    const response = await page(new Request('https://howmuchthere.com/christmas-markets?lang=ja'), assets);

    expect(response.status).toBe(301);
    expect(response.headers.get('location')).toBe('https://howmuchthere.com/guides?lang=ja');
    const zh = await page(new Request('https://howmuchthere.com/christmas-markets?lang=zh-TW'), assets);
    expect(zh.headers.get('location')).toBe('https://howmuchthere.com/guides?lang=zh-TW');
    expect(assets.fetch).not.toHaveBeenCalled();
  });

  it('moves trailing-slash and HTML legacy variants directly to the guide list', async () => {
    const assets = { fetch: vi.fn() } as unknown as Fetcher;

    for (const pathname of ['/christmas-markets/', '/christmas-markets.html']) {
      const response = await page(new Request(`https://howmuchthere.com${pathname}?lang=ko`), assets);
      expect(response.status).toBe(301);
      expect(response.headers.get('location')).toBe('https://howmuchthere.com/guides?lang=ko');
    }

    expect(assets.fetch).not.toHaveBeenCalled();
  });
  it('moves legacy /city/<id> URLs to the guide and defaults to Korean canonical', async () => {
    const assets = { fetch: vi.fn() } as unknown as Fetcher;
    for (const [from, to] of [
      ['https://howmuchthere.com/city/ulaanbaatar', 'https://howmuchthere.com/guide/ulaanbaatar?lang=ko'],
      ['https://howmuchthere.com/city/kota-kinabalu?lang=ja', 'https://howmuchthere.com/guide/kota-kinabalu?lang=ja'],
      ['https://howmuchthere.com/city/tokyo.html', 'https://howmuchthere.com/guide/tokyo?lang=ko'],
    ] as const) {
      const response = await page(new Request(from), assets);
      expect(response.status).toBe(301);
      expect(response.headers.get('location')).toBe(to);
    }
    expect(assets.fetch).not.toHaveBeenCalled();
  });

  it('canonicalizes bare and trailing-slash page URLs to ?lang=ko', async () => {
    const assets = { fetch: vi.fn() } as unknown as Fetcher;
    for (const [from, to] of [
      ['https://howmuchthere.com/', 'https://howmuchthere.com/?lang=ko'],
      ['https://howmuchthere.com/?city=tokyo&nights=3', 'https://howmuchthere.com/?city=tokyo&nights=3&lang=ko'],
      ['https://howmuchthere.com/guides/', 'https://howmuchthere.com/guides?lang=ko'],
      ['https://howmuchthere.com/guide/tokyo/', 'https://howmuchthere.com/guide/tokyo?lang=ko'],
      ['https://howmuchthere.com/guide/tokyo.html', 'https://howmuchthere.com/guide/tokyo?lang=ko'],
    ] as const) {
      const response = await page(new Request(from), assets);
      expect(response.status).toBe(301);
      expect(response.headers.get('location')).toBe(to);
    }
    expect(assets.fetch).not.toHaveBeenCalled();
  });
});
