import { useEffect, useMemo, useState } from 'react';

import { estimateTrip } from '../core/estimate';
import type { ExtraSample, PriceSample, Range, TravelStyle } from '../core/types';
import { currencyLabel, currencyOptions } from './currencies';
import { convertRange, RangeText } from './money';
import { COMPARE_TRIP, convertAmount, costComparison, formatCompareMoney, type CompareRow } from '../core/compare';
import { guidePath } from '../core/guide';
import { STATIC_RATES } from '../core/rates/static';
import { cities, dataDate } from '../data/catalog';
import { loadAllSamples } from '../data/samples';
import { LOCALES, fmt, useI18n } from '../i18n';
import { InternalLink, type Go } from './App';
import { displayCurrency, guideRefDate } from './guide-utils';
import { cityName, countryName, matchCity } from './TripForm';

/** 도시별 하루 여행 경비 비교(/compare): 같은 조건의 1인 1일 현지 체류비를 낮은 순으로 */
export function CostComparePage({ go }: { go: Go }) {
  const { t, lang } = useI18n();
  const m = t.compare;
  const [query, setQuery] = useState('');
  // 비교표는 모든 도시가 필요하므로 나라별 청크를 모두 받는다(이 화면에서만).
  const [samples, setSamples] = useState<PriceSample[] | null>(null);
  const [extras, setExtras] = useState<ExtraSample[] | null>(null);
  useEffect(() => {
    let active = true;
    Promise.all([loadAllSamples(), import('../data/shared')])
      .then(([all, shared]) => {
        if (!active) return;
        setExtras(shared.extras);
        setSamples(all);
      })
      .catch(() => {
        if (active) setSamples([]);
      });
    return () => {
      active = false;
    };
  }, []);
  const rows = useMemo(() => (samples && extras ? costComparison(cities, samples, extras, guideRefDate) : []), [samples, extras]);
  const display = displayCurrency(lang);
  const rates = STATIC_RATES.rates;
  const money = (n: number, cur: string) => formatCompareMoney(n, cur, LOCALES[lang]);
  const mid = (r: { min: number; max: number }) => (r.min + r.max) / 2;
  const sorted = useMemo(
    () =>
      [...rows]
        .map((r) => ({ r, usd: convertAmount(mid(r.perDay), r.city.currency, 'USD', rates) ?? 0 }))
        .sort((a, b) => a.usd - b.usd)
        .map((x, i) => ({ ...x, rank: i + 1 })),
    [rows, rates],
  );
  const shown = sorted.filter(({ r }) => matchCity(r.city, query));
  return (
    <article className="card prose" data-testid="compare">
      <h1 tabIndex={-1}>{m.title}</h1>
      <p className="lead">{fmt(m.lead, { n: rows.length, date: dataDate, rate: STATIC_RATES.asOf })}</p>
      {samples && extras && <CityPair rows={rows} samples={samples} extras={extras} />}
      <div className="field guide-search">
        <label htmlFor="compare-search">{m.filterLabel}</label>
        <input id="compare-search" type="search" value={query} placeholder={m.filterPlaceholder} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {shown.length === 0 ? (
        <p className="muted" role="status">
          {m.empty}
        </p>
      ) : (
        <div className="table-wrap" tabIndex={0}>
          <table className="compare-table">
            <thead>
              <tr>
                <th>{m.colRank}</th>
                <th>{m.colCity}</th>
                <th>{m.colDay}</th>
                <th>{m.colMeal}</th>
                <th>{m.colRide}</th>
                <th>{m.colCoffee}</th>
                <th>{m.colWater}</th>
                <th>{m.colGrade}</th>
              </tr>
            </thead>
            <tbody>
              {shown.map(({ r, rank }) => {
                const cur = r.city.currency;
                const conv = convertAmount(mid(r.perDay), cur, display, rates);
                return (
                  <tr key={r.city.id} data-compare-city={r.city.id}>
                    <td>{rank}</td>
                    <td>
                      <InternalLink to={`${guidePath(r.city.id)}?lang=${lang}`} go={go}>
                        {cityName(r.city, lang)}
                      </InternalLink>
                      <small className="muted"> {countryName(r.city, lang)}</small>
                    </td>
                    <td>
                      {conv !== null && cur !== display ? <strong>≈ {money(conv, display)}</strong> : <strong>{money(mid(r.perDay), cur)}</strong>}
                      {cur !== display && <small className="muted"> ({money(r.perDay.min, cur)}~{money(r.perDay.max, cur)})</small>}
                    </td>
                    <td>{r.meal !== null ? money(r.meal, cur) : '–'}</td>
                    <td>{r.ride !== null ? money(r.ride, cur) : '–'}</td>
                    <td>{r.coffee ? `${money(r.coffee.min, cur)}–${money(r.coffee.max, cur)}` : '–'}</td>
                    <td>{r.bottledWater ? `${money(r.bottledWater.min, cur)}–${money(r.bottledWater.max, cur)}` : '–'}</td>
                    <td>
                      {r.grade ? (
                        <span className={`price-grade price-grade-${r.grade}`}>
                          {m[r.grade === 'budget' ? 'gradeBudget' : r.grade === 'expensive' ? 'gradeExpensive' : 'gradeModerate']}
                        </span>
                      ) : (
                        '–'
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {rows[0]?.grade && <p className="hint">{fmt(m.gradeNote, { n: rows.length })}</p>}
      <p className="hint">
        {m.note}{' '}
        <InternalLink to={`/how-it-works?lang=${lang}`} go={go}>
          {t.method.navLabel}
        </InternalLink>
      </p>
    </article>
  );
}

const styles: TravelStyle[] = ['budget', 'standard', 'comfort'];

function CityPair({ rows, samples, extras }: { rows: CompareRow[]; samples: PriceSample[]; extras: ExtraSample[] }) {
  const { t, lang, locale } = useI18n();
  const m = t.compare.pair;
  const [aId, setA] = useState(rows[0]?.city.id ?? '');
  const [bId, setB] = useState(rows[1]?.city.id ?? '');
  const currencies = currencyOptions(STATIC_RATES, []).filter((code) => code in STATIC_RATES.rates);
  const [currency, setCurrency] = useState(() => {
    const saved = displayCurrency(lang);
    return currencies.includes(saved) ? saved : 'USD';
  });
  const a = rows.find(({ city }) => city.id === aId);
  const b = rows.find(({ city }) => city.id === bId);
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' });
  const cityField = (id: string, label: string, value: string, change: (value: string) => void) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => change(event.target.value)}>
        {rows.map(({ city }) => <option key={city.id} value={city.id}>{cityName(city, lang)} · {countryName(city, lang)}</option>)}
      </select>
    </div>
  );
  const asRange = (value: number | null): Range | null => value === null ? null : { min: value, max: value };
  const daily = (row: CompareRow, style: TravelStyle): Range | null => {
    if (style === 'standard') return row.perDay;
    const result = estimateTrip({ ...COMPARE_TRIP, cityId: row.city.id, visitDate: guideRefDate, style }, row.city, samples, extras);
    return result.total && { min: result.total.min / result.days, max: result.total.max / result.days };
  };
  const metrics: [string, (row: CompareRow) => Range | null][] = [
    [t.compare.colDay, (row) => row.perDay],
    [t.compare.colMeal, (row) => asRange(row.meal)],
    [t.compare.colRide, (row) => asRange(row.ride)],
    ...styles.map((style): [string, (row: CompareRow) => Range | null] => [t.styles[style].name, (row) => daily(row, style)]),
  ];
  const display = (row: CompareRow, metric: (row: CompareRow) => Range | null) => {
    const range = metric(row);
    return range && convertRange(range, row.city.currency, currency, STATIC_RATES);
  };
  return (
    <section aria-labelledby="compare-pair-title" data-testid="compare-pair">
      <h2 id="compare-pair-title">{m.title}</h2>
      <p className="hint">{m.note}</p>
      <div className="compare-pair-fields">
        {cityField('compare-city-a', m.a, aId, setA)}
        {cityField('compare-city-b', m.b, bId, setB)}
        <div className="field">
          <label htmlFor="compare-currency">{m.currency}</label>
          <select id="compare-currency" value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {currencies.map((code) => <option key={code} value={code}>{currencyLabel(code, locale)}</option>)}
          </select>
        </div>
      </div>
      {a && b && aId !== bId ? (
        <div className="table-wrap" tabIndex={0}>
          <table className="compare-table">
            <thead><tr><th scope="col">{t.result.item}</th><th scope="col">{cityName(a.city, lang)}</th><th scope="col">{cityName(b.city, lang)}</th><th scope="col">{m.difference}</th></tr></thead>
            <tbody>
              {metrics.map(([label, metric]) => {
                const x = display(a, metric);
                const y = display(b, metric);
                const base = x && x.min + x.max;
                const ratio = base && y ? (y.min + y.max) / base - 1 : null;
                return <tr key={label}><th scope="row">{label}</th><td><RangeText range={x} currency={currency} /></td><td><RangeText range={y} currency={currency} /></td><td>{ratio === null ? '–' : percent.format(ratio)}</td></tr>;
              })}
            </tbody>
          </table>
        </div>
      ) : <p role="status">{m.same}</p>}
    </section>
  );
}
