import { useEffect, useRef, useState } from 'react';
import { audioManager } from '../audio/AudioManager';
import { assetUrl } from '../data/assets';
import { CREATOR } from '../data/creator';
import { getUi } from '../i18n';
import { useGameStore } from '../store/useGameStore';
import { AdaptiveImage } from './components/media/AdaptiveImage';
import { useParallax } from './hooks/useParallax';

const TITLE_BG_PATH = assetUrl('assets/bg/bg_festival_avenue.png');
const TITLE_CAST = {
  yunong: assetUrl('assets/sprites/yunong/uniform_ominous.png'),
  meiling: assetUrl('assets/sprites/meiling/trench_cool.png'),
  xueliang: assetUrl('assets/sprites/xueliang/coat_smirk.png'),
  runzhi: assetUrl('assets/sprites/runzhi/casual_foxsmile.png'),
  jieshi: assetUrl('assets/sprites/jieshi/uniform_stern.png'),
};

export function LandingPage() {
  const shellRef = useRef<HTMLElement>(null);
  useParallax(shellRef);
  const startNewGame = useGameStore((s) => s.startNewGame);
  const continueGame = useGameStore((s) => s.continueGame);
  const autoSave = useGameStore((s) => s.autoSave);
  const openModal = useGameStore((s) => s.openModal);
  const locale = useGameStore((s) => s.locale);
  const setLocale = useGameStore((s) => s.setLocale);
  const ui = getUi(locale).landing;

  const [confirmingNewGame, setConfirmingNewGame] = useState(false);

  useEffect(() => {
    audioManager.playBgm('bgm_title');
    audioManager.playAmbience(null);
  }, []);

  useEffect(() => {
    if (!confirmingNewGame) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        audioManager.playSfx('sfx_ui_cancel', 0.65);
        setConfirmingNewGame(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmingNewGame]);

  const handleHover = () => audioManager.playSfx('sfx_ui_hover', 0.35);
  const handleContinue = () => {
    audioManager.playSfx('sfx_ui_click', 0.75);
    continueGame();
  };
  const handleStart = () => {
    audioManager.playSfx('sfx_ui_click', 0.75);
    if (autoSave) {
      setConfirmingNewGame(true);
      return;
    }
    startNewGame();
  };
  const handleCancelNewGame = () => {
    audioManager.playSfx('sfx_ui_cancel', 0.65);
    setConfirmingNewGame(false);
  };
  const handleConfirmNewGame = () => {
    audioManager.playSfx('sfx_ui_click', 0.75);
    setConfirmingNewGame(false);
    startNewGame();
  };
  const handleOpen = (modal: 'load' | 'gallery' | 'config') => {
    audioManager.playSfx('sfx_ui_click', 0.7);
    openModal(modal);
  };

  const titleLinks = CREATOR.links.filter((l) => l.showOnTitle);

  return (
    <main ref={shellRef} className="lg-shell">
      <AdaptiveImage
        src={TITLE_BG_PATH}
        alt={ui.subtitle}
        className="lg-bg-layer"
      />

      <div className="lg-cast-layer lg-cast-back" aria-hidden="true">
        <AdaptiveImage src={TITLE_CAST.yunong} alt="" className="lg-char lg-char-yunong" />
        <AdaptiveImage src={TITLE_CAST.meiling} alt="" className="lg-char lg-char-meiling" />
      </div>

      <div className="lg-cast-layer lg-cast-mid" aria-hidden="true">
        <AdaptiveImage src={TITLE_CAST.xueliang} alt="" className="lg-char lg-char-xueliang" />
        <AdaptiveImage src={TITLE_CAST.runzhi} alt="" className="lg-char lg-char-runzhi" />
      </div>

      <div className="lg-cast-layer lg-cast-front" aria-hidden="true">
        <AdaptiveImage src={TITLE_CAST.jieshi} alt="" className="lg-char lg-char-jieshi" />
      </div>

      <div className="lg-scrim-title" aria-hidden="true" />
      <div className="lg-scrim-menu" aria-hidden="true" />
      <div className="lg-scrim-credit" aria-hidden="true" />

      {/* Top-right minimalist text-only language switcher */}
      <div className="lg-lang-switch" role="group" aria-label="Language">
        <button
          type="button"
          className={`lg-lang-btn ${locale === 'zh-TW' ? 'is-active' : ''}`}
          onClick={() => {
            audioManager.playSfx('sfx_ui_click', 0.55);
            setLocale('zh-TW');
          }}
        >
          繁體中文
        </button>
        <span className="lg-lang-sep" aria-hidden="true">/</span>
        <button
          type="button"
          className={`lg-lang-btn ${locale === 'en' ? 'is-active' : ''}`}
          onClick={() => {
            audioManager.playSfx('sfx_ui_click', 0.55);
            setLocale('en');
          }}
        >
          English
        </button>
      </div>

      <header className="lg-logo-group">
        <div className="lg-title-row">
          <h1 className="lg-title">{ui.title}</h1>
          <span className="lg-seal" aria-hidden="true">
            黃埔
          </span>
        </div>
        <div className="lg-subtitle-line">{ui.subtitle}</div>
      </header>

      <nav className="lg-menu" aria-label="Main menu">
        {autoSave && (
          <button
            type="button"
            className="lg-menu-item is-primary"
            onMouseEnter={handleHover}
            onClick={handleContinue}
          >
            <span className="lg-menu-arrow" aria-hidden="true">▸</span>
            <span>{ui.continue}</span>
          </button>
        )}
        <button
          type="button"
          className={`lg-menu-item ${!autoSave ? 'is-primary' : ''}`}
          onMouseEnter={handleHover}
          onClick={handleStart}
        >
          <span className="lg-menu-arrow" aria-hidden="true">▸</span>
          <span>{ui.newGame}</span>
        </button>
        <button
          type="button"
          className="lg-menu-item"
          onMouseEnter={handleHover}
          onClick={() => handleOpen('load')}
        >
          <span className="lg-menu-arrow" aria-hidden="true">▸</span>
          <span>{ui.load}</span>
        </button>
        <button
          type="button"
          className="lg-menu-item"
          onMouseEnter={handleHover}
          onClick={() => handleOpen('gallery')}
        >
          <span className="lg-menu-arrow" aria-hidden="true">▸</span>
          <span>{ui.archives}</span>
        </button>
        <button
          type="button"
          className="lg-menu-item"
          onMouseEnter={handleHover}
          onClick={() => handleOpen('config')}
        >
          <span className="lg-menu-arrow" aria-hidden="true">▸</span>
          <span>{ui.config}</span>
        </button>
      </nav>

      {/* 極簡同人社團式左下角作者署名 */}
      <footer className="lg-creator-bar">
        <span>by {CREATOR.name}</span>
        {titleLinks.map((link) => (
          <span key={link.id} className="lg-creator-sep-wrap">
            <span className="lg-creator-dot" aria-hidden="true">·</span>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lg-creator-link"
            >
              {link.id === 'x' ? `X ${link.handle}` : link.label}
            </a>
          </span>
        ))}
      </footer>

      {/* 16:9 畫布內防誤觸確認框 */}
      {confirmingNewGame && autoSave && (
        <div
          className="lg-confirm-backdrop"
          onClick={handleCancelNewGame}
        >
          <div
            className="lg-confirm-box"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lg-confirm-heading"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="lg-confirm-heading" className="lg-confirm-title">
              {ui.confirmTitle}
            </h2>
            <p className="lg-confirm-progress">
              {ui.confirmProgress(
                autoSave.chapter === 0 ? ui.endingLabel : ui.chapterLabel(autoSave.chapter),
                autoSave.sceneTitle,
                autoSave.savedAt
              )}
            </p>
            <p className="lg-confirm-note">{ui.confirmNote}</p>
            <div className="lg-confirm-actions">
              <button
                type="button"
                className="lg-confirm-btn is-cancel"
                autoFocus
                onMouseEnter={handleHover}
                onClick={handleCancelNewGame}
              >
                {ui.confirmCancel}
              </button>
              <button
                type="button"
                className="lg-confirm-btn is-danger"
                onMouseEnter={handleHover}
                onClick={handleConfirmNewGame}
              >
                {ui.confirmRestart}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
