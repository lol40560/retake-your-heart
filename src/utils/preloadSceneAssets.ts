import { BACKGROUND_ASSETS, CG_ASSETS, PROP_ASSETS, SPRITE_ASSETS } from '../data/assets';
import { STORY_NODE_MAP } from '../data/script';
import { NODE_CUTIN_MAP } from '../store/useGameStore';
import { resolveInitialImageSrc } from './lowResFallback';

const MAX_VISITED_NODES = 14;
const MAX_CACHED_IMAGES = 24;

const preloadedUrls = new Set<string>();
const warmImageCache: Array<{ key: string; img: HTMLImageElement }> = [];

function warmImage(url: string) {
  const targetUrl = resolveInitialImageSrc(url);
  if (!targetUrl || preloadedUrls.has(targetUrl)) return;
  preloadedUrls.add(targetUrl);

  const img = new Image();
  img.decoding = 'async';
  img.src = targetUrl;
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {
      // ignore decode failures for off-screen prefetch
    });
  }

  warmImageCache.push({ key: targetUrl, img });
  if (warmImageCache.length > MAX_CACHED_IMAGES) {
    const evicted = warmImageCache.shift();
    if (evicted) {
      preloadedUrls.delete(evicted.key);
    }
  }
}

export function preloadUpcomingNodeAssets(currentNodeId: string, depth = 4) {
  if (typeof window === 'undefined' || !currentNodeId) return;

  const start = STORY_NODE_MAP[currentNodeId];
  if (!start) return;

  const visited = new Set<string>([currentNodeId]);
  const queue: Array<{ id: string; dist: number }> = [];

  if (start.next) queue.push({ id: start.next, dist: 1 });
  if (start.choices) {
    for (const c of start.choices) {
      if (c.next) queue.push({ id: c.next, dist: 1 });
    }
  }

  while (queue.length > 0 && visited.size < MAX_VISITED_NODES) {
    const item = queue.shift()!;
    if (item.dist > depth || visited.has(item.id)) continue;
    visited.add(item.id);

    const node = STORY_NODE_MAP[item.id];
    if (!node) continue;

    if (node.bg && BACKGROUND_ASSETS[node.bg]) {
      warmImage(BACKGROUND_ASSETS[node.bg].path);
    }
    if (node.cg && CG_ASSETS[node.cg]) {
      warmImage(CG_ASSETS[node.cg].path);
    }
    if (node.sprites) {
      for (const sp of node.sprites) {
        const meta = SPRITE_ASSETS[sp.key];
        if (meta) warmImage(meta.path);
      }
    }
    const cutIn = NODE_CUTIN_MAP[node.id];
    if (cutIn && PROP_ASSETS[cutIn]) {
      warmImage(PROP_ASSETS[cutIn]);
    }

    if (item.dist < depth) {
      if (node.next) queue.push({ id: node.next, dist: item.dist + 1 });
      if (node.choices) {
        for (const c of node.choices) {
          if (c.next) queue.push({ id: c.next, dist: item.dist + 1 });
        }
      }
    }
  }
}
