/**
 * GuideManager - 新手引导管理器（增强版）
 * 负责新手引导流程、手势提示、功能解锁提示
 */

const dataManager = require('./DataManager');

// 引导步骤配置
const GUIDE_CONFIGS = {
  // 首次进入游戏 - 完整新手引导
  'first_time': [
    {
      id: 'welcome',
      title: '🏠 欢迎来到诗境家园',
      content: '在这里，你将通过品味诗词\n建造属于自己的梦想家园',
      position: 'center',
      highlight: null,
      animation: 'fadeIn',
      autoNext: false
    },
    {
      id: 'resource_intro',
      title: '📦 资源介绍',
      content: '📜 诗意点 - 答题获得，用于解锁诗词\n🪵 木材 - 建造景观的基础材料\n📋 诗笺 - 珍贵材料，用于高级建筑',
      position: 'top',
      highlight: { type: 'resource_bar' },
      animation: 'slideDown',
      autoNext: false
    },
    {
      id: 'home_intro',
      title: '🌳 你的家园',
      content: '这是你的家园，可以放置各种景观\n让我们先去答题获取资源吧！',
      position: 'center',
      highlight: { type: 'grid' },
      animation: 'pulse',
      autoNext: false
    },
    {
      id: 'nav_puzzle',
      title: '📝 开始答题',
      content: '点击「诗词」按钮\n开始你的诗词之旅',
      position: 'bottom',
      highlight: { type: 'nav_button', name: 'puzzle' },
      animation: 'bounce',
      autoNext: false,
      requireAction: 'click_puzzle'
    }
  ],

  // 首次答题引导
  'first_puzzle': [
    {
      id: 'puzzle_intro',
      title: '📜 诗词填空',
      content: '阅读诗句，选择正确的字\n填入空白处',
      position: 'top',
      highlight: { type: 'question_area' },
      animation: 'fadeIn',
      autoNext: false
    },
    {
      id: 'puzzle_options',
      title: '🎯 选择答案',
      content: '点击下方的选项\n选择你认为正确的答案',
      position: 'center',
      highlight: { type: 'options_area' },
      animation: 'pulse',
      autoNext: false,
      requireAction: 'select_option'
    }
  ],

  // 首次答对引导
  'first_correct': [
    {
      id: 'correct_reward',
      title: '🎉 太棒了！',
      content: '答对了！你获得了资源奖励\n继续答题可以获得更多资源',
      position: 'center',
      highlight: null,
      animation: 'celebrate',
      autoNext: true,
      autoNextDelay: 2000
    }
  ],

  // 首次建造引导
  'first_build': [
    {
      id: 'build_intro',
      title: '🏗️ 建造景观',
      content: '你已经有足够的资源了！\n让我们建造第一个景观',
      position: 'center',
      highlight: null,
      animation: 'fadeIn',
      autoNext: false
    },
    {
      id: 'build_select',
      title: '📍 选择位置',
      content: '点击家园中的空地\n选择放置景观的位置',
      position: 'center',
      highlight: { type: 'empty_cell' },
      animation: 'pulse',
      autoNext: false,
      requireAction: 'click_cell'
    }
  ],

  // 首次签到引导
  'first_signin': [
    {
      id: 'signin_intro',
      title: '📅 每日签到',
      content: '每天签到可获得丰厚奖励\n连续签到奖励更丰富！',
      position: 'center',
      highlight: null,
      animation: 'fadeIn',
      autoNext: false
    },
    {
      id: 'signin_action',
      title: '✨ 领取奖励',
      content: '点击签到按钮\n领取今日奖励',
      position: 'center',
      highlight: { type: 'signin_button' },
      animation: 'bounce',
      autoNext: false,
      requireAction: 'click_signin'
    }
  ],

  // 挑战模式引导
  'first_challenge': [
    {
      id: 'challenge_intro',
      title: '⏱️ 限时挑战',
      content: '在限定时间内\n答对尽可能多的题目',
      position: 'center',
      highlight: null,
      animation: 'fadeIn',
      autoNext: false
    },
    {
      id: 'challenge_mode',
      title: '🎮 选择模式',
      content: '诗词速答 - 60秒诗词挑战\n成语闯关 - 90秒成语挑战',
      position: 'center',
      highlight: { type: 'mode_cards' },
      animation: 'slideUp',
      autoNext: false
    },
    {
      id: 'challenge_combo',
      title: '🔥 连击加分',
      content: '连续答对可获得连击加成\n分数越高，奖励越丰厚！',
      position: 'center',
      highlight: null,
      animation: 'pulse',
      autoNext: false
    }
  ],

  // 图鉴系统引导
  'first_collection': [
    {
      id: 'collection_intro',
      title: '📖 诗词图鉴',
      content: '这里收录了所有诗词\n解锁后可以随时欣赏',
      position: 'center',
      highlight: null,
      animation: 'fadeIn',
      autoNext: false
    },
    {
      id: 'collection_unlock',
      title: '🔓 解锁诗词',
      content: '点击未解锁的诗词\n可以前往答题解锁',
      position: 'center',
      highlight: null,
      animation: 'pulse',
      autoNext: false
    }
  ],

  // 成就系统引导
  'first_achievement': [
    {
      id: 'achievement_intro',
      title: '🏆 成就系统',
      content: '完成各种挑战解锁成就\n达成后可领取丰厚奖励',
      position: 'center',
      highlight: null,
      animation: 'fadeIn',
      autoNext: false
    }
  ],

  // 里程碑引导
  'first_milestone': [
    {
      id: 'milestone_intro',
      title: '🎯 繁荣里程碑',
      content: '提升家园繁荣度\n达成里程碑获得奖励',
      position: 'center',
      highlight: null,
      animation: 'fadeIn',
      autoNext: false
    }
  ]
};

class GuideManager {
  constructor() {
    this.currentGuide = null;
    this.currentStep = 0;
    this.isGuiding = false;
    this.guideCallback = null;
    this.pendingAction = null;
    this.animationFrame = 0;
    this.skipBtnArea = null;
    this.nextBtnArea = null;

    // 手指动画相关
    this.fingerX = 0;
    this.fingerY = 0;
    this.fingerVisible = false;
  }

  /**
   * 初始化引导管理器
   */
  init() {
    console.log('[GuideManager] 初始化完成');
  }

  /**
   * 检查是否需要显示新手引导
   */
  shouldShowGuide(guideType) {
    const completedGuides = dataManager.playerData.completedGuides || [];
    return !completedGuides.includes(guideType);
  }

  /**
   * 标记引导已完成
   */
  markGuideCompleted(guideType) {
    if (!dataManager.playerData.completedGuides) {
      dataManager.playerData.completedGuides = [];
    }
    if (!dataManager.playerData.completedGuides.includes(guideType)) {
      dataManager.playerData.completedGuides.push(guideType);
      dataManager.savePlayerData();
    }
  }

  /**
   * 检查是否是首次进入游戏
   */
  isFirstTime() {
    return this.shouldShowGuide('first_time');
  }

  /**
   * 开始新手引导
   */
  startGuide(guideType, callback) {
    if (!this.shouldShowGuide(guideType)) {
      if (callback) callback();
      return false;
    }

    const steps = GUIDE_CONFIGS[guideType];
    if (!steps || steps.length === 0) {
      if (callback) callback();
      return false;
    }

    this.currentGuide = guideType;
    this.guideSteps = steps;
    this.currentStep = 0;
    this.isGuiding = true;
    this.guideCallback = callback;
    this.pendingAction = null;
    this.animationFrame = 0;

    console.log(`[GuideManager] 开始引导: ${guideType}`);
    return true;
  }

  /**
   * 获取当前引导步骤
   */
  getCurrentStep() {
    if (!this.isGuiding || !this.guideSteps) return null;
    if (this.currentStep >= this.guideSteps.length) return null;
    return this.guideSteps[this.currentStep];
  }

  /**
   * 下一步
   */
  nextStep() {
    this.currentStep++;
    this.animationFrame = 0;

    if (this.currentStep >= this.guideSteps.length) {
      this.finishGuide();
      return false;
    }

    const step = this.getCurrentStep();
    if (step && step.requireAction) {
      this.pendingAction = step.requireAction;
    } else {
      this.pendingAction = null;
    }

    // 自动下一步
    if (step && step.autoNext) {
      setTimeout(() => {
        if (this.isGuiding) {
          this.nextStep();
        }
      }, step.autoNextDelay || 2000);
    }

    return true;
  }

  /**
   * 触发动作完成
   */
  triggerAction(action) {
    if (this.pendingAction === action) {
      this.pendingAction = null;
      this.nextStep();
      return true;
    }
    return false;
  }

  /**
   * 跳过引导
   */
  skipGuide() {
    this.finishGuide();
  }

  /**
   * 完成引导
   */
  finishGuide() {
    if (this.currentGuide) {
      this.markGuideCompleted(this.currentGuide);
    }

    this.isGuiding = false;
    this.currentStep = 0;
    this.currentGuide = null;
    this.guideSteps = null;
    this.pendingAction = null;

    if (this.guideCallback) {
      const callback = this.guideCallback;
      this.guideCallback = null;
      callback();
    }

    console.log('[GuideManager] 引导完成');
  }

  /**
   * 更新动画帧
   */
  update(dt) {
    if (this.isGuiding) {
      this.animationFrame += dt * 60; // 60fps
    }
  }

  /**
   * 渲染引导遮罩和提示
   */
  render(ctx, canvas, sceneData = {}) {
    if (!this.isGuiding) return;

    const step = this.getCurrentStep();
    if (!step) return;

    const { width, height } = canvas;

    // 半透明遮罩
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, width, height);

    // 高亮区域
    this.renderHighlight(ctx, canvas, step, sceneData);

    // 提示框
    this.renderGuideBox(ctx, canvas, step);

    // 手指动画
    this.renderFingerAnimation(ctx, step, sceneData);

    // 步骤指示器
    this.renderStepIndicator(ctx, canvas);
  }

  /**
   * 渲染高亮区域
   */
  renderHighlight(ctx, canvas, step, sceneData) {
    if (!step.highlight) return;

    const { width, height } = canvas;
    const highlight = step.highlight;
    let area = null;

    switch (highlight.type) {
      case 'resource_bar':
        area = { x: 0, y: 0, width: width, height: 65 };
        break;
      case 'grid':
        if (sceneData.gridArea) {
          area = sceneData.gridArea;
        }
        break;
      case 'nav_button':
        if (sceneData.navButtons) {
          const btn = sceneData.navButtons.find(b => b.name === highlight.name);
          if (btn) {
            area = { x: btn.x - 5, y: btn.y - 5, width: btn.width + 10, height: btn.height + 10 };
            this.fingerX = btn.x + btn.width / 2;
            this.fingerY = btn.y + btn.height / 2;
            this.fingerVisible = true;
          }
        }
        break;
      case 'question_area':
        area = { x: 20, y: 100, width: width - 40, height: 200 };
        break;
      case 'options_area':
        area = { x: 20, y: 320, width: width - 40, height: 120 };
        break;
      case 'signin_button':
        if (sceneData.signinButton) {
          area = sceneData.signinButton;
          this.fingerX = area.x + area.width / 2;
          this.fingerY = area.y + area.height / 2;
          this.fingerVisible = true;
        }
        break;
      case 'mode_cards':
        area = { x: 20, y: 150, width: width - 40, height: 250 };
        break;
      case 'empty_cell':
        if (sceneData.emptyCells && sceneData.emptyCells.length > 0) {
          const cell = sceneData.emptyCells[0];
          area = cell;
          this.fingerX = cell.x + cell.width / 2;
          this.fingerY = cell.y + cell.height / 2;
          this.fingerVisible = true;
        }
        break;
    }

    if (area) {
      // 清除高亮区域的遮罩
      ctx.clearRect(area.x, area.y, area.width, area.height);

      // 脉冲动画效果
      const pulse = Math.sin(this.animationFrame * 0.1) * 0.3 + 0.7;

      // 高亮边框
      ctx.strokeStyle = `rgba(255, 215, 0, ${pulse})`;
      ctx.lineWidth = 4;
      this.roundRect(ctx, area.x - 2, area.y - 2, area.width + 4, area.height + 4, 10);
      ctx.stroke();

      // 外发光效果
      ctx.shadowColor = '#FFD700';
      ctx.shadowBlur = 15 * pulse;
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.5)';
      ctx.lineWidth = 2;
      this.roundRect(ctx, area.x - 2, area.y - 2, area.width + 4, area.height + 4, 10);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  /**
   * 渲染引导提示框
   */
  renderGuideBox(ctx, canvas, step) {
    const { width, height } = canvas;

    const boxWidth = width - 50;
    const boxHeight = 160;
    let boxY;

    switch (step.position) {
      case 'top':
        boxY = 75;
        break;
      case 'bottom':
        boxY = height - 250;
        break;
      default:
        boxY = (height - boxHeight) / 2;
    }

    const boxX = (width - boxWidth) / 2;

    // 动画效果
    let offsetY = 0;
    if (step.animation === 'slideDown') {
      offsetY = Math.max(0, 20 - this.animationFrame * 2);
    } else if (step.animation === 'slideUp') {
      offsetY = Math.min(0, -20 + this.animationFrame * 2);
    }

    const finalY = boxY + offsetY;
    const alpha = Math.min(1, this.animationFrame / 10);

    ctx.globalAlpha = alpha;

    // 提示框背景
    ctx.fillStyle = '#FFFEF8';
    this.roundRect(ctx, boxX, finalY, boxWidth, boxHeight, 16);
    ctx.fill();

    // 边框
    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 3;
    this.roundRect(ctx, boxX, finalY, boxWidth, boxHeight, 16);
    ctx.stroke();

    // 顶部装饰条
    const headerGradient = ctx.createLinearGradient(boxX, finalY, boxX + boxWidth, finalY);
    headerGradient.addColorStop(0, '#FFD700');
    headerGradient.addColorStop(0.5, '#FFA500');
    headerGradient.addColorStop(1, '#FFD700');
    ctx.fillStyle = headerGradient;
    this.roundRectTop(ctx, boxX, finalY, boxWidth, 8, 16);
    ctx.fill();

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(step.title, width / 2, finalY + 40);

    // 内容
    ctx.fillStyle = '#5D4E37';
    ctx.font = '14px "Microsoft YaHei"';
    const lines = step.content.split('\n');
    lines.forEach((line, index) => {
      ctx.fillText(line, width / 2, finalY + 68 + index * 22);
    });

    // 按钮
    const btnY = finalY + boxHeight - 45;
    const btnWidth = 90;
    const btnHeight = 34;

    // 跳过按钮（如果不是最后一步且有多个步骤）
    if (this.guideSteps.length > 1 && this.currentStep < this.guideSteps.length - 1) {
      ctx.fillStyle = 'rgba(150, 150, 150, 0.3)';
      this.roundRect(ctx, boxX + 15, btnY, btnWidth, btnHeight, 17);
      ctx.fill();

      ctx.fillStyle = '#888';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.fillText('跳过', boxX + 15 + btnWidth / 2, btnY + 22);

      this.skipBtnArea = {
        x: boxX + 15,
        y: btnY,
        width: btnWidth,
        height: btnHeight
      };
    } else {
      this.skipBtnArea = null;
    }

    // 下一步/知道了 按钮
    const nextBtnX = boxX + boxWidth - btnWidth - 15;
    const isLastStep = this.currentStep >= this.guideSteps.length - 1;
    const hasAction = step.requireAction && this.pendingAction;

    if (!hasAction) {
      const btnGradient = ctx.createLinearGradient(nextBtnX, btnY, nextBtnX, btnY + btnHeight);
      btnGradient.addColorStop(0, '#FFB347');
      btnGradient.addColorStop(1, '#FF8C00');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, nextBtnX, btnY, btnWidth, btnHeight, 17);
      ctx.fill();

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 13px "Microsoft YaHei"';
      ctx.fillText(isLastStep ? '知道了' : '下一步', nextBtnX + btnWidth / 2, btnY + 22);

      this.nextBtnArea = {
        x: nextBtnX,
        y: btnY,
        width: btnWidth,
        height: btnHeight
      };
    } else {
      // 等待用户操作时显示提示
      ctx.fillStyle = '#999';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillText('👆 请按提示操作', nextBtnX + btnWidth / 2, btnY + 22);
      this.nextBtnArea = null;
    }

    ctx.globalAlpha = 1;
  }

  /**
   * 渲染手指动画
   */
  renderFingerAnimation(ctx, step, sceneData) {
    if (!this.fingerVisible) return;

    const bounce = Math.sin(this.animationFrame * 0.15) * 8;
    const x = this.fingerX;
    const y = this.fingerY + bounce + 30;

    // 手指图标
    ctx.font = '36px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('👆', x, y);

    // 点击波纹效果
    const rippleSize = (this.animationFrame % 60) * 1.5;
    const rippleAlpha = 1 - (this.animationFrame % 60) / 60;

    ctx.strokeStyle = `rgba(255, 215, 0, ${rippleAlpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, this.fingerY, rippleSize, 0, Math.PI * 2);
    ctx.stroke();
  }

  /**
   * 渲染步骤指示器
   */
  renderStepIndicator(ctx, canvas) {
    if (!this.guideSteps || this.guideSteps.length <= 1) return;

    const { width, height } = canvas;
    const dotY = height - 30;
    const dotSpacing = 14;
    const totalWidth = (this.guideSteps.length - 1) * dotSpacing;
    let dotX = (width - totalWidth) / 2;

    for (let i = 0; i < this.guideSteps.length; i++) {
      ctx.beginPath();
      const isCurrent = i === this.currentStep;
      ctx.arc(dotX, dotY, isCurrent ? 5 : 3, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? '#FFD700' : 'rgba(255, 255, 255, 0.5)';
      ctx.fill();
      dotX += dotSpacing;
    }
  }

  /**
   * 处理点击
   */
  handleTouch(x, y) {
    if (!this.isGuiding) return false;

    const step = this.getCurrentStep();

    // 如果有待完成的动作，不响应按钮点击
    if (step && step.requireAction && this.pendingAction) {
      return true; // 阻止事件传递，但不处理
    }

    // 检查跳过按钮
    if (this.skipBtnArea) {
      const btn = this.skipBtnArea;
      if (x >= btn.x && x <= btn.x + btn.width &&
          y >= btn.y && y <= btn.y + btn.height) {
        this.skipGuide();
        return true;
      }
    }

    // 检查下一步按钮
    if (this.nextBtnArea) {
      const btn = this.nextBtnArea;
      if (x >= btn.x && x <= btn.x + btn.width &&
          y >= btn.y && y <= btn.y + btn.height) {
        this.nextStep();
        return true;
      }
    }

    // 点击其他区域也进入下一步（如果没有待完成动作）
    if (!this.pendingAction) {
      this.nextStep();
      return true;
    }

    return true;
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
   * 绘制顶部圆角矩形
   */
  roundRectTop(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height);
    ctx.lineTo(x, y + height);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  /**
   * 重置所有引导（用于测试）
   */
  resetAllGuides() {
    dataManager.playerData.completedGuides = [];
    dataManager.savePlayerData();
    console.log('[GuideManager] 已重置所有引导');
  }
}

// 导出单例
module.exports = new GuideManager();
