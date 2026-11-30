// Tally ledger: five lines that add up to the final gold, then the final.
// 1,240 - 180 + 1,400 + 640 - 240 = 2,860. No other arithmetic is shown.
import { PALETTE, FONTS } from './config.js';

export function paintLedger(ctx, x, y, w) {
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 26px ${FONTS.display}`;
  ctx.fillText('LEDGER', x, y);
  const rows = [
    ['START GOLD', '1,240'],
    ['PORT: CACAO', '−180'],
    ['PRIZE', '+1,400'],
    ['CARGO SOLD 18 crates', '+640'],
    ['CREW WAGES 24 hands', '−240'],
  ];
  ctx.font = `bold 23px ${FONTS.data}`;
  rows.forEach(([label, value], i) => {
    const ry = y + 38 + i * 36;
    ctx.textAlign = 'left';
    ctx.fillText(label, x, ry);
    ctx.textAlign = 'right';
    ctx.fillText(value, x + w, ry);
  });
  const dy = y + 38 + rows.length * 36 - 8;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, dy); ctx.lineTo(x + w, dy); ctx.stroke();
  ctx.textAlign = 'left';
  ctx.font = `bold 26px ${FONTS.display}`;
  ctx.fillText('FINAL GOLD', x, dy + 42);
  ctx.textAlign = 'right';
  ctx.font = `bold 48px ${FONTS.display}`;
  ctx.fillText('2,860', x + w, dy + 46);
  ctx.textAlign = 'left';
}
