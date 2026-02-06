/**
 * AchievementManager - 成就管理器
 * 负责成就进度追踪、完成判定和奖励发放
 */

const achievementData = require('../../data/achievementData.js');
const dataManager = require('./DataManager');

class AchievementManager {
  constructor() {
    this.achievements = achievementData;
  }

  /**
   * 初始化成就管理器
   */
  init() {
    // 确保玩家数据中有成就相关字段
    if (!dataManager.playerData.achievements) {
      dataManager.playerData.achievements = {
        completed: [],  // 已完成的成就ID
        claimed: [],    // 已领取奖励的成就ID
        progress: {}    // 各类型进度
      };
    }
    console.log('[AchievementManager] 初始化完成');
  }

  /**
   * 获取所有成就列表（带状态）
   */
  getAllAchievements() {
    return this.achievements.map(achievement => {
      const progress = this.getProgress(achievement.target.type);
      const isCompleted = progress >= achievement.target.count;
      const isClaimed = dataManager.playerData.achievements.claimed.includes(achievement.id);

      return {
        ...achievement,
        progress: progress,
        isCompleted: isCompleted,
        isClaimed: isClaimed,
        canClaim: isCompleted && !isClaimed
      };
    });
  }

  /**
   * 按分类获取成就
   */
  getAchievementsByCategory(category) {
    return this.getAllAchievements().filter(a => a.category === category);
  }

  /**
   * 获取可领取的成就数量
   */
  getClaimableCount() {
    return this.getAllAchievements().filter(a => a.canClaim).length;
  }

  /**
   * 获取某类型的进度
   */
  getProgress(type) {
    const playerData = dataManager.playerData;
    const achievements = playerData.achievements || {};
    const progress = achievements.progress || {};

    switch (type) {
      case 'puzzle_complete':
        return playerData.totalPuzzleCount || 0;
      case 'puzzle_streak':
        return progress.maxPuzzleStreak || 0;
      case 'idiom_complete':
        return playerData.totalIdiomCount || 0;
      case 'idiom_streak':
        return progress.maxIdiomStreak || 0;
      case 'poem_collect':
        return (playerData.completedPoems || []).length;
      case 'idiom_collect':
        return (playerData.completedIdioms || []).length;
      case 'build_count':
        return this.countBuiltItems();
      case 'build_total':
        return playerData.totalBuildCount || 0;
      case 'upgrade_count':
        return playerData.totalUpgradeCount || 0;
      case 'upgrade_max':
        return progress.hasMaxUpgrade ? 1 : 0;
      case 'prosperity':
        return dataManager.calculateProsperity();
      case 'visit_count':
        return playerData.totalVisitCount || 0;
      case 'like_count':
        return playerData.totalLikeCount || 0;
      case 'signin_total':
        return playerData.totalSignInDays || 0;
      case 'signin_streak':
        return progress.maxSignInStreak || 0;
      // 挑战相关
      case 'challenge_complete':
        return playerData.totalChallengeCount || 0;
      case 'challenge_score':
        return progress.maxChallengeScore || 0;
      case 'challenge_combo':
        return progress.maxChallengeCombo || 0;
      case 'challenge_perfect':
        return progress.challengePerfectCount || 0;
      // 诗人和朝代相关（需要特殊处理）
      case 'poet_complete':
      case 'dynasty_complete':
        // 这些需要在checkAchievements中特殊处理
        return 0;
      // 隐藏成就相关
      case 'time_play':
      case 'speed_answer':
      case 'comeback':
      case 'streak':
      case 'first_correct':
      case 'daily_play':
      case 'weekend_play':
        return progress[type] || 0;
      default:
        return progress[type] || 0;
    }
  }

  /**
   * 计算已建造的景观数量
   */
  countBuiltItems() {
    const homeMap = dataManager.playerData.homeMap || [];
    let count = 0;
    for (const row of homeMap) {
      for (const cell of row) {
        if (cell !== 0) count++;
      }
    }
    return count;
  }

  /**
   * 更新进度
   */
  updateProgress(type, value) {
    if (!dataManager.playerData.achievements) {
      dataManager.playerData.achievements = { completed: [], claimed: [], progress: {} };
    }
    if (!dataManager.playerData.achievements.progress) {
      dataManager.playerData.achievements.progress = {};
    }

    const progress = dataManager.playerData.achievements.progress;

    // 对于最大值类型，只保存最大值
    if (type === 'maxIdiomStreak' || type === 'maxSignInStreak') {
      progress[type] = Math.max(progress[type] || 0, value);
    } else {
      progress[type] = value;
    }

    // 检查是否有新完成的成就
    this.checkAchievements();
    dataManager.savePlayerData();
  }

  /**
   * 增加计数类进度
   */
  incrementProgress(type, amount = 1) {
    switch (type) {
      case 'puzzle_complete':
        dataManager.playerData.totalPuzzleCount = (dataManager.playerData.totalPuzzleCount || 0) + amount;
        break;
      case 'idiom_complete':
        dataManager.playerData.totalIdiomCount = (dataManager.playerData.totalIdiomCount || 0) + amount;
        break;
      case 'upgrade_count':
        dataManager.playerData.totalUpgradeCount = (dataManager.playerData.totalUpgradeCount || 0) + amount;
        break;
      case 'visit_count':
        dataManager.playerData.totalVisitCount = (dataManager.playerData.totalVisitCount || 0) + amount;
        break;
      case 'like_count':
        dataManager.playerData.totalLikeCount = (dataManager.playerData.totalLikeCount || 0) + amount;
        break;
      case 'challenge_complete':
        dataManager.playerData.totalChallengeCount = (dataManager.playerData.totalChallengeCount || 0) + amount;
        break;
      case 'build_total':
        dataManager.playerData.totalBuildCount = (dataManager.playerData.totalBuildCount || 0) + amount;
        break;
    }

    this.checkAchievements();
    dataManager.savePlayerData();
  }

  /**
   * 检查所有成就完成状态
   */
  checkAchievements() {
    const newlyCompleted = [];

    for (const achievement of this.achievements) {
      const progress = this.getProgress(achievement.target.type);
      const isCompleted = progress >= achievement.target.count;
      const wasCompleted = dataManager.playerData.achievements.completed.includes(achievement.id);

      if (isCompleted && !wasCompleted) {
        dataManager.playerData.achievements.completed.push(achievement.id);
        newlyCompleted.push(achievement);
        console.log('[AchievementManager] 成就完成:', achievement.name);
      }
    }

    return newlyCompleted;
  }

  /**
   * 领取成就奖励
   */
  claimReward(achievementId) {
    const achievement = this.achievements.find(a => a.id === achievementId);
    if (!achievement) {
      return { success: false, message: '成就不存在' };
    }

    const progress = this.getProgress(achievement.target.type);
    if (progress < achievement.target.count) {
      return { success: false, message: '成就未完成' };
    }

    if (dataManager.playerData.achievements.claimed.includes(achievementId)) {
      return { success: false, message: '奖励已领取' };
    }

    // 发放奖励
    dataManager.addResources(achievement.reward);
    dataManager.playerData.achievements.claimed.push(achievementId);
    dataManager.savePlayerData();

    console.log('[AchievementManager] 领取成就奖励:', achievement.name);

    return {
      success: true,
      achievement: achievement,
      reward: achievement.reward
    };
  }

  /**
   * 获取成就统计
   */
  getStats() {
    const all = this.getAllAchievements();
    return {
      total: all.length,
      completed: all.filter(a => a.isCompleted).length,
      claimed: all.filter(a => a.isClaimed).length,
      canClaim: all.filter(a => a.canClaim).length
    };
  }

  /**
   * 获取分类列表
   */
  getCategories() {
    return [
      { id: 'puzzle', name: '诗词答题', icon: '📝' },
      { id: 'idiom', name: '成语答题', icon: '🔍' },
      { id: 'challenge', name: '限时挑战', icon: '⏱️' },
      { id: 'collect', name: '收集成就', icon: '📖' },
      { id: 'build', name: '建造成就', icon: '🏠' },
      { id: 'prosperity', name: '繁荣成就', icon: '🌟' },
      { id: 'social', name: '社交成就', icon: '👥' },
      { id: 'signin', name: '签到成就', icon: '📅' },
      { id: 'poet', name: '诗人主题', icon: '🎭' },
      { id: 'dynasty', name: '朝代主题', icon: '🏯' },
      { id: 'hidden', name: '隐藏成就', icon: '❓' }
    ];
  }
}

// 导出单例
module.exports = new AchievementManager();
