/** 도시 가이드 초안 9 — 겨울 크리스마스 마켓 도시 (Claude 초안, 금액 없음). 형식은 city-guides-1.ts 와 같다 */
import type { Compact } from './city-guides-1';

export const NOTES_9: Record<string, Compact> = {
  dresden: {
    h: [
      ['슈트리첼마르크트', 'Striezelmarkt', 'シュトリーツェルマルクト', '1434년부터 이어진 독일에서 가장 오래된 크리스마스 마켓 중 하나. 대림절 기간 알트마르크트 광장에서 열립니다.', 'One of Germany’s oldest Christmas markets, held since 1434 on the Altmarkt during Advent.', '1434年から続くドイツ最古級のクリスマスマーケット。アドベント期間にアルトマルクト広場で開かれます。'],
      ['프라우엔 교회', 'Frauenkirche', '聖母教会（フラウエン教会）', '전쟁으로 무너졌다가 2005년 다시 지어진 바로크 교회. 돔 전망대에서 구시가지가 내려다보입니다.', 'The Baroque church destroyed in the war and rebuilt in 2005; its dome offers views over the old town.', '戦争で崩れ2005年に再建されたバロック様式の教会。ドームの展望台から旧市街が見渡せます。'],
      ['츠빙거 궁전', 'Zwinger', 'ツヴィンガー宮殿', '바로크 양식의 궁전. 안의 미술관에 라파엘로의 「시스티나 성모」가 있습니다.', 'A Baroque palace complex whose gallery holds Raphael’s Sistine Madonna.', 'バロック様式の宮殿。中の美術館にラファエロの「システィーナの聖母」があります。'],
      ['군주의 행렬', 'Procession of Princes', '君主の行列', '102m 길이의 벽에 마이센 도자기 타일로 작센 군주들을 그린 벽화입니다.', 'A 102-metre mural of Saxon rulers made from Meissen porcelain tiles.', '長さ102mの壁にマイセン磁器のタイルで歴代ザクセン君主を描いた壁画です。'],
      ['녹색 금고', 'Green Vault (Grünes Gewölbe)', '緑の丸天井', '작센 왕가의 보물을 모은 레지덴츠 궁전 안 보물관으로, 역사 녹색 금고는 시간 지정 입장권이 필요합니다.', 'The Saxon royal treasury in the Residenzschloss; the Historic Green Vault needs a timed ticket.', 'ザクセン王家の宝物を集めたレジデンツ城内の宝物館で、歴史的緑の丸天井は時間指定券が必要です。'],
    ],
    t: [
      ['드레스덴의 명물 과자 슈톨렌(Stollen)은 크리스마스 시즌의 대표 간식이라 마켓에서 꼭 맛볼 만합니다.', 'Dresden Stollen, the city’s famous fruit loaf, is the classic Christmas treat to try at the market.', 'ドレスデン名物のシュトレンはクリスマスシーズンの定番菓子なので、マーケットでぜひ味わいましょう。'],
      ['공항에서 시내: 드레스덴 공항 지하역에서 S반 S2를 타면 노이슈타트역과 중앙역까지 20분 안팎입니다.', 'Airport to city: S-Bahn S2 from the station beneath Dresden Airport reaches Dresden-Neustadt and the Hauptbahnhof in about 20 minutes.', '空港から市内へ：ドレスデン空港の地下駅からSバーンS2でノイシュタット駅・中央駅まで20分ほどです。'],
      ['도시 간 이동: 드레스덴 중앙역에서 기차를 타면 베를린 2시간 안팎, 프라하 2시간 반 안팎입니다.', 'Between cities: trains from Dresden Hbf reach Berlin in about two hours and Prague in about 2.5.', '都市間の移動：ドレスデン中央駅から列車でベルリンまで約2時間、プラハまで約2時間半です。'],
    ],
  },
  nuremberg: {
    h: [
      ['크리스트킨들레스마르크트', 'Christkindlesmarkt', 'クリストキンドレスマルクト', '세계적으로 유명한 크리스마스 마켓. 개막일에 금빛 옷을 입은 「크리스트킨트」가 개막을 알립니다.', 'The world-famous Christmas market, opened each year by the golden-robed “Christkind”.', '世界的に有名なクリスマスマーケット。毎年金色の衣装の「クリストキント」が開幕を告げます。'],
      ['뉘른베르크 성', 'Imperial Castle', 'ニュルンベルク城（カイザーブルク）', '구시가지 언덕 위의 중세 황제 성. 성벽에서 붉은 지붕의 구시가지가 한눈에 보입니다.', 'The medieval imperial castle above the old town, with views over its red rooftops.', '旧市街の丘に建つ中世の皇帝の城。城壁から赤い屋根の旧市街が一望できます。'],
      ['아름다운 분수', 'Schöner Brunnen', '美しの泉', '중앙 광장의 고딕 분수. 철망의 황동 고리를 돌리면 행운이 온다는 전승이 있습니다.', 'A Gothic fountain on the main square. Local lore says turning its brass ring brings good luck.', '中央広場にあるゴシック様式の噴水。柵の真鍮の輪を回すと幸運が訪れるという言い伝えがあります。'],
      ['나치 전당대회장 기록관', 'Documentation Center Nazi Party Rally Grounds', 'ナチ党大会会場記録センター', '옛 나치 전당대회장의 미완공 의회관 건물 안에 있는 기록관으로, 그 역사를 보여줍니다.', 'A documentation centre inside the unfinished Congress Hall of the former Nazi rally grounds.', '旧ナチ党大会会場の未完成の議会ホールの中にある記録センターで、その歴史を伝えます。'],
      ['게르만 국립박물관', 'Germanisches Nationalmuseum', 'ゲルマン国立博物館', '독일어권 최대 규모의 문화사 박물관으로, 뒤러의 작품과 세계에서 가장 오래된 지구본 중 하나가 있습니다.', 'The largest museum of German cultural history, with Dürer works and one of the oldest globes.', 'ドイツ語圏最大の文化史博物館で、デューラーの作品や現存最古級の地球儀があります。'],
    ],
    t: [
      ['손가락만 한 뉘른베르크 소시지 3개를 빵에 끼운 「드라이 임 베클라」가 대표 길거리 음식입니다.', '“Drei im Weggla”, three small Nuremberg sausages in a roll, is the classic street snack.', '小さなニュルンベルク・ソーセージ3本をパンに挟んだ「ドライ・イム・ヴェクラ」が定番の屋台グルメです。'],
      ['향신료 과자 렙쿠헨(Lebkuchen)이 이 도시의 명물이라 선물용으로 인기가 많습니다.', 'Lebkuchen, spiced gingerbread, is the city’s speciality and a popular gift.', 'スパイス菓子のレープクーヘンが街の名物で、お土産として人気です。'],
      ['공항에서 시내: 뉘른베르크 공항에서 지하철 U2를 타면 중앙역까지 약 12분입니다.', 'Airport to city: the U2 underground runs from Nuremberg Airport to the Hauptbahnhof in about 12 minutes.', '空港から市内へ：ニュルンベルク空港から地下鉄U2線で中央駅まで約12分です。'],
      ['도시 간 이동: 뉘른베르크 중앙역에서 ICE를 타면 뮌헨까지 1시간 안팎이라 당일치기로도 다녀옵니다.', 'Between cities: ICE trains from Nuremberg reach Munich in about an hour, so it works as a day trip either way.', '都市間の移動：ニュルンベルク中央駅からICEでミュンヘンまで約1時間なので、日帰りでも行き来できます。'],
    ],
  },
  cologne: {
    h: [
      ['쾰른 대성당', 'Cologne Cathedral', 'ケルン大聖堂', '유네스코 세계유산인 고딕 대성당. 계단으로 남쪽 탑에 오를 수 있습니다.', 'The UNESCO-listed Gothic cathedral; you can climb the south tower by stairs.', '世界遺産のゴシック大聖堂。階段で南塔に登れます。'],
      ['대성당 앞 크리스마스 마켓', 'Christmas Market at the Cathedral', '大聖堂前のクリスマスマーケット', '대성당을 배경으로 열리는 쾰른의 대표 마켓. 시내에 여러 개의 마켓이 함께 열립니다.', 'The city’s signature market set against the cathedral, one of several across town.', '大聖堂を背景に開かれるケルンを代表するマーケット。市内には複数のマーケットが同時に開かれます。'],
      ['호엔촐레른 다리', 'Hohenzollern Bridge', 'ホーエンツォレルン橋', '난간에 사랑의 자물쇠가 가득한 철교. 강 건너편에서 보는 대성당 야경이 유명합니다.', 'The railway bridge covered in love locks, with famous night views of the cathedral from across the river.', '欄干に愛の南京錠が並ぶ鉄道橋。対岸から見る大聖堂の夜景が有名です。'],
      ['초콜릿 박물관', 'Chocolate Museum', 'チョコレート博物館', '라인강 변에 있는 초콜릿 제조 과정 전시관입니다.', 'A riverside museum showing how chocolate is made.', 'ライン川沿いにあるチョコレート製造の展示館です。'],
      ['루트비히 미술관', 'Museum Ludwig', 'ルートヴィヒ美術館', '대성당 바로 옆 현대미술관으로, 피카소와 팝아트 컬렉션이 유명합니다.', 'A modern art museum right next to the cathedral, known for Picasso and Pop Art.', '大聖堂のすぐ隣の現代美術館で、ピカソとポップアートのコレクションが有名です。'],
    ],
    t: [
      ['쾰른 맥주 쾰슈(Kölsch)는 작은 잔에 나오고, 잔 위에 코스터를 올려 두면 그만 마시겠다는 뜻입니다.', 'Kölsch beer comes in small glasses; put your coaster on top to signal you are done.', 'ケルンのビール「ケルシュ」は小さなグラスで出され、コースターをグラスの上に置くと「もう十分」の合図です。'],
      ['중앙역이 대성당 바로 옆이라 기차로 도착하면 바로 관광을 시작할 수 있습니다.', 'The main station is right next to the cathedral, so you can start sightseeing straight off the train.', '中央駅が大聖堂のすぐ隣なので、列車で着いてすぐ観光を始められます。'],
      ['공항에서 시내: 쾰른/본 공항 역에서 S반이나 지역 열차를 타면 쾰른 중앙역까지 15분 안팎입니다.', 'Airport to city: S-Bahn and regional trains from Cologne Bonn Airport station reach Köln Hbf in about 15 minutes.', '空港から市内へ：ケルン・ボン空港駅からSバーンや地域列車でケルン中央駅まで15分ほどです。'],
      ['도시 간 이동: 쾰른 중앙역에서 ICE를 타면 프랑크푸르트 1시간 남짓이고, 암스테르담·브뤼셀로 가는 국제 열차도 다닙니다.', 'Between cities: ICE trains from Köln Hbf reach Frankfurt in just over an hour, and international trains run to Amsterdam and Brussels.', '都市間の移動：ケルン中央駅からICEでフランクフルトまで1時間あまりです。アムステルダム・ブリュッセルへの国際列車もあります。'],
    ],
  },
  strasbourg: {
    h: [
      ['크리스마스 마켓(크리스킨델스메리크)', 'Christkindelsmärik', 'クリストキンデルスメリック', '유럽에서 가장 오래된 크리스마스 마켓 중 하나. 도시 전체가 「크리스마스의 수도」로 꾸며집니다.', 'One of Europe’s oldest Christmas markets, in the self-styled “Capital of Christmas”.', 'ヨーロッパ最古級のクリスマスマーケットの一つ。街全体が「クリスマスの首都」として飾られます。'],
      ['스트라스부르 대성당', 'Strasbourg Cathedral', 'ストラスブール大聖堂', '분홍빛 사암으로 지은 고딕 대성당. 안에 정교한 천문시계가 있습니다.', 'A pink-sandstone Gothic cathedral with an intricate astronomical clock inside.', 'ピンク色の砂岩で造られたゴシック大聖堂。中に精巧な天文時計があります。'],
      ['쁘띠 프랑스', 'Petite France', 'プティット・フランス', '운하를 따라 목조 가옥이 늘어선 옛 동네로, 유네스코 세계유산 구역에 속합니다.', 'The canal-side quarter of half-timbered houses, part of the UNESCO-listed old town.', '運河沿いに木組みの家が並ぶ古い地区で、世界遺産地区に含まれます。'],
      ['운하 보트 투어', 'Canal boat tour', '運河ボートツアー', '일 강을 따라 구시가지와 유럽 의회 지구를 도는 유람선입니다.', 'River cruises on the Ill circle the old town and the European Parliament district.', 'イル川に沿って旧市街と欧州議会地区を巡る遊覧船です。'],
      ['유럽의회', 'European Parliament', '欧州議会', '유럽의회 본회의장이 있는 곳으로, 방문자 센터인 파를라멘타리움에서 EU 이야기를 볼 수 있습니다.', 'Home of the Parliament\'s plenary chamber, with the Parlamentarium visitor centre.', '欧州議会の本会議場がある所で、ビジターセンター「パーラメンタリウム」でEUについて学べます。'],
    ],
    t: [
      ['알자스의 대표 음식으로 슈크루트와 타르트 플랑베를 맛보고, 지역 와인도 함께 즐겨 보세요.', 'Try Alsatian specialities such as choucroute and tarte flambée, along with local wines.', 'アルザスの名物料理、シュークルートやタルト・フランベを、地元のワインと一緒に味わってみましょう。'],
      ['크리스마스 마켓 기간에는 그랑드 일의 차량 통행과 출입이 제한될 수 있습니다. 트램·도보·P+R 이용 안내를 확인하세요.', 'During the Christmas market, vehicle access to Grande Île is restricted and entry checks may apply. Check the official advice on trams, walking and park-and-ride.', 'クリスマスマーケット期間中はグラン・ディルへの車両通行が制限され、入口で検査が行われる場合があります。トラム・徒歩・パーク＆ライドの公式案内を確認しましょう。'],
      ['스트라스부르와 콜마르는 기차로 연결되어 있어 두 도시를 함께 둘러보는 일정을 짤 수 있습니다.', 'Strasbourg and Colmar are connected by train, so you can plan a visit to both cities.', 'ストラスブールとコルマールは鉄道で結ばれているため、両方を訪れる旅程を組めます。'],
      ['공항에서 시내: 스트라스부르 엔츠하임 공항역에서 셔틀 열차를 타면 스트라스부르역까지 약 9분입니다. 파리에서 오면 TGV로 바로 스트라스부르역에 내리는 경우가 많습니다.', 'Airport to city: the shuttle train from Entzheim Airport station reaches Strasbourg station in about 9 minutes; many visitors arrive straight from Paris by TGV instead.', '空港から市内へ：ストラスブール・エンツハイム空港駅からシャトル列車でストラスブール駅まで約9分です。パリからはTGVで直接ストラスブール駅に着く人も多いです。'],
    ],
  },
  colmar: {
    h: [
      ['쁘띠 베니스', 'Little Venice', 'プティット・ヴニーズ', '운하를 따라 알록달록한 목조 가옥이 늘어선 콜마르의 대표 풍경입니다.', 'Colmar’s signature scene of colourful half-timbered houses along the canal.', '運河沿いにカラフルな木組みの家が並ぶ、コルマールを代表する風景です。'],
      ['콜마르 크리스마스 마켓', 'Colmar Christmas Markets', 'コルマールのクリスマスマーケット', '구시가지 곳곳에 작은 마켓 여러 개가 열려 동화 같은 분위기를 만듭니다.', 'Several small markets spread through the old town, creating a fairy-tale atmosphere.', '旧市街のあちこちに小さなマーケットが開かれ、おとぎ話のような雰囲気になります。'],
      ['운터린덴 미술관', 'Unterlinden Museum', 'ウンターリンデン美術館', '옛 수도원 건물의 미술관으로 「이젠하임 제단화」가 유명합니다.', 'A museum in a former convent, famous for the Isenheim Altarpiece.', '旧修道院の美術館で、「イーゼンハイム祭壇画」が有名です。'],
      ['바르톨디 박물관', 'Bartholdi Museum', 'バルトルディ美術館', '자유의 여신상을 만든 조각가 바르톨디의 생가로, 여신상 제작 과정 자료를 전시합니다.', 'The birthplace of Statue of Liberty sculptor Bartholdi, with models and documents of the statue.', '自由の女神像を制作した彫刻家バルトルディの生家で、女神像の制作資料を展示します。'],
      ['오쾨닉스부르 성', 'Haut-Kœnigsbourg Castle', 'オー・クニグスブール城', '알자스 평야를 내려다보는 산 위의 중세 성으로, 콜마르에서 당일로 다녀오기 좋습니다.', 'A medieval castle high above the Alsace plain, a good day trip from Colmar.', 'アルザス平野を見下ろす山上の中世の城で、コルマールから日帰りに向きます。'],
    ],
    t: [
      ['콜마르 구시가지에는 운하와 목조 가옥이 모여 있어 도보로 둘러보기 좋습니다.', 'Colmar’s old town has canal-side streets and half-timbered houses that are easy to explore on foot.', 'コルマールの旧市街には運河沿いの通りや木組みの家が集まり、徒歩で散策しやすいです。'],
      ['콜마르 인근 에기스하임에서도 크리스마스 마켓이 열려 알자스 마을의 계절 장식을 즐길 수 있습니다.', 'Nearby Eguisheim also holds a Christmas market, offering a chance to see seasonal decorations in an Alsatian village.', '近郊のエギスハイムでもクリスマスマーケットが開かれ、アルザスの村の季節の飾りを楽しめます。'],
      ['공항에서 시내: 콜마르에서 가까운 큰 공항은 바젤-뮐루즈 유로에어포트입니다. 공항버스로 생루이역에 가서 콜마르행 열차를 타거나, 스트라스부르에서 기차로 30분 안팎이면 닿습니다.', 'Airport to city: the nearest major airport is EuroAirport Basel-Mulhouse; take the airport bus to Saint-Louis station and a train to Colmar, or come by train from Strasbourg in about 30 minutes.', '空港から市内へ：コルマールに近い大きな空港はバーゼル・ミュルーズ・ユーロエアポートです。空港バスでサン・ルイ駅へ行きコルマール行きの列車に乗るか、ストラスブールから列車で30分ほどです。'],
    ],
  },
  salzburg: {
    h: [
      ['잘츠부르크 크리스마스 마켓', 'Salzburg Christkindlmarkt', 'ザルツブルクのクリスマスマーケット', '대성당 광장과 레지던츠 광장에서 열리는 대림절 마켓입니다.', 'The Advent market on Cathedral Square and Residence Square.', '大聖堂広場とレジデンツ広場で開かれるアドベントのマーケットです。'],
      ['호엔잘츠부르크 요새', 'Hohensalzburg Fortress', 'ホーエンザルツブルク城', '언덕 위의 거대한 중세 요새. 푸니쿨라로 올라가 시내를 내려다볼 수 있습니다.', 'A huge medieval fortress above the city, reached by funicular, with sweeping views.', '丘の上の巨大な中世の城塞。ケーブルカーで上り、街を見下ろせます。'],
      ['모차르트 생가', 'Mozart’s Birthplace', 'モーツァルトの生家', '게트라이데 거리에 있는 모차르트가 태어난 집으로 지금은 박물관입니다.', 'The house on Getreidegasse where Mozart was born, now a museum.', 'ゲトライデガッセにあるモーツァルトが生まれた家で、現在は博物館です。'],
      ['미라벨 정원', 'Mirabell Gardens', 'ミラベル庭園', '영화 「사운드 오브 뮤직」 촬영지로 알려진 정원입니다.', 'Gardens known as a filming location of The Sound of Music.', '映画「サウンド・オブ・ミュージック」のロケ地として知られる庭園です。'],
      ['헬브룬 궁전', 'Hellbrunn Palace', 'ヘルブルン宮殿', '물을 뿜는 장난 분수로 유명한 대주교의 여름 궁전으로, 시내 남쪽에 있습니다. 분수 투어는 계절 운영입니다.', 'The prince-archbishop\'s summer palace south of town, famous for its trick fountains (seasonal tours).', '仕掛け噴水で知られる大司教の夏の離宮で、市の南にあります。噴水ツアーは季節営業です。'],
    ],
    t: [
      ['「고요한 밤」이 1818년 처음 공연된 근교 오베른도르프의 기념 예배당을 방문해 보세요.', 'Visit the memorial chapel in nearby Oberndorf, where “Silent Night” was first performed in 1818.', '「きよしこの夜」が1818年に初演された、近郊オーベルンドルフの記念礼拝堂を訪ねてみましょう。'],
      ['구시가지는 걸어서 다닐 수 있을 만큼 작고, 잘츠부르크 카드가 있으면 여러 명소와 교통을 함께 이용할 수 있습니다.', 'The old town is compact and walkable, and the Salzburg Card bundles many sights with transport.', '旧市街は歩いて回れるほどコンパクトで、ザルツブルクカードで多くの名所と交通をまとめて利用できます。'],
      ['공항에서 시내: 잘츠부르크 공항에서 트롤리버스(2·10번 등)를 타면 중앙역과 구시가지 방면으로 갑니다.', 'Airport to city: trolleybuses (lines 2 and 10, among others) run from Salzburg Airport to the main station and towards the old town.', '空港から市内へ：ザルツブルク空港からトロリーバス(2番・10番など)で中央駅や旧市街方面へ行けます。'],
    ],
  },
  zagreb: {
    h: [
      ['어드벤트 자그레브', 'Advent in Zagreb', 'アドベント・イン・ザグレブ', '대림절 기간 도시 곳곳이 조명과 마켓으로 꾸며지는 축제입니다.', 'An Advent festival that fills the city with lights and market stalls.', 'アドベント期間に街中が光とマーケットで彩られるお祭りです。'],
      ['성 마르코 성당', 'St. Mark’s Church', '聖マルコ教会', '알록달록한 타일 지붕에 문장이 그려진 교회로 자그레브의 상징입니다.', 'The church with a colourful tiled roof showing coats of arms, a symbol of the city.', 'カラフルなタイル屋根に紋章が描かれた教会で、ザグレブの象徴です。'],
      ['반 옐라치치 광장', 'Ban Jelačić Square', 'イェラチッチ総督広場', '시내 중심 광장으로 트램과 사람들이 모이는 곳입니다.', 'The main square where trams and people converge.', '街の中心の広場で、トラムと人が集まる場所です。'],
      ['실연 박물관', 'Museum of Broken Relationships', '失恋博物館', '헤어진 연인들이 기증한 물건과 사연을 전시하는 독특한 박물관입니다.', 'A quirky museum of objects and stories donated by former lovers.', '別れた恋人たちが寄贈した品物とエピソードを展示するユニークな博物館です。'],
      ['플리트비체 호수 국립공원', 'Plitvice Lakes National Park', 'プリトヴィツェ湖群国立公園', '계단식 호수와 폭포가 이어지는 유네스코 세계유산으로, 자그레브에서 버스로 약 2시간 반이라 당일로 다녀옵니다.', 'UNESCO-listed terraced lakes and waterfalls, about 2.5 hours by bus from Zagreb as a day trip.', '階段状の湖と滝が続く世界遺産で、ザグレブからバスで約2時間半、日帰りで行けます。'],
    ],
    t: [
      ['구시가지(고르니 그라드)까지는 짧은 푸니쿨라가 다녀 언덕을 쉽게 오를 수 있습니다.', 'A short funicular climbs to the Upper Town, saving you the uphill walk.', '旧市街（グォルニ・グラード）までは短いケーブルカーで上れます。'],
      ['시내 이동은 트램이 편하고, 표는 탈 때 개찰기에 찍어야 합니다.', 'Trams are the easiest way around; validate your ticket when you board.', '市内移動はトラムが便利で、乗車時に刻印が必要です。'],
      ['크로아티아는 유로를 쓰니 따로 환전할 필요가 없습니다.', 'Croatia uses the euro, so no separate currency is needed.', 'クロアチアはユーロを使うので、別途両替は不要です。'],
      ['공항에서 시내: 자그레브 공항에서 공항버스를 타면 시내 버스터미널까지 갑니다. 터미널에서 트램으로 중심가로 이어집니다.', 'Airport to city: the airport bus runs from Zagreb Airport to the main bus station, where trams continue to the centre.', '空港から市内へ：ザグレブ空港から空港バスで市内のバスターミナルへ行き、トラムで中心部へ向かえます。'],
    ],
  },
  rovaniemi: {
    h: [
      ['산타클로스 마을', 'Santa Claus Village', 'サンタクロース村', '북극권 선 위에 있는 산타 마을. 산타를 만나고 산타 우체국에서 편지를 보낼 수 있습니다.', 'Santa’s village on the Arctic Circle, where you can meet Santa and send mail from his post office.', '北極圏の線上にあるサンタの村。サンタに会えて、サンタ郵便局から手紙を出せます。'],
      ['아르크티쿰', 'Arktikum', 'アルクティクム', '북극 지역의 자연과 사람들의 삶을 보여주는 과학관·박물관입니다.', 'A science centre and museum about Arctic nature and life.', '北極圏の自然と人々の暮らしを紹介する科学館・博物館です。'],
      ['오로라·허스키 썰매 체험', 'Northern lights and husky safaris', 'オーロラ・ハスキー犬ぞり体験', '겨울에는 오로라 투어, 허스키·순록 썰매 같은 체험 프로그램이 많습니다.', 'Winter brings northern-lights tours and husky or reindeer sleigh rides.', '冬はオーロラツアーやハスキー・トナカイのそり体験が豊富です。'],
      ['산타파크', 'SantaPark', 'サンタパーク', '동굴 안에 꾸민 산타 테마파크로, 엘프 학교와 얼음 갤러리 등이 있습니다. 운영 기간이 정해져 있으니 공식 사이트에서 확인하세요.', 'A Santa theme park built inside a cave, with an elf school and ice gallery; open in set seasons.', '洞窟の中に造られたサンタのテーマパークで、エルフの学校や氷のギャラリーがあります。営業期間は公式サイトで確認を。'],
      ['라누아 야생동물원', 'Ranua Wildlife Park', 'ラヌア動物園', '북극곰 등 북극권 동물을 볼 수 있는 동물원으로, 로바니에미에서 차로 약 1시간 거리입니다.', 'A park of Arctic animals including polar bears, about an hour\'s drive from Rovaniemi.', 'ホッキョクグマなど北極圏の動物が見られる動物園で、ロヴァニエミから車で約1時間です。'],
    ],
    t: [
      ['한겨울은 매우 추우니 방한복·장갑·모자를 겹겹이 준비하세요. 투어 업체가 방한복을 빌려주기도 합니다.', 'Midwinter is extremely cold; dress in layers with gloves and a hat. Tour operators often lend thermal suits.', '真冬は非常に寒いので、防寒着・手袋・帽子を重ね着しましょう。ツアー会社が防寒服を貸してくれることもあります。'],
      ['12월은 해가 거의 뜨지 않는 극야라 낮 시간이 매우 짧습니다. 일정은 밝은 시간에 맞춰 짜세요.', 'In December the polar night leaves only a short spell of daylight; plan around it.', '12月は極夜で日中がとても短いので、明るい時間に合わせて予定を組みましょう。'],
      ['오로라는 늦은 8월부터 4월 초까지 어둡고 구름 없는 밤에 관측될 수 있어, 여러 밤을 두면 기회를 늘릴 수 있습니다.', 'The Northern Lights may appear from late August to early April on dark, cloudless nights; staying several nights gives you more opportunities.', 'オーロラは8月下旬から4月上旬まで、暗く雲のない夜に見られることがあります。複数泊すると観測の機会を増やせます。'],
      ['로바니에미공항과 시내를 잇는 버스는 계절에 따라 달라져요. 이용 시기별로 Airport Express·Santa Claus Bus의 최신 운행 여부와 시간표를 확인하세요.', 'Bus connections between Rovaniemi Airport and the city vary by season. Check whether Airport Express or Santa Claus Bus is operating and review the latest timetable for your dates.', 'ロバニエミ空港と市内を結ぶバスは季節によって異なります。利用時期にAirport Express・Santa Claus Busが運行するか、最新時刻表を確認しましょう。'],
    ],
  },
  tallinn: {
    h: [
      ['탈린 크리스마스 마켓', 'Tallinn Christmas Market', 'タリンのクリスマスマーケット', '중세 시청 광장에서 열리는 마켓으로, 광장 한가운데 큰 크리스마스트리가 세워집니다.', 'Held on the medieval Town Hall Square, with a large Christmas tree at its centre.', '中世の市庁舎広場で開かれるマーケットで、広場の中央に大きなクリスマスツリーが立ちます。'],
      ['탈린 구시가지', 'Tallinn Old Town', 'タリン旧市街', '성벽과 탑이 잘 남아 있는 중세 도시로 유네스코 세계유산입니다.', 'A well-preserved medieval town of walls and towers, listed by UNESCO.', '城壁と塔がよく残る中世の街で、世界遺産です。'],
      ['톰페아 언덕 전망대', 'Toompea viewing platforms', 'トームペア丘の展望台', '구시가지의 붉은 지붕과 바다가 한눈에 보이는 전망대입니다.', 'Viewpoints over the old town’s red roofs and the sea.', '旧市街の赤い屋根と海が一望できる展望台です。'],
      ['알렉산드르 넵스키 대성당', 'Alexander Nevsky Cathedral', 'アレクサンドル・ネフスキー大聖堂', '양파 모양 돔이 있는 러시아 정교회 대성당입니다.', 'An onion-domed Russian Orthodox cathedral on Toompea hill.', '玉ねぎ型のドームを持つロシア正教の大聖堂です。'],
      ['수상비행기 항구(에스토니아 해양박물관)', 'Seaplane Harbour (Estonian Maritime Museum)', '水上飛行機格納庫(エストニア海洋博物館)', '옛 수상비행기 격납고를 개조한 해양박물관으로, 잠수함 내부에 들어가 볼 수 있습니다.', 'A maritime museum in old seaplane hangars, where you can climb inside a submarine.', 'かつての水上飛行機格納庫を改装した海洋博物館で、潜水艦の内部に入れます。'],
    ],
    t: [
      ['헬싱키와 탈린은 페리로 약 2시간 거리입니다. 두 도시를 함께 여행한다면 공식 운항 시간표를 확인하세요.', 'Ferries between Helsinki and Tallinn take about two hours. Check the operators’ schedules if visiting both cities.', 'ヘルシンキとタリンはフェリーで約2時間です。両方を訪れる場合は運航会社の時刻表を確認しましょう。'],
      ['에스토니아에서는 대부분의 가게가 직불·신용카드와 비접촉 결제를 받습니다.', 'Most businesses in Estonia accept debit and credit cards, including contactless payments.', 'エストニアでは多くの店舗がデビットカードやクレジットカード、非接触決済に対応しています。'],
      ['입국장 도착 후 엘리베이터·에스컬레이터와 연결 통로를 따라 터미널 북쪽(도심 쪽) 대중교통센터로 이동합니다. 여기서 트램 T2는 올드 시티 하버(Old City Harbour)를 거쳐 Kopli, T4는 Tondi 방향으로 운행합니다. 숙소 위치에 맞는 노선을 고르고, 공사에 따른 임시 변경은 출발 당일 공식 시간표에서 확인하세요.', 'From Arrivals, follow the walkway and lift or escalator to the public transport centre at the terminal’s north, city-facing end. Tram T2 runs via Old City Harbour toward Kopli; T4 runs toward Tondi. Choose by your stay’s location and check the official timetable for temporary construction changes on the day.', '到着ロビーから連絡通路とエレベーターまたはエスカレーターを使い、ターミナル北側（市街地側）の公共交通センターへ進みます。トラムT2はオールド・シティ・ハーバー（Old City Harbour）経由でKopli方面、T4はTondi方面へ運行します。宿の場所に合う路線を選び、工事による臨時変更は当日の公式時刻表で確認してください。'],
    ],
  },
  edinburgh: {
    h: [
      ['에든버러성', 'Edinburgh Castle', 'エディンバラ城', '성 바위 위에 자리한 에든버러의 대표 명소입니다. 스코틀랜드의 왕실·군사 역사를 전시와 유적을 통해 만날 수 있습니다.', 'Set on Castle Rock, Edinburgh Castle is one of the city’s defining landmarks, with displays and historic sites linked to Scotland’s royal and military past.', 'キャッスル・ロックに建つエディンバラを代表する名所です。展示や史跡を通じて、スコットランドの王室と軍事の歴史に触れられます。'],
      ['로열 마일', 'The Royal Mile', 'ロイヤル・マイル', '에든버러성과 홀리루드하우스 궁전을 잇는 구시가지의 역사 거리입니다. 골목길과 교회, 상점과 식당을 따라 걸어보세요.', 'This historic Old Town route links Edinburgh Castle with the Palace of Holyroodhouse. Walk it for its closes, churches, shops and places to eat.', 'エディンバラ城とホリールードハウス宮殿を結ぶ旧市街の歴史ある通りです。路地や教会、店、飲食店をたどって歩いてみましょう。'],
      ['홀리루드하우스 궁전', 'Palace of Holyroodhouse', 'ホリールードハウス宮殿', '왕궁의 접견실과 메리 여왕의 방, 홀리루드 수도원 유적을 둘러볼 수 있습니다. 로열 마일의 동쪽 끝에 있습니다.', 'Explore the State Apartments, rooms associated with Mary, Queen of Scots, and the ruins of Holyrood Abbey at the eastern end of the Royal Mile.', 'ロイヤル・マイルの東端にあり、公式居室、メアリー女王ゆかりの部屋、ホリールード修道院の遺跡を見学できます。'],
      ['아서스 시트', 'Arthur’s Seat', 'アーサーズ・シート', '시내 옆 옛 화산 언덕. 정상에 오르면 도시와 바다가 한눈에 보입니다.', 'An extinct volcano beside the city; the summit views take in the city and the sea.', '街のすぐ横にある死火山の丘。頂上から街と海が一望できます。'],
      ['스코틀랜드 국립박물관', 'National Museum of Scotland', 'スコットランド国立博物館', '스코틀랜드 역사와 자연사, 세계 문화를 다루는 박물관으로, 옥상 테라스에서 성이 보입니다.', 'Scottish history, natural history and world cultures, with a rooftop terrace facing the castle.', 'スコットランドの歴史と自然史、世界の文化を扱う博物館で、屋上テラスから城が見えます。'],
      ['에든버러 동물원', 'Edinburgh Zoo', 'エディンバラ動物園', '코르스토핀 언덕에 자리한 동물원으로, 야외 구역을 오르내리며 여러 동물 서식지를 둘러봅니다. 언덕 지형이므로 편한 신발을 신고, 일부 실내 전시·체험은 전체 개장 시각보다 늦게 열리거나 폐장 전에 문을 닫을 수 있습니다.', 'A hillside zoo in Corstorphine, with animal habitats spread across sloping paths. Wear comfortable shoes; some indoor exhibits and attractions may open later or close before the zoo’s stated closing time.', 'コーストフィンの丘にある動物園で、坂道を歩きながらさまざまな動物の生息環境を見学します。歩きやすい靴を履き、一部の屋内展示・体験施設は開園後に営業開始、または閉園前に終了する場合があるためご注意ください。'],
    ],
    t: [
      ['8월에는 에든버러에서 여섯 개 축제가 열립니다. 여름 일정은 약 6개월 전부터 계획하라는 공식 안내가 있으니 행사와 숙소를 미리 살펴보세요.', 'Six festivals take place in Edinburgh in August. The official advice is to plan summer trips about six months ahead, so check events and accommodation early.', '8月のエディンバラでは6つのフェスティバルが開催されます。夏の旅行は約6か月前から計画するよう公式に案内されているため、催しや宿泊先を早めに確認しましょう。'],
      ['에든버러성은 여름철을 중심으로 표가 일찍 매진될 수 있습니다. 공식 안내에 따라 방문일을 정하면 온라인으로 미리 예매하세요.', 'Edinburgh Castle tickets can sell out well in advance, especially in summer. Once you have a date, book through the official site.', 'エディンバラ城の入場券は、特に夏は早く売り切れることがあります。訪問日が決まったら公式サイトで事前に予約しましょう。'],
      ['구시가지 명소를 한 번에 많이 넣기보다 로열 마일을 중심으로 성과 궁전, 주변 골목을 묶어 걷는 동선으로 계획하세요.', 'Rather than cramming in every Old Town sight, plan a walking route around the Royal Mile that groups the castle, palace and nearby closes.', '旧市街の名所を詰め込みすぎず、ロイヤル・マイルを軸に城や宮殿、周辺の路地をまとめて歩くルートを組みましょう。'],
      ['공항에서 숙소로: 도착 터미널 출구로 나와 광장(plaza)과 Edinburgh 표지판 옆의 트램 정류장으로 가면 시내행 트램을 탈 수 있습니다. 버스는 터미널 바깥 정류장에서 타며, Airlink 100·17·18번이 에든버러 시내를 연결합니다. 프린세스 스트리트 주변은 트램, 숙소가 버스 노선에 가까우면 해당 버스가 편리할 수 있습니다. 트램 막차는 공항에서 22:52 출발로 안내되므로 늦은 도착은 당일 시간표와 숙소까지의 마지막 구간을 확인하세요.', 'Airport to your stay: Exit the terminal and look for the tram stop beside the plaza and the Edinburgh sign. Buses leave from stops outside the terminal; Airlink 100 and services 17 and 18 connect the airport with Edinburgh. The tram is convenient for Princes Street, while a bus may suit accommodation near its route. The airport lists the last tram as 22:52, so for a late arrival check the day’s timetable and the final leg to your stay.', '空港から宿泊先へ：ターミナルを出て、広場（plaza）とEdinburghのサインの横にあるトラム停留所へ進むと市内行きに乗れます。バスはターミナル外の停留所から乗車でき、Airlink 100・17・18番がエディンバラ市内を結びます。プリンセス・ストリート周辺へはトラム、宿泊先がバス路線沿いならバスが便利な場合があります。空港発の最終トラムは22:52と案内されているため、夜遅い到着では当日の時刻表と宿までの最終区間を確認してください。'],
      ['동물원은 언덕에 있어 편한 신발을 권합니다. 일부 실내 전시·체험 시설은 공식 개장 시각보다 늦게 열거나 폐장 30분 전부터 닫을 수 있으니, 보고 싶은 동물이 있다면 당일 운영 안내를 확인하세요.', 'Edinburgh Zoo is on a hill, so comfortable shoes are recommended. Some indoor exhibits and attractions may open after the stated opening time or close 30 minutes before closing; check the day’s visitor information for must-see animals.', '動物園は丘の上にあるため、歩きやすい靴がおすすめです。一部の屋内展示・体験施設は表示の開園時刻より遅れて開く、または閉園30分前に終了する場合があります。見たい動物がいる場合は当日の案内を確認してください。'],
    ],
  },
  cairo: {
    h: [
      ['기자 피라미드와 스핑크스', 'The Giza Pyramids and Sphinx', 'ギザのピラミッドとスフィンクス', '쿠푸왕의 대피라미드는 고대 세계 7대 불가사의 가운데 유일하게 남았습니다. 기자 고원에서 다른 피라미드와 스핑크스도 함께 볼 수 있습니다.', 'Khufu\'s Great Pyramid is the only surviving Wonder of the Ancient World. The plateau also holds other pyramids and the Sphinx.', 'クフ王の大ピラミッドは古代世界七不思議で唯一現存する建造物です。ギザ台地ではほかのピラミッドやスフィンクスも見られます。'],
      ['이집트 박물관(타흐리르)', 'Egyptian Museum (Tahrir)', 'エジプト考古学博物館（タハリール）', '타흐리르 광장의 박물관으로 고대 이집트 유물이 가득합니다.', 'The museum on Tahrir Square, packed with ancient Egyptian treasures.', 'タハリール広場の博物館で、古代エジプトの遺物が詰まっています。'],
      ['살라딘 성채', 'Citadel of Saladin', 'サラディンの城塞', '언덕 위 중세 요새로, 안의 무함마드 알리 모스크에서 시내가 내려다보입니다.', 'A medieval hilltop fortress whose Muhammad Ali Mosque overlooks the city.', '丘の上の中世の要塞で、中のムハンマド・アリー・モスクから市内が見渡せます。'],
      ['칸 엘 칼릴리 시장', 'Khan el-Khalili', 'ハーン・ハリーリ市場', '이슬람 구시가지의 오래된 시장 골목입니다.', 'The historic bazaar lanes of Islamic Cairo.', 'イスラーム地区にある歴史ある市場の路地です。'],
      ['콥트 박물관', 'Coptic Museum', 'コプト博物館', '콥트교 역사와 예술을 다루는 박물관으로, 고대 교회에서 전해진 사본·목공예·프레스코 등을 볼 수 있습니다.', 'A museum of Coptic history and art, with manuscripts, carved woodwork and frescoes from historic churches.', 'コプトの歴史と美術を紹介する博物館で、古い教会に伝わる写本や木彫、フレスコ画を見られます。'],
    ],
    t: [
      ['카이로 지하철은 도로 정체를 피할 수 있는 이동 수단입니다. 택시나 차량 호출 서비스를 이용할 때는 탑승 전 요금 방식과 승차 지점을 확인하세요.', 'Cairo\'s metro is an option for avoiding road traffic. For taxis or ride-hailing, check the fare method and pickup point before you ride.', 'カイロの地下鉄は道路の渋滞を避ける移動手段です。タクシーや配車サービスでは、乗車前に料金方式と乗車場所を確認しましょう。'],
      ['카이로의 유적·박물관은 외국인과 이집트인 요금을 구분하는 곳이 있습니다. 방문 전 각 시설의 공식 요금과 온라인 예매 안내를 확인하세요.', 'Some Cairo monuments and museums have separate foreign and Egyptian admission categories. Check each site\'s official rates and online booking instructions before visiting.', 'カイロの遺跡や博物館には、外国人とエジプト人で入場区分が異なる施設があります。訪問前に各施設の公式料金とオンライン予約案内を確認しましょう。'],
      ['카이로공항에서 시내버스를 탈 때는 제1터미널 앞 주차 구역의 버스 정류장으로 가서 목적지에 맞는 노선을 확인하세요.', 'For city buses at Cairo Airport, go to the bus station in the parking area in front of Terminal 1 and check which route serves your destination.', 'カイロ空港で市内バスに乗る場合は、第1ターミナル前の駐車場にあるバス停へ行き、目的地に合う路線を確認しましょう。'],
    ],
  },
  frankfurt: {
    h: [
      ['뢰머베르크', 'Römerberg', 'レーマーベルク', '계단식 박공지붕의 옛 시청(뢰머)과 목조 가옥이 둘러싼 구시가지 광장입니다.', 'The old-town square framed by the stepped gables of the Römer town hall and half-timbered houses.', '階段状の切妻屋根の旧市庁舎（レーマー）と木組みの家に囲まれた旧市街の広場です。'],
      ['프랑크푸르트 대성당', 'Frankfurt Cathedral', 'フランクフルト大聖堂', '신성 로마 제국 황제의 대관식이 열렸던 고딕 대성당으로, 탑에 오를 수 있습니다.', 'The Gothic cathedral where Holy Roman emperors were crowned; you can climb the tower.', '神聖ローマ皇帝の戴冠式が行われたゴシック大聖堂で、塔に登れます。'],
      ['마인강 변 박물관 거리', 'Museumsufer', '博物館通り（ムゼウムスウーファー）', '마인강 남쪽 강변에 미술관·박물관이 줄지어 있습니다.', 'A row of museums and galleries along the south bank of the Main.', 'マイン川の南岸に美術館や博物館が並んでいます。'],
      ['마인 타워', 'Main Tower', 'マインタワー', '고층 빌딩 전망대에서 「마인해튼」 스카이라인을 볼 수 있습니다.', 'A skyscraper viewing platform over the “Mainhattan” skyline.', '高層ビルの展望台から「マインハッタン」のスカイラインが見られます。'],
      ['슈테델 미술관', 'Städel Museum', 'シュテーデル美術館', '마인강변 박물관 거리의 대표 미술관으로, 중세부터 현대까지 유럽 회화를 소장합니다.', 'The flagship of the riverside Museumsufer, with European art from the Middle Ages to today.', 'マイン川沿いの博物館通りを代表する美術館で、中世から現代までのヨーロッパ絵画を所蔵します。'],
    ],
    t: [
      ['뢰머베르크·대성당·마인 타워는 가까이 모여 있어 하루 도심 동선으로 묶어 다니기 좋습니다.', 'Römerberg, the cathedral and the Main Tower are close together, so they make an easy one-day city-centre route.', 'レーマーベルク・大聖堂・マインタワーは近くに集まっているので、1日の市内ルートにまとめやすいです。'],
      ['사과 와인(아펠바인)이 이 지역 명물이라 작센하우젠 지구의 전통 주점에서 맛볼 수 있습니다.', 'Apple wine (Apfelwein) is the local drink, served in the traditional taverns of Sachsenhausen.', 'アップルワイン（アプフェルヴァイン）が名物で、ザクセンハウゼン地区の伝統的な酒場で味わえます。'],
      ['공항에서 시내: 프랑크푸르트 공항 제1터미널 지역역에서 S반 S8·S9를 타면 중앙역까지 15분 안팎입니다.', 'Airport to city: S-Bahn S8 and S9 from the regional station at Terminal 1 reach the Hauptbahnhof in about 15 minutes.', '空港から市内へ：フランクフルト空港第1ターミナルの近郊駅からSバーンS8・S9で中央駅まで15分ほどです。'],
      ['도시 간 이동: 프랑크푸르트 중앙역에서 ICE를 타면 쾰른 1시간 남짓, 뮌헨 3시간 남짓입니다.', 'Between cities: ICE trains from Frankfurt Hbf reach Cologne in just over an hour and Munich in just over three.', '都市間の移動：フランクフルト中央駅からICEでケルンまで1時間あまり、ミュンヘンまで3時間あまりです。'],
    ],
  },
  berlin: {
    h: [
      ['브란덴부르크 문', 'Brandenburg Gate', 'ブランデンブルク門', '분단과 통일의 상징인 신고전주의 문입니다.', 'The neoclassical gate that symbolises Germany’s division and reunification.', '分断と統一の象徴である新古典主義の門です。'],
      ['박물관 섬', 'Museum Island', '博物館島', '슈프레강의 섬에 다섯 개 박물관이 모인 유네스코 세계유산입니다.', 'A UNESCO-listed island in the Spree with five major museums.', 'シュプレー川の島に5つの博物館が集まる世界遺産です。'],
      ['이스트 사이드 갤러리', 'East Side Gallery', 'イーストサイドギャラリー', '남아 있는 베를린 장벽 위에 그려진 대형 야외 벽화 전시입니다.', 'Murals painted on the longest surviving stretch of the Berlin Wall.', '残されたベルリンの壁に描かれた大きな屋外壁画です。'],
      ['제국 의회 의사당 돔', 'Reichstag dome', '連邦議会議事堂のドーム', '유리 돔에 올라 시내를 볼 수 있으며 사전 등록이 필요합니다.', 'Climb the glass dome for city views; advance registration is required.', 'ガラスのドームに上って市内を眺められ、事前登録が必要です。'],
      ['베를린 장벽 기념관', 'Berlin Wall Memorial', 'ベルリンの壁記念館', '베르나우어 거리에 장벽과 감시 구역이 남아 있는 야외 기념관으로, 전망대에서 옛 경계선을 내려다볼 수 있습니다.', 'An open-air memorial on Bernauer Strasse preserving a stretch of wall and death strip, with a viewing tower.', 'ベルナウアー通りに壁と緩衝地帯が残る屋外記念館で、展望台からかつての境界を見下ろせます。'],
    ],
    t: [
      ['명소가 여러 구역에 흩어져 있으니 하루 동선을 구역별로 묶고, 교통권은 BVG 공식 안내에서 일정에 맞게 고르세요.', 'Sights are spread across several districts, so group each day by area and pick the right ticket from BVG’s official guide.', '名所が複数の地区に散らばっているので、1日の動線を地区ごとにまとめ、乗車券はBVGの公式案内で日程に合わせて選びましょう。'],
      ['대부분의 일반 상점은 일요일에 문을 닫으니 쇼핑은 토요일까지 마치는 편이 좋습니다.', 'Most regular shops close on Sundays, so plan shopping for Saturday or earlier.', 'ほとんどの一般の店は日曜日に閉まるので、買い物は土曜日までに済ませるのがおすすめです。'],
      ['공항에서 시내: 베를린 브란덴부르크 공항(BER)에서는 FEX 공항 급행열차나 지역 열차로 중앙역까지 갑니다. S반 S9·S45도 다닙니다.', 'Airport to city: from BER take the FEX Airport Express or regional trains to the Hauptbahnhof; S-Bahn lines S9 and S45 also serve the airport.', '空港から市内へ：ベルリン・ブランデンブルク空港(BER)からはFEX空港特急や地域列車で中央駅へ行けます。SバーンS9・S45もあります。'],
      ['도시 간 이동: 베를린 중앙역에서 기차를 타면 드레스덴 2시간 안팎, 뮌헨 4시간 안팎입니다.', 'Between cities: trains from Berlin Hbf reach Dresden in about two hours and Munich in about four.', '都市間の移動：ベルリン中央駅から列車でドレスデンまで約2時間、ミュンヘンまで約4時間です。'],
    ],
  },
  zurich: {
    h: [
      ['취리히 구시가지', 'Old Town (Altstadt)', '旧市街', '리마트강 양쪽에 좁은 골목과 교회가 모인 구시가지입니다.', 'Narrow lanes and churches on both banks of the Limmat.', 'リマト川の両岸に細い路地と教会が集まる旧市街です。'],
      ['그로스뮌스터', 'Grossmünster', 'グロスミュンスター', '두 개의 탑이 상징인 대성당으로, 탑에 오르면 시내와 호수가 보입니다.', 'The twin-towered church; climb a tower for views of the city and lake.', '2本の塔が象徴の大聖堂で、塔に登ると街と湖が見えます。'],
      ['반호프 거리', 'Bahnhofstrasse', 'バーンホフ通り', '중앙역에서 호수까지 이어지는 고급 쇼핑 거리입니다.', 'The upmarket shopping street from the main station to the lake.', '中央駅から湖まで続く高級ショッピング街です。'],
      ['취리히 호수', 'Lake Zurich', 'チューリッヒ湖', '호숫가 산책로와 유람선이 있습니다.', 'Lakeside promenades and boat trips.', '湖畔の遊歩道や遊覧船があります。'],
      ['스위스 국립박물관', 'Swiss National Museum', 'スイス国立博物館', '중앙역 바로 옆 성 모양 건물의 박물관으로, 스위스 역사와 문화를 다룹니다.', 'A castle-like museum right beside the main station, covering Swiss history and culture.', '中央駅のすぐ隣にある城のような建物の博物館で、スイスの歴史と文化を紹介します。'],
    ],
    t: [
      ['트램·버스는 목적지에 따라 필요한 ZVV 구역과 표가 달라지니 운영사 공식 안내에서 확인하세요.', 'The ZVV zone and ticket you need depend on your destination; check the operator’s official guide.', 'トラムやバスは目的地によって必要なZVVのゾーンと乗車券が変わるので、公式案内で確認しましょう。'],
      ['호숫가 산책과 유람선을 같은 날 묶어 즐기기 좋습니다. 유람선 운항 시즌과 시간은 미리 확인하세요.', 'Pair a lakeside walk with a boat trip on the same day; check the cruise season and times in advance.', '湖畔の散策と遊覧船を同じ日に組み合わせるのがおすすめです。遊覧船の運航時期と時間は事前に確認を。'],
      ['공항에서 시내: 취리히 공항 기차역에서 열차를 타면 취리히 중앙역까지 10여 분입니다. 스위스 다른 도시로 가는 열차도 공항에서 바로 탑니다.', 'Airport to city: trains from Zurich Airport station reach Zürich HB in just over 10 minutes, and many intercity trains depart straight from the airport.', '空港から市内へ：チューリッヒ空港駅から列車でチューリッヒ中央駅まで10分あまりです。スイス各地への列車も空港から直接出ています。'],
    ],
  },
  basel: {
    h: [
      ['바젤 대성당(뮌스터)', 'Basel Minster', 'バーゼル大聖堂', '붉은 사암과 색 기와 지붕의 대성당으로, 뒤편 테라스에서 라인강이 내려다보입니다.', 'A red-sandstone cathedral with coloured roof tiles; the terrace behind overlooks the Rhine.', '赤い砂岩と色瓦の屋根の大聖堂で、裏のテラスからライン川が見下ろせます。'],
      ['바젤 시청', 'Basel Town Hall', 'バーゼル市庁舎', '붉은 외벽과 벽화가 인상적인 시장 광장의 시청입니다.', 'The striking red town hall with painted walls on the Marktplatz.', '赤い外壁と壁画が印象的なマルクト広場の市庁舎です。'],
      ['바젤 시립 미술관', 'Kunstmuseum Basel', 'バーゼル市立美術館', '세계에서 오래된 공공 미술관 중 하나로 꼽히는 미술관입니다.', 'Counted among the world’s oldest public art collections.', '世界で最も古い公共美術館の一つとされる美術館です。'],
      ['바이엘러 재단 미술관', 'Fondation Beyeler', 'バイエラー財団美術館', '렌초 피아노가 설계한 건물에서 근현대 미술 컬렉션과 기획전을 볼 수 있는 미술관입니다.', 'A Renzo Piano–designed museum showing modern art and major exhibitions.', 'レンゾ・ピアノ設計の建物で近現代美術のコレクションと企画展が見られる美術館です。'],
      ['바젤 동물원', 'Basel Zoo', 'バーゼル動物園', '현지에서 \'졸리\'라 불리는 스위스에서 가장 오래된 동물원으로, 시내 중심에서 걸어갈 수 있습니다.', 'Switzerland\'s oldest zoo, known locally as \'Zolli\', within walking distance of the centre.', '地元で「ツォリ」と呼ばれるスイス最古の動物園で、中心部から歩いて行けます。'],
    ],
    t: [
      ['라인강을 건너는 작은 나룻배(페리)는 강물의 흐름만으로 움직이는 바젤의 명물입니다.', 'Basel’s little Rhine ferries cross the river powered only by the current.', 'ライン川を渡る小さな渡し船は川の流れだけで動くバーゼルの名物です。'],
      ['프랑스·독일과 맞닿은 국경 도시라 이웃 나라 마을까지 대중교통으로 갈 수 있지만, 노선과 운행은 바젤 관광청 안내에서 확인하세요.', 'A border city with France and Germany; public transport reaches neighbouring towns, but check routes and schedules on Basel Tourism’s guide.', 'フランス・ドイツと接する国境の街で隣国の町まで公共交通で行けますが、路線と運行はバーゼル観光局の案内で確認を。'],
      ['공항에서 시내: 바젤-뮐루즈 유로에어포트의 스위스 쪽 출구에서 50번 버스를 타면 바젤 SBB역까지 약 20분입니다.', 'Airport to city: bus 50 from the Swiss side of EuroAirport Basel-Mulhouse runs to Basel SBB station in about 20 minutes.', '空港から市内へ：バーゼル・ミュルーズ・ユーロエアポートのスイス側出口から50番バスでバーゼルSBB駅まで約20分です。'],
      ['도시 간 이동: 바젤 SBB역에서 기차를 타면 취리히 1시간 안팎, 인터라켄 2시간 안팎입니다. 바젤 SBB역에는 프랑스행 열차 승강장도 함께 있습니다.', 'Between cities: trains from Basel SBB reach Zurich in about an hour and Interlaken in about two; the station also has platforms for French trains.', '都市間の移動：バーゼルSBB駅から列車でチューリッヒまで約1時間、インターラーケンまで約2時間です。駅にはフランス行き列車のホームもあります。'],
    ],
  },
  riga: {
    h: [
      ['리가 구시가지', 'Riga Old Town', 'リガ旧市街', '유네스코 세계유산으로, 중세 골목과 교회 탑이 모여 있습니다.', 'A UNESCO-listed old town of medieval lanes and church spires.', '世界遺産で、中世の路地や教会の塔が集まっています。'],
      ['검은 머리 전당', 'House of the Blackheads', 'ブラックヘッドの会館', '시청 광장에 있는 화려한 길드 건물로, 리가 구시가지를 대표하는 역사 건축물입니다.', 'The ornate guild house on Town Hall Square, one of the Old Town’s landmark historic buildings.', '市庁舎広場にある豪華なギルド会館で、リガ旧市街を代表する歴史的建築です。'],
      ['아르누보 거리', 'Art Nouveau District', 'アール・ヌーヴォー地区', '알베르타 거리를 중심으로 장식이 화려한 아르누보 건물이 늘어서 있습니다.', 'Alberta iela and nearby streets are lined with ornate Art Nouveau facades.', 'アルベルタ通りを中心に装飾豊かなアール・ヌーヴォー建築が並びます。'],
      ['리가 중앙시장', 'Riga Central Market', 'リガ中央市場', '옛 비행선 격납고를 개조한 대형 시장입니다.', 'A huge market housed in former Zeppelin hangars.', '旧ツェッペリン格納庫を改装した大きな市場です。'],
      ['라트비아 국립미술관', 'Latvian National Museum of Art', 'ラトビア国立美術館', '에스플라나데 공원 옆 미술관으로, 라트비아와 발트 지역의 미술을 볼 수 있습니다.', 'Beside Esplanade Park, showing Latvian and Baltic art.', 'エスプラナーデ公園の隣にある美術館で、ラトビアとバルト地域の美術を展示します。'],
    ],
    t: [
      ['구시가지는 작아서 걸어서 둘러보기 좋습니다.', 'The Old Town is compact and easy to explore on foot.', '旧市街は小さく、歩いて回りやすいです。'],
      ['구시가지와 중앙시장은 가까워 한 번에 묶어 둘러볼 수 있습니다. 탈린·빌뉴스로 가는 버스는 운행일과 시간을 운영사에서 확인하세요.', 'The Old Town and Central Market are close enough to combine; check dates and times with the bus operator for trips to Tallinn or Vilnius.', '旧市街と中央市場は近いので一緒に回れます。タリンやヴィリニュスへのバスは運行日と時間を運行会社で確認を。'],
      ['공항에서 시내: 리가 공항에서 22번 버스를 타면 구시가지 근처까지 갑니다. 택시는 공항 공식 승차장에서 타세요.', 'Airport to city: bus 22 runs from Riga Airport to near the old town; take taxis from the official rank.', '空港から市内へ：リガ空港から22番バスで旧市街の近くまで行けます。タクシーは空港の公式乗り場から乗りましょう。'],
    ],
  },
  gdansk: {
    h: [
      ['드우기 타르크(긴 시장 거리)', 'Long Market (Długi Targ)', 'ドゥーギ・タルク（長い市場）', '알록달록한 상인 가옥과 넵튠 분수가 있는 구시가지 중심 거리입니다.', 'The old-town main street of colourful merchant houses and the Neptune Fountain.', 'カラフルな商人の家とネプチューンの噴水がある旧市街の目抜き通りです。'],
      ['모트와바강 변 크레인', 'Gdańsk Crane (Żuraw)', 'クレーン（ジュラフ）', '중세 항구 크레인으로, 강변 산책로의 상징입니다.', 'A medieval port crane, the symbol of the riverside promenade.', '中世の港のクレーンで、川沿いの遊歩道の象徴です。'],
      ['제2차 세계대전 박물관', 'Museum of the Second World War', '第二次世界大戦博物館', '제2차 세계대전의 역사를 폭넓게 보여주는 대형 박물관입니다.', 'A major museum presenting the history of the Second World War.', '第二次世界大戦の歴史を幅広く伝える大きな博物館です。'],
      ['유럽 연대 센터', 'European Solidarity Centre', 'ヨーロッパ連帯センター', '자유노조 \'연대\'가 탄생한 그단스크 조선소 옆에 있는 박물관으로, 폴란드 민주화 과정을 전시합니다.', 'A museum beside the Gdańsk Shipyard telling the story of Solidarity and Poland\'s road to democracy.', '「連帯」が生まれたグダニスク造船所の隣にある博物館で、ポーランド民主化の歩みを展示します。'],
      ['말보르크성', 'Malbork Castle', 'マルボルク城', '튜턴 기사단이 세운 세계 최대 규모의 벽돌 성으로, 유네스코 세계유산입니다. 기차로 당일 왕복이 가능합니다.', 'The Teutonic Order\'s vast brick castle, a UNESCO site and an easy day trip by train.', 'ドイツ騎士団が築いた世界最大級のれんがの城で、世界遺産です。列車で日帰りできます。'],
    ],
    t: [
      ['발트해 연안이라 날씨가 날마다 달라지니, 출발 직전에 일기예보를 확인하세요.', 'Weather on the Baltic coast changes day to day, so check the forecast just before you go.', 'バルト海沿岸は日によって天気が変わるので、出発直前に天気予報を確認しましょう。'],
      ['소폿·그디니아와 함께 「트리시티」로 불리며 근교 열차로 오갈 수 있습니다. 운행 정보는 지역 열차 운영사에서 확인하세요.', 'With Sopot and Gdynia it forms the “Tricity”, linked by local trains; check the regional operator’s timetable.', 'ソポト・グディニャとともに「三連都市」と呼ばれ、近郊列車で行き来できます。運行情報は地域鉄道会社で確認を。'],
      ['공항에서 시내: 그단스크 공항역에서 PKM 열차를 타면 그단스크 브제슈치역에 닿고, 여기서 근교열차로 구시가지 쪽 중앙역까지 이어집니다.', 'Airport to city: PKM trains from Gdańsk Airport station run to Gdańsk Wrzeszcz, where suburban trains continue to Gdańsk Główny by the old town.', '空港から市内へ：グダニスク空港駅からPKM列車でグダニスク・ヴジェシュチ駅へ行き、近郊列車で旧市街近くの中央駅へ向かえます。'],
    ],
  },
  bruges: {
    h: [
      ['마르크트 광장과 종탑', 'Markt and Belfry', 'マルクト広場と鐘楼', '중세 종탑이 서 있는 중앙 광장으로, 종탑에 오르면 시내가 내려다보입니다.', 'The main square under the medieval Belfry, which you can climb for views.', '中世の鐘楼が立つ中央広場で、鐘楼に登ると街を見渡せます。'],
      ['운하 보트', 'Canal boat tour', '運河ボート', '운하를 따라 도는 보트에서 중세 도시 풍경을 봅니다.', 'See the medieval city from a canal boat.', '運河を巡るボートから中世の街並みを眺めます。'],
      ['성혈 성당', 'Basilica of the Holy Blood', '聖血礼拝堂', '부르크 광장에 있는 예배당으로, 성혈 유물과 관련된 전승으로 알려져 있습니다.', 'A chapel on Burg Square associated with the relic of the Holy Blood.', 'ブルク広場にある礼拝堂で、聖血の聖遺物にまつわる伝承で知られます。'],
      ['흐루닝어 미술관', 'Groeningemuseum', 'グルーニング美術館', '얀 반 에이크 등 플랑드르 초기 회화를 대표하는 작품을 모은 브뤼헤 시립 미술관입니다.', 'Bruges\' city art museum, home to Flemish Primitives such as Jan van Eyck.', 'ヤン・ファン・エイクら初期フランドル絵画の名品を集めたブルッヘ市立美術館です。'],
      ['베긴회 수도원(베햐인호프)', 'Beguinage (Begijnhof)', 'ベギン会修道院', '흰 집들과 나무가 둘러싼 조용한 안뜰로, 유네스코 세계유산 플랑드르 베긴회 수도원 중 하나입니다.', 'A quiet courtyard of whitewashed houses, part of the UNESCO-listed Flemish Béguinages.', '白い家並みと木々に囲まれた静かな中庭で、世界遺産のフランドル地方のベギン会修道院群の一つです。'],
    ],
    t: [
      ['브뤼셀에서 기차로 당일치기가 가능하지만, 저녁의 조용한 운하를 보려면 1박을 추천합니다. 소요 시간은 SNCB 시간표에서 확인하세요.', 'Bruges is an easy train day trip from Brussels, but stay a night to see the quiet canals in the evening; check journey times on the SNCB timetable.', 'ブリュッセルから電車で日帰りもできますが、夜の静かな運河を見るなら1泊がおすすめです。所要時間はSNCBの時刻表で確認を。'],
      ['구시가지는 걸어서 충분히 다닐 수 있습니다.', 'The historic centre is easily walkable.', '旧市街は歩いて十分に回れます。'],
      ['공항에서 시내: 브뤼헤에는 큰 공항이 없어 보통 브뤼셀 공항에서 기차를 탑니다. 브뤼셀에서 갈아타면 1시간 반 안팎입니다.', 'Airport to city: Bruges has no major airport, so most travellers take the train from Brussels Airport, changing in Brussels — about 1.5 hours.', '空港から市内へ：ブルッヘには大きな空港がないため、ブリュッセル空港から列車で向かうのが一般的です。ブリュッセルで乗り換えて1時間半ほどです。'],
    ],
  },
  harbin: {
    h: [
      ['빙설대세계', 'Harbin Ice and Snow World', '氷雪大世界', '쑹화강의 얼음으로 지은 거대한 성과 미끄럼틀이 밤마다 조명으로 빛나는 겨울 테마파크입니다.', 'A winter theme park of giant castles and slides carved from Songhua River ice, lit up every night.', '松花江の氷で造った巨大な城や滑り台が毎晩ライトアップされる冬のテーマパークです。'],
      ['중앙대가', 'Central Street', '中央大街', '20세기 초 바로크·비잔틴 양식 건물이 늘어선 약 1.4km의 돌길 보행자 거리입니다.', 'A 1.4 km cobbled pedestrian street lined with early-1900s Baroque and Byzantine buildings.', '20世紀初めのバロック・ビザンチン様式の建物が並ぶ約1.4kmの石畳の歩行者天国です。'],
      ['성 소피아 성당', 'St Sophia Cathedral', '聖ソフィア大聖堂', '1907년에 지은 비잔틴 양식의 옛 러시아 정교회 성당으로, 하얼빈의 상징입니다.', 'A Byzantine-style former Russian Orthodox church built in 1907, the city’s landmark.', '1907年に建てられたビザンチン様式の旧ロシア正教会で、ハルビンの象徴です。'],
      ['태양도 눈 조각 박람회', 'Sun Island Snow Sculpture Expo', '太陽島雪像博覧会', '1988년부터 해마다 열리는 눈 조각 전시로, 낮에 보기 좋습니다.', 'An annual snow-sculpture show since 1988, best seen by day.', '1988年から毎年開かれる雪像の展示で、昼間の見学がおすすめです。'],
    ],
    t: [
      ['빙설대세계는 해 질 무렵부터 조명이 켜지므로 오후 늦게 들어가 낮과 밤 풍경을 함께 보는 일정이 좋습니다.', 'The Ice and Snow World lights up at dusk, so arrive in late afternoon to see it by day and night.', '氷雪大世界は日没ごろから点灯するので、午後遅めに入って昼と夜の景色を両方見るのがおすすめです。'],
      ['혹한에서는 휴대폰 배터리가 빨리 닳으니 보조 배터리를 안주머니에 넣어 두세요. 결제는 알리페이·위챗페이를 준비하면 편합니다.', 'Phone batteries drain fast in the deep cold, so keep a power bank in an inner pocket; Alipay or WeChat Pay makes paying easy.', '厳寒ではスマートフォンの電池が早く減るので、モバイルバッテリーを内ポケットに入れておきましょう。支払いはアリペイ・ウィーチャットペイがあると便利です。'],
    ],
  },
  lyon: {
    h: [
      ['푸르비에르 대성당', 'Basilica of Notre-Dame de Fourvière', 'フルヴィエールのノートルダム大聖堂', '언덕 위의 대성당으로, 푸니쿨라를 타고 올라가면 리옹 시내가 한눈에 보입니다.', 'The hilltop basilica; ride the funicular up for a view over the whole city.', '丘の上の大聖堂で、ケーブルカーで上ると市内が一望できます。'],
      ['비유 리옹과 트라불', 'Vieux Lyon and the traboules', 'ヴュー・リヨンとトラブール', '유럽에서 손꼽히는 르네상스 구시가지로, 건물 사이를 잇는 비밀 통로(트라불) 일부를 걸어 볼 수 있습니다.', 'One of Europe’s great Renaissance quarters, with some of its hidden passageways (traboules) open to walk.', 'ヨーロッパ有数のルネサンス期の旧市街で、建物の間を抜ける抜け道（トラブール）の一部を歩けます。'],
      ['레 알 폴 보퀴즈', 'Les Halles de Lyon Paul Bocuse', 'レ・アール・ド・リヨン ポール・ボキューズ', '치즈·샤퀴테리·빵 가게가 모인 실내 시장으로, 리옹 미식을 맛보기 좋습니다.', 'An indoor food market of cheesemongers, butchers and bakers — a taste of Lyon’s cuisine.', 'チーズやシャルキュトリー、パンの店が集まる屋内市場で、リヨンの美食を味わえます。'],
      ['콩플뤼앙스 박물관', 'Musée des Confluences', 'コンフリュアンス博物館', '론강과 손강이 만나는 곳의 해체주의 건축 박물관으로, 자연사와 인류 문화를 함께 다룹니다.', 'A deconstructivist museum where the Rhône and Saône meet, covering natural history and human cultures.', 'ローヌ川とソーヌ川の合流点に立つ脱構築主義建築の博物館で、自然史と人類の文化を扱います。'],
      ['포르비에르 로마 극장과 루그두눔 박물관', 'Fourvière Roman Theatres and Lugdunum Museum', 'フルヴィエールのローマ劇場とルグドゥヌム博物館', '푸르비에르 언덕에는 로마 시대 갈리아의 중심지였던 루그두눔의 대극장과 오데온 유적이 남아 있고, 인근 박물관에서 발굴 유물을 볼 수 있습니다.', 'Fourvière Hill preserves the Great Theatre and Odeon of Roman Lugdunum, once a centre of Roman Gaul; the nearby museum displays archaeological finds.', 'フルヴィエールの丘には、ローマ時代のガリアの中心地ルグドゥヌムの大劇場とオデオンが残り、近くの博物館で出土品を見学できます。'],
    ],
    t: [
      ['부숑(bouchon)은 리옹 전통 요리를 내는 소박한 식당입니다. 인기 있는 곳은 저녁 예약을 해 두세요.', 'Bouchons are casual restaurants serving traditional Lyon dishes; book popular ones for dinner.', 'ブションはリヨンの伝統料理を出す気取らない食堂です。人気店は夕食を予約しておきましょう。'],
      ['빛의 축제 기간에는 중심가 일부가 보행자 전용이 되고 대중교통이 붐비니 걸어서 다닐 계획을 세우세요.', 'During the Festival of Lights parts of the centre become pedestrian-only and transit is packed, so plan to walk.', '光の祭典の期間は中心部の一部が歩行者専用になり公共交通も混むので、歩いて回る計画を立てましょう。'],
      ['공항에서 시내: 리옹 생텍쥐페리 공항에서 론익스프레스 트램을 타면 파르디외역까지 30분이 채 안 걸립니다.', 'Airport to city: the Rhônexpress tram runs from Lyon Saint-Exupéry Airport to Part-Dieu station in under 30 minutes.', '空港から市内へ：リヨン・サンテグジュペリ空港からローヌエクスプレスのトラムでパールデュー駅まで30分かかりません。'],
    ],
  },
  'quebec-city': {
    h: [
      ['샤토 프롱트낙과 뒤프랭 테라스', 'Château Frontenac and Dufferin Terrace', 'シャトー・フロンテナックとデュフラン・テラス', '구시가지를 내려다보는 성 모양 호텔과, 겨울이면 썰매장이 들어서는 강변 산책로입니다.', 'The castle-like hotel above the old town and the riverside boardwalk that gets a toboggan run in winter.', '旧市街を見下ろす城のようなホテルと、冬にはそり滑りができる川沿いの遊歩道です。'],
      ['쁘띠 샹플랭 거리', 'Rue du Petit-Champlain', 'プチ・シャンプラン通り', '북미에서 손꼽히게 오래된 상점가로, 겨울에는 눈 덮인 거리를 조명 트리가 밝힙니다.', 'One of North America’s oldest shopping streets, lit with illuminated trees in the snow.', '北米有数の古い商店街で、冬は雪の通りをライトアップされたツリーが照らします。'],
      ['몽모랑시 폭포', 'Montmorency Falls', 'モンモランシー滝', '나이아가라보다 높은 폭포로, 겨울에는 얼어붙은 절벽과 얼음 언덕을 볼 수 있습니다.', 'Falls taller than Niagara; in winter the cliffs freeze over into ice walls.', 'ナイアガラより高い滝で、冬は凍りついた崖や氷の丘が見られます。'],
      ['퀘벡 국립미술관', 'Musée national des beaux-arts du Québec', 'ケベック国立美術館', '아브라함 평원 공원 안에 있는 미술관으로, 퀘벡 미술과 이누이트 미술 컬렉션이 있습니다.', 'Inside the Plains of Abraham park, with Quebec and Inuit art collections.', 'アブラハム平原公園内にある美術館で、ケベック美術とイヌイット美術のコレクションがあります。'],
      ['플라스 로열', 'Place Royale', 'ロワイヤル広場', '1608년 사뮈엘 드 샹플랭이 퀘벡의 첫 상설 프랑스 정착지를 세운 역사 광장입니다. 주변의 석조 건물과 노트르담 데 빅투아르 교회가 광장의 역사를 보여 줍니다.', 'The historic square where Samuel de Champlain established Québec’s first permanent French settlement in 1608. Its stone buildings and Notre-Dame-des-Victoires Church reflect the area’s history.', '1608年にサミュエル・ド・シャンプランがケベック初の恒久的なフランス人入植地を築いた歴史ある広場です。周囲の石造建築やノートルダム・デ・ヴィクトワール教会が、この場所の歴史を伝えています。'],
    ],
    t: [
      ['프랑스어가 공용어지만 관광지에서는 영어도 잘 통합니다. 인사로 「봉주르」를 건네면 좋아합니다.', 'French is the official language, but English works fine in tourist areas; a “bonjour” goes down well.', 'フランス語が公用語ですが、観光地では英語もよく通じます。「ボンジュール」と挨拶すると喜ばれます。'],
      ['구시가지는 언덕과 계단이 많아, 아래 동네와 위 동네 사이는 푸니쿨라를 타면 편합니다.', 'The old town is hilly; the funicular links the Lower and Upper Town.', '旧市街は坂や階段が多く、下町と上町の間はケーブルカーが便利です。'],
      ['퀘벡시티 공항에서는 RTC 80번 버스로 도심, 76번 버스로 생트푸아 방면을 연결할 수 있고, 800·801번으로 환승할 수 있어요.', 'RTC bus 80 connects the airport area with downtown, while route 76 serves Sainte-Foy; routes 800 and 801 provide connections onward.', 'ケベック・シティ空港からはRTC 80番で中心部、76番でサント＝フォワ方面へ行け、800・801番に乗り継げます。'],
    ],
  },
  porto: {
    h: [
      ['리베이라와 동 루이스 1세 다리', 'Ribeira and the Dom Luís I Bridge', 'リベイラとドン・ルイス1世橋', '강변의 알록달록한 집들과 2층 철교가 유네스코 세계유산 구역입니다. 다리 위층을 걸어 건너면 강 건너 전망이 좋습니다.', 'Colourful riverside houses and the double-decker iron bridge form the UNESCO-listed core; walk the upper deck for views.', '川沿いのカラフルな家並みと2層の鉄橋が世界遺産の中心です。橋の上層を歩いて渡ると眺めが抜群です。'],
      ['빌라 노바 드 가이아 와인 저장고', 'Port wine cellars, Vila Nova de Gaia', 'ヴィラ・ノヴァ・デ・ガイアのワイン貯蔵庫', '강 건너편에 포트와인 회사들의 저장고가 모여 있어 견학과 시음을 할 수 있습니다.', 'Across the river, port houses open their lodges for tours and tastings.', '対岸にポートワイン会社の貯蔵庫が集まり、見学や試飲ができます。'],
      ['렐루 서점', 'Livraria Lello', 'レロ書店', '붉은 곡선 계단으로 유명한 1906년 개업 서점입니다. 입장권을 미리 예약하면 줄을 덜 섭니다.', 'A bookshop from 1906 famous for its curving red staircase; book entry ahead to cut the queue.', '赤い曲線の階段で有名な1906年創業の書店です。入場券を予約すると並ぶ時間が減ります。'],
      ['클레리구스 탑', 'Clérigos Tower', 'クレリゴスの塔', '바로크 양식의 종탑으로, 계단을 올라가면 포르투 구시가지 지붕과 도심을 내려다볼 수 있습니다.', 'A Baroque bell tower with views over the rooftops of Porto’s historic centre from the top.', 'バロック様式の鐘楼で、頂上からポルト旧市街の屋根並みと中心部を見渡せます。'],
      ['포르투 대성당', 'Porto Cathedral (Sé do Porto)', 'ポルト大聖堂（セー・ド・ポルト）', '도시의 언덕 위에 자리한 로마네스크 양식의 대성당으로, 회랑의 아줄레주 장식도 볼거리입니다.', 'A Romanesque cathedral on the city hill, also known for the azulejo tiles in its cloister.', '街の丘に建つロマネスク様式の大聖堂で、回廊のアズレージョ装飾も見どころです。'],
    ],
    t: [
      ['구시가지는 가파른 언덕이 많아 편한 신발이 필수입니다. 강변과 윗동네 사이는 푸니쿨라(기다 푸니쿨라)를 타면 편합니다.', 'The old town is steep, so wear comfortable shoes; the Guindais funicular links the river to the upper town.', '旧市街は急な坂が多いので歩きやすい靴が必須です。川沿いと上の街の間はギンダイスのケーブルカーが便利です。'],
      ['공항에서 시내: 포르투 공항에서 메트로 E선(보라색)을 타면 시내 트린다드역까지 30분 안팎입니다.', 'Airport to city: Metro line E (violet) runs from Porto Airport to Trindade in the centre in about 30 minutes.', '空港から市内へ：ポルト空港から地下鉄E線（紫）で中心部のトリンダーデ駅まで30分ほどです。'],
    ],
  },
  seville: {
    h: [
      ['세비야 대성당과 히랄다 탑', 'Seville Cathedral and the Giralda', 'セビリア大聖堂とヒラルダの塔', '세계에서 손꼽히게 큰 고딕 성당으로, 경사로를 따라 히랄다 탑에 오르면 시내가 내려다보입니다.', 'One of the largest Gothic cathedrals in the world; ramps lead up the Giralda tower for city views.', '世界有数の大きさのゴシック大聖堂で、スロープを上ってヒラルダの塔から市内を見渡せます。'],
      ['세비야 알카사르', 'Real Alcázar of Seville', 'セビリアのアルカサル', '이슬람 양식이 어우러진 왕궁과 넓은 정원으로, 시간 지정 입장권을 미리 사 두는 것이 좋습니다.', 'A royal palace in Mudéjar style with vast gardens; buy timed tickets in advance.', 'イスラム様式が融合した王宮と広い庭園で、時間指定券を事前に買っておくのがおすすめです。'],
      ['스페인 광장', 'Plaza de España', 'スペイン広場', '1929년 박람회 때 지은 반원형 광장으로, 스페인 각 지방을 그린 타일 벤치와 운하가 있습니다. 무료로 들어갈 수 있습니다.', 'The semicircular plaza built for the 1929 exposition, with a canal and tiled benches for each Spanish province; free to enter.', '1929年の博覧会のために造られた半円形の広場で、運河とスペイン各地方を描いたタイルのベンチがあります。入場無料です。'],
      ['황금의 탑', 'Torre del Oro', '黄金の塔（トーレ・デル・オロ）', '과달키비르강변에 세워진 역사적인 방어 탑으로, 현재는 해군 박물관으로 이용됩니다.', 'A historic defensive tower beside the Guadalquivir, now used as a naval museum.', 'グアダルキビル川沿いに建つ歴史的な防御塔で、現在は海軍博物館として利用されています。'],
      ['인디아스 고문서관', 'General Archive of the Indies', 'インディアス総合古文書館', '스페인과 아메리카 대륙의 역사 자료를 소장한 기록 보관소로, 세비야 대성당과 알카사르 인근에 있습니다.', 'An archive holding historical records on Spain and the Americas, near the cathedral and the Alcázar.', 'スペインとアメリカ大陸に関する歴史資料を所蔵する文書館で、大聖堂とアルカサルの近くにあります。'],
    ],
    t: [
      ['플라멩코는 타블라오(전문 공연장)나 플라멩코 박물관 공연으로 보는 것이 일반적입니다. 인기 공연은 예약하세요.', 'Flamenco is usually seen at a tablao or the flamenco museum’s shows; book popular ones ahead.', 'フラメンコはタブラオ（専門の劇場）やフラメンコ博物館の公演で見るのが一般的です。人気の公演は予約を。'],
      ['공항에서 시내: 세비야 공항에서 EA 공항버스를 타면 산타후스타역을 거쳐 시내(플라사 데 아르마스)까지 35분 안팎입니다.', 'Airport to city: the EA airport bus runs via Santa Justa station to Plaza de Armas in about 35 minutes.', '空港から市内へ：セビリア空港からEA空港バスでサンタ・フスタ駅を経て市内（プラサ・デ・アルマス）まで35分ほどです。'],
    ],
  },
  milan: {
    h: [
      ['밀라노 대성당(두오모)', 'Milan Cathedral (Duomo)', 'ミラノ大聖堂（ドゥオーモ）', '수많은 첨탑이 솟은 고딕 대성당으로, 계단이나 엘리베이터로 지붕 테라스에 올라가 첨탑 사이를 걸을 수 있습니다.', 'A Gothic cathedral bristling with spires; climb or take the lift to walk among them on the roof terraces.', '無数の尖塔がそびえるゴシック大聖堂で、階段かエレベーターで屋上テラスに上り、尖塔の間を歩けます。'],
      ['최후의 만찬(산타 마리아 델레 그라치에)', 'The Last Supper (Santa Maria delle Grazie)', '最後の晩餐（サンタ・マリア・デッレ・グラツィエ）', '레오나르도 다빈치의 벽화로, 소수 인원만 짧게 들어가 볼 수 있어 입장권이 금방 매진됩니다. 판매 시작일에 맞춰 예약하세요.', 'Leonardo’s mural, seen in small groups for a short slot; tickets sell out fast, so book when sales open.', 'レオナルド・ダ・ヴィンチの壁画で、少人数で短時間しか入れず入場券はすぐ売り切れます。販売開始に合わせて予約を。'],
      ['스포르체스코성', 'Sforza Castle', 'スフォルツェスコ城', '르네상스 시대 성 안에 여러 박물관이 있으며, 미켈란젤로의 마지막 조각 「론다니니의 피에타」를 볼 수 있습니다.', 'A Renaissance castle housing several museums, including Michelangelo’s last sculpture, the Rondanini Pietà.', 'ルネサンス期の城の中に複数の博物館があり、ミケランジェロ最後の彫刻「ロンダニーニのピエタ」が見られます。'],
      ['비토리오 에마누엘레 2세 갤러리아', 'Galleria Vittorio Emanuele II', 'ヴィットリオ・エマヌエーレ2世のガッレリア', '두오모 광장과 스칼라 극장을 잇는 유리 지붕 아케이드로, 바닥의 황소 모자이크가 유명합니다.', 'The glass-roofed arcade linking the Duomo square and La Scala, known for its bull mosaic.', 'ドゥオーモ広場とスカラ座を結ぶガラス屋根のアーケードで、床の雄牛のモザイクが有名です。'],
      ['라 스칼라 극장과 박물관', 'Teatro alla Scala and Museum', 'スカラ座と博物館', '밀라노 중심부의 오페라 극장입니다. 극장 박물관을 관람할 수 있으며, 무대 준비 상황에 따라 객석 내부가 보이는 경우도 있습니다.', 'An opera house in central Milan. Visitors can tour the theatre museum, and may see the historic auditorium from a box when rehearsals allow.', 'ミラノ中心部にあるオペラ劇場です。劇場博物館を見学でき、リハーサルなどの状況によってはボックス席から歴史ある客席を見られることもあります。'],
    ],
    t: [
      ['저녁 식사 전 아페리티보 문화가 있어, 바에서 음료를 시키면 간단한 안주가 함께 나오는 곳이 많습니다.', 'Milan loves aperitivo: many bars serve snacks with your pre-dinner drink.', '夕食前のアペリティーヴォ文化があり、バーで飲み物を頼むと軽いおつまみが付く店が多いです。'],
      ['공항에서 시내: 말펜사 공항에서 말펜사 익스프레스를 타면 카도르나역이나 중앙역까지 50분 안팎입니다. 리나테 공항은 지하철 M4선으로 시내와 연결됩니다.', 'Airport to city: the Malpensa Express runs to Cadorna or Centrale in about 50 minutes; Linate Airport is on Metro line M4.', '空港から市内へ：マルペンサ空港からマルペンサ・エクスプレスでカドルナ駅か中央駅まで50分ほどです。リナーテ空港は地下鉄M4線で市内とつながっています。'],
    ],
  },
  lucerne: {
    h: [
      ['카펠교', 'Chapel Bridge (Kapellbrücke)', 'カペル橋', '지붕 덮인 나무 다리로, 천장에 그려진 판화와 물 위의 팔각 급수탑이 루체른의 상징입니다.', 'The covered wooden bridge with painted roof panels and its octagonal water tower — the symbol of Lucerne.', '屋根付きの木造橋で、天井の板絵と水上の八角形の給水塔がルツェルンの象徴です。'],
      ['필라투스산', 'Mount Pilatus', 'ピラトゥス山', '세계에서 가장 가파른 톱니바퀴 열차(여름)와 곤돌라로 오르는 산으로, 정상에서 알프스와 호수가 내려다보입니다.', 'Climbed by the world’s steepest cogwheel railway (summer) and by gondola, with views over the Alps and the lake.', '世界一急勾配の登山鉄道（夏）とゴンドラで登る山で、山頂からアルプスと湖を見渡せます。'],
      ['스위스 교통박물관', 'Swiss Museum of Transport', 'スイス交通博物館', '기차·배·비행기·우주까지 스위스 교통의 역사를 직접 만져 보며 보는 대형 박물관입니다.', 'A large hands-on museum of Swiss transport, from trains and boats to planes and space.', '鉄道・船・飛行機から宇宙までスイスの交通史を体験しながら見られる大型博物館です。'],
      ['리기산', 'Mount Rigi', 'リギ山', '\'산들의 여왕\'으로 불리는 산으로, 호수 유람선과 유럽 최초의 산악 열차를 이어 타고 오를 수 있습니다.', 'The “Queen of the Mountains”, reached by lake steamer and Europe’s first mountain railway.', '「山の女王」と呼ばれる山で、湖の遊覧船とヨーロッパ最初の登山鉄道を乗り継いで登れます。'],
      ['빈사의 사자상', 'Lion Monument', '瀕死のライオン像', '바위 벽에 새긴 거대한 사자 조각으로, 1792년 파리에서 전사한 스위스 근위병을 추모합니다. 주변 공원은 연중 무료로 둘러볼 수 있습니다.', 'A monumental lion carved into a rock face, commemorating Swiss Guards who died in Paris in 1792. The surrounding park is open to visitors year-round.', '岩壁に刻まれた巨大なライオン像で、1792年にパリで亡くなったスイス衛兵を追悼しています。周囲の公園は一年を通して見学できます。'],
    ],
    t: [
      ['스위스 트래블 패스가 있으면 호수 유람선과 일부 산악 교통이 포함되거나 할인되니 조건을 확인하세요.', 'A Swiss Travel Pass covers lake boats and gives discounts on some mountain transport; check the terms.', 'スイストラベルパスがあれば湖の遊覧船が含まれ、一部の山岳交通は割引になるので条件を確認しましょう。'],
      ['가는 법: 취리히 중앙역에서 기차로 50분 안팎, 취리히 공항역에서 1시간 남짓입니다. 인터라켄과는 골든패스 노선으로 2시간 안팎입니다.', 'Getting there: trains take about 50 minutes from Zürich HB and just over an hour from Zurich Airport; Interlaken is about two hours on the GoldenPass line.', '行き方：チューリッヒ中央駅から列車で50分ほど、チューリッヒ空港駅から1時間あまりです。インターラーケンへはゴールデンパス路線で2時間ほどです。'],
    ],
  },
  granada: {
    h: [
      ['알람브라와 헤네랄리페', 'Alhambra and Generalife', 'アルハンブラ宮殿とヘネラリーフェ', '나스르 왕조 궁전의 섬세한 장식과 정원을 볼 수 있는 그라나다의 상징입니다. 나스르 궁전은 입장 시간이 지정됩니다.', 'Granada’s icon, with the intricate Nasrid Palaces and gardens; the Nasrid Palaces have a timed entry slot.', 'ナスル朝宮殿の繊細な装飾と庭園が見られるグラナダの象徴です。ナスル朝宮殿は入場時間が指定されます。'],
      ['알바이신과 산 니콜라스 전망대', 'Albaicín and the Mirador de San Nicolás', 'アルバイシンとサン・ニコラス展望台', '옛 무어인 마을의 골목을 올라가면 알람브라와 시에라 네바다가 한눈에 보이는 전망대가 나옵니다. 해 질 녘이 인기입니다.', 'Climb the old Moorish lanes to the viewpoint facing the Alhambra and Sierra Nevada, most popular at sunset.', '旧ムーア人街の路地を上ると、アルハンブラとシエラ・ネバダを望む展望台に着きます。夕暮れ時が人気です。'],
      ['왕실 예배당', 'Royal Chapel of Granada', 'グラナダ王室礼拝堂', '이사벨 여왕과 페르난도 왕이 잠든 예배당으로, 대성당 바로 옆에 있습니다.', 'Resting place of Queen Isabella and King Ferdinand, right beside the cathedral.', 'イサベル女王とフェルナンド王が眠る礼拝堂で、大聖堂のすぐ隣にあります。'],
      ['과학 공원', 'Parque de las Ciencias', '科学公園', '체험형 전시와 천문관, 열대 동물관 바이오돔이 있는 대형 과학관입니다.', 'A large hands-on science museum with a planetarium and the BioDomo tropical zoo.', '体験型展示やプラネタリウム、熱帯の動物館バイオドームがある大型科学館です。'],
      ['카르투하 수도원', 'Monastery of La Cartuja', 'カルトゥハ修道院', '안달루시아 바로크 건축을 대표하는 수도원입니다. 교회와 성구실, 성물실의 화려한 장식과 후안 산체스 코탄의 회화를 볼 수 있습니다.', 'A major example of Andalusian Baroque architecture, with richly decorated church spaces and paintings by Juan Sánchez Cotán.', 'アンダルシア・バロック建築を代表する修道院です。装飾豊かな教会空間やフアン・サンチェス・コターンの絵画を見学できます。'],
    ],
    t: [
      ['그라나다 바에서는 대부분 음료를 시키면 타파스가 무료로 함께 나옵니다. 한 곳에 오래 있기보다 여러 바를 옮겨 다니는 것이 현지식입니다.', 'In most Granada bars a free tapa comes with each drink; locals hop between bars rather than staying in one.', 'グラナダのバーでは飲み物を頼むとたいていタパスが無料で付きます。一軒に長居せず何軒もはしごするのが地元流です。'],
      ['공항에서 시내: 그라나다 공항에서는 항공편 도착에 맞춰 출발하는 ALSA 공항버스로 시내(그란비아 등)까지 45분 안팎입니다.', 'Airport to city: ALSA airport buses timed to flight arrivals reach the centre (Gran Vía and others) in about 45 minutes.', '空港から市内へ：グラナダ空港からは到着便に合わせて出るALSAの空港バスで中心部（グラン・ビアなど）まで45分ほどです。'],
    ],
  },
  valencia: {
    h: [
      ['예술과학도시', 'City of Arts and Sciences', '芸術科学都市', '칼라트라바가 설계한 미래적인 건물들에 유럽 최대급 수족관 오세아노그라픽과 과학관이 모여 있습니다.', 'Calatrava’s futuristic complex, home to the Oceanogràfic aquarium and a science museum.', 'カラトラバ設計の未来的な建物群に、ヨーロッパ最大級の水族館オセアノグラフィックや科学館が集まっています。'],
      ['실크 거래소(라 론하)', 'Silk Exchange (La Lonja de la Seda)', 'ラ・ロンハ（絹の取引所）', '나선형 기둥이 늘어선 후기 고딕 양식 상업 건물로, 유네스코 세계유산입니다. 일요일·공휴일은 무료입니다.', 'A late-Gothic merchants’ hall of twisted columns, UNESCO-listed; free on Sundays and holidays.', 'ねじれた柱が並ぶ後期ゴシック様式の商業建築で、世界遺産です。日曜・祝日は無料です。'],
      ['발렌시아 대성당', 'Valencia Cathedral', 'バレンシア大聖堂', '성배로 전해지는 \'성스러운 잔\'을 모신 대성당으로, 미겔레테 종탑에 오르면 구시가지가 내려다보입니다.', 'Home to a chalice venerated as the Holy Grail; climb the Micalet tower for old-town views.', '聖杯と伝わる「聖なる杯」を祀る大聖堂で、ミゲレテの鐘楼に上ると旧市街を見渡せます。'],
      ['알부페라 자연공원', 'Albufera Natural Park', 'アルブフェラ自然公園', '파에야용 쌀을 키우는 논과 석호가 펼쳐진 곳으로, 배를 타고 보는 일몰이 유명합니다.', 'Rice paddies and a lagoon where paella rice grows, famous for sunset boat rides.', 'パエリア用の米を育てる田んぼと潟湖が広がり、舟から見る夕日が有名です。'],
      ['세라노스 탑', 'Serranos Towers', 'セラノスの塔', '중세 발렌시아 성벽에 남아 있는 요새형 성문으로, 구시가지와 투리아 정원 사이에 서 있습니다.', 'A fortified gate surviving from Valencia’s medieval walls, between the old town and the Turia Gardens.', '中世バレンシアの城壁に残る要塞門で、旧市街とトゥリア庭園の間にあります。'],
    ],
    t: [
      ['진짜 발렌시아 파에야는 닭·토끼·콩을 넣고 점심에 먹는 음식입니다. 해산물 파에야와는 다른 요리입니다.', 'Authentic paella valenciana uses chicken, rabbit and beans and is eaten at lunch; seafood paella is a different dish.', '本場のパエリア・バレンシアーナは鶏・ウサギ・豆を使い、昼に食べる料理です。シーフードパエリアとは別物です。'],
      ['공항에서 시내: 발렌시아 공항역에서 메트로 3·5호선을 타면 갈아타지 않고 시내 중심까지 갑니다. 공항 구간은 요금이 더 붙습니다.', 'Airport to city: Metro lines 3 and 5 run from the airport station straight into the centre; the airport zone costs extra.', '空港から市内へ：バレンシア空港駅から地下鉄3・5号線で乗り換えなしに中心部へ行けます。空港区間は運賃が加算されます。'],
    ],
  },
  bordeaux: {
    h: [
      ['부르스 광장과 물의 거울', 'Place de la Bourse and the Water Mirror', 'ブルス広場と水の鏡', '18세기 광장 앞 얕은 물판에 건물이 비치는 보르도의 대표 풍경으로, 저녁 조명이 특히 아름답습니다.', 'Bordeaux’s signature view: the 18th-century square reflected in a shallow water mirror, especially lovely when lit at night.', '18世紀の広場が浅い水盤に映るボルドーを代表する風景で、夜のライトアップが特に美しいです。'],
      ['시테 뒤 뱅', 'La Cité du Vin', 'シテ・デュ・ヴァン', '세계 와인 문화를 체험하는 전시관으로, 꼭대기 전망대에서 와인 한 잔이 입장권에 포함됩니다.', 'An interactive museum of world wine culture; the ticket includes a glass at the rooftop belvedere.', '世界のワイン文化を体験できる施設で、入場券に最上階展望台でのワイン1杯が含まれます。'],
      ['페이베를랑 탑', 'Pey-Berland Tower', 'ペイ・ベルラン塔', '생탕드레 대성당 옆 종탑으로, 계단을 올라가면 보르도 시내가 내려다보입니다. 시간 지정 예약제입니다.', 'The cathedral’s bell tower; climb the stairs for city views, with timed booking.', 'サンタンドレ大聖堂の鐘楼で、階段を上るとボルドー市内を見渡せます。時間指定の予約制です。'],
      ['아키텐 박물관', 'Musée d’Aquitaine', 'アキテーヌ博物館', '선사 시대부터 근대 항구 도시까지 보르도와 남서부 프랑스의 역사를 다룹니다.', 'Bordeaux and south-west France from prehistory to the port city’s modern era.', '先史時代から近代の港町までボルドーと南西フランスの歴史を紹介します。'],
      ['빛의 수조', 'Bassins des Lumières', 'バッサン・デ・リュミエール', '옛 잠수함 기지의 거대한 수조와 벽면을 활용해 예술 작품을 투영하는 몰입형 디지털 아트 시설입니다.', 'An immersive digital-art venue projecting works across the vast basins and walls of a former submarine base.', '旧潜水艦基地の巨大な水槽や壁面に作品を投影する、没入型デジタルアート施設です。'],
    ],
    t: [
      ['구시가지와 강변 명소는 트램으로 이어져 1시간 동안 갈아탈 수 있는 1회권 하나로 대부분 다닐 수 있습니다.', 'Trams link the old town and riverside sights, and a one-hour single ticket covers transfers.', '旧市街と川沿いの名所はトラムで結ばれ、1時間乗り換え自由の1回券でほとんど回れます。'],
      ['공항에서 시내: 보르도 메리냐크 공항은 트램 A선 공항 정류장에서 시내로 갈 수 있고, 일반 1회권으로 탑니다.', 'Airport to city: tram line A runs from the Aéroport stop at Bordeaux-Mérignac into town on a standard single ticket.', '空港から市内へ：ボルドー・メリニャック空港のトラムA線「空港」停留所から市内へ行け、通常の1回券で乗れます。'],
    ],
  },
  hamburg: {
    h: [
      ['엘프필하모니 플라자', 'Elbphilharmonie Plaza', 'エルプフィルハーモニーのプラザ', '콘서트홀 중간층의 둘레 전망대로, 항구와 시내가 360도로 보입니다. 2026년 10월부터 유료(시간 지정권)입니다.', 'The wraparound viewing deck halfway up the concert hall, with 360° harbour views; ticketed since October 2026.', 'コンサートホール中層の周回展望デッキで、港と市内を360度見渡せます。2026年10月から有料（時間指定券）です。'],
      ['슈파이허슈타트', 'Speicherstadt', 'シュパイヒャーシュタット', '운하를 따라 붉은 벽돌 창고가 늘어선 유네스코 세계유산 지구로, 저녁 조명이 특히 아름답습니다.', 'UNESCO-listed red-brick warehouses along canals, especially beautiful when lit at night.', '運河沿いに赤れんがの倉庫が並ぶ世界遺産の地区で、夜のライトアップが特に美しいです。'],
      ['미니어처 원더랜드', 'Miniatur Wunderland', 'ミニチュア・ワンダーランド', '슈파이허슈타트 창고 안에 만든 세계 최대 규모의 철도 모형 전시장으로, 공항 모형에서 비행기가 뜨고 내립니다.', 'The world’s largest model railway inside a Speicherstadt warehouse, where even model planes take off.', 'シュパイヒャーシュタットの倉庫内にある世界最大級の鉄道模型展示で、空港模型では飛行機が離着陸します。'],
      ['함부르크 미술관(쿤스트할레)', 'Hamburger Kunsthalle', 'ハンブルク美術館', '중앙역 옆의 대형 미술관으로, 중세부터 현대까지 컬렉션을 갖추고 있습니다. 18세 미만은 무료입니다.', 'A major art museum beside the main station spanning the Middle Ages to today; free for under-18s.', '中央駅の隣にある大型美術館で、中世から現代までのコレクションがあります。18歳未満は無料です。'],
      ['성 미카엘 교회', 'St. Michael’s Church (Michel)', '聖ミヒャエル教会（ミヒャエル教会）', '함부르크의 바로크 양식 랜드마크로, 탑 전망대에서 항구와 도심을 볼 수 있습니다. 예배와 행사에 따른 관람 제한을 확인하세요.', 'Hamburg’s Baroque landmark, with a tower lookout over the harbour and city. Check access restrictions during services and events.', 'ハンブルクを代表するバロック様式の教会で、塔の展望台から港と市街を見渡せます。礼拝や行事に伴う見学制限を確認してください。'],
    ],
    t: [
      ['항구 페리(62번 등)는 일반 대중교통 승차권으로 탈 수 있어 저렴한 항구 유람 대신 이용하기 좋습니다.', 'Harbour ferries (such as line 62) take regular transit tickets — a cheap way to tour the port.', '港のフェリー（62番など）は通常の公共交通の乗車券で乗れるので、安く港を巡る方法としておすすめです。'],
      ['공항에서 시내: 함부르크 공항역에서 S반 S1을 타면 중앙역까지 25분 안팎이며, 시내 일반 1회권(AB)으로 탈 수 있습니다.', 'Airport to city: S-Bahn S1 runs from the airport station to the Hauptbahnhof in about 25 minutes on a regular Hamburg AB ticket.', '空港から市内へ：ハンブルク空港駅からSバーンS1で中央駅まで25分ほどで、市内の通常1回券（AB）で乗れます。'],
    ],
  },
  queenstown: {
    h: [
      ['스카이라인 곤돌라', 'Skyline Gondola', 'スカイライン・ゴンドラ', '곤돌라로 밥스 피크에 올라 호수와 리마커블스산맥을 내려다보고, 루지도 탈 수 있습니다.', 'Ride up Bob’s Peak for views over the lake and The Remarkables, with a luge track at the top.', 'ゴンドラでボブズピークに上り、湖とリマーカブルズ山脈を見下ろせます。リュージュもあります。'],
      ['TSS 언슬로 증기선', 'TSS Earnslaw', 'TSSアーンズロー号', '1912년부터 와카티푸 호수를 운항하는 증기선으로, 건너편 월터 피크 농장 투어와 묶을 수 있습니다.', 'A steamship sailing Lake Wakatipu since 1912, combinable with a Walter Peak farm tour.', '1912年からワカティプ湖を運航する蒸気船で、対岸のウォルターピーク農場ツアーと組み合わせられます。'],
      ['애로타운', 'Arrowtown', 'アロータウン', '1860년대 오타고 골드러시의 역사가 남은 마을입니다. 옛 광부 오두막이 늘어선 메인 스트리트와 중국인 광부촌을 둘러볼 수 있습니다.', 'A town shaped by the 1860s Otago gold rush, with historic miners’ cottages along its main street and a preserved Chinese settlement.', '1860年代のオタゴ・ゴールドラッシュの歴史が残る町です。鉱夫の小屋が並ぶメインストリートや中国人鉱夫の集落を見学できます。'],
      ['키위 파크', 'Kiwi Park', 'キーウィ・パーク', '시내 곤돌라 아래에 있는 야생동물 보호 공원으로, 뉴질랜드 토종 키위와 투아타라 등 토종 생물을 만날 수 있습니다.', 'A wildlife conservation park below the town gondola, home to native species including kiwi and tuatara.', '街のゴンドラ乗り場の下にある野生動物保護施設で、キーウィやムカシトカゲなどニュージーランド固有の生き物に出会えます。'],
      ['퀸스타운 가든스', 'Queenstown Gardens', 'クイーンズタウン・ガーデンズ', '와카티푸 호숫가 반도에 자리한 식물원 산책로입니다. 장미 정원과 오래된 나무를 둘러보고 호수와 산 전망을 즐길 수 있습니다.', 'A botanical-garden walk on a peninsula along Lake Wakatipu, with a rose garden, mature trees and lake-and-mountain views.', 'ワカティプ湖畔の半島にある植物園の散策路です。バラ園や大木を巡り、湖と山の眺めを楽しめます。'],
    ],
    t: [
      ['시내버스는 비카드(Bee Card)로 내면 현금보다 훨씬 쌉니다. 버스에서는 신용카드를 받지 않습니다.', 'Buses are far cheaper with a Bee Card than cash, and bank cards are not accepted on board.', '市バスはビーカード（Bee Card）で払うと現金よりずっと安くなります。車内ではクレジットカードが使えません。'],
      ['공항에서 시내: 퀸스타운 공항에서 시내까지는 오버스(Orbus) 버스나 택시로 20분 안팎입니다. 버스는 현금이나 비카드로만 냅니다.', 'Airport to city: Orbus buses or taxis take about 20 minutes into town; buses accept cash or Bee Card only.', '空港から市内へ：クイーンズタウン空港から市内まではオーバス（Orbus）のバスかタクシーで20分ほどです。バスは現金かビーカードのみです。'],
    ],
  },
  innsbruck: {
    h: [
      ['노르트케테 케이블카', 'Nordkette cable cars', 'ノルトケッテのケーブルカー', '시내에서 푸니쿨라와 케이블카를 갈아타고 해발 2,256m 하펠레카르까지 오르는 인스브루크의 대표 명소입니다.', 'Funicular and cable cars from the city up to Hafelekar at 2,256 m — Innsbruck’s signature trip.', '市内からケーブルカーを乗り継ぎ、標高2,256mのハーフェレカールまで上るインスブルックの代表的な名所です。'],
      ['황금 지붕', 'Golden Roof (Goldenes Dachl)', '黄金の小屋根', '금박 구리 기와 2,600여 장으로 덮은 구시가지의 발코니로, 인스브루크의 상징입니다.', 'The old-town balcony roofed with some 2,600 gilded copper tiles, symbol of Innsbruck.', '約2,600枚の金メッキの銅瓦で覆われた旧市街のバルコニーで、インスブルックの象徴です。'],
      ['암브라스 성', 'Ambras Castle', 'アンブラス城', '르네상스 시대 대공의 성으로, 세계에서 가장 오래된 박물관으로 불리는 수집품 전시실이 있습니다. 19세 미만은 무료입니다.', 'A Renaissance archduke’s castle with what is called the world’s oldest museum collection; free under 19.', 'ルネサンス期の大公の城で、世界最古の博物館と呼ばれる収集品の展示室があります。19歳未満は無料です。'],
      ['스와로브스키 크리스털 월드', 'Swarovski Crystal Worlds', 'スワロフスキー・クリスタルワールド', '근교 바텐스의 크리스털 테마 전시관으로, 시내에서 셔틀버스로 갈 수 있습니다.', 'A crystal-themed attraction in nearby Wattens, reached by shuttle bus from town.', '近郊ヴァッテンスにあるクリスタルをテーマにした施設で、市内からシャトルバスで行けます。'],
      ['인스브루크 황궁', 'Imperial Palace Innsbruck (Hofburg)', 'インスブルック王宮（ホーフブルク）', '막시밀리안 1세 시대에 완성된 합스부르크 왕궁으로, 마리아 테레지아 시대의 의전실과 역사적인 거처를 둘러볼 수 있습니다.', 'A Habsburg palace completed under Maximilian I, with ceremonial rooms and historic apartments associated with Maria Theresa.', 'マクシミリアン1世の時代に完成したハプスブルク家の宮殿で、マリア・テレジアゆかりの大広間や居室を見学できます。'],
    ],
    t: [
      ['시내버스·트램 1회권은 미리 사면 차내 구매보다 쌉니다. 차내에서 사면 추가 요금이 붙습니다.', 'Buy single bus and tram tickets in advance; buying on board costs extra.', '市バスやトラムの1回券は事前に買うと車内購入より安くなります。車内で買うと追加料金がかかります。'],
      ['공항에서 시내: 인스브루크 공항에서 F번 버스를 타면 시내와 중앙역까지 20분 안팎입니다.', 'Airport to city: bus F runs from Innsbruck Airport to the centre and main station in about 20 minutes.', '空港から市内へ：インスブルック空港からF番バスで市内・中央駅まで20分ほどです。'],
    ],
  },
  marseille: {
    h: [
      ['노트르담 드 라 가르드 대성당', 'Notre-Dame de la Garde', 'ノートルダム・ド・ラ・ギャルド寺院', '시내 가장 높은 언덕 위 성당으로, 마르세유 항구와 바다가 한눈에 보입니다. 입장은 무료입니다.', 'The basilica on the city’s highest hill, with sweeping views of the port and sea; free to enter.', '市内で一番高い丘の上の聖堂で、港と海が一望できます。入場無料です。'],
      ['뮈셈(유럽·지중해 문명 박물관)', 'Mucem', 'ミュセム（ヨーロッパ地中海文明博物館）', '항구 입구의 격자 외벽 건물과 옛 요새를 다리로 이은 박물관으로, 옥상 테라스에서 바다가 보입니다.', 'A lattice-clad museum linked by footbridge to the old fort at the harbour mouth, with a sea-view roof terrace.', '港の入口にある格子状の外壁の建物と古い要塞を橋で結んだ博物館で、屋上テラスから海が見えます。'],
      ['이프 성', 'Château d’If', 'イフ城', '소설 「몬테크리스토 백작」의 무대로 알려진 섬의 요새 감옥으로, 구항구에서 배로 갑니다. 배 요금은 따로입니다.', 'The island fortress-prison of The Count of Monte Cristo, reached by boat from the Vieux-Port (fare extra).', '小説『モンテ・クリスト伯』の舞台として知られる島の要塞監獄で、旧港から船で行きます。船代は別です。'],
      ['칼랑크 국립공원', 'Calanques National Park', 'カランク国立公園', '석회암 절벽 사이로 푸른 바다가 들어온 만이 이어지는 국립공원으로, 하이킹이나 유람선으로 둘러봅니다.', 'Limestone cliffs and turquoise coves, explored on foot or by boat.', '石灰岩の断崖の間に青い入り江が続く国立公園で、ハイキングか遊覧船で巡ります。'],
      ['롱샹 궁전', 'Palais Longchamp', 'ロンシャン宮殿', '뒤랑스강 물을 마르세유로 끌어온 운하 사업을 기념해 세운 건축물입니다. 중앙 분수와 양쪽 미술관·자연사박물관, 주변 공원을 함께 둘러볼 수 있습니다.', 'A monumental complex celebrating the canal that brought Durance water to Marseille, with a central fountain, two museums and surrounding parkland.', 'デュランス川の水をマルセイユに導いた運河事業を記念する建築群です。中央の噴水、左右の美術館・自然史博物館、周囲の公園を見学できます。'],
    ],
    t: [
      ['구항구 양쪽을 잇는 작은 페리(페리 보트)는 짧지만 마르세유의 오래된 명물입니다.', 'The tiny Ferry Boat crossing the Vieux-Port is short but a Marseille institution.', '旧港の両岸を結ぶ小さなフェリーボートは短い航路ですが、マルセイユの古い名物です。'],
      ['공항에서 시내: 마르세유 공항에서 공항 셔틀버스를 타면 생샤를역까지 30분 안팎입니다. 시내 대중교통 1회권을 묶은 할인권도 있습니다.', 'Airport to city: the airport shuttle bus reaches Saint-Charles station in about 30 minutes; combined tickets with city transit are available.', '空港から市内へ：マルセイユ空港から空港シャトルバスでサン・シャルル駅まで30分ほどです。市内交通の1回券を組み合わせた割引券もあります。'],
    ],
  },
  tainan: {
    h: [
      ['츠칸러우', 'Chihkan Tower', '赤崁楼', '네덜란드 시대 요새 터에 세운 누각과 사당으로, 타이난 구시가지의 상징입니다.', 'Pavilions and shrines on the site of a Dutch-era fort, symbol of old Tainan.', 'オランダ時代の要塞跡に建てられた楼閣と廟で、台南旧市街の象徴です。'],
      ['안핑 고성', 'Anping Old Fort', '安平古堡', '17세기 네덜란드가 세운 질란디아 요새 터로, 전망대에서 안핑 일대가 내려다보입니다.', 'The site of the 17th-century Dutch Fort Zeelandia, with views over Anping from its lookout.', '17世紀にオランダが築いたゼーランディア城の跡で、展望台から安平一帯を見渡せます。'],
      ['안핑 트리하우스', 'Anping Tree House', '安平樹屋', '옛 무역 회사 창고를 반얀나무 뿌리가 감싸 버린 독특한 공간입니다.', 'An old trading company warehouse engulfed by banyan roots.', 'かつての貿易会社の倉庫をガジュマルの根が覆い尽くした独特の空間です。'],
      ['치메이 박물관', 'Chimei Museum', '奇美博物館', '서양 미술·악기·무기와 갑옷·자연사 전시를 한곳에서 볼 수 있는 박물관입니다.', 'A museum presenting Western art, musical instruments, arms and armour, and natural history.', '西洋美術・楽器・武器と甲冑・自然史の展示を一度に見られる博物館です。'],
      ['텐드럼 문화촌', 'Ten Drum Culture Village', '十鼓仁糖文創園區', '옛 설탕 공장 창고와 산업 유산을 북 공연·문화 공간으로 되살린 야외 명소입니다.', 'A former sugar factory and its warehouses reimagined as a drumming and cultural destination.', '旧製糖工場の倉庫や産業遺産を、太鼓公演と文化の施設として再生した屋外スポットです。'],
    ],
    t: [
      ['츠칸러우·안핑 고성 등 시가 운영하는 고적은 대부분 오전 8시 반에 문을 열어, 더위를 피해 아침 일찍 둘러보기 좋습니다.', 'Most city-run historic sites, such as Chihkan Tower and Anping Old Fort, open at 8:30 a.m., so go early to beat the heat.', '赤崁楼や安平古堡など市が運営する古跡の多くは朝8時半に開くので、暑さを避けて朝早く回るのがおすすめです。'],
      ['가는 법: 고속철 타이난역은 시내에서 떨어져 있어, 연결된 사룬역에서 타이완철도 사룬선으로 갈아타 타이난역까지 갑니다. 국제선은 보통 가오슝 공항을 이용합니다.', 'Getting there: the HSR Tainan station is outside town; change at the linked Shalun station to the TRA Shalun Line for Tainan Station. International flights usually use Kaohsiung Airport.', '行き方：高鉄台南駅は市街から離れているため、連絡通路でつながる沙崙駅で台鉄沙崙線に乗り換えて台南駅へ。国際線はふつう高雄空港を使います。'],
      ['치메이 박물관은 시내 남쪽 런더구에 있습니다. 타이완철도 바오안역에서 걸어서 약 10분이며, 역 앞에서 홍3·홍4번 버스로도 갈 수 있습니다. 수요일 휴관 여부를 포함해 방문일 운영 정보를 확인하세요.', 'CHIMEI Museum is in Rende District south of the centre. It is about a 10-minute walk from Bao’an TRA station, or you can take Red 3 or Red 4 from the stop across from the station. Check the official visitor information for your date, including its Wednesday closure.', '奇美博物館は市中心部の南にある仁徳区にあります。台鉄保安駅から徒歩約10分、駅向かいの停留所から紅3・紅4番バスでも行けます。水曜休館を含め、訪問日の案内を公式サイトで確認しましょう。'],
    ],
  },
  warsaw: {
    h: [
      ['구시가지와 왕궁', 'Old Town and the Royal Castle', '旧市街と王宮', '전쟁 뒤 옛 그림과 자료를 바탕으로 재건한 구시가지로, 왕궁에서는 왕의 거처와 미술품을 볼 수 있습니다.', 'The Old Town rebuilt after the war from old paintings and records; the Royal Castle shows the royal apartments and art.', '戦後に古い絵画や資料をもとに再建された旧市街で、王宮では王の居室や美術品が見られます。'],
      ['바르샤바 봉기 박물관', 'Warsaw Uprising Museum', 'ワルシャワ蜂起博物館', '1944년 나치 점령에 맞선 시민 봉기를 체험형 전시로 보여 주는 박물관입니다. 목요일은 무료입니다.', 'An immersive museum of the 1944 uprising against Nazi occupation; free on Thursdays.', '1944年のナチス占領に抗した市民蜂起を体験型展示で伝える博物館です。木曜は無料です。'],
      ['폴린 폴란드 유대인 역사박물관', 'POLIN Museum of the History of Polish Jews', 'ポーリン・ポーランドユダヤ人歴史博物館', '폴란드 유대인 천 년의 역사를 다루는 박물관으로, 최소 2시간은 잡는 것이 좋습니다.', 'A thousand years of Polish Jewish history; allow at least two hours.', 'ポーランドのユダヤ人の千年の歴史を扱う博物館で、少なくとも2時間は見ておきましょう。'],
      ['와지엔키 공원', 'Łazienki Park', 'ワジェンキ公園', '물 위의 궁전과 쇼팽 동상이 있는 넓은 왕실 공원으로, 여름 일요일에는 무료 쇼팽 연주회가 열립니다.', 'A royal park with the Palace on the Isle and the Chopin monument, hosting free summer Sunday recitals.', '水上宮殿とショパン像がある広い王室庭園で、夏の日曜には無料のショパン演奏会が開かれます。'],
      ['코페르니쿠스 과학센터', 'Copernicus Science Centre', 'コペルニクス科学センター', '직접 만지고 실험하는 전시와 플라네타륨을 갖춘 과학 체험 시설입니다.', 'An interactive science centre with hands-on exhibits and a planetarium.', '体験型展示とプラネタリウムを備えた科学施設です。'],
    ],
    t: [
      ['대중교통은 20분권과 75분권이 있어, 갈아탈 일이 있으면 75분권을 사는 것이 안전합니다.', 'Transit tickets come in 20- and 75-minute versions; buy the 75-minute ticket if you need to change.', '公共交通には20分券と75分券があり、乗り換えがあるなら75分券を買うのが安心です。'],
      ['공항에서 시내: 쇼팽 공항에서 S2·S3 열차나 175번 버스를 타면 시내 중심까지 30분 안팎이며, 75분권을 사면 됩니다.', 'Airport to city: S2/S3 trains or bus 175 reach the centre in about 30 minutes from Chopin Airport; buy a 75-minute ticket.', '空港から市内へ：ショパン空港からS2・S3線の列車か175番バスで中心部まで30分ほどで、75分券を買えば大丈夫です。'],
      ['코페르니쿠스 과학센터는 M2선 Centrum Nauki Kopernik역에서 가깝습니다. 날짜 지정 입장권은 온라인으로 미리 살 수 있으니, 관람 시간을 정해 두고 방문하세요.', 'Copernicus Science Centre is near the Centrum Nauki Kopernik station on metro line M2. Date-specific tickets can be bought online, so choose your visit time in advance.', 'コペルニクス科学センターは地下鉄M2線のCentrum Nauki Kopernik駅近くです。日付指定券はオンラインで購入できるので、見学時間を決めてから訪れましょう。'],
    ],
  },
  ghent: {
    h: [
      ['헨트 제단화(성 바보 대성당)', 'Ghent Altarpiece (St Bavo’s Cathedral)', 'ヘントの祭壇画（聖バーフ大聖堂）', '반에이크 형제의 「신비한 어린양」을 방문자 센터에서 볼 수 있고, 증강현실 투어로 제단화의 역사를 따라갑니다.', 'See the van Eycks’ Adoration of the Mystic Lamb in the visitor centre, with an AR tour of its history.', 'ファン・エイク兄弟の「神秘の子羊」を見学センターで鑑賞でき、ARツアーで祭壇画の歴史をたどれます。'],
      ['그라벤스틴 성', 'Gravensteen (Castle of the Counts)', 'フランドル伯居城', '도심 한가운데의 중세 성으로, 성벽 위에서 겐트 시내가 내려다보입니다. 12세 미만은 무료입니다.', 'A medieval castle in the middle of town with views from its ramparts; free under 12.', '街の真ん中にある中世の城で、城壁の上からヘント市内を見渡せます。12歳未満は無料です。'],
      ['흐라슬레이와 코렌레이', 'Graslei and Korenlei', 'グラスレイとコーレンレイ', '운하 양쪽에 길드 건물이 늘어선 겐트의 대표 풍경으로, 운하 보트가 여기서 출발합니다.', 'Guildhouses lining both banks of the canal — Ghent’s signature view, where canal boats depart.', '運河の両岸にギルドハウスが並ぶヘントを代表する風景で、運河ボートがここから出発します。'],
      ['겐트 종루', 'Ghent Belfry', 'ヘント鐘楼', '성 바보 대성당과 성 니콜라스 교회 사이에 서 있는 세 탑 가운데 종루입니다. 종소리와 카리용을 듣고 탑에 올라 구시가지 전망을 볼 수 있습니다.', 'The middle of Ghent’s three famous towers, between St Bavo’s Cathedral and St Nicholas’ Church. Hear the carillon and climb for views over the old town.', '聖バーフ大聖堂と聖ニコラス教会の間に立つ、ヘントを代表する三塔の中央の塔です。カリヨンの音を聞き、塔に上って旧市街を眺められます。'],
      ['STAM 겐트 시립박물관', 'STAM, Ghent City Museum', 'STAM ヘント市立博物館', '중세부터 현재까지 겐트의 변화를 다루며, 수도원·수녀원 건물과 현대 전시관이 함께 있습니다. 바닥을 걸어볼 수 있는 대형 항공사진 지도도 특징입니다.', 'Traces Ghent from the Middle Ages to today in a complex combining an abbey, convent and contemporary galleries. A giant aerial map lets visitors walk across the city.', '中世から現代までのヘントの歩みを紹介し、修道院・女子修道院の建物と現代の展示棟が一体になっています。街の巨大な航空写真地図の上を歩けるのも特徴です。'],
    ],
    t: [
      ['트램·버스는 De Lijn 1회권이나 비접촉 카드로 탑니다. 1회권은 일정 시간 안에 갈아탈 수 있습니다.', 'Trams and buses take a De Lijn single ticket or contactless card, with transfers allowed within the time limit.', 'トラムやバスはDe Lijnの1回券か非接触カードで乗れます。1回券は一定時間内なら乗り換えできます。'],
      ['가는 법: 겐트에는 큰 공항이 없어 브뤼셀 공항이나 브뤼셀에서 기차로 갑니다. 겐트 신트피터르스역에서 구시가지까지는 트램으로 15분 안팎입니다.', 'Getting there: Ghent has no major airport; take the train from Brussels Airport or Brussels. From Gent-Sint-Pieters station, a tram reaches the old centre in about 15 minutes.', '行き方：ヘントには大きな空港がないため、ブリュッセル空港かブリュッセルから列車で行きます。ヘント・シント・ピータース駅から旧市街まではトラムで15分ほどです。'],
    ],
  },
  geneva: {
    h: [
      ['제토 분수', 'Jet d’Eau', 'ジェ・ドー（大噴水）', '호수 위로 140m까지 물을 뿜어 올리는 제네바의 상징으로, 방파제 끝까지 걸어가 가까이서 볼 수 있습니다.', 'Geneva’s icon, shooting water 140 m above the lake; walk out along the jetty for a close look.', '湖上140mまで水を噴き上げるジュネーブの象徴で、防波堤の先まで歩いて近くで見られます。'],
      ['국제적십자·적신월 박물관', 'International Red Cross and Red Crescent Museum', '国際赤十字・赤新月博物館', '인도주의 활동의 역사를 체험형 전시로 보여 주는 박물관으로, 유엔 유럽본부 맞은편에 있습니다.', 'An immersive museum of humanitarian action, opposite the UN’s Palais des Nations.', '人道支援の歴史を体験型展示で伝える博物館で、国連欧州本部の向かいにあります。'],
      ['CERN 사이언스 게이트웨이', 'CERN Science Gateway', 'CERNサイエンス・ゲートウェイ', '세계 최대 입자물리연구소의 과학 체험관으로, 입장은 무료지만 등록이 필요합니다. 16세 미만은 보호자 동반이어야 합니다.', 'The science centre of the world’s largest particle physics lab — free, but registration is required; under-16s need an adult.', '世界最大の素粒子物理学研究所の科学体験施設で、入場無料ですが登録が必要です。16歳未満は保護者同伴です。'],
      ['구시가지와 생피에르 대성당', 'Old Town and St Pierre Cathedral', '旧市街とサン・ピエール大聖堂', '종교개혁가 칼뱅이 설교한 대성당으로, 탑에 오르면 호수와 시내가 내려다보입니다.', 'The cathedral where Calvin preached; climb the towers for lake and city views.', '宗教改革者カルヴァンが説教した大聖堂で、塔に上ると湖と市内を見渡せます。'],
      ['파텍 필립 박물관', 'Patek Philippe Museum', 'パテック フィリップ・ミュージアム', '아르데코 건물 안에 16세기 이후의 시계와 기계식 오토마타, 에나멜 세밀화를 전시하는 박물관입니다.', 'A museum in an Art Deco building, with timepieces, mechanical automata and enamel miniatures dating from the 16th century onward.', 'アール・デコ様式の建物にある博物館で、16世紀以降の時計や機械式オートマタ、エナメル細密画を展示しています。'],
    ],
    t: [
      ['제네바 숙소에 묵으면 체류 기간 동안 시내 대중교통을 무료로 탈 수 있는 「제네바 교통카드」를 받을 수 있습니다. 숙소에 확인하세요.', 'Staying in Geneva accommodation usually gets you a free Geneva Transport Card for city transit during your stay; ask your host.', 'ジュネーブの宿に泊まると、滞在中の市内交通が無料になる「ジュネーブ交通カード」がもらえます。宿に確認しましょう。'],
      ['공항에서 시내: 제네바 공항역에서 열차를 타면 코르나뱅역까지 7분 안팎입니다. 예전의 공항 무료 승차권은 2022년에 없어져, 10구역 1회권을 사야 합니다(숙소 교통카드가 있으면 무료).', 'Airport to city: trains from the airport reach Cornavin in about 7 minutes. The old free arrivals ticket ended in 2022, so buy a zone 10 ticket (free with a Geneva Transport Card).', '空港から市内へ：ジュネーブ空港駅から列車でコルナヴァン駅まで7分ほどです。以前の空港無料乗車券は2022年に廃止されたので、ゾーン10の1回券を買います（宿の交通カードがあれば無料）。'],
    ],
  },
  antwerp: {
    h: [
      ['성모 대성당', 'Cathedral of Our Lady', '聖母大聖堂', '루벤스의 제단화 「십자가에서 내려지심」 등 4점이 걸린 고딕 대성당입니다. 18세 미만은 무료입니다.', 'A Gothic cathedral hung with four Rubens altarpieces including The Descent from the Cross; free under 18.', 'ルーベンスの祭壇画「キリスト降架」など4点が掛かるゴシック大聖堂です。18歳未満は無料です。'],
      ['루벤스의 집', 'Rubens House', 'ルーベンスの家', '루벤스가 살며 작업하던 저택과 정원으로, 새로 단장한 정원과 체험관이 있습니다.', 'The house, studio and garden where Rubens lived and worked, with a renewed garden and visitor centre.', 'ルーベンスが暮らし制作した邸宅と庭園で、新しく整備された庭と体験施設があります。'],
      ['MAS 박물관', 'MAS (Museum aan de Stroom)', 'MAS（ミュージアム・アーン・デ・ストローム）', '항구와 도시의 역사를 다루는 박물관으로, 옥상 전망대는 입장권 없이 무료로 올라갈 수 있습니다.', 'A museum of the port and city; the rooftop panorama is free without a ticket.', '港と街の歴史を扱う博物館で、屋上の展望台はチケットなしで無料で上れます。'],
      ['안트베르펜 중앙역', 'Antwerpen-Centraal station', 'アントワープ中央駅', '대리석과 철골 돔이 웅장한 기차역으로, 세계에서 가장 아름다운 역 중 하나로 꼽힙니다.', 'A marble-and-iron domed station often ranked among the world’s most beautiful.', '大理石と鉄骨のドームが壮麗な駅で、世界で最も美しい駅の一つに数えられます。'],
      ['플랑탱 모레투스 박물관', 'Museum Plantin-Moretus', 'プランタン＝モレトゥス博物館', '플랑탱과 모레투스 가문의 옛 집과 인쇄소를 보존한 박물관으로, 인쇄·출판 역사와 세계기록유산 자료를 볼 수 있습니다.', 'A museum preserving the Plantin and Moretus family home and printing works, with collections recognized by UNESCO’s Memory of the World.', 'プランタンとモレトゥス家の旧邸宅兼印刷所を保存する博物館で、印刷・出版の歴史とユネスコ「世界の記憶」に登録された資料を見学できます。'],
    ],
    t: [
      ['트램·버스는 De Lijn 1회권이나 비접촉 카드로 탑니다. 구시가지는 대부분 걸어서 다닐 수 있습니다.', 'Trams and buses take a De Lijn ticket or contactless card, though most of the old town is walkable.', 'トラムやバスはDe Lijnの1回券か非接触カードで乗れますが、旧市街はほとんど歩いて回れます。'],
      ['가는 법: 브뤼셀 공항이나 브뤼셀 시내에서 기차로 40분 안팎이면 안트베르펜 중앙역에 닿습니다.', 'Getting there: trains from Brussels Airport or central Brussels reach Antwerpen-Centraal in about 40 minutes.', '行き方：ブリュッセル空港やブリュッセル市内から列車で40分ほどでアントワープ中央駅に着きます。'],
      ['공항에서 시내: 앤트워프 공항에서 51·52·53번 버스로 Antwerpen-Berchem역에 간 뒤, 열차를 타면 Antwerpen-Centraal역까지 이어집니다.', 'Airport to city: take bus 51, 52 or 53 from Antwerp Airport to Antwerpen-Berchem station, then continue by train to Antwerpen-Centraal.', '空港から市内へ：アントワープ空港から51・52・53番バスでAntwerpen-Berchem駅へ行き、列車に乗り換えるとAntwerpen-Centraal駅まで移動できます。'],
    ],
  },
  turin: {
    h: [
      ['이집트 박물관', 'Museo Egizio', 'エジプト博物館', '카이로 다음가는 규모의 이집트 유물 박물관으로, 미라와 석상, 파피루스 컬렉션이 방대합니다.', 'One of the largest collections of Egyptian antiquities outside Cairo, with mummies, statues and papyri.', 'カイロに次ぐ規模のエジプト遺物の博物館で、ミイラや石像、パピルスのコレクションが膨大です。'],
      ['몰레 안토넬리아나와 영화 박물관', 'Mole Antonelliana and the Cinema Museum', 'モーレ・アントネッリアーナと映画博物館', '토리노의 상징인 탑 안에 영화 박물관이 있고, 유리 엘리베이터로 전망대에 올라갑니다.', 'Turin’s landmark tower houses the cinema museum, with a glass lift to the viewing deck.', 'トリノの象徴の塔の中に映画博物館があり、ガラスのエレベーターで展望台に上れます。'],
      ['토리노 왕궁(무세이 레알리)', 'Royal Museums of Turin', 'トリノ王宮（ムゼイ・レアーリ）', '사보이 왕가의 궁전과 무기고, 미술관을 묶은 복합 박물관으로, 18세 미만은 무료입니다.', 'The Savoy royal palace, armoury and gallery combined; free under 18.', 'サヴォイア家の宮殿や武器庫、美術館をまとめた複合博物館で、18歳未満は無料です。'],
      ['마담 궁전 고대미술관', 'Palazzo Madama – Museum of Ancient Art', 'マダマ宮殿・古典美術館', '로마 시대 요새 터에서 중세 성과 탑, 후아라가 설계한 바로크 계단으로 이어지는 궁전입니다. 현재는 토리노 고대미술 시민박물관으로 운영됩니다.', 'A palace that grew from a Roman fort into a medieval castle and towers, with Juvarra’s Baroque staircase; it now houses Turin’s Civic Museum of Ancient Art.', 'ローマ時代の砦跡から中世の城・塔を経て、ユヴァラ設計のバロック階段を備える宮殿です。現在はトリノ市立古典美術館として運営されています。'],
      ['카리냐노 궁전과 이탈리아 통일운동 국립박물관', 'Palazzo Carignano and the National Museum of the Italian Risorgimento', 'カリニャーノ宮殿とイタリア統一運動国立博物館', '곡선형 테라코타 외관과 이중 계단이 특징인 바로크 궁전입니다. 사보이 왕가와 이탈리아 통일운동의 역사적 장소이며, 내부에 통일운동 국립박물관이 있습니다.', 'A Baroque palace known for its curved terracotta façade and double staircases. It is tied to the Savoy dynasty and Italian unification, and houses the National Museum of the Risorgimento.', '曲線を描くテラコッタの外観と二重階段が特徴のバロック宮殿です。サヴォイア家とイタリア統一運動ゆかりの場所で、館内に統一運動国立博物館があります。'],
    ],
    t: [
      ['오래된 카페에서 에스프레소·초콜릿·크림을 층층이 담은 음료 비체린을 맛보세요. 토리노에서 시작된 음료입니다.', 'Try a bicerin — layered espresso, chocolate and cream — in a historic café; it was born in Turin.', '老舗カフェで、エスプレッソ・チョコレート・クリームを層にした飲み物ビチェリンを味わってみましょう。トリノ発祥の飲み物です。'],
      ['공항에서 시내: 토리노 공항에서 아리바 공항버스를 타면 시내(포르타 누오바 근처)까지 45~50분입니다.', 'Airport to city: the Arriva airport bus reaches the centre near Porta Nuova in 45–50 minutes.', '空港から市内へ：トリノ空港からアリーヴァの空港バスで中心部（ポルタ・ヌオーヴァ付近）まで45〜50分です。'],
    ],
  },
  'gold-coast': {
    h: [
      ['서퍼스 파라다이스 해변', 'Surfers Paradise Beach', 'サーファーズ・パラダイス・ビーチ', '고층 빌딩을 등지고 펼쳐진 골드코스트의 대표 해변으로, 안전요원 탑이 세 곳 있습니다.', 'The Gold Coast’s signature beach backed by high-rises, with three patrol towers.', '高層ビルを背に広がるゴールドコーストを代表するビーチで、監視塔が3か所あります。'],
      ['벌리 헤즈', 'Burleigh Heads', 'バーレイ・ヘッズ', '곶 위 국립공원 산책로와 서핑 포인트가 있는 해변 마을로, 해 질 녘 풍경이 아름답습니다.', 'A beach village with a headland national-park walk and surf breaks, lovely at sunset.', '岬の上の国立公園の遊歩道とサーフポイントがあるビーチの町で、夕暮れの景色が美しいです。'],
      ['드림월드', 'Dreamworld', 'ドリームワールド', '호주 최대급 테마파크로, 놀이기구와 호주 동물 구역이 함께 있습니다.', 'One of Australia’s biggest theme parks, combining rides with Australian wildlife.', 'オーストラリア最大級のテーマパークで、アトラクションとオーストラリアの動物エリアがあります。'],
      ['스프링브룩 국립공원', 'Springbrook National Park', 'スプリングブルック国立公園', '세계유산 열대우림 속 폭포와 동굴의 반딧불이(글로웜)를 볼 수 있습니다. 동굴에서는 불빛을 반딧불이에 비추지 마세요.', 'World Heritage rainforest with waterfalls and a glow-worm cave; never shine lights on the glow-worms.', '世界遺産の熱帯雨林で滝や洞窟の土ボタル（グローワーム）が見られます。洞窟では土ボタルに光を当てないように。'],
      ['커럼빈 야생동물 보호구역', 'Currumbin Wildlife Sanctuary', 'カランビン自然動物園', '코알라·캥거루 등 호주 토종 동물을 만날 수 있는 보호구역으로, 야생동물 병원과 보전 활동도 살펴볼 수 있습니다.', 'A wildlife sanctuary with native Australian animals such as koalas and kangaroos, as well as a wildlife hospital and conservation programs.', 'コアラやカンガルーなどオーストラリア固有の動物に出会える保護施設で、野生動物病院や保全活動についても知ることができます。'],
    ],
    t: [
      ['퀸즐랜드 대중교통(버스·트램)은 거리와 상관없이 1회 50센트입니다. 고카드나 비접촉 카드를 탈 때와 내릴 때 모두 찍으세요. 공항철도 에어트레인은 예외입니다.', 'Queensland buses and trams cost a flat 50 cents per journey; tap on and off with a go card or contactless card. Airtrain is the exception.', 'クイーンズランドの公共交通（バス・トラム）は距離に関係なく1回50セントです。ゴーカードか非接触カードで乗車時と降車時の両方タッチを。空港鉄道エアトレインは例外です。'],
      ['공항에서 시내: 골드코스트 공항에서 777번 버스를 타고 브로드비치 사우스에서 트램(G:link)으로 갈아타면 서퍼스 파라다이스로 갑니다. 출발 전 공식 시간표와 정류장을 확인하세요.', 'Airport to city: bus 777 from Gold Coast Airport connects with the G:link tram at Broadbeach South for Surfers Paradise. Check the official timetable and stops before departure.', '空港から市内へ：ゴールドコースト空港から777番バスに乗り、ブロードビーチ・サウスでトラム（G:link）に乗り換えるとサーファーズ・パラダイスへ行けます。出発前に公式時刻表と停留所を確認しましょう。'],
    ],
  },
  brisbane: {
    h: [
      ['사우스 뱅크와 스트리츠 비치', 'South Bank and Streets Beach', 'サウスバンクとストリーツ・ビーチ', '강변 공원 안의 무료 인공 해변으로, 안전요원이 상주합니다.', 'A free man-made beach in the riverside parklands, patrolled by lifeguards.', '川沿いの公園の中にある無料の人工ビーチで、監視員が常駐しています。'],
      ['퀸즐랜드 박물관', 'Queensland Museum Kurilpa', 'クイーンズランド博物館', '공룡 전시 등 자연사·문화 전시를 무료로 볼 수 있는 박물관입니다(일부 기획전 유료).', 'Natural history and culture, including dinosaurs, free to enter (some exhibitions ticketed).', '恐竜展示など自然史・文化の展示を無料で見られる博物館です（一部の企画展は有料）。'],
      ['QAGOMA(퀸즐랜드 미술관·현대미술관)', 'QAGOMA', 'QAGOMA（クイーンズランド美術館・近代美術館）', '사우스 뱅크의 두 미술관으로, 소장품 전시 대부분이 무료입니다.', 'Two galleries at South Bank where most collection displays are free.', 'サウスバンクにある2つの美術館で、所蔵品展示の多くが無料です。'],
      ['스토리 브리지 클라임', 'Story Bridge Adventure Climb', 'ストーリー・ブリッジ・アドベンチャー・クライム', '강 위의 철교 꼭대기까지 올라가 시내를 내려다보는 가이드 등반 체험입니다.', 'A guided climb to the top of the steel bridge for views over the city.', '川に架かる鉄橋の頂上まで登って市内を見下ろすガイド付きのクライム体験です。'],
      ['브리즈번 시청과 브리즈번 박물관', 'Brisbane City Hall and Museum of Brisbane', 'ブリスベン市庁舎とブリスベン博物館', '시청의 역사적인 시계탑 투어와 건물 안 브리즈번 박물관에서 도시의 역사·생활·예술을 함께 살펴볼 수 있습니다. 시계탑 투어는 사전 예약이 필요할 수 있습니다.', 'Explore the city’s history, culture and art at the Museum of Brisbane inside the historic City Hall; clock-tower tours may require advance booking.', '歴史ある市庁舎の時計塔ツアーと館内のブリスベン博物館で、街の歴史・暮らし・芸術を一緒に楽しめます。時計塔ツアーは事前予約が必要な場合があります。'],
    ],
    t: [
      ['버스·기차·페리·트램은 거리와 상관없이 1회 50센트입니다. 강을 오가는 시티캣 페리를 타면 저렴하게 시내를 둘러볼 수 있습니다.', 'Buses, trains, ferries and trams cost a flat 50 cents; the CityCat ferry makes a cheap river tour.', 'バス・列車・フェリー・トラムは距離に関係なく1回50セントです。川を行き来するシティキャット・フェリーで安く市内を巡れます。'],
      ['공항에서 시내: 브리즈번 공항에서 에어트레인을 타면 시내 역까지 20분 안팎입니다. 숙소 위치에 맞춰 내릴 역을 확인하세요.', 'Airport to city: the Airtrain reaches city stations in about 20 minutes. Choose your stop based on your accommodation location.', '空港から市内へ：ブリスベン空港からエアトレインで市内の駅まで約20分です。宿泊先の場所に合わせて降車駅を確認しましょう。'],
    ],
  },
  'washington-dc': {
    h: [
      ['스미스소니언 박물관', 'Smithsonian museums', 'スミソニアン博物館', '자연사·항공우주·미국사 등 내셔널 몰의 국립 박물관들로, 대부분 무료입니다. 항공우주박물관 등 일부는 무료 시간 지정권이 필요합니다.', 'The national museums on the Mall — natural history, air and space, American history — mostly free; some, like Air and Space, need free timed passes.', '自然史・航空宇宙・アメリカ史などナショナル・モールの国立博物館で、ほとんどが無料です。航空宇宙博物館など一部は無料の時間指定券が必要です。'],
      ['링컨 기념관과 내셔널 몰', 'Lincoln Memorial and the National Mall', 'リンカーン記念堂とナショナル・モール', '국회의사당에서 링컨 기념관까지 이어지는 넓은 공원으로, 기념물들을 걸어서 둘러봅니다.', 'The great park from the Capitol to the Lincoln Memorial, explored on foot.', '議事堂からリンカーン記念堂まで続く広い公園で、記念碑を歩いて巡ります。'],
      ['국립문서보관소', 'National Archives Museum', '国立公文書館', '독립선언서와 헌법 원본을 볼 수 있으며, 입장은 무료입니다.', 'See the original Declaration of Independence and Constitution; admission is free.', '独立宣言と合衆国憲法の原本が見られ、入場は無料です。'],
      ['워싱턴 기념탑', 'Washington Monument', 'ワシントン記念塔', '내셔널 몰 한가운데의 오벨리스크로, 전망대에서 시내가 내려다보입니다. 입장권은 무료이고 온라인 예약 시 수수료가 붙습니다.', 'The obelisk at the heart of the Mall with a city-view deck; tickets are free, with a small online booking fee.', 'ナショナル・モール中央のオベリスクで、展望台から市内を見渡せます。入場券は無料で、オンライン予約には手数料がかかります。'],
      ['내셔널 갤러리 오브 아트', 'National Gallery of Art', 'ナショナル・ギャラリー・オブ・アート', '내셔널 몰에 있는 미술관으로, 서관의 중세~20세기 초 작품과 동관의 근현대 미술, 야외 조각 정원을 둘러볼 수 있습니다.', 'An art museum on the National Mall, with works from the Middle Ages to the early 20th century in the West Building, modern art in the East Building and an outdoor sculpture garden.', 'ナショナル・モールにある美術館で、西館の中世から20世紀初頭までの作品、東館の近現代美術、屋外彫刻庭園を見学できます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(10%)과 팁이 빠져 있습니다. 계산할 때 팁 18~20%를 더하는 것이 일반적입니다.', 'Menu prices exclude the 10% meals tax and tip; adding 18–20% for tip is usual.', '飲食店のメニュー価格には税（10%）とチップが含まれていません。会計時に18〜20%のチップを加えるのが一般的です。'],
      ['공항에서 시내: 로널드 레이건 공항은 지하철(메트로) 역과 바로 연결되고, 덜레스 공항도 실버라인 지하철로 시내까지 갑니다. 요금은 거리에 따라 달라집니다.', 'Airport to city: Reagan National connects straight to the Metro, and Dulles is on the Silver Line; fares vary by distance.', '空港から市内へ：ロナルド・レーガン空港は地下鉄（メトロ）駅と直結し、ダレス空港もシルバーラインで市内へ行けます。運賃は距離によって変わります。'],
    ],
  },
  boston: {
    h: [
      ['프리덤 트레일', 'Freedom Trail', 'フリーダム・トレイル', '보스턴 커먼에서 찰스타운 해군 기지까지 붉은 벽돌 선을 따라 약 4km를 걷는 역사 산책로로, 걷기는 무료입니다.', 'A 2.5-mile red-brick trail of historic sites from Boston Common to the Charlestown Navy Yard — free to walk.', 'ボストン・コモンからチャールズタウン海軍工廠まで、赤れんがの線をたどる約4kmの歴史散策路で、歩くのは無料です。'],
      ['보스턴 미술관', 'Museum of Fine Arts, Boston', 'ボストン美術館', '고대 이집트부터 인상파, 일본 미술까지 아우르는 미국 대표 미술관입니다.', 'One of America’s great art museums, from ancient Egypt to the Impressionists and Japanese art.', '古代エジプトから印象派、日本美術までそろうアメリカを代表する美術館です。'],
      ['뉴잉글랜드 수족관', 'New England Aquarium', 'ニューイングランド水族館', '항구 앞 수족관으로, 4층 높이의 원통형 대형 수조가 명물입니다.', 'A harbourfront aquarium famous for its four-storey Giant Ocean Tank.', '港の前にある水族館で、4階分の高さの円筒形の大水槽が名物です。'],
      ['하버드 대학', 'Harvard University', 'ハーバード大学', '지하철 레드라인으로 가는 케임브리지의 대학으로, 캠퍼스와 하버드 스퀘어를 둘러볼 수 있습니다.', 'Across the river in Cambridge on the Red Line; stroll the campus and Harvard Square.', '地下鉄レッドラインで行けるケンブリッジの大学で、キャンパスやハーバード・スクエアを散策できます。'],
      ['USS 컨스티튜션과 박물관', 'USS Constitution and USS Constitution Museum', 'USSコンスティテューション号と博物館', '찰스타운 해군 조선소의 역사적 군함을 살펴보고, 인근 박물관에서 선원들의 생활과 미국 해군의 역사를 알아볼 수 있습니다.', 'See the historic warship at Charlestown Navy Yard and learn about sailors’ lives and U.S. naval history at the nearby museum.', 'チャールズタウン海軍工廠の歴史的な軍艦を見学し、近くの博物館で乗組員の暮らしや米海軍の歴史を学べます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금과 팁이 빠져 있습니다. 매사추세츠 식사세는 7%(주 6.25%+지역 0.75%)이고, 팁은 18~20%가 일반적입니다.', 'Menu prices exclude tax and tip: Massachusetts meals tax is 7% (6.25% state + 0.75% local), and an 18–20% tip is usual.', '飲食店のメニュー価格には税とチップが含まれていません。マサチューセッツの飲食税は7%（州6.25%＋地方0.75%）で、チップは18〜20%が一般的です。'],
      ['공항에서 시내: 로건 공항에서 실버라인 SL1 버스를 타면 사우스역까지 가며, 공항에서 출발할 때는 무료입니다. 공항 무료 셔틀로 블루라인 공항역에 가서 지하철을 탈 수도 있습니다.', 'Airport to city: the Silver Line SL1 runs from Logan to South Station and is free from the airport; a free shuttle also links to the Blue Line’s Airport station.', '空港から市内へ：ローガン空港からシルバーラインSL1バスでサウス駅へ行け、空港発は無料です。無料シャトルでブルーラインの空港駅へ行き地下鉄に乗ることもできます。'],
    ],
  },
  toronto: {
    h: [
      ['CN 타워', 'CN Tower', 'CNタワー', '높이 553m의 토론토 상징으로, 전망대와 유리 바닥에서 온타리오 호수와 시내가 내려다보입니다.', 'Toronto’s 553 m landmark, with lookouts and a glass floor over Lake Ontario and the city.', '高さ553mのトロントのシンボルで、展望台やガラスの床からオンタリオ湖と市内を見渡せます。'],
      ['카사 로마', 'Casa Loma', 'カサ・ロマ', '20세기 초에 지어진 고딕 양식의 성으로, 탑과 비밀 통로, 정원을 둘러볼 수 있습니다.', 'An early-20th-century Gothic Revival castle with towers, secret passages and gardens.', '20世紀初めに建てられたゴシック様式の城で、塔や秘密の通路、庭園を見学できます。'],
      ['세인트 로렌스 마켓', 'St. Lawrence Market', 'セント・ローレンス・マーケット', '토론토 대표 식료품 시장으로, 명물 피밀 베이컨 샌드위치를 맛볼 수 있습니다.', 'Toronto’s landmark food market and home of the peameal bacon sandwich.', 'トロントを代表する食品市場で、名物のピーミール・ベーコン・サンドイッチが味わえます。'],
      ['왕립 온타리오 박물관', 'Royal Ontario Museum', 'ロイヤル・オンタリオ博物館', '공룡 화석부터 세계 문화까지 아우르는 캐나다 최대급 박물관으로, 매달 셋째 화요일 저녁은 사전 예약 시 무료입니다.', 'One of Canada’s largest museums, from dinosaurs to world cultures; free on third-Tuesday evenings with a pre-booked slot.', '恐竜の化石から世界の文化までそろうカナダ最大級の博物館で、毎月第3火曜の夜は事前予約で無料です。'],
      ['하키 명예의 전당', 'Hockey Hall of Fame', 'ホッケーの殿堂', '하키의 역사와 선수·팀의 유물을 전시하고, 인터랙티브 구역에서 슛과 골리 플레이를 체험할 수 있습니다.', 'A museum of hockey history, players and teams, with interactive areas for shooting and playing goalie.', 'ホッケーの歴史や選手・チームの資料を展示し、体験エリアではシュートやゴーリーのプレーを試せます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 HST(13%)와 팁이 빠져 있습니다. 팁은 15~18%가 일반적입니다.', 'Menu prices exclude 13% HST and tip; a 15–18% tip is usual.', '飲食店のメニュー価格にはHST（13%）とチップが含まれていません。チップは15〜18%が一般的です。'],
      ['공항에서 시내: 피어슨 공항에서 UP 익스프레스를 타면 유니언역까지 약 25분입니다. 프레스토(PRESTO) 카드나 신용카드 탭으로 타면 종이 승차권보다 쌉니다.', 'Airport to city: the UP Express runs from Pearson to Union Station in about 25 minutes; paying with PRESTO or a contactless card is cheaper than a paper ticket.', '空港から市内へ：ピアソン空港からUPエクスプレスでユニオン駅まで約25分です。PRESTOカードやクレジットカードのタッチ決済で乗ると紙の乗車券より安くなります。'],
    ],
  },
  chicago: {
    h: [
      ['시카고 미술관', 'Art Institute of Chicago', 'シカゴ美術館', '쇠라의 〈그랑드자트 섬의 일요일 오후〉 등 인상파 명작으로 유명한 미술관입니다. 입장료는 거주지에 따라 다르고, 14세 미만은 무료입니다.', 'Renowned for Impressionist masterpieces like Seurat’s A Sunday on La Grande Jatte; prices depend on where you live, and under-14s are free.', 'スーラの「グランド・ジャット島の日曜日の午後」など印象派の名作で有名な美術館です。入場料は居住地によって異なり、14歳未満は無料です。'],
      ['스카이덱(윌리스 타워)', 'Skydeck Chicago (Willis Tower)', 'スカイデッキ（ウィリス・タワー）', '103층 전망대로, 건물 밖으로 튀어나온 유리 상자 ‘레지’에 서 볼 수 있습니다.', 'The 103rd-floor observatory with The Ledge, glass boxes jutting out from the tower.', '103階の展望台で、ビルの外に突き出たガラスの箱「レッジ」に立てます。'],
      ['밀레니엄 파크', 'Millennium Park', 'ミレニアム・パーク', '거울 같은 조각 ‘클라우드 게이트(더 빈)’가 있는 도심 공원으로, 무료입니다.', 'The downtown park with the mirrored Cloud Gate (“The Bean”) — free.', '鏡のような彫刻「クラウド・ゲート（ザ・ビーン）」がある都心の公園で、無料です。'],
      ['시카고 문화센터', 'Chicago Cultural Center', 'シカゴ文化センター', '‘시민의 궁전’으로 불리는 랜드마크 건물로, 세계 최대 규모의 티파니 스테인드글라스 돔과 무료 전시·공연을 볼 수 있습니다.', 'A landmark known as “The People’s Palace,” with the world’s largest Tiffany stained-glass dome and free exhibitions and performances.', '「市民の宮殿」と呼ばれるランドマークで、世界最大のティファニー製ステンドグラス・ドームや無料の展示・公演を楽しめます。'],
      ['셰드 수족관', 'Shedd Aquarium', 'シェッド水族館', '미시간호 호숫가의 수족관으로, 해양 포유류·산호초·담수 생물 전시와 교육 프로그램을 운영합니다.', 'A lakeside aquarium with marine mammals, coral-reef and freshwater exhibits, plus learning programs.', 'ミシガン湖畔の水族館で、海洋哺乳類・サンゴ礁・淡水生物の展示や学習プログラムを楽しめます。'],
      ['애들러 천문관', 'Adler Planetarium', 'アドラー・プラネタリウム', '미시간호를 바라보는 박물관 캠퍼스의 천문관으로, 우주 전시와 돔 상영을 볼 수 있습니다.', 'A planetarium on Museum Campus overlooking Lake Michigan, with space exhibits and immersive dome shows.', 'ミシガン湖を望むミュージアム・キャンパスにあるプラネタリウムで、宇宙展示やドームショーを楽しめます。'],
      ['시카고 역사박물관', 'Chicago History Museum', 'シカゴ歴史博物館', '시카고의 도시 형성과 미국 역사를 유물·전시·체험형 전시로 살펴보는 링컨 파크 박물관입니다.', 'A Lincoln Park museum exploring Chicago’s development and U.S. history through artifacts and interactive exhibits.', 'リンカーン・パークにある博物館で、資料や体験型展示を通じてシカゴの発展とアメリカの歴史を紹介しています。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금과 팁이 빠져 있습니다. 시카고의 식당 세금은 약 10.75%(판매세 10.25%+식당세 0.5%)이고, 팁은 18~20%가 일반적입니다.', 'Menu prices exclude tax and tip: restaurant tax in Chicago is about 10.75% (10.25% sales tax + 0.5% restaurant tax), and an 18–20% tip is usual.', '飲食店のメニュー価格には税とチップが含まれていません。シカゴの飲食税は約10.75%（売上税10.25%＋飲食店税0.5%）で、チップは18〜20%が一般的です。'],
      ['공항에서 시내: 오헤어 공항에서 지하철 블루라인을 타면 루프까지 약 45분입니다. 숙소와 가까운 역에서 내린 뒤 현지 교통이나 도보로 이동하세요.', 'Airport to city: the Blue Line runs from O’Hare to the Loop in about 45 minutes. Get off at a stop near your accommodation and continue by local transport or on foot.', '空港から市内へ：オヘア空港から地下鉄ブルーラインでループまで約45分です。宿泊先に近い駅で降り、現地交通または徒歩で移動しましょう。'],
    ],
  },
  montreal: {
    h: [
      ['노트르담 대성당', 'Notre-Dame Basilica', 'ノートルダム大聖堂', '푸른 빛의 화려한 내부로 유명한 구시가지의 대성당으로, 저녁에는 빛 공연 ‘오라(AURA)’가 열립니다.', 'Old Montréal’s basilica, famed for its deep-blue interior, with the AURA light show in the evening.', '青く輝く華やかな内部で知られる旧市街の大聖堂で、夜には光のショー「AURA」が行われます。'],
      ['구시가지와 옛 항구', 'Old Montréal and the Old Port', '旧市街と旧港', '17세기부터 이어진 돌길과 건물이 남아 있는 지역으로, 강변 항구까지 걸어서 둘러봅니다.', 'Cobbled streets and buildings dating back to the 17th century, down to the riverside port.', '17世紀から続く石畳と建物が残る地区で、川沿いの港まで歩いて巡ります。'],
      ['몬트리올 베이글', 'Montréal bagels', 'モントリオール・ベーグル', '꿀물에 데친 뒤 장작 화덕에 구워 달콤하고 쫄깃하며, 생비아퇴르·페어마운트 가게는 24시간 엽니다.', 'Boiled in honey water and baked in wood-fired ovens; St-Viateur and Fairmount bake around the clock.', 'はちみつ入りの湯でゆでてから薪窯で焼くため甘くもちもちしており、サン・ヴィアトゥールとフェアマウントは24時間営業です。'],
      ['몬트리올 바이오돔', 'Montréal Biodôme', 'モントリオール・バイオドーム', '옛 올림픽 경기장 자전거경기장을 재구성한 실내 생태 전시관으로, 아메리카의 다섯 생태계를 둘러볼 수 있습니다.', 'An indoor nature museum in the former Olympic velodrome, where visitors can explore five ecosystems of the Americas.', '旧オリンピック自転車競技場を改装した屋内自然博物館で、アメリカ大陸の5つの生態系を巡れます。'],
      ['몽루아얄 공원', 'Mount Royal Park', 'モン・ロワイヤル公園', '프레데릭 로 옴스테드가 설계한 도심 산악 공원으로, 전망대와 산책로에서 몬트리올 시내를 조망할 수 있습니다.', 'An urban mountain park designed by Frederick Law Olmsted, with lookouts and paths overlooking Montréal.', 'フレデリック・ロー・オルムステッド設計の都心の山岳公園で、展望地や遊歩道からモントリオール市街を眺められます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(GST 5%+QST 9.975%)과 팁이 빠져 있습니다. 팁은 세전 금액의 15% 이상이 일반적입니다.', 'Menu prices exclude tax (5% GST + 9.975% QST) and tip; at least 15% of the pre-tax amount is usual.', '飲食店のメニュー価格には税（GST5%＋QST9.975%）とチップが含まれていません。チップは税抜き金額の15%以上が一般的です。'],
      ['공항에서 시내: 747번 공항버스는 24시간 운행하며, 시내 주요 지점과 버스터미널·지하철역에 정차합니다. 숙소와 가까운 정류장을 확인하세요.', 'Airport to city: the 24-hour 747 bus stops at major city locations, the bus terminal and métro stations. Check which stop is closest to your accommodation.', '空港から市内へ：747番空港バスは24時間運行し、市内の主要地点やバスターミナル、地下鉄駅に停車します。宿泊先に近い停留所を確認しましょう。'],
      ['겨울이나 더운 날에는 도심의 지하 보행 네트워크 RÉSO를 활용하세요. 지하철역·상가·박물관 일부가 연결되며, 현장 표지판에서 통로 방향을 확인할 수 있습니다.', 'In winter or on very hot days, use downtown’s RÉSO pedestrian network. It connects métro stations with shopping centres and some museums; follow the signs to navigate the passages.', '冬や暑い日は、中心部の地下歩行者ネットワークRÉSOを活用しましょう。地下鉄駅やショッピングセンター、一部の博物館がつながっており、案内標識で通路を確認できます。'],
    ],
  },
  seattle: {
    h: [
      ['스페이스 니들', 'Space Needle', 'スペース・ニードル', '1962년 세계박람회 때 세운 시애틀의 상징으로, 회전하는 유리 바닥 전망대가 있습니다. 시간대와 계절에 따라 요금이 달라집니다.', 'Seattle’s icon from the 1962 World’s Fair, with a rotating glass floor; prices vary by time and season.', '1962年の万博で建てられたシアトルのシンボルで、回転するガラスの床の展望台があります。料金は時間帯や季節で変わります。'],
      ['파이크 플레이스 마켓', 'Pike Place Market', 'パイク・プレイス・マーケット', '생선 던지기로 유명한 해안가 시장으로, 해산물과 수공예품 가게가 모여 있습니다.', 'The waterfront market famous for its flying fish, full of seafood and craft stalls.', '魚を投げるパフォーマンスで有名な海沿いの市場で、海産物や手工芸品の店が集まっています。'],
      ['치훌리 가든 앤드 글라스', 'Chihuly Garden and Glass', 'チフーリ・ガーデン・アンド・グラス', '스페이스 니들 옆에 있는 유리 공예가 데일 치훌리의 작품 전시관과 정원입니다.', 'Dale Chihuly’s glass art galleries and garden beside the Space Needle.', 'スペース・ニードルの隣にあるガラス作家デイル・チフーリの作品展示館と庭園です。'],
      ['팝컬처 박물관(MoPOP)', 'Museum of Pop Culture (MoPOP)', 'ポップカルチャー博物館（MoPOP）', '시애틀 센터에 있는 프랭크 게리 설계의 박물관으로, 음악·공상과학·대중문화 전시를 둘러볼 수 있습니다.', 'A Frank Gehry-designed museum at Seattle Center, with exhibitions on music, science fiction and popular culture.', 'シアトル・センターにあるフランク・ゲーリー設計の博物館で、音楽、SF、大衆文化の展示を見られます。'],
      ['올림픽 조각 공원', 'Olympic Sculpture Park', 'オリンピック彫刻公園', '시애틀 미술관이 운영하는 해안 공원으로, 야외 조각 작품과 퓨젓사운드 전망을 함께 즐길 수 있습니다.', 'A waterfront park operated by Seattle Art Museum, combining outdoor sculptures with views of Puget Sound.', 'シアトル美術館が運営する海辺の公園で、屋外彫刻とピュージェット湾の眺めを楽しめます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(시애틀 10.55%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다.', 'Menu prices exclude tax (10.55% in Seattle) and tip; an 18–20% tip is usual.', '飲食店のメニュー価格には税（シアトル10.55%）とチップが含まれていません。チップは18〜20%が一般的です。'],
      ['공항에서 시내: 시택 공항에서 경전철 1호선(링크)을 타면 다운타운까지 약 40분입니다. 숙소와 가까운 역을 확인하고, 도착 후 도보나 시내 교통으로 이동하세요.', 'Airport to city: Link light rail Line 1 runs from Sea-Tac to downtown in about 40 minutes. Check the station nearest your accommodation, then continue on foot or by local transport.', '空港から市内へ：シータック空港からライトレール1号線（リンク）でダウンタウンまで約40分です。宿泊先に近い駅を確認し、到着後は徒歩または市内交通で移動しましょう。'],
    ],
  },
  perth: {
    h: [
      ['킹스 파크', 'Kings Park', 'キングス・パーク', '시내 서쪽 언덕의 넓은 공원으로, 스완강과 시내 고층 빌딩이 한눈에 보이며 무료입니다.', 'A huge park on a hill west of the CBD, overlooking the Swan River and skyline — free.', '市内西側の丘にある広い公園で、スワン川と市内の高層ビルを一望でき、無料です。'],
      ['프리맨틀', 'Fremantle', 'フリーマントル', '열차로 약 30분 거리의 항구 도시로, 어항에서 피시 앤드 칩스를 먹고 수제 맥주 양조장을 둘러봅니다.', 'The port town about 30 minutes by train: fish and chips at the Fishing Boat Harbour and craft breweries.', '列車で約30分の港町で、漁港でフィッシュ・アンド・チップスを食べ、クラフトビールの醸造所を巡ります。'],
      ['퍼스 동물원', 'Perth Zoo', 'パース動物園', '스완강 건너 사우스 퍼스에 있는 동물원으로, 캥거루·코알라 등 호주 동물을 볼 수 있습니다.', 'Across the Swan River in South Perth, with kangaroos, koalas and other Australian animals.', 'スワン川の対岸サウス・パースにある動物園で、カンガルーやコアラなどオーストラリアの動物が見られます。'],
      ['벨 타워', 'The Bell Tower', 'ベル・タワー', '엘리자베스 키에 있는 종탑으로, 스완 벨과 ANZAC 종을 살펴보고 전망대에서 강과 도심을 조망할 수 있습니다.', 'A bell tower at Elizabeth Quay where visitors can see the Swan Bells and ANZAC Bell and view the river and city from the observation deck.', 'エリザベス・キーにある鐘楼で、スワン・ベルやANZACベルを見学し、展望デッキから川と市街を眺められます。'],
      ['퍼스 민트', 'The Perth Mint', 'パース造幣局', '서호주의 금 역사와 주조 과정을 소개하는 투어·전시 시설로, 금 주조 시연 등 운영사 체험이 마련되어 있습니다.', 'A visitor attraction about Western Australia’s gold history and minting, with tours, exhibits and a live gold pour.', '西オーストラリアのゴールドラッシュと造幣の歴史を紹介する施設で、ツアーや展示、金の鋳造実演があります。'],
    ],
    t: [
      ['공항에서 시내: 퍼스 공항의 에어포트 센트럴역에서 열차를 타면 퍼스역까지 약 18분이며, 3시간 동안 환승할 수 있는 ‘고 애니웨어’ 요금이 적용됩니다.', 'Airport to city: trains from Airport Central reach Perth Station in about 18 minutes on the Go Anywhere fare, valid for three hours of transfers.', '空港から市内へ：パース空港のエアポート・セントラル駅から列車でパース駅まで約18分で、3時間乗り継ぎできる「ゴー・エニウェア」運賃が適用されます。'],
      ['AQWA는 도심이 아닌 힐러리스 보트 하버에 있어 퍼스 중심부에서 약 30분 거리입니다. 학교 방학에는 주차 공간이 빨리 찰 수 있으니 차로 간다면 일찍 도착하고, 방문 당일 운영시간을 확인하세요.', 'AQWA is at Hillarys Boat Harbour, about 30 minutes from central Perth. Parking can fill quickly during school holidays, so arrive early if driving and check opening hours for your visit date.', 'AQWAはパース中心部ではなくヒラリーズ・ボート・ハーバーにあり、中心部から約30分です。学校休暇中は駐車場が早く埋まることがあるため、車の場合は早めに到着し、訪問日の営業時間を確認しましょう。'],
    ],
  },
  manchester: {
    h: [
      ['과학산업박물관', 'Science and Industry Museum', '科学産業博物館', '세계 최초의 여객 철도역 자리에 있는 박물관으로, 산업혁명 시대 기계를 볼 수 있습니다. 입장은 무료이며 무료 시간 지정권 예약을 권합니다.', 'On the site of the world’s first passenger railway station, with Industrial Revolution machines; free, with free timed tickets recommended.', '世界初の旅客鉄道駅の跡地にある博物館で、産業革命時代の機械が見られます。入場は無料で、無料の時間指定券の予約がおすすめです。'],
      ['올드 트래퍼드 투어', 'Old Trafford Tour & Museum', 'オールド・トラッフォード・ツアー', '맨체스터 유나이티드 홈구장의 라커룸과 선수 입장 통로, 박물관을 둘러보는 투어입니다.', 'Tour Manchester United’s dressing room, players’ tunnel and museum.', 'マンチェスター・ユナイテッドの本拠地のロッカールームや選手入場通路、博物館を巡るツアーです。'],
      ['맨체스터 미술관', 'Manchester Art Gallery', 'マンチェスター美術館', '도심 미술관에서 유럽·영국 미술과 장식 예술 컬렉션을 볼 수 있습니다. 전시·운영 정보는 방문 전에 확인하세요.', 'The city-centre gallery presents collections of European and British art and decorative art. Check current exhibitions and visitor information before going.', '中心部にある美術館で、ヨーロッパ・英国美術や装飾芸術のコレクションを鑑賞できます。展覧会や開館情報は訪問前に確認してください。'],
      ['존 라이랜즈 도서관', 'John Rylands Library', 'ジョン・ライランズ図書館', '네오고딕 양식의 건물과 희귀 장서로 유명한 도서관입니다. 방문 구역과 개관 시간은 날짜별로 확인하세요.', 'A library known for its neo-Gothic architecture and rare collections. Check visitor access and opening times for your date.', 'ネオゴシック様式の建物と貴重な蔵書で知られる図書館です。見学できる範囲と開館時間は訪問日に確認してください。'],
      ['맨체스터 대성당', 'Manchester Cathedral', 'マンチェスター大聖堂', '도심에 자리한 역사적 교회로, 중세 건축과 내부 장식을 살펴볼 수 있습니다. 예배나 행사로 관람 시간이 달라질 수 있습니다.', 'A historic church in the city centre, with medieval architecture and interior details. Visiting hours can vary for services and events.', '市中心部にある歴史的な教会で、中世建築や内部装飾を見学できます。礼拝や行事で見学時間が変わることがあります。'],
      ['국립축구박물관', 'National Football Museum', '国立サッカー博物館', '네 개 전시 공간에서 축구 규칙 원본과 트로피·유니폼, 참여형 게임을 둘러볼 수 있습니다. 공식 안내는 평균 관람 시간으로 약 90분을 권하며, 특별전은 입장권에 포함됩니다.', 'Explore four galleries of football history, including the original Laws of the Game, trophies, shirts and interactive games. The museum recommends around 90 minutes; special exhibitions are included with admission.', 'サッカーの歴史を4つのギャラリーで紹介し、競技規則の原本、トロフィー、ユニフォーム、体験型ゲームを見学できます。公式案内では約90分を目安としており、特別展は入場券に含まれます。'],
    ],
    t: [
      ['공항에서 숙소로: 항공편 터미널에서 표지판의 ‘The Station’을 따라가세요. 열차역과 버스·장거리버스 승강장이 모인 공항 교통 허브입니다. 공식 안내 기준 터미널 2에서는 도보 약 10분, 터미널 3에서는 약 5분이며, 터미널 1에서는 터미널 연결 보행로 표지를 따라 이동합니다. 시내 중심으로는 열차와 메트로링크 트램을 비교해 숙소 가까운 역·정류장을 고르고, 버스는 The Station에서 목적지별 승강장을 확인하세요. 운행·막차는 도착일 기준으로 확인하세요.', 'Airport to your stay: From your flight terminal, follow signs for “The Station,” the airport transport hub for trains, buses and coaches. The airport’s guidance gives a walk of about 10 minutes from Terminal 2 and 5 minutes from Terminal 3; from Terminal 1, follow the signed terminal walkways. Compare train and Metrolink tram services for the city centre and choose the stop nearest your accommodation; check destination-specific bays at The Station for buses. Confirm services and last departures for your arrival date.', '空港から宿泊先へ：到着ターミナルから「The Station」の案内表示に従ってください。列車・路線バス・長距離バスが集まる空港交通ハブです。空港の案内では第2ターミナルから徒歩約10分、第3ターミナルから約5分です。第1ターミナルからはターミナル間の連絡通路表示に従ってください。市内中心部へは列車とメトロリンクを比べ、宿に近い駅・停留所を選びましょう。バスはThe Stationで行き先別の乗り場を確認し、到着日の運行時刻と最終便を再確認してください。'],
      ['국립축구박물관은 맨체스터 빅토리아역에서 도보 약 2분, Shudehill 버스역에서 약 5분입니다. 코퍼레이션 스트리트 정류장 코드 NP와 무료 시내 셔틀 2번도 박물관에 섭니다. 운행 시간은 방문일에 다시 확인하세요.', 'The National Football Museum is about a 2-minute walk from Manchester Victoria and 5 minutes from Shudehill Bus Station. Bus stop NP on Corporation Street and the free city-centre Metroshuttle 2 also serve the museum. Check service times for your visit date.', '国立サッカー博物館はマンチェスター・ヴィクトリア駅から徒歩約2分、シュディヒル・バスステーションから約5分です。コーポレーション・ストリートの停留所NPと、無料の市内循環バスMetroshuttle 2も博物館に停車します。訪問日の運行時刻を確認してください。'],
      ['올드 트래퍼드 투어·박물관은 홈경기일에 운영하지 않습니다(경기일 VIP 이용 예외). 경기 일정 변경으로 투어가 취소·변경될 수도 있으므로, 방문일을 정한 뒤 구단 공식 경기 일정과 투어 예약 가능일을 함께 확인하세요.', 'The Old Trafford Tour & Museum is closed on home matchdays, except for the matchday hospitality option. Fixture changes can also affect tours, so check Manchester United’s official fixture list and tour availability for your date before planning around a visit.', 'オールド・トラッフォードのツアー・博物館はホーム試合当日は休業です（試合日のホスピタリティ利用を除く）。試合日程の変更でツアーが中止・変更になる場合もあるため、訪問日を決めたら公式の試合日程とツアー予約状況を確認してください。'],
      ['체류 일수에 맞춰 관광청의 24·48·72시간 일정을 참고하세요. 공식 일정은 도심 명소를 도보로 둘러보도록 구성되어 있습니다. 노던 쿼터와 로리·제국전쟁박물관 노스가 있는 살퍼드 키즈는 별도 권역으로 계획하면 이동 동선을 짜기 쉽습니다.', 'Choose a 24-, 48- or 72-hour plan from the city tourism board to match your stay. Its itineraries group city-centre sights for walking, while the Northern Quarter and Salford Quays (home to The Lowry and the Imperial War Museum North) make useful separate area stops.', '滞在日数に合わせて、観光局の24・48・72時間プランを参考にしてください。公式プランでは市中心部の名所を徒歩で巡る構成が紹介されています。ノーザン・クォーターと、ローリーや帝国戦争博物館北館があるサルフォード・キーズは別のエリアとして計画すると、移動ルートを組みやすくなります。'],
      ["맨체스터 시내 중심 무료 버스는 두 노선으로 피카딜리·옥스퍼드 로드·딘스게이트·빅토리아·슈디힐 등 주요 역과 시내 구역을 잇습니다. 이동 전에 공식 노선도와 시간표에서 숙소·명소와 가까운 정류장을 찾아보세요.", "Manchester’s free city-centre buses run on two routes linking key stations and districts, including Piccadilly, Oxford Road, Deansgate, Victoria and Shudehill. Check the official route map and timetable to find the stop nearest your accommodation or sights.", "マンチェスター中心部の無料バスは2路線で、ピカデリー、オックスフォード・ロード、ディーンズゲート、ヴィクトリア、シュディヒルなどの主要駅や地区を結びます。宿泊先や名所に近い停留所を公式路線図と時刻表で確認しましょう。"],
    ],
  },
  christchurch: {
    h: [
      ['국제 남극센터', 'International Antarctic Centre', '国際南極センター', '공항 옆에 있는 체험관으로, 남극 폭풍 체험과 펭귄, 설상차 체험을 할 수 있습니다.', 'Beside the airport: an Antarctic storm room, penguins and Hägglund rides.', '空港の隣にある体験施設で、南極の嵐体験やペンギン、雪上車の体験ができます。'],
      ['크라이스트처치 트램', 'Christchurch Tram', 'クライストチャーチ・トラム', '시내를 한 바퀴 도는 옛 트램으로, 해설을 들으며 하루 동안 자유롭게 타고 내릴 수 있습니다.', 'A heritage tram loop through the centre with commentary; hop on and off all day.', '市内を一周するレトロなトラムで、解説を聞きながら一日自由に乗り降りできます。'],
      ['크라이스트처치 식물원', 'Christchurch Botanic Gardens', 'クライストチャーチ植物園', '해글리 공원과 이어진 도심 녹지로, 온실과 장미 정원, 에이번강 산책로를 둘러볼 수 있습니다.', 'A central green space adjoining Hagley Park, with conservatories, a rose garden and Avon River walks.', 'ハグレー公園に隣接する市中心部の緑地で、温室やバラ園、エイボン川沿いの散策路があります。'],
      ['뉴질랜드 공군 박물관', 'Air Force Museum of New Zealand', 'ニュージーランド空軍博物館', '역사적인 공군 기지 건물에서 항공기와 뉴질랜드 공군의 역사를 살펴볼 수 있는 박물관입니다. 무료 셔틀과 개관 시간은 공식 안내에서 확인하세요.', 'A museum in historic air-force buildings, with aircraft and the history of the Royal New Zealand Air Force. Check the official visitor information for shuttle service and hours.', '歴史ある空軍基地の建物で航空機やニュージーランド空軍の歴史を紹介する博物館です。無料シャトルと開館時間は公式案内で確認してください。'],
      ['트랜지셔널 대성당', 'Transitional Cathedral', 'トランジショナル大聖堂', '2011년 지진으로 원래 대성당이 크게 손상된 뒤 라티머 스퀘어에 세운 임시 대성당으로, 판지 튜브를 주요 구조 재료로 사용했습니다.', 'Built on Latimer Square after the original cathedral was badly damaged in the 2011 earthquake; cardboard tubes are a major structural material.', '2011年の地震で旧大聖堂が大きく損傷した後、ラティマー・スクエアに建てられた仮設大聖堂で、紙管を主要な構造材に用いています。'],
    ],
    t: [
      ['공항에서 숙소까지: 터미널 안팎의 버스 표지판을 따라 정류장으로 가세요. 29번은 메모리얼 애비뉴와 펜달턴을 거쳐 시내 버스 환승센터까지 약 30분 걸리고, 대부분 낮 시간에는 약 30분 간격입니다. 3번은 ‘Airport’ 행선지 표시가 있는 차만 공항에 들어오므로, 숙소가 리카턴·시내·섬너 중 어디인지 보고 노선을 고르세요.', 'Airport to your stay: Follow the bus signs inside and outside the terminal to the stop. Route 29 takes about 30 minutes to the central bus interchange via Memorial Avenue and Fendalton and runs about every 30 minutes for much of the day. Only route 3 buses displaying “Airport” enter the airport, so choose based on whether your stay is in Riccarton, the city or Sumner.', '空港から宿泊先へ：ターミナル内外のバス案内に従って乗り場へ。29番はメモリアル・アベニューとフェンダルトンを経由して市内バス乗換センターまで約30分で、日中の多くは約30分間隔です。3番は行先表示が「Airport」の便だけが空港に入るため、宿泊先がリカートン・市内・サムナーのどこかに合わせて選びましょう。'],
    ],
  },
  glasgow: {
    h: [
      ['켈빈그로브 미술관·박물관', 'Kelvingrove Art Gallery and Museum', 'ケルヴィングローヴ美術館・博物館', '달리의 〈십자가의 성 요한의 그리스도〉 등을 소장한 붉은 사암 건물의 미술관으로, 입장은 무료입니다.', 'A red-sandstone gallery holding Dalí’s Christ of St John of the Cross — free to enter.', 'ダリの「十字架の聖ヨハネのキリスト」などを所蔵する赤砂岩の美術館で、入場は無料です。'],
      ['글래스고 과학센터', 'Glasgow Science Centre', 'グラスゴー科学センター', '클라이드강 변의 체험형 과학관으로, 플라네타리움과 아이맥스 영화관이 있습니다.', 'A hands-on science centre on the Clyde with a planetarium and IMAX.', 'クライド川沿いの体験型科学館で、プラネタリウムやIMAXシアターがあります。'],
      ['글래스고 지하철', 'Glasgow Subway', 'グラスゴー地下鉄', '시내와 웨스트 엔드를 원형으로 잇는 세계에서 세 번째로 오래된 지하철입니다.', 'The world’s third-oldest underground, a circle linking the centre and West End.', '市内とウエスト・エンドを環状に結ぶ、世界で3番目に古い地下鉄です。'],
      ['글래스고 대성당', 'Glasgow Cathedral', 'グラスゴー大聖堂', '스코틀랜드에 남은 대표적인 중세 대성당으로, 고딕 양식의 내부와 성 뭉고의 무덤이 있는 지하 예배당을 볼 수 있습니다.', 'One of Scotland’s finest surviving medieval cathedrals, with Gothic interiors and a lower church built around St Mungo’s tomb.', 'スコットランドを代表する現存中世大聖堂の一つで、ゴシック様式の内観と聖マンゴーの墓を納める地下聖堂を見学できます。'],
      ['리버사이드 박물관', 'Riverside Museum', 'リバーサイド博物館', '클라이드강과 켈빈강이 만나는 곳의 교통·기술 박물관으로, 재현된 옛 거리와 글렌리 범선도 둘러볼 수 있습니다.', 'A transport and technology museum at the Clyde–Kelvin junction, with a recreated historic street and the tall ship Glenlee nearby.', 'クライド川とケルビン川の合流点にある交通・技術博物館で、再現された歴史的な街並みや近くに係留された帆船グレンリーを見られます。'],
    ],
    t: [
      ['공항에서 시내: 글래스고 공항에서 500번 공항버스(24시간 운행)를 타면 약 15~25분이면 시내에 닿습니다. 요금은 최근 바뀌었으니 운영사 사이트에서 확인하세요.', 'Airport to city: the 24-hour Airport Express 500 bus reaches the centre in about 15–25 minutes; fares changed recently, so check the operator’s site.', '空港から市内へ：グラスゴー空港から24時間運行の500番空港バスで約15〜25分で市内に着きます。運賃は最近変わったので運行会社のサイトで確認しましょう。'],
    ],
  },
  'san-diego': {
    h: [
      ['샌디에이고 동물원', 'San Diego Zoo', 'サンディエゴ動物園', '발보아 파크 안의 세계적인 동물원으로, 1일권에 가이드 버스 투어와 케이블카(스카이파리)가 포함됩니다.', 'The world-famous zoo in Balboa Park; the 1-Day Pass includes the guided bus tour and Skyfari aerial tram.', 'バルボア・パーク内の世界的な動物園で、1日券にガイド付きバスツアーとロープウェイ（スカイファリ）が含まれます。'],
      ['발보아 파크', 'Balboa Park', 'バルボア・パーク', '스페인풍 건물과 박물관, 정원이 모인 넓은 공원으로, 공원과 식물관·대부분의 정원은 무료입니다.', 'A vast park of Spanish-style buildings, museums and gardens; the park, Botanical Building and most gardens are free.', 'スペイン風の建物や博物館、庭園が集まる広い公園で、公園と植物館、ほとんどの庭園は無料です。'],
      ['USS 미드웨이 박물관', 'USS Midway Museum', 'USSミッドウェイ博物館', '항구에 정박한 퇴역 항공모함으로, 비행갑판의 전투기와 함내를 둘러봅니다.', 'A retired aircraft carrier on the harbour: aircraft on the flight deck and life below decks.', '港に停泊する退役した空母で、飛行甲板の戦闘機や艦内を見学できます。'],
      ['올드타운 샌디에이고 주립역사공원', 'Old Town San Diego State Historic Park', 'オールドタウン・サンディエゴ州立歴史公園', '1769년 첫 정착지 주변의 보존 건물과 박물관을 통해 캘리포니아 초기 역사를 살펴볼 수 있습니다.', 'Explore preserved buildings and museums around the site of San Diego’s first settlement in 1769.', '1769年のサンディエゴ最初の入植地周辺に残る建物や博物館を通して、カリフォルニア初期の歴史を学べます。'],
      ['라호야', 'La Jolla', 'ラホヤ', '해안 절벽과 바위 해안, 바다 동굴이 이어지는 해변 지역입니다. 라호야 코브에서 칠드런스 풀까지 해안 풍경을 따라 둘러볼 수 있습니다.', 'A coastal area of cliffs, rocky reefs and sea caves, with shoreline scenery from La Jolla Cove to Children’s Pool.', '海岸の崖や岩礁、海食洞が続く海辺の地区です。ラホヤ・コーブからチルドレンズ・プールまで海岸の景色を楽しめます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(7.75%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다.', 'Menu prices exclude 7.75% sales tax and tip; an 18–20% tip is usual.', '飲食店のメニュー価格には税（7.75%）とチップが含まれていません。チップは18〜20%が一般的です。'],
      ['공항에서 시내: 공항 터미널에서 MTS 992번 버스를 타면 약 15분 만에 다운타운 산타페역 근처에 닿습니다. 요금은 일반 버스와 같습니다.', 'Airport to city: MTS Route 992 runs from the terminals to downtown near Santa Fe Depot in about 15 minutes at the regular fare.', '空港から市内へ：空港ターミナルからMTSの992番バスで約15分、ダウンタウンのサンタフェ駅近くに着きます。運賃は通常のバスと同じです。'],
    ],
  },
  adelaide: {
    h: [
      ['애들레이드 센트럴 마켓', 'Adelaide Central Market', 'アデレード・セントラル・マーケット', '1869년에 문을 연 시장으로, 70곳이 넘는 가게에서 남호주 식재료와 먹거리를 팝니다.', 'Open since 1869, with 70-plus traders selling South Australian produce and food.', '1869年に開業した市場で、70を超える店が南オーストラリアの食材や食べ物を売っています。'],
      ['남호주 박물관', 'South Australian Museum', '南オーストラリア博物館', '호주 원주민 문화 전시로 유명한 노스 테라스의 박물관으로, 입장은 무료입니다.', 'North Terrace museum renowned for its Aboriginal cultures gallery — free entry.', 'オーストラリア先住民の文化展示で知られるノース・テラスの博物館で、入場は無料です。'],
      ['남호주 미술관', 'Art Gallery of South Australia', '南オーストラリア美術館', '호주 미술 소장품이 풍부한 미술관으로, 일반 입장은 무료입니다(일부 특별전 유료).', 'A strong collection of Australian art; general entry is free (some exhibitions charge).', 'オーストラリア美術の所蔵が豊富な美術館で、一般入場は無料です（一部の特別展は有料）。'],
      ['애들레이드 식물원', 'Adelaide Botanic Garden', 'アデレード植物園', '도심 북동쪽의 공공 식물원으로, 여러 식물 컬렉션과 역사적인 정원 건축을 둘러볼 수 있습니다.', 'A public garden northeast of the city centre, with diverse plant collections and historic garden architecture.', '中心部の北東にある植物園で、多彩な植物コレクションや歴史ある庭園建築を見学できます。'],
      ['애들레이드 오벌', 'Adelaide Oval', 'アデレード・オーバル', '애들레이드의 대표 스포츠 경기장으로, 경기 일정과 별도로 경기장 투어·루프톱 체험을 운영합니다.', 'A landmark Adelaide sports ground that offers stadium tours and rooftop experiences alongside its match program.', 'アデレードを代表する競技場で、試合開催のほかにスタジアムツアーや屋上体験を実施しています。'],
      ['애들레이드 동물원', 'Adelaide Zoo', 'アデレード動物園', '도심 가까이에서 코알라와 캥거루를 비롯한 호주·세계의 동물을 만날 수 있는 동물원입니다. 아동은 성인과 동행해야 합니다.', 'A city zoo where visitors can see Australian and international wildlife, including koalas and kangaroos. Children must be accompanied by an adult.', '市街地近くでコアラやカンガルーをはじめ、オーストラリアや世界の動物に出会える動物園です。子どもは大人の同伴が必要です。'],
    ],
    t: [
      ['공항에서 시내: 애들레이드 공항 10번 정류장에서 시내버스(J 노선)를 타면 시내까지 갈 수 있으며, 일반 버스 요금(평일 피크와 오프피크가 다름)이 적용됩니다.', 'Airport to city: Adelaide Metro J-route buses leave from Stop 10 at the airport at the regular fare, which differs between peak and off-peak.', '空港から市内へ：アデレード空港の10番乗り場から市バス（J系統）で市内へ行け、通常のバス運賃（ピークとオフピークで異なる）が適用されます。'],
    ],
  },
  liverpool: {
    h: [
      ['비틀스 스토리', 'The Beatles Story', 'ビートルズ・ストーリー', '앨버트 독에 있는 비틀스 박물관으로, 캐번 클럽 재현 등으로 밴드의 역사를 따라갑니다.', 'The Beatles museum at Albert Dock, tracing the band’s story with a recreated Cavern Club.', 'アルバート・ドックにあるビートルズの博物館で、キャバーン・クラブの再現などでバンドの歴史をたどります。'],
      ['리버풀 국립박물관', 'National Museums Liverpool', 'リバプール国立博物館', '리버풀 박물관, 머지사이드 해양박물관, 국제노예제박물관 등이 모두 무료입니다.', 'The Museum of Liverpool, Merseyside Maritime Museum, International Slavery Museum and more — all free.', 'リバプール博物館、マージーサイド海洋博物館、国際奴隷博物館などがすべて無料です。'],
      ['세인트 조지 홀', 'St George’s Hall', 'セント・ジョージ・ホール', '도심의 신고전주의 건축물로, 대홀과 법정·전시 공간을 포함한 역사적 공공 건물입니다.', 'A neoclassical city-centre landmark, with historic public spaces including its Great Hall and former courts.', '中心部にある新古典主義建築の名所で、大広間や旧法廷など歴史的な公共空間があります。'],
      ['리버풀 대성당', 'Liverpool Cathedral', 'リバプール大聖堂', '고딕 양식으로 지어진 영국 최대 규모의 성공회 대성당입니다. 내부와 탑 전망 관람 여부는 공식 방문 안내에서 확인하세요.', 'The largest Anglican cathedral in Britain, built in the Gothic style. Check the official visitor guide for interior and tower access.', 'ゴシック様式で建てられた英国最大規模の英国国教会大聖堂です。内部や塔の見学可否は公式案内で確認してください。'],
      ['로열 라이버 빌딩 360', 'Royal Liver Building 360', 'ロイヤル・ライヴァー・ビルディング360', '리버풀 워터프런트의 상징적인 건물 안을 둘러보고 시계탑과 도시의 역사를 살펴보는 관람 코스입니다.', 'A visitor experience inside Liverpool’s landmark waterfront building, exploring its clock tower and the city’s history.', 'リバプールのウォーターフロントを象徴する建物の内部を巡り、時計塔や街の歴史を知る見学コースです。'],
    ],
    t: [
      ['공항에서 시내: 공항버스 500번이 도심으로 운행하며, 숙소와 가까운 정류장을 확인해 내린 뒤 도보나 시내 교통으로 이동하세요.', 'Airport to city: airport bus 500 runs to the centre. Check the stop nearest your accommodation, then continue on foot or by local transport.', '空港から市内へ：空港バス500番が中心部へ運行しています。宿泊先に近い停留所を確認し、降車後は徒歩または市内交通で移動しましょう。'],
    ],
  },
  heidelberg: {
    h: [
      ['하이델베르크 고성', 'Heidelberg Castle', 'ハイデルベルク城', '언덕 위의 붉은 사암 성으로, 입장권에 케이블카와 거대한 술통, 독일 약학박물관이 포함됩니다.', 'The red-sandstone castle on the hill; the ticket covers the funicular, the Great Tun and the German Apothecary Museum.', '丘の上の赤砂岩の城で、入場券にケーブルカーや大樽、ドイツ薬事博物館が含まれます。'],
      ['옛 다리', 'The Old Bridge', 'アルテ橋（旧橋）', '네카어강을 건너 구시가지와 노이엔하임 지구를 잇는 하이델베르크의 대표적인 역사 명소입니다.', 'A landmark crossing over the Neckar that connects the Old Town with the Neuenheim district.', 'ネッカー川に架かり、旧市街とノイエンハイム地区を結ぶハイデルベルクを代表する歴史的名所です。'],
      ['철학자의 길', 'Philosopher’s Walk', '哲学者の道', '네카어강 북쪽 언덕을 따라 이어지는 산책로로, 강 건너편의 구시가지와 성을 바라보는 전망으로 알려져 있습니다.', 'A hillside path on the north bank of the Neckar, known for views across the river toward the Old Town and castle.', 'ネッカー川北岸の丘に続く散策路で、川越しに旧市街や城を望む景色で知られています。'],
      ['성령교회', 'Church of the Holy Spirit', '聖霊教会', '구시가지 중심 마르크트 광장에 자리한 교회로, 하이델베르크의 역사적 건축 명소 가운데 하나입니다.', 'A church on Marktplatz in the heart of the Old Town and one of Heidelberg’s historic architectural landmarks.', '旧市街の中心にあるマルクト広場に建つ教会で、ハイデルベルクの歴史的建築名所の一つです。'],
      ['옛 대학교와 학생감옥', 'Old University and Student Prison', '旧大学と学生牢', '하이델베르크 대학교의 오래된 건물과 학생감옥을 둘러보며 대학 도시의 역사를 살펴볼 수 있습니다.', 'Explore one of Heidelberg University’s historic buildings and the former student prison to learn about the city’s university heritage.', 'ハイデルベルク大学の歴史的建物と旧学生牢を見学し、大学都市の歴史に触れられます。'],
    ],
    t: [
      ['시내 대중교통 1회권(시내 요금)은 90분 동안 유효합니다. 정류장 몇 개만 타면 더 싼 단거리권(쿠르츠슈트레케)을 쓸 수 있습니다.', 'A city single (Stadttarif HD) is valid for 90 minutes; for just a few stops, the cheaper short-hop ticket (Kurzstrecke) works.', '市内の公共交通の1回券（市内料金）は90分間有効です。数駅だけ乗るなら安い短距離券（クルツシュトレッケ）が使えます。'],
      ['하이델베르크에는 공항이 없습니다. 프랑크푸르트 공항에서 만하임 환승 열차나 공항 셔틀로 하이델베르크 중앙역까지 온 뒤, 구시가지·숙소 방향 시내버스나 트램으로 갈아타세요.', 'Heidelberg has no airport. From Frankfurt Airport, reach Heidelberg Central Station by train with a transfer in Mannheim or by airport shuttle, then continue by local bus or tram toward the Old Town or your accommodation.', 'ハイデルベルクには空港がありません。フランクフルト空港からマンハイム乗り換えの列車または空港シャトルでハイデルベルク中央駅へ行き、旧市街や宿泊先方面の市内バス・トラムに乗り継ぎましょう。'],
      ['하이델베르크 동물원은 11~2월에 9:00~17:00 운영하고, 마지막 입장은 폐장 30분 전입니다. 겨울에는 전시관도 더 일찍 닫으니 늦은 시간 방문은 피하세요.', 'Heidelberg Zoo is open 9:00–17:00 from November to February, with last admission 30 minutes before closing. Animal houses and the exhibition also close early, so avoid arriving late in the day.', 'ハイデルベルク動物園は11〜2月は9:00〜17:00で、最終入場は閉園30分前です。動物舎や展示も早めに閉まるため、遅い時間の到着は避けましょう。'],
    ],
  },
  bilbao: {
    h: [
      ['구겐하임 미술관 빌바오', 'Guggenheim Museum Bilbao', 'グッゲンハイム美術館ビルバオ', '프랭크 게리가 설계한 티타늄 건물의 현대미술관으로, 입장권에 오디오 가이드가 포함되고 18세 미만은 무료입니다.', 'Frank Gehry’s titanium-clad modern art museum; the ticket includes an audio guide, and under-18s are free.', 'フランク・ゲーリー設計のチタンの建物の現代美術館で、入場券に音声ガイドが含まれ、18歳未満は無料です。'],
      ['아르찬다 푸니쿨라와 전망대', 'Artxanda Funicular and viewpoint', 'アルチャンダ・フニクラと展望台', '마티코 지구의 하부역에서 푸니쿨라를 타고 올라가면 산으로 둘러싸인 빌바오 시내를 내려다볼 수 있습니다.', 'Ride up from the lower station in the Matiko neighbourhood for views over Bilbao’s mountain-ringed cityscape.', 'マティコ地区の下駅からケーブルカーで上ると、山に囲まれたビルバオの街並みを見渡せます。'],
      ['이차스무세움 빌바오', 'Itsasmuseum Bilbao', 'イツァスムセウム・ビルバオ', '빌바오 하구의 조선업과 항만·해양 역사를 다루는 박물관으로, 과거 조선소 부지에 자리합니다.', 'A museum of Bilbao’s estuary, shipbuilding, port and maritime history on the site of a former shipyard.', '旧造船所の敷地にある博物館で、ビルバオ河口の造船・港湾・海事の歴史を紹介しています。'],
      ['산티아고 대성당', 'Santiago Cathedral', 'サンティアゴ大聖堂', '구시가지 골목에서 만나는 고딕 양식의 대성당입니다. 14~15세기에 세워졌으며 산티아고 순례길의 세계유산 구간에 포함됩니다.', 'A Gothic cathedral reached through the Old Town streets, built in the 14th and 15th centuries and included in the World Heritage route to Santiago.', '旧市街の通りにあるゴシック様式の大聖堂です。14〜15世紀に建てられ、サンティアゴ巡礼路の世界遺産区間に含まれています。'],
      ['카스코 비에호(구시가지)', 'Casco Viejo (Old Town)', 'カスコ・ビエホ（旧市街）', '일곱 거리(Siete Calles)를 중심으로 형성된 빌바오의 역사 지구입니다. 중세 거리와 광장, 산티아고 대성당, 리베라 시장을 함께 둘러볼 수 있습니다.', 'Bilbao’s historic quarter centred on the Seven Streets, with medieval lanes and squares, Santiago Cathedral and Ribera Market.', '七つの通り（シエテ・カジェス）を中心とするビルバオの歴史地区です。中世の路地や広場、サンティアゴ大聖堂、リベラ市場を一緒に巡れます。'],
    ],
    t: [
      ['공항에서 숙소까지: 도착층에서 A3247번 비스카이부스 표지와 승차장을 찾으세요. 버스는 빌바오 터미버스와 공항을 연결하며, 시내에서는 그란 비아 79번지·모유아 광장·알라메다 레칼데 11번지에 섭니다. 숙소와 가까운 정류장에서 내리고, 시내 이동이 필요하면 터미버스나 모유아에서 환승하세요.', 'Airport to your stay: At arrivals, follow the Bizkaibus A3247 signs to its stop. The bus links the airport with Bilbao Termibus and stops in the city at Gran Vía 79, Plaza Moyua and Alameda Recalde 11. Get off nearest your accommodation; if transferring across town, use Termibus or Moyua as your connection point.', '空港から宿泊先へ：到着階でビスカイブスA3247番の案内に従って乗り場へ。空港とビルバオのターミバスを結び、市内ではグラン・ビア79番地、モユア広場、アラメダ・レカルデ11番地に停車します。宿泊先に近い停留所で降り、市内で乗り換える場合はターミバスかモユアを接続地点にしましょう。'],
      ['빌바오 지하철은 시내 중심뿐 아니라 해안과 대도시권의 여러 마을까지 이어집니다. 일반 운행은 대체로 06:00~23:00이지만 금요일·공휴일 전날과 토요일은 심야 운행이 달라질 수 있으니, 막차가 중요한 날은 역·방향별 공식 시간표를 확인하세요.', 'Bilbao Metro links the centre with the coast and towns across the metropolitan area. Regular service is generally around 06:00–23:00, but late-night service differs on Fridays, holiday eves and Saturdays; check the official timetable by station and direction when planning a last train.', 'ビルバオ地下鉄は中心部だけでなく、海岸や都市圏の町にもつながっています。通常の運行はおおむね06:00〜23:00ですが、金曜・祝前日・土曜は深夜運行が異なるため、終電を利用する日は駅と方面ごとの公式時刻表を確認しましょう。'],
      ['이차스무세움은 18세 미만 무료 입장이 매표소에서만 제공됩니다. 일요일 17시 이후에는 일반 관람객도 무료이므로, 해당 시간대에 맞추면 입장료를 아낄 수 있습니다.', 'Itsasmuseum offers free admission to visitors under 18 at the ticket office only. General visitors also enter free on Sundays after 17:00, which can help you plan a lower-cost visit.', 'イツァスムセウムは18歳未満が無料ですが、チケットは窓口でのみ受け取れます。日曜17時以降は一般来館者も無料なので、入館料を抑えたい場合は時間を合わせてみてください。'],
    ],
  },
  toulouse: {
    h: [
      ['시테 드 레스파스', 'Cité de l’espace', 'シテ・ドゥ・レスパス', '실물 크기 로켓과 우주정거장 모형, 플라네타리움이 있는 우주 테마 과학관입니다.', 'A space theme park with a full-size rocket, space-station mock-ups and a planetarium.', '実物大のロケットや宇宙ステーションの模型、プラネタリウムがある宇宙テーマの科学館です。'],
      ['툴루즈 시청사(카피톨)', 'The Capitole', 'カピトル（トゥールーズ市庁舎）', '도시의 대표 광장에 자리한 시청·극장 건물로, 분홍빛 벽돌 외관과 역사화를 그린 살 데 일뤼스트르를 볼 수 있습니다.', 'The city hall and theatre on Toulouse’s main square, known for its pink-brick façade and the painted Salle des Illustres.', '市の中心広場に建つ市庁舎・劇場で、ピンク色のレンガ造りの外観や壁画で飾られたサル・デ・イリュストルを見学できます。'],
      ['생세르냉 대성당', 'Basilica of Saint-Sernin', 'サン・セルナン・バシリカ', '11~13세기에 지은 로마네스크 순례 성당으로, 팔각 종탑과 조각 장식, 성유물을 보관한 지하 공간이 특징입니다.', 'A Romanesque pilgrimage basilica built between the 11th and 13th centuries, with an octagonal bell tower, sculpted portals and crypt relics.', '11〜13世紀に建てられたロマネスク様式の巡礼聖堂で、八角形の鐘楼や彫刻装飾、聖遺物を納める地下空間が見どころです。'],
      ['에어로스코피아 항공박물관', 'Aeroscopia Aeronautical Museum', 'アエロスコピア航空博物館', '블라냐크의 항공박물관으로 콩코드·슈퍼 구피·A380 등 항공기를 가까이에서 보고 일부 기체 내부에도 들어갈 수 있습니다.', 'An aeronautical museum in Blagnac where visitors can see aircraft such as Concorde, Super Guppy and A380 up close, and enter some of them.', 'ブラニャックにある航空博物館で、コンコルドやスーパーグッピー、A380などを間近で見学でき、一部の機内にも入れます。'],
      ['라 알 드 라 머신', 'La Halle de la Machine', 'ラ・アール・ドゥ・ラ・マシン', '몽토드랑의 거인들의 활주로에 자리한 전시 공간으로, 프랑수아 들라로지에르와 라 머신이 만든 움직이는 거리극 기계와 미노타우로스를 만날 수 있습니다.', 'An exhibition space on the Piste des Géants in Montaudran, showcasing moving street-theatre machines by François Delaroziere and La Machine, including the Minotaur.', 'モントードランの「巨人たちの滑走路」にある展示施設で、フランソワ・ドゥラロジエールとラ・マシンによる動くストリートシアターの機械やミノタウロスに出会えます。'],
    ],
    t: [
      ['공항에서 시내: 툴루즈-블라냐크 공항에서 공항 셔틀을 타면 약 15분 간격으로 마타비오역까지 가며, 시간은 20~45분 걸립니다. 공항 승차권 1장으로 시내 교통도 이어서 탈 수 있습니다.', 'Airport to city: the airport shuttle runs to Matabiau station about every 15 minutes, taking 20–45 minutes; the airport ticket also covers onward Tisséo travel.', '空港から市内へ：トゥールーズ・ブラニャック空港から空港シャトルで約15分間隔でマタビオ駅へ行け、所要20〜45分です。空港の乗車券1枚で市内の交通にも乗り継げます。'],
      ['에어로스코피아는 보통 18시에 닫고 마지막 입장은 17시입니다. 프랑스 남부 학교 방학에는 19시까지 운영하는 날도 있지만, 폐장 한 시간 전 입장 마감 규칙은 같으니 방문일의 공식 시간을 확인하세요.', 'Aeroscopia usually closes at 18:00, with last admission at 17:00. It stays open until 19:00 on some Zone C school-holiday dates, but last entry remains one hour before closing; check the official schedule for your date.', 'エアロスコピアは通常18時閉館、最終入場は17時です。フランス南部の学校休暇中は19時まで開館する日もありますが、最終入場は閉館1時間前です。訪問日の公式時間を確認しましょう。'],
    ],
  },
  cairns: {
    h: [
      ['케언스 아쿠아리움', 'Cairns Aquarium', 'ケアンズ水族館', '열대 북퀸즐랜드의 강과 산호초 생물을 모아 놓은 수족관입니다.', 'Showcases the rivers and reefs of tropical north Queensland.', '熱帯の北クイーンズランドの川やサンゴ礁の生き物を集めた水族館です。'],
      ['러스티스 마켓', 'Rusty’s Markets', 'ラスティーズ・マーケット', '약 180개 가게에서 람부탄·용과·망고스틴 같은 열대 과일을 파는 시장입니다.', 'About 180 stalls of tropical fruit like rambutan, dragon fruit and mangosteen.', '約180の店でランブータンやドラゴンフルーツ、マンゴスチンなどの熱帯フルーツを売る市場です。'],
      ['그레이트 배리어 리프', 'Great Barrier Reef', 'グレートバリアリーフ', '시내 선착장에서 출발하는 투어 배로 산호초 스노클링과 다이빙을 즐깁니다.', 'Reef boats leave from the city terminal for snorkelling and diving.', '市内の桟橋から出るツアー船でサンゴ礁のシュノーケリングやダイビングを楽しめます。'],
    ],
    t: [
      ['케언스 시내버스는 Translink 네트워크를 이용합니다. 노선과 운행시간은 여행일 기준 공식 안내에서 확인하세요.', 'Cairns city buses are part of the Translink network. Check official route and timetable information for your travel date.', 'ケアンズの市内バスはTranslinkのネットワークで運行します。旅行日に合わせて公式案内で路線と時刻表を確認しましょう。'],
      ['공항에서 숙소까지: 케언스 공항은 시내행 개인 셔틀과 택시·호출 차량 정보를 공식 안내합니다. 셔틀은 각 운영사에 직접 예약하고, 숙소가 공항 북쪽 해변 지역이면 목적지 운행 여부를 확인하세요.', 'Airport to your stay: Cairns Airport lists private city shuttle operators, taxis and ride bookings. Book shuttles directly with the operator, and confirm service to northern-beach accommodation areas.', '空港から宿泊先へ：ケアンズ空港の公式案内には市内行きの民間シャトル、タクシー、配車サービスが掲載されています。シャトルは運行会社に直接予約し、北部ビーチ地区の宿泊先まで運行するか確認しましょう。'],
    ],
  },
  verona: {
    h: [
      ['아레나 디 베로나', 'Arena di Verona', 'アレーナ・ディ・ヴェローナ', '1세기에 지어진 로마 원형극장으로, 지금도 여름 오페라 공연장으로 쓰입니다. 14세 미만은 보호자 동반 시 무료입니다.', 'A 1st-century Roman amphitheatre still used for summer opera; under-14s accompanied by an adult enter free.', '1世紀に建てられたローマの円形闘技場で、今も夏のオペラ会場として使われています。14歳未満は保護者同伴で無料です。'],
      ['줄리엣의 집', 'Juliet’s House', 'ジュリエットの家', '유명한 발코니가 있는 중세 저택으로, 온라인 예약이 필수입니다.', 'The medieval house with the famous balcony; online booking is required.', '有名なバルコニーがある中世の邸宅で、オンライン予約が必須です。'],
      ['카스텔베키오 박물관', 'Castelvecchio Museum', 'カステルヴェッキオ美術館', '14세기 스칼리제리 가문의 성 안에 있으며, 중세·르네상스 미술과 조각, 무기 등을 전시합니다.', 'Inside the 14th-century Scaliger castle, this museum displays medieval and Renaissance art, sculpture, arms and other collections.', '14世紀のスカラ家の城内にあり、中世・ルネサンス美術や彫刻、武器などを展示しています。'],
      ['브라 광장', 'Piazza Bra', 'ブラ広場', '아레나 앞의 넓은 광장으로, 대리석 산책로 리ストン과 역사적인 궁전·시청 건물이 둘러싸고 있습니다.', 'A broad square in front of the Arena, framed by the marble Liston promenade and historic palaces and civic buildings.', 'アレーナ前の広場で、大理石の遊歩道リストンや歴史的な宮殿、市庁舎に囲まれています。'],
    ],
    t: [
      ['공항에서 시내: 베로나 공항에서 에어링크 버스(199번)를 타면 약 15분 만에 포르타 누오바역에 닿으며, 버스 안에서 카드로 낼 수 있습니다. 시내버스 1회권은 버스 안에서 사면 더 비쌉니다.', 'Airport to city: the Airlink bus (line 199) reaches Porta Nuova station in about 15 minutes, with card payment on board; city bus singles cost more when bought on board.', '空港から市内へ：ヴェローナ空港からエアリンクバス（199番）で約15分でポルタ・ヌオーヴァ駅に着き、車内でカード払いができます。市内バスの1回券は車内で買うと高くなります。'],
      ['카스텔베키오 박물관은 월요일 휴관이며 화~일요일 마지막 입장은 17:15입니다. 2026년 10월 31일~2027년 1월 31일 특별전 기간 성인 요금은 €12, 0~17세는 무료입니다(14세 미만은 보호자 동반).', 'Castelvecchio Museum is closed on Mondays; last entry Tuesday–Sunday is 17:15. During the special exhibition from 31 October 2026 to 31 January 2027, adult admission is €12 and ages 0–17 enter free; under-14s must be accompanied.', 'カステルヴェッキオ美術館は月曜休館、火〜日曜の最終入場は17:15です。2026年10月31日〜2027年1月31日の特別展期間は一般料金が€12で、0〜17歳は無料です（14歳未満は保護者同伴）。'],
    ],
  },
  thessaloniki: {
    h: [
      ['테살로니키 고고학 박물관', 'Archaeological Museum of Thessaloniki', 'テッサロニキ考古学博物館', '마케도니아 왕국의 금 장신구 등 북부 그리스의 고대 유물을 전시합니다.', 'Ancient treasures of northern Greece, including Macedonian gold.', 'マケドニア王国の金細工など北部ギリシャの古代の遺物を展示しています。'],
      ['화이트 타워', 'White Tower', 'ホワイトタワー', '바닷가에 선 도시의 상징으로, 내부는 도시 역사 전시관입니다. 동시 입장 인원이 제한됩니다.', 'The city’s seafront symbol, housing a city-history exhibition; visitor numbers inside are limited.', '海沿いに立つ街のシンボルで、内部は街の歴史の展示館です。同時に入れる人数が限られています。'],
      ['로툰다(성 게오르기오스 교회)', 'Rotunda of Agios Georgios', 'アギオス・ゲオルギオス教会（ロトンダ）', '갈레리우스 시대에 지어진 원형 기념물로, 교회·모스크 등으로 용도가 바뀌며 도시의 여러 시대를 보여 줍니다. 초기 기독교 모자이크도 남아 있습니다.', 'A circular monument from the age of Galerius, used over time as a sanctuary, church and mosque; early Christian mosaics survive inside.', 'ガレリウス帝の時代に建てられた円形建築で、神殿・教会・モスクなど用途を変えながら街の歴史を伝えています。内部には初期キリスト教時代のモザイクが残ります。'],
      ['갈레리우스 개선문(카마라)', 'Arch of Galerius (Kamara)', 'ガレリウスの凱旋門（カマラ）', '페르시아 전쟁 승리를 기념해 세운 로마 시대 개선문으로, 남은 기둥의 대리석 부조에 황제와 전투 장면이 새겨져 있습니다.', 'A Roman triumphal arch commemorating victory over the Persians; surviving marble reliefs show the emperor and battle scenes.', 'ペルシア戦争の勝利を記念して建てられたローマ時代の凱旋門で、残る柱の大理石レリーフに皇帝や戦闘場面が刻まれています。'],
      ['비잔틴 문화 박물관', 'Museum of Byzantine Culture', 'テッサロニキ・ビザンティン文化博物館', '상설전시 11개 갤러리에서 비잔틴 시대의 일상생활과 신앙·건축·예술·상업을 살펴볼 수 있습니다.', 'Eleven permanent galleries explore Byzantine daily life, worship, architecture, art, and commerce.', '常設展示11室で、ビザンティン時代の日常生活、信仰、建築、芸術、商業を紹介しています。'],
    ],
    t: [
      ['공항에서 시내: 마케도니아 공항 1번 터미널 4번 출구 앞에서 01X번(심야 01N번) 버스를 타면 시내와 기차역을 거쳐 시외버스 터미널까지 갑니다. 공항 노선은 일반 승차권이 아닌 전용 1회권이 필요합니다.', 'Airport to city: bus 01X (night 01N) leaves from Exit 4 of Terminal 1 for the centre, the railway station and the intercity bus terminal; it needs its own single ticket, not a standard one.', '空港から市内へ：マケドニア空港第1ターミナル4番出口前から01X番（深夜は01N番）バスで市内や鉄道駅を経て長距離バスターミナルまで行けます。空港路線は通常の乗車券ではなく専用の1回券が必要です。'],
    ],
  },
  chengdu: {
    h: [
      ['청두 판다 번식 연구기지', 'Chengdu Research Base of Giant Panda Breeding', '成都ジャイアントパンダ繁育研究基地', '숲속 넓은 부지에서 자이언트 판다와 레서판다를 볼 수 있는 연구기지로, 온라인 사전 예약이 필요합니다.', 'See giant and red pandas in leafy grounds; online booking required.', '緑豊かな広い敷地でジャイアントパンダやレッサーパンダが見られる研究基地で、オンラインでの事前予約が必要です。'],
      ['무후사 박물관', 'Chengdu Wuhou Shrine Museum', '成都武侯祠博物館', '유비·제갈량 등 촉한 인물을 모신 사당과 삼국시대 유물을 함께 둘러볼 수 있으며, 진리 옛거리와 이어집니다.', 'A shrine to Shu Han figures including Liu Bei and Zhuge Liang, with Three Kingdoms exhibits and adjoining Jinli Ancient Street.', '劉備や諸葛亮ら蜀漢の人物を祀る祠堂と三国時代の資料を見学でき、錦里古街にも隣接しています。'],
      ['두보초당 박물관', 'Du Fu Thatched Cottage Museum', '杜甫草堂博物館', '당나라 시인 두보가 청두에 머물던 옛 거처를 기념하는 박물관·정원으로, 시비와 대나무 숲길을 볼 수 있습니다.', 'A museum and garden commemorating Tang poet Du Fu’s former Chengdu residence, with poetry steles and bamboo paths.', '唐代の詩人・杜甫が成都に滞在した旧居を記念する博物館と庭園で、詩碑や竹林の小道があります。'],
    ],
    t: [
      ['톈푸 국제공항에서 시내로는 지하철 18호선을 이용해 청두 남역 방면으로 이동할 수 있습니다. 판다 기지는 다른 방향이므로 공항에서 바로 갈 때는 숙소에 짐을 두고 이동할지, 목적지까지의 환승을 노선 검색으로 확인하세요.', 'From Tianfu International Airport, Metro Line 18 runs toward Chengdu South Railway Station. The Panda Base is in a different direction, so if going there directly, check the full transfer route or consider dropping luggage at your accommodation first.', '天府国際空港から市内へは地下鉄18号線で成都南駅方面へ移動できます。パンダ基地は別方向にあるため、空港から直接向かう場合は乗り換え経路を調べるか、先に宿泊先へ荷物を預けるか検討しましょう。'],
      ['판다 기지는 어느 문으로 들어가느냐에 따라 가장 가까운 역과 버스가 다릅니다. 남문은 지하철 3호선 판다 애비뉴역 A 출구에서 전용 셔틀 408번, 또는 동물원역에서 87·655번 버스를 이용합니다. 서문은 군구총의원역 B 출구에서 전용 셔틀 409번으로 갑니다. 방문 전 공식 교통 안내에서 운행 변경을 확인하세요.', 'The Panda Base has different metro and bus connections for its two gates. For the South Gate, take Metro Line 3 to Panda Avenue, Exit A, then shuttle 408; or use buses 87 or 655 from Zoo Station. For the West Gate, use Junqu General Hospital Station, Exit B, and shuttle 409. Check the official transport page for service changes.', 'パンダ基地は門によって最寄り駅とバスが異なります。南門へは地下鉄3号線・熊猫大道駅A出口から専用シャトル408番、または動物園駅から87・655番バス。西門へは軍区総医院駅B出口から専用シャトル409番です。運行変更がないか公式交通案内を確認してください。'],
      ['일반 방문자는 날짜 지정 온라인 실명 예약과 예약 때 사용한 신분증 원본이 필요합니다. 60세 이상과 6세 미만 또는 키 1.3m 미만 아동은 예약 면제 대상입니다. 입장은 오전·오후 시간대로 나뉘고 계절에 따라 시간이 달라지므로 방문일의 시간대와 예약 가능 여부를 확인하세요.', 'Most visitors need a date-specific online real-name reservation and the original ID used to book. Visitors aged 60 or over and children under 6 or under 1.3 m are exempt from reservations. Entry is split into morning and afternoon slots with seasonal hours, so check availability and the schedule for your visit date.', '一般の来園者は日付指定のオンライン実名予約が必要で、予約時に使った身分証の原本を持参します。60歳以上、または6歳未満・身長1.3m未満の子どもは予約免除の対象です。入場は午前・午後に分かれ、季節で時間が異なるため、訪問日の枠と予約状況を確認しましょう。'],
      ['무후사 박물관은 날짜 지정 실명 예약으로 운영하며, 외국인 방문자는 여권으로 공식 홈페이지 또는 공식 위챗 계정에서 예약할 수 있습니다. 위챗페이·알리페이를 쓸 수 없다면 여권을 지참해 현장 창구에서 현금으로 구매하세요. 박물관은 제3자 온라인 티켓 대행을 인정하지 않습니다.', 'Wuhou Shrine Museum uses date-specific, real-name bookings. Foreign visitors can reserve with a passport through its official website or WeChat account; if WeChat Pay or Alipay is unavailable, bring your passport and pay cash at the on-site desk. The museum says it has no authorized third-party online ticket agents.', '成都武侯祠博物館は日付指定の実名予約制です。外国人はパスポートで公式サイトまたは公式WeChatから予約できます。WeChat Pay・Alipayが使えない場合は、パスポートを持参して現地窓口で現金購入してください。博物館は第三者のオンライン販売代理を認めていません。'],
      ['무후사 박물관은 지하철 3호선 가오성차오역(Gaoshengqiao, 高升桥) A 출구에서 도보 약 10분입니다. 시내버스 1·57·82번도 박물관으로 바로 가므로, 숙소 위치에 맞춰 경로를 고르세요.', 'Wuhou Shrine Museum is about a 10-minute walk from Gaoshengqiao (高升桥) Station, Exit A, on Metro Line 3. City buses 1, 57 and 82 also go directly to the museum; choose the route that best fits your accommodation.', '成都武侯祠博物館へは地下鉄3号線・高昇橋（Gaoshengqiao）駅A出口から徒歩約10分です。市内バス1・57・82番も博物館へ直行するため、宿泊先に合わせて経路を選びましょう。'],
    ],
  },
  'mexico-city': {
    h: [
      ['국립인류학박물관', 'National Museum of Anthropology', '国立人類学博物館', '아스테카 태양의 돌 등 멕시코 고대 문명 유물을 모은 박물관입니다. 13세 미만은 무료입니다.', 'Home to the Aztec Sun Stone and treasures of Mexico’s ancient civilisations; under-13s are free.', 'アステカの太陽の石など、メキシコの古代文明の遺物を集めた博物館です。13歳未満は無料です。'],
      ['역사지구와 소칼로', 'Historic Centre and the Zócalo', '歴史地区とソカロ', '도시의 중심 광장 소칼로와 그 주변 역사 지구입니다. 메트로폴리탄 대성당과 국립궁전 등 주요 건물이 광장을 둘러싸고 있습니다.', 'The Zócalo, the city’s central square, and its surrounding historic district, framed by landmarks including the Metropolitan Cathedral and National Palace.', '街の中心広場ソカロと周辺の歴史地区です。メトロポリタン大聖堂や国立宮殿などの主要建築が広場を囲んでいます。'],
      ['팔라시오 데 벨라스 아르테스', 'Palacio de Bellas Artes', 'ベジャス・アルテス宮殿', '아르누보 외관과 아르데코 실내가 특징인 멕시코의 대표 예술 공간으로, 공연과 전시가 열립니다.', 'Mexico’s leading arts venue, known for its Art Nouveau exterior and Art Deco interior, with performances and exhibitions.', 'アール・ヌーヴォー様式の外観とアール・デコ様式の内装が特徴の、メキシコを代表する芸術施設です。公演や展示が行われます。'],
      ['차풀테펙 성', 'Chapultepec Castle', 'チャプルテペク城', '차풀테펙 숲 언덕 위의 성으로 현재 국립역사박물관이 있으며, 높은 위치에서 도시 전망을 볼 수 있습니다.', 'A hilltop castle in Chapultepec Forest that houses the National Museum of History and overlooks the city.', 'チャプルテペクの森の丘に建つ城で、国立歴史博物館があり、市街を見渡せます。'],
      ['템플로 마요르', 'Templo Mayor', 'テンプロ・マヨール', '멕시카(아스테카) 문명의 중심 신전 유적과 발굴 유물을 전시한 박물관을 함께 둘러볼 수 있습니다.', 'Explore the Mexica (Aztec) capital’s central temple ruins and the museum displaying finds from the excavations.', 'メシカ（アステカ）文明の中心神殿の遺跡と、発掘品を展示する博物館を見学できます。'],
    ],
    t: [
      ['지하철은 거리와 환승에 관계없이 1회 5페소이며, 교통카드나 신용카드 탭으로 탈 수 있습니다. 공항에서 시내까지는 메트로부스 공항 노선(30페소)을 타면 되고, 현금은 받지 않습니다.', 'The metro costs 5 pesos per trip regardless of distance or transfers, paid by transit card or contactless card; from the airport, the Metrobús airport service costs 30 pesos and takes no cash.', '地下鉄は距離や乗り換えに関係なく1回5ペソで、交通カードやクレジットカードのタッチ決済で乗れます。空港から市内へはメトロブスの空港路線（30ペソ）が便利で、現金は使えません。'],
    ],
  },
  philadelphia: {
    h: [
      ['필라델피아 미술관', 'Philadelphia Museum of Art', 'フィラデルフィア美術館', '영화 〈록키〉의 계단으로 유명한 대형 미술관으로, 입장권으로 로댕 박물관도 이틀간 볼 수 있습니다.', 'The great museum atop the “Rocky Steps”; admission also covers the Rodin Museum for two days.', '映画「ロッキー」の階段で有名な大規模な美術館で、入場券でロダン美術館も2日間見学できます。'],
      ['리딩 터미널 마켓', 'Reading Terminal Market', 'リーディング・ターミナル・マーケット', '로스트 포크 샌드위치와 소프트 프레첼 등 필라델피아 명물을 한곳에서 맛볼 수 있는 실내 시장입니다.', 'An indoor market for roast pork sandwiches, soft pretzels and other Philly classics.', 'ローストポーク・サンドイッチやソフトプレッツェルなど、フィラデルフィアの名物を一度に味わえる屋内市場です。'],
      ['자유의 종 센터', 'Liberty Bell Center', '自由の鐘センター', '독립국립역사공원 안에 있는 전시관으로, 자유의 종과 미국 시민권 역사에 관한 전시를 볼 수 있습니다.', 'A pavilion in Independence National Historical Park displaying the Liberty Bell and exhibits on the history of civil rights.', '独立国立歴史公園内の展示施設で、自由の鐘と市民権の歴史に関する展示を見学できます。'],
      ['독립기념관', 'Independence Hall', '独立記念館', '독립선언서 채택과 미국 헌법 제정 논의가 이루어진 유네스코 세계유산 건물입니다.', 'A UNESCO World Heritage building where the Declaration of Independence was adopted and the U.S. Constitution debated.', '独立宣言の採択とアメリカ合衆国憲法の審議が行われた、ユネスコ世界遺産の建物です。'],
      ['이스턴 주립교도소', 'Eastern State Penitentiary', 'イースタン州立刑務所', '고딕 양식의 옛 교도소 건물과 보존된 감방을 둘러보며 교도소 제도의 역사를 살펴볼 수 있습니다.', 'Explore the Gothic former prison and preserved cellblocks to learn about the history of incarceration.', 'ゴシック様式の旧刑務所と保存された独房棟を見学し、刑務所制度の歴史を学べます。'],
      ['펜실베이니아 미술 아카데미(PAFA)', 'Pennsylvania Academy of the Fine Arts (PAFA)', 'ペンシルベニア美術アカデミー（PAFA）', '미국에서 가장 오래된 미술관이자 미술학교로, 프랭크 퍼니스가 설계한 역사적인 건물과 미국 미술 컬렉션을 함께 볼 수 있습니다. 일반 입장권은 연결된 두 전시 건물을 모두 포함합니다.', 'America’s oldest art museum and art school, with American art collections in two connected buildings, including a historic Frank Furness design. General admission covers both exhibition buildings.', 'アメリカ最古の美術館・美術学校です。フランク・ファーネス設計の歴史的建物とアメリカ美術のコレクションを見学できます。一般入場券には、連絡通路でつながる2つの展示館が含まれます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(8%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다.', 'Menu prices exclude 8% sales tax and tip; an 18–20% tip is usual.', '飲食店のメニュー価格には税（8%）とチップが含まれていません。チップは18〜20%が一般的です。'],
      ['공항에서 시내: SEPTA 공항선 열차로 센터 시티까지 갈 수 있으며, 교통카드(SEPTA Key)나 신용카드 탭으로 내면 차내 현금 요금보다 쌉니다.', 'Airport to city: the SEPTA Airport Line runs to Center City; paying with SEPTA Key or a contactless card is cheaper than paying on board.', '空港から市内へ：SEPTA空港線でセンター・シティまで行けます。交通カード（SEPTA Key）やクレジットカードのタッチ決済で払うと車内での支払いより安くなります。'],
      ['PAFA는 화요일·수요일에 정기 휴관합니다. 금요일은 저녁까지 운영하지만, 공휴일에는 시간이 달라질 수 있으므로 방문일의 운영 일정을 확인하세요.', 'PAFA is regularly closed on Tuesdays and Wednesdays. It stays open later on Fridays, but holiday hours can differ, so check the calendar for your visit date.', 'PAFAは火曜・水曜が休館です。金曜は夜まで開館しますが、祝日は時間が変わることがあるため、訪問日の開館予定を確認してください。'],
    ],
  },
  'new-orleans': {
    h: [
      ['국립 2차 세계대전 박물관', 'The National WWII Museum', '国立第二次世界大戦博物館', '미국의 2차 세계대전 참전 역사를 체험형 전시로 보여 주는 대형 박물관입니다.', 'A vast, immersive museum of America’s role in the Second World War.', 'アメリカの第二次世界大戦の歴史を体験型展示で伝える大規模な博物館です。'],
      ['잭슨 스퀘어', 'Jackson Square', 'ジャクソン・スクエア', '프렌치 쿼터 중심의 역사 광장으로, 세인트루이스 대성당과 카빌도 등 주요 역사 건물로 둘러싸여 있습니다.', 'A historic square at the heart of the French Quarter, framed by landmarks including St. Louis Cathedral and the Cabildo.', 'フレンチ・クォーター中心部の歴史ある広場で、セント・ルイス大聖堂やカビルドなどの歴史的建造物に囲まれています。'],
      ['세인트루이스 대성당', 'St. Louis Cathedral', 'セント・ルイス大聖堂', '잭슨 스퀘어를 마주한 프렌치 쿼터의 대표 성당으로, 뉴올리언스의 오래된 도시 풍경을 이루는 랜드마크입니다.', 'A landmark church facing Jackson Square and a defining part of the French Quarter’s historic streetscape.', 'ジャクソン・スクエアに面するフレンチ・クォーターの代表的な大聖堂で、歴史ある街並みを形作るランドマークです。'],
      ['가든 디스트릭트', 'Garden District', 'ガーデン・ディストリクト', '참나무 가로수와 19세기 저택, 정원이 있는 업타운의 역사 지구입니다. 세인트찰스 애비뉴를 따라 걸으며 건축을 감상할 수 있습니다.', 'A historic Uptown district of oak-lined streets, 19th-century homes and gardens, best explored on foot along St. Charles Avenue.', 'オーク並木と19世紀の邸宅、庭園があるアップタウンの歴史地区です。セント・チャールズ・アベニュー沿いを歩いて建築を楽しめます。'],
      ['오듀본 동물원', 'Audubon Zoo', 'オーデュボン動物園', '업타운의 오듀본 공원 안에 있는 동물원으로, 세계 여러 지역의 동물과 루이지애나 스왐프 전시를 볼 수 있습니다.', 'A zoo in Uptown’s Audubon Park, with animals from around the world and a Louisiana Swamp exhibit.', 'アップタウンのオーデュボン公園内にある動物園で、世界各地の動物やルイジアナ・スワンプの展示を見学できます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(10%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다.', 'Menu prices exclude 10% sales tax and tip; an 18–20% tip is usual.', '飲食店のメニュー価格には税（10%）とチップが含まれていません。チップは18〜20%が一般的です。'],
      ['공항에서 시내: RTA 202번 공항 급행버스를 타면 다운타운까지 갈 수 있습니다. 숙소에서 가까운 정류장을 확인한 뒤 시내 교통이나 도보로 이동하세요.', 'Airport to city: RTA Airport Express route 202 runs downtown. Check the stop nearest your accommodation, then continue by local transport or on foot.', '空港から市内へ：RTAの202番空港急行バスでダウンタウンへ行けます。宿泊先に近い停留所を確認し、その後は市内交通または徒歩で移動しましょう。'],
    ],
  },
  ottawa: {
    h: [
      ['캐나다 역사박물관', 'Canadian Museum of History', 'カナダ歴史博物館', '오타와강 건너편에 있는 박물관으로, 원주민 토템 기둥이 늘어선 그랜드 홀이 유명합니다.', 'Across the Ottawa River, famed for its Grand Hall of Indigenous totem poles.', 'オタワ川の対岸にある博物館で、先住民のトーテムポールが並ぶグランドホールが有名です。'],
      ['캐나다 국립미술관', 'National Gallery of Canada', 'カナダ国立美術館', '거대한 거미 조각 ‘마망’이 있는 유리 건물의 미술관으로, 11세 이하는 무료입니다.', 'The glass gallery guarded by the giant spider sculpture Maman; children 11 and under are free.', '巨大なクモの彫刻「ママン」がいるガラス張りの美術館で、11歳以下は無料です。'],
      ['팔러먼트 힐', 'Parliament Hill', 'パーラメント・ヒル', '오타와강을 내려다보는 네오고딕 양식의 의사당 단지입니다. 의회 일정에 따라 무료 내부 투어와 전시가 운영됩니다.', 'A neo-Gothic parliamentary precinct overlooking the Ottawa River, with free tours and exhibits subject to parliamentary activity.', 'オタワ川を見下ろすネオゴシック様式の議事堂群です。議会の活動状況に応じて無料の館内ツアーや展示が行われます。'],
      ['캐나다 전쟁박물관', 'Canadian War Museum', 'カナダ戦争博物館', '전차·항공기·포병 장비와 개인 기록을 통해 캐나다의 군사 역사를 살펴보는 국립박물관입니다.', 'A national museum exploring Canada’s military history through tanks, aircraft, artillery and personal accounts.', '戦車・航空機・火砲や個人の記録を通じてカナダの軍事史をたどる国立博物館です。'],
      ['리도 운하 국립사적지', 'Rideau Canal National Historic Site', 'リドー運河国定史跡', '오타와에서キングストンまで続く19世紀の運河로, 역사적인 수문과 산책로를 따라 운하의 구조와 풍경을 볼 수 있습니다.', 'A 19th-century canal running from Ottawa to Kingston, where visitors can see historic locks and walk along the waterway.', 'オタワからキングストンまで続く19世紀の運河で、歴史的な閘門や水辺の景色を見ながら散策できます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 HST(13%)와 팁이 빠져 있습니다. 팁은 15~18%가 일반적입니다.', 'Menu prices exclude 13% HST and tip; a 15–18% tip is usual.', '飲食店のメニュー価格にはHST（13%）とチップが含まれていません。チップは15〜18%が一般的です。'],
      ['공항에서 시내: O-트레인 4호선으로 사우스 키스역까지 간 뒤 2호선으로 갈아타 시내로 갑니다. 일반 1회 요금으로 환승 시간 안에 이어서 탈 수 있습니다.', 'Airport to city: take O-Train Line 4 to South Keys and change to Line 2; the regular single fare covers the transfer.', '空港から市内へ：Oトレイン4号線でサウス・キーズ駅まで行き、2号線に乗り換えます。通常の1回運賃で乗り換え時間内なら続けて乗れます。'],
    ],
  },
  calgary: {
    h: [
      ['헤리티지 파크·가솔린 앨리 박물관', 'Heritage Park / Gasoline Alley Museum', 'ヘリテージ・パーク／ガソリン・アレー博物館', '캐나다 서부 개척 시대 마을을 재현한 공원으로, 클래식카 박물관인 가솔린 앨리는 일 년 내내 엽니다(마을은 계절 운영).', 'A recreated pioneer village of western Canada; the Gasoline Alley vintage-car museum is open year-round (the village is seasonal).', 'カナダ西部開拓時代の村を再現した公園で、クラシックカーの博物館ガソリン・アレーは一年中開いています（村は季節営業）。'],
      ['캘거리 타워', 'Calgary Tower', 'カルガリー・タワー', '도심 전망대에서 캘거리 시내와 주변 대초원·로키산맥을 360도로 조망하고, 유리 바닥 위에서 아래를 내려다볼 수 있습니다.', 'A downtown observation deck with 360-degree views of Calgary, the surrounding prairies and the Rockies, plus a glass floor.', '市中心部の展望台からカルガリー市街や周囲の大草原・ロッキー山脈を360度眺められ、ガラス床から下を見下ろせます。'],
      ['스튜디오 벨 국립음악센터', 'Studio Bell, home of the National Music Centre', 'スタジオ・ベル（国立音楽センター）', '캐나다 음악의 역사를 다루는 5층 전시와 악기 체험 공간이 있습니다. 복원된 킹 에디 호텔과 롤링 스톤스 이동 녹음 스튜디오도 볼거리입니다.', 'Five floors of Canadian music history and interactive instruments, plus the restored King Eddy and the Rolling Stones Mobile Studio.', 'カナダ音楽史を紹介する5階建ての展示と楽器体験があり、修復されたキング・エディやローリング・ストーンズの移動録音スタジオも見どころです。'],
      ['와일더 인스티튜트·캘거리 동물원', 'Wilder Institute / Calgary Zoo', 'ワイルダー・インスティテュート／カルガリー動物園', '강과 산책로가 있는 프레리 습지 생태 공간과 동물 전시를 함께 둘러볼 수 있는 도시 동물원입니다.', 'A city zoo combining animal exhibits with prairie wetland habitats, waterways and walking paths.', '動物展示に加え、プレーリーの湿地環境や水辺、散策路を備えた市内の動物園です。'],
      ['텔러스 스파크 과학센터', 'TELUS Spark Science Centre', 'テラス・スパーク科学センター', '체험형 과학 전시와 디지털 돔, 라이브 과학 프로그램을 갖춘 과학관으로 어린이와 성인 모두 참여할 수 있습니다.', 'A science centre with hands-on exhibits, a digital dome and live science programs for children and adults.', '体験型展示、デジタルドーム、ライブ科学プログラムを備え、子どもも大人も楽しめる科学館です。'],
    ],
    t: [
      ['식당 메뉴 가격에는 GST(5%)와 팁이 빠져 있습니다. 앨버타는 주 판매세가 없어 세금 부담이 적은 편이고, 팁은 15~18%가 일반적입니다.', 'Menu prices exclude 5% GST and tip; Alberta has no provincial sales tax, and a 15–18% tip is usual.', '飲食店のメニュー価格にはGST（5%）とチップが含まれていません。アルバータ州は州の売上税がないため税負担が軽めで、チップは15〜18%が一般的です。'],
      ['공항에서 시내: Calgary Transit의 Airport Express는 공항과 다운타운을 연결합니다. 공항에는 LRT역이 없으므로 숙소가 다른 지역이면 최신 운행 노선과 환승을 확인하세요.', 'Airport to city: Calgary Transit’s Airport Express connects the airport with downtown. There is no LRT station at the airport, so check current routes and transfers if your stay is elsewhere.', '空港から市内へ：Calgary TransitのAirport Expressが空港とダウンタウンを結びます。空港にLRT駅はないため、別の地区に泊まる場合は最新の運行経路と乗り換えを確認しましょう。'],
    ],
  },
  portland: {
    h: [
      ['포틀랜드 일본 정원', 'Portland Japanese Garden', 'ポートランド日本庭園', '언덕 위에 조성된 일본식 정원으로, 날씨가 맑으면 후드산이 보입니다. 입장권은 온라인으로 판매합니다.', 'A hillside Japanese garden with Mount Hood views on clear days; tickets are sold online.', '丘の上に造られた日本庭園で、晴れた日にはフッド山が見えます。入場券はオンラインで販売しています。'],
      ['란수 중국정원', 'Lan Su Chinese Garden', '蘭蘇園（ラン・スー中国庭園）', '포틀랜드 구시가지 차이나타운 한 블록을 차지한 쑤저우 양식 정원입니다. 다리와 정자, 연못, 정원 찻집을 둘러볼 수 있습니다.', 'A Suzhou-style garden occupying a city block in Portland’s Old Town Chinatown, with bridges, pavilions, ponds and a traditional teahouse.', 'ポートランドのオールドタウン・チャイナタウンの一街区を占める蘇州様式の庭園です。橋や楼閣、池、伝統的な茶館を見学できます。'],
      ['오리건 과학산업박물관(OMSI)', 'Oregon Museum of Science and Industry (OMSI)', 'オレゴン科学産業博物館（OMSI）', '윌래밋강 동쪽 강변에 있는 과학관으로 전시관·천체투영관·대형 영화관과 퇴역 해군 잠수함 관람을 운영합니다.', 'A science museum on the east bank of the Willamette River with exhibition halls, a planetarium, a large-screen theatre and a retired Navy submarine.', 'ウィラメット川東岸にある科学館で、展示室・プラネタリウム・大型シアターや退役海軍潜水艦の見学を楽しめます。'],
      ['피톡 맨션', 'Pittock Mansion', 'ピトック邸', '노스웨스트 포틀랜드 언덕에 있는 20세기 초 저택 박물관입니다. 23개의 방과 초기 포틀랜드의 역사, 시내와 후드산 전망을 볼 수 있습니다.', 'An early-20th-century house museum in Portland’s northwest hills, with 23 rooms, city history and views toward Mount Hood.', 'ポートランド北西部の丘に建つ20世紀初頭の邸宅博物館です。23室の内装や初期ポートランドの歴史、市街とフッド山の眺めを楽しめます。'],
      ['국제 장미 시험 정원', 'International Rose Test Garden', '国際バラ試験庭園', '워싱턴 파크에 있는 장미 정원으로, 1924년부터 세계 각지의 장미 품종을 재배하고 평가해 왔습니다.', 'A rose garden in Washington Park that has grown and evaluated rose varieties from around the world since 1924.', 'ワシントン・パークにあるバラ園で、1924年から世界各地の品種を栽培・評価しています。'],
      ['오리건 동물원', 'Oregon Zoo', 'オレゴン動物園', '워싱턴 파크 안에 있는 동물원입니다. 사전 예약한 입장 시간에 맞춰 들어가며, 동물원 열차와 회전목마도 운영됩니다.', 'A zoo in Washington Park. Visitors enter at their reserved time; a zoo train and carousel also operate on the grounds.', 'ワシントン・パークにある動物園です。予約した時間に入場し、園内では動物園列車やメリーゴーラウンドも運行しています。'],
    ],
    t: [
      ['오리건주에는 판매세가 없어 식당 메뉴 가격에 세금이 붙지 않습니다. 다만 팁 18~20%는 따로 냅니다.', 'Oregon has no sales tax, so menus carry no tax — but an 18–20% tip is still expected.', 'オレゴン州には売上税がないため、飲食店のメニュー価格に税はかかりません。ただしチップ18〜20%は別に払います。'],
      ['공항에서 시내: 포틀랜드 공항에서 MAX 레드 라인을 타면 다운타운까지 갈 수 있습니다. 숙소와 가까운 역에서 내리고, 도착 시 운행 정보를 확인하세요.', 'Airport to city: the MAX Red Line runs from PDX to downtown. Get off at a stop near your accommodation and check current service information on arrival.', '空港から市内へ：ポートランド空港からMAXレッドラインでダウンタウンへ行けます。宿泊先に近い駅で降り、到着時に運行情報を確認しましょう。'],
    ],
  },
  victoria: {
    h: [
      ['부차트 가든', 'The Butchart Gardens', 'ブッチャート・ガーデン', '옛 석회암 채석장을 꽃 정원으로 바꾼 세계적인 정원으로, 시내에서 차로 약 30분입니다.', 'A world-famous garden created in a former limestone quarry, about 30 minutes from downtown.', 'かつての石灰岩の採石場を花の庭園に変えた世界的な庭園で、市内から車で約30分です。'],
      ['로열 BC 박물관', 'Royal BC Museum', 'ロイヤルBC博物館', '브리티시컬럼비아의 자연과 원주민 역사를 보여 주는 이너 하버의 박물관입니다.', 'The Inner Harbour museum of BC’s natural history and Indigenous heritage.', 'ブリティッシュコロンビアの自然や先住民の歴史を伝えるインナー・ハーバーの博物館です。'],
      ['브리티시컬럼비아 주의사당', 'British Columbia Parliament Buildings', 'ブリティッシュコロンビア州議事堂', '이너 하버 해안가를 대표하는 돔형 건물로, 브리티시컬럼비아 주의회가 자리합니다. 의회 일정이 허용하는 날에는 내부 무료 투어에 참여할 수 있습니다.', 'A domed landmark on the Inner Harbour waterfront and home of British Columbia’s legislature. Free interior tours run when the legislative schedule permits.', 'インナー・ハーバー沿いを代表するドーム型の建物で、ブリティッシュコロンビア州議会が置かれています。議会日程が許す日は無料の館内ツアーに参加できます。'],
      ['비컨 힐 공원', 'Beacon Hill Park', 'ビーコン・ヒル公園', '도심과 이너 하버에서 걸어갈 수 있는 대형 공원으로, 꽃밭·산책로·자연 구역과 후안 데 푸카 해협 전망이 있습니다.', 'A large park within walking distance of downtown and the Inner Harbour, with flower beds, paths, natural areas and views of the Strait of Juan de Fuca.', '市中心部やインナー・ハーバーから徒歩圏内の広い公園です。花壇や散策路、自然区域があり、フアン・デ・フカ海峡を望めます。'],
      ['크레이그다로크 성 역사박물관', 'Craigdarroch Castle Historic House Museum', 'クレイグダーロック城歴史博物館', '1890년대 석탄 재벌 로버트 던스뮤어가 지은 저택으로, 스테인드글라스와 목공 장식, 빅토리아 시대 실내를 볼 수 있습니다.', 'A mansion built in the 1890s by coal baron Robert Dunsmuir, with stained glass, detailed woodwork and Victorian interiors.', '1890年代に石炭王ロバート・ダンズミュアが建てた邸宅で、ステンドグラスや精巧な木工装飾、ヴィクトリア時代の室内を見学できます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 GST(5%)와 팁이 빠져 있고, 술에는 주 판매세(PST)가 더 붙습니다. 팁은 15~18%가 일반적입니다. 버스는 1회 3달러이며 거스름돈을 주지 않습니다.', 'Menu prices exclude 5% GST and tip, with provincial tax added on alcohol; tip 15–18%. Buses cost $3 a ride, exact fare only.', '飲食店のメニュー価格にはGST（5%）とチップが含まれず、酒類には州税（PST）がさらにかかります。チップは15〜18%が一般的です。バスは1回3ドルで、おつりは出ません。'],
      ['공항에서 숙소까지: 빅토리아 국제공항에서 87·88번 버스로 McTavish 환승센터까지 이동한 뒤, 72번 버스로 다운타운 방향에 갈 수 있습니다. 이른 아침·늦은 밤에는 직행 운행 여부를 확인하세요.', 'Airport to your stay: take bus 87 or 88 from Victoria International Airport to McTavish Exchange, then connect to route 72 toward downtown. Check for direct service during early morning or late evening hours.', '空港から宿泊先へ：ビクトリア国際空港から87番または88番バスでMcTavish Exchangeへ行き、72番に乗り換えてダウンタウン方面へ向かえます。早朝・夜遅くは直通便の有無を確認しましょう。'],
    ],
  },
  austin: {
    h: [
      ['불럭 텍사스 주 역사박물관', 'Bullock Texas State History Museum', 'ブロック・テキサス州歴史博物館', '주 의사당 근처에서 텍사스의 역사를 보여 주는 박물관으로, 5세 이하는 무료입니다.', 'Texas history near the Capitol; free for children five and under.', '州議事堂の近くでテキサスの歴史を紹介する博物館で、5歳以下は無料です。'],
      ['레이디 버드 호수', 'Lady Bird Lake', 'レディ・バード湖', '도심에 맞닿은 호수와 산책로로, 카약·패들보드와 호숫가 하이킹·자전거를 즐길 수 있습니다.', 'An urban lake and trail network for kayaking, paddleboarding, walking and cycling.', '市街地に隣接する湖とトレイルで、カヤックやパドルボード、湖畔の散策・サイクリングを楽しめます。'],
      ['콩그레스 애비뉴 다리의 박쥐', 'Congress Avenue Bridge bats', 'コングレス・アベニュー橋のコウモリ', '계절에 따라 해 질 무렵 다리 아래에서 박쥐가 날아오르는 모습을 볼 수 있는 오스틴의 명물입니다.', 'A well-known Austin wildlife sight: in season, bats emerge from beneath the bridge around sunset.', '季節には日没頃、橋の下からコウモリが飛び立つ様子を見られるオースティンの名物です。'],
      ['사우스 콩그레스 애비뉴', 'South Congress Avenue', 'サウス・コングレス・アベニュー', '다운타운 남쪽의 거리로, 상점·식당과 라이브 음악 장소가 모여 있고 도심 스카이라인 조망도 즐길 수 있습니다.', 'A south-of-downtown district with shops, restaurants and live music venues, plus views back toward the skyline.', 'ダウンタウン南側の通りで、ショップや飲食店、ライブ会場が集まり、市街地のスカイラインも望めます。'],
      ['텍사스 주 의사당', 'Texas State Capitol', 'テキサス州議会議事堂', '분홍빛 화강암 건물과 넓은 부지로 유명한 역사적 의사당입니다. 건물 내부와 야외 기념물은 방문자 안내에 따라 둘러볼 수 있습니다.', 'A historic capitol known for its pink-granite building and grounds, with interior spaces and monuments to explore using visitor information.', 'ピンク色の花崗岩の建物と広い敷地で知られる歴史的な州議会議事堂です。館内や屋外の記念碑を見学できます。'],
      ['린든 B. 존슨 대통령 도서관·박물관', 'LBJ Presidential Library and Museum', 'リンドン・B・ジョンソン大統領図書館・博物館', '미국 제36대 대통령의 기록과 행정부 역사를 전시합니다. 성인 입장권은 하루 동안 유효하고, 화요일 할인 및 연간 무료 입장일이 있어 방문일 요금을 확인하세요.', 'Exhibits cover the records and administration of the 36th U.S. president. Admission is valid all day; Tuesday discounts and annual free-entry dates apply, so check the visit-day price.', '第36代アメリカ大統領の記録と政権の歴史を展示しています。入館券は当日有効で、火曜日の割引や年次無料入館日があるため、訪問日の料金を確認してください。'],
      ['맥키니 폴스 주립공원', 'McKinney Falls State Park', 'マッキーニー・フォールズ州立公園', '도심에서 차로 갈 수 있는 주립공원으로, 석회암 폭포와 산책·자전거 길, 초기 정착 흔적을 둘러볼 수 있습니다. 일일 입장 정원에 도달할 수 있어 사전 예약을 권장합니다.', 'A state park reachable by car from the city, with limestone waterfalls, walking and cycling trails, and early-settlement remains. Day-use capacity can fill, so advance reservations are recommended.', '市街地から車で行ける州立公園で、石灰岩の滝、散策・自転車道、初期入植の遺構を見学できます。日帰り入場は定員に達することがあるため、事前予約がおすすめです。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(8.25%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다.', 'Menu prices exclude 8.25% sales tax and tip; an 18–20% tip is usual.', '飲食店のメニュー価格には税（8.25%）とチップが含まれていません。チップは18〜20%が一般的です。'],
      ['공항에서 시내: 오스틴 공항에서 캡메트로 20번 버스를 타면 다운타운까지 갈 수 있습니다. 숙소와 가까운 정류장에서 내리고, 도착 당일 시간표를 확인하세요.', 'Airport to city: CapMetro route 20 runs from Austin Airport to downtown. Get off at a stop near your accommodation and check the timetable for your arrival day.', '空港から市内へ：オースティン空港からキャップメトロ20番バスでダウンタウンへ行けます。宿泊先に近い停留所で降り、到着日の時刻表を確認しましょう。'],
    ],
  },
  hobart: {
    h: [
      ['MONA(구신 미술관)', 'Mona (Museum of Old and New Art)', 'MONA（ミュージアム・オブ・オールド・アンド・ニュー・アート）', '강변 절벽을 파고 지은 개인 미술관으로, 고대 유물과 도발적인 현대미술을 함께 전시합니다. 시내에서 페리로 갈 수 있습니다.', 'A private museum carved into a riverside cliff, mixing antiquities with provocative contemporary art; reachable by ferry.', '川沿いの崖を掘って造られた個人美術館で、古代の遺物と挑発的な現代美術を一緒に展示しています。市内からフェリーで行けます。'],
      ['살라만카 마켓', 'Salamanca Market', 'サラマンカ・マーケット', '매주 토요일 오전 8시 반~오후 3시에 열리는 시장으로, 브루니섬 굴과 지역 치즈를 맛볼 수 있습니다.', 'Every Saturday 8:30am–3pm, with Bruny Island oysters and local cheeses.', '毎週土曜日の8時半〜15時に開かれる市場で、ブルーニー島のカキや地元のチーズを味わえます。'],
      ['왕립 태즈메이니아 식물원', 'Royal Tasmanian Botanical Gardens', 'ロイヤル・タスマニアン植物園', '도심에서 가까운 14헥타르 정원으로 태즈메이니아 자생 식물, 유서 깊은 나무와 남극권 식물 전시관을 둘러볼 수 있습니다. 입장은 무료이며 계절에 따라 개장 시간이 달라집니다.', 'A 14-hectare garden near the city with Tasmanian native plants, heritage trees and a Subantarctic Plant House. Entry is free; hours vary by season.', '市街地近くの14ヘクタールの庭園で、タスマニア固有の植物、歴史ある樹木、亜南極植物の展示を見られます。入園無料で、季節により開園時間が異なります。'],
      ['호바트 교도소 예배당 유적', 'Hobart Penitentiary Chapel Historic Site', 'ホバート刑務所礼拝堂史跡', '옛 교도소 부지에서 법정, 지하 통로와 독방을 안내 투어로 둘러보며 태즈메이니아의 죄수 식민지 역사를 살펴볼 수 있습니다.', 'Explore courtrooms, underground tunnels and solitary cells on a guided tour of this former penal site and learn about Tasmania’s convict history.', '旧刑務所跡の法廷、地下通路、独房をガイドツアーで見学し、タスマニアの流刑植民地時代の歴史をたどれます。'],
      ['쿠나니 / 웰링턴산', 'kunanyi / Mount Wellington', 'クナニ／ウェリントン山', '호바트 뒤편에 솟은 산으로, 정상 전망대와 산책로에서 도시와 더웬트강을 내려다볼 수 있습니다. 산악 날씨와 셔틀 운행은 방문 당일 확인하세요.', 'The mountain rising behind Hobart, with summit lookouts and walking tracks overlooking the city and Derwent River. Check mountain conditions and shuttle service on the day.', 'ホバートの背後にそびえる山で、山頂の展望地や遊歩道から市街地とダーウェント川を見渡せます。山の状況とシャトル運行は当日に確認してください。'],
    ],
    t: [
      ['메트로 태즈메이니아 버스는 2027년 6월 30일까지 무료로 운행합니다. 공항에서 시내까지는 스카이버스(약 30분)를 타며, 운전기사에게는 신용카드로만 낼 수 있습니다.', 'Metro Tasmania buses are free until 30 June 2027. From the airport, SkyBus takes about 30 minutes; drivers accept card only.', 'メトロ・タスマニアのバスは2027年6月30日まで無料です。空港から市内へはスカイバス（約30分）が便利で、運転手にはクレジットカードでのみ支払えます。'],
    ],
  },
  nashville: {
    h: [
      ['컨트리 음악 명예의 전당·박물관', 'Country Music Hall of Fame and Museum', 'カントリー音楽殿堂・博物館', '컨트리 음악의 역사와 스타들의 의상·악기를 전시하는 박물관으로, 5세 미만은 무료입니다.', 'The story of country music, with stars’ costumes and instruments; under-fives are free.', 'カントリー音楽の歴史やスターの衣装・楽器を展示する博物館で、5歳未満は無料です。'],
      ['라이먼 오디토리엄', 'Ryman Auditorium', 'ライマン公会堂', '그랜드 올 오프리의 옛 본거지였던 공연장으로, 낮에는 무대·객석·건물 역사를 둘러보는 투어를 운영합니다.', 'The former home of the Grand Ole Opry, offering daytime tours of its stage, auditorium and history.', 'グランド・オール・オープリーの旧本拠地だった公演会場で、昼間は舞台や客席、建物の歴史を巡るツアーを実施しています。'],
      ['그랜드 올 오프리 하우스', 'Grand Ole Opry House', 'グランド・オール・オープリー・ハウス', '1925년 라디오 방송으로 시작한 컨트리 음악 공연을 볼 수 있는 음악 공연장입니다. 공연과 무대 뒤 투어 일정은 날짜별로 확인하세요.', 'A music venue for the country show that began as a radio broadcast in 1925. Check performance and backstage-tour schedules for your date.', '1925年にラジオ番組として始まったカントリー音楽公演の会場です。公演や舞台裏ツアーの日程は訪問日に合わせて確認してください。'],
      ['아프리카계 미국인 음악 국립박물관', 'National Museum of African American Music', '国立アフリカ系アメリカ人音楽博物館', '아프리카계 미국인 음악의 역사와 여러 장르가 미국 음악에 끼친 영향을 다루는 인터랙티브 박물관입니다.', 'An interactive museum exploring African American music history and its influence across American genres.', 'アフリカ系アメリカ人音楽の歴史と、さまざまなジャンルを通じたアメリカ音楽への影響を紹介する体験型博物館です。'],
      ['테네시 주립박물관', 'Tennessee State Museum', 'テネシー州立博物館', '테네시의 역사와 문화·자연사를 전시하는 박물관으로, 주 의사당 인근 바이센테니얼 캐피톨 몰 주립공원에 있습니다.', 'A museum of Tennessee history, culture and natural history in Bicentennial Capitol Mall State Park near the State Capitol.', '州議事堂近くのバイセンテニアル・キャピトル・モール州立公園にある、テネシーの歴史・文化・自然史の博物館です。'],
      ['프리스트 미술관', 'Frist Art Museum', 'フリスト美術館', '옛 내슈빌 중앙우체국 건물에 들어선 미술관으로, 지역·세계 시각예술 전시를 순환 개최합니다. 방문 날짜의 전시와 운영 시간을 공식 사이트에서 확인하세요.', 'A visual arts museum in Nashville’s former main post office, presenting rotating exhibitions of local and international art. Check current exhibitions and hours before visiting.', 'ナッシュビル旧中央郵便局の建物を使った美術館で、地域や世界各地の視覚芸術展を開催しています。訪問前に公式サイトで展覧会と開館時間をご確認ください。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(9.75%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다.', 'Menu prices exclude 9.75% sales tax and tip; an 18–20% tip is usual.', '飲食店のメニュー価格には税（9.75%）とチップが含まれていません。チップは18〜20%が一般的です。'],
      ['공항에서 시내: 위고(WeGo) 18번 버스를 타면 다운타운 환승센터까지 갈 수 있습니다. 주말 운행 여부와 숙소에서 가까운 정류장을 시간표에서 확인하세요.', 'Airport to city: WeGo route 18 runs to the downtown transit centre. Check the timetable for weekend service and the stop nearest your accommodation.', '空港から市内へ：WeGoの18番バスでダウンタウンの乗り換えセンターまで行けます。週末の運行と宿泊先に近い停留所を時刻表で確認しましょう。'],
    ],
  },
  edmonton: {
    h: [
      ['로열 앨버타 박물관', 'Royal Alberta Museum', 'ロイヤル・アルバータ博物館', '앨버타의 자연사와 원주민 역사를 다루는 서부 캐나다 최대 박물관입니다.', 'Western Canada’s largest museum of natural and human history.', 'アルバータの自然史や先住民の歴史を扱う西カナダ最大の博物館です。'],
      ['머타트 식물원', 'Muttart Conservatory', 'マッタート温室植物園', '도심 강 계곡에 있는 유리 피라미드형 실내 식물원으로, 세계 여러 기후대의 식물을 전시합니다.', 'A glass-pyramid conservatory in the river valley, displaying plants from different climate zones around the world.', '川沿いの谷にあるガラスのピラミッド型温室で、世界各地の気候帯の植物を展示しています。'],
      ['앨버타 미술관', 'Art Gallery of Alberta', 'アルバータ美術館', '처칠 광장에 있는 미술관으로, 앨버타·캐나다·국제 현대미술 전시와 건축적으로 눈에 띄는 나선형 외관을 함께 볼 수 있습니다.', 'An art museum on Churchill Square with Alberta, Canadian and international exhibitions, housed in a distinctive sculptural building.', 'チャーチル広場にある美術館で、アルバータ・カナダ・国際的な展覧会を鑑賞できます。彫刻的な外観も特徴です。'],
      ['에드먼턴 밸리 동물원', 'Edmonton Valley Zoo', 'エドモントン・バレー動物園', '250종이 넘는 동물과 보전 활동을 만날 수 있는 가족형 동물원입니다. 방문 시간대 예약과 계절별 운영 시간을 공식 페이지에서 확인하세요.', 'A family-friendly zoo with more than 250 animals and a conservation focus. Check timed-entry booking and seasonal hours on the official site.', '250種を超える動物と保全活動を紹介する家族向けの動物園です。時間指定予約と季節ごとの営業時間を公式サイトで確認してください。'],
      ['웨스트 에드먼턴 몰', 'West Edmonton Mall', 'ウェスト・エドモントン・モール', '대형 실내 쇼핑·엔터테인먼트 복합시설로 실내 놀이공원과 워터파크, 수족관 등 다양한 시설이 모여 있습니다.', 'A large indoor shopping and entertainment complex with an amusement park, waterpark, aquarium and other attractions.', '大型の屋内ショッピング・エンターテインメント複合施設で、屋内遊園地やウォーターパーク、水族館などがあります。'],
    ],
    t: [
      ['식당 메뉴 가격에는 GST(5%)와 팁이 빠져 있습니다. 앨버타는 주 판매세가 없고, 팁은 15~18%가 일반적입니다. 버스·경전철은 아크(Arc) 카드나 신용카드 탭이 현금보다 쌉니다.', 'Menu prices exclude 5% GST and tip; Alberta has no provincial sales tax, and a 15–18% tip is usual. Arc or contactless card fares are cheaper than cash.', '飲食店のメニュー価格にはGST（5%）とチップが含まれていません。アルバータ州は州の売上税がなく、チップは15〜18%が一般的です。バスやLRTはArcカードやタッチ決済の方が現金より安いです。'],
      ['공항에서 숙소까지: 에드먼턴 국제공항에서는 747번 급행버스로 Century Park 환승센터까지 간 뒤, 시내버스나 LRT로 숙소 근처까지 이동할 수 있습니다. 도착 시간에 맞는 운행 여부를 확인하세요.', 'Airport to your stay: take the 747 express bus from Edmonton International Airport to Century Park Transit Centre, then connect to a city bus or LRT for your accommodation. Check service for your arrival time.', '空港から宿泊先へ：エドモントン国際空港から747番急行バスでCentury Park Transit Centreへ行き、市バスまたはLRTに乗り継いで宿泊先へ向かえます。到着時刻に運行しているか確認しましょう。'],
    ],
  },
  winnipeg: {
    h: [
      ['캐나다 인권박물관', 'Canadian Museum for Human Rights', 'カナダ人権博物館', '인권을 주제로 한 세계 최초의 국립박물관으로, 꼭대기 유리 탑에서 시내가 내려다보입니다.', 'The world’s first national museum devoted to human rights, with city views from its glass tower.', '人権をテーマにした世界初の国立博物館で、最上部のガラスの塔から市内を見渡せます。'],
      ['더 포크스 마켓', 'The Forks Market', 'ザ・フォークス・マーケット', '두 강이 만나는 곳의 옛 철도 창고를 고친 시장으로, 피로기와 훈제 생선 가게가 있습니다.', 'A market in old rail buildings where the rivers meet, with perogy and smoked-fish stalls.', '二つの川が合流する場所にある鉄道倉庫を改装した市場で、ピエロギや燻製魚の店があります。'],
      ['애시니보인 공원', 'Assiniboine Park', 'アシニボイン公園', '동물원과 계절 정원, 산책로, 야외 조각 정원을 갖춘 연중 명소로, 공원 안에 실내 식물원 더 리프가 있습니다.', 'A year-round destination with a zoo, seasonal gardens, trails and sculpture gardens, including The Leaf indoor horticultural attraction.', '動物園や季節の庭園、散策路、屋外彫刻庭園を備えた通年の名所で、園内には屋内植物園のザ・リーフがあります。'],
      ['매니토바 박물관', 'Manitoba Museum', 'マニトバ博物館', '자연·문화·인간 역사를 다루는 주립박물관으로, 플라네타리움과 복원된 허드슨베이 상선 누손도 볼 수 있습니다.', 'A provincial museum of natural, cultural and human history, also featuring a planetarium and the reconstructed Hudson’s Bay Company ship Nonsuch.', '自然・文化・人類の歴史を扱う州立博物館で、プラネタリウムや復元されたハドソン湾会社の船「ノンサッチ」も見学できます。'],
      ['위니펙 미술관과 콰무주크', 'Winnipeg Art Gallery and Qaumajuq', 'ウィニペグ美術館とクアムユク', '위니펙 미술관의 이누이트 예술센터 콰무주크에는 세계 최대 규모의 현대 이누이트 미술 컬렉션이 전시됩니다.', 'Qaumajuq, the Inuit art centre at the Winnipeg Art Gallery, presents the world’s largest public collection of contemporary Inuit art.', 'ウィニペグ美術館のイヌイット芸術センター、クアムユクでは、世界最大規模の現代イヌイット美術の公開コレクションを展示しています。'],
    ],
    t: [
      ['식당 메뉴 가격에는 GST(5%)와 매니토바 소매판매세(7%)가 빠져 있고, 팁은 15~18%가 일반적입니다. 버스는 피고(peggo) 카드로 내면 현금보다 쌉니다.', 'Menu prices exclude 5% GST and Manitoba’s 7% retail sales tax; tip 15–18%. Bus fares are cheaper on a peggo card than in cash.', '飲食店のメニュー価格にはGST（5%）とマニトバ州小売売上税（7%）が含まれず、チップは15〜18%が一般的です。バスはpeggoカードで払うと現金より安くなります。'],
      ['위니펙 공항에서 시내버스를 탈 수 있으며, 도착층 1층 3번 문 근처 중앙 승강장을 이용합니다. 노선은 숙소 주소와 도착 시간에 따라 위니펙 트랜짓 길찾기에서 확인하세요.', 'Public buses serve Winnipeg Airport from the median outside Arrivals Level 1 near Door 3. Use Winnipeg Transit’s trip planner to choose a route for your accommodation address and arrival time.', 'ウィニペグ空港からは路線バスを利用でき、到着階1階の3番ドア付近にある中央分離帯の乗り場から乗車します。宿泊先の住所と到着時刻に合わせて、ウィニペグ交通局の経路検索で路線を確認しましょう。'],
    ],
  },
  halifax: {
    h: [
      ['피어 21 캐나다 이민 박물관', 'Canadian Museum of Immigration at Pier 21', 'ピア21カナダ移民博物館', '1928~1971년 약 100만 명의 이민자가 도착한 부두 건물을 박물관으로 꾸몄습니다.', 'The pier building where about a million immigrants arrived between 1928 and 1971.', '1928〜1971年に約100万人の移民が到着した埠頭の建物を博物館にしています。'],
      ['핼리팩스 시타델', 'Halifax Citadel', 'ハリファックス・シタデル', '시내 언덕 위의 별 모양 요새로, 18세 미만은 무료입니다.', 'The star-shaped fort above downtown; under-18s are free.', '市内の丘の上にある星形の要塞で、18歳未満は無料です。'],
      ['대서양 해양박물관', 'Maritime Museum of the Atlantic', '大西洋海洋博物館', '핼리팩스 워터프런트의 해양 박물관으로, 대서양 항해·선박 역사와 타이타닉 관련 자료를 전시합니다. 전시 중인 배와 계절 운영 시간은 방문 전 확인하세요.', 'A waterfront museum on Atlantic seafaring and ship history, including Titanic-related collections. Check seasonal hours and vessel access before visiting.', 'ウォーターフロントにある海洋博物館で、大西洋航海や船舶の歴史、タイタニック関連資料を展示しています。船舶展示や季節営業の時間は訪問前に確認してください。'],
      ['핼리팩스 퍼블릭 가든', 'Halifax Public Gardens', 'ハリファックス・パブリック・ガーデン', '도심 한가운데에 조성된 빅토리아 시대 정원으로, 기하학적 화단과 구불구불한 산책로, 기념 조각과 밴드스탠드를 볼 수 있습니다.', 'A Victorian garden in downtown Halifax, with formal beds, winding paths, commemorative statues and a bandstand.', 'ハリファックス中心部にあるビクトリア朝様式の庭園で、幾何学的な花壇、曲線の小道、記念彫像、バンドスタンドを見られます。'],
      ['핼리팩스 워터프런트', 'Halifax Waterfront', 'ハリファックス・ウォーターフロント', '도심 해안 산책로를 따라 부두와 공공 예술, 식당·상점이 이어집니다. 남쪽 끝의 시포트 파머스 마켓은 주말 운영 여부를 확인해 방문하세요.', 'A downtown harbourfront promenade lined with piers, public art, restaurants and shops. Check weekend opening before visiting the Seaport Farmers’ Market at its south end.', '市街地の港沿いに桟橋、パブリックアート、飲食店、ショップが続く遊歩道です。南端のシーポート・ファーマーズ・マーケットは週末の営業を確認して訪れてください。'],
    ],
    t: [
      ['식당 메뉴 가격에는 HST(14%)와 팁이 빠져 있습니다. 팁은 15~18%가 일반적입니다. 공항에서는 320번 급행버스를 타며, 일반 버스보다 요금이 높습니다.', 'Menu prices exclude 14% HST and tip (15–18% usual). From the airport, Regional Express route 320 costs more than a regular bus.', '飲食店のメニュー価格にはHST（14%）とチップが含まれていません。チップは15〜18%が一般的です。空港からは320番急行バスを使い、通常のバスより運賃が高めです。'],
    ],
  },
  phoenix: {
    h: [
      ['사막 식물원', 'Desert Botanical Garden', 'デザート・ボタニカル・ガーデン', '선인장과 사막 식물 수만 그루가 자라는 식물원으로, 날짜별로 요금이 달라집니다.', 'Tens of thousands of cacti and desert plants; prices vary by date.', '数万株のサボテンや砂漠の植物が育つ植物園で、日付によって料金が変わります。'],
      ['허드 박물관', 'Heard Museum', 'ハード博物館', '미국 남서부 원주민의 예술·역사·문화를 전통 및 현대 작품과 전시로 소개하는 박물관입니다.', 'A museum presenting the art, history and cultures of Indigenous peoples of the American Southwest through traditional and contemporary works.', 'アメリカ南西部の先住民の芸術・歴史・文化を、伝統的・現代的な作品や展示を通じて紹介する博物館です。'],
      ['악기 박물관(MIM)', 'Musical Instrument Museum (MIM)', '楽器博物館（MIM）', '세계 각지의 악기와 음악 전통을 전시하고, 체험 갤러리에서 악기를 직접 연주해 볼 수 있습니다.', 'A museum of instruments and musical traditions from around the world, with a gallery where visitors can play instruments.', '世界各地の楽器や音楽文化を展示し、体験ギャラリーでは実際に楽器を演奏できます。'],
      ['피닉스 미술관', 'Phoenix Art Museum', 'フェニックス美術館', '미국 남서부 최대 규모의 미술관으로 고전·현대 미술과 국제 전시를 폭넓게 다룹니다.', 'The largest art museum in the American Southwest, spanning classic and contemporary art and international exhibitions.', 'アメリカ南西部最大規模の美術館で、古典・現代美術から国際展まで幅広く紹介しています。'],
      ['파파고 공원', 'Papago Park', 'パパゴ公園', '피닉스와 템피 경계의 사막 공원으로 사암 지형, 하이킹 코스, 홀 인 더 록 전망대가 있습니다.', 'A desert park on the Phoenix–Tempe border, with sandstone formations, hiking trails and the Hole-in-the-Rock viewpoint.', 'フェニックスとテンピの境界にある砂漠公園で、砂岩の地形やハイキングコース、ホール・イン・ザ・ロック展望地があります。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(9.1%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다.', 'Menu prices exclude 9.1% tax and tip; an 18–20% tip is usual.', '飲食店のメニュー価格には税（9.1%）とチップが含まれていません。チップは18〜20%が一般的です。'],
      ['공항에서 시내: 피닉스 공항의 무료 스카이 트레인을 타고 44번가역으로 가서 경전철로 갈아타면 시내까지 갈 수 있습니다.', 'Airport to city: ride the free PHX Sky Train to 44th Street and change to Valley Metro Rail.', '空港から市内へ：フェニックス空港の無料スカイトレインで44番街駅へ行き、ライトレールに乗り換えます。'],
    ],
  },
  'san-antonio': {
    h: [
      ['알라모', 'The Alamo', 'アラモ', '1836년 텍사스 독립 전쟁의 격전지로, 교회 내부는 무료 예약제로 입장합니다.', 'The 1836 battle site of the Texas Revolution; the church is free with a reserved ticket.', '1836年のテキサス独立戦争の激戦地で、教会内部は無料の予約制で入場できます。'],
      ['샌안토니오 미션 국립역사공원', 'San Antonio Missions', 'サンアントニオ・ミッションズ', '18세기 스페인 선교 시설 네 곳이 남은 유네스코 세계유산으로, 모두 무료입니다.', 'Four 18th-century Spanish missions, a UNESCO World Heritage Site — all free.', '18世紀のスペイン伝道所4か所が残るユネスコ世界遺産で、すべて無料です。'],
      ['스페인 총독 관저', 'Spanish Governor’s Palace', 'スペイン総督邸', '18세기 전반에 세워진 국가 사적 건물로, 복원된 방과 당시 가구·정원 뜰을 볼 수 있습니다. 운영 시간과 관람 가능 구역은 방문 전에 확인하세요.', 'A National Historic Landmark built in the early to mid-18th century, with restored rooms, period furnishings and landscaped courtyards. Check current hours and access before visiting.', '18世紀前半に建てられた国定歴史建造物で、復元された部屋、当時の家具、庭園を見学できます。開館時間と見学範囲は事前に確認してください。'],
      ['라 비야타 역사 예술 마을', 'La Villita Historic Arts Village', 'ラ・ビリタ歴史芸術村', '리버워크 옆의 역사 마을로, 오래된 건물에 예술 공방·갤러리·상점이 모여 있습니다. 상점별 영업 시간은 다를 수 있습니다.', 'A historic village beside the River Walk, with galleries, artisan shops and restaurants in old buildings. Individual business hours vary.', 'リバーウォーク沿いの歴史ある地区で、古い建物にギャラリーや工芸店、飲食店が集まっています。各店の営業時間は異なります。'],
      ['샌안토니오 리버워크', 'San Antonio River Walk', 'サンアントニオ・リバーウォーク', '도심 운하형 산책로는 식당·상점·유람선과 연결됩니다. 다운타운 구간은 주요 명소와 가까우며, 더 조용한 자연 산책은 북쪽 뮤지엄 리치나 남쪽 미션 리치를 선택하세요.', 'A riverside path linking restaurants, shops and boat tours. Downtown is closest to major sights; choose Museum Reach or Mission Reach for quieter walks and nature.', '飲食店、ショップ、遊覧船につながる川沿いの遊歩道です。ダウンタウン区間は主要観光地に近く、静かな散策や自然を楽しむなら北のミュージアム・リーチか南のミッション・リーチを選べます。'],
    ],
    t: [
      ['식당 메뉴 가격에는 세금(8.25%)과 팁이 빠져 있습니다. 팁은 18~20%가 일반적입니다. 공항에서 시내까지는 VIA 5번 버스가 다닙니다.', 'Menu prices exclude 8.25% sales tax and tip (18–20% usual). VIA route 5 links the airport and downtown.', '飲食店のメニュー価格には税（8.25%）とチップが含まれていません。チップは18〜20%が一般的です。空港から市内へはVIAの5番バスが走っています。'],
    ],
  },
  bath: {
    h: [
      ['로마 목욕탕', 'The Roman Baths', 'ローマ浴場', '2,000년 전 로마인이 온천 위에 지은 목욕탕 유적으로, 6세 미만은 무료입니다.', 'Roman bathing complex built over hot springs 2,000 years ago; under-sixes are free.', '2,000年前にローマ人が温泉の上に造った浴場の遺跡で、6歳未満は無料です。'],
      ['바스 수도원', 'Bath Abbey', 'バース寺院', '중세 고딕 건축과 스테인드글라스, 수도원·교구 교회로 이어진 역사를 살펴볼 수 있는 도심의 성당입니다.', 'A Gothic church in the city centre, known for its stained glass and long history as an abbey and parish church.', '中世ゴシック建築やステンドグラス、修道院・教区教会としての歴史を見られる中心部の教会です。'],
      ['로열 크레센트', 'The Royal Crescent', 'ロイヤル・クレセント', '18세기에 지은 30채의 조지 왕조 시대 주택이 초승달 모양으로 이어진 바스의 대표 건축물입니다.', 'A landmark crescent of 30 Georgian townhouses built in the 18th century.', '18世紀に建てられた30棟のジョージ王朝時代の住宅が弧を描く、バースを代表する建築です。'],
      ['1번 로열 크레센트', 'No. 1 Royal Crescent', 'ロイヤル・クレセント1番館', '가구와 장식이 갖춰진 역사 주택 박물관에서 조지 왕조 시대의 생활상을 볼 수 있습니다.', 'A historic house museum with period furnishings showing Georgian-era life.', '当時の家具や装飾を備えた歴史的住宅博物館で、ジョージ王朝時代の暮らしを見られます。'],
      ['펄트니 다리', 'Pulteney Bridge', 'パルトニー橋', '에이번강을 가로지르는 18세기 다리로, 양쪽에 상점이 들어선 독특한 모습을 볼 수 있습니다.', 'An 18th-century bridge across the Avon, notable for shops built along both sides.', 'エイヴォン川に架かる18世紀の橋で、両側に店が並ぶ独特の姿が特徴です。'],
    ],
    t: [
      ['시내버스는 어디서 타고 내리든 같은 요금(1회 2.60파운드)입니다. 가까운 공항은 브리스틀 공항입니다.', 'City buses are a flat fare across the Bath zone (£2.60 single); the nearest airport is Bristol.', '市内バスはどこで乗り降りしても同じ運賃（1回2.60ポンド）です。最寄りの空港はブリストル空港です。'],
      ['브리스톨 공항에서 배스까지는 공항 직행 A4 Airport Flyer가 운행합니다. 정류장과 시간표는 공식 노선 페이지에서 도착일 기준으로 확인하세요.', 'The A4 Airport Flyer runs directly between Bristol Airport and Bath. Check the official route page for stops and the timetable for your arrival date.', 'ブリストル空港からバースへはA4 Airport Flyerが直行します。到着日に合わせて公式路線ページで停留所と時刻表を確認しましょう。'],
    ],
  },
  york: {
    h: [
      ['요크 민스터', 'York Minster', 'ヨーク・ミンスター', '북유럽 최대급의 고딕 성당으로, 17세 이하는 보호자 동반 시 무료입니다. 중앙 탑에 오르려면 따로 표가 필요합니다.', 'One of northern Europe’s largest Gothic cathedrals; under-18s go free with a paying adult, and the Central Tower costs extra.', '北ヨーロッパ最大級のゴシック大聖堂で、17歳以下は有料の大人と一緒なら無料です。中央塔に登るには別のチケットが必要です。'],
      ['클리퍼드 타워', 'Clifford’s Tower', 'クリフォード・タワー', '요크 성의 옛 성채로, 언덕 위 전망대에서 요크의 지붕과 성벽을 내려다볼 수 있습니다.', 'The surviving keep of York Castle, with a rooftop view over York’s rooftops and walls.', 'ヨーク城に残る主塔で、屋上からヨークの街並みや城壁を見渡せます。'],
      ['국립 철도 박물관', 'National Railway Museum', '国立鉄道博物館', '증기기관차와 철도 역사를 다루는 박물관으로, 요크역에서 도보로 이동할 수 있습니다.', 'A museum of locomotives and railway history within walking distance of York station.', '蒸気機関車や鉄道の歴史を紹介する博物館で、ヨーク駅から歩いて行けます。'],
      ['성벽 산책', 'City walls walk', '城壁の散策', '시내를 둘러싼 중세 성벽 위를 걸으며 구시가지를 내려다볼 수 있습니다.', 'Walk the medieval walls for views over the old town.', '市内を囲む中世の城壁の上を歩き、旧市街を見下ろせます。'],
      ['조빅 바이킹 센터', 'JORVIK Viking Centre', 'ヨーヴィック・ヴァイキング・センター', '바이킹 시대 요크의 생활과 고고학 발굴 자료를 재현 전시와 체험형 관람으로 소개합니다.', 'An immersive visitor attraction about Viking-age York and archaeological discoveries from the city.', '再現展示や体験型の見学を通じて、ヴァイキング時代のヨークの暮らしと発掘資料を紹介します。'],
    ],
    t: [
      ['퍼스트 요크 버스는 카드를 탈 때와 내릴 때 찍으면 거리에 따라 1.50~3파운드가 나오고, 하루 최대 6파운드까지만 청구됩니다.', 'First York buses use tap-on, tap-off: singles cost £1.50–£3.00 by distance, capped at £6 a day.', 'ファースト・ヨークのバスは乗車時と降車時にカードをタッチする方式で、距離に応じて1.50〜3ポンド、1日最大6ポンドまでしか請求されません。'],
      ['공항에서 숙소까지: 리즈 브래드퍼드 공항에서 757번 버스를 타고 리즈역으로 간 뒤, 열차로 요크역에 이동할 수 있습니다. 공항버스와 열차 시간표를 각각 확인하세요.', 'Airport to your stay: from Leeds Bradford Airport, take bus 757 to Leeds station and continue by train to York. Check the airport bus and train timetables separately.', '空港から宿泊先へ：リーズ・ブラッドフォード空港から757番バスでリーズ駅へ行き、列車に乗り換えてヨークへ向かえます。空港バスと列車の時刻表をそれぞれ確認しましょう。'],
    ],
  },
  leipzig: {
    h: [
      ['전투 기념비(푈커슐라흐트덴크말)', 'Monument to the Battle of the Nations', '諸国民戦争記念碑', '1813년 나폴레옹 전쟁 전투를 기리는 높이 91m의 거대한 기념비로, 입장료에 박물관이 포함됩니다.', 'A colossal 91 m monument to the 1813 battle against Napoleon; admission includes the museum.', '1813年のナポレオン戦争の戦いを記念する高さ91mの巨大な記念碑で、入場料に博物館が含まれます。'],
      ['성 토마스 교회', 'St. Thomas Church', '聖トーマス教会', '1212년 수도원 교회로 세워졌으며, 요한 제바스티안 바흐가 1723~1750년 토마스 칸토르로 일했고 교회 안에 그의 묘가 있습니다. 합창단 공연·예배 중에는 관람이 제한될 수 있습니다.', 'Founded as a monastery church in 1212, it was where Johann Sebastian Bach worked from 1723 to 1750; his grave is inside. Visits may be restricted during services or choir events.', '1212年に修道院教会として建てられ、ヨハン・ゼバスティアン・バッハは1723〜1750年にトーマスカントルを務めました。教会内に墓所があります。礼拝や合唱団の行事中は見学が制限される場合があります。'],
      ['성 니콜라이 교회', 'St. Nicholas Church', '聖ニコライ教会', '라이프치히에서 가장 오래되고 큰 교회로, 1989년 평화혁명의 출발점으로 알려져 있습니다. 교회 행사·기도회 시간에는 관람할 수 없습니다.', 'Leipzig’s oldest and largest church, known as a starting point of the 1989 Peaceful Revolution. Visits are unavailable during services, devotions and events.', 'ライプツィヒ最古・最大の教会で、1989年の平和革命の出発点として知られます。礼拝、祈りの集い、行事中は見学できません。'],
      ['라이프치히 동물원', 'Zoo Leipzig', 'ライプツィヒ動物園', '도심의 대형 동물원으로, 열대관 곤드와나랜드와 여러 생태 구역을 갖췄습니다. 넓은 부지라 반나절 이상 일정을 잡고 계절별 운영 시간을 확인하세요.', 'A large city zoo with the tropical Gondwanaland hall and several themed habitats. Allow at least half a day and check seasonal hours.', '市街地にある大規模な動物園で、熱帯館ゴンドワナランドなど複数の生態エリアがあります。敷地が広いため半日以上を見込み、季節ごとの営業時間を確認してください。'],
      ['라이프치히 오페라', 'Leipzig Opera', 'ライプツィヒ歌劇場', '아우구스투스플라츠의 공연장으로 오페라·발레·뮤지컬을 올립니다. 공연 관람객은 조건에 따라 공연 티켓으로 시내 대중교통도 이용할 수 있습니다.', 'A performance venue at Augustusplatz presenting opera, ballet and musical theatre. Under stated conditions, performance tickets can also be used on local public transport.', 'アウグストゥス広場にある劇場で、オペラ、バレエ、ミュージカルを上演します。条件により、公演チケットを市内公共交通の乗車券としても利用できます。'],
    ],
    t: [
      ['시내 대중교통 1회권은 1시간 동안 유효합니다. 공항은 S반 S5·S5X로 중앙역까지 약 14분이며, 공항은 시내 구역 밖이라 요금이 더 비쌉니다.', 'A city single is valid for one hour. S-Bahn S5/S5X runs from the airport to the Hauptbahnhof in about 14 minutes; the airport lies outside the city zone, so the fare is higher.', '市内の公共交通の1回券は1時間有効です。空港からはSバーンS5・S5Xで中央駅まで約14分ですが、空港は市内ゾーンの外なので運賃が高くなります。'],
    ],
  },
  canberra: {
    h: [
      ['호주 전쟁기념관', 'Australian War Memorial', 'オーストラリア戦争記念館', '호주의 전쟁사를 다루는 기념관이자 박물관으로, 입장은 무료이고 예약이 필요 없습니다.', 'Memorial and museum of Australia’s wartime history — free, no tickets needed.', 'オーストラリアの戦争の歴史を伝える記念館兼博物館で、入場は無料、予約も不要です。'],
      ['호주 국립 미술관', 'National Gallery of Australia', 'オーストラリア国立美術館', '원주민 미술부터 현대미술까지 아우르는 국립 미술관으로, 일반 입장은 무료입니다(일부 특별전 유료).', 'From Indigenous to modern art; general admission is free (some exhibitions charge).', '先住民美術から現代美術までそろう国立美術館で、一般入場は無料です（一部の特別展は有料）。'],
      ['호주 국립 초상화 미술관', 'National Portrait Gallery of Australia', 'オーストラリア国立肖像画美術館', '호주 인물의 초상화를 통해 사회와 정체성, 역사를 조명하는 국립 미술관입니다.', 'A national gallery using portraits of Australians to explore the country’s people, identity and history.', 'オーストラリアの人々の肖像画を通じて、社会やアイデンティティ、歴史を紹介する国立美術館です。'],
      ['호주 국회의사당', 'Australian Parliament House', 'オーストラリア国会議事堂', '의회 운영과 민주주의 역사를 알아볼 수 있는 건물로, 전시와 공개 회의장, 가이드 투어를 운영합니다.', 'A working parliament where visitors can explore democratic history, exhibitions, public galleries and guided tours.', '議会の運営や民主主義の歴史を知ることができ、展示や公開傍聴席、ガイドツアーがあります。'],
      ['호주 국립박물관', 'National Museum of Australia', 'オーストラリア国立博物館', '벌리 그리핀 호숫가의 박물관으로, 호주 사회와 문화, 원주민 역사에 관한 전시를 볼 수 있습니다.', 'A lakeside museum with exhibitions on Australian society, culture and First Nations histories.', 'バーリー・グリフィン湖畔の博物館で、オーストラリア社会・文化や先住民の歴史に関する展示を見られます。'],
    ],
    t: [
      ['공항에서 시내: 래피드 3번 버스가 공항 터미널과 시티 환승센터를 약 20분에 잇고, 일반 버스 요금이 적용됩니다. 공항 도착 홀에 승차권 자판기가 있습니다.', 'Airport to city: Rapid 3 links the terminal to the City interchange in under 20 minutes at the normal bus fare; there is a ticket machine in arrivals.', '空港から市内へ：ラピッド3番バスが空港ターミナルとシティ乗り換えセンターを約20分で結び、通常のバス運賃が適用されます。到着ロビーに乗車券の自動販売機があります。'],
    ],
  },
  wellington: {
    h: [
      ['테 파파 국립박물관', 'Te Papa Tongarewa', 'テ・パパ・トンガレワ（国立博物館）', '뉴질랜드의 자연과 마오리 문화를 보여 주는 국립박물관으로, 외국인 성인은 유료이고 16세 미만은 무료입니다.', 'New Zealand’s national museum of nature and Māori culture; international adults pay, under-16s free.', 'ニュージーランドの自然やマオリ文化を紹介する国立博物館で、外国人の大人は有料、16歳未満は無料です。'],
      ['웰링턴 케이블카', 'Wellington Cable Car', 'ウェリントン・ケーブルカー', '램턴 키에서 켈번 언덕까지 오르는 붉은 케이블카로, 전망과 케이블카 박물관, 식물원 산책을 즐길 수 있습니다.', 'The red cable car climbs from Lambton Quay to Kelburn for city views, a small museum and access to the Botanic Garden.', 'ラムトン・キーからケルバーンの丘を上る赤いケーブルカーで、市街の眺めや小さな博物館、植物園への散策を楽しめます。'],
      ['질랜디아 생태 보호구역', 'Zealandia Te Māra a Tāne', 'ジーランディア・テ・マーラ・ア・ターネ', '울타리로 보호된 계곡의 생태 보호구역으로, 뉴질랜드 토종 조류와 투아타라 등 야생동물을 찾아볼 수 있습니다.', 'A fenced valley sanctuary where visitors can look for native New Zealand birds, tuatara and other wildlife.', 'フェンスで囲まれた谷の保護区で、ニュージーランド固有の鳥やムカシトカゲなどの野生動物を探せます。'],
      ['웰링턴 식물원', 'Wellington Botanic Garden', 'ウェリントン植物園', '켈번 언덕에 펼쳐진 식물원으로, 케이블카 정상역에서 걸어 들어갈 수 있습니다.', 'A hillside garden in Kelburn, reached on foot from the upper cable-car terminal.', 'ケルバーンの丘に広がる植物園で、ケーブルカーの山頂駅から歩いて入れます。'],
      ['웰링턴 워크숍', 'Wētā Workshop', 'ウェタ・ワークショップ', '영화 특수효과·소품 제작 과정을 소개하는 체험형 전시와 투어를 운영합니다. 방문일의 운영과 예약 정보를 확인하세요.', 'An attraction with tours and exhibits about film effects and prop-making. Check operating and booking information for your date.', '映画の特殊効果や小道具制作を紹介する展示・ツアーを開催しています。訪問日の営業・予約情報を確認してください。'],
    ],
    t: [
      ['공항에서 시내: 에어포트 익스프레스(AX) 버스가 10~20분 간격으로 웰링턴역까지 가며, 스내퍼 카드가 현금보다 쌉니다. 일반 버스 정기권은 쓸 수 없습니다.', 'Airport to city: the Airport Express (AX) runs to Wellington Station every 10–20 minutes; Snapper is cheaper than cash, and regular passes are not valid.', '空港から市内へ：エアポート・エクスプレス（AX）バスが10〜20分間隔でウェリントン駅まで走り、スナッパーカードの方が現金より安いです。通常の定期券は使えません。'],
    ],
  },
  graz: {
    h: [
      ['에겐베르크 성', 'Schloss Eggenberg', 'エッゲンベルク城', '바로크 양식의 궁전과 정원으로, 고고학 박물관과 옛 미술관이 함께 있습니다.', 'A baroque palace and park with archaeology and old-masters galleries.', 'バロック様式の宮殿と庭園で、考古学博物館や古典絵画館も併設されています。'],
      ['슐로스베르크', 'Schlossberg', 'シュロスベルク', '시계탑이 있는 시내 한가운데 언덕으로, 구시가지의 붉은 지붕이 내려다보입니다.', 'The clock-tower hill in the city centre, overlooking the red roofs.', '時計塔がある市の中心の丘で、旧市街の赤い屋根を見下ろせます。'],
      ['슈타이어마르크 무기고', 'Styrian Armoury (Landeszeughaus)', 'シュタイアーマルク武器庫', '그라츠 구시가지의 역사적 무기고로, 중세부터 근세까지의 갑옷과 무기를 보존·전시합니다.', 'A historic armoury in Graz’s old town preserving and displaying arms and armour from the late medieval and early modern periods.', 'グラーツ旧市街にある歴史的な武器庫で、中世末期から近世の武器や甲冑を保存・展示しています。'],
      ['그라츠 대성당과 황제 페르디난트 2세 영묘', 'Graz Cathedral and Mausoleum of Emperor Ferdinand II', 'グラーツ大聖堂とフェルディナント2世霊廟', '대성당과 인접한 영묘를 함께 둘러볼 수 있는 도심 역사 건축군으로, 합스부르크 시대의 흔적을 보여 줍니다.', 'A historic centre complex of cathedral and adjoining mausoleum, reflecting Graz’s Habsburg-era history.', '大聖堂と隣接する霊廟からなる中心部の歴史的建築群で、ハプスブルク時代の面影を伝えます。'],
      ['쿤스트하우스 그라츠', 'Kunsthaus Graz', 'クンストハウス・グラーツ', '‘친근한 외계인’ 별명으로 알려진 현대미술관으로, 독특한 외관과 국제 현대미술 전시가 특징입니다.', 'A contemporary art museum nicknamed the “Friendly Alien,” known for its unusual architecture and international exhibitions.', '「フレンドリー・エイリアン」の愛称で知られる現代美術館で、独特の建築と国際的な展覧会が特徴です。'],
    ],
    t: [
      ['그라츠 공항도 시내 요금 구역(101)에 속해 시내 1시간권으로 갈 수 있습니다. 중앙역에서 S반 S1을 타거나, 트램 5번 종점에서 630번 버스로 갈아탑니다.', 'Graz Airport is inside the city fare zone (101), so a city hourly ticket works: take S-Bahn S1 from the Hauptbahnhof, or tram 5 then bus 630.', 'グラーツ空港も市内の運賃ゾーン（101）に含まれるため、市内の1時間券で行けます。中央駅からSバーンS1に乗るか、トラム5番の終点で630番バスに乗り換えます。'],
    ],
  },
  lausanne: {
    h: [
      ['올림픽 박물관', 'The Olympic Museum', 'オリンピック博物館', '호숫가 공원에 있는 올림픽 역사 박물관으로, 15세 이하는 무료입니다.', 'The lakeside museum of Olympic history; children up to 15 are free.', '湖畔の公園にあるオリンピックの歴史博物館で、15歳以下は無料です。'],
      ['라보 포도밭', 'Lavaux vineyards', 'ラヴォーのブドウ畑', '호수를 향해 계단식으로 펼쳐진 세계유산 포도밭으로, 로잔에서 기차로 금방 갑니다.', 'UNESCO-listed terraced vineyards above the lake, a short train ride away.', '湖に向かって段々に広がる世界遺産のブドウ畑で、ローザンヌから列車ですぐです。'],
      ['로잔 대성당', 'Lausanne Cathedral', 'ローザンヌ大聖堂', '고딕 양식의 대성당으로, 구시가지 언덕 위에서 제네바 호수와 도시를 내려다볼 수 있습니다.', 'A Gothic cathedral on the old-town hill, overlooking the city and Lake Geneva.', '旧市街の丘に建つゴシック様式の大聖堂で、街とレマン湖を見渡せます。'],
      ['아르 브뤼 컬렉션', 'Collection de l’Art Brut', 'アール・ブリュット・コレクション', '독학 예술가와 제도권 밖 창작자의 작품을 모아 전시하는 독특한 미술관입니다.', 'A distinctive museum dedicated to works by self-taught artists and creators outside conventional art institutions.', '独学の芸術家や既存の美術制度の外で創作した人々の作品を集めた美術館です。'],
      ['소바블랭 타워', 'Sauvabelin Tower', 'ソヴァブランの塔', '숲이 있는 소바블랭 언덕의 전망탑으로, 나선형 계단을 올라 로잔과 호수 풍경을 볼 수 있습니다.', 'A lookout tower in the wooded Sauvabelin hills, with city and lake views from its spiral stairs.', '森のあるソヴァブランの丘に建つ展望塔で、らせん階段を上るとローザンヌと湖を見渡せます。'],
    ],
    t: [
      ['로잔 호텔·유스호스텔·캠핑장 투숙객은 머무는 동안(최대 15일) 대중교통을 무료로 타는 로잔 교통카드를 받습니다. 개인 숙소(아파트·방 임대)는 해당되지 않습니다.', 'Guests in Lausanne hotels, hostels and campsites get a free Lausanne Transport Card for their stay (up to 15 days); private rentals are excluded.', 'ローザンヌのホテル・ユースホステル・キャンプ場の宿泊者は、滞在中（最大15日）公共交通に無料で乗れるローザンヌ交通カードがもらえます。個人宅の貸し部屋などは対象外です。'],
      ['공항에서 숙소까지: 제네바공항에서 로잔까지 직행 열차가 운행하며, 로잔역은 시내 중심에 있습니다. 숙소가 역에서 멀면 역에서 현지 교통으로 갈아타세요.', 'Airport to your stay: direct trains run from Geneva Airport to Lausanne, whose station is in the city centre. If your accommodation is farther from the station, continue by local transport.', '空港から宿泊先へ：ジュネーブ空港からローザンヌまで直通列車が運行し、ローザンヌ駅は市中心部にあります。宿泊先が駅から離れている場合は、現地交通に乗り継ぎましょう。'],
    ],
  },
  bremen: {
    h: [
      ['브레멘 시청과 롤란트', 'Town Hall and Roland', 'ブレーメン市庁舎とローラント像', '고딕·르네상스 양식의 시청과 거대한 롤란트 석상이 함께 유네스코 세계유산입니다.', 'The Gothic–Renaissance Town Hall and giant Roland statue form a UNESCO World Heritage Site.', 'ゴシック・ルネサンス様式の市庁舎と巨大なローラント像がともにユネスコ世界遺産です。'],
      ['유니버숨 브레멘', 'Universum Bremen', 'ウニヴェルズム・ブレーメン', '직접 만지고 체험하는 과학관으로, 6세 미만은 무료입니다.', 'A hands-on science centre; under-sixes are free.', '実際に触れて体験できる科学館で、6歳未満は無料です。'],
      ['슈노어 지구', 'Schnoor Quarter', 'シュノーア地区', '브레멘에서 가장 오래된 구역으로, 좁은 골목을 따라 옛 상인 주택과 공방, 작은 가게가 이어집니다.', 'Bremen’s oldest quarter, where narrow lanes thread between historic merchants’ houses, workshops and small shops.', 'ブレーメン最古の地区で、細い路地沿いに商人の旧邸宅や工房、小さな店が並びます。'],
      ['뵈트허 거리', 'Böttcherstraße', 'ベットヒャー通り', '시장 광장과 베저강 사이의 짧은 거리로, 독특한 벽돌 표현주의 건축과 파울라 모더존 베커 미술관이 있습니다.', 'A short lane between the Market Square and the Weser, known for distinctive brick Expressionist architecture and the Paula Modersohn-Becker Museum.', 'マルクト広場とヴェーザー川の間にある短い通りで、独特なレンガ表現主義建築やパウラ・モーダーゾーン＝ベッカー美術館があります。'],
    ],
    t: [
      ['공항에서 시내: 트램 6번을 타면 약 11분 만에 중앙역·시내에 닿으며, 브레멘 시내 1회권(3시간 유효)으로 탈 수 있습니다.', 'Airport to city: tram 6 reaches the centre and Hauptbahnhof in about 11 minutes on a Bremen city single (valid 3 hours).', '空港から市内へ：トラム6番で約11分で中央駅・市内に着き、ブレーメン市内の1回券（3時間有効）で乗れます。'],
    ],
  },
  gothenburg: {
    h: [
      ['페스케쾨르카', 'Feskekôrka', 'フィスケコルカ', '1874년에 세운 ‘생선 교회’ 모양의 수산 시장으로, 새우 샌드위치와 굴을 맛볼 수 있습니다.', 'The 1874 “fish church” market hall for shrimp sandwiches and oysters.', '1874年に建てられた「魚の教会」のような水産市場で、エビのサンドイッチやカキが味わえます。'],
      ['예테보리 미술관', 'Gothenburg Museum of Art', 'ヨーテボリ美術館', '북유럽 미술 소장품이 풍부한 미술관으로, 20세 미만은 무료입니다.', 'Strong in Nordic art; free for visitors under 20.', '北欧美術の所蔵が豊富な美術館で、20歳未満は無料です。'],
      ['유니버섬 과학센터', 'Universeum Science Centre', 'ユニバッセム科学センター', '열대우림·수족관·우주 등 여러 주제 전시와 체험을 한 건물에서 즐길 수 있는 스웨덴 국립 과학센터입니다.', 'Sweden’s national science centre, with themed experiences spanning a rainforest, aquarium and space under one roof.', '熱帯雨林や水族館、宇宙など多彩な展示・体験を一つの建物で楽しめるスウェーデン国立科学センターです。'],
      ['하가 지구', 'Haga district', 'ハーガ地区', '예테보리에서 가장 오래된 구역 중 하나로, 자갈길과 독립 상점, 카페, 예테보리 특유의 주택을 볼 수 있습니다.', 'One of Gothenburg’s oldest quarters, with cobbled streets, independent shops, cafés and distinctive Gothenburg governor’s houses.', 'ヨーテボリ最古の地区の一つで、石畳の通りや個人店、カフェ、ヨーテボリ特有の住宅建築が見られます。'],
    ],
    t: [
      ['공항에서 숙소까지: 란드베테르 공항에서는 터미널 바로 앞 공항버스 정류장을 이용하세요. 예테보리 중앙역 방면 버스는 중앙역 니ルス・エリクソン 터미널 29번 승강장에서 출발하고, 코르스베겐·베르젤리가탄·쿵스포르츠플라첸에도 섭니다. 숙소가 가까운 정류장에서 내리면 도보나 트램으로 이어가기 쉽습니다.', 'Airport to your stay: At Landvetter, use the airport-bus stop directly outside the terminal. Buses towards Gothenburg Central depart from bay 29 at the Nils Ericson Terminal and also stop at Korsvägen, Berzeliigatan and Kungsportsplatsen. Get off near your accommodation to continue on foot or by tram.', '空港から宿泊先へ：ランドヴェッテルではターミナル正面の空港バス乗り場を利用します。ヨーテボリ中央駅方面はニルス・エリクソン・ターミナル29番乗り場から出発し、コルスヴェーゲン、ベルゼリーガタン、クングスポーツプラッツにも停車します。宿泊先に近い停留所で降り、徒歩かトラムで移動すると便利です。'],
    ],
  },
  aarhus: {
    h: [
      ['아로스 오르후스 미술관', 'ARoS Aarhus Art Museum', 'アロス・オーフス美術館', '옥상의 무지개색 원형 통로 ‘유어 레인보 파노라마’로 유명한 미술관으로, 18세 미만은 무료입니다.', 'Famed for its rooftop rainbow walkway, Your Rainbow Panorama; free for under-18s.', '屋上の虹色の円形通路「ユア・レインボー・パノラマ」で有名な美術館で、18歳未満は無料です。'],
      ['덴 갬레 뷔(옛 마을 박물관)', 'Den Gamle By', 'デン・ガムレ・ビュ', '덴마크 각지의 옛 건물을 옮겨 와 거리를 재현한 야외 박물관으로, 18세 미만은 무료입니다.', 'An open-air museum of historic Danish townhouses; under-18s are free.', 'デンマーク各地の古い建物を移築して街並みを再現した野外博物館で、18歳未満は無料です。'],
      ['오르후스 대성당', 'Aarhus Cathedral', 'オーフス大聖堂', '도심 중심부에 자리한 덴마크에서 가장 긴 대성당으로, 중세 프레스코화와 내부 건축을 볼 수 있습니다. 예배나 행사에 따른 관람 제한은 방문 전에 확인하세요.', 'Aarhus’s central cathedral and Denmark’s longest church, known for medieval frescoes and its interior architecture. Check for visitor restrictions around services or events.', '市中心部にあるデンマーク最長の大聖堂で、中世のフレスコ画や建築を見学できます。礼拝や行事による見学制限は訪問前に確認してください。'],
    ],
    t: [
      ['버스·경전철 요금은 구역 수로 정해지며, 시내 이동도 최소 2구간 요금이 적용됩니다.', 'Bus and light-rail fares depend on zones, with a minimum two-zone fare even within the city.', 'バスやライトレールの運賃はゾーン数で決まり、市内の移動でも最低2ゾーンの運賃がかかります。'],
      ['공항에서 시내: 925X 공항버스가 Aarhus Airport에서 중앙역 옆 Banegårdspladsen까지 갑니다. 항공편에 맞춰 운행하므로 출발 직전에 시간표를 확인하세요.', 'Airport to city: bus 925X runs from Aarhus Airport to Banegårdspladsen beside the central station. It follows flight schedules, so check the timetable shortly before travel.', '空港から市内へ：925X空港バスはAarhus Airportから中央駅そばのBanegårdspladsenまで運行します。航空便に合わせて運行するため、出発前に時刻表を確認しましょう。'],
      ['오르후스 자연사박물관은 보통 월요일에 문을 닫으며, 일부 학교 방학 월요일에만 특별 개관합니다. 월요일 방문을 계획한다면 공식 운영일을 먼저 확인하세요.', 'Aarhus Natural History Museum is normally closed on Mondays and opens on selected school-holiday Mondays. Check its official schedule if you plan a Monday visit.', 'オーフス自然史博物館は通常月曜日が休館で、一部の学校休暇中の月曜日のみ特別開館します。月曜日に訪れる場合は公式の開館日を確認してください。'],
    ],
  },
  cork: {
    h: [
      ['잉글리시 마켓', 'The English Market', 'イングリッシュ・マーケット', '18세기부터 이어진 실내 시장으로, 스파이스드 비프와 드리신 같은 코크 전통 음식을 맛볼 수 있습니다.', 'The covered market since the 18th century, for Cork classics like spiced beef and drisheen.', '18世紀から続く屋内市場で、スパイスドビーフやドリシーンなどコークの伝統料理を味わえます。'],
      ['블라니 성', 'Blarney Castle', 'ブラーニー城', '입을 맞추면 말솜씨가 좋아진다는 ‘블라니 스톤’이 있는 성으로, 시내에서 버스로 갑니다.', 'Kiss the Blarney Stone for the gift of the gab; reachable by bus from the city.', '口づけすると話がうまくなるという「ブラーニー・ストーン」がある城で、市内からバスで行けます。'],
      ['코크 시티 감옥', 'Cork City Gaol', 'コーク・シティ監獄', '19세기 감옥을 그대로 보존한 박물관으로, 3세 미만은 무료입니다.', 'A preserved 19th-century prison museum; under-threes free.', '19世紀の監獄をそのまま保存した博物館で、3歳未満は無料です。'],
      ['세인트 핀 바르 대성당', 'St Fin Barre’s Cathedral', 'セント・フィン・バレ大聖堂', '윌리엄 버지스가 설계한 네오고딕 양식의 대성당으로, 세 개의 첨탑과 조각 장식, 스테인드글라스를 볼 수 있습니다.', 'A neo-Gothic cathedral designed by William Burges, with three spires, carved detail and stained glass.', 'ウィリアム・バージェス設計のネオゴシック大聖堂で、三つの尖塔や彫刻装飾、ステンドグラスが見られます。'],
      ['세인트 앤 교회와 섀던 종탑', 'St Anne’s Church and Shandon Bells', 'セント・アン教会とシャンドン・ベル', '1722년부터 예배가 이어진 교회로, 섀던 종과 탑의 역사적인 모습을 둘러볼 수 있습니다.', 'A church with continuous worship since 1722, known for its historic Shandon Bells and tower.', '1722年から礼拝が続く教会で、歴史あるシャンドンの鐘と塔で知られています。'],
    ],
    t: [
      ['공항에서 숙소까지: 버스는 터미널 건물 앞에서 타며, 225·226번의 공항 출발지는 A 정류장입니다. 시내 방향은 파넬 플레이스와 켄트역까지 운행하고 평균 이동 시간은 파넬 플레이스 기준 약 25분입니다. 시내 도착 뒤 숙소가 더글러스·블랙록 등 외곽이면 도착역에서 다음 버스나 통근열차를 확인하세요.', 'Airport to your stay: Buses depart from the front of the terminal; routes 225 and 226 leave for the city from Stop A. They serve Parnell Place and Kent Station, with an average journey of about 25 minutes to Parnell Place. If staying farther out, such as Douglas or Blackrock, check onward bus or commuter-rail connections after arrival.', '空港から宿泊先へ：バスはターミナル正面から出発し、市内方面の225・226番はA乗り場から乗ります。パーネル・プレイスとケント駅に停車し、パーネル・プレイスまでの平均所要時間は約25分です。ダグラスやブラックロックなど郊外に泊まる場合は、到着後にバスや通勤列車への乗り継ぎを確認してください。'],
    ],
  },
  galway: {
    h: [
      ['골웨이 시립 박물관', 'Galway City Museum', 'ゴールウェイ市立博物館', '스페인 아치 옆에 있는 도시 역사 박물관으로, 입장은 무료입니다(기부 권장).', 'The city-history museum by the Spanish Arch; free entry (donation suggested).', 'スパニッシュ・アーチの隣にある街の歴史博物館で、入場は無料です（寄付を推奨）。'],
      ['골웨이 대성당', 'Galway Cathedral', 'ゴールウェイ大聖堂', '1965년 완공된 돔 성당으로, 입장료는 없고 기부를 권합니다.', 'A domed cathedral completed in 1965; no charge, donation suggested.', '1965年に完成したドームのある大聖堂で、入場料はなく寄付を勧めています。'],
      ['골웨이 아틀란타콰리아', 'Galway Atlantaquaria', 'ゴールウェイ・アトランタクアリア', '솔트힐 해안에 있는 아일랜드 최대 규모의 자생종 수족관으로, 아일랜드의 강·호수·바다 생태를 전시합니다.', 'Ireland’s largest native-species aquarium, on the Salthill waterfront, showcasing life in Irish rivers, lakes and seas.', 'ソルトヒルの海岸にあるアイルランド最大の在来種水族館で、アイルランドの川・湖・海の生き物を紹介しています。'],
    ],
    t: [
      ['시내버스 요금은 립 카드 기준 1.35~1.50유로로 공식 안내가 엇갈리니, 탈 때 단말기 금액을 확인하세요.', 'Official Leap fares for city buses are listed as €1.35–€1.50; check the reader when you tap.', '市内バスの運賃はリープカードで1.35〜1.50ユーロと公式案内が分かれているので、乗車時に端末の金額を確認しましょう。'],
      ['공항에서 숙소까지: 골웨이에는 정기 항공편이 없어 더블린·섀넌·노크 공항을 이용합니다. 더블린공항에서는 골웨이행 시외버스를 타고 시내 터미널까지 이동한 뒤 숙소로 가세요.', 'Airport to your stay: Galway has no regular commercial flights, so visitors use Dublin, Shannon or Ireland West Airport Knock. From Dublin Airport, take an intercity coach to Galway’s city terminal, then continue to your accommodation.', '空港から宿泊先へ：ゴールウェイには定期便がないため、ダブリン、シャノン、アイルランド・ウェスト・ノック空港を利用します。ダブリン空港からはゴールウェイ行きの都市間バスで市内ターミナルへ行き、宿泊先へ向かいましょう。'],
    ],
  },
  turku: {
    h: [
      ['투르쿠 성', 'Turku Castle', 'トゥルク城', '13세기 말에 지은 핀란드 최대의 중세 성으로, 성 안이 역사 박물관입니다.', 'Finland’s largest medieval castle, begun in the late 13th century, now a history museum.', '13世紀末に建てられたフィンランド最大の中世の城で、城内が歴史博物館になっています。'],
      ['투르쿠 실내 시장', 'Turku Market Hall', 'トゥルク・マーケットホール', '1896년 문을 연 핀란드에서 두 번째로 오래된 실내 시장으로, 생선·순록 고기·빵을 팝니다.', 'Finland’s second-oldest market hall (1896), with fish, reindeer and baked goods.', '1896年開業のフィンランドで2番目に古い屋内市場で、魚やトナカイ肉、パンを売っています。'],
      ['아우라강변', 'Aura riverside', 'アウラ川沿い', '대성당과 성 사이 강을 따라 카페와 배 레스토랑이 늘어서 있습니다.', 'Cafés and boat restaurants line the river between the cathedral and the castle.', '大聖堂と城の間の川沿いにカフェや船のレストランが並んでいます。'],
    ],
    t: [
      ['버스는 미리 사거나 신용카드를 대면 1회 3.15유로이고, 버스 안에서 현금으로 내면 4.50유로입니다. 2시간 안에 갈아탈 수 있습니다.', 'Bus singles cost €3.15 bought in advance or by contactless card, €4.50 in cash on board; transfers are valid for 2 hours.', 'バスは事前購入かクレジットカードのタッチ決済で1回3.15ユーロ、車内で現金だと4.50ユーロです。2時間以内なら乗り換えできます。'],
      ['공항에서 숙소까지: 투르쿠공항 정류장에서 Föli 1번 버스를 타세요. 시내 방향은 Kauppatori(마켓 광장)에 정차하며, 일부 1A편은 중앙 버스터미널도 경유합니다. 항구 방향은 Satama까지 운행합니다. 중심가 숙소는 Kauppatori, 페리 터미널 근처 숙소는 Satama에서 내리면 편합니다.', 'Airport to your stay: Take Föli bus 1 from the airport stop. City-bound buses stop at Kauppatori (Market Square); some 1A services also call at the central bus station. Harbour-bound services continue to Satama. For central accommodation, get off at Kauppatori; for the ferry terminal area, use Satama.', '空港から宿泊先へ：空港停留所からFöliの1番バスに乗ります。市内方面はKauppatori（マーケット広場）に停車し、一部の1A便は中央バスターミナルにも停車します。港方面はSatamaまで運行します。中心部の宿はKauppatori、フェリーターミナル周辺の宿はSatamaで降りると便利です。'],
    ],
  },
  tartu: {
    h: [
      ['에스토니아 국립박물관', 'Estonian National Museum (ERM)', 'エストニア国立博物館', '옛 비행장 활주로에서 이어지듯 지은 건물에 에스토니아 민속과 역사를 전시합니다.', 'Estonian folk culture and history in a building that extends from an old runway.', '旧飛行場の滑走路から続くように建てられた建物で、エストニアの民俗と歴史を展示しています。'],
      ['타르투 실내 시장', 'Tartu Market Hall', 'タルトゥ・マーケットホール', '남부 에스토니아에서 가장 큰 신선 식품 시장으로, 생선과 저장 식품이 다양합니다.', 'South Estonia’s largest fresh-food market, strong on fish and preserves.', '南エストニア最大の生鮮食品市場で、魚や保存食が豊富です。'],
      ['AHHAA 과학센터', 'AHHAA Science Centre', 'AHHAA科学センター', '직접 조작하고 실험하는 전시와 과학극장, 플라네타륨을 갖춘 체험형 과학관입니다.', 'An interactive science centre with hands-on exhibits, a science theatre and a planetarium.', '体験型の展示に加え、サイエンスシアターやプラネタリウムを備えた科学館です。'],
    ],
    t: [
      ['시내버스 1시간권은 미리 사면 싸고, 버스 기사에게 사면 더 비쌉니다. 2026년 7월에 요금이 올랐습니다.', 'City-bus hourly tickets are cheaper bought in advance than from the driver; fares rose in July 2026.', '市内バスの1時間券は事前に買うと安く、運転手から買うと高くなります。2026年7月に運賃が値上げされました。'],
      ['공항에서 숙소까지: 타르투공항에 도착하면 E1 버스로 시내 중심까지 갈 수 있습니다. 탈린공항으로 입국했다면 공항 정류장에서 타르투행 장거리버스로 갈아타는 방법도 있습니다.', 'Airport to your stay: from Tartu Airport, bus E1 connects to the city centre. If you land at Tallinn Airport, you can also board a long-distance bus to Tartu at the airport stop.', '空港から宿泊先へ：タルトゥ空港からはE1バスで市中心部へ行けます。タリン空港に到着した場合は、空港停留所からタルトゥ行きの長距離バスに乗る方法もあります。'],
    ],
  },
  stuttgart: {
    h: [
      ['메르세데스벤츠 박물관', 'Mercedes-Benz Museum', 'メルセデス・ベンツ博物館', '130년이 넘는 자동차 역사를 나선형 전시 공간에서 보여 주는 박물관입니다.', 'More than 130 years of car history along a double-helix gallery.', '130年を超える自動車の歴史をらせん状の展示空間で紹介する博物館です。'],
      ['빌헬마 동물원·식물원', 'Wilhelma Zoological-Botanical Garden', 'ヴィルヘルマ動植物園', '역사적인 무어 양식 건축과 식물원, 동물 전시를 한곳에서 볼 수 있는 복합 시설입니다.', 'A combined zoo and botanical garden set among historic Moorish Revival buildings.', '歴史的なムーア・リバイバル建築の中で動物園と植物園を楽しめる複合施設です。'],
      ['슈투트가르트 TV 타워', 'Stuttgart TV Tower', 'シュトゥットガルトテレビ塔', '세계 최초의 텔레비전 타워로, 전망대에서 도시와 주변 포도밭 언덕을 볼 수 있습니다.', 'The world’s first television tower, with views across the city and surrounding vineyard hills.', '世界初のテレビ塔で、展望台から市街や周辺のブドウ畑の丘を見渡せます。'],
      ['신궁전', 'New Palace Stuttgart', 'シュトゥットガルト新宮殿', '슐로스플라츠를 마주한 바로크 양식의 옛 왕궁으로, 외관과 궁전 광장을 함께 둘러보기 좋습니다.', 'A Baroque former royal palace facing Schlossplatz, best seen together with the palace square.', 'シュロスプラッツに面したバロック様式の旧王宮で、宮殿広場と合わせて見学できます。'],
      ['킬레스베르크 공원과 전망탑', 'Killesberg Park and Tower', 'キレスベルク公園と展望塔', '정원·산책로·전망탑이 있는 공원으로, 언덕 지형과 도시 풍경을 감상할 수 있습니다.', 'A park with gardens, walking paths and a lookout tower over its hilly grounds and the city.', '庭園や遊歩道、展望塔がある公園で、起伏のある園内や市街の景色を楽しめます。'],
    ],
    t: [
      ['공항에서 중앙역까지 S반 S2·S3이 연결하며, 열차로 약 27분 걸립니다. 공항과 중앙역 사이 운행 간격은 시간대에 따라 달라질 수 있으니 도착 시간에 맞춰 공식 시간표를 확인하세요.', 'S-Bahn lines S2 and S3 connect the airport with the main station in about 27 minutes. The service interval varies by time of day, so check the official timetable for your arrival.', '空港と中央駅はSバーンS2・S3で結ばれ、所要時間は約27分です。運行間隔は時間帯によって変わるため、到着時刻に合わせて公式時刻表を確認しましょう。'],
      ['메르세데스벤츠 박물관은 중앙역 지하에서 S1 에슬링겐 방면 열차를 타고 네카르파크역에, 포르쉐 박물관은 S6 바일 데어 슈타트 방면 열차를 타고 포르쉐플라츠역에 내리세요.', 'For the Mercedes-Benz Museum, take S1 toward Esslingen from the main station’s underground platforms to Neckarpark. For the Porsche Museum, take S6 toward Weil der Stadt to Porscheplatz.', 'メルセデス・ベンツ博物館へは中央駅地下ホームからエスリンゲン方面のS1でネッカーパーク駅へ。ポルシェ博物館へはヴァイル・デア・シュタット方面のS6でポルシェプラッツ駅へ向かいます。'],
      ['메르세데스벤츠 박물관과 포르쉐 박물관은 월요일에 휴관합니다. 자동차 박물관 관람을 넣는 일정은 화~일요일로 잡고, 월요일에는 TV 타워나 시내 산책처럼 운영일이 다른 장소를 배치하세요. 공휴일·특별 휴관은 방문일 직전에 다시 확인하세요.', 'The Mercedes-Benz and Porsche Museums are closed on Mondays. Schedule the car museums for Tuesday to Sunday and use Monday for a different option, such as the TV Tower or a city walk. Recheck holiday and special closures shortly before your visit.', 'メルセデス・ベンツ博物館とポルシェ博物館は月曜休館です。自動車博物館は火曜から日曜に予定し、月曜はテレビ塔や市内散策など別の過ごし方を選びましょう。祝日や臨時休館は訪問前に再確認してください。'],
    ],
  },
  dusseldorf: {
    h: [
      ['라인 타워', 'Rhine Tower', 'ラインタワー', '전망대에서 라인강과 메디엔하펜, 구시가지와 도시의 다리를 내려다볼 수 있는 뒤셀도르프의 랜드마크입니다.', 'A Düsseldorf landmark with a viewing platform overlooking the Rhine, MedienHafen, Old Town and city bridges.', '展望台からライン川、メディエンハーフェン、旧市街、市内の橋を見渡せるデュッセルドルフのランドマークです。'],
      ['K20 미술관', 'K20 (Kunstsammlung NRW)', 'K20（ノルトライン・ヴェストファーレン州立美術館）', '피카소·클레 등 20세기 미술을 소장한 주립 미술관으로, 18세 미만은 무료입니다.', 'State gallery of 20th-century art from Picasso to Klee; under-18s free.', 'ピカソやクレーなど20世紀美術を所蔵する州立美術館で、18歳未満は無料です。'],
      ['벤라트 궁전', 'Schloss Benrath', 'ベンラート城', '궁전과 정원, 박물관이 모인 18세기 건축 단지로, 도심 남쪽에 자리합니다.', 'An 18th-century palace complex with gardens and museums south of the city centre.', '市中心部の南にある18世紀の宮殿群で、庭園や博物館も併設されています。'],
      ['메디엔하펜', 'MedienHafen', 'メディエンハーフェン', '옛 항구를 재생한 수변 지구로, 프랭크 게리의 비대칭 건축과 라인강 산책로가 눈에 띕니다.', 'A redeveloped harbour district known for Frank Gehry’s distinctive buildings and Rhine-side walks.', '旧港を再開発した水辺の地区で、フランク・ゲーリーの建築やライン川沿いの散策路が見どころです。'],
      ['쾨니히스알레', 'Königsallee', 'ケーニヒスアレー', '운하와 나무가 이어지는 도심 대로로, 양쪽에 상점과 카페가 늘어서 있습니다.', 'A central boulevard lined by a canal, trees, shops and cafés.', '運河と並木が続く中心部の大通りで、両側に店やカフェが並んでいます。'],
    ],
    t: [
      ['공항에서 시내: S반 S11이 터미널 지하역에서 중앙역까지 가며, 시내 요금(A단계, 90분)으로 탈 수 있습니다.', 'Airport to city: S-Bahn S11 runs from the station beneath the terminal to the Hauptbahnhof on a city (level A, 90-minute) ticket.', '空港から市内へ：SバーンS11がターミナル地下の駅から中央駅まで走り、市内運賃（Aランク、90分）で乗れます。'],
    ],
  },
  'san-sebastian': {
    h: [
      ['산텔모 박물관', 'San Telmo Museoa', 'サン・テルモ博物館', '16세기 수도원 건물에 바스크 사회와 역사를 전시하는 박물관입니다.', 'Basque society and history in a 16th-century convent.', '16世紀の修道院の建物で、バスクの社会と歴史を展示する博物館です。'],
      ['산세바스티안 수족관', 'San Sebastián Aquarium', 'サン・セバスティアン水族館', '항구 끝에 있는 수족관으로 바스크 해안 생물과 해양 역사 전시를 볼 수 있으며, 수중 터널도 있습니다.', 'A harbour-side aquarium with Basque coastal life, maritime-history displays and an underwater tunnel.', '港の先にある水族館で、バスク沿岸の生き物や海洋史の展示、水中トンネルを見学できます。'],
      ['라 콘차 해변', 'La Concha beach', 'ラ・コンチャ海岸', '조개껍데기 모양의 만에 펼쳐진 도시 해변으로, 산책로가 이어집니다.', 'The city beach on a shell-shaped bay, lined by a promenade.', '貝殻の形の湾に広がる街のビーチで、遊歩道が続いています。'],
    ],
    t: [
      ['시내버스(디버스)는 1회 1.95유로이고, 신용카드 탭도 같은 요금입니다. 밤 버스는 더 비쌉니다.', 'City buses (Dbus) cost €1.95 per ride, the same by contactless card; night buses cost more.', '市内バス（Dバス）は1回1.95ユーロで、クレジットカードのタッチ決済も同じ料金です。夜行バスは高くなります。'],
      ['산세바스티안공항에서는 E21 버스로 시내 Plaza Gipuzkoa까지 갈 수 있습니다. 빌바오·비아리츠공항에 도착하면 공식 관광 안내의 공항 셔틀을 확인하고, 시내 도착 후 숙소까지는 시내버스나 도보로 이어가세요.', 'From San Sebastián Airport, bus E21 runs to Plaza Gipuzkoa in the city. If arriving at Bilbao or Biarritz Airport, check the airport shuttle listed by the official tourism office, then continue to your accommodation by city bus or on foot.', 'サン・セバスティアン空港からはE21バスで市内のPlaza Gipuzkoaへ行けます。ビルバオ空港またはビアリッツ空港に到着した場合は、観光局公式案内の空港シャトルを確認し、市内到着後は市内バスか徒歩で宿泊先へ向かいましょう。'],
    ],
  },
  funchal: {
    h: [
      ['푼샬 케이블카', 'Funchal Cable Car', 'フンシャル・ケーブルカー', '구시가지에서 몬테 언덕까지 약 15분 동안 시내와 바다를 내려다보며 오릅니다. 7세 미만은 무료입니다.', 'Rise from the Old Town to Monte in about 15 minutes over city and sea; under-sevens free.', '旧市街からモンテの丘まで約15分、市街と海を見下ろしながら上ります。7歳未満は無料です。'],
      ['몬테 팰리스 열대정원', 'Monte Palace Tropical Garden', 'モンテ・パレス・トロピカル・ガーデン', '푼샬만을 내려다보는 언덕의 정원으로, 세계 각지의 식물과 호수·타일·불교 조각을 함께 볼 수 있습니다.', 'A hillside garden overlooking Funchal Bay, combining plants from around the world with lakes, tiles and Buddhist sculptures.', 'フンシャル湾を見下ろす丘の庭園で、世界各地の植物や池、タイル、仏教彫刻を楽しめます。'],
      ['마데이라 식물원', 'Madeira Botanical Garden', 'マデイラ植物園', '1960년 푼샬에 문을 연 식물원으로, 세계 여러 지역의 식물 컬렉션과 전망대, 자연사 박물관을 둘러볼 수 있습니다.', 'Opened in Funchal in 1960, this garden has plant collections from around the world, viewpoints and a natural-history museum.', '1960年にフンシャルで開園した植物園で、世界各地の植物コレクションや展望台、自然史博物館を見学できます。'],
    ],
    t: [
      ['공항에서 숙소까지: 도착 구역에서 Aerobus 표지판을 따라 탑승하세요. 공항에서 푼샬을 지나 포르모사 해변 방향으로 운행하며 호텔 주변 정류장에 설 수 있습니다. 숙소가 구시가지·마리나·리도 중 어디인지 확인해 가장 가까운 정류장에서 내리세요. 택시는 도착층 0층 밖 공식 승강장에서 탈 수 있습니다.', 'Airport to your stay: Follow the Aerobus signs from arrivals. The bus runs from the airport through Funchal towards Formosa Beach and serves stops near several hotels. Check whether your stay is in the Old Town, Marina or Lido area and get off at the nearest stop. Taxis use the official rank outside Arrivals on floor 0.', '空港から宿泊先へ：到着エリアのAerobus案内に従って乗車します。空港からフンシャルを通り、フォルモーザ海岸方面へ運行し、複数のホテル近くに停車します。宿泊先が旧市街・マリーナ・リドのどこかを確認し、最寄りで降りてください。タクシーは到着階0階の外にある公式乗り場から利用できます。'],
    ],
  },
  cordoba: {
    h: [
      ['메스키타 대성당', 'Mosque-Cathedral of Córdoba', 'メスキータ大聖堂', '이슬람 사원 안에 가톨릭 대성당이 들어선 세계유산으로, 10세 미만은 무료입니다.', 'A UNESCO site where a cathedral stands inside a great mosque; under-10s free.', 'イスラム寺院の中にカトリック大聖堂が建つ世界遺産で、10歳未満は無料です。'],
      ['코르도바의 안뜰', 'Patios of Córdoba', 'コルドバのパティオ', '화분으로 벽을 가득 채운 안뜰 문화로, 유네스코 무형문화유산입니다.', 'Walls of potted flowers in courtyard homes — UNESCO intangible heritage.', '鉢植えの花で壁を埋め尽くした中庭の文化で、ユネスコ無形文化遺産です。'],
      ['메디나 아사하라', 'Medina Azahara', 'メディナ・アサハラ', '코르도바 칼리프국의 궁전 도시 유적으로, 발굴된 성문·건물과 현장 박물관을 함께 둘러볼 수 있습니다.', 'The archaeological remains of the Caliphate of Córdoba’s palace city, with excavated gates, buildings and a site museum.', 'コルドバ・カリフ国の宮殿都市遺跡で、発掘された門や建物、現地博物館を見学できます。'],
    ],
    t: [
      ['시내버스(아우코르사) 1회권은 1.30유로이며, 15세 미만은 어린이 카드로 2026년 말까지 무료입니다.', 'City buses (Aucorsa) cost €1.30 a ride; under-15s ride free with the child card until the end of 2026.', '市内バス（アウコルサ）の1回券は1.30ユーロで、15歳未満は子ども用カードで2026年末まで無料です。'],
      ['공항에서 숙소까지: 코르도바공항에서 O1 순환버스를 타면 도심의 Plaza de la República Argentina까지 갈 수 있습니다. 숙소가 구시가지 안쪽이면 정류장에서 도보나 시내 교통으로 이어가세요.', 'Airport to your stay: O1 circular bus links Córdoba Airport with Plaza de la República Argentina in the city centre. If your accommodation is deeper in the old town, continue on foot or by local transport from the stop.', '空港から宿泊先へ：コルドバ空港からO1循環バスで市中心部のPlaza de la República Argentinaへ行けます。旧市街の奥に宿泊する場合は、停留所から徒歩または市内交通で移動しましょう。'],
    ],
  },
  montpellier: {
    h: [
      ['파브르 미술관', 'Musée Fabre', 'ファーブル美術館', '유럽 회화와 피에르 술라주 작품을 소장한 몽펠리에 대표 미술관입니다.', 'Montpellier’s major museum of European painting and Pierre Soulages.', 'ヨーロッパ絵画やピエール・スーラージュの作品を所蔵するモンペリエを代表する美術館です。'],
      ['토 석호와 세트', 'Thau lagoon and Sète', 'トー潟とセート', '근교 석호의 굴 양식장과 운하의 항구 마을 세트를 기차로 당일에 다녀올 수 있습니다.', 'Oyster beds on the lagoon and the canal port of Sète, a short train ride away.', '近郊の潟のカキ養殖場や運河の港町セートへ列車で日帰りできます。'],
      ['코메디 광장', 'Place de la Comédie', 'コメディ広場', '오페라 극장 앞 대리석 광장으로, 트램과 카페가 모이는 도시의 중심입니다.', 'The marble square before the opera, the city’s tram-and-café hub.', 'オペラ座前の大理石の広場で、トラムやカフェが集まる街の中心です。'],
    ],
    t: [
      ['트램·버스 1시간 30분권은 2.10유로이고, 4시간권·24시간권도 있습니다. 승차권은 앱(M’Ticket)이나 정류장 자판기에서 삽니다.', 'A 1h30 tram/bus ticket costs €2.10, with 4-hour and 24-hour tickets too; buy them in the M’Ticket app or at stop machines.', 'トラム・バスの1時間30分券は2.10ユーロで、4時間券や24時間券もあります。乗車券はアプリ（M’Ticket）や停留所の券売機で買えます。'],
      ['공항에서 숙소까지: 몽펠리에공항에서 620번 공항 셔틀로 Place de l’Europe 또는 Montpellier Sud de France역까지 이동한 뒤, 트램·시내 교통으로 숙소에 갈 수 있습니다.', 'Airport to your stay: take airport shuttle 620 from Montpellier Airport to Place de l’Europe or Montpellier Sud de France station, then continue by tram or local transport to your accommodation.', '空港から宿泊先へ：モンペリエ空港から空港シャトル620番でPlace de l’EuropeまたはMontpellier Sud de France駅へ行き、トラムや市内交通に乗り継いで宿泊先へ向かえます。'],
    ],
  },
  malmo: {
    h: [
      ['말뫼후스 성', 'Malmöhus Castle', 'マルメフス城', '16세기 성 안에 박물관·수족관·미술관이 모여 있으며, 19세 이하는 무료입니다.', 'A 16th-century castle housing museums, an aquarium and an art museum; free for 0–19s.', '16世紀の城の中に博物館や水族館、美術館が集まっており、19歳以下は無料です。'],
      ['터닝 토르소', 'Turning Torso', 'ターニング・トルソ', '베스트라 함넨 지구의 90도 비틀린 고층 건물로, 말뫼의 현대 건축을 대표합니다.', 'A high-rise building twisted 90 degrees in Västra Hamnen, an icon of Malmö’s contemporary architecture.', 'ヴェストラ・ハムネン地区にある90度ねじれた高層ビルで、マルメの現代建築を代表します。'],
      ['외레순 다리', 'Øresund Bridge', 'エーレスンド橋', '스웨덴과 덴마크를 잇는 다리로, 기차로 코펜하겐까지 약 30분입니다.', 'The Sweden–Denmark link — Copenhagen is about 30 minutes by train.', 'スウェーデンとデンマークを結ぶ橋で、列車でコペンハーゲンまで約30分です。'],
    ],
    t: [
      ['시내버스는 신용카드를 단말기에 대면(블리프) 1시간권이 바로 결제됩니다.', 'Tap a bank card on city buses to buy a one-hour ticket.', '市内バスはクレジットカードを端末にかざすと1時間券がすぐに決済されます。'],
      ['공항에서 숙소까지: 말뫼공항에서는 공항버스로 시내로, 코펜하겐공항에서는 직행 열차로 말뫼 중앙역까지 갈 수 있습니다. 어느 공항에 도착하는지와 숙소 위치에 맞춰 경로를 고르세요.', 'Airport to your stay: from Malmö Airport, take an airport coach into the city; from Copenhagen Airport, direct trains reach Malmö Central. Choose your route based on your arrival airport and accommodation location.', '空港から宿泊先へ：マルメ空港からは空港バスで市内へ、コペンハーゲン空港からは直通列車でマルメ中央駅へ行けます。到着空港と宿泊先の場所に合わせて経路を選びましょう。'],
    ],
  },
  'rio-de-janeiro': {
    h: [
      [
        '구세주 그리스도상',
        'Christ the Redeemer',
        'コルコバードのキリスト像',
        '코르코바두 산 정상의 리우 상징물입니다. 공식 열차나 파이네이라스 공식 밴으로 오를 수 있습니다.',
        'Rio’s landmark atop Corcovado; visitors can take the official train or Paineiras vans.',
        'コルコバード山頂に立つリオの象徴です。公式列車またはパイネイラスの公式バンで訪問できます。',
      ],
      [
        '슈거로프산 케이블카',
        'Sugarloaf Cable Car',
        'ポン・ヂ・アスーカルのロープウェイ',
        '우르카 언덕과 슈거로프산을 잇는 케이블카에서 보타포구만과 코파카바나 해안이 보입니다.',
        'The cable car links Urca and Sugarloaf, with views of Botafogo Bay and Copacabana.',
        'ウルカ山とポン・ヂ・アスーカルを結ぶロープウェイから、ボタフォゴ湾やコパカバーナの海岸を望めます。',
      ],
      [
        '코파카바나 해변',
        'Copacabana Beach',
        'コパカバーナ海岸',
        '물결무늬 포장 산책로와 해변 키오스크가 이어지는 리우의 대표 해안입니다.',
        'A signature Rio beach lined by its wave-pattern promenade and kiosks.',
        '波模様の遊歩道とキオスクが続く、リオを代表する海岸です。',
      ],
      [
        '파르키 라지',
        'Parque Lage',
        'パルケ・ラージェ',
        '코르코바두 산기슭의 정원과 숲, 예술학교가 있는 공원입니다. 구세주 그리스도상 트레일은 가파르고 어려워 가이드 동행이 권장됩니다.',
        'A garden, forest and art school at the foot of Corcovado. The steep, difficult trail to Christ the Redeemer is best done with an experienced guide.',
        'コルコバード山麓に庭園や森、美術学校がある公園です。キリスト像へ続く急坂の難しいトレイルは、経験のあるガイドとの同行が勧められています。',
      ],
      [
        '셀라론 계단',
        'Escadaria Selarón (Selarón Steps)',
        'セラロン階段',
        '라파와 산타테레사 사이에 놓인 모자이크 계단으로, 브라질과 세계 여러 지역의 타일로 장식되어 있습니다.',
        'A mosaic staircase between Lapa and Santa Teresa, decorated with tiles from Brazil and around the world.',
        'ラパとサンタ・テレザの間にあるモザイク階段で、ブラジルや世界各地のタイルで飾られています。',
      ],
    ],
    t: [
      [
        '해변에서 현지식 간식을 맛보고 싶다면 글로보 쿠키와 마테 음료를 함께 즐겨 보세요.',
        'For a local beach snack, try Globo biscuits with Matte Leão tea.',
        '海辺で地元の軽食を試すなら、グローボ・ビスケットとマテ茶を一緒にどうぞ。',
      ],
      [
        '구세주 그리스도상에 공식 밴으로 갈 때는 출발 지점을 먼저 고르세요. 왕복 승차는 같은 지점에서 해야 합니다.',
        'Choose your official van boarding point before visiting Christ the Redeemer; your return trip must use the same point.',
        '公式バンでキリスト像を訪れる場合は、先に乗車地点を選びましょう。往復とも同じ地点を利用する必要があります。',
      ],
      ['공항에서 숙소까지: 갈레앙공항에서는 터미널의 BRT 정류장에서 버스를 탈 수 있습니다. 남부 지역이나 중심부 숙소라면 노선에 따라 Vicente de Carvalho역 등에서 지하철로 환승하세요.', 'Airport to your stay: BRT buses depart from the terminal stops at Galeão Airport. For accommodation in the South Zone or central areas, transfer to the metro at a connecting station such as Vicente de Carvalho, depending on the route.', '空港から宿泊先へ：ガレオン空港のターミナル停留所からBRTに乗れます。南部地区や中心部の宿泊先へは、利用路線に応じてVicente de Carvalho駅などで地下鉄に乗り換えましょう。'],
    ],
  },
  oslo: {
    h: [
      ['오슬로 오페라하우스', 'Oslo Opera House', 'オスロ・オペラハウス', '오슬로피오르 옆에 있는 노르웨이 국립 오페라·발레 공연장입니다. 지붕 위로 올라가 항구와 도시 풍경을 볼 수 있습니다.', 'Norway’s national opera and ballet venue beside the Oslofjord; visitors can walk up its roof for harbour and city views.', 'オスロフィヨルド沿いにあるノルウェー国立オペラ・バレエの劇場です。屋上を歩いて港と街の景色を眺められます。'],
      ['비겔란 조각공원', 'Vigeland Sculpture Park', 'ヴィーゲラン彫刻公園', '프로그네르 공원 안에 구스타브 비겔란의 조각이 전시된 야외 공원입니다.', 'An outdoor sculpture park in Frogner Park displaying works by Gustav Vigeland.', 'フログネル公園内にある、グスタフ・ヴィーゲランの彫刻を展示する屋外公園です。'],
      ['아케르스후스 요새', 'Akershus Fortress', 'アーケシュフース城', '중세 왕실 성이자 요새로, 항구 가까이에서 오슬로의 역사를 볼 수 있습니다.', 'A medieval royal castle and fortress near the harbour, offering a view into Oslo’s history.', '港の近くにある中世の王城・要塞で、オスロの歴史を知ることができます。'],
      ['뭉크 미술관', 'MUNCH', 'ムンク美術館', '에드바르 뭉크의 작품을 중심으로 한 미술관으로, 상설·기획 전시와 항구 전망을 즐길 수 있습니다.', 'A museum centred on Edvard Munch’s work, with permanent and temporary exhibitions and views over the harbour.', 'エドヴァルド・ムンクの作品を中心とする美術館で、常設・企画展示と港の眺めを楽しめます。'],
      ['노르웨이 국립미술관', 'The National Museum', 'ノルウェー国立美術館', '노르웨이 최대 규모의 미술·건축·디자인 컬렉션을 보존·연구하고 대중에게 소개하는 국립 박물관입니다.', 'Norway’s national museum, which preserves, researches and presents the country’s largest collection of art, architecture and design.', 'ノルウェー最大の美術・建築・デザインのコレクションを保存・研究し、一般に公開する国立美術館です。'],
    ],
    t: [
      ['오슬로의 대중교통은 구역제입니다. 공항은 시내와 다른 구역이므로 공항 이동권과 시내권의 적용 구역을 각각 확인하세요.', 'Oslo public transport uses zones. The airport is outside the central zone, so check which zones your airport and city tickets cover.', 'オスロの公共交通はゾーン制です。空港は中心部とは別のゾーンにあるため、空港移動券と市内券の対象ゾーンを確認しましょう。'],
      ['비겔란 공원과 뭉크 미술관처럼 서로 다른 방향의 명소를 같은 날에 묶을 때는 대중교통 노선과 운영시간을 먼저 확인하세요.', 'When combining sights in different parts of town, such as Vigeland Park and MUNCH, check transit routes and opening hours first.', 'ヴィーゲラン公園とムンク美術館のように離れた名所を同日に回る場合は、先に交通経路と開館時間を確認しましょう。'],
    ],
  },
  'cape-town': {
    h: [
      ['테이블마운틴', 'Table Mountain', 'テーブルマウンテン', '케이블웨이나 등산로로 정상에 올라 시티볼과 해안, 로벤섬을 바라볼 수 있는 케이프타운의 상징입니다.', 'Cape Town’s landmark mountain, reached by cableway or hiking trails, with views over the City Bowl, coast and Robben Island.', 'ケーブルウェイや登山道で山頂へ行けるケープタウンの象徴です。シティボウルや海岸、ロベン島を望めます。'],
      ['로벤섬', 'Robben Island', 'ロベン島', '넬슨 만델라가 수감됐던 옛 교도소가 있는 세계유산 섬입니다. 페리는 V&A 워터프런트의 넬슨 만델라 게이트웨이에서 출발합니다.', 'A World Heritage island with the former prison where Nelson Mandela was held. Ferries depart from the Nelson Mandela Gateway at the V&A Waterfront.', 'ネルソン・マンデラが収監されていた旧刑務所がある世界遺産の島です。フェリーはV&Aウォーターフロントのネルソン・マンデラ・ゲートウェイから出ます。'],
      ['투 오션스 아쿠아리움', 'Two Oceans Aquarium', 'ツー・オーシャンズ水族館', 'V&A 워터프런트에 있는 수족관으로, 남아프리카 주변 두 바다의 해양 생물을 소개합니다.', 'An aquarium at the V&A Waterfront showcasing marine life from the waters around southern Africa.', 'V&Aウォーターフロントにある水族館で、南部アフリカ周辺の海の生き物を紹介しています。'],
      ['케이프 포인트', 'Cape Point', 'ケープ・ポイント', '테이블마운틴 국립공원 안의 반도 끝 명소로, 해안 산책로와 등대 전망대가 있습니다.', 'A peninsula landmark in Table Mountain National Park, with coastal trails and a lighthouse viewpoint.', 'テーブルマウンテン国立公園内の半島の名所で、海岸トレイルや灯台の展望台があります。'],
      ['커스텐보시 국립식물원', 'Kirstenbosch National Botanical Garden', 'カーステンボッシュ国立植物園', '테이블마운틴 동쪽 기슭의 식물원으로, 남아프리카 토착 식물과 산책로를 둘러볼 수 있습니다.', 'A garden on Table Mountain’s eastern slopes, with indigenous South African plants and walking trails.', 'テーブルマウンテン東斜面にある植物園で、南アフリカ固有の植物や散策路を楽しめます。'],
    ],
    t: [
      ['테이블마운틴 국립공원 트레일은 사람이 많은 표시된 길을 이용하고, 혼자보다 동행과 함께 걷는 편이 안전합니다. 당일 안전 공지도 확인하세요.', 'On Table Mountain National Park trails, use busy marked routes and hike with companions rather than alone. Check current safety notices on the day.', 'テーブルマウンテン国立公園では人通りのある標識付きの道を歩き、単独より同行者と行動しましょう。当日の安全情報も確認してください。'],
      ['공항에서 이동할 때는 시에서 안내하는 대중교통·공식 앱 호출 차량을 이용하고, 낯선 운전자가 먼저 제안하는 승차는 피하세요.', 'For airport trips, use the city’s listed public transport or a ride booked in a recognized app; avoid unsolicited rides from drivers approaching you.', '空港移動は市が案内する公共交通や公式アプリで呼んだ車を使い、運転手からの突然の乗車勧誘は避けましょう。'],
    ],
  },
  marrakech: {
    h: [
      ['제마 엘프나와 메디나', 'Jemaa el-Fnaa and the Medina', 'ジャマ・エル・フナ広場とメディナ', '낮에는 시장과 골목을, 저녁에는 공연과 노점이 모이는 광장을 둘러보세요. 메디나는 유네스코 세계유산으로 지정된 역사 지구입니다.', 'Explore the souks and lanes by day, then the square’s performances and food stalls in the evening. The medina is a UNESCO-listed historic district.', '日中はスークや路地を歩き、夕方からは芸能や屋台が集まる広場を楽しめます。メディナはユネスコ世界遺産の歴史地区です。'],
      ['바히아 궁전', 'Bahia Palace', 'バヒア宮殿', '정원과 안뜰, 젤리지 타일과 조각 장식이 어우러진 19세기 궁전입니다.', 'A 19th-century palace of gardens and courtyards decorated with zellij tilework and carved details.', '庭園や中庭、ゼリージュのタイルや彫刻装飾が見どころの19世紀の宮殿です。'],
      ['마조렐 정원', 'Jardin Majorelle', 'マジョレル庭園', '선인장과 열대 식물, 파란색 건축으로 알려진 도심 정원입니다. 방문 전에 공식 사이트에서 예약과 운영 정보를 확인하세요.', 'A city garden known for cacti, tropical plants and vivid blue architecture. Check the official visitor information and booking requirements before going.', 'サボテンや熱帯植物、鮮やかな青い建築で知られる市内の庭園です。公式の訪問案内で予約や運営情報を確認してから出かけましょう。'],
      ['쿠투비아 모스크와 미나레트', 'Koutoubia Mosque and Minaret', 'クトゥビーヤ・モスクとミナレット', '메디나의 대표적인 랜드마크인 모스크와 미나레트로, 도시 곳곳에서 탑을 볼 수 있습니다.', 'A landmark mosque and minaret in the medina; the tower can be seen from many parts of the city.', 'メディナを代表するモスクとミナレットで、塔は市内の各所から眺められます。'],
      ['메나라 정원', 'Menara Gardens', 'メナラ庭園', '도시 서쪽에 있는 역사적 정원으로, 올리브 나무와 큰 저수지가 아틀라스산맥을 배경으로 펼쳐집니다.', 'A historic garden west of the city, with olive groves and a large basin set against the Atlas Mountains.', '市の西にある歴史的な庭園で、オリーブ畑と大きな貯水池の向こうにアトラス山脈を望めます。'],
    ],
    t: [
      ['메디나에서 공식 관광 가이드를 이용한다면 지방 당국의 허가증을 확인하세요. 길 안내를 자청하는 낯선 사람을 따라가지 마세요.', 'If using a guide in the medina, check that they hold local-authority authorization. Do not follow strangers who offer unsolicited directions.', 'メディナでガイドを利用する場合は、地方当局の許可証を確認しましょう。道案内を申し出る見知らぬ人にはついて行かないでください。'],
      ['시장에서 물건을 살 때는 품목과 금액을 거래 전에 확인하고, ATM을 이용하거나 길을 물을 때 주변을 살피세요.', 'Confirm the item and agreed price before buying in the souks, and stay aware of your surroundings when using ATMs or asking for directions.', 'スークで買い物をする際は、購入前に品物と金額を確認しましょう。ATM利用時や道を尋ねるときも周囲に注意してください。'],
    ],
  },
  tsushima: {
    h: [
      ['대마도박물관', 'Tsushima Museum', '対馬博物館', '규슈와 한반도, 아시아 여러 지역과 대마도가 이어 온 교류의 역사를 전시 자료로 살펴볼 수 있습니다.', 'Exhibits trace Tsushima’s historic exchanges with Kyushu, the Korean Peninsula and other parts of Asia.', '九州や朝鮮半島、アジア各地と対馬が重ねてきた交流の歴史を展示資料で紹介しています。'],
      ['만송원', 'Banshoin Temple', '万松院', '쓰시마번주 소 씨의 보리사입니다. 132단의 돌계단과 오래된 삼나무, 소 씨 묘역이 인상적입니다.', 'The Sō clan’s family temple, known for its 132 stone steps, old cedars and family mausoleum.', '対馬藩主・宗家の菩提寺です。132段の石段、古い杉並木、宗家の墓所が見どころです。'],
      ['조선통신사역사관', 'Korean Envoys History Museum', '対馬朝鮮通信使歴史館', '에도시대 조선통신사와 한일 양국의 외교 교류를 소개합니다. 관련 기록은 유네스코 세계의 기억에 등재됐습니다.', 'Explores the Joseon diplomatic missions of the Edo period and Japan–Korea exchanges; related records are on UNESCO’s Memory of the World Register.', '江戸時代の朝鮮通信使と日韓の外交交流を紹介します。関連資料はユネスコ「世界の記憶」に登録されています。'],
      ['가네다성 유적', 'Kaneda Castle Ruins', '金田城跡', '7세기에 쌓은 고대 산성 유적으로, 대마도의 산악 지형과 옛 성벽을 함께 볼 수 있습니다.', 'An ancient mountain fortress built in the seventh century, with stone walls set in Tsushima’s rugged landscape.', '7世紀に築かれた古代山城の遺跡で、対馬の険しい地形と石垣を見られます。'],
      ['아소만', 'Asō Bay', '浅茅湾', '섬 중앙부의 리아스 해안으로, 여러 섬과 만이 이루는 대마도의 해양 풍경을 감상할 수 있습니다.', 'A ria coast in the island’s centre, where inlets and small islands form Tsushima’s distinctive seascape.', '島の中央部に広がるリアス海岸で、入り江や島々がつくる対馬らしい海の景色を楽しめます。'],
    ],
    t: [
      ['대마도는 남북으로 길게 뻗은 섬이며 이즈하라와 히타카쓰 사이 이동에 시간이 걸립니다. 하루에 남부와 북부를 모두 넣기보다 지역별로 동선을 나누세요.', 'Tsushima stretches a long way from north to south, and travel between Izuhara and Hitakatsu takes time. Plan by area instead of trying to cover both ends in one day.', '対馬は南北に長く、厳原と比田勝の間の移動には時間がかかります。1日に南北両方を詰め込まず、エリアごとに動線を組みましょう。'],
      ['공항에서 이즈하라·히타카쓰 방면으로 가는 정기 버스의 시간과 승강장을 항공편 도착 전에 확인하세요. 섬 안 이동은 버스 노선과 운행 시각을 미리 살펴보면 편합니다.', 'Before your flight arrives, check the airport bus timetable and stop for Izuhara or Hitakatsu. Look up bus routes and departure times in advance for trips around the island.', '到着前に、空港から厳原・比田勝方面へ向かう路線バスの時刻と乗り場を確認しましょう。島内移動ではバス路線と運行時刻を事前に調べると安心です。'],
      ['대마도박물관은 목요일에 휴관합니다. 방문일의 운영 시간과 임시 휴관 공지를 공식 페이지에서 확인하세요.', 'Tsushima Museum closes on Thursdays. Check its official page for opening hours and any temporary closure notices for your visit date.', '対馬博物館は木曜日が休館です。訪問日の開館時間や臨時休館のお知らせを公式ページで確認してください。'],
    ],
  },
};
