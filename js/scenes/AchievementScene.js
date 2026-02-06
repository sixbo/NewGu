/**
 * AchievementScene - 成就场景
 * 显示成就列表和领取奖励
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const uiManager = require('../managers/UIManager');
const achievementManager = require('../managers/AchievementManager');
const audioManager = require('../managers/AudioManager');

class AchievementScene extends BaseScene {
  constructor() {
    super();
    this.currentCategory = 'all';
    this.achievements = [];
    this.categories = [];
    this.scrollY = 0;
    this.maxScrollY = 0;
    this.touchStartY = 0;
    this.touchStartScrollY = 0;
    this.isDragging = false;
  }

  onEnter(params) {
    super.onEnter(params);
    this.categories = [
      { id: 'all', name: '全部', icon: '📋' },
      ...achievementManager.getCategories()
    ];
    this.refreshData();
    this.scrollY = 0;
    console.log('[AchievementScene] 进入成就场景');
  }

  refreshData() {
    if (this.currentCategory === 'all') {
      this.achievements = achievementManager.getAllAchievements();
    } else {
      this.achievements = achievementManager.getAchievementsByCategory(this.currentCategory);
    }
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

    // 标题和统计
    this.renderHeader(ctx);

    // 分类标签
    this.renderCategoryTabs(ctx);

    // 成就列表
    this.renderAchievementList(ctx);

    // 底部导航
    this.renderNavBar(ctx);

    // 渲染弹窗
    uiManager.renderModal(ctx);
    uiManager.renderToast(ctx);
  }

  renderHeader(ctx) {
    const { width } = this.canvas;
    const headerY = 75;

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🏆 成就殿堂', width / 2, headerY);

    // 统计信息
    const stats = achievementManager.getStats();
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#A0522D';
    ctx.fillText(`已完成 ${stats.completed}/${stats.total} | 可领取 ${stats.canClaim}`, width / 2, headerY + 25);
  }

  renderCategoryTabs(ctx) {
    const { width } = this.canvas;
    const tabY = 115;
    const tabHeight = 36;
    const padding = 10;

    // 计算标签宽度
    ctx.font = '13px "Microsoft YaHei"';
    let totalWidth = padding;
    const tabWidths = this.categories.map(cat => {
      const textWidth = ctx.measureText(cat.icon + cat.name).width + 20;
      return Math.max(textWidth, 55);
    });

    // 如果总宽度超过屏幕，需要滚动（简化处理：只显示前几个）
    let startX = padding;
    this.categoryButtons = [];

    this.categories.forEach((cat, index) => {
      if (startX + tabWidths[index] > width - padding) return;

      const isActive = this.currentCategory === cat.id;
      const tabWidth = tabWidths[index];

      // 标签背景
      if (isActive) {
        ctx.fillStyle = '#8B4513';
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      }
      this.roundRect(ctx, startX, tabY, tabWidth, tabHeight, 18);
      ctx.fill();

      // 边框
      ctx.strokeStyle = isActive ? '#6B3A1A' : '#D4A574';
      ctx.lineWidth = 1;
      this.roundRect(ctx, startX, tabY, tabWidth, tabHeight, 18);
      ctx.stroke();

      // 文字
      ctx.fillStyle = isActive ? '#FFF' : '#8B4513';
      ctx.font = isActive ? 'bold 13px "Microsoft YaHei"' : '13px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(cat.icon + cat.name, startX + tabWidth / 2, tabY + 24);

      // 记录按钮区域
      this.categoryButtons.push({
        x: startX,
        y: tabY,
        width: tabWidth,
        height: tabHeight,
        categoryId: cat.id
      });

      startX += tabWidth + 8;
    });
  }

  renderAchievementList(ctx) {
    const { width, height } = this.canvas;
    const listY = 165;
    const listHeight = height - listY - 90;
    const itemHeight = 90;
    const itemMargin = 10;

    // 计算最大滚动距离
    const totalHeight = this.achievements.length * (itemHeight + itemMargin);
    this.maxScrollY = Math.max(0, totalHeight - listHeight + 20);

    // 保存列表区域信息
    this.listArea = {
      x: 15,
      y: listY,
      width: width - 30,
      height: listHeight
    };

    // 裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, listY, width, listHeight);
    ctx.clip();

    // 清空成就按钮
    this.achievementButtons = [];

    this.achievements.forEach((achievement, index) => {
      const itemY = listY + index * (itemHeight + itemMargin) - this.scrollY;

      // 跳过不可见的项
      if (itemY + itemHeight < listY || itemY > listY + listHeight) return;

      this.renderAchievementItem(ctx, achievement, 15, itemY, width - 30, itemHeight);
    });

    ctx.restore();

    // 滚动条
    if (this.maxScrollY > 0) {
      const scrollBarHeight = Math.max(30, listHeight * (listHeight / totalHeight));
      const scrollBarY = listY + (this.scrollY / this.maxScrollY) * (listHeight - scrollBarHeight);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      this.roundRect(ctx, width - 8, listY, 4, listHeight, 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(139, 69, 19, 0.5)';
      this.roundRect(ctx, width - 8, scrollBarY, 4, scrollBarHeight, 2);
      ctx.fill();
    }
  }

  renderAchievementItem(ctx, achievement, x, y, width, height) {
    const { canvas } = this;

    // 背景
    if (achievement.isClaimed) {
      ctx.fillStyle = 'rgba(200, 200, 200, 0.5)';
    } else if (achievement.canClaim) {
      ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    }
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.fill();

    // 边框
    if (achievement.canClaim) {
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 2;
    } else {
      ctx.strokeStyle = '#D4A574';
      ctx.lineWidth = 1;
    }
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.stroke();

    // 图标
    ctx.font = '32px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(achievement.icon, x + 35, y + 50);

    // 名称
    ctx.fillStyle = achievement.isClaimed ? '#999' : '#8B4513';
    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText(achievement.name, x + 70, y + 28);

    // 描述
    ctx.fillStyle = '#666';
    ctx.font = '12px "Microsoft YaHei"';
    const desc = achievement.description.length > 18
      ? achievement.description.substring(0, 18) + '...'
      : achievement.description;
    ctx.fillText(desc, x + 70, y + 48);

    // 进度条
    const progressWidth = width - 180;
    const progressHeight = 12;
    const progressX = x + 70;
    const progressY = y + 60;
    const progress = Math.min(achievement.progress / achievement.target.count, 1);

    // 进度条背景
    ctx.fillStyle = '#E0E0E0';
    this.roundRect(ctx, progressX, progressY, progressWidth, progressHeight, 6);
    ctx.fill();

    // 进度条填充
    if (progress > 0) {
      const progressGradient = ctx.createLinearGradient(progressX, progressY, progressX + progressWidth * progress, progressY);
      if (achievement.isCompleted) {
        progressGradient.addColorStop(0, '#4CAF50');
        progressGradient.addColorStop(1, '#388E3C');
      } else {
        progressGradient.addColorStop(0, '#FFB347');
        progressGradient.addColorStop(1, '#FF8C00');
      }
      ctx.fillStyle = progressGradient;
      this.roundRect(ctx, progressX, progressY, progressWidth * progress, progressHeight, 6);
      ctx.fill();
    }

    // 进度文字
    ctx.fillStyle = '#666';
    ctx.font = '11px "Microsoft YaHei"';
    ctx.textAlign = 'right';
    ctx.fillText(`${achievement.progress}/${achievement.target.count}`, progressX + progressWidth, progressY - 3);

    // 领取按钮或状态
    const btnX = x + width - 70;
    const btnY = y + 25;
    const btnWidth = 55;
    const btnHeight = 40;

    if (achievement.isClaimed) {
      ctx.fillStyle = '#999';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('已领取', btnX + btnWidth / 2, btnY + 25);
    } else if (achievement.canClaim) {
      // 可领取按钮
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnHeight);
      btnGradient.addColorStop(0, '#FFD700');
      btnGradient.addColorStop(1, '#FFA500');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 8);
      ctx.fill();

      ctx.strokeStyle = '#E67300';
      ctx.lineWidth = 1;
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 8);
      ctx.stroke();

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 13px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('领取', btnX + btnWidth / 2, btnY + 26);

      // 记录按钮区域
      this.achievementButtons.push({
        x: btnX,
        y: y,
        width: btnWidth,
        height: height,
        achievementId: achievement.id
      });
    } else {
      // 未完成
      ctx.fillStyle = '#999';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('未完成', btnX + btnWidth / 2, btnY + 25);
    }
  }

  claimReward(achievementId) {
    const result = achievementManager.claimReward(achievementId);
    if (result.success) {
      // 播放奖励音效
      audioManager.playReward();

      this.refreshData();

      let rewardText = `🎉 成就达成！\n\n${result.achievement.name}\n\n获得奖励：\n`;
      const reward = result.reward;
      if (reward.wood) rewardText += `🪵 木材 +${reward.wood}\n`;
      if (reward.poetryPoint) rewardText += `📜 诗意 +${reward.poetryPoint}\n`;
      if (reward.poetryNote) rewardText += `📋 诗笺 +${reward.poetryNote}\n`;
      if (reward.stone) rewardText += `🪨 石料 +${reward.stone}\n`;

      uiManager.showSuccess('领取成功', rewardText);
      this.manager.render();
    } else {
      uiManager.showToast(result.message);
    }
  }

  onTouchStart(touch) {
    if (uiManager.hasModal()) {
      uiManager.handleModalTouchStart(touch.x, touch.y);
      return;
    }

    this.touchStartY = touch.y;
    this.touchStartScrollY = this.scrollY;
    this.isDragging = false;
  }

  onTouchMove(touch) {
    if (uiManager.hasModal()) {
      if (uiManager.handleModalTouchMove(touch.x, touch.y)) {
        this.manager.render();
      }
      return;
    }

    // 检查是否在列表区域内
    if (this.listArea && touch.y >= this.listArea.y && touch.y <= this.listArea.y + this.listArea.height) {
      const deltaY = this.touchStartY - touch.y;
      if (Math.abs(deltaY) > 5) {
        this.isDragging = true;
      }

      if (this.isDragging && this.maxScrollY > 0) {
        let newScrollY = this.touchStartScrollY + deltaY;
        newScrollY = Math.max(0, Math.min(this.maxScrollY, newScrollY));
        this.scrollY = newScrollY;
        this.manager.render();
      }
    }
  }

  onTouchEnd(touch) {
    // 优先处理弹窗
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(touch.x, touch.y);
      this.manager.render();
      return;
    }

    // 如果是拖动，不触发点击
    if (this.isDragging) {
      this.isDragging = false;
      return;
    }

    // 检查分类标签点击
    if (this.categoryButtons) {
      for (const btn of this.categoryButtons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          if (this.currentCategory !== btn.categoryId) {
            this.currentCategory = btn.categoryId;
            this.scrollY = 0;
            this.refreshData();
            this.manager.render();
          }
          return;
        }
      }
    }

    // 检查成就领取按钮点击
    if (this.achievementButtons) {
      for (const btn of this.achievementButtons) {
        // 调整Y坐标考虑滚动
        const adjustedY = btn.y;
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= adjustedY && touch.y <= adjustedY + btn.height) {
          this.claimReward(btn.achievementId);
          return;
        }
      }
    }

    // 检查导航栏
    super.onTouchEnd(touch);
  }
}

module.exports = AchievementScene;
