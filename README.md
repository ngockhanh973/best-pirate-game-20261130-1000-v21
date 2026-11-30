# STORMDUSK — Chart of the Six Ports

A complete pirate game for the make.fun "Make the best pirate game" bounty.
Sail the Brine Meridian under a violet dusk: heel bends your cannon arc,
cargo trades against speed and guns, and the sea is worth exploring in
more than one direction.

## Play

Open `game/index.html` in a desktop browser (or `node serve.ts`, then
http://localhost:8080). No network, no build step.

- **WASD** — helm: A trims heel, W/S trim speed, D sails on
- **SPACE** — fire (the arc bends with heel; a wide heel misses)
- **C** — dump cargo to level the guns
- **1 / 2 / 3** — pick a port offer, **ENTER** — buy it
- **R** — restart the voyage

## The voyage (canon)

Gold 1,240 → 1,060 (cacao at Copperlaw, −180g) → 2,460 (prize +1,400g)
→ 2,860 (cargo sold +640g, crew wages −240g). Heel 14° → 20° loaded →
9° after the dump. Hull 100% → 31%. Wind NW 14 kt → W 18 kt.
Ports 2/6, kills 1, reload 4.1s.

## Shots

`?shot=sail|port|battle|tally` renders each scene fixed for screenshots:
1-sail, 2-port, 3-battle, 4-tally in `screenshots/`.

## Structure

25 source files under `game/`, one job each: `sea` (backdrop), `ship`
(bow-down heel), `sloop` (enemy), `chart` (six ports), `compass`,
`rings` (arcs), `panels`, `pills`, `offers`, `crates`, `mini-charts`,
`ledger`, `state` (canon), `input`, plus four `shot-*` scene composers.
`vendor/makefun-game.ts` is the kit copy, unchanged.
`main.ts` (Node 22) hands the game in via `buildDossier`.
