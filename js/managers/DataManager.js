/**
 * DataManager - 数据管理器
 * 负责游戏数据的加载、保存和管理
 */

// 导入静态数据
const poemData = require('../../data/poemData.js');
const sceneItemData = require('../../data/sceneItemData.js');
const idiomScenesData = require('../../data/idiomScenes.js');

// 默认玩家数据
const DEFAULT_PLAYER_DATA = {
  version: 3,
  poetryPoint: 500,
  wood: 100,
  stone: 50,
  poetryNote: 0,            // 诗笺（新货币）
  unlockedPoems: [],        // 已解锁诗词ID数组
  completedPoems: [],       // 已完成答题的诗词ID数组
  itemInventory: {},        // 景观库存 {itemId: count}，获得几次就能建造几次
  homeMap: [                // 5x5家园地图，0表示空
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0]
  ],
  homeLevels: {},           // 景观等级记录 {"row_col": level}
  likedFriends: [],         // 已点赞的好友列表
  lastLoginDate: null,      // 上次登录日期
  taskProgress: {},         // 任务进度
  completedTasks: [],       // 已完成任务
  claimedTasks: [],         // 已领取奖励的任务
  dailyTaskData: null,      // 每日任务数据
  totalPuzzleCount: 0,      // 总答题次数
  totalBuildCount: 0,       // 总建造次数
  // 成语大侦探相关
  completedIdioms: [],      // 已完成的成语ID数组
  idiomScore: 0,            // 成语大侦探总得分
  idiomStreak: 0,           // 成语连击记录
  totalIdiomCount: 0        // 总成语答题次数
};

// 存储键名
const STORAGE_KEY = 'poetryHome_playerData';

class DataManager {
  constructor() {
    this.playerData = null;
    this.poemData = poemData;
    this.sceneItemData = sceneItemData;
    this.idiomScenesData = idiomScenesData;
  }

  /**
   * 初始化数据管理器
   */
  init() {
    this.loadPlayerData();
    console.log('[DataManager] 初始化完成', this.playerData);
  }

  // ==================== 玩家数据操作 ====================

  /**
   * 加载玩家数据
   */
  loadPlayerData() {
    try {
      const savedData = wx.getStorageSync(STORAGE_KEY);
      if (savedData) {
        // 合并默认数据，确保新字段存在
        this.playerData = { ...DEFAULT_PLAYER_DATA, ...JSON.parse(savedData) };
        // 确保homeLevels存在
        if (!this.playerData.homeLevels) {
          this.playerData.homeLevels = {};
        }
        // 确保itemInventory存在
        if (!this.playerData.itemInventory) {
          this.playerData.itemInventory = {};
        }
        // 兼容旧版本：将unlockedItems数组迁移到itemInventory
        if (this.playerData.unlockedItems && Array.isArray(this.playerData.unlockedItems)) {
          this.playerData.unlockedItems.forEach(itemId => {
            if (!this.playerData.itemInventory[itemId]) {
              this.playerData.itemInventory[itemId] = 1;
            }
          });
          delete this.playerData.unlockedItems;
          this.savePlayerData();
        }
        console.log('[DataManager] 加载存档成功');
      } else {
        this.playerData = { ...DEFAULT_PLAYER_DATA };
        console.log('[DataManager] 创建新存档');
        this.savePlayerData();
      }
    } catch (e) {
      console.error('[DataManager] 加载存档失败', e);
      this.playerData = { ...DEFAULT_PLAYER_DATA };
    }
  }

  /**
   * 保存玩家数据
   */
  savePlayerData() {
    try {
      wx.setStorageSync(STORAGE_KEY, JSON.stringify(this.playerData));
      console.log('[DataManager] 保存存档成功');
      return true;
    } catch (e) {
      console.error('[DataManager] 保存存档失败', e);
      return false;
    }
  }

  /**
   * 重置玩家数据（用于测试）
   */
  resetPlayerData() {
    this.playerData = { ...DEFAULT_PLAYER_DATA };
    this.savePlayerData();
    console.log('[DataManager] 存档已重置');
  }

  // ==================== 资源操作 ====================

  /**
   * 获取当前资源
   */
  getResources() {
    return {
      poetryPoint: this.playerData.poetryPoint,
      wood: this.playerData.wood,
      stone: this.playerData.stone,
      poetryNote: this.playerData.poetryNote || 0
    };
  }

  /**
   * 检查资源是否足够
   * @param {Object} cost - 消耗的资源 {wood: 10, poetryPoint: 50, poetryNote: 20}
   * @returns {boolean}
   */
  checkResources(cost) {
    if (cost.wood && this.playerData.wood < cost.wood) return false;
    if (cost.poetryPoint && this.playerData.poetryPoint < cost.poetryPoint) return false;
    if (cost.stone && this.playerData.stone < cost.stone) return false;
    if (cost.poetryNote && (this.playerData.poetryNote || 0) < cost.poetryNote) return false;
    return true;
  }

  /**
   * 消耗资源
   * @param {Object} cost - 消耗的资源
   * @returns {boolean} 是否成功
   */
  consumeResources(cost) {
    if (!this.checkResources(cost)) {
      console.log('[DataManager] 资源不足');
      return false;
    }

    if (cost.wood) this.playerData.wood -= cost.wood;
    if (cost.poetryPoint) this.playerData.poetryPoint -= cost.poetryPoint;
    if (cost.stone) this.playerData.stone -= cost.stone;
    if (cost.poetryNote) this.playerData.poetryNote -= cost.poetryNote;

    this.savePlayerData();
    console.log('[DataManager] 消耗资源', cost);
    return true;
  }

  /**
   * 增加资源
   * @param {Object} reward - 奖励的资源
   */
  addResources(reward) {
    if (reward.wood) this.playerData.wood += reward.wood;
    if (reward.poetryPoint) this.playerData.poetryPoint += reward.poetryPoint;
    if (reward.stone) this.playerData.stone += reward.stone;
    if (reward.poetryNote) this.playerData.poetryNote = (this.playerData.poetryNote || 0) + reward.poetryNote;

    this.savePlayerData();
    console.log('[DataManager] 获得资源', reward);
  }

  /**
   * 获取诗笺数量
   */
  getPoetryNote() {
    return this.playerData.poetryNote || 0;
  }

  // ==================== 诗词操作 ====================

  /**
   * 获取所有诗词数据
   */
  getAllPoems() {
    return this.poemData;
  }

  /**
   * 根据ID获取诗词
   * @param {number} id
   */
  getPoemById(id) {
    return this.poemData.find(poem => poem.id === id);
  }

  /**
   * 获取下一首未完成的诗词
   */
  getNextUncompletedPoem() {
    return this.poemData.find(poem => !this.playerData.completedPoems.includes(poem.id));
  }

  /**
   * 获取随机一首未完成的诗词
   */
  getRandomUncompletedPoem() {
    const uncompleted = this.poemData.filter(poem => !this.playerData.completedPoems.includes(poem.id));
    if (uncompleted.length === 0) {
      // 所有诗词都完成了，随机返回一首
      return this.poemData[Math.floor(Math.random() * this.poemData.length)];
    }
    return uncompleted[Math.floor(Math.random() * uncompleted.length)];
  }

  /**
   * 完成诗词答题
   * @param {number} poemId
   */
  completePoem(poemId) {
    const poem = this.getPoemById(poemId);
    if (!poem) return false;

    // 标记为已完成
    if (!this.playerData.completedPoems.includes(poemId)) {
      this.playerData.completedPoems.push(poemId);
    }

    // 解锁诗词
    if (!this.playerData.unlockedPoems.includes(poemId)) {
      this.playerData.unlockedPoems.push(poemId);
    }

    // 解锁关联的景观（增加库存数量）
    if (poem.bindSceneItem) {
      this.addItemToInventory(poem.bindSceneItem);
      console.log('[DataManager] 获得景观', poem.bindSceneItem, '当前库存:', this.getItemCount(poem.bindSceneItem));
    }

    // 发放奖励
    this.addResources(poem.reward);

    // 更新统计
    this.playerData.totalPuzzleCount = (this.playerData.totalPuzzleCount || 0) + 1;

    this.savePlayerData();
    return true;
  }

  // ==================== 景观操作 ====================

  /**
   * 获取所有景观数据
   */
  getAllSceneItems() {
    return this.sceneItemData;
  }

  /**
   * 根据ID获取景观
   * @param {number} id
   */
  getSceneItemById(id) {
    return this.sceneItemData.find(item => item.id === id);
  }

  /**
   * 获取已解锁的景观列表（库存大于0的）
   */
  getUnlockedSceneItems() {
    return this.sceneItemData.filter(item =>
      this.getItemCount(item.id) > 0
    );
  }

  /**
   * 获取景观库存数量
   * @param {number} itemId
   */
  getItemCount(itemId) {
    return this.playerData.itemInventory[itemId] || 0;
  }

  /**
   * 增加景观库存
   * @param {number} itemId
   * @param {number} count - 增加数量，默认1
   */
  addItemToInventory(itemId, count = 1) {
    if (!this.playerData.itemInventory) {
      this.playerData.itemInventory = {};
    }
    this.playerData.itemInventory[itemId] = (this.playerData.itemInventory[itemId] || 0) + count;
    this.savePlayerData();
  }

  /**
   * 减少景观库存
   * @param {number} itemId
   * @param {number} count - 减少数量，默认1
   * @returns {boolean} 是否成功
   */
  consumeItemFromInventory(itemId, count = 1) {
    const current = this.getItemCount(itemId);
    if (current < count) {
      return false;
    }
    this.playerData.itemInventory[itemId] = current - count;
    this.savePlayerData();
    return true;
  }

  /**
   * 获取按分类的景观列表
   */
  getSceneItemsByCategory(category) {
    return this.sceneItemData.filter(item => item.category === category);
  }

  /**
   * 检查景观是否已解锁（库存大于0）
   * @param {number} itemId
   */
  isSceneItemUnlocked(itemId) {
    return this.getItemCount(itemId) > 0;
  }

  /**
   * 解锁景观（用于商店购买等，增加库存）
   */
  unlockSceneItem(itemId, count = 1) {
    this.addItemToInventory(itemId, count);
    return true;
  }

  // ==================== 家园地图操作 ====================

  /**
   * 获取家园地图
   */
  getHomeMap() {
    return this.playerData.homeMap;
  }

  /**
   * 获取指定格子的景观ID
   * @param {number} row
   * @param {number} col
   */
  getMapCell(row, col) {
    if (row < 0 || row >= 5 || col < 0 || col >= 5) return -1;
    return this.playerData.homeMap[row][col];
  }

  /**
   * 获取指定格子的景观等级
   * @param {number} row
   * @param {number} col
   */
  getItemLevel(row, col) {
    const key = `${row}_${col}`;
    return this.playerData.homeLevels[key] || 1;
  }

  /**
   * 在指定位置建造景观
   * @param {number} row
   * @param {number} col
   * @param {number} itemId
   * @returns {boolean} 是否成功
   */
  buildSceneItem(row, col, itemId) {
    // 检查位置是否有效
    if (row < 0 || row >= 5 || col < 0 || col >= 5) {
      console.log('[DataManager] 无效的建造位置');
      return false;
    }

    // 检查位置是否为空
    if (this.playerData.homeMap[row][col] !== 0) {
      console.log('[DataManager] 该位置已有建筑');
      return false;
    }

    // 检查景观库存是否足够
    if (this.getItemCount(itemId) <= 0) {
      console.log('[DataManager] 景观库存不足');
      return false;
    }

    // 获取景观数据
    const item = this.getSceneItemById(itemId);
    if (!item) {
      console.log('[DataManager] 景观不存在');
      return false;
    }

    // 检查并消耗资源
    if (!this.consumeResources(item.cost)) {
      return false;
    }

    // 消耗景观库存
    this.consumeItemFromInventory(itemId, 1);

    // 放置景观
    this.playerData.homeMap[row][col] = itemId;
    // 初始化等级为1
    const key = `${row}_${col}`;
    this.playerData.homeLevels[key] = 1;

    // 更新统计
    this.playerData.totalBuildCount = (this.playerData.totalBuildCount || 0) + 1;

    this.savePlayerData();

    console.log(`[DataManager] 在(${row},${col})建造了${item.name}，剩余库存: ${this.getItemCount(itemId)}`);
    return true;
  }

  /**
   * 升级指定位置的景观
   * @param {number} row
   * @param {number} col
   * @returns {Object|null} 升级结果
   */
  upgradeSceneItem(row, col) {
    const itemId = this.getMapCell(row, col);
    if (itemId <= 0) {
      console.log('[DataManager] 该位置没有景观');
      return null;
    }

    const item = this.getSceneItemById(itemId);
    if (!item || !item.upgrades) {
      console.log('[DataManager] 该景观不可升级');
      return null;
    }

    const currentLevel = this.getItemLevel(row, col);
    const nextUpgrade = item.upgrades.find(u => u.level === currentLevel + 1);

    if (!nextUpgrade) {
      console.log('[DataManager] 已达到最高等级');
      return null;
    }

    // 检查并消耗资源
    if (!this.consumeResources(nextUpgrade.cost)) {
      return null;
    }

    // 升级
    const key = `${row}_${col}`;
    this.playerData.homeLevels[key] = nextUpgrade.level;
    this.savePlayerData();

    console.log(`[DataManager] 升级(${row},${col})的${item.name}到等级${nextUpgrade.level}`);
    return {
      newLevel: nextUpgrade.level,
      newProsperity: nextUpgrade.prosperity,
      newEmoji: nextUpgrade.emoji
    };
  }

  /**
   * 获取景观升级信息
   * @param {number} row
   * @param {number} col
   */
  getUpgradeInfo(row, col) {
    const itemId = this.getMapCell(row, col);
    if (itemId <= 0) return null;

    const item = this.getSceneItemById(itemId);
    if (!item || !item.upgrades) return null;

    const currentLevel = this.getItemLevel(row, col);
    const nextUpgrade = item.upgrades.find(u => u.level === currentLevel + 1);
    const maxLevel = item.upgrades.length > 0 ? Math.max(...item.upgrades.map(u => u.level)) : 1;

    return {
      currentLevel,
      maxLevel,
      nextUpgrade,
      canUpgrade: !!nextUpgrade
    };
  }

  /**
   * 移除指定位置的景观
   * @param {number} row
   * @param {number} col
   */
  removeSceneItem(row, col) {
    if (row < 0 || row >= 5 || col < 0 || col >= 5) return false;
    this.playerData.homeMap[row][col] = 0;
    // 清除等级记录
    const key = `${row}_${col}`;
    delete this.playerData.homeLevels[key];
    this.savePlayerData();
    return true;
  }

  /**
   * 计算家园繁荣度
   */
  calculateProsperity() {
    let total = 0;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        const itemId = this.playerData.homeMap[row][col];
        if (itemId !== 0) {
          const item = this.getSceneItemById(itemId);
          if (item) {
            const level = this.getItemLevel(row, col);
            // 根据等级获取繁荣度
            if (level > 1 && item.upgrades) {
              const upgrade = item.upgrades.find(u => u.level === level);
              total += upgrade ? upgrade.prosperity : item.prosperity;
            } else {
              total += item.prosperity || 0;
            }
          }
        }
      }
    }
    return total;
  }

  /**
   * 获取景观当前显示的emoji（根据等级）
   */
  getItemEmoji(row, col) {
    const itemId = this.getMapCell(row, col);
    if (itemId <= 0) return '';

    const item = this.getSceneItemById(itemId);
    if (!item) return '';

    const level = this.getItemLevel(row, col);
    if (level > 1 && item.upgrades) {
      const upgrade = item.upgrades.find(u => u.level === level);
      return upgrade ? upgrade.emoji : item.emoji;
    }
    return item.emoji || '🏠';
  }

  // ==================== 社交操作 ====================

  /**
   * 检查是否已点赞好友
   * @param {string} friendId
   */
  hasLikedFriend(friendId) {
    return this.playerData.likedFriends.includes(friendId);
  }

  /**
   * 点赞好友
   * @param {string} friendId
   */
  likeFriend(friendId) {
    if (!this.hasLikedFriend(friendId)) {
      this.playerData.likedFriends.push(friendId);
      this.savePlayerData();
      return true;
    }
    return false;
  }

  /**
   * 重置每日点赞（新的一天调用）
   */
  resetDailyLikes() {
    this.playerData.likedFriends = [];
    this.savePlayerData();
  }

  // ==================== 统计数据 ====================

  /**
   * 获取统计数据
   */
  getStatistics() {
    // 计算库存中有数量的景观种类数
    const inventoryCount = Object.values(this.playerData.itemInventory || {}).filter(count => count > 0).length;
    return {
      totalPuzzleCount: this.playerData.totalPuzzleCount || 0,
      totalBuildCount: this.playerData.totalBuildCount || 0,
      completedPoemsCount: this.playerData.completedPoems.length,
      unlockedItemsCount: inventoryCount,
      prosperity: this.calculateProsperity(),
      // 成语相关统计
      totalIdiomCount: this.playerData.totalIdiomCount || 0,
      idiomScore: this.playerData.idiomScore || 0,
      completedIdiomsCount: (this.playerData.completedIdioms || []).length
    };
  }

  // ==================== 成语大侦探操作 ====================

  /**
   * 获取所有成语场景数据
   */
  getAllIdiomScenes() {
    return this.idiomScenesData;
  }

  /**
   * 根据ID获取成语场景
   * @param {string} id
   */
  getIdiomSceneById(id) {
    return this.idiomScenesData.find(scene => scene.id === id);
  }

  /**
   * 根据难度获取成语场景
   * @param {number} difficulty - 难度等级 1/2/3
   * @param {number} count - 获取数量
   */
  getIdiomScenesByDifficulty(difficulty, count = 10) {
    const scenes = this.idiomScenesData.filter(scene => scene.difficulty === difficulty);
    // 打乱顺序
    const shuffled = scenes.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  /**
   * 获取随机一个未完成的成语
   */
  getRandomUncompletedIdiom() {
    const completedIds = this.playerData.completedIdioms || [];
    const uncompleted = this.idiomScenesData.filter(scene => !completedIds.includes(scene.id));

    if (uncompleted.length === 0) {
      // 所有成语都完成了，随机返回一个
      return this.getRandomIdiom();
    }

    return uncompleted[Math.floor(Math.random() * uncompleted.length)];
  }

  /**
   * 获取随机一个成语
   */
  getRandomIdiom() {
    return this.idiomScenesData[Math.floor(Math.random() * this.idiomScenesData.length)];
  }

  /**
   * 完成成语答题
   * @param {string} idiomId
   */
  completeIdiom(idiomId) {
    if (!this.playerData.completedIdioms) {
      this.playerData.completedIdioms = [];
    }

    // 标记为已完成
    if (!this.playerData.completedIdioms.includes(idiomId)) {
      this.playerData.completedIdioms.push(idiomId);
    }

    // 更新统计
    this.playerData.totalIdiomCount = (this.playerData.totalIdiomCount || 0) + 1;

    this.savePlayerData();
    console.log('[DataManager] 完成成语', idiomId);
    return true;
  }

  /**
   * 获取成语得分
   */
  getIdiomScore() {
    return this.playerData.idiomScore || 0;
  }

  /**
   * 设置成语得分
   * @param {number} score
   */
  setIdiomScore(score) {
    this.playerData.idiomScore = score;
    this.savePlayerData();
  }

  /**
   * 增加成语得分
   * @param {number} points
   */
  addIdiomScore(points) {
    this.playerData.idiomScore = (this.playerData.idiomScore || 0) + points;
    this.savePlayerData();
    return this.playerData.idiomScore;
  }

  /**
   * 获取成语统计数据
   */
  getIdiomStats() {
    return {
      totalCount: this.playerData.totalIdiomCount || 0,
      completedCount: (this.playerData.completedIdioms || []).length,
      totalScenes: this.idiomScenesData.length,
      score: this.playerData.idiomScore || 0,
      bestStreak: this.playerData.idiomStreak || 0
    };
  }

  /**
   * 更新最佳连击记录
   * @param {number} streak
   */
  updateIdiomStreak(streak) {
    if (streak > (this.playerData.idiomStreak || 0)) {
      this.playerData.idiomStreak = streak;
      this.savePlayerData();
    }
  }

  /**
   * 检查成语是否已完成
   * @param {string} idiomId
   */
  isIdiomCompleted(idiomId) {
    return (this.playerData.completedIdioms || []).includes(idiomId);
  }
}

// 导出单例
module.exports = new DataManager();
