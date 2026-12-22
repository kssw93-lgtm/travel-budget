type Lang = 'ko' | 'en' | 'ja' | 'zh-TW';

type CitySeoCopy = { title: string; description: string };

/** Search Console 우선 페이지용으로, 실제 페이지에서 제공하는 비용 정보를 짧게 설명한다. */
export const CITY_SEO_COPY: Record<string, Partial<Record<Lang, CitySeoCopy>>> = {
  'kota-kinabalu': {
    ko: {
      // 검색 결과에서 바로 금액이 보이도록 1일·일정 총액을 앞에 둔다(숙박·항공 제외 기준을 함께 적는다).
      // 금액은 data/rates·가격 표본으로 계산한 값이므로, 표본이 크게 바뀌면 tests/build/guide-seo-copy.test.ts 가 알린다.
      title: '{city} 물가 | 숙박·항공 빼고 3박 4일 약 23만원',
      description:
        '{city} 물가를 공식 메뉴·요금표로 계산했습니다. 1인 1일 식비·교통 5만8천~6만원, 3박 4일 약 23만~24만원(숙박·항공 제외). 툰쿠 압둘 라만 해양공원 8,000원, 키나발루 공원 16,000원 등 입장료와 환전·팁·공항 이동 방법까지 정리했습니다.',
    },
    en: {
      title: '{city} Travel Costs | Food, Transport & Attractions',
      description: 'Check meal, coffee, local transport and attraction prices in {city}, estimate a daily budget, and find airport access, island jetties and Sabah bus terminals by destination.',
    },
    ja: {
      title: '{city}の物価・旅行費用｜食事・交通・観光料金',
      description: '{city}の食事・コーヒー・市内交通・観光施設の料金例と1日の現地予算を確認。空港アクセス、島行きの桟橋、サバ州内の行き先別バスターミナルも案内します。',
    },
  },
  florence: {
    ko: {
      title: '{city} 물가·여행 경비 | 식비와 관광 입장료',
      description: '{city} 여행 경비를 짤 때 필요한 식사·커피·교통·관광지 가격 사례와 1일 현지 경비를 확인하세요.',
    },
    en: {
      title: '{city} Travel Costs | Meals, Transit & Sight Tickets',
      description: 'Plan a {city} budget with local meal, coffee, transit and attraction price examples, plus a daily on-the-ground estimate.',
    },
    ja: {
      title: '{city}の物価・旅行費用｜食事・交通・観光料金',
      description: '{city}旅行の計画に役立つ食事・コーヒー・交通・観光施設の料金例と、1日の現地予算を確認できます。',
    },
  },
  manchester: {
    ko: {
      title: '{city} 물가·여행 경비 | 놀거리와 관광 비용',
      description: '{city} 식비·교통비·관광지 가격 사례와 여행 경비를 확인하세요. 축구 경기장과 박물관 등 가볼 곳을 일정에 맞춰 살펴볼 수 있습니다.',
    },
    en: {
      title: '{city} Travel Budget & Costs | Attractions & Itinerary',
      description: 'Plan a {city} trip with local meal and transport prices, museum and football attractions, airport routes, and 24–72-hour itinerary ideas. Estimate local spending for your dates and group.',
    },
    ja: {
      title: '{city}の物価・旅行費用｜観光スポットと予算',
      description: '{city}の食事・交通・観光施設の料金例や見どころを確認し、旅行日程に合わせた1日の現地予算を試算できます。',
    },
  },
  edinburgh: {
    ko: {
      title: '{city} 여행 경비·물가 | 축제 시기와 관광 비용',
      description: '{city}의 식사·교통·관광지 가격과 여행 경비를 확인하세요. 축제 기간과 계절별 여행 정보를 보고 일정을 계획할 수 있습니다.',
    },
    en: {
      title: '{city} Travel Costs | Festival Seasons & Attractions',
      description: 'Plan your {city} trip with local meal, transit and attraction prices, a daily budget estimate, and seasonal festival guidance.',
    },
    ja: {
      title: '{city}旅行の費用・物価｜祭りの時期と観光料金',
      description: '{city}の食事・交通・観光施設の料金例と1日の現地予算を確認。祭りの時期や季節情報を見ながら旅行を計画できます。',
    },
  },
  london: {
    ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 78만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 15.7~16.7만원, 4박 5일 약 78~83만원(숙박·항공 제외). 대표 식사 3.2만원, 대중교통 1회 3,000원, 런던탑 성인권 6.5만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' },
    en: {
      title: 'London Travel Budget & Costs | Food, Transport, Attractions',
      description: 'Estimate London food, local transport and attraction costs for your dates. Check local price examples, airport routes to popular stay areas, and add flights or lodging separately.',
    },
  },
  ulaanbaatar: {
    ko: {
      // '몽골 여행 비용' 검색어를 제목 앞에 그대로 두고, 일정 총액을 바로 보여 준다.
      title: '몽골 여행 비용 | {city} 5박 6일 약 33만원·겨울 여행 팁',
      description:
        '{city} 여행 비용을 공식 메뉴·시내버스 요금표로 계산했습니다. 1인 1일 식비·교통 5만4천~5만8천원, 5박 6일 약 33만~35만원(숙박·항공·투어 제외). 시내버스 370원, 칭기즈칸 박물관 11,000원, 겨울 복장과 나담 축제 시기까지 함께 확인하세요.',
    },
    en: {
      title: '{city} Travel Costs | Daily Budget & Winter Tips',
      description: 'Estimate local food, transport and attraction costs in {city} for your trip length, then review practical winter travel guidance.',
    },
    ja: {
      title: '{city}旅行の費用｜1日の予算と冬の旅行情報',
      description: '{city}の食事・交通・観光費用の例を確認し、日数や人数に合わせて現地予算を試算。冬の旅行情報も見られます。',
    },
  },
  gangneung: {
    ko: {
      title: '{city} 여행 경비 계산 | 식사·교통·관광 입장료',
      description: '{city} 여행의 식사·커피·교통·관광지 입장료를 확인하고, 일정과 인원에 맞는 현지 경비를 계산해 보세요.',
    },
  },
  saipan: {
    en: {
      title: '{city} Travel Costs | Daily Budget Calculator',
      description: 'See meal, transit and attraction prices in {city}, then estimate local costs for your dates and travel style. Add flights and lodging if you want them included.',
    },
  },
  boston: {
    ja: {
      title: '{city}旅行費用｜食事・交通・観光の予算',
      description: '{city}旅行で使う食事・交通・観光施設の料金例を確認。日程や人数に合わせて、現地で必要な費用の目安を試算できます。',
    },
  },
  tongyeong: {
    ko: {
      title: '{city} 여행 경비 계산 | 식사·교통·관광 입장료',
      description: '{city} 여행에서 자주 드는 식사·커피·교통·관광지 입장료를 살펴보고 일정에 맞는 현지 경비를 계산해 보세요.',
    },
  },
  'san-antonio': {
    en: {
      title: '{city} Travel Costs | Daily Budget Calculator',
      description: 'Explore meal, transit and attraction prices in {city}, then estimate local costs for your dates and travel style.',
    },
  },
  gyeongju: {
    ko: {
      title: '{city} 여행 경비 계산 | 식사·교통·관광 입장료',
      description: '{city} 여행의 식사·커피·교통·관광지 입장료 예시를 보고 일정과 인원에 맞는 현지 경비를 계산해 보세요.',
    },
  },
  // 핵심 도시 30곳: 표본 계산 금액을 제목·설명 앞에 둔다(2026-12-22, tests/build/guide-seo-copy.test.ts 검증)
  'seoul': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 19.2만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 4.8~7.4만원, 3박 4일 약 19.2~30만원(숙박 제외). 대표 식사 0.8만원, 대중교통 1회 1,500원, N서울타워 전망대 입장권 2.9만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'busan': { ko: { title: '{city} 여행 경비·물가 | 2박 3일 약 18.7만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 6.2~7.5만원, 2박 3일 약 18.7~22만원(숙박 제외). 대표 식사 1.1만원, 대중교통 1회 1,700원, 태종대 다누비열차 순환권 0.4만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'jeju': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 28만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 7~8.4만원, 3박 4일 약 28~33만원(숙박 제외). 대표 식사 1.4만원, 대중교통 1회 1,200원, 제주민속촌 입장권 1.5만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'tokyo': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 23만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 4.6~5.8만원, 4박 5일 약 23~29만원(숙박·항공 제외). 대표 식사 0.8만원, 대중교통 1회 1,700원, 도쿄 스카이트리 콤보권 2.5만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'osaka': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 22만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 5.5~7.5만원, 3박 4일 약 22~30만원(숙박·항공 제외). 대표 식사 1만원, 대중교통 1회 1,700원, 우메다 스카이빌딩 전망대 1.6만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'kyoto': { ko: { title: '{city} 여행 경비·물가 | 2박 3일 약 19.3만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 6.4~8.3만원, 2박 3일 약 19.3~25만원(숙박·항공 제외). 대표 식사 1.2만원, 대중교통 1회 1,800원, 교토 철도박물관 입장료 1.2만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'fukuoka': { ko: { title: '{city} 여행 경비·물가 | 2박 3일 약 13.8만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 4.6~8.2만원, 2박 3일 약 13.8~25만원(숙박·항공 제외). 대표 식사 0.8만원, 대중교통 1회 1,600원, 후쿠오카 타워 전망 요금 0.8만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'sapporo': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 26만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 6.4~6.6만원, 3박 4일 약 26만원(숙박·항공 제외). 대표 식사 1.2만원, 대중교통 1회 1,900원, 시로이 코이비토 파크 유료 구역 입장권 1만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'okinawa': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 24만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 4.9~5.6만원, 4박 5일 약 24~28만원(숙박·항공 제외). 대표 식사 0.8만원, 대중교통 1회 2,300원, 오키나와 추라우미 수족관 입장권 1.8만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'bangkok': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 19.8만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 4~5만원, 4박 5일 약 19.8~25만원(숙박·항공 제외). 대표 식사 0.8만원, 대중교통 1회 1,200원, 왕궁 외국인 입장권 2만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'chiang-mai': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 15.6만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 3.9~4.8만원, 3박 4일 약 15.6~19.1만원(숙박·항공 제외). 대표 식사 0.7만원, 대중교통 1회 1,200원, 치앙마이 나이트 사파리 사파리 트램 4.7만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'phuket': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 42만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 8.4~8.5만원, 4박 5일 약 42~43만원(숙박·항공 제외). 대표 식사 1.5만원, 대중교통 1회 3,900원, 푸껫 판타씨 쇼 입장권 7만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'da-nang': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 15.9만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 4~5만원, 3박 4일 약 15.9~20만원(숙박·항공 제외). 대표 식사 0.8만원, 대중교통 1회 800원, 선월드 바나힐 입장권 5.1만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'nha-trang': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 23만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 5.6~6.2만원, 3박 4일 약 23~25만원(숙박·항공 제외). 대표 식사 1.1만원, 대중교통 1회 600원, 나트랑 시티투어 버스 1바퀴권 0.5만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'ho-chi-minh-city': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 9.8만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 2.4~4.5만원, 3박 4일 약 9.8~17.8만원(숙박·항공 제외). 대표 식사 0.5만원, 대중교통 1회 400원, 사이공 동식물원 입장권 0.3만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'cebu': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 17.4만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 3.5~4.4만원, 4박 5일 약 17.4~22만원(숙박·항공 제외). 대표 식사 0.7만원, 대중교통 1회 500원, 무세오 수그보 일반 입장료 0.1만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'singapore': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 15.4만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 3.9~4.3만원, 3박 4일 약 15.4~17.3만원(숙박·항공 제외). 대표 식사 0.7만원, 대중교통 1회 2,500원, 플라워돔+클라우드 포레스트 4.7만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'taipei': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 22만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 5.4~5.8만원, 3박 4일 약 22~23만원(숙박·항공 제외). 대표 식사 1만원, 대중교통 1회 600원, 타이베이 101 일반권 2.4만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'hong-kong': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 58만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 14.6~15.7만원, 3박 4일 약 58~63만원(숙박·항공 제외). 대표 식사 3.1만원, 대중교통 1회 900원, 옹핑 360 케이블카 스탠다드 왕복 5만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'bali': { ko: { title: '{city} 여행 경비·물가 | 5박 6일 약 42만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 7~9.4만원, 5박 6일 약 42~56만원(숙박·항공 제외). 대표 식사 1.4만원, 대중교통 1회 300원, 워터봄 발리 1일권 4.6만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'kuala-lumpur': { ko: { title: '{city} 여행 경비·물가 | 2박 3일 약 14.4만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 4.8~5.1만원, 2박 3일 약 14.4~15.4만원(숙박·항공 제외). 대표 식사 0.9만원, 대중교통 1회 500원, 선웨이 라군 1일 입장권 6.4만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'guam': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 63만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 12.7~14.4만원, 4박 5일 약 63~72만원(숙박·항공 제외). 대표 식사 2.5만원, 대중교통 1회 5,700원, 투러버스포인트 입장 0.4만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'honolulu': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 72만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 14.4~20만원, 4박 5일 약 72~101만원(숙박·항공 제외). 대표 식사 2.2만원, 대중교통 1회 4,300원, 이올라니 궁전 셀프 오디오 투어 3.7만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'los-angeles': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 67만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 13.4~13.8만원, 4박 5일 약 67~69만원(숙박·항공 제외). 대표 식사 2만원, 대중교통 1회 2,300원, 로스앤젤레스 자연사박물관 일반 입장료 2.4만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'new-york': { ko: { title: '{city} 여행 경비·물가 | 5박 6일 약 119만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 19.9~24만원, 5박 6일 약 119~141만원(숙박·항공 제외). 대표 식사 2.9만원, 대중교통 1회 6,500원, 서밋 원 밴더빌트 일반 입장권 5.9만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'sydney': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 48만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 9.6~10.9만원, 4박 5일 약 48~55만원(숙박·항공 제외). 대표 식사 1.9만원, 대중교통 1회 2,900원, 씨라이프 시드니 아쿠아리움 당일권 4.9만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'paris': { ko: { title: '{city} 여행 경비·물가 | 4박 5일 약 58만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 11.7~13.6만원, 4박 5일 약 58~68만원(숙박·항공 제외). 대표 식사 2.3만원, 대중교통 1회 2,900원, 에펠탑 2층 계단 2.1만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'rome': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 36만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 9~10.4만원, 3박 4일 약 36~41만원(숙박·항공 제외). 대표 식사 1.9만원, 대중교통 1회 2,100원, 판테온 외국인 일반 입장권 1만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
  'barcelona': { ko: { title: '{city} 여행 경비·물가 | 3박 4일 약 43만원', description: '{city} 여행 경비를 공식 메뉴·요금표 표본으로 계산했습니다. 1인 1일 식비·교통·관광 10.8~17만원, 3박 4일 약 43~68만원(숙박·항공 제외). 대표 식사 2만원, 대중교통 1회 4,100원, 바르셀로나 수족관 일반 1일 입장권 4.3만원 등 가격 사례와 일정·인원별 계산을 확인하세요.' } },
};

export function citySeoCopy(cityId: string, lang: Lang): CitySeoCopy | undefined {
  return CITY_SEO_COPY[cityId]?.[lang];
}
