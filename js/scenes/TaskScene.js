/**
 * TaskScene - 任务场景
 * 显示新手任务和每日任务，可领取奖励
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const taskManager = require('../managers/TaskManager');
const uiManager = require('../managers/UIManager');
const audioManager = require('../managers/AudioManager');

class TaskScene extends BaseScene {
  constructor() {
    super();
    this.currentTab = 'newbie'; // 'newbie' | 'daily'
    this.taskItems = [];
    this.scrollY = 0;
    this.maxScrollY = 0;
  }

  onEnter(params) {
    super.onEnter(params);
    this.currentTab = 'newbie';
    this.scrollY = 0;
    this.loadTasks();
  }

  /**
   * 加载任务列表
   */
  loadTasks() {
    if (this.currentTab === 'newbie') {
      this.taskItems = taskManager.getNewbieTasks();
    } else {
      this.taskItems = taskManager.getDailyTasks();
    }
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 背景渐变
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#FFF8F0');
    gradient.addColorStop(0.5, '#FFF0E8');
    gradient.addColorStop(1, '#F8E8D8');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 装饰性背景元素
    ctx.fillStyle = 'rgba(255, 200, 150, 0.15)';
    ctx.beginPath();
    ctx.arc(-30, 150, 100, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(width + 30, 300, 80, 0, Math.PI * 2);
    ctx.fill();

    // 渲染顶部资源栏
    this.renderResourceBar(ctx);

    // 标题区域背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    this.roundRect(ctx, 20, 68, width - 40, 60, 12);
    ctx.fill();

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 22px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('📋 任务中心', width / 2, 95);

    // 诗笺显示（带装饰）
    ctx.fillStyle = 'rgba(139, 69, 19, 0.1)';
    this.roundRect(ctx, width / 2 - 60, 105, 120, 22, 11);
    ctx.fill();

    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#A0522D';
    ctx.fillText(`📜 诗笺: ${taskManager.getPoetryNote()}`, width / 2, 120);

    // 渲染标签页
    this.renderTabs(ctx);

    // 渲染任务列表
    this.renderTaskList(ctx);

    // 渲染底部导航栏
    this.renderNavBar(ctx);

    // 渲染悬浮PK按钮（支持拖拽）
    if (this.shouldShowPKButton()) {
      this.renderPKButton(ctx);
    }

    // 渲染弹窗
    uiManager.renderModal(ctx);
  }

  /**
   * 渲染标签页
   */
  renderTabs(ctx) {
    const { width } = this.canvas;
    const tabY = 140;
    const tabWidth = width / 2 - 25;
    const tabHeight = 48;

    this.tabRects = [];

    // 标签页背景容器
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    this.roundRect(ctx, 12, tabY - 5, width - 24, tabHeight + 10, 12);
    ctx.fill();

    // 新手任务标签
    const tab1X = 18;

    // 标签阴影
    if (this.currentTab === 'newbie') {
      ctx.shadowColor = 'rgba(139, 69, 19, 0.3)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;
    }

    // 标签背景渐变
    let tab1Gradient;
    if (this.currentTab === 'newbie') {
      tab1Gradient = ctx.createLinearGradient(tab1X, tabY, tab1X, tabY + tabHeight);
      tab1Gradient.addColorStop(0, '#A0522D');
      tab1Gradient.addColorStop(1, '#8B4513');
    } else {
      tab1Gradient = ctx.createLinearGradient(tab1X, tabY, tab1X, tabY + tabHeight);
      tab1Gradient.addColorStop(0, '#E8E0D0');
      tab1Gradient.addColorStop(1, '#D8D0C0');
    }
    ctx.fillStyle = tab1Gradient;
    this.roundRect(ctx, tab1X, tabY, tabWidth, tabHeight, 10);
    ctx.fill();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.fillStyle = this.currentTab === 'newbie' ? '#FFF' : '#666';
    ctx.font = this.currentTab === 'newbie' ? 'bold 16px "Microsoft YaHei"' : '15px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🎯 新手任务', tab1X + tabWidth / 2, tabY + 32);

    this.tabRects.push({ x: tab1X, y: tabY, width: tabWidth, height: tabHeight, tab: 'newbie' });

    // 每日任务标签
    const tab2X = width / 2 + 7;

    if (this.currentTab === 'daily') {
      ctx.shadowColor = 'rgba(139, 69, 19, 0.3)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;
    }

    let tab2Gradient;
    if (this.currentTab === 'daily') {
      tab2Gradient = ctx.createLinearGradient(tab2X, tabY, tab2X, tabY + tabHeight);
      tab2Gradient.addColorStop(0, '#A0522D');
      tab2Gradient.addColorStop(1, '#8B4513');
    } else {
      tab2Gradient = ctx.createLinearGradient(tab2X, tabY, tab2X, tabY + tabHeight);
      tab2Gradient.addColorStop(0, '#E8E0D0');
      tab2Gradient.addColorStop(1, '#D8D0C0');
    }
    ctx.fillStyle = tab2Gradient;
    this.roundRect(ctx, tab2X, tabY, tabWidth, tabHeight, 10);
    ctx.fill();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.fillStyle = this.currentTab === 'daily' ? '#FFF' : '#666';
    ctx.font = this.currentTab === 'daily' ? 'bold 16px "Microsoft YaHei"' : '15px "Microsoft YaHei"';
    ctx.fillText('📅 每日任务', tab2X + tabWidth / 2, tabY + 32);

    // 每日任务红点提示
    const dailyTasks = taskManager.getDailyTasks();
    const hasClaimable = dailyTasks.some(t => t.canClaim);
    if (hasClaimable && this.currentTab !== 'daily') {
      // 红点背景
      ctx.fillStyle = '#FF4444';
      ctx.beginPath();
      ctx.arc(tab2X + tabWidth - 18, tabY + 14, 10, 0, Math.PI * 2);
      ctx.fill();
      // 红点边框
      ctx.strokeStyle = '#FFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tab2X + tabWidth - 18, tabY + 14, 10, 0, Math.PI * 2);
      ctx.stroke();
      // 红点数字
      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 10px "Microsoft YaHei"';
      ctx.fillText(dailyTasks.filter(t => t.canClaim).length, tab2X + tabWidth - 18, tabY + 18);
    }

    this.tabRects.push({ x: tab2X, y: tabY, width: tabWidth, height: tabHeight, tab: 'daily' });
  }

  /**
   * 渲染任务列表
   */
  renderTaskList(ctx) {
    const { width, height } = this.canvas;
    const listY = 205;
    const listHeight = height - listY - 95;
    const itemHeight = 105;

    // 列表背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    this.roundRect(ctx, 10, listY, width - 20, listHeight, 15);
    ctx.fill();

    // 裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(10, listY, width - 20, listHeight);
    ctx.clip();

    this.claimButtons = [];

    if (this.taskItems.length === 0) {
      // 空状态
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      this.roundRect(ctx, 30, listY + 40, width - 60, 80, 10);
      ctx.fill();

      ctx.fillStyle = '#999';
      ctx.font = '18px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('📭 暂无任务', width / 2, listY + 85);
    } else {
      this.taskItems.forEach((task, index) => {
        const itemY = listY + 12 + index * itemHeight - this.scrollY;

        // 跳过不可见的项
        if (itemY + itemHeight < listY || itemY > listY + listHeight) return;

        // 任务项背景渐变
        let bgGradient;
        if (task.isClaimed) {
          bgGradient = ctx.createLinearGradient(20, itemY, 20, itemY + itemHeight - 10);
          bgGradient.addColorStop(0, '#F0F0F0');
          bgGradient.addColorStop(1, '#E8E8E8');
        } else if (task.canClaim) {
          bgGradient = ctx.createLinearGradient(20, itemY, 20, itemY + itemHeight - 10);
          bgGradient.addColorStop(0, '#E8F8E8');
          bgGradient.addColorStop(1, '#D8F0D8');
        } else {
          bgGradient = ctx.createLinearGradient(20, itemY, 20, itemY + itemHeight - 10);
          bgGradient.addColorStop(0, '#FFFFFF');
          bgGradient.addColorStop(1, '#FFF8F0');
        }

        // 任务项阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = bgGradient;
        this.roundRect(ctx, 20, itemY, width - 40, itemHeight - 12, 12);
        ctx.fill();

        // 重置阴影
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;

        // 边框
        ctx.strokeStyle = task.canClaim ? '#66BB6A' : (task.isClaimed ? '#D0D0D0' : '#E8D8C8');
        ctx.lineWidth = task.canClaim ? 2 : 1;
        this.roundRect(ctx, 20, itemY, width - 40, itemHeight - 12, 12);
        ctx.stroke();

        // 可领取状态的闪光效果
        if (task.canClaim) {
          ctx.fillStyle = 'rgba(102, 187, 106, 0.1)';
          this.roundRect(ctx, 20, itemY, width - 40, itemHeight - 12, 12);
          ctx.fill();
        }

        // 任务名称
        ctx.fillStyle = task.isClaimed ? '#999' : '#5D3A1A';
        ctx.font = 'bold 17px "Microsoft YaHei"';
        ctx.textAlign = 'left';
        ctx.fillText(task.name, 35, itemY + 26);

        // 任务描述
        ctx.fillStyle = task.isClaimed ? '#AAA' : '#888';
        ctx.font = '13px "Microsoft YaHei"';
        ctx.fillText(task.description, 35, itemY + 48);

        // 进度条背景
        const progressBarX = 35;
        const progressBarY = itemY + 58;
        const progressBarWidth = 130;
        const progressBarHeight = 14;
        const progressPercent = Math.min(task.progress / task.target.count, 1);

        ctx.fillStyle = '#E8E0D8';
        this.roundRect(ctx, progressBarX, progressBarY, progressBarWidth, progressBarHeight, 7);
        ctx.fill();

        // 进度条填充渐变
        if (progressPercent > 0) {
          let progressGradient;
          if (task.isCompleted) {
            progressGradient = ctx.createLinearGradient(progressBarX, progressBarY, progressBarX + progressBarWidth * progressPercent, progressBarY);
            progressGradient.addColorStop(0, '#66BB6A');
            progressGradient.addColorStop(1, '#43A047');
          } else {
            progressGradient = ctx.createLinearGradient(progressBarX, progressBarY, progressBarX + progressBarWidth * progressPercent, progressBarY);
            progressGradient.addColorStop(0, '#FFB74D');
            progressGradient.addColorStop(1, '#FF9800');
          }
          ctx.fillStyle = progressGradient;
          this.roundRect(ctx, progressBarX, progressBarY, progressBarWidth * progressPercent, progressBarHeight, 7);
          ctx.fill();
        }

        // 进度文字
        ctx.fillStyle = task.isCompleted ? '#43A047' : '#888';
        ctx.font = 'bold 12px "Microsoft YaHei"';
        ctx.fillText(`${task.progress}/${task.target.count}`, progressBarX + progressBarWidth + 12, progressBarY + 11);

        // 奖励显示（带背景）
        ctx.fillStyle = 'rgba(139, 69, 19, 0.08)';
        this.roundRect(ctx, 33, itemY + 78, 180, 18, 5);
        ctx.fill();

        ctx.fillStyle = task.isClaimed ? '#AAA' : '#8B6914';
        ctx.font = '11px "Microsoft YaHei"';
        const rewardText = `🪵 ${task.reward.wood}  📜 ${task.reward.poetryPoint}  📋 ${task.reward.poetryNote || 0}`;
        ctx.fillText(rewardText, 38, itemY + 91);

        // 领取按钮
        const btnX = width - 100;
        const btnY = itemY + 28;
        const btnW = 72;
        const btnH = 42;

        if (task.isClaimed) {
          // 已领取状态
          ctx.fillStyle = '#D8D8D8';
          this.roundRect(ctx, btnX, btnY, btnW, btnH, 10);
          ctx.fill();
          ctx.fillStyle = '#999';
          ctx.font = '14px "Microsoft YaHei"';
          ctx.textAlign = 'center';
          ctx.fillText('✓ 已领', btnX + btnW / 2, btnY + 28);
        } else if (task.canClaim) {
          // 可领取状态（带动画效果）
          ctx.shadowColor = 'rgba(76, 175, 80, 0.4)';
          ctx.shadowBlur = 8;
          ctx.shadowOffsetY = 3;

          const claimGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
          claimGradient.addColorStop(0, '#66BB6A');
          claimGradient.addColorStop(1, '#43A047');
          ctx.fillStyle = claimGradient;
          this.roundRect(ctx, btnX, btnY, btnW, btnH, 10);
          ctx.fill();

          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#FFF';
          ctx.font = 'bold 15px "Microsoft YaHei"';
          ctx.textAlign = 'center';
          ctx.fillText('领取', btnX + btnW / 2, btnY + 28);

          this.claimButtons.push({
            x: btnX, y: itemY + 28, width: btnW, height: btnH, taskId: task.id
          });
        } else {
          // 进行中状态
          const progressGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
          progressGradient.addColorStop(0, '#B8B8B8');
          progressGradient.addColorStop(1, '#9E9E9E');
          ctx.fillStyle = progressGradient;
          this.roundRect(ctx, btnX, btnY, btnW, btnH, 10);
          ctx.fill();

          ctx.fillStyle = '#FFF';
          ctx.font = '14px "Microsoft YaHei"';
          ctx.textAlign = 'center';
          ctx.fillText('进行中', btnX + btnW / 2, btnY + 28);
        }
      });

      // 计算最大滚动距离
      this.maxScrollY = Math.max(0, this.taskItems.length * itemHeight - listHeight + 20);
    }

    ctx.restore();
  }

  onTouchStart(touch) {
    const { x, y } = touch;

    // 先检查PK按钮拖拽
    if (this.pkButton && this.shouldShowPKButton()) {
      const btn = this.pkButton;
      if (x >= btn.x && x <= btn.x + btn.width &&
          y >= btn.y && y <= btn.y + btn.height) {
        super.onTouchStart(touch);
        return;
      }
    }

    this.touchStartY = touch.y;
    this.lastTouchY = touch.y;
  }

  onTouchMove(touch) {
    // 先检查是否在拖拽PK按钮
    if (this.isDraggingPK) {
      super.onTouchMove(touch);
      return;
    }

    if (this.lastTouchY !== undefined) {
      const deltaY = this.lastTouchY - touch.y;
      this.scrollY = Math.max(0, Math.min(this.maxScrollY, this.scrollY + deltaY));
      this.lastTouchY = touch.y;
      this.manager.render();
    }
  }

  onTouchEnd(touch) {
    const { x, y } = touch;
    this.lastTouchY = undefined;

    // 先检查PK按钮拖拽结束
    if (this.isDraggingPK) {
      super.onTouchEnd(touch);
      return;
    }

    // 优先处理弹窗
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(x, y);
      this.manager.render();
      return;
    }

    // 检查标签页点击
    if (this.tabRects) {
      for (const tab of this.tabRects) {
        if (x >= tab.x && x <= tab.x + tab.width &&
            y >= tab.y && y <= tab.y + tab.height) {
          if (this.currentTab !== tab.tab) {
            this.currentTab = tab.tab;
            this.scrollY = 0;
            this.loadTasks();
            this.manager.render();
          }
          return;
        }
      }
    }

    // 检查领取按钮点击
    if (this.claimButtons) {
      for (const btn of this.claimButtons) {
        if (x >= btn.x && x <= btn.x + btn.width &&
            y >= btn.y && y <= btn.y + btn.height) {
          this.claimReward(btn.taskId);
          return;
        }
      }
    }

    // 调用父类处理导航栏
    super.onTouchEnd(touch);
  }

  /**
   * 领取奖励
   */
  claimReward(taskId) {
    const reward = taskManager.claimTaskReward(taskId);
    if (reward) {
      // 播放奖励音效
      audioManager.playReward();

      let rewardText = '';
      if (reward.wood) rewardText += `🪵 木材 +${reward.wood}\n`;
      if (reward.poetryPoint) rewardText += `📜 诗意点 +${reward.poetryPoint}\n`;
      if (reward.poetryNote) rewardText += `📋 诗笺 +${reward.poetryNote}`;

      uiManager.showSuccess('🎉 领取成功！', rewardText.trim(), () => {
        this.loadTasks();
        this.manager.render();
      });
      this.loadTasks();
      this.manager.render();
    }
  }
}

module.exports = TaskScene;
