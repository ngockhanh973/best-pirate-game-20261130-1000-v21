// The enemy: a crimson sloop, two red triangular sails, low dark hull.
// Silhouette alone tells it apart from the player's three-master.
import { PALETTE } from './config.js';

export function paintSloop(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath();
  ctx.moveTo(-14, -78); ctx.lineTo(-14, -18); ctx.lineTo(-52, -18); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, -92); ctx.lineTo(10, -18); ctx.lineTo(56, -18); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2e1a0c';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-14, -80); ctx.lineTo(-14, -16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -94); ctx.lineTo(10, -16); ctx.stroke();
  ctx.fillStyle = '#3c1d0e';
  ctx.beginPath();
  ctx.moveTo(-62, -16); ctx.lineTo(62, -16); ctx.lineTo(48, 6);
  ctx.quadraticCurveTo(0, 14, -48, 6);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
