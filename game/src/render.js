// Paints the state onto the page: Bram's line, the clue log, the two
// inventory slots, the title size, and the beam glow over the window.
import { inventorySlots } from './state.js';

export function createRenderer() {
  const stage = document.getElementById('stage');
  const title = document.getElementById('title');
  const line = document.getElementById('dialogue-line');
  const cluesBox = document.getElementById('clues');
  const clueList = document.getElementById('clue-list');
  const inventory = document.getElementById('inventory');
  const status = document.getElementById('status');
  const hotspotButtons = {};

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
      } else {
        const img = document.createElement('img');
        img.src = slot.src;
        img.alt = slot.name;
        if (slot.id === 'lamp') img.className = slot.lit ? 'lit' : 'unlit';
        const name = document.createElement('span');
        name.className = 'name';
        name.textContent = slot.name;
        button.append(img, name);
        button.addEventListener('click', () => onSelect(slot.id));
      }
      inventory.append(button);
    }
  }

  function render(state, onSelect) {
    line.textContent = state.dialogue;
    if (state.ended) {
      const end = document.createElement('span');
      end.className = 'end';
      end.textContent = 'The End — the light holds.';
      line.append(end);
    }
    status.textContent = state.dialogue + (state.ended ? ' The End — the light holds.' : '');
    title.classList.toggle('small', state.started);
    stage.classList.toggle('beam-lit', state.ended);
    cluesBox.classList.toggle('empty', state.clues.length === 0);
    clueList.replaceChildren();
    for (const clue of state.clues) {
      const item = document.createElement('li');
      item.textContent = clue;
      clueList.append(item);
    }
    renderInventory(state, onSelect);
  }

  return { render, hotspotButtons };
}
