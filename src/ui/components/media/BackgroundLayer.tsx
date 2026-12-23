import { useEffect, useState } from 'react';
import { BACKGROUND_ASSETS, type BackgroundId } from '../../../data/assets';
import { AdaptiveImage } from './AdaptiveImage';
import { failedImageCache } from './failedImageCache';

export interface BackgroundLayerProps {
  id: BackgroundId;
}

export function BackgroundLayer({ id }: BackgroundLayerProps) {
  const meta = BACKGROUND_ASSETS[id];
  const [failed, setFailed] = useState(() => failedImageCache.has(meta.path));

  useEffect(() => {
    setFailed(failedImageCache.has(meta.path));
  }, [meta.path]);

  const [c1, c2, c3] = meta.palette;
  const gradient = `linear-gradient(160deg, ${c1} 0%, ${c2} 52%, ${c3} 100%)`;

  return (
    <div className="vn-bg-layer" data-bg-id={id}>
      {!failed ? (
        <AdaptiveImage
          key={meta.path}
          src={meta.path}
          alt={meta.label}
          className="vn-bg-img"
          decoding="async"
          onError={() => {
            failedImageCache.add(meta.path);
            setFailed(true);
          }}
        />
      ) : (
        <div className="vn-bg-fallback" style={{ background: gradient }}>
          <div className="vn-bg-fallback-pattern" />
          <div className="vn-bg-fallback-tag">
            <span className="vn-bg-fallback-title">背景佔位：{meta.label}</span>
            <span className="vn-bg-fallback-desc">{meta.description}</span>
            <span className="vn-bg-fallback-file">預期檔名：{meta.expectedFile}</span>
          </div>
        </div>
      )}
      <div className={`vn-scrim is-${meta.mood}`} />
    </div>
  );
}
