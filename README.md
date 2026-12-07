# THE KEEPER'S LAST LIGHT

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun · best-point-and-click-game-20261206-2000 · rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/chuck147147/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun · best-point-and-click-game-20261206-2000 · reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/chuck147147/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click game made for the [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty **best-point-and-click-game-20261206-2000**.

Keeper Bram's last night in his lighthouse cottage. A storm is rising, a ship
is fighting the rocks outside the great round window — and the great lamp is
dark. Click what looks usable. Bram remembers everything.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No build step, no network requests — every image is a file under
`game/assets/`.

1. **Brass Telescope** — Bram sees the ship fighting the rocks.
2. **Logbook** — the last entry says the lamp-room key sleeps in the desk
   drawer. The **Brass Key** goes to your inventory.
3. **Oil Lamp** on the desk — take it. It goes to your inventory.
4. Select the **Oil Lamp** in the inventory, then click the **Copper Kettle**
   stove flame — the lamp lights.
5. Select the lit lamp, then click the **Round Window** — Bram raises the
   light, the beam brightens, and the ship turns safe.

Wrong-order clicks always get a sensible story answer, never a dead end, and
repeating an action gives a different, remembering line. Every clue Bram
finds is written into the "Found clues" log.

## The art

The cottage scene and the inventory items are thick impasto oil paintings in
one visual language: deep teal and indigo storm against warm amber lamplight.
The painted scene is the render layer itself — nothing in the scene is
redrawn in code.

## Structure

- `game/index.html` — the 1280×720 stage, dialogue bar and inventory strip
- `game/src/state.js` — what Bram has seen, found and lit
- `game/src/dialogue.js` — every line Bram speaks, remembering what is done
- `game/src/hotspots.js` — the clickable things in the painted cottage
- `game/src/render.js` — paints state onto the page (dialogue, clues, inventory, beam)
- `game/src/shots.js` — the `?shot=1|2|3` screenshot scenes (opening, mid-game, ending)
- `game/src/main.js` — boot, click wiring, stage scaling
- `game/assets/` — the painted scene and the sliced inventory sprites
- `screenshots/` — three real renders of the game in a browser
- `main.ts` — hands `game/` and `screenshots/` to `/output` with a dossier

## License

MIT — see [LICENSE](LICENSE).
