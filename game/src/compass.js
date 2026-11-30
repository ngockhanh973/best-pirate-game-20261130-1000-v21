// Compass: dark face, gold ring, needle pointing where the wind comes from.
// NW on shot 1, W on shot 3 — the needle must match the wind panel.
import { PALETTE, FONTS } from './config.js';

const DIR_ANGLE = { N: -90, NE: -45, E: 0, SE: 45, S: 90, SW: 135, W: 180, NW: -135 };

export function paintCompass(ctx, x, y, r, dir) {
  ctx.fillStyle = '#2a1a08';
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r - 10, 0, Math.PI * 2); ctx.stroke();
  const a = (DIR_ANGLE[dir] ?? -135) * Math.PI / 180;
  ctx.fillStyle = PALETTE.gold;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a + Math.PI / 2);
  ctx.beginPath();
  ctx.moveTo(0, -r + 16); ctx.lineTo(10, 0); ctx.lineTo(0, r - 16); ctx.lineTo(-10, 0);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = PALETTE.white;
  ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 22px ${FONTS.data}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('N', x, y - r - 8);
  ctx.fillText('S', x, y + r + 26);
  ctx.fillText('W', x - r - 14, y + 8);
  ctx.fillText('E', x + r + 14, y + 8);
}
