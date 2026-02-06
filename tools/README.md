# 诗词成语数据维护指南

## 📁 文件结构

```
data/
├── poemData.json       # 诗词数据
├── idiomScenes.json    # 成语数据
├── poems_export.csv    # 导出的诗词CSV（用于Excel编辑）
└── idioms_export.csv   # 导出的成语CSV（用于Excel编辑）

tools/
├── dataManager.js      # 数据管理工具
└── quickAdd.js         # 快速添加示例
```

## 🚀 快速开始

### 方式1：命令行工具

```bash
# 查看数据统计
node tools/dataManager.js stats

# 验证数据完整性
node tools/dataManager.js validate

# 导出为CSV（可用Excel编辑）
node tools/dataManager.js export

# 从CSV导入
node tools/dataManager.js import poem data/poems_new.csv
node tools/dataManager.js import idiom data/idioms_new.csv
```

### 方式2：编辑 quickAdd.js

1. 打开 `tools/quickAdd.js`
2. 在 `newPoems` 或 `newIdioms` 数组中添加数据
3. 取消注释执行代码
4. 运行 `node tools/quickAdd.js`

### 方式3：直接编辑JSON文件

直接编辑 `data/poemData.json` 或 `data/idiomScenes.json`

---

## 📜 诗词数据格式

```json
{
  "id": 1,                              // 自动生成
  "title": "静夜思",                     // 必填：标题
  "author": "李白",                      // 必填：作者
  "dynasty": "唐",                       // 必填：朝代
  "fullText": "床前明月光，疑是地上霜。举头望明月，低头思故乡。",  // 必填：全文
  "puzzleSentence": "床前明月光",        // 必填：答题句（玩家需要排序的句子）
  "scrambledWords": ["光", "月", "明", "前", "床"],  // 自动生成：打乱的字
  "reward": {                           // 可选：奖励（默认 wood:20, poetryPoint:100）
    "wood": 20,
    "poetryPoint": 100
  },
  "bindSceneItem": 101,                 // 可选：关联景观ID
  "keywords": ["moon", "night"]         // 可选：关键词
}
```

---

## 🔍 成语数据格式

```json
{
  "id": "scene_001",                    // 自动生成
  "idiom": "坐井观天",                   // 必填：成语（必须4个字）
  "characters": ["坐", "井", "观", "天"], // 自动生成：正确字符
  "scene": "一只青蛙坐在井底...",        // 必填：场景描述（显示给玩家的提示）
  "story": "这个成语出自《庄子·秋水》...", // 必填：典故（答对后显示）
  "hint": "与"井"和"天"有关",           // 可选：提示
  "distractors": ["看", "水", "底", "蛙", "跳", "圆", "小", "大"],  // 自动生成：8个干扰字
  "difficulty": 1,                      // 可选：难度 1=简单 2=中等 3=困难
  "category": "寓言故事"                // 可选：分类
}
```

### 难度说明
- **难度1（简单）**：常见成语，场景描述直白
- **难度2（中等）**：较常见成语，场景描述需要思考
- **难度3（困难）**：生僻成语，场景描述较抽象

### 分类建议
- 寓言故事（如：守株待兔、画蛇添足）
- 历史典故（如：望梅止渴、班门弄斧）
- 神话传说（如：精卫填海、夸父追日）
- 文学作品（如：三顾茅庐、乐不思蜀）

---

## 📊 使用Excel批量编辑

### 步骤1：导出CSV
```bash
node tools/dataManager.js export
```

### 步骤2：用Excel打开CSV
- 打开 `data/poems_export.csv` 或 `data/idioms_export.csv`
- 编辑、添加新行
- 保存为CSV格式（UTF-8编码）

### 步骤3：导入CSV
```bash
node tools/dataManager.js import poem data/poems_export.csv
node tools/dataManager.js import idiom data/idioms_export.csv
```

---

## ✅ 数据验证

添加数据后，运行验证确保数据正确：

```bash
node tools/dataManager.js validate
```

常见错误：
- ❌ 成语不是4个字
- ❌ 缺少场景描述或典故
- ⚠️ 干扰字不足8个（会自动补充）

---

## 💡 快速添加示例

### 添加一首诗词

```javascript
// 在 quickAdd.js 中
dataManager.quickAddPoem(
  '望庐山瀑布',
  '李白',
  '唐',
  '日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。',
  '飞流直下三千尺'
);
```

### 添加一个成语

```javascript
// 在 quickAdd.js 中
dataManager.quickAddIdiom(
  '狐假虎威',
  '狐狸借着老虎的威风吓唬其他动物，其他动物都被吓跑了。',
  '出自《战国策·楚策一》。狐狸被老虎抓住后，声称自己是天帝派来的百兽之王...',
  2,  // 难度
  '寓言故事'  // 分类
);
```

---

## 🔄 同步到小程序

修改JSON文件后，重新编译小程序即可生效。

如果使用微信开发者工具：
1. 保存文件
2. 点击"编译"按钮
3. 预览测试
