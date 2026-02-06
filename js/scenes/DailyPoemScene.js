/**
 * DailyPoemScene - 每日诗词场景
 * 展示每日推荐诗词、诗词赏析、主题挑战入口
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const dailyPoemManager = require('../managers/DailyPoemManager');
const audioManager = require('../managers/AudioManager');

class DailyPoemScene extends BaseScene {
  constructor() {
    super('dailyPoem');
    this.todayPoem = null;
    this.todayTheme = null;
    this.hasRead = false;
    this.animationProgress = 0;
    this.showReward = false;
    this.rewardAmount = 0;
  }

  /**
   * 场景进入
   */
  onEnter() {
    super.onEnter();
    this.loadDailyContent();
    this.animationProgress = 0;
  }

  /**
   * 加载每日内容
   */
  loadDailyContent() {
    this.todayPoem = dailyPoemManager.getTodayPoem();
    this.todayTheme = dailyPoemManager.getTodayTheme();
    this.hasRead = dailyPoemManager.hasReadTodayPoem();
  }

  /**
   * 更新
   */
  update(dt) {
    // 入场动画
    if (this.animationProgress < 1) {
      this.animationProgress = Math.min(1, this.animationProgress + dt * 2);
    }
  }

  /**
   * 渲染场景
   */
  render(ctx) {
    const canvas = this.canvas;
    const { width, height } = canvas;

    // 背景
    this.renderBackground(ctx, canvas);

    // 今日主题卡片
    this.renderThemeCard(ctx, canvas);

    // 今日诗词卡片
    this.renderPoemCard(ctx, canvas);

    // 赏析区域
    this.renderAppreciation(ctx, canvas);

    // 底部按钮
    this.renderButtons(ctx, canvas);

    // 返回按钮
    this.renderBackButton(ctx);

    // 奖励弹窗
    if (this.showReward) {
      this.renderRewardPopup(ctx, canvas);
    }
  }

  /**
   * 渲染背景
   */
  renderBackground(ctx, canvas) {
    const { width, height } = canvas;

    // 渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(0.3, '#16213e');
    gradient.addColorStop(0.7, '#0f3460');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 装饰性星星
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    for (let i = 0; i < 50; i++) {
      const x = (i * 73 + 17) % width;
      const y = (i * 47 + 23) % (height * 0.4);
      const size = 1 + (i % 3);
      const alpha = 0.3 + Math.sin(Date.now() / 1000 + i) * 0.2;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 标题
    const titleY = 50 * this.animationProgress;
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.fillStyle = '#FFD700';
    ctx.textAlign = 'center';
    ctx.fillText('📖 每日诗词', width / 2, titleY);

    // 日期
    const today = new Date();
    const dateStr = `${today.getMonth() + 1}月${today.getDate()}日`;
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#AAA';
    ctx.fillText(dateStr, width / 2, titleY + 25);
  }

  /**
   * 渲染主题卡片
   */
  renderThemeCard(ctx, canvas) {
    const { width } = canvas;
    const theme = this.todayTheme;
    if (!theme) return;

    const cardY = 90;
    const cardHeight = 60;
    const offsetX = (1 - this.animationProgress) * -100;

    // 卡片背景
    ctx.fillStyle = 'rgba(255, 215, 0, 0.1)';
    this.roundRect(ctx, 20 + offsetX, cardY, width - 40, cardHeight, 12);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, 20 + offsetX, cardY, width - 40, cardHeight, 12);
    ctx.stroke();

    // 主题图标
    ctx.font = '28px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText(theme.icon, 35 + offsetX, cardY + 40);

    // 主题名称
    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.fillStyle = '#FFD700';
    ctx.fillText(`今日主题：${theme.name}`, 75 + offsetX, cardY + 28);

    // 主题描述
    ctx.font = '12px "Microsoft YaHei"';
    ctx.fillStyle = '#AAA';
    ctx.fillText(theme.description, 75 + offsetX, cardY + 48);
  }

  /**
   * 渲染诗词卡片
   */
  renderPoemCard(ctx, canvas) {
    const { width } = canvas;
    const poem = this.todayPoem;
    if (!poem) return;

    const cardY = 165;
    const cardHeight = 220;
    const offsetX = (1 - this.animationProgress) * 100;

    // 卡片背景 - 古风纸张效果
    const gradient = ctx.createLinearGradient(20, cardY, 20, cardY + cardHeight);
    gradient.addColorStop(0, 'rgba(255, 248, 220, 0.95)');
    gradient.addColorStop(0.5, 'rgba(255, 245, 200, 0.9)');
    gradient.addColorStop(1, 'rgba(255, 240, 180, 0.95)');
    ctx.fillStyle = gradient;
    this.roundRect(ctx, 20 + offsetX, cardY, width - 40, cardHeight, 12);
    ctx.fill();

    // 边框装饰
    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 20 + offsetX, cardY, width - 40, cardHeight, 12);
    ctx.stroke();

    // 内边框
    ctx.strokeStyle = 'rgba(139, 90, 43, 0.3)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, 28 + offsetX, cardY + 8, width - 56, cardHeight - 16, 8);
    ctx.stroke();

    // 诗词标题
    ctx.font = 'bold 20px "KaiTi", "楷体", serif';
    ctx.fillStyle = '#5D4037';
    ctx.textAlign = 'center';
    ctx.fillText(`《${poem.title}》`, width / 2 + offsetX, cardY + 40);

    // 作者
    ctx.font = '14px "KaiTi", "楷体", serif';
    ctx.fillStyle = '#8D6E63';
    ctx.fillText(`【${poem.dynasty}】${poem.author}`, width / 2 + offsetX, cardY + 65);

    // 诗词内容
    const fullText = poem.fullText || '';
    const lines = this.splitPoemLines(fullText);
    ctx.font = '16px "KaiTi", "楷体", serif';
    ctx.fillStyle = '#4E342E';

    lines.forEach((line, index) => {
      if (index < 6) { // 最多显示6行
        ctx.fillText(line, width / 2 + offsetX, cardY + 95 + index * 22);
      }
    });

    // 已读标记
    if (this.hasRead) {
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillStyle = '#4CAF50';
      ctx.textAlign = 'right';
      ctx.fillText('✓ 已阅读', width - 35 + offsetX, cardY + 25);
    }
  }

  /**
   * 分割诗词行
   */
  splitPoemLines(text) {
    // 按标点分割
    const lines = text.split(/[，。！？；、\n]/g).filter(l => l.trim());
    return lines;
  }

  /**
   * 渲染赏析区域
   */
  renderAppreciation(ctx, canvas) {
    const { width } = canvas;
    const poem = this.todayPoem;
    if (!poem || !poem.appreciation) return;

    const cardY = 400;
    const cardHeight = 120;
    const alpha = this.animationProgress;

    ctx.globalAlpha = alpha;

    // 背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    this.roundRect(ctx, 20, cardY, width - 40, cardHeight, 12);
    ctx.fill();

    // 标题
    ctx.font = 'bold 14px "Microsoft YaHei"';
    ctx.fillStyle = '#FFD700';
    ctx.textAlign = 'left';
    ctx.fillText('📝 诗词赏析', 35, cardY + 25);

    // 赏析内容
    ctx.font = '13px "Microsoft YaHei"';
    ctx.fillStyle = '#CCC';
    const appreciation = poem.appreciation;
    const maxWidth = width - 70;
    const lines = this.wrapText(ctx, appreciation, maxWidth);

    lines.forEach((line, index) => {
      if (index < 4) {
        ctx.fillText(line, 35, cardY + 50 + index * 20);
      }
    });

    ctx.globalAlpha = 1;
  }

  /**
   * 文字换行
   */
  wrapText(ctx, text, maxWidth) {
    const lines = [];
    let currentLine = '';

    for (const char of text) {
      const testLine = currentLine + char;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = char;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }

    return lines;
  }

  /**
   * 渲染底部按钮
   */
  renderButtons(ctx, canvas) {
    const { width, height } = canvas;
    const btnY = height - 130;
    const btnWidth = (width - 60) / 2;
    const btnHeight = 50;

    // 阅读奖励按钮
    const readBtnX = 20;
    if (!this.hasRead) {
      // 可领取状态
      const gradient = ctx.createLinearGradient(readBtnX, btnY, readBtnX, btnY + btnHeight);
      gradient.addColorStop(0, '#4CAF50');
      gradient.addColorStop(1, '#388E3C');
      ctx.fillStyle = gradient;
    } else {
      ctx.fillStyle = 'rgba(100, 100, 100, 0.5)';
    }
    this.roundRect(ctx, readBtnX, btnY, btnWidth, btnHeight, 12);
    ctx.fill();

    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.textAlign = 'center';
    ctx.fillText(this.hasRead ? '已领取' : '📜 领取奖励', readBtnX + btnWidth / 2, btnY + 32);

    if (!this.hasRead) {
      ctx.font = '11px "Microsoft YaHei"';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.fillText('+20诗笺', readBtnX + btnWidth / 2, btnY + 48);
    }

    this.readButton = { x: readBtnX, y: btnY, width: btnWidth, height: btnHeight };

    // 主题挑战按钮
    const challengeBtnX = 40 + btnWidth;
    const challengeGradient = ctx.createLinearGradient(challengeBtnX, btnY, challengeBtnX, btnY + btnHeight);
    challengeGradient.addColorStop(0, '#FF9800');
    challengeGradient.addColorStop(1, '#F57C00');
    ctx.fillStyle = challengeGradient;
    this.roundRect(ctx, challengeBtnX, btnY, btnWidth, btnHeight, 12);
    ctx.fill();

    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.fillText('🎯 主题挑战', challengeBtnX + btnWidth / 2, btnY + 32);

    this.challengeButton = { x: challengeBtnX, y: btnY, width: btnWidth, height: btnHeight };

    // 查看更多按钮
    const moreBtnY = btnY + 65;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    this.roundRect(ctx, 20, moreBtnY, width - 40, 45, 10);
    ctx.fill();

    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#AAA';
    ctx.fillText('📚 查看诗词分类统计', width / 2, moreBtnY + 28);

    this.moreButton = { x: 20, y: moreBtnY, width: width - 40, height: 45 };
  }

  /**
   * 渲染返回按钮
   */
  renderBackButton(ctx) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    this.roundRect(ctx, 15, 30, 35, 35, 8);
    ctx.fill();

    ctx.font = '20px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.textAlign = 'center';
    ctx.fillText('←', 32, 53);

    this.backButton = { x: 15, y: 30, width: 35, height: 35 };
  }

  /**
   * 渲染奖励弹窗
   */
  renderRewardPopup(ctx, canvas) {
    const { width, height } = canvas;

    // 遮罩
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, width, height);

    // 弹窗
    const popupWidth = 250;
    const popupHeight = 180;
    const popupX = (width - popupWidth) / 2;
    const popupY = (height - popupHeight) / 2;

    ctx.fillStyle = 'rgba(30, 30, 50, 0.95)';
    this.roundRect(ctx, popupX, popupY, popupWidth, popupHeight, 16);
    ctx.fill();

    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    this.roundRect(ctx, popupX, popupY, popupWidth, popupHeight, 16);
    ctx.stroke();

    // 标题
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.fillStyle = '#FFD700';
    ctx.textAlign = 'center';
    ctx.fillText('🎉 阅读奖励', width / 2, popupY + 40);

    // 奖励内容
    ctx.font = '36px "Microsoft YaHei"';
    ctx.fillText('📜', width / 2, popupY + 85);

    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.fillStyle = '#4CAF50';
    ctx.fillText(`+${this.rewardAmount} 诗笺`, width / 2, popupY + 115);

    // 确认按钮
    const btnY = popupY + 135;
    ctx.fillStyle = '#4CAF50';
    this.roundRect(ctx, popupX + 50, btnY, popupWidth - 100, 35, 8);
    ctx.fill();

    ctx.font = 'bold 14px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.fillText('确定', width / 2, btnY + 23);

    this.rewardConfirmButton = {
      x: popupX + 50,
      y: btnY,
      width: popupWidth - 100,
      height: 35
    };
  }

  /**
   * 绘制圆角矩形
   */
  roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  /**
   * 触摸结束
   */
  onTouchEnd(touch) {
    // 奖励弹窗确认
    if (this.showReward && this.rewardConfirmButton) {
      if (this.isInRect(touch, this.rewardConfirmButton)) {
        audioManager.playClick();
        this.showReward = false;
        return;
      }
      return; // 弹窗显示时不响应其他点击
    }

    // 返回按钮
    if (this.isInRect(touch, this.backButton)) {
      audioManager.playClick();
      this.manager.switchTo('home');
      return;
    }

    // 领取奖励按钮
    if (!this.hasRead && this.isInRect(touch, this.readButton)) {
      audioManager.playClick();
      this.claimReadReward();
      return;
    }

    // 主题挑战按钮
    if (this.isInRect(touch, this.challengeButton)) {
      audioManager.playClick();
      // 跳转到挑战场景，传入主题参数
      this.manager.switchTo('challenge', {
        theme: this.todayTheme
      });
      return;
    }

    // 查看更多按钮
    if (this.isInRect(touch, this.moreButton)) {
      audioManager.playClick();
      this.showCategoryStats();
      return;
    }
  }

  /**
   * 检查点击是否在矩形内
   */
  isInRect(touch, rect) {
    if (!rect) return false;
    return touch.x >= rect.x && touch.x <= rect.x + rect.width &&
           touch.y >= rect.y && touch.y <= rect.y + rect.height;
  }

  /**
   * 领取阅读奖励
   */
  claimReadReward() {
    const reward = dailyPoemManager.markTodayPoemRead();
    this.hasRead = true;
    this.rewardAmount = reward.poetryPoint || 20;
    this.showReward = true;
    audioManager.playSuccess();
  }

  /**
   * 显示分类统计
   */
  showCategoryStats() {
    const stats = dailyPoemManager.getPoemCategoryStats();
    let message = '诗词分类统计：\n\n';

    Object.keys(stats).forEach(key => {
      const cat = stats[key];
      message += `${cat.icon} ${cat.name}: ${cat.unlocked}/${cat.total}\n`;
    });

    if (typeof wx !== 'undefined' && wx.showModal) {
      wx.showModal({
        title: '📚 诗词分类',
        content: message,
        showCancel: false,
        confirmText: '知道了'
      });
    }
  }
}

module.exports = DailyPoemScene;
