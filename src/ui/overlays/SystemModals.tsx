import { useState } from 'react';
import { audioManager } from '../../audio/AudioManager';
import { ALL_CG_IDS, BACKGROUND_ASSETS, CG_ASSETS, SPRITE_ASSETS, type CgId } from '../../data/assets';
import { CREATOR } from '../../data/creator';
import { BGM_CREDITS, SFX_CREDITS, TECH_AND_FONT_CREDITS } from '../../data/credits';
import { CHARACTER_PROFILES } from '../../data/profiles';
import { ENDINGS_CATALOG } from '../../data/script/endings';
import { HISTORY_TIPS } from '../../data/tips';
import { getUi, localizeCgTitle, localizeEnding, localizeProfile, localizeTip, type Locale } from '../../i18n';
import { useGameStore, type VnConfig } from '../../store/useGameStore';
import { failedImageCache } from '../components/media/failedImageCache';

function GalleryCgThumb({
  cgId,
  unlocked,
  title,
  lockedText,
  onClick,
}: {
  cgId: CgId;
  unlocked: boolean;
  title: string;
  lockedText: string;
  onClick: () => void;
}) {
  const meta = CG_ASSETS[cgId];
  const [failed, setFailed] = useState(() => failedImageCache.has(meta.path));

  return (
    <button
      type="button"
      className={`gal-cg-cell ${unlocked ? 'is-unlocked' : 'is-locked'}`}
      disabled={!unlocked}
      onClick={onClick}
    >
      <div className="gal-cg-img-wrap">
        {unlocked && !failed ? (
          <img
            src={meta.path}
            alt={title}
            onError={() => {
              failedImageCache.add(meta.path);
              setFailed(true);
            }}
          />
        ) : (
          <span className="gal-cg-placeholder">{unlocked ? title : 'LOCKED'}</span>
        )}
      </div>
      <div className="gal-cg-caption">{unlocked ? title : lockedText}</div>
    </button>
  );
}

export function SystemModals() {
  const activeModal = useGameStore((s) => s.activeModal);
  const closeModal = useGameStore((s) => s.closeModal);
  const openModal = useGameStore((s) => s.openModal);
  const saveSlots = useGameStore((s) => s.saveSlots);
  const saveToSlot = useGameStore((s) => s.saveToSlot);
  const loadFromSlot = useGameStore((s) => s.loadFromSlot);
  const history = useGameStore((s) => s.history);
  const unlockedEndings = useGameStore((s) => s.state.unlockedEndings);
  const unlockedCgs = useGameStore((s) => s.unlockedCgs);
  const unlockedTips = useGameStore((s) => s.unlockedTips);
  const config = useGameStore((s) => s.config);
  const updateConfig = useGameStore((s) => s.updateConfig);
  const resetConfig = useGameStore((s) => s.resetConfig);
  const rollback = useGameStore((s) => s.rollback);
  const goToTitle = useGameStore((s) => s.goToTitle);
  const jumpToChapter = useGameStore((s) => s.jumpToChapter);
  const screen = useGameStore((s) => s.screen);
  const locale = useGameStore((s) => s.locale);
  const setLocale = useGameStore((s) => s.setLocale);
  const ui = getUi(locale).modals;

  const [galleryTab, setGalleryTab] = useState<'profiles' | 'tips' | 'cg' | 'endings' | 'credits'>('profiles');
  const [selectedProfileId, setSelectedProfileId] = useState<string>('player');
  const [selectedTipId, setSelectedTipId] = useState<string>(HISTORY_TIPS[0]?.id ?? '');
  const [viewerCg, setViewerCg] = useState<CgId | null>(null);

  const playClick = () => audioManager.playSfx('sfx_ui_click', 0.65);
  const playCancel = () => audioManager.playSfx('sfx_ui_cancel', 0.65);
  const playHover = () => audioManager.playSfx('sfx_ui_hover', 0.3);

  if (!activeModal) return null;

  if (viewerCg) {
    const meta = CG_ASSETS[viewerCg];
    const title = localizeCgTitle(viewerCg, locale);
    return (
      <div
        className="sys-cg-viewer"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={() => setViewerCg(null)}
      >
        <img src={meta.path} alt={title} className="sys-cg-viewer-img" />
        <div className="sys-cg-viewer-hint">{ui.cgViewerHint(title)}</div>
      </div>
    );
  }

  const headerTitle =
    activeModal === 'menu'
      ? ui.menuTitle
      : activeModal === 'save'
      ? ui.saveTitle
      : activeModal === 'load'
      ? ui.loadTitle
      : activeModal === 'log'
      ? ui.logTitle
      : activeModal === 'config'
      ? ui.configTitle
      : ui.galleryTitle;

  const speedOptions: Array<{ value: VnConfig['textSpeed']; label: string }> = [
    { value: 1, label: ui.cfgSpeeds[1] },
    { value: 2, label: ui.cfgSpeeds[2] },
    { value: 3, label: ui.cfgSpeeds[3] },
    { value: 4, label: ui.cfgSpeeds[4] },
  ];

  const langOptions: Array<{ value: Locale; label: string }> = [
    { value: 'zh-TW', label: '繁體中文' },
    { value: 'en', label: 'English' },
  ];

  return (
    <div
      className="sys-screen"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
      onContextMenu={(e) => {
        e.preventDefault();
        closeModal();
      }}
    >
      <header className="sys-header">
        <h2 className="sys-title">{headerTitle}</h2>
        {activeModal === 'gallery' && (
          <div className="sys-tabs" role="tablist" aria-label={ui.galleryTitle}>
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'profiles'}
              className={`sys-tab ${galleryTab === 'profiles' ? 'is-active' : ''}`}
              onClick={() => {
                playClick();
                setGalleryTab('profiles');
              }}
            >
              {ui.tabProfiles}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'tips'}
              className={`sys-tab ${galleryTab === 'tips' ? 'is-active' : ''}`}
              onClick={() => {
                playClick();
                setGalleryTab('tips');
              }}
            >
              {ui.tabTips(unlockedTips.length, HISTORY_TIPS.length)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'cg'}
              className={`sys-tab ${galleryTab === 'cg' ? 'is-active' : ''}`}
              onClick={() => {
                playClick();
                setGalleryTab('cg');
              }}
            >
              {ui.tabCg(unlockedCgs.length, ALL_CG_IDS.length)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'endings'}
              className={`sys-tab ${galleryTab === 'endings' ? 'is-active' : ''}`}
              onClick={() => {
                playClick();
                setGalleryTab('endings');
              }}
            >
              {ui.tabEndings(unlockedEndings.length, ENDINGS_CATALOG.length)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'credits'}
              className={`sys-tab ${galleryTab === 'credits' ? 'is-active' : ''}`}
              onClick={() => {
                playClick();
                setGalleryTab('credits');
              }}
            >
              {ui.tabCredits}
            </button>
          </div>
        )}
      </header>

      <div className="sys-body s3-scroll-thin">
        {/* MENU */}
        {activeModal === 'menu' && (
          <div className="sys-menu-center">
            <div className="sys-menu-list">
              <button
                type="button"
                className="sys-menu-item"
                disabled={screen !== 'playing'}
                onClick={() => openModal('save')}
              >
                <span className="sys-menu-arrow">▸</span> {ui.menuSave}
              </button>
              <button type="button" className="sys-menu-item" onClick={() => openModal('load')}>
                <span className="sys-menu-arrow">▸</span> {ui.menuLoad}
              </button>
              <button
                type="button"
                className="sys-menu-item"
                disabled={screen !== 'playing'}
                onClick={() => openModal('log')}
              >
                <span className="sys-menu-arrow">▸</span> {ui.menuLog}
              </button>
              <button
                type="button"
                className="sys-menu-item"
                disabled={screen !== 'playing' || history.length === 0}
                onClick={() => {
                  closeModal();
                  rollback();
                }}
              >
                <span className="sys-menu-arrow">▸</span> {ui.menuRollback}
              </button>
              <button
                type="button"
                className="sys-menu-item"
                onClick={() => {
                  playClick();
                  setGalleryTab('profiles');
                  openModal('gallery');
                }}
              >
                <span className="sys-menu-arrow">▸</span> {ui.menuProfiles}
              </button>
              <button type="button" className="sys-menu-item" onClick={() => openModal('gallery')}>
                <span className="sys-menu-arrow">▸</span> {ui.menuGallery}
              </button>
              <button type="button" className="sys-menu-item" onClick={() => openModal('config')}>
                <span className="sys-menu-arrow">▸</span> {ui.menuConfig}
              </button>
              <button
                type="button"
                className="sys-menu-item"
                onClick={() => {
                  playClick();
                  updateConfig({ historyGuideEnabled: !config.historyGuideEnabled });
                }}
              >
                <span className="sys-menu-arrow">▸</span> {ui.menuGuide(config.historyGuideEnabled)}
              </button>
              <button type="button" className="sys-menu-item" onClick={goToTitle}>
                <span className="sys-menu-arrow">▸</span> {ui.menuTitleBtn}
              </button>
            </div>
            {import.meta.env.DEV && (
              <div className="sys-dev-jump-bar" aria-label="Dev Jump">
                <span className="sys-dev-jump-label">{ui.devJumpLabel}</span>
                {([1, 2, 3, 4, 5] as const).map((ch, i) => (
                  <span key={ch} className="sys-dev-jump-item">
                    {i > 0 && <span className="sys-dev-jump-sep" aria-hidden="true">｜</span>}
                    <button
                      type="button"
                      className="sys-dev-jump-btn"
                      onClick={() => {
                        playClick();
                        jumpToChapter(ch);
                      }}
                    >
                      {ui.devChapter(ch)}
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SAVE / LOAD */}
        {(activeModal === 'save' || activeModal === 'load') && (
          <div className="sys-save-grid">
            {saveSlots.map((slot, idx) => {
              const noLabel = `NO.${String(idx + 1).padStart(2, '0')}`;
              const bgPath = slot ? BACKGROUND_ASSETS[slot.activeBg].path : null;
              const disabled = activeModal === 'load' && !slot;

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={disabled}
                  className={`sys-slot-card ${slot ? 'is-filled' : 'is-empty'}`}
                  onClick={() => (activeModal === 'save' ? saveToSlot(idx) : loadFromSlot(idx))}
                >
                  <div className="sys-slot-thumb">
                    {bgPath ? (
                      <img src={bgPath} alt={slot?.sceneTitle ?? ''} />
                    ) : (
                      <span>NO DATA</span>
                    )}
                  </div>
                  <div className="sys-slot-meta">
                    <div className="sys-slot-top">
                      <span className="sys-slot-no num-tabular">{noLabel}</span>
                      {slot && <span className="sys-slot-date num-tabular">{slot.savedAt}</span>}
                    </div>
                    {slot ? (
                      <>
                        <div className="sys-slot-scene">
                          {slot.chapter === 0 ? ui.slotEnding : ui.slotChapter(slot.chapter)}｜{slot.sceneTitle}
                        </div>
                        <div className="sys-slot-preview">{slot.previewText}</div>
                      </>
                    ) : (
                      <div className="sys-slot-nodata">NO DATA</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* BACKLOG */}
        {activeModal === 'log' && (
          <div className="sys-backlog">
            {history.length === 0 ? (
              <p className="sys-empty-note">{ui.noBacklog}</p>
            ) : (
              history.map((entry, idx) => (
                <div key={`${entry.nodeId}-${idx}`} className="sys-backlog-row">
                  <div className="sys-backlog-speaker">
                    {entry.isNarration ? '' : entry.speaker || ''}
                  </div>
                  <div className="sys-backlog-text">{entry.text}</div>
                </div>
              ))
            )}
          </div>
        )}

        {/* GALLERY - PROFILES */}
        {activeModal === 'gallery' && galleryTab === 'profiles' && (() => {
          const localizedProfiles = CHARACTER_PROFILES.map((p) => localizeProfile(p, locale));
          const activeProfile =
            localizedProfiles.find((p) => p.id === selectedProfileId) ?? localizedProfiles[0];
          const spriteMeta = activeProfile.spriteKey ? SPRITE_ASSETS[activeProfile.spriteKey] : null;
          return (
            <div className="gal-profiles">
              <nav className="gal-profile-nav" aria-label={ui.tabProfiles}>
                {localizedProfiles.map((prof) => {
                  const active = prof.id === activeProfile.id;
                  return (
                    <button
                      key={prof.id}
                      type="button"
                      className={`gal-profile-btn ${active ? 'is-active' : ''}`}
                      onMouseEnter={playHover}
                      onClick={() => {
                        playClick();
                        setSelectedProfileId(prof.id);
                      }}
                    >
                      <span className="gal-profile-arrow" aria-hidden="true">▸</span>
                      <span>{prof.name}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="gal-profile-detail">
                {activeProfile.isProtagonist ? (
                  <div className="gal-profile-decree">
                    <div className="gal-decree-eyebrow">{activeProfile.orderHeader}</div>
                    <h3 className="gal-profile-name">{activeProfile.name}</h3>
                    <div className="gal-profile-role">{activeProfile.title}</div>
                    <div className="gal-profile-rule" aria-hidden="true" />
                    {activeProfile.metaRows && (
                      <dl className="gal-profile-meta-grid">
                        {activeProfile.metaRows.map((row) => (
                          <div key={row.label} className="gal-profile-meta-row">
                            <dt>{row.label}</dt>
                            <dd>{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <p className="gal-profile-bio">{activeProfile.bio}</p>
                  </div>
                ) : (
                  <div className="gal-profile-heroine">
                    <div className="gal-profile-info">
                      <h3
                        className="gal-profile-name"
                        style={activeProfile.accent ? { color: activeProfile.accent } : undefined}
                      >
                        {activeProfile.name}
                      </h3>
                      <div className="gal-profile-role">{activeProfile.title}</div>
                      {activeProfile.keywords && activeProfile.keywords.length > 0 && (
                        <div className="gal-profile-keywords">
                          {activeProfile.keywords.join(' · ')}
                        </div>
                      )}
                      <div className="gal-profile-rule" aria-hidden="true" />
                      <p className="gal-profile-bio">{activeProfile.bio}</p>
                      {activeProfile.historicalNote && (
                        <div className="gal-profile-history">
                          <span className="gal-profile-history-label">{ui.profileHistoryLabel}</span>
                          <p className="gal-profile-history-text">{activeProfile.historicalNote}</p>
                        </div>
                      )}
                    </div>
                    {spriteMeta && (
                      <div className="gal-profile-portrait">
                        <img src={spriteMeta.path} alt={activeProfile.name} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* GALLERY - TIPS (2-pane VN encyclopedia matching Character Profiles) */}
        {activeModal === 'gallery' && galleryTab === 'tips' && (() => {
          const localizedTips = HISTORY_TIPS.map((rawTip) => localizeTip(rawTip, locale));
          const activeTip =
            localizedTips.find((t) => t.id === selectedTipId) ?? localizedTips[0];
          const activeUnlocked = activeTip ? unlockedTips.includes(activeTip.id) : false;

          return (
            <div className="gal-tips-book">
              <nav className="gal-tips-index s3-scroll-thin" aria-label={ui.tabTips(unlockedTips.length, HISTORY_TIPS.length)}>
                {localizedTips.map((tip) => {
                  const unlocked = unlockedTips.includes(tip.id);
                  const active = activeTip?.id === tip.id;
                  return (
                    <button
                      key={tip.id}
                      type="button"
                      className={`gal-tips-idx-btn ${active ? 'is-active' : ''} ${unlocked ? 'is-unlocked' : 'is-locked'}`}
                      onMouseEnter={playHover}
                      onClick={() => {
                        playClick();
                        setSelectedTipId(tip.id);
                      }}
                    >
                      <span className="gal-tips-idx-arrow" aria-hidden="true">▸</span>
                      <span className="gal-tips-idx-label">{unlocked ? tip.term : '— — —'}</span>
                    </button>
                  );
                })}
              </nav>

              {activeTip && (
                <article className="gal-tips-detail">
                  <div className="gal-tips-detail-eyebrow">
                    {activeUnlocked ? 'HISTORICAL NOTE' : 'UNRECORDED'}
                  </div>
                  <h3 className={`gal-tips-detail-title ${activeUnlocked ? '' : 'is-locked'}`}>
                    {activeUnlocked ? activeTip.term : '— — —'}
                  </h3>
                  <div className="gal-tips-detail-rule" aria-hidden="true" />
                  {activeUnlocked ? (
                    <>
                      <section className="gal-tips-detail-sec">
                        <span className="gal-tips-detail-label">{ui.tipEraShort}</span>
                        <p>{activeTip.eraNote}</p>
                      </section>
                      <section className="gal-tips-detail-sec">
                        <span className="gal-tips-detail-label is-joke">{ui.tipJokeShort}</span>
                        <p>{activeTip.jokeNote}</p>
                      </section>
                    </>
                  ) : (
                    <p className="gal-tips-locked-note">{ui.tipLockedNote}</p>
                  )}
                </article>
              )}
            </div>
          );
        })()}

        {/* GALLERY - CG */}
        {activeModal === 'gallery' && galleryTab === 'cg' && (
          <div className="gal-cg-grid">
            {ALL_CG_IDS.map((cgId) => (
              <GalleryCgThumb
                key={cgId}
                cgId={cgId}
                unlocked={unlockedCgs.includes(cgId)}
                title={localizeCgTitle(cgId, locale)}
                lockedText={ui.cgLocked}
                onClick={() => setViewerCg(cgId)}
              />
            ))}
          </div>
        )}

        {/* GALLERY - ENDINGS */}
        {activeModal === 'gallery' && galleryTab === 'endings' && (
          <div className="gal-endings-grid">
            {ENDINGS_CATALOG.map((rawEnding) => {
              const ending = localizeEnding(rawEnding, locale);
              const unlocked = unlockedEndings.includes(ending.id);
              return (
                <div
                  key={ending.id}
                  className={`gal-ending-row ${unlocked ? 'is-unlocked' : 'is-locked'}`}
                >
                  <span className="gal-ending-code num-tabular">{ending.code}</span>
                  <div className="gal-ending-info">
                    <strong>{unlocked ? ending.title : ui.endingLocked}</strong>
                    <span>{unlocked ? ending.subtitle : '—'}</span>
                  </div>
                  <span className="gal-ending-status">
                    {unlocked ? ui.endingUnlocked : ui.endingLockedStatus}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* GALLERY - CREDITS */}
        {activeModal === 'gallery' && galleryTab === 'credits' && (
          <div className="gal-credits">
            <section className="gal-credits-sec">
              <h3>{ui.creditsCreatorHeading}</h3>
              <div className="gal-credits-list">
                <div className="gal-credit-item">
                  <strong>{CREATOR.name}</strong>
                  <span className="gal-credit-meta">{ui.creditsCreatorRole}</span>
                </div>
                <div className="gal-credit-item gal-creator-links">
                  {CREATOR.links.map((l) => (
                    <a
                      key={l.id}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gal-creator-link"
                    >
                      {l.label}: {l.handle}
                    </a>
                  ))}
                </div>
              </div>
            </section>
            <section className="gal-credits-sec">
              <h3>{ui.creditsBgmHeading}</h3>
              <div className="gal-credits-list">
                {BGM_CREDITS.map((c) => (
                  <div key={c.file} className="gal-credit-item">
                    <strong>{c.title}</strong>
                    <span className="gal-credit-meta">
                      {c.author} · {c.license} ({c.role})
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <section className="gal-credits-sec">
              <h3>{ui.creditsSfxHeading}</h3>
              <div className="gal-credits-list">
                {SFX_CREDITS.map((c) => (
                  <div key={c.file} className="gal-credit-item">
                    <strong>{c.title}</strong>
                    <span className="gal-credit-meta">
                      {c.author} · {c.license} ({c.role})
                      {c.note ? ` · ${c.note}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <section className="gal-credits-sec">
              <h3>{ui.creditsTechHeading}</h3>
              <div className="gal-credits-list">
                {TECH_AND_FONT_CREDITS.map((t) => (
                  <div key={t.name} className="gal-credit-item">
                    <strong>{t.name}</strong>
                    <span className="gal-credit-meta">
                      {t.source} · {t.license}
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <p className="gal-credits-footnote">{ui.creditsFootnote}</p>
          </div>
        )}

        {/* CONFIG (compact 2-column zero-scroll classic VN layout) */}
        {activeModal === 'config' && (
          <div className="sys-config-panel">
            <div className="sys-config-grid">
              <div className="sys-config-col">
                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgLanguage}</strong>
                  </div>
                  <div className="sys-config-pills">
                    {langOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`sys-cfg-btn ${locale === opt.value ? 'is-active' : ''}`}
                        onMouseEnter={playHover}
                        onClick={() => {
                          playClick();
                          setLocale(opt.value);
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgTextSpeed}</strong>
                  </div>
                  <div className="sys-config-pills">
                    {speedOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`sys-cfg-btn ${config.textSpeed === opt.value ? 'is-active' : ''}`}
                        onMouseEnter={playHover}
                        onClick={() => {
                          playClick();
                          updateConfig({ textSpeed: opt.value });
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgAutoDelay}</strong>
                    <span className="sys-config-val num-tabular">{(config.autoDelay / 1000).toFixed(1)}s</span>
                  </div>
                  <input
                    type="range"
                    min={1200}
                    max={4000}
                    step={200}
                    value={config.autoDelay}
                    className="sys-range"
                    onChange={(e) => updateConfig({ autoDelay: Number(e.target.value) })}
                  />
                </div>

                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgBoxOpacity}</strong>
                    <span className="sys-config-val num-tabular">{Math.round(config.boxOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={55}
                    max={95}
                    step={5}
                    value={Math.round(config.boxOpacity * 100)}
                    className="sys-range"
                    onChange={(e) => updateConfig({ boxOpacity: Number(e.target.value) / 100 })}
                  />
                </div>
              </div>

              <div className="sys-config-col">
                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgBgmVol}</strong>
                    <span className="sys-config-val num-tabular">{Math.round(config.bgmVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={Math.round(config.bgmVolume * 100)}
                    className="sys-range"
                    onChange={(e) => updateConfig({ bgmVolume: Number(e.target.value) / 100 })}
                  />
                </div>

                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgSfxVol}</strong>
                    <span className="sys-config-val num-tabular">{Math.round(config.sfxVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={Math.round(config.sfxVolume * 100)}
                    className="sys-range"
                    onChange={(e) => updateConfig({ sfxVolume: Number(e.target.value) / 100 })}
                  />
                </div>

                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgMute}</strong>
                  </div>
                  <button
                    type="button"
                    className={`sys-cfg-btn ${config.muted ? 'is-muted' : ''}`}
                    onClick={() => updateConfig({ muted: !config.muted })}
                  >
                    {config.muted ? ui.cfgMutedBtn : ui.cfgUnmutedBtn}
                  </button>
                </div>

                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgGuide}</strong>
                  </div>
                  <button
                    type="button"
                    className={`sys-cfg-btn ${config.historyGuideEnabled ? 'is-active' : ''}`}
                    onClick={() => {
                      playClick();
                      updateConfig({ historyGuideEnabled: !config.historyGuideEnabled });
                    }}
                  >
                    {config.historyGuideEnabled ? ui.cfgGuideOn : ui.cfgGuideOff}
                  </button>
                </div>

                <div className="sys-config-row">
                  <div className="sys-config-label">
                    <strong>{ui.cfgHints}</strong>
                  </div>
                  <button
                    type="button"
                    className={`sys-cfg-btn ${config.showHints ? 'is-active' : ''}`}
                    onClick={() => {
                      playClick();
                      updateConfig({ showHints: !config.showHints });
                    }}
                  >
                    {config.showHints ? ui.cfgHintsOn : ui.cfgHintsOff}
                  </button>
                </div>
              </div>
            </div>

            <div className="sys-config-preview-wrap">
              <div
                className="sys-config-preview"
                style={{
                  background: `linear-gradient(90deg, rgba(18, 16, 15, 0) 0%, rgba(18, 16, 15, ${config.boxOpacity}) 5%, rgba(18, 16, 15, ${config.boxOpacity}) 95%, rgba(18, 16, 15, 0) 100%)`,
                }}
              >
                {ui.cfgPreview}
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="sys-footer">
        <div className="sys-footer-left">
          {activeModal === 'log' && history.length > 0 && (
            <button
              type="button"
              className="sys-footer-btn"
              onClick={() => {
                closeModal();
                rollback();
              }}
            >
              {ui.rollbackBtn}
            </button>
          )}
          {activeModal === 'config' && (
            <button
              type="button"
              className="sys-footer-btn"
              onClick={() => {
                playClick();
                resetConfig();
              }}
            >
              {ui.cfgReset}
            </button>
          )}
        </div>
        <button
          type="button"
          className="sys-footer-btn is-primary"
          onClick={() => {
            playCancel();
            closeModal();
          }}
        >
          {ui.returnBtn}
        </button>
      </footer>
    </div>
  );
}
