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
};

export function citySeoCopy(cityId: string, lang: Lang): CitySeoCopy | undefined {
  return CITY_SEO_COPY[cityId]?.[lang];
}
