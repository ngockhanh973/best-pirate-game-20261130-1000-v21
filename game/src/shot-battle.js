// Shot 3 — BATTLE: dump cargo, level the guns, hit. Gold arc >=4px thick
// ends on the rings' centre; the dashed miss arc rides above it.
// Deck slope must measure +8..+11 deg (heel 9, bow-down).
import { PALETTE, FONTS } from './config.js';
import { paintBackdrop, paintSun } from './sea.js';
import { paintIsle } from './islands.js';
import { paintShip } from './ship.js';
import { paintSloop } from './sloop.js';
import { paintChart } from './chart.js';
import { paintCompass } from './compass.js';
import { paintRings, paintHitArc, paintHitMark } from './rings.js';
import { paintShipPanel, paintWindPanel, paintBallast, paintFooter, paintKeys } from './panels.js';
import { darkPill, parchmentPill, redBanner } from './pills.js';
import { paintCratesRow } from './crates.js';

export function paintBattleShot(ctx, s) {
  paintBackdrop(ctx);
  paintSun(ctx, 505, 62, 42);
  paintShipPanel(ctx, s);
  paintWindPanel(ctx, s);
  paintIsle(ctx, 90, 305, 130, 'MARROW CAY', 28, 282);
  paintIsle(ctx, 90, 500, 130, 'COPPERLAW', 28, 478);
  redBanner(ctx, 360, 118, 480, 64, 'DUMP CARGO TO LEVEL GUNS', 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn');
  darkPill(ctx, 20, 196, 280, 44, 'BEFORE — HEEL 20° · WIDE', 19);
  paintRings(ctx, 745, 335, 88);
  paintSloop(ctx, 880, 200, 1);
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 20px ${FONTS.data}`;
  ctx.textAlign = 'left';
  ctx.fillText('CRIMSON SLOOP', 872, 292);
  paintShip(ctx, 390, 360, 1, s.heel);
  // Dashed red arc (the old wide miss) above the gold hit arc.
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 9]);
  ctx.beginPath(); ctx.moveTo(560, 348); ctx.quadraticCurveTo(650, 210, 700, 268); ctx.stroke();
  ctx.setLineDash([]);
  paintHitArc(ctx, 548, 368, 640, 250, 745, 335);
  paintHitMark(ctx, 618, 368, '−29');
  ctx.fillStyle = PALETTE.crimson;
  ctx.font = `bold 30px ${FONTS.display}`;
  ctx.fillText('−69', 132, 424);
  paintCompass(ctx, 1068, 392, 62, s.windDir);
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 22px ${FONTS.data}`;
  ctx.fillText('BRINE MERIDIAN', 330, 462);
  darkPill(ctx, 600, 432, 220, 44, 'ENEMY HULL 42%', 20);
  parchmentPill(ctx, 165, 500, 430, 44, 'AFTER DUMP — HEEL 9° · ON TARGET', 19);
  paintCratesRow(ctx, 130, 556, 6);
  darkPill(ctx, 556, 566, 110, 44, '−29 ×2', 21);
  paintChart(ctx, 825, 488, 439, 190);
  paintKeys(ctx, 16, 692);
  paintBallast(ctx, s, 345, 700, 430);
  parchmentPill(ctx, 820, 700, 340, 44, 'STRUCK — PRIZE +1,400g', 20);
  paintFooter(ctx);
}
