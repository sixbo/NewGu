/**
 * ThemeManager - 家园主题管理器
 * 负责家园四季主题切换、背景装饰、动态效果
 */

const dataManager = require('./DataManager');

// 四季主题配置
const SEASON_THEMES = {
  spring: {
    id: 'spring',
    name: '春日花开',
    icon: '🌸',
    description: '春风拂面，百花盛开',
    unlockCondition: null, // 默认解锁
    // 背景渐变色
    bgGradient: [
      { stop: 0, color: '#E8F5E9' },
      { stop: 0.3, color: '#C8E6C9' },
      { stop: 0.6, color: '#A5D6A7' },
      { stop: 1, color: '#81C784' }
    ],
    // 地面颜色
    groundColor: '#7CB342',
    groundGradient: ['#8BC34A', '#689F38'],
    // 装饰元素
    decorations: [
      { type: 'flower', emoji: '🌸', count: 8, size: [15, 25] },
      { type: 'flower', emoji: '🌷', count: 5, size: [12, 20] },
      { type: 'butterfly', emoji: '🦋', count: 3, size: [18, 24], animated: true },
      { type: 'bird', emoji: '🐦', count: 2, size: [16, 22], animated: true }
    ],
    // 天空元素
    skyElements: [
      { type: 'cloud', emoji: '☁️', count: 3, size: [30, 50] },
      { type: 'sun', emoji: '🌤️', count: 1, size: [40, 40], position: 'topRight' }
    ],
    // 粒子效果
    particles: {
      type: 'petal',
      color: '#FFB7C5',
      count: 15,
      speed: 30
    },
    // 环境音效提示
    ambientSound: '鸟语花香'
  },

  summer: {
    id: 'summer',
    name: '夏日清凉',
    icon: '🌻',
    description: '蝉鸣阵阵，荷香满塘',
    unlockCondition: { type: 'prosperity', value: 100 },
    bgGradient: [
      { stop: 0, color: '#E3F2FD' },
      { stop: 0.3, color: '#BBDEFB' },
      { stop: 0.6, color: '#90CAF9' },
      { stop: 1, color: '#64B5F6' }
    ],
    groundColor: '#43A047',
    groundGradient: ['#66BB6A', '#388E3C'],
    decorations: [
      { type: 'flower', emoji: '🌻', count: 6, size: [20, 30] },
      { type: 'flower', emoji: '🪷', count: 4, size: [18, 26] },
      { type: 'insect', emoji: '🦗', count: 2, size: [14, 18], animated: true },
      { type: 'dragonfly', emoji: '🪰', count: 3, size: [16, 20], animated: true }
    ],
    skyElements: [
      { type: 'cloud', emoji: '⛅', count: 2, size: [35, 55] },
      { type: 'sun', emoji: '☀️', count: 1, size: [45, 45], position: 'topRight' }
    ],
    particles: {
      type: 'firefly',
      color: '#FFEB3B',
      count: 10,
      speed: 20
    },
    ambientSound: '蝉鸣蛙叫'
  },

  autumn: {
    id: 'autumn',
    name: '秋意浓浓',
    icon: '🍂',
    description: '金风送爽，层林尽染',
    unlockCondition: { type: 'prosperity', value: 200 },
    bgGradient: [
      { stop: 0, color: '#FFF8E1' },
      { stop: 0.3, color: '#FFECB3' },
      { stop: 0.6, color: '#FFE082' },
      { stop: 1, color: '#FFD54F' }
    ],
    groundColor: '#F9A825',
    groundGradient: ['#FBC02D', '#F57F17'],
    decorations: [
      { type: 'leaf', emoji: '🍂', count: 10, size: [15, 22] },
      { type: 'leaf', emoji: '🍁', count: 8, size: [18, 26] },
      { type: 'flower', emoji: '🌾', count: 5, size: [20, 28] },
      { type: 'bird', emoji: '🦆', count: 2, size: [18, 24], animated: true }
    ],
    skyElements: [
      { type: 'cloud', emoji: '🌥️', count: 3, size: [32, 48] },
      { type: 'moon', emoji: '🌙', count: 1, size: [35, 35], position: 'topRight' }
    ],
    particles: {
      type: 'leaf',
      color: '#FF9800',
      count: 20,
      speed: 40
    },
    ambientSound: '秋风落叶'
  },

  winter: {
    id: 'winter',
    name: '冬雪皑皑',
    icon: '❄️',
    description: '银装素裹，梅花傲雪',
    unlockCondition: { type: 'prosperity', value: 300 },
    bgGradient: [
      { stop: 0, color: '#ECEFF1' },
      { stop: 0.3, color: '#CFD8DC' },
      { stop: 0.6, color: '#B0BEC5' },
      { stop: 1, color: '#90A4AE' }
    ],
    groundColor: '#ECEFF1',
    groundGradient: ['#FAFAFA', '#E0E0E0'],
    decorations: [
      { type: 'flower', emoji: '❄️', count: 12, size: [12, 20] },
      { type: 'flower', emoji: '🌺', count: 3, size: [18, 24] }, // 梅花
      { type: 'snowman', emoji: '⛄', count: 1, size: [30, 40] },
      { type: 'bird', emoji: '🐧', count: 2, size: [16, 22], animated: true }
    ],
    skyElements: [
      { type: 'cloud', emoji: '🌨️', count: 3, size: [35, 50] }
    ],
    particles: {
      type: 'snow',
      color: '#FFFFFF',
      count: 30,
      speed: 25
    },
    ambientSound: '雪落无声'
  },

  night: {
    id: 'night',
    name: '月夜星空',
    icon: '🌙',
    description: '繁星点点，月色如水',
    unlockCondition: { type: 'achievement', value: 'collect_poem_50' },
    bgGradient: [
      { stop: 0, color: '#1A237E' },
      { stop: 0.3, color: '#283593' },
      { stop: 0.6, color: '#303F9F' },
      { stop: 1, color: '#3949AB' }
    ],
    groundColor: '#1B5E20',
    groundGradient: ['#2E7D32', '#1B5E20'],
    decorations: [
      { type: 'star', emoji: '⭐', count: 15, size: [8, 15] },
      { type: 'star', emoji: '✨', count: 10, size: [10, 18] },
      { type: 'firefly', emoji: '🪲', count: 5, size: [12, 16], animated: true }
    ],
    skyElements: [
      { type: 'moon', emoji: '🌕', count: 1, size: [50, 50], position: 'topRight' },
      { type: 'star', emoji: '🌟', count: 5, size: [15, 25] }
    ],
    particles: {
      type: 'sparkle',
      color: '#FFEB3B',
      count: 15,
      speed: 15
    },
    ambientSound: '虫鸣蛙叫'
  },

  festival: {
    id: 'festival',
    name: '节日喜庆',
    icon: '🎊',
    description: '张灯结彩，喜气洋洋',
    unlockCondition: { type: 'signin', value: 30 },
    bgGradient: [
      { stop: 0, color: '#FFEBEE' },
      { stop: 0.3, color: '#FFCDD2' },
      { stop: 0.6, color: '#EF9A9A' },
      { stop: 1, color: '#E57373' }
    ],
    groundColor: '#C62828',
    groundGradient: ['#D32F2F', '#B71C1C'],
    decorations: [
      { type: 'lantern', emoji: '🏮', count: 6, size: [20, 30] },
      { type: 'firework', emoji: '🎆', count: 4, size: [25, 35], animated: true },
      { type: 'gift', emoji: '🎁', count: 3, size: [18, 24] },
      { type: 'ribbon', emoji: '🎀', count: 5, size: [15, 20] }
    ],
    skyElements: [
      { type: 'firework', emoji: '🎇', count: 3, size: [30, 45], animated: true }
    ],
    particles: {
      type: 'confetti',
      color: '#FFD700',
      count: 25,
      speed: 35
    },
    ambientSound: '欢声笑语'
  }
};

class ThemeManager {
  constructor() {
    this.currentTheme = null;
    this.unlockedThemes = ['spring']; // 默认解锁春天
    this.decorationPositions = [];
    this.particleSystem = [];
    this.animationTime = 0;
  }

  /**
   * 初始化
   */
  init() {
    // 加载已解锁的主题
    this.unlockedThemes = dataManager.playerData.unlockedThemes || ['spring'];

    // 加载当前主题
    const savedTheme = dataManager.playerData.currentTheme || 'spring';
    this.setTheme(savedTheme);

    // 检查新解锁的主题
    this.checkUnlocks();

    console.log('[ThemeManager] 初始化完成，当前主题:', this.currentTheme?.name);
  }

  /**
   * 获取所有主题
   */
  getAllThemes() {
    return Object.values(SEASON_THEMES).map(theme => ({
      ...theme,
      isUnlocked: this.isThemeUnlocked(theme.id),
      isCurrent: this.currentTheme?.id === theme.id
    }));
  }

  /**
   * 检查主题是否解锁
   */
  isThemeUnlocked(themeId) {
    return this.unlockedThemes.includes(themeId);
  }

  /**
   * 检查并解锁新主题
   */
  checkUnlocks() {
    const newUnlocks = [];

    Object.values(SEASON_THEMES).forEach(theme => {
      if (this.isThemeUnlocked(theme.id)) return;

      const condition = theme.unlockCondition;
      if (!condition) {
        // 无条件解锁
        this.unlockTheme(theme.id);
        newUnlocks.push(theme);
        return;
      }

      let unlocked = false;
      switch (condition.type) {
        case 'prosperity':
          unlocked = (dataManager.playerData.prosperity || 0) >= condition.value;
          break;
        case 'signin':
          unlocked = (dataManager.playerData.totalSignInDays || 0) >= condition.value;
          break;
        case 'achievement':
          const claimedAchievements = dataManager.playerData.claimedAchievements || [];
          unlocked = claimedAchievements.includes(condition.value);
          break;
      }

      if (unlocked) {
        this.unlockTheme(theme.id);
        newUnlocks.push(theme);
      }
    });

    return newUnlocks;
  }

  /**
   * 解锁主题
   */
  unlockTheme(themeId) {
    if (!this.unlockedThemes.includes(themeId)) {
      this.unlockedThemes.push(themeId);
      dataManager.playerData.unlockedThemes = this.unlockedThemes;
      dataManager.savePlayerData();
      console.log('[ThemeManager] 解锁主题:', themeId);
    }
  }

  /**
   * 设置当前主题
   */
  setTheme(themeId) {
    if (!this.isThemeUnlocked(themeId)) {
      console.log('[ThemeManager] 主题未解锁:', themeId);
      return false;
    }

    this.currentTheme = SEASON_THEMES[themeId];
    dataManager.playerData.currentTheme = themeId;
    dataManager.savePlayerData();

    // 重新生成装饰位置
    this.generateDecorationPositions();

    // 重置粒子系统
    this.resetParticles();

    console.log('[ThemeManager] 切换主题:', this.currentTheme.name);
    return true;
  }

  /**
   * 获取当前主题
   */
  getCurrentTheme() {
    return this.currentTheme;
  }

  /**
   * 生成装饰物位置
   */
  generateDecorationPositions(canvasWidth = 375, canvasHeight = 667) {
    this.decorationPositions = [];
    if (!this.currentTheme) return;

    const decorations = this.currentTheme.decorations || [];
    decorations.forEach(deco => {
      for (let i = 0; i < deco.count; i++) {
        const size = deco.size[0] + Math.random() * (deco.size[1] - deco.size[0]);
        this.decorationPositions.push({
          type: deco.type,
          emoji: deco.emoji,
          x: Math.random() * canvasWidth,
          y: 50 + Math.random() * (canvasHeight - 200),
          size: size,
          animated: deco.animated || false,
          animOffset: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 1.5
        });
      }
    });
  }

  /**
   * 重置粒子系统
   */
  resetParticles() {
    this.particleSystem = [];
  }

  /**
   * 更新动画
   */
  update(dt, canvasWidth = 375, canvasHeight = 667) {
    this.animationTime += dt;

    // 更新装饰物动画
    this.decorationPositions.forEach(deco => {
      if (deco.animated) {
        deco.animOffset += dt * deco.speed;
      }
    });

    // 更新粒子
    this.updateParticles(dt, canvasWidth, canvasHeight);
  }

  /**
   * 更新粒子系统
   */
  updateParticles(dt, canvasWidth, canvasHeight) {
    if (!this.currentTheme?.particles) return;

    const config = this.currentTheme.particles;

    // 生成新粒子
    while (this.particleSystem.length < config.count) {
      this.particleSystem.push(this.createParticle(config, canvasWidth));
    }

    // 更新现有粒子
    this.particleSystem = this.particleSystem.filter(p => {
      p.y += p.vy * dt;
      p.x += p.vx * dt;
      p.rotation += p.rotationSpeed * dt;
      p.life -= dt;

      // 重置超出屏幕的粒子
      if (p.y > canvasHeight + 20 || p.life <= 0) {
        return false;
      }
      return true;
    });
  }

  /**
   * 创建粒子
   */
  createParticle(config, canvasWidth) {
    const type = config.type;
    let vx = 0, vy = config.speed;

    switch (type) {
      case 'snow':
        vx = (Math.random() - 0.5) * 20;
        vy = config.speed + Math.random() * 20;
        break;
      case 'leaf':
      case 'petal':
        vx = (Math.random() - 0.5) * 40 + 10;
        vy = config.speed + Math.random() * 30;
        break;
      case 'firefly':
      case 'sparkle':
        vx = (Math.random() - 0.5) * 30;
        vy = (Math.random() - 0.5) * 20;
        break;
      case 'confetti':
        vx = (Math.random() - 0.5) * 50;
        vy = config.speed + Math.random() * 40;
        break;
    }

    return {
      x: Math.random() * canvasWidth,
      y: -20,
      vx: vx,
      vy: vy,
      size: 3 + Math.random() * 5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 3,
      color: config.color,
      type: type,
      life: 5 + Math.random() * 5,
      alpha: 0.6 + Math.random() * 0.4
    };
  }

  /**
   * 渲染主题背景
   */
  renderBackground(ctx, canvas) {
    if (!this.currentTheme) return;

    const { width, height } = canvas;
    const theme = this.currentTheme;

    // 绘制背景渐变
    const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
    theme.bgGradient.forEach(stop => {
      bgGradient.addColorStop(stop.stop, stop.color);
    });
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // 绘制天空元素
    this.renderSkyElements(ctx, canvas);
  }

  /**
   * 渲染天空元素
   */
  renderSkyElements(ctx, canvas) {
    if (!this.currentTheme?.skyElements) return;

    const { width } = canvas;

    this.currentTheme.skyElements.forEach(element => {
      const size = element.size[0];
      let x, y;

      if (element.position === 'topRight') {
        x = width - size - 20;
        y = 30;
      } else {
        x = 20 + Math.random() * (width - 100);
        y = 20 + Math.random() * 60;
      }

      ctx.font = `${size}px "Microsoft YaHei"`;
      ctx.textAlign = 'center';

      // 动画效果
      if (element.animated) {
        const bounce = Math.sin(this.animationTime * 2) * 3;
        y += bounce;
      }

      ctx.fillText(element.emoji, x, y + size);
    });
  }

  /**
   * 渲染装饰物
   */
  renderDecorations(ctx, canvas) {
    this.decorationPositions.forEach(deco => {
      ctx.save();

      let x = deco.x;
      let y = deco.y;

      // 动画效果
      if (deco.animated) {
        const offsetX = Math.sin(deco.animOffset) * 10;
        const offsetY = Math.cos(deco.animOffset * 0.7) * 5;
        x += offsetX;
        y += offsetY;
      }

      ctx.font = `${deco.size}px "Microsoft YaHei"`;
      ctx.textAlign = 'center';
      ctx.fillText(deco.emoji, x, y);

      ctx.restore();
    });
  }

  /**
   * 渲染粒子效果
   */
  renderParticles(ctx) {
    this.particleSystem.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      switch (p.type) {
        case 'snow':
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          break;
        case 'leaf':
        case 'petal':
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'firefly':
        case 'sparkle':
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
          // 发光效果
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          break;
        case 'confetti':
          ctx.fillStyle = ['#FF5722', '#FFC107', '#4CAF50', '#2196F3', '#9C27B0'][Math.floor(Math.random() * 5)];
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          break;
      }

      ctx.restore();
    });
  }

  /**
   * 获取地面渐变
   */
  getGroundGradient(ctx, y, height) {
    if (!this.currentTheme) return '#7CB342';

    const gradient = ctx.createLinearGradient(0, y, 0, y + height);
    gradient.addColorStop(0, this.currentTheme.groundGradient[0]);
    gradient.addColorStop(1, this.currentTheme.groundGradient[1]);
    return gradient;
  }

  /**
   * 获取解锁条件描述
   */
  getUnlockConditionText(theme) {
    const condition = theme.unlockCondition;
    if (!condition) return '已解锁';

    switch (condition.type) {
      case 'prosperity':
        return `繁荣度达到 ${condition.value}`;
      case 'signin':
        return `累计签到 ${condition.value} 天`;
      case 'achievement':
        return `完成指定成就`;
      default:
        return '未知条件';
    }
  }
}

// 导出单例
module.exports = new ThemeManager();
