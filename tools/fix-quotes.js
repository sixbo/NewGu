const fs = require('fs');
let content = fs.readFileSync('E:/NewGu/PoetryHome/data/poemData.js', 'utf8');

// 查找所有中文双引号的位置
const leftQuote = '\u201c';  // "
const rightQuote = '\u201d'; // "

let count = 0;
let idx = 0;
let temp = content;
while ((idx = temp.indexOf(leftQuote, idx)) !== -1) {
  count++;
  idx++;
}
idx = 0;
while ((idx = temp.indexOf(rightQuote, idx)) !== -1) {
  count++;
  idx++;
}

console.log('Found ' + count + ' Chinese quotes');

// 替换所有中文双引号为书名号
content = content.split(leftQuote).join('「');
content = content.split(rightQuote).join('」');

fs.writeFileSync('E:/NewGu/PoetryHome/data/poemData.js', content);
console.log('Replaced all Chinese quotes with book title marks');
