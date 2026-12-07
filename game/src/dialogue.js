// Every line Bram speaks, and the lines the rooms themselves answer with.
// Each function takes the state as puzzles.js has just left it and returns
// the line for the dialogue bar. Lines always depend on what Bram has
// already done — he never forgets, and neither does the tower.
import { addClue, lampReady } from './state.js';

export const BRAM = 'Bram, the keeper';
export const ANSEL = 'Ansel, the keeper before';

export const OPENING_LINE =
  'My last night as keeper. The storm is rising — and somewhere out there, a ship is fighting the rocks.';

// ---- The cottage ----

export function telescopeLine(state) {
  if (state.ended) return 'She is turning for the harbour now. I have watched her twice, and this time she is safe.';
  if (!state.telescopeSeen) {
    state.telescopeSeen = true;
    addClue(state, 'A ship fights the rocks — the great lamp is dark.');
    return 'A ship, fighting the rocks... and my great lamp is dark. Forty years she has burned. She will not go dark tonight — not on my watch.';
  }
  if (state.enteredInterior) return 'From the tower window she looked closer. Too close. Hurry, old man.';
  return 'Still there. Still fighting. I have seen her twice now, and she has not given up — neither will I.';
}

export function logbookLine(state) {
  if (state.logbookRead) return "I've read it — the key is already in my pocket.";
  state.logbookRead = true;
  state.hasKey = true;
  addClue(state, 'The lamp-room key sleeps in the desk drawer.');
  addClue(state, "Ansel's note: wick and handle keep in the tower room.");
  return "Last entry, in my own hand: 'The lamp-room key sleeps in the desk drawer.' So that's where I left it.";
}

export function deskLampLine(state) {
  state.hasLamp = true;
  addClue(state, 'My old oil lamp — a thousand nights.');
  return 'My old oil lamp. She has lit a thousand nights; she will light one more.';
}

export function kettleLine(state) {
  if (state.selected === 'lamp' && state.hasLamp && !state.lampLit) {
    state.lampLit = true;
    addClue(state, 'The hand lamp is lit — a flame to carry.');
    return 'There. The wick catches — the lamp burns honey-bright.';
  }
  if (state.selected === 'lamp' && state.lampLit) return 'The stove keeps the cottage warm. The lamp is already burning.';
  if (state.selected === 'key') return "The key won't light a lamp. Brass is no kindling.";
  if (state.selected) return 'Not on the stove. Some things even a storm cannot make sensible.';
  if (state.hasLamp) return "The stove burns low. A flame to carry, that's what I need — select the lamp, then the fire.";
  return 'The stove burns low. If only I had a lamp to carry the flame...';
}

export function windowLine(state) {
  if (state.ending === 'lamp') return 'The light holds. The ship will make it home.';
  if (state.ending === 'flare') return 'The flare is ash. The ship is safe — and the lamp is dark. Both are true.';
  if (state.selected === 'lamp' && state.lampLit) {
    state.windowSignalled = true;
    addClue(state, 'A hand lamp buys minutes, not safety.');
    return 'I hold her to the glass. A candle against the storm — it buys the ship minutes, not safety. The great lamp must burn.';
  }
  if (state.selected === 'lamp') return 'An unlit lamp at the window is just brass and glass. The stove first.';
  if (state.selected === 'key') return 'The key opens the lamp-room door, not the sky. Up the tower with it.';
  if (state.telescopeSeen) return 'Dark glass, dark lamp, and a ship feeling her way blind. Up the tower, old man.';
  return 'The great lamp stands dark above the rocks. A ship out there cannot see us.';
}

// ---- The tower room ----

export function towerWindowLine(state) {
  if (state.ended) return 'She is past the rocks now. I can see her lights, steady and small.';
  addClue(state, 'From the tower, the ship looks too close.');
  return 'Through the tower glass she looks closer. The rocks are white with her name on them. Hurry.';
}

export function oilCansLine(state) {
  if (state.hasOilCan) return 'One can is enough. My arms are not what they were.';
  state.hasOilCan = true;
  addClue(state, 'Oil cans on the shelf; the drum below the bench.');
  return 'An oil can, empty as a promise. The drum below the bench will fill it.';
}

export function workbenchLine(state) {
  if (state.hasWick) return 'The tin is empty now. One wick is all a night should need.';
  state.hasWick = true;
  addClue(state, 'A spare wick keeps in the bench tin.');
  return "The wick tin. One spare wick left, dry and clean — Ansel always kept one. 'A lamp is its wick,' he used to say.";
}

export function toolHooksLine(state) {
  if (state.hasCrank) return 'Hooks and hammers. The handle is in my hand already.';
  state.hasCrank = true;
  addClue(state, 'The winding handle hangs on the tool hooks.');
  return 'The winding handle, on its hook where it belongs. The clockwork at the top will not turn without it.';
}

export function oilDrumLine(state) {
  if (state.selected === 'oilcan' && state.hasOilCan && !state.oilCanFull) {
    state.oilCanFull = true;
    addClue(state, 'The oil can is full.');
    return 'I fill the can at the drum. Heavy now — enough oil to wake the great lamp.';
  }
  if (state.selected === 'oilcan' && state.oilCanFull) return "Full already. Any more and I'd be feeding the floor.";
  if (!state.hasOilCan) return 'The oil drum. Forty years of lamp oil in its belly — but I need a can to carry it up. The cans keep on the shelf.';
  if (state.selected) return 'Oil wants a can, not that. Even I know that, and I talk to furniture.';
  return 'The oil drum. Select the can, then draw — my arms remember the weight.';
}

export function lampDoorLine(state) {
  if (!state.hasKey) {
    if (state.logbookRead) return 'The lamp-room door at the top is locked, and its key is in my pocket — no. It sleeps in the desk drawer, and the logbook said so.';
    return 'Locked, as I leave it every night. The key will be wherever I last wrote it down — the logbook, perhaps.';
  }
  return 'The lamp-room door waits at the top, locked as I left it. The brass key will open it — select the key, then climb.';
}

export function backInCottageLine(state) {
  if (state.ended) return 'Back in the cottage. The stove ticks as it cools. It is done.';
  return 'Back in the cottage. The stove, the desk — and whatever I have forgotten.';
}

export function backInTowerRoomLine(state) {
  return 'The tower room again. Ropes, brass, and Ansel in the walls.';
}

// ---- The lamp room ----

export function benchLine(state) {
  if (state.hasCloth) return 'The bench holds nothing more but dust and old charts.';
  state.hasCloth = true;
  addClue(state, 'A lens cloth sleeps in the bench drawer.');
  return 'A lens cloth, folded in the bench drawer since the last inspection. The great lens will want it.';
}

export function flareCaseLine(state) {
  if (state.hasFlare) return 'The case is empty. One flare is all they ever trusted us with.';
  state.hasFlare = true;
  addClue(state, 'A signal flare sleeps in the case by the wall.');
  return 'The signal flare. One bright minute of red fire, if all else fails. God forbid.';
}

export function reservoirLine(state) {
  if (state.selected === 'oilcan' && state.hasOilCan && !state.oilCanFull) {
    return 'An empty can fills nothing. The drum in the tower room, Bram.';
  }
  if (state.lampFilled) return 'The reservoir is full. She has her oil, and the gauge glass stands high.';
  if (state.selected && state.selected !== 'oilcan') return 'Her reservoir drinks oil — nothing else. I learned that the hard way, in \'49.';
  return 'Her reservoir. Dry as a bone — the gauge glass shows nothing. She wants oil, carried up in the can.';
}

export function reservoirFilledLine(state) {
  state.lampFilled = true;
  state.oilCanFull = false;
  addClue(state, 'The great lamp has her oil.');
  return 'I pour the oil into her reservoir. She drinks deep — forty years of thirst.';
}

export function clockworkLine(state) {
  if (state.clockWound) return 'Wound already. She ticks like a heart under the floor of the world.';
  if (state.hasCrank) return 'The socket waits, empty as a mouth. The handle is in my hand — select it, then the crank.';
  return 'The clockwork that turns her. The socket waits, empty as a mouth — its handle hangs on the tool hooks in the tower room.';
}

export function clockworkWoundLine(state) {
  state.clockWound = true;
  state.hasCrank = false;
  addClue(state, 'The clockwork is wound — she will turn.');
  return 'The handle seats with a clunk. I wind — ten years of sleep groan out of her gears. She will turn.';
}

export function greatLampLine(state) {
  if (state.ended) return 'She burns. Whatever else this night took, it did not take her.';
  if (!state.lampFilled) return 'The great lamp. Cold, dry, patient. She has no oil — a lamp cannot burn on memory.';
  if (!state.wickFitted) return 'The great lamp. Her wick is charred to the root — forty storms in that black. A new wick first.';
  if (!state.lensCleaned) return 'The great lamp. Her lens is blind with salt. Light through dirty glass is a lie told to sailors.';
  if (!state.clockWound) return 'The great lamp. Ready in all but turning — her clockwork sleeps, and a still light warns no one.';
  return 'The great lamp. Oil, wick, glass, clock — all true. She wants only a flame. My hand lamp, lit, will give her one.';
}

export function wickFittedLine(state) {
  state.wickFitted = true;
  state.hasWick = false;
  addClue(state, 'A fresh wick is fitted.');
  return 'Off comes the charred old wick; on goes the new. Trimmed true, the way Ansel taught me.';
}

export function lensCleanedLine(state) {
  state.lensCleaned = true;
  addClue(state, 'The great lens is polished clean.');
  return 'I polish the great lens, panel by panel, until the sea looks back at me.';
}

export function galleryLine(state) {
  if (state.ending === 'lamp') return 'Her light sweeps the water, round and round, patient as the tide.';
  if (state.ending === 'flare') return 'Ash on the rail. The sea is dark again — but she is past the rocks.';
  if (state.selected === 'lamp') return 'Holding my little lamp to this glass? The storm would laugh. The great lamp — or nothing.';
  if (state.selected) return 'Not against the glass. Some tools are for the lamp, not the weather.';
  return 'The ship, small as a moth out there. The glass between us is thick with salt and rain.';
}

// ---- Selecting things in the inventory ----

export function inventoryLine(state, itemId) {
  switch (itemId) {
    case 'key':
      return 'The lamp-room key. Heavy brass, forty years of nights in its teeth.';
    case 'lamp':
      if (state.lampLit) return 'Burning steady. Her flame is the key to every dark room in this tower.';
      return state.hasLamp && !state.lampLit && state.scene === 'cottage'
        ? "Unlit still. The stove's flame will wake her."
        : 'Unlit. I should have lit her at the stove before climbing.';
    case 'oilcan':
      return state.oilCanFull ? 'Full of lamp oil. Heavy as a promise kept.' : 'Empty. The drum in the tower room will fill it.';
    case 'wick':
      return 'A spare wick, dry and clean. The great lamp has burned hers to the root.';
    case 'crank':
      return 'The winding handle. The clockwork at the top will not turn without it.';
    case 'cloth':
      return 'A lens cloth. For glass that a ship\'s life hangs on, nothing rougher will do.';
    case 'flare':
      return 'One signal flare. A minute of red fire — a poor, loud substitute for a lamp.';
    default:
      return '';
  }
}

/** The one thing the great lamp still wants, for lines that must name it. */
export function lampWantLine(state) {
  if (!lampReady(state)) return greatLampLine(state);
  return 'She is ready. All she wants is a flame.';
}
