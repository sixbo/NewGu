/**
 * 《诗境家园》- 微信小游戏主入口
 * 古风休闲小游戏：答题解谜 → 收集资源 → 建造景观
 * 第三阶段版本：增加签到、成就、图鉴、设置系统
 */

// 获取canvas
const canvas = wx.createCanvas();
const ctx = canvas.getContext('2d');

// 设置canvas尺寸（支持高清屏）
const systemInfo = wx.getSystemInfoSync();
const dpr = systemInfo.pixelRatio || 1; // 设备像素比

// 设置canvas实际像素尺寸（物理像素）
canvas.width = systemInfo.windowWidth * dpr;
canvas.height = systemInfo.windowHeight * dpr;

// 缩放绑定，使绘制时使用逻辑像素
ctx.scale(dpr, dpr);

// 保存逻辑尺寸供场景使用
canvas.logicWidth = systemInfo.windowWidth;
canvas.logicHeight = systemInfo.windowHeight;

console.log(`[Game] 画布尺寸: ${canvas.width} x ${canvas.height}, DPR: ${dpr}`);

// 导入管理器
const dataManager = require('./js/managers/DataManager');
const sceneManager = require('./js/managers/SceneManager');
const uiManager = require('./js/managers/UIManager');
const taskManager = require('./js/managers/TaskManager');
const signInManager = require('./js/managers/SignInManager');
const achievementManager = require('./js/managers/AchievementManager');
const audioManager = require('./js/managers/AudioManager');
const guideManager = require('./js/managers/GuideManager');
const userManager = require('./js/managers/UserManager');
const prosperityManager = require('./js/managers/ProsperityManager');
const privacyManager = require('./privacy');

// 新增管理器
const effectManager = require('./js/managers/EffectManager');
const dailyPoemManager = require('./js/managers/DailyPoemManager');
const themeManager = require('./js/managers/ThemeManager');
const rankManager = require('./js/managers/RankManager');
const analyticsManager = require('./js/managers/AnalyticsManager');
const shopManager = require('./js/managers/ShopManager');

// 导入场景
const HomeScene = require('./js/scenes/HomeScene');
const PuzzleScene = require('./js/scenes/PuzzleScene');
const VisitScene = require('./js/scenes/VisitScene');
const TaskScene = require('./js/scenes/TaskScene');
const IdiomScene = require('./js/scenes/IdiomScene');
const SignInScene = require('./js/scenes/SignInScene');
const AchievementScene = require('./js/scenes/AchievementScene');
const CollectionScene = require('./js/scenes/CollectionScene');
const SettingsScene = require('./js/scenes/SettingsScene');
const MilestoneScene = require('./js/scenes/MilestoneScene');
const TimeChallengeScene = require('./js/scenes/TimeChallengeScene');
const ShopScene = require('./js/scenes/ShopScene');
const DailyPoemScene = require('./js/scenes/DailyPoemScene');
const RankScene = require('./js/scenes/RankScene');

/**
 * 游戏主类
 */
class Game {
  constructor() {
    this.lastTime = Date.now();
    this.isRunning = false;
    this.isInitialized = false; // 添加初始化标志
  }

  /**
   * 初始化游戏
   */
  init() {
    console.log('[Game] 初始化游戏...');

    // 初始化数据管理器
    dataManager.init();

    // 初始化用户管理器
    userManager.init();

    // 初始化任务管理器
    taskManager.init();

    // 初始化签到管理器
    signInManager.init();

    // 初始化成就管理器
    achievementManager.init();

    // 初始化繁荣度里程碑管理器
    prosperityManager.init();

    // 初始化音效管理器
    audioManager.init();

    // 初始化引导管理器
    guideManager.init();

    // 初始化新增管理器
    effectManager.init();
    dailyPoemManager.init();
    themeManager.init();
    rankManager.init();
    analyticsManager.init();
    shopManager.init();

    // 初始化UI管理器
    uiManager.init(canvas, ctx);

    // 初始化场景管理器
    sceneManager.init(canvas);

    // 注册场景
    sceneManager.register('home', new HomeScene());
    sceneManager.register('puzzle', new PuzzleScene());
    sceneManager.register('visit', new VisitScene());
    sceneManager.register('task', new TaskScene());
    sceneManager.register('idiom', new IdiomScene());
    sceneManager.register('signin', new SignInScene());
    sceneManager.register('achievement', new AchievementScene());
    sceneManager.register('collection', new CollectionScene());
    sceneManager.register('settings', new SettingsScene());
    sceneManager.register('milestone', new MilestoneScene());
    sceneManager.register('challenge', new TimeChallengeScene());
    sceneManager.register('shop', new ShopScene());
    sceneManager.register('dailyPoem', new DailyPoemScene());
    sceneManager.register('rank', new RankScene());

    // 绑定触摸事件
    this.bindTouchEvents();

    // 切换到默认场景（家园）
    sceneManager.switchTo('home');

    // 自动静默登录
    this.autoLogin();

    // 检查是否显示新手引导
    this.checkWelcomeGuide();

    // 开始游戏循环
    this.isRunning = true;
    this.gameLoop();

    console.log('[Game] 游戏初始化完成！');
    console.log('[Game] 欢迎来到《诗境家园》！');
    console.log('[Game] 第四阶段版本 - 特效、主题、排行榜、商店系统已启用');

    // 标记初始化完成
    this.isInitialized = true;

    // 追踪游戏启动
    analyticsManager.track(analyticsManager.EVENT_TYPES.APP_LAUNCH);
  }

  /**
   * 自动静默登录
   */
  autoLogin() {
    userManager.wxLogin().then(() => {
      console.log('[Game] 自动登录成功');
    }).catch((e) => {
      console.log('[Game] 自动登录失败:', e);
    });
  }

  /**
   * 检查新手引导
   */
  checkWelcomeGuide() {
    if (guideManager.shouldShowGuide('welcome')) {
      setTimeout(() => {
        guideManager.startGuide('welcome', () => {
          sceneManager.render();
        });
        sceneManager.render();
      }, 500);
    }
  }

  /**
   * 绑定触摸事件
   */
  bindTouchEvents() {
    // 触摸开始
    wx.onTouchStart((e) => {
      if (e.touches.length > 0) {
        const touch = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
        sceneManager.onTouchStart(touch);
      }
    });

    // 触摸移动
    wx.onTouchMove((e) => {
      if (e.touches.length > 0) {
        const touch = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
        sceneManager.onTouchMove(touch);
      }
    });

    // 触摸结束
    wx.onTouchEnd((e) => {
      if (e.changedTouches.length > 0) {
        const touch = {
          x: e.changedTouches[0].clientX,
          y: e.changedTouches[0].clientY
        };
        sceneManager.onTouchEnd(touch);
      }
    });
  }

  /**
   * 游戏主循环
   */
  gameLoop() {
    if (!this.isRunning) return;

    const now = Date.now();
    const dt = (now - this.lastTime) / 1000;
    this.lastTime = now;

    // 更新场景
    sceneManager.update(dt);

    // 渲染场景
    sceneManager.render();

    // 请求下一帧
    requestAnimationFrame(() => this.gameLoop());
  }

  /**
   * 暂停游戏
   */
  pause() {
    this.isRunning = false;
    console.log('[Game] 游戏暂停');
  }

  /**
   * 恢复游戏
   */
  resume() {
    // 检查是否已初始化
    if (!this.isInitialized) {
      return;
    }

    if (!this.isRunning) {
      this.isRunning = true;
      this.lastTime = Date.now();
      // 检查每日重置
      taskManager.checkDailyReset();
      signInManager.checkNewDay();
      // 恢复背景音乐
      audioManager.resumeBgm();
      this.gameLoop();
      console.log('[Game] 游戏恢复');
    }
  }
}

// 创建游戏实例并初始化
const game = new Game();

// 检查隐私协议后初始化游戏
privacyManager.checkPrivacy((agreed) => {
  if (agreed) {
    game.init();
  } else {
    // 用户拒绝隐私协议，显示提示
    wx.showModal({
      title: '提示',
      content: '需要同意隐私协议才能使用本游戏',
      showCancel: false,
      confirmText: '重新选择',
      success: () => {
        privacyManager.checkPrivacy((agreed2) => {
          if (agreed2) {
            game.init();
          }
        });
      }
    });
  }
});

// 监听游戏生命周期
wx.onShow(() => {
  console.log('[Game] 小游戏显示');
  if (game.isInitialized) {
    game.resume();
    // 追踪游戏显示
    analyticsManager.track(analyticsManager.EVENT_TYPES.APP_SHOW);
    // 检查每日诗词更新
    dailyPoemManager.checkDailyUpdate();
  }
});

wx.onHide(() => {
  console.log('[Game] 小游戏隐藏');
  if (game.isInitialized) {
    game.pause();
    // 暂停背景音乐
    audioManager.pauseBgm();
    // 追踪游戏隐藏
    analyticsManager.track(analyticsManager.EVENT_TYPES.APP_HIDE);
    // 结束会话统计
    analyticsManager.endSession();
    // 保存数据
    dataManager.savePlayerData();
  }
});

// 配置分享功能
wx.showShareMenu({
  withShareTicket: true,
  menus: ['shareAppMessage', 'shareTimeline']
});

// 监听用户点击右上角分享
wx.onShareAppMessage(() => {
  const playerData = dataManager.playerData;
  const prosperity = playerData.prosperity || 0;
  return {
    title: `我在诗境家园已积累${prosperity}繁荣度，一起来品味诗词之美吧！`,
    imageUrl: '', // 可以添加分享图片路径，如 'images/share.png'
    query: ''
  };
});

// 监听分享到朋友圈（如果支持）
if (wx.onShareTimeline) {
  wx.onShareTimeline(() => {
    return {
      title: '诗境家园 - 在诗词中建造你的梦想家园',
      imageUrl: '', // 分享图片
      query: ''
    };
  });
}

// 导出游戏实例（用于调试）
module.exports = game;
