// Two additional geographically scoped options per city. Keep in the same
// order as EXTRA_DESTINATIONS in extras.js; city names are checked below.
const MORE_CITY_PLACES=`
Harbin|Harbin Ice and Snow World~哈尔滨冰雪大世界~landmark;Central Street~中央大街~heritage
Daxing'anling|Longjiang First Bend~龙江第一湾~river;Beihong Village~北红村~village
Mohe|Longjiang First Bend~龙江第一湾~river;Beihong Village~北红村~village
Yichun|Maolangou National Forest Park~茅兰沟国家森林公园~nature;Xinqing Wetland~新青湿地~wetland
Mudanjiang|Diaoshuilou Falls~吊水楼瀑布~nature;Hengdaohezi Historic Town~横道河子镇~heritage
Qiqihar|Bukui Mosque~卜奎清真寺~temple;Mingyue Island~明月岛~park
Yanji|Yanbian University~延边大学~landmark;Yanji Water Market~延吉水上市场~landmark
Changchun|Changchun Film Studio Museum~长影旧址博物馆~museum;Nanhu Park~南湖公园~park
Baishan|Changbai Mountain Tianchi~长白山天池~lake;Wangtian’e Scenic Area~望天鹅风景区~nature
Hunchun|Tumen River Border Area~图们江边境风光~river;Longhuge Pavilion~龙虎阁~landmark
Ji'an|Wandu Mountain City~丸都山城~heritage;General's Tomb~将军坟~heritage
Tonghua|Yalu River Border Landscape~鸭绿江边境风光~river;Longwan Crater Lakes~龙湾火山口湖群~lake
Dalian|Bangchuidao Island~棒棰岛~coast;Russian Style Street~俄罗斯风情街~heritage
Shenyang|Beiling Park~北陵公园~heritage;September 18th History Museum~九一八历史博物馆~museum
Benxi|Benxi Lake~本溪湖~lake;Dashihu Scenic Area~大石湖景区~nature
Dandong|Phoenix Mountain~凤凰山~mountain;Yalu River Cruise~鸭绿江游船~river
Panjin|Liaohe River Delta Wetland~辽河口湿地~wetland;Red Beach Rice-field Art~红海滩稻田画~nature
Jinzhou|Mount Yiwulü~医巫闾山~mountain;Guta Park~古塔公园~park
Hulunbuir|Morigele River~莫日格勒河~river;Ergun Wetland~额尔古纳湿地~wetland
Arxan|Unfrozen River~不冻河~river;Dujuan Lake~杜鹃湖~lake
Ejina Banner|Juyan Lake~居延海~lake;Ceke Port~策克口岸~landmark
Hohhot|Five Pagoda Temple~五塔寺~temple;Zhaojun Museum~昭君博物院~museum
Ergun|Heishantou Grassland~黑山头草原~grassland;Enhe Russian Ethnic Township~恩和俄罗斯民族乡~village
Manzhouli|Hulun Lake~呼伦湖~lake;Sino-Russian Trade Market~中俄互市贸易区~landmark
Yan'an|Zaoyuan Revolutionary Site~枣园革命旧址~heritage;Yan'an Revolutionary Memorial Hall~延安革命纪念馆~museum
Hanzhong|Hanzhong Museum~汉中市博物馆~museum;Shimen Plank Road~石门栈道~heritage
Yulin|Hongjiannao Lake~红碱淖~lake;Tongwan City Ruins~统万城遗址~heritage
Baoji|Baoji Bronze Ware Museum~宝鸡青铜器博物院~museum;Jintaiguan Temple~金台观~temple
Xianyang|Xianyang Museum~咸阳博物院~museum;Hanyangling Mausoleum~汉阳陵~heritage
Urumqi|Tianshan Tianchi Lake~天山天池~lake;Xinjiang International Grand Bazaar~新疆国际大巴扎~landmark
Altay Prefecture|White Haba Village~白哈巴村~village;Keketuohai Scenic Area~可可托海景区~nature
Kashgar|Abakh Khoja Mausoleum~香妃园~heritage;Kashgar Grand Bazaar~喀什大巴扎~landmark
Ili|Sayram Lake~赛里木湖~lake;Guozigou Bridge~果子沟大桥~landmark
Yining|Six Star Street~六星街~heritage;Yili Kazakh Autonomous Prefecture Museum~伊犁哈萨克自治州博物馆~museum
Korla|Tarim River Poplar Forest~塔里木胡杨林~nature;Kongque River Scenic Belt~孔雀河风景带~river
Dunhuang|Yumen Pass~玉门关~heritage;Dunhuang Museum~敦煌博物馆~museum
Lanzhou|White Pagoda Mountain~白塔山~mountain;Yellow River Mother Sculpture~黄河母亲雕塑~landmark
Gannan|Langmu Temple~郎木寺~temple;Ganjia Grassland~甘加草原~grassland
Zhangye|Pingshan Lake Grand Canyon~平山湖大峡谷~nature;Mati Temple Grottoes~马蹄寺石窟~heritage
Wuwei|Wuwei Confucius Temple~武威文庙~temple;Baita Temple~白塔寺~temple
Tianshui|Nanguo Temple~南郭寺~temple;Dadiwan Site~大地湾遗址~heritage
Xining|Qinghai Provincial Museum~青海省博物馆~museum;Nanshan Park~南山公园~park
Delingha|Tosu Lake~托素湖~lake;Gahai Lake~尕海湖~lake
Golmud|Hoh Xil Nature Reserve~可可西里自然保护区~nature;Yuzhu Peak~玉珠峰~mountain
Mangya|Cold Lake Mars Camp~冷湖火星营地~desert;Mangya Yadan Landforms~茫崖雅丹地貌~nature
Qilian|Qilian Mountain Grassland~祁连山草原~grassland;Binggou Forest~冰沟林海~nature
Mado|Gyaring Lake~扎陵湖~lake;Xingxinghai Wetland~星星海湿地~wetland
Yinchuan|Helan Mountain Rock Art~贺兰山岩画~heritage;Nanguan Mosque~南关清真寺~temple
Zhongwei|Tengger Desert~腾格里沙漠~desert;Gaomiao Temple~高庙~temple
Shizuishan|Helan Mountain Forest Park~贺兰山国家森林公园~nature;Yellow River Wetland~黄河湿地~wetland
Guyuan|Guyuan Museum~固原博物馆~museum;Huoshizhai National Geopark~火石寨国家地质公园~nature
Wuzhong|Qingtongxia Yellow River Tower~黄河楼~landmark;Yellow River Ecological Garden~黄河生态园~park
Qingtongxia|Qingtongxia Dam~青铜峡水利枢纽~landmark;Dayu Cultural Park~大禹文化园~park
Changsha|Hunan Museum~湖南博物院~museum;Taiping Old Street~太平老街~heritage
Chenzhou|Mangshan National Forest Park~莽山国家森林公园~nature;Yangtian Lake Grassland~仰天湖大草原~grassland
Shaoshan|Shaoshan Dishui Cave~滴水洞~nature;Mao Zedong Square~毛泽东广场~landmark
Xiangxi Prefecture|Dehang Miao Village~德夯苗寨~village;Aizhai Bridge~矮寨大桥~landmark
Hengyang|Shigu Academy~石鼓书院~heritage;Huiyan Peak~回雁峰~mountain
Wuhan|Hubei Provincial Museum~湖北省博物馆~museum;Jianghan Road~江汉路~heritage
Yichang|Three Gorges Waterfall~三峡大瀑布~nature;Qu Yuan Memorial Hall~屈原纪念馆~museum
Shennongjia|Tianyan Scenic Area~天燕景区~nature;Shennongjia Nature Museum~神农架自然博物馆~museum
Xiangyang|Tangcheng Scenic Area~中国唐城~heritage;Xiangyang Museum~襄阳市博物馆~museum
Shiyan|Tai Chi Lake~太极湖~lake;Wudang Mountain Golden Summit~武当山金顶~temple
Xuan'en|Pengjiazhai Village~彭家寨~village;Wu Family Courtyard~伍家台景区~nature
Tianjin|Five Great Avenues~五大道~heritage;Italian Style Town~意式风情区~heritage
Luoyang|Luoyang Museum~洛阳博物馆~museum;Lijing Gate~丽景门~heritage
Zhengzhou|Songshan Mountain~嵩山~mountain;Zhengzhou Museum~郑州博物馆~museum
Kaifeng|Dragon Pavilion~龙亭公园~heritage;Kaifeng Prefecture~开封府~heritage
Anyang|Yinxu Oracle Bone Museum~殷墟甲骨文博物馆~museum;Youli City Ruins~羑里城遗址~heritage
Xinxiang|Guoliang Tunnel~郭亮挂壁公路~landmark;Baoquan Scenic Area~宝泉景区~nature
Xinyang|Lingshan Temple~灵山寺~temple;Xinyang Tea Culture Garden~信阳茶文化园~park
Qinhuangdao|Laolongtou Great Wall~老龙头长城~heritage;Aranya Seaside~阿那亚海滨~coast
Chengde|Puning Temple~普宁寺~temple;Bashang Grassland~坝上草原~grassland
Handan|Wahuang Palace~娲皇宫~heritage;Xiangtangshan Grottoes~响堂山石窟~heritage
Shijiazhuang|Longxing Temple~隆兴寺~temple;Hebei Museum~河北博物院~museum
Tangshan|Kailuan National Mine Park~开滦国家矿山公园~museum;Tangshan Earthquake Memorial~唐山抗震纪念馆~museum
Zhangjiakou|Grassland Sky Road~草原天路~nature;Xuanhua Ancient City~宣化古城~heritage
Qingdao|Laoshan Mountain~崂山~mountain;Tsingtao Brewery Museum~青岛啤酒博物馆~museum
Weihai|Weihai International Beach~威海国际海水浴场~coast;Huancui Tower~环翠楼~heritage
Yantai|Yantai Mountain~烟台山~heritage;Golden Beach~金沙滩~coast
Jinan|Thousand Buddha Mountain~千佛山~mountain;Black Tiger Spring~黑虎泉~nature
Rizhao|Rizhao Seaside National Forest Park~日照海滨国家森林公园~nature;Lighthouse Scenic Area~灯塔风景区~coast
Qufu|Confucius Cemetery~孔林~heritage;Nishan Sacred Land~尼山圣境~heritage
Datong|Hanging Temple~悬空寺~temple;Datong City Wall~大同古城墙~heritage
Taiyuan|Twin Pagoda Temple~双塔寺~temple;Fen River Park~汾河公园~park
Linfen|Yao Temple~尧庙~temple;Hongdong Big Locust Tree~洪洞大槐树~heritage
Yuncheng|Yongle Palace~永乐宫~heritage;Pujiu Temple~普救寺~temple
Changzhi|Baquan Gorge~八泉峡~nature;Shangdang Gate~上党门~heritage
Jincheng|Situ Town~司徒小镇~village;Qinglian Temple~青莲寺~temple
Wuyuan|Likeng Village~李坑村~village;Jiangling Terraced Fields~江岭梯田~nature
Jingdezhen|Taoxichuan Ceramic Art Avenue~陶溪川文创街区~heritage;Jingdezhen China Ceramics Museum~景德镇中国陶瓷博物馆~museum
Shangrao|Lingshan Mountain~灵山~mountain;Gexian Village~葛仙村~village
Nanchang|Bayi Square~八一广场~landmark;Shengjin Tower~绳金塔~heritage
Jiujiang|Donglin Temple~东林寺~temple;Xunyang Tower~浔阳楼~heritage
Yichun|Wugong Mountain~武功山~mountain;Tianmu Hot Springs~天沐温泉~nature
Guangzhou|Chen Clan Ancestral Hall~陈家祠~heritage;Baiyun Mountain~白云山~mountain
Xuancheng|Taiji Cave~太极洞~nature;Longchuan Village~龙川村~village
Hefei|Anhui Museum~安徽博物院~museum;Xiaoyaojin Park~逍遥津公园~park
She County|Xin'an River Landscape Gallery~新安江山水画廊~river;Xuguo Memorial Archway~许国石坊~heritage
Wuhu|Zheshan Park~赭山公园~park;Jinghu Park~镜湖公园~park
Anqing|Anqing Museum~安庆博物馆~museum;Zhenfeng Pagoda~振风塔~heritage
Lu'an|Meishan Reservoir~梅山水库~lake;Dabie Mountain Main Peak~大别山主峰~mountain
`.trim().split('\n').map(line=>{const [city,raw]=line.split('|');return {city,places:raw.split(';').map(chunk=>{const [en,zh,kind]=chunk.split('~');return {en,zh,kind}})}});
if(MORE_CITY_PLACES.length!==EXTRA_DESTINATIONS.length)throw Error(`Expected ${EXTRA_DESTINATIONS.length} extra city records, got ${MORE_CITY_PLACES.length}`);
MORE_CITY_PLACES.forEach((entry,index)=>{if(entry.city!==EXTRA_DESTINATIONS[index].name)throw Error(`City mismatch at ${index}: ${entry.city}`);EXTRA_DESTINATIONS[index].places.push(...entry.places)});
