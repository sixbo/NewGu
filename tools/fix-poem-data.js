/**
 * 修复诗词数据 - 去除重复项
 */

const fs = require('fs');
const path = 'E:/NewGu/PoetryHome/data/poemData.js';

// 读取文件
const poems = require(path);

console.log('当前诗词数量:', poems.length);

// 使用 id 去重
const uniquePoems = [];
const seenIds = new Set();

poems.forEach(poem => {
  if (!seenIds.has(poem.id)) {
    seenIds.add(poem.id);
    uniquePoems.push(poem);
  }
});

console.log('去重后诗词数量:', uniquePoems.length);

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

const content = header + JSON.stringify(uniquePoems, null, 2) + ';\n';

// 写入文件
fs.writeFileSync(path, content);

console.log('文件已修复！');

// 统计学段分类
const grades = { '小学必背': 0, '初中必背': 0, '高中必背': 0, '未分类': 0 };
uniquePoems.forEach(p => {
  if (p.grade === '小学必背') grades['小学必背']++;
  else if (p.grade === '初中必背') grades['初中必背']++;
  else if (p.grade === '高中必背') grades['高中必背']++;
  else grades['未分类']++;
});
console.log('学段分类统计:', grades);
