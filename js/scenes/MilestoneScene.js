/**
 * MilestoneScene - 繁荣度里程碑场景
 * 展示繁荣度里程碑和领取奖励
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const prosperityManager = require('../managers/ProsperityManager');
const uiManager = require('../managers/UIManager');
const audioManager = require('../managers/AudioManager');

class MilestoneScene extends BaseScene {
  constructor() {
    super();
    this.milestones = [];
    this.scrollY = 0;
    this.maxScrollY = 0;
    this.touchStartY = 0;
    this.touchStartScrollY = 0;
    this.isDragging = false;
  }

  onEnter(params) {
    super.onEnter(params);
    this.refreshData();
    this.scrollY = 0;
    console.log('[MilestoneScene] 进入里程碑场景');
  }

  refreshData() {
    this.milestones = prosperityManager.getAllMilestones();
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 背景渐变
    const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
    bgGradient.addColorStop(0, '#FFF8E1');
    bgGradient.addColorStop(0.5, '#FFECB3');
    bgGradient.addColorStop(1, '#FFE082');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // 装饰性星星
    this.renderStars(ctx);

    // 顶部资源栏
    this.renderResourceBar(ctx);

    // 标题区域
    this.renderHeader(ctx);

    // 进度条
    this.renderProgressBar(ctx);

    // 里程碑列表
    this.renderMilestoneList(ctx);

    // 底部导航
    this.renderNavBar(ctx);

    // 渲染弹窗
    uiManager.renderModal(ctx);
    uiManager.renderToast(ctx);
  }

  renderStars(ctx) {
    const { width } = this.canvas;
    ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';

    // 随机星星装饰
    const starPositions = [
      { x: 30, y: 90, size: 8 },
      { x: width - 40, y: 100, size: 10 },
      { x: 60, y: 130, size: 6 },
      { x: width - 70, y: 85, size: 7 },
      { x: 100, y: 105, size: 5 }
    ];

    starPositions.forEach(star => {
      ctx.beginPath();
      this.drawStar(ctx, star.x, star.y, star.size, 5, 0.5);
      ctx.fill();
    });
  }

  drawStar(ctx, cx, cy, outerRadius, points, innerRatio) {
    const innerRadius = outerRadius * innerRatio;
    const step = Math.PI / points;

    ctx.beginPath();
    for (let i = 0; i < 2 * points; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = i * step - Math.PI / 2;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
  }

  renderHeader(ctx) {
    const { width } = this.canvas;
    const headerY = 75;

    // 标题背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    this.roundRect(ctx, 20, headerY - 15, width - 40, 50, 12);
    ctx.fill();

    // 标题
    ctx.fillStyle = '#FF8F00';
    ctx.font = 'bold 22px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🏆 繁荣里程碑', width / 2, headerY + 8);

    // 统计信息
    const stats = prosperityManager.getStats();
    ctx.font = '13px "Microsoft YaHei"';
    ctx.fillStyle = '#F57C00';
    ctx.fillText(`已达成 ${stats.completed}/${stats.total} | 可领取 ${stats.canClaim} 个奖励`, width / 2, headerY + 28);
  }

  renderProgressBar(ctx) {
    const { width } = this.canvas;
    const barY = 140;
    const barWidth = width - 60;
    const barHeight = 24;
    const barX = 30;

    const currentProsperity = prosperityManager.getCurrentProsperity();
    const nextMilestone = prosperityManager.getNextMilestone();
    const maxTarget = nextMilestone ? nextMilestone.target : 1000;

    // 进度条背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    this.roundRect(ctx, barX, barY, barWidth, barHeight, 12);
    ctx.fill();

    // 进度条填充
    const progress = Math.min(currentProsperity / maxTarget, 1);
    const progressGradient = ctx.createLinearGradient(barX, barY, barX + barWidth * progress, barY);
    progressGradient.addColorStop(0, '#FFD54F');
    progressGradient.addColorStop(1, '#FF8F00');
    ctx.fillStyle = progressGradient;
    this.roundRect(ctx, barX, barY, barWidth * progress, barHeight, 12);
    ctx.fill();

    // 进度条边框
    ctx.strokeStyle = '#FFB300';
    ctx.lineWidth = 2;
    this.roundRect(ctx, barX, barY, barWidth, barHeight, 12);
    ctx.stroke();

    // 当前繁荣度文字
    ctx.fillStyle = '#5D4037';
    ctx.font = 'bold 12px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(`🌟 ${currentProsperity}`, barX + barWidth * progress, barY - 5);

    // 目标文字
    if (nextMilestone) {
      ctx.fillStyle = '#8D6E63';
      ctx.font = '11px "Microsoft YaHei"';
      ctx.textAlign = 'right';
      ctx.fillText(`目标: ${maxTarget}`, barX + barWidth, barY + barHeight + 15);
    }

    // 下一个里程碑提示
    ctx.textAlign = 'left';
    if (nextMilestone) {
      ctx.fillText(`下一目标: ${nextMilestone.icon} ${nextMilestone.name}`, barX, barY + barHeight + 15);
    } else {
      ctx.fillStyle = '#4CAF50';
      ctx.fillText('🎉 已达成所有里程碑！', barX, barY + barHeight + 15);
    }
  }

  renderMilestoneList(ctx) {
    const { width, height } = this.canvas;
    const listY = 185;
    const listHeight = height - listY - 90;
    const itemHeight = 100;
    const itemMargin = 12;

    // 计算最大滚动距离
    const totalHeight = this.milestones.length * (itemHeight + itemMargin);
    this.maxScrollY = Math.max(0, totalHeight - listHeight + 20);

    // 保存列表区域
    this.listArea = { x: 15, y: listY, width: width - 30, height: listHeight };

    // 裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, listY, width, listHeight);
    ctx.clip();

    this.claimButtons = [];

    this.milestones.forEach((milestone, index) => {
      const itemY = listY + index * (itemHeight + itemMargin) - this.scrollY;

      // 跳过不可见的项
      if (itemY + itemHeight < listY || itemY > listY + listHeight) return;

      this.renderMilestoneItem(ctx, milestone, 15, itemY, width - 30, itemHeight, index);
    });

    ctx.restore();

    // 滚动条
    if (this.maxScrollY > 0) {
      const scrollBarHeight = Math.max(30, listHeight * (listHeight / totalHeight));
      const scrollBarY = listY + (this.scrollY / this.maxScrollY) * (listHeight - scrollBarHeight);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      this.roundRect(ctx, width - 8, listY, 4, listHeight, 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 143, 0, 0.5)';
      this.roundRect(ctx, width - 8, scrollBarY, 4, scrollBarHeight, 2);
      ctx.fill();
    }
  }

  renderMilestoneItem(ctx, milestone, x, y, width, height, index) {
    const { isCompleted, isClaimed, canClaim, currentProgress, target } = milestone;

    // 背景颜色
    let bgColor;
    if (isClaimed) {
      bgColor = 'rgba(200, 200, 200, 0.6)'; // 已领取 - 灰色
    } else if (canClaim) {
      bgColor = 'rgba(255, 235, 59, 0.8)'; // 可领取 - 金色高亮
    } else if (isCompleted) {
      bgColor = 'rgba(165, 214, 167, 0.8)'; // 已完成 - 绿色
    } else {
      bgColor = 'rgba(255, 255, 255, 0.8)'; // 未完成 - 白色
    }

    ctx.fillStyle = bgColor;
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.fill();

    // 边框
    let borderColor;
    if (canClaim) {
      borderColor = '#FFC107';
    } else if (isCompleted) {
      borderColor = '#81C784';
    } else {
      borderColor = '#E0E0E0';
    }
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = canClaim ? 3 : 2;
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.stroke();

    // 图标背景
    ctx.fillStyle = isCompleted ? 'rgba(255, 255, 255, 0.9)' : 'rgba(200, 200, 200, 0.5)';
    ctx.beginPath();
    ctx.arc(x + 40, y + height / 2, 28, 0, Math.PI * 2);
    ctx.fill();

    // 图标
    ctx.font = '32px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    if (isClaimed) {
      ctx.fillText('✅', x + 40, y + height / 2 + 10);
    } else if (isCompleted) {
      ctx.fillText(milestone.icon, x + 40, y + height / 2 + 10);
    } else {
      ctx.fillStyle = '#999';
      ctx.fillText('🔒', x + 40, y + height / 2 + 10);
    }

    // 里程碑名称
    ctx.textAlign = 'left';
    ctx.fillStyle = isClaimed ? '#999' : '#5D4037';
    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.fillText(milestone.name, x + 80, y + 28);

    // 描述
    ctx.fillStyle = isClaimed ? '#AAA' : '#8D6E63';
    ctx.font = '12px "Microsoft YaHei"';
    ctx.fillText(milestone.description, x + 80, y + 48);

    // 奖励信息
    const reward = milestone.reward;
    ctx.fillStyle = isClaimed ? '#BBB' : '#666';
    ctx.font = '11px "Microsoft YaHei"';
    ctx.fillText(`奖励: 🪵${reward.wood} 📜${reward.poetryPoint} 📋${reward.poetryNote}`, x + 80, y + 68);

    // 进度或状态
    if (isClaimed) {
      ctx.fillStyle = '#999';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.textAlign = 'right';
      ctx.fillText('已领取', x + width - 20, y + 35);
    } else if (canClaim) {
      // 领取按钮
      const btnX = x + width - 80;
      const btnY = y + 25;
      const btnW = 65;
      const btnH = 36;

      // 按钮渐变
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
      btnGradient.addColorStop(0, '#FFD54F');
      btnGradient.addColorStop(1, '#FF8F00');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 8);
      ctx.fill();

      // 按钮边框
      ctx.strokeStyle = '#F57C00';
      ctx.lineWidth = 2;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 8);
      ctx.stroke();

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('领取', btnX + btnW / 2, btnY + 24);

      // 记录按钮区域
      this.claimButtons.push({
        x: btnX,
        y: btnY,
        width: btnW,
        height: btnH,
        milestone: milestone
      });
    } else {
      // 进度显示
      ctx.fillStyle = '#999';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.textAlign = 'right';
      ctx.fillText(`${currentProgress}/${target}`, x + width - 20, y + 35);

      // 小进度条
      const miniBarX = x + width - 100;
      const miniBarY = y + 45;
      const miniBarW = 80;
      const miniBarH = 8;
      const miniProgress = Math.min(currentProgress / target, 1);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      this.roundRect(ctx, miniBarX, miniBarY, miniBarW, miniBarH, 4);
      ctx.fill();

      ctx.fillStyle = '#FFB74D';
      this.roundRect(ctx, miniBarX, miniBarY, miniBarW * miniProgress, miniBarH, 4);
      ctx.fill();
    }

    // 可领取时添加闪烁效果提示
    if (canClaim) {
      ctx.fillStyle = '#FF5722';
      ctx.beginPath();
      ctx.arc(x + width - 15, y + 15, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 10px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('!', x + width - 15, y + 19);
    }
  }

  claimReward(milestone) {
    const result = prosperityManager.claimReward(milestone.id);

    if (result.success) {
      // 播放成功音效
      audioManager.playSuccess();

      // 刷新数据
      this.refreshData();

      // 显示奖励弹窗
      const reward = result.reward;
      uiManager.showSuccess(
        '🎉 领取成功！',
        `${milestone.icon} ${milestone.name}\n\n获得奖励：\n🪵 木材 +${reward.wood}\n📜 诗意点 +${reward.poetryPoint}\n📋 诗笺 +${reward.poetryNote}`,
        () => {
          this.manager.render();
        }
      );
    } else {
      uiManager.showAlert(result.message);
    }
    this.manager.render();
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
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(touch.x, touch.y);
      this.manager.render();
      return;
    }

    if (this.isDragging) {
      this.isDragging = false;
      return;
    }

    // 检查领取按钮点击
    if (this.claimButtons) {
      for (const btn of this.claimButtons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          this.claimReward(btn.milestone);
          return;
        }
      }
    }

    super.onTouchEnd(touch);
  }
}

module.exports = MilestoneScene;
