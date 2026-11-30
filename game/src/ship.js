// The ship. THE fix of v21: heel is BOW-DOWN.
// Canvas y points down, so a POSITIVE (clockwise) rotation drops the bow
// (the right end, +x) toward the water: ctx.rotate(+heel).
// v20 used rotate(-heel) and read as bow-up. Deck slope on the render
// must measure +12..+16 deg on shot 1 and +8..+11 deg on shot 3.
import { PALETTE } from './config.js';

const RAD = Math.PI / 180;

export function paintShip(ctx, x, y, scale, heelDeg) {
  const heel = heelDeg * RAD;
  // Wake first, in world coords, trailing from the stern (left end).
  const sx = x - 155 * scale * Math.cos(heel);
  const sy = y - 155 * scale * Math.sin(heel);
  ctx.strokeStyle = 'rgba(251,246,232,0.85)';
  ctx.lineWidth = 3;
  for (const [dy, len] of [[-6, 95], [8, 120], [22, 80]]) {
    ctx.beginPath();
    ctx.moveTo(sx - 8, sy + dy);
    ctx.lineTo(sx - 8 - len, sy + dy + 14);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(heel);
  // Hull: top edge is one straight horizontal line in local coords, so the
  // measured deck slope on the render equals the heel exactly.
  ctx.fillStyle = PALETTE.hull;
  ctx.strokeStyle = PALETTE.hullDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-155, -14);
  ctx.lineTo(155, -14);
  ctx.lineTo(138, 14);
  ctx.quadraticCurveTo(60, 30, 0, 28);
  ctx.quadraticCurveTo(-90, 26, -138, 16);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  // Gold portholes along the hull.
  ctx.fillStyle = PALETTE.gold;
  for (let px = -120; px <= 120; px += 30) {
    ctx.beginPath(); ctx.arc(px, 3, 5.5, 0, Math.PI * 2); ctx.fill();
  }
  // Three masts, three sails: cream canvas with a seam each.
  paintMast(ctx, -85, 150);
  paintMast(ctx, 0, 175);
  paintMast(ctx, 85, 138);
  // Red pennant on the main mast.
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath();
  ctx.moveTo(0, -178); ctx.lineTo(34, -168); ctx.lineTo(0, -158);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function paintMast(ctx, mx, height) {
  ctx.strokeStyle = '#2e1a0c';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(mx, -12); ctx.lineTo(mx, -height); ctx.stroke();
  const wTop = 52;
  const wBot = 78;
  const top = -height + 12;
  ctx.fillStyle = PALETTE.sail;
  ctx.strokeStyle = PALETTE.sailShade;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(mx - wTop / 2, top);
  ctx.lineTo(mx + wTop / 2, top);
  ctx.lineTo(mx + wBot / 2, -22);
  ctx.lineTo(mx - wBot / 2, -22);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mx - wTop / 2, top);
  ctx.lineTo(mx + wBot / 2, -22);
  ctx.stroke();
}
