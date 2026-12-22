import { COUNTRY_GUIDES } from '../data/country-guides';
import type { City, CityMemo } from './types';

type Language = 'ko' | 'en' | 'ja' | 'zh-TW';

const topics = [
  /^(팁|식당 팁)|^tipping\b|^restaurant tips?\b/i,
  /관광세|숙박세|도시세|부가세|tourist tax|accommodation tax|occupancy tax|city tax|sales tax|price display|\bVAT\b|\bGST\b/i,
  /결제|현금|payment|cash|credit cards?/i,
];

const countryTopics = [
  /tipping|\btips?\b|service charge/i,
  /tourist tax|accommodation tax|occupancy tax|city tax|\bVAT\b/i,
  /cash|card payments?|credit cards?|cashless/i,
];

export function localPaymentRules(city: City, memos: CityMemo[], lang: Language, date: string) {
  const notes = COUNTRY_GUIDES[city.countryEn];
  const country = [...(notes?.tips ?? []), ...(notes?.cautions ?? [])];
  return topics.map((topic, index) => {
    const memo = memos
      .filter((row) => row.cityId === city.id && topic.test(row.item + ' ' + row.itemEn))
      .filter((row) => {
        if (row.itemEn === 'Accommodation tax (current)' && city.id === 'tokyo') return date < '2027-04-01';
        if (row.itemEn === 'Accommodation tax (from 1 April 2027)' && city.id === 'tokyo') return date >= '2027-04-01';
        return true;
      })
      .sort((a, b) => {
        const lodgingTax = /tourist tax|accommodation tax|occupancy tax|city tax/i;
        return Number(lodgingTax.test(b.itemEn)) - Number(lodgingTax.test(a.itemEn)) || b.checkedAt.localeCompare(a.checkedAt);
      })
      .find((row) => (lang === 'ko' && row.value) || ((lang === 'en' || lang === 'zh-TW') && row.valueEn) || (lang === 'ja' && row.valueJa));
    if (memo) {
      const value = lang === 'ko' ? memo.value : lang === 'ja' ? memo.valueJa : memo.valueEn;
      return { value, source: memo.sourceUrl };
    }
    const fallback = country.find((note) => countryTopics[index]!.test(note[1]));
    return { value: fallback?.[lang === 'ko' ? 0 : lang === 'ja' ? 2 : 1], source: fallback?.[3] };
  });
}
