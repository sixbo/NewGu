/**
 * TaskManager - 任务管理器
 * 负责任务的进度追踪、完成判定和奖励发放
 */

const taskData = require('../../data/taskData.js');
const dataManager = require('./DataManager');

class TaskManager {
  constructor() {
    this.taskData = taskData;
  }

  /**
   * 初始化任务管理器
   */
  init() {
    // 确保玩家数据中有任务相关字段
    if (!dataManager.playerData.taskProgress) {
      dataManager.playerData.taskProgress = {};
    }
    if (!dataManager.playerData.completedTasks) {
      dataManager.playerData.completedTasks = [];
    }
    if (!dataManager.playerData.claimedTasks) {
      dataManager.playerData.claimedTasks = [];
    }
    if (!dataManager.playerData.dailyTaskData) {
      dataManager.playerData.dailyTaskData = {
        date: this.getTodayString(),
        puzzleCount: 0,
        likeCount: 0,
        buildCount: 0
      };
    }
    if (!dataManager.playerData.poetryNote) {
      dataManager.playerData.poetryNote = 0;
    }

    // 检查是否需要重置每日任务
    this.checkDailyReset();

    dataManager.savePlayerData();
    console.log('[TaskManager] 初始化完成');
  }

  /**
   * 获取今天的日期字符串
   */
  getTodayString() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  }

  /**
   * 检查并重置每日任务
   */
  checkDailyReset() {
    // 检查数据是否已初始化
    if (!dataManager.playerData || !dataManager.playerData.dailyTaskData) {
      return;
    }

    const today = this.getTodayString();
    if (dataManager.playerData.dailyTaskData.date !== today) {
      // 新的一天，重置每日数据
      dataManager.playerData.dailyTaskData = {
        date: today,
        puzzleCount: 0,
        likeCount: 0,
        buildCount: 0
      };
      // 清除每日任务的领取状态
      dataManager.playerData.claimedTasks = dataManager.playerData.claimedTasks.filter(
        id => id < 2000 || id >= 3000
      );
      // 重置每日点赞
      dataManager.resetDailyLikes();
      console.log('[TaskManager] 每日任务已重置');
    }
  }

  // ==================== 任务进度更新 ====================

  /**
   * 记录答题完成
   */
  onPuzzleComplete() {
    // 更新总进度
    if (!dataManager.playerData.taskProgress.puzzle_complete) {
      dataManager.playerData.taskProgress.puzzle_complete = 0;
    }
    dataManager.playerData.taskProgress.puzzle_complete++;

    // 更新每日进度
    dataManager.playerData.dailyTaskData.puzzleCount++;

    dataManager.savePlayerData();
    console.log('[TaskManager] 答题完成，当前进度:', dataManager.playerData.taskProgress.puzzle_complete);
  }

  /**
   * 记录建造完成
   */
  onBuildComplete() {
    // 更新总进度
    if (!dataManager.playerData.taskProgress.build_item) {
      dataManager.playerData.taskProgress.build_item = 0;
    }
    dataManager.playerData.taskProgress.build_item++;

    // 更新每日进度
    dataManager.playerData.dailyTaskData.buildCount++;

    dataManager.savePlayerData();
    console.log('[TaskManager] 建造完成，当前进度:', dataManager.playerData.taskProgress.build_item);
  }

  /**
   * 记录点赞完成
   */
  onLikeComplete() {
    // 更新总进度
    if (!dataManager.playerData.taskProgress.like_friend) {
      dataManager.playerData.taskProgress.like_friend = 0;
    }
    dataManager.playerData.taskProgress.like_friend++;

    // 更新每日进度
    dataManager.playerData.dailyTaskData.likeCount++;

    dataManager.savePlayerData();
    console.log('[TaskManager] 点赞完成，当前进度:', dataManager.playerData.taskProgress.like_friend);
  }

  /**
   * 记录升级完成
   */
  onUpgradeComplete() {
    // 升级也算建造
    dataManager.playerData.dailyTaskData.buildCount++;
    dataManager.savePlayerData();
  }

  // ==================== 任务查询 ====================

  /**
   * 获取所有新手任务
   */
  getNewbieTasks() {
    return this.taskData
      .filter(task => task.type === 'newbie')
      .sort((a, b) => a.order - b.order)
      .map(task => this.getTaskWithStatus(task));
  }

  /**
   * 获取所有每日任务
   */
  getDailyTasks() {
    this.checkDailyReset();
    return this.taskData
      .filter(task => task.type === 'daily')
      .map(task => this.getTaskWithStatus(task));
  }

  /**
   * 获取任务及其状态
   */
  getTaskWithStatus(task) {
    const progress = this.getTaskProgress(task);
    const isCompleted = progress >= task.target.count;
    const isClaimed = dataManager.playerData.claimedTasks.includes(task.id);

    return {
      ...task,
      progress: progress,
      isCompleted: isCompleted,
      isClaimed: isClaimed,
      canClaim: isCompleted && !isClaimed
    };
  }

  /**
   * 获取任务当前进度
   */
  getTaskProgress(task) {
    const targetType = task.target.type;

    switch (targetType) {
      case 'puzzle_complete':
        return dataManager.playerData.taskProgress.puzzle_complete || 0;
      case 'build_item':
        return dataManager.playerData.taskProgress.build_item || 0;
      case 'like_friend':
        return dataManager.playerData.taskProgress.like_friend || 0;
      case 'daily_puzzle':
        return dataManager.playerData.dailyTaskData.puzzleCount || 0;
      case 'daily_like':
        return dataManager.playerData.dailyTaskData.likeCount || 0;
      case 'daily_build':
        return dataManager.playerData.dailyTaskData.buildCount || 0;
      default:
        return 0;
    }
  }

  /**
   * 获取下一个未完成的新手任务
   */
  getNextNewbieTask() {
    const tasks = this.getNewbieTasks();
    return tasks.find(task => !task.isClaimed);
  }

  /**
   * 检查是否有可领取的任务
   */
  hasClaimableTask() {
    const newbieTasks = this.getNewbieTasks();
    const dailyTasks = this.getDailyTasks();
    return [...newbieTasks, ...dailyTasks].some(task => task.canClaim);
  }

  // ==================== 奖励领取 ====================

  /**
   * 领取任务奖励
   * @param {number} taskId
   * @returns {Object|null} 奖励内容，失败返回null
   */
  claimTaskReward(taskId) {
    const task = this.taskData.find(t => t.id === taskId);
    if (!task) {
      console.log('[TaskManager] 任务不存在:', taskId);
      return null;
    }

    const taskWithStatus = this.getTaskWithStatus(task);
    if (!taskWithStatus.canClaim) {
      console.log('[TaskManager] 任务不可领取:', taskId);
      return null;
    }

    // 发放奖励
    const reward = task.reward;
    if (reward.wood) {
      dataManager.playerData.wood += reward.wood;
    }
    if (reward.poetryPoint) {
      dataManager.playerData.poetryPoint += reward.poetryPoint;
    }
    if (reward.poetryNote) {
      dataManager.playerData.poetryNote += reward.poetryNote;
    }
    if (reward.stone) {
      dataManager.playerData.stone += reward.stone;
    }

    // 标记为已领取
    dataManager.playerData.claimedTasks.push(taskId);
    dataManager.savePlayerData();

    console.log('[TaskManager] 领取任务奖励:', task.name, reward);
    return reward;
  }

  /**
   * 获取诗笺数量
   */
  getPoetryNote() {
    return dataManager.playerData.poetryNote || 0;
  }

  /**
   * 消耗诗笺
   */
  consumePoetryNote(amount) {
    if (dataManager.playerData.poetryNote >= amount) {
      dataManager.playerData.poetryNote -= amount;
      dataManager.savePlayerData();
      return true;
    }
    return false;
  }
}

// 导出单例
module.exports = new TaskManager();
