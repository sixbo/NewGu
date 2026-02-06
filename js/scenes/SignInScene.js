/**
 * SignInScene - 签到场景
 * 显示签到日历和领取奖励
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const uiManager = require('../managers/UIManager');
const signInManager = require('../managers/SignInManager');
const audioManager = require('../managers/AudioManager');

class SignInScene extends BaseScene {
  constructor() {
    super();
    this.weekStatus = [];
    this.todaySigned = false;
  }

  onEnter(params) {
    super.onEnter(params);
    this.refreshData();
    console.log('[SignInScene] 进入签到场景');
  }

  refreshData() {
    this.weekStatus = signInManager.getWeekSignInStatus();
    this.todaySigned = signInManager.hasSignedInToday();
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

    // 装饰背景图案
    this.renderBackgroundPattern(ctx);

    // 顶部资源栏
    this.renderResourceBar(ctx);

    // 标题区域
    this.renderTitle(ctx);

    // 签到日历
    this.renderCalendar(ctx);

    // 连续签到奖励
    this.renderStreakRewards(ctx);

    // 签到按钮
    this.renderSignInButton(ctx);

    // 底部导航
    this.renderNavBar(ctx);

    // 渲染弹窗
    uiManager.renderModal(ctx);
    uiManager.renderToast(ctx);
  }

  renderBackgroundPattern(ctx) {
    const { width, height } = this.canvas;
    ctx.globalAlpha = 0.05;
    ctx.font = '40px "Microsoft YaHei"';
    ctx.fillStyle = '#8B4513';
    for (let y = 100; y < height - 100; y += 120) {
      for (let x = 30; x < width; x += 100) {
        ctx.fillText('📅', x + (y % 240 === 100 ? 50 : 0), y);
      }
    }
    ctx.globalAlpha = 1;
  }

  renderTitle(ctx) {
    const { width } = this.canvas;
    const titleY = 100;

    // 标题背景
    ctx.fillStyle = 'rgba(139, 69, 19, 0.1)';
    this.roundRect(ctx, 20, titleY - 25, width - 40, 80, 15);
    ctx.fill();

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 26px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('📅 每日签到', width / 2, titleY + 5);

    // 签到统计
    const streak = signInManager.getSignInStreak();
    const total = signInManager.getTotalSignInDays();
    ctx.font = '15px "Microsoft YaHei"';
    ctx.fillStyle = '#A0522D';
    ctx.fillText(`已连续签到 ${streak} 天 | 累计签到 ${total} 天`, width / 2, titleY + 35);
  }

  renderCalendar(ctx) {
    const { width } = this.canvas;
    const calendarY = 200;
    const dayWidth = (width - 60) / 7;
    const dayHeight = 80;

    // 日历背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.roundRect(ctx, 20, calendarY - 10, width - 40, dayHeight + 50, 15);
    ctx.fill();

    // 边框
    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 20, calendarY - 10, width - 40, dayHeight + 50, 15);
    ctx.stroke();

    // 星期标题
    const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#8B4513';
    ctx.textAlign = 'center';
    weekDays.forEach((day, index) => {
      const x = 30 + index * dayWidth + dayWidth / 2;
      ctx.fillText(`周${day}`, x, calendarY + 10);
    });

    // 签到状态
    this.weekStatus.forEach((status, index) => {
      const x = 30 + index * dayWidth + dayWidth / 2;
      const y = calendarY + 55;

      // 日期圆圈背景
      if (status.isToday) {
        // 今天
        ctx.fillStyle = status.signed ? '#4CAF50' : '#FFB347';
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fill();
        // 边框
        ctx.strokeStyle = status.signed ? '#388E3C' : '#FF8C00';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.stroke();
      } else if (status.signed) {
        // 已签到
        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      } else if (status.isPast) {
        // 过去未签到
        ctx.fillStyle = '#E0E0E0';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // 未来
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.strokeStyle = '#D4A574';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // 图标或日期
      ctx.font = status.signed ? '20px "Microsoft YaHei"' : '16px "Microsoft YaHei"';
      ctx.fillStyle = status.signed ? '#FFF' : (status.isPast ? '#999' : '#8B4513');
      ctx.textAlign = 'center';
      if (status.signed) {
        ctx.fillText('✓', x, y + 7);
      } else {
        ctx.fillText(status.day, x, y + 6);
      }
    });
  }

  renderStreakRewards(ctx) {
    const { width } = this.canvas;
    const rewardY = 340;
    const streak = signInManager.getSignInStreak();

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText('🎁 连续签到奖励', 30, rewardY);

    // 奖励卡片
    const rewards = [
      { days: 3, emoji: '🪵', name: '木材x50', claimed: streak >= 3 },
      { days: 7, emoji: '📋', name: '诗笺x5', claimed: streak >= 7 },
      { days: 14, emoji: '📜', name: '诗意x500', claimed: streak >= 14 },
      { days: 30, emoji: '🎊', name: '大礼包', claimed: streak >= 30 }
    ];

    const cardWidth = (width - 60) / 4;
    const cardHeight = 90;

    rewards.forEach((reward, index) => {
      const x = 25 + index * (cardWidth + 5);
      const y = rewardY + 20;

      // 卡片背景
      if (reward.claimed) {
        ctx.fillStyle = 'rgba(76, 175, 80, 0.2)';
      } else if (streak >= reward.days - 2) {
        ctx.fillStyle = 'rgba(255, 179, 71, 0.3)';
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      }
      this.roundRect(ctx, x, y, cardWidth - 5, cardHeight, 10);
      ctx.fill();

      // 边框
      ctx.strokeStyle = reward.claimed ? '#4CAF50' : '#D4A574';
      ctx.lineWidth = reward.claimed ? 2 : 1;
      this.roundRect(ctx, x, y, cardWidth - 5, cardHeight, 10);
      ctx.stroke();

      // 天数
      ctx.fillStyle = reward.claimed ? '#4CAF50' : '#8B4513';
      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(`${reward.days}天`, x + (cardWidth - 5) / 2, y + 22);

      // 图标
      ctx.font = '24px "Microsoft YaHei"';
      ctx.fillText(reward.emoji, x + (cardWidth - 5) / 2, y + 52);

      // 奖励名称
      ctx.font = '11px "Microsoft YaHei"';
      ctx.fillStyle = '#666';
      ctx.fillText(reward.name, x + (cardWidth - 5) / 2, y + 75);

      // 已领取标记
      if (reward.claimed) {
        ctx.fillStyle = 'rgba(76, 175, 80, 0.9)';
        ctx.font = '12px "Microsoft YaHei"';
        ctx.fillText('✓已达成', x + (cardWidth - 5) / 2, y + cardHeight - 5);
      }
    });

    // 进度条
    const progressY = rewardY + cardHeight + 35;
    const progressWidth = width - 60;
    const progress = Math.min(streak / 30, 1);

    // 进度条背景
    ctx.fillStyle = '#E0E0E0';
    this.roundRect(ctx, 30, progressY, progressWidth, 8, 4);
    ctx.fill();

    // 进度条填充
    const progressGradient = ctx.createLinearGradient(30, progressY, 30 + progressWidth * progress, progressY);
    progressGradient.addColorStop(0, '#FFB347');
    progressGradient.addColorStop(1, '#FF8C00');
    ctx.fillStyle = progressGradient;
    this.roundRect(ctx, 30, progressY, progressWidth * progress, 8, 4);
    ctx.fill();
  }

  renderSignInButton(ctx) {
    const { width, height } = this.canvas;
    const btnWidth = 200;
    const btnHeight = 55;
    const btnX = (width - btnWidth) / 2;
    const btnY = height - 180;

    // 清空按钮数组
    this.buttons = [];

    if (this.todaySigned) {
      // 已签到状态
      ctx.fillStyle = '#A8A8A8';
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 28);
      ctx.fill();

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 20px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('✓ 今日已签到', width / 2, btnY + 35);
    } else {
      // 可签到状态
      // 按钮阴影
      ctx.shadowColor = 'rgba(255, 140, 0, 0.4)';
      ctx.shadowBlur = 15;
      ctx.shadowOffsetY = 5;

      // 按钮渐变
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnHeight);
      btnGradient.addColorStop(0, '#FFB347');
      btnGradient.addColorStop(1, '#FF8C00');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 28);
      ctx.fill();

      // 重置阴影
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // 边框
      ctx.strokeStyle = '#E67300';
      ctx.lineWidth = 2;
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 28);
      ctx.stroke();

      // 文字
      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 22px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('立即签到', width / 2, btnY + 36);

      // 添加按钮点击区域
      this.addButton({
        x: btnX,
        y: btnY,
        width: btnWidth,
        height: btnHeight,
        text: '',
        onClick: () => this.doSignIn()
      });
    }

    // 今日奖励预览
    const previewY = btnY + btnHeight + 15;
    const todayReward = signInManager.getTodayReward();
    if (todayReward && !this.todaySigned) {
      ctx.font = '14px "Microsoft YaHei"';
      ctx.fillStyle = '#8B4513';
      ctx.textAlign = 'center';
      let rewardText = '今日奖励：';
      if (todayReward.wood) rewardText += `🪵${todayReward.wood} `;
      if (todayReward.poetryPoint) rewardText += `📜${todayReward.poetryPoint} `;
      if (todayReward.poetryNote) rewardText += `📋${todayReward.poetryNote}`;
      ctx.fillText(rewardText, width / 2, previewY);
    }
  }

  doSignIn() {
    const result = signInManager.signIn();
    if (result.success) {
      // 播放奖励音效
      audioManager.playReward();

      this.refreshData();

      // 构建奖励文本
      let rewardText = '🎉 签到成功！\n\n获得奖励：\n';
      const reward = result.reward;
      if (reward.wood) rewardText += `🪵 木材 +${reward.wood}\n`;
      if (reward.poetryPoint) rewardText += `📜 诗意 +${reward.poetryPoint}\n`;
      if (reward.poetryNote) rewardText += `📋 诗笺 +${reward.poetryNote}\n`;

      if (result.streakBonus) {
        rewardText += `\n🔥 连续签到${result.streak}天额外奖励！`;
      }
      if (result.milestoneBonus) {
        rewardText += `\n🏆 累计签到${result.totalDays}天里程碑奖励！`;
      }

      rewardText += `\n\n当前连续签到：${result.streak}天`;

      uiManager.showSuccess('签到成功', rewardText);
      this.manager.render();
    } else {
      uiManager.showToast(result.message);
    }
  }

  onTouchEnd(touch) {
    // 优先处理弹窗
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(touch.x, touch.y);
      this.manager.render();
      return;
    }

    // 检查签到按钮
    if (!this.todaySigned) {
      for (const btn of this.buttons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          if (btn.onClick) btn.onClick();
          return;
        }
      }
    }

    // 检查导航栏
    super.onTouchEnd(touch);
  }
}

module.exports = SignInScene;
