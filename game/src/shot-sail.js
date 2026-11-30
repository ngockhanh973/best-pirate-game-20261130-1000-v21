// Shot 1 — SAIL: the ship heeled bow-down on the charted sea, the miss
// arc bending wide of the rings, the enemy sloop on the horizon.
// Deck slope must measure +12..+16 deg (rotate +heel, bow dips right).
import { PALETTE, FONTS } from './config.js';
import { paintBackdrop, paintSun } from './sea.js';
import { paintIsle } from './islands.js';
import { paintShip } from './ship.js';
import { paintSloop } from './sloop.js';
import { paintChart } from './chart.js';
import { paintCompass } from './compass.js';
import { paintRings, paintMissArc } from './rings.js';
import { paintShipPanel, paintWindPanel, paintBallast, paintFooter, paintKeys } from './panels.js';
import { darkPill } from './pills.js';

export function paintSailShot(ctx, s) {
  paintBackdrop(ctx);
  paintSun(ctx, 505, 62, 42);
  paintShipPanel(ctx, s);
  paintWindPanel(ctx, s);
  paintIsle(ctx, 505, 152, 150, 'GULLREST');
  paintIsle(ctx, 90, 305, 130, 'MARROW CAY', 28, 282);
  paintIsle(ctx, 90, 600, 130, 'COPPERLAW REACH', 4, 578);
  paintIsle(ctx, 410, 655, 150, 'WRECKBELL SOUND');
  paintRings(ctx, 745, 180, 88);
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 20px ${FONTS.data}`;
  ctx.textAlign = 'left';
  ctx.fillText('SALTPIRE', 845, 185);
  paintShip(ctx, 395, 335, 1, s.heel);
  paintMissArc(ctx, 545, 352, 620, 225, 648, 248);
  darkPill(ctx, 225, 168, 330, 46, 'ARC BENDS WITH HEEL — MISS', 21);
  paintSloop(ctx, 985, 255, 1);
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 20px ${FONTS.data}`;
  ctx.fillText('CRIMSON SLOOP', 868, 330);
  paintCompass(ctx, 1068, 392, 62, s.windDir);
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 22px ${FONTS.data}`;
  ctx.fillText('BRINE MERIDIAN', 330, 462);
  darkPill(ctx, 655, 432, 170, 44, 'ENEMY 2.1 nm', 20);
  paintChart(ctx, 825, 488, 439, 190);
  paintKeys(ctx, 16, 692);
  paintBallast(ctx, s, 345, 700, 430);
  paintFooter(ctx);
}
