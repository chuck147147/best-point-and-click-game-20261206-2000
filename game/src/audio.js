// Every sound in the tower is made here, out of oscillators and filtered
// noise — no audio files, no network. The keeper's world is small sounds:
// a page turning, a match struck, oil pouring, brass on brass, and far
// under everything, the bell. The context wakes on the first touch, as
// browsers require, and a sound that cannot play yet is simply skipped.
export function createAudio() {
  let ctx = null;
  let master = null;

  function wake() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.4;
      master.connect(ctx.destination);
      return true;
    } catch {
      return false;
    }
  }

  /** A sine or triangle tone with an exponential decay envelope. */
  function tone(freq, { type = 'sine', at = 0, dur = 0.3, gain = 0.2, slide = 0 } = {}) {
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
    env.gain.setValueAtTime(0, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(env).connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  /** Filtered noise: the raw stuff of pages, matches, oil and wind. */
  function noise({ at = 0, dur = 0.3, gain = 0.15, from = 400, to = 400, type = 'bandpass', q = 1 } = {}) {
    const t0 = ctx.currentTime + at;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), t0 + dur);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + dur * 0.25);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(env).connect(master);
    src.start(t0);
  }

  const SOUNDS = {
    // A soft tick: a click answered.
    click() { tone(1500, { type: 'triangle', dur: 0.05, gain: 0.06 }); },
    // Taking a thing up: two small chime notes.
    pickup() { tone(880, { dur: 0.25, gain: 0.10 }); tone(1318, { at: 0.07, dur: 0.35, gain: 0.08 }); },
    // A page of the logbook turning.
    page() { noise({ dur: 0.28, gain: 0.10, from: 900, to: 2400, q: 0.7 }); },
    // A match struck at the stove: scratch, then the flame catches.
    match() {
      noise({ dur: 0.16, gain: 0.22, from: 3000, to: 5000, type: 'highpass' });
      noise({ at: 0.14, dur: 0.5, gain: 0.10, from: 500, to: 900, q: 0.6 });
      tone(196, { type: 'triangle', at: 0.14, dur: 0.4, gain: 0.05 });
    },
    // Brass and iron agreeing: the crank seats, a lock turns.
    clunk() {
      tone(110, { dur: 0.22, gain: 0.30 });
      tone(740, { type: 'triangle', dur: 0.10, gain: 0.10 });
      noise({ dur: 0.08, gain: 0.12, from: 2000, to: 900 });
    },
    // Oil poured from a can or a drum: a low, slow glug.
    pour() {
      noise({ dur: 0.8, gain: 0.14, from: 300, to: 180, type: 'lowpass' });
      tone(90, { dur: 0.7, gain: 0.06, slide: -25 });
      tone(140, { at: 0.3, dur: 0.3, gain: 0.04, slide: -30 });
    },
    // A door, a stair, old wood complaining.
    creak() { tone(95, { type: 'sawtooth', dur: 0.45, gain: 0.045, slide: -35 }); },
    // Wind at the glass when Bram looks out.
    wind() { noise({ dur: 0.9, gain: 0.08, from: 250, to: 700, type: 'lowpass' }); },
    // The lens cloth on glass: a long soft swish.
    polish() { noise({ dur: 0.7, gain: 0.09, from: 1200, to: 700, q: 0.8 }); },
    // The flare fired: a hiss that climbs and burns.
    flare() {
      noise({ dur: 1.4, gain: 0.20, from: 800, to: 2600, type: 'highpass' });
      noise({ at: 0.1, dur: 1.2, gain: 0.10, from: 400, to: 900 });
    },
    // The great lamp wakes: a match, a bloom of tone, and the bell.
    ignite() {
      noise({ dur: 0.2, gain: 0.18, from: 3000, to: 5000, type: 'highpass' });
      tone(262, { at: 0.15, dur: 1.6, gain: 0.10 });
      tone(392, { at: 0.15, dur: 1.6, gain: 0.07 });
      tone(523, { at: 0.2, dur: 1.8, gain: 0.05 });
    },
    // The lighthouse bell, and Ansel's shimmer — the same bell, farther off.
    bell() {
      tone(659, { dur: 2.6, gain: 0.12 });
      tone(988, { dur: 1.9, gain: 0.05 });
      tone(1318, { dur: 1.2, gain: 0.03 });
    },
  };

  /** Play a named sound; unknown names and a sleeping context are silent. */
  function play(name) {
    if (!SOUNDS[name]) return;
    if (!wake()) return;
    try {
      SOUNDS[name]();
    } catch {
      // A sound is garnish; the game goes on without it.
    }
  }

  return { play, wake };
}
