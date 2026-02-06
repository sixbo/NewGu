/**
 * HomeEffectManager - 家园环境特效管理器
 * 负责家园场景的动态效果：天气、日夜、粒子、动物等
 */

class HomeEffectManager {
  constructor() {
    // 时间系统
    this.timeOfDay = 'day'; // 'dawn', 'day', 'dusk', 'night'
    this.dayProgress = 0.5; // 0-1, 0=午夜, 0.5=正午

    // 天气系统
    this.weather = 'sunny'; // 'sunny', 'cloudy', 'rainy', 'snowy'
    this.weatherIntensity = 0.5;

    // 季节
    this.season = 'spring'; // 'spring', 'summer', 'autumn', 'winter'

    // 粒子系统
    this.petals = [];      // 花瓣
    this.leaves = [];      // 落叶
    this.raindrops = [];   // 雨滴
    this.snowflakes = [];  // 雪花
    this.clouds = [];      // 云朵
    this.birds = [];       // 小鸟
    this.butterflies = []; // 蝴蝶
    this.fireflies = [];   // 萤火虫（夜晚）

    // 景观特效
    this.glowEffects = [];     // 呼吸光效
    this.buildEffects = [];    // 建造特效
    this.upgradeEffects = [];  // 升级特效

    // 互动动物
    this.animals = [];

    // 动画时间
    this.animTime = 0;

    // 初始化
    this.init();
  }

  init() {
    // 根据真实时间设置日夜
    this.updateTimeOfDay();

    // 随机天气（偏向晴天）
    this.randomizeWeather();

    // 根据月份设置季节
    this.updateSeason();

    // 初始化云朵
    this.initClouds();

    console.log('[HomeEffectManager] 初始化完成', {
      time: this.timeOfDay,
      weather: this.weather,
      season: this.season
    });
  }

  /**
   * 根据真实时间更新日夜
   */
  updateTimeOfDay() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 7) {
      this.timeOfDay = 'dawn';
      this.dayProgress = (hour - 5) / 2 * 0.15; // 0-0.15
    } else if (hour >= 7 && hour < 17) {
      this.timeOfDay = 'day';
      this.dayProgress = 0.15 + (hour - 7) / 10 * 0.7; // 0.15-0.85
    } else if (hour >= 17 && hour < 19) {
      this.timeOfDay = 'dusk';
      this.dayProgress = 0.85 + (hour - 17) / 2 * 0.1; // 0.85-0.95
    } else {
      this.timeOfDay = 'night';
      this.dayProgress = hour >= 19 ? 0.95 + (hour - 19) / 10 * 0.05 : (hour + 5) / 10 * 0.05;
    }
  }

  /**
   * 根据月份更新季节
   */
  updateSeason() {
    const month = new Date().getMonth() + 1;
    if (month >= 3 && month <= 5) {
      this.season = 'spring';
    } else if (month >= 6 && month <= 8) {
      this.season = 'summer';
    } else if (month >= 9 && month <= 11) {
      this.season = 'autumn';
    } else {
      this.season = 'winter';
    }
  }

  /**
   * 随机天气
   */
  randomizeWeather() {
    const rand = Math.random();
    if (rand < 0.6) {
      this.weather = 'sunny';
      this.weatherIntensity = 0.3 + Math.random() * 0.4;
    } else if (rand < 0.8) {
      this.weather = 'cloudy';
      this.weatherIntensity = 0.4 + Math.random() * 0.3;
    } else if (rand < 0.95) {
      this.weather = this.season === 'winter' ? 'snowy' : 'rainy';
      this.weatherIntensity = 0.3 + Math.random() * 0.5;
    } else {
      this.weather = 'snowy';
      this.weatherIntensity = 0.4 + Math.random() * 0.4;
    }
  }

  /**
   * 初始化云朵
   */
  initClouds() {
    this.clouds = [];
    const cloudCount = this.weather === 'cloudy' ? 8 : (this.weather === 'sunny' ? 4 : 6);

    for (let i = 0; i < cloudCount; i++) {
      this.clouds.push(this.createCloud(Math.random() * 400));
    }
  }

  createCloud(x) {
    return {
      x: x,
      y: 30 + Math.random() * 80,
      width: 60 + Math.random() * 80,
      height: 25 + Math.random() * 20,
      speed: 8 + Math.random() * 15,
      opacity: 0.3 + Math.random() * 0.4,
      circles: this.generateCloudCircles()
    };
  }

  generateCloudCircles() {
    const circles = [];
    const count = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      circles.push({
        offsetX: (i - count / 2) * 20 + Math.random() * 10,
        offsetY: Math.random() * 10 - 5,
        radius: 15 + Math.random() * 15
      });
    }
    return circles;
  }

  /**
   * 更新所有效果
   */
  update(dt, canvas) {
    this.animTime += dt;

    // 更新云朵
    this.updateClouds(dt, canvas);

    // 更新天气粒子
    this.updateWeatherParticles(dt, canvas);

    // 更新季节粒子（花瓣/落叶）
    this.updateSeasonParticles(dt, canvas);

    // 更新小动物
    this.updateAnimals(dt, canvas);

    // 更新萤火虫（夜晚）
    if (this.timeOfDay === 'night' || this.timeOfDay === 'dusk') {
      this.updateFireflies(dt, canvas);
    }

    // 更新景观特效
    this.updateGlowEffects(dt);
    this.updateBuildEffects(dt);
    this.updateUpgradeEffects(dt);
  }

  /**
   * 更新云朵
   */
  updateClouds(dt, canvas) {
    const { width } = canvas;

    this.clouds.forEach(cloud => {
      cloud.x += cloud.speed * dt;
      if (cloud.x > width + cloud.width) {
        cloud.x = -cloud.width;
        cloud.y = 30 + Math.random() * 80;
      }
    });
  }

  /**
   * 更新天气粒子
   */
  updateWeatherParticles(dt, canvas) {
    const { width, height } = canvas;

    // 雨滴
    if (this.weather === 'rainy') {
      // 生成新雨滴
      const spawnRate = this.weatherIntensity * 50;
      if (Math.random() < spawnRate * dt) {
        this.raindrops.push({
          x: Math.random() * width,
          y: -10,
          speed: 300 + Math.random() * 200,
          length: 10 + Math.random() * 15,
          opacity: 0.3 + Math.random() * 0.4
        });
      }

      // 更新雨滴
      this.raindrops = this.raindrops.filter(drop => {
        drop.y += drop.speed * dt;
        drop.x -= 20 * dt; // 轻微倾斜
        return drop.y < height;
      });
    }

    // 雪花
    if (this.weather === 'snowy') {
      const spawnRate = this.weatherIntensity * 30;
      if (Math.random() < spawnRate * dt) {
        this.snowflakes.push({
          x: Math.random() * width,
          y: -10,
          speed: 30 + Math.random() * 40,
          size: 2 + Math.random() * 4,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 2 + Math.random() * 2,
          opacity: 0.5 + Math.random() * 0.5
        });
      }

      this.snowflakes = this.snowflakes.filter(flake => {
        flake.y += flake.speed * dt;
        flake.wobble += flake.wobbleSpeed * dt;
        flake.x += Math.sin(flake.wobble) * 20 * dt;
        return flake.y < height;
      });
    }
  }

  /**
   * 更新季节粒子
   */
  updateSeasonParticles(dt, canvas) {
    const { width, height } = canvas;

    // 春天：樱花花瓣
    if (this.season === 'spring' && this.weather !== 'rainy') {
      if (Math.random() < 0.3 * dt) {
        this.petals.push(this.createPetal(width));
      }

      this.petals = this.petals.filter(petal => {
        petal.y += petal.speedY * dt;
        petal.x += petal.speedX * dt;
        petal.rotation += petal.rotationSpeed * dt;
        petal.wobble += petal.wobbleSpeed * dt;
        petal.x += Math.sin(petal.wobble) * 30 * dt;
        return petal.y < height && petal.x > -50 && petal.x < width + 50;
      });
    }

    // 秋天：落叶
    if (this.season === 'autumn') {
      if (Math.random() < 0.25 * dt) {
        this.leaves.push(this.createLeaf(width));
      }

      this.leaves = this.leaves.filter(leaf => {
        leaf.y += leaf.speedY * dt;
        leaf.x += leaf.speedX * dt;
        leaf.rotation += leaf.rotationSpeed * dt;
        leaf.wobble += leaf.wobbleSpeed * dt;
        leaf.x += Math.sin(leaf.wobble) * 40 * dt;
        return leaf.y < height;
      });
    }
  }

  createPetal(canvasWidth) {
    return {
      x: Math.random() * canvasWidth,
      y: -20,
      size: 6 + Math.random() * 6,
      speedY: 25 + Math.random() * 20,
      speedX: -15 + Math.random() * 30,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 3,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 1.5 + Math.random() * 1.5,
      opacity: 0.6 + Math.random() * 0.4,
      color: Math.random() > 0.3 ? '#FFB7C5' : '#FFC0CB'
    };
  }

  createLeaf(canvasWidth) {
    const colors = ['#D2691E', '#CD853F', '#DEB887', '#F4A460', '#D2B48C', '#BC8F8F'];
    return {
      x: Math.random() * canvasWidth,
      y: -20,
      size: 8 + Math.random() * 8,
      speedY: 35 + Math.random() * 25,
      speedX: -20 + Math.random() * 40,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 4,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 1 + Math.random() * 2,
      opacity: 0.7 + Math.random() * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  /**
   * 更新小动物
   */
  updateAnimals(dt, canvas) {
    const { width, height } = canvas;

    // 小鸟
    if (this.timeOfDay === 'day' && Math.random() < 0.02 * dt) {
      if (this.birds.length < 3) {
        this.birds.push(this.createBird(width, height));
      }
    }

    this.birds = this.birds.filter(bird => {
      bird.x += bird.speedX * dt;
      bird.y += Math.sin(bird.wobble) * 15 * dt;
      bird.wobble += bird.wobbleSpeed * dt;
      bird.wingPhase += bird.wingSpeed * dt;
      return bird.x > -50 && bird.x < width + 50;
    });

    // 蝴蝶（春夏白天）
    if ((this.season === 'spring' || this.season === 'summer') &&
        this.timeOfDay === 'day' && this.weather === 'sunny') {
      if (Math.random() < 0.01 * dt && this.butterflies.length < 5) {
        this.butterflies.push(this.createButterfly(width, height));
      }
    }

    this.butterflies = this.butterflies.filter(bf => {
      bf.x += bf.speedX * dt;
      bf.y += bf.speedY * dt;
      bf.wobbleX += bf.wobbleSpeedX * dt;
      bf.wobbleY += bf.wobbleSpeedY * dt;
      bf.x += Math.sin(bf.wobbleX) * 30 * dt;
      bf.y += Math.sin(bf.wobbleY) * 20 * dt;
      bf.wingPhase += bf.wingSpeed * dt;
      bf.life -= dt;

      // 边界反弹
      if (bf.x < 20 || bf.x > width - 20) bf.speedX *= -1;
      if (bf.y < 100 || bf.y > height - 150) bf.speedY *= -1;

      return bf.life > 0;
    });
  }

  createBird(canvasWidth, canvasHeight) {
    const fromLeft = Math.random() > 0.5;
    return {
      x: fromLeft ? -30 : canvasWidth + 30,
      y: 50 + Math.random() * 100,
      speedX: fromLeft ? (40 + Math.random() * 30) : -(40 + Math.random() * 30),
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 2 + Math.random() * 2,
      wingPhase: 0,
      wingSpeed: 8 + Math.random() * 4,
      size: 12 + Math.random() * 8,
      color: Math.random() > 0.5 ? '#4A4A4A' : '#2F4F4F'
    };
  }

  createButterfly(canvasWidth, canvasHeight) {
    const colors = ['#FF69B4', '#FFB6C1', '#DDA0DD', '#E6E6FA', '#FFA07A', '#FFD700'];
    return {
      x: 50 + Math.random() * (canvasWidth - 100),
      y: 150 + Math.random() * (canvasHeight - 350),
      speedX: (Math.random() - 0.5) * 40,
      speedY: (Math.random() - 0.5) * 30,
      wobbleX: Math.random() * Math.PI * 2,
      wobbleY: Math.random() * Math.PI * 2,
      wobbleSpeedX: 2 + Math.random() * 2,
      wobbleSpeedY: 1.5 + Math.random() * 1.5,
      wingPhase: 0,
      wingSpeed: 10 + Math.random() * 5,
      size: 10 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 8 + Math.random() * 10
    };
  }

  /**
   * 更新萤火虫
   */
  updateFireflies(dt, canvas) {
    const { width, height } = canvas;

    if (Math.random() < 0.05 * dt && this.fireflies.length < 15) {
      this.fireflies.push(this.createFirefly(width, height));
    }

    this.fireflies = this.fireflies.filter(ff => {
      ff.x += ff.speedX * dt;
      ff.y += ff.speedY * dt;
      ff.wobbleX += ff.wobbleSpeedX * dt;
      ff.wobbleY += ff.wobbleSpeedY * dt;
      ff.x += Math.sin(ff.wobbleX) * 15 * dt;
      ff.y += Math.sin(ff.wobbleY) * 10 * dt;
      ff.glowPhase += ff.glowSpeed * dt;
      ff.life -= dt;

      // 边界反弹
      if (ff.x < 20 || ff.x > width - 20) ff.speedX *= -1;
      if (ff.y < 120 || ff.y > height - 120) ff.speedY *= -1;

      return ff.life > 0;
    });
  }

  createFirefly(canvasWidth, canvasHeight) {
    return {
      x: 50 + Math.random() * (canvasWidth - 100),
      y: 150 + Math.random() * (canvasHeight - 300),
      speedX: (Math.random() - 0.5) * 20,
      speedY: (Math.random() - 0.5) * 15,
      wobbleX: Math.random() * Math.PI * 2,
      wobbleY: Math.random() * Math.PI * 2,
      wobbleSpeedX: 1 + Math.random() * 1.5,
      wobbleSpeedY: 0.8 + Math.random() * 1.2,
      glowPhase: Math.random() * Math.PI * 2,
      glowSpeed: 2 + Math.random() * 2,
      size: 3 + Math.random() * 2,
      life: 10 + Math.random() * 15
    };
  }

  /**
   * 更新景观呼吸光效
   */
  updateGlowEffects(dt) {
    this.glowEffects = this.glowEffects.filter(effect => {
      effect.phase += effect.speed * dt;
      return true; // 持续存在
    });
  }

  /**
   * 更新建造特效
   */
  updateBuildEffects(dt) {
    this.buildEffects = this.buildEffects.filter(effect => {
      effect.progress += dt / effect.duration;
      effect.particles.forEach(p => {
        p.y -= p.speed * dt;
        p.opacity = Math.max(0, 1 - effect.progress);
        p.scale = 1 + effect.progress * 0.5;
      });
      return effect.progress < 1;
    });
  }

  /**
   * 更新升级特效
   */
  updateUpgradeEffects(dt) {
    this.upgradeEffects = this.upgradeEffects.filter(effect => {
      effect.progress += dt / effect.duration;
      effect.rotation += effect.rotationSpeed * dt;
      effect.particles.forEach(p => {
        p.angle += p.angleSpeed * dt;
        p.radius += p.radiusSpeed * dt;
        p.opacity = Math.max(0, 1 - effect.progress * 0.7);
      });
      return effect.progress < 1;
    });
  }

  // ==================== 渲染方法 ====================

  /**
   * 获取天空渐变色（根据时间）
   */
  getSkyGradient(ctx, height) {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);

    switch (this.timeOfDay) {
      case 'dawn':
        gradient.addColorStop(0, '#1a1a3e');
        gradient.addColorStop(0.3, '#4a3f6b');
        gradient.addColorStop(0.5, '#ff9a8b');
        gradient.addColorStop(0.7, '#ffecd2');
        gradient.addColorStop(1, '#fcb69f');
        break;
      case 'day':
        if (this.weather === 'sunny') {
          gradient.addColorStop(0, '#87CEEB');
          gradient.addColorStop(0.4, '#B0E0E6');
          gradient.addColorStop(0.7, '#E0F7FA');
          gradient.addColorStop(1, '#E8F5E9');
        } else if (this.weather === 'cloudy') {
          gradient.addColorStop(0, '#9E9E9E');
          gradient.addColorStop(0.5, '#BDBDBD');
          gradient.addColorStop(1, '#E0E0E0');
        } else {
          gradient.addColorStop(0, '#607D8B');
          gradient.addColorStop(0.5, '#78909C');
          gradient.addColorStop(1, '#B0BEC5');
        }
        break;
      case 'dusk':
        gradient.addColorStop(0, '#2c3e50');
        gradient.addColorStop(0.2, '#e74c3c');
        gradient.addColorStop(0.4, '#f39c12');
        gradient.addColorStop(0.6, '#f1c40f');
        gradient.addColorStop(0.8, '#ffeaa7');
        gradient.addColorStop(1, '#dfe6e9');
        break;
      case 'night':
        gradient.addColorStop(0, '#0c0c1e');
        gradient.addColorStop(0.3, '#1a1a3e');
        gradient.addColorStop(0.6, '#2d2d5a');
        gradient.addColorStop(1, '#3d3d6b');
        break;
    }

    return gradient;
  }

  /**
   * 获取地面渐变色
   */
  getGroundGradient(ctx, y, height) {
    const gradient = ctx.createLinearGradient(0, y, 0, height);

    switch (this.season) {
      case 'spring':
        gradient.addColorStop(0, '#90EE90');
        gradient.addColorStop(0.5, '#98FB98');
        gradient.addColorStop(1, '#8FBC8F');
        break;
      case 'summer':
        gradient.addColorStop(0, '#7CCD7C');
        gradient.addColorStop(0.5, '#6B8E23');
        gradient.addColorStop(1, '#556B2F');
        break;
      case 'autumn':
        gradient.addColorStop(0, '#DAA520');
        gradient.addColorStop(0.5, '#CD853F');
        gradient.addColorStop(1, '#8B7355');
        break;
      case 'winter':
        gradient.addColorStop(0, '#F0F8FF');
        gradient.addColorStop(0.5, '#E6E6FA');
        gradient.addColorStop(1, '#DCDCDC');
        break;
    }

    // 根据时间调整亮度
    if (this.timeOfDay === 'night') {
      gradient.addColorStop(0, 'rgba(0,0,0,0.4)');
    } else if (this.timeOfDay === 'dusk' || this.timeOfDay === 'dawn') {
      gradient.addColorStop(0, 'rgba(255,200,150,0.2)');
    }

    return gradient;
  }

  /**
   * 渲染背景（天空+地面）
   */
  renderBackground(ctx, canvas) {
    const { width, height } = canvas;

    // 天空
    ctx.fillStyle = this.getSkyGradient(ctx, height * 0.6);
    ctx.fillRect(0, 0, width, height);

    // 夜晚星星
    if (this.timeOfDay === 'night') {
      this.renderStars(ctx, canvas);
    }

    // 太阳或月亮
    this.renderCelestialBody(ctx, canvas);
  }

  /**
   * 渲染星星（夜晚）
   */
  renderStars(ctx, canvas) {
    const { width } = canvas;
    ctx.fillStyle = '#FFF';

    for (let i = 0; i < 50; i++) {
      const x = (i * 73 + 17) % width;
      const y = (i * 47 + 23) % 200;
      const twinkle = Math.sin(this.animTime * 2 + i) * 0.3 + 0.7;
      const size = (i % 3 === 0) ? 2 : 1;

      ctx.globalAlpha = twinkle * 0.8;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /**
   * 渲染太阳/月亮
   */
  renderCelestialBody(ctx, canvas) {
    const { width } = canvas;

    if (this.timeOfDay === 'day' && this.weather === 'sunny') {
      // 太阳
      const sunX = width * 0.8;
      const sunY = 60;

      // 光晕
      const glowGradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 60);
      glowGradient.addColorStop(0, 'rgba(255, 255, 200, 0.8)');
      glowGradient.addColorStop(0.5, 'rgba(255, 255, 150, 0.3)');
      glowGradient.addColorStop(1, 'rgba(255, 255, 100, 0)');
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 60, 0, Math.PI * 2);
      ctx.fill();

      // 太阳本体
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 25, 0, Math.PI * 2);
      ctx.fill();

      // 光芒
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.6)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 + this.animTime * 0.2;
        const innerR = 30;
        const outerR = 40 + Math.sin(this.animTime * 3 + i) * 5;
        ctx.beginPath();
        ctx.moveTo(sunX + Math.cos(angle) * innerR, sunY + Math.sin(angle) * innerR);
        ctx.lineTo(sunX + Math.cos(angle) * outerR, sunY + Math.sin(angle) * outerR);
        ctx.stroke();
      }
    } else if (this.timeOfDay === 'night') {
      // 月亮
      const moonX = width * 0.85;
      const moonY = 50;

      // 月光
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 50);
      moonGlow.addColorStop(0, 'rgba(255, 255, 240, 0.4)');
      moonGlow.addColorStop(0.5, 'rgba(200, 200, 255, 0.2)');
      moonGlow.addColorStop(1, 'rgba(150, 150, 200, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 50, 0, Math.PI * 2);
      ctx.fill();

      // 月亮本体
      ctx.fillStyle = '#FFFACD';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 20, 0, Math.PI * 2);
      ctx.fill();

      // 月亮阴影（新月效果）
      ctx.fillStyle = '#1a1a3e';
      ctx.beginPath();
      ctx.arc(moonX + 8, moonY - 2, 16, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /**
   * 渲染云朵
   */
  renderClouds(ctx) {
    this.clouds.forEach(cloud => {
      ctx.save();
      ctx.globalAlpha = cloud.opacity;

      // 根据时间调整云朵颜色
      let cloudColor = '#FFFFFF';
      if (this.timeOfDay === 'dusk') {
        cloudColor = '#FFE4C4';
      } else if (this.timeOfDay === 'dawn') {
        cloudColor = '#FFF0F5';
      } else if (this.timeOfDay === 'night') {
        cloudColor = '#4A4A6A';
        ctx.globalAlpha = cloud.opacity * 0.6;
      }

      ctx.fillStyle = cloudColor;

      cloud.circles.forEach(circle => {
        ctx.beginPath();
        ctx.arc(
          cloud.x + circle.offsetX,
          cloud.y + circle.offsetY,
          circle.radius,
          0, Math.PI * 2
        );
        ctx.fill();
      });

      ctx.restore();
    });
  }

  /**
   * 渲染天气效果
   */
  renderWeather(ctx, canvas) {
    // 雨滴
    if (this.weather === 'rainy') {
      ctx.strokeStyle = 'rgba(174, 194, 224, 0.6)';
      ctx.lineWidth = 1.5;

      this.raindrops.forEach(drop => {
        ctx.globalAlpha = drop.opacity;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - 3, drop.y + drop.length);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      // 雨天滤镜
      ctx.fillStyle = 'rgba(100, 120, 140, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // 雪花
    if (this.weather === 'snowy') {
      ctx.fillStyle = '#FFFFFF';

      this.snowflakes.forEach(flake => {
        ctx.globalAlpha = flake.opacity;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
  }

  /**
   * 渲染季节粒子（花瓣/落叶）
   */
  renderSeasonParticles(ctx) {
    // 花瓣
    this.petals.forEach(petal => {
      ctx.save();
      ctx.globalAlpha = petal.opacity;
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rotation);

      // 绘制花瓣形状
      ctx.fillStyle = petal.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, petal.size, petal.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();

      // 花瓣纹理
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(-petal.size * 0.5, 0);
      ctx.lineTo(petal.size * 0.5, 0);
      ctx.stroke();

      ctx.restore();
    });

    // 落叶
    this.leaves.forEach(leaf => {
      ctx.save();
      ctx.globalAlpha = leaf.opacity;
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);

      // 绘制叶子形状
      ctx.fillStyle = leaf.color;
      ctx.beginPath();
      ctx.moveTo(0, -leaf.size);
      ctx.quadraticCurveTo(leaf.size * 0.8, -leaf.size * 0.3, leaf.size * 0.5, leaf.size * 0.5);
      ctx.quadraticCurveTo(0, leaf.size, -leaf.size * 0.5, leaf.size * 0.5);
      ctx.quadraticCurveTo(-leaf.size * 0.8, -leaf.size * 0.3, 0, -leaf.size);
      ctx.fill();

      // 叶脉
      ctx.strokeStyle = 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -leaf.size * 0.8);
      ctx.lineTo(0, leaf.size * 0.6);
      ctx.stroke();

      ctx.restore();
    });
  }

  /**
   * 渲染小动物
   */
  renderAnimals(ctx) {
    // 小鸟
    this.birds.forEach(bird => {
      ctx.save();
      ctx.translate(bird.x, bird.y);

      // 翻转方向
      if (bird.speedX < 0) {
        ctx.scale(-1, 1);
      }

      // 身体
      ctx.fillStyle = bird.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, bird.size, bird.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();

      // 翅膀（扇动动画）
      const wingAngle = Math.sin(bird.wingPhase) * 0.5;
      ctx.fillStyle = bird.color;

      ctx.save();
      ctx.translate(-bird.size * 0.3, -bird.size * 0.2);
      ctx.rotate(-0.3 + wingAngle);
      ctx.beginPath();
      ctx.ellipse(0, 0, bird.size * 0.8, bird.size * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 头
      ctx.fillStyle = bird.color;
      ctx.beginPath();
      ctx.arc(bird.size * 0.6, -bird.size * 0.2, bird.size * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // 喙
      ctx.fillStyle = '#FFA500';
      ctx.beginPath();
      ctx.moveTo(bird.size * 0.9, -bird.size * 0.2);
      ctx.lineTo(bird.size * 1.3, -bird.size * 0.1);
      ctx.lineTo(bird.size * 0.9, 0);
      ctx.fill();

      // 眼睛
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(bird.size * 0.7, -bird.size * 0.3, bird.size * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(bird.size * 0.72, -bird.size * 0.3, bird.size * 0.06, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });

    // 蝴蝶
    this.butterflies.forEach(bf => {
      ctx.save();
      ctx.translate(bf.x, bf.y);

      const wingFlap = Math.sin(bf.wingPhase) * 0.4;

      // 左翅膀
      ctx.save();
      ctx.rotate(-0.2 + wingFlap);
      ctx.fillStyle = bf.color;
      ctx.beginPath();
      ctx.ellipse(-bf.size * 0.5, 0, bf.size * 0.8, bf.size * 0.5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.beginPath();
      ctx.arc(-bf.size * 0.5, 0, bf.size * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 右翅膀
      ctx.save();
      ctx.rotate(0.2 - wingFlap);
      ctx.fillStyle = bf.color;
      ctx.beginPath();
      ctx.ellipse(bf.size * 0.5, 0, bf.size * 0.8, bf.size * 0.5, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.beginPath();
      ctx.arc(bf.size * 0.5, 0, bf.size * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 身体
      ctx.fillStyle = '#333';
      ctx.beginPath();
      ctx.ellipse(0, 0, bf.size * 0.15, bf.size * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // 触角
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -bf.size * 0.4);
      ctx.quadraticCurveTo(-bf.size * 0.2, -bf.size * 0.7, -bf.size * 0.3, -bf.size * 0.6);
      ctx.moveTo(0, -bf.size * 0.4);
      ctx.quadraticCurveTo(bf.size * 0.2, -bf.size * 0.7, bf.size * 0.3, -bf.size * 0.6);
      ctx.stroke();

      ctx.restore();
    });
  }

  /**
   * 渲染萤火虫
   */
  renderFireflies(ctx) {
    this.fireflies.forEach(ff => {
      const glow = Math.sin(ff.glowPhase) * 0.4 + 0.6;

      // 光晕
      const glowGradient = ctx.createRadialGradient(ff.x, ff.y, 0, ff.x, ff.y, ff.size * 4);
      glowGradient.addColorStop(0, `rgba(255, 255, 150, ${glow * 0.8})`);
      glowGradient.addColorStop(0.5, `rgba(200, 255, 100, ${glow * 0.3})`);
      glowGradient.addColorStop(1, 'rgba(150, 255, 50, 0)');

      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(ff.x, ff.y, ff.size * 4, 0, Math.PI * 2);
      ctx.fill();

      // 萤火虫本体
      ctx.fillStyle = `rgba(200, 255, 150, ${glow})`;
      ctx.beginPath();
      ctx.arc(ff.x, ff.y, ff.size, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  /**
   * 渲染景观呼吸光效
   */
  renderGlowEffect(ctx, x, y, size, color = '#FFD700') {
    const phase = this.animTime * 1.5;
    const glow = Math.sin(phase) * 0.3 + 0.5;

    const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
    gradient.addColorStop(0, `rgba(255, 215, 0, ${glow * 0.4})`);
    gradient.addColorStop(0.5, `rgba(255, 200, 100, ${glow * 0.2})`);
    gradient.addColorStop(1, 'rgba(255, 180, 50, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  /**
   * 渲染建造特效
   */
  renderBuildEffects(ctx) {
    this.buildEffects.forEach(effect => {
      effect.particles.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.scale(p.scale, p.scale);

        // 金色星星
        ctx.fillStyle = p.color;
        this.drawStar(ctx, 0, 0, p.size, 5, 0.5);

        ctx.restore();
      });

      // 中心光环
      const ringOpacity = 1 - effect.progress;
      const ringSize = effect.baseSize * (1 + effect.progress * 2);

      ctx.strokeStyle = `rgba(255, 215, 0, ${ringOpacity})`;
      ctx.lineWidth = 3 * (1 - effect.progress);
      ctx.beginPath();
      ctx.arc(effect.x, effect.y, ringSize, 0, Math.PI * 2);
      ctx.stroke();
    });
  }

  /**
   * 渲染升级特效
   */
  renderUpgradeEffects(ctx) {
    this.upgradeEffects.forEach(effect => {
      ctx.save();
      ctx.translate(effect.x, effect.y);
      ctx.rotate(effect.rotation);

      // 旋转光环
      effect.particles.forEach((p, i) => {
        const x = Math.cos(p.angle) * p.radius;
        const y = Math.sin(p.angle) * p.radius;

        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // 星星粒子
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.angle * 2);
        this.drawStar(ctx, 0, 0, p.size, 5, 0.5);
        ctx.restore();
      });

      // 中心爆发光
      const burstOpacity = Math.max(0, 1 - effect.progress * 1.5);
      const burstSize = effect.baseSize * (1 + effect.progress * 3);

      const burstGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, burstSize);
      burstGradient.addColorStop(0, `rgba(255, 255, 200, ${burstOpacity})`);
      burstGradient.addColorStop(0.5, `rgba(255, 215, 0, ${burstOpacity * 0.5})`);
      burstGradient.addColorStop(1, 'rgba(255, 180, 0, 0)');

      ctx.globalAlpha = 1;
      ctx.fillStyle = burstGradient;
      ctx.beginPath();
      ctx.arc(0, 0, burstSize, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });
  }

  /**
   * 绘制星星
   */
  drawStar(ctx, cx, cy, outerRadius, points, innerRatio) {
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
    ctx.fill();
  }

  // ==================== 特效触发方法 ====================

  /**
   * 播放建造特效
   */
  playBuildEffect(x, y, size = 30) {
    const particles = [];
    const colors = ['#FFD700', '#FFA500', '#FFEC8B', '#FFE4B5'];

    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12;
      particles.push({
        x: x + Math.cos(angle) * size * 0.5,
        y: y + Math.sin(angle) * size * 0.5,
        size: 6 + Math.random() * 6,
        speed: 40 + Math.random() * 30,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1,
        scale: 1
      });
    }

    this.buildEffects.push({
      x: x,
      y: y,
      baseSize: size,
      particles: particles,
      progress: 0,
      duration: 1.2
    });
  }

  /**
   * 播放升级特效
   */
  playUpgradeEffect(x, y, size = 35) {
    const particles = [];
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A78BFA', '#F472B6'];

    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16;
      particles.push({
        angle: angle,
        radius: size * 0.3,
        radiusSpeed: 60 + Math.random() * 40,
        angleSpeed: 2 + Math.random() * 2,
        size: 8 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1
      });
    }

    this.upgradeEffects.push({
      x: x,
      y: y,
      baseSize: size,
      particles: particles,
      rotation: 0,
      rotationSpeed: 1,
      progress: 0,
      duration: 1.5
    });
  }

  /**
   * 播放点击景观动画
   */
  playTapEffect(x, y) {
    // 添加小型粒子爆发
    const particles = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6;
      particles.push({
        x: x,
        y: y,
        size: 4 + Math.random() * 3,
        speed: 30 + Math.random() * 20,
        color: '#FFD700',
        opacity: 1,
        scale: 1
      });
    }

    this.buildEffects.push({
      x: x,
      y: y,
      baseSize: 20,
      particles: particles,
      progress: 0,
      duration: 0.6
    });
  }

  /**
   * 添加可点击的随机动物（可爱猫狗）
   */
  spawnClickableAnimal(canvas, gridBounds) {
    if (this.animals.length >= 3) return;

    const { width, height } = canvas;

    // 猫狗品种定义
    const petTypes = [
      // 狗狗品种
      { type: 'dog', breed: 'shiba', name: '柴犬', color: '#D2691E', earColor: '#8B4513', noseColor: '#000' },
      { type: 'dog', breed: 'corgi', name: '柯基', color: '#DEB887', earColor: '#CD853F', noseColor: '#000' },
      { type: 'dog', breed: 'husky', name: '哈士奇', color: '#708090', earColor: '#2F4F4F', noseColor: '#000', hasPattern: true },
      { type: 'dog', breed: 'golden', name: '金毛', color: '#DAA520', earColor: '#B8860B', noseColor: '#000' },
      { type: 'dog', breed: 'poodle', name: '贵宾犬', color: '#F5F5DC', earColor: '#FAEBD7', noseColor: '#000' },
      { type: 'dog', breed: 'bulldog', name: '斗牛犬', color: '#D2B48C', earColor: '#8B7355', noseColor: '#000' },
      // 猫咪品种
      { type: 'cat', breed: 'orange', name: '橘猫', color: '#FF8C00', earColor: '#FF6347', noseColor: '#FFB6C1' },
      { type: 'cat', breed: 'black', name: '黑猫', color: '#2F2F2F', earColor: '#1a1a1a', noseColor: '#FFB6C1' },
      { type: 'cat', breed: 'white', name: '白猫', color: '#FFFAFA', earColor: '#FFF0F5', noseColor: '#FFB6C1' },
      { type: 'cat', breed: 'calico', name: '三花猫', color: '#FFDAB9', earColor: '#FFE4B5', noseColor: '#FFB6C1', hasPattern: true },
      { type: 'cat', breed: 'gray', name: '英短', color: '#778899', earColor: '#696969', noseColor: '#FFB6C1' },
      { type: 'cat', breed: 'siamese', name: '暹罗猫', color: '#FFF8DC', earColor: '#8B7355', noseColor: '#FFB6C1', hasMask: true }
    ];

    const pet = petTypes[Math.floor(Math.random() * petTypes.length)];

    let x, y;
    if (gridBounds) {
      // 在网格附近生成
      x = gridBounds.x + Math.random() * gridBounds.width;
      y = gridBounds.y + Math.random() * gridBounds.height;
    } else {
      x = 50 + Math.random() * (width - 100);
      y = 150 + Math.random() * (height - 300);
    }

    this.animals.push({
      ...pet,
      x: x,
      y: y,
      targetX: x,
      targetY: y,
      size: 22 + Math.random() * 8,
      life: 15 + Math.random() * 20,
      reward: {
        wood: Math.floor(Math.random() * 3) + 2,
        poetryPoint: Math.floor(Math.random() * 5) + 2
      },
      clicked: false,
      animPhase: Math.random() * Math.PI * 2,
      tailPhase: Math.random() * Math.PI * 2,
      blinkTimer: 0,
      isBlinking: false
    });
  }

  /**
   * 检查动物点击
   */
  checkAnimalClick(x, y) {
    for (let i = this.animals.length - 1; i >= 0; i--) {
      const animal = this.animals[i];
      const dist = Math.sqrt((x - animal.x) ** 2 + (y - animal.y) ** 2);

      if (dist < animal.size * 1.5 && !animal.clicked) {
        animal.clicked = true;
        const reward = animal.reward;

        // 移除动物
        setTimeout(() => {
          const idx = this.animals.indexOf(animal);
          if (idx > -1) this.animals.splice(idx, 1);
        }, 500);

        return reward;
      }
    }
    return null;
  }

  /**
   * 渲染可点击动物（可爱猫狗）
   */
  renderClickableAnimals(ctx) {
    this.animals.forEach(animal => {
      if (animal.clicked) {
        ctx.globalAlpha = 0.5;
      }

      ctx.save();
      ctx.translate(animal.x, animal.y);

      animal.animPhase += 0.08;
      animal.tailPhase += 0.15;
      animal.blinkTimer += 0.05;

      // 眨眼逻辑
      if (animal.blinkTimer > 3 + Math.random() * 2) {
        animal.isBlinking = true;
        if (animal.blinkTimer > 3.2 + Math.random() * 0.1) {
          animal.isBlinking = false;
          animal.blinkTimer = 0;
        }
      }

      const bounce = Math.sin(animal.animPhase) * 2;
      const size = animal.size;

      if (animal.type === 'dog') {
        this.renderDog(ctx, animal, bounce, size);
      } else if (animal.type === 'cat') {
        this.renderCat(ctx, animal, bounce, size);
      }

      // 宠物名称和奖励提示
      if (!animal.clicked) {
        // 名称背景
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.drawRoundRect(ctx, -30, -size - 28, 60, 18, 5);
        ctx.fill();

        // 名称
        ctx.fillStyle = '#5D3A1A';
        ctx.font = 'bold 11px "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.fillText(animal.name, 0, -size - 15);

        // 点击提示
        ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
        ctx.font = 'bold 10px "Microsoft YaHei"';
        ctx.fillText('🎁 点我领奖励!', 0, -size - 40);
      }

      ctx.restore();
      ctx.globalAlpha = 1;
    });
  }

  /**
   * 渲染狗狗
   */
  renderDog(ctx, animal, bounce, size) {
    const tailWag = Math.sin(animal.tailPhase) * 0.4;

    // 尾巴
    ctx.save();
    ctx.translate(-size * 0.6, -size * 0.2 + bounce);
    ctx.rotate(-0.5 + tailWag);
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.15, size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 身体
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, bounce, size * 0.5, size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // 哈士奇花纹
    if (animal.hasPattern && animal.breed === 'husky') {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(0, bounce + size * 0.1, size * 0.35, size * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 前腿
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(-size * 0.25, size * 0.35 + bounce, size * 0.1, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(size * 0.25, size * 0.35 + bounce, size * 0.1, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // 头
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.arc(size * 0.35, -size * 0.15 + bounce, size * 0.35, 0, Math.PI * 2);
    ctx.fill();

    // 哈士奇脸部花纹
    if (animal.hasPattern && animal.breed === 'husky') {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(size * 0.45, -size * 0.05 + bounce, size * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 耳朵
    ctx.fillStyle = animal.earColor;
    // 左耳
    ctx.beginPath();
    ctx.ellipse(size * 0.15, -size * 0.45 + bounce, size * 0.12, size * 0.18, -0.3, 0, Math.PI * 2);
    ctx.fill();
    // 右耳
    ctx.beginPath();
    ctx.ellipse(size * 0.55, -size * 0.45 + bounce, size * 0.12, size * 0.18, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // 柯基特殊大耳朵
    if (animal.breed === 'corgi') {
      ctx.fillStyle = animal.earColor;
      ctx.beginPath();
      ctx.ellipse(size * 0.1, -size * 0.5 + bounce, size * 0.15, size * 0.25, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(size * 0.6, -size * 0.5 + bounce, size * 0.15, size * 0.25, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 眼睛
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(size * 0.25, -size * 0.15 + bounce, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(size * 0.5, -size * 0.15 + bounce, size * 0.1, 0, Math.PI * 2);
    ctx.fill();

    // 眼珠（带眨眼）
    if (!animal.isBlinking) {
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(size * 0.27, -size * 0.13 + bounce, size * 0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(size * 0.52, -size * 0.13 + bounce, size * 0.05, 0, Math.PI * 2);
      ctx.fill();

      // 眼睛高光
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(size * 0.29, -size * 0.16 + bounce, size * 0.02, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(size * 0.54, -size * 0.16 + bounce, size * 0.02, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 眨眼时画线
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(size * 0.18, -size * 0.15 + bounce);
      ctx.lineTo(size * 0.35, -size * 0.15 + bounce);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(size * 0.43, -size * 0.15 + bounce);
      ctx.lineTo(size * 0.6, -size * 0.15 + bounce);
      ctx.stroke();
    }

    // 鼻子
    ctx.fillStyle = animal.noseColor;
    ctx.beginPath();
    ctx.ellipse(size * 0.55, size * 0.05 + bounce, size * 0.08, size * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();

    // 嘴巴
    ctx.strokeStyle = '#5D3A1A';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(size * 0.55, size * 0.1 + bounce);
    ctx.quadraticCurveTo(size * 0.45, size * 0.18 + bounce, size * 0.35, size * 0.1 + bounce);
    ctx.stroke();

    // 舌头（部分狗狗）
    if (animal.breed === 'golden' || animal.breed === 'corgi') {
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath();
      ctx.ellipse(size * 0.45, size * 0.18 + bounce, size * 0.06, size * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /**
   * 渲染猫咪
   */
  renderCat(ctx, animal, bounce, size) {
    const tailSwing = Math.sin(animal.tailPhase) * 0.3;

    // 尾巴（弯曲的）
    ctx.save();
    ctx.translate(-size * 0.5, -size * 0.1 + bounce);
    ctx.rotate(-0.8 + tailSwing);
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-size * 0.3, -size * 0.2, -size * 0.2, -size * 0.5);
    ctx.quadraticCurveTo(-size * 0.1, -size * 0.6, 0, -size * 0.5);
    ctx.quadraticCurveTo(size * 0.1, -size * 0.3, 0, 0);
    ctx.fill();
    ctx.restore();

    // 身体
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, bounce, size * 0.45, size * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    // 三花猫花纹
    if (animal.hasPattern) {
      ctx.fillStyle = '#FF8C00';
      ctx.beginPath();
      ctx.ellipse(-size * 0.15, bounce - size * 0.1, size * 0.15, size * 0.12, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2F2F2F';
      ctx.beginPath();
      ctx.ellipse(size * 0.1, bounce + size * 0.05, size * 0.12, size * 0.1, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 前腿
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(-size * 0.2, size * 0.3 + bounce, size * 0.08, size * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(size * 0.2, size * 0.3 + bounce, size * 0.08, size * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();

    // 头
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.arc(size * 0.3, -size * 0.2 + bounce, size * 0.32, 0, Math.PI * 2);
    ctx.fill();

    // 暹罗猫面具
    if (animal.hasMask) {
      ctx.fillStyle = animal.earColor;
      ctx.beginPath();
      ctx.ellipse(size * 0.4, -size * 0.1 + bounce, size * 0.15, size * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 耳朵（三角形）
    ctx.fillStyle = animal.earColor;
    // 左耳
    ctx.beginPath();
    ctx.moveTo(size * 0.05, -size * 0.35 + bounce);
    ctx.lineTo(size * 0.15, -size * 0.6 + bounce);
    ctx.lineTo(size * 0.25, -size * 0.35 + bounce);
    ctx.fill();
    // 右耳
    ctx.beginPath();
    ctx.moveTo(size * 0.35, -size * 0.35 + bounce);
    ctx.lineTo(size * 0.45, -size * 0.6 + bounce);
    ctx.lineTo(size * 0.55, -size * 0.35 + bounce);
    ctx.fill();

    // 耳朵内部（粉色）
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.moveTo(size * 0.1, -size * 0.38 + bounce);
    ctx.lineTo(size * 0.15, -size * 0.52 + bounce);
    ctx.lineTo(size * 0.2, -size * 0.38 + bounce);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(size * 0.4, -size * 0.38 + bounce);
    ctx.lineTo(size * 0.45, -size * 0.52 + bounce);
    ctx.lineTo(size * 0.5, -size * 0.38 + bounce);
    ctx.fill();

    // 眼睛
    ctx.fillStyle = '#90EE90'; // 猫眼绿色
    if (animal.breed === 'siamese') ctx.fillStyle = '#87CEEB'; // 暹罗猫蓝眼
    if (animal.breed === 'orange') ctx.fillStyle = '#FFD700'; // 橘猫金眼

    ctx.beginPath();
    ctx.ellipse(size * 0.2, -size * 0.2 + bounce, size * 0.08, size * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(size * 0.45, -size * 0.2 + bounce, size * 0.08, size * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();

    // 猫眼瞳孔（竖线）
    if (!animal.isBlinking) {
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.ellipse(size * 0.2, -size * 0.2 + bounce, size * 0.025, size * 0.07, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(size * 0.45, -size * 0.2 + bounce, size * 0.025, size * 0.07, 0, 0, Math.PI * 2);
      ctx.fill();

      // 眼睛高光
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(size * 0.22, -size * 0.23 + bounce, size * 0.02, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(size * 0.47, -size * 0.23 + bounce, size * 0.02, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 眨眼
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(size * 0.2, -size * 0.2 + bounce, size * 0.06, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(size * 0.45, -size * 0.2 + bounce, size * 0.06, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // 鼻子（倒三角）
    ctx.fillStyle = animal.noseColor;
    ctx.beginPath();
    ctx.moveTo(size * 0.3, -size * 0.05 + bounce);
    ctx.lineTo(size * 0.35, size * 0.02 + bounce);
    ctx.lineTo(size * 0.25, size * 0.02 + bounce);
    ctx.fill();

    // 嘴巴（W形）
    ctx.strokeStyle = '#5D3A1A';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(size * 0.2, size * 0.08 + bounce);
    ctx.quadraticCurveTo(size * 0.25, size * 0.12 + bounce, size * 0.3, size * 0.05 + bounce);
    ctx.quadraticCurveTo(size * 0.35, size * 0.12 + bounce, size * 0.4, size * 0.08 + bounce);
    ctx.stroke();

    // 胡须
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 1;
    // 左边胡须
    ctx.beginPath();
    ctx.moveTo(size * 0.1, size * 0.0 + bounce);
    ctx.lineTo(-size * 0.1, -size * 0.05 + bounce);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.1, size * 0.05 + bounce);
    ctx.lineTo(-size * 0.1, size * 0.05 + bounce);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.1, size * 0.1 + bounce);
    ctx.lineTo(-size * 0.1, size * 0.15 + bounce);
    ctx.stroke();
    // 右边胡须
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.0 + bounce);
    ctx.lineTo(size * 0.7, -size * 0.05 + bounce);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.05 + bounce);
    ctx.lineTo(size * 0.7, size * 0.05 + bounce);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.1 + bounce);
    ctx.lineTo(size * 0.7, size * 0.15 + bounce);
    ctx.stroke();
  }

  /**
   * 绘制圆角矩形辅助方法
   */
  drawRoundRect(ctx, x, y, width, height, radius) {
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
   * 获取时间描述
   */
  getTimeDescription() {
    const descriptions = {
      dawn: '🌅 黎明',
      day: '☀️ 白天',
      dusk: '🌇 黄昏',
      night: '🌙 夜晚'
    };
    return descriptions[this.timeOfDay] || '白天';
  }

  /**
   * 获取天气描述
   */
  getWeatherDescription() {
    const descriptions = {
      sunny: '☀️ 晴朗',
      cloudy: '☁️ 多云',
      rainy: '🌧️ 雨天',
      snowy: '❄️ 雪天'
    };
    return descriptions[this.weather] || '晴朗';
  }

  /**
   * 获取季节描述
   */
  getSeasonDescription() {
    const descriptions = {
      spring: '🌸 春天',
      summer: '🌻 夏天',
      autumn: '🍂 秋天',
      winter: '❄️ 冬天'
    };
    return descriptions[this.season] || '春天';
  }

  /**
   * 手动切换天气（用于测试）
   */
  setWeather(weather) {
    this.weather = weather;
    this.initClouds();
  }

  /**
   * 手动切换时间（用于测试）
   */
  setTimeOfDay(time) {
    this.timeOfDay = time;
  }

  /**
   * 清除所有效果
   */
  clear() {
    this.petals = [];
    this.leaves = [];
    this.raindrops = [];
    this.snowflakes = [];
    this.birds = [];
    this.butterflies = [];
    this.fireflies = [];
    this.buildEffects = [];
    this.upgradeEffects = [];
    this.animals = [];
  }
}

// 导出单例
module.exports = new HomeEffectManager();
