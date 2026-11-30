// Dumped crates: six brown crates crossed out, ringed by a white ellipse.
// The dump is the whole point of shot 3 — the crates must read at 300px.
import { PALETTE, FONTS } from './config.js';

export function paintCratesRow(ctx, x, y, n) {
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x + (n * 66) / 2 - 10, y + 30, (n * 66) / 2 + 24, 40, 0, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < n; i++) {
    const cx = x + i * 66;
    ctx.fillStyle = '#7a4a1d';
    ctx.strokeStyle = '#3c1d0e';
    ctx.lineWidth = 3;
    ctx.fillRect(cx, y, 58, 58);
    ctx.strokeRect(cx, y, 58, 58);
    ctx.strokeStyle = '#e8c98d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx + 6, y + 6); ctx.lineTo(cx + 52, y + 52);
    ctx.moveTo(cx + 52, y + 6); ctx.lineTo(cx + 6, y + 52);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 22px ${FONTS.data}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('— 6 CRATES OVERBOARD', x + (n * 66) / 2 - 10, y + 104);
  ctx.textAlign = 'left';
}
