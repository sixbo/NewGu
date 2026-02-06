/**
 * PuzzleScene - 答题/拼诗场景
 * 乱序拼诗玩法，拖拽字块到正确位置
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const taskManager = require('../managers/TaskManager');
const uiManager = require('../managers/UIManager');
const adManager = require('../managers/AdManager');
const audioManager = require('../managers/AudioManager');

// 安全加载拼音工具（避免加载失败导致整个场景崩溃）
let pinyinUtil = null;
try {
  pinyinUtil = require('../utils/PinyinUtil');
} catch (e) {
  console.log('[PuzzleScene] PinyinUtil加载失败:', e);
  // 提供一个空的fallback
  pinyinUtil = {
    getPinyin: () => '',
    isChinese: (char) => /[\u4e00-\u9fa5]/.test(char)
  };
}

class PuzzleScene extends BaseScene {
  constructor() {
    super();
    this.currentPoem = null;
    this.wordBlocks = [];
    this.answerSlots = [];
    this.draggingBlock = null;
    this.dragOffsetX = 0;
    this.dragOffsetY = 0;
    this.showingPoetryScene = false;
    this.poetrySceneBtn = null;
    this.doubleRewardBtn = null;  // 双倍奖励按钮
    this.pendingReward = null;    // 待领取的奖励
    // 点击飞入相关
    this.touchStartX = 0;
    this.touchStartY = 0;
    this.isDragging = false;
    this.touchedBlock = null;
    // 诗词滚动相关
    this.poemScrollY = 0;         // 诗词区域滚动偏移
    this.poemScrolling = false;   // 是否正在滚动诗词
    this.poemTouchStartY = 0;     // 诗词区域触摸起始Y
    this.poemScrollStartY = 0;    // 滚动起始偏移
    // 诗词意境展示滚动相关
    this.sceneScrollY = 0;        // 意境展示滚动偏移
    this.sceneScrolling = false;  // 是否正在滚动意境展示
    this.sceneTouchStartY = 0;    // 意境展示触摸起始Y
    this.sceneScrollStartY = 0;   // 意境展示滚动起始偏移
    this.sceneContentHeight = 0;  // 意境展示内容总高度
    this.sceneViewHeight = 0;     // 意境展示可视区域高度
    // 诗词朗读相关
    this.speakerBtn = null;       // 小喇叭按钮区域
    this.isSpeaking = false;      // 是否正在朗读
  }

  onEnter(params) {
    super.onEnter(params);
    // 如果传入了指定的诗词ID，则加载该诗词
    if (params && params.poemId) {
      this.loadPoemById(params.poemId);
    } else {
      this.loadNewPoem();
    }
  }

  /**
   * 根据ID加载指定诗词
   * @param {number|string} poemId - 诗词ID
   */
  loadPoemById(poemId) {
    const poem = dataManager.getPoemById(poemId);
    if (poem) {
      this.currentPoem = poem;
    } else {
      // 如果找不到指定诗词，则随机加载一首
      this.currentPoem = dataManager.getRandomUncompletedPoem();
      if (!this.currentPoem) {
        this.currentPoem = dataManager.getAllPoems()[0];
      }
    }
    this.initPuzzle();
  }

  loadNewPoem() {
    this.currentPoem = dataManager.getRandomUncompletedPoem();
    if (!this.currentPoem) {
      this.currentPoem = dataManager.getAllPoems()[0];
    }
    this.initPuzzle();
  }

  initPuzzle() {
    const { width, height } = this.canvas;

    // 重置滚动位置
    this.poemScrollY = 0;

    // 先计算诗词行数，确定动态布局
    const puzzleSentence = this.currentPoem.puzzleSentence;
    const hiddenText = this.currentPoem.fullText.replace(puzzleSentence, '＿'.repeat(puzzleSentence.length));
    const poemLines = hiddenText.split(/(?<=[，。？！、；])/g).filter(line => line.trim());

    // 根据诗词长度自适应调整参数
    const lineCount = poemLines.length;
    let poemLineHeight, fontSize, pinyinSize, charWidth;

    // 计算可用的诗词显示区域高度（屏幕高度 - 顶部资源栏 - 底部答题区 - 导航栏）
    const availableHeight = height - 70 - 220 - 80; // 约330px可用于诗词
    const maxVisibleLines = 8; // 最多显示8行，超出则滚动

    if (lineCount <= 6) {
      // 短诗词：正常大小
      poemLineHeight = 42;
      fontSize = 17;
      pinyinSize = 8;
      charWidth = 28;
    } else if (lineCount <= 10) {
      // 中等长度：稍微缩小
      poemLineHeight = 36;
      fontSize = 15;
      pinyinSize = 7;
      charWidth = 24;
    } else {
      // 长诗词：进一步缩小，启用滚动
      poemLineHeight = 32;
      fontSize = 14;
      pinyinSize = 6;
      charWidth = 22;
    }

    const poemStartY = 165;
    const actualPoemHeight = lineCount * poemLineHeight;
    const maxPoemHeight = maxVisibleLines * poemLineHeight;
    const displayPoemHeight = Math.min(actualPoemHeight, maxPoemHeight);
    const poemEndY = poemStartY + displayPoemHeight;

    // 保存诗词布局信息
    this.poemLayout = {
      poemStartY: poemStartY,
      poemEndY: poemEndY,
      poemLineHeight: poemLineHeight,
      fontSize: fontSize,
      pinyinSize: pinyinSize,
      charWidth: charWidth,
      lineCount: lineCount,
      actualPoemHeight: actualPoemHeight,
      displayPoemHeight: displayPoemHeight,
      maxScrollY: Math.max(0, actualPoemHeight - displayPoemHeight),
      needsScroll: actualPoemHeight > displayPoemHeight,
      poemLines: poemLines
    };

    // 初始化乱序字块
    this.wordBlocks = [];
    const scrambled = [...this.currentPoem.scrambledWords];

    // 使用 Fisher-Yates 洗牌算法真正随机打乱顺序
    for (let i = scrambled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [scrambled[i], scrambled[j]] = [scrambled[j], scrambled[i]];
    }

    // 根据字数动态计算字块大小和间距
    const charCount = scrambled.length;
    const maxWidth = width - 40; // 左右各留20px边距
    const baseBlockSize = 52;
    const baseGap = 8;

    // 计算需要的总宽度
    let blockWidth, blockHeight, gap;
    const neededWidth = charCount * (baseBlockSize + baseGap);

    if (neededWidth > maxWidth) {
      // 需要缩小，按比例调整
      const scale = maxWidth / neededWidth;
      blockWidth = Math.floor(baseBlockSize * scale);
      blockHeight = blockWidth;
      gap = Math.floor(baseGap * scale);
    } else {
      blockWidth = baseBlockSize;
      blockHeight = baseBlockSize;
      gap = baseGap;
    }

    // 确保最小尺寸
    blockWidth = Math.max(blockWidth, 38);
    blockHeight = Math.max(blockHeight, 38);
    gap = Math.max(gap, 5);

    const totalBlockWidth = charCount * blockWidth + (charCount - 1) * gap;
    const startX = (width - totalBlockWidth) / 2;
    // 字块起始Y位置：诗词结束后留出空间
    const startY = poemEndY + 55;

    scrambled.forEach((char, index) => {
      this.wordBlocks.push({
        id: index,
        char: char,
        x: startX + index * (blockWidth + gap),
        y: startY,
        originX: startX + index * (blockWidth + gap),
        originY: startY,
        width: blockWidth,
        height: blockHeight,
        inSlot: -1
      });
    });

    // 初始化答案槽位（使用相同的尺寸）
    this.answerSlots = [];
    const slotTotalWidth = this.currentPoem.puzzleSentence.length * blockWidth + (this.currentPoem.puzzleSentence.length - 1) * gap;
    const slotStartX = (width - slotTotalWidth) / 2;
    // 答案槽位Y位置：字块下方
    const slotY = startY + blockHeight + 25;

    for (let i = 0; i < this.currentPoem.puzzleSentence.length; i++) {
      this.answerSlots.push({
        id: i,
        x: slotStartX + i * (blockWidth + gap),
        y: slotY,
        width: blockWidth,
        height: blockHeight,
        blockId: -1,
        correctChar: this.currentPoem.puzzleSentence[i]
      });
    }

    // 保存当前字块尺寸供渲染使用
    this.blockSize = { width: blockWidth, height: blockHeight, gap: gap };

    // 添加按钮（导航栏高度80px，按钮需要在导航栏上方）- 横向排列
    this.buttons = [];
    this.addButton({
      x: width / 2 - 130,
      y: height - 160,
      width: 120,
      height: 45,
      text: '✅ 提交答案',
      style: 'primary',
      onClick: () => this.submitAnswer()
    });

    this.addButton({
      x: width / 2 + 10,
      y: height - 160,
      width: 120,
      height: 45,
      text: '🔄 换一首',
      style: 'default',
      onClick: () => this.loadNewPoem()
    });
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 背景渐变
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#F8F4E8');
    gradient.addColorStop(0.5, '#F0E8D8');
    gradient.addColorStop(1, '#E8DCC8');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 装饰性背景图案
    ctx.fillStyle = 'rgba(139, 69, 19, 0.03)';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(width * 0.2 + i * 80, 200, 60, 0, Math.PI * 2);
      ctx.fill();
    }

    // 渲染顶部资源栏
    this.renderResourceBar(ctx);

    // 使用保存的诗词布局信息
    const layout = this.poemLayout;
    const poemLines = layout.poemLines;
    const poemLineHeight = layout.poemLineHeight;
    const poemStartY = layout.poemStartY;
    const poemEndY = layout.poemEndY;
    const fontSize = layout.fontSize;
    const pinyinSize = layout.pinyinSize;
    const charWidth = layout.charWidth;
    const puzzleSentence = this.currentPoem.puzzleSentence;

    // 诗词卡片背景（固定高度）
    const cardTop = 70;
    const cardHeight = poemEndY - cardTop + 10;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    this.roundRect(ctx, 20, cardTop, width - 40, cardHeight, 15);
    ctx.fill();
    ctx.strokeStyle = 'rgba(139, 69, 19, 0.25)';
    ctx.lineWidth = 1.5;
    this.roundRect(ctx, 20, cardTop, width - 40, cardHeight, 15);
    ctx.stroke();

    // 诗词标题（更优雅的样式）
    ctx.fillStyle = '#4A2A10';
    ctx.font = 'bold 24px "KaiTi", "楷体", "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(`《${this.currentPoem.title}》`, width / 2, 96);

    // 作者
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#8B7355';
    const authorText = `〔${this.currentPoem.dynasty}〕${this.currentPoem.author}`;
    ctx.fillText(authorText, width / 2, 118);

    // 装饰分隔线
    const decorLineY = 132;
    ctx.strokeStyle = 'rgba(139, 69, 19, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 100, decorLineY);
    ctx.lineTo(width / 2 - 8, decorLineY);
    ctx.moveTo(width / 2 + 8, decorLineY);
    ctx.lineTo(width / 2 + 100, decorLineY);
    ctx.stroke();
    // 中间小菱形装饰
    ctx.fillStyle = 'rgba(139, 69, 19, 0.4)';
    ctx.beginPath();
    ctx.moveTo(width / 2, decorLineY - 4);
    ctx.lineTo(width / 2 + 4, decorLineY);
    ctx.lineTo(width / 2, decorLineY + 4);
    ctx.lineTo(width / 2 - 4, decorLineY);
    ctx.closePath();
    ctx.fill();

    // 绘制诗文（带拼音和滚动支持）
    ctx.save();
    // 设置裁剪区域（诗词显示区域）
    const clipTop = poemStartY - 25;
    const clipHeight = layout.displayPoemHeight + 10;
    ctx.beginPath();
    ctx.rect(20, clipTop, width - 40, clipHeight);
    ctx.clip();

    const hiddenText = this.currentPoem.fullText.replace(puzzleSentence, '＿'.repeat(puzzleSentence.length));

    poemLines.forEach((line, i) => {
      const lineY = poemStartY + i * poemLineHeight - this.poemScrollY;

      // 只渲染可见区域内的行
      if (lineY < clipTop - poemLineHeight || lineY > clipTop + clipHeight + poemLineHeight) {
        return;
      }

      const isBlankLine = line.includes('＿');

      // 计算每个字符的宽度和起始位置
      ctx.font = `${fontSize}px "KaiTi", "楷体", "STKaiti", "Microsoft YaHei"`;
      const totalWidth = line.length * charWidth;
      const startX = (width - totalWidth) / 2 + charWidth / 2;

      // 逐字绘制，带拼音
      for (let j = 0; j < line.length; j++) {
        const char = line[j];
        const charX = startX + j * charWidth;

        // 绘制拼音（在汉字上方）
        if (pinyinUtil.isChinese(char)) {
          const pinyin = pinyinUtil.getPinyin(char);
          if (pinyin) {
            ctx.fillStyle = isBlankLine ? '#C9A227' : '#A0907A';
            ctx.font = `${pinyinSize}px "Microsoft YaHei"`;
            ctx.textAlign = 'center';
            ctx.fillText(pinyin, charX, lineY - fontSize - 2);
          }
        }

        // 绘制汉字
        if (isBlankLine) {
          ctx.fillStyle = '#B8860B';
          ctx.font = `bold ${fontSize}px "KaiTi", "楷体", "STKaiti", "Microsoft YaHei"`;
        } else {
          ctx.fillStyle = '#5D4E37';
          ctx.font = `${fontSize}px "KaiTi", "楷体", "STKaiti", "Microsoft YaHei"`;
        }
        ctx.textAlign = 'center';
        ctx.fillText(char, charX, lineY);
      }
    });

    ctx.restore();

    // 如果需要滚动，显示滚动提示
    if (layout.needsScroll) {
      // 滚动条
      const scrollBarHeight = 40;
      const scrollBarX = width - 35;
      const scrollProgress = this.poemScrollY / layout.maxScrollY;
      const scrollBarY = clipTop + scrollProgress * (clipHeight - scrollBarHeight);

      ctx.fillStyle = 'rgba(139, 69, 19, 0.2)';
      this.roundRect(ctx, scrollBarX, clipTop, 6, clipHeight, 3);
      ctx.fill();

      ctx.fillStyle = 'rgba(139, 69, 19, 0.5)';
      this.roundRect(ctx, scrollBarX, scrollBarY, 6, scrollBarHeight, 3);
      ctx.fill();

      // 滚动提示文字
      if (this.poemScrollY < layout.maxScrollY - 5) {
        ctx.fillStyle = 'rgba(139, 69, 19, 0.4)';
        ctx.font = '10px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText('↓ 下滑查看', width / 2, poemEndY - 5);
      }
    }

    // 分隔线（渐变）
    const lineY = poemEndY + 15;
    const lineGradient = ctx.createLinearGradient(40, lineY, width - 40, lineY);
    lineGradient.addColorStop(0, 'rgba(212, 196, 168, 0.2)');
    lineGradient.addColorStop(0.5, 'rgba(212, 196, 168, 0.8)');
    lineGradient.addColorStop(1, 'rgba(212, 196, 168, 0.2)');
    ctx.strokeStyle = lineGradient;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, lineY);
    ctx.lineTo(width - 40, lineY);
    ctx.stroke();

    // 渲染答案槽位
    this.renderAnswerSlots(ctx);

    // 渲染字块
    this.wordBlocks.forEach(block => {
      if (this.draggingBlock !== block) {
        this.renderWordBlock(ctx, block);
      }
    });

    // 渲染正在拖拽的字块
    if (this.draggingBlock) {
      this.renderWordBlock(ctx, this.draggingBlock, true);
    }

    // 渲染按钮
    this.renderButtons(ctx);

    // 渲染底部导航栏
    this.renderNavBar(ctx);

    // 渲染悬浮PK按钮（支持拖拽）
    if (this.shouldShowPKButton()) {
      this.renderPKButton(ctx);
    }

    // 渲染诗词意境展示（在弹窗之前）
    if (this.showingPoetryScene) {
      this.renderPoetryScene(ctx);
    }

    // 渲染弹窗
    uiManager.renderModal(ctx);
  }

  renderAnswerSlots(ctx) {
    const { width } = this.canvas;

    // 拼字区标题（显示在字块上方）
    if (this.wordBlocks.length > 0) {
      const blockY = this.wordBlocks[0].originY;
      ctx.fillStyle = 'rgba(139, 69, 19, 0.08)';
      this.roundRect(ctx, width / 2 - 45, blockY - 28, 90, 22, 11);
      ctx.fill();

      ctx.fillStyle = '#8B6914';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('✨ 拼出诗句 ✨', width / 2, blockY - 12);
    }

    // 答案区标题
    ctx.fillStyle = 'rgba(139, 69, 19, 0.08)';
    this.roundRect(ctx, width / 2 - 40, this.answerSlots[0].y - 26, 80, 20, 10);
    ctx.fill();

    ctx.fillStyle = '#8B4513';
    ctx.font = '12px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('📝 答案区', width / 2, this.answerSlots[0].y - 11);

    this.answerSlots.forEach((slot, index) => {
      // 槽位阴影
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 3;

      // 槽位背景渐变
      let slotGradient;
      if (slot.blockId >= 0) {
        slotGradient = ctx.createLinearGradient(slot.x, slot.y, slot.x, slot.y + slot.height);
        slotGradient.addColorStop(0, '#E8F5E8');
        slotGradient.addColorStop(1, '#C8E8C8');
      } else {
        slotGradient = ctx.createLinearGradient(slot.x, slot.y, slot.x, slot.y + slot.height);
        slotGradient.addColorStop(0, '#FFFFFF');
        slotGradient.addColorStop(1, '#F5F0E6');
      }
      ctx.fillStyle = slotGradient;
      this.roundRect(ctx, slot.x, slot.y, slot.width, slot.height, 10);
      ctx.fill();

      // 重置阴影
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // 槽位边框
      ctx.strokeStyle = slot.blockId >= 0 ? '#4CAF50' : '#C4A484';
      ctx.lineWidth = 2;
      ctx.setLineDash(slot.blockId >= 0 ? [] : [6, 4]);
      this.roundRect(ctx, slot.x, slot.y, slot.width, slot.height, 10);
      ctx.stroke();
      ctx.setLineDash([]);

      // 序号标签
      ctx.fillStyle = 'rgba(139, 69, 19, 0.6)';
      ctx.font = 'bold 12px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(index + 1, slot.x + slot.width / 2, slot.y + slot.height + 16);
    });
  }

  renderWordBlock(ctx, block, isDragging = false) {
    let x = block.x;
    let y = block.y;

    if (block.inSlot >= 0 && !isDragging) {
      const slot = this.answerSlots[block.inSlot];
      x = slot.x;
      y = slot.y;
    }

    // 拖拽时的阴影效果
    if (isDragging) {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      ctx.shadowBlur = 15;
      ctx.shadowOffsetX = 6;
      ctx.shadowOffsetY = 6;
    } else {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
    }

    // 字块背景渐变
    const blockGradient = ctx.createLinearGradient(x, y, x, y + block.height);
    if (isDragging) {
      blockGradient.addColorStop(0, '#FFE8B5');
      blockGradient.addColorStop(1, '#FFD080');
    } else {
      blockGradient.addColorStop(0, '#FFFAF0');
      blockGradient.addColorStop(1, '#FFF0D0');
    }
    ctx.fillStyle = blockGradient;
    this.roundRect(ctx, x, y, block.width, block.height, 12);
    ctx.fill();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // 内部高光效果
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    this.roundRect(ctx, x + 3, y + 3, block.width - 6, block.height / 2 - 3, 9);
    ctx.fill();

    // 字块边框
    ctx.strokeStyle = isDragging ? '#DAA520' : '#C4A060';
    ctx.lineWidth = isDragging ? 3 : 2;
    this.roundRect(ctx, x, y, block.width, block.height, 12);
    ctx.stroke();

    // 文字阴影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    // 文字
    ctx.fillStyle = '#5D3A1A';
    ctx.font = 'bold 28px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(block.char, x + block.width / 2, y + block.height / 2 + 10);

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  }

  onTouchStart(touch) {
    const { x, y } = touch;

    if (uiManager.hasModal()) return;

    // 处理诗词意境展示页面的滚动
    if (this.showingPoetryScene) {
      const { height } = this.canvas;
      const cardTop = 60;
      const cardBottom = height - 160;
      const scrollAreaTop = cardTop + 70;
      const scrollAreaBottom = cardBottom - 20;

      // 检查是否在滚动区域内
      if (x >= 20 && x <= this.canvas.width - 20 && y >= scrollAreaTop && y <= scrollAreaBottom) {
        this.sceneScrolling = true;
        this.sceneTouchStartY = y;
        this.sceneScrollStartY = this.sceneScrollY;
        return;
      }
      return;
    }

    // 先检查PK按钮拖拽
    if (this.pkButton && this.shouldShowPKButton()) {
      const btn = this.pkButton;
      if (x >= btn.x && x <= btn.x + btn.width &&
          y >= btn.y && y <= btn.y + btn.height) {
        // 调用父类处理PK按钮
        super.onTouchStart(touch);
        return;
      }
    }

    // 检查是否在诗词滚动区域内
    const layout = this.poemLayout;
    if (layout && layout.needsScroll) {
      const clipTop = layout.poemStartY - 25;
      const clipHeight = layout.displayPoemHeight + 10;
      if (x >= 20 && x <= this.canvas.width - 20 && y >= clipTop && y <= clipTop + clipHeight) {
        this.poemScrolling = true;
        this.poemTouchStartY = y;
        this.poemScrollStartY = this.poemScrollY;
        return;
      }
    }

    // 记录触摸起始位置，用于判断是点击还是拖拽
    this.touchStartX = x;
    this.touchStartY = y;
    this.isDragging = false;

    for (let i = this.wordBlocks.length - 1; i >= 0; i--) {
      const block = this.wordBlocks[i];
      let blockX = block.x;
      let blockY = block.y;

      if (block.inSlot >= 0) {
        const slot = this.answerSlots[block.inSlot];
        blockX = slot.x;
        blockY = slot.y;
      }

      if (x >= blockX && x <= blockX + block.width &&
          y >= blockY && y <= blockY + block.height) {
        this.draggingBlock = block;
        this.dragOffsetX = x - blockX;
        this.dragOffsetY = y - blockY;
        this.touchedBlock = block; // 记录被点击的字块

        this.manager.render();
        return;
      }
    }
  }

  onTouchMove(touch) {
    // 处理诗词意境展示页面的滚动
    if (this.sceneScrolling && this.showingPoetryScene) {
      const maxScrollY = Math.max(0, this.sceneContentHeight - this.sceneViewHeight);
      const deltaY = this.sceneTouchStartY - touch.y;
      this.sceneScrollY = Math.max(0, Math.min(maxScrollY, this.sceneScrollStartY + deltaY));
      this.manager.render();
      return;
    }

    // 处理诗词区域滚动
    if (this.poemScrolling && this.poemLayout && this.poemLayout.needsScroll) {
      const deltaY = this.poemTouchStartY - touch.y;
      this.poemScrollY = Math.max(0, Math.min(this.poemLayout.maxScrollY, this.poemScrollStartY + deltaY));
      this.manager.render();
      return;
    }

    // 先检查是否在拖拽PK按钮
    if (this.isDraggingPK) {
      super.onTouchMove(touch);
      return;
    }

    if (this.draggingBlock) {
      // 检测是否开始拖拽（移动超过10像素）
      const dx = Math.abs(touch.x - this.touchStartX);
      const dy = Math.abs(touch.y - this.touchStartY);
      if (dx > 10 || dy > 10) {
        this.isDragging = true;
        // 开始拖拽时，从槽位中移除
        if (this.draggingBlock.inSlot >= 0) {
          this.answerSlots[this.draggingBlock.inSlot].blockId = -1;
          this.draggingBlock.inSlot = -1;
        }
      }

      if (this.isDragging) {
        this.draggingBlock.x = touch.x - this.dragOffsetX;
        this.draggingBlock.y = touch.y - this.dragOffsetY;
        this.manager.render();
      }
    }
  }

  onTouchEnd(touch) {
    const { x, y } = touch;

    // 结束诗词意境展示滚动
    if (this.sceneScrolling) {
      this.sceneScrolling = false;
      return;
    }

    // 结束诗词滚动
    if (this.poemScrolling) {
      this.poemScrolling = false;
      return;
    }

    // 先检查PK按钮拖拽结束
    if (this.isDraggingPK) {
      super.onTouchEnd(touch);
      return;
    }

    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(x, y);
      this.manager.render();
      return;
    }

    // 处理诗词意境展示的点击
    if (this.showingPoetryScene) {
      // 检查小喇叭按钮
      if (this.speakerBtn &&
          x >= this.speakerBtn.x && x <= this.speakerBtn.x + this.speakerBtn.width &&
          y >= this.speakerBtn.y && y <= this.speakerBtn.y + this.speakerBtn.height) {
        this.togglePoemSpeech();
        return;
      }
      // 检查双倍奖励按钮
      if (this.doubleRewardBtn &&
          x >= this.doubleRewardBtn.x && x <= this.doubleRewardBtn.x + this.doubleRewardBtn.width &&
          y >= this.doubleRewardBtn.y && y <= this.doubleRewardBtn.y + this.doubleRewardBtn.height) {
        this.watchAdForDoubleReward();
        return;
      }
      // 检查普通领取按钮
      if (this.poetrySceneBtn &&
          x >= this.poetrySceneBtn.x && x <= this.poetrySceneBtn.x + this.poetrySceneBtn.width &&
          y >= this.poetrySceneBtn.y && y <= this.poetrySceneBtn.y + this.poetrySceneBtn.height) {
        this.closePoetryScene(false);
      }
      return;
    }

    if (this.draggingBlock) {
      if (this.isDragging) {
        // 拖拽模式：放置到槽位
        this.handleDrop(touch);
      } else {
        // 点击模式：自动飞入下一个空槽位
        this.handleClickToSlot(this.draggingBlock);
      }
      this.draggingBlock = null;
      this.touchedBlock = null;
      this.isDragging = false;
      this.manager.render();
      return;
    }

    super.onTouchEnd(touch);
  }

  /**
   * 点击字块自动飞入下一个空槽位
   */
  handleClickToSlot(block) {
    // 如果字块已经在槽位中，点击则移出
    if (block.inSlot >= 0) {
      this.answerSlots[block.inSlot].blockId = -1;
      block.inSlot = -1;
      block.x = block.originX;
      block.y = block.originY;
      return;
    }

    // 找到第一个空的槽位
    const emptySlot = this.answerSlots.find(slot => slot.blockId < 0);
    if (emptySlot) {
      audioManager.playDrop();  // 播放放置音效
      emptySlot.blockId = block.id;
      block.inSlot = emptySlot.id;
    }
  }

  handleDrop(touch) {
    const block = this.draggingBlock;
    const blockCenterX = block.x + block.width / 2;
    const blockCenterY = block.y + block.height / 2;

    for (const slot of this.answerSlots) {
      if (blockCenterX >= slot.x && blockCenterX <= slot.x + slot.width &&
          blockCenterY >= slot.y && blockCenterY <= slot.y + slot.height) {

        if (slot.blockId >= 0) {
          const existingBlock = this.wordBlocks.find(b => b.id === slot.blockId);
          if (existingBlock) {
            existingBlock.inSlot = -1;
            existingBlock.x = existingBlock.originX;
            existingBlock.y = existingBlock.originY;
          }
        }

        slot.blockId = block.id;
        block.inSlot = slot.id;
        return;
      }
    }

    block.x = block.originX;
    block.y = block.originY;
    block.inSlot = -1;
  }

  submitAnswer() {
    const allFilled = this.answerSlots.every(slot => slot.blockId >= 0);
    if (!allFilled) {
      uiManager.showAlert('请将所有文字放入答案区！');
      this.manager.render();
      return;
    }

    let isCorrect = true;
    for (const slot of this.answerSlots) {
      const block = this.wordBlocks.find(b => b.id === slot.blockId);
      if (!block || block.char !== slot.correctChar) {
        isCorrect = false;
        break;
      }
    }

    if (isCorrect) {
      // 播放成功音效
      audioManager.playSuccess();

      const reward = this.currentPoem.reward;
      dataManager.completePoem(this.currentPoem.id);

      // 通知任务系统
      taskManager.onPuzzleComplete();

      // 显示诗词意境展示
      this.showPoetryScene();
    } else {
      // 播放失败音效
      audioManager.playFail();
      uiManager.showAlert('再想想看～\n诗句顺序不太对哦');
    }

    this.manager.render();
  }

  /**
   * 显示诗词意境展示
   */
  showPoetryScene() {
    this.showingPoetryScene = true;
    this.poetrySceneAlpha = 0;
    this.poetrySceneTimer = 0;
    // 重置意境展示滚动位置
    this.sceneScrollY = 0;
    this.sceneScrolling = false;
    // 重置朗读状态
    this.isSpeaking = false;
    this.manager.render();
  }

  /**
   * 切换诗词朗读状态
   */
  togglePoemSpeech() {
    if (this.isSpeaking) {
      // 停止朗读
      audioManager.stopSpeak();
      this.isSpeaking = false;
      this.manager.render();
    } else {
      // 开始朗读
      const poem = this.currentPoem;
      // 构建朗读文本：标题 + 作者 + 诗词内容
      const speakText = `${poem.title}，${poem.dynasty}，${poem.author}。${poem.fullText}`;

      audioManager.speakPoem(
        speakText,
        () => {
          // 开始播放回调
          this.isSpeaking = true;
          this.manager.render();
        },
        () => {
          // 播放结束回调
          this.isSpeaking = false;
          this.manager.render();
        }
      );
    }
  }

  /**
   * 关闭诗词意境展示并显示奖励
   * @param {boolean} isDouble - 是否双倍奖励
   */
  closePoetryScene(isDouble = false) {
    this.showingPoetryScene = false;
    // 停止朗读
    if (this.isSpeaking) {
      audioManager.stopSpeak();
      this.isSpeaking = false;
    }

    const reward = this.currentPoem.reward;
    const multiplier = isDouble ? 2 : 1;
    const actualReward = {
      wood: reward.wood * multiplier,
      poetryPoint: reward.poetryPoint * multiplier
    };

    // 如果是双倍奖励，额外发放一份资源
    if (isDouble) {
      dataManager.addResources({
        wood: reward.wood,
        poetryPoint: reward.poetryPoint
      });
    }

    let rewardText = `🪵 木材 +${actualReward.wood}\n📜 诗意点 +${actualReward.poetryPoint}`;

    if (isDouble) {
      rewardText = `🎉 双倍奖励！\n\n${rewardText}`;
    }

    const bindItem = dataManager.getSceneItemById(this.currentPoem.bindSceneItem);
    if (bindItem) {
      rewardText += `\n\n🎉 解锁新景观：${bindItem.emoji} ${bindItem.name}`;
    }

    // 检查是否有可领取的任务
    if (taskManager.hasClaimableTask()) {
      rewardText += '\n\n📋 有任务奖励可领取！';
    }

    uiManager.showSuccess(
      '🎊 挑战成功！',
      `"${this.currentPoem.puzzleSentence}"\n\n获得奖励：\n${rewardText}`,
      () => {
        this.loadNewPoem();
        this.manager.render();
      }
    );
    this.manager.render();
  }

  /**
   * 观看广告获得双倍奖励
   */
  watchAdForDoubleReward() {
    adManager.showRewardedAd(
      // 观看完成回调
      () => {
        this.closePoetryScene(true);
      },
      // 关闭回调（未完成观看）
      () => {
        // 用户未完成观看，不做任何处理
        this.manager.render();
      }
    );
  }

  /**
   * 渲染诗词意境展示
   */
  renderPoetryScene(ctx) {
    const { width, height } = this.canvas;
    const poem = this.currentPoem;

    // 获取诗词意境数据
    const sceneData = this.getPoetrySceneData(poem.id);

    // 全屏半透明背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.fillRect(0, 0, width, height);

    // 卡片区域定义
    const cardTop = 60;
    const cardBottom = height - 160;
    const cardHeight = cardBottom - cardTop;

    // 意境背景渐变
    const bgGradient = ctx.createLinearGradient(0, cardTop, 0, cardBottom);
    bgGradient.addColorStop(0, sceneData.bgColorTop);
    bgGradient.addColorStop(1, sceneData.bgColorBottom);
    ctx.fillStyle = bgGradient;
    this.roundRect(ctx, 20, cardTop, width - 40, cardHeight, 20);
    ctx.fill();

    // 装饰边框
    ctx.strokeStyle = sceneData.borderColor;
    ctx.lineWidth = 3;
    this.roundRect(ctx, 20, cardTop, width - 40, cardHeight, 20);
    ctx.stroke();

    // 意境emoji装饰（顶部，固定位置）
    ctx.font = '30px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    const emojis = sceneData.emojis;
    const emojiSpacing = (width - 80) / (emojis.length + 1);
    emojis.forEach((emoji, i) => {
      ctx.fillText(emoji, 40 + emojiSpacing * (i + 1), cardTop + 45);
    });

    // 小喇叭按钮（固定位置，在右上角）
    const speakerX = width - 65;
    const speakerY = cardTop + 25;
    const speakerSize = 36;

    this.speakerBtn = {
      x: speakerX,
      y: speakerY,
      width: speakerSize,
      height: speakerSize
    };

    // 绘制小喇叭背景圆形
    ctx.beginPath();
    ctx.arc(speakerX + speakerSize / 2, speakerY + speakerSize / 2, speakerSize / 2, 0, Math.PI * 2);
    ctx.fillStyle = this.isSpeaking ? 'rgba(255, 200, 100, 0.9)' : 'rgba(255, 255, 255, 0.8)';
    ctx.fill();
    ctx.strokeStyle = this.isSpeaking ? '#FF9800' : sceneData.borderColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    // 绘制小喇叭图标
    ctx.font = '20px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(this.isSpeaking ? '🔊' : '🔈', speakerX + speakerSize / 2, speakerY + speakerSize / 2 + 7);

    // 可滚动内容区域
    const scrollAreaTop = cardTop + 70;
    const scrollAreaBottom = cardBottom - 20;
    const scrollAreaHeight = scrollAreaBottom - scrollAreaTop;
    this.sceneViewHeight = scrollAreaHeight;

    // 计算内容总高度
    ctx.font = '18px "Microsoft YaHei"';
    const lines = poem.fullText.split(/[，。？！；]/).filter(l => l.trim());
    const poemLineHeight = 28;
    const poemHeight = lines.length * poemLineHeight;

    ctx.font = '13px "Microsoft YaHei"';
    const meaningText = sceneData.meaning || '这首诗描绘了优美的意境。';
    const meaningLines = this.wrapText(ctx, meaningText, width - 80);
    const meaningHeight = meaningLines.length * 20;

    const emotionText = sceneData.emotion || '表达了诗人对生活的热爱。';
    const emotionLines = this.wrapText(ctx, emotionText, width - 80);
    const emotionHeight = emotionLines.length * 20;

    // 内容总高度：标题 + 作者 + 诗文 + 分隔线 + 大意标题 + 大意内容 + 情感标题 + 情感内容 + 底部装饰
    const totalContentHeight = 60 + poemHeight + 40 + 25 + meaningHeight + 40 + 25 + emotionHeight + 50;
    this.sceneContentHeight = totalContentHeight;

    // 计算最大滚动距离
    const maxScrollY = Math.max(0, totalContentHeight - scrollAreaHeight);
    this.sceneScrollY = Math.max(0, Math.min(maxScrollY, this.sceneScrollY));

    // 设置裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(20, scrollAreaTop, width - 40, scrollAreaHeight);
    ctx.clip();

    // 内容起始Y位置（考虑滚动偏移）
    let contentY = scrollAreaTop - this.sceneScrollY;

    // 诗词标题
    ctx.fillStyle = sceneData.textColor;
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.fillText(`《${poem.title}》`, width / 2, contentY + 25);

    // 作者
    ctx.font = '16px "Microsoft YaHei"';
    ctx.fillStyle = sceneData.subTextColor;
    ctx.fillText(`${poem.dynasty}·${poem.author}`, width / 2, contentY + 53);

    // 完整诗文
    ctx.font = '18px "Microsoft YaHei"';
    ctx.fillStyle = sceneData.textColor;
    const poemStartY = contentY + 85;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i] && lines[i].trim()) {
        ctx.fillText(lines[i], width / 2, poemStartY + i * poemLineHeight);
      }
    }

    // 分隔线
    const separatorY = poemStartY + lines.length * poemLineHeight + 15;
    ctx.strokeStyle = sceneData.borderColor;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(50, separatorY);
    ctx.lineTo(width - 50, separatorY);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // 诗词大意标题
    const meaningStartY = separatorY + 30;
    ctx.font = 'bold 15px "Microsoft YaHei"';
    ctx.fillStyle = sceneData.textColor;
    ctx.fillText('📖 诗词大意', width / 2, meaningStartY);

    // 诗词大意内容（自动换行）
    ctx.font = '13px "Microsoft YaHei"';
    ctx.fillStyle = sceneData.descColor;
    meaningLines.forEach((line, i) => {
      ctx.fillText(line, width / 2, meaningStartY + 25 + i * 20);
    });

    // 诗人情感标题
    const emotionStartY = meaningStartY + 25 + meaningLines.length * 20 + 20;
    ctx.font = 'bold 15px "Microsoft YaHei"';
    ctx.fillStyle = sceneData.textColor;
    ctx.fillText('💭 诗人情感', width / 2, emotionStartY);

    // 诗人情感内容（自动换行）
    ctx.font = '13px "Microsoft YaHei"';
    ctx.fillStyle = sceneData.descColor;
    emotionLines.forEach((line, i) => {
      ctx.fillText(line, width / 2, emotionStartY + 25 + i * 20);
    });

    // 底部装饰emoji
    const bottomEmojiY = emotionStartY + 25 + emotionLines.length * 20 + 30;
    ctx.font = '24px "Microsoft YaHei"';
    sceneData.bottomEmojis.forEach((emoji, i) => {
      ctx.fillText(emoji, 50 + emojiSpacing * (i + 1), bottomEmojiY);
    });

    ctx.restore();

    // 如果内容超出可视区域，显示滚动提示
    if (maxScrollY > 0) {
      // 滚动条背景
      const scrollBarX = width - 35;
      const scrollBarHeight = Math.max(30, scrollAreaHeight * (scrollAreaHeight / totalContentHeight));
      const scrollProgress = this.sceneScrollY / maxScrollY;
      const scrollBarY = scrollAreaTop + scrollProgress * (scrollAreaHeight - scrollBarHeight);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      this.roundRect(ctx, scrollBarX, scrollAreaTop, 6, scrollAreaHeight, 3);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      this.roundRect(ctx, scrollBarX, scrollBarY, 6, scrollBarHeight, 3);
      ctx.fill();

      // 滚动提示
      if (this.sceneScrollY < maxScrollY - 5) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = '10px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText('↓ 下滑查看更多', width / 2, scrollAreaBottom - 5);
      }
    }

    // 继续按钮（固定在底部）
    const btnX = width / 2 - 70;
    const btnY = height - 115;
    const btnW = 140;
    const btnH = 40;

    this.poetrySceneBtn = { x: btnX, y: btnY, width: btnW, height: btnH };

    ctx.fillStyle = sceneData.btnColor;
    this.roundRect(ctx, btnX, btnY, btnW, btnH, 12);
    ctx.fill();

    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 2;
    this.roundRect(ctx, btnX, btnY, btnW, btnH, 12);
    ctx.stroke();

    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 14px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('领取奖励 →', width / 2, btnY + 26);

    // 双倍奖励按钮（看广告）
    const adBtnX = width / 2 - 80;
    const adBtnY = height - 65;
    const adBtnW = 160;
    const adBtnH = 40;

    this.doubleRewardBtn = { x: adBtnX, y: adBtnY, width: adBtnW, height: adBtnH };

    // 金色渐变背景
    const adGradient = ctx.createLinearGradient(adBtnX, adBtnY, adBtnX, adBtnY + adBtnH);
    adGradient.addColorStop(0, '#FFD700');
    adGradient.addColorStop(1, '#FFA500');
    ctx.fillStyle = adGradient;
    this.roundRect(ctx, adBtnX, adBtnY, adBtnW, adBtnH, 12);
    ctx.fill();

    ctx.strokeStyle = '#FF8C00';
    ctx.lineWidth = 2;
    this.roundRect(ctx, adBtnX, adBtnY, adBtnW, adBtnH, 12);
    ctx.stroke();

    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 13px "Microsoft YaHei"';
    ctx.fillText('🎬 看广告 双倍奖励', width / 2, adBtnY + 26);
  }

  /**
   * 文本自动换行
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} text
   * @param {number} maxWidth
   * @returns {string[]}
   */
  wrapText(ctx, text, maxWidth) {
    const lines = [];
    let currentLine = '';

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const testLine = currentLine + char;
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && currentLine.length > 0) {
        lines.push(currentLine);
        currentLine = char;
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine.length > 0) {
      lines.push(currentLine);
    }

    return lines;
  }

  /**
   * 获取诗词意境数据
   */
  getPoetrySceneData(poemId) {
    const sceneDataMap = {
      1: { // 咏鹅
        emojis: ['🦢', '💧', '🌊', '💧', '🦢'],
        bottomEmojis: ['🌿', '🍃', '🌸', '🌺'],
        bgColorTop: '#E0FFFF',
        bgColorBottom: '#AFEEEE',
        borderColor: '#20B2AA',
        textColor: '#2F4F4F',
        subTextColor: '#5F9EA0',
        descColor: '#708090',
        btnColor: '#20B2AA',
        description: '白鹅戏水，悠然自得',
        meaning: '白鹅弯着脖子朝天高歌，洁白的羽毛漂浮在碧绿的水面上，红色的脚掌拨动着清澈的水波。',
        emotion: '诗人以儿童的视角，用简洁生动的语言描绘白鹅戏水的情景，表达了对自然生灵的喜爱之情。'
      },
      2: { // 静夜思
        emojis: ['🌙', '✨', '🏠', '✨', '🌙'],
        bottomEmojis: ['🌾', '🏡', '🌿', '🍃'],
        bgColorTop: '#1a1a3e',
        bgColorBottom: '#2d2d5a',
        borderColor: '#FFD700',
        textColor: '#F5F5DC',
        subTextColor: '#B8B8D0',
        descColor: '#A0A0C0',
        btnColor: '#4A4A8A',
        description: '月光如水，思乡情切',
        meaning: '床前洒满明亮的月光，好像地上铺了一层白霜。抬头望着天上的明月，低下头不禁思念起远方的故乡。',
        emotion: '诗人客居他乡，在寂静的夜晚看到明月，触景生情，表达了深切的思乡之情。'
      },
      3: { // 春晓
        emojis: ['🌸', '🐦', '🌺', '🐦', '🌸'],
        bottomEmojis: ['🌱', '🌷', '🌼', '🍀'],
        bgColorTop: '#FFE4E1',
        bgColorBottom: '#FFC0CB',
        borderColor: '#FF69B4',
        textColor: '#8B4513',
        subTextColor: '#A0522D',
        descColor: '#CD853F',
        btnColor: '#FF69B4',
        description: '春意盎然，鸟语花香',
        meaning: '春天睡眠正香不知不觉天已亮，醒来时只听见窗外处处有鸟儿在歌唱。想起昨夜的风雨声，不知花儿被打落了多少。',
        emotion: '诗人通过描写春天早晨的景象，表达了对春光的喜爱和对落花的惋惜之情。'
      },
      4: { // 望庐山瀑布
        emojis: ['🌊', '⛰️', '☀️', '🌈', '💨'],
        bottomEmojis: ['🏔️', '💧', '🌿', '🌄'],
        bgColorTop: '#87CEEB',
        bgColorBottom: '#4682B4',
        borderColor: '#1E90FF',
        textColor: '#FFFFFF',
        subTextColor: '#E0E0E0',
        descColor: '#B0C4DE',
        btnColor: '#4169E1',
        description: '飞流直下，气势磅礴',
        meaning: '阳光照耀香炉峰升起紫色的烟雾，远远望去瀑布像白练挂在山前。飞流直泻三千尺，让人怀疑是银河从天上落下来。',
        emotion: '诗人用夸张的手法描绘庐山瀑布的壮观景象，表达了对大自然鬼斧神工的赞叹和豪迈奔放的情怀。'
      },
      5: { // 赋得古原草送别
        emojis: ['🌾', '🔥', '🌱', '👋', '🌿'],
        bottomEmojis: ['🍃', '🌸', '🛤️', '🏞️'],
        bgColorTop: '#9ACD32',
        bgColorBottom: '#6B8E23',
        borderColor: '#556B2F',
        textColor: '#FFFFFF',
        subTextColor: '#F0FFF0',
        descColor: '#E0E0E0',
        btnColor: '#6B8E23',
        description: '野火烧不尽，春风吹又生',
        meaning: '原野上的草长得茂盛，每年都经历枯萎和繁荣。野火烧不尽它，春风一吹又重新生长。',
        emotion: '诗人借草的顽强生命力，表达了对生命力量的赞美，同时也寄托了送别友人时的依依不舍之情。'
      },
      6: { // 登鹳雀楼
        emojis: ['🌅', '🏔️', '🌊', '🏯', '☀️'],
        bottomEmojis: ['🌾', '🏞️', '⛰️', '🌄'],
        bgColorTop: '#FF8C00',
        bgColorBottom: '#FFD700',
        borderColor: '#FF4500',
        textColor: '#8B0000',
        subTextColor: '#A52A2A',
        descColor: '#CD5C5C',
        btnColor: '#FF6347',
        description: '登高望远，壮志凌云',
        meaning: '夕阳依傍着山峦渐渐沉落，黄河向着大海滚滚东流。想要看到更远的风景，就要再登上一层楼。',
        emotion: '诗人登高远望，描绘壮丽景色，表达了积极进取、不断追求更高目标的人生哲理。'
      },
      7: { // 江雪
        emojis: ['❄️', '🎣', '⛰️', '🌨️', '🚣'],
        bottomEmojis: ['🏔️', '🌊', '🐟', '🌲'],
        bgColorTop: '#E8E8E8',
        bgColorBottom: '#B0C4DE',
        borderColor: '#708090',
        textColor: '#2F4F4F',
        subTextColor: '#696969',
        descColor: '#808080',
        btnColor: '#708090',
        description: '孤舟蓑笠翁，独钓寒江雪',
        meaning: '千山万岭看不见飞鸟的踪影，千条万条小路上没有行人的足迹。只有一叶孤舟上，一位披着蓑衣戴着斗笠的老翁，独自在寒冷的江面上垂钓。',
        emotion: '诗人通过描绘冰天雪地中独自垂钓的渔翁形象，表达了自己孤傲清高、不与世俗同流合污的精神境界。'
      },
      8: { // 寻隐者不遇
        emojis: ['🌲', '☁️', '⛰️', '👦', '🌿'],
        bottomEmojis: ['🍃', '💊', '🏔️', '🌸'],
        bgColorTop: '#98FB98',
        bgColorBottom: '#3CB371',
        borderColor: '#2E8B57',
        textColor: '#FFFFFF',
        subTextColor: '#F0FFF0',
        descColor: '#E0E0E0',
        btnColor: '#2E8B57',
        description: '云深不知处，松下问童子',
        meaning: '在松树下询问隐者的童子，他说师父采药去了。就在这座山中，但云雾太深不知道在哪里。',
        emotion: '诗人寻访隐者未遇，通过与童子的对话，表达了对隐逸生活的向往和淡淡的惆怅之情。'
      },
      9: { // 所见
        emojis: ['🐄', '👦', '🎵', '🌳', '🦗'],
        bottomEmojis: ['🌾', '🌿', '🍃', '☀️'],
        bgColorTop: '#F0E68C',
        bgColorBottom: '#DAA520',
        borderColor: '#B8860B',
        textColor: '#654321',
        subTextColor: '#8B7355',
        descColor: '#A0522D',
        btnColor: '#B8860B',
        description: '牧童骑黄牛，歌声振林樾',
        meaning: '牧童骑在黄牛背上，嘹亮的歌声在树林中回荡。忽然想要捕捉树上鸣叫的知了，就马上停止唱歌，静悄悄地站在树下。',
        emotion: '诗人捕捉了牧童天真活泼的瞬间，表达了对乡村生活的喜爱和对童真童趣的赞美。'
      },
      10: { // 小池
        emojis: ['🌸', '🪷', '🦋', '💧', '☀️'],
        bottomEmojis: ['🌿', '🐸', '🌺', '🍃'],
        bgColorTop: '#E6F3E6',
        bgColorBottom: '#98D8C8',
        borderColor: '#66CDAA',
        textColor: '#2F4F4F',
        subTextColor: '#5F9EA0',
        descColor: '#708090',
        btnColor: '#3CB371',
        description: '小荷才露尖尖角，早有蜻蜓立上头',
        meaning: '泉眼悄然无声地流淌着细细的泉水，树荫倒映在水面上好像喜欢这晴柔的风光。小荷叶刚刚露出尖尖的角，就有蜻蜓早早地停在上面。',
        emotion: '诗人细腻地描绘初夏小池的美景，表达了对大自然细微之美的热爱和敏锐的观察力。'
      },
      11: { // 村居
        emojis: ['🪁', '🌸', '🌳', '👧', '🌬️'],
        bottomEmojis: ['🏡', '🌾', '🌿', '☀️'],
        bgColorTop: '#87CEEB',
        bgColorBottom: '#98FB98',
        borderColor: '#32CD32',
        textColor: '#2F4F4F',
        subTextColor: '#5F9EA0',
        descColor: '#708090',
        btnColor: '#3CB371',
        description: '儿童散学归来早，忙趁东风放纸鸢',
        meaning: '农历二月，青草渐渐发芽生长，黄莺飞来飞去。杨柳的枝条轻拂堤岸，在水泽和草木间蒸发的水汽如烟雾凝聚。孩子们放学回来得早，赶紧趁着东风放起了风筝。',
        emotion: '诗人描绘了春天乡村的美丽景色和儿童放风筝的欢乐场景，表达了对田园生活的热爱。'
      },
      12: { // 池上
        emojis: ['🚣', '🪷', '👶', '💧', '🌿'],
        bottomEmojis: ['🌸', '🐸', '🍃', '☀️'],
        bgColorTop: '#E0FFFF',
        bgColorBottom: '#AFEEEE',
        borderColor: '#20B2AA',
        textColor: '#2F4F4F',
        subTextColor: '#5F9EA0',
        descColor: '#708090',
        btnColor: '#20B2AA',
        description: '小娃撑小艇，偷采白莲回',
        meaning: '一个小孩撑着小船，偷偷地采了白莲回来。他不知道怎么隐藏踪迹，水面的浮萍上留下了一条船划过的痕迹。',
        emotion: '诗人用简洁的语言描绘了小孩偷采白莲的天真情景，表达了对童真童趣的喜爱。'
      },
      13: { // 悯农·其一
        emojis: ['🌾', '☀️', '👨‍🌾', '🌱', '💧'],
        bottomEmojis: ['🍚', '🌿', '🏞️', '🌄'],
        bgColorTop: '#F5DEB3',
        bgColorBottom: '#DEB887',
        borderColor: '#8B4513',
        textColor: '#654321',
        subTextColor: '#8B7355',
        descColor: '#A0522D',
        btnColor: '#8B4513',
        description: '春种一粒粟，秋收万颗子',
        meaning: '春天播种下一粒种子，秋天就能收获很多粮食。普天之下没有荒废不种的田地，却仍有劳苦的农民被饿死。',
        emotion: '诗人通过对比农民辛勤劳作与悲惨命运，表达了对劳动人民的深切同情和对社会不公的控诉。'
      },
      14: { // 悯农·其二
        emojis: ['☀️', '🌾', '👨‍🌾', '💦', '🍚'],
        bottomEmojis: ['🌱', '💧', '🌿', '🏞️'],
        bgColorTop: '#F5DEB3',
        bgColorBottom: '#DEB887',
        borderColor: '#8B4513',
        textColor: '#654321',
        subTextColor: '#8B7355',
        descColor: '#A0522D',
        btnColor: '#8B4513',
        description: '粒粒皆辛苦，珍惜粮食',
        meaning: '烈日当空，农民还在田里锄草，汗水滴落在禾苗下的泥土里。有谁知道盘中的饭食，每一粒都是农民辛苦劳动得来的。',
        emotion: '诗人描写农民在烈日下辛勤劳作的场景，告诫人们要珍惜粮食，尊重劳动成果。'
      },
      15: { // 咏柳
        emojis: ['🌳', '🍃', '✂️', '🌬️', '🌸'],
        bottomEmojis: ['🌿', '💚', '🌱', '☀️'],
        bgColorTop: '#90EE90',
        bgColorBottom: '#32CD32',
        borderColor: '#228B22',
        textColor: '#FFFFFF',
        subTextColor: '#F0FFF0',
        descColor: '#E0E0E0',
        btnColor: '#228B22',
        description: '二月春风似剪刀，裁出细叶',
        meaning: '高高的柳树像是碧玉妆扮成的一样，万千条柳枝垂下绿色的丝绦。不知道这细细的柳叶是谁裁剪出来的，原来是二月的春风像剪刀一样裁出。',
        emotion: '诗人用新奇的比喻赞美柳树的美丽，表达了对春天的喜爱和对大自然造化之功的赞叹。'
      },
      16: { // 望天门山
        emojis: ['⛰️', '🌊', '⛵', '☀️', '🏔️'],
        bottomEmojis: ['🌅', '💧', '🌿', '🐟'],
        bgColorTop: '#4682B4',
        bgColorBottom: '#1E90FF',
        borderColor: '#0000CD',
        textColor: '#FFFFFF',
        subTextColor: '#E0E0E0',
        descColor: '#B0C4DE',
        btnColor: '#4169E1',
        description: '天门中断楚江开，碧水东流',
        meaning: '天门山从中间断裂，是楚江把它冲开的，碧绿的江水向东流去。两岸的青山相对出现，一叶孤舟从太阳升起的地方驶来。',
        emotion: '诗人描绘天门山的雄伟壮观和长江的浩荡气势，表达了对祖国山河的热爱和豪迈情怀。'
      },
      17: { // 夜宿山寺
        emojis: ['🏯', '⭐', '🌙', '☁️', '⛰️'],
        bottomEmojis: ['✨', '🌌', '🏔️', '🌲'],
        bgColorTop: '#191970',
        bgColorBottom: '#000080',
        borderColor: '#FFD700',
        textColor: '#F5F5DC',
        subTextColor: '#B8B8D0',
        descColor: '#A0A0C0',
        btnColor: '#4A4A8A',
        description: '危楼高百尺，手可摘星辰',
        meaning: '山上寺院的高楼真高啊，好像有一百尺，站在上面仿佛一伸手就能摘到天上的星星。不敢高声说话，怕惊动了天上的神仙。',
        emotion: '诗人用夸张的手法描写山寺的高耸入云，表达了对高处的敬畏和浪漫的想象力。'
      },
      18: { // 送友人
        emojis: ['👋', '☁️', '🌅', '🐎', '🏔️'],
        bottomEmojis: ['🌿', '🛤️', '🌸', '🍃'],
        bgColorTop: '#FFA07A',
        bgColorBottom: '#FA8072',
        borderColor: '#E9967A',
        textColor: '#FFFFFF',
        subTextColor: '#FFF0F5',
        descColor: '#FFE4E1',
        btnColor: '#CD5C5C',
        description: '浮云游子意，落日故人情',
        meaning: '青山横亘在城郭的北面，白水环绕在城郭的东边。在此地一别，你就像孤蓬一样随风飘去万里。浮云像游子的心意飘忽不定，落日像故人的情谊依依不舍。',
        emotion: '诗人送别友人，借浮云落日抒发离别之情，表达了对友人的深厚情谊和依依惜别之意。'
      },
      19: { // 独坐敬亭山
        emojis: ['⛰️', '☁️', '🐦', '🧘', '🌿'],
        bottomEmojis: ['🌲', '🍃', '🌸', '💨'],
        bgColorTop: '#B0C4DE',
        bgColorBottom: '#87CEEB',
        borderColor: '#4682B4',
        textColor: '#2F4F4F',
        subTextColor: '#5F9EA0',
        descColor: '#708090',
        btnColor: '#4682B4',
        description: '相看两不厌，只有敬亭山',
        meaning: '众鸟高飞远去直到看不见，孤独的云彩也独自飘走了。只有我和敬亭山相互凝望，彼此都看不厌倦。',
        emotion: '诗人独坐山中，以山为友，表达了超脱世俗、寄情山水的孤独情怀和淡泊心境。'
      },
      20: { // 秋浦歌
        emojis: ['🔥', '⭐', '🌙', '🏭', '💨'],
        bottomEmojis: ['⛰️', '🌊', '🌌', '✨'],
        bgColorTop: '#8B0000',
        bgColorBottom: '#B22222',
        borderColor: '#FF4500',
        textColor: '#FFD700',
        subTextColor: '#FFA500',
        descColor: '#FF8C00',
        btnColor: '#DC143C',
        description: '炉火照天地，红星乱紫烟',
        meaning: '炉火照亮了天地，紫色的烟雾中红色的火星四处飞溅。脸色通红的冶炼工人在月光下劳作，歌声震动了寒冷的山川。',
        emotion: '诗人描绘冶炼工人夜间劳作的壮观场景，表达了对劳动者的赞美和对劳动之美的歌颂。'
      },
      21: { // 越女词
        emojis: ['🪷', '👧', '🚣', '😊', '🌸'],
        bottomEmojis: ['💧', '🌿', '🐟', '🌺'],
        bgColorTop: '#FFB6C1',
        bgColorBottom: '#FF69B4',
        borderColor: '#FF1493',
        textColor: '#FFFFFF',
        subTextColor: '#FFF0F5',
        descColor: '#FFE4E1',
        btnColor: '#DB7093',
        description: '笑入荷花去，佯羞不出来',
        meaning: '耶溪的采莲女，见到行人就唱着歌划船离开。笑着躲进荷花丛中，假装害羞不肯出来。',
        emotion: '诗人描绘江南采莲女的娇羞可爱，表达了对青春少女天真活泼的赞美。'
      },
      22: { // 送孟浩然之广陵
        emojis: ['⛵', '🌸', '🌊', '👋', '🏯'],
        bottomEmojis: ['☁️', '🌅', '💧', '🌿'],
        bgColorTop: '#87CEEB',
        bgColorBottom: '#4682B4',
        borderColor: '#1E90FF',
        textColor: '#FFFFFF',
        subTextColor: '#E0E0E0',
        descColor: '#B0C4DE',
        btnColor: '#4169E1',
        description: '孤帆远影碧空尽，唯见长江天际流',
        meaning: '老朋友在黄鹤楼与我辞别，在烟花三月时节去往扬州。孤帆的影子远去，消失在碧空的尽头，只看见长江浩浩荡荡地向天边流去。',
        emotion: '诗人送别好友孟浩然，目送孤帆远去，表达了对友人的深情厚谊和依依惜别之情。'
      },
      23: { // 山中问答
        emojis: ['🍑', '🌸', '💧', '⛰️', '😊'],
        bottomEmojis: ['🌿', '☁️', '🌺', '🏞️'],
        bgColorTop: '#FFB7C5',
        bgColorBottom: '#FFC0CB',
        borderColor: '#FF69B4',
        textColor: '#8B4513',
        subTextColor: '#A0522D',
        descColor: '#CD853F',
        btnColor: '#FF69B4',
        description: '桃花流水窅然去，别有天地非人间',
        meaning: '有人问我为什么住在碧山，我笑而不答，心中自然悠闲。桃花随着流水悠然远去，这里别有一番天地，不是人间凡境。',
        emotion: '诗人表达了对隐居生活的热爱，展现了超脱尘世、悠然自得的人生态度。'
      },
      24: { // 游洞庭
        emojis: ['🌙', '🌊', '⛵', '🍶', '☁️'],
        bottomEmojis: ['💧', '✨', '🏞️', '🌌'],
        bgColorTop: '#1a1a3e',
        bgColorBottom: '#2d2d5a',
        borderColor: '#C0C0C0',
        textColor: '#F5F5DC',
        subTextColor: '#B8B8D0',
        descColor: '#A0A0C0',
        btnColor: '#4A4A8A',
        description: '且就洞庭赊月色，将船买酒白云边',
        meaning: '洞庭湖西边的秋天月色，潇湘江南边的夜景。划着船去买酒喝，在白云边上畅饮，借着洞庭湖的月色尽情欣赏。',
        emotion: '诗人描绘洞庭湖的秋夜美景，表达了豪放不羁、寄情山水的浪漫情怀。'
      },
      25: { // 乐游原
        emojis: ['🌅', '🚗', '🏞️', '☀️', '🌄'],
        bottomEmojis: ['🌾', '🌿', '🍃', '⛰️'],
        bgColorTop: '#FF8C00',
        bgColorBottom: '#FF6347',
        borderColor: '#FF4500',
        textColor: '#FFFFFF',
        subTextColor: '#FFE4B5',
        descColor: '#FFDAB9',
        btnColor: '#FF6347',
        description: '夕阳无限好，只是近黄昏',
        meaning: '傍晚时分心情不好，驾着车登上古老的乐游原。夕阳的景色无限美好，只可惜已经接近黄昏时分。',
        emotion: '诗人感叹美好时光的短暂易逝，表达了对时光流逝的惋惜和人生无常的感慨。'
      }
    };

    return sceneDataMap[poemId] || {
      emojis: ['📜', '✨', '🎋', '✨', '📜'],
      bottomEmojis: ['🌸', '🍃', '🌺', '🌿'],
      bgColorTop: '#F5F0E6',
      bgColorBottom: '#E8DCC8',
      borderColor: '#8B4513',
      textColor: '#5D3A1A',
      subTextColor: '#8B7355',
      descColor: '#A0A0A0',
      btnColor: '#8B4513',
      description: '诗情画意，意境悠远',
      meaning: '这首诗描绘了优美的意境，展现了诗人独特的艺术视角。',
      emotion: '诗人通过细腻的笔触，表达了对生活和自然的热爱之情。'
    };
  }
}

module.exports = PuzzleScene;
