// Keyboard: the whole game answers to real keys.
// WASD helm (A trims heel, W/S trim speed), SPACE fire, C dump,
// 1/2/3 pick, ENTER buy/confirm, D sail on, R restart.
// Every keypress is logged for the live probe.
import { buyCacao, dumpCargo, fireHit, closeTally, freshVoyage } from './state.js';

export function bindKeys(windowObj, getState, setState) {
  windowObj.addEventListener('keydown', (e) => {
    const s = getState();
    const k = e.key.toLowerCase();
    s.log.push(`KEY ${k}`);
    if (k === 'r') {
      setState(freshVoyage());
      return;
    }
    if (s.scene === 'sail') {
      if (k === ' ') { s.fired = 'miss'; e.preventDefault(); }
      if (k === 'a') s.heel = Math.max(5, s.heel - 1);
      if (k === 'w') s.speed = Math.min(12, +(s.speed + 0.2).toFixed(1));
      if (k === 's') s.speed = Math.max(4, +(s.speed - 0.2).toFixed(1));
      if (k === 'd') s.scene = 'port';
    } else if (s.scene === 'port') {
      if (k === '1' || k === '2' || k === '3') s.picked = Number(k);
      if (k === 'enter') buyCacao(s);
      if (k === 'd') { s.scene = 'battle'; s.fired = 'miss'; }
    } else if (s.scene === 'battle') {
      if (k === ' ') { fireHit(s); e.preventDefault(); }
      if (k === 'c') dumpCargo(s);
      if (k === 'enter' || k === 'd') closeTally(s);
    } else if (s.scene === 'tally') {
      if (k === '1' || k === '2' || k === '3') s.picked = Number(k);
    }
  });
}
