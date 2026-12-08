// First five slots retain the closest equivalents of existing selections.
const CHENGDU_PLACES=[
  {
    "slug": "panda-base",
    "category": "popular",
    "t": "Chengdu Panda Base",
    "zh": "成都大熊猫繁育研究基地",
    "id": "Chengdu Panda Base",
    "p": "See giant pandas, red pandas and exhibits about conservation at Chengdu’s signature wildlife attraction.",
    "zhp": "欣赏大熊猫、小熊猫与保护科普展览，感受成都标志性的动物保护景点。",
    "idp": "Lihat panda raksasa, panda merah dan pameran konservasi di objek wisata satwa ikonik Chengdu.",
    "i": "img/chengdu/panda-base.webp"
  },
  {
    "slug": "jinli",
    "category": "popular",
    "t": "Jinli Street",
    "zh": "锦里",
    "id": "Jinli Street",
    "p": "Traditional-style lanes, lanterns, souvenir shops and Sichuan snacks. Easily combined with nearby Wuhou Shrine.",
    "zhp": "传统风格街巷、灯笼、纪念品店与四川小吃，可与附近武侯祠组合游览。",
    "idp": "Gang bergaya tradisional, lentera, toko suvenir dan jajanan Sichuan. Mudah dipadukan dengan Wuhou Shrine.",
    "i": "img/chengdu/jinli.webp"
  },
  {
    "slug": "leshan",
    "category": "nearby",
    "t": "Leshan Giant Buddha",
    "zh": "乐山大佛",
    "id": "Leshan Giant Buddha",
    "p": "A monumental Buddha carved into a riverside cliff in Leshan, outside Chengdu. Plan a separate excursion with dedicated travel time.",
    "zhp": "位于成都市外乐山的临江巨型石刻佛像，需单独安排交通与游览时间。",
    "idp": "Patung Buddha monumental yang dipahat di tebing tepi sungai di Leshan, di luar Chengdu. Sisihkan waktu untuk perjalanan terpisah.",
    "i": "img/chengdu/leshan.webp"
  },
  {
    "slug": "peoples-park",
    "category": "popular",
    "t": "People’s Park & Heming Teahouse",
    "zh": "人民公园 / 鹤鸣茶社",
    "id": "People’s Park & Heming Teahouse",
    "p": "Experience Chengdu’s relaxed tea culture, garden paths and everyday local life.",
    "zhp": "体验成都悠闲茶文化、园林步道与本地日常生活。",
    "idp": "Rasakan budaya minum teh santai Chengdu, jalur taman dan suasana kehidupan lokal.",
    "i": "img/chengdu/peoples-park.webp"
  },
  {
    "slug": "wuhou",
    "category": "popular",
    "t": "Wuhou Shrine",
    "zh": "武侯祠",
    "id": "Wuhou Shrine",
    "p": "Discover Three Kingdoms history, traditional shrine halls and photogenic red walls.",
    "zhp": "了解三国历史，欣赏传统祠庙殿堂与红墙景观。",
    "idp": "Kenali sejarah Tiga Kerajaan, aula kuil tradisional dan dinding merah yang fotogenik.",
    "i": "img/chengdu/wuhou.webp"
  },
  {
    "slug": "kuanzhai",
    "category": "popular",
    "t": "Kuanzhai Alley",
    "zh": "宽窄巷子",
    "id": "Kuanzhai Alley",
    "p": "Restored courtyard lanes with teahouses, cafés, shops and local food.",
    "zhp": "修复后的院落街巷，汇集茶馆、咖啡馆、店铺与本地美食。",
    "idp": "Gang rumah halaman yang direstorasi, dengan kedai teh, kafe, toko dan kuliner lokal.",
    "i": "img/chengdu/kuanzhai.webp"
  },
  {
    "slug": "dufu",
    "category": "popular",
    "t": "Du Fu Thatched Cottage",
    "zh": "杜甫草堂",
    "id": "Du Fu Thatched Cottage",
    "p": "Gardens, bamboo paths and exhibitions celebrating the famous Tang poet.",
    "zhp": "在园林、竹林步道与展览中了解唐代诗人杜甫。",
    "idp": "Taman, jalur bambu dan pameran yang memperkenalkan penyair terkenal Dinasti Tang, Du Fu.",
    "i": "img/chengdu/dufu.webp"
  },
  {
    "slug": "wenshu",
    "category": "popular",
    "t": "Wenshu Monastery",
    "zh": "文殊院",
    "id": "Wenshu Monastery",
    "p": "Buddhist halls and courtyards, with nearby streets for tea and snacks.",
    "zhp": "参观佛教殿堂与庭院，再到周边街巷品茶和小吃。",
    "idp": "Aula dan halaman kuil Buddha, dengan jalan sekitar untuk menikmati teh dan jajanan.",
    "i": "img/chengdu/wenshu.webp"
  },
  {
    "slug": "chunxi-ifs",
    "category": "popular",
    "t": "Chunxi Road & IFS",
    "zh": "春熙路 / 成都IFS",
    "id": "Chunxi Road & IFS",
    "p": "Shopping and lively city scenes, including the giant panda sculpture climbing the IFS building.",
    "zhp": "购物与城市街景，欣赏攀爬IFS大楼的巨型熊猫雕塑。",
    "idp": "Belanja dan suasana kota, termasuk patung panda raksasa yang memanjat gedung IFS.",
    "i": "img/chengdu/chunxi-ifs.webp"
  },
  {
    "slug": "taikoo-li",
    "category": "popular",
    "t": "Taikoo Li",
    "zh": "太古里",
    "id": "Taikoo Li",
    "p": "Open-air shopping streets, contemporary architecture, cafés and restaurants.",
    "zhp": "开放式购物街区、现代建筑、咖啡馆与餐厅。",
    "idp": "Jalan belanja terbuka, arsitektur kontemporer, kafe dan restoran.",
    "i": "img/chengdu/taikoo-li.webp"
  },
  {
    "slug": "daci",
    "category": "popular",
    "t": "Daci Temple",
    "zh": "大慈寺",
    "id": "Daci Temple",
    "p": "A historic Buddhist temple beside Taikoo Li, convenient to combine with the shopping district.",
    "zhp": "太古里旁的历史佛教寺院，可与周边购物街区组合游览。",
    "idp": "Kuil Buddha bersejarah di samping Taikoo Li, mudah dipadukan dengan kawasan belanja.",
    "i": "img/chengdu/daci.webp"
  },
  {
    "slug": "chengdu-museum",
    "category": "popular",
    "t": "Chengdu Museum",
    "zh": "成都博物馆",
    "id": "Chengdu Museum",
    "p": "Learn about Chengdu’s history and culture near Tianfu Square.",
    "zhp": "在天府广场旁了解成都历史与文化。",
    "idp": "Kenali sejarah dan budaya Chengdu di dekat Tianfu Square.",
    "i": "img/chengdu/chengdu-museum.webp"
  },
  {
    "slug": "eastern-memory",
    "category": "popular",
    "t": "Eastern Suburb Memory",
    "zh": "东郊记忆",
    "id": "Eastern Suburb Memory",
    "p": "Former industrial buildings transformed into creative spaces, shops, exhibitions and music venues.",
    "zhp": "旧工业厂房改造为创意空间、店铺、展览与音乐场所。",
    "idp": "Bekas bangunan industri yang menjadi ruang kreatif, toko, pameran dan tempat musik.",
    "i": "img/chengdu/eastern-memory.webp"
  },
  {
    "slug": "qingyang",
    "category": "hidden",
    "t": "Qingyang Palace",
    "zh": "青羊宫",
    "id": "Qingyang Palace",
    "p": "Taoist architecture and traditional halls offer a different cultural experience from Chengdu’s Buddhist temples.",
    "zhp": "道教建筑与传统殿堂，带来不同于成都佛寺的文化体验。",
    "idp": "Arsitektur Tao dan aula tradisional menawarkan pengalaman budaya berbeda dari kuil Buddha Chengdu.",
    "i": "img/chengdu/qingyang.webp"
  },
  {
    "slug": "wangjiang",
    "category": "hidden",
    "t": "Wangjiang Tower Park",
    "zh": "望江楼公园",
    "id": "Wangjiang Tower Park",
    "p": "Bamboo, riverside scenery and historic buildings associated with poet Xue Tao.",
    "zhp": "欣赏竹林、滨江风景与纪念诗人薛涛的历史建筑。",
    "idp": "Bambu, pemandangan tepi sungai dan bangunan bersejarah yang berkaitan dengan penyair Xue Tao.",
    "i": "img/chengdu/wangjiang.webp"
  },
  {
    "slug": "huanhuaxi",
    "category": "hidden",
    "t": "Huanhuaxi Park",
    "zh": "浣花溪公园",
    "id": "Huanhuaxi Park",
    "p": "Green walking paths, water features and poetry-themed scenery near Du Fu Thatched Cottage.",
    "zhp": "杜甫草堂附近的绿荫步道、水景与诗歌主题景观。",
    "idp": "Jalur jalan hijau, lanskap air dan suasana bertema puisi dekat Du Fu Thatched Cottage.",
    "i": "img/chengdu/huanhuaxi.webp"
  },
  {
    "slug": "sichuan-museum",
    "category": "hidden",
    "t": "Sichuan Museum",
    "zh": "四川博物院",
    "id": "Sichuan Museum",
    "p": "Explore regional history and art, conveniently paired with nearby Huanhuaxi Park.",
    "zhp": "了解四川历史与艺术，可与附近浣花溪公园组合游览。",
    "idp": "Jelajahi sejarah dan seni regional, lalu padukan dengan Huanhuaxi Park yang dekat.",
    "i": "img/chengdu/sichuan-museum.webp"
  },
  {
    "slug": "yongling",
    "category": "hidden",
    "t": "Yongling Museum",
    "zh": "永陵博物馆",
    "id": "Yongling Museum",
    "p": "Visit the tomb of Former Shu ruler Wang Jian, notable for stone carvings of court musicians and dancers.",
    "zhp": "参观前蜀皇帝王建陵墓，欣赏宫廷乐舞人物石刻。",
    "idp": "Kunjungi makam penguasa Shu Awal Wang Jian, terkenal dengan relief pemusik dan penari istana.",
    "i": "img/chengdu/yongling.webp"
  },
  {
    "slug": "pengzhen",
    "category": "hidden",
    "t": "Pengzhen & Guanyin Pavilion Teahouse",
    "zh": "彭镇 / 观音阁老茶馆",
    "id": "Pengzhen & Guanyin Pavilion Teahouse",
    "p": "An atmospheric old teahouse and neighborhood streets in Shuangliu. Allow extra travel time from central Chengdu.",
    "zhp": "双流的老茶馆与社区街巷，往返成都市中心需留出交通时间。",
    "idp": "Kedai teh tua yang atmosferis dan jalan lingkungan di Shuangliu. Sisihkan waktu perjalanan dari pusat Chengdu.",
    "i": "img/chengdu/pengzhen.webp"
  },
  {
    "slug": "tiexiang",
    "category": "hidden",
    "t": "Tiexiang Temple Water Street",
    "zh": "铁像寺水街",
    "id": "Tiexiang Temple Water Street",
    "p": "Traditional-style waterside buildings, teahouses, cafés and restaurants in southern Chengdu.",
    "zhp": "成都南部的传统风格滨水建筑、茶馆、咖啡馆与餐厅。",
    "idp": "Bangunan bergaya tradisional di tepi air, kedai teh, kafe dan restoran di selatan Chengdu.",
    "i": "img/chengdu/tiexiang.webp"
  },
  {
    "slug": "daoming",
    "category": "hidden",
    "t": "Daoming Bamboo Village",
    "zh": "道明竹艺村",
    "id": "Daoming Bamboo Village",
    "p": "Bamboo craftsmanship and village scenery in Chongzhou. Plan this as a countryside excursion beyond central Chengdu.",
    "zhp": "崇州的竹编工艺与乡村景观，适合安排成都市中心以外的乡村游览。",
    "idp": "Kerajinan bambu dan pemandangan desa di Chongzhou. Rencanakan sebagai perjalanan pedesaan di luar pusat Chengdu.",
    "i": "img/chengdu/daoming.webp"
  },
  {
    "slug": "dujiangyan",
    "category": "nearby",
    "t": "Dujiangyan Irrigation System",
    "zh": "都江堰",
    "id": "Dujiangyan Irrigation System",
    "p": "Historic water engineering and river scenery in Dujiangyan, within greater Chengdu. Plan dedicated travel time from the city center.",
    "zhp": "成都辖区都江堰的历史水利工程与河流景观，需单独安排市中心往返交通。",
    "idp": "Sistem pengairan bersejarah dan pemandangan sungai di Dujiangyan, wilayah Chengdu. Sisihkan waktu perjalanan dari pusat kota.",
    "i": "img/chengdu/dujiangyan.webp"
  },
  {
    "slug": "qingcheng",
    "category": "nearby",
    "t": "Mount Qingcheng",
    "zh": "青城山",
    "id": "Mount Qingcheng",
    "p": "Forested mountain paths and Taoist temples in Dujiangyan, within greater Chengdu. A separate mountain excursion.",
    "zhp": "成都辖区都江堰的森林山路与道教宫观，适合单独安排山地游览。",
    "idp": "Jalur pegunungan berhutan dan kuil Tao di Dujiangyan, wilayah Chengdu. Rencanakan perjalanan gunung terpisah.",
    "i": "img/chengdu/qingcheng.webp"
  },
  {
    "slug": "sanxingdui",
    "category": "nearby",
    "t": "Sanxingdui Museum",
    "zh": "三星堆博物馆",
    "id": "Sanxingdui Museum",
    "p": "Extraordinary bronze masks, statues and artifacts from ancient Shu civilization in Guanghan, outside Chengdu.",
    "zhp": "位于成都市外广汉，欣赏古蜀文明独特的青铜面具、雕像与文物。",
    "idp": "Topeng perunggu, patung dan artefak luar biasa dari peradaban Shu kuno di Guanghan, di luar Chengdu.",
    "i": "img/chengdu/sanxingdui.webp"
  }
];
function installChengduGuide(){CITIES.chengdu.places=CHENGDU_PLACES;for(const lang of ["zh","id"]){TRANSLATIONS[lang].cities.chengdu[4]=CHENGDU_PLACES.map(p=>[p[lang],p[lang+"p"]]);}CITIES.chengdu.notice="Jinsha Site Museum: temporarily closed for renovation from December 5, 2025 through April 30, 2027. For later trips, ask us to confirm reopening before including it.";CITIES.chengdu.about="Start with pandas, historic temples and relaxed teahouses, then choose museums, gardens or creative districts. Pengzhen and Daoming need extra travel time. Dujiangyan and Qingcheng are outside the urban center; Sanxingdui and Leshan are in other cities.";TRANSLATIONS.zh.cities.chengdu[3]="从熊猫、历史寺院与悠闲茶馆开始，再选择博物馆、园林或创意街区。彭镇与道明需额外交通时间。都江堰和青城山位于市中心之外，三星堆与乐山则在其他城市。";TRANSLATIONS.id.cities.chengdu[3]="Mulai dari panda, kuil bersejarah dan kedai teh santai, lalu pilih museum, taman atau kawasan kreatif. Pengzhen dan Daoming membutuhkan waktu perjalanan tambahan. Dujiangyan dan Qingcheng berada di luar pusat kota; Sanxingdui dan Leshan terletak di kota lain.";}
TRANSLATIONS.zh.ui["Jinsha Site Museum: temporarily closed for renovation from December 5, 2025 through April 30, 2027. For later trips, ask us to confirm reopening before including it."]="金沙遗址博物馆：2025年12月5日至2027年4月30日期间闭馆改造。之后的行程，请先联系我们确认重新开放情况。";TRANSLATIONS.id.ui["Jinsha Site Museum: temporarily closed for renovation from December 5, 2025 through April 30, 2027. For later trips, ask us to confirm reopening before including it."]="Jinsha Site Museum: tutup sementara untuk renovasi dari 5 Desember 2025 hingga 30 April 2027. Untuk perjalanan setelahnya, hubungi kami untuk memastikan pembukaan kembali.";
TRANSLATIONS.zh.ui["Day trips from Chengdu"]="成都周边一日游";TRANSLATIONS.id.ui["Day trips from Chengdu"]="Perjalanan sehari dari Chengdu";
TRANSLATIONS.zh.ui["Allow separate travel time. Sanxingdui is in Guanghan and the Giant Buddha is in Leshan."]="请单独安排交通时间。三星堆位于广汉，大佛位于乐山。";TRANSLATIONS.id.ui["Allow separate travel time. Sanxingdui is in Guanghan and the Giant Buddha is in Leshan."]="Sisihkan waktu perjalanan terpisah. Sanxingdui berada di Guanghan dan Giant Buddha di Leshan.";
