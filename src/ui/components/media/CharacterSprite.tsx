import { useEffect, useState, type CSSProperties } from 'react';
import { CHARACTERS, SPRITE_ASSETS } from '../../../data/assets';
import type { SpritePlacement } from '../../../types/game';
import { AdaptiveImage } from './AdaptiveImage';
import { failedImageCache } from './failedImageCache';

export interface CharacterSpriteProps {
  placement: SpritePlacement;
  focusState: 'active' | 'inactive' | 'neutral';
  popSeq?: number;
}

export function CharacterSprite({ placement, focusState, popSeq = 0 }: CharacterSpriteProps) {
  const meta = SPRITE_ASSETS[placement.key];
  const charMeta = CHARACTERS[meta.characterId];
  const [failed, setFailed] = useState(() => failedImageCache.has(meta.path));
  const [popping, setPopping] = useState(false);

  useEffect(() => {
    setFailed(failedImageCache.has(meta.path));
  }, [meta.path]);

  useEffect(() => {
    if (popSeq <= 0) return;
    setPopping(false);
    const raf = window.requestAnimationFrame(() => {
      setPopping(true);
    });
    const t = window.setTimeout(() => {
      setPopping(false);
    }, 240);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [popSeq]);

  const style = {
    '--sprite-accent': charMeta.accent,
  } as CSSProperties;

  return (
    <div
      className={`vn-portrait-slot pos-${placement.position} is-${focusState}`}
      data-sprite-key={placement.key}
      style={style}
    >
      <div className={`vn-portrait-motion ${popping ? 'is-popping' : ''}`}>
        {!failed ? (
          <AdaptiveImage
            key={meta.path}
            src={meta.path}
            alt={`${charMeta.name} - ${meta.label}`}
            className="vn-portrait-img"
            decoding="async"
            style={placement.flipX ? { transform: 'scaleX(-1)' } : undefined}
            onError={() => {
              failedImageCache.add(meta.path);
              setFailed(true);
            }}
          />
        ) : (
          <div className="vn-sprite-fallback" aria-label={`${charMeta.name} ${meta.label} 占位立繪`}>
            <div className="vn-sprite-silhouette">
              <div className="vn-sprite-head" />
              <div className="vn-sprite-torso" />
            </div>
            <div className="vn-sprite-fallback-meta">
              <span className="vn-sprite-fallback-name">{charMeta.name}</span>
              <span className="vn-sprite-fallback-expr">表情：{meta.label}</span>
              <span className="vn-sprite-fallback-outfit">{meta.outfit}</span>
              <span className="vn-sprite-fallback-file">{meta.expectedFile}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
