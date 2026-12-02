import { airportFareRows } from '../core/airport-directions';
import type { City, CityMemo, ExtraSample } from '../core/types';
import { airportTaxiFares } from '../data/airport-taxis';
import { localPaymentRules } from '../core/local-payment';
import { localName, useI18n } from '../i18n';
import { localizeUnit } from '../i18n/unit';
import { ExternalLink } from './ExternalLink';
import { RangeText } from './money';

export function LocalPaymentRules({ city, memos, date }: { city: City; memos: CityMemo[]; date: string }) {
  const { lang, t } = useI18n();
  const m = t.localCosts;
  return (
    <section className="card prose" data-testid="local-payment-rules">
      <h3>{m.rulesTitle}</h3>
      <ul>
        {localPaymentRules(city, memos, lang, date).map(({ value, source }, index) => (
          <li key={m.ruleLabels[index]}>
            <strong>{m.ruleLabels[index]}</strong> · {value ?? m.ruleFallbacks[index]}
            {source && <>{' '}<ExternalLink href={source}>{m.source}</ExternalLink></>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AirportFares({ city, extras, date }: { city: City; extras: ExtraSample[]; date: string }) {
  const { t, lang } = useI18n();
  const m = t.cityGuide;
  const fares = airportFareRows(city.id, extras).filter((fare) =>
    (!fare.validFrom || fare.validFrom <= date) && (!fare.validTo || fare.validTo >= date),
  );
  const taxis = airportTaxiFares(city.id, date);
  return (
    <div data-testid="airport-fares">
      <h3>{m.airportFareTitle}</h3>
      {fares.length || taxis.length ? (
        <>
          <p className="hint">{m.airportFareLead}</p>
          <div className="table-wrap">
            <table className="guide-table stack">
              <thead><tr><th scope="col">{m.airportFareRoute}</th><th scope="col">{m.airportFarePrice}</th><th scope="col">{m.airportFareUnit}</th><th scope="col">{m.airportFareSource}</th></tr></thead>
              <tbody>
                {fares.map((fare) => (
                  <tr key={fare.id}>
                    <th scope="row">{localName(lang, fare.nameKo, fare.nameEn, fare.nameJa)}</th>
                    <td data-label={m.airportFarePrice}><RangeText range={fare} currency={fare.currency} /></td>
                    <td data-label={m.airportFareUnit}>{localizeUnit(lang, fare.unit)}</td>
                    <td data-label={m.airportFareSource}><ExternalLink href={fare.sourceUrl}>{t.localCosts.source}</ExternalLink> <small className="muted">{fare.checkedAt}</small></td>
                  </tr>
                ))}
                {taxis.map((fare) => (
                  <tr key={fare.airport}>
                    <th scope="row">{t.localCosts.taxi} · {fare.airport}</th>
                    <td data-label={m.airportFarePrice}><RangeText range={fare} currency={fare.currency} /></td>
                    <td data-label={m.airportFareUnit}>{t.localCosts.perTaxi}</td>
                    <td data-label={m.airportFareSource}><ExternalLink href={fare.sourceUrl}>{t.localCosts.source}</ExternalLink></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : <p className="hint">{t.localCosts.noAirport}</p>}
    </div>
  );
}
