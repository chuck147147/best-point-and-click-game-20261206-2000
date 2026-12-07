// The state of one night in the cottage: what Bram has seen, found and lit.
// Every dialogue line and every hotspot answer reads from here, so Bram
// always remembers what the player has already done.
export function createState() {
  return {
    started: false,          // the player has clicked something; the title shrinks
    telescopeSeen: false,    // Bram has looked through the telescope
    telescopeCount: 0,
    logbookRead: false,      // the last entry has been read
    hasKey: false,           // Brass Key is in inventory slot 1
    hasLamp: false,          // Oil Lamp is in inventory slot 2
    lampLit: false,          // the lamp has been lit at the stove
    ended: false,            // the beam is raised and the ship is safe
    selected: null,          // 'key' | 'lamp' | null — the selected inventory item
    dialogue: '',
    clues: [],               // strings, in the order Bram found them
  };
}

/** Add a clue once; returns true when it was new. */
export function addClue(state, clue) {
  if (state.clues.includes(clue)) return false;
  state.clues.push(clue);
  return true;
}

/** Inventory slots, left to right: the Brass Key, then the Oil Lamp. */
export function inventorySlots(state) {
  return [
    { id: 'key', name: 'Brass Key', src: './assets/key.png', held: state.hasKey },
    { id: 'lamp', name: 'Oil Lamp', src: './assets/lamp.png', held: state.hasLamp, lit: state.lampLit },
  ];
}
