import { describe, expect, it } from 'vitest';
import { contentLang, DEFAULT_CURRENCY, isLang, langFromNavigator, LANG_NAMES, LOCALES, localName } from '../../src/i18n';
import { CITY_INTRO_ZH_TW, CITY_ZH_TW, COUNTRY_ZH_TW } from '../../src/i18n/places';
import { INDEXED_CITY_IDS } from '../../src/core/index-policy';
import { localizedPagePath, localizedPageUrl } from '../../src/core/site-url';
import { localizeUnit } from '../../src/i18n/unit';
import { sourceLabel } from '../../src/i18n/source';
import { tripPartnerLink } from '../../src/data/partner-links';
import { conversionRows, reverseRows } from '../../src/core/currency-amounts';
import { COMMON_CURRENCIES } from '../../src/ui/currencies';
import { calculatorPath, readLang } from '../../src/ui/urlState';
import { ARTICLE_UI } from '../../src/content/articles';
import { matchCity } from '../../src/ui/TripForm';
import type { City } from '../../src/core/types';
import cities from '../../src/data/generated/cities.json';

describe('zh-TW 번체판', () => {
  it('언어·로케일·기본 통화(TWD)와 본문 fallback(en)', () => {
    expect(isLang('zh-TW')).toBe(true);
    expect(LOCALES['zh-TW']).toBe('zh-TW');
    expect(LANG_NAMES['zh-TW']).toBe('繁體中文');
    expect(DEFAULT_CURRENCY['zh-TW']).toBe('TWD');
    expect(contentLang('zh-TW')).toBe('en');
    expect(localName('zh-TW', '도쿄', 'Tokyo', '東京')).toBe('Tokyo');
    expect(localName('zh-TW', '도쿄', 'Tokyo', '東京', '東京')).toBe('東京');
  });

  it('브라우저 언어 감지: 번체만 zh-TW, 간체는 en', () => {
    for (const nav of ['zh-TW', 'zh-HK', 'zh-Hant', 'zh-Hant-TW']) expect(langFromNavigator(nav)).toBe('zh-TW');
    for (const nav of ['zh-CN', 'zh-Hans', 'zh-Hans-CN', 'zh']) expect(langFromNavigator(nav)).toBe('en');
    expect(langFromNavigator('ko-KR')).toBe('ko');
    expect(langFromNavigator('ja-JP')).toBe('ja');
  });

  it('새 경로 없이 ?lang=zh-TW 를 쓰고 기존 en/ja 별칭은 그대로', () => {
    expect(localizedPagePath('/', 'zh-TW')).toBe('/');
    expect(localizedPagePath('/guide/tokyo', 'zh-TW')).toBe('/guide/tokyo');
    expect(localizedPageUrl('https://example.com', '/', 'zh-TW')).toBe('https://example.com/?lang=zh-TW');
    expect(localizedPagePath('/', 'en')).toBe('/en');
    expect(localizedPagePath('/', 'ja')).toBe('/ja');
    expect(calculatorPath('/', 'zh-TW')).toBe('/');
    expect(readLang('?lang=zh-TW')).toBe('zh-TW');
  });

  it('핵심 도시 30곳만 번체 이름·소개가 있고 금액이 없다', () => {
    expect(Object.keys(CITY_ZH_TW).sort()).toEqual([...INDEXED_CITY_IDS].sort());
    expect(Object.keys(CITY_INTRO_ZH_TW).sort()).toEqual([...INDEXED_CITY_IDS].sort());
    for (const intro of Object.values(CITY_INTRO_ZH_TW)) expect(intro).not.toMatch(/[0-9]/);
    expect(CITY_ZH_TW['taipei']).toBe('台北');
    expect(CITY_ZH_TW['sydney']).toBe('雪梨');
    expect(COUNTRY_ZH_TW['Japan']).toBe('日本');
  });

  it('도시 검색이 번체 이름으로 핵심 도시를 찾는다', () => {
    const list = cities as City[];
    const tokyo = list.find((c) => c.id === 'tokyo')!;
    const taipei = list.find((c) => c.id === 'taipei')!;
    expect(matchCity(tokyo, '東京')).toBe(true);
    expect(matchCity(taipei, '台北')).toBe(true);
    expect(matchCity(taipei, '台灣')).toBe(true);
  });

  it('TWD·HKD 가 표시 통화 목록에 있고 환산표는 TWD 기준', () => {
    expect(COMMON_CURRENCIES).toContain('TWD');
    expect(COMMON_CURRENCIES).toContain('HKD');
    expect(conversionRows('zh-TW', 'TWD').map((r) => r.to)).not.toEqual(conversionRows('zh-TW', 'KRW').map((r) => r.to));
    expect(reverseRows('zh-TW', 'TWD').map((r) => r.from).join(' ')).toContain('10,000');
    expect(reverseRows('zh-TW', 'TWD').map((r) => r.from).join(' ')).toContain('50,000');
    expect(reverseRows('ko-KR').map((r) => r.from).join(' ')).toContain('100,000');
  });

  it('단위·출처·제휴 링크·칼럼 안내가 번체판 규칙을 따른다', () => {
    expect(localizeUnit('zh-TW', '성인 1인 1회', 'food')).not.toMatch(/[가-힣]/);
    expect(localizeUnit('zh-TW', '1잔 (중)')).not.toMatch(/[가-힣]/);
    expect(sourceLabel('zh-TW', '공식 사이트', 'https://example.com/x')).toBe('example.com');
    expect(tripPartnerLink('zh-TW', 'hotel', 'tokyo')).toContain('https://tw.trip.com/hotels/list?city=228');
    expect(ARTICLE_UI['zh-TW'].koreanOnlyNotice).toContain('韓文');
  });
});
