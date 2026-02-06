/**
 * 成语图鉴数据
 * 用于图鉴展示的成语数据
 */

// 复用成语场景数据
const idiomScenesData = require('./idiomScenes.js');

// 转换为图鉴格式
const idiomData = idiomScenesData.map(item => ({
  id: item.id,
  idiom: item.idiom,
  pinyin: getPinyin(item.idiom),
  meaning: item.scene,
  story: item.story,
  difficulty: item.difficulty,
  category: item.category
}));

/**
 * 获取成语拼音
 */
function getPinyin(idiom) {
  const pinyinMap = {
    // 原有15个
    '坐井观天': 'zuò jǐng guān tiān',
    '画蛇添足': 'huà shé tiān zú',
    '守株待兔': 'shǒu zhū dài tù',
    '掩耳盗铃': 'yǎn ěr dào líng',
    '刻舟求剑': 'kè zhōu qiú jiàn',
    '叶公好龙': 'yè gōng hào lóng',
    '杯弓蛇影': 'bēi gōng shé yǐng',
    '望梅止渴': 'wàng méi zhǐ kě',
    '对牛弹琴': 'duì niú tán qín',
    '亡羊补牢': 'wáng yáng bǔ láo',
    '班门弄斧': 'bān mén nòng fǔ',
    '东施效颦': 'dōng shī xiào pín',
    '邯郸学步': 'hán dān xué bù',
    '买椟还珠': 'mǎi dú huán zhū',
    '郑人买履': 'zhèng rén mǎi lǚ',
    // 新增35个
    '狐假虎威': 'hú jiǎ hǔ wēi',
    '井底之蛙': 'jǐng dǐ zhī wā',
    '拔苗助长': 'bá miáo zhù zhǎng',
    '自相矛盾': 'zì xiāng máo dùn',
    '滥竽充数': 'làn yú chōng shù',
    '愚公移山': 'yú gōng yí shān',
    '精卫填海': 'jīng wèi tián hǎi',
    '夸父逐日': 'kuā fù zhú rì',
    '叶落归根': 'yè luò guī gēn',
    '画龙点睛': 'huà lóng diǎn jīng',
    '胸有成竹': 'xiōng yǒu chéng zhú',
    '闻鸡起舞': 'wén jī qǐ wǔ',
    '卧薪尝胆': 'wò xīn cháng dǎn',
    '破釜沉舟': 'pò fǔ chén zhōu',
    '负荆请罪': 'fù jīng qǐng zuì',
    '纸上谈兵': 'zhǐ shàng tán bīng',
    '三顾茅庐': 'sān gù máo lú',
    '四面楚歌': 'sì miàn chǔ gē',
    '指鹿为马': 'zhǐ lù wéi mǎ',
    '完璧归赵': 'wán bì guī zhào',
    '鹬蚌相争': 'yù bàng xiāng zhēng',
    '螳螂捕蝉': 'táng láng bǔ chán',
    '塞翁失马': 'sài wēng shī mǎ',
    '杞人忧天': 'qǐ rén yōu tiān',
    '朝三暮四': 'zhāo sān mù sì',
    '盲人摸象': 'máng rén mō xiàng',
    '刮目相看': 'guā mù xiāng kàn',
    '入木三分': 'rù mù sān fēn',
    '一鸣惊人': 'yī míng jīng rén',
    '悬梁刺股': 'xuán liáng cì gǔ',
    '囊萤映雪': 'náng yíng yìng xuě',
    '程门立雪': 'chéng mén lì xuě',
    '凿壁偷光': 'záo bì tōu guāng',
    '老马识途': 'lǎo mǎ shí tú',
    '黔驴技穷': 'qián lǘ jì qióng'
  };
  return pinyinMap[idiom] || '';
}

module.exports = idiomData;
