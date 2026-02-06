/**
 * ProsperityManager - 繁荣度里程碑管理器
 * 管理繁荣度里程碑奖励
 */

const dataManager = require('./DataManager');

// 繁荣度里程碑配置
const MILESTONES = [
  {
    id: 'prosperity_50',
    name: '初具规模',
    description: '家园繁荣度达到50',
    target: 50,
    icon: '🏡',
    reward: { wood: 50, poetryPoint: 100, poetryNote: 5 }
  },
  {
    id: 'prosperity_100',
    name: '小有成就',
    description: '家园繁荣度达到100',
    target: 100,
    icon: '🏘️',
    reward: { wood: 100, poetryPoint: 200, poetryNote: 10 }
  },
  {
    id: 'prosperity_200',
    name: '欣欣向荣',
    description: '家园繁荣度达到200',
    target: 200,
    icon: '🌸',
    reward: { wood: 150, poetryPoint: 300, poetryNote: 15 }
  },
  {
    id: 'prosperity_300',
    name: '诗意盎然',
    description: '家园繁荣度达到300',
    target: 300,
    icon: '🏯',
    reward: { wood: 200, poetryPoint: 400, poetryNote: 20 }
  },
  {
    id: 'prosperity_500',
    name: '世外桃源',
    description: '家园繁荣度达到500',
    target: 500,
    icon: '🌺',
    reward: { wood: 300, poetryPoint: 600, poetryNote: 30 }
  },
  {
    id: 'prosperity_800',
    name: '人间仙境',
    description: '家园繁荣度达到800',
    target: 800,
    icon: '🏰',
    reward: { wood: 500, poetryPoint: 1000, poetryNote: 50 }
  },
  {
    id: 'prosperity_1000',
    name: '诗境大成',
    description: '家园繁荣度达到1000',
    target: 1000,
    icon: '👑',
    reward: { wood: 800, poetryPoint: 1500, poetryNote: 80 }
  }
];

class ProsperityManager {
  constructor() {
    this.milestones = MILESTONES;
  }

  /**
   * 初始化
   */
  init() {
    // 确保玩家数据中有里程碑记录
    if (!dataManager.playerData.claimedMilestones) {
      dataManager.playerData.claimedMilestones = [];
    }
    console.log('[ProsperityManager] 初始化完成');
  }

  /**
   * 获取所有里程碑状态
   */
  getAllMilestones() {
    const currentProsperity = dataManager.calculateProsperity();
    const claimedMilestones = dataManager.playerData.claimedMilestones || [];

    return this.milestones.map(milestone => ({
      ...milestone,
      currentProgress: currentProsperity,
      isCompleted: currentProsperity >= milestone.target,
      isClaimed: claimedMilestones.includes(milestone.id),
      canClaim: currentProsperity >= milestone.target && !claimedMilestones.includes(milestone.id)
    }));
  }

  /**
   * 获取当前繁荣度
   */
  getCurrentProsperity() {
    return dataManager.calculateProsperity();
  }

  /**
   * 获取下一个未达成的里程碑
   */
  getNextMilestone() {
    const currentProsperity = dataManager.calculateProsperity();
    return this.milestones.find(m => currentProsperity < m.target);
  }

  /**
   * 获取可领取的里程碑数量
   */
  getClaimableCount() {
    const milestones = this.getAllMilestones();
    return milestones.filter(m => m.canClaim).length;
  }

  /**
   * 领取里程碑奖励
   * @param {string} milestoneId
   * @returns {Object} 领取结果
   */
  claimReward(milestoneId) {
    const milestone = this.milestones.find(m => m.id === milestoneId);
    if (!milestone) {
      return { success: false, message: '里程碑不存在' };
    }

    const currentProsperity = dataManager.calculateProsperity();
    if (currentProsperity < milestone.target) {
      return { success: false, message: '繁荣度未达标' };
    }

    const claimedMilestones = dataManager.playerData.claimedMilestones || [];
    if (claimedMilestones.includes(milestoneId)) {
      return { success: false, message: '奖励已领取' };
    }

    // 发放奖励
    dataManager.addResources(milestone.reward);

    // 记录已领取
    if (!dataManager.playerData.claimedMilestones) {
      dataManager.playerData.claimedMilestones = [];
    }
    dataManager.playerData.claimedMilestones.push(milestoneId);
    dataManager.savePlayerData();

    console.log('[ProsperityManager] 领取里程碑奖励:', milestone.name);

    return {
      success: true,
      milestone: milestone,
      reward: milestone.reward
    };
  }

  /**
   * 获取统计信息
   */
  getStats() {
    const milestones = this.getAllMilestones();
    return {
      total: milestones.length,
      completed: milestones.filter(m => m.isCompleted).length,
      claimed: milestones.filter(m => m.isClaimed).length,
      canClaim: milestones.filter(m => m.canClaim).length,
      currentProsperity: this.getCurrentProsperity()
    };
  }
}

// 导出单例
module.exports = new ProsperityManager();
