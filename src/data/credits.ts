export interface AudioCreditEntry {
  file: string;
  role: string;
  title: string;
  author: string;
  license: string;
  url: string;
  note?: string;
}

export const BGM_CREDITS: AudioCreditEntry[] = [
  {
    file: 'bgm_title.mp3',
    role: '標題畫面',
    title: 'Vintage Movie',
    author: 'Nikita Kondrashev (leberch)',
    license: 'Pixabay Content License',
    url: 'https://pixabay.com/music/solo-piano-vintage-movie-508394/',
  },
  {
    file: 'bgm_daily_comedy.mp3',
    role: '日常喜劇',
    title: 'Comedy Pizzicato',
    author: 'Danyl Vindiuk (danyvin)',
    license: 'Pixabay Content License',
    url: 'https://pixabay.com/music/solo-piano-comedy-pizzicato-555594/',
  },
  {
    file: 'bgm_tactical_march.mp3',
    role: '微操沙盤／優勢在我',
    title: 'Parade at Noon',
    author: 'Echo_Media',
    license: 'Pixabay Content License',
    url: 'https://pixabay.com/music/big-band-parade-at-noon-500397/',
  },
  {
    file: 'bgm_suspense_snow.mp3',
    role: '華清池／暗房審訊',
    title: 'Detective',
    author: 'AtlasAudio',
    license: 'Pixabay Content License',
    url: 'https://pixabay.com/music/adventure-detective-509578/',
  },
  {
    file: 'bgm_salon_jazz.mp3',
    role: '外交室／重慶咖啡廳',
    title: 'Retro Jazz',
    author: 'AtlasAudio',
    license: 'Pixabay Content License',
    url: 'https://pixabay.com/music/lounge-retro-jazz-506403/',
  },
  {
    file: 'bgm_stream_tender.mp3',
    role: '溪谷談心／溫馨結局',
    title: 'Sweet Love - Piano and Strings Loop',
    author: 'Dvir Silverstone (Sonican)',
    license: 'Pixabay Content License',
    url: 'https://pixabay.com/music/modern-classical-sweet-love-piano-and-strings-loop-383713/',
  },
  {
    file: 'bgm_festival_lively.mp3',
    role: '雙十校慶園遊會',
    title: 'Festival Joy',
    author: 'Dmitrii Kolesnikov (The_Mountain)',
    license: 'Pixabay Content License',
    url: 'https://pixabay.com/music/folk-festival-joy-492867/',
  },
  {
    file: 'bgm_bad_end.mp3',
    role: '搞笑 Bad End',
    title: 'Game over short jingle',
    author: 'Kosmo The Cat',
    license: 'CC0',
    url: 'https://opengameart.org/content/game-over-short-jingle',
  },
];

export const SFX_CREDITS: AudioCreditEntry[] = [
  { file: 'sfx_ui_hover.mp3', role: '按鈕懸停', title: 'Soft UI Hover Tick', author: 'Turning_Pages', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-soft-ui-hover-tick-608625/', note: 'AI-generated on Pixabay' },
  { file: 'sfx_ui_click.mp3', role: '按鈕點擊', title: 'UI Click Wooden', author: 'Chisper', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-ui-click-wooden-634791/', note: 'AI-generated on Pixabay' },
  { file: 'sfx_ui_cancel.mp3', role: '取消／返回', title: 'UI Back Button Sound Effect', author: 'TommasoMotteran', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-ui-back-button-sound-effect-soft-menu-navigation-click-644308/' },
  { file: 'sfx_text_blip.mp3', role: '打字機文字音', title: 'Single Key Press', author: 'DRAGON-STUDIO', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-single-key-press-393908/' },
  { file: 'sfx_stamp_thud.mp3', role: '極機密蓋章', title: 'traditional stamp', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-traditional-stamp-44189/' },
  { file: 'sfx_paper_rip.mp3', role: '撕手諭拍臉', title: 'Paper Rip Fast', author: 'TanwerAman', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-paper-rip-fast-252617/' },
  { file: 'sfx_page_turn.mp3', role: '翻閱日記', title: 'Turn a Page', author: 'CreatorsHome', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-turn-a-page-336933/' },
  { file: 'sfx_brush_write.mp3', role: '書寫「雪恥。」', title: 'Underlining Stroke on Paper', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-underlining-stroke-on-paper-45072/' },
  { file: 'sfx_ruler_slam.mp3', role: '震怒拍桌', title: 'Slamming on Wooden Desk', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-slamming-on-wooden-desk-6438/' },
  { file: 'sfx_card_flip.mp3', role: '好感度翻牌', title: 'flipCard', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-flipcard-91468/' },
  { file: 'sfx_advantage_fanfare.mp3', role: '優勢在我開啟', title: 'Success Fanfare Trumpets', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-success-fanfare-trumpets-6185/' },
  { file: 'sfx_teacup_clink.mp3', role: '端茶杯聲', title: 'Cup and Saucer 2', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-cup-and-saucer-2-94933/' },
  { file: 'sfx_camera_shutter.mp3', role: '暗部快門聲', title: 'Camera Shutter', author: 'SoundReality', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-camera-shutter-171782/' },
  { file: 'sfx_keys_jingle.mp3', role: '少帥晃鑰匙', title: 'Keys jingling', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/household-keys-jingling-6837/' },
  { file: 'sfx_statue_rumble.mp3', role: '銅像換腳震動', title: 'Heavy Rock Rolling', author: 'DRAGON-STUDIO', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-heavy-rock-rolling-515254/' },
  { file: 'sfx_fireworks.mp3', role: '校慶煙火', title: 'bee_firework', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/film-special-effects-bee-firework-90482/' },
  { file: 'sfx_stream_loop.mp3', role: '溪流環境音', title: 'Creek Trickling over Stones', author: 'DRAGON-STUDIO', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/nature-creek-trickling-over-stones-472382/' },
  { file: 'sfx_rain_loop.mp3', role: '雨夜環境音', title: 'rain on window', author: 'freesound_community', license: 'Pixabay Content License', url: 'https://pixabay.com/sound-effects/nature-rain-on-window-29298/' },
];

export const TECH_AND_FONT_CREDITS = [
  { name: 'Noto Serif TC / Noto Sans TC', license: 'SIL Open Font License 1.1', source: 'Google Fonts' },
  { name: 'React 19', license: 'MIT License', source: 'Meta Open Source' },
  { name: 'Zustand', license: 'MIT License', source: 'pmndrs' },
  { name: 'Vite', license: 'MIT License', source: 'Evan You & Contributors' },
];
