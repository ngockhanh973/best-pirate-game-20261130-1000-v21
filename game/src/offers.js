// Port offer cards: one card per choice, price in red, trade-offs below,
// "Press N · ENTER to buy" at the foot. The picked card wears a badge.
import { PALETTE, FONTS } from './config.js';
import { roundRect } from './panels.js';

export function paintOfferCard(ctx, x, y, w, h, o, picked) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 4;
  roundRect(ctx, x, y, w, h, 14);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 40px ${FONTS.display}`;
  ctx.fillText(o.name, x + w / 2, y + 62);
  ctx.fillStyle = PALETTE.crimson;
  ctx.font = `italic bold 26px ${FONTS.display}`;
  ctx.fillText(o.bonus, x + w / 2, y + 102);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 46px ${FONTS.display}`;
  ctx.fillText(o.price, x + w / 2, y + 158);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 30, y + 180); ctx.lineTo(x + w - 30, y + 180); ctx.stroke();
  ctx.font = `bold 22px ${FONTS.data}`;
  o.lines.forEach((line, i) => ctx.fillText(line, x + w / 2, y + 222 + i * 36));
  ctx.font = `italic 20px ${FONTS.display}`;
  ctx.fillText(`Press ${o.key} · ENTER to buy`, x + w / 2, y + h - 24);
  ctx.textAlign = 'left';
  if (picked) {
    ctx.fillStyle = PALETTE.gold;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    roundRect(ctx, x + w / 2 - 62, y - 22, 124, 40, 20);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 20px ${FONTS.data}`;
    ctx.textAlign = 'center';
    ctx.fillText('✓ PICKED', x + w / 2, y + 6);
    ctx.textAlign = 'left';
  }
}
