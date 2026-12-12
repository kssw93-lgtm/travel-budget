/** 도시 가이드 초안 3 (Claude 초안, 금액 없음) — 형식은 city-guides-1.ts 와 같다 */
import type { Compact } from './city-guides-1';

export const NOTES_3: Record<string, Compact> = {
  madrid: {
    h: [
      ['프라도 미술관', 'Prado Museum', 'プラド美術館', '벨라스케스 「시녀들」, 고야 작품 등 스페인 회화의 보고입니다.', "Spain's great art museum, with Velázquez's Las Meninas and Goya.", 'ベラスケス「ラス・メニーナス」やゴヤなどスペイン絵画の宝庫です。'],
      ['마드리드 왕궁', 'Royal Palace of Madrid', 'マドリード王宮', '서유럽에서 손꼽히게 큰 왕궁. 바로 옆 사바티니 정원도 함께 둘러보기 좋습니다.', 'One of the largest palaces in western Europe, next to the Sabatini Gardens.', '西ヨーロッパ有数の大きな王宮。隣のサバティーニ庭園も合わせてどうぞ。'],
      ['레티로 공원', 'El Retiro Park', 'レティーロ公園', '호수에서 보트를 타고 유리 궁전을 볼 수 있는 큰 공원입니다.', 'A big park with a boating lake and the Crystal Palace.', 'ボート池とガラスの宮殿がある大きな公園です。'],
      ['레이나 소피아 미술관', 'Museo Reina Sofía', 'ソフィア王妃芸術センター', '피카소의 「게르니카」를 소장한 현대 미술관입니다.', 'The modern art museum that holds Picasso’s Guernica.', 'ピカソの「ゲルニカ」を所蔵する現代美術館です。'],
      ['산 미겔 시장', 'Mercado de San Miguel', 'サン・ミゲル市場', '마요르 광장 옆 철제 유리 건물의 시장으로, 타파스를 조금씩 맛보기 좋습니다.', 'An iron-and-glass market hall by Plaza Mayor, good for grazing on tapas.', 'マヨール広場そばの鉄とガラスの市場で、タパスを少しずつ味わえます。'],
    ],
    t: [
      ['주요 미술관은 저녁 마지막 두 시간 등 무료 입장 시간이 있어 공식 사이트에서 확인해 볼 만합니다.', 'Major museums have free-entry hours, often in the last two hours; check their official sites.', '主要美術館には夕方の無料時間などがあるので、公式サイトを確認してみましょう。'],
      ['저녁 식사는 밤 9시 무렵부터 시작하는 문화라 그 전에는 타파스 바에서 가볍게 먹기 좋습니다.', 'Dinner starts around 9 pm; tapas bars fill the gap before that.', '夕食は夜9時頃からが一般的なので、それまではタパスバーで軽くどうぞ。'],
      ['공항에서 시내: 바라하스 공항에서는 메트로 8호선(누에보스 미니스테리오스), 제4터미널의 근교열차(세르카니아스), 아토차행 공항 급행버스를 이용할 수 있습니다.', 'Airport to city: from Barajas take Metro Line 8 to Nuevos Ministerios, Cercanías trains from T4, or the Airport Express bus to Atocha.', '空港から市内へ：バラハス空港からは地下鉄8号線(ヌエボス・ミニステリオス)、第4ターミナルの近郊列車(セルカニアス)、アトーチャ行き空港エクスプレスバスが使えます。'],
      ['도시 간 이동: 아토차역 등에서 고속열차를 타면 바르셀로나까지 2시간 반~3시간입니다. 여러 회사(렌페·이리오·우이고)가 같은 노선을 달립니다.', 'Between cities: high-speed trains from Atocha and other stations reach Barcelona in 2.5–3 hours; several operators (Renfe, Iryo, Ouigo) run the route.', '都市間の移動：アトーチャ駅などから高速列車でバルセロナまで2時間半～3時間です。複数の会社(レンフェ・イリオ・ウィゴ)が同じ路線を走っています。'],
    ],
  },
  melbourne: {
    h: [
      ['골목길(레인웨이)', 'Laneways', 'レーンウェイ', '호시어 레인 등 그래피티와 카페가 가득한 시내 골목들입니다.', 'City lanes such as Hosier Lane, packed with street art and cafés.', 'ホージア・レーンなど落書きアートとカフェが並ぶ路地です。'],
      ['퀸 빅토리아 마켓', 'Queen Victoria Market', 'クイーン・ヴィクトリア・マーケット', '식재료와 잡화가 모인 오래된 시장. 핫 잼 도넛이 명물입니다.', 'A historic market for food and goods, famous for hot jam doughnuts.', '食材と雑貨が集まる歴史ある市場。ホットジャムドーナツが名物です。'],
      ['그레이트 오션 로드', 'Great Ocean Road', 'グレート・オーシャン・ロード', '해안 절벽과 12사도 바위를 볼 수 있는 해안도로입니다. 멜버른에서 당일 여행도 가능하지만 거리가 길어 여유롭게 보려면 1박 이상을 권합니다.', 'A coastal route with cliffs and the Twelve Apostles. A day trip from Melbourne is possible, but the distance makes an overnight stay better for an unhurried visit.', '海岸の断崖や十二使徒の奇岩を見られる道です。メルボルンから日帰りもできますが、距離があるため、ゆっくり巡るなら1泊以上がおすすめです。'],
      ['페더레이션 스퀘어', 'Federation Square', 'フェデレーション・スクエア', '플린더스 스트리트역 맞은편의 문화 광장으로, 행사와 미술관(ACMI·이언 포터 센터)이 모여 있습니다.', 'The cultural square opposite Flinders Street Station, home to events and galleries.', 'フリンダース・ストリート駅の向かいにある文化広場で、イベントや美術館が集まります。'],
      ['왕립 식물원 멜버른', 'Royal Botanic Gardens Melbourne', '王立植物園メルボルン', '야라강 남쪽의 넓은 식물원으로, 호수와 잔디밭을 따라 산책하기 좋습니다.', 'Expansive gardens south of the Yarra, with lakes and lawns for strolling.', 'ヤラ川の南にある広大な植物園で、湖や芝生に沿った散策が楽しめます。'],
    ],
    t: [
      ['시내 중심의 무료 트램 구역 안에서는 트램을 무료로 탈 수 있습니다.', 'Trams are free within the city-centre Free Tram Zone.', '市中心部のフリートラムゾーン内はトラムが無料です。'],
      ['하루에 사계절이 있다는 말이 있을 만큼 날씨가 자주 바뀌니 겉옷을 챙기세요.', 'Weather can change several times a day; carry a layer.', '1日に四季があると言われるほど天気が変わりやすいので、上着を持参しましょう。'],
      ['공항에서 시내: SkyBus City Express는 T1·T3·T4 터미널 바깥 차도변 승차장에서 탈 수 있고 서던크로스역으로 갑니다. T1·T3에는 승하차 정류장이 있지만 T4는 공항에서 시내로 가는 승차만 가능합니다. 터미널별 표지와 최신 운행 안내를 확인하세요.', 'Airport to city: Board SkyBus City Express at the kerbside outside Terminals 1, 3 or 4 for Southern Cross Station. T1 and T3 serve both pick-ups and drop-offs; T4 is pick-up only for city-bound passengers. Follow terminal signs and check the latest service information.', '空港から市内へ：SkyBus City Expressは第1・第3・第4ターミナル外の車寄せからサザンクロス駅へ向かいます。第1・第3ターミナルは乗降の両方に対応しますが、第4ターミナルは空港発の乗車のみです。ターミナルの案内表示と最新の運行情報を確認してください。'],
    ],
  },
  munich: {
    h: [
      ['마리엔 광장', 'Marienplatz', 'マリエン広場', '신시청 시계탑의 인형극(글로켄슈필)이 정해진 시간에 움직입니다.', 'The New Town Hall’s Glockenspiel figures perform at set times.', '新市庁舎の仕掛け時計の人形が決まった時刻に動きます。'],
      ['호프브로이하우스', 'Hofbräuhaus', 'ホフブロイハウス', '1리터 맥주잔과 바이에른 음악으로 유명한 대형 맥주홀입니다.', 'The famous beer hall of litre steins and Bavarian bands.', '1リットルジョッキとバイエルン音楽で有名なビアホールです。'],
      ['영국 정원', 'English Garden', '英国庭園', '도심 속 큰 공원. 인공 수로에서 서핑하는 사람들을 볼 수 있습니다.', 'A huge city park where people surf a standing wave on the Eisbach.', '都心の大きな公園。人工水路でサーフィンする人が見られます。'],
      ['님펜부르크 궁전', 'Nymphenburg Palace', 'ニンフェンブルク宮殿', '바이에른 왕가의 여름 궁전으로, 넓은 정원과 마차 박물관이 있습니다.', 'The Bavarian royals’ summer palace, with vast gardens and a carriage museum.', 'バイエルン王家の夏の宮殿で、広大な庭園と馬車博物館があります。'],
      ['BMW 벨트', 'BMW Welt', 'BMWヴェルト', 'BMW의 전시·출고 센터로, 바로 옆 BMW 박물관과 함께 둘러볼 수 있습니다.', 'BMW’s showroom and delivery centre, next door to the BMW Museum.', 'BMWの展示・納車センターで、隣のBMW博物館と一緒に見学できます。'],
    ],
    t: [
      ['일요일과 공휴일에는 대부분의 상점이 문을 닫으니 쇼핑은 평일·토요일에 하세요.', 'Most shops close on Sundays and holidays; shop on weekdays or Saturday.', '日曜・祝日はほとんどの店が閉まるので、買い物は平日か土曜に。'],
      ['노이슈반슈타인 성은 기차와 버스로 하루 일정이며, 성 내부는 시간 지정 예약이 필요합니다.', 'Neuschwanstein is a day trip by train and bus; the interior needs a timed ticket.', 'ノイシュヴァンシュタイン城は電車とバスで日帰り。内部は時間指定予約が必要です。'],
      ['공항에서 시내: 뮌헨 공항에서 S반 S1·S8을 타면 중앙역과 마리엔플라츠까지 갑니다. 공항 리무진 버스도 중앙역으로 다닙니다.', 'Airport to city: S-Bahn lines S1 and S8 run from Munich Airport to the Hauptbahnhof and Marienplatz; an airport bus also serves the main station.', '空港から市内へ：ミュンヘン空港からはSバーンS1・S8線で中央駅やマリエンプラッツへ行けます。中央駅行きの空港バスもあります。'],
      ['도시 간 이동: 뮌헨 중앙역에서 ICE를 타면 뉘른베르크 1시간 안팎, 프랑크푸르트 3시간 남짓, 베를린 4시간 안팎입니다.', 'Between cities: ICE trains from München Hbf reach Nuremberg in about an hour, Frankfurt in just over three and Berlin in about four.', '都市間の移動：ミュンヘン中央駅からICEでニュルンベルクまで約1時間、フランクフルトまで3時間あまり、ベルリンまで約4時間です。'],
    ],
  },
  nice: {
    h: [
      ['프롬나드 데 장글레', 'Promenade des Anglais', 'プロムナード・デ・ザングレ', '바다를 따라 길게 이어지는 해변 산책로입니다.', 'The long seafront promenade along the Baie des Anges.', '海沿いに長く続く遊歩道です。'],
      ['구시가지와 살레야 시장', 'Old Town and Cours Saleya market', '旧市街とサレヤ広場の市場', '좁은 골목과 꽃·식재료 시장이 열리는 광장이 있는 옛 동네입니다.', 'Narrow lanes and a square hosting the flower and produce market.', '細い路地と花や食材の市が立つ広場がある旧市街です。'],
      ['샤토 언덕', 'Castle Hill (Colline du Château)', '城跡の丘', '해변과 항구, 붉은 지붕을 한눈에 내려다보는 언덕 공원입니다.', 'A hilltop park overlooking the beach, port and red rooftops.', 'ビーチと港、赤い屋根を一望できる丘の公園です。'],
    ],
    t: [
      ['니스 해변은 모래가 아니라 자갈이라 물놀이 신발이 있으면 편합니다.', 'Nice’s beaches are pebbles, not sand; water shoes help.', 'ニースのビーチは砂ではなく小石なので、マリンシューズがあると便利です。'],
      ['모나코·에즈·앙티브 등 근교 도시는 기차나 버스로 당일치기하기 좋습니다.', 'Monaco, Èze and Antibes are easy day trips by train or bus.', 'モナコやエズ、アンティーブなど近郊へは電車やバスで日帰りできます。'],
    ],
  },
  pattaya: {
    h: [
      ['진리의 성전', 'Sanctuary of Truth', 'サンクチュアリー・オブ・トゥルース', '나무 조각으로 장식된 거대한 건축물입니다. 전통 목재 결합 기법을 써서 못 사용을 최소화했습니다.', 'A vast carved-wood structure built with traditional timber-joining techniques that minimize the use of nails.', '木彫で飾られた巨大建築です。伝統的な木組みの技法で釘の使用を抑えています。'],
      ['꼬란 섬', 'Ko Lan', 'ラン島', '파타야에서 배로 가는 섬으로, 여러 해변에서 해수욕과 해양 활동을 즐길 수 있습니다.', 'An island reached by boat from Pattaya, with beaches for swimming and other water activities.', 'パタヤから船で渡る島で、複数のビーチで海水浴やマリンアクティビティを楽しめます。'],
      ['워킹 스트리트', 'Walking Street', 'ウォーキングストリート', '파타야의 야간 유흥가로, 저녁에 거리와 업소가 활기를 띱니다.', 'Pattaya\'s nightlife district, lively in the evening.', 'パタヤの夜の繁華街で、夕方以降に通りや店がにぎわいます。'],
      ['농눅 트로피컬 가든', 'Nong Nooch Tropical Garden', 'ノンヌッチ・トロピカルガーデン', '테마별 정원과 공연이 있는 대형 식물원으로, 파타야 남쪽에 있습니다.', 'A large botanical garden of themed gardens and shows, south of Pattaya.', 'テーマ別の庭園やショーがある大型植物園で、パタヤの南にあります。'],
      ['카오 치 찬 불상산', 'Khao Chi Chan (Buddha Mountain)', 'カオ・シーチャン（ブッダ・マウンテン）', '절벽 면에 거대한 불상 형상이 새겨진 파타야 근교 명소입니다.', 'A landmark near Pattaya featuring a giant image of the Buddha carved into a cliff face.', 'パタヤ近郊にある、断崖に巨大な仏像が刻まれた名所です。'],
    ],
    t: [
      ['파타야 시내에서는 해변도로와 세컨드로드를 다니는 합승 트럭 \'썽태우\'를 이용할 수 있습니다. 탑승 전 노선과 요금을 확인하세요.', 'Shared pickup trucks called songthaews serve Pattaya\'s Beach Road and Second Road. Confirm the route and fare before boarding.', 'パタヤ市内ではビーチロードとセカンドロードを走る乗合トラック「ソンテウ」を利用できます。乗る前に経路と料金を確認しましょう。'],
      ['제트스키 등을 빌릴 때는 탑승 전 기체 상태를 사진으로 남기고, 여권을 보증금 대신 맡기지 마세요.', 'Before renting a jet ski, photograph its condition and do not leave your passport as a deposit.', 'ジェットスキーなどを借りる前に機体の状態を写真に残し、パスポートを保証金代わりに預けないでください。'],
      ['공항에서 시내: 파타야에는 큰 국제공항이 없어 보통 방콕 수완나품 공항에서 공항버스나 택시로 2시간 안팎 이동합니다.', 'Airport to city: Pattaya has no major international airport, so most travellers come from Bangkok\'s Suvarnabhumi by airport bus or taxi, about two hours.', '空港から市内へ：パタヤには大きな国際空港がないため、バンコクのスワンナプーム空港から空港バスやタクシーで2時間ほどかけて向かうのが一般的です。'],
    ],
  },
  'phu-quoc': {
    h: [
      ['혼톰 케이블카', 'Hon Thom cable car', 'ホントム・ロープウェイ', '바다 위를 길게 건너 남쪽 섬으로 가는 케이블카입니다.', 'A long cable car over the sea to Hon Thom island.', '海の上を長く渡って南の島へ向かうロープウェイです。'],
      ['사오 비치', 'Sao Beach', 'サオビーチ', '고운 흰 모래와 잔잔한 물빛으로 유명한 해변입니다.', 'Known for soft white sand and calm, clear water.', '白い砂と穏やかな海で有名なビーチです。'],
      ['즈엉동 야시장', 'Duong Dong Night Market', 'ズオンドン・ナイトマーケット', '해산물 구이 노점이 모인 섬의 대표 야시장입니다.', "The island's main night market, full of grilled-seafood stalls.", '海鮮焼きの屋台が並ぶ島の代表的な夜市です。'],
      ['빈원더스 푸꾸옥', 'VinWonders Phu Quoc', 'ヴィンワンダーズ・フーコック', '섬 북부의 대형 테마파크로, 사파리와 함께 하루 일정으로 많이 갑니다.', 'A large theme park in the north of the island, often paired with the safari park for a full day.', '島北部の大型テーマパークで、サファリと組み合わせて一日で訪れることが多いです。'],
    ],
    t: [
      ['푸꾸옥의 북부 국립공원과 남부 사오 비치는 서로 떨어져 있으므로 숙소 위치를 정할 때 방문할 지역을 먼저 살펴보세요.', 'Phu Quoc\'s northern national park and southern Sao Beach are far apart, so consider the areas you plan to visit when choosing a base.', 'フーコック島北部の国立公園と南部のサオビーチは離れています。宿泊先を決める前に訪問エリアを確認しましょう。'],
      ['피시 소스(느억맘)와 후추 농장이 유명해, 공장·농장 견학을 겸한 기념품 쇼핑이 가능합니다.', 'Famous for fish sauce and pepper farms, which double as souvenir stops.', '魚醤（ヌックマム）と胡椒農園が有名で、見学を兼ねたお土産選びができます。'],
      ['푸꾸옥공항 버스는 표지된 지정 정류장에서 탈 수 있고, 주요 읍내와 관광지로 연결됩니다. 목적지에 맞는 노선을 확인하세요.', 'Phu Quoc Airport buses use signed designated stops and connect the airport with key town centers and tourist attractions. Choose a route for your destination.', 'フーコック空港のバスは案内表示のある指定乗り場から乗車でき、主な町や観光地へ向かいます。目的地に合う路線を確認しましょう。'],
    ],
  },
  phuket: {
    h: [
      ['푸껫 올드타운', 'Phuket Old Town', 'プーケット・オールドタウン', '파스텔색 시노-포르투갈 건물이 늘어선 옛 거리입니다.', 'Streets of pastel Sino-Portuguese shophouses.', 'パステルカラーの中国ポルトガル様式の建物が並ぶ旧市街です。'],
      ['빅 붓다', 'Big Buddha', 'ビッグ・ブッダ', '언덕 위 대형 불상. 섬 남쪽 바다가 내려다보입니다.', 'A giant hilltop Buddha with views over the south of the island.', '丘の上の大仏。島の南の海が見渡せます。'],
      ['피피섬', 'Phi Phi Islands', 'ピピ諸島', '석회암 절벽과 해변, 스노클링·다이빙으로 알려진 안다만해의 섬들입니다.', 'Andaman Sea islands known for limestone cliffs, beaches, snorkeling and diving.', '石灰岩の断崖やビーチ、シュノーケリング・ダイビングで知られるアンダマン海の島々です。'],
      ['왓 찰롱', 'Wat Chalong', 'ワット・チャロン', '푸껫 주민의 신앙과 루앙포 참의 역사를 볼 수 있는 섬의 대표 사원입니다.', 'A leading Phuket temple associated with local Buddhist faith and the history of Luang Pho Chaem.', 'プーケットの人々の信仰とルアンポー・チャムの歴史にゆかりのある代表的な寺院です。'],
      ['프롬텝 곶', 'Laem Phromthep', 'プロムテープ岬', '섬 남쪽 끝의 곶과 등대에서 바다 경관과 일몰을 볼 수 있습니다.', 'A southern headland with sea views, a lighthouse exhibition and a popular sunset viewpoint.', '島の南端にある岬と灯台から海の景色や夕日を楽しめます。'],
    ],
    t: [
      ['5~10월은 우기로 서쪽 해변 파도가 높아지는 날이 있으니 붉은 깃발이 꽂히면 수영을 피하세요.', 'May to October is the wet season; avoid swimming when red flags are up on the west coast.', '5〜10月は雨季で西側の波が高くなる日があるので、赤旗が立ったら泳がないでください。'],
      ['해변 사이를 택시로 이동할 때는 태국 교통부가 승인한 차량 호출 앱의 요금을 미리 비교해 보세요.', 'For taxi trips between beaches, compare fares in ride-hailing apps approved by Thailand\'s transport department before booking.', 'ビーチ間をタクシーで移動する際は、タイ運輸省が認可した配車アプリで事前に料金を比べましょう。'],
      ['공항에서 시내: 푸껫 공항은 섬 북쪽에 있어 남쪽 해변이나 올드타운까지 차로 1시간 안팎입니다. 공항버스·미니밴·택시 창구가 도착층에 있습니다.', 'Airport to city: Phuket Airport is in the north of the island, about an hour by road to the southern beaches or Old Town; airport bus, minivan and taxi counters are in arrivals.', '空港から市内へ：プーケット空港は島の北部にあり、南のビーチやオールドタウンまで車で1時間ほどです。到着階に空港バス・ミニバン・タクシーの窓口があります。'],
    ],
  },
  qingdao: {
    h: [
      ['칭다오 맥주박물관', 'Tsingtao Beer Museum', '青島ビール博物館', '옛 양조장 건물에서 맥주 역사를 보고 갓 뽑은 맥주를 맛봅니다.', 'Brewery history in the original buildings, with fresh beer to taste.', '昔の醸造所でビールの歴史を見て、できたてのビールを味わえます。'],
      ['잔차오 잔교', 'Zhanqiao Pier', '桟橋', '바다로 길게 뻗은 부두로 칭다오의 상징입니다.', 'The long pier reaching into the sea, a symbol of the city.', '海に長く延びる桟橋で、青島のシンボルです。'],
      ['바다관 별장 거리', 'Badaguan', '八大関', '유럽풍 별장이 늘어선 나무 그늘 거리입니다.', 'Tree-lined streets of European-style villas.', 'ヨーロッパ風の別荘が並ぶ並木道です。'],
      ['라오산 양커우 풍경구', 'Laoshan Yangkou Scenic Spot', '崂山・仰口風景区', '바다와 맞닿은 산자락에 궁전과 해변, 케이블카 전망 코스가 있습니다.', 'A coastal section of Mount Lao with a Taoist palace, beach and cable-car route to cliff scenery.', '海沿いの崂山にある景勝地で、宮殿や海水浴場、ロープウェイからの断崖景観を楽しめます。'],
      ['칭다오 올림픽 요트 경기장', 'Qingdao Olympic Sailing Center', '青島オリンピックセーリングセンター', '2008년 올림픽 요트 경기가 열렸던 바다와 항구 시설을 따라 산책하기 좋습니다.', 'A waterfront sailing venue built for the 2008 Olympics, with piers and a broad marina setting.', '2008年オリンピックのセーリング会場となった海辺の施設で、桟橋やマリーナを散策できます。'],
    ],
    t: [
      ['칭다오 국제맥주축제에 맞춰 간다면 공식 개최 날짜와 회장을 확인한 뒤 숙소를 미리 예약하세요.', 'If visiting for the Qingdao International Beer Festival, check the official dates and venue, then book accommodation in advance.', '青島国際ビール祭りに合わせて行くなら、公式の開催日と会場を確認し、宿泊先を早めに予約しましょう。'],
      ['중국에서는 알리페이·위챗페이 사용을 준비하면 편리합니다. 일부 해외 발행 카드도 연결할 수 있으니 출국 전 카드 지원 여부를 확인하세요.', 'Alipay and WeChat Pay can be convenient in China. Some foreign-issued cards can be linked; check your card\'s eligibility before departure.', '中国ではアリペイやWeChat Payを用意しておくと便利です。一部の海外発行カードは連携できるため、出発前に利用可否を確認しましょう。'],
      ['칭다오 자오둥공항에서는 지하철 8호선으로 우쓰광장까지 환승 없이 갈 수 있어요. 출발 전 운행 정보를 확인하세요.', 'Metro Line 8 runs directly from Qingdao Jiaodong Airport to May Fourth Square. Check current service information before your trip.', '青島膠東空港からは地下鉄8号線で五四広場まで乗り換えなしで行けます。出発前に運行情報を確認しましょう。'],
    ],
  },
  reykjavik: {
    h: [
      ['할그림스키르캬 교회', 'Hallgrímskirkja', 'ハットルグリムス教会', '현무암 기둥을 본뜬 교회. 탑에 오르면 알록달록한 지붕들이 보입니다.', 'The basalt-inspired church; its tower overlooks colourful rooftops.', '玄武岩の柱を模した教会。塔からカラフルな屋根が見えます。'],
      ['하르파 콘서트홀', 'Harpa Concert Hall', 'ハルパ', '유리 외벽이 빛에 따라 색이 바뀌는 항구 앞 콘서트홀입니다.', 'The harbourside concert hall whose glass facade changes with the light.', 'ガラスの外壁が光で色を変える港のコンサートホールです。'],
      ['골든 서클', 'Golden Circle', 'ゴールデンサークル', '싱벨리어 국립공원·게이시르 간헐천·굴포스 폭포를 하루에 도는 코스입니다.', 'A day loop of Þingvellir, the Geysir area and Gullfoss waterfall.', 'シンクヴェトリル国立公園、ゲイシール、グトルフォスの滝を1日で巡るコースです。'],
      ['페를란', 'Perlan', 'ペルラン', '언덕 위 온수 저장탱크를 활용한 자연 전시관으로, 실내 얼음 동굴과 360도 전망대가 있습니다.', 'A nature museum built on hilltop hot-water tanks, with an indoor ice cave and 360-degree deck.', '丘の上の温水タンクを活用した自然展示館で、屋内の氷の洞窟と360度の展望デッキがあります。'],
    ],
    t: [
      ['날씨와 도로 사정이 빨리 바뀌니 운전하거나 투어에 나가기 전에 공식 기상·도로 정보를 확인하세요.', 'Weather and roads change fast; check official weather and road updates before heading out.', '天気と道路状況が急変するので、出発前に公式の気象・道路情報を確認しましょう。'],
      ['수돗물이 깨끗해 그대로 마셔도 됩니다. 물병을 채워 다니면 물값을 아낄 수 있습니다.', 'Tap water is clean to drink; refill a bottle instead of buying water.', '水道水はそのまま飲めます。ボトルに補充すれば水代を節約できます。'],
    ],
  },
  saipan: {
    h: [
      ['마나가하 섬', 'Managaha Island', 'マニャガハ島', '배로 금방 가는 작은 섬으로, 보전구역의 맑은 물과 산호초에서 스노클링을 즐깁니다.', 'A small island a short boat ride away, with clear water and coral reefs in a conservation area — great for snorkelling.', '船ですぐ行ける小さな島で、保護区の澄んだ海とサンゴ礁でシュノーケリングが楽しめます。'],
      ['그로토', 'The Grotto', 'グロット', '바다와 연결된 석회암 동굴 다이빙 명소입니다.', 'A limestone sea cave famous among divers.', '海とつながる石灰岩の洞窟で、ダイビングの名所です。'],
      ['만세 절벽', 'Banzai Cliff', 'バンザイクリフ', '태평양 전쟁의 역사가 남은 섬 북쪽 절벽입니다.', 'The northern cliffs marked by Pacific War history.', '太平洋戦争の歴史が残る島北部の断崖です。'],
      ['타포차우산', 'Mount Tapochau', 'タポチョ山', '사이판에서 가장 높은 산으로, 정상에서 섬 전체와 마나가하섬이 내려다보입니다.', 'Saipan\'s highest point, with views over the whole island and Managaha.', 'サイパンで最も高い山で、頂上から島全体とマニャガハ島を見渡せます。'],
      ['새섬 전망대', 'Bird Island Lookout', 'バードアイランド展望台', '바닷새 서식지인 작은 섬을 내려다보는 북부 마르피 지역의 전망대입니다.', 'A lookout in northern Marpi over a small island that is a seabird habitat.', '海鳥の生息地である小島を見下ろす北部マッピ地区の展望台です。'],
    ],
    t: [
      ['사이판은 버스 노선과 운행 상태가 제한적이거나 변동될 수 있습니다. 관광지 이동 전 렌터카·택시·숙소 셔틀과 현재 버스 운행 여부를 확인하세요.', 'Bus routes and service on Saipan may be limited or change. Before visiting attractions, check current bus operations and options such as a rental car, taxi, or hotel shuttle.', 'サイパンのバス路線や運行状況は限られ、変更されることがあります。観光地へ向かう前に運行状況とレンタカー・タクシー・ホテル送迎を確認しましょう。'],
      ['사이판에서도 식당 서비스에 팁을 주는 관행이 있습니다. 계산서의 서비스료를 확인하고 팁 여부를 정하세요.', 'Restaurant tipping is customary on Saipan. Check the bill for a service charge before deciding whether to leave a tip.', 'サイパンでも飲食店のサービスにチップを渡す習慣があります。会計にサービス料が含まれているか確認してから判断しましょう。'],
      ['공항에서 시내: 사이판 공항에서 가라판 호텔 지역까지는 차로 20분 안팎입니다. 대중교통이 거의 없어 택시·호텔 셔틀·렌터카를 이용합니다.', 'Airport to city: Saipan\'s airport is about 20 minutes by car from the Garapan hotels; there is almost no public transport, so use taxis, hotel shuttles or rental cars.', '空港から市内へ：サイパン空港からガラパンのホテル街まで車で20分ほどです。公共交通はほとんどないため、タクシー・ホテルのシャトル・レンタカーを使います。'],
    ],
  },
  'san-francisco': {
    h: [
      ['골든게이트 브리지', 'Golden Gate Bridge', 'ゴールデンゲートブリッジ', '걸어서나 자전거로 건너볼 수 있는 붉은 현수교입니다.', 'The red suspension bridge you can walk or cycle across.', '歩いても自転車でも渡れる赤い吊り橋です。'],
      ['알카트라즈 섬', 'Alcatraz Island', 'アルカトラズ島', '옛 연방 교도소 섬. 공식 운항사 배편은 일찍 매진되는 편입니다.', 'The former federal prison island; official ferries sell out early.', '旧連邦刑務所の島。公式フェリーは早く売り切れがちです。'],
      ['케이블카', 'Cable cars', 'ケーブルカー', '가파른 언덕길을 오르내리는 옛 케이블카 자체가 명물입니다.', 'Riding the historic cable cars up the steep hills is an attraction itself.', '急な坂を上り下りする昔ながらのケーブルカーそのものが名物です。'],
      ['피셔맨스 워프', 'Fisherman’s Wharf', 'フィッシャーマンズ・ワーフ', '부두를 따라 해산물 노점과 피어 39가 모인 거리로, 바다사자를 볼 수 있습니다.', 'The waterfront of seafood stands and Pier 39, where sea lions lounge.', '埠頭に沿ってシーフードの屋台やピア39が並び、アシカも見られます。'],
      ['페리 빌딩', 'Ferry Building', 'フェリービルディング', '시계탑이 있는 옛 페리 터미널로, 안쪽 마켓에 지역 식재료 가게가 모여 있습니다.', 'The clock-towered old ferry terminal, now a market hall of local food producers.', '時計塔のある旧フェリーターミナルで、中のマーケットに地元の食材店が集まります。'],
    ],
    t: [
      ['여름에도 안개와 바람으로 쌀쌀한 날이 많아 겉옷이 필요합니다.', 'Fog and wind make even summer days chilly; bring a jacket.', '夏でも霧と風で肌寒い日が多いので、上着が必要です。'],
      ['식당 메뉴 가격에는 판매세와 팁이 빠져 있고, 일부 식당은 직원 복지 부담금을 따로 붙입니다.', 'Menu prices exclude tax and tip, and some restaurants add a staff-benefit surcharge.', 'メニュー価格に税とチップは含まれず、従業員福利の追加料金を加える店もあります。'],
      ['공항에서 시내: SFO 국제선 터미널의 BART역에서 열차를 타면 갈아타지 않고 다운타운(파월 스트리트 등)까지 갑니다.', 'Airport to city: BART from the station at SFO\'s International Terminal runs straight to downtown stops such as Powell Street.', '空港から市内へ：SFO国際線ターミナルのBART駅から乗り換えなしでダウンタウン(パウエル・ストリートなど)へ行けます。'],
      ['Muni 버스와 지하철은 탈 때 Clipper 카드나 비접촉 은행 카드를 태그해 결제하고, 버스에서 현금을 내면 기사가 환승표를 줍니다. 내릴 때까지 결제 증빙을 갖고 있어야 하며, 없으면 검표 때 과태료가 나옵니다. 케이블카는 요금 체계가 따로입니다.', 'On Muni buses and Metro, tap a Clipper card or a contactless bank card as you board; paying cash on a bus gets a paper transfer from the driver. Keep proof of payment until you leave, as inspectors can cite riders without it. Cable cars are priced separately.', 'Muniのバスと地下鉄は乗車時にClipperカードかタッチ決済の銀行カードをかざして支払い、バスで現金を払うと運転手が乗車証を渡します。降車まで支払いの証明を携帯しないと、検札で違反切符の対象になります。ケーブルカーは運賃体系が別です。'],
    ],
  },
  'siem-reap': {
    h: [
      ['앙코르와트', 'Angkor Wat', 'アンコール・ワット', '세계에서 가장 큰 종교 건축물로 알려진 사원. 일출을 보려고 새벽부터 찾는 방문객이 많습니다.', 'recognized as the world\'s largest religious structure. Many visitors arrive before dawn to watch the sunrise.', '世界最大の宗教建築物として知られる寺院。日の出を見るため夜明け前から多くの人が訪れます。'],
      ['바이욘 사원', 'Bayon', 'バイヨン寺院', '앙코르톰 안에 미소 짓는 거대한 얼굴 조각이 가득한 사원입니다.', 'Inside Angkor Thom, a temple of giant smiling stone faces.', 'アンコール・トム内の、微笑む巨大な顔の彫刻が並ぶ寺院です。'],
      ['따프롬', 'Ta Prohm', 'タ・プローム', '거대한 나무뿌리가 유적을 감싸고 있는 사원입니다.', 'A temple wrapped in the roots of giant trees.', '巨大な木の根が遺跡を覆う寺院です。'],
    ],
    t: [
      ['앙코르 유적 1일권은 사진 없이 발급되지만 3일권·7일권은 본인 확인용 사진이 필요합니다. 입장할 때 각자의 유효한 티켓을 제시하세요.', 'Angkor\'s one-day pass does not require a photo, but the three- and seven-day passes require one for identification. Each visitor should present a valid ticket at entry.', 'アンコール遺跡の1日券には写真が不要ですが、3日券・7日券には本人確認用の写真が必要です。入場時は各自の有効なチケットを提示してください。'],
      ['유적 사원 안에서는 어깨와 무릎을 가리는 옷을 입어야 합니다.', 'Cover shoulders and knees inside the temples.', '寺院内では肩と膝を隠す服装が必要です。'],
    ],
  },
};
