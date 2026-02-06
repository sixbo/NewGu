/**
 * 为诗词数据添加 grade 字段
 * grade 枚举值：'小学必背' | '初中必背' | '高中必背' | null
 */

const fs = require('fs');
const path = 'E:/NewGu/PoetryHome/data/poemData.js';

// 读取文件
let content = fs.readFileSync(path, 'utf8');

// 小学必背诗词列表（根据教育部推荐）
const primarySchool = [
  '咏鹅', '静夜思', '春晓', '望庐山瀑布', '赋得古原草送别', '登鹳雀楼',
  '江雪', '寻隐者不遇', '所见', '小池', '村居', '池上', '悯农·其一', '悯农·其二',
  '咏柳', '回乡偶书', '凉州词', '出塞', '芙蓉楼送辛渐', '鹿柴', '竹里馆',
  '送元二使安西', '九月九日忆山东兄弟', '别董大', '古朗月行', '望天门山',
  '赠汪伦', '黄鹤楼送孟浩然之广陵', '早发白帝城', '绝句', '春夜喜雨',
  '江畔独步寻花', '枫桥夜泊', '滁州西涧', '游子吟', '渔歌子', '塞下曲',
  '望洞庭', '浪淘沙', '大林寺桃花', '暮江吟', '忆江南', '江南春', '清明',
  '山行', '夜宿山寺', '独坐敬亭山'
];

// 初中必背诗词列表
const middleSchool = [
  '钱塘湖春行', '泊秦淮', '秋夕', '赤壁', '寄扬州韩绰判官', '夜雨寄北',
  '无题·相见时难别亦难', '乐游原', '嫦娥', '无题·昨夜星辰昨夜风',
  '题李凝幽居', '剑客', '菊花', '离思五首·其四', '行宫', '金缕衣',
  '题乌江亭', '江南逢李龟年', '赠花卿', '登岳阳楼', '八阵图', '早春呈水部张十八员外'
];

// 高中必背诗词列表
const highSchool = [
  '春思', '子夜吴歌·秋歌', '送友人', '秋浦歌·其十四', '越女词·其三',
  '山中问答', '游洞庭五首·其二', '霜月', '渡汉江', '社日', '雨晴',
  '赋得江边柳', '赠邻女', '题大庾岭北驿', '淮上喜会梁州故人'
];

// 为每首诗词添加 grade 字段
// 在 "emotion": 后面添加 "grade": 字段

let modifiedCount = 0;

// 处理每首诗词
primarySchool.forEach(title => {
  // 匹配 "title": "诗词名" 后面的内容，在 emotion 字段后添加 grade
  const regex = new RegExp(`("title":\\s*"${title}",)`, 'g');
  if (content.match(regex)) {
    console.log(`找到小学必背: ${title}`);
  }
});

// 使用更精确的方式：在每个诗词对象的 emotion 字段后添加 grade 字段
// 匹配模式：找到 "emotion": "...", 然后在后面添加 "grade": ...

// 先为所有诗词添加 grade: null
content = content.replace(
  /("emotion":\s*"[^"]*"),(\s*"reward":)/g,
  '$1,\n    "grade": null,$2'
);

// 然后更新特定诗词的 grade 值
primarySchool.forEach(title => {
  const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `("title":\\s*"${escapedTitle}"[\\s\\S]*?"grade":\\s*)null`,
    'g'
  );
  const newContent = content.replace(regex, '$1"小学必背"');
  if (newContent !== content) {
    content = newContent;
    modifiedCount++;
    console.log(`设置小学必背: ${title}`);
  }
});

middleSchool.forEach(title => {
  const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `("title":\\s*"${escapedTitle}"[\\s\\S]*?"grade":\\s*)null`,
    'g'
  );
  const newContent = content.replace(regex, '$1"初中必背"');
  if (newContent !== content) {
    content = newContent;
    modifiedCount++;
    console.log(`设置初中必背: ${title}`);
  }
});

highSchool.forEach(title => {
  const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `("title":\\s*"${escapedTitle}"[\\s\\S]*?"grade":\\s*)null`,
    'g'
  );
  const newContent = content.replace(regex, '$1"高中必背"');
  if (newContent !== content) {
    content = newContent;
    modifiedCount++;
    console.log(`设置高中必背: ${title}`);
  }
});

// 写入文件
fs.writeFileSync(path, content);
console.log(`\n完成！共修改 ${modifiedCount} 首诗词的学段分类`);
