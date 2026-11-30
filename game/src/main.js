// Boot: one canvas, one render loop, four scenes.
// ?shot=sail|port|battle|tally renders a fixed scene for screenshots;
// with no query the game plays live from the sail scene.
// The live state is exposed as window.__stormdusk for probing.
import { W, H } from './config.js';
import { freshVoyage, shotState } from './state.js';
import { bindKeys } from './input.js';
import { paintSailShot } from './shot-sail.js';
import { paintPortShot } from './shot-port.js';
import { paintBattleShot } from './shot-battle.js';
import { paintTallyShot } from './shot-tally.js';

const canvas = document.getElementById('sea');
canvas.width = W;
canvas.height = H;
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let state = shot ? shotState(shot) : freshVoyage();

function render() {
  ctx.clearRect(0, 0, W, H);
  if (state.scene === 'port') paintPortShot(ctx, state);
  else if (state.scene === 'battle') paintBattleShot(ctx, state);
  else if (state.scene === 'tally') paintTallyShot(ctx, state);
  else paintSailShot(ctx, state);
}

bindKeys(window, () => state, (next) => { state = next; });

window.__stormdusk = {
  get state() { return state; },
  get shot() { return shot; },
  render,
};

function loop() {
  render();
  requestAnimationFrame(loop);
}
loop();
