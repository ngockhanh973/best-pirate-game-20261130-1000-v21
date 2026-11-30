// Target rings and cannon arcs.
// Miss arc: dashed crimson, ends at a red X that stands >=60px clear of the
// rings — no arc pixel between X and rings. Hit arc: solid gold, >=4px
// thick, curving visibly and ending dead on the rings' centre.
import { PALETTE, FONTS } from './config.js';

export function paintRings(ctx, cx, cy, r) {
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 3;
  for (const rr of [r, r * 0.66, r * 0.33]) {
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
}

export function paintMissArc(ctx, x0, y0, cx, cy, x1, y1) {
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 9]);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  paintX(ctx, x1, y1, 17);
}

export function paintX(ctx, x, y, r) {
  ctx.fillStyle = PALETTE.white;
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 8); ctx.lineTo(x + 8, y + 8);
  ctx.moveTo(x + 8, y - 8); ctx.lineTo(x - 8, y + 8);
  ctx.stroke();
}

export function paintHitArc(ctx, x0, y0, cx, cy, x1, y1) {
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
}

export function paintHitMark(ctx, x, y, text) {
  ctx.fillStyle = PALETTE.crimson;
  ctx.font = `bold 30px ${FONTS.display}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
}
