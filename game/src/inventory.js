// Bram's pockets: the catalogue of everything he can carry up the tower, and
// the slots the inventory strip shows. The key and the hand lamp are slices
// of the oil painting; the rest are amber line engravings in the same hand —
// one stroke weight, one palette — drawn here as inline SVG so the game
// stays a handful of files with no extra requests.
const STROKE = '#f2b95c';

function engraving(body) {
  return `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

const ICONS = {
  // A brass oil can: round body, long spout, pump handle.
  oilcan: (full) => engraving(`
    <path d="M18 50 L22 30 L40 30 L44 50 Z" fill="${full ? 'rgba(242,185,92,0.35)' : 'rgba(242,185,92,0.06)'}"/>
    <path d="M40 32 L54 18"/><path d="M50 14 L56 20"/>
    <path d="M24 30 L24 22 L38 22 L38 30"/><path d="M31 22 L31 15"/>
    <path d="M14 54 L48 54"/>`),
  // A spare wick: a short brass tube with pale strands rising out of it.
  wick: () => engraving(`
    <path d="M24 34 L40 34 L38 54 L26 54 Z" fill="rgba(242,185,92,0.10)"/>
    <path d="M28 34 C27 26 25 22 22 16" stroke="#f4e3c2"/>
    <path d="M32 34 C32 27 32 21 32 13" stroke="#f4e3c2"/>
    <path d="M36 34 C37 26 39 22 42 16" stroke="#f4e3c2"/>
    <path d="M21 54 L43 54"/>`),
  // The clockwork's winding handle: a ring, an arm, and a wooden grip.
  crank: () => engraving(`
    <circle cx="18" cy="46" r="7"/>
    <path d="M24 41 L44 24"/>
    <path d="M44 24 L52 24" stroke="#d9a37e"/>
    <circle cx="44" cy="24" r="3.5" fill="${STROKE}"/>
    <path d="M14 24 C14 16 20 11 27 12" stroke-dasharray="1 6"/>`),
  // A folded lens cloth: soft waves in a neat square.
  cloth: () => engraving(`
    <path d="M14 20 C24 14 40 26 50 19 L50 44 C40 51 24 39 14 45 Z" fill="rgba(244,227,194,0.10)" stroke="#f4e3c2"/>
    <path d="M14 31 C24 25 40 37 50 30" stroke="#f4e3c2"/>
    <path d="M14 44 C24 38 40 49 50 43" stroke="#f4e3c2"/>`),
  // A signal flare: a red tube with a striker cap and a warning band.
  flare: () => engraving(`
    <path d="M26 12 L38 12 L38 52 L26 52 Z" fill="rgba(217,106,74,0.30)" stroke="#d96a4a"/>
    <path d="M26 24 L38 24" stroke="#d96a4a"/>
    <path d="M29 6 L35 6 L35 12 L29 12 Z"/>
    <path d="M22 56 L42 56"/>`),
};

/** Every carryable thing, in the order the strip shows them. */
export const ITEMS = [
  { id: 'key', name: 'Brass Key' },
  { id: 'lamp', name: 'Oil Lamp' },
  { id: 'oilcan', name: 'Oil Can' },
  { id: 'wick', name: 'Spare Wick' },
  { id: 'crank', name: 'Crank Handle' },
  { id: 'cloth', name: 'Lens Cloth' },
  { id: 'flare', name: 'Signal Flare' },
];

/** Does Bram carry this item right now? (Used-up tools leave his pockets.) */
export function itemHeld(state, id) {
  switch (id) {
    case 'key': return state.hasKey;
    case 'lamp': return state.hasLamp;
    case 'oilcan': return state.hasOilCan;
    case 'wick': return state.hasWick;
    case 'crank': return state.hasCrank;
    case 'cloth': return state.hasCloth;
    case 'flare': return state.hasFlare;
    default: return false;
  }
}

/**
 * The slots for the inventory strip: one per carried item, in catalogue
 * order, each with the picture the strip should draw. While Bram carries
 * nothing the strip shows two dashed, waiting slots — the promise of the
 * key and the lamp he has not found yet.
 */
export function inventorySlots(state) {
  const held = ITEMS.filter((item) => itemHeld(state, item.id));
  if (held.length === 0) {
    return [
      { id: 'key', name: 'Brass Key', held: false },
      { id: 'lamp', name: 'Oil Lamp', held: false },
    ];
  }
  return held.map((item) => {
    const slot = { id: item.id, name: item.name, held: true };
    if (item.id === 'key') slot.img = './assets/key.png';
    if (item.id === 'lamp') {
      slot.img = './assets/lamp.png';
      slot.lit = state.lampLit;
    }
    if (item.id === 'oilcan') {
      slot.svg = ICONS.oilcan(state.oilCanFull);
      slot.name = state.oilCanFull ? 'Oil Can (full)' : 'Oil Can';
    }
    if (item.id === 'wick') slot.svg = ICONS.wick();
    if (item.id === 'crank') slot.svg = ICONS.crank();
    if (item.id === 'cloth') slot.svg = ICONS.cloth();
    if (item.id === 'flare') slot.svg = ICONS.flare();
    return slot;
  });
}
