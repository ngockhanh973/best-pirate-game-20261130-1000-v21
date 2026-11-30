// Voyage state: one object, plain numbers, canon-checked at every step.
// Gold walks 1,240 -> 1,060 -> 2,460 -> 2,860. Heel walks 14 -> 20 -> 9.
// The word PROFIT never appears anywhere in the game.
import { CANON } from './config.js';

export function freshVoyage() {
  return {
    scene: 'sail',
    gold: CANON.goldStart,
    heel: CANON.heelStart,
    speed: 9.2,
    windDir: 'NW',
    windKt: 14,
    reload: 3.6,
    hull: 100,
    cacao: 12,
    powder: 8,
    crew: 24,
    kills: 0,
    ports: 1,
    ballast: 44,
    ballastMax: 120,
    picked: 1,
    bought: false,
    fired: 'miss',
    dumped: false,
    enemyHull: 100,
    crates: 0,
    log: ['SAIL'],
  };
}

// Deterministic snapshots used by ?shot= renders and by the live game.
export function shotState(name) {
  const s = freshVoyage();
  if (name === 'port') {
    s.scene = 'port';
    return s;
  }
  if (name === 'battle') {
    s.scene = 'battle';
    s.gold = CANON.goldAfterPrize;
    s.heel = CANON.heelDumped;
    s.speed = 8.4;
    s.windDir = 'W';
    s.windKt = 18;
    s.reload = 4.1;
    s.hull = CANON.hullAfterBattle;
    s.cacao = 18;
    s.powder = 6;
    s.kills = 1;
    s.ports = 2;
    s.ballast = 60;
    s.bought = true;
    s.fired = 'hit';
    s.dumped = true;
    s.enemyHull = 42;
    s.crates = 6;
    return s;
  }
  if (name === 'tally') {
    s.scene = 'tally';
    s.gold = CANON.goldFinal;
    s.heel = CANON.heelDumped;
    s.speed = 8.4;
    s.windDir = 'W';
    s.windKt = 18;
    s.reload = 4.1;
    s.hull = CANON.hullAfterBattle;
    s.cacao = 18;
    s.powder = 6;
    s.kills = 1;
    s.ports = 2;
    s.ballast = 60;
    s.bought = true;
    s.fired = 'hit';
    s.dumped = true;
    s.enemyHull = 42;
    s.crates = 6;
    return s;
  }
  return s;
}

export function buyCacao(s) {
  if (s.bought || s.scene !== 'port') return false;
  s.bought = true;
  s.gold -= CANON.portCost;
  s.cacao += 12;
  s.heel = CANON.heelLoaded;
  s.speed = 7.8;
  s.ballast = 60;
  s.log.push('BUY CACAO');
  return true;
}

export function dumpCargo(s) {
  if (s.dumped || s.scene !== 'battle') return false;
  s.dumped = true;
  s.crates = 6;
  s.heel = CANON.heelDumped;
  s.speed = 8.4;
  s.hull = CANON.hullAfterBattle;
  s.log.push('DUMP');
  return true;
}

export function fireHit(s) {
  if (s.scene !== 'battle') return false;
  s.fired = 'hit';
  s.enemyHull = 42;
  s.kills = 1;
  s.ports = 2;
  s.gold = CANON.goldAfterPrize;
  s.reload = 4.1;
  s.windDir = 'W';
  s.windKt = 18;
  s.log.push('HIT');
  return true;
}

export function closeTally(s) {
  if (s.scene !== 'battle') return false;
  s.scene = 'tally';
  s.gold = CANON.goldFinal;
  s.cacao = 18;
  s.log.push('TALLY');
  return true;
}

export function ballastPct(s) {
  return Math.round((s.ballast / s.ballastMax) * 100);
}
