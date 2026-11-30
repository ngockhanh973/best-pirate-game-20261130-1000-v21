// Backdrop: three layers of depth — violet dusk sky, ember horizon band,
// teal charted sea with a faint grid and slow swell arcs. No flat fill.
import { PALETTE, W, H } from './config.js';

export function paintBackdrop(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 110);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 110);
  const sea = ctx.createLinearGradient(0, 100, 0, H);
  sea.addColorStop(0, PALETTE.seaMid);
  sea.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, 100, W, H - 100);
  // Horizon glow.
  ctx.fillStyle = 'rgba(232,163,61,0.25)';
  ctx.fillRect(0, 96, W, 10);
  // Faint chart grid on the sea.
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let x = 40; x < W; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, 110); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 180; y < H; y += 80) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  // Slow swell arcs, low on the sea.
  ctx.strokeStyle = 'rgba(251,246,232,0.14)';
  ctx.lineWidth = 2;
  for (const [cx, cy, r] of [[180, 830, 220], [700, 850, 260], [1150, 830, 220]]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  }
}

export function paintSun(ctx, x, y, r) {
  ctx.fillStyle = 'rgba(232,163,61,0.30)';
  ctx.beginPath(); ctx.arc(x, y, r * 1.55, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.sunHalo;
  ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.sunCore;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
