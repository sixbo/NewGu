/**
 * 成就数据（增强版）
 * 包含更多趣味成就和诗人主题成就
 */
module.exports = [
  // ==================== 答题成就 ====================
  {
    id: 'puzzle_1',
    name: '初窥门径',
    description: '完成1次诗词填字',
    icon: '📝',
    category: 'puzzle',
    target: { type: 'puzzle_complete', count: 1 },
    reward: { wood: 20, poetryPoint: 50, poetryNote: 1 }
  },
  {
    id: 'puzzle_10',
    name: '小有所成',
    description: '完成10次诗词填字',
    icon: '📚',
    category: 'puzzle',
    target: { type: 'puzzle_complete', count: 10 },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 }
  },
  {
    id: 'puzzle_50',
    name: '学富五车',
    description: '完成50次诗词填字',
    icon: '🎓',
    category: 'puzzle',
    target: { type: 'puzzle_complete', count: 50 },
    reward: { wood: 150, poetryPoint: 500, poetryNote: 10 }
  },
  {
    id: 'puzzle_100',
    name: '博古通今',
    description: '完成100次诗词填字',
    icon: '👑',
    category: 'puzzle',
    target: { type: 'puzzle_complete', count: 100 },
    reward: { wood: 300, poetryPoint: 1000, poetryNote: 20 }
  },
  {
    id: 'puzzle_500',
    name: '诗词泰斗',
    description: '完成500次诗词填字',
    icon: '🏆',
    category: 'puzzle',
    target: { type: 'puzzle_complete', count: 500 },
    reward: { wood: 800, poetryPoint: 3000, poetryNote: 50 }
  },
  {
    id: 'puzzle_streak_5',
    name: '小试牛刀',
    description: '诗词答题连续答对5题',
    icon: '⚡',
    category: 'puzzle',
    target: { type: 'puzzle_streak', count: 5 },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 }
  },
  {
    id: 'puzzle_streak_10',
    name: '势如破竹',
    description: '诗词答题连续答对10题',
    icon: '🔥',
    category: 'puzzle',
    target: { type: 'puzzle_streak', count: 10 },
    reward: { wood: 150, poetryPoint: 400, poetryNote: 8 }
  },
  {
    id: 'puzzle_streak_20',
    name: '所向披靡',
    description: '诗词答题连续答对20题',
    icon: '💫',
    category: 'puzzle',
    target: { type: 'puzzle_streak', count: 20 },
    reward: { wood: 300, poetryPoint: 800, poetryNote: 15 }
  },

  // ==================== 成语成就 ====================
  {
    id: 'idiom_1',
    name: '成语新手',
    description: '完成1次成语答题',
    icon: '🔍',
    category: 'idiom',
    target: { type: 'idiom_complete', count: 1 },
    reward: { wood: 20, poetryPoint: 50, poetryNote: 1 }
  },
  {
    id: 'idiom_10',
    name: '成语达人',
    description: '完成10次成语答题',
    icon: '🔎',
    category: 'idiom',
    target: { type: 'idiom_complete', count: 10 },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 }
  },
  {
    id: 'idiom_50',
    name: '成语大师',
    description: '完成50次成语答题',
    icon: '🏆',
    category: 'idiom',
    target: { type: 'idiom_complete', count: 50 },
    reward: { wood: 150, poetryPoint: 500, poetryNote: 10 }
  },
  {
    id: 'idiom_100',
    name: '成语宗师',
    description: '完成100次成语答题',
    icon: '👑',
    category: 'idiom',
    target: { type: 'idiom_complete', count: 100 },
    reward: { wood: 300, poetryPoint: 1000, poetryNote: 20 }
  },
  {
    id: 'idiom_streak_5',
    name: '连击新星',
    description: '成语答题连续答对5题',
    icon: '⚡',
    category: 'idiom',
    target: { type: 'idiom_streak', count: 5 },
    reward: { wood: 80, poetryPoint: 200, poetryNote: 5 }
  },
  {
    id: 'idiom_streak_10',
    name: '连击达人',
    description: '成语答题连续答对10题',
    icon: '🌟',
    category: 'idiom',
    target: { type: 'idiom_streak', count: 10 },
    reward: { wood: 200, poetryPoint: 500, poetryNote: 15 }
  },

  // ==================== 诗人主题成就 ====================
  {
    id: 'poet_libai',
    name: '李白门徒',
    description: '答对所有李白的诗词',
    icon: '🍶',
    category: 'poet',
    target: { type: 'poet_complete', poet: '李白' },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 12 }
  },
  {
    id: 'poet_dufu',
    name: '杜甫知音',
    description: '答对所有杜甫的诗词',
    icon: '🏚️',
    category: 'poet',
    target: { type: 'poet_complete', poet: '杜甫' },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 12 }
  },
  {
    id: 'poet_baijuyi',
    name: '白居易传人',
    description: '答对所有白居易的诗词',
    icon: '🎸',
    category: 'poet',
    target: { type: 'poet_complete', poet: '白居易' },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 12 }
  },
  {
    id: 'poet_wangwei',
    name: '王维追随者',
    description: '答对所有王维的诗词',
    icon: '🏔️',
    category: 'poet',
    target: { type: 'poet_complete', poet: '王维' },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 12 }
  },
  {
    id: 'poet_sushi',
    name: '苏轼粉丝',
    description: '答对所有苏轼的诗词',
    icon: '🌙',
    category: 'poet',
    target: { type: 'poet_complete', poet: '苏轼' },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 12 }
  },
  {
    id: 'poet_liqingzhao',
    name: '易安居士',
    description: '答对所有李清照的诗词',
    icon: '🌺',
    category: 'poet',
    target: { type: 'poet_complete', poet: '李清照' },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 12 }
  },

  // ==================== 朝代主题成就 ====================
  {
    id: 'dynasty_tang',
    name: '唐诗爱好者',
    description: '答对10首唐诗',
    icon: '🏯',
    category: 'dynasty',
    target: { type: 'dynasty_complete', dynasty: '唐', count: 10 },
    reward: { wood: 150, poetryPoint: 400, poetryNote: 8 }
  },
  {
    id: 'dynasty_song',
    name: '宋词鉴赏家',
    description: '答对10首宋词',
    icon: '🎭',
    category: 'dynasty',
    target: { type: 'dynasty_complete', dynasty: '宋', count: 10 },
    reward: { wood: 150, poetryPoint: 400, poetryNote: 8 }
  },

  // ==================== 限时挑战成就 ====================
  {
    id: 'challenge_first',
    name: '初次挑战',
    description: '完成1次限时挑战',
    icon: '⏱️',
    category: 'challenge',
    target: { type: 'challenge_complete', count: 1 },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 }
  },
  {
    id: 'challenge_10',
    name: '挑战达人',
    description: '完成10次限时挑战',
    icon: '🎯',
    category: 'challenge',
    target: { type: 'challenge_complete', count: 10 },
    reward: { wood: 150, poetryPoint: 400, poetryNote: 8 }
  },
  {
    id: 'challenge_score_200',
    name: '小有成就',
    description: '单次挑战得分超过200',
    icon: '📊',
    category: 'challenge',
    target: { type: 'challenge_score', count: 200 },
    reward: { wood: 100, poetryPoint: 300, poetryNote: 5 }
  },
  {
    id: 'challenge_score_500',
    name: '高分选手',
    description: '单次挑战得分超过500',
    icon: '🏅',
    category: 'challenge',
    target: { type: 'challenge_score', count: 500 },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 12 }
  },
  {
    id: 'challenge_score_1000',
    name: '挑战王者',
    description: '单次挑战得分超过1000',
    icon: '👑',
    category: 'challenge',
    target: { type: 'challenge_score', count: 1000 },
    reward: { wood: 500, poetryPoint: 1500, poetryNote: 30 }
  },
  {
    id: 'challenge_combo_5',
    name: '连击新手',
    description: '挑战中达成5连击',
    icon: '🔥',
    category: 'challenge',
    target: { type: 'challenge_combo', count: 5 },
    reward: { wood: 80, poetryPoint: 200, poetryNote: 4 }
  },
  {
    id: 'challenge_combo_10',
    name: '连击大师',
    description: '挑战中达成10连击',
    icon: '💥',
    category: 'challenge',
    target: { type: 'challenge_combo', count: 10 },
    reward: { wood: 200, poetryPoint: 500, poetryNote: 10 }
  },
  {
    id: 'challenge_perfect',
    name: '完美挑战',
    description: '单次挑战零失误（至少答对10题）',
    icon: '✨',
    category: 'challenge',
    target: { type: 'challenge_perfect', count: 10 },
    reward: { wood: 300, poetryPoint: 800, poetryNote: 15 }
  },

  // ==================== 收集成就 ====================
  {
    id: 'collect_poem_10',
    name: '诗词收藏家',
    description: '收集10首诗词',
    icon: '📖',
    category: 'collect',
    target: { type: 'poem_collect', count: 10 },
    reward: { wood: 100, poetryPoint: 300, poetryNote: 5 }
  },
  {
    id: 'collect_poem_30',
    name: '诗词爱好者',
    description: '收集30首诗词',
    icon: '📚',
    category: 'collect',
    target: { type: 'poem_collect', count: 30 },
    reward: { wood: 200, poetryPoint: 500, poetryNote: 10 }
  },
  {
    id: 'collect_poem_50',
    name: '诗词鉴赏家',
    description: '收集50首诗词',
    icon: '📜',
    category: 'collect',
    target: { type: 'poem_collect', count: 50 },
    reward: { wood: 300, poetryPoint: 800, poetryNote: 15 }
  },
  {
    id: 'collect_poem_100',
    name: '诗词博物馆',
    description: '收集100首诗词',
    icon: '🏛️',
    category: 'collect',
    target: { type: 'poem_collect', count: 100 },
    reward: { wood: 500, poetryPoint: 1500, poetryNote: 30 }
  },
  {
    id: 'collect_idiom_10',
    name: '成语入门',
    description: '收集10个成语',
    icon: '📗',
    category: 'collect',
    target: { type: 'idiom_collect', count: 10 },
    reward: { wood: 80, poetryPoint: 200, poetryNote: 4 }
  },
  {
    id: 'collect_idiom_30',
    name: '成语宝库',
    description: '收集30个成语',
    icon: '📕',
    category: 'collect',
    target: { type: 'idiom_collect', count: 30 },
    reward: { wood: 200, poetryPoint: 500, poetryNote: 10 }
  },
  {
    id: 'collect_idiom_50',
    name: '成语大全',
    description: '收集50个成语',
    icon: '📘',
    category: 'collect',
    target: { type: 'idiom_collect', count: 50 },
    reward: { wood: 400, poetryPoint: 1000, poetryNote: 20 }
  },

  // ==================== 建造成就 ====================
  {
    id: 'build_1',
    name: '初建家园',
    description: '建造第1个景观',
    icon: '🏠',
    category: 'build',
    target: { type: 'build_count', count: 1 },
    reward: { wood: 30, poetryPoint: 100, poetryNote: 2 }
  },
  {
    id: 'build_5',
    name: '小有规模',
    description: '建造5个景观',
    icon: '🏡',
    category: 'build',
    target: { type: 'build_count', count: 5 },
    reward: { wood: 100, poetryPoint: 300, poetryNote: 5 }
  },
  {
    id: 'build_9',
    name: '家园满员',
    description: '建造9个景观（填满家园）',
    icon: '🏰',
    category: 'build',
    target: { type: 'build_count', count: 9 },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 15 }
  },
  {
    id: 'build_25',
    name: '建筑大师',
    description: '累计建造25个景观',
    icon: '🏗️',
    category: 'build',
    target: { type: 'build_total', count: 25 },
    reward: { wood: 400, poetryPoint: 1000, poetryNote: 20 }
  },
  {
    id: 'upgrade_1',
    name: '精益求精',
    description: '升级1个景观',
    icon: '⬆️',
    category: 'build',
    target: { type: 'upgrade_count', count: 1 },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 }
  },
  {
    id: 'upgrade_10',
    name: '匠心独运',
    description: '升级10次景观',
    icon: '🔧',
    category: 'build',
    target: { type: 'upgrade_count', count: 10 },
    reward: { wood: 200, poetryPoint: 500, poetryNote: 10 }
  },
  {
    id: 'upgrade_max',
    name: '登峰造极',
    description: '将一个景观升至满级',
    icon: '⭐',
    category: 'build',
    target: { type: 'upgrade_max', count: 1 },
    reward: { wood: 300, poetryPoint: 800, poetryNote: 15 }
  },

  // ==================== 繁荣度成就 ====================
  {
    id: 'prosperity_50',
    name: '初具繁华',
    description: '繁荣度达到50',
    icon: '🌱',
    category: 'prosperity',
    target: { type: 'prosperity', count: 50 },
    reward: { wood: 100, poetryPoint: 300, poetryNote: 5 }
  },
  {
    id: 'prosperity_100',
    name: '欣欣向荣',
    description: '繁荣度达到100',
    icon: '🌿',
    category: 'prosperity',
    target: { type: 'prosperity', count: 100 },
    reward: { wood: 200, poetryPoint: 600, poetryNote: 10 }
  },
  {
    id: 'prosperity_200',
    name: '繁花似锦',
    description: '繁荣度达到200',
    icon: '🌸',
    category: 'prosperity',
    target: { type: 'prosperity', count: 200 },
    reward: { wood: 400, poetryPoint: 1000, poetryNote: 20 }
  },
  {
    id: 'prosperity_500',
    name: '盛世华章',
    description: '繁荣度达到500',
    icon: '🌺',
    category: 'prosperity',
    target: { type: 'prosperity', count: 500 },
    reward: { wood: 600, poetryPoint: 1500, poetryNote: 30 }
  },
  {
    id: 'prosperity_1000',
    name: '诗境仙居',
    description: '繁荣度达到1000',
    icon: '🏯',
    category: 'prosperity',
    target: { type: 'prosperity', count: 1000 },
    reward: { wood: 1000, poetryPoint: 3000, poetryNote: 60 }
  },

  // ==================== 签到成就 ====================
  {
    id: 'signin_7',
    name: '坚持一周',
    description: '累计签到7天',
    icon: '📅',
    category: 'signin',
    target: { type: 'signin_total', count: 7 },
    reward: { wood: 100, poetryPoint: 300, poetryNote: 5 }
  },
  {
    id: 'signin_30',
    name: '月度常客',
    description: '累计签到30天',
    icon: '🗓️',
    category: 'signin',
    target: { type: 'signin_total', count: 30 },
    reward: { wood: 300, poetryPoint: 800, poetryNote: 15 }
  },
  {
    id: 'signin_100',
    name: '百日坚持',
    description: '累计签到100天',
    icon: '📆',
    category: 'signin',
    target: { type: 'signin_total', count: 100 },
    reward: { wood: 600, poetryPoint: 1500, poetryNote: 30 }
  },
  {
    id: 'signin_365',
    name: '全年无休',
    description: '累计签到365天',
    icon: '🎊',
    category: 'signin',
    target: { type: 'signin_total', count: 365 },
    reward: { wood: 2000, poetryPoint: 5000, poetryNote: 100 }
  },
  {
    id: 'signin_streak_7',
    name: '连续七天',
    description: '连续签到7天',
    icon: '🔥',
    category: 'signin',
    target: { type: 'signin_streak', count: 7 },
    reward: { wood: 150, poetryPoint: 400, poetryNote: 8 }
  },
  {
    id: 'signin_streak_30',
    name: '月度全勤',
    description: '连续签到30天',
    icon: '💪',
    category: 'signin',
    target: { type: 'signin_streak', count: 30 },
    reward: { wood: 500, poetryPoint: 1200, poetryNote: 25 }
  },

  // ==================== 社交成就 ====================
  {
    id: 'visit_1',
    name: '初次拜访',
    description: '访问1次好友家园',
    icon: '👋',
    category: 'social',
    target: { type: 'visit_count', count: 1 },
    reward: { wood: 20, poetryPoint: 50, poetryNote: 1 }
  },
  {
    id: 'visit_10',
    name: '社交达人',
    description: '访问10次好友家园',
    icon: '🤝',
    category: 'social',
    target: { type: 'visit_count', count: 10 },
    reward: { wood: 80, poetryPoint: 200, poetryNote: 5 }
  },
  {
    id: 'visit_50',
    name: '人气之星',
    description: '访问50次好友家园',
    icon: '🌟',
    category: 'social',
    target: { type: 'visit_count', count: 50 },
    reward: { wood: 200, poetryPoint: 500, poetryNote: 10 }
  },
  {
    id: 'like_10',
    name: '点赞之交',
    description: '给好友点赞10次',
    icon: '👍',
    category: 'social',
    target: { type: 'like_count', count: 10 },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 }
  },
  {
    id: 'like_50',
    name: '点赞狂魔',
    description: '给好友点赞50次',
    icon: '❤️',
    category: 'social',
    target: { type: 'like_count', count: 50 },
    reward: { wood: 150, poetryPoint: 400, poetryNote: 8 }
  },

  // ==================== 趣味隐藏成就 ====================
  {
    id: 'night_owl',
    name: '夜猫子',
    description: '在凌晨0点-5点答题',
    icon: '🦉',
    category: 'hidden',
    target: { type: 'time_play', timeRange: 'night' },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 },
    hidden: true
  },
  {
    id: 'early_bird',
    name: '早起的鸟儿',
    description: '在早上5点-7点答题',
    icon: '🐦',
    category: 'hidden',
    target: { type: 'time_play', timeRange: 'morning' },
    reward: { wood: 50, poetryPoint: 150, poetryNote: 3 },
    hidden: true
  },
  {
    id: 'speed_demon',
    name: '神速答题',
    description: '3秒内答对一道题',
    icon: '⚡',
    category: 'hidden',
    target: { type: 'speed_answer', seconds: 3 },
    reward: { wood: 80, poetryPoint: 200, poetryNote: 4 },
    hidden: true
  },
  {
    id: 'comeback_king',
    name: '逆风翻盘',
    description: '答错3题后连续答对5题',
    icon: '👊',
    category: 'hidden',
    target: { type: 'comeback', wrongCount: 3, correctCount: 5 },
    reward: { wood: 100, poetryPoint: 300, poetryNote: 5 },
    hidden: true
  },
  {
    id: 'lucky_seven',
    name: '幸运七',
    description: '连续答对7题',
    icon: '🍀',
    category: 'hidden',
    target: { type: 'streak', count: 7 },
    reward: { wood: 77, poetryPoint: 177, poetryNote: 7 },
    hidden: true
  },
  {
    id: 'first_try',
    name: '一发入魂',
    description: '首次答题就答对',
    icon: '🎯',
    category: 'hidden',
    target: { type: 'first_correct' },
    reward: { wood: 30, poetryPoint: 100, poetryNote: 2 },
    hidden: true
  },
  {
    id: 'poetry_lover',
    name: '诗词狂热者',
    description: '单日答题超过50次',
    icon: '📖',
    category: 'hidden',
    target: { type: 'daily_play', count: 50 },
    reward: { wood: 150, poetryPoint: 400, poetryNote: 8 },
    hidden: true
  },
  {
    id: 'weekend_warrior',
    name: '周末战士',
    description: '在周末答题超过20次',
    icon: '🗡️',
    category: 'hidden',
    target: { type: 'weekend_play', count: 20 },
    reward: { wood: 100, poetryPoint: 250, poetryNote: 5 },
    hidden: true
  }
];
