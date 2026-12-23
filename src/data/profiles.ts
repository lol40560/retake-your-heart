import type { SpriteKey } from './assets';

export interface ProfileMetaRow {
  label: string;
  value: string;
}

export interface CharacterProfile {
  id: 'player' | 'jieshi' | 'xueliang' | 'meiling' | 'runzhi' | 'yunong';
  name: string;
  title: string;
  bio: string;
  isProtagonist?: boolean;
  orderHeader?: string;
  metaRows?: ProfileMetaRow[];
  spriteKey?: SpriteKey;
  keywords?: string[];
  accent?: string;
  historicalNote?: string;
}

export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    id: 'player',
    name: '你（新任書記）',
    title: '黃埔綜合學園・轉學生／學生會侍從室新任書記',
    isProtagonist: true,
    orderHeader: '黃埔綜合學園・侍從室書記任命令',
    metaRows: [
      { label: '所屬單位', value: '學生會侍從室（第一組）' },
      { label: '職務職級', value: '轉學生兼任貼身書記' },
      { label: '到職事由', value: '字跡工整，遭會長當場強徵' },
      { label: '當前狀態', value: '於連環手諭與紅茶之間求生' },
    ],
    bio: '剛轉入黃埔綜合學園的普通學生。入學第一天就被學生會長強行拉進侍從室擔任貼身書記，原本只想安穩度過校園生活，卻被迫在連環手諭、物理軟禁與暗部特製紅茶之間求生。',
  },
  {
    id: 'jieshi',
    name: '介石醬',
    title: '學生會長／侍從室最高指揮官',
    spriteKey: 'jieshi/uniform_stern',
    accent: '#4a6b94',
    keywords: ['越級微操', '極機密日記', '硬派傲嬌'],
    bio: '黃埔學園的鐵腕學生會長。穿著筆挺軍服、熱愛頒布細到湯溫 51.4 度的越級微操手諭；表面威嚴嘴硬，實際上卻會在極機密日記裡偷偷記下真實心情的硬派傲嬌。',
    historicalNote: '原型為蔣中正；以親筆手諭微操、數十年堅持寫日記記「雪恥」與嚴格軍事紀律聞名。',
  },
  {
    id: 'xueliang',
    name: '少帥學良',
    title: '東北分校少主／校董會特派代表',
    spriteKey: 'xueliang/coat_yandere',
    accent: '#6f9c88',
    keywords: ['東北虎紋大衣', '豪門少主', '物理軟禁'],
    bio: '出手闊綽、氣場瀟灑的豪門貴公子，肩披繡有東北虎紋的大衣。平時愛開玩笑又極具魅力，唯獨對「把重要的人鎖在身邊好好談心」這件事異常執著。',
    historicalNote: '原型為「少帥」張學良；1936 年發動西安事變「兵諫」，此後遭長期軟禁長達半世紀。',
  },
  {
    id: 'meiling',
    name: '美齡學姊',
    title: '學生會外交部長／海外姊妹校總聯絡人',
    spriteKey: 'meiling/trench_cool',
    accent: '#c4a876',
    keywords: ['洋派名媛', '美援資源', '救場靠山'],
    bio: '優雅從容、自帶洋派名媛氣場的高年級學姊。談笑間就能搞定海外姊妹校資源與經費，也是全校少數能輕易安撫暴走會長、在關鍵時刻替你解圍的靠山。',
    historicalNote: '原型為宋美齡；留學美國、擅長國際外交，在西安事變調停與爭取美援中扮演關鍵角色。',
  },
  {
    id: 'runzhi',
    name: '毛潤之',
    title: '文學社社長／校刊主筆',
    spriteKey: 'runzhi/casual_fox',
    accent: '#c45b61',
    keywords: ['線裝詩集', '紅燒肉', '頭號對手'],
    bio: '總掛著從容微笑的才女社長，隨身攜帶毛筆與線裝詩集、熱愛紅燒肉。看似溫和愛吟詩，實則是學生會最棘手的頭號對手，總能一句話戳破會長三百條校規的破綻。',
    historicalNote: '原型為毛澤東（字潤之）；以《沁園春・雪》、游擊戰論述、「紙老虎」比喻及愛吃紅燒肉聞名。',
  },
  {
    id: 'yunong',
    name: '雨農',
    title: '風紀暗部長／校務情報總管',
    spriteKey: 'yunong/dark_glasses',
    accent: '#7a87ad',
    keywords: ['黑皮手套', '復古相機', '暗部紅茶'],
    bio: '神出鬼沒的風紀委員會情報頭子，黑手套與復古相機從不離身。總是禮貌微笑著替你端上一杯香氣可疑的「暗部特製紅茶」，據說全校沒有她不知道的秘密。',
    historicalNote: '原型為戴笠（字雨農）；國民政府軍統局核心人物，掌控情報監控與反間體系，行事神秘。',
  },
];
