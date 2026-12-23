import { describe, expect, it } from 'vitest';
import { affiliateLinksEnabled, hasCitySpecificPartnerLink, tripPartnerLink } from '../../src/data/partner-links';

describe('Trip.com 숙소 제휴 링크', () => {
  it('제휴 링크는 VITE_TRIP_AFFILIATE_LINKS_ENABLED=true 일 때만 켠다', () => {
    expect(affiliateLinksEnabled(undefined)).toBe(false);
    expect(affiliateLinksEnabled('false')).toBe(false);
    expect(affiliateLinksEnabled('true')).toBe(true);
  });

  it.each([
    ['tokyo', 'tokyo-hotels-list-228', '228'],
    ['london', 'london-hotels-list-338', '338'],
    ['paris', 'paris-hotels-list-192', '192'],
    ['bangkok', 'bangkok-hotels-list-359', '359'],
    ['kota-kinabalu', 'list', '1393'],
  ])('%s 목적지 링크에 발급된 추적 정보가 유지된다', (cityId, slug, destinationId) => {
    const ko = new URL(tripPartnerLink('ko', 'hotel', cityId));
    expect(ko.pathname).toContain(slug);
    expect(ko.searchParams.get('Allianceid')).toBe('11407425');
    expect(ko.searchParams.get('SID')).toBe('336341650');
    // en·ja·zh-TW는 2026-12-23 언어별로 발급받은 링크(도메인만 언어별)다.
    for (const [lang, host] of [['en', 'www.trip.com'], ['ja', 'jp.trip.com'], ['zh-TW', 'tw.trip.com']] as const) {
      const url = new URL(tripPartnerLink(lang, 'hotel', cityId));
      expect(url.host).toBe(host);
      expect(url.pathname).toBe('/hotels/list');
      expect(url.searchParams.get('city')).toBe(destinationId);
      expect(url.searchParams.get('Allianceid')).toBe('11407425');
      expect(url.searchParams.get('SID')).toBe('336341650');
      expect(url.searchParams.get('trip_sub3')).toBe('D22535641');
    }
  });

  it('도시별 링크가 없는 경우 기존 일반 검색 링크를 사용한다', () => {
    expect(tripPartnerLink('ko', 'hotel', 'rome')).toBe(tripPartnerLink('ko', 'hotel'));
  });

  it('숙소 이외 상품 링크는 도시 지정에 따라 바뀌지 않는다', () => {
    expect(tripPartnerLink('ja', 'tours', 'tokyo')).toBe(tripPartnerLink('ja', 'tours'));
  });

  it.each([
    ['florence', '687', 'howmuchthere_florence_hotel'],
    ['manchester', '722', 'howmuchthere_manchester_hotel'],
    ['edinburgh', '706', 'howmuchthere_edinburgh_hotel'],
    ['ulaanbaatar', '483', 'howmuchthere_ulaanbaatar_hotel'],
  ])('%s 숙소 링크가 도시와 발급된 추적 정보를 유지한다', (cityId, destinationId, subId) => {
    for (const lang of ['ko', 'en', 'ja'] as const) {
      const url = new URL(tripPartnerLink(lang, 'hotel', cityId));
      expect(url.searchParams.get('city')).toBe(destinationId);
      expect(url.searchParams.get('Allianceid')).toBe('11407425');
      expect(url.searchParams.get('SID')).toBe('336341650');
      expect(url.searchParams.get('trip_sub1')).toBe(subId);
      expect(url.searchParams.get('trip_sub3')).toBe('D21520200');
    }
    expect(hasCitySpecificPartnerLink('hotel', cityId)).toBe(true);
  });

  it.each([
    ['kota-kinabalu', '1393', 'howmuchthere_kotakinabalu_tours'],
    ['florence', '687', 'howmuchthere_florence_tours'],
    ['manchester', '722', 'howmuchthere_manchester_tours'],
    ['edinburgh', '706', 'howmuchthere_edinburgh_tours'],
  ])('%s 투어 링크가 목적지와 발급된 추적 정보를 유지한다', (cityId, destinationId, subId) => {
    for (const lang of ['ko', 'en', 'ja'] as const) {
      const url = new URL(tripPartnerLink(lang, 'tours', cityId));
      expect(url.searchParams.get('searchkey')).toBe(destinationId);
      expect(url.searchParams.get('searchtype')).toBe('1');
      expect(url.searchParams.get('Allianceid')).toBe('11407425');
      expect(url.searchParams.get('SID')).toBe('336341650');
      expect(url.searchParams.get('trip_sub1')).toBe(subId);
      expect(url.searchParams.get('trip_sub3')).toBe('D21520200');
    }
    expect(hasCitySpecificPartnerLink('tours', cityId)).toBe(true);
  });

  it('도시별 투어 링크가 없는 경우 기존 일반 검색 링크를 사용한다', () => {
    expect(tripPartnerLink('ko', 'tours', 'rome')).toBe(tripPartnerLink('ko', 'tours'));
    expect(hasCitySpecificPartnerLink('tours', 'rome')).toBe(false);
  });
});
