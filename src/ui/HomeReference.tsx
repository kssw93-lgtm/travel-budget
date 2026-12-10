import { formatMoney } from '../core/money';
import { localizedPagePath } from '../core/site-url';
import { fmt, useI18n } from '../i18n';
import { homeReference } from 'virtual:home-reference';
import { ExternalLink } from './ExternalLink';

function moneyRange(value: { min: number; max: number }, currency: string, locale: string): string {
  const money = (amount: number) => formatMoney(amount, currency, locale);
  return value.min === value.max ? money(value.min) : `${money(value.min)}–${money(value.max)}`;
}

export function HomeReference() {
  const { t, lang, locale } = useI18n();
  const data = homeReference;
  const example = data.tripExample;

  return (
    <>
      <section className="card prose home-reference" aria-labelledby="home-reference-title" data-testid="home-reference">
        <h2 id="home-reference-title">{t.home.referenceTitle}</h2>
        <p>{fmt(t.home.referenceLead, { date: data.priceDate })}</p>
        <div className="table-wrap home-reference-table" tabIndex={0}>
          <table>
            <caption className="sr-only">{t.home.referenceTitle}</caption>
            <thead>
              <tr>
                <th scope="col">{t.home.referenceCity}</th>
                <th scope="col">{t.home.referenceFood}</th>
                <th scope="col">{t.home.referenceTransport}</th>
                <th scope="col">{t.home.referenceAttraction}</th>
                <th scope="col">{t.home.referenceTotal}</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.cityId} data-home-city={row.cityId}>
                  <th scope="row"><a href={`/guide/${row.cityId}?lang=${lang}`}>{row.cityName[lang]}</a></th>
                  <td>{moneyRange(row.food, row.currency, locale)}</td>
                  <td>{moneyRange(row.transport, row.currency, locale)}</td>
                  <td>
                    <ExternalLink href={row.attraction.sourceUrl}>{row.attraction.name[lang]}</ExternalLink>
                    {' · '}{moneyRange(row.attraction.price, row.currency, locale)}
                  </td>
                  <td><strong>{moneyRange(row.total, row.currency, locale)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {example && (
        <section className="card prose home-trip-example" aria-labelledby="home-trip-example-title" data-testid="home-trip-example">
          <h2 id="home-trip-example-title">{fmt(t.home.tripExampleTitle, { city: example.cityName[lang] })}</h2>
          <p>{fmt(t.home.tripExampleLead, { nights: example.nights, days: example.days, adults: example.adults, date: example.priceDate })}</p>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">{fmt(t.home.tripExampleTitle, { city: example.cityName[lang] })}</caption>
              <thead><tr><th scope="col">{t.home.tripExampleItem}</th><th scope="col">{t.home.tripExampleAmount}</th></tr></thead>
              <tbody>
                <tr><th scope="row">{t.home.tripExampleFood}</th><td>{moneyRange(example.food, example.currency, locale)}</td></tr>
                <tr><th scope="row">{t.home.tripExampleTransport}</th><td>{moneyRange(example.transport, example.currency, locale)}</td></tr>
                <tr><th scope="row">{t.home.tripExampleBuffer}</th><td>{moneyRange(example.contingency, example.currency, locale)}</td></tr>
                <tr><th scope="row">{t.home.tripExampleTotal}</th><td><strong>{moneyRange(example.total, example.currency, locale)}</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p className="more">
            <a href={`${localizedPagePath('/', lang)}?lang=${lang}&city=${example.cityId}&date=${example.refDate}&nights=${example.nights}&adults=${example.adults}&style=standard`}>
              {t.home.tripExampleLink}
            </a>
          </p>
        </section>
      )}

      <section className="card prose home-faq" aria-labelledby="home-faq-title" data-testid="home-faq">
        <h2 id="home-faq-title">{t.home.faqTitle}</h2>
        {t.home.faqs.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
