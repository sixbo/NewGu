/**
 * CollectionScene - 诗词图鉴场景
 * 展示已收集的诗词和成语
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const uiManager = require('../managers/UIManager');
const poemData = require('../../data/poemData');
const idiomData = require('../../data/idiomData');

class CollectionScene extends BaseScene {
  constructor() {
    super();
    this.currentTab = 'poem'; // 'poem' or 'idiom'
    this.items = [];
    this.scrollY = 0;
    this.maxScrollY = 0;
    this.touchStartY = 0;
    this.touchStartScrollY = 0;
    this.isDragging = false;
  }

  onEnter(params) {
    super.onEnter(params);
    this.refreshData();
    this.scrollY = 0;
    console.log('[CollectionScene] 进入图鉴场景');
  }

  refreshData() {
    const playerData = dataManager.playerData;
    const completedPoems = playerData.completedPoems || [];
    const completedIdioms = playerData.completedIdioms || [];

    if (this.currentTab === 'poem') {
      this.items = poemData.map(poem => ({
        ...poem,
        collected: completedPoems.includes(poem.id),
        type: 'poem'
      }));
    } else {
      this.items = idiomData.map(idiom => ({
        ...idiom,
        collected: completedIdioms.includes(idiom.id),
        type: 'idiom'
      }));
    }
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 背景渐变
    const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
    bgGradient.addColorStop(0, '#FFF8E7');
    bgGradient.addColorStop(0.5, '#FFE4C4');
    bgGradient.addColorStop(1, '#F5DEB3');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // 顶部资源栏
    this.renderResourceBar(ctx);

    // 标题
    this.renderHeader(ctx);

    // 标签切换
    this.renderTabs(ctx);

    // 收集列表
    this.renderCollectionList(ctx);

    // 底部导航
    this.renderNavBar(ctx);

    // 渲染弹窗
    uiManager.renderModal(ctx);
    uiManager.renderToast(ctx);
  }

  renderHeader(ctx) {
    const { width } = this.canvas;
    const headerY = 75;

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('📖 诗词图鉴', width / 2, headerY);

    // 统计
    const playerData = dataManager.playerData;
    const poemCount = (playerData.completedPoems || []).length;
    const idiomCount = (playerData.completedIdioms || []).length;
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#A0522D';
    ctx.fillText(`诗词 ${poemCount}/${poemData.length} | 成语 ${idiomCount}/${idiomData.length}`, width / 2, headerY + 25);
  }

  renderTabs(ctx) {
    const { width } = this.canvas;
    const tabY = 115;
    const tabWidth = 120;
    const tabHeight = 40;
    const gap = 20;
    const startX = (width - tabWidth * 2 - gap) / 2;

    this.tabButtons = [];

    // 诗词标签
    const poemActive = this.currentTab === 'poem';
    ctx.fillStyle = poemActive ? '#8B4513' : 'rgba(255, 255, 255, 0.7)';
    this.roundRect(ctx, startX, tabY, tabWidth, tabHeight, 20);
    ctx.fill();
    ctx.strokeStyle = poemActive ? '#6B3A1A' : '#D4A574';
    ctx.lineWidth = 1;
    this.roundRect(ctx, startX, tabY, tabWidth, tabHeight, 20);
    ctx.stroke();
    ctx.fillStyle = poemActive ? '#FFF' : '#8B4513';
    ctx.font = poemActive ? 'bold 16px "Microsoft YaHei"' : '16px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('📜 诗词', startX + tabWidth / 2, tabY + 26);
    this.tabButtons.push({ x: startX, y: tabY, width: tabWidth, height: tabHeight, tab: 'poem' });

    // 成语标签
    const idiomActive = this.currentTab === 'idiom';
    const idiomX = startX + tabWidth + gap;
    ctx.fillStyle = idiomActive ? '#8B4513' : 'rgba(255, 255, 255, 0.7)';
    this.roundRect(ctx, idiomX, tabY, tabWidth, tabHeight, 20);
    ctx.fill();
    ctx.strokeStyle = idiomActive ? '#6B3A1A' : '#D4A574';
    ctx.lineWidth = 1;
    this.roundRect(ctx, idiomX, tabY, tabWidth, tabHeight, 20);
    ctx.stroke();
    ctx.fillStyle = idiomActive ? '#FFF' : '#8B4513';
    ctx.font = idiomActive ? 'bold 16px "Microsoft YaHei"' : '16px "Microsoft YaHei"';
    ctx.fillText('🔍 成语', idiomX + tabWidth / 2, tabY + 26);
    this.tabButtons.push({ x: idiomX, y: tabY, width: tabWidth, height: tabHeight, tab: 'idiom' });
  }

  renderCollectionList(ctx) {
    const { width, height } = this.canvas;
    const listY = 170;
    const listHeight = height - listY - 90;
    const itemHeight = this.currentTab === 'poem' ? 100 : 85;
    const itemMargin = 10;
    const columns = 1;

    // 计算最大滚动距离
    const totalHeight = this.items.length * (itemHeight + itemMargin);
    this.maxScrollY = Math.max(0, totalHeight - listHeight + 20);

    // 保存列表区域
    this.listArea = { x: 15, y: listY, width: width - 30, height: listHeight };

    // 裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, listY, width, listHeight);
    ctx.clip();

    this.itemButtons = [];
    this.unlockButtons = [];  // 清空解锁按钮列表

    this.items.forEach((item, index) => {
      const itemY = listY + index * (itemHeight + itemMargin) - this.scrollY;

      // 跳过不可见的项
      if (itemY + itemHeight < listY || itemY > listY + listHeight) return;

      if (this.currentTab === 'poem') {
        this.renderPoemItem(ctx, item, 15, itemY, width - 30, itemHeight);
      } else {
        this.renderIdiomItem(ctx, item, 15, itemY, width - 30, itemHeight);
      }

      // 记录点击区域
      if (item.collected) {
        this.itemButtons.push({
          x: 15,
          y: itemY,
          width: width - 30,
          height: itemHeight,
          item: item
        });
      }
    });

    ctx.restore();

    // 滚动条
    if (this.maxScrollY > 0) {
      const scrollBarHeight = Math.max(30, listHeight * (listHeight / totalHeight));
      const scrollBarY = listY + (this.scrollY / this.maxScrollY) * (listHeight - scrollBarHeight);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      this.roundRect(ctx, width - 8, listY, 4, listHeight, 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(139, 69, 19, 0.5)';
      this.roundRect(ctx, width - 8, scrollBarY, 4, scrollBarHeight, 2);
      ctx.fill();
    }
  }

  renderPoemItem(ctx, poem, x, y, width, height) {
    // 背景
    if (poem.collected) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    } else {
      ctx.fillStyle = 'rgba(240, 240, 235, 0.7)';
    }
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.fill();

    // 边框
    ctx.strokeStyle = poem.collected ? '#D4A574' : '#CCC';
    ctx.lineWidth = 1;
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.stroke();

    if (poem.collected) {
      // 已收集 - 显示详情
      // 标题
      ctx.fillStyle = '#8B4513';
      ctx.font = 'bold 16px "Microsoft YaHei"';
      ctx.textAlign = 'left';
      ctx.fillText(poem.title, x + 15, y + 25);

      // 作者
      ctx.fillStyle = '#A0522D';
      ctx.font = '13px "Microsoft YaHei"';
      ctx.fillText(`${poem.dynasty} · ${poem.author}`, x + 15, y + 45);

      // 诗句预览 - 兼容 fullText 字符串和 content 数组两种格式
      ctx.fillStyle = '#666';
      ctx.font = '12px "Microsoft YaHei"';
      let previewText = '';
      if (poem.fullText) {
        previewText = poem.fullText;
      } else if (poem.content && poem.content[0]) {
        previewText = poem.content[0];
      }
      const preview = previewText.length > 20
        ? previewText.substring(0, 20) + '...'
        : previewText;
      ctx.fillText(preview, x + 15, y + 68);

      // 难度星级
      ctx.font = '14px "Microsoft YaHei"';
      ctx.textAlign = 'right';
      const difficulty = poem.difficulty || 1;
      const stars = '⭐'.repeat(difficulty);
      ctx.fillText(stars, x + width - 15, y + 25);

      // 点击提示
      ctx.fillStyle = '#999';
      ctx.font = '11px "Microsoft YaHei"';
      ctx.fillText('点击查看详情 >', x + width - 15, y + height - 15);
    } else {
      // 未收集 - 显示标题和去解锁按钮
      // 锁定图标
      ctx.fillStyle = '#999';
      ctx.font = '24px "Microsoft YaHei"';
      ctx.textAlign = 'left';
      ctx.fillText('🔒', x + 15, y + 40);

      // 标题（灰色显示）
      ctx.fillStyle = '#888';
      ctx.font = 'bold 15px "Microsoft YaHei"';
      ctx.fillText(poem.title, x + 50, y + 28);

      // 作者（灰色显示）
      ctx.fillStyle = '#AAA';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillText(`${poem.dynasty} · ${poem.author}`, x + 50, y + 48);

      // 难度星级（灰色）
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillStyle = '#CCC';
      const difficulty = poem.difficulty || 1;
      ctx.fillText('难度: ' + '☆'.repeat(difficulty), x + 50, y + 68);

      // 去解锁按钮
      const btnX = x + width - 75;
      const btnY = y + 30;
      const btnW = 60;
      const btnH = 32;

      // 按钮渐变
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
      btnGradient.addColorStop(0, '#FFB74D');
      btnGradient.addColorStop(1, '#FF9800');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 8);
      ctx.fill();

      // 按钮边框
      ctx.strokeStyle = '#F57C00';
      ctx.lineWidth = 1;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 8);
      ctx.stroke();

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 12px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('去解锁', btnX + btnW / 2, btnY + 21);

      // 记录解锁按钮区域
      if (!this.unlockButtons) this.unlockButtons = [];
      this.unlockButtons.push({
        x: btnX,
        y: btnY,
        width: btnW,
        height: btnH,
        item: poem,
        type: 'poem'
      });
    }
  }

  renderIdiomItem(ctx, idiom, x, y, width, height) {
    // 背景
    if (idiom.collected) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    } else {
      ctx.fillStyle = 'rgba(240, 240, 235, 0.7)';
    }
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.fill();

    // 边框
    ctx.strokeStyle = idiom.collected ? '#D4A574' : '#CCC';
    ctx.lineWidth = 1;
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.stroke();

    if (idiom.collected) {
      // 已收集 - 显示详情
      // 成语
      ctx.fillStyle = '#8B4513';
      ctx.font = 'bold 18px "Microsoft YaHei"';
      ctx.textAlign = 'left';
      ctx.fillText(idiom.idiom, x + 15, y + 28);

      // 拼音
      ctx.fillStyle = '#A0522D';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillText(idiom.pinyin, x + 15, y + 48);

      // 释义预览
      ctx.fillStyle = '#666';
      ctx.font = '12px "Microsoft YaHei"';
      const meaning = idiom.meaning.length > 25
        ? idiom.meaning.substring(0, 25) + '...'
        : idiom.meaning;
      ctx.fillText(meaning, x + 15, y + 68);

      // 难度
      ctx.font = '14px "Microsoft YaHei"';
      ctx.textAlign = 'right';
      const stars = '⭐'.repeat(idiom.difficulty);
      ctx.fillText(stars, x + width - 15, y + 28);

      // 点击提示
      ctx.fillStyle = '#999';
      ctx.font = '11px "Microsoft YaHei"';
      ctx.fillText('点击查看典故 >', x + width - 15, y + height - 12);
    } else {
      // 未收集 - 显示成语名和去解锁按钮
      // 锁定图标
      ctx.fillStyle = '#999';
      ctx.font = '22px "Microsoft YaHei"';
      ctx.textAlign = 'left';
      ctx.fillText('🔒', x + 15, y + 38);

      // 成语（灰色显示）
      ctx.fillStyle = '#888';
      ctx.font = 'bold 16px "Microsoft YaHei"';
      ctx.fillText(idiom.idiom, x + 48, y + 30);

      // 分类提示
      ctx.fillStyle = '#AAA';
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillText(`分类: ${idiom.category || '成语典故'}`, x + 48, y + 50);

      // 难度（灰色）
      ctx.fillStyle = '#CCC';
      ctx.fillText('难度: ' + '☆'.repeat(idiom.difficulty), x + 48, y + 68);

      // 去解锁按钮
      const btnX = x + width - 75;
      const btnY = y + 25;
      const btnW = 60;
      const btnH = 32;

      // 按钮渐变
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
      btnGradient.addColorStop(0, '#81C784');
      btnGradient.addColorStop(1, '#4CAF50');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 8);
      ctx.fill();

      // 按钮边框
      ctx.strokeStyle = '#388E3C';
      ctx.lineWidth = 1;
      this.roundRect(ctx, btnX, btnY, btnW, btnH, 8);
      ctx.stroke();

      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 12px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText('去解锁', btnX + btnW / 2, btnY + 21);

      // 记录解锁按钮区域
      if (!this.unlockButtons) this.unlockButtons = [];
      this.unlockButtons.push({
        x: btnX,
        y: btnY,
        width: btnW,
        height: btnH,
        item: idiom,
        type: 'idiom'
      });
    }
  }

  showPoemDetail(poem) {
    // 兼容 fullText 字符串和 content 数组两种格式
    let poemText = '';
    if (poem.fullText) {
      // fullText 是完整诗词字符串，按句号/逗号分行显示更美观
      poemText = poem.fullText.replace(/[，。]/g, match => match + '\n').trim();
    } else if (poem.content) {
      poemText = poem.content.join('\n');
    }

    const content = `📜 ${poem.title}\n${poem.dynasty} · ${poem.author}\n\n${poemText}\n\n📖 赏析：\n${poem.appreciation || '这首诗意境优美，值得细细品味。'}`;
    uiManager.showModal({
      title: poem.title,
      content: content,
      buttons: [{ text: '关闭', type: 'primary' }],
      onButtonClick: () => uiManager.hideModal()
    });
    this.manager.render();
  }

  showIdiomDetail(idiom) {
    const content = `🔍 ${idiom.idiom}\n${idiom.pinyin}\n\n📖 释义：\n${idiom.meaning}\n\n📚 典故：\n${idiom.story}`;
    uiManager.showModal({
      title: idiom.idiom,
      content: content,
      buttons: [{ text: '关闭', type: 'primary' }],
      onButtonClick: () => uiManager.hideModal()
    });
    this.manager.render();
  }

  /**
   * 跳转到解锁场景
   * @param {string} type - 'poem' 或 'idiom'
   * @param {object} item - 要解锁的诗词或成语对象
   */
  goToUnlock(type, item) {
    if (type === 'poem') {
      // 跳转到诗词答题场景，并指定要解锁的诗词
      this.manager.switchTo('puzzle', { poemId: item.id });
    } else {
      // 跳转到成语大侦探场景，并指定要解锁的成语
      this.manager.switchTo('idiom', { idiomId: item.id });
    }
  }

  onTouchStart(touch) {
    if (uiManager.hasModal()) {
      uiManager.handleModalTouchStart(touch.x, touch.y);
      return;
    }

    this.touchStartY = touch.y;
    this.touchStartScrollY = this.scrollY;
    this.isDragging = false;
  }

  onTouchMove(touch) {
    if (uiManager.hasModal()) {
      if (uiManager.handleModalTouchMove(touch.x, touch.y)) {
        this.manager.render();
      }
      return;
    }

    if (this.listArea && touch.y >= this.listArea.y && touch.y <= this.listArea.y + this.listArea.height) {
      const deltaY = this.touchStartY - touch.y;
      if (Math.abs(deltaY) > 5) {
        this.isDragging = true;
      }

      if (this.isDragging && this.maxScrollY > 0) {
        let newScrollY = this.touchStartScrollY + deltaY;
        newScrollY = Math.max(0, Math.min(this.maxScrollY, newScrollY));
        this.scrollY = newScrollY;
        this.manager.render();
      }
    }
  }

  onTouchEnd(touch) {
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(touch.x, touch.y);
      this.manager.render();
      return;
    }

    if (this.isDragging) {
      this.isDragging = false;
      return;
    }

    // 检查标签点击
    if (this.tabButtons) {
      for (const btn of this.tabButtons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          if (this.currentTab !== btn.tab) {
            this.currentTab = btn.tab;
            this.scrollY = 0;
            this.refreshData();
            this.manager.render();
          }
          return;
        }
      }
    }

    // 检查列表项点击
    if (this.itemButtons) {
      for (const btn of this.itemButtons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          if (btn.item.type === 'poem') {
            this.showPoemDetail(btn.item);
          } else {
            this.showIdiomDetail(btn.item);
          }
          return;
        }
      }
    }

    // 检查解锁按钮点击
    if (this.unlockButtons) {
      for (const btn of this.unlockButtons) {
        if (touch.x >= btn.x && touch.x <= btn.x + btn.width &&
            touch.y >= btn.y && touch.y <= btn.y + btn.height) {
          this.goToUnlock(btn.type, btn.item);
          return;
        }
      }
    }

    super.onTouchEnd(touch);
  }
}

module.exports = CollectionScene;
