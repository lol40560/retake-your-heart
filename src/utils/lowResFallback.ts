export const LOW_RES_TIMEOUT_MS = 10_000;
const QUIET_HIGHRES_TIMEOUT_MS = 12_000;
const MAX_WARM_HIGHRES = 36;
const MAX_BG_SLOW_ERRORS = 2;

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
}

const loadedHighResUrls = new Set<string>();
const subscribers = new Set<() => void>();
const quietQueue: string[] = [];
const queuedOrLoading = new Set<string>();
const warmHighResCache = new Map<string, HTMLImageElement>();

let lowResMode = false;
let bgInFlight = false;
let bgSlowCount = 0;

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
 * Detect whether the device appears to have abundant Wi-Fi / broadband bandwidth
 * and is not on Data Saver or slow cellular.
 */
export function hasAbundantBandwidth(): boolean {
  if (bgSlowCount >= MAX_BG_SLOW_ERRORS) return false;
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
  if (!conn) return true;
  if (conn.saveData) return false;
  if (conn.effectiveType && ['slow-2g', '2g', '3g'].includes(conn.effectiveType)) {
    return false;
  }
  if (typeof conn.downlink === 'number' && conn.downlink < 2.5) {
    return false;
  }
  return true;
}

function retainWarmHighRes(url: string, img: HTMLImageElement) {
  if (warmHighResCache.has(url)) {
    warmHighResCache.delete(url);
  }
  warmHighResCache.set(url, img);
  if (warmHighResCache.size > MAX_WARM_HIGHRES) {
    const oldest = warmHighResCache.keys().next().value;
    if (oldest) warmHighResCache.delete(oldest);
  }
}

function scheduleIdle(cb: () => void) {
  if (typeof window === 'undefined') return;
  const win = window as Window & {
    requestIdleCallback?: (fn: () => void, opts?: { timeout?: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(cb, { timeout: 1500 });
  } else {
    window.setTimeout(cb, 250);
  }
}

function pumpQuietQueue() {
  if (bgInFlight || quietQueue.length === 0) return;
  if (!hasAbundantBandwidth()) {
    quietQueue.length = 0;
    queuedOrLoading.clear();
    return;
  }

  bgInFlight = true;
  scheduleIdle(() => {
    const url = quietQueue.shift();
    if (!url || loadedHighResUrls.has(url) || !hasAbundantBandwidth()) {
      if (url) queuedOrLoading.delete(url);
      bgInFlight = false;
      if (quietQueue.length > 0 && hasAbundantBandwidth()) pumpQuietQueue();
      return;
    }

    const img = new Image();
    img.decoding = 'async';
    try {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'low';
    } catch {
      // ignore unsupported fetchPriority
    }

    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      queuedOrLoading.delete(url);
      if (ok) {
        markHighResLoaded(url);
        retainWarmHighRes(url, img);
      } else {
        bgSlowCount += 1;
      }
      bgInFlight = false;
      if (quietQueue.length > 0 && hasAbundantBandwidth()) {
        pumpQuietQueue();
      }
    };

    const timer = window.setTimeout(() => {
      img.src = '';
      finish(false);
    }, QUIET_HIGHRES_TIMEOUT_MS);

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => finish(true))
          .catch(() => finish(true));
      } else {
        finish(true);
      }
    };
    img.onerror = () => finish(false);
    img.src = url;
  });
}

/**
 * Queue a high-res PNG to load quietly in the background (1 at a time, low priority).
 * Once decoded, it will be swapped in seamlessly on the next screen/node transition.
 */
export function enqueueQuietHighResUpgrade(url: string) {
  if (!url || loadedHighResUrls.has(url) || queuedOrLoading.has(url)) return;
  if (!hasAbundantBandwidth()) return;
  queuedOrLoading.add(url);
  quietQueue.push(url);
  pumpQuietQueue();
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
