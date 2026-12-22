import { CURRENCY_GUIDE } from '../content/currency-guide';
import { conversionRows, reverseRows } from '../core/currency-amounts';
import { STATIC_RATES } from '../core/rates/static';
import { localizedPagePath } from '../core/site-url';
import { fmt, useI18n } from '../i18n';
import { InternalLink, type Go } from './App';
import { useRates } from './useRates';

/** 환전·해외결제 가이드(/guide/currency) — 수수료 구조와 현금·카드 배분, 지금 환율로 계산한 금액 */
export function CurrencyGuidePage({ go }: { go: Go }) {
  const { t, lang, locale } = useI18n();
  const c = CURRENCY_GUIDE[lang];
  const rates = useRates();
  const asOf = rates.status === 'ok' ? rates.data.asOf : STATIC_RATES.asOf;
  const stale = rates.status === 'ok' && rates.data.stale;
  const calc = `${localizedPagePath('/', lang)}?lang=${lang}`;

  return (
    <article className="card prose currency-guide" data-testid="currency-guide">
      <h1 tabIndex={-1}>{c.title}</h1>
      <p className="lead">{c.lead}</p>
      <p className="hint" data-testid="currency-rate-note">
        {fmt(t.cityGuide.rateNote, { date: asOf })}
        {stale && (
          <>
            {' '}
            <span className="notice warn" role="status">
              {fmt(t.rates.stale, { date: asOf })}
            </span>
          </>
        )}
      </p>

      <section aria-labelledby="currency-table-title">
        <h2 id="currency-table-title">{c.tableTitle}</h2>
        <p className="hint">{c.rateLead}</p>
        <div className="table-wrap" tabIndex={0}>
          <table>
            <caption className="sr-only">{c.tableTitle}</caption>
            <thead>
              <tr>
                <th scope="col">{c.tableTitle}</th>
                <th scope="col">{lang === 'zh-TW' ? 'TWD' : 'KRW'}</th>
              </tr>
            </thead>
            <tbody>
              {conversionRows(locale, lang === 'zh-TW' ? 'TWD' : 'KRW').map((row) => (
                <tr key={row.from}>
                  <th scope="row">{row.from}</th>
                  <td>≈ {row.to}</td>
                </tr>
              ))}
              {reverseRows(locale, lang === 'zh-TW' ? 'TWD' : 'KRW').map((row) => (
                <tr key={row.from}>
                  <th scope="row">{row.from}</th>
                  <td>≈ {row.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hint">{c.tableNote}</p>
      </section>

      {c.sections.map((section) => (
        <section key={section.h}>
          <h2>{section.h}</h2>
          {section.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {section.list && (
            <ul>
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section aria-labelledby="currency-faq-title" data-testid="currency-faq">
        <h2 id="currency-faq-title">{c.faqTitle}</h2>
        <dl>
          {c.faq.map(([q, a]) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="hint">{c.closing}</p>
      <p className="guide-cta">
        <InternalLink className="button" to={calc} go={go}>
          {c.cta}
        </InternalLink>
      </p>
    </article>
  );
}
