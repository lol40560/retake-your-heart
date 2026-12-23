import { useEffect } from 'react';
import { audioManager } from '../../audio/AudioManager';
import { PROP_ASSETS } from '../../data/assets';
import { buildLocalizedDiaryEntry } from '../../i18n/diariesEn';
import { getUi } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { SakuraButton } from '../components/sakura';

export function DiaryModal() {
  const diaryId = useGameStore((s) => s.activeDiaryId);
  const flags = useGameStore((s) => s.state.flags);
  const xuechiCount = useGameStore((s) => s.state.xuechiCount);
  const closeDiary = useGameStore((s) => s.closeDiary);
  const locale = useGameStore((s) => s.locale);
  const ui = getUi(locale).diary;
  const isEn = locale === 'en';

  useEffect(() => {
    if (!diaryId) return;
    audioManager.playSfx('sfx_page_turn', 0.85);
    const stampTimer = window.setTimeout(() => {
      audioManager.playSfx('sfx_stamp_thud', 0.75);
    }, 180);
    return () => window.clearTimeout(stampTimer);
  }, [diaryId]);

  if (!diaryId) return null;
  const entry = buildLocalizedDiaryEntry(diaryId, flags, locale);
  const isDark = entry.theme === 'dark_leather';

  const handleClose = () => {
    if (!isDark && entry.xuechiDelta > 0) {
      audioManager.playSfx('sfx_brush_write', 0.7);
    } else {
      audioManager.playSfx('sfx_page_turn', 0.75);
    }
    closeDiary();
  };

  return (
    <div
      className="diary-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={entry.bookTitle}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className={`diary-card is-${entry.theme} ${isEn ? 'is-en' : ''}`}
        style={
          !isDark
            ? { backgroundImage: `url('${PROP_ASSETS.prop_diary_paper}')` }
            : undefined
        }
      >
        <div className="diary-header">
          <div className="diary-title-group">
            <h3>{isEn ? entry.bookTitle : `《${entry.bookTitle}》`}</h3>
            <small>
              {entry.dateLabel} ・ {ui.weatherLabel}
              {entry.weatherLabel}
            </small>
          </div>

          <div className="diary-stamp-wrap">
            {!isDark && (
              <img
                src={PROP_ASSETS.prop_goldfish_sticker}
                alt="Goldfish sticker"
                className="diary-goldfish-img"
              />
            )}
            <img
              src={PROP_ASSETS.prop_seal_secret}
              alt={entry.stampText}
              className="diary-seal-img"
            />
          </div>
        </div>

        {/* zh-TW: Vertical Zhu-Si-Lan red grid | en: Horizontal parchment note inside double red border */}
        <div className="diary-vertical-stage s3-scroll-thin">
          <div className={isEn ? 'diary-horizontal-body' : 'diary-vertical-body'}>
            {entry.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="diary-closing">{entry.closing}</p>
          </div>
        </div>

        <div className="diary-footer">
          <span className="diary-sticker-note">
            {entry.stickerNote}
            {!isDark &&
              entry.xuechiDelta > 0 &&
              ui.xuechiPending(entry.xuechiDelta, xuechiCount + entry.xuechiDelta)}
          </span>
          <SakuraButton variant={isDark ? 'danger' : 'paper'} size="sm" onClick={handleClose}>
            {ui.closeBtn}
          </SakuraButton>
        </div>
      </div>
    </div>
  );
}
