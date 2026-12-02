import type { Range } from '../core/types';

interface AirportTaxi extends Range {
  airport: string;
  currency: string;
  sourceUrl: string;
  validFrom?: string;
  validTo?: string;
}

/** Per vehicle, kept outside the per-passenger calculator samples. */
const airportTaxis: Record<string, AirportTaxi[]> = {
  tokyo: [
    { airport: 'Narita (NRT)', currency: 'JPY', min: 29000, max: 32500, sourceUrl: 'https://www.narita-airport.jp/en/access/taxi/' },
    { airport: 'Haneda (HND)', currency: 'JPY', min: 7600, max: 9100, validFrom: '2026-04-20', sourceUrl: 'https://www.tokyomk.jp/en/airport-rate' },
  ],
  nice: [
    { airport: 'Nice Côte d’Azur (NCE)', currency: 'EUR', min: 32, max: 32, validFrom: '2026-02-01', validTo: '2026-12-31', sourceUrl: 'https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr' },
  ],
  toulouse: [
    { airport: 'Toulouse–Blagnac (TLS)', currency: 'EUR', min: 15, max: 47, validFrom: '2026-02-01', validTo: '2026-12-31', sourceUrl: 'https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr' },
  ],
  paris: [
    { airport: 'Paris–Charles de Gaulle (CDG)', currency: 'EUR', min: 56, max: 65, validFrom: '2026-02-01', validTo: '2026-12-31', sourceUrl: 'https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr' },
    { airport: 'Paris–Orly (ORY)', currency: 'EUR', min: 36, max: 45, validFrom: '2026-02-01', validTo: '2026-12-31', sourceUrl: 'https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr' },
  ],
};

export function airportTaxiFares(cityId: string, date: string): AirportTaxi[] {
  return (airportTaxis[cityId] ?? []).filter(({ validFrom, validTo }) =>
    (!validFrom || validFrom <= date) && (!validTo || date <= validTo),
  );
}
