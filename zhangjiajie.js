// First five slots preserve existing selections. Nearby towns are in Xiangxi.
const ZHANGJIAJIE_PLACES=[
  {
    "slug": "yuanjiajie",
    "category": "popular",
    "t": "Yuanjiajie",
    "zh": "袁家界",
    "id": "Yuanjiajie",
    "p": "Iconic sandstone pillars and a natural rock bridge in Wulingyuan. Combine with other forest-park viewpoints.",
    "zhp": "武陵源标志性的砂岩石柱与天然石桥，可与园区其他观景点组合游览。",
    "idp": "Pilar batu pasir ikonik dan jembatan batu alami di Wulingyuan. Padukan dengan sudut pandang lain di kawasan taman.",
    "i": "img/zhangjiajie/yuanjiajie.webp"
  },
  {
    "slug": "tianmen",
    "category": "popular",
    "t": "Tianmen Mountain",
    "zh": "天门山",
    "id": "Tianmen Mountain",
    "p": "See the enormous natural Heaven’s Gate arch and summit cliffside paths. This is a separate excursion from Wulingyuan.",
    "zhp": "欣赏巨大的天然天门洞与山顶悬崖步道；这里与武陵源是不同景区。",
    "idp": "Lihat lengkungan alami Heaven’s Gate dan jalur tebing di puncak. Ini merupakan kunjungan terpisah dari Wulingyuan.",
    "i": "img/zhangjiajie/tianmen.webp"
  },
  {
    "slug": "grand-canyon",
    "category": "popular",
    "t": "Zhangjiajie Grand Canyon & Glass Bridge",
    "zh": "张家界大峡谷 / 玻璃桥",
    "id": "Zhangjiajie Grand Canyon & Glass Bridge",
    "p": "A glass suspension bridge between cliffs, with canyon scenery below. A separate scenic area from the forest park.",
    "zhp": "悬跨两侧峭壁的玻璃桥与峡谷风景，属于森林公园之外的独立景区。",
    "idp": "Jembatan gantung kaca di antara tebing dengan pemandangan ngarai di bawah. Kawasan wisata terpisah dari taman hutan.",
    "i": "img/zhangjiajie/grand-canyon.webp"
  },
  {
    "slug": "golden-whip",
    "category": "popular",
    "t": "Golden Whip Stream",
    "zh": "金鞭溪",
    "id": "Golden Whip Stream",
    "p": "Follow a streamside valley path beneath towering sandstone cliffs and lush forest in Wulingyuan.",
    "zhp": "沿武陵源溪谷步道漫步，欣赏高耸砂岩峭壁与茂密森林。",
    "idp": "Berjalan di jalur lembah tepi sungai kecil di bawah tebing batu pasir dan hutan rimbun Wulingyuan.",
    "i": "img/zhangjiajie/golden-whip.webp"
  },
  {
    "slug": "ten-mile-gallery",
    "category": "popular",
    "t": "Ten-Mile Gallery",
    "zh": "十里画廊",
    "id": "Ten-Mile Gallery",
    "p": "A scenic valley with unusual rock formations and views of the peaks from below, within Wulingyuan.",
    "zhp": "武陵源的山谷观景路线，从山脚欣赏奇特岩石造型与群峰。",
    "idp": "Lembah indah dengan bentuk batu unik dan pemandangan puncak dari bawah, di Wulingyuan.",
    "i": "img/zhangjiajie/ten-mile-gallery.webp"
  },
  {
    "slug": "tianzi",
    "category": "popular",
    "t": "Tianzi Mountain",
    "zh": "天子山",
    "id": "Tianzi Mountain",
    "p": "Sweeping panoramas across Wulingyuan’s peak forest, especially atmospheric when mist moves through the valleys.",
    "zhp": "俯瞰武陵源峰林全景，云雾穿过山谷时更有意境。",
    "idp": "Panorama luas hutan puncak Wulingyuan, dengan suasana dramatis saat kabut melewati lembah.",
    "i": "img/zhangjiajie/tianzi.webp"
  },
  {
    "slug": "huangshizhai",
    "category": "popular",
    "t": "Huangshizhai",
    "zh": "黄石寨",
    "id": "Huangshizhai",
    "p": "An elevated plateau with walking routes and panoramic viewpoints over the surrounding sandstone pillars.",
    "zhp": "在高处台地沿步道游览，从观景点欣赏周围砂岩峰林。",
    "idp": "Dataran tinggi dengan jalur jalan kaki dan sudut pandang panorama pilar batu pasir di sekitarnya.",
    "i": "img/zhangjiajie/huangshizhai.webp"
  },
  {
    "slug": "baofeng",
    "category": "popular",
    "t": "Baofeng Lake",
    "zh": "宝峰湖",
    "id": "Baofeng Lake",
    "p": "Enjoy a boat excursion on a lake enclosed by steep, forested mountains. A gentler complement to mountain sightseeing.",
    "zhp": "乘船欣赏陡峭青山环抱的湖景，为登山观景增添轻松体验。",
    "idp": "Nikmati perjalanan perahu di danau yang dikelilingi pegunungan curam berhutan. Pelengkap santai untuk wisata gunung.",
    "i": "img/zhangjiajie/baofeng.webp"
  },
  {
    "slug": "huanglong",
    "category": "popular",
    "t": "Yellow Dragon Cave",
    "zh": "黄龙洞",
    "id": "Yellow Dragon Cave",
    "p": "Explore limestone chambers, stalactites, stalagmites and underground waterways in this karst cave.",
    "zhp": "探索喀斯特洞穴中的石灰岩洞厅、钟乳石、石笋与地下水道。",
    "idp": "Jelajahi ruang gua kapur, stalaktit, stalagmit dan aliran air bawah tanah dalam gua karst ini.",
    "i": "img/zhangjiajie/huanglong.webp"
  },
  {
    "slug": "72-qilou",
    "category": "popular",
    "t": "72 Qilou",
    "zh": "七十二奇楼",
    "id": "72 Qilou",
    "p": "A modern entertainment complex with Tujia-inspired architecture, food and night lighting. Best considered an evening stop.",
    "zhp": "融合土家建筑元素、美食与夜间灯光的现代文旅商业综合体，适合傍晚或夜间游览。",
    "idp": "Kompleks hiburan modern dengan arsitektur terinspirasi Tujia, kuliner dan lampu malam. Cocok untuk kunjungan sore atau malam.",
    "i": "img/zhangjiajie/72-qilou.webp"
  },
  {
    "slug": "yangjiajie",
    "category": "hidden",
    "t": "Yangjiajie",
    "zh": "杨家界",
    "id": "Yangjiajie",
    "p": "Rugged sandstone ridges, rock walls and forested valleys offer a different perspective within Wulingyuan.",
    "zhp": "武陵源内的砂岩山脊、岩墙与森林山谷，带来不同于经典峰林的视角。",
    "idp": "Punggung batu pasir, dinding batu dan lembah berhutan menawarkan sudut pandang berbeda di Wulingyuan.",
    "i": "img/zhangjiajie/yangjiajie.webp"
  },
  {
    "slug": "laowuchang",
    "category": "hidden",
    "t": "Laowuchang & Sky Fields",
    "zh": "老屋场 / 空中田园",
    "id": "Laowuchang & Sky Fields",
    "p": "Farmland on a rural plateau above dramatic cliffs. Confirm local access and transport before including this stop.",
    "zhp": "高崖台地上的乡村田园风景；安排此站前请确认当地通行与交通条件。",
    "idp": "Lahan pertanian di dataran tinggi pedesaan di atas tebing dramatis. Konfirmasikan akses dan transportasi sebelum memasukkannya ke rencana.",
    "i": "img/zhangjiajie/laowuchang.webp"
  },
  {
    "slug": "maoyan",
    "category": "hidden",
    "t": "Maoyan River",
    "zh": "茅岩河",
    "id": "Maoyan River",
    "p": "River and gorge scenery, with boating or rafting options depending on seasonal operating conditions.",
    "zhp": "欣赏河流与峡谷风景，乘船或漂流项目需根据季节和运营情况安排。",
    "idp": "Pemandangan sungai dan ngarai, dengan pilihan perahu atau arung jeram sesuai musim dan kondisi operasional.",
    "i": "img/zhangjiajie/maoyan.webp"
  },
  {
    "slug": "jiutian",
    "category": "hidden",
    "t": "Jiutian Cave",
    "zh": "九天洞",
    "id": "Jiutian Cave",
    "p": "A separate cave excursion in Sangzhi, featuring underground halls and varied limestone formations.",
    "zhp": "位于桑植的独立洞穴游览，欣赏地下洞厅与多样石灰岩造型。",
    "idp": "Kunjungan gua terpisah di Sangzhi, dengan ruang bawah tanah dan berbagai formasi batu kapur.",
    "i": "img/zhangjiajie/jiutian.webp"
  },
  {
    "slug": "kuzhu",
    "category": "hidden",
    "t": "Kuzhu Village",
    "zh": "苦竹寨",
    "id": "Kuzhu Village",
    "p": "A Tujia riverside village that can be combined with a Maoyan River excursion for a rural cultural outing.",
    "zhp": "土家河畔村寨，可与茅岩河组合安排乡村文化游览。",
    "idp": "Desa Tujia di tepi sungai yang dapat dipadukan dengan Maoyan River untuk menikmati budaya pedesaan.",
    "i": "img/zhangjiajie/kuzhu.webp"
  },
  {
    "slug": "puguang",
    "category": "hidden",
    "t": "Puguang Temple",
    "zh": "普光禅寺",
    "id": "Puguang Temple",
    "p": "Historic temple halls offer a cultural stop within Zhangjiajie’s urban area, between larger excursions.",
    "zhp": "张家界市区的历史寺院殿堂，适合在大型景区行程之间安排文化游览。",
    "idp": "Aula kuil bersejarah di area perkotaan Zhangjiajie, cocok sebagai kunjungan budaya di sela perjalanan besar.",
    "i": "img/zhangjiajie/puguang.webp"
  },
  {
    "slug": "tujia-park",
    "category": "hidden",
    "t": "Tujia Folk Customs Park",
    "zh": "土家风情园",
    "id": "Tujia Folk Customs Park",
    "p": "Discover Tujia-style architecture and cultural displays at this established heritage-themed attraction.",
    "zhp": "在这处文化旅游景点了解土家建筑风格与民俗展示。",
    "idp": "Kenali arsitektur bergaya Tujia dan pameran budaya di objek wisata bertema warisan ini.",
    "i": "img/zhangjiajie/tujia-park.webp"
  },
  {
    "slug": "shiyanping",
    "category": "hidden",
    "t": "Shiyanping Village",
    "zh": "石堰坪村",
    "id": "Shiyanping Village",
    "p": "Traditional wooden Tujia stilt houses amid mountains and farmland. Plan this as a separate rural excursion.",
    "zhp": "群山与田园之间的传统木质土家吊脚楼，适合单独安排乡村游览。",
    "idp": "Rumah panggung kayu tradisional Tujia di antara pegunungan dan lahan pertanian. Rencanakan sebagai perjalanan pedesaan terpisah.",
    "i": "img/zhangjiajie/shiyanping.webp"
  },
  {
    "slug": "furong",
    "category": "nearby",
    "t": "Furong Town — nearby excursion",
    "zh": "芙蓉镇 — 周边游",
    "id": "Furong Town — wisata sekitar",
    "p": "A historic town around a waterfall, with atmospheric streets and evening lights. Located in Xiangxi, outside Zhangjiajie city.",
    "zhp": "围绕瀑布的历史古镇，街巷与夜景富有特色；位于湘西，不属于张家界市。",
    "idp": "Kota bersejarah di sekitar air terjun, dengan jalan atmosferis dan lampu malam. Terletak di Xiangxi, di luar kota Zhangjiajie.",
    "i": "img/zhangjiajie/furong.webp"
  },
  {
    "slug": "fenghuang",
    "category": "nearby",
    "t": "Fenghuang Ancient Town — nearby excursion",
    "zh": "凤凰古城 — 周边游",
    "id": "Fenghuang Ancient Town — wisata sekitar",
    "p": "Tuojiang River, traditional riverside buildings and evening lights. Located in Xiangxi; consider an overnight extension.",
    "zhp": "沱江、传统滨水建筑与夜间灯光；位于湘西，可考虑延伸行程并住宿一晚。",
    "idp": "Sungai Tuojiang, bangunan tradisional tepi sungai dan lampu malam. Terletak di Xiangxi; pertimbangkan tambahan perjalanan dengan menginap.",
    "i": "img/zhangjiajie/fenghuang.webp"
  }
];
function installZhangjiajieGuide(){CITIES.zhangjiajie.places=ZHANGJIAJIE_PLACES;for(const lang of ["zh","id"]){TRANSLATIONS[lang].cities.zhangjiajie[4]=ZHANGJIAJIE_PLACES.map(p=>[p[lang],p[lang+"p"]]);}CITIES.zhangjiajie.about="Explore Wulingyuan’s sandstone peaks and valley walks, then choose separate excursions to Tianmen Mountain, the Grand Canyon, caves or villages. Furong and Fenghuang are optional extensions in neighboring Xiangxi.";TRANSLATIONS.zh.cities.zhangjiajie[3]="探索武陵源砂岩峰林与溪谷，再选择天门山、大峡谷、洞穴或村寨等独立行程。芙蓉镇与凤凰古城是邻近湘西的可选延伸游览。";TRANSLATIONS.id.cities.zhangjiajie[3]="Jelajahi puncak batu pasir dan lembah Wulingyuan, lalu pilih perjalanan terpisah ke Tianmen Mountain, Grand Canyon, gua atau desa. Furong dan Fenghuang merupakan pilihan tambahan di wilayah Xiangxi.";}
TRANSLATIONS.zh.ui["Nearby excursions"]="周边游";TRANSLATIONS.id.ui["Nearby excursions"]="Wisata sekitar";TRANSLATIONS.zh.ui["These towns are in Xiangxi, outside Zhangjiajie city."]="以下古镇位于湘西，不属于张家界市。";TRANSLATIONS.id.ui["These towns are in Xiangxi, outside Zhangjiajie city."]="Kota-kota ini terletak di Xiangxi, di luar kota Zhangjiajie.";
