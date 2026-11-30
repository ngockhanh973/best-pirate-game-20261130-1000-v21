// Shot 2 — PORT: pick 1 of 3 at Copperlaw Reach. Cacao is picked.
// The ENEMY pill keeps >=50px clear of the tagline (measured gap ~200px).
import { PALETTE, FONTS } from './config.js';
import { paintBackdrop, paintSun } from './sea.js';
import { paintShip } from './ship.js';
import { paintSloop } from './sloop.js';
import { paintOfferCard } from './offers.js';
import { paintBallast, paintFooter, paintKeys } from './panels.js';
import { darkPill, parchmentPill } from './pills.js';

const OFFERS = [
  { key: 1, name: 'CACAO', bonus: '+12 crates', price: '−180g', lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'] },
  { key: 2, name: 'POWDER', bonus: '+8 kegs', price: '−140g', lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'] },
  { key: 3, name: 'CREW', bonus: '+6 hands', price: '−200g', lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'] },
];

export function paintPortShot(ctx, s) {
  paintBackdrop(ctx);
  paintSun(ctx, 130, 62, 42);
  ctx.fillStyle = PALETTE.white;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 62px ${FONTS.display}`;
  ctx.fillText('COPPERLAW REACH', 640, 78);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `italic 26px ${FONTS.display}`;
  ctx.fillText('Cheap cacao — load deep, sell far.', 640, 118);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 26px ${FONTS.data}`;
  ctx.fillText('PICK 1 OF 3 — GOLD 1,240', 640, 150);
  ctx.textAlign = 'left';
  darkPill(ctx, 985, 105, 175, 44, 'ENEMY 4.5 nm', 20);
  OFFERS.forEach((o, i) => {
    paintOfferCard(ctx, 150 + i * 355, 172, 270, 388, o, s.picked === o.key);
  });
  // Heel pill under the cards.
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(395, 592, 490, 66, 33);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.font = `bold 30px ${FONTS.display}`;
  ctx.fillText('HEEL 14° → 20°', 640, 620);
  ctx.font = `bold 19px ${FONTS.data}`;
  ctx.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 646);
  ctx.textAlign = 'left';
  paintShip(ctx, 95, 640, 0.45, s.heel);
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 19px ${FONTS.data}`;
  ctx.fillText('BRINE MERIDIAN', 30, 688);
  paintSloop(ctx, 1010, 648, 0.85);
  ctx.fillText('CRIMSON SLOOP', 918, 590);
  parchmentPill(ctx, 845, 668, 150, 44, 'SAIL ON', 21);
  paintKeys(ctx, 16, 718);
  paintBallast(ctx, s, 380, 700, 430);
  paintFooter(ctx);
}
