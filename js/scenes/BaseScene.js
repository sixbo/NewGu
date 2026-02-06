/**
 * BaseScene - 场景基类
 * 提供通用的UI组件和方法
 */

const dataManager = require('../managers/DataManager');
const uiManager = require('../managers/UIManager');
const audioManager = require('../managers/AudioManager');

// 尝试加载任务管理器（避免循环依赖）
let taskManager = null;
try {
  taskManager = require('../managers/TaskManager');
} catch (e) {
  console.log('[BaseScene] TaskManager not loaded yet');
}

// PK按钮位置（全局共享，跨场景保持位置）
let pkButtonPosition = null;

class BaseScene {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.manager = null;
    this.buttons = [];
    this.pkButton = null;
    this.isDraggingPK = false;
    this.pkDragOffset = { x: 0, y: 0 };
    this.pkTouchStartTime = 0;
    this.pkTouchMoved = false;
  }

  /**
   * 进入场景时调用
   */
  onEnter(params) {
    this.buttons = [];
    this.isDraggingPK = false;
    this.pkTouchMoved = false;
    // 延迟加载任务管理器
    if (!taskManager) {
      try {
        taskManager = require('../managers/TaskManager');
      } catch (e) {}
    }
  }

  /**
   * 离开场景时调用
   */
  onLeave() {
    this.buttons = [];
  }

  /**
   * 渲染场景
   */
  render(ctx) {
    // 子类实现
  }

  /**
   * 更新场景
   */
  update(dt) {
    // 子类实现
  }

  /**
   * 渲染顶部资源栏
   */
  renderResourceBar(ctx) {
    const { width } = this.canvas;
    const resources = dataManager.getResources();

    // 背景渐变
    const headerGradient = ctx.createLinearGradient(0, 0, 0, 60);
    headerGradient.addColorStop(0, '#5D3A1A');
    headerGradient.addColorStop(1, '#8B5A2B');
    ctx.fillStyle = headerGradient;
    ctx.fillRect(0, 0, width, 60);

    // 底部装饰线
    const lineGradient = ctx.createLinearGradient(0, 58, width, 58);
    lineGradient.addColorStop(0, 'rgba(255, 215, 0, 0.3)');
    lineGradient.addColorStop(0.5, 'rgba(255, 215, 0, 0.8)');
    lineGradient.addColorStop(1, 'rgba(255, 215, 0, 0.3)');
    ctx.fillStyle = lineGradient;
    ctx.fillRect(0, 57, width, 3);

    // 资源项配置
    const resourceItems = [
      { emoji: '📜', value: resources.poetryPoint, label: '诗意' },
      { emoji: '🪵', value: resources.wood, label: '木材' },
      { emoji: '🪨', value: resources.stone, label: '石料' },
      { emoji: '📋', value: resources.poetryNote, label: '诗笺' }
    ];

    const itemWidth = width / 4;

    resourceItems.forEach((item, index) => {
      const x = index * itemWidth + itemWidth / 2;

      // 资源背景卡片
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      this.roundRect(ctx, index * itemWidth + 5, 8, itemWidth - 10, 44, 8);
      ctx.fill();

      // emoji图标
      ctx.font = '18px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(item.emoji, x, 28);

      // 数值
      ctx.fillStyle = '#FFE4B5';
      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.fillText(item.value, x, 46);
    });
  }

  /**
   * 渲染底部导航栏
   */
  renderNavBar(ctx) {
    const { width, height } = this.canvas;
    const navHeight = 80;
    const navY = height - navHeight;

    // 背景渐变
    const navGradient = ctx.createLinearGradient(0, navY, 0, height);
    navGradient.addColorStop(0, '#5D3A1A');
    navGradient.addColorStop(1, '#3D2A1A');
    ctx.fillStyle = navGradient;
    ctx.fillRect(0, navY, width, navHeight);

    // 顶部装饰线
    const lineGradient = ctx.createLinearGradient(0, navY, width, navY);
    lineGradient.addColorStop(0, 'rgba(255, 215, 0, 0.3)');
    lineGradient.addColorStop(0.5, 'rgba(255, 215, 0, 0.8)');
    lineGradient.addColorStop(1, 'rgba(255, 215, 0, 0.3)');
    ctx.fillStyle = lineGradient;
    ctx.fillRect(0, navY, width, 3);

    // 五个按钮
    const btnWidth = width / 5;
    const buttons = [
      { name: 'puzzle', label: '📝', subLabel: '诗词', scene: 'puzzle' },
      { name: 'idiom', label: '🔍', subLabel: '成语', scene: 'idiom' },
      { name: 'home', label: '🏠', subLabel: '家园', scene: 'home' },
      { name: 'task', label: '📋', subLabel: '任务', scene: 'task' },
      { name: 'visit', label: '👥', subLabel: '好友', scene: 'visit' }
    ];

    // 清空并重新记录导航按钮
    this.navButtons = [];

    buttons.forEach((btn, index) => {
      const btnX = index * btnWidth;
      const isActive = this.manager.getCurrentSceneName() === btn.scene;
      const centerX = btnX + btnWidth / 2;

      // 按钮背景（当前场景高亮）
      if (isActive) {
        // 激活状态背景
        const activeBg = ctx.createLinearGradient(btnX, navY, btnX, height);
        activeBg.addColorStop(0, 'rgba(255, 215, 0, 0.25)');
        activeBg.addColorStop(1, 'rgba(255, 180, 0, 0.15)');
        ctx.fillStyle = activeBg;
        ctx.fillRect(btnX, navY + 3, btnWidth, navHeight - 3);

        // 顶部高亮指示条
        ctx.fillStyle = '#FFD700';
        this.roundRect(ctx, centerX - 20, navY + 5, 40, 4, 2);
        ctx.fill();
      }

      // 图标背景圆
      if (isActive) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.2)';
        ctx.beginPath();
        ctx.arc(centerX, navY + 35, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      // 图标
      ctx.font = '26px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(btn.label, centerX, navY + 42);

      // 文字
      ctx.fillStyle = isActive ? '#FFD700' : '#B8A080';
      ctx.font = isActive ? 'bold 13px "Microsoft YaHei"' : '12px "Microsoft YaHei"';
      ctx.fillText(btn.subLabel, centerX, navY + 65);

      // 任务红点提示
      if (btn.scene === 'task' && taskManager && taskManager.hasClaimableTask()) {
        // 红点背景
        ctx.fillStyle = '#FF4444';
        ctx.beginPath();
        ctx.arc(centerX + 16, navY + 22, 9, 0, Math.PI * 2);
        ctx.fill();
        // 红点边框
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX + 16, navY + 22, 9, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 记录按钮区域
      this.navButtons.push({
        x: btnX,
        y: navY,
        width: btnWidth,
        height: navHeight,
        scene: btn.scene
      });
    });
  }

  /**
   * 渲染悬浮PK按钮（可拖拽）
   */
  renderPKButton(ctx) {
    const { width, height } = this.canvas;
    const btnSize = 56;

    // 初始化或获取PK按钮位置
    if (!pkButtonPosition) {
      pkButtonPosition = {
        x: width - btnSize - 15,
        y: height - 80 - btnSize - 15
      };
    }

    // 确保按钮在屏幕范围内
    const btnX = Math.max(5, Math.min(width - btnSize - 5, pkButtonPosition.x));
    const btnY = Math.max(65, Math.min(height - 85 - btnSize, pkButtonPosition.y));
    pkButtonPosition.x = btnX;
    pkButtonPosition.y = btnY;

    // 拖拽时的视觉效果
    const scale = this.isDraggingPK ? 1.1 : 1;
    const actualSize = btnSize * scale;
    const offsetX = (actualSize - btnSize) / 2;
    const offsetY = (actualSize - btnSize) / 2;

    // 按钮阴影
    ctx.shadowColor = this.isDraggingPK ? 'rgba(255, 100, 100, 0.8)' : 'rgba(255, 100, 100, 0.5)';
    ctx.shadowBlur = this.isDraggingPK ? 20 : 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = this.isDraggingPK ? 6 : 4;

    // 按钮背景渐变（红色系）
    const btnGradient = ctx.createLinearGradient(btnX - offsetX, btnY - offsetY, btnX - offsetX, btnY - offsetY + actualSize);
    btnGradient.addColorStop(0, '#FF6B6B');
    btnGradient.addColorStop(0.5, '#EE5A5A');
    btnGradient.addColorStop(1, '#DD4444');
    ctx.fillStyle = btnGradient;

    // 绘制圆形按钮
    ctx.beginPath();
    ctx.arc(btnX + btnSize / 2, btnY + btnSize / 2, actualSize / 2, 0, Math.PI * 2);
    ctx.fill();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;

    // 按钮边框
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = this.isDraggingPK ? 4 : 3;
    ctx.beginPath();
    ctx.arc(btnX + btnSize / 2, btnY + btnSize / 2, actualSize / 2 - 2, 0, Math.PI * 2);
    ctx.stroke();

    // PK文字
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('⚔️', btnX + btnSize / 2, btnY + btnSize / 2 - 5);
    ctx.font = 'bold 12px "Microsoft YaHei"';
    ctx.fillText('PK', btnX + btnSize / 2, btnY + btnSize / 2 + 12);

    // 记录按钮区域
    this.pkButton = {
      x: btnX,
      y: btnY,
      width: btnSize,
      height: btnSize
    };
  }

  /**
   * 检查是否应该显示PK按钮
   */
  shouldShowPKButton() {
    const currentScene = this.manager.getCurrentSceneName();
    // 在诗词、成语、家园、任务、好友页面显示PK按钮
    return ['puzzle', 'idiom', 'home', 'task', 'visit'].includes(currentScene);
  }

  /**
   * 添加按钮
   */
  addButton(config) {
    this.buttons.push({
      x: config.x,
      y: config.y,
      width: config.width,
      height: config.height,
      text: config.text,
      onClick: config.onClick,
      style: config.style || 'primary',
      disabled: config.disabled || false
    });
  }

  /**
   * 渲染所有按钮
   */
  renderButtons(ctx) {
    this.buttons.forEach(btn => {
      // 按钮阴影
      ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 4;

      // 按钮背景渐变
      let gradient;
      if (btn.disabled) {
        gradient = ctx.createLinearGradient(btn.x, btn.y, btn.x, btn.y + btn.height);
        gradient.addColorStop(0, '#A8A8A8');
        gradient.addColorStop(1, '#888888');
      } else if (btn.style === 'primary') {
        gradient = ctx.createLinearGradient(btn.x, btn.y, btn.x, btn.y + btn.height);
        gradient.addColorStop(0, '#A0522D');
        gradient.addColorStop(1, '#6B3A1A');
      } else if (btn.style === 'success') {
        gradient = ctx.createLinearGradient(btn.x, btn.y, btn.x, btn.y + btn.height);
        gradient.addColorStop(0, '#3CB371');
        gradient.addColorStop(1, '#228B22');
      } else {
        gradient = ctx.createLinearGradient(btn.x, btn.y, btn.x, btn.y + btn.height);
        gradient.addColorStop(0, '#808080');
        gradient.addColorStop(1, '#5A5A5A');
      }
      ctx.fillStyle = gradient;
      this.roundRect(ctx, btn.x, btn.y, btn.width, btn.height, 12);
      ctx.fill();

      // 重置阴影
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      // 按钮内部高光
      if (!btn.disabled) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        this.roundRect(ctx, btn.x + 2, btn.y + 2, btn.width - 4, btn.height / 2 - 2, 10);
        ctx.fill();
      }

      // 按钮边框
      if (btn.disabled) {
        ctx.strokeStyle = '#707070';
      } else if (btn.style === 'primary') {
        ctx.strokeStyle = '#4A2A10';
      } else if (btn.style === 'success') {
        ctx.strokeStyle = '#1A6B3A';
      } else {
        ctx.strokeStyle = '#404040';
      }
      ctx.lineWidth = 2;
      this.roundRect(ctx, btn.x, btn.y, btn.width, btn.height, 12);
      ctx.stroke();

      // 按钮文字阴影
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 2;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 1;

      // 按钮文字
      ctx.fillStyle = btn.disabled ? '#D0D0D0' : '#FFF';
      ctx.font = 'bold 18px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(btn.text, btn.x + btn.width / 2, btn.y + btn.height / 2 + 6);

      // 重置阴影
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
    });
  }

  /**
   * 处理触摸开始
   */
  onTouchStart(touch) {
    const { x, y } = touch;
    // 处理弹窗触摸开始
    if (uiManager.hasModal()) {
      uiManager.handleModalTouchStart(x, y);
      return;
    }

    // 检查PK按钮拖拽开始
    if (this.pkButton && this.shouldShowPKButton()) {
      const btn = this.pkButton;
      if (x >= btn.x && x <= btn.x + btn.width &&
          y >= btn.y && y <= btn.y + btn.height) {
        this.isDraggingPK = true;
        this.pkDragOffset = {
          x: x - btn.x,
          y: y - btn.y
        };
        this.pkTouchStartTime = Date.now();
        this.pkTouchMoved = false;
        this.manager.render();
        return;
      }
    }
    // 子类实现
  }

  /**
   * 处理触摸移动
   */
  onTouchMove(touch) {
    const { x, y } = touch;
    // 处理弹窗滚动
    if (uiManager.hasModal()) {
      if (uiManager.handleModalTouchMove(x, y)) {
        this.manager.render();
      }
      return;
    }

    // 处理PK按钮拖拽
    if (this.isDraggingPK && pkButtonPosition) {
      pkButtonPosition.x = x - this.pkDragOffset.x;
      pkButtonPosition.y = y - this.pkDragOffset.y;
      this.pkTouchMoved = true;
      this.manager.render();
      return;
    }
    // 子类实现
  }

  /**
   * 处理触摸结束
   */
  onTouchEnd(touch) {
    const { x, y } = touch;

    // 处理PK按钮拖拽结束
    if (this.isDraggingPK) {
      this.isDraggingPK = false;
      const touchDuration = Date.now() - this.pkTouchStartTime;

      // 如果是短按且没有移动太多，视为点击
      if (touchDuration < 300 && !this.pkTouchMoved) {
        audioManager.playClick();
        this.manager.switchTo('challenge');
      }
      this.manager.render();
      return;
    }

    // 优先处理弹窗
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(x, y);
      this.manager.render();
      return;
    }

    // 检查PK按钮点击（非拖拽情况）
    if (this.pkButton && this.shouldShowPKButton()) {
      const btn = this.pkButton;
      if (x >= btn.x && x <= btn.x + btn.width &&
          y >= btn.y && y <= btn.y + btn.height) {
        audioManager.playClick();
        this.manager.switchTo('challenge');
        return;
      }
    }

    // 检查导航栏点击
    if (this.navButtons) {
      for (const btn of this.navButtons) {
        if (x >= btn.x && x <= btn.x + btn.width &&
            y >= btn.y && y <= btn.y + btn.height) {
          if (btn.scene !== this.manager.getCurrentSceneName()) {
            audioManager.playClick();  // 播放点击音效
            this.manager.switchTo(btn.scene);
          }
          return;
        }
      }
    }

    // 检查普通按钮点击
    for (const btn of this.buttons) {
      if (!btn.disabled &&
          x >= btn.x && x <= btn.x + btn.width &&
          y >= btn.y && y <= btn.y + btn.height) {
        audioManager.playClick();  // 播放点击音效
        if (btn.onClick) {
          btn.onClick();
        }
        return;
      }
    }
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
}

module.exports = BaseScene;
