/**
 * 景观数据
 */
module.exports = [
  {
    "id": 101,
    "name": "桃树",
    "description": "人间四月芳菲尽，山寺桃花始盛开。",
    "type": "plant",
    "category": "garden",
    "cost": { "wood": 30, "poetryPoint": 150 },
    "prosperity": 10,
    "icon": "peach_tree",
    "emoji": "🌸",
    "bindPoem": 1,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 20, "wood": 50 }, "prosperity": 15, "emoji": "🌸" },
      { "level": 3, "cost": { "poetryNote": 50, "wood": 100 }, "prosperity": 25, "emoji": "🌺" }
    ]
  },
  {
    "id": 102,
    "name": "青石小径",
    "description": "曲径通幽处，禅房花木深。",
    "type": "path",
    "category": "garden",
    "cost": { "wood": 20, "poetryPoint": 100 },
    "prosperity": 8,
    "icon": "stone_path",
    "emoji": "🪨",
    "bindPoem": 2,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 15, "wood": 30 }, "prosperity": 12, "emoji": "🪨" },
      { "level": 3, "cost": { "poetryNote": 40, "wood": 60 }, "prosperity": 20, "emoji": "💎" }
    ]
  },
  {
    "id": 103,
    "name": "观景亭",
    "description": "亭台楼阁立云端，远眺山河入画来。",
    "type": "building",
    "category": "building",
    "cost": { "wood": 50, "poetryPoint": 200 },
    "prosperity": 15,
    "icon": "pavilion",
    "emoji": "🏛️",
    "bindPoem": 3,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 30, "wood": 80 }, "prosperity": 22, "emoji": "🏛️" },
      { "level": 3, "cost": { "poetryNote": 70, "wood": 150 }, "prosperity": 35, "emoji": "🏯" }
    ]
  },
  {
    "id": 104,
    "name": "翠竹林",
    "description": "独坐幽篁里，弹琴复长啸。",
    "type": "plant",
    "category": "garden",
    "cost": { "wood": 35, "poetryPoint": 180 },
    "prosperity": 12,
    "icon": "bamboo",
    "emoji": "🎋",
    "bindPoem": 4,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 25, "wood": 60 }, "prosperity": 18, "emoji": "🎋" },
      { "level": 3, "cost": { "poetryNote": 55, "wood": 120 }, "prosperity": 28, "emoji": "🎍" }
    ]
  },
  {
    "id": 105,
    "name": "荷花池",
    "description": "接天莲叶无穷碧，映日荷花别样红。",
    "type": "water",
    "category": "landscape",
    "cost": { "wood": 45, "poetryPoint": 220 },
    "prosperity": 14,
    "icon": "lotus_pond",
    "emoji": "🪷",
    "bindPoem": 5,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 30, "wood": 70 }, "prosperity": 20, "emoji": "🪷" },
      { "level": 3, "cost": { "poetryNote": 65, "wood": 140 }, "prosperity": 32, "emoji": "💮" }
    ]
  },
  {
    "id": 106,
    "name": "小桥",
    "description": "小桥流水人家，古道西风瘦马。",
    "type": "building",
    "category": "building",
    "cost": { "wood": 40, "poetryPoint": 180 },
    "prosperity": 12,
    "icon": "bridge",
    "emoji": "🌉",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 25, "wood": 65 }, "prosperity": 18, "emoji": "🌉" },
      { "level": 3, "cost": { "poetryNote": 55, "wood": 130 }, "prosperity": 28, "emoji": "🌁" }
    ]
  },
  {
    "id": 107,
    "name": "梅花",
    "description": "墙角数枝梅，凌寒独自开。",
    "type": "plant",
    "category": "garden",
    "cost": { "wood": 35, "poetryPoint": 160 },
    "prosperity": 11,
    "icon": "plum_blossom",
    "emoji": "🌼",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 22, "wood": 55 }, "prosperity": 16, "emoji": "🌼" },
      { "level": 3, "cost": { "poetryNote": 50, "wood": 110 }, "prosperity": 26, "emoji": "💐" }
    ]
  },
  {
    "id": 108,
    "name": "假山",
    "description": "横看成岭侧成峰，远近高低各不同。",
    "type": "decoration",
    "category": "landscape",
    "cost": { "wood": 55, "poetryPoint": 250 },
    "prosperity": 16,
    "icon": "rockery",
    "emoji": "⛰️",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 35, "wood": 90 }, "prosperity": 24, "emoji": "⛰️" },
      { "level": 3, "cost": { "poetryNote": 75, "wood": 180 }, "prosperity": 38, "emoji": "🏔️" }
    ]
  },
  {
    "id": 109,
    "name": "柳树",
    "description": "碧玉妆成一树高，万条垂下绿丝绦。",
    "type": "plant",
    "category": "garden",
    "cost": { "wood": 30, "poetryPoint": 140 },
    "prosperity": 10,
    "icon": "willow",
    "emoji": "🌳",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 20, "wood": 50 }, "prosperity": 15, "emoji": "🌳" },
      { "level": 3, "cost": { "poetryNote": 45, "wood": 100 }, "prosperity": 24, "emoji": "🌲" }
    ]
  },
  {
    "id": 110,
    "name": "石灯笼",
    "description": "灯火阑珊处，蓦然回首见。",
    "type": "decoration",
    "category": "decoration",
    "cost": { "wood": 25, "poetryPoint": 120 },
    "prosperity": 8,
    "icon": "stone_lantern",
    "emoji": "🏮",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 18, "wood": 40 }, "prosperity": 12, "emoji": "🏮" },
      { "level": 3, "cost": { "poetryNote": 40, "wood": 80 }, "prosperity": 20, "emoji": "🪔" }
    ]
  },
  {
    "id": 111,
    "name": "书斋",
    "description": "书中自有黄金屋，书中自有颜如玉。",
    "type": "building",
    "category": "building",
    "cost": { "wood": 70, "poetryPoint": 300 },
    "prosperity": 20,
    "icon": "study",
    "emoji": "📚",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 45, "wood": 120 }, "prosperity": 30, "emoji": "📚" },
      { "level": 3, "cost": { "poetryNote": 100, "wood": 250 }, "prosperity": 48, "emoji": "🏫" }
    ]
  },
  {
    "id": 112,
    "name": "菊花圃",
    "description": "采菊东篱下，悠然见南山。",
    "type": "plant",
    "category": "garden",
    "cost": { "wood": 28, "poetryPoint": 130 },
    "prosperity": 9,
    "icon": "chrysanthemum",
    "emoji": "🌻",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 18, "wood": 45 }, "prosperity": 14, "emoji": "🌻" },
      { "level": 3, "cost": { "poetryNote": 42, "wood": 90 }, "prosperity": 22, "emoji": "🏵️" }
    ]
  },
  {
    "id": 113,
    "name": "月洞门",
    "description": "庭院深深深几许，杨柳堆烟，帘幕无重数。",
    "type": "building",
    "category": "building",
    "cost": { "wood": 45, "poetryPoint": 200 },
    "prosperity": 13,
    "icon": "moon_gate",
    "emoji": "🌙",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 28, "wood": 75 }, "prosperity": 19, "emoji": "🌙" },
      { "level": 3, "cost": { "poetryNote": 60, "wood": 150 }, "prosperity": 30, "emoji": "🌕" }
    ]
  },
  {
    "id": 114,
    "name": "锦鲤池",
    "description": "鱼戏莲叶间，鱼戏莲叶东。",
    "type": "water",
    "category": "landscape",
    "cost": { "wood": 50, "poetryPoint": 230 },
    "prosperity": 15,
    "icon": "koi_pond",
    "emoji": "🐟",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 32, "wood": 85 }, "prosperity": 22, "emoji": "🐟" },
      { "level": 3, "cost": { "poetryNote": 70, "wood": 170 }, "prosperity": 35, "emoji": "🐠" }
    ]
  },
  {
    "id": 115,
    "name": "秋千架",
    "description": "墙里秋千墙外道，墙外行人，墙里佳人笑。",
    "type": "decoration",
    "category": "decoration",
    "cost": { "wood": 35, "poetryPoint": 150 },
    "prosperity": 10,
    "icon": "swing",
    "emoji": "🎠",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 22, "wood": 55 }, "prosperity": 15, "emoji": "🎠" },
      { "level": 3, "cost": { "poetryNote": 48, "wood": 110 }, "prosperity": 24, "emoji": "🎡" }
    ]
  },
  {
    "id": 116,
    "name": "松树",
    "description": "大雪压青松，青松挺且直。",
    "type": "plant",
    "category": "garden",
    "cost": { "wood": 38, "poetryPoint": 170 },
    "prosperity": 12,
    "icon": "pine_tree",
    "emoji": "🌲",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 24, "wood": 62 }, "prosperity": 18, "emoji": "🌲" },
      { "level": 3, "cost": { "poetryNote": 52, "wood": 125 }, "prosperity": 28, "emoji": "🎄" }
    ]
  },
  {
    "id": 117,
    "name": "茶室",
    "description": "寒夜客来茶当酒，竹炉汤沸火初红。",
    "type": "building",
    "category": "building",
    "cost": { "wood": 60, "poetryPoint": 280 },
    "prosperity": 18,
    "icon": "tea_house",
    "emoji": "🍵",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 40, "wood": 100 }, "prosperity": 27, "emoji": "🍵" },
      { "level": 3, "cost": { "poetryNote": 85, "wood": 200 }, "prosperity": 42, "emoji": "🫖" }
    ]
  },
  {
    "id": 118,
    "name": "兰花",
    "description": "幽兰生前庭，含薰待清风。",
    "type": "plant",
    "category": "garden",
    "cost": { "wood": 32, "poetryPoint": 155 },
    "prosperity": 11,
    "icon": "orchid",
    "emoji": "🌷",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 21, "wood": 52 }, "prosperity": 16, "emoji": "🌷" },
      { "level": 3, "cost": { "poetryNote": 47, "wood": 105 }, "prosperity": 26, "emoji": "🌹" }
    ]
  },
  {
    "id": 119,
    "name": "水车",
    "description": "水车声声响，田园风光好。",
    "type": "decoration",
    "category": "landscape",
    "cost": { "wood": 48, "poetryPoint": 210 },
    "prosperity": 14,
    "icon": "water_wheel",
    "emoji": "⚙️",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 30, "wood": 78 }, "prosperity": 21, "emoji": "⚙️" },
      { "level": 3, "cost": { "poetryNote": 65, "wood": 155 }, "prosperity": 33, "emoji": "🎡" }
    ]
  },
  {
    "id": 120,
    "name": "琴台",
    "description": "高山流水觅知音，琴声悠扬入云深。",
    "type": "building",
    "category": "building",
    "cost": { "wood": 65, "poetryPoint": 290 },
    "prosperity": 19,
    "icon": "qin_platform",
    "emoji": "🎸",
    "bindPoem": null,
    "upgrades": [
      { "level": 2, "cost": { "poetryNote": 42, "wood": 110 }, "prosperity": 28, "emoji": "🎸" },
      { "level": 3, "cost": { "poetryNote": 90, "wood": 220 }, "prosperity": 45, "emoji": "🎻" }
    ]
  }
];
