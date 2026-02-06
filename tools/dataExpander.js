/**
 * 诗词成语数据扩充工具
 * 用于快速批量扩充诗词和成语数据库
 *
 * 使用方法：
 * 1. 在线API方式：node dataExpander.js --api
 * 2. 本地文件方式：node dataExpander.js --file input.txt
 * 3. 交互式方式：node dataExpander.js --interactive
 */

const fs = require('fs');
const path = require('path');

// 数据文件路径
const POEM_DATA_PATH = path.join(__dirname, '../data/poemData.js');
const IDIOM_SCENES_PATH = path.join(__dirname, '../data/idiomScenes.js');
const IDIOM_DATA_PATH = path.join(__dirname, '../data/idiomData.js');

/**
 * 诗词数据生成器
 */
class PoemDataGenerator {
  constructor() {
    this.existingPoems = this.loadExistingPoems();
    this.nextId = this.getNextId();
  }

  loadExistingPoems() {
    try {
      const content = fs.readFileSync(POEM_DATA_PATH, 'utf-8');
      const match = content.match(/module\.exports\s*=\s*(\[[\s\S]*\]);?/);
      if (match) {
        return eval(match[1]);
      }
    } catch (e) {
      console.log('无法加载现有诗词数据，将创建新文件');
    }
    return [];
  }

  getNextId() {
    if (this.existingPoems.length === 0) return 1;
    return Math.max(...this.existingPoems.map(p => p.id)) + 1;
  }

  /**
   * 从简单格式生成完整诗词数据
   * 输入格式：
   * 标题|作者|朝代|全文|拼图句子
   */
  generateFromSimpleFormat(line) {
    const parts = line.split('|').map(s => s.trim());
    if (parts.length < 5) {
      console.error('格式错误，需要：标题|作者|朝代|全文|拼图句子');
      return null;
    }

    const [title, author, dynasty, fullText, puzzleSentence] = parts;

    // 自动生成打乱的字
    const scrambledWords = this.shuffleArray([...puzzleSentence]);

    // 根据句子长度计算奖励
    const baseWood = 20;
    const basePoint = 100;
    const lengthBonus = Math.max(0, puzzleSentence.length - 5) * 5;

    return {
      id: this.nextId++,
      title,
      author,
      dynasty,
      fullText,
      puzzleSentence,
      scrambledWords,
      reward: {
        wood: baseWood + lengthBonus,
        poetryPoint: basePoint + lengthBonus * 2
      },
      bindSceneItem: null,
      keywords: this.extractKeywords(fullText)
    };
  }

  shuffleArray(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  extractKeywords(text) {
    // 简单的关键词提取（可以扩展）
    const keywordMap = {
      '月': 'moon', '日': 'sun', '山': 'mountain', '水': 'water',
      '花': 'flower', '鸟': 'bird', '风': 'wind', '雨': 'rain',
      '春': 'spring', '夏': 'summer', '秋': 'autumn', '冬': 'winter',
      '云': 'cloud', '雪': 'snow', '江': 'river', '海': 'sea',
      '树': 'tree', '草': 'grass', '星': 'star', '天': 'sky',
      '酒': 'wine', '剑': 'sword', '马': 'horse', '船': 'boat'
    };

    const keywords = [];
    for (const [char, keyword] of Object.entries(keywordMap)) {
      if (text.includes(char) && !keywords.includes(keyword)) {
        keywords.push(keyword);
      }
    }
    return keywords.slice(0, 3);
  }

  /**
   * 批量添加诗词
   */
  addPoems(poemsData) {
    const newPoems = [];
    for (const data of poemsData) {
      if (typeof data === 'string') {
        const poem = this.generateFromSimpleFormat(data);
        if (poem) newPoems.push(poem);
      } else {
        newPoems.push({ ...data, id: this.nextId++ });
      }
    }

    this.existingPoems.push(...newPoems);
    return newPoems;
  }

  /**
   * 保存到文件
   */
  save() {
    const content = `/**
 * 诗词数据
 * 共 ${this.existingPoems.length} 首诗词
 * 最后更新：${new Date().toLocaleString('zh-CN')}
 */
module.exports = ${JSON.stringify(this.existingPoems, null, 2)};
`;
    fs.writeFileSync(POEM_DATA_PATH, content, 'utf-8');
    console.log(`✅ 诗词数据已保存，共 ${this.existingPoems.length} 首`);
  }
}

/**
 * 成语数据生成器
 */
class IdiomDataGenerator {
  constructor() {
    this.existingIdioms = this.loadExistingIdioms();
    this.nextId = this.getNextId();
  }

  loadExistingIdioms() {
    try {
      const content = fs.readFileSync(IDIOM_SCENES_PATH, 'utf-8');
      const match = content.match(/module\.exports\s*=\s*(\[[\s\S]*\]);?/);
      if (match) {
        return eval(match[1]);
      }
    } catch (e) {
      console.log('无法加载现有成语数据，将创建新文件');
    }
    return [];
  }

  getNextId() {
    if (this.existingIdioms.length === 0) return 1;
    const maxId = Math.max(...this.existingIdioms.map(i => {
      const num = parseInt(i.id.replace('scene_', ''));
      return isNaN(num) ? 0 : num;
    }));
    return maxId + 1;
  }

  /**
   * 从简单格式生成完整成语数据
   * 输入格式：
   * 成语|场景描述|典故|难度(1-3)|分类
   */
  generateFromSimpleFormat(line) {
    const parts = line.split('|').map(s => s.trim());
    if (parts.length < 5) {
      console.error('格式错误，需要：成语|场景描述|典故|难度|分类');
      return null;
    }

    const [idiom, scene, story, difficultyStr, category] = parts;

    if (idiom.length !== 4) {
      console.error(`成语必须是4个字：${idiom}`);
      return null;
    }

    const difficulty = parseInt(difficultyStr) || 1;
    const characters = [...idiom];

    // 生成干扰字
    const distractors = this.generateDistractors(idiom, scene + story);

    // 生成提示
    const hint = this.generateHint(idiom);

    return {
      id: `scene_${String(this.nextId++).padStart(3, '0')}`,
      idiom,
      characters,
      scene,
      story,
      hint,
      distractors,
      difficulty: Math.min(3, Math.max(1, difficulty)),
      category
    };
  }

  generateDistractors(idiom, context) {
    // 常用干扰字库
    const commonChars = [
      '天', '地', '人', '山', '水', '风', '云', '雨', '日', '月',
      '大', '小', '上', '下', '左', '右', '前', '后', '东', '西',
      '南', '北', '春', '夏', '秋', '冬', '金', '木', '火', '土',
      '龙', '虎', '鸟', '鱼', '马', '牛', '羊', '狗', '猫', '鸡',
      '红', '黄', '蓝', '绿', '白', '黑', '青', '紫', '灰', '橙',
      '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
      '百', '千', '万', '亿', '走', '跑', '跳', '飞', '游', '爬',
      '看', '听', '说', '读', '写', '想', '做', '吃', '喝', '睡'
    ];

    // 从上下文中提取相关字
    const contextChars = [...new Set([...context])].filter(c =>
      !idiom.includes(c) && /[\u4e00-\u9fa5]/.test(c)
    );

    // 混合选择
    const candidates = [...contextChars, ...commonChars].filter(c => !idiom.includes(c));
    const shuffled = this.shuffleArray([...new Set(candidates)]);

    return shuffled.slice(0, 8);
  }

  generateHint(idiom) {
    const chars = [...idiom];
    return `与「${chars[0]}」和「${chars[chars.length - 1]}」有关`;
  }

  shuffleArray(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  /**
   * 批量添加成语
   */
  addIdioms(idiomsData) {
    const newIdioms = [];
    for (const data of idiomsData) {
      if (typeof data === 'string') {
        const idiom = this.generateFromSimpleFormat(data);
        if (idiom) newIdioms.push(idiom);
      } else {
        newIdioms.push({ ...data, id: `scene_${String(this.nextId++).padStart(3, '0')}` });
      }
    }

    this.existingIdioms.push(...newIdioms);
    return newIdioms;
  }

  /**
   * 保存到文件
   */
  save() {
    const content = `/**
 * 成语场景数据
 * 共 ${this.existingIdioms.length} 个成语
 * 最后更新：${new Date().toLocaleString('zh-CN')}
 *
 * 数据结构说明：
 * - id: 唯一标识符
 * - idiom: 成语（4个字）
 * - characters: 组成成语的4个字的数组
 * - scene: 场景描述（简短）
 * - story: 成语典故（详细）
 * - hint: 提示信息
 * - distractors: 8个干扰字
 * - difficulty: 难度等级 (1-3)
 * - category: 分类
 */
module.exports = ${JSON.stringify(this.existingIdioms, null, 2)};
`;
    fs.writeFileSync(IDIOM_SCENES_PATH, content, 'utf-8');
    console.log(`✅ 成语数据已保存，共 ${this.existingIdioms.length} 个`);
  }
}

// ==================== 预置数据 ====================

// 可以直接添加的诗词数据（简单格式）
const PRESET_POEMS = [
  // 格式：标题|作者|朝代|全文|拼图句子
  '江雪|柳宗元|唐|千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。|千山鸟飞绝',
  '悯农|李绅|唐|锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。|粒粒皆辛苦',
  '游子吟|孟郊|唐|慈母手中线，游子身上衣。临行密密缝，意恐迟迟归。谁言寸草心，报得三春晖。|谁言寸草心',
  '出塞|王昌龄|唐|秦时明月汉时关，万里长征人未还。但使龙城飞将在，不教胡马度阴山。|但使龙城飞将在',
  '凉州词|王翰|唐|葡萄美酒夜光杯，欲饮琵琶马上催。醉卧沙场君莫笑，古来征战几人回。|醉卧沙场君莫笑',
  '送元二使安西|王维|唐|渭城朝雨浥轻尘，客舍青青柳色新。劝君更尽一杯酒，西出阳关无故人。|西出阳关无故人',
  '九月九日忆山东兄弟|王维|唐|独在异乡为异客，每逢佳节倍思亲。遥知兄弟登高处，遍插茱萸少一人。|每逢佳节倍思亲',
  '枫桥夜泊|张继|唐|月落乌啼霜满天，江枫渔火对愁眠。姑苏城外寒山寺，夜半钟声到客船。|夜半钟声到客船',
  '早发白帝城|李白|唐|朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。|轻舟已过万重山',
  '望天门山|李白|唐|天门中断楚江开，碧水东流至此回。两岸青山相对出，孤帆一片日边来。|两岸青山相对出',
  '黄鹤楼送孟浩然之广陵|李白|唐|故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。|孤帆远影碧空尽',
  '绝句|杜甫|唐|两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。|两个黄鹂鸣翠柳',
  '江南逢李龟年|杜甫|唐|岐王宅里寻常见，崔九堂前几度闻。正是江南好风景，落花时节又逢君。|正是江南好风景',
  '回乡偶书|贺知章|唐|少小离家老大回，乡音无改鬓毛衰。儿童相见不相识，笑问客从何处来。|儿童相见不相识',
  '咏柳|贺知章|唐|碧玉妆成一树高，万条垂下绿丝绦。不知细叶谁裁出，二月春风似剪刀。|二月春风似剪刀',
  '滁州西涧|韦应物|唐|独怜幽草涧边生，上有黄鹂深树鸣。春潮带雨晚来急，野渡无人舟自横。|野渡无人舟自横',
  '题西林壁|苏轼|宋|横看成岭侧成峰，远近高低各不同。不识庐山真面目，只缘身在此山中。|不识庐山真面目',
  '饮湖上初晴后雨|苏轼|宋|水光潋滟晴方好，山色空蒙雨亦奇。欲把西湖比西子，淡妆浓抹总相宜。|欲把西湖比西子',
  '惠崇春江晚景|苏轼|宋|竹外桃花三两枝，春江水暖鸭先知。蒌蒿满地芦芽短，正是河豚欲上时。|春江水暖鸭先知',
  '泊船瓜洲|王安石|宋|京口瓜洲一水间，钟山只隔数重山。春风又绿江南岸，明月何时照我还。|春风又绿江南岸'
];

// 可以直接添加的成语数据（简单格式）
const PRESET_IDIOMS = [
  // 格式：成语|场景描述|典故|难度|分类
  '一箭双雕|一支箭射中两只雕，比喻一举两得。|出自《北史·长孙晟传》。长孙晟随使者出使突厥，突厥可汗让他射雕，他一箭射中两只雕，从此名声大振。|2|历史典故',
  '三人成虎|三个人说有老虎，听的人就信以为真。|出自《战国策·魏策二》。庞葱问魏王，如果一个人说街上有虎，王信吗？王说不信。两个人说呢？王说半信半疑。三个人说呢？王说信了。比喻谣言重复多次就会被当作事实。|2|寓言故事',
  '四面楚歌|四面都是楚国的歌声，形容孤立无援。|出自《史记·项羽本纪》。项羽被刘邦围困在垓下，夜里听到四面都是楚歌，以为楚地已被汉军占领，军心涣散。|2|历史典故',
  '五十步笑百步|逃跑五十步的人嘲笑逃跑一百步的人。|出自《孟子·梁惠王上》。孟子用这个比喻告诉梁惠王，他的政策和邻国没有本质区别，只是程度不同。比喻自己跟别人有同样的缺点，只是程度轻些，却讥笑别人。|2|寓言故事',
  '六神无主|六神都没有主意，形容惊慌失措。|六神指心、肺、肝、肾、脾、胆六脏之神。形容惊慌着急，没有主意，不知如何才好。|1|日常用语',
  '七上八下|形容心里慌乱不安。|形容心神不定，忐忑不安的样子。|1|日常用语',
  '八仙过海|八位神仙各显神通渡过大海。|传说八仙过海时不用舟船，各自施展法术渡海。比喻各自拿出本领，互相竞赛。|1|神话传说',
  '九牛一毛|九头牛身上的一根毛，比喻极其微小。|出自汉代司马迁《报任安书》。司马迁说自己的死轻如鸿毛，不值一提，就像九牛身上的一根毛。|1|历史典故',
  '十全十美|各方面都非常完美，没有缺陷。|形容事物完美无缺，没有任何不足之处。|1|日常用语',
  '百发百中|射一百次中一百次，形容射术高超。|出自《战国策·西周策》。养由基是春秋时楚国的神射手，百步之外射柳叶，百发百中。|2|历史典故',
  '千钧一发|千钧重量系于一根头发，比喻极其危险。|钧是古代重量单位，一钧约三十斤。形容情况万分危急。|2|日常用语',
  '万众一心|千万人一条心，形容团结一致。|形容大家团结一致，同心协力。|1|日常用语',
  '水滴石穿|水不断滴落，能把石头滴穿。|出自《汉书·枚乘传》。比喻只要坚持不懈，力量虽小也能做成难办的事。|1|寓言故事',
  '火中取栗|从火中取出栗子，比喻冒险为别人出力。|出自法国寓言。猴子骗猫从火中取栗子，猫爪子被烧伤，栗子却被猴子吃了。比喻被人利用，冒险出力却一无所得。|2|寓言故事',
  '风吹草动|风一吹草就动，比喻轻微的动静。|形容轻微的动静或变故。|1|日常用语',
  '雪中送炭|在下雪天给人送炭取暖，比喻在困难时给予帮助。|出自宋代范成大《大雪送炭与芥隐》。比喻在别人急需时给予物质上或精神上的帮助。|1|日常用语',
  '画饼充饥|画个饼来解饿，比喻用空想安慰自己。|出自《三国志·魏志·卢毓传》。比喻用空想来安慰自己，不能解决实际问题。|2|历史典故',
  '对症下药|针对病症开药方，比喻针对问题采取措施。|出自《三国志·魏志·华佗传》。华佗给两个症状相同的病人开了不同的药，因为病因不同。比喻针对具体情况采取有效措施。|2|历史典故',
  '鸡犬不宁|鸡和狗都不得安宁，形容骚扰得很厉害。|形容骚扰得厉害，连鸡狗都不得安宁。|1|日常用语',
  '龙飞凤舞|像龙在飞凤在舞，形容书法笔势活泼。|形容书法笔势有力，灵活舒展，也形容山势蜿蜒起伏。|2|日常用语'
];

// ==================== 主程序 ====================

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    showHelp();
    return;
  }

  const command = args[0];

  switch (command) {
    case '--add-poems':
      addPresetPoems();
      break;
    case '--add-idioms':
      addPresetIdioms();
      break;
    case '--add-all':
      addPresetPoems();
      addPresetIdioms();
      break;
    case '--file':
      if (args[1]) {
        processFile(args[1]);
      } else {
        console.error('请指定输入文件路径');
      }
      break;
    case '--help':
    default:
      showHelp();
  }
}

function showHelp() {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║           诗词成语数据扩充工具 v1.0                        ║
╚════════════════════════════════════════════════════════════╝

使用方法：
  node dataExpander.js [命令]

命令：
  --add-poems    添加预置的诗词数据（${PRESET_POEMS.length}首）
  --add-idioms   添加预置的成语数据（${PRESET_IDIOMS.length}个）
  --add-all      添加所有预置数据
  --file <path>  从文件批量导入数据
  --help         显示帮助信息

文件格式：
  诗词格式（每行一首）：
    标题|作者|朝代|全文|拼图句子

  成语格式（每行一个）：
    成语|场景描述|典故|难度(1-3)|分类

示例：
  node dataExpander.js --add-all
  node dataExpander.js --file poems.txt
`);
}

function addPresetPoems() {
  console.log('正在添加预置诗词数据...');
  const generator = new PoemDataGenerator();
  const added = generator.addPoems(PRESET_POEMS);
  generator.save();
  console.log(`✅ 成功添加 ${added.length} 首诗词`);
}

function addPresetIdioms() {
  console.log('正在添加预置成语数据...');
  const generator = new IdiomDataGenerator();
  const added = generator.addIdioms(PRESET_IDIOMS);
  generator.save();
  console.log(`✅ 成功添加 ${added.length} 个成语`);
}

function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n').filter(l => l.trim());

    // 判断是诗词还是成语（根据第一行的格式）
    const firstLine = lines[0];
    const parts = firstLine.split('|');

    if (parts.length >= 5) {
      // 检查是否是成语（第一部分是4个字）
      if (parts[0].trim().length === 4) {
        console.log('检测到成语数据格式...');
        const generator = new IdiomDataGenerator();
        const added = generator.addIdioms(lines);
        generator.save();
        console.log(`✅ 成功添加 ${added.length} 个成语`);
      } else {
        console.log('检测到诗词数据格式...');
        const generator = new PoemDataGenerator();
        const added = generator.addPoems(lines);
        generator.save();
        console.log(`✅ 成功添加 ${added.length} 首诗词`);
      }
    } else {
      console.error('无法识别文件格式，请检查数据格式');
    }
  } catch (e) {
    console.error('读取文件失败：', e.message);
  }
}

// 导出类供其他模块使用
module.exports = {
  PoemDataGenerator,
  IdiomDataGenerator,
  PRESET_POEMS,
  PRESET_IDIOMS
};

// 如果直接运行此脚本
if (require.main === module) {
  main();
}
