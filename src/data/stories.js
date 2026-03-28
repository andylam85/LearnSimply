const stories = [
  {
    id: 1,
    title: '小狗和小貓',
    titleEn: 'The Puppy and the Kitten',
    titlePinyin: 'xiǎo gǒu hé xiǎo māo',
    titleZhuyin: 'ㄒㄧㄠˇ ㄍㄡˇ ㄏㄜˊ ㄒㄧㄠˇ ㄇㄠ',
    level: 'Beginner',
    sentences: [
      {
        en: 'The puppy and the kitten are good friends.',
        chars: [
          { ch: '小', py: 'xiǎo', zy: 'ㄒㄧㄠˇ', en: 'small' },
          { ch: '狗', py: 'gǒu', zy: 'ㄍㄡˇ', en: 'dog' },
          { ch: '和', py: 'hé', zy: 'ㄏㄜˊ', en: 'and' },
          { ch: '小', py: 'xiǎo', zy: 'ㄒㄧㄠˇ', en: 'small' },
          { ch: '貓', py: 'māo', zy: 'ㄇㄠ', en: 'cat' },
          { ch: '是', py: 'shì', zy: 'ㄕˋ', en: 'are' },
          { ch: '好', py: 'hǎo', zy: 'ㄏㄠˇ', en: 'good' },
          { ch: '朋', py: 'péng', zy: 'ㄆㄥˊ', en: 'friend' },
          { ch: '友', py: 'yǒu', zy: 'ㄧㄡˇ', en: 'friend' },
          { ch: '。', py: '', zy: '', en: '' },
        ],
      },
      {
        en: 'They play together every day.',
        chars: [
          { ch: '他', py: 'tā', zy: 'ㄊㄚ', en: 'they' },
          { ch: '們', py: 'men', zy: '˙ㄇㄣ', en: '' },
          { ch: '每', py: 'měi', zy: 'ㄇㄟˇ', en: 'every' },
          { ch: '天', py: 'tiān', zy: 'ㄊㄧㄢ', en: 'day' },
          { ch: '一', py: 'yī', zy: 'ㄧ', en: 'one' },
          { ch: '起', py: 'qǐ', zy: 'ㄑㄧˇ', en: 'together' },
          { ch: '玩', py: 'wán', zy: 'ㄨㄢˊ', en: 'play' },
          { ch: '。', py: '', zy: '', en: '' },
        ],
      },
      {
        en: 'The puppy loves chasing balls.',
        chars: [
          { ch: '小', py: 'xiǎo', zy: 'ㄒㄧㄠˇ', en: 'small' },
          { ch: '狗', py: 'gǒu', zy: 'ㄍㄡˇ', en: 'dog' },
          { ch: '喜', py: 'xǐ', zy: 'ㄒㄧˇ', en: 'like' },
          { ch: '歡', py: 'huān', zy: 'ㄏㄨㄢ', en: 'happy' },
          { ch: '追', py: 'zhuī', zy: 'ㄓㄨㄟ', en: 'chase' },
          { ch: '球', py: 'qiú', zy: 'ㄑㄧㄡˊ', en: 'ball' },
          { ch: '。', py: '', zy: '', en: '' },
        ],
      },
      {
        en: 'The kitten loves climbing trees.',
        chars: [
          { ch: '小', py: 'xiǎo', zy: 'ㄒㄧㄠˇ', en: 'small' },
          { ch: '貓', py: 'māo', zy: 'ㄇㄠ', en: 'cat' },
          { ch: '喜', py: 'xǐ', zy: 'ㄒㄧˇ', en: 'like' },
          { ch: '歡', py: 'huān', zy: 'ㄏㄨㄢ', en: 'happy' },
          { ch: '爬', py: 'pá', zy: 'ㄆㄚˊ', en: 'climb' },
          { ch: '樹', py: 'shù', zy: 'ㄕㄨˋ', en: 'tree' },
          { ch: '。', py: '', zy: '', en: '' },
        ],
      },
      {
        en: 'In the evening, they sleep together.',
        chars: [
          { ch: '晚', py: 'wǎn', zy: 'ㄨㄢˇ', en: 'evening' },
          { ch: '上', py: 'shàng', zy: 'ㄕㄤˋ', en: 'up' },
          { ch: '，', py: '', zy: '', en: '' },
          { ch: '他', py: 'tā', zy: 'ㄊㄚ', en: 'they' },
          { ch: '們', py: 'men', zy: '˙ㄇㄣ', en: '' },
          { ch: '一', py: 'yī', zy: 'ㄧ', en: 'one' },
          { ch: '起', py: 'qǐ', zy: 'ㄑㄧˇ', en: 'together' },
          { ch: '睡', py: 'shuì', zy: 'ㄕㄨㄟˋ', en: 'sleep' },
          { ch: '覺', py: 'jiào', zy: 'ㄐㄧㄠˋ', en: 'sleep' },
          { ch: '。', py: '', zy: '', en: '' },
        ],
      },
    ],
    quiz: [
      {
        ch: '狗',
        correct: { py: 'gǒu', zy: 'ㄍㄡˇ' },
        optionsPy: ['gǒu', 'māo', 'niú', 'yáng'],
        optionsZy: ['ㄍㄡˇ', 'ㄇㄠ', 'ㄋㄧㄡˊ', 'ㄧㄤˊ'],
      },
      {
        ch: '貓',
        correct: { py: 'māo', zy: 'ㄇㄠ' },
        optionsPy: ['māo', 'gǒu', 'zhū', 'yú'],
        optionsZy: ['ㄇㄠ', 'ㄍㄡˇ', 'ㄓㄨ', 'ㄩˊ'],
      },
      {
        ch: '玩',
        correct: { py: 'wán', zy: 'ㄨㄢˊ' },
        optionsPy: ['wán', 'pǎo', 'tiào', 'chàng'],
        optionsZy: ['ㄨㄢˊ', 'ㄆㄠˇ', 'ㄊㄧㄠˋ', 'ㄔㄤˋ'],
      },
      {
        ch: '球',
        correct: { py: 'qiú', zy: 'ㄑㄧㄡˊ' },
        optionsPy: ['qiú', 'shū', 'huā', 'chē'],
        optionsZy: ['ㄑㄧㄡˊ', 'ㄕㄨ', 'ㄏㄨㄚ', 'ㄔㄜ'],
      },
      {
        ch: '樹',
        correct: { py: 'shù', zy: 'ㄕㄨˋ' },
        optionsPy: ['shù', 'huā', 'cǎo', 'shān'],
        optionsZy: ['ㄕㄨˋ', 'ㄏㄨㄚ', 'ㄘㄠˇ', 'ㄕㄢ'],
      },
      {
        ch: '睡',
        correct: { py: 'shuì', zy: 'ㄕㄨㄟˋ' },
        optionsPy: ['shuì', 'chī', 'hē', 'zuò'],
        optionsZy: ['ㄕㄨㄟˋ', 'ㄔ', 'ㄏㄜ', 'ㄗㄨㄛˋ'],
      },
    ],
  },

  // AI-generated stubs
  { id: 2, title: '小貓去市場', titleEn: 'The Kitten Goes to the Market', level: 'Beginner', isStub: true },
  { id: 3, title: '失去鱗片的龍', titleEn: 'The Dragon Who Lost His Scales', level: 'Elementary', isStub: true },
  { id: 4, title: '小青蛙學跳', titleEn: 'The Little Frog Learns to Jump', level: 'Beginner', isStub: true },
  { id: 5, title: '雨中的小傘', titleEn: 'Sharing an Umbrella in the Rain', level: 'Beginner', isStub: true },
  { id: 6, title: '小熊找蜂蜜', titleEn: 'Little Bear Finds Honey', level: 'Elementary', isStub: true },
  { id: 7, title: '小鳥學飛', titleEn: 'The Baby Bird Learns to Fly', level: 'Beginner', isStub: true },
  { id: 8, title: '神奇的畫筆', titleEn: 'The Magic Paintbrush', level: 'Intermediate', isStub: true },
  { id: 9, title: '烏龜和兔子', titleEn: 'The Turtle and the Rabbit', level: 'Elementary', isStub: true },
];

export default stories;
