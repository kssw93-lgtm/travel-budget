/** 도시 가이드 초안 6 (Claude 초안, 금액 없음) — 형식은 city-guides-1.ts 와 같다 */
import type { Compact } from './city-guides-1';

export const NOTES_6: Record<string, Compact> = {
  'da-nang': {
    h: [
      ['미케 비치', 'My Khe Beach', 'ミーケー・ビーチ', '시내 바로 앞의 긴 모래 해변입니다.', 'A long sandy beach right next to the city.', '市内のすぐ前に広がる長い砂浜です。'],
      ['바나힐', 'Ba Na Hills', 'バーナーヒルズ', '긴 케이블카로 오르는 산 위 테마파크. 거대한 손 모양의 골든 브리지가 유명합니다.', 'A mountaintop park reached by cable car, famous for the Golden Bridge held by giant hands.', '長いロープウェイで登る山上のテーマパーク。巨大な手のゴールデンブリッジが有名です。'],
      ['호이안 구시가지', 'Hoi An Ancient Town', 'ホイアン旧市街', '차로 가까운 옛 무역항. 저녁에 등불이 켜진 거리가 아름답습니다.', 'A nearby old trading port, beautiful when the lanterns light up at dusk.', '車で近い古い貿易港。夕方、灯籠がともる街並みが美しいです。'],
      ['오행산(마블 마운틴)', 'Marble Mountains', '五行山(マーブルマウンテン)', '대리석 바위산 다섯 봉우리에 동굴 사원과 전망대가 있습니다. 다낭과 호이안 사이에 있습니다.', 'Five marble hills with cave pagodas and lookouts, between Da Nang and Hoi An.', '大理石の五つの岩山に洞窟寺院や展望台があります。ダナンとホイアンの間にあります。'],
      ['용다리', 'Dragon Bridge', 'ドラゴン橋', '한강을 가로지르는 용 모양 다리로, 주말 등 정해진 밤에 용 머리에서 불과 물을 뿜는 쇼가 열립니다.', 'A dragon-shaped bridge over the Han River that breathes fire and water on set nights, mainly weekends.', 'ハン川に架かる竜の形の橋で、週末など決まった夜に竜の頭から火と水を噴くショーがあります。'],
    ],
    t: [
      ['주말 밤 용다리(드래곤 브리지)에서 불과 물을 뿜는 쇼가 열립니다.', 'On weekend nights the Dragon Bridge breathes fire and water.', '週末の夜、ドラゴンブリッジで火と水を噴くショーがあります。'],
      ['그랩카처럼 앱에 확정 요금이 표시되는 차량 호출 서비스를 쓰면 흥정할 필요가 없습니다. 그랩택시는 미터 요금이 적용될 수 있습니다.', 'With ride-hailing services such as GrabCar that show a fixed fare in the app, there is no need to haggle. GrabTaxi may use a metered fare.', 'GrabCarのようにアプリで確定運賃が表示される配車サービスなら、料金交渉は不要です。GrabTaxiはメーター料金になる場合があります。'],
      ['다낭공항을 경유하는 12번 시내버스가 시내 여러 지역을 연결합니다. 공항 안내에서 최신 노선과 운행 시간을 확인하세요.', 'City bus route 12 serves Da Nang Airport and connects it with several parts of the city. Check the airport’s latest route and schedule information.', 'ダナン空港には市内各地を結ぶ12番市内バスが乗り入れます。空港の最新案内で経路と運行時間を確認しましょう。'],
      ['바나힐 기본 입장권은 비거주자 기준 키 1~1.4m 어린이와 70세 초과 고령자가 ₫800,000이고, 키 1m 미만은 무료입니다. 2026년에는 매표소에서 3일권으로 업그레이드하고 첫 입장 전에 얼굴 인식을 등록하면 3일 연속 케이블카를 이용할 수 있습니다.', 'For non-residents, the basic Ba Na Hills ticket is ₫800,000 for children 1–1.4 m tall and visitors over 70, and free for children under 1 m. In 2026, upgrade to a 3-day ticket at the ticket office and register face ID before first entry to use the cable car on 3 consecutive days.', 'バーナーヒルズの基本入場券は、非居住者の場合、身長1〜1.4mの子どもと70歳超の方は₫800,000、身長1m未満は無料です。2026年はチケット売り場で3日券にアップグレードし、初回入場前に顔認証を登録すると、3日連続でロープウェイを利用できます。'],
    ],
  },
  taipei: {
    h: [
      ['타이베이 101', 'Taipei 101', '台北101', '시내 어디서나 보이는 초고층 빌딩. 전망대와 거대한 댐퍼가 볼거리입니다.', 'The skyscraper visible across the city, with an observatory and giant damper ball.', '市内どこからでも見える超高層ビル。展望台と巨大なダンパーが見どころです。'],
      ['고궁박물원', 'National Palace Museum', '故宮博物院', '중국 황실 소장품을 모은 박물관입니다.', 'Treasures from the Chinese imperial collection.', '中国皇室の収蔵品を集めた博物館です。'],
      ['스린 야시장', 'Shilin Night Market', '士林夜市', '타이베이에서 가장 큰 야시장 중 하나입니다.', 'One of Taipei’s largest night markets.', '台北最大級の夜市の一つです。'],
      ['중정기념당', 'Chiang Kai-shek Memorial Hall', '中正紀念堂', '흰 벽과 파란 지붕의 대형 기념관으로, 정시마다 열리는 위병 교대식을 볼 수 있습니다.', 'A vast white-and-blue memorial hall where the guard changes on the hour.', '白い壁と青い屋根の大きな記念堂で、毎正時に衛兵交代式が見られます。'],
      ['룽산쓰(용산사)', 'Longshan Temple', '龍山寺', '1738년에 세워진 타이베이의 대표 사원으로, 현지인이 향을 올리며 기도하는 모습을 가까이서 볼 수 있습니다.', 'Taipei’s best-known temple, founded in 1738, where locals come to pray among the incense.', '1738年創建の台北を代表する寺院で、地元の人がお香を手に祈る姿を間近で見られます。'],
    ],
    t: [
      ['지하철(MRT) 안에서는 물을 포함해 먹고 마시는 것이 금지되어 벌금이 있습니다.', 'Eating and drinking, even water, is banned on the MRT and fined.', 'MRT車内では水も含め飲食禁止で、罰金があります。'],
      ['지우펀·스펀 등 근교 마을은 버스와 기차로 하루에 묶어 다녀오는 여행자가 많습니다.', 'Many combine Jiufen and Shifen in a day by bus and train.', '九份や十分など近郊の町はバスと電車で1日にまとめて回る人が多いです。'],
      ['공항에서 시내: 타오위안 공항에서는 공항 MRT 직통열차로 타이베이역까지 갑니다. 쑹산 공항은 시내 안에 있어 MRT 원후선(갈색 노선)으로 바로 연결됩니다.', 'Airport to city: from Taoyuan, the Airport MRT express runs to Taipei Main Station. Songshan Airport sits inside the city on the Wenhu (brown) MRT line.', '空港から市内へ：桃園空港からは空港MRTの直達車で台北駅へ行けます。松山空港は市内にあり、MRT文湖線(茶色)ですぐです。'],
      ['도시 간 이동: 타이베이역에서 고속철(HSR)을 타면 타이중 1시간 안팎, 가오슝 쭤잉역 1시간 반~2시간입니다.', 'Between cities: the High Speed Rail from Taipei Main Station reaches Taichung in about an hour and Kaohsiung\'s Zuoying in 1.5–2 hours.', '都市間の移動：台北駅から台湾高速鉄道で台中まで約1時間、高雄の左営まで1時間半～2時間です。'],
      ['타오위안 공항 MRT 직통차는 타이베이역에서 제1터미널까지 35분, 제2터미널까지 39분 걸립니다. 타이베이역에서는 출발 180분 전까지 무료 시내 체크인을 할 수 있고 운영 시간은 오전 6시부터 오후 9시 30분까지입니다. 짐을 부치면 공항에서는 보안검색만 받으면 됩니다.', 'The Taoyuan Airport MRT express takes about 35 minutes from Taipei Main Station to Terminal 1 and 39 minutes to Terminal 2. At Taipei Main Station you can check bags in for free up to 180 minutes before departure, from 6 a.m. to 9:30 p.m.; with bags checked, only security remains at the airport.', '桃園空港MRTの直達車は台北駅から第1ターミナルまで約35分、第2ターミナルまで約39分です。台北駅では出発の180分前まで無料の市内チェックインができ、利用時間は午前6時から午後9時30分までです。荷物を預ければ、空港では保安検査だけを受ければ済みます。'],
    ],
  },
  singapore: {
    h: [
      ['가든스 바이 더 베이', 'Gardens by the Bay', 'ガーデンズ・バイ・ザ・ベイ', '해가 진 뒤 거대한 인공 나무(슈퍼트리) 숲에서 빛과 음악 쇼 「가든 랩소디」가 매일 무료로 열립니다.', 'After dusk the Supertree Grove hosts Garden Rhapsody, a free nightly light-and-sound show.', '日没後、スーパーツリー・グローブで光と音のショー「ガーデン・ラプソディ」が毎日無料で開かれます。'],
      ['마리나 베이', 'Marina Bay', 'マリーナ・ベイ', '마리나 베이 샌즈와 멀라이언 공원이 모인 항만 지역입니다.', 'The bay with Marina Bay Sands and the Merlion.', 'マリーナベイ・サンズとマーライオンが集まる湾岸エリアです。'],
      ['호커 센터', 'Hawker centres', 'ホーカーセンター', '치킨라이스·락사 등 싱가포르 음식을 저렴하게 맛볼 수 있는 음식점 구역입니다.', 'Hawker food halls for affordable Singaporean dishes such as chicken rice and laksa.', 'チキンライスやラクサなどシンガポール料理を手頃に味わえる屋台街です。'],
      ['센토사 섬', 'Sentosa', 'セントーサ島', '해변과 테마파크, 수족관이 모인 리조트 섬으로 시내에서 모노레일·케이블카로 쉽게 갑니다.', 'A resort island of beaches, theme parks and an aquarium, reached easily by monorail or cable car.', 'ビーチやテーマパーク、水族館が集まるリゾートの島で、市内からモノレールやケーブルカーで気軽に行けます。'],
      ['싱가포르 보타닉 가든', 'Singapore Botanic Gardens', 'シンガポール植物園', '유네스코 세계유산인 열대 식물원으로, 국립 난초 정원이 유명합니다.', 'A UNESCO-listed tropical garden best known for its National Orchid Garden.', '世界遺産の熱帯植物園で、国立ラン園が有名です。'],
    ],
    t: [
      ['호커 센터에서는 휴지 한 묶음을 자리에 올려 두면 자리를 맡았다는 표시입니다.', 'A packet of tissues on a hawker-centre seat means it is taken.', 'ホーカーセンターで席にティッシュを置くのは「席取り」の印です。'],
      ['지하철·버스는 비접촉 카드로 바로 탈 수 있고, 차 안 음식물 섭취는 금지입니다.', 'Tap a contactless card on trains and buses; eating and drinking on board is banned.', '電車・バスはタッチ決済で乗れ、車内での飲食は禁止です。'],
      ['창이공항 MRT역은 제2·3터미널과 바로 연결됩니다. 시내 방면은 타나메라역에서 동서선, 엑스포역에서 다운타운선으로 갈아타세요. 제1터미널은 연결통로를, 제4터미널은 무료 셔틀을 이용해 MRT역이 있는 터미널로 이동합니다.', 'Changi Airport MRT Station connects directly to Terminals 2 and 3. For the city, transfer to the East–West Line at Tanah Merah or the Downtown Line at Expo. From Terminal 1 use the link bridge; from Terminal 4 take the free shuttle to a terminal with MRT access.', 'チャンギ空港MRT駅は第2・3ターミナルに直結しています。市内方面はタナメラ駅で東西線、エクスポ駅でダウンタウン線に乗り換えます。第1ターミナルからは連絡橋、第4ターミナルからは無料シャトルでMRT駅のあるターミナルへ移動します。'],
      ['제4터미널과 MRT가 연결된 터미널 사이의 무료 셔틀은 제4터미널 도착층 버스 라운지와 제2터미널 도착 픽업 구역에서 탈 수 있습니다. 셔틀 승강장 표지를 따라가세요.', 'The free shuttle between Terminal 4 and the MRT-connected terminals boards at the Terminal 4 Arrival Bus Lounge and Terminal 2 Arrival Pick-up area. Follow the shuttle signs.', '第4ターミナルとMRT接続ターミナル間の無料シャトルは、第4ターミナル到着階のバスラウンジと第2ターミナル到着ピックアップエリアから乗車できます。シャトルの案内表示に従ってください。'],
    ],
  },
  london: {
    h: [
      ['대영박물관', 'British Museum', '大英博物館', '로제타석 등 세계 유물을 모은 박물관. 상설 전시는 무료입니다.', 'World treasures including the Rosetta Stone; the permanent collection is free.', 'ロゼッタ・ストーンなど世界の遺物を集めた博物館。常設展は無料です。'],
      ['런던 타워', 'Tower of London', 'ロンドン塔', '왕관 보석이 보관된 옛 요새입니다.', 'The old fortress that guards the Crown Jewels.', '王冠の宝石が保管されている古い要塞です。'],
      ['버로우 마켓', 'Borough Market', 'バラ・マーケット', '먹거리 노점과 식재료 가게가 모인 오래된 시장입니다.', 'A historic market of food stalls and producers.', '屋台や食材店が集まる歴史ある市場です。'],
      ['웨스트민스터 사원', 'Westminster Abbey', 'ウェストミンスター寺院', '대관식과 왕실 결혼식이 열려 온 고딕 사원으로, 국회의사당·빅벤과 함께 둘러봅니다.', 'The Gothic abbey of coronations and royal weddings, next to Parliament and Big Ben.', '戴冠式や王室の結婚式が行われてきたゴシック様式の寺院で、国会議事堂やビッグ・ベンと一緒に巡れます。'],
      ['코벤트 가든', 'Covent Garden', 'コヴェント・ガーデン', '옛 청과 시장 건물에 상점·식당이 모여 있고 거리 공연이 자주 열리는 웨스트엔드의 광장입니다.', 'A West End piazza where the old market hall is full of shops and cafés and street performers draw crowds.', '旧青果市場の建物に店やレストランが集まり、大道芸もよく見られるウエストエンドの広場です。'],
    ],
    t: [
      ['런던 대중교통의 하루·월~일 주간 요금 상한을 받으려면 매번 같은 비접촉 카드·기기 또는 Oyster를 사용하세요. 지하철·철도는 승하차 때 모두 태그하고, 버스·트램은 탈 때만 태그합니다. 휴대전화와 실물 카드는 별도 결제수단입니다.', 'To get London’s daily or Monday–Sunday weekly fare cap, use the same contactless card/device or Oyster for every trip. Tap in and out on rail services; buses and trams require tap-in only. A phone and its physical card count as separate payment methods.', 'ロンドンの1日・月曜から日曜までの週運賃上限を適用するには、毎回同じタッチ決済カード・端末またはOysterを使います。地下鉄・鉄道は乗車・降車時にタッチし、バス・トラムは乗車時のみタッチします。スマートフォンと実物のカードは別の支払手段として扱われます。'],
      ['대영박물관의 상설 전시와 일반 입장은 무료이며, 특별 전시·일부 행사는 별도 유료입니다. 입장 방식과 예약 필요 여부는 방문 전에 공식 안내에서 확인하세요.', 'General admission and the British Museum’s permanent galleries are free; special exhibitions and some events are ticketed separately. Check the official visit page for current entry arrangements before you go.', '大英博物館の一般入場と常設展示は無料で、特別展や一部イベントは別料金です。入場方法や予約の要否は来館前に公式案内で確認してください。'],
      ['히스로공항은 엘리자베스선·피카딜리선·히스로 익스프레스가 각 터미널을 운행하고 T2·T3 철도역은 두 터미널 사이에 있습니다. 개트윅은 사우스 터미널에 철도역이 있고 노스 터미널은 무료 셔틀로 연결됩니다. 스탠스테드는 역이 터미널 바로 아래에, 루턴은 터미널에서 Luton DART를 타고 Parkway역에서 철도로 환승합니다. 런던 시티는 엘리베이터로 DLR 승강장에 연결되고, 사우스엔드역은 터미널에서 약 100걸음입니다. 아래에서 이용 공항과 숙소 동네를 골라 지도에서 경로와 승차 위치를 확인하세요.', 'London’s airport route depends on where you land. At Heathrow, the Elizabeth line, Piccadilly line and Heathrow Express serve the airport; the T2/3 rail station is between those terminals. Gatwick’s train station is at the South Terminal; use the free shuttle from North. Stansted’s rail station is directly below its terminal. From Luton, take the Luton DART to Luton Airport Parkway and transfer to a train. London City Airport’s DLR platforms are linked to the terminal by lift. Southend’s station is about 100 steps from the terminal. Choose your airport and stay area below to open route and boarding-point maps.', 'ロンドンは到着空港によって市内への乗車場所が異なります。ヒースローではエリザベス線・ピカデリー線・ヒースロー・エクスプレスが各ターミナルに乗り入れ、T2・T3の鉄道駅は両ターミナルの間にあります。ガトウィックの鉄道駅はサウスターミナルにあり、ノースターミナルから無料シャトルで移動できます。スタンステッドの鉄道駅はターミナル直下です。ルートンではLuton DARTでLuton Airport Parkwayへ行き、鉄道に乗り換えます。ロンドン・シティ空港はターミナルからエレベーターでDLRホームに接続し、サウスエンドの駅はターミナルから約100歩です。下で利用空港と宿泊エリアを選び、地図でルートと乗り場を確認してください。'],
      ['대영박물관은 12월 24~26일 휴관하며, 일부 전시실은 별도 공지로 닫힐 수 있으니 방문 전 운영사 안내를 확인하세요.', 'The British Museum closes on 24–26 December, and individual galleries may close separately; check the museum’s visitor updates before your visit.', '大英博物館は12月24日〜26日が休館日です。展示室ごとの臨時休室もあるため、来館前に公式案内を確認してください。'],
      ['런던은 첫 방문이라면 지역별로 명소를 묶으세요. 웨스트민스터와 사우스뱅크, 대영박물관·코벤트가든·웨스트엔드, 런던 타워·버러 마켓을 각각 같은 날 둘러보면 이동을 줄일 수 있습니다. 그리니치는 반나절 일정으로 따로 두고, 시간 지정 입장 명소와 공연은 날짜를 먼저 정한 뒤 예약 가능 여부를 확인하세요.', 'For a first London visit, group sights by area: Westminster with the South Bank; the British Museum with Covent Garden and the West End; and the Tower of London with Borough Market. Set aside a separate half-day for Greenwich, and check timed-entry and show availability before fixing your dates.', '初めてのロンドン旅行では、エリアごとに名所をまとめましょう。ウェストミンスターとサウスバンク、大英博物館・コヴェントガーデン・ウエストエンド、ロンドン塔・バラ・マーケットをそれぞれ同じ日に巡ると移動を抑えられます。グリニッジは半日ほど別に確保し、時間指定の施設や公演は日程を決める前に予約状況を確認してください。'],
    ],
  },
  cebu: {
    h: [
      ['막탄 섬 해변', 'Mactan Island beaches', 'マクタン島のビーチ', '공항이 있는 섬으로 리조트와 아일랜드 호핑 출발지가 모여 있습니다.', 'The airport island, home to resorts and island-hopping departures.', '空港がある島で、リゾートとアイランドホッピングの拠点です。'],
      ['산토 니뇨 성당·마젤란 십자가', 'Basilica del Santo Niño and Magellan’s Cross', 'サント・ニーニョ教会とマゼラン・クロス', '필리핀 가톨릭 역사가 시작된 곳입니다.', 'Where Philippine Catholic history began.', 'フィリピンのカトリックの歴史が始まった場所です。'],
      ['오슬롭·모알보알', 'Oslob and Moalboal', 'オスロブ・モアルボアル', '남쪽 해안의 고래상어·정어리 떼 스노클링으로 유명한 곳입니다.', 'Southern coast spots famous for whale sharks and sardine runs.', '南の海岸で、ジンベエザメやイワシの群れのシュノーケリングが有名です。'],
      ['산 페드로 요새', 'Fort San Pedro', 'サン・ペドロ要塞', '스페인 식민지 시대에 지어진 필리핀에서 가장 작고 오래된 요새로, 마젤란 십자가와 가깝습니다.', 'The Philippines\' smallest and oldest Spanish fort, close to Magellan\'s Cross.', 'スペイン統治時代に築かれたフィリピン最小・最古の要塞で、マゼランクロスの近くです。'],
      ['톱스 더 서클 전망대', 'TOPS The Circle viewpoint', 'トップス・ザ・サークル展望台', '부사이 산지에 있는 전망 명소로 세부 시와 주변 산을 360도로 조망할 수 있습니다. IT 파크 교통 터미널에서 셔틀버스를 이용할 수 있습니다.', 'A Busay hilltop viewpoint with 360-degree views of Cebu City and the surrounding mountains. A shuttle is available from the IT Park transport terminal.', 'ブサイの高台にある展望スポットで、セブ市と周辺の山々を360度見渡せます。ITパークの交通ターミナルからシャトルを利用できます。'],
    ],
    t: [
      ['막탄과 세부 시내 사이는 다리가 막히는 시간이 많아 이동 시간을 넉넉히 잡으세요.', 'The bridges between Mactan and Cebu City jam often; allow extra time.', 'マクタン島とセブ市内を結ぶ橋は渋滞しやすいので、時間に余裕を。'],
      ['남부 투어는 새벽에 출발하는 경우가 많아 전날 일찍 쉬는 것이 좋습니다.', 'Southern tours often leave before dawn; rest early the night before.', '南部ツアーは早朝出発が多いので、前日は早めに休みましょう。'],
      ['공항에서 시내: 막탄-세부 공항에서는 택시나 차량 호출로 막탄 리조트나 세부 시내로 갑니다. 다리를 건너는 세부 시내 방면은 막히는 시간이 많습니다.', 'Airport to city: from Mactan–Cebu Airport take a taxi or ride-hail to the Mactan resorts or Cebu City; traffic over the bridges into the city is often heavy.', '空港から市内へ：マクタン・セブ空港からはタクシーや配車サービスでマクタンのリゾートやセブ市内へ向かいます。橋を渡る市内方面は渋滞しがちです。'],
    ],
  },
  honolulu: {
    h: [
      ['와이키키 해변', 'Waikiki Beach', 'ワイキキ・ビーチ', '서핑 강습과 해변 산책으로 유명한 하와이 대표 해변입니다.', 'Hawaii’s signature beach for surf lessons and strolling.', 'サーフィンレッスンと散歩で有名なハワイを代表するビーチです。'],
      ['다이아몬드 헤드', 'Diamond Head', 'ダイヤモンドヘッド', '분화구 정상까지 걸어 올라가는 트레킹 코스. 입장 예약이 필요합니다.', 'A crater summit hike that requires an advance entry reservation.', '火口の頂上まで歩くトレッキング。入場予約が必要です。'],
      ['진주만', 'Pearl Harbor', 'パールハーバー', '태평양 전쟁의 역사를 볼 수 있는 기념관이 모인 곳입니다.', 'Memorials to the Pacific War.', '太平洋戦争の歴史を伝える記念館が集まる場所です。'],
      ['이올라니 궁전', 'ʻIolani Palace', 'イオラニ宮殿', '하와이 왕국의 왕궁으로, 미국에 있는 유일한 왕궁입니다. 가이드·오디오 투어로 내부를 봅니다.', 'The royal palace of the Hawaiian Kingdom — the only one in the US — seen on guided or audio tours.', 'ハワイ王国の王宮で、アメリカにある唯一の宮殿です。ガイドや音声ツアーで内部を見学できます。'],
      ['알라모아나 센터', 'Ala Moana Center', 'アラモアナセンター', '와이키키 근처의 대형 야외 쇼핑몰로, 푸드코트와 다양한 상점이 모여 있습니다.', 'A huge open-air mall near Waikiki with a big food court and shops.', 'ワイキキ近くの大型屋外ショッピングモールで、フードコートや多様な店が集まります。'],
    ],
    t: [
      ['하나우마 베이 스노클링은 예약제이며 화요일 등 휴무일이 있으니 미리 확인하세요.', 'Hanauma Bay snorkelling needs a reservation and has closing days; check ahead.', 'ハナウマ湾のシュノーケリングは予約制で休業日もあるので事前に確認を。'],
      ['산호초 보호를 위해 하와이 기준에 맞는 선크림을 쓰는 것이 권장됩니다.', 'Use reef-safe sunscreen that meets Hawaii’s rules.', 'サンゴ保護のため、ハワイの基準に合う日焼け止めが推奨されます。'],
      ['공항에서 시내: 다니엘 K. 이노우에 공항에서 와이키키까지는 택시·셔틀·렌터카가 일반적이고, 시내버스(TheBus)는 큰 짐을 실을 수 없으니 주의하세요.', 'Airport to city: taxis, shuttles and rental cars are the usual way to Waikiki; TheBus city buses don\'t allow large luggage.', '空港から市内へ：ダニエル・K・イノウエ空港からワイキキへはタクシー・シャトル・レンタカーが一般的です。市バス(TheBus)には大きな荷物を持ち込めないので注意。'],
    ],
  },
  interlaken: {
    h: [
      ['융프라우요흐', 'Jungfraujoch', 'ユングフラウヨッホ', '산악 열차로 오르는 해발 높은 전망대와 빙하입니다.', 'A high-altitude viewpoint and glacier reached by mountain railway.', '登山鉄道で上る高所の展望台と氷河です。'],
      ['하더 쿨름', 'Harder Kulm', 'ハーダー・クルム', '푸니쿨라로 오르는 전망대. 두 호수와 알프스가 보입니다.', 'A funicular viewpoint over both lakes and the Alps.', 'ケーブルカーで上る展望台。2つの湖とアルプスが見えます。'],
      ['툰·브리엔츠 호수', 'Lakes Thun and Brienz', 'トゥーン湖・ブリエンツ湖', '유람선을 타고 호숫가 마을을 둘러볼 수 있습니다.', 'Cruise boats call at lakeside villages.', '遊覧船で湖畔の村を巡れます。'],
      ['쉬니게 플라테', 'Schynige Platte', 'シーニゲ・プラッテ', '톱니바퀴 열차로 올라가는 전망 고원으로, 고산 식물원과 아이거·묀히·융프라우 조망이 있습니다. 여름 시즌에만 운행합니다.', 'A cogwheel-railway viewpoint with an alpine garden and views of the Eiger, Mönch and Jungfrau; summer only.', '登山鉄道で上る展望台で、高山植物園とアイガー・メンヒ・ユングフラウの眺めがあります。夏季のみ運行。'],
      ['그린델발트 피르스트', 'Grindelwald First', 'グリンデルワルト・フィルスト', '곤돌라로 올라 절벽에 매달린 \'클리프 워크\'와 바흐알프 호수 하이킹을 즐길 수 있습니다.', 'Reached by gondola, with the First Cliff Walk and the hike to Bachalpsee lake.', 'ゴンドラで上り、断崖のクリフウォークやバッハアルプ湖へのハイキングを楽しめます。'],
    ],
    t: [
      ['높은 산은 날씨가 빨리 바뀌니 출발 전 산 정상 실시간 화면을 확인하세요.', 'Mountain weather changes fast; check the summit webcams before you go.', '山の天気は変わりやすいので、出発前に山頂のライブカメラを確認しましょう。'],
      ['스위스 트래블 패스나 지역 할인 카드가 산악 열차 요금을 줄여 주는 경우가 많습니다.', 'Swiss Travel Pass or regional cards often reduce mountain railway fares.', 'スイストラベルパスや地域割引カードで登山鉄道が安くなることが多いです。'],
      ['공항에서 시내: 취리히 공항역에서 열차를 타면 보통 베른에서 갈아타 인터라켄까지 2시간 남짓입니다.', 'Airport to city: trains from Zurich Airport reach Interlaken in a little over two hours, usually changing in Bern.', '空港から市内へ：チューリッヒ空港駅から列車で、ふつうベルンで乗り換えてインターラーケンまで2時間あまりです。'],
    ],
  },
  kobe: {
    h: [
      ['기타노이진칸', 'Kitano Ijinkan', '北野異人館', '개항기 외국인이 살던 서양식 저택들이 모인 언덕 동네입니다.', 'A hillside district of Western-style houses from the port-opening era.', '開港期に外国人が住んだ洋館が集まる坂の街です。'],
      ['메리켄 파크·하버랜드', 'Meriken Park and Harborland', 'メリケンパーク・ハーバーランド', '포트 타워가 보이는 항구 공원과 쇼핑 지역입니다.', 'The harbour park and shopping area by Port Tower.', 'ポートタワーが見える港の公園とショッピングエリアです。'],
      ['롯코산·누노비키 허브원', 'Mount Rokko and Nunobiki Herb Gardens', '六甲山・布引ハーブ園', '로프웨이로 오르는 정원과 야경 명소입니다.', 'Ropeway rides up to gardens and night views.', 'ロープウェイで上る庭園と夜景の名所です。'],
      ['난킨마치(차이나타운)', 'Nankinmachi (Chinatown)', '南京町', '만두와 군것질 노점이 모인 고베의 차이나타운으로, 걸으며 먹기 좋습니다.', 'Kobe’s Chinatown, packed with dumpling and snack stalls for eating on the go.', '点心や食べ歩きの屋台が集まる神戸の中華街です。'],
      ['이쿠타 신사', 'Ikuta Shrine', '生田神社', '산노미야 번화가 한가운데 있는 오래된 신사로, 「고베」라는 지명의 유래와 이어진 곳입니다.', 'An ancient shrine in the heart of Sannomiya, linked to the origin of the name Kobe.', '三宮の繁華街の中心にある古い神社で、「神戸」の地名の由来ともつながる場所です。'],
    ],
    t: [
      ['고베규는 인증을 받은 소고기만 이름을 쓸 수 있어, 가게에 인증서가 걸려 있는지 보면 좋습니다.', 'Only certified beef may be called Kobe beef; look for the certificate in shops.', '神戸ビーフは認定牛だけが名乗れるので、店の認定証を確認しましょう。'],
      ['오사카에서 전철로 30분 남짓이라 당일치기로 다녀오는 여행자가 많습니다.', 'About 30 minutes by train from Osaka, so many visit as a day trip.', '大阪から電車で30分ほどなので、日帰りで訪れる人が多いです。'],
      ['공항에서 시내: 고베 공항에서는 포트라이너로 산노미야까지 20분 안팎입니다. 간사이 공항에 내렸다면 고베-간사이 공항 베이 셔틀(배)로 바다를 건너 고베 공항으로 갈 수도 있습니다.', 'Airport to city: the Port Liner runs from Kobe Airport to Sannomiya in about 20 minutes. From Kansai Airport, the Kobe–Kansai Airport Bay Shuttle ferry crosses to Kobe Airport.', '空港から市内へ：神戸空港からポートライナーで三宮まで20分ほどです。関西空港からは神戸－関空ベイ・シャトル(船)で海を渡って神戸空港へ行く方法もあります。'],
    ],
  },
  hiroshima: {
    h: [
      ['평화기념공원·원폭 돔', 'Peace Memorial Park and Atomic Bomb Dome', '平和記念公園・原爆ドーム', '원폭의 기억을 전하는 공원과 자료관입니다.', 'The park and museum that preserve the memory of the atomic bombing.', '原爆の記憶を伝える公園と資料館です。'],
      ['미야지마 이쓰쿠시마 신사', 'Itsukushima Shrine, Miyajima', '宮島・厳島神社', '바다 위에 선 붉은 도리이로 유명한 섬의 신사입니다.', 'The island shrine famous for its red torii standing in the sea.', '海の上に立つ朱色の鳥居で有名な島の神社です。'],
      ['히로시마성', 'Hiroshima Castle', '広島城', '시내 중심의 해자와 성 외관을 볼 수 있습니다. 천수각은 2026년 3월부터 내부 관람이 중단됐습니다.', 'See the moat and castle exterior in the city centre. The castle keep closed to visitors in March 2026.', '市内中心部で堀と城の外観を見られます。天守は2026年3月に閉城し、内部を見学できません。'],
      ['오코노미무라', 'Okonomimura', 'お好み村', '히로시마식 오코노미야키 가게 20여 곳이 한 건물에 모여 있어 비교해 먹어 보기 좋습니다.', 'Some twenty Hiroshima-style okonomiyaki counters gathered in one building.', '広島風お好み焼きの店が20軒ほど一つの建物に集まり、食べ比べが楽しめます。'],
      ['슛케이엔', 'Shukkeien Garden', '縮景園', '1620년에 조성된 일본 정원으로, 연못을 따라 다리와 찻집이 이어집니다.', 'A Japanese garden laid out in 1620, with bridges and teahouses around a pond.', '1620年に造られた日本庭園で、池に沿って橋や茶室が続きます。'],
    ],
    t: [
      ['미야지마의 도리이는 썰물 때 걸어서 가까이 갈 수 있어 물때표를 확인하면 좋습니다.', 'At low tide you can walk out to the Miyajima torii; check the tide table.', '宮島の鳥居は干潮時に歩いて近づけるので、潮見表を確認しましょう。'],
      ['미야지마에 들어갈 때 방문세가 따로 붙습니다.', 'A visitor tax is charged when you go to Miyajima.', '宮島に渡る際は訪問税がかかります。'],
      ['도시 간 이동: 히로시마역에서 산요 신칸센을 타면 신오사카 1시간 반 안팎, 후쿠오카(하카타) 1시간 남짓입니다. 미야지마는 JR과 페리로 1시간 안팎에 다녀옵니다.', 'Between cities: the Sanyo Shinkansen from Hiroshima reaches Shin-Osaka in about 1.5 hours and Hakata (Fukuoka) in just over an hour; Miyajima is about an hour away by JR and ferry.', '都市間の移動：広島駅から山陽新幹線で新大阪まで1時間半ほど、博多まで1時間あまりです。宮島へはJRとフェリーで1時間ほどです。'],
      ['히로시마공항에서는 리무진버스로 히로시마역 신칸센 출구까지 갈 수 있어요. 운행 시간표는 이용일 기준으로 다시 확인하세요.', 'A limousine bus connects Hiroshima Airport with the Shinkansen Gate at Hiroshima Station. Check the timetable for your travel date.', '広島空港からはリムジンバスで広島駅新幹線口へ行けます。利用日の時刻表を改めて確認しましょう。'],
    ],
  },
  kanazawa: {
    h: [
      ['겐로쿠엔', 'Kenroku-en', '兼六園', '일본 3대 정원으로 꼽히는 사계절 정원입니다.', 'Ranked among Japan’s three great gardens.', '日本三名園に数えられる庭園です。'],
      ['히가시차야 거리', 'Higashi Chaya District', 'ひがし茶屋街', '옛 찻집 건물이 늘어선 거리. 금박 아이스크림이 명물입니다.', 'Old teahouse streets, known for gold-leaf ice cream.', '昔の茶屋が並ぶ通り。金箔ソフトが名物です。'],
      ['오미초 시장', 'Omicho Market', '近江町市場', '해산물 덮밥을 먹을 수 있는 가나자와의 부엌 같은 시장입니다.', "Kanazawa's kitchen, great for seafood bowls.", '海鮮丼が食べられる金沢の台所のような市場です。'],
      ['가나자와 21세기 미술관', '21st Century Museum of Contemporary Art, Kanazawa', '金沢21世紀美術館', '원형 유리 건물의 현대미술관으로, \'수영장\' 작품이 유명합니다. 일부 공간은 무료로 둘러볼 수 있습니다.', 'A circular glass museum of contemporary art, famous for \'The Swimming Pool\'; some areas are free.', '円形ガラス張りの現代美術館で、「スイミング・プール」が有名です。一部エリアは無料で見られます。'],
      ['나가마치 무사 저택 거리', 'Nagamachi Samurai District', '長町武家屋敷跡', '흙담과 수로가 남아 있는 옛 무사 거리로, 일부 저택은 내부를 공개합니다.', 'Old samurai lanes of earthen walls and canals, with some residences open inside.', '土塀と用水が残る武家屋敷跡で、一部の屋敷は内部を公開しています。'],
    ],
    t: [
      ['겨울에는 대게·방어 등 동해 해산물이 제철입니다.', 'Winter is the season for snow crab and yellowtail from the Sea of Japan.', '冬はズワイガニやブリなど日本海の海の幸が旬です。'],
      ['명소가 가까이 모여 있어 시내 주유 버스로 하루에 돌아보기 좋습니다.', 'Sights are close together; the loop bus covers them in a day.', '名所がまとまっているので、市内周遊バスで1日で回れます。'],
      ['도시 간 이동: 도쿄역에서 호쿠리쿠 신칸센을 타면 가나자와까지 2시간 반 안팎입니다. 오사카·교토에서는 특급 선더버드로 쓰루가까지 가서 호쿠리쿠 신칸센으로 갈아탑니다.', 'Between cities: the Hokuriku Shinkansen from Tokyo reaches Kanazawa in about 2.5 hours. From Osaka or Kyoto, take the Thunderbird limited express to Tsuruga and change to the Hokuriku Shinkansen.', '都市間の移動：東京駅から北陸新幹線で金沢まで2時間半ほどです。大阪・京都からは特急サンダーバードで敦賀へ行き、北陸新幹線に乗り換えます。'],
      ['가나자와 시내로 갈 때는 고마쓰공항 버스를 이용할 수 있어요. 가나자와역 서쪽 출구와 고린보 방면 노선의 운행 시간을 확인하세요.', 'You can take a bus from Komatsu Airport toward Kanazawa. Check the schedule for services to Kanazawa Station’s west exit and Korinbo.', '金沢市内へは小松空港からバスを利用できます。金沢駅西口・香林坊方面の運行時間を確認しましょう。'],
    ],
  },
  hakodate: {
    h: [
      ['하코다테산 야경', 'Mount Hakodate night view', '函館山の夜景', '로프웨이로 올라 바다 사이 좁은 땅에 펼쳐진 야경을 봅니다.', 'Ride the ropeway for the night view of the city between two bays.', 'ロープウェイで上り、2つの海に挟まれた街の夜景を眺めます。'],
      ['고료카쿠', 'Goryokaku', '五稜郭', '별 모양 성곽 공원. 옆 타워에서 별 모양이 잘 보입니다.', 'A star-shaped fort park, best seen from the tower next door.', '星形の城郭公園。隣のタワーから星形がよく見えます。'],
      ['하코다테 아침시장', 'Hakodate Morning Market', '函館朝市', '오징어·성게 덮밥 등 해산물 아침 식사로 유명합니다.', 'Famous for seafood breakfasts like squid and sea-urchin bowls.', 'イカやウニ丼など海鮮の朝ごはんで有名です。'],
      ['가네모리 붉은 벽돌 창고', 'Kanemori Red Brick Warehouses', '金森赤レンガ倉庫', '항구 옆 메이지 시대 창고를 개조한 쇼핑·식당가로, 야경이 아름답습니다.', 'Meiji-era harbourside warehouses turned into shops and restaurants, lovely when lit at night.', '港沿いの明治期の倉庫を改装したショッピング・飲食街で、夜のライトアップが美しいです。'],
      ['모토마치 언덕길과 구 하코다테구 공회당', 'Motomachi slopes and Old Public Hall', '元町の坂と旧函館区公会堂', '교회와 서양식 건물이 늘어선 언덕길 지역으로, 하치만자카에서 항구가 내려다보입니다.', 'Hillside streets of churches and Western-style buildings; Hachimanzaka slope looks down to the harbour.', '教会や洋館が並ぶ坂の街で、八幡坂からは港が見下ろせます。'],
    ],
    t: [
      ['야경은 해가 진 직후가 가장 붐비니 시간을 조금 늦추면 여유롭게 볼 수 있습니다.', 'The night view is busiest right after sunset; go a little later for space.', '夜景は日没直後が最も混むので、少し遅らせるとゆっくり見られます。'],
      ['시내 이동은 노면전차가 편합니다.', 'Streetcars are the easy way around town.', '市内の移動は路面電車が便利です。'],
      ['공항에서 시내: 하코다테 공항에서 JR 하코다테역 방면 셔틀버스를 타면 약 20분이고, 고료카쿠 방면 버스도 있습니다.', 'Airport to city: the shuttle bus from Hakodate Airport to JR Hakodate Station takes about 20 minutes; there is also a bus towards Goryokaku.', '空港から市内へ：函館空港からJR函館駅方面のシャトルバスで約20分です。五稜郭方面のバスもあります。'],
      ['도시 간 이동: 도쿄에서 홋카이도 신칸센을 타면 신하코다테호쿠토역까지 4시간 안팎이고, 하코다테 라이너로 갈아타 하코다테역까지 20분 안팎입니다. 삿포로와는 특급으로 3시간 반 이상 걸립니다.', 'Between cities: the Hokkaido Shinkansen from Tokyo reaches Shin-Hakodate-Hokuto in about four hours, then the Hakodate Liner takes about 20 minutes to Hakodate. Sapporo is 3.5+ hours by limited express.', '都市間の移動：東京から北海道新幹線で新函館北斗駅まで約4時間、はこだてライナーに乗り換えて函館駅まで約20分です。札幌とは特急で3時間半以上かかります。'],
    ],
  },
};
