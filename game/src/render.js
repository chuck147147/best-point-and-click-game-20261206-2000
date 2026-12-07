// Paints the state onto the page: the room's painting, its hotspots, Bram
// standing where he stands, Ansel where he haunts, the dialogue with its
// speaker, the clue log, the inventory strip, and the light — or the
// flare — of the ending. Nothing here decides anything; it only shows.
import { SCENES } from './scenes.js';
import { inventorySlots } from './inventory.js';
import { ANSEL } from './dialogue.js';

export function createRenderer({ onHotspot, walker }) {
  const stage = document.getElementById('stage');
  const sceneImg = document.getElementById('scene');
  const title = document.getElementById('title');
  const dialogueBox = document.getElementById('dialogue');
  const speakerEl = document.getElementById('dialogue-speaker');
  const line = document.getElementById('dialogue-line');
  const cluesBox = document.getElementById('clues');
  const clueList = document.getElementById('clue-list');
  const inventory = document.getElementById('inventory');
  const status = document.getElementById('status');
  const hotspotLayer = document.getElementById('hotspots');
  const bram = document.getElementById('bram');
  const ghost = document.getElementById('ghost');

  function renderHotspots(state) {
    hotspotLayer.replaceChildren();
    for (const spot of SCENES[state.scene].hotspots) {
      if (spot.when && !spot.when(state)) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotspot';
      button.id = `hotspot-${spot.id}`;
      button.style.left = `${spot.left}%`;
      button.style.top = `${spot.top}%`;
      button.style.width = `${spot.width}%`;
      button.style.height = `${spot.height}%`;
      button.setAttribute('aria-label', `${spot.label}: ${spot.hint}`);
      button.title = spot.hint;
      const ring = document.createElement('span');
      ring.className = 'ring';
      ring.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = spot.label;
      button.append(ring, label);
      button.addEventListener('click', () => onHotspot(spot));
      hotspotLayer.append(button);
    }
  }

  function renderInventory(state, onSelect) {
    inventory.replaceChildren();
    for (const slot of inventorySlots(state)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'slot' + (slot.held ? '' : ' empty') + (state.selected === slot.id ? ' selected' : '');
      button.setAttribute('aria-label', slot.held ? `${slot.name} — click to select` : `${slot.name} — not yet found`);
      if (!slot.held) {
        const note = document.createElement('span');
        note.className = 'empty-note';
        note.textContent = '—';
        button.append(note);
      } else if (slot.img) {
        const img = document.createElement('img');
        img.src = slot.img;
        img.alt = slot.name;
        if (slot.id === 'lamp') img.className = slot.lit ? 'lit' : 'unlit';
        const name = document.createElement('span');
        name.className = 'name';
        name.textContent = slot.name;
        button.append(img, name);
        button.addEventListener('click', () => onSelect(slot.id));
      } else {
        const pic = document.createElement('span');
        pic.className = 'icon';
        pic.innerHTML = slot.svg;
        const name = document.createElement('span');
        name.className = 'name';
        name.textContent = slot.name;
        button.append(pic, name);
        button.addEventListener('click', () => onSelect(slot.id));
      }
      inventory.append(button);
    }
  }

  function render(state, onSelect) {
    const scene = SCENES[state.scene];
    if (sceneImg.getAttribute('src') !== scene.image) {
      sceneImg.src = scene.image;
      sceneImg.alt = scene.alt;
    }
    stage.classList.toggle('lamp-lit', state.ending === 'lamp');
    stage.classList.toggle('flare-lit', state.ending === 'flare');
    title.classList.toggle('small', state.started);

    // Ansel stands where this room keeps him, or nowhere.
    if (state.ghostHere && scene.ghostSpot) {
      ghost.style.display = 'block';
      ghost.style.left = `${scene.ghostSpot.x}%`;
      ghost.style.top = `${scene.ghostSpot.y}%`;
      ghost.style.height = `${scene.ghostHeight}px`;
      ghost.style.width = `${Math.round(scene.ghostHeight / 2)}px`;
    } else {
      ghost.style.display = 'none';
    }
    bram.style.height = `${scene.bramHeight}px`;
    bram.style.width = `${Math.round(scene.bramHeight * 0.5)}px`;
    bram.classList.toggle('has-lamp', state.hasLamp);
    bram.classList.toggle('lamp-lit', state.lampLit);
    // In the cottage the painted Bram is Bram; the cut-out shows only mid-walk.
    bram.classList.toggle('veiled', state.scene === 'cottage' && !walker.isWalking());
    if (!walker.isWalking()) walker.place(state);

    renderHotspots(state);

    speakerEl.textContent = state.speaker;
    dialogueBox.classList.toggle('ghost-voice', state.speaker === ANSEL);
    line.textContent = state.dialogue;
    if (state.queue.length > 0) {
      const more = document.createElement('span');
      more.className = 'more';
      more.textContent = ' ▸';
      line.append(more);
    }
    if (state.ended) {
      const end = document.createElement('span');
      end.className = 'end';
      end.textContent = state.ending === 'lamp' ? 'The End — the light holds.' : 'The End — a minute of light.';
      line.append(end);
    }
    status.textContent = state.dialogue;

    cluesBox.classList.toggle('empty', state.clues.length === 0);
    clueList.replaceChildren();
    for (const clue of state.clues) {
      const item = document.createElement('li');
      item.textContent = clue;
      clueList.append(item);
    }
    renderInventory(state, onSelect);
  }

  return { render };
}
