// Shot 4 — TALLY: the voyage adds up on one parchment sheet.
// FIX (bonus): the last line, "3 · SAIL SOUTH — WRECK & GOLD", sits
// >=12px above the panel's bottom edge — measured by machine, not by eye.
import { PALETTE, FONTS } from './config.js';
import { paintBackdrop, paintSun } from './sea.js';
import { paintChart } from './chart.js';
import { paintHeelSpark, paintWindSpark } from './mini-charts.js';
import { paintLedger } from './ledger.js';
import { paintRouteLine } from './voyage.js';
import { paintFooter, paintKeys, roundRect } from './panels.js';

const PANEL = { x: 85, y: 30, w: 1110, h: 670 };

export function paintTallyShot(ctx, s) {
  paintBackdrop(ctx);
  paintSun(ctx, 640, 62, 42);
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 4;
  roundRect(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h, 16);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 62px ${FONTS.display}`;
  ctx.fillText('THE TALLY', 640, 108);
  ctx.fillStyle = '#8a6b12';
  ctx.font = `bold 44px ${FONTS.display}`;
  ctx.fillText('GOLD 2,860', 640, 158);
  ctx.fillStyle = PALETTE.gold;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  roundRect(ctx, 565, 178, 150, 40, 20);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 20px ${FONTS.data}`;
  ctx.fillText('★ NEW BEST', 640, 205);
  // Left column: the voyage.
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 26px ${FONTS.display}`;
  ctx.fillText('THE VOYAGE', 125, 262);
  paintChart(ctx, 125, 278, 445, 150);
  paintRouteLine(ctx, 125, 452);
  paintHeelSpark(ctx, 125, 466, 205, 92);
  paintWindSpark(ctx, 345, 466, 225, 92);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 21px ${FONTS.data}`;
  ctx.fillText('PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 125, 596);
  // Right column: the ledger and the next voyage.
  paintLedger(ctx, 700, 262, 430);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 18px ${FONTS.data}`;
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 700, 552);
  ctx.font = `bold 23px ${FONTS.display}`;
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 700, 588);
  ctx.font = `bold 21px ${FONTS.data}`;
  ctx.fillText('1 · SAIL NORTH — ICE & IVORY', 700, 616);
  ctx.fillText('2 · SAIL EAST — SPICE & STORM', 700, 640);
  ctx.fillText('3 · SAIL SOUTH — WRECK & GOLD', 700, 664);
  paintKeys(ctx, 16, 716);
  paintFooter(ctx);
}
