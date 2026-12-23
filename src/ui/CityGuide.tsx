import { useEffect, useMemo, useState } from 'react';
import { cityGuide, guidePath, type CityGuide as CityGuideData } from '../core/guide';
import { INDEXED_CITY_IDS } from '../core/index-policy';
import { costRanks } from 'virtual:cost-ranks';
import { airportBoardingMapUrl, airportBoardingQueries, airportDirectionsUrl, airportOrigins, airportPlannerUrl } from '../core/airport-directions';
import { formatMoney } from '../core/money';
import { localizedPagePath } from '../core/site-url';
import type { City, FoodRecommendation, PriceSample } from '../core/types';
import { allCities, cities, dataDate } from '../data/catalog';
import { extras, memos } from '../data/shared';
import { loadCityFoods, loadCitySamples } from '../data/samples';
import { localizeUnit } from '../i18n/unit';
import { sourceLabel } from '../i18n/source';
import { fixEnPlural, ordinal } from '../i18n/display';
import { CITY_GUIDES, type Localized } from '../data/city-guides';
import { CITY_SEASON_EVENTS } from '../data/city-season-events';
import { CITY_INTROS } from '../data/city-intros';
import { CITY_SEASONS } from '../data/city-seasons';
import { CITY_WHEN } from '../data/city-when';
import { COUNTRY_GUIDES } from '../data/country-guides';
import { travelSafetySource } from '../core/travel-safety';
import { contentLang, fmt, localName, useI18n, type Lang } from '../i18n';
import { CITY_INTRO_ZH_TW, CITY_ZH_TW, COUNTRY_ZH_TW } from '../i18n/places';
import { InternalLink, type Go } from './App';
import { CityMemos } from './CityMemos';
import { AirportFares, LocalPaymentRules } from './LocalCosts';
import { ExternalLink } from './ExternalLink';
import { PartnerLink } from './PartnerLink';
import { FoodSection } from './FoodSection';
import { convertRange, RangeText } from './money';
import { displayCurrency, guideRefDate } from './guide-utils';
import { cityGroups, cityName, countryName, matchCity } from './TripForm';
import { useRates, type RatesState } from './useRates';
import { searchSite, type SiteSearchEntry } from '../core/site-search';
import type { Article } from '../content/articles/types';

function Converted({ range, from, to, rates }: { range: { min: number; max: number } | null; from: string; to: string; rates: RatesState }) {
  if (!range || from === to || rates.status !== 'ok') return null;
  const converted = convertRange(range, from, to, rates.data);
  if (!converted) return null;
  return (
    <span className="muted">
      {' '}
      (≈ <RangeText range={converted} currency={to} />)
    </span>
  );
}

/** [ko,en,ja] 튜플 인덱스. zh-TW 본문은 en fallback */
const langIndex = (lang: Lang) => (lang === 'ko' ? 0 : lang === 'ja' ? 2 : 1);

/** 도시별 가이드 목록(/guides): 핵심 도시를 먼저 보여 주고, 전체 목록은 검색·접기 뒤에 둔다.
 * 검색은 도시·나라뿐 아니라 가이드 본문(볼거리·팁·숙소·시기)과 칼럼까지 한 번에 찾는다(허브 검색). */
export function GuideIndex({ go }: { go: Go }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const [query, setQuery] = useState('');
  const [articles, setArticles] = useState<Article[]>([]);
  const searching = query.trim() !== '';

  // 칼럼 본문은 검색을 시작할 때만 받아 초기 화면 무게를 늘리지 않는다
  useEffect(() => {
    if (!searching || articles.length > 0) return;
    let active = true;
    import('../content/articles').then((m) => { if (active) setArticles(m.ARTICLES); }).catch(() => {});
    return () => { active = false; };
  }, [searching, articles.length]);

  const hits = useMemo(() => {
    if (!searching) return [];
    const entries: SiteSearchEntry[] = [];
    for (const c of cities) {
      const name = cityName(c, lang);
      entries.push({
        kind: 'city',
        title: fmt(g.title, { city: name }),
        snippet: countryName(c, lang),
        href: `${guidePath(c.id)}?lang=${lang}`,
        keywords: [c.nameKo, c.nameEn, c.country, c.countryEn, c.id, CITY_ZH_TW[c.id] ?? '', COUNTRY_ZH_TW[c.countryEn] ?? '', CITY_INTRO_ZH_TW[c.id] ?? ''].join(' '),
      });
      const note = CITY_GUIDES[c.id];
      for (const h of note?.highlights ?? []) {
        entries.push({
          kind: 'topic',
          title: `${name} · ${h.name[contentLang(lang)]}`,
          snippet: h.text[contentLang(lang)],
          href: `${guidePath(c.id)}?lang=${lang}#sights`,
          keywords: [c.nameKo, c.nameEn, h.name.ko, h.name.en, h.name.ja, h.text.ko, h.text.en, h.text.ja].join(' '),
        });
      }
      for (const tip of note?.tips ?? []) {
        entries.push({
          kind: 'topic',
          title: fmt(g.tipsTitle, { city: name }),
          snippet: tip[contentLang(lang)],
          href: `${guidePath(c.id)}?lang=${lang}#tips`,
          keywords: [c.nameKo, c.nameEn, tip.ko, tip.en, tip.ja].join(' '),
        });
      }
      const intro = CITY_INTROS[c.id];
      for (const area of intro?.s ?? []) {
        entries.push({
          kind: 'topic',
          title: `${fmt(g.stayTitle, { city: name })} · ${area[langIndex(lang)]}`,
          snippet: area[3 + langIndex(lang)] ?? '',
          href: `${guidePath(c.id)}?lang=${lang}#stay`,
          keywords: [c.nameKo, c.nameEn, ...area].join(' '),
        });
      }
      const season = CITY_SEASONS[c.id];
      if (season) {
        entries.push({
          kind: 'topic',
          title: fmt(g.whenTitle, { city: name }),
          snippet: season[langIndex(lang)],
          href: `${guidePath(c.id)}?lang=${lang}#when`,
          keywords: [c.nameKo, c.nameEn, ...season].join(' '),
        });
      }
    }
    for (const a of articles) {
      const body = a.blocks.map((b) => (b.k === 'p' || b.k === 'h2' ? b.text : b.k === 'table' ? [...b.head, ...b.rows.flat()].join(' ') : b.k === 'hotelCuration' ? '숙소 큐레이션 트립닷컴 리뷰 예산 적합도' : b.k === 'image' ? b.caption : b.k === 'partner' ? [b.title, b.note, ...b.items.flatMap((i) => [i.label, i.hint])].join(' ') : b.items.join(' '))).join(' ');
      entries.push({
        kind: 'article',
        title: a.title,
        snippet: a.description,
        href: `/articles/${a.slug}?lang=${lang}`,
        keywords: `${a.lead} ${body} ${a.faq.flat().join(' ')}`,
      });
    }
    return searchSite(entries, query, 40);
  }, [searching, query, lang, g, articles]);

  const groups = cityGroups(
    cities.filter((c) => matchCity(c, query)),
    lang,
  ).filter((group) => group.items.length > 0);
  const featured = INDEXED_CITY_IDS.map((id) => cities.find((c) => c.id === id)).filter((c): c is City => Boolean(c));
  const groupSections = groups.map((grp) => (
    <section key={grp.country} className="guide-group" data-country={grp.items[0]!.countryEn}>
      <h2>{grp.country}</h2>
      <ul className="guide-index">
        {grp.items.map((c) => (
          <li key={c.id} data-city={c.id}>
            <InternalLink to={`${guidePath(c.id)}?lang=${lang}`} go={go}>
              {fmt(g.title, { city: cityName(c, lang) })}
            </InternalLink>
          </li>
        ))}
      </ul>
    </section>
  ));
  return (
    <article className="card prose" data-testid="guides">
      <h1 tabIndex={-1}>{g.indexTitle}</h1>
      <p className="lead">{g.indexLead}</p>
      <p className="guide-links">
        <InternalLink to={`/articles?lang=${lang}`} go={go}>
          {t.footer.columns}
        </InternalLink>
        {' · '}
        <InternalLink to={`/compare?lang=${lang}`} go={go}>
          {t.compare.title}
        </InternalLink>
        {' · '}
        <InternalLink to={`/guide/currency?lang=${lang}`} go={go}>
          {g.currencyNav}
        </InternalLink>
      </p>
      <div className="field guide-search">
        <label htmlFor="guide-search">{g.siteSearchLabel}</label>
        <input id="guide-search" type="search" value={query} placeholder={g.siteSearchPlaceholder} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {searching ? (
        hits.length === 0 ? (
          <p className="muted" role="status">{g.siteSearchEmpty}</p>
        ) : (
          <ul className="guide-index site-search-results" data-testid="site-search-results">
            {hits.map((hit) => (
              <li key={`${hit.href}-${hit.title}-${hit.snippet.slice(0, 24)}`}>
                <span className="chip">{g.siteSearchKinds[hit.kind]}</span>{' '}
                <InternalLink to={hit.href} go={go}>{hit.title}</InternalLink>
                <p className="muted">{hit.snippet}</p>
              </li>
            ))}
          </ul>
        )
      ) : (
        <>
          {featured.length > 0 && (
            <section className="guide-group" data-testid="featured-guides">
              <h2>{g.featuredTitle}</h2>
              <ul className="guide-index">
                {featured.map((c) => (
                  <li key={c.id} data-city={c.id}>
                    <InternalLink to={`${guidePath(c.id)}?lang=${lang}`} go={go}>
                      {fmt(g.title, { city: cityName(c, lang) })}
                    </InternalLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <details className="optional">
            <summary>{fmt(g.allCitiesTitle, { n: cities.length })}</summary>
            {groupSections}
          </details>
        </>
      )}
    </article>
  );
}

const L = langIndex;

/** 추천 일정(일수)과 그에 맞춘 박 수. 소개 데이터가 없으면 null */
export function tripDays(cityId: string): { min: number; max: number; nights: number } | null {
  const intro = CITY_INTROS[cityId];
  if (!intro) return null;
  const [min, max] = intro.d;
  return { min, max, nights: Math.max(1, max - 1) };
}

/** 놓치지 말 볼거리 */
function Highlights({ city }: { city: City }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const note = CITY_GUIDES[city.id];
  if (!note || note.highlights.length === 0) return null;
  return (
    <section id="sights" className="card prose city-notes" aria-labelledby="guide-notes-title" data-testid="guide-notes">
      <h2 id="guide-notes-title">{fmt(g.highlightsTitle, { city: cityName(city, lang) })}</h2>
      <ol className="highlights">
        {note.highlights.map((h) => (
          <li key={h.name.en}>
            <strong>{h.name[contentLang(lang)]}</strong> {h.text[contentLang(lang)]}
          </li>
        ))}
      </ol>
    </section>
  );
}

const AIRPORT_TIP_PATTERN = /airport|airports|공항|空港|aéroport|aeropuerto|flughafen|lufthavn|lentokenttä|luchthaven/i;

function isAirportTip(tip: Localized) {
  return AIRPORT_TIP_PATTERN.test(`${tip.ko} ${tip.en} ${tip.ja}`);
}

function airportTipIndex(cityId: string) {
  return CITY_GUIDES[cityId]?.tips.findIndex(isAirportTip) ?? -1;
}

/** 공항에서 시내·숙소로 가는 기존 도시 팁을 별도 구역으로 보여 준다. */
function AirportAccess({ city }: { city: City }) {
  const { t, lang } = useI18n();
  const note = CITY_GUIDES[city.id];
  const index = airportTipIndex(city.id);
  if (!note || index < 0) return null;
  const area = CITY_INTROS[city.id]?.s[0]?.[1] ?? `${city.nameEn} city centre`;
  const stayAreas = CITY_INTROS[city.id]?.s ?? [];
  const destinations = stayAreas.length > 0
    ? stayAreas.map((stay) => ({ query: stay[1], label: stay[L(lang)] }))
    : [{ query: area, label: city.nameEn }];
  const airportTip = note.tips[index]!;
  const origins = airportOrigins(city, airportTip.en);

  return (
    <section id="airport" className="card prose airport-access" aria-labelledby="guide-airport-title" data-testid="guide-airport">
      <h2 id="guide-airport-title">{t.cityGuide.airportAccessTitle}</h2>
      <p>{note.tips[index]![contentLang(lang)]}</p>
      <h3>{t.cityGuide.airportDirectionsTitle}</h3>
      {origins.map((origin) => (
        <div className="airport-route-group" key={origin.query}>
          <h4>{origin.label}</h4>
          <div className="airport-map-links">
            {destinations.map((destination) => (
              <ExternalLink
                key={`${origin.query}-${destination.query}`}
                className="airport-map-link"
                href={airportDirectionsUrl(origin.query, destination.query, lang)}
              >
                {fmt(t.cityGuide.airportDirectionsLink, { airport: origin.label, area: destination.label })}
              </ExternalLink>
            ))}
          </div>
        </div>
      ))}
      <p className="hint">{t.cityGuide.airportDirectionsNote}</p>
      <h3>{t.cityGuide.airportBoardingTitle}</h3>
      <div className="airport-map-groups">
        {origins.map((origin) => (
          <div className="airport-map-group" key={`boarding-${origin.query}`}>
            <h4>{origin.label}</h4>
            <div className="airport-map-links">
              {airportBoardingQueries(origin, airportTip.ko).map(({ mode, query }, index) => (
                <ExternalLink key={`${origin.query}-${mode}-${index}`} className="airport-map-link" href={airportBoardingMapUrl(query, lang)}>
                  {fmt(t.cityGuide.airportMapLink, { mode: t.cityGuide.airportModes[mode] })}
                </ExternalLink>
              ))}
              {origin.officialRouteMapUrl && (
                <ExternalLink className="airport-map-link" href={origin.officialRouteMapUrl}>
                  {t.cityGuide.airportLineMapLink}
                </ExternalLink>
              )}
              {origin.officialBoardingMapUrl && (
                <ExternalLink className="airport-map-link" href={origin.officialBoardingMapUrl}>
                  {t.cityGuide.airportTerminalMapLink}
                </ExternalLink>
              )}
              {origin.officialPlannerUrl && (
                <ExternalLink className="airport-map-link" href={airportPlannerUrl(origin.officialPlannerUrl, lang)}>
                  {t.cityGuide.airportRouteLink}
                </ExternalLink>
              )}
            </div>
          </div>
        ))}
      </div>
      <AirportFares city={city} extras={extras} date={guideRefDate} />
      <p className="hint">{t.cityGuide.airportAccessHint}</p>
      <PartnerLink kind="airportPickup" />
    </section>
  );
}

/** 언제 가면 좋을까: 추천 시기와 이유(축제·계절 풍경), 날씨, 피하면 좋은 때 */
function WhenToGo({ city }: { city: City }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const w = CITY_WHEN[city.id];
  const season = CITY_SEASONS[city.id];
  const event = CITY_SEASON_EVENTS[city.id];
  if (!w && !season && !event) return null;
  const i = L(lang);
  const marketPeriod = event?.period[i];
  const marketDetails = event && (
    <>
      <strong>{event.name[i]}</strong> · {event.place[i]} · {event.note[i]}{' '}
      <ExternalLink href={event.url}>{g.seasonOfficialSchedule}</ExternalLink>
    </>
  );
  const marketPattern = /christmas market/i;
  const eventIndex = w?.p.findIndex((p) => marketPattern.test(p.join(' '))) ?? -1;
  return (
    <section id="when" className="card prose when-to-go" aria-labelledby="guide-when-title" data-testid="guide-when">
      <h2 id="guide-when-title">{fmt(g.whenTitle, { city: cityName(city, lang) })}</h2>
      {w && (
        <dl className="areas">
          {w.p.map((p, n) => event && n === eventIndex && marketPeriod ? (
            <div key={p[1]} data-season-event={city.id}>
              <dt>{marketPeriod}</dt>
              <dd>{marketDetails}</dd>
            </div>
          ) : (
            <div key={p[1]}>
              <dt>{p[i]}</dt>
              <dd>{p[3 + i]}</dd>
            </div>
          ))}
          {event && eventIndex < 0 && marketPeriod && (
            <div data-season-event={city.id}>
              <dt>{marketPeriod}</dt>
              <dd>{marketDetails}</dd>
            </div>
          )}
        </dl>
      )}
      {season && (
        <p data-testid="guide-season">
          <strong>{g.whenWeather}</strong> {season[i]}
        </p>
      )}
      {w?.x && (
        <p>
          <strong>{g.whenAvoid}</strong> {w.x[i]}
        </p>
      )}
      <p className="hint">{g.seasonHint}</p>
    </section>
  );
}

/** 숙소 잡기 좋은 동네 */
function StayAreas({ city }: { city: City }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const intro = CITY_INTROS[city.id];
  if (!intro || intro.s.length === 0) return null;
  const i = L(lang);
  return (
    <section id="stay" className="card prose stay-areas" aria-labelledby="guide-stay-title" data-testid="guide-stay">
      <h2 id="guide-stay-title">{fmt(g.stayTitle, { city: cityName(city, lang) })}</h2>
      <dl className="areas">
        {intro.s.map((a) => (
          <div key={a[1]}>
            <dt>{a[i]}</dt>
            <dd>{a[3 + i]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** 그 도시의 현지 팁 + 나라 전체의 알아둘 것·조심할 것 */
function TipsAndCautions({ city }: { city: City }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const note = CITY_GUIDES[city.id];
  const country = COUNTRY_GUIDES[city.countryEn];
  const name = cityName(city, lang);
  const cname = countryName(city, lang);
  const i = L(lang);
  const airportIndex = airportTipIndex(city.id);
  const safety = travelSafetySource(lang);
  const localTips = note?.tips.map((tip, index) => ({ tip, index })).filter(({ index }) => index !== airportIndex) ?? [];
  const hasIntercityRailTip = localTips.some(({ tip }) => /도시 간 이동:|between cities:|都市間の移動：|day trip by train|day trips by train|列車で日帰り|電車で日帰り/i.test(`${tip.ko} ${tip.en} ${tip.ja}`));
  const hasCarRentalTip = localTips.some(({ tip }) => /렌터카|rent a car|rental car|レンタカー/i.test(`${tip.ko} ${tip.en} ${tip.ja}`));
  return (
    <section id="tips" className="card prose city-tips" aria-labelledby="guide-tips-title" data-testid="guide-tips">
      <h2 id="guide-tips-title">{fmt(g.tipsSectionTitle, { city: name })}</h2>
      {note && localTips.length > 0 && (
        <>
          <h3>{fmt(g.tipsTitle, { city: name })}</h3>
          <ul>
            {localTips.map(({ tip }) => (
              <li key={tip.en}>
                {tip[contentLang(lang)]}
              </li>
            ))}
          </ul>
          {hasIntercityRailTip && <PartnerLink kind="train" />}
          {hasCarRentalTip && <PartnerLink kind="carRental" />}
        </>
      )}
      {country && (
        <div className="country-notes" data-testid="guide-country">
          <h3>{fmt(g.countryTipsTitle, { country: cname })}</h3>
          <ul>
            {country.tips.map((x) => (
              <li key={x[1]}>
                {x[i]}
              </li>
            ))}
          </ul>
          <h3>{fmt(g.cautionsTitle, { country: cname })}</h3>
          <ul className="cautions">
            {country.cautions.map((x) => (
              <li key={x[1]}>
                {x[i]}
              </li>
            ))}
          </ul>
          <p className="hint">{g.countryNotesHint}</p>
        </div>
      )}
      <aside className="safety-advisory" aria-label={g.safetyCheckTitle}>
        <h3>{g.safetyCheckTitle}</h3>
        <p>{g.safetyCheckLead}</p>
        <a href={safety.url} target="_blank" rel="noopener noreferrer">{g.safetyCheckLink} — {safety.label}</a>
      </aside>
    </section>
  );
}

/** 이용권 손익분기(하루 몇 번 타야 이용권이 이득인지). 1회 요금 표본이 부족하거나 이용권이 없으면 그리지 않는다 */
function PassTips({ guide }: { guide: CityGuideData }) {
  const { t, lang, locale } = useI18n();
  const g = t.cityGuide;
  const ride = guide.prices.find((p) => p.basket === 'ride');
  if (!ride || guide.passTips.length === 0) return null;
  const cur = guide.city.currency;
  const money = (n: number) => formatMoney(n, cur, locale);
  return (
    <section className="card" aria-labelledby="guide-pass-title" data-testid="guide-pass-tips">
      <h2 id="guide-pass-title">{g.passTipTitle}</h2>
      <p className="hint">{fmt(g.passTipLead, { ride: money(ride.median) })}</p>
      <ul>
        {guide.passTips.map((p) => (
          <li key={p.id} data-pass={p.id}>
            {fmt(p.days > 1 ? g.passTipRowDays : g.passTipRow, {
              pass: localName(lang, p.nameKo, p.nameEn, p.nameJa),
              price: money(p.price),
              days: p.days,
              n: p.ridesPerDay,
            })}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 도시에서 직접 확인한 가격 예시를 가이드 앞부분에 보여 준다. */
function LocalPriceExamples({ guide }: { guide: CityGuideData }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  if (guide.priceExamples.length === 0) return null;
  const sourceCityName = (cityId: string) => {
    const sourceCity = allCities.find((city) => city.id === cityId);
    return sourceCity ? cityName(sourceCity, lang) : cityId;
  };
  return (
    <section id="local-prices" className="card" aria-labelledby="guide-prices-title" data-testid="guide-local-prices">
      <h2 id="guide-prices-title">{fmt(g.localPricesTitle, { city: cityName(guide.city, lang) })}</h2>
      <p className="hint">{g.localPricesLead}</p>
      <table className="guide-table stack">
        <thead>
          <tr>
            <th scope="col">{g.localPriceType}</th>
            <th scope="col">{g.localPriceItem}</th>
            <th scope="col">{g.localPrice}</th>
            <th scope="col">{g.localPriceOrigin}</th>
            <th scope="col">{g.localPriceSource}</th>
          </tr>
        </thead>
        <tbody>
          {guide.priceExamples.map(({ kind, samples: examples, range }, groupIndex) => (
            <tbody key={`${kind}-${groupIndex}`}>
              {examples.length > 1 && (
                <tr className="guide-price-range">
                  <th scope="row">{g.localPriceKinds[kind]}</th>
                  <td>{fmt(g.localPriceObservedCount, { count: examples.length })}</td>
                  <td><RangeText range={range} currency={guide.city.currency} /></td>
                  <td colSpan={2} />
                </tr>
              )}
              {examples.map((sample) => (
                <tr key={sample.id}>
                  <td data-label={g.localPriceType}>{examples.length === 1 ? g.localPriceKinds[kind] : ''}</td>
                  <th scope="row">{localName(lang, sample.nameKo, sample.nameEn, sample.nameJa)} <small className="muted">({localizeUnit(lang, sample.unit, sample.category === 'attraction' ? 'attraction' : sample.category === 'transport' ? 'transport' : 'food')})</small></th>
                  <td data-label={g.localPrice}><RangeText range={{ min: sample.min, max: sample.max }} currency={sample.currency} /></td>
                  <td data-label={g.localPriceOrigin}>{sourceCityName(sample.cityId)}</td>
                  <td data-label={g.localPriceSource}>{sourceLabel(lang, sample.sourceName, sample.sourceUrl)} <small className="muted">{sample.checkedAt}</small></td>
                </tr>
              ))}
            </tbody>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/**
 * 도시 1인 1일 경비(USD 환산) 순위. 전체 도시를 화면에서 계산하면 표본 전체(3MB)를 받아야 하므로
 * 빌드 때 한 번 계산해 작은 표로 넣는다(vite.config 의 virtual:cost-ranks).
 */
function costRank(cityId: string): { rank: number; count: number } | null {
  return costRanks[cityId] ?? null;
}

/** 범위를 한 줄 문장으로: "€12.00 ~ €18.00" */
function rangeText(range: { min: number; max: number }, currency: string, lang: Lang): string {
  return `${formatMoney(range.min, currency, lang)} ~ ${formatMoney(range.max, currency, lang)}`;
}

/**
 * 원화·표시 통화 환산 금액의 환율 기준일과, 자동 갱신이 멈췄을 때의 경고.
 * 환율은 매일 자동 갱신되므로 기준일이 14일을 넘으면(scripts/rates-update.mjs 중단) 여기서 알린다.
 */
function GuideRateNote({ rates }: { rates: RatesState }) {
  const { t } = useI18n();
  if (rates.status !== 'ok') return null;
  const d = rates.data;
  return (
    <p className="hint" data-testid="guide-rate-note">
      {fmt(t.cityGuide.rateNote, { date: d.asOf })}
      {d.stale && (
        <>
          {' '}
          <span className="notice warn" role="status" data-testid="guide-rate-stale">
            {fmt(t.rates.stale, { date: d.asOf })}
          </span>
        </>
      )}
    </p>
  );
}

/** 현지에서 하루에 쓸 수 있는 비용 범위를 여행 스타일별로 간단히 보여 준다. */
function DailyBudget({ guide, display, rates }: { guide: CityGuideData; display: string; rates: RatesState }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const rows = guide.styles.filter((style) => style.perDay);
  if (rows.length === 0) return null;
  const meal = guide.prices.find((p) => p.basket === 'meal');
  const standard = guide.styles.find((style) => style.style === 'standard');
  const rank = costRank(guide.city.id);
  const summary = [
    meal ? `${g.costSummaryMeal} ${formatMoney(meal.median, guide.city.currency, lang)}` : '',
    standard?.perDay ? `${g.costSummaryDay} ${rangeText(standard.perDay, guide.city.currency, lang)}` : '',
    rank ? fmt(g.costSummaryRank, { n: rank.count, rank: lang === 'en' ? ordinal(rank.rank) : rank.rank }) : '',
  ].filter(Boolean);
  return (
    <section id="daily-budget" className="card" aria-labelledby="guide-daily-budget-title" data-testid="guide-daily-budget">
      <h2 id="guide-daily-budget-title">{fmt(g.dailyBudgetTitle, { city: cityName(guide.city, lang) })}</h2>
      <p className="hint">{g.dailyBudgetLead}</p>
      {summary.length > 0 && (
        <>
          <p className="cost-summary" data-testid="guide-cost-summary">{summary.join(' · ')}</p>
          <p className="hint">{g.costSummaryNote}</p>
        </>
      )}
      <table className="guide-table stack">
        <thead>
          <tr>
            <th scope="col">{g.dailyBudgetStyle}</th>
            <th scope="col">{g.dailyBudgetAmount}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ style, perDay }) => (
            <tr key={style}>
              <th scope="row">{t.styles[style].name}</th>
              <td>
                <RangeText range={perDay!} currency={guide.city.currency} />
                <Converted range={perDay} from={guide.city.currency} to={display} rates={rates} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function AttractionTable({ guide, display, rates }: { guide: ReturnType<typeof cityGuide>; display: string; rates: RatesState }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const hasChild = guide.attractions.some((o) => o.child);
  const price = (s: PriceSample, from = false, variable = false) =>
    s.max === 0 ? (
      g.free
    ) : (
      <>
        <RangeText range={{ min: s.min, max: s.max }} currency={s.currency} />
        {from && ` ${g.fromPrice}`}
        <Converted range={{ min: s.min, max: s.max }} from={s.currency} to={display} rates={rates} />
        {variable && (
          <>
            {' '}
            <small className="muted">{g.variable}</small>
          </>
        )}
      </>
    );
  return (
    <section className="card" aria-labelledby="guide-attr-title" data-testid="guide-attractions">
      <h2 id="guide-attr-title">{fmt(g.attractionsTitle, { city: cityName(guide.city, lang) })}</h2>
      <p className="hint">{g.attractionsLead}</p>
      {guide.attractions.length === 0 ? (
        <p className="muted">{g.attractionsEmpty}</p>
      ) : (
        <table className="guide-table stack">
          <thead>
            <tr>
              <th scope="col">{g.place}</th>
              <th scope="col">{g.adult}</th>
              {hasChild && <th scope="col">{g.child}</th>}
              <th scope="col">{g.source}</th>
            </tr>
          </thead>
          <tbody>
            {guide.attractions.map((o) => {
              const s = o.adult.sample;
              return (
                <tr key={o.id} data-attraction={o.id}>
                  <th scope="row">{localName(lang, s.nameKo, s.nameEn, s.nameJa)}</th>
                  <td data-label={g.adult}>{price(s, o.adult.fromPrice, o.variable)}</td>
                  {hasChild && <td data-label={g.child}>{o.child ? price(o.child.sample, o.child.fromPrice) : <span className="muted">—</span>}</td>}
                  <td data-label={g.source}>
                    <ExternalLink href={s.sourceUrl}>{sourceLabel(lang, s.sourceName, s.sourceUrl)}</ExternalLink> <small className="muted">{s.checkedAt}</small>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}


/** 일정 길이(당일치기·1박2일·3박4일)별 스타일 예산을 한 표로 보여 준다. */
function TripScenarios({ guide }: { guide: ReturnType<typeof cityGuide> }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const rows = guide.scenarios.filter((x) => x.total);
  if (rows.length === 0) return null;
  return (
    <section id="scenarios" className="card" aria-labelledby="guide-scenarios-title" data-testid="guide-scenarios">
      <h2 id="guide-scenarios-title">{fmt(g.scenarioTitle, { city: cityName(guide.city, lang) })}</h2>
      <p className="hint">{g.scenarioLead}</p>
      <table className="guide-table stack">
        <thead>
          <tr>
            <th scope="col">{g.scenarioColPlan}</th>
            <th scope="col">{g.scenarioColStyle}</th>
            <th scope="col">{g.scenarioColTotal}</th>
            <th scope="col">{g.scenarioColPerDay}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((x) => (
            <tr key={`${x.nights}-${x.style}`}>
              <th scope="row">{x.nights === 0 ? g.scenarioOneDay : fixEnPlural(lang, fmt(g.scenarioNights, { nights: x.nights, days: x.days }))}</th>
              <td data-label={g.scenarioColStyle}>{t.styles[x.style].name}</td>
              <td data-label={g.scenarioColTotal}>
                <RangeText range={x.total!} currency={guide.city.currency} />
              </td>
              <td data-label={g.scenarioColPerDay}>
                <RangeText range={{ min: x.total!.min / x.days, max: x.total!.max / x.days }} currency={guide.city.currency} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** 공식 입장료가 0원인 곳을 모아 보여 준다. */
function FreeThings({ guide }: { guide: ReturnType<typeof cityGuide> }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  if (guide.freeAttractions.length === 0) return null;
  return (
    <section className="card prose" aria-labelledby="guide-free-title" data-testid="guide-free">
      <h2 id="guide-free-title">{fmt(g.freeTitle, { city: cityName(guide.city, lang) })}</h2>
      <p className="hint">{g.freeLead}</p>
      <ul>
        {guide.freeAttractions.map((o) => (
          <li key={o.id}>{localName(lang, o.adult.sample.nameKo, o.adult.sample.nameEn, o.adult.sample.nameJa)}</li>
        ))}
      </ul>
    </section>
  );
}


/** 계산값으로 답하는 도시별 FAQ. 정적 HTML의 FAQPage 구조화 데이터와 같은 문장을 쓴다. */
function GuideFaq({ guide }: { guide: ReturnType<typeof cityGuide> }) {
  const { t, lang, locale } = useI18n();
  const g = t.cityGuide;
  const name = cityName(guide.city, lang);
  const cur = guide.city.currency;
  const money = (n: number) => <strong>{formatMoney(n, cur, locale)}</strong>;
  const range = (r: { min: number; max: number }) =>
    Math.round(r.min) === Math.round(r.max) ? money(r.min) : <>{money(r.min)} ~ {money(r.max)}</>;
  const render = (template: string, values: { amount?: JSX.Element; perDay?: JSX.Element }) =>
    template.split(/(\{amount\}|\{perDay\})/g).map((part, i) => {
      if (part === '{amount}') return <span key={i}>{values.amount}</span>;
      if (part === '{perDay}') return <span key={i}>{values.perDay}</span>;
      return part;
    });
  const meal = guide.prices.find((p) => p.basket === 'meal');
  const ride = guide.prices.find((p) => p.basket === 'ride');
  const std = guide.styles.find((x) => x.style === 'standard');
  const items: Array<[string, JSX.Element]> = [];
  if (std?.perDay) items.push([fmt(g.faqQ1, { city: name }), <>{render(g.faqA1, { amount: range(std.perDay) })}</>]);
  if (std?.total && std.perDay) items.push([fmt(g.faqQ2, { city: name }), <>{render(g.faqA2, { amount: range(std.total), perDay: range(std.perDay) })}</>]);
  if (meal) items.push([fmt(g.faqQ3, { city: name }), <>{render(g.faqA3, { amount: money(meal.median) })}</>]);
  if (ride) items.push([fmt(g.faqQ4, { city: name }), <>{render(g.faqA4, { amount: money(ride.median) })}</>]);
  if (items.length === 0) return null;
  return (
    <section className="card prose" aria-labelledby="guide-faq-title" data-testid="guide-faq">
      <h2 id="guide-faq-title">{fmt(g.faqTitle, { city: name })}</h2>
      <dl>
        {items.map(([q, a]) => (
          <div key={q}>
            <dt>{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** 도시 가이드(/guide/:city) — 소개·계산 시작 → 현지 물가·입장료 → 방문 계획·교통·먹거리·팁 순서 */
export function CityGuidePage({ city, go }: { city: City; go: Go }) {
  const { t, lang } = useI18n();
  const g = t.cityGuide;
  const rates = useRates();
  const display = displayCurrency(lang);
  // 가격 표본은 이 도시(와 같은 나라)의 동적 청크만 받는다. 받는 동안에는 제목·소개만 먼저 보여 준다.
  const [samples, setSamples] = useState<PriceSample[] | null>(null);
  const [cityFoods, setCityFoods] = useState<FoodRecommendation[]>([]);
  useEffect(() => {
    let active = true;
    setSamples(null);
    Promise.all([loadCitySamples(city), loadCityFoods(city).catch(() => [] as FoodRecommendation[])])
      .then(([rows, foods]) => {
        if (!active) return;
        setCityFoods(foods);
        setSamples(rows);
      })
      .catch(() => {
        if (active) setSamples([]);
      });
    return () => {
      active = false;
    };
  }, [city]);
  const guide = useMemo(
    () =>
      samples
        ? cityGuide(city, samples, guideRefDate, extras, cityFoods.flatMap((food) => food.linkedPriceIds))
        : null,
    [city, samples, cityFoods],
  );
  const name = cityName(city, lang);
  const intro = CITY_INTROS[city.id];
  const days = tripDays(city.id);
  const calcBase = `${localizedPagePath('/', lang)}?lang=${lang}`;
  const calc = `${calcBase}&city=${city.id}${days ? `&nights=${days.nights}` : ''}`;
  const presetNights = days?.nights ?? 3;
  const coupleCalc = `${calcBase}&city=${city.id}&nights=${presetNights}&adults=2&children=0&style=standard`;
  const familyCalc = `${calcBase}&city=${city.id}&nights=${presetNights}&adults=2&children=1&style=standard`;
  const ctaText = days ? fmt(g.ctaNights, { city: name, n: days.nights, d: days.nights + 1 }) : fmt(g.cta, { city: name });
  if (!guide) {
    return (
      <section className="hero guide-hero" data-testid="city-guide" data-city={city.id}>
        <nav className="crumbs" aria-label={g.indexTitle}>
          <InternalLink to={`/guides?lang=${lang}`} go={go}>
            {g.indexTitle}
          </InternalLink>{' '}
          › <span>{countryName(city, lang)}</span>
        </nav>
        <h1 tabIndex={-1}>{fmt(g.title, { city: name })}</h1>
        {intro && <p className="guide-intro">{lang === 'zh-TW' ? (CITY_INTRO_ZH_TW[city.id] ?? intro.o[L(lang)]) : intro.o[L(lang)]}</p>}
        <p className="card" role="status" data-testid="guide-loading">
          {t.home.loadingData}
        </p>
      </section>
    );
  }
  const hasTransport = !!guide.prices.find((p) => p.basket === 'ride') && guide.passTips.length > 0;
  const toc: Array<[string, string, boolean]> = [
    ['daily-budget', g.tocDailyBudget, guide.styles.some((style) => style.perDay)],
    ['local-prices', g.tocPrices, guide.priceExamples.length > 0],
    ['when', g.tocWhen, !!CITY_WHEN[city.id] || !!CITY_SEASONS[city.id] || !!CITY_SEASON_EVENTS[city.id]],
    ['sights', g.tocSights, !!CITY_GUIDES[city.id]?.highlights.length],
    ['stay', g.tocStay, !!intro?.s.length],
    ['airport', g.tocAirportAccess, airportTipIndex(city.id) >= 0],
    ['transport', g.tocTransport, hasTransport],
    ['food', g.tocFood, cityFoods.some((f) => f.cityId === city.id)],
    ['tips', g.tocTips, true],
    ['costs', g.tocCosts, true],
  ];
  return (
    <>
      <section className="hero guide-hero" data-testid="city-guide" data-city={city.id}>
        <nav className="crumbs" aria-label={g.indexTitle}>
          <InternalLink to={`/guides?lang=${lang}`} go={go}>
            {g.indexTitle}
          </InternalLink>{' '}
          › <span>{countryName(city, lang)}</span>
        </nav>
        <h1 tabIndex={-1}>{fmt(g.title, { city: name })}</h1>
        {intro && (
          <p className="guide-intro" data-testid="guide-intro">
            {lang === 'zh-TW' ? (CITY_INTRO_ZH_TW[city.id] ?? intro.o[L(lang)]) : intro.o[L(lang)]}
          </p>
        )}
        {days && (
          <p className="guide-facts">
            <span className="chip">{days.min === days.max ? fmt(g.daysOne, { n: days.min }) : fmt(g.daysRange, { min: days.min, max: days.max })}</span>
          </p>
        )}
        <p>
          <InternalLink className="button" to={calc} go={go}>
            {ctaText}
          </InternalLink>
        </p>
        <section className="guide-quickstart" aria-labelledby="guide-quickstart-title">
          <h2 id="guide-quickstart-title">{g.quickStartTitle}</h2>
          <p>{fmt(g.quickStartLead, { nights: presetNights, days: presetNights + 1 })}</p>
          <div className="guide-quickstart-links">
            <InternalLink to={coupleCalc} go={go}>{fixEnPlural(lang, fmt(g.quickStartCouple, { nights: presetNights, days: presetNights + 1 }))}</InternalLink>
            <InternalLink to={familyCalc} go={go}>{fixEnPlural(lang, fmt(g.quickStartFamily, { nights: presetNights, days: presetNights + 1 }))}</InternalLink>
          </div>
        </section>
        <p className="guide-links" data-testid="guide-cost-compare">
          <InternalLink to={`/compare?lang=${lang}`} go={go}>
            {t.compare.navLabel}
          </InternalLink>
        </p>
        <nav className="guide-toc" aria-label={g.tocLabel} data-testid="guide-toc">
          {toc
            .filter(([, , on]) => on)
            .map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
        </nav>
      </section>

      <GuideRateNote rates={rates} />
      <DailyBudget guide={guide} display={display} rates={rates} />
      <TripScenarios guide={guide} />
      <LocalPriceExamples guide={guide} />
      <div id="costs">
        <AttractionTable guide={guide} display={display} rates={rates} />
        <FreeThings guide={guide} />
        {guide.attractions.length > 0 && <PartnerLink kind="tours" cityId={city.id} />}
        <CityMemos city={city} memos={memos} />
      </div>
      <WhenToGo city={city} />
      <Highlights city={city} />
      <StayAreas city={city} />
      <PartnerLink kind="hotel" cityId={city.id} />
      {airportTipIndex(city.id) >= 0
        ? <AirportAccess city={city} />
        : <section className="card prose"><AirportFares city={city} extras={extras} date={guideRefDate} /></section>}
      <div id="transport">
        <PassTips guide={guide} />
      </div>
      <div id="food">
        <FoodSection city={city} foods={cityFoods} />
      </div>
      <TipsAndCautions city={city} />
      <GuideFaq guide={guide} />
      <LocalPaymentRules city={city} memos={memos} date={guideRefDate} />
      <p className="guide-cta">
        <InternalLink className="button" to={calc} go={go}>
          {ctaText}
        </InternalLink>
      </p>
      <p className="hint">{fmt(g.lead, { city: name, date: dataDate })}</p>
    </>
  );
}
