// The six-port chart: dark panel, crimson frame, route polyline.
// Labels sit clear of their dots; the route never crosses a label.
import { PALETTE, FONTS } from './config.js';

export function paintChart(ctx, x, y, w, h) {
  ctx.fillStyle = '#0f2830';
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 3;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 24px ${FONTS.display}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART — 6 PORTS', x + 16, y + 34);
  const top = [
    ['MARROW', 0.14], ['GULLREST', 0.5], ['SALTPIRE', 0.86],
  ];
  const bot = [
    ['COPPERLAW', 0.14], ['WRECKBELL', 0.5], ['BLACKTIDE', 0.86],
  ];
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 19px ${FONTS.data}`;
  ctx.textAlign = 'center';
  for (const [name, fx] of top) ctx.fillText(name, x + w * fx, y + 66);
  for (const [name, fx] of bot) ctx.fillText(name, x + w * fx, y + h - 14);
  const dots = [
    [0.14, 0.52], [0.5, 0.47], [0.86, 0.47],
    [0.14, 0.72], [0.5, 0.72], [0.86, 0.72],
  ];
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.14, y + h * 0.72);
  ctx.lineTo(x + w * 0.5, y + h * 0.47);
  ctx.lineTo(x + w * 0.86, y + h * 0.47);
  ctx.moveTo(x + w * 0.14, y + h * 0.72);
  ctx.lineTo(x + w * 0.86, y + h * 0.72);
  ctx.stroke();
  dots.forEach(([fx, fy], i) => {
    ctx.fillStyle = i === 2 ? PALETTE.white : PALETTE.gold;
    ctx.beginPath(); ctx.arc(x + w * fx, y + h * fy, 7, 0, Math.PI * 2); ctx.fill();
  });
}
