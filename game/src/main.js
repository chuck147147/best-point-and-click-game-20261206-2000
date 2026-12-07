// Boot and the one game loop: there is no animation loop — the rooms are
// painted stills, and every click is answered by Bram walking to the thing
// and using it. This file wires hotspots, inventory and the dialogue bar
// to puzzles.js, fades the room changes through black, and stages the
// ?shot=1|2|3|4 screenshot scenes. The stage scales to fit the window
// while keeping its 1280x720 play area.
import { createState, advanceDialogue } from './state.js';
import { OPENING_LINE, BRAM, inventoryLine } from './dialogue.js';
import { say } from './state.js';
import { resolveAction } from './puzzles.js';
import { SCENES } from './scenes.js';
import { createRenderer } from './render.js';
import { createWalker } from './walk.js';
import { createAudio } from './audio.js';
import { loadSprites } from './sprites.js';
import { stageShot } from './shots.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const state = createState();
state.dialogue = OPENING_LINE;
const audio = createAudio();
const walker = createWalker(document.getElementById('bram'));
const renderer = createRenderer({ onHotspot, walker });

let fading = false;

/** Fit the 1280x720 stage into the window without changing its coordinates. */
function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();

/** Place Bram at a room's door after a fade, and repaint in the new room. */
function arriveInScene(sceneId) {
  const entry = SCENES[sceneId].entry;
  state.bramX = entry.x;
  state.bramY = entry.y;
  walker.place(state);
  renderer.render(state, selectItem);
  requestAnimationFrame(() => stage.classList.remove('fading'));
}

/**
 * One hotspot click: Bram walks to the thing, the click resolves, and if
 * it changed rooms the change fades through black. The walk itself is the
 * instant answer; nothing else is taken while he is mid-stride.
 */
function onHotspot(spot) {
  if (fading || walker.isWalking()) return;
  state.started = true;
  audio.wake();
  // In the cottage Bram steps out of his painted stance to walk.
  document.getElementById('bram').classList.remove('veiled');
  walker.walkTo(state, spot.walkX, spot.walkY, () => {
    const result = resolveAction(state, spot.action);
    audio.play(result.sound);
    if (result.travel) {
      fading = true;
      stage.classList.add('fading');
      setTimeout(() => {
        arriveInScene(result.travel);
        fading = false;
      }, 280);
    } else {
      renderer.render(state, selectItem);
    }
  });
}

/** Clicking an inventory item selects it (highlighted) and Bram comments. */
function selectItem(itemId) {
  state.started = true;
  state.selected = state.selected === itemId ? null : itemId;
  if (state.selected !== null) say(state, BRAM, inventoryLine(state, itemId));
  renderer.render(state, selectItem);
}

/** Clicking the dialogue bar hears the rest of what is being said. */
document.getElementById('dialogue').addEventListener('click', () => {
  if (advanceDialogue(state)) {
    audio.play('page');
    renderer.render(state, selectItem);
  }
});

/**
 * Play one action with no walking and no sound — the screenshot staging
 * and scripted playtests drive the real rules through here.
 */
function playInstant(action) {
  const spot = SCENES[state.scene].hotspots.find((s) => s.action === action);
  if (spot) {
    state.bramX = spot.walkX;
    state.bramY = spot.walkY;
  }
  const result = resolveAction(state, action);
  if (result.travel) {
    const entry = SCENES[result.travel].entry;
    state.bramX = entry.x;
    state.bramY = entry.y;
  }
  state.started = true;
  renderer.render(state, selectItem);
  return result;
}

renderer.render(state, selectItem);

if (shot) {
  stageShot(shot, {
    state,
    play: playInstant,
    select: (id) => {
      state.selected = id;
    },
    advance: () => {
      advanceDialogue(state);
      renderer.render(state, selectItem);
    },
  });
  renderer.render(state, selectItem);
}

// The painted people arrive a breath after the room does: once Bram and
// Ansel are cut out of their paintings, repaint so they take their
// places. A staged screenshot is only ready once they are in it.
loadSprites(() => {
  renderer.render(state, selectItem);
  if (shot) window.__shotReady = true;
});
if (shot) setTimeout(() => { window.__shotReady = true; }, 4000);

// Exposed for scripted playtests: the live state and the instant player.
window.__game = { state, play: playInstant, selectItem };
