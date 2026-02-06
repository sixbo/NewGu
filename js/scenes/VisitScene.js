/**
 * VisitScene - 拜访好友场景
 * 展示好友家园，可点赞
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const taskManager = require('../managers/TaskManager');
const uiManager = require('../managers/UIManager');

// 预设的好友家园数据
const FRIEND_LIST = [
  {
    id: 'ai_friend_001',
    name: 'AI书童',
    avatar: '🤖',
    homeMap: [
      [101, 0, 102, 0, 101],
      [0, 103, 0, 103, 0],
      [102, 0, 101, 0, 102],
      [0, 103, 0, 103, 0],
      [101, 0, 102, 0, 101]
    ],
    homeLevels: { '1_1': 2, '1_3': 2, '3_1': 2, '3_3': 2 },
    prosperity: 186
  },
  {
    id: 'ai_friend_002',
    name: '诗仙小白',
    avatar: '👤',
    homeMap: [
      [104, 105, 0, 105, 104],
      [106, 0, 107, 0, 106],
      [0, 108, 103, 108, 0],
      [106, 0, 107, 0, 106],
      [104, 105, 0, 105, 104]
    ],
    homeLevels: { '2_2': 3 },
    prosperity: 210
  }
];

class VisitScene extends BaseScene {
  constructor() {
    super();
    this.gridSize = 5;
    this.cellSize = 0;
    this.gridStartX = 0;
    this.gridStartY = 0;
    this.hasLiked = false;
    this.currentFriendIndex = 0;
    this.currentFriend = null;
  }

  onEnter(params) {
    super.onEnter(params);
    this.currentFriendIndex = 0;
    this.currentFriend = FRIEND_LIST[this.currentFriendIndex];
    this.hasLiked = dataManager.hasLikedFriend(this.currentFriend.id);
    this.calculateGridLayout();
    this.setupButtons();
  }

  calculateGridLayout() {
    const { width, height } = this.canvas;
    const availableHeight = height - 60 - 80 - 160;
    const availableWidth = width - 40;

    this.cellSize = Math.min(availableWidth / this.gridSize, availableHeight / this.gridSize);
    this.gridStartX = (width - this.cellSize * this.gridSize) / 2;
    this.gridStartY = 150 + (availableHeight - this.cellSize * this.gridSize) / 2;
  }

  setupButtons() {
    const { width, height } = this.canvas;
    this.buttons = [];

    // 点赞按钮（导航栏高度80px，按钮需要在导航栏上方）- 横向排列
    this.addButton({
      x: width / 2 - 130,
      y: height - 160,
      width: 120,
      height: 45,
      text: this.hasLiked ? '👍 已点赞' : '👍 点赞',
      style: this.hasLiked ? 'default' : 'success',
      disabled: this.hasLiked,
      onClick: () => this.onLike()
    });

    // 切换好友按钮
    if (FRIEND_LIST.length > 1) {
      this.addButton({
        x: width / 2 + 10,
        y: height - 160,
        width: 120,
        height: 45,
        text: '👉 下一位',
        style: 'default',
        onClick: () => this.nextFriend()
      });
    }
  }

  nextFriend() {
    this.currentFriendIndex = (this.currentFriendIndex + 1) % FRIEND_LIST.length;
    this.currentFriend = FRIEND_LIST[this.currentFriendIndex];
    this.hasLiked = dataManager.hasLikedFriend(this.currentFriend.id);
    this.setupButtons();
    this.manager.render();
  }

  render(ctx) {
    const { width, height } = this.canvas;

    // 背景渐变（温馨的暖色调）
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#FFF5E8');
    gradient.addColorStop(0.5, '#FFE8D8');
    gradient.addColorStop(1, '#F8D8C8');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 装饰性元素
    ctx.fillStyle = 'rgba(255, 200, 150, 0.2)';
    ctx.beginPath();
    ctx.arc(width - 40, 120, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(40, height - 200, 50, 0, Math.PI * 2);
    ctx.fill();

    // 渲染顶部资源栏
    this.renderResourceBar(ctx);

    // 好友信息卡片背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.roundRect(ctx, 15, 68, width - 30, 78, 15);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 180, 100, 0.5)';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 15, 68, width - 30, 78, 15);
    ctx.stroke();

    // 好友头像背景
    ctx.fillStyle = 'rgba(255, 200, 150, 0.3)';
    ctx.beginPath();
    ctx.arc(55, 107, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFB74D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(55, 107, 28, 0, Math.PI * 2);
    ctx.stroke();

    // 好友头像
    ctx.font = '32px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(this.currentFriend.avatar, 55, 118);

    // 好友名称
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.fillText(`${this.currentFriend.name}的家园`, 95, 100);

    // 繁荣度（带图标）
    ctx.font = '14px "Microsoft YaHei"';
    ctx.fillStyle = '#A0522D';
    ctx.fillText(`🌟 繁荣度: ${this.currentFriend.prosperity}`, 95, 122);

    // 好友数量指示（带样式）
    ctx.fillStyle = 'rgba(139, 69, 19, 0.1)';
    this.roundRect(ctx, width - 75, 95, 55, 24, 12);
    ctx.fill();

    ctx.font = 'bold 13px "Microsoft YaHei"';
    ctx.fillStyle = '#8B6914';
    ctx.textAlign = 'center';
    ctx.fillText(`${this.currentFriendIndex + 1}/${FRIEND_LIST.length}`, width - 47, 112);

    // 渲染网格
    this.renderGrid(ctx);

    // 渲染按钮
    this.renderButtons(ctx);

    // 渲染底部导航栏
    this.renderNavBar(ctx);

    // 渲染悬浮PK按钮（支持拖拽）
    if (this.shouldShowPKButton()) {
      this.renderPKButton(ctx);
    }

    // 渲染弹窗
    uiManager.renderModal(ctx);
  }

  renderGrid(ctx) {
    const homeMap = this.currentFriend.homeMap;
    const homeLevels = this.currentFriend.homeLevels || {};

    // 网格整体背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    this.roundRect(ctx, this.gridStartX - 8, this.gridStartY - 8,
                   this.cellSize * this.gridSize + 16, this.cellSize * this.gridSize + 16, 15);
    ctx.fill();

    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        const x = this.gridStartX + col * this.cellSize;
        const y = this.gridStartY + row * this.cellSize;
        const itemId = homeMap[row][col];

        // 格子阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        // 格子背景渐变
        let cellGradient;
        if (itemId === 0) {
          cellGradient = ctx.createLinearGradient(x, y, x, y + this.cellSize);
          cellGradient.addColorStop(0, '#FAFAF5');
          cellGradient.addColorStop(1, '#F0EFE8');
        } else {
          cellGradient = ctx.createLinearGradient(x, y, x, y + this.cellSize);
          cellGradient.addColorStop(0, '#E8F5E0');
          cellGradient.addColorStop(1, '#D0E8C8');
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
        ctx.strokeStyle = itemId === 0 ? '#D8D0C0' : '#8CB878';
        ctx.lineWidth = 2;
        this.roundRect(ctx, x + 3, y + 3, this.cellSize - 6, this.cellSize - 6, 10);
        ctx.stroke();

        if (itemId !== 0) {
          const item = dataManager.getSceneItemById(itemId);
          if (item) {
            // 获取等级
            const levelKey = `${row}_${col}`;
            const level = homeLevels[levelKey] || 1;

            // 获取对应等级的emoji
            let emoji = item.emoji;
            if (level > 1 && item.upgrades) {
              const upgrade = item.upgrades.find(u => u.level === level);
              if (upgrade) emoji = upgrade.emoji;
            }

            // 景观图标（带阴影）
            ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
            ctx.shadowBlur = 2;
            ctx.shadowOffsetX = 1;
            ctx.shadowOffsetY = 1;
            ctx.font = '30px "Microsoft YaHei"';
            ctx.textAlign = 'center';
            ctx.fillText(emoji, x + this.cellSize / 2, y + this.cellSize / 2 + 2);
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;

            // 景观名称背景
            ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
            const nameWidth = ctx.measureText(item.name).width + 8;
            this.roundRect(ctx, x + this.cellSize / 2 - nameWidth / 2, y + this.cellSize - 18, nameWidth, 14, 4);
            ctx.fill();

            // 景观名称
            ctx.font = '10px "Microsoft YaHei"';
            ctx.fillStyle = '#4A6B3A';
            ctx.fillText(item.name, x + this.cellSize / 2, y + this.cellSize - 8);

            // 等级标识
            if (level > 1) {
              // 等级背景
              ctx.fillStyle = '#FFD700';
              this.roundRect(ctx, x + this.cellSize - 26, y + 6, 22, 13, 4);
              ctx.fill();
              ctx.strokeStyle = '#DAA520';
              ctx.lineWidth = 1;
              this.roundRect(ctx, x + this.cellSize - 26, y + 6, 22, 13, 4);
              ctx.stroke();

              ctx.fillStyle = '#8B4513';
              ctx.font = 'bold 9px "Microsoft YaHei"';
              ctx.fillText(`Lv${level}`, x + this.cellSize - 15, y + 15);
            }
          }
        }
      }
    }
  }

  onLike() {
    if (this.hasLiked) return;

    const success = dataManager.likeFriend(this.currentFriend.id);
    if (success) {
      this.hasLiked = true;

      // 通知任务系统
      taskManager.onLikeComplete();

      // 奖励资源
      dataManager.addResources({
        poetryPoint: 15,
        wood: 8
      });

      // 检查是否有可领取的任务
      let extraMsg = '';
      if (taskManager.hasClaimableTask()) {
        extraMsg = '\n\n📋 有任务奖励可领取！';
      }

      uiManager.showSuccess(
        '点赞成功！',
        `你为 ${this.currentFriend.name} 送出了一份心意！\n\n获得奖励：\n📜 诗意点 +15\n🪵 木材 +8${extraMsg}`,
        () => {
          this.setupButtons();
          this.manager.render();
        }
      );

      this.setupButtons();
      this.manager.render();
    }
  }

  onTouchEnd(touch) {
    const { x, y } = touch;

    // 优先处理弹窗
    if (uiManager.hasModal()) {
      uiManager.handleModalTouch(x, y);
      this.manager.render();
      return;
    }

    // 检查网格点击（显示景观信息）
    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        const cellX = this.gridStartX + col * this.cellSize;
        const cellY = this.gridStartY + row * this.cellSize;

        if (x >= cellX && x <= cellX + this.cellSize &&
            y >= cellY && y <= cellY + this.cellSize) {
          const itemId = this.currentFriend.homeMap[row][col];
          if (itemId !== 0) {
            const item = dataManager.getSceneItemById(itemId);
            if (item) {
              const levelKey = `${row}_${col}`;
              const level = this.currentFriend.homeLevels[levelKey] || 1;
              uiManager.showAlert(`${item.emoji} ${item.name} Lv.${level}\n${item.description}`);
              this.manager.render();
            }
          }
          return;
        }
      }
    }

    // 调用父类处理按钮和导航栏
    super.onTouchEnd(touch);
  }
}

module.exports = VisitScene;
