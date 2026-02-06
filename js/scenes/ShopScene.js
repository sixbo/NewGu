/**
 * ShopScene - 商店场景
 * 展示商品列表、购买功能、特权状态
 */

const BaseScene = require('./BaseScene');
const dataManager = require('../managers/DataManager');
const shopManager = require('../managers/ShopManager');
const audioManager = require('../managers/AudioManager');

class ShopScene extends BaseScene {
  constructor() {
    super('shop');
    this.currentTab = 'recommend'; // recommend, currency, privilege, skin, bundle
    this.tabs = [
      { key: 'recommend', name: '推荐', icon: '⭐' },
      { key: 'currency', name: '货币', icon: '📜' },
      { key: 'privilege', name: '特权', icon: '👑' },
      { key: 'skin', name: '皮肤', icon: '🎨' },
      { key: 'bundle', name: '礼包', icon: '🎁' }
    ];
    this.products = [];
    this.scrollY = 0;
    this.maxScrollY = 0;
    this.touchStartY = 0;
    this.productCards = [];
  }

  /**
   * 场景进入
   */
  onEnter() {
    super.onEnter();
    shopManager.init();
    this.loadProducts();
    this.calculateLayout();
  }

  /**
   * 加载商品
   */
  loadProducts() {
    if (this.currentTab === 'recommend') {
      this.products = shopManager.getRecommendedProducts();
      // 如果推荐为空，显示热门商品
      if (this.products.length === 0) {
        this.products = Object.values(shopManager.PRODUCTS).filter(p => p.tag);
      }
    } else {
      const typeMap = {
        'currency': shopManager.PRODUCT_TYPES.CURRENCY,
        'privilege': shopManager.PRODUCT_TYPES.PRIVILEGE,
        'skin': shopManager.PRODUCT_TYPES.SKIN,
        'bundle': shopManager.PRODUCT_TYPES.BUNDLE
      };
      this.products = shopManager.getProductsByType(typeMap[this.currentTab]);
    }

    // 添加状态信息
    this.products = this.products.map(p => ({
      ...p,
      status: shopManager.getProductStatus(p.id)
    }));

    this.scrollY = 0;
    this.calculateLayout();
  }

  /**
   * 计算布局
   */
  calculateLayout() {
    const canvas = this.getCanvas();
    const { width } = canvas;

    const cardWidth = width - 40;
    const cardHeight = 120;
    const cardGap = 15;
    const startY = 180;

    this.productCards = this.products.map((product, index) => ({
      product: product,
      x: 20,
      y: startY + index * (cardHeight + cardGap),
      width: cardWidth,
      height: cardHeight
    }));

    // 计算最大滚动距离
    const contentHeight = this.productCards.length * (cardHeight + cardGap);
    const viewHeight = canvas.height - startY - 20;
    this.maxScrollY = Math.max(0, contentHeight - viewHeight);
  }

  /**
   * 获取Canvas
   */
  getCanvas() {
    return this.canvas || { width: 375, height: 667 };
  }

  /**
   * 渲染场景
   */
  render(ctx, canvas) {
    const { width, height } = canvas;

    // 背景渐变
    const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
    bgGradient.addColorStop(0, '#1a1a2e');
    bgGradient.addColorStop(0.5, '#16213e');
    bgGradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // 装饰星星
    this.renderStars(ctx, canvas);

    // 顶部栏
    this.renderHeader(ctx, canvas);

    // 标签栏
    this.renderTabs(ctx, canvas);

    // 特权状态栏（如果有）
    this.renderPrivilegeStatus(ctx, canvas);

    // 商品列表
    this.renderProducts(ctx, canvas);

    // 返回按钮
    this.renderBackButton(ctx);
  }

  /**
   * 渲染星星装饰
   */
  renderStars(ctx, canvas) {
    const { width, height } = canvas;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';

    for (let i = 0; i < 30; i++) {
      const x = (i * 137) % width;
      const y = (i * 89) % height;
      const size = 1 + (i % 3);
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /**
   * 渲染顶部栏
   */
  renderHeader(ctx, canvas) {
    const { width } = canvas;

    // 标题
    ctx.font = 'bold 24px "Microsoft YaHei"';
    ctx.fillStyle = '#FFD700';
    ctx.textAlign = 'center';
    ctx.fillText('🏪 诗境商店', width / 2, 45);

    // 资源显示
    const resources = dataManager.playerData.resources || {};
    const poetryPoint = resources.poetryPoint || 0;
    const wood = resources.wood || 0;

    ctx.font = '14px "Microsoft YaHei"';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#FFF';
    ctx.fillText(`📜 ${poetryPoint}`, width - 80, 45);
    ctx.fillText(`🪵 ${wood}`, width - 20, 45);

    // VIP标识
    if (shopManager.isVip()) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFD700';
      ctx.fillText('👑 VIP', 60, 45);
    }
  }

  /**
   * 渲染标签栏
   */
  renderTabs(ctx, canvas) {
    const { width } = canvas;
    const tabWidth = width / this.tabs.length;
    const tabY = 70;
    const tabHeight = 45;

    this.tabs.forEach((tab, index) => {
      const x = index * tabWidth;
      const isActive = tab.key === this.currentTab;

      // 标签背景
      if (isActive) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.2)';
        ctx.fillRect(x, tabY, tabWidth, tabHeight);

        // 底部指示条
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(x + 10, tabY + tabHeight - 3, tabWidth - 20, 3);
      }

      // 标签文字
      ctx.font = isActive ? 'bold 14px "Microsoft YaHei"' : '14px "Microsoft YaHei"';
      ctx.fillStyle = isActive ? '#FFD700' : '#AAA';
      ctx.textAlign = 'center';
      ctx.fillText(`${tab.icon} ${tab.name}`, x + tabWidth / 2, tabY + 28);
    });

    // 保存标签区域用于点击检测
    this.tabsArea = {
      y: tabY,
      height: tabHeight,
      tabWidth: tabWidth
    };
  }

  /**
   * 渲染特权状态
   */
  renderPrivilegeStatus(ctx, canvas) {
    const { width } = canvas;
    const y = 125;

    // 月卡状态
    if (shopManager.hasPrivilege('monthlyCard')) {
      const daysLeft = shopManager.getMonthlyCardDaysLeft();
      const canClaim = shopManager.canClaimMonthlyCard();

      ctx.fillStyle = 'rgba(255, 215, 0, 0.15)';
      this.roundRect(ctx, 20, y, width - 40, 45, 10);
      ctx.fill();

      ctx.font = '14px "Microsoft YaHei"';
      ctx.fillStyle = '#FFD700';
      ctx.textAlign = 'left';
      ctx.fillText(`🎴 诗仙月卡 · 剩余${daysLeft}天`, 35, y + 28);

      // 领取按钮
      if (canClaim) {
        ctx.fillStyle = '#4CAF50';
        this.roundRect(ctx, width - 100, y + 10, 70, 25, 5);
        ctx.fill();

        ctx.font = 'bold 12px "Microsoft YaHei"';
        ctx.fillStyle = '#FFF';
        ctx.textAlign = 'center';
        ctx.fillText('领取', width - 65, y + 27);

        this.monthlyCardButton = {
          x: width - 100,
          y: y + 10,
          width: 70,
          height: 25
        };
      } else {
        ctx.fillStyle = '#666';
        this.roundRect(ctx, width - 100, y + 10, 70, 25, 5);
        ctx.fill();

        ctx.font = '12px "Microsoft YaHei"';
        ctx.fillStyle = '#999';
        ctx.textAlign = 'center';
        ctx.fillText('已领取', width - 65, y + 27);

        this.monthlyCardButton = null;
      }
    }
  }

  /**
   * 渲染商品列表
   */
  renderProducts(ctx, canvas) {
    const { width, height } = canvas;
    const listY = 180;
    const listHeight = height - listY - 20;

    // 裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, listY, width, listHeight);
    ctx.clip();

    // 渲染商品卡片
    this.productCards.forEach(card => {
      const y = card.y - this.scrollY;

      // 只渲染可见的卡片
      if (y + card.height > listY && y < listY + listHeight) {
        this.renderProductCard(ctx, card.product, card.x, y, card.width, card.height);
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
   * 渲染商品卡片
   */
  renderProductCard(ctx, product, x, y, width, height) {
    const status = product.status || {};
    const isPurchased = status.purchased;

    // 卡片背景
    if (isPurchased) {
      ctx.fillStyle = 'rgba(100, 100, 100, 0.3)';
    } else {
      const gradient = ctx.createLinearGradient(x, y, x + width, y);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
      ctx.fillStyle = gradient;
    }
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.fill();

    // 边框
    ctx.strokeStyle = isPurchased ? 'rgba(150, 150, 150, 0.3)' : 'rgba(255, 215, 0, 0.3)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, x, y, width, height, 12);
    ctx.stroke();

    // 标签
    if (product.tag) {
      const tagColors = {
        '热销': '#FF6B6B',
        '超值': '#4CAF50',
        '推荐': '#2196F3',
        '限定': '#9C27B0',
        '首充': '#FF9800',
        '限购': '#E91E63',
        '限时': '#F44336',
        '尊享': '#FFD700'
      };
      const tagColor = tagColors[product.tag] || '#666';

      ctx.fillStyle = tagColor;
      this.roundRect(ctx, x + width - 50, y, 50, 22, [0, 12, 0, 8]);
      ctx.fill();

      ctx.font = 'bold 11px "Microsoft YaHei"';
      ctx.fillStyle = '#FFF';
      ctx.textAlign = 'center';
      ctx.fillText(product.tag, x + width - 25, y + 15);
    }

    // 图标
    ctx.font = '36px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(product.icon, x + 40, y + 55);

    // 名称
    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.fillStyle = isPurchased ? '#888' : '#FFF';
    ctx.textAlign = 'left';
    ctx.fillText(product.name, x + 80, y + 35);

    // 描述
    ctx.font = '12px "Microsoft YaHei"';
    ctx.fillStyle = isPurchased ? '#666' : '#AAA';
    ctx.fillText(product.description, x + 80, y + 58);

    // 推荐理由
    if (product.reason) {
      ctx.fillStyle = '#FFD700';
      ctx.fillText(`✨ ${product.reason}`, x + 80, y + 78);
    }

    // 价格和购买按钮
    const btnX = x + width - 90;
    const btnY = y + height - 45;
    const btnWidth = 75;
    const btnHeight = 32;

    if (isPurchased) {
      ctx.fillStyle = 'rgba(100, 100, 100, 0.5)';
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 8);
      ctx.fill();

      ctx.font = '14px "Microsoft YaHei"';
      ctx.fillStyle = '#888';
      ctx.textAlign = 'center';
      ctx.fillText('已拥有', btnX + btnWidth / 2, btnY + 21);
    } else {
      // 原价（如果有折扣）
      if (product.originalPrice) {
        ctx.font = '12px "Microsoft YaHei"';
        ctx.fillStyle = '#888';
        ctx.textAlign = 'right';
        const originalText = `¥${product.originalPrice}`;
        ctx.fillText(originalText, btnX - 10, btnY + 20);

        // 删除线
        const textWidth = ctx.measureText(originalText).width;
        ctx.strokeStyle = '#888';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(btnX - 10 - textWidth, btnY + 16);
        ctx.lineTo(btnX - 10, btnY + 16);
        ctx.stroke();
      }

      // 购买按钮
      const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnHeight);
      btnGradient.addColorStop(0, '#FFD700');
      btnGradient.addColorStop(1, '#FFA500');
      ctx.fillStyle = btnGradient;
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 8);
      ctx.fill();

      ctx.font = 'bold 14px "Microsoft YaHei"';
      ctx.fillStyle = '#1a1a2e';
      ctx.textAlign = 'center';
      ctx.fillText(`¥${product.price}`, btnX + btnWidth / 2, btnY + 21);
    }
  }

  /**
   * 渲染返回按钮
   */
  renderBackButton(ctx) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    this.roundRect(ctx, 15, 30, 35, 35, 8);
    ctx.fill();

    ctx.font = '20px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.textAlign = 'center';
    ctx.fillText('←', 32, 53);

    this.backButton = { x: 15, y: 30, width: 35, height: 35 };
  }

  /**
   * 绘制圆角矩形
   */
  roundRect(ctx, x, y, width, height, radius) {
    if (typeof radius === 'number') {
      radius = [radius, radius, radius, radius];
    }
    const [tl, tr, br, bl] = radius;

    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + width - tr, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + tr);
    ctx.lineTo(x + width, y + height - br);
    ctx.quadraticCurveTo(x + width, y + height, x + width - br, y + height);
    ctx.lineTo(x + bl, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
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
    const deltaY = this.lastTouchY - touch.y;
    this.scrollY = Math.max(0, Math.min(this.maxScrollY, this.scrollY + deltaY));
    this.lastTouchY = touch.y;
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

    // 标签点击
    if (this.tabsArea && touch.y >= this.tabsArea.y && touch.y <= this.tabsArea.y + this.tabsArea.height) {
      const tabIndex = Math.floor(touch.x / this.tabsArea.tabWidth);
      if (tabIndex >= 0 && tabIndex < this.tabs.length) {
        const newTab = this.tabs[tabIndex].key;
        if (newTab !== this.currentTab) {
          audioManager.playClick();
          this.currentTab = newTab;
          this.loadProducts();
        }
      }
      return;
    }

    // 月卡领取按钮
    if (this.monthlyCardButton && this.isInRect(touch, this.monthlyCardButton)) {
      this.claimMonthlyCard();
      return;
    }

    // 商品卡片点击
    const listY = 180;
    if (touch.y >= listY) {
      const adjustedY = touch.y + this.scrollY;

      for (const card of this.productCards) {
        if (touch.x >= card.x && touch.x <= card.x + card.width &&
            adjustedY >= card.y && adjustedY <= card.y + card.height) {

          // 检查是否点击购买按钮区域
          const btnX = card.x + card.width - 90;
          const btnY = card.y + card.height - 45;

          if (touch.x >= btnX && adjustedY >= btnY && adjustedY <= btnY + 32) {
            this.purchaseProduct(card.product);
          }
          return;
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

  /**
   * 购买商品
   */
  async purchaseProduct(product) {
    if (!product || product.status?.purchased) {
      return;
    }

    audioManager.playClick();

    try {
      const result = await shopManager.purchase(product.id);

      if (result.success) {
        audioManager.playSuccess();
        this.showPurchaseSuccess(result);
        this.loadProducts(); // 刷新列表
      } else {
        this.showMessage(result.error || '购买失败');
      }
    } catch (e) {
      console.error('[ShopScene] 购买异常:', e);
      this.showMessage('购买失败，请重试');
    }
  }

  /**
   * 领取月卡奖励
   */
  claimMonthlyCard() {
    audioManager.playClick();

    const result = shopManager.claimMonthlyCardReward();
    if (result.success) {
      audioManager.playSuccess();
      this.showMessage(`领取成功！\n📜 +${result.rewards.poetryPoint} 🪵 +${result.rewards.wood}`);
    } else {
      this.showMessage(result.error);
    }
  }

  /**
   * 显示购买成功
   */
  showPurchaseSuccess(result) {
    let message = '🎉 购买成功！\n';

    if (result.rewards) {
      if (result.rewards.poetryPoint) {
        message += `📜 +${result.rewards.poetryPoint} `;
      }
      if (result.rewards.wood) {
        message += `🪵 +${result.rewards.wood} `;
      }
      if (result.rewards.privilege) {
        message += `\n👑 获得特权：${result.rewards.privilege}`;
      }
      if (result.rewards.skin) {
        message += `\n🎨 解锁皮肤：${result.rewards.skin}`;
      }
    }

    this.showMessage(message);
  }

  /**
   * 显示消息
   */
  showMessage(message) {
    if (typeof wx !== 'undefined' && wx.showToast) {
      wx.showToast({
        title: message,
        icon: 'none',
        duration: 2000
      });
    } else {
      console.log('[ShopScene]', message);
    }
  }
}

module.exports = ShopScene;
