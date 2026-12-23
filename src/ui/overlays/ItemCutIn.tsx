import { useEffect, useState } from 'react';
import { PROP_ASSETS, type PropKey } from '../../data/assets';
import { useGameStore } from '../../store/useGameStore';
import { AdaptiveImage } from '../components/media/AdaptiveImage';

type CutInMode = 'table' | 'spotlight';

const TABLE_PROPS = new Set<PropKey>(['prop_beef_noodle', 'prop_braised_pork']);

function getCutInMode(prop: PropKey): CutInMode {
  return TABLE_PROPS.has(prop) ? 'table' : 'spotlight';
}

export function ItemCutIn() {
  const activeCutIn = useGameStore((s) => s.activeCutIn);
  const [renderedProp, setRenderedProp] = useState<PropKey | null>(activeCutIn);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (activeCutIn) {
      setRenderedProp(activeCutIn);
      setIsExiting(false);
      return;
    }
    if (!renderedProp) return;
    setIsExiting(true);
    const t = window.setTimeout(() => {
      setRenderedProp(null);
      setIsExiting(false);
    }, 220);
    return () => window.clearTimeout(t);
  }, [activeCutIn, renderedProp]);

  if (!renderedProp) return null;

  const mode = getCutInMode(renderedProp);

  if (mode === 'table') {
    return (
      <div
        key={renderedProp}
        className={`item-cutin is-table ${isExiting ? 'is-exiting' : ''}`}
        aria-hidden="true"
      >
        <AdaptiveImage src={PROP_ASSETS[renderedProp]} alt="" className="item-cutin-img" />
      </div>
    );
  }

  return (
    <div
      key={renderedProp}
      className={`item-cutin is-spotlight ${isExiting ? 'is-exiting' : ''}`}
      aria-hidden="true"
    >
      <div className="item-cutin-glow">
        <AdaptiveImage src={PROP_ASSETS[renderedProp]} alt="" className="item-cutin-img" />
      </div>
    </div>
  );
}
