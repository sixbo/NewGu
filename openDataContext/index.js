/**
 * 开放数据域 - 好友排行榜
 * 用于获取和展示微信好友的游戏数据
 */

// 获取开放数据域的 canvas
const sharedCanvas = wx.getSharedCanvas();
const ctx = sharedCanvas.getContext('2d');

// 排行榜配置
const RANK_CONFIG = {
  prosperity: { name: '繁荣榜', key: 'prosperity', icon: '🏆', unit: '繁荣度' },
  challenge: { name: '挑战榜', key: 'challengeScore', icon: '⏱️', unit: '分' },
  poem: { name: '诗词榜', key: 'poemCount', icon: '📜', unit: '题' },
  signin: { name: '签到榜', key: 'signinDays', icon: '📅', unit: '天' },
  collection: { name: '收藏榜', key: 'collectionCount', icon: '📖', unit: '首' }
};

// 当前显示的排行榜类型
let currentRankType = 'prosperity';
let friendRankData = [];
let isLoading = false;

// 颜色配置
const COLORS = {
  background: '#FFF8E7',
  cardBg: '#FFFFFF',
  primary: '#8B4513',
  secondary: '#D2691E',
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
  text: '#5D3A1A',
  textLight: '#888888',
  highlight: '#FFF0D0'
};

/**
 * 监听主域消息
 */
wx.onMessage((data) => {
  console.log('[OpenDataContext] 收到消息:', data);

  switch (data.type) {
    case 'showRank':
      currentRankType = data.rankType || 'prosperity';
      loadFriendRankData();
      break;
    case 'updateScore':
      updateUserScore(data.key, data.value);
      break;
    case 'refresh':
      loadFriendRankData();
      break;
  }
});

/**
 * 加载好友排行榜数据
 */
function loadFriendRankData() {
  if (isLoading) return;
  isLoading = true;

  const config = RANK_CONFIG[currentRankType];
  if (!config) {
    isLoading = false;
    return;
  }

  // 获取好友排行榜数据
  wx.getFriendCloudStorage({
    keyList: [config.key],
    success: (res) => {
      console.log('[OpenDataContext] 获取好友数据成功:', res);

      // 处理数据
      friendRankData = res.data
        .map(item => {
          const kvData = item.KVDataList.find(kv => kv.key === config.key);
          return {
            openid: item.openid,
            nickname: item.nickname,
            avatarUrl: item.avatarUrl,
            value: kvData ? parseInt(kvData.value) || 0 : 0
          };
        })
        .filter(item => item.value > 0)
        .sort((a, b) => b.value - a.value);

      // 渲染排行榜
      renderRankList();
      isLoading = false;
    },
    fail: (err) => {
      console.error('[OpenDataContext] 获取好友数据失败:', err);
      isLoading = false;
      renderError('获取好友数据失败');
    }
  });
}

/**
 * 更新用户分数到云存储
 */
function updateUserScore(key, value) {
  wx.setUserCloudStorage({
    KVDataList: [{
      key: key,
      value: String(value)
    }],
    success: () => {
      console.log('[OpenDataContext] 更新分数成功:', key, value);
    },
    fail: (err) => {
      console.error('[OpenDataContext] 更新分数失败:', err);
    }
  });
}

/**
 * 渲染排行榜列表
 */
function renderRankList() {
  const width = sharedCanvas.width;
  const height = sharedCanvas.height;

  // 清空画布
  ctx.clearRect(0, 0, width, height);

  // 绘制背景
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, width, height);

  const config = RANK_CONFIG[currentRankType];

  // 绘制标题
  ctx.fillStyle = COLORS.primary;
  ctx.font = 'bold 20px "Microsoft YaHei"';
  ctx.textAlign = 'center';
  ctx.fillText(`${config.icon} ${config.name}`, width / 2, 35);

  // 如果没有数据
  if (friendRankData.length === 0) {
    ctx.fillStyle = COLORS.textLight;
    ctx.font = '16px "Microsoft YaHei"';
    ctx.fillText('暂无好友数据', width / 2, height / 2);
    ctx.fillText('邀请好友一起玩吧！', width / 2, height / 2 + 30);
    return;
  }

  // 绘制前三名（特殊样式）
  renderTopThree(width);

  // 绘制其他排名
  renderOtherRanks(width, height);
}

/**
 * 渲染前三名
 */
function renderTopThree(width) {
  const topThree = friendRankData.slice(0, 3);
  const config = RANK_CONFIG[currentRankType];

  // 前三名位置配置
  const positions = [
    { x: width / 2, y: 100, size: 60, color: COLORS.gold, medal: '🥇' },      // 第1名
    { x: width / 4, y: 120, size: 50, color: COLORS.silver, medal: '🥈' },    // 第2名
    { x: width * 3 / 4, y: 120, size: 50, color: COLORS.bronze, medal: '🥉' } // 第3名
  ];

  // 调整顺序：2, 1, 3
  const displayOrder = [1, 0, 2];

  displayOrder.forEach((dataIndex, posIndex) => {
    if (dataIndex >= topThree.length) return;

    const player = topThree[dataIndex];
    const pos = positions[dataIndex];

    // 绘制头像背景圆
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, pos.size / 2 + 4, 0, Math.PI * 2);
    ctx.fillStyle = pos.color;
    ctx.fill();

    // 绘制头像（使用默认头像）
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, pos.size / 2, 0, Math.PI * 2);
    ctx.fillStyle = '#E0E0E0';
    ctx.fill();

    // 绘制默认头像图标
    ctx.fillStyle = '#888';
    ctx.font = `${pos.size * 0.6}px "Microsoft YaHei"`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('👤', pos.x, pos.y);

    // 绘制奖牌
    ctx.font = '20px "Microsoft YaHei"';
    ctx.fillText(pos.medal, pos.x, pos.y + pos.size / 2 + 15);

    // 绘制昵称
    ctx.fillStyle = COLORS.text;
    ctx.font = '12px "Microsoft YaHei"';
    ctx.textBaseline = 'top';
    const nickname = player.nickname.length > 6 ? player.nickname.slice(0, 6) + '...' : player.nickname;
    ctx.fillText(nickname, pos.x, pos.y + pos.size / 2 + 32);

    // 绘制分数
    ctx.fillStyle = COLORS.secondary;
    ctx.font = 'bold 11px "Microsoft YaHei"';
    ctx.fillText(`${player.value} ${config.unit}`, pos.x, pos.y + pos.size / 2 + 48);
  });
}

/**
 * 渲染其他排名（第4名及以后）
 */
function renderOtherRanks(width, height) {
  const otherPlayers = friendRankData.slice(3);
  if (otherPlayers.length === 0) return;

  const config = RANK_CONFIG[currentRankType];
  const startY = 200;
  const itemHeight = 50;
  const padding = 15;

  otherPlayers.forEach((player, index) => {
    if (index >= 10) return; // 最多显示前13名

    const y = startY + index * itemHeight;
    const rank = index + 4;

    // 绘制行背景
    ctx.fillStyle = index % 2 === 0 ? COLORS.cardBg : COLORS.highlight;
    roundRect(ctx, padding, y, width - padding * 2, itemHeight - 5, 8);
    ctx.fill();

    // 绘制排名
    ctx.fillStyle = COLORS.textLight;
    ctx.font = 'bold 16px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${rank}`, padding + 15, y + itemHeight / 2 - 2);

    // 绘制头像占位
    ctx.beginPath();
    ctx.arc(padding + 55, y + itemHeight / 2 - 2, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#E0E0E0';
    ctx.fill();
    ctx.fillStyle = '#888';
    ctx.font = '18px "Microsoft YaHei"';
    ctx.textAlign = 'center';
    ctx.fillText('👤', padding + 55, y + itemHeight / 2 - 2);

    // 绘制昵称
    ctx.fillStyle = COLORS.text;
    ctx.font = '14px "Microsoft YaHei"';
    ctx.textAlign = 'left';
    const nickname = player.nickname.length > 8 ? player.nickname.slice(0, 8) + '...' : player.nickname;
    ctx.fillText(nickname, padding + 80, y + itemHeight / 2 - 2);

    // 绘制分数
    ctx.fillStyle = COLORS.secondary;
    ctx.font = 'bold 14px "Microsoft YaHei"';
    ctx.textAlign = 'right';
    ctx.fillText(`${player.value} ${config.unit}`, width - padding - 15, y + itemHeight / 2 - 2);
  });
}

/**
 * 渲染错误信息
 */
function renderError(message) {
  const width = sharedCanvas.width;
  const height = sharedCanvas.height;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = COLORS.textLight;
  ctx.font = '16px "Microsoft YaHei"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(message, width / 2, height / 2);
}

/**
 * 绘制圆角矩形
 */
function roundRect(ctx, x, y, width, height, radius) {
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

// 初始化时加载默认排行榜
console.log('[OpenDataContext] 开放数据域初始化完成');
