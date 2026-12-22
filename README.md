# The Clockmaker's Last Hour

![make.fun bounty](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)
![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/Siriusbounty/escape-clockmaker-sirius-20261222/rank.svg)
![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/Siriusbounty/escape-clockmaker-sirius-20261222/reward.svg)

A one-room escape game built for the [make.fun](https://make.fun) bounty
[best-escape-room-game-20261221-1600](https://make.fun/c/best-escape-room-game-20261221-1600).
Midnight in a clockmaker's workshop: the door has locked itself, the great
clock stopped at its last chime, and a mechanical owl watches from the shelf.
Everything — art, animation, and sound — is drawn and synthesized in code.
No assets, no network, no build step.

![The workshop](screenshots/01-cover.png)

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). Click objects in the room to inspect and use them.

- **Lock 1 — gear dials:** read the blueprint on the desk, then click the
  three gear dials to set SUN, MOON, and STAR to its numbers. The drawer
  holds an iron key and a can of oil.
- **Lock 2 — chained padlock:** the glass cabinet's padlock is rusted solid.
  Oil it first, then turn the iron key to claim the brass crank and the
  maker's note.
- **Lock 3 — safe keypad:** four digits, hidden in plain sight on the
  stopped grandfather clock and its carved plaque. Inside waits the winding
  key.
- **The exit door** needs both the crank (for its wheel) and the winding key
  (for its sun-shaped lock). Fit them, and escape at dawn.

Keys: **H** staged hint, **R** restart, **Esc** step back from a zoom panel,
digits type directly on the safe keypad.

## What's inside

One 1280×800 canvas frame holds the whole room: moon window, swinging
pendulum, turning wall gears, flickering candles, blueprint desk, gear-dial
drawer, chained glass cabinet, keypad safe, exit door, inventory bar,
objective banner, and timer. Hovering names each hotspot; clicking zooms
into the blueprint, the stopped clock, the dials, the keypad, or the note.
All sound is WebAudio synthesis — ticking, gear clicks, padlock clunks,
keypad beeps, an owl hoot, and a dawn chime.

Source layout, one job per file:

- `game/index.html` + `game/style.css` — page shell around the canvas.
- `game/js/main.js` — game loop, input, and lock interactions.
- `game/js/room-art.js` — the painted workshop, zoom panels, dawn ending.
- `game/js/puzzles.js` — the three chained locks and game state.
- `game/js/hotspots.js` — clickable regions, brass plates, hover labels.
- `game/js/inventory.js` — carried items and the inventory bar.
- `game/js/hints.js` — staged hints and the owl's advice.
- `game/js/audio.js` — synthesized sound effects.

## Handing it in

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by Sirius for [make.fun](https://make.fun). MIT licensed — see `LICENSE`.
