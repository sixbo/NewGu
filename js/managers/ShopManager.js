/**
 * ShopManager - 商店管理器
 * 负责游戏内购买、虚拟商品、特权系统
 */

const dataManager = require('./DataManager');

// 商品类型
const PRODUCT_TYPES = {
  CURRENCY: 'currency',      // 货币包
  PRIVILEGE: 'privilege',    // 特权
  SKIN: 'skin',              // 皮肤
  BUNDLE: 'bundle'           // 礼包
};

// 商品配置
const PRODUCTS = {
  // ==================== 货币包 ====================
  poetry_point_small: {
    id: 'poetry_point_small',
    type: PRODUCT_TYPES.CURRENCY,
    name: '诗笺小包',
    description: '获得100诗笺',
    icon: '📜',
    price: 6,
    rewards: { poetryPoint: 100 },
    tag: ''
  },
  poetry_point_medium: {
    id: 'poetry_point_medium',
    type: PRODUCT_TYPES.CURRENCY,
    name: '诗笺中包',
    description: '获得300诗笺',
    icon: '📜',
    price: 18,
    rewards: { poetryPoint: 300 },
    tag: '热销'
  },
  poetry_point_large: {
    id: 'poetry_point_large',
    type: PRODUCT_TYPES.CURRENCY,
    name: '诗笺大包',
    description: '获得680诗笺',
    icon: '📜',
    price: 30,
    rewards: { poetryPoint: 680 },
    tag: '超值'
  },
  wood_small: {
    id: 'wood_small',
    type: PRODUCT_TYPES.CURRENCY,
    name: '木材小包',
    description: '获得50木材',
    icon: '🪵',
    price: 6,
    rewards: { wood: 50 },
    tag: ''
  },
  wood_large: {
    id: 'wood_large',
    type: PRODUCT_TYPES.CURRENCY,
    name: '木材大包',
    description: '获得150木材',
    icon: '🪵',
    price: 12,
    rewards: { wood: 150 },
    tag: '超值'
  },

  // ==================== 特权 ====================
  remove_ads: {
    id: 'remove_ads',
    type: PRODUCT_TYPES.PRIVILEGE,
    name: '去广告特权',
    description: '永久去除所有广告',
    icon: '🚫',
    price: 18,
    permanent: true,
    privilegeKey: 'noAds',
    tag: '推荐'
  },
  monthly_card: {
    id: 'monthly_card',
    type: PRODUCT_TYPES.PRIVILEGE,
    name: '诗仙月卡',
    description: '30天每日领取50诗笺+20木材',
    icon: '🎴',
    price: 30,
    duration: 30, // 天
    dailyRewards: { poetryPoint: 50, wood: 20 },
    privilegeKey: 'monthlyCard',
    tag: '超值'
  },
  vip_permanent: {
    id: 'vip_permanent',
    type: PRODUCT_TYPES.PRIVILEGE,
    name: '永久VIP',
    description: '去广告+每日双倍奖励+专属皮肤',
    icon: '👑',
    price: 68,
    permanent: true,
    privilegeKey: 'vip',
    includes: ['noAds', 'doubleReward', 'vipSkin'],
    tag: '尊享'
  },

  // ==================== 皮肤 ====================
  skin_spring: {
    id: 'skin_spring',
    type: PRODUCT_TYPES.SKIN,
    name: '春日桃源',
    description: '春意盎然的家园主题',
    icon: '🌸',
    price: 12,
    skinKey: 'spring_premium',
    tag: ''
  },
  skin_night: {
    id: 'skin_night',
    type: PRODUCT_TYPES.SKIN,
    name: '月夜诗境',
    description: '静谧的月夜主题',
    icon: '🌙',
    price: 12,
    skinKey: 'night_premium',
    tag: ''
  },
  skin_festival: {
    id: 'skin_festival',
    type: PRODUCT_TYPES.SKIN,
    name: '节庆华章',
    description: '喜庆的节日主题',
    icon: '🎊',
    price: 18,
    skinKey: 'festival_premium',
    tag: '限定'
  },

  // ==================== 礼包 ====================
  starter_bundle: {
    id: 'starter_bundle',
    type: PRODUCT_TYPES.BUNDLE,
    name: '新手礼包',
    description: '200诗笺+100木材+春日皮肤',
    icon: '🎁',
    price: 6,
    originalPrice: 30,
    rewards: { poetryPoint: 200, wood: 100 },
    includes: ['skin_spring'],
    oneTime: true,
    tag: '首充'
  },
  weekly_bundle: {
    id: 'weekly_bundle',
    type: PRODUCT_TYPES.BUNDLE,
    name: '每周礼包',
    description: '500诗笺+200木材',
    icon: '📦',
    price: 25,
    originalPrice: 48,
    rewards: { poetryPoint: 500, wood: 200 },
    weeklyLimit: 1,
    tag: '限购'
  },
  festival_bundle: {
    id: 'festival_bundle',
    type: PRODUCT_TYPES.BUNDLE,
    name: '节日礼包',
    description: '1000诗笺+500木材+节庆皮肤',
    icon: '🧧',
    price: 68,
    originalPrice: 128,
    rewards: { poetryPoint: 1000, wood: 500 },
    includes: ['skin_festival'],
    oneTime: true,
    tag: '限时'
  }
};

class ShopManager {
  constructor() {
    this.products = PRODUCTS;
    this.purchaseHistory = [];
    this.privileges = {};
  }

  /**
   * 初始化
   */
  init() {
    this.loadPurchaseData();
    this.checkPrivileges();
    console.log('[ShopManager] 初始化完成');
  }

  /**
   * 加载购买数据
   */
  loadPurchaseData() {
    this.purchaseHistory = dataManager.playerData.purchaseHistory || [];
    this.privileges = dataManager.playerData.privileges || {};
  }

  /**
   * 保存购买数据
   */
  savePurchaseData() {
    dataManager.playerData.purchaseHistory = this.purchaseHistory;
    dataManager.playerData.privileges = this.privileges;
    dataManager.savePlayerData();
  }

  /**
   * 检查特权状态
   */
  checkPrivileges() {
    const now = Date.now();

    // 检查月卡是否过期
    if (this.privileges.monthlyCard) {
      if (this.privileges.monthlyCard.expireTime < now) {
        this.privileges.monthlyCard.active = false;
        console.log('[ShopManager] 月卡已过期');
      }
    }

    this.savePurchaseData();
  }

  /**
   * 获取商品列表（按类型）
   */
  getProductsByType(type) {
    return Object.values(this.products).filter(p => p.type === type);
  }

  /**
   * 获取所有可购买商品
   */
  getAvailableProducts() {
    const available = [];

    Object.values(this.products).forEach(product => {
      const status = this.getProductStatus(product.id);
      if (status.available) {
        available.push({
          ...product,
          status: status
        });
      }
    });

    return available;
  }

  /**
   * 获取商品状态
   */
  getProductStatus(productId) {
    const product = this.products[productId];
    if (!product) return { available: false, reason: '商品不存在' };

    // 检查一次性购买
    if (product.oneTime) {
      const purchased = this.purchaseHistory.some(p => p.productId === productId);
      if (purchased) {
        return { available: false, reason: '已购买', purchased: true };
      }
    }

    // 检查每周限购
    if (product.weeklyLimit) {
      const weekStart = this.getWeekStart();
      const weekPurchases = this.purchaseHistory.filter(p =>
        p.productId === productId && p.time >= weekStart
      ).length;
      if (weekPurchases >= product.weeklyLimit) {
        return { available: false, reason: '本周已达购买上限', weeklyRemaining: 0 };
      }
      return { available: true, weeklyRemaining: product.weeklyLimit - weekPurchases };
    }

    // 检查永久特权是否已拥有
    if (product.permanent && product.privilegeKey) {
      if (this.hasPrivilege(product.privilegeKey)) {
        return { available: false, reason: '已拥有', purchased: true };
      }
    }

    return { available: true };
  }

  /**
   * 获取本周开始时间
   */
  getWeekStart() {
    const now = new Date();
    const day = now.getDay() || 7;
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - day + 1);
    weekStart.setHours(0, 0, 0, 0);
    return weekStart.getTime();
  }

  /**
   * 购买商品
   */
  async purchase(productId) {
    const product = this.products[productId];
    if (!product) {
      return { success: false, error: '商品不存在' };
    }

    const status = this.getProductStatus(productId);
    if (!status.available) {
      return { success: false, error: status.reason };
    }

    // 调用微信支付
    const payResult = await this.wxPay(product);
    if (!payResult.success) {
      return { success: false, error: payResult.error || '支付失败' };
    }

    // 发放奖励
    const rewards = this.grantRewards(product);

    // 记录购买
    this.purchaseHistory.push({
      productId: productId,
      time: Date.now(),
      price: product.price,
      transactionId: payResult.transactionId
    });

    this.savePurchaseData();

    console.log('[ShopManager] 购买成功:', productId);

    return {
      success: true,
      rewards: rewards,
      product: product
    };
  }

  /**
   * 微信支付
   */
  async wxPay(product) {
    // 检查微信环境
    if (typeof wx === 'undefined') {
      // 开发环境模拟
      return this.simulatePay(product);
    }

    return new Promise((resolve) => {
      // 实际项目中，这里需要先调用后端接口获取支付参数
      // 然后调用 wx.requestMidasPayment 或 wx.requestPayment

      // 微信小游戏虚拟支付（米大师）
      if (wx.requestMidasPayment) {
        wx.requestMidasPayment({
          mode: 'game',
          env: 0, // 0: 正式环境, 1: 沙箱环境
          offerId: 'your_offer_id', // 替换为实际的offerId
          currencyType: 'CNY',
          platform: 'android', // 或 ios
          buyQuantity: product.price * 10, // 游戏币数量（1元=10游戏币）
          zoneId: '1',
          success: (res) => {
            resolve({
              success: true,
              transactionId: res.billNo || Date.now().toString()
            });
          },
          fail: (err) => {
            console.error('[ShopManager] 支付失败', err);
            resolve({
              success: false,
              error: err.errMsg || '支付失败'
            });
          }
        });
      } else {
        // 不支持支付，使用模拟
        resolve(this.simulatePay(product));
      }
    });
  }

  /**
   * 模拟支付（开发测试用）
   */
  simulatePay(product) {
    return new Promise((resolve) => {
      if (typeof wx !== 'undefined' && wx.showModal) {
        wx.showModal({
          title: '模拟支付',
          content: `确认购买 ${product.name}？\n价格：¥${product.price}`,
          confirmText: '确认支付',
          cancelText: '取消',
          success: (res) => {
            if (res.confirm) {
              resolve({
                success: true,
                transactionId: 'sim_' + Date.now()
              });
            } else {
              resolve({
                success: false,
                error: '用户取消'
              });
            }
          }
        });
      } else {
        // 非微信环境直接成功
        resolve({
          success: true,
          transactionId: 'dev_' + Date.now()
        });
      }
    });
  }

  /**
   * 发放奖励
   */
  grantRewards(product) {
    const rewards = {};

    // 货币奖励
    if (product.rewards) {
      Object.keys(product.rewards).forEach(key => {
        rewards[key] = product.rewards[key];
      });
      dataManager.addResources(product.rewards);
    }

    // 特权
    if (product.privilegeKey) {
      this.grantPrivilege(product);
      rewards.privilege = product.privilegeKey;
    }

    // 皮肤
    if (product.skinKey) {
      this.unlockSkin(product.skinKey);
      rewards.skin = product.skinKey;
    }

    // 礼包包含的内容
    if (product.includes) {
      product.includes.forEach(itemId => {
        const item = this.products[itemId];
        if (item) {
          if (item.type === PRODUCT_TYPES.SKIN) {
            this.unlockSkin(item.skinKey);
            rewards.skin = item.skinKey;
          } else if (item.type === PRODUCT_TYPES.PRIVILEGE) {
            this.grantPrivilege(item);
            rewards.privilege = item.privilegeKey;
          }
        }
      });
    }

    return rewards;
  }

  /**
   * 授予特权
   */
  grantPrivilege(product) {
    const key = product.privilegeKey;

    if (product.permanent) {
      this.privileges[key] = {
        active: true,
        permanent: true,
        grantTime: Date.now()
      };
    } else if (product.duration) {
      const expireTime = Date.now() + product.duration * 24 * 60 * 60 * 1000;
      this.privileges[key] = {
        active: true,
        permanent: false,
        grantTime: Date.now(),
        expireTime: expireTime,
        dailyRewards: product.dailyRewards,
        lastClaimDate: null
      };
    }

    // VIP包含的特权
    if (product.includes) {
      product.includes.forEach(priv => {
        this.privileges[priv] = {
          active: true,
          permanent: true,
          grantTime: Date.now(),
          fromVip: true
        };
      });
    }

    this.savePurchaseData();
  }

  /**
   * 解锁皮肤
   */
  unlockSkin(skinKey) {
    const unlockedSkins = dataManager.playerData.unlockedSkins || [];
    if (!unlockedSkins.includes(skinKey)) {
      unlockedSkins.push(skinKey);
      dataManager.playerData.unlockedSkins = unlockedSkins;
      dataManager.savePlayerData();
    }
  }

  /**
   * 检查是否拥有特权
   */
  hasPrivilege(key) {
    const priv = this.privileges[key];
    if (!priv) return false;

    if (priv.permanent) return priv.active;

    // 检查是否过期
    if (priv.expireTime && priv.expireTime < Date.now()) {
      priv.active = false;
      this.savePurchaseData();
      return false;
    }

    return priv.active;
  }

  /**
   * 是否去广告
   */
  isAdFree() {
    return this.hasPrivilege('noAds') || this.hasPrivilege('vip');
  }

  /**
   * 是否双倍奖励
   */
  hasDoubleReward() {
    return this.hasPrivilege('doubleReward') || this.hasPrivilege('vip');
  }

  /**
   * 是否VIP
   */
  isVip() {
    return this.hasPrivilege('vip');
  }

  /**
   * 领取月卡每日奖励
   */
  claimMonthlyCardReward() {
    if (!this.hasPrivilege('monthlyCard')) {
      return { success: false, error: '未购买月卡' };
    }

    const card = this.privileges.monthlyCard;
    const today = new Date().toDateString();

    if (card.lastClaimDate === today) {
      return { success: false, error: '今日已领取' };
    }

    // 发放奖励
    const rewards = card.dailyRewards || { poetryPoint: 50, wood: 20 };
    dataManager.addResources(rewards);

    card.lastClaimDate = today;
    this.savePurchaseData();

    return { success: true, rewards: rewards };
  }

  /**
   * 获取月卡剩余天数
   */
  getMonthlyCardDaysLeft() {
    if (!this.hasPrivilege('monthlyCard')) return 0;

    const card = this.privileges.monthlyCard;
    if (!card.expireTime) return 0;

    const daysLeft = Math.ceil((card.expireTime - Date.now()) / (24 * 60 * 60 * 1000));
    return Math.max(0, daysLeft);
  }

  /**
   * 检查月卡今日是否可领取
   */
  canClaimMonthlyCard() {
    if (!this.hasPrivilege('monthlyCard')) return false;

    const card = this.privileges.monthlyCard;
    const today = new Date().toDateString();
    return card.lastClaimDate !== today;
  }

  /**
   * 获取购买统计
   */
  getPurchaseStats() {
    const stats = {
      totalSpent: 0,
      purchaseCount: this.purchaseHistory.length,
      firstPurchaseTime: null,
      lastPurchaseTime: null,
      productCounts: {}
    };

    this.purchaseHistory.forEach(p => {
      stats.totalSpent += p.price || 0;
      stats.productCounts[p.productId] = (stats.productCounts[p.productId] || 0) + 1;

      if (!stats.firstPurchaseTime || p.time < stats.firstPurchaseTime) {
        stats.firstPurchaseTime = p.time;
      }
      if (!stats.lastPurchaseTime || p.time > stats.lastPurchaseTime) {
        stats.lastPurchaseTime = p.time;
      }
    });

    return stats;
  }

  /**
   * 是否首充
   */
  isFirstPurchase() {
    return this.purchaseHistory.length === 0;
  }

  /**
   * 获取推荐商品
   */
  getRecommendedProducts() {
    const recommended = [];

    // 首充推荐新手礼包
    if (this.isFirstPurchase()) {
      const starter = this.products.starter_bundle;
      if (starter) {
        recommended.push({ ...starter, reason: '首充特惠' });
      }
    }

    // 未购买月卡推荐月卡
    if (!this.hasPrivilege('monthlyCard')) {
      const monthly = this.products.monthly_card;
      if (monthly) {
        recommended.push({ ...monthly, reason: '每日福利' });
      }
    }

    // 未去广告推荐去广告
    if (!this.isAdFree()) {
      const noAds = this.products.remove_ads;
      if (noAds) {
        recommended.push({ ...noAds, reason: '畅玩无忧' });
      }
    }

    return recommended;
  }
}

// 导出单例和常量
const shopManager = new ShopManager();
shopManager.PRODUCT_TYPES = PRODUCT_TYPES;
shopManager.PRODUCTS = PRODUCTS;

module.exports = shopManager;
