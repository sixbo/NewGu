/**
 * RankScene - 排行榜场景
 * 展示各类排行榜、好友互动
 * 支持微信开放数据域显示真实好友排名
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const rankManager = require('../managers/RankManager');
const audioManager = require('../managers/AudioManager');

class RankScene extends BaseScene {
  constructor() {
    super('rank');
    this.currentTab = 'prosperity'; // prosperity, challenge, poem, signin, collection
    this.tabs = [
      { key: 'prosperity', name: '繁荣榜', icon: '🏠' },
      { key: 'challenge', name: '挑战榜', icon: '⚔️' },
      { key: 'poem', name: '诗词榜', icon: '📜' },
      { key: 'signin', name: '签到榜', icon: '📅' },
      { key: 'collection', name: '收藏榜', icon: '📚' }
    ];
    this.rankList = [];
    this.myRank = null;
    this.scrollY = 0;
    this.maxScrollY = 0;
    this.touchStartY = 0;
    this.useOpenDataContext = false; // 是否使用开放数据域
    this.sharedCanvas = null;
  }

  /**
   * 场景进入
   */
  onEnter() {
    super.onEnter();

    // 尝试获取开放数据域画布
    this.sharedCanvas = rankManager.getSharedCanvas();
    this.useOpenDataContext = !!this.sharedCanvas;

    if (this.useOpenDataContext) {
      // 通知开放数据域显示排行榜
      rankManager.showRank(this.currentTab);
      // 上报当前分数
      rankManager.reportAllScores();
    }

    this.loadRankData();
  }

  /**
   * 场景离开
   */
  onLeave() {
    super.onLeave();
  }

  /**
   * 加载排行数据
   */
  loadRankData() {
    this.rankList = rankManager.getRankList(this.currentTab);
    this.myRank = rankManager.getMyRank(this.currentTab);
    this.scrollY = 0;
    this.calculateMaxScroll();

    // 如果使用开放数据域，通知切换排行榜类型
    if (this.useOpenDataContext) {
      rankManager.showRank(this.currentTab);
    }
  }

  /**
   * 计算最大滚动距离
   */
  calculateMaxScroll() {
    const itemHeight = 70;
    const listStartY = 220;
    const viewHeight = this.canvas.height - listStartY - 100;
    const contentHeight = this.rankList.length * itemHeight;
    this.maxScrollY = Math.max(0, contentHeight - viewHeight);
  }

  /**
   * 渲染场景
   */
  render(ctx) {
    const canvas = this.canvas;
    const { width, height } = canvas;

    // 背景
    this.renderBackground(ctx, canvas);

    // 顶部栏
    this.renderHeader(ctx, canvas);

    // 标签栏
    this.renderTabs(ctx, canvas);

    // 如果使用开放数据域，绘制开放数据域画布
    if (this.useOpenDataContext && this.sharedCanvas) {
      this.renderOpenDataCanvas(ctx, canvas);
    } else {
      // 否则使用本地模拟数据渲染
      // 前三名展示
      this.renderTopThree(ctx, canvas);

      // 排行列表
      this.renderRankList(ctx, canvas);
    }

    // 我的排名（固定底部）
    this.renderMyRank(ctx, canvas);

    // 返回按钮
    this.renderBackButton(ctx);

    // 刷新按钮
    this.renderRefreshButton(ctx, canvas);
  }

  /**
   * 渲染开放数据域画布
   */
  renderOpenDataCanvas(ctx, canvas) {
    const { width, height } = canvas;

    // 开放数据域画布显示区域
    const openDataY = 105;
    const openDataHeight = height - openDataY - 100;

    // 绘制开放数据域的内容
    try {
      ctx.drawImage(
        this.sharedCanvas,
        0, 0, this.sharedCanvas.width, this.sharedCanvas.height,
        0, openDataY, width, openDataHeight
      );
    } catch (e) {
      // 如果绘制失败，显示提示
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      this.roundRect(ctx, 15, openDataY + 50, width - 30, 100, 12);
      ctx.fill();

      ctx.font = '14px "Microsoft YaHei"';
      ctx.fillStyle = '#888';
      ctx.textAlign = 'center';
      ctx.fillText('正在加载好友排行榜...', width / 2, openDataY + 100);
      ctx.fillText('请确保已授权获取好友信息', width / 2, openDataY + 125);
    }
  }

  /**
   * 渲染背景
   */
  renderBackground(ctx, canvas) {
    const { width, height } = canvas;

    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(0.5, '#16213e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 装饰
    ctx.fillStyle = 'rgba(255, 215, 0, 0.05)';
    ctx.beginPath();
    ctx.arc(width * 0.8, 100, 150, 0, Math.PI * 2);
    ctx.fill();
  }

  /**
   * 渲染顶部栏
   */
  renderHeader(ctx, canvas) {
    const { width } = canvas;

    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.fillStyle = '#FFD700';
    ctx.textAlign = 'center';
    ctx.fillText('🏆 排行榜', width / 2, 45);
  }

  /**
   * 渲染标签栏
   */
  renderTabs(ctx, canvas) {
    const { width } = canvas;
    const tabY = 65;
    const tabHeight = 35;
    const tabWidth = width / this.tabs.length;

    this.tabs.forEach((tab, index) => {
      const x = index * tabWidth;
      const isActive = tab.key === this.currentTab;

      if (isActive) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.2)';
        ctx.fillRect(x, tabY, tabWidth, tabHeight);

        ctx.fillStyle = '#FFD700';
        ctx.fillRect(x + 5, tabY + tabHeight - 2, tabWidth - 10, 2);
      }

      ctx.font = isActive ? 'bold 12px "Microsoft YaHei"' : '12px "Microsoft YaHei"';
      ctx.fillStyle = isActive ? '#FFD700' : '#888';
      ctx.textAlign = 'center';
      ctx.fillText(`${tab.icon}`, x + tabWidth / 2, tabY + 15);
      ctx.fillText(tab.name, x + tabWidth / 2, tabY + 30);
    });

    this.tabsArea = { y: tabY, height: tabHeight, tabWidth };
  }

  /**
   * 渲染前三名
   */
  renderTopThree(ctx, canvas) {
    const { width } = canvas;
    const topThree = rankManager.getTopThree(this.currentTab);
    const y = 115;

    // 背景
    ctx.fillStyle = 'rgba(255, 215, 0, 0.08)';
    this.roundRect(ctx, 15, y, width - 30, 95, 12);
    ctx.fill();

    const positions = [
      { x: width / 2, y: y + 25, rank: 1, medal: '🥇', size: 'large' },
      { x: width / 4, y: y + 35, rank: 2, medal: '🥈', size: 'medium' },
      { x: width * 3 / 4, y: y + 35, rank: 3, medal: '🥉', size: 'medium' }
    ];

    positions.forEach(pos => {
      const player = topThree[pos.rank - 1];
      if (!player) return;

      const avatarSize = pos.size === 'large' ? 36 : 30;

      // 奖牌
      ctx.font = pos.size === 'large' ? '24px "Microsoft YaHei"' : '20px "Microsoft YaHei"';
      ctx.textAlign = 'center';
      ctx.fillText(pos.medal, pos.x, pos.y);

      // 头像框
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y + avatarSize, avatarSize / 2, 0, Math.PI * 2);
      ctx.fill();

      // 头像emoji
      ctx.font = `${avatarSize - 8}px "Microsoft YaHei"`;
      ctx.fillText(player.avatar || '👤', pos.x, pos.y + avatarSize + 5);

      // 名字
      ctx.font = '11px "Microsoft YaHei"';
      ctx.fillStyle = '#FFF';
      const displayName = player.name.length > 4 ? player.name.slice(0, 4) + '..' : player.name;
      ctx.fillText(displayName, pos.x, pos.y + avatarSize + 25);

      // 分数
      ctx.font = '10px "Microsoft YaHei"';
      ctx.fillStyle = '#FFD700';
      ctx.fillText(this.formatScore(player.score), pos.x, pos.y + avatarSize + 38);
    });
  }

  /**
   * 渲染排行列表
   */
  renderRankList(ctx, canvas) {
    const { width, height } = canvas;
    const listY = 220;
    const listHeight = height - listY - 100;
    const itemHeight = 70;

    // 裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, listY, width, listHeight);
    ctx.clip();

    // 从第4名开始显示
    const listData = this.rankList.slice(3);

    listData.forEach((player, index) => {
      const y = listY + index * itemHeight - this.scrollY;

      if (y + itemHeight > listY && y < listY + listHeight) {
        this.renderRankItem(ctx, player, 15, y, width - 30, itemHeight - 5, index + 4);
      }
    });

    ctx.restore();

    // 滚动条
    if (this.maxScrollY > 0) {
      const scrollBarHeight = listHeight * (listHeight / (listHeight + this.maxScrollY));
      const scrollBarY = listY + (this.scrollY / this.maxScrollY) * (listHeight - scrollBarHeight);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      this.roundRect(ctx, width - 6, scrollBarY, 4, scrollBarHeight, 2);
      ctx.fill();
    }
  }

  /**
   * 渲染排行项
   */
  renderRankItem(ctx, player, x, y, width, height, rank) {
    const isMe = player.isMe;

    // 背景
    ctx.fillStyle = isMe ? 'rgba(255, 215, 0, 0.15)' : 'rgba(255, 255, 255, 0.05)';
    this.roundRect(ctx, x, y, width, height, 10);
    ctx.fill();

    if (isMe) {
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.5)';
      ctx.lineWidth = 1;
      this.roundRect(ctx, x, y, width, height, 10);
      ctx.stroke();
    }

    // 排名
    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.fillStyle = rank <= 10 ? '#FFD700' : '#888';
    ctx.textAlign = 'center';
    ctx.fillText(rank, x + 25, y + height / 2 + 6);

    // 头像
    ctx.font = '24px "Microsoft YaHei"';
    ctx.fillText(player.avatar || '👤', x + 65, y + height / 2 + 8);

    // 名字
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = isMe ? '#FFD700' : '#FFF';
    ctx.textAlign = 'left';
    const displayName = player.name.length > 6 ? player.name.slice(0, 6) + '..' : player.name;
    ctx.fillText(displayName + (isMe ? ' (我)' : ''), x + 95, y + height / 2 - 5);

    // 分数
    ctx.font = '12px "Microsoft YaHei"';
    ctx.fillStyle = '#AAA';
    ctx.fillText(this.getScoreLabel() + ': ' + this.formatScore(player.score), x + 95, y + height / 2 + 15);

    // 互动按钮（访问/点赞）
    if (!isMe) {
      const btnX = x + width - 60;
      const btnY = y + height / 2 - 12;

      ctx.fillStyle = player.liked ? 'rgba(255, 100, 100, 0.3)' : 'rgba(255, 255, 255, 0.1)';
      this.roundRect(ctx, btnX, btnY, 50, 24, 6);
      ctx.fill();

      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillStyle = player.liked ? '#FF6B6B' : '#AAA';
      ctx.textAlign = 'center';
      ctx.fillText(player.liked ? '❤️' : '🤍', btnX + 25, btnY + 16);
    }
  }

  /**
   * 渲染我的排名
   */
  renderMyRank(ctx, canvas) {
    const { width, height } = canvas;
    const y = height - 90;

    // 背景
    ctx.fillStyle = 'rgba(30, 30, 50, 0.95)';
    ctx.fillRect(0, y, width, 90);

    ctx.fillStyle = 'rgba(255, 215, 0, 0.1)';
    this.roundRect(ctx, 15, y + 10, width - 30, 70, 12);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, 15, y + 10, width - 30, 70, 12);
    ctx.stroke();

    if (this.myRank) {
      // 我的排名
      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.fillStyle = '#FFD700';
      ctx.textAlign = 'left';
      ctx.fillText('我的排名', 30, y + 35);

      ctx.font = 'bold 24px "Microsoft YaHei"';
      ctx.fillText(`#${this.myRank.rank}`, 30, y + 62);

      // 我的分数
      ctx.font = '14px "Microsoft YaHei"';
      ctx.fillStyle = '#AAA';
      ctx.textAlign = 'center';
      ctx.fillText(this.getScoreLabel(), width / 2, y + 35);

      ctx.font = 'bold 20px "Microsoft YaHei"';
      ctx.fillStyle = '#FFF';
      ctx.fillText(this.formatScore(this.myRank.score), width / 2, y + 62);

      // 超越提示
      ctx.font = '12px "Microsoft YaHei"';
      ctx.fillStyle = '#4CAF50';
      ctx.textAlign = 'right';
      if (this.myRank.rank > 1) {
        const gap = this.myRank.nextGap || 0;
        ctx.fillText(`距上一名还差 ${gap}`, width - 30, y + 35);
      } else {
        ctx.fillText('🏆 第一名！', width - 30, y + 35);
      }

      // 周奖励提示
      ctx.fillStyle = '#FF9800';
      ctx.fillText('周榜奖励即将发放', width - 30, y + 62);
    }
  }

  /**
   * 渲染返回按钮
   */
  renderBackButton(ctx) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    this.roundRect(ctx, 15, 25, 35, 35, 8);
    ctx.fill();

    ctx.font = '20px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.textAlign = 'center';
    ctx.fillText('←', 32, 48);

    this.backButton = { x: 15, y: 25, width: 35, height: 35 };
  }

  /**
   * 渲染刷新按钮
   */
  renderRefreshButton(ctx, canvas) {
    const { width } = canvas;
    const btnX = width - 50;
    const btnY = 25;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    this.roundRect(ctx, btnX, btnY, 35, 35, 8);
    ctx.fill();

    ctx.font = '18px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.textAlign = 'center';
    ctx.fillText('🔄', btnX + 17, btnY + 24);

    this.refreshButton = { x: btnX, y: btnY, width: 35, height: 35 };
  }

  /**
   * 获取分数标签
   */
  getScoreLabel() {
    const labels = {
      prosperity: '繁荣度',
      challenge: '最高分',
      poem: '诗词数',
      signin: '签到天数',
      collection: '收藏数'
    };
    return labels[this.currentTab] || '分数';
  }

  /**
   * 格式化分数
   */
  formatScore(score) {
    if (score >= 10000) {
      return (score / 10000).toFixed(1) + 'w';
    }
    return score.toString();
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

  /**
   * 触摸开始
   */
  onTouchStart(touch) {
    this.touchStartY = touch.y;
    this.lastTouchY = touch.y;
  }

  /**
   * 触摸移动
   */
  onTouchMove(touch) {
    if (touch.y > 220) {
      const deltaY = this.lastTouchY - touch.y;
      this.scrollY = Math.max(0, Math.min(this.maxScrollY, this.scrollY + deltaY));
      this.lastTouchY = touch.y;
    }
  }

  /**
   * 触摸结束
   */
  onTouchEnd(touch) {
    // 检查是否是滑动
    if (Math.abs(touch.y - this.touchStartY) > 10) {
      return;
    }

    // 返回按钮
    if (this.isInRect(touch, this.backButton)) {
      audioManager.playClick();
      this.manager.switchTo('home');
      return;
    }

    // 刷新按钮
    if (this.isInRect(touch, this.refreshButton)) {
      audioManager.playClick();
      rankManager.refreshRank();
      this.loadRankData();
      return;
    }

    // 标签点击
    if (this.tabsArea && touch.y >= this.tabsArea.y && touch.y <= this.tabsArea.y + this.tabsArea.height) {
      const tabIndex = Math.floor(touch.x / this.tabsArea.tabWidth);
      if (tabIndex >= 0 && tabIndex < this.tabs.length) {
        const newTab = this.tabs[tabIndex].key;
        if (newTab !== this.currentTab) {
          audioManager.playClick();
          this.currentTab = newTab;
          this.loadRankData();
        }
      }
      return;
    }

    // 点赞按钮点击
    if (touch.y > 220 && touch.y < this.canvas.height - 100) {
      this.handleLikeClick(touch);
    }
  }

  /**
   * 处理点赞点击
   */
  handleLikeClick(touch) {
    const { width } = this.canvas;
    const listY = 220;
    const itemHeight = 70;
    const listData = this.rankList.slice(3);

    const adjustedY = touch.y + this.scrollY - listY;
    const itemIndex = Math.floor(adjustedY / itemHeight);

    if (itemIndex >= 0 && itemIndex < listData.length) {
      const player = listData[itemIndex];
      if (!player.isMe) {
        // 检查是否点击了点赞按钮区域
        const btnX = width - 75;
        if (touch.x >= btnX && touch.x <= btnX + 50) {
          audioManager.playClick();
          const result = rankManager.likeFriend(player.oderId);
          if (result.success) {
            player.liked = true;
            audioManager.playSuccess();
          }
        }
      }
    }
  }

  /**
   * 检查点击是否在矩形内
   */
  isInRect(touch, rect) {
    if (!rect) return false;
    return touch.x >= rect.x && touch.x <= rect.x + rect.width &&
           touch.y >= rect.y && touch.y <= rect.y + rect.height;
  }
}

module.exports = RankScene;
