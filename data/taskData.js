/**
 * 任务数据
 */
module.exports = [
  {
    "id": 1001,
    "type": "newbie",
    "name": "初识诗境",
    "description": "完成第一次答题",
    "target": { "type": "puzzle_complete", "count": 1 },
    "reward": { "wood": 50, "poetryPoint": 200, "poetryNote": 10 },
    "order": 1
  },
  {
    "id": 1002,
    "type": "newbie",
    "name": "安家落户",
    "description": "在家园中建造第一个景观",
    "target": { "type": "build_item", "count": 1 },
    "reward": { "wood": 80, "poetryPoint": 300, "poetryNote": 20 },
    "order": 2
  },
  {
    "id": 1003,
    "type": "newbie",
    "name": "以诗会友",
    "description": "拜访好友家园并点赞",
    "target": { "type": "like_friend", "count": 1 },
    "reward": { "wood": 30, "poetryPoint": 150, "poetryNote": 10 },
    "order": 3
  },
  {
    "id": 1004,
    "type": "newbie",
    "name": "诗词达人",
    "description": "累计完成5次答题",
    "target": { "type": "puzzle_complete", "count": 5 },
    "reward": { "wood": 100, "poetryPoint": 500, "poetryNote": 50 },
    "order": 4
  },
  {
    "id": 1005,
    "type": "newbie",
    "name": "家园初成",
    "description": "在家园中建造3个景观",
    "target": { "type": "build_item", "count": 3 },
    "reward": { "wood": 150, "poetryPoint": 600, "poetryNote": 80 },
    "order": 5
  },
  {
    "id": 2001,
    "type": "daily",
    "name": "日课勤修",
    "description": "今日完成3次答题",
    "target": { "type": "daily_puzzle", "count": 3 },
    "reward": { "wood": 30, "poetryPoint": 100, "poetryNote": 5 }
  },
  {
    "id": 2002,
    "type": "daily",
    "name": "友谊长存",
    "description": "今日为好友点赞1次",
    "target": { "type": "daily_like", "count": 1 },
    "reward": { "wood": 20, "poetryPoint": 80, "poetryNote": 5 }
  },
  {
    "id": 2003,
    "type": "daily",
    "name": "勤劳建设",
    "description": "今日建造或升级1个景观",
    "target": { "type": "daily_build", "count": 1 },
    "reward": { "wood": 40, "poetryPoint": 120, "poetryNote": 10 }
  }
];
