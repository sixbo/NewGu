/**
 * 快速添加诗词和成语示例
 *
 * 使用方法：
 * 1. 编辑此文件，添加新的诗词/成语数据
 * 2. 运行: node tools/quickAdd.js
 */

const dataManager = require('./dataManager');

// ==================== 添加新诗词 ====================

// 方式1：使用快速添加函数
// dataManager.quickAddPoem(
//   '望庐山瀑布',           // 标题
//   '李白',                 // 作者
//   '唐',                   // 朝代
//   '日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。',  // 全文
//   '飞流直下三千尺',       // 答题句
//   null                    // 关联景观ID（可选）
// );

// 方式2：批量添加诗词
const newPoems = [
  // {
  //   title: '望庐山瀑布',
  //   author: '李白',
  //   dynasty: '唐',
  //   fullText: '日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。',
  //   puzzleSentence: '飞流直下三千尺',
  //   reward: { wood: 25, poetryPoint: 120 }
  // },
  // {
  //   title: '江雪',
  //   author: '柳宗元',
  //   dynasty: '唐',
  //   fullText: '千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。',
  //   puzzleSentence: '千山鸟飞绝',
  //   reward: { wood: 20, poetryPoint: 100 }
  // }
];

// ==================== 添加新成语 ====================

// 方式1：使用快速添加函数
// dataManager.quickAddIdiom(
//   '狐假虎威',             // 成语
//   '狐狸借着老虎的威风吓唬其他动物，其他动物都被吓跑了。',  // 场景描述
//   '出自《战国策·楚策一》。狐狸被老虎抓住后，声称自己是天帝派来的百兽之王，老虎不信，狐狸让老虎跟在后面走，果然百兽见了都逃跑。其实是怕老虎，狐狸却借此逃脱。比喻借别人的威势来欺压人。',  // 典故
//   2,                      // 难度 1-3
//   '寓言故事'              // 分类
// );

// 方式2：批量添加成语
const newIdioms = [
  // {
  //   idiom: '狐假虎威',
  //   scene: '狐狸借着老虎的威风吓唬其他动物，其他动物都被吓跑了。',
  //   story: '出自《战国策·楚策一》。狐狸被老虎抓住后，声称自己是天帝派来的百兽之王...',
  //   difficulty: 2,
  //   category: '寓言故事',
  //   hint: '与"狐狸"和"老虎"有关',
  //   distractors: ['狼', '兔', '鹿', '熊', '猴', '蛇', '鸟', '鼠']  // 可选，不填会自动生成
  // },
  // {
  //   idiom: '井底之蛙',
  //   scene: '井底的青蛙只能看到井口大小的天空，却以为那就是整个世界。',
  //   story: '出自《庄子·秋水》。井底的青蛙对东海的大鳖夸耀自己的快乐...',
  //   difficulty: 1,
  //   category: '寓言故事'
  // }
];

// ==================== 执行添加 ====================

// 取消注释以下代码来执行添加

// if (newPoems.length > 0) {
//   dataManager.addPoemsBatch(newPoems);
// }

// if (newIdioms.length > 0) {
//   dataManager.addIdiomsBatch(newIdioms);
// }

// 显示当前统计
dataManager.showStats();

// 验证数据
dataManager.validateData();
