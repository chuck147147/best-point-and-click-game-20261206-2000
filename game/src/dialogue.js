// Every line Bram speaks. Each handler takes the state (before the click is
// applied where noted) and returns the line for the dialogue bar. Lines
// always depend on what Bram has already done — he never forgets.
import { addClue } from './state.js';

export const OPENING_LINE =
  'My last night as keeper. The storm is rising — and somewhere out there, a ship is fighting the rocks.';

export function telescopeLine(state) {
  state.telescopeCount += 1;
  if (state.ended) return 'She is turning for the harbour now. I have watched her twice, and this time she is safe.';
  if (state.telescopeCount === 1) {
    state.telescopeSeen = true;
    addClue(state, 'A ship is fighting the rocks — and the great lamp is dark.');
    return 'A ship, fighting the rocks... and my great lamp is dark.';
  }
  return 'Still there. Still fighting. I have seen her twice now, and she has not given up — neither will I.';
}

export function logbookLine(state) {
  if (state.logbookRead) return "I've read it — the key is already in my pocket.";
  state.logbookRead = true;
  state.hasKey = true;
  addClue(state, 'The lamp-room key sleeps in the desk drawer.');
  return "Last entry, in my own hand: 'The lamp-room key sleeps in the desk drawer.' So that's where I left it.";
}

export function deskLampLine(state) {
  if (state.hasLamp) return 'The lamp is in my hand now. She burns — or she soon will.';
  state.hasLamp = true;
  addClue(state, 'My old oil lamp — she has lit a thousand nights.');
  return 'My old oil lamp. She has lit a thousand nights; she will light one more.';
}

export function kettleLine(state) {
  if (state.selected === 'lamp' && state.hasLamp && !state.lampLit) {
    state.lampLit = true;
    addClue(state, 'The lamp is lit — honey-bright.');
    return 'There. The wick catches — the lamp burns honey-bright.';
  }
  if (state.selected === 'lamp' && state.lampLit) return 'The stove keeps the cottage warm. The lamp is already burning.';
  if (state.selected === 'key') return "The key won't light a lamp. Brass is no kindling.";
  if (state.hasLamp) return "The stove burns low. A flame to carry, that's what I need — select the lamp, then the fire.";
  return "The stove burns low. If only I had a lamp to carry the flame...";
}

export function windowLine(state) {
  if (state.ended) return 'The light holds. The ship will make it home.';
  if (state.selected === 'lamp' && state.lampLit) {
    state.ended = true;
    addClue(state, 'The beam is lit — the ship turns safe.');
    return 'The light holds. The ship will make it home.';
  }
  if (state.lampLit) return 'The lamp burns in my hand. I must raise it to the window — select it, then the glass.';
  if (state.hasLamp) return 'The great lamp stands dark above the rocks. My little lamp is unlit still — the stove will wake her.';
  return 'The great lamp stands dark above the rocks. A ship out there cannot see us.';
}

export function inventoryLine(state, itemId) {
  if (itemId === 'key') return 'The lamp-room key. Heavy brass, forty years of nights in its teeth.';
  if (state.lampLit) return 'Burning steady. Time to raise her to the window.';
  return "Unlit still. The stove's flame will wake her.";
}
