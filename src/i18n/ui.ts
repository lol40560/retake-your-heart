import type { Locale } from './types';

export interface UiStrings {
  pageTitle: string;
  landing: {
    title: string;
    subtitle: string;
    continue: string;
    newGame: string;
    load: string;
    archives: string;
    config: string;
    confirmTitle: string;
    confirmProgress: (chapterLabel: string, sceneTitle: string, savedAt: string) => string;
    confirmNote: string;
    confirmCancel: string;
    confirmRestart: string;
    chapterLabel: (ch: number) => string;
    endingLabel: string;
  };
  hud: {
    surfaceAffection: string;
    trueAffection: string;
    vengeance: (n: number) => string;
    suspicion: (n: number) => string;
    menu: string;
  };
  quickMenu: {
    log: string;
    back: string;
    save: string;
    load: string;
    auto: string;
    skip: string;
    config: string;
    hide: string;
    title: string;
  };
  stage: {
    glitchOriginal: string;
    glitchTampered: string;
    tipEyebrow: string;
    tipEraLabel: string;
    tipJokeLabel: string;
    tipClose: string;
    chapterPrefix: (ch: number) => string;
  };
  transition: {
    clickToContinue: string;
  };
  tactical: {
    notes: Record<number, { title: string; body: string }>;
  };
  advantage: {
    kicker: string;
    headline: string;
    sub: string;
  };
  diary: {
    weatherLabel: string;
    xuechiPending: (delta: number, total: number) => string;
    closeBtn: string;
  };
  fish: {
    sceneTag: string;
    timerLabel: (sec: number) => string;
    thought1: string;
    thought2: string;
    thought3: string;
    skipBtn: string;
  };
  modals: {
    menuTitle: string;
    saveTitle: string;
    loadTitle: string;
    logTitle: string;
    configTitle: string;
    galleryTitle: string;
    menuSave: string;
    menuLoad: string;
    menuLog: string;
    menuRollback: string;
    menuProfiles: string;
    menuGallery: string;
    menuConfig: string;
    menuGuide: (on: boolean) => string;
    menuTitleBtn: string;
    devJumpLabel: string;
    devChapter: (ch: number) => string;
    tabProfiles: string;
    tabTips: (unlocked: number, total: number) => string;
    tabCg: (unlocked: number, total: number) => string;
    tabEndings: (unlocked: number, total: number) => string;
    tabCredits: string;
    profileHistoryLabel: string;
    tipEraShort: string;
    tipJokeShort: string;
    tipLockedNote: string;
    cgLocked: string;
    cgViewerHint: (title: string) => string;
    endingLocked: string;
    endingUnlocked: string;
    endingLockedStatus: string;
    creditsCreatorHeading: string;
    creditsCreatorRole: string;
    creditsBgmHeading: string;
    creditsSfxHeading: string;
    creditsTechHeading: string;
    creditsFootnote: string;
    noBacklog: string;
    rollbackBtn: string;
    returnBtn: string;
    cfgLanguage: string;
    cfgLanguageDesc: string;
    cfgTextSpeed: string;
    cfgTextSpeedDesc: string;
    cfgSpeeds: Record<1 | 2 | 3 | 4, string>;
    cfgAutoDelay: string;
    cfgAutoDelayVal: (sec: string) => string;
    cfgBoxOpacity: string;
    cfgBgmVol: string;
    cfgSfxVol: string;
    cfgMute: string;
    cfgMuteDesc: string;
    cfgMutedBtn: string;
    cfgUnmutedBtn: string;
    cfgGuide: string;
    cfgGuideDesc: string;
    cfgGuideOn: string;
    cfgGuideOff: string;
    cfgHints: string;
    cfgHintsDesc: string;
    cfgHintsOn: string;
    cfgHintsOff: string;
    cfgPreview: string;
    cfgReset: string;
    slotChapter: (ch: number) => string;
    slotEnding: string;
  };
  ending: {
    badCategory: string;
    goodCategory: string;
    statVengeance: (n: number) => string;
    statAffection: (surf: string, tru: number) => string;
    statArchive: (u: number, t: number) => string;
    retreatBtn: string;
    archiveBtn: string;
    titleBtn: string;
    storyBtn: string;
    storyBusy: string;
    moreShareBtn: string;
    copyBtn: string;
    copiedBtn: string;
    noticeShared: string;
    noticeDownloaded: (file: string) => string;
    noticeCopyFail: string;
    shareText: (params: {
      isBad: boolean;
      title: string;
      code: string;
      xuechi: number;
      unlocked: number;
      total: number;
      handle: string;
      url: string;
    }) => string;
    cardHeader: string;
    cardMainTitle: string;
    cardSubTitle: string;
    cardStatVengeance: string;
    cardStatVengeanceVal: (n: number) => string;
    cardStatAffection: string;
    cardStatArchive: string;
  };
}

export const SPEAKER_NAMES_EN: Record<string, string> = {
  jieshi: 'Jieshi-chan',
  xueliang: 'Young Marshal Xueliang',
  meiling: 'Meiling-senpai',
  runzhi: 'Runzhi Mao',
  yunong: 'Yunong',
  player: 'You',
  system: 'System',
  narrator: '',
};

export const UI_STRINGS: Record<Locale, UiStrings> = {
  'zh-TW': {
    pageTitle: '反攻你的心！黃埔學園戀愛物語',
    landing: {
      title: '反攻你的心！',
      subtitle: '黃埔學園戀愛物語',
      continue: '繼續遊玩',
      newGame: '開始入學',
      load: '重整陣容',
      archives: '歷史檔案館',
      config: '環境設定',
      confirmTitle: '確定要重新入學嗎？',
      confirmProgress: (ch, title, at) => `目前進行中：${ch}｜${title}（${at}）`,
      confirmNote: '※ 手動存檔（建立防線）與歷史檔案館解鎖紀錄不會被清除。',
      confirmCancel: '取消',
      confirmRestart: '確定重新開始',
      chapterLabel: (ch) => `第 ${ch} 章`,
      endingLabel: '結局',
    },
    hud: {
      surfaceAffection: '表面好感',
      trueAffection: '真實好感',
      vengeance: (n) => `雪恥 ${n}`,
      suspicion: (n) => `嫌疑 ${n}%`,
      menu: '軍務選單',
    },
    quickMenu: {
      log: '紀錄',
      back: '回溯',
      save: '建立防線',
      load: '重整陣容',
      auto: '自動',
      skip: '快進',
      config: '設定',
      hide: '隱藏',
      title: '標題',
    },
    stage: {
      glitchOriginal: '原始：',
      glitchTampered: '翻譯：',
      tipEyebrow: '歷史典故 ・ TIPS',
      tipEraLabel: '史實原型',
      tipJokeLabel: '本劇笑點',
      tipClose: '關閉',
      chapterPrefix: (ch) => `第 ${ch} 章`,
    },
    transition: {
      clickToContinue: '點擊繼續 ◆',
    },
    tactical: {
      notes: {
        1: {
          title: '委員長親筆・第 1 號手諭',
          body: '先喝湯！湯溫須精準吹至 51.4°C，湯匙呈 37° 從九點鐘方向切入，避開蔥花主力。',
        },
        19: {
          title: '委員長親筆・第 19 號手諭',
          body: '夾起三根麵條！多一根太撐、少一根顯得小家子氣。',
        },
        810: {
          title: '委員長親筆・第 810 號手諭',
          body: '吹氣四次，每次 0.5 秒，隨後迅速殲滅該塊半筋半肉！',
        },
      },
    },
    advantage: {
      kicker: '號 外 ・ 特 別 捷 報',
      headline: '優勢在我！',
      sub: '好時代，來臨力（喜）！',
    },
    diary: {
      weatherLabel: '天氣：',
      xuechiPending: (delta, total) => ` ｜ 雪恥即將 +${delta}（累計 ${total}）`,
      closeBtn: '闔上日記，繼續劇情',
    },
    fish: {
      sceneTag: '第四章 ｜ 後山林間溪谷',
      timerLabel: (s) => `靜觀倒數 ${s}s`,
      thought1: '……小魚正在急流裡拚命擺尾。介石醬的眼神熾熱得像在看偉人傳記……',
      thought2: '……十秒過去了。小魚還在原地瘋狂擺尾。真的要看滿 30 秒嗎？',
      thought3: '……二十秒過去了！聖光似乎快要從溪谷上方降臨了！撐住啊！',
      skipBtn: '忍不住吐槽生物課本',
    },
    modals: {
      menuTitle: '軍務選單',
      saveTitle: '建立防線 — SAVE',
      loadTitle: '重整陣容 — LOAD',
      logTitle: '對話紀錄 — BACKLOG',
      configTitle: '環境設定 — CONFIG',
      galleryTitle: '歷史檔案館 — EXTRA',
      menuSave: '建立防線',
      menuLoad: '重整陣容',
      menuLog: '對話紀錄',
      menuRollback: '戰略轉進',
      menuProfiles: '人物檔案',
      menuGallery: '歷史檔案館',
      menuConfig: '環境設定',
      menuGuide: (on) => `歷史典故導覽：${on ? '開啟' : '關閉'}`,
      menuTitleBtn: '返回標題',
      devJumpLabel: '開發跳轉：',
      devChapter: (ch) => `第 ${ch} 章`,
      tabProfiles: '人物檔案',
      tabTips: (u, t) => `史實典故錄（${u}/${t}）`,
      tabCg: (u, t) => `CG 鑑賞（${u}/${t}）`,
      tabEndings: (u, t) => `結局一覽（${u}/${t}）`,
      tabCredits: '製作與授權',
      profileHistoryLabel: '歷史原型速記',
      tipEraShort: '史實',
      tipJokeShort: '笑點',
      tipLockedNote: '尚未於劇情中遇見此典故',
      cgLocked: '尚未解鎖',
      cgViewerHint: (t) => `${t} — 點擊任意處返回`,
      endingLocked: '？？？（尚未解鎖）',
      endingUnlocked: '已達成',
      endingLockedStatus: '未解鎖',
      creditsCreatorHeading: '製作與聯絡',
      creditsCreatorRole: '企劃・劇本・程式開發・介面設計',
      creditsBgmHeading: '背景音樂（BGM）',
      creditsSfxHeading: '音效與環境音（SFX & Ambience）',
      creditsTechHeading: '字體與開源技術',
      creditsFootnote: '完整來源連結收錄於專案根目錄 CREDITS.md 與 public/assets/audio/AUDIO_CREDITS.txt。',
      noBacklog: '尚無對話紀錄。',
      rollbackBtn: '戰略轉進（回溯上一句）',
      returnBtn: '返回',
      cfgLanguage: '顯示語言 / Language',
      cfgLanguageDesc: '隨時切換繁體中文與英文，存檔與檔案館進度共用',
      cfgTextSpeed: '文字顯示速度',
      cfgTextSpeedDesc: '控制對話逐字顯示節奏',
      cfgSpeeds: { 1: '慢速', 2: '標準', 3: '快速', 4: '瞬間' },
      cfgAutoDelay: '自動播放間隔',
      cfgAutoDelayVal: (s) => `${s} 秒`,
      cfgBoxOpacity: '對話框透明度',
      cfgBgmVol: 'BGM 音量',
      cfgSfxVol: '音效音量',
      cfgMute: '一鍵靜音',
      cfgMuteDesc: '暫停全部背景音樂與音效輸出',
      cfgMutedBtn: '已靜音（點擊恢復）',
      cfgUnmutedBtn: '音訊開啟中',
      cfgGuide: '歷史典故導覽',
      cfgGuideDesc: '在對話中標註民國史與課本梗詞條（點擊可看短卡）',
      cfgGuideOn: '開啟',
      cfgGuideOff: '關閉',
      cfgHints: '攻略提示',
      cfgHintsDesc: '顯示選項的路線與好感提示（建議二周目開啟）',
      cfgHintsOn: '顯示中',
      cfgHintsOff: '已隱藏',
      cfgPreview: '對話框預覽：此為目前文字框透明度效果。',
      cfgReset: '恢復預設值',
      slotChapter: (ch) => `第 ${ch} 章`,
      slotEnding: '結局',
    },
    ending: {
      badCategory: '搞笑戰略轉進',
      goodCategory: '正式結局',
      statVengeance: (n) => `雪恥。${n} 次`,
      statAffection: (surf, tru) => `好感 ${surf} / +${tru}`,
      statArchive: (u, t) => `檔案館 ${u}/${t}`,
      retreatBtn: '戰略轉進（回到上一個選項）',
      archiveBtn: '歷史檔案館',
      titleBtn: '返回標題',
      storyBtn: 'IG 限動圖',
      storyBusy: '產製中…',
      moreShareBtn: '更多分享',
      copyBtn: '複製戰果',
      copiedBtn: '已複製',
      noticeShared: '已呼叫系統分享',
      noticeDownloaded: (f) => `已下載 ${f}（9:16 IG 限動專用）`,
      noticeCopyFail: '無法自動複製，請手動選取網址分享',
      shareText: ({ isBad, title, code, xuechi, unlocked, total, handle, url }) =>
        `我在《反攻你的心！黃埔學園戀愛物語》達成了${
          isBad ? '「搞笑戰略轉進」' : '「正式結局」'
        }${title}（${code}）！\n本輪雪恥。累計：${xuechi} 次｜檔案館進度：${unlocked}/${total}\nby ${handle}\n${url}`,
      cardHeader: '黃埔學園侍從室 ・ 結業戰報',
      cardMainTitle: '《反攻你的心！》',
      cardSubTitle: '黃 埔 學 園 戀 愛 物 語',
      cardStatVengeance: '雪恥。累計',
      cardStatVengeanceVal: (n) => `${n} 次`,
      cardStatAffection: '表面／真實好感',
      cardStatArchive: '歷史檔案館',
    },
  },
  en: {
    pageTitle: 'Retake Your Heart! — Whampoa Academy Romance',
    landing: {
      title: 'Retake Your Heart!',
      subtitle: 'Whampoa Academy Romance',
      continue: 'Continue',
      newGame: 'New Game',
      load: 'Load',
      archives: 'Archives',
      config: 'Config',
      confirmTitle: 'Start a New Game?',
      confirmProgress: (ch, title, at) => `In progress: ${ch} | ${title} (${at})`,
      confirmNote: '※ Manual saves and unlocked Archives/TIPS will NOT be deleted.',
      confirmCancel: 'Cancel',
      confirmRestart: 'Start Over',
      chapterLabel: (ch) => `Ch. ${ch}`,
      endingLabel: 'Ending',
    },
    hud: {
      surfaceAffection: 'Surface Affection',
      trueAffection: 'True Affection',
      vengeance: (n) => `Vengeance ${n}`,
      suspicion: (n) => `Suspicion ${n}%`,
      menu: 'Menu',
    },
    quickMenu: {
      log: 'Log',
      back: 'Back',
      save: 'Save',
      load: 'Load',
      auto: 'Auto',
      skip: 'Skip',
      config: 'Config',
      hide: 'Hide',
      title: 'Title',
    },
    stage: {
      glitchOriginal: 'Original: ',
      glitchTampered: 'Translated: ',
      tipEyebrow: 'HISTORICAL FOOTNOTE · TIPS',
      tipEraLabel: 'Historical Basis',
      tipJokeLabel: 'The Joke',
      tipClose: 'Close',
      chapterPrefix: (ch) => `Chapter ${ch}`,
    },
    transition: {
      clickToContinue: 'Click to continue ◆',
    },
    tactical: {
      notes: {
        1: {
          title: 'Handwritten Directive #1',
          body: 'Soup first! Cool precisely to 51.4°C. Insert spoon at 37° from the 9 o’clock flank to bypass the scallions.',
        },
        19: {
          title: 'Handwritten Directive #19',
          body: 'Lift exactly three noodles! Four is gluttony; two lacks resolve.',
        },
        810: {
          title: 'Handwritten Directive #810',
          body: 'Blow four times for 0.5s each, then decisively eliminate the brisket!',
        },
      },
    },
    advantage: {
      kicker: 'EXTRA · SPECIAL DISPATCH',
      headline: 'THE ADVANTAGE IS MINE!',
      sub: 'A Glorious Era Begins!',
    },
    diary: {
      weatherLabel: 'Weather: ',
      xuechiPending: (delta, total) => ` | Vengeance +${delta} (Total ${total})`,
      closeBtn: 'Close Diary & Continue',
    },
    fish: {
      sceneTag: 'Ch. 4 | Mountain Stream',
      timerLabel: (s) => `Observing ${s}s`,
      thought1: '…Tiny fish are swimming upstream for dear life. Jieshi-chan is staring at them like a biography…',
      thought2: '…Ten seconds down. The fish are still swimming in place. Do I really have to watch all 30s?',
      thought3: '…Twenty seconds! A literal halo is descending over the valley! Hang in there!',
      skipBtn: 'Give in and roast the biology textbook',
    },
    modals: {
      menuTitle: 'Menu',
      saveTitle: 'Save — ESTABLISH LINE',
      loadTitle: 'Load — REGROUP',
      logTitle: 'Backlog',
      configTitle: 'Config',
      galleryTitle: 'Archives — EXTRA',
      menuSave: 'Save',
      menuLoad: 'Load',
      menuLog: 'Log',
      menuRollback: 'Step Back',
      menuProfiles: 'Profiles',
      menuGallery: 'Archives',
      menuConfig: 'Config',
      menuGuide: (on) => `Historical TIPS: ${on ? 'On' : 'Off'}`,
      menuTitleBtn: 'Return to Title',
      devJumpLabel: 'Dev Jump: ',
      devChapter: (ch) => `Ch.${ch}`,
      tabProfiles: 'Profiles',
      tabTips: (u, t) => `Historical TIPS (${u}/${t})`,
      tabCg: (u, t) => `CG Gallery (${u}/${t})`,
      tabEndings: (u, t) => `Endings (${u}/${t})`,
      tabCredits: 'Credits',
      profileHistoryLabel: 'Historical Counterpart',
      tipEraShort: 'Fact',
      tipJokeShort: 'Joke',
      tipLockedNote: 'Not yet encountered in the story',
      cgLocked: 'Locked',
      cgViewerHint: (t) => `${t} — Click anywhere to return`,
      endingLocked: '??? (Locked)',
      endingUnlocked: 'Cleared',
      endingLockedStatus: 'Locked',
      creditsCreatorHeading: 'Creator & Links',
      creditsCreatorRole: 'Concept, Script, Engineering & UI Design',
      creditsBgmHeading: 'Background Music (BGM)',
      creditsSfxHeading: 'Sound Effects & Ambience',
      creditsTechHeading: 'Fonts & Open-Source Stack',
      creditsFootnote: 'Full source links are listed in CREDITS.md and public/assets/audio/AUDIO_CREDITS.txt.',
      noBacklog: 'No dialogue history yet.',
      rollbackBtn: 'Step Back (Previous Line)',
      returnBtn: 'Back',
      cfgLanguage: 'Language / 顯示語言',
      cfgLanguageDesc: 'Switch freely between English and Traditional Chinese — saves and Archives are shared',
      cfgTextSpeed: 'Text Speed',
      cfgTextSpeedDesc: 'Controls dialogue typewriter speed',
      cfgSpeeds: { 1: 'Slow', 2: 'Normal', 3: 'Fast', 4: 'Instant' },
      cfgAutoDelay: 'Auto-Advance Delay',
      cfgAutoDelayVal: (s) => `${s}s`,
      cfgBoxOpacity: 'Dialogue Box Opacity',
      cfgBgmVol: 'BGM Volume',
      cfgSfxVol: 'SFX Volume',
      cfgMute: 'Mute All Audio',
      cfgMuteDesc: 'Pause all music and sound effects',
      cfgMutedBtn: 'Muted (Click to Unmute)',
      cfgUnmutedBtn: 'Audio On',
      cfgGuide: 'Historical TIPS Guide',
      cfgGuideDesc: 'Underline Republic-era references in dialogue (click for short note)',
      cfgGuideOn: 'On',
      cfgGuideOff: 'Off',
      cfgHints: 'Route Hints',
      cfgHintsDesc: 'Show affection/route hints on choices (recommended for replays)',
      cfgHintsOn: 'Shown',
      cfgHintsOff: 'Hidden',
      cfgPreview: 'Preview: Current dialogue box opacity.',
      cfgReset: 'Reset Defaults',
      slotChapter: (ch) => `Ch. ${ch}`,
      slotEnding: 'Ending',
    },
    ending: {
      badCategory: 'Comedic Strategic Retreat',
      goodCategory: 'True / Route Ending',
      statVengeance: (n) => `Vengeance ${n}`,
      statAffection: (surf, tru) => `Affection ${surf} / +${tru}`,
      statArchive: (u, t) => `Archives ${u}/${t}`,
      retreatBtn: 'Strategic Retreat (Previous Choice)',
      archiveBtn: 'Archives',
      titleBtn: 'Title Screen',
      storyBtn: 'IG Story Card',
      storyBusy: 'Rendering…',
      moreShareBtn: 'Share',
      copyBtn: 'Copy Result',
      copiedBtn: 'Copied',
      noticeShared: 'Opened system share sheet',
      noticeDownloaded: (f) => `Downloaded ${f} (9:16 IG Story)`,
      noticeCopyFail: 'Could not copy automatically — please copy the URL',
      shareText: ({ isBad, title, code, xuechi, unlocked, total, handle, url }) =>
        `I reached ${isBad ? 'a Strategic Retreat' : 'an Ending'} in Retake Your Heart! Whampoa Academy Romance: ${title} (${code})!\n“Avenge this humiliation.” count: ${xuechi} | Archives: ${unlocked}/${total}\nby ${handle}\n${url}`,
      cardHeader: 'WHAMPOA ATTENDANT OFFICE · REPORT',
      cardMainTitle: 'Retake Your Heart!',
      cardSubTitle: 'WHAMPOA ACADEMY ROMANCE',
      cardStatVengeance: 'Vengeance Count',
      cardStatVengeanceVal: (n) => `${n}×`,
      cardStatAffection: 'Surface / True',
      cardStatArchive: 'Archives',
    },
  },
};
