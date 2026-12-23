import type { BackgroundId, BgmKey, CgId, CharacterId, PropKey, SpriteKey } from '../data/assets';
import type { AmbienceKey } from '../audio/AudioManager';

export type EndingId =
  | 'true_end_jieshi'
  | 'end_xueliang'
  | 'end_runzhi'
  | 'end_yunong'
  | 'end_meiling'
  | 'secret_end_05_retreat'
  | 'bad_end_01_map'
  | 'secret_end_02_50years'
  | 'bad_end_03_peace'
  | 'bad_end_04_spy';

export type DiaryId =
  | 'diary_ch1'
  | 'diary_ch2'
  | 'diary_ch3'
  | 'diary_ch4_yunong'
  | 'diary_ch4_jieshi'
  | 'diary_final_jieshi';

export interface GameFlags {
  ch1_noodleChoice?: 'obey' | 'rebel';
  ch2_dinnerChoice?: 'obey' | 'eat_wagyu';
  ch2_xianChoice?: 'protect_jieshi' | 'sign_xueliang';
  ch3_training?: 'smile' | 'anti_guerrilla';
  ch3_cakeChoice?: 'split_jieshi' | 'poem_runzhi';
  ch4_teaChoice?: 'drink_care' | 'run_away';
  ch4_fishChoice?: 'watch_30s' | 'biology_roast';
}

export interface GameState {
  // 雙重好感度系統
  surfaceAffection: number; // 表面好感度（HUD 預設顯示，常跌到負數）
  trueAffection: number; // 介石醬真實好感度（看日記時翻轉揭露）
  affectionRevealed: boolean; // HUD 是否已翻轉顯示真實數值

  // 各角色好感度與特殊計數
  xueliangAffection: number; // 少帥學良
  runzhiAffection: number; // 毛潤之
  yunongAffection: number; // 雨農（戴笠）
  meilingAffection: number; // 美齡學姊
  xuechiCount: number; // 日記「雪恥」累計次數
  suspicionLevel: number; // 第 4 章雨農「匪諜嫌疑度」

  // 關鍵分支旗標（影響日記內容與路線）
  flags: GameFlags;

  // 已解鎖結局 ID（持久化至 localStorage）
  unlockedEndings: EndingId[];
}

export interface StateDelta {
  surfaceAffection?: number;
  surfaceAffectionSet?: number;
  trueAffection?: number;
  affectionRevealed?: boolean;
  xueliangAffection?: number;
  runzhiAffection?: number;
  yunongAffection?: number;
  meilingAffection?: number;
  xuechiCount?: number;
  suspicionLevel?: number;
  suspicionLevelSet?: number;
}

export type SpritePosition = 'left' | 'center' | 'right' | 'far-left' | 'far-right';

export interface SpritePlacement {
  key: SpriteKey;
  position: SpritePosition;
  active?: boolean; // undefined 預設跟隨 speakerId 高亮
  scale?: number;
  flipX?: boolean;
}

export type NodeEffect =
  | 'tactical_start'
  | 'tactical_end'
  | 'tactical_note_1'
  | 'tactical_note_19'
  | 'tactical_note_810'
  | 'advantage_on'
  | 'advantage_glitch'
  | 'advantage_off'
  | 'flip_hud'
  | 'shake'
  | 'statue_shake'
  | 'flash_white'
  | 'flash_gold'
  | 'camera_flash'
  | 'fireworks'
  | 'suspicion_show'
  | 'suspicion_hide'
  | 'holy_light';

export interface ChoiceOption {
  id: string;
  label: string;
  hint?: string;
  next: string;
  delta?: StateDelta;
  setFlags?: Partial<GameFlags>;
  toast?: string;
  isSecret?: boolean;
}

export interface StoryNode {
  id: string;
  chapter: number; // 1-5, 0 for endings
  chapterLabel?: string;
  sceneTitle?: string;
  bg?: BackgroundId;
  cg?: CgId | null; // null 明確清除 CG
  sprites?: SpritePlacement[];
  speaker?: string;
  speakerId?: CharacterId | 'player' | 'narrator' | 'system';
  speakerSubtitle?: string;
  text: string;
  isNarration?: boolean;
  systemBanner?: {
    title: string;
    body: string;
    tone?: 'warn' | 'gold' | 'info' | 'danger' | 'diary' | 'dark';
  };
  toast?: string;
  audioHint?: string; // 僅作音效／BGM 情緒提示標籤顯示（無舊音檔依賴）
  effects?: NodeEffect[];
  glitchReplace?: {
    original: string;
    tampered: string;
  };
  delta?: StateDelta;
  setFlags?: Partial<GameFlags>;
  choices?: ChoiceOption[];
  next?: string;
  overlay?: 'tactical' | 'upstream_fish';
  diaryId?: DiaryId;
  endingId?: EndingId;
  isBadEndRetreat?: boolean;
  isChoiceCheckpoint?: boolean;
  saveCheckpoint?: boolean;
}

export interface EndingMeta {
  id: EndingId;
  code: string;
  title: string;
  subtitle: string;
  category: 'main' | 'bad_secret';
  characterId?: CharacterId;
  cg?: CgId;
  bg: BackgroundId;
  quote: string;
  description: string;
}

export interface HistoryEntry {
  nodeId: string;
  speaker?: string;
  speakerId?: StoryNode['speakerId'];
  text: string;
  isNarration?: boolean;
  chapter: number;
  sceneTitle?: string;
  snapshot: {
    nodeId: string;
    state: Omit<GameState, 'unlockedEndings'>;
    activeBg: BackgroundId;
    activeCg: CgId | null;
    activeSprites: SpritePlacement[];
    tacticalActive: boolean;
    tacticalNotes: number[];
    activeCutIn: PropKey | null;
    activeBgm: BgmKey | null;
    activeAmbience: AmbienceKey;
    advantageActive: boolean;
    suspicionVisible: boolean;
  };
}

export interface SaveSlot {
  slot: number;
  savedAt: string;
  chapter: number;
  sceneTitle: string;
  previewText: string;
  nodeId: string;
  state: Omit<GameState, 'unlockedEndings'>;
  activeBg: BackgroundId;
  activeCg: CgId | null;
  activeSprites: SpritePlacement[];
  tacticalActive: boolean;
  tacticalNotes: number[];
  activeCutIn: PropKey | null;
  activeBgm: BgmKey | null;
  activeAmbience: AmbienceKey;
  advantageActive: boolean;
  suspicionVisible: boolean;
  lastChoiceCheckpoint: CheckpointSnapshot | null;
}

export interface CheckpointSnapshot {
  nodeId: string;
  state: Omit<GameState, 'unlockedEndings'>;
  activeBg: BackgroundId;
  activeCg: CgId | null;
  activeSprites: SpritePlacement[];
  tacticalActive: boolean;
  tacticalNotes: number[];
  activeCutIn: PropKey | null;
  activeBgm: BgmKey | null;
  activeAmbience: AmbienceKey;
  advantageActive: boolean;
  suspicionVisible: boolean;
}

export function createInitialGameState(unlockedEndings: EndingId[] = []): GameState {
  return {
    surfaceAffection: 0,
    trueAffection: 15,
    affectionRevealed: false,
    xueliangAffection: 0,
    runzhiAffection: 0,
    yunongAffection: 0,
    meilingAffection: 0,
    xuechiCount: 0,
    suspicionLevel: 0,
    flags: {},
    unlockedEndings,
  };
}
