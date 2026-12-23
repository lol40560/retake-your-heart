import { useEffect } from 'react';
import { BACKGROUND_ASSETS, CG_ASSETS, assetUrl } from './data/assets';
import { STORY_NODE_MAP } from './data/script';
import { useGameStore } from './store/useGameStore';
import { LandingPage } from './ui/LandingPage';
import { VnStage } from './ui/VnStage';
import { SystemModals } from './ui/overlays/SystemModals';
import { toLowResUrl } from './utils/lowResFallback';

const TITLE_AMBIENT_PATH = assetUrl('assets/bg/bg_festival_avenue.png');

export default function App() {
  const screen = useGameStore((s) => s.screen);
  const locale = useGameStore((s) => s.locale);
  const activeBg = useGameStore((s) => s.activeBg);
  const activeCg = useGameStore((s) => s.activeCg);

  const rawAmbientSrc =
    screen === 'title'
      ? TITLE_AMBIENT_PATH
      : activeCg
      ? CG_ASSETS[activeCg].path
      : BACKGROUND_ASSETS[activeBg].path;
  const ambientSrc = toLowResUrl(rawAmbientSrc) ?? rawAmbientSrc;

  useEffect(() => {
    const isDevOrPreview =
      import.meta.env.DEV ||
      import.meta.env.VITE_ENABLE_DEV_JUMP === 'true' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    if (!isDevOrPreview) return;

    const params = new URLSearchParams(window.location.search);
    const nodeParam = params.get('node');
    if (nodeParam && STORY_NODE_MAP[nodeParam]) {
      useGameStore.getState().jumpToNode(nodeParam);
      return;
    }

    const chapterParam = params.get('chapter');
    if (chapterParam) {
      const ch = Number.parseInt(chapterParam, 10);
      if (ch >= 1 && ch <= 5) {
        useGameStore.getState().jumpToChapter(ch as 1 | 2 | 3 | 4 | 5);
      }
    }
  }, []);

  return (
    <div className="vn-viewport-outer">
      <div
        className="vn-ambient-backdrop"
        style={{ backgroundImage: `url(${ambientSrc})` }}
        aria-hidden="true"
      />
      <div className="vn-canvas">
        {screen === 'title' ? <LandingPage /> : <VnStage />}
        <SystemModals />
      </div>
      <aside className="vn-rotate-hint" aria-live="polite">
        <span className="vn-rotate-glyph" aria-hidden="true">↻</span>
        <span>
          {locale === 'en'
            ? 'Rotate your phone to landscape for the best 16:9 experience'
            : '建議將手機橫放，以獲得最佳 16:9 全螢幕體驗'}
        </span>
      </aside>
    </div>
  );
}
