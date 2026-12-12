import { useEffect, useMemo, useState } from 'react';
import { methodExample, METHOD_EXAMPLE } from '../core/method';
import { formatMoney } from '../core/money';
import type { ExtraSample, PriceSample, Range } from '../core/types';
import { cityById, cities, dataMeta } from '../data/catalog';
import { loadCitySamples } from '../data/samples';
import { LOCALES, useI18n } from '../i18n';
import { InternalLink, type Go } from './App';
import { guideRefDate } from './guide-utils';
import { methodContent } from './method-content';
import { cityName } from './TripForm';

/** 계산 방법(/how-it-works): 가격 자료, 계산 순서, 실제 계산 예시, 한계, 결과가 안 나올 때 */
export function HowItWorks({ go }: { go: Go }) {
  const { t, lang } = useI18n();
  const m = t.method;
  // 예시 도시(오사카)의 표본만 있으면 계산 예시를 만들 수 있다.
  const [samples, setSamples] = useState<PriceSample[] | null>(null);
  const [extras, setExtras] = useState<ExtraSample[] | null>(null);
  useEffect(() => {
    const targetCity = cityById(METHOD_EXAMPLE.cityId);
    if (!targetCity) return;
    let active = true;
    Promise.all([loadCitySamples(targetCity), import('../data/shared')])
      .then(([rows, shared]) => {
        if (!active) return;
        setExtras(shared.extras);
        setSamples(rows);
      })
      .catch(() => {
        if (active) setSamples([]);
      });
    return () => {
      active = false;
    };
  }, []);
  const ex = useMemo(() => (samples && extras ? methodExample(cities, samples, extras, guideRefDate) : null), [samples, extras]);
  const money = (r: Range) => {
    const cur = ex?.city.currency ?? 'USD';
    const a = formatMoney(Math.round(r.min), cur, LOCALES[lang]);
    const b = formatMoney(Math.round(r.max), cur, LOCALES[lang]);
    return a === b ? a : `${a}~${b}`;
  };
  const c = methodContent(m, { lang, samples: dataMeta.sampleCount, cities: cities.length, cityName: ex ? cityName(ex.city, lang) : '', date: guideRefDate, money }, ex);
  return (
    <article className="card prose" data-testid="how-it-works">
      <h1 tabIndex={-1}>{m.title}</h1>
      <p className="lead">{m.lead}</p>
      <h2>{m.srcTitle}</h2>
      {c.srcBody.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <h2>{m.stepsTitle}</h2>
      <ol>
        {c.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      {c.example && (
        <section data-testid="method-example">
          <h2>{c.example.title}</h2>
          <p className="hint">{c.example.lead}</p>
          <ul>
            {c.example.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p>
            <InternalLink className="button" to={c.example.href} go={go}>
              {m.exOpen}
            </InternalLink>
          </p>
        </section>
      )}
      <h2>{m.limitsTitle}</h2>
      <ul>
        {c.limits.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{m.troubleTitle}</h2>
      <ul>
        {c.trouble.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </article>
  );
}
