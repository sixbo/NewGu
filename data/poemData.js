/**
 * 诗词数据
 *
 * 字段说明：
 * - id: 唯一标识
 * - title: 诗词标题
 * - author: 作者
 * - dynasty: 朝代
 * - fullText: 全文
 * - puzzleSentence: 拼图句子（用于游戏）
 * - scrambledWords: 打乱的字（用于游戏）
 * - meaning: 诗词大意（白话文翻译）
 * - emotion: 诗人情感（表达的思想感情）
 * - grade: 学段分类（可选），枚举值：'小学必背' | '初中必背' | '高中必背' | null
 * - reward: 奖励
 * - bindSceneItem: 绑定的场景物品
 * - keywords: 关键词
 */
module.exports = [
  {
    "id": 1,
    "title": "咏鹅",
    "author": "骆宾王",
    "dynasty": "唐",
    "fullText": "鹅，鹅，鹅，曲项向天歌。白毛浮绿水，红掌拨清波。",
    "puzzleSentence": "曲项向天歌",
    "scrambledWords": [
      "歌",
      "天",
      "向",
      "项",
      "曲"
    ],
    "meaning": "鹅呀鹅，弯曲着脖子仰天高歌。洁白的羽毛漂浮在碧绿的水面上，红红的脚掌拨动着清澈的水波。",
    "emotion": "表达了诗人对白鹅的喜爱之情，以及对大自然美好事物的赞美，展现了童真童趣。",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "goose",
      "lake",
      "white"
    ]
  },
  {
    "id": 2,
    "title": "静夜思",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "床前明月光，疑是地上霜。举头望明月，低头思故乡。",
    "puzzleSentence": "举头望明月",
    "scrambledWords": [
      "月",
      "明",
      "望",
      "头",
      "举"
    ],
    "meaning": "明亮的月光洒在床前，好像地上泛起了一层白霜。抬头望着天上的明月，低下头不禁思念起远方的故乡。",
    "emotion": "表达了诗人客居他乡时深切的思乡之情，以及对故乡亲人的无限眷恋，是千古传诵的思乡名篇。",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": 101,
    "keywords": [
      "moon",
      "night",
      "hometown"
    ]
  },
  {
    "id": 3,
    "title": "春晓",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。",
    "puzzleSentence": "处处闻啼鸟",
    "scrambledWords": [
      "鸟",
      "啼",
      "闻",
      "处",
      "处"
    ],
    "meaning": "春天的夜晚睡得香甜，不知不觉天已经亮了。醒来时到处都能听到鸟儿的啼叫声。想起昨夜的风雨声，不知道有多少花儿被打落了。",
    "emotion": "表达了诗人对春天的喜爱和对落花的惋惜之情，流露出对美好事物消逝的淡淡忧伤。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 102,
    "keywords": [
      "spring",
      "bird",
      "flower"
    ]
  },
  {
    "id": 4,
    "title": "望庐山瀑布",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。",
    "puzzleSentence": "飞流直下三千尺",
    "scrambledWords": [
      "尺",
      "千",
      "三",
      "下",
      "直",
      "流",
      "飞"
    ],
    "meaning": "阳光照耀下的香炉峰升起紫色的云烟，远远望去瀑布像一条白练挂在山前。飞流直泻而下仿佛有三千尺，让人怀疑是银河从九天之上倾泻下来。",
    "emotion": "表达了诗人对庐山瀑布壮丽景色的赞美和惊叹，展现了诗人豪放不羁的浪漫主义情怀和丰富的想象力。",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 150
    },
    "bindSceneItem": 103,
    "keywords": [
      "waterfall",
      "mountain",
      "river"
    ]
  },
  {
    "id": 5,
    "title": "赋得古原草送别",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "离离原上草，一岁一枯荣。野火烧不尽，春风吹又生。远芳侵古道，晴翠接荒城。又送王孙去，萋萋满别情。",
    "puzzleSentence": "野火烧不尽",
    "scrambledWords": [
      "尽",
      "不",
      "烧",
      "火",
      "野"
    ],
    "meaning": "原野上的青草茂盛，每年都经历枯萎和繁荣。野火无法将它烧尽，春风一吹它又重新生长。芳草的香气弥漫在古老的道路上，翠绿的颜色一直延伸到荒凉的城池。又要送别远行的朋友，茂盛的青草也充满了离别之情。",
    "emotion": "借草的顽强生命力来歌颂生命的坚韧不拔，同时表达了送别友人时的依依不舍之情。",
    "grade": "小学必背",
    "reward": {
      "wood": 25,
      "poetryPoint": 130
    },
    "bindSceneItem": null,
    "keywords": [
      "grass",
      "fire",
      "spring"
    ]
  },
  {
    "id": 6,
    "title": "登鹳雀楼",
    "author": "王之涣",
    "dynasty": "唐",
    "fullText": "白日依山尽，黄河入海流。欲穷千里目，更上一层楼。",
    "puzzleSentence": "更上一层楼",
    "scrambledWords": [
      "楼",
      "层",
      "一",
      "上",
      "更"
    ],
    "meaning": "夕阳依傍着西山慢慢落下，滔滔黄河向着大海奔流。想要看到更远的风景，就要再登上更高的一层楼。",
    "emotion": "表达了诗人积极向上的进取精神和高瞻远瞩的胸怀，蕴含着「站得高才能看得远」的人生哲理。",
    "grade": "小学必背",
    "reward": {
      "wood": 25,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "tower",
      "river",
      "mountain"
    ]
  },
  {
    "id": 7,
    "title": "江雪",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。",
    "puzzleSentence": "独钓寒江雪",
    "scrambledWords": [
      "雪",
      "江",
      "寒",
      "钓",
      "独"
    ],
    "meaning": "所有的山上都看不到飞鸟的踪影，所有的道路上都没有行人的足迹。只有一位披着蓑衣、戴着斗笠的老翁，独自坐在小船上，在寒冷的江面上垂钓。",
    "emotion": "通过描绘孤独的渔翁形象，表达了诗人被贬后孤独寂寞的心境，以及不屈服于环境、保持高洁品格的精神追求。",
    "grade": "小学必背",
    "reward": {
      "wood": 25,
      "poetryPoint": 130
    },
    "bindSceneItem": null,
    "keywords": [
      "snow",
      "river",
      "fishing"
    ]
  },
  {
    "id": 8,
    "title": "寻隐者不遇",
    "author": "贾岛",
    "dynasty": "唐",
    "fullText": "松下问童子，言师采药去。只在此山中，云深不知处。",
    "puzzleSentence": "云深不知处",
    "scrambledWords": [
      "处",
      "知",
      "不",
      "深",
      "云"
    ],
    "meaning": "在松树下询问隐者的童子，他说师父采药去了。只知道就在这座山中，但云雾缭绕，不知道他在什么地方。",
    "emotion": "表达了诗人对隐居生活的向往，以及寻访不遇的惆怅之情，同时也赞美了隐者超然物外的高洁品格。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "pine",
      "mountain",
      "cloud"
    ]
  },
  {
    "id": 9,
    "title": "所见",
    "author": "袁枚",
    "dynasty": "清",
    "fullText": "牧童骑黄牛，歌声振林樾。意欲捕鸣蝉，忽然闭口立。",
    "puzzleSentence": "牧童骑黄牛",
    "scrambledWords": [
      "牛",
      "黄",
      "骑",
      "童",
      "牧"
    ],
    "meaning": "牧童骑在黄牛背上，嘹亮的歌声在树林中回荡。忽然想要捕捉树上鸣叫的知了，就马上停止唱歌，静静地站在那里。",
    "emotion": "描绘了一幅生动有趣的乡村生活画面，表达了诗人对田园生活的喜爱和对儿童天真烂漫的赞美。",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "shepherd",
      "cow",
      "cicada"
    ]
  },
  {
    "id": 10,
    "title": "小池",
    "author": "杨万里",
    "dynasty": "宋",
    "fullText": "泉眼无声惜细流，树阴照水爱晴柔。小荷才露尖尖角，早有蜻蜓立上头。",
    "puzzleSentence": "小荷才露尖尖角",
    "scrambledWords": [
      "角",
      "尖",
      "尖",
      "露",
      "才",
      "荷",
      "小"
    ],
    "meaning": "泉眼悄然无声，仿佛珍惜着细细的水流；树荫倒映在水面上，似乎喜爱这晴天里柔和的风光。小小的荷叶才刚刚露出尖尖的角，就已经有蜻蜓停落在上面了。",
    "emotion": "表达了诗人对初夏小池塘美景的喜爱，以及对新生事物的敏锐观察和赞美，充满了生机和情趣。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "pond",
      "lotus",
      "dragonfly"
    ]
  },
  {
    "id": 11,
    "title": "村居",
    "author": "高鼎",
    "dynasty": "清",
    "fullText": "草长莺飞二月天，拂堤杨柳醉春烟。儿童散学归来早，忙趁东风放纸鸢。",
    "puzzleSentence": "忙趁东风放纸鸢",
    "scrambledWords": [
      "鸢",
      "纸",
      "放",
      "风",
      "东",
      "趁",
      "忙"
    ],
    "meaning": "农历二月，青草渐渐发芽生长，黄莺飞来飞去。杨柳的枝条轻拂着堤岸，在水泽和草木间蒸发的水汽，如同烟雾般凝聚着。村里的孩子们放学回来得早，赶紧趁着东风把风筝放上蓝天。",
    "emotion": "描绘了一幅生机勃勃的乡村春景图，表达了诗人对春天的喜爱和对儿童欢乐生活的赞美。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "spring",
      "kite",
      "willow"
    ]
  },
  {
    "id": 12,
    "title": "池上",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "小娃撑小艇，偷采白莲回。不解藏踪迹，浮萍一道开。",
    "puzzleSentence": "偷采白莲回",
    "scrambledWords": [
      "回",
      "莲",
      "白",
      "采",
      "偷"
    ],
    "meaning": "一个小孩撑着小船，偷偷地采了白莲回来。他不知道怎么掩藏踪迹，水面的浮萍上留下了一条船儿划过的痕迹。",
    "emotion": "通过描写小娃偷采白莲的情景，表现了儿童的天真可爱和纯朴，流露出诗人对乡村生活的喜爱。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "pond",
      "lotus",
      "child"
    ]
  },
  {
    "id": 13,
    "title": "悯农·其一",
    "author": "李绅",
    "dynasty": "唐",
    "fullText": "春种一粒粟，秋收万颗子。四海无闲田，农夫犹饿死。",
    "puzzleSentence": "秋收万颗子",
    "scrambledWords": [
      "子",
      "颗",
      "万",
      "收",
      "秋"
    ],
    "meaning": "春天播种下一粒种子，秋天就可以收获很多粮食。普天之下没有荒废不种的田地，却仍然有农民被饿死。",
    "emotion": "深刻揭示了农民辛勤劳作却依然贫困的社会现实，表达了诗人对劳动人民的深切同情和对不合理社会制度的批判。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "farmer",
      "harvest",
      "grain"
    ]
  },
  {
    "id": 14,
    "title": "悯农·其二",
    "author": "李绅",
    "dynasty": "唐",
    "fullText": "锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。",
    "puzzleSentence": "粒粒皆辛苦",
    "scrambledWords": [
      "苦",
      "辛",
      "皆",
      "粒",
      "粒"
    ],
    "meaning": "农民在正午烈日下锄禾，汗水滴落在禾苗下的泥土里。有谁知道盘中的饭食，每一粒都是农民辛苦劳动得来的。",
    "emotion": "表达了诗人对农民辛勤劳动的赞美和对粮食来之不易的感慨，告诫人们要珍惜粮食、尊重劳动。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "farmer",
      "sweat",
      "rice"
    ]
  },
  {
    "id": 15,
    "title": "咏柳",
    "author": "贺知章",
    "dynasty": "唐",
    "fullText": "碧玉妆成一树高，万条垂下绿丝绦。不知细叶谁裁出，二月春风似剪刀。",
    "puzzleSentence": "二月春风似剪刀",
    "scrambledWords": [
      "刀",
      "剪",
      "似",
      "风",
      "春",
      "月",
      "二"
    ],
    "meaning": "高高的柳树像是用碧玉装扮而成，千万条柳枝垂下来像绿色的丝带。不知道这细细的柳叶是谁裁剪出来的，原来是二月的春风像剪刀一样裁出。",
    "emotion": "通过对柳树的赞美，表达了诗人对春天的喜爱和对大自然神奇造化的赞叹，想象新奇，比喻巧妙。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "willow",
      "spring",
      "wind"
    ]
  },
  {
    "id": 16,
    "title": "回乡偶书",
    "author": "贺知章",
    "dynasty": "唐",
    "fullText": "少小离家老大回，乡音无改鬓毛衰。儿童相见不相识，笑问客从何处来。",
    "puzzleSentence": "乡音无改鬓毛衰",
    "scrambledWords": [
      "衰",
      "毛",
      "鬓",
      "改",
      "无",
      "音",
      "乡"
    ],
    "meaning": "年少时离开家乡，到老了才回来。乡音没有改变，但两鬓的头发已经斑白稀疏。家乡的儿童见了我都不认识，笑着问我是从哪里来的客人。",
    "emotion": "表达了诗人久别回乡时既喜悦又感慨的复杂心情，流露出对时光流逝、物是人非的深深感叹。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "hometown",
      "return",
      "child"
    ]
  },
  {
    "id": 17,
    "title": "凉州词",
    "author": "王之涣",
    "dynasty": "唐",
    "fullText": "黄河远上白云间，一片孤城万仞山。羌笛何须怨杨柳，春风不度玉门关。",
    "puzzleSentence": "春风不度玉门关",
    "scrambledWords": [
      "关",
      "门",
      "玉",
      "度",
      "不",
      "风",
      "春"
    ],
    "meaning": "黄河好像从白云间奔流而来，玉门关孤独地耸立在高山之中。何必用羌笛吹奏那哀怨的《折杨柳》曲呢，春风本来就吹不到玉门关外。",
    "emotion": "描绘了边塞的苍凉壮阔，表达了戍边将士的思乡之情，同时也流露出对边塞艰苦生活的感慨。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "border",
      "river",
      "wind"
    ]
  },
  {
    "id": 18,
    "title": "出塞",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "秦时明月汉时关，万里长征人未还。但使龙城飞将在，不教胡马度阴山。",
    "puzzleSentence": "不教胡马度阴山",
    "scrambledWords": [
      "山",
      "阴",
      "度",
      "马",
      "胡",
      "教",
      "不"
    ],
    "meaning": "依旧是秦汉时的明月和边关，万里出征的将士至今还没有回来。如果有像李广那样的飞将军镇守边关，就不会让胡人的骑兵越过阴山。",
    "emotion": "表达了诗人对边塞战争的关注和对良将的渴望，同时也流露出对戍边将士的同情和对和平的向往。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "border",
      "moon",
      "war"
    ]
  },
  {
    "id": 19,
    "title": "芙蓉楼送辛渐",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "寒雨连江夜入吴，平明送客楚山孤。洛阳亲友如相问，一片冰心在玉壶。",
    "puzzleSentence": "一片冰心在玉壶",
    "scrambledWords": [
      "壶",
      "玉",
      "在",
      "心",
      "冰",
      "片",
      "一"
    ],
    "meaning": "冷雨连着江水，夜里来到吴地。天亮时送别友人，只见楚山孤独地矗立。如果洛阳的亲友问起我的情况，就说我的心像玉壶里的冰一样纯洁。",
    "emotion": "表达了诗人送别友人时的依依不舍，同时也表明自己冰清玉洁、坚贞不渝的品格和操守。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "farewell",
      "rain",
      "heart"
    ]
  },
  {
    "id": 20,
    "title": "鹿柴",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "空山不见人，但闻人语响。返景入深林，复照青苔上。",
    "puzzleSentence": "但闻人语响",
    "scrambledWords": [
      "响",
      "语",
      "人",
      "闻",
      "但"
    ],
    "meaning": "空旷的山中看不见人，只听到人说话的声音。夕阳的余晖射入深林，又照在青苔上面。",
    "emotion": "通过描绘空山深林的幽静景色，表达了诗人对大自然的热爱和对宁静生活的向往，体现了禅意和空灵之美。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "forest",
      "quiet"
    ]
  },
  {
    "id": 21,
    "title": "竹里馆",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "独坐幽篁里，弹琴复长啸。深林人不知，明月来相照。",
    "puzzleSentence": "独坐幽篁里",
    "scrambledWords": [
      "里",
      "篁",
      "幽",
      "坐",
      "独"
    ],
    "meaning": "独自坐在幽深的竹林里，一边弹琴一边高歌长啸。深深的山林中无人知晓，只有一轮明月静静地陪伴着我。",
    "emotion": "表达了诗人隐居生活的闲适自得，以及与自然为伴、超然物外的高雅情趣和淡泊心境。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "bamboo",
      "moon",
      "quiet"
    ]
  },
  {
    "id": 22,
    "title": "送元二使安西",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "渭城朝雨浥轻尘，客舍青青柳色新。劝君更尽一杯酒，西出阳关无故人。",
    "puzzleSentence": "劝君更尽一杯酒",
    "scrambledWords": [
      "酒",
      "杯",
      "一",
      "尽",
      "更",
      "君",
      "劝"
    ],
    "meaning": "渭城早晨的细雨湿润了路上的尘土，旅店旁的柳树在雨后显得格外青翠。劝你再干一杯离别的酒吧，向西出了阳关就再也没有老朋友了。",
    "emotion": "表达了诗人对即将远行友人的深厚情谊和依依惜别之情，是千古传诵的送别名篇。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "farewell",
      "wine",
      "rain"
    ]
  },
  {
    "id": 23,
    "title": "九月九日忆山东兄弟",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "独在异乡为异客，每逢佳节倍思亲。遥知兄弟登高处，遍插茱萸少一人。",
    "puzzleSentence": "每逢佳节倍思亲",
    "scrambledWords": [
      "亲",
      "思",
      "倍",
      "节",
      "佳",
      "逢",
      "每"
    ],
    "meaning": "独自一人在他乡作客，每逢佳节就更加思念亲人。遥想兄弟们今天登高的时候，头上都插着茱萸，却唯独少了我一个人。",
    "emotion": "表达了诗人身在异乡、思念亲人的深切感情，「每逢佳节倍思亲」成为千古名句，道出了游子的共同心声。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "festival",
      "family",
      "miss"
    ]
  },
  {
    "id": 24,
    "title": "别董大",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "千里黄云白日曛，北风吹雁雪纷纷。莫愁前路无知己，天下谁人不识君。",
    "puzzleSentence": "天下谁人不识君",
    "scrambledWords": [
      "君",
      "识",
      "不",
      "人",
      "谁",
      "下",
      "天"
    ],
    "meaning": "千里黄云遮蔽了天空，太阳也变得昏暗，北风吹着大雁，雪花纷纷飘落。不要担心前路没有知心朋友，天下有谁不认识你呢？",
    "emotion": "在送别的悲凉氛围中，诗人以豪迈的语气鼓励友人，表达了对友人才华的肯定和真挚的友情，充满了积极向上的力量。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "farewell",
      "snow",
      "friend"
    ]
  },
  {
    "id": 25,
    "title": "古朗月行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "小时不识月，呼作白玉盘。又疑瑶台镜，飞在青云端。",
    "puzzleSentence": "呼作白玉盘",
    "scrambledWords": [
      "盘",
      "玉",
      "白",
      "作",
      "呼"
    ],
    "meaning": "小时候不认识月亮，把它叫做白玉盘。又怀疑它是瑶台上的镜子，飞到了青云之上。",
    "emotion": "以儿童的视角描写月亮，表达了诗人对童年天真烂漫时光的怀念，充满了童趣和想象力。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "child",
      "jade"
    ]
  },
  {
    "id": 26,
    "title": "望天门山",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天门中断楚江开，碧水东流至此回。两岸青山相对出，孤帆一片日边来。",
    "puzzleSentence": "两岸青山相对出",
    "scrambledWords": [
      "出",
      "对",
      "相",
      "山",
      "青",
      "岸",
      "两"
    ],
    "meaning": "天门山从中间断开，让楚江得以奔流而过，碧绿的江水向东流去，在这里回旋。两岸的青山相对耸立，一叶孤舟从太阳升起的地方驶来。",
    "emotion": "描绘了天门山雄伟壮观的景色，表达了诗人对祖国山河的热爱和豪迈奔放的情怀。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "river",
      "sail"
    ]
  },
  {
    "id": 27,
    "title": "赠汪伦",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "李白乘舟将欲行，忽闻岸上踏歌声。桃花潭水深千尺，不及汪伦送我情。",
    "puzzleSentence": "不及汪伦送我情",
    "scrambledWords": [
      "情",
      "我",
      "送",
      "伦",
      "汪",
      "及",
      "不"
    ],
    "meaning": "李白乘船将要离开，忽然听到岸上传来踏歌的声音。桃花潭的水即使有千尺深，也比不上汪伦送我的情谊深厚。",
    "emotion": "表达了诗人与汪伦之间深厚的友情，用夸张的手法将友情与潭水相比，真挚感人。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "farewell",
      "friend",
      "peach"
    ]
  },
  {
    "id": 28,
    "title": "黄鹤楼送孟浩然之广陵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。",
    "puzzleSentence": "唯见长江天际流",
    "scrambledWords": [
      "流",
      "际",
      "天",
      "江",
      "长",
      "见",
      "唯"
    ],
    "meaning": "老朋友在黄鹤楼与我辞别，在烟花烂漫的三月去往扬州。孤帆的影子渐渐消失在碧空尽头，只看见长江水向天边流去。",
    "emotion": "表达了诗人送别友人时的依依不舍之情，通过描写目送孤帆远去的场景，将离别的惆怅表现得淋漓尽致。",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 150
    },
    "bindSceneItem": null,
    "keywords": [
      "yangtze",
      "sail",
      "parting"
    ]
  },
  {
    "id": 29,
    "title": "早发白帝城",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。",
    "puzzleSentence": "轻舟已过万重山",
    "scrambledWords": [
      "山",
      "重",
      "万",
      "过",
      "已",
      "舟",
      "轻"
    ],
    "meaning": "清晨告别彩云缭绕的白帝城，千里之遥的江陵一天就能到达。两岸猿猴的叫声不断回响，轻快的小船已经驶过了万重山峦。",
    "emotion": "诗人遇赦后心情愉快，通过描写舟行之快，表达了轻松喜悦的心情和对自由的向往。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "boat",
      "mountain",
      "river"
    ]
  },
  {
    "id": 30,
    "title": "绝句",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。",
    "puzzleSentence": "一行白鹭上青天",
    "scrambledWords": [
      "天",
      "青",
      "上",
      "鹭",
      "白",
      "行",
      "一"
    ],
    "meaning": "两只黄鹂在翠绿的柳树上鸣叫，一行白鹭飞向蔚蓝的天空。窗户里可以看到西岭千年不化的积雪，门前停泊着从东吴远道而来的船只。",
    "emotion": "描绘了一幅明丽的春景图，表达了诗人对和平安定生活的喜悦和对美好自然的热爱。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "bird",
      "willow",
      "sky"
    ]
  },
  {
    "id": 31,
    "title": "春夜喜雨",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "好雨知时节，当春乃发生。随风潜入夜，润物细无声。",
    "puzzleSentence": "润物细无声",
    "scrambledWords": [
      "声",
      "无",
      "细",
      "物",
      "润"
    ],
    "meaning": "好雨似乎知道时节的需要，在春天来临时就下起来了。它随着春风悄悄地在夜里降临，细细地滋润着万物，却没有一点声音。",
    "emotion": "表达了诗人对春雨的喜爱和赞美，歌颂了春雨默默无闻、无私奉献的精神品质。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "rain",
      "spring",
      "night"
    ]
  },
  {
    "id": 32,
    "title": "江畔独步寻花",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "黄四娘家花满蹊，千朵万朵压枝低。留连戏蝶时时舞，自在娇莺恰恰啼。",
    "puzzleSentence": "自在娇莺恰恰啼",
    "scrambledWords": [
      "啼",
      "恰",
      "恰",
      "莺",
      "娇",
      "在",
      "自"
    ],
    "meaning": "黄四娘家的小路上开满了鲜花，千朵万朵把枝条都压弯了。蝴蝶在花丛中流连忘返，时时翩翩起舞，黄莺自由自在地欢快啼叫。",
    "emotion": "描绘了一幅春日赏花的美丽画面，表达了诗人对春天美景的喜爱和对安定生活的珍惜。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "butterfly",
      "bird"
    ]
  },
  {
    "id": 33,
    "title": "枫桥夜泊",
    "author": "张继",
    "dynasty": "唐",
    "fullText": "月落乌啼霜满天，江枫渔火对愁眠。姑苏城外寒山寺，夜半钟声到客船。",
    "puzzleSentence": "夜半钟声到客船",
    "scrambledWords": [
      "船",
      "客",
      "到",
      "声",
      "钟",
      "半",
      "夜"
    ],
    "meaning": "月亮落下去了，乌鸦啼叫着，寒霜满天。面对江边的枫树和渔船上的灯火，我满怀愁绪难以入眠。姑苏城外的寒山寺，半夜里敲响的钟声传到了我乘坐的客船上。",
    "emotion": "通过描写秋夜江边的景色，表达了诗人羁旅他乡的孤独愁苦之情，意境深远，是千古传诵的名篇。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "night",
      "bell",
      "boat"
    ]
  },
  {
    "id": 34,
    "title": "滁州西涧",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "独怜幽草涧边生，上有黄鹂深树鸣。春潮带雨晚来急，野渡无人舟自横。",
    "puzzleSentence": "野渡无人舟自横",
    "scrambledWords": [
      "横",
      "自",
      "舟",
      "人",
      "无",
      "渡",
      "野"
    ],
    "meaning": "我独爱那涧边生长的幽草，树丛深处有黄鹂在鸣叫。傍晚时分，春潮夹带着春雨急急地涌来，野外的渡口没有行人，只有一只小船独自横在水面上。",
    "emotion": "描绘了一幅恬静幽美的春涧图景，表达了诗人恬淡闲适的心境和对自然的热爱。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "stream",
      "boat",
      "rain"
    ]
  },
  {
    "id": 35,
    "title": "游子吟",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "慈母手中线，游子身上衣。临行密密缝，意恐迟迟归。谁言寸草心，报得三春晖。",
    "puzzleSentence": "谁言寸草心",
    "scrambledWords": [
      "心",
      "草",
      "寸",
      "言",
      "谁"
    ],
    "meaning": "慈祥的母亲手里拿着针线，为即将远行的儿子缝制衣服。临行前一针针密密地缝着，担心儿子迟迟不能回来。谁说像小草那样微弱的孝心，能够报答得了像春天阳光般的母爱呢？",
    "emotion": "歌颂了伟大无私的母爱，表达了诗人对母亲深深的感激和敬爱之情，是千古传诵的母爱颂歌。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "mother",
      "love",
      "travel"
    ]
  },
  {
    "id": 36,
    "title": "早春呈水部张十八员外",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "天街小雨润如酥，草色遥看近却无。最是一年春好处，绝胜烟柳满皇都。",
    "puzzleSentence": "草色遥看近却无",
    "scrambledWords": [
      "无",
      "却",
      "近",
      "看",
      "遥",
      "色",
      "草"
    ],
    "meaning": "京城的街道上细雨纷纷，雨丝润滑如酥油。远远望去，草色依稀可见，走近一看却又似乎没有了。这正是一年中春天最美好的时节，远远胜过烟柳满城的暮春景色。",
    "emotion": "描绘了早春时节细雨润草的美景，表达了诗人对早春的喜爱和赞美，以及对美好事物的敏锐感受。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "spring",
      "rain",
      "grass"
    ]
  },
  {
    "id": 37,
    "title": "渔歌子",
    "author": "张志和",
    "dynasty": "唐",
    "fullText": "西塞山前白鹭飞，桃花流水鳜鱼肥。青箬笠，绿蓑衣，斜风细雨不须归。",
    "puzzleSentence": "斜风细雨不须归",
    "scrambledWords": [
      "归",
      "须",
      "不",
      "雨",
      "细",
      "风",
      "斜"
    ],
    "meaning": "西塞山前白鹭在自由地飞翔，桃花盛开，江水上涨，鳜鱼正肥美。戴着青色的斗笠，披着绿色的蓑衣，在斜风细雨中垂钓，不想回家。",
    "emotion": "描绘了一幅优美的江南春景图，表达了诗人对隐居生活的向往和对自然的热爱，充满了闲适自得的情趣。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "fishing",
      "rain",
      "peach"
    ]
  },
  {
    "id": 38,
    "title": "塞下曲",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "刀",
      "弓",
      "满",
      "雪",
      "大"
    ],
    "meaning": "夜色漆黑，大雁高飞，敌军首领趁夜逃跑。正要带领轻骑兵追赶，大雪纷飞，落满了弓箭和战刀。",
    "emotion": "描写了边塞将士在艰苦环境中英勇作战的场景，表达了对将士们不畏艰险、保家卫国精神的赞美。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "snow",
      "war",
      "night"
    ]
  },
  {
    "id": 39,
    "title": "望洞庭",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "湖光秋月两相和，潭面无风镜未磨。遥望洞庭山水翠，白银盘里一青螺。",
    "puzzleSentence": "白银盘里一青螺",
    "scrambledWords": [
      "螺",
      "青",
      "一",
      "里",
      "盘",
      "银",
      "白"
    ],
    "meaning": "洞庭湖的湖光与秋月交相辉映，湖面风平浪静，像一面没有打磨过的铜镜。远远望去，洞庭湖山水一片翠绿，就像白银盘里盛放着一枚青螺。",
    "emotion": "通过精妙的比喻描绘了洞庭湖的秋夜美景，表达了诗人对自然美景的热爱和赞叹。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "lake",
      "moon",
      "autumn"
    ]
  },
  {
    "id": 40,
    "title": "浪淘沙",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "九曲黄河万里沙，浪淘风簸自天涯。如今直上银河去，同到牵牛织女家。",
    "puzzleSentence": "浪淘风簸自天涯",
    "scrambledWords": [
      "涯",
      "天",
      "自",
      "簸",
      "风",
      "淘",
      "浪"
    ],
    "meaning": "九曲黄河携带着万里黄沙，波涛汹涌，风浪颠簸，从天边奔流而来。如今我要沿着黄河直上银河，去拜访牛郎织女的家。",
    "emotion": "通过描写黄河的壮阔气势，表达了诗人豪迈奔放的情怀和丰富的想象力。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "river",
      "wave",
      "sky"
    ]
  },
  {
    "id": 41,
    "title": "题李凝幽居",
    "author": "贾岛",
    "dynasty": "唐",
    "fullText": "闲居少邻并，草径入荒园。鸟宿池边树，僧敲月下门。过桥分野色，移石动云根。暂去还来此，幽期不负言。",
    "puzzleSentence": "僧敲月下门",
    "scrambledWords": [
      "门",
      "下",
      "月",
      "敲",
      "僧"
    ],
    "meaning": "悠闲地住在这里，很少有邻居，杂草丛生的小路通向荒芜的园子。鸟儿栖息在池边的树上，僧人在月光下敲门。走过小桥可以看到原野的景色，移动石头惊动了云脚。暂时离开还会再来，不会辜负这幽静的约定。",
    "emotion": "描绘了幽静的隐居环境，表达了诗人对隐逸生活的向往和对友人的真挚情谊。「推敲」一词即出自此诗。",
    "grade": "初中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 113,
    "keywords": [
      "monk",
      "moon",
      "quiet"
    ]
  },
  {
    "id": 42,
    "title": "剑客",
    "author": "贾岛",
    "dynasty": "唐",
    "fullText": "十年磨一剑，霜刃未曾试。今日把示君，谁有不平事？",
    "puzzleSentence": "霜刃未曾试",
    "scrambledWords": [
      "试",
      "曾",
      "未",
      "刃",
      "霜"
    ],
    "meaning": "花了十年时间磨出一把宝剑，剑刃锋利如霜却从未试过。今天把它拿出来给你看，谁有不平之事需要我来解决？",
    "emotion": "借剑客之口表达了诗人渴望施展才华、建功立业的抱负，以及对不平之事的愤慨和侠义精神。",
    "grade": "初中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 120,
    "keywords": [
      "sword",
      "hero",
      "justice"
    ]
  },
  {
    "id": 43,
    "title": "菊花",
    "author": "元稹",
    "dynasty": "唐",
    "fullText": "秋丛绕舍似陶家，遍绕篱边日渐斜。不是花中偏爱菊，此花开尽更无花。",
    "puzzleSentence": "此花开尽更无花",
    "scrambledWords": [
      "花",
      "无",
      "更",
      "尽",
      "开",
      "花",
      "此"
    ],
    "meaning": "一丛丛菊花围绕着房屋，好像到了陶渊明的家。我绕着篱笆观赏菊花，不知不觉太阳已经西斜。不是我在百花中偏爱菊花，而是菊花开过之后就再也没有别的花可赏了。",
    "emotion": "表达了诗人对菊花的喜爱，赞美菊花不畏严寒、傲霜开放的品格，也暗含对高洁品质的追求。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 112,
    "keywords": [
      "chrysanthemum",
      "autumn",
      "love"
    ]
  },
  {
    "id": 44,
    "title": "离思五首·其四",
    "author": "元稹",
    "dynasty": "唐",
    "fullText": "曾经沧海难为水，除却巫山不是云。取次花丛懒回顾，半缘修道半缘君。",
    "puzzleSentence": "除却巫山不是云",
    "scrambledWords": [
      "云",
      "是",
      "不",
      "山",
      "巫",
      "却",
      "除"
    ],
    "meaning": "曾经见过大海的人，再看别的水就觉得不值一提；除了巫山的云彩，别处的云都不能称之为云。即使从花丛中走过也懒得回头看，一半是因为修道，一半是因为想念你。",
    "emotion": "表达了诗人对亡妻深切的思念和忠贞不渝的爱情，用沧海、巫山比喻爱情的深厚，成为千古爱情名句。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 108,
    "keywords": [
      "love",
      "sea",
      "cloud"
    ]
  },
  {
    "id": 45,
    "title": "行宫",
    "author": "元稹",
    "dynasty": "唐",
    "fullText": "寥落古行宫，宫花寂寞红。白头宫女在，闲坐说玄宗。",
    "puzzleSentence": "闲坐说玄宗",
    "scrambledWords": [
      "宗",
      "玄",
      "说",
      "坐",
      "闲"
    ],
    "meaning": "空旷冷落的古旧行宫，宫中的花儿寂寞地开着。几个白发苍苍的宫女还在，闲坐着谈论唐玄宗当年的往事。",
    "emotion": "通过描写荒凉的行宫和白头宫女，表达了对历史兴衰的感慨和对时光流逝的惋惜，寓意深远。",
    "grade": "初中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 103,
    "keywords": [
      "palace",
      "history",
      "lonely"
    ]
  },
  {
    "id": 46,
    "title": "大林寺桃花",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "人间四月芳菲尽，山寺桃花始盛开。长恨春归无觅处，不知转入此中来。",
    "puzzleSentence": "山寺桃花始盛开",
    "scrambledWords": [
      "开",
      "盛",
      "始",
      "花",
      "桃",
      "寺",
      "山"
    ],
    "meaning": "人间四月百花已经凋谢，山上寺庙里的桃花才刚刚盛开。常常遗憾春天离去无处寻觅，没想到它竟然转到这里来了。",
    "emotion": "表达了诗人在山寺意外发现春天的惊喜之情，以及对美好事物的珍惜和对自然的热爱。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 101,
    "keywords": [
      "peach",
      "temple",
      "spring"
    ]
  },
  {
    "id": 47,
    "title": "暮江吟",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "一道残阳铺水中，半江瑟瑟半江红。可怜九月初三夜，露似真珠月似弓。",
    "puzzleSentence": "露似真珠月似弓",
    "scrambledWords": [
      "弓",
      "似",
      "月",
      "珠",
      "真",
      "似",
      "露"
    ],
    "meaning": "一道残阳铺洒在江面上，江水一半呈现碧绿色，一半呈现红色。最可爱的是九月初三的夜晚，露珠像珍珠一样晶莹，月亮像弯弓一样挂在天空。",
    "emotion": "描绘了傍晚江边的美丽景色，表达了诗人对自然美景的喜爱和闲适愉悦的心情。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 106,
    "keywords": [
      "sunset",
      "river",
      "moon"
    ]
  },
  {
    "id": 48,
    "title": "钱塘湖春行",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "孤山寺北贾亭西，水面初平云脚低。几处早莺争暖树，谁家新燕啄春泥。",
    "puzzleSentence": "谁家新燕啄春泥",
    "scrambledWords": [
      "泥",
      "春",
      "啄",
      "燕",
      "新",
      "家",
      "谁"
    ],
    "meaning": "从孤山寺的北面到贾亭的西面，湖面春水刚与堤平，白云低垂。几只早出的黄莺争着飞向向阳的树木，不知谁家新来的燕子正衔着春泥筑巢。",
    "emotion": "描绘了西湖早春的生机勃勃景象，表达了诗人对春天的喜爱和游览西湖时的愉悦心情。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 105,
    "keywords": [
      "spring",
      "lake",
      "bird"
    ]
  },
  {
    "id": 49,
    "title": "忆江南",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "江南好，风景旧曾谙。日出江花红胜火，春来江水绿如蓝。能不忆江南？",
    "puzzleSentence": "春来江水绿如蓝",
    "scrambledWords": [
      "蓝",
      "如",
      "绿",
      "水",
      "江",
      "来",
      "春"
    ],
    "meaning": "江南的风景多么美好，那里的风景我曾经非常熟悉。日出时江边的花朵比火还要红艳，春天来临时江水绿得像蓝草一样。怎能不让人怀念江南呢？",
    "emotion": "表达了诗人对江南美景的深深怀念和赞美之情，用鲜明的色彩描绘出江南春天的美丽画卷。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 114,
    "keywords": [
      "jiangnan",
      "spring",
      "river"
    ]
  },
  {
    "id": 50,
    "title": "江南春",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "千里莺啼绿映红，水村山郭酒旗风。南朝四百八十寺，多少楼台烟雨中。",
    "puzzleSentence": "多少楼台烟雨中",
    "scrambledWords": [
      "中",
      "雨",
      "烟",
      "台",
      "楼",
      "少",
      "多"
    ],
    "meaning": "千里江南，到处莺歌燕舞，绿树红花相映成趣，水边的村庄、山边的城郭，酒旗在风中飘扬。南朝遗留下来的四百八十座寺庙，有多少楼台掩映在迷蒙的烟雨之中。",
    "emotion": "描绘了江南春天的美丽景色，同时借南朝寺庙表达了对历史兴亡的感慨，情景交融。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 103,
    "keywords": [
      "jiangnan",
      "temple",
      "rain"
    ]
  },
  {
    "id": 51,
    "title": "清明",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "清明时节雨纷纷，路上行人欲断魂。借问酒家何处有，牧童遥指杏花村。",
    "puzzleSentence": "牧童遥指杏花村",
    "scrambledWords": [
      "村",
      "花",
      "杏",
      "指",
      "遥",
      "童",
      "牧"
    ],
    "meaning": "清明节这天细雨纷纷，路上的行人心情愁苦，好像丢了魂似的。请问哪里有酒家？牧童远远地指着杏花村的方向。",
    "emotion": "描写了清明时节的凄迷景象和行人的愁苦心情，同时也表达了对美好事物的向往，意境优美。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 107,
    "keywords": [
      "qingming",
      "rain",
      "village"
    ]
  },
  {
    "id": 52,
    "title": "山行",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "远上寒山石径斜，白云生处有人家。停车坐爱枫林晚，霜叶红于二月花。",
    "puzzleSentence": "停车坐爱枫林晚",
    "scrambledWords": [
      "晚",
      "林",
      "枫",
      "爱",
      "坐",
      "车",
      "停"
    ],
    "meaning": "沿着弯曲的石头小路远远地向寒山走去，在白云升起的地方有人家居住。停下车来是因为喜爱这傍晚的枫林，经霜的枫叶比二月的春花还要红艳。",
    "emotion": "描绘了深秋山林的美丽景色，表达了诗人对秋天红叶的喜爱，以及对自然美景的赞叹。",
    "grade": "小学必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 116,
    "keywords": [
      "mountain",
      "maple",
      "autumn"
    ]
  },
  {
    "id": 53,
    "title": "泊秦淮",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "烟笼寒水月笼沙，夜泊秦淮近酒家。商女不知亡国恨，隔江犹唱后庭花。",
    "puzzleSentence": "隔江犹唱后庭花",
    "scrambledWords": [
      "花",
      "庭",
      "后",
      "唱",
      "犹",
      "江",
      "隔"
    ],
    "meaning": "烟雾笼罩着寒冷的江水，月光笼罩着沙滩，夜晚船停泊在秦淮河边靠近酒家的地方。歌女不知道亡国的悲恨，隔着江水还在唱着《玉树后庭花》。",
    "emotion": "借秦淮河畔的歌声，表达了诗人对晚唐统治者沉迷享乐、不思国事的忧虑和批判，充满了忧国忧民之情。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 110,
    "keywords": [
      "qinhuai",
      "night",
      "history"
    ]
  },
  {
    "id": 54,
    "title": "秋夕",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "银烛秋光冷画屏，轻罗小扇扑流萤。天阶夜色凉如水，卧看牵牛织女星。",
    "puzzleSentence": "轻罗小扇扑流萤",
    "scrambledWords": [
      "萤",
      "流",
      "扑",
      "扇",
      "小",
      "罗",
      "轻"
    ],
    "meaning": "银色的蜡烛在秋夜里发出冷冷的光，照着画屏。宫女用轻薄的罗扇扑打着飞舞的萤火虫。夜色中石阶上的凉意像水一样，她躺着仰望天上的牵牛星和织女星。",
    "emotion": "描写了宫女秋夜的孤寂生活，表达了对她们青春虚度、寂寞无聊的同情，含蓄地批判了封建宫廷制度。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 115,
    "keywords": [
      "autumn",
      "star",
      "night"
    ]
  },
  {
    "id": 55,
    "title": "赤壁",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "折戟沉沙铁未销，自将磨洗认前朝。东风不与周郎便，铜雀春深锁二乔。",
    "puzzleSentence": "铜雀春深锁二乔",
    "scrambledWords": [
      "乔",
      "二",
      "锁",
      "深",
      "春",
      "雀",
      "铜"
    ],
    "meaning": "折断的戟沉没在沙中，铁还没有销蚀，我把它磨洗后认出是前朝的遗物。如果东风不给周瑜方便，那么铜雀台的春天就会深深地锁住大乔和小乔了。",
    "emotion": "借赤壁之战的历史，表达了诗人对历史兴亡的感慨，以及对机遇和命运的思考，构思新颖独特。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 111,
    "keywords": [
      "chibi",
      "history",
      "war"
    ]
  },
  {
    "id": 56,
    "title": "寄扬州韩绰判官",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "青山隐隐水迢迢，秋尽江南草未凋。二十四桥明月夜，玉人何处教吹箫？",
    "puzzleSentence": "二十四桥明月夜",
    "scrambledWords": [
      "夜",
      "月",
      "明",
      "桥",
      "四",
      "十",
      "二"
    ],
    "meaning": "青山隐隐约约，绿水悠悠远远，秋天快要过去了，江南的草木还没有凋零。在二十四桥的明月之夜，美人在什么地方教人吹箫呢？",
    "emotion": "表达了诗人对扬州美景和友人的思念之情，描绘了江南秋夜的优美意境，充满了浪漫情调。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 106,
    "keywords": [
      "yangzhou",
      "moon",
      "bridge"
    ]
  },
  {
    "id": 57,
    "title": "夜雨寄北",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "君问归期未有期，巴山夜雨涨秋池。何当共剪西窗烛，却话巴山夜雨时。",
    "puzzleSentence": "何当共剪西窗烛",
    "scrambledWords": [
      "烛",
      "窗",
      "西",
      "剪",
      "共",
      "当",
      "何"
    ],
    "meaning": "你问我回家的日期，我还没有确定的日期。今夜巴山的秋雨涨满了池塘。什么时候我们才能一起在西窗下剪烛夜谈，再说说今夜巴山夜雨的情景呢？",
    "emotion": "表达了诗人羁旅他乡对妻子的深切思念，以及对未来团聚的美好期盼，情真意切，感人至深。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 117,
    "keywords": [
      "rain",
      "night",
      "miss"
    ]
  },
  {
    "id": 58,
    "title": "无题·相见时难别亦难",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "相见时难别亦难，东风无力百花残。春蚕到死丝方尽，蜡炬成灰泪始干。",
    "puzzleSentence": "蜡炬成灰泪始干",
    "scrambledWords": [
      "干",
      "始",
      "泪",
      "灰",
      "成",
      "炬",
      "蜡"
    ],
    "meaning": "相见很难，离别更难，何况是在东风无力、百花凋残的暮春时节。春蚕直到死时丝才吐尽，蜡烛燃成灰烬时泪才流干。",
    "emotion": "用春蚕和蜡烛的比喻，表达了对爱情的执着和至死不渝的深情，成为千古传诵的爱情名句。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 118,
    "keywords": [
      "love",
      "parting",
      "candle"
    ]
  },
  {
    "id": 59,
    "title": "乐游原",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "向晚意不适，驱车登古原。夕阳无限好，只是近黄昏。",
    "puzzleSentence": "夕阳无限好",
    "scrambledWords": [
      "好",
      "限",
      "无",
      "阳",
      "夕"
    ],
    "meaning": "傍晚时分心情不太好，驾着车登上古老的乐游原。夕阳的景色无限美好，只可惜已经接近黄昏了。",
    "emotion": "通过描写夕阳美景，表达了诗人对美好事物即将消逝的惋惜，也暗含对晚唐国势衰微的感慨。",
    "grade": "初中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 103,
    "keywords": [
      "sunset",
      "evening",
      "plain"
    ]
  },
  {
    "id": 60,
    "title": "嫦娥",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "云母屏风烛影深，长河渐落晓星沉。嫦娥应悔偷灵药，碧海青天夜夜心。",
    "puzzleSentence": "碧海青天夜夜心",
    "scrambledWords": [
      "心",
      "夜",
      "夜",
      "天",
      "青",
      "海",
      "碧"
    ],
    "meaning": "云母屏风上映着幽深的烛影，银河渐渐西落，晨星也隐没了。嫦娥应该后悔偷吃了灵药，如今只能面对碧海青天，夜夜孤独寂寞。",
    "emotion": "借嫦娥的孤独寂寞，表达了诗人自己的孤独处境和对人生的感慨，也可能暗含对某种追求的反思。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 113,
    "keywords": [
      "moon",
      "chang'e",
      "lonely"
    ]
  },
  {
    "id": 61,
    "title": "无题·昨夜星辰昨夜风",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "昨夜星辰昨夜风，画楼西畔桂堂东。身无彩凤双飞翼，心有灵犀一点通。",
    "puzzleSentence": "心有灵犀一点通",
    "scrambledWords": [
      "通",
      "点",
      "一",
      "犀",
      "灵",
      "有",
      "心"
    ],
    "meaning": "昨夜的星辰，昨夜的风，在画楼的西边、桂堂的东边。身上没有彩凤那样的双翅可以一起飞翔，但心中却像灵犀一样有一点相通。",
    "emotion": "表达了诗人与心上人虽不能相见，但心灵相通的美好情感，「心有灵犀一点通」成为形容心意相通的千古名句。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 120,
    "keywords": [
      "love",
      "star",
      "heart"
    ]
  },
  {
    "id": 62,
    "title": "霜月",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "初闻征雁已无蝉，百尺楼高水接天。青女素娥俱耐冷，月中霜里斗婵娟。",
    "puzzleSentence": "月中霜里斗婵娟",
    "scrambledWords": [
      "娟",
      "婵",
      "斗",
      "里",
      "霜",
      "中",
      "月"
    ],
    "meaning": "刚听到南飞大雁的叫声，蝉鸣已经消失了。登上百尺高楼，水天相接。霜神青女和月神嫦娥都不怕寒冷，在月光和霜色中比赛谁更美丽。",
    "emotion": "描绘了深秋月夜的清冷美景，通过青女和嫦娥的形象，表达了诗人对高洁品格的赞美和追求。",
    "grade": "高中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 107,
    "keywords": [
      "moon",
      "frost",
      "autumn"
    ]
  },
  {
    "id": 63,
    "title": "金缕衣",
    "author": "杜秋娘",
    "dynasty": "唐",
    "fullText": "劝君莫惜金缕衣，劝君惜取少年时。花开堪折直须折，莫待无花空折枝。",
    "puzzleSentence": "花开堪折直须折",
    "scrambledWords": [
      "折",
      "须",
      "直",
      "折",
      "堪",
      "开",
      "花"
    ],
    "meaning": "劝你不要珍惜华贵的金缕衣，劝你要珍惜少年时光。花开的时候能折就要折，不要等到花谢了只能空折枝条。",
    "emotion": "告诫人们要珍惜青春年华，及时行乐，不要虚度光阴，蕴含着深刻的人生哲理。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 101,
    "keywords": [
      "youth",
      "flower",
      "time"
    ]
  },
  {
    "id": 64,
    "title": "题乌江亭",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "胜败兵家事不期，包羞忍耻是男儿。江东子弟多才俊，卷土重来未可知。",
    "puzzleSentence": "卷土重来未可知",
    "scrambledWords": [
      "知",
      "可",
      "未",
      "来",
      "重",
      "土",
      "卷"
    ],
    "meaning": "胜败是兵家常事，难以预料。能够忍受羞辱才是真正的男子汉。江东的子弟中有很多才俊之士，如果卷土重来，结果还未可知。",
    "emotion": "借项羽乌江自刎的历史，表达了诗人对项羽的惋惜，以及对失败后应该振作再起的人生态度的思考。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 108,
    "keywords": [
      "history",
      "hero",
      "war"
    ]
  },
  {
    "id": 65,
    "title": "江南逢李龟年",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "岐王宅里寻常见，崔九堂前几度闻。正是江南好风景，落花时节又逢君。",
    "puzzleSentence": "落花时节又逢君",
    "scrambledWords": [
      "君",
      "逢",
      "又",
      "节",
      "时",
      "花",
      "落"
    ],
    "meaning": "当年在岐王府里经常见到你，在崔九堂前也多次听到你的歌声。如今正是江南风景美好的时候，在这落花时节又与你相逢。",
    "emotion": "通过与故人重逢，表达了诗人对盛唐繁华的追忆和对时代变迁、人事沧桑的深沉感慨。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 109,
    "keywords": [
      "jiangnan",
      "friend",
      "flower"
    ]
  },
  {
    "id": 66,
    "title": "赠花卿",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "锦城丝管日纷纷，半入江风半入云。此曲只应天上有，人间能得几回闻？",
    "puzzleSentence": "此曲只应天上有",
    "scrambledWords": [
      "有",
      "上",
      "天",
      "应",
      "只",
      "曲",
      "此"
    ],
    "meaning": "锦官城里每天都有丝竹管弦的乐声，一半随着江风飘去，一半飘入云端。这样美妙的乐曲只应该天上才有，人间能听到几回呢？",
    "emotion": "通过赞美音乐的美妙，表达了诗人对艺术的欣赏，同时也可能暗含对花卿奢靡生活的讽刺。",
    "grade": "初中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": 120,
    "keywords": [
      "music",
      "heaven",
      "beauty"
    ]
  },
  {
    "id": 67,
    "title": "登岳阳楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "昔闻洞庭水，今上岳阳楼。吴楚东南坼，乾坤日夜浮。亲朋无一字，老病有孤舟。戎马关山北，凭轩涕泗流。",
    "puzzleSentence": "乾坤日夜浮",
    "scrambledWords": [
      "浮",
      "夜",
      "日",
      "坤",
      "乾"
    ],
    "meaning": "过去就听说过洞庭湖的壮观，今天终于登上了岳阳楼。洞庭湖把吴楚两地分隔开来，天地日夜都在湖面上漂浮。亲朋好友没有一点音信，年老多病只有一叶孤舟相伴。北方边关战事不断，我凭栏远望，不禁涕泪横流。",
    "emotion": "描写了洞庭湖的壮阔景象，表达了诗人晚年漂泊、孤独多病的悲凉心境，以及对国家战乱的忧虑。",
    "grade": "初中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 103,
    "keywords": [
      "tower",
      "lake",
      "lonely"
    ]
  },
  {
    "id": 68,
    "title": "八阵图",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "功盖三分国，名成八阵图。江流石不转，遗恨失吞吴。",
    "puzzleSentence": "江流石不转",
    "scrambledWords": [
      "转",
      "不",
      "石",
      "流",
      "江"
    ],
    "meaning": "诸葛亮的功绩盖过了三分天下的伟业，他的名声因八阵图而流传。江水冲刷，石头却不转动，留下的遗憾是没能吞并东吴。",
    "emotion": "赞美了诸葛亮的丰功伟绩和卓越才能，同时也表达了对他未能完成统一大业的惋惜之情。",
    "grade": "初中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 111,
    "keywords": [
      "history",
      "zhuge",
      "war"
    ]
  },
  {
    "id": 69,
    "title": "春思",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "燕草如碧丝，秦桑低绿枝。当君怀归日，是妾断肠时。春风不相识，何事入罗帏？",
    "puzzleSentence": "春风不相识",
    "scrambledWords": [
      "识",
      "相",
      "不",
      "风",
      "春"
    ],
    "meaning": "燕地的春草像碧绿的丝线，秦地的桑树垂下绿色的枝条。当你想着回家的时候，正是我思念你断肠的时候。春风啊，我与你并不相识，你为什么要吹进我的罗帐呢？",
    "emotion": "以思妇的口吻，表达了对远方丈夫的深切思念，春风撩人更添愁绪，情感真挚动人。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 109,
    "keywords": [
      "spring",
      "miss",
      "love"
    ]
  },
  {
    "id": 70,
    "title": "子夜吴歌·秋歌",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "长安一片月，万户捣衣声。秋风吹不尽，总是玉关情。何日平胡虏，良人罢远征？",
    "puzzleSentence": "秋风吹不尽",
    "scrambledWords": [
      "尽",
      "不",
      "吹",
      "风",
      "秋"
    ],
    "meaning": "长安城上空一片明月，千家万户传来捣衣的声音。秋风怎么也吹不尽，总是带着对玉门关外征人的思念。什么时候才能平定胡虏，让丈夫不再远征呢？",
    "emotion": "描写了长安妇女在秋夜捣衣思念征人的情景，表达了对战争的厌恶和对和平生活的渴望。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": 113,
    "keywords": [
      "autumn",
      "moon",
      "miss"
    ]
  },
  {
    "id": 71,
    "title": "夜宿山寺",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "危楼高百尺，手可摘星辰。不敢高声语，恐惊天上人。",
    "puzzleSentence": "手可摘星辰",
    "scrambledWords": [
      "辰",
      "星",
      "摘",
      "可",
      "手"
    ],
    "meaning": "山上的寺庙高耸入云，好像有百尺之高，站在上面仿佛伸手就能摘到星星。不敢大声说话，怕惊动了天上的神仙。",
    "emotion": "用夸张的手法描写山寺的高耸，表达了诗人丰富的想象力和对自然奇景的惊叹，充满了浪漫主义色彩。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "temple",
      "star",
      "sky"
    ]
  },
  {
    "id": 72,
    "title": "送友人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "青山横北郭，白水绕东城。此地一为别，孤蓬万里征。浮云游子意，落日故人情。挥手自兹去，萧萧班马鸣。",
    "puzzleSentence": "浮云游子意",
    "scrambledWords": [
      "意",
      "子",
      "游",
      "云",
      "浮"
    ],
    "meaning": "青山横亘在城北，白水环绕着东城。在这里一旦分别，就像孤独的蓬草一样万里漂泊。浮云象征着游子的心意，落日代表着故人的深情。挥手告别从此离去，马儿也发出萧萧的嘶鸣。",
    "emotion": "描写了送别友人的场景，通过浮云、落日等意象，表达了诗人对友人的深厚情谊和依依惜别之情。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "farewell",
      "cloud",
      "friend"
    ]
  },
  {
    "id": 73,
    "title": "独坐敬亭山",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "众鸟高飞尽，孤云独去闲。相看两不厌，只有敬亭山。",
    "puzzleSentence": "相看两不厌",
    "scrambledWords": [
      "厌",
      "不",
      "两",
      "看",
      "相"
    ],
    "meaning": "群鸟高飞远去，直到看不见影子；一片孤云也悠闲地飘走了。只有我和敬亭山相互对望，怎么看也看不够。",
    "emotion": "表达了诗人在政治失意后的孤独心境，以及在自然山水中寻求慰藉的情怀，人与山相对，意境深远。",
    "grade": "小学必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "lonely",
      "quiet"
    ]
  },
  {
    "id": 74,
    "title": "秋浦歌·其十四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "炉火照天地，红星乱紫烟。赧郎明月夜，歌曲动寒川。",
    "puzzleSentence": "炉火照天地",
    "scrambledWords": [
      "地",
      "天",
      "照",
      "火",
      "炉"
    ],
    "meaning": "炉火的光芒照亮了天地，红色的火星在紫色的烟雾中飞溅。冶炼工人在明月之夜，歌声震动了寒冷的河川。",
    "emotion": "描绘了冶炼工人夜间劳动的壮观场景，赞美了劳动人民的辛勤和力量，充满了豪迈气概。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "fire",
      "star",
      "night"
    ]
  },
  {
    "id": 75,
    "title": "越女词·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "耶溪采莲女，见客棹歌回。笑入荷花去，佯羞不出来。",
    "puzzleSentence": "笑入荷花去",
    "scrambledWords": [
      "去",
      "花",
      "荷",
      "入",
      "笑"
    ],
    "meaning": "若耶溪边的采莲女，看见客人来了就划着船唱着歌回去。笑着躲进荷花丛中，假装害羞不肯出来。",
    "emotion": "描绘了江南采莲女天真活泼、娇羞可爱的形象，表达了诗人对江南水乡生活的喜爱。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "lotus",
      "girl",
      "river"
    ]
  },
  {
    "id": 76,
    "title": "山中问答",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "问余何意栖碧山，笑而不答心自闲。桃花流水窅然去，别有天地非人间。",
    "puzzleSentence": "桃花流水窅然去",
    "scrambledWords": [
      "去",
      "然",
      "窅",
      "水",
      "流",
      "花",
      "桃"
    ],
    "meaning": "有人问我为什么要住在碧山，我笑而不答，心中自有一份悠闲。桃花随着流水悠然远去，这里别有一番天地，不是凡尘人间。",
    "emotion": "表达了诗人对隐居生活的热爱和对世俗的超脱，展现了一种悠然自得的人生境界。",
    "grade": "高中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "peach",
      "water",
      "mountain"
    ]
  },
  {
    "id": 77,
    "title": "游洞庭五首·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "南湖秋水夜无烟，耐可乘流直上天。且就洞庭赊月色，将船买酒白云边。",
    "puzzleSentence": "且就洞庭赊月色",
    "scrambledWords": [
      "色",
      "月",
      "赊",
      "庭",
      "洞",
      "就",
      "且"
    ],
    "meaning": "南湖的秋水在夜晚没有烟雾，多想乘着水流直上青天。姑且向洞庭湖借取月色，驾着小船在白云边买酒畅饮。",
    "emotion": "表达了诗人豪放不羁的性格和对自由生活的向往，想象奇特，意境开阔。",
    "grade": "高中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "dongting",
      "moon",
      "wine"
    ]
  },
  {
    "id": 78,
    "title": "望庐山瀑布·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。",
    "puzzleSentence": "疑是银河落九天",
    "scrambledWords": [
      "天",
      "九",
      "落",
      "河",
      "银",
      "是",
      "疑"
    ],
    "meaning": "阳光照耀下的香炉峰升起紫色的云烟，远远望去瀑布像一条白练挂在山前。飞流直泻而下仿佛有三千尺，让人怀疑是银河从九天之上倾泻下来。",
    "emotion": "用夸张的手法描绘庐山瀑布的壮观，表达了诗人对大自然的惊叹和热爱，想象力极为丰富。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "waterfall",
      "galaxy",
      "mountain"
    ]
  },
  {
    "id": 79,
    "title": "静夜思·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "床前明月光，疑是地上霜。举头望明月，低头思故乡。",
    "puzzleSentence": "低头思故乡",
    "scrambledWords": [
      "乡",
      "故",
      "思",
      "头",
      "低"
    ],
    "meaning": "明亮的月光洒在床前，好像地上泛起了一层白霜。抬头望着天上的明月，低下头不禁思念起远方的故乡。",
    "emotion": "表达了诗人客居他乡时深切的思乡之情，语言朴素自然，感情真挚动人。",
    "grade": null,
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "hometown",
      "miss"
    ]
  },
  {
    "id": 80,
    "title": "送孟浩然之广陵·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。",
    "puzzleSentence": "烟花三月下扬州",
    "scrambledWords": [
      "州",
      "扬",
      "下",
      "月",
      "三",
      "花",
      "烟"
    ],
    "meaning": "老朋友在黄鹤楼与我辞别，在烟花烂漫的三月去往扬州。孤帆的影子渐渐消失在碧空尽头，只看见长江水向天边流去。",
    "emotion": "描绘了春天送别友人的美丽场景，「烟花三月下扬州」成为千古名句，表达了对友人的美好祝愿。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "yangzhou",
      "farewell",
      "spring"
    ]
  },
  {
    "id": 81,
    "title": "望天门山·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天门中断楚江开，碧水东流至此回。两岸青山相对出，孤帆一片日边来。",
    "puzzleSentence": "孤帆一片日边来",
    "scrambledWords": [
      "来",
      "边",
      "日",
      "片",
      "一",
      "帆",
      "孤"
    ],
    "meaning": "天门山从中间断开，让楚江得以奔流而过，碧绿的江水向东流去，在这里回旋。两岸的青山相对耸立，一叶孤舟从太阳升起的地方驶来。",
    "emotion": "描绘了天门山雄伟壮观的景色，孤帆从日边驶来的画面充满了诗意和动感。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "sail",
      "river"
    ]
  },
  {
    "id": 82,
    "title": "江畔独步寻花·其五",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "黄师塔前江水东，春光懒困倚微风。桃花一簇开无主，可爱深红爱浅红？",
    "puzzleSentence": "可爱深红爱浅红",
    "scrambledWords": [
      "红",
      "浅",
      "爱",
      "红",
      "深",
      "爱",
      "可"
    ],
    "meaning": "黄师塔前江水向东流去，春光明媚让人懒洋洋地倚着微风。一簇桃花无人照管地盛开着，是喜欢深红色的还是喜欢浅红色的呢？",
    "emotion": "描绘了春日赏花的闲适情景，通过对桃花颜色的询问，表达了诗人对春天美景的喜爱和愉悦心情。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "peach",
      "spring",
      "flower"
    ]
  },
  {
    "id": 83,
    "title": "戏为六绝句·其二",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "王杨卢骆当时体，轻薄为文哂未休。尔曹身与名俱灭，不废江河万古流。",
    "puzzleSentence": "不废江河万古流",
    "scrambledWords": [
      "流",
      "古",
      "万",
      "河",
      "江",
      "废",
      "不"
    ],
    "meaning": "王勃、杨炯、卢照邻、骆宾王的诗文代表了当时的风格，那些轻薄之人嘲笑他们至今不休。你们这些人身体和名声都将消亡，却不能阻止他们的作品像江河一样万古流传。",
    "emotion": "为初唐四杰辩护，批评那些轻薄的批评者，表达了诗人对优秀文学作品永恒价值的肯定。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "poetry",
      "history",
      "river"
    ]
  },
  {
    "id": 84,
    "title": "江南春·其二",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "千里莺啼绿映红，水村山郭酒旗风。南朝四百八十寺，多少楼台烟雨中。",
    "puzzleSentence": "千里莺啼绿映红",
    "scrambledWords": [
      "红",
      "映",
      "绿",
      "啼",
      "莺",
      "里",
      "千"
    ],
    "meaning": "千里江南，到处莺歌燕舞，绿树红花相映成趣，水边的村庄、山边的城郭，酒旗在风中飘扬。南朝遗留下来的四百八十座寺庙，有多少楼台掩映在迷蒙的烟雨之中。",
    "emotion": "描绘了江南春天的美丽景色，色彩鲜明，画面生动，表达了诗人对江南风光的赞美。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "jiangnan",
      "bird",
      "spring"
    ]
  },
  {
    "id": 85,
    "title": "清明·其二",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "清明时节雨纷纷，路上行人欲断魂。借问酒家何处有，牧童遥指杏花村。",
    "puzzleSentence": "路上行人欲断魂",
    "scrambledWords": [
      "魂",
      "断",
      "欲",
      "人",
      "行",
      "上",
      "路"
    ],
    "meaning": "清明节这天细雨纷纷，路上的行人心情愁苦，好像丢了魂似的。请问哪里有酒家？牧童远远地指着杏花村的方向。",
    "emotion": "描写了清明时节行人的愁苦心情，细雨纷纷的环境更添凄凉，但杏花村的指引又带来一丝希望。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "qingming",
      "rain",
      "sad"
    ]
  },
  {
    "id": 86,
    "title": "山行·其二",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "远上寒山石径斜，白云生处有人家。停车坐爱枫林晚，霜叶红于二月花。",
    "puzzleSentence": "霜叶红于二月花",
    "scrambledWords": [
      "花",
      "月",
      "二",
      "于",
      "红",
      "叶",
      "霜"
    ],
    "meaning": "沿着弯曲的石头小路远远地向寒山走去，在白云升起的地方有人家居住。停下车来是因为喜爱这傍晚的枫林，经霜的枫叶比二月的春花还要红艳。",
    "emotion": "赞美了深秋枫叶的美丽，表达了诗人对秋天景色的喜爱，「霜叶红于二月花」成为千古名句。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "maple",
      "autumn",
      "mountain"
    ]
  },
  {
    "id": 87,
    "title": "泊秦淮·其二",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "烟笼寒水月笼沙，夜泊秦淮近酒家。商女不知亡国恨，隔江犹唱后庭花。",
    "puzzleSentence": "烟笼寒水月笼沙",
    "scrambledWords": [
      "沙",
      "笼",
      "月",
      "水",
      "寒",
      "笼",
      "烟"
    ],
    "meaning": "烟雾笼罩着寒冷的江水，月光笼罩着沙滩，夜晚船停泊在秦淮河边靠近酒家的地方。歌女不知道亡国的悲恨，隔着江水还在唱着《玉树后庭花》。",
    "emotion": "描绘了秦淮河畔朦胧迷离的夜景，烟、水、月、沙交织成一幅凄美的画面，意境深远。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "qinhuai",
      "moon",
      "night"
    ]
  },
  {
    "id": 88,
    "title": "秋夕·其二",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "银烛秋光冷画屏，轻罗小扇扑流萤。天阶夜色凉如水，卧看牵牛织女星。",
    "puzzleSentence": "天阶夜色凉如水",
    "scrambledWords": [
      "水",
      "如",
      "凉",
      "色",
      "夜",
      "阶",
      "天"
    ],
    "meaning": "银色的蜡烛在秋夜里发出冷冷的光，照着画屏。宫女用轻薄的罗扇扑打着飞舞的萤火虫。夜色中石阶上的凉意像水一样，她躺着仰望天上的牵牛星和织女星。",
    "emotion": "用「凉如水」形容秋夜的清冷，既是写景也是写情，暗示宫女内心的孤寂和凄凉。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn",
      "night",
      "star"
    ]
  },
  {
    "id": 89,
    "title": "赤壁·其二",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "折戟沉沙铁未销，自将磨洗认前朝。东风不与周郎便，铜雀春深锁二乔。",
    "puzzleSentence": "东风不与周郎便",
    "scrambledWords": [
      "便",
      "郎",
      "周",
      "与",
      "不",
      "风",
      "东"
    ],
    "meaning": "折断的戟沉没在沙中，铁还没有销蚀，我把它磨洗后认出是前朝的遗物。如果东风不给周瑜方便，那么铜雀台的春天就会深深地锁住大乔和小乔了。",
    "emotion": "强调了历史的偶然性和机遇的重要性，如果没有东风相助，历史可能会改写。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "chibi",
      "history",
      "wind"
    ]
  },
  {
    "id": 90,
    "title": "寄扬州韩绰判官·其二",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "青山隐隐水迢迢，秋尽江南草未凋。二十四桥明月夜，玉人何处教吹箫？",
    "puzzleSentence": "青山隐隐水迢迢",
    "scrambledWords": [
      "迢",
      "迢",
      "水",
      "隐",
      "隐",
      "山",
      "青"
    ],
    "meaning": "青山隐隐约约，绿水悠悠远远，秋天快要过去了，江南的草木还没有凋零。在二十四桥的明月之夜，美人在什么地方教人吹箫呢？",
    "emotion": "用叠词「隐隐」「迢迢」描绘出山水朦胧悠远的意境，表达了对扬州和友人的思念。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "yangzhou",
      "mountain",
      "water"
    ]
  },
  {
    "id": 91,
    "title": "夜雨寄北·其二",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "君问归期未有期，巴山夜雨涨秋池。何当共剪西窗烛，却话巴山夜雨时。",
    "puzzleSentence": "巴山夜雨涨秋池",
    "scrambledWords": [
      "池",
      "秋",
      "涨",
      "雨",
      "夜",
      "山",
      "巴"
    ],
    "meaning": "你问我回家的日期，我还没有确定的日期。今夜巴山的秋雨涨满了池塘。什么时候我们才能一起在西窗下剪烛夜谈，再说说今夜巴山夜雨的情景呢？",
    "emotion": "用「涨秋池」描绘雨夜的情景，既是写实也是象征思念之情的满溢，情景交融。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "rain",
      "night",
      "autumn"
    ]
  },
  {
    "id": 92,
    "title": "无题·春蚕到死丝方尽",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "相见时难别亦难，东风无力百花残。春蚕到死丝方尽，蜡炬成灰泪始干。",
    "puzzleSentence": "春蚕到死丝方尽",
    "scrambledWords": [
      "尽",
      "方",
      "丝",
      "死",
      "到",
      "蚕",
      "春"
    ],
    "meaning": "相见很难，离别更难，何况是在东风无力、百花凋残的暮春时节。春蚕直到死时丝才吐尽，蜡烛燃成灰烬时泪才流干。",
    "emotion": "用春蚕吐丝至死的比喻，表达了对爱情的执着和奉献精神，成为形容无私奉献的经典名句。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "love",
      "silkworm",
      "devotion"
    ]
  },
  {
    "id": 93,
    "title": "乐游原·其二",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "向晚意不适，驱车登古原。夕阳无限好，只是近黄昏。",
    "puzzleSentence": "只是近黄昏",
    "scrambledWords": [
      "昏",
      "黄",
      "近",
      "是",
      "只"
    ],
    "meaning": "傍晚时分心情不太好，驾着车登上古老的乐游原。夕阳的景色无限美好，只可惜已经接近黄昏了。",
    "emotion": "用「只是近黄昏」表达了对美好事物即将消逝的惋惜，蕴含着深刻的人生哲理。",
    "grade": null,
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "sunset",
      "evening",
      "time"
    ]
  },
  {
    "id": 94,
    "title": "嫦娥·其二",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "云母屏风烛影深，长河渐落晓星沉。嫦娥应悔偷灵药，碧海青天夜夜心。",
    "puzzleSentence": "长河渐落晓星沉",
    "scrambledWords": [
      "沉",
      "星",
      "晓",
      "落",
      "渐",
      "河",
      "长"
    ],
    "meaning": "云母屏风上映着幽深的烛影，银河渐渐西落，晨星也隐没了。嫦娥应该后悔偷吃了灵药，如今只能面对碧海青天，夜夜孤独寂寞。",
    "emotion": "描绘了夜深人静时银河西落、晨星隐没的景象，渲染了孤寂清冷的氛围。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "star",
      "night"
    ]
  },
  {
    "id": 95,
    "title": "无题·身无彩凤双飞翼",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "昨夜星辰昨夜风，画楼西畔桂堂东。身无彩凤双飞翼，心有灵犀一点通。",
    "puzzleSentence": "身无彩凤双飞翼",
    "scrambledWords": [
      "翼",
      "飞",
      "双",
      "凤",
      "彩",
      "无",
      "身"
    ],
    "meaning": "昨夜的星辰，昨夜的风，在画楼的西边、桂堂的东边。身上没有彩凤那样的双翅可以一起飞翔，但心中却像灵犀一样有一点相通。",
    "emotion": "用彩凤双飞的比喻表达了不能与心上人相聚的遗憾，但心灵相通又带来一丝慰藉。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "love",
      "phoenix",
      "heart"
    ]
  },
  {
    "id": 96,
    "title": "霜月·其二",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "初闻征雁已无蝉，百尺楼高水接天。青女素娥俱耐冷，月中霜里斗婵娟。",
    "puzzleSentence": "青女素娥俱耐冷",
    "scrambledWords": [
      "冷",
      "耐",
      "俱",
      "娥",
      "素",
      "女",
      "青"
    ],
    "meaning": "刚听到南飞大雁的叫声，蝉鸣已经消失了。登上百尺高楼，水天相接。霜神青女和月神嫦娥都不怕寒冷，在月光和霜色中比赛谁更美丽。",
    "emotion": "赞美了青女和嫦娥不畏严寒的品格，暗含对高洁坚贞品质的追求和赞美。",
    "grade": null,
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "frost",
      "goddess"
    ]
  },
  {
    "id": 97,
    "title": "渡汉江",
    "author": "宋之问",
    "dynasty": "唐",
    "fullText": "岭外音书断，经冬复历春。近乡情更怯，不敢问来人。",
    "puzzleSentence": "不敢问来人",
    "scrambledWords": [
      "人",
      "来",
      "问",
      "敢",
      "不"
    ],
    "meaning": "流放岭南后与家人音信断绝，经过了一个冬天又一个春天。越是接近家乡心里越是胆怯，不敢向从家乡来的人打听消息。",
    "emotion": "细腻地描写了久别回乡时既渴望又害怕的矛盾心理，「近乡情更怯」成为表达这种复杂情感的经典名句。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "hometown",
      "return",
      "nervous"
    ]
  },
  {
    "id": 98,
    "title": "社日",
    "author": "王驾",
    "dynasty": "唐",
    "fullText": "鹅湖山下稻粱肥，豚栅鸡栖半掩扉。桑柘影斜春社散，家家扶得醉人归。",
    "puzzleSentence": "桑柘影斜春社散",
    "scrambledWords": [
      "散",
      "社",
      "春",
      "斜",
      "影",
      "柘",
      "桑"
    ],
    "meaning": "鹅湖山下稻谷和高粱长得肥壮，猪圈里的猪、鸡窝里的鸡都安静了，门扉半掩着。桑树和柘树的影子斜斜的，春社的祭祀活动结束了，家家户户都扶着喝醉的人回家。",
    "emotion": "描绘了农村春社节日后的祥和景象，表达了诗人对田园生活的喜爱和对农民丰收喜悦的赞美。",
    "grade": "高中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "village",
      "spring",
      "festival"
    ]
  },
  {
    "id": 99,
    "title": "雨晴",
    "author": "王驾",
    "dynasty": "唐",
    "fullText": "雨前初见花间蕊，雨后全无叶底花。蜂蝶纷纷过墙去，却疑春色在邻家。",
    "puzzleSentence": "蜂蝶纷纷过墙去",
    "scrambledWords": [
      "去",
      "墙",
      "过",
      "纷",
      "纷",
      "蝶",
      "蜂"
    ],
    "meaning": "下雨前刚看到花蕊在花间绽放，雨后却发现叶子下面的花全都没有了。蜜蜂和蝴蝶纷纷飞过墙去，让人怀疑春色是不是都跑到邻居家去了。",
    "emotion": "用幽默的笔调描写了雨后花落的情景，表达了对春天消逝的惋惜，构思新颖有趣。",
    "grade": "高中必背",
    "reward": {
      "wood": 28,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "rain",
      "flower",
      "spring"
    ]
  },
  {
    "id": 100,
    "title": "赋得江边柳",
    "author": "鱼玄机",
    "dynasty": "唐",
    "fullText": "翠色连荒岸，烟姿入远楼。影铺秋水面，花落钓人头。根老藏鱼窟，枝低系客舟。萧萧风雨夜，惊梦复添愁。",
    "puzzleSentence": "影铺秋水面",
    "scrambledWords": [
      "面",
      "水",
      "秋",
      "铺",
      "影"
    ],
    "meaning": "翠绿的柳色连接着荒凉的河岸，如烟的柳姿映入远处的楼阁。柳影铺展在秋天的水面上，柳絮飘落在垂钓人的头上。老根深藏着鱼儿的洞穴，低垂的枝条系着客人的小船。在萧萧的风雨之夜，惊醒了梦又增添了愁绪。",
    "emotion": "通过描写江边柳树的各种姿态，表达了诗人漂泊异乡的孤独和愁苦之情。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "willow",
      "river",
      "autumn"
    ]
  },
  {
    "id": 101,
    "title": "赠邻女",
    "author": "鱼玄机",
    "dynasty": "唐",
    "fullText": "羞日遮罗袖，愁春懒起妆。易求无价宝，难得有心郎。枕上潜垂泪，花间暗断肠。自能窥宋玉，何必恨王昌？",
    "puzzleSentence": "难得有心郎",
    "scrambledWords": [
      "郎",
      "心",
      "有",
      "得",
      "难"
    ],
    "meaning": "害羞地用罗袖遮住阳光，因春愁而懒得起来梳妆。无价的珍宝容易求得，真心相爱的人却难以找到。在枕上偷偷地流泪，在花间暗暗地伤心。既然自己能够欣赏像宋玉那样的美男子，何必去怨恨负心的王昌呢？",
    "emotion": "表达了女子对真挚爱情的渴望和对负心人的怨恨，「易求无价宝，难得有心郎」成为千古名句。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "love",
      "girl",
      "heart"
    ]
  },
  {
    "id": 102,
    "title": "题大庾岭北驿",
    "author": "宋之问",
    "dynasty": "唐",
    "fullText": "阳月南飞雁，传闻至此回。我行殊未已，何日复归来？江静潮初落，林昏瘴不开。明朝望乡处，应见陇头梅。",
    "puzzleSentence": "何日复归来",
    "scrambledWords": [
      "来",
      "归",
      "复",
      "日",
      "何"
    ],
    "meaning": "十月里南飞的大雁，传说飞到这里就往回飞了。而我的行程还远远没有结束，什么时候才能回来呢？江水平静，潮水刚刚退去，树林昏暗，瘴气弥漫不散。明天早晨在望乡的地方，应该能看到陇头的梅花了。",
    "emotion": "表达了诗人被贬南方途中的思乡之情，大雁尚能北归，而自己却不知何日能回，充满了凄凉和无奈。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "travel",
      "hometown",
      "miss"
    ]
  },
  {
    "id": 103,
    "title": "淮上喜会梁州故人",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "江汉曾为客，相逢每醉还。浮云一别后，流水十年间。欢笑情如旧，萧疏鬓已斑。何因不归去？淮上有秋山。",
    "puzzleSentence": "流水十年间",
    "scrambledWords": [
      "间",
      "年",
      "十",
      "水",
      "流"
    ],
    "meaning": "当年在江汉一带做客时，每次相逢都要喝得大醉才回去。像浮云一样分别之后，时光如流水般过去了十年。重逢时欢笑的情谊还像从前一样，只是两鬓已经稀疏斑白。为什么不回去呢？因为淮上有美丽的秋山。",
    "emotion": "描写了与故人久别重逢的喜悦，同时也感慨时光流逝、容颜已老，情感真挚动人。",
    "grade": "高中必背",
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "friend",
      "reunion",
      "time"
    ]
  },
  {
    "id": 104,
    "title": "不敢高声语",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "危楼高百尺，手可摘星辰。不敢高声语，恐惊天上人。",
    "puzzleSentence": "恐惊天上人",
    "scrambledWords": [
      "人",
      "上",
      "天",
      "惊",
      "恐"
    ],
    "meaning": "山上的寺庙高耸入云，好像有百尺之高，站在上面仿佛伸手就能摘到星星。不敢大声说话，怕惊动了天上的神仙。",
    "emotion": "用夸张的手法描写山寺的高耸，表达了诗人对自然奇景的惊叹，充满了浪漫主义的想象力。",
    "grade": null,
    "reward": {
      "wood": 22,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "temple",
      "star",
      "quiet"
    ]
  },
  {
    "id": "NEW_1",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "天",
      "若",
      "比",
      "邻",
      "涯"
    ],
    "meaning": "三秦之地护卫着长安城，透过风烟遥望蜀州的五津。与你离别时心情相同，我们都是远离家乡做官的人。只要四海之内有知心朋友，即使远在天边也像近在眼前。不要在分别的路口，像小儿女一样哭湿衣巾。",
    "emotion": "表达了豁达的送别之情，展现了超越距离的深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_2",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜",
    "scrambledWords": [
      "生",
      "残",
      "夜",
      "日",
      "海"
    ],
    "meaning": "旅途在青山之外，我乘船在碧绿的江水前行。潮水涨满，两岸之间水面宽阔，顺风行船，船帆高悬。夜幕还未褪尽，旭日已从海上冉冉升起；旧年尚未逝去，江上已呈露春意。我的家书应该送到哪里呢？希望北归的大雁捎到洛阳去。",
    "emotion": "抒发了旅途中的思乡之情，蕴含着对时光流逝、新旧交替的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_3",
    "title": "使至塞上",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "单车欲问边，属国过居延。征蓬出汉塞，归雁入胡天。大漠孤烟直，长河落日圆。萧关逢候骑，都护在燕然。",
    "puzzleSentence": "大漠孤烟直",
    "scrambledWords": [
      "孤",
      "烟",
      "大",
      "直",
      "漠"
    ],
    "meaning": "轻车简从将要去慰问边关，路经的属国已过居延。像随风而去的蓬草一样出临边塞，像振翅北飞的归雁一样进入胡天。浩瀚沙漠中孤烟直上，无尽黄河上落日浑圆。到萧关遇到侦候骑士，告诉我都护已在燕然。",
    "emotion": "描绘了边塞的雄浑壮阔，表达了诗人漂泊天涯的悲壮情怀和对边关将士的赞美 闻王昌龄左迁龙标遥有此寄",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_4",
    "title": "登飞来峰",
    "author": "王安石",
    "dynasty": "宋",
    "fullText": "飞来山上千寻塔，闻说鸡鸣见日升。不畏浮云遮望眼，自缘身在最高层。",
    "puzzleSentence": "不畏浮云遮望眼",
    "scrambledWords": [
      "望",
      "眼",
      "云",
      "浮",
      "遮",
      "不",
      "畏"
    ],
    "meaning": "飞来峰顶有座高耸入云的塔，听说鸡鸣时分可以看见旭日升起。不怕层层浮云遮住我那远眺的视野，只因为我站在飞来峰顶，登高望远心胸宽广。",
    "emotion": "表现了诗人高瞻远瞩、不畏艰难、立志革新的政治抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_5",
    "title": "游山西村",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "莫笑农家腊酒浑，丰年留客足鸡豚。山重水复疑无路，柳暗花明又一村。箫鼓追随春社近，衣冠简朴古风存。从今若许闲乘月，拄杖无时夜叩门。",
    "puzzleSentence": "柳暗花明又一村",
    "scrambledWords": [
      "一",
      "花",
      "又",
      "暗",
      "明",
      "柳",
      "村"
    ],
    "meaning": "不要笑农家腊月里酿的酒浑浊，丰收的年景里待客菜肴非常丰盛。山峦重叠水流曲折，正担心无路可走，柳绿花艳忽然眼前又出现一个山村。吹着箫打起鼓春社的日子已经接近，村民们衣冠简朴，古代风气仍然保存。今后如果还能乘大好月色出外闲游，我一定拄着拐杖随时来敲你的家门。",
    "emotion": "赞美了农村的自然风光和淳朴民风，表达了对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_6",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "一",
      "格",
      "材",
      "不",
      "人",
      "降",
      "拘"
    ],
    "meaning": "只有依靠风雷激荡般的巨大力量才能使中国大地焕发勃勃生机，然而社会政局毫无生气终究是一种悲哀。我奉劝上天要重新振作精神，不要拘泥一定规格以降下更多的人才。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_7",
    "title": "送友人",
    "author": "薛涛",
    "dynasty": "唐",
    "fullText": "水国蒹葭夜有霜，月寒山色共苍苍。谁言千里自今夕，离梦杳如关塞长。",
    "puzzleSentence": "离梦杳如关塞长",
    "scrambledWords": [
      "长",
      "梦",
      "离",
      "如",
      "杳",
      "塞",
      "关"
    ],
    "meaning": "水乡之夜的芦苇上凝结着白霜，月色寒冷，山色苍茫。谁说从此相隔千里？离别后的梦魂，就像关塞一样遥远漫长。",
    "emotion": "抒发了与友人离别后的无限思念与惆怅之情",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_8",
    "title": "山中",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "长江悲已滞，万里念将归。况属高风晚，山山黄叶飞。",
    "puzzleSentence": "山山黄叶飞",
    "scrambledWords": [
      "飞",
      "山",
      "黄",
      "叶",
      "山"
    ],
    "meaning": "长江滚滚，我已因思乡而滞留，万里之外，我时刻盼望回归。更何况是在秋风萧瑟的傍晚，满山遍野都是枯黄的落叶。",
    "emotion": "借秋景抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_9",
    "title": "终南别业",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "中岁颇好道，晚家南山陲。兴来每独往，胜事空自知。行到水穷处，坐看云起时。偶然值林叟，谈笑无还期。",
    "puzzleSentence": "行到水穷处",
    "scrambledWords": [
      "穷",
      "行",
      "处",
      "到",
      "水"
    ],
    "meaning": "中年以后我就很喜欢佛道，晚年隐居在终南山边。兴致来了就独自漫游，其中的快乐只有自己知道。随意而行，不知不觉走到流水的尽头，索性坐下来，看那悠闲无心的云兴起漂游。偶然遇见山林中的一位老者，就与他谈笑风生，忘了回家的时间。",
    "emotion": "表达了诗人隐居山林、超然物外的闲适与豁达心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_10",
    "title": "逢入京使",
    "author": "岑参",
    "dynasty": "唐",
    "fullText": "故园东望路漫漫，双袖龙钟泪不干。马上相逢无纸笔，凭君传语报平安。",
    "puzzleSentence": "凭君传语报平安",
    "scrambledWords": [
      "传",
      "君",
      "安",
      "凭",
      "报",
      "平",
      "语"
    ],
    "meaning": "向东遥望家乡，路途遥远，泪水沾湿了双袖，怎么也擦不干。在马上与你相遇，没有纸笔，就请你转告我的家人，说我一切平安。",
    "emotion": "抒发了诗人远涉边塞的思乡怀亲之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_11",
    "title": "月夜",
    "author": "刘方平",
    "dynasty": "唐",
    "fullText": "更深月色半人家，北斗阑干南斗斜。今夜偏知春气暖，虫声新透绿窗纱。",
    "puzzleSentence": "虫声新透绿窗纱",
    "scrambledWords": [
      "窗",
      "声",
      "透",
      "新",
      "纱",
      "绿",
      "虫"
    ],
    "meaning": "夜深了，月光只照亮了人家房屋的一半，另一半隐藏在黑暗里。北斗星倾斜了，南斗星也倾斜了。今夜才知春天的来临，因为你听那被树叶映绿的窗纱外，唧唧的虫鸣，头一遭儿传到了屋子里来了。",
    "emotion": "描绘了春夜的静谧与生机，表达了对春天到来的喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "spring"
    ]
  },
  {
    "id": "NEW_12",
    "title": "春怨",
    "author": "金昌绪",
    "dynasty": "唐",
    "fullText": "打起黄莺儿，莫教枝上啼。啼时惊妾梦，不得到辽西。",
    "puzzleSentence": "啼时惊妾梦",
    "scrambledWords": [
      "妾",
      "啼",
      "梦",
      "惊",
      "时"
    ],
    "meaning": "赶走树上的黄莺，不让它在枝头鸣叫。它的叫声会惊醒我的好梦，让我不能在梦中到辽西与亲人相见。",
    "emotion": "通过一个生活细节，表达了女子对远方征人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_13",
    "title": "官仓鼠",
    "author": "曹邺",
    "dynasty": "唐",
    "fullText": "官仓老鼠大如斗，见人开仓亦不走。健儿无粮百姓饥，谁遣朝朝入君口。",
    "puzzleSentence": "谁遣朝朝入君口",
    "scrambledWords": [
      "君",
      "遣",
      "朝",
      "谁",
      "入",
      "朝",
      "口"
    ],
    "meaning": "官府粮仓里的老鼠，个头大得像斗一样，看见人来开仓也不逃走。守卫边疆的士兵没有粮食，老百姓也在挨饿，是谁天天把粮食送到你嘴里的呢？",
    "emotion": "讽刺了贪官污吏的贪婪与无耻，表达了对百姓疾苦的同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_14",
    "title": "客至",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "舍南舍北皆春水，但见群鸥日日来。花径不曾缘客扫，蓬门今始为君开。盘飧市远无兼味，樽酒家贫只旧醅。肯与邻翁相对饮，隔篱呼取尽余杯。",
    "puzzleSentence": "蓬门今始为君开",
    "scrambledWords": [
      "君",
      "开",
      "为",
      "今",
      "始",
      "门",
      "蓬"
    ],
    "meaning": "草堂的南北涨满了春水，只见鸥群日日结队飞来。老夫不曾为客扫过花径，今天才为您扫，这柴门不曾为客开过，今天为您打开。离市太远盘中没好菜肴，家底太薄只有陈酒招待。若肯邀请隔壁的老翁一同对饮，隔着篱笆唤来喝尽余杯！",
    "emotion": "描绘了待客的场景，表达了诗人质朴真诚的待客之情和闲适的生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_15",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草树知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "飞",
      "雪",
      "惟",
      "漫",
      "天",
      "解",
      "作"
    ],
    "meaning": "花草树木知道春天即将归去，都想留住春天的脚步，纷纷争奇斗艳。就连那没有美丽颜色的杨花和榆钱也不甘寂寞，随风起舞，化作漫天飞雪。",
    "emotion": "描绘了晚春的繁丽景色，表达了诗人珍惜光阴、不失时机的人生态度",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_16",
    "title": "秋词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "自古逢秋悲寂寥，我言秋日胜春朝。晴空一鹤排云上，便引诗情到碧霄。",
    "puzzleSentence": "我言秋日胜春朝",
    "scrambledWords": [
      "胜",
      "言",
      "我",
      "日",
      "朝",
      "秋",
      "春"
    ],
    "meaning": "自古以来，骚人墨客都悲叹秋天萧条、凄凉、空旷。我却说秋天远远胜过春天。秋日晴空万里，一只仙鹤排开云层扶摇直上，便引发我的诗情飞上云霄。",
    "emotion": "一反悲秋的传统，表达了诗人豁达乐观、积极向上的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_17",
    "title": "竹枝词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "杨柳青青江水平，闻郎江上唱歌声。东边日出西边雨，道是无晴却有晴。",
    "puzzleSentence": "道是无晴却有晴",
    "scrambledWords": [
      "晴",
      "道",
      "却",
      "无",
      "是",
      "有",
      "晴"
    ],
    "meaning": "江边的杨柳青青，江水碧绿平静，忽然听到江面上情郎唱歌的声音。东边出着太阳，西边还下着雨，说是没有晴天吧，却还有晴的地方。",
    "emotion": "以谐音双关的手法，生动描绘了初恋少女微妙的情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "rain"
    ]
  },
  {
    "id": "NEW_18",
    "title": "题都城南庄",
    "author": "崔护",
    "dynasty": "唐",
    "fullText": "去年今日此门中，人面桃花相映红。人面不知何处去，桃花依旧笑春风。",
    "puzzleSentence": "人面不知何处去",
    "scrambledWords": [
      "面",
      "何",
      "去",
      "知",
      "人",
      "不",
      "处"
    ],
    "meaning": "去年的今天，就在这扇门里，姑娘的脸庞与盛开的桃花相互映衬，格外红润。今天再来这里，姑娘不知去向何处，只有桃花依旧，含笑怒放春风之中。",
    "emotion": "表达了诗人对美好往事的追忆和物是人非的怅惘",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_19",
    "title": "金谷园",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "繁华事散逐香尘，流水无情草自春。日暮东风怨啼鸟，落花犹似坠楼人。",
    "puzzleSentence": "落花犹似坠楼人",
    "scrambledWords": [
      "似",
      "楼",
      "人",
      "坠",
      "花",
      "落",
      "犹"
    ],
    "meaning": "繁华往事，已随沉香烟尘消散无存；流水无情，芳草却依旧年年逢春。黄昏时分，东风中传来鸟儿哀怨的啼叫，那飘落的花瓣，就像当年坠楼而死的绿珠。",
    "emotion": "凭吊古迹，抒发了对历史变迁、红颜薄命的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_20",
    "title": "寄人",
    "author": "张泌",
    "dynasty": "唐",
    "fullText": "别梦依依到谢家，小廊回合曲阑斜。多情只有春庭月，犹为离人照落花。",
    "puzzleSentence": "犹为离人照落花",
    "scrambledWords": [
      "为",
      "落",
      "人",
      "花",
      "离",
      "照",
      "犹"
    ],
    "meaning": "别后思念深深，经常梦到你家。院中风景依旧，小廊曲阑仍在。只有天上春月最是多情，还为离人照着庭院落花。",
    "emotion": "表达了诗人对昔日恋人的深切思念和无法相见的惆怅",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_21",
    "title": "杂诗",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "君自故乡来，应知故乡事。来日绮窗前，寒梅著花未？",
    "puzzleSentence": "寒梅著花未",
    "scrambledWords": [
      "寒",
      "梅",
      "著",
      "未",
      "花"
    ],
    "meaning": "您是刚从我们家乡来的，一定了解家乡的人情世态。请问您来的时候，我家雕画花纹的窗户前，那一株腊梅花开了没有？",
    "emotion": "以家常问话的形式，表达了诗人对故乡和亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower"
    ]
  },
  {
    "id": "NEW_22",
    "title": "山中留客",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "山光物态弄春晖，莫为轻阴便拟归。纵使晴明无雨色，入云深处亦沾衣。",
    "puzzleSentence": "入云深处亦沾衣",
    "scrambledWords": [
      "入",
      "亦",
      "衣",
      "云",
      "沾",
      "深",
      "处"
    ],
    "meaning": "山中的景色沐浴着春天的阳光，不要因为只是微微的阴天就打算回家。即使天气晴朗并无下雨的可能，走到云雾深处，露水也会打湿你的衣服。",
    "emotion": "表达了诗人对自然美景的热爱，以及希望友人留下共赏美景的真挚情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_23",
    "title": "桃花溪",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "隐隐飞桥隔野烟，石矶西畔问渔船。桃花尽日随流水，洞在清溪何处边。",
    "puzzleSentence": "洞在清溪何处边",
    "scrambledWords": [
      "何",
      "处",
      "洞",
      "清",
      "溪",
      "在",
      "边"
    ],
    "meaning": "一座高桥隔着云烟出现，在岩石的西畔询问渔船。桃花整天随着流水流淌，桃源洞口在清溪的哪边？",
    "emotion": "借景抒情，表达了诗人对世外桃源的向往和对理想境界的追求",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_24",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "悔",
      "婿",
      "觅",
      "封",
      "夫",
      "侯",
      "教"
    ],
    "meaning": "闺中少妇未曾有过相思离别之愁，在明媚的春日，她精心妆饰，登上高楼。忽然看到路边的杨柳春色，惆怅之情涌上心头。她后悔当初不该让丈夫从军边塞，建功封侯。",
    "emotion": "刻画了少妇从欢快到悔恨的心理变化，表达了对战争的厌弃和对团圆的渴望",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_25",
    "title": "采莲曲",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "有",
      "歌",
      "闻",
      "觉",
      "来",
      "人",
      "始"
    ],
    "meaning": "采莲少女的绿罗裙融入到田田荷叶中，仿佛一色，少女的脸庞掩映在盛开的荷花间，相互映照。混入莲池中不见了踪影，听到歌声四起才觉察到有人前来。",
    "emotion": "描绘了江南采莲的生动画面，赞美了采莲女的美丽与活泼",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_26",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "不",
      "不",
      "终",
      "还",
      "楼",
      "兰",
      "破"
    ],
    "meaning": "青海湖上乌云密布，连绵雪山一片黯淡。边塞古城，玉门雄关，远隔千里，遥遥相望。守边将士，身经百战，铠甲磨穿，壮志不灭，不打败进犯之敌，誓不返回家乡。",
    "emotion": "表现了将士们誓死保卫边疆的英雄气概和爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_27",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "月是故乡明",
    "scrambledWords": [
      "明",
      "乡",
      "故",
      "是",
      "月"
    ],
    "meaning": "戍楼上的更鼓声隔断了行人，边塞的秋天里，一只孤雁在鸣叫。从今夜就进入了白露节气，月亮还是故乡的最明亮。有兄弟却都分散了，没有家无法探问生死。寄往洛阳城的家书常常不能送到，何况战乱频繁还没有停止。",
    "emotion": "抒发了诗人对亲人的思念和对战争的忧虑",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_28",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "文",
      "达",
      "命",
      "憎",
      "章"
    ],
    "meaning": "凉风飕飕从天边刮起，不知你心境如何。鸿雁啊，你何时才能飞到？江湖之上，秋水多风波。文才出众者总是命途多舛，山精水怪喜食人之过失。你应该与屈原共同诉说冤屈，投诗赠向汨罗江。",
    "emotion": "表达了诗人对李白深切的牵挂、同情和敬佩",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_29",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "天地一沙鸥",
    "scrambledWords": [
      "鸥",
      "地",
      "一",
      "天",
      "沙"
    ],
    "meaning": "微风吹拂着江岸的细草，那立着高高桅杆的小船在夜里孤零地停泊着。星星垂在天边，平野显得宽阔；月光随波涌动，大江滚滚东流。我难道是因为文章而著名吗？年老病多也应该休官了。自己到处漂泊像什么呢？就像天地间的一只孤零零的沙鸥。",
    "emotion": "抒发了诗人晚年漂泊无依、孤独寂寞的悲愤之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_30",
    "title": "登楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "花近高楼伤客心，万方多难此登临。锦江春色来天地，玉垒浮云变古今。北极朝廷终不改，西山寇盗莫相侵。可怜后主还祠庙，日暮聊为梁甫吟。",
    "puzzleSentence": "玉垒浮云变古今",
    "scrambledWords": [
      "云",
      "变",
      "玉",
      "今",
      "浮",
      "古",
      "垒"
    ],
    "meaning": "登上高楼，繁花触目，却叫人黯然伤神，在这万方多难的时候，我独自登临。锦江的春色从天地边际迎面扑来，玉垒山的浮云变幻莫测从古到今。大唐的朝廷真像北极星不可动摇，吐蕃夷狄莫再前来骚扰徒劳入侵。可叹刘后主那么昏庸还立祠庙，日暮时分我要学孔明聊作梁甫吟。",
    "emotion": "抒发了诗人对国家灾难的深重忧思和自己报国无门的无限感伤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_31",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "月",
      "近",
      "清",
      "人",
      "江"
    ],
    "meaning": "把小船停靠在烟雾迷蒙的小洲，日暮时分新愁又涌上客子心头。旷野无边无际远天比树还低沉，江水清清明月来和人相亲相近。",
    "emotion": "抒发了诗人羁旅漂泊的孤独与愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_32",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "把",
      "桑",
      "麻",
      "话",
      "酒"
    ],
    "meaning": "老朋友预备丰盛的饭菜，邀请我到他好客的农家。翠绿的树林围绕着村落，苍青的山峦在城外横卧。推开窗户面对谷场菜园，手举酒杯闲谈庄稼情况。等到九九重阳节到来时，再请君来这里观赏菊花。",
    "emotion": "描绘了田园风光的美好和农家生活的淳朴，表达了诗人对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_33",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "欲",
      "长",
      "缨",
      "还",
      "论",
      "请",
      "功"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_34",
    "title": "终南山",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "太乙近天都，连山接海隅。白云回望合，青霭入看无。分野中峰变，阴晴众壑殊。欲投人处宿，隔水问樵夫。",
    "puzzleSentence": "阴晴众壑殊",
    "scrambledWords": [
      "殊",
      "晴",
      "阴",
      "众",
      "壑"
    ],
    "meaning": "巍巍的终南山临近天际，山峦连绵不断，一直延伸到海边。回望山下，白云聚拢，青色的烟雾，走进一看却又消失不见。终南山的主峰划分了不同的星空区域，各个山谷的天气阴晴也各不相同。我想找个人家投宿，隔着溪水向樵夫询问。",
    "emotion": "描绘了终南山的雄伟壮丽，表达了诗人对自然美景的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_35",
    "title": "新晴野望",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新晴原野旷，极目无氛垢。郭门临渡头，村树连溪口。白水明田外，碧峰出山后。农月无闲人，倾家事南亩。",
    "puzzleSentence": "白水明田外",
    "scrambledWords": [
      "外",
      "田",
      "明",
      "白",
      "水"
    ],
    "meaning": "雨后初晴，原野显得格外空旷开阔，放眼望去，空气里没有一点尘埃。城门外的河边有一个渡口，村子里的树木一直延伸到溪水的入口。银白色的河水在田野外闪闪发光，青翠的山峰从山后耸立出来。农忙时节没有空闲的人，全家都在田间劳作。",
    "emotion": "描绘了雨后初晴的田园风光，表达了诗人对田园生活的热爱和对农民辛勤劳作的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_36",
    "title": "秋夜寄邱二十二员外",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "怀君属秋夜，散步咏凉天。空山松子落，幽人应未眠。",
    "puzzleSentence": "幽人应未眠",
    "scrambledWords": [
      "眠",
      "人",
      "未",
      "应",
      "幽"
    ],
    "meaning": "在这秋夜我心中怀念着你，一边散步一边咏叹这初凉的天气。寂静的山中传来松子落地的声音，我想你应该也还没有入睡，在思念友人吧。",
    "emotion": "表达了诗人对友人的深切思念，意境清幽，情韵悠长",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_37",
    "title": "简卢陟",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "可怜白雪曲，未遇知音人。恓惶戎旅下，蹉跎淮海滨。涧树含朝雨，山鸟哢馀春。我有一瓢酒，可以慰风尘。",
    "puzzleSentence": "可以慰风尘",
    "scrambledWords": [
      "风",
      "尘",
      "以",
      "慰",
      "可"
    ],
    "meaning": "可惜这高雅的《白雪》古曲，没有遇到欣赏它的知音。我因为军事而忙碌不安，失意潦倒在淮海边。山涧的树木还带着清晨的雨水，山中的鸟儿在暮春时节鸣叫。我有一瓢酒，可以用来慰藉这奔波的旅途和疲惫的心灵。",
    "emotion": "抒发了诗人怀才不遇的愤懑和对友人的慰藉之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_38",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "万",
      "归",
      "明",
      "心",
      "里",
      "对",
      "月"
    ],
    "meaning": "云开雾散，可以远远望见汉阳城，孤舟漂荡，还要一日行程。商人白天睡觉，知道江上风平浪静，船夫夜晚说话，感觉潮水已涨。在三湘秋色中，我愁白了双鬓，对着明月，我归心似箭。家乡的产业已随战乱丧失殆尽，哪堪再听江上这征战的鼓声。",
    "emotion": "抒发了诗人的思乡之情和对战争的厌恶",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_39",
    "title": "春思",
    "author": "皇甫冉",
    "dynasty": "唐",
    "fullText": "莺啼燕语报新年，马邑龙堆路几千。家住层城临汉苑，心随明月到胡天。机中锦字论长恨，楼上花枝笑独眠。为问元戎窦车骑，何时返旆勒燕然。",
    "puzzleSentence": "心随明月到胡天",
    "scrambledWords": [
      "胡",
      "随",
      "心",
      "天",
      "明",
      "到",
      "月"
    ],
    "meaning": "莺歌燕语预报了新年的到来，可你远在马邑龙堆，路途遥远。我家住在京城，临近汉宫，我的心却追随着明月，飞到了边塞。织机上的锦字诉说着无尽的长恨，楼上的花枝仿佛在嘲笑我独自睡眠。请问大将军窦宪，何时才能班师回朝，刻石记功于燕然山？",
    "emotion": "表达了闺中少妇对远在边疆的丈夫的深切思念和对和平的渴望",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_40",
    "title": "春雪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新年都未有芳华，二月初惊见草芽。白雪却嫌春色晚，故穿庭树作飞花。",
    "puzzleSentence": "故穿庭树作飞花",
    "scrambledWords": [
      "飞",
      "故",
      "树",
      "花",
      "作",
      "穿",
      "庭"
    ],
    "meaning": "新年都已来到，但还看不到芬芳的鲜花，到二月，才惊喜地发现有小草冒出了新芽。白雪也嫌春色来得太晚了，所以有意化作花儿在庭院树间穿飞。",
    "emotion": "表达了诗人对春天到来的期盼和喜悦之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_41",
    "title": "问刘十九",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "绿蚁新醅酒，红泥小火炉。晚来天欲雪，能饮一杯无？",
    "puzzleSentence": "能饮一杯无",
    "scrambledWords": [
      "一",
      "杯",
      "能",
      "无",
      "饮"
    ],
    "meaning": "新酿的米酒，色绿香浓；红泥烧的小火炉，温润可人。天色阴沉，看样子晚上即将要下雪，能否留下与我共饮一杯？",
    "emotion": "描绘了一个温馨的生活场景，表达了诗人对友人的真挚情谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_42",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "男",
      "钩",
      "不",
      "儿",
      "带",
      "吴",
      "何"
    ],
    "meaning": "男子汉大丈夫为什么不腰带吴钩，去收复那被藩镇割据的关塞河山五十州呢？请你暂且登上那凌烟阁去看一看，又有哪一个书生曾被封为食邑万户的列侯？",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_43",
    "title": "贾生",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "宣室求贤访逐臣，贾生才调更无伦。可怜夜半虚前席，不问苍生问鬼神。",
    "puzzleSentence": "不问苍生问鬼神",
    "scrambledWords": [
      "生",
      "问",
      "神",
      "鬼",
      "不",
      "问",
      "苍"
    ],
    "meaning": "汉文帝在宣室中寻求贤才，询问被贬的臣子，贾谊的才华更是无人能比。可惜文帝半夜移膝靠近贾谊听讲，不问百姓苍生之事，只问鬼神迷信之事。",
    "emotion": "借古讽今，表达了诗人对统治者不重视人才、不关心民生的批判",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_44",
    "title": "无题·飒飒东风细雨来",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "飒飒东风细雨来，芙蓉塘外有轻雷。金蟾啮锁烧香入，玉虎牵丝汲井回。贾氏窥帘韩掾少，宓妃留枕魏王才。春心莫共花争发，一寸相思一寸灰。",
    "puzzleSentence": "一寸相思一寸灰",
    "scrambledWords": [
      "寸",
      "灰",
      "一",
      "寸",
      "思",
      "一",
      "相"
    ],
    "meaning": "东风飒飒，阵阵细雨随风飘散，荷花塘外传来了声声轻雷。金蟾状的香炉锁钮虽紧，香气仍能从中透出，玉虎形的辘轳可以牵引井绳，把井水汲取回来。贾氏窥帘，是因为韩寿年少英俊，宓妃留枕，是因为曹植才高八斗。向往美好爱情的心啊，不要同春花争荣竞发，一寸寸相思，都化作了寸寸灰烬。",
    "emotion": "抒发了诗人对爱情的执着追求和无望的悲哀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_45",
    "title": "赠别·其一",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "娉娉袅袅十三余，豆蔻梢头二月初。春风十里扬州路，卷上珠帘总不如。",
    "puzzleSentence": "卷上珠帘总不如",
    "scrambledWords": [
      "如",
      "总",
      "珠",
      "不",
      "帘",
      "卷",
      "上"
    ],
    "meaning": "姿态美好举止轻盈正是十三年华，活像二月初含苞待放的一朵豆蔻花。看遍扬州城十里长街的青春佳丽，卷起珠帘卖俏粉黛，没有一个比得上她。",
    "emotion": "赞美了少女的美丽动人，表达了诗人的爱慕之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_46",
    "title": "咸阳城东楼",
    "author": "许浑",
    "dynasty": "唐",
    "fullText": "一上高城万里愁，蒹葭杨柳似汀洲。溪云初起日沉阁，山雨欲来风满楼。鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。行人莫问当年事，故国东来渭水流。",
    "puzzleSentence": "山雨欲来风满楼",
    "scrambledWords": [
      "雨",
      "楼",
      "来",
      "风",
      "欲",
      "山",
      "满"
    ],
    "meaning": "登上百尺高楼，引我万里乡愁。芦苇杨柳丛生，好似家乡沙洲。乌云刚刚浮起在溪水边上，夕阳已经沉落楼阁后面。山雨即将来临，满楼风声飒飒。秦汉宫苑，一片荒凉。鸟儿落入乱草之中，秋蝉鸣叫枯黄叶间。来往的过客不要问从前的事，只有渭水一如既往地向东流。",
    "emotion": "抒发了诗人对历史变迁、国家衰败的无限感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_47",
    "title": "商山早行",
    "author": "温庭筠",
    "dynasty": "唐",
    "fullText": "晨起动征铎，客行悲故乡。鸡声茅店月，人迹板桥霜。槲叶落山路，枳花明驿墙。因思杜陵梦，凫雁满回塘。",
    "puzzleSentence": "鸡声茅店月",
    "scrambledWords": [
      "鸡",
      "店",
      "茅",
      "声",
      "月"
    ],
    "meaning": "黎明起床，车马的铃铎已震动；一路远行，游子悲思故乡。鸡声嘹亮，茅草店沐浴着晓月的余晖；板桥弥漫清霜，留下一行行先行客人的足迹。枯败的槲叶，落满了荒山的野路；淡白的枳花，鲜艳地开放在驿站的泥墙边。因而想起昨夜梦见杜陵的美好情景，一群群鸭和鹅，正嬉戏在岸边弯曲的湖塘里。",
    "emotion": "抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_48",
    "title": "贫女",
    "author": "秦韬玉",
    "dynasty": "唐",
    "fullText": "蓬门未识绮罗香，拟托良媒益自伤。谁爱风流高格调，共怜时世俭梳妆。敢将十指夸针巧，不把双眉斗画长。苦恨年年压金线，为他人作嫁衣裳。",
    "puzzleSentence": "为他人作嫁衣裳",
    "scrambledWords": [
      "衣",
      "作",
      "他",
      "为",
      "嫁",
      "人",
      "裳"
    ],
    "meaning": "贫家的女儿不识绮罗的芳香，想托个良媒说亲更感到悲伤。谁能爱我高尚的品格和情调，却都喜欢时下正流行的俭妆。敢夸十指灵巧针线做得精美，决不天天描眉与别人斗长。深恨年年手里拿着金线刺绣，都是替富人家小姐做嫁衣裳。",
    "emotion": "抒发了贫女的身世之悲，也表达了诗人怀才不遇的愤慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_49",
    "title": "渔翁",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "渔翁夜傍西岩宿，晓汲清湘燃楚竹。烟销日出不见人，欸乃一声山水绿。回看天际下中流，岩上无心云相逐。",
    "puzzleSentence": "欸乃一声山水绿",
    "scrambledWords": [
      "绿",
      "声",
      "欸",
      "一",
      "水",
      "乃",
      "山"
    ],
    "meaning": "渔翁晚上靠着西山歇宿，早上汲取清澈的湘江水，以楚竹为柴做饭。太阳出来云雾散尽不见人影，摇橹的声音从碧绿的山水中传出。回头望去渔舟已在天边向下漂流，山上的白云正在随意飘浮，相互追逐。",
    "emotion": "表达了诗人寄情山水、向往自由的心境，也暗含了孤寂的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_50",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "比",
      "若",
      "邻",
      "天",
      "涯"
    ],
    "meaning": "三秦之地护卫着长安城，透过风烟遥望蜀州的五津。与你离别时心情相同，我们都是远离家乡做官的人。只要四海之内有知心朋友，即使远在天边也像近在眼前。不要在分别的路口，像小儿女一样哭湿衣巾。",
    "emotion": "表达了豁达的送别之情，展现了超越距离的深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_51",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜",
    "scrambledWords": [
      "夜",
      "生",
      "日",
      "残",
      "海"
    ],
    "meaning": "旅途在青山之外，我乘船在碧绿的江水前行。潮水涨满，两岸之间水面宽阔，顺风行船，船帆高悬。夜幕还未褪尽，旭日已从海上冉冉升起；旧年尚未逝去，江上已呈露春意。我的家书应该送到哪里呢？希望北归的大雁捎到洛阳去。",
    "emotion": "抒发了旅途中的思乡之情，蕴含着对时光流逝、新旧交替的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_52",
    "title": "使至塞上",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "单车欲问边，属国过居延。征蓬出汉塞，归雁入胡天。大漠孤烟直，长河落日圆。萧关逢候骑，都护在燕然。",
    "puzzleSentence": "大漠孤烟直",
    "scrambledWords": [
      "漠",
      "大",
      "烟",
      "孤",
      "直"
    ],
    "meaning": "轻车简从将要去慰问边关，路经的属国已过居延。像随风而去的蓬草一样出临边塞，像振翅北飞的归雁一样进入胡天。浩瀚沙漠中孤烟直上，无尽黄河上落日浑圆。到萧关遇到侦候骑士，告诉我都护已在燕然。",
    "emotion": "描绘了边塞的雄浑壮阔，表达了诗人漂泊天涯的悲壮情怀和对边关将士的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_53",
    "title": "闻王昌龄左迁龙标遥有此寄",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "杨花落尽子规啼，闻道龙标过五溪。我寄愁心与明月，随君直到夜郎西。",
    "puzzleSentence": "我寄愁心与明月",
    "scrambledWords": [
      "愁",
      "心",
      "明",
      "与",
      "我",
      "寄",
      "月"
    ],
    "meaning": "在柳絮落尽、子规啼鸣的时节，听说你被贬为龙标尉，要经过五溪。我把我忧愁的心思寄托给明月，希望它能一直陪着你到夜郎以西。",
    "emotion": "表达了对友人被贬的深切同情与牵挂",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_54",
    "title": "登飞来峰",
    "author": "王安石",
    "dynasty": "宋",
    "fullText": "飞来山上千寻塔，闻说鸡鸣见日升。不畏浮云遮望眼，自缘身在最高层。",
    "puzzleSentence": "不畏浮云遮望眼",
    "scrambledWords": [
      "畏",
      "望",
      "遮",
      "浮",
      "云",
      "不",
      "眼"
    ],
    "meaning": "飞来峰顶有座高耸入云的塔，听说鸡鸣时分可以看见旭日升起。不怕层层浮云遮住我那远眺的视野，只因为我站在飞来峰顶，登高望远心胸宽广。",
    "emotion": "表现了诗人高瞻远瞩、不畏艰难、立志革新的政治抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_55",
    "title": "游山西村",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "莫笑农家腊酒浑，丰年留客足鸡豚。山重水复疑无路，柳暗花明又一村。箫鼓追随春社近，衣冠简朴古风存。从今若许闲乘月，拄杖无时夜叩门。",
    "puzzleSentence": "柳暗花明又一村",
    "scrambledWords": [
      "明",
      "柳",
      "一",
      "暗",
      "花",
      "村",
      "又"
    ],
    "meaning": "不要笑农家腊月里酿的酒浑浊，丰收的年景里待客菜肴非常丰盛。山峦重叠水流曲折，正担心无路可走，柳绿花艳忽然眼前又出现一个山村。吹着箫打起鼓春社的日子已经接近，村民们衣冠简朴，古代风气仍然保存。今后如果还能乘大好月色出外闲游，我一定拄着拐杖随时来敲你的家门。",
    "emotion": "赞美了农村的自然风光和淳朴民风，表达了对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_56",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "格",
      "人",
      "拘",
      "降",
      "材",
      "一",
      "不"
    ],
    "meaning": "只有依靠风雷激荡般的巨大力量才能使中国大地焕发勃勃生机，然而社会政局毫无生气终究是一种悲哀。我奉劝上天要重新振作精神，不要拘泥一定规格以降下更多的人才。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_57",
    "title": "送友人",
    "author": "薛涛",
    "dynasty": "唐",
    "fullText": "水国蒹葭夜有霜，月寒山色共苍苍。谁言千里自今夕，离梦杳如关塞长。",
    "puzzleSentence": "离梦杳如关塞长",
    "scrambledWords": [
      "杳",
      "长",
      "梦",
      "塞",
      "离",
      "关",
      "如"
    ],
    "meaning": "水乡之夜的芦苇上凝结着白霜，月色寒冷，山色苍茫。谁说从此相隔千里？离别后的梦魂，就像关塞一样遥远漫长。",
    "emotion": "抒发了与友人离别后的无限思念与惆怅之情",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_58",
    "title": "山中",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "长江悲已滞，万里念将归。况属高风晚，山山黄叶飞。",
    "puzzleSentence": "山山黄叶飞",
    "scrambledWords": [
      "飞",
      "叶",
      "山",
      "黄",
      "山"
    ],
    "meaning": "长江滚滚，我已因思乡而滞留，万里之外，我时刻盼望回归。更何况是在秋风萧瑟的傍晚，满山遍野都是枯黄的落叶。",
    "emotion": "借秋景抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_59",
    "title": "终南别业",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "中岁颇好道，晚家南山陲。兴来每独往，胜事空自知。行到水穷处，坐看云起时。偶然值林叟，谈笑无还期。",
    "puzzleSentence": "行到水穷处",
    "scrambledWords": [
      "穷",
      "行",
      "处",
      "到",
      "水"
    ],
    "meaning": "中年以后我就很喜欢佛道，晚年隐居在终南山边。兴致来了就独自漫游，其中的快乐只有自己知道。随意而行，不知不觉走到流水的尽头，索性坐下来，看那悠闲无心的云兴起漂游。偶然遇见山林中的一位老者，就与他谈笑风生，忘了回家的时间。",
    "emotion": "表达了诗人隐居山林、超然物外的闲适与豁达心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_60",
    "title": "逢入京使",
    "author": "岑参",
    "dynasty": "唐",
    "fullText": "故园东望路漫漫，双袖龙钟泪不干。马上相逢无纸笔，凭君传语报平安。",
    "puzzleSentence": "凭君传语报平安",
    "scrambledWords": [
      "君",
      "传",
      "安",
      "平",
      "报",
      "凭",
      "语"
    ],
    "meaning": "向东遥望家乡，路途遥远，泪水沾湿了双袖，怎么也擦不干。在马上与你相遇，没有纸笔，就请你转告我的家人，说我一切平安。",
    "emotion": "抒发了诗人远涉边塞的思乡怀亲之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_61",
    "title": "月夜",
    "author": "刘方平",
    "dynasty": "唐",
    "fullText": "更深月色半人家，北斗阑干南斗斜。今夜偏知春气暖，虫声新透绿窗纱。",
    "puzzleSentence": "虫声新透绿窗纱",
    "scrambledWords": [
      "透",
      "虫",
      "新",
      "声",
      "绿",
      "纱",
      "窗"
    ],
    "meaning": "夜深了，月光只照亮了人家房屋的一半，另一半隐藏在黑暗里。北斗星倾斜了，南斗星也倾斜了。今夜才知春天的来临，因为你听那被树叶映绿的窗纱外，唧唧的虫鸣，头一遭儿传到了屋子里来了。",
    "emotion": "描绘了春夜的静谧与生机，表达了对春天到来的喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "spring"
    ]
  },
  {
    "id": "NEW_62",
    "title": "春怨",
    "author": "金昌绪",
    "dynasty": "唐",
    "fullText": "打起黄莺儿，莫教枝上啼。啼时惊妾梦，不得到辽西。",
    "puzzleSentence": "啼时惊妾梦",
    "scrambledWords": [
      "时",
      "啼",
      "惊",
      "妾",
      "梦"
    ],
    "meaning": "赶走树上的黄莺，不让它在枝头鸣叫。它的叫声会惊醒我的好梦，让我不能在梦中到辽西与亲人相见。",
    "emotion": "通过一个生活细节，表达了女子对远方征人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_63",
    "title": "官仓鼠",
    "author": "曹邺",
    "dynasty": "唐",
    "fullText": "官仓老鼠大如斗，见人开仓亦不走。健儿无粮百姓饥，谁遣朝朝入君口。",
    "puzzleSentence": "谁遣朝朝入君口",
    "scrambledWords": [
      "遣",
      "入",
      "口",
      "朝",
      "谁",
      "朝",
      "君"
    ],
    "meaning": "官府粮仓里的老鼠，个头大得像斗一样，看见人来开仓也不逃走。守卫边疆的士兵没有粮食，老百姓也在挨饿，是谁天天把粮食送到你嘴里的呢？",
    "emotion": "讽刺了贪官污吏的贪婪与无耻，表达了对百姓疾苦的同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_64",
    "title": "客至",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "舍南舍北皆春水，但见群鸥日日来。花径不曾缘客扫，蓬门今始为君开。盘飧市远无兼味，樽酒家贫只旧醅。肯与邻翁相对饮，隔篱呼取尽余杯。",
    "puzzleSentence": "蓬门今始为君开",
    "scrambledWords": [
      "始",
      "君",
      "蓬",
      "门",
      "为",
      "开",
      "今"
    ],
    "meaning": "草堂的南北涨满了春水，只见鸥群日日结队飞来。老夫不曾为客扫过花径，今天才为您扫，这柴门不曾为客开过，今天为您打开。离市太远盘中没好菜肴，家底太薄只有陈酒招待。若肯邀请隔壁的老翁一同对饮，隔着篱笆唤来喝尽余杯！",
    "emotion": "描绘了待客的场景，表达了诗人质朴真诚的待客之情和闲适的生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_65",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草树知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "解",
      "天",
      "雪",
      "漫",
      "作",
      "飞",
      "惟"
    ],
    "meaning": "花草树木知道春天即将归去，都想留住春天的脚步，纷纷争奇斗艳。就连那没有美丽颜色的杨花和榆钱也不甘寂寞，随风起舞，化作漫天飞雪。",
    "emotion": "描绘了晚春的繁丽景色，表达了诗人珍惜光阴、不失时机的人生态度",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_66",
    "title": "秋词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "自古逢秋悲寂寥，我言秋日胜春朝。晴空一鹤排云上，便引诗情到碧霄。",
    "puzzleSentence": "我言秋日胜春朝",
    "scrambledWords": [
      "我",
      "朝",
      "秋",
      "胜",
      "日",
      "言",
      "春"
    ],
    "meaning": "自古以来，骚人墨客都悲叹秋天萧条、凄凉、空旷。我却说秋天远远胜过春天。秋日晴空万里，一只仙鹤排开云层扶摇直上，便引发我的诗情飞上云霄。",
    "emotion": "一反悲秋的传统，表达了诗人豁达乐观、积极向上的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_67",
    "title": "竹枝词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "杨柳青青江水平，闻郎江上唱歌声。东边日出西边雨，道是无晴却有晴。",
    "puzzleSentence": "道是无晴却有晴",
    "scrambledWords": [
      "却",
      "是",
      "晴",
      "无",
      "有",
      "晴",
      "道"
    ],
    "meaning": "江边的杨柳青青，江水碧绿平静，忽然听到江面上情郎唱歌的声音。东边出着太阳，西边还下着雨，说是没有晴天吧，却还有晴的地方。",
    "emotion": "以谐音双关的手法，生动描绘了初恋少女微妙的情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "rain"
    ]
  },
  {
    "id": "NEW_68",
    "title": "题都城南庄",
    "author": "崔护",
    "dynasty": "唐",
    "fullText": "去年今日此门中，人面桃花相映红。人面不知何处去，桃花依旧笑春风。",
    "puzzleSentence": "人面不知何处去",
    "scrambledWords": [
      "人",
      "去",
      "处",
      "不",
      "何",
      "知",
      "面"
    ],
    "meaning": "去年的今天，就在这扇门里，姑娘的脸庞与盛开的桃花相互映衬，格外红润。今天再来这里，姑娘不知去向何处，只有桃花依旧，含笑怒放春风之中。",
    "emotion": "表达了诗人对美好往事的追忆和物是人非的怅惘",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_69",
    "title": "金谷园",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "繁华事散逐香尘，流水无情草自春。日暮东风怨啼鸟，落花犹似坠楼人。",
    "puzzleSentence": "落花犹似坠楼人",
    "scrambledWords": [
      "人",
      "似",
      "坠",
      "犹",
      "落",
      "花",
      "楼"
    ],
    "meaning": "繁华往事，已随沉香烟尘消散无存；流水无情，芳草却依旧年年逢春。黄昏时分，东风中传来鸟儿哀怨的啼叫，那飘落的花瓣，就像当年坠楼而死的绿珠。",
    "emotion": "凭吊古迹，抒发了对历史变迁、红颜薄命的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_70",
    "title": "寄人",
    "author": "张泌",
    "dynasty": "唐",
    "fullText": "别梦依依到谢家，小廊回合曲阑斜。多情只有春庭月，犹为离人照落花。",
    "puzzleSentence": "犹为离人照落花",
    "scrambledWords": [
      "照",
      "人",
      "落",
      "离",
      "为",
      "犹",
      "花"
    ],
    "meaning": "别后思念深深，经常梦到你家。院中风景依旧，小廊曲阑仍在。只有天上春月最是多情，还为离人照着庭院落花。",
    "emotion": "表达了诗人对昔日恋人的深切思念和无法相见的惆怅",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_71",
    "title": "杂诗",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "君自故乡来，应知故乡事。来日绮窗前，寒梅著花未？",
    "puzzleSentence": "寒梅著花未",
    "scrambledWords": [
      "著",
      "花",
      "梅",
      "寒",
      "未"
    ],
    "meaning": "您是刚从我们家乡来的，一定了解家乡的人情世态。请问您来的时候，我家雕画花纹的窗户前，那一株腊梅花开了没有？",
    "emotion": "以家常问话的形式，表达了诗人对故乡和亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower"
    ]
  },
  {
    "id": "NEW_72",
    "title": "山中留客",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "山光物态弄春晖，莫为轻阴便拟归。纵使晴明无雨色，入云深处亦沾衣。",
    "puzzleSentence": "入云深处亦沾衣",
    "scrambledWords": [
      "沾",
      "云",
      "衣",
      "入",
      "深",
      "亦",
      "处"
    ],
    "meaning": "山中的景色沐浴着春天的阳光，不要因为只是微微的阴天就打算回家。即使天气晴朗并无下雨的可能，走到云雾深处，露水也会打湿你的衣服。",
    "emotion": "表达了诗人对自然美景的热爱，以及希望友人留下共赏美景的真挚情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_73",
    "title": "桃花溪",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "隐隐飞桥隔野烟，石矶西畔问渔船。桃花尽日随流水，洞在清溪何处边。",
    "puzzleSentence": "洞在清溪何处边",
    "scrambledWords": [
      "边",
      "在",
      "洞",
      "何",
      "处",
      "溪",
      "清"
    ],
    "meaning": "一座高桥隔着云烟出现，在岩石的西畔询问渔船。桃花整天随着流水流淌，桃源洞口在清溪的哪边？",
    "emotion": "借景抒情，表达了诗人对世外桃源的向往和对理想境界的追求",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_74",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "教",
      "夫",
      "侯",
      "封",
      "觅",
      "悔",
      "婿"
    ],
    "meaning": "闺中少妇未曾有过相思离别之愁，在明媚的春日，她精心妆饰，登上高楼。忽然看到路边的杨柳春色，惆怅之情涌上心头。她后悔当初不该让丈夫从军边塞，建功封侯。",
    "emotion": "刻画了少妇从欢快到悔恨的心理变化，表达了对战争的厌弃和对团圆的渴望",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_75",
    "title": "采莲曲",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "觉",
      "始",
      "闻",
      "人",
      "歌",
      "有",
      "来"
    ],
    "meaning": "采莲少女的绿罗裙融入到田田荷叶中，仿佛一色，少女的脸庞掩映在盛开的荷花间，相互映照。混入莲池中不见了踪影，听到歌声四起才觉察到有人前来。",
    "emotion": "描绘了江南采莲的生动画面，赞美了采莲女的美丽与活泼",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_76",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "不",
      "还",
      "终",
      "不",
      "破",
      "兰",
      "楼"
    ],
    "meaning": "青海湖上乌云密布，连绵雪山一片黯淡。边塞古城，玉门雄关，远隔千里，遥遥相望。守边将士，身经百战，铠甲磨穿，壮志不灭，不打败进犯之敌，誓不返回家乡。",
    "emotion": "表现了将士们誓死保卫边疆的英雄气概和爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_77",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "月是故乡明",
    "scrambledWords": [
      "故",
      "是",
      "乡",
      "月",
      "明"
    ],
    "meaning": "戍楼上的更鼓声隔断了行人，边塞的秋天里，一只孤雁在鸣叫。从今夜就进入了白露节气，月亮还是故乡的最明亮。有兄弟却都分散了，没有家无法探问生死。寄往洛阳城的家书常常不能送到，何况战乱频繁还没有停止。",
    "emotion": "抒发了诗人对亲人的思念和对战争的忧虑",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_78",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "达",
      "憎",
      "命",
      "文",
      "章"
    ],
    "meaning": "凉风飕飕从天边刮起，不知你心境如何。鸿雁啊，你何时才能飞到？江湖之上，秋水多风波。文才出众者总是命途多舛，山精水怪喜食人之过失。你应该与屈原共同诉说冤屈，投诗赠向汨罗江。",
    "emotion": "表达了诗人对李白深切的牵挂、同情和敬佩",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_79",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "天地一沙鸥",
    "scrambledWords": [
      "天",
      "沙",
      "一",
      "地",
      "鸥"
    ],
    "meaning": "微风吹拂着江岸的细草，那立着高高桅杆的小船在夜里孤零地停泊着。星星垂在天边，平野显得宽阔；月光随波涌动，大江滚滚东流。我难道是因为文章而著名吗？年老病多也应该休官了。自己到处漂泊像什么呢？就像天地间的一只孤零零的沙鸥。",
    "emotion": "抒发了诗人晚年漂泊无依、孤独寂寞的悲愤之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_80",
    "title": "登楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "花近高楼伤客心，万方多难此登临。锦江春色来天地，玉垒浮云变古今。北极朝廷终不改，西山寇盗莫相侵。可怜后主还祠庙，日暮聊为梁甫吟。",
    "puzzleSentence": "玉垒浮云变古今",
    "scrambledWords": [
      "变",
      "云",
      "玉",
      "垒",
      "古",
      "浮",
      "今"
    ],
    "meaning": "登上高楼，繁花触目，却叫人黯然伤神，在这万方多难的时候，我独自登临。锦江的春色从天地边际迎面扑来，玉垒山的浮云变幻莫测从古到今。大唐的朝廷真像北极星不可动摇，吐蕃夷狄莫再前来骚扰徒劳入侵。可叹刘后主那么昏庸还立祠庙，日暮时分我要学孔明聊作梁甫吟。",
    "emotion": "抒发了诗人对国家灾难的深重忧思和自己报国无门的无限感伤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_81",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "近",
      "月",
      "江",
      "清",
      "人"
    ],
    "meaning": "把小船停靠在烟雾迷蒙的小洲，日暮时分新愁又涌上客子心头。旷野无边无际远天比树还低沉，江水清清明月来和人相亲相近。",
    "emotion": "抒发了诗人羁旅漂泊的孤独与愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_82",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "麻",
      "话",
      "把",
      "桑",
      "酒"
    ],
    "meaning": "老朋友预备丰盛的饭菜，邀请我到他好客的农家。翠绿的树林围绕着村落，苍青的山峦在城外横卧。推开窗户面对谷场菜园，手举酒杯闲谈庄稼情况。等到九九重阳节到来时，再请君来这里观赏菊花。",
    "emotion": "描绘了田园风光的美好和农家生活的淳朴，表达了诗人对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_83",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "缨",
      "论",
      "功",
      "还",
      "请",
      "长",
      "欲"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_84",
    "title": "终南山",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "太乙近天都，连山接海隅。白云回望合，青霭入看无。分野中峰变，阴晴众壑殊。欲投人处宿，隔水问樵夫。",
    "puzzleSentence": "阴晴众壑殊",
    "scrambledWords": [
      "晴",
      "众",
      "阴",
      "殊",
      "壑"
    ],
    "meaning": "巍巍的终南山临近天际，山峦连绵不断，一直延伸到海边。回望山下，白云聚拢，青色的烟雾，走进一看却又消失不见。终南山的主峰划分了不同的星空区域，各个山谷的天气阴晴也各不相同。我想找个人家投宿，隔着溪水向樵夫询问。",
    "emotion": "描绘了终南山的雄伟壮丽，表达了诗人对自然美景的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_85",
    "title": "新晴野望",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新晴原野旷，极目无氛垢。郭门临渡头，村树连溪口。白水明田外，碧峰出山后。农月无闲人，倾家事南亩。",
    "puzzleSentence": "白水明田外",
    "scrambledWords": [
      "田",
      "外",
      "白",
      "明",
      "水"
    ],
    "meaning": "雨后初晴，原野显得格外空旷开阔，放眼望去，空气里没有一点尘埃。城门外的河边有一个渡口，村子里的树木一直延伸到溪水的入口。银白色的河水在田野外闪闪发光，青翠的山峰从山后耸立出来。农忙时节没有空闲的人，全家都在田间劳作。",
    "emotion": "描绘了雨后初晴的田园风光，表达了诗人对田园生活的热爱和对农民辛勤劳作的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_86",
    "title": "秋夜寄邱二十二员外",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "怀君属秋夜，散步咏凉天。空山松子落，幽人应未眠。",
    "puzzleSentence": "幽人应未眠",
    "scrambledWords": [
      "未",
      "应",
      "幽",
      "眠",
      "人"
    ],
    "meaning": "在这秋夜我心中怀念着你，一边散步一边咏叹这初凉的天气。寂静的山中传来松子落地的声音，我想你应该也还没有入睡，在思念友人吧。",
    "emotion": "表达了诗人对友人的深切思念，意境清幽，情韵悠长",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_87",
    "title": "简卢陟",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "可怜白雪曲，未遇知音人。恓惶戎旅下，蹉跎淮海滨。涧树含朝雨，山鸟哢馀春。我有一瓢酒，可以慰风尘。",
    "puzzleSentence": "可以慰风尘",
    "scrambledWords": [
      "风",
      "以",
      "慰",
      "可",
      "尘"
    ],
    "meaning": "可惜这高雅的《白雪》古曲，没有遇到欣赏它的知音。我因为军事而忙碌不安，失意潦倒在淮海边。山涧的树木还带着清晨的雨水，山中的鸟儿在暮春时节鸣叫。我有一瓢酒，可以用来慰藉这奔波的旅途和疲惫的心灵。",
    "emotion": "抒发了诗人怀才不遇的愤懑和对友人的慰藉之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_88",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "里",
      "万",
      "月",
      "归",
      "心",
      "对",
      "明"
    ],
    "meaning": "云开雾散，可以远远望见汉阳城，孤舟漂荡，还要一日行程。商人白天睡觉，知道江上风平浪静，船夫夜晚说话，感觉潮水已涨。在三湘秋色中，我愁白了双鬓，对着明月，我归心似箭。家乡的产业已随战乱丧失殆尽，哪堪再听江上这征战的鼓声。",
    "emotion": "抒发了诗人的思乡之情和对战争的厌恶",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_89",
    "title": "春思",
    "author": "皇甫冉",
    "dynasty": "唐",
    "fullText": "莺啼燕语报新年，马邑龙堆路几千。家住层城临汉苑，心随明月到胡天。机中锦字论长恨，楼上花枝笑独眠。为问元戎窦车骑，何时返旆勒燕然。",
    "puzzleSentence": "心随明月到胡天",
    "scrambledWords": [
      "月",
      "胡",
      "心",
      "到",
      "随",
      "明",
      "天"
    ],
    "meaning": "莺歌燕语预报了新年的到来，可你远在马邑龙堆，路途遥远。我家住在京城，临近汉宫，我的心却追随着明月，飞到了边塞。织机上的锦字诉说着无尽的长恨，楼上的花枝仿佛在嘲笑我独自睡眠。请问大将军窦宪，何时才能班师回朝，刻石记功于燕然山？",
    "emotion": "表达了闺中少妇对远在边疆的丈夫的深切思念和对和平的渴望",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_90",
    "title": "春雪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新年都未有芳华，二月初惊见草芽。白雪却嫌春色晚，故穿庭树作飞花。",
    "puzzleSentence": "故穿庭树作飞花",
    "scrambledWords": [
      "故",
      "花",
      "穿",
      "作",
      "飞",
      "庭",
      "树"
    ],
    "meaning": "新年都已来到，但还看不到芬芳的鲜花，到二月，才惊喜地发现有小草冒出了新芽。白雪也嫌春色来得太晚了，所以有意化作花儿在庭院树间穿飞。",
    "emotion": "表达了诗人对春天到来的期盼和喜悦之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_91",
    "title": "问刘十九",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "绿蚁新醅酒，红泥小火炉。晚来天欲雪，能饮一杯无？",
    "puzzleSentence": "能饮一杯无",
    "scrambledWords": [
      "一",
      "能",
      "饮",
      "杯",
      "无"
    ],
    "meaning": "新酿的米酒，色绿香浓；红泥烧的小火炉，温润可人。天色阴沉，看样子晚上即将要下雪，能否留下与我共饮一杯？",
    "emotion": "描绘了一个温馨的生活场景，表达了诗人对友人的真挚情谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_92",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "不",
      "吴",
      "带",
      "何",
      "男",
      "钩",
      "儿"
    ],
    "meaning": "男子汉大丈夫为什么不腰带吴钩，去收复那被藩镇割据的关塞河山五十州呢？请你暂且登上那凌烟阁去看一看，又有哪一个书生曾被封为食邑万户的列侯？",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_93",
    "title": "贾生",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "宣室求贤访逐臣，贾生才调更无伦。可怜夜半虚前席，不问苍生问鬼神。",
    "puzzleSentence": "不问苍生问鬼神",
    "scrambledWords": [
      "不",
      "问",
      "苍",
      "鬼",
      "神",
      "问",
      "生"
    ],
    "meaning": "汉文帝在宣室中寻求贤才，询问被贬的臣子，贾谊的才华更是无人能比。可惜文帝半夜移膝靠近贾谊听讲，不问百姓苍生之事，只问鬼神迷信之事。",
    "emotion": "借古讽今，表达了诗人对统治者不重视人才、不关心民生的批判",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_94",
    "title": "无题·飒飒东风细雨来",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "飒飒东风细雨来，芙蓉塘外有轻雷。金蟾啮锁烧香入，玉虎牵丝汲井回。贾氏窥帘韩掾少，宓妃留枕魏王才。春心莫共花争发，一寸相思一寸灰。",
    "puzzleSentence": "一寸相思一寸灰",
    "scrambledWords": [
      "寸",
      "灰",
      "寸",
      "相",
      "思",
      "一",
      "一"
    ],
    "meaning": "东风飒飒，阵阵细雨随风飘散，荷花塘外传来了声声轻雷。金蟾状的香炉锁钮虽紧，香气仍能从中透出，玉虎形的辘轳可以牵引井绳，把井水汲取回来。贾氏窥帘，是因为韩寿年少英俊，宓妃留枕，是因为曹植才高八斗。向往美好爱情的心啊，不要同春花争荣竞发，一寸寸相思，都化作了寸寸灰烬。",
    "emotion": "抒发了诗人对爱情的执着追求和无望的悲哀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_95",
    "title": "赠别·其一",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "娉娉袅袅十三余，豆蔻梢头二月初。春风十里扬州路，卷上珠帘总不如。",
    "puzzleSentence": "卷上珠帘总不如",
    "scrambledWords": [
      "珠",
      "卷",
      "不",
      "如",
      "总",
      "帘",
      "上"
    ],
    "meaning": "姿态美好举止轻盈正是十三年华，活像二月初含苞待放的一朵豆蔻花。看遍扬州城十里长街的青春佳丽，卷起珠帘卖俏粉黛，没有一个比得上她。",
    "emotion": "赞美了少女的美丽动人，表达了诗人的爱慕之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_96",
    "title": "咸阳城东楼",
    "author": "许浑",
    "dynasty": "唐",
    "fullText": "一上高城万里愁，蒹葭杨柳似汀洲。溪云初起日沉阁，山雨欲来风满楼。鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。行人莫问当年事，故国东来渭水流。",
    "puzzleSentence": "山雨欲来风满楼",
    "scrambledWords": [
      "雨",
      "山",
      "欲",
      "楼",
      "来",
      "满",
      "风"
    ],
    "meaning": "登上百尺高楼，引我万里乡愁。芦苇杨柳丛生，好似家乡沙洲。乌云刚刚浮起在溪水边上，夕阳已经沉落楼阁后面。山雨即将来临，满楼风声飒飒。秦汉宫苑，一片荒凉。鸟儿落入乱草之中，秋蝉鸣叫枯黄叶间。来往的过客不要问从前的事，只有渭水一如既往地向东流。",
    "emotion": "抒发了诗人对历史变迁、国家衰败的无限感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_97",
    "title": "商山早行",
    "author": "温庭筠",
    "dynasty": "唐",
    "fullText": "晨起动征铎，客行悲故乡。鸡声茅店月，人迹板桥霜。槲叶落山路，枳花明驿墙。因思杜陵梦，凫雁满回塘。",
    "puzzleSentence": "鸡声茅店月",
    "scrambledWords": [
      "声",
      "店",
      "鸡",
      "茅",
      "月"
    ],
    "meaning": "黎明起床，车马的铃铎已震动；一路远行，游子悲思故乡。鸡声嘹亮，茅草店沐浴着晓月的余晖；板桥弥漫清霜，留下一行行先行客人的足迹。枯败的槲叶，落满了荒山的野路；淡白的枳花，鲜艳地开放在驿站的泥墙边。因而想起昨夜梦见杜陵的美好情景，一群群鸭和鹅，正嬉戏在岸边弯曲的湖塘里。",
    "emotion": "抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_98",
    "title": "贫女",
    "author": "秦韬玉",
    "dynasty": "唐",
    "fullText": "蓬门未识绮罗香，拟托良媒益自伤。谁爱风流高格调，共怜时世俭梳妆。敢将十指夸针巧，不把双眉斗画长。苦恨年年压金线，为他人作嫁衣裳。",
    "puzzleSentence": "为他人作嫁衣裳",
    "scrambledWords": [
      "作",
      "裳",
      "嫁",
      "衣",
      "为",
      "人",
      "他"
    ],
    "meaning": "贫家的女儿不识绮罗的芳香，想托个良媒说亲更感到悲伤。谁能爱我高尚的品格和情调，却都喜欢时下正流行的俭妆。敢夸十指灵巧针线做得精美，决不天天描眉与别人斗长。深恨年年手里拿着金线刺绣，都是替富人家小姐做嫁衣裳。",
    "emotion": "抒发了贫女的身世之悲，也表达了诗人怀才不遇的愤慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_99",
    "title": "渔翁",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "渔翁夜傍西岩宿，晓汲清湘燃楚竹。烟销日出不见人，欸乃一声山水绿。回看天际下中流，岩上无心云相逐。",
    "puzzleSentence": "欸乃一声山水绿",
    "scrambledWords": [
      "绿",
      "乃",
      "一",
      "水",
      "欸",
      "山",
      "声"
    ],
    "meaning": "渔翁晚上靠着西山歇宿，早上汲取清澈的湘江水，以楚竹为柴做饭。太阳出来云雾散尽不见人影，摇橹的声音从碧绿的山水中传出。回头望去渔舟已在天边向下漂流，山上的白云正在随意飘浮，相互追逐。",
    "emotion": "表达了诗人寄情山水、向往自由的心境，也暗含了孤寂的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_100",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "涯",
      "比",
      "天",
      "若",
      "邻"
    ],
    "meaning": "三秦之地护卫着长安城，透过风烟遥望蜀州的五津。与你离别时心情相同，我们都是远离家乡做官的人。只要四海之内有知心朋友，即使远在天边也像近在眼前。不要在分别的路口，像小儿女一样哭湿衣巾。",
    "emotion": "表达了豁达的送别之情，展现了超越距离的深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_101",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜",
    "scrambledWords": [
      "生",
      "夜",
      "残",
      "海",
      "日"
    ],
    "meaning": "旅途在青山之外，我乘船在碧绿的江水前行。潮水涨满，两岸之间水面宽阔，顺风行船，船帆高悬。夜幕还未褪尽，旭日已从海上冉冉升起；旧年尚未逝去，江上已呈露春意。我的家书应该送到哪里呢？希望北归的大雁捎到洛阳去。",
    "emotion": "抒发了旅途中的思乡之情，蕴含着对时光流逝、新旧交替的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_102",
    "title": "使至塞上",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "单车欲问边，属国过居延。征蓬出汉塞，归雁入胡天。大漠孤烟直，长河落日圆。萧关逢候骑，都护在燕然。",
    "puzzleSentence": "大漠孤烟直",
    "scrambledWords": [
      "孤",
      "漠",
      "烟",
      "大",
      "直"
    ],
    "meaning": "轻车简从将要去慰问边关，路经的属国已过居延。像随风而去的蓬草一样出临边塞，像振翅北飞的归雁一样进入胡天。浩瀚沙漠中孤烟直上，无尽黄河上落日浑圆。到萧关遇到侦候骑士，告诉我都护已在燕然。",
    "emotion": "描绘了边塞的雄浑壮阔，表达了诗人漂泊天涯的悲壮情怀和对边关将士的赞美 闻王昌龄左迁龙标遥有此寄",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_103",
    "title": "登飞来峰",
    "author": "王安石",
    "dynasty": "宋",
    "fullText": "飞来山上千寻塔，闻说鸡鸣见日升。不畏浮云遮望眼，自缘身在最高层。",
    "puzzleSentence": "不畏浮云遮望眼",
    "scrambledWords": [
      "浮",
      "不",
      "云",
      "望",
      "遮",
      "眼",
      "畏"
    ],
    "meaning": "飞来峰顶有座高耸入云的塔，听说鸡鸣时分可以看见旭日升起。不怕层层浮云遮住我那远眺的视野，只因为我站在飞来峰顶，登高望远心胸宽广。",
    "emotion": "表现了诗人高瞻远瞩、不畏艰难、立志革新的政治抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_104",
    "title": "游山西村",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "莫笑农家腊酒浑，丰年留客足鸡豚。山重水复疑无路，柳暗花明又一村。箫鼓追随春社近，衣冠简朴古风存。从今若许闲乘月，拄杖无时夜叩门。",
    "puzzleSentence": "柳暗花明又一村",
    "scrambledWords": [
      "暗",
      "花",
      "又",
      "柳",
      "明",
      "村",
      "一"
    ],
    "meaning": "不要笑农家腊月里酿的酒浑浊，丰收的年景里待客菜肴非常丰盛。山峦重叠水流曲折，正担心无路可走，柳绿花艳忽然眼前又出现一个山村。吹着箫打起鼓春社的日子已经接近，村民们衣冠简朴，古代风气仍然保存。今后如果还能乘大好月色出外闲游，我一定拄着拐杖随时来敲你的家门。",
    "emotion": "赞美了农村的自然风光和淳朴民风，表达了对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_105",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "人",
      "材",
      "拘",
      "一",
      "格",
      "不",
      "降"
    ],
    "meaning": "只有依靠风雷激荡般的巨大力量才能使中国大地焕发勃勃生机，然而社会政局毫无生气终究是一种悲哀。我奉劝上天要重新振作精神，不要拘泥一定规格以降下更多的人才。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_106",
    "title": "送友人",
    "author": "薛涛",
    "dynasty": "唐",
    "fullText": "水国蒹葭夜有霜，月寒山色共苍苍。谁言千里自今夕，离梦杳如关塞长。",
    "puzzleSentence": "离梦杳如关塞长",
    "scrambledWords": [
      "梦",
      "离",
      "塞",
      "关",
      "如",
      "长",
      "杳"
    ],
    "meaning": "水乡之夜的芦苇上凝结着白霜，月色寒冷，山色苍茫。谁说从此相隔千里？离别后的梦魂，就像关塞一样遥远漫长。",
    "emotion": "抒发了与友人离别后的无限思念与惆怅之情",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_107",
    "title": "山中",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "长江悲已滞，万里念将归。况属高风晚，山山黄叶飞。",
    "puzzleSentence": "山山黄叶飞",
    "scrambledWords": [
      "飞",
      "叶",
      "山",
      "黄",
      "山"
    ],
    "meaning": "长江滚滚，我已因思乡而滞留，万里之外，我时刻盼望回归。更何况是在秋风萧瑟的傍晚，满山遍野都是枯黄的落叶。",
    "emotion": "借秋景抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_108",
    "title": "终南别业",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "中岁颇好道，晚家南山陲。兴来每独往，胜事空自知。行到水穷处，坐看云起时。偶然值林叟，谈笑无还期。",
    "puzzleSentence": "行到水穷处",
    "scrambledWords": [
      "处",
      "穷",
      "到",
      "行",
      "水"
    ],
    "meaning": "中年以后我就很喜欢佛道，晚年隐居在终南山边。兴致来了就独自漫游，其中的快乐只有自己知道。随意而行，不知不觉走到流水的尽头，索性坐下来，看那悠闲无心的云兴起漂游。偶然遇见山林中的一位老者，就与他谈笑风生，忘了回家的时间。",
    "emotion": "表达了诗人隐居山林、超然物外的闲适与豁达心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_109",
    "title": "逢入京使",
    "author": "岑参",
    "dynasty": "唐",
    "fullText": "故园东望路漫漫，双袖龙钟泪不干。马上相逢无纸笔，凭君传语报平安。",
    "puzzleSentence": "凭君传语报平安",
    "scrambledWords": [
      "君",
      "语",
      "凭",
      "平",
      "传",
      "安",
      "报"
    ],
    "meaning": "向东遥望家乡，路途遥远，泪水沾湿了双袖，怎么也擦不干。在马上与你相遇，没有纸笔，就请你转告我的家人，说我一切平安。",
    "emotion": "抒发了诗人远涉边塞的思乡怀亲之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_110",
    "title": "月夜",
    "author": "刘方平",
    "dynasty": "唐",
    "fullText": "更深月色半人家，北斗阑干南斗斜。今夜偏知春气暖，虫声新透绿窗纱。",
    "puzzleSentence": "虫声新透绿窗纱",
    "scrambledWords": [
      "透",
      "新",
      "纱",
      "声",
      "虫",
      "窗",
      "绿"
    ],
    "meaning": "夜深了，月光只照亮了人家房屋的一半，另一半隐藏在黑暗里。北斗星倾斜了，南斗星也倾斜了。今夜才知春天的来临，因为你听那被树叶映绿的窗纱外，唧唧的虫鸣，头一遭儿传到了屋子里来了。",
    "emotion": "描绘了春夜的静谧与生机，表达了对春天到来的喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "spring"
    ]
  },
  {
    "id": "NEW_111",
    "title": "春怨",
    "author": "金昌绪",
    "dynasty": "唐",
    "fullText": "打起黄莺儿，莫教枝上啼。啼时惊妾梦，不得到辽西。",
    "puzzleSentence": "啼时惊妾梦",
    "scrambledWords": [
      "惊",
      "啼",
      "妾",
      "时",
      "梦"
    ],
    "meaning": "赶走树上的黄莺，不让它在枝头鸣叫。它的叫声会惊醒我的好梦，让我不能在梦中到辽西与亲人相见。",
    "emotion": "通过一个生活细节，表达了女子对远方征人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_112",
    "title": "官仓鼠",
    "author": "曹邺",
    "dynasty": "唐",
    "fullText": "官仓老鼠大如斗，见人开仓亦不走。健儿无粮百姓饥，谁遣朝朝入君口。",
    "puzzleSentence": "谁遣朝朝入君口",
    "scrambledWords": [
      "君",
      "朝",
      "口",
      "谁",
      "入",
      "遣",
      "朝"
    ],
    "meaning": "官府粮仓里的老鼠，个头大得像斗一样，看见人来开仓也不逃走。守卫边疆的士兵没有粮食，老百姓也在挨饿，是谁天天把粮食送到你嘴里的呢？",
    "emotion": "讽刺了贪官污吏的贪婪与无耻，表达了对百姓疾苦的同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_113",
    "title": "客至",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "舍南舍北皆春水，但见群鸥日日来。花径不曾缘客扫，蓬门今始为君开。盘飧市远无兼味，樽酒家贫只旧醅。肯与邻翁相对饮，隔篱呼取尽余杯。",
    "puzzleSentence": "蓬门今始为君开",
    "scrambledWords": [
      "开",
      "门",
      "君",
      "为",
      "始",
      "蓬",
      "今"
    ],
    "meaning": "草堂的南北涨满了春水，只见鸥群日日结队飞来。老夫不曾为客扫过花径，今天才为您扫，这柴门不曾为客开过，今天为您打开。离市太远盘中没好菜肴，家底太薄只有陈酒招待。若肯邀请隔壁的老翁一同对饮，隔着篱笆唤来喝尽余杯！",
    "emotion": "描绘了待客的场景，表达了诗人质朴真诚的待客之情和闲适的生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_114",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草树知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "飞",
      "惟",
      "漫",
      "雪",
      "天",
      "作",
      "解"
    ],
    "meaning": "花草树木知道春天即将归去，都想留住春天的脚步，纷纷争奇斗艳。就连那没有美丽颜色的杨花和榆钱也不甘寂寞，随风起舞，化作漫天飞雪。",
    "emotion": "描绘了晚春的繁丽景色，表达了诗人珍惜光阴、不失时机的人生态度",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_115",
    "title": "秋词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "自古逢秋悲寂寥，我言秋日胜春朝。晴空一鹤排云上，便引诗情到碧霄。",
    "puzzleSentence": "我言秋日胜春朝",
    "scrambledWords": [
      "胜",
      "日",
      "朝",
      "春",
      "言",
      "我",
      "秋"
    ],
    "meaning": "自古以来，骚人墨客都悲叹秋天萧条、凄凉、空旷。我却说秋天远远胜过春天。秋日晴空万里，一只仙鹤排开云层扶摇直上，便引发我的诗情飞上云霄。",
    "emotion": "一反悲秋的传统，表达了诗人豁达乐观、积极向上的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_116",
    "title": "竹枝词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "杨柳青青江水平，闻郎江上唱歌声。东边日出西边雨，道是无晴却有晴。",
    "puzzleSentence": "道是无晴却有晴",
    "scrambledWords": [
      "无",
      "道",
      "有",
      "却",
      "晴",
      "是",
      "晴"
    ],
    "meaning": "江边的杨柳青青，江水碧绿平静，忽然听到江面上情郎唱歌的声音。东边出着太阳，西边还下着雨，说是没有晴天吧，却还有晴的地方。",
    "emotion": "以谐音双关的手法，生动描绘了初恋少女微妙的情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "rain"
    ]
  },
  {
    "id": "NEW_117",
    "title": "题都城南庄",
    "author": "崔护",
    "dynasty": "唐",
    "fullText": "去年今日此门中，人面桃花相映红。人面不知何处去，桃花依旧笑春风。",
    "puzzleSentence": "人面不知何处去",
    "scrambledWords": [
      "处",
      "何",
      "不",
      "人",
      "面",
      "去",
      "知"
    ],
    "meaning": "去年的今天，就在这扇门里，姑娘的脸庞与盛开的桃花相互映衬，格外红润。今天再来这里，姑娘不知去向何处，只有桃花依旧，含笑怒放春风之中。",
    "emotion": "表达了诗人对美好往事的追忆和物是人非的怅惘",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_118",
    "title": "金谷园",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "繁华事散逐香尘，流水无情草自春。日暮东风怨啼鸟，落花犹似坠楼人。",
    "puzzleSentence": "落花犹似坠楼人",
    "scrambledWords": [
      "似",
      "落",
      "坠",
      "人",
      "犹",
      "楼",
      "花"
    ],
    "meaning": "繁华往事，已随沉香烟尘消散无存；流水无情，芳草却依旧年年逢春。黄昏时分，东风中传来鸟儿哀怨的啼叫，那飘落的花瓣，就像当年坠楼而死的绿珠。",
    "emotion": "凭吊古迹，抒发了对历史变迁、红颜薄命的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_119",
    "title": "寄人",
    "author": "张泌",
    "dynasty": "唐",
    "fullText": "别梦依依到谢家，小廊回合曲阑斜。多情只有春庭月，犹为离人照落花。",
    "puzzleSentence": "犹为离人照落花",
    "scrambledWords": [
      "犹",
      "为",
      "照",
      "离",
      "花",
      "落",
      "人"
    ],
    "meaning": "别后思念深深，经常梦到你家。院中风景依旧，小廊曲阑仍在。只有天上春月最是多情，还为离人照着庭院落花。",
    "emotion": "表达了诗人对昔日恋人的深切思念和无法相见的惆怅",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_120",
    "title": "杂诗",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "君自故乡来，应知故乡事。来日绮窗前，寒梅著花未？",
    "puzzleSentence": "寒梅著花未",
    "scrambledWords": [
      "著",
      "未",
      "寒",
      "花",
      "梅"
    ],
    "meaning": "您是刚从我们家乡来的，一定了解家乡的人情世态。请问您来的时候，我家雕画花纹的窗户前，那一株腊梅花开了没有？",
    "emotion": "以家常问话的形式，表达了诗人对故乡和亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower"
    ]
  },
  {
    "id": "NEW_121",
    "title": "山中留客",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "山光物态弄春晖，莫为轻阴便拟归。纵使晴明无雨色，入云深处亦沾衣。",
    "puzzleSentence": "入云深处亦沾衣",
    "scrambledWords": [
      "入",
      "衣",
      "亦",
      "深",
      "云",
      "沾",
      "处"
    ],
    "meaning": "山中的景色沐浴着春天的阳光，不要因为只是微微的阴天就打算回家。即使天气晴朗并无下雨的可能，走到云雾深处，露水也会打湿你的衣服。",
    "emotion": "表达了诗人对自然美景的热爱，以及希望友人留下共赏美景的真挚情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_122",
    "title": "桃花溪",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "隐隐飞桥隔野烟，石矶西畔问渔船。桃花尽日随流水，洞在清溪何处边。",
    "puzzleSentence": "洞在清溪何处边",
    "scrambledWords": [
      "边",
      "溪",
      "洞",
      "清",
      "何",
      "处",
      "在"
    ],
    "meaning": "一座高桥隔着云烟出现，在岩石的西畔询问渔船。桃花整天随着流水流淌，桃源洞口在清溪的哪边？",
    "emotion": "借景抒情，表达了诗人对世外桃源的向往和对理想境界的追求",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_123",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "觅",
      "教",
      "夫",
      "悔",
      "婿",
      "侯",
      "封"
    ],
    "meaning": "闺中少妇未曾有过相思离别之愁，在明媚的春日，她精心妆饰，登上高楼。忽然看到路边的杨柳春色，惆怅之情涌上心头。她后悔当初不该让丈夫从军边塞，建功封侯。",
    "emotion": "刻画了少妇从欢快到悔恨的心理变化，表达了对战争的厌弃和对团圆的渴望",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_124",
    "title": "采莲曲",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "有",
      "歌",
      "觉",
      "来",
      "闻",
      "始",
      "人"
    ],
    "meaning": "采莲少女的绿罗裙融入到田田荷叶中，仿佛一色，少女的脸庞掩映在盛开的荷花间，相互映照。混入莲池中不见了踪影，听到歌声四起才觉察到有人前来。",
    "emotion": "描绘了江南采莲的生动画面，赞美了采莲女的美丽与活泼",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_125",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "还",
      "兰",
      "不",
      "楼",
      "破",
      "终",
      "不"
    ],
    "meaning": "青海湖上乌云密布，连绵雪山一片黯淡。边塞古城，玉门雄关，远隔千里，遥遥相望。守边将士，身经百战，铠甲磨穿，壮志不灭，不打败进犯之敌，誓不返回家乡。",
    "emotion": "表现了将士们誓死保卫边疆的英雄气概和爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_126",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "月是故乡明",
    "scrambledWords": [
      "是",
      "明",
      "月",
      "故",
      "乡"
    ],
    "meaning": "戍楼上的更鼓声隔断了行人，边塞的秋天里，一只孤雁在鸣叫。从今夜就进入了白露节气，月亮还是故乡的最明亮。有兄弟却都分散了，没有家无法探问生死。寄往洛阳城的家书常常不能送到，何况战乱频繁还没有停止。",
    "emotion": "抒发了诗人对亲人的思念和对战争的忧虑",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_127",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "达",
      "憎",
      "章",
      "文",
      "命"
    ],
    "meaning": "凉风飕飕从天边刮起，不知你心境如何。鸿雁啊，你何时才能飞到？江湖之上，秋水多风波。文才出众者总是命途多舛，山精水怪喜食人之过失。你应该与屈原共同诉说冤屈，投诗赠向汨罗江。",
    "emotion": "表达了诗人对李白深切的牵挂、同情和敬佩",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_128",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "天地一沙鸥",
    "scrambledWords": [
      "沙",
      "地",
      "天",
      "鸥",
      "一"
    ],
    "meaning": "微风吹拂着江岸的细草，那立着高高桅杆的小船在夜里孤零地停泊着。星星垂在天边，平野显得宽阔；月光随波涌动，大江滚滚东流。我难道是因为文章而著名吗？年老病多也应该休官了。自己到处漂泊像什么呢？就像天地间的一只孤零零的沙鸥。",
    "emotion": "抒发了诗人晚年漂泊无依、孤独寂寞的悲愤之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_129",
    "title": "登楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "花近高楼伤客心，万方多难此登临。锦江春色来天地，玉垒浮云变古今。北极朝廷终不改，西山寇盗莫相侵。可怜后主还祠庙，日暮聊为梁甫吟。",
    "puzzleSentence": "玉垒浮云变古今",
    "scrambledWords": [
      "浮",
      "今",
      "古",
      "云",
      "垒",
      "玉",
      "变"
    ],
    "meaning": "登上高楼，繁花触目，却叫人黯然伤神，在这万方多难的时候，我独自登临。锦江的春色从天地边际迎面扑来，玉垒山的浮云变幻莫测从古到今。大唐的朝廷真像北极星不可动摇，吐蕃夷狄莫再前来骚扰徒劳入侵。可叹刘后主那么昏庸还立祠庙，日暮时分我要学孔明聊作梁甫吟。",
    "emotion": "抒发了诗人对国家灾难的深重忧思和自己报国无门的无限感伤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_130",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "清",
      "近",
      "人",
      "月",
      "江"
    ],
    "meaning": "把小船停靠在烟雾迷蒙的小洲，日暮时分新愁又涌上客子心头。旷野无边无际远天比树还低沉，江水清清明月来和人相亲相近。",
    "emotion": "抒发了诗人羁旅漂泊的孤独与愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_131",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "把",
      "桑",
      "酒",
      "麻",
      "话"
    ],
    "meaning": "老朋友预备丰盛的饭菜，邀请我到他好客的农家。翠绿的树林围绕着村落，苍青的山峦在城外横卧。推开窗户面对谷场菜园，手举酒杯闲谈庄稼情况。等到九九重阳节到来时，再请君来这里观赏菊花。",
    "emotion": "描绘了田园风光的美好和农家生活的淳朴，表达了诗人对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_132",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "功",
      "请",
      "欲",
      "长",
      "还",
      "缨",
      "论"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_133",
    "title": "终南山",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "太乙近天都，连山接海隅。白云回望合，青霭入看无。分野中峰变，阴晴众壑殊。欲投人处宿，隔水问樵夫。",
    "puzzleSentence": "阴晴众壑殊",
    "scrambledWords": [
      "众",
      "晴",
      "殊",
      "壑",
      "阴"
    ],
    "meaning": "巍巍的终南山临近天际，山峦连绵不断，一直延伸到海边。回望山下，白云聚拢，青色的烟雾，走进一看却又消失不见。终南山的主峰划分了不同的星空区域，各个山谷的天气阴晴也各不相同。我想找个人家投宿，隔着溪水向樵夫询问。",
    "emotion": "描绘了终南山的雄伟壮丽，表达了诗人对自然美景的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_134",
    "title": "新晴野望",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新晴原野旷，极目无氛垢。郭门临渡头，村树连溪口。白水明田外，碧峰出山后。农月无闲人，倾家事南亩。",
    "puzzleSentence": "白水明田外",
    "scrambledWords": [
      "明",
      "白",
      "水",
      "田",
      "外"
    ],
    "meaning": "雨后初晴，原野显得格外空旷开阔，放眼望去，空气里没有一点尘埃。城门外的河边有一个渡口，村子里的树木一直延伸到溪水的入口。银白色的河水在田野外闪闪发光，青翠的山峰从山后耸立出来。农忙时节没有空闲的人，全家都在田间劳作。",
    "emotion": "描绘了雨后初晴的田园风光，表达了诗人对田园生活的热爱和对农民辛勤劳作的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_135",
    "title": "秋夜寄邱二十二员外",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "怀君属秋夜，散步咏凉天。空山松子落，幽人应未眠。",
    "puzzleSentence": "幽人应未眠",
    "scrambledWords": [
      "未",
      "应",
      "人",
      "幽",
      "眠"
    ],
    "meaning": "在这秋夜我心中怀念着你，一边散步一边咏叹这初凉的天气。寂静的山中传来松子落地的声音，我想你应该也还没有入睡，在思念友人吧。",
    "emotion": "表达了诗人对友人的深切思念，意境清幽，情韵悠长",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_136",
    "title": "简卢陟",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "可怜白雪曲，未遇知音人。恓惶戎旅下，蹉跎淮海滨。涧树含朝雨，山鸟哢馀春。我有一瓢酒，可以慰风尘。",
    "puzzleSentence": "可以慰风尘",
    "scrambledWords": [
      "可",
      "风",
      "慰",
      "尘",
      "以"
    ],
    "meaning": "可惜这高雅的《白雪》古曲，没有遇到欣赏它的知音。我因为军事而忙碌不安，失意潦倒在淮海边。山涧的树木还带着清晨的雨水，山中的鸟儿在暮春时节鸣叫。我有一瓢酒，可以用来慰藉这奔波的旅途和疲惫的心灵。",
    "emotion": "抒发了诗人怀才不遇的愤懑和对友人的慰藉之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_137",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "月",
      "里",
      "对",
      "归",
      "万",
      "明",
      "心"
    ],
    "meaning": "云开雾散，可以远远望见汉阳城，孤舟漂荡，还要一日行程。商人白天睡觉，知道江上风平浪静，船夫夜晚说话，感觉潮水已涨。在三湘秋色中，我愁白了双鬓，对着明月，我归心似箭。家乡的产业已随战乱丧失殆尽，哪堪再听江上这征战的鼓声。",
    "emotion": "抒发了诗人的思乡之情和对战争的厌恶",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_138",
    "title": "春思",
    "author": "皇甫冉",
    "dynasty": "唐",
    "fullText": "莺啼燕语报新年，马邑龙堆路几千。家住层城临汉苑，心随明月到胡天。机中锦字论长恨，楼上花枝笑独眠。为问元戎窦车骑，何时返旆勒燕然。",
    "puzzleSentence": "心随明月到胡天",
    "scrambledWords": [
      "随",
      "心",
      "月",
      "胡",
      "天",
      "到",
      "明"
    ],
    "meaning": "莺歌燕语预报了新年的到来，可你远在马邑龙堆，路途遥远。我家住在京城，临近汉宫，我的心却追随着明月，飞到了边塞。织机上的锦字诉说着无尽的长恨，楼上的花枝仿佛在嘲笑我独自睡眠。请问大将军窦宪，何时才能班师回朝，刻石记功于燕然山？",
    "emotion": "表达了闺中少妇对远在边疆的丈夫的深切思念和对和平的渴望",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_139",
    "title": "春雪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新年都未有芳华，二月初惊见草芽。白雪却嫌春色晚，故穿庭树作飞花。",
    "puzzleSentence": "故穿庭树作飞花",
    "scrambledWords": [
      "故",
      "飞",
      "穿",
      "庭",
      "树",
      "花",
      "作"
    ],
    "meaning": "新年都已来到，但还看不到芬芳的鲜花，到二月，才惊喜地发现有小草冒出了新芽。白雪也嫌春色来得太晚了，所以有意化作花儿在庭院树间穿飞。",
    "emotion": "表达了诗人对春天到来的期盼和喜悦之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_140",
    "title": "问刘十九",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "绿蚁新醅酒，红泥小火炉。晚来天欲雪，能饮一杯无？",
    "puzzleSentence": "能饮一杯无",
    "scrambledWords": [
      "无",
      "饮",
      "一",
      "杯",
      "能"
    ],
    "meaning": "新酿的米酒，色绿香浓；红泥烧的小火炉，温润可人。天色阴沉，看样子晚上即将要下雪，能否留下与我共饮一杯？",
    "emotion": "描绘了一个温馨的生活场景，表达了诗人对友人的真挚情谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_141",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "何",
      "儿",
      "钩",
      "带",
      "不",
      "吴",
      "男"
    ],
    "meaning": "男子汉大丈夫为什么不腰带吴钩，去收复那被藩镇割据的关塞河山五十州呢？请你暂且登上那凌烟阁去看一看，又有哪一个书生曾被封为食邑万户的列侯？",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_142",
    "title": "贾生",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "宣室求贤访逐臣，贾生才调更无伦。可怜夜半虚前席，不问苍生问鬼神。",
    "puzzleSentence": "不问苍生问鬼神",
    "scrambledWords": [
      "神",
      "不",
      "鬼",
      "问",
      "苍",
      "问",
      "生"
    ],
    "meaning": "汉文帝在宣室中寻求贤才，询问被贬的臣子，贾谊的才华更是无人能比。可惜文帝半夜移膝靠近贾谊听讲，不问百姓苍生之事，只问鬼神迷信之事。",
    "emotion": "借古讽今，表达了诗人对统治者不重视人才、不关心民生的批判",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_143",
    "title": "无题·飒飒东风细雨来",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "飒飒东风细雨来，芙蓉塘外有轻雷。金蟾啮锁烧香入，玉虎牵丝汲井回。贾氏窥帘韩掾少，宓妃留枕魏王才。春心莫共花争发，一寸相思一寸灰。",
    "puzzleSentence": "一寸相思一寸灰",
    "scrambledWords": [
      "寸",
      "寸",
      "相",
      "一",
      "思",
      "灰",
      "一"
    ],
    "meaning": "东风飒飒，阵阵细雨随风飘散，荷花塘外传来了声声轻雷。金蟾状的香炉锁钮虽紧，香气仍能从中透出，玉虎形的辘轳可以牵引井绳，把井水汲取回来。贾氏窥帘，是因为韩寿年少英俊，宓妃留枕，是因为曹植才高八斗。向往美好爱情的心啊，不要同春花争荣竞发，一寸寸相思，都化作了寸寸灰烬。",
    "emotion": "抒发了诗人对爱情的执着追求和无望的悲哀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_144",
    "title": "赠别·其一",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "娉娉袅袅十三余，豆蔻梢头二月初。春风十里扬州路，卷上珠帘总不如。",
    "puzzleSentence": "卷上珠帘总不如",
    "scrambledWords": [
      "上",
      "不",
      "卷",
      "帘",
      "总",
      "珠",
      "如"
    ],
    "meaning": "姿态美好举止轻盈正是十三年华，活像二月初含苞待放的一朵豆蔻花。看遍扬州城十里长街的青春佳丽，卷起珠帘卖俏粉黛，没有一个比得上她。",
    "emotion": "赞美了少女的美丽动人，表达了诗人的爱慕之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_145",
    "title": "咸阳城东楼",
    "author": "许浑",
    "dynasty": "唐",
    "fullText": "一上高城万里愁，蒹葭杨柳似汀洲。溪云初起日沉阁，山雨欲来风满楼。鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。行人莫问当年事，故国东来渭水流。",
    "puzzleSentence": "山雨欲来风满楼",
    "scrambledWords": [
      "楼",
      "欲",
      "风",
      "雨",
      "满",
      "来",
      "山"
    ],
    "meaning": "登上百尺高楼，引我万里乡愁。芦苇杨柳丛生，好似家乡沙洲。乌云刚刚浮起在溪水边上，夕阳已经沉落楼阁后面。山雨即将来临，满楼风声飒飒。秦汉宫苑，一片荒凉。鸟儿落入乱草之中，秋蝉鸣叫枯黄叶间。来往的过客不要问从前的事，只有渭水一如既往地向东流。",
    "emotion": "抒发了诗人对历史变迁、国家衰败的无限感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_146",
    "title": "商山早行",
    "author": "温庭筠",
    "dynasty": "唐",
    "fullText": "晨起动征铎，客行悲故乡。鸡声茅店月，人迹板桥霜。槲叶落山路，枳花明驿墙。因思杜陵梦，凫雁满回塘。",
    "puzzleSentence": "鸡声茅店月",
    "scrambledWords": [
      "月",
      "店",
      "声",
      "鸡",
      "茅"
    ],
    "meaning": "黎明起床，车马的铃铎已震动；一路远行，游子悲思故乡。鸡声嘹亮，茅草店沐浴着晓月的余晖；板桥弥漫清霜，留下一行行先行客人的足迹。枯败的槲叶，落满了荒山的野路；淡白的枳花，鲜艳地开放在驿站的泥墙边。因而想起昨夜梦见杜陵的美好情景，一群群鸭和鹅，正嬉戏在岸边弯曲的湖塘里。",
    "emotion": "抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_147",
    "title": "贫女",
    "author": "秦韬玉",
    "dynasty": "唐",
    "fullText": "蓬门未识绮罗香，拟托良媒益自伤。谁爱风流高格调，共怜时世俭梳妆。敢将十指夸针巧，不把双眉斗画长。苦恨年年压金线，为他人作嫁衣裳。",
    "puzzleSentence": "为他人作嫁衣裳",
    "scrambledWords": [
      "作",
      "裳",
      "嫁",
      "为",
      "他",
      "人",
      "衣"
    ],
    "meaning": "贫家的女儿不识绮罗的芳香，想托个良媒说亲更感到悲伤。谁能爱我高尚的品格和情调，却都喜欢时下正流行的俭妆。敢夸十指灵巧针线做得精美，决不天天描眉与别人斗长。深恨年年手里拿着金线刺绣，都是替富人家小姐做嫁衣裳。",
    "emotion": "抒发了贫女的身世之悲，也表达了诗人怀才不遇的愤慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_148",
    "title": "渔翁",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "渔翁夜傍西岩宿，晓汲清湘燃楚竹。烟销日出不见人，欸乃一声山水绿。回看天际下中流，岩上无心云相逐。",
    "puzzleSentence": "欸乃一声山水绿",
    "scrambledWords": [
      "乃",
      "山",
      "水",
      "一",
      "声",
      "欸",
      "绿"
    ],
    "meaning": "渔翁晚上靠着西山歇宿，早上汲取清澈的湘江水，以楚竹为柴做饭。太阳出来云雾散尽不见人影，摇橹的声音从碧绿的山水中传出。回头望去渔舟已在天边向下漂流，山上的白云正在随意飘浮，相互追逐。",
    "emotion": "表达了诗人寄情山水、向往自由的心境，也暗含了孤寂的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_149",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "比",
      "若",
      "涯",
      "邻",
      "天"
    ],
    "meaning": "三秦之地护卫着长安城，透过风烟遥望蜀州的五津。与你离别时心情相同，我们都是远离家乡做官的人。只要四海之内有知心朋友，即使远在天边也像近在眼前。不要在分别的路口，像小儿女一样哭湿衣巾。",
    "emotion": "表达了豁达的送别之情，展现了超越距离的深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_150",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜",
    "scrambledWords": [
      "日",
      "海",
      "残",
      "夜",
      "生"
    ],
    "meaning": "旅途在青山之外，我乘船在碧绿的江水前行。潮水涨满，两岸之间水面宽阔，顺风行船，船帆高悬。夜幕还未褪尽，旭日已从海上冉冉升起；旧年尚未逝去，江上已呈露春意。我的家书应该送到哪里呢？希望北归的大雁捎到洛阳去。",
    "emotion": "抒发了旅途中的思乡之情，蕴含着对时光流逝、新旧交替的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_151",
    "title": "使至塞上",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "单车欲问边，属国过居延。征蓬出汉塞，归雁入胡天。大漠孤烟直，长河落日圆。萧关逢候骑，都护在燕然。",
    "puzzleSentence": "大漠孤烟直",
    "scrambledWords": [
      "大",
      "漠",
      "孤",
      "直",
      "烟"
    ],
    "meaning": "轻车简从将要去慰问边关，路经的属国已过居延。像随风而去的蓬草一样出临边塞，像振翅北飞的归雁一样进入胡天。浩瀚沙漠中孤烟直上，无尽黄河上落日浑圆。到萧关遇到侦候骑士，告诉我都护已在燕然。",
    "emotion": "描绘了边塞的雄浑壮阔，表达了诗人漂泊天涯的悲壮情怀和对边关将士的赞美 闻王昌龄左迁龙标遥有此寄",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_152",
    "title": "登飞来峰",
    "author": "王安石",
    "dynasty": "宋",
    "fullText": "飞来山上千寻塔，闻说鸡鸣见日升。不畏浮云遮望眼，自缘身在最高层。",
    "puzzleSentence": "不畏浮云遮望眼",
    "scrambledWords": [
      "遮",
      "不",
      "畏",
      "眼",
      "云",
      "望",
      "浮"
    ],
    "meaning": "飞来峰顶有座高耸入云的塔，听说鸡鸣时分可以看见旭日升起。不怕层层浮云遮住我那远眺的视野，只因为我站在飞来峰顶，登高望远心胸宽广。",
    "emotion": "表现了诗人高瞻远瞩、不畏艰难、立志革新的政治抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_153",
    "title": "游山西村",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "莫笑农家腊酒浑，丰年留客足鸡豚。山重水复疑无路，柳暗花明又一村。箫鼓追随春社近，衣冠简朴古风存。从今若许闲乘月，拄杖无时夜叩门。",
    "puzzleSentence": "柳暗花明又一村",
    "scrambledWords": [
      "明",
      "柳",
      "又",
      "村",
      "暗",
      "花",
      "一"
    ],
    "meaning": "不要笑农家腊月里酿的酒浑浊，丰收的年景里待客菜肴非常丰盛。山峦重叠水流曲折，正担心无路可走，柳绿花艳忽然眼前又出现一个山村。吹着箫打起鼓春社的日子已经接近，村民们衣冠简朴，古代风气仍然保存。今后如果还能乘大好月色出外闲游，我一定拄着拐杖随时来敲你的家门。",
    "emotion": "赞美了农村的自然风光和淳朴民风，表达了对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_154",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "材",
      "一",
      "人",
      "格",
      "降",
      "不",
      "拘"
    ],
    "meaning": "只有依靠风雷激荡般的巨大力量才能使中国大地焕发勃勃生机，然而社会政局毫无生气终究是一种悲哀。我奉劝上天要重新振作精神，不要拘泥一定规格以降下更多的人才。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_155",
    "title": "送友人",
    "author": "薛涛",
    "dynasty": "唐",
    "fullText": "水国蒹葭夜有霜，月寒山色共苍苍。谁言千里自今夕，离梦杳如关塞长。",
    "puzzleSentence": "离梦杳如关塞长",
    "scrambledWords": [
      "杳",
      "离",
      "关",
      "塞",
      "梦",
      "长",
      "如"
    ],
    "meaning": "水乡之夜的芦苇上凝结着白霜，月色寒冷，山色苍茫。谁说从此相隔千里？离别后的梦魂，就像关塞一样遥远漫长。",
    "emotion": "抒发了与友人离别后的无限思念与惆怅之情",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_156",
    "title": "山中",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "长江悲已滞，万里念将归。况属高风晚，山山黄叶飞。",
    "puzzleSentence": "山山黄叶飞",
    "scrambledWords": [
      "黄",
      "山",
      "飞",
      "叶",
      "山"
    ],
    "meaning": "长江滚滚，我已因思乡而滞留，万里之外，我时刻盼望回归。更何况是在秋风萧瑟的傍晚，满山遍野都是枯黄的落叶。",
    "emotion": "借秋景抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_157",
    "title": "终南别业",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "中岁颇好道，晚家南山陲。兴来每独往，胜事空自知。行到水穷处，坐看云起时。偶然值林叟，谈笑无还期。",
    "puzzleSentence": "行到水穷处",
    "scrambledWords": [
      "水",
      "到",
      "穷",
      "行",
      "处"
    ],
    "meaning": "中年以后我就很喜欢佛道，晚年隐居在终南山边。兴致来了就独自漫游，其中的快乐只有自己知道。随意而行，不知不觉走到流水的尽头，索性坐下来，看那悠闲无心的云兴起漂游。偶然遇见山林中的一位老者，就与他谈笑风生，忘了回家的时间。",
    "emotion": "表达了诗人隐居山林、超然物外的闲适与豁达心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_158",
    "title": "逢入京使",
    "author": "岑参",
    "dynasty": "唐",
    "fullText": "故园东望路漫漫，双袖龙钟泪不干。马上相逢无纸笔，凭君传语报平安。",
    "puzzleSentence": "凭君传语报平安",
    "scrambledWords": [
      "传",
      "君",
      "语",
      "安",
      "平",
      "凭",
      "报"
    ],
    "meaning": "向东遥望家乡，路途遥远，泪水沾湿了双袖，怎么也擦不干。在马上与你相遇，没有纸笔，就请你转告我的家人，说我一切平安。",
    "emotion": "抒发了诗人远涉边塞的思乡怀亲之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_159",
    "title": "月夜",
    "author": "刘方平",
    "dynasty": "唐",
    "fullText": "更深月色半人家，北斗阑干南斗斜。今夜偏知春气暖，虫声新透绿窗纱。",
    "puzzleSentence": "虫声新透绿窗纱",
    "scrambledWords": [
      "虫",
      "透",
      "纱",
      "声",
      "新",
      "窗",
      "绿"
    ],
    "meaning": "夜深了，月光只照亮了人家房屋的一半，另一半隐藏在黑暗里。北斗星倾斜了，南斗星也倾斜了。今夜才知春天的来临，因为你听那被树叶映绿的窗纱外，唧唧的虫鸣，头一遭儿传到了屋子里来了。",
    "emotion": "描绘了春夜的静谧与生机，表达了对春天到来的喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "spring"
    ]
  },
  {
    "id": "NEW_160",
    "title": "春怨",
    "author": "金昌绪",
    "dynasty": "唐",
    "fullText": "打起黄莺儿，莫教枝上啼。啼时惊妾梦，不得到辽西。",
    "puzzleSentence": "啼时惊妾梦",
    "scrambledWords": [
      "时",
      "妾",
      "啼",
      "惊",
      "梦"
    ],
    "meaning": "赶走树上的黄莺，不让它在枝头鸣叫。它的叫声会惊醒我的好梦，让我不能在梦中到辽西与亲人相见。",
    "emotion": "通过一个生活细节，表达了女子对远方征人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_161",
    "title": "官仓鼠",
    "author": "曹邺",
    "dynasty": "唐",
    "fullText": "官仓老鼠大如斗，见人开仓亦不走。健儿无粮百姓饥，谁遣朝朝入君口。",
    "puzzleSentence": "谁遣朝朝入君口",
    "scrambledWords": [
      "朝",
      "君",
      "口",
      "入",
      "朝",
      "谁",
      "遣"
    ],
    "meaning": "官府粮仓里的老鼠，个头大得像斗一样，看见人来开仓也不逃走。守卫边疆的士兵没有粮食，老百姓也在挨饿，是谁天天把粮食送到你嘴里的呢？",
    "emotion": "讽刺了贪官污吏的贪婪与无耻，表达了对百姓疾苦的同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_162",
    "title": "客至",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "舍南舍北皆春水，但见群鸥日日来。花径不曾缘客扫，蓬门今始为君开。盘飧市远无兼味，樽酒家贫只旧醅。肯与邻翁相对饮，隔篱呼取尽余杯。",
    "puzzleSentence": "蓬门今始为君开",
    "scrambledWords": [
      "开",
      "为",
      "蓬",
      "始",
      "门",
      "今",
      "君"
    ],
    "meaning": "草堂的南北涨满了春水，只见鸥群日日结队飞来。老夫不曾为客扫过花径，今天才为您扫，这柴门不曾为客开过，今天为您打开。离市太远盘中没好菜肴，家底太薄只有陈酒招待。若肯邀请隔壁的老翁一同对饮，隔着篱笆唤来喝尽余杯！",
    "emotion": "描绘了待客的场景，表达了诗人质朴真诚的待客之情和闲适的生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_163",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草树知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "飞",
      "天",
      "漫",
      "作",
      "雪",
      "解",
      "惟"
    ],
    "meaning": "花草树木知道春天即将归去，都想留住春天的脚步，纷纷争奇斗艳。就连那没有美丽颜色的杨花和榆钱也不甘寂寞，随风起舞，化作漫天飞雪。",
    "emotion": "描绘了晚春的繁丽景色，表达了诗人珍惜光阴、不失时机的人生态度",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_164",
    "title": "秋词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "自古逢秋悲寂寥，我言秋日胜春朝。晴空一鹤排云上，便引诗情到碧霄。",
    "puzzleSentence": "我言秋日胜春朝",
    "scrambledWords": [
      "言",
      "胜",
      "春",
      "秋",
      "朝",
      "我",
      "日"
    ],
    "meaning": "自古以来，骚人墨客都悲叹秋天萧条、凄凉、空旷。我却说秋天远远胜过春天。秋日晴空万里，一只仙鹤排开云层扶摇直上，便引发我的诗情飞上云霄。",
    "emotion": "一反悲秋的传统，表达了诗人豁达乐观、积极向上的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_165",
    "title": "竹枝词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "杨柳青青江水平，闻郎江上唱歌声。东边日出西边雨，道是无晴却有晴。",
    "puzzleSentence": "道是无晴却有晴",
    "scrambledWords": [
      "是",
      "晴",
      "晴",
      "却",
      "有",
      "无",
      "道"
    ],
    "meaning": "江边的杨柳青青，江水碧绿平静，忽然听到江面上情郎唱歌的声音。东边出着太阳，西边还下着雨，说是没有晴天吧，却还有晴的地方。",
    "emotion": "以谐音双关的手法，生动描绘了初恋少女微妙的情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "rain"
    ]
  },
  {
    "id": "NEW_166",
    "title": "题都城南庄",
    "author": "崔护",
    "dynasty": "唐",
    "fullText": "去年今日此门中，人面桃花相映红。人面不知何处去，桃花依旧笑春风。",
    "puzzleSentence": "人面不知何处去",
    "scrambledWords": [
      "不",
      "人",
      "何",
      "去",
      "面",
      "处",
      "知"
    ],
    "meaning": "去年的今天，就在这扇门里，姑娘的脸庞与盛开的桃花相互映衬，格外红润。今天再来这里，姑娘不知去向何处，只有桃花依旧，含笑怒放春风之中。",
    "emotion": "表达了诗人对美好往事的追忆和物是人非的怅惘",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_167",
    "title": "金谷园",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "繁华事散逐香尘，流水无情草自春。日暮东风怨啼鸟，落花犹似坠楼人。",
    "puzzleSentence": "落花犹似坠楼人",
    "scrambledWords": [
      "落",
      "花",
      "似",
      "楼",
      "人",
      "坠",
      "犹"
    ],
    "meaning": "繁华往事，已随沉香烟尘消散无存；流水无情，芳草却依旧年年逢春。黄昏时分，东风中传来鸟儿哀怨的啼叫，那飘落的花瓣，就像当年坠楼而死的绿珠。",
    "emotion": "凭吊古迹，抒发了对历史变迁、红颜薄命的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_168",
    "title": "寄人",
    "author": "张泌",
    "dynasty": "唐",
    "fullText": "别梦依依到谢家，小廊回合曲阑斜。多情只有春庭月，犹为离人照落花。",
    "puzzleSentence": "犹为离人照落花",
    "scrambledWords": [
      "照",
      "离",
      "落",
      "为",
      "犹",
      "人",
      "花"
    ],
    "meaning": "别后思念深深，经常梦到你家。院中风景依旧，小廊曲阑仍在。只有天上春月最是多情，还为离人照着庭院落花。",
    "emotion": "表达了诗人对昔日恋人的深切思念和无法相见的惆怅",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_169",
    "title": "杂诗",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "君自故乡来，应知故乡事。来日绮窗前，寒梅著花未？",
    "puzzleSentence": "寒梅著花未",
    "scrambledWords": [
      "花",
      "寒",
      "未",
      "梅",
      "著"
    ],
    "meaning": "您是刚从我们家乡来的，一定了解家乡的人情世态。请问您来的时候，我家雕画花纹的窗户前，那一株腊梅花开了没有？",
    "emotion": "以家常问话的形式，表达了诗人对故乡和亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower"
    ]
  },
  {
    "id": "NEW_170",
    "title": "山中留客",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "山光物态弄春晖，莫为轻阴便拟归。纵使晴明无雨色，入云深处亦沾衣。",
    "puzzleSentence": "入云深处亦沾衣",
    "scrambledWords": [
      "入",
      "亦",
      "处",
      "衣",
      "深",
      "云",
      "沾"
    ],
    "meaning": "山中的景色沐浴着春天的阳光，不要因为只是微微的阴天就打算回家。即使天气晴朗并无下雨的可能，走到云雾深处，露水也会打湿你的衣服。",
    "emotion": "表达了诗人对自然美景的热爱，以及希望友人留下共赏美景的真挚情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_171",
    "title": "桃花溪",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "隐隐飞桥隔野烟，石矶西畔问渔船。桃花尽日随流水，洞在清溪何处边。",
    "puzzleSentence": "洞在清溪何处边",
    "scrambledWords": [
      "溪",
      "处",
      "何",
      "在",
      "边",
      "清",
      "洞"
    ],
    "meaning": "一座高桥隔着云烟出现，在岩石的西畔询问渔船。桃花整天随着流水流淌，桃源洞口在清溪的哪边？",
    "emotion": "借景抒情，表达了诗人对世外桃源的向往和对理想境界的追求",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_172",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "婿",
      "觅",
      "侯",
      "封",
      "夫",
      "教",
      "悔"
    ],
    "meaning": "闺中少妇未曾有过相思离别之愁，在明媚的春日，她精心妆饰，登上高楼。忽然看到路边的杨柳春色，惆怅之情涌上心头。她后悔当初不该让丈夫从军边塞，建功封侯。",
    "emotion": "刻画了少妇从欢快到悔恨的心理变化，表达了对战争的厌弃和对团圆的渴望",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_173",
    "title": "采莲曲",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "觉",
      "人",
      "来",
      "始",
      "有",
      "歌",
      "闻"
    ],
    "meaning": "采莲少女的绿罗裙融入到田田荷叶中，仿佛一色，少女的脸庞掩映在盛开的荷花间，相互映照。混入莲池中不见了踪影，听到歌声四起才觉察到有人前来。",
    "emotion": "描绘了江南采莲的生动画面，赞美了采莲女的美丽与活泼",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_174",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "还",
      "楼",
      "兰",
      "终",
      "不",
      "不",
      "破"
    ],
    "meaning": "青海湖上乌云密布，连绵雪山一片黯淡。边塞古城，玉门雄关，远隔千里，遥遥相望。守边将士，身经百战，铠甲磨穿，壮志不灭，不打败进犯之敌，誓不返回家乡。",
    "emotion": "表现了将士们誓死保卫边疆的英雄气概和爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_175",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "月是故乡明",
    "scrambledWords": [
      "是",
      "明",
      "月",
      "故",
      "乡"
    ],
    "meaning": "戍楼上的更鼓声隔断了行人，边塞的秋天里，一只孤雁在鸣叫。从今夜就进入了白露节气，月亮还是故乡的最明亮。有兄弟却都分散了，没有家无法探问生死。寄往洛阳城的家书常常不能送到，何况战乱频繁还没有停止。",
    "emotion": "抒发了诗人对亲人的思念和对战争的忧虑",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_176",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "命",
      "章",
      "憎",
      "文",
      "达"
    ],
    "meaning": "凉风飕飕从天边刮起，不知你心境如何。鸿雁啊，你何时才能飞到？江湖之上，秋水多风波。文才出众者总是命途多舛，山精水怪喜食人之过失。你应该与屈原共同诉说冤屈，投诗赠向汨罗江。",
    "emotion": "表达了诗人对李白深切的牵挂、同情和敬佩",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_177",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "天地一沙鸥",
    "scrambledWords": [
      "天",
      "一",
      "沙",
      "地",
      "鸥"
    ],
    "meaning": "微风吹拂着江岸的细草，那立着高高桅杆的小船在夜里孤零地停泊着。星星垂在天边，平野显得宽阔；月光随波涌动，大江滚滚东流。我难道是因为文章而著名吗？年老病多也应该休官了。自己到处漂泊像什么呢？就像天地间的一只孤零零的沙鸥。",
    "emotion": "抒发了诗人晚年漂泊无依、孤独寂寞的悲愤之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_178",
    "title": "登楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "花近高楼伤客心，万方多难此登临。锦江春色来天地，玉垒浮云变古今。北极朝廷终不改，西山寇盗莫相侵。可怜后主还祠庙，日暮聊为梁甫吟。",
    "puzzleSentence": "玉垒浮云变古今",
    "scrambledWords": [
      "古",
      "变",
      "玉",
      "浮",
      "今",
      "云",
      "垒"
    ],
    "meaning": "登上高楼，繁花触目，却叫人黯然伤神，在这万方多难的时候，我独自登临。锦江的春色从天地边际迎面扑来，玉垒山的浮云变幻莫测从古到今。大唐的朝廷真像北极星不可动摇，吐蕃夷狄莫再前来骚扰徒劳入侵。可叹刘后主那么昏庸还立祠庙，日暮时分我要学孔明聊作梁甫吟。",
    "emotion": "抒发了诗人对国家灾难的深重忧思和自己报国无门的无限感伤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_179",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "江",
      "清",
      "人",
      "月",
      "近"
    ],
    "meaning": "把小船停靠在烟雾迷蒙的小洲，日暮时分新愁又涌上客子心头。旷野无边无际远天比树还低沉，江水清清明月来和人相亲相近。",
    "emotion": "抒发了诗人羁旅漂泊的孤独与愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_180",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "桑",
      "把",
      "酒",
      "麻",
      "话"
    ],
    "meaning": "老朋友预备丰盛的饭菜，邀请我到他好客的农家。翠绿的树林围绕着村落，苍青的山峦在城外横卧。推开窗户面对谷场菜园，手举酒杯闲谈庄稼情况。等到九九重阳节到来时，再请君来这里观赏菊花。",
    "emotion": "描绘了田园风光的美好和农家生活的淳朴，表达了诗人对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_181",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "论",
      "欲",
      "功",
      "请",
      "还",
      "长",
      "缨"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_182",
    "title": "终南山",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "太乙近天都，连山接海隅。白云回望合，青霭入看无。分野中峰变，阴晴众壑殊。欲投人处宿，隔水问樵夫。",
    "puzzleSentence": "阴晴众壑殊",
    "scrambledWords": [
      "晴",
      "众",
      "殊",
      "阴",
      "壑"
    ],
    "meaning": "巍巍的终南山临近天际，山峦连绵不断，一直延伸到海边。回望山下，白云聚拢，青色的烟雾，走进一看却又消失不见。终南山的主峰划分了不同的星空区域，各个山谷的天气阴晴也各不相同。我想找个人家投宿，隔着溪水向樵夫询问。",
    "emotion": "描绘了终南山的雄伟壮丽，表达了诗人对自然美景的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_183",
    "title": "新晴野望",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新晴原野旷，极目无氛垢。郭门临渡头，村树连溪口。白水明田外，碧峰出山后。农月无闲人，倾家事南亩。",
    "puzzleSentence": "白水明田外",
    "scrambledWords": [
      "外",
      "水",
      "田",
      "明",
      "白"
    ],
    "meaning": "雨后初晴，原野显得格外空旷开阔，放眼望去，空气里没有一点尘埃。城门外的河边有一个渡口，村子里的树木一直延伸到溪水的入口。银白色的河水在田野外闪闪发光，青翠的山峰从山后耸立出来。农忙时节没有空闲的人，全家都在田间劳作。",
    "emotion": "描绘了雨后初晴的田园风光，表达了诗人对田园生活的热爱和对农民辛勤劳作的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_184",
    "title": "秋夜寄邱二十二员外",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "怀君属秋夜，散步咏凉天。空山松子落，幽人应未眠。",
    "puzzleSentence": "幽人应未眠",
    "scrambledWords": [
      "眠",
      "幽",
      "应",
      "未",
      "人"
    ],
    "meaning": "在这秋夜我心中怀念着你，一边散步一边咏叹这初凉的天气。寂静的山中传来松子落地的声音，我想你应该也还没有入睡，在思念友人吧。",
    "emotion": "表达了诗人对友人的深切思念，意境清幽，情韵悠长",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_185",
    "title": "简卢陟",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "可怜白雪曲，未遇知音人。恓惶戎旅下，蹉跎淮海滨。涧树含朝雨，山鸟哢馀春。我有一瓢酒，可以慰风尘。",
    "puzzleSentence": "可以慰风尘",
    "scrambledWords": [
      "可",
      "慰",
      "以",
      "尘",
      "风"
    ],
    "meaning": "可惜这高雅的《白雪》古曲，没有遇到欣赏它的知音。我因为军事而忙碌不安，失意潦倒在淮海边。山涧的树木还带着清晨的雨水，山中的鸟儿在暮春时节鸣叫。我有一瓢酒，可以用来慰藉这奔波的旅途和疲惫的心灵。",
    "emotion": "抒发了诗人怀才不遇的愤懑和对友人的慰藉之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_186",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "里",
      "心",
      "归",
      "月",
      "明",
      "对",
      "万"
    ],
    "meaning": "云开雾散，可以远远望见汉阳城，孤舟漂荡，还要一日行程。商人白天睡觉，知道江上风平浪静，船夫夜晚说话，感觉潮水已涨。在三湘秋色中，我愁白了双鬓，对着明月，我归心似箭。家乡的产业已随战乱丧失殆尽，哪堪再听江上这征战的鼓声。",
    "emotion": "抒发了诗人的思乡之情和对战争的厌恶",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_187",
    "title": "春思",
    "author": "皇甫冉",
    "dynasty": "唐",
    "fullText": "莺啼燕语报新年，马邑龙堆路几千。家住层城临汉苑，心随明月到胡天。机中锦字论长恨，楼上花枝笑独眠。为问元戎窦车骑，何时返旆勒燕然。",
    "puzzleSentence": "心随明月到胡天",
    "scrambledWords": [
      "明",
      "胡",
      "月",
      "到",
      "天",
      "随",
      "心"
    ],
    "meaning": "莺歌燕语预报了新年的到来，可你远在马邑龙堆，路途遥远。我家住在京城，临近汉宫，我的心却追随着明月，飞到了边塞。织机上的锦字诉说着无尽的长恨，楼上的花枝仿佛在嘲笑我独自睡眠。请问大将军窦宪，何时才能班师回朝，刻石记功于燕然山？",
    "emotion": "表达了闺中少妇对远在边疆的丈夫的深切思念和对和平的渴望",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_188",
    "title": "春雪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新年都未有芳华，二月初惊见草芽。白雪却嫌春色晚，故穿庭树作飞花。",
    "puzzleSentence": "故穿庭树作飞花",
    "scrambledWords": [
      "故",
      "穿",
      "花",
      "飞",
      "庭",
      "树",
      "作"
    ],
    "meaning": "新年都已来到，但还看不到芬芳的鲜花，到二月，才惊喜地发现有小草冒出了新芽。白雪也嫌春色来得太晚了，所以有意化作花儿在庭院树间穿飞。",
    "emotion": "表达了诗人对春天到来的期盼和喜悦之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_189",
    "title": "问刘十九",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "绿蚁新醅酒，红泥小火炉。晚来天欲雪，能饮一杯无？",
    "puzzleSentence": "能饮一杯无",
    "scrambledWords": [
      "能",
      "杯",
      "一",
      "饮",
      "无"
    ],
    "meaning": "新酿的米酒，色绿香浓；红泥烧的小火炉，温润可人。天色阴沉，看样子晚上即将要下雪，能否留下与我共饮一杯？",
    "emotion": "描绘了一个温馨的生活场景，表达了诗人对友人的真挚情谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_190",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "男",
      "儿",
      "不",
      "钩",
      "吴",
      "何",
      "带"
    ],
    "meaning": "男子汉大丈夫为什么不腰带吴钩，去收复那被藩镇割据的关塞河山五十州呢？请你暂且登上那凌烟阁去看一看，又有哪一个书生曾被封为食邑万户的列侯？",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_191",
    "title": "贾生",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "宣室求贤访逐臣，贾生才调更无伦。可怜夜半虚前席，不问苍生问鬼神。",
    "puzzleSentence": "不问苍生问鬼神",
    "scrambledWords": [
      "问",
      "神",
      "问",
      "苍",
      "不",
      "生",
      "鬼"
    ],
    "meaning": "汉文帝在宣室中寻求贤才，询问被贬的臣子，贾谊的才华更是无人能比。可惜文帝半夜移膝靠近贾谊听讲，不问百姓苍生之事，只问鬼神迷信之事。",
    "emotion": "借古讽今，表达了诗人对统治者不重视人才、不关心民生的批判",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_192",
    "title": "无题·飒飒东风细雨来",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "飒飒东风细雨来，芙蓉塘外有轻雷。金蟾啮锁烧香入，玉虎牵丝汲井回。贾氏窥帘韩掾少，宓妃留枕魏王才。春心莫共花争发，一寸相思一寸灰。",
    "puzzleSentence": "一寸相思一寸灰",
    "scrambledWords": [
      "相",
      "一",
      "思",
      "一",
      "寸",
      "灰",
      "寸"
    ],
    "meaning": "东风飒飒，阵阵细雨随风飘散，荷花塘外传来了声声轻雷。金蟾状的香炉锁钮虽紧，香气仍能从中透出，玉虎形的辘轳可以牵引井绳，把井水汲取回来。贾氏窥帘，是因为韩寿年少英俊，宓妃留枕，是因为曹植才高八斗。向往美好爱情的心啊，不要同春花争荣竞发，一寸寸相思，都化作了寸寸灰烬。",
    "emotion": "抒发了诗人对爱情的执着追求和无望的悲哀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_193",
    "title": "赠别·其一",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "娉娉袅袅十三余，豆蔻梢头二月初。春风十里扬州路，卷上珠帘总不如。",
    "puzzleSentence": "卷上珠帘总不如",
    "scrambledWords": [
      "不",
      "上",
      "总",
      "如",
      "帘",
      "卷",
      "珠"
    ],
    "meaning": "姿态美好举止轻盈正是十三年华，活像二月初含苞待放的一朵豆蔻花。看遍扬州城十里长街的青春佳丽，卷起珠帘卖俏粉黛，没有一个比得上她。",
    "emotion": "赞美了少女的美丽动人，表达了诗人的爱慕之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_194",
    "title": "咸阳城东楼",
    "author": "许浑",
    "dynasty": "唐",
    "fullText": "一上高城万里愁，蒹葭杨柳似汀洲。溪云初起日沉阁，山雨欲来风满楼。鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。行人莫问当年事，故国东来渭水流。",
    "puzzleSentence": "山雨欲来风满楼",
    "scrambledWords": [
      "来",
      "山",
      "风",
      "楼",
      "雨",
      "满",
      "欲"
    ],
    "meaning": "登上百尺高楼，引我万里乡愁。芦苇杨柳丛生，好似家乡沙洲。乌云刚刚浮起在溪水边上，夕阳已经沉落楼阁后面。山雨即将来临，满楼风声飒飒。秦汉宫苑，一片荒凉。鸟儿落入乱草之中，秋蝉鸣叫枯黄叶间。来往的过客不要问从前的事，只有渭水一如既往地向东流。",
    "emotion": "抒发了诗人对历史变迁、国家衰败的无限感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_195",
    "title": "商山早行",
    "author": "温庭筠",
    "dynasty": "唐",
    "fullText": "晨起动征铎，客行悲故乡。鸡声茅店月，人迹板桥霜。槲叶落山路，枳花明驿墙。因思杜陵梦，凫雁满回塘。",
    "puzzleSentence": "鸡声茅店月",
    "scrambledWords": [
      "茅",
      "月",
      "鸡",
      "店",
      "声"
    ],
    "meaning": "黎明起床，车马的铃铎已震动；一路远行，游子悲思故乡。鸡声嘹亮，茅草店沐浴着晓月的余晖；板桥弥漫清霜，留下一行行先行客人的足迹。枯败的槲叶，落满了荒山的野路；淡白的枳花，鲜艳地开放在驿站的泥墙边。因而想起昨夜梦见杜陵的美好情景，一群群鸭和鹅，正嬉戏在岸边弯曲的湖塘里。",
    "emotion": "抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_196",
    "title": "贫女",
    "author": "秦韬玉",
    "dynasty": "唐",
    "fullText": "蓬门未识绮罗香，拟托良媒益自伤。谁爱风流高格调，共怜时世俭梳妆。敢将十指夸针巧，不把双眉斗画长。苦恨年年压金线，为他人作嫁衣裳。",
    "puzzleSentence": "为他人作嫁衣裳",
    "scrambledWords": [
      "他",
      "裳",
      "作",
      "嫁",
      "人",
      "为",
      "衣"
    ],
    "meaning": "贫家的女儿不识绮罗的芳香，想托个良媒说亲更感到悲伤。谁能爱我高尚的品格和情调，却都喜欢时下正流行的俭妆。敢夸十指灵巧针线做得精美，决不天天描眉与别人斗长。深恨年年手里拿着金线刺绣，都是替富人家小姐做嫁衣裳。",
    "emotion": "抒发了贫女的身世之悲，也表达了诗人怀才不遇的愤慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_197",
    "title": "渔翁",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "渔翁夜傍西岩宿，晓汲清湘燃楚竹。烟销日出不见人，欸乃一声山水绿。回看天际下中流，岩上无心云相逐。",
    "puzzleSentence": "欸乃一声山水绿",
    "scrambledWords": [
      "声",
      "山",
      "绿",
      "乃",
      "一",
      "欸",
      "水"
    ],
    "meaning": "渔翁晚上靠着西山歇宿，早上汲取清澈的湘江水，以楚竹为柴做饭。太阳出来云雾散尽不见人影，摇橹的声音从碧绿的山水中传出。回头望去渔舟已在天边向下漂流，山上的白云正在随意飘浮，相互追逐。",
    "emotion": "表达了诗人寄情山水、向往自由的心境，也暗含了孤寂的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_198",
    "title": "1. 从军行·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "烽火城西百尺楼，黄昏独上海风秋。更吹羌笛关山月，无那金闺万里愁。",
    "puzzleSentence": "无那金闺万里愁",
    "scrambledWords": [
      "无",
      "那",
      "愁",
      "万",
      "里",
      "金",
      "闺"
    ],
    "meaning": "烽火城西的百尺高楼，黄昏时分独自登上，海风带来阵阵秋意。又吹起羌笛《关山月》，无奈万里之外的闺中妻子，也在为我忧愁。",
    "emotion": "抒发戍边将士的思乡之情与报国壮志交织的复杂心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_199",
    "title": "2. 从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "长",
      "高",
      "月",
      "城",
      "照",
      "秋",
      "高"
    ],
    "meaning": "随着琵琶起舞，换上新的乐曲，却总离不开关山别离的旧情。边地的愁绪纷乱，听也听不尽，只有一轮高高的秋月，照耀着万里长城。",
    "emotion": "借边塞秋景，抒发将士久戍不归的愁绪与保家卫国的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_200",
    "title": "3. 从军行·其三",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "关城榆叶早疏黄，日暮云沙古战场。表请回军掩尘骨，莫教兵士哭龙荒。",
    "puzzleSentence": "莫教兵士哭龙荒",
    "scrambledWords": [
      "荒",
      "兵",
      "莫",
      "教",
      "龙",
      "哭",
      "士"
    ],
    "meaning": "关城的榆叶早已稀疏枯黄，黄昏时分，云沙弥漫的古战场。上表请求回军，掩埋将士的遗骨，不要让士兵在荒凉的龙荒之地哭泣。",
    "emotion": "表达了对将士的体恤与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_201",
    "title": "4. 从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "谷",
      "生",
      "吐",
      "擒",
      "已",
      "报",
      "浑"
    ],
    "meaning": "大漠之中，狂风卷沙，天色昏暗，战士们半卷着红旗，冲出军营大门。先头部队昨夜在洮河北岸激战，已经传来生擒敌首吐谷浑的捷报。",
    "emotion": "描绘了边塞战争的胜利场景，洋溢着豪迈的胜利喜悦与报国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_202",
    "title": "5. 塞下曲·其一",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "鹫翎金仆姑，燕尾绣蝥弧。独立扬新令，千营共一呼。",
    "puzzleSentence": "千营共一呼",
    "scrambledWords": [
      "共",
      "呼",
      "营",
      "一",
      "千"
    ],
    "meaning": "用鹫鸟羽毛装饰的金仆姑箭，燕尾形的绣蝥弧大旗。将军独立高岗，发布新的号令，千万个军营的士兵齐声呐喊响应。",
    "emotion": "刻画了将军的威严与军队的士气，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_203",
    "title": "6. 塞下曲·其二",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "林暗草惊风，将军夜引弓。平明寻白羽，没在石棱中。",
    "puzzleSentence": "没在石棱中",
    "scrambledWords": [
      "中",
      "在",
      "棱",
      "没",
      "石"
    ],
    "meaning": "昏暗的树林里，草突然被风吹动，将军以为有虎，连夜拉弓射箭。天亮去寻找那只白羽箭，发现它深深射入了石缝之中。",
    "emotion": "赞美了将军的勇武过人，展现了非凡的英雄气概",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_204",
    "title": "7. 塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "满",
      "弓",
      "刀",
      "雪",
      "大"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜逃跑。将军正要率领轻骑兵追击，大雪纷纷扬扬，落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_205",
    "title": "8. 塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "鼓",
      "山",
      "动",
      "川",
      "雷"
    ],
    "meaning": "野外的营帐里摆开盛大的宴席，羌戎的将士们庆贺凯旋。喝醉了，穿着金甲起舞，雷鸣般的鼓声震动了山川大地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_206",
    "title": "9. 前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "贼",
      "擒",
      "王",
      "擒",
      "先"
    ],
    "meaning": "拉弓要拉最强的，用箭要用最长的。射人先要射马，擒贼先要擒住他们的首领。杀人也要有节制，各个国家都有自己的疆界。如果能够制止侵略，哪里在于多杀人呢。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_207",
    "title": "10. 望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "功",
      "论",
      "缨",
      "请",
      "还",
      "长",
      "欲"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_208",
    "title": "11. 送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "雄",
      "取",
      "刀",
      "看",
      "宝"
    ],
    "meaning": "远行的游子面对飘飞的蓬草，挥动金鞭，骑着青白相间的战马。功名要在万里之外求取，心中的万千感慨都寄托在这一杯酒中。敌人的屏障在燕支山北，我们的京城在太白山以东。不要为离别惆怅，请看我手中宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_209",
    "title": "12. 蓟中作",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "策马自沙漠，长驱登塞垣。边城何萧条，白日黄云昏。一到征战处，每愁胡虏翻。岂无安边书，诸将已承恩。惆怅孙吴事，归来独闭门。",
    "puzzleSentence": "诸将已承恩",
    "scrambledWords": [
      "承",
      "已",
      "恩",
      "诸",
      "将"
    ],
    "meaning": "策马从沙漠而来，长驱直入登上边塞的城墙。边城是何等萧条，白日昏暗，黄云弥漫。一到这征战之地，常常为胡虏的叛乱而忧愁。难道没有安定边疆的策略，只是那些将领已经蒙受皇恩。我为孙吴兵法无用武之地而惆怅，归来后独自闭门不出。",
    "emotion": "抒发了报国无门的愤懑与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_210",
    "title": "13. 营州歌",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "营州少年厌原野，狐裘蒙茸猎城下。虏酒千钟不醉人，胡儿十岁能骑马。",
    "puzzleSentence": "胡儿十岁能骑马",
    "scrambledWords": [
      "岁",
      "骑",
      "马",
      "十",
      "胡",
      "儿",
      "能"
    ],
    "meaning": "营州的少年习惯了原野生活，穿着毛茸茸的狐皮袍子，在城下打猎。他们喝上千杯虏酒也不会醉，胡地的孩子十岁就能骑马。",
    "emotion": "描绘了边塞少年的勇武豪迈，充满异域风情与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_211",
    "title": "14. 送白少府送兵之陇右",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "践更登陇首，远别指临洮。为问关山事，何如州县劳。军容随赤羽，树色引青袍。谁断单于臂，今年太白高。",
    "puzzleSentence": "谁断单于臂",
    "scrambledWords": [
      "臂",
      "断",
      "谁",
      "于",
      "单"
    ],
    "meaning": "轮换服役登上陇首，远别家乡指向临洮。请问关山的战事，比起州县的辛劳如何。军队的容光随着红色的旗帜，树木的颜色引着青色的官袍。谁能斩断单于的臂膀，今年太白星高悬，预示着战事胜利。",
    "emotion": "表达了对将士的祝愿与渴望平定边疆的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_212",
    "title": "15. 军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "莫",
      "场",
      "沙",
      "马",
      "遣",
      "匹",
      "还"
    ],
    "meaning": "昨夜秋风吹进汉家关塞，北方的云彩和边塞的明月布满了西山。再次催促勇猛的将领追击骄横的敌人，不要让战场上的敌人有一匹马回去。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_213",
    "title": "16. 早秋山中作",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "无才不敢累明时，思向东溪守故篱。岂厌尚平婚嫁早，却嫌陶令去官迟。草间蛩响临秋急，山里蝉声薄暮悲。寂寞柴门人不到，空林独与白云期。",
    "puzzleSentence": "空林独与白云期",
    "scrambledWords": [
      "空",
      "白",
      "独",
      "云",
      "期",
      "与",
      "林"
    ],
    "meaning": "没有才能不敢拖累圣明的时代，想向东溪去守护故园的篱笆。不是厌烦尚平婚嫁太早，却是嫌弃陶潜辞官太迟。草间的蟋蟀叫声临近秋天更加急促，山里的蝉声到了傍晚更加悲凉。寂寞的柴门没有人来，空寂的林中我独自与白云相约。",
    "emotion": "虽有归隐之意，亦暗含怀才不遇、壮志难酬的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_214",
    "title": "17. 老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。汉兵奋迅如霹雳，虏骑崩腾畏蒺藜。卫青不败由天幸，李广无功缘数奇。自从弃置便衰朽，世事蹉跎成白首。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "百",
      "师",
      "一",
      "当",
      "万",
      "曾",
      "剑"
    ],
    "meaning": "十五二十岁的少年时期，步行就能夺得胡人的战马骑乘。射杀山中的白额猛虎，怎能输给邺下的黄须儿曹彰。一身转战三千里，一把宝剑曾抵挡百万雄师。汉兵奋勇迅疾如霹雳，敌人的骑兵崩逃畏惧蒺藜。卫青不败是由于天幸，李广无功是因为命运不好。自从被弃置不用便衰老腐朽，世事蹉跎成了白发老人。",
    "emotion": "追忆老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_215",
    "title": "18. 陇西行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "十里一走马，五里一扬鞭。都护军书至，匈奴围酒泉。关山正飞雪，烽戍断无烟。",
    "puzzleSentence": "匈奴围酒泉",
    "scrambledWords": [
      "泉",
      "匈",
      "奴",
      "围",
      "酒"
    ],
    "meaning": "十里就快马加鞭，五里就扬鞭疾驰。都护的紧急军书送到，匈奴包围了酒泉。关山之上正下着大雪，烽火台的烟火也断绝了。",
    "emotion": "描绘了边塞军情紧急的场景，表现了将士传递军情、保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_216",
    "title": "19. 陇头吟",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "长安少年游侠客，夜上戍楼看太白。陇头明月迥临关，陇上行人夜吹笛。关西老将不胜愁，驻马听之双泪流。身经大小百余战，麾下偏裨万户侯。苏武才为典属国，节旄落尽海西头。",
    "puzzleSentence": "身经大小百余战",
    "scrambledWords": [
      "余",
      "大",
      "身",
      "百",
      "小",
      "经",
      "战"
    ],
    "meaning": "长安的少年是游侠之客，夜晚登上戍楼观看太白星。陇头的明月远照边关，陇上的行人夜晚吹笛。关西的老将不胜忧愁，停马倾听，双泪直流。身经大小百余次战斗，部下的偏将裨将都封了万户侯。苏武才做了个典属国，节旄都落尽在海西头。",
    "emotion": "借老将的遭遇，抒发了壮志难酬、功高不赏的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_217",
    "title": "20. 送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "庭",
      "报",
      "取",
      "龙",
      "国"
    ],
    "meaning": "天上的天官移动了将星，汉地的柳条已经发青。万里之外刁斗声声，三军将士开出井陉。忘记自身安危辞别皇宫，为了报国攻取龙庭。怎能学习那些书生之辈，在窗间老死一部经书。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_218",
    "title": "21. 出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "未",
      "血",
      "金",
      "匣",
      "刀",
      "干",
      "里"
    ],
    "meaning": "刚跨上配了白玉鞍的宝马，战斗结束后，战场上月色凄寒。城头上的战鼓声还在震荡，刀匣里的金刀血迹还未干。",
    "emotion": "描绘了战后的场景，表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_219",
    "title": "22. 少年行·其一",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新丰美酒斗十千，咸阳游侠多少年。相逢意气为君饮，系马高楼垂柳边。",
    "puzzleSentence": "相逢意气为君饮",
    "scrambledWords": [
      "饮",
      "相",
      "为",
      "逢",
      "气",
      "意",
      "君"
    ],
    "meaning": "新丰的美酒一斗价值十千钱，咸阳的游侠大多是少年。相逢时意气相投，为君痛饮，把马系在高楼的垂柳边。",
    "emotion": "刻画了少年游侠的豪迈不羁、重义轻利的形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_220",
    "title": "23. 少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "骨",
      "侠",
      "香",
      "闻",
      "犹",
      "纵",
      "死"
    ],
    "meaning": "出身就做了汉朝的羽林郎，最初跟随骠骑将军征战渔阳。谁知道不去边疆吃苦，纵然死去，还能闻到侠骨的芳香。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_221",
    "title": "24. 少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "于",
      "射",
      "纷",
      "纷",
      "单",
      "杀",
      "五"
    ],
    "meaning": "一个人能拉开两张雕弓，千群的敌骑在他眼中就像没有一样。斜坐在金鞍上调整白羽箭，纷纷射杀了五个单于。",
    "emotion": "赞美了少年英雄的勇武无敌，充满建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_222",
    "title": "25. 少年行·其四",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "汉家君臣欢宴终，高议云台论战功。天子临轩赐侯印，将军佩出明光宫。",
    "puzzleSentence": "将军佩出明光宫",
    "scrambledWords": [
      "宫",
      "光",
      "将",
      "佩",
      "军",
      "出",
      "明"
    ],
    "meaning": "汉家君臣的欢宴结束，在高台上议论战功。天子亲临殿前赐予侯印，将军佩带着印信走出明光宫。",
    "emotion": "描绘了将士凯旋受封的荣耀场景，洋溢着建功立业的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_223",
    "title": "26. 关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "风",
      "几",
      "里",
      "万",
      "长"
    ],
    "meaning": "明月从天山升起，出没在苍茫的云海之间。长风奔腾几万里，吹过了玉门关。汉朝军队曾在白登道上激战，胡人觊觎着青海湾。自古以来的征战之地，很少有人能活着回去。戍边的将士望着边地景色，思念家乡，大多面带愁容。故乡的高楼在这个夜晚，叹息声应该没有停歇。",
    "emotion": "描绘了边塞的壮阔与战争的残酷，抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_224",
    "title": "27. 战城南",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "去年战，桑干源；今年战，葱河道。洗兵条支海上波，放马天山雪中草。万里长征战，三军尽衰老。匈奴以杀戮为耕作，古来唯见白骨黄沙田。秦家筑城备胡处，汉家还有烽火燃。烽火燃不息，征战无已时。野战格斗死，败马号鸣向天悲。",
    "puzzleSentence": "征战无已时",
    "scrambledWords": [
      "时",
      "战",
      "无",
      "已",
      "征"
    ],
    "meaning": "去年在桑干源作战，今年在葱河道作战。在条支海的波涛中洗兵器，在天山的雪中草上放马。万里长征作战，三军将士都已衰老。匈奴以杀戮为耕作，自古以来只看见白骨黄沙田。秦朝筑城防备胡人的地方，汉朝还有烽火在燃烧。烽火燃烧不息，征战没有停止的时候。野外战斗格斗而死，战败的战马向天悲号。",
    "emotion": "揭露了战争的残酷，抒发了对和平的渴望与将士的悲壮豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_225",
    "title": "28. 白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "宝",
      "杯",
      "刀",
      "弄",
      "三"
    ],
    "meaning": "龙马有着花雪般的鬃毛，金鞍上坐着五陵的豪杰。秋霜般锋利的切玉剑，落日般明亮的明珠袍。侍奉君王斗鸡，轩车华盖是何等高大。弓箭能摧折南山的猛虎，身手能接住太行的猿猴。酒后竞相展现风采，三杯酒下肚就舞动宝刀。杀人如同剪草，与剧孟一同遨游。发愤离开函谷关，从军前往临洮。叱咤风云经历百战，匈奴全都奔逃。",
    "emotion": "刻画了一位武艺高强、渴望建功立业的侠客形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_226",
    "title": "29. 塞下曲·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "五月天山雪，无花只有寒。笛中闻折柳，春色未曾看。晓战随金鼓，宵眠抱玉鞍。愿将腰下剑，直为斩楼兰。",
    "puzzleSentence": "直为斩楼兰",
    "scrambledWords": [
      "斩",
      "为",
      "楼",
      "直",
      "兰"
    ],
    "meaning": "五月的天山仍有积雪，没有鲜花只有严寒。笛声中听到《折杨柳》的曲调，却从未见过春色。清晨作战随着金鼓，夜晚睡眠抱着玉鞍。愿用腰下的宝剑，径直为了斩杀楼兰王。",
    "emotion": "表现了将士不畏严寒、奋勇杀敌、报效国家的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_227",
    "title": "30. 塞下曲·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天兵下北荒，胡马欲南饮。横戈从百战，直为衔恩甚。握雪海上餐，拂沙陇头寝。何当破月氏，然后方高枕。",
    "puzzleSentence": "何当破月氏",
    "scrambledWords": [
      "破",
      "当",
      "氏",
      "何",
      "月"
    ],
    "meaning": "天朝的军队开赴北方荒原，胡人的战马想向南饮水。横持戈矛随从百战，只是为了报答深厚的皇恩。握雪在海上就餐，拂去沙粒在陇头睡眠。何时才能攻破月氏，然后方才可以高枕无忧。",
    "emotion": "抒发了将士渴望平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_228",
    "title": "31. 塞下曲·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "骏马似风飙，鸣鞭出渭桥。弯弓辞汉月，插羽破天骄。阵解星芒尽，营空海雾消。功成画麟阁，独有霍嫖姚。",
    "puzzleSentence": "功成画麟阁",
    "scrambledWords": [
      "成",
      "阁",
      "画",
      "麟",
      "功"
    ],
    "meaning": "骏马像狂风一样，挥动马鞭驶出渭桥。弯弓辞别汉家明月，插上羽箭攻破天之骄子的敌军。战阵解散，星芒消失，军营空寂，海雾消散。功成之后画像在麟阁，只有嫖姚校尉霍去病。",
    "emotion": "赞美了将士的英勇善战与建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_229",
    "title": "32. 塞下曲·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "塞虏乘秋下，天兵出汉家。将军分虎竹，战士卧龙沙。边月随弓影，胡霜拂剑花。玉关殊未入，少妇莫长嗟。",
    "puzzleSentence": "胡霜拂剑花",
    "scrambledWords": [
      "胡",
      "剑",
      "拂",
      "花",
      "霜"
    ],
    "meaning": "边塞的敌人趁着秋天南下，天朝的军队从汉家出发。将军分领兵符，战士卧宿在龙沙。边地的明月随着弓影，胡地的寒霜拂过剑花。玉门关还没有进入，少妇不要长久叹息。",
    "emotion": "描绘了边塞战争的场景，表现了将士的英勇与壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "autumn"
    ]
  },
  {
    "id": "NEW_230",
    "title": "33. 胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "入",
      "可",
      "摧",
      "月",
      "太",
      "白",
      "敌"
    ],
    "meaning": "严寒的风吹霜，海上的草木凋零，筋骨精壮的胡马十分骄横。汉家的战士三十万，将军兼领如同嫖姚校尉霍去病。流星般的白羽箭插在腰间，秋莲般的剑花光芒出匣。天朝的军队照雪开下玉门关，敌人的箭像沙子一样射向金甲。云龙风虎全都交相回旋，太白星侵入月亮，敌人可以被摧毁。",
    "emotion": "描绘了一场壮阔的战争场面，抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_231",
    "title": "34. 送梁公昌从信安王北征",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "入幕推英选，捐书事远戎。高谈百战术，郁作万夫雄。起舞莲花剑，行歌明月弓。将飞天地阵，兵出塞垣通。祖席留丹景，征麾拂彩虹。旋应献凯入，麟阁伫深功。",
    "puzzleSentence": "郁作万夫雄",
    "scrambledWords": [
      "夫",
      "作",
      "郁",
      "雄",
      "万"
    ],
    "meaning": "进入幕府推举英才，舍弃书本从事远方的军事。高谈各种战术，郁郁成为万夫之雄。起舞挥舞莲花剑，行歌唱咏明月弓。将要布下天地之阵，军队开出边塞相通。饯行的宴席留下红日，出征的旗帜拂过彩虹。不久就应该献捷入朝，麟阁等待着深厚的功勋。",
    "emotion": "表达了对友人的赞美与渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_232",
    "title": "35. 登邯郸洪波台置酒观发兵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "我把两赤羽，来游燕赵间。天狼正可射，感激无时闲。观兵洪波台，倚剑望玉关。请缨不系越，且向燕然山。风引龙虎旗，歌钟昔追攀。击筑落高月，投壶破愁颜。遥知百战胜，定扫鬼方还。",
    "puzzleSentence": "定扫鬼方还",
    "scrambledWords": [
      "定",
      "还",
      "鬼",
      "方",
      "扫"
    ],
    "meaning": "我手持两支赤羽箭，来游览燕赵之间。天狼星正可以射杀，心中感激没有闲暇。在洪波台观看发兵，倚着宝剑遥望玉门关。请求长缨不系住南越，暂且向燕然山进发。风吹引动龙虎旗，歌钟之声昔日追攀。击筑声落，高月当空，投壶游戏破除愁颜。遥知百战百胜，一定扫平鬼方归来。",
    "emotion": "抒发了诗人渴望投笔从戎、平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_233",
    "title": "36. 豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "为",
      "扫",
      "君",
      "凶",
      "顽"
    ],
    "meaning": "胡风吹动代地的战马，向北拥向鲁阳关。吴地的士兵映照海上的白雪，向西讨伐何时归还。半渡上辽津，黄云凄惨没有颜色。老母与儿子分别，在野草间呼天抢地。白马绕着旌旗，悲鸣着追攀。白杨在秋月中显得凄苦，早早落在豫章山。本是太平盛世的人，斩杀敌虏向来不熟练。怎能吝惜战斗而死，为君王扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_234",
    "title": "37. 咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "志",
      "东",
      "吴",
      "无",
      "若"
    ],
    "meaning": "二十岁就擅长笔墨，才华出众博览群书。著论以《过秦论》为准则，作赋以《子虚赋》为范本。边城苦于响箭的警报，羽书飞速传向京都。虽然不是披甲戴胄的武士，往日也曾阅读司马穰苴的兵书。长啸激发清风，志向好似没有东吴。铅刀贵在能一割，梦想施展美好的宏图。向左望去澄清江湘，向右盼安定羌胡。功成之后不接受爵位，长揖之后回归田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_235",
    "title": "38. 咏史·其二",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "郁郁涧底松，离离山上苗。以彼径寸茎，荫此百尺条。世胄蹑高位，英俊沉下僚。地势使之然，由来非一朝。金张藉旧业，七叶珥汉貂。冯公岂不伟，白首不见招。",
    "puzzleSentence": "英俊沉下僚",
    "scrambledWords": [
      "俊",
      "僚",
      "沉",
      "下",
      "英"
    ],
    "meaning": "茂密的涧底青松，繁茂的山上小苗。凭借那径寸的茎干，遮蔽这百尺的枝条。世家子弟登上高位，英俊之才沉沦下僚。地势使它这样，由来不是一朝一夕。金张两家凭借旧业，七代人都在汉朝佩戴貂尾。冯唐难道不伟大，头发白了也不被招用。",
    "emotion": "借咏史抒发了怀才不遇的愤懑与渴望施展抱负的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_236",
    "title": "39. 咏史·其三",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "吾希段干木，偃息藩魏君。吾慕鲁仲连，谈笑却秦军。当世贵不羁，遭难能解纷。功成耻受赏，高节卓不群。临组不肯绁，对珪宁肯分。连玺曜前庭，比之犹浮云。",
    "puzzleSentence": "谈笑却秦军",
    "scrambledWords": [
      "秦",
      "却",
      "谈",
      "军",
      "笑"
    ],
    "meaning": "我仰慕段干木，安卧就能保卫魏国君主。我羡慕鲁仲连，谈笑之间就能退却秦军。当世之人贵在不受束缚，遭遇危难能排解纠纷。功成之后以受赏为耻，高尚的节操卓越不群。面对印绶不肯系结，面对玉珪怎能肯分。连串的印玺照耀前庭，比起这些志向，它们还如同浮云。",
    "emotion": "赞美了古代高士的高风亮节，抒发了自己功成不受赏、志在天下的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_237",
    "title": "40. 咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "气",
      "冲",
      "长",
      "猛",
      "缨"
    ],
    "meaning": "燕太子丹善于养士，立志报复强大的秦国。招集百夫之良将，年底得到了荆轲。君子为知己而死，提剑离开燕京。白色的骏马在大道上嘶鸣，慷慨激昂地送我出行。雄发直指高冠，猛气冲过长缨。在易水上饮酒饯行，四座排列着群英。高渐离击打着悲怆的筑，宋意高声歌唱。萧萧的哀风逝去，淡淡的寒波产生。商音演奏更让人流涕，羽音演奏让壮士心惊。心中知道去而不归，将会留下后世的名声。登车之后何时回头，车盖飞驰进入秦庭。凌厉超越万里，曲折经过千城。地图穷尽，事情自然发生，豪主正在怔营。可惜啊剑术生疏，奇功于是不能成就。其人虽然已死，千年之后还有余情。",
    "emotion": "歌颂了荆轲刺秦王的英勇壮举，抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_238",
    "title": "41. 代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "国",
      "身",
      "死",
      "殇",
      "为"
    ],
    "meaning": "羽书从边亭升起，烽火传入咸阳。征召军队屯驻广武，分兵救援朔方。深秋时节，弓箭强劲，敌人的战阵精密且强大。天子按剑发怒，使者遥遥相望。军队像雁行一样沿着石径，像鱼贯一样度过飞梁。箫鼓之声流露出汉家的情思，旌旗铠甲覆盖着胡地的寒霜。疾风从边塞冲起，沙砾自然飘扬。马毛蜷缩如刺猬，角弓不能拉开。时局危急显现臣子的节操，世道混乱识别忠良。投身报答明主，身死成为国殇。",
    "emotion": "描绘了边塞战争的艰苦，抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_239",
    "title": "42. 拟行路难·其六",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "对案不能食，拔剑击柱长叹息。丈夫生世会几时，安能蹀躞垂羽翼。弃置罢官去，还家自休息。朝出与亲辞，暮还在亲侧。弄儿床前戏，看妇机中织。自古圣贤尽贫贱，何况我辈孤且直。",
    "puzzleSentence": "拔剑击柱长叹息",
    "scrambledWords": [
      "叹",
      "拔",
      "击",
      "剑",
      "息",
      "柱",
      "长"
    ],
    "meaning": "面对食案不能进食，拔出宝剑击柱长长叹息。大丈夫生在世上能有几时，怎能小步徘徊、垂落羽翼。弃置罢官离去，回家自己休息。早晨出去与亲人辞别，傍晚回来在亲人身边。在床前与孩子嬉戏，看妻子在机中织布。自古以来圣贤都贫贱，何况我们这些孤高且正直的人。",
    "emotion": "抒发了怀才不遇的愤懑与渴望施展抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_240",
    "title": "43. 白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "归",
      "视",
      "如",
      "死",
      "忽"
    ],
    "meaning": "白马装饰着金色的马笼头，连续轻快地向西北奔驰。请问是谁家的子弟，是幽并的游侠少年。年少时离开家乡，名声传扬到沙漠边陲。往日手持良弓，楛木箭是何等参差。拉弓射破左边的靶子，右边发射摧折月支。仰手接住飞猱，俯身射散马蹄。敏捷胜过猴猿，勇猛剽悍如同豹螭。边城多有紧急警报，敌人的骑兵数次迁移。羽书从北方传来，催马登上高堤。长驱直入践踏匈奴，向左回顾欺凌鲜卑。投身在锋刃顶端，性命怎能顾惜。父母尚且不顾，何谈儿子与妻子。名字编在壮士的名册，不能心中顾念私情。捐躯奔赴国难，看待死亡忽然如同回家。",
    "emotion": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_241",
    "title": "44. 薤露行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "惟汉廿二世，所任诚不良。沐猴而冠带，知小而谋强。犹豫不敢断，因狩执君王。白虹为贯日，己亦先受殃。贼臣持国柄，杀主灭宇京。荡覆帝基业，宗庙以燔丧。播越西迁移，号泣而且行。瞻彼洛城郭，微子为哀伤。",
    "puzzleSentence": "贼臣持国柄",
    "scrambledWords": [
      "国",
      "臣",
      "贼",
      "柄",
      "持"
    ],
    "meaning": "汉朝到了第二十二代，所任用的人实在不好。像猕猴一样戴着帽子系着腰带，智慧小而谋略强。犹豫不敢决断，趁着君主出巡而劫持君王。白虹贯穿太阳，自己也先遭受祸殃。贼臣掌握国家权柄，杀害君主毁灭京城。颠覆帝王的基业，宗庙因此焚烧丧亡。流离向西迁移，号哭着而且前行。远望那洛阳城郭，像微子一样为它哀伤。",
    "emotion": "抒发了对国家动乱的悲痛与渴望平定天下、重整乾坤的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_242",
    "title": "45. 蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "亡",
      "死",
      "以",
      "万",
      "姓"
    ],
    "meaning": "关东有仗义的人士，兴兵讨伐那些凶恶的人。最初约定在盟津会师，心意都在咸阳。军队会合但力量不齐，犹豫不前像雁行一样。权势利益使人争斗，随后还自相残杀。淮南的弟弟称号皇帝，在北方刻制玉玺。铠甲生了虮子虱子，百姓因此死亡。白骨暴露在野外，千里没有鸡鸣。百姓一百个留下一个，想到这些让人断肠。",
    "emotion": "揭露了军阀混战的残酷，抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_243",
    "title": "46. 短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "归",
      "心",
      "下",
      "天"
    ],
    "meaning": "面对美酒应当高歌，人生能有多少时光。譬如早晨的露水，逝去的日子苦于太多。慷慨激昂，忧思难以忘怀。用什么解除忧愁，只有杜康酒。青青的是你的衣领，悠悠的是我的心境。只为你的缘故，沉思吟咏到如今。鹿群呦呦鸣叫，在野外吃着艾蒿。我有尊贵的客人，弹瑟吹笙欢迎。明亮如同月亮，何时可以摘取。忧愁从心中产生，不能断绝。越过田间小路，劳驾你前来探望。久别重逢畅谈宴饮，心中怀念旧日的恩情。月光明亮星星稀少，乌鸦喜鹊向南飞。绕着树木飞了三圈，哪个树枝可以依靠。山不满足于高，海不满足于深。周公吐哺，天下人都归向我心。",
    "emotion": "抒发了诗人渴望招揽贤才、统一天下、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_244",
    "title": "47. 观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "星",
      "汉",
      "灿",
      "烂"
    ],
    "meaning": "向东登上碣石山，来观赏大海。海水多么宽阔浩荡，山岛高高地挺立在海边。树木和百草长得十分繁茂。秋风吹动树木发出悲凉的声音，海中涌着巨大的海浪。太阳和月亮的运行，好像是从这浩瀚的海洋中发出的。银河星光灿烂，好像是从这浩瀚的海洋中产生出来的。我很高兴，就用这首诗歌来表达自己内心的志向。",
    "emotion": "描绘了大海的壮阔景象，抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_245",
    "title": "48. 龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "不",
      "壮",
      "已",
      "心"
    ],
    "meaning": "神龟虽然长寿，但也有死亡的时候。腾蛇虽然能乘雾飞行，终究也会化为土灰。年老的千里马虽然伏在马槽旁，雄心壮志仍是驰骋千里。壮志凌云的人士即便到了晚年，奋发思进的心也永不止息。人寿命的长短，不只是由上天决定。只要调养好身心，就可以益寿延年。我很高兴，就用这首诗歌来表达自己内心的志向。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_246",
    "title": "49. 苦寒行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "北上太行山，艰哉何巍巍。羊肠坂诘屈，车轮为之摧。树木何萧瑟，北风声正悲。熊罴对我蹲，虎豹夹路啼。溪谷少人民，雪落何霏霏。延颈长叹息，远行多所怀。我心何怫郁，思欲一东归。水深桥梁绝，中路正徘徊。迷惑失故路，薄暮无宿栖。行行日已远，人马同时饥。担囊行取薪，斧冰持作糜。悲彼东山诗，悠悠使我哀。",
    "puzzleSentence": "艰哉何巍巍",
    "scrambledWords": [
      "何",
      "艰",
      "巍",
      "巍",
      "哉"
    ],
    "meaning": "向北登上太行山，艰难啊多么巍峨。羊肠坂曲折盘旋，车轮因此被摧毁。树木多么萧瑟，北风的声音正悲凉。熊罴对着我蹲坐，虎豹夹路啼叫。溪谷很少有人烟，雪花飘落多么纷纷。伸长脖子长长叹息，远行有很多怀念。我的心中多么愤懑，想要向东归去。水深桥梁断绝，中途正在徘徊。迷惑失去旧路，傍晚没有住宿栖息的地方。走啊走啊日子已经久远，人马同时饥饿。担着行囊去取柴薪，凿开冰块拿来做粥。悲伤那《东山》诗，悠悠让我哀伤。",
    "emotion": "描绘了行军的艰苦，抒发了诗人平定天下、不畏艰险的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_247",
    "title": "50. 却东西门行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "鸿雁出塞北，乃在无人乡。举翅万里余，行止自成行。冬节食南稻，春日复北翔。田中有转蓬，随风远飘扬。长与故根绝，万岁不相当。奈何此征夫，安得驱四方。戎马不解鞍，铠甲不离傍。冉冉老将至，何时返故乡。神龙藏深泉，猛兽步高冈。狐死归首丘，故乡安可忘。",
    "puzzleSentence": "戎马不解鞍",
    "scrambledWords": [
      "戎",
      "马",
      "鞍",
      "不",
      "解"
    ],
    "meaning": "鸿雁从塞北飞出，就在那无人的地方。展翅飞翔万里有余，飞行停止自然成行。冬天吃南方的稻谷，春天又向北飞翔。田中有转蓬草，随风远远飘扬。长久与故根断绝，万年不能相当。无奈这些征夫，怎能驱驰四方。战马不解除马鞍，铠甲不离开身旁。渐渐衰老将要到来，何时返回故乡。神龙藏在深泉，猛兽走在高冈。狐狸死时头朝向山丘，故乡怎能忘记。",
    "emotion": "抒发了征夫的思乡之情与长期征战、渴望建功立业、荣归故里的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_248",
    "title": "从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "浑",
      "吐",
      "谷",
      "生",
      "擒",
      "报",
      "已"
    ],
    "meaning": "大漠中风沙弥漫，天色昏暗，战士们半卷红旗，奋勇冲出军营。先头部队昨夜在洮河北激战，现已传来捷报，活捉了敌首吐谷浑。",
    "emotion": "歌颂了边塞将士英勇善战、所向披靡的英雄气概与胜利豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_249",
    "title": "塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "大",
      "弓",
      "雪",
      "满",
      "刀"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜色仓皇逃跑。将军正要率领轻骑兵追击，纷飞的大雪落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_250",
    "title": "军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "还",
      "遣",
      "莫",
      "沙",
      "马",
      "场",
      "匹"
    ],
    "meaning": "昨夜秋风吹进边关，寒云冷月笼罩着西山。严令催促猛将追击骄横的敌人，决不让敌人有一兵一马从战场上逃回。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_251",
    "title": "老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "剑",
      "万",
      "师",
      "曾",
      "百",
      "一",
      "当"
    ],
    "meaning": "追忆老将年轻时的英勇，步行夺取胡人马匹，射杀猛虎，转战三千里，一把剑曾抵挡百万雄师。",
    "emotion": "歌颂了老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_252",
    "title": "少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "闻",
      "骨",
      "死",
      "纵",
      "犹",
      "侠",
      "香"
    ],
    "meaning": "年轻时就做了皇家羽林郎，跟随将军征战渔阳。谁能不知边疆的艰苦，但纵然战死，侠骨依然流芳百世。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_253",
    "title": "塞下曲·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "五月天山雪，无花只有寒。笛中闻折柳，春色未曾看。晓战随金鼓，宵眠抱玉鞍。愿将腰下剑，直为斩楼兰。",
    "puzzleSentence": "直为斩楼兰",
    "scrambledWords": [
      "为",
      "斩",
      "楼",
      "直",
      "兰"
    ],
    "meaning": "五月的天山仍有积雪，没有鲜花只有严寒。笛声中传来《折杨柳》，却从未见过春色。白天随战鼓作战，夜晚抱着马鞍睡觉。愿用腰下的宝剑，为国家斩杀楼兰王。",
    "emotion": "表现了将士不畏艰苦、奋勇杀敌、报效国家的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_254",
    "title": "白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "刀",
      "杯",
      "弄",
      "宝",
      "三"
    ],
    "meaning": "刻画了一位武艺高强、意气风发的侠客形象，他酒后舞刀，从军报国，历经百战，令敌人闻风丧胆。",
    "emotion": "充满了渴望建功立业、纵横天下的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_255",
    "title": "胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "太",
      "摧",
      "可",
      "白",
      "月",
      "敌",
      "入"
    ],
    "meaning": "描绘了一场壮阔的战争场面，汉军将士英勇无畏，预示着必将大破敌军。",
    "emotion": "抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_256",
    "title": "咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "吴",
      "东",
      "无",
      "若",
      "志"
    ],
    "meaning": "诗人自谓博览群书，虽非武士，却深通兵法，渴望施展宏图，平定天下，功成之后便归隐田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_257",
    "title": "代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "国",
      "身",
      "为",
      "殇",
      "死"
    ],
    "meaning": "描绘了边塞战争的艰苦环境和将士们的英勇无畏，表达了他们为报君主、为国捐躯的决心。",
    "emotion": "抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_258",
    "title": "白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "忽",
      "死",
      "视",
      "如",
      "归"
    ],
    "meaning": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象。",
    "emotion": "充满了为国献身、义无反顾的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_259",
    "title": "短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "心",
      "下",
      "归",
      "天"
    ],
    "meaning": "诗人感叹人生短暂，渴望招揽天下贤才，共同完成统一天下的大业。",
    "emotion": "抒发了诗人胸怀天下、求贤若渴、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_260",
    "title": "观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "星",
      "烂",
      "灿",
      "汉"
    ],
    "meaning": "诗人登上碣石山，眺望大海的壮阔景象，想象日月星辰都出自大海之中。",
    "emotion": "抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_261",
    "title": "龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "壮",
      "不",
      "已",
      "心"
    ],
    "meaning": "诗人认为生命终有尽头，但有壮志的人即便年老，雄心壮志也永不停止。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_262",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "吴",
      "带",
      "钩",
      "不",
      "男",
      "儿",
      "何"
    ],
    "meaning": "诗人激励男子汉应投身军旅，收复失地，建功立业，而非埋头读书。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_263",
    "title": "破阵子·为陈同甫赋壮词以寄之",
    "author": "辛弃疾",
    "dynasty": "宋",
    "fullText": "醉里挑灯看剑，梦回吹角连营。八百里分麾下炙，五十弦翻塞外声，沙场秋点兵。马作的卢飞快，弓如霹雳弦惊。了却君王天下事，赢得生前身后名。可怜白发生。",
    "puzzleSentence": "了却君王天下事",
    "scrambledWords": [
      "却",
      "君",
      "事",
      "了",
      "天",
      "下",
      "王"
    ],
    "meaning": "追忆了当年的军旅生活，描绘了壮阔的战斗场面，表达了收复失地、建功立业的理想。",
    "emotion": "抒发了词人渴望杀敌报国、建功立业的壮志与壮志难酬的悲愤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_264",
    "title": "满江红·写怀",
    "author": "岳飞",
    "dynasty": "宋",
    "fullText": "怒发冲冠，凭栏处、潇潇雨歇。抬望眼、仰天长啸，壮怀激烈。三十功名尘与土，八千里路云和月。莫等闲、白了少年头，空悲切。靖康耻，犹未雪。臣子恨，何时灭。驾长车，踏破贺兰山缺。壮志饥餐胡虏肉，笑谈渴饮匈奴血。待从头、收拾旧山河，朝天阙。",
    "puzzleSentence": "壮志饥餐胡虏肉",
    "scrambledWords": [
      "胡",
      "壮",
      "虏",
      "肉",
      "餐",
      "志",
      "饥"
    ],
    "meaning": "词人抒发了对敌人的刻骨仇恨和报仇雪耻的坚定决心，表达了收复失地、统一祖国的强烈愿望。",
    "emotion": "充满了精忠报国、气吞山河的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_265",
    "title": "书愤",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "早岁那知世事艰，中原北望气如山。楼船夜雪瓜洲渡，铁马秋风大散关。塞上长城空自许，镜中衰鬓已先斑。出师一表真名世，千载谁堪伯仲间。",
    "puzzleSentence": "中原北望气如山",
    "scrambledWords": [
      "山",
      "望",
      "原",
      "如",
      "气",
      "中",
      "北"
    ],
    "meaning": "诗人回忆早年壮志，渴望收复中原，虽历经坎坷，壮志未酬，但仍以诸葛亮自勉。",
    "emotion": "抒发了诗人渴望收复失地、壮志难酬的悲愤与爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_266",
    "title": "十一月四日风雨大作·其二",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "僵卧孤村不自哀，尚思为国戍轮台。夜阑卧听风吹雨，铁马冰河入梦来。",
    "puzzleSentence": "尚思为国戍轮台",
    "scrambledWords": [
      "轮",
      "戍",
      "思",
      "为",
      "台",
      "尚",
      "国"
    ],
    "meaning": "诗人年老体衰，卧病在床，却依然心系国家，渴望为国戍边，连梦中都是征战沙场的场景。",
    "emotion": "抒发了诗人至死不渝的爱国情怀和渴望建功立业的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_267",
    "title": "过零丁洋",
    "author": "文天祥",
    "dynasty": "宋",
    "fullText": "辛苦遭逢起一经，干戈寥落四周星。山河破碎风飘絮，身世浮沉雨打萍。惶恐滩头说惶恐，零丁洋里叹零丁。人生自古谁无死，留取丹心照汗青。",
    "puzzleSentence": "留取丹心照汗青",
    "scrambledWords": [
      "照",
      "心",
      "丹",
      "取",
      "汗",
      "留",
      "青"
    ],
    "meaning": "诗人回顾自己的一生，面对国破家亡的绝境，表明了自己舍生取义、为国捐躯的决心。",
    "emotion": "表现了诗人视死如归的英雄气概和崇高的民族气节",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_268",
    "title": "夏日绝句",
    "author": "李清照",
    "dynasty": "宋",
    "fullText": "生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。",
    "puzzleSentence": "死亦为鬼雄",
    "scrambledWords": [
      "雄",
      "亦",
      "死",
      "鬼",
      "为"
    ],
    "meaning": "诗人借赞颂项羽宁死不屈的英雄气概，讽刺南宋朝廷的苟且偷生，表达了自己的人生抱负。",
    "emotion": "抒发了诗人的爱国情怀与宁为玉碎、不为瓦全的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_269",
    "title": "剑客",
    "author": "贾岛",
    "dynasty": "唐",
    "fullText": "十年磨一剑，霜刃未曾试。今日把示君，谁有不平事。",
    "puzzleSentence": "十年磨一剑",
    "scrambledWords": [
      "年",
      "一",
      "十",
      "剑",
      "磨"
    ],
    "meaning": "诗人以剑客自比，花费十年时间磨砺一把宝剑，如今要用来铲除世间不平。",
    "emotion": "抒发了诗人怀才待试、渴望施展抱负、为民除害的壮志",
    "grade": "初中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_270",
    "title": "望岳",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "岱宗夫如何？齐鲁青未了。造化钟神秀，阴阳割昏晓。荡胸生曾云，决眦入归鸟。会当凌绝顶，一览众山小。",
    "puzzleSentence": "会当凌绝顶",
    "scrambledWords": [
      "凌",
      "顶",
      "绝",
      "当",
      "会"
    ],
    "meaning": "诗人描绘了泰山的雄伟壮丽，表达了自己一定要登上泰山顶峰，俯瞰群山的决心。",
    "emotion": "抒发了诗人不怕困难、敢于攀登、俯视一切的雄心壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_271",
    "title": "行路难·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "金樽清酒斗十千，玉盘珍羞直万钱。停杯投箸不能食，拔剑四顾心茫然。欲渡黄河冰塞川，将登太行雪满山。闲来垂钓碧溪上，忽复乘舟梦日边。行路难，行路难，多歧路，今安在？长风破浪会有时，直挂云帆济沧海。",
    "puzzleSentence": "直挂云帆济沧海",
    "scrambledWords": [
      "云",
      "帆",
      "直",
      "海",
      "沧",
      "济",
      "挂"
    ],
    "meaning": "诗人感叹人生道路的艰难，但坚信自己终有一天能乘风破浪，实现理想。",
    "emotion": "抒发了诗人虽遭挫折但仍乐观自信、渴望实现政治抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_272",
    "title": "将进酒",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "君不见黄河之水天上来，奔流到海不复回。君不见高堂明镜悲白发，朝如青丝暮成雪。人生得意须尽欢，莫使金樽空对月。天生我材必有用，千金散尽还复来。",
    "puzzleSentence": "天生我材必有用",
    "scrambledWords": [
      "我",
      "用",
      "必",
      "有",
      "天",
      "材",
      "生"
    ],
    "meaning": "诗人感叹时光易逝，人生短暂，但坚信自己的才华终将有用武之地。",
    "emotion": "抒发了诗人乐观自信、旷达不羁、渴望施展才华的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_273",
    "title": "江城子·密州出猎",
    "author": "苏轼",
    "dynasty": "宋",
    "fullText": "老夫聊发少年狂，左牵黄，右擎苍，锦帽貂裘，千骑卷平冈。为报倾城随太守，亲射虎，看孙郎。酒酣胸胆尚开张。鬓微霜，又何妨！持节云中，何日遣冯唐？会挽雕弓如满月，西北望，射天狼。",
    "puzzleSentence": "会挽雕弓如满月",
    "scrambledWords": [
      "挽",
      "雕",
      "月",
      "满",
      "如",
      "会",
      "弓"
    ],
    "meaning": "词人描绘了出猎的壮观场面，抒发了自己渴望报效国家、抗击外敌的豪情壮志。",
    "emotion": "表现了词人老当益壮、渴望建功立业的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_274",
    "title": "念奴娇·赤壁怀古",
    "author": "苏轼",
    "dynasty": "宋",
    "fullText": "大江东去，浪淘尽，千古风流人物。故垒西边，人道是，三国周郎赤壁。乱石穿空，惊涛拍岸，卷起千堆雪。江山如画，一时多少豪杰。遥想公瑾当年，小乔初嫁了，雄姿英发。羽扇纶巾，谈笑间，樯橹灰飞烟灭。故国神游，多情应笑我，早生华发。人生如梦，一尊还酹江月。",
    "puzzleSentence": "谈笑间，樯橹灰飞烟灭",
    "scrambledWords": [
      "樯",
      "间",
      "橹",
      "灰",
      "，",
      "灭",
      "烟",
      "飞",
      "谈",
      "笑"
    ],
    "meaning": "词人追忆周瑜的英雄业绩，感叹自己壮志难酬，抒发了对古代英雄的仰慕之情。",
    "emotion": "充满了对建功立业的向往与豁达的历史情怀",
    "grade": null,
    "reward": {
      "wood": 45,
      "poetryPoint": 150
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_275",
    "title": "永遇乐·京口北固亭怀古",
    "author": "辛弃疾",
    "dynasty": "宋",
    "fullText": "千古江山，英雄无觅，孙仲谋处。舞榭歌台，风流总被，雨打风吹去。斜阳草树，寻常巷陌，人道寄奴曾住。想当年，金戈铁马，气吞万里如虎。元嘉草草，封狼居胥，赢得仓皇北顾。四十三年，望中犹记，烽火扬州路。可堪回首，佛狸祠下，一片神鸦社鼓。凭谁问：廉颇老矣，尚能饭否？",
    "puzzleSentence": "气吞万里如虎",
    "scrambledWords": [
      "万",
      "如",
      "虎",
      "里",
      "吞",
      "气"
    ],
    "meaning": "词人登高怀古，赞颂历史英雄，表达了自己虽年老但仍渴望为国效力、收复失地的壮志。",
    "emotion": "抒发了词人深沉的爱国情怀与壮志未酬的悲愤",
    "grade": null,
    "reward": {
      "wood": 25,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_276",
    "title": "渔家傲·秋思",
    "author": "范仲淹",
    "dynasty": "宋",
    "fullText": "塞下秋来风景异，衡阳雁去无留意。四面边声连角起，千嶂里，长烟落日孤城闭。浊酒一杯家万里，燕然未勒归无计。羌管悠悠霜满地，人不寐，将军白发征夫泪。",
    "puzzleSentence": "燕然未勒归无计",
    "scrambledWords": [
      "无",
      "然",
      "燕",
      "勒",
      "未",
      "归",
      "计"
    ],
    "meaning": "描绘了边塞的荒凉景象和将士们的艰苦生活，表达了他们功业未成、有家难回的矛盾心理。",
    "emotion": "抒发了将士们渴望建功立业、保家卫国的壮志与思乡之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_277",
    "title": "石灰吟",
    "author": "于谦",
    "dynasty": "明",
    "fullText": "千锤万凿出深山，烈火焚烧若等闲。粉骨碎身浑不怕，要留清白在人间。",
    "puzzleSentence": "要留清白在人间",
    "scrambledWords": [
      "人",
      "留",
      "清",
      "在",
      "白",
      "间",
      "要"
    ],
    "meaning": "诗人以石灰自喻，历经千锤百炼，即使粉身碎骨，也要保持清白的节操。",
    "emotion": "抒发了诗人不畏艰难、坚守清白、立志报国的高尚情怀与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_278",
    "title": "竹石",
    "author": "郑燮",
    "dynasty": "清",
    "fullText": "咬定青山不放松，立根原在破岩中。千磨万击还坚劲，任尔东西南北风。",
    "puzzleSentence": "千磨万击还坚劲",
    "scrambledWords": [
      "千",
      "坚",
      "还",
      "万",
      "击",
      "磨",
      "劲"
    ],
    "meaning": "诗人以竹子自比，扎根岩石，历经磨难，依然坚韧不拔。",
    "emotion": "抒发了诗人刚正不阿、坚强不屈、坚守志向的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_279",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "降",
      "人",
      "格",
      "一",
      "材",
      "不",
      "拘"
    ],
    "meaning": "诗人认为只有依靠风雷激荡的变革才能使国家焕发活力，渴望天降人才，振兴国家。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_280",
    "title": "狱中题壁",
    "author": "谭嗣同",
    "dynasty": "清",
    "fullText": "望门投止思张俭，忍死须臾待杜根。我自横刀向天笑，去留肝胆两昆仑。",
    "puzzleSentence": "我自横刀向天笑",
    "scrambledWords": [
      "我",
      "横",
      "天",
      "自",
      "笑",
      "刀",
      "向"
    ],
    "meaning": "诗人在狱中表明自己为变法图强而死的决心，视死如归，肝胆相照。",
    "emotion": "抒发了诗人为理想献身、视死如归的英雄气概与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_281",
    "title": "就义诗",
    "author": "夏明翰",
    "dynasty": "近代",
    "fullText": "砍头不要紧，只要主义真。杀了夏明翰，还有后来人。",
    "puzzleSentence": "只要主义真",
    "scrambledWords": [
      "只",
      "义",
      "主",
      "要",
      "真"
    ],
    "meaning": "诗人在就义前写下此诗，表达了为信仰献身、坚信革命必胜的坚定信念。",
    "emotion": "充满了为理想而牺牲的壮志豪情与革命乐观主义精神",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "summer"
    ]
  },
  {
    "id": "NEW_282",
    "title": "从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "秋",
      "高",
      "高",
      "照",
      "长",
      "城",
      "月"
    ],
    "meaning": "军中奏起新的乐曲，却总离不开离别之情，秋月高挂，照耀着万里长城。",
    "emotion": "借边塞秋景，抒发将士久戍不归的愁绪与保家卫国的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_283",
    "title": "塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "山",
      "雷",
      "川",
      "鼓",
      "动"
    ],
    "meaning": "野外营帐摆开庆功宴，庆贺凯旋，将士们醉酒起舞，鼓声震天动地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_284",
    "title": "前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "擒",
      "贼",
      "王",
      "擒",
      "先"
    ],
    "meaning": "提出了作战的战略思想，强调要抓住关键，以战止战，保卫疆土。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_285",
    "title": "送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "刀",
      "看",
      "宝",
      "取",
      "雄"
    ],
    "meaning": "送别友人赴边，勉励他在万里之外求取功名，展现宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_286",
    "title": "送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "庭",
      "取",
      "龙",
      "报",
      "国"
    ],
    "meaning": "送别赵都督，赞美他为国出征、攻取敌庭的壮志，鄙视老死窗下的书生。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_287",
    "title": "出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "未",
      "金",
      "干",
      "里",
      "匣",
      "刀",
      "血"
    ],
    "meaning": "描绘了战后的场景，战马刚换上新鞍，战鼓声犹在，宝刀血迹未干。",
    "emotion": "表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_288",
    "title": "少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "杀",
      "纷",
      "射",
      "纷",
      "于",
      "单",
      "五"
    ],
    "meaning": "赞美少年英雄武艺高强，一人能抵挡千军万马，射杀敌军首领。",
    "emotion": "充满了勇武无敌、建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_289",
    "title": "关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "万",
      "几",
      "里",
      "长",
      "风"
    ],
    "meaning": "描绘了边塞的壮阔与战争的残酷，明月长风，勾起将士的思乡之情与报国之志。",
    "emotion": "抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_290",
    "title": "豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "扫",
      "君",
      "顽",
      "凶",
      "为"
    ],
    "meaning": "描绘了战争的残酷与百姓的离别之苦，但将士们为了君王和国家，不惜牺牲生命，扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_291",
    "title": "咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "长",
      "缨",
      "气",
      "冲",
      "猛"
    ],
    "meaning": "歌颂了荆轲刺秦王的英勇壮举，描绘了他易水诀别、慷慨赴死的英雄形象。",
    "emotion": "抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_292",
    "title": "蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "死",
      "亡",
      "姓",
      "万",
      "以"
    ],
    "meaning": "揭露了军阀混战的残酷现实，百姓大量死亡，田野白骨累累。",
    "emotion": "抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_293",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "若",
      "邻",
      "比",
      "天",
      "涯"
    ],
    "meaning": "三秦之地护卫着长安城，透过风烟遥望蜀州的五津。与你离别时心情相同，我们都是远离家乡做官的人。只要四海之内有知心朋友，即使远在天边也像近在眼前。不要在分别的路口，像小儿女一样哭湿衣巾。",
    "emotion": "表达了豁达的送别之情，展现了超越距离的深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_294",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜",
    "scrambledWords": [
      "日",
      "海",
      "生",
      "夜",
      "残"
    ],
    "meaning": "旅途在青山之外，我乘船在碧绿的江水前行。潮水涨满，两岸之间水面宽阔，顺风行船，船帆高悬。夜幕还未褪尽，旭日已从海上冉冉升起；旧年尚未逝去，江上已呈露春意。我的家书应该送到哪里呢？希望北归的大雁捎到洛阳去。",
    "emotion": "抒发了旅途中的思乡之情，蕴含着对时光流逝、新旧交替的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_295",
    "title": "使至塞上",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "单车欲问边，属国过居延。征蓬出汉塞，归雁入胡天。大漠孤烟直，长河落日圆。萧关逢候骑，都护在燕然。",
    "puzzleSentence": "大漠孤烟直",
    "scrambledWords": [
      "孤",
      "漠",
      "直",
      "烟",
      "大"
    ],
    "meaning": "轻车简从将要去慰问边关，路经的属国已过居延。像随风而去的蓬草一样出临边塞，像振翅北飞的归雁一样进入胡天。浩瀚沙漠中孤烟直上，无尽黄河上落日浑圆。到萧关遇到侦候骑士，告诉我都护已在燕然。",
    "emotion": "描绘了边塞的雄浑壮阔，表达了诗人漂泊天涯的悲壮情怀和对边关将士的赞美 闻王昌龄左迁龙标遥有此寄",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_296",
    "title": "登飞来峰",
    "author": "王安石",
    "dynasty": "宋",
    "fullText": "飞来山上千寻塔，闻说鸡鸣见日升。不畏浮云遮望眼，自缘身在最高层。",
    "puzzleSentence": "不畏浮云遮望眼",
    "scrambledWords": [
      "浮",
      "云",
      "不",
      "眼",
      "畏",
      "望",
      "遮"
    ],
    "meaning": "飞来峰顶有座高耸入云的塔，听说鸡鸣时分可以看见旭日升起。不怕层层浮云遮住我那远眺的视野，只因为我站在飞来峰顶，登高望远心胸宽广。",
    "emotion": "表现了诗人高瞻远瞩、不畏艰难、立志革新的政治抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_297",
    "title": "游山西村",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "莫笑农家腊酒浑，丰年留客足鸡豚。山重水复疑无路，柳暗花明又一村。箫鼓追随春社近，衣冠简朴古风存。从今若许闲乘月，拄杖无时夜叩门。",
    "puzzleSentence": "柳暗花明又一村",
    "scrambledWords": [
      "花",
      "村",
      "又",
      "明",
      "柳",
      "一",
      "暗"
    ],
    "meaning": "不要笑农家腊月里酿的酒浑浊，丰收的年景里待客菜肴非常丰盛。山峦重叠水流曲折，正担心无路可走，柳绿花艳忽然眼前又出现一个山村。吹着箫打起鼓春社的日子已经接近，村民们衣冠简朴，古代风气仍然保存。今后如果还能乘大好月色出外闲游，我一定拄着拐杖随时来敲你的家门。",
    "emotion": "赞美了农村的自然风光和淳朴民风，表达了对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_298",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "材",
      "降",
      "一",
      "不",
      "格",
      "人",
      "拘"
    ],
    "meaning": "只有依靠风雷激荡般的巨大力量才能使中国大地焕发勃勃生机，然而社会政局毫无生气终究是一种悲哀。我奉劝上天要重新振作精神，不要拘泥一定规格以降下更多的人才。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_299",
    "title": "送友人",
    "author": "薛涛",
    "dynasty": "唐",
    "fullText": "水国蒹葭夜有霜，月寒山色共苍苍。谁言千里自今夕，离梦杳如关塞长。",
    "puzzleSentence": "离梦杳如关塞长",
    "scrambledWords": [
      "离",
      "杳",
      "长",
      "梦",
      "塞",
      "关",
      "如"
    ],
    "meaning": "水乡之夜的芦苇上凝结着白霜，月色寒冷，山色苍茫。谁说从此相隔千里？离别后的梦魂，就像关塞一样遥远漫长。",
    "emotion": "抒发了与友人离别后的无限思念与惆怅之情",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_300",
    "title": "山中",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "长江悲已滞，万里念将归。况属高风晚，山山黄叶飞。",
    "puzzleSentence": "山山黄叶飞",
    "scrambledWords": [
      "叶",
      "山",
      "飞",
      "黄",
      "山"
    ],
    "meaning": "长江滚滚，我已因思乡而滞留，万里之外，我时刻盼望回归。更何况是在秋风萧瑟的傍晚，满山遍野都是枯黄的落叶。",
    "emotion": "借秋景抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_301",
    "title": "终南别业",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "中岁颇好道，晚家南山陲。兴来每独往，胜事空自知。行到水穷处，坐看云起时。偶然值林叟，谈笑无还期。",
    "puzzleSentence": "行到水穷处",
    "scrambledWords": [
      "行",
      "穷",
      "水",
      "处",
      "到"
    ],
    "meaning": "中年以后我就很喜欢佛道，晚年隐居在终南山边。兴致来了就独自漫游，其中的快乐只有自己知道。随意而行，不知不觉走到流水的尽头，索性坐下来，看那悠闲无心的云兴起漂游。偶然遇见山林中的一位老者，就与他谈笑风生，忘了回家的时间。",
    "emotion": "表达了诗人隐居山林、超然物外的闲适与豁达心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_302",
    "title": "逢入京使",
    "author": "岑参",
    "dynasty": "唐",
    "fullText": "故园东望路漫漫，双袖龙钟泪不干。马上相逢无纸笔，凭君传语报平安。",
    "puzzleSentence": "凭君传语报平安",
    "scrambledWords": [
      "君",
      "语",
      "传",
      "平",
      "凭",
      "报",
      "安"
    ],
    "meaning": "向东遥望家乡，路途遥远，泪水沾湿了双袖，怎么也擦不干。在马上与你相遇，没有纸笔，就请你转告我的家人，说我一切平安。",
    "emotion": "抒发了诗人远涉边塞的思乡怀亲之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_303",
    "title": "月夜",
    "author": "刘方平",
    "dynasty": "唐",
    "fullText": "更深月色半人家，北斗阑干南斗斜。今夜偏知春气暖，虫声新透绿窗纱。",
    "puzzleSentence": "虫声新透绿窗纱",
    "scrambledWords": [
      "纱",
      "窗",
      "声",
      "绿",
      "新",
      "虫",
      "透"
    ],
    "meaning": "夜深了，月光只照亮了人家房屋的一半，另一半隐藏在黑暗里。北斗星倾斜了，南斗星也倾斜了。今夜才知春天的来临，因为你听那被树叶映绿的窗纱外，唧唧的虫鸣，头一遭儿传到了屋子里来了。",
    "emotion": "描绘了春夜的静谧与生机，表达了对春天到来的喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "spring"
    ]
  },
  {
    "id": "NEW_304",
    "title": "春怨",
    "author": "金昌绪",
    "dynasty": "唐",
    "fullText": "打起黄莺儿，莫教枝上啼。啼时惊妾梦，不得到辽西。",
    "puzzleSentence": "啼时惊妾梦",
    "scrambledWords": [
      "啼",
      "惊",
      "妾",
      "时",
      "梦"
    ],
    "meaning": "赶走树上的黄莺，不让它在枝头鸣叫。它的叫声会惊醒我的好梦，让我不能在梦中到辽西与亲人相见。",
    "emotion": "通过一个生活细节，表达了女子对远方征人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_305",
    "title": "官仓鼠",
    "author": "曹邺",
    "dynasty": "唐",
    "fullText": "官仓老鼠大如斗，见人开仓亦不走。健儿无粮百姓饥，谁遣朝朝入君口。",
    "puzzleSentence": "谁遣朝朝入君口",
    "scrambledWords": [
      "朝",
      "入",
      "朝",
      "谁",
      "口",
      "君",
      "遣"
    ],
    "meaning": "官府粮仓里的老鼠，个头大得像斗一样，看见人来开仓也不逃走。守卫边疆的士兵没有粮食，老百姓也在挨饿，是谁天天把粮食送到你嘴里的呢？",
    "emotion": "讽刺了贪官污吏的贪婪与无耻，表达了对百姓疾苦的同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_306",
    "title": "客至",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "舍南舍北皆春水，但见群鸥日日来。花径不曾缘客扫，蓬门今始为君开。盘飧市远无兼味，樽酒家贫只旧醅。肯与邻翁相对饮，隔篱呼取尽余杯。",
    "puzzleSentence": "蓬门今始为君开",
    "scrambledWords": [
      "君",
      "为",
      "开",
      "始",
      "门",
      "今",
      "蓬"
    ],
    "meaning": "草堂的南北涨满了春水，只见鸥群日日结队飞来。老夫不曾为客扫过花径，今天才为您扫，这柴门不曾为客开过，今天为您打开。离市太远盘中没好菜肴，家底太薄只有陈酒招待。若肯邀请隔壁的老翁一同对饮，隔着篱笆唤来喝尽余杯！",
    "emotion": "描绘了待客的场景，表达了诗人质朴真诚的待客之情和闲适的生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_307",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草树知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "惟",
      "天",
      "雪",
      "作",
      "解",
      "飞",
      "漫"
    ],
    "meaning": "花草树木知道春天即将归去，都想留住春天的脚步，纷纷争奇斗艳。就连那没有美丽颜色的杨花和榆钱也不甘寂寞，随风起舞，化作漫天飞雪。",
    "emotion": "描绘了晚春的繁丽景色，表达了诗人珍惜光阴、不失时机的人生态度",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_308",
    "title": "秋词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "自古逢秋悲寂寥，我言秋日胜春朝。晴空一鹤排云上，便引诗情到碧霄。",
    "puzzleSentence": "我言秋日胜春朝",
    "scrambledWords": [
      "我",
      "朝",
      "秋",
      "日",
      "春",
      "言",
      "胜"
    ],
    "meaning": "自古以来，骚人墨客都悲叹秋天萧条、凄凉、空旷。我却说秋天远远胜过春天。秋日晴空万里，一只仙鹤排开云层扶摇直上，便引发我的诗情飞上云霄。",
    "emotion": "一反悲秋的传统，表达了诗人豁达乐观、积极向上的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_309",
    "title": "竹枝词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "杨柳青青江水平，闻郎江上唱歌声。东边日出西边雨，道是无晴却有晴。",
    "puzzleSentence": "道是无晴却有晴",
    "scrambledWords": [
      "是",
      "道",
      "却",
      "晴",
      "有",
      "无",
      "晴"
    ],
    "meaning": "江边的杨柳青青，江水碧绿平静，忽然听到江面上情郎唱歌的声音。东边出着太阳，西边还下着雨，说是没有晴天吧，却还有晴的地方。",
    "emotion": "以谐音双关的手法，生动描绘了初恋少女微妙的情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "rain"
    ]
  },
  {
    "id": "NEW_310",
    "title": "题都城南庄",
    "author": "崔护",
    "dynasty": "唐",
    "fullText": "去年今日此门中，人面桃花相映红。人面不知何处去，桃花依旧笑春风。",
    "puzzleSentence": "人面不知何处去",
    "scrambledWords": [
      "知",
      "何",
      "面",
      "处",
      "人",
      "不",
      "去"
    ],
    "meaning": "去年的今天，就在这扇门里，姑娘的脸庞与盛开的桃花相互映衬，格外红润。今天再来这里，姑娘不知去向何处，只有桃花依旧，含笑怒放春风之中。",
    "emotion": "表达了诗人对美好往事的追忆和物是人非的怅惘",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_311",
    "title": "金谷园",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "繁华事散逐香尘，流水无情草自春。日暮东风怨啼鸟，落花犹似坠楼人。",
    "puzzleSentence": "落花犹似坠楼人",
    "scrambledWords": [
      "落",
      "犹",
      "花",
      "人",
      "似",
      "坠",
      "楼"
    ],
    "meaning": "繁华往事，已随沉香烟尘消散无存；流水无情，芳草却依旧年年逢春。黄昏时分，东风中传来鸟儿哀怨的啼叫，那飘落的花瓣，就像当年坠楼而死的绿珠。",
    "emotion": "凭吊古迹，抒发了对历史变迁、红颜薄命的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_312",
    "title": "寄人",
    "author": "张泌",
    "dynasty": "唐",
    "fullText": "别梦依依到谢家，小廊回合曲阑斜。多情只有春庭月，犹为离人照落花。",
    "puzzleSentence": "犹为离人照落花",
    "scrambledWords": [
      "落",
      "犹",
      "离",
      "人",
      "为",
      "照",
      "花"
    ],
    "meaning": "别后思念深深，经常梦到你家。院中风景依旧，小廊曲阑仍在。只有天上春月最是多情，还为离人照着庭院落花。",
    "emotion": "表达了诗人对昔日恋人的深切思念和无法相见的惆怅",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_313",
    "title": "杂诗",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "君自故乡来，应知故乡事。来日绮窗前，寒梅著花未？",
    "puzzleSentence": "寒梅著花未",
    "scrambledWords": [
      "寒",
      "梅",
      "未",
      "花",
      "著"
    ],
    "meaning": "您是刚从我们家乡来的，一定了解家乡的人情世态。请问您来的时候，我家雕画花纹的窗户前，那一株腊梅花开了没有？",
    "emotion": "以家常问话的形式，表达了诗人对故乡和亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower"
    ]
  },
  {
    "id": "NEW_314",
    "title": "山中留客",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "山光物态弄春晖，莫为轻阴便拟归。纵使晴明无雨色，入云深处亦沾衣。",
    "puzzleSentence": "入云深处亦沾衣",
    "scrambledWords": [
      "深",
      "亦",
      "处",
      "入",
      "云",
      "衣",
      "沾"
    ],
    "meaning": "山中的景色沐浴着春天的阳光，不要因为只是微微的阴天就打算回家。即使天气晴朗并无下雨的可能，走到云雾深处，露水也会打湿你的衣服。",
    "emotion": "表达了诗人对自然美景的热爱，以及希望友人留下共赏美景的真挚情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_315",
    "title": "桃花溪",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "隐隐飞桥隔野烟，石矶西畔问渔船。桃花尽日随流水，洞在清溪何处边。",
    "puzzleSentence": "洞在清溪何处边",
    "scrambledWords": [
      "处",
      "边",
      "清",
      "溪",
      "洞",
      "在",
      "何"
    ],
    "meaning": "一座高桥隔着云烟出现，在岩石的西畔询问渔船。桃花整天随着流水流淌，桃源洞口在清溪的哪边？",
    "emotion": "借景抒情，表达了诗人对世外桃源的向往和对理想境界的追求",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_316",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "婿",
      "悔",
      "夫",
      "侯",
      "教",
      "封",
      "觅"
    ],
    "meaning": "闺中少妇未曾有过相思离别之愁，在明媚的春日，她精心妆饰，登上高楼。忽然看到路边的杨柳春色，惆怅之情涌上心头。她后悔当初不该让丈夫从军边塞，建功封侯。",
    "emotion": "刻画了少妇从欢快到悔恨的心理变化，表达了对战争的厌弃和对团圆的渴望",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_317",
    "title": "采莲曲",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "有",
      "闻",
      "来",
      "觉",
      "人",
      "歌",
      "始"
    ],
    "meaning": "采莲少女的绿罗裙融入到田田荷叶中，仿佛一色，少女的脸庞掩映在盛开的荷花间，相互映照。混入莲池中不见了踪影，听到歌声四起才觉察到有人前来。",
    "emotion": "描绘了江南采莲的生动画面，赞美了采莲女的美丽与活泼",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_318",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "楼",
      "兰",
      "还",
      "终",
      "不",
      "不",
      "破"
    ],
    "meaning": "青海湖上乌云密布，连绵雪山一片黯淡。边塞古城，玉门雄关，远隔千里，遥遥相望。守边将士，身经百战，铠甲磨穿，壮志不灭，不打败进犯之敌，誓不返回家乡。",
    "emotion": "表现了将士们誓死保卫边疆的英雄气概和爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_319",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "月是故乡明",
    "scrambledWords": [
      "故",
      "月",
      "明",
      "乡",
      "是"
    ],
    "meaning": "戍楼上的更鼓声隔断了行人，边塞的秋天里，一只孤雁在鸣叫。从今夜就进入了白露节气，月亮还是故乡的最明亮。有兄弟却都分散了，没有家无法探问生死。寄往洛阳城的家书常常不能送到，何况战乱频繁还没有停止。",
    "emotion": "抒发了诗人对亲人的思念和对战争的忧虑",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_320",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "憎",
      "达",
      "文",
      "命",
      "章"
    ],
    "meaning": "凉风飕飕从天边刮起，不知你心境如何。鸿雁啊，你何时才能飞到？江湖之上，秋水多风波。文才出众者总是命途多舛，山精水怪喜食人之过失。你应该与屈原共同诉说冤屈，投诗赠向汨罗江。",
    "emotion": "表达了诗人对李白深切的牵挂、同情和敬佩",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_321",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "天地一沙鸥",
    "scrambledWords": [
      "地",
      "一",
      "鸥",
      "天",
      "沙"
    ],
    "meaning": "微风吹拂着江岸的细草，那立着高高桅杆的小船在夜里孤零地停泊着。星星垂在天边，平野显得宽阔；月光随波涌动，大江滚滚东流。我难道是因为文章而著名吗？年老病多也应该休官了。自己到处漂泊像什么呢？就像天地间的一只孤零零的沙鸥。",
    "emotion": "抒发了诗人晚年漂泊无依、孤独寂寞的悲愤之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_322",
    "title": "登楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "花近高楼伤客心，万方多难此登临。锦江春色来天地，玉垒浮云变古今。北极朝廷终不改，西山寇盗莫相侵。可怜后主还祠庙，日暮聊为梁甫吟。",
    "puzzleSentence": "玉垒浮云变古今",
    "scrambledWords": [
      "变",
      "浮",
      "古",
      "云",
      "玉",
      "垒",
      "今"
    ],
    "meaning": "登上高楼，繁花触目，却叫人黯然伤神，在这万方多难的时候，我独自登临。锦江的春色从天地边际迎面扑来，玉垒山的浮云变幻莫测从古到今。大唐的朝廷真像北极星不可动摇，吐蕃夷狄莫再前来骚扰徒劳入侵。可叹刘后主那么昏庸还立祠庙，日暮时分我要学孔明聊作梁甫吟。",
    "emotion": "抒发了诗人对国家灾难的深重忧思和自己报国无门的无限感伤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_323",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "江",
      "清",
      "近",
      "人",
      "月"
    ],
    "meaning": "把小船停靠在烟雾迷蒙的小洲，日暮时分新愁又涌上客子心头。旷野无边无际远天比树还低沉，江水清清明月来和人相亲相近。",
    "emotion": "抒发了诗人羁旅漂泊的孤独与愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_324",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "麻",
      "话",
      "把",
      "桑",
      "酒"
    ],
    "meaning": "老朋友预备丰盛的饭菜，邀请我到他好客的农家。翠绿的树林围绕着村落，苍青的山峦在城外横卧。推开窗户面对谷场菜园，手举酒杯闲谈庄稼情况。等到九九重阳节到来时，再请君来这里观赏菊花。",
    "emotion": "描绘了田园风光的美好和农家生活的淳朴，表达了诗人对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_325",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "论",
      "还",
      "缨",
      "长",
      "欲",
      "请",
      "功"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_326",
    "title": "终南山",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "太乙近天都，连山接海隅。白云回望合，青霭入看无。分野中峰变，阴晴众壑殊。欲投人处宿，隔水问樵夫。",
    "puzzleSentence": "阴晴众壑殊",
    "scrambledWords": [
      "殊",
      "阴",
      "晴",
      "众",
      "壑"
    ],
    "meaning": "巍巍的终南山临近天际，山峦连绵不断，一直延伸到海边。回望山下，白云聚拢，青色的烟雾，走进一看却又消失不见。终南山的主峰划分了不同的星空区域，各个山谷的天气阴晴也各不相同。我想找个人家投宿，隔着溪水向樵夫询问。",
    "emotion": "描绘了终南山的雄伟壮丽，表达了诗人对自然美景的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_327",
    "title": "新晴野望",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新晴原野旷，极目无氛垢。郭门临渡头，村树连溪口。白水明田外，碧峰出山后。农月无闲人，倾家事南亩。",
    "puzzleSentence": "白水明田外",
    "scrambledWords": [
      "白",
      "田",
      "外",
      "明",
      "水"
    ],
    "meaning": "雨后初晴，原野显得格外空旷开阔，放眼望去，空气里没有一点尘埃。城门外的河边有一个渡口，村子里的树木一直延伸到溪水的入口。银白色的河水在田野外闪闪发光，青翠的山峰从山后耸立出来。农忙时节没有空闲的人，全家都在田间劳作。",
    "emotion": "描绘了雨后初晴的田园风光，表达了诗人对田园生活的热爱和对农民辛勤劳作的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_328",
    "title": "秋夜寄邱二十二员外",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "怀君属秋夜，散步咏凉天。空山松子落，幽人应未眠。",
    "puzzleSentence": "幽人应未眠",
    "scrambledWords": [
      "应",
      "未",
      "人",
      "眠",
      "幽"
    ],
    "meaning": "在这秋夜我心中怀念着你，一边散步一边咏叹这初凉的天气。寂静的山中传来松子落地的声音，我想你应该也还没有入睡，在思念友人吧。",
    "emotion": "表达了诗人对友人的深切思念，意境清幽，情韵悠长",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_329",
    "title": "简卢陟",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "可怜白雪曲，未遇知音人。恓惶戎旅下，蹉跎淮海滨。涧树含朝雨，山鸟哢馀春。我有一瓢酒，可以慰风尘。",
    "puzzleSentence": "可以慰风尘",
    "scrambledWords": [
      "慰",
      "风",
      "尘",
      "可",
      "以"
    ],
    "meaning": "可惜这高雅的《白雪》古曲，没有遇到欣赏它的知音。我因为军事而忙碌不安，失意潦倒在淮海边。山涧的树木还带着清晨的雨水，山中的鸟儿在暮春时节鸣叫。我有一瓢酒，可以用来慰藉这奔波的旅途和疲惫的心灵。",
    "emotion": "抒发了诗人怀才不遇的愤懑和对友人的慰藉之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_330",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "心",
      "对",
      "月",
      "明",
      "万",
      "归",
      "里"
    ],
    "meaning": "云开雾散，可以远远望见汉阳城，孤舟漂荡，还要一日行程。商人白天睡觉，知道江上风平浪静，船夫夜晚说话，感觉潮水已涨。在三湘秋色中，我愁白了双鬓，对着明月，我归心似箭。家乡的产业已随战乱丧失殆尽，哪堪再听江上这征战的鼓声。",
    "emotion": "抒发了诗人的思乡之情和对战争的厌恶",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_331",
    "title": "春思",
    "author": "皇甫冉",
    "dynasty": "唐",
    "fullText": "莺啼燕语报新年，马邑龙堆路几千。家住层城临汉苑，心随明月到胡天。机中锦字论长恨，楼上花枝笑独眠。为问元戎窦车骑，何时返旆勒燕然。",
    "puzzleSentence": "心随明月到胡天",
    "scrambledWords": [
      "到",
      "月",
      "明",
      "随",
      "天",
      "胡",
      "心"
    ],
    "meaning": "莺歌燕语预报了新年的到来，可你远在马邑龙堆，路途遥远。我家住在京城，临近汉宫，我的心却追随着明月，飞到了边塞。织机上的锦字诉说着无尽的长恨，楼上的花枝仿佛在嘲笑我独自睡眠。请问大将军窦宪，何时才能班师回朝，刻石记功于燕然山？",
    "emotion": "表达了闺中少妇对远在边疆的丈夫的深切思念和对和平的渴望",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_332",
    "title": "春雪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新年都未有芳华，二月初惊见草芽。白雪却嫌春色晚，故穿庭树作飞花。",
    "puzzleSentence": "故穿庭树作飞花",
    "scrambledWords": [
      "作",
      "飞",
      "庭",
      "穿",
      "故",
      "树",
      "花"
    ],
    "meaning": "新年都已来到，但还看不到芬芳的鲜花，到二月，才惊喜地发现有小草冒出了新芽。白雪也嫌春色来得太晚了，所以有意化作花儿在庭院树间穿飞。",
    "emotion": "表达了诗人对春天到来的期盼和喜悦之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_333",
    "title": "问刘十九",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "绿蚁新醅酒，红泥小火炉。晚来天欲雪，能饮一杯无？",
    "puzzleSentence": "能饮一杯无",
    "scrambledWords": [
      "杯",
      "能",
      "饮",
      "一",
      "无"
    ],
    "meaning": "新酿的米酒，色绿香浓；红泥烧的小火炉，温润可人。天色阴沉，看样子晚上即将要下雪，能否留下与我共饮一杯？",
    "emotion": "描绘了一个温馨的生活场景，表达了诗人对友人的真挚情谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_334",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "钩",
      "带",
      "儿",
      "吴",
      "何",
      "男",
      "不"
    ],
    "meaning": "男子汉大丈夫为什么不腰带吴钩，去收复那被藩镇割据的关塞河山五十州呢？请你暂且登上那凌烟阁去看一看，又有哪一个书生曾被封为食邑万户的列侯？",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_335",
    "title": "贾生",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "宣室求贤访逐臣，贾生才调更无伦。可怜夜半虚前席，不问苍生问鬼神。",
    "puzzleSentence": "不问苍生问鬼神",
    "scrambledWords": [
      "生",
      "不",
      "问",
      "神",
      "苍",
      "鬼",
      "问"
    ],
    "meaning": "汉文帝在宣室中寻求贤才，询问被贬的臣子，贾谊的才华更是无人能比。可惜文帝半夜移膝靠近贾谊听讲，不问百姓苍生之事，只问鬼神迷信之事。",
    "emotion": "借古讽今，表达了诗人对统治者不重视人才、不关心民生的批判",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_336",
    "title": "无题·飒飒东风细雨来",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "飒飒东风细雨来，芙蓉塘外有轻雷。金蟾啮锁烧香入，玉虎牵丝汲井回。贾氏窥帘韩掾少，宓妃留枕魏王才。春心莫共花争发，一寸相思一寸灰。",
    "puzzleSentence": "一寸相思一寸灰",
    "scrambledWords": [
      "思",
      "一",
      "寸",
      "寸",
      "一",
      "相",
      "灰"
    ],
    "meaning": "东风飒飒，阵阵细雨随风飘散，荷花塘外传来了声声轻雷。金蟾状的香炉锁钮虽紧，香气仍能从中透出，玉虎形的辘轳可以牵引井绳，把井水汲取回来。贾氏窥帘，是因为韩寿年少英俊，宓妃留枕，是因为曹植才高八斗。向往美好爱情的心啊，不要同春花争荣竞发，一寸寸相思，都化作了寸寸灰烬。",
    "emotion": "抒发了诗人对爱情的执着追求和无望的悲哀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_337",
    "title": "赠别·其一",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "娉娉袅袅十三余，豆蔻梢头二月初。春风十里扬州路，卷上珠帘总不如。",
    "puzzleSentence": "卷上珠帘总不如",
    "scrambledWords": [
      "总",
      "不",
      "卷",
      "珠",
      "如",
      "帘",
      "上"
    ],
    "meaning": "姿态美好举止轻盈正是十三年华，活像二月初含苞待放的一朵豆蔻花。看遍扬州城十里长街的青春佳丽，卷起珠帘卖俏粉黛，没有一个比得上她。",
    "emotion": "赞美了少女的美丽动人，表达了诗人的爱慕之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_338",
    "title": "咸阳城东楼",
    "author": "许浑",
    "dynasty": "唐",
    "fullText": "一上高城万里愁，蒹葭杨柳似汀洲。溪云初起日沉阁，山雨欲来风满楼。鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。行人莫问当年事，故国东来渭水流。",
    "puzzleSentence": "山雨欲来风满楼",
    "scrambledWords": [
      "雨",
      "欲",
      "满",
      "风",
      "山",
      "来",
      "楼"
    ],
    "meaning": "登上百尺高楼，引我万里乡愁。芦苇杨柳丛生，好似家乡沙洲。乌云刚刚浮起在溪水边上，夕阳已经沉落楼阁后面。山雨即将来临，满楼风声飒飒。秦汉宫苑，一片荒凉。鸟儿落入乱草之中，秋蝉鸣叫枯黄叶间。来往的过客不要问从前的事，只有渭水一如既往地向东流。",
    "emotion": "抒发了诗人对历史变迁、国家衰败的无限感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_339",
    "title": "商山早行",
    "author": "温庭筠",
    "dynasty": "唐",
    "fullText": "晨起动征铎，客行悲故乡。鸡声茅店月，人迹板桥霜。槲叶落山路，枳花明驿墙。因思杜陵梦，凫雁满回塘。",
    "puzzleSentence": "鸡声茅店月",
    "scrambledWords": [
      "声",
      "茅",
      "鸡",
      "店",
      "月"
    ],
    "meaning": "黎明起床，车马的铃铎已震动；一路远行，游子悲思故乡。鸡声嘹亮，茅草店沐浴着晓月的余晖；板桥弥漫清霜，留下一行行先行客人的足迹。枯败的槲叶，落满了荒山的野路；淡白的枳花，鲜艳地开放在驿站的泥墙边。因而想起昨夜梦见杜陵的美好情景，一群群鸭和鹅，正嬉戏在岸边弯曲的湖塘里。",
    "emotion": "抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_340",
    "title": "贫女",
    "author": "秦韬玉",
    "dynasty": "唐",
    "fullText": "蓬门未识绮罗香，拟托良媒益自伤。谁爱风流高格调，共怜时世俭梳妆。敢将十指夸针巧，不把双眉斗画长。苦恨年年压金线，为他人作嫁衣裳。",
    "puzzleSentence": "为他人作嫁衣裳",
    "scrambledWords": [
      "为",
      "嫁",
      "衣",
      "作",
      "人",
      "他",
      "裳"
    ],
    "meaning": "贫家的女儿不识绮罗的芳香，想托个良媒说亲更感到悲伤。谁能爱我高尚的品格和情调，却都喜欢时下正流行的俭妆。敢夸十指灵巧针线做得精美，决不天天描眉与别人斗长。深恨年年手里拿着金线刺绣，都是替富人家小姐做嫁衣裳。",
    "emotion": "抒发了贫女的身世之悲，也表达了诗人怀才不遇的愤慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_341",
    "title": "渔翁",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "渔翁夜傍西岩宿，晓汲清湘燃楚竹。烟销日出不见人，欸乃一声山水绿。回看天际下中流，岩上无心云相逐。",
    "puzzleSentence": "欸乃一声山水绿",
    "scrambledWords": [
      "绿",
      "乃",
      "一",
      "声",
      "水",
      "山",
      "欸"
    ],
    "meaning": "渔翁晚上靠着西山歇宿，早上汲取清澈的湘江水，以楚竹为柴做饭。太阳出来云雾散尽不见人影，摇橹的声音从碧绿的山水中传出。回头望去渔舟已在天边向下漂流，山上的白云正在随意飘浮，相互追逐。",
    "emotion": "表达了诗人寄情山水、向往自由的心境，也暗含了孤寂的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_342",
    "title": "1. 从军行·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "烽火城西百尺楼，黄昏独上海风秋。更吹羌笛关山月，无那金闺万里愁。",
    "puzzleSentence": "无那金闺万里愁",
    "scrambledWords": [
      "无",
      "金",
      "万",
      "闺",
      "里",
      "愁",
      "那"
    ],
    "meaning": "烽火城西的百尺高楼，黄昏时分独自登上，海风带来阵阵秋意。又吹起羌笛《关山月》，无奈万里之外的闺中妻子，也在为我忧愁。",
    "emotion": "抒发戍边将士的思乡之情与报国壮志交织的复杂心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_343",
    "title": "2. 从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "高",
      "城",
      "照",
      "月",
      "秋",
      "长",
      "高"
    ],
    "meaning": "随着琵琶起舞，换上新的乐曲，却总离不开关山别离的旧情。边地的愁绪纷乱，听也听不尽，只有一轮高高的秋月，照耀着万里长城。",
    "emotion": "借边塞秋景，抒发将士久戍不归的愁绪与保家卫国的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_344",
    "title": "3. 从军行·其三",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "关城榆叶早疏黄，日暮云沙古战场。表请回军掩尘骨，莫教兵士哭龙荒。",
    "puzzleSentence": "莫教兵士哭龙荒",
    "scrambledWords": [
      "教",
      "龙",
      "荒",
      "兵",
      "哭",
      "莫",
      "士"
    ],
    "meaning": "关城的榆叶早已稀疏枯黄，黄昏时分，云沙弥漫的古战场。上表请求回军，掩埋将士的遗骨，不要让士兵在荒凉的龙荒之地哭泣。",
    "emotion": "表达了对将士的体恤与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_345",
    "title": "4. 从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "浑",
      "报",
      "已",
      "生",
      "擒",
      "吐",
      "谷"
    ],
    "meaning": "大漠之中，狂风卷沙，天色昏暗，战士们半卷着红旗，冲出军营大门。先头部队昨夜在洮河北岸激战，已经传来生擒敌首吐谷浑的捷报。",
    "emotion": "描绘了边塞战争的胜利场景，洋溢着豪迈的胜利喜悦与报国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_346",
    "title": "5. 塞下曲·其一",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "鹫翎金仆姑，燕尾绣蝥弧。独立扬新令，千营共一呼。",
    "puzzleSentence": "千营共一呼",
    "scrambledWords": [
      "呼",
      "一",
      "共",
      "营",
      "千"
    ],
    "meaning": "用鹫鸟羽毛装饰的金仆姑箭，燕尾形的绣蝥弧大旗。将军独立高岗，发布新的号令，千万个军营的士兵齐声呐喊响应。",
    "emotion": "刻画了将军的威严与军队的士气，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_347",
    "title": "6. 塞下曲·其二",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "林暗草惊风，将军夜引弓。平明寻白羽，没在石棱中。",
    "puzzleSentence": "没在石棱中",
    "scrambledWords": [
      "没",
      "棱",
      "在",
      "石",
      "中"
    ],
    "meaning": "昏暗的树林里，草突然被风吹动，将军以为有虎，连夜拉弓射箭。天亮去寻找那只白羽箭，发现它深深射入了石缝之中。",
    "emotion": "赞美了将军的勇武过人，展现了非凡的英雄气概",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_348",
    "title": "7. 塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "满",
      "大",
      "刀",
      "弓",
      "雪"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜逃跑。将军正要率领轻骑兵追击，大雪纷纷扬扬，落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_349",
    "title": "8. 塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "鼓",
      "动",
      "川",
      "山",
      "雷"
    ],
    "meaning": "野外的营帐里摆开盛大的宴席，羌戎的将士们庆贺凯旋。喝醉了，穿着金甲起舞，雷鸣般的鼓声震动了山川大地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_350",
    "title": "9. 前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "贼",
      "擒",
      "王",
      "先",
      "擒"
    ],
    "meaning": "拉弓要拉最强的，用箭要用最长的。射人先要射马，擒贼先要擒住他们的首领。杀人也要有节制，各个国家都有自己的疆界。如果能够制止侵略，哪里在于多杀人呢。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_351",
    "title": "10. 望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "还",
      "请",
      "欲",
      "缨",
      "论",
      "功",
      "长"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_352",
    "title": "11. 送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "看",
      "刀",
      "取",
      "宝",
      "雄"
    ],
    "meaning": "远行的游子面对飘飞的蓬草，挥动金鞭，骑着青白相间的战马。功名要在万里之外求取，心中的万千感慨都寄托在这一杯酒中。敌人的屏障在燕支山北，我们的京城在太白山以东。不要为离别惆怅，请看我手中宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_353",
    "title": "12. 蓟中作",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "策马自沙漠，长驱登塞垣。边城何萧条，白日黄云昏。一到征战处，每愁胡虏翻。岂无安边书，诸将已承恩。惆怅孙吴事，归来独闭门。",
    "puzzleSentence": "诸将已承恩",
    "scrambledWords": [
      "承",
      "已",
      "诸",
      "将",
      "恩"
    ],
    "meaning": "策马从沙漠而来，长驱直入登上边塞的城墙。边城是何等萧条，白日昏暗，黄云弥漫。一到这征战之地，常常为胡虏的叛乱而忧愁。难道没有安定边疆的策略，只是那些将领已经蒙受皇恩。我为孙吴兵法无用武之地而惆怅，归来后独自闭门不出。",
    "emotion": "抒发了报国无门的愤懑与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_354",
    "title": "13. 营州歌",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "营州少年厌原野，狐裘蒙茸猎城下。虏酒千钟不醉人，胡儿十岁能骑马。",
    "puzzleSentence": "胡儿十岁能骑马",
    "scrambledWords": [
      "能",
      "骑",
      "岁",
      "马",
      "胡",
      "十",
      "儿"
    ],
    "meaning": "营州的少年习惯了原野生活，穿着毛茸茸的狐皮袍子，在城下打猎。他们喝上千杯虏酒也不会醉，胡地的孩子十岁就能骑马。",
    "emotion": "描绘了边塞少年的勇武豪迈，充满异域风情与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_355",
    "title": "14. 送白少府送兵之陇右",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "践更登陇首，远别指临洮。为问关山事，何如州县劳。军容随赤羽，树色引青袍。谁断单于臂，今年太白高。",
    "puzzleSentence": "谁断单于臂",
    "scrambledWords": [
      "臂",
      "单",
      "于",
      "谁",
      "断"
    ],
    "meaning": "轮换服役登上陇首，远别家乡指向临洮。请问关山的战事，比起州县的辛劳如何。军队的容光随着红色的旗帜，树木的颜色引着青色的官袍。谁能斩断单于的臂膀，今年太白星高悬，预示着战事胜利。",
    "emotion": "表达了对将士的祝愿与渴望平定边疆的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_356",
    "title": "15. 军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "场",
      "沙",
      "还",
      "遣",
      "莫",
      "匹",
      "马"
    ],
    "meaning": "昨夜秋风吹进汉家关塞，北方的云彩和边塞的明月布满了西山。再次催促勇猛的将领追击骄横的敌人，不要让战场上的敌人有一匹马回去。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_357",
    "title": "16. 早秋山中作",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "无才不敢累明时，思向东溪守故篱。岂厌尚平婚嫁早，却嫌陶令去官迟。草间蛩响临秋急，山里蝉声薄暮悲。寂寞柴门人不到，空林独与白云期。",
    "puzzleSentence": "空林独与白云期",
    "scrambledWords": [
      "林",
      "白",
      "期",
      "与",
      "云",
      "空",
      "独"
    ],
    "meaning": "没有才能不敢拖累圣明的时代，想向东溪去守护故园的篱笆。不是厌烦尚平婚嫁太早，却是嫌弃陶潜辞官太迟。草间的蟋蟀叫声临近秋天更加急促，山里的蝉声到了傍晚更加悲凉。寂寞的柴门没有人来，空寂的林中我独自与白云相约。",
    "emotion": "虽有归隐之意，亦暗含怀才不遇、壮志难酬的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_358",
    "title": "17. 老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。汉兵奋迅如霹雳，虏骑崩腾畏蒺藜。卫青不败由天幸，李广无功缘数奇。自从弃置便衰朽，世事蹉跎成白首。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "曾",
      "剑",
      "百",
      "一",
      "师",
      "万",
      "当"
    ],
    "meaning": "十五二十岁的少年时期，步行就能夺得胡人的战马骑乘。射杀山中的白额猛虎，怎能输给邺下的黄须儿曹彰。一身转战三千里，一把宝剑曾抵挡百万雄师。汉兵奋勇迅疾如霹雳，敌人的骑兵崩逃畏惧蒺藜。卫青不败是由于天幸，李广无功是因为命运不好。自从被弃置不用便衰老腐朽，世事蹉跎成了白发老人。",
    "emotion": "追忆老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_359",
    "title": "18. 陇西行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "十里一走马，五里一扬鞭。都护军书至，匈奴围酒泉。关山正飞雪，烽戍断无烟。",
    "puzzleSentence": "匈奴围酒泉",
    "scrambledWords": [
      "匈",
      "酒",
      "奴",
      "围",
      "泉"
    ],
    "meaning": "十里就快马加鞭，五里就扬鞭疾驰。都护的紧急军书送到，匈奴包围了酒泉。关山之上正下着大雪，烽火台的烟火也断绝了。",
    "emotion": "描绘了边塞军情紧急的场景，表现了将士传递军情、保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_360",
    "title": "19. 陇头吟",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "长安少年游侠客，夜上戍楼看太白。陇头明月迥临关，陇上行人夜吹笛。关西老将不胜愁，驻马听之双泪流。身经大小百余战，麾下偏裨万户侯。苏武才为典属国，节旄落尽海西头。",
    "puzzleSentence": "身经大小百余战",
    "scrambledWords": [
      "经",
      "身",
      "小",
      "余",
      "大",
      "百",
      "战"
    ],
    "meaning": "长安的少年是游侠之客，夜晚登上戍楼观看太白星。陇头的明月远照边关，陇上的行人夜晚吹笛。关西的老将不胜忧愁，停马倾听，双泪直流。身经大小百余次战斗，部下的偏将裨将都封了万户侯。苏武才做了个典属国，节旄都落尽在海西头。",
    "emotion": "借老将的遭遇，抒发了壮志难酬、功高不赏的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_361",
    "title": "20. 送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "取",
      "报",
      "龙",
      "庭",
      "国"
    ],
    "meaning": "天上的天官移动了将星，汉地的柳条已经发青。万里之外刁斗声声，三军将士开出井陉。忘记自身安危辞别皇宫，为了报国攻取龙庭。怎能学习那些书生之辈，在窗间老死一部经书。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_362",
    "title": "21. 出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "刀",
      "金",
      "里",
      "匣",
      "干",
      "未",
      "血"
    ],
    "meaning": "刚跨上配了白玉鞍的宝马，战斗结束后，战场上月色凄寒。城头上的战鼓声还在震荡，刀匣里的金刀血迹还未干。",
    "emotion": "描绘了战后的场景，表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_363",
    "title": "22. 少年行·其一",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新丰美酒斗十千，咸阳游侠多少年。相逢意气为君饮，系马高楼垂柳边。",
    "puzzleSentence": "相逢意气为君饮",
    "scrambledWords": [
      "相",
      "气",
      "饮",
      "君",
      "意",
      "逢",
      "为"
    ],
    "meaning": "新丰的美酒一斗价值十千钱，咸阳的游侠大多是少年。相逢时意气相投，为君痛饮，把马系在高楼的垂柳边。",
    "emotion": "刻画了少年游侠的豪迈不羁、重义轻利的形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_364",
    "title": "23. 少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "侠",
      "纵",
      "香",
      "闻",
      "骨",
      "犹",
      "死"
    ],
    "meaning": "出身就做了汉朝的羽林郎，最初跟随骠骑将军征战渔阳。谁知道不去边疆吃苦，纵然死去，还能闻到侠骨的芳香。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_365",
    "title": "24. 少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "纷",
      "纷",
      "五",
      "射",
      "单",
      "于",
      "杀"
    ],
    "meaning": "一个人能拉开两张雕弓，千群的敌骑在他眼中就像没有一样。斜坐在金鞍上调整白羽箭，纷纷射杀了五个单于。",
    "emotion": "赞美了少年英雄的勇武无敌，充满建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_366",
    "title": "25. 少年行·其四",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "汉家君臣欢宴终，高议云台论战功。天子临轩赐侯印，将军佩出明光宫。",
    "puzzleSentence": "将军佩出明光宫",
    "scrambledWords": [
      "佩",
      "将",
      "军",
      "宫",
      "光",
      "明",
      "出"
    ],
    "meaning": "汉家君臣的欢宴结束，在高台上议论战功。天子亲临殿前赐予侯印，将军佩带着印信走出明光宫。",
    "emotion": "描绘了将士凯旋受封的荣耀场景，洋溢着建功立业的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_367",
    "title": "26. 关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "里",
      "风",
      "万",
      "几",
      "长"
    ],
    "meaning": "明月从天山升起，出没在苍茫的云海之间。长风奔腾几万里，吹过了玉门关。汉朝军队曾在白登道上激战，胡人觊觎着青海湾。自古以来的征战之地，很少有人能活着回去。戍边的将士望着边地景色，思念家乡，大多面带愁容。故乡的高楼在这个夜晚，叹息声应该没有停歇。",
    "emotion": "描绘了边塞的壮阔与战争的残酷，抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_368",
    "title": "27. 战城南",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "去年战，桑干源；今年战，葱河道。洗兵条支海上波，放马天山雪中草。万里长征战，三军尽衰老。匈奴以杀戮为耕作，古来唯见白骨黄沙田。秦家筑城备胡处，汉家还有烽火燃。烽火燃不息，征战无已时。野战格斗死，败马号鸣向天悲。",
    "puzzleSentence": "征战无已时",
    "scrambledWords": [
      "已",
      "征",
      "战",
      "无",
      "时"
    ],
    "meaning": "去年在桑干源作战，今年在葱河道作战。在条支海的波涛中洗兵器，在天山的雪中草上放马。万里长征作战，三军将士都已衰老。匈奴以杀戮为耕作，自古以来只看见白骨黄沙田。秦朝筑城防备胡人的地方，汉朝还有烽火在燃烧。烽火燃烧不息，征战没有停止的时候。野外战斗格斗而死，战败的战马向天悲号。",
    "emotion": "揭露了战争的残酷，抒发了对和平的渴望与将士的悲壮豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_369",
    "title": "28. 白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "宝",
      "弄",
      "杯",
      "三",
      "刀"
    ],
    "meaning": "龙马有着花雪般的鬃毛，金鞍上坐着五陵的豪杰。秋霜般锋利的切玉剑，落日般明亮的明珠袍。侍奉君王斗鸡，轩车华盖是何等高大。弓箭能摧折南山的猛虎，身手能接住太行的猿猴。酒后竞相展现风采，三杯酒下肚就舞动宝刀。杀人如同剪草，与剧孟一同遨游。发愤离开函谷关，从军前往临洮。叱咤风云经历百战，匈奴全都奔逃。",
    "emotion": "刻画了一位武艺高强、渴望建功立业的侠客形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_370",
    "title": "29. 塞下曲·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "五月天山雪，无花只有寒。笛中闻折柳，春色未曾看。晓战随金鼓，宵眠抱玉鞍。愿将腰下剑，直为斩楼兰。",
    "puzzleSentence": "直为斩楼兰",
    "scrambledWords": [
      "直",
      "为",
      "兰",
      "楼",
      "斩"
    ],
    "meaning": "五月的天山仍有积雪，没有鲜花只有严寒。笛声中听到《折杨柳》的曲调，却从未见过春色。清晨作战随着金鼓，夜晚睡眠抱着玉鞍。愿用腰下的宝剑，径直为了斩杀楼兰王。",
    "emotion": "表现了将士不畏严寒、奋勇杀敌、报效国家的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_371",
    "title": "30. 塞下曲·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天兵下北荒，胡马欲南饮。横戈从百战，直为衔恩甚。握雪海上餐，拂沙陇头寝。何当破月氏，然后方高枕。",
    "puzzleSentence": "何当破月氏",
    "scrambledWords": [
      "何",
      "月",
      "当",
      "破",
      "氏"
    ],
    "meaning": "天朝的军队开赴北方荒原，胡人的战马想向南饮水。横持戈矛随从百战，只是为了报答深厚的皇恩。握雪在海上就餐，拂去沙粒在陇头睡眠。何时才能攻破月氏，然后方才可以高枕无忧。",
    "emotion": "抒发了将士渴望平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_372",
    "title": "31. 塞下曲·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "骏马似风飙，鸣鞭出渭桥。弯弓辞汉月，插羽破天骄。阵解星芒尽，营空海雾消。功成画麟阁，独有霍嫖姚。",
    "puzzleSentence": "功成画麟阁",
    "scrambledWords": [
      "阁",
      "麟",
      "功",
      "成",
      "画"
    ],
    "meaning": "骏马像狂风一样，挥动马鞭驶出渭桥。弯弓辞别汉家明月，插上羽箭攻破天之骄子的敌军。战阵解散，星芒消失，军营空寂，海雾消散。功成之后画像在麟阁，只有嫖姚校尉霍去病。",
    "emotion": "赞美了将士的英勇善战与建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_373",
    "title": "32. 塞下曲·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "塞虏乘秋下，天兵出汉家。将军分虎竹，战士卧龙沙。边月随弓影，胡霜拂剑花。玉关殊未入，少妇莫长嗟。",
    "puzzleSentence": "胡霜拂剑花",
    "scrambledWords": [
      "霜",
      "剑",
      "花",
      "拂",
      "胡"
    ],
    "meaning": "边塞的敌人趁着秋天南下，天朝的军队从汉家出发。将军分领兵符，战士卧宿在龙沙。边地的明月随着弓影，胡地的寒霜拂过剑花。玉门关还没有进入，少妇不要长久叹息。",
    "emotion": "描绘了边塞战争的场景，表现了将士的英勇与壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "autumn"
    ]
  },
  {
    "id": "NEW_374",
    "title": "33. 胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "白",
      "可",
      "入",
      "摧",
      "敌",
      "太",
      "月"
    ],
    "meaning": "严寒的风吹霜，海上的草木凋零，筋骨精壮的胡马十分骄横。汉家的战士三十万，将军兼领如同嫖姚校尉霍去病。流星般的白羽箭插在腰间，秋莲般的剑花光芒出匣。天朝的军队照雪开下玉门关，敌人的箭像沙子一样射向金甲。云龙风虎全都交相回旋，太白星侵入月亮，敌人可以被摧毁。",
    "emotion": "描绘了一场壮阔的战争场面，抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_375",
    "title": "34. 送梁公昌从信安王北征",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "入幕推英选，捐书事远戎。高谈百战术，郁作万夫雄。起舞莲花剑，行歌明月弓。将飞天地阵，兵出塞垣通。祖席留丹景，征麾拂彩虹。旋应献凯入，麟阁伫深功。",
    "puzzleSentence": "郁作万夫雄",
    "scrambledWords": [
      "郁",
      "夫",
      "万",
      "作",
      "雄"
    ],
    "meaning": "进入幕府推举英才，舍弃书本从事远方的军事。高谈各种战术，郁郁成为万夫之雄。起舞挥舞莲花剑，行歌唱咏明月弓。将要布下天地之阵，军队开出边塞相通。饯行的宴席留下红日，出征的旗帜拂过彩虹。不久就应该献捷入朝，麟阁等待着深厚的功勋。",
    "emotion": "表达了对友人的赞美与渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_376",
    "title": "35. 登邯郸洪波台置酒观发兵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "我把两赤羽，来游燕赵间。天狼正可射，感激无时闲。观兵洪波台，倚剑望玉关。请缨不系越，且向燕然山。风引龙虎旗，歌钟昔追攀。击筑落高月，投壶破愁颜。遥知百战胜，定扫鬼方还。",
    "puzzleSentence": "定扫鬼方还",
    "scrambledWords": [
      "定",
      "还",
      "扫",
      "方",
      "鬼"
    ],
    "meaning": "我手持两支赤羽箭，来游览燕赵之间。天狼星正可以射杀，心中感激没有闲暇。在洪波台观看发兵，倚着宝剑遥望玉门关。请求长缨不系住南越，暂且向燕然山进发。风吹引动龙虎旗，歌钟之声昔日追攀。击筑声落，高月当空，投壶游戏破除愁颜。遥知百战百胜，一定扫平鬼方归来。",
    "emotion": "抒发了诗人渴望投笔从戎、平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_377",
    "title": "36. 豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "为",
      "凶",
      "君",
      "顽",
      "扫"
    ],
    "meaning": "胡风吹动代地的战马，向北拥向鲁阳关。吴地的士兵映照海上的白雪，向西讨伐何时归还。半渡上辽津，黄云凄惨没有颜色。老母与儿子分别，在野草间呼天抢地。白马绕着旌旗，悲鸣着追攀。白杨在秋月中显得凄苦，早早落在豫章山。本是太平盛世的人，斩杀敌虏向来不熟练。怎能吝惜战斗而死，为君王扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_378",
    "title": "37. 咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "吴",
      "若",
      "东",
      "无",
      "志"
    ],
    "meaning": "二十岁就擅长笔墨，才华出众博览群书。著论以《过秦论》为准则，作赋以《子虚赋》为范本。边城苦于响箭的警报，羽书飞速传向京都。虽然不是披甲戴胄的武士，往日也曾阅读司马穰苴的兵书。长啸激发清风，志向好似没有东吴。铅刀贵在能一割，梦想施展美好的宏图。向左望去澄清江湘，向右盼安定羌胡。功成之后不接受爵位，长揖之后回归田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_379",
    "title": "38. 咏史·其二",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "郁郁涧底松，离离山上苗。以彼径寸茎，荫此百尺条。世胄蹑高位，英俊沉下僚。地势使之然，由来非一朝。金张藉旧业，七叶珥汉貂。冯公岂不伟，白首不见招。",
    "puzzleSentence": "英俊沉下僚",
    "scrambledWords": [
      "下",
      "俊",
      "沉",
      "僚",
      "英"
    ],
    "meaning": "茂密的涧底青松，繁茂的山上小苗。凭借那径寸的茎干，遮蔽这百尺的枝条。世家子弟登上高位，英俊之才沉沦下僚。地势使它这样，由来不是一朝一夕。金张两家凭借旧业，七代人都在汉朝佩戴貂尾。冯唐难道不伟大，头发白了也不被招用。",
    "emotion": "借咏史抒发了怀才不遇的愤懑与渴望施展抱负的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_380",
    "title": "39. 咏史·其三",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "吾希段干木，偃息藩魏君。吾慕鲁仲连，谈笑却秦军。当世贵不羁，遭难能解纷。功成耻受赏，高节卓不群。临组不肯绁，对珪宁肯分。连玺曜前庭，比之犹浮云。",
    "puzzleSentence": "谈笑却秦军",
    "scrambledWords": [
      "却",
      "笑",
      "谈",
      "秦",
      "军"
    ],
    "meaning": "我仰慕段干木，安卧就能保卫魏国君主。我羡慕鲁仲连，谈笑之间就能退却秦军。当世之人贵在不受束缚，遭遇危难能排解纠纷。功成之后以受赏为耻，高尚的节操卓越不群。面对印绶不肯系结，面对玉珪怎能肯分。连串的印玺照耀前庭，比起这些志向，它们还如同浮云。",
    "emotion": "赞美了古代高士的高风亮节，抒发了自己功成不受赏、志在天下的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_381",
    "title": "40. 咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "缨",
      "冲",
      "猛",
      "气",
      "长"
    ],
    "meaning": "燕太子丹善于养士，立志报复强大的秦国。招集百夫之良将，年底得到了荆轲。君子为知己而死，提剑离开燕京。白色的骏马在大道上嘶鸣，慷慨激昂地送我出行。雄发直指高冠，猛气冲过长缨。在易水上饮酒饯行，四座排列着群英。高渐离击打着悲怆的筑，宋意高声歌唱。萧萧的哀风逝去，淡淡的寒波产生。商音演奏更让人流涕，羽音演奏让壮士心惊。心中知道去而不归，将会留下后世的名声。登车之后何时回头，车盖飞驰进入秦庭。凌厉超越万里，曲折经过千城。地图穷尽，事情自然发生，豪主正在怔营。可惜啊剑术生疏，奇功于是不能成就。其人虽然已死，千年之后还有余情。",
    "emotion": "歌颂了荆轲刺秦王的英勇壮举，抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_382",
    "title": "41. 代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "身",
      "为",
      "死",
      "殇",
      "国"
    ],
    "meaning": "羽书从边亭升起，烽火传入咸阳。征召军队屯驻广武，分兵救援朔方。深秋时节，弓箭强劲，敌人的战阵精密且强大。天子按剑发怒，使者遥遥相望。军队像雁行一样沿着石径，像鱼贯一样度过飞梁。箫鼓之声流露出汉家的情思，旌旗铠甲覆盖着胡地的寒霜。疾风从边塞冲起，沙砾自然飘扬。马毛蜷缩如刺猬，角弓不能拉开。时局危急显现臣子的节操，世道混乱识别忠良。投身报答明主，身死成为国殇。",
    "emotion": "描绘了边塞战争的艰苦，抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_383",
    "title": "42. 拟行路难·其六",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "对案不能食，拔剑击柱长叹息。丈夫生世会几时，安能蹀躞垂羽翼。弃置罢官去，还家自休息。朝出与亲辞，暮还在亲侧。弄儿床前戏，看妇机中织。自古圣贤尽贫贱，何况我辈孤且直。",
    "puzzleSentence": "拔剑击柱长叹息",
    "scrambledWords": [
      "击",
      "剑",
      "息",
      "叹",
      "柱",
      "拔",
      "长"
    ],
    "meaning": "面对食案不能进食，拔出宝剑击柱长长叹息。大丈夫生在世上能有几时，怎能小步徘徊、垂落羽翼。弃置罢官离去，回家自己休息。早晨出去与亲人辞别，傍晚回来在亲人身边。在床前与孩子嬉戏，看妻子在机中织布。自古以来圣贤都贫贱，何况我们这些孤高且正直的人。",
    "emotion": "抒发了怀才不遇的愤懑与渴望施展抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_384",
    "title": "43. 白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "死",
      "归",
      "视",
      "忽",
      "如"
    ],
    "meaning": "白马装饰着金色的马笼头，连续轻快地向西北奔驰。请问是谁家的子弟，是幽并的游侠少年。年少时离开家乡，名声传扬到沙漠边陲。往日手持良弓，楛木箭是何等参差。拉弓射破左边的靶子，右边发射摧折月支。仰手接住飞猱，俯身射散马蹄。敏捷胜过猴猿，勇猛剽悍如同豹螭。边城多有紧急警报，敌人的骑兵数次迁移。羽书从北方传来，催马登上高堤。长驱直入践踏匈奴，向左回顾欺凌鲜卑。投身在锋刃顶端，性命怎能顾惜。父母尚且不顾，何谈儿子与妻子。名字编在壮士的名册，不能心中顾念私情。捐躯奔赴国难，看待死亡忽然如同回家。",
    "emotion": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_385",
    "title": "44. 薤露行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "惟汉廿二世，所任诚不良。沐猴而冠带，知小而谋强。犹豫不敢断，因狩执君王。白虹为贯日，己亦先受殃。贼臣持国柄，杀主灭宇京。荡覆帝基业，宗庙以燔丧。播越西迁移，号泣而且行。瞻彼洛城郭，微子为哀伤。",
    "puzzleSentence": "贼臣持国柄",
    "scrambledWords": [
      "持",
      "贼",
      "国",
      "臣",
      "柄"
    ],
    "meaning": "汉朝到了第二十二代，所任用的人实在不好。像猕猴一样戴着帽子系着腰带，智慧小而谋略强。犹豫不敢决断，趁着君主出巡而劫持君王。白虹贯穿太阳，自己也先遭受祸殃。贼臣掌握国家权柄，杀害君主毁灭京城。颠覆帝王的基业，宗庙因此焚烧丧亡。流离向西迁移，号哭着而且前行。远望那洛阳城郭，像微子一样为它哀伤。",
    "emotion": "抒发了对国家动乱的悲痛与渴望平定天下、重整乾坤的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_386",
    "title": "45. 蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "死",
      "亡",
      "万",
      "姓",
      "以"
    ],
    "meaning": "关东有仗义的人士，兴兵讨伐那些凶恶的人。最初约定在盟津会师，心意都在咸阳。军队会合但力量不齐，犹豫不前像雁行一样。权势利益使人争斗，随后还自相残杀。淮南的弟弟称号皇帝，在北方刻制玉玺。铠甲生了虮子虱子，百姓因此死亡。白骨暴露在野外，千里没有鸡鸣。百姓一百个留下一个，想到这些让人断肠。",
    "emotion": "揭露了军阀混战的残酷，抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_387",
    "title": "46. 短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "天",
      "归",
      "下",
      "心"
    ],
    "meaning": "面对美酒应当高歌，人生能有多少时光。譬如早晨的露水，逝去的日子苦于太多。慷慨激昂，忧思难以忘怀。用什么解除忧愁，只有杜康酒。青青的是你的衣领，悠悠的是我的心境。只为你的缘故，沉思吟咏到如今。鹿群呦呦鸣叫，在野外吃着艾蒿。我有尊贵的客人，弹瑟吹笙欢迎。明亮如同月亮，何时可以摘取。忧愁从心中产生，不能断绝。越过田间小路，劳驾你前来探望。久别重逢畅谈宴饮，心中怀念旧日的恩情。月光明亮星星稀少，乌鸦喜鹊向南飞。绕着树木飞了三圈，哪个树枝可以依靠。山不满足于高，海不满足于深。周公吐哺，天下人都归向我心。",
    "emotion": "抒发了诗人渴望招揽贤才、统一天下、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_388",
    "title": "47. 观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "星",
      "汉",
      "灿",
      "烂"
    ],
    "meaning": "向东登上碣石山，来观赏大海。海水多么宽阔浩荡，山岛高高地挺立在海边。树木和百草长得十分繁茂。秋风吹动树木发出悲凉的声音，海中涌着巨大的海浪。太阳和月亮的运行，好像是从这浩瀚的海洋中发出的。银河星光灿烂，好像是从这浩瀚的海洋中产生出来的。我很高兴，就用这首诗歌来表达自己内心的志向。",
    "emotion": "描绘了大海的壮阔景象，抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_389",
    "title": "48. 龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "已",
      "不",
      "壮",
      "心"
    ],
    "meaning": "神龟虽然长寿，但也有死亡的时候。腾蛇虽然能乘雾飞行，终究也会化为土灰。年老的千里马虽然伏在马槽旁，雄心壮志仍是驰骋千里。壮志凌云的人士即便到了晚年，奋发思进的心也永不止息。人寿命的长短，不只是由上天决定。只要调养好身心，就可以益寿延年。我很高兴，就用这首诗歌来表达自己内心的志向。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_390",
    "title": "49. 苦寒行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "北上太行山，艰哉何巍巍。羊肠坂诘屈，车轮为之摧。树木何萧瑟，北风声正悲。熊罴对我蹲，虎豹夹路啼。溪谷少人民，雪落何霏霏。延颈长叹息，远行多所怀。我心何怫郁，思欲一东归。水深桥梁绝，中路正徘徊。迷惑失故路，薄暮无宿栖。行行日已远，人马同时饥。担囊行取薪，斧冰持作糜。悲彼东山诗，悠悠使我哀。",
    "puzzleSentence": "艰哉何巍巍",
    "scrambledWords": [
      "艰",
      "巍",
      "何",
      "哉",
      "巍"
    ],
    "meaning": "向北登上太行山，艰难啊多么巍峨。羊肠坂曲折盘旋，车轮因此被摧毁。树木多么萧瑟，北风的声音正悲凉。熊罴对着我蹲坐，虎豹夹路啼叫。溪谷很少有人烟，雪花飘落多么纷纷。伸长脖子长长叹息，远行有很多怀念。我的心中多么愤懑，想要向东归去。水深桥梁断绝，中途正在徘徊。迷惑失去旧路，傍晚没有住宿栖息的地方。走啊走啊日子已经久远，人马同时饥饿。担着行囊去取柴薪，凿开冰块拿来做粥。悲伤那《东山》诗，悠悠让我哀伤。",
    "emotion": "描绘了行军的艰苦，抒发了诗人平定天下、不畏艰险的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_391",
    "title": "50. 却东西门行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "鸿雁出塞北，乃在无人乡。举翅万里余，行止自成行。冬节食南稻，春日复北翔。田中有转蓬，随风远飘扬。长与故根绝，万岁不相当。奈何此征夫，安得驱四方。戎马不解鞍，铠甲不离傍。冉冉老将至，何时返故乡。神龙藏深泉，猛兽步高冈。狐死归首丘，故乡安可忘。",
    "puzzleSentence": "戎马不解鞍",
    "scrambledWords": [
      "鞍",
      "不",
      "解",
      "戎",
      "马"
    ],
    "meaning": "鸿雁从塞北飞出，就在那无人的地方。展翅飞翔万里有余，飞行停止自然成行。冬天吃南方的稻谷，春天又向北飞翔。田中有转蓬草，随风远远飘扬。长久与故根断绝，万年不能相当。无奈这些征夫，怎能驱驰四方。战马不解除马鞍，铠甲不离开身旁。渐渐衰老将要到来，何时返回故乡。神龙藏在深泉，猛兽走在高冈。狐狸死时头朝向山丘，故乡怎能忘记。",
    "emotion": "抒发了征夫的思乡之情与长期征战、渴望建功立业、荣归故里的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_392",
    "title": "从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "擒",
      "谷",
      "已",
      "报",
      "吐",
      "浑",
      "生"
    ],
    "meaning": "大漠中风沙弥漫，天色昏暗，战士们半卷红旗，奋勇冲出军营。先头部队昨夜在洮河北激战，现已传来捷报，活捉了敌首吐谷浑。",
    "emotion": "歌颂了边塞将士英勇善战、所向披靡的英雄气概与胜利豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_393",
    "title": "塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "满",
      "大",
      "雪",
      "弓",
      "刀"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜色仓皇逃跑。将军正要率领轻骑兵追击，纷飞的大雪落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_394",
    "title": "军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "遣",
      "匹",
      "沙",
      "马",
      "场",
      "还",
      "莫"
    ],
    "meaning": "昨夜秋风吹进边关，寒云冷月笼罩着西山。严令催促猛将追击骄横的敌人，决不让敌人有一兵一马从战场上逃回。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_395",
    "title": "老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "一",
      "万",
      "剑",
      "曾",
      "百",
      "师",
      "当"
    ],
    "meaning": "追忆老将年轻时的英勇，步行夺取胡人马匹，射杀猛虎，转战三千里，一把剑曾抵挡百万雄师。",
    "emotion": "歌颂了老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_396",
    "title": "少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "纵",
      "死",
      "香",
      "犹",
      "闻",
      "侠",
      "骨"
    ],
    "meaning": "年轻时就做了皇家羽林郎，跟随将军征战渔阳。谁能不知边疆的艰苦，但纵然战死，侠骨依然流芳百世。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_397",
    "title": "塞下曲·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "五月天山雪，无花只有寒。笛中闻折柳，春色未曾看。晓战随金鼓，宵眠抱玉鞍。愿将腰下剑，直为斩楼兰。",
    "puzzleSentence": "直为斩楼兰",
    "scrambledWords": [
      "斩",
      "楼",
      "直",
      "兰",
      "为"
    ],
    "meaning": "五月的天山仍有积雪，没有鲜花只有严寒。笛声中传来《折杨柳》，却从未见过春色。白天随战鼓作战，夜晚抱着马鞍睡觉。愿用腰下的宝剑，为国家斩杀楼兰王。",
    "emotion": "表现了将士不畏艰苦、奋勇杀敌、报效国家的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_398",
    "title": "白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "弄",
      "三",
      "杯",
      "宝",
      "刀"
    ],
    "meaning": "刻画了一位武艺高强、意气风发的侠客形象，他酒后舞刀，从军报国，历经百战，令敌人闻风丧胆。",
    "emotion": "充满了渴望建功立业、纵横天下的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_399",
    "title": "胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "月",
      "摧",
      "敌",
      "白",
      "可",
      "入",
      "太"
    ],
    "meaning": "描绘了一场壮阔的战争场面，汉军将士英勇无畏，预示着必将大破敌军。",
    "emotion": "抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_400",
    "title": "咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "东",
      "无",
      "吴",
      "志",
      "若"
    ],
    "meaning": "诗人自谓博览群书，虽非武士，却深通兵法，渴望施展宏图，平定天下，功成之后便归隐田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_401",
    "title": "代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "身",
      "国",
      "为",
      "殇",
      "死"
    ],
    "meaning": "描绘了边塞战争的艰苦环境和将士们的英勇无畏，表达了他们为报君主、为国捐躯的决心。",
    "emotion": "抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_402",
    "title": "白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "视",
      "归",
      "死",
      "忽",
      "如"
    ],
    "meaning": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象。",
    "emotion": "充满了为国献身、义无反顾的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_403",
    "title": "短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "归",
      "心",
      "下",
      "天"
    ],
    "meaning": "诗人感叹人生短暂，渴望招揽天下贤才，共同完成统一天下的大业。",
    "emotion": "抒发了诗人胸怀天下、求贤若渴、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_404",
    "title": "观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "汉",
      "烂",
      "灿",
      "星"
    ],
    "meaning": "诗人登上碣石山，眺望大海的壮阔景象，想象日月星辰都出自大海之中。",
    "emotion": "抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_405",
    "title": "龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "心",
      "壮",
      "不",
      "已"
    ],
    "meaning": "诗人认为生命终有尽头，但有壮志的人即便年老，雄心壮志也永不停止。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_406",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "钩",
      "何",
      "儿",
      "带",
      "男",
      "吴",
      "不"
    ],
    "meaning": "诗人激励男子汉应投身军旅，收复失地，建功立业，而非埋头读书。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_407",
    "title": "破阵子·为陈同甫赋壮词以寄之",
    "author": "辛弃疾",
    "dynasty": "宋",
    "fullText": "醉里挑灯看剑，梦回吹角连营。八百里分麾下炙，五十弦翻塞外声，沙场秋点兵。马作的卢飞快，弓如霹雳弦惊。了却君王天下事，赢得生前身后名。可怜白发生。",
    "puzzleSentence": "了却君王天下事",
    "scrambledWords": [
      "君",
      "了",
      "却",
      "下",
      "事",
      "天",
      "王"
    ],
    "meaning": "追忆了当年的军旅生活，描绘了壮阔的战斗场面，表达了收复失地、建功立业的理想。",
    "emotion": "抒发了词人渴望杀敌报国、建功立业的壮志与壮志难酬的悲愤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_408",
    "title": "满江红·写怀",
    "author": "岳飞",
    "dynasty": "宋",
    "fullText": "怒发冲冠，凭栏处、潇潇雨歇。抬望眼、仰天长啸，壮怀激烈。三十功名尘与土，八千里路云和月。莫等闲、白了少年头，空悲切。靖康耻，犹未雪。臣子恨，何时灭。驾长车，踏破贺兰山缺。壮志饥餐胡虏肉，笑谈渴饮匈奴血。待从头、收拾旧山河，朝天阙。",
    "puzzleSentence": "壮志饥餐胡虏肉",
    "scrambledWords": [
      "壮",
      "肉",
      "虏",
      "志",
      "餐",
      "胡",
      "饥"
    ],
    "meaning": "词人抒发了对敌人的刻骨仇恨和报仇雪耻的坚定决心，表达了收复失地、统一祖国的强烈愿望。",
    "emotion": "充满了精忠报国、气吞山河的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_409",
    "title": "书愤",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "早岁那知世事艰，中原北望气如山。楼船夜雪瓜洲渡，铁马秋风大散关。塞上长城空自许，镜中衰鬓已先斑。出师一表真名世，千载谁堪伯仲间。",
    "puzzleSentence": "中原北望气如山",
    "scrambledWords": [
      "如",
      "望",
      "气",
      "北",
      "山",
      "中",
      "原"
    ],
    "meaning": "诗人回忆早年壮志，渴望收复中原，虽历经坎坷，壮志未酬，但仍以诸葛亮自勉。",
    "emotion": "抒发了诗人渴望收复失地、壮志难酬的悲愤与爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_410",
    "title": "十一月四日风雨大作·其二",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "僵卧孤村不自哀，尚思为国戍轮台。夜阑卧听风吹雨，铁马冰河入梦来。",
    "puzzleSentence": "尚思为国戍轮台",
    "scrambledWords": [
      "戍",
      "思",
      "轮",
      "为",
      "台",
      "尚",
      "国"
    ],
    "meaning": "诗人年老体衰，卧病在床，却依然心系国家，渴望为国戍边，连梦中都是征战沙场的场景。",
    "emotion": "抒发了诗人至死不渝的爱国情怀和渴望建功立业的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_411",
    "title": "过零丁洋",
    "author": "文天祥",
    "dynasty": "宋",
    "fullText": "辛苦遭逢起一经，干戈寥落四周星。山河破碎风飘絮，身世浮沉雨打萍。惶恐滩头说惶恐，零丁洋里叹零丁。人生自古谁无死，留取丹心照汗青。",
    "puzzleSentence": "留取丹心照汗青",
    "scrambledWords": [
      "留",
      "取",
      "丹",
      "汗",
      "照",
      "心",
      "青"
    ],
    "meaning": "诗人回顾自己的一生，面对国破家亡的绝境，表明了自己舍生取义、为国捐躯的决心。",
    "emotion": "表现了诗人视死如归的英雄气概和崇高的民族气节",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_412",
    "title": "夏日绝句",
    "author": "李清照",
    "dynasty": "宋",
    "fullText": "生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。",
    "puzzleSentence": "死亦为鬼雄",
    "scrambledWords": [
      "鬼",
      "雄",
      "亦",
      "为",
      "死"
    ],
    "meaning": "诗人借赞颂项羽宁死不屈的英雄气概，讽刺南宋朝廷的苟且偷生，表达了自己的人生抱负。",
    "emotion": "抒发了诗人的爱国情怀与宁为玉碎、不为瓦全的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_413",
    "title": "剑客",
    "author": "贾岛",
    "dynasty": "唐",
    "fullText": "十年磨一剑，霜刃未曾试。今日把示君，谁有不平事。",
    "puzzleSentence": "十年磨一剑",
    "scrambledWords": [
      "一",
      "年",
      "剑",
      "十",
      "磨"
    ],
    "meaning": "诗人以剑客自比，花费十年时间磨砺一把宝剑，如今要用来铲除世间不平。",
    "emotion": "抒发了诗人怀才待试、渴望施展抱负、为民除害的壮志",
    "grade": "初中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_414",
    "title": "望岳",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "岱宗夫如何？齐鲁青未了。造化钟神秀，阴阳割昏晓。荡胸生曾云，决眦入归鸟。会当凌绝顶，一览众山小。",
    "puzzleSentence": "会当凌绝顶",
    "scrambledWords": [
      "绝",
      "当",
      "顶",
      "会",
      "凌"
    ],
    "meaning": "诗人描绘了泰山的雄伟壮丽，表达了自己一定要登上泰山顶峰，俯瞰群山的决心。",
    "emotion": "抒发了诗人不怕困难、敢于攀登、俯视一切的雄心壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_415",
    "title": "行路难·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "金樽清酒斗十千，玉盘珍羞直万钱。停杯投箸不能食，拔剑四顾心茫然。欲渡黄河冰塞川，将登太行雪满山。闲来垂钓碧溪上，忽复乘舟梦日边。行路难，行路难，多歧路，今安在？长风破浪会有时，直挂云帆济沧海。",
    "puzzleSentence": "直挂云帆济沧海",
    "scrambledWords": [
      "挂",
      "直",
      "海",
      "济",
      "云",
      "沧",
      "帆"
    ],
    "meaning": "诗人感叹人生道路的艰难，但坚信自己终有一天能乘风破浪，实现理想。",
    "emotion": "抒发了诗人虽遭挫折但仍乐观自信、渴望实现政治抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_416",
    "title": "将进酒",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "君不见黄河之水天上来，奔流到海不复回。君不见高堂明镜悲白发，朝如青丝暮成雪。人生得意须尽欢，莫使金樽空对月。天生我材必有用，千金散尽还复来。",
    "puzzleSentence": "天生我材必有用",
    "scrambledWords": [
      "生",
      "我",
      "材",
      "用",
      "必",
      "天",
      "有"
    ],
    "meaning": "诗人感叹时光易逝，人生短暂，但坚信自己的才华终将有用武之地。",
    "emotion": "抒发了诗人乐观自信、旷达不羁、渴望施展才华的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_417",
    "title": "江城子·密州出猎",
    "author": "苏轼",
    "dynasty": "宋",
    "fullText": "老夫聊发少年狂，左牵黄，右擎苍，锦帽貂裘，千骑卷平冈。为报倾城随太守，亲射虎，看孙郎。酒酣胸胆尚开张。鬓微霜，又何妨！持节云中，何日遣冯唐？会挽雕弓如满月，西北望，射天狼。",
    "puzzleSentence": "会挽雕弓如满月",
    "scrambledWords": [
      "弓",
      "如",
      "会",
      "月",
      "挽",
      "雕",
      "满"
    ],
    "meaning": "词人描绘了出猎的壮观场面，抒发了自己渴望报效国家、抗击外敌的豪情壮志。",
    "emotion": "表现了词人老当益壮、渴望建功立业的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_418",
    "title": "念奴娇·赤壁怀古",
    "author": "苏轼",
    "dynasty": "宋",
    "fullText": "大江东去，浪淘尽，千古风流人物。故垒西边，人道是，三国周郎赤壁。乱石穿空，惊涛拍岸，卷起千堆雪。江山如画，一时多少豪杰。遥想公瑾当年，小乔初嫁了，雄姿英发。羽扇纶巾，谈笑间，樯橹灰飞烟灭。故国神游，多情应笑我，早生华发。人生如梦，一尊还酹江月。",
    "puzzleSentence": "谈笑间，樯橹灰飞烟灭",
    "scrambledWords": [
      "笑",
      "橹",
      "间",
      "，",
      "飞",
      "灭",
      "烟",
      "谈",
      "樯",
      "灰"
    ],
    "meaning": "词人追忆周瑜的英雄业绩，感叹自己壮志难酬，抒发了对古代英雄的仰慕之情。",
    "emotion": "充满了对建功立业的向往与豁达的历史情怀",
    "grade": null,
    "reward": {
      "wood": 45,
      "poetryPoint": 150
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_419",
    "title": "永遇乐·京口北固亭怀古",
    "author": "辛弃疾",
    "dynasty": "宋",
    "fullText": "千古江山，英雄无觅，孙仲谋处。舞榭歌台，风流总被，雨打风吹去。斜阳草树，寻常巷陌，人道寄奴曾住。想当年，金戈铁马，气吞万里如虎。元嘉草草，封狼居胥，赢得仓皇北顾。四十三年，望中犹记，烽火扬州路。可堪回首，佛狸祠下，一片神鸦社鼓。凭谁问：廉颇老矣，尚能饭否？",
    "puzzleSentence": "气吞万里如虎",
    "scrambledWords": [
      "虎",
      "吞",
      "如",
      "万",
      "气",
      "里"
    ],
    "meaning": "词人登高怀古，赞颂历史英雄，表达了自己虽年老但仍渴望为国效力、收复失地的壮志。",
    "emotion": "抒发了词人深沉的爱国情怀与壮志未酬的悲愤",
    "grade": null,
    "reward": {
      "wood": 25,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_420",
    "title": "渔家傲·秋思",
    "author": "范仲淹",
    "dynasty": "宋",
    "fullText": "塞下秋来风景异，衡阳雁去无留意。四面边声连角起，千嶂里，长烟落日孤城闭。浊酒一杯家万里，燕然未勒归无计。羌管悠悠霜满地，人不寐，将军白发征夫泪。",
    "puzzleSentence": "燕然未勒归无计",
    "scrambledWords": [
      "未",
      "然",
      "勒",
      "燕",
      "归",
      "计",
      "无"
    ],
    "meaning": "描绘了边塞的荒凉景象和将士们的艰苦生活，表达了他们功业未成、有家难回的矛盾心理。",
    "emotion": "抒发了将士们渴望建功立业、保家卫国的壮志与思乡之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_421",
    "title": "石灰吟",
    "author": "于谦",
    "dynasty": "明",
    "fullText": "千锤万凿出深山，烈火焚烧若等闲。粉骨碎身浑不怕，要留清白在人间。",
    "puzzleSentence": "要留清白在人间",
    "scrambledWords": [
      "人",
      "白",
      "间",
      "清",
      "要",
      "留",
      "在"
    ],
    "meaning": "诗人以石灰自喻，历经千锤百炼，即使粉身碎骨，也要保持清白的节操。",
    "emotion": "抒发了诗人不畏艰难、坚守清白、立志报国的高尚情怀与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_422",
    "title": "竹石",
    "author": "郑燮",
    "dynasty": "清",
    "fullText": "咬定青山不放松，立根原在破岩中。千磨万击还坚劲，任尔东西南北风。",
    "puzzleSentence": "千磨万击还坚劲",
    "scrambledWords": [
      "还",
      "劲",
      "万",
      "磨",
      "击",
      "千",
      "坚"
    ],
    "meaning": "诗人以竹子自比，扎根岩石，历经磨难，依然坚韧不拔。",
    "emotion": "抒发了诗人刚正不阿、坚强不屈、坚守志向的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_423",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "人",
      "不",
      "降",
      "材",
      "格",
      "一",
      "拘"
    ],
    "meaning": "诗人认为只有依靠风雷激荡的变革才能使国家焕发活力，渴望天降人才，振兴国家。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_424",
    "title": "狱中题壁",
    "author": "谭嗣同",
    "dynasty": "清",
    "fullText": "望门投止思张俭，忍死须臾待杜根。我自横刀向天笑，去留肝胆两昆仑。",
    "puzzleSentence": "我自横刀向天笑",
    "scrambledWords": [
      "笑",
      "天",
      "我",
      "自",
      "横",
      "向",
      "刀"
    ],
    "meaning": "诗人在狱中表明自己为变法图强而死的决心，视死如归，肝胆相照。",
    "emotion": "抒发了诗人为理想献身、视死如归的英雄气概与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_425",
    "title": "就义诗",
    "author": "夏明翰",
    "dynasty": "近代",
    "fullText": "砍头不要紧，只要主义真。杀了夏明翰，还有后来人。",
    "puzzleSentence": "只要主义真",
    "scrambledWords": [
      "要",
      "只",
      "主",
      "真",
      "义"
    ],
    "meaning": "诗人在就义前写下此诗，表达了为信仰献身、坚信革命必胜的坚定信念。",
    "emotion": "充满了为理想而牺牲的壮志豪情与革命乐观主义精神",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "summer"
    ]
  },
  {
    "id": "NEW_426",
    "title": "从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "高",
      "月",
      "城",
      "高",
      "秋",
      "照",
      "长"
    ],
    "meaning": "军中奏起新的乐曲，却总离不开离别之情，秋月高挂，照耀着万里长城。",
    "emotion": "借边塞秋景，抒发将士久戍不归的愁绪与保家卫国的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_427",
    "title": "塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "雷",
      "川",
      "山",
      "动",
      "鼓"
    ],
    "meaning": "野外营帐摆开庆功宴，庆贺凯旋，将士们醉酒起舞，鼓声震天动地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_428",
    "title": "前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "王",
      "先",
      "擒",
      "擒",
      "贼"
    ],
    "meaning": "提出了作战的战略思想，强调要抓住关键，以战止战，保卫疆土。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_429",
    "title": "送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "宝",
      "刀",
      "取",
      "雄",
      "看"
    ],
    "meaning": "送别友人赴边，勉励他在万里之外求取功名，展现宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_430",
    "title": "送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "庭",
      "龙",
      "报",
      "国",
      "取"
    ],
    "meaning": "送别赵都督，赞美他为国出征、攻取敌庭的壮志，鄙视老死窗下的书生。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_431",
    "title": "出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "未",
      "里",
      "金",
      "匣",
      "干",
      "血",
      "刀"
    ],
    "meaning": "描绘了战后的场景，战马刚换上新鞍，战鼓声犹在，宝刀血迹未干。",
    "emotion": "表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_432",
    "title": "少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "杀",
      "纷",
      "单",
      "于",
      "射",
      "纷",
      "五"
    ],
    "meaning": "赞美少年英雄武艺高强，一人能抵挡千军万马，射杀敌军首领。",
    "emotion": "充满了勇武无敌、建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_433",
    "title": "关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "长",
      "里",
      "万",
      "几",
      "风"
    ],
    "meaning": "描绘了边塞的壮阔与战争的残酷，明月长风，勾起将士的思乡之情与报国之志。",
    "emotion": "抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_434",
    "title": "豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "扫",
      "君",
      "为",
      "顽",
      "凶"
    ],
    "meaning": "描绘了战争的残酷与百姓的离别之苦，但将士们为了君王和国家，不惜牺牲生命，扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_435",
    "title": "咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "长",
      "气",
      "缨",
      "猛",
      "冲"
    ],
    "meaning": "歌颂了荆轲刺秦王的英勇壮举，描绘了他易水诀别、慷慨赴死的英雄形象。",
    "emotion": "抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_436",
    "title": "蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "万",
      "死",
      "姓",
      "以",
      "亡"
    ],
    "meaning": "揭露了军阀混战的残酷现实，百姓大量死亡，田野白骨累累。",
    "emotion": "抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_437",
    "title": "咏怀古迹·其五",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "诸葛大名垂宇宙，宗臣遗像肃清高。三分割据纡筹策，万古云霄一羽毛。伯仲之间见伊吕，指挥若定失萧曹。运移汉祚终难复，志决身歼军务劳。",
    "puzzleSentence": "万古云霄一羽毛",
    "scrambledWords": [
      "古",
      "万",
      "云",
      "一",
      "羽",
      "毛",
      "霄"
    ],
    "meaning": "诗人高度赞美诸葛亮的雄才大略与忠贞品格，虽知国运难移，仍为其鞠躬尽瘁的壮志所感。",
    "emotion": "抒发了对英雄壮志未酬的惋惜与敬仰",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_438",
    "title": "蜀相",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "丞相祠堂何处寻？锦官城外柏森森。映阶碧草自春色，隔叶黄鹂空好音。三顾频烦天下计，两朝开济老臣心。出师未捷身先死，长使英雄泪满襟。",
    "puzzleSentence": "出师未捷身先死",
    "scrambledWords": [
      "捷",
      "先",
      "师",
      "未",
      "死",
      "身",
      "出"
    ],
    "meaning": "诗人凭吊诸葛亮祠堂，追忆其辅佐刘备、刘禅的功绩，为其壮志未酬而深感痛惜。",
    "emotion": "表达了对诸葛亮鞠躬尽瘁、死而后已精神的崇敬与壮志难酬的共鸣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_439",
    "title": "咏史·其八",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "习习笼中鸟，举翮触四隅。落落穷巷士，抱影守空庐。出门无通路，枳棘塞中涂。计策弃不收，块若枯池鱼。外望无寸禄，内顾无斗储。亲戚还相蔑，朋友日夜疏。苏秦北游说，李斯西上书。俯仰生荣华，咄嗟复雕枯。饮河期满腹，贵足不愿余。巢林栖一枝，可为达士模。",
    "puzzleSentence": "俯仰生荣华",
    "scrambledWords": [
      "华",
      "生",
      "荣",
      "仰",
      "俯"
    ],
    "meaning": "诗人借苏秦、李斯的起落，表达了安贫乐道、不慕荣华的志向，坚守内心的高洁与抱负。",
    "emotion": "抒发了怀才不遇的愤懑与坚守志向、达观处世的情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird"
    ]
  },
  {
    "id": "NEW_440",
    "title": "拟行路难·其十八",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "诸君莫叹贫，富贵不由人。丈夫四十强而仕，余当二十弱冠辰。莫言草木委冬雪，会应苏息遇阳春。对酒叙长篇，穷途运命委皇天。但愿樽中九酝满，莫惜床头百个钱。直得优游卒一岁，何劳辛苦事百年。",
    "puzzleSentence": "会应苏息遇阳春",
    "scrambledWords": [
      "苏",
      "会",
      "息",
      "遇",
      "应",
      "阳",
      "春"
    ],
    "meaning": "诗人虽叹命运多舛，却坚信寒冬过后必有阳春，表达了不甘沉沦、乐观进取的精神。",
    "emotion": "抒发了身处逆境却心怀希望、渴望时来运转的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "spring",
      "winter"
    ]
  },
  {
    "id": "NEW_441",
    "title": "晚登三山还望京邑",
    "author": "谢朓",
    "dynasty": "南朝齐",
    "fullText": "灞涘望长安，河阳视京县。白日丽飞甍，参差皆可见。余霞散成绮，澄江净如练。喧鸟覆春洲，杂英满芳甸。去矣方滞淫，怀哉罢欢宴。佳期怅何许，泪下如流霰。有情知望乡，谁能鬒不变。",
    "puzzleSentence": "澄江净如练",
    "scrambledWords": [
      "练",
      "净",
      "江",
      "如",
      "澄"
    ],
    "meaning": "诗人登高远望京城，描绘了壮丽的春色，抒发了思乡之情与对未来的迷茫，暗含怀才不遇的感慨。",
    "emotion": "表达了对美好时光的留恋与壮志难酬的淡淡愁绪",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird",
      "spring"
    ]
  },
  {
    "id": "NEW_442",
    "title": "登幽州台歌",
    "author": "陈子昂",
    "dynasty": "唐",
    "fullText": "前不见古人，后不见来者。念天地之悠悠，独怆然而涕下。",
    "puzzleSentence": "独怆然而涕下",
    "scrambledWords": [
      "而",
      "独",
      "怆",
      "然",
      "涕",
      "下"
    ],
    "meaning": "诗人登台远眺，感叹时空无限，人生短暂，自己怀才不遇、报国无门，不禁悲从中来。",
    "emotion": "抒发了壮志难酬、孤独寂寞的悲愤与深沉的历史感",
    "grade": null,
    "reward": {
      "wood": 25,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_443",
    "title": "古剑篇",
    "author": "郭震",
    "dynasty": "唐",
    "fullText": "君不见昆吾铁冶飞炎烟，红光紫气俱赫然。良工锻炼凡几年，铸得宝剑名龙泉。龙泉颜色如霜雪，良工咨嗟叹奇绝。琉璃玉匣吐莲花，错镂金环映明月。正逢天下无风尘，幸得周防君子身。精光黯黯青蛇色，文章片片绿龟鳞。非直结交游侠子，亦曾亲近英雄人。何言中路遭弃捐，零落漂沦古狱边。虽复尘埋无所用，犹能夜夜气冲天。",
    "puzzleSentence": "犹能夜夜气冲天",
    "scrambledWords": [
      "冲",
      "能",
      "犹",
      "天",
      "夜",
      "夜",
      "气"
    ],
    "meaning": "诗人以古剑自比，虽遭埋没，但其剑气依然冲天，表达了自己怀才不遇却壮志不灭的豪情。",
    "emotion": "抒发了虽处逆境但壮志凌云、渴望被重用的抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_444",
    "title": "塞下曲·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天兵下北荒，胡马欲南饮。横戈从百战，直为衔恩甚。握雪海上餐，拂沙陇头寝。何当破月氏，然后方高枕。",
    "puzzleSentence": "何当破月氏",
    "scrambledWords": [
      "何",
      "当",
      "月",
      "破",
      "氏"
    ],
    "meaning": "描绘了将士们在艰苦环境下征战的场景，表达了他们渴望平定边疆、建功立业、永保安宁的壮志。",
    "emotion": "抒发了将士们保家卫国、誓破强敌的坚定决心",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_445",
    "title": "塞下曲·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "骏马似风飙，鸣鞭出渭桥。弯弓辞汉月，插羽破天骄。阵解星芒尽，营空海雾消。功成画麟阁，独有霍嫖姚。",
    "puzzleSentence": "功成画麟阁",
    "scrambledWords": [
      "麟",
      "功",
      "阁",
      "画",
      "成"
    ],
    "meaning": "描绘了将士们出征、破敌的英勇场面，表达了他们渴望像霍去病一样功成名就、画像麟阁的壮志。",
    "emotion": "充满了建功立业、名垂青史的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_446",
    "title": "塞下曲·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "塞虏乘秋下，天兵出汉家。将军分虎竹，战士卧龙沙。边月随弓影，胡霜拂剑花。玉关殊未入，少妇莫长嗟。",
    "puzzleSentence": "胡霜拂剑花",
    "scrambledWords": [
      "花",
      "拂",
      "胡",
      "霜",
      "剑"
    ],
    "meaning": "描绘了边塞战争的紧张氛围与将士们的英勇身姿，安慰家中亲人，功业未成誓不还家。",
    "emotion": "表现了将士们以国事为重、舍家为国的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "autumn"
    ]
  },
  {
    "id": "NEW_447",
    "title": "战城南",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "去年战，桑干源；今年战，葱河道。洗兵条支海上波，放马天山雪中草。万里长征战，三军尽衰老。匈奴以杀戮为耕作，古来唯见白骨黄沙田。秦家筑城备胡处，汉家还有烽火燃。烽火燃不息，征战无已时。野战格斗死，败马号鸣向天悲。",
    "puzzleSentence": "征战无已时",
    "scrambledWords": [
      "时",
      "无",
      "已",
      "战",
      "征"
    ],
    "meaning": "诗人揭露了战争的残酷与无休止，表达了对和平的渴望与对将士们悲惨命运的同情。",
    "emotion": "抒发了反战情怀与对国家安定的深切期盼",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_448",
    "title": "白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "弄",
      "三",
      "刀",
      "杯",
      "宝"
    ],
    "meaning": "刻画了一位武艺高强、意气风发的侠客形象，他从军报国，历经百战，令敌人闻风丧胆。",
    "emotion": "充满了渴望建功立业、纵横天下的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_449",
    "title": "豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "凶",
      "为",
      "扫",
      "君",
      "顽"
    ],
    "meaning": "描绘了战争的残酷与百姓的离别之苦，但将士们为了君王和国家，不惜牺牲生命，扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_450",
    "title": "送梁公昌从信安王北征",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "入幕推英选，捐书事远戎。高谈百战术，郁作万夫雄。起舞莲花剑，行歌明月弓。将飞天地阵，兵出塞垣通。祖席留丹景，征麾拂彩虹。旋应献凯入，麟阁伫深功。",
    "puzzleSentence": "郁作万夫雄",
    "scrambledWords": [
      "作",
      "雄",
      "万",
      "郁",
      "夫"
    ],
    "meaning": "送别友人从军出征，赞美其文武双全、英勇无畏，预祝其凯旋立功、名垂麟阁。",
    "emotion": "表达了对友人的赞美与渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_451",
    "title": "登邯郸洪波台置酒观发兵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "我把两赤羽，来游燕赵间。天狼正可射，感激无时闲。观兵洪波台，倚剑望玉关。请缨不系越，且向燕然山。风引龙虎旗，歌钟昔追攀。击筑落高月，投壶破愁颜。遥知百战胜，定扫鬼方还。",
    "puzzleSentence": "定扫鬼方还",
    "scrambledWords": [
      "方",
      "还",
      "定",
      "鬼",
      "扫"
    ],
    "meaning": "诗人观看发兵，豪情万丈，渴望投笔从戎、平定边疆、建功立业，坚信此战必胜。",
    "emotion": "抒发了诗人渴望投笔从戎、平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_452",
    "title": "胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "敌",
      "入",
      "摧",
      "月",
      "可",
      "太",
      "白"
    ],
    "meaning": "描绘了一场壮阔的战争场面，汉军将士英勇无畏，预示着必将大破敌军。",
    "emotion": "抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_453",
    "title": "关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "风",
      "长",
      "里",
      "万",
      "几"
    ],
    "meaning": "描绘了边塞的壮阔与战争的残酷，明月长风，勾起将士的思乡之情与报国之志。",
    "emotion": "抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_454",
    "title": "出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "匣",
      "未",
      "里",
      "刀",
      "干",
      "血",
      "金"
    ],
    "meaning": "描绘了战后的场景，战马刚换上新鞍，战鼓声犹在，宝刀血迹未干。",
    "emotion": "表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_455",
    "title": "从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "浑",
      "擒",
      "已",
      "生",
      "吐",
      "报",
      "谷"
    ],
    "meaning": "大漠中风沙弥漫，天色昏暗，战士们半卷红旗，奋勇冲出军营。先头部队昨夜在洮河北激战，现已传来捷报，活捉了敌首吐谷浑。",
    "emotion": "歌颂了边塞将士英勇善战、所向披靡的英雄气概与胜利豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_456",
    "title": "塞下曲·其一",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "鹫翎金仆姑，燕尾绣蝥弧。独立扬新令，千营共一呼。",
    "puzzleSentence": "千营共一呼",
    "scrambledWords": [
      "营",
      "一",
      "共",
      "呼",
      "千"
    ],
    "meaning": "用鹫鸟羽毛装饰的金仆姑箭，燕尾形的绣蝥弧大旗。将军独立高岗，发布新的号令，千万个军营的士兵齐声呐喊响应。",
    "emotion": "刻画了将军的威严与军队的士气，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_457",
    "title": "塞下曲·其二",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "林暗草惊风，将军夜引弓。平明寻白羽，没在石棱中。",
    "puzzleSentence": "没在石棱中",
    "scrambledWords": [
      "中",
      "石",
      "没",
      "棱",
      "在"
    ],
    "meaning": "昏暗的树林里，草突然被风吹动，将军以为有虎，连夜拉弓射箭。天亮去寻找那只白羽箭，发现它深深射入了石缝之中。",
    "emotion": "赞美了将军的勇武过人，展现了非凡的英雄气概",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_458",
    "title": "塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "满",
      "雪",
      "刀",
      "大",
      "弓"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜色仓皇逃跑。将军正要率领轻骑兵追击，纷飞的大雪落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_459",
    "title": "塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "雷",
      "动",
      "川",
      "山",
      "鼓"
    ],
    "meaning": "野外的营帐里摆开盛大的宴席，羌戎的将士们庆贺凯旋。喝醉了，穿着金甲起舞，雷鸣般的鼓声震动了山川大地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_460",
    "title": "前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "擒",
      "王",
      "贼",
      "擒",
      "先"
    ],
    "meaning": "提出了作战的战略思想，强调要抓住关键，以战止战，保卫疆土。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_461",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "论",
      "功",
      "长",
      "还",
      "请",
      "欲",
      "缨"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_462",
    "title": "送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "取",
      "刀",
      "看",
      "宝",
      "雄"
    ],
    "meaning": "送别友人赴边，勉励他在万里之外求取功名，展现宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_463",
    "title": "蓟中作",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "策马自沙漠，长驱登塞垣。边城何萧条，白日黄云昏。一到征战处，每愁胡虏翻。岂无安边书，诸将已承恩。惆怅孙吴事，归来独闭门。",
    "puzzleSentence": "诸将已承恩",
    "scrambledWords": [
      "诸",
      "已",
      "将",
      "承",
      "恩"
    ],
    "meaning": "策马从沙漠而来，长驱直入登上边塞的城墙。边城是何等萧条，白日昏暗，黄云弥漫。一到这征战之地，常常为胡虏的叛乱而忧愁。难道没有安定边疆的策略，只是那些将领已经蒙受皇恩。我为孙吴兵法无用武之地而惆怅，归来后独自闭门不出。",
    "emotion": "抒发了报国无门的愤懑与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_464",
    "title": "营州歌",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "营州少年厌原野，狐裘蒙茸猎城下。虏酒千钟不醉人，胡儿十岁能骑马。",
    "puzzleSentence": "胡儿十岁能骑马",
    "scrambledWords": [
      "马",
      "儿",
      "骑",
      "十",
      "能",
      "岁",
      "胡"
    ],
    "meaning": "营州的少年习惯了原野生活，穿着毛茸茸的狐皮袍子，在城下打猎。他们喝上千杯虏酒也不会醉，胡地的孩子十岁就能骑马。",
    "emotion": "描绘了边塞少年的勇武豪迈，充满异域风情与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_465",
    "title": "送白少府送兵之陇右",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "践更登陇首，远别指临洮。为问关山事，何如州县劳。军容随赤羽，树色引青袍。谁断单于臂，今年太白高。",
    "puzzleSentence": "谁断单于臂",
    "scrambledWords": [
      "于",
      "谁",
      "断",
      "单",
      "臂"
    ],
    "meaning": "轮换服役登上陇首，远别家乡指向临洮。请问关山的战事，比起州县的辛劳如何。军队的容光随着红色的旗帜，树木的颜色引着青色的官袍。谁能斩断单于的臂膀，今年太白星高悬，预示着战事胜利。",
    "emotion": "表达了对将士的祝愿与渴望平定边疆的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_466",
    "title": "军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "沙",
      "遣",
      "场",
      "还",
      "马",
      "匹",
      "莫"
    ],
    "meaning": "昨夜秋风吹进汉家关塞，北方的云彩和边塞的明月布满了西山。再次催促勇猛的将领追击骄横的敌人，不要让战场上的敌人有一匹马回去。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_467",
    "title": "老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。汉兵奋迅如霹雳，虏骑崩腾畏蒺藜。卫青不败由天幸，李广无功缘数奇。自从弃置便衰朽，世事蹉跎成白首。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "师",
      "百",
      "剑",
      "一",
      "当",
      "万",
      "曾"
    ],
    "meaning": "追忆老将年轻时的英勇，步行夺取胡人马匹，射杀猛虎，转战三千里，一把剑曾抵挡百万雄师。",
    "emotion": "歌颂了老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_468",
    "title": "陇西行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "十里一走马，五里一扬鞭。都护军书至，匈奴围酒泉。关山正飞雪，烽戍断无烟。",
    "puzzleSentence": "匈奴围酒泉",
    "scrambledWords": [
      "酒",
      "匈",
      "围",
      "泉",
      "奴"
    ],
    "meaning": "十里就快马加鞭，五里就扬鞭疾驰。都护的紧急军书送到，匈奴包围了酒泉。关山之上正下着大雪，烽火台的烟火也断绝了。",
    "emotion": "描绘了边塞军情紧急的场景，表现了将士传递军情、保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_469",
    "title": "陇头吟",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "长安少年游侠客，夜上戍楼看太白。陇头明月迥临关，陇上行人夜吹笛。关西老将不胜愁，驻马听之双泪流。身经大小百余战，麾下偏裨万户侯。苏武才为典属国，节旄落尽海西头。",
    "puzzleSentence": "身经大小百余战",
    "scrambledWords": [
      "经",
      "百",
      "大",
      "余",
      "小",
      "身",
      "战"
    ],
    "meaning": "长安的少年是游侠之客，夜晚登上戍楼观看太白星。陇头的明月远照边关，陇上的行人夜晚吹笛。关西的老将不胜忧愁，停马倾听，双泪直流。身经大小百余次战斗，部下的偏将裨将都封了万户侯。苏武才做了个典属国，节旄都落尽在海西头。",
    "emotion": "借老将的遭遇，抒发了壮志难酬、功高不赏的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_470",
    "title": "送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "国",
      "龙",
      "庭",
      "报",
      "取"
    ],
    "meaning": "送别赵都督，赞美他为国出征、攻取敌庭的壮志，鄙视老死窗下的书生。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_471",
    "title": "少年行·其一",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新丰美酒斗十千，咸阳游侠多少年。相逢意气为君饮，系马高楼垂柳边。",
    "puzzleSentence": "相逢意气为君饮",
    "scrambledWords": [
      "相",
      "气",
      "饮",
      "意",
      "君",
      "为",
      "逢"
    ],
    "meaning": "新丰的美酒一斗价值十千钱，咸阳的游侠大多是少年。相逢时意气相投，为君痛饮，把马系在高楼的垂柳边。",
    "emotion": "刻画了少年游侠的豪迈不羁、重义轻利的形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_472",
    "title": "少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "纵",
      "骨",
      "死",
      "闻",
      "犹",
      "香",
      "侠"
    ],
    "meaning": "年轻时就做了皇家羽林郎，跟随将军征战渔阳。谁能不知边疆的艰苦，但纵然战死，侠骨依然流芳百世。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_473",
    "title": "少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "纷",
      "五",
      "单",
      "射",
      "纷",
      "杀",
      "于"
    ],
    "meaning": "赞美少年英雄武艺高强，一人能抵挡千军万马，射杀敌军首领。",
    "emotion": "充满了勇武无敌、建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_474",
    "title": "少年行·其四",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "汉家君臣欢宴终，高议云台论战功。天子临轩赐侯印，将军佩出明光宫。",
    "puzzleSentence": "将军佩出明光宫",
    "scrambledWords": [
      "光",
      "佩",
      "军",
      "出",
      "明",
      "将",
      "宫"
    ],
    "meaning": "汉家君臣的欢宴结束，在高台上议论战功。天子亲临殿前赐予侯印，将军佩带着印信走出明光宫。",
    "emotion": "描绘了将士凯旋受封的荣耀场景，洋溢着建功立业的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_475",
    "title": "咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "吴",
      "志",
      "东",
      "若",
      "无"
    ],
    "meaning": "诗人自谓博览群书，虽非武士，却深通兵法，渴望施展宏图，平定天下，功成之后便归隐田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_476",
    "title": "咏史·其二",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "郁郁涧底松，离离山上苗。以彼径寸茎，荫此百尺条。世胄蹑高位，英俊沉下僚。地势使之然，由来非一朝。金张藉旧业，七叶珥汉貂。冯公岂不伟，白首不见招。",
    "puzzleSentence": "英俊沉下僚",
    "scrambledWords": [
      "俊",
      "沉",
      "英",
      "僚",
      "下"
    ],
    "meaning": "茂密的涧底青松，繁茂的山上小苗。凭借那径寸的茎干，遮蔽这百尺的枝条。世家子弟登上高位，英俊之才沉沦下僚。地势使它这样，由来不是一朝一夕。金张两家凭借旧业，七代人都在汉朝佩戴貂尾。冯唐难道不伟大，头发白了也不被招用。",
    "emotion": "借咏史抒发了怀才不遇的愤懑与渴望施展抱负的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_477",
    "title": "咏史·其三",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "吾希段干木，偃息藩魏君。吾慕鲁仲连，谈笑却秦军。当世贵不羁，遭难能解纷。功成耻受赏，高节卓不群。临组不肯绁，对珪宁肯分。连玺曜前庭，比之犹浮云。",
    "puzzleSentence": "谈笑却秦军",
    "scrambledWords": [
      "军",
      "笑",
      "谈",
      "秦",
      "却"
    ],
    "meaning": "我仰慕段干木，安卧就能保卫魏国君主。我羡慕鲁仲连，谈笑之间就能退却秦军。当世之人贵在不受束缚，遭遇危难能排解纠纷。功成之后以受赏为耻，高尚的节操卓越不群。面对印绶不肯系结，面对玉珪怎能肯分。连串的印玺照耀前庭，比起这些志向，它们还如同浮云。",
    "emotion": "赞美了古代高士的高风亮节，抒发了自己功成不受赏、志在天下的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_478",
    "title": "咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "长",
      "猛",
      "气",
      "缨",
      "冲"
    ],
    "meaning": "歌颂了荆轲刺秦王的英勇壮举，描绘了他易水诀别、慷慨赴死的英雄形象。",
    "emotion": "抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_479",
    "title": "代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "殇",
      "为",
      "身",
      "国",
      "死"
    ],
    "meaning": "描绘了边塞战争的艰苦环境和将士们的英勇无畏，表达了他们为报君主、为国捐躯的决心。",
    "emotion": "抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_480",
    "title": "拟行路难·其六",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "对案不能食，拔剑击柱长叹息。丈夫生世会几时，安能蹀躞垂羽翼。弃置罢官去，还家自休息。朝出与亲辞，暮还在亲侧。弄儿床前戏，看妇机中织。自古圣贤尽贫贱，何况我辈孤且直。",
    "puzzleSentence": "拔剑击柱长叹息",
    "scrambledWords": [
      "拔",
      "柱",
      "击",
      "息",
      "剑",
      "叹",
      "长"
    ],
    "meaning": "面对食案不能进食，拔出宝剑击柱长长叹息。大丈夫生在世上能有几时，怎能小步徘徊、垂落羽翼。弃置罢官离去，回家自己休息。早晨出去与亲人辞别，傍晚回来在亲人身边。在床前与孩子嬉戏，看妻子在机中织布。自古以来圣贤都贫贱，何况我们这些孤高且正直的人。",
    "emotion": "抒发了怀才不遇的愤懑与渴望施展抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_481",
    "title": "白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "如",
      "视",
      "忽",
      "归",
      "死"
    ],
    "meaning": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象。",
    "emotion": "充满了为国献身、义无反顾的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_482",
    "title": "薤露行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "惟汉廿二世，所任诚不良。沐猴而冠带，知小而谋强。犹豫不敢断，因狩执君王。白虹为贯日，己亦先受殃。贼臣持国柄，杀主灭宇京。荡覆帝基业，宗庙以燔丧。播越西迁移，号泣而且行。瞻彼洛城郭，微子为哀伤。",
    "puzzleSentence": "贼臣持国柄",
    "scrambledWords": [
      "柄",
      "臣",
      "国",
      "持",
      "贼"
    ],
    "meaning": "汉朝到了第二十二代，所任用的人实在不好。像猕猴一样戴着帽子系着腰带，智慧小而谋略强。犹豫不敢决断，趁着君主出巡而劫持君王。白虹贯穿太阳，自己也先遭受祸殃。贼臣掌握国家权柄，杀害君主毁灭京城。颠覆帝王的基业，宗庙因此焚烧丧亡。流离向西迁移，号哭着而且前行。远望那洛阳城郭，像微子一样为它哀伤。",
    "emotion": "抒发了对国家动乱的悲痛与渴望平定天下、重整乾坤的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_483",
    "title": "蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "死",
      "万",
      "亡",
      "姓",
      "以"
    ],
    "meaning": "关东有仗义的人士，兴兵讨伐那些凶恶的人。最初约定在盟津会师，心意都在咸阳。军队会合但力量不齐，犹豫不前像雁行一样。权势利益使人争斗，随后还自相残杀。淮南的弟弟称号皇帝，在北方刻制玉玺。铠甲生了虮子虱子，百姓因此死亡。白骨暴露在野外，千里没有鸡鸣。百姓一百个留下一个，想到这些让人断肠。",
    "emotion": "揭露了军阀混战的残酷，抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_484",
    "title": "短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "下",
      "天",
      "归",
      "心"
    ],
    "meaning": "诗人感叹人生短暂，渴望招揽天下贤才，共同完成统一天下的大业。",
    "emotion": "抒发了诗人胸怀天下、求贤若渴、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_485",
    "title": "观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "汉",
      "星",
      "灿",
      "烂"
    ],
    "meaning": "诗人登上碣石山，眺望大海的壮阔景象，想象日月星辰都出自大海之中。",
    "emotion": "抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_486",
    "title": "龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "心",
      "不",
      "已",
      "壮"
    ],
    "meaning": "诗人认为生命终有尽头，但有壮志的人即便年老，雄心壮志也永不停止。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_487",
    "title": "苦寒行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "北上太行山，艰哉何巍巍。羊肠坂诘屈，车轮为之摧。树木何萧瑟，北风声正悲。熊罴对我蹲，虎豹夹路啼。溪谷少人民，雪落何霏霏。延颈长叹息，远行多所怀。我心何怫郁，思欲一东归。水深桥梁绝，中路正徘徊。迷惑失故路，薄暮无宿栖。行行日已远，人马同时饥。担囊行取薪，斧冰持作糜。悲彼东山诗，悠悠使我哀。",
    "puzzleSentence": "艰哉何巍巍",
    "scrambledWords": [
      "巍",
      "巍",
      "艰",
      "哉",
      "何"
    ],
    "meaning": "向北登上太行山，艰难啊多么巍峨。羊肠坂曲折盘旋，车轮因此被摧毁。树木多么萧瑟，北风的声音正悲凉。熊罴对着我蹲坐，虎豹夹路啼叫。溪谷很少有人烟，雪花飘落多么纷纷。伸长脖子长长叹息，远行有很多怀念。我的心中多么愤懑，想要向东归去。水深桥梁断绝，中途正在徘徊。迷惑失去旧路，傍晚没有住宿栖息的地方。走啊走啊日子已经久远，人马同时饥饿。担着行囊去取柴薪，凿开冰块拿来做粥。悲伤那《东山》诗，悠悠让我哀伤。",
    "emotion": "描绘了行军的艰苦，抒发了诗人平定天下、不畏艰险的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_488",
    "title": "却东西门行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "鸿雁出塞北，乃在无人乡。举翅万里余，行止自成行。冬节食南稻，春日复北翔。田中有转蓬，随风远飘扬。长与故根绝，万岁不相当。奈何此征夫，安得驱四方。戎马不解鞍，铠甲不离傍。冉冉老将至，何时返故乡。神龙藏深泉，猛兽步高冈。狐死归首丘，故乡安可忘。",
    "puzzleSentence": "戎马不解鞍",
    "scrambledWords": [
      "鞍",
      "不",
      "戎",
      "解",
      "马"
    ],
    "meaning": "鸿雁从塞北飞出，就在那无人的地方。展翅飞翔万里有余，飞行停止自然成行。冬天吃南方的稻谷，春天又向北飞翔。田中有转蓬草，随风远远飘扬。长久与故根断绝，万年不能相当。无奈这些征夫，怎能驱驰四方。战马不解除马鞍，铠甲不离开身旁。渐渐衰老将要到来，何时返回故乡。神龙藏在深泉，猛兽走在高冈。狐狸死时头朝向山丘，故乡怎能忘记。",
    "emotion": "抒发了征夫的思乡之情与长期征战、渴望建功立业、荣归故里的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_489",
    "title": "月下独酌·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "花间一壶酒，独酌无相亲。举杯邀明月，对影成三人。月既不解饮，影徒随我身。暂伴月将影，行乐须及春。我歌月徘徊，我舞影零乱。醒时同交欢，醉后各分散。永结无情游，相期邈云汉。",
    "puzzleSentence": "举杯邀明月",
    "scrambledWords": [
      "杯",
      "邀",
      "月",
      "明",
      "举"
    ],
    "meaning": "诗人在花间月下独酌，将明月与身影化为知己，抒发了孤独中寻求慰藉、旷达自适的情怀。",
    "emotion": "表现了诗人超凡脱俗、热爱生活的浪漫情怀与孤高品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_490",
    "title": "春思",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "燕草如碧丝，秦桑低绿枝。当君怀归日，是妾断肠时。春风不相识，何事入罗帏。",
    "puzzleSentence": "是妾断肠时",
    "scrambledWords": [
      "断",
      "肠",
      "是",
      "时",
      "妾"
    ],
    "meaning": "以春日美景起兴，写思妇与征人两地相思，情感真挚细腻。",
    "emotion": "抒发了深切的思念之情与忠贞不渝的爱情",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_491",
    "title": "清平调·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "云想衣裳花想容，春风拂槛露华浓。若非群玉山头见，会向瑶台月下逢。",
    "puzzleSentence": "云想衣裳花想容",
    "scrambledWords": [
      "云",
      "容",
      "衣",
      "裳",
      "花",
      "想",
      "想"
    ],
    "meaning": "以云霞、花朵比喻杨贵妃的衣容之美，描绘了其宛如天仙的绝世姿容。",
    "emotion": "极尽赞美，充满了浪漫主义的色彩与对美的赞颂",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_492",
    "title": "清平调·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "一枝红艳露凝香，云雨巫山枉断肠。借问汉宫谁得似，可怜飞燕倚新妆。",
    "puzzleSentence": "一枝红艳露凝香",
    "scrambledWords": [
      "一",
      "枝",
      "香",
      "艳",
      "凝",
      "露",
      "红"
    ],
    "meaning": "以带露牡丹比喻杨贵妃的娇艳，暗讽赵飞燕需倚仗新妆才得宠，反衬杨妃的天然绝色。",
    "emotion": "赞美了杨贵妃的倾国倾城之貌",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_493",
    "title": "清平调·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "名花倾国两相欢，长得君王带笑看。解释春风无限恨，沉香亭北倚阑干。",
    "puzzleSentence": "名花倾国两相欢",
    "scrambledWords": [
      "花",
      "名",
      "两",
      "相",
      "欢",
      "倾",
      "国"
    ],
    "meaning": "将牡丹与杨贵妃并写，描绘了君王、名花、美人同赏的欢乐场景。",
    "emotion": "表现了盛世的繁华与君王对美人的宠爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_494",
    "title": "子夜吴歌·秋歌",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "长安一片月，万户捣衣声。秋风吹不尽，总是玉关情。何日平胡虏，良人罢远征。",
    "puzzleSentence": "总是玉关情",
    "scrambledWords": [
      "总",
      "情",
      "是",
      "关",
      "玉"
    ],
    "meaning": "描绘了长安秋夜月下，千家万户捣衣的场景，抒发了思妇对征人的深切思念与对和平的渴望。",
    "emotion": "情景交融，意境深远，充满了真挚的家国情怀与相思之情",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_495",
    "title": "子夜吴歌·冬歌",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明朝驿使发，一夜絮征袍。素手抽针冷，那堪把剪刀。裁缝寄远道，几日到临洮。",
    "puzzleSentence": "一夜絮征袍",
    "scrambledWords": [
      "一",
      "征",
      "絮",
      "袍",
      "夜"
    ],
    "meaning": "写思妇连夜为征人赶制冬衣的情景，刻画了其在严寒中劳作的艰辛与对丈夫的深情。",
    "emotion": "细腻入微，感人至深，表现了平凡而伟大的爱情与亲情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_496",
    "title": "长干行·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "妾发初覆额，折花门前剧。郎骑竹马来，绕床弄青梅。同居长干里，两小无嫌猜。十四为君妇，羞颜未尝开。低头向暗壁，千唤不一回。十五始展眉，愿同尘与灰。常存抱柱信，岂上望夫台。十六君远行，瞿塘滟滪堆。五月不可触，猿声天上哀。门前迟行迹，一一生绿苔。苔深不能扫，落叶秋风早。八月蝴蝶黄，双飞西园草。感此伤妾心，坐愁红颜老。早晚下三巴，预将书报家。相迎不道远，直至长风沙。",
    "puzzleSentence": "绕床弄青梅",
    "scrambledWords": [
      "弄",
      "床",
      "梅",
      "青",
      "绕"
    ],
    "meaning": "以女子自述的口吻，追忆了与丈夫从青梅竹马的童年到婚后别离的完整情感历程。",
    "emotion": "语言质朴，情感真挚，描绘了纯洁而坚贞的爱情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_497",
    "title": "宣州谢朓楼饯别校书叔云",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "弃我去者，昨日之日不可留；乱我心者，今日之日多烦忧。长风万里送秋雁，对此可以酣高楼。蓬莱文章建安骨，中间小谢又清发。俱怀逸兴壮思飞，欲上青天揽明月。抽刀断水水更流，举杯消愁愁更愁。人生在世不称意，明朝散发弄扁舟。",
    "puzzleSentence": "欲上青天揽明月",
    "scrambledWords": [
      "青",
      "明",
      "欲",
      "上",
      "天",
      "月",
      "揽"
    ],
    "meaning": "诗人在饯别时抒发了怀才不遇的愤懑与对理想的执着追求，情感跌宕起伏，豪迈奔放。",
    "emotion": "抒发了诗人壮志难酬的苦闷与超脱世俗、追求自由的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "water"
    ]
  },
  {
    "id": "NEW_498",
    "title": "山中问答",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "问余何意栖碧山，笑而不答心自闲。桃花流水窅然去，别有天地非人间。",
    "puzzleSentence": "笑而不答心自闲",
    "scrambledWords": [
      "笑",
      "自",
      "不",
      "而",
      "闲",
      "答",
      "心"
    ],
    "meaning": "以问答的形式，写出了诗人隐居山中的闲适与超脱，表现了对自然与自由的热爱。",
    "emotion": "意境空灵，充满了禅意与道家的出世情怀",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_499",
    "title": "独坐敬亭山",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "众鸟高飞尽，孤云独去闲。相看两不厌，只有敬亭山。",
    "puzzleSentence": "相看两不厌",
    "scrambledWords": [
      "相",
      "两",
      "看",
      "厌",
      "不"
    ],
    "meaning": "诗人独坐敬亭山，将山视为知己，抒发了在孤独中寻求慰藉、与自然相融的宁静心境。",
    "emotion": "表现了诗人超脱尘世、孤高自赏的品格",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_500",
    "title": "秋浦歌·其十五",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "白发三千丈，缘愁似个长。不知明镜里，何处得秋霜。",
    "puzzleSentence": "白发三千丈",
    "scrambledWords": [
      "发",
      "白",
      "丈",
      "千",
      "三"
    ],
    "meaning": "以极度夸张的手法，抒发了诗人深重的愁绪与壮志难酬的悲愤。",
    "emotion": "想象奇特，情感浓烈，成为千古传诵的写愁名句",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_501",
    "title": "夜宿山寺",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "危楼高百尺，手可摘星辰。不敢高声语，恐惊天上人。",
    "puzzleSentence": "手可摘星辰",
    "scrambledWords": [
      "手",
      "星",
      "可",
      "辰",
      "摘"
    ],
    "meaning": "以夸张的手法描绘了山寺的高耸入云，表现了诗人丰富的想象力与浪漫情怀。",
    "emotion": "意境奇妙，充满了童趣与对高远境界的向往",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_502",
    "title": "望天门山",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天门中断楚江开，碧水东流至此回。两岸青山相对出，孤帆一片日边来。",
    "puzzleSentence": "两岸青山相对出",
    "scrambledWords": [
      "两",
      "相",
      "岸",
      "青",
      "山",
      "对",
      "出"
    ],
    "meaning": "描绘了天门山的雄奇壮丽与长江的磅礴气势，意境开阔，气势豪迈。",
    "emotion": "表现了诗人对祖国大好河山的热爱与豪迈的胸襟",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_503",
    "title": "早发白帝城",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。",
    "puzzleSentence": "千里江陵一日还",
    "scrambledWords": [
      "一",
      "还",
      "江",
      "里",
      "陵",
      "日",
      "千"
    ],
    "meaning": "写诗人遇赦后从白帝城顺流而下的轻快心情，舟行如飞，心情舒畅。",
    "emotion": "全诗明快奔放，充满了喜悦与对自由的向往",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_504",
    "title": "黄鹤楼送孟浩然之广陵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。",
    "puzzleSentence": "烟花三月下扬州",
    "scrambledWords": [
      "州",
      "花",
      "月",
      "三",
      "烟",
      "下",
      "扬"
    ],
    "meaning": "描绘了在繁花似锦的三月送别友人的场景，意境优美，情感真挚。",
    "emotion": "抒发了对友人的依依惜别之情与对江南美景的赞美",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_505",
    "title": "渡荆门送别",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "渡远荆门外，来从楚国游。山随平野尽，江入大荒流。月下飞天镜，云生结海楼。仍怜故乡水，万里送行舟。",
    "puzzleSentence": "江入大荒流",
    "scrambledWords": [
      "江",
      "大",
      "荒",
      "入",
      "流"
    ],
    "meaning": "描绘了诗人出蜀至荆门时所见的壮丽景色，从崇山峻岭到广阔平原，视野豁然开朗。",
    "emotion": "表现了诗人青年时代的朝气与对故乡的眷恋",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_506",
    "title": "送友人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "青山横北郭，白水绕东城。此地一为别，孤蓬万里征。浮云游子意，落日故人情。挥手自兹去，萧萧班马鸣。",
    "puzzleSentence": "浮云游子意",
    "scrambledWords": [
      "意",
      "游",
      "浮",
      "子",
      "云"
    ],
    "meaning": "以青山白水起兴，描绘了送别场景，用浮云、落日比喻游子与故人的心境，情感深沉。",
    "emotion": "抒发了真挚的友情与豁达的离别情怀",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_507",
    "title": "听蜀僧濬弹琴",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "蜀僧抱绿绮，西下峨眉峰。为我一挥手，如听万壑松。客心洗流水，余响入霜钟。不觉碧山暮，秋云暗几重。",
    "puzzleSentence": "如听万壑松",
    "scrambledWords": [
      "壑",
      "听",
      "如",
      "松",
      "万"
    ],
    "meaning": "生动描绘了蜀僧弹琴的高超技艺，琴声如万壑松风，涤荡心灵。",
    "emotion": "表现了音乐的无穷魅力与诗人高雅的艺术情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_508",
    "title": "春夜洛城闻笛",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "谁家玉笛暗飞声，散入春风满洛城。此夜曲中闻折柳，何人不起故园情。",
    "puzzleSentence": "何人不起故园情",
    "scrambledWords": [
      "起",
      "故",
      "园",
      "人",
      "不",
      "情",
      "何"
    ],
    "meaning": "写诗人在春夜听到笛声，勾起了强烈的思乡之情。",
    "emotion": "情景交融，引发了千古游子的共鸣，成为写思乡的名篇",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_509",
    "title": "越女词·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "耶溪采莲女，见客棹歌回。笑入荷花去，佯羞不出来。",
    "puzzleSentence": "佯羞不出来",
    "scrambledWords": [
      "出",
      "羞",
      "不",
      "佯",
      "来"
    ],
    "meaning": "描绘了江南采莲女的天真活泼与娇羞可爱，充满了生活情趣与江南水乡的秀美风光。",
    "emotion": "语言明快，意境清新，表现了对自然与生活的热爱",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_510",
    "title": "秋登宣城谢朓北楼",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "江城如画里，山晓望晴空。两水夹明镜，双桥落彩虹。人烟寒橘柚，秋色老梧桐。谁念北楼上，临风怀谢公。",
    "puzzleSentence": "两水夹明镜",
    "scrambledWords": [
      "明",
      "夹",
      "镜",
      "两",
      "水"
    ],
    "meaning": "描绘了宣城秋天的美丽景色，赞美了谢朓的才华，抒发了怀古之情。",
    "emotion": "意境优美，对仗工整，表现了诗人对前代文豪的敬仰",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_511",
    "title": "与史郎中钦听黄鹤楼上吹笛",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "一为迁客去长沙，西望长安不见家。黄鹤楼中吹玉笛，江城五月落梅花。",
    "puzzleSentence": "江城五月落梅花",
    "scrambledWords": [
      "五",
      "花",
      "月",
      "江",
      "梅",
      "城",
      "落"
    ],
    "meaning": "写诗人被贬后在黄鹤楼听笛，笛声如《梅花落》，勾起了去国怀乡的悲愁。",
    "emotion": "情景交融，凄婉动人，抒发了被贬的愤懑与思乡之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_512",
    "title": "山中与幽人对酌",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "两人对酌山花开，一杯一杯复一杯。我醉欲眠卿且去，明朝有意抱琴来。",
    "puzzleSentence": "一杯一杯复一杯",
    "scrambledWords": [
      "杯",
      "杯",
      "一",
      "一",
      "复",
      "一",
      "杯"
    ],
    "meaning": "描绘了诗人与隐士在山中花开时对饮的场景，率真自然，充满了闲适与友情。",
    "emotion": "表现了诗人随性旷达、热爱自然与友情的真性情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_513",
    "title": "忆秦娥·箫声咽",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "箫声咽，秦娥梦断秦楼月。秦楼月，年年柳色，灞陵伤别。乐游原上清秋节，咸阳古道音尘绝。音尘绝，西风残照，汉家陵阙。",
    "puzzleSentence": "西风残照，汉家陵阙",
    "scrambledWords": [
      "残",
      "，",
      "西",
      "风",
      "照",
      "阙",
      "陵",
      "汉",
      "家"
    ],
    "meaning": "上片写思妇的离愁别绪，下片转为怀古，意境苍凉，气象雄浑。",
    "emotion": "将个人的离愁与历史的沧桑融为一体，成为千古绝唱",
    "grade": null,
    "reward": {
      "wood": 40,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_514",
    "title": "菩萨蛮·平林漠漠烟如织",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "平林漠漠烟如织，寒山一带伤心碧。暝色入高楼，有人楼上愁。玉阶空伫立，宿鸟归飞急。何处是归程，长亭连短亭。",
    "puzzleSentence": "有人楼上愁",
    "scrambledWords": [
      "上",
      "愁",
      "有",
      "楼",
      "人"
    ],
    "meaning": "描绘了一幅秋日黄昏的登高望远图，抒发了游子的思乡之情与旅途的愁绪。",
    "emotion": "情景交融，意境深远，是早期文人词的典范",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_515",
    "title": "登高",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "风急天高猿啸哀，渚清沙白鸟飞回。无边落木萧萧下，不尽长江滚滚来。万里悲秋常作客，百年多病独登台。艰难苦恨繁霜鬓，潦倒新停浊酒杯。",
    "puzzleSentence": "无边落木萧萧下",
    "scrambledWords": [
      "木",
      "无",
      "萧",
      "萧",
      "落",
      "边",
      "下"
    ],
    "meaning": "描绘了深秋时节登高所见的萧瑟秋景，抒发了诗人长年漂泊、老病孤愁的复杂情感。",
    "emotion": "全诗对仗工整，沉郁顿挫，被誉为“古今七言律诗第一”",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "bird",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_516",
    "title": "春望",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "国破山河在，城春草木深。感时花溅泪，恨别鸟惊心。烽火连三月，家书抵万金。白头搔更短，浑欲不胜簪。",
    "puzzleSentence": "感时花溅泪",
    "scrambledWords": [
      "花",
      "感",
      "溅",
      "时",
      "泪"
    ],
    "meaning": "写诗人在长安沦陷后，目睹春日荒凉景象，抒发了忧国思家的深沉情感。",
    "emotion": "情景交融，真挚感人，是千古传诵的爱国名篇",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_517",
    "title": "石壕吏",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "暮投石壕村，有吏夜捉人。老翁逾墙走，老妇出门看。吏呼一何怒，妇啼一何苦。听妇前致词，三男邺城戍。一男附书至，二男新战死。存者且偷生，死者长已矣。室中更无人，惟有乳下孙。有孙母未去，出入无完裙。老妪力虽衰，请从吏夜归。急应河阳役，犹得备晨炊。夜久语声绝，如闻泣幽咽。天明登前途，独与老翁别。",
    "puzzleSentence": "吏呼一何怒，妇啼一何苦",
    "scrambledWords": [
      "苦",
      "怒",
      "一",
      "何",
      "吏",
      "何",
      "，",
      "妇",
      "啼",
      "一",
      "呼"
    ],
    "meaning": "通过老妇被捉的故事，真实反映了安史之乱中百姓的悲惨遭遇，揭露了官吏的残暴。",
    "emotion": "是“三吏三别”中的代表作，充满了现实主义的光辉与对人民的深切同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_518",
    "title": "新安吏",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "客行新安道，喧呼闻点兵。借问新安吏，县小更无丁。府帖昨夜下，次选中男行。中男绝短小，何以守王城。肥男有母送，瘦男独伶俜。白水暮东流，青山犹哭声。莫自使眼枯，收汝泪纵横。眼枯即见骨，天地终无情。我军取相州，日夕望其平。岂意贼难料，归军星散营。就粮近故垒，练卒依旧京。掘壕不到水，牧马役亦轻。况乃王师顺，抚养甚分明。送行勿泣血，仆射如父兄。",
    "puzzleSentence": "白水暮东流，青山犹哭声",
    "scrambledWords": [
      "水",
      "流",
      "暮",
      "哭",
      "山",
      "，",
      "犹",
      "东",
      "白",
      "青",
      "声"
    ],
    "meaning": "写诗人在新安道上所见官吏点兵的场景，对被征“中男”寄予深切同情，同时又劝慰百姓支持平叛战争。",
    "emotion": "真实记录了战乱中的民生疾苦，情感复杂而深沉",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_519",
    "title": "潼关吏",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "士卒何草草，筑城潼关道。大城铁不如，小城万丈余。借问潼关吏，修关还备胡。要我下马行，为我指山隅。连云列战格，飞鸟不能逾。胡来但自守，岂复忧西都。丈人视要处，窄狭容单车。艰难奋长戟，万古用一夫。哀哉桃林战，百万化为鱼。请嘱防关将，慎勿学哥舒。",
    "puzzleSentence": "艰难奋长戟，万古用一夫",
    "scrambledWords": [
      "难",
      "古",
      "长",
      "一",
      "戟",
      "艰",
      "，",
      "用",
      "夫",
      "奋",
      "万"
    ],
    "meaning": "通过与潼关吏的对话，赞美了潼关的险要坚固，叮嘱守将吸取教训，坚守关隘。",
    "emotion": "表现了诗人对国家防务的深切关怀与远见卓识",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_520",
    "title": "新婚别",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "兔丝附蓬麻，引蔓故不长。嫁女与征夫，不如弃路旁。结发为君妻，席不暖君床。暮婚晨告别，无乃太匆忙。君行虽不远，守边赴河阳。妾身未分明，何以拜姑嫜。父母养我时，日夜令我藏。生女有所归，鸡狗亦得将。君今往死地，沉痛迫中肠。誓欲随君去，形势反苍黄。勿为新婚念，努力事戎行。妇人在军中，兵气恐不扬。自嗟贫家女，久致罗襦裳。罗襦不复施，对君洗红妆。仰视百鸟飞，大小必双翔。人事多错迕，与君永相望。",
    "puzzleSentence": "勿为新婚念，努力事戎行",
    "scrambledWords": [
      "戎",
      "新",
      "勿",
      "念",
      "行",
      "力",
      "婚",
      "，",
      "为",
      "事",
      "努"
    ],
    "meaning": "以新婚女子的口吻，写其与丈夫暮婚晨别的悲痛，最终却深明大义，鼓励丈夫从军报国。",
    "emotion": "塑造了一位深明大义、忠贞坚强的女性形象，感人至深",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird"
    ]
  },
  {
    "id": "NEW_521",
    "title": "垂老别",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "四郊未宁静，垂老不得安。子孙阵亡尽，焉用身独完。投杖出门去，同行为辛酸。幸有牙齿存，所悲骨髓干。男儿既介胄，长揖别上官。老妻卧路啼，岁暮衣裳单。孰知是死别，且复伤其寒。此去必不归，还闻劝加餐。土门壁甚坚，杏园度亦难。势异邺城下，纵死时犹宽。人生有离合，岂择衰老端。忆昔少壮日，迟回竟长叹。万国尽征戍，烽火被冈峦。积尸草木腥，流血川原丹。何乡为乐土，安敢尚盘桓。弃绝蓬室居，塌然摧肺肝。",
    "puzzleSentence": "孰知是死别，且复伤其寒",
    "scrambledWords": [
      "寒",
      "孰",
      "知",
      "死",
      "复",
      "其",
      "别",
      "是",
      "，",
      "伤",
      "且"
    ],
    "meaning": "写一位子孙阵亡殆尽的老人，在垂暮之年仍被征从军，与老妻死别的悲惨场景。",
    "emotion": "深刻揭露了战争的残酷，充满了对人民苦难的深切同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_522",
    "title": "无家别",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "寂寞天宝后，园庐但蒿藜。我里百余家，世乱各东西。存者无消息，死者为尘泥。贱子因阵败，归来寻旧蹊。久行见空巷，日瘦气惨凄。但对狐与狸，竖毛怒我啼。四邻何所有，一二老寡妻。宿鸟恋本枝，安辞且穷栖。方春独荷锄，日暮还灌畦。县吏知我至，召令习鼓鞞。虽从本州役，内顾无所携。近行止一身，远去终转迷。家乡既荡尽，远近理亦齐。永痛长病母，五年委沟溪。生我不得力，终身两酸嘶。人生无家别，何以为烝黎。",
    "puzzleSentence": "人生无家别，何以为烝黎",
    "scrambledWords": [
      "，",
      "为",
      "家",
      "生",
      "黎",
      "人",
      "别",
      "何",
      "无",
      "烝",
      "以"
    ],
    "meaning": "写一位士兵战后归来，家乡已成废墟，无家可归，却再次被征入伍的悲惨遭遇。",
    "emotion": "是“三吏三别”的最后一篇，将战乱带来的苦难写到了极致，催人泪下",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird",
      "spring"
    ]
  },
  {
    "id": "NEW_523",
    "title": "梦李白·其一",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "死别已吞声，生别常恻恻。江南瘴疠地，逐客无消息。故人入我梦，明我长相忆。恐非平生魂，路远不可测。魂来枫林青，魂返关塞黑。君今在罗网，何以有羽翼。落月满屋梁，犹疑照颜色。水深波浪阔，无使蛟龙得。",
    "puzzleSentence": "故人入我梦，明我长相忆",
    "scrambledWords": [
      "我",
      "忆",
      "，",
      "明",
      "人",
      "长",
      "入",
      "我",
      "故",
      "梦",
      "相"
    ],
    "meaning": "写诗人因思念李白而梦见他，表达了对友人安危的深切担忧与真挚的友情。",
    "emotion": "情感真挚，意境凄清，是千古传诵的怀人诗",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_524",
    "title": "梦李白·其二",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "浮云终日行，游子久不至。三夜频梦君，情亲见君意。告归常局促，苦道来不易。江湖多风波，舟楫恐失坠。出门搔白首，若负平生志。冠盖满京华，斯人独憔悴。孰云网恢恢，将老身反累。千秋万岁名，寂寞身后事。",
    "puzzleSentence": "冠盖满京华，斯人独憔悴",
    "scrambledWords": [
      "盖",
      "华",
      "悴",
      "独",
      "京",
      "人",
      "憔",
      "满",
      "冠",
      "，",
      "斯"
    ],
    "meaning": "继续写梦，抒发了对李白怀才不遇、身世坎坷的同情与不平，坚信其名垂千古。",
    "emotion": "是对李白一生的深刻总结与高度评价，充满了知己之情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_525",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "憎",
      "章",
      "达",
      "命",
      "文"
    ],
    "meaning": "诗人在天末凉风起时，思念被贬的李白，将其与屈原并论，抒发了对其遭遇的同情与愤慨。",
    "emotion": "情感深沉，对仗工整，是怀人诗中的精品",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_526",
    "title": "月夜",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "今夜鄜州月，闺中只独看。遥怜小儿女，未解忆长安。香雾云鬟湿，清辉玉臂寒。何时倚虚幌，双照泪痕干。",
    "puzzleSentence": "香雾云鬟湿，清辉玉臂寒",
    "scrambledWords": [
      "，",
      "香",
      "鬟",
      "湿",
      "寒",
      "雾",
      "玉",
      "云",
      "臂",
      "清",
      "辉"
    ],
    "meaning": "诗人在长安望月，想象妻子在鄜州独自望月思念自己的情景，抒发了深切的思念之情。",
    "emotion": "构思巧妙，情感细腻，是写夫妻相思的千古绝唱",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_527",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "露从今夜白，月是故乡明",
    "scrambledWords": [
      "，",
      "从",
      "白",
      "故",
      "是",
      "乡",
      "明",
      "今",
      "月",
      "夜",
      "露"
    ],
    "meaning": "写诗人在边塞秋夜，因白露节而更加思念分散各地的弟弟，抒发了战乱中骨肉分离的悲痛。",
    "emotion": "情景交融，情感真挚，“月是故乡明”成为千古名句",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_528",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "星垂平野阔，月涌大江流",
    "scrambledWords": [
      "星",
      "垂",
      "涌",
      "，",
      "江",
      "平",
      "月",
      "野",
      "流",
      "大",
      "阔"
    ],
    "meaning": "写诗人旅夜泊舟所见的壮阔夜景，转而抒发自己漂泊无依、老病孤愁的身世之感。",
    "emotion": "意境雄浑开阔，情感沉郁顿挫，是杜甫晚年的代表作",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_529",
    "title": "登岳阳楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "昔闻洞庭水，今上岳阳楼。吴楚东南坼，乾坤日夜浮。亲朋无一字，老病有孤舟。戎马关山北，凭轩涕泗流。",
    "puzzleSentence": "吴楚东南坼，乾坤日夜浮",
    "scrambledWords": [
      "坤",
      "吴",
      "浮",
      "东",
      "，",
      "楚",
      "南",
      "坼",
      "日",
      "夜",
      "乾"
    ],
    "meaning": "诗人登上岳阳楼，描绘了洞庭湖的浩瀚壮阔，转而抒发自己老病孤舟、忧国忧民的深沉情感。",
    "emotion": "将个人身世与国家命运紧密相连，意境博大，情感深沉",
    "grade": "初中必背",
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_530",
    "title": "江南逢李龟年",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "岐王宅里寻常见，崔九堂前几度闻。正是江南好风景，落花时节又逢君。",
    "puzzleSentence": "正是江南好风景，落花时节又逢君",
    "scrambledWords": [
      "景",
      "君",
      "南",
      "落",
      "逢",
      "江",
      "又",
      "好",
      "花",
      "时",
      "风",
      "正",
      "节",
      "是",
      "，"
    ],
    "meaning": "诗人在江南落花时节偶遇旧识李龟年，追忆往昔繁华，感慨世事沧桑、人生飘零。",
    "emotion": "语言平淡，意蕴无穷，是千古传诵的绝句",
    "grade": "初中必背",
    "reward": {
      "wood": 70,
      "poetryPoint": 200
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_531",
    "title": "八阵图",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "功盖三分国，名成八阵图。江流石不转，遗恨失吞吴。",
    "puzzleSentence": "江流石不转",
    "scrambledWords": [
      "江",
      "石",
      "转",
      "流",
      "不"
    ],
    "meaning": "赞美了诸葛亮的盖世功业与八阵图的神奇，同时也为其未能实现统一大业而深感遗憾。",
    "emotion": "怀古咏史，言简意赅，评价精当",
    "grade": "初中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_532",
    "title": "绝句·其一",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。",
    "puzzleSentence": "两个黄鹂鸣翠柳",
    "scrambledWords": [
      "鹂",
      "柳",
      "黄",
      "鸣",
      "翠",
      "两",
      "个"
    ],
    "meaning": "描绘了一幅生机勃勃、色彩绚丽的春日图景，意境清新明快。",
    "emotion": "表现了诗人暂时定居成都草堂时的愉悦心情与对自然的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_533",
    "title": "绝句·其二",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "江碧鸟逾白，山青花欲燃。今春看又过，何日是归年。",
    "puzzleSentence": "山青花欲燃",
    "scrambledWords": [
      "欲",
      "山",
      "青",
      "燃",
      "花"
    ],
    "meaning": "以鲜明的色彩对比描绘了江、山、鸟、花的美景，却以乐景写哀情，抒发了强烈的思乡之情。",
    "emotion": "情景交融，对比强烈，情感真挚",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_534",
    "title": "江畔独步寻花·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "黄四娘家花满蹊，千朵万朵压枝低。留连戏蝶时时舞，自在娇莺恰恰啼。",
    "puzzleSentence": "千朵万朵压枝低",
    "scrambledWords": [
      "千",
      "朵",
      "低",
      "枝",
      "压",
      "万",
      "朵"
    ],
    "meaning": "描绘了成都草堂附近黄四娘家繁花似锦、莺歌蝶舞的春日盛景。",
    "emotion": "语言明快，充满了生活情趣与对自然美景的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_535",
    "title": "赠花卿",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "锦城丝管日纷纷，半入江风半入云。此曲只应天上有，人间能得几回闻。",
    "puzzleSentence": "此曲只应天上有",
    "scrambledWords": [
      "上",
      "天",
      "曲",
      "有",
      "只",
      "此",
      "应"
    ],
    "meaning": "赞美了成都花卿家音乐的美妙绝伦，如同仙乐。",
    "emotion": "语言华丽，意境优美，是写音乐的名篇",
    "grade": "初中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_536",
    "title": "戏为六绝句·其二",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "王杨卢骆当时体，轻薄为文哂未休。尔曹身与名俱灭，不废江河万古流。",
    "puzzleSentence": "不废江河万古流",
    "scrambledWords": [
      "废",
      "河",
      "流",
      "万",
      "江",
      "不",
      "古"
    ],
    "meaning": "高度评价初唐四杰的文学成就，驳斥了轻薄文人的嘲讽，认为其作品如江河万古流传。",
    "emotion": "是文学批评的名篇，观点鲜明，气势充沛",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_537",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "邻",
      "涯",
      "天",
      "比",
      "若"
    ],
    "meaning": "写送别友人，以开阔胸襟消解离愁，强调友情超越距离。",
    "emotion": "表达豁达的离别情怀与深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_538",
    "title": "滕王阁诗",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "滕王高阁临江渚，佩玉鸣鸾罢歌舞。画栋朝飞南浦云，珠帘暮卷西山雨。闲云潭影日悠悠，物换星移几度秋。阁中帝子今何在？槛外长江空自流。",
    "puzzleSentence": "槛外长江空自流",
    "scrambledWords": [
      "流",
      "槛",
      "江",
      "空",
      "自",
      "外",
      "长"
    ],
    "meaning": "登阁怀古，感叹时光流逝、繁华易逝。",
    "emotion": "抒发物是人非、人生短暂的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_539",
    "title": "送魏大从军",
    "author": "陈子昂",
    "dynasty": "唐",
    "fullText": "匈奴犹未灭，魏绛复从戎。怅别三河道，言追六郡雄。雁山横代北，狐塞接云中。勿使燕然上，惟留汉将功。",
    "puzzleSentence": "勿使燕然上，惟留汉将功",
    "scrambledWords": [
      "，",
      "留",
      "然",
      "功",
      "惟",
      "汉",
      "勿",
      "使",
      "上",
      "将",
      "燕"
    ],
    "meaning": "送别友人从军，勉励其建功立业、青史留名。",
    "emotion": "充满慷慨报国的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_540",
    "title": "感遇·其一",
    "author": "张九龄",
    "dynasty": "唐",
    "fullText": "兰叶春葳蕤，桂华秋皎洁。欣欣此生意，自尔为佳节。谁知林栖者，闻风坐相悦。草木有本心，何求美人折。",
    "puzzleSentence": "草木有本心，何求美人折",
    "scrambledWords": [
      "美",
      "求",
      "有",
      "折",
      "草",
      "心",
      "何",
      "人",
      "本",
      "木",
      "，"
    ],
    "meaning": "以兰桂自比，表达高洁品格与不求人知的志向。",
    "emotion": "抒发坚守本心、不慕虚荣的情怀",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_541",
    "title": "望月怀远",
    "author": "张九龄",
    "dynasty": "唐",
    "fullText": "海上生明月，天涯共此时。情人怨遥夜，竟夕起相思。灭烛怜光满，披衣觉露滋。不堪盈手赠，还寝梦佳期。",
    "puzzleSentence": "海上生明月，天涯共此时",
    "scrambledWords": [
      "此",
      "共",
      "天",
      "月",
      "海",
      "生",
      "时",
      "明",
      "上",
      "，",
      "涯"
    ],
    "meaning": "望月思远，情景交融，意境雄浑。",
    "emotion": "表达对远方亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_542",
    "title": "凉州词·其一",
    "author": "王之涣",
    "dynasty": "唐",
    "fullText": "黄河远上白云间，一片孤城万仞山。羌笛何须怨杨柳，春风不度玉门关。",
    "puzzleSentence": "春风不度玉门关",
    "scrambledWords": [
      "门",
      "春",
      "不",
      "度",
      "玉",
      "关",
      "风"
    ],
    "meaning": "描绘边塞苍凉壮阔，写戍边将士的思乡之情。",
    "emotion": "意境苍凉，情感深沉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_543",
    "title": "登鹳雀楼",
    "author": "王之涣",
    "dynasty": "唐",
    "fullText": "白日依山尽，黄河入海流。欲穷千里目，更上一层楼。",
    "puzzleSentence": "更上一层楼",
    "scrambledWords": [
      "层",
      "一",
      "楼",
      "更",
      "上"
    ],
    "meaning": "登高望远，抒发进取之志。",
    "emotion": "富含哲理，激励人不断追求更高境界",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_544",
    "title": "春晓",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。",
    "puzzleSentence": "处处闻啼鸟",
    "scrambledWords": [
      "处",
      "闻",
      "啼",
      "处",
      "鸟"
    ],
    "meaning": "写春日清晨醒来的感受，清新自然。",
    "emotion": "表现对春天的喜爱与细腻的生活情趣",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_545",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "近",
      "月",
      "清",
      "人",
      "江"
    ],
    "meaning": "夜泊江上，写羁旅之愁与自然之美。",
    "emotion": "情景交融，意境清幽",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_546",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "麻",
      "桑",
      "话",
      "酒",
      "把"
    ],
    "meaning": "写田园做客的闲适与友情。",
    "emotion": "表现对田园生活的热爱与真挚友情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_547",
    "title": "宿桐庐江寄广陵旧游",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "山暝听猿愁，沧江急夜流。风鸣两岸叶，月照一孤舟。建德非吾土，维扬忆旧游。还将两行泪，遥寄海西头。",
    "puzzleSentence": "月照一孤舟",
    "scrambledWords": [
      "一",
      "孤",
      "舟",
      "月",
      "照"
    ],
    "meaning": "夜宿江上，思念友人，抒发羁旅孤寂。",
    "emotion": "情感真挚，意境凄清",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_548",
    "title": "早寒江上有怀",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "木落雁南度，北风江上寒。我家襄水曲，遥隔楚云端。乡泪客中尽，孤帆天际看。迷津欲有问，平海夕漫漫。",
    "puzzleSentence": "乡泪客中尽",
    "scrambledWords": [
      "尽",
      "客",
      "中",
      "泪",
      "乡"
    ],
    "meaning": "秋江早寒，思念家乡，抒发漂泊之愁。",
    "emotion": "情景交融，思乡之情浓厚",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_549",
    "title": "夏日南亭怀辛大",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "山光忽西落，池月渐东上。散发乘夕凉，开轩卧闲敞。荷风送香气，竹露滴清响。欲取鸣琴弹，恨无知音赏。感此怀故人，中宵劳梦想。",
    "puzzleSentence": "荷风送香气，竹露滴清响",
    "scrambledWords": [
      "风",
      "气",
      "，",
      "滴",
      "香",
      "竹",
      "响",
      "送",
      "清",
      "露",
      "荷"
    ],
    "meaning": "夏夜闲适，思念友人，渴望知音。",
    "emotion": "意境清幽，情感细腻",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_550",
    "title": "秋登兰山寄张五",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "北山白云里，隐者自怡悦。相望试登高，心随雁飞灭。愁因薄暮起，兴是清秋发。时见归村人，沙行渡头歇。天边树若荠，江畔洲如月。何当载酒来，共醉重阳节。",
    "puzzleSentence": "天边树若荠，江畔洲如月",
    "scrambledWords": [
      "如",
      "树",
      "天",
      "荠",
      "若",
      "，",
      "畔",
      "月",
      "江",
      "边",
      "洲"
    ],
    "meaning": "秋山登高，思念友人，相约重阳。",
    "emotion": "意境开阔，友情真挚",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_551",
    "title": "夜归鹿门歌",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "山寺钟鸣昼已昏，渔梁渡头争渡喧。人随沙岸向江村，余亦乘舟归鹿门。鹿门月照开烟树，忽到庞公栖隐处。岩扉松径长寂寥，惟有幽人自来去。",
    "puzzleSentence": "惟有幽人自来去",
    "scrambledWords": [
      "人",
      "惟",
      "自",
      "去",
      "有",
      "来",
      "幽"
    ],
    "meaning": "写夜归鹿门的隐居生活，表现超脱尘世的情怀。",
    "emotion": "抒发隐逸之志与闲适心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_552",
    "title": "凉州词·其一",
    "author": "王翰",
    "dynasty": "唐",
    "fullText": "葡萄美酒夜光杯，欲饮琵琶马上催。醉卧沙场君莫笑，古来征战几人回。",
    "puzzleSentence": "古来征战几人回",
    "scrambledWords": [
      "征",
      "几",
      "来",
      "古",
      "人",
      "回",
      "战"
    ],
    "meaning": "写边塞将士饮酒出征，视死如归。",
    "emotion": "慷慨悲壮，充满英雄气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_553",
    "title": "采莲曲·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "觉",
      "来",
      "人",
      "有",
      "闻",
      "始",
      "歌"
    ],
    "meaning": "写采莲女的美丽与活泼，意境清新。",
    "emotion": "表现江南水乡的秀美与生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_554",
    "title": "出塞·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "秦时明月汉时关，万里长征人未还。但使龙城飞将在，不教胡马度阴山。",
    "puzzleSentence": "不教胡马度阴山",
    "scrambledWords": [
      "阴",
      "山",
      "不",
      "度",
      "马",
      "教",
      "胡"
    ],
    "meaning": "怀古伤今，渴望良将镇守边疆。",
    "emotion": "抒发保家卫国的壮志与爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_555",
    "title": "芙蓉楼送辛渐·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "寒雨连江夜入吴，平明送客楚山孤。洛阳亲友如相问，一片冰心在玉壶。",
    "puzzleSentence": "一片冰心在玉壶",
    "scrambledWords": [
      "壶",
      "玉",
      "一",
      "冰",
      "心",
      "在",
      "片"
    ],
    "meaning": "送别友人，表明自己高洁品格。",
    "emotion": "表达坚守节操、光明磊落的志向",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_556",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "悔",
      "侯",
      "觅",
      "婿",
      "封",
      "教",
      "夫"
    ],
    "meaning": "写少妇春日登楼，触景生情，心生悔意。",
    "emotion": "细腻刻画闺中女子的心理变化",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_557",
    "title": "长信秋词·其三",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "奉帚平明金殿开，且将团扇共徘徊。玉颜不及寒鸦色，犹带昭阳日影来。",
    "puzzleSentence": "玉颜不及寒鸦色",
    "scrambledWords": [
      "寒",
      "不",
      "玉",
      "及",
      "颜",
      "色",
      "鸦"
    ],
    "meaning": "写宫女失宠的哀怨，对比强烈。",
    "emotion": "抒发深宫孤寂、怀才不遇的悲愁",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_558",
    "title": "从军行·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "烽火城西百尺楼，黄昏独上海风秋。更吹羌笛关山月，无那金闺万里愁。",
    "puzzleSentence": "无那金闺万里愁",
    "scrambledWords": [
      "里",
      "闺",
      "无",
      "那",
      "金",
      "万",
      "愁"
    ],
    "meaning": "写戍边将士的思乡之情，情景交融。",
    "emotion": "意境苍凉，情感深沉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_559",
    "title": "从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "长",
      "高",
      "城",
      "照",
      "秋",
      "月",
      "高"
    ],
    "meaning": "写军中乐声勾起的离愁，意境雄浑。",
    "emotion": "抒发边塞将士的思乡与报国之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_560",
    "title": "从军行·其三",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "关城榆叶早疏黄，日暮云沙古战场。表请回军掩尘骨，莫教兵士哭龙荒。",
    "puzzleSentence": "莫教兵士哭龙荒",
    "scrambledWords": [
      "兵",
      "教",
      "荒",
      "哭",
      "莫",
      "士",
      "龙"
    ],
    "meaning": "写古战场的苍凉，表达对将士的同情。",
    "emotion": "抒发悲悯情怀与反战思想",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_561",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "楼",
      "不",
      "不",
      "兰",
      "终",
      "破",
      "还"
    ],
    "meaning": "写将士戍边的艰苦与誓死报国的决心。",
    "emotion": "慷慨激昂，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_562",
    "title": "送柴侍御",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "沅水通波接武冈，送君不觉有离伤。青山一道同云雨，明月何曾是两乡。",
    "puzzleSentence": "明月何曾是两乡",
    "scrambledWords": [
      "两",
      "是",
      "何",
      "月",
      "乡",
      "曾",
      "明"
    ],
    "meaning": "送别友人，以开阔胸襟消解离愁。",
    "emotion": "表达友情不分距离的豁达情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_563",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜，江春入旧年",
    "scrambledWords": [
      "日",
      "海",
      "入",
      "年",
      "生",
      "夜",
      "旧",
      "残",
      "春",
      "，",
      "江"
    ],
    "meaning": "写江上早行的景色，蕴含时序更替的哲理。",
    "emotion": "抒发羁旅之情与对家乡的思念",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_564",
    "title": "黄鹤楼",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "昔人已乘黄鹤去，此地空余黄鹤楼。黄鹤一去不复返，白云千载空悠悠。晴川历历汉阳树，芳草萋萋鹦鹉洲。日暮乡关何处是？烟波江上使人愁。",
    "puzzleSentence": "日暮乡关何处是",
    "scrambledWords": [
      "何",
      "是",
      "关",
      "暮",
      "乡",
      "日",
      "处"
    ],
    "meaning": "登楼怀古，抒发思乡之情。",
    "emotion": "意境开阔，情感深沉，被誉为千古绝唱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_565",
    "title": "行经华阴",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "岧峣太华俯咸京，天外三峰削不成。武帝祠前云欲散，仙人掌上雨初晴。河山北枕秦关险，驿路西连汉畤平。借问路旁名利客，何如此处学长生。",
    "puzzleSentence": "何如此处学长生",
    "scrambledWords": [
      "处",
      "如",
      "学",
      "此",
      "生",
      "何",
      "长"
    ],
    "meaning": "行经华山，写景怀古，劝人淡泊名利。",
    "emotion": "抒发超脱世俗、向往隐逸的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_566",
    "title": "长干行·其一",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "君家何处住？妾住在横塘。停船暂借问，或恐是同乡。",
    "puzzleSentence": "或恐是同乡",
    "scrambledWords": [
      "同",
      "或",
      "恐",
      "是",
      "乡"
    ],
    "meaning": "写江南女子与男子的对话，质朴自然。",
    "emotion": "表现水乡生活的情趣与淳朴人情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_567",
    "title": "长干行·其二",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "家临九江水，来去九江侧。同是长干人，生小不相识。",
    "puzzleSentence": "生小不相识",
    "scrambledWords": [
      "生",
      "不",
      "识",
      "相",
      "小"
    ],
    "meaning": "写同乡相遇的惊喜与遗憾。",
    "emotion": "情感真挚，充满生活气息",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_568",
    "title": "题破山寺后禅院",
    "author": "常建",
    "dynasty": "唐",
    "fullText": "清晨入古寺，初日照高林。曲径通幽处，禅房花木深。山光悦鸟性，潭影空人心。万籁此都寂，但余钟磬音。",
    "puzzleSentence": "曲径通幽处",
    "scrambledWords": [
      "通",
      "曲",
      "幽",
      "处",
      "径"
    ],
    "meaning": "写古寺禅院的清幽，表现禅意与宁静。",
    "emotion": "抒发超脱尘世、心境空明的情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_569",
    "title": "塞下曲·其一",
    "author": "常建",
    "dynasty": "唐",
    "fullText": "玉帛朝回望帝乡，乌孙归去不称王。天涯静处无征战，兵气销为日月光。",
    "puzzleSentence": "兵气销为日月光",
    "scrambledWords": [
      "月",
      "销",
      "为",
      "兵",
      "光",
      "气",
      "日"
    ],
    "meaning": "写边疆和平的景象，渴望天下太平。",
    "emotion": "抒发反战思想与对和平的向往",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_570",
    "title": "送李端",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "故关衰草遍，离别自堪悲。路出寒云外，人归暮雪时。少孤为客早，多难识君迟。掩泪空相向，风尘何处期。",
    "puzzleSentence": "路出寒云外，人归暮雪时",
    "scrambledWords": [
      "云",
      "雪",
      "，",
      "时",
      "外",
      "出",
      "人",
      "路",
      "暮",
      "寒",
      "归"
    ],
    "meaning": "送别友人，情景交融，情感悲切。",
    "emotion": "抒发离别之愁与身世之感",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_571",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "里",
      "对",
      "归",
      "月",
      "明",
      "心",
      "万"
    ],
    "meaning": "夜泊江上，思乡之情与战乱之愁交织。",
    "emotion": "情感深沉，意境苍凉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_572",
    "title": "逢病军人",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "行多有病住无粮，万里还乡未到乡。蓬鬓哀吟古城下，不堪秋气入金疮。",
    "puzzleSentence": "不堪秋气入金疮",
    "scrambledWords": [
      "金",
      "秋",
      "入",
      "气",
      "疮",
      "不",
      "堪"
    ],
    "meaning": "写病军人的悲惨遭遇，令人同情。",
    "emotion": "抒发悲悯情怀与对战争的控诉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_573",
    "title": "塞下曲·其一",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "鹫翎金仆姑，燕尾绣蝥弧。独立扬新令，千营共一呼。",
    "puzzleSentence": "千营共一呼",
    "scrambledWords": [
      "一",
      "共",
      "呼",
      "千",
      "营"
    ],
    "meaning": "写将军发令的威严，军队士气高昂。",
    "emotion": "表现军旅的雄壮与将士的英勇",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_574",
    "title": "塞下曲·其二",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "林暗草惊风，将军夜引弓。平明寻白羽，没在石棱中。",
    "puzzleSentence": "没在石棱中",
    "scrambledWords": [
      "中",
      "石",
      "棱",
      "没",
      "在"
    ],
    "meaning": "写将军射虎的英勇，典故出自李广。",
    "emotion": "赞美将军的勇武与神力",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_575",
    "title": "塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "满",
      "雪",
      "大",
      "刀",
      "弓"
    ],
    "meaning": "写追击逃敌的场景，意境壮阔。",
    "emotion": "表现将士的英勇无畏与边塞的艰苦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_576",
    "title": "塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "雷",
      "川",
      "动",
      "山",
      "鼓"
    ],
    "meaning": "写凯旋庆功的场面，热烈欢快。",
    "emotion": "表现胜利的喜悦与军队的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_577",
    "title": "和张仆射塞下曲·其五",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "调箭又呼鹰，俱闻出世能。奔狐将迸雉，扫尽古丘陵。",
    "puzzleSentence": "扫尽古丘陵",
    "scrambledWords": [
      "丘",
      "陵",
      "尽",
      "古",
      "扫"
    ],
    "meaning": "写狩猎的场景，表现将士的勇武。",
    "emotion": "充满豪迈的气息",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_578",
    "title": "和张仆射塞下曲·其六",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "亭亭七叶贵，荡荡一隅清。他日题麟阁，唯应独不名。",
    "puzzleSentence": "唯应独不名",
    "scrambledWords": [
      "不",
      "唯",
      "名",
      "独",
      "应"
    ],
    "meaning": "写将士的淡泊名利，志在报国。",
    "emotion": "抒发高尚的品格与报国之志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_579",
    "title": "寒食",
    "author": "韩翃",
    "dynasty": "唐",
    "fullText": "春城无处不飞花，寒食东风御柳斜。日暮汉宫传蜡烛，轻烟散入五侯家。",
    "puzzleSentence": "春城无处不飞花",
    "scrambledWords": [
      "城",
      "不",
      "无",
      "处",
      "花",
      "飞",
      "春"
    ],
    "meaning": "写寒食节的京城景色，含蓄讽刺权贵。",
    "emotion": "意境优美，语言清丽",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_580",
    "title": "宿石邑山中",
    "author": "韩翃",
    "dynasty": "唐",
    "fullText": "浮云不共此山齐，山霭苍苍望转迷。晓月暂飞高树里，秋河隔在数峰西。",
    "puzzleSentence": "晓月暂飞高树里",
    "scrambledWords": [
      "飞",
      "树",
      "里",
      "暂",
      "月",
      "高",
      "晓"
    ],
    "meaning": "写山中夜景，意境清幽。",
    "emotion": "表现对自然美景的喜爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_581",
    "title": "同题仙游观",
    "author": "韩翃",
    "dynasty": "唐",
    "fullText": "仙台初见五城楼，风物凄凄宿雨收。山色遥连秦树晚，砧声近报汉宫秋。疏松影落空坛静，细草香闲小洞幽。何用别寻方外去，人间亦自有丹丘。",
    "puzzleSentence": "人间亦自有丹丘",
    "scrambledWords": [
      "人",
      "亦",
      "丹",
      "丘",
      "自",
      "有",
      "间"
    ],
    "meaning": "写仙游观的清幽，表达隐逸之志。",
    "emotion": "抒发超脱尘世、向往宁静的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_582",
    "title": "征人怨",
    "author": "柳中庸",
    "dynasty": "唐",
    "fullText": "岁岁金河复玉关，朝朝马策与刀环。三春白雪归青冢，万里黄河绕黑山。",
    "puzzleSentence": "万里黄河绕黑山",
    "scrambledWords": [
      "山",
      "里",
      "绕",
      "河",
      "黄",
      "万",
      "黑"
    ],
    "meaning": "写征人的怨情，情景苍凉。",
    "emotion": "抒发戍边的艰苦与思乡之愁",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "spring"
    ]
  },
  {
    "id": "NEW_583",
    "title": "听筝",
    "author": "李端",
    "dynasty": "唐",
    "fullText": "鸣筝金粟柱，素手玉房前。欲得周郎顾，时时误拂弦。",
    "puzzleSentence": "时时误拂弦",
    "scrambledWords": [
      "时",
      "拂",
      "时",
      "弦",
      "误"
    ],
    "meaning": "写弹筝女子的娇憨与心思，细腻传神。",
    "emotion": "表现女子的聪慧与含蓄的情感",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_584",
    "title": "拜新月",
    "author": "李端",
    "dynasty": "唐",
    "fullText": "开帘见新月，便即下阶拜。细语人不闻，北风吹裙带。",
    "puzzleSentence": "细语人不闻",
    "scrambledWords": [
      "细",
      "人",
      "闻",
      "语",
      "不"
    ],
    "meaning": "写女子拜月的情景，质朴自然。",
    "emotion": "表现女子的纯真与对美好事物的向往",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_585",
    "title": "闺情",
    "author": "李端",
    "dynasty": "唐",
    "fullText": "月落星稀天欲明，孤灯未灭梦难成。披衣更向门前望，不忿朝来鹊喜声。",
    "puzzleSentence": "不忿朝来鹊喜声",
    "scrambledWords": [
      "忿",
      "喜",
      "不",
      "朝",
      "鹊",
      "来",
      "声"
    ],
    "meaning": "写女子深夜盼归，鹊声落空的失望。",
    "emotion": "细腻刻画闺中女子的心理",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_586",
    "title": "喜见外弟又言别",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "十年离乱后，长大一相逢。问姓惊初见，称名忆旧容。别来沧海事，语罢暮天钟。明日巴陵道，秋山又几重。",
    "puzzleSentence": "问姓惊初见，称名忆旧容",
    "scrambledWords": [
      "名",
      "，",
      "忆",
      "容",
      "姓",
      "称",
      "见",
      "旧",
      "初",
      "惊",
      "问"
    ],
    "meaning": "写乱后与表弟相逢又别离，情感真挚。",
    "emotion": "抒发人生聚散无常的感慨",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_587",
    "title": "夜上受降城闻笛",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "回乐烽前沙似雪，受降城外月如霜。不知何处吹芦管，一夜征人尽望乡。",
    "puzzleSentence": "一夜征人尽望乡",
    "scrambledWords": [
      "望",
      "乡",
      "征",
      "一",
      "人",
      "夜",
      "尽"
    ],
    "meaning": "写边塞月夜闻笛，征人思乡。",
    "emotion": "意境苍凉，情感深沉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_588",
    "title": "从军北征",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "天山雪后海风寒，横笛偏吹行路难。碛里征人三十万，一时回首月中看。",
    "puzzleSentence": "一时回首月中看",
    "scrambledWords": [
      "中",
      "时",
      "月",
      "首",
      "看",
      "一",
      "回"
    ],
    "meaning": "写征人闻笛思乡，场面壮阔。",
    "emotion": "抒发戍边将士的思乡之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_589",
    "title": "盐州过胡儿饮马泉",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "绿杨著水草如烟，旧是胡儿饮马泉。几处吹笳明月夜，何人倚剑白云天。从来冻合关山路，今日分流汉使前。莫遣行人照容鬓，恐惊憔悴入新年。",
    "puzzleSentence": "何人倚剑白云天",
    "scrambledWords": [
      "天",
      "何",
      "白",
      "倚",
      "云",
      "剑",
      "人"
    ],
    "meaning": "过饮马泉，怀古伤今，抒发壮志。",
    "emotion": "表现爱国情怀与对时光流逝的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_590",
    "title": "江南曲",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "嫁得瞿塘贾，朝朝误妾期。早知潮有信，嫁与弄潮儿。",
    "puzzleSentence": "嫁与弄潮儿",
    "scrambledWords": [
      "与",
      "潮",
      "嫁",
      "儿",
      "弄"
    ],
    "meaning": "写商人妇的怨情，质朴直白。",
    "emotion": "表现女子对爱情的渴望与失望",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_591",
    "title": "游子吟",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "慈母手中线，游子身上衣。临行密密缝，意恐迟迟归。谁言寸草心，报得三春晖。",
    "puzzleSentence": "谁言寸草心，报得三春晖",
    "scrambledWords": [
      "心",
      "三",
      "，",
      "谁",
      "报",
      "草",
      "寸",
      "晖",
      "春",
      "言",
      "得"
    ],
    "meaning": "写母爱深沉，感恩之情。",
    "emotion": "情感真挚，成为千古传诵的母爱名篇",
    "grade": "小学必背",
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_592",
    "title": "登科后",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "昔日龌龊不足夸，今朝放荡思无涯。春风得意马蹄疾，一日看尽长安花。",
    "puzzleSentence": "春风得意马蹄疾",
    "scrambledWords": [
      "蹄",
      "意",
      "春",
      "疾",
      "风",
      "马",
      "得"
    ],
    "meaning": "写登科后的喜悦，意气风发。",
    "emotion": "表现人生得意的畅快心情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_593",
    "title": "洛桥晚望",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "天津桥下冰初结，洛阳陌上人行绝。榆柳萧疏楼阁闲，月明直见嵩山雪。",
    "puzzleSentence": "月明直见嵩山雪",
    "scrambledWords": [
      "直",
      "月",
      "见",
      "明",
      "嵩",
      "雪",
      "山"
    ],
    "meaning": "写洛桥冬夜的清冷，意境开阔。",
    "emotion": "表现对自然美景的喜爱与宁静心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_594",
    "title": "秋怀·其二",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "秋月颜色冰，老客志气单。冷露滴梦破，峭风梳骨寒。席上印病文，肠中转愁盘。疑怀无所凭，虚听多无端。梧桐枯峥嵘，声响如哀弹。",
    "puzzleSentence": "冷露滴梦破，峭风梳骨寒",
    "scrambledWords": [
      "寒",
      "冷",
      "露",
      "风",
      "，",
      "梳",
      "滴",
      "破",
      "梦",
      "峭",
      "骨"
    ],
    "meaning": "写秋夜的凄清与老病之愁。",
    "emotion": "情感悲切，意境凄凉",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_595",
    "title": "织妇辞",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "夫是田中郎，妾是田中女。当年嫁得君，为君秉机杼。筋力日已疲，不息窗下机。如何织纨素，自著蓝缕衣。官家榜村路，更索栽桑树。",
    "puzzleSentence": "如何织纨素，自著蓝缕衣",
    "scrambledWords": [
      "衣",
      "如",
      "，",
      "蓝",
      "素",
      "缕",
      "织",
      "自",
      "著",
      "何",
      "纨"
    ],
    "meaning": "写织妇的辛劳与不公，揭露社会现实。",
    "emotion": "抒发对劳动人民的同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_596",
    "title": "古怨别",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "飒飒秋风生，愁人怨离别。含情两相向，欲语气先咽。心曲千万端，悲来却难说。别后唯所思，天涯共明月。",
    "puzzleSentence": "欲语气先咽",
    "scrambledWords": [
      "语",
      "欲",
      "先",
      "咽",
      "气"
    ],
    "meaning": "写离别时的悲切，情感细腻。",
    "emotion": "抒发离别之愁与相思之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_597",
    "title": "古别离",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "欲别牵郎衣，郎今到何处。不恨归来迟，莫向临邛去。",
    "puzzleSentence": "莫向临邛去",
    "scrambledWords": [
      "去",
      "邛",
      "临",
      "莫",
      "向"
    ],
    "meaning": "写女子送别丈夫，叮嘱其勿变心。",
    "emotion": "表现女子的深情与担忧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_598",
    "title": "征妇怨·其四",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "良人昨日去，明月又不圆。别时各有泪，零落青楼前。君泪濡罗巾，妾泪滴路尘。罗巾今在手，日得随妾身。路尘如因风，得上君车轮。",
    "puzzleSentence": "别时各有泪，零落青楼前",
    "scrambledWords": [
      "时",
      "前",
      "各",
      "，",
      "落",
      "别",
      "有",
      "楼",
      "零",
      "泪",
      "青"
    ],
    "meaning": "写征妇的思念与泪水，情感真挚。",
    "emotion": "抒发离别之愁与对丈夫的牵挂",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_599",
    "title": "织妇怨",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "桑叶生绿阴，蚕老不成丝。妾身未分明，何以拜姑嫜。君今往死地，沉痛迫中肠。",
    "puzzleSentence": "沉痛迫中肠",
    "scrambledWords": [
      "肠",
      "迫",
      "沉",
      "中",
      "痛"
    ],
    "meaning": "写织妇的哀怨与担忧，情感悲切。",
    "emotion": "表现女子的不幸与无奈",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_600",
    "title": "古别离",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "欲别牵郎衣，郎今到何处。不恨归来迟，莫向临邛去。",
    "puzzleSentence": "莫向临邛去",
    "scrambledWords": [
      "临",
      "莫",
      "邛",
      "向",
      "去"
    ],
    "meaning": "写女子送别，担心丈夫变心。",
    "emotion": "情感质朴，表现女子的深情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_601",
    "title": "咏田家",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "二月卖新丝，五月粜新谷。医得眼前疮，剜却心头肉。我愿君王心，化作光明烛。不照绮罗筵，只照逃亡屋。",
    "puzzleSentence": "医得眼前疮，剜却心头肉",
    "scrambledWords": [
      "心",
      "疮",
      "，",
      "肉",
      "却",
      "医",
      "剜",
      "头",
      "眼",
      "前",
      "得"
    ],
    "meaning": "写农民的悲惨生活，揭露剥削的残酷。",
    "emotion": "抒发对劳动人民的深切同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_602",
    "title": "公子家",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "种花满西园，花发青楼道。花下一禾生，去之为恶草。",
    "puzzleSentence": "去之为恶草",
    "scrambledWords": [
      "之",
      "为",
      "草",
      "恶",
      "去"
    ],
    "meaning": "对比公子与农民，讽刺权贵的无知。",
    "emotion": "揭露社会不公，同情农民",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_603",
    "title": "田家",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "父耕原上田，子劚山下荒。六月禾未秀，官家已修仓。",
    "puzzleSentence": "官家已修仓",
    "scrambledWords": [
      "仓",
      "官",
      "家",
      "修",
      "已"
    ],
    "meaning": "写农民的辛劳与官府的剥削。",
    "emotion": "抒发对劳动人民的同情与对官府的批判",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_604",
    "title": "悯农·其一",
    "author": "李绅",
    "dynasty": "唐",
    "fullText": "春种一粒粟，秋收万颗子。四海无闲田，农夫犹饿死。",
    "puzzleSentence": "农夫犹饿死",
    "scrambledWords": [
      "农",
      "饿",
      "夫",
      "死",
      "犹"
    ],
    "meaning": "写农民的辛劳与悲惨结局，揭露社会不公。",
    "emotion": "抒发对劳动人民的深切同情",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_605",
    "title": "悯农·其二",
    "author": "李绅",
    "dynasty": "唐",
    "fullText": "锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。",
    "puzzleSentence": "粒粒皆辛苦",
    "scrambledWords": [
      "粒",
      "苦",
      "粒",
      "皆",
      "辛"
    ],
    "meaning": "写农民耕种的艰辛，劝人珍惜粮食。",
    "emotion": "成为千古传诵的劝诫名篇",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_606",
    "title": "宿五松山下荀媪家",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "我宿五松下，寂寥无所欢。田家秋作苦，邻女夜舂寒。跪进雕胡饭，月光明素盘。令人惭漂母，三谢不能餐。",
    "puzzleSentence": "田家秋作苦，邻女夜舂寒",
    "scrambledWords": [
      "寒",
      "田",
      "邻",
      "，",
      "家",
      "苦",
      "夜",
      "女",
      "舂",
      "秋",
      "作"
    ],
    "meaning": "写寄宿农家，感受农民的辛劳与淳朴。",
    "emotion": "抒发对劳动人民的同情与感激",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_607",
    "title": "越女词·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "长干吴儿女，眉目艳新月。屐上足如霜，不著鸦头袜。",
    "puzzleSentence": "眉目艳新月",
    "scrambledWords": [
      "眉",
      "新",
      "目",
      "月",
      "艳"
    ],
    "meaning": "写江南女子的美丽，清新自然。",
    "emotion": "表现对江南女子的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_608",
    "title": "越女词·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "吴儿多白皙，好为荡舟剧。卖眼掷春心，折花调行客。",
    "puzzleSentence": "折花调行客",
    "scrambledWords": [
      "调",
      "客",
      "花",
      "行",
      "折"
    ],
    "meaning": "写江南女子的活泼与风情。",
    "emotion": "充满生活情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_609",
    "title": "越女词·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "东阳素足女，会稽素舸郎。相看月未堕，白地断肝肠。",
    "puzzleSentence": "白地断肝肠",
    "scrambledWords": [
      "肠",
      "肝",
      "断",
      "地",
      "白"
    ],
    "meaning": "写男女相恋的深情与相思。",
    "emotion": "情感真挚，意境清新",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_610",
    "title": "秋浦歌·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦长似秋，萧条使人愁。客愁不可度，行上东大楼。正西望长安，下见江水流。寄言向江水，汝意忆侬不。遥传一掬泪，为我达扬州。",
    "puzzleSentence": "正西望长安，下见江水流",
    "scrambledWords": [
      "长",
      "安",
      "水",
      "下",
      "见",
      "正",
      "西",
      "江",
      "望",
      "流",
      "，"
    ],
    "meaning": "写秋浦的萧条与思乡之情。",
    "emotion": "抒发对长安的思念与漂泊之愁",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_611",
    "title": "秋浦歌·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦猿夜愁，黄山堪白头。清溪非陇水，翻作断肠流。欲去不得去，薄游成久游。何年是归日，雨泪下孤舟。",
    "puzzleSentence": "翻作断肠流",
    "scrambledWords": [
      "流",
      "翻",
      "肠",
      "作",
      "断"
    ],
    "meaning": "写秋浦猿声与江水，勾起断肠之愁。",
    "emotion": "情感悲切，意境凄凉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_612",
    "title": "秋浦歌·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦锦驼鸟，人间天上稀。山鸡羞渌水，不敢照毛衣。",
    "puzzleSentence": "山鸡羞渌水",
    "scrambledWords": [
      "羞",
      "山",
      "渌",
      "水",
      "鸡"
    ],
    "meaning": "写秋浦驼鸟的美丽，比喻自己的才华。",
    "emotion": "表现自信与高洁的品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "bird"
    ]
  },
  {
    "id": "NEW_613",
    "title": "秋浦歌·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "两鬓入秋浦，一朝飒已衰。猿声催白发，长短尽成丝。",
    "puzzleSentence": "猿声催白发",
    "scrambledWords": [
      "猿",
      "声",
      "白",
      "催",
      "发"
    ],
    "meaning": "写秋浦的猿声催人衰老，抒发壮志未酬的悲愁。",
    "emotion": "情感深沉，意境苍凉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_614",
    "title": "秋浦歌·其五",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦多白猿，超腾若飞雪。牵引条上儿，饮弄水中月。",
    "puzzleSentence": "饮弄水中月",
    "scrambledWords": [
      "水",
      "弄",
      "中",
      "饮",
      "月"
    ],
    "meaning": "写白猿的活泼与可爱，意境清新。",
    "emotion": "表现对自然生灵的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_615",
    "title": "秋浦歌·其六",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "愁作秋浦客，强看秋浦花。山川如剡县，风日似长沙。",
    "puzzleSentence": "强看秋浦花",
    "scrambledWords": [
      "花",
      "浦",
      "看",
      "强",
      "秋"
    ],
    "meaning": "写秋浦的景色与愁情，情景交融。",
    "emotion": "抒发漂泊之愁与对家乡的思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_616",
    "title": "秋浦歌·其七",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "醉上山公马，寒歌宁戚牛。空吟白石烂，泪满黑貂裘。",
    "puzzleSentence": "泪满黑貂裘",
    "scrambledWords": [
      "貂",
      "泪",
      "黑",
      "裘",
      "满"
    ],
    "meaning": "写自己怀才不遇，壮志难酬的悲愤。",
    "emotion": "抒发政治失意的苦闷",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_617",
    "title": "秋浦歌·其八",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦千重岭，水车岭最奇。天倾欲堕石，水拂寄生枝。",
    "puzzleSentence": "水车岭最奇",
    "scrambledWords": [
      "岭",
      "车",
      "最",
      "水",
      "奇"
    ],
    "meaning": "写秋浦山水的奇险，意境壮阔。",
    "emotion": "表现对自然美景的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_618",
    "title": "秋浦歌·其九",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "江祖一片石，青天扫画屏。题诗留万古，绿字锦苔生。",
    "puzzleSentence": "青天扫画屏",
    "scrambledWords": [
      "青",
      "扫",
      "天",
      "屏",
      "画"
    ],
    "meaning": "写江祖石的美丽，题诗留念。",
    "emotion": "表现对自然美景的喜爱与浪漫情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_619",
    "title": "秋浦歌·其十",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "千千石楠树，万万女贞林。山山白鹭满，涧涧白猿吟。君莫向秋浦，猿声碎客心。",
    "puzzleSentence": "猿声碎客心",
    "scrambledWords": [
      "碎",
      "声",
      "猿",
      "客",
      "心"
    ],
    "meaning": "写秋浦的景色与猿声，勾起客愁。",
    "emotion": "情景交融，情感深沉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_620",
    "title": "秋浦歌·其十一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "逻人横鸟道，江祖出鱼梁。水急客舟疾，山花拂面香。",
    "puzzleSentence": "山花拂面香",
    "scrambledWords": [
      "面",
      "拂",
      "花",
      "山",
      "香"
    ],
    "meaning": "写秋浦的水路与山花，意境清新。",
    "emotion": "表现对自然美景的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_621",
    "title": "秋浦歌·其十二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "水如一匹练，此地即平天。耐可乘明月，看花上酒船。",
    "puzzleSentence": "耐可乘明月",
    "scrambledWords": [
      "可",
      "月",
      "耐",
      "明",
      "乘"
    ],
    "meaning": "写秋浦水的平静与月色，意境清幽。",
    "emotion": "表现闲适的心境与浪漫情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_622",
    "title": "秋浦歌·其十三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "渌水净素月，月明白鹭飞。郎听采菱女，一道夜歌归。",
    "puzzleSentence": "一道夜歌归",
    "scrambledWords": [
      "归",
      "夜",
      "歌",
      "一",
      "道"
    ],
    "meaning": "写秋浦的夜景与采菱女的歌声，清新自然。",
    "emotion": "表现江南水乡的生活情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_623",
    "title": "秋浦歌·其十四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "炉火照天地，红星乱紫烟。赧郎明月夜，歌曲动寒川。",
    "puzzleSentence": "歌曲动寒川",
    "scrambledWords": [
      "川",
      "歌",
      "寒",
      "曲",
      "动"
    ],
    "meaning": "写秋浦冶炼工人的劳动场景，热烈豪迈。",
    "emotion": "赞美劳动人民的勤劳与豪情",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_624",
    "title": "秋浦歌·其十六",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦田舍翁，采鱼水中宿。妻子张白鹇，结罝映深竹。",
    "puzzleSentence": "结罝映深竹",
    "scrambledWords": [
      "映",
      "竹",
      "深",
      "罝",
      "结"
    ],
    "meaning": "写秋浦农民的生活，质朴自然。",
    "emotion": "表现对田园生活的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_625",
    "title": "秋浦歌·其十七",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "白发三千丈，缘愁似个长。不知明镜里，何处得秋霜。",
    "puzzleSentence": "白发三千丈",
    "scrambledWords": [
      "白",
      "丈",
      "千",
      "三",
      "发"
    ],
    "meaning": "以夸张手法写愁绪，情感浓烈。",
    "emotion": "抒发壮志难酬的悲愤与深重的愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_626",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "天",
      "若",
      "比",
      "涯",
      "邻"
    ],
    "meaning": "三秦之地护卫着长安城，透过风烟遥望蜀州的五津。与你离别时心情相同，我们都是远离家乡做官的人。只要四海之内有知心朋友，即使远在天边也像近在眼前。不要在分别的路口，像小儿女一样哭湿衣巾。",
    "emotion": "表达了豁达的送别之情，展现了超越距离的深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_627",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜",
    "scrambledWords": [
      "日",
      "夜",
      "海",
      "生",
      "残"
    ],
    "meaning": "旅途在青山之外，我乘船在碧绿的江水前行。潮水涨满，两岸之间水面宽阔，顺风行船，船帆高悬。夜幕还未褪尽，旭日已从海上冉冉升起；旧年尚未逝去，江上已呈露春意。我的家书应该送到哪里呢？希望北归的大雁捎到洛阳去。",
    "emotion": "抒发了旅途中的思乡之情，蕴含着对时光流逝、新旧交替的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_628",
    "title": "使至塞上",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "单车欲问边，属国过居延。征蓬出汉塞，归雁入胡天。大漠孤烟直，长河落日圆。萧关逢候骑，都护在燕然。",
    "puzzleSentence": "大漠孤烟直",
    "scrambledWords": [
      "孤",
      "漠",
      "直",
      "大",
      "烟"
    ],
    "meaning": "轻车简从将要去慰问边关，路经的属国已过居延。像随风而去的蓬草一样出临边塞，像振翅北飞的归雁一样进入胡天。浩瀚沙漠中孤烟直上，无尽黄河上落日浑圆。到萧关遇到侦候骑士，告诉我都护已在燕然。",
    "emotion": "描绘了边塞的雄浑壮阔，表达了诗人漂泊天涯的悲壮情怀和对边关将士的赞美 闻王昌龄左迁龙标遥有此寄",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_629",
    "title": "登飞来峰",
    "author": "王安石",
    "dynasty": "宋",
    "fullText": "飞来山上千寻塔，闻说鸡鸣见日升。不畏浮云遮望眼，自缘身在最高层。",
    "puzzleSentence": "不畏浮云遮望眼",
    "scrambledWords": [
      "云",
      "畏",
      "遮",
      "不",
      "望",
      "眼",
      "浮"
    ],
    "meaning": "飞来峰顶有座高耸入云的塔，听说鸡鸣时分可以看见旭日升起。不怕层层浮云遮住我那远眺的视野，只因为我站在飞来峰顶，登高望远心胸宽广。",
    "emotion": "表现了诗人高瞻远瞩、不畏艰难、立志革新的政治抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_630",
    "title": "游山西村",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "莫笑农家腊酒浑，丰年留客足鸡豚。山重水复疑无路，柳暗花明又一村。箫鼓追随春社近，衣冠简朴古风存。从今若许闲乘月，拄杖无时夜叩门。",
    "puzzleSentence": "柳暗花明又一村",
    "scrambledWords": [
      "村",
      "明",
      "柳",
      "又",
      "一",
      "花",
      "暗"
    ],
    "meaning": "不要笑农家腊月里酿的酒浑浊，丰收的年景里待客菜肴非常丰盛。山峦重叠水流曲折，正担心无路可走，柳绿花艳忽然眼前又出现一个山村。吹着箫打起鼓春社的日子已经接近，村民们衣冠简朴，古代风气仍然保存。今后如果还能乘大好月色出外闲游，我一定拄着拐杖随时来敲你的家门。",
    "emotion": "赞美了农村的自然风光和淳朴民风，表达了对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_631",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "一",
      "降",
      "人",
      "材",
      "拘",
      "格",
      "不"
    ],
    "meaning": "只有依靠风雷激荡般的巨大力量才能使中国大地焕发勃勃生机，然而社会政局毫无生气终究是一种悲哀。我奉劝上天要重新振作精神，不要拘泥一定规格以降下更多的人才。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_632",
    "title": "送友人",
    "author": "薛涛",
    "dynasty": "唐",
    "fullText": "水国蒹葭夜有霜，月寒山色共苍苍。谁言千里自今夕，离梦杳如关塞长。",
    "puzzleSentence": "离梦杳如关塞长",
    "scrambledWords": [
      "塞",
      "长",
      "梦",
      "离",
      "如",
      "杳",
      "关"
    ],
    "meaning": "水乡之夜的芦苇上凝结着白霜，月色寒冷，山色苍茫。谁说从此相隔千里？离别后的梦魂，就像关塞一样遥远漫长。",
    "emotion": "抒发了与友人离别后的无限思念与惆怅之情",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_633",
    "title": "山中",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "长江悲已滞，万里念将归。况属高风晚，山山黄叶飞。",
    "puzzleSentence": "山山黄叶飞",
    "scrambledWords": [
      "飞",
      "山",
      "黄",
      "叶",
      "山"
    ],
    "meaning": "长江滚滚，我已因思乡而滞留，万里之外，我时刻盼望回归。更何况是在秋风萧瑟的傍晚，满山遍野都是枯黄的落叶。",
    "emotion": "借秋景抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_634",
    "title": "终南别业",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "中岁颇好道，晚家南山陲。兴来每独往，胜事空自知。行到水穷处，坐看云起时。偶然值林叟，谈笑无还期。",
    "puzzleSentence": "行到水穷处",
    "scrambledWords": [
      "处",
      "穷",
      "水",
      "到",
      "行"
    ],
    "meaning": "中年以后我就很喜欢佛道，晚年隐居在终南山边。兴致来了就独自漫游，其中的快乐只有自己知道。随意而行，不知不觉走到流水的尽头，索性坐下来，看那悠闲无心的云兴起漂游。偶然遇见山林中的一位老者，就与他谈笑风生，忘了回家的时间。",
    "emotion": "表达了诗人隐居山林、超然物外的闲适与豁达心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_635",
    "title": "逢入京使",
    "author": "岑参",
    "dynasty": "唐",
    "fullText": "故园东望路漫漫，双袖龙钟泪不干。马上相逢无纸笔，凭君传语报平安。",
    "puzzleSentence": "凭君传语报平安",
    "scrambledWords": [
      "语",
      "凭",
      "安",
      "平",
      "报",
      "传",
      "君"
    ],
    "meaning": "向东遥望家乡，路途遥远，泪水沾湿了双袖，怎么也擦不干。在马上与你相遇，没有纸笔，就请你转告我的家人，说我一切平安。",
    "emotion": "抒发了诗人远涉边塞的思乡怀亲之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_636",
    "title": "月夜",
    "author": "刘方平",
    "dynasty": "唐",
    "fullText": "更深月色半人家，北斗阑干南斗斜。今夜偏知春气暖，虫声新透绿窗纱。",
    "puzzleSentence": "虫声新透绿窗纱",
    "scrambledWords": [
      "纱",
      "新",
      "透",
      "绿",
      "虫",
      "声",
      "窗"
    ],
    "meaning": "夜深了，月光只照亮了人家房屋的一半，另一半隐藏在黑暗里。北斗星倾斜了，南斗星也倾斜了。今夜才知春天的来临，因为你听那被树叶映绿的窗纱外，唧唧的虫鸣，头一遭儿传到了屋子里来了。",
    "emotion": "描绘了春夜的静谧与生机，表达了对春天到来的喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "spring"
    ]
  },
  {
    "id": "NEW_637",
    "title": "春怨",
    "author": "金昌绪",
    "dynasty": "唐",
    "fullText": "打起黄莺儿，莫教枝上啼。啼时惊妾梦，不得到辽西。",
    "puzzleSentence": "啼时惊妾梦",
    "scrambledWords": [
      "梦",
      "啼",
      "惊",
      "时",
      "妾"
    ],
    "meaning": "赶走树上的黄莺，不让它在枝头鸣叫。它的叫声会惊醒我的好梦，让我不能在梦中到辽西与亲人相见。",
    "emotion": "通过一个生活细节，表达了女子对远方征人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_638",
    "title": "官仓鼠",
    "author": "曹邺",
    "dynasty": "唐",
    "fullText": "官仓老鼠大如斗，见人开仓亦不走。健儿无粮百姓饥，谁遣朝朝入君口。",
    "puzzleSentence": "谁遣朝朝入君口",
    "scrambledWords": [
      "入",
      "口",
      "遣",
      "谁",
      "朝",
      "朝",
      "君"
    ],
    "meaning": "官府粮仓里的老鼠，个头大得像斗一样，看见人来开仓也不逃走。守卫边疆的士兵没有粮食，老百姓也在挨饿，是谁天天把粮食送到你嘴里的呢？",
    "emotion": "讽刺了贪官污吏的贪婪与无耻，表达了对百姓疾苦的同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_639",
    "title": "客至",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "舍南舍北皆春水，但见群鸥日日来。花径不曾缘客扫，蓬门今始为君开。盘飧市远无兼味，樽酒家贫只旧醅。肯与邻翁相对饮，隔篱呼取尽余杯。",
    "puzzleSentence": "蓬门今始为君开",
    "scrambledWords": [
      "始",
      "为",
      "门",
      "今",
      "开",
      "君",
      "蓬"
    ],
    "meaning": "草堂的南北涨满了春水，只见鸥群日日结队飞来。老夫不曾为客扫过花径，今天才为您扫，这柴门不曾为客开过，今天为您打开。离市太远盘中没好菜肴，家底太薄只有陈酒招待。若肯邀请隔壁的老翁一同对饮，隔着篱笆唤来喝尽余杯！",
    "emotion": "描绘了待客的场景，表达了诗人质朴真诚的待客之情和闲适的生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_640",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草树知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "解",
      "作",
      "雪",
      "漫",
      "惟",
      "飞",
      "天"
    ],
    "meaning": "花草树木知道春天即将归去，都想留住春天的脚步，纷纷争奇斗艳。就连那没有美丽颜色的杨花和榆钱也不甘寂寞，随风起舞，化作漫天飞雪。",
    "emotion": "描绘了晚春的繁丽景色，表达了诗人珍惜光阴、不失时机的人生态度",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_641",
    "title": "秋词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "自古逢秋悲寂寥，我言秋日胜春朝。晴空一鹤排云上，便引诗情到碧霄。",
    "puzzleSentence": "我言秋日胜春朝",
    "scrambledWords": [
      "言",
      "我",
      "胜",
      "日",
      "秋",
      "春",
      "朝"
    ],
    "meaning": "自古以来，骚人墨客都悲叹秋天萧条、凄凉、空旷。我却说秋天远远胜过春天。秋日晴空万里，一只仙鹤排开云层扶摇直上，便引发我的诗情飞上云霄。",
    "emotion": "一反悲秋的传统，表达了诗人豁达乐观、积极向上的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_642",
    "title": "竹枝词·其一",
    "author": "刘禹锡",
    "dynasty": "唐",
    "fullText": "杨柳青青江水平，闻郎江上唱歌声。东边日出西边雨，道是无晴却有晴。",
    "puzzleSentence": "道是无晴却有晴",
    "scrambledWords": [
      "晴",
      "无",
      "道",
      "有",
      "是",
      "晴",
      "却"
    ],
    "meaning": "江边的杨柳青青，江水碧绿平静，忽然听到江面上情郎唱歌的声音。东边出着太阳，西边还下着雨，说是没有晴天吧，却还有晴的地方。",
    "emotion": "以谐音双关的手法，生动描绘了初恋少女微妙的情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "rain"
    ]
  },
  {
    "id": "NEW_643",
    "title": "题都城南庄",
    "author": "崔护",
    "dynasty": "唐",
    "fullText": "去年今日此门中，人面桃花相映红。人面不知何处去，桃花依旧笑春风。",
    "puzzleSentence": "人面不知何处去",
    "scrambledWords": [
      "面",
      "不",
      "人",
      "处",
      "何",
      "知",
      "去"
    ],
    "meaning": "去年的今天，就在这扇门里，姑娘的脸庞与盛开的桃花相互映衬，格外红润。今天再来这里，姑娘不知去向何处，只有桃花依旧，含笑怒放春风之中。",
    "emotion": "表达了诗人对美好往事的追忆和物是人非的怅惘",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_644",
    "title": "金谷园",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "繁华事散逐香尘，流水无情草自春。日暮东风怨啼鸟，落花犹似坠楼人。",
    "puzzleSentence": "落花犹似坠楼人",
    "scrambledWords": [
      "落",
      "犹",
      "楼",
      "似",
      "坠",
      "花",
      "人"
    ],
    "meaning": "繁华往事，已随沉香烟尘消散无存；流水无情，芳草却依旧年年逢春。黄昏时分，东风中传来鸟儿哀怨的啼叫，那飘落的花瓣，就像当年坠楼而死的绿珠。",
    "emotion": "凭吊古迹，抒发了对历史变迁、红颜薄命的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_645",
    "title": "寄人",
    "author": "张泌",
    "dynasty": "唐",
    "fullText": "别梦依依到谢家，小廊回合曲阑斜。多情只有春庭月，犹为离人照落花。",
    "puzzleSentence": "犹为离人照落花",
    "scrambledWords": [
      "花",
      "人",
      "照",
      "犹",
      "为",
      "离",
      "落"
    ],
    "meaning": "别后思念深深，经常梦到你家。院中风景依旧，小廊曲阑仍在。只有天上春月最是多情，还为离人照着庭院落花。",
    "emotion": "表达了诗人对昔日恋人的深切思念和无法相见的惆怅",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_646",
    "title": "杂诗",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "君自故乡来，应知故乡事。来日绮窗前，寒梅著花未？",
    "puzzleSentence": "寒梅著花未",
    "scrambledWords": [
      "梅",
      "花",
      "著",
      "寒",
      "未"
    ],
    "meaning": "您是刚从我们家乡来的，一定了解家乡的人情世态。请问您来的时候，我家雕画花纹的窗户前，那一株腊梅花开了没有？",
    "emotion": "以家常问话的形式，表达了诗人对故乡和亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower"
    ]
  },
  {
    "id": "NEW_647",
    "title": "山中留客",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "山光物态弄春晖，莫为轻阴便拟归。纵使晴明无雨色，入云深处亦沾衣。",
    "puzzleSentence": "入云深处亦沾衣",
    "scrambledWords": [
      "处",
      "云",
      "深",
      "入",
      "沾",
      "衣",
      "亦"
    ],
    "meaning": "山中的景色沐浴着春天的阳光，不要因为只是微微的阴天就打算回家。即使天气晴朗并无下雨的可能，走到云雾深处，露水也会打湿你的衣服。",
    "emotion": "表达了诗人对自然美景的热爱，以及希望友人留下共赏美景的真挚情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_648",
    "title": "桃花溪",
    "author": "张旭",
    "dynasty": "唐",
    "fullText": "隐隐飞桥隔野烟，石矶西畔问渔船。桃花尽日随流水，洞在清溪何处边。",
    "puzzleSentence": "洞在清溪何处边",
    "scrambledWords": [
      "洞",
      "清",
      "在",
      "溪",
      "边",
      "何",
      "处"
    ],
    "meaning": "一座高桥隔着云烟出现，在岩石的西畔询问渔船。桃花整天随着流水流淌，桃源洞口在清溪的哪边？",
    "emotion": "借景抒情，表达了诗人对世外桃源的向往和对理想境界的追求",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_649",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "夫",
      "婿",
      "侯",
      "悔",
      "觅",
      "教",
      "封"
    ],
    "meaning": "闺中少妇未曾有过相思离别之愁，在明媚的春日，她精心妆饰，登上高楼。忽然看到路边的杨柳春色，惆怅之情涌上心头。她后悔当初不该让丈夫从军边塞，建功封侯。",
    "emotion": "刻画了少妇从欢快到悔恨的心理变化，表达了对战争的厌弃和对团圆的渴望",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_650",
    "title": "采莲曲",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "歌",
      "闻",
      "觉",
      "人",
      "来",
      "始",
      "有"
    ],
    "meaning": "采莲少女的绿罗裙融入到田田荷叶中，仿佛一色，少女的脸庞掩映在盛开的荷花间，相互映照。混入莲池中不见了踪影，听到歌声四起才觉察到有人前来。",
    "emotion": "描绘了江南采莲的生动画面，赞美了采莲女的美丽与活泼",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_651",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "不",
      "破",
      "终",
      "兰",
      "不",
      "楼",
      "还"
    ],
    "meaning": "青海湖上乌云密布，连绵雪山一片黯淡。边塞古城，玉门雄关，远隔千里，遥遥相望。守边将士，身经百战，铠甲磨穿，壮志不灭，不打败进犯之敌，誓不返回家乡。",
    "emotion": "表现了将士们誓死保卫边疆的英雄气概和爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_652",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "月是故乡明",
    "scrambledWords": [
      "乡",
      "是",
      "月",
      "故",
      "明"
    ],
    "meaning": "戍楼上的更鼓声隔断了行人，边塞的秋天里，一只孤雁在鸣叫。从今夜就进入了白露节气，月亮还是故乡的最明亮。有兄弟却都分散了，没有家无法探问生死。寄往洛阳城的家书常常不能送到，何况战乱频繁还没有停止。",
    "emotion": "抒发了诗人对亲人的思念和对战争的忧虑",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_653",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "文",
      "命",
      "憎",
      "达",
      "章"
    ],
    "meaning": "凉风飕飕从天边刮起，不知你心境如何。鸿雁啊，你何时才能飞到？江湖之上，秋水多风波。文才出众者总是命途多舛，山精水怪喜食人之过失。你应该与屈原共同诉说冤屈，投诗赠向汨罗江。",
    "emotion": "表达了诗人对李白深切的牵挂、同情和敬佩",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_654",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "天地一沙鸥",
    "scrambledWords": [
      "天",
      "沙",
      "鸥",
      "地",
      "一"
    ],
    "meaning": "微风吹拂着江岸的细草，那立着高高桅杆的小船在夜里孤零地停泊着。星星垂在天边，平野显得宽阔；月光随波涌动，大江滚滚东流。我难道是因为文章而著名吗？年老病多也应该休官了。自己到处漂泊像什么呢？就像天地间的一只孤零零的沙鸥。",
    "emotion": "抒发了诗人晚年漂泊无依、孤独寂寞的悲愤之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_655",
    "title": "登楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "花近高楼伤客心，万方多难此登临。锦江春色来天地，玉垒浮云变古今。北极朝廷终不改，西山寇盗莫相侵。可怜后主还祠庙，日暮聊为梁甫吟。",
    "puzzleSentence": "玉垒浮云变古今",
    "scrambledWords": [
      "古",
      "垒",
      "今",
      "云",
      "玉",
      "浮",
      "变"
    ],
    "meaning": "登上高楼，繁花触目，却叫人黯然伤神，在这万方多难的时候，我独自登临。锦江的春色从天地边际迎面扑来，玉垒山的浮云变幻莫测从古到今。大唐的朝廷真像北极星不可动摇，吐蕃夷狄莫再前来骚扰徒劳入侵。可叹刘后主那么昏庸还立祠庙，日暮时分我要学孔明聊作梁甫吟。",
    "emotion": "抒发了诗人对国家灾难的深重忧思和自己报国无门的无限感伤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_656",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "清",
      "人",
      "月",
      "江",
      "近"
    ],
    "meaning": "把小船停靠在烟雾迷蒙的小洲，日暮时分新愁又涌上客子心头。旷野无边无际远天比树还低沉，江水清清明月来和人相亲相近。",
    "emotion": "抒发了诗人羁旅漂泊的孤独与愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_657",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "话",
      "酒",
      "把",
      "麻",
      "桑"
    ],
    "meaning": "老朋友预备丰盛的饭菜，邀请我到他好客的农家。翠绿的树林围绕着村落，苍青的山峦在城外横卧。推开窗户面对谷场菜园，手举酒杯闲谈庄稼情况。等到九九重阳节到来时，再请君来这里观赏菊花。",
    "emotion": "描绘了田园风光的美好和农家生活的淳朴，表达了诗人对田园生活的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_658",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "欲",
      "缨",
      "还",
      "请",
      "长",
      "功",
      "论"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_659",
    "title": "终南山",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "太乙近天都，连山接海隅。白云回望合，青霭入看无。分野中峰变，阴晴众壑殊。欲投人处宿，隔水问樵夫。",
    "puzzleSentence": "阴晴众壑殊",
    "scrambledWords": [
      "殊",
      "众",
      "壑",
      "晴",
      "阴"
    ],
    "meaning": "巍巍的终南山临近天际，山峦连绵不断，一直延伸到海边。回望山下，白云聚拢，青色的烟雾，走进一看却又消失不见。终南山的主峰划分了不同的星空区域，各个山谷的天气阴晴也各不相同。我想找个人家投宿，隔着溪水向樵夫询问。",
    "emotion": "描绘了终南山的雄伟壮丽，表达了诗人对自然美景的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_660",
    "title": "新晴野望",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新晴原野旷，极目无氛垢。郭门临渡头，村树连溪口。白水明田外，碧峰出山后。农月无闲人，倾家事南亩。",
    "puzzleSentence": "白水明田外",
    "scrambledWords": [
      "明",
      "外",
      "水",
      "白",
      "田"
    ],
    "meaning": "雨后初晴，原野显得格外空旷开阔，放眼望去，空气里没有一点尘埃。城门外的河边有一个渡口，村子里的树木一直延伸到溪水的入口。银白色的河水在田野外闪闪发光，青翠的山峰从山后耸立出来。农忙时节没有空闲的人，全家都在田间劳作。",
    "emotion": "描绘了雨后初晴的田园风光，表达了诗人对田园生活的热爱和对农民辛勤劳作的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_661",
    "title": "秋夜寄邱二十二员外",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "怀君属秋夜，散步咏凉天。空山松子落，幽人应未眠。",
    "puzzleSentence": "幽人应未眠",
    "scrambledWords": [
      "眠",
      "应",
      "未",
      "人",
      "幽"
    ],
    "meaning": "在这秋夜我心中怀念着你，一边散步一边咏叹这初凉的天气。寂静的山中传来松子落地的声音，我想你应该也还没有入睡，在思念友人吧。",
    "emotion": "表达了诗人对友人的深切思念，意境清幽，情韵悠长",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_662",
    "title": "简卢陟",
    "author": "韦应物",
    "dynasty": "唐",
    "fullText": "可怜白雪曲，未遇知音人。恓惶戎旅下，蹉跎淮海滨。涧树含朝雨，山鸟哢馀春。我有一瓢酒，可以慰风尘。",
    "puzzleSentence": "可以慰风尘",
    "scrambledWords": [
      "风",
      "以",
      "慰",
      "可",
      "尘"
    ],
    "meaning": "可惜这高雅的《白雪》古曲，没有遇到欣赏它的知音。我因为军事而忙碌不安，失意潦倒在淮海边。山涧的树木还带着清晨的雨水，山中的鸟儿在暮春时节鸣叫。我有一瓢酒，可以用来慰藉这奔波的旅途和疲惫的心灵。",
    "emotion": "抒发了诗人怀才不遇的愤懑和对友人的慰藉之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_663",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "万",
      "心",
      "月",
      "对",
      "里",
      "归",
      "明"
    ],
    "meaning": "云开雾散，可以远远望见汉阳城，孤舟漂荡，还要一日行程。商人白天睡觉，知道江上风平浪静，船夫夜晚说话，感觉潮水已涨。在三湘秋色中，我愁白了双鬓，对着明月，我归心似箭。家乡的产业已随战乱丧失殆尽，哪堪再听江上这征战的鼓声。",
    "emotion": "抒发了诗人的思乡之情和对战争的厌恶",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_664",
    "title": "春思",
    "author": "皇甫冉",
    "dynasty": "唐",
    "fullText": "莺啼燕语报新年，马邑龙堆路几千。家住层城临汉苑，心随明月到胡天。机中锦字论长恨，楼上花枝笑独眠。为问元戎窦车骑，何时返旆勒燕然。",
    "puzzleSentence": "心随明月到胡天",
    "scrambledWords": [
      "随",
      "到",
      "胡",
      "明",
      "天",
      "月",
      "心"
    ],
    "meaning": "莺歌燕语预报了新年的到来，可你远在马邑龙堆，路途遥远。我家住在京城，临近汉宫，我的心却追随着明月，飞到了边塞。织机上的锦字诉说着无尽的长恨，楼上的花枝仿佛在嘲笑我独自睡眠。请问大将军窦宪，何时才能班师回朝，刻石记功于燕然山？",
    "emotion": "表达了闺中少妇对远在边疆的丈夫的深切思念和对和平的渴望",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_665",
    "title": "春雪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新年都未有芳华，二月初惊见草芽。白雪却嫌春色晚，故穿庭树作飞花。",
    "puzzleSentence": "故穿庭树作飞花",
    "scrambledWords": [
      "庭",
      "树",
      "作",
      "故",
      "飞",
      "花",
      "穿"
    ],
    "meaning": "新年都已来到，但还看不到芬芳的鲜花，到二月，才惊喜地发现有小草冒出了新芽。白雪也嫌春色来得太晚了，所以有意化作花儿在庭院树间穿飞。",
    "emotion": "表达了诗人对春天到来的期盼和喜悦之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_666",
    "title": "问刘十九",
    "author": "白居易",
    "dynasty": "唐",
    "fullText": "绿蚁新醅酒，红泥小火炉。晚来天欲雪，能饮一杯无？",
    "puzzleSentence": "能饮一杯无",
    "scrambledWords": [
      "能",
      "杯",
      "一",
      "饮",
      "无"
    ],
    "meaning": "新酿的米酒，色绿香浓；红泥烧的小火炉，温润可人。天色阴沉，看样子晚上即将要下雪，能否留下与我共饮一杯？",
    "emotion": "描绘了一个温馨的生活场景，表达了诗人对友人的真挚情谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_667",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "何",
      "男",
      "儿",
      "不",
      "吴",
      "钩",
      "带"
    ],
    "meaning": "男子汉大丈夫为什么不腰带吴钩，去收复那被藩镇割据的关塞河山五十州呢？请你暂且登上那凌烟阁去看一看，又有哪一个书生曾被封为食邑万户的列侯？",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_668",
    "title": "贾生",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "宣室求贤访逐臣，贾生才调更无伦。可怜夜半虚前席，不问苍生问鬼神。",
    "puzzleSentence": "不问苍生问鬼神",
    "scrambledWords": [
      "鬼",
      "神",
      "问",
      "不",
      "问",
      "苍",
      "生"
    ],
    "meaning": "汉文帝在宣室中寻求贤才，询问被贬的臣子，贾谊的才华更是无人能比。可惜文帝半夜移膝靠近贾谊听讲，不问百姓苍生之事，只问鬼神迷信之事。",
    "emotion": "借古讽今，表达了诗人对统治者不重视人才、不关心民生的批判",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_669",
    "title": "无题·飒飒东风细雨来",
    "author": "李商隐",
    "dynasty": "唐",
    "fullText": "飒飒东风细雨来，芙蓉塘外有轻雷。金蟾啮锁烧香入，玉虎牵丝汲井回。贾氏窥帘韩掾少，宓妃留枕魏王才。春心莫共花争发，一寸相思一寸灰。",
    "puzzleSentence": "一寸相思一寸灰",
    "scrambledWords": [
      "寸",
      "灰",
      "一",
      "思",
      "相",
      "一",
      "寸"
    ],
    "meaning": "东风飒飒，阵阵细雨随风飘散，荷花塘外传来了声声轻雷。金蟾状的香炉锁钮虽紧，香气仍能从中透出，玉虎形的辘轳可以牵引井绳，把井水汲取回来。贾氏窥帘，是因为韩寿年少英俊，宓妃留枕，是因为曹植才高八斗。向往美好爱情的心啊，不要同春花争荣竞发，一寸寸相思，都化作了寸寸灰烬。",
    "emotion": "抒发了诗人对爱情的执着追求和无望的悲哀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_670",
    "title": "赠别·其一",
    "author": "杜牧",
    "dynasty": "唐",
    "fullText": "娉娉袅袅十三余，豆蔻梢头二月初。春风十里扬州路，卷上珠帘总不如。",
    "puzzleSentence": "卷上珠帘总不如",
    "scrambledWords": [
      "卷",
      "总",
      "如",
      "帘",
      "上",
      "不",
      "珠"
    ],
    "meaning": "姿态美好举止轻盈正是十三年华，活像二月初含苞待放的一朵豆蔻花。看遍扬州城十里长街的青春佳丽，卷起珠帘卖俏粉黛，没有一个比得上她。",
    "emotion": "赞美了少女的美丽动人，表达了诗人的爱慕之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_671",
    "title": "咸阳城东楼",
    "author": "许浑",
    "dynasty": "唐",
    "fullText": "一上高城万里愁，蒹葭杨柳似汀洲。溪云初起日沉阁，山雨欲来风满楼。鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。行人莫问当年事，故国东来渭水流。",
    "puzzleSentence": "山雨欲来风满楼",
    "scrambledWords": [
      "雨",
      "满",
      "山",
      "欲",
      "来",
      "风",
      "楼"
    ],
    "meaning": "登上百尺高楼，引我万里乡愁。芦苇杨柳丛生，好似家乡沙洲。乌云刚刚浮起在溪水边上，夕阳已经沉落楼阁后面。山雨即将来临，满楼风声飒飒。秦汉宫苑，一片荒凉。鸟儿落入乱草之中，秋蝉鸣叫枯黄叶间。来往的过客不要问从前的事，只有渭水一如既往地向东流。",
    "emotion": "抒发了诗人对历史变迁、国家衰败的无限感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_672",
    "title": "商山早行",
    "author": "温庭筠",
    "dynasty": "唐",
    "fullText": "晨起动征铎，客行悲故乡。鸡声茅店月，人迹板桥霜。槲叶落山路，枳花明驿墙。因思杜陵梦，凫雁满回塘。",
    "puzzleSentence": "鸡声茅店月",
    "scrambledWords": [
      "声",
      "鸡",
      "月",
      "店",
      "茅"
    ],
    "meaning": "黎明起床，车马的铃铎已震动；一路远行，游子悲思故乡。鸡声嘹亮，茅草店沐浴着晓月的余晖；板桥弥漫清霜，留下一行行先行客人的足迹。枯败的槲叶，落满了荒山的野路；淡白的枳花，鲜艳地开放在驿站的泥墙边。因而想起昨夜梦见杜陵的美好情景，一群群鸭和鹅，正嬉戏在岸边弯曲的湖塘里。",
    "emotion": "抒发了诗人羁旅他乡的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_673",
    "title": "贫女",
    "author": "秦韬玉",
    "dynasty": "唐",
    "fullText": "蓬门未识绮罗香，拟托良媒益自伤。谁爱风流高格调，共怜时世俭梳妆。敢将十指夸针巧，不把双眉斗画长。苦恨年年压金线，为他人作嫁衣裳。",
    "puzzleSentence": "为他人作嫁衣裳",
    "scrambledWords": [
      "他",
      "作",
      "为",
      "裳",
      "嫁",
      "人",
      "衣"
    ],
    "meaning": "贫家的女儿不识绮罗的芳香，想托个良媒说亲更感到悲伤。谁能爱我高尚的品格和情调，却都喜欢时下正流行的俭妆。敢夸十指灵巧针线做得精美，决不天天描眉与别人斗长。深恨年年手里拿着金线刺绣，都是替富人家小姐做嫁衣裳。",
    "emotion": "抒发了贫女的身世之悲，也表达了诗人怀才不遇的愤慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_674",
    "title": "渔翁",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "渔翁夜傍西岩宿，晓汲清湘燃楚竹。烟销日出不见人，欸乃一声山水绿。回看天际下中流，岩上无心云相逐。",
    "puzzleSentence": "欸乃一声山水绿",
    "scrambledWords": [
      "一",
      "绿",
      "乃",
      "山",
      "水",
      "声",
      "欸"
    ],
    "meaning": "渔翁晚上靠着西山歇宿，早上汲取清澈的湘江水，以楚竹为柴做饭。太阳出来云雾散尽不见人影，摇橹的声音从碧绿的山水中传出。回头望去渔舟已在天边向下漂流，山上的白云正在随意飘浮，相互追逐。",
    "emotion": "表达了诗人寄情山水、向往自由的心境，也暗含了孤寂的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_675",
    "title": "1. 从军行·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "烽火城西百尺楼，黄昏独上海风秋。更吹羌笛关山月，无那金闺万里愁。",
    "puzzleSentence": "无那金闺万里愁",
    "scrambledWords": [
      "金",
      "闺",
      "万",
      "里",
      "无",
      "愁",
      "那"
    ],
    "meaning": "烽火城西的百尺高楼，黄昏时分独自登上，海风带来阵阵秋意。又吹起羌笛《关山月》，无奈万里之外的闺中妻子，也在为我忧愁。",
    "emotion": "抒发戍边将士的思乡之情与报国壮志交织的复杂心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_676",
    "title": "2. 从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "秋",
      "照",
      "高",
      "长",
      "高",
      "月",
      "城"
    ],
    "meaning": "随着琵琶起舞，换上新的乐曲，却总离不开关山别离的旧情。边地的愁绪纷乱，听也听不尽，只有一轮高高的秋月，照耀着万里长城。",
    "emotion": "借边塞秋景，抒发将士久戍不归的愁绪与保家卫国的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_677",
    "title": "3. 从军行·其三",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "关城榆叶早疏黄，日暮云沙古战场。表请回军掩尘骨，莫教兵士哭龙荒。",
    "puzzleSentence": "莫教兵士哭龙荒",
    "scrambledWords": [
      "兵",
      "莫",
      "龙",
      "士",
      "哭",
      "教",
      "荒"
    ],
    "meaning": "关城的榆叶早已稀疏枯黄，黄昏时分，云沙弥漫的古战场。上表请求回军，掩埋将士的遗骨，不要让士兵在荒凉的龙荒之地哭泣。",
    "emotion": "表达了对将士的体恤与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_678",
    "title": "4. 从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "生",
      "吐",
      "已",
      "谷",
      "报",
      "浑",
      "擒"
    ],
    "meaning": "大漠之中，狂风卷沙，天色昏暗，战士们半卷着红旗，冲出军营大门。先头部队昨夜在洮河北岸激战，已经传来生擒敌首吐谷浑的捷报。",
    "emotion": "描绘了边塞战争的胜利场景，洋溢着豪迈的胜利喜悦与报国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_679",
    "title": "5. 塞下曲·其一",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "鹫翎金仆姑，燕尾绣蝥弧。独立扬新令，千营共一呼。",
    "puzzleSentence": "千营共一呼",
    "scrambledWords": [
      "一",
      "千",
      "呼",
      "共",
      "营"
    ],
    "meaning": "用鹫鸟羽毛装饰的金仆姑箭，燕尾形的绣蝥弧大旗。将军独立高岗，发布新的号令，千万个军营的士兵齐声呐喊响应。",
    "emotion": "刻画了将军的威严与军队的士气，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_680",
    "title": "6. 塞下曲·其二",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "林暗草惊风，将军夜引弓。平明寻白羽，没在石棱中。",
    "puzzleSentence": "没在石棱中",
    "scrambledWords": [
      "在",
      "石",
      "没",
      "中",
      "棱"
    ],
    "meaning": "昏暗的树林里，草突然被风吹动，将军以为有虎，连夜拉弓射箭。天亮去寻找那只白羽箭，发现它深深射入了石缝之中。",
    "emotion": "赞美了将军的勇武过人，展现了非凡的英雄气概",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_681",
    "title": "7. 塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "弓",
      "雪",
      "大",
      "满",
      "刀"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜逃跑。将军正要率领轻骑兵追击，大雪纷纷扬扬，落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_682",
    "title": "8. 塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "动",
      "山",
      "雷",
      "川",
      "鼓"
    ],
    "meaning": "野外的营帐里摆开盛大的宴席，羌戎的将士们庆贺凯旋。喝醉了，穿着金甲起舞，雷鸣般的鼓声震动了山川大地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_683",
    "title": "9. 前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "王",
      "先",
      "擒",
      "擒",
      "贼"
    ],
    "meaning": "拉弓要拉最强的，用箭要用最长的。射人先要射马，擒贼先要擒住他们的首领。杀人也要有节制，各个国家都有自己的疆界。如果能够制止侵略，哪里在于多杀人呢。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_684",
    "title": "10. 望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "请",
      "缨",
      "还",
      "欲",
      "长",
      "论",
      "功"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_685",
    "title": "11. 送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "刀",
      "雄",
      "取",
      "看",
      "宝"
    ],
    "meaning": "远行的游子面对飘飞的蓬草，挥动金鞭，骑着青白相间的战马。功名要在万里之外求取，心中的万千感慨都寄托在这一杯酒中。敌人的屏障在燕支山北，我们的京城在太白山以东。不要为离别惆怅，请看我手中宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_686",
    "title": "12. 蓟中作",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "策马自沙漠，长驱登塞垣。边城何萧条，白日黄云昏。一到征战处，每愁胡虏翻。岂无安边书，诸将已承恩。惆怅孙吴事，归来独闭门。",
    "puzzleSentence": "诸将已承恩",
    "scrambledWords": [
      "恩",
      "已",
      "承",
      "诸",
      "将"
    ],
    "meaning": "策马从沙漠而来，长驱直入登上边塞的城墙。边城是何等萧条，白日昏暗，黄云弥漫。一到这征战之地，常常为胡虏的叛乱而忧愁。难道没有安定边疆的策略，只是那些将领已经蒙受皇恩。我为孙吴兵法无用武之地而惆怅，归来后独自闭门不出。",
    "emotion": "抒发了报国无门的愤懑与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_687",
    "title": "13. 营州歌",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "营州少年厌原野，狐裘蒙茸猎城下。虏酒千钟不醉人，胡儿十岁能骑马。",
    "puzzleSentence": "胡儿十岁能骑马",
    "scrambledWords": [
      "岁",
      "胡",
      "十",
      "骑",
      "儿",
      "能",
      "马"
    ],
    "meaning": "营州的少年习惯了原野生活，穿着毛茸茸的狐皮袍子，在城下打猎。他们喝上千杯虏酒也不会醉，胡地的孩子十岁就能骑马。",
    "emotion": "描绘了边塞少年的勇武豪迈，充满异域风情与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_688",
    "title": "14. 送白少府送兵之陇右",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "践更登陇首，远别指临洮。为问关山事，何如州县劳。军容随赤羽，树色引青袍。谁断单于臂，今年太白高。",
    "puzzleSentence": "谁断单于臂",
    "scrambledWords": [
      "断",
      "谁",
      "臂",
      "单",
      "于"
    ],
    "meaning": "轮换服役登上陇首，远别家乡指向临洮。请问关山的战事，比起州县的辛劳如何。军队的容光随着红色的旗帜，树木的颜色引着青色的官袍。谁能斩断单于的臂膀，今年太白星高悬，预示着战事胜利。",
    "emotion": "表达了对将士的祝愿与渴望平定边疆的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_689",
    "title": "15. 军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "匹",
      "马",
      "还",
      "沙",
      "莫",
      "遣",
      "场"
    ],
    "meaning": "昨夜秋风吹进汉家关塞，北方的云彩和边塞的明月布满了西山。再次催促勇猛的将领追击骄横的敌人，不要让战场上的敌人有一匹马回去。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_690",
    "title": "16. 早秋山中作",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "无才不敢累明时，思向东溪守故篱。岂厌尚平婚嫁早，却嫌陶令去官迟。草间蛩响临秋急，山里蝉声薄暮悲。寂寞柴门人不到，空林独与白云期。",
    "puzzleSentence": "空林独与白云期",
    "scrambledWords": [
      "空",
      "林",
      "与",
      "白",
      "期",
      "独",
      "云"
    ],
    "meaning": "没有才能不敢拖累圣明的时代，想向东溪去守护故园的篱笆。不是厌烦尚平婚嫁太早，却是嫌弃陶潜辞官太迟。草间的蟋蟀叫声临近秋天更加急促，山里的蝉声到了傍晚更加悲凉。寂寞的柴门没有人来，空寂的林中我独自与白云相约。",
    "emotion": "虽有归隐之意，亦暗含怀才不遇、壮志难酬的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_691",
    "title": "17. 老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。汉兵奋迅如霹雳，虏骑崩腾畏蒺藜。卫青不败由天幸，李广无功缘数奇。自从弃置便衰朽，世事蹉跎成白首。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "师",
      "百",
      "万",
      "一",
      "当",
      "剑",
      "曾"
    ],
    "meaning": "十五二十岁的少年时期，步行就能夺得胡人的战马骑乘。射杀山中的白额猛虎，怎能输给邺下的黄须儿曹彰。一身转战三千里，一把宝剑曾抵挡百万雄师。汉兵奋勇迅疾如霹雳，敌人的骑兵崩逃畏惧蒺藜。卫青不败是由于天幸，李广无功是因为命运不好。自从被弃置不用便衰老腐朽，世事蹉跎成了白发老人。",
    "emotion": "追忆老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_692",
    "title": "18. 陇西行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "十里一走马，五里一扬鞭。都护军书至，匈奴围酒泉。关山正飞雪，烽戍断无烟。",
    "puzzleSentence": "匈奴围酒泉",
    "scrambledWords": [
      "围",
      "奴",
      "匈",
      "酒",
      "泉"
    ],
    "meaning": "十里就快马加鞭，五里就扬鞭疾驰。都护的紧急军书送到，匈奴包围了酒泉。关山之上正下着大雪，烽火台的烟火也断绝了。",
    "emotion": "描绘了边塞军情紧急的场景，表现了将士传递军情、保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_693",
    "title": "19. 陇头吟",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "长安少年游侠客，夜上戍楼看太白。陇头明月迥临关，陇上行人夜吹笛。关西老将不胜愁，驻马听之双泪流。身经大小百余战，麾下偏裨万户侯。苏武才为典属国，节旄落尽海西头。",
    "puzzleSentence": "身经大小百余战",
    "scrambledWords": [
      "战",
      "小",
      "百",
      "余",
      "大",
      "经",
      "身"
    ],
    "meaning": "长安的少年是游侠之客，夜晚登上戍楼观看太白星。陇头的明月远照边关，陇上的行人夜晚吹笛。关西的老将不胜忧愁，停马倾听，双泪直流。身经大小百余次战斗，部下的偏将裨将都封了万户侯。苏武才做了个典属国，节旄都落尽在海西头。",
    "emotion": "借老将的遭遇，抒发了壮志难酬、功高不赏的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_694",
    "title": "20. 送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "庭",
      "龙",
      "国",
      "取",
      "报"
    ],
    "meaning": "天上的天官移动了将星，汉地的柳条已经发青。万里之外刁斗声声，三军将士开出井陉。忘记自身安危辞别皇宫，为了报国攻取龙庭。怎能学习那些书生之辈，在窗间老死一部经书。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_695",
    "title": "21. 出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "血",
      "金",
      "未",
      "刀",
      "匣",
      "干",
      "里"
    ],
    "meaning": "刚跨上配了白玉鞍的宝马，战斗结束后，战场上月色凄寒。城头上的战鼓声还在震荡，刀匣里的金刀血迹还未干。",
    "emotion": "描绘了战后的场景，表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_696",
    "title": "22. 少年行·其一",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新丰美酒斗十千，咸阳游侠多少年。相逢意气为君饮，系马高楼垂柳边。",
    "puzzleSentence": "相逢意气为君饮",
    "scrambledWords": [
      "饮",
      "为",
      "意",
      "逢",
      "气",
      "君",
      "相"
    ],
    "meaning": "新丰的美酒一斗价值十千钱，咸阳的游侠大多是少年。相逢时意气相投，为君痛饮，把马系在高楼的垂柳边。",
    "emotion": "刻画了少年游侠的豪迈不羁、重义轻利的形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_697",
    "title": "23. 少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "侠",
      "犹",
      "闻",
      "死",
      "骨",
      "纵",
      "香"
    ],
    "meaning": "出身就做了汉朝的羽林郎，最初跟随骠骑将军征战渔阳。谁知道不去边疆吃苦，纵然死去，还能闻到侠骨的芳香。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_698",
    "title": "24. 少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "于",
      "射",
      "杀",
      "纷",
      "五",
      "纷",
      "单"
    ],
    "meaning": "一个人能拉开两张雕弓，千群的敌骑在他眼中就像没有一样。斜坐在金鞍上调整白羽箭，纷纷射杀了五个单于。",
    "emotion": "赞美了少年英雄的勇武无敌，充满建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_699",
    "title": "25. 少年行·其四",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "汉家君臣欢宴终，高议云台论战功。天子临轩赐侯印，将军佩出明光宫。",
    "puzzleSentence": "将军佩出明光宫",
    "scrambledWords": [
      "将",
      "明",
      "宫",
      "军",
      "出",
      "光",
      "佩"
    ],
    "meaning": "汉家君臣的欢宴结束，在高台上议论战功。天子亲临殿前赐予侯印，将军佩带着印信走出明光宫。",
    "emotion": "描绘了将士凯旋受封的荣耀场景，洋溢着建功立业的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_700",
    "title": "26. 关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "几",
      "里",
      "风",
      "长",
      "万"
    ],
    "meaning": "明月从天山升起，出没在苍茫的云海之间。长风奔腾几万里，吹过了玉门关。汉朝军队曾在白登道上激战，胡人觊觎着青海湾。自古以来的征战之地，很少有人能活着回去。戍边的将士望着边地景色，思念家乡，大多面带愁容。故乡的高楼在这个夜晚，叹息声应该没有停歇。",
    "emotion": "描绘了边塞的壮阔与战争的残酷，抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_701",
    "title": "27. 战城南",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "去年战，桑干源；今年战，葱河道。洗兵条支海上波，放马天山雪中草。万里长征战，三军尽衰老。匈奴以杀戮为耕作，古来唯见白骨黄沙田。秦家筑城备胡处，汉家还有烽火燃。烽火燃不息，征战无已时。野战格斗死，败马号鸣向天悲。",
    "puzzleSentence": "征战无已时",
    "scrambledWords": [
      "时",
      "征",
      "无",
      "战",
      "已"
    ],
    "meaning": "去年在桑干源作战，今年在葱河道作战。在条支海的波涛中洗兵器，在天山的雪中草上放马。万里长征作战，三军将士都已衰老。匈奴以杀戮为耕作，自古以来只看见白骨黄沙田。秦朝筑城防备胡人的地方，汉朝还有烽火在燃烧。烽火燃烧不息，征战没有停止的时候。野外战斗格斗而死，战败的战马向天悲号。",
    "emotion": "揭露了战争的残酷，抒发了对和平的渴望与将士的悲壮豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_702",
    "title": "28. 白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "弄",
      "宝",
      "刀",
      "杯",
      "三"
    ],
    "meaning": "龙马有着花雪般的鬃毛，金鞍上坐着五陵的豪杰。秋霜般锋利的切玉剑，落日般明亮的明珠袍。侍奉君王斗鸡，轩车华盖是何等高大。弓箭能摧折南山的猛虎，身手能接住太行的猿猴。酒后竞相展现风采，三杯酒下肚就舞动宝刀。杀人如同剪草，与剧孟一同遨游。发愤离开函谷关，从军前往临洮。叱咤风云经历百战，匈奴全都奔逃。",
    "emotion": "刻画了一位武艺高强、渴望建功立业的侠客形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_703",
    "title": "29. 塞下曲·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "五月天山雪，无花只有寒。笛中闻折柳，春色未曾看。晓战随金鼓，宵眠抱玉鞍。愿将腰下剑，直为斩楼兰。",
    "puzzleSentence": "直为斩楼兰",
    "scrambledWords": [
      "斩",
      "直",
      "为",
      "兰",
      "楼"
    ],
    "meaning": "五月的天山仍有积雪，没有鲜花只有严寒。笛声中听到《折杨柳》的曲调，却从未见过春色。清晨作战随着金鼓，夜晚睡眠抱着玉鞍。愿用腰下的宝剑，径直为了斩杀楼兰王。",
    "emotion": "表现了将士不畏严寒、奋勇杀敌、报效国家的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_704",
    "title": "30. 塞下曲·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天兵下北荒，胡马欲南饮。横戈从百战，直为衔恩甚。握雪海上餐，拂沙陇头寝。何当破月氏，然后方高枕。",
    "puzzleSentence": "何当破月氏",
    "scrambledWords": [
      "月",
      "氏",
      "何",
      "破",
      "当"
    ],
    "meaning": "天朝的军队开赴北方荒原，胡人的战马想向南饮水。横持戈矛随从百战，只是为了报答深厚的皇恩。握雪在海上就餐，拂去沙粒在陇头睡眠。何时才能攻破月氏，然后方才可以高枕无忧。",
    "emotion": "抒发了将士渴望平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_705",
    "title": "31. 塞下曲·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "骏马似风飙，鸣鞭出渭桥。弯弓辞汉月，插羽破天骄。阵解星芒尽，营空海雾消。功成画麟阁，独有霍嫖姚。",
    "puzzleSentence": "功成画麟阁",
    "scrambledWords": [
      "麟",
      "阁",
      "画",
      "成",
      "功"
    ],
    "meaning": "骏马像狂风一样，挥动马鞭驶出渭桥。弯弓辞别汉家明月，插上羽箭攻破天之骄子的敌军。战阵解散，星芒消失，军营空寂，海雾消散。功成之后画像在麟阁，只有嫖姚校尉霍去病。",
    "emotion": "赞美了将士的英勇善战与建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_706",
    "title": "32. 塞下曲·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "塞虏乘秋下，天兵出汉家。将军分虎竹，战士卧龙沙。边月随弓影，胡霜拂剑花。玉关殊未入，少妇莫长嗟。",
    "puzzleSentence": "胡霜拂剑花",
    "scrambledWords": [
      "剑",
      "花",
      "胡",
      "霜",
      "拂"
    ],
    "meaning": "边塞的敌人趁着秋天南下，天朝的军队从汉家出发。将军分领兵符，战士卧宿在龙沙。边地的明月随着弓影，胡地的寒霜拂过剑花。玉门关还没有进入，少妇不要长久叹息。",
    "emotion": "描绘了边塞战争的场景，表现了将士的英勇与壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "autumn"
    ]
  },
  {
    "id": "NEW_707",
    "title": "33. 胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "月",
      "入",
      "敌",
      "摧",
      "白",
      "可",
      "太"
    ],
    "meaning": "严寒的风吹霜，海上的草木凋零，筋骨精壮的胡马十分骄横。汉家的战士三十万，将军兼领如同嫖姚校尉霍去病。流星般的白羽箭插在腰间，秋莲般的剑花光芒出匣。天朝的军队照雪开下玉门关，敌人的箭像沙子一样射向金甲。云龙风虎全都交相回旋，太白星侵入月亮，敌人可以被摧毁。",
    "emotion": "描绘了一场壮阔的战争场面，抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_708",
    "title": "34. 送梁公昌从信安王北征",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "入幕推英选，捐书事远戎。高谈百战术，郁作万夫雄。起舞莲花剑，行歌明月弓。将飞天地阵，兵出塞垣通。祖席留丹景，征麾拂彩虹。旋应献凯入，麟阁伫深功。",
    "puzzleSentence": "郁作万夫雄",
    "scrambledWords": [
      "万",
      "郁",
      "雄",
      "夫",
      "作"
    ],
    "meaning": "进入幕府推举英才，舍弃书本从事远方的军事。高谈各种战术，郁郁成为万夫之雄。起舞挥舞莲花剑，行歌唱咏明月弓。将要布下天地之阵，军队开出边塞相通。饯行的宴席留下红日，出征的旗帜拂过彩虹。不久就应该献捷入朝，麟阁等待着深厚的功勋。",
    "emotion": "表达了对友人的赞美与渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_709",
    "title": "35. 登邯郸洪波台置酒观发兵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "我把两赤羽，来游燕赵间。天狼正可射，感激无时闲。观兵洪波台，倚剑望玉关。请缨不系越，且向燕然山。风引龙虎旗，歌钟昔追攀。击筑落高月，投壶破愁颜。遥知百战胜，定扫鬼方还。",
    "puzzleSentence": "定扫鬼方还",
    "scrambledWords": [
      "定",
      "鬼",
      "还",
      "方",
      "扫"
    ],
    "meaning": "我手持两支赤羽箭，来游览燕赵之间。天狼星正可以射杀，心中感激没有闲暇。在洪波台观看发兵，倚着宝剑遥望玉门关。请求长缨不系住南越，暂且向燕然山进发。风吹引动龙虎旗，歌钟之声昔日追攀。击筑声落，高月当空，投壶游戏破除愁颜。遥知百战百胜，一定扫平鬼方归来。",
    "emotion": "抒发了诗人渴望投笔从戎、平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_710",
    "title": "36. 豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "扫",
      "顽",
      "凶",
      "为",
      "君"
    ],
    "meaning": "胡风吹动代地的战马，向北拥向鲁阳关。吴地的士兵映照海上的白雪，向西讨伐何时归还。半渡上辽津，黄云凄惨没有颜色。老母与儿子分别，在野草间呼天抢地。白马绕着旌旗，悲鸣着追攀。白杨在秋月中显得凄苦，早早落在豫章山。本是太平盛世的人，斩杀敌虏向来不熟练。怎能吝惜战斗而死，为君王扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_711",
    "title": "37. 咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "若",
      "东",
      "无",
      "志",
      "吴"
    ],
    "meaning": "二十岁就擅长笔墨，才华出众博览群书。著论以《过秦论》为准则，作赋以《子虚赋》为范本。边城苦于响箭的警报，羽书飞速传向京都。虽然不是披甲戴胄的武士，往日也曾阅读司马穰苴的兵书。长啸激发清风，志向好似没有东吴。铅刀贵在能一割，梦想施展美好的宏图。向左望去澄清江湘，向右盼安定羌胡。功成之后不接受爵位，长揖之后回归田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_712",
    "title": "38. 咏史·其二",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "郁郁涧底松，离离山上苗。以彼径寸茎，荫此百尺条。世胄蹑高位，英俊沉下僚。地势使之然，由来非一朝。金张藉旧业，七叶珥汉貂。冯公岂不伟，白首不见招。",
    "puzzleSentence": "英俊沉下僚",
    "scrambledWords": [
      "下",
      "僚",
      "英",
      "俊",
      "沉"
    ],
    "meaning": "茂密的涧底青松，繁茂的山上小苗。凭借那径寸的茎干，遮蔽这百尺的枝条。世家子弟登上高位，英俊之才沉沦下僚。地势使它这样，由来不是一朝一夕。金张两家凭借旧业，七代人都在汉朝佩戴貂尾。冯唐难道不伟大，头发白了也不被招用。",
    "emotion": "借咏史抒发了怀才不遇的愤懑与渴望施展抱负的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_713",
    "title": "39. 咏史·其三",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "吾希段干木，偃息藩魏君。吾慕鲁仲连，谈笑却秦军。当世贵不羁，遭难能解纷。功成耻受赏，高节卓不群。临组不肯绁，对珪宁肯分。连玺曜前庭，比之犹浮云。",
    "puzzleSentence": "谈笑却秦军",
    "scrambledWords": [
      "谈",
      "军",
      "却",
      "笑",
      "秦"
    ],
    "meaning": "我仰慕段干木，安卧就能保卫魏国君主。我羡慕鲁仲连，谈笑之间就能退却秦军。当世之人贵在不受束缚，遭遇危难能排解纠纷。功成之后以受赏为耻，高尚的节操卓越不群。面对印绶不肯系结，面对玉珪怎能肯分。连串的印玺照耀前庭，比起这些志向，它们还如同浮云。",
    "emotion": "赞美了古代高士的高风亮节，抒发了自己功成不受赏、志在天下的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_714",
    "title": "40. 咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "气",
      "缨",
      "冲",
      "长",
      "猛"
    ],
    "meaning": "燕太子丹善于养士，立志报复强大的秦国。招集百夫之良将，年底得到了荆轲。君子为知己而死，提剑离开燕京。白色的骏马在大道上嘶鸣，慷慨激昂地送我出行。雄发直指高冠，猛气冲过长缨。在易水上饮酒饯行，四座排列着群英。高渐离击打着悲怆的筑，宋意高声歌唱。萧萧的哀风逝去，淡淡的寒波产生。商音演奏更让人流涕，羽音演奏让壮士心惊。心中知道去而不归，将会留下后世的名声。登车之后何时回头，车盖飞驰进入秦庭。凌厉超越万里，曲折经过千城。地图穷尽，事情自然发生，豪主正在怔营。可惜啊剑术生疏，奇功于是不能成就。其人虽然已死，千年之后还有余情。",
    "emotion": "歌颂了荆轲刺秦王的英勇壮举，抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_715",
    "title": "41. 代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "死",
      "身",
      "为",
      "国",
      "殇"
    ],
    "meaning": "羽书从边亭升起，烽火传入咸阳。征召军队屯驻广武，分兵救援朔方。深秋时节，弓箭强劲，敌人的战阵精密且强大。天子按剑发怒，使者遥遥相望。军队像雁行一样沿着石径，像鱼贯一样度过飞梁。箫鼓之声流露出汉家的情思，旌旗铠甲覆盖着胡地的寒霜。疾风从边塞冲起，沙砾自然飘扬。马毛蜷缩如刺猬，角弓不能拉开。时局危急显现臣子的节操，世道混乱识别忠良。投身报答明主，身死成为国殇。",
    "emotion": "描绘了边塞战争的艰苦，抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_716",
    "title": "42. 拟行路难·其六",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "对案不能食，拔剑击柱长叹息。丈夫生世会几时，安能蹀躞垂羽翼。弃置罢官去，还家自休息。朝出与亲辞，暮还在亲侧。弄儿床前戏，看妇机中织。自古圣贤尽贫贱，何况我辈孤且直。",
    "puzzleSentence": "拔剑击柱长叹息",
    "scrambledWords": [
      "击",
      "柱",
      "拔",
      "息",
      "长",
      "剑",
      "叹"
    ],
    "meaning": "面对食案不能进食，拔出宝剑击柱长长叹息。大丈夫生在世上能有几时，怎能小步徘徊、垂落羽翼。弃置罢官离去，回家自己休息。早晨出去与亲人辞别，傍晚回来在亲人身边。在床前与孩子嬉戏，看妻子在机中织布。自古以来圣贤都贫贱，何况我们这些孤高且正直的人。",
    "emotion": "抒发了怀才不遇的愤懑与渴望施展抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_717",
    "title": "43. 白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "忽",
      "视",
      "死",
      "如",
      "归"
    ],
    "meaning": "白马装饰着金色的马笼头，连续轻快地向西北奔驰。请问是谁家的子弟，是幽并的游侠少年。年少时离开家乡，名声传扬到沙漠边陲。往日手持良弓，楛木箭是何等参差。拉弓射破左边的靶子，右边发射摧折月支。仰手接住飞猱，俯身射散马蹄。敏捷胜过猴猿，勇猛剽悍如同豹螭。边城多有紧急警报，敌人的骑兵数次迁移。羽书从北方传来，催马登上高堤。长驱直入践踏匈奴，向左回顾欺凌鲜卑。投身在锋刃顶端，性命怎能顾惜。父母尚且不顾，何谈儿子与妻子。名字编在壮士的名册，不能心中顾念私情。捐躯奔赴国难，看待死亡忽然如同回家。",
    "emotion": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_718",
    "title": "44. 薤露行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "惟汉廿二世，所任诚不良。沐猴而冠带，知小而谋强。犹豫不敢断，因狩执君王。白虹为贯日，己亦先受殃。贼臣持国柄，杀主灭宇京。荡覆帝基业，宗庙以燔丧。播越西迁移，号泣而且行。瞻彼洛城郭，微子为哀伤。",
    "puzzleSentence": "贼臣持国柄",
    "scrambledWords": [
      "柄",
      "国",
      "贼",
      "臣",
      "持"
    ],
    "meaning": "汉朝到了第二十二代，所任用的人实在不好。像猕猴一样戴着帽子系着腰带，智慧小而谋略强。犹豫不敢决断，趁着君主出巡而劫持君王。白虹贯穿太阳，自己也先遭受祸殃。贼臣掌握国家权柄，杀害君主毁灭京城。颠覆帝王的基业，宗庙因此焚烧丧亡。流离向西迁移，号哭着而且前行。远望那洛阳城郭，像微子一样为它哀伤。",
    "emotion": "抒发了对国家动乱的悲痛与渴望平定天下、重整乾坤的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_719",
    "title": "45. 蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "姓",
      "以",
      "万",
      "亡",
      "死"
    ],
    "meaning": "关东有仗义的人士，兴兵讨伐那些凶恶的人。最初约定在盟津会师，心意都在咸阳。军队会合但力量不齐，犹豫不前像雁行一样。权势利益使人争斗，随后还自相残杀。淮南的弟弟称号皇帝，在北方刻制玉玺。铠甲生了虮子虱子，百姓因此死亡。白骨暴露在野外，千里没有鸡鸣。百姓一百个留下一个，想到这些让人断肠。",
    "emotion": "揭露了军阀混战的残酷，抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_720",
    "title": "46. 短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "天",
      "下",
      "归",
      "心"
    ],
    "meaning": "面对美酒应当高歌，人生能有多少时光。譬如早晨的露水，逝去的日子苦于太多。慷慨激昂，忧思难以忘怀。用什么解除忧愁，只有杜康酒。青青的是你的衣领，悠悠的是我的心境。只为你的缘故，沉思吟咏到如今。鹿群呦呦鸣叫，在野外吃着艾蒿。我有尊贵的客人，弹瑟吹笙欢迎。明亮如同月亮，何时可以摘取。忧愁从心中产生，不能断绝。越过田间小路，劳驾你前来探望。久别重逢畅谈宴饮，心中怀念旧日的恩情。月光明亮星星稀少，乌鸦喜鹊向南飞。绕着树木飞了三圈，哪个树枝可以依靠。山不满足于高，海不满足于深。周公吐哺，天下人都归向我心。",
    "emotion": "抒发了诗人渴望招揽贤才、统一天下、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_721",
    "title": "47. 观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "汉",
      "灿",
      "烂",
      "星"
    ],
    "meaning": "向东登上碣石山，来观赏大海。海水多么宽阔浩荡，山岛高高地挺立在海边。树木和百草长得十分繁茂。秋风吹动树木发出悲凉的声音，海中涌着巨大的海浪。太阳和月亮的运行，好像是从这浩瀚的海洋中发出的。银河星光灿烂，好像是从这浩瀚的海洋中产生出来的。我很高兴，就用这首诗歌来表达自己内心的志向。",
    "emotion": "描绘了大海的壮阔景象，抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_722",
    "title": "48. 龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "心",
      "壮",
      "不",
      "已"
    ],
    "meaning": "神龟虽然长寿，但也有死亡的时候。腾蛇虽然能乘雾飞行，终究也会化为土灰。年老的千里马虽然伏在马槽旁，雄心壮志仍是驰骋千里。壮志凌云的人士即便到了晚年，奋发思进的心也永不止息。人寿命的长短，不只是由上天决定。只要调养好身心，就可以益寿延年。我很高兴，就用这首诗歌来表达自己内心的志向。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_723",
    "title": "49. 苦寒行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "北上太行山，艰哉何巍巍。羊肠坂诘屈，车轮为之摧。树木何萧瑟，北风声正悲。熊罴对我蹲，虎豹夹路啼。溪谷少人民，雪落何霏霏。延颈长叹息，远行多所怀。我心何怫郁，思欲一东归。水深桥梁绝，中路正徘徊。迷惑失故路，薄暮无宿栖。行行日已远，人马同时饥。担囊行取薪，斧冰持作糜。悲彼东山诗，悠悠使我哀。",
    "puzzleSentence": "艰哉何巍巍",
    "scrambledWords": [
      "何",
      "巍",
      "艰",
      "巍",
      "哉"
    ],
    "meaning": "向北登上太行山，艰难啊多么巍峨。羊肠坂曲折盘旋，车轮因此被摧毁。树木多么萧瑟，北风的声音正悲凉。熊罴对着我蹲坐，虎豹夹路啼叫。溪谷很少有人烟，雪花飘落多么纷纷。伸长脖子长长叹息，远行有很多怀念。我的心中多么愤懑，想要向东归去。水深桥梁断绝，中途正在徘徊。迷惑失去旧路，傍晚没有住宿栖息的地方。走啊走啊日子已经久远，人马同时饥饿。担着行囊去取柴薪，凿开冰块拿来做粥。悲伤那《东山》诗，悠悠让我哀伤。",
    "emotion": "描绘了行军的艰苦，抒发了诗人平定天下、不畏艰险的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_724",
    "title": "50. 却东西门行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "鸿雁出塞北，乃在无人乡。举翅万里余，行止自成行。冬节食南稻，春日复北翔。田中有转蓬，随风远飘扬。长与故根绝，万岁不相当。奈何此征夫，安得驱四方。戎马不解鞍，铠甲不离傍。冉冉老将至，何时返故乡。神龙藏深泉，猛兽步高冈。狐死归首丘，故乡安可忘。",
    "puzzleSentence": "戎马不解鞍",
    "scrambledWords": [
      "戎",
      "鞍",
      "不",
      "解",
      "马"
    ],
    "meaning": "鸿雁从塞北飞出，就在那无人的地方。展翅飞翔万里有余，飞行停止自然成行。冬天吃南方的稻谷，春天又向北飞翔。田中有转蓬草，随风远远飘扬。长久与故根断绝，万年不能相当。无奈这些征夫，怎能驱驰四方。战马不解除马鞍，铠甲不离开身旁。渐渐衰老将要到来，何时返回故乡。神龙藏在深泉，猛兽走在高冈。狐狸死时头朝向山丘，故乡怎能忘记。",
    "emotion": "抒发了征夫的思乡之情与长期征战、渴望建功立业、荣归故里的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_725",
    "title": "从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "擒",
      "浑",
      "谷",
      "生",
      "吐",
      "报",
      "已"
    ],
    "meaning": "大漠中风沙弥漫，天色昏暗，战士们半卷红旗，奋勇冲出军营。先头部队昨夜在洮河北激战，现已传来捷报，活捉了敌首吐谷浑。",
    "emotion": "歌颂了边塞将士英勇善战、所向披靡的英雄气概与胜利豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_726",
    "title": "塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "雪",
      "弓",
      "刀",
      "满",
      "大"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜色仓皇逃跑。将军正要率领轻骑兵追击，纷飞的大雪落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_727",
    "title": "军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "沙",
      "马",
      "匹",
      "场",
      "还",
      "遣",
      "莫"
    ],
    "meaning": "昨夜秋风吹进边关，寒云冷月笼罩着西山。严令催促猛将追击骄横的敌人，决不让敌人有一兵一马从战场上逃回。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_728",
    "title": "老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "曾",
      "师",
      "万",
      "百",
      "一",
      "剑",
      "当"
    ],
    "meaning": "追忆老将年轻时的英勇，步行夺取胡人马匹，射杀猛虎，转战三千里，一把剑曾抵挡百万雄师。",
    "emotion": "歌颂了老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_729",
    "title": "少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "死",
      "犹",
      "骨",
      "侠",
      "香",
      "闻",
      "纵"
    ],
    "meaning": "年轻时就做了皇家羽林郎，跟随将军征战渔阳。谁能不知边疆的艰苦，但纵然战死，侠骨依然流芳百世。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_730",
    "title": "塞下曲·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "五月天山雪，无花只有寒。笛中闻折柳，春色未曾看。晓战随金鼓，宵眠抱玉鞍。愿将腰下剑，直为斩楼兰。",
    "puzzleSentence": "直为斩楼兰",
    "scrambledWords": [
      "为",
      "直",
      "斩",
      "兰",
      "楼"
    ],
    "meaning": "五月的天山仍有积雪，没有鲜花只有严寒。笛声中传来《折杨柳》，却从未见过春色。白天随战鼓作战，夜晚抱着马鞍睡觉。愿用腰下的宝剑，为国家斩杀楼兰王。",
    "emotion": "表现了将士不畏艰苦、奋勇杀敌、报效国家的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_731",
    "title": "白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "杯",
      "三",
      "弄",
      "刀",
      "宝"
    ],
    "meaning": "刻画了一位武艺高强、意气风发的侠客形象，他酒后舞刀，从军报国，历经百战，令敌人闻风丧胆。",
    "emotion": "充满了渴望建功立业、纵横天下的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_732",
    "title": "胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "月",
      "摧",
      "入",
      "敌",
      "可",
      "太",
      "白"
    ],
    "meaning": "描绘了一场壮阔的战争场面，汉军将士英勇无畏，预示着必将大破敌军。",
    "emotion": "抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_733",
    "title": "咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "无",
      "东",
      "若",
      "志",
      "吴"
    ],
    "meaning": "诗人自谓博览群书，虽非武士，却深通兵法，渴望施展宏图，平定天下，功成之后便归隐田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_734",
    "title": "代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "为",
      "殇",
      "死",
      "身",
      "国"
    ],
    "meaning": "描绘了边塞战争的艰苦环境和将士们的英勇无畏，表达了他们为报君主、为国捐躯的决心。",
    "emotion": "抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_735",
    "title": "白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "归",
      "忽",
      "死",
      "如",
      "视"
    ],
    "meaning": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象。",
    "emotion": "充满了为国献身、义无反顾的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_736",
    "title": "短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "心",
      "归",
      "下",
      "天"
    ],
    "meaning": "诗人感叹人生短暂，渴望招揽天下贤才，共同完成统一天下的大业。",
    "emotion": "抒发了诗人胸怀天下、求贤若渴、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_737",
    "title": "观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "烂",
      "星",
      "灿",
      "汉"
    ],
    "meaning": "诗人登上碣石山，眺望大海的壮阔景象，想象日月星辰都出自大海之中。",
    "emotion": "抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_738",
    "title": "龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "心",
      "不",
      "已",
      "壮"
    ],
    "meaning": "诗人认为生命终有尽头，但有壮志的人即便年老，雄心壮志也永不停止。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_739",
    "title": "南园十三首·其五",
    "author": "李贺",
    "dynasty": "唐",
    "fullText": "男儿何不带吴钩，收取关山五十州。请君暂上凌烟阁，若个书生万户侯。",
    "puzzleSentence": "男儿何不带吴钩",
    "scrambledWords": [
      "不",
      "何",
      "钩",
      "男",
      "带",
      "吴",
      "儿"
    ],
    "meaning": "诗人激励男子汉应投身军旅，收复失地，建功立业，而非埋头读书。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的豪情壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_740",
    "title": "破阵子·为陈同甫赋壮词以寄之",
    "author": "辛弃疾",
    "dynasty": "宋",
    "fullText": "醉里挑灯看剑，梦回吹角连营。八百里分麾下炙，五十弦翻塞外声，沙场秋点兵。马作的卢飞快，弓如霹雳弦惊。了却君王天下事，赢得生前身后名。可怜白发生。",
    "puzzleSentence": "了却君王天下事",
    "scrambledWords": [
      "事",
      "了",
      "君",
      "却",
      "王",
      "下",
      "天"
    ],
    "meaning": "追忆了当年的军旅生活，描绘了壮阔的战斗场面，表达了收复失地、建功立业的理想。",
    "emotion": "抒发了词人渴望杀敌报国、建功立业的壮志与壮志难酬的悲愤",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_741",
    "title": "满江红·写怀",
    "author": "岳飞",
    "dynasty": "宋",
    "fullText": "怒发冲冠，凭栏处、潇潇雨歇。抬望眼、仰天长啸，壮怀激烈。三十功名尘与土，八千里路云和月。莫等闲、白了少年头，空悲切。靖康耻，犹未雪。臣子恨，何时灭。驾长车，踏破贺兰山缺。壮志饥餐胡虏肉，笑谈渴饮匈奴血。待从头、收拾旧山河，朝天阙。",
    "puzzleSentence": "壮志饥餐胡虏肉",
    "scrambledWords": [
      "志",
      "壮",
      "胡",
      "虏",
      "饥",
      "肉",
      "餐"
    ],
    "meaning": "词人抒发了对敌人的刻骨仇恨和报仇雪耻的坚定决心，表达了收复失地、统一祖国的强烈愿望。",
    "emotion": "充满了精忠报国、气吞山河的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_742",
    "title": "书愤",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "早岁那知世事艰，中原北望气如山。楼船夜雪瓜洲渡，铁马秋风大散关。塞上长城空自许，镜中衰鬓已先斑。出师一表真名世，千载谁堪伯仲间。",
    "puzzleSentence": "中原北望气如山",
    "scrambledWords": [
      "中",
      "气",
      "望",
      "山",
      "如",
      "北",
      "原"
    ],
    "meaning": "诗人回忆早年壮志，渴望收复中原，虽历经坎坷，壮志未酬，但仍以诸葛亮自勉。",
    "emotion": "抒发了诗人渴望收复失地、壮志难酬的悲愤与爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_743",
    "title": "十一月四日风雨大作·其二",
    "author": "陆游",
    "dynasty": "宋",
    "fullText": "僵卧孤村不自哀，尚思为国戍轮台。夜阑卧听风吹雨，铁马冰河入梦来。",
    "puzzleSentence": "尚思为国戍轮台",
    "scrambledWords": [
      "思",
      "戍",
      "为",
      "轮",
      "尚",
      "国",
      "台"
    ],
    "meaning": "诗人年老体衰，卧病在床，却依然心系国家，渴望为国戍边，连梦中都是征战沙场的场景。",
    "emotion": "抒发了诗人至死不渝的爱国情怀和渴望建功立业的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_744",
    "title": "过零丁洋",
    "author": "文天祥",
    "dynasty": "宋",
    "fullText": "辛苦遭逢起一经，干戈寥落四周星。山河破碎风飘絮，身世浮沉雨打萍。惶恐滩头说惶恐，零丁洋里叹零丁。人生自古谁无死，留取丹心照汗青。",
    "puzzleSentence": "留取丹心照汗青",
    "scrambledWords": [
      "留",
      "心",
      "丹",
      "汗",
      "青",
      "照",
      "取"
    ],
    "meaning": "诗人回顾自己的一生，面对国破家亡的绝境，表明了自己舍生取义、为国捐躯的决心。",
    "emotion": "表现了诗人视死如归的英雄气概和崇高的民族气节",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_745",
    "title": "夏日绝句",
    "author": "李清照",
    "dynasty": "宋",
    "fullText": "生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。",
    "puzzleSentence": "死亦为鬼雄",
    "scrambledWords": [
      "为",
      "亦",
      "雄",
      "鬼",
      "死"
    ],
    "meaning": "诗人借赞颂项羽宁死不屈的英雄气概，讽刺南宋朝廷的苟且偷生，表达了自己的人生抱负。",
    "emotion": "抒发了诗人的爱国情怀与宁为玉碎、不为瓦全的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_746",
    "title": "剑客",
    "author": "贾岛",
    "dynasty": "唐",
    "fullText": "十年磨一剑，霜刃未曾试。今日把示君，谁有不平事。",
    "puzzleSentence": "十年磨一剑",
    "scrambledWords": [
      "年",
      "十",
      "一",
      "剑",
      "磨"
    ],
    "meaning": "诗人以剑客自比，花费十年时间磨砺一把宝剑，如今要用来铲除世间不平。",
    "emotion": "抒发了诗人怀才待试、渴望施展抱负、为民除害的壮志",
    "grade": "初中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_747",
    "title": "望岳",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "岱宗夫如何？齐鲁青未了。造化钟神秀，阴阳割昏晓。荡胸生曾云，决眦入归鸟。会当凌绝顶，一览众山小。",
    "puzzleSentence": "会当凌绝顶",
    "scrambledWords": [
      "绝",
      "顶",
      "会",
      "当",
      "凌"
    ],
    "meaning": "诗人描绘了泰山的雄伟壮丽，表达了自己一定要登上泰山顶峰，俯瞰群山的决心。",
    "emotion": "抒发了诗人不怕困难、敢于攀登、俯视一切的雄心壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_748",
    "title": "行路难·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "金樽清酒斗十千，玉盘珍羞直万钱。停杯投箸不能食，拔剑四顾心茫然。欲渡黄河冰塞川，将登太行雪满山。闲来垂钓碧溪上，忽复乘舟梦日边。行路难，行路难，多歧路，今安在？长风破浪会有时，直挂云帆济沧海。",
    "puzzleSentence": "直挂云帆济沧海",
    "scrambledWords": [
      "直",
      "云",
      "帆",
      "济",
      "沧",
      "挂",
      "海"
    ],
    "meaning": "诗人感叹人生道路的艰难，但坚信自己终有一天能乘风破浪，实现理想。",
    "emotion": "抒发了诗人虽遭挫折但仍乐观自信、渴望实现政治抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_749",
    "title": "将进酒",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "君不见黄河之水天上来，奔流到海不复回。君不见高堂明镜悲白发，朝如青丝暮成雪。人生得意须尽欢，莫使金樽空对月。天生我材必有用，千金散尽还复来。",
    "puzzleSentence": "天生我材必有用",
    "scrambledWords": [
      "用",
      "天",
      "我",
      "材",
      "生",
      "有",
      "必"
    ],
    "meaning": "诗人感叹时光易逝，人生短暂，但坚信自己的才华终将有用武之地。",
    "emotion": "抒发了诗人乐观自信、旷达不羁、渴望施展才华的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_750",
    "title": "江城子·密州出猎",
    "author": "苏轼",
    "dynasty": "宋",
    "fullText": "老夫聊发少年狂，左牵黄，右擎苍，锦帽貂裘，千骑卷平冈。为报倾城随太守，亲射虎，看孙郎。酒酣胸胆尚开张。鬓微霜，又何妨！持节云中，何日遣冯唐？会挽雕弓如满月，西北望，射天狼。",
    "puzzleSentence": "会挽雕弓如满月",
    "scrambledWords": [
      "满",
      "雕",
      "弓",
      "月",
      "如",
      "会",
      "挽"
    ],
    "meaning": "词人描绘了出猎的壮观场面，抒发了自己渴望报效国家、抗击外敌的豪情壮志。",
    "emotion": "表现了词人老当益壮、渴望建功立业的爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_751",
    "title": "念奴娇·赤壁怀古",
    "author": "苏轼",
    "dynasty": "宋",
    "fullText": "大江东去，浪淘尽，千古风流人物。故垒西边，人道是，三国周郎赤壁。乱石穿空，惊涛拍岸，卷起千堆雪。江山如画，一时多少豪杰。遥想公瑾当年，小乔初嫁了，雄姿英发。羽扇纶巾，谈笑间，樯橹灰飞烟灭。故国神游，多情应笑我，早生华发。人生如梦，一尊还酹江月。",
    "puzzleSentence": "谈笑间，樯橹灰飞烟灭",
    "scrambledWords": [
      "谈",
      "橹",
      "灰",
      "烟",
      "，",
      "樯",
      "飞",
      "间",
      "灭",
      "笑"
    ],
    "meaning": "词人追忆周瑜的英雄业绩，感叹自己壮志难酬，抒发了对古代英雄的仰慕之情。",
    "emotion": "充满了对建功立业的向往与豁达的历史情怀",
    "grade": null,
    "reward": {
      "wood": 45,
      "poetryPoint": 150
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_752",
    "title": "永遇乐·京口北固亭怀古",
    "author": "辛弃疾",
    "dynasty": "宋",
    "fullText": "千古江山，英雄无觅，孙仲谋处。舞榭歌台，风流总被，雨打风吹去。斜阳草树，寻常巷陌，人道寄奴曾住。想当年，金戈铁马，气吞万里如虎。元嘉草草，封狼居胥，赢得仓皇北顾。四十三年，望中犹记，烽火扬州路。可堪回首，佛狸祠下，一片神鸦社鼓。凭谁问：廉颇老矣，尚能饭否？",
    "puzzleSentence": "气吞万里如虎",
    "scrambledWords": [
      "里",
      "虎",
      "万",
      "吞",
      "气",
      "如"
    ],
    "meaning": "词人登高怀古，赞颂历史英雄，表达了自己虽年老但仍渴望为国效力、收复失地的壮志。",
    "emotion": "抒发了词人深沉的爱国情怀与壮志未酬的悲愤",
    "grade": null,
    "reward": {
      "wood": 25,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_753",
    "title": "渔家傲·秋思",
    "author": "范仲淹",
    "dynasty": "宋",
    "fullText": "塞下秋来风景异，衡阳雁去无留意。四面边声连角起，千嶂里，长烟落日孤城闭。浊酒一杯家万里，燕然未勒归无计。羌管悠悠霜满地，人不寐，将军白发征夫泪。",
    "puzzleSentence": "燕然未勒归无计",
    "scrambledWords": [
      "无",
      "燕",
      "计",
      "然",
      "未",
      "勒",
      "归"
    ],
    "meaning": "描绘了边塞的荒凉景象和将士们的艰苦生活，表达了他们功业未成、有家难回的矛盾心理。",
    "emotion": "抒发了将士们渴望建功立业、保家卫国的壮志与思乡之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_754",
    "title": "石灰吟",
    "author": "于谦",
    "dynasty": "明",
    "fullText": "千锤万凿出深山，烈火焚烧若等闲。粉骨碎身浑不怕，要留清白在人间。",
    "puzzleSentence": "要留清白在人间",
    "scrambledWords": [
      "间",
      "白",
      "留",
      "在",
      "人",
      "清",
      "要"
    ],
    "meaning": "诗人以石灰自喻，历经千锤百炼，即使粉身碎骨，也要保持清白的节操。",
    "emotion": "抒发了诗人不畏艰难、坚守清白、立志报国的高尚情怀与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_755",
    "title": "竹石",
    "author": "郑燮",
    "dynasty": "清",
    "fullText": "咬定青山不放松，立根原在破岩中。千磨万击还坚劲，任尔东西南北风。",
    "puzzleSentence": "千磨万击还坚劲",
    "scrambledWords": [
      "还",
      "劲",
      "击",
      "千",
      "磨",
      "坚",
      "万"
    ],
    "meaning": "诗人以竹子自比，扎根岩石，历经磨难，依然坚韧不拔。",
    "emotion": "抒发了诗人刚正不阿、坚强不屈、坚守志向的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_756",
    "title": "己亥杂诗·其一二五",
    "author": "龚自珍",
    "dynasty": "清",
    "fullText": "九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。",
    "puzzleSentence": "不拘一格降人材",
    "scrambledWords": [
      "不",
      "格",
      "拘",
      "人",
      "材",
      "一",
      "降"
    ],
    "meaning": "诗人认为只有依靠风雷激荡的变革才能使国家焕发活力，渴望天降人才，振兴国家。",
    "emotion": "表达了诗人渴望社会变革、期待人才辈出的爱国壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_757",
    "title": "狱中题壁",
    "author": "谭嗣同",
    "dynasty": "清",
    "fullText": "望门投止思张俭，忍死须臾待杜根。我自横刀向天笑，去留肝胆两昆仑。",
    "puzzleSentence": "我自横刀向天笑",
    "scrambledWords": [
      "向",
      "横",
      "笑",
      "天",
      "自",
      "刀",
      "我"
    ],
    "meaning": "诗人在狱中表明自己为变法图强而死的决心，视死如归，肝胆相照。",
    "emotion": "抒发了诗人为理想献身、视死如归的英雄气概与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_758",
    "title": "就义诗",
    "author": "夏明翰",
    "dynasty": "近代",
    "fullText": "砍头不要紧，只要主义真。杀了夏明翰，还有后来人。",
    "puzzleSentence": "只要主义真",
    "scrambledWords": [
      "真",
      "只",
      "主",
      "义",
      "要"
    ],
    "meaning": "诗人在就义前写下此诗，表达了为信仰献身、坚信革命必胜的坚定信念。",
    "emotion": "充满了为理想而牺牲的壮志豪情与革命乐观主义精神",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "summer"
    ]
  },
  {
    "id": "NEW_759",
    "title": "从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "秋",
      "长",
      "高",
      "月",
      "高",
      "照",
      "城"
    ],
    "meaning": "军中奏起新的乐曲，却总离不开离别之情，秋月高挂，照耀着万里长城。",
    "emotion": "借边塞秋景，抒发将士久戍不归的愁绪与保家卫国的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_760",
    "title": "塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "山",
      "动",
      "鼓",
      "雷",
      "川"
    ],
    "meaning": "野外营帐摆开庆功宴，庆贺凯旋，将士们醉酒起舞，鼓声震天动地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_761",
    "title": "前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "擒",
      "先",
      "王",
      "贼",
      "擒"
    ],
    "meaning": "提出了作战的战略思想，强调要抓住关键，以战止战，保卫疆土。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_762",
    "title": "送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "刀",
      "看",
      "雄",
      "取",
      "宝"
    ],
    "meaning": "送别友人赴边，勉励他在万里之外求取功名，展现宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_763",
    "title": "送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "取",
      "国",
      "庭",
      "报",
      "龙"
    ],
    "meaning": "送别赵都督，赞美他为国出征、攻取敌庭的壮志，鄙视老死窗下的书生。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_764",
    "title": "出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "里",
      "干",
      "刀",
      "血",
      "金",
      "未",
      "匣"
    ],
    "meaning": "描绘了战后的场景，战马刚换上新鞍，战鼓声犹在，宝刀血迹未干。",
    "emotion": "表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_765",
    "title": "少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "单",
      "纷",
      "纷",
      "杀",
      "于",
      "五",
      "射"
    ],
    "meaning": "赞美少年英雄武艺高强，一人能抵挡千军万马，射杀敌军首领。",
    "emotion": "充满了勇武无敌、建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_766",
    "title": "关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "万",
      "长",
      "里",
      "几",
      "风"
    ],
    "meaning": "描绘了边塞的壮阔与战争的残酷，明月长风，勾起将士的思乡之情与报国之志。",
    "emotion": "抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_767",
    "title": "豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "扫",
      "顽",
      "为",
      "凶",
      "君"
    ],
    "meaning": "描绘了战争的残酷与百姓的离别之苦，但将士们为了君王和国家，不惜牺牲生命，扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_768",
    "title": "咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "长",
      "缨",
      "气",
      "猛",
      "冲"
    ],
    "meaning": "歌颂了荆轲刺秦王的英勇壮举，描绘了他易水诀别、慷慨赴死的英雄形象。",
    "emotion": "抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_769",
    "title": "蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "姓",
      "亡",
      "以",
      "万",
      "死"
    ],
    "meaning": "揭露了军阀混战的残酷现实，百姓大量死亡，田野白骨累累。",
    "emotion": "抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_770",
    "title": "咏怀古迹·其五",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "诸葛大名垂宇宙，宗臣遗像肃清高。三分割据纡筹策，万古云霄一羽毛。伯仲之间见伊吕，指挥若定失萧曹。运移汉祚终难复，志决身歼军务劳。",
    "puzzleSentence": "万古云霄一羽毛",
    "scrambledWords": [
      "毛",
      "万",
      "羽",
      "一",
      "霄",
      "云",
      "古"
    ],
    "meaning": "诗人高度赞美诸葛亮的雄才大略与忠贞品格，虽知国运难移，仍为其鞠躬尽瘁的壮志所感。",
    "emotion": "抒发了对英雄壮志未酬的惋惜与敬仰",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_771",
    "title": "蜀相",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "丞相祠堂何处寻？锦官城外柏森森。映阶碧草自春色，隔叶黄鹂空好音。三顾频烦天下计，两朝开济老臣心。出师未捷身先死，长使英雄泪满襟。",
    "puzzleSentence": "出师未捷身先死",
    "scrambledWords": [
      "先",
      "师",
      "未",
      "死",
      "捷",
      "出",
      "身"
    ],
    "meaning": "诗人凭吊诸葛亮祠堂，追忆其辅佐刘备、刘禅的功绩，为其壮志未酬而深感痛惜。",
    "emotion": "表达了对诸葛亮鞠躬尽瘁、死而后已精神的崇敬与壮志难酬的共鸣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_772",
    "title": "咏史·其八",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "习习笼中鸟，举翮触四隅。落落穷巷士，抱影守空庐。出门无通路，枳棘塞中涂。计策弃不收，块若枯池鱼。外望无寸禄，内顾无斗储。亲戚还相蔑，朋友日夜疏。苏秦北游说，李斯西上书。俯仰生荣华，咄嗟复雕枯。饮河期满腹，贵足不愿余。巢林栖一枝，可为达士模。",
    "puzzleSentence": "俯仰生荣华",
    "scrambledWords": [
      "俯",
      "生",
      "荣",
      "华",
      "仰"
    ],
    "meaning": "诗人借苏秦、李斯的起落，表达了安贫乐道、不慕荣华的志向，坚守内心的高洁与抱负。",
    "emotion": "抒发了怀才不遇的愤懑与坚守志向、达观处世的情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird"
    ]
  },
  {
    "id": "NEW_773",
    "title": "拟行路难·其十八",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "诸君莫叹贫，富贵不由人。丈夫四十强而仕，余当二十弱冠辰。莫言草木委冬雪，会应苏息遇阳春。对酒叙长篇，穷途运命委皇天。但愿樽中九酝满，莫惜床头百个钱。直得优游卒一岁，何劳辛苦事百年。",
    "puzzleSentence": "会应苏息遇阳春",
    "scrambledWords": [
      "息",
      "苏",
      "春",
      "遇",
      "阳",
      "会",
      "应"
    ],
    "meaning": "诗人虽叹命运多舛，却坚信寒冬过后必有阳春，表达了不甘沉沦、乐观进取的精神。",
    "emotion": "抒发了身处逆境却心怀希望、渴望时来运转的壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "spring",
      "winter"
    ]
  },
  {
    "id": "NEW_774",
    "title": "晚登三山还望京邑",
    "author": "谢朓",
    "dynasty": "南朝齐",
    "fullText": "灞涘望长安，河阳视京县。白日丽飞甍，参差皆可见。余霞散成绮，澄江净如练。喧鸟覆春洲，杂英满芳甸。去矣方滞淫，怀哉罢欢宴。佳期怅何许，泪下如流霰。有情知望乡，谁能鬒不变。",
    "puzzleSentence": "澄江净如练",
    "scrambledWords": [
      "澄",
      "江",
      "练",
      "如",
      "净"
    ],
    "meaning": "诗人登高远望京城，描绘了壮丽的春色，抒发了思乡之情与对未来的迷茫，暗含怀才不遇的感慨。",
    "emotion": "表达了对美好时光的留恋与壮志难酬的淡淡愁绪",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird",
      "spring"
    ]
  },
  {
    "id": "NEW_775",
    "title": "登幽州台歌",
    "author": "陈子昂",
    "dynasty": "唐",
    "fullText": "前不见古人，后不见来者。念天地之悠悠，独怆然而涕下。",
    "puzzleSentence": "独怆然而涕下",
    "scrambledWords": [
      "独",
      "怆",
      "涕",
      "而",
      "下",
      "然"
    ],
    "meaning": "诗人登台远眺，感叹时空无限，人生短暂，自己怀才不遇、报国无门，不禁悲从中来。",
    "emotion": "抒发了壮志难酬、孤独寂寞的悲愤与深沉的历史感",
    "grade": null,
    "reward": {
      "wood": 25,
      "poetryPoint": 110
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_776",
    "title": "古剑篇",
    "author": "郭震",
    "dynasty": "唐",
    "fullText": "君不见昆吾铁冶飞炎烟，红光紫气俱赫然。良工锻炼凡几年，铸得宝剑名龙泉。龙泉颜色如霜雪，良工咨嗟叹奇绝。琉璃玉匣吐莲花，错镂金环映明月。正逢天下无风尘，幸得周防君子身。精光黯黯青蛇色，文章片片绿龟鳞。非直结交游侠子，亦曾亲近英雄人。何言中路遭弃捐，零落漂沦古狱边。虽复尘埋无所用，犹能夜夜气冲天。",
    "puzzleSentence": "犹能夜夜气冲天",
    "scrambledWords": [
      "气",
      "冲",
      "天",
      "能",
      "夜",
      "夜",
      "犹"
    ],
    "meaning": "诗人以古剑自比，虽遭埋没，但其剑气依然冲天，表达了自己怀才不遇却壮志不灭的豪情。",
    "emotion": "抒发了虽处逆境但壮志凌云、渴望被重用的抱负",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_777",
    "title": "塞下曲·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天兵下北荒，胡马欲南饮。横戈从百战，直为衔恩甚。握雪海上餐，拂沙陇头寝。何当破月氏，然后方高枕。",
    "puzzleSentence": "何当破月氏",
    "scrambledWords": [
      "月",
      "何",
      "破",
      "氏",
      "当"
    ],
    "meaning": "描绘了将士们在艰苦环境下征战的场景，表达了他们渴望平定边疆、建功立业、永保安宁的壮志。",
    "emotion": "抒发了将士们保家卫国、誓破强敌的坚定决心",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_778",
    "title": "塞下曲·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "骏马似风飙，鸣鞭出渭桥。弯弓辞汉月，插羽破天骄。阵解星芒尽，营空海雾消。功成画麟阁，独有霍嫖姚。",
    "puzzleSentence": "功成画麟阁",
    "scrambledWords": [
      "阁",
      "功",
      "画",
      "成",
      "麟"
    ],
    "meaning": "描绘了将士们出征、破敌的英勇场面，表达了他们渴望像霍去病一样功成名就、画像麟阁的壮志。",
    "emotion": "充满了建功立业、名垂青史的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_779",
    "title": "塞下曲·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "塞虏乘秋下，天兵出汉家。将军分虎竹，战士卧龙沙。边月随弓影，胡霜拂剑花。玉关殊未入，少妇莫长嗟。",
    "puzzleSentence": "胡霜拂剑花",
    "scrambledWords": [
      "霜",
      "胡",
      "花",
      "剑",
      "拂"
    ],
    "meaning": "描绘了边塞战争的紧张氛围与将士们的英勇身姿，安慰家中亲人，功业未成誓不还家。",
    "emotion": "表现了将士们以国事为重、舍家为国的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "autumn"
    ]
  },
  {
    "id": "NEW_780",
    "title": "战城南",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "去年战，桑干源；今年战，葱河道。洗兵条支海上波，放马天山雪中草。万里长征战，三军尽衰老。匈奴以杀戮为耕作，古来唯见白骨黄沙田。秦家筑城备胡处，汉家还有烽火燃。烽火燃不息，征战无已时。野战格斗死，败马号鸣向天悲。",
    "puzzleSentence": "征战无已时",
    "scrambledWords": [
      "已",
      "时",
      "战",
      "征",
      "无"
    ],
    "meaning": "诗人揭露了战争的残酷与无休止，表达了对和平的渴望与对将士们悲惨命运的同情。",
    "emotion": "抒发了反战情怀与对国家安定的深切期盼",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_781",
    "title": "白马篇",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "龙马花雪毛，金鞍五陵豪。秋霜切玉剑，落日明珠袍。斗鸡事万乘，轩盖一何高。弓摧南山虎，手接太行猱。酒后竞风采，三杯弄宝刀。杀人如剪草，剧孟同游遨。发愤去函谷，从军向临洮。叱咤经百战，匈奴尽奔逃。",
    "puzzleSentence": "三杯弄宝刀",
    "scrambledWords": [
      "弄",
      "刀",
      "宝",
      "杯",
      "三"
    ],
    "meaning": "刻画了一位武艺高强、意气风发的侠客形象，他从军报国，历经百战，令敌人闻风丧胆。",
    "emotion": "充满了渴望建功立业、纵横天下的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_782",
    "title": "豫章行",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "胡风吹代马，北拥鲁阳关。吴兵照海雪，西讨何时还。半渡上辽津，黄云惨无颜。老母与子别，呼天野草间。白马绕旌旗，悲鸣相追攀。白杨秋月苦，早落豫章山。本为休明人，斩虏素不闲。岂惜战斗死，为君扫凶顽。",
    "puzzleSentence": "为君扫凶顽",
    "scrambledWords": [
      "顽",
      "扫",
      "为",
      "凶",
      "君"
    ],
    "meaning": "描绘了战争的残酷与百姓的离别之苦，但将士们为了君王和国家，不惜牺牲生命，扫除凶顽。",
    "emotion": "表现了将士为了国家，不惜牺牲生命的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_783",
    "title": "送梁公昌从信安王北征",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "入幕推英选，捐书事远戎。高谈百战术，郁作万夫雄。起舞莲花剑，行歌明月弓。将飞天地阵，兵出塞垣通。祖席留丹景，征麾拂彩虹。旋应献凯入，麟阁伫深功。",
    "puzzleSentence": "郁作万夫雄",
    "scrambledWords": [
      "雄",
      "作",
      "万",
      "夫",
      "郁"
    ],
    "meaning": "送别友人从军出征，赞美其文武双全、英勇无畏，预祝其凯旋立功、名垂麟阁。",
    "emotion": "表达了对友人的赞美与渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_784",
    "title": "登邯郸洪波台置酒观发兵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "我把两赤羽，来游燕赵间。天狼正可射，感激无时闲。观兵洪波台，倚剑望玉关。请缨不系越，且向燕然山。风引龙虎旗，歌钟昔追攀。击筑落高月，投壶破愁颜。遥知百战胜，定扫鬼方还。",
    "puzzleSentence": "定扫鬼方还",
    "scrambledWords": [
      "还",
      "鬼",
      "扫",
      "定",
      "方"
    ],
    "meaning": "诗人观看发兵，豪情万丈，渴望投笔从戎、平定边疆、建功立业，坚信此战必胜。",
    "emotion": "抒发了诗人渴望投笔从戎、平定边疆、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_785",
    "title": "胡无人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "严风吹霜海草凋，筋干精坚胡马骄。汉家战士三十万，将军兼领霍嫖姚。流星白羽腰间插，剑花秋莲光出匣。天兵照雪下玉关，虏箭如沙射金甲。云龙风虎尽交回，太白入月敌可摧。",
    "puzzleSentence": "太白入月敌可摧",
    "scrambledWords": [
      "摧",
      "敌",
      "可",
      "月",
      "入",
      "太",
      "白"
    ],
    "meaning": "描绘了一场壮阔的战争场面，汉军将士英勇无畏，预示着必将大破敌军。",
    "emotion": "抒发了大破敌军、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_786",
    "title": "关山月",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明月出天山，苍茫云海间。长风几万里，吹度玉门关。汉下白登道，胡窥青海湾。由来征战地，不见有人还。戍客望边色，思归多苦颜。高楼当此夜，叹息未应闲。",
    "puzzleSentence": "长风几万里",
    "scrambledWords": [
      "万",
      "几",
      "长",
      "风",
      "里"
    ],
    "meaning": "描绘了边塞的壮阔与战争的残酷，明月长风，勾起将士的思乡之情与报国之志。",
    "emotion": "抒发了将士的思乡之情与保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_787",
    "title": "出塞·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "骝马新跨白玉鞍，战罢沙场月色寒。城头铁鼓声犹震，匣里金刀血未干。",
    "puzzleSentence": "匣里金刀血未干",
    "scrambledWords": [
      "匣",
      "里",
      "金",
      "未",
      "血",
      "干",
      "刀"
    ],
    "meaning": "描绘了战后的场景，战马刚换上新鞍，战鼓声犹在，宝刀血迹未干。",
    "emotion": "表现了将士浴血奋战、杀敌报国的豪迈气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_788",
    "title": "从军行·其五",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "大漠风尘日色昏，红旗半卷出辕门。前军夜战洮河北，已报生擒吐谷浑。",
    "puzzleSentence": "已报生擒吐谷浑",
    "scrambledWords": [
      "吐",
      "已",
      "报",
      "擒",
      "生",
      "浑",
      "谷"
    ],
    "meaning": "大漠中风沙弥漫，天色昏暗，战士们半卷红旗，奋勇冲出军营。先头部队昨夜在洮河北激战，现已传来捷报，活捉了敌首吐谷浑。",
    "emotion": "歌颂了边塞将士英勇善战、所向披靡的英雄气概与胜利豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_789",
    "title": "塞下曲·其一",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "鹫翎金仆姑，燕尾绣蝥弧。独立扬新令，千营共一呼。",
    "puzzleSentence": "千营共一呼",
    "scrambledWords": [
      "千",
      "一",
      "营",
      "呼",
      "共"
    ],
    "meaning": "用鹫鸟羽毛装饰的金仆姑箭，燕尾形的绣蝥弧大旗。将军独立高岗，发布新的号令，千万个军营的士兵齐声呐喊响应。",
    "emotion": "刻画了将军的威严与军队的士气，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_790",
    "title": "塞下曲·其二",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "林暗草惊风，将军夜引弓。平明寻白羽，没在石棱中。",
    "puzzleSentence": "没在石棱中",
    "scrambledWords": [
      "没",
      "棱",
      "中",
      "在",
      "石"
    ],
    "meaning": "昏暗的树林里，草突然被风吹动，将军以为有虎，连夜拉弓射箭。天亮去寻找那只白羽箭，发现它深深射入了石缝之中。",
    "emotion": "赞美了将军的勇武过人，展现了非凡的英雄气概",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_791",
    "title": "塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "弓",
      "满",
      "大",
      "刀",
      "雪"
    ],
    "meaning": "漆黑的夜晚，大雁高飞，单于趁夜色仓皇逃跑。将军正要率领轻骑兵追击，纷飞的大雪落满了将士的弓刀。",
    "emotion": "描绘了追击敌人的紧张场景，表现了将士不畏严寒、奋勇杀敌的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_792",
    "title": "塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "川",
      "山",
      "雷",
      "动",
      "鼓"
    ],
    "meaning": "野外的营帐里摆开盛大的宴席，羌戎的将士们庆贺凯旋。喝醉了，穿着金甲起舞，雷鸣般的鼓声震动了山川大地。",
    "emotion": "展现了凯旋后的欢庆场面，洋溢着胜利的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_793",
    "title": "前出塞·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "挽弓当挽强，用箭当用长。射人先射马，擒贼先擒王。杀人亦有限，列国自有疆。苟能制侵陵，岂在多杀伤。",
    "puzzleSentence": "擒贼先擒王",
    "scrambledWords": [
      "先",
      "贼",
      "擒",
      "王",
      "擒"
    ],
    "meaning": "提出了作战的战略思想，强调要抓住关键，以战止战，保卫疆土。",
    "emotion": "表达了以战止战、保家卫国的正义豪情与军事智慧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_794",
    "title": "望蓟门",
    "author": "祖咏",
    "dynasty": "唐",
    "fullText": "燕台一望客心惊，笳鼓喧喧汉将营。万里寒光生积雪，三边曙色动危旌。沙场烽火连胡月，海畔云山拥蓟城。少小虽非投笔吏，论功还欲请长缨。",
    "puzzleSentence": "论功还欲请长缨",
    "scrambledWords": [
      "长",
      "请",
      "功",
      "缨",
      "论",
      "欲",
      "还"
    ],
    "meaning": "登上燕台眺望，我不禁暗暗吃惊，笳鼓喧闹之地，原是汉将兵营。万里积雪笼罩着冷冽的寒光，边塞曙光映照着飘动的旌旗。战场烽火连天，与胡地的明月相连，大海之滨，云山簇拥着雄伟的蓟城。我虽不像班超少年投笔从戎，却也想学终军向君王请缨，为国立功。",
    "emotion": "抒发了诗人渴望投笔从戎、建功立业的爱国豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_795",
    "title": "送李侍御赴安西",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "行子对飞蓬，金鞭指铁骢。功名万里外，心事一杯中。虏障燕支北，秦城太白东。离魂莫惆怅，看取宝刀雄。",
    "puzzleSentence": "看取宝刀雄",
    "scrambledWords": [
      "宝",
      "取",
      "雄",
      "刀",
      "看"
    ],
    "meaning": "送别友人赴边，勉励他在万里之外求取功名，展现宝刀的英雄气概。",
    "emotion": "表达了对友人的勉励与自己渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_796",
    "title": "蓟中作",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "策马自沙漠，长驱登塞垣。边城何萧条，白日黄云昏。一到征战处，每愁胡虏翻。岂无安边书，诸将已承恩。惆怅孙吴事，归来独闭门。",
    "puzzleSentence": "诸将已承恩",
    "scrambledWords": [
      "将",
      "承",
      "已",
      "诸",
      "恩"
    ],
    "meaning": "策马从沙漠而来，长驱直入登上边塞的城墙。边城是何等萧条，白日昏暗，黄云弥漫。一到这征战之地，常常为胡虏的叛乱而忧愁。难道没有安定边疆的策略，只是那些将领已经蒙受皇恩。我为孙吴兵法无用武之地而惆怅，归来后独自闭门不出。",
    "emotion": "抒发了报国无门的愤懑与安定边疆的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_797",
    "title": "营州歌",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "营州少年厌原野，狐裘蒙茸猎城下。虏酒千钟不醉人，胡儿十岁能骑马。",
    "puzzleSentence": "胡儿十岁能骑马",
    "scrambledWords": [
      "儿",
      "胡",
      "能",
      "十",
      "马",
      "骑",
      "岁"
    ],
    "meaning": "营州的少年习惯了原野生活，穿着毛茸茸的狐皮袍子，在城下打猎。他们喝上千杯虏酒也不会醉，胡地的孩子十岁就能骑马。",
    "emotion": "描绘了边塞少年的勇武豪迈，充满异域风情与壮志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_798",
    "title": "送白少府送兵之陇右",
    "author": "高适",
    "dynasty": "唐",
    "fullText": "践更登陇首，远别指临洮。为问关山事，何如州县劳。军容随赤羽，树色引青袍。谁断单于臂，今年太白高。",
    "puzzleSentence": "谁断单于臂",
    "scrambledWords": [
      "于",
      "断",
      "谁",
      "臂",
      "单"
    ],
    "meaning": "轮换服役登上陇首，远别家乡指向临洮。请问关山的战事，比起州县的辛劳如何。军队的容光随着红色的旗帜，树木的颜色引着青色的官袍。谁能斩断单于的臂膀，今年太白星高悬，预示着战事胜利。",
    "emotion": "表达了对将士的祝愿与渴望平定边疆的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_799",
    "title": "军城早秋",
    "author": "严武",
    "dynasty": "唐",
    "fullText": "昨夜秋风入汉关，朔云边月满西山。更催飞将追骄虏，莫遣沙场匹马还。",
    "puzzleSentence": "莫遣沙场匹马还",
    "scrambledWords": [
      "沙",
      "遣",
      "匹",
      "还",
      "场",
      "马",
      "莫"
    ],
    "meaning": "昨夜秋风吹进汉家关塞，北方的云彩和边塞的明月布满了西山。再次催促勇猛的将领追击骄横的敌人，不要让战场上的敌人有一匹马回去。",
    "emotion": "表现了将军指挥若定、全歼来敌的豪迈气魄与坚定决心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_800",
    "title": "老将行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "少年十五二十时，步行夺得胡马骑。射杀山中白额虎，肯数邺下黄须儿。一身转战三千里，一剑曾当百万师。汉兵奋迅如霹雳，虏骑崩腾畏蒺藜。卫青不败由天幸，李广无功缘数奇。自从弃置便衰朽，世事蹉跎成白首。",
    "puzzleSentence": "一剑曾当百万师",
    "scrambledWords": [
      "当",
      "师",
      "万",
      "曾",
      "一",
      "百",
      "剑"
    ],
    "meaning": "追忆老将年轻时的英勇，步行夺取胡人马匹，射杀猛虎，转战三千里，一把剑曾抵挡百万雄师。",
    "emotion": "歌颂了老将昔日的赫赫战功，抒发了壮志未酬、英雄迟暮的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_801",
    "title": "陇西行",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "十里一走马，五里一扬鞭。都护军书至，匈奴围酒泉。关山正飞雪，烽戍断无烟。",
    "puzzleSentence": "匈奴围酒泉",
    "scrambledWords": [
      "酒",
      "围",
      "匈",
      "奴",
      "泉"
    ],
    "meaning": "十里就快马加鞭，五里就扬鞭疾驰。都护的紧急军书送到，匈奴包围了酒泉。关山之上正下着大雪，烽火台的烟火也断绝了。",
    "emotion": "描绘了边塞军情紧急的场景，表现了将士传递军情、保家卫国的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_802",
    "title": "陇头吟",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "长安少年游侠客，夜上戍楼看太白。陇头明月迥临关，陇上行人夜吹笛。关西老将不胜愁，驻马听之双泪流。身经大小百余战，麾下偏裨万户侯。苏武才为典属国，节旄落尽海西头。",
    "puzzleSentence": "身经大小百余战",
    "scrambledWords": [
      "战",
      "余",
      "大",
      "小",
      "百",
      "经",
      "身"
    ],
    "meaning": "长安的少年是游侠之客，夜晚登上戍楼观看太白星。陇头的明月远照边关，陇上的行人夜晚吹笛。关西的老将不胜忧愁，停马倾听，双泪直流。身经大小百余次战斗，部下的偏将裨将都封了万户侯。苏武才做了个典属国，节旄都落尽在海西头。",
    "emotion": "借老将的遭遇，抒发了壮志难酬、功高不赏的悲愤与豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_803",
    "title": "送赵都督赴代州",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "天官动将星，汉地柳条青。万里鸣刁斗，三军出井陉。忘身辞凤阙，报国取龙庭。岂学书生辈，窗间老一经。",
    "puzzleSentence": "报国取龙庭",
    "scrambledWords": [
      "取",
      "报",
      "庭",
      "龙",
      "国"
    ],
    "meaning": "送别赵都督，赞美他为国出征、攻取敌庭的壮志，鄙视老死窗下的书生。",
    "emotion": "表达了对赵都督的赞美与自己渴望投笔从戎、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_804",
    "title": "少年行·其一",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "新丰美酒斗十千，咸阳游侠多少年。相逢意气为君饮，系马高楼垂柳边。",
    "puzzleSentence": "相逢意气为君饮",
    "scrambledWords": [
      "为",
      "气",
      "逢",
      "相",
      "饮",
      "意",
      "君"
    ],
    "meaning": "新丰的美酒一斗价值十千钱，咸阳的游侠大多是少年。相逢时意气相投，为君痛饮，把马系在高楼的垂柳边。",
    "emotion": "刻画了少年游侠的豪迈不羁、重义轻利的形象，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_805",
    "title": "少年行·其二",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "出身仕汉羽林郎，初随骠骑战渔阳。孰知不向边庭苦，纵死犹闻侠骨香。",
    "puzzleSentence": "纵死犹闻侠骨香",
    "scrambledWords": [
      "死",
      "骨",
      "犹",
      "纵",
      "闻",
      "香",
      "侠"
    ],
    "meaning": "年轻时就做了皇家羽林郎，跟随将军征战渔阳。谁能不知边疆的艰苦，但纵然战死，侠骨依然流芳百世。",
    "emotion": "抒发了少年将士为国捐躯、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_806",
    "title": "少年行·其三",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "一身能擘两雕弧，虏骑千群只似无。偏坐金鞍调白羽，纷纷射杀五单于。",
    "puzzleSentence": "纷纷射杀五单于",
    "scrambledWords": [
      "于",
      "五",
      "射",
      "单",
      "纷",
      "纷",
      "杀"
    ],
    "meaning": "赞美少年英雄武艺高强，一人能抵挡千军万马，射杀敌军首领。",
    "emotion": "充满了勇武无敌、建功立业的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_807",
    "title": "少年行·其四",
    "author": "王维",
    "dynasty": "唐",
    "fullText": "汉家君臣欢宴终，高议云台论战功。天子临轩赐侯印，将军佩出明光宫。",
    "puzzleSentence": "将军佩出明光宫",
    "scrambledWords": [
      "将",
      "明",
      "佩",
      "出",
      "宫",
      "军",
      "光"
    ],
    "meaning": "汉家君臣的欢宴结束，在高台上议论战功。天子亲临殿前赐予侯印，将军佩带着印信走出明光宫。",
    "emotion": "描绘了将士凯旋受封的荣耀场景，洋溢着建功立业的豪情与喜悦",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_808",
    "title": "咏史·其一",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "弱冠弄柔翰，卓荦观群书。著论准过秦，作赋拟子虚。边城苦鸣镝，羽檄飞京都。虽非甲胄士，畴昔览穰苴。长啸激清风，志若无东吴。铅刀贵一割，梦想骋良图。左眄澄江湘，右盼定羌胡。功成不受爵，长揖归田庐。",
    "puzzleSentence": "志若无东吴",
    "scrambledWords": [
      "无",
      "志",
      "若",
      "吴",
      "东"
    ],
    "meaning": "诗人自谓博览群书，虽非武士，却深通兵法，渴望施展宏图，平定天下，功成之后便归隐田园。",
    "emotion": "抒发了诗人渴望建功立业、功成身退的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_809",
    "title": "咏史·其二",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "郁郁涧底松，离离山上苗。以彼径寸茎，荫此百尺条。世胄蹑高位，英俊沉下僚。地势使之然，由来非一朝。金张藉旧业，七叶珥汉貂。冯公岂不伟，白首不见招。",
    "puzzleSentence": "英俊沉下僚",
    "scrambledWords": [
      "沉",
      "僚",
      "下",
      "俊",
      "英"
    ],
    "meaning": "茂密的涧底青松，繁茂的山上小苗。凭借那径寸的茎干，遮蔽这百尺的枝条。世家子弟登上高位，英俊之才沉沦下僚。地势使它这样，由来不是一朝一夕。金张两家凭借旧业，七代人都在汉朝佩戴貂尾。冯唐难道不伟大，头发白了也不被招用。",
    "emotion": "借咏史抒发了怀才不遇的愤懑与渴望施展抱负的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_810",
    "title": "咏史·其三",
    "author": "左思",
    "dynasty": "魏",
    "fullText": "吾希段干木，偃息藩魏君。吾慕鲁仲连，谈笑却秦军。当世贵不羁，遭难能解纷。功成耻受赏，高节卓不群。临组不肯绁，对珪宁肯分。连玺曜前庭，比之犹浮云。",
    "puzzleSentence": "谈笑却秦军",
    "scrambledWords": [
      "笑",
      "却",
      "军",
      "谈",
      "秦"
    ],
    "meaning": "我仰慕段干木，安卧就能保卫魏国君主。我羡慕鲁仲连，谈笑之间就能退却秦军。当世之人贵在不受束缚，遭遇危难能排解纠纷。功成之后以受赏为耻，高尚的节操卓越不群。面对印绶不肯系结，面对玉珪怎能肯分。连串的印玺照耀前庭，比起这些志向，它们还如同浮云。",
    "emotion": "赞美了古代高士的高风亮节，抒发了自己功成不受赏、志在天下的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_811",
    "title": "咏荆轲",
    "author": "陶渊明",
    "dynasty": "晋",
    "fullText": "燕丹善养士，志在报强嬴。招集百夫良，岁暮得荆卿。君子死知己，提剑出燕京。素骥鸣广陌，慷慨送我行。雄发指危冠，猛气冲长缨。饮饯易水上，四座列群英。渐离击悲筑，宋意唱高声。萧萧哀风逝，淡淡寒波生。商音更流涕，羽奏壮士惊。心知去不归，且有后世名。登车何时顾，飞盖入秦庭。凌厉越万里，逶迤过千城。图穷事自至，豪主正怔营。惜哉剑术疏，奇功遂不成。其人虽已没，千载有余情。",
    "puzzleSentence": "猛气冲长缨",
    "scrambledWords": [
      "缨",
      "冲",
      "气",
      "猛",
      "长"
    ],
    "meaning": "歌颂了荆轲刺秦王的英勇壮举，描绘了他易水诀别、慷慨赴死的英雄形象。",
    "emotion": "抒发了对英雄的敬仰与壮志未酬的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_812",
    "title": "代出自蓟北门行",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "羽檄起边亭，烽火入咸阳。征师屯广武，分兵救朔方。严秋筋竿劲，虏阵精且强。天子按剑怒，使者遥相望。雁行缘石径，鱼贯度飞梁。箫鼓流汉思，旌甲被胡霜。疾风冲塞起，沙砾自飘扬。马毛缩如蝟，角弓不可张。时危见臣节，世乱识忠良。投躯报明主，身死为国殇。",
    "puzzleSentence": "身死为国殇",
    "scrambledWords": [
      "死",
      "身",
      "国",
      "为",
      "殇"
    ],
    "meaning": "描绘了边塞战争的艰苦环境和将士们的英勇无畏，表达了他们为报君主、为国捐躯的决心。",
    "emotion": "抒发了将士忠君报国、视死如归的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_813",
    "title": "拟行路难·其六",
    "author": "鲍照",
    "dynasty": "南朝宋",
    "fullText": "对案不能食，拔剑击柱长叹息。丈夫生世会几时，安能蹀躞垂羽翼。弃置罢官去，还家自休息。朝出与亲辞，暮还在亲侧。弄儿床前戏，看妇机中织。自古圣贤尽贫贱，何况我辈孤且直。",
    "puzzleSentence": "拔剑击柱长叹息",
    "scrambledWords": [
      "击",
      "剑",
      "长",
      "柱",
      "息",
      "叹",
      "拔"
    ],
    "meaning": "面对食案不能进食，拔出宝剑击柱长长叹息。大丈夫生在世上能有几时，怎能小步徘徊、垂落羽翼。弃置罢官离去，回家自己休息。早晨出去与亲人辞别，傍晚回来在亲人身边。在床前与孩子嬉戏，看妻子在机中织布。自古以来圣贤都贫贱，何况我们这些孤高且正直的人。",
    "emotion": "抒发了怀才不遇的愤懑与渴望施展抱负的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_814",
    "title": "白马篇",
    "author": "曹植",
    "dynasty": "三国魏",
    "fullText": "白马饰金羁，连翩西北驰。借问谁家子，幽并游侠儿。少小去乡邑，扬声沙漠垂。宿昔秉良弓，楛矢何参差。控弦破左的，右发摧月支。仰手接飞猱，俯身散马蹄。狡捷过猴猿，勇剽若豹螭。边城多警急，虏骑数迁移。羽檄从北来，厉马登高堤。长驱蹈匈奴，左顾凌鲜卑。弃身锋刃端，性命安可怀。父母且不顾，何言子与妻。名编壮士籍，不得中顾私。捐躯赴国难，视死忽如归。",
    "puzzleSentence": "视死忽如归",
    "scrambledWords": [
      "归",
      "死",
      "忽",
      "如",
      "视"
    ],
    "meaning": "塑造了一位武艺高强、忠君报国、视死如归的游侠形象。",
    "emotion": "充满了为国献身、义无反顾的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_815",
    "title": "薤露行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "惟汉廿二世，所任诚不良。沐猴而冠带，知小而谋强。犹豫不敢断，因狩执君王。白虹为贯日，己亦先受殃。贼臣持国柄，杀主灭宇京。荡覆帝基业，宗庙以燔丧。播越西迁移，号泣而且行。瞻彼洛城郭，微子为哀伤。",
    "puzzleSentence": "贼臣持国柄",
    "scrambledWords": [
      "贼",
      "臣",
      "国",
      "持",
      "柄"
    ],
    "meaning": "汉朝到了第二十二代，所任用的人实在不好。像猕猴一样戴着帽子系着腰带，智慧小而谋略强。犹豫不敢决断，趁着君主出巡而劫持君王。白虹贯穿太阳，自己也先遭受祸殃。贼臣掌握国家权柄，杀害君主毁灭京城。颠覆帝王的基业，宗庙因此焚烧丧亡。流离向西迁移，号哭着而且前行。远望那洛阳城郭，像微子一样为它哀伤。",
    "emotion": "抒发了对国家动乱的悲痛与渴望平定天下、重整乾坤的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_816",
    "title": "蒿里行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "关东有义士，兴兵讨群凶。初期会盟津，乃心在咸阳。军合力不齐，踌躇而雁行。势利使人争，嗣还自相戕。淮南弟称号，刻玺于北方。铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
    "puzzleSentence": "万姓以死亡",
    "scrambledWords": [
      "亡",
      "死",
      "以",
      "姓",
      "万"
    ],
    "meaning": "关东有仗义的人士，兴兵讨伐那些凶恶的人。最初约定在盟津会师，心意都在咸阳。军队会合但力量不齐，犹豫不前像雁行一样。权势利益使人争斗，随后还自相残杀。淮南的弟弟称号皇帝，在北方刻制玉玺。铠甲生了虮子虱子，百姓因此死亡。白骨暴露在野外，千里没有鸡鸣。百姓一百个留下一个，想到这些让人断肠。",
    "emotion": "揭露了军阀混战的残酷，抒发了对百姓的同情与渴望统一天下、拯救苍生的壮志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_817",
    "title": "短歌行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "对酒当歌，人生几何。譬如朝露，去日苦多。慨当以慷，忧思难忘。何以解忧，唯有杜康。青青子衿，悠悠我心。但为君故，沉吟至今。呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。明明如月，何时可掇。忧从中来，不可断绝。越陌度阡，枉用相存。契阔谈宴，心念旧恩。月明星稀，乌鹊南飞。绕树三匝，何枝可依。山不厌高，海不厌深。周公吐哺，天下归心。",
    "puzzleSentence": "天下归心",
    "scrambledWords": [
      "心",
      "下",
      "归",
      "天"
    ],
    "meaning": "诗人感叹人生短暂，渴望招揽天下贤才，共同完成统一天下的大业。",
    "emotion": "抒发了诗人胸怀天下、求贤若渴、建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_818",
    "title": "观沧海",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "东临碣石，以观沧海。水何澹澹，山岛竦峙。树木丛生，百草丰茂。秋风萧瑟，洪波涌起。日月之行，若出其中。星汉灿烂，若出其里。幸甚至哉，歌以咏志。",
    "puzzleSentence": "星汉灿烂",
    "scrambledWords": [
      "灿",
      "星",
      "烂",
      "汉"
    ],
    "meaning": "诗人登上碣石山，眺望大海的壮阔景象，想象日月星辰都出自大海之中。",
    "emotion": "抒发了诗人胸怀天下、囊括宇宙的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_819",
    "title": "龟虽寿",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "神龟虽寿，犹有竟时。腾蛇乘雾，终为土灰。老骥伏枥，志在千里。烈士暮年，壮心不已。盈缩之期，不但在天。养怡之福，可得永年。幸甚至哉，歌以咏志。",
    "puzzleSentence": "壮心不已",
    "scrambledWords": [
      "不",
      "已",
      "心",
      "壮"
    ],
    "meaning": "诗人认为生命终有尽头，但有壮志的人即便年老，雄心壮志也永不停止。",
    "emotion": "抒发了诗人老当益壮、积极进取、渴望建功立业的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_820",
    "title": "苦寒行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "北上太行山，艰哉何巍巍。羊肠坂诘屈，车轮为之摧。树木何萧瑟，北风声正悲。熊罴对我蹲，虎豹夹路啼。溪谷少人民，雪落何霏霏。延颈长叹息，远行多所怀。我心何怫郁，思欲一东归。水深桥梁绝，中路正徘徊。迷惑失故路，薄暮无宿栖。行行日已远，人马同时饥。担囊行取薪，斧冰持作糜。悲彼东山诗，悠悠使我哀。",
    "puzzleSentence": "艰哉何巍巍",
    "scrambledWords": [
      "巍",
      "艰",
      "哉",
      "巍",
      "何"
    ],
    "meaning": "向北登上太行山，艰难啊多么巍峨。羊肠坂曲折盘旋，车轮因此被摧毁。树木多么萧瑟，北风的声音正悲凉。熊罴对着我蹲坐，虎豹夹路啼叫。溪谷很少有人烟，雪花飘落多么纷纷。伸长脖子长长叹息，远行有很多怀念。我的心中多么愤懑，想要向东归去。水深桥梁断绝，中途正在徘徊。迷惑失去旧路，傍晚没有住宿栖息的地方。走啊走啊日子已经久远，人马同时饥饿。担着行囊去取柴薪，凿开冰块拿来做粥。悲伤那《东山》诗，悠悠让我哀伤。",
    "emotion": "描绘了行军的艰苦，抒发了诗人平定天下、不畏艰险的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_821",
    "title": "却东西门行",
    "author": "曹操",
    "dynasty": "三国魏",
    "fullText": "鸿雁出塞北，乃在无人乡。举翅万里余，行止自成行。冬节食南稻，春日复北翔。田中有转蓬，随风远飘扬。长与故根绝，万岁不相当。奈何此征夫，安得驱四方。戎马不解鞍，铠甲不离傍。冉冉老将至，何时返故乡。神龙藏深泉，猛兽步高冈。狐死归首丘，故乡安可忘。",
    "puzzleSentence": "戎马不解鞍",
    "scrambledWords": [
      "戎",
      "鞍",
      "解",
      "马",
      "不"
    ],
    "meaning": "鸿雁从塞北飞出，就在那无人的地方。展翅飞翔万里有余，飞行停止自然成行。冬天吃南方的稻谷，春天又向北飞翔。田中有转蓬草，随风远远飘扬。长久与故根断绝，万年不能相当。无奈这些征夫，怎能驱驰四方。战马不解除马鞍，铠甲不离开身旁。渐渐衰老将要到来，何时返回故乡。神龙藏在深泉，猛兽走在高冈。狐狸死时头朝向山丘，故乡怎能忘记。",
    "emotion": "抒发了征夫的思乡之情与长期征战、渴望建功立业、荣归故里的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_822",
    "title": "月下独酌·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "花间一壶酒，独酌无相亲。举杯邀明月，对影成三人。月既不解饮，影徒随我身。暂伴月将影，行乐须及春。我歌月徘徊，我舞影零乱。醒时同交欢，醉后各分散。永结无情游，相期邈云汉。",
    "puzzleSentence": "举杯邀明月",
    "scrambledWords": [
      "举",
      "月",
      "明",
      "邀",
      "杯"
    ],
    "meaning": "诗人在花间月下独酌，将明月与身影化为知己，抒发了孤独中寻求慰藉、旷达自适的情怀。",
    "emotion": "表现了诗人超凡脱俗、热爱生活的浪漫情怀与孤高品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_823",
    "title": "春思",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "燕草如碧丝，秦桑低绿枝。当君怀归日，是妾断肠时。春风不相识，何事入罗帏。",
    "puzzleSentence": "是妾断肠时",
    "scrambledWords": [
      "是",
      "时",
      "妾",
      "断",
      "肠"
    ],
    "meaning": "以春日美景起兴，写思妇与征人两地相思，情感真挚细腻。",
    "emotion": "抒发了深切的思念之情与忠贞不渝的爱情",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_824",
    "title": "清平调·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "云想衣裳花想容，春风拂槛露华浓。若非群玉山头见，会向瑶台月下逢。",
    "puzzleSentence": "云想衣裳花想容",
    "scrambledWords": [
      "想",
      "裳",
      "花",
      "云",
      "容",
      "想",
      "衣"
    ],
    "meaning": "以云霞、花朵比喻杨贵妃的衣容之美，描绘了其宛如天仙的绝世姿容。",
    "emotion": "极尽赞美，充满了浪漫主义的色彩与对美的赞颂",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_825",
    "title": "清平调·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "一枝红艳露凝香，云雨巫山枉断肠。借问汉宫谁得似，可怜飞燕倚新妆。",
    "puzzleSentence": "一枝红艳露凝香",
    "scrambledWords": [
      "艳",
      "一",
      "凝",
      "露",
      "枝",
      "香",
      "红"
    ],
    "meaning": "以带露牡丹比喻杨贵妃的娇艳，暗讽赵飞燕需倚仗新妆才得宠，反衬杨妃的天然绝色。",
    "emotion": "赞美了杨贵妃的倾国倾城之貌",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_826",
    "title": "清平调·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "名花倾国两相欢，长得君王带笑看。解释春风无限恨，沉香亭北倚阑干。",
    "puzzleSentence": "名花倾国两相欢",
    "scrambledWords": [
      "国",
      "两",
      "相",
      "花",
      "名",
      "欢",
      "倾"
    ],
    "meaning": "将牡丹与杨贵妃并写，描绘了君王、名花、美人同赏的欢乐场景。",
    "emotion": "表现了盛世的繁华与君王对美人的宠爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_827",
    "title": "子夜吴歌·秋歌",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "长安一片月，万户捣衣声。秋风吹不尽，总是玉关情。何日平胡虏，良人罢远征。",
    "puzzleSentence": "总是玉关情",
    "scrambledWords": [
      "玉",
      "总",
      "情",
      "关",
      "是"
    ],
    "meaning": "描绘了长安秋夜月下，千家万户捣衣的场景，抒发了思妇对征人的深切思念与对和平的渴望。",
    "emotion": "情景交融，意境深远，充满了真挚的家国情怀与相思之情",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_828",
    "title": "子夜吴歌·冬歌",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "明朝驿使发，一夜絮征袍。素手抽针冷，那堪把剪刀。裁缝寄远道，几日到临洮。",
    "puzzleSentence": "一夜絮征袍",
    "scrambledWords": [
      "一",
      "袍",
      "夜",
      "征",
      "絮"
    ],
    "meaning": "写思妇连夜为征人赶制冬衣的情景，刻画了其在严寒中劳作的艰辛与对丈夫的深情。",
    "emotion": "细腻入微，感人至深，表现了平凡而伟大的爱情与亲情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_829",
    "title": "长干行·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "妾发初覆额，折花门前剧。郎骑竹马来，绕床弄青梅。同居长干里，两小无嫌猜。十四为君妇，羞颜未尝开。低头向暗壁，千唤不一回。十五始展眉，愿同尘与灰。常存抱柱信，岂上望夫台。十六君远行，瞿塘滟滪堆。五月不可触，猿声天上哀。门前迟行迹，一一生绿苔。苔深不能扫，落叶秋风早。八月蝴蝶黄，双飞西园草。感此伤妾心，坐愁红颜老。早晚下三巴，预将书报家。相迎不道远，直至长风沙。",
    "puzzleSentence": "绕床弄青梅",
    "scrambledWords": [
      "弄",
      "青",
      "床",
      "绕",
      "梅"
    ],
    "meaning": "以女子自述的口吻，追忆了与丈夫从青梅竹马的童年到婚后别离的完整情感历程。",
    "emotion": "语言质朴，情感真挚，描绘了纯洁而坚贞的爱情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_830",
    "title": "宣州谢朓楼饯别校书叔云",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "弃我去者，昨日之日不可留；乱我心者，今日之日多烦忧。长风万里送秋雁，对此可以酣高楼。蓬莱文章建安骨，中间小谢又清发。俱怀逸兴壮思飞，欲上青天揽明月。抽刀断水水更流，举杯消愁愁更愁。人生在世不称意，明朝散发弄扁舟。",
    "puzzleSentence": "欲上青天揽明月",
    "scrambledWords": [
      "月",
      "青",
      "欲",
      "揽",
      "明",
      "天",
      "上"
    ],
    "meaning": "诗人在饯别时抒发了怀才不遇的愤懑与对理想的执着追求，情感跌宕起伏，豪迈奔放。",
    "emotion": "抒发了诗人壮志难酬的苦闷与超脱世俗、追求自由的豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "water"
    ]
  },
  {
    "id": "NEW_831",
    "title": "山中问答",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "问余何意栖碧山，笑而不答心自闲。桃花流水窅然去，别有天地非人间。",
    "puzzleSentence": "笑而不答心自闲",
    "scrambledWords": [
      "而",
      "闲",
      "心",
      "不",
      "笑",
      "答",
      "自"
    ],
    "meaning": "以问答的形式，写出了诗人隐居山中的闲适与超脱，表现了对自然与自由的热爱。",
    "emotion": "意境空灵，充满了禅意与道家的出世情怀",
    "grade": "高中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_832",
    "title": "独坐敬亭山",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "众鸟高飞尽，孤云独去闲。相看两不厌，只有敬亭山。",
    "puzzleSentence": "相看两不厌",
    "scrambledWords": [
      "两",
      "厌",
      "不",
      "看",
      "相"
    ],
    "meaning": "诗人独坐敬亭山，将山视为知己，抒发了在孤独中寻求慰藉、与自然相融的宁静心境。",
    "emotion": "表现了诗人超脱尘世、孤高自赏的品格",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_833",
    "title": "秋浦歌·其十五",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "白发三千丈，缘愁似个长。不知明镜里，何处得秋霜。",
    "puzzleSentence": "白发三千丈",
    "scrambledWords": [
      "千",
      "白",
      "丈",
      "发",
      "三"
    ],
    "meaning": "以极度夸张的手法，抒发了诗人深重的愁绪与壮志难酬的悲愤。",
    "emotion": "想象奇特，情感浓烈，成为千古传诵的写愁名句",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_834",
    "title": "夜宿山寺",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "危楼高百尺，手可摘星辰。不敢高声语，恐惊天上人。",
    "puzzleSentence": "手可摘星辰",
    "scrambledWords": [
      "星",
      "摘",
      "可",
      "手",
      "辰"
    ],
    "meaning": "以夸张的手法描绘了山寺的高耸入云，表现了诗人丰富的想象力与浪漫情怀。",
    "emotion": "意境奇妙，充满了童趣与对高远境界的向往",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_835",
    "title": "望天门山",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "天门中断楚江开，碧水东流至此回。两岸青山相对出，孤帆一片日边来。",
    "puzzleSentence": "两岸青山相对出",
    "scrambledWords": [
      "对",
      "青",
      "山",
      "出",
      "两",
      "相",
      "岸"
    ],
    "meaning": "描绘了天门山的雄奇壮丽与长江的磅礴气势，意境开阔，气势豪迈。",
    "emotion": "表现了诗人对祖国大好河山的热爱与豪迈的胸襟",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_836",
    "title": "早发白帝城",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。",
    "puzzleSentence": "千里江陵一日还",
    "scrambledWords": [
      "里",
      "陵",
      "日",
      "千",
      "江",
      "一",
      "还"
    ],
    "meaning": "写诗人遇赦后从白帝城顺流而下的轻快心情，舟行如飞，心情舒畅。",
    "emotion": "全诗明快奔放，充满了喜悦与对自由的向往",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_837",
    "title": "黄鹤楼送孟浩然之广陵",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。",
    "puzzleSentence": "烟花三月下扬州",
    "scrambledWords": [
      "下",
      "州",
      "花",
      "扬",
      "月",
      "三",
      "烟"
    ],
    "meaning": "描绘了在繁花似锦的三月送别友人的场景，意境优美，情感真挚。",
    "emotion": "抒发了对友人的依依惜别之情与对江南美景的赞美",
    "grade": "小学必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_838",
    "title": "渡荆门送别",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "渡远荆门外，来从楚国游。山随平野尽，江入大荒流。月下飞天镜，云生结海楼。仍怜故乡水，万里送行舟。",
    "puzzleSentence": "江入大荒流",
    "scrambledWords": [
      "流",
      "江",
      "入",
      "荒",
      "大"
    ],
    "meaning": "描绘了诗人出蜀至荆门时所见的壮丽景色，从崇山峻岭到广阔平原，视野豁然开朗。",
    "emotion": "表现了诗人青年时代的朝气与对故乡的眷恋",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_839",
    "title": "送友人",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "青山横北郭，白水绕东城。此地一为别，孤蓬万里征。浮云游子意，落日故人情。挥手自兹去，萧萧班马鸣。",
    "puzzleSentence": "浮云游子意",
    "scrambledWords": [
      "意",
      "浮",
      "子",
      "云",
      "游"
    ],
    "meaning": "以青山白水起兴，描绘了送别场景，用浮云、落日比喻游子与故人的心境，情感深沉。",
    "emotion": "抒发了真挚的友情与豁达的离别情怀",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_840",
    "title": "听蜀僧濬弹琴",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "蜀僧抱绿绮，西下峨眉峰。为我一挥手，如听万壑松。客心洗流水，余响入霜钟。不觉碧山暮，秋云暗几重。",
    "puzzleSentence": "如听万壑松",
    "scrambledWords": [
      "听",
      "松",
      "壑",
      "万",
      "如"
    ],
    "meaning": "生动描绘了蜀僧弹琴的高超技艺，琴声如万壑松风，涤荡心灵。",
    "emotion": "表现了音乐的无穷魅力与诗人高雅的艺术情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_841",
    "title": "春夜洛城闻笛",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "谁家玉笛暗飞声，散入春风满洛城。此夜曲中闻折柳，何人不起故园情。",
    "puzzleSentence": "何人不起故园情",
    "scrambledWords": [
      "人",
      "不",
      "起",
      "故",
      "情",
      "何",
      "园"
    ],
    "meaning": "写诗人在春夜听到笛声，勾起了强烈的思乡之情。",
    "emotion": "情景交融，引发了千古游子的共鸣，成为写思乡的名篇",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_842",
    "title": "越女词·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "耶溪采莲女，见客棹歌回。笑入荷花去，佯羞不出来。",
    "puzzleSentence": "佯羞不出来",
    "scrambledWords": [
      "羞",
      "不",
      "佯",
      "来",
      "出"
    ],
    "meaning": "描绘了江南采莲女的天真活泼与娇羞可爱，充满了生活情趣与江南水乡的秀美风光。",
    "emotion": "语言明快，意境清新，表现了对自然与生活的热爱",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_843",
    "title": "秋登宣城谢朓北楼",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "江城如画里，山晓望晴空。两水夹明镜，双桥落彩虹。人烟寒橘柚，秋色老梧桐。谁念北楼上，临风怀谢公。",
    "puzzleSentence": "两水夹明镜",
    "scrambledWords": [
      "明",
      "夹",
      "两",
      "水",
      "镜"
    ],
    "meaning": "描绘了宣城秋天的美丽景色，赞美了谢朓的才华，抒发了怀古之情。",
    "emotion": "意境优美，对仗工整，表现了诗人对前代文豪的敬仰",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_844",
    "title": "与史郎中钦听黄鹤楼上吹笛",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "一为迁客去长沙，西望长安不见家。黄鹤楼中吹玉笛，江城五月落梅花。",
    "puzzleSentence": "江城五月落梅花",
    "scrambledWords": [
      "梅",
      "花",
      "月",
      "落",
      "五",
      "城",
      "江"
    ],
    "meaning": "写诗人被贬后在黄鹤楼听笛，笛声如《梅花落》，勾起了去国怀乡的悲愁。",
    "emotion": "情景交融，凄婉动人，抒发了被贬的愤懑与思乡之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_845",
    "title": "山中与幽人对酌",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "两人对酌山花开，一杯一杯复一杯。我醉欲眠卿且去，明朝有意抱琴来。",
    "puzzleSentence": "一杯一杯复一杯",
    "scrambledWords": [
      "一",
      "一",
      "杯",
      "一",
      "复",
      "杯",
      "杯"
    ],
    "meaning": "描绘了诗人与隐士在山中花开时对饮的场景，率真自然，充满了闲适与友情。",
    "emotion": "表现了诗人随性旷达、热爱自然与友情的真性情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_846",
    "title": "忆秦娥·箫声咽",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "箫声咽，秦娥梦断秦楼月。秦楼月，年年柳色，灞陵伤别。乐游原上清秋节，咸阳古道音尘绝。音尘绝，西风残照，汉家陵阙。",
    "puzzleSentence": "西风残照，汉家陵阙",
    "scrambledWords": [
      "阙",
      "残",
      "风",
      "，",
      "照",
      "西",
      "汉",
      "家",
      "陵"
    ],
    "meaning": "上片写思妇的离愁别绪，下片转为怀古，意境苍凉，气象雄浑。",
    "emotion": "将个人的离愁与历史的沧桑融为一体，成为千古绝唱",
    "grade": null,
    "reward": {
      "wood": 40,
      "poetryPoint": 140
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_847",
    "title": "菩萨蛮·平林漠漠烟如织",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "平林漠漠烟如织，寒山一带伤心碧。暝色入高楼，有人楼上愁。玉阶空伫立，宿鸟归飞急。何处是归程，长亭连短亭。",
    "puzzleSentence": "有人楼上愁",
    "scrambledWords": [
      "上",
      "人",
      "楼",
      "愁",
      "有"
    ],
    "meaning": "描绘了一幅秋日黄昏的登高望远图，抒发了游子的思乡之情与旅途的愁绪。",
    "emotion": "情景交融，意境深远，是早期文人词的典范",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_848",
    "title": "登高",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "风急天高猿啸哀，渚清沙白鸟飞回。无边落木萧萧下，不尽长江滚滚来。万里悲秋常作客，百年多病独登台。艰难苦恨繁霜鬓，潦倒新停浊酒杯。",
    "puzzleSentence": "无边落木萧萧下",
    "scrambledWords": [
      "萧",
      "下",
      "边",
      "无",
      "木",
      "落",
      "萧"
    ],
    "meaning": "描绘了深秋时节登高所见的萧瑟秋景，抒发了诗人长年漂泊、老病孤愁的复杂情感。",
    "emotion": "全诗对仗工整，沉郁顿挫，被誉为“古今七言律诗第一”",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "bird",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_849",
    "title": "春望",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "国破山河在，城春草木深。感时花溅泪，恨别鸟惊心。烽火连三月，家书抵万金。白头搔更短，浑欲不胜簪。",
    "puzzleSentence": "感时花溅泪",
    "scrambledWords": [
      "溅",
      "花",
      "泪",
      "时",
      "感"
    ],
    "meaning": "写诗人在长安沦陷后，目睹春日荒凉景象，抒发了忧国思家的深沉情感。",
    "emotion": "情景交融，真挚感人，是千古传诵的爱国名篇",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_850",
    "title": "石壕吏",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "暮投石壕村，有吏夜捉人。老翁逾墙走，老妇出门看。吏呼一何怒，妇啼一何苦。听妇前致词，三男邺城戍。一男附书至，二男新战死。存者且偷生，死者长已矣。室中更无人，惟有乳下孙。有孙母未去，出入无完裙。老妪力虽衰，请从吏夜归。急应河阳役，犹得备晨炊。夜久语声绝，如闻泣幽咽。天明登前途，独与老翁别。",
    "puzzleSentence": "吏呼一何怒，妇啼一何苦",
    "scrambledWords": [
      "苦",
      "何",
      "一",
      "妇",
      "一",
      "啼",
      "呼",
      "怒",
      "何",
      "吏",
      "，"
    ],
    "meaning": "通过老妇被捉的故事，真实反映了安史之乱中百姓的悲惨遭遇，揭露了官吏的残暴。",
    "emotion": "是“三吏三别”中的代表作，充满了现实主义的光辉与对人民的深切同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_851",
    "title": "新安吏",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "客行新安道，喧呼闻点兵。借问新安吏，县小更无丁。府帖昨夜下，次选中男行。中男绝短小，何以守王城。肥男有母送，瘦男独伶俜。白水暮东流，青山犹哭声。莫自使眼枯，收汝泪纵横。眼枯即见骨，天地终无情。我军取相州，日夕望其平。岂意贼难料，归军星散营。就粮近故垒，练卒依旧京。掘壕不到水，牧马役亦轻。况乃王师顺，抚养甚分明。送行勿泣血，仆射如父兄。",
    "puzzleSentence": "白水暮东流，青山犹哭声",
    "scrambledWords": [
      "，",
      "犹",
      "哭",
      "东",
      "声",
      "暮",
      "水",
      "白",
      "山",
      "青",
      "流"
    ],
    "meaning": "写诗人在新安道上所见官吏点兵的场景，对被征“中男”寄予深切同情，同时又劝慰百姓支持平叛战争。",
    "emotion": "真实记录了战乱中的民生疾苦，情感复杂而深沉",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_852",
    "title": "潼关吏",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "士卒何草草，筑城潼关道。大城铁不如，小城万丈余。借问潼关吏，修关还备胡。要我下马行，为我指山隅。连云列战格，飞鸟不能逾。胡来但自守，岂复忧西都。丈人视要处，窄狭容单车。艰难奋长戟，万古用一夫。哀哉桃林战，百万化为鱼。请嘱防关将，慎勿学哥舒。",
    "puzzleSentence": "艰难奋长戟，万古用一夫",
    "scrambledWords": [
      "夫",
      "艰",
      "用",
      "，",
      "长",
      "戟",
      "一",
      "难",
      "古",
      "万",
      "奋"
    ],
    "meaning": "通过与潼关吏的对话，赞美了潼关的险要坚固，叮嘱守将吸取教训，坚守关隘。",
    "emotion": "表现了诗人对国家防务的深切关怀与远见卓识",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_853",
    "title": "新婚别",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "兔丝附蓬麻，引蔓故不长。嫁女与征夫，不如弃路旁。结发为君妻，席不暖君床。暮婚晨告别，无乃太匆忙。君行虽不远，守边赴河阳。妾身未分明，何以拜姑嫜。父母养我时，日夜令我藏。生女有所归，鸡狗亦得将。君今往死地，沉痛迫中肠。誓欲随君去，形势反苍黄。勿为新婚念，努力事戎行。妇人在军中，兵气恐不扬。自嗟贫家女，久致罗襦裳。罗襦不复施，对君洗红妆。仰视百鸟飞，大小必双翔。人事多错迕，与君永相望。",
    "puzzleSentence": "勿为新婚念，努力事戎行",
    "scrambledWords": [
      "为",
      "婚",
      "，",
      "戎",
      "勿",
      "新",
      "事",
      "行",
      "努",
      "力",
      "念"
    ],
    "meaning": "以新婚女子的口吻，写其与丈夫暮婚晨别的悲痛，最终却深明大义，鼓励丈夫从军报国。",
    "emotion": "塑造了一位深明大义、忠贞坚强的女性形象，感人至深",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird"
    ]
  },
  {
    "id": "NEW_854",
    "title": "垂老别",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "四郊未宁静，垂老不得安。子孙阵亡尽，焉用身独完。投杖出门去，同行为辛酸。幸有牙齿存，所悲骨髓干。男儿既介胄，长揖别上官。老妻卧路啼，岁暮衣裳单。孰知是死别，且复伤其寒。此去必不归，还闻劝加餐。土门壁甚坚，杏园度亦难。势异邺城下，纵死时犹宽。人生有离合，岂择衰老端。忆昔少壮日，迟回竟长叹。万国尽征戍，烽火被冈峦。积尸草木腥，流血川原丹。何乡为乐土，安敢尚盘桓。弃绝蓬室居，塌然摧肺肝。",
    "puzzleSentence": "孰知是死别，且复伤其寒",
    "scrambledWords": [
      "是",
      "复",
      "孰",
      "别",
      "，",
      "伤",
      "寒",
      "且",
      "知",
      "其",
      "死"
    ],
    "meaning": "写一位子孙阵亡殆尽的老人，在垂暮之年仍被征从军，与老妻死别的悲惨场景。",
    "emotion": "深刻揭露了战争的残酷，充满了对人民苦难的深切同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_855",
    "title": "无家别",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "寂寞天宝后，园庐但蒿藜。我里百余家，世乱各东西。存者无消息，死者为尘泥。贱子因阵败，归来寻旧蹊。久行见空巷，日瘦气惨凄。但对狐与狸，竖毛怒我啼。四邻何所有，一二老寡妻。宿鸟恋本枝，安辞且穷栖。方春独荷锄，日暮还灌畦。县吏知我至，召令习鼓鞞。虽从本州役，内顾无所携。近行止一身，远去终转迷。家乡既荡尽，远近理亦齐。永痛长病母，五年委沟溪。生我不得力，终身两酸嘶。人生无家别，何以为烝黎。",
    "puzzleSentence": "人生无家别，何以为烝黎",
    "scrambledWords": [
      "黎",
      "生",
      "无",
      "以",
      "为",
      "别",
      "烝",
      "人",
      "家",
      "，",
      "何"
    ],
    "meaning": "写一位士兵战后归来，家乡已成废墟，无家可归，却再次被征入伍的悲惨遭遇。",
    "emotion": "是“三吏三别”的最后一篇，将战乱带来的苦难写到了极致，催人泪下",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "bird",
      "spring"
    ]
  },
  {
    "id": "NEW_856",
    "title": "梦李白·其一",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "死别已吞声，生别常恻恻。江南瘴疠地，逐客无消息。故人入我梦，明我长相忆。恐非平生魂，路远不可测。魂来枫林青，魂返关塞黑。君今在罗网，何以有羽翼。落月满屋梁，犹疑照颜色。水深波浪阔，无使蛟龙得。",
    "puzzleSentence": "故人入我梦，明我长相忆",
    "scrambledWords": [
      "长",
      "忆",
      "故",
      "人",
      "梦",
      "入",
      "相",
      "明",
      "我",
      "我",
      "，"
    ],
    "meaning": "写诗人因思念李白而梦见他，表达了对友人安危的深切担忧与真挚的友情。",
    "emotion": "情感真挚，意境凄清，是千古传诵的怀人诗",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_857",
    "title": "梦李白·其二",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "浮云终日行，游子久不至。三夜频梦君，情亲见君意。告归常局促，苦道来不易。江湖多风波，舟楫恐失坠。出门搔白首，若负平生志。冠盖满京华，斯人独憔悴。孰云网恢恢，将老身反累。千秋万岁名，寂寞身后事。",
    "puzzleSentence": "冠盖满京华，斯人独憔悴",
    "scrambledWords": [
      "，",
      "斯",
      "京",
      "冠",
      "盖",
      "满",
      "憔",
      "华",
      "悴",
      "人",
      "独"
    ],
    "meaning": "继续写梦，抒发了对李白怀才不遇、身世坎坷的同情与不平，坚信其名垂千古。",
    "emotion": "是对李白一生的深刻总结与高度评价，充满了知己之情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_858",
    "title": "天末怀李白",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "凉风起天末，君子意如何。鸿雁几时到，江湖秋水多。文章憎命达，魑魅喜人过。应共冤魂语，投诗赠汨罗。",
    "puzzleSentence": "文章憎命达",
    "scrambledWords": [
      "命",
      "章",
      "憎",
      "文",
      "达"
    ],
    "meaning": "诗人在天末凉风起时，思念被贬的李白，将其与屈原并论，抒发了对其遭遇的同情与愤慨。",
    "emotion": "情感深沉，对仗工整，是怀人诗中的精品",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_859",
    "title": "月夜",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "今夜鄜州月，闺中只独看。遥怜小儿女，未解忆长安。香雾云鬟湿，清辉玉臂寒。何时倚虚幌，双照泪痕干。",
    "puzzleSentence": "香雾云鬟湿，清辉玉臂寒",
    "scrambledWords": [
      "雾",
      "湿",
      "鬟",
      "清",
      "辉",
      "玉",
      "臂",
      "云",
      "，",
      "香",
      "寒"
    ],
    "meaning": "诗人在长安望月，想象妻子在鄜州独自望月思念自己的情景，抒发了深切的思念之情。",
    "emotion": "构思巧妙，情感细腻，是写夫妻相思的千古绝唱",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_860",
    "title": "月夜忆舍弟",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "戍鼓断人行，边秋一雁声。露从今夜白，月是故乡明。有弟皆分散，无家问死生。寄书长不达，况乃未休兵。",
    "puzzleSentence": "露从今夜白，月是故乡明",
    "scrambledWords": [
      "乡",
      "白",
      "明",
      "月",
      "夜",
      "，",
      "从",
      "故",
      "是",
      "露",
      "今"
    ],
    "meaning": "写诗人在边塞秋夜，因白露节而更加思念分散各地的弟弟，抒发了战乱中骨肉分离的悲痛。",
    "emotion": "情景交融，情感真挚，“月是故乡明”成为千古名句",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_861",
    "title": "旅夜书怀",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "细草微风岸，危樯独夜舟。星垂平野阔，月涌大江流。名岂文章著，官应老病休。飘飘何所似，天地一沙鸥。",
    "puzzleSentence": "星垂平野阔，月涌大江流",
    "scrambledWords": [
      "流",
      "平",
      "月",
      "江",
      "阔",
      "垂",
      "涌",
      "星",
      "野",
      "，",
      "大"
    ],
    "meaning": "写诗人旅夜泊舟所见的壮阔夜景，转而抒发自己漂泊无依、老病孤愁的身世之感。",
    "emotion": "意境雄浑开阔，情感沉郁顿挫，是杜甫晚年的代表作",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_862",
    "title": "登岳阳楼",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "昔闻洞庭水，今上岳阳楼。吴楚东南坼，乾坤日夜浮。亲朋无一字，老病有孤舟。戎马关山北，凭轩涕泗流。",
    "puzzleSentence": "吴楚东南坼，乾坤日夜浮",
    "scrambledWords": [
      "浮",
      "东",
      "坤",
      "楚",
      "吴",
      "日",
      "坼",
      "乾",
      "夜",
      "，",
      "南"
    ],
    "meaning": "诗人登上岳阳楼，描绘了洞庭湖的浩瀚壮阔，转而抒发自己老病孤舟、忧国忧民的深沉情感。",
    "emotion": "将个人身世与国家命运紧密相连，意境博大，情感深沉",
    "grade": "初中必背",
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_863",
    "title": "江南逢李龟年",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "岐王宅里寻常见，崔九堂前几度闻。正是江南好风景，落花时节又逢君。",
    "puzzleSentence": "正是江南好风景，落花时节又逢君",
    "scrambledWords": [
      "江",
      "是",
      "好",
      "时",
      "君",
      "正",
      "，",
      "节",
      "花",
      "南",
      "逢",
      "景",
      "风",
      "落",
      "又"
    ],
    "meaning": "诗人在江南落花时节偶遇旧识李龟年，追忆往昔繁华，感慨世事沧桑、人生飘零。",
    "emotion": "语言平淡，意蕴无穷，是千古传诵的绝句",
    "grade": "初中必背",
    "reward": {
      "wood": 70,
      "poetryPoint": 200
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_864",
    "title": "八阵图",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "功盖三分国，名成八阵图。江流石不转，遗恨失吞吴。",
    "puzzleSentence": "江流石不转",
    "scrambledWords": [
      "转",
      "不",
      "流",
      "江",
      "石"
    ],
    "meaning": "赞美了诸葛亮的盖世功业与八阵图的神奇，同时也为其未能实现统一大业而深感遗憾。",
    "emotion": "怀古咏史，言简意赅，评价精当",
    "grade": "初中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_865",
    "title": "绝句·其一",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。",
    "puzzleSentence": "两个黄鹂鸣翠柳",
    "scrambledWords": [
      "个",
      "柳",
      "黄",
      "翠",
      "鹂",
      "鸣",
      "两"
    ],
    "meaning": "描绘了一幅生机勃勃、色彩绚丽的春日图景，意境清新明快。",
    "emotion": "表现了诗人暂时定居成都草堂时的愉悦心情与对自然的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_866",
    "title": "绝句·其二",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "江碧鸟逾白，山青花欲燃。今春看又过，何日是归年。",
    "puzzleSentence": "山青花欲燃",
    "scrambledWords": [
      "青",
      "山",
      "花",
      "欲",
      "燃"
    ],
    "meaning": "以鲜明的色彩对比描绘了江、山、鸟、花的美景，却以乐景写哀情，抒发了强烈的思乡之情。",
    "emotion": "情景交融，对比强烈，情感真挚",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_867",
    "title": "江畔独步寻花·其六",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "黄四娘家花满蹊，千朵万朵压枝低。留连戏蝶时时舞，自在娇莺恰恰啼。",
    "puzzleSentence": "千朵万朵压枝低",
    "scrambledWords": [
      "枝",
      "低",
      "压",
      "千",
      "朵",
      "朵",
      "万"
    ],
    "meaning": "描绘了成都草堂附近黄四娘家繁花似锦、莺歌蝶舞的春日盛景。",
    "emotion": "语言明快，充满了生活情趣与对自然美景的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_868",
    "title": "赠花卿",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "锦城丝管日纷纷，半入江风半入云。此曲只应天上有，人间能得几回闻。",
    "puzzleSentence": "此曲只应天上有",
    "scrambledWords": [
      "曲",
      "应",
      "只",
      "有",
      "天",
      "上",
      "此"
    ],
    "meaning": "赞美了成都花卿家音乐的美妙绝伦，如同仙乐。",
    "emotion": "语言华丽，意境优美，是写音乐的名篇",
    "grade": "初中必背",
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_869",
    "title": "戏为六绝句·其二",
    "author": "杜甫",
    "dynasty": "唐",
    "fullText": "王杨卢骆当时体，轻薄为文哂未休。尔曹身与名俱灭，不废江河万古流。",
    "puzzleSentence": "不废江河万古流",
    "scrambledWords": [
      "古",
      "不",
      "河",
      "万",
      "江",
      "流",
      "废"
    ],
    "meaning": "高度评价初唐四杰的文学成就，驳斥了轻薄文人的嘲讽，认为其作品如江河万古流传。",
    "emotion": "是文学批评的名篇，观点鲜明，气势充沛",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_870",
    "title": "送杜少府之任蜀州",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "城阙辅三秦，风烟望五津。与君离别意，同是宦游人。海内存知己，天涯若比邻。无为在歧路，儿女共沾巾。",
    "puzzleSentence": "天涯若比邻",
    "scrambledWords": [
      "涯",
      "比",
      "若",
      "邻",
      "天"
    ],
    "meaning": "写送别友人，以开阔胸襟消解离愁，强调友情超越距离。",
    "emotion": "表达豁达的离别情怀与深厚友谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_871",
    "title": "滕王阁诗",
    "author": "王勃",
    "dynasty": "唐",
    "fullText": "滕王高阁临江渚，佩玉鸣鸾罢歌舞。画栋朝飞南浦云，珠帘暮卷西山雨。闲云潭影日悠悠，物换星移几度秋。阁中帝子今何在？槛外长江空自流。",
    "puzzleSentence": "槛外长江空自流",
    "scrambledWords": [
      "流",
      "江",
      "自",
      "槛",
      "外",
      "长",
      "空"
    ],
    "meaning": "登阁怀古，感叹时光流逝、繁华易逝。",
    "emotion": "抒发物是人非、人生短暂的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_872",
    "title": "送魏大从军",
    "author": "陈子昂",
    "dynasty": "唐",
    "fullText": "匈奴犹未灭，魏绛复从戎。怅别三河道，言追六郡雄。雁山横代北，狐塞接云中。勿使燕然上，惟留汉将功。",
    "puzzleSentence": "勿使燕然上，惟留汉将功",
    "scrambledWords": [
      "燕",
      "上",
      "留",
      "汉",
      "使",
      "，",
      "然",
      "功",
      "将",
      "勿",
      "惟"
    ],
    "meaning": "送别友人从军，勉励其建功立业、青史留名。",
    "emotion": "充满慷慨报国的壮志豪情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_873",
    "title": "感遇·其一",
    "author": "张九龄",
    "dynasty": "唐",
    "fullText": "兰叶春葳蕤，桂华秋皎洁。欣欣此生意，自尔为佳节。谁知林栖者，闻风坐相悦。草木有本心，何求美人折。",
    "puzzleSentence": "草木有本心，何求美人折",
    "scrambledWords": [
      "美",
      "本",
      "心",
      "人",
      "木",
      "折",
      "，",
      "有",
      "何",
      "求",
      "草"
    ],
    "meaning": "以兰桂自比，表达高洁品格与不求人知的志向。",
    "emotion": "抒发坚守本心、不慕虚荣的情怀",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_874",
    "title": "望月怀远",
    "author": "张九龄",
    "dynasty": "唐",
    "fullText": "海上生明月，天涯共此时。情人怨遥夜，竟夕起相思。灭烛怜光满，披衣觉露滋。不堪盈手赠，还寝梦佳期。",
    "puzzleSentence": "海上生明月，天涯共此时",
    "scrambledWords": [
      "，",
      "天",
      "时",
      "此",
      "上",
      "共",
      "月",
      "海",
      "明",
      "涯",
      "生"
    ],
    "meaning": "望月思远，情景交融，意境雄浑。",
    "emotion": "表达对远方亲人的深切思念",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_875",
    "title": "凉州词·其一",
    "author": "王之涣",
    "dynasty": "唐",
    "fullText": "黄河远上白云间，一片孤城万仞山。羌笛何须怨杨柳，春风不度玉门关。",
    "puzzleSentence": "春风不度玉门关",
    "scrambledWords": [
      "玉",
      "关",
      "风",
      "门",
      "度",
      "不",
      "春"
    ],
    "meaning": "描绘边塞苍凉壮阔，写戍边将士的思乡之情。",
    "emotion": "意境苍凉，情感深沉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_876",
    "title": "登鹳雀楼",
    "author": "王之涣",
    "dynasty": "唐",
    "fullText": "白日依山尽，黄河入海流。欲穷千里目，更上一层楼。",
    "puzzleSentence": "更上一层楼",
    "scrambledWords": [
      "上",
      "楼",
      "一",
      "更",
      "层"
    ],
    "meaning": "登高望远，抒发进取之志。",
    "emotion": "富含哲理，激励人不断追求更高境界",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_877",
    "title": "春晓",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。",
    "puzzleSentence": "处处闻啼鸟",
    "scrambledWords": [
      "处",
      "鸟",
      "啼",
      "闻",
      "处"
    ],
    "meaning": "写春日清晨醒来的感受，清新自然。",
    "emotion": "表现对春天的喜爱与细腻的生活情趣",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_878",
    "title": "宿建德江",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。",
    "puzzleSentence": "江清月近人",
    "scrambledWords": [
      "江",
      "月",
      "近",
      "清",
      "人"
    ],
    "meaning": "夜泊江上，写羁旅之愁与自然之美。",
    "emotion": "情景交融，意境清幽",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_879",
    "title": "过故人庄",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。",
    "puzzleSentence": "把酒话桑麻",
    "scrambledWords": [
      "把",
      "桑",
      "话",
      "酒",
      "麻"
    ],
    "meaning": "写田园做客的闲适与友情。",
    "emotion": "表现对田园生活的热爱与真挚友情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_880",
    "title": "宿桐庐江寄广陵旧游",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "山暝听猿愁，沧江急夜流。风鸣两岸叶，月照一孤舟。建德非吾土，维扬忆旧游。还将两行泪，遥寄海西头。",
    "puzzleSentence": "月照一孤舟",
    "scrambledWords": [
      "一",
      "舟",
      "照",
      "月",
      "孤"
    ],
    "meaning": "夜宿江上，思念友人，抒发羁旅孤寂。",
    "emotion": "情感真挚，意境凄清",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_881",
    "title": "早寒江上有怀",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "木落雁南度，北风江上寒。我家襄水曲，遥隔楚云端。乡泪客中尽，孤帆天际看。迷津欲有问，平海夕漫漫。",
    "puzzleSentence": "乡泪客中尽",
    "scrambledWords": [
      "中",
      "泪",
      "尽",
      "客",
      "乡"
    ],
    "meaning": "秋江早寒，思念家乡，抒发漂泊之愁。",
    "emotion": "情景交融，思乡之情浓厚",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind"
    ]
  },
  {
    "id": "NEW_882",
    "title": "夏日南亭怀辛大",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "山光忽西落，池月渐东上。散发乘夕凉，开轩卧闲敞。荷风送香气，竹露滴清响。欲取鸣琴弹，恨无知音赏。感此怀故人，中宵劳梦想。",
    "puzzleSentence": "荷风送香气，竹露滴清响",
    "scrambledWords": [
      "香",
      "滴",
      "竹",
      "响",
      "气",
      "，",
      "荷",
      "风",
      "露",
      "清",
      "送"
    ],
    "meaning": "夏夜闲适，思念友人，渴望知音。",
    "emotion": "意境清幽，情感细腻",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_883",
    "title": "秋登兰山寄张五",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "北山白云里，隐者自怡悦。相望试登高，心随雁飞灭。愁因薄暮起，兴是清秋发。时见归村人，沙行渡头歇。天边树若荠，江畔洲如月。何当载酒来，共醉重阳节。",
    "puzzleSentence": "天边树若荠，江畔洲如月",
    "scrambledWords": [
      "畔",
      "月",
      "若",
      "，",
      "洲",
      "树",
      "边",
      "江",
      "荠",
      "如",
      "天"
    ],
    "meaning": "秋山登高，思念友人，相约重阳。",
    "emotion": "意境开阔，友情真挚",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_884",
    "title": "夜归鹿门歌",
    "author": "孟浩然",
    "dynasty": "唐",
    "fullText": "山寺钟鸣昼已昏，渔梁渡头争渡喧。人随沙岸向江村，余亦乘舟归鹿门。鹿门月照开烟树，忽到庞公栖隐处。岩扉松径长寂寥，惟有幽人自来去。",
    "puzzleSentence": "惟有幽人自来去",
    "scrambledWords": [
      "自",
      "幽",
      "惟",
      "有",
      "人",
      "来",
      "去"
    ],
    "meaning": "写夜归鹿门的隐居生活，表现超脱尘世的情怀。",
    "emotion": "抒发隐逸之志与闲适心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_885",
    "title": "凉州词·其一",
    "author": "王翰",
    "dynasty": "唐",
    "fullText": "葡萄美酒夜光杯，欲饮琵琶马上催。醉卧沙场君莫笑，古来征战几人回。",
    "puzzleSentence": "古来征战几人回",
    "scrambledWords": [
      "征",
      "来",
      "几",
      "回",
      "战",
      "古",
      "人"
    ],
    "meaning": "写边塞将士饮酒出征，视死如归。",
    "emotion": "慷慨悲壮，充满英雄气概",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_886",
    "title": "采莲曲·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。",
    "puzzleSentence": "闻歌始觉有人来",
    "scrambledWords": [
      "来",
      "歌",
      "闻",
      "觉",
      "人",
      "始",
      "有"
    ],
    "meaning": "写采莲女的美丽与活泼，意境清新。",
    "emotion": "表现江南水乡的秀美与生活情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_887",
    "title": "出塞·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "秦时明月汉时关，万里长征人未还。但使龙城飞将在，不教胡马度阴山。",
    "puzzleSentence": "不教胡马度阴山",
    "scrambledWords": [
      "不",
      "教",
      "阴",
      "马",
      "山",
      "胡",
      "度"
    ],
    "meaning": "怀古伤今，渴望良将镇守边疆。",
    "emotion": "抒发保家卫国的壮志与爱国情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_888",
    "title": "芙蓉楼送辛渐·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "寒雨连江夜入吴，平明送客楚山孤。洛阳亲友如相问，一片冰心在玉壶。",
    "puzzleSentence": "一片冰心在玉壶",
    "scrambledWords": [
      "在",
      "片",
      "冰",
      "玉",
      "一",
      "壶",
      "心"
    ],
    "meaning": "送别友人，表明自己高洁品格。",
    "emotion": "表达坚守节操、光明磊落的志向",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_889",
    "title": "闺怨",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "闺中少妇不知愁，春日凝妆上翠楼。忽见陌头杨柳色，悔教夫婿觅封侯。",
    "puzzleSentence": "悔教夫婿觅封侯",
    "scrambledWords": [
      "封",
      "婿",
      "悔",
      "觅",
      "侯",
      "教",
      "夫"
    ],
    "meaning": "写少妇春日登楼，触景生情，心生悔意。",
    "emotion": "细腻刻画闺中女子的心理变化",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_890",
    "title": "长信秋词·其三",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "奉帚平明金殿开，且将团扇共徘徊。玉颜不及寒鸦色，犹带昭阳日影来。",
    "puzzleSentence": "玉颜不及寒鸦色",
    "scrambledWords": [
      "寒",
      "不",
      "玉",
      "色",
      "及",
      "鸦",
      "颜"
    ],
    "meaning": "写宫女失宠的哀怨，对比强烈。",
    "emotion": "抒发深宫孤寂、怀才不遇的悲愁",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_891",
    "title": "从军行·其一",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "烽火城西百尺楼，黄昏独上海风秋。更吹羌笛关山月，无那金闺万里愁。",
    "puzzleSentence": "无那金闺万里愁",
    "scrambledWords": [
      "里",
      "金",
      "万",
      "无",
      "愁",
      "那",
      "闺"
    ],
    "meaning": "写戍边将士的思乡之情，情景交融。",
    "emotion": "意境苍凉，情感深沉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_892",
    "title": "从军行·其二",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "琵琶起舞换新声，总是关山旧别情。撩乱边愁听不尽，高高秋月照长城。",
    "puzzleSentence": "高高秋月照长城",
    "scrambledWords": [
      "长",
      "照",
      "秋",
      "城",
      "月",
      "高",
      "高"
    ],
    "meaning": "写军中乐声勾起的离愁，意境雄浑。",
    "emotion": "抒发边塞将士的思乡与报国之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_893",
    "title": "从军行·其三",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "关城榆叶早疏黄，日暮云沙古战场。表请回军掩尘骨，莫教兵士哭龙荒。",
    "puzzleSentence": "莫教兵士哭龙荒",
    "scrambledWords": [
      "荒",
      "龙",
      "莫",
      "兵",
      "士",
      "教",
      "哭"
    ],
    "meaning": "写古战场的苍凉，表达对将士的同情。",
    "emotion": "抒发悲悯情怀与反战思想",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_894",
    "title": "从军行·其四",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。",
    "puzzleSentence": "不破楼兰终不还",
    "scrambledWords": [
      "不",
      "还",
      "兰",
      "不",
      "楼",
      "终",
      "破"
    ],
    "meaning": "写将士戍边的艰苦与誓死报国的决心。",
    "emotion": "慷慨激昂，充满壮志豪情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_895",
    "title": "送柴侍御",
    "author": "王昌龄",
    "dynasty": "唐",
    "fullText": "沅水通波接武冈，送君不觉有离伤。青山一道同云雨，明月何曾是两乡。",
    "puzzleSentence": "明月何曾是两乡",
    "scrambledWords": [
      "是",
      "月",
      "两",
      "何",
      "乡",
      "明",
      "曾"
    ],
    "meaning": "送别友人，以开阔胸襟消解离愁。",
    "emotion": "表达友情不分距离的豁达情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_896",
    "title": "次北固山下",
    "author": "王湾",
    "dynasty": "唐",
    "fullText": "客路青山外，行舟绿水前。潮平两岸阔，风正一帆悬。海日生残夜，江春入旧年。乡书何处达？归雁洛阳边。",
    "puzzleSentence": "海日生残夜，江春入旧年",
    "scrambledWords": [
      "入",
      "日",
      "夜",
      "旧",
      "江",
      "，",
      "残",
      "生",
      "春",
      "海",
      "年"
    ],
    "meaning": "写江上早行的景色，蕴含时序更替的哲理。",
    "emotion": "抒发羁旅之情与对家乡的思念",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_897",
    "title": "黄鹤楼",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "昔人已乘黄鹤去，此地空余黄鹤楼。黄鹤一去不复返，白云千载空悠悠。晴川历历汉阳树，芳草萋萋鹦鹉洲。日暮乡关何处是？烟波江上使人愁。",
    "puzzleSentence": "日暮乡关何处是",
    "scrambledWords": [
      "乡",
      "暮",
      "日",
      "何",
      "关",
      "处",
      "是"
    ],
    "meaning": "登楼怀古，抒发思乡之情。",
    "emotion": "意境开阔，情感深沉，被誉为千古绝唱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_898",
    "title": "行经华阴",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "岧峣太华俯咸京，天外三峰削不成。武帝祠前云欲散，仙人掌上雨初晴。河山北枕秦关险，驿路西连汉畤平。借问路旁名利客，何如此处学长生。",
    "puzzleSentence": "何如此处学长生",
    "scrambledWords": [
      "如",
      "生",
      "何",
      "此",
      "处",
      "长",
      "学"
    ],
    "meaning": "行经华山，写景怀古，劝人淡泊名利。",
    "emotion": "抒发超脱世俗、向往隐逸的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_899",
    "title": "长干行·其一",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "君家何处住？妾住在横塘。停船暂借问，或恐是同乡。",
    "puzzleSentence": "或恐是同乡",
    "scrambledWords": [
      "是",
      "同",
      "或",
      "乡",
      "恐"
    ],
    "meaning": "写江南女子与男子的对话，质朴自然。",
    "emotion": "表现水乡生活的情趣与淳朴人情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_900",
    "title": "长干行·其二",
    "author": "崔颢",
    "dynasty": "唐",
    "fullText": "家临九江水，来去九江侧。同是长干人，生小不相识。",
    "puzzleSentence": "生小不相识",
    "scrambledWords": [
      "识",
      "小",
      "相",
      "不",
      "生"
    ],
    "meaning": "写同乡相遇的惊喜与遗憾。",
    "emotion": "情感真挚，充满生活气息",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_901",
    "title": "题破山寺后禅院",
    "author": "常建",
    "dynasty": "唐",
    "fullText": "清晨入古寺，初日照高林。曲径通幽处，禅房花木深。山光悦鸟性，潭影空人心。万籁此都寂，但余钟磬音。",
    "puzzleSentence": "曲径通幽处",
    "scrambledWords": [
      "处",
      "曲",
      "径",
      "通",
      "幽"
    ],
    "meaning": "写古寺禅院的清幽，表现禅意与宁静。",
    "emotion": "抒发超脱尘世、心境空明的情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_902",
    "title": "塞下曲·其一",
    "author": "常建",
    "dynasty": "唐",
    "fullText": "玉帛朝回望帝乡，乌孙归去不称王。天涯静处无征战，兵气销为日月光。",
    "puzzleSentence": "兵气销为日月光",
    "scrambledWords": [
      "月",
      "日",
      "兵",
      "为",
      "销",
      "光",
      "气"
    ],
    "meaning": "写边疆和平的景象，渴望天下太平。",
    "emotion": "抒发反战思想与对和平的向往",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_903",
    "title": "送李端",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "故关衰草遍，离别自堪悲。路出寒云外，人归暮雪时。少孤为客早，多难识君迟。掩泪空相向，风尘何处期。",
    "puzzleSentence": "路出寒云外，人归暮雪时",
    "scrambledWords": [
      "出",
      "雪",
      "，",
      "寒",
      "人",
      "归",
      "路",
      "暮",
      "外",
      "云",
      "时"
    ],
    "meaning": "送别友人，情景交融，情感悲切。",
    "emotion": "抒发离别之愁与身世之感",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_904",
    "title": "晚次鄂州",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。三湘愁鬓逢秋色，万里归心对月明。旧业已随征战尽，更堪江上鼓鼙声。",
    "puzzleSentence": "万里归心对月明",
    "scrambledWords": [
      "对",
      "心",
      "万",
      "明",
      "里",
      "归",
      "月"
    ],
    "meaning": "夜泊江上，思乡之情与战乱之愁交织。",
    "emotion": "情感深沉，意境苍凉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "autumn"
    ]
  },
  {
    "id": "NEW_905",
    "title": "逢病军人",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "行多有病住无粮，万里还乡未到乡。蓬鬓哀吟古城下，不堪秋气入金疮。",
    "puzzleSentence": "不堪秋气入金疮",
    "scrambledWords": [
      "气",
      "金",
      "入",
      "疮",
      "堪",
      "秋",
      "不"
    ],
    "meaning": "写病军人的悲惨遭遇，令人同情。",
    "emotion": "抒发悲悯情怀与对战争的控诉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_906",
    "title": "塞下曲·其一",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "鹫翎金仆姑，燕尾绣蝥弧。独立扬新令，千营共一呼。",
    "puzzleSentence": "千营共一呼",
    "scrambledWords": [
      "共",
      "千",
      "一",
      "营",
      "呼"
    ],
    "meaning": "写将军发令的威严，军队士气高昂。",
    "emotion": "表现军旅的雄壮与将士的英勇",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_907",
    "title": "塞下曲·其二",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "林暗草惊风，将军夜引弓。平明寻白羽，没在石棱中。",
    "puzzleSentence": "没在石棱中",
    "scrambledWords": [
      "中",
      "棱",
      "石",
      "在",
      "没"
    ],
    "meaning": "写将军射虎的英勇，典故出自李广。",
    "emotion": "赞美将军的勇武与神力",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_908",
    "title": "塞下曲·其三",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。",
    "puzzleSentence": "大雪满弓刀",
    "scrambledWords": [
      "弓",
      "大",
      "刀",
      "满",
      "雪"
    ],
    "meaning": "写追击逃敌的场景，意境壮阔。",
    "emotion": "表现将士的英勇无畏与边塞的艰苦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_909",
    "title": "塞下曲·其四",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "野幕敞琼筵，羌戎贺劳旋。醉和金甲舞，雷鼓动山川。",
    "puzzleSentence": "雷鼓动山川",
    "scrambledWords": [
      "鼓",
      "山",
      "川",
      "动",
      "雷"
    ],
    "meaning": "写凯旋庆功的场面，热烈欢快。",
    "emotion": "表现胜利的喜悦与军队的豪情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_910",
    "title": "和张仆射塞下曲·其五",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "调箭又呼鹰，俱闻出世能。奔狐将迸雉，扫尽古丘陵。",
    "puzzleSentence": "扫尽古丘陵",
    "scrambledWords": [
      "丘",
      "陵",
      "尽",
      "扫",
      "古"
    ],
    "meaning": "写狩猎的场景，表现将士的勇武。",
    "emotion": "充满豪迈的气息",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_911",
    "title": "和张仆射塞下曲·其六",
    "author": "卢纶",
    "dynasty": "唐",
    "fullText": "亭亭七叶贵，荡荡一隅清。他日题麟阁，唯应独不名。",
    "puzzleSentence": "唯应独不名",
    "scrambledWords": [
      "名",
      "唯",
      "不",
      "独",
      "应"
    ],
    "meaning": "写将士的淡泊名利，志在报国。",
    "emotion": "抒发高尚的品格与报国之志",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_912",
    "title": "寒食",
    "author": "韩翃",
    "dynasty": "唐",
    "fullText": "春城无处不飞花，寒食东风御柳斜。日暮汉宫传蜡烛，轻烟散入五侯家。",
    "puzzleSentence": "春城无处不飞花",
    "scrambledWords": [
      "飞",
      "处",
      "春",
      "不",
      "城",
      "花",
      "无"
    ],
    "meaning": "写寒食节的京城景色，含蓄讽刺权贵。",
    "emotion": "意境优美，语言清丽",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_913",
    "title": "宿石邑山中",
    "author": "韩翃",
    "dynasty": "唐",
    "fullText": "浮云不共此山齐，山霭苍苍望转迷。晓月暂飞高树里，秋河隔在数峰西。",
    "puzzleSentence": "晓月暂飞高树里",
    "scrambledWords": [
      "暂",
      "里",
      "月",
      "晓",
      "高",
      "树",
      "飞"
    ],
    "meaning": "写山中夜景，意境清幽。",
    "emotion": "表现对自然美景的喜爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_914",
    "title": "同题仙游观",
    "author": "韩翃",
    "dynasty": "唐",
    "fullText": "仙台初见五城楼，风物凄凄宿雨收。山色遥连秦树晚，砧声近报汉宫秋。疏松影落空坛静，细草香闲小洞幽。何用别寻方外去，人间亦自有丹丘。",
    "puzzleSentence": "人间亦自有丹丘",
    "scrambledWords": [
      "有",
      "亦",
      "自",
      "间",
      "丹",
      "人",
      "丘"
    ],
    "meaning": "写仙游观的清幽，表达隐逸之志。",
    "emotion": "抒发超脱尘世、向往宁静的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_915",
    "title": "征人怨",
    "author": "柳中庸",
    "dynasty": "唐",
    "fullText": "岁岁金河复玉关，朝朝马策与刀环。三春白雪归青冢，万里黄河绕黑山。",
    "puzzleSentence": "万里黄河绕黑山",
    "scrambledWords": [
      "山",
      "黄",
      "河",
      "黑",
      "绕",
      "里",
      "万"
    ],
    "meaning": "写征人的怨情，情景苍凉。",
    "emotion": "抒发戍边的艰苦与思乡之愁",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "spring"
    ]
  },
  {
    "id": "NEW_916",
    "title": "听筝",
    "author": "李端",
    "dynasty": "唐",
    "fullText": "鸣筝金粟柱，素手玉房前。欲得周郎顾，时时误拂弦。",
    "puzzleSentence": "时时误拂弦",
    "scrambledWords": [
      "误",
      "弦",
      "拂",
      "时",
      "时"
    ],
    "meaning": "写弹筝女子的娇憨与心思，细腻传神。",
    "emotion": "表现女子的聪慧与含蓄的情感",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_917",
    "title": "拜新月",
    "author": "李端",
    "dynasty": "唐",
    "fullText": "开帘见新月，便即下阶拜。细语人不闻，北风吹裙带。",
    "puzzleSentence": "细语人不闻",
    "scrambledWords": [
      "人",
      "细",
      "语",
      "闻",
      "不"
    ],
    "meaning": "写女子拜月的情景，质朴自然。",
    "emotion": "表现女子的纯真与对美好事物的向往",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_918",
    "title": "闺情",
    "author": "李端",
    "dynasty": "唐",
    "fullText": "月落星稀天欲明，孤灯未灭梦难成。披衣更向门前望，不忿朝来鹊喜声。",
    "puzzleSentence": "不忿朝来鹊喜声",
    "scrambledWords": [
      "忿",
      "来",
      "朝",
      "声",
      "鹊",
      "不",
      "喜"
    ],
    "meaning": "写女子深夜盼归，鹊声落空的失望。",
    "emotion": "细腻刻画闺中女子的心理",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_919",
    "title": "喜见外弟又言别",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "十年离乱后，长大一相逢。问姓惊初见，称名忆旧容。别来沧海事，语罢暮天钟。明日巴陵道，秋山又几重。",
    "puzzleSentence": "问姓惊初见，称名忆旧容",
    "scrambledWords": [
      "名",
      "见",
      "旧",
      "，",
      "惊",
      "初",
      "容",
      "问",
      "忆",
      "姓",
      "称"
    ],
    "meaning": "写乱后与表弟相逢又别离，情感真挚。",
    "emotion": "抒发人生聚散无常的感慨",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_920",
    "title": "夜上受降城闻笛",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "回乐烽前沙似雪，受降城外月如霜。不知何处吹芦管，一夜征人尽望乡。",
    "puzzleSentence": "一夜征人尽望乡",
    "scrambledWords": [
      "征",
      "尽",
      "乡",
      "夜",
      "望",
      "一",
      "人"
    ],
    "meaning": "写边塞月夜闻笛，征人思乡。",
    "emotion": "意境苍凉，情感深沉",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_921",
    "title": "从军北征",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "天山雪后海风寒，横笛偏吹行路难。碛里征人三十万，一时回首月中看。",
    "puzzleSentence": "一时回首月中看",
    "scrambledWords": [
      "首",
      "看",
      "一",
      "中",
      "月",
      "回",
      "时"
    ],
    "meaning": "写征人闻笛思乡，场面壮阔。",
    "emotion": "抒发戍边将士的思乡之情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "wind"
    ]
  },
  {
    "id": "NEW_922",
    "title": "盐州过胡儿饮马泉",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "绿杨著水草如烟，旧是胡儿饮马泉。几处吹笳明月夜，何人倚剑白云天。从来冻合关山路，今日分流汉使前。莫遣行人照容鬓，恐惊憔悴入新年。",
    "puzzleSentence": "何人倚剑白云天",
    "scrambledWords": [
      "剑",
      "倚",
      "云",
      "人",
      "何",
      "白",
      "天"
    ],
    "meaning": "过饮马泉，怀古伤今，抒发壮志。",
    "emotion": "表现爱国情怀与对时光流逝的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_923",
    "title": "江南曲",
    "author": "李益",
    "dynasty": "唐",
    "fullText": "嫁得瞿塘贾，朝朝误妾期。早知潮有信，嫁与弄潮儿。",
    "puzzleSentence": "嫁与弄潮儿",
    "scrambledWords": [
      "弄",
      "嫁",
      "潮",
      "与",
      "儿"
    ],
    "meaning": "写商人妇的怨情，质朴直白。",
    "emotion": "表现女子对爱情的渴望与失望",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_924",
    "title": "游子吟",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "慈母手中线，游子身上衣。临行密密缝，意恐迟迟归。谁言寸草心，报得三春晖。",
    "puzzleSentence": "谁言寸草心，报得三春晖",
    "scrambledWords": [
      "，",
      "寸",
      "谁",
      "报",
      "草",
      "心",
      "得",
      "晖",
      "言",
      "三",
      "春"
    ],
    "meaning": "写母爱深沉，感恩之情。",
    "emotion": "情感真挚，成为千古传诵的母爱名篇",
    "grade": "小学必背",
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_925",
    "title": "登科后",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "昔日龌龊不足夸，今朝放荡思无涯。春风得意马蹄疾，一日看尽长安花。",
    "puzzleSentence": "春风得意马蹄疾",
    "scrambledWords": [
      "蹄",
      "意",
      "春",
      "马",
      "得",
      "风",
      "疾"
    ],
    "meaning": "写登科后的喜悦，意气风发。",
    "emotion": "表现人生得意的畅快心情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_926",
    "title": "洛桥晚望",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "天津桥下冰初结，洛阳陌上人行绝。榆柳萧疏楼阁闲，月明直见嵩山雪。",
    "puzzleSentence": "月明直见嵩山雪",
    "scrambledWords": [
      "见",
      "明",
      "直",
      "雪",
      "月",
      "山",
      "嵩"
    ],
    "meaning": "写洛桥冬夜的清冷，意境开阔。",
    "emotion": "表现对自然美景的喜爱与宁静心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_927",
    "title": "秋怀·其二",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "秋月颜色冰，老客志气单。冷露滴梦破，峭风梳骨寒。席上印病文，肠中转愁盘。疑怀无所凭，虚听多无端。梧桐枯峥嵘，声响如哀弹。",
    "puzzleSentence": "冷露滴梦破，峭风梳骨寒",
    "scrambledWords": [
      "梳",
      "风",
      "寒",
      "峭",
      "梦",
      "骨",
      "，",
      "滴",
      "冷",
      "露",
      "破"
    ],
    "meaning": "写秋夜的凄清与老病之愁。",
    "emotion": "情感悲切，意境凄凉",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_928",
    "title": "织妇辞",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "夫是田中郎，妾是田中女。当年嫁得君，为君秉机杼。筋力日已疲，不息窗下机。如何织纨素，自著蓝缕衣。官家榜村路，更索栽桑树。",
    "puzzleSentence": "如何织纨素，自著蓝缕衣",
    "scrambledWords": [
      "衣",
      "蓝",
      "织",
      "纨",
      "何",
      "素",
      "著",
      "如",
      "缕",
      "自",
      "，"
    ],
    "meaning": "写织妇的辛劳与不公，揭露社会现实。",
    "emotion": "抒发对劳动人民的同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_929",
    "title": "古怨别",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "飒飒秋风生，愁人怨离别。含情两相向，欲语气先咽。心曲千万端，悲来却难说。别后唯所思，天涯共明月。",
    "puzzleSentence": "欲语气先咽",
    "scrambledWords": [
      "欲",
      "气",
      "咽",
      "语",
      "先"
    ],
    "meaning": "写离别时的悲切，情感细腻。",
    "emotion": "抒发离别之愁与相思之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_930",
    "title": "古别离",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "欲别牵郎衣，郎今到何处。不恨归来迟，莫向临邛去。",
    "puzzleSentence": "莫向临邛去",
    "scrambledWords": [
      "向",
      "莫",
      "邛",
      "临",
      "去"
    ],
    "meaning": "写女子送别丈夫，叮嘱其勿变心。",
    "emotion": "表现女子的深情与担忧",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_931",
    "title": "征妇怨·其四",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "良人昨日去，明月又不圆。别时各有泪，零落青楼前。君泪濡罗巾，妾泪滴路尘。罗巾今在手，日得随妾身。路尘如因风，得上君车轮。",
    "puzzleSentence": "别时各有泪，零落青楼前",
    "scrambledWords": [
      "楼",
      "别",
      "落",
      "零",
      "青",
      "前",
      "时",
      "各",
      "，",
      "泪",
      "有"
    ],
    "meaning": "写征妇的思念与泪水，情感真挚。",
    "emotion": "抒发离别之愁与对丈夫的牵挂",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_932",
    "title": "织妇怨",
    "author": "孟郊",
    "dynasty": "唐",
    "fullText": "桑叶生绿阴，蚕老不成丝。妾身未分明，何以拜姑嫜。君今往死地，沉痛迫中肠。",
    "puzzleSentence": "沉痛迫中肠",
    "scrambledWords": [
      "肠",
      "痛",
      "沉",
      "中",
      "迫"
    ],
    "meaning": "写织妇的哀怨与担忧，情感悲切。",
    "emotion": "表现女子的不幸与无奈",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_933",
    "title": "古别离",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "欲别牵郎衣，郎今到何处。不恨归来迟，莫向临邛去。",
    "puzzleSentence": "莫向临邛去",
    "scrambledWords": [
      "临",
      "向",
      "去",
      "莫",
      "邛"
    ],
    "meaning": "写女子送别，担心丈夫变心。",
    "emotion": "情感质朴，表现女子的深情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_934",
    "title": "咏田家",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "二月卖新丝，五月粜新谷。医得眼前疮，剜却心头肉。我愿君王心，化作光明烛。不照绮罗筵，只照逃亡屋。",
    "puzzleSentence": "医得眼前疮，剜却心头肉",
    "scrambledWords": [
      "剜",
      "肉",
      "却",
      "医",
      "前",
      "，",
      "眼",
      "心",
      "疮",
      "得",
      "头"
    ],
    "meaning": "写农民的悲惨生活，揭露剥削的残酷。",
    "emotion": "抒发对劳动人民的深切同情",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_935",
    "title": "公子家",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "种花满西园，花发青楼道。花下一禾生，去之为恶草。",
    "puzzleSentence": "去之为恶草",
    "scrambledWords": [
      "去",
      "草",
      "为",
      "恶",
      "之"
    ],
    "meaning": "对比公子与农民，讽刺权贵的无知。",
    "emotion": "揭露社会不公，同情农民",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_936",
    "title": "田家",
    "author": "聂夷中",
    "dynasty": "唐",
    "fullText": "父耕原上田，子劚山下荒。六月禾未秀，官家已修仓。",
    "puzzleSentence": "官家已修仓",
    "scrambledWords": [
      "官",
      "修",
      "已",
      "仓",
      "家"
    ],
    "meaning": "写农民的辛劳与官府的剥削。",
    "emotion": "抒发对劳动人民的同情与对官府的批判",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_937",
    "title": "悯农·其一",
    "author": "李绅",
    "dynasty": "唐",
    "fullText": "春种一粒粟，秋收万颗子。四海无闲田，农夫犹饿死。",
    "puzzleSentence": "农夫犹饿死",
    "scrambledWords": [
      "犹",
      "农",
      "死",
      "夫",
      "饿"
    ],
    "meaning": "写农民的辛劳与悲惨结局，揭露社会不公。",
    "emotion": "抒发对劳动人民的深切同情",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_938",
    "title": "悯农·其二",
    "author": "李绅",
    "dynasty": "唐",
    "fullText": "锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。",
    "puzzleSentence": "粒粒皆辛苦",
    "scrambledWords": [
      "粒",
      "皆",
      "辛",
      "粒",
      "苦"
    ],
    "meaning": "写农民耕种的艰辛，劝人珍惜粮食。",
    "emotion": "成为千古传诵的劝诫名篇",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_939",
    "title": "宿五松山下荀媪家",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "我宿五松下，寂寥无所欢。田家秋作苦，邻女夜舂寒。跪进雕胡饭，月光明素盘。令人惭漂母，三谢不能餐。",
    "puzzleSentence": "田家秋作苦，邻女夜舂寒",
    "scrambledWords": [
      "作",
      "邻",
      "舂",
      "，",
      "寒",
      "秋",
      "田",
      "女",
      "家",
      "夜",
      "苦"
    ],
    "meaning": "写寄宿农家，感受农民的辛劳与淳朴。",
    "emotion": "抒发对劳动人民的同情与感激",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_940",
    "title": "越女词·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "长干吴儿女，眉目艳新月。屐上足如霜，不著鸦头袜。",
    "puzzleSentence": "眉目艳新月",
    "scrambledWords": [
      "月",
      "新",
      "艳",
      "眉",
      "目"
    ],
    "meaning": "写江南女子的美丽，清新自然。",
    "emotion": "表现对江南女子的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_941",
    "title": "越女词·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "吴儿多白皙，好为荡舟剧。卖眼掷春心，折花调行客。",
    "puzzleSentence": "折花调行客",
    "scrambledWords": [
      "客",
      "折",
      "行",
      "调",
      "花"
    ],
    "meaning": "写江南女子的活泼与风情。",
    "emotion": "充满生活情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_942",
    "title": "越女词·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "东阳素足女，会稽素舸郎。相看月未堕，白地断肝肠。",
    "puzzleSentence": "白地断肝肠",
    "scrambledWords": [
      "断",
      "肠",
      "肝",
      "地",
      "白"
    ],
    "meaning": "写男女相恋的深情与相思。",
    "emotion": "情感真挚，意境清新",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_943",
    "title": "秋浦歌·其一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦长似秋，萧条使人愁。客愁不可度，行上东大楼。正西望长安，下见江水流。寄言向江水，汝意忆侬不。遥传一掬泪，为我达扬州。",
    "puzzleSentence": "正西望长安，下见江水流",
    "scrambledWords": [
      "江",
      "望",
      "，",
      "下",
      "西",
      "长",
      "正",
      "见",
      "流",
      "水",
      "安"
    ],
    "meaning": "写秋浦的萧条与思乡之情。",
    "emotion": "抒发对长安的思念与漂泊之愁",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_944",
    "title": "秋浦歌·其二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦猿夜愁，黄山堪白头。清溪非陇水，翻作断肠流。欲去不得去，薄游成久游。何年是归日，雨泪下孤舟。",
    "puzzleSentence": "翻作断肠流",
    "scrambledWords": [
      "作",
      "流",
      "肠",
      "翻",
      "断"
    ],
    "meaning": "写秋浦猿声与江水，勾起断肠之愁。",
    "emotion": "情感悲切，意境凄凉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_945",
    "title": "秋浦歌·其三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦锦驼鸟，人间天上稀。山鸡羞渌水，不敢照毛衣。",
    "puzzleSentence": "山鸡羞渌水",
    "scrambledWords": [
      "羞",
      "水",
      "渌",
      "鸡",
      "山"
    ],
    "meaning": "写秋浦驼鸟的美丽，比喻自己的才华。",
    "emotion": "表现自信与高洁的品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "bird"
    ]
  },
  {
    "id": "NEW_946",
    "title": "秋浦歌·其四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "两鬓入秋浦，一朝飒已衰。猿声催白发，长短尽成丝。",
    "puzzleSentence": "猿声催白发",
    "scrambledWords": [
      "发",
      "声",
      "催",
      "白",
      "猿"
    ],
    "meaning": "写秋浦的猿声催人衰老，抒发壮志未酬的悲愁。",
    "emotion": "情感深沉，意境苍凉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_947",
    "title": "秋浦歌·其五",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦多白猿，超腾若飞雪。牵引条上儿，饮弄水中月。",
    "puzzleSentence": "饮弄水中月",
    "scrambledWords": [
      "中",
      "饮",
      "月",
      "弄",
      "水"
    ],
    "meaning": "写白猿的活泼与可爱，意境清新。",
    "emotion": "表现对自然生灵的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_948",
    "title": "秋浦歌·其六",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "愁作秋浦客，强看秋浦花。山川如剡县，风日似长沙。",
    "puzzleSentence": "强看秋浦花",
    "scrambledWords": [
      "秋",
      "花",
      "看",
      "强",
      "浦"
    ],
    "meaning": "写秋浦的景色与愁情，情景交融。",
    "emotion": "抒发漂泊之愁与对家乡的思念",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_949",
    "title": "秋浦歌·其七",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "醉上山公马，寒歌宁戚牛。空吟白石烂，泪满黑貂裘。",
    "puzzleSentence": "泪满黑貂裘",
    "scrambledWords": [
      "貂",
      "泪",
      "黑",
      "裘",
      "满"
    ],
    "meaning": "写自己怀才不遇，壮志难酬的悲愤。",
    "emotion": "抒发政治失意的苦闷",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_950",
    "title": "秋浦歌·其八",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦千重岭，水车岭最奇。天倾欲堕石，水拂寄生枝。",
    "puzzleSentence": "水车岭最奇",
    "scrambledWords": [
      "奇",
      "车",
      "最",
      "水",
      "岭"
    ],
    "meaning": "写秋浦山水的奇险，意境壮阔。",
    "emotion": "表现对自然美景的热爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_951",
    "title": "秋浦歌·其九",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "江祖一片石，青天扫画屏。题诗留万古，绿字锦苔生。",
    "puzzleSentence": "青天扫画屏",
    "scrambledWords": [
      "扫",
      "画",
      "青",
      "天",
      "屏"
    ],
    "meaning": "写江祖石的美丽，题诗留念。",
    "emotion": "表现对自然美景的喜爱与浪漫情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_952",
    "title": "秋浦歌·其十",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "千千石楠树，万万女贞林。山山白鹭满，涧涧白猿吟。君莫向秋浦，猿声碎客心。",
    "puzzleSentence": "猿声碎客心",
    "scrambledWords": [
      "心",
      "碎",
      "客",
      "声",
      "猿"
    ],
    "meaning": "写秋浦的景色与猿声，勾起客愁。",
    "emotion": "情景交融，情感深沉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_953",
    "title": "秋浦歌·其十一",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "逻人横鸟道，江祖出鱼梁。水急客舟疾，山花拂面香。",
    "puzzleSentence": "山花拂面香",
    "scrambledWords": [
      "面",
      "花",
      "山",
      "拂",
      "香"
    ],
    "meaning": "写秋浦的水路与山花，意境清新。",
    "emotion": "表现对自然美景的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_954",
    "title": "秋浦歌·其十二",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "水如一匹练，此地即平天。耐可乘明月，看花上酒船。",
    "puzzleSentence": "耐可乘明月",
    "scrambledWords": [
      "乘",
      "耐",
      "明",
      "月",
      "可"
    ],
    "meaning": "写秋浦水的平静与月色，意境清幽。",
    "emotion": "表现闲适的心境与浪漫情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water",
      "flower"
    ]
  },
  {
    "id": "NEW_955",
    "title": "秋浦歌·其十三",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "渌水净素月，月明白鹭飞。郎听采菱女，一道夜歌归。",
    "puzzleSentence": "一道夜歌归",
    "scrambledWords": [
      "道",
      "歌",
      "夜",
      "一",
      "归"
    ],
    "meaning": "写秋浦的夜景与采菱女的歌声，清新自然。",
    "emotion": "表现江南水乡的生活情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_956",
    "title": "秋浦歌·其十四",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "炉火照天地，红星乱紫烟。赧郎明月夜，歌曲动寒川。",
    "puzzleSentence": "歌曲动寒川",
    "scrambledWords": [
      "动",
      "曲",
      "寒",
      "歌",
      "川"
    ],
    "meaning": "写秋浦冶炼工人的劳动场景，热烈豪迈。",
    "emotion": "赞美劳动人民的勤劳与豪情",
    "grade": "高中必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_957",
    "title": "秋浦歌·其十六",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦田舍翁，采鱼水中宿。妻子张白鹇，结罝映深竹。",
    "puzzleSentence": "结罝映深竹",
    "scrambledWords": [
      "深",
      "映",
      "结",
      "竹",
      "罝"
    ],
    "meaning": "写秋浦农民的生活，质朴自然。",
    "emotion": "表现对田园生活的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_958",
    "title": "秋浦歌·其十七",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "白发三千丈，缘愁似个长。不知明镜里，何处得秋霜。",
    "puzzleSentence": "白发三千丈",
    "scrambledWords": [
      "丈",
      "发",
      "三",
      "千",
      "白"
    ],
    "meaning": "以夸张手法写愁绪，情感浓烈。",
    "emotion": "抒发壮志难酬的悲愤与深重的愁思",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_959",
    "title": "秋浦歌·其十八",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "祧布倚空壁，织丝成网罗。无人织锦罽，谁为铸金错。",
    "puzzleSentence": "无人织锦罺",
    "scrambledWords": [
      "罺",
      "锦",
      "无",
      "织",
      "人"
    ],
    "meaning": "写秋浦织妇劳作，暗含怀才不遇的感慨。",
    "emotion": "抒发对底层劳动者的同情与自身失意的愁绪",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_960",
    "title": "秋浦歌·其十九",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "侧侧寒苦竹，哀吟山中空。清猿啸明月，独宿此山中。",
    "puzzleSentence": "清猿啸明月",
    "scrambledWords": [
      "猿",
      "明",
      "啸",
      "月",
      "清"
    ],
    "meaning": "写秋浦山中空寂，猿啸凄清，烘托孤独心境。",
    "emotion": "表现诗人漂泊孤寂、怀才不遇的悲凉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain"
    ]
  },
  {
    "id": "NEW_961",
    "title": "秋浦歌·二十",
    "author": "李白",
    "dynasty": "唐",
    "fullText": "秋浦猿夜愁，黄山堪白头。清溪非陇水，翻作断肠流。",
    "puzzleSentence": "翻作断肠流",
    "scrambledWords": [
      "翻",
      "作",
      "肠",
      "流",
      "断"
    ],
    "meaning": "以猿愁、山白、水断肠写尽羁旅之苦与思乡之情。",
    "emotion": "情感凄切，意境苍凉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "autumn"
    ]
  },
  {
    "id": "NEW_962",
    "title": "长门怨·其一",
    "author": "刘皂",
    "dynasty": "唐",
    "fullText": "雨滴长门秋夜长，愁心和雨到昭阳。泪痕不学君恩断，拭却千行更万行。",
    "puzzleSentence": "拭却千行更万行",
    "scrambledWords": [
      "拭",
      "更",
      "行",
      "万",
      "千",
      "却",
      "行"
    ],
    "meaning": "写长门宫女雨夜愁思，泪痕不断，哀怨深切。",
    "emotion": "抒发深宫失宠的悲愁与痴情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "rain",
      "autumn"
    ]
  },
  {
    "id": "NEW_963",
    "title": "长门怨·其二",
    "author": "刘皂",
    "dynasty": "唐",
    "fullText": "宫殿沉沉月欲分，昭阳更漏不堪闻。珊瑚枕上千行泪，半是思君半恨君。",
    "puzzleSentence": "半是思君半恨君",
    "scrambledWords": [
      "半",
      "君",
      "是",
      "恨",
      "半",
      "君",
      "思"
    ],
    "meaning": "写宫女深夜难眠，爱恨交织，心理刻画细腻。",
    "emotion": "表现深宫女子复杂矛盾的情感",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_964",
    "title": "城东早春",
    "author": "杨巨源",
    "dynasty": "唐",
    "fullText": "诗家清景在新春，绿柳才黄半未匀。若待上林花似锦，出门俱是看花人。",
    "puzzleSentence": "绿柳才黄半未匀",
    "scrambledWords": [
      "半",
      "匀",
      "黄",
      "才",
      "柳",
      "绿",
      "未"
    ],
    "meaning": "写早春清新之景，主张赏景宜早，独具慧眼。",
    "emotion": "表现对早春的喜爱与独到的审美情趣",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_965",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草树知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "天",
      "雪",
      "解",
      "漫",
      "惟",
      "飞",
      "作"
    ],
    "meaning": "写晚春草木争艳，杨花榆荚也不甘寂寞，充满生机。",
    "emotion": "抒发珍惜时光、积极进取的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_966",
    "title": "春雪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新年都未有芳华，二月初惊见草芽。白雪却嫌春色晚，故穿庭树作飞花。",
    "puzzleSentence": "故穿庭树作飞花",
    "scrambledWords": [
      "飞",
      "花",
      "树",
      "作",
      "庭",
      "故",
      "穿"
    ],
    "meaning": "写春雪飞花，拟人手法，生动有趣。",
    "emotion": "表现对春天的期盼与热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_967",
    "title": "左迁至蓝关示侄孙湘",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "一封朝奏九重天，夕贬潮阳路八千。欲为圣明除弊事，肯将衰朽惜残年。云横秦岭家何在？雪拥蓝关马不前。知汝远来应有意，好收吾骨瘴江边。",
    "puzzleSentence": "云横秦岭家何在",
    "scrambledWords": [
      "云",
      "秦",
      "何",
      "横",
      "岭",
      "家",
      "在"
    ],
    "meaning": "写被贬途中的悲愤与忠君报国之志，情景苍凉。",
    "emotion": "抒发忠而获罪的愤懑与视死如归的气节",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_968",
    "title": "山石",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "山石荦确行径微，黄昏到寺蝙蝠飞。升堂坐阶新雨足，芭蕉叶大栀子肥。僧言古壁佛画好，以火来照所见稀。铺床拂席置羹饭，疏粝亦足饱我饥。夜深静卧百虫绝，清月出岭光入扉。天明独去无道路，出入高下穷烟霏。山红涧碧纷烂漫，时见松枥皆十围。当流赤足踏涧石，水声激激风吹衣。人生如此自可乐，岂必局束为人鞿。嗟哉吾党二三子，安得至老不更归。",
    "puzzleSentence": "人生如此自可乐",
    "scrambledWords": [
      "可",
      "乐",
      "人",
      "此",
      "生",
      "自",
      "如"
    ],
    "meaning": "写游山所见美景与闲适心情，抒发厌弃官场束缚、向往自由的情怀。",
    "emotion": "表现对自然山水的热爱与追求自由的人生态度",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_969",
    "title": "调张籍",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "李杜文章在，光焰万丈长。不知群儿愚，那用故谤伤。蚍蜉撼大树，可笑不自量。伊我生其后，举颈遥相望。夜梦多见之，昼思反微茫。徒观斧凿痕，不瞩治水航。想当施手时，巨刃磨天扬。垠崖划崩豁，乾坤摆雷硠。惟此两夫子，家居率荒凉。帝欲长吟哦，故遣起且僵。翦翎送笼中，使看百鸟翔。平生千万篇，金薤垂琳琅。仙官敕六丁，雷电下取将。流落人间者，太山一毫芒。我愿生两翅，捕逐出八荒。精诚忽交通，百怪入我肠。刺手拔鲸牙，举瓢酌天浆。腾身跨汗漫，不著织女襄。顾语地上友，经营无太忙。乞君飞霞佩，与我高颉颃。",
    "puzzleSentence": "李杜文章在，光焰万丈长",
    "scrambledWords": [
      "杜",
      "光",
      "在",
      "李",
      "万",
      "文",
      "章",
      "焰",
      "，",
      "长",
      "丈"
    ],
    "meaning": "高度评价李白、杜甫的诗歌成就，驳斥浅薄之辈的诽谤。",
    "emotion": "抒发对李杜的敬仰之情与对文学的执着追求",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water",
      "bird"
    ]
  },
  {
    "id": "NEW_970",
    "title": "听颖师弹琴",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "昵昵儿女语，恩怨相尔汝。划然变轩昂，勇士赴敌场。浮云柳絮无根蒂，天地阔远随飞扬。喧啾百鸟群，忽见孤凤凰。跻攀分寸不可上，失势一落千丈强。嗟余有两耳，未省听丝篁。自闻颖师弹，起坐在一旁。推手遽止之，湿衣泪滂滂。颖乎尔诚能，无以冰炭置我肠。",
    "puzzleSentence": "推手遽止之，湿衣泪滂滂",
    "scrambledWords": [
      "止",
      "之",
      "推",
      "，",
      "湿",
      "滂",
      "泪",
      "衣",
      "滂",
      "手",
      "遽"
    ],
    "meaning": "生动描绘琴声的变化万千，感人至深。",
    "emotion": "表现音乐的强大感染力与诗人的丰富情感",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "bird"
    ]
  },
  {
    "id": "NEW_971",
    "title": "早春呈水部张十八员外·其一",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "天街小雨润如酥，草色遥看近却无。最是一年春好处，绝胜烟柳满皇都。",
    "puzzleSentence": "草色遥看近却无",
    "scrambledWords": [
      "色",
      "却",
      "无",
      "遥",
      "近",
      "草",
      "看"
    ],
    "meaning": "写早春小雨与草色，清新淡雅，意境绝佳。",
    "emotion": "表现对早春美景的极致赞美",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_972",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "谁收春色将归去，慢绿妖红半不存。榆荚只能随柳絮，等闲撩乱走空园。",
    "puzzleSentence": "等闲撩乱走空园",
    "scrambledWords": [
      "园",
      "闲",
      "撩",
      "乱",
      "走",
      "空",
      "等"
    ],
    "meaning": "写晚春花落，榆荚柳絮纷飞，春光将逝。",
    "emotion": "抒发对春光的留恋与淡淡的愁绪",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_973",
    "title": "游太平公主山庄",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "公主当年欲占春，故将台榭压城闉。欲知前面花多少，直到南山不属人。",
    "puzzleSentence": "直到南山不属人",
    "scrambledWords": [
      "南",
      "属",
      "到",
      "山",
      "直",
      "人",
      "不"
    ],
    "meaning": "写太平公主山庄的奢华与占地之广，暗含讽刺。",
    "emotion": "抒发对权贵骄奢的批判与历史兴亡的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_974",
    "title": "盆池·其一",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "老翁真个似童儿，汲水埋盆作小池。一夜青蛙鸣到晓，恰如方口钓鱼时。",
    "puzzleSentence": "一夜青蛙鸣到晓",
    "scrambledWords": [
      "一",
      "鸣",
      "夜",
      "青",
      "到",
      "蛙",
      "晓"
    ],
    "meaning": "写老翁埋盆作池，青蛙夜鸣，充满童趣。",
    "emotion": "表现闲适的心境与对生活的热爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_975",
    "title": "盆池·其二",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "莫道盆池作不成，藕梢初种已齐生。从今有雨君须记，来听萧萧打叶声。",
    "puzzleSentence": "来听萧萧打叶声",
    "scrambledWords": [
      "叶",
      "来",
      "萧",
      "萧",
      "听",
      "打",
      "声"
    ],
    "meaning": "写盆池种藕，期待雨打荷叶之声，意境清幽。",
    "emotion": "表现对自然细微之美的欣赏",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "rain"
    ]
  },
  {
    "id": "NEW_976",
    "title": "晚春",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "草木知春不久归，百般红紫斗芳菲。杨花榆荚无才思，惟解漫天作雪飞。",
    "puzzleSentence": "惟解漫天作雪飞",
    "scrambledWords": [
      "惟",
      "作",
      "解",
      "雪",
      "天",
      "飞",
      "漫"
    ],
    "meaning": "写晚春草木争艳，杨花榆荚也不甘寂寞，充满生机。",
    "emotion": "抒发珍惜时光、积极进取的情怀",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower",
      "spring"
    ]
  },
  {
    "id": "NEW_977",
    "title": "湘中",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "猿愁鱼踊水翻波，自古流传是汨罗。苹藻满盘无处奠，空闻渔父扣舷歌。",
    "puzzleSentence": "空闻渔父扣舷歌",
    "scrambledWords": [
      "闻",
      "舷",
      "空",
      "扣",
      "父",
      "渔",
      "歌"
    ],
    "meaning": "过汨罗江，凭吊屈原，抒发怀才不遇的悲愤。",
    "emotion": "表现对屈原的敬仰与自身失意的感慨",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_978",
    "title": "题张十一旅舍三咏·榴花",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "五月榴花照眼明，枝间时见子初成。可怜此地无车马，颠倒青苔落绛英。",
    "puzzleSentence": "五月榴花照眼明",
    "scrambledWords": [
      "明",
      "五",
      "榴",
      "照",
      "花",
      "月",
      "眼"
    ],
    "meaning": "写榴花盛开，却无人欣赏，落满青苔。",
    "emotion": "抒发怀才不遇的感慨与对美好事物的怜惜",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "flower"
    ]
  },
  {
    "id": "NEW_979",
    "title": "送桂州严大夫同用南字",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "苍苍森八桂，兹地在湘南。江作青罗带，山如碧玉篸。户多输翠羽，家自种黄甘。远胜登仙去，飞鸾不假骖。",
    "puzzleSentence": "江作青罗带，山如碧玉篸",
    "scrambledWords": [
      "带",
      "如",
      "作",
      "山",
      "玉",
      "江",
      "，",
      "篸",
      "碧",
      "罗",
      "青"
    ],
    "meaning": "描绘桂林山水的秀美，比喻精妙，千古传诵。",
    "emotion": "表现对桂林山水的热爱与赞美",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_980",
    "title": "次潼关先寄张十二阁老使君",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "荆山已去华山来，日出潼关四扇开。刺史莫辞迎候远，相公亲破蔡州回。",
    "puzzleSentence": "相公亲破蔡州回",
    "scrambledWords": [
      "州",
      "回",
      "破",
      "亲",
      "蔡",
      "公",
      "相"
    ],
    "meaning": "写平叛凯旋，途经潼关，气势豪迈。",
    "emotion": "抒发胜利的喜悦与对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain"
    ]
  },
  {
    "id": "NEW_981",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·竹径",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "无尘从不扫，有鸟莫令弹。若要添风月，应除数百竿。",
    "puzzleSentence": "若要添风月，应除数百竿",
    "scrambledWords": [
      "除",
      "月",
      "添",
      "要",
      "应",
      "竿",
      "若",
      "风",
      "，",
      "百",
      "数"
    ],
    "meaning": "写竹径的清幽，主张适度修剪，增添风月之美。",
    "emotion": "表现对自然美景的独到见解与闲适情趣",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "bird",
      "wind"
    ]
  },
  {
    "id": "NEW_982",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·荷池",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "风雨秋池上，高荷盖水繁。未谙鸣摵摵，那似卷翻翻。",
    "puzzleSentence": "那似卷翻翻",
    "scrambledWords": [
      "翻",
      "那",
      "翻",
      "似",
      "卷"
    ],
    "meaning": "写秋池荷叶在风雨中的姿态，生动传神。",
    "emotion": "表现对自然景物的细致观察与喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_983",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·柳溪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "柳树谁人种，行行夹岸高。莫将条系缆，著处有蝉号。",
    "puzzleSentence": "著处有蝉号",
    "scrambledWords": [
      "有",
      "蝉",
      "处",
      "著",
      "号"
    ],
    "meaning": "写柳溪的柳树与蝉鸣，充满生机。",
    "emotion": "表现对自然美景的喜爱与闲适心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_984",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·西山",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "新月迎宵挂，晴云到晚留。为遮西望眼，终是懒回头。",
    "puzzleSentence": "终是懒回头",
    "scrambledWords": [
      "是",
      "终",
      "回",
      "懒",
      "头"
    ],
    "meaning": "写西山的新月与晴云，暗含思乡之情。",
    "emotion": "表现对家乡的思念与淡淡的愁绪",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_985",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·竹洞",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "竹洞何年有，公初斫竹开。洞门无锁钥，俗客不曾来。",
    "puzzleSentence": "俗客不曾来",
    "scrambledWords": [
      "客",
      "俗",
      "曾",
      "来",
      "不"
    ],
    "meaning": "写竹洞的清幽，远离尘俗。",
    "emotion": "表现对隐逸生活的向往与高洁的品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_986",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·月台",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "南馆城阴阔，东湖水气多。直须台上看，始奈月明何。",
    "puzzleSentence": "始奈月明何",
    "scrambledWords": [
      "奈",
      "月",
      "何",
      "始",
      "明"
    ],
    "meaning": "写月台赏月，意境清幽。",
    "emotion": "表现对月色的喜爱与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "water"
    ]
  },
  {
    "id": "NEW_987",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·溪路",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "溪路千里曲，哀猿何处鸣。孤臣泪已尽，虚作断肠声。",
    "puzzleSentence": "孤臣泪已尽",
    "scrambledWords": [
      "泪",
      "孤",
      "臣",
      "已",
      "尽"
    ],
    "meaning": "写溪路的曲折与猿鸣，烘托孤臣的悲愁。",
    "emotion": "抒发被贬的愤懑与思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_988",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·方桥",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "非阁复非船，可居兼可过。君欲问方桥，方桥如此作。",
    "puzzleSentence": "方桥如此作",
    "scrambledWords": [
      "如",
      "此",
      "方",
      "作",
      "桥"
    ],
    "meaning": "写方桥的形态与功用，语言质朴。",
    "emotion": "表现对生活细微事物的观察与情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_989",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·镜潭",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "非铸复非熔，泓澄忽此逢。鱼虾不用避，只是照蛟龙。",
    "puzzleSentence": "只是照蛟龙",
    "scrambledWords": [
      "蛟",
      "龙",
      "照",
      "是",
      "只"
    ],
    "meaning": "写镜潭的清澈，以蛟龙自比，暗含壮志。",
    "emotion": "表现自信与怀才不遇的感慨",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_990",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·孤屿",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "朝游孤屿南，暮戏孤屿北。所以孤屿鸟，与公尽相识。",
    "puzzleSentence": "与公尽相识",
    "scrambledWords": [
      "相",
      "与",
      "尽",
      "公",
      "识"
    ],
    "meaning": "写孤屿的闲适，人与鸟相亲，意境清幽。",
    "emotion": "表现对自然的热爱与隐逸的情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "bird"
    ]
  },
  {
    "id": "NEW_991",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·柳巷",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "柳巷还飞絮，春馀几许时。吏人休报事，公作送春诗。",
    "puzzleSentence": "公作送春诗",
    "scrambledWords": [
      "作",
      "公",
      "春",
      "诗",
      "送"
    ],
    "meaning": "写柳巷飞絮，暮春时节，闲适送春。",
    "emotion": "表现对春光的留恋与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_992",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·花岛",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "蜂蝶去纷纷，香风隔岸闻。欲知花岛处，水上觅红云。",
    "puzzleSentence": "水上觅红云",
    "scrambledWords": [
      "觅",
      "云",
      "上",
      "水",
      "红"
    ],
    "meaning": "写花岛的花香与蜂蝶，意境优美。",
    "emotion": "表现对自然美景的热爱与浪漫情怀",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_993",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·竹溪",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "吾将问流水，何事竹溪清。应有仙人住，能令俗客惊。",
    "puzzleSentence": "应有仙人住",
    "scrambledWords": [
      "仙",
      "有",
      "人",
      "住",
      "应"
    ],
    "meaning": "写竹溪的清澈，想象有仙人居住，意境清幽。",
    "emotion": "表现对隐逸生活的向往与高洁的品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_994",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·稻畦",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "罫布畦堪数，枝分水莫寻。鱼肥知已秀，鹤没觉初深。",
    "puzzleSentence": "鹤没觉初深",
    "scrambledWords": [
      "鹤",
      "没",
      "深",
      "觉",
      "初"
    ],
    "meaning": "写稻畦的景致，充满田园气息。",
    "emotion": "表现对田园生活的热爱与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_995",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·西亭",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "此亭最潇洒，高步出尘埃。日午无人到，清风独自来。",
    "puzzleSentence": "清风独自来",
    "scrambledWords": [
      "自",
      "风",
      "清",
      "独",
      "来"
    ],
    "meaning": "写西亭的潇洒与清幽，远离尘嚣。",
    "emotion": "表现对隐逸生活的向往与高洁的品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_996",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·北楼",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "郡楼乘晓上，尽日不能回。晚色将秋至，长风送月来。",
    "puzzleSentence": "长风送月来",
    "scrambledWords": [
      "来",
      "风",
      "长",
      "送",
      "月"
    ],
    "meaning": "写登北楼所见的晚景，意境开阔。",
    "emotion": "表现对自然美景的热爱与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun",
      "wind"
    ]
  },
  {
    "id": "NEW_997",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·北湖",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "闻说游湖棹，寻常到此回。应留醒心处，准拟醉时来。",
    "puzzleSentence": "准拟醉时来",
    "scrambledWords": [
      "拟",
      "时",
      "醉",
      "准",
      "来"
    ],
    "meaning": "写北湖的景致，留作醒心、醉时游玩之地。",
    "emotion": "表现对自然美景的喜爱与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_998",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·南亭",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "不令湖月照，只恐损烟萝。更有南亭好，秋来兴更多。",
    "puzzleSentence": "秋来兴更多",
    "scrambledWords": [
      "更",
      "兴",
      "多",
      "来",
      "秋"
    ],
    "meaning": "写南亭的清幽，期待秋来更有兴致。",
    "emotion": "表现对自然美景的热爱与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_999",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·东楼",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "高楼聊引望，杳杳一川平。野水无人渡，孤舟尽日横。",
    "puzzleSentence": "孤舟尽日横",
    "scrambledWords": [
      "舟",
      "孤",
      "日",
      "横",
      "尽"
    ],
    "meaning": "写登东楼所见的平野与孤舟，意境清幽。",
    "emotion": "表现对自然美景的喜爱与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water"
    ]
  },
  {
    "id": "NEW_1000",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·西斋",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "幽径无人到，闲门尽日关。唯应待明月，独与君相看。",
    "puzzleSentence": "独与君相看",
    "scrambledWords": [
      "君",
      "与",
      "独",
      "相",
      "看"
    ],
    "meaning": "写西斋的清幽，待月与君共赏。",
    "emotion": "表现对隐逸生活的向往与高洁的品格",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "sun"
    ]
  },
  {
    "id": "NEW_1001",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·南斋",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "独自上南斋，清风拂面来。无人共携手，明月自徘徊。",
    "puzzleSentence": "明月自徘徊",
    "scrambledWords": [
      "明",
      "自",
      "月",
      "徘",
      "徊"
    ],
    "meaning": "写南斋的清风与明月，孤独闲适。",
    "emotion": "表现对隐逸生活的向往与淡淡的愁绪",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "wind"
    ]
  },
  {
    "id": "NEW_1002",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·北斋",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "北斋新雨后，山色晚来佳。更有幽人住，时闻弄玉钗。",
    "puzzleSentence": "时闻弄玉钗",
    "scrambledWords": [
      "钗",
      "时",
      "弄",
      "玉",
      "闻"
    ],
    "meaning": "写北斋雨后山色，幽人弄钗，意境清幽。",
    "emotion": "表现对隐逸生活的向往与闲适的心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "rain"
    ]
  },
  {
    "id": "NEW_1003",
    "title": "奉和虢州刘给事使君三堂新题二十一咏·东斋",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "东斋有佳致，尽日对青山。鸟下窥书卷，风来拂枕间。",
    "puzzleSentence": "鸟下窥书卷",
    "scrambledWords": [
      "下",
      "书",
      "窥",
      "卷",
      "鸟"
    ],
    "meaning": "写东斋的闲适，鸟、风相伴，对山读书。",
    "emotion": "表现对隐逸生活的向往与高雅的情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_1006",
    "title": "进学解",
    "author": "韩愈",
    "dynasty": "唐",
    "fullText": "国子先生晨入太学，招诸生立馆下，诲之曰：“业精于勤，荒于嬉；行成于思，毁于随。方今圣贤相逢，治具毕张。拔去凶邪，登崇畯良。占小善者率以录，名一艺者无不庸。爬罗剔抉，刮垢磨光。盖有幸而获选，孰云多而不扬？诸生业患不能精，无患有司之不明；行患不能成，无患有司之不公。”言未既，有笑于列者曰：“先生欺余哉！弟子事先生，于兹有年矣。先生口不绝吟于六艺之文，手不停披于百家之编。记事者必提其要，纂言者必钩其玄。贪多务得，细大不捐。焚膏油以继晷，恒兀兀以穷年。先生之业，可谓勤矣。觝排异端，攘斥佛老。补苴罅漏，张皇幽眇。寻坠绪之茫茫，独旁搜而远绍。障百川而东之，回狂澜于既倒。先生之于儒，可谓有劳矣。沉浸醲郁，含英咀华，作为文章，其书满家。上规姚姒，浑浑无涯；周诰、殷《盘》，佶屈聱牙；《春秋》谨严，《左氏》浮夸；《易》奇而法，《诗》正而葩；下逮《庄》《骚》，太史所录；子云，相如，同工异曲。先生之于文，可谓闳其中而肆其外矣。少始知学，勇于敢为；长通于方，左右具宜。先生之于为人，可谓成矣。然而公不见信于人，私不见助于友。跋前踬后，动辄得咎。暂为御史，遂窜南夷。三年博士，冗不见治。命与仇谋，取败几时。冬暖而儿号寒，年丰而妻啼饥。头童齿豁，竟死何裨。不知虑此，而反教人为？”先生曰：“吁，子来前！夫大木为杗，细木为桷，欂栌、侏儒，椳、闑、扂、楔，各得其宜，施以成室者，匠氏之工也。玉札、丹砂，赤箭、青芝，牛溲、马勃，败鼓之皮，俱收并蓄，待用无遗者，医师之良也。登明选公，杂进巧拙，纡馀为妍，卓荦为杰，校短量长，惟器是适者，宰相之方也。昔者孟轲好辩，孔道以明，辙环天下，卒老于行。荀卿守正，大论是弘，逃谗于楚，废死兰陵。是二儒者，吐辞为经，举足为法，绝类离伦，优入圣域，其遇于世何如也？今先生学虽勤而不繇其统，言虽多而不要其中，文虽奇而不济于用，行虽修而不显于众。犹且月费俸钱，岁靡廪粟；子不知耕，妇不知织；乘马从徒，安坐而食。踵常途之役役，窥陈编以盗窃。然而圣主不加诛，宰臣不见斥，兹非其幸欤？动而得谤，名亦随之。投闲置散，乃分之宜。若夫商财贿之有亡，计班资之崇庳，忘己量之所称，指前人之瑕疵，是所谓诘匠氏之不以杙为楹，而訾医师以昌阳引年，欲进其豨苓也。”",
    "puzzleSentence": "业精于勤，荒于嬉",
    "scrambledWords": [
      "荒",
      "精",
      "嬉",
      "于",
      "于",
      "业",
      "勤",
      "，"
    ],
    "meaning": "通过先生与弟子的对话，抒发怀才不遇的愤懑，同时勉励后学勤奋进学。",
    "emotion": "表现勤奋治学、坚守正道的人生态度与豁达的胸襟",
    "grade": null,
    "reward": {
      "wood": 35,
      "poetryPoint": 130
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "spring",
      "autumn"
    ]
  },
  {
    "id": "NEW_1014",
    "title": "江雪",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。",
    "puzzleSentence": "独钓寒江雪",
    "scrambledWords": [
      "江",
      "寒",
      "钓",
      "独",
      "雪"
    ],
    "meaning": "写寒江独钓，意境孤高。",
    "emotion": "表现诗人清高孤傲、不屈的品格",
    "grade": "小学必背",
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "bird"
    ]
  },
  {
    "id": "NEW_1015",
    "title": "渔翁",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "渔翁夜傍西岩宿，晓汲清湘燃楚竹。烟销日出不见人，欸乃一声山水绿。",
    "puzzleSentence": "欸乃一声山水绿",
    "scrambledWords": [
      "水",
      "一",
      "声",
      "山",
      "欸",
      "乃",
      "绿"
    ],
    "meaning": "写渔翁生活，意境清旷。",
    "emotion": "表现对自由闲适生活的向往",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_1016",
    "title": "别舍弟宗一",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "零落残魂倍黯然，双垂别泪越江边。一身去国六千里，万死投荒十二年。",
    "puzzleSentence": "万死投荒十二年",
    "scrambledWords": [
      "死",
      "万",
      "年",
      "二",
      "投",
      "十",
      "荒"
    ],
    "meaning": "写与弟离别，抒发贬谪之痛。",
    "emotion": "情感沉郁，身世之感强烈",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1017",
    "title": "重别梦得",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "二十年来万事同，今朝岐路忽西东。皇恩若许归田去，晚岁当为邻舍翁。",
    "puzzleSentence": "晚岁当为邻舍翁",
    "scrambledWords": [
      "翁",
      "当",
      "晚",
      "舍",
      "邻",
      "岁",
      "为"
    ],
    "meaning": "与刘禹锡分别，相约晚年归隐。",
    "emotion": "表现深厚友情与对归隐的向往",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1018",
    "title": "与浩初上人同看山寄京华亲故",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "海畔尖山似剑铓，秋来处处割愁肠。若为化得身千亿，散上峰头望故乡。",
    "puzzleSentence": "散上峰头望故乡",
    "scrambledWords": [
      "上",
      "乡",
      "散",
      "故",
      "望",
      "头",
      "峰"
    ],
    "meaning": "写望山思乡，想象奇特。",
    "emotion": "抒发强烈的思乡之情与贬谪之愁",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "autumn"
    ]
  },
  {
    "id": "NEW_1019",
    "title": "柳州二月榕叶落尽偶题",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "宦情羁思共凄凄，春半如秋意转迷。山城过雨百花尽，榕叶满庭莺乱啼。",
    "puzzleSentence": "榕叶满庭莺乱啼",
    "scrambledWords": [
      "榕",
      "啼",
      "莺",
      "叶",
      "乱",
      "满",
      "庭"
    ],
    "meaning": "写春景如秋，抒发凄苦之情。",
    "emotion": "情景交融，表现贬谪的孤寂",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "flower",
      "rain"
    ]
  },
  {
    "id": "NEW_1020",
    "title": "酬曹侍御过象县见寄",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "破额山前碧玉流，骚人遥驻木兰舟。春风无限潇湘意，欲采苹花不自由。",
    "puzzleSentence": "欲采苹花不自由",
    "scrambledWords": [
      "由",
      "不",
      "花",
      "自",
      "采",
      "苹",
      "欲"
    ],
    "meaning": "写友人寄诗，欲采苹相赠却不得自由。",
    "emotion": "抒发贬谪的束缚与对友情的珍视",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "flower",
      "wind"
    ]
  },
  {
    "id": "NEW_1021",
    "title": "再上湘江",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "好在湘江水，今朝又上来。不知从此去，更遣几年回。",
    "puzzleSentence": "更遣几年回",
    "scrambledWords": [
      "回",
      "更",
      "年",
      "几",
      "遣"
    ],
    "meaning": "再渡湘江，抒发前途未卜的愁绪。",
    "emotion": "表现贬谪的迷茫与无奈",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_1022",
    "title": "汨罗遇风",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "南来不作楚臣悲，重入修门自有期。为报春风汨罗道，莫将波浪枉明时。",
    "puzzleSentence": "莫将波浪枉明时",
    "scrambledWords": [
      "波",
      "明",
      "浪",
      "枉",
      "莫",
      "将",
      "时"
    ],
    "meaning": "过汨罗江，自勉不效屈原之悲，期待归期。",
    "emotion": "表现身处逆境仍怀希望",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "spring"
    ]
  },
  {
    "id": "NEW_1023",
    "title": "放鱼",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "金钱赎得免刀痕，闻道禽鱼亦感恩。好去长江千万里，不须辛苦上龙门。",
    "puzzleSentence": "不须辛苦上龙门",
    "scrambledWords": [
      "龙",
      "须",
      "上",
      "辛",
      "门",
      "不",
      "苦"
    ],
    "meaning": "放鱼归江，劝其安享自由，不必求功名。",
    "emotion": "借鱼自喻，抒发淡泊之志",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1024",
    "title": "秋晓行南谷经荒村",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "杪秋霜露重，晨起行幽谷。黄叶覆溪桥，荒村唯古木。",
    "puzzleSentence": "黄叶覆溪桥",
    "scrambledWords": [
      "桥",
      "覆",
      "叶",
      "黄",
      "溪"
    ],
    "meaning": "写秋晓行荒村，意境凄清。",
    "emotion": "表现贬谪生活的孤寂与凄凉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "autumn"
    ]
  },
  {
    "id": "NEW_1025",
    "title": "雨后晓行独至愚溪北池",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "宿云散洲渚，晓日明村坞。高树临清池，风惊夜来雨。",
    "puzzleSentence": "风惊夜来雨",
    "scrambledWords": [
      "惊",
      "风",
      "来",
      "雨",
      "夜"
    ],
    "meaning": "写雨后晓行，景色清新。",
    "emotion": "表现对自然细微之美的欣赏",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_1026",
    "title": "中夜起望西园值月上",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "觉闻繁露坠，开户临西园。寒月上东岭，泠泠疏竹根。",
    "puzzleSentence": "泠泠疏竹根",
    "scrambledWords": [
      "竹",
      "疏",
      "泠",
      "根",
      "泠"
    ],
    "meaning": "写中夜望月，环境清幽。",
    "emotion": "表现贬谪中的孤寂与宁静",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon"
    ]
  },
  {
    "id": "NEW_1027",
    "title": "零陵早春",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "问春从此去，几日到秦原。凭寄还乡梦，殷勤入故园。",
    "puzzleSentence": "殷勤入故园",
    "scrambledWords": [
      "入",
      "殷",
      "故",
      "勤",
      "园"
    ],
    "meaning": "早春思乡，托梦还乡。",
    "emotion": "抒发深切的思乡之情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "spring"
    ]
  },
  {
    "id": "NEW_1028",
    "title": "夏夜苦热登西楼",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "苦热中夜起，登楼独褰衣。山泽凝暑气，星汉湛光辉。",
    "puzzleSentence": "星汉湛光辉",
    "scrambledWords": [
      "星",
      "光",
      "湛",
      "辉",
      "汉"
    ],
    "meaning": "夏夜苦热登楼，写景抒怀。",
    "emotion": "表现贬谪生活的烦闷与孤寂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1029",
    "title": "种柳戏题",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "柳州柳刺史，种柳柳江边。谈笑为故事，推移成昔年。",
    "puzzleSentence": "柳州柳刺史，种柳柳江边",
    "scrambledWords": [
      "种",
      "柳",
      "，",
      "江",
      "刺",
      "柳",
      "州",
      "边",
      "史",
      "柳",
      "柳"
    ],
    "meaning": "戏题种柳，语言诙谐。",
    "emotion": "表现身处逆境的豁达与闲适",
    "grade": null,
    "reward": {
      "wood": 50,
      "poetryPoint": 160
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1030",
    "title": "雨晴至江渡",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "江雨初晴思远步，日西独向愚溪渡。渡头水落村径成，撩乱浮槎在高树。",
    "puzzleSentence": "撩乱浮槎在高树",
    "scrambledWords": [
      "撩",
      "浮",
      "树",
      "槎",
      "高",
      "在",
      "乱"
    ],
    "meaning": "写雨后天晴江渡之景。",
    "emotion": "表现对自然景色的细致观察",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "water",
      "rain"
    ]
  },
  {
    "id": "NEW_1031",
    "title": "南涧中题",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "秋气集南涧，独游亭午时。回风一萧瑟，林影久参差。",
    "puzzleSentence": "林影久参差",
    "scrambledWords": [
      "差",
      "影",
      "林",
      "参",
      "久"
    ],
    "meaning": "写秋涧独游，意境萧瑟。",
    "emotion": "抒发贬谪的愁绪与孤寂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind",
      "autumn"
    ]
  },
  {
    "id": "NEW_1032",
    "title": "入黄溪闻猿",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "溪路千里曲，哀猿何处鸣。孤臣泪已尽，虚作断肠声。",
    "puzzleSentence": "孤臣泪已尽",
    "scrambledWords": [
      "泪",
      "尽",
      "臣",
      "孤",
      "已"
    ],
    "meaning": "闻猿啼，抒孤臣之悲。",
    "emotion": "情感凄切，表现贬谪的绝望",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1033",
    "title": "同刘二十八哭吕衡州兼寄江陵李元二侍御",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "衡岳新摧天柱峰，士林憔悴泣相逢。只令文字传青简，不使功名上景钟。",
    "puzzleSentence": "不使功名上景钟",
    "scrambledWords": [
      "景",
      "上",
      "功",
      "使",
      "钟",
      "名",
      "不"
    ],
    "meaning": "哭友人早逝，痛惜其怀才不遇。",
    "emotion": "表现对友人的怀念与同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1034",
    "title": "登柳州城楼寄漳汀封连四州刺史",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "城上高楼接大荒，海天愁思正茫茫。惊风乱飐芙蓉水，密雨斜侵薜荔墙。",
    "puzzleSentence": "海天愁思正茫茫",
    "scrambledWords": [
      "茫",
      "愁",
      "天",
      "思",
      "正",
      "海",
      "茫"
    ],
    "meaning": "登楼寄友，抒发共同的贬谪之愁。",
    "emotion": "情景交融，情感沉郁",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "wind",
      "rain"
    ]
  },
  {
    "id": "NEW_1035",
    "title": "溪居",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "久为簪组累，幸此南夷谪。闲依农圃邻，偶似山林客。",
    "puzzleSentence": "偶似山林客",
    "scrambledWords": [
      "山",
      "林",
      "偶",
      "似",
      "客"
    ],
    "meaning": "写溪居生活，看似闲适，实含愤懑。",
    "emotion": "表现贬谪中的矛盾心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1036",
    "title": "夏夜",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "夏夜新晴星校少，雨收残水入天河。檐前蕉叶绿成林，长夏全无暑气侵。",
    "puzzleSentence": "长夏全无暑气侵",
    "scrambledWords": [
      "气",
      "全",
      "长",
      "侵",
      "夏",
      "无",
      "暑"
    ],
    "meaning": "写夏夜新晴，清凉宜人。",
    "emotion": "表现对自然景色的喜爱",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "water",
      "rain",
      "summer"
    ]
  },
  {
    "id": "NEW_1037",
    "title": "闻黄鹂",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "倦闻子规朝暮声，不意忽闻黄鹂鸣。黄鹂一鸣一枕息，杜宇再啼千绪成。",
    "puzzleSentence": "不意忽闻黄鹂鸣",
    "scrambledWords": [
      "忽",
      "黄",
      "鹂",
      "不",
      "意",
      "鸣",
      "闻"
    ],
    "meaning": "闻黄鹂鸣，暂时忘却愁绪。",
    "emotion": "表现贬谪中难得的片刻安宁",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1038",
    "title": "梅雨",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "梅实迎时雨，苍茫值晚春。愁深楚猿夜，梦断越鸡晨。",
    "puzzleSentence": "愁深楚猿夜",
    "scrambledWords": [
      "愁",
      "楚",
      "夜",
      "深",
      "猿"
    ],
    "meaning": "写梅雨时节，愁绪更深。",
    "emotion": "情景交融，表现贬谪的孤寂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_1039",
    "title": "酬娄秀才寓居开元寺早秋月夜病中见寄",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "客有故园思，潇湘生夜愁。病依居士室，梦绕羽人丘。",
    "puzzleSentence": "潇湘生夜愁",
    "scrambledWords": [
      "湘",
      "生",
      "潇",
      "夜",
      "愁"
    ],
    "meaning": "酬答友人，同抒愁思。",
    "emotion": "表现友情与共同的贬谪之痛",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1040",
    "title": "晨诣超师院读禅经",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "汲井漱寒齿，清心拂尘服。闲持贝叶书，步出东斋读。",
    "puzzleSentence": "闲持贝叶书",
    "scrambledWords": [
      "贝",
      "闲",
      "持",
      "书",
      "叶"
    ],
    "meaning": "写晨读禅经，追求心境宁静。",
    "emotion": "表现贬谪中寻求精神解脱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1041",
    "title": "法华寺西亭夜饮",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "只树深林晚，开樽共君酌。风起白苹洲，霜寒青竹簝。",
    "puzzleSentence": "风起白苹洲",
    "scrambledWords": [
      "白",
      "洲",
      "风",
      "起",
      "苹"
    ],
    "meaning": "夜饮西亭，写景抒怀。",
    "emotion": "表现与友人相聚的闲适",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_1042",
    "title": "掩役夫张进骸",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "生死悠悠尔，一气聚散之。偶来纷喜怒，奄忽已复辞。",
    "puzzleSentence": "一气聚散之",
    "scrambledWords": [
      "聚",
      "气",
      "散",
      "一",
      "之"
    ],
    "meaning": "为役夫掩骸，抒发对生死的感慨。",
    "emotion": "表现对底层人民的同情与对生命的思考",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1043",
    "title": "送元暠师诗",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "侯门辞必服，忍位取悲增。去鲁心犹在，从周力未能。",
    "puzzleSentence": "从周力未能",
    "scrambledWords": [
      "从",
      "周",
      "能",
      "未",
      "力"
    ],
    "meaning": "送友人，抒发壮志未酬的感慨。",
    "emotion": "表现对友人的理解与同情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1044",
    "title": "诏追赴都二月至灞亭上",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "十一年前南渡客，四千里外北归人。诏书许逐阳和至，驿路开花处处新。",
    "puzzleSentence": "驿路开花处处新",
    "scrambledWords": [
      "处",
      "花",
      "路",
      "驿",
      "新",
      "开",
      "处"
    ],
    "meaning": "奉诏北归，心情喜悦。",
    "emotion": "表现重获希望的兴奋与欣喜",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_1045",
    "title": "离觞不醉至驿却寄相送诸公",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "无限居人送独醒，可怜寂寞到长亭。荆州不遇高阳侣，一夜春寒满下厅。",
    "puzzleSentence": "一夜春寒满下厅",
    "scrambledWords": [
      "夜",
      "春",
      "一",
      "寒",
      "下",
      "满",
      "厅"
    ],
    "meaning": "离别相送，抒发孤寂之情。",
    "emotion": "表现贬谪归来的复杂心境",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_1046",
    "title": "奉和吏部杨尚书太常李卿二相公策免后即事述怀赠答十韵",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "文雅关西族，衣冠赵北都。有声皆政本，得意是君谟。",
    "puzzleSentence": "有声皆政本",
    "scrambledWords": [
      "政",
      "皆",
      "本",
      "有",
      "声"
    ],
    "meaning": "奉和相公述怀，赞颂其才华。",
    "emotion": "表现对前辈的敬仰",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1047",
    "title": "弘农公以硕德伟材屈于诬枉左官三岁复为大僚天监昭明人心感悦宗元窜伏湘浦拜贺末由谨献诗五十韵以毕微志",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "知命儒为贵，时中圣所臧。处心齐宠辱，遇物任行藏。",
    "puzzleSentence": "处心齐宠辱",
    "scrambledWords": [
      "心",
      "处",
      "辱",
      "齐",
      "宠"
    ],
    "meaning": "贺友人复职，赞颂其品德。",
    "emotion": "表现对友人的敬佩与祝福",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1048",
    "title": "朗州窦常员外寄刘二十八诗见促行骑走笔酬赠",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "投荒垂一纪，新诏下荆扉。疑比庄周梦，情如苏武归。",
    "puzzleSentence": "情如苏武归",
    "scrambledWords": [
      "归",
      "苏",
      "如",
      "武",
      "情"
    ],
    "meaning": "酬赠友人，抒发奉诏归来的心情。",
    "emotion": "表现与友人的共鸣与喜悦",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1049",
    "title": "叠前",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "小学新翻墨沼波，羡君琼树散枝柯。左氏赋成犹醉梦，右军书就已蹉跎。",
    "puzzleSentence": "右军书就已蹉跎",
    "scrambledWords": [
      "就",
      "已",
      "跎",
      "右",
      "军",
      "书",
      "蹉"
    ],
    "meaning": "叠前韵，抒发时光流逝的感慨。",
    "emotion": "表现对岁月蹉跎的无奈",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1050",
    "title": "叠后",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "事业无成耻艺成，南宫起草旧连名。劝君火急添功用，趁取当时二妙声。",
    "puzzleSentence": "趁取当时二妙声",
    "scrambledWords": [
      "时",
      "当",
      "趁",
      "取",
      "妙",
      "二",
      "声"
    ],
    "meaning": "叠后韵，勉励友人建功立业。",
    "emotion": "表现积极进取的精神",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1051",
    "title": "酬徐二中丞普宁郡内池馆即事见寄",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "鹓鸿念旧行，虚馆对芳塘。落日明朱槛，繁花照羽觞。",
    "puzzleSentence": "繁花照羽觞",
    "scrambledWords": [
      "花",
      "觞",
      "羽",
      "照",
      "繁"
    ],
    "meaning": "酬答友人池馆即事。",
    "emotion": "表现对友人生活的羡慕与友情",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "flower"
    ]
  },
  {
    "id": "NEW_1052",
    "title": "酬贾山人见寄新文",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "嘉客示新文，粲若琼瑶玖。披襟一长啸，清风生户牖。",
    "puzzleSentence": "清风生户牖",
    "scrambledWords": [
      "户",
      "风",
      "牖",
      "清",
      "生"
    ],
    "meaning": "酬答友人寄文，赞美其文采。",
    "emotion": "表现对友人才华的欣赏",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_1053",
    "title": "酬韶州裴曹长使君寄道州吕八大使因以见示二十韵一首",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "金马尝齐入，铜鱼亦共颁。疑山看积翠，浈水想澄湾。",
    "puzzleSentence": "疑山看积翠",
    "scrambledWords": [
      "疑",
      "积",
      "翠",
      "山",
      "看"
    ],
    "meaning": "酬答友人，写景寄情。",
    "emotion": "表现与友人的深厚情谊",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "water"
    ]
  },
  {
    "id": "NEW_1054",
    "title": "同刘二十八院长述旧言怀感时书事奉寄澧州张员外使君五十二韵之作因其韵增至八十通赠二君子",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "弱岁游玄圃，先容幸弃瑕。名劳长者记，文许后生夸。",
    "puzzleSentence": "文许后生夸",
    "scrambledWords": [
      "夸",
      "许",
      "文",
      "后",
      "生"
    ],
    "meaning": "与友人述旧言怀，追忆往事。",
    "emotion": "表现友情与身世之感",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1055",
    "title": "奉和杨尚书郴州追和故李中书夏日登北楼十韵之作依本诗韵次用",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "郡楼有遗唱，新和敌南金。境象烟霞阔，门多桃李阴。",
    "puzzleSentence": "门多桃李阴",
    "scrambledWords": [
      "桃",
      "多",
      "门",
      "李",
      "阴"
    ],
    "meaning": "奉和尚书诗，赞颂其德政。",
    "emotion": "表现对前辈的敬仰",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1056",
    "title": "奉和周二十二丈酬郴州侍郎衡江夜泊得韶州书并附当州生黄茶一封率然成篇代意之作",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "潭心涟漪阔，天外鸿鹄孤。封题得嘉句，遥遥赠南隅。",
    "puzzleSentence": "遥遥赠南隅",
    "scrambledWords": [
      "遥",
      "赠",
      "遥",
      "南",
      "隅"
    ],
    "meaning": "奉和丈诗，酬答赠书与茶。",
    "emotion": "表现友情与闲适心境",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1057",
    "title": "奉和中书崔舍人八月十五日夜玩月二十韵",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "暮节乘原野，宣游俯崖壁。中秋正明月，清光遍垓极。",
    "puzzleSentence": "清光遍垓极",
    "scrambledWords": [
      "极",
      "垓",
      "光",
      "遍",
      "清"
    ],
    "meaning": "奉和舍人玩月诗，写景抒怀。",
    "emotion": "表现对月色的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "moon",
      "autumn"
    ]
  },
  {
    "id": "NEW_1058",
    "title": "奉和户部杨员外二相公拜尚书后即事见寄之作",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "龙节专来镇，鸿恩被远氓。功高三杰汉，文擅八叉唐。",
    "puzzleSentence": "功高三杰汉",
    "scrambledWords": [
      "功",
      "汉",
      "三",
      "杰",
      "高"
    ],
    "meaning": "奉和相公，赞颂其功业。",
    "emotion": "表现对前辈的敬仰",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1059",
    "title": "酬冯十七舍人宿卫之暇见过别后却寄",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "旅馆少花事，蓬门多长者。车徒枉相访，谈笑忽盈夜。",
    "puzzleSentence": "谈笑忽盈夜",
    "scrambledWords": [
      "夜",
      "忽",
      "盈",
      "谈",
      "笑"
    ],
    "meaning": "酬谢舍人来访，抒发友情。",
    "emotion": "表现对友人来访的感激",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "flower"
    ]
  },
  {
    "id": "NEW_1060",
    "title": "酬巽上人以竹间自采新茶见赠酬之以诗",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "芳丛翳湘竹，零露凝清华。复此雪山客，晨朝掇灵芽。",
    "puzzleSentence": "晨朝掇灵芽",
    "scrambledWords": [
      "灵",
      "朝",
      "晨",
      "芽",
      "掇"
    ],
    "meaning": "酬谢上人赠新茶，赞美茶之清香。",
    "emotion": "表现对友人馈赠的感激与高雅情趣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1061",
    "title": "过衡山见新花开却寄弟",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "故国名园久别离，今朝楚树发南枝。晴天归路好相逐，正是峰前回雁时。",
    "puzzleSentence": "正是峰前回雁时",
    "scrambledWords": [
      "时",
      "回",
      "正",
      "峰",
      "前",
      "是",
      "雁"
    ],
    "meaning": "见花开寄弟，抒发思乡之情。",
    "emotion": "表现对亲人的思念",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1062",
    "title": "登蒲州石矶望横江口潭岛深迥斜对香零山",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "隐忧倦永夜，凌雾临江津。猿鸣稍已疏，登石娱清沦。",
    "puzzleSentence": "登石娱清沦",
    "scrambledWords": [
      "清",
      "石",
      "沦",
      "登",
      "娱"
    ],
    "meaning": "登石望江，写景抒怀。",
    "emotion": "表现贬谪中寻求片刻欢愉",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1063",
    "title": "酬屈突陟",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "四聪闻即拜，三命去官时。自有皇华使，宁嗟素业迟。",
    "puzzleSentence": "宁嗟素业迟",
    "scrambledWords": [
      "业",
      "素",
      "嗟",
      "宁",
      "迟"
    ],
    "meaning": "酬答友人，劝慰其不必嗟叹。",
    "emotion": "表现对友人的理解与支持",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1065",
    "title": "零陵赠李卿元侍御简吴武陵",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "理世固轻士，弃湘滨。孤魂不敢怨，幽意谁能陈。",
    "puzzleSentence": "孤魂不敢怨",
    "scrambledWords": [
      "不",
      "魂",
      "敢",
      "孤",
      "怨"
    ],
    "meaning": "赠友人，抒发贬谪的幽愤。",
    "emotion": "表现与友人同病相怜的情感",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1066",
    "title": "赠江华长老",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "老僧道机熟，默语心皆寂。去岁别舂陵，沿流此投迹。",
    "puzzleSentence": "默语心皆寂",
    "scrambledWords": [
      "语",
      "心",
      "皆",
      "默",
      "寂"
    ],
    "meaning": "赠长老，赞美其禅心。",
    "emotion": "表现对高僧的敬仰",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1067",
    "title": "种白蘘荷",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "皿虫为蛊，毒烈莫婴。白蘘荷根，实御其精。",
    "puzzleSentence": "毒烈莫婴",
    "scrambledWords": [
      "烈",
      "婴",
      "莫",
      "毒"
    ],
    "meaning": "种白蘘荷，写其药用价值。",
    "emotion": "表现对生活实用知识的关注",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1068",
    "title": "戏题阶前芍药",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "凡卉与时谢，妍华丽兹晨。欹红醉浓露，窈窕留馀春。",
    "puzzleSentence": "窈窕留馀春",
    "scrambledWords": [
      "馀",
      "春",
      "窕",
      "窈",
      "留"
    ],
    "meaning": "戏题芍药，赞美其美丽。",
    "emotion": "表现对自然花卉的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "spring"
    ]
  },
  {
    "id": "NEW_1069",
    "title": "早梅",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "早梅发高树，迥映楚天碧。朔吹飘夜香，繁霜滋晓白。",
    "puzzleSentence": "朔吹飘夜香",
    "scrambledWords": [
      "夜",
      "香",
      "飘",
      "朔",
      "吹"
    ],
    "meaning": "写早梅的高洁与清香。",
    "emotion": "表现对梅花品格的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1070",
    "title": "红蕉",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "晚英值穷节，绿润含朱光。以兹正阳色，窈窕凌清霜。",
    "puzzleSentence": "窈窕凌清霜",
    "scrambledWords": [
      "清",
      "霜",
      "凌",
      "窈",
      "窕"
    ],
    "meaning": "写红蕉在清霜中绽放，赞美其坚韧。",
    "emotion": "表现对顽强生命力的歌颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1071",
    "title": "巽公院五咏·苦竹桥",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "危桥属幽径，缭绕穿疏林。迸箨分苦节，轻筠抱虚心。",
    "puzzleSentence": "轻筠抱虚心",
    "scrambledWords": [
      "抱",
      "轻",
      "心",
      "筠",
      "虚"
    ],
    "meaning": "写苦竹桥，以竹喻人。",
    "emotion": "表现对虚心苦节品格的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1072",
    "title": "巽公院五咏·芙蓉亭",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "新亭俯朱槛，嘉木开芙蓉。清香晨风远，溽彩寒露浓。",
    "puzzleSentence": "清香晨风远",
    "scrambledWords": [
      "香",
      "风",
      "远",
      "清",
      "晨"
    ],
    "meaning": "写芙蓉亭的美景与清香。",
    "emotion": "表现对自然景色的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "wind"
    ]
  },
  {
    "id": "NEW_1073",
    "title": "巽公院五咏·曲讲堂",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "寂灭本非断，文字安可离。曲堂何为设，高士方在斯。",
    "puzzleSentence": "高士方在斯",
    "scrambledWords": [
      "士",
      "斯",
      "在",
      "方",
      "高"
    ],
    "meaning": "写讲堂，谈禅论道。",
    "emotion": "表现对禅理的领悟",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1074",
    "title": "巽公院五咏·禅堂",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "发地结菁茅，团团抱虚白。山花落幽户，中有忘机客。",
    "puzzleSentence": "中有忘机客",
    "scrambledWords": [
      "机",
      "有",
      "中",
      "忘",
      "客"
    ],
    "meaning": "写禅堂的清幽，赞美忘机境界。",
    "emotion": "表现对禅意生活的向往",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain",
      "flower"
    ]
  },
  {
    "id": "NEW_1075",
    "title": "巽公院五咏·净土",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "涉有本非取，照空不待析。万籁俱缘生，窅然喧中寂。",
    "puzzleSentence": "窅然喧中寂",
    "scrambledWords": [
      "寂",
      "喧",
      "窅",
      "中",
      "然"
    ],
    "meaning": "写净土，谈禅理。",
    "emotion": "表现对空灵境界的追求",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1076",
    "title": "梅雨",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "梅实迎时雨，苍茫值晚春。愁深楚猿夜，梦断越鸡晨。",
    "puzzleSentence": "愁深楚猿夜",
    "scrambledWords": [
      "夜",
      "愁",
      "深",
      "楚",
      "猿"
    ],
    "meaning": "写梅雨时节，愁绪满怀。",
    "emotion": "情景交融，表现贬谪的孤寂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "rain",
      "spring"
    ]
  },
  {
    "id": "NEW_1077",
    "title": "零陵春望",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "平野春草绿，晓莺啼远林。日晴潇湘阔，天净湘山深。",
    "puzzleSentence": "天净湘山深",
    "scrambledWords": [
      "净",
      "湘",
      "山",
      "天",
      "深"
    ],
    "meaning": "春望写景，意境开阔。",
    "emotion": "表现对自然美景的喜爱",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun",
      "mountain",
      "spring"
    ]
  },
  {
    "id": "NEW_1078",
    "title": "秋夜",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "空庭夜色寒，古木秋声早。幽人不成寐，寂历听啼鸟。",
    "puzzleSentence": "寂历听啼鸟",
    "scrambledWords": [
      "历",
      "听",
      "啼",
      "鸟",
      "寂"
    ],
    "meaning": "写秋夜不成寐，抒发孤寂。",
    "emotion": "表现贬谪生活的清冷",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "bird",
      "autumn"
    ]
  },
  {
    "id": "NEW_1079",
    "title": "郊居岁暮",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "屏居负山郭，岁暮惊离索。野迥樵唱来，庭空烧烬落。",
    "puzzleSentence": "庭空烧烬落",
    "scrambledWords": [
      "烬",
      "庭",
      "落",
      "空",
      "烧"
    ],
    "meaning": "写岁暮郊居，环境凄清。",
    "emotion": "表现贬谪的孤寂与落寞",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1080",
    "title": "读书",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "幽沉谢世事，俯默窥唐虞。上下观古今，起伏千万途。",
    "puzzleSentence": "俯默窥唐虞",
    "scrambledWords": [
      "虞",
      "唐",
      "默",
      "俯",
      "窥"
    ],
    "meaning": "写读书之乐，追求精神境界。",
    "emotion": "表现贬谪中以读书自遣",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1081",
    "title": "感遇",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "幽人夜观天，仰视河汉流。悟彼坎离意，逍遥自忘忧。",
    "puzzleSentence": "逍遥自忘忧",
    "scrambledWords": [
      "逍",
      "忧",
      "遥",
      "忘",
      "自"
    ],
    "meaning": "观天悟道，抒发超脱之情。",
    "emotion": "表现对道家思想的领悟",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1082",
    "title": "咏史",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "燕有黄金台，远致望诸君。嗛嗛事强怨，三岁有奇勋。",
    "puzzleSentence": "三岁有奇勋",
    "scrambledWords": [
      "三",
      "有",
      "岁",
      "勋",
      "奇"
    ],
    "meaning": "咏史，赞美乐毅功业。",
    "emotion": "借古喻今，抒发怀才不遇的愤懑",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1083",
    "title": "咏三良",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "束带值明后，顾盼流辉光。一心在陈力，鼎列夸四方。",
    "puzzleSentence": "鼎列夸四方",
    "scrambledWords": [
      "鼎",
      "夸",
      "四",
      "方",
      "列"
    ],
    "meaning": "咏三良，赞颂其忠。",
    "emotion": "借古抒怀，表现对忠义的推崇",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1084",
    "title": "咏荆轲",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "燕秦不两立，太子已为虞。千金奉短计，匕首荆卿趋。",
    "puzzleSentence": "匕首荆卿趋",
    "scrambledWords": [
      "荆",
      "匕",
      "趋",
      "首",
      "卿"
    ],
    "meaning": "咏荆轲，赞颂其侠义。",
    "emotion": "表现对英雄的敬仰",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1085",
    "title": "平淮夷雅·方城",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "方城，命守也。王命允伯，征彼徐方。猛毅威扬，武烈载扬。",
    "puzzleSentence": "武烈载扬",
    "scrambledWords": [
      "载",
      "烈",
      "扬",
      "武"
    ],
    "meaning": "颂平淮夷之功，气势豪迈。",
    "emotion": "表现对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1086",
    "title": "平淮夷雅·皇武",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "皇武，愬武也。烈烈皇考，抚世定功。左右厥辟，天子之公。",
    "puzzleSentence": "天子之公",
    "scrambledWords": [
      "天",
      "子",
      "之",
      "公"
    ],
    "meaning": "颂将帅武功，赞颂其忠。",
    "emotion": "表现对国家功臣的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1087",
    "title": "铙歌鼓吹曲·晋阳武",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "晋阳武，奋其威。凿鬼门，枭群夷。",
    "puzzleSentence": "枭群夷",
    "scrambledWords": [
      "群",
      "夷",
      "枭"
    ],
    "meaning": "颂唐高祖晋阳起兵，气势雄壮。",
    "emotion": "表现对开国功业的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1088",
    "title": "铙歌鼓吹曲·兽之穷",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "兽之穷，奔大麓。天厚黄德，狙犷服。",
    "puzzleSentence": "狙犷服",
    "scrambledWords": [
      "服",
      "狙",
      "犷"
    ],
    "meaning": "颂唐德服四方，天下归心。",
    "emotion": "表现对国家强盛的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1089",
    "title": "铙歌鼓吹曲·战武牢",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "战武牢，动河朔。逆之助，图掎角。",
    "puzzleSentence": "图掎角",
    "scrambledWords": [
      "掎",
      "图",
      "角"
    ],
    "meaning": "颂战武牢之功，平定天下。",
    "emotion": "表现对开国战争的歌颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1090",
    "title": "铙歌鼓吹曲·泾水黄",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "泾水黄，陇野茫。负太白，腾天狼。",
    "puzzleSentence": "腾天狼",
    "scrambledWords": [
      "腾",
      "狼",
      "天"
    ],
    "meaning": "颂边将武功，威慑吐蕃。",
    "emotion": "表现对国家边防的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_1091",
    "title": "铙歌鼓吹曲·河右平",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "河右平，澶漫靡迤。勋施万世，垂祉嗣。",
    "puzzleSentence": "垂祉嗣",
    "scrambledWords": [
      "垂",
      "祉",
      "嗣"
    ],
    "meaning": "颂河右平定，天下太平。",
    "emotion": "表现对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1092",
    "title": "铙歌鼓吹曲·铁山碎",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "铁山碎，大漠舒。二虏劲，连穹庐。",
    "puzzleSentence": "连穹庐",
    "scrambledWords": [
      "穹",
      "连",
      "庐"
    ],
    "meaning": "颂破突厥，安定边疆。",
    "emotion": "表现对国家武功的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1093",
    "title": "铙歌鼓吹曲·靖本邦",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "靖本邦，四封有。帝命臣，守厥后。",
    "puzzleSentence": "守厥后",
    "scrambledWords": [
      "后",
      "厥",
      "守"
    ],
    "meaning": "颂安定邦国，巩固边防。",
    "emotion": "表现对国家安定的期盼",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1094",
    "title": "铙歌鼓吹曲·吐谷浑",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "吐谷浑，臣禹迹。历九夷，服蛮貊。",
    "puzzleSentence": "服蛮貊",
    "scrambledWords": [
      "貊",
      "蛮",
      "服"
    ],
    "meaning": "颂吐谷浑归附，四海宾服。",
    "emotion": "表现对国家强盛的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1095",
    "title": "铙歌鼓吹曲·高昌",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "高昌，恃强不庭。王赫斯怒，以征于西。",
    "puzzleSentence": "以征于西",
    "scrambledWords": [
      "征",
      "西",
      "于",
      "以"
    ],
    "meaning": "颂平高昌，统一西域。",
    "emotion": "表现对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1096",
    "title": "铙歌鼓吹曲·东蛮",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "东蛮，俛首系颡。王旅方征，群凶斯丧。",
    "puzzleSentence": "群凶斯丧",
    "scrambledWords": [
      "凶",
      "斯",
      "丧",
      "群"
    ],
    "meaning": "颂平东蛮，安定南疆。",
    "emotion": "表现对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1097",
    "title": "行路难·其一",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "君不见夸父逐日窥虞渊，跳踉北海超昆仑。",
    "puzzleSentence": "跳踉北海超昆仑",
    "scrambledWords": [
      "跳",
      "仑",
      "昆",
      "海",
      "超",
      "踉",
      "北"
    ],
    "meaning": "借夸父写壮志，抒发豪情。",
    "emotion": "表现对理想的执着追求",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_1098",
    "title": "行路难·其二",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "虞衡斤斧罗千山，工命采斫杙与椽。",
    "puzzleSentence": "工命采斫杙与椽",
    "scrambledWords": [
      "命",
      "杙",
      "与",
      "采",
      "椽",
      "工",
      "斫"
    ],
    "meaning": "写良木遭伐，比喻贤才被弃。",
    "emotion": "抒发怀才不遇的愤懑",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1099",
    "title": "行路难·其三",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "飞雪断道冰成梁，侯家炽炭雕玉房。",
    "puzzleSentence": "侯家炽炭雕玉房",
    "scrambledWords": [
      "炭",
      "侯",
      "炽",
      "家",
      "玉",
      "雕",
      "房"
    ],
    "meaning": "对比贫富，揭露社会不公。",
    "emotion": "表现对底层人民的同情",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1100",
    "title": "古东门行",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "汉家三十六将军，东方雷动横阵云。鸡鸣函谷客如雾，貌同心异不可数。",
    "puzzleSentence": "貌同心异不可数",
    "scrambledWords": [
      "数",
      "可",
      "同",
      "异",
      "不",
      "心",
      "貌"
    ],
    "meaning": "借古讽今，批判奸佞。",
    "emotion": "表现对政治黑暗的不满",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1101",
    "title": "乐府杂曲·鼓吹铙歌·战武牢",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "战武牢，动河朔。逆之助，图掎角。怒猊抉石，渴骥奔泉。",
    "puzzleSentence": "渴骥奔泉",
    "scrambledWords": [
      "渴",
      "骥",
      "奔",
      "泉"
    ],
    "meaning": "颂战武牢，气势磅礴。",
    "emotion": "表现对开国战争的歌颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1102",
    "title": "乐府杂曲·鼓吹铙歌·泾水黄",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "泾水黄，陇野茫。负太白，腾天狼。杀气肃，阵云翔。",
    "puzzleSentence": "阵云翔",
    "scrambledWords": [
      "翔",
      "云",
      "阵"
    ],
    "meaning": "颂边将武功，意境苍凉。",
    "emotion": "表现对国家边防的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_1103",
    "title": "乐府杂曲·鼓吹铙歌·河右平",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "河右平，澶漫靡迤。勋施万世，垂祉嗣。",
    "puzzleSentence": "垂祉嗣",
    "scrambledWords": [
      "垂",
      "祉",
      "嗣"
    ],
    "meaning": "颂河右平定，天下太平。",
    "emotion": "表现对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1104",
    "title": "乐府杂曲·鼓吹铙歌·铁山碎",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "铁山碎，大漠舒。二虏劲，连穹庐。背北海，专坤隅。",
    "puzzleSentence": "专坤隅",
    "scrambledWords": [
      "专",
      "坤",
      "隅"
    ],
    "meaning": "颂破突厥，安定边疆。",
    "emotion": "表现对国家武功的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1105",
    "title": "乐府杂曲·鼓吹铙歌·靖本邦",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "靖本邦，四封有。帝命臣，守厥后。",
    "puzzleSentence": "守厥后",
    "scrambledWords": [
      "后",
      "守",
      "厥"
    ],
    "meaning": "颂安定邦国，巩固边防。",
    "emotion": "表现对国家安定的期盼",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1106",
    "title": "乐府杂曲·鼓吹铙歌·吐谷浑",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "吐谷浑，臣禹迹。历九夷，服蛮貊。",
    "puzzleSentence": "服蛮貊",
    "scrambledWords": [
      "貊",
      "服",
      "蛮"
    ],
    "meaning": "颂吐谷浑归附，四海宾服。",
    "emotion": "表现对国家强盛的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1107",
    "title": "乐府杂曲·鼓吹铙歌·高昌",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "高昌，恃强不庭。王赫斯怒，以征于西。",
    "puzzleSentence": "以征于西",
    "scrambledWords": [
      "于",
      "以",
      "西",
      "征"
    ],
    "meaning": "颂平高昌，统一西域。",
    "emotion": "表现对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1108",
    "title": "乐府杂曲·鼓吹铙歌·东蛮",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "东蛮，俛首系颡。王旅方征，群凶斯丧。",
    "puzzleSentence": "群凶斯丧",
    "scrambledWords": [
      "丧",
      "斯",
      "群",
      "凶"
    ],
    "meaning": "颂平东蛮，安定南疆。",
    "emotion": "表现对国家统一的赞颂",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1109",
    "title": "省试观庆云图诗",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "设色既成象，卿云示国都。九天开秘祉，百辟赞嘉谟。",
    "puzzleSentence": "百辟赞嘉谟",
    "scrambledWords": [
      "谟",
      "辟",
      "百",
      "嘉",
      "赞"
    ],
    "meaning": "省试诗，颂庆云祥瑞。",
    "emotion": "表现对盛世的赞美",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1121",
    "title": "设渔者对智伯",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "智伯率韩魏之君，围赵襄子于晋阳。",
    "puzzleSentence": "围赵襄子于晋阳",
    "scrambledWords": [
      "于",
      "阳",
      "子",
      "襄",
      "晋",
      "赵",
      "围"
    ],
    "meaning": "设渔者对智伯，讽其贪暴。",
    "emotion": "表现对贪婪权贵的批判",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1122",
    "title": "愚溪对",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "柳子名愚溪而居。或曰：“溪莫若愚，而子独爱之，何也？”",
    "puzzleSentence": "而子独爱之",
    "scrambledWords": [
      "独",
      "之",
      "爱",
      "而",
      "子"
    ],
    "meaning": "对愚溪，自喻愚直。",
    "emotion": "表现对世俗的不满与坚守本心",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1131",
    "title": "三戒·临江之麋",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "临江之人，畋得麋麑，畜之。入门，群犬垂涎，扬尾皆来。",
    "puzzleSentence": "群犬垂涎",
    "scrambledWords": [
      "垂",
      "涎",
      "群",
      "犬"
    ],
    "meaning": "写麋因恃宠而忘形，终遭祸。",
    "emotion": "讽刺那些依仗权贵而得意忘形的小人",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1132",
    "title": "三戒·黔之驴",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "黔无驴，有好事者船载以入。至则无可用，放之山下。",
    "puzzleSentence": "放之山下",
    "scrambledWords": [
      "放",
      "下",
      "山",
      "之"
    ],
    "meaning": "写驴虚有其表，终被虎食。",
    "emotion": "讽刺那些外强中干、无德无才的人",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "mountain"
    ]
  },
  {
    "id": "NEW_1133",
    "title": "三戒·永某氏之鼠",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "永有某氏者，畏日，拘忌异甚。以为己生岁直子，鼠，子神也，因爱鼠。",
    "puzzleSentence": "因爱鼠",
    "scrambledWords": [
      "因",
      "鼠",
      "爱"
    ],
    "meaning": "写鼠因主人纵容而猖獗，终遭灭绝。",
    "emotion": "讽刺那些倚仗权势、为非作歹的人",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": [
      "sun"
    ]
  },
  {
    "id": "NEW_1140",
    "title": "愚溪诗序",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "灌水之阳有溪焉，东流入于潇水。或曰：冉氏尝居也，故姓是溪为冉溪。",
    "puzzleSentence": "故姓是溪为冉溪",
    "scrambledWords": [
      "冉",
      "故",
      "姓",
      "是",
      "溪",
      "溪",
      "为"
    ],
    "meaning": "序愚溪诗，自喻愚直。",
    "emotion": "表现对世俗的不满与坚守本心",
    "grade": null,
    "reward": {
      "wood": 30,
      "poetryPoint": 120
    },
    "bindSceneItem": null,
    "keywords": [
      "water"
    ]
  },
  {
    "id": "NEW_1142",
    "title": "永州铁炉步志",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "江之浒，凡舟可縻而上下者曰步。永州北郭曰铁炉步。",
    "puzzleSentence": "凡舟可縻而上下者曰步",
    "scrambledWords": [
      "上",
      "可",
      "凡",
      "舟",
      "而",
      "縻",
      "下",
      "曰",
      "者",
      "步"
    ],
    "meaning": "记铁炉步，感慨世事变迁。",
    "emotion": "表现对历史兴亡的感慨",
    "grade": null,
    "reward": {
      "wood": 45,
      "poetryPoint": 150
    },
    "bindSceneItem": null,
    "keywords": []
  },
  {
    "id": "NEW_1162",
    "title": "送宁国范明府诗序",
    "author": "柳宗元",
    "dynasty": "唐",
    "fullText": "夫为吏者，人役也。役于人而食其力，可无报耶？",
    "puzzleSentence": "可无报耶",
    "scrambledWords": [
      "报",
      "耶",
      "可",
      "无"
    ],
    "meaning": "序送明府，论述为官之道。",
    "emotion": "表现对为官为民的推崇",
    "grade": null,
    "reward": {
      "wood": 20,
      "poetryPoint": 100
    },
    "bindSceneItem": null,
    "keywords": []
  }
];
