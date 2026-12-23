import { BACKGROUND_ASSETS, CG_ASSETS, PROP_ASSETS } from '../data/assets';
import { CREATOR } from '../data/creator';
import type { Locale } from '../i18n';
import type { EndingMeta, GameState } from '../types/game';

const STORY_W = 1080;
const STORY_H = 1920;

const INK_MAIN = '#1C1915';
const INK_SUB = '#3B342B';
const INK_RED = '#9E2A22';
const PAPER_CENTER = '#EDE2C8';
const PAPER_EDGE = '#D8C39B';

const CHAR_ROUTE_LABELS: Record<string, { zh: string; en: string }> = {
  jieshi: { zh: '介石醬', en: 'JIESHI-CHAN' },
  xueliang: { zh: '少帥學良', en: 'YOUNG MARSHAL XUELIANG' },
  runzhi: { zh: '毛潤之', en: 'RUNZHI MAO' },
  yunong: { zh: '雨農', en: 'YUNONG' },
  meiling: { zh: '美齡學姊', en: 'MEILING-SENPAI' },
};

const CJK_NO_LINE_START = new Set([
  '，', '。', '、', '；', '：', '！', '？', '）', '」', '』', '】', '〉', '》', '…', '—', '・', '．',
]);

const VERT_ROTATE_CHARS = new Set([
  '「', '」', '『', '』', '（', '）', '《', '》', '〈', '〉', '—', '…', '～', '－',
]);

const VERT_OFFSET_CHARS = new Set(['。', '、', '，', '．']);

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  verticalAnchor = 0.48
) {
  const ir = img.naturalWidth / img.naturalHeight;
  const dr = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (ir > dr) {
    sw = img.naturalHeight * dr;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / dr;
    sy = (img.naturalHeight - sh) * verticalAnchor;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function makeRng(seedStart: number) {
  let seed = seedStart >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };
}

function createNewsprintGrainPattern(
  ctx: CanvasRenderingContext2D,
  alphaScale = 1
): CanvasPattern | null {
  const size = 160;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return null;

  const imgData = octx.createImageData(size, size);
  const d = imgData.data;
  const rand = makeRng(19240616);

  for (let i = 0; i < d.length; i += 4) {
    if (rand() < 0.5) {
      d[i] = 48;
      d[i + 1] = 38;
      d[i + 2] = 26;
      d[i + 3] = Math.round((4 + rand() * 9) * alphaScale);
    } else {
      d[i] = 248;
      d[i + 1] = 240;
      d[i + 2] = 220;
      d[i + 3] = Math.round((5 + rand() * 8) * alphaScale);
    }
  }
  octx.putImageData(imgData, 0, 0);

  for (let i = 0; i < 40; i++) {
    const fx = rand() * size;
    const fy = rand() * size;
    const len = 6 + rand() * 14;
    const ang = (rand() - 0.5) * 0.8;
    octx.strokeStyle =
      rand() > 0.45
        ? `rgba(110, 86, 52, ${(0.04 + rand() * 0.05) * alphaScale})`
        : `rgba(255, 248, 232, ${(0.06 + rand() * 0.06) * alphaScale})`;
    octx.lineWidth = 0.7;
    octx.beginPath();
    octx.moveTo(fx, fy);
    octx.lineTo(fx + Math.cos(ang) * len, fy + Math.sin(ang) * len);
    octx.stroke();
  }

  return ctx.createPattern(off, 'repeat');
}

function drawAgedNewsprintBackground(ctx: CanvasRenderingContext2D) {
  const cx = STORY_W / 2;
  const cy = STORY_H / 2;

  const baseGrad = ctx.createRadialGradient(cx, cy * 0.92, 160, cx, cy, 1220);
  baseGrad.addColorStop(0, PAPER_CENTER);
  baseGrad.addColorStop(0.65, '#E4D4B4');
  baseGrad.addColorStop(1, PAPER_EDGE);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, STORY_W, STORY_H);

  const stains = [
    { x: 180, y: 260, r: 240, a: 0.07 },
    { x: 920, y: 420, r: 220, a: 0.055 },
    { x: 140, y: 1480, r: 280, a: 0.075 },
    { x: 880, y: 1620, r: 260, a: 0.065 },
    { x: 560, y: 980, r: 320, a: 0.04 },
  ];
  for (const s of stains) {
    const g = ctx.createRadialGradient(s.x, s.y, 10, s.x, s.y, s.r);
    g.addColorStop(0, `rgba(145, 108, 56, ${s.a})`);
    g.addColorStop(0.55, `rgba(155, 118, 66, ${s.a * 0.45})`);
    g.addColorStop(1, 'rgba(155, 118, 66, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, STORY_W, STORY_H);
  }

  const edgeGrad = ctx.createRadialGradient(cx, cy, 480, cx, cy, 1180);
  edgeGrad.addColorStop(0, 'rgba(110, 78, 40, 0)');
  edgeGrad.addColorStop(1, 'rgba(98, 68, 34, 0.24)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, STORY_W, STORY_H);

  const grain = createNewsprintGrainPattern(ctx, 1);
  if (grain) {
    ctx.fillStyle = grain;
    ctx.fillRect(0, 0, STORY_W, STORY_H);
  }
}

function drawDoubleRuleH(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  gap = 5,
  topWidth = 1.4,
  botWidth = 1
) {
  ctx.strokeStyle = INK_MAIN;
  ctx.lineWidth = topWidth;
  ctx.beginPath();
  ctx.moveTo(x1, y + 0.5);
  ctx.lineTo(x2, y + 0.5);
  ctx.stroke();

  ctx.lineWidth = botWidth;
  ctx.beginPath();
  ctx.moveTo(x1, y + gap + 0.5);
  ctx.lineTo(x2, y + gap + 0.5);
  ctx.stroke();
}

function drawRuleH(ctx: CanvasRenderingContext2D, x1: number, x2: number, y: number, width = 1) {
  ctx.strokeStyle = INK_MAIN;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y + 0.5);
  ctx.lineTo(x2, y + 0.5);
  ctx.stroke();
}

function drawRuleV(
  ctx: CanvasRenderingContext2D,
  x: number,
  y1: number,
  y2: number,
  width = 1,
  color = INK_MAIN
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x + 0.5, y1);
  ctx.lineTo(x + 0.5, y2);
  ctx.stroke();
}

function measureTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  letterSpacing: number
): number {
  const chars = Array.from(text);
  if (chars.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < chars.length; i++) {
    total += ctx.measureText(chars[i]).width;
    if (i < chars.length - 1) total += letterSpacing;
  }
  return total;
}

function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  letterSpacing: number,
  align: CanvasTextAlign = 'center'
) {
  const chars = Array.from(text);
  if (chars.length === 0) return;
  const totalW = measureTrackedText(ctx, text, letterSpacing);
  let cursorX = x;
  if (align === 'center') cursorX = x - totalW / 2;
  else if (align === 'right' || align === 'end') cursorX = x - totalW;

  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursorX, y);
    cursorX += ctx.measureText(chars[i]).width + letterSpacing;
  }
  ctx.textAlign = prevAlign;
}

function drawVerticalText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  charStep: number,
  maxCharsPerCol: number,
  colStep: number
) {
  const chars = Array.from(text);
  const prevAlign = ctx.textAlign;
  const prevBase = ctx.textBaseline;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let col = 0;
  let row = 0;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === '\n') {
      col += 1;
      row = 0;
      continue;
    }
    const cx = x - col * colStep;
    const cy = y + row * charStep;

    if (VERT_ROTATE_CHARS.has(ch)) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 2);
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    } else if (VERT_OFFSET_CHARS.has(ch)) {
      ctx.fillText(ch, cx + charStep * 0.28, cy - charStep * 0.28);
    } else if (ch === '・' || ch === '·') {
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1.6, charStep * 0.085), 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillText(ch, cx, cy);
    }

    row += 1;
    if (row >= maxCharsPerCol) {
      col += 1;
      row = 0;
    }
  }

  ctx.textAlign = prevAlign;
  ctx.textBaseline = prevBase;
}

interface WrapResult {
  lines: string[];
  bottomY: number;
  maxLineWidth: number;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
  isWordBased: boolean,
  align: CanvasTextAlign = 'center'
): WrapResult {
  ctx.textAlign = align;
  const lines: string[] = [];

  if (isWordBased) {
    const words = text.split(/\s+/).filter(Boolean);
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const candidate = current ? `${current} ${words[i]}` : words[i];
      if (ctx.measureText(candidate).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) {
          const rest = [current, ...words.slice(i + 1)].join(' ');
          if (ctx.measureText(rest).width > maxWidth) {
            let trimmed = rest;
            while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
              trimmed = trimmed.slice(0, -1).trimEnd();
            }
            lines.push(`${trimmed}…`);
          } else {
            lines.push(rest);
          }
          current = '';
          break;
        }
      } else {
        current = candidate;
      }
    }
    if (current && lines.length < maxLines) {
      lines.push(current);
    }
  } else {
    const chars = Array.from(text);
    let current = '';
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const candidate = current + ch;
      if (ctx.measureText(candidate).width > maxWidth && current.length > 0) {
        if (CJK_NO_LINE_START.has(ch)) {
          const curArr = Array.from(current);
          if (curArr.length > 1) {
            const carried = curArr.pop()!;
            lines.push(curArr.join(''));
            current = carried + ch;
          } else {
            current = candidate;
            continue;
          }
        } else {
          lines.push(current);
          current = ch;
        }
        if (lines.length === maxLines - 1) {
          const rest = current + chars.slice(i + 1).join('');
          if (ctx.measureText(rest).width > maxWidth) {
            let trimmed = rest;
            while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
              trimmed = trimmed.slice(0, -1);
            }
            lines.push(`${trimmed}…`);
          } else {
            lines.push(rest);
          }
          current = '';
          break;
        }
      } else {
        current = candidate;
      }
    }
    if (current && lines.length < maxLines) {
      lines.push(current);
    }
  }

  let maxLineWidth = 0;
  let cursorY = y;
  for (const line of lines) {
    const w = ctx.measureText(line).width;
    if (w > maxLineWidth) maxLineWidth = w;
    ctx.fillText(line, x, cursorY);
    cursorY += lineHeight;
  }

  return { lines, bottomY: cursorY, maxLineWidth };
}

/** Single-frame vintage press photo (retains anime color, subtly printed onto newsprint) */
function drawVintagePressPhoto(
  ctx: CanvasRenderingContext2D,
  artImg: HTMLImageElement | null,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillStyle = '#2B241D';
  ctx.fillRect(x, y, w, h);

  if (artImg) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    ctx.filter = 'saturate(0.86) contrast(1.04)';
    drawCoverImage(ctx, artImg, x, y, w, h, 0.48);
    ctx.filter = 'none';

    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = 'rgba(232, 218, 188, 0.14)';
    ctx.fillRect(x, y, w, h);
    ctx.globalCompositeOperation = 'source-over';

    const photoGrain = createNewsprintGrainPattern(ctx, 0.6);
    if (photoGrain) {
      ctx.fillStyle = photoGrain;
      ctx.fillRect(x, y, w, h);
    }
    ctx.restore();
  }

  ctx.strokeStyle = INK_MAIN;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
}

function drawChinesePoster(
  ctx: CanvasRenderingContext2D,
  meta: EndingMeta,
  state: GameState,
  isBad: boolean,
  totalEndings: number,
  artImg: HTMLImageElement | null,
  sealImg: HTMLImageElement | null
) {
  const serif = '"Noto Serif TC", "Songti TC", "PMingLiU", Georgia, serif';
  const cx = STORY_W / 2;
  const L = 110;
  const R = 970;
  const contentW = R - L; // 860

  const isSecret = meta.code.toUpperCase().startsWith('SECRET');
  const isTrue = meta.id === 'true_end_jieshi' || meta.code.toUpperCase() === 'TRUE END';
  const charName = meta.characterId
    ? CHAR_ROUTE_LABELS[meta.characterId]?.zh ?? '黃埔學園'
    : '黃埔學園';

  // ---- 1. Clean Masthead (Y: 165..384) ----
  drawRuleV(ctx, 164, 186, 324, 1);
  drawRuleV(ctx, 916, 186, 324, 1);

  // Single-column vertical ears (never wrap!)
  ctx.fillStyle = INK_SUB;
  ctx.font = `700 18px ${serif}`;
  drawVerticalText(ctx, '黃埔言論機關', 964, 200, 22, 10, 0);
  drawVerticalText(ctx, '侍從室號外', 116, 209, 23, 10, 0);

  // Top extra tag
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBad ? INK_RED : INK_MAIN;
  ctx.font = `700 18px ${serif}`;
  drawTrackedText(ctx, isBad ? '緊急號外' : '號外', cx, 204, isBad ? 10 : 22, 'center');

  // Giant RTL masthead: 報日埔黃
  ctx.font = `900 92px ${serif}`;
  ctx.fillStyle = 'rgba(28, 25, 21, 0.13)';
  drawTrackedText(ctx, '報日埔黃', cx + 1.5, 275.5, 22, 'center');
  ctx.fillStyle = INK_MAIN;
  drawTrackedText(ctx, '報日埔黃', cx, 274, 22, 'center');

  // Vermilion seal inside center masthead right whitespace (strictly clear of text & rules)
  if (sealImg) {
    ctx.save();
    ctx.translate(838, 258);
    ctx.rotate((-10 * Math.PI) / 180);
    ctx.globalAlpha = 0.72;
    ctx.drawImage(sealImg, -52, -52, 104, 104);
    ctx.restore();
  }

  // Single un-divided era bar
  drawDoubleRuleH(ctx, L, R, 338, 5, 1.4, 1);
  ctx.fillStyle = INK_SUB;
  ctx.font = `500 18px ${serif}`;
  ctx.textBaseline = 'middle';
  drawTrackedText(ctx, '侍從室特派', L + 6, 365, 3, 'left');
  drawTrackedText(ctx, '結局檔案', cx, 365, 5, 'center');
  drawTrackedText(ctx, '黃埔學園紀元', R - 6, 365, 3, 'right');
  drawRuleH(ctx, L, R, 386, 1);

  // ---- 2. Pure Headline (Y: 424..582) ----
  const eyebrow = isBad
    ? `${isSecret ? '隱藏結局' : '戰略轉進'} · ${meta.code}`
    : `${charName} · ${isTrue ? '真結局' : '路線結局'}`;
  ctx.fillStyle = isBad ? INK_RED : INK_SUB;
  ctx.font = `700 22px ${serif}`;
  ctx.textBaseline = 'middle';
  drawTrackedText(ctx, eyebrow, cx, 444, 4, 'center');

  // Strip book-title brackets 《》 for newspaper headline style
  const cleanTitle = meta.title.replace(/[《》]/g, '');
  ctx.fillStyle = INK_MAIN;
  let hlSize = 78;
  ctx.font = `900 ${hlSize}px ${serif}`;
  while (hlSize > 48 && ctx.measureText(cleanTitle).width > contentW) {
    hlSize -= 4;
    ctx.font = `900 ${hlSize}px ${serif}`;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(cleanTitle, cx, 522);

  // ---- 3. Wide Vintage Press Photo CG (Y: 604..1088) — zero caption ----
  drawVintagePressPhoto(ctx, artImg, L, 604, contentW, 484);

  // ---- 4. Centered Editorial Quote (Y: 1172..1400) ----
  ctx.textBaseline = 'top';
  ctx.fillStyle = INK_MAIN;
  ctx.font = `700 33px ${serif}`;
  const qRes = wrapText(ctx, `「${meta.quote}」`, cx, 1178, 860, 52, 3, false, 'center');

  ctx.fillStyle = INK_SUB;
  ctx.font = `500 22px ${serif}`;
  wrapText(ctx, meta.description, cx, qRes.bottomY + 22, 840, 36, 2, false, 'center');

  // ---- 5. Frameless 3-Column Stats Strip + Colophon ----
  const syTop = 1456;
  const syBot = 1586;
  drawRuleH(ctx, L, R, syTop, 1);
  drawRuleH(ctx, L, R, syBot, 1);

  const colW = contentW / 3;
  const surf =
    state.surfaceAffection >= 0 ? `+${state.surfaceAffection}` : String(state.surfaceAffection);

  const stats = [
    { label: '雪恥累計', value: `${state.xuechiCount} 次`, color: INK_RED, size: 36 },
    { label: '好感評定', value: `表 ${surf}／真 +${state.trueAffection}`, color: INK_MAIN, size: 28 },
    { label: '檔案解鎖', value: `${state.unlockedEndings.length} / ${totalEndings}`, color: INK_MAIN, size: 34 },
  ];

  stats.forEach((st, idx) => {
    const colCx = L + colW * idx + colW / 2;
    if (idx > 0) {
      drawRuleV(ctx, L + colW * idx, syTop + 28, syBot - 28, 1, 'rgba(28, 25, 21, 0.25)');
    }
    ctx.textBaseline = 'middle';
    ctx.fillStyle = INK_SUB;
    ctx.font = `500 18px ${serif}`;
    drawTrackedText(ctx, st.label, colCx, syTop + 42, 3, 'center');

    ctx.textAlign = 'center';
    ctx.fillStyle = st.color;
    ctx.font = `900 ${st.size}px ${serif}`;
    ctx.fillText(st.value, colCx, syTop + 90);
  });

  // Bottom colophon (inside IG safe zone Y <= 1700)
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK_SUB;
  ctx.font = `500 18px ${serif}`;
  ctx.textAlign = 'left';
  ctx.fillText('反攻你的心！黃埔學園戀愛物語', L, 1656);
  ctx.textAlign = 'right';
  ctx.fillText(`${CREATOR.name} · X ${CREATOR.xHandle}`, R, 1656);
}

function drawEnglishPoster(
  ctx: CanvasRenderingContext2D,
  meta: EndingMeta,
  state: GameState,
  isBad: boolean,
  totalEndings: number,
  artImg: HTMLImageElement | null,
  sealImg: HTMLImageElement | null
) {
  const displaySerif = '"Playfair Display", "Crimson Pro", Georgia, serif';
  const bodySerif = '"Crimson Pro", Georgia, serif';
  const cx = STORY_W / 2;
  const L = 110;
  const R = 970;
  const contentW = R - L; // 860

  const isSecret = meta.code.toUpperCase().startsWith('SECRET');
  const isTrue = meta.id === 'true_end_jieshi' || meta.code.toUpperCase() === 'TRUE END';
  const charLabel = meta.characterId
    ? CHAR_ROUTE_LABELS[meta.characterId]?.en ?? 'WHAMPOA'
    : 'WHAMPOA';

  // ---- 1. Clean Masthead (Y: 165..384) ----
  ctx.textBaseline = 'middle';
  ctx.font = `700 15px ${bodySerif}`;
  ctx.fillStyle = isBad ? INK_RED : INK_MAIN;
  drawTrackedText(ctx, isBad ? 'SPECIAL EDITION' : 'EXTRA EDITION', L, 202, 2.2, 'left');
  ctx.fillStyle = INK_SUB;
  drawTrackedText(ctx, 'WHAMPOA GAZETTE', R, 202, 2.2, 'right');

  // Centered masthead: THE WHAMPOA DAILY (sized cleanly so right seal has generous whitespace)
  const mastText = 'THE WHAMPOA DAILY';
  let mastSize = 48;
  ctx.font = `900 ${mastSize}px ${displaySerif}`;
  while (mastSize > 34 && measureTrackedText(ctx, mastText, 2) > 610) {
    mastSize -= 2;
    ctx.font = `900 ${mastSize}px ${displaySerif}`;
  }
  ctx.fillStyle = 'rgba(28, 25, 21, 0.13)';
  drawTrackedText(ctx, mastText, cx + 1.2, 275.2, 2, 'center');
  ctx.fillStyle = INK_MAIN;
  drawTrackedText(ctx, mastText, cx, 274, 2, 'center');

  // Vermilion seal inside masthead right whitespace (strictly clear of border & text)
  if (sealImg) {
    ctx.save();
    ctx.translate(920, 272);
    ctx.rotate((-10 * Math.PI) / 180);
    ctx.globalAlpha = 0.72;
    ctx.drawImage(sealImg, -46, -46, 92, 92);
    ctx.restore();
  }

  // Un-divided single date bar
  drawDoubleRuleH(ctx, L, R, 338, 5, 1.4, 1);
  ctx.fillStyle = INK_SUB;
  ctx.font = `700 15px ${bodySerif}`;
  drawTrackedText(ctx, 'RETAKE YOUR HEART! · WHAMPOA ACADEMY ROMANCE', cx, 365, 2, 'center');
  drawRuleH(ctx, L, R, 386, 1);

  // ---- 2. Pure Headline (Y: 424..582) ----
  const eyebrow = isBad
    ? `${isSecret ? 'SECRET ENDING' : 'STRATEGIC RETREAT'} · ${meta.code}`
    : `${charLabel} · ${isTrue ? 'TRUE END' : 'ROUTE END'}`;
  ctx.fillStyle = isBad ? INK_RED : INK_SUB;
  ctx.font = `700 18px ${bodySerif}`;
  ctx.textBaseline = 'middle';
  drawTrackedText(ctx, eyebrow, cx, 444, 3.2, 'center');

  const upperTitle = meta.title.toUpperCase();
  ctx.fillStyle = INK_MAIN;
  ctx.font = `900 58px ${displaySerif}`;
  if (ctx.measureText(upperTitle).width <= contentW) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(upperTitle, cx, 520);
  } else {
    ctx.font = `900 46px ${displaySerif}`;
    ctx.textBaseline = 'top';
    wrapText(ctx, upperTitle, cx, 476, contentW - 20, 54, 2, true, 'center');
  }

  // ---- 3. Wide Vintage Press Photo CG (Y: 604..1088) — zero caption ----
  drawVintagePressPhoto(ctx, artImg, L, 604, contentW, 484);

  // ---- 4. Centered Editorial Quote (Y: 1172..1400) ----
  ctx.textBaseline = 'top';
  ctx.fillStyle = INK_MAIN;
  ctx.font = `italic 33px ${bodySerif}`;
  const qRes = wrapText(ctx, `“${meta.quote}”`, cx, 1178, 850, 48, 3, true, 'center');

  ctx.fillStyle = INK_SUB;
  ctx.font = `400 21px ${bodySerif}`;
  wrapText(ctx, meta.description, cx, qRes.bottomY + 20, 840, 34, 2, true, 'center');

  // ---- 5. Frameless 3-Column Stats Strip + Colophon ----
  const syTop = 1456;
  const syBot = 1586;
  drawRuleH(ctx, L, R, syTop, 1);
  drawRuleH(ctx, L, R, syBot, 1);

  const colW = contentW / 3;
  const surf =
    state.surfaceAffection >= 0 ? `+${state.surfaceAffection}` : String(state.surfaceAffection);

  const stats = [
    { label: 'VENGEANCE', value: `${state.xuechiCount}`, color: INK_RED, size: 36 },
    { label: 'AFFECTION', value: `${surf} / +${state.trueAffection}`, color: INK_MAIN, size: 30 },
    { label: 'ARCHIVES', value: `${state.unlockedEndings.length} / ${totalEndings}`, color: INK_MAIN, size: 34 },
  ];

  stats.forEach((st, idx) => {
    const colCx = L + colW * idx + colW / 2;
    if (idx > 0) {
      drawRuleV(ctx, L + colW * idx, syTop + 28, syBot - 28, 1, 'rgba(28, 25, 21, 0.25)');
    }
    ctx.textBaseline = 'middle';
    ctx.fillStyle = INK_SUB;
    ctx.font = `700 15px ${bodySerif}`;
    drawTrackedText(ctx, st.label, colCx, syTop + 42, 2.2, 'center');

    ctx.textAlign = 'center';
    ctx.fillStyle = st.color;
    ctx.font = `700 ${st.size}px Georgia, "Crimson Pro", serif`;
    ctx.fillText(st.value, colCx, syTop + 90);
  });

  // Bottom colophon (inside IG safe zone Y <= 1700)
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK_SUB;
  ctx.font = `italic 18px ${bodySerif}`;
  ctx.textAlign = 'left';
  ctx.fillText('RETAKE YOUR HEART!', L, 1656);
  ctx.textAlign = 'right';
  ctx.fillText(`${CREATOR.name} · X ${CREATOR.xHandle}`, R, 1656);
}

/** Generate 1080×1920 (9:16) Minimalist Vintage Newspaper Front-Page IG Story PNG Blob */
export async function generateEndingStoryBlob(
  meta: EndingMeta,
  state: GameState,
  isBadRetreat: boolean,
  totalEndings = 10,
  locale: Locale = 'zh-TW'
): Promise<Blob | null> {
  if (typeof document !== 'undefined' && document.fonts) {
    if (document.fonts.ready) {
      await document.fonts.ready;
    }
    if (typeof document.fonts.load === 'function') {
      await Promise.allSettled([
        document.fonts.load('900 58px "Playfair Display"'),
        document.fonts.load('italic 36px "Crimson Pro"'),
        document.fonts.load('700 18px "Crimson Pro"'),
        document.fonts.load('900 92px "Noto Serif TC"'),
        document.fonts.load('700 36px "Noto Serif TC"'),
        document.fonts.load('500 22px "Noto Serif TC"'),
      ]);
    }
  }

  const artSrc = meta.cg ? CG_ASSETS[meta.cg].path : BACKGROUND_ASSETS[meta.bg].path;
  const [artImg, sealImg] = await Promise.all([
    loadImage(artSrc),
    loadImage(PROP_ASSETS.prop_seal_secret),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = STORY_W;
  canvas.height = STORY_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const isBad = isBadRetreat || meta.category === 'bad_secret';

  // Procedural aged newsprint paper texture
  drawAgedNewsprintBackground(ctx);

  // Single 3px outer black broadsheet border (IG safe zone: X 64..1016, Y 165..1715)
  ctx.strokeStyle = INK_MAIN;
  ctx.lineWidth = 3;
  ctx.strokeRect(64.5, 165.5, 951, 1549);

  if (locale === 'en') {
    drawEnglishPoster(ctx, meta, state, isBad, totalEndings, artImg, sealImg);
  } else {
    drawChinesePoster(ctx, meta, state, isBad, totalEndings, artImg, sealImg);
  }

  return new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
