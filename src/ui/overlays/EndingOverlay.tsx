import { useEffect, useState } from 'react';
import { audioManager } from '../../audio/AudioManager';
import { BACKGROUND_ASSETS, CG_ASSETS, PROP_ASSETS } from '../../data/assets';
import { CREATOR } from '../../data/creator';
import { ENDINGS_CATALOG, ENDINGS_MAP } from '../../data/script/endings';
import { STORY_NODE_MAP } from '../../data/script';
import { getUi, localizeEnding } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { generateEndingStoryBlob, triggerBlobDownload } from '../../utils/generateEndingCard';
import { AdaptiveImage } from '../components/media/AdaptiveImage';

export function EndingOverlay() {
  const endingId = useGameStore((s) => s.activeEndingId);
  const currentNodeId = useGameStore((s) => s.currentNodeId);
  const gameState = useGameStore((s) => s.state);
  const retreatFromBadEnd = useGameStore((s) => s.retreatFromBadEnd);
  const goToTitle = useGameStore((s) => s.goToTitle);
  const openModal = useGameStore((s) => s.openModal);
  const locale = useGameStore((s) => s.locale);
  const ui = getUi(locale).ending;

  const [exporting, setExporting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const node = endingId ? STORY_NODE_MAP[currentNodeId] : undefined;
  const isBadRetreat = Boolean(node?.isBadEndRetreat);

  useEffect(() => {
    if (endingId && isBadRetreat) {
      audioManager.playSfx('sfx_stamp_thud', 0.8);
    }
  }, [endingId, isBadRetreat]);

  if (!endingId) return null;
  const meta = localizeEnding(ENDINGS_MAP[endingId], locale);
  const backdropSrc = meta.cg ? CG_ASSETS[meta.cg].path : BACKGROUND_ASSETS[meta.bg].path;

  const shareUrl = typeof window !== 'undefined' ? window.location.href.split('#')[0] : '';
  const shareText = ui.shareText({
    isBad: isBadRetreat,
    title: meta.title,
    code: meta.code,
    xuechi: gameState.xuechiCount,
    unlocked: gameState.unlockedEndings.length,
    total: ENDINGS_CATALOG.length,
    handle: CREATOR.xHandle,
    url: shareUrl,
  });

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((prev) => (prev === msg ? null : prev)), 2400);
  };

  const handleStoryCard = async () => {
    if (exporting) return;
    audioManager.playSfx('sfx_ui_click', 0.72);
    setExporting(true);
    try {
      const blob = await generateEndingStoryBlob(
        meta,
        gameState,
        isBadRetreat,
        ENDINGS_CATALOG.length,
        locale
      );
      if (!blob) return;
      const fileName = `whampoa-story-${meta.id}.png`;
      const file = new File([blob], fileName, { type: 'image/png' });
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] }) &&
        typeof navigator.share === 'function'
      ) {
        try {
          await navigator.share({ files: [file], title: meta.title, text: shareText });
          showNotice(ui.noticeShared);
          return;
        } catch {
          // fall back to download
        }
      }
      triggerBlobDownload(blob, fileName);
      showNotice(ui.noticeDownloaded(fileName));
    } finally {
      setExporting(false);
    }
  };

  const openSharePopup = (url: string) => {
    audioManager.playSfx('sfx_ui_click', 0.65);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    audioManager.playSfx('sfx_ui_click', 0.65);
    try {
      await navigator.share({
        title: `${meta.title}`,
        text: shareText,
        url: shareUrl,
      });
    } catch {
      // cancelled
    }
  };

  const handleCopy = async () => {
    audioManager.playSfx('sfx_ui_click', 0.65);
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showNotice(ui.noticeCopyFail);
    }
  };

  const surfLabel =
    gameState.surfaceAffection >= 0
      ? `+${gameState.surfaceAffection}`
      : String(gameState.surfaceAffection);

  return (
    <div
      className={`ending-fullscreen ${isBadRetreat ? 'is-bad' : 'is-good'}`}
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
    >
      <AdaptiveImage src={backdropSrc} alt="" aria-hidden="true" className="ending-bg-img" />
      <div className="ending-bg-scrim" aria-hidden="true" />

      <div className={`ending-card ${isBadRetreat ? 'is-bad' : ''}`}>
        <img
          src={PROP_ASSETS.prop_seal_secret}
          alt="Secret seal"
          className="ending-bad-seal"
        />

        <div className="ending-code num-tabular">
          {meta.code} ・ {isBadRetreat ? ui.badCategory : ui.goodCategory}
        </div>
        <h2 className="ending-title">{meta.title}</h2>
        <p className="ending-sub">{meta.subtitle}</p>
        <p className="ending-quote">
          {locale === 'en' ? `“${meta.quote}”` : `「${meta.quote}」`}
        </p>
        <p className="ending-desc">{meta.description}</p>

        <div className="ending-stats-strip num-tabular">
          <span>{ui.statVengeance(gameState.xuechiCount)}</span>
          <span className="ending-stat-dot">·</span>
          <span>{ui.statAffection(surfLabel, gameState.trueAffection)}</span>
          <span className="ending-stat-dot">·</span>
          <span>{ui.statArchive(gameState.unlockedEndings.length, ENDINGS_CATALOG.length)}</span>
        </div>

        <div className="ending-actions">
          {isBadRetreat ? (
            <button type="button" className="sakura-btn sakura-btn-danger sakura-btn-md" onClick={retreatFromBadEnd}>
              {ui.retreatBtn}
            </button>
          ) : (
            <>
              <button type="button" className="sakura-btn sakura-btn-primary sakura-btn-md" onClick={() => openModal('gallery')}>
                {ui.archiveBtn}
              </button>
              <button type="button" className="sakura-btn sakura-btn-paper sakura-btn-md" onClick={goToTitle}>
                {ui.titleBtn}
              </button>
            </>
          )}
        </div>

        <div className="ending-share-bar" aria-label="Share">
          <button
            type="button"
            className="ending-share-btn"
            disabled={exporting}
            onClick={handleStoryCard}
          >
            {exporting ? ui.storyBusy : ui.storyBtn}
          </button>
          <span className="ending-share-sep" aria-hidden="true">·</span>
          <button
            type="button"
            className="ending-share-btn"
            onClick={() =>
              openSharePopup(
                `https://www.threads.net/intent/post?text=${encodeURIComponent(shareText)}`
              )
            }
          >
            Threads
          </button>
          <span className="ending-share-sep" aria-hidden="true">·</span>
          <button
            type="button"
            className="ending-share-btn"
            onClick={() =>
              openSharePopup(
                `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`
              )
            }
          >
            X
          </button>
          <span className="ending-share-sep" aria-hidden="true">·</span>
          <button
            type="button"
            className="ending-share-btn"
            onClick={() =>
              openSharePopup(
                `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(
                  shareUrl
                )}&text=${encodeURIComponent(shareText)}`
              )
            }
          >
            LINE
          </button>
          {canNativeShare && (
            <>
              <span className="ending-share-sep" aria-hidden="true">·</span>
              <button type="button" className="ending-share-btn" onClick={handleNativeShare}>
                {ui.moreShareBtn}
              </button>
            </>
          )}
          <span className="ending-share-sep" aria-hidden="true">·</span>
          <button type="button" className="ending-share-btn" onClick={handleCopy}>
            {copied ? ui.copiedBtn : ui.copyBtn}
          </button>
        </div>

        {notice && <div className="ending-share-notice">{notice}</div>}
      </div>
    </div>
  );
}
