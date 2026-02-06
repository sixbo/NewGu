/**
 * UserManager - 用户管理器
 * 负责微信登录、用户信息管理
 */

const dataManager = require('./DataManager');

class UserManager {
  constructor() {
    this.userInfo = null;      // 用户信息
    this.isLoggedIn = false;   // 是否已登录
    this.openId = null;        // 用户openId
    this.sessionKey = null;    // 会话密钥
  }

  /**
   * 初始化用户管理器
   */
  init() {
    // 尝试从本地存储恢复用户信息
    this.loadUserInfo();
    console.log('[UserManager] 初始化完成');
  }

  /**
   * 从本地存储加载用户信息
   */
  loadUserInfo() {
    try {
      const savedUserInfo = wx.getStorageSync('poetryHome_userInfo');
      if (savedUserInfo) {
        this.userInfo = JSON.parse(savedUserInfo);
        this.isLoggedIn = true;
        console.log('[UserManager] 恢复用户信息成功');
      }
    } catch (e) {
      console.log('[UserManager] 加载用户信息失败:', e);
    }
  }

  /**
   * 保存用户信息到本地存储
   */
  saveUserInfo() {
    try {
      if (this.userInfo) {
        wx.setStorageSync('poetryHome_userInfo', JSON.stringify(this.userInfo));
        console.log('[UserManager] 保存用户信息成功');
      }
    } catch (e) {
      console.log('[UserManager] 保存用户信息失败:', e);
    }
  }

  /**
   * 微信登录（获取code）
   * @returns {Promise}
   */
  wxLogin() {
    return new Promise((resolve, reject) => {
      if (typeof wx === 'undefined') {
        reject(new Error('非微信环境'));
        return;
      }

      wx.login({
        success: (res) => {
          if (res.code) {
            console.log('[UserManager] 获取登录code成功');
            // 这里可以将code发送到服务器换取openId和sessionKey
            // 由于没有后端服务器，我们只记录登录状态
            this.isLoggedIn = true;
            resolve(res.code);
          } else {
            reject(new Error('登录失败: ' + res.errMsg));
          }
        },
        fail: (err) => {
          console.log('[UserManager] 登录失败:', err);
          reject(err);
        }
      });
    });
  }

  /**
   * 获取用户信息（需要用户授权）
   * 注意：微信新版本需要使用按钮触发
   * @returns {Promise}
   */
  getUserProfile() {
    return new Promise((resolve, reject) => {
      if (typeof wx === 'undefined') {
        reject(new Error('非微信环境'));
        return;
      }

      // 使用 wx.getUserProfile 获取用户信息（需要用户主动触发）
      wx.getUserProfile({
        desc: '用于完善用户资料',
        success: (res) => {
          console.log('[UserManager] 获取用户信息成功');
          this.userInfo = {
            nickName: res.userInfo.nickName,
            avatarUrl: res.userInfo.avatarUrl,
            gender: res.userInfo.gender,
            country: res.userInfo.country,
            province: res.userInfo.province,
            city: res.userInfo.city
          };
          this.isLoggedIn = true;
          this.saveUserInfo();

          // 同步到玩家数据
          if (dataManager.playerData) {
            dataManager.playerData.userInfo = this.userInfo;
            dataManager.savePlayerData();
          }

          resolve(this.userInfo);
        },
        fail: (err) => {
          console.log('[UserManager] 获取用户信息失败:', err);
          // 用户拒绝授权，使用默认信息
          reject(err);
        }
      });
    });
  }

  /**
   * 检查登录状态
   * @returns {Promise}
   */
  checkSession() {
    return new Promise((resolve, reject) => {
      if (typeof wx === 'undefined') {
        reject(new Error('非微信环境'));
        return;
      }

      wx.checkSession({
        success: () => {
          console.log('[UserManager] 会话有效');
          resolve(true);
        },
        fail: () => {
          console.log('[UserManager] 会话已过期');
          this.isLoggedIn = false;
          resolve(false);
        }
      });
    });
  }

  /**
   * 完整的登录流程
   * @returns {Promise}
   */
  async login() {
    try {
      // 1. 先检查会话是否有效
      const sessionValid = await this.checkSession();

      // 2. 如果会话无效，重新登录
      if (!sessionValid) {
        await this.wxLogin();
      }

      // 3. 如果已有用户信息，直接返回
      if (this.userInfo) {
        return this.userInfo;
      }

      // 4. 否则需要用户授权获取信息
      return await this.getUserProfile();
    } catch (e) {
      console.log('[UserManager] 登录流程失败:', e);
      throw e;
    }
  }

  /**
   * 退出登录
   */
  logout() {
    this.userInfo = null;
    this.isLoggedIn = false;
    this.openId = null;
    this.sessionKey = null;

    try {
      wx.removeStorageSync('poetryHome_userInfo');
    } catch (e) {}

    console.log('[UserManager] 已退出登录');
  }

  /**
   * 获取用户昵称（带默认值）
   */
  getNickName() {
    return this.userInfo?.nickName || '诗词爱好者';
  }

  /**
   * 获取用户头像URL（带默认值）
   */
  getAvatarUrl() {
    return this.userInfo?.avatarUrl || '';
  }

  /**
   * 是否已获取用户信息
   */
  hasUserInfo() {
    return this.userInfo !== null;
  }
}

// 导出单例
module.exports = new UserManager();
