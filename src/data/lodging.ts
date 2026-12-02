import type { Range, TravelStyle } from '../core/types';

interface LodgingReference {
  currency: string;
  single: Range;
  double?: Range;
  sources: { name: string; url: string }[];
}

/** Public nightly tariffs, recorded in local currency. A rate without double occupancy is per bed. */
export const lodgingReferences: Record<string, Partial<Record<TravelStyle, LodgingReference>>> = {
  tokyo: {
    budget: {
      currency: 'JPY',
      single: { min: 3000, max: 4620 },
      sources: [
        { name: 'Edo Tokyo Hostel', url: 'https://edo-tokyo-hostel.com/price-en.html' },
        { name: 'Hostelling International Japan', url: 'https://jyh.jp/m/e/info.php?jyhno=2618' },
      ],
    },
    standard: {
      currency: 'JPY',
      single: { min: 14400, max: 16900 },
      double: { min: 37400, max: 42400 },
      sources: [
        { name: 'KKR Hotel Tokyo · Regular Single', url: 'https://tokyo.kkr.or.jp/stay/rgsingle.html' },
        { name: 'KKR Hotel Tokyo · Regular Twin', url: 'https://tokyo.kkr.or.jp/stay/rgtwin.html' },
      ],
    },
    comfort: {
      currency: 'JPY',
      single: { min: 72800, max: 97000 },
      double: { min: 73000, max: 97200 },
      sources: [
        { name: 'Dai-ichi Hotel Tokyo', url: 'https://www.hankyu-hotel.com/hotel/dh/dhtokyo/-/media/hotel/dh/dhtokyo/topics/pdf/20250310_room_rate.pdf' },
      ],
    },
  },
};

export function nightlyLodging(reference: LodgingReference, guests: number): Range {
  const { single, double } = reference;
  if (!double) return { min: guests * single.min, max: guests * single.max };
  const pairs = Math.floor(guests / 2);
  const singles = guests % 2;
  return { min: pairs * double.min + singles * single.min, max: pairs * double.max + singles * single.max };
}
