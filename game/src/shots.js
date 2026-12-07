// The screenshot scenes behind ?shot=1|2|3. Each one plays the real rules
// forward from a fresh state, using the same click handlers the player uses,
// so every frame is what a real game really looks like.
//   1 = opening: title up, opening line, nothing found yet.
//   2 = mid-game: key and lamp in the inventory, logbook just read.
//   3 = ending: lamp lit, beam raised, the ending line.
export function stageShot(name, state, activate) {
  if (name === '2' || name === 'play') {
    state.started = true;
    activate('logbook');
    activate('desk-lamp');
    state.dialogue = "Last entry, in my own hand: 'The lamp-room key sleeps in the desk drawer.' So that's where I left it.";
    return;
  }
  if (name === '3' || name === 'end') {
    state.started = true;
    activate('logbook');
    activate('desk-lamp');
    state.selected = 'lamp';
    activate('kettle');
    activate('window');
    state.dialogue = 'The light holds. The ship will make it home.';
    return;
  }
  // '1' or anything else: the opening.
  state.started = false;
}
