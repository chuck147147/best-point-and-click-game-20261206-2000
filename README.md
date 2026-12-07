# THE KEEPER'S LAST LIGHT

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun · best-point-and-click-game-20261206-2000 · rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/chuck147147/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun · best-point-and-click-game-20261206-2000 · reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/chuck147147/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click game made for the [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty **best-point-and-click-game-20261206-2000**.

Keeper Bram's last night in the lighthouse. A storm is rising, a ship is
fighting the rocks — and the great lamp is dark. Three rooms, one climb:
the cottage, the tower room where the ghost of Ansel, the keeper before,
still keeps his watch, and the lamp room at the top. Bram walks to whatever
you click. Bram remembers everything — and so does Ansel.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). No build step, no network requests — every image is a file
under `game/assets/`, and every sound is synthesized in code.

**The cottage.** Look through the **Brass Telescope** to see the ship.
Read the **Logbook** — the last entry says where the lamp-room key sleeps,
and Ansel's margin note says where the wick and the winding handle keep.
Take the **Oil Lamp**, light it at the **Copper Kettle** stove, and climb
the **Tower Stairs**. (Holding the lit lamp to the round window buys the
ship minutes, not safety.)

**The tower room.** Ansel's ghost is waiting, and what he says depends on
how you climbed — lamp lit or dark, log read or unread. Speak with him; he
names what you still need. Take an **Oil Can** from the shelf and fill it
at the **Oil Drum**, the **Spare Wick** from the bench tin, and the
**Crank Handle** from the tool hooks. Then select the **Brass Key** and
climb to the lamp room.

**The lamp room.** The great lamp wants four things, all from the story:
oil in her **reservoir**, a fresh **wick** fitted, her **lens** polished
with the cloth from the bench drawer, and her **clockwork** wound with the
handle. Then touch your lit hand lamp to her — or take the desperate road:
the **signal flare** in the case by the wall will save the ship for one
bright minute, and leave the lamp, and Bram's name, in the dark. Both
endings complete the game. They do not end it the same way.

Wrong-order clicks always get a sensible story answer, never a dead end,
and repeating an action gives a different, remembering line. Every clue is
written into the "Found clues" log. Click the dialogue bar to hear the
rest of a long speech.

## The art

All three rooms are thick impasto oil paintings in one visual language:
deep teal and indigo storm against warm amber lamplight. The paintings are
the render layer itself — nothing in the rooms is redrawn in code. Bram
and Ansel are storybook cut-outs who walk and haunt the painted floors;
the inventory's key and lamp are slices of the painting, the rest amber
line engravings in the same hand.

## Structure

- `game/index.html` — the 1280×720 stage, Bram and Ansel, the dialogue bar and inventory strip
- `game/src/state.js` — the whole night: three rooms, every flag, the dialogue queue
- `game/src/scenes.js` — the three painted rooms and everything clickable in them
- `game/src/puzzles.js` — what every click in every room does
- `game/src/dialogue.js` — every line Bram speaks, remembering what is done
- `game/src/ghost.js` — Ansel's lines, picked from what Bram has done and forgotten
- `game/src/inventory.js` — Bram's pockets: the item catalogue and the strip
- `game/src/walk.js` — Bram's legs: the glide and the bob
- `game/src/audio.js` — every sound, synthesized with WebAudio; no audio files
- `game/src/render.js` — paints state onto the page (rooms, figures, clues, light)
- `game/src/shots.js` — the `?shot=1|2|3|4` screenshot scenes (opening, ghost, lamp room, ending)
- `game/src/main.js` — boot, click wiring, room fades, stage scaling
- `game/assets/` — the three painted rooms and the sliced inventory sprites
- `screenshots/` — four real renders of the game in a browser
- `main.ts` — hands `game/` and `screenshots/` to `/output` with a dossier

## License

MIT — see [LICENSE](LICENSE).
