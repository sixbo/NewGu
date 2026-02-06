/**
 * AudioManager - 音效管理器
 * 负责背景音乐和音效的播放控制
 * 支持内置音效生成（无需外部音频文件）
 */

const dataManager = require('./DataManager');

// 场景对应的背景音乐配置
const SCENE_BGM_MAP = {
  'home': 'home',      // 家园场景 - 轻松悠闲
  'puzzle': 'puzzle',  // 诗词场景 - 古风雅韵
  'idiom': 'puzzle',   // 成语场景 - 同诗词
  'visit': 'home',     // 拜访场景 - 同家园
  'task': 'home',      // 任务场景 - 同家园
  'signin': 'home',    // 签到场景 - 同家园
  'achievement': 'home', // 成就场景 - 同家园
  'collection': 'puzzle', // 图鉴场景 - 古风
  'settings': 'home'   // 设置场景 - 同家园
};

// 内置音效配置（使用微信小游戏的音频合成）
const BUILTIN_SFX = {
  click: { frequency: 800, duration: 0.05, type: 'square', volume: 0.3 },
  success: { frequency: [523, 659, 784], duration: 0.15, type: 'sine', volume: 0.4 },
  fail: { frequency: [300, 200], duration: 0.2, type: 'sawtooth', volume: 0.3 },
  reward: { frequency: [523, 659, 784, 1047], duration: 0.12, type: 'sine', volume: 0.4 },
  build: { frequency: [200, 300, 400], duration: 0.1, type: 'square', volume: 0.3 },
  levelup: { frequency: [392, 523, 659, 784, 1047], duration: 0.1, type: 'sine', volume: 0.4 },
  select: { frequency: 600, duration: 0.03, type: 'square', volume: 0.25 },
  drop: { frequency: [400, 300], duration: 0.08, type: 'sine', volume: 0.3 },
  complete: { frequency: [523, 659, 784, 1047], duration: 0.15, type: 'sine', volume: 0.5 }
};

class AudioManager {
  constructor() {
    this.bgm = null;
    this.sfxPool = {};
    this.bgmEnabled = true;
    this.sfxEnabled = true;
    this.currentBgm = null;
    this.currentScene = null;
    this.audioContext = null;
    this.useBuiltinSfx = true;  // 默认使用内置音效
  }

  /**
   * 初始化音效管理器
   */
  init() {
    // 从设置中读取音效配置
    const settings = dataManager.playerData.settings || {};
    this.bgmEnabled = settings.bgmEnabled !== false;
    this.sfxEnabled = settings.sfxEnabled !== false;

    // 初始化Web Audio Context（如果支持）
    this.initAudioContext();

    // 预加载外部音效文件（如果存在）
    this.preloadSounds();

    console.log('[AudioManager] 初始化完成，内置音效:', this.useBuiltinSfx);
  }

  /**
   * 初始化Web Audio Context
   */
  initAudioContext() {
    if (typeof wx !== 'undefined' && wx.createWebAudioContext) {
      try {
        this.audioContext = wx.createWebAudioContext();
        console.log('[AudioManager] WebAudioContext 初始化成功');
      } catch (e) {
        console.log('[AudioManager] WebAudioContext 不可用:', e);
        this.audioContext = null;
      }
    }
  }

  /**
   * 预加载音效
   */
  preloadSounds() {
    // 微信小游戏环境下预加载音效
    if (typeof wx !== 'undefined') {
      const sounds = [
        { name: 'click', src: 'audio/click.mp3' },
        { name: 'success', src: 'audio/success.mp3' },
        { name: 'fail', src: 'audio/fail.mp3' },
        { name: 'reward', src: 'audio/reward.mp3' },
        { name: 'build', src: 'audio/build.mp3' },
        { name: 'levelup', src: 'audio/levelup.mp3' }
      ];

      let loadedCount = 0;
      let failedCount = 0;

      sounds.forEach(sound => {
        try {
          const fs = wx.getFileSystemManager();
          fs.access({
            path: sound.src,
            success: () => {
              const audio = wx.createInnerAudioContext();
              audio.src = sound.src;
              audio.volume = 0.6;
              this.sfxPool[sound.name] = audio;
              loadedCount++;
              // 如果有外部音效文件，优先使用
              if (loadedCount > 0) {
                this.useBuiltinSfx = false;
              }
            },
            fail: () => {
              this.sfxPool[sound.name] = null;
              failedCount++;
            }
          });
        } catch (e) {
          this.sfxPool[sound.name] = null;
          failedCount++;
        }
      });
    }
  }

  /**
   * 使用WebAudio生成内置音效
   */
  playBuiltinSfx(name) {
    if (!this.sfxEnabled) return;

    const config = BUILTIN_SFX[name];
    if (!config) return;

    // 方案1：使用WebAudioContext（如果可用）
    if (this.audioContext) {
      try {
        this.playWithWebAudio(config);
        return;
      } catch (e) {
        // WebAudio失败，尝试其他方案
      }
    }

    // 方案2：使用震动作为音效反馈的替代
    this.vibrateShort();
  }

  /**
   * 使用WebAudioContext播放音效
   */
  playWithWebAudio(config) {
    if (!this.audioContext) return;

    const ctx = this.audioContext;
    const now = ctx.currentTime;
    const frequencies = Array.isArray(config.frequency) ? config.frequency : [config.frequency];
    const duration = config.duration || 0.1;
    const volume = config.volume || 0.3;

    frequencies.forEach((freq, index) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = config.type || 'sine';
      oscillator.frequency.setValueAtTime(freq, now + index * duration);

      gainNode.gain.setValueAtTime(volume, now + index * duration);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + (index + 1) * duration);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(now + index * duration);
      oscillator.stop(now + (index + 1) * duration);
    });
  }

  /**
   * 播放背景音乐
   */
  playBgm(name = 'home') {
    if (!this.bgmEnabled) return;

    // 如果已经在播放相同的BGM，不重复播放
    if (this.currentBgm === name && this.bgm && !this.bgm.paused) {
      return;
    }

    // 停止当前BGM
    this.stopBgm();

    if (typeof wx !== 'undefined') {
      const bgmSrc = `audio/bgm_${name}.mp3`;

      // 先检查文件是否存在
      try {
        const fs = wx.getFileSystemManager();
        fs.access({
          path: bgmSrc,
          success: () => {
            // 文件存在，播放BGM
            this.bgm = wx.createInnerAudioContext();
            this.bgm.src = bgmSrc;
            this.bgm.loop = true;
            this.bgm.volume = 0.25;
            this.bgm.play();
            this.currentBgm = name;
            console.log(`[AudioManager] 播放BGM: ${name}`);
          },
          fail: () => {
            // 文件不存在，静默处理
            console.log(`[AudioManager] BGM文件不存在: ${bgmSrc}`);
          }
        });
      } catch (e) {
        console.log('[AudioManager] 播放BGM失败:', e);
      }
    }
  }

  /**
   * 根据场景播放对应的背景音乐
   * @param {string} sceneName - 场景名称
   */
  playSceneBgm(sceneName) {
    this.currentScene = sceneName;
    const bgmName = SCENE_BGM_MAP[sceneName] || 'home';
    this.playBgm(bgmName);
  }

  /**
   * 停止背景音乐
   */
  stopBgm() {
    if (this.bgm) {
      try {
        this.bgm.stop();
        this.bgm.destroy();
      } catch (e) {}
      this.bgm = null;
      this.currentBgm = null;
    }
  }

  /**
   * 暂停背景音乐
   */
  pauseBgm() {
    if (this.bgm) {
      try {
        this.bgm.pause();
      } catch (e) {}
    }
  }

  /**
   * 恢复背景音乐
   */
  resumeBgm() {
    if (this.bgm && this.bgmEnabled) {
      try {
        this.bgm.play();
      } catch (e) {}
    }
  }

  /**
   * 播放音效（自动选择内置或外部音效）
   */
  playSfx(name) {
    if (!this.sfxEnabled) return;

    // 优先使用外部音效文件
    if (this.sfxPool[name]) {
      try {
        this.sfxPool[name].stop();
        this.sfxPool[name].play();
        return;
      } catch (e) {
        // 外部音效播放失败，使用内置音效
      }
    }

    // 使用内置音效
    this.playBuiltinSfx(name);
  }

  /**
   * 播放点击音效
   */
  playClick() {
    this.playSfx('click');
  }

  /**
   * 播放选择音效
   */
  playSelect() {
    this.playSfx('select');
  }

  /**
   * 播放放置音效
   */
  playDrop() {
    this.playSfx('drop');
  }

  /**
   * 播放成功音效
   */
  playSuccess() {
    this.playSfx('success');
  }

  /**
   * 播放失败音效
   */
  playFail() {
    this.playSfx('fail');
  }

  /**
   * 播放奖励音效
   */
  playReward() {
    this.playSfx('reward');
  }

  /**
   * 播放建造音效
   */
  playBuild() {
    this.playSfx('build');
  }

  /**
   * 播放升级音效
   */
  playLevelUp() {
    this.playSfx('levelup');
  }

  /**
   * 播放完成音效
   */
  playComplete() {
    this.playSfx('complete');
  }

  /**
   * 设置BGM开关
   */
  setBgmEnabled(enabled) {
    this.bgmEnabled = enabled;
    if (enabled) {
      if (this.currentBgm) {
        this.playBgm(this.currentBgm);
      }
    } else {
      this.stopBgm();
    }
    this.saveSettings();
  }

  /**
   * 设置音效开关
   */
  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
    this.saveSettings();
  }

  /**
   * 保存设置
   */
  saveSettings() {
    if (!dataManager.playerData.settings) {
      dataManager.playerData.settings = {};
    }
    dataManager.playerData.settings.bgmEnabled = this.bgmEnabled;
    dataManager.playerData.settings.sfxEnabled = this.sfxEnabled;
    dataManager.savePlayerData();
  }

  /**
   * 震动反馈
   */
  vibrate(type = 'short') {
    const settings = dataManager.playerData.settings || {};
    if (settings.vibrationEnabled === false) return;

    if (typeof wx !== 'undefined') {
      try {
        if (type === 'short') {
          wx.vibrateShort({ type: 'light' });
        } else {
          wx.vibrateLong();
        }
      } catch (e) {}
    }
  }

  /**
   * 短震动
   */
  vibrateShort() {
    this.vibrate('short');
  }

  /**
   * 长震动
   */
  vibrateLong() {
    this.vibrate('long');
  }

  /**
   * 朗读诗词文本（使用微信同声传译插件）
   * @param {string} text - 要朗读的文本
   * @param {function} onStart - 开始播放回调
   * @param {function} onEnd - 播放结束回调
   */
  speakPoem(text, onStart, onEnd) {
    if (typeof wx === 'undefined') {
      console.log('[AudioManager] 非微信环境，无法朗读');
      if (onEnd) onEnd();
      return;
    }

    // 停止之前的朗读
    this.stopSpeak();

    try {
      // 使用微信同声传译插件
      const plugin = requirePlugin('WechatSI');
      if (plugin && plugin.textToSpeech) {
        if (onStart) onStart();

        plugin.textToSpeech({
          lang: 'zh_CN',
          content: text,
          success: (res) => {
            console.log('[AudioManager] TTS成功:', res);
            // 播放返回的音频
            if (res.filename) {
              this.poemAudio = wx.createInnerAudioContext();
              this.poemAudio.src = res.filename;
              this.poemAudio.onEnded(() => {
                if (onEnd) onEnd();
                this.poemAudio = null;
              });
              this.poemAudio.onError((err) => {
                console.log('[AudioManager] 播放失败:', err);
                if (onEnd) onEnd();
                this.poemAudio = null;
              });
              this.poemAudio.play();
            }
          },
          fail: (err) => {
            console.log('[AudioManager] TTS失败:', err);
            // 尝试使用备用方案
            this.speakPoemFallback(text, onStart, onEnd);
          }
        });
      } else {
        // 插件不可用，使用备用方案
        this.speakPoemFallback(text, onStart, onEnd);
      }
    } catch (e) {
      console.log('[AudioManager] TTS异常:', e);
      this.speakPoemFallback(text, onStart, onEnd);
    }
  }

  /**
   * 备用朗读方案（使用微信内置API）
   */
  speakPoemFallback(text, onStart, onEnd) {
    if (typeof wx === 'undefined') {
      if (onEnd) onEnd();
      return;
    }

    try {
      // 尝试使用 wx.getBackgroundAudioManager 或其他方式
      // 如果都不可用，显示提示
      console.log('[AudioManager] 使用备用朗读方案');

      // 微信小游戏暂不支持原生TTS，显示提示
      if (onStart) onStart();

      // 模拟朗读时间（根据文字长度）
      const duration = Math.max(3000, text.length * 200);
      this.speakTimer = setTimeout(() => {
        if (onEnd) onEnd();
        this.speakTimer = null;
      }, duration);

    } catch (e) {
      console.log('[AudioManager] 备用方案失败:', e);
      if (onEnd) onEnd();
    }
  }

  /**
   * 停止朗读
   */
  stopSpeak() {
    if (this.poemAudio) {
      try {
        this.poemAudio.stop();
        this.poemAudio.destroy();
      } catch (e) {}
      this.poemAudio = null;
    }
    if (this.speakTimer) {
      clearTimeout(this.speakTimer);
      this.speakTimer = null;
    }
  }

  /**
   * 销毁所有音频资源
   */
  destroy() {
    this.stopBgm();
    this.stopSpeak();

    // 销毁音效池
    Object.values(this.sfxPool).forEach(audio => {
      if (audio) {
        try {
          audio.destroy();
        } catch (e) {}
      }
    });
    this.sfxPool = {};

    // 关闭AudioContext
    if (this.audioContext) {
      try {
        this.audioContext.close();
      } catch (e) {}
      this.audioContext = null;
    }
  }
}

// 导出单例
module.exports = new AudioManager();
