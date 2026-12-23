import { useEffect, useState } from 'react';
import { CG_ASSETS, type CgId } from '../../../data/assets';
import { AdaptiveImage } from './AdaptiveImage';
import { failedImageCache } from './failedImageCache';

export interface CgLayerProps {
  id: CgId;
}

export function CgLayer({ id }: CgLayerProps) {
  const meta = CG_ASSETS[id];
  const [failed, setFailed] = useState(() => failedImageCache.has(meta.path));

  useEffect(() => {
    setFailed(failedImageCache.has(meta.path));
  }, [meta.path]);

  const [c1, c2, c3] = meta.palette;
  const gradient = `linear-gradient(145deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`;

  return (
    <div className="vn-cg-stage" data-cg-id={id}>
      {!failed ? (
        <AdaptiveImage
          key={meta.path}
          src={meta.path}
          alt={meta.title}
          className="vn-cg-img"
          decoding="async"
          onError={() => {
            failedImageCache.add(meta.path);
            setFailed(true);
          }}
        />
      ) : (
        <div className="vn-cg-fallback" style={{ background: gradient }}>
          <div className="vn-cg-fallback-frame">
            <span className="vn-cg-fallback-badge">EVENT CG 佔位（16:9）</span>
            <h2 className="vn-cg-fallback-title">{meta.title}</h2>
            <p className="vn-cg-fallback-desc">{meta.description}</p>
            <span className="vn-cg-fallback-file">預期檔名：{meta.expectedFile}</span>
          </div>
        </div>
      )}
    </div>
  );
}
