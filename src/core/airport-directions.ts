import type { City, ExtraSample } from './types';

export interface AirportOrigin {
  /** Name shown on the route link. */
  label: string;
  /** Place query sent to Google Maps. */
  query: string;
  /** Optional map search for the verified public-transport boarding point. */
  boardingQuery?: string;
  /** Separate map searches when an airport has multiple verified boarding areas. */
  boardingQueries?: Array<{ mode: AirportTransitMode; query: string }>;
  /** Optional official operator map for the route. */
  officialRouteMapUrl?: string;
  /** Optional official airport terminal map showing the boarding counters/area. */
  officialBoardingMapUrl?: string;
  /** Optional official operator journey planner. */
  officialPlannerUrl?: string;
}

export type AirportTransitMode = 'bus stop' | 'train station' | 'metro station' | 'light rail station' | 'monorail station' | 'public transport stop';

/** Official, confirmed one-way airport fares that can be shown alongside the route guidance. */
export function airportFareRows(cityId: string, extras: ExtraSample[]): ExtraSample[] {
  return extras
    .filter((sample) => sample.cityId === cityId && sample.kind === 'airport' && sample.grade === 'A' && sample.modelUse === 'yes' && !sample.status.includes('보류'))
    .sort((a, b) => Number(/아동|어린이|소인|child/i.test(a.target)) - Number(/아동|어린이|소인|child/i.test(b.target)) || b.checkedAt.localeCompare(a.checkedAt));
}

/** Airports named in the city's existing travel guidance; multiple airports stay separate. */
const AIRPORT_ORIGINS: Record<string, AirportOrigin[]> = {
  amsterdam: [{ label: 'Amsterdam Airport Schiphol', query: 'Amsterdam Airport Schiphol' }],
  bali: [{ label: 'I Gusti Ngurah Rai International Airport', query: 'I Gusti Ngurah Rai International Airport' }],
  bangkok: [
    {
      label: 'Suvarnabhumi Airport (BKK)',
      query: 'Suvarnabhumi Airport',
      boardingQuery: 'Suvarnabhumi Airport Airport Rail Link station B1',
    },
    {
      label: 'Don Mueang Airport (DMK)',
      query: 'Don Mueang International Airport',
      boardingQuery: 'Don Mueang Airport SRT Red Line station airport walkway',
    },
  ],
  barcelona: [{ label: 'Barcelona–El Prat Airport', query: 'Josep Tarradellas Barcelona-El Prat Airport' }],
  basel: [{ label: 'EuroAirport Basel–Mulhouse–Freiburg', query: 'EuroAirport Basel-Mulhouse-Freiburg' }],
  bruges: [{ label: 'Brussels Airport', query: 'Brussels Airport' }],
  busan: [{ label: 'Gimhae International Airport', query: 'Gimhae International Airport' }],
  cebu: [{ label: 'Mactan–Cebu International Airport', query: 'Mactan-Cebu International Airport' }],
  copenhagen: [{ label: 'Copenhagen Airport (CPH)', query: 'Copenhagen Airport' }],
  dublin: [{ label: 'Dublin Airport', query: 'Dublin Airport' }],
  edinburgh: [{
    label: 'Edinburgh Airport',
    query: 'Edinburgh Airport',
    boardingQueries: [
      { mode: 'public transport stop', query: 'Edinburgh Airport tram stop outside terminal next to plaza Edinburgh sign' },
      { mode: 'bus stop', query: 'Edinburgh Airport bus stops outside terminal' },
    ],
    officialBoardingMapUrl: 'https://www.edinburghairport.com/prepare/airport-maps',
    officialPlannerUrl: 'https://www.edinburghairport.com/transport-links/trams',
  }],
  fukuoka: [{
    label: 'Fukuoka Airport',
    query: 'Fukuoka Airport',
    boardingQueries: [
      { mode: 'bus stop', query: 'Fukuoka Airport International Terminal free inter-terminal shuttle bus stop' },
      { mode: 'metro station', query: 'Fukuoka-kuko Airport Subway Station Domestic Terminal B2F' },
      { mode: 'bus stop', query: 'Fukuoka Airport Domestic Terminal 1F Hakata Tenjin bus stops' },
    ],
    officialRouteMapUrl: 'https://www.fukuoka-airport.jp/en/access/bus2.html',
    officialBoardingMapUrl: 'https://www.fukuoka-airport.jp/en/map/',
    officialPlannerUrl: 'https://www.fukuoka-airport.jp/en/access/subway.html',
  }],
  florence: [{
    label: 'Florence Airport (Peretola)',
    query: 'Florence Airport Peretola',
    boardingQuery: 'Peretola Aeroporto tram T2 stop arrivals departures',
    officialRouteMapUrl: 'https://www.gestramvia.it/wp-content/uploads/2025/01/GEST-CdS-2025.rev_.3.pdf',
    officialPlannerUrl: 'https://www.gestramvia.it/airport/?lang=en',
  }],
  'hong-kong': [{ label: 'Hong Kong International Airport', query: 'Hong Kong International Airport' }],
  interlaken: [{ label: 'Zurich Airport', query: 'Zurich Airport' }],
  istanbul: [
    { label: 'Istanbul Airport (IST)', query: 'Istanbul Airport' },
    { label: 'Sabiha Gökçen Airport (SAW)', query: 'Sabiha Gokcen International Airport' },
  ],
  'kuala-lumpur': [{ label: 'Kuala Lumpur International Airport (KLIA)', query: 'Kuala Lumpur International Airport' }],
  'kota-kinabalu': [{
    label: 'Kota Kinabalu International Airport (BKI)',
    query: 'Kota Kinabalu International Airport Terminal 1',
    boardingQuery: 'BAS.MY KKIA bus stop Kota Kinabalu International Airport',
    officialRouteMapUrl: 'https://jaguhbayu.com.my/BAS.MY-KotaKinabalu/routes',
    officialBoardingMapUrl: 'https://mahbseadrmprodsa.blob.core.windows.net/passenger-prod-cms/2024-06/KotaKinabalu-Airport-Guide-compressed.pdf',
  }],
  kyoto: [{ label: 'Kansai International Airport', query: 'Kansai International Airport' }],
  helsinki: [{
    label: 'Helsinki Airport (HEL)',
    query: 'Helsinki Airport',
    boardingQueries: [
      { mode: 'train station', query: 'Helsinki Airport railway station underground terminal arrivals departures' },
    ],
    officialRouteMapUrl: 'https://www.hsl.fi/en/travelling/route_and_station_maps',
    officialPlannerUrl: 'https://www.hsl.fi/en/travelling/visitors/airport-train',
  }],
  london: [
    {
      label: 'Heathrow Airport (LHR)',
      query: 'Heathrow Airport',
      boardingQueries: [
        { mode: 'train station', query: 'Heathrow Airport Elizabeth line Heathrow Express rail stations' },
        { mode: 'metro station', query: 'Heathrow Airport Piccadilly line Underground stations' },
      ],
      officialPlannerUrl: 'https://www.heathrow.com/transport-and-directions/by-rail-or-train',
    },
    {
      label: 'Gatwick Airport (LGW)',
      query: 'Gatwick Airport',
      boardingQueries: [
        { mode: 'train station', query: 'Gatwick Airport railway station South Terminal' },
        { mode: 'bus stop', query: 'Gatwick North Terminal free inter-terminal shuttle bus stop' },
      ],
      officialPlannerUrl: 'https://www.gatwickairport.com/transport-options/train.html',
    },
    {
      label: 'Stansted Airport (STN)',
      query: 'London Stansted Airport',
      boardingQueries: [
        { mode: 'train station', query: 'Stansted Airport Train Station below terminal' },
      ],
      officialPlannerUrl: 'https://www.stanstedairport.com/getting-to-and-from/stansted-airport-train-station/',
    },
    {
      label: 'London Luton Airport (LTN)',
      query: 'London Luton Airport',
      boardingQueries: [
        { mode: 'public transport stop', query: 'London Luton Airport Luton DART terminal station' },
      ],
      officialPlannerUrl: 'https://www.london-luton.co.uk/to-and-from-lla/trains/luton-dart',
    },
    {
      label: 'London City Airport (LCY)',
      query: 'London City Airport',
      boardingQueries: [
        { mode: 'light rail station', query: 'London City Airport DLR station terminal lift' },
      ],
      officialPlannerUrl: 'https://www.londoncityairport.com/en-IE/getting-to-and-from',
    },
    {
      label: 'London Southend Airport (SEN)',
      query: 'London Southend Airport',
      boardingQueries: [
        { mode: 'train station', query: 'Southend Airport railway station terminal' },
      ],
      officialPlannerUrl: 'https://londonsouthendairport.com/getting-to-and-from/trains/',
    },
  ],
  lucerne: [{ label: 'Zurich Airport', query: 'Zurich Airport' }],
  milan: [
    { label: 'Milan Malpensa Airport (MXP)', query: 'Milan Malpensa Airport' },
    { label: 'Milan Linate Airport (LIN)', query: 'Milan Linate Airport' },
  ],
  'new-york': [
    { label: 'John F. Kennedy International Airport (JFK)', query: 'John F. Kennedy International Airport' },
    { label: 'Newark Liberty International Airport (EWR)', query: 'Newark Liberty International Airport' },
  ],
  manchester: [{
    label: 'Manchester Airport',
    query: 'Manchester Airport',
    boardingQuery: 'Manchester Airport The Station train station bus station coach station',
    officialPlannerUrl: 'https://www.manchesterairport.co.uk/getting-to-and-from/',
  }],
  melbourne: [{
    label: 'Melbourne Tullamarine Airport (MEL)',
    query: 'Melbourne Airport MEL',
    boardingQueries: [
      { mode: 'bus stop', query: 'SkyBus City Express Melbourne Airport Terminal 1 kerbside stop' },
      { mode: 'bus stop', query: 'SkyBus City Express Melbourne Airport Terminal 3 kerbside stop' },
      { mode: 'bus stop', query: 'SkyBus City Express Melbourne Airport Terminal 4 baggage claim kerbside stop' },
    ],
    officialBoardingMapUrl: 'https://www.skybus.com.au/melbourne-airport/',
    officialPlannerUrl: 'https://www.melbourneairport.com.au/bus-services',
  }],
  osaka: [
    { label: 'Kansai International Airport (KIX)', query: 'Kansai International Airport' },
    { label: 'Osaka Itami Airport (ITM)', query: 'Osaka International Airport Itami' },
  ],
  paris: [
    { label: 'Charles de Gaulle Airport (CDG)', query: 'Paris Charles de Gaulle Airport' },
    { label: 'Paris-Orly Airport (ORY)', query: 'Paris-Orly Airport' },
  ],
  rome: [
    { label: 'Leonardo da Vinci–Fiumicino Airport (FCO)', query: 'Leonardo da Vinci-Fiumicino Airport' },
    { label: 'Ciampino–G. B. Pastine Airport (CIA)', query: 'Ciampino–G. B. Pastine Airport' },
  ],
  sapporo: [{ label: 'New Chitose Airport', query: 'New Chitose Airport' }],
  seoul: [
    { label: 'Incheon International Airport (ICN)', query: 'Incheon International Airport' },
    { label: 'Gimpo International Airport (GMP)', query: 'Gimpo International Airport' },
  ],
  shanghai: [
    {
      label: 'Shanghai Pudong International Airport (PVG)',
      query: 'Shanghai Pudong International Airport',
      boardingQueries: [
        { mode: 'metro station', query: 'Shanghai Pudong Airport Terminal 1 Metro Line 2 station' },
        { mode: 'metro station', query: 'Shanghai Pudong Airport Terminal 2 Metro Line 2 station' },
      ],
      officialBoardingMapUrl: 'https://www.shanghaiairport.com/ensh/gdjt/index.html',
    },
    {
      label: 'Shanghai Hongqiao International Airport (SHA)',
      query: 'Shanghai Hongqiao International Airport',
      boardingQueries: [
        { mode: 'metro station', query: 'Shanghai Hongqiao Airport Terminal 1 Metro Line 10 station' },
        { mode: 'metro station', query: 'Shanghai Hongqiao Airport Terminal 2 Metro Lines 2 and 10 station' },
      ],
      officialBoardingMapUrl: 'https://www.shanghaiairport.com/ensh/gdjt/index.html',
    },
  ],
  singapore: [{ label: 'Singapore Changi Airport', query: 'Singapore Changi Airport' }],
  taipei: [
    { label: 'Taiwan Taoyuan International Airport (TPE)', query: 'Taiwan Taoyuan International Airport' },
    { label: 'Taipei Songshan Airport (TSA)', query: 'Taipei Songshan Airport' },
  ],
  tokyo: [
    { label: 'Haneda Airport (HND)', query: 'Tokyo Haneda Airport' },
    { label: 'Narita International Airport (NRT)', query: 'Narita International Airport' },
  ],
  ulaanbaatar: [{
    label: 'Chinggis Khaan International Airport',
    query: 'Chinggis Khaan International Airport',
    boardingQuery: 'Chinggis Khaan International Airport terminal first floor west side public bus ticket kiosk',
    officialPlannerUrl: 'https://en.ulaanbaatar-airport.mn/public-transportation-service',
  }],
  tallinn: [{
    label: 'Tallinn Airport (TLL)',
    query: 'Tallinn Airport',
    boardingQueries: [
      { mode: 'public transport stop', query: 'Tallinn Airport Lennujaam tram stop public transport centre north city side terminal' },
    ],
    officialBoardingMapUrl: 'https://airport.ee/en/airport-map/',
    officialPlannerUrl: 'https://transport.tallinn.ee/?l=en&transport_id=search',
  }],
  turku: [
    {
      label: 'Turku Airport',
      query: 'Turku Airport',
      boardingQuery: 'Turku Airport Föli bus stop',
      officialRouteMapUrl: 'https://eu.remix.com/project/0a6caf95?latlng=60.45255,22.23585,11.038&sp_id=42c715b5-39b2-410e-98ea-95298c6e6fa0',
      officialPlannerUrl: 'https://reittiopas.foli.fi/',
    },
  ],
  okinawa: [{
    label: 'Naha Airport (OKA)',
    query: 'Naha Airport',
    boardingQueries: [
      { mode: 'monorail station', query: 'Naha Airport Station Yui Rail monorail terminal 2F connecting passage' },
    ],
    officialRouteMapUrl: 'https://yui-rail.co.jp/en/routemap/',
    officialBoardingMapUrl: 'https://www.naha-airport.co.jp/common/uploads/f9a0d7c82f6e46339f875bc54a0ddf81.pdf',
    officialPlannerUrl: 'https://www.yui-rail.co.jp/en/',
  }],
  zurich: [{ label: 'Zurich Airport', query: 'Zurich Airport' }],
};

export function airportOrigins(city: City, airportTipEn = ''): AirportOrigin[] {
  const configured = AIRPORT_ORIGINS[city.id];
  if (configured) return configured;

  const namedAirports = [...new Set(
    [...airportTipEn.matchAll(/([A-Z][A-Za-zÀ-ÿ'’-]*(?: [A-Z][A-Za-zÀ-ÿ'’-]*){0,5} Airport(?: \([A-Z]{3}\))?)/g)]
      .map((match) => match[1]!.trim().replace(/^(?:From|At|Via|The)\s+/i, ''))
      .filter((name) => !/^(?:City|SEPTA|RTA|FEX|Blue Line|Calgary Transit)\b/i.test(name)),
  )];
  if (namedAirports.length > 0) return namedAirports.map((name) => ({ label: name, query: name }));
  return [{ label: `${city.nameEn} Airport`, query: `${city.nameEn} Airport` }];
}

export function airportDirectionsUrl(origin: string, destination: string, lang: 'ko' | 'en' | 'ja' | 'zh-TW'): string {
  const params = new URLSearchParams({ api: '1', origin, destination, travelmode: 'transit', hl: lang });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function airportBoardingMapUrl(query: string, lang: 'ko' | 'en' | 'ja' | 'zh-TW'): string {
  const params = new URLSearchParams({ api: '1', query, hl: lang });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/** Selects map searches from the actual airport-transfer text, without guessing a stop or platform number. */
export function airportBoardingQueries(origin: AirportOrigin, tipKo: string): Array<{ mode: AirportTransitMode; query: string }> {
  if (origin.boardingQueries?.length) return origin.boardingQueries;
  if (origin.boardingQuery) {
    const mode: AirportTransitMode = /bus|버스/i.test(origin.boardingQuery) ? 'bus stop' : 'public transport stop';
    return [{ mode, query: origin.boardingQuery }];
  }
  const modes: AirportTransitMode[] = [];
  if (/버스|공항버스/.test(tipKo)) modes.push('bus stop');
  if (/열차|기차|철도|공항철도/.test(tipKo)) modes.push('train station');
  if (/지하철|메트로/.test(tipKo)) modes.push('metro station');
  if (modes.length === 0) modes.push('public transport stop');
  return [...new Set(modes)].map((mode) => ({ mode, query: `${origin.query} ${mode}` }));
}

export function airportPlannerUrl(url: string, lang: 'ko' | 'en' | 'ja' | 'zh-TW'): string {
  const plannerUrl = new URL(url);
  plannerUrl.searchParams.set('locale', lang);
  return plannerUrl.href;
}
