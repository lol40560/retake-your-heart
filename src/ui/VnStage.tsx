import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type WheelEvent } from 'react';
import { audioManager } from '../audio/AudioManager';
import { CHARACTERS, SPRITE_ASSETS } from '../data/assets';
import { STORY_NODE_MAP } from '../data/script';
import { TIPS_MAP } from '../data/tips';
import { getUi, localizeNode, localizeTip } from '../i18n';
import { useGameStore } from '../store/useGameStore';
import { preloadUpcomingNodeAssets } from '../utils/preloadSceneAssets';
import { TypewriterText, type TypewriterHandle } from './components/TypewriterText';
import { BackgroundLayer } from './components/media/BackgroundLayer';
import { CharacterSprite } from './components/media/CharacterSprite';
import { CgLayer } from './components/media/CgLayer';
import { AffectionHUD } from './overlays/AffectionHUD';
import { AdvantageOverlay } from './overlays/AdvantageOverlay';
import { DiaryModal } from './overlays/DiaryModal';
import { EndingOverlay } from './overlays/EndingOverlay';
import { ItemCutIn } from './overlays/ItemCutIn';
import { SceneTransitionOverlay } from './overlays/SceneTransitionOverlay';
import { TacticalBackdrop, TacticalNotes } from './overlays/TacticalOverlay';
import { UpstreamFishMiniGame } from './overlays/UpstreamFishMiniGame';
import { useParallax } from './hooks/useParallax';

const CHOICE_NUMERALS = ['壹', '貳', '參', '肆', '伍', '陸'];
const SPOILER_TAG_RE = /[（(][^）)]*(?:主線|路線|彩蛋|開啟|推進|觸發|結局|End|好感|隱藏)[^）)]*[）)]\s*$/gi;
const stripSpoilerSuffix = (label: string) => label.replace(SPOILER_TAG_RE, '').trim();
const NAMEPLATE_COLORS: Record<string, string> = {
  jieshi: '#8CB8FF',
  xueliang: '#7FD1B2',
  meiling: '#F0C678',
  runzhi: '#F08A92',
  yunong: '#A5B4E0',
};
const SPEED_MS: Record<1 | 2 | 3 | 4, number> = {
  1: 52,
  2: 28,
  3: 13,
  4: 0,
};

export function VnStage() {
  const currentNodeId = useGameStore((s) => s.currentNodeId);
  const activeBg = useGameStore((s) => s.activeBg);
  const activeCg = useGameStore((s) => s.activeCg);
  const activeSprites = useGameStore((s) => s.activeSprites);
  const shaking = useGameStore((s) => s.shaking);
  const statueShaking = useGameStore((s) => s.statueShaking);
  const flash = useGameStore((s) => s.flash);
  const fireworksActive = useGameStore((s) => s.fireworksActive);
  const advantageGlitchShown = useGameStore((s) => s.advantageGlitchShown);
  const uiHidden = useGameStore((s) => s.uiHidden);
  const toast = useGameStore((s) => s.toast);
  const historyLen = useGameStore((s) => s.history.length);
  const activeDiaryId = useGameStore((s) => s.activeDiaryId);
  const activeEndingId = useGameStore((s) => s.activeEndingId);
  const activeModal = useGameStore((s) => s.activeModal);
  const sceneTransition = useGameStore((s) => s.sceneTransition);
  const skipSceneTransition = useGameStore((s) => s.skipSceneTransition);
  const config = useGameStore((s) => s.config);
  const autoMode = useGameStore((s) => s.autoMode);
  const skipMode = useGameStore((s) => s.skipMode);

  const advance = useGameStore((s) => s.advance);
  const choose = useGameStore((s) => s.choose);
  const rollback = useGameStore((s) => s.rollback);
  const openModal = useGameStore((s) => s.openModal);
  const closeModal = useGameStore((s) => s.closeModal);
  const toggleUiHidden = useGameStore((s) => s.toggleUiHidden);
  const toggleAutoMode = useGameStore((s) => s.toggleAutoMode);
  const toggleSkipMode = useGameStore((s) => s.toggleSkipMode);
  const stopAutoAndSkip = useGameStore((s) => s.stopAutoAndSkip);
  const goToTitle = useGameStore((s) => s.goToTitle);

  const activeBgm = useGameStore((s) => s.activeBgm);
  const activeAmbience = useGameStore((s) => s.activeAmbience);
  const locale = useGameStore((s) => s.locale);
  const ui = getUi(locale);
  const rawNode = STORY_NODE_MAP[currentNodeId];
  const node = rawNode ? localizeNode(rawNode, locale) : undefined;
  const fullText = node?.text ?? '';
  const hasChoices = Boolean(node?.choices?.length);
  const [activeTipId, setActiveTipId] = useState<string | null>(null);
  const showFishMiniGame = node?.overlay === 'upstream_fish';
  const blocked = Boolean(
    activeDiaryId || activeEndingId || activeModal || showFishMiniGame || sceneTransition || activeTipId
  );

  // Sync audio manager with store single source of truth (skip during black-curtain transitions)
  useEffect(() => {
    if (sceneTransition) return;
    audioManager.playBgm(activeBgm);
    audioManager.playAmbience(activeAmbience);
  }, [activeBgm, activeAmbience, sceneTransition]);

  // Typewriter state (isolated inside TypewriterText so VnStage doesn't re-render per char)
  const stageRef = useRef<HTMLDivElement>(null);
  useParallax(stageRef);
  const typewriterRef = useRef<TypewriterHandle>(null);
  const [isTyping, setIsTyping] = useState(false);
  const wheelLockRef = useRef(false);
  const prevSpeakerRef = useRef<string | null>(null);
  const [popState, setPopState] = useState<{ speakerId: string | null; seq: number }>({
    speakerId: null,
    seq: 0,
  });

  // Trigger a single subtle pop only when a different character begins speaking
  useEffect(() => {
    const curSpeaker =
      node?.speakerId && !node.isNarration && node.speakerId in CHARACTERS
        ? node.speakerId
        : null;
    if (curSpeaker && curSpeaker !== prevSpeakerRef.current) {
      setPopState((prev) => ({ speakerId: curSpeaker, seq: prev.seq + 1 }));
    }
    prevSpeakerRef.current = curSpeaker;
  }, [currentNodeId, node?.speakerId, node?.isNarration]);

  const handleTypingChange = useCallback((typing: boolean) => {
    setIsTyping(typing);
  }, []);

  // Pre-decode upcoming backgrounds, sprites, CGs, and cut-in props off the critical path
  useEffect(() => {
    const t = window.setTimeout(() => {
      preloadUpcomingNodeAssets(currentNodeId);
    }, 120);
    return () => window.clearTimeout(t);
  }, [currentNodeId]);

  const speedMs = SPEED_MS[config.textSpeed];

  // Auto-advance timer
  useEffect(() => {
    if (!autoMode || blocked || hasChoices || uiHidden || isTyping) return;
    if (!node?.next) return;
    const t = window.setTimeout(() => {
      advance();
    }, config.autoDelay);
    return () => window.clearTimeout(t);
  }, [autoMode, blocked, hasChoices, uiHidden, isTyping, node?.next, config.autoDelay, advance]);

  // Skip timer
  useEffect(() => {
    if (!skipMode || blocked || hasChoices || uiHidden) return;
    if (!node?.next) {
      stopAutoAndSkip();
      return;
    }
    const t = window.setTimeout(() => {
      advance();
    }, 110);
    return () => window.clearTimeout(t);
  }, [skipMode, blocked, hasChoices, uiHidden, node?.next, currentNodeId, advance, stopAutoAndSkip]);

  const handleStageAdvance = () => {
    if (blocked) return;
    if (uiHidden) {
      toggleUiHidden();
      return;
    }
    if (skipMode || autoMode) {
      stopAutoAndSkip();
    }
    if (typewriterRef.current?.finishNow()) {
      return;
    }
    advance();
  };

  const handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    if (blocked) return;
    toggleUiHidden();
  };

  const handleWheel = (e: WheelEvent) => {
    if (blocked || uiHidden) return;
    if (e.deltaY < -14 && !wheelLockRef.current) {
      wheelLockRef.current = true;
      openModal('log');
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 300);
    }
  };

  // Classic VN keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeDiaryId || activeEndingId || showFishMiniGame) return;
      if (sceneTransition) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          skipSceneTransition();
        }
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        if (activeTipId) {
          audioManager.playSfx('sfx_ui_cancel', 0.55);
          setActiveTipId(null);
        } else if (activeModal) {
          closeModal();
        } else {
          openModal('menu');
        }
        return;
      }
      if (activeModal || activeTipId) return;

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (uiHidden) {
          toggleUiHidden();
        } else if (!typewriterRef.current?.finishNow()) {
          advance();
        }
      } else if (e.key.toLowerCase() === 'h') {
        e.preventDefault();
        toggleUiHidden();
      } else if (e.key.toLowerCase() === 'z' && historyLen > 0) {
        rollback();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    advance,
    openModal,
    closeModal,
    rollback,
    toggleUiHidden,
    activeDiaryId,
    activeEndingId,
    activeModal,
    activeTipId,
    showFishMiniGame,
    sceneTransition,
    skipSceneTransition,
    uiHidden,
    historyLen,
  ]);

  if (!node) return null;

  const speakerColor =
    node.speakerId && node.speakerId in NAMEPLATE_COLORS
      ? NAMEPLATE_COLORS[node.speakerId]
      : '#F3ECE0';

  const isNeutralLine =
    !node.speakerId ||
    Boolean(node.isNarration) ||
    node.speakerId === 'player' ||
    node.speakerId === 'system' ||
    node.speakerId === 'narrator';

  const hasLeftSprite = activeSprites.some(
    (sp) => sp.position === 'left' || sp.position === 'far-left'
  );
  const hasRightSprite = activeSprites.some(
    (sp) => sp.position === 'right' || sp.position === 'far-right'
  );
  const speakerSprite = !isNeutralLine
    ? activeSprites.find((sp) => SPRITE_ASSETS[sp.key].characterId === node.speakerId)
    : undefined;
  const alignNameplateRight = Boolean(
    hasLeftSprite &&
      hasRightSprite &&
      speakerSprite &&
      (speakerSprite.position === 'right' || speakerSprite.position === 'far-right')
  );

  const isLongText = fullText.length > 115 || fullText.split('\n').length >= 3;
  const isVeryLongText = locale === 'en' && fullText.length > 310;
  const canShowCaret = !hasChoices && !showFishMiniGame && !node.endingId && !node.diaryId;

  return (
    <div
      className={`vn-root ${shaking ? 'is-shaking' : ''} ${statueShaking ? 'is-statue-shaking' : ''}`}
      style={{ '--vn-box-opacity': String(config.boxOpacity) } as CSSProperties}
      onContextMenu={handleContextMenu}
      onWheel={handleWheel}
    >
      <div ref={stageRef} className="vn-stage" onClick={handleStageAdvance}>
        {/* 背景層 */}
        <BackgroundLayer id={activeBg} />

        {/* 戰術等高線與刻度底層（背景之上、立繪之下） */}
        <TacticalBackdrop />

        {/* 角色立繪層 */}
        {!activeCg && (
          <div className="vn-portraits-layer" data-cast-count={activeSprites.length}>
            {activeSprites.map((sp) => {
              const spriteCharId = SPRITE_ASSETS[sp.key].characterId;
              const focusState: 'active' | 'inactive' | 'neutral' =
                sp.active !== undefined
                  ? sp.active
                    ? 'active'
                    : 'inactive'
                  : isNeutralLine
                    ? 'neutral'
                    : node.speakerId === spriteCharId
                      ? 'active'
                      : 'inactive';
              const popSeq = popState.speakerId === spriteCharId ? popState.seq : 0;
              return (
                <CharacterSprite
                  key={sp.key}
                  placement={sp}
                  focusState={focusState}
                  popSeq={popSeq}
                />
              );
            })}
          </div>
        )}

        {/* 專屬 CG 層 */}
        {activeCg && <CgLayer id={activeCg} />}

        {/* 午夜煙火特效 */}
        {fireworksActive && <div className="vn-fireworks" aria-hidden="true" />}

        {/* 手諭便條、道具特寫與優勢在我濾鏡（全螢幕覆蓋開啟時隱藏） */}
        {!activeDiaryId && !activeEndingId && !showFishMiniGame && (
          <>
            <ItemCutIn />
            <TacticalNotes />
            <AdvantageOverlay />
          </>
        )}

        {!uiHidden && !activeDiaryId && !activeEndingId && !showFishMiniGame && (
          <>
            {/* 左上角章節小標籤 */}
            <div className="vn-scene-ribbon">
              <span>{node.chapterLabel ?? ui.stage.chapterPrefix(node.chapter)}</span>
              {node.sceneTitle && <span className="vn-scene-sep">｜{node.sceneTitle}</span>}
            </div>

            {/* 右上角極簡好感度標籤 */}
            <AffectionHUD />

            {/* 選項出現時的輕柔暗幕與置中選項條 */}
            {hasChoices && !showFishMiniGame && (
              <div
                className="vn-choices-backdrop"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <div className="vn-choices-overlay">
                  {node.choices!.map((opt, idx) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`vn-choice-pill ${opt.isSecret && config.showHints ? 'is-secret' : ''}`}
                      onMouseEnter={() => audioManager.playSfx('sfx_ui_hover', 0.3)}
                      onClick={() => {
                        audioManager.playSfx('sfx_ui_click', 0.72);
                        choose(opt);
                      }}
                    >
                      <span className="vn-choice-num">{CHOICE_NUMERALS[idx] ?? idx + 1}</span>
                      <span className="vn-choice-body">
                        <span className="vn-choice-label">
                          {config.showHints ? opt.label : stripSpoilerSuffix(opt.label)}
                        </span>
                        {config.showHints && opt.hint && (
                          <span className="vn-choice-hint">{opt.hint}</span>
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 傳統懸浮固定高度對話框 */}
            <div className="vn-dialogue-wrap">
              <div
                className="vn-dialogue-box"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStageAdvance();
                }}
              >
                {/* 經典跨邊凸出角色名牌 */}
                {!node.isNarration && node.speaker && (
                  <div
                    className={`vn-nameplate-tab ${alignNameplateRight ? 'is-align-right' : ''}`}
                    style={{ '--speaker-color': speakerColor } as CSSProperties}
                  >
                    {node.speaker}
                  </div>
                )}

                <div className="vn-dialogue-body">
                  {advantageGlitchShown && node.glitchReplace && (
                    <div className="glitch-box">
                      <span className="glitch-original">{ui.stage.glitchOriginal}{node.glitchReplace.original}</span>
                      <span className="glitch-tampered">{ui.stage.glitchTampered}{node.glitchReplace.tampered}</span>
                    </div>
                  )}

                  <div className="vn-text-scroll s3-scroll-thin">
                    <TypewriterText
                      ref={typewriterRef}
                      nodeId={currentNodeId}
                      text={fullText}
                      speedMs={speedMs}
                      instant={skipMode}
                      blocked={blocked}
                      canShowCaret={canShowCaret}
                      tipsEnabled={config.historyGuideEnabled}
                      locale={locale}
                      onTipClick={(tipId) => {
                        audioManager.playSfx('sfx_ui_click', 0.55);
                        setActiveTipId(tipId);
                      }}
                      className={`vn-text ${node.isNarration ? 'is-narration' : ''} ${
                        isLongText ? 'is-long-text' : ''
                      } ${isVeryLongText ? 'is-very-long-text' : ''}`}
                      onTypingChange={handleTypingChange}
                    />
                  </div>
                </div>

                {/* 內嵌微縮快捷列（純文字） */}
                <div
                  className="vn-quick-menu"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <button type="button" className="vn-quick-btn" onClick={() => openModal('log')}>
                    {ui.quickMenu.log}
                  </button>
                  <button
                    type="button"
                    className="vn-quick-btn"
                    disabled={historyLen === 0}
                    onClick={rollback}
                  >
                    {ui.quickMenu.back}
                  </button>
                  <button type="button" className="vn-quick-btn" onClick={() => openModal('save')}>
                    {ui.quickMenu.save}
                  </button>
                  <button type="button" className="vn-quick-btn" onClick={() => openModal('load')}>
                    {ui.quickMenu.load}
                  </button>
                  <button
                    type="button"
                    className={`vn-quick-btn ${autoMode ? 'is-active' : ''}`}
                    onClick={toggleAutoMode}
                  >
                    {ui.quickMenu.auto}
                  </button>
                  <button
                    type="button"
                    className={`vn-quick-btn ${skipMode ? 'is-active' : ''}`}
                    onClick={toggleSkipMode}
                  >
                    {ui.quickMenu.skip}
                  </button>
                  <button type="button" className="vn-quick-btn" onClick={() => openModal('config')}>
                    {ui.quickMenu.config}
                  </button>
                  <button type="button" className="vn-quick-btn" onClick={toggleUiHidden}>
                    {ui.quickMenu.hide}
                  </button>
                  <button type="button" className="vn-quick-btn" onClick={goToTitle}>
                    {ui.quickMenu.title}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Toast 通知 */}
      {toast && <div className="vn-toast">{toast}</div>}

      {/* 全螢幕閃光 */}
      {flash && <div className={`vn-flash is-${flash}`} aria-hidden="true" />}

      {/* 30 秒看小魚逆流而上 */}
      <UpstreamFishMiniGame />

      {/* 直書《介石日記》＆《雨農監控日誌》 */}
      <DiaryModal />

      {/* 結局卡片與 Bad End 自動戰略轉進 */}
      <EndingOverlay />

      {/* 歷史典故小卡（TIPS） */}
      {activeTipId && TIPS_MAP[activeTipId] && (() => {
        const tip = localizeTip(TIPS_MAP[activeTipId], locale);
        return (
          <div
            className="vn-tip-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={tip.term}
            onClick={(e) => {
              e.stopPropagation();
              audioManager.playSfx('sfx_ui_cancel', 0.55);
              setActiveTipId(null);
            }}
          >
            <div className="vn-tip-card" onClick={(e) => e.stopPropagation()}>
              <div className="vn-tip-eyebrow">{ui.stage.tipEyebrow}</div>
              <h3 className="vn-tip-title">{tip.term}</h3>
              <div className="vn-tip-rule" aria-hidden="true" />
              <div className="vn-tip-section">
                <span className="vn-tip-label">{ui.stage.tipEraLabel}</span>
                <p>{tip.eraNote}</p>
              </div>
              <div className="vn-tip-section">
                <span className="vn-tip-label is-joke">{ui.stage.tipJokeLabel}</span>
                <p>{tip.jokeNote}</p>
              </div>
              <div className="vn-tip-footer">
                <button
                  type="button"
                  className="vn-tip-close-btn"
                  onClick={() => {
                    audioManager.playSfx('sfx_ui_cancel', 0.55);
                    setActiveTipId(null);
                  }}
                >
                  {ui.stage.tipClose}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 大轉場黑幕與情境短述 */}
      <SceneTransitionOverlay />
    </div>
  );
}
