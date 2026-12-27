/**
 * 색인할 핵심 도시 목록.
 *
 * 2026-12-14 AdSense 재심사에서 "가치가 별로 없는 콘텐츠"로 반려된 뒤, 189개 도시 × 3개 언어
 * 조합 페이지가 대량 템플릿 반복으로 읽히지 않도록 검색 수요가 높고 가격 표본이 충실한 32곳만
 * 색인 대상으로 남긴다. 나머지 도시는 계산기·내부 링크·가격 자료를 그대로 두되
 * 정적·동적 메타를 `noindex, follow` 로 내보내고 sitemap.xml·rss.xml·llms.txt 에서 뺀다.
 *
 * 순서·구성 기준: 한국 출발 수요가 큰 순(일본·동남아·한국 근교·미주·유럽 대표 도시)과
 * 도시별 자체 식사 표본 수(2026-12-13 기준 9건 이상)를 함께 봤다.
 */
export const INDEXED_CITY_IDS = [
  // 한국
  'seoul',
  'busan',
  'jeju',
  // 일본
  'tokyo',
  'osaka',
  'kyoto',
  'fukuoka',
  'sapporo',
  'okinawa',
  // 태국
  'bangkok',
  'chiang-mai',
  'phuket',
  // 베트남
  'da-nang',
  'nha-trang',
  'ho-chi-minh-city',
  // 필리핀
  'cebu',
  // 싱가포르·대만·홍콩·인도네시아·말레이시아
  'singapore',
  'taipei',
  'hong-kong',
  'bali',
  'kuala-lumpur',
  'kota-kinabalu',
  // 몽골 (네이버 노출 상위, 금액형 제목·설명 보유)
  'ulaanbaatar',
  // 미주·오세아니아
  'guam',
  'honolulu',
  'los-angeles',
  'new-york',
  'sydney',
  // 유럽
  'paris',
  'london',
  'rome',
  'barcelona',
] as const;

const INDEXED = new Set<string>(INDEXED_CITY_IDS);

/** 색인 대상 도시인지. false 면 noindex, follow + 사이트맵 제외 */
export const isIndexedCity = (cityId: string): boolean => INDEXED.has(cityId);

export const INDEXED_CITY_COUNT = INDEXED_CITY_IDS.length;
