/**
 * AdManager - 广告管理器
 * 负责激励视频广告的加载和展示
 */

class AdManager {
  constructor() {
    this.rewardedVideoAd = null;
    this.isAdLoaded = false;
    this.onRewardCallback = null;
    this.onCloseCallback = null;
  }

  /**
   * 初始化广告管理器
   */
  init() {
    // 检查是否支持广告
    if (typeof wx === 'undefined' || !wx.createRewardedVideoAd) {
      console.log('[AdManager] 当前环境不支持广告');
      return;
    }

    try {
      // 创建激励视频广告实例
      // 注意：需要替换为真实的广告单元ID
      this.rewardedVideoAd = wx.createRewardedVideoAd({
        adUnitId: 'adunit-xxxxxxxxxx'  // 替换为你的广告单元ID
      });

      // 监听加载事件
      this.rewardedVideoAd.onLoad(() => {
        console.log('[AdManager] 激励视频广告加载成功');
        this.isAdLoaded = true;
      });

      // 监听错误事件
      this.rewardedVideoAd.onError((err) => {
        console.error('[AdManager] 激励视频广告加载失败', err);
        this.isAdLoaded = false;
      });

      // 监听关闭事件
      this.rewardedVideoAd.onClose((res) => {
        console.log('[AdManager] 激励视频广告关闭', res);

        if (res && res.isEnded) {
          // 用户完整观看了广告
          console.log('[AdManager] 用户完整观看广告，发放奖励');
          if (this.onRewardCallback) {
            this.onRewardCallback();
          }
        } else {
          // 用户中途退出
          console.log('[AdManager] 用户中途退出广告');
        }

        if (this.onCloseCallback) {
          this.onCloseCallback();
        }

        // 重新加载广告
        this.loadAd();
      });

      // 预加载广告
      this.loadAd();

      console.log('[AdManager] 初始化完成');
    } catch (e) {
      console.error('[AdManager] 初始化失败', e);
    }
  }

  /**
   * 加载广告
   */
  loadAd() {
    if (!this.rewardedVideoAd) return;

    this.rewardedVideoAd.load()
      .then(() => {
        this.isAdLoaded = true;
      })
      .catch((err) => {
        console.error('[AdManager] 广告加载失败', err);
        this.isAdLoaded = false;
      });
  }

  /**
   * 展示激励视频广告
   * @param {Function} onReward - 完整观看后的奖励回调
   * @param {Function} onClose - 广告关闭回调
   * @returns {boolean} 是否成功展示
   */
  showRewardedAd(onReward, onClose) {
    if (!this.rewardedVideoAd) {
      console.log('[AdManager] 广告未初始化');
      // 模拟广告（开发测试用）
      return this.simulateAd(onReward, onClose);
    }

    this.onRewardCallback = onReward;
    this.onCloseCallback = onClose;

    this.rewardedVideoAd.show()
      .catch((err) => {
        console.error('[AdManager] 广告展示失败', err);
        // 尝试重新加载后展示
        this.rewardedVideoAd.load()
          .then(() => this.rewardedVideoAd.show())
          .catch((err2) => {
            console.error('[AdManager] 重试展示失败', err2);
            if (onClose) onClose();
          });
      });

    return true;
  }

  /**
   * 模拟广告（开发测试用）
   */
  simulateAd(onReward, onClose) {
    console.log('[AdManager] 模拟广告展示');

    // 模拟3秒广告
    wx.showModal({
      title: '模拟广告',
      content: '这是一个模拟的激励视频广告\n（正式版本会播放真实广告）\n\n点击确定获得奖励',
      confirmText: '观看完成',
      cancelText: '跳过',
      success: (res) => {
        if (res.confirm) {
          console.log('[AdManager] 模拟广告完成');
          if (onReward) onReward();
        }
        if (onClose) onClose();
      }
    });

    return true;
  }

  /**
   * 检查广告是否可用
   */
  isAdReady() {
    return this.isAdLoaded || !this.rewardedVideoAd;  // 未初始化时也返回true（使用模拟）
  }
}

// 导出单例
module.exports = new AdManager();
