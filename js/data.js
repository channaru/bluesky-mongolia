
window.BST_REGIONS = [
  { id: "near", ja: "ウランバートル近郊", en: "Near Ulaanbaatar" },
  { id: "central", ja: "中央モンゴル", en: "Central Mongolia" },
  { id: "gobi", ja: "ゴビ砂漠", en: "The Gobi" },
  { id: "north", ja: "北部", en: "Northern Mongolia" },
  { id: "free", ja: "行き先自由", en: "Anywhere" }
];

window.BST_PLACES = {
  ub: { ja: "ウランバートル", en: "Ulaanbaatar", xy: [266.3, 89.6] },
  terelj: { ja: "テレルジ", en: "Terelj", xy: [273.5, 88.4] },
  hustai: { ja: "ホスタイ", en: "Khustai", xy: [252.3, 93.0] },
  elsen: { ja: "エルセン・タサルハイ", en: "Elsen Tasarkhai", xy: [222.2, 101.0] },
  kharkhorin: { ja: "カラコルム", en: "Kharkhorin", xy: [210.4, 103.6] },
  orkhon: { ja: "オルホンの滝", en: "Orkhon Waterfall", xy: [198.6, 111.7] },
  naiman: { ja: "ナイマン・ノール（八つの湖）", en: "Naiman Nuur (Eight Lakes)", xy: [196.8, 119.5] },
  tsenkher: { ja: "ツェンケル温泉", en: "Tsenkher Hot Springs", xy: [194.3, 101.2] },
  ugii: { ja: "ウギー湖", en: "Ögii Lake", xy: [209.7, 92.4] },
  tsagaan: { ja: "ツァガーン・スヴァルガ", en: "Tsagaan Suvarga", xy: [250.3, 156.0] },
  yolyn: { ja: "ヨーリン・アム", en: "Yolyn Am", xy: [227.4, 178.2] },
  khongor: { ja: "ホンゴリン・エルス", en: "Khongoryn Els", xy: [203.7, 172.4] },
  bayanzag: { ja: "バヤンザグ", en: "Bayanzag", xy: [222.7, 165.2] },
  baga: { ja: "バガ・ガズリン・チョロー", en: "Baga Gazriin Chuluu", xy: [254.4, 124.0] },
  muren: { ja: "ムルン", en: "Mörön", xy: [173.9, 55.2] },
  tsagaannuur: { ja: "ツァガーンノール", en: "Tsagaannuur", xy: [163.0, 20.8] },
  taiga: { ja: "タイガ", en: "The taiga", xy: [158.2, 16.0] },
  khatgal: { ja: "ハトガル（フブスグル湖）", en: "Khatgal (Lake Khövsgöl)", xy: [174.0, 39.2] },
  free: { ja: "その日に決める場所", en: "Wherever we decide that day" }
};

window.BST_HIGHLIGHTS = {
  horse: { ja: "乗馬", en: "Horse riding" },
  reindeer: { ja: "トナカイ", en: "Reindeer" },
  lake: { ja: "湖", en: "Lakes" },
  yoga: { ja: "ヨガ", en: "Yoga" },
  camel: { ja: "ラクダ", en: "Camels" },
  dunes: { ja: "砂丘", en: "Dunes" },
  stars: { ja: "星空", en: "Stargazing" },
  ger: { ja: "ゲル泊", en: "Ger stay" },
  cooking: { ja: "料理", en: "Cooking" },
  volunteer: { ja: "ボランティア", en: "Volunteering" },
  hiking: { ja: "ハイキング", en: "Hiking" },
  onsen: { ja: "温泉", en: "Hot springs" },
  camp: { ja: "テント泊", en: "Camping" },
  temple: { ja: "寺院・遺跡", en: "Monasteries & ruins" },
  offroad: { ja: "オフロード", en: "Off-road" },
  fire: { ja: "焚き火", en: "Campfires" }
};

window.BST_AREAS = [
  { id: "near", days: 2, ja: "ウランバートル近郊の草原（テレルジ・ホスタイ）", en: "The steppe near Ulaanbaatar (Terelj, Khustai)",
    short: { ja: "ウランバートル近郊", en: "Near Ulaanbaatar" }, loop: ["ub", "terelj", "ub", "hustai", "ub"],
    label: { ja: "テレルジ・ホスタイ", en: "Terelj & Khustai" }, at: [283, 106, "start"] },
  { id: "central", days: 4, ja: "中央モンゴル（カラコルム・オルホン渓谷）", en: "Central Mongolia (Kharkhorin, Orkhon Valley)",
    short: { ja: "中央モンゴル", en: "Central Mongolia" }, loop: ["ub", "elsen", "kharkhorin", "orkhon", "tsenkher", "ugii", "ub"],
    label: { ja: "カラコルム", en: "Kharkhorin" }, at: [188, 128, "end"] },
  { id: "gobi", days: 6, ja: "ゴビ砂漠", en: "The Gobi Desert",
    short: { ja: "ゴビ砂漠", en: "The Gobi" }, loop: ["ub", "tsagaan", "yolyn", "khongor", "bayanzag", "baga", "ub"],
    label: { ja: "ゴビ砂漠", en: "The Gobi" }, at: [192, 176, "end"] },
  { id: "lake", days: 3, ja: "フブスグル湖", en: "Lake Khövsgöl",
    short: { ja: "フブスグル湖", en: "Lake Khövsgöl" }, loop: ["ub", "muren", "khatgal", "muren", "ub"],
    label: { ja: "フブスグル湖", en: "Lake Khövsgöl" }, at: [185, 41, "start"] },
  { id: "taiga", days: 7, ja: "トナカイの森（タイガ）", en: "The taiga (reindeer herders)",
    short: { ja: "トナカイの森", en: "The taiga" }, loop: ["ub", "muren", "tsagaannuur", "taiga", "tsagaannuur", "muren", "ub"],
    label: { ja: "タイガ", en: "The taiga" }, at: [148, 28, "end"] }
];
window.BST_AREA_COMBOS = [
  { ids: ["taiga", "lake"], days: 8, loop: ["ub", "muren", "tsagaannuur", "taiga", "tsagaannuur", "muren", "khatgal", "muren", "ub"] },
  { ids: ["gobi", "central"], days: 9, loop: ["ub", "tsagaan", "yolyn", "khongor", "bayanzag", "kharkhorin", "orkhon", "elsen", "ub"] }
];
window.BST_ACTS = [
  { id: "ride", ja: "乗馬体験", en: "Horse riding (half day)" },
  { id: "trek", add: 2, ja: "馬での旅（数日）", en: "Multi-day horse trek" },
  { id: "camel", ja: "ラクダ乗り", en: "Camel riding" },
  { id: "gerstay", ja: "遊牧民のゲル泊", en: "Stay with a herder family" },
  { id: "stars", ja: "星空観察", en: "Stargazing" },
  { id: "hike", ja: "ハイキング", en: "Hiking" },
  { id: "onsen", ja: "温泉", en: "Hot springs" },
  { id: "yoga", ja: "ヨガ", en: "Yoga" },
  { id: "cooking", ja: "モンゴル料理づくり", en: "Cooking Mongolian food" },
  { id: "volunteer", add: 2, ja: "NGOでのボランティア", en: "Volunteering with an NGO" }
];

var H = function (t, ja, en) { return [t, ja, en]; };
var D = function (place, title, text, items, drive, meals, stay, amen, sleep) {
  return { place: place, title: title, text: text, items: items, drive: drive, meals: meals, stay: stay, amen: amen, sleep: sleep };
};
var M_BLD = { ja: "朝・昼・夕", en: "Breakfast, lunch, dinner" };
var M_BL = { ja: "朝・昼", en: "Breakfast, lunch" };
var M_B = { ja: "朝", en: "Breakfast" };
var M_D = { ja: "夕", en: "Dinner" };
var UB_HOTEL = { ja: "ウランバートル市内のホテル", en: "Hotel in Ulaanbaatar" };
var A_HOTEL = { ja: "シャワー・電気・Wi-Fi", en: "Shower, power, Wi-Fi" };
var CAMP = { ja: "ツーリストキャンプ（ゲル）", en: "Tourist ger camp" };
var A_CAMP = { ja: "共用シャワー・電気", en: "Shared showers, power" };
var FAMILY = { ja: "遊牧民のご家族のゲル", en: "A herder family's ger" };
var A_FAMILY = { ja: "電気あり・シャワーなし", en: "Power; no shower" };
var A_NONE = { ja: "シャワー・電気なし", en: "No shower or power" };
var NOMAD_STAY = { ja: "テント、または遊牧民のご家族のゲル", en: "A tent, or a herder family's ger" };
var SPAN = function (n, day) { day.span = n; return day; };

var ARRIVE = function () {
  return D("ub", { ja: "ウランバートル到着", en: "Arrive in Ulaanbaatar" },
    { ja: "ウランバートルで合流し、市内のホテルへ。到着が早ければ、ガンダン寺やスフバートル広場を歩きます。夕食をとりながら、旅の流れをご説明します。",
      en: "We meet in Ulaanbaatar and check in to your hotel. If you arrive early, there's time to walk around Gandan Monastery and Sükhbaatar Square. Over dinner we go through the plan for the days ahead." },
    [H("", "ウランバートルに到着、ホテルにチェックイン", "Arrive in Ulaanbaatar and check in"), H("16:00", "ガンダン寺、スフバートル広場を散策（到着時間による）", "Gandan Monastery and Sükhbaatar Square, time permitting"), H("19:00", "夕食、旅のご説明", "Dinner and briefing")],
    null, M_D, UB_HOTEL, A_HOTEL);
};
var DEPART = function () {
  return D("ub", { ja: "ウランバートルで解散", en: "Departure" },
    { ja: "朝食後、ご出発の時間に合わせて解散です。フライトまで時間がある方は、市内でお土産を買うこともできます。", en: "After breakfast the trip ends in time for your flight. If you have a few hours, you can shop for souvenirs in the city." },
    [H("", "ホテルで朝食、解散", "Breakfast at the hotel; trip ends")], null, M_B, null, null);
};

window.BST_TOURS = [
  {
    id: "first", sample: true, region: "near",
    title: { ja: "はじめてのモンゴル 草原とゲルの5日間", en: "First time in Mongolia: 5 days on the steppe" },
    days: 5, months: [5, 6, 7, 8, 9], season: { ja: "5〜9月", en: "May–Sep" },
    level: { ja: "やさしい", en: "Easy" }, stays: { ja: "ホテル2泊・ゲル2泊", en: "2 nights hotel, 2 nights ger" },
    img: "images/near-terelj.jpg", imgPos: "50% 60%",
    lede: {
      ja: "ウランバートルから車で約2時間のテレルジ国立公園で、遊牧民のご家族のゲルに泊まります。乗馬やモンゴル料理づくりを体験し、4日目は野生馬タヒの暮らすホスタイ国立公園へ。短い日程で草原の暮らしに触れられる、はじめての方向けのプランです。",
      en: "Stay with a herder family in Terelj National Park, about two hours from Ulaanbaatar. Ride horses, cook Mongolian food, and on day four look for wild takhi horses in Khustai National Park. It's a short trip for first-time visitors who want to see life on the steppe."
    },
    highlights: ["ger", "horse", "cooking", "hiking"],
    picks: { areas: ["near"], acts: ["ride", "gerstay", "cooking", "hike"] },
    route: ["ub", "terelj", "ub", "hustai", "ub"],
    sights: [
      { img: "images/near-statue.jpg", title: { ja: "チンギス・ハーン騎馬像", en: "Chinggis Khaan Equestrian Statue" },
        text: { ja: "高さ約40m、世界最大級の騎馬像です。馬の頭の上にある展望台まで登れます。", en: "At about 40 metres, one of the largest equestrian statues in the world. You can climb to the viewing deck on the horse's head." } },
      { img: "images/near-turtle.jpg", title: { ja: "亀石とアリヤバル寺院", en: "Turtle Rock and Aryabal Temple" },
        text: { ja: "亀の形をした高さ約24mの岩は、テレルジ国立公園のシンボルです。近くのアリヤバル寺院までは、歩いて30分ほどです。", en: "The 24-metre rock shaped like a turtle is the symbol of Terelj. Aryabal Temple is a half-hour walk away." } },
      { img: "images/near-ger.jpg", title: { ja: "遊牧民のゲルでの宿泊", en: "A stay with a herder family" },
        text: { ja: "遊牧民のご家族のゲルに2泊します。家畜の世話を手伝ったり、一緒に食事を作ったりして過ごします。", en: "Two nights in a herder family's ger, helping with the animals and cooking together." } },
      { img: "images/near-takhi.jpg", title: { ja: "野生馬タヒ", en: "Wild takhi horses" },
        text: { ja: "ホスタイ国立公園は、一度は野生で絶滅したモウコノウマ（タヒ）を自然に戻した場所です。夕方、水を飲みに谷へ下りてくる群れを探します。", en: "Khustai is where Przewalski's horse, once extinct in the wild, was reintroduced. At dusk we look for herds coming down to drink." } }
    ],
    forWhom: [
      { ja: "はじめてモンゴルを訪れる方", en: "First-time visitors to Mongolia" },
      { ja: "まとまった休みが取りにくい方", en: "Travellers who can't take a long holiday" },
      { ja: "長時間の車移動を避けたい方", en: "Anyone who would rather avoid long drives" }
    ],
    levelNote: { ja: "長い移動はなく、歩く時間も1〜2時間ほどです。乗馬がはじめての方は、現地スタッフが手綱を引くところから始めます。", en: "No long drives and only an hour or two of walking. If you've never ridden, a handler leads your horse to begin with." },
    arrange: [
      { label: { ja: "短縮", en: "Shorter" }, text: { ja: "ホスタイ国立公園を省くと、4日間になります。", en: "Skip Khustai National Park for a four-day trip." } },
      { label: { ja: "延長", en: "Longer" }, text: { ja: "テレルジでの滞在を1日増やして、半日の乗馬トレッキングを加えられます。", en: "Add a day in Terelj for a half-day ride into the hills." } },
      { label: { ja: "組み合わせ", en: "Combine" }, text: { ja: "カラコルムやエルセン・タサルハイ（砂丘）まで足を延ばして、7日間のプランにできます。", en: "Continue to Kharkhorin and the Elsen Tasarkhai dunes for a seven-day trip." } }
    ],
    pack: [
      { ja: "重ね着できる服（夏でも朝晩は10℃前後まで下がります）", en: "Layers (even in summer, mornings and evenings drop to around 10°C)" },
      { ja: "歩きやすい靴", en: "Comfortable walking shoes" },
      { ja: "日焼け止め・帽子・サングラス", en: "Sunscreen, hat and sunglasses" },
      { ja: "懐中電灯（夜、ゲルの外は真っ暗です）", en: "A torch (it's pitch dark outside the ger at night)" },
      { ja: "モバイルバッテリー", en: "A power bank" }
    ],
    price: null,
    days_: [
      ARRIVE(),
      D("terelj", { ja: "テレルジ国立公園", en: "To Terelj National Park" },
        { ja: "朝、車で東へ向かいます。チンギス・ハーン騎馬像に立ち寄ってから、テレルジ国立公園へ。午後は亀石を見て、アリヤバル寺院まで歩きます。夕方、遊牧民のご家族のゲルに到着します。",
          en: "We drive east in the morning and stop at the Chinggis Khaan statue on the way to Terelj National Park. In the afternoon we see Turtle Rock and walk up to Aryabal Temple, and by evening we reach the herder family's ger." },
        [H("09:00", "ホテルを出発", "Leave the hotel"), H("10:30", "チンギス・ハーン騎馬像", "Chinggis Khaan Equestrian Statue"), H("13:00", "昼食", "Lunch"), H("14:30", "亀石、アリヤバル寺院（往復約1時間の散策）", "Turtle Rock and Aryabal Temple (about an hour's walk)"), H("17:30", "遊牧民のゲルに到着", "Arrive at the herder family's ger"), H("19:00", "夕食", "Dinner")],
        { ja: "車で合計2時間半ほど（約90km）", en: "About 2.5 hours by car in total (90 km)" }, M_BLD, FAMILY, A_FAMILY),
      D("terelj", { ja: "草原での一日", en: "A day on the steppe" },
        { ja: "午前は馬に乗って、川沿いの草原を進みます。午後はご家族と一緒に、ボーズ（蒸し餃子）を作ります。晴れていれば、夜は星空を眺めます。",
          en: "A morning ride along the river, then an afternoon making buuz (steamed dumplings) with the family. If the sky is clear, we stay up for the stars." },
        [H("07:00", "朝のヨガ（希望者）", "Morning yoga (optional)"), H("10:00", "乗馬（約2時間）", "Horse ride (about 2 hours)"), H("13:00", "昼食", "Lunch"), H("15:00", "家畜の世話や乳製品づくりを見学", "See how the animals are kept and dairy is made"), H("17:00", "ボーズづくり", "Making buuz together"), H("21:30", "星空観察", "Stargazing")],
        null, M_BLD, FAMILY, A_FAMILY),
      D("hustai", { ja: "ホスタイ国立公園とウランバートル帰着", en: "Khustai National Park, then back to Ulaanbaatar" },
        { ja: "ご家族とお別れして、ウランバートルの西にあるホスタイ国立公園へ向かいます。野生馬タヒが谷に下りてくる夕方に合わせて、園内を回ります。夜、ウランバートルのホテルに戻ります。",
          en: "We say goodbye to the family and drive to Khustai National Park, west of Ulaanbaatar, timing our visit for dusk when the takhi come down into the valley. We're back at the hotel in Ulaanbaatar by night." },
        [H("09:00", "ゲルを出発", "Leave the ger"), H("12:00", "ウランバートル市内で昼食", "Lunch in Ulaanbaatar"), H("15:30", "ホスタイ国立公園に到着、展示を見学", "Arrive at Khustai; visit the information centre"), H("17:00", "タヒを探して園内を回る", "Drive into the park to look for takhi"), H("19:00", "公園内のキャンプで夕食", "Dinner at the park camp"), H("22:00", "ホテルに到着", "Back at the hotel")],
        { ja: "車で合計6時間ほど", en: "About 6 hours by car in total" }, M_BLD, UB_HOTEL, A_HOTEL, "ub"),
      DEPART()
    ]
  },

  {
    id: "central", sample: true, region: "central",
    title: { ja: "中央モンゴル 古都カラコルムと温泉の7日間", en: "Central Mongolia: Kharkhorin, the Orkhon Valley and hot springs, 7 days" },
    days: 7, months: [5, 6, 7, 8, 9, 10], season: { ja: "5〜10月", en: "May–Oct" },
    level: { ja: "ふつう", en: "Moderate" }, stays: { ja: "ホテル1泊・ゲル5泊", en: "1 night hotel, 5 nights ger" },
    img: "images/central-erdenezuu.jpg", imgPos: "50% 40%",
    lede: {
      ja: "モンゴル帝国の都が置かれたカラコルム、世界遺産のオルホン渓谷、森に囲まれたツェンケル温泉をめぐります。移動は1日3〜5時間ほど。砂丘、滝、草原、湖と、景色が毎日変わります。",
      en: "We visit Kharkhorin, once the capital of the Mongol Empire, then the World Heritage Orkhon Valley and the forest-ringed hot springs at Tsenkher. Drives are three to five hours a day, and the scenery changes daily: dunes, a waterfall, steppe and a lake."
    },
    highlights: ["temple", "onsen", "ger", "camel"],
    picks: { areas: ["central"], acts: ["onsen", "gerstay", "camel", "hike"] },
    route: ["ub", "elsen", "kharkhorin", "orkhon", "tsenkher", "ugii", "ub"],
    sights: [
      { img: "images/central-erdenezuu.jpg", title: { ja: "エルデネ・ゾー寺院", en: "Erdene Zuu Monastery" },
        text: { ja: "16世紀に建てられた、現存するモンゴル最古の仏教寺院といわれています。仏塔が並ぶ白い外壁が、草原の中に続きます。", en: "Founded in the 16th century, it is thought to be the oldest surviving Buddhist monastery in Mongolia. A white wall of stupas runs around it." } },
      { img: "images/central-orkhonvalley.jpg", title: { ja: "オルホン渓谷", en: "The Orkhon Valley" },
        text: { ja: "遊牧の暮らしが2000年以上続いてきた谷で、世界文化遺産に登録されています。川沿いに、ヤクや馬を飼う家族のゲルが点在します。", en: "A World Heritage cultural landscape where people have herded for over two thousand years. Families with yaks and horses camp along the river." } },
      { img: "images/central-orkhonfall.jpg", title: { ja: "オルホンの滝", en: "Orkhon Waterfall" },
        text: { ja: "溶岩台地を流れてきた川が、高さ約20mの滝になって落ちています。滝つぼまで下りる小道があります。", en: "A river crossing an old lava field drops about 20 metres here. A path leads down to the pool." } },
      { img: "images/central-tuvkhun.jpg", title: { ja: "トゥブフン寺院", en: "Tövkhön Monastery" },
        text: { ja: "17世紀に高僧ザナバザルが開いた、岩山の上の小さな寺院です。森の中を1時間ほど歩いて登ります。", en: "Zanabazar founded this small hermitage on a rocky summit in the 17th century. It is an hour's walk up through the forest." } },
      { img: "images/central-tsenkher.jpg", title: { ja: "ツェンケル温泉", en: "Tsenkher Hot Springs" },
        text: { ja: "森に囲まれた谷にわく温泉です。約85℃の源泉が、ツーリストキャンプの露天風呂に引かれています。", en: "Hot springs in a wooded valley. Water from the 85°C source is piped to open-air baths at the ger camps." } },
      { img: "images/central-elsen.jpg", title: { ja: "エルセン・タサルハイ", en: "Elsen Tasarkhai" },
        text: { ja: "草原の中に約80km続く砂丘で、「ミニゴビ」とも呼ばれます。ラクダに乗って砂丘を歩けます。", en: "An 80-kilometre ribbon of dunes across the steppe, nicknamed the Mini Gobi, where you can ride a camel." } }
    ],
    forWhom: [
      { ja: "歴史や文化に興味のある方", en: "Travellers interested in history and culture" },
      { ja: "1日の移動時間を短めにしたい方", en: "Anyone who prefers shorter driving days" },
      { ja: "旅の途中で温泉に入りたい方", en: "Anyone who likes the idea of a hot spring along the way" }
    ],
    levelNote: { ja: "移動は1日3〜5時間ほどです。オルホンの滝へ向かう道は未舗装で、車が揺れます。トゥブフン寺院へは、森の中を1時間ほど登ります。", en: "Three to five hours of driving a day. The road to the waterfall is rough, and Tövkhön Monastery is an hour's climb through forest." },
    arrange: [
      { label: { ja: "短縮", en: "Shorter" }, text: { ja: "カラコルムとエルセン・タサルハイだけなら、4日間で回れます。", en: "Kharkhorin and Elsen Tasarkhai alone fit into four days." } },
      { label: { ja: "延長", en: "Longer" }, text: { ja: "さらに西のテルヒーン・ツァガーン湖とホルゴ火山まで足を延ばすと、9〜10日間になります。", en: "Continue west to Terkhiin Tsagaan Lake and Khorgo volcano for a 9–10 day trip." } },
      { label: { ja: "組み合わせ", en: "Combine" }, text: { ja: "オルホン渓谷で2〜3日の乗馬トレッキングを加えたり、ゴビ砂漠と合わせて回ったりできます。", en: "Add a two- or three-day horse trek in the Orkhon Valley, or link up with a Gobi loop." } }
    ],
    pack: [
      { ja: "水着（温泉用）", en: "Swimwear for the hot springs" },
      { ja: "歩きやすい靴", en: "Comfortable walking shoes" },
      { ja: "重ね着できる服", en: "Layers" },
      { ja: "日焼け止め・帽子", en: "Sunscreen and a hat" },
      { ja: "虫よけ（川や湖の近くで使います）", en: "Insect repellent for the river and lake" }
    ],
    price: null,
    days_: [
      ARRIVE(),
      D("elsen", { ja: "エルセン・タサルハイ", en: "To Elsen Tasarkhai" },
        { ja: "舗装道路を西へ約280km走ります。草原の中に砂丘が続くエルセン・タサルハイに着いたら、ラクダに乗って砂丘を散策します。時間があれば、ホグノ・ハーン山のふもとにあるウブグン寺院の跡を訪ねます。",
          en: "We drive about 280 km west on a paved road to Elsen Tasarkhai, where dunes run through the grassland. Here we ride camels across the sand and, time permitting, visit the ruins of Övgön Monastery at the foot of Khögnö Khan mountain." },
        [H("08:30", "ホテルを出発", "Leave the hotel"), H("13:00", "キャンプに到着、昼食", "Arrive at camp; lunch"), H("15:00", "ラクダ乗り体験、砂丘を散策", "Camel ride and a walk on the dunes"), H("17:00", "ウブグン寺院跡（希望者）", "Övgön Monastery ruins (optional)"), H("19:30", "夕食", "Dinner")],
        { ja: "車で4時間半ほど（約280km）", en: "About 4.5 hours by car (280 km)" }, M_BLD, CAMP, A_CAMP),
      D("kharkhorin", { ja: "古都カラコルム", en: "Kharkhorin, the old capital" },
        { ja: "13世紀にモンゴル帝国の都が置かれたカラコルム（現在のハラホリン）へ。エルデネ・ゾー寺院と、遺跡の出土品を展示するカラコルム博物館を見学します。",
          en: "On to Kharkhorin, capital of the Mongol Empire in the 13th century. We visit Erdene Zuu Monastery and the Kharakhorum Museum, which displays finds from the old city." },
        [H("09:00", "キャンプを出発", "Leave camp"), H("10:30", "エルデネ・ゾー寺院", "Erdene Zuu Monastery"), H("13:00", "昼食", "Lunch"), H("14:30", "カラコルム博物館", "Kharakhorum Museum"), H("16:30", "丘の上からオルホン川を眺める", "Hilltop view over the Orkhon River"), H("19:00", "夕食", "Dinner")],
        { ja: "車で1時間半ほど（約80km）", en: "About 1.5 hours by car (80 km)" }, M_BLD, CAMP, A_CAMP),
      D("orkhon", { ja: "オルホン渓谷とオルホンの滝", en: "Up the Orkhon Valley to the waterfall" },
        { ja: "オルホン川に沿って、世界遺産の渓谷を上流へ向かいます。後半は溶岩の上を走る、でこぼこの道です。午後に滝を見学し、近くでヤクを飼うご家族のゲルに泊まります。",
          en: "We follow the Orkhon River upstream through the World Heritage valley; the second half is a bumpy track over old lava. After visiting the waterfall we stay with a yak-herding family nearby." },
        [H("09:00", "キャンプを出発", "Leave camp"), H("13:00", "昼食", "Lunch"), H("14:30", "オルホンの滝、滝つぼまで歩く", "Orkhon Waterfall; walk down to the pool"), H("17:00", "遊牧民のゲルに到着、ヤクの乳しぼりを見学", "Arrive at the family's ger; watch the yaks being milked"), H("19:30", "夕食", "Dinner")],
        { ja: "車で3〜4時間（約120km、後半は未舗装）", en: "3–4 hours by car (120 km, partly unpaved)" }, M_BLD, FAMILY, A_FAMILY),
      D("tsenkher", { ja: "トゥブフン寺院とツェンケル温泉", en: "Tövkhön Monastery and Tsenkher Hot Springs" },
        { ja: "午前は、岩山の上に建つトゥブフン寺院まで、森の中を歩いて登ります。午後、ツェンケル温泉へ。露天風呂で、ここまでの疲れをゆっくり癒やします。",
          en: "In the morning we climb through forest to Tövkhön Monastery on its rocky summit. In the afternoon we drive to Tsenkher and soak in the open-air baths." },
        [H("08:30", "ゲルを出発", "Leave the ger"), H("10:30", "トゥブフン寺院へ登る（往復約2時間）", "Walk up to Tövkhön Monastery (about 2 hours return)"), H("13:00", "昼食", "Lunch"), H("17:00", "ツェンケル温泉に到着、入浴", "Arrive at Tsenkher; hot spring baths"), H("19:30", "夕食", "Dinner")],
        { ja: "車で合計5時間ほど（約150km、未舗装）", en: "About 5 hours by car in total (150 km, unpaved)" }, M_BLD, { ja: "温泉のあるツーリストキャンプ（ゲル）", en: "Ger camp with hot spring baths" }, { ja: "露天風呂・シャワー・電気", en: "Open-air baths, showers, power" }),
      D("ugii", { ja: "ツェツェルレグとウギー湖", en: "Tsetserleg and Ögii Lake" },
        { ja: "県都ツェツェルレグの町に立ち寄ってから、渡り鳥の集まるウギー湖へ向かいます。湖畔のゲルに泊まり、夕日を眺めます。",
          en: "After a stop in the provincial capital, Tsetserleg, we drive to Ögii Lake, a gathering place for migratory birds, and watch the sunset from a lakeside ger." },
        [H("09:00", "キャンプを出発", "Leave camp"), H("10:00", "ツェツェルレグの町を散策", "A walk around Tsetserleg"), H("12:30", "昼食", "Lunch"), H("16:00", "ウギー湖に到着、湖畔を散策", "Arrive at Ögii Lake; walk along the shore"), H("19:30", "夕食", "Dinner")],
        { ja: "車で4時間ほど（約170km）", en: "About 4 hours by car (170 km)" }, M_BLD, { ja: "湖畔のツーリストキャンプ（ゲル）", en: "Lakeside ger camp" }, A_CAMP),
      D("ub", { ja: "ウランバートルで解散", en: "Back to Ulaanbaatar" },
        { ja: "舗装道路を東へ走り、午後ウランバートルに戻って解散です。道路の状況で到着が遅れることがあるため、帰りの便は翌日以降をおすすめします。",
          en: "A paved road takes us east to Ulaanbaatar, where the trip ends in the afternoon. Roads can cause delays, so we recommend flying home the following day or later." },
        [H("08:30", "キャンプを出発", "Leave camp"), H("12:30", "途中で昼食", "Lunch on the way"), H("15:00", "ウランバートルに到着、解散", "Arrive in Ulaanbaatar; trip ends")],
        { ja: "車で5〜6時間（約350km）", en: "5–6 hours by car (350 km)" }, M_BL, null, null)
    ]
  },

  {
    id: "gobi", sample: true, region: "gobi",
    title: { ja: "ゴビ砂漠周遊 砂丘と渓谷の8日間", en: "The Gobi loop: 8 days of dunes and canyons" },
    days: 8, months: [5, 6, 7, 8, 9, 10], season: { ja: "5〜10月", en: "May–Oct" },
    level: { ja: "ふつう（移動が長め）", en: "Moderate (long drives)" }, stays: { ja: "ホテル1泊・ゲル6泊", en: "1 night hotel, 6 nights ger" },
    img: "images/gobi-camels.jpg", imgPos: "50% 62%",
    lede: {
      ja: "ウランバートルから車で南へ向かい、南ゴビを6日間かけて一周します。白い断崖ツァガーン・スヴァルガ、氷の残る渓谷ヨーリン・アム、高さ約300mの砂丘ホンゴリン・エルス、恐竜の化石で知られるバヤンザグ。夜は満天の星空です。",
      en: "We drive south from Ulaanbaatar and spend six days circling the South Gobi. The route takes in the white cliffs of Tsagaan Suvarga, the icy gorge of Yolyn Am, the 300-metre dunes of Khongoryn Els and the fossil beds of Bayanzag. At night the sky is full of stars."
    },
    highlights: ["dunes", "camel", "stars", "hiking"],
    picks: { areas: ["gobi"], acts: ["camel", "stars", "hike", "gerstay"] },
    route: ["ub", "tsagaan", "yolyn", "khongor", "bayanzag", "baga", "ub"],
    alt: [["ub", "baga", "bayanzag", "khongor", "yolyn", "tsagaan", "ub"]],
    sights: [
      { img: "images/gobi-dunes.jpg", title: { ja: "ホンゴリン・エルス", en: "Khongoryn Els" },
        text: { ja: "長さ約100km、高さは最大で約300mの砂丘です。風が吹くと砂が低く鳴ることから「歌う砂丘」と呼ばれます。夕方、頂上から夕日を眺めます。", en: "Dunes about 100 km long and up to 300 metres high, called the Singing Sands for the low hum the wind draws from them. We climb for the sunset." } },
      { img: "images/gobi-camels.jpg", title: { ja: "ラクダと遊牧民の暮らし", en: "Camels and their herders" },
        text: { ja: "砂丘のふもとで、フタコブラクダに乗ります。ラクダを飼う遊牧民のご家族も訪ねます。", en: "Ride a two-humped Bactrian camel below the dunes and visit a family who herd them." } },
      { img: "images/gobi-yolyn.jpg", title: { ja: "ヨーリン・アム", en: "Yolyn Am" },
        text: { ja: "ゴビ・グルバンサイハン国立公園にある深い渓谷です。日の当たらない谷底には、夏のはじめまで氷が残ります。", en: "A deep gorge in Gobi Gurvansaikhan National Park. Ice lingers on the shaded valley floor into early summer." } },
      { img: "images/gobi-bayanzag.jpg", title: { ja: "バヤンザグ", en: "Bayanzag (the Flaming Cliffs)" },
        text: { ja: "夕日に赤く染まる崖で、「炎の崖」と呼ばれています。1920年代に、恐竜の卵の化石が世界ではじめて見つかった場所です。", en: "Named the Flaming Cliffs for their colour at sunset. The first dinosaur eggs known to science were found here in the 1920s." } },
      { img: "images/gobi-tsagaan.jpg", title: { ja: "ツァガーン・スヴァルガ", en: "Tsagaan Suvarga" },
        text: { ja: "大昔の海底の地層が現れた、白い断崖です。上から見下ろす縞模様の大地は、朝夕がとくにきれいです。", en: "White cliffs of ancient seabed. The banded badlands below are at their best in morning and evening light." } },
      { img: "images/gobi-baga.jpg", title: { ja: "バガ・ガズリン・チョロー", en: "Baga Gazriin Chuluu" },
        text: { ja: "平原の中に、花崗岩の岩山が連なります。岩のあいだを歩き、小さな寺院の跡を訪ねます。", en: "Granite outcrops rise from the plain. We walk among the rocks to a small ruined hermitage." } }
    ],
    forWhom: [
      { ja: "砂漠の景色と星空を見たい方", en: "Anyone who wants desert landscapes and night skies" },
      { ja: "長時間の車移動（1日5〜8時間）が苦にならない方", en: "Travellers who don't mind long drives (5–8 hours a day)" },
      { ja: "写真を撮るのが好きな方", en: "Keen photographers" }
    ],
    levelNote: { ja: "歩く距離は短めですが、未舗装の道を1日5〜8時間走る日が続きます。砂丘の登りは急で、頂上まで40分〜1時間ほどかかります。", en: "Walks are short, but there are several days of 5–8 hours on unpaved roads. The dune climb is steep and takes 40 minutes to an hour." },
    arrange: [
      { label: { ja: "短縮", en: "Shorter" }, text: { ja: "ウランバートル〜ダランザドガド間で国内線（約1時間半）を利用すると、5〜6日間にできます。運航日は時期によって変わります。", en: "Fly between Ulaanbaatar and Dalanzadgad (about 1.5 hours) to cut the trip to 5–6 days. Flight days vary by season." } },
      { label: { ja: "延長", en: "Longer" }, text: { ja: "オンギ寺院跡で1泊すると、1日あたりの移動が短くなります。", en: "Add a night at the Ongi Monastery ruins to shorten the driving days." } },
      { label: { ja: "組み合わせ", en: "Combine" }, text: { ja: "バヤンザグからオンギ寺院跡を経てカラコルムへ北上し、中央モンゴルと合わせて11日間ほどで回れます。", en: "Drive north from Bayanzag via Ongi to Kharkhorin and add central Mongolia, for about 11 days in all." } }
    ],
    pack: [
      { ja: "日焼け止め・帽子・サングラス", en: "Sunscreen, hat and sunglasses" },
      { ja: "砂よけのスカーフ", en: "A scarf to keep the sand out" },
      { ja: "薄手の長袖と上着（昼は30℃以上、夜は10℃前後になります）", en: "A light long-sleeved top and a jacket (over 30°C by day, around 10°C at night)" },
      { ja: "懐中電灯", en: "A torch" },
      { ja: "ウェットティッシュ", en: "Wet wipes" }
    ],
    price: null,
    days_: [
      ARRIVE(),
      D("tsagaan", { ja: "ツァガーン・スヴァルガ", en: "Tsagaan Suvarga" },
        { ja: "朝、ウランバートルを出発し、舗装道路を南へ走ります。中部ゴビの町マンダルゴビで昼食をとり、買い出しをします。草原がしだいに乾いた大地に変わり、夕方、白い断崖ツァガーン・スヴァルガに着きます。",
          en: "We leave Ulaanbaatar in the morning and head south on a paved road, stopping in Mandalgovi for lunch and supplies. Grassland gives way to dry plain, and by evening we reach the white cliffs of Tsagaan Suvarga." },
        [H("08:00", "ホテルを出発", "Leave the hotel"), H("12:30", "マンダルゴビで昼食、買い出し", "Lunch and shopping in Mandalgovi"), H("17:00", "ツァガーン・スヴァルガに到着、断崖を散策", "Arrive at Tsagaan Suvarga; walk along the cliffs"), H("19:30", "夕食", "Dinner")],
        { ja: "車で7時間ほど（約420km）", en: "About 7 hours by car (420 km)" }, M_BLD, CAMP, A_CAMP),
      D("yolyn", { ja: "ヨーリン・アム", en: "Yolyn Am" },
        { ja: "南ゴビの中心の町ダランザドガドを経由して、ゴビ・グルバンサイハン国立公園へ。午後、ヨーリン・アムの渓谷を、谷底に氷が残るあたりまで歩きます。ナキウサギや、谷の名前の由来になったヒゲワシが見られることもあります。",
          en: "The road runs through Dalanzadgad, the main town of the South Gobi, to Gobi Gurvansaikhan National Park. In the afternoon we walk into Yolyn Am as far as the ice. You may see pikas, or the lammergeier the gorge is named after." },
        [H("08:30", "キャンプを出発", "Leave camp"), H("12:30", "ダランザドガドで昼食", "Lunch in Dalanzadgad"), H("14:30", "ヨーリン・アムを散策（往復約2時間）", "Walk in Yolyn Am (about 2 hours return)"), H("17:30", "キャンプに到着", "Arrive at camp"), H("19:00", "夕食", "Dinner")],
        { ja: "車で5時間ほど（約250km）", en: "About 5 hours by car (250 km)" }, M_BLD, CAMP, A_CAMP),
      D("khongor", { ja: "ホンゴリン・エルス", en: "Khongoryn Els" },
        { ja: "山脈に沿って西へ走り、砂丘ホンゴリン・エルスへ向かいます。夕方、涼しくなってから砂丘に登り、頂上から夕日を眺めます。",
          en: "West along the mountains to the dunes of Khongoryn Els. Once the day cools, we climb to the crest for the sunset." },
        [H("09:00", "キャンプを出発", "Leave camp"), H("13:30", "キャンプに到着、昼食", "Arrive at camp; lunch"), H("18:00", "砂丘に登る（頂上まで40分〜1時間）", "Climb the dunes (40–60 minutes to the top)"), H("20:30", "夕食", "Dinner")],
        { ja: "車で4〜5時間（約180km、未舗装）", en: "4–5 hours by car (180 km, unpaved)" }, M_BLD, CAMP, A_CAMP),
      D("khongor", { ja: "砂丘での一日", en: "A day at the dunes" },
        { ja: "午前はラクダに乗って、砂丘のふもとを進みます。午後は、ラクダを飼う遊牧民のご家族を訪ねます。夜は、街の明かりが届かない場所で星空を眺めます。",
          en: "In the morning we ride camels along the foot of the dunes, and in the afternoon we visit a camel-herding family. At night we watch the stars, far from any city lights." },
        [H("09:30", "ラクダ乗り体験（約1時間）", "Camel ride (about an hour)"), H("12:30", "昼食", "Lunch"), H("15:00", "遊牧民のご家族を訪問", "Visit a herder family"), H("19:00", "夕食", "Dinner"), H("22:00", "星空観察", "Stargazing")],
        null, M_BLD, CAMP, A_CAMP),
      D("bayanzag", { ja: "バヤンザグ", en: "Bayanzag" },
        { ja: "北東へ走り、恐竜の化石で知られるバヤンザグへ。夕方、赤く染まる「炎の崖」の上を歩きます。",
          en: "We drive north-east to Bayanzag, known for its dinosaur fossils. In the evening we walk along the top of the Flaming Cliffs as they turn red." },
        [H("09:00", "キャンプを出発", "Leave camp"), H("13:00", "キャンプに到着、昼食", "Arrive at camp; lunch"), H("17:30", "バヤンザグを散策、夕日を見る", "Walk at Bayanzag for the sunset"), H("20:00", "夕食", "Dinner")],
        { ja: "車で4時間ほど（約150km、未舗装）", en: "About 4 hours by car (150 km, unpaved)" }, M_BLD, CAMP, A_CAMP),
      D("baga", { ja: "バガ・ガズリン・チョロー", en: "Baga Gazriin Chuluu" },
        { ja: "ウランバートルへ戻る途中、花崗岩の岩山が連なるバガ・ガズリン・チョローに泊まります。夕方、岩のあいだを歩きます。",
          en: "On the way back towards Ulaanbaatar we stop for the night among the granite outcrops of Baga Gazriin Chuluu, with an evening walk through the rocks." },
        [H("08:00", "キャンプを出発", "Leave camp"), H("13:00", "途中で昼食", "Lunch on the way"), H("17:00", "バガ・ガズリン・チョローに到着、散策", "Arrive at Baga Gazriin Chuluu; walk"), H("19:30", "夕食", "Dinner")],
        { ja: "車で8時間ほど（約400km）", en: "About 8 hours by car (400 km)" }, M_BLD, CAMP, A_CAMP),
      D("ub", { ja: "ウランバートルで解散", en: "Back to Ulaanbaatar" },
        { ja: "午前中に出発し、昼すぎにウランバートルに戻って解散です。道路の状況で到着が遅れることがあるため、帰りの便は翌日以降をおすすめします。",
          en: "We set off in the morning and reach Ulaanbaatar soon after midday, where the trip ends. Roads can cause delays, so we recommend flying home the following day or later." },
        [H("08:30", "キャンプを出発", "Leave camp"), H("13:00", "ウランバートルに到着、解散", "Arrive in Ulaanbaatar; trip ends")],
        { ja: "車で4時間半ほど（約250km）", en: "About 4.5 hours by car (250 km)" }, M_B, null, null)
    ]
  },

  {
    id: "north", sample: true, region: "north",
    title: { ja: "トナカイの森とフブスグル湖 10日間", en: "Reindeer herders and Lake Khövsgöl: 10 days" },
    days: 10, months: [6, 7, 8, 9], season: { ja: "6〜9月", en: "Jun–Sep" },
    level: { ja: "体力が必要", en: "Demanding" }, stays: { ja: "ホテル4泊・ゲストハウス2泊・テント2泊・ゲル1泊", en: "4 nights hotel, 2 guesthouse, 2 tent, 1 ger" },
    img: "images/plan-north.jpg", imgPos: "50% 50%",
    lede: {
      ja: "ロシアとの国境に近い北の森タイガで、トナカイと暮らすツァータンの人々を訪ねます。村から先に車の道はなく、馬で森に入ります。帰りは、モンゴルでいちばん深い湖、フブスグル湖のほとりで過ごします。",
      en: "Visit the Tsaatan, who live with their reindeer in the taiga near the Russian border. There's no road beyond the last village, so we go in on horseback. On the way back we rest on the shore of Lake Khövsgöl, the deepest lake in Mongolia."
    },
    highlights: ["reindeer", "horse", "lake", "camp"],
    picks: { areas: ["taiga", "lake"], acts: ["ride"] },
    route: ["ub", "muren", "tsagaannuur", "taiga", "tsagaannuur", "muren", "khatgal", "muren", "ub"],
    sights: [
      { img: "images/tsaatan.jpg", title: { ja: "ツァータンの人々とトナカイ", en: "The Tsaatan and their reindeer" },
        text: { ja: "タイガでトナカイを飼って暮らす人々です。オルツと呼ばれるテントのそばで、乳しぼりや放牧の様子を見せてもらいます。", en: "Reindeer herders of the taiga. We camp beside their tents, called urts, and watch the milking and the herd going out to graze." } },
      { img: "images/hero-1.jpg", title: { ja: "馬で行くタイガ", en: "Into the taiga on horseback" },
        text: { ja: "ツァガーンノール村から先は、馬で進みます。川を渡り、カラマツの森を抜けて、4〜8時間かけて宿営地に向かいます。", en: "Beyond Tsagaannuur village we ride across rivers and through larch forest, four to eight hours to the camp." } },
      { img: "images/lakes.jpg", title: { ja: "フブスグル湖", en: "Lake Khövsgöl" },
        text: { ja: "南北約136km、最大水深約260mの湖です。水が澄んでいて、「モンゴルの青い真珠」と呼ばれています。", en: "A lake 136 km long and about 260 metres deep, so clear it's called the Blue Pearl of Mongolia." } },
      { img: "images/north-deerstone.jpg", title: { ja: "鹿石", en: "Deer stones" },
        text: { ja: "ムルン近郊のオーシギーン・ウブルには、鹿の姿を刻んだ青銅器時代の石柱が並んでいます。2023年に世界遺産に登録されました。", en: "At Uushigiin Övör near Mörön stand Bronze Age pillars carved with leaping deer, inscribed as World Heritage in 2023." } }
    ],
    forWhom: [
      { ja: "ほかの旅行者があまり行かない場所を訪ねたい方", en: "Travellers who want to go where few others do" },
      { ja: "乗馬の経験がある方、または長時間の乗馬に挑戦したい方", en: "Riders, or anyone ready to try long hours in the saddle" },
      { ja: "シャワーや電気のない環境でも楽しめる方", en: "People happy to go without showers and power for a few days" }
    ],
    levelNote: { ja: "未舗装の道を10〜12時間走る日が2日、馬に4〜8時間乗る日が2日あります。タイガにはシャワーも電気もなく、夏でも夜は0℃近くまで冷え込みます。", en: "Two days of 10–12 hours on rough roads and two days of 4–8 hours on horseback. There are no showers or power in the taiga, and nights can fall close to freezing even in summer." },
    notes: [
      { ja: "ツァータンの人々は季節ごとに宿営地を移すため、馬に乗る時間は時期によって変わります。", en: "The Tsaatan move camp with the seasons, so the length of the ride depends on when you go." },
      { ja: "国境に近い地域のため、入域の許可証が必要です。手続きは、ご相談の際にご案内します。", en: "This is a border zone and a permit is required. We'll explain the procedure when you get in touch." }
    ],
    arrange: [
      { label: { ja: "短縮", en: "Shorter" }, text: { ja: "フブスグル湖だけを訪ねるなら、5〜6日間で回れます。", en: "Lake Khövsgöl on its own takes 5–6 days." } },
      { label: { ja: "延長", en: "Longer" }, text: { ja: "タイガでの滞在を1日増やしたり、フブスグル湖で乗馬やカヤックの日を加えたりできます。", en: "Add a day in the taiga, or a day of riding or kayaking at the lake." } },
      { label: { ja: "組み合わせ", en: "Combine" }, text: { ja: "ムルンから車で南下して、中央モンゴルと合わせて回ることもできます（14日間〜）。", en: "Drive south from Mörön to add central Mongolia (14 days or more)." } }
    ],
    pack: [
      { ja: "防寒着（フリースやダウン）と雨具", en: "Warm layers (fleece or down) and waterproofs" },
      { ja: "乗馬用の長ズボンと、足首まである靴", en: "Long trousers for riding and ankle-high boots" },
      { ja: "寝袋（お持ちでない場合はご相談ください）", en: "A sleeping bag (ask us if you don't have one)" },
      { ja: "虫よけ", en: "Insect repellent" },
      { ja: "ヘッドライト、モバイルバッテリー", en: "A head torch and a power bank" }
    ],
    price: null,
    days_: [
      ARRIVE(),
      D("muren", { ja: "国内線でムルンへ移動", en: "Fly to Mörön" },
        { ja: "国内線で北部の町ムルンへ飛びます（約1時間半）。午後は郊外のオーシギーン・ウブルで鹿石を見学し、タイガへ持っていく食料を市場で買います。",
          en: "A domestic flight takes us north to Mörön (about 1.5 hours). In the afternoon we visit the deer stones at Uushigiin Övör and shop at the market for the days in the taiga." },
        [H("", "午前の国内線でムルンへ", "Morning flight to Mörön"), H("13:00", "昼食", "Lunch"), H("15:00", "鹿石（オーシギーン・ウブル）", "Deer stones at Uushigiin Övör"), H("17:00", "市場で買い出し", "Shopping at the market"), H("19:00", "夕食", "Dinner")],
        { ja: "国内線で約1時間半（車の場合は約12時間）", en: "About 1.5 hours by air (about 12 hours by road)" }, M_BLD, { ja: "ムルンのホテル", en: "Hotel in Mörön" }, { ja: "シャワー・電気", en: "Shower, power" }),
      D("tsagaannuur", { ja: "ツァガーンノール村", en: "To Tsagaannuur village" },
        { ja: "四輪駆動車で、未舗装の道を北西へ向かいます。峠を越え、川を渡って、一日がかりでタイガの入り口の村ツァガーンノールに着きます。",
          en: "By four-wheel drive north-west on dirt roads, over passes and through rivers. It takes all day to reach Tsagaannuur, the village at the edge of the taiga." },
        [H("07:00", "ホテルを出発", "Leave the hotel"), H("13:00", "途中で昼食", "Lunch on the way"), H("19:00", "ツァガーンノール村に到着", "Arrive in Tsagaannuur"), H("20:00", "夕食", "Dinner")],
        { ja: "車で10〜12時間（約280km、未舗装）", en: "10–12 hours by car (280 km, unpaved)" }, M_BLD, { ja: "村のゲストハウス", en: "Village guesthouse" }, A_FAMILY),
      D("taiga", { ja: "馬でタイガへ移動", en: "Into the taiga on horseback" },
        { ja: "ここから先は馬で進みます。荷物は荷馬に積み、川を渡ってカラマツの森へ。宿営地に近づくと、トナカイの群れが見えてきます。",
          en: "From here we ride. The bags go on packhorses, and we cross the river into the larch forest. As we reach the camp, the reindeer come into view." },
        [H("09:00", "馬で出発", "Set off on horseback"), H("12:30", "森の中で昼食", "Lunch in the forest"), H("16:00", "ツァータンの宿営地に到着（時期により前後します）", "Arrive at the Tsaatan camp (timing varies by season)"), H("19:00", "夕食", "Dinner")],
        { ja: "馬で4〜8時間", en: "4–8 hours on horseback" }, M_BLD, { ja: "テント（ツァータンの宿営地）", en: "Tent at the Tsaatan camp" }, A_NONE),
      D("taiga", { ja: "タイガでの一日", en: "A day in the taiga" },
        { ja: "朝、トナカイの乳しぼりを見せてもらい、放牧に出る群れを見送ります。日中は森を歩いたり、ご家族から暮らしの話を聞いたりして過ごします。",
          en: "In the morning we watch the reindeer being milked and the herd leaving to graze. The rest of the day is for walking in the forest and hearing from the families about life here." },
        [H("07:00", "トナカイの乳しぼりを見学", "Watch the morning milking"), H("10:00", "森を散策", "Walk in the forest"), H("13:00", "昼食", "Lunch"), H("15:00", "ご家族と過ごす", "Time with the families"), H("19:00", "夕食", "Dinner")],
        null, M_BLD, { ja: "テント（ツァータンの宿営地）", en: "Tent at the Tsaatan camp" }, A_NONE),
      D("tsagaannuur", { ja: "ツァガーンノール村へ帰着", en: "Back to Tsagaannuur" },
        { ja: "来た道を馬で戻ります。夕方、村のゲストハウスに着きます。",
          en: "We ride back the way we came, reaching the village guesthouse in the evening." },
        [H("09:00", "馬で出発", "Set off on horseback"), H("16:00", "村に到着", "Arrive in the village"), H("19:00", "夕食", "Dinner")],
        { ja: "馬で4〜8時間", en: "4–8 hours on horseback" }, M_BLD, { ja: "村のゲストハウス", en: "Village guesthouse" }, A_FAMILY),
      D("muren", { ja: "ムルンへ帰着", en: "Back to Mörön" },
        { ja: "再び一日かけて、車でムルンへ戻ります。数日ぶりに、ホテルでシャワーを浴びられます。",
          en: "Another full day's drive back to Mörön, and the first hot shower in several days." },
        [H("07:00", "村を出発", "Leave the village"), H("13:00", "途中で昼食", "Lunch on the way"), H("19:00", "ムルンに到着、夕食", "Arrive in Mörön; dinner")],
        { ja: "車で10〜12時間（約280km、未舗装）", en: "10–12 hours by car (280 km, unpaved)" }, M_BLD, { ja: "ムルンのホテル", en: "Hotel in Mörön" }, { ja: "シャワー・電気", en: "Shower, power" }),
      D("khatgal", { ja: "フブスグル湖", en: "To Lake Khövsgöl" },
        { ja: "舗装道路を北へ2時間ほど走ると、フブスグル湖の南端の村ハトガルに着きます。午後は湖畔を歩いたり、ボートに乗ったりして、ゆっくり過ごします。",
          en: "Two hours north on a paved road brings us to Khatgal at the southern tip of Lake Khövsgöl. In the afternoon you can walk the shore or take a boat out." },
        [H("09:00", "ホテルを出発", "Leave the hotel"), H("11:00", "ハトガルに到着", "Arrive in Khatgal"), H("13:00", "昼食", "Lunch"), H("15:00", "湖畔を散策（乗馬やボートはご希望に応じて）", "Walk along the shore (riding or a boat trip on request)"), H("19:00", "夕食", "Dinner")],
        { ja: "車で2時間ほど（約100km）", en: "About 2 hours by car (100 km)" }, M_BLD, { ja: "湖畔のツーリストキャンプ（ゲル）", en: "Lakeside ger camp" }, A_CAMP),
      D("khatgal", { ja: "湖畔の朝とウランバートル帰着", en: "A morning at the lake, then Ulaanbaatar" },
        { ja: "午前中は湖畔で過ごします。昼食後にムルンへ戻り、国内線でウランバートルへ向かいます。",
          en: "A last morning by the lake. After lunch we drive to Mörön for the flight back to Ulaanbaatar." },
        [H("07:00", "朝のヨガ（希望者）", "Morning yoga (optional)"), H("12:00", "昼食後、ムルンへ", "Lunch, then drive to Mörön"), H("", "夕方の国内線でウランバートルへ", "Evening flight to Ulaanbaatar"), H("", "ホテルに到着", "Arrive at the hotel")],
        { ja: "車で2時間ほど、国内線で約1時間半", en: "About 2 hours by car, then 1.5 hours by air" }, M_BLD, UB_HOTEL, A_HOTEL, "ub"),
      DEPART()
    ]
  },

  {
    id: "horse", sample: true, region: "central",
    title: { ja: "馬で行く 八つの湖とオルホン渓谷 8日間", en: "By horse to the Eight Lakes: Orkhon Valley, 8 days" },
    days: 8, months: [6, 7, 8, 9], season: { ja: "6〜9月", en: "Jun–Sep" },
    level: { ja: "体力が必要", en: "Demanding" }, stays: { ja: "ホテル2泊・ゲル3泊・テント2泊", en: "2 nights hotel, 3 nights ger, 2 nights tent" },
    img: "images/horse-saddled.jpg", imgPos: "50% 55%",
    lede: {
      ja: "オルホンの滝から、車では行けない山あいの湖「ナイマン・ノール（八つの湖）」へ。荷物を荷馬に積み、3日間かけて馬で往復します。夜は湖のほとりにテントを張ります。",
      en: "From Orkhon Waterfall to Naiman Nuur, the Eight Lakes, high in the hills where no road goes. With the bags on packhorses, we ride there and back over three days, camping beside the water."
    },
    highlights: ["horse", "lake", "camp", "ger"],
    picks: { areas: ["central"], acts: ["trek", "gerstay"] },
    route: ["ub", "kharkhorin", "orkhon", "naiman", "orkhon", "ub"],
    sights: [
      { img: "images/horse-pack.jpg", title: { ja: "3日間の馬の旅", en: "Three days on horseback" },
        text: { ja: "遊牧民の馬方と一緒に、1日4〜6時間進みます。テントや食料は荷馬が運びます。", en: "Four to six hours a day in the saddle with local horsemen. Packhorses carry the tents and food." } },
      { img: "images/horse-lake.jpg", title: { ja: "ナイマン・ノール（八つの湖）", en: "Naiman Nuur, the Eight Lakes" },
        text: { ja: "火山の噴火でできた、標高約2,400mの湖の集まりです。車の道がなく、馬か徒歩でしか行けません。", en: "A cluster of volcanic lakes at about 2,400 metres. With no road, the only way in is on horseback or on foot." } },
      { img: "images/central-orkhonfall.jpg", title: { ja: "オルホンの滝", en: "Orkhon Waterfall" },
        text: { ja: "馬の旅の出発地です。溶岩台地を流れてきた川が、高さ約20mの滝になって落ちています。", en: "The ride starts here, where a river crossing an old lava field drops about 20 metres." } },
      { img: "images/central-erdenezuu.jpg", title: { ja: "エルデネ・ゾー寺院", en: "Erdene Zuu Monastery" },
        text: { ja: "行きに立ち寄る古都カラコルムの寺院です。仏塔が並ぶ白い外壁が、草原の中に続きます。", en: "The monastery at Kharkhorin, visited on the way out, behind its white wall of stupas." } }
    ],
    forWhom: [
      { ja: "馬に乗って旅をしてみたい方", en: "Anyone who wants to travel on horseback" },
      { ja: "キャンプが好きな方", en: "People who enjoy camping" },
      { ja: "乗馬の経験がある方（はじめての方には、距離を短くしたプランをご提案します）", en: "Riders with some experience (for beginners we suggest a shorter route)" }
    ],
    levelNote: { ja: "馬に乗る時間は1日4〜6時間です。モンゴルの馬は小柄ですが、山道の上り下りがあります。湖での2泊はテント泊で、シャワーはありません。", en: "Four to six hours of riding a day. Mongolian horses are small, but the trail climbs and descends. The two nights at the lakes are in tents, without showers." },
    arrange: [
      { label: { ja: "短縮", en: "Shorter" }, text: { ja: "湖までは行かず、オルホン渓谷を1〜2日だけ馬で回るプランにできます。", en: "Ride in the Orkhon Valley for a day or two without going as far as the lakes." } },
      { label: { ja: "延長", en: "Longer" }, text: { ja: "湖のほとりで休みの日を1日入れると、体が楽になります。帰りにツェンケル温泉に寄ることもできます。", en: "Add a rest day at the lakes, or stop at Tsenkher Hot Springs on the way back." } },
      { label: { ja: "組み合わせ", en: "Combine" }, text: { ja: "馬の旅は、フブスグル湖やテレルジでもご案内しています。", en: "Horse treks can also be arranged at Lake Khövsgöl or in Terelj." } }
    ],
    pack: [
      { ja: "乗馬用の長ズボン（伸びる素材のもの）", en: "Long, stretchy trousers for riding" },
      { ja: "足首まである靴", en: "Ankle-high boots" },
      { ja: "雨具と防寒着（標高が高く、夏でも夜は冷えます）", en: "Waterproofs and warm layers (it's high, and cold at night even in summer)" },
      { ja: "寝袋（お持ちでない場合はご相談ください）", en: "A sleeping bag (ask us if you don't have one)" },
      { ja: "日焼け止め・帽子・手袋", en: "Sunscreen, hat and gloves" }
    ],
    price: null,
    days_: [
      ARRIVE(),
      D("kharkhorin", { ja: "古都カラコルム", en: "To Kharkhorin" },
        { ja: "舗装道路を西へ走り、古都カラコルム（現在のハラホリン）へ向かいます。午後、エルデネ・ゾー寺院を見学します。",
          en: "West on a paved road to Kharkhorin, the old capital, with an afternoon visit to Erdene Zuu Monastery." },
        [H("08:00", "ホテルを出発", "Leave the hotel"), H("12:30", "途中で昼食", "Lunch on the way"), H("15:30", "エルデネ・ゾー寺院", "Erdene Zuu Monastery"), H("19:00", "夕食", "Dinner")],
        { ja: "車で6〜7時間（約360km）", en: "6–7 hours by car (360 km)" }, M_BLD, CAMP, A_CAMP),
      D("orkhon", { ja: "オルホンの滝と試し乗り", en: "Orkhon Waterfall and a trial ride" },
        { ja: "オルホン渓谷を上流へ走り、滝の近くに住む遊牧民のご家族を訪ねます。馬方と顔を合わせ、自分の乗る馬を決めて、1〜2時間ほど試し乗りをします。",
          en: "We drive up the Orkhon Valley to a herder family near the waterfall, meet the horsemen, choose horses and go for a trial ride of an hour or two." },
        [H("09:00", "キャンプを出発", "Leave camp"), H("13:00", "到着、昼食", "Arrive; lunch"), H("15:00", "オルホンの滝", "Orkhon Waterfall"), H("16:30", "馬を選び、試し乗り", "Choose horses; trial ride"), H("19:30", "夕食", "Dinner")],
        { ja: "車で3〜4時間（約120km、後半は未舗装）", en: "3–4 hours by car (120 km, partly unpaved)" }, M_BLD, FAMILY, A_FAMILY),
      D("naiman", { ja: "馬で八つの湖へ出発", en: "Riding to the Eight Lakes" },
        { ja: "馬に乗って出発します。森と草原の谷をさかのぼり、峠を越えると、最初の湖が見えてきます。湖のほとりにテントを張ります。",
          en: "We set off on horseback up a valley of forest and meadow. Beyond the pass the first lake appears, and we pitch the tents on its shore." },
        [H("09:00", "馬で出発", "Set off on horseback"), H("12:30", "川のそばで昼食", "Lunch by the river"), H("17:00", "湖のほとりに到着、テントを設営", "Reach the lake; set up camp"), H("19:30", "夕食", "Dinner")],
        { ja: "馬で5〜6時間（約25km）", en: "5–6 hours on horseback (25 km)" }, M_BLD, { ja: "テント", en: "Tent" }, A_NONE),
      D("naiman", { ja: "湖めぐり", en: "Around the lakes" },
        { ja: "荷物をキャンプに置いて、身軽に湖から湖へ馬で回ります。いちばん大きなシレート湖のほとりで昼食をとります。",
          en: "Leaving the bags at camp, we ride from lake to lake and stop for lunch beside Shireet, the largest." },
        [H("09:30", "馬で出発", "Set off on horseback"), H("12:30", "シレート湖で昼食", "Lunch at Shireet Lake"), H("16:00", "キャンプに戻る", "Back at camp"), H("19:00", "夕食", "Dinner")],
        { ja: "馬で4〜5時間", en: "4–5 hours on horseback" }, M_BLD, { ja: "テント", en: "Tent" }, A_NONE),
      D("orkhon", { ja: "オルホンの滝へ帰着", en: "Back to the waterfall" },
        { ja: "谷を下って、滝の近くに住むご家族のもとへ戻ります。3日間をともにした馬と馬方に、お別れをします。",
          en: "Down the valley to the family near the waterfall, where we say goodbye to the horses and horsemen of the last three days." },
        [H("09:00", "馬で出発", "Set off on horseback"), H("12:30", "昼食", "Lunch"), H("16:30", "到着", "Arrive"), H("19:30", "夕食", "Dinner")],
        { ja: "馬で5〜6時間（約25km）", en: "5–6 hours on horseback (25 km)" }, M_BLD, FAMILY, A_FAMILY),
      D("ub", { ja: "ウランバートルへ帰着", en: "Back to Ulaanbaatar" },
        { ja: "車でウランバートルへ戻ります。途中、エルセン・タサルハイの砂丘で休憩します。",
          en: "A long drive back to Ulaanbaatar, with a break at the Elsen Tasarkhai dunes." },
        [H("08:00", "ゲルを出発", "Leave the ger"), H("13:00", "エルセン・タサルハイで昼食", "Lunch at Elsen Tasarkhai"), H("19:00", "ウランバートルに到着", "Arrive in Ulaanbaatar")],
        { ja: "車で8〜9時間（約480km）", en: "8–9 hours by car (480 km)" }, M_BLD, UB_HOTEL, A_HOTEL),
      DEPART()
    ]
  },

  {
    id: "volunteer", sample: true, region: "near",
    title: { ja: "ボランティアと草原の6日間", en: "Volunteering and the steppe: 6 days" },
    days: 6, months: [4, 5, 6, 7, 8, 9, 10], season: { ja: "4〜10月", en: "Apr–Oct" },
    level: { ja: "やさしい", en: "Easy" }, stays: { ja: "ホテル3泊・ゲル2泊", en: "3 nights hotel, 2 nights ger" },
    img: "images/near-ger.jpg", imgPos: "50% 60%",
    lede: {
      ja: "前半の2日間は、アノカが運営するNGOで、子どもたちへの環境教育や植林などの活動に参加します。後半はテレルジ国立公園に移り、遊牧民のご家族のゲルに泊まります。学生のグループにもおすすめのプランです。",
      en: "Spend the first two days with the NGO Anoka runs, joining environmental education sessions with children or tree planting. Then move out to Terelj National Park to stay with a herder family. The plan also suits student groups."
    },
    highlights: ["volunteer", "ger", "horse", "yoga"],
    picks: { areas: ["near"], acts: ["volunteer", "ride", "gerstay", "yoga"] },
    route: ["ub", "terelj", "ub"],
    sights: [
      { img: "images/ub-gandan.jpg", title: { ja: "ウランバートルでの活動", en: "Two days in Ulaanbaatar" },
        text: { ja: "アノカが運営するNGOの活動に、2日間参加します。学校での環境教育や、植林などの屋外活動が中心です。", en: "Two days with the NGO Anoka runs, mostly environmental education in schools and outdoor work such as tree planting." } },
      { img: "images/near-ger.jpg", title: { ja: "遊牧民のゲルでの宿泊", en: "A stay with a herder family" },
        text: { ja: "活動のあとは、テレルジ国立公園で遊牧民のご家族のゲルに2泊します。", en: "After the volunteer days you spend two nights in a herder family's ger in Terelj National Park." } },
      { img: "images/near-terelj.jpg", title: { ja: "草原での乗馬", en: "Riding on the steppe" },
        text: { ja: "川沿いの草原を、馬に乗って進みます。はじめての方は、現地スタッフが手綱を引きます。", en: "A ride along the river meadows. For beginners, a handler leads the horse." } }
    ],
    forWhom: [
      { ja: "観光だけでなく、現地の人と一緒に活動したい方", en: "Travellers who want to work alongside local people as well as see the sights" },
      { ja: "学生のグループ、ゼミやサークルの研修旅行", en: "Student groups and study trips" },
      { ja: "ボランティアの受け入れ先を自分で探すのが難しい方", en: "Anyone who would struggle to find a volunteer placement on their own" }
    ],
    levelNote: { ja: "活動は、屋外での軽い作業や子どもたちとの交流が中心です。特別な技術は必要ありません。", en: "The work is light outdoor tasks and time with children. No special skills are needed." },
    notes: [
      { ja: "活動の内容は時期によって変わります（植林は主に春と秋です）。くわしくは、ご相談の際にお知らせします。", en: "Activities vary with the season (tree planting is mainly in spring and autumn). We'll give you the details when you get in touch." },
      { ja: "18歳未満の方は、保護者の同意が必要です。", en: "Anyone under 18 needs a parent or guardian's consent." }
    ],
    arrange: [
      { label: { ja: "短縮", en: "Shorter" }, text: { ja: "活動を1日にすると、5日間になります。", en: "One volunteer day instead of two makes a five-day trip." } },
      { label: { ja: "延長", en: "Longer" }, text: { ja: "活動の日数を増やしたり、ホスタイ国立公園を加えたりできます。", en: "Add more volunteer days, or a visit to Khustai National Park." } },
      { label: { ja: "組み合わせ", en: "Combine" }, text: { ja: "ゴビ砂漠や中央モンゴルのプランの前後に、活動の日を1〜2日加えられます。", en: "A day or two of volunteering fits before or after a Gobi or central Mongolia trip." } }
    ],
    pack: [
      { ja: "汚れてもよい服と靴、軍手", en: "Clothes and shoes you don't mind getting dirty, and work gloves" },
      { ja: "重ね着できる服", en: "Layers" },
      { ja: "日焼け止め・帽子", en: "Sunscreen and a hat" },
      { ja: "水筒", en: "A water bottle" }
    ],
    price: null,
    days_: [
      ARRIVE(),
      D("ub", { ja: "NGOでの活動（1日目）", en: "Volunteering, day one" },
        { ja: "アノカが運営するNGOの活動に参加します。学校での環境教育の授業を手伝ったり、子どもたちと一緒にワークショップをしたりします。",
          en: "We join the NGO Anoka runs, helping with environmental education classes in a school or running a workshop with the children." },
        [H("09:30", "活動の説明", "Introduction to the work"), H("10:30", "活動（午前）", "Morning session"), H("12:30", "昼食", "Lunch"), H("14:00", "活動（午後）", "Afternoon session"), H("18:30", "夕食", "Dinner")],
        null, M_BLD, UB_HOTEL, A_HOTEL),
      D("ub", { ja: "NGOでの活動（2日目）", en: "Volunteering, day two" },
        { ja: "2日目は、植林や清掃など屋外での活動が中心です。夕方、2日間の活動をふり返ります。",
          en: "The second day is mostly outdoor work such as tree planting or a clean-up. In the late afternoon we look back over the two days together." },
        [H("09:30", "活動（午前）", "Morning session"), H("12:30", "昼食", "Lunch"), H("14:00", "活動（午後）", "Afternoon session"), H("16:30", "ふり返り", "Review of the two days"), H("18:30", "夕食", "Dinner")],
        null, M_BLD, UB_HOTEL, A_HOTEL),
      D("terelj", { ja: "テレルジ国立公園", en: "To Terelj National Park" },
        { ja: "朝、車で東へ向かいます。チンギス・ハーン騎馬像に立ち寄ってから、テレルジ国立公園へ。午後は亀石を見て、夕方、遊牧民のご家族のゲルに到着します。",
          en: "We drive east in the morning, stopping at the Chinggis Khaan statue before entering Terelj National Park. After seeing Turtle Rock we reach the herder family's ger by evening." },
        [H("09:00", "ホテルを出発", "Leave the hotel"), H("10:30", "チンギス・ハーン騎馬像", "Chinggis Khaan Equestrian Statue"), H("13:00", "昼食", "Lunch"), H("14:30", "亀石", "Turtle Rock"), H("16:30", "遊牧民のゲルに到着", "Arrive at the herder family's ger"), H("19:00", "夕食", "Dinner")],
        { ja: "車で合計2時間半ほど（約90km）", en: "About 2.5 hours by car in total (90 km)" }, M_BLD, FAMILY, A_FAMILY),
      D("terelj", { ja: "草原での一日", en: "A day on the steppe" },
        { ja: "午前は馬に乗って、川沿いの草原を進みます。午後はご家族と一緒に料理を作ります。",
          en: "A morning ride along the river, and an afternoon cooking with the family." },
        [H("07:00", "朝のヨガ（希望者）", "Morning yoga (optional)"), H("10:00", "乗馬（約2時間）", "Horse ride (about 2 hours)"), H("13:00", "昼食", "Lunch"), H("16:00", "ご家族と料理づくり", "Cooking with the family"), H("19:00", "夕食", "Dinner")],
        null, M_BLD, FAMILY, A_FAMILY),
      D("ub", { ja: "ウランバートルで解散", en: "Back to Ulaanbaatar" },
        { ja: "朝食後にゲルを出発し、昼前にウランバートルに戻って解散です。",
          en: "We leave the ger after breakfast and reach Ulaanbaatar before midday, where the trip ends." },
        [H("09:00", "ゲルを出発", "Leave the ger"), H("11:00", "ウランバートルに到着、解散", "Arrive in Ulaanbaatar; trip ends")],
        { ja: "車で2時間ほど（約70km）", en: "About 2 hours by car (70 km)" }, M_B, null, null)
    ]
  },

  {
    id: "nomad", sample: true, region: "free", free: true,
    title: { ja: "ノープラン・ノマド 行き先未定の7日間", en: "No-Plan Nomad: 7 days, destination undecided" },
    days: 7, months: [6, 7, 8, 9], season: { ja: "6〜9月", en: "Jun–Sep" },
    level: { ja: "体力が必要", en: "Demanding" }, stays: { ja: "ホテル1泊・テントかゲル5泊", en: "1 night hotel, 5 nights tent or ger" },
    img: "images/nomad-offroad.jpg", imgPos: "50% 60%",
    lede: {
      ja: "車に鍋と食料を積んで、ウランバートルを出発します。決まっているのは、出発する日と帰る日だけ。その日行きたい場所をみんなで決めて、オフロードをどんどん進みます。夜は星空の下で火を囲み、寒さに震えながら語り合います。でこぼこ道でおしりが痛くなるのも、きっと一生の思い出になります。",
      en: "We load a cooking pot and food into the car and leave Ulaanbaatar. Only the start and end dates are fixed. Each day we decide together where we want to go and head off-road to get there. At night we sit round a fire under the stars, shivering and talking. Even the sore backside from the bumpy tracks is something you'll remember for life."
    },
    highlights: ["offroad", "fire", "stars", "camp", "ger"],
    picks: { areas: [], acts: ["stars", "gerstay"] },
    route: ["ub"],
    ways: [
      { name: { ja: "西へ", en: "West" }, text: { ja: "砂丘のエルセン・タサルハイ、古都カラコルム、オルホン渓谷", en: "The Elsen Tasarkhai dunes, Kharkhorin and the Orkhon Valley" }, route: ["ub", "elsen", "kharkhorin", "orkhon", "ugii", "ub"] },
      { name: { ja: "南へ", en: "South" }, text: { ja: "岩山のバガ・ガズリン・チョロー、白い断崖ツァガーン・スヴァルガ", en: "The rocks of Baga Gazriin Chuluu and the white cliffs of Tsagaan Suvarga" }, route: ["ub", "baga", "tsagaan", "ub"] },
      { name: { ja: "どこでもない場所へ", en: "Nowhere in particular" }, text: { ja: "走っていて気に入った草原や川のほとりに、そのままテントを張る", en: "Pitch the tents wherever we like the look of, on the steppe or by a river" } }
    ],
    sights: [
      { img: "images/nomad-track.jpg", title: { ja: "その日に決める行き先", en: "Deciding the day's route in the morning" },
        text: { ja: "朝ごはんを食べながら、その日に行きたい場所を話し合います。気に入った場所があれば、もう1泊してもかまいません。", en: "Over breakfast we talk about where we feel like going. If we like a place, we can stay another night." } },
      { img: "images/nomad-offroad.jpg", title: { ja: "オフロードの移動", en: "Driving off-road" },
        text: { ja: "舗装道路を離れて、草原の道をどんどん進みます。車はかなり揺れるので、おしりが痛くなります。", en: "We leave the paved road and follow tracks across the steppe. It's a very bumpy ride, and you will feel it." } },
      { img: "images/nomad-fire.jpg", title: { ja: "焚き火を囲む夜", en: "Evenings round the fire" },
        text: { ja: "積んできた鍋で夕食を作り、火を囲んで食べます。夏でも夜は冷え込むので、上着を着込んで、星空の下でゆっくり話します。", en: "We cook dinner in the pot we've brought and eat round the fire. Nights are cold even in summer, so we wrap up and talk under the stars." } },
      { img: "images/nomad-camp.jpg", title: { ja: "テントかゲルでの宿泊", en: "A tent or a ger" },
        text: { ja: "草原にテントを張って眠ります。近くに遊牧民のゲルがあれば、泊めてもらえるかアノカが聞いてみます。", en: "We sleep in tents on the steppe. If there's a herder family nearby, Anoka will ask whether they can put us up." } }
    ],
    forWhom: [
      { ja: "予定を決めずに旅をしてみたい方", en: "Anyone who wants to travel without a schedule" },
      { ja: "車の揺れや寒さ、シャワーのない日も楽しめる方", en: "People who can enjoy bumpy roads, cold nights and days without a shower" },
      { ja: "仲間と一生の思い出を作りたい方", en: "Friends who want a trip they'll remember for life" }
    ],
    levelNote: { ja: "未舗装の道を長い時間走り、テントで眠る日が続きます。途中でシャワーは浴びられません。夏でも夜は10℃前後まで下がり、9月は氷点下まで冷え込む日もあります。", en: "Long hours on rough tracks and several nights in a tent, with no showers on the way. Nights drop to around 10°C even in summer, and can fall below freezing in September." },
    notes: [
      { ja: "行き先は自由ですが、天候や道路の状況によっては、アノカとドライバーの判断で変更することがあります。", en: "You choose where to go, but Anoka and the driver may change the route because of weather or road conditions." },
      { ja: "国境に近い地域に入るには許可証が必要です。行ってみたい方は、ご相談の際にお知らせください。", en: "Areas near the border require a permit. If you'd like to go to one, tell us when you get in touch." },
      { ja: "風が強い日や空気が乾いている日、火の使用が禁止されている場所では、焚き火はできません。", en: "We can't light a fire in strong wind, in very dry conditions or where fires are not allowed." },
      { ja: "電波の届かない場所が多くあります。ご家族には、出発前に旅の日程をお伝えください。", en: "There are long stretches with no signal. Let your family know your dates before we set off." }
    ],
    arrange: [
      { label: { ja: "短縮", en: "Shorter" }, text: { ja: "テントかゲルでの宿泊を3泊にすると、5日間になります。", en: "Three nights out instead of five makes a five-day trip." } },
      { label: { ja: "延長", en: "Longer" }, text: { ja: "フブスグル湖やゴビ砂漠の奥まで車で行きたい場合は、10日間ほどあると安心です。", en: "To drive as far as Lake Khövsgöl or deep into the Gobi, allow about ten days." } },
      { label: { ja: "宿の変更", en: "Comfort" }, text: { ja: "途中の1泊をツーリストキャンプにすると、シャワーを浴びられます。", en: "Make one night a tourist ger camp and you can have a shower." } }
    ],
    pack: [
      { ja: "寝袋（お持ちでない場合はご相談ください）", en: "A sleeping bag (ask us if you don't have one)" },
      { ja: "防寒着（ダウンやフリース）、手袋、ニット帽", en: "Warm layers (down or fleece), gloves and a woolly hat" },
      { ja: "車で使うクッション", en: "A cushion for the car" },
      { ja: "酔い止め", en: "Motion-sickness medicine" },
      { ja: "ヘッドライト、モバイルバッテリー", en: "A head torch and a power bank" },
      { ja: "ウェットティッシュ", en: "Wet wipes" }
    ],
    price: null,
    daysLead: { ja: "決まっているのは、出発する日と帰る日だけです。3日目から6日目は、1日の過ごし方の一例を載せています。", en: "Only the start and end dates are fixed. For days 3 to 6, this is an example of how a day might go." },
    days_: [
      D("ub", { ja: "ウランバートル到着と買い出し", en: "Arrive in Ulaanbaatar and stock up" },
        { ja: "ウランバートルで合流し、市内のホテルへ向かいます。夕方、市場やスーパーで1週間分の食料と水を買い込みます。到着が遅い場合は、買い出しを2日目の朝にします。",
          en: "We meet in Ulaanbaatar and check in to your hotel. In the late afternoon we buy a week's food and water at a market or supermarket. If you arrive late, we do the shopping on the morning of day 2." },
        [H("", "ウランバートルに到着、ホテルにチェックイン", "Arrive in Ulaanbaatar and check in"), H("16:00", "食料と水の買い出し", "Shopping for food and water"), H("19:00", "夕食、持ち物の確認", "Dinner and a kit check")],
        null, M_D, UB_HOTEL, A_HOTEL),
      D("free", { ja: "ウランバートル出発", en: "Leaving Ulaanbaatar" },
        { ja: "車に鍋、食料、テントを積んで出発します。どの方角へ向かうかは、この日の朝に決めます。舗装道路を離れたら、そこから先はオフロードです。",
          en: "We load the pot, food and tents and set off. Which direction we take is decided that morning. Once we leave the paved road, it's tracks from there on." },
        [H("08:30", "行き先を決めて、荷物を積み込む", "Choose a direction and load the car"), H("10:00", "ウランバートルを出発", "Leave Ulaanbaatar"), H("13:00", "途中で昼食", "Lunch on the way"), H("17:00", "泊まる場所を決めて、テントを設営", "Pick a spot and pitch the tents"), H("19:00", "鍋で夕食、焚き火", "Dinner from the pot, by the fire")],
        { ja: "行き先による（1日4〜8時間ほど）", en: "Depends where we go (about 4–8 hours a day)" }, M_BLD, NOMAD_STAY, A_NONE),
      SPAN(4, D("free", { ja: "行き先未定", en: "Destination undecided" },
        { ja: "毎朝、その日に行きたい場所をみんなで決めて出発します。湖を見つけたら寄り道をして、気に入った場所にテントを張ります。遊牧民のゲルにお邪魔する日もあります。6日目は、翌日の午後までにウランバートルへ戻れる場所に泊まります。",
          en: "Every morning we decide together where to go, then set off. If we spot a lake we stop, and we pitch the tents wherever we like. Some days we may visit a herder family in their ger. On day 6 we stay somewhere within reach of Ulaanbaatar for the next afternoon." },
        [H("08:00", "朝食、その日の行き先を相談", "Breakfast; decide where to go"), H("09:30", "出発、オフロードを走る", "Set off along the tracks"), H("13:00", "草原で昼食", "Lunch on the steppe"), H("17:00", "泊まる場所を決めて、テントを設営", "Pick a spot and pitch the tents"), H("19:00", "鍋で夕食", "Dinner from the pot"), H("21:00", "焚き火を囲んで、星空の下で話す", "Round the fire, talking under the stars")],
        { ja: "行き先による（1日4〜8時間ほど）", en: "Depends where we go (about 4–8 hours a day)" }, M_BLD, NOMAD_STAY, A_NONE)),
      D("ub", { ja: "ウランバートルで解散", en: "Back to Ulaanbaatar" },
        { ja: "朝、テントを片づけてウランバートルへ向かい、午後に着いて解散です。道路の状況で到着が遅れることがあるため、帰りの便は翌日以降をおすすめします。",
          en: "We pack up the tents and drive back to Ulaanbaatar, where the trip ends in the afternoon. Road conditions can delay us, so please book your flight home for the next day or later." },
        [H("08:00", "朝食、テントの片づけ", "Breakfast; pack up the tents"), H("09:30", "ウランバートルへ出発", "Set off for Ulaanbaatar"), H("12:30", "途中で昼食", "Lunch on the way"), H("16:00", "ウランバートルに到着、解散", "Arrive in Ulaanbaatar; trip ends")],
        { ja: "行き先による", en: "Depends where we are" }, M_BL, null, null)
    ]
  }
];

window.BST_SEASONS = [
  { id: "winter", months: [2, 3], label: { ja: "2〜3月", en: "Feb–Mar" }, name: { ja: "冬", en: "Winter" },
    temp: { ja: "−25〜0℃", en: "−25 to 0°C" },
    text: { ja: "一面の雪景色と、凍った湖。3月上旬には、フブスグル湖の上で氷祭りが開かれます。氷上でのアクティビティがおすすめです。北の地域でより冬らしさを感じることができます。", en: "Snow everywhere and frozen lakes. In early March an ice festival is held on frozen Lake Khövsgöl, and activities on the ice are well worth trying. The north is where winter feels most like winter." } },
  { id: "spring", months: [4, 5], label: { ja: "4〜5月", en: "Apr–May" }, name: { ja: "春", en: "Spring" },
    temp: { ja: "−5〜18℃", en: "−5 to 18°C" },
    text: { ja: "雪がとけ、家畜の子どもが生まれる季節です。まだ肌寒いですが、観光シーズンより少し早いため、お安くツアーに参加していただけると思います。", en: "The snow melts and the young animals are born. It's still chilly, but as it's just before the main season, trips are likely to cost less." } },
  { id: "summer", months: [6, 7, 8], label: { ja: "6〜8月", en: "Jun–Aug" }, name: { ja: "夏", en: "Summer" },
    temp: { ja: "10〜25℃", en: "10 to 25°C" },
    text: { ja: "草原の緑がいちばん濃くなる、旅のベストシーズンです。7月11〜13日には、国をあげての祭典ナーダムが開かれます。", en: "The steppe at its greenest and the best time to travel. Naadam, the national festival, runs from 11 to 13 July." } },
  { id: "autumn", months: [9, 10], label: { ja: "9〜10月", en: "Sep–Oct" }, name: { ja: "秋", en: "Autumn" },
    temp: { ja: "−7〜17℃", en: "−7 to 17°C" },
    text: { ja: "カラマツが黄金色に色づき、旅行者が減って静かになります。10月に入ると、朝晩は氷点下まで冷え込みます。冬へと備える人々の暮らしが垣間見えます。", en: "The larches turn gold and the visitors thin out. By October, mornings and evenings are below freezing, and you'll see people getting ready for winter." } }
];

window.BST_FAQ = {
  cats: [
    { id: "plan", ja: "プラン・料金", en: "Plans & prices" },
    { id: "booking", ja: "お申し込み", en: "Booking" },
    { id: "arrival", ja: "渡航・集合", en: "Getting there" },
    { id: "trip", ja: "現地での滞在", en: "On the trip" },
    { id: "safety", ja: "健康・安全", en: "Health & safety" },
    { id: "volunteer", ja: "ボランティア", en: "Volunteering" }
  ],
  items: [
    { c: "plan",
      q: { ja: "決まったツアーはありますか？", en: "Do you run fixed tours?" },
      a: { ja: "ありません。すべてオーダーメイドです。サイトに掲載しているモデルプランは一例で、行き先・日数・宿はご希望に合わせて変えられます。",
           en: "No. Every trip is custom-made. The sample itineraries on this site are examples, and the places, length and accommodation can all be changed." } },
    { c: "plan",
      q: { ja: "行き先が決まっていなくても相談できますか？", en: "Can I ask before I've decided where to go?" },
      a: { ja: "はい。「夏に1週間ほど」といった内容でもかまいません。ご希望をうかがいながら、アノカがプランをご提案します。",
           en: "Yes. Something like “about a week in summer” is enough to start with. Anoka will suggest a plan as she learns what you're looking for." } },
    { c: "plan",
      q: { ja: "相談したら、申し込まなければいけませんか？", en: "If I ask, am I committed to booking?" },
      a: { ja: "いいえ。ご相談とお見積もりは無料です。プランとお見積もりをご覧になってから、ご検討ください。",
           en: "No. Asking and getting a quote are free. Please decide once you've seen the plan and the price." } },
    { c: "plan",
      q: { ja: "何名から申し込めますか？", en: "How many people do we need?" },
      a: { ja: "1名から40名までご案内しています。",
           en: "We take anyone from solo travellers to groups of 40." } },
    { c: "plan",
      q: { ja: "料金はどのくらいですか？", en: "How much does a trip cost?" },
      a: { ja: "行き先・日数・人数・時期によって変わるため、ご希望をうかがったうえでお見積もりします。人数が多いほど、お一人あたりの料金は下がります。",
           en: "It depends on the places, length, group size and season, so we quote once we know what you'd like. The larger the group, the lower the price per person." } },
    { c: "plan",
      q: { ja: "学生割引はありますか？", en: "Is there a student discount?" },
      a: { ja: "あります。大学生・高校生の方は、割引料金でご案内します。",
           en: "Yes. University and high school students travel at a reduced rate." } },
    { c: "booking",
      q: { ja: "申し込みと支払いはどのようにしますか？", en: "How do I book and pay?" },
      a: { ja: "プランが決まりましたら、お申し込みとお支払いの方法をご案内します。",
           en: "Once your plan is settled, we'll explain how to book and pay." } },
    { c: "booking",
      q: { ja: "料金には何が含まれますか？", en: "What does the price include?" },
      a: { ja: "プランによって異なるため、お見積もりの際に内訳をお知らせします。国際線の航空券と海外旅行保険は含まれません。",
           en: "It varies by plan, so we itemise it with your quote. International flights and travel insurance are not included." } },
    { c: "booking",
      q: { ja: "キャンセルはできますか？", en: "Can I cancel?" },
      a: { ja: "キャンセルの条件は、お申し込みの際にご案内します。",
           en: "We'll explain the cancellation terms when you book." } },
    { c: "arrival",
      q: { ja: "ビザは必要ですか？", en: "Do I need a visa?" },
      a: { ja: "日本国籍の方は、30日以内の滞在であればビザは不要です。条件は変わることがありますので、ご出発前に在日モンゴル国大使館の案内をご確認ください。",
           en: "Many nationalities can visit visa-free for a limited stay, but the rules change. Please check with your nearest Mongolian embassy before booking flights." } },
    { c: "arrival",
      q: { ja: "モンゴルへはどのように行きますか？", en: "How do I get to Mongolia?" },
      a: { ja: "ウランバートル近郊のチンギスハーン国際空港をご利用ください。成田空港などから、直行便で約5時間半です。航空券は各自でご手配ください。",
           en: "Fly into Chinggis Khaan International Airport near Ulaanbaatar. Please book your own flights; we're happy to suggest arrival and departure times that suit the plan." } },
    { c: "arrival",
      q: { ja: "集合と解散の場所はどこですか？", en: "Where do trips start and end?" },
      a: { ja: "どのプランも、ウランバートルで集合・解散します。空港への送迎をご希望の場合は、ご相談ください。",
           en: "Every trip starts and ends in Ulaanbaatar. If you'd like airport transfers, please ask." } },
    { c: "trip",
      q: { ja: "英語が話せなくても参加できますか？", en: "What language is the trip in?" },
      a: { ja: "現地ではアノカが英語でご案内します。日本語通訳の同行をご希望の場合は、ご相談ください。ご出発前のご相談は、日本語でお受けします。現地滞在中も日本人スタッフへの相談が可能です。",
           en: "Anoka guides in English. A Japanese interpreter can be arranged on request, and we answer questions in English or Japanese before you travel. You can also contact our Japanese staff during the trip." } },
    { c: "trip",
      q: { ja: "車での移動時間はどのくらいですか？", en: "How long are the drives?" },
      a: { ja: "モンゴルは見どころが離れているため、行き先によっては1日に5〜8時間ほど車で移動します。モデルプランのページに、日ごとの移動時間の目安を載せています。",
           en: "Places in Mongolia are far apart, so some days involve 5–8 hours on the road. Each sample itinerary shows the driving time day by day." } },
    { c: "trip",
      q: { ja: "どのようなところに泊まりますか？", en: "Where will we stay?" },
      a: { ja: "主に、旅行者向けのゲルに泊まれるツーリストキャンプを利用します。プランによっては、遊牧民のご家族のゲルやホテルに泊まる日もあります。宿のご希望もうかがいます。",
           en: "Mostly in tourist ger camps, with some nights in a herder family's ger or a hotel depending on the plan. Tell us if you have preferences." } },
    { c: "trip",
      q: { ja: "シャワーやトイレはありますか？", en: "Are there showers and toilets?" },
      a: { ja: "ツーリストキャンプには、共用のシャワーとトイレがあります。遊牧民のゲルやテントに泊まる日は、シャワーがありません。",
           en: "Tourist ger camps have shared showers and toilets. On nights in a herder's ger or a tent, there is no shower." } },
    { c: "trip",
      q: { ja: "ヴィーガン・ベジタリアンの食事に対応していますか？", en: "Can you cater for vegans and vegetarians?" },
      a: { ja: "はい。アノカ自身がヴィーガンですので、ヴィーガン・ベジタリアンの食事をご用意できます。",
           en: "Yes. Anoka is vegan herself, so vegan and vegetarian meals are no problem." } },
    { c: "trip",
      q: { ja: "携帯電話やインターネットは使えますか？", en: "Will my phone work?" },
      a: { ja: "ウランバートルでは問題なく使えます。地方では、電波の届かない場所が多くあります。",
           en: "In Ulaanbaatar, yes. In the countryside there are long stretches with no signal." } },
    { c: "trip",
      q: { ja: "持ち物は何が必要ですか？", en: "What should I pack?" },
      a: { ja: "パスポート、現金とクレジットカード、重ね着できる服（夏でも朝晩は冷えます）、日焼け止め、常備薬、モバイルバッテリーなどです。モデルプランのページにも、プランごとの持ち物の目安を載せています。",
           en: "Your passport, some cash and a card, layers (even summer mornings and evenings are cold), sunscreen, any medicines you need and a power bank. Each sample itinerary lists what to bring for that trip." } },
    { c: "safety",
      q: { ja: "体力に自信がなくても参加できますか？", en: "How fit do I need to be?" },
      a: { ja: "はい。モデルプランごとに体力の目安を載せていますので、参考にしてください。また現地に到着後、体力と相談してプランを変更することも可能です（追加料金がかかる場合がございます）。",
           en: "Each sample itinerary gives an idea of how demanding it is. Once you arrive, the plan can also be changed to suit how you feel (there may be an extra charge)." } },
    { c: "safety",
      q: { ja: "海外旅行保険は必要ですか？", en: "Do I need travel insurance?" },
      a: { ja: "必ずご加入ください。病気やけがの治療と、緊急時の搬送が補償される保険をおすすめします。",
           en: "Yes, it's required. Choose a policy that covers medical treatment and emergency evacuation." } },
    { c: "safety",
      q: { ja: "旅行中に体調が悪くなった場合はどうなりますか？", en: "What if someone falls ill on the trip?" },
      a: { ja: "アノカが、最寄りの病院や診療所までの移動を手配し、モンゴル語での対応を行います（海外旅行保険に加入することを推奨しています）。",
           en: "Anoka will arrange transport to the nearest hospital or clinic and speak Mongolian with the staff for you. We recommend having travel insurance." } },
    { c: "volunteer",
      q: { ja: "どのようなボランティアができますか？", en: "What kind of volunteering is it?" },
      a: { ja: "アノカが運営するモンゴルのNGOで、子どもや若者への環境教育、植林などの活動に参加できます。内容と日数は、時期やご希望に合わせてご相談のうえ決めます。",
           en: "You join the NGO Anoka runs in Mongolia, in activities such as environmental education for young people and tree planting. What you do, and for how long, is agreed with you to suit the season and your plans." } },
    { c: "volunteer",
      q: { ja: "高校生も参加できますか？", en: "Can high school students take part?" },
      a: { ja: "はい。18歳未満の方は、保護者の同意が必要です。",
           en: "Yes. Anyone under 18 needs a parent or guardian's consent." } }
  ]
};

window.BST_PHOTOS = [
  { src: "images/tsaatan.jpg", caption: { ja: "タイガで暮らすツァータンの宿営地", en: "A Tsaatan camp in the taiga" } },
  { src: "images/gobi-dunes.jpg", caption: { ja: "ゴビ砂漠・ホンゴリン・エルス", en: "Khongoryn Els, the Gobi" } },
  { src: "images/photo-3.jpg", caption: { ja: "フブスグル湖のほとり", en: "On the shore of Lake Khövsgöl" } },
  { src: "images/central-orkhonvalley.jpg", caption: { ja: "オルホン渓谷", en: "The Orkhon Valley" } },
  { src: "images/photo-4.jpg", caption: { ja: "花の咲く湿原", en: "Wildflowers in the wetland" } },
  { src: "images/gobi-bayanzag.jpg", caption: { ja: "ゴビ砂漠・バヤンザグ", en: "Bayanzag, the Gobi" } },
  { src: "images/lakes.jpg", caption: { ja: "フブスグル湖", en: "Lake Khövsgöl" } },
  { src: "images/near-takhi.jpg", caption: { ja: "ホスタイ国立公園の野生馬タヒ", en: "Takhi in Khustai National Park" } },
  { src: "images/photo-5.jpg", caption: { ja: "草原の夕暮れ", en: "Dusk on the steppe" } }
];

window.BST_CREDITS = [
  { file: "images/gobi-dunes.jpg", title: "Khongoryn Els 14.jpg", author: "Bernard Gagnon", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Khongoryn_Els_14.jpg" },
  { file: "images/gobi-camels.jpg", title: "Camels at Khongoryn Els 01.jpg", author: "Bernard Gagnon", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Camels_at_Khongoryn_Els_01.jpg" },
  { file: "images/gobi-yolyn.jpg", title: "Yolyn Am 08.jpg", author: "Bernard Gagnon", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Yolyn_Am_08.jpg" },
  { file: "images/gobi-bayanzag.jpg", title: "Bayanzag 07.jpg", author: "Bernard Gagnon", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Bayanzag_07.jpg" },
  { file: "images/gobi-tsagaan.jpg", title: "Canyon (20568363291).jpg", author: "Rob Oo from NL", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Canyon_(20568363291).jpg" },
  { file: "images/gobi-baga.jpg", title: "Baga Gazaryn Chuluu11.JPG", author: "Arabsalam", license: "CC BY-SA 4.0", license_url: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Baga_Gazaryn_Chuluu11.JPG" },
  { file: "images/central-erdenezuu.jpg", title: "Złota Stupa w klasztorze Erdene Dzuu 01.jpg", author: "Marcin Konsek", license: "CC BY-SA 4.0", license_url: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Z%C5%82ota_Stupa_w_klasztorze_Erdene_Dzuu_01.jpg" },
  { file: "images/central-orkhonfall.jpg", title: "Ulaan-Tsutgalan waterfall, Orhon River.jpg", author: "BáthoryPéter 23:12, 5 April 2008 (UTC)", license: "CC BY-SA 3.0", license_url: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Ulaan-Tsutgalan_waterfall,_Orhon_River.jpg" },
  { file: "images/central-orkhonvalley.jpg", title: "202408 Orkhon Valley 01.jpg", author: "Jonashtand", license: "CC BY-SA 4.0", license_url: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:202408_Orkhon_Valley_01.jpg" },
  { file: "images/central-tsenkher.jpg", title: "Tourist camp in central Mongolia near Tsenkher Hot Springs.jpg", author: "Richard Mortel", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Tourist_camp_in_central_Mongolia_near_Tsenkher_Hot_Springs.jpg" },
  { file: "images/near-terelj.jpg", title: "Konie mongolskie w Parku Narodowym Gorchi-Tereldż 01.JPG", author: "Marcin Konsek", license: "CC BY-SA 4.0", license_url: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Konie_mongolskie_w_Parku_Narodowym_Gorchi-Tereld%C5%BC_01.JPG" },
  { file: "images/near-turtle.jpg", title: "Turtle Rock, Terelj National Park, Mongolia (48810395178).jpg", author: "Dan Nevill from Seattle, WA, United States", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Turtle_Rock,_Terelj_National_Park,_Mongolia_(48810395178).jpg" },
  { file: "images/near-statue.jpg", title: "Genghis Khan Equestrian Statue.jpg", author: "Martin Vorel", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Genghis_Khan_Equestrian_Statue.jpg" },
  { file: "images/near-takhi.jpg", title: "Takhi – Wild horse.jpg", author: "Zazaa Mongolia", license: "CC BY-SA 4.0", license_url: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Takhi_%E2%80%93_Wild_horse.jpg" },
  { file: "images/near-ger.jpg", title: "Mongolian yurt in steppe.jpg", author: "P.Lechien", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Mongolian_yurt_in_steppe.jpg" },
  { file: "images/central-elsen.jpg", title: "Elsen tasarkhai10.jpg", author: "MN5", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Elsen_tasarkhai10.jpg" },
  { file: "images/central-tuvkhun.jpg", title: "TövkhönKhiid2.jpg", author: "Torbenbrinker", license: "CC BY-SA 3.0", license_url: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:T%C3%B6vkh%C3%B6nKhiid2.jpg" },
  { file: "images/horse-saddled.jpg", title: "Trekking around Naiman Nuur Lakes (25102995717).jpg", author: "Sergio Tittarini from Shanghai, China", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Trekking_around_Naiman_Nuur_Lakes_(25102995717).jpg" },
  { file: "images/horse-lake.jpg", title: "Trekking around Naiman Nuur Lakes (28193767049).jpg", author: "Sergio Tittarini from Shanghai, China", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Trekking_around_Naiman_Nuur_Lakes_(28193767049).jpg" },
  { file: "images/horse-pack.jpg", title: "Trekking around Naiman Nuur Lakes (25102988837).jpg", author: "Sergio Tittarini from Shanghai, China", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Trekking_around_Naiman_Nuur_Lakes_(25102988837).jpg" },
  { file: "images/north-deerstone.jpg", title: "Deer stones at Uushgiin Uvur 02.jpg", author: "Bernard Gagnon", license: "CC0", license_url: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Deer_stones_at_Uushgiin_Uvur_02.jpg" },
  { file: "images/ub-gandan.jpg", title: "Gandantegchinlen Monastery - Gandan - Ulan Bator Ulaanbaatar Mongolia (6248606921).jpg", author: "David Berkowitz from New York, NY, USA", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Gandantegchinlen_Monastery_-_Gandan_-_Ulan_Bator_Ulaanbaatar_Mongolia_(6248606921).jpg" },
  { file: "images/nomad-offroad.jpg", title: "Transmongolie-559 (27644256762).jpg", author: "Vaiz Ha", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Transmongolie-559_(27644256762).jpg" },
  { file: "images/nomad-track.jpg", title: "transmongolie-510", author: "Vaiz Ha", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://www.flickr.com/photos/93708644@N05/27133897033" },
  { file: "images/nomad-fire.jpg", title: "mongolia08-240", author: "jnissa", license: "CC BY 2.0", license_url: "https://creativecommons.org/licenses/by/2.0", source: "https://www.flickr.com/photos/86507374@N00/2701217589" },
  { file: "images/nomad-camp.jpg", title: "UAZ-469 in Mongolia 3.jpg", author: "Steven Burt from Portland, USA", license: "CC BY-SA 2.0", license_url: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:UAZ-469_in_Mongolia_3.jpg" }
];

window.BST_REVIEWS = [];
