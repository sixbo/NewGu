/**
 * SignInManager - 签到管理器
 * 负责每日签到、连续签到奖励、签到日历
 */

const signInData = require('../../data/signInData.js');
const dataManager = require('./DataManager');

class SignInManager {
  constructor() {
    this.signInData = signInData;
  }

  /**
   * 初始化签到管理器
   */
  init() {
    this.checkNewDay();
    console.log('[SignInManager] 初始化完成');
  }

  /**
   * 检查是否是新的一天
   */
  checkNewDay() {
    const today = this.getTodayString();
    const lastSignIn = dataManager.playerData.lastSignInDate;

    if (lastSignIn !== today) {
      // 检查是否断签
      const yesterday = this.getYesterdayString();
      if (lastSignIn !== yesterday && lastSignIn) {
        // 断签，重置连续签到
        dataManager.playerData.signInStreak = 0;
        console.log('[SignInManager] 签到中断，连续天数重置');
      }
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
   * 获取昨天的日期字符串
   */
  getYesterdayString() {
    const now = new Date();
    now.setDate(now.getDate() - 1);
    return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  }

  /**
   * 检查今天是否已签到
   */
  hasSignedInToday() {
    return dataManager.playerData.lastSignInDate === this.getTodayString();
  }

  /**
   * 获取连续签到天数
   */
  getSignInStreak() {
    return dataManager.playerData.signInStreak || 0;
  }

  /**
   * 获取累计签到天数
   */
  getTotalSignInDays() {
    return dataManager.playerData.totalSignInDays || 0;
  }

  /**
   * 获取今天的奖励配置
   */
  getTodayReward() {
    const streak = this.getSignInStreak();
    const dayIndex = streak % 7; // 7天循环
    const baseReward = { ...this.signInData.dailyRewards[dayIndex] };

    // 检查是否是特殊日期
    const specialDate = this.getSpecialDateBonus();
    if (specialDate) {
      baseReward.specialDate = specialDate;
    }

    return baseReward;
  }

  /**
   * 获取特殊日期奖励
   */
  getSpecialDateBonus() {
    const now = new Date();
    const dateKey = `${now.getMonth() + 1}-${now.getDate()}`;
    const specialDates = this.signInData.specialDates || {};
    return specialDates[dateKey] || null;
  }

  /**
   * 获取本周签到状态（用于日历显示）
   */
  getWeekSignInStatus() {
    const today = new Date();
    const dayOfWeek = today.getDay() || 7; // 周日为7
    const status = [];

    for (let i = 1; i <= 7; i++) {
      const diff = i - dayOfWeek;
      const date = new Date(today);
      date.setDate(today.getDate() + diff);
      const dateStr = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

      // 检查该日期是否已签到
      const signInHistory = dataManager.playerData.signInHistory || [];
      const signed = signInHistory.includes(dateStr) ||
                     (dateStr === this.getTodayString() && this.hasSignedInToday());

      status.push({
        day: i,
        date: dateStr,
        signed: signed,
        isToday: i === dayOfWeek,
        isPast: i < dayOfWeek
      });
    }

    return status;
  }

  /**
   * 执行签到
   */
  signIn() {
    if (this.hasSignedInToday()) {
      return { success: false, message: '今天已经签到过了' };
    }

    const today = this.getTodayString();
    const reward = this.getTodayReward();

    // 更新签到数据
    dataManager.playerData.lastSignInDate = today;
    dataManager.playerData.signInStreak = (dataManager.playerData.signInStreak || 0) + 1;
    dataManager.playerData.totalSignInDays = (dataManager.playerData.totalSignInDays || 0) + 1;

    // 记录签到历史
    if (!dataManager.playerData.signInHistory) {
      dataManager.playerData.signInHistory = [];
    }
    dataManager.playerData.signInHistory.push(today);
    // 只保留最近30天的记录
    if (dataManager.playerData.signInHistory.length > 30) {
      dataManager.playerData.signInHistory = dataManager.playerData.signInHistory.slice(-30);
    }

    // 发放基础奖励
    const totalReward = {
      wood: reward.wood,
      poetryPoint: reward.poetryPoint,
      poetryNote: reward.poetryNote
    };

    // 检查连续签到奖励
    const streak = this.getSignInStreak();
    const streakBonus = this.signInData.streakBonus[streak];
    let streakBonusInfo = null;
    if (streakBonus) {
      totalReward.wood += streakBonus.wood;
      totalReward.poetryPoint += streakBonus.poetryPoint;
      totalReward.poetryNote += streakBonus.poetryNote;
      streakBonusInfo = streakBonus;
    }

    // 检查累计签到里程碑奖励
    const totalDays = this.getTotalSignInDays();
    const milestoneBonus = this.signInData.milestoneRewards[totalDays];
    let milestoneBonusInfo = null;
    if (milestoneBonus) {
      totalReward.wood += milestoneBonus.wood;
      totalReward.poetryPoint += milestoneBonus.poetryPoint;
      totalReward.poetryNote += milestoneBonus.poetryNote;
      milestoneBonusInfo = milestoneBonus;
    }

    // 检查特殊日期奖励
    let specialDateInfo = null;
    if (reward.specialDate) {
      const special = reward.specialDate;
      // 应用倍率
      if (special.multiplier) {
        totalReward.wood = Math.floor(totalReward.wood * special.multiplier);
        totalReward.poetryPoint = Math.floor(totalReward.poetryPoint * special.multiplier);
        totalReward.poetryNote = Math.floor(totalReward.poetryNote * special.multiplier);
      }
      // 应用额外奖励
      if (special.bonus) {
        totalReward.wood += special.bonus.wood || 0;
        totalReward.poetryPoint += special.bonus.poetryPoint || 0;
        totalReward.poetryNote += special.bonus.poetryNote || 0;
      }
      specialDateInfo = special;
    }

    // 发放奖励
    dataManager.addResources(totalReward);
    dataManager.savePlayerData();

    console.log('[SignInManager] 签到成功，连续', streak, '天');

    return {
      success: true,
      reward: reward,
      totalReward: totalReward,
      streak: streak,
      totalDays: totalDays,
      streakBonus: streakBonusInfo,
      milestoneBonus: milestoneBonusInfo,
      specialDate: specialDateInfo,
      special: reward.special
    };
  }

  /**
   * 获取下一个连续签到奖励信息
   */
  getNextStreakBonus() {
    const streak = this.getSignInStreak();
    const bonusDays = Object.keys(this.signInData.streakBonus).map(Number).sort((a, b) => a - b);

    for (const day of bonusDays) {
      if (day > streak) {
        return {
          daysNeeded: day - streak,
          bonus: this.signInData.streakBonus[day]
        };
      }
    }
    return null;
  }

  /**
   * 获取下一个里程碑奖励信息
   */
  getNextMilestoneBonus() {
    const totalDays = this.getTotalSignInDays();
    const milestoneDays = Object.keys(this.signInData.milestoneRewards).map(Number).sort((a, b) => a - b);

    for (const day of milestoneDays) {
      if (day > totalDays) {
        return {
          daysNeeded: day - totalDays,
          bonus: this.signInData.milestoneRewards[day]
        };
      }
    }
    return null;
  }
}

// 导出单例
module.exports = new SignInManager();
