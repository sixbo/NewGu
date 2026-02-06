/**
 * 隐私协议管理
 * 用于处理微信小游戏隐私协议相关逻辑
 */

const privacyManager = {
  /**
   * 检查是否需要显示隐私协议
   */
  checkPrivacy(callback) {
    if (typeof wx === 'undefined' || !wx.getPrivacySetting) {
      // 不支持隐私API，直接通过
      if (callback) callback(true);
      return;
    }

    wx.getPrivacySetting({
      success: (res) => {
        console.log('[Privacy] 隐私设置:', res);
        if (res.needAuthorization) {
          // 需要用户授权
          this.showPrivacyPopup(callback);
        } else {
          // 已授权
          if (callback) callback(true);
        }
      },
      fail: () => {
        if (callback) callback(true);
      }
    });
  },

  /**
   * 显示隐私协议弹窗
   */
  showPrivacyPopup(callback) {
    if (typeof wx === 'undefined') {
      if (callback) callback(true);
      return;
    }

    wx.showModal({
      title: '隐私保护提示',
      content: '欢迎使用诗境家园！在使用前，请阅读并同意《用户隐私保护指引》。我们将依法保护您的个人信息安全。',
      confirmText: '同意',
      cancelText: '拒绝',
      success: (res) => {
        if (res.confirm) {
          // 用户同意
          this.agreePrivacy(callback);
        } else {
          // 用户拒绝
          wx.showToast({
            title: '需要同意隐私协议才能使用',
            icon: 'none',
            duration: 2000
          });
          if (callback) callback(false);
        }
      }
    });
  },

  /**
   * 同意隐私协议
   */
  agreePrivacy(callback) {
    if (typeof wx !== 'undefined' && wx.requirePrivacyAuthorize) {
      wx.requirePrivacyAuthorize({
        success: () => {
          console.log('[Privacy] 用户同意隐私协议');
          if (callback) callback(true);
        },
        fail: () => {
          console.log('[Privacy] 隐私授权失败');
          if (callback) callback(false);
        }
      });
    } else {
      if (callback) callback(true);
    }
  },

  /**
   * 打开隐私协议页面
   */
  openPrivacyContract() {
    if (typeof wx !== 'undefined' && wx.openPrivacyContract) {
      wx.openPrivacyContract({
        success: () => {
          console.log('[Privacy] 打开隐私协议成功');
        },
        fail: (err) => {
          console.error('[Privacy] 打开隐私协议失败', err);
        }
      });
    }
  }
};

module.exports = privacyManager;
