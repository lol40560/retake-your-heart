export const LOW_RES_TIMEOUT_MS = 10_000;

const loadedHighResUrls = new Set<string>();
const subscribers = new Set<() => void>();
let lowResMode = false;

/**
 * Map a full-res PNG asset URL (`assets/{bg,cg,sprites,props}/...png`)
 * to its lightweight WebP mirror (`assets_low/{bg,cg,sprites,props}/...webp`).
 */
export function toLowResUrl(url: string): string | null {
  if (!url) return null;
  const match = url.match(/^(.*?)assets\/(bg|cg|sprites|props)\/(.+)\.png(\?.*)?$/i);
  if (!match) return null;
  const [, prefix, category, rest, query = ''] = match;
  return `${prefix}assets_low/${category}/${rest}.webp${query}`;
}

export function isLowResMode(): boolean {
  return lowResMode;
}

export function isHighResLoaded(url: string): boolean {
  return loadedHighResUrls.has(url);
}

export function markHighResLoaded(url: string) {
  if (!url) return;
  loadedHighResUrls.add(url);
}

export function triggerLowResMode() {
  if (lowResMode) return;
  lowResMode = true;
  subscribers.forEach((cb) => cb());
}

export function subscribeLowResMode(cb: () => void): () => void {
  subscribers.add(cb);
  return () => {
    subscribers.delete(cb);
  };
}

/**
 * Choose initial URL: stay on full-res unless low-res mode has already kicked in
 * AND this specific image hasn't already finished loading in full resolution.
 */
export function resolveInitialImageSrc(url: string): string {
  if (!url) return url;
  if (lowResMode && !loadedHighResUrls.has(url)) {
    return toLowResUrl(url) ?? url;
  }
  return url;
}
