const fs = require('fs');
const path = 'E:/NewGu/PoetryHome/data/poemData.js';

let content = fs.readFileSync(path, 'utf8');
const lines = content.split('\n');

let fixCount = 0;
const fixedLines = lines.map((line, idx) => {
  // 检查是否是 emotion 或 meaning 字段行
  if (line.includes('"emotion":') || line.includes('"meaning":')) {
    // 匹配字段格式: "emotion": "内容",
    const match = line.match(/^(\s*"(?:emotion|meaning)":\s*")(.*)(",?\s*)$/);
    if (match) {
      const prefix = match[1];
      let value = match[2];
      const suffix = match[3];

      // 替换值内部的双引号为书名号
      const original = value;
      value = value.replace(/"/g, '「').replace(/"/g, '」');

      if (value !== original) {
        fixCount++;
        console.log(`Fixed line ${idx + 1}`);
        console.log(`  Before: ${original}`);
        console.log(`  After:  ${value}`);
        return prefix + value + suffix;
      }
    }
  }
  return line;
});

if (fixCount > 0) {
  fs.writeFileSync(path, fixedLines.join('\n'));
  console.log(`\nTotal fixed: ${fixCount} lines`);
} else {
  console.log('No embedded quotes found to fix');
}
