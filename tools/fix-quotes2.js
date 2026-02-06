const fs = require('fs');
const path = 'E:/NewGu/PoetryHome/data/poemData.js';

let content = fs.readFileSync(path, 'utf8');
const lines = content.split('\n');

let fixCount = 0;
const fixedLines = lines.map((line, idx) => {
  // 检查是否包含 emotion 或 meaning 字段
  if (line.includes('"emotion"') || line.includes('"meaning"')) {
    // 查找字段值中的中文双引号并替换
    // 中文左双引号: \u201c (")  中文右双引号: \u201d (")
    const original = line;
    line = line.replace(/\u201c/g, '「');
    line = line.replace(/\u201d/g, '」');
    if (line !== original) {
      fixCount++;
      console.log(`Fixed line ${idx + 1}: ${line.trim()}`);
    }
  }
  return line;
});

if (fixCount > 0) {
  fs.writeFileSync(path, fixedLines.join('\n'));
  console.log(`\nTotal fixed: ${fixCount} lines`);
} else {
  console.log('No Chinese quotes found to fix');
}
