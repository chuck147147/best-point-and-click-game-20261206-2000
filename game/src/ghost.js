// Ansel, the keeper before Bram, who kept this light thirty years and lost
// it in one night of weather. He stands in the tower rooms still, and he
// remembers everything Bram has done — what he read, what he lit, what he
// carried up, and what he forgot. His lines are picked from the state, so
// no two climbs up the tower hear quite the same ghost.
import { ANSEL } from './dialogue.js';
import { say } from './state.js';

/**
 * Ansel's first words, spoken the moment Bram first enters the tower room.
 * He judges the climb: the log read or unread, the lamp lit or dark.
 */
export function ghostFirstWords(state) {
  state.ghostMet = true;
  if (!state.lampLit && !state.logbookRead) {
    say(state, ANSEL,
      'In the dark, boy, and the log unread? Sit a moment. The key sleeps in the desk drawer — and a keeper lights his lamp before he climbs.',
      [{ speaker: ANSEL, line: 'I fell on these stairs in the dark, the winter of \'61. The sea keeps what it catches, Bram. It kept me.' }]);
    return 'bell';
  }
  if (!state.lampLit) {
    say(state, ANSEL,
      'You read the log but climb in the dark? I fell on these stairs in the dark, the winter of \'61. Light your lamp at the stove, boy — the sea keeps what it catches.',
      []);
    return 'bell';
  }
  if (!state.logbookRead) {
    say(state, ANSEL,
      'Forty years, and you still have not read the log\'s last page. The key sleeps in the desk drawer, boy — it always did. I wrote nothing there. You did.',
      []);
    return 'bell';
  }
  say(state, ANSEL,
    'Lamp lit, log read, key in pocket. You climb my stairs like a keeper, Bram. I taught you the lamp. Tonight you teach me whether you learned.',
    []);
  return 'bell';
}

/** What Ansel says when Bram speaks to him in the tower room. */
export function ghostTalkBelow(state) {
  state.ghostTalks += 1;
  if (!state.hasOilCan) {
    return 'The cans are on the shelf, boy. They were always on the shelf. You dusted them every spring and never once looked up.';
  }
  if (!state.oilCanFull) {
    return 'Oil below the bench, in the drum. Fill the can before you climb — the great lamp drinks oil, not hope.';
  }
  if (!state.hasWick) {
    return 'And a wick, boy. The tin on the bench. A lamp is only its wick, trimmed and true — I told you that the day you came, all elbows and ears.';
  }
  if (!state.hasCrank) {
    return 'The handle hangs with the tools. The clockwork has slept ten years; it will not wake for bare hands, however sorry they are.';
  }
  return 'You have the makings of a light, Bram. Up you go. Mind the door at the top — you locked it yourself, every night, like a prayer.';
}

/** Ansel's first words at the top, judging what Bram carried up. */
export function ghostFirstWordsTop(state) {
  const ready = state.hasWick && state.oilCanFull && state.hasCrank;
  if (ready) {
    say(state, ANSEL,
      'Oil, wick, handle — you came up ready. I never did, that last night. I came up with a song and empty hands. Finish it, keeper.',
      []);
    return 'bell';
  }
  const missing = [];
  if (!state.oilCanFull) missing.push('oil');
  if (!state.hasWick) missing.push('a wick');
  if (!state.hasCrank) missing.push('the winding handle');
  say(state, ANSEL,
    `So. The lamp room. Smell that? Dust and cold brass. You came up short, boy — no ${missing.join(', no ')}. They keep below, where they always kept.`,
    [{ speaker: ANSEL, line: 'I will be here when you climb back. The dead are patient. The ship is not.' }]);
  return 'bell';
}

/** What Ansel says when Bram speaks to him in the lamp room. */
export function ghostTalkTop(state) {
  state.ghostTalksTop += 1;
  if (state.ended) {
    return state.ending === 'lamp'
      ? 'There she burns. Rest now, keeper — the light holds, and so, at last, do I.'
      : 'A minute of light, and the ship turned. I know that road, Bram. I chose it too, once.';
  }
  if (!state.lensCleaned) {
    return 'Salt on the lens, boy. A lamp is only as honest as its glass. The cloth sleeps in the bench drawer, where the inspector left it in \'58.';
  }
  if (!state.clockWound) {
    return 'Wind her, boy. A still light is a landmark; a turning light is a warning. Ships read the turning.';
  }
  if (state.hasFlare) {
    return 'That flare in the case — one bright minute, then the dark again. And the great lamp ready at your hand. Choose with your eyes open, keeper.';
  }
  return 'I kept this light thirty years and lost it in one night of weather. You have one night to win it back. It is enough. It was always enough.';
}

/** Ansel's farewell, queued behind Bram's own line at the lamp ending. */
export function ghostFarewellLamp() {
  return {
    speaker: ANSEL,
    line: 'There she burns. Thirty years I kept her, and lost her in one night of weather. You have kept her better, Bram. Rest now, keeper — the light holds.',
  };
}

/** Ansel's farewell, queued behind Bram's own line at the flare ending. */
export function ghostFarewellFlare() {
  return {
    speaker: ANSEL,
    line: 'A minute of light, and the ship is saved. But the great lamp is dark, Bram, and so is your name. I know that road. I chose it too, once.',
  };
}
