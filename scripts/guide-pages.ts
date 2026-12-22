/**
 * 도시 가이드의 정적 HTML(검색엔진·광고 심사용 본문). 화면(React)과 같은 엔진·같은 표본·같은 문구로 만든다.
 * 언어마다(ko·en·ja·zh-TW) 따로 만든다: 한국어는 기본 주소, 그 밖의 언어는 Worker 가 ?lang= 에 맞춰 골라 보낸다.
 * zh-TW 는 핵심 30곳 도시명·소개와 UI 만 번체이고, 가이드 본문 나머지는 en fallback 이다.
 */
import { cityGuide, guidePath } from '../src/core/guide';
import { airportBoardingMapUrl, airportBoardingQueries, airportDirectionsUrl, airportFareRows, airportOrigins, airportPlannerUrl } from '../src/core/airport-directions';
import { convertAmount, costComparison, formatCompareMoney } from '../src/core/compare';
import { methodExample } from '../src/core/method';
import { buildHomeReferenceData } from '../src/core/home-reference';
import { localPaymentRules } from '../src/core/local-payment';
import { airportTaxiFares } from '../src/data/airport-taxis';
import { STATIC_RATES } from '../src/core/rates/static';
import { conversionRows, reverseRows } from '../src/core/currency-amounts';
import { CURRENCY_GUIDE } from '../src/content/currency-guide';
import { formatMoney } from '../src/core/money';
import { methodContent } from '../src/ui/method-content';
import { localizedPagePath } from '../src/core/site-url';
import { CITY_GUIDES } from '../src/data/city-guides';
import { CITY_SEASON_EVENTS } from '../src/data/city-season-events';
import { CITY_INTROS } from '../src/data/city-intros';
import { citySeoCopy } from '../src/data/city-seo';
import { CITY_SEASONS } from '../src/data/city-seasons';
import { CITY_WHEN } from '../src/data/city-when';
import { COUNTRY_GUIDES } from '../src/data/country-guides';
import { travelSafetySource } from '../src/core/travel-safety';
import type { City, CityMemo, ExtraSample, FoodRecommendation, PriceSample, Range } from '../src/core/types';
import { en } from '../src/i18n/en';
import { ja } from '../src/i18n/ja';
import { zhTW } from '../src/i18n/zh-tw';
import { ko } from '../src/i18n/ko';
import { localizeUnit } from '../src/i18n/unit';
import { sourceLabel } from '../src/i18n/source';
import { fixEnPlural, ordinal } from '../src/i18n/display';
import { CITY_JA, COUNTRY_JA, CITY_ZH_TW, COUNTRY_ZH_TW, CITY_INTRO_ZH_TW } from '../src/i18n/places';
import { allCities } from '../src/data/catalog';
import { INDEXED_CITY_IDS, isIndexedCity } from '../src/core/index-policy';
import { escapeHtml as e, type PageMeta } from './site-files';

export type Lang = 'ko' | 'en' | 'ja' | 'zh-TW';
export const MSG = { ko, en, ja, 'zh-TW': zhTW } as const;
const LOCALE: Record<Lang, string> = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', 'zh-TW': 'zh-TW' };
/** [ko,en,ja] 튜플 인덱스. zh-TW 본문은 en fallback */
const IDX: Record<Lang, 0 | 1 | 2> = { ko: 0, en: 1, ja: 2, 'zh-TW': 1 };
const contentLang = (lang: Lang): 'ko' | 'en' | 'ja' => (lang === 'zh-TW' ? 'en' : lang);
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));
const pick = (lang: Lang, k = '', en_ = '', ja_ = '') => (lang === 'ko' ? k : lang === 'ja' ? ja_ || en_ || k : en_ || k);
const AIRPORT_TIP_PATTERN = /airport|airports|공항|空港|aéroport|aeropuerto|flughafen|lufthavn|lentokenttä|luchthaven/i;
const isAirportTip = (tip: { ko: string; en: string; ja: string }) => AIRPORT_TIP_PATTERN.test(`${tip.ko} ${tip.en} ${tip.ja}`);
/** 도시별 물가 등급을 한 번만 계산해 재사용한다(가이드 189개 × 3언어 빌드 비용 절감) */
let comparisonCache: { key: string; rows: ReturnType<typeof costComparison> } | null = null;
const comparisonRows = (d: GuideData, lang: Lang) => {
  const key = `${lang}:${d.refDate}:${d.updated}`;
  if (!comparisonCache || comparisonCache.key !== key) comparisonCache = { key, rows: costComparison(d.cities, d.samples, d.extras, d.refDate) };
  return comparisonCache.rows;
};
export const cityLabel = (c: City, lang: Lang) =>
  lang === 'ja' ? (CITY_JA[c.id] ?? c.nameEn) : lang === 'zh-TW' ? (CITY_ZH_TW[c.id] ?? c.nameEn) : pick(lang, c.nameKo, c.nameEn);
export const countryLabel = (c: City, lang: Lang) =>
  lang === 'ja' ? (COUNTRY_JA[c.countryEn] ?? c.countryEn) : lang === 'zh-TW' ? (COUNTRY_ZH_TW[c.countryEn] ?? c.countryEn) : pick(lang, c.country, c.countryEn);

/** 화면 i18n 에 없는 정적 본문 전용 문구 */
const S = {
  ko: {
    menuTitle: '{city} 식당 실제 메뉴 가격',
    menuLead: '식당 공식 메뉴판에 적힌 1인 한 끼 가격입니다(세금·팁 별도인 도시는 계산할 때 더합니다).',
    child: '아동',
    borrowed: '{city} 식당 가격은 아직 조사 중입니다. 계산에는 {country}의 다른 도시에서 확인한 공식 식사·교통 가격도 일부 사용합니다.',
    meal: '한 끼 식사 {v}',
    ride: '대중교통 1회 {v}',
    perDay: '1인 1일 {v}',
    descTail: '참고 물가: {facts}(대표값).',
  },
  en: {
    menuTitle: 'Real menu prices in {city}',
    menuLead: 'Per-person meal prices from restaurants’ official menus (where tax and tips are extra, the calculator adds them).',
    child: 'child',
    borrowed: 'Restaurant prices for {city} are still being collected. The estimate also uses some official meal and transit prices checked in other cities in {country}.',
    meal: 'a meal {v}',
    ride: 'a transit ride {v}',
    perDay: '{v} per person per day',
    descTail: 'Typical prices: {facts}.',
  },
  ja: {
    menuTitle: '{city}の飲食店の実際のメニュー価格',
    menuLead: '飲食店の公式メニューに載っている1人1食の価格です（税・チップ別の都市は計算時に加算します）。',
    child: '子ども',
    borrowed: '{city}の飲食店価格は現在調査中です。計算には、{country}の他都市で確認した公式の食事・交通価格も一部使用しています。',
    meal: '1食 {v}',
    ride: '公共交通1回 {v}',
    perDay: '1人1日 {v}',
    descTail: '参考物価：{facts}（代表値）。',
  },
  'zh-TW': {
    menuTitle: '{city}餐廳真實菜單價格',
    menuLead: '餐廳官方菜單上的一人一餐價格（稅金與小費另計的城市，計算時會加上）。',
    child: '兒童',
    borrowed: '{city}的餐廳價格仍在收集。估算也使用在{country}其他城市查證的部分官方餐飲與交通價格。',
    meal: '一餐 {v}',
    ride: '大眾運輸單程 {v}',
    perDay: '每人每天 {v}',
    descTail: '參考物價：{facts}。',
  },
} satisfies Record<Lang, Record<string, string | string[]>>;

export interface GuideData {
  cities: City[];
  samples: PriceSample[];
  foods: FoodRecommendation[];
  extras: ExtraSample[];
  memos: CityMemo[];
  refDate: string;
  /** 화면에 보이는 가격 자료 기준일(가장 최근 확인일). 푸터와 같은 값 */
  updated: string;
}

const siteTitle = (lang: Lang) => MSG[lang].meta.brand;

export function guidePageMeta(city: City, d: GuideData, lang: Lang = 'ko'): PageMeta {
  const t = MSG[lang].cityGuide;
  const s = S[lang];
  const money = (n: number, cur: string) => formatMoney(n, cur, LOCALE[lang]);
  const range = (r: Range, cur: string) => (money(r.min, cur) === money(r.max, cur) ? money(r.min, cur) : `${money(r.min, cur)} ~ ${money(r.max, cur)}`);
  const localFoodIds = d.foods.filter((food) => food.cityId === city.id).flatMap((food) => food.linkedPriceIds);
  const g = cityGuide(city, d.samples, d.refDate, d.extras, localFoodIds);
  const priceExampleCity = (cityId: string) => {
    const sourceCity = allCities.find((item) => item.id === cityId);
    return sourceCity ? cityLabel(sourceCity, lang) : cityId;
  };
  const cur = city.currency;
  const name = cityLabel(city, lang);
  const country = countryLabel(city, lang);
  const meal = g.prices.find((p) => p.basket === 'meal');
  const ride = g.prices.find((p) => p.basket === 'ride');
  const std = g.styles.find((x) => x.style === 'standard');
  const facts = [meal && fill(s.meal, { v: money(meal.median, cur) }), ride && fill(s.ride, { v: money(ride.median, cur) }), std?.perDay && fill(s.perDay, { v: range(std.perDay, cur) })].filter(Boolean);
  const intro = CITY_INTROS[city.id];
  const days = intro ? { min: intro.d[0], max: intro.d[1], nights: Math.max(1, intro.d[1] - 1) } : null;
  const lead = lang === 'zh-TW' && CITY_INTRO_ZH_TW[city.id] ? CITY_INTRO_ZH_TW[city.id]! : intro ? intro.o[IDX[lang]] : fill(t.metaDescription, { city: name });
  const seoCopy = citySeoCopy(city.id, lang);
  const description = seoCopy?.description
    ? fill(seoCopy.description, { city: name })
    : `${fill(t.metaDescription, { city: name })} ${facts.length ? fill(s.descTail, { facts: facts.join(', ') }) : ''}`.trim();
  const metaTitle = fill(seoCopy?.title ?? t.metaTitle, { city: name });

  const note = CITY_GUIDES[city.id];
  const airportIndex = note?.tips.findIndex(isAirportTip) ?? -1;
  const airportTip = airportIndex >= 0 ? note?.tips[airportIndex] : undefined;
  const airportArea = intro?.s[0]?.[1] ?? `${city.nameEn} city centre`;
  const airportAreaLabel = intro?.s[0]?.[IDX[lang]] ?? (lang === 'ko' ? `${name} 중심부` : lang === 'ja' ? `${name}中心部` : lang === 'zh-TW' ? `${name}市中心` : `${name} city centre`);
  const local = MSG[lang].localCosts;
  const localRules = localPaymentRules(city, d.memos, lang, d.refDate)
    .map(({ value, source }, index) => `<li><strong>${e(local.ruleLabels[index] ?? '')}</strong> · ${e(value ?? local.ruleFallbacks[index] ?? '')}${source ? ` <a href="${e(source)}" rel="noopener noreferrer">${e(local.source)}</a>` : ''}</li>`)
    .join('');
  const taxiRows = airportTaxiFares(city.id, d.refDate)
    .map((fare) => `<tr><th scope="row">${e(local.taxi)} · ${e(fare.airport)}</th><td>${e(range(fare, fare.currency))}</td><td>${e(local.perTaxi)}</td><td><a href="${e(fare.sourceUrl)}" rel="noopener noreferrer">${e(local.source)}</a></td></tr>`)
    .join('');
  const airportFares = airportFareRows(city.id, d.extras)
    .filter((fare) => (!fare.validFrom || fare.validFrom <= d.refDate) && (!fare.validTo || fare.validTo >= d.refDate))
    .map((fare) => `<tr><th scope="row">${e(pick(lang, fare.nameKo, fare.nameEn, fare.nameJa))}</th><td>${e(range(fare, fare.currency))}</td><td>${e(localizeUnit(lang, fare.unit))}</td><td><a href="${e(fare.sourceUrl)}" target="_blank" rel="noopener noreferrer">${e(sourceLabel(lang, fare.sourceName, fare.sourceUrl))}</a> <small>${e(fare.checkedAt)}</small></td></tr>`)
    .join('');
  const airportFareTable = airportFares || taxiRows
    ? `<h3>${e(t.airportFareTitle)}</h3><p>${e(t.airportFareLead)}</p><table><thead><tr><th>${e(t.airportFareRoute)}</th><th>${e(t.airportFarePrice)}</th><th>${e(t.airportFareUnit)}</th><th>${e(t.airportFareSource)}</th></tr></thead><tbody>${airportFares}${taxiRows}</tbody></table>`
    : '';
  const boardingMaps = airportOrigins(city, airportTip?.en)
    .map((origin) => {
      const links = [
        ...airportBoardingQueries(origin, airportTip?.ko ?? '').map(({ mode, query }) =>
          `<a class="airport-map-link" href="${e(airportBoardingMapUrl(query, lang))}" target="_blank" rel="noopener noreferrer">${e(fill(t.airportMapLink, { mode: t.airportModes[mode] }))}</a>`),
        origin.officialRouteMapUrl
          ? `<a class="airport-map-link" href="${e(origin.officialRouteMapUrl)}" target="_blank" rel="noopener noreferrer">${e(t.airportLineMapLink)}</a>`
          : '',
        origin.officialBoardingMapUrl
          ? `<a class="airport-map-link" href="${e(origin.officialBoardingMapUrl)}" target="_blank" rel="noopener noreferrer">${e(t.airportTerminalMapLink)}</a>`
          : '',
        origin.officialPlannerUrl
          ? `<a class="airport-map-link" href="${e(airportPlannerUrl(origin.officialPlannerUrl, lang))}" target="_blank" rel="noopener noreferrer">${e(t.airportRouteLink)}</a>`
          : '',
      ].filter(Boolean).join('');
      return `<div class="airport-map-group"><h4>${e(origin.label)}</h4><div class="airport-map-links">${links}</div></div>`;
    })
    .join('');
  const airportDirections = airportIndex >= 0
    ? `<h3>${e(t.airportDirectionsTitle)}</h3><div class="airport-map-links">${airportOrigins(city, airportTip?.en)
        .map((origin) => `<a class="airport-map-link" href="${e(airportDirectionsUrl(origin.query, airportArea, lang))}" target="_blank" rel="noopener noreferrer">${e(fill(t.airportDirectionsLink, { airport: origin.label, area: airportAreaLabel }))}</a>`)
        .join('')}</div><p>${e(t.airportDirectionsNote)}</p><h3>${e(t.airportBoardingTitle)}</h3><div class="airport-map-groups">${boardingMaps}</div>${airportFareTable}`
    : '';
  const airportAccess = airportIndex >= 0
    ? `        <h2>${e(t.airportAccessTitle)}</h2><p>${e(note!.tips[airportIndex]![contentLang(lang)])}</p>${airportDirections}<p>${e(t.airportAccessHint)}</p>`
    : '';
  const sights = note
    ? `        <h2>${e(fill(t.highlightsTitle, { city: name }))}</h2><ol>${note.highlights.map((h) => `<li><strong>${e(h.name[contentLang(lang)])}</strong> ${e(h.text[contentLang(lang)])}</li>`).join('')}</ol>`
    : '';
  const stay = intro?.s.length
    ? `        <h2>${e(fill(t.stayTitle, { city: name }))}</h2><dl>${intro.s.map((a) => `<dt>${e(a[IDX[lang]])}</dt><dd>${e(a[3 + IDX[lang]] ?? "")}</dd>`).join('')}</dl>`
    : '';
  const season = CITY_SEASONS[city.id];
  const wh = CITY_WHEN[city.id];
  const event = CITY_SEASON_EVENTS[city.id];
  const marketPattern = /christmas market|크리스마스 마켓|クリスマスマーケット/i;
  const eventIndex = wh?.p.findIndex((p) => marketPattern.test(p.join(' '))) ?? -1;
  const eventDetails = event
    ? `<strong>${e(event.name[IDX[lang]])}</strong> · ${e(event.place[IDX[lang]])} · ${e(event.note[IDX[lang]])} <a href="${e(event.url)}" rel="noopener">${e(t.seasonOfficialSchedule)}</a>`
    : '';
  const when =
    wh || season || event
      ? `        <h2>${e(fill(t.whenTitle, { city: name }))}</h2>` +
        (wh ? `<dl>${wh.p.map((p, n) => event && n === eventIndex ? `<dt>${e(event.period[IDX[lang]])}</dt><dd>${eventDetails}</dd>` : `<dt>${e(p[IDX[lang]])}</dt><dd>${e(p[3 + IDX[lang]] ?? '')}</dd>`).join('')}${event && eventIndex < 0 ? `<dt>${e(event.period[IDX[lang]])}</dt><dd>${eventDetails}</dd>` : ''}</dl>` : event ? `<dl><dt>${e(event.period[IDX[lang]])}</dt><dd>${eventDetails}</dd></dl>` : '') +
        (season ? `<p><strong>${e(t.whenWeather)}</strong> ${e(season[IDX[lang]])}</p>` : '') +
        (wh?.x ? `<p><strong>${e(t.whenAvoid)}</strong> ${e(wh.x[IDX[lang]])}</p>` : '') +
        `<p>${e(t.seasonHint)}</p>`
      : '';
  const cityTips = note?.tips.some((_, k) => k !== airportIndex)
    ? `<h3>${e(fill(t.tipsTitle, { city: name }))}</h3><ul>${note.tips.map((x, k) => (k === airportIndex ? '' : `<li>${e(x[contentLang(lang)])}</li>`)).join('')}</ul>`
    : '';
  const cn = COUNTRY_GUIDES[city.countryEn];
  const i = IDX[lang];
  const item = (x: readonly [string, string, string, string?]) => `<li>${e(x[i])}</li>`;
  const countryNotes = cn
    ? `<h3>${e(fill(t.countryTipsTitle, { country }))}</h3><ul>${cn.tips.map(item).join('')}</ul>` +
      `<h3>${e(fill(t.cautionsTitle, { country }))}</h3><ul>${cn.cautions.map(item).join('')}</ul>` +
      `<p>${e(t.countryNotesHint)}</p>`
    : '';
  const ctaText = days ? fill(t.ctaNights, { city: name, n: days.nights, d: days.nights + 1 }) : fill(t.cta, { city: name });
  const calcBase = `${localizedPagePath('/', lang)}?lang=${lang}`;
  const cta = `        <p><a href="${calcBase}&amp;city=${e(city.id)}${days ? `&amp;nights=${days.nights}` : ''}">${e(ctaText)}</a></p>`;
  const presetNights = days?.nights ?? 3;
  const quickStart = `<section class="guide-quickstart" aria-labelledby="guide-quickstart-title"><h2 id="guide-quickstart-title">${e(t.quickStartTitle)}</h2><p>${e(fill(t.quickStartLead, { nights: presetNights, days: presetNights + 1 }))}</p><div class="guide-quickstart-links"><a href="${calcBase}&amp;city=${e(city.id)}&amp;nights=${presetNights}&amp;adults=2&amp;children=0&amp;style=standard">${e(fixEnPlural(lang, fill(t.quickStartCouple, { nights: presetNights, days: presetNights + 1 })))}</a><a href="${calcBase}&amp;city=${e(city.id)}&amp;nights=${presetNights}&amp;adults=2&amp;children=1&amp;style=standard">${e(fixEnPlural(lang, fill(t.quickStartFamily, { nights: presetNights, days: presetNights + 1 })))}</a></div></section>`;
  const attractions = g.attractions
    .map((o) => {
      const x = o.adult.sample;
      return `<li>${e(pick(lang, x.nameKo, x.nameEn, x.nameJa))}: ${x.max === 0 ? e(t.free) : e(range(x, x.currency))}${o.child ? ` · ${e(s.child)} ${e(range(o.child.sample, x.currency))}` : ''}</li>`;
    })
    .join('');
  const foods = d.foods
    .filter((f) => f.cityId === city.id)
    .map((f) => {
      const desc = f.desc?.[contentLang(lang)] ?? (lang === 'ko' ? f.reason : lang === 'ja' ? (f.reasonJa ?? f.reasonEn) : f.reasonEn);
      return `<li>${e(pick(lang, f.nameKo, f.nameEn, f.nameJa))}${desc ? ` — ${e(desc)}` : ''}</li>`;
    })
    .join('');
  const passTips = ride
    ? g.passTips
        .map((p) => `<li>${e(fill(p.days > 1 ? t.passTipRowDays : t.passTipRow, { pass: pick(lang, p.nameKo, p.nameEn, p.nameJa), price: money(p.price, cur), days: p.days, n: p.ridesPerDay }))}</li>`)
        .join('')
    : '';
  const localPriceExamples = g.priceExamples
    .map(({ kind, samples, range: observedRange }) => `<tbody>${samples.length > 1 ? `<tr><th scope="row">${e(t.localPriceKinds[kind] ?? '')}</th><td>${e(fill(t.localPriceObservedCount, { count: samples.length }))}</td><td>${e(range(observedRange, city.currency))}</td><td colspan="2"></td></tr>` : ''}${samples.map((sample) => `<tr><td>${samples.length === 1 ? e(t.localPriceKinds[kind] ?? '') : ''}</td><th scope="row">${e(pick(lang, sample.nameKo, sample.nameEn, sample.nameJa))} <small>(${e(localizeUnit(lang, sample.unit, sample.category === 'attraction' ? 'attraction' : sample.category === 'transport' ? 'transport' : 'food'))})</small></th><td>${e(range(sample, sample.currency))}</td><td>${e(priceExampleCity(sample.cityId))}</td><td>${e(sourceLabel(lang, sample.sourceName, sample.sourceUrl))} <small>${e(sample.checkedAt)}</small></td></tr>`).join('')}</tbody>`)
    .join('');
  const localPrices = localPriceExamples
    ? `<h2>${e(fill(t.localPricesTitle, { city: name }))}</h2><p>${e(t.localPricesLead)}</p><table><thead><tr><th>${e(t.localPriceType)}</th><th>${e(t.localPriceItem)}</th><th>${e(t.localPrice)}</th><th>${e(t.localPriceOrigin)}</th><th>${e(t.localPriceSource)}</th></tr></thead>${localPriceExamples}</table>`
    : '';
  const dailyBudgetRows = g.styles
    .filter((x) => x.perDay)
    .map((x) => `<tr><th scope="row">${e(MSG[lang].styles[x.style].name)}</th><td>${e(range(x.perDay!, cur))}</td></tr>`)
    .join('');
  const rateNote = `<p class="hint">${e(fill(t.rateNote, { date: STATIC_RATES.asOf }))}</p>`;
  const dailyBudget = dailyBudgetRows
    ? `<h2>${e(fill(t.dailyBudgetTitle, { city: name }))}</h2><p>${e(t.dailyBudgetLead)}</p><table><thead><tr><th>${e(t.dailyBudgetStyle)}</th><th>${e(t.dailyBudgetAmount)}</th></tr></thead><tbody>${dailyBudgetRows}</tbody></table>${rateNote}`
    : '';
  const scenarioRows = g.scenarios
    .filter((x) => x.total)
    .map((x) => {
      const label = x.nights === 0 ? t.scenarioOneDay : fixEnPlural(lang, fill(t.scenarioNights, { nights: x.nights, days: x.days }));
      const perDay = x.total ? range({ min: x.total.min / x.days, max: x.total.max / x.days }, cur) : '';
      return `<tr><th scope="row">${e(label)}</th><td>${e(MSG[lang].styles[x.style].name)}</td><td>${e(range(x.total!, cur))}</td><td>${e(perDay)}</td></tr>`;
    })
    .join('');
  const gradeRow = comparisonRows(d, lang).find((r) => r.city.id === city.id);
  const gradeText = gradeRow?.grade
    ? `<p class="price-grade-line"><span class="price-grade price-grade-${gradeRow.grade}">${e(MSG[lang].compare[gradeRow.grade === 'budget' ? 'gradeBudget' : gradeRow.grade === 'expensive' ? 'gradeExpensive' : 'gradeModerate'])}</span> ${e(fill(t.gradeLine, { n: d.cities.length }))}</p>`
    : '';
  const summaryStd = g.styles.find((x) => x.style === 'standard');
  const summaryParts = [
    gradeRow?.meal != null ? `${t.costSummaryMeal} ${money(gradeRow.meal, cur)}` : '',
    summaryStd?.perDay ? `${t.costSummaryDay} ${range(summaryStd.perDay, cur)}` : '',
    gradeRow?.rankUsd ? fill(t.costSummaryRank, { n: gradeRow.countUsd ?? 0, rank: lang === 'en' ? ordinal(gradeRow.rankUsd) : gradeRow.rankUsd }) : '',
  ].filter(Boolean);
  const costSummary = summaryParts.length
    ? `<p class="cost-summary">${e(summaryParts.join(' · '))}</p><p class="hint">${e(t.costSummaryNote)}</p>`
    : '';
  const scenarios = scenarioRows
    ? `<h2>${e(fill(t.scenarioTitle, { city: name }))}</h2><p>${e(t.scenarioLead)}</p><table><thead><tr><th>${e(t.scenarioColPlan)}</th><th>${e(t.scenarioColStyle)}</th><th>${e(t.scenarioColTotal)}</th><th>${e(t.scenarioColPerDay)}</th></tr></thead><tbody>${scenarioRows}</tbody></table>`
    : '';
  const freeList = g.freeAttractions
    .map((o) => `<li>${e(pick(lang, o.adult.sample.nameKo, o.adult.sample.nameEn, o.adult.sample.nameJa))}</li>`)
    .join('');
  const free = freeList ? `<h2>${e(fill(t.freeTitle, { city: name }))}</h2><p>${e(t.freeLead)}</p><ul>${freeList}</ul>` : '';
  const stdTotal = g.styles.find((x) => x.style === 'standard')?.total ?? null;
  const stdPerDay = g.styles.find((x) => x.style === 'standard')?.perDay ?? null;
  const faqItems: Array<[string, string]> = ([
    [fill(t.faqQ1, { city: name }), stdPerDay ? fill(t.faqA1, { amount: range(stdPerDay, cur) }) : ''],
    [fill(t.faqQ2, { city: name }), stdTotal ? fill(t.faqA2, { amount: range(stdTotal, cur), perDay: stdPerDay ? range(stdPerDay, cur) : '' }) : ''],
    [fill(t.faqQ3, { city: name }), meal ? fill(t.faqA3, { amount: money(meal.median, cur) }) : ''],
    [fill(t.faqQ4, { city: name }), ride ? fill(t.faqA4, { amount: money(ride.median, cur) }) : ''],
  ] as Array<[string, string]>).filter(([, a]) => a);
  const faq = faqItems.length
    ? `<h2>${e(fill(t.faqTitle, { city: name }))}</h2><dl>${faqItems.map(([q, a]) => `<dt>${e(q)}</dt><dd>${e(a)}</dd>`).join('')}</dl>`
    : '';
  const m = MSG[lang].memos;
  const memos = d.memos
    .filter((x) => x.cityId === city.id)
    .map((x) => `<li>${e(lang === 'ko' ? x.item : lang === 'ja' ? x.itemJa || x.itemEn || x.item : x.itemEn || x.item)}: ${e(lang === 'ko' ? x.value : lang === 'ja' ? x.valueJa || x.valueEn || x.value : x.valueEn || x.value)}${x.unit && (lang === 'ko' || !/[가-힣]/.test(x.unit)) ? ` ${e(x.unit)}` : ''}</li>`)
    .join('');
  const ownMeals = d.samples.some((x) => x.cityId === city.id && x.category === 'food' && /한끼/.test(x.subtype));
  const borrowedNote = ownMeals ? '' : `        <p>${e(fill(s.borrowed, { city: name, country }))}</p>`;

  const safety = travelSafetySource(lang);
  const safetyAdvisory = `<aside class="safety-advisory"><h3>${e(t.safetyCheckTitle)}</h3><p>${e(t.safetyCheckLead)}</p><a href="${e(safety.url)}" target="_blank" rel="noopener noreferrer">${e(t.safetyCheckLink)} — ${e(safety.label)}</a></aside>`;
  const tips = `        <h2>${e(fill(t.tipsSectionTitle, { city: name }))}</h2>${cityTips}${countryNotes}${safetyAdvisory}`;
  const fallbackHtml = [
    `        <nav><a href="/guides?lang=${lang}">${e(t.indexTitle)}</a> › ${e(country)}</nav>`,
    `        <h1>${e(fill(t.title, { city: name }))}</h1>`,
    `        <p>${e(lead)}</p>`,
    gradeText,
    costSummary,
    days && `        <p>${e(days.min === days.max ? fill(t.daysOne, { n: days.min }) : fill(t.daysRange, { min: days.min, max: days.max }))}</p>`,
    cta,
    quickStart,
    `        <p><a href="/compare?lang=${lang}">${e(MSG[lang].compare.navLabel)}</a></p>`,
    dailyBudget,
    scenarios,
    localPrices,
    attractions && `        <h2>${e(fill(t.attractionsTitle, { city: name }))}</h2><p>${e(t.attractionsLead)}</p><ul>${attractions}</ul>`,
    free,
    when,
    sights,
    stay,
    airportAccess || airportFareTable,
    `<h2>${e(local.rulesTitle)}</h2><ul>${localRules}</ul>`,
    passTips && `        <h2>${e(t.passTipTitle)}</h2><p>${e(fill(t.passTipLead, { ride: money(ride!.median, cur) }))}</p><ul>${passTips}</ul>`,
    foods && `        <h2>${e(fill(MSG[lang].foods.title, { city: name }))}</h2><ul>${foods}</ul>`,
    tips,
    borrowedNote,
    memos && `        <h2>${e(fill(m.title, { city: name }))}</h2><p>${e(m.lead)}</p><ul>${memos}</ul>`,
    faq,
    cta,
    `        <p>${e(fill(t.lead, { city: name, date: d.updated }))}</p>`,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    title: `${metaTitle} — ${siteTitle(lang)}`,
    description,
    path: guidePath(city.id),
    lang,
    // 핵심 도시가 아니면 검색 색인에서 빼고 내부 링크만 따라가게 둔다(계산기 기능은 그대로).
    ...(isIndexedCity(city.id) ? {} : { robots: 'noindex, follow' }),
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: fill(t.title, { city: name }),
          description,
          inLanguage: lang,
          dateModified: d.updated,
          author: { '@type': 'Organization', name: siteTitle(lang) },
          about: { '@type': 'City', name: city.nameEn, containedInPlace: { '@type': 'Country', name: city.countryEn } },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.indexTitle, item: `/guides?lang=${lang}` },
            { '@type': 'ListItem', position: 2, name: fill(t.title, { city: name }) },
          ],
        },
        ...(faqItems.length >= 2
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: faqItems.map(([question, answer]) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ]
          : []),
      ],
    },
    fallbackHtml,
  };
}

/** 나라별로 묶은 도시 목록(나라·도시 이름순, 그 언어 기준) */
function grouped(list: City[], lang: Lang): Array<[string, City[]]> {
  const map = new Map<string, City[]>();
  for (const c of list) map.set(countryLabel(c, lang), [...(map.get(countryLabel(c, lang)) ?? []), c]);
  return [...map.entries()]
    .filter(([, cities]) => cities.length > 0)
    .sort(([a], [b]) => a.localeCompare(b, lang))
    .map(([k, v]) => [k, v.sort((a, b) => cityLabel(a, lang).localeCompare(cityLabel(b, lang), lang))]);
}

export function guideIndexMeta(d: GuideData, lang: Lang = 'ko'): PageMeta {
  const t = MSG[lang].cityGuide;
  const cityLink = (c: City) => `<li><a href="${guidePath(c.id)}?lang=${lang}">${e(fill(t.title, { city: cityLabel(c, lang) }))}</a></li>`;
  const featured = INDEXED_CITY_IDS.map((id) => d.cities.find((c) => c.id === id)).filter((c): c is City => Boolean(c));
  const featuredHtml = `        <h2>${e(t.featuredTitle)}</h2><ul>${featured.map(cityLink).join('')}</ul>`;
  const groups = grouped(d.cities, lang)
    .map(([country, list]) => `        <h3>${e(country)}</h3><ul>${list.map(cityLink).join('')}</ul>`)
    .join('\n');
  const allHtml = `        <details><summary>${e(fill(t.allCitiesTitle, { n: d.cities.length }))}</summary>\n${groups}\n        </details>`;
  return {
    title: `${t.indexTitle} — ${siteTitle(lang)}`,
    description: t.indexDescription,
    path: '/guides',
    lang,
    ld: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.indexTitle, inLanguage: lang },
    fallbackHtml: `        <h1>${e(t.indexTitle)}</h1>\n        <p>${e(t.indexLead)}</p>\n        <p><a href="/articles?lang=${lang}">${e(MSG[lang].footer.columns)}</a> · <a href="/compare?lang=${lang}">${e(MSG[lang].compare.title)}</a> · <a href="/guide/currency?lang=${lang}">${e(t.currencyNav)}</a></p>\n${featuredHtml}\n${allHtml}`,
  };
}

/** 도시별 하루 경비 비교(/compare)의 정적 HTML. 표시 통화는 언어 기본값(ko 원, en 달러, ja 엔, zh-TW 대만달러) */
export function comparePageMeta(d: GuideData, lang: Lang = 'ko'): PageMeta {
  const m = MSG[lang].compare;
  const display = ({ ko: 'KRW', en: 'USD', ja: 'JPY', 'zh-TW': 'TWD' } as const)[lang];
  const rates = STATIC_RATES.rates;
  const money = (n: number, cur: string) => formatCompareMoney(n, cur, LOCALE[lang]);
  const rows = costComparison(d.cities, d.samples, d.extras, d.refDate)
    .map((r) => ({ r, mid: (r.perDay.min + r.perDay.max) / 2 }))
    .map((x) => ({ ...x, usd: convertAmount(x.mid, x.r.city.currency, 'USD', rates) ?? 0 }))
    .sort((a, b) => a.usd - b.usd);
  const n = rows.length;
  const body = rows
    .map(({ r, mid }, i) => {
      const cur = r.city.currency;
      const conv = convertAmount(mid, cur, display, rates);
      const day = conv !== null && cur !== display ? `≈ ${money(conv, display)} (${money(r.perDay.min, cur)}~${money(r.perDay.max, cur)})` : money(mid, cur);
      return `<tr><td>${i + 1}</td><td><a href="${guidePath(r.city.id)}?lang=${lang}">${e(cityLabel(r.city, lang))}</a> ${e(countryLabel(r.city, lang))}</td><td>${e(day)}</td><td>${r.meal !== null ? e(money(r.meal, cur)) : '–'}</td><td>${r.ride !== null ? e(money(r.ride, cur)) : '–'}</td><td>${r.grade ? e(m[r.grade === 'budget' ? 'gradeBudget' : r.grade === 'expensive' ? 'gradeExpensive' : 'gradeModerate']) : '–'}</td></tr>`;
    })
    .join('');
  const description = fill(m.description, { n });
  return {
    title: `${m.title} — ${siteTitle(lang)}`,
    description,
    path: '/compare',
    lang,
    ld: { '@context': 'https://schema.org', '@type': 'WebPage', name: m.title, description, inLanguage: lang },
    fallbackHtml: [
      `        <h1>${e(m.title)}</h1>`,
      `        <p>${e(fill(m.lead, { n, date: d.updated, rate: STATIC_RATES.asOf }))}</p>`,
      `        <table><thead><tr><th>${e(m.colRank)}</th><th>${e(m.colCity)}</th><th>${e(m.colDay)}</th><th>${e(m.colMeal)}</th><th>${e(m.colRide)}</th><th>${e(m.colGrade)}</th></tr></thead><tbody>${body}</tbody></table>`,
      `        <p>${e(fill(m.gradeNote, { n }))}</p>`,
      `        <p>${e(m.note)} <a href="/how-it-works?lang=${lang}">${e(MSG[lang].method.navLabel)}</a></p>`,
    ].join('\n'),
  };
}

/** 계산 방법(/how-it-works)의 정적 HTML: 화면과 같은 문장·같은 계산 예시 */
export function methodPageMeta(d: GuideData, lang: Lang = 'ko'): PageMeta {
  const m = MSG[lang].method;
  const ex = methodExample(d.cities, d.samples, d.extras, d.refDate, d.updated);
  const money = (r: Range) => {
    const cur = ex?.city.currency ?? 'USD';
    const a = formatMoney(Math.round(r.min), cur, LOCALE[lang]);
    const b = formatMoney(Math.round(r.max), cur, LOCALE[lang]);
    return a === b ? a : `${a}~${b}`;
  };
  const c = methodContent(m, { lang, samples: d.samples.length, cities: d.cities.length, cityName: ex ? cityLabel(ex.city, lang) : '', date: d.updated, money }, ex);
  const list = (tag: 'ol' | 'ul', items: string[]) => `<${tag}>${items.map((x) => `<li>${e(x)}</li>`).join('')}</${tag}>`;
  const body = [
    `        <h1>${e(m.title)}</h1>`,
    `        <p>${e(m.lead)}</p>`,
    `        <h2>${e(m.srcTitle)}</h2>${c.srcBody.map((x) => `<p>${e(x)}</p>`).join('')}`,
    `        <h2>${e(m.stepsTitle)}</h2>${list('ol', c.steps)}`,
    c.example && `        <h2>${e(c.example.title)}</h2><p>${e(c.example.lead)}</p>${list('ul', c.example.lines)}<p><a href="${e(c.example.href)}">${e(m.exOpen)}</a></p>`,
    `        <h2>${e(m.limitsTitle)}</h2>${list('ul', c.limits)}`,
    `        <h2>${e(m.troubleTitle)}</h2>${list('ul', c.trouble)}`,
  ]
    .filter(Boolean)
    .join('\n');
  return {
    title: `${m.title} — ${siteTitle(lang)}`,
    description: m.description,
    path: '/how-it-works',
    lang,
    ld: { '@context': 'https://schema.org', '@type': 'WebPage', name: m.title, description: m.description, inLanguage: lang },
    fallbackHtml: body,
  };
}

/**
 * 환전·해외결제 가이드(/guide/currency)의 정적 HTML. 화면(React)과 같은 문구·같은 환율표로 계산한 표를 쓴다.
 */
export function currencyPageMeta(lang: Lang = 'ko'): PageMeta {
  const c = CURRENCY_GUIDE[lang]!;
  const locale = LOCALE[lang];
  const rows = (items: Array<{ from: string; to: string }>) =>
    items.map((row) => `<tr><th scope="row">${e(row.from)}</th><td>≈ ${e(row.to)}</td></tr>`).join('');
  const list = (items: string[]) => `<ul>${items.map((item) => `<li>${e(item)}</li>`).join('')}</ul>`;
  const tableTarget = lang === 'zh-TW' ? 'TWD' : 'KRW';
  const table = `<h2>${e(c.tableTitle)}</h2><p>${e(c.rateLead)}</p><table><thead><tr><th>${e(c.tableTitle)}</th><th>${tableTarget}</th></tr></thead><tbody>${rows(conversionRows(locale, tableTarget))}${rows(reverseRows(locale, tableTarget))}</tbody></table><p>${e(c.tableNote)}</p>`;
  const body = [
    `        <h1>${e(c.title)}</h1>`,
    `        <p>${e(c.lead)}</p>`,
    `        <p>${e(fill(MSG[lang].cityGuide.rateNote, { date: STATIC_RATES.asOf }))}</p>`,
    table,
    ...c.sections.map((section) => `        <h2>${e(section.h)}</h2>${section.body.map((paragraph) => `<p>${e(paragraph)}</p>`).join('')}${section.list ? list(section.list) : ''}`),
    `        <h2>${e(c.faqTitle)}</h2><dl>${c.faq.map(([q, a]) => `<dt>${e(q)}</dt><dd>${e(a)}</dd>`).join('')}</dl>`,
    `        <p>${e(c.closing)}</p>`,
    `        <p><a href="${localizedPagePath('/', lang)}?lang=${lang}">${e(c.cta)}</a></p>`,
  ].join('\n');
  return {
    title: `${c.title} — ${siteTitle(lang)}`,
    description: c.description,
    path: '/guide/currency',
    lang,
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Article', headline: c.title, description: c.description, inLanguage: lang, author: { '@type': 'Organization', name: siteTitle(lang) } },
        {
          '@type': 'FAQPage',
          mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: MSG[lang].cityGuide.indexTitle, item: `/guides?lang=${lang}` },
            { '@type': 'ListItem', position: 2, name: c.title },
          ],
        },
      ],
    },
    fallbackHtml: body,
  };
}

/** 홈 본문은 React 화면과 같은 수치·안내를 포함해 검색·비활성 JS 방문자에게도 같은 정보를 제공한다. */
export function homeFallbackHtml(d: GuideData, lang: Lang = 'ko'): string {
  const t = MSG[lang];
  const reference = buildHomeReferenceData(d.cities, d.samples, d.extras, d.refDate, d.updated);
  const money = (amount: number, currency: string) => formatMoney(amount, currency, LOCALE[lang]);
  const range = (value: { min: number; max: number }, currency: string) =>
    value.min === value.max ? money(value.min, currency) : `${money(value.min, currency)}–${money(value.max, currency)}`;
  const tableRows = reference.rows.map((row) =>
    `<tr data-home-city="${e(row.cityId)}"><th scope="row"><a href="${e(guidePath(row.cityId))}?lang=${lang}">${e(row.cityName[lang])}</a></th>` +
    `<td>${e(range(row.food, row.currency))}</td><td>${e(range(row.transport, row.currency))}</td>` +
    `<td><a class="ext" href="${e(row.attraction.sourceUrl)}" target="_blank" rel="noopener noreferrer">${e(row.attraction.name[lang])}<span class="sr-only"> ${e(t.foods.newWindow)}</span></a> · ${e(range(row.attraction.price, row.currency))}</td>` +
    `<td><strong>${e(range(row.total, row.currency))}</strong></td></tr>`,
  ).join('');
  const example = reference.tripExample;
  const tripExample = example
    ? `<section class="card prose home-trip-example" data-testid="home-trip-example"><h2>${e(fill(t.home.tripExampleTitle, { city: example.cityName[lang] }))}</h2>` +
      `<p>${e(fill(t.home.tripExampleLead, { nights: example.nights, days: example.days, adults: example.adults, date: example.priceDate }))}</p>` +
      `<table><thead><tr><th>${e(t.home.tripExampleItem)}</th><th>${e(t.home.tripExampleAmount)}</th></tr></thead><tbody>` +
      `<tr><th scope="row">${e(t.home.tripExampleFood)}</th><td>${e(range(example.food, example.currency))}</td></tr>` +
      `<tr><th scope="row">${e(t.home.tripExampleTransport)}</th><td>${e(range(example.transport, example.currency))}</td></tr>` +
      `<tr><th scope="row">${e(t.home.tripExampleBuffer)}</th><td>${e(range(example.contingency, example.currency))}</td></tr>` +
      `<tr><th scope="row">${e(t.home.tripExampleTotal)}</th><td><strong>${e(range(example.total, example.currency))}</strong></td></tr></tbody></table>` +
      `<p><a href="${e(localizedPagePath('/', lang))}?lang=${lang}&amp;city=${e(example.cityId)}&amp;date=${e(example.refDate)}&amp;nights=${example.nights}&amp;adults=${example.adults}&amp;style=standard">${e(t.home.tripExampleLink)}</a></p></section>`
    : '';
  const faqs = `<section class="card prose home-faq" aria-labelledby="home-faq-title" data-testid="home-faq"><h2 id="home-faq-title">${e(t.home.faqTitle)}</h2>` +
    t.home.faqs.map((item) => `<details><summary>${e(item.question)}</summary><p>${e(item.answer)}</p></details>`).join('') +
    '</section>';
  return [
    '<h1>' + e(t.home.title) + '</h1>',
    '<p>' + e(t.home.lead) + '</p>',
    '<h2>' + e(t.home.evidenceTitle) + '</h2>',
    '<p>' + e(t.home.evidenceLead) + '</p>',
    '<ul>' + t.home.evidenceItems.map((item) => '<li>' + e(item) + '</li>').join('') + '</ul>',
    '<p><a href="/how-it-works?lang=' + lang + '">' + e(t.home.methodLink) + '</a> · <a href="/guides?lang=' + lang + '">' + e(fill(t.home.guidesLink, { n: d.cities.length })) + '</a></p>',
    '<section class="card prose home-reference" aria-labelledby="home-reference-title" data-testid="home-reference">',
    '<h2 id="home-reference-title">' + e(t.home.referenceTitle) + '</h2>',
    '<p>' + e(fill(t.home.referenceLead, { date: reference.priceDate })) + '</p>',
    '<div class="table-wrap home-reference-table"><table><thead><tr><th scope="col">' + e(t.home.referenceCity) + '</th><th scope="col">' + e(t.home.referenceFood) + '</th><th scope="col">' + e(t.home.referenceTransport) + '</th><th scope="col">' + e(t.home.referenceAttraction) + '</th><th scope="col">' + e(t.home.referenceTotal) + '</th></tr></thead><tbody>' + tableRows + '</tbody></table></div>',
    '</section>',
    tripExample,
    faqs,
  ].join('\n');
}
