type Lang = 'ko' | 'en' | 'ja' | 'zh-TW';

/**
 * /guide/currency (환전·해외결제 가이드) 본문.
 * 화면(React)과 정적 HTML(scripts/guide-pages.ts) 이 같은 문구를 쓴다.
 * 수수료 수치는 2026-12 확인 기준의 업계 일반 범위이고, 카드사·은행별로 다르므로 항상 공식 안내를 확인하라고 안내한다.
 */
export interface CurrencyGuideSection {
  h: string;
  body: string[];
  list?: string[];
}

export interface CurrencyGuideText {
  title: string;
  navLabel: string;
  description: string;
  lead: string;
  rateLead: string;
  sections: CurrencyGuideSection[];
  tableTitle: string;
  tableNote: string;
  faqTitle: string;
  faq: Array<[string, string]>;
  closing: string;
  cta: string;
}

export const CURRENCY_GUIDE: Record<Lang, CurrencyGuideText> = {
  ko: {
    title: '환전·해외결제 가이드',
    navLabel: '환전·해외결제 가이드',
    description:
      '은행·공항 환전소·카드·해외 ATM의 수수료를 비교하고, 100달러·1만 엔이 지금 몇 원인지 확인하세요. 여행 환전 순서와 해외 결제 팁을 정리했습니다.',
    lead:
      '같은 100달러를 바꿔도 방법에 따라 3~5%가량 차이가 납니다. 수수료가 어디서 붙는지 알고 순서만 바꿔도 여행 경비를 아낄 수 있습니다.',
    rateLead:
      '아래 금액은 이 사이트가 쓰는 환율표로 계산한 참고값입니다. 실제 환전소·카드사는 각자의 매매기준율과 수수료를 적용하므로 금액이 다를 수 있습니다.',
    sections: [
      {
        h: '1. 환전 수수료는 어떻게 붙나',
        body: [
          '은행이 고시하는 매매기준율과 내가 실제로 사는 환율(현찰 살 때 환율)의 차이를 환전수수료, 또는 스프레드라고 합니다.',
          '예를 들어 매매기준율이 1,300원이고 달러 현찰 스프레드가 1.75%라면, 달러를 살 때는 1,322.75원을 냅니다. 1,000달러를 바꾸면 수수료만 약 2만 3천 원입니다.',
          '스프레드는 통화마다 다릅니다. 시중은행 기준으로 미국 달러·일본 엔은 1.75%가 흔하고, 유로는 1.5~2.0%, 중국 위안은 5% 안팎으로 높은 편입니다.',
          '여기에 환율 우대율이 붙습니다. 우대율 90%면 스프레드의 90%를 깎아 주므로 실제 부담은 0.175%로 줄어듭니다. 같은 날 같은 은행에서도 창구·인터넷·앱의 우대율이 다릅니다.',
        ],
      },
      {
        h: '2. 어디서 바꾸면 싼가',
        body: ['같은 돈이라도 채널에 따라 실질 수수료가 몇 배 차이 납니다. 비싼 순서부터 보면 이렇습니다.'],
        list: [
          '공항 환전소: 은행 공항지점은 일반 지점보다 스프레드가 높은 경우가 많습니다(달러 4%대 공시 사례). 급할 때만 소액.',
          '은행 창구: 우대율이 0~30%라 스프레드를 거의 다 냅니다.',
          '은행 인터넷·앱 환전: 기본 30~90% 우대. 출국 전에 미리 신청하고 공항에서 수령하면 창구보다 훨씬 쌉니다.',
          '인터넷 전문은행·환전 수수료 무료 상품: 달러·엔 등 주요 통화를 수수료 없이 바꾸는 상품이 늘었습니다.',
          '사설 환전소(시내): 달러·엔처럼 많이 거래되는 통화는 0.5~1% 수준으로 싼 편이지만, 취급 통화와 영업시간을 확인해야 합니다.',
          '해외 현지 ATM·환전소: 현지 수수료와 적용 환율이 겹쳐 가장 불리한 경우가 많습니다. 도착 직후 최소 금액만.',
        ],
      },
      {
        h: '3. 카드와 현금, 어떻게 나눌까',
        body: [
          '일반 신용·체크카드로 해외 가맹점에서 결제하면 국제브랜드 수수료 1.0~1.14%와 해외이용(서비스) 수수료 0.2~0.25%가 붙어 합계 1.2~1.34% 정도입니다.',
          '최근 여행용 체크카드(외화 충전형)는 이 두 수수료를 면제합니다. 미리 원화를 외화로 충전해 두고 현지 통화로 결제하는 방식이라, 환전 수수료와 카드 수수료를 함께 줄일 수 있습니다.',
          '반대로 현금이 꼭 필요한 곳도 있습니다. 소규모 식당·시장·노점, 팁, 시내버스나 택시 일부, 성수기의 오래된 결제기 등입니다. 하루치 식비와 교통비 정도는 현금으로 두는 편이 안전합니다.',
          '결제할 때 원화로 청구할지(원화 결제, DCC) 물으면 반드시 현지 통화를 고르세요. 원화 결제는 환전 수수료가 한 번 더 붙어 3~5% 비싸지는 경우가 많습니다. 카드사 앱에서 해외 원화결제 차단을 미리 켜 두면 실수도 막을 수 있습니다.',
        ],
      },
      {
        h: '4. 해외 ATM에서 현금 찾기',
        body: [
          '일반 체크카드로 해외 ATM에서 인출하면 이용금액의 1%와 건당 3달러 안팎의 수수료가 붙습니다. 100달러를 한 번에 뽑으면 수수료만 4달러가 넘습니다.',
          '여행용 체크카드는 이 수수료를 월 5~10회까지 면제해 주는 경우가 많습니다. 한도를 확인하고, 수수료가 붙는 횟수를 넘기지 않도록 한 번에 필요한 만큼 인출하는 편이 낫습니다.',
          'ATM을 운영하는 현지 은행이 따로 받는 수수료(서차지)는 카드사가 면제해 주지 않습니다. 인출 전 화면에 표시되는 수수료를 확인하세요.',
          '출국 전에 카드 IC칩 비밀번호(PIN)를 등록해 두어야 하는 경우가 있고, 해외 결제·인출 한도도 함께 확인하는 것이 좋습니다.',
        ],
      },
      {
        h: '5. 통화별로 다른 점',
        body: ['같은 금액이라도 통화마다 현금 비중과 수수료 구조가 다릅니다.'],
        list: [
          '미국 달러: 가장 스프레드가 낮고(1.75%) 현금·카드 어디서나 통합니다. 소액권($1·$5)을 섞어 두면 팁 주기에 편합니다.',
          '일본 엔: 카드 사용처가 늘었지만 소규모 식당·신사·시장은 아직 현금입니다. 엔화는 1,000엔 단위 지폐 위주로 바꾸면 동전이 줄어듭니다.',
          '유로: 유로화 사용 국가끼리는 환전이 필요 없지만, 유로가 아닌 나라(체코·헝가리·폴란드 등)에서는 현지 통화로 계산해야 환전 손실이 없습니다.',
          '태국 바트·베트남 동: 카드 가맹점이 늘었지만 시장·노점은 현금입니다. 베트남 동은 0이 많아 10만 동·50만 동 단위를 구분해 받으세요.',
          '대만 달러·홍콩 달러: 도시 안에서 환전소가 많고 달러도 잘 통합니다. 다만 잔돈은 현지 통화로 받는 편이 좋습니다.',
        ],
      },
      {
        h: '6. 여행 경비 계산과 함께 쓰기',
        body: [
          '이 사이트의 도시 가이드와 계산기는 현지 통화 기준 식비·교통·관광비를 계산하고, 고른 표시 통화로 환산해 보여 줍니다. 그 금액이 "현지에서 쓸 돈"의 기준입니다.',
          '거기서 현금 비중을 정해 보세요. 식비·교통·팁처럼 현금이 필요한 항목은 하루치씩, 나머지는 카드로 결제하면 환전 금액을 줄이고 남는 현금을 다시 바꾸는 손실도 피할 수 있습니다.',
          '환율은 매일 바뀌므로 출국 1~2주 전부터 이 사이트의 환율 기준일과 금액을 확인하고, 환전은 출국 3~5일 전에 앱으로 신청하는 일정이 무난합니다.',
        ],
      },
    ],
    tableTitle: '지금 환율로 계산한 주요 금액',
    tableNote: '표시된 환율 기준일의 값으로 계산한 참고 금액입니다. 실제 환전·결제 금액은 수수료와 적용 환율에 따라 다릅니다.',
    faqTitle: '자주 묻는 질문',
    faq: [
      ['환전은 공항에서 해도 되나요?', '급할 때는 가능하지만 공항 은행지점은 스프레드가 높게 고시되는 경우가 많아 같은 돈으로 바꿀 수 있는 외화가 적습니다. 출국 전에 은행 앱으로 환전을 신청하고 공항에서 수령하는 방법이 일반적으로 더 유리합니다.'],
      ['카드만 쓰면 환전을 안 해도 되나요?', '카드 가맹점이 늘었지만 시장·노점·소규모 식당·팁·교통 일부는 아직 현금이 필요합니다. 하루치 식비·교통비 정도의 현금을 준비하고 나머지를 카드로 쓰는 방식이 무난합니다.'],
      ['환율 우대 100%는 무슨 뜻인가요?', '매매기준율에 붙는 스프레드를 모두 깎아 준다는 뜻입니다. 우대율이 높아도 그날 그 은행의 매매기준율이 높으면 다른 은행보다 불리할 수 있으므로, 우대율과 매매기준율을 함께 확인해야 합니다.'],
      ['결제할 때 원화로 하라고 하면 어떻게 하나요?', '현지 통화로 결제하겠다고 말하거나 화면에서 현지 통화를 고르세요. 원화 결제(DCC)는 환전 수수료가 한 번 더 붙어 3~5% 비싼 경우가 많습니다.'],
    ],
    closing:
      '수수료율과 우대 조건은 은행·카드사별로, 그리고 시기에 따라 바뀝니다. 환전·결제 직전에 해당 은행·카드사 공식 안내에서 확인하세요. 이 페이지의 금액은 여행 예산을 잡기 위한 참고값입니다.',
    cta: '내 일정의 여행 경비 계산하기',
  },
  en: {
    title: 'Currency exchange and overseas payment guide',
    navLabel: 'Currency exchange guide',
    description:
      'Compare bank, airport, card and overseas ATM fees, and see what 100 USD or 10,000 JPY is in won right now. Practical order of operations for exchanging money and paying abroad.',
    lead:
      'The same 100 dollars can cost you 3–5% more depending on where you exchange it. Knowing where the fee comes from is often all it takes to cut a trip budget.',
    rateLead:
      'The amounts below are calculated with the exchange-rate table this site uses. Banks, exchange counters and card issuers apply their own base rate and fees, so your actual amount will differ.',
    sections: [
      {
        h: '1. How the exchange fee is built',
        body: [
          'Korean banks publish a base rate (maemae-gijun-yul). The rate you actually pay in cash is that base plus a spread — the exchange fee.',
          'If the base rate is 1,300 won per dollar and the cash spread is 1.75%, you pay 1,322.75 won per dollar. On 1,000 dollars the fee alone is about 23,000 won.',
          'The spread depends on the currency. At major banks USD and JPY are commonly 1.75%, EUR 1.5–2.0%, and CNY around 5%.',
          'A "rate discount" then reduces that spread. At 90%, you pay only 0.175%. The discount differs by channel — counter, internet banking and mobile app — even at the same bank on the same day.',
        ],
      },
      {
        h: '2. Where it is cheapest to exchange',
        body: ['The same money buys noticeably more foreign currency depending on the channel. From most to least expensive:'],
        list: [
          'Airport counters: bank branches at airports often publish wider spreads (USD around 4% has been posted). Use them only for small amounts when you are in a hurry.',
          'Bank counter: discounts of 0–30%, so you pay nearly the whole spread.',
          'Bank internet or app: 30–90% discount. Order before you fly and pick up at the airport — far cheaper than the counter.',
          'Online-only banks and zero-fee exchange products: many now exchange major currencies with no fee.',
          'Private exchange offices downtown: 0.5–1% for heavily traded currencies such as USD and JPY, but check which currencies and hours they handle.',
          'Overseas ATMs and counters: local fees stack on top of the rate. Withdraw only a minimum on arrival.',
        ],
      },
      {
        h: '3. Splitting between card and cash',
        body: [
          'Paying with an ordinary credit or debit card abroad adds an international brand fee of 1.0–1.14% plus an overseas service fee of 0.2–0.25% — roughly 1.2–1.34% in total.',
          'Travel debit cards that hold foreign currency waive both. You top up in won, convert in advance, and pay in the local currency, which cuts both the exchange fee and the card fee.',
          'Cash is still needed in places: small restaurants, markets, street stalls, tips, some buses and taxis, older card terminals in peak season. Carrying about one day of meals and transport in cash is a safe default.',
          'If a terminal offers to charge you in won (dynamic currency conversion), always choose the local currency. Paying in won adds another conversion, often 3–5% more. Many card apps let you block won billing abroad in advance.',
        ],
      },
      {
        h: '4. Withdrawing cash from overseas ATMs',
        body: [
          'An ordinary debit card abroad charges about 1% of the amount plus 3 dollars per withdrawal. Taking out 100 dollars at once can cost over 4 dollars in fees.',
          'Travel debit cards usually waive this for 5–10 withdrawals a month. Check the limit and withdraw what you need in fewer, larger amounts.',
          'The surcharge charged by the local bank running the ATM is not covered by your card issuer. Read the fee shown on screen before you confirm.',
          'Register your card PIN before departure and check your overseas payment and withdrawal limits.',
        ],
      },
      {
        h: '5. Currency-specific notes',
        body: ['Cash needs and fee structures differ by currency.'],
        list: [
          'US dollar: the narrowest spread (1.75%) and accepted almost everywhere. Keep some 1 and 5 dollar notes for tips.',
          'Japanese yen: cards are widely accepted now, but small restaurants, shrines and markets still take cash. Withdraw in 1,000-yen notes to avoid pockets full of coins.',
          'Euro: no exchange needed between euro countries, but in countries that use their own currency (Czechia, Hungary, Poland and others) pay in the local currency to avoid a second conversion.',
          'Thai baht and Vietnamese dong: card acceptance is growing, but markets and stalls are cash. Dong has many zeros — check whether you are handing over 100,000 or 500,000.',
          'Taiwan dollar and Hong Kong dollar: exchange offices are plentiful and dollars are widely accepted, but take your change in the local currency.',
        ],
      },
      {
        h: '6. Using this with the trip budget calculator',
        body: [
          'The city guides and calculator on this site estimate meals, transport and attractions in the local currency and convert them to the display currency you choose. That figure is your baseline for on-the-ground spending.',
          'Decide the cash share from there. Keep one day of cash-needing items (meals, transport, tips) and pay the rest by card, so you exchange less and avoid losing money when you convert leftovers back.',
          'Rates move every day. Watch the rate date on this site for a week or two before you fly, and order the exchange through your bank app three to five days ahead.',
        ],
      },
    ],
    tableTitle: 'Key amounts at today’s rates',
    tableNote: 'Reference amounts calculated with the rate table dated above. Actual exchange and card charges depend on fees and the rate applied.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Can I just exchange money at the airport?', 'It works when you are in a hurry, but airport bank branches often post wider spreads, so the same money buys less foreign currency. Ordering through your bank app before you fly and collecting at the airport is usually cheaper.'],
      ['Can I travel with only a card?', 'Card acceptance has grown, but markets, stalls, small restaurants, tips and some transport still need cash. Carry about one day of meals and transport in cash and use the card for the rest.'],
      ['What does a 100% rate discount mean?', 'It means the spread on the base rate is waived entirely. A high discount can still be worse than another bank if that day’s base rate is higher, so compare both.'],
      ['What if a terminal offers to charge me in won?', 'Ask for the local currency, or choose it on screen. Won billing (DCC) adds another conversion and is often 3–5% more expensive.'],
    ],
    closing:
      'Fee rates and discount conditions change by bank, card issuer and season. Check the official notice of your bank or card company right before you exchange or pay. The amounts on this page are a planning reference.',
    cta: 'Estimate my trip budget',
  },
  ja: {
    title: '両替・海外決済ガイド',
    navLabel: '両替・海外決済ガイド',
    description:
      '銀行・空港・カード・海外ATMの手数料を比べ、100ドルや1万円が今いくらになるかを確認できます。旅行前の両替の順番と海外決済のコツをまとめました。',
    lead:
      '同じ100ドルでも、両替する場所によって3〜5%ほど差が出ます。手数料の仕組みを知って順番を変えるだけで、旅行費用を抑えられます。',
    rateLead:
      '以下の金額は、このサイトが使う為替表で計算した参考値です。実際の両替所・カード会社は独自の基準レートと手数料を適用するため、金額は異なります。',
    sections: [
      {
        h: '1. 両替手数料の仕組み',
        body: [
          '銀行が公示する基準為替レートと、実際に現金を買うときのレートとの差が両替手数料（スプレッド）です。',
          '基準レートが1ドル1,300ウォン、現金スプレッドが1.75%なら、1ドルあたり1,322.75ウォンを支払います。1,000ドルなら手数料だけで約2万3千ウォンです。',
          'スプレッドは通貨によって異なります。市中銀行では米ドル・日本円が1.75%程度、ユーロは1.5〜2.0%、中国人民元は5%前後と高めです。',
          'さらに「レート優待」が適用されます。90%優待ならスプレッドの90%が割引され、実質負担は0.175%になります。同じ銀行でも窓口・インターネット・アプリで優待率が異なります。',
        ],
      },
      {
        h: '2. どこで両替すると安いか',
        body: ['同じ金額でも経路によって実質手数料が数倍違います。高い順に並べると次のとおりです。'],
        list: [
          '空港の両替所：銀行の空港支店は一般支店よりスプレッドが広いことが多く（米ドル4%台の公示例あり）、急ぎの少額向けです。',
          '銀行窓口：優待率0〜30%で、スプレッドをほぼ全額負担します。',
          '銀行のインターネット・アプリ両替：30〜90%優待。出国前に申し込み、空港で受け取れば窓口より大幅に安くなります。',
          'ネット専業銀行・手数料無料の両替商品：主要通貨を手数料なしで両替できる商品が増えています。',
          '市内の民間両替所：米ドル・日本円など取引量の多い通貨は0.5〜1%程度と安めですが、扱う通貨と営業時間の確認が必要です。',
          '海外のATM・両替所：現地手数料と適用レートが重なり最も不利になりがちです。到着直後は最小限に。',
        ],
      },
      {
        h: '3. カードと現金の分け方',
        body: [
          '一般のクレジット・デビットカードで海外加盟店で支払うと、国際ブランド手数料1.0〜1.14%と海外利用（サービス）手数料0.2〜0.25%が加わり、合計1.2〜1.34%程度になります。',
          '外貨チャージ型の旅行用デビットカードはこの2つを免除します。あらかじめウォンから外貨に替えておき、現地通貨で決済する仕組みで、両替手数料とカード手数料を同時に減らせます。',
          '一方で現金が必要な場所もあります。小規模な食堂・市場・屋台、チップ、路線バスやタクシーの一部、繁忙期の古い決済端末などです。1日分の食費と交通費程度は現金で持つと安心です。',
          '決済時にウォン建てか現地通貨かを聞かれたら、必ず現地通貨を選びます。ウォン建て決済（DCC）は両替がもう一度入り、3〜5%高くなることが多いです。カードアプリで海外ウォン建て決済のブロックを設定しておくと防げます。',
        ],
      },
      {
        h: '4. 海外ATMで現金を引き出す',
        body: [
          '一般のデビットカードで海外ATMから引き出すと、利用金額の1%と1回あたり3ドル前後の手数料がかかります。100ドルを一度に引き出すと手数料だけで4ドルを超えます。',
          '旅行用デビットカードは月5〜10回まで無料になることが多いです。上限を確認し、必要な分をまとめて引き出す方が得です。',
          'ATMを運営する現地銀行が独自に取る手数料（サーチャージ）は、カード会社の免除対象外です。引き出す前に画面の手数料表示を確認してください。',
          '出国前にカードのICチップ暗証番号（PIN）を登録しておく必要がある場合があります。海外決済・引き出し限度額も合わせて確認しましょう。',
        ],
      },
      {
        h: '5. 通貨ごとの注意点',
        body: ['同じ金額でも通貨によって現金の必要性と手数料の構造が異なります。'],
        list: [
          '米ドル：スプレッドが最も狭く（1.75%）、現金もカードも通りやすい通貨です。1ドル・5ドル札を混ぜておくとチップに便利です。',
          '日本円：カード利用店は増えましたが、小さな食堂・神社・市場はまだ現金です。1,000円札中心にすると小銭が減ります。',
          'ユーロ：ユーロ圏内なら両替は不要ですが、独自通貨の国（チェコ・ハンガリー・ポーランドなど）では現地通貨で払うのが損をしません。',
          'タイバーツ・ベトナムドン：カード加盟店は増えていますが、市場や屋台は現金です。ドンは桁が多いので10万ドン・50万ドンの区別に注意してください。',
          '台湾ドル・香港ドル：市内に両替所が多く米ドルも使えますが、お釣りは現地通貨で受け取るのが無難です。',
        ],
      },
      {
        h: '6. 旅行費用の計算と一緒に使う',
        body: [
          'このサイトの都市ガイドと計算機は、現地通貨での食費・交通費・観光費を計算し、選んだ表示通貨に換算して表示します。その金額が「現地で使うお金」の基準です。',
          'そこから現金の割合を決めましょう。食費・交通費・チップなど現金が要る項目は1日分ずつ現金で、残りはカードにすると、両替額を減らせて余った現金の再両替の損も避けられます。',
          '為替は毎日変わります。出発の1〜2週間前からこのサイトの基準日と金額を確認し、両替は出発3〜5日前に銀行アプリで申し込むのが無難です。',
        ],
      },
    ],
    tableTitle: '現在のレートで計算した主な金額',
    tableNote: '表示された基準日のレートで計算した参考金額です。実際の両替・決済額は手数料と適用レートによって異なります。',
    faqTitle: 'よくある質問',
    faq: [
      ['空港で両替しても大丈夫ですか？', '急ぎのときは可能ですが、空港の銀行支店はスプレッドが広いことが多く、同じ金額で得られる外貨が少なくなります。出国前に銀行アプリで両替を申し込み、空港で受け取る方が一般的に有利です。'],
      ['カードだけで旅行できますか？', 'カード加盟店は増えましたが、市場・屋台・小さな食堂・チップ・交通の一部は現金が必要です。1日分の食費・交通費程度の現金を持ち、残りをカードにするのが無難です。'],
      ['レート優待100%とは何ですか？', '基準レートに乗るスプレッドをすべて割引するという意味です。優待率が高くても、その日の基準レートが高ければ他行より不利になることがあるため、両方を確認する必要があります。'],
      ['決済でウォン建てを勧められたら？', '現地通貨で支払うと伝えるか、画面で現地通貨を選んでください。ウォン建て決済（DCC）は両替がもう一度入り、3〜5%高くなることが多いです。'],
    ],
    closing:
      '手数料率と優待条件は銀行・カード会社ごと、時期によって変わります。両替・決済の直前に各行・各カード会社の公式案内で確認してください。このページの金額は旅行予算を立てるための参考値です。',
    cta: '旅行費用を計算する',
  },
  'zh-TW': {
    title: '換匯與海外付款指南',
    navLabel: '換匯指南',
    description:
      '比較銀行、機場、刷卡與海外 ATM 的費用，並查看 100 美元、10,000 日圓現在約合多少新台幣。整理旅行換匯順序與海外付款訣竅。',
    lead:
      '同樣換 100 美元，依換匯管道不同，實際拿到的金額會有差距。先了解費用從哪裡產生，再決定換匯順序，就能減少不必要的支出。',
    rateLead:
      '下方金額以本站使用的匯率表計算，僅供參考。銀行、換匯櫃檯與發卡機構會套用各自的牌告匯率與手續費，實際金額會不同。',
    sections: [
      {
        h: '1. 換匯費用是怎麼來的',
        body: [
          '銀行公布的牌告匯率與實際買入外幣現鈔的匯率之間的差距，就是換匯成本的一部分。現金匯率通常比即期匯率差，因為現鈔有運送與保管成本。',
          '不同貨幣的差距不同：美元、日圓等交易量大的貨幣通常較小，較少交易的貨幣差距較大。換匯前先比較同一時間、同一金額在不同管道實際能拿到的外幣數量。',
          '有些銀行會對線上換匯提供匯率優惠，優惠幅度依銀行、管道與活動而不同。比較時要看最後實際支付的新台幣金額，而不是只看優惠字樣。',
        ],
      },
      {
        h: '2. 在哪裡換匯比較划算',
        body: ['同一筆錢，依管道不同，拿到的外幣可能差很多。一般可依下列順序比較：'],
        list: [
          '銀行線上換匯：先在網路銀行或 App 換匯，再到指定分行或機場櫃檯領取，通常比現場櫃檯划算。',
          '銀行櫃檯：方便但匯率通常較差，適合臨時或小額需求。',
          '機場櫃檯：最方便，但匯率往往最差。只建議在時間緊迫時換少量。',
          '海外 ATM 與換匯所：當地手續費與適用匯率疊加，通常最不利。抵達初期只提領最低需要量。',
          '外幣帳戶與旅遊卡：先把新台幣換成外幣存入，之後以當地貨幣付款，可減少重複換匯。',
        ],
      },
      {
        h: '3. 刷卡與現金怎麼分配',
        body: [
          '在海外刷一般信用卡或簽帳金融卡，通常會加上國際組織手續費與發卡機構的國外交易服務費。出發前先確認你的卡片費率與回饋條件。',
          '有些旅遊卡或外幣帳戶可先換匯再以當地貨幣付款，能減少部分手續費。仍要確認支援貨幣、提領限制與活動期限。',
          '現金仍有需要：小餐廳、市場、攤販、小費、部分巴士與計程車等。攜帶約一天餐飲與交通所需的現金，是穩妥的預設。',
          '若刷卡終端機問你要以新台幣還是當地貨幣結帳，請選當地貨幣。以新台幣結帳（DCC）會再多一次換匯，通常更貴。',
        ],
      },
      {
        h: '4. 在海外 ATM 提領現金',
        body: [
          '在海外 ATM 提領時，除了發卡機構的手續費，ATM 所屬銀行也可能收取額外費用。確認交易前，務必閱讀畫面顯示的費用。',
          '提領次數越多，固定手續費累積越多。在安全範圍內，減少次數、一次提領需要的金額通常較划算。',
          '出發前設定好卡片 PIN 碼，並確認海外付款與提領額度，也確認卡片是否已開通國外交易功能。',
        ],
      },
      {
        h: '5. 各貨幣注意事項',
        body: ['現金需求與費用結構依貨幣而不同。'],
        list: [
          '美元：交易量大、差距通常較小。準備一些小面額鈔票方便付小費。',
          '日圓：刷卡接受度提高，但小餐廳、神社與市場仍常用現金。提領時以千圓鈔為主可減少零錢。',
          '歐元：歐元區內不需再換匯；在捷克、匈牙利、波蘭等使用自有貨幣的國家，以當地貨幣付款可避免二次換匯。',
          '泰銖與越南盾：刷卡店家增加，但市場與攤販仍以現金為主。越南盾位數多，付款時確認面額。',
          '港幣：市區換匯點多，但找零請收港幣，避免以不利匯率結算。',
        ],
      },
      {
        h: '6. 搭配旅遊預算計算機使用',
        body: [
          '本站城市指南與計算機以當地貨幣估算餐飲、交通與景點花費，再換算成你選擇的顯示貨幣。該金額是「在當地會花的錢」的基準。',
          '由此決定現金比例：餐飲、交通、小費等需要現金的項目準備約一天份，其餘刷卡，可減少換匯量，也避免剩餘現金換回時的損失。',
          '匯率每天變動。出發前一到兩週可留意本站匯率日期，換匯則提前幾天透過銀行 App 辦理較從容。',
        ],
      },
    ],
    tableTitle: '以今日匯率計算的主要金額',
    tableNote: '以上述日期匯率表計算的參考金額。實際換匯與刷卡費用依手續費與適用匯率而定。',
    faqTitle: '常見問題',
    faq: [
      ['可以在機場換匯嗎？', '時間緊迫時可以，但機場櫃檯匯率通常較差，同樣的錢換到的外幣較少。先透過銀行 App 換匯、再到機場領取，通常更划算。'],
      ['只帶卡片旅行可以嗎？', '刷卡接受度已提高，但市場、攤販、小餐廳、小費與部分交通仍需要現金。攜帶約一天餐飲與交通的現金，其餘刷卡。'],
      ['匯率優惠是什麼意思？', '表示銀行減少牌告匯率與實際成交匯率之間的差距。優惠幅度大不一定最划算，仍要比較最後實際支付的金額。'],
      ['終端機問要以新台幣結帳怎麼辦？', '請選當地貨幣。以新台幣結帳（DCC）會再多一次換匯，通常更貴。'],
    ],
    closing:
      '手續費與優惠條件依銀行、發卡機構與時期而不同。換匯或付款前，請確認你的銀行或卡片公司的官方公告。本頁金額僅供規劃參考。',
    cta: '估算我的旅遊預算',
  },
};
