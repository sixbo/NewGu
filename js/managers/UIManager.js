/**
 * UIManager - UI管理器
 * 负责弹窗、按钮等UI组件的管理
 */

class UIManager {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.modal = null;  // 当前显示的弹窗
    this.onModalClose = null;  // 弹窗关闭回调
    this.toast = null;  // 当前显示的Toast
    this.toastTimer = null;  // Toast定时器
    this.modalScrollY = 0;  // 弹窗内容滚动位置
    this.modalMaxScrollY = 0;  // 弹窗最大滚动距离
    this.modalTouchStartY = 0;  // 弹窗触摸起始Y
    this.modalTouchStartScrollY = 0;  // 触摸开始时的滚动位置
    this.modalIsDragging = false;  // 是否正在拖动滚动
    this.modalContentArea = null;  // 内容区域信息
    this.modalLines = [];  // 弹窗内容行
  }

  /**
   * 初始化UI管理器
   */
  init(canvas, ctx) {
    // 使用逻辑尺寸
    this.canvas = {
      width: canvas.logicWidth || canvas.width,
      height: canvas.logicHeight || canvas.height
    };
    this.ctx = ctx;
    console.log('[UIManager] 初始化完成');
  }

  /**
   * 显示弹窗
   * @param {Object} options - 弹窗配置
   */
  showModal(options) {
    this.modal = {
      title: options.title || '提示',
      content: options.content || '',
      buttons: options.buttons || [{ text: '确定', type: 'primary' }],
      onButtonClick: options.onButtonClick || (() => this.hideModal())
    };
    this.modalScrollY = 0;  // 重置滚动位置
    this.modalMaxScrollY = 0;
    console.log('[UIManager] 显示弹窗:', this.modal.title);
  }

  /**
   * 隐藏弹窗
   */
  hideModal() {
    this.modal = null;
    this.modalScrollY = 0;
    this.modalMaxScrollY = 0;
    this.modalIsDragging = false;
    this.modalContentArea = null;
    if (this.onModalClose) {
      this.onModalClose();
      this.onModalClose = null;
    }
  }

  /**
   * 显示成功弹窗
   */
  showSuccess(title, content, onClose) {
    this.onModalClose = onClose;
    this.showModal({
      title: title,
      content: content,
      buttons: [{ text: '确定', type: 'primary' }],
      onButtonClick: () => this.hideModal()
    });
  }

  /**
   * 显示错误/提示弹窗
   */
  showAlert(content, onClose) {
    this.onModalClose = onClose;
    this.showModal({
      title: '提示',
      content: content,
      buttons: [{ text: '确定', type: 'primary' }],
      onButtonClick: () => this.hideModal()
    });
  }

  /**
   * 显示确认弹窗
   */
  showConfirm(title, content, onConfirm, onCancel) {
    this.showModal({
      title: title,
      content: content,
      buttons: [
        { text: '取消', type: 'default' },
        { text: '确认', type: 'primary' }
      ],
      onButtonClick: (index) => {
        this.hideModal();
        if (index === 1 && onConfirm) {
          onConfirm();
        } else if (index === 0 && onCancel) {
          onCancel();
        }
      }
    });
  }

  /**
   * 显示Toast提示
   * @param {string} message - 提示内容
   * @param {number} duration - 显示时长（毫秒），默认2000
   */
  showToast(message, duration = 2000) {
    // 清除之前的Toast定时器
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toast = {
      message: message,
      startTime: Date.now(),
      duration: duration
    };

    // 设置自动隐藏
    this.toastTimer = setTimeout(() => {
      this.toast = null;
      this.toastTimer = null;
    }, duration);

    console.log('[UIManager] 显示Toast:', message);
  }

  /**
   * 隐藏Toast
   */
  hideToast() {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    this.toast = null;
  }

  /**
   * 检查是否有Toast显示
   */
  hasToast() {
    return this.toast !== null;
  }

  /**
   * 渲染弹窗
   */
  renderModal(ctx) {
    if (!this.modal) return;

    const { width, height } = this.canvas;

    // 半透明背景遮罩
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, width, height);

    // 弹窗宽度 - 增加宽度以容纳更多文字
    const modalWidth = Math.min(width * 0.88, 340);
    const maxTextWidth = modalWidth - 60; // 文字最大宽度，留出更多边距

    // 将内容按换行符分割，然后对每行进行自动换行处理
    const rawLines = this.modal.content.split('\n');
    const lines = [];
    ctx.font = '15px "Microsoft YaHei"';

    rawLines.forEach(rawLine => {
      if (rawLine === '') {
        lines.push('');
        return;
      }
      // 自动换行处理
      let currentLine = '';
      for (let i = 0; i < rawLine.length; i++) {
        const testLine = currentLine + rawLine[i];
        const testWidth = ctx.measureText(testLine).width;
        if (testWidth > maxTextWidth && currentLine !== '') {
          lines.push(currentLine);
          currentLine = rawLine[i];
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        lines.push(currentLine);
      }
    });

    const lineHeight = 28;
    const contentHeight = Math.max(lineHeight, lines.length * lineHeight);

    // 弹窗尺寸（动态高度，限制最大高度）
    // 标题区域约80px，按钮区域约80px，内容区域需要contentHeight + padding
    const maxModalHeight = height * 0.75;
    const minModalHeight = 220;
    const calculatedHeight = 160 + contentHeight + 20; // 标题+内容+按钮+padding
    const modalHeight = Math.min(maxModalHeight, Math.max(minModalHeight, calculatedHeight));
    const modalX = (width - modalWidth) / 2;
    const modalY = (height - modalHeight) / 2;

    // 外层阴影效果
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;

    // 弹窗背景渐变
    const bgGradient = ctx.createLinearGradient(modalX, modalY, modalX, modalY + modalHeight);
    bgGradient.addColorStop(0, '#FFFEF8');
    bgGradient.addColorStop(1, '#FFF5E6');
    ctx.fillStyle = bgGradient;
    this.roundRect(ctx, modalX, modalY, modalWidth, modalHeight, 20);
    ctx.fill();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // 装饰边框
    ctx.strokeStyle = '#D4A574';
    ctx.lineWidth = 2;
    this.roundRect(ctx, modalX, modalY, modalWidth, modalHeight, 20);
    ctx.stroke();

    // 顶部装饰条
    const headerGradient = ctx.createLinearGradient(modalX, modalY, modalX + modalWidth, modalY);
    headerGradient.addColorStop(0, '#FFD700');
    headerGradient.addColorStop(0.5, '#FFA500');
    headerGradient.addColorStop(1, '#FFD700');
    ctx.fillStyle = headerGradient;
    this.roundRectTop(ctx, modalX, modalY, modalWidth, 8, 20);
    ctx.fill();

    // 标题背景装饰
    ctx.fillStyle = 'rgba(255, 215, 0, 0.15)';
    ctx.beginPath();
    ctx.ellipse(width / 2, modalY + 50, 100, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // 标题
    ctx.fillStyle = '#8B4513';
    ctx.font = 'bold 22px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(this.modal.title, width / 2, modalY + 55);

    // 分隔线
    ctx.strokeStyle = '#E8D5B7';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(modalX + 30, modalY + 75);
    ctx.lineTo(modalX + modalWidth - 30, modalY + 75);
    ctx.stroke();

    // 内容区域（带裁剪，防止超出）
    const contentStartY = modalY + 90;
    const contentAreaHeight = modalHeight - 160; // 留出标题和按钮空间

    // 计算最大滚动距离
    this.modalMaxScrollY = Math.max(0, contentHeight - contentAreaHeight);

    // 保存内容区域信息用于触摸处理
    this.modalContentArea = {
      x: modalX + 10,
      y: contentStartY,
      width: modalWidth - 20,
      height: contentAreaHeight
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(modalX + 10, contentStartY, modalWidth - 20, contentAreaHeight);
    ctx.clip();

    lines.forEach((line, index) => {
      // 应用滚动偏移，文字从 contentStartY + 20 开始，留出顶部间距
      const lineY = contentStartY + 22 + index * lineHeight - this.modalScrollY;

      // 跳过不在可视区域的行（优化性能）
      if (lineY < contentStartY - lineHeight || lineY > contentStartY + contentAreaHeight + lineHeight) {
        return;
      }

      // 检测是否是特殊行
      if (line.includes('⏰') || line.includes('正确答案')) {
        // 时间到/答案提示样式
        ctx.fillStyle = '#D32F2F';
        ctx.font = 'bold 15px "Microsoft YaHei"';
      } else if (line.includes('🪵') || line.includes('📜') || line.includes('🎉') || line.includes('📋')) {
        // 奖励文字样式
        ctx.fillStyle = '#5D4E37';
        ctx.font = '14px "Microsoft YaHei"';
      } else if (line.includes('"') || line.includes('"')) {
        // 诗句样式
        ctx.fillStyle = '#8B6914';
        ctx.font = 'italic 15px "Microsoft YaHei"';
      } else if (line.includes('获得奖励') || line.includes('解锁') || line.includes('成语')) {
        // 小标题样式
        ctx.fillStyle = '#A0522D';
        ctx.font = 'bold 14px "Microsoft YaHei"';
      } else {
        // 普通文字
        ctx.fillStyle = '#5D4E37';
        ctx.font = '15px "Microsoft YaHei"';
      }
      ctx.textAlign = 'center';
      ctx.fillText(line, width / 2, lineY);
    });

    ctx.restore();

    // 绘制滚动条（如果内容可滚动）
    if (this.modalMaxScrollY > 0) {
      const scrollTrackHeight = contentAreaHeight;
      const scrollBarHeight = Math.max(30, scrollTrackHeight * (contentAreaHeight / contentHeight));
      const scrollBarY = contentStartY + (this.modalScrollY / this.modalMaxScrollY) * (scrollTrackHeight - scrollBarHeight);
      const scrollBarX = modalX + modalWidth - 16;

      // 滚动条轨道
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      this.roundRect(ctx, scrollBarX, contentStartY, 5, scrollTrackHeight, 2);
      ctx.fill();

      // 滚动条滑块
      ctx.fillStyle = 'rgba(139, 69, 19, 0.5)';
      this.roundRect(ctx, scrollBarX, scrollBarY, 5, scrollBarHeight, 2);
      ctx.fill();

      // 底部提示（如果还有更多内容）
      if (this.modalScrollY < this.modalMaxScrollY - 5) {
        ctx.fillStyle = 'rgba(139, 69, 19, 0.6)';
        ctx.font = '11px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText('↓ 下滑查看更多', width / 2, contentStartY + contentAreaHeight + 8);
      }
    }

    // 按钮区域
    const btnWidth = 120;
    const btnHeight = 44;
    const btnY = modalY + modalHeight - 60;
    const btnCount = this.modal.buttons.length;
    const totalBtnWidth = btnCount * btnWidth + (btnCount - 1) * 20;
    let btnStartX = (width - totalBtnWidth) / 2;

    this.modal.buttonRects = [];

    this.modal.buttons.forEach((btn, index) => {
      const btnX = btnStartX + index * (btnWidth + 20);

      // 按钮阴影
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 3;

      // 按钮背景渐变
      if (btn.type === 'primary') {
        const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnHeight);
        btnGradient.addColorStop(0, '#FFB347');
        btnGradient.addColorStop(1, '#FF8C00');
        ctx.fillStyle = btnGradient;
      } else {
        const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnHeight);
        btnGradient.addColorStop(0, '#B8B8B8');
        btnGradient.addColorStop(1, '#909090');
        ctx.fillStyle = btnGradient;
      }
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 22);
      ctx.fill();

      // 重置阴影
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // 按钮边框
      if (btn.type === 'primary') {
        ctx.strokeStyle = '#E67300';
      } else {
        ctx.strokeStyle = '#707070';
      }
      ctx.lineWidth = 2;
      this.roundRect(ctx, btnX, btnY, btnWidth, btnHeight, 22);
      ctx.stroke();

      // 按钮文字
      ctx.fillStyle = '#FFF';
      ctx.font = 'bold 17px "Microsoft YaHei"';
      ctx.fillText(btn.text, btnX + btnWidth / 2, btnY + btnHeight / 2 + 6);

      // 记录按钮区域
      this.modal.buttonRects.push({
        x: btnX,
        y: btnY,
        width: btnWidth,
        height: btnHeight,
        index: index
      });
    });
  }

  /**
   * 渲染Toast提示
   */
  renderToast(ctx) {
    if (!this.toast) return;

    const { width, height } = this.canvas;
    const message = this.toast.message;

    // 计算Toast尺寸
    ctx.font = '16px "Microsoft YaHei"';
    const textWidth = ctx.measureText(message).width;
    const toastWidth = Math.min(textWidth + 40, width - 60);
    const toastHeight = 44;
    const toastX = (width - toastWidth) / 2;
    const toastY = height / 2 - toastHeight / 2;

    // 计算透明度（淡入淡出效果）
    const elapsed = Date.now() - this.toast.startTime;
    const fadeInDuration = 200;
    const fadeOutDuration = 300;
    let alpha = 1;

    if (elapsed < fadeInDuration) {
      // 淡入
      alpha = elapsed / fadeInDuration;
    } else if (elapsed > this.toast.duration - fadeOutDuration) {
      // 淡出
      alpha = (this.toast.duration - elapsed) / fadeOutDuration;
    }
    alpha = Math.max(0, Math.min(1, alpha));

    // Toast背景
    ctx.fillStyle = `rgba(0, 0, 0, ${0.75 * alpha})`;
    this.roundRect(ctx, toastX, toastY, toastWidth, toastHeight, 22);
    ctx.fill();

    // Toast文字
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.font = '16px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText(message, width / 2, toastY + toastHeight / 2 + 6);
  }

  /**
   * 绘制顶部圆角矩形（用于装饰条）
   */
  roundRectTop(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height);
    ctx.lineTo(x, y + height);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  /**
   * 处理弹窗触摸开始
   */
  handleModalTouchStart(x, y) {
    if (!this.modal) return false;
    this.modalTouchStartY = y;
    this.modalTouchStartScrollY = this.modalScrollY;
    this.modalIsDragging = false;
    return true;
  }

  /**
   * 处理弹窗触摸移动（滚动）
   */
  handleModalTouchMove(x, y) {
    if (!this.modal || this.modalMaxScrollY <= 0) return false;

    const deltaY = this.modalTouchStartY - y;

    // 如果移动距离超过阈值，标记为拖动
    if (Math.abs(deltaY) > 5) {
      this.modalIsDragging = true;
    }

    if (this.modalIsDragging) {
      // 计算新的滚动位置
      let newScrollY = this.modalTouchStartScrollY + deltaY;
      // 限制滚动范围
      newScrollY = Math.max(0, Math.min(this.modalMaxScrollY, newScrollY));
      this.modalScrollY = newScrollY;
      return true; // 需要重新渲染
    }
    return false;
  }

  /**
   * 处理弹窗点击
   */
  handleModalTouch(x, y) {
    if (!this.modal || !this.modal.buttonRects) return false;

    // 如果是拖动操作，不触发按钮点击
    if (this.modalIsDragging) {
      this.modalIsDragging = false;
      return true;
    }

    for (const rect of this.modal.buttonRects) {
      if (x >= rect.x && x <= rect.x + rect.width &&
          y >= rect.y && y <= rect.y + rect.height) {
        if (this.modal.onButtonClick) {
          this.modal.onButtonClick(rect.index);
        }
        return true;
      }
    }
    return true; // 点击弹窗区域，阻止事件传递
  }

  /**
   * 检查是否有弹窗显示
   */
  hasModal() {
    return this.modal !== null;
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
}

// 导出单例
module.exports = new UIManager();
