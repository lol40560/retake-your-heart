export interface SceneTransitionMeta {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const SCENE_TRANSITIONS: Record<string, SceneTransitionMeta> = {
  ch1_intro_01: {
    eyebrow: '第一章・十月十日 午間',
    title: '校門口・復興牛肉麵',
    subtitle: '剛入職黃埔學生會侍從室的第一頓午膳。',
  },
  ch1_end_01: {
    eyebrow: '第一章・同日深夜',
    title: '學生會長室',
    subtitle: '窗外月色微涼，紅木桌上留著一本尚未闔上的機密日記。',
  },
  ch2_01: {
    eyebrow: '第二章・十二月十一日 晚間',
    title: '西安・華清池五間廳',
    subtitle: '北方大雪紛飛，少帥學良設下豪華晚宴款待來客。',
  },
  ch2_act2_01: {
    eyebrow: '第二章・十二月十二日 凌晨五點',
    title: '華清池・五間廳走廊',
    subtitle: '大雪未歇，天色未明，一陣沉重的金屬聲劃破寂靜。',
  },
  ch2_end_05: {
    eyebrow: '第二章・返校途中',
    title: '美齡號專機機艙',
    subtitle: '螺旋槳聲在雲層間低鳴，危機暫歇。',
  },
  ch3_01: {
    eyebrow: '第三章・十月九日 午後',
    title: '外交部長室・法式沙龍',
    subtitle: '留聲機低迴，茶香與美援談判的氣氛在陽光裡交織。',
  },
  ch3_act2_01: {
    eyebrow: '第三章・十月十日 午後',
    title: '重慶閣咖啡廳',
    subtitle: '細雨敲窗，一場決定兩校命運的雙十茶會即將開場。',
  },
  ch3_end_02: {
    eyebrow: '第三章・同日黃昏',
    title: '重慶閣外・細雨街道',
    subtitle: '協定落筆，濕冷的街燈在青石板上拉出長影。',
  },
  ch4_01: {
    eyebrow: '第四章・十月十二日 午休',
    title: '地下一樓・風紀暗部約談室',
    subtitle: '沒有窗戶的靜室裡，桌上正溫著一杯香氣異常濃郁的紅茶。',
  },
  ch4_act3_01: {
    eyebrow: '第四章・同日午後',
    title: '後山林間溪谷',
    subtitle: '離開壓抑的地下室，山風與潺潺溪水洗去一身寒意。',
  },
  ch4_act4_01: {
    eyebrow: '第四章・同日黃昏',
    title: '黃埔學園・中庭廣場',
    subtitle: '夕陽將校舍染成琥珀色，中央那尊銅像投下長長的影子。',
  },
  ch5_01: {
    eyebrow: '第五章（終章）・雙十校慶日',
    title: '黃埔學園・主大道',
    subtitle: '旗海飄揚、人聲鼎沸，黃埔與延安百年難得一遇的合辦盛典。',
  },
  ch5_act2_01: {
    eyebrow: '第五章（終章）・同日午夜',
    title: '中庭廣場・零時零分',
    subtitle: '喧囂散盡，月光冷冷照在傳說中會在午夜換腳的銅像上。',
  },
};
