import { useEffect } from 'react';
import { STORY_NODE_MAP } from './data/script';
import { useGameStore } from './store/useGameStore';
import { LandingPage } from './ui/LandingPage';
import { VnStage } from './ui/VnStage';
import { SystemModals } from './ui/overlays/SystemModals';

export default function App() {
  const screen = useGameStore((s) => s.screen);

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
      <div className="vn-canvas">
        {screen === 'title' ? <LandingPage /> : <VnStage />}
        <SystemModals />
      </div>
    </div>
  );
}
