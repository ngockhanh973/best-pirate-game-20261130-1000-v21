// Pills and banners: dark pill with gold rim, parchment pill, red banner.
// Text is centred; callers pass the exact box so gaps stay measurable.
import { PALETTE, FONTS } from './config.js';
import { roundRect } from './panels.js';

export function darkPill(ctx, x, y, w, h, text, fontPx) {
  ctx.fillStyle = '#2a1a08';
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold ${fontPx}px ${FONTS.data}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x + w / 2, y + h / 2 + fontPx * 0.36);
  ctx.textAlign = 'left';
}

export function parchmentPill(ctx, x, y, w, h, text, fontPx, fg) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = fg || PALETTE.ink;
  ctx.font = `bold ${fontPx}px ${FONTS.data}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x + w / 2, y + h / 2 + fontPx * 0.36);
  ctx.textAlign = 'left';
}

export function redBanner(ctx, x, y, w, h, title, sub) {
  ctx.fillStyle = PALETTE.crimson;
  ctx.strokeStyle = PALETTE.crimsonDark;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 22);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 30px ${FONTS.display}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(title, x + w / 2, y + Math.round(h * 0.52));
  ctx.font = `bold 20px ${FONTS.data}`;
  ctx.fillText(sub, x + w / 2, y + Math.round(h * 0.88));
  ctx.textAlign = 'left';
}
