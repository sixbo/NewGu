/**
 * 签到奖励数据
 * 优化版：更丰富的奖励和里程碑
 */
module.exports = {
  // 每日签到奖励（7天循环，递增奖励）
  dailyRewards: [
    { day: 1, wood: 30, poetryPoint: 80, poetryNote: 1, special: null, icon: '🌱' },
    { day: 2, wood: 35, poetryPoint: 100, poetryNote: 1, special: null, icon: '🌿' },
    { day: 3, wood: 40, poetryPoint: 120, poetryNote: 2, special: null, icon: '🌳' },
    { day: 4, wood: 50, poetryPoint: 150, poetryNote: 2, special: null, icon: '🌸' },
    { day: 5, wood: 60, poetryPoint: 180, poetryNote: 3, special: null, icon: '🌺' },
    { day: 6, wood: 80, poetryPoint: 220, poetryNote: 4, special: null, icon: '🌻' },
    { day: 7, wood: 120, poetryPoint: 300, poetryNote: 8, special: '🎁 周签到大礼包', icon: '🎊' }
  ],

  // 连续签到额外奖励（更多档位）
  streakBonus: {
    3: { wood: 50, poetryPoint: 100, poetryNote: 2, title: '连续3天', icon: '🔥' },
    5: { wood: 80, poetryPoint: 150, poetryNote: 3, title: '连续5天', icon: '⭐' },
    7: { wood: 150, poetryPoint: 300, poetryNote: 8, title: '连续7天', icon: '🌟' },
    14: { wood: 300, poetryPoint: 600, poetryNote: 15, title: '连续14天', icon: '💫' },
    21: { wood: 400, poetryPoint: 800, poetryNote: 20, title: '连续21天', icon: '🏆' },
    30: { wood: 600, poetryPoint: 1200, poetryNote: 35, title: '连续30天', icon: '👑' },
    60: { wood: 1000, poetryPoint: 2000, poetryNote: 60, title: '连续60天', icon: '💎' },
    90: { wood: 1500, poetryPoint: 3000, poetryNote: 100, title: '连续90天', icon: '🎖️' }
  },

  // 累计签到里程碑奖励（更多档位）
  milestoneRewards: {
    3: { wood: 30, poetryPoint: 60, poetryNote: 1, title: '累计3天', icon: '📅' },
    7: { wood: 80, poetryPoint: 150, poetryNote: 5, title: '累计7天', icon: '📆' },
    15: { wood: 150, poetryPoint: 300, poetryNote: 8, title: '累计15天', icon: '🗓️' },
    30: { wood: 300, poetryPoint: 600, poetryNote: 15, title: '累计30天', icon: '📋' },
    50: { wood: 400, poetryPoint: 800, poetryNote: 20, title: '累计50天', icon: '📜' },
    100: { wood: 600, poetryPoint: 1500, poetryNote: 40, title: '累计100天', icon: '🏅' },
    200: { wood: 1000, poetryPoint: 2500, poetryNote: 60, title: '累计200天', icon: '🥇' },
    365: { wood: 2000, poetryPoint: 5000, poetryNote: 120, title: '累计365天', icon: '🎊' }
  },

  // 特殊日期奖励（节日等）
  specialDates: {
    '1-1': { name: '元旦', multiplier: 2, bonus: { poetryNote: 10 } },
    '2-14': { name: '情人节', multiplier: 1.5, bonus: { poetryPoint: 200 } },
    '5-1': { name: '劳动节', multiplier: 2, bonus: { wood: 100 } },
    '6-1': { name: '儿童节', multiplier: 1.5, bonus: { poetryNote: 5 } },
    '10-1': { name: '国庆节', multiplier: 3, bonus: { poetryNote: 20, wood: 200 } },
    '12-25': { name: '圣诞节', multiplier: 2, bonus: { poetryPoint: 300 } }
  }
};
