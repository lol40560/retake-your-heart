import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import {
  LOW_RES_TIMEOUT_MS,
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
 * Drop-in `<img>` that tries full-res PNG first, and automatically falls back
 * to its lightweight `assets_low/.../*.webp` copy if it hasn't finished loading
 * within 10 seconds (switching all other unloaded images as well).
 */
export function AdaptiveImage({ src, onLoad, onError, ...rest }: AdaptiveImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [activeSrc, setActiveSrc] = useState(() => resolveInitialImageSrc(src));
  const triedLowResRef = useRef(false);

  useEffect(() => {
    const initial = resolveInitialImageSrc(src);
    triedLowResRef.current = initial !== src;
    setActiveSrc(initial);
  }, [src]);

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
          return;
        }
        onError?.(e);
      }}
    />
  );
}
