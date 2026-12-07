// Bram's legs. He is a cut-out figure standing on the painted floor; when
// the player clicks a hotspot he glides to it — bobbing as he goes, quicker
// for a short step, slower across the room — and only when he arrives does
// the thing get used. A click is answered at once by the walk itself, and
// no click is ever taken while he is mid-stride.
export function createWalker(bramEl) {
  let walking = false;
  let timer = null;

  /** Put Bram somewhere at once, with no glide (scene entries, staging). */
  function place(state) {
    bramEl.style.transition = 'none';
    bramEl.style.left = `${state.bramX}%`;
    bramEl.style.top = `${state.bramY}%`;
  }

  function isWalking() {
    return walking;
  }

  /**
   * Glide Bram to (x, y) percent, then call `arrive`. With `instant` the
   * glide takes no time at all — the screenshot staging uses that, so a
   * staged frame is the real game with the walking already done.
   */
  function walkTo(state, x, y, arrive, instant = false) {
    const dx = (x - state.bramX) * 12.8;   // percent of 1280
    const dy = (y - state.bramY) * 7.2;    // percent of 720
    const dist = Math.hypot(dx, dy);
    // Both paintings of Bram face right; turn him before he sets off.
    if (x < state.bramX) bramEl.classList.add('face-left');
    else if (x > state.bramX) bramEl.classList.remove('face-left');
    state.bramX = x;
    state.bramY = y;
    if (instant || dist < 4) {
      place(state);
      arrive();
      return;
    }
    walking = true;
    bramEl.classList.add('walking');
    const ms = Math.round(Math.min(950, Math.max(240, dist * 1.15)));
    bramEl.style.transition = `left ${ms}ms ease-in-out, top ${ms}ms ease-in-out`;
    bramEl.style.left = `${x}%`;
    bramEl.style.top = `${y}%`;
    clearTimeout(timer);
    timer = setTimeout(() => {
      walking = false;
      bramEl.classList.remove('walking');
      arrive();
    }, ms + 30);
  }

  return { place, walkTo, isWalking };
}
