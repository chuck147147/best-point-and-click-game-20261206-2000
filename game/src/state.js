// The state of Bram's last night, across all three rooms of the lighthouse:
// the cottage, the tower room, and the lamp room at the top. Every dialogue
// line, every hotspot answer and Ansel's ghost read from here, so the game
// always remembers what the player has already done.
export function createState() {
  return {
    scene: 'cottage',        // 'cottage' | 'interior' | 'lamproom'
    started: false,          // the player has clicked something; the title shrinks
    ended: false,            // the game is complete
    ending: null,            // 'lamp' | 'flare' — how the night ended
    speaker: 'Bram, the keeper',
    dialogue: '',
    queue: [],               // further {speaker, line} beats behind the dialogue bar
    selected: null,          // the selected inventory item id, or null
    clues: [],               // strings, in the order Bram found them
    bramX: 71, bramY: 97,    // where Bram stands, in percent of the stage
    ghostHere: false,        // Ansel's ghost is standing in this room

    // The cottage.
    telescopeSeen: false,    // Bram has looked through the telescope
    telescopeCount: 0,
    logbookRead: false,      // the last entry has been read
    hasKey: false,           // the Brass Key is carried
    hasLamp: false,          // the Oil Lamp is carried
    lampLit: false,          // the hand lamp has been lit at the stove
    windowSignalled: false,  // Bram has held the lit lamp to the cottage glass

    // The tower room.
    enteredInterior: false,  // Bram has climbed to the tower room
    ghostMet: false,         // Ansel has spoken his first words
    ghostTalks: 0,           // times Bram has spoken with Ansel below
    hasOilCan: false,        // the Oil Can is carried
    oilCanFull: false,       // the Oil Can is full of lamp oil
    hasWick: false,          // the Spare Wick is carried
    hasCrank: false,         // the Crank Handle is carried

    // The lamp room.
    enteredLampRoom: false,  // Bram has unlocked the lamp-room door
    ghostTalksTop: 0,        // times Bram has spoken with Ansel at the top
    hasCloth: false,         // the Lens Cloth is carried
    hasFlare: false,         // the Signal Flare is carried
    lampFilled: false,       // the great lamp's reservoir is full
    wickFitted: false,       // a fresh wick is fitted to the great lamp
    lensCleaned: false,      // the great lens is polished clean
    clockWound: false,       // the clockwork is wound and turning
  };
}

/** Add a clue once; returns true when it was new. */
export function addClue(state, clue) {
  if (state.clues.includes(clue)) return false;
  state.clues.push(clue);
  return true;
}

/** Say a line now, optionally with further beats queued behind it. */
export function say(state, speaker, line, beats = []) {
  state.speaker = speaker;
  state.dialogue = line;
  state.queue = beats;
}

/** Advance the dialogue queue; returns false when nothing was queued. */
export function advanceDialogue(state) {
  const next = state.queue.shift();
  if (!next) return false;
  state.speaker = next.speaker;
  state.dialogue = next.line;
  return true;
}

/** True when the great lamp has oil, wick, clean glass and a wound clock. */
export function lampReady(state) {
  return state.lampFilled && state.wickFitted && state.lensCleaned && state.clockWound;
}
