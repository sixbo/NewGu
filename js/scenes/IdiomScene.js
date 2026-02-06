/**
 * IdiomScene - 成语大侦探场景
 * 从12个候选字中选择4个正确的字组成成语
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const taskManager = require('../managers/TaskManager');
const achievementManager = require('../managers/AchievementManager');
const uiManager = require('../managers/UIManager');
const audioManager = require('../managers/AudioManager');

class IdiomScene extends BaseScene {
  constructor() {
    super();
    this.currentIdiom = null;
    this.candidateChars = [];    // 12个候选字
    this.selectedChars = [];     // 已选择的字（最多4个）
    this.answerSlots = [];       // 4个答案槽位
    this.phase = 'playing';      // 游戏阶段: playing, judging, story, result
    this.score = 0;              // 当前得分
    this.streak = 0;             // 连续答对次数
    this.hintsUsed = 0;          // 已使用提示次数
    this.maxHints = 3;           // 最大提示次数
    this.timer = 0;              // 计时器
    this.timeLimit = 60;         // 时间限制（秒）
    this.timerInterval = null;   // 计时器间隔
    this.showingStory = false;   // 是否显示故事动画
    this.storyAlpha = 0;         // 故事动画透明度
  }

  onEnter(params) {
    super.onEnter(params);
    this.score = dataManager.getIdiomScore() || 0;
    this.streak = 0;
    this.hintsUsed = 0;
    this.loadNewIdiom();
  }

  onLeave() {
    super.onLeave();
    this.stopTimer();
  }

  /**
   * 加载新成语
   */
  loadNewIdiom() {
    this.currentIdiom = dataManager.getRandomUncompletedIdiom();
    if (!this.currentIdiom) {
      // 如果没有未完成的成语，随机获取一个
      this.currentIdiom = dataManager.getRandomIdiom();
    }
    this.initGame();
  }

  /**
   * 初始化游戏
   */
  initGame() {
    const { width, height } = this.canvas;

    this.phase = 'playing';
    this.selectedChars = [];
    this.showingStory = false;

    // 生成候选字（4个正确 + 8个干扰）
    this.generateCandidateChars();

    // 初始化答案槽位
    this.initAnswerSlots();

    // 初始化按钮
    this.initButtons();

    // 启动计时器
    this.startTimer();

    this.manager.render();
  }

  /**
   * 生成候选字
   */
  generateCandidateChars() {
    const { width } = this.canvas;
    const correctChars = this.currentIdiom.idiom.split('');

    // 获取干扰字
    const distractors = this.currentIdiom.distractors || this.generateDistractors(correctChars);

    // 合并并打乱
    const allChars = [...correctChars, ...distractors];
    this.shuffleArray(allChars);

    // 计算布局（3x4网格）
    const charWidth = 60;
    const charHeight = 60;
    const gap = 12;
    const cols = 4;
    const rows = 3;
    const gridWidth = cols * charWidth + (cols - 1) * gap;
    const startX = (width - gridWidth) / 2;
    const startY = 380;

    this.candidateChars = allChars.map((char, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return {
        id: index,
        char: char,
        x: startX + col * (charWidth + gap),
        y: startY + row * (charHeight + gap),
        width: charWidth,
        height: charHeight,
        selected: false,
        isCorrect: correctChars.includes(char),
        revealed: false  // 是否被提示揭示
      };
    });
  }

  /**
   * 生成干扰字
   */
  generateDistractors(correctChars) {
    // 常用汉字池
    const commonChars = '天地人和风云雨雪山水火木金土日月星辰春夏秋冬东西南北上下左右前后内外大小多少高低长短新旧好坏美丑善恶真假虚实动静快慢强弱轻重深浅远近明暗冷热干湿软硬甜苦酸辣香臭清浊';

    const distractors = [];
    const usedChars = new Set(correctChars);

    while (distractors.length < 8) {
      const randomChar = commonChars[Math.floor(Math.random() * commonChars.length)];
      if (!usedChars.has(randomChar)) {
        distractors.push(randomChar);
        usedChars.add(randomChar);
      }
    }

    return distractors;
  }

  /**
   * 初始化答案槽位
   */
  initAnswerSlots() {
    const { width } = this.canvas;
    const slotWidth = 60;
    const slotHeight = 60;
    const gap = 15;
    const totalWidth = 4 * slotWidth + 3 * gap;
    const startX = (width - totalWidth) / 2;
    const startY = 280;

    this.answerSlots = [];
    for (let i = 0; i < 4; i++) {
      this.answerSlots.push({
        id: i,
        x: startX + i * (slotWidth + gap),
        y: startY,
        width: slotWidth,
        height: slotHeight,
        charId: -1,
        correctChar: this.currentIdiom.idiom[i]
      });
    }
  }

  /**
   * 初始化按钮
   */
  initButtons() {
    const { width, height } = this.canvas;

    this.buttons = [];

    // 提示按钮
    this.addButton({
      x: width / 2 - 130,
      y: height - 180,
      width: 120,
      height: 45,
      text: `💡 提示 (${this.maxHints - this.hintsUsed})`,
      style: 'default',
      disabled: this.hintsUsed >= this.maxHints,
      onClick: () => this.useHint()
    });

    // 换一个按钮
    this.addButton({
      x: width / 2 + 10,
      y: height - 180,
      width: 120,
      height: 45,
      text: '🔄 换一个',
      style: 'default',
      onClick: () => this.skipIdiom()
    });
  }

  /**
   * 打乱数组
   */
  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  /**
   * 启动计时器
   */
  startTimer() {
    this.timer = this.timeLimit;
    this.stopTimer();

    this.timerInterval = setInterval(() => {
      if (this.phase === 'playing') {
        this.timer--;
        if (this.timer <= 0) {
          this.onTimeUp();
        }
        this.manager.render();
      }
    }, 1000);
  }

  /**
   * 停止计时器
   */
  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  /**
   * 时间到
   */
  onTimeUp() {
    this.stopTimer();
    this.phase = 'result';
    this.streak = 0;

    // 显示完整故事，弹窗支持滚动查看
    uiManager.showModal({
      title: '⏰ 时间到',
      content: `正确答案是：${this.currentIdiom.idiom}\n\n📖 成语典故：\n${this.currentIdiom.story}`,
      buttons: [{ text: '确定', type: 'primary' }],
      onButtonClick: () => {
        uiManager.hideModal();
        this.loadNewIdiom();
        this.manager.render();
      }
    });
    this.manager.render();
  }

  /**
   * 渲染场景
   */
  render(ctx) {
    const { width, height } = this.canvas;

    // 背景渐变
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#FFF8E7');
    gradient.addColorStop(1, '#FFE4C4');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 渲染顶部资源栏
    this.renderResourceBar(ctx);

    // 渲染标题
    this.renderTitle(ctx);

    // 渲染场景描述
    this.renderDescription(ctx);

    // 渲染计时器和分数
    this.renderTimerAndScore(ctx);

    // 渲染答案槽位
    this.renderAnswerSlots(ctx);

    // 渲染候选字
    this.renderCandidateChars(ctx);

    // 渲染按钮
    this.renderButtons(ctx);

    // 渲染底部导航栏
    this.renderNavBar(ctx);

    // 渲染悬浮PK按钮（支持拖拽）
    if (this.shouldShowPKButton()) {
      this.renderPKButton(ctx);
    }

    // 渲染故事动画
    if (this.showingStory) {
      this.renderStoryAnimation(ctx);
    }

    // 渲染弹窗
    uiManager.renderModal(ctx);

    // 渲染Toast提示
    uiManager.renderToast(ctx);
  }

  /**
   * 渲染标题
   */
  renderTitle(ctx) {
    const { width } = this.canvas;

    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🔍 成语大侦探', width / 2, 95);
  }

  /**
   * 渲染场景描述
   */
  renderDescription(ctx) {
    const { width } = this.canvas;

    // 描述背景
    ctx.fillStyle = 'rgba(139, 69, 19, 0.1)';
    this.roundRect(ctx, 20, 115, width - 40, 80, 10);
    ctx.fill();

    // 描述边框
    ctx.strokeStyle = '#D2691E';
    ctx.lineWidth = 1;
    this.roundRect(ctx, 20, 115, width - 40, 80, 10);
    ctx.stroke();

    // 描述文字
    ctx.fillStyle = '#5D3A1A';
    ctx.font = '15px "Microsoft YaHei"';
    ctx.textAlign = 'center';

    const description = this.currentIdiom.scene || this.currentIdiom.story;
    const lines = this.wrapText(ctx, description, width - 60);
    lines.forEach((line, i) => {
      ctx.fillText(line, width / 2, 145 + i * 22);
    });
  }

  /**
   * 文字换行
   */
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

  /**
   * 渲染计时器和分数
   */
  renderTimerAndScore(ctx) {
    const { width } = this.canvas;

    // 计时器
    const timerColor = this.timer <= 10 ? '#FF4444' : '#5D3A1A';
    ctx.fillStyle = timerColor;
    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText(`⏱️ ${this.timer}s`, 25, 220);

    // 分数
    ctx.fillStyle = '#DAA520';
    ctx.textAlign = 'center';
    ctx.fillText(`🏆 ${this.score}分`, width / 2, 220);

    // 连击
    if (this.streak > 0) {
      ctx.fillStyle = '#FF6347';
      ctx.textAlign = 'right';
      ctx.fillText(`🔥 ${this.streak}连击`, width - 25, 220);
    }
  }

  /**
   * 渲染答案槽位
   */
  renderAnswerSlots(ctx) {
    const { width } = this.canvas;

    // 标题
    ctx.fillStyle = '#5D3A1A';
    ctx.font = '16px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('请选择4个字组成成语', width / 2, 260);

    this.answerSlots.forEach((slot, index) => {
      // 槽位背景
      ctx.fillStyle = slot.charId >= 0 ? '#FFF8DC' : '#FFFFFF';
      this.roundRect(ctx, slot.x, slot.y, slot.width, slot.height, 10);
      ctx.fill();

      // 槽位边框
      ctx.strokeStyle = slot.charId >= 0 ? '#DAA520' : '#D2B48C';
      ctx.lineWidth = 2;
      ctx.setLineDash(slot.charId >= 0 ? [] : [5, 3]);
      this.roundRect(ctx, slot.x, slot.y, slot.width, slot.height, 10);
      ctx.stroke();
      ctx.setLineDash([]);

      // 如果有选中的字，显示
      if (slot.charId >= 0) {
        const selectedChar = this.candidateChars.find(c => c.id === slot.charId);
        if (selectedChar) {
          ctx.fillStyle = '#5D3A1A';
          ctx.font = 'bold 28px "Microsoft YaHei"';
          ctx.textAlign = 'center';
          ctx.fillText(selectedChar.char, slot.x + slot.width / 2, slot.y + slot.height / 2 + 10);
        }
      } else {
        // 显示序号
        ctx.fillStyle = '#CCC';
        ctx.font = '14px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText(index + 1, slot.x + slot.width / 2, slot.y + slot.height / 2 + 5);
      }
    });
  }

  /**
   * 渲染候选字
   */
  renderCandidateChars(ctx) {
    this.candidateChars.forEach(charObj => {
      // 字块背景
      let bgColor = '#FFFFFF';
      let borderColor = '#8B4513';

      if (charObj.selected) {
        bgColor = '#E8E8E8';
        borderColor = '#A0A0A0';
      } else if (charObj.revealed) {
        bgColor = '#90EE90';
        borderColor = '#228B22';
      }

      ctx.fillStyle = bgColor;
      this.roundRect(ctx, charObj.x, charObj.y, charObj.width, charObj.height, 10);
      ctx.fill();

      // 字块边框
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2;
      this.roundRect(ctx, charObj.x, charObj.y, charObj.width, charObj.height, 10);
      ctx.stroke();

      // 字符
      ctx.fillStyle = charObj.selected ? '#A0A0A0' : '#5D3A1A';
      ctx.font = 'bold 26px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(charObj.char, charObj.x + charObj.width / 2, charObj.y + charObj.height / 2 + 9);
    });
  }

  /**
   * 处理触摸结束
   */
  onTouchEnd(touch) {
    const { x, y } = touch;

    // 优先处理弹窗
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(x, y);
      this.manager.render();
      return;
    }

    // 处理故事动画点击
    if (this.showingStory) {
      if (this.storyBtn &&
          x >= this.storyBtn.x && x <= this.storyBtn.x + this.storyBtn.width &&
          y >= this.storyBtn.y && y <= this.storyBtn.y + this.storyBtn.height) {
        this.closeStory();
      }
      return;
    }

    // 游戏进行中才处理点击
    if (this.phase === 'playing') {
      // 检查是否点击了答案槽位（取消选择）
      for (const slot of this.answerSlots) {
        if (slot.charId >= 0 &&
            x >= slot.x && x <= slot.x + slot.width &&
            y >= slot.y && y <= slot.y + slot.height) {
          this.deselectChar(slot);
          this.manager.render();
          return;
        }
      }

      // 检查是否点击了候选字
      for (const charObj of this.candidateChars) {
        if (!charObj.selected &&
            x >= charObj.x && x <= charObj.x + charObj.width &&
            y >= charObj.y && y <= charObj.y + charObj.height) {
          this.selectChar(charObj);
          this.manager.render();
          return;
        }
      }
    }

    // 调用父类处理导航栏和按钮
    super.onTouchEnd(touch);
  }

  /**
   * 选择字符
   */
  selectChar(charObj) {
    // 找到第一个空槽位
    const emptySlot = this.answerSlots.find(slot => slot.charId < 0);
    if (!emptySlot) return;

    // 播放选择音效
    audioManager.playSelect();

    charObj.selected = true;
    emptySlot.charId = charObj.id;
    this.selectedChars.push(charObj);

    // 检查是否已选满4个字
    if (this.selectedChars.length === 4) {
      this.judgeAnswer();
    }
  }

  /**
   * 取消选择字符
   */
  deselectChar(slot) {
    const charObj = this.candidateChars.find(c => c.id === slot.charId);
    if (charObj) {
      charObj.selected = false;
      this.selectedChars = this.selectedChars.filter(c => c.id !== charObj.id);
    }
    slot.charId = -1;
  }

  /**
   * 判断答案
   */
  judgeAnswer() {
    this.phase = 'judging';
    this.stopTimer();

    // 获取用户答案
    const userAnswer = this.answerSlots.map(slot => {
      const charObj = this.candidateChars.find(c => c.id === slot.charId);
      return charObj ? charObj.char : '';
    }).join('');

    const isCorrect = userAnswer === this.currentIdiom.idiom;

    // 延迟显示结果
    setTimeout(() => {
      if (isCorrect) {
        this.onCorrectAnswer();
      } else {
        this.onWrongAnswer(userAnswer);
      }
    }, 500);
  }

  /**
   * 答对处理
   */
  onCorrectAnswer() {
    // 播放成功音效
    audioManager.playSuccess();

    this.streak++;

    // 计算得分（基础分 + 时间奖励 + 连击奖励）
    const baseScore = 10;
    const timeBonus = Math.floor(this.timer / 10) * 2;
    const streakBonus = Math.min(this.streak - 1, 5) * 3;
    const totalScore = baseScore + timeBonus + streakBonus;

    this.score += totalScore;
    dataManager.setIdiomScore(this.score);
    dataManager.completeIdiom(this.currentIdiom.id);

    // 通知任务系统
    if (taskManager && taskManager.onIdiomComplete) {
      taskManager.onIdiomComplete();
    }

    // 更新成就进度
    achievementManager.incrementProgress('idiom_complete');
    // 更新连击记录
    achievementManager.updateProgress('maxIdiomStreak', this.streak);

    // 显示故事动画
    this.showStory(totalScore, timeBonus, streakBonus);
  }

  /**
   * 答错处理
   */
  onWrongAnswer(userAnswer) {
    // 播放失败音效
    audioManager.playFail();

    this.streak = 0;
    this.phase = 'result';

    uiManager.showAlert(
      `❌ 答案不对哦~\n\n你的答案：${userAnswer}\n正确答案：${this.currentIdiom.idiom}\n\n${this.currentIdiom.story}`,
      () => {
        this.loadNewIdiom();
        this.manager.render();
      }
    );
    this.manager.render();
  }

  /**
   * 显示故事动画
   */
  showStory(totalScore, timeBonus, streakBonus) {
    this.showingStory = true;
    this.storyAlpha = 0;
    this.storyScore = totalScore;
    this.storyTimeBonus = timeBonus;
    this.storyStreakBonus = streakBonus;
    this.manager.render();
  }

  /**
   * 渲染故事动画
   */
  renderStoryAnimation(ctx) {
    const { width, height } = this.canvas;
    const idiom = this.currentIdiom;

    // 全屏半透明背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.fillRect(0, 0, width, height);

    // 故事卡片背景
    const cardX = 20;
    const cardY = 100;
    const cardW = width - 40;
    const cardH = height - 220;

    const bgGradient = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
    bgGradient.addColorStop(0, '#FFF8DC');
    bgGradient.addColorStop(1, '#FFE4B5');
    ctx.fillStyle = bgGradient;
    this.roundRect(ctx, cardX, cardY, cardW, cardH, 20);
    ctx.fill();

    // 卡片边框
    ctx.strokeStyle = '#DAA520';
    ctx.lineWidth = 3;
    this.roundRect(ctx, cardX, cardY, cardW, cardH, 20);
    ctx.stroke();

    // 成功标题
    ctx.fillStyle = '#228B22';
    ctx.font = 'bold 28px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('🎉 答对了！', width / 2, cardY + 50);

    // 成语
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 36px "Microsoft YaHei"';
    ctx.fillText(idiom.idiom, width / 2, cardY + 110);

    // 拼音
    if (idiom.pinyin) {
      ctx.fillStyle = '#A0522D';
      ctx.font = '16px "Microsoft YaHei"';
      ctx.fillText(idiom.pinyin, width / 2, cardY + 145);
    }

    // 分隔线
    ctx.strokeStyle = '#DEB887';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cardX + 30, cardY + 165);
    ctx.lineTo(cardX + cardW - 30, cardY + 165);
    ctx.stroke();

    // 释义（使用scene字段作为场景描述）
    ctx.fillStyle = '#5D3A1A';
    ctx.font = '16px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    const meaningLines = this.wrapText(ctx, `【场景】${idiom.scene}`, cardW - 60);
    meaningLines.forEach((line, i) => {
      ctx.fillText(line, cardX + 30, cardY + 195 + i * 24);
    });

    // 典故/出处
    if (idiom.story) {
      ctx.fillStyle = '#696969';
      ctx.font = '14px "Microsoft YaHei"';
      const storyLines = this.wrapText(ctx, `【典故】${idiom.story}`, cardW - 60);
      const storyStartY = cardY + 195 + meaningLines.length * 24 + 20;
      storyLines.forEach((line, i) => {
        ctx.fillText(line, cardX + 30, storyStartY + i * 22);
      });
    }

    // 得分详情
    ctx.textAlign = 'center';
    ctx.fillStyle = '#DAA520';
    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.fillText(`+${this.storyScore} 分`, width / 2, cardY + cardH - 80);

    ctx.fillStyle = '#888';
    ctx.font = '14px "Microsoft YaHei"';
    let bonusText = '基础分 +10';
    if (this.storyTimeBonus > 0) bonusText += ` | 时间奖励 +${this.storyTimeBonus}`;
    if (this.storyStreakBonus > 0) bonusText += ` | 连击奖励 +${this.storyStreakBonus}`;
    ctx.fillText(bonusText, width / 2, cardY + cardH - 55);

    // 继续按钮
    const btnX = width / 2 - 80;
    const btnY = height - 100;
    const btnW = 160;
    const btnH = 50;

    this.storyBtn = { x: btnX, y: btnY, width: btnW, height: btnH };

    ctx.fillStyle = '#8B4513';
    this.roundRect(ctx, btnX, btnY, btnW, btnH, 12);
    ctx.fill();

    ctx.strokeStyle = '#5D3A1A';
    ctx.lineWidth = 2;
    this.roundRect(ctx, btnX, btnY, btnW, btnH, 12);
    ctx.stroke();

    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 18px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('继续挑战 →', width / 2, btnY + 32);
  }

  /**
   * 关闭故事动画
   */
  closeStory() {
    this.showingStory = false;
    this.loadNewIdiom();
    this.manager.render();
  }

  /**
   * 使用提示
   */
  useHint() {
    if (this.hintsUsed >= this.maxHints) {
      uiManager.showAlert('提示次数已用完！');
      this.manager.render();
      return;
    }

    // 找到一个未被选中且是正确答案的字
    const correctChars = this.currentIdiom.idiom.split('');
    const unrevealedCorrect = this.candidateChars.find(c =>
      !c.selected && !c.revealed && correctChars.includes(c.char)
    );

    if (unrevealedCorrect) {
      unrevealedCorrect.revealed = true;
      this.hintsUsed++;

      // 更新提示按钮
      this.initButtons();

      uiManager.showToast(`💡 提示：「${unrevealedCorrect.char}」是正确的字`);
    } else {
      uiManager.showAlert('没有更多可提示的字了！');
    }

    this.manager.render();
  }

  /**
   * 跳过当前成语
   */
  skipIdiom() {
    this.streak = 0;
    this.loadNewIdiom();
  }

  /**
   * 更新场景
   */
  update(dt) {
    // 故事动画淡入效果
    if (this.showingStory && this.storyAlpha < 1) {
      this.storyAlpha = Math.min(1, this.storyAlpha + dt * 3);
    }
  }
}

module.exports = IdiomScene;
