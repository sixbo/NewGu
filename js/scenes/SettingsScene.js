/**
 * SettingsScene - 设置场景
 * 游戏设置和个人信息
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const uiManager = require('../managers/UIManager');

// 安全加载用户管理器
let userManager = null;
try {
  userManager = require('../managers/UserManager');
} catch (e) {
  console.log('[SettingsScene] UserManager加载失败');
}

class SettingsScene extends BaseScene {
  constructor() {
    super();
    this.settings = {};
    this.userProfileBtn = null;
    this.avatarImage = null;      // 头像图片对象
    this.avatarLoaded = false;    // 头像是否加载完成
    this.lastAvatarUrl = '';      // 上次加载的头像URL
  }

  onEnter(params) {
    super.onEnter(params);
    this.loadSettings();
    this.loadAvatarImage();  // 加载头像图片
    console.log('[SettingsScene] 进入设置场景');
  }

  /**
   * 加载头像图片
   */
  loadAvatarImage() {
    if (!userManager || !userManager.hasUserInfo()) {
      this.avatarLoaded = false;
      this.avatarImage = null;
      return;
    }

    const avatarUrl = userManager.getAvatarUrl();
    if (!avatarUrl || avatarUrl === this.lastAvatarUrl) {
      return;  // URL为空或未变化，不重复加载
    }

    this.lastAvatarUrl = avatarUrl;
    this.avatarLoaded = false;

    if (typeof wx !== 'undefined') {
      try {
        const img = wx.createImage();
        img.onload = () => {
          this.avatarImage = img;
          this.avatarLoaded = true;
          console.log('[SettingsScene] 头像加载成功');
          if (this.manager) {
            this.manager.render();
          }
        };
        img.onerror = (e) => {
          console.log('[SettingsScene] 头像加载失败:', e);
          this.avatarLoaded = false;
          this.avatarImage = null;
        };
        img.src = avatarUrl;
      } catch (e) {
        console.log('[SettingsScene] 创建图片失败:', e);
      }
    }
  }

  loadSettings() {
    this.settings = dataManager.playerData.settings || {
      bgmEnabled: true,
      sfxEnabled: true,
      vibrationEnabled: true,
      notificationEnabled: true
    };
  }

  saveSettings() {
    dataManager.playerData.settings = this.settings;
    dataManager.savePlayerData();
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 背景渐变
    const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
    bgGradient.addColorStop(0, '#FFF8E7');
    bgGradient.addColorStop(0.5, '#FFE4C4');
    bgGradient.addColorStop(1, '#F5DEB3');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // 顶部资源栏
    this.renderResourceBar(ctx);

    // 标题
    this.renderHeader(ctx);

    // 用户信息卡片
    this.renderUserProfile(ctx);

    // 设置选项
    this.renderSettingsList(ctx);

    // 游戏信息
    this.renderGameInfo(ctx);

    // 底部导航
    this.renderNavBar(ctx);

    // 渲染弹窗
    uiManager.renderModal(ctx);
    uiManager.renderToast(ctx);
  }

  renderUserProfile(ctx) {
    const { width } = this.canvas;
    const padding = 20;
    const cardY = 110;
    const cardHeight = 80;

    // 用户卡片背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    this.roundRect(ctx, padding, cardY, width - padding * 2, cardHeight, 15);
    ctx.fill();

    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    this.roundRect(ctx, padding, cardY, width - padding * 2, cardHeight, 15);
    ctx.stroke();

    const hasUserInfo = userManager && userManager.hasUserInfo();
    const nickName = userManager ? userManager.getNickName() : '诗词爱好者';

    // 头像区域
    const avatarX = padding + 20;
    const avatarY = cardY + 15;
    const avatarSize = 50;

    // 头像背景圆
    ctx.fillStyle = '#FFE4B5';
    ctx.beginPath();
    ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2 + 3, 0, Math.PI * 2);
    ctx.fill();

    // 绘制头像（如果已加载）或默认emoji
    if (this.avatarLoaded && this.avatarImage) {
      // 裁剪为圆形头像
      ctx.save();
      ctx.beginPath();
      ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(this.avatarImage, avatarX, avatarY, avatarSize, avatarSize);
      ctx.restore();

      // 头像边框
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // 默认头像（emoji）
      ctx.font = '32px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('👤', avatarX + avatarSize / 2, avatarY + avatarSize / 2 + 12);
    }

    // 用户名
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText(nickName, avatarX + avatarSize + 15, cardY + 35);

    // 用户状态
    ctx.fillStyle = '#999';
    ctx.font = '12px "Microsoft YaHei"';
    if (hasUserInfo) {
      ctx.fillText('✅ 已授权登录', avatarX + avatarSize + 15, cardY + 58);
    } else {
      ctx.fillText('点击右侧按钮授权登录', avatarX + avatarSize + 15, cardY + 58);
    }

    // 登录/已登录按钮
    const btnWidth = 70;
    const btnHeight = 32;
    const btnX = width - padding - btnWidth - 15;
    const btnY = cardY + (cardHeight - btnHeight) / 2;

    if (hasUserInfo) {
      // 已登录状态
      ctx.fillStyle = '#E8E8E8';
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 16);
      ctx.fill();
      ctx.fillStyle = '#999';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('已登录', btnX + btnWidth / 2, btnY + 22);
    } else {
      // 未登录，显示登录按钮
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnHeight);
      btnGradient.addColorStop(0, '#FFD700');
      btnGradient.addColorStop(1, '#FFA500');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 16);
      ctx.fill();

      ctx.fillStyle = '#8B4513';
      ctx.font = 'bold 13px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('授权登录', btnX + btnWidth / 2, btnY + 22);
    }

    // 记录登录按钮区域
    this.userProfileBtn = {
      x: btnX,
      y: btnY,
      width: btnWidth,
      height: btnHeight,
      hasUserInfo: hasUserInfo
    };
  }

  renderHeader(ctx) {
    const { width } = this.canvas;
    const headerY = 85;

    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('⚙️ 设置', width / 2, headerY);
  }

  renderSettingsList(ctx) {
    const { width } = this.canvas;
    const startY = 200; // 调整位置，为用户卡片留出空间
    const itemHeight = 55;
    const padding = 20;

    this.settingButtons = [];

    const settingsItems = [
      { key: 'bgmEnabled', icon: '🎵', name: '背景音乐', desc: '开启/关闭背景音乐' },
      { key: 'sfxEnabled', icon: '🔊', name: '音效', desc: '开启/关闭游戏音效' },
      { key: 'vibrationEnabled', icon: '📳', name: '震动', desc: '开启/关闭震动反馈' },
      { key: 'notificationEnabled', icon: '🔔', name: '消息通知', desc: '开启/关闭推送通知' }
    ];

    // 设置卡片背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.roundRect(ctx, padding, startY, width - padding * 2, settingsItems.length * itemHeight + 15, 15);
    ctx.fill();

    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 1;
    this.roundRect(ctx, padding, startY, width - padding * 2, settingsItems.length * itemHeight + 15, 15);
    ctx.stroke();

    settingsItems.forEach((item, index) => {
      const y = startY + 8 + index * itemHeight;
      const isEnabled = this.settings[item.key];

      // 分隔线
      if (index > 0) {
        ctx.strokeStyle = '#E8D5B7';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding + 15, y);
        ctx.lineTo(width - padding - 15, y);
        ctx.stroke();
      }

      // 图标
      ctx.font = '22px "Microsoft YaHei"';
      ctx.textAlign = 'left';
      ctx.fillText(item.icon, padding + 18, y + 32);

      // 名称
      ctx.fillStyle = '#8B4513';
      ctx.font = 'bold 15px "Microsoft YaHei"';
      ctx.fillText(item.name, padding + 55, y + 26);

      // 描述
      ctx.fillStyle = '#999';
      ctx.font = '11px "Microsoft YaHei"';
      ctx.fillText(item.desc, padding + 55, y + 44);

      // 开关按钮
      const switchX = width - padding - 65;
      const switchY = y + 16;
      const switchWidth = 46;
      const switchHeight = 26;

      // 开关背景
      if (isEnabled) {
        ctx.fillStyle = '#4CAF50';
      } else {
        ctx.fillStyle = '#CCC';
      }
      this.roundRect(ctx, switchX, switchY, switchWidth, switchHeight, 13);
      ctx.fill();

      // 开关圆点
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      const circleX = isEnabled ? switchX + switchWidth - 14 : switchX + 14;
      ctx.arc(circleX, switchY + 13, 9, 0, Math.PI * 2);
      ctx.fill();

      // 记录按钮区域
      this.settingButtons.push({
        x: switchX - 10,
        y: y,
        width: switchWidth + 20,
        height: itemHeight,
        key: item.key
      });
    });
  }

  renderGameInfo(ctx) {
    const { width, height } = this.canvas;
    const infoY = 435; // 调整位置
    const padding = 20;

    // 信息卡片背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.roundRect(ctx, padding, infoY, width - padding * 2, 140, 15);
    ctx.fill();

    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 1;
    this.roundRect(ctx, padding, infoY, width - padding * 2, 140, 15);
    ctx.stroke();

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 15px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText('📋 游戏信息', padding + 20, infoY + 28);

    // 信息项
    const infoItems = [
      { label: '游戏版本', value: 'v1.0.0' },
      { label: '繁荣度', value: dataManager.calculateProsperity().toString() },
      { label: '累计答题', value: `${dataManager.playerData.totalPuzzleCount || 0} 次` },
      { label: '收集诗词', value: `${(dataManager.playerData.completedPoems || []).length} 首` }
    ];

    infoItems.forEach((item, index) => {
      const y = infoY + 52 + index * 24;
      ctx.fillStyle = '#666';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.textAlign = 'left';
      ctx.fillText(item.label, padding + 30, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#8B4513';
      ctx.fillText(item.value, width - padding - 30, y);
    });

    // 功能按钮
    this.actionButtons = [];
    const btnY = infoY + 145 + 15;
    const btnWidth = (width - padding * 2 - 20) / 2;
    const btnHeight = 42;

    // 清除缓存按钮
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.roundRect(ctx, padding, btnY, btnWidth, btnHeight, 10);
    ctx.fill();
    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 1;
    this.roundRect(ctx, padding, btnY, btnWidth, btnHeight, 10);
    ctx.stroke();
    ctx.fillStyle = '#8B4513';
    ctx.font = '14px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🗑️ 清除缓存', padding + btnWidth / 2, btnY + 28);
    this.actionButtons.push({
      x: padding,
      y: btnY,
      width: btnWidth,
      height: btnHeight,
      action: 'clearCache'
    });

    // 关于游戏按钮
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.roundRect(ctx, padding + btnWidth + 20, btnY, btnWidth, btnHeight, 10);
    ctx.fill();
    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 1;
    this.roundRect(ctx, padding + btnWidth + 20, btnY, btnWidth, btnHeight, 10);
    ctx.stroke();
    ctx.fillStyle = '#8B4513';
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillText('ℹ️ 关于游戏', padding + btnWidth + 20 + btnWidth / 2, btnY + 28);
    this.actionButtons.push({
      x: padding + btnWidth + 20,
      y: btnY,
      width: btnWidth,
      height: btnHeight,
      action: 'about'
    });
  }

  toggleSetting(key) {
    this.settings[key] = !this.settings[key];
    this.saveSettings();

    // 如果是音乐设置，同步到AudioManager
    if (key === 'bgmEnabled' || key === 'sfxEnabled') {
      try {
        const audioManager = require('../managers/AudioManager');
        if (key === 'bgmEnabled') {
          audioManager.setBgmEnabled(this.settings[key]);
        } else {
          audioManager.setSfxEnabled(this.settings[key]);
        }
      } catch (e) {}
    }

    uiManager.showToast(this.settings[key] ? '已开启' : '已关闭');
    this.manager.render();
  }

  /**
   * 处理微信授权登录
   */
  handleLogin() {
    if (!userManager) {
      uiManager.showToast('登录功能暂不可用');
      return;
    }

    if (userManager.hasUserInfo()) {
      // 已登录，显示用户信息
      const userInfo = userManager.userInfo;
      uiManager.showModal({
        title: '用户信息',
        content: `昵称：${userInfo.nickName}\n\n您已成功授权登录！`,
        buttons: [{ text: '确定', type: 'primary' }],
        onButtonClick: () => uiManager.hideModal()
      });
      this.manager.render();
      return;
    }

    // 未登录，请求授权
    userManager.getUserProfile().then((userInfo) => {
      // 登录成功后加载头像
      this.loadAvatarImage();

      uiManager.showSuccess(
        '登录成功',
        `欢迎您，${userInfo.nickName}！\n\n您的游戏数据将与账号关联。`,
        () => {
          this.manager.render();
        }
      );
      this.manager.render();
    }).catch((err) => {
      console.log('[SettingsScene] 授权失败:', err);
      uiManager.showAlert('您取消了授权，可以稍后再试。');
      this.manager.render();
    });
  }

  clearCache() {
    uiManager.showConfirm(
      '清除缓存',
      '确定要清除游戏缓存吗？\n这不会影响您的游戏进度。',
      () => {
        uiManager.showToast('缓存已清除');
        this.manager.render();
      }
    );
    this.manager.render();
  }

  showAbout() {
    const content = `🏠 诗境家园 v1.0.0\n\n` +
      `一款融合诗词文化与家园建设的休闲游戏。\n\n` +
      `🎮 游戏特色：\n` +
      `• 诗词答题，传承经典\n` +
      `• 成语接龙，妙趣横生\n` +
      `• 建造家园，诗意栖居\n` +
      `• 收集图鉴，博古通今\n\n` +
      `📧 联系我们：\n` +
      `如有问题或建议，欢迎反馈！\n\n` +
      `© 2024 诗境家园`;

    uiManager.showModal({
      title: '关于游戏',
      content: content,
      buttons: [{ text: '知道了', type: 'primary' }],
      onButtonClick: () => uiManager.hideModal()
    });
    this.manager.render();
  }

  onTouchEnd(touch) {
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(touch.x, touch.y);
      this.manager.render();
      return;
    }

    // 检查用户登录按钮点击
    if (this.userProfileBtn && !this.userProfileBtn.hasUserInfo) {
      const btn = this.userProfileBtn;
      if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
          touch.y >= btn.y && touch.y <= btn.y + btn.height) {
        this.handleLogin();
        return;
      }
    }

    // 检查设置开关点击
    if (this.settingButtons) {
      for (const btn of this.settingButtons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          this.toggleSetting(btn.key);
          return;
        }
      }
    }

    // 检查功能按钮点击
    if (this.actionButtons) {
      for (const btn of this.actionButtons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          if (btn.action === 'clearCache') {
            this.clearCache();
          } else if (btn.action === 'about') {
            this.showAbout();
          }
          return;
        }
      }
    }

    super.onTouchEnd(touch);
  }
}

module.exports = SettingsScene;
