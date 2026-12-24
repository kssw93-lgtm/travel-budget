/**
 * 칼럼 숙소 큐레이션(2026-12-23 창업자 지시로 시작).
 * 특정 숙소의 평점·가격·리뷰를 복사해 오지 않는다. 도시마다 예산 등급별
 * 동네와 고르는 기준을 제시하고, 실제 리뷰·총액은 Trip.com 제휴 링크
 * (partner-links.ts에 발급된 도시별 링크)에서 확인하게 한다.
 * 자체 점수는 숙박 후기가 아니라 아래 산식으로 매기는 '예산 적합도'다.
 */
export interface HotelCurationCity {
  cityId: string;
  cityKo: string;
  tiers: Array<{ tier: '가성비' | '중간' | '편안'; area: string; why: string; watch: string }>;
}

export const HOTEL_CURATION_CHECKED = '2026-12-23';

/** 예산 적합도 100점 산식. 독자가 Trip.com 목록에서 직접 대입할 수 있게 공개한다. */
export const BUDGET_FIT_RUBRIC = [
  { item: '총액', points: 40, how: '세금·의무 수수료 포함 총액이 계산기 숙박 예산 안에 드는가' },
  { item: '위치', points: 25, how: '주요 역·관광 동선까지 도보·대중교통으로 무리 없는가' },
  { item: '리뷰', points: 20, how: '평점만이 아니라 리뷰 수와 최근 리뷰의 반복 지적(소음·청결·수압)이 없는가' },
  { item: '취소·결제', points: 15, how: '무료 취소 마감, 현지 결제·보증금 조건이 일정과 맞는가' },
] as const;

/** AdSense 승인 전까지 칼럼당 제휴 링크를 2개로 줄여 앞 2개 도시만 노출한다(2026-12-24).
 * 승인 후 이 값을 HOTEL_CURATION.length로 되돌리면 5개 도시 전부 복원된다. 데이터는 지우지 않았다. */
export const HOTEL_CURATION_VISIBLE = 2;

export const HOTEL_CURATION: HotelCurationCity[] = [
  {
    cityId: 'tokyo', cityKo: '도쿄',
    tiers: [
      { tier: '가성비', area: '아사쿠사·우에노', why: '공항 접근과 관광 동선이 겹치고 숙소 선택지가 넓다', watch: '신주쿠·시부야 밤 일정이 많으면 막차 시간을 확인' },
      { tier: '중간', area: '이케부쿠로·신바시', why: '여러 노선이 지나 이동이 편하고 업무·관광 겸용으로 무난하다', watch: '역에서 숙소까지 도보 거리와 언덕·계단을 확인' },
      { tier: '편안', area: '긴자·도쿄역 주변', why: '공항·신칸센 이동이 짧고 조용한 숙소가 많다', watch: '주말·행사 기간 총액이 크게 오를 수 있다' },
    ],
  },
  {
    cityId: 'bangkok', cityKo: '방콕',
    tiers: [
      { tier: '가성비', area: '카오산·방람푸', why: '구시가지 관광과 저렴한 식사가 가깝다', watch: 'BTS·MRT 역이 멀어 택시·보트 이동비를 함께 계산' },
      { tier: '중간', area: '아속·프롬퐁', why: 'BTS·MRT 환승과 쇼핑·식사가 한 동선에 있다', watch: '대로변 소음과 수영장·조식 포함 여부를 확인' },
      { tier: '편안', area: '사톤·차오프라야 강변', why: '강 전망과 호텔 시설을 함께 쓰기 좋다', watch: '리조트피·보증금과 강 건너 이동 시간을 확인' },
    ],
  },
  {
    cityId: 'paris', cityKo: '파리',
    tiers: [
      { tier: '가성비', area: '바스티유·11구', why: '현지 식당·시장이 많고 중심부보다 총액이 낮아지기 쉽다', watch: '엘리베이터 유무와 객실 크기를 리뷰에서 확인' },
      { tier: '중간', area: '생제르맹·라탱지구', why: '도보 관광 동선이 짧아 교통비를 줄이기 좋다', watch: '관광세와 조식 별도 요금을 총액에 더해 비교' },
      { tier: '편안', area: '오페라·1구', why: '공항·기차역 이동과 주요 명소 접근이 편하다', watch: '행사 기간 가격 변동과 취소 마감을 확인' },
    ],
  },
  {
    cityId: 'london', cityKo: '런던',
    tiers: [
      { tier: '가성비', area: '해머스미스·얼스코트', why: '지하철 노선이 겹치고 중심부보다 숙소 총액이 낮아지기 쉽다', watch: '히스로·개트윅 중 어느 공항인지에 따라 동선이 달라진다' },
      { tier: '중간', area: '킹스크로스·블룸즈버리', why: '기차·지하철 환승이 편하고 박물관 동선과 가깝다', watch: '역 주변 소음과 객실 크기 리뷰를 확인' },
      { tier: '편안', area: '메이페어·웨스트민스터', why: '주요 명소를 걸어 다니기 좋고 이동 시간이 짧다', watch: '총액이 예산을 넘기 쉬워 취소 조건을 함께 비교' },
    ],
  },
  {
    cityId: 'kota-kinabalu', cityKo: '코타키나발루',
    tiers: [
      { tier: '가성비', area: '시내 중심·가야스트리트', why: '식당·시장·선착장 이동이 짧아 택시비를 줄이기 좋다', watch: '섬 투어 픽업 가능 여부와 체크인 시간을 확인' },
      { tier: '중간', area: '탄중아루 인근', why: '해변 일몰과 시내 이동을 함께 잡기 좋다', watch: '시내까지 그랩 요금과 우기 이동 시간을 계산' },
      { tier: '편안', area: '수트라하버·리조트 권역', why: '수영장·해변 시설을 숙소에서 해결하기 좋다', watch: '리조트피·보증금·조식 포함 총액을 확인' },
    ],
  },
];
