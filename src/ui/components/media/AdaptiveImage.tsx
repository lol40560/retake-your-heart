import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { useGameStore } from '../../../store/useGameStore';
import {
  LOW_RES_TIMEOUT_MS,
  enqueueQuietHighResUpgrade,
  isHighResLoaded,
  markHighResLoaded,
  resolveInitialImageSrc,
  subscribeLowResMode,
  toLowResUrl,
  triggerLowResMode,
} from '../../../utils/lowResFallback';

export interface AdaptiveImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
}

/**
 * Drop-in `<img>` that tries full-res PNG first, automatically falls back
 * to its lightweight `assets_low/.../*.webp` copy after 10 seconds if still
 * unloaded, then quietly preloads the full-res PNG in the background (when
 * bandwidth is abundant) and upgrades seamlessly on the next transition.
 */
export function AdaptiveImage({ src, onLoad, onError, ...rest }: AdaptiveImageProps) {
  const screen = useGameStore((s) => s.screen);
  const currentNodeId = useGameStore((s) => s.currentNodeId);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [activeSrc, setActiveSrc] = useState(() => resolveInitialImageSrc(src));
  const triedLowResRef = useRef(false);

  useEffect(() => {
    const initial = resolveInitialImageSrc(src);
    triedLowResRef.current = initial !== src;
    setActiveSrc(initial);
    if (initial !== src) {
      enqueueQuietHighResUpgrade(src);
    }
  }, [src]);

  // Upgrade seamlessly on screen / node transitions once the high-res bitmap is decoded
  useEffect(() => {
    if (activeSrc !== src && isHighResLoaded(src)) {
      triedLowResRef.current = false;
      setActiveSrc(src);
    }
  }, [screen, currentNodeId, src, activeSrc]);

  useEffect(() => {
    const lowSrc = toLowResUrl(src);
    if (!lowSrc || activeSrc === lowSrc) return;

    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      markHighResLoaded(src);
      return;
    }

    const switchToLow = () => {
      if (triedLowResRef.current) return;
      triedLowResRef.current = true;
      setActiveSrc(lowSrc);
      enqueueQuietHighResUpgrade(src);
    };

    const unsubscribe = subscribeLowResMode(switchToLow);
    const timer = window.setTimeout(() => {
      const current = imgRef.current;
      if (current && current.complete && current.naturalWidth > 0) {
        markHighResLoaded(src);
        return;
      }
      switchToLow();
      triggerLowResMode();
    }, LOW_RES_TIMEOUT_MS);

    return () => {
      unsubscribe();
      window.clearTimeout(timer);
    };
  }, [src, activeSrc]);

  return (
    <img
      {...rest}
      ref={imgRef}
      src={activeSrc}
      onLoad={(e) => {
        if (activeSrc === src) {
          markHighResLoaded(src);
        }
        onLoad?.(e);
      }}
      onError={(e) => {
        const lowSrc = toLowResUrl(src);
        if (lowSrc && activeSrc === src && !triedLowResRef.current) {
          triedLowResRef.current = true;
          setActiveSrc(lowSrc);
          enqueueQuietHighResUpgrade(src);
          return;
        }
        onError?.(e);
      }}
    />
  );
}
