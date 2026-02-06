/**
 * SceneManager - 场景管理器
 * 负责场景的切换和管理
 */

// 延迟加载audioManager避免循环依赖
let audioManager = null;

class SceneManager {
  constructor() {
    this.currentScene = null;
    this.scenes = {};
    this.canvas = null;
    this.ctx = null;
  }

  /**
   * 初始化场景管理器
   * @param {HTMLCanvasElement} canvas
   */
  init(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    // 延迟加载audioManager
    if (!audioManager) {
      try {
        audioManager = require('./AudioManager');
      } catch (e) {
        console.log('[SceneManager] AudioManager加载失败');
      }
    }
    console.log('[SceneManager] 初始化完成');
  }

  /**
   * 注册场景
   * @param {string} name - 场景名称
   * @param {Object} scene - 场景对象
   */
  register(name, scene) {
    this.scenes[name] = scene;
    scene.manager = this;
    // 使用逻辑尺寸的canvas包装对象
    scene.canvas = {
      width: this.canvas.logicWidth || this.canvas.width,
      height: this.canvas.logicHeight || this.canvas.height
    };
    scene.ctx = this.ctx;
    console.log(`[SceneManager] 注册场景: ${name}`);
  }

  /**
   * 切换场景
   * @param {string} name - 场景名称
   * @param {Object} params - 传递给场景的参数
   */
  switchTo(name, params = {}) {
    if (!this.scenes[name]) {
      console.error(`[SceneManager] 场景不存在: ${name}`);
      return;
    }

    // 离开当前场景
    if (this.currentScene) {
      if (this.currentScene.onLeave) {
        this.currentScene.onLeave();
      }
    }

    // 进入新场景
    this.currentScene = this.scenes[name];
    this.currentSceneName = name;

    if (this.currentScene.onEnter) {
      this.currentScene.onEnter(params);
    }

    // 播放场景对应的背景音乐
    if (audioManager && audioManager.playSceneBgm) {
      audioManager.playSceneBgm(name);
    }

    // 立即渲染
    this.render();

    console.log(`[SceneManager] 切换到场景: ${name}`);
  }

  /**
   * 渲染当前场景
   */
  render() {
    if (this.currentScene && this.currentScene.render) {
      // 清空画布（使用逻辑尺寸）
      const logicWidth = this.canvas.logicWidth || this.canvas.width;
      const logicHeight = this.canvas.logicHeight || this.canvas.height;
      this.ctx.clearRect(0, 0, logicWidth, logicHeight);
      // 渲染场景
      this.currentScene.render(this.ctx);
    }
  }

  /**
   * 更新当前场景
   * @param {number} dt - 时间增量
   */
  update(dt) {
    if (this.currentScene && this.currentScene.update) {
      this.currentScene.update(dt);
    }
  }

  /**
   * 处理触摸开始事件
   * @param {Object} touch - 触摸信息
   */
  onTouchStart(touch) {
    if (this.currentScene && this.currentScene.onTouchStart) {
      this.currentScene.onTouchStart(touch);
    }
  }

  /**
   * 处理触摸移动事件
   * @param {Object} touch - 触摸信息
   */
  onTouchMove(touch) {
    if (this.currentScene && this.currentScene.onTouchMove) {
      this.currentScene.onTouchMove(touch);
    }
  }

  /**
   * 处理触摸结束事件
   * @param {Object} touch - 触摸信息
   */
  onTouchEnd(touch) {
    if (this.currentScene && this.currentScene.onTouchEnd) {
      this.currentScene.onTouchEnd(touch);
    }
  }

  /**
   * 获取当前场景名称
   */
  getCurrentSceneName() {
    return this.currentSceneName;
  }
}

// 导出单例
module.exports = new SceneManager();
