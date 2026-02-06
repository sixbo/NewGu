/**
 * EffectManager - 特效管理器
 * 负责游戏中的各种视觉特效：答题反馈、连击效果、奖励动画等
 */

class EffectManager {
  constructor() {
    this.effects = [];
    this.screenShake = { active: false, intensity: 0, duration: 0 };
    this.screenFlash = { active: false, color: '', alpha: 0, duration: 0 };
    this.comboDisplay = { active: false, combo: 0, scale: 1, alpha: 1 };
    this.particles = [];
    this.floatingTexts = [];
  }

  /**
   * 初始化
   */
  init() {
    console.log('[EffectManager] 初始化完成');
  }

  /**
   * 更新所有特效
   */
  update(dt) {
    // 更新屏幕震动
    if (this.screenShake.active) {
      this.screenShake.duration -= dt;
      if (this.screenShake.duration <= 0) {
        this.screenShake.active = false;
      }
    }

    // 更新屏幕闪烁
    if (this.screenFlash.active) {
      this.screenFlash.duration -= dt;
      this.screenFlash.alpha = Math.max(0, this.screenFlash.alpha - dt * 3);
      if (this.screenFlash.duration <= 0) {
        this.screenFlash.active = false;
      }
    }

    // 更新连击显示
    if (this.comboDisplay.active) {
      this.comboDisplay.scale = Math.max(1, this.comboDisplay.scale - dt * 3);
      this.comboDisplay.alpha = Math.max(0, this.comboDisplay.alpha - dt * 0.5);
      if (this.comboDisplay.alpha <= 0) {
        this.comboDisplay.active = false;
      }
    }

    // 更新粒子
    this.particles = this.particles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.gravity * dt;
      p.life -= dt;
      p.alpha = Math.max(0, p.life / p.maxLife);
      p.scale = p.alpha * p.maxScale;
      return p.life > 0;
    });

    // 更新浮动文字
    this.floatingTexts = this.floatingTexts.filter(t => {
      t.y -= t.speed * dt;
      t.life -= dt;
      t.alpha = Math.max(0, t.life / t.maxLife);
      t.scale = 1 + (1 - t.alpha) * 0.3;
      return t.life > 0;
    });

    // 更新通用特效
    this.effects = this.effects.filter(e => {
      e.progress += dt / e.duration;
      return e.progress < 1;
    });
  }

  /**
   * 渲染所有特效
   */
  render(ctx, canvas) {
    const { width, height } = canvas;

    // 应用屏幕震动
    if (this.screenShake.active) {
      const shakeX = (Math.random() - 0.5) * this.screenShake.intensity;
      const shakeY = (Math.random() - 0.5) * this.screenShake.intensity;
      ctx.translate(shakeX, shakeY);
    }

    // 渲染粒子
    this.renderParticles(ctx);

    // 渲染浮动文字
    this.renderFloatingTexts(ctx);

    // 渲染连击显示
    this.renderComboDisplay(ctx, canvas);

    // 渲染屏幕闪烁（最后渲染，覆盖在最上层）
    if (this.screenFlash.active && this.screenFlash.alpha > 0) {
      ctx.fillStyle = this.screenFlash.color.replace(')', `, ${this.screenFlash.alpha})`).replace('rgb', 'rgba');
      ctx.fillRect(0, 0, width, height);
    }

    // 重置变换
    if (this.screenShake.active) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
  }

  /**
   * 渲染粒子
   */
  renderParticles(ctx) {
    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.scale(p.scale, p.scale);
      ctx.rotate(p.rotation);

      if (p.type === 'star') {
        this.drawStar(ctx, 0, 0, p.size, 5, 0.5, p.color);
      } else if (p.type === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      } else if (p.type === 'emoji') {
        ctx.font = `${p.size}px "Microsoft YaHei"`;
        ctx.textAlign = 'center';
        ctx.fillText(p.emoji, 0, p.size / 3);
      } else if (p.type === 'sparkle') {
        this.drawSparkle(ctx, 0, 0, p.size, p.color);
      }

      ctx.restore();
    });
  }

  /**
   * 渲染浮动文字
   */
  renderFloatingTexts(ctx) {
    this.floatingTexts.forEach(t => {
      ctx.save();
      ctx.globalAlpha = t.alpha;
      ctx.translate(t.x, t.y);
      ctx.scale(t.scale, t.scale);

      // 文字阴影
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;

      ctx.font = `bold ${t.fontSize}px "Microsoft YaHei"`;
      ctx.textAlign = 'center';
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, 0, 0);

      ctx.restore();
    });
  }

  /**
   * 渲染连击显示
   */
  renderComboDisplay(ctx, canvas) {
    if (!this.comboDisplay.active) return;

    const { width } = canvas;
    const combo = this.comboDisplay.combo;

    ctx.save();
    ctx.globalAlpha = this.comboDisplay.alpha;
    ctx.translate(width / 2, 200);
    ctx.scale(this.comboDisplay.scale, this.comboDisplay.scale);

    // 连击数字
    ctx.font = 'bold 60px "Microsoft YaHei"';
    ctx.textAlign = 'center';

    // 渐变色
    const gradient = ctx.createLinearGradient(-50, -30, 50, 30);
    if (combo >= 10) {
      gradient.addColorStop(0, '#FF6B6B');
      gradient.addColorStop(0.5, '#FFE66D');
      gradient.addColorStop(1, '#FF6B6B');
    } else if (combo >= 5) {
      gradient.addColorStop(0, '#FFD93D');
      gradient.addColorStop(1, '#FF8C00');
    } else {
      gradient.addColorStop(0, '#4ECDC4');
      gradient.addColorStop(1, '#44A08D');
    }

    ctx.fillStyle = gradient;
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 4;
    ctx.strokeText(`${combo}`, 0, 0);
    ctx.fillText(`${combo}`, 0, 0);

    // 连击文字
    ctx.font = 'bold 20px "Microsoft YaHei"';
    ctx.fillStyle = '#FFF';
    ctx.fillText('COMBO!', 0, 35);

    ctx.restore();
  }

  /**
   * 绘制星星
   */
  drawStar(ctx, cx, cy, outerRadius, points, innerRatio, color) {
    const innerRadius = outerRadius * innerRatio;
    const step = Math.PI / points;

    ctx.beginPath();
    for (let i = 0; i < 2 * points; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = i * step - Math.PI / 2;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  /**
   * 绘制闪光
   */
  drawSparkle(ctx, x, y, size, color) {
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.lineTo(x + size * 0.3, y - size * 0.3);
    ctx.lineTo(x + size, y);
    ctx.lineTo(x + size * 0.3, y + size * 0.3);
    ctx.lineTo(x, y + size);
    ctx.lineTo(x - size * 0.3, y + size * 0.3);
    ctx.lineTo(x - size, y);
    ctx.lineTo(x - size * 0.3, y - size * 0.3);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  // ==================== 特效触发方法 ====================

  /**
   * 答对特效
   */
  playCorrectEffect(x, y) {
    // 屏幕边缘金光闪烁
    this.screenFlash = {
      active: true,
      color: 'rgb(255, 215, 0)',
      alpha: 0.3,
      duration: 0.3
    };

    // 星星粒子爆发
    this.createParticleBurst(x, y, {
      count: 12,
      type: 'star',
      colors: ['#FFD700', '#FFA500', '#FFEC8B', '#FFE4B5'],
      minSize: 8,
      maxSize: 15,
      minSpeed: 100,
      maxSpeed: 250,
      gravity: 200,
      life: 1
    });

    // 闪光粒子
    this.createParticleBurst(x, y, {
      count: 8,
      type: 'sparkle',
      colors: ['#FFFFFF', '#FFFACD'],
      minSize: 5,
      maxSize: 10,
      minSpeed: 50,
      maxSpeed: 150,
      gravity: 0,
      life: 0.6
    });

    // 浮动文字
    this.addFloatingText(x, y - 30, '✓ 正确!', '#4CAF50', 24);
  }

  /**
   * 答错特效
   */
  playWrongEffect(x, y) {
    // 轻微屏幕震动
    this.screenShake = {
      active: true,
      intensity: 8,
      duration: 0.2
    };

    // 红色闪烁
    this.screenFlash = {
      active: true,
      color: 'rgb(244, 67, 54)',
      alpha: 0.2,
      duration: 0.2
    };

    // 浮动文字
    this.addFloatingText(x, y - 30, '✗ 错误', '#F44336', 24);
  }

  /**
   * 连击特效
   */
  playComboEffect(combo, x, y) {
    this.comboDisplay = {
      active: true,
      combo: combo,
      scale: 1.5,
      alpha: 1
    };

    // 连击越高，特效越华丽
    if (combo >= 10) {
      // 超级连击 - 彩虹粒子
      this.createParticleBurst(x, y, {
        count: 20,
        type: 'star',
        colors: ['#FF6B6B', '#FFE66D', '#4ECDC4', '#A78BFA', '#F472B6'],
        minSize: 10,
        maxSize: 20,
        minSpeed: 150,
        maxSpeed: 300,
        gravity: 150,
        life: 1.2
      });

      this.addFloatingText(x, y - 60, '🔥 AMAZING!', '#FF6B6B', 28);
    } else if (combo >= 5) {
      // 高连击 - 金色粒子
      this.createParticleBurst(x, y, {
        count: 15,
        type: 'star',
        colors: ['#FFD700', '#FFA500'],
        minSize: 8,
        maxSize: 15,
        minSpeed: 100,
        maxSpeed: 200,
        gravity: 180,
        life: 1
      });

      this.addFloatingText(x, y - 60, '⭐ GREAT!', '#FFD700', 26);
    } else if (combo >= 3) {
      // 普通连击
      this.createParticleBurst(x, y, {
        count: 10,
        type: 'circle',
        colors: ['#4ECDC4', '#44A08D'],
        minSize: 5,
        maxSize: 10,
        minSpeed: 80,
        maxSpeed: 150,
        gravity: 200,
        life: 0.8
      });

      this.addFloatingText(x, y - 60, '👍 GOOD!', '#4ECDC4', 22);
    }
  }

  /**
   * 奖励特效
   */
  playRewardEffect(x, y, rewards) {
    // 金币/资源飞出效果
    const emojis = [];
    if (rewards.wood) emojis.push('🪵');
    if (rewards.poetryPoint) emojis.push('📜');
    if (rewards.poetryNote) emojis.push('📋');

    emojis.forEach((emoji, index) => {
      setTimeout(() => {
        this.createEmojiParticles(x, y, emoji, 3);
      }, index * 100);
    });

    // 闪光效果
    this.screenFlash = {
      active: true,
      color: 'rgb(255, 215, 0)',
      alpha: 0.4,
      duration: 0.4
    };
  }

  /**
   * 升级特效
   */
  playLevelUpEffect(x, y) {
    // 大量星星爆发
    this.createParticleBurst(x, y, {
      count: 30,
      type: 'star',
      colors: ['#FFD700', '#FFA500', '#FF6B6B', '#4ECDC4', '#A78BFA'],
      minSize: 10,
      maxSize: 25,
      minSpeed: 200,
      maxSpeed: 400,
      gravity: 100,
      life: 1.5
    });

    // 闪光
    this.createParticleBurst(x, y, {
      count: 15,
      type: 'sparkle',
      colors: ['#FFFFFF', '#FFFACD'],
      minSize: 8,
      maxSize: 15,
      minSpeed: 100,
      maxSpeed: 200,
      gravity: 0,
      life: 0.8
    });

    // 屏幕闪烁
    this.screenFlash = {
      active: true,
      color: 'rgb(255, 255, 255)',
      alpha: 0.5,
      duration: 0.5
    };

    this.addFloatingText(x, y - 50, '🎉 LEVEL UP!', '#FFD700', 32);
  }

  /**
   * 成就解锁特效
   */
  playAchievementEffect(x, y) {
    this.createEmojiParticles(x, y, '🏆', 5);
    this.createEmojiParticles(x, y, '⭐', 8);

    this.screenFlash = {
      active: true,
      color: 'rgb(255, 215, 0)',
      alpha: 0.4,
      duration: 0.5
    };

    this.addFloatingText(x, y - 40, '🏆 成就解锁!', '#FFD700', 26);
  }

  /**
   * 签到特效
   */
  playSignInEffect(x, y, streak) {
    const emojis = ['🎁', '✨', '🌟'];
    emojis.forEach((emoji, i) => {
      setTimeout(() => {
        this.createEmojiParticles(x, y, emoji, 3);
      }, i * 150);
    });

    if (streak >= 7) {
      this.addFloatingText(x, y - 50, `🔥 连续${streak}天!`, '#FF6B6B', 24);
    }
  }

  // ==================== 辅助方法 ====================

  /**
   * 创建粒子爆发
   */
  createParticleBurst(x, y, options) {
    const {
      count = 10,
      type = 'circle',
      colors = ['#FFD700'],
      minSize = 5,
      maxSize = 10,
      minSpeed = 100,
      maxSpeed = 200,
      gravity = 200,
      life = 1
    } = options;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = minSpeed + Math.random() * (maxSpeed - minSpeed);
      const size = minSize + Math.random() * (maxSize - minSize);

      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 50,
        gravity: gravity,
        size: size,
        maxScale: 1,
        scale: 1,
        rotation: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: type,
        life: life,
        maxLife: life,
        alpha: 1
      });
    }
  }

  /**
   * 创建emoji粒子
   */
  createEmojiParticles(x, y, emoji, count = 5) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 80 + Math.random() * 120;

      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 80,
        gravity: 150,
        size: 20 + Math.random() * 10,
        maxScale: 1,
        scale: 1,
        rotation: 0,
        emoji: emoji,
        type: 'emoji',
        life: 1.2,
        maxLife: 1.2,
        alpha: 1
      });
    }
  }

  /**
   * 添加浮动文字
   */
  addFloatingText(x, y, text, color, fontSize = 20) {
    this.floatingTexts.push({
      x: x,
      y: y,
      text: text,
      color: color,
      fontSize: fontSize,
      speed: 60,
      life: 1.5,
      maxLife: 1.5,
      alpha: 1,
      scale: 1
    });
  }

  /**
   * 清除所有特效
   */
  clear() {
    this.effects = [];
    this.particles = [];
    this.floatingTexts = [];
    this.screenShake.active = false;
    this.screenFlash.active = false;
    this.comboDisplay.active = false;
  }
}

// 导出单例
module.exports = new EffectManager();
