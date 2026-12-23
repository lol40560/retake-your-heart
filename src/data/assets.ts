/** Base-aware asset URL helper (safe for both root Vercel and GitHub Pages subpaths) */
export function assetUrl(relPath: string): string {
  const base = import.meta.env.BASE_URL || "./";
  return `${base}${relPath.replace(/^\/+/, "")}`;
}

export type BackgroundId =
  | 'bg_noodle_shop'
  | 'bg_office_night'
  | 'bg_huaqing_banquet'
  | 'bg_huaqing_hallway_dawn'
  | 'bg_huaqing_rockery'
  | 'bg_diplomat_room'
  | 'bg_chongqing_cafe'
  | 'bg_chongqing_street_rain'
  | 'bg_tea_room'
  | 'bg_mountain_stream'
  | 'bg_courtyard_dusk'
  | 'bg_festival_day'
  | 'bg_courtyard_midnight'
  | 'bg_ending_office'
  | 'bg_ending_yangmingshan'
  | 'bg_ending_pavilion'
  | 'bg_ending_rooftop'
  | 'bg_ending_plane';

export type CharacterId = 'jieshi' | 'xueliang' | 'meiling' | 'runzhi' | 'yunong';

export type SpriteKey =
  | 'jieshi/uniform_stern'
  | 'jieshi/uniform_intense'
  | 'jieshi/uniform_angry'
  | 'jieshi/uniform_blush'
  | 'jieshi/pajama_panic'
  | 'jieshi/yukata_cap'
  | 'jieshi/no_cap_soft'
  | 'xueliang/yukata_smirk'
  | 'xueliang/coat_yandere'
  | 'xueliang/suit_confident'
  | 'meiling/trench_cool'
  | 'meiling/qipao_smile'
  | 'runzhi/casual_fox'
  | 'runzhi/casual_serious'
  | 'runzhi/apron_mic'
  | 'yunong/dark_glasses'
  | 'yunong/glasses_blush'
  | 'yunong/no_glasses_soft';

export type CgId =
  | 'cg_upstream_fish'
  | 'cg_end_jieshi'
  | 'cg_end_xueliang'
  | 'cg_end_runzhi'
  | 'cg_end_yunong'
  | 'cg_end_meiling';

export interface BackgroundAssetMeta {
  id: BackgroundId;
  path: string;
  expectedFile: string;
  label: string;
  description: string;
  palette: [string, string, string];
  mood: 'day' | 'dusk' | 'night' | 'snow' | 'rain' | 'dim';
}

export interface CharacterMeta {
  id: CharacterId;
  name: string;
  title: string;
  accent: string;
  accentSoft: string;
  accentDeep: string;
  hairTag: string;
}

export interface SpriteAssetMeta {
  key: SpriteKey;
  characterId: CharacterId;
  expression: string;
  path: string;
  expectedFile: string;
  label: string;
  outfit: string;
  moodNote: string;
}

export interface CgAssetMeta {
  id: CgId;
  path: string;
  expectedFile: string;
  title: string;
  description: string;
  palette: [string, string, string];
}

export const CHARACTERS: Record<CharacterId, CharacterMeta> = {
  jieshi: {
    id: 'jieshi',
    name: '介石醬',
    title: '黃埔學生會長（委員長）',
    accent: '#3f5d88',
    accentSoft: 'rgba(63, 93, 136, 0.22)',
    accentDeep: '#243754',
    hairTag: '銀髮短髮・大盤帽・呆毛',
  },
  xueliang: {
    id: 'xueliang',
    name: '少帥學良',
    title: '東北財閥千金',
    accent: '#366b5b',
    accentSoft: 'rgba(54, 107, 91, 0.22)',
    accentDeep: '#1d3f35',
    hairTag: '深棕短髮・東北虎大衣',
  },
  meiling: {
    id: 'meiling',
    name: '美齡學姊',
    title: '學生會外交部長',
    accent: '#b08a54',
    accentSoft: 'rgba(176, 138, 84, 0.22)',
    accentDeep: '#6c502b',
    hairTag: '波浪黑長髮・飛虎隊胸針',
  },
  runzhi: {
    id: 'runzhi',
    name: '毛潤之',
    title: '延安農校文學社社長',
    accent: '#a34146',
    accentSoft: 'rgba(163, 65, 70, 0.22)',
    accentDeep: '#622327',
    hairTag: '烏黑長髮・美人痣・暗紅圍巾',
  },
  yunong: {
    id: 'yunong',
    name: '雨農',
    title: '風紀暗部組長',
    accent: '#495475',
    accentSoft: 'rgba(73, 84, 117, 0.24)',
    accentDeep: '#262d42',
    hairTag: '黑長直・墨藍風紀服・黑皮手套',
  },
};

export const BACKGROUND_ASSETS: Record<BackgroundId, BackgroundAssetMeta> = {
  bg_noodle_shop: {
    id: 'bg_noodle_shop',
    path: assetUrl('assets/bg/bg_noodle_shop.png'),
    expectedFile: 'public/assets/bg/bg_noodle_shop.png',
    label: '復興牛肉麵・包廂',
    description: '校門口老字號牛肉麵館，暖色日間木質窗景',
    palette: ['#f2d2a9', '#d69766', '#6c3e26'],
    mood: 'day',
  },
  bg_office_night: {
    id: 'bg_office_night',
    path: assetUrl('assets/bg/bg_office_night.png'),
    expectedFile: 'public/assets/bg/bg_office_night.png',
    label: '深夜學生會長室',
    description: '月光灑落紅木辦公桌與機密日記本',
    palette: ['#2e4369', '#1b2640', '#0e1324'],
    mood: 'night',
  },
  bg_huaqing_banquet: {
    id: 'bg_huaqing_banquet',
    path: assetUrl('assets/bg/bg_huaqing_banquet.png'),
    expectedFile: 'public/assets/bg/bg_huaqing_banquet.png',
    label: '華清池・五間廳宴會廳',
    description: '窗外微雪紛飛的華清池五間廳中式豪華宴席',
    palette: ['#5d4a3f', '#3a2f2e', '#98a9bd'],
    mood: 'snow',
  },
  bg_huaqing_hallway_dawn: {
    id: 'bg_huaqing_hallway_dawn',
    path: assetUrl('assets/bg/bg_huaqing_hallway_dawn.png'),
    expectedFile: 'public/assets/bg/bg_huaqing_hallway_dawn.png',
    label: '華清池・黎明木廊',
    description: '凌晨五點雪光映照的五間廳中式迴廊',
    palette: ['#6d7d92', '#3c4554', '#1d222c'],
    mood: 'snow',
  },
  bg_huaqing_rockery: {
    id: 'bg_huaqing_rockery',
    path: assetUrl('assets/bg/bg_huaqing_rockery.png'),
    expectedFile: 'public/assets/bg/bg_huaqing_rockery.png',
    label: '溫泉後院・積雪假山',
    description: '清晨冷光下的造景假山與一串拖鞋腳印',
    palette: ['#cfdceb', '#8ca4c0', '#3d516b'],
    mood: 'snow',
  },
  bg_diplomat_room: {
    id: 'bg_diplomat_room',
    path: assetUrl('assets/bg/bg_diplomat_office.png'),
    expectedFile: 'public/assets/bg/bg_diplomat_office.png',
    label: '外交部長室',
    description: '法式沙龍、虹吸咖啡壺與進口馬卡龍禮盒',
    palette: ['#edd8c3', '#c89f7c', '#6a4b3d'],
    mood: 'day',
  },
  bg_chongqing_cafe: {
    id: 'bg_chongqing_cafe',
    path: assetUrl('assets/bg/bg_chongqing_cafe.png'),
    expectedFile: 'public/assets/bg/bg_chongqing_cafe.png',
    label: '老字號洋風咖啡廳「重慶閣」',
    description: '紅絨沙發、木吊扇與窗外山城細雨',
    palette: ['#8a5f42', '#4c342b', '#2c2224'],
    mood: 'rain',
  },
  bg_chongqing_street_rain: {
    id: 'bg_chongqing_street_rain',
    path: assetUrl('assets/bg/bg_chongqing_street_rain.png'),
    expectedFile: 'public/assets/bg/bg_chongqing_street_rain.png',
    label: '重慶山城・雨夜梯坎',
    description: '黃昏細雨中的青石階梯與老街燈火',
    palette: ['#5c4c47', '#352c2b', '#1c181a'],
    mood: 'rain',
  },
  bg_tea_room: {
    id: 'bg_tea_room',
    path: assetUrl('assets/bg/bg_tea_room_dark.png'),
    expectedFile: 'public/assets/bg/bg_tea_room_dark.png',
    label: '風紀暗部約談室',
    description: '地下一樓百葉窗密室，微晃吊燈與特製茶具',
    palette: ['#3d3540', '#211c26', '#100e14'],
    mood: 'dim',
  },
  bg_mountain_stream: {
    id: 'bg_mountain_stream',
    path: assetUrl('assets/bg/bg_mountain_stream.png'),
    expectedFile: 'public/assets/bg/bg_mountain_stream.png',
    label: '後山林間溪谷',
    description: '午後陽光灑落清澈淺灘與岸邊青石',
    palette: ['#a7d5c8', '#5fa49d', '#2b5f66'],
    mood: 'day',
  },
  bg_courtyard_dusk: {
    id: 'bg_courtyard_dusk',
    path: assetUrl('assets/bg/bg_courtyard_dusk.png'),
    expectedFile: 'public/assets/bg/bg_courtyard_dusk.png',
    label: '黃昏中庭廣場',
    description: '橘紅夕陽長影與莊嚴的歷代校長銅像',
    palette: ['#f2aa7e', '#b8685a', '#44324c'],
    mood: 'dusk',
  },
  bg_festival_day: {
    id: 'bg_festival_day',
    path: assetUrl('assets/bg/bg_festival_avenue.png'),
    expectedFile: 'public/assets/bg/bg_festival_avenue.png',
    label: '雙十合辦校慶・主大道',
    description: '紅藍彩旗與紅燈籠交錯的熱鬧學園祭大道',
    palette: ['#f7d3a3', '#d9786c', '#5b7db1'],
    mood: 'day',
  },
  bg_courtyard_midnight: {
    id: 'bg_courtyard_midnight',
    path: assetUrl('assets/bg/bg_courtyard_midnight.png'),
    expectedFile: 'public/assets/bg/bg_courtyard_midnight.png',
    label: '午夜中庭廣場',
    description: '慘白月光、零星彩燈與即將換腳的銅像',
    palette: ['#323963', '#1c1f3a', '#0c0d1f'],
    mood: 'night',
  },
  bg_ending_office: {
    id: 'bg_ending_office',
    path: assetUrl('assets/bg/bg_office_afternoon.png'),
    expectedFile: 'public/assets/bg/bg_office_afternoon.png',
    label: '結局・午後學生會長室',
    description: '暖陽白紗窗簾與兩碗沒被微操過的牛肉麵',
    palette: ['#fae6ca', '#e3b896', '#8d6e63'],
    mood: 'day',
  },
  bg_ending_yangmingshan: {
    id: 'bg_ending_yangmingshan',
    path: assetUrl('assets/bg/bg_yangmingshan_villa.png'),
    expectedFile: 'public/assets/bg/bg_yangmingshan_villa.png',
    label: '結局・陽明山溫泉露台',
    description: '秋楓滿山、熱清酒與下到一半的圍棋',
    palette: ['#e89c6b', '#a84f3b', '#3a2d34'],
    mood: 'dusk',
  },
  bg_ending_pavilion: {
    id: 'bg_ending_pavilion',
    path: assetUrl('assets/bg/bg_yanan_pavilion.png'),
    expectedFile: 'public/assets/bg/bg_yanan_pavilion.png',
    label: '結局・延安後山涼亭',
    description: '紅楓環繞古風涼亭，紅燒肉與筆墨詩箋',
    palette: ['#d97d72', '#8f3b3b', '#3b2429'],
    mood: 'dusk',
  },
  bg_ending_rooftop: {
    id: 'bg_ending_rooftop',
    path: assetUrl('assets/bg/bg_office_afternoon.png'),
    expectedFile: 'public/assets/bg/bg_office_afternoon.png',
    label: '結局・學園頂樓天台',
    description: '萬里無雲的晴朗午後與兩杯溫熱紅茶',
    palette: ['#c7e1f7', '#7fb1de', '#40658f'],
    mood: 'day',
  },
  bg_ending_plane: {
    id: 'bg_ending_plane',
    path: assetUrl('assets/cg/cg_end_meiling.png'),
    expectedFile: 'public/assets/cg/cg_end_meiling.png',
    label: '結局・飛虎專機頭等艙',
    description: '萬尺高空金色雲海、黑咖啡與雙人護照',
    palette: ['#f8dda4', '#e0a96d', '#6e6a8d'],
    mood: 'dusk',
  },
};

export const SPRITE_ASSETS: Record<SpriteKey, SpriteAssetMeta> = {
  'jieshi/uniform_stern': {
    key: 'jieshi/uniform_stern',
    characterId: 'jieshi',
    expression: 'uniform_stern',
    path: assetUrl('assets/sprites/jieshi/uniform_stern.png'),
    expectedFile: 'public/assets/sprites/jieshi/uniform_stern.png',
    label: '抱胸冷峻',
    outfit: '卡其綠立領中山裝＋素面黑披風＋大盤帽',
    moodNote: '眉頭緊鎖、壓低帽沿',
  },
  'jieshi/uniform_intense': {
    key: 'jieshi/uniform_intense',
    characterId: 'jieshi',
    expression: 'uniform_intense',
    path: assetUrl('assets/sprites/jieshi/uniform_intense.png'),
    expectedFile: 'public/assets/sprites/jieshi/uniform_intense.png',
    label: '熾熱微操',
    outfit: '卡其綠立領中山裝＋素面黑披風＋手諭便條紙',
    moodNote: '雙眼放光、發號施令中',
  },
  'jieshi/uniform_angry': {
    key: 'jieshi/uniform_angry',
    characterId: 'jieshi',
    expression: 'uniform_angry',
    path: assetUrl('assets/sprites/jieshi/uniform_angry.png'),
    expectedFile: 'public/assets/sprites/jieshi/uniform_angry.png',
    label: '炸毛怒吼',
    outfit: '卡其綠立領中山裝＋素面黑披風＋黃銅直尺',
    moodNote: '呆毛炸起、「娘希匹！」預備',
  },
  'jieshi/uniform_blush': {
    key: 'jieshi/uniform_blush',
    characterId: 'jieshi',
    expression: 'uniform_blush',
    path: assetUrl('assets/sprites/jieshi/uniform_blush.png'),
    expectedFile: 'public/assets/sprites/jieshi/uniform_blush.png',
    label: '爆紅傲嬌',
    outfit: '卡其綠立領中山裝＋素面黑披風＋大盤帽',
    moodNote: '耳根通紅、眼神飄忽',
  },
  'jieshi/pajama_panic': {
    key: 'jieshi/pajama_panic',
    characterId: 'jieshi',
    expression: 'pajama_panic',
    path: assetUrl('assets/sprites/jieshi/pajama_panic.png'),
    expectedFile: 'public/assets/sprites/jieshi/pajama_panic.png',
    label: '睡衣驚慌',
    outfit: '復古條紋睡衣＋蓬鬆睡帽',
    moodNote: '緊握黃銅直尺、羞憤破音',
  },
  'jieshi/yukata_cap': {
    key: 'jieshi/yukata_cap',
    characterId: 'jieshi',
    expression: 'yukata_cap',
    path: assetUrl('assets/sprites/jieshi/yukata_stern.png'),
    expectedFile: 'public/assets/sprites/jieshi/yukata_stern.png',
    label: '長袍戴帽',
    outfit: '中式立領夾袍＋學生會大盤帽',
    moodNote: '扣到領口、極度執著帽子的威嚴',
  },
  'jieshi/no_cap_soft': {
    key: 'jieshi/no_cap_soft',
    characterId: 'jieshi',
    expression: 'no_cap_soft',
    path: assetUrl('assets/sprites/jieshi/hatless_soft.png'),
    expectedFile: 'public/assets/sprites/jieshi/hatless_soft.png',
    label: '無帽淺笑',
    outfit: '卡其綠立領中山裝＋素面黑披風（卸下大盤帽）',
    moodNote: '銀髮隨風輕揚、卸下防備的溫柔',
  },
  'xueliang/yukata_smirk': {
    key: 'xueliang/yukata_smirk',
    characterId: 'xueliang',
    expression: 'yukata_smirk',
    path: assetUrl('assets/sprites/xueliang/yukata_smirk.png'),
    expectedFile: 'public/assets/sprites/xueliang/yukata_smirk.png',
    label: '長袍壞笑',
    outfit: '墨綠緞面中式長袍',
    moodNote: '單手插腰帶、玩味挑釁',
  },
  'xueliang/coat_yandere': {
    key: 'xueliang/coat_yandere',
    characterId: 'xueliang',
    expression: 'coat_yandere',
    path: assetUrl('assets/sprites/xueliang/coat_yandere.png'),
    expectedFile: 'public/assets/sprites/xueliang/coat_yandere.png',
    label: '病嬌微笑',
    outfit: '東北虎暗紋大衣＋黃銅鑰匙',
    moodNote: '眼底高光黯淡、溫柔而偏執',
  },
  'xueliang/suit_confident': {
    key: 'xueliang/suit_confident',
    characterId: 'xueliang',
    expression: 'suit_confident',
    path: assetUrl('assets/sprites/xueliang/uniform_confident.png'),
    expectedFile: 'public/assets/sprites/xueliang/uniform_confident.png',
    label: '自信桀驁',
    outfit: '墨綠西裝外套披肩',
    moodNote: '財閥少帥氣場全開',
  },
  'meiling/trench_cool': {
    key: 'meiling/trench_cool',
    characterId: 'meiling',
    expression: 'trench_cool',
    path: assetUrl('assets/sprites/meiling/trench_cool.png'),
    expectedFile: 'public/assets/sprites/meiling/trench_cool.png',
    label: '風衣帥氣',
    outfit: '駝色長風衣＋寬大復古墨鏡',
    moodNote: '空降救場、氣場兩米八',
  },
  'meiling/qipao_smile': {
    key: 'meiling/qipao_smile',
    characterId: 'meiling',
    expression: 'qipao_smile',
    path: assetUrl('assets/sprites/meiling/qipao_elegant.png'),
    expectedFile: 'public/assets/sprites/meiling/qipao_elegant.png',
    label: '優雅微笑',
    outfit: '改良旗袍＋飛虎隊胸針',
    moodNote: '溫柔卻強勢的外交女王',
  },
  'runzhi/casual_fox': {
    key: 'runzhi/casual_fox',
    characterId: 'runzhi',
    expression: 'casual_fox',
    path: assetUrl('assets/sprites/runzhi/casual_foxsmile.png'),
    expectedFile: 'public/assets/sprites/runzhi/casual_foxsmile.png',
    label: '狐狸笑眼',
    outfit: '灰藍亞麻洋裝＋暗紅圍巾＋摺扇',
    moodNote: '半瞇笑眼、唇角美人痣',
  },
  'runzhi/casual_serious': {
    key: 'runzhi/casual_serious',
    characterId: 'runzhi',
    expression: 'casual_serious',
    path: assetUrl('assets/sprites/runzhi/casual_serious.png'),
    expectedFile: 'public/assets/sprites/runzhi/casual_serious.png',
    label: '沉靜認真',
    outfit: '灰藍制服＋暗紅圍巾＋線裝書與摺扇',
    moodNote: '眼神沉穩、拋出關鍵台詞的瞬間',
  },
  'runzhi/apron_mic': {
    key: 'runzhi/apron_mic',
    characterId: 'runzhi',
    expression: 'apron_mic',
    path: assetUrl('assets/sprites/runzhi/apron_playful.png'),
    expectedFile: 'public/assets/sprites/runzhi/apron_playful.png',
    label: '圍裙廣播',
    outfit: '俐落圍裙＋暗紅圍巾＋無線麥克風',
    moodNote: '挑釁感謝運輸大隊長',
  },
  'yunong/dark_glasses': {
    key: 'yunong/dark_glasses',
    characterId: 'yunong',
    expression: 'dark_glasses',
    path: assetUrl('assets/sprites/yunong/uniform_ominous.png'),
    expectedFile: 'public/assets/sprites/yunong/uniform_ominous.png',
    label: '冷峻凝視',
    outfit: '墨藍風紀服＋黑皮手套＋監控簿',
    moodNote: '冰冷有禮、神出鬼沒',
  },
  'yunong/glasses_blush': {
    key: 'yunong/glasses_blush',
    characterId: 'yunong',
    expression: 'glasses_blush',
    path: assetUrl('assets/sprites/yunong/uniform_flustered.png'),
    expectedFile: 'public/assets/sprites/yunong/uniform_flustered.png',
    label: '羞窘失態',
    outfit: '墨藍風紀服＋黑皮手套',
    moodNote: '措手不及緋紅、結巴失態',
  },
  'yunong/no_glasses_soft': {
    key: 'yunong/no_glasses_soft',
    characterId: 'yunong',
    expression: 'no_glasses_soft',
    path: assetUrl('assets/sprites/yunong/uniform_flustered.png'),
    expectedFile: 'public/assets/sprites/yunong/uniform_flustered.png',
    label: '卸防微笑',
    outfit: '墨藍風紀服（卸下黑皮手套）',
    moodNote: '澄澈雙眼、卸下心防的溫柔',
  },
};

export const CG_ASSETS: Record<CgId, CgAssetMeta> = {
  cg_upstream_fish: {
    id: 'cg_upstream_fish',
    path: assetUrl('assets/cg/cg_upstream_fish.png'),
    expectedFile: 'public/assets/cg/cg_upstream_fish.png',
    title: '《逆流而上的午後微風》',
    description: '沒戴帽子的介石醬坐在青石上，沐浴金色陽光，紅著耳根把頭往你的肩膀輕輕偏近。',
    palette: ['#f5d7a3', '#8bc6bc', '#2e5f68'],
  },
  cg_end_jieshi: {
    id: 'cg_end_jieshi',
    path: assetUrl('assets/cg/cg_end_jieshi.png'),
    expectedFile: 'public/assets/cg/cg_end_jieshi.png',
    title: '《反攻你的心成功》',
    description: '陽光灑在攤開的宣紙日記本上，沒戴帽子的介石醬靠在你肩頭，桌上擺著兩碗熱騰騰牛肉麵。',
    palette: ['#fae0b4', '#d8a39d', '#495a80'],
  },
  cg_end_xueliang: {
    id: 'cg_end_xueliang',
    path: assetUrl('assets/cg/cg_end_xueliang.png'),
    expectedFile: 'public/assets/cg/cg_end_xueliang.png',
    title: '《陽明山五十年》',
    description: '秋楓映襯下，披著東北虎大衣的少帥學良倚在木質軒廊旁，雙手奉上陽明山別館鑰匙。',
    palette: ['#f09b69', '#8a3e33', '#27473b'],
  },
  cg_end_runzhi: {
    id: 'cg_end_runzhi',
    path: assetUrl('assets/cg/cg_end_runzhi.png'),
    expectedFile: 'public/assets/cg/cg_end_runzhi.png',
    title: '《星星之火，可以撩原》',
    description: '紅楓飄落，毛潤之笑盈盈地執狼毫筆輕點你鼻尖，石桌上攤著兩人聯手填寫的情詩。',
    palette: ['#e89080', '#963442', '#3a1f28'],
  },
  cg_end_yunong: {
    id: 'cg_end_yunong',
    path: assetUrl('assets/cg/cg_end_yunong.png'),
    expectedFile: 'public/assets/cg/cg_end_yunong.png',
    title: '《全校唯你一人免審》',
    description: '午後暖陽灑滿天台，卸下心防與黑皮手套的雨農靠在你肩頭熟睡，懷裡抱著兩人的日常相冊。',
    palette: ['#cbe2f5', '#7e9ec9', '#323a5c'],
  },
  cg_end_meiling: {
    id: 'cg_end_meiling',
    path: assetUrl('assets/cg/cg_end_meiling.png'),
    expectedFile: 'public/assets/cg/cg_end_meiling.png',
    title: '《飛虎銀翼與無期限美援》',
    description: '萬尺高空金色雲海前，摘下墨鏡的美齡學姊優雅地靠在皮質沙發上，與你輕碰骨瓷咖啡杯。',
    palette: ['#fae1a8', '#c9935f', '#514b6e'],
  },
};

export const ALL_BACKGROUND_IDS = Object.keys(BACKGROUND_ASSETS) as BackgroundId[];
export const ALL_SPRITE_KEYS = Object.keys(SPRITE_ASSETS) as SpriteKey[];
export const ALL_CG_IDS = Object.keys(CG_ASSETS) as CgId[];

export const PROP_ASSETS = {
  prop_beef_noodle: assetUrl('assets/props/prop_beef_noodle.png'),
  prop_braised_pork: assetUrl('assets/props/prop_braised_pork.png'),
  prop_diary_paper: assetUrl('assets/props/prop_diary_paper.png'),
  prop_directive_slip: assetUrl('assets/props/prop_directive_slip.png'),
  prop_goldfish_sticker: assetUrl('assets/props/prop_goldfish_sticker.png'),
  prop_seal_secret: assetUrl('assets/props/prop_seal_secret.png'),
  prop_sleepy_tea: assetUrl('assets/props/prop_sleepy_tea.png'),
  prop_upstream_fish: assetUrl('assets/props/prop_upstream_fish.png'),
  prop_xian_keys: assetUrl('assets/props/prop_xian_keys.png'),
} as const;

export type PropKey = keyof typeof PROP_ASSETS;

export const AUDIO_ASSETS = {
  bgm: {
    bgm_title: assetUrl('assets/audio/bgm/bgm_title.mp3'),
    bgm_daily_comedy: assetUrl('assets/audio/bgm/bgm_daily_comedy.mp3'),
    bgm_tactical_march: assetUrl('assets/audio/bgm/bgm_tactical_march.mp3'),
    bgm_suspense_snow: assetUrl('assets/audio/bgm/bgm_suspense_snow.mp3'),
    bgm_salon_jazz: assetUrl('assets/audio/bgm/bgm_salon_jazz.mp3'),
    bgm_stream_tender: assetUrl('assets/audio/bgm/bgm_stream_tender.mp3'),
    bgm_festival_lively: assetUrl('assets/audio/bgm/bgm_festival_lively.mp3'),
    bgm_bad_end: assetUrl('assets/audio/bgm/bgm_bad_end.mp3'),
  },
  sfx: {
    sfx_ui_hover: assetUrl('assets/audio/sfx/sfx_ui_hover.mp3'),
    sfx_ui_click: assetUrl('assets/audio/sfx/sfx_ui_click.mp3'),
    sfx_ui_cancel: assetUrl('assets/audio/sfx/sfx_ui_cancel.mp3'),
    sfx_text_blip: assetUrl('assets/audio/sfx/sfx_text_blip.mp3'),
    sfx_stamp_thud: assetUrl('assets/audio/sfx/sfx_stamp_thud.mp3'),
    sfx_paper_rip: assetUrl('assets/audio/sfx/sfx_paper_rip.mp3'),
    sfx_page_turn: assetUrl('assets/audio/sfx/sfx_page_turn.mp3'),
    sfx_brush_write: assetUrl('assets/audio/sfx/sfx_brush_write.mp3'),
    sfx_ruler_slam: assetUrl('assets/audio/sfx/sfx_ruler_slam.mp3'),
    sfx_card_flip: assetUrl('assets/audio/sfx/sfx_card_flip.mp3'),
    sfx_advantage_fanfare: assetUrl('assets/audio/sfx/sfx_advantage_fanfare.mp3'),
    sfx_teacup_clink: assetUrl('assets/audio/sfx/sfx_teacup_clink.mp3'),
    sfx_camera_shutter: assetUrl('assets/audio/sfx/sfx_camera_shutter.mp3'),
    sfx_keys_jingle: assetUrl('assets/audio/sfx/sfx_keys_jingle.mp3'),
    sfx_statue_rumble: assetUrl('assets/audio/sfx/sfx_statue_rumble.mp3'),
    sfx_fireworks: assetUrl('assets/audio/sfx/sfx_fireworks.mp3'),
    sfx_stream_loop: assetUrl('assets/audio/sfx/sfx_stream_loop.mp3'),
    sfx_rain_loop: assetUrl('assets/audio/sfx/sfx_rain_loop.mp3'),
  },
} as const;

export type BgmKey = keyof typeof AUDIO_ASSETS.bgm;
export type SfxKey = keyof typeof AUDIO_ASSETS.sfx;
