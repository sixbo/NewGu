/**
 * TimeChallengeScene - 限时挑战场景
 * 在限定时间内完成尽可能多的诗词/成语题目
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const uiManager = require('../managers/UIManager');
const audioManager = require('../managers/AudioManager');

// 挑战模式配置
const CHALLENGE_MODES = {
  poem: {
    name: '诗词速答',
    icon: '📜',
    timeLimit: 60,  // 60秒
    description: '60秒内答对尽可能多的诗词题'
  },
  idiom: {
    name: '成语闯关',
    icon: '🔍',
    timeLimit: 90,  // 90秒
    description: '90秒内猜对尽可能多的成语'
  }
};

class TimeChallengeScene extends BaseScene {
  constructor() {
    super();
    this.mode = null;           // 当前模式 'poem' 或 'idiom'
    this.gameState = 'select';  // 'select', 'playing', 'result'
    this.timeLeft = 0;
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.currentQuestion = null;
    this.options = [];
    this.timerInterval = null;
    this.selectedOption = null;
    this.showFeedback = false;
    this.feedbackCorrect = false;
  }

  onEnter(params) {
    super.onEnter(params);
    this.gameState = 'select';
    this.resetGame();
    console.log('[TimeChallengeScene] 进入限时挑战场景');
  }

  onLeave() {
    this.stopTimer();
    super.onLeave();
  }

  resetGame() {
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.currentQuestion = null;
    this.options = [];
    this.selectedOption = null;
    this.showFeedback = false;
    this.stopTimer();
  }

  startGame(mode) {
    this.mode = mode;
    this.gameState = 'playing';
    this.timeLeft = CHALLENGE_MODES[mode].timeLimit;
    this.resetGame();
    this.loadNextQuestion();
    this.startTimer();
    audioManager.playClick();
  }

  startTimer() {
    this.stopTimer();
    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      if (this.timeLeft <= 0) {
        this.endGame();
      }
      this.manager.render();
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  loadNextQuestion() {
    console.log('[TimeChallengeScene] loadNextQuestion 模式:', this.mode);

    try {
      if (this.mode === 'poem') {
        this.loadPoemQuestion();
      } else {
        this.loadIdiomQuestion();
      }
      this.selectedOption = null;
      this.showFeedback = false;

      console.log('[TimeChallengeScene] 题目加载完成, currentQuestion:', this.currentQuestion ? '有效' : '无效');
    } catch (e) {
      console.error('[TimeChallengeScene] 加载题目出错:', e);
    }
  }

  loadPoemQuestion(retryCount = 0) {
    const maxRetries = 10;
    const poems = dataManager.getAllPoems();
    if (!poems || poems.length === 0) {
      console.error('[TimeChallengeScene] 没有诗词数据');
      return;
    }

    const poem = poems[Math.floor(Math.random() * poems.length)];
    if (!poem) {
      console.error('[TimeChallengeScene] 诗词数据无效');
      return;
    }

    // 从诗句中选择一个字作为空白
    const fullText = poem.fullText || '';
    const chars = fullText.replace(/[，。！？、；：""''（）\s]/g, '');

    if (chars.length < 4) {
      if (retryCount < maxRetries) {
        this.loadPoemQuestion(retryCount + 1);
      } else {
        console.error('[TimeChallengeScene] 无法找到有效的诗词题目');
      }
      return;
    }

    const blankIndex = Math.floor(Math.random() * chars.length);
    const correctChar = chars[blankIndex];

    // 生成显示文本（带空白）
    let charCount = 0;
    let replaced = false;
    const displayText = fullText.split('').map(c => {
      if (/[，。！？、；：""''（）\s]/.test(c)) return c;
      if (charCount === blankIndex && !replaced) {
        replaced = true;
        charCount++;
        return '___';
      }
      charCount++;
      return c;
    }).join('');

    // 生成选项
    const allChars = '春夏秋冬风花雪月山水云天日星明暗红绿青黄白黑金银玉石松竹梅兰菊荷桃柳鸟鱼虫蝶龙凤鹤雁马牛羊鹿';
    let options = [correctChar];
    while (options.length < 4) {
      const randomChar = allChars[Math.floor(Math.random() * allChars.length)];
      if (!options.includes(randomChar)) {
        options.push(randomChar);
      }
    }
    options = options.sort(() => Math.random() - 0.5);

    this.currentQuestion = {
      type: 'poem',
      title: poem.title,
      author: `${poem.dynasty} · ${poem.author}`,
      displayText: displayText,
      correctAnswer: correctChar
    };
    this.options = options;

    console.log('[TimeChallengeScene] 加载诗词题目:', poem.title, '答案:', correctChar);
  }

  loadIdiomQuestion(retryCount = 0) {
    const maxRetries = 10;
    const idioms = dataManager.getAllIdiomScenes();
    if (!idioms || idioms.length === 0) {
      console.error('[TimeChallengeScene] 没有成语数据');
      return;
    }

    const idiom = idioms[Math.floor(Math.random() * idioms.length)];
    if (!idiom || !idiom.idiom) {
      console.error('[TimeChallengeScene] 成语数据无效');
      if (retryCount < maxRetries) {
        this.loadIdiomQuestion(retryCount + 1); // 重试
      } else {
        console.error('[TimeChallengeScene] 无法找到有效的成语题目');
      }
      return;
    }

    // 随机选择一个字作为空白
    const chars = idiom.idiom.split('');
    if (chars.length !== 4) {
      // 如果不是4个字的成语，重新加载
      if (retryCount < maxRetries) {
        this.loadIdiomQuestion(retryCount + 1);
      } else {
        console.error('[TimeChallengeScene] 无法找到4字成语');
      }
      return;
    }

    const blankIndex = Math.floor(Math.random() * 4);
    const correctChar = chars[blankIndex];

    // 生成显示文本
    const displayChars = chars.map((c, i) => i === blankIndex ? '?' : c);

    // 生成选项（使用干扰项）
    let options = [correctChar];
    const distractors = idiom.distractors || [];
    distractors.forEach(d => {
      if (options.length < 4 && !options.includes(d)) {
        options.push(d);
      }
    });

    // 补充随机字符
    const randomChars = '天地人和风云雨雪山水火土金木日月星辰龙虎鸟鱼马牛羊鹿蛇兔鸡狗猪鼠';
    while (options.length < 4) {
      const randomChar = randomChars[Math.floor(Math.random() * randomChars.length)];
      if (!options.includes(randomChar)) {
        options.push(randomChar);
      }
    }
    options = options.sort(() => Math.random() - 0.5);

    this.currentQuestion = {
      type: 'idiom',
      idiom: idiom.idiom,
      displayChars: displayChars,
      hint: idiom.hint || idiom.scene || '猜猜这是什么成语',
      correctAnswer: correctChar
    };
    this.options = options;

    console.log('[TimeChallengeScene] 加载成语题目:', idiom.idiom, '答案:', correctChar);
  }

  selectOption(option) {
    if (this.showFeedback) {
      console.log('[TimeChallengeScene] 正在显示反馈，忽略点击');
      return;
    }

    if (this.gameState !== 'playing') {
      console.log('[TimeChallengeScene] 游戏未在进行中');
      return;
    }

    console.log('[TimeChallengeScene] 选择选项:', option, '正确答案:', this.currentQuestion.correctAnswer);

    this.selectedOption = option;
    this.showFeedback = true;

    const isCorrect = option === this.currentQuestion.correctAnswer;
    this.feedbackCorrect = isCorrect;

    if (isCorrect) {
      audioManager.playSuccess();
      this.correctCount++;
      this.combo++;
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }
      // 计算得分：基础分 + 连击加成
      const baseScore = this.mode === 'poem' ? 100 : 80;
      const comboBonus = Math.min(this.combo - 1, 5) * 20;
      this.score += baseScore + comboBonus;
      console.log('[TimeChallengeScene] 答对! 得分:', this.score, '连击:', this.combo);
    } else {
      audioManager.playFail();
      this.wrongCount++;
      this.combo = 0;
      console.log('[TimeChallengeScene] 答错! 正确答案是:', this.currentQuestion.correctAnswer);
    }

    this.manager.render();

    // 延迟加载下一题 - 使用箭头函数确保 this 绑定正确
    const self = this;
    setTimeout(function() {
      if (self.gameState === 'playing') {
        console.log('[TimeChallengeScene] 加载下一题...');
        self.loadNextQuestion();
        self.manager.render();
      }
    }, 800);
  }

  endGame() {
    this.stopTimer();
    this.gameState = 'result';

    // 发放奖励
    const reward = this.calculateReward();
    dataManager.addResources(reward);

    audioManager.playLevelUp();
    this.manager.render();
  }

  calculateReward() {
    const baseReward = {
      poetryPoint: Math.floor(this.score / 10),
      wood: Math.floor(this.correctCount * 5),
      poetryNote: Math.floor(this.score / 200)
    };

    // 连击加成
    if (this.maxCombo >= 5) {
      baseReward.poetryNote += 2;
    }
    if (this.maxCombo >= 10) {
      baseReward.poetryNote += 3;
    }

    return baseReward;
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 背景
    this.renderBackground(ctx);

    // 顶部资源栏
    this.renderResourceBar(ctx);

    if (this.gameState === 'select') {
      this.renderModeSelect(ctx);
    } else if (this.gameState === 'playing') {
      this.renderPlaying(ctx);
    } else if (this.gameState === 'result') {
      this.renderResult(ctx);
    }

    // 底部导航
    this.renderNavBar(ctx);

    // 弹窗
    uiManager.renderModal(ctx);
  }

  renderBackground(ctx) {
    const { width, height } = this.canvas;

    let gradient;
    if (this.gameState === 'playing') {
      // 游戏中 - 紧张的红色调
      gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#FFE0E0');
      gradient.addColorStop(0.5, '#FFD0D0');
      gradient.addColorStop(1, '#FFC0C0');
    } else {
      // 选择/结果 - 温和的蓝色调
      gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#E3F2FD');
      gradient.addColorStop(0.5, '#BBDEFB');
      gradient.addColorStop(1, '#90CAF9');
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  renderModeSelect(ctx) {
    const { width, height } = this.canvas;

    // 标题
    ctx.fillStyle = '#1565C0';
    ctx.font = 'bold 26px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('⏱️ 限时挑战', width / 2, 100);

    ctx.fillStyle = '#1976D2';
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillText('选择挑战模式，在限定时间内获取高分！', width / 2, 130);

    // 模式卡片
    this.modeButtons = [];
    const modes = ['poem', 'idiom'];
    const cardWidth = width - 60;
    const cardHeight = 120;
    let cardY = 160;

    modes.forEach((mode, index) => {
      const config = CHALLENGE_MODES[mode];
      const y = cardY + index * (cardHeight + 20);

      // 卡片背景
      const cardGradient = ctx.createLinearGradient(30, y, 30, y + cardHeight);
      cardGradient.addColorStop(0, '#FFFFFF');
      cardGradient.addColorStop(1, '#F5F5F5');
      ctx.fillStyle = cardGradient;
      this.roundRect(ctx, 30, y, cardWidth, cardHeight, 16);
      ctx.fill();

      // 卡片边框
      ctx.strokeStyle = mode === 'poem' ? '#FF9800' : '#4CAF50';
      ctx.lineWidth = 3;
      this.roundRect(ctx, 30, y, cardWidth, cardHeight, 16);
      ctx.stroke();

      // 图标
      ctx.font = '40px "Microsoft YaHei"';
      ctx.textAlign = 'left';
      ctx.fillText(config.icon, 50, y + 55);

      // 模式名称
      ctx.fillStyle = '#333';
      ctx.font = 'bold 20px "Microsoft YaHei"';
      ctx.fillText(config.name, 110, y + 40);

      // 描述
      ctx.fillStyle = '#666';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.fillText(config.description, 110, y + 65);

      // 时间限制
      ctx.fillStyle = '#999';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillText(`⏱️ ${config.timeLimit}秒`, 110, y + 90);

      // 开始按钮
      const btnX = 30 + cardWidth - 80;
      const btnY = y + 35;
      const btnW = 60;
      const btnH = 40;

      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
      btnGradient.addColorStop(0, mode === 'poem' ? '#FFB74D' : '#81C784');
      btnGradient.addColorStop(1, mode === 'poem' ? '#FF9800' : '#4CAF50');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 10);
      ctx.fill();

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('开始', btnX + btnW / 2, btnY + 27);

      this.modeButtons.push({
        x: 30, y: y, width: cardWidth, height: cardHeight, mode: mode
      });
    });

    // 最高记录
    ctx.fillStyle = '#666';
    ctx.font = '14px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    const bestScore = dataManager.playerData.challengeBestScore || 0;
    ctx.fillText(`🏆 历史最高分: ${bestScore}`, width / 2, height - 130);
  }

  renderPlaying(ctx) {
    const { width, height } = this.canvas;
    const config = CHALLENGE_MODES[this.mode];

    // 顶部信息栏
    this.renderGameHeader(ctx);

    // 题目区域
    this.renderQuestion(ctx);

    // 选项区域
    this.renderOptions(ctx);
  }

  renderGameHeader(ctx) {
    const { width } = this.canvas;
    const headerY = 70;

    // 背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    this.roundRect(ctx, 15, headerY, width - 30, 70, 12);
    ctx.fill();

    // 时间（左侧）
    const timeColor = this.timeLeft <= 10 ? '#F44336' : '#FF9800';
    ctx.fillStyle = timeColor;
    ctx.font = 'bold 28px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText(`⏱️ ${this.timeLeft}`, 30, headerY + 45);

    // 分数（中间）
    ctx.fillStyle = '#1565C0';
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(`${this.score}分`, width / 2, headerY + 45);

    // 连击（右侧）
    if (this.combo > 1) {
      ctx.fillStyle = '#E91E63';
      ctx.font = 'bold 18px "Microsoft YaHei"';
      ctx.textAlign = 'right';
      ctx.fillText(`🔥 ${this.combo}连击`, width - 30, headerY + 45);
    }

    // 正确/错误统计
    ctx.font = '12px "Microsoft YaHei"';
    ctx.fillStyle = '#4CAF50';
    ctx.textAlign = 'left';
    ctx.fillText(`✓ ${this.correctCount}`, 30, headerY + 62);
    ctx.fillStyle = '#F44336';
    ctx.fillText(`✗ ${this.wrongCount}`, 80, headerY + 62);

    // 结束按钮（右下角）
    const endBtnX = width - 75;
    const endBtnY = headerY + 48;
    const endBtnW = 50;
    const endBtnH = 24;

    ctx.fillStyle = 'rgba(158, 158, 158, 0.8)';
    this.roundRect(ctx, endBtnX, endBtnY, endBtnW, endBtnH, 6);
    ctx.fill();

    ctx.fillStyle = '#FFF';
    ctx.font = '12px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('结束', endBtnX + endBtnW / 2, endBtnY + 17);

    // 记录结束按钮区域
    this.endButton = {
      x: endBtnX,
      y: endBtnY,
      width: endBtnW,
      height: endBtnH
    };
  }

  renderQuestion(ctx) {
    const { width } = this.canvas;
    const questionY = 160;

    // 题目背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    this.roundRect(ctx, 20, questionY, width - 40, 180, 16);
    ctx.fill();

    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 20, questionY, width - 40, 180, 16);
    ctx.stroke();

    if (this.currentQuestion.type === 'poem') {
      // 诗词题目
      ctx.fillStyle = '#8B4513';
      ctx.font = 'bold 16px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(this.currentQuestion.title, width / 2, questionY + 35);

      ctx.fillStyle = '#A0522D';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillText(this.currentQuestion.author, width / 2, questionY + 55);

      // 诗句（带空白）
      ctx.fillStyle = '#333';
      ctx.font = '18px "Microsoft YaHei"';
      const lines = this.wrapText(ctx, this.currentQuestion.displayText, width - 80);
      lines.forEach((line, i) => {
        ctx.fillText(line, width / 2, questionY + 90 + i * 28);
      });
    } else {
      // 成语题目
      ctx.fillStyle = '#1565C0';
      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('猜成语', width / 2, questionY + 30);

      // 成语字符
      const chars = this.currentQuestion.displayChars;
      const charSize = 50;
      const totalWidth = chars.length * charSize + (chars.length - 1) * 10;
      const startX = (width - totalWidth) / 2;

      chars.forEach((char, i) => {
        const x = startX + i * (charSize + 10);
        const y = questionY + 60;

        // 字符背景
        ctx.fillStyle = char === '?' ? '#FFF3E0' : '#E3F2FD';
        this.roundRect(ctx, x, y, charSize, charSize, 8);
        ctx.fill();
        ctx.strokeStyle = char === '?' ? '#FF9800' : '#90CAF9';
        ctx.lineWidth = 2;
        this.roundRect(ctx, x, y, charSize, charSize, 8);
        ctx.stroke();

        // 字符
        ctx.fillStyle = char === '?' ? '#FF9800' : '#1565C0';
        ctx.font = 'bold 28px "Microsoft YaHei"';
        ctx.fillText(char, x + charSize / 2, y + 38);
      });

      // 提示
      ctx.fillStyle = '#666';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.fillText(`💡 ${this.currentQuestion.hint}`, width / 2, questionY + 150);
    }
  }

  renderOptions(ctx) {
    const { width, height } = this.canvas;
    const optionY = 360;
    const optionSize = 65;
    const gap = 15;
    const totalWidth = this.options.length * optionSize + (this.options.length - 1) * gap;
    const startX = (width - totalWidth) / 2;

    this.optionButtons = [];

    this.options.forEach((option, i) => {
      const x = startX + i * (optionSize + gap);
      const y = optionY;

      let bgColor, borderColor, textColor;

      if (this.showFeedback) {
        if (option === this.currentQuestion.correctAnswer) {
          bgColor = '#C8E6C9';
          borderColor = '#4CAF50';
          textColor = '#2E7D32';
        } else if (option === this.selectedOption) {
          bgColor = '#FFCDD2';
          borderColor = '#F44336';
          textColor = '#C62828';
        } else {
          bgColor = '#F5F5F5';
          borderColor = '#E0E0E0';
          textColor = '#999';
        }
      } else {
        bgColor = '#FFFFFF';
        borderColor = '#2196F3';
        textColor = '#1565C0';
      }

      // 选项背景
      ctx.fillStyle = bgColor;
      this.roundRect(ctx, x, y, optionSize, optionSize, 12);
      ctx.fill();

      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 3;
      this.roundRect(ctx, x, y, optionSize, optionSize, 12);
      ctx.stroke();

      // 选项文字
      ctx.fillStyle = textColor;
      ctx.font = 'bold 28px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(option, x + optionSize / 2, y + 45);

      this.optionButtons.push({
        x: x, y: y, width: optionSize, height: optionSize, option: option
      });
    });

    // 反馈提示
    if (this.showFeedback) {
      ctx.font = 'bold 20px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      if (this.feedbackCorrect) {
        ctx.fillStyle = '#4CAF50';
        ctx.fillText('✓ 正确！', width / 2, optionY + optionSize + 40);
      } else {
        ctx.fillStyle = '#F44336';
        ctx.fillText(`✗ 正确答案: ${this.currentQuestion.correctAnswer}`, width / 2, optionY + optionSize + 40);
      }
    }
  }

  renderResult(ctx) {
    const { width, height } = this.canvas;

    // 结果面板背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    this.roundRect(ctx, 30, 100, width - 60, 380, 20);
    ctx.fill();

    ctx.strokeStyle = '#FFD54F';
    ctx.lineWidth = 4;
    this.roundRect(ctx, 30, 100, width - 60, 380, 20);
    ctx.stroke();

    // 标题
    ctx.fillStyle = '#FF8F00';
    ctx.font = 'bold 28px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🎉 挑战结束！', width / 2, 150);

    // 分数
    ctx.fillStyle = '#1565C0';
    ctx.font = 'bold 48px "Microsoft YaHei"';
    ctx.fillText(`${this.score}`, width / 2, 220);
    ctx.font = '16px "Microsoft YaHei"';
    ctx.fillText('总得分', width / 2, 245);

    // 统计信息
    const statsY = 280;
    ctx.font = '15px "Microsoft YaHei"';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'left';

    const statsX = 60;
    ctx.fillText(`✓ 答对: ${this.correctCount} 题`, statsX, statsY);
    ctx.fillText(`✗ 答错: ${this.wrongCount} 题`, statsX, statsY + 28);
    ctx.fillText(`🔥 最高连击: ${this.maxCombo}`, statsX, statsY + 56);

    // 奖励
    const reward = this.calculateReward();
    ctx.textAlign = 'right';
    const rewardX = width - 60;
    ctx.fillStyle = '#4CAF50';
    ctx.fillText(`📜 +${reward.poetryPoint}`, rewardX, statsY);
    ctx.fillText(`🪵 +${reward.wood}`, rewardX, statsY + 28);
    ctx.fillText(`📋 +${reward.poetryNote}`, rewardX, statsY + 56);

    // 更新最高分
    const bestScore = dataManager.playerData.challengeBestScore || 0;
    if (this.score > bestScore) {
      dataManager.playerData.challengeBestScore = this.score;
      dataManager.savePlayerData();

      ctx.fillStyle = '#E91E63';
      ctx.font = 'bold 16px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('🏆 新纪录！', width / 2, statsY + 90);
    }

    // 按钮
    this.resultButtons = [];

    // 再来一次按钮
    const btn1X = 50;
    const btn1Y = 420;
    const btnW = (width - 120) / 2;
    const btnH = 45;

    const btn1Gradient = ctx.createLinearGradient(btn1X, btn1Y, btn1X, btn1Y + btnH);
    btn1Gradient.addColorStop(0, '#FFB74D');
    btn1Gradient.addColorStop(1, '#FF9800');
    ctx.fillStyle = btn1Gradient;
    this.roundRect(ctx, btn1X, btn1Y, btnW, btnH, 10);
    ctx.fill();

    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('再来一次', btn1X + btnW / 2, btn1Y + 30);

    this.resultButtons.push({
      x: btn1X, y: btn1Y, width: btnW, height: btnH, action: 'retry'
    });

    // 返回按钮
    const btn2X = btn1X + btnW + 20;
    const btn2Gradient = ctx.createLinearGradient(btn2X, btn1Y, btn2X, btn1Y + btnH);
    btn2Gradient.addColorStop(0, '#90CAF9');
    btn2Gradient.addColorStop(1, '#2196F3');
    ctx.fillStyle = btn2Gradient;
    this.roundRect(ctx, btn2X, btn1Y, btnW, btnH, 10);
    ctx.fill();

    ctx.fillStyle = '#FFF';
    ctx.fillText('返回', btn2X + btnW / 2, btn1Y + 30);

    this.resultButtons.push({
      x: btn2X, y: btn1Y, width: btnW, height: btnH, action: 'back'
    });
  }

  wrapText(ctx, text, maxWidth) {
    const lines = [];
    let currentLine = '';

    for (const char of text) {
      const testLine = currentLine + char;
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = char;
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    return lines.slice(0, 3); // 最多3行
  }

  onTouchEnd(touch) {
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(touch.x, touch.y);
      this.manager.render();
      return;
    }

    if (this.gameState === 'select') {
      // 模式选择
      if (this.modeButtons) {
        for (const btn of this.modeButtons) {
          if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
              touch.y >= btn.y && touch.y <= btn.y + btn.height) {
            this.startGame(btn.mode);
            return;
          }
        }
      }
    } else if (this.gameState === 'playing') {
      // 结束按钮点击
      if (this.endButton) {
        if (touch.x >= this.endButton.x && touch.x <= this.endButton.x + this.endButton.width &&
            touch.y >= this.endButton.y && touch.y <= this.endButton.y + this.endButton.height) {
          // 提前结束挑战
          this.endGame();
          return;
        }
      }

      // 选项点击
      if (this.optionButtons && !this.showFeedback) {
        for (const btn of this.optionButtons) {
          if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
              touch.y >= btn.y && touch.y <= btn.y + btn.height) {
            this.selectOption(btn.option);
            return;
          }
        }
      }
    } else if (this.gameState === 'result') {
      // 结果按钮
      if (this.resultButtons) {
        for (const btn of this.resultButtons) {
          if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
              touch.y >= btn.y && touch.y <= btn.y + btn.height) {
            if (btn.action === 'retry') {
              this.startGame(this.mode);
            } else {
              this.gameState = 'select';
              this.manager.render();
            }
            return;
          }
        }
      }
    }

    super.onTouchEnd(touch);
  }
}

module.exports = TimeChallengeScene;
