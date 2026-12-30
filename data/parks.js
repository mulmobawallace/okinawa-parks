/*
 * 沖縄県の公園データ
 *
 * size（規模）の目安:
 *   "L" 大 … 広域公園・総合公園クラス（おおむね10ha以上）
 *   "M" 中 … 地区公園・近隣公園クラス（おおむね2〜10ha）
 *   "S" 小 … 街区公園・ポケットパーククラス（おおむね2ha未満）
 *
 * area（地域）: "北部" | "中部" | "南部" | "宮古" | "八重山"
 *
 * 必須の項目: name, city, area, size, tags（配列）, description
 *
 * 任意の項目（公式情報で確認できたときだけ入れる）:
 *   notice      … 工事・閉鎖・料金や時間の変更・リニューアルなど、いま知っておくべきお知らせ。
 *                  例: "2027年3月まで大型遊具が改修工事のため利用できません"。期限が過ぎたら消す。
 *   address     … 所在地（例: "宜野湾市宜野湾1-14-24"）。一覧と地図のポップアップに表示される。
 *   officialUrl … 公園の公式ページ（自治体・指定管理者・国営公園の公式サイト）。https:// で始めること。
 *   checkedAt   … 公式情報で最後に確認した日 "YYYY-MM-DD"（画面には出ない）。
 *   lat, lng    … 地図のピンの位置（緯度・経度、小数5桁ほど）。公園の中心か正面入口あたり。
 *                  正確にわからないときは書かない（その公園は地図に出ず、一覧にだけ出る）。
 *
 * 公園を追加するときは、下の配列に同じ形のオブジェクトを1つ足すだけでOKです。
 * ※規模区分・特徴は目安です。公開前に各公園の公式情報で確認してください。
 */
window.PARKS = [
  // ───────── 大 ─────────
  {
    name: "海洋博公園（国営沖縄記念公園）",
    city: "本部町", area: "北部", size: "L",
    lat: 26.68970, lng: 127.87668,
    tags: ["水族館", "ビーチ", "植物園", "子ども向け"],
    description: "沖縄美ら海水族館を中心に、熱帯ドリームセンターやエメラルドビーチがある国営公園",
    notice: "2026年7月1日から試行として、毎週水曜日（休日の場合は直後の平日）が部分開園日となり、開園時間も変更されています。2026年12月〜2028年春は、飲食施設の建設工事のため工事区域に立ち入れません。",
    officialUrl: "https://oki-park.jp/kaiyohaku/",
    checkedAt: "2026-12-23"
  },
  {
    name: "首里城公園（国営沖縄記念公園）",
    city: "那覇市", area: "南部", size: "L",
    lat: 26.21755, lng: 127.71705,
    tags: ["史跡", "世界遺産"],
    description: "琉球王国の王城・首里城を中心とした公園。周辺に守礼門や園比屋武御嶽石門などの史跡が点在",
    notice: "2026年11月23日から正殿内部を一般公開しています（有料区域は大人1,000円、正殿内の観覧は日時指定の予約が必要）。2027年1月4日〜3月5日（予定）は、舗装工事のため北城郭から継世門へ向かう園路が通行止めになります。",
    officialUrl: "https://oki-park.jp/shurijo/",
    checkedAt: "2026-12-23"
  },
  {
    name: "沖縄県総合運動公園",
    city: "沖縄市", area: "中部", size: "L",
    lat: 26.30802, lng: 127.82385,
    tags: ["スポーツ", "ビーチ", "キャンプ", "遊具"],
    description: "陸上競技場や体育館、オートキャンプ場、海辺のエリアまでそろう県営の大規模公園",
    officialUrl: "https://okinawa-kenso.com/",
    checkedAt: "2026-12-23"
  },
  {
    name: "平和祈念公園",
    city: "糸満市", area: "南部", size: "L",
    lat: 26.09560, lng: 127.72373,
    tags: ["慰霊", "資料館", "遊具"],
    description: "沖縄戦終焉の地・摩文仁の丘に広がる県営公園。平和の礎や沖縄県平和祈念資料館がある",
    notice: "2026年10月から、倒木による事故防止のため、摩文仁の丘の黎明の塔から健児の塔へ下る通路が進入禁止になっています（再開時期は未定）。",
    officialUrl: "https://heiwa-irei-okinawa.jp/",
    checkedAt: "2026-12-23"
  },
  {
    name: "中城公園",
    city: "中城村・北中城村", area: "中部", size: "L",
    lat: 26.28229, lng: 127.79642,
    tags: ["史跡", "遊具", "展望"],
    description: "世界遺産・中城城跡に隣接する県営公園。高台から太平洋と東シナ海の両方を望める",
    officialUrl: "https://www.nakagusukupark-osi.jp/",
    notice: "南遊具広場の「大雲トランポリン」にある滑り台が、劣化のため使用禁止になっています（2026年12月23日確認、再開時期は未定）。",
    checkedAt: "2026-12-23"
  },
  {
    name: "奥武山公園",
    city: "那覇市", area: "南部", size: "L",
    lat: 26.20296, lng: 127.67518,
    tags: ["スポーツ", "遊具"],
    description: "那覇市中心部近くの県営運動公園。野球場や武道館、プールなどのスポーツ施設が集まる",
    officialUrl: "https://www.ounoyama.jp/",
    checkedAt: "2026-12-23"
  },
  {
    name: "浦添大公園",
    city: "浦添市", area: "中部", size: "L",
    lat: 26.25239, lng: 127.72889,
    tags: ["史跡", "遊具", "ローラー滑り台"],
    description: "浦添グスク跡や浦添ようどれを含む県営公園。長いローラー滑り台が子どもに人気",
    officialUrl: "https://www.urasoedaipark-osi.jp/",
    checkedAt: "2026-12-23"
  },
  {
    name: "沖縄こどもの国",
    city: "沖縄市", area: "中部", size: "L",
    lat: 26.32769, lng: 127.80382,
    tags: ["動物園", "子ども向け"],
    description: "動物園と子ども向けの体験施設がひとつになった公園。家族連れの定番スポット",
    notice: "年末イベントのため、2026年12月19日〜31日は開園時間と料金が変わります（19〜30日は13時開園・大人2,800円）。正面ゲートのエスカレーターは更新工事のため2027年度中まで利用できない予定です。",
    officialUrl: "https://www.okzm.jp/",
    checkedAt: "2026-12-23"
  },
  {
    name: "豊崎海浜公園（豊崎美らSUNビーチ）",
    city: "豊見城市", area: "南部", size: "L",
    address: "豊見城市字豊崎5-1",
    lat: 26.15697, lng: 127.64780,
    tags: ["ビーチ", "BBQ"],
    description: "那覇空港から近い人工ビーチを中心とした海浜公園。BBQや海水浴が楽しめる",
    notice: "BBQエリアは、2026年12月28日〜2027年1月8日は年末年始のため休業です（公園内は年中無休）。",
    officialUrl: "https://www.city.tomigusuku.lg.jp/soshiki/5/1023/gyomuannai/4/431.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "豊見城総合公園",
    city: "豊見城市", area: "南部", size: "L",
    address: "豊見城市字平良468-3",
    lat: 26.17385, lng: 127.69156,
    tags: ["スポーツ", "遊具"],
    description: "陸上競技場や大型遊具のある市の総合公園",
    officialUrl: "https://www.city.tomigusuku.lg.jp/soshiki/5/1023/gyomuannai/4/402.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "21世紀の森公園",
    city: "名護市", area: "北部", size: "L",
    address: "名護市宮里2丁目1番",
    lat: 26.59154, lng: 127.97097,
    tags: ["スポーツ", "ビーチ"],
    description: "名護湾に面した運動公園。プロ野球キャンプ地として知られる球場がある",
    notice: "園内の複合施設「あけみおてらす」が、2026年4月の海側エリアに続いて12月15日に「森の棟」も開業し、全エリアがオープンしました。",
    officialUrl: "https://www.city.nago.okinawa.jp/articles/2023090500050/",
    checkedAt: "2026-12-30"
  },
  {
    name: "バンナ公園",
    city: "石垣市", area: "八重山", size: "L",
    address: "石垣市登野城",
    lat: 24.37847, lng: 124.16629,
    tags: ["展望", "自然", "遊具"],
    description: "バンナ岳一帯に広がる県営の森林公園。展望台から石垣の街と海を一望できる",
    officialUrl: "https://www.pref.okinawa.jp/machizukuri/park/1012790/1012791.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "末吉公園",
    city: "那覇市", area: "南部", size: "L",
    address: "那覇市首里末吉町1-3-1",
    lat: 26.22930, lng: 127.71512,
    tags: ["自然", "散策"],
    description: "那覇市内とは思えないほど緑が深い公園。遊歩道や沢沿いの散策が楽しめる",
    notice: "園内の駐車場2か所は有料です（最初の60分無料、以降60分100円、24時間最大600円。2026年9月時点）。",
    officialUrl: "https://www.city.naha.okinawa.jp/shisetsu/sports/1007498/1004874.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "北谷公園",
    city: "北谷町", area: "中部", size: "L",
    address: "北谷町字美浜2番地",
    lat: 26.31146, lng: 127.75758,
    tags: ["スポーツ", "ビーチ"],
    description: "美浜アメリカンビレッジ近くの運動公園。サンセットビーチにも近い",
    notice: "陸上競技場などの有料施設は、2026年12月28日〜2027年1月4日は年末年始のため休場です。",
    officialUrl: "https://www.chatan.jp/shisetsu/koen_yoka/chatankoen.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "名護中央公園",
    city: "名護市", area: "北部", size: "L",
    address: "名護市名護",
    lat: 26.58949, lng: 127.99658,
    tags: ["桜", "史跡", "展望"],
    description: "名護城跡がある高台の公園。1月下旬ごろの名護さくら祭りで知られる",
    officialUrl: "https://www.pref.okinawa.jp/machizukuri/park/1012804.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "黄金森公園",
    city: "南風原町", area: "南部", size: "L",
    lat: 26.18807, lng: 127.73235,
    tags: ["スポーツ", "遊具", "史跡"],
    description: "陸上競技場や遊具のある町の公園。敷地内に沖縄陸軍病院南風原壕群がある",
    checkedAt: "2026-12-14"
  },
  {
    name: "カママ嶺公園",
    city: "宮古島市", area: "宮古", size: "L",
    lat: 24.79741, lng: 125.27686,
    tags: ["展望", "遊具"],
    description: "宮古島・平良の市街地を見渡せる高台の公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "宜野湾海浜公園",
    city: "宜野湾市", area: "中部", size: "L",
    address: "宜野湾市真志喜4-2-1",
    lat: 26.28087, lng: 127.73555,
    tags: ["ビーチ", "BBQ", "スポーツ"],
    description: "トロピカルビーチと野球場・体育館などがある海辺の公園",
    notice: "屋外劇場の建て替えが2026年7月31日に完了し、収容約8千人の「AECオープンエアーシアターぎのわん」になりました。",
    officialUrl: "https://www.city.ginowan.lg.jp/sightseeing/tourist_attractions/7031.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "漫湖公園",
    city: "那覇市", area: "南部", size: "L",
    address: "那覇市古波蔵3-23-1",
    lat: 26.19802, lng: 127.68557,
    tags: ["散策", "スポーツ", "自然"],
    description: "干潟・漫湖のほとりにある公園。ジョギングや散歩をする人が多い",
    officialUrl: "https://www.city.naha.okinawa.jp/shisetsu/sports/1007498/1002593.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "新都心公園",
    city: "那覇市", area: "南部", size: "L",
    address: "那覇市おもろまち3-2",
    lat: 26.22898, lng: 127.69607,
    tags: ["広場", "遊具"],
    description: "那覇新都心の中心にある広々とした芝生の公園。イベント会場としても使われる",
    notice: "2026年4月、園内にカフェ（コナズ珈琲）と屋根付きの「大屋根ひろば」がオープンしました。",
    officialUrl: "https://www.city.naha.okinawa.jp/shisetsu/sports/1007498/1002596.html",
    checkedAt: "2026-12-30"
  },

  // ───────── 中 ─────────
  {
    name: "安良波公園",
    city: "北谷町", area: "中部", size: "M",
    address: "北谷町北谷2-21",
    lat: 26.30559, lng: 127.75838,
    tags: ["ビーチ", "BBQ"],
    description: "アラハビーチに隣接した海辺の公園。夕日の名所",
    officialUrl: "https://ccdc.jp/facility/free-park-facilities/neighbors-parks/araha-park/",
    checkedAt: "2026-12-30"
  },
  {
    name: "与儀公園",
    city: "那覇市", area: "南部", size: "M",
    lat: 26.20956, lng: 127.69297,
    tags: ["桜", "遊具"],
    description: "那覇市民になじみ深い公園。冬にはカンヒザクラが咲き、展示されたSL（蒸気機関車）も見どころ",
    notice: "2026年12月現在、再整備の第1工区の工事が始まっており、園路の一部が通行止めになっています（第1工区は2027年度までの予定。公園は利用できます）。",
    officialUrl: "https://www.city.naha.okinawa.jp/kurasitetuduki/matidukuri/1002572/1008460.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "残波岬公園",
    city: "読谷村", area: "中部", size: "M",
    lat: 26.43897, lng: 127.71924,
    tags: ["景勝地", "展望", "遊具"],
    description: "断崖絶壁と白い灯台で有名な残波岬にある公園",
    checkedAt: "2026-12-07"
  },
  {
    name: "吉の浦公園",
    city: "中城村", area: "中部", size: "M",
    lat: 26.25781, lng: 127.79357,
    tags: ["スポーツ", "遊具"],
    description: "運動施設と遊具がある村の公園",
    checkedAt: "2026-12-07"
  },
  {
    name: "西崎運動公園",
    city: "糸満市", area: "南部", size: "M",
    lat: 26.14631, lng: 127.66268,
    tags: ["スポーツ"],
    description: "陸上競技場や野球場がある糸満市の運動公園",
    checkedAt: "2026-12-07"
  },
  {
    name: "八重瀬公園",
    city: "八重瀬町", area: "南部", size: "M",
    lat: 26.13165, lng: 127.72067,
    tags: ["桜", "展望"],
    description: "八重瀬岳の中腹にある公園。冬はカンヒザクラの名所",
    checkedAt: "2026-12-14"
  },
  {
    name: "東村ふれあいヒルギ公園",
    city: "東村", area: "北部", size: "M",
    lat: 26.60431, lng: 128.14501,
    tags: ["マングローブ", "自然", "カヌー"],
    description: "慶佐次川のマングローブ林に面した公園。カヌー体験の拠点",
    officialUrl: "https://www.vill.higashi.okinawa.jp/soshikikarasagasu/kikakukankoka/omiyagetokusanhin/1083.html",
    checkedAt: "2026-12-14"
  },
  {
    name: "八重島公園",
    city: "沖縄市", area: "中部", size: "M",
    lat: 26.34468, lng: 127.80096,
    tags: ["遊具", "展望"],
    description: "高台にある市の公園。大型の遊具があり家族連れに人気",
    officialUrl: "https://www.city.okinawa.okinawa.jp/about/131/3666",
    checkedAt: "2026-12-14"
  },
  {
    name: "海軍壕公園",
    city: "豊見城市", area: "南部", size: "M",
    address: "豊見城市字豊見城236番地",
    lat: 26.18606, lng: 127.67631,
    tags: ["史跡", "遊具", "展望"],
    description: "豊見城の丘にある県営の戦跡公園。旧海軍司令部壕（有料）があり、遊具広場や多目的広場もある",
    notice: "2027年1月1日から、旧海軍司令部壕の参観料が大人800円・小人400円に改定されます（2026年12月31日までは大人600円・小人300円）。",
    officialUrl: "https://kaigungou.ocvb.or.jp/park/",
    checkedAt: "2026-12-30"
  },
  {
    name: "桃原公園",
    city: "北谷町", area: "中部", size: "M",
    address: "北谷町字吉原554番地1",
    lat: 26.32236, lng: 127.77730,
    tags: ["遊具", "展望"],
    description: "起伏のある地形を生かした公園。ローラーすべり台やアスレチック遊具があり、展望台から四方の景色を見渡せる",
    officialUrl: "https://www.chatan.jp/shisetsu/koen_yoka/tobarukoen.html",
    checkedAt: "2026-12-30"
  },
  {
    name: "桑江公園",
    city: "北谷町", area: "中部", size: "M",
    address: "北谷町字桑江440番地",
    lat: 26.32328, lng: 127.76890,
    tags: ["遊具", "展望", "水辺"],
    description: "亜熱帯の植物が多く植えられた静かな公園。流水池や展望台、すべり台、砂場がある",
    officialUrl: "https://www.chatan.jp/shisetsu/koen_yoka/kuwaekoen.html",
    checkedAt: "2026-12-30"
  },

  // ───────── 小 ─────────
  {
    name: "波上宮・波の上ビーチ周辺（若狭海浜公園）",
    city: "那覇市", area: "南部", size: "S",
    lat: 26.22129, lng: 127.67215,
    tags: ["ビーチ", "神社"],
    description: "那覇市唯一の遊泳ビーチ「波の上ビーチ」に隣接する公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "福州園",
    city: "那覇市", area: "南部", size: "S",
    lat: 26.21771, lng: 127.67603,
    tags: ["庭園", "有料"],
    description: "中国・福州様式の庭園。池や楼閣があり、夜のライトアップも行われる",
    checkedAt: "2026-12-14"
  },
  {
    name: "希望ヶ丘公園",
    city: "那覇市", area: "南部", size: "S",
    lat: 26.21525, lng: 127.68952,
    tags: ["散策", "街なか"],
    description: "国際通りのすぐそばにある小高い丘の公園。散策の休憩にちょうどいい",
    checkedAt: "2026-12-14"
  },
  {
    name: "松山公園",
    city: "那覇市", area: "南部", size: "S",
    lat: 26.21854, lng: 127.67742,
    tags: ["街なか", "遊具"],
    description: "那覇市松山にある街なかの公園",
    officialUrl: "https://www.city.naha.okinawa.jp/shisetsu/sports/1007498/1002599.html",
    checkedAt: "2026-12-14"
  },
  {
    name: "嘉数高台公園",
    city: "宜野湾市", area: "中部", size: "S",
    lat: 26.25868, lng: 127.73648,
    tags: ["展望", "史跡", "慰霊"],
    description: "沖縄戦の激戦地となった高台の公園。展望台から普天間飛行場を見渡せる",
    officialUrl: "https://www.city.ginowan.lg.jp/sightseeing/tourist_attractions/7130.html",
    checkedAt: "2026-12-14"
  },
  {
    name: "知念岬公園",
    city: "南城市", area: "南部", size: "S",
    lat: 26.16666, lng: 127.82992,
    tags: ["展望", "景勝地"],
    description: "斎場御嶽の近くにある岬の公園。久高島を望む絶景スポット",
    checkedAt: "2026-12-14"
  },

  // ───────── 宜野湾市・中城村の児童公園（名称は市村の公開情報ベース。宜野湾市分の住所は市の都市公園一覧より） ─────────
  {
    name: "あらしろ児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市新城2-5-1",
    lat: 26.28559, lng: 127.77196,
    tags: ["児童公園"],
    description: "宜野湾市新城（あらしろ）にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ながつき児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市新城1-1-16",
    lat: 26.28693, lng: 127.77480,
    tags: ["児童公園"],
    description: "宜野湾市新城にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "伊佐児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市伊佐3-12-2",
    lat: 26.29385, lng: 127.75611,
    tags: ["児童公園"],
    description: "宜野湾市伊佐にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "きさらぎ児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市野嵩1-43",
    lat: 26.28444, lng: 127.78178,
    tags: ["児童公園"],
    description: "宜野湾市野嵩にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "まつのおか公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市野嵩1-6-1",
    lat: 26.27935, lng: 127.78146,
    tags: ["公園"],
    description: "宜野湾市野嵩にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ゆうひ児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市宇地泊598",
    lat: 26.27071, lng: 127.72643,
    tags: ["児童公園"],
    description: "宜野湾市宇地泊にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "がねこ児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市我如古4-15-40",
    lat: 26.25419, lng: 127.75089,
    tags: ["児童公園"],
    description: "宜野湾市我如古にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "まえはら児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真栄原1-15-18",
    lat: 26.25734, lng: 127.74642,
    tags: ["児童公園"],
    description: "宜野湾市真栄原にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ひがし児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市野嵩4-23-17",
    lat: 26.29045, lng: 127.78393,
    tags: ["児童公園"],
    description: "宜野湾市野嵩にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ゆうな児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真志喜3-23-1",
    lat: 26.27617, lng: 127.73357,
    tags: ["児童公園"],
    description: "宜野湾市真志喜にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "北上原児童公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字北上原300番地4",
    lat: 26.26929, lng: 127.77674,
    tags: ["児童公園", "遊具", "トイレ"],
    description: "中城村北上原にある児童公園。滑り台などの遊具とトイレがある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/151",
    checkedAt: "2026-12-23"
  },
  {
    name: "泊児童公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字泊388番地",
    tags: ["児童公園", "遊具"],
    description: "中城村泊にある児童公園。遊具・ベンチ・水飲み場があり、公民館が隣接",
    notice: "2025年11〜12月の村の点検で複合遊具が危険と判定され、使用禁止の措置がとられています（再開時期は未確認）。",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/150",
    checkedAt: "2026-12-23"
  },
  {
    name: "添石児童公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字添石122番地",
    tags: ["児童公園", "遊具", "砂場"],
    description: "中城村添石にある児童公園。遊具や砂場、ベンチがある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/153",
    checkedAt: "2026-12-23"
  },
  {
    name: "津覇児童公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字津覇517番地",
    lat: 26.24691, lng: 127.78412,
    tags: ["児童公園", "遊具"],
    description: "中城村津覇にある児童公園。遊具とテーブル、椅子がある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/155",
    checkedAt: "2026-12-23"
  },
  {
    name: "北浜児童公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字北浜98番地1",
    lat: 26.24005, lng: 127.78838,
    tags: ["児童公園", "遊具", "砂場"],
    description: "中城村北浜にある児童公園。遊具や砂場、ベンチがある",
    notice: "2025年11〜12月の村の点検で複合遊具が危険と判定され、使用禁止の措置がとられています（再開時期は未確認）。",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/154",
    checkedAt: "2026-12-23"
  },
  {
    name: "さくら公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字登又89番地",
    tags: ["公園", "遊具", "砂場"],
    description: "中城村登又にある公園。ブランコなどの遊具や砂場、水飲み場がある",
    notice: "2025年11〜12月の村の点検で複合遊具が危険と判定され、使用禁止の措置がとられています（再開時期は未確認）。",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/157",
    checkedAt: "2026-12-23"
  },
  {
    name: "児童公園1号",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字久場25番地",
    lat: 26.28143, lng: 127.81393,
    tags: ["児童公園", "遊具"],
    description: "中城村久場にある児童公園。遊具とベンチ、テーブルがある",
    notice: "2025年11〜12月の村の点検で複合遊具とシーソーが危険と判定され、使用禁止の措置がとられています（再開時期は未確認）。",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/159",
    checkedAt: "2026-12-23"
  },
  {
    name: "児童公園2号",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字久場7-13",
    tags: ["児童公園", "遊具"],
    description: "中城村久場にある児童公園。遊具とベンチがある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/158",
    checkedAt: "2026-12-23"
  },
  {
    name: "和宇慶児童公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字和宇慶781番地59",
    tags: ["児童公園", "遊具", "広場"],
    description: "中城村和宇慶にある児童公園。遊具と広場があり、公民館が隣接",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/148",
    checkedAt: "2026-12-23"
  },
  {
    name: "石橋原公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原67番地",
    lat: 26.25387, lng: 127.77049,
    tags: ["公園", "遊具"],
    description: "中城村南上原にある公園。遊具とベンチ、水飲み場がある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/145",
    checkedAt: "2026-12-23"
  },
  {
    name: "ゆらてぃく公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原754番地6",
    lat: 26.25142, lng: 127.77333,
    tags: ["公園"],
    description: "中城村南上原にある公園。ベンチと水飲み場があり、公民館が隣接",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/147",
    checkedAt: "2026-12-23"
  },
  {
    name: "ちゅらばる公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原193番地",
    lat: 26.25487, lng: 127.77601,
    tags: ["公園", "遊具"],
    description: "中城村南上原にある公園。遊具とベンチ、水飲み場がある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/146",
    checkedAt: "2026-12-23"
  },
  {
    name: "竹口原公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原465番地",
    lat: 26.24999, lng: 127.77080,
    tags: ["公園", "遊具", "広場"],
    description: "中城村南上原にある公園。遊具と広場、休憩スペースがある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/144",
    checkedAt: "2026-12-23"
  },
  {
    name: "山内原公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原336-1",
    lat: 26.25726, lng: 127.76956,
    tags: ["公園", "遊具"],
    description: "中城村南上原にある公園。遊具と水飲み場がある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/143",
    checkedAt: "2026-12-23"
  },
  {
    name: "南上原糸蒲公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原854番地1",
    lat: 26.24655, lng: 127.77314,
    tags: ["公園", "遊具", "トイレ", "駐車場"],
    description: "中城村南上原にある公園。遊具とトイレ、駐車場、休憩スペースがある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/142",
    checkedAt: "2026-12-23"
  },
  {
    name: "伊舎堂のかりゆし公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字伊舎堂284番地66",
    tags: ["公園", "遊具"],
    description: "中城村伊舎堂にある公園",
    notice: "2025年11〜12月の村の点検でコーヒーカップ型の遊具が危険と判定され、使用禁止の措置がとられています（再開時期は未確認）。",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/141",
    checkedAt: "2026-12-23"
  },

  // ───────── 宜野湾市の都市公園一覧（市の公式ページ掲載分。規模・面積は未確認のため小としています） ─────────
  {
    name: "いこいの市民パーク",
    city: "宜野湾市", area: "中部", size: "M",
    address: "宜野湾市宜野湾1-14-24",
    lat: 26.26720, lng: 127.76311,
    tags: ["スポーツ", "遊具", "スケートボード"],
    description: "テニスコートやスケートボード場、コンビネーション遊具がある市民の公園",
    officialUrl: "https://www.city.ginowan.lg.jp/soshiki/kensetsu/4/kouen/1_1/1/1223.html",
    checkedAt: "2026-12-23"
  },
  {
    name: "ながた児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市長田3-27",
    lat: 26.26106, lng: 127.76646,
    tags: ["児童公園"],
    description: "宜野湾市長田にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ガジュマル公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市宇地泊471",
    lat: 26.26927, lng: 127.72858,
    tags: ["公園"],
    description: "宜野湾市宇地泊にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "伊佐第二公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市伊佐2-21-2",
    lat: 26.28673, lng: 127.75344,
    tags: ["公園"],
    description: "宜野湾市伊佐にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "あすなろ児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市野嵩1-12-1",
    lat: 26.27989, lng: 127.77926,
    tags: ["児童公園"],
    description: "宜野湾市野嵩にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "森川公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真志喜1-24-1",
    lat: 26.27091, lng: 127.74163,
    tags: ["史跡", "伝説"],
    description: "羽衣伝説の舞台とされる泉「森の川（ムリヌカー）」（県指定名勝）がある公園。隣に宜野湾市立博物館がある",
    officialUrl: "https://www.city.ginowan.lg.jp/sightseeing/tourist_attractions/7035.html",
    checkedAt: "2026-12-14"
  },
  {
    name: "いすのき児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真志喜2-4-1",
    lat: 26.27258, lng: 127.73871,
    tags: ["児童公園"],
    description: "宜野湾市真志喜にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "シーサー児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市大山6-44-8",
    lat: 26.27908, lng: 127.73841,
    tags: ["児童公園"],
    description: "宜野湾市大山にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ましき児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真志喜3-12-1",
    lat: 26.27378, lng: 127.73582,
    tags: ["児童公園"],
    description: "宜野湾市真志喜にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "わかたけ児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真志喜2-10-1",
    lat: 26.27475, lng: 127.73831,
    tags: ["児童公園"],
    description: "宜野湾市真志喜にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "あだん児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市大山6-26-1",
    lat: 26.27724, lng: 127.73862,
    tags: ["児童公園"],
    description: "宜野湾市大山にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "うえはら児童公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市上原1-22-8",
    lat: 26.27726, lng: 127.77461,
    tags: ["児童公園"],
    description: "宜野湾市上原にある児童公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "佐真下公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真栄原3-38",
    lat: 26.26402, lng: 127.74787,
    tags: ["公園"],
    description: "宜野湾市真栄原にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "あかみち公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市赤道1-5-14",
    lat: 26.27179, lng: 127.77012,
    tags: ["公園"],
    description: "宜野湾市赤道にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ふてんま公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市普天間1-22-22",
    lat: 26.29276, lng: 127.77947,
    tags: ["公園"],
    description: "宜野湾市普天間にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "まつぼっくり公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市愛知2-5",
    lat: 26.26852, lng: 127.76961,
    tags: ["公園"],
    description: "宜野湾市愛知にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "のだけ公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市野嵩3-15-45",
    lat: 26.28812, lng: 127.78335,
    tags: ["公園"],
    description: "宜野湾市野嵩にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "おおぶき公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真栄原3-24-8",
    lat: 26.26350, lng: 127.74527,
    tags: ["公園"],
    description: "宜野湾市真栄原にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ぐんばる公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真栄原3-11-1",
    lat: 26.26344, lng: 127.74339,
    tags: ["公園"],
    description: "宜野湾市真栄原にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ちゅんなー公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市喜友名1-29-1",
    lat: 26.28689, lng: 127.76409,
    tags: ["公園"],
    description: "宜野湾市喜友名にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "しまし公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市志真志3-16-3",
    lat: 26.25611, lng: 127.76111,
    tags: ["公園"],
    description: "宜野湾市志真志にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "比屋良川公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市嘉数4-824-1",
    lat: 26.25906, lng: 127.73873,
    tags: ["公園"],
    description: "宜野湾市嘉数にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "かたばる公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市宇地泊潟原751-11",
    lat: 26.27408, lng: 127.73086,
    tags: ["公園"],
    description: "宜野湾市宇地泊にある公園",
    checkedAt: "2026-12-23"
  },
  {
    name: "青空公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市嘉数4-617-2",
    tags: ["公園"],
    description: "宜野湾市嘉数にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "上大謝名さくら公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市大謝名2-26",
    lat: 26.26425, lng: 127.74143,
    tags: ["桜", "公園"],
    description: "宜野湾市大謝名にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "ひゃーらばる公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市我如古387",
    lat: 26.26023, lng: 127.74783,
    tags: ["公園"],
    description: "宜野湾市我如古にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "しちゃばる公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市宇地泊1-13-7",
    lat: 26.27137, lng: 127.73401,
    tags: ["公園"],
    description: "宜野湾市宇地泊にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "てぃーちがー公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市真志喜5-4-1",
    lat: 26.27032, lng: 127.73637,
    tags: ["公園"],
    description: "宜野湾市真志喜にある公園",
    checkedAt: "2026-12-14"
  },
  {
    name: "志真志住宅公園",
    city: "宜野湾市", area: "中部", size: "S",
    address: "宜野湾市志真志1丁目2-10",
    lat: 26.25848, lng: 127.76448,
    tags: ["遊具", "砂場"],
    description: "宜野湾市志真志にある公園。シーソーと砂場がある"
  },
  {
    name: "赤森原公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原994番地1",
    lat: 26.24575, lng: 127.76797,
    tags: ["公園", "遊具", "健康器具"],
    description: "中城村南上原にある公園。複合遊具と健康器具、あずまや、ベンチがある",
    checkedAt: "2026-12-23"
  },
  {
    name: "南坂田原公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字南上原1133番地1",
    tags: ["公園", "健康器具"],
    description: "中城村南上原にある公園。健康器具とあずまや、ベンチがある",
    checkedAt: "2026-12-23"
  },
  {
    name: "新垣農村公園",
    city: "中城村", area: "中部", size: "S",
    address: "中城村字新垣146番地",
    tags: ["公園", "遊具", "トイレ"],
    description: "中城村新垣にある公園。遊具とトイレ、ベンチがある",
    officialUrl: "https://www.sukusuku-nakagusuku.jp/nurseries/view/135",
    checkedAt: "2026-12-23"
  }
];
