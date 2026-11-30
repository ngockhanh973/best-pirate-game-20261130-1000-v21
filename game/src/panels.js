// Parchment panels: ship status, wind status, ballast bar, footer pill,
// keys line. One look: parchment fill, ink text, dark-brown border.
import { PALETTE, FONTS, IDENTITY } from './config.js';
import { ballastPct } from './state.js';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintShipPanel(ctx, s) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  roundRect(ctx, 16, 14, 360, 140, 10);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 29px ${FONTS.display}`;
  ctx.fillText('BRINE MERIDIAN', 30, 48);
  ctx.font = `bold 30px ${FONTS.display}`;
  ctx.fillText(`GOLD ${s.gold.toLocaleString('en-US')}`, 30, 82);
  ctx.font = `bold 20px ${FONTS.data}`;
  const hullLabel = `HULL ${s.hull}%`;
  ctx.fillText(hullLabel, 30, 112);
  const bw = 150;
  const bx = 30 + ctx.measureText(hullLabel).width + 12;
  ctx.fillStyle = '#cbb98a';
  roundRect(ctx, bx, 98, bw, 16, 8); ctx.fill();
  ctx.fillStyle = s.hull <= 40 ? PALETTE.crimson : '#2e7d32';
  roundRect(ctx, bx, 98, Math.max(8, (bw * s.hull) / 100), 16, 8); ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 19px ${FONTS.data}`;
  ctx.fillText(`CREW ${s.crew} · CACAO ${s.cacao} · POWDER ${s.powder}`, 30, 140);
}

export function paintWindPanel(ctx, s) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  roundRect(ctx, 902, 14, 362, 140, 10);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 29px ${FONTS.display}`;
  ctx.fillText(`HEEL ${s.heel}°`, 920, 48);
  ctx.fillText(`SPEED ${s.speed.toFixed(1)} kn`, 920, 82);
  ctx.fillText(`WIND ${s.windDir} ${s.windKt} kt`, 920, 116);
  ctx.font = `bold 19px ${FONTS.data}`;
  ctx.fillText(`Reload ${s.reload.toFixed(1)}s · Kills ${s.kills} · Ports ${s.ports}/6`, 920, 142);
}

export function paintBallast(ctx, s, x, y, w) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, 44, 22);
  ctx.fill(); ctx.stroke();
  const pct = ballastPct(s);
  ctx.fillStyle = PALETTE.gold;
  roundRect(ctx, x + 4, y + 4, ((w - 8) * pct) / 100, 36, 18);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 21px ${FONTS.data}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`BALLAST ${s.ballast}t / ${s.ballastMax}t · HEEL ${s.heel}°`, x + 18, y + 30);
  ctx.fillStyle = '#7a5a12';
  ctx.textAlign = 'right';
  ctx.fillText(`${pct}%`, x + w - 18, y + 30);
  ctx.textAlign = 'left';
}

export function paintFooter(ctx) {
  ctx.fillStyle = '#2a1a08';
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  roundRect(ctx, 16, 748, 430, 36, 18);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 19px ${FONTS.data}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`CHART OF THE SIX PORTS — ${IDENTITY}`, 55, 772);
}

export function paintKeys(ctx, x, y) {
  ctx.fillStyle = PALETTE.white;
  ctx.font = `bold 20px ${FONTS.data}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('WASD HELM · SPACE FIRE · C DUMP', x, y);
}
