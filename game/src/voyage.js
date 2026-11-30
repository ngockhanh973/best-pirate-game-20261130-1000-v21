// Voyage route line under the tally chart, and the wind-direction table
// the compass reads from. One source of truth for directions.
import { PALETTE, FONTS } from './config.js';

export function paintRouteLine(ctx, x, y) {
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `italic 22px ${FONTS.display}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', x, y);
}

export const WIND_FROM = { NW: -135, W: 180, N: -90, E: 0, S: 90 };
