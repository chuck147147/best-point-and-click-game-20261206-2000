// The night's machinery: what every click in every room actually does.
// resolveAction applies the click to the state — a thing taken, a lamp lit,
// a door unlocked, an ending chosen — sets the line that answers it, and
// reports the sound to play and whether Bram has changed rooms. The lines
// themselves live in dialogue.js and ghost.js; the order of the checks is
// the puzzle: the story decides what a click means, never brute force.
import { say, addClue, lampReady } from './state.js';
import {
  BRAM, ANSEL,
  telescopeLine, logbookLine, deskLampLine, kettleLine, windowLine,
  towerWindowLine, oilCansLine, workbenchLine, toolHooksLine, oilDrumLine,
  lampDoorLine, backInCottageLine, backInTowerRoomLine,
  benchLine, flareCaseLine, reservoirLine, reservoirFilledLine,
  clockworkLine, clockworkWoundLine, greatLampLine, wickFittedLine,
  lensCleanedLine, galleryLine,
} from './dialogue.js';
import {
  ghostFirstWords, ghostTalkBelow, ghostFirstWordsTop, ghostTalkTop,
  ghostFarewellLamp, ghostFarewellFlare,
} from './ghost.js';

/** End the night with the great lamp lit and the ship saved. */
function lightTheGreatLamp(state) {
  state.ended = true;
  state.ending = 'lamp';
  addClue(state, 'The beam is lit — the ship turns safe.');
  say(state, BRAM,
    'I touch my flame to her wick — and the great lamp WAKES. Light pours over the rocks, over the whole black sea — and the ship turns. She turns!',
    [ghostFarewellLamp()]);
  return { sound: 'ignite', travel: null };
}

/** End the night with the flare: the ship saved, the lamp dark, a disgrace. */
function burnTheFlare(state) {
  state.ended = true;
  state.ending = 'flare';
  state.hasFlare = false;
  state.selected = null;
  addClue(state, 'The flare burned — ship safe, lamp dark.');
  say(state, BRAM,
    'The flare hisses red over the gallery rail — one bright minute, no more. The ship sees it. She turns... she turns!',
    [ghostFarewellFlare()]);
  return { sound: 'flare', travel: null };
}

/** Change rooms: place the ghost, clear the hand, set the arrival line. */
function travel(state, scene, arrival) {
  state.scene = scene;
  state.selected = null;
  state.ghostHere = scene !== 'cottage' && state.ghostMet;
  const sound = arrival();
  return { sound: sound || 'creak', travel: scene };
}

const ACTIONS = {
  // ---- The cottage ----
  'telescope': (state) => {
    state.telescopeCount += 1;
    say(state, BRAM, telescopeLine(state));
    return { sound: 'wind', travel: null };
  },
  'logbook': (state) => {
    const first = !state.logbookRead;
    say(state, BRAM, logbookLine(state));
    return { sound: first ? 'page' : 'click', travel: null };
  },
  'desk-lamp': (state) => {
    say(state, BRAM, deskLampLine(state));
    return { sound: 'pickup', travel: null };
  },
  'kettle': (state) => {
    const wasLit = state.lampLit;
    say(state, BRAM, kettleLine(state));
    return { sound: !wasLit && state.lampLit ? 'match' : 'click', travel: null };
  },
  'window': (state) => {
    say(state, BRAM, windowLine(state));
    return { sound: 'wind', travel: null };
  },
  'stairs-up': (state) => travel(state, 'interior', () => {
    if (!state.enteredInterior) {
      state.enteredInterior = true;
      state.ghostMet = true;
      state.ghostHere = true;
      return ghostFirstWords(state);
    }
    say(state, BRAM, backInTowerRoomLine(state));
    return undefined;
  }),

  // ---- The tower room ----
  'tower-window': (state) => {
    say(state, BRAM, towerWindowLine(state));
    return { sound: 'wind', travel: null };
  },
  'oil-cans': (state) => {
    const had = state.hasOilCan;
    say(state, BRAM, oilCansLine(state));
    return { sound: !had && state.hasOilCan ? 'pickup' : 'click', travel: null };
  },
  'workbench': (state) => {
    const had = state.hasWick;
    say(state, BRAM, workbenchLine(state));
    return { sound: !had && state.hasWick ? 'pickup' : 'click', travel: null };
  },
  'tool-hooks': (state) => {
    const had = state.hasCrank;
    say(state, BRAM, toolHooksLine(state));
    return { sound: !had && state.hasCrank ? 'clunk' : 'click', travel: null };
  },
  'oil-drum': (state) => {
    const wasFull = state.oilCanFull;
    say(state, BRAM, oilDrumLine(state));
    return { sound: !wasFull && state.oilCanFull ? 'pour' : 'click', travel: null };
  },
  'lamp-door': (state) => {
    if (state.selected === 'key' && state.hasKey) {
      return travel(state, 'lamproom', () => {
        if (!state.enteredLampRoom) {
          state.enteredLampRoom = true;
          return ghostFirstWordsTop(state);
        }
        say(state, BRAM, 'The lamp room. She waits in her glass house, patient as a queen.');
        return undefined;
      });
    }
    say(state, BRAM, lampDoorLine(state));
    return { sound: 'click', travel: null };
  },
  'ghost': (state) => {
    if (state.scene === 'lamproom') {
      const first = state.ghostTalksTop === 0;
      say(state, ANSEL, ghostTalkTop(state));
      return { sound: first ? 'bell' : 'click', travel: null };
    }
    const first = state.ghostTalks === 0;
    say(state, ANSEL, ghostTalkBelow(state));
    return { sound: first ? 'bell' : 'click', travel: null };
  },
  'stairs-down': (state) => {
    if (state.scene === 'lamproom') {
      return travel(state, 'interior', () => say(state, BRAM, backInTowerRoomLine(state)));
    }
    return travel(state, 'cottage', () => say(state, BRAM, backInCottageLine(state)));
  },

  // ---- The lamp room ----
  'bench': (state) => {
    const had = state.hasCloth;
    say(state, BRAM, benchLine(state));
    return { sound: !had && state.hasCloth ? 'pickup' : 'click', travel: null };
  },
  'flare-case': (state) => {
    const had = state.hasFlare;
    say(state, BRAM, flareCaseLine(state));
    return { sound: !had && state.hasFlare ? 'pickup' : 'click', travel: null };
  },
  'reservoir': (state) => {
    if (state.selected === 'oilcan' && state.oilCanFull && !state.lampFilled) {
      say(state, BRAM, reservoirFilledLine(state));
      return { sound: 'pour', travel: null };
    }
    say(state, BRAM, reservoirLine(state));
    return { sound: 'click', travel: null };
  },
  'clockwork': (state) => {
    if (state.selected === 'crank' && state.hasCrank && !state.clockWound) {
      say(state, BRAM, clockworkWoundLine(state));
      return { sound: 'clunk', travel: null };
    }
    say(state, BRAM, clockworkLine(state));
    return { sound: 'click', travel: null };
  },
  'great-lamp': (state) => {
    if (state.selected === 'wick' && state.hasWick && !state.wickFitted) {
      say(state, BRAM, wickFittedLine(state));
      return { sound: 'polish', travel: null };
    }
    if (state.selected === 'cloth' && state.hasCloth && !state.lensCleaned) {
      say(state, BRAM, lensCleanedLine(state));
      return { sound: 'polish', travel: null };
    }
    if (state.selected === 'lamp' && state.hasLamp) {
      if (!state.lampLit) {
        say(state, BRAM, 'My hand lamp is dark. I need her flame to wake the great one — the stove, Bram, the stove.');
        return { sound: 'click', travel: null };
      }
      if (lampReady(state)) return lightTheGreatLamp(state);
    }
    say(state, BRAM, greatLampLine(state));
    return { sound: 'click', travel: null };
  },
  'gallery': (state) => {
    if (state.selected === 'flare' && state.hasFlare && !state.ended) {
      return burnTheFlare(state);
    }
    say(state, BRAM, galleryLine(state));
    return { sound: 'wind', travel: null };
  },
};

/** Resolve one hotspot action against the state. See the table above. */
export function resolveAction(state, action) {
  const run = ACTIONS[action];
  if (!run) return { sound: 'click', travel: null };
  return run(state);
}
