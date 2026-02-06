/**
 * HomeScene - 家园场景
 * 5x5网格地图，可建造和升级景观
 * 包含动态天气、日夜变化、粒子特效等
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const taskManager = require('../managers/TaskManager');
const uiManager = require('../managers/UIManager');
const signInManager = require('../managers/SignInManager');
const achievementManager = require('../managers/AchievementManager');
const audioManager = require('../managers/AudioManager');
const prosperityManager = require('../managers/ProsperityManager');
const homeEffectManager = require('../managers/HomeEffectManager');

class HomeScene extends BaseScene {
  constructor() {
    super();
    this.gridSize = 5;
    this.cellSize = 0;
    this.gridStartX = 0;
    this.gridStartY = 0;
    this.selectedCell = null;
    this.showBuildPanel = false;
    this.showUpgradePanel = false;
    this.buildPanelItems = [];
    this.currentCategory = 'all';  // 当前选中的分类
    this.quickButtons = [];  // 快捷按钮

    // 动画相关
    this.lastUpdateTime = Date.now();
    this.cellAnimations = {};  // 格子动画状态
    this.tapEffects = [];      // 点击特效
  }

  onEnter(params) {
    super.onEnter(params);
    this.calculateGridLayout();
    this.showBuildPanel = false;
    this.showUpgradePanel = false;
    this.selectedCell = null;
    this.lastUpdateTime = Date.now();

    // 初始化格子动画
    this.initCellAnimations();

    // 随机生成可点击动物
    this.scheduleAnimalSpawn();
  }

  onLeave() {
    super.onLeave();
    // 清除定时器
    if (this.animalSpawnTimer) {
      clearTimeout(this.animalSpawnTimer);
    }
  }

  /**
   * 初始化格子动画状态
   */
  initCellAnimations() {
    const homeMap = dataManager.getHomeMap();
    this.cellAnimations = {};

    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        if (homeMap[row][col] !== 0) {
          this.cellAnimations[`${row}-${col}`] = {
            glowPhase: Math.random() * Math.PI * 2,
            bouncePhase: Math.random() * Math.PI * 2,
            scale: 1
          };
        }
      }
    }
  }

  /**
   * 定时生成可点击动物
   */
  scheduleAnimalSpawn() {
    const spawnAnimal = () => {
      if (this.manager && this.manager.currentScene === this) {
        const gridBounds = {
          x: this.gridStartX,
          y: this.gridStartY,
          width: this.cellSize * this.gridSize,
          height: this.cellSize * this.gridSize
        };
        homeEffectManager.spawnClickableAnimal(this.canvas, gridBounds);
        this.manager.render();
      }

      // 随机间隔再次生成
      this.animalSpawnTimer = setTimeout(spawnAnimal, 10000 + Math.random() * 20000);
    };

    // 首次延迟生成
    this.animalSpawnTimer = setTimeout(spawnAnimal, 5000 + Math.random() * 10000);
  }

  calculateGridLayout() {
    const { width, height } = this.canvas;
    const availableHeight = height - 60 - 80 - 40;
    const availableWidth = width - 40;

    this.cellSize = Math.min(availableWidth / this.gridSize, availableHeight / this.gridSize);
    this.gridStartX = (width - this.cellSize * this.gridSize) / 2;
    this.gridStartY = 80 + (availableHeight - this.cellSize * this.gridSize) / 2;
  }

  /**
   * 更新动画
   */
  update(dt) {
    // 更新环境特效
    homeEffectManager.update(dt, this.canvas);

    // 更新格子动画
    for (const key in this.cellAnimations) {
      const anim = this.cellAnimations[key];
      anim.glowPhase += dt * 1.5;
      anim.bouncePhase += dt * 2;
    }

    // 更新点击特效
    this.tapEffects = this.tapEffects.filter(effect => {
      effect.progress += dt / effect.duration;
      return effect.progress < 1;
    });
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 计算dt
    const now = Date.now();
    const dt = (now - this.lastUpdateTime) / 1000;
    this.lastUpdateTime = now;

    // 更新动画
    this.update(dt);

    // 渲染动态背景（天空+日夜变化）
    homeEffectManager.renderBackground(ctx, this.canvas);

    // 渲染云朵
    homeEffectManager.renderClouds(ctx);

    // 渲染季节粒子（花瓣/落叶）
    homeEffectManager.renderSeasonParticles(ctx);

    // 渲染小动物（鸟、蝴蝶）
    homeEffectManager.renderAnimals(ctx);

    // 渲染顶部资源栏
    this.renderResourceBar(ctx);

    // 标题区域背景（毛玻璃效果）
    this.renderTitleArea(ctx, width);

    // 渲染快捷功能按钮
    this.renderQuickButtons(ctx);

    // 渲染网格（带光效）
    this.renderGrid(ctx);

    // 渲染可点击动物
    homeEffectManager.renderClickableAnimals(ctx);

    // 渲染建造/升级特效
    homeEffectManager.renderBuildEffects(ctx);
    homeEffectManager.renderUpgradeEffects(ctx);

    // 渲染天气效果（雨/雪在最上层）
    homeEffectManager.renderWeather(ctx, this.canvas);

    // 渲染萤火虫（夜晚）
    if (homeEffectManager.timeOfDay === 'night' || homeEffectManager.timeOfDay === 'dusk') {
      homeEffectManager.renderFireflies(ctx);
    }

    // 渲染底部导航栏
    this.renderNavBar(ctx);

    // 渲染悬浮PK按钮（使用父类方法，支持拖拽）
    if (this.shouldShowPKButton()) {
      this.renderPKButton(ctx);
    }

    // 渲染建造面板
    if (this.showBuildPanel) {
      this.renderBuildPanel(ctx);
    }

    // 渲染升级面板
    if (this.showUpgradePanel) {
      this.renderUpgradePanel(ctx);
    }

    // 渲染弹窗
    uiManager.renderModal(ctx);
  }

  /**
   * 渲染标题区域（带环境信息）
   */
  renderTitleArea(ctx, width) {
    // 毛玻璃背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    this.roundRect(ctx, 20, 68, width - 40, 58, 12);
    ctx.fill();

    // 边框装饰
    ctx.strokeStyle = 'rgba(200, 180, 150, 0.5)';
    ctx.lineWidth = 1.5;
    this.roundRect(ctx, 20, 68, width - 40, 58, 12);
    ctx.stroke();

    // 标题
    ctx.fillStyle = '#4A6B3A';
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🏡 我的家园', width / 2, 92);

    // 繁荣度和诗笺
    const prosperity = dataManager.calculateProsperity();
    const poetryNote = dataManager.getPoetryNote();
    ctx.font = '12px "Microsoft YaHei"';
    ctx.fillStyle = '#5D7A4A';
    ctx.fillText(`🌟 繁荣度: ${prosperity}  |  📋 诗笺: ${poetryNote}`, width / 2, 110);

    // 环境信息（右上角小字）
    ctx.font = '10px "Microsoft YaHei"';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#888';
    const envInfo = `${homeEffectManager.getTimeDescription()} · ${homeEffectManager.getWeatherDescription()}`;
    ctx.fillText(envInfo, width - 30, 82);
    ctx.textAlign = 'center';

    // 帮助按钮
    this.helpBtnRect = {
      x: width - 55,
      y: 90,
      width: 32,
      height: 32
    };

    // 帮助按钮背景渐变
    const helpBtnGradient = ctx.createLinearGradient(
      this.helpBtnRect.x, this.helpBtnRect.y,
      this.helpBtnRect.x, this.helpBtnRect.y + 32
    );
    helpBtnGradient.addColorStop(0, '#64B5F6');
    helpBtnGradient.addColorStop(1, '#1E88E5');
    ctx.fillStyle = helpBtnGradient;
    this.roundRect(ctx, this.helpBtnRect.x, this.helpBtnRect.y, 32, 32, 16);
    ctx.fill();

    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('?', this.helpBtnRect.x + 16, this.helpBtnRect.y + 22);
  }

  /**
   * 渲染快捷功能按钮
   */
  renderQuickButtons(ctx) {
    const { width } = this.canvas;
    this.quickButtons = [];

    const buttons = [
      { id: 'signin', emoji: '📅', label: '签到', scene: 'signin', hasRedDot: !signInManager.hasSignedInToday() },
      { id: 'milestone', emoji: '🏆', label: '里程碑', scene: 'milestone', hasRedDot: prosperityManager.getClaimableCount() > 0 },
      { id: 'achievement', emoji: '🎖️', label: '成就', scene: 'achievement', hasRedDot: achievementManager.getClaimableCount() > 0 },
      { id: 'collection', emoji: '📖', label: '图鉴', scene: 'collection', hasRedDot: false },
      { id: 'settings', emoji: '⚙️', label: '设置', scene: 'settings', hasRedDot: false }
    ];

    const btnSize = 46;
    const btnGap = 8;
    const totalWidth = buttons.length * btnSize + (buttons.length - 1) * btnGap;
    const startX = (width - totalWidth) / 2;
    const btnY = this.gridStartY + this.cellSize * this.gridSize + 18;

    buttons.forEach((btn, index) => {
      const btnX = startX + index * (btnSize + btnGap);

      // 按钮背景
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnSize);
      btnGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      btnGradient.addColorStop(1, 'rgba(245, 240, 230, 0.9)');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnSize, btnSize, 12);
      ctx.fill();

      // 边框
      ctx.strokeStyle = '#D4A574';
      ctx.lineWidth = 1.5;
      this.roundRect(ctx, btnX, btnY, btnSize, btnSize, 12);
      ctx.stroke();

      // 图标
      ctx.font = '22px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(btn.emoji, btnX + btnSize / 2, btnY + 28);

      // 标签
      ctx.font = '10px "Microsoft YaHei"';
      ctx.fillStyle = '#666';
      ctx.fillText(btn.label, btnX + btnSize / 2, btnY + 44);

      // 红点提示
      if (btn.hasRedDot) {
        ctx.fillStyle = '#FF4444';
        ctx.beginPath();
        ctx.arc(btnX + btnSize - 8, btnY + 10, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(btnX + btnSize - 8, btnY + 10, 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 记录按钮区域
      this.quickButtons.push({
        x: btnX,
        y: btnY,
        width: btnSize,
        height: btnSize,
        scene: btn.scene
      });
    });
  }

  renderGrid(ctx) {
    const homeMap = dataManager.getHomeMap();

    // 网格整体背景（半透明毛玻璃效果）
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    this.roundRect(ctx, this.gridStartX - 10, this.gridStartY - 10,
                   this.cellSize * this.gridSize + 20, this.cellSize * this.gridSize + 20, 18);
    ctx.fill();

    // 网格边框装饰
    ctx.strokeStyle = 'rgba(180, 160, 130, 0.4)';
    ctx.lineWidth = 2;
    this.roundRect(ctx, this.gridStartX - 10, this.gridStartY - 10,
                   this.cellSize * this.gridSize + 20, this.cellSize * this.gridSize + 20, 18);
    ctx.stroke();

    // 中国风角落装饰
    this.renderCornerDecorations(ctx);

    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        const x = this.gridStartX + col * this.cellSize;
        const y = this.gridStartY + row * this.cellSize;
        const itemId = homeMap[row][col];
        const animKey = `${row}-${col}`;
        const anim = this.cellAnimations[animKey];

        // 格子阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        // 格子背景渐变
        let cellGradient;
        if (this.selectedCell && this.selectedCell.row === row && this.selectedCell.col === col) {
          cellGradient = ctx.createLinearGradient(x, y, x, y + this.cellSize);
          cellGradient.addColorStop(0, '#B8E8B8');
          cellGradient.addColorStop(1, '#98D898');
        } else if (itemId === 0) {
          cellGradient = ctx.createLinearGradient(x, y, x, y + this.cellSize);
          cellGradient.addColorStop(0, 'rgba(250, 250, 245, 0.8)');
          cellGradient.addColorStop(1, 'rgba(240, 239, 232, 0.8)');
        } else {
          cellGradient = ctx.createLinearGradient(x, y, x, y + this.cellSize);
          cellGradient.addColorStop(0, 'rgba(232, 245, 224, 0.9)');
          cellGradient.addColorStop(1, 'rgba(208, 232, 200, 0.9)');
        }
        ctx.fillStyle = cellGradient;
        this.roundRect(ctx, x + 3, y + 3, this.cellSize - 6, this.cellSize - 6, 10);
        ctx.fill();

        // 重置阴影
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // 格子边框
        ctx.strokeStyle = itemId === 0 ? 'rgba(200, 200, 184, 0.6)' : 'rgba(140, 184, 120, 0.8)';
        ctx.lineWidth = 1.5;
        this.roundRect(ctx, x + 3, y + 3, this.cellSize - 6, this.cellSize - 6, 10);
        ctx.stroke();

        if (itemId !== 0) {
          const item = dataManager.getSceneItemById(itemId);
          if (item) {
            // 获取当前等级的emoji
            const emoji = dataManager.getItemEmoji(row, col);
            const level = dataManager.getItemLevel(row, col);

            // 呼吸光效
            if (anim) {
              const glowIntensity = Math.sin(anim.glowPhase) * 0.3 + 0.4;
              const glowSize = this.cellSize * 0.4;

              const glowGradient = ctx.createRadialGradient(
                x + this.cellSize / 2, y + this.cellSize / 2, 0,
                x + this.cellSize / 2, y + this.cellSize / 2, glowSize
              );
              glowGradient.addColorStop(0, `rgba(255, 215, 0, ${glowIntensity * 0.4})`);
              glowGradient.addColorStop(0.5, `rgba(255, 200, 100, ${glowIntensity * 0.2})`);
              glowGradient.addColorStop(1, 'rgba(255, 180, 50, 0)');

              ctx.fillStyle = glowGradient;
              ctx.beginPath();
              ctx.arc(x + this.cellSize / 2, y + this.cellSize / 2, glowSize, 0, Math.PI * 2);
              ctx.fill();
            }

            // 景观图标（带轻微弹跳动画）
            const bounce = anim ? Math.sin(anim.bouncePhase) * 2 : 0;

            ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
            ctx.shadowBlur = 3;
            ctx.shadowOffsetX = 1;
            ctx.shadowOffsetY = 1;
            ctx.font = '28px "Microsoft YaHei"';
            ctx.textAlign = 'center';
            ctx.fillText(emoji, x + this.cellSize / 2, y + this.cellSize / 2 + 2 + bounce);
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;

            // 景观名称背景
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            const nameWidth = ctx.measureText(item.name).width + 8;
            this.roundRect(ctx, x + this.cellSize / 2 - nameWidth / 2, y + this.cellSize - 20, nameWidth, 15, 4);
            ctx.fill();

            // 景观名称
            ctx.font = '10px "Microsoft YaHei"';
            ctx.fillStyle = '#4A6B3A';
            ctx.fillText(item.name, x + this.cellSize / 2, y + this.cellSize - 9);

            // 等级标识（带光效）
            if (level > 1) {
              // 等级背景
              const lvGradient = ctx.createLinearGradient(x + this.cellSize - 26, y + 6, x + this.cellSize - 26, y + 18);
              lvGradient.addColorStop(0, '#FFD700');
              lvGradient.addColorStop(1, '#FFA500');
              ctx.fillStyle = lvGradient;
              this.roundRect(ctx, x + this.cellSize - 26, y + 6, 22, 12, 4);
              ctx.fill();

              ctx.fillStyle = '#8B4513';
              ctx.font = 'bold 8px "Microsoft YaHei"';
              ctx.fillText(`Lv${level}`, x + this.cellSize - 15, y + 15);
            }
          }
        } else {
          // 空地显示"+"（更美观的设计）
          const plusGlow = Math.sin(homeEffectManager.animTime * 2) * 0.2 + 0.4;

          ctx.fillStyle = `rgba(160, 160, 140, ${plusGlow})`;
          ctx.beginPath();
          ctx.arc(x + this.cellSize / 2, y + this.cellSize / 2, 16, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = 'bold 22px "Microsoft YaHei"';
          ctx.fillStyle = 'rgba(100, 100, 80, 0.7)';
          ctx.textAlign = 'center';
          ctx.fillText('+', x + this.cellSize / 2, y + this.cellSize / 2 + 8);
        }
      }
    }
  }

  /**
   * 渲染中国风角落装饰
   */
  renderCornerDecorations(ctx) {
    const corners = [
      { x: this.gridStartX - 8, y: this.gridStartY - 8, rotate: 0 },
      { x: this.gridStartX + this.cellSize * this.gridSize + 8, y: this.gridStartY - 8, rotate: Math.PI / 2 },
      { x: this.gridStartX + this.cellSize * this.gridSize + 8, y: this.gridStartY + this.cellSize * this.gridSize + 8, rotate: Math.PI },
      { x: this.gridStartX - 8, y: this.gridStartY + this.cellSize * this.gridSize + 8, rotate: -Math.PI / 2 }
    ];

    ctx.strokeStyle = 'rgba(180, 140, 100, 0.5)';
    ctx.lineWidth = 2;

    corners.forEach(corner => {
      ctx.save();
      ctx.translate(corner.x, corner.y);
      ctx.rotate(corner.rotate);

      // 绘制角落装饰
      ctx.beginPath();
      ctx.moveTo(0, 15);
      ctx.lineTo(0, 0);
      ctx.lineTo(15, 0);
      ctx.stroke();

      // 小圆点装饰
      ctx.fillStyle = 'rgba(180, 140, 100, 0.5)';
      ctx.beginPath();
      ctx.arc(3, 3, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });
  }

  renderBuildPanel(ctx) {
    const { width, height } = this.canvas;

    // 半透明背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, width, height);

    // 面板
    const panelWidth = width * 0.92;
    const panelHeight = 420;
    const panelX = (width - panelWidth) / 2;
    const panelY = (height - panelHeight) / 2;

    // 面板阴影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;

    // 面板背景渐变
    const panelGradient = ctx.createLinearGradient(panelX, panelY, panelX, panelY + panelHeight);
    panelGradient.addColorStop(0, '#FFFEF8');
    panelGradient.addColorStop(1, '#F5F0E6');
    ctx.fillStyle = panelGradient;
    this.roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 20);
    ctx.fill();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;

    // 面板边框
    ctx.strokeStyle = '#C4A484';
    ctx.lineWidth = 3;
    this.roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 20);
    ctx.stroke();

    // 顶部装饰条
    const headerGradient = ctx.createLinearGradient(panelX, panelY, panelX + panelWidth, panelY);
    headerGradient.addColorStop(0, '#8BC34A');
    headerGradient.addColorStop(0.5, '#4CAF50');
    headerGradient.addColorStop(1, '#8BC34A');
    ctx.fillStyle = headerGradient;
    ctx.beginPath();
    ctx.moveTo(panelX + 20, panelY);
    ctx.lineTo(panelX + panelWidth - 20, panelY);
    ctx.quadraticCurveTo(panelX + panelWidth, panelY, panelX + panelWidth, panelY + 8);
    ctx.lineTo(panelX + panelWidth, panelY + 8);
    ctx.lineTo(panelX, panelY + 8);
    ctx.lineTo(panelX, panelY + 8);
    ctx.quadraticCurveTo(panelX, panelY, panelX + 20, panelY);
    ctx.fill();

    // 标题
    ctx.fillStyle = '#4A6B3A';
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🏗️ 选择要建造的景观', width / 2, panelY + 38);

    // 关闭按钮
    this.closeBtnRect = {
      x: panelX + panelWidth - 45,
      y: panelY + 12,
      width: 32,
      height: 32
    };

    // 关闭按钮渐变
    const closeBtnGradient = ctx.createLinearGradient(
      this.closeBtnRect.x, this.closeBtnRect.y,
      this.closeBtnRect.x, this.closeBtnRect.y + 32
    );
    closeBtnGradient.addColorStop(0, '#FF6B6B');
    closeBtnGradient.addColorStop(1, '#D9534F');
    ctx.fillStyle = closeBtnGradient;
    this.roundRect(ctx, this.closeBtnRect.x, this.closeBtnRect.y, 32, 32, 8);
    ctx.fill();

    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.fillText('×', this.closeBtnRect.x + 16, this.closeBtnRect.y + 24);

    // 分类标签
    const categories = [
      { id: 'all', name: '全部', emoji: '📦' },
      { id: 'garden', name: '花园', emoji: '🌸' },
      { id: 'building', name: '建筑', emoji: '🏛️' },
      { id: 'landscape', name: '山水', emoji: '⛰️' },
      { id: 'decoration', name: '装饰', emoji: '🎋' }
    ];

    this.categoryTabs = [];
    const tabWidth = (panelWidth - 30) / categories.length;
    const tabY = panelY + 55;

    categories.forEach((cat, index) => {
      const tabX = panelX + 15 + index * tabWidth;
      const isActive = this.currentCategory === cat.id;

      // 标签背景
      if (isActive) {
        const activeGradient = ctx.createLinearGradient(tabX, tabY, tabX, tabY + 32);
        activeGradient.addColorStop(0, '#4CAF50');
        activeGradient.addColorStop(1, '#388E3C');
        ctx.fillStyle = activeGradient;
      } else {
        ctx.fillStyle = '#E8E0D0';
      }
      this.roundRect(ctx, tabX, tabY, tabWidth - 5, 32, 8);
      ctx.fill();

      // 标签文字
      ctx.fillStyle = isActive ? '#FFF' : '#666';
      ctx.font = isActive ? 'bold 12px "Microsoft YaHei"' : '12px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(`${cat.emoji} ${cat.name}`, tabX + (tabWidth - 5) / 2, tabY + 22);

      this.categoryTabs.push({
        x: tabX, y: tabY, width: tabWidth - 5, height: 32, id: cat.id
      });
    });

    // 获取已解锁的景观
    let unlockedItems = dataManager.getUnlockedSceneItems();
    if (this.currentCategory !== 'all') {
      unlockedItems = unlockedItems.filter(item => item.category === this.currentCategory);
    }

    this.buildPanelItems = [];
    const listStartY = panelY + 100;
    const itemHeight = 68;
    const maxVisible = 4;

    if (unlockedItems.length === 0) {
      // 空状态
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      this.roundRect(ctx, panelX + 20, listStartY + 30, panelWidth - 40, 100, 10);
      ctx.fill();

      ctx.fillStyle = '#888';
      ctx.font = '16px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('📭 暂无可建造的景观', width / 2, listStartY + 70);
      ctx.font = '14px "Microsoft YaHei"';
      ctx.fillStyle = '#AAA';
      ctx.fillText('完成答题解锁更多景观！', width / 2, listStartY + 100);
    } else {
      const resources = dataManager.getResources();

      unlockedItems.slice(0, maxVisible + 1).forEach((item, index) => {
        const itemY = listStartY + index * itemHeight;
        const canAfford = dataManager.checkResources(item.cost);
        const itemCount = dataManager.getItemCount(item.id);  // 获取库存数量

        // 物品背景渐变
        let itemGradient;
        if (canAfford) {
          itemGradient = ctx.createLinearGradient(panelX + 15, itemY, panelX + 15, itemY + itemHeight - 8);
          itemGradient.addColorStop(0, '#F0FAF0');
          itemGradient.addColorStop(1, '#E0F5E0');
        } else {
          itemGradient = ctx.createLinearGradient(panelX + 15, itemY, panelX + 15, itemY + itemHeight - 8);
          itemGradient.addColorStop(0, '#FAF0F0');
          itemGradient.addColorStop(1, '#F5E0E0');
        }
        ctx.fillStyle = itemGradient;
        this.roundRect(ctx, panelX + 15, itemY, panelWidth - 30, itemHeight - 8, 10);
        ctx.fill();

        // 物品边框
        ctx.strokeStyle = canAfford ? '#81C784' : '#E57373';
        ctx.lineWidth = 2;
        this.roundRect(ctx, panelX + 15, itemY, panelWidth - 30, itemHeight - 8, 10);
        ctx.stroke();

        // 景观图标背景
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(panelX + 42, itemY + 30, 20, 0, Math.PI * 2);
        ctx.fill();

        // 景观图标
        ctx.font = '26px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText(item.emoji || '🏠', panelX + 42, itemY + 38);

        // 库存数量角标
        ctx.fillStyle = '#FF9800';
        ctx.beginPath();
        ctx.arc(panelX + 55, itemY + 15, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 10px "Microsoft YaHei"';
        ctx.fillText(`×${itemCount}`, panelX + 55, itemY + 19);

        // 景观名称
        ctx.fillStyle = '#4A6B3A';
        ctx.font = 'bold 16px "Microsoft YaHei"';
        ctx.textAlign = 'left';
        ctx.fillText(item.name, panelX + 72, itemY + 25);

        // 消耗资源
        ctx.font = '12px "Microsoft YaHei"';
        ctx.fillStyle = '#666';
        ctx.fillText(`🪵 ${item.cost.wood}  📜 ${item.cost.poetryPoint}  🌟 繁荣+${item.prosperity}`, panelX + 72, itemY + 48);

        // 建造按钮
        const btnX = panelX + panelWidth - 85;
        const btnY = itemY + 14;
        const btnW = 60;
        const btnH = 36;

        // 按钮渐变
        let btnGradient;
        if (canAfford) {
          btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
          btnGradient.addColorStop(0, '#66BB6A');
          btnGradient.addColorStop(1, '#43A047');
        } else {
          btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
          btnGradient.addColorStop(0, '#BDBDBD');
          btnGradient.addColorStop(1, '#9E9E9E');
        }
        ctx.fillStyle = btnGradient;
        this.roundRect(ctx, btnX, btnY, btnW, btnH, 8);
        ctx.fill();

        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 14px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText('建造', btnX + btnW / 2, btnY + 24);

        this.buildPanelItems.push({
          x: btnX, y: btnY, width: btnW, height: btnH,
          item: item, canAfford: canAfford
        });
      });

      // 显示更多提示
      if (unlockedItems.length > maxVisible + 1) {
        ctx.fillStyle = '#999';
        ctx.font = '12px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText(`还有 ${unlockedItems.length - maxVisible - 1} 个景观...`, width / 2, listStartY + (maxVisible + 1) * itemHeight + 10);
      }
    }
  }

  renderUpgradePanel(ctx) {
    const { width, height } = this.canvas;
    const { row, col } = this.selectedCell;

    const itemId = dataManager.getMapCell(row, col);
    const item = dataManager.getSceneItemById(itemId);
    const upgradeInfo = dataManager.getUpgradeInfo(row, col);

    if (!item || !upgradeInfo) return;

    // 半透明背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, width, height);

    // 面板
    const panelWidth = width * 0.85;
    const panelHeight = 340;
    const panelX = (width - panelWidth) / 2;
    const panelY = (height - panelHeight) / 2;

    // 面板阴影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;

    // 面板背景渐变
    const panelGradient = ctx.createLinearGradient(panelX, panelY, panelX, panelY + panelHeight);
    panelGradient.addColorStop(0, '#FFFEF8');
    panelGradient.addColorStop(1, '#F5F0E6');
    ctx.fillStyle = panelGradient;
    this.roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 20);
    ctx.fill();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;

    // 面板边框
    ctx.strokeStyle = '#C4A484';
    ctx.lineWidth = 3;
    this.roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 20);
    ctx.stroke();

    // 顶部装饰条
    const headerGradient = ctx.createLinearGradient(panelX, panelY, panelX + panelWidth, panelY);
    headerGradient.addColorStop(0, '#FFB74D');
    headerGradient.addColorStop(0.5, '#FF9800');
    headerGradient.addColorStop(1, '#FFB74D');
    ctx.fillStyle = headerGradient;
    ctx.beginPath();
    ctx.moveTo(panelX + 20, panelY);
    ctx.lineTo(panelX + panelWidth - 20, panelY);
    ctx.quadraticCurveTo(panelX + panelWidth, panelY, panelX + panelWidth, panelY + 8);
    ctx.lineTo(panelX + panelWidth, panelY + 8);
    ctx.lineTo(panelX, panelY + 8);
    ctx.lineTo(panelX, panelY + 8);
    ctx.quadraticCurveTo(panelX, panelY, panelX + 20, panelY);
    ctx.fill();

    // 关闭按钮
    this.closeBtnRect = {
      x: panelX + panelWidth - 45,
      y: panelY + 12,
      width: 32,
      height: 32
    };

    const closeBtnGradient = ctx.createLinearGradient(
      this.closeBtnRect.x, this.closeBtnRect.y,
      this.closeBtnRect.x, this.closeBtnRect.y + 32
    );
    closeBtnGradient.addColorStop(0, '#FF6B6B');
    closeBtnGradient.addColorStop(1, '#D9534F');
    ctx.fillStyle = closeBtnGradient;
    this.roundRect(ctx, this.closeBtnRect.x, this.closeBtnRect.y, 32, 32, 8);
    ctx.fill();

    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('×', this.closeBtnRect.x + 16, this.closeBtnRect.y + 24);

    // 景观图标背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.beginPath();
    ctx.arc(width / 2, panelY + 70, 35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFB74D';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(width / 2, panelY + 70, 35, 0, Math.PI * 2);
    ctx.stroke();

    // 景观信息
    const emoji = dataManager.getItemEmoji(row, col);
    ctx.font = '42px "Microsoft YaHei"';
    ctx.fillText(emoji, width / 2, panelY + 82);

    ctx.fillStyle = '#5D3A1A';
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.fillText(item.name, width / 2, panelY + 125);

    ctx.font = '13px "Microsoft YaHei"';
    ctx.fillStyle = '#888';
    ctx.fillText(item.description, width / 2, panelY + 148);

    // 等级信息卡片
    ctx.fillStyle = 'rgba(255, 152, 0, 0.1)';
    this.roundRect(ctx, panelX + 20, panelY + 165, panelWidth - 40, 40, 10);
    ctx.fill();

    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.fillStyle = '#E65100';
    ctx.fillText(`⭐ 当前等级: Lv.${upgradeInfo.currentLevel} / ${upgradeInfo.maxLevel}`, width / 2, panelY + 192);

    // 升级信息
    if (upgradeInfo.canUpgrade) {
      const next = upgradeInfo.nextUpgrade;
      const canAfford = dataManager.checkResources(next.cost);

      // 升级详情卡片
      ctx.fillStyle = canAfford ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)';
      this.roundRect(ctx, panelX + 20, panelY + 215, panelWidth - 40, 70, 10);
      ctx.fill();

      ctx.fillStyle = '#444';
      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.fillText(`升级到 Lv.${next.level}`, width / 2, panelY + 238);

      ctx.font = '13px "Microsoft YaHei"';
      ctx.fillStyle = '#666';
      ctx.fillText(`消耗: 📋 ${next.cost.poetryNote || 0}  🪵 ${next.cost.wood || 0}`, width / 2, panelY + 260);
      ctx.fillText(`繁荣度: ${this.getCurrentProsperity(row, col)} → ${next.prosperity} ⬆️`, width / 2, panelY + 280);

      // 升级按钮
      const btnX = width / 2 - 65;
      const btnY = panelY + 295;
      const btnW = 130;
      const btnH = 42;

      this.upgradeBtn = { x: btnX, y: btnY, width: btnW, height: btnH, canAfford };

      // 按钮阴影
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 3;

      // 按钮渐变
      let btnGradient;
      if (canAfford) {
        btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
        btnGradient.addColorStop(0, '#FFB74D');
        btnGradient.addColorStop(1, '#FF9800');
      } else {
        btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
        btnGradient.addColorStop(0, '#BDBDBD');
        btnGradient.addColorStop(1, '#9E9E9E');
      }
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 12);
      ctx.fill();

      // 重置阴影
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 16px "Microsoft YaHei"';
      ctx.fillText('⬆️ 升级', btnX + btnW / 2, btnY + 28);
    } else {
      // 已达最高等级
      ctx.fillStyle = 'rgba(76, 175, 80, 0.15)';
      this.roundRect(ctx, panelX + 30, panelY + 220, panelWidth - 60, 60, 12);
      ctx.fill();

      ctx.fillStyle = '#4CAF50';
      ctx.font = 'bold 18px "Microsoft YaHei"';
      ctx.fillText('🎉 已达最高等级！', width / 2, panelY + 258);
      this.upgradeBtn = null;
    }
  }

  getCurrentProsperity(row, col) {
    const itemId = dataManager.getMapCell(row, col);
    const item = dataManager.getSceneItemById(itemId);
    const level = dataManager.getItemLevel(row, col);

    if (level > 1 && item.upgrades) {
      const upgrade = item.upgrades.find(u => u.level === level);
      return upgrade ? upgrade.prosperity : item.prosperity;
    }
    return item.prosperity;
  }

  onTouchEnd(touch) {
    const { x, y } = touch;

    // 优先处理弹窗
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(x, y);
      this.manager.render();
      return;
    }

    // 检查可点击动物
    const animalReward = homeEffectManager.checkAnimalClick(x, y);
    if (animalReward) {
      audioManager.playReward();
      // 添加奖励
      dataManager.addResources(animalReward);
      // 播放点击特效
      homeEffectManager.playTapEffect(x, y);
      uiManager.showSuccess('🎁 捕获成功！', `获得 🪵${animalReward.wood} 📜${animalReward.poetryPoint}`);
      this.manager.render();
      return;
    }

    // 帮助按钮点击
    if (this.helpBtnRect &&
        x >= this.helpBtnRect.x && x <= this.helpBtnRect.x + this.helpBtnRect.width &&
        y >= this.helpBtnRect.y && y <= this.helpBtnRect.y + this.helpBtnRect.height) {
      this.showHelpGuide();
      return;
    }

    // 快捷按钮点击
    if (this.quickButtons) {
      for (const btn of this.quickButtons) {
        if (x >= btn.x && x <= btn.x + btn.width &&
            y >= btn.y && y <= btn.y + btn.height) {
          this.manager.switchTo(btn.scene);
          return;
        }
      }
    }

    // 处理升级面板
    if (this.showUpgradePanel) {
      // 关闭按钮
      if (this.closeBtnRect &&
          x >= this.closeBtnRect.x && x <= this.closeBtnRect.x + this.closeBtnRect.width &&
          y >= this.closeBtnRect.y && y <= this.closeBtnRect.y + this.closeBtnRect.height) {
        this.showUpgradePanel = false;
        this.selectedCell = null;
        this.manager.render();
        return;
      }

      // 升级按钮
      if (this.upgradeBtn &&
          x >= this.upgradeBtn.x && x <= this.upgradeBtn.x + this.upgradeBtn.width &&
          y >= this.upgradeBtn.y && y <= this.upgradeBtn.y + this.upgradeBtn.height) {
        if (this.upgradeBtn.canAfford) {
          this.doUpgrade();
        } else {
          uiManager.showAlert('资源不足！\n需要更多诗笺和木材。');
          this.manager.render();
        }
        return;
      }
      return;
    }

    // 处理建造面板
    if (this.showBuildPanel) {
      // 关闭按钮
      if (this.closeBtnRect &&
          x >= this.closeBtnRect.x && x <= this.closeBtnRect.x + this.closeBtnRect.width &&
          y >= this.closeBtnRect.y && y <= this.closeBtnRect.y + this.closeBtnRect.height) {
        this.showBuildPanel = false;
        this.selectedCell = null;
        this.manager.render();
        return;
      }

      // 分类标签
      if (this.categoryTabs) {
        for (const tab of this.categoryTabs) {
          if (x >= tab.x && x <= tab.x + tab.width &&
              y >= tab.y && y <= tab.y + tab.height) {
            this.currentCategory = tab.id;
            this.manager.render();
            return;
          }
        }
      }

      // 建造按钮
      for (const btn of this.buildPanelItems) {
        if (x >= btn.x && x <= btn.x + btn.width &&
            y >= btn.y && y <= btn.y + btn.height) {
          if (btn.canAfford) {
            this.confirmBuild(btn.item);
          } else {
            uiManager.showAlert('资源不足！\n请完成更多答题获取资源。');
            this.manager.render();
          }
          return;
        }
      }
      return;
    }

    // 检查网格点击
    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        const cellX = this.gridStartX + col * this.cellSize;
        const cellY = this.gridStartY + row * this.cellSize;

        if (x >= cellX && x <= cellX + this.cellSize &&
            y >= cellY && y <= cellY + this.cellSize) {
          // 播放点击特效
          homeEffectManager.playTapEffect(cellX + this.cellSize / 2, cellY + this.cellSize / 2);
          this.onCellClick(row, col);
          return;
        }
      }
    }

    // 调用父类处理导航栏
    super.onTouchEnd(touch);
  }

  onCellClick(row, col) {
    const itemId = dataManager.getMapCell(row, col);

    if (itemId === 0) {
      // 空地，显示建造面板
      this.selectedCell = { row, col };
      this.showBuildPanel = true;
      this.currentCategory = 'all';
    } else {
      // 已有建筑，显示升级面板
      this.selectedCell = { row, col };
      this.showUpgradePanel = true;
    }
    this.manager.render();
  }

  confirmBuild(item) {
    const itemCount = dataManager.getItemCount(item.id);
    uiManager.showConfirm(
      '确认建造',
      `是否花费 🪵${item.cost.wood} 📜${item.cost.poetryPoint}\n建造【${item.name}】？\n\n当前库存: ${itemCount} 个`,
      () => {
        const success = dataManager.buildSceneItem(
          this.selectedCell.row,
          this.selectedCell.col,
          item.id
        );

        if (success) {
          // 播放建造音效
          audioManager.playBuild();

          // 播放建造特效
          const cellX = this.gridStartX + this.selectedCell.col * this.cellSize + this.cellSize / 2;
          const cellY = this.gridStartY + this.selectedCell.row * this.cellSize + this.cellSize / 2;
          homeEffectManager.playBuildEffect(cellX, cellY, this.cellSize * 0.6);

          // 初始化新格子的动画
          const animKey = `${this.selectedCell.row}-${this.selectedCell.col}`;
          this.cellAnimations[animKey] = {
            glowPhase: 0,
            bouncePhase: 0,
            scale: 1
          };

          // 通知任务系统
          taskManager.onBuildComplete();

          const remainCount = dataManager.getItemCount(item.id);
          this.showBuildPanel = false;
          this.selectedCell = null;
          uiManager.showSuccess('建造成功！', `${item.emoji} ${item.name}\n已放置到你的家园中！\n繁荣度 +${item.prosperity}\n\n剩余库存: ${remainCount} 个`);
        } else {
          uiManager.showAlert('建造失败！');
        }
        this.manager.render();
      },
      () => {
        this.manager.render();
      }
    );
    this.manager.render();
  }

  doUpgrade() {
    const { row, col } = this.selectedCell;
    const itemId = dataManager.getMapCell(row, col);
    const item = dataManager.getSceneItemById(itemId);

    const result = dataManager.upgradeSceneItem(row, col);
    if (result) {
      // 播放升级音效
      audioManager.playLevelUp();

      // 播放升级特效
      const cellX = this.gridStartX + col * this.cellSize + this.cellSize / 2;
      const cellY = this.gridStartY + row * this.cellSize + this.cellSize / 2;
      homeEffectManager.playUpgradeEffect(cellX, cellY, this.cellSize * 0.7);

      // 通知任务系统
      taskManager.onUpgradeComplete();

      uiManager.showSuccess(
        '升级成功！',
        `${result.newEmoji} ${item.name}\n升级到 Lv.${result.newLevel}！\n繁荣度提升至 ${result.newProsperity}`,
        () => {
          this.showUpgradePanel = false;
          this.selectedCell = null;
          this.manager.render();
        }
      );
    } else {
      uiManager.showAlert('升级失败！');
    }
    this.manager.render();
  }

  /**
   * 显示帮助指南
   */
  showHelpGuide() {
    const guideContent =
      '🎮 家园装饰玩法\n\n' +
      '🔓 解锁景观：\n' +
      '完成「诗词填字」答题\n' +
      '每首诗绑定一个景观\n\n' +
      '📍 建造方法：\n' +
      '点击空地「+」号\n' +
      '选择已解锁的景观建造\n\n' +
      '⬆️ 升级方法：\n' +
      '点击已建造的景观\n' +
      '消耗诗笺和木材升级\n\n' +
      '💰 资源获取：\n' +
      '📜 诗意点 - 答题奖励\n' +
      '🪵 木材 - 答题/点赞\n' +
      '📋 诗笺 - 任务奖励';

    uiManager.showModal({
      title: '❓ 玩法帮助',
      content: guideContent,
      buttons: [{ text: '知道了', type: 'primary' }],
      onButtonClick: () => {
        uiManager.hideModal();
        this.manager.render();
      }
    });
    this.manager.render();
  }
}

module.exports = HomeScene;
