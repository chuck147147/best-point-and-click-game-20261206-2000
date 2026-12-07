// The screenshot scenes behind ?shot=1|2|3|4. Each one plays the real
// rules forward from a fresh state, through the same resolveAction the
// player uses, with the walking done instantly — so every frame is what
// the game really looks like at that moment of the night.
//   1 = the cottage opening: title up, opening line, empty pockets.
//   2 = the tower room: Ansel's ghost speaking, key and lit lamp carried.
//   3 = the lamp room before the finale: a full inventory, the ghost
//       warning Bram about the salt on the lens.
//   4 = the ending: the great lamp lit, the ship turning, Ansel's farewell.
export function stageShot(name, api) {
  const { state, play, select, advance } = api;

  if (name === '2' || name === 'ghost') {
    play('logbook');
    play('desk-lamp');
    select('lamp');
    play('kettle');
    play('stairs-up');
    state.bramX = 38;
    state.bramY = 90;
    return;
  }

  if (name === '3' || name === 'lamproom') {
    stageShot('2', api);
    play('oil-cans');
    play('workbench');
    play('tool-hooks');
    select('oilcan');
    play('oil-drum');
    select('key');
    play('lamp-door');
    play('bench');
    play('flare-case');
    play('ghost');
    return;
  }

  if (name === '4' || name === 'ending') {
    stageShot('3', api);
    select('oilcan');
    play('reservoir');
    select('wick');
    play('great-lamp');
    select('cloth');
    play('great-lamp');
    select('crank');
    play('clockwork');
    select('lamp');
    play('great-lamp');
    advance();
    return;
  }

  // '1' or anything else: the opening.
  state.started = false;
}
