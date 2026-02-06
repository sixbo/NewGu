/**
 * DailyPoemManager - 每日诗词管理器
 * 负责每日推荐诗词、诗词赏析、每日主题挑战
 */

const dataManager = require('./DataManager');

// 诗词主题分类
const POEM_THEMES = {
  spring: {
    name: '春日诗情',
    icon: '🌸',
    keywords: ['春', '花', '柳', '燕', '桃', '杏', '莺', '草'],
    description: '春风十里，诗意盎然'
  },
  summer: {
    name: '夏日清凉',
    icon: '🌻',
    keywords: ['夏', '荷', '蝉', '暑', '凉', '雨', '雷', '池'],
    description: '蝉鸣荷香，消暑诗篇'
  },
  autumn: {
    name: '秋思绵绵',
    icon: '🍂',
    keywords: ['秋', '月', '菊', '枫', '霜', '雁', '落叶', '桂'],
    description: '秋高气爽，思绪万千'
  },
  winter: {
    name: '冬日暖阳',
    icon: '❄️',
    keywords: ['冬', '雪', '梅', '寒', '冰', '霜', '炉', '酒'],
    description: '踏雪寻梅，温暖诗行'
  },
  moon: {
    name: '明月千里',
    icon: '🌙',
    keywords: ['月', '夜', '星', '银河', '嫦娥', '玉兔'],
    description: '举头望月，思念悠长'
  },
  love: {
    name: '相思情深',
    icon: '💕',
    keywords: ['相思', '情', '爱', '思', '念', '泪', '离别', '重逢'],
    description: '情深意切，诗寄相思'
  },
  mountain: {
    name: '山水田园',
    icon: '🏔️',
    keywords: ['山', '水', '田', '园', '林', '泉', '溪', '峰'],
    description: '寄情山水，归隐田园'
  },
  war: {
    name: '边塞豪情',
    icon: '⚔️',
    keywords: ['边', '塞', '战', '军', '将', '马', '剑', '关'],
    description: '金戈铁马，壮志豪情'
  },
  friendship: {
    name: '友情岁月',
    icon: '🤝',
    keywords: ['友', '别', '送', '酒', '知己', '故人'],
    description: '海内存知己，天涯若比邻'
  },
  life: {
    name: '人生感悟',
    icon: '🎭',
    keywords: ['人生', '岁月', '时光', '老', '少', '梦', '醒'],
    description: '人生如梦，诗中感悟'
  }
};

// 每日诗词赏析模板
const APPRECIATION_TEMPLATES = [
  '这首诗以{keyword}为意象，表达了诗人{emotion}的情感。',
  '诗人通过描绘{scene}，抒发了{emotion}之情。',
  '此诗语言{style}，意境{mood}，是{poet}的代表作之一。',
  '全诗以{keyword}贯穿，展现了{dynasty}时期的{theme}风貌。'
];

class DailyPoemManager {
  constructor() {
    this.todayPoem = null;
    this.todayTheme = null;
    this.lastUpdateDate = null;
  }

  /**
   * 初始化
   */
  init() {
    this.checkDailyUpdate();
    console.log('[DailyPoemManager] 初始化完成');
  }

  /**
   * 检查是否需要更新每日诗词
   */
  checkDailyUpdate() {
    const today = this.getTodayString();
    const savedDate = dataManager.playerData.dailyPoemDate;

    if (savedDate !== today) {
      this.generateDailyContent();
      dataManager.playerData.dailyPoemDate = today;
      dataManager.savePlayerData();
    } else {
      // 从存储中恢复
      this.todayPoem = dataManager.playerData.todayPoem;
      this.todayTheme = dataManager.playerData.todayTheme;
    }
  }

  /**
   * 获取今天的日期字符串
   */
  getTodayString() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  }

  /**
   * 生成每日内容
   */
  generateDailyContent() {
    // 选择今日主题（根据日期轮换或随机）
    this.todayTheme = this.selectTodayTheme();

    // 选择今日诗词
    this.todayPoem = this.selectTodayPoem();

    // 保存到数据
    dataManager.playerData.todayPoem = this.todayPoem;
    dataManager.playerData.todayTheme = this.todayTheme;

    console.log('[DailyPoemManager] 生成每日内容:', this.todayTheme?.name, this.todayPoem?.title);
  }

  /**
   * 选择今日主题
   */
  selectTodayTheme() {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    // 根据季节优先选择主题
    let seasonTheme;
    if (month >= 3 && month <= 5) {
      seasonTheme = 'spring';
    } else if (month >= 6 && month <= 8) {
      seasonTheme = 'summer';
    } else if (month >= 9 && month <= 11) {
      seasonTheme = 'autumn';
    } else {
      seasonTheme = 'winter';
    }

    // 特殊日期主题
    const specialDates = {
      '8-15': 'moon',      // 中秋
      '2-14': 'love',      // 情人节
      '9-10': 'friendship' // 教师节（感恩）
    };

    const dateKey = `${month}-${day}`;
    if (specialDates[dateKey]) {
      return { key: specialDates[dateKey], ...POEM_THEMES[specialDates[dateKey]] };
    }

    // 70%概率选择季节主题，30%随机
    if (Math.random() < 0.7) {
      return { key: seasonTheme, ...POEM_THEMES[seasonTheme] };
    }

    // 随机选择主题
    const themeKeys = Object.keys(POEM_THEMES);
    const randomKey = themeKeys[Math.floor(Math.random() * themeKeys.length)];
    return { key: randomKey, ...POEM_THEMES[randomKey] };
  }

  /**
   * 选择今日诗词
   */
  selectTodayPoem() {
    const poems = dataManager.getAllPoems();
    if (!poems || poems.length === 0) return null;

    // 优先选择符合今日主题的诗词
    let matchedPoems = [];
    if (this.todayTheme) {
      matchedPoems = poems.filter(poem => {
        const fullText = poem.fullText || '';
        const title = poem.title || '';
        return this.todayTheme.keywords.some(keyword =>
          fullText.includes(keyword) || title.includes(keyword)
        );
      });
    }

    // 如果没有匹配的，随机选择
    const pool = matchedPoems.length > 0 ? matchedPoems : poems;
    const selectedPoem = pool[Math.floor(Math.random() * pool.length)];

    // 生成赏析
    if (selectedPoem) {
      selectedPoem.appreciation = this.generateAppreciation(selectedPoem);
    }

    return selectedPoem;
  }

  /**
   * 生成诗词赏析
   */
  generateAppreciation(poem) {
    if (!poem) return '';

    const appreciations = [];

    // 基础信息
    appreciations.push(`《${poem.title}》是${poem.dynasty}代诗人${poem.author}的作品。`);

    // 根据诗词内容生成赏析
    const fullText = poem.fullText || '';

    // 检测意象
    const images = [];
    const imageKeywords = {
      '月': '明月',
      '花': '繁花',
      '山': '青山',
      '水': '流水',
      '风': '清风',
      '雨': '细雨',
      '雪': '白雪',
      '云': '浮云'
    };

    Object.keys(imageKeywords).forEach(key => {
      if (fullText.includes(key)) {
        images.push(imageKeywords[key]);
      }
    });

    if (images.length > 0) {
      appreciations.push(`诗中以${images.slice(0, 2).join('、')}为意象，营造出独特的意境。`);
    }

    // 检测情感
    const emotions = [];
    const emotionKeywords = {
      '思': '思念',
      '愁': '愁绪',
      '喜': '喜悦',
      '悲': '悲伤',
      '怀': '怀念',
      '恨': '遗憾',
      '爱': '深情',
      '乐': '欢乐'
    };

    Object.keys(emotionKeywords).forEach(key => {
      if (fullText.includes(key)) {
        emotions.push(emotionKeywords[key]);
      }
    });

    if (emotions.length > 0) {
      appreciations.push(`全诗流露出${emotions[0]}之情，令人动容。`);
    }

    // 添加鼓励语
    const encouragements = [
      '细细品味，定能感受诗人的心境。',
      '多读几遍，体会其中的韵味。',
      '这首诗值得反复吟诵。',
      '愿这首诗能给你带来片刻宁静。'
    ];
    appreciations.push(encouragements[Math.floor(Math.random() * encouragements.length)]);

    return appreciations.join('');
  }

  /**
   * 获取今日诗词
   */
  getTodayPoem() {
    if (!this.todayPoem) {
      this.checkDailyUpdate();
    }
    return this.todayPoem;
  }

  /**
   * 获取今日主题
   */
  getTodayTheme() {
    if (!this.todayTheme) {
      this.checkDailyUpdate();
    }
    return this.todayTheme;
  }

  /**
   * 获取今日主题挑战的诗词列表
   */
  getThemeChallengePoems() {
    if (!this.todayTheme) return [];

    const poems = dataManager.getAllPoems();
    return poems.filter(poem => {
      const fullText = poem.fullText || '';
      const title = poem.title || '';
      return this.todayTheme.keywords.some(keyword =>
        fullText.includes(keyword) || title.includes(keyword)
      );
    });
  }

  /**
   * 检查是否已阅读今日诗词
   */
  hasReadTodayPoem() {
    const today = this.getTodayString();
    return dataManager.playerData.lastReadPoemDate === today;
  }

  /**
   * 标记已阅读今日诗词
   */
  markTodayPoemRead() {
    const today = this.getTodayString();
    dataManager.playerData.lastReadPoemDate = today;
    dataManager.savePlayerData();

    // 给予阅读奖励
    const reward = { poetryPoint: 20 };
    dataManager.addResources(reward);

    return reward;
  }

  /**
   * 获取诗词分类统计
   */
  getPoemCategoryStats() {
    const poems = dataManager.getAllPoems();
    const unlockedPoems = dataManager.playerData.unlockedPoems || [];
    const stats = {};

    Object.keys(POEM_THEMES).forEach(key => {
      const theme = POEM_THEMES[key];
      const matchedPoems = poems.filter(poem => {
        const fullText = poem.fullText || '';
        const title = poem.title || '';
        return theme.keywords.some(keyword =>
          fullText.includes(keyword) || title.includes(keyword)
        );
      });

      const unlockedCount = matchedPoems.filter(p =>
        unlockedPoems.includes(p.id)
      ).length;

      stats[key] = {
        ...theme,
        total: matchedPoems.length,
        unlocked: unlockedCount
      };
    });

    return stats;
  }

  /**
   * 获取诗人统计
   */
  getPoetStats() {
    const poems = dataManager.getAllPoems();
    const unlockedPoems = dataManager.playerData.unlockedPoems || [];
    const poetStats = {};

    poems.forEach(poem => {
      const poet = poem.author;
      if (!poetStats[poet]) {
        poetStats[poet] = {
          name: poet,
          dynasty: poem.dynasty,
          total: 0,
          unlocked: 0,
          poems: []
        };
      }
      poetStats[poet].total++;
      poetStats[poet].poems.push(poem);
      if (unlockedPoems.includes(poem.id)) {
        poetStats[poet].unlocked++;
      }
    });

    return poetStats;
  }

  /**
   * 获取朝代统计
   */
  getDynastyStats() {
    const poems = dataManager.getAllPoems();
    const unlockedPoems = dataManager.playerData.unlockedPoems || [];
    const dynastyStats = {};

    poems.forEach(poem => {
      const dynasty = poem.dynasty;
      if (!dynastyStats[dynasty]) {
        dynastyStats[dynasty] = {
          name: dynasty,
          total: 0,
          unlocked: 0
        };
      }
      dynastyStats[dynasty].total++;
      if (unlockedPoems.includes(poem.id)) {
        dynastyStats[dynasty].unlocked++;
      }
    });

    return dynastyStats;
  }
}

// 导出单例
module.exports = new DailyPoemManager();
