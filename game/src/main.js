// Boot and the one game loop: there is no animation loop — the cottage is a
// painted still, and every click answers at once. This file wires the
// hotspots and the inventory to the dialogue, renders the result, and stages
// the ?shot=1|2|3 screenshot scenes. The stage scales to fit the window
// while keeping its 1280x720 play area.
import { createState } from './state.js';
import {
  OPENING_LINE, deskLampLine, inventoryLine, kettleLine,
  logbookLine, telescopeLine, windowLine,
} from './dialogue.js';
import { buildHotspots } from './hotspots.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const state = createState();
state.dialogue = OPENING_LINE;
const renderer = createRenderer();

/** Fit the 1280x720 stage into the window without changing its coordinates. */
function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();

/** Run one hotspot's action, then repaint. Returns the line Bram spoke. */
function activate(action) {
  state.started = true;
  switch (action) {
    case 'telescope': state.dialogue = telescopeLine(state); break;
    case 'logbook': state.dialogue = logbookLine(state); break;
    case 'desk-lamp': state.dialogue = deskLampLine(state); break;
    case 'kettle': state.dialogue = kettleLine(state); break;
    case 'window': state.dialogue = windowLine(state); break;
    default: break;
  }
  renderer.render(state, selectItem);
  return state.dialogue;
}

/** Clicking an inventory item selects it (highlighted) and Bram comments. */
function selectItem(itemId) {
  state.started = true;
  state.selected = state.selected === itemId ? null : itemId;
  if (state.selected !== null) state.dialogue = inventoryLine(state, itemId);
  renderer.render(state, selectItem);
}

const buttons = buildHotspots(document.getElementById('hotspots'), activate);
// Hide the desk lamp's hotspot once Bram has taken it.
const deskLampButton = buttons['desk-lamp'];
const originalRender = renderer.render.bind(renderer);
renderer.render = (s, onSelect) => {
  deskLampButton.classList.toggle('taken', s.hasLamp);
  originalRender(s, onSelect);
};

renderer.render(state, selectItem);

if (shot) {
  stageShot(shot, state, activate);
  renderer.render(state, selectItem);
  window.__shotReady = true;
}

// Exposed for scripted playtests: the live state and the click handlers.
window.__game = { state, activate, selectItem };
