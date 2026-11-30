// Islands: a sandbar ellipse with three stones, label above in parchment.
import { PALETTE, FONTS } from './config.js';

export function paintIsle(ctx, x, y, w, label, lx, ly) {
  ctx.fillStyle = '#e8d5a0';
  ctx.strokeStyle = '#8a6b35';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (const dx of [-w / 4, 0, w / 4]) {
    ctx.fillStyle = dx === 0 ? '#e8a33d' : '#241a12';
    ctx.beginPath(); ctx.arc(x + dx, y, 4, 0, Math.PI * 2); ctx.fill();
  }
  if (label) {
    ctx.fillStyle = PALETTE.white;
    ctx.font = `bold 21px ${FONTS.data}`;
    ctx.textAlign = lx !== undefined ? 'left' : 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(label, lx !== undefined ? lx : x, ly !== undefined ? ly : y - 24);
  }
}
