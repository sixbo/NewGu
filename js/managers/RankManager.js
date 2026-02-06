/**
 * RankManager - 排行榜管理器
 * 负责好友排行榜、全服排行榜、历史记录
 * 支持微信开放数据域获取真实好友数据
 */

const dataManager = require('./DataManager');

// 排行榜类型配置
const RANK_TYPES = {
  prosperity: {
    id: 'prosperity',
    name: '繁荣榜',
    icon: '🏆',
    description: '家园繁荣度排行',
    cloudKey: 'prosperity',
    getValue: (player) => player.prosperity || 0,
    format: (value) => `${value} 繁荣度`
  },
  challenge: {
    id: 'challenge',
    name: '挑战榜',
    icon: '⏱️',
    description: '限时挑战最高分',
    cloudKey: 'challengeScore',
    getValue: (player) => player.challengeBestScore || 0,
    format: (value) => `${value} 分`
  },
  poem: {
    id: 'poem',
    name: '诗词榜',
    icon: '📜',
    description: '诗词答题总数',
    cloudKey: 'poemCount',
    getValue: (player) => player.puzzleCompleteCount || 0,
    format: (value) => `${value} 题`
  },
  signin: {
    id: 'signin',
    name: '签到榜',
    icon: '📅',
    description: '累计签到天数',
    cloudKey: 'signinDays',
    getValue: (player) => player.totalSignInDays || 0,
    format: (value) => `${value} 天`
  },
  collection: {
    id: 'collection',
    name: '收藏榜',
    icon: '📖',
    description: '诗词收集数量',
    cloudKey: 'collectionCount',
    getValue: (player) => (player.unlockedPoems || []).length,
    format: (value) => `${value} 首`
  }
};

// 模拟好友数据（当开放数据域不可用时使用）
const MOCK_FRIENDS = [
  { id: 'friend_1', nickname: '诗词达人', avatar: '👨', prosperity: 580, challengeBestScore: 720, puzzleCompleteCount: 156, totalSignInDays: 45, unlockedPoems: new Array(38) },
  { id: 'friend_2', nickname: '古风爱好者', avatar: '👩', prosperity: 420, challengeBestScore: 550, puzzleCompleteCount: 98, totalSignInDays: 32, unlockedPoems: new Array(25) },
  { id: 'friend_3', nickname: '文学青年', avatar: '🧑', prosperity: 350, challengeBestScore: 480, puzzleCompleteCount: 75, totalSignInDays: 28, unlockedPoems: new Array(20) },
  { id: 'friend_4', nickname: '诗意人生', avatar: '👴', prosperity: 680, challengeBestScore: 890, puzzleCompleteCount: 210, totalSignInDays: 60, unlockedPoems: new Array(52) },
  { id: 'friend_5', nickname: '墨香书生', avatar: '👧', prosperity: 290, challengeBestScore: 380, puzzleCompleteCount: 62, totalSignInDays: 21, unlockedPoems: new Array(15) },
  { id: 'friend_6', nickname: '风雅颂', avatar: '👦', prosperity: 510, challengeBestScore: 650, puzzleCompleteCount: 135, totalSignInDays: 42, unlockedPoems: new Array(35) },
  { id: 'friend_7', nickname: '唐宋遗风', avatar: '🧒', prosperity: 380, challengeBestScore: 520, puzzleCompleteCount: 88, totalSignInDays: 35, unlockedPoems: new Array(22) },
  { id: 'friend_8', nickname: '诗酒趁年华', avatar: '👱', prosperity: 450, challengeBestScore: 600, puzzleCompleteCount: 112, totalSignInDays: 38, unlockedPoems: new Array(30) }
];

class RankManager {
  constructor() {
    this.friendRanks = {};
    this.myRanks = {};
    this.lastUpdateTime = 0;
    this.updateInterval = 60000; // 1分钟更新一次
    this.openDataContext = null;
    this.useOpenDataContext = true; // 是否使用开放数据域
  }

  /**
   * 初始化
   */
  init() {
    // 尝试获取开放数据域上下文
    try {
      this.openDataContext = wx.getOpenDataContext();
      console.log('[RankManager] 开放数据域初始化成功');
    } catch (e) {
      console.warn('[RankManager] 开放数据域不可用，使用模拟数据');
      this.useOpenDataContext = false;
    }

    this.updateRanks();
    console.log('[RankManager] 初始化完成');
  }

  /**
   * 获取所有排行榜类型
   */
  getRankTypes() {
    return Object.values(RANK_TYPES);
  }

  /**
   * 向开放数据域发送消息
   */
  postMessageToOpenDataContext(data) {
    if (this.openDataContext) {
      this.openDataContext.postMessage(data);
    }
  }

  /**
   * 显示指定类型的排行榜（通知开放数据域）
   */
  showRank(rankType) {
    this.postMessageToOpenDataContext({
      type: 'showRank',
      rankType: rankType
    });
  }

  /**
   * 刷新排行榜
   */
  refreshRank() {
    this.postMessageToOpenDataContext({
      type: 'refresh'
    });
    this.updateRanks();
  }

  /**
   * 上报分数到微信云存储
   */
  reportScore(type) {
    const rankType = RANK_TYPES[type];
    if (!rankType) return;

    const myData = this.getMyPlayerData();
    const value = rankType.getValue(myData);

    // 上报到微信云存储
    if (typeof wx !== 'undefined' && wx.setUserCloudStorage) {
      wx.setUserCloudStorage({
        KVDataList: [{
          key: rankType.cloudKey,
          value: String(value)
        }],
        success: () => {
          console.log(`[RankManager] 上报${rankType.name}成功:`, value);
        },
        fail: (err) => {
          console.error(`[RankManager] 上报${rankType.name}失败:`, err);
        }
      });
    }

    // 同时通知开放数据域更新
    this.postMessageToOpenDataContext({
      type: 'updateScore',
      key: rankType.cloudKey,
      value: value
    });
  }

  /**
   * 上报所有分数
   */
  reportAllScores() {
    Object.keys(RANK_TYPES).forEach(type => {
      this.reportScore(type);
    });
  }

  /**
   * 获取开放数据域的 canvas（用于在主域显示）
   */
  getSharedCanvas() {
    if (this.openDataContext) {
      return this.openDataContext.canvas;
    }
    return null;
  }

  /**
   * 更新排行榜数据
   */
  updateRanks() {
    const now = Date.now();
    if (now - this.lastUpdateTime < this.updateInterval) {
      return; // 未到更新时间
    }

    this.lastUpdateTime = now;

    // 获取玩家数据
    const myData = this.getMyPlayerData();

    // 更新各类型排行榜
    Object.keys(RANK_TYPES).forEach(type => {
      this.friendRanks[type] = this.calculateRank(type, myData);
      this.myRanks[type] = this.getMyRankInfo(type, myData);
    });

    console.log('[RankManager] 排行榜已更新');
  }

  /**
   * 获取我的玩家数据
   */
  getMyPlayerData() {
    const playerData = dataManager.playerData;
    return {
      id: 'me',
      nickname: playerData.nickname || '我',
      avatar: playerData.avatar || '😊',
      prosperity: playerData.prosperity || 0,
      challengeBestScore: playerData.challengeBestScore || 0,
      puzzleCompleteCount: playerData.puzzleCompleteCount || 0,
      totalSignInDays: playerData.totalSignInDays || 0,
      unlockedPoems: playerData.unlockedPoems || [],
      isMe: true
    };
  }

  /**
   * 计算排行榜
   */
  calculateRank(type, myData) {
    const rankType = RANK_TYPES[type];
    if (!rankType) return [];

    // 合并好友数据和自己的数据
    const allPlayers = [...MOCK_FRIENDS, myData];

    // 按值排序
    const sorted = allPlayers.sort((a, b) => {
      return rankType.getValue(b) - rankType.getValue(a);
    });

    // 添加排名信息
    return sorted.map((player, index) => ({
      rank: index + 1,
      id: player.id,
      nickname: player.nickname,
      avatar: player.avatar,
      value: rankType.getValue(player),
      formattedValue: rankType.format(rankType.getValue(player)),
      isMe: player.isMe || false
    }));
  }

  /**
   * 获取我的排名信息
   */
  getMyRankInfo(type, myData) {
    const rankList = this.friendRanks[type] || [];
    const myRank = rankList.find(r => r.isMe);

    if (!myRank) {
      const rankType = RANK_TYPES[type];
      return {
        rank: rankList.length + 1,
        value: rankType.getValue(myData),
        formattedValue: rankType.format(rankType.getValue(myData)),
        total: rankList.length + 1
      };
    }

    return {
      rank: myRank.rank,
      value: myRank.value,
      formattedValue: myRank.formattedValue,
      total: rankList.length
    };
  }

  /**
   * 获取指定类型的排行榜
   */
  getRankList(type, limit = 50) {
    this.updateRanks();
    const list = this.friendRanks[type] || [];
    return list.slice(0, limit);
  }

  /**
   * 获取我在指定排行榜的排名
   */
  getMyRank(type) {
    this.updateRanks();
    return this.myRanks[type] || { rank: 0, value: 0, formattedValue: '0', total: 0 };
  }

  /**
   * 获取排行榜前三名
   */
  getTopThree(type) {
    const list = this.getRankList(type, 3);
    return list;
  }

  /**
   * 获取我周围的排名（上下各2名）
   */
  getNearbyRanks(type) {
    const list = this.getRankList(type);
    const myIndex = list.findIndex(r => r.isMe);

    if (myIndex === -1) return list.slice(0, 5);

    const start = Math.max(0, myIndex - 2);
    const end = Math.min(list.length, myIndex + 3);

    return list.slice(start, end);
  }

  /**
   * 获取排行榜统计信息
   */
  getRankStats(type) {
    const list = this.getRankList(type);
    const myRank = this.getMyRank(type);
    const rankType = RANK_TYPES[type];

    if (list.length === 0) {
      return {
        type: rankType,
        myRank: 1,
        total: 1,
        percentile: 100,
        topValue: 0,
        avgValue: 0
      };
    }

    const values = list.map(r => r.value);
    const topValue = Math.max(...values);
    const avgValue = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    const percentile = Math.round((1 - (myRank.rank - 1) / list.length) * 100);

    return {
      type: rankType,
      myRank: myRank.rank,
      total: list.length,
      percentile: percentile,
      topValue: topValue,
      avgValue: avgValue,
      formattedTop: rankType.format(topValue),
      formattedAvg: rankType.format(avgValue)
    };
  }

  /**
   * 获取本周排行榜变化
   */
  getWeeklyChange(type) {
    // 从存储中获取上周排名
    const lastWeekRanks = dataManager.playerData.lastWeekRanks || {};
    const lastRank = lastWeekRanks[type] || 0;
    const currentRank = this.getMyRank(type).rank;

    if (lastRank === 0) {
      return { change: 0, direction: 'new' };
    }

    const change = lastRank - currentRank;
    let direction = 'same';
    if (change > 0) direction = 'up';
    else if (change < 0) direction = 'down';

    return { change: Math.abs(change), direction };
  }

  /**
   * 保存本周排名（用于下周比较）
   */
  saveWeeklyRanks() {
    const weeklyRanks = {};
    Object.keys(RANK_TYPES).forEach(type => {
      weeklyRanks[type] = this.getMyRank(type).rank;
    });

    dataManager.playerData.lastWeekRanks = weeklyRanks;
    dataManager.savePlayerData();
  }

  /**
   * 获取好友互动数据
   */
  getFriendInteractions() {
    // 返回可以互动的好友列表
    return MOCK_FRIENDS.map(friend => ({
      ...friend,
      canLike: !this.hasLikedToday(friend.id),
      canVisit: true
    }));
  }

  /**
   * 检查今天是否已点赞
   */
  hasLikedToday(friendId) {
    const today = this.getTodayString();
    const likedToday = dataManager.playerData.likedFriendsToday || {};
    return likedToday[today]?.includes(friendId) || false;
  }

  /**
   * 给好友点赞
   */
  likeFriend(friendId) {
    if (this.hasLikedToday(friendId)) {
      return { success: false, message: '今天已经点赞过了' };
    }

    const today = this.getTodayString();
    if (!dataManager.playerData.likedFriendsToday) {
      dataManager.playerData.likedFriendsToday = {};
    }
    if (!dataManager.playerData.likedFriendsToday[today]) {
      dataManager.playerData.likedFriendsToday[today] = [];
    }

    dataManager.playerData.likedFriendsToday[today].push(friendId);

    // 增加点赞计数
    dataManager.playerData.totalLikeCount = (dataManager.playerData.totalLikeCount || 0) + 1;

    // 给予奖励
    const reward = { poetryPoint: 10 };
    dataManager.addResources(reward);
    dataManager.savePlayerData();

    return { success: true, reward, message: '点赞成功！' };
  }

  /**
   * 访问好友家园
   */
  visitFriend(friendId) {
    // 增加访问计数
    dataManager.playerData.totalVisitCount = (dataManager.playerData.totalVisitCount || 0) + 1;

    // 给予奖励（每日首次访问）
    const today = this.getTodayString();
    const visitedToday = dataManager.playerData.visitedFriendsToday || {};

    let reward = null;
    if (!visitedToday[today]?.includes(friendId)) {
      if (!visitedToday[today]) {
        visitedToday[today] = [];
      }
      visitedToday[today].push(friendId);
      dataManager.playerData.visitedFriendsToday = visitedToday;

      // 首次访问奖励
      reward = { poetryPoint: 20, wood: 10 };
      dataManager.addResources(reward);
    }

    dataManager.savePlayerData();

    // 返回好友家园数据
    const friend = MOCK_FRIENDS.find(f => f.id === friendId);
    return {
      success: true,
      friend: friend,
      reward: reward,
      isFirstVisitToday: reward !== null
    };
  }

  /**
   * 获取今天的日期字符串
   */
  getTodayString() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  }

  /**
   * 获取排名奖励配置
   */
  getRankRewards() {
    return [
      { rank: 1, reward: { wood: 200, poetryPoint: 500, poetryNote: 10 }, icon: '🥇' },
      { rank: 2, reward: { wood: 150, poetryPoint: 350, poetryNote: 7 }, icon: '🥈' },
      { rank: 3, reward: { wood: 100, poetryPoint: 250, poetryNote: 5 }, icon: '🥉' },
      { rank: 10, reward: { wood: 50, poetryPoint: 150, poetryNote: 3 }, icon: '🏅' },
      { rank: 50, reward: { wood: 30, poetryPoint: 100, poetryNote: 2 }, icon: '🎖️' }
    ];
  }

  /**
   * 领取排名奖励（每周结算）
   */
  claimWeeklyReward(type) {
    const myRank = this.getMyRank(type).rank;
    const rewards = this.getRankRewards();

    // 找到对应的奖励档位
    let rewardConfig = null;
    for (const config of rewards) {
      if (myRank <= config.rank) {
        rewardConfig = config;
        break;
      }
    }

    if (!rewardConfig) {
      return { success: false, message: '未达到奖励条件' };
    }

    // 检查是否已领取
    const claimedWeeklyRewards = dataManager.playerData.claimedWeeklyRewards || {};
    const weekKey = this.getWeekKey();

    if (claimedWeeklyRewards[weekKey]?.includes(type)) {
      return { success: false, message: '本周已领取' };
    }

    // 发放奖励
    dataManager.addResources(rewardConfig.reward);

    // 记录已领取
    if (!claimedWeeklyRewards[weekKey]) {
      claimedWeeklyRewards[weekKey] = [];
    }
    claimedWeeklyRewards[weekKey].push(type);
    dataManager.playerData.claimedWeeklyRewards = claimedWeeklyRewards;
    dataManager.savePlayerData();

    return {
      success: true,
      reward: rewardConfig.reward,
      rank: myRank,
      icon: rewardConfig.icon
    };
  }

  /**
   * 获取本周的key
   */
  getWeekKey() {
    const now = new Date();
    const year = now.getFullYear();
    const week = Math.ceil((now.getDate() + new Date(year, now.getMonth(), 1).getDay()) / 7);
    return `${year}-W${week}`;
  }
}

// 导出单例
module.exports = new RankManager();
