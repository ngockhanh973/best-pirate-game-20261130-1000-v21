// Mini sparklines for the tally: heel 14 -> 20 -> 9 (crimson) and
// wind 14 -> 14 -> 18 kt (teal). Every point labelled, no legend needed.
import { PALETTE, FONTS } from './config.js';
import { roundRect } from './panels.js';

function spark(ctx, x, y, w, h, title, values, color, fmt) {
  ctx.fillStyle = '#fbf3d2';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.crimson;
  ctx.font = `bold 17px ${FONTS.data}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(title, x + 10, y + 22);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const px = (i) => x + 22 + (i * (w - 44)) / (values.length - 1);
  const py = (v) => y + h - 20 - ((v - min) / span) * (h - 48);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
  ctx.stroke();
  ctx.fillStyle = color;
  values.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(px(i), py(v), 5, 0, Math.PI * 2); ctx.fill();
    ctx.font = `bold 17px ${FONTS.data}`;
    ctx.textAlign = 'center';
    ctx.fillText(fmt(v), px(i), py(v) - 10);
  });
  ctx.textAlign = 'left';
}

export function paintHeelSpark(ctx, x, y, w, h) {
  spark(ctx, x, y, w, h, 'HEEL °', [14, 20, 9], PALETTE.crimson, (v) => `${v}`);
}

export function paintWindSpark(ctx, x, y, w, h) {
  spark(ctx, x, y, w, h, 'WIND kt', [14, 14, 18], PALETTE.teal, (v) => `${v}`);
}
