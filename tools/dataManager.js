/**
 * 诗词和成语数据管理工具
 * 用于快速添加、验证、导出数据
 *
 * 使用方法：
 * 1. 在命令行运行: node tools/dataManager.js
 * 2. 或者直接在代码中调用相关函数
 */

const fs = require('fs');
const path = require('path');

// 数据文件路径
const DATA_DIR = path.join(__dirname, '../data');
const POEM_FILE = path.join(DATA_DIR, 'poemData.json');
const IDIOM_FILE = path.join(DATA_DIR, 'idiomScenes.json');

// ==================== 诗词管理 ====================

/**
 * 添加新诗词
 * @param {Object} poem 诗词数据
 */
function addPoem(poem) {
  const poems = JSON.parse(fs.readFileSync(POEM_FILE, 'utf8'));

  // 自动生成ID
  const maxId = poems.reduce((max, p) => Math.max(max, p.id || 0), 0);
  poem.id = maxId + 1;

  // 验证必填字段
  const required = ['title', 'author', 'dynasty', 'fullText', 'puzzleSentence', 'scrambledWords'];
  for (const field of required) {
    if (!poem[field]) {
      console.error(`❌ 缺少必填字段: ${field}`);
      return null;
    }
  }

  // 自动生成打乱的字
  if (!poem.scrambledWords || poem.scrambledWords.length === 0) {
    poem.scrambledWords = shuffleArray(poem.puzzleSentence.split(''));
  }

  // 默认奖励
  if (!poem.reward) {
    poem.reward = { wood: 20, poetryPoint: 100 };
  }

  poems.push(poem);
  fs.writeFileSync(POEM_FILE, JSON.stringify(poems, null, 2), 'utf8');
  console.log(`✅ 添加诗词成功: ${poem.title} (ID: ${poem.id})`);
  return poem;
}

/**
 * 批量添加诗词
 * @param {Array} poemList 诗词列表
 */
function addPoemsBatch(poemList) {
  console.log(`\n📚 开始批量添加 ${poemList.length} 首诗词...\n`);
  let success = 0;
  for (const poem of poemList) {
    if (addPoem(poem)) success++;
  }
  console.log(`\n✅ 批量添加完成: ${success}/${poemList.length} 首成功\n`);
}

/**
 * 快速添加诗词（简化版）
 */
function quickAddPoem(title, author, dynasty, fullText, puzzleSentence, bindSceneItem = null) {
  return addPoem({
    title,
    author,
    dynasty,
    fullText,
    puzzleSentence,
    scrambledWords: shuffleArray(puzzleSentence.split('')),
    reward: { wood: 20, poetryPoint: 100 },
    bindSceneItem,
    keywords: []
  });
}

// ==================== 成语管理 ====================

/**
 * 添加新成语
 * @param {Object} idiom 成语数据
 */
function addIdiom(idiom) {
  const idioms = JSON.parse(fs.readFileSync(IDIOM_FILE, 'utf8'));

  // 自动生成ID
  const maxNum = idioms.reduce((max, i) => {
    const num = parseInt(i.id.replace('scene_', '')) || 0;
    return Math.max(max, num);
  }, 0);
  idiom.id = `scene_${String(maxNum + 1).padStart(3, '0')}`;

  // 验证必填字段
  const required = ['idiom', 'scene', 'story'];
  for (const field of required) {
    if (!idiom[field]) {
      console.error(`❌ 缺少必填字段: ${field}`);
      return null;
    }
  }

  // 自动生成字符数组
  if (!idiom.characters) {
    idiom.characters = idiom.idiom.split('');
  }

  // 自动生成干扰字（如果没有提供）
  if (!idiom.distractors || idiom.distractors.length < 8) {
    idiom.distractors = generateDistractors(idiom.idiom, 8);
  }

  // 默认难度
  if (!idiom.difficulty) {
    idiom.difficulty = 1;
  }

  // 默认分类
  if (!idiom.category) {
    idiom.category = '其他';
  }

  idioms.push(idiom);
  fs.writeFileSync(IDIOM_FILE, JSON.stringify(idioms, null, 2), 'utf8');
  console.log(`✅ 添加成语成功: ${idiom.idiom} (ID: ${idiom.id})`);
  return idiom;
}

/**
 * 批量添加成语
 * @param {Array} idiomList 成语列表
 */
function addIdiomsBatch(idiomList) {
  console.log(`\n📖 开始批量添加 ${idiomList.length} 个成语...\n`);
  let success = 0;
  for (const idiom of idiomList) {
    if (addIdiom(idiom)) success++;
  }
  console.log(`\n✅ 批量添加完成: ${success}/${idiomList.length} 个成功\n`);
}

/**
 * 快速添加成语（简化版）
 */
function quickAddIdiom(idiom, scene, story, difficulty = 1, category = '寓言故事') {
  return addIdiom({
    idiom,
    scene,
    story,
    difficulty,
    category,
    hint: `与"${idiom[0]}"和"${idiom[2]}"有关`
  });
}

// ==================== 工具函数 ====================

/**
 * 打乱数组
 */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * 生成干扰字
 */
function generateDistractors(idiom, count = 8) {
  const commonChars = '天地人和风云雨雪山水火木金土日月星辰春夏秋冬东西南北上下左右前后内外大小多少高低长短新旧好坏美丑善恶真假虚实动静快慢强弱轻重深浅远近明暗冷热干湿软硬甜苦酸辣香臭清浊青红黄绿蓝紫黑白灰';
  const usedChars = new Set(idiom.split(''));
  const distractors = [];

  while (distractors.length < count) {
    const char = commonChars[Math.floor(Math.random() * commonChars.length)];
    if (!usedChars.has(char)) {
      distractors.push(char);
      usedChars.add(char);
    }
  }

  return distractors;
}

/**
 * 统计数据
 */
function showStats() {
  const poems = JSON.parse(fs.readFileSync(POEM_FILE, 'utf8'));
  const idioms = JSON.parse(fs.readFileSync(IDIOM_FILE, 'utf8'));

  console.log('\n📊 数据统计\n');
  console.log('═'.repeat(40));
  console.log(`📜 诗词总数: ${poems.length}`);

  // 按朝代统计
  const dynastyCount = {};
  poems.forEach(p => {
    dynastyCount[p.dynasty] = (dynastyCount[p.dynasty] || 0) + 1;
  });
  console.log('   按朝代:');
  Object.entries(dynastyCount).forEach(([d, c]) => {
    console.log(`     ${d}: ${c}首`);
  });

  console.log('─'.repeat(40));
  console.log(`🔍 成语总数: ${idioms.length}`);

  // 按难度统计
  const diffCount = { 1: 0, 2: 0, 3: 0 };
  idioms.forEach(i => {
    diffCount[i.difficulty] = (diffCount[i.difficulty] || 0) + 1;
  });
  console.log('   按难度:');
  console.log(`     简单(1): ${diffCount[1]}个`);
  console.log(`     中等(2): ${diffCount[2]}个`);
  console.log(`     困难(3): ${diffCount[3]}个`);

  // 按分类统计
  const catCount = {};
  idioms.forEach(i => {
    catCount[i.category] = (catCount[i.category] || 0) + 1;
  });
  console.log('   按分类:');
  Object.entries(catCount).forEach(([c, n]) => {
    console.log(`     ${c}: ${n}个`);
  });

  console.log('═'.repeat(40));
}

/**
 * 验证数据完整性
 */
function validateData() {
  console.log('\n🔍 验证数据完整性...\n');
  let errors = 0;

  // 验证诗词
  const poems = JSON.parse(fs.readFileSync(POEM_FILE, 'utf8'));
  poems.forEach((poem, index) => {
    if (!poem.title) {
      console.error(`❌ 诗词[${index}]: 缺少标题`);
      errors++;
    }
    if (!poem.puzzleSentence) {
      console.error(`❌ 诗词[${index}] ${poem.title}: 缺少puzzleSentence`);
      errors++;
    }
    if (!poem.scrambledWords || poem.scrambledWords.length === 0) {
      console.error(`❌ 诗词[${index}] ${poem.title}: 缺少scrambledWords`);
      errors++;
    }
  });

  // 验证成语
  const idioms = JSON.parse(fs.readFileSync(IDIOM_FILE, 'utf8'));
  idioms.forEach((idiom, index) => {
    if (!idiom.idiom || idiom.idiom.length !== 4) {
      console.error(`❌ 成语[${index}]: 成语必须是4个字`);
      errors++;
    }
    if (!idiom.scene) {
      console.error(`❌ 成语[${index}] ${idiom.idiom}: 缺少场景描述`);
      errors++;
    }
    if (!idiom.story) {
      console.error(`❌ 成语[${index}] ${idiom.idiom}: 缺少典故`);
      errors++;
    }
    if (!idiom.distractors || idiom.distractors.length < 8) {
      console.error(`⚠️ 成语[${index}] ${idiom.idiom}: 干扰字不足8个`);
    }
  });

  if (errors === 0) {
    console.log('✅ 所有数据验证通过！');
  } else {
    console.log(`\n❌ 发现 ${errors} 个错误`);
  }
}

/**
 * 导出为CSV（方便Excel编辑）
 */
function exportToCSV() {
  // 导出诗词
  const poems = JSON.parse(fs.readFileSync(POEM_FILE, 'utf8'));
  let poemCSV = 'ID,标题,作者,朝代,全文,答题句,奖励木材,奖励诗意点\n';
  poems.forEach(p => {
    poemCSV += `${p.id},"${p.title}","${p.author}","${p.dynasty}","${p.fullText}","${p.puzzleSentence}",${p.reward?.wood || 0},${p.reward?.poetryPoint || 0}\n`;
  });
  fs.writeFileSync(path.join(DATA_DIR, 'poems_export.csv'), '\ufeff' + poemCSV, 'utf8');

  // 导出成语
  const idioms = JSON.parse(fs.readFileSync(IDIOM_FILE, 'utf8'));
  let idiomCSV = 'ID,成语,场景描述,典故,难度,分类,提示\n';
  idioms.forEach(i => {
    idiomCSV += `${i.id},"${i.idiom}","${i.scene}","${i.story}",${i.difficulty},"${i.category}","${i.hint || ''}"\n`;
  });
  fs.writeFileSync(path.join(DATA_DIR, 'idioms_export.csv'), '\ufeff' + idiomCSV, 'utf8');

  console.log('✅ 导出完成:');
  console.log('   - data/poems_export.csv');
  console.log('   - data/idioms_export.csv');
}

/**
 * 从CSV导入（Excel编辑后导入）
 */
function importFromCSV(type, csvPath) {
  const content = fs.readFileSync(csvPath, 'utf8');
  const lines = content.split('\n').slice(1); // 跳过标题行

  if (type === 'poem') {
    const newPoems = [];
    lines.forEach(line => {
      if (!line.trim()) return;
      const [, title, author, dynasty, fullText, puzzleSentence, wood, poetryPoint] = line.match(/"([^"]*)"/g) || [];
      if (title && author) {
        newPoems.push({
          title: title.replace(/"/g, ''),
          author: author.replace(/"/g, ''),
          dynasty: dynasty.replace(/"/g, ''),
          fullText: fullText.replace(/"/g, ''),
          puzzleSentence: puzzleSentence.replace(/"/g, ''),
          reward: { wood: parseInt(wood) || 20, poetryPoint: parseInt(poetryPoint) || 100 }
        });
      }
    });
    addPoemsBatch(newPoems);
  } else if (type === 'idiom') {
    const newIdioms = [];
    lines.forEach(line => {
      if (!line.trim()) return;
      const parts = line.match(/"([^"]*)"/g);
      if (parts && parts.length >= 4) {
        const [, idiom, scene, story, difficulty, category, hint] = parts.map(p => p.replace(/"/g, ''));
        if (idiom && scene) {
          newIdioms.push({
            idiom,
            scene,
            story,
            difficulty: parseInt(difficulty) || 1,
            category: category || '其他',
            hint
          });
        }
      }
    });
    addIdiomsBatch(newIdioms);
  }
}

// ==================== 命令行接口 ====================

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'stats':
    showStats();
    break;
  case 'validate':
    validateData();
    break;
  case 'export':
    exportToCSV();
    break;
  case 'import':
    if (args[1] && args[2]) {
      importFromCSV(args[1], args[2]);
    } else {
      console.log('用法: node dataManager.js import <poem|idiom> <csv文件路径>');
    }
    break;
  case 'help':
  default:
    console.log(`
📚 诗词成语数据管理工具

命令:
  node dataManager.js stats      - 显示数据统计
  node dataManager.js validate   - 验证数据完整性
  node dataManager.js export     - 导出为CSV文件
  node dataManager.js import <type> <file> - 从CSV导入

示例:
  node dataManager.js stats
  node dataManager.js export
  node dataManager.js import poem poems_new.csv
  node dataManager.js import idiom idioms_new.csv
`);
}

// 导出函数供其他脚本使用
module.exports = {
  addPoem,
  addPoemsBatch,
  quickAddPoem,
  addIdiom,
  addIdiomsBatch,
  quickAddIdiom,
  showStats,
  validateData,
  exportToCSV,
  importFromCSV
};
