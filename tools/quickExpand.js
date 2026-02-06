/**
 * 快速扩充诗词成语数据
 * 一键运行即可添加大量预置数据
 *
 * 使用方法：node quickExpand.js
 */

const fs = require('fs');
const path = require('path');

// 数据文件路径
const POEM_DATA_PATH = path.join(__dirname, '../data/poemData.js');
const IDIOM_SCENES_PATH = path.join(__dirname, '../data/idiomScenes.js');

// ==================== 新增诗词数据 ====================
const NEW_POEMS = [
  {
    title: "江雪", author: "柳宗元", dynasty: "唐",
    fullText: "千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。",
    puzzleSentence: "千山鸟飞绝"
  },
  {
    title: "悯农", author: "李绅", dynasty: "唐",
    fullText: "锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。",
    puzzleSentence: "粒粒皆辛苦"
  },
  {
    title: "游子吟", author: "孟郊", dynasty: "唐",
    fullText: "慈母手中线，游子身上衣。临行密密缝，意恐迟迟归。谁言寸草心，报得三春晖。",
    puzzleSentence: "谁言寸草心"
  },
  {
    title: "出塞", author: "王昌龄", dynasty: "唐",
    fullText: "秦时明月汉时关，万里长征人未还。但使龙城飞将在，不教胡马度阴山。",
    puzzleSentence: "但使龙城飞将在"
  },
  {
    title: "凉州词", author: "王翰", dynasty: "唐",
    fullText: "葡萄美酒夜光杯，欲饮琵琶马上催。醉卧沙场君莫笑，古来征战几人回。",
    puzzleSentence: "醉卧沙场君莫笑"
  },
  {
    title: "送元二使安西", author: "王维", dynasty: "唐",
    fullText: "渭城朝雨浥轻尘，客舍青青柳色新。劝君更尽一杯酒，西出阳关无故人。",
    puzzleSentence: "西出阳关无故人"
  },
  {
    title: "九月九日忆山东兄弟", author: "王维", dynasty: "唐",
    fullText: "独在异乡为异客，每逢佳节倍思亲。遥知兄弟登高处，遍插茱萸少一人。",
    puzzleSentence: "每逢佳节倍思亲"
  },
  {
    title: "枫桥夜泊", author: "张继", dynasty: "唐",
    fullText: "月落乌啼霜满天，江枫渔火对愁眠。姑苏城外寒山寺，夜半钟声到客船。",
    puzzleSentence: "夜半钟声到客船"
  },
  {
    title: "早发白帝城", author: "李白", dynasty: "唐",
    fullText: "朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。",
    puzzleSentence: "轻舟已过万重山"
  },
  {
    title: "望天门山", author: "李白", dynasty: "唐",
    fullText: "天门中断楚江开，碧水东流至此回。两岸青山相对出，孤帆一片日边来。",
    puzzleSentence: "两岸青山相对出"
  },
  {
    title: "黄鹤楼送孟浩然之广陵", author: "李白", dynasty: "唐",
    fullText: "故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。",
    puzzleSentence: "孤帆远影碧空尽"
  },
  {
    title: "绝句", author: "杜甫", dynasty: "唐",
    fullText: "两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。",
    puzzleSentence: "两个黄鹂鸣翠柳"
  },
  {
    title: "回乡偶书", author: "贺知章", dynasty: "唐",
    fullText: "少小离家老大回，乡音无改鬓毛衰。儿童相见不相识，笑问客从何处来。",
    puzzleSentence: "儿童相见不相识"
  },
  {
    title: "咏柳", author: "贺知章", dynasty: "唐",
    fullText: "碧玉妆成一树高，万条垂下绿丝绦。不知细叶谁裁出，二月春风似剪刀。",
    puzzleSentence: "二月春风似剪刀"
  },
  {
    title: "乌衣巷", author: "刘禹锡", dynasty: "唐",
    fullText: "朱雀桥边野草花，乌衣巷口夕阳斜。旧时王谢堂前燕，飞入寻常百姓家。",
    puzzleSentence: "飞入寻常百姓家"
  },
  {
    title: "望洞庭", author: "刘禹锡", dynasty: "唐",
    fullText: "湖光秋月两相和，潭面无风镜未磨。遥望洞庭山水翠，白银盘里一青螺。",
    puzzleSentence: "白银盘里一青螺"
  },
  {
    title: "池上", author: "白居易", dynasty: "唐",
    fullText: "小娃撑小艇，偷采白莲回。不解藏踪迹，浮萍一道开。",
    puzzleSentence: "浮萍一道开"
  },
  {
    title: "暮江吟", author: "白居易", dynasty: "唐",
    fullText: "一道残阳铺水中，半江瑟瑟半江红。可怜九月初三夜，露似真珠月似弓。",
    puzzleSentence: "半江瑟瑟半江红"
  },
  {
    title: "山行", author: "杜牧", dynasty: "唐",
    fullText: "远上寒山石径斜，白云生处有人家。停车坐爱枫林晚，霜叶红于二月花。",
    puzzleSentence: "霜叶红于二月花"
  },
  {
    title: "清明", author: "杜牧", dynasty: "唐",
    fullText: "清明时节雨纷纷，路上行人欲断魂。借问酒家何处有，牧童遥指杏花村。",
    puzzleSentence: "牧童遥指杏花村"
  },
  {
    title: "江南春", author: "杜牧", dynasty: "唐",
    fullText: "千里莺啼绿映红，水村山郭酒旗风。南朝四百八十寺，多少楼台烟雨中。",
    puzzleSentence: "南朝四百八十寺"
  },
  {
    title: "乐游原", author: "李商隐", dynasty: "唐",
    fullText: "向晚意不适，驱车登古原。夕阳无限好，只是近黄昏。",
    puzzleSentence: "夕阳无限好"
  },
  {
    title: "寻隐者不遇", author: "贾岛", dynasty: "唐",
    fullText: "松下问童子，言师采药去。只在此山中，云深不知处。",
    puzzleSentence: "云深不知处"
  },
  {
    title: "题都城南庄", author: "崔护", dynasty: "唐",
    fullText: "去年今日此门中，人面桃花相映红。人面不知何处去，桃花依旧笑春风。",
    puzzleSentence: "桃花依旧笑春风"
  },
  {
    title: "别董大", author: "高适", dynasty: "唐",
    fullText: "千里黄云白日曛，北风吹雁雪纷纷。莫愁前路无知己，天下谁人不识君。",
    puzzleSentence: "莫愁前路无知己"
  },
  {
    title: "题西林壁", author: "苏轼", dynasty: "宋",
    fullText: "横看成岭侧成峰，远近高低各不同。不识庐山真面目，只缘身在此山中。",
    puzzleSentence: "不识庐山真面目"
  },
  {
    title: "饮湖上初晴后雨", author: "苏轼", dynasty: "宋",
    fullText: "水光潋滟晴方好，山色空蒙雨亦奇。欲把西湖比西子，淡妆浓抹总相宜。",
    puzzleSentence: "欲把西湖比西子"
  },
  {
    title: "惠崇春江晚景", author: "苏轼", dynasty: "宋",
    fullText: "竹外桃花三两枝，春江水暖鸭先知。蒌蒿满地芦芽短，正是河豚欲上时。",
    puzzleSentence: "春江水暖鸭先知"
  },
  {
    title: "泊船瓜洲", author: "王安石", dynasty: "宋",
    fullText: "京口瓜洲一水间，钟山只隔数重山。春风又绿江南岸，明月何时照我还。",
    puzzleSentence: "春风又绿江南岸"
  },
  {
    title: "元日", author: "王安石", dynasty: "宋",
    fullText: "爆竹声中一岁除，春风送暖入屠苏。千门万户曈曈日，总把新桃换旧符。",
    puzzleSentence: "千门万户曈曈日"
  },
  {
    title: "梅花", author: "王安石", dynasty: "宋",
    fullText: "墙角数枝梅，凌寒独自开。遥知不是雪，为有暗香来。",
    puzzleSentence: "遥知不是雪"
  },
  {
    title: "夏日绝句", author: "李清照", dynasty: "宋",
    fullText: "生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。",
    puzzleSentence: "生当作人杰"
  },
  {
    title: "小池", author: "杨万里", dynasty: "宋",
    fullText: "泉眼无声惜细流，树阴照水爱晴柔。小荷才露尖尖角，早有蜻蜓立上头。",
    puzzleSentence: "小荷才露尖尖角"
  },
  {
    title: "晓出净慈寺送林子方", author: "杨万里", dynasty: "宋",
    fullText: "毕竟西湖六月中，风光不与四时同。接天莲叶无穷碧，映日荷花别样红。",
    puzzleSentence: "接天莲叶无穷碧"
  },
  {
    title: "春日", author: "朱熹", dynasty: "宋",
    fullText: "胜日寻芳泗水滨，无边光景一时新。等闲识得东风面，万紫千红总是春。",
    puzzleSentence: "万紫千红总是春"
  },
  {
    title: "观书有感", author: "朱熹", dynasty: "宋",
    fullText: "半亩方塘一鉴开，天光云影共徘徊。问渠那得清如许，为有源头活水来。",
    puzzleSentence: "为有源头活水来"
  },
  {
    title: "游园不值", author: "叶绍翁", dynasty: "宋",
    fullText: "应怜屐齿印苍苔，小扣柴扉久不开。春色满园关不住，一枝红杏出墙来。",
    puzzleSentence: "一枝红杏出墙来"
  },
  {
    title: "示儿", author: "陆游", dynasty: "宋",
    fullText: "死去元知万事空，但悲不见九州同。王师北定中原日，家祭无忘告乃翁。",
    puzzleSentence: "王师北定中原日"
  }
];

// ==================== 新增成语数据 ====================
const NEW_IDIOMS = [
  {
    idiom: "一箭双雕",
    scene: "一支箭射中两只雕，比喻一举两得。",
    story: "出自《北史·长孙晟传》。长孙晟随使者出使突厥，突厥可汗让他射雕，他一箭射中两只雕，从此名声大振。",
    difficulty: 2, category: "历史典故"
  },
  {
    idiom: "三人成虎",
    scene: "三个人说有老虎，听的人就信以为真。",
    story: "出自《战国策·魏策二》。庞葱问魏王，如果一个人说街上有虎，王信吗？王说不信。两个人说呢？王说半信半疑。三个人说呢？王说信了。",
    difficulty: 2, category: "寓言故事"
  },
  {
    idiom: "七上八下",
    scene: "形容心里慌乱不安。",
    story: "形容心神不定，忐忑不安的样子。",
    difficulty: 1, category: "日常用语"
  },
  {
    idiom: "八仙过海",
    scene: "八位神仙各显神通渡过大海。",
    story: "传说八仙过海时不用舟船，各自施展法术渡海。比喻各自拿出本领，互相竞赛。",
    difficulty: 1, category: "神话传说"
  },
  {
    idiom: "九牛一毛",
    scene: "九头牛身上的一根毛，比喻极其微小。",
    story: "出自汉代司马迁《报任安书》。司马迁说自己的死轻如鸿毛，不值一提，就像九牛身上的一根毛。",
    difficulty: 1, category: "历史典故"
  },
  {
    idiom: "十全十美",
    scene: "各方面都非常完美，没有缺陷。",
    story: "形容事物完美无缺，没有任何不足之处。",
    difficulty: 1, category: "日常用语"
  },
  {
    idiom: "百发百中",
    scene: "射一百次中一百次，形容射术高超。",
    story: "出自《战国策·西周策》。养由基是春秋时楚国的神射手，百步之外射柳叶，百发百中。",
    difficulty: 2, category: "历史典故"
  },
  {
    idiom: "千钧一发",
    scene: "千钧重量系于一根头发，比喻极其危险。",
    story: "钧是古代重量单位，一钧约三十斤。形容情况万分危急。",
    difficulty: 2, category: "日常用语"
  },
  {
    idiom: "万众一心",
    scene: "千万人一条心，形容团结一致。",
    story: "形容大家团结一致，同心协力。",
    difficulty: 1, category: "日常用语"
  },
  {
    idiom: "龙飞凤舞",
    scene: "像龙在飞凤在舞，形容书法笔势活泼。",
    story: "形容书法笔势有力，灵活舒展，也形容山势蜿蜒起伏。",
    difficulty: 2, category: "日常用语"
  },
  {
    idiom: "虎头蛇尾",
    scene: "头大如虎，尾细如蛇，比喻做事有始无终。",
    story: "比喻做事起初声势很大，后来劲头很小，有始无终。",
    difficulty: 1, category: "日常用语"
  },
  {
    idiom: "鹤立鸡群",
    scene: "鹤站在鸡群中，比喻才能出众。",
    story: "出自《世说新语·容止》。形容一个人的仪表或才能在周围一群人里显得很突出。",
    difficulty: 2, category: "历史典故"
  },
  {
    idiom: "水滴石穿",
    scene: "水不断滴落，能把石头滴穿。",
    story: "出自《汉书·枚乘传》。比喻只要坚持不懈，力量虽小也能做成难办的事。",
    difficulty: 1, category: "寓言故事"
  },
  {
    idiom: "雪中送炭",
    scene: "在下雪天给人送炭取暖，比喻在困难时给予帮助。",
    story: "出自宋代范成大《大雪送炭与芥隐》。比喻在别人急需时给予物质上或精神上的帮助。",
    difficulty: 1, category: "日常用语"
  },
  {
    idiom: "画饼充饥",
    scene: "画个饼来解饿，比喻用空想安慰自己。",
    story: "出自《三国志·魏志·卢毓传》。比喻用空想来安慰自己，不能解决实际问题。",
    difficulty: 2, category: "历史典故"
  },
  {
    idiom: "悬梁刺股",
    scene: "头发悬在梁上，用锥子刺大腿，形容刻苦学习。",
    story: "悬梁出自《太平御览》，孙敬读书时把头发系在房梁上防止打瞌睡。刺股出自《战国策》，苏秦读书困倦时用锥子刺大腿。",
    difficulty: 2, category: "历史典故"
  },
  {
    idiom: "废寝忘食",
    scene: "顾不上睡觉，忘记了吃饭，形容专心致志。",
    story: "形容非常专心努力，连睡觉吃饭都顾不上。",
    difficulty: 1, category: "日常用语"
  },
  {
    idiom: "温故知新",
    scene: "温习旧知识，获得新理解。",
    story: "出自《论语·为政》。孔子说：温故而知新，可以为师矣。比喻通过复习旧知识而获得新的理解和体会。",
    difficulty: 2, category: "历史典故"
  },
  {
    idiom: "举一反三",
    scene: "从一件事情类推而知道其他许多事情。",
    story: "出自《论语·述而》。孔子说：举一隅不以三隅反，则不复也。比喻从一件事情类推而知道其他许多事情。",
    difficulty: 2, category: "历史典故"
  },
  {
    idiom: "见义勇为",
    scene: "看到正义的事情就勇敢地去做。",
    story: "出自《论语·为政》。形容为了正义事业不顾个人安危。",
    difficulty: 1, category: "日常用语"
  }
];

// ==================== 工具函数 ====================

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function extractKeywords(text) {
  const keywordMap = {
    '月': 'moon', '日': 'sun', '山': 'mountain', '水': 'water',
    '花': 'flower', '鸟': 'bird', '风': 'wind', '雨': 'rain',
    '春': 'spring', '夏': 'summer', '秋': 'autumn', '冬': 'winter',
    '云': 'cloud', '雪': 'snow', '江': 'river', '海': 'sea'
  };
  const keywords = [];
  for (const [char, keyword] of Object.entries(keywordMap)) {
    if (text.includes(char) && !keywords.includes(keyword)) {
      keywords.push(keyword);
    }
  }
  return keywords.slice(0, 3);
}

function generateDistractors(idiom) {
  const commonChars = ['天', '地', '人', '山', '水', '风', '云', '雨', '日', '月',
    '大', '小', '上', '下', '左', '右', '前', '后', '东', '西', '南', '北',
    '龙', '虎', '鸟', '鱼', '马', '牛', '羊', '狗', '红', '黄', '蓝', '绿'];
  return shuffleArray(commonChars.filter(c => !idiom.includes(c))).slice(0, 8);
}

// ==================== 主函数 ====================

function expandPoemData() {
  console.log('📚 正在扩充诗词数据...');

  let existingPoems = [];
  try {
    const content = fs.readFileSync(POEM_DATA_PATH, 'utf-8');
    const match = content.match(/module\.exports\s*=\s*(\[[\s\S]*?\]);?\s*$/);
    if (match) {
      existingPoems = eval(match[1]);
    }
  } catch (e) {
    console.log('  创建新的诗词数据文件');
  }

  const existingTitles = new Set(existingPoems.map(p => p.title));
  let nextId = existingPoems.length > 0 ? Math.max(...existingPoems.map(p => p.id)) + 1 : 1;
  let addedCount = 0;

  for (const poem of NEW_POEMS) {
    if (existingTitles.has(poem.title)) continue;

    existingPoems.push({
      id: nextId++,
      title: poem.title,
      author: poem.author,
      dynasty: poem.dynasty,
      fullText: poem.fullText,
      puzzleSentence: poem.puzzleSentence,
      scrambledWords: shuffleArray([...poem.puzzleSentence]),
      reward: {
        wood: 20 + Math.max(0, poem.puzzleSentence.length - 5) * 5,
        poetryPoint: 100 + Math.max(0, poem.puzzleSentence.length - 5) * 10
      },
      bindSceneItem: null,
      keywords: extractKeywords(poem.fullText)
    });
    addedCount++;
  }

  const output = `/**
 * 诗词数据
 * 共 ${existingPoems.length} 首诗词
 * 最后更新：${new Date().toLocaleString('zh-CN')}
 */
module.exports = ${JSON.stringify(existingPoems, null, 2)};
`;

  fs.writeFileSync(POEM_DATA_PATH, output, 'utf-8');
  console.log(`  ✅ 新增 ${addedCount} 首诗词，共 ${existingPoems.length} 首`);
}

function expandIdiomData() {
  console.log('📖 正在扩充成语数据...');

  let existingIdioms = [];
  try {
    const content = fs.readFileSync(IDIOM_SCENES_PATH, 'utf-8');
    const match = content.match(/module\.exports\s*=\s*(\[[\s\S]*?\]);?\s*$/);
    if (match) {
      existingIdioms = eval(match[1]);
    }
  } catch (e) {
    console.log('  创建新的成语数据文件');
  }

  const existingNames = new Set(existingIdioms.map(i => i.idiom));
  let nextId = existingIdioms.length > 0 ?
    Math.max(...existingIdioms.map(i => parseInt(i.id.replace('scene_', '')) || 0)) + 1 : 1;
  let addedCount = 0;

  for (const idiom of NEW_IDIOMS) {
    if (existingNames.has(idiom.idiom)) continue;

    existingIdioms.push({
      id: `scene_${String(nextId++).padStart(3, '0')}`,
      idiom: idiom.idiom,
      characters: [...idiom.idiom],
      scene: idiom.scene,
      story: idiom.story,
      hint: `与「${idiom.idiom[0]}」和「${idiom.idiom[3]}」有关`,
      distractors: generateDistractors(idiom.idiom),
      difficulty: idiom.difficulty,
      category: idiom.category
    });
    addedCount++;
  }

  const output = `/**
 * 成语场景数据
 * 共 ${existingIdioms.length} 个成语
 * 最后更新：${new Date().toLocaleString('zh-CN')}
 */
module.exports = ${JSON.stringify(existingIdioms, null, 2)};
`;

  fs.writeFileSync(IDIOM_SCENES_PATH, output, 'utf-8');
  console.log(`  ✅ 新增 ${addedCount} 个成语，共 ${existingIdioms.length} 个`);
}

// 执行
console.log('\n╔════════════════════════════════════════╗');
console.log('║     诗词成语数据快速扩充工具 v1.0     ║');
console.log('╚════════════════════════════════════════╝\n');

expandPoemData();
expandIdiomData();

console.log('\n🎉 数据扩充完成！');
