import { create } from 'zustand';
import { audioManager, type AmbienceKey } from '../audio/AudioManager';
import type { BackgroundId, BgmKey, CgId, PropKey } from '../data/assets';
import { buildDiaryEntry } from '../data/diaries';
import { INITIAL_NODE_ID, STORY_NODE_MAP } from '../data/script';
import { extractTipIdsFromText } from '../data/tips';
import { SCENE_TRANSITIONS, type SceneTransitionMeta } from '../data/transitions';
import { getUi, localizeTransition, type Locale } from '../i18n';
import {
  createInitialGameState,
  type CheckpointSnapshot,
  type ChoiceOption,
  type DiaryId,
  type EndingId,
  type GameState,
  type HistoryEntry,
  type SaveSlot,
  type SpritePlacement,
  type StateDelta,
  type StoryNode,
} from '../types/game';

const STORAGE_SAVES_KEY = 'whampoa_galgame_saves_v1';
const STORAGE_AUTOSAVE_KEY = 'whampoa_galgame_autosave_v1';
const STORAGE_ENDINGS_KEY = 'whampoa_galgame_endings_v1';
const STORAGE_CGS_KEY = 'whampoa_galgame_cgs_v1';
const STORAGE_TIPS_KEY = 'whampoa_galgame_tips_v1';
const STORAGE_CONFIG_KEY = 'whampoa_galgame_config_v1';
const STORAGE_LOCALE_KEY = 'whampoa_galgame_locale_v1';
const MAX_SLOTS = 6;

function syncDocumentLocale(locale: Locale) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.lang = locale;
  document.documentElement.lang = locale === 'en' ? 'en' : 'zh-Hant-TW';
  document.title = getUi(locale).pageTitle;
}

function loadInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-TW';
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'en' || paramLang === 'zh-TW') {
      localStorage.setItem(STORAGE_LOCALE_KEY, paramLang);
      syncDocumentLocale(paramLang);
      return paramLang;
    }
    const stored = localStorage.getItem(STORAGE_LOCALE_KEY);
    if (stored === 'en' || stored === 'zh-TW') {
      syncDocumentLocale(stored);
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  syncDocumentLocale('zh-TW');
  return 'zh-TW';
}

function persistLocale(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_LOCALE_KEY, locale);
  } catch {
    // ignore storage quota errors
  }
  syncDocumentLocale(locale);
}

export interface AutoSaveData extends Omit<SaveSlot, 'slot'> {
  history?: HistoryEntry[];
}

export type ActiveModal = null | 'menu' | 'save' | 'load' | 'log' | 'gallery' | 'config';
export type FlashKind = null | 'white' | 'gold' | 'holy';

export interface SceneTransitionState {
  phase: 'fade_in' | 'hold' | 'fade_out';
  meta: SceneTransitionMeta;
}

export interface VnConfig {
  textSpeed: 1 | 2 | 3 | 4; // 1=慢, 2=標準, 3=快, 4=瞬間
  autoDelay: number; // ms (1200–4000)
  boxOpacity: number; // 0.55–0.95
  bgmVolume: number; // 0–1
  sfxVolume: number; // 0–1
  muted: boolean;
  showHints: boolean; // 預設關閉：隱藏選項數值與路線劇透
  historyGuideEnabled: boolean; // 預設開啟：對話歷史典故導覽（TIPS）
}

export const DEFAULT_VN_CONFIG: VnConfig = {
  textSpeed: 2,
  autoDelay: 2200,
  boxOpacity: 0.84,
  bgmVolume: 0.45,
  sfxVolume: 0.65,
  muted: false,
  showHints: false,
  historyGuideEnabled: true,
};

function loadUnlockedTips(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_TIPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function persistUnlockedTips(tips: string[]) {
  try {
    localStorage.setItem(STORAGE_TIPS_KEY, JSON.stringify(tips));
  } catch {
    // ignore storage quota errors
  }
}

function loadUnlockedCgs(): CgId[] {
  try {
    const raw = localStorage.getItem(STORAGE_CGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CgId[]) : [];
  } catch {
    return [];
  }
}

function persistUnlockedCgs(cgs: CgId[]) {
  try {
    localStorage.setItem(STORAGE_CGS_KEY, JSON.stringify(cgs));
  } catch {
    // ignore storage quota errors
  }
}

function loadConfig(): VnConfig {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return { ...DEFAULT_VN_CONFIG };
    const parsed = JSON.parse(raw) as Partial<VnConfig>;
    return {
      textSpeed:
        parsed.textSpeed === 1 || parsed.textSpeed === 2 || parsed.textSpeed === 3 || parsed.textSpeed === 4
          ? parsed.textSpeed
          : DEFAULT_VN_CONFIG.textSpeed,
      autoDelay:
        typeof parsed.autoDelay === 'number'
          ? Math.max(1200, Math.min(4000, parsed.autoDelay))
          : DEFAULT_VN_CONFIG.autoDelay,
      boxOpacity:
        typeof parsed.boxOpacity === 'number'
          ? Math.max(0.55, Math.min(0.95, parsed.boxOpacity))
          : DEFAULT_VN_CONFIG.boxOpacity,
      bgmVolume:
        typeof parsed.bgmVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.bgmVolume))
          : DEFAULT_VN_CONFIG.bgmVolume,
      sfxVolume:
        typeof parsed.sfxVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.sfxVolume))
          : DEFAULT_VN_CONFIG.sfxVolume,
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : DEFAULT_VN_CONFIG.muted,
      showHints: typeof parsed.showHints === 'boolean' ? parsed.showHints : DEFAULT_VN_CONFIG.showHints,
      historyGuideEnabled:
        typeof parsed.historyGuideEnabled === 'boolean'
          ? parsed.historyGuideEnabled
          : DEFAULT_VN_CONFIG.historyGuideEnabled,
    };
  } catch {
    return { ...DEFAULT_VN_CONFIG };
  }
}

function persistConfig(config: VnConfig) {
  try {
    localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // ignore storage quota errors
  }
}

function loadUnlockedEndings(): EndingId[] {
  try {
    const raw = localStorage.getItem(STORAGE_ENDINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EndingId[]) : [];
  } catch {
    return [];
  }
}

function persistUnlockedEndings(endings: EndingId[]) {
  try {
    localStorage.setItem(STORAGE_ENDINGS_KEY, JSON.stringify(endings));
  } catch {
    // ignore storage quota errors
  }
}

function loadSaveSlots(): Array<SaveSlot | null> {
  const empty: Array<SaveSlot | null> = Array.from({ length: MAX_SLOTS }, () => null);
  try {
    const raw = localStorage.getItem(STORAGE_SAVES_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return empty;
    for (let i = 0; i < MAX_SLOTS; i++) {
      empty[i] = parsed[i] ?? null;
    }
    return empty;
  } catch {
    return empty;
  }
}

function persistSaveSlots(slots: Array<SaveSlot | null>) {
  try {
    localStorage.setItem(STORAGE_SAVES_KEY, JSON.stringify(slots));
  } catch {
    // ignore storage quota errors
  }
}

function loadAutoSave(): AutoSaveData | null {
  try {
    const raw = localStorage.getItem(STORAGE_AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AutoSaveData | null;
    if (!parsed || typeof parsed.nodeId !== 'string' || !STORY_NODE_MAP[parsed.nodeId]) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function persistAutoSave(data: AutoSaveData | null) {
  try {
    if (!data) {
      localStorage.removeItem(STORAGE_AUTOSAVE_KEY);
    } else {
      localStorage.setItem(STORAGE_AUTOSAVE_KEY, JSON.stringify(data));
    }
  } catch {
    // ignore storage quota errors
  }
}

function stripUnlocked(state: GameState): Omit<GameState, 'unlockedEndings'> {
  const { unlockedEndings: _, ...rest } = state;
  return {
    ...rest,
    flags: { ...rest.flags },
  };
}

function applyDelta(state: GameState, delta?: StateDelta): GameState {
  if (!delta) return state;
  return {
    ...state,
    surfaceAffection:
      delta.surfaceAffectionSet !== undefined
        ? delta.surfaceAffectionSet
        : state.surfaceAffection + (delta.surfaceAffection ?? 0),
    trueAffection: state.trueAffection + (delta.trueAffection ?? 0),
    affectionRevealed:
      delta.affectionRevealed !== undefined ? delta.affectionRevealed : state.affectionRevealed,
    xueliangAffection: state.xueliangAffection + (delta.xueliangAffection ?? 0),
    runzhiAffection: state.runzhiAffection + (delta.runzhiAffection ?? 0),
    yunongAffection: state.yunongAffection + (delta.yunongAffection ?? 0),
    meilingAffection: state.meilingAffection + (delta.meilingAffection ?? 0),
    xuechiCount: state.xuechiCount + (delta.xuechiCount ?? 0),
    suspicionLevel:
      delta.suspicionLevelSet !== undefined
        ? delta.suspicionLevelSet
        : Math.max(0, Math.min(100, state.suspicionLevel + (delta.suspicionLevel ?? 0))),
  };
}

export const NODE_CUTIN_MAP: Record<string, PropKey> = {
  // 第 1 章：紅燒牛肉麵（桌上實景 Mode A）
  ch1_05: 'prop_beef_noodle',
  ch1_06: 'prop_beef_noodle',
  ch1_07: 'prop_beef_noodle',
  ch1_08: 'prop_beef_noodle',
  ch1_09: 'prop_beef_noodle',
  ch1_10: 'prop_beef_noodle',
  ch1_choice_1: 'prop_beef_noodle',

  // 第 2 章：華清池黃銅鑰匙（單句特寫 Mode B）
  ch2_act2_03: 'prop_xian_keys',
  end_xueliang_02: 'prop_xian_keys',

  // 第 4 章：暗部特製昏睡紅茶（單句特寫 Mode B）
  ch4_02: 'prop_sleepy_tea',

  // 第 5 章與延安結局：毛氏紅燒肉（桌上實景 Mode A）
  ch5_04: 'prop_braised_pork',
  ch5_05: 'prop_braised_pork',
  end_runzhi_02: 'prop_braised_pork',
};

function resolveSceneAudio(
  node: StoryNode,
  activeBg: BackgroundId,
  tacticalActive: boolean,
  advantageActive: boolean
): { bgm: BgmKey; ambience: AmbienceKey } {
  const isFish = node.overlay === 'upstream_fish';
  let bgm: BgmKey = 'bgm_daily_comedy';
  if (node.isBadEndRetreat) {
    bgm = 'bgm_bad_end';
  } else if (node.diaryId === 'diary_ch4_yunong') {
    bgm = 'bgm_suspense_snow';
  } else if (node.diaryId) {
    bgm = 'bgm_stream_tender';
  } else if (tacticalActive || advantageActive) {
    bgm = 'bgm_tactical_march';
  } else if (
    activeBg === 'bg_huaqing_hallway_dawn' ||
    activeBg === 'bg_huaqing_rockery' ||
    activeBg === 'bg_tea_room' ||
    activeBg === 'bg_courtyard_midnight'
  ) {
    bgm = 'bgm_suspense_snow';
  } else if (
    activeBg === 'bg_diplomat_room' ||
    activeBg === 'bg_chongqing_cafe' ||
    activeBg === 'bg_chongqing_street_rain'
  ) {
    bgm = 'bgm_salon_jazz';
  } else if (
    activeBg === 'bg_mountain_stream' ||
    activeBg === 'bg_office_night' ||
    isFish ||
    (node.chapter === 0 && !node.isBadEndRetreat)
  ) {
    bgm = 'bgm_stream_tender';
  } else if (activeBg === 'bg_festival_day' || node.chapter === 5) {
    bgm = 'bgm_festival_lively';
  }

  let ambience: AmbienceKey = null;
  if (activeBg === 'bg_mountain_stream' || isFish) {
    ambience = 'sfx_stream_loop';
  } else if (activeBg === 'bg_chongqing_cafe' || activeBg === 'bg_chongqing_street_rain') {
    ambience = 'sfx_rain_loop';
  }
  return { bgm, ambience };
}

interface GameStore {
  screen: 'title' | 'playing';
  currentNodeId: string;
  state: GameState;
  activeBg: BackgroundId;
  activeCg: CgId | null;
  activeSprites: SpritePlacement[];
  tacticalActive: boolean;
  tacticalNotes: number[];
  activeCutIn: PropKey | null;
  activeBgm: BgmKey | null;
  activeAmbience: AmbienceKey;
  advantageActive: boolean;
  advantageGlitchShown: boolean;
  suspicionVisible: boolean;
  hudFlipping: boolean;
  shaking: boolean;
  statueShaking: boolean;
  fireworksActive: boolean;
  flash: FlashKind;
  activeDiaryId: DiaryId | null;
  activeEndingId: EndingId | null;
  activeModal: ActiveModal;
  sceneTransition: SceneTransitionState | null;
  toast: string | null;
  history: HistoryEntry[];
  lastChoiceCheckpoint: CheckpointSnapshot | null;
  saveSlots: Array<SaveSlot | null>;
  autoSave: AutoSaveData | null;
  unlockedCgs: CgId[];
  unlockedTips: string[];
  locale: Locale;
  config: VnConfig;
  autoMode: boolean;
  skipMode: boolean;
  uiHidden: boolean;

  // Actions
  startNewGame: () => void;
  continueGame: () => void;
  jumpToChapter: (chapter: 1 | 2 | 3 | 4 | 5) => void;
  jumpToNode: (nodeId: string) => void;
  goToTitle: () => void;
  enterNode: (
    nodeId: string,
    opts?: { recordHistory?: boolean; skipTransition?: boolean }
  ) => void;
  skipSceneTransition: () => void;
  advance: () => void;
  choose: (option: ChoiceOption) => void;
  rollback: () => void;
  retreatFromBadEnd: () => void;
  closeDiary: () => void;
  completeUpstreamFish: (watchedFull: boolean) => void;
  openModal: (modal: ActiveModal) => void;
  closeModal: () => void;
  saveToSlot: (slotIndex: number) => void;
  loadFromSlot: (slotIndex: number) => void;
  toggleUiHidden: () => void;
  toggleAutoMode: () => void;
  toggleSkipMode: () => void;
  stopAutoAndSkip: () => void;
  updateConfig: (patch: Partial<VnConfig>) => void;
  resetConfig: () => void;
  setLocale: (locale: Locale) => void;
  dismissToast: () => void;
}

let shakeTimer: number | undefined;
let flashTimer: number | undefined;
let flipTimer: number | undefined;
let fireworksTimer: number | undefined;
let toastTimer: number | undefined;
let transitionTimer: number | undefined;
let pendingTransition: {
  nodeId: string;
  recordHistory: boolean;
  meta: SceneTransitionMeta;
} | null = null;
let pendingAudio: { bgm: BgmKey; ambience: AmbienceKey } | null = null;

const CHAPTER_JUMP_PRESETS: Record<
  1 | 2 | 3 | 4 | 5,
  { nodeId: string; bg: BackgroundId; state: Partial<Omit<GameState, 'unlockedEndings'>> }
> = {
  1: {
    nodeId: 'ch1_intro_01',
    bg: 'bg_noodle_shop',
    state: {},
  },
  2: {
    nodeId: 'ch2_01',
    bg: 'bg_huaqing_banquet',
    state: {
      surfaceAffection: -25,
      trueAffection: 45,
      affectionRevealed: true,
      xuechiCount: 3,
      flags: { ch1_noodleChoice: 'rebel' },
    },
  },
  3: {
    nodeId: 'ch3_01',
    bg: 'bg_diplomat_room',
    state: {
      surfaceAffection: -20,
      trueAffection: 60,
      affectionRevealed: true,
      xueliangAffection: 20,
      meilingAffection: 15,
      xuechiCount: 5,
      flags: {
        ch1_noodleChoice: 'rebel',
        ch2_dinnerChoice: 'obey',
        ch2_xianChoice: 'protect_jieshi',
      },
    },
  },
  4: {
    nodeId: 'ch4_01',
    bg: 'bg_tea_room',
    state: {
      surfaceAffection: -10,
      trueAffection: 70,
      affectionRevealed: true,
      xueliangAffection: 20,
      meilingAffection: 20,
      runzhiAffection: 15,
      xuechiCount: 6,
      suspicionLevel: 35,
      flags: {
        ch1_noodleChoice: 'rebel',
        ch2_dinnerChoice: 'obey',
        ch2_xianChoice: 'protect_jieshi',
        ch3_training: 'smile',
        ch3_cakeChoice: 'split_jieshi',
      },
    },
  },
  5: {
    nodeId: 'ch5_01',
    bg: 'bg_festival_day',
    state: {
      surfaceAffection: 0,
      trueAffection: 85,
      affectionRevealed: true,
      xueliangAffection: 25,
      meilingAffection: 25,
      runzhiAffection: 20,
      yunongAffection: 20,
      xuechiCount: 8,
      flags: {
        ch1_noodleChoice: 'rebel',
        ch2_dinnerChoice: 'obey',
        ch2_xianChoice: 'protect_jieshi',
        ch3_training: 'smile',
        ch3_cakeChoice: 'split_jieshi',
        ch4_teaChoice: 'drink_care',
        ch4_fishChoice: 'watch_30s',
      },
    },
  },
};

function clearTransitionTimers() {
  window.clearTimeout(transitionTimer);
  transitionTimer = undefined;
  pendingTransition = null;
  pendingAudio = null;
}

export const useGameStore = create<GameStore>((set, get) => {
  const showToast = (message: string) => {
    window.clearTimeout(toastTimer);
    set({ toast: message });
    toastTimer = window.setTimeout(() => {
      set({ toast: null });
    }, 2600);
  };

  const saveAutoProgress = () => {
    const s = get();
    const node = STORY_NODE_MAP[s.currentNodeId];
    if (!node || node.endingId) return;
    const rawText = node.text ?? '';
    const data: AutoSaveData = {
      savedAt: new Date().toLocaleString('zh-TW', { hour12: false }),
      chapter: node.chapter ?? 1,
      sceneTitle: node.sceneTitle ?? '未知場景',
      previewText: rawText.length > 48 ? `${rawText.slice(0, 48)}…` : rawText,
      nodeId: s.currentNodeId,
      state: stripUnlocked(s.state),
      activeBg: s.activeBg,
      activeCg: s.activeCg,
      activeSprites: s.activeSprites.map((sp) => ({ ...sp })),
      tacticalActive: s.tacticalActive,
      tacticalNotes: [...s.tacticalNotes],
      activeCutIn: s.activeCutIn,
      activeBgm: s.activeBgm,
      activeAmbience: s.activeAmbience,
      advantageActive: s.advantageActive,
      suspicionVisible: s.suspicionVisible,
      lastChoiceCheckpoint: s.lastChoiceCheckpoint,
      history: s.history.slice(-25),
    };
    persistAutoSave(data);
    set({ autoSave: data });
  };

  const triggerEffects = (node: StoryNode, current: GameStore) => {
    const patch: Partial<GameStore> = {};
    if (!node.effects?.length) return patch;

    for (const fx of node.effects) {
      switch (fx) {
        case 'tactical_start':
          patch.tacticalActive = true;
          patch.tacticalNotes = [];
          break;
        case 'tactical_end':
          patch.tacticalActive = false;
          patch.tacticalNotes = [];
          break;
        case 'tactical_note_1':
          patch.tacticalNotes = [...new Set([...(patch.tacticalNotes ?? current.tacticalNotes), 1])];
          audioManager.playSfx('sfx_paper_rip', 0.8);
          break;
        case 'tactical_note_19':
          patch.tacticalNotes = [...new Set([...(patch.tacticalNotes ?? current.tacticalNotes), 19])];
          audioManager.playSfx('sfx_paper_rip', 0.8);
          break;
        case 'tactical_note_810':
          patch.tacticalNotes = [...new Set([...(patch.tacticalNotes ?? current.tacticalNotes), 810])];
          audioManager.playSfx('sfx_paper_rip', 0.8);
          break;
        case 'advantage_on':
          patch.advantageActive = true;
          audioManager.playSfx('sfx_advantage_fanfare', 0.75);
          break;
        case 'advantage_glitch':
          patch.advantageActive = true;
          patch.advantageGlitchShown = true;
          break;
        case 'advantage_off':
          patch.advantageActive = false;
          patch.advantageGlitchShown = false;
          break;
        case 'suspicion_show':
          patch.suspicionVisible = true;
          break;
        case 'suspicion_hide':
          patch.suspicionVisible = false;
          break;
        case 'flip_hud':
          patch.hudFlipping = true;
          audioManager.playSfx('sfx_card_flip', 0.85);
          window.clearTimeout(flipTimer);
          flipTimer = window.setTimeout(() => set({ hudFlipping: false }), 900);
          break;
        case 'shake':
          patch.shaking = true;
          audioManager.playSfx('sfx_ruler_slam', 0.78);
          window.clearTimeout(shakeTimer);
          shakeTimer = window.setTimeout(() => set({ shaking: false }), 450);
          break;
        case 'statue_shake':
          patch.statueShaking = true;
          audioManager.playSfx('sfx_statue_rumble', 0.85);
          window.clearTimeout(shakeTimer);
          shakeTimer = window.setTimeout(() => set({ statueShaking: false }), 1250);
          break;
        case 'flash_white':
          patch.flash = 'white';
          window.clearTimeout(flashTimer);
          flashTimer = window.setTimeout(() => set({ flash: null }), 680);
          break;
        case 'camera_flash':
          patch.flash = 'white';
          audioManager.playSfx('sfx_camera_shutter', 0.85);
          window.clearTimeout(flashTimer);
          flashTimer = window.setTimeout(() => set({ flash: null }), 680);
          break;
        case 'flash_gold':
          patch.flash = 'gold';
          window.clearTimeout(flashTimer);
          flashTimer = window.setTimeout(() => set({ flash: null }), 680);
          break;
        case 'holy_light':
          patch.flash = 'holy';
          audioManager.playSfx('sfx_advantage_fanfare', 0.65);
          window.clearTimeout(flashTimer);
          flashTimer = window.setTimeout(() => set({ flash: null }), 1450);
          break;
        case 'fireworks':
          patch.fireworksActive = true;
          audioManager.playSfx('sfx_fireworks', 0.75);
          window.clearTimeout(fireworksTimer);
          fireworksTimer = window.setTimeout(() => set({ fireworksActive: false }), 5500);
          break;
      }
    }
    return patch;
  };

  const commitNode = (
    nodeId: string,
    opts?: { recordHistory?: boolean; suppressAudio?: boolean }
  ): { bgm: BgmKey; ambience: AmbienceKey } | null => {
    const node = STORY_NODE_MAP[nodeId];
    if (!node) {
      showToast(`找不到劇本節點：${nodeId}`);
      return null;
    }

    const prev = get();
    const recordHistory = opts?.recordHistory !== false;

    // Snapshot previous state for rollback (戰略轉進)
    let nextHistory = prev.history;
    if (recordHistory) {
      const prevNode = STORY_NODE_MAP[prev.currentNodeId];
      if (prevNode) {
        nextHistory = [
          ...prev.history.slice(-120),
          {
            nodeId: prevNode.id,
            speaker: prevNode.speaker,
            speakerId: prevNode.speakerId,
            text: prevNode.text,
            isNarration: prevNode.isNarration,
            chapter: prevNode.chapter,
            sceneTitle: prevNode.sceneTitle,
            snapshot: {
              nodeId: prev.currentNodeId,
              state: stripUnlocked(prev.state),
              activeBg: prev.activeBg,
              activeCg: prev.activeCg,
              activeSprites: prev.activeSprites.map((s) => ({ ...s })),
              tacticalActive: prev.tacticalActive,
              tacticalNotes: [...prev.tacticalNotes],
              activeCutIn: prev.activeCutIn,
              activeBgm: prev.activeBgm,
              activeAmbience: prev.activeAmbience,
              advantageActive: prev.advantageActive,
              suspicionVisible: prev.suspicionVisible,
            },
          },
        ];
      }
    }

    let nextState = applyDelta(prev.state, node.delta);
    if (node.setFlags) {
      nextState = {
        ...nextState,
        flags: { ...nextState.flags, ...node.setFlags },
      };
    }

    const nextBg = node.bg ?? prev.activeBg;
    const nextCg = node.cg === undefined ? prev.activeCg : node.cg;
    const nextSprites = node.sprites === undefined ? prev.activeSprites : node.sprites;

    const fxPatch = triggerEffects(node, prev);
    const nextTacticalActive = fxPatch.tacticalActive ?? prev.tacticalActive;
    const nextTacticalNotes = fxPatch.tacticalNotes ?? prev.tacticalNotes;
    const nextAdvantageActive = fxPatch.advantageActive ?? prev.advantageActive;
    const nextCutIn = NODE_CUTIN_MAP[node.id] ?? null;
    const nextAudio = resolveSceneAudio(node, nextBg, nextTacticalActive, nextAdvantageActive);

    let nextCheckpoint = prev.lastChoiceCheckpoint;
    if (node.isChoiceCheckpoint) {
      nextCheckpoint = {
        nodeId: node.id,
        state: stripUnlocked(nextState),
        activeBg: nextBg,
        activeCg: nextCg,
        activeSprites: nextSprites.map((s) => ({ ...s })),
        tacticalActive: nextTacticalActive,
        tacticalNotes: [...nextTacticalNotes],
        activeCutIn: nextCutIn,
        activeBgm: nextAudio.bgm,
        activeAmbience: nextAudio.ambience,
        advantageActive: nextAdvantageActive,
        suspicionVisible: fxPatch.suspicionVisible ?? prev.suspicionVisible,
      };
    }

    // Unlock ending if present
    let nextEndingId: EndingId | null = null;
    if (node.endingId) {
      nextEndingId = node.endingId;
      if (!nextState.unlockedEndings.includes(node.endingId)) {
        const updated = [...nextState.unlockedEndings, node.endingId];
        nextState = { ...nextState, unlockedEndings: updated };
        persistUnlockedEndings(updated);
      }
    }

    // Unlock CG if present
    let nextUnlockedCgs = prev.unlockedCgs;
    if (nextCg && !nextUnlockedCgs.includes(nextCg)) {
      nextUnlockedCgs = [...nextUnlockedCgs, nextCg];
      persistUnlockedCgs(nextUnlockedCgs);
    }

    // Unlock historical TIPS encountered in this node
    const seenTipIds = [
      ...extractTipIdsFromText(node.text),
      ...(node.choices ? node.choices.flatMap((c) => extractTipIdsFromText(c.label)) : []),
    ];
    let nextUnlockedTips = prev.unlockedTips;
    if (seenTipIds.length > 0) {
      const merged = new Set(prev.unlockedTips);
      let changed = false;
      for (const tid of seenTipIds) {
        if (!merged.has(tid)) {
          merged.add(tid);
          changed = true;
        }
      }
      if (changed) {
        nextUnlockedTips = Array.from(merged);
        persistUnlockedTips(nextUnlockedTips);
      }
    }

    // Stop auto/skip on interactive interrupts
    const shouldStopPlayback = Boolean(
      node.choices?.length || node.diaryId || node.endingId || node.overlay === 'upstream_fish'
    );

    set({
      ...fxPatch,
      currentNodeId: node.id,
      state: nextState,
      activeBg: nextBg,
      activeCg: nextCg,
      activeSprites: nextSprites,
      activeCutIn: nextCutIn,
      activeBgm: nextAudio.bgm,
      activeAmbience: nextAudio.ambience,
      history: nextHistory,
      lastChoiceCheckpoint: nextCheckpoint,
      activeEndingId: nextEndingId,
      activeDiaryId: node.diaryId ?? null,
      unlockedCgs: nextUnlockedCgs,
      unlockedTips: nextUnlockedTips,
      autoMode: shouldStopPlayback ? false : prev.autoMode,
      skipMode: shouldStopPlayback ? false : prev.skipMode,
      uiHidden: false,
    });

    if (!opts?.suppressAudio) {
      audioManager.playBgm(nextAudio.bgm);
      audioManager.playAmbience(nextAudio.ambience);
    }
    saveAutoProgress();

    if (node.toast) {
      showToast(node.toast);
    }

    // Contextual prop SFX cues
    if (node.id === 'ch2_act2_03' || node.id === 'ch2_act3_06' || node.id === 'ch2_end_04') {
      audioManager.playSfx('sfx_keys_jingle', 0.8);
    } else if (node.id === 'ch4_02' || node.id === 'ch4_1a_01') {
      audioManager.playSfx('sfx_teacup_clink', 0.85);
    } else if (node.id === 'ch4_act2_05' || node.id === 'ch4_3_camera') {
      audioManager.playSfx('sfx_camera_shutter', 0.8);
    }

    return nextAudio;
  };

  const initialLocale = loadInitialLocale();
  const initialConfig = loadConfig();
  audioManager.setVolumes({
    bgmVolume: initialConfig.bgmVolume,
    sfxVolume: initialConfig.sfxVolume,
    muted: initialConfig.muted,
  });

  return {
    screen: 'title',
    currentNodeId: INITIAL_NODE_ID,
    state: createInitialGameState(loadUnlockedEndings()),
    activeBg: 'bg_noodle_shop',
    activeCg: null,
    activeSprites: [],
    tacticalActive: false,
    tacticalNotes: [],
    activeCutIn: null,
    activeBgm: 'bgm_title',
    activeAmbience: null,
    advantageActive: false,
    advantageGlitchShown: false,
    suspicionVisible: false,
    hudFlipping: false,
    shaking: false,
    statueShaking: false,
    fireworksActive: false,
    flash: null,
    activeDiaryId: null,
    activeEndingId: null,
    activeModal: null,
    sceneTransition: null,
    toast: null,
    history: [],
    lastChoiceCheckpoint: null,
    saveSlots: loadSaveSlots(),
    autoSave: loadAutoSave(),
    unlockedCgs: loadUnlockedCgs(),
    unlockedTips: loadUnlockedTips(),
    locale: initialLocale,
    config: initialConfig,
    autoMode: false,
    skipMode: false,
    uiHidden: false,

    startNewGame: () => {
      clearTransitionTimers();
      persistAutoSave(null);
      const unlocked = loadUnlockedEndings();
      set({
        screen: 'playing',
        currentNodeId: INITIAL_NODE_ID,
        state: createInitialGameState(unlocked),
        activeBg: 'bg_noodle_shop',
        activeCg: null,
        activeSprites: [],
        tacticalActive: false,
        tacticalNotes: [],
        activeCutIn: null,
        activeBgm: null,
        activeAmbience: null,
        advantageActive: false,
        advantageGlitchShown: false,
        suspicionVisible: false,
        hudFlipping: false,
        shaking: false,
        statueShaking: false,
        fireworksActive: false,
        flash: null,
        activeDiaryId: null,
        activeEndingId: null,
        activeModal: null,
        sceneTransition: null,
        history: [],
        lastChoiceCheckpoint: null,
        autoSave: null,
        autoMode: false,
        skipMode: false,
        uiHidden: false,
      });
      get().enterNode(INITIAL_NODE_ID, { recordHistory: false });
    },

    continueGame: () => {
      clearTransitionTimers();
      const s = get();
      const auto = s.autoSave;
      if (!auto || !STORY_NODE_MAP[auto.nodeId]) {
        s.startNewGame();
        return;
      }
      const loadedNode = STORY_NODE_MAP[auto.nodeId];
      const fallbackAudio = loadedNode
        ? resolveSceneAudio(loadedNode, auto.activeBg, auto.tacticalActive, auto.advantageActive)
        : { bgm: 'bgm_daily_comedy' as BgmKey, ambience: null as AmbienceKey };
      const restoredBgm = auto.activeBgm ?? fallbackAudio.bgm;
      const restoredAmb = auto.activeAmbience ?? fallbackAudio.ambience;
      set({
        screen: 'playing',
        currentNodeId: auto.nodeId,
        state: {
          ...auto.state,
          flags: { ...auto.state.flags },
          unlockedEndings: s.state.unlockedEndings,
        },
        activeBg: auto.activeBg,
        activeCg: auto.activeCg,
        activeSprites: auto.activeSprites.map((sp) => ({ ...sp })),
        tacticalActive: auto.tacticalActive,
        tacticalNotes: [...(auto.tacticalNotes ?? [])],
        activeCutIn: auto.activeCutIn ?? NODE_CUTIN_MAP[auto.nodeId] ?? null,
        activeBgm: restoredBgm,
        activeAmbience: restoredAmb,
        advantageActive: auto.advantageActive,
        suspicionVisible: auto.suspicionVisible,
        lastChoiceCheckpoint: auto.lastChoiceCheckpoint,
        history: auto.history ? [...auto.history] : [],
        activeDiaryId: null,
        activeEndingId: null,
        activeModal: null,
        sceneTransition: null,
        autoMode: false,
        skipMode: false,
        uiHidden: false,
      });
      audioManager.playBgm(restoredBgm);
      audioManager.playAmbience(restoredAmb);
      showToast('已接續上次自動存檔進度！');
    },

    jumpToNode: (nodeId) => {
      const node = STORY_NODE_MAP[nodeId];
      if (!node) {
        showToast(`找不到劇本節點：${nodeId}`);
        return;
      }
      clearTransitionTimers();
      const clampedCh = Math.max(1, Math.min(5, node.chapter || 1)) as 1 | 2 | 3 | 4 | 5;
      const preset = CHAPTER_JUMP_PRESETS[clampedCh];
      const baseState = createInitialGameState(get().state.unlockedEndings);
      const mergedState: GameState = {
        ...baseState,
        ...preset.state,
        flags: {
          ...baseState.flags,
          ...(preset.state.flags ?? {}),
        },
        unlockedEndings: baseState.unlockedEndings,
      };
      set({
        screen: 'playing',
        currentNodeId: node.id,
        state: mergedState,
        activeBg: node.bg ?? preset.bg,
        activeCg: null,
        activeSprites: [],
        tacticalActive: false,
        tacticalNotes: [],
        activeCutIn: null,
        activeBgm: null,
        activeAmbience: null,
        advantageActive: false,
        advantageGlitchShown: false,
        suspicionVisible: node.chapter === 4,
        hudFlipping: false,
        shaking: false,
        statueShaking: false,
        fireworksActive: false,
        flash: null,
        activeDiaryId: null,
        activeEndingId: null,
        activeModal: null,
        sceneTransition: null,
        history: [],
        lastChoiceCheckpoint: null,
        autoMode: false,
        skipMode: false,
        uiHidden: false,
      });
      get().enterNode(node.id, { recordHistory: false, skipTransition: true });
    },

    jumpToChapter: (chapter) => {
      const preset = CHAPTER_JUMP_PRESETS[chapter];
      if (!preset) return;
      get().jumpToNode(preset.nodeId);
    },

    goToTitle: () => {
      if (get().screen === 'playing') {
        saveAutoProgress();
      }
      clearTransitionTimers();
      set({
        screen: 'title',
        activeModal: null,
        activeDiaryId: null,
        activeEndingId: null,
        sceneTransition: null,
        tacticalActive: false,
        tacticalNotes: [],
        activeCutIn: null,
        activeBgm: 'bgm_title',
        activeAmbience: null,
        advantageActive: false,
        suspicionVisible: false,
        autoMode: false,
        skipMode: false,
        uiHidden: false,
      });
      audioManager.playBgm('bgm_title');
      audioManager.playAmbience(null);
    },

    enterNode: (nodeId, opts) => {
      const node = STORY_NODE_MAP[nodeId];
      if (!node) {
        showToast(`找不到劇本節點：${nodeId}`);
        return;
      }

      const meta = SCENE_TRANSITIONS[nodeId]
        ? localizeTransition(nodeId, get().locale)
        : undefined;
      if (meta && !opts?.skipTransition && !get().skipMode) {
        clearTransitionTimers();
        const recordHistory = opts?.recordHistory !== false;
        pendingTransition = { nodeId, recordHistory, meta };
        set({
          sceneTransition: { phase: 'fade_in', meta },
          autoMode: false,
          uiHidden: false,
        });
        audioManager.fadeOutAll(520);

        transitionTimer = window.setTimeout(() => {
          const audio = commitNode(nodeId, { recordHistory, suppressAudio: true });
          pendingTransition = null;
          pendingAudio = audio;
          transitionTimer = undefined;
          set({ sceneTransition: { phase: 'hold', meta } });
        }, 520);
        return;
      }

      commitNode(nodeId, opts);
    },

    skipSceneTransition: () => {
      const st = get().sceneTransition;
      if (!st || st.phase === 'fade_out') return;

      window.clearTimeout(transitionTimer);
      transitionTimer = undefined;

      if (pendingTransition) {
        const pt = pendingTransition;
        pendingTransition = null;
        pendingAudio = commitNode(pt.nodeId, {
          recordHistory: pt.recordHistory,
          suppressAudio: true,
        });
      }

      if (pendingAudio) {
        audioManager.playBgmFadeIn(pendingAudio.bgm, 580);
        audioManager.playAmbience(pendingAudio.ambience);
      }

      set({ sceneTransition: { phase: 'fade_out', meta: st.meta } });

      transitionTimer = window.setTimeout(() => {
        pendingAudio = null;
        transitionTimer = undefined;
        set({ sceneTransition: null });
      }, 550);
    },

    advance: () => {
      const s = get();
      if (s.screen !== 'playing' || s.activeModal || s.activeDiaryId || s.activeEndingId || s.sceneTransition) return;
      if (s.uiHidden) {
        set({ uiHidden: false });
        return;
      }
      const node = STORY_NODE_MAP[s.currentNodeId];
      if (!node) return;
      if (node.overlay === 'upstream_fish') return;
      if (node.choices?.length) return;
      if (node.next) {
        s.enterNode(node.next);
      }
    },

    choose: (option) => {
      const s = get();
      let nextState = applyDelta(s.state, option.delta);
      if (option.setFlags) {
        nextState = {
          ...nextState,
          flags: { ...nextState.flags, ...option.setFlags },
        };
      }
      set({ state: nextState });
      if (option.toast) {
        showToast(option.toast);
      }
      s.enterNode(option.next);
    },

    rollback: () => {
      clearTransitionTimers();
      const s = get();
      if (s.history.length === 0) {
        showToast('已位於防線最前端，無法再戰略轉進。');
        return;
      }
      const last = s.history[s.history.length - 1];
      const restoredBgm = last.snapshot.activeBgm ?? 'bgm_daily_comedy';
      const restoredAmb = last.snapshot.activeAmbience ?? null;
      set({
        currentNodeId: last.snapshot.nodeId,
        state: {
          ...last.snapshot.state,
          flags: { ...last.snapshot.state.flags },
          unlockedEndings: s.state.unlockedEndings,
        },
        activeBg: last.snapshot.activeBg,
        activeCg: last.snapshot.activeCg,
        activeSprites: last.snapshot.activeSprites.map((sp) => ({ ...sp })),
        tacticalActive: last.snapshot.tacticalActive,
        tacticalNotes: [...(last.snapshot.tacticalNotes ?? [])],
        activeCutIn: last.snapshot.activeCutIn ?? null,
        activeBgm: restoredBgm,
        activeAmbience: restoredAmb,
        advantageActive: last.snapshot.advantageActive,
        suspicionVisible: last.snapshot.suspicionVisible,
        activeDiaryId: null,
        activeEndingId: null,
        sceneTransition: null,
        history: s.history.slice(0, -1),
      });
      audioManager.playBgm(restoredBgm);
      audioManager.playAmbience(restoredAmb);
      saveAutoProgress();
      showToast('戰略轉進完成！已退回上一回合。');
    },

    retreatFromBadEnd: () => {
      clearTransitionTimers();
      const s = get();
      const cp = s.lastChoiceCheckpoint;
      if (!cp) {
        set({ activeEndingId: null, sceneTransition: null });
        s.rollback();
        return;
      }
      const restoredBgm = cp.activeBgm ?? 'bgm_daily_comedy';
      const restoredAmb = cp.activeAmbience ?? null;
      set({
        currentNodeId: cp.nodeId,
        state: {
          ...cp.state,
          flags: { ...cp.state.flags },
          unlockedEndings: s.state.unlockedEndings,
        },
        activeBg: cp.activeBg,
        activeCg: cp.activeCg,
        activeSprites: cp.activeSprites.map((sp) => ({ ...sp })),
        tacticalActive: cp.tacticalActive,
        tacticalNotes: [...(cp.tacticalNotes ?? [])],
        activeCutIn: cp.activeCutIn ?? null,
        activeBgm: restoredBgm,
        activeAmbience: restoredAmb,
        advantageActive: cp.advantageActive,
        suspicionVisible: cp.suspicionVisible,
        activeEndingId: null,
        activeDiaryId: null,
        sceneTransition: null,
      });
      audioManager.playBgm(restoredBgm);
      audioManager.playAmbience(restoredAmb);
      saveAutoProgress();
      showToast('已自動「戰略轉進」回到上一個選項前！');
    },

    closeDiary: () => {
      const s = get();
      if (!s.activeDiaryId) return;
      const entry = buildDiaryEntry(s.activeDiaryId, s.state.flags);
      const nextXuechi = s.state.xuechiCount + entry.xuechiDelta;
      const node = STORY_NODE_MAP[s.currentNodeId];
      set({
        activeDiaryId: null,
        state: {
          ...s.state,
          xuechiCount: nextXuechi,
        },
      });
      if (node?.next) {
        get().enterNode(node.next);
      }
    },

    completeUpstreamFish: (watchedFull) => {
      if (watchedFull) {
        get().enterNode('ch4_2a_01');
      } else {
        get().enterNode('ch4_2b_01');
      }
    },

    openModal: (modal) =>
      set((s) => ({
        activeModal: modal,
        autoMode: modal ? false : s.autoMode,
        skipMode: modal ? false : s.skipMode,
      })),
    closeModal: () => set({ activeModal: null }),

    saveToSlot: (slotIndex) => {
      const s = get();
      const node = STORY_NODE_MAP[s.currentNodeId];
      const rawText = node?.text ?? '';
      const slot: SaveSlot = {
        slot: slotIndex,
        savedAt: new Date().toLocaleString('zh-TW', { hour12: false }),
        chapter: node?.chapter ?? 1,
        sceneTitle: node?.sceneTitle ?? '未知場景',
        previewText: rawText.length > 48 ? `${rawText.slice(0, 48)}…` : rawText,
        nodeId: s.currentNodeId,
        state: stripUnlocked(s.state),
        activeBg: s.activeBg,
        activeCg: s.activeCg,
        activeSprites: s.activeSprites.map((sp) => ({ ...sp })),
        tacticalActive: s.tacticalActive,
        tacticalNotes: [...s.tacticalNotes],
        activeCutIn: s.activeCutIn,
        activeBgm: s.activeBgm,
        activeAmbience: s.activeAmbience,
        advantageActive: s.advantageActive,
        suspicionVisible: s.suspicionVisible,
        lastChoiceCheckpoint: s.lastChoiceCheckpoint,
      };
      const updated = [...s.saveSlots];
      updated[slotIndex] = slot;
      persistSaveSlots(updated);
      set({ saveSlots: updated, activeModal: null });
      showToast(`防線已建立於第 ${slotIndex + 1} 號陣地！`);
    },

    loadFromSlot: (slotIndex) => {
      clearTransitionTimers();
      const s = get();
      const slot = s.saveSlots[slotIndex];
      if (!slot) return;
      const loadedNode = STORY_NODE_MAP[slot.nodeId];
      const fallbackAudio = loadedNode
        ? resolveSceneAudio(loadedNode, slot.activeBg, slot.tacticalActive, slot.advantageActive)
        : { bgm: 'bgm_daily_comedy' as BgmKey, ambience: null as AmbienceKey };
      const restoredBgm = slot.activeBgm ?? fallbackAudio.bgm;
      const restoredAmb = slot.activeAmbience ?? fallbackAudio.ambience;
      set({
        screen: 'playing',
        currentNodeId: slot.nodeId,
        state: {
          ...slot.state,
          flags: { ...slot.state.flags },
          unlockedEndings: s.state.unlockedEndings,
        },
        activeBg: slot.activeBg,
        activeCg: slot.activeCg,
        activeSprites: slot.activeSprites.map((sp) => ({ ...sp })),
        tacticalActive: slot.tacticalActive,
        tacticalNotes: [...(slot.tacticalNotes ?? [])],
        activeCutIn: slot.activeCutIn ?? NODE_CUTIN_MAP[slot.nodeId] ?? null,
        activeBgm: restoredBgm,
        activeAmbience: restoredAmb,
        advantageActive: slot.advantageActive,
        suspicionVisible: slot.suspicionVisible,
        lastChoiceCheckpoint: slot.lastChoiceCheckpoint,
        activeDiaryId: null,
        activeEndingId: null,
        activeModal: null,
        sceneTransition: null,
        uiHidden: false,
      });
      audioManager.playBgm(restoredBgm);
      audioManager.playAmbience(restoredAmb);
      saveAutoProgress();
      showToast(`已重整第 ${slotIndex + 1} 號陣容！`);
    },

    toggleUiHidden: () =>
      set((s) => ({
        uiHidden: !s.uiHidden,
        autoMode: !s.uiHidden ? false : s.autoMode,
        skipMode: !s.uiHidden ? false : s.skipMode,
      })),
    toggleAutoMode: () =>
      set((s) => ({
        autoMode: !s.autoMode,
        skipMode: false,
      })),
    toggleSkipMode: () =>
      set((s) => ({
        skipMode: !s.skipMode,
        autoMode: false,
      })),
    stopAutoAndSkip: () => set({ autoMode: false, skipMode: false }),
    updateConfig: (patch) =>
      set((s) => {
        const next = { ...s.config, ...patch };
        persistConfig(next);
        audioManager.setVolumes({
          bgmVolume: next.bgmVolume,
          sfxVolume: next.sfxVolume,
          muted: next.muted,
        });
        return { config: next };
      }),
    resetConfig: () => {
      const next = { ...DEFAULT_VN_CONFIG };
      persistConfig(next);
      audioManager.setVolumes({
        bgmVolume: next.bgmVolume,
        sfxVolume: next.sfxVolume,
        muted: next.muted,
      });
      set({ config: next });
    },
    setLocale: (locale) => {
      persistLocale(locale);
      set({ locale });
    },
    dismissToast: () => set({ toast: null }),
  };
});
