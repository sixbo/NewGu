/**
 * AnalyticsManager - 数据埋点管理器
 * 负责用户行为追踪、数据统计、事件上报
 */

const dataManager = require('./DataManager');

// 事件类型定义
const EVENT_TYPES = {
  // 用户行为
  APP_LAUNCH: 'app_launch',           // 启动游戏
  APP_SHOW: 'app_show',               // 显示游戏
  APP_HIDE: 'app_hide',               // 隐藏游戏
  SESSION_START: 'session_start',     // 会话开始
  SESSION_END: 'session_end',         // 会话结束

  // 场景切换
  SCENE_ENTER: 'scene_enter',         // 进入场景
  SCENE_LEAVE: 'scene_leave',         // 离开场景

  // 答题相关
  PUZZLE_START: 'puzzle_start',       // 开始答题
  PUZZLE_ANSWER: 'puzzle_answer',     // 提交答案
  PUZZLE_CORRECT: 'puzzle_correct',   // 答对
  PUZZLE_WRONG: 'puzzle_wrong',       // 答错
  PUZZLE_COMPLETE: 'puzzle_complete', // 完成答题

  // 挑战模式
  CHALLENGE_START: 'challenge_start', // 开始挑战
  CHALLENGE_END: 'challenge_end',     // 结束挑战
  CHALLENGE_SCORE: 'challenge_score', // 挑战得分

  // 建造相关
  BUILD_START: 'build_start',         // 开始建造
  BUILD_COMPLETE: 'build_complete',   // 完成建造
  BUILD_UPGRADE: 'build_upgrade',     // 升级建筑

  // 签到相关
  SIGNIN_CLICK: 'signin_click',       // 点击签到
  SIGNIN_SUCCESS: 'signin_success',   // 签到成功

  // 成就相关
  ACHIEVEMENT_UNLOCK: 'achievement_unlock', // 解锁成就
  ACHIEVEMENT_CLAIM: 'achievement_claim',   // 领取成就

  // 社交相关
  FRIEND_VISIT: 'friend_visit',       // 访问好友
  FRIEND_LIKE: 'friend_like',         // 点赞好友
  SHARE_CLICK: 'share_click',         // 点击分享
  SHARE_SUCCESS: 'share_success',     // 分享成功

  // 广告相关
  AD_SHOW: 'ad_show',                 // 展示广告
  AD_CLICK: 'ad_click',               // 点击广告
  AD_COMPLETE: 'ad_complete',         // 完成观看
  AD_SKIP: 'ad_skip',                 // 跳过广告

  // 付费相关
  PURCHASE_CLICK: 'purchase_click',   // 点击购买
  PURCHASE_SUCCESS: 'purchase_success', // 购买成功

  // 错误追踪
  ERROR: 'error',                     // 错误事件
  CRASH: 'crash'                      // 崩溃事件
};

class AnalyticsManager {
  constructor() {
    this.sessionId = null;
    this.sessionStartTime = 0;
    this.eventQueue = [];
    this.maxQueueSize = 50;
    this.uploadInterval = 30000; // 30秒上传一次
    this.lastUploadTime = 0;
    this.isEnabled = true;

    // 统计数据缓存
    this.sessionStats = {
      sceneVisits: {},
      puzzleCount: 0,
      correctCount: 0,
      wrongCount: 0,
      buildCount: 0,
      duration: 0
    };
  }

  /**
   * 初始化
   */
  init() {
    this.startSession();
    this.setupAutoUpload();
    console.log('[AnalyticsManager] 初始化完成');
  }

  /**
   * 开始新会话
   */
  startSession() {
    this.sessionId = this.generateSessionId();
    this.sessionStartTime = Date.now();

    // 重置会话统计
    this.sessionStats = {
      sceneVisits: {},
      puzzleCount: 0,
      correctCount: 0,
      wrongCount: 0,
      buildCount: 0,
      duration: 0
    };

    this.track(EVENT_TYPES.SESSION_START, {
      sessionId: this.sessionId,
      timestamp: this.sessionStartTime
    });

    console.log('[AnalyticsManager] 会话开始:', this.sessionId);
  }

  /**
   * 结束会话
   */
  endSession() {
    const duration = Date.now() - this.sessionStartTime;
    this.sessionStats.duration = duration;

    this.track(EVENT_TYPES.SESSION_END, {
      sessionId: this.sessionId,
      duration: duration,
      stats: this.sessionStats
    });

    // 保存会话统计到本地
    this.saveSessionStats();

    // 立即上传
    this.uploadEvents();

    console.log('[AnalyticsManager] 会话结束，时长:', Math.round(duration / 1000), '秒');
  }

  /**
   * 生成会话ID
   */
  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * 追踪事件
   */
  track(eventType, data = {}) {
    if (!this.isEnabled) return;

    const event = {
      type: eventType,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      data: {
        ...data,
        // 添加通用属性
        platform: this.getPlatform(),
        version: this.getVersion(),
        userId: this.getUserId()
      }
    };

    this.eventQueue.push(event);

    // 更新会话统计
    this.updateSessionStats(eventType, data);

    // 队列满了就上传
    if (this.eventQueue.length >= this.maxQueueSize) {
      this.uploadEvents();
    }

    console.log('[Analytics]', eventType, data);
  }

  /**
   * 更新会话统计
   */
  updateSessionStats(eventType, data) {
    switch (eventType) {
      case EVENT_TYPES.SCENE_ENTER:
        const scene = data.scene || 'unknown';
        this.sessionStats.sceneVisits[scene] = (this.sessionStats.sceneVisits[scene] || 0) + 1;
        break;
      case EVENT_TYPES.PUZZLE_ANSWER:
        this.sessionStats.puzzleCount++;
        break;
      case EVENT_TYPES.PUZZLE_CORRECT:
        this.sessionStats.correctCount++;
        break;
      case EVENT_TYPES.PUZZLE_WRONG:
        this.sessionStats.wrongCount++;
        break;
      case EVENT_TYPES.BUILD_COMPLETE:
        this.sessionStats.buildCount++;
        break;
    }
  }

  /**
   * 设置自动上传
   */
  setupAutoUpload() {
    setInterval(() => {
      if (this.eventQueue.length > 0) {
        this.uploadEvents();
      }
    }, this.uploadInterval);
  }

  /**
   * 上传事件数据
   */
  uploadEvents() {
    if (this.eventQueue.length === 0) return;

    const events = [...this.eventQueue];
    this.eventQueue = [];

    // 在实际项目中，这里应该发送到服务器
    // 这里我们只是保存到本地存储
    this.saveEventsLocally(events);

    console.log('[AnalyticsManager] 上传事件:', events.length, '条');
  }

  /**
   * 保存事件到本地（模拟上传）
   */
  saveEventsLocally(events) {
    try {
      const stored = dataManager.playerData.analyticsEvents || [];
      const combined = [...stored, ...events].slice(-500); // 只保留最近500条
      dataManager.playerData.analyticsEvents = combined;
      dataManager.savePlayerData();
    } catch (e) {
      console.error('[AnalyticsManager] 保存事件失败:', e);
    }
  }

  /**
   * 保存会话统计
   */
  saveSessionStats() {
    const history = dataManager.playerData.sessionHistory || [];
    history.push({
      sessionId: this.sessionId,
      date: new Date().toISOString(),
      duration: this.sessionStats.duration,
      stats: this.sessionStats
    });

    // 只保留最近30天的记录
    dataManager.playerData.sessionHistory = history.slice(-100);
    dataManager.savePlayerData();
  }

  // ==================== 便捷追踪方法 ====================

  /**
   * 追踪场景进入
   */
  trackSceneEnter(sceneName, params = {}) {
    this.track(EVENT_TYPES.SCENE_ENTER, {
      scene: sceneName,
      ...params
    });
  }

  /**
   * 追踪场景离开
   */
  trackSceneLeave(sceneName, duration) {
    this.track(EVENT_TYPES.SCENE_LEAVE, {
      scene: sceneName,
      duration: duration
    });
  }

  /**
   * 追踪答题
   */
  trackPuzzleAnswer(isCorrect, poemId, answerTime) {
    this.track(isCorrect ? EVENT_TYPES.PUZZLE_CORRECT : EVENT_TYPES.PUZZLE_WRONG, {
      poemId: poemId,
      answerTime: answerTime,
      isCorrect: isCorrect
    });
  }

  /**
   * 追踪挑战
   */
  trackChallenge(action, data = {}) {
    const eventType = action === 'start' ? EVENT_TYPES.CHALLENGE_START :
                      action === 'end' ? EVENT_TYPES.CHALLENGE_END :
                      EVENT_TYPES.CHALLENGE_SCORE;
    this.track(eventType, data);
  }

  /**
   * 追踪建造
   */
  trackBuild(action, buildingId, level = 1) {
    const eventType = action === 'upgrade' ? EVENT_TYPES.BUILD_UPGRADE : EVENT_TYPES.BUILD_COMPLETE;
    this.track(eventType, {
      buildingId: buildingId,
      level: level
    });
  }

  /**
   * 追踪签到
   */
  trackSignIn(streak, totalDays) {
    this.track(EVENT_TYPES.SIGNIN_SUCCESS, {
      streak: streak,
      totalDays: totalDays
    });
  }

  /**
   * 追踪成就
   */
  trackAchievement(action, achievementId) {
    const eventType = action === 'unlock' ? EVENT_TYPES.ACHIEVEMENT_UNLOCK : EVENT_TYPES.ACHIEVEMENT_CLAIM;
    this.track(eventType, {
      achievementId: achievementId
    });
  }

  /**
   * 追踪分享
   */
  trackShare(success, shareType = 'default') {
    this.track(success ? EVENT_TYPES.SHARE_SUCCESS : EVENT_TYPES.SHARE_CLICK, {
      shareType: shareType
    });
  }

  /**
   * 追踪广告
   */
  trackAd(action, adType = 'rewarded') {
    const eventMap = {
      'show': EVENT_TYPES.AD_SHOW,
      'click': EVENT_TYPES.AD_CLICK,
      'complete': EVENT_TYPES.AD_COMPLETE,
      'skip': EVENT_TYPES.AD_SKIP
    };
    this.track(eventMap[action] || EVENT_TYPES.AD_SHOW, {
      adType: adType
    });
  }

  /**
   * 追踪错误
   */
  trackError(error, context = {}) {
    this.track(EVENT_TYPES.ERROR, {
      message: error.message || String(error),
      stack: error.stack,
      context: context
    });
  }

  // ==================== 统计分析方法 ====================

  /**
   * 获取今日统计
   */
  getTodayStats() {
    const today = new Date().toDateString();
    const events = dataManager.playerData.analyticsEvents || [];

    const todayEvents = events.filter(e => {
      return new Date(e.timestamp).toDateString() === today;
    });

    return {
      totalEvents: todayEvents.length,
      puzzleCount: todayEvents.filter(e => e.type === EVENT_TYPES.PUZZLE_ANSWER).length,
      correctCount: todayEvents.filter(e => e.type === EVENT_TYPES.PUZZLE_CORRECT).length,
      wrongCount: todayEvents.filter(e => e.type === EVENT_TYPES.PUZZLE_WRONG).length,
      challengeCount: todayEvents.filter(e => e.type === EVENT_TYPES.CHALLENGE_END).length,
      buildCount: todayEvents.filter(e => e.type === EVENT_TYPES.BUILD_COMPLETE).length
    };
  }

  /**
   * 获取历史统计
   */
  getHistoryStats(days = 7) {
    const history = dataManager.playerData.sessionHistory || [];
    const recentHistory = history.slice(-days);

    const stats = {
      totalSessions: recentHistory.length,
      totalDuration: 0,
      avgDuration: 0,
      totalPuzzles: 0,
      totalCorrect: 0,
      accuracy: 0
    };

    recentHistory.forEach(session => {
      stats.totalDuration += session.duration || 0;
      stats.totalPuzzles += session.stats?.puzzleCount || 0;
      stats.totalCorrect += session.stats?.correctCount || 0;
    });

    stats.avgDuration = stats.totalSessions > 0 ?
      Math.round(stats.totalDuration / stats.totalSessions / 1000) : 0;
    stats.accuracy = stats.totalPuzzles > 0 ?
      Math.round(stats.totalCorrect / stats.totalPuzzles * 100) : 0;

    return stats;
  }

  /**
   * 获取场景访问统计
   */
  getSceneStats() {
    const history = dataManager.playerData.sessionHistory || [];
    const sceneStats = {};

    history.forEach(session => {
      const visits = session.stats?.sceneVisits || {};
      Object.keys(visits).forEach(scene => {
        sceneStats[scene] = (sceneStats[scene] || 0) + visits[scene];
      });
    });

    return sceneStats;
  }

  /**
   * 获取留存数据
   */
  getRetentionData() {
    const history = dataManager.playerData.sessionHistory || [];
    if (history.length === 0) return null;

    const firstSession = new Date(history[0].date);
    const lastSession = new Date(history[history.length - 1].date);
    const daysSinceFirst = Math.floor((lastSession - firstSession) / (1000 * 60 * 60 * 24));

    // 计算活跃天数
    const activeDays = new Set(history.map(s => new Date(s.date).toDateString())).size;

    return {
      firstPlayDate: firstSession.toLocaleDateString(),
      totalDays: daysSinceFirst + 1,
      activeDays: activeDays,
      retentionRate: Math.round(activeDays / (daysSinceFirst + 1) * 100)
    };
  }

  // ==================== 辅助方法 ====================

  /**
   * 获取平台信息
   */
  getPlatform() {
    if (typeof wx !== 'undefined') {
      try {
        const info = wx.getSystemInfoSync();
        return `${info.platform}_${info.system}`;
      } catch (e) {
        return 'wx_unknown';
      }
    }
    return 'unknown';
  }

  /**
   * 获取版本号
   */
  getVersion() {
    return '1.0.0';
  }

  /**
   * 获取用户ID
   */
  getUserId() {
    return dataManager.playerData.oderId || 'anonymous';
  }

  /**
   * 启用/禁用追踪
   */
  setEnabled(enabled) {
    this.isEnabled = enabled;
    console.log('[AnalyticsManager] 追踪状态:', enabled ? '启用' : '禁用');
  }

  /**
   * 清除本地数据
   */
  clearLocalData() {
    dataManager.playerData.analyticsEvents = [];
    dataManager.playerData.sessionHistory = [];
    dataManager.savePlayerData();
    console.log('[AnalyticsManager] 本地数据已清除');
  }
}

// 导出单例和事件类型
const analyticsManager = new AnalyticsManager();
analyticsManager.EVENT_TYPES = EVENT_TYPES;

module.exports = analyticsManager;
