/**
 * 从诗词库中删除非诗词内容（散文、序、记、传等）
 */

const fs = require('fs');
const path = 'E:/NewGu/PoetryHome/data/poemData.js';

const poems = require(path);
console.log('当前诗词数量:', poems.length);

// 收集所有需要删除的ID
const toDelete = new Set();

// 1. 散文类 - 标题必须以这些字结尾
const proseEndings = ['序', '传', '铭', '碑', '说', '论', '疏', '表', '策'];
poems.forEach(p => {
  const title = p.title;
  // 排除诗词
  if (title.includes('诗') || title.includes('词') || title.includes('曲') || title.includes('歌') || title.includes('吟')) return;

  if (proseEndings.some(k => title.endsWith(k))) {
    toDelete.add(p.id);
  }
});

// 2. 标题以"赋"结尾的（赋是散文体）
poems.forEach(p => {
  if (p.title.endsWith('赋')) {
    toDelete.add(p.id);
  }
});

// 3. 标题以"记"结尾的（游记、杂记等）
poems.forEach(p => {
  if (p.title.endsWith('记')) {
    toDelete.add(p.id);
  }
});

// 4. 标题以"文"结尾的散文（排除"酬...文"这种诗歌标题）
poems.forEach(p => {
  const title = p.title;
  if (title.endsWith('文') && !title.includes('酬') && !title.includes('寄') && !title.includes('赠')) {
    toDelete.add(p.id);
  }
});

// 5. 特殊散文
const specialProse = ['对贺者', '种术'];
poems.forEach(p => {
  if (specialProse.includes(p.title)) {
    toDelete.add(p.id);
  }
});

// 显示要删除的条目详情
console.log('\n需要删除的条目（共' + toDelete.size + '个）:\n');
const deleteList = poems.filter(p => toDelete.has(p.id));
deleteList.forEach(p => {
  console.log(p.id + ': ' + p.title + ' - ' + (p.author || '未知'));
});

// 过滤掉要删除的条目
const filteredPoems = poems.filter(p => !toDelete.has(p.id));
console.log('\n删除后诗词数量:', filteredPoems.length);

// 生成新的文件内容
const header = `/**
 * 诗词数据
 *
 * 字段说明：
 * - id: 唯一标识
 * - title: 诗词标题
 * - author: 作者
 * - dynasty: 朝代
 * - fullText: 全文
 * - puzzleSentence: 拼图句子（用于游戏）
 * - scrambledWords: 打乱的字（用于游戏）
 * - meaning: 诗词大意（白话文翻译）
 * - emotion: 诗人情感（表达的思想感情）
 * - grade: 学段分类（可选），枚举值：'小学必背' | '初中必背' | '高中必背' | null
 * - reward: 奖励
 * - bindSceneItem: 绑定的场景物品
 * - keywords: 关键词
 */
module.exports = `;

const content = header + JSON.stringify(filteredPoems, null, 2) + ';\n';

// 写入文件
fs.writeFileSync(path, content);
console.log('\n文件已更新！');
