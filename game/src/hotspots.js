// The clickable things in the painted cottage. Positions are percentages of
// the 1280x720 stage, measured against the painted scene itself:
// the round window left, the telescope over the desk, the logbook open,
// the oil lamp burning on the desk, the copper kettle on the stove at right.
export const HOTSPOTS = [
  // The window comes first so it sits underneath the desk objects where
  // their areas overlap (the telescope leans across its lower edge).
  {
    id: 'window', label: 'Round Window', action: 'window',
    left: 4, top: 12, width: 46, height: 62,
    hint: 'Look out at the storm',
  },
  {
    id: 'telescope', label: 'Brass Telescope', action: 'telescope',
    left: 34, top: 53, width: 25, height: 17,
    hint: 'Peer through the telescope',
  },
  {
    id: 'logbook', label: 'Logbook', action: 'logbook',
    left: 45, top: 70, width: 21, height: 14,
    hint: 'Read the open logbook',
  },
  {
    id: 'desk-lamp', label: 'Oil Lamp', action: 'desk-lamp',
    left: 56.5, top: 44, width: 7, height: 28,
    hint: 'Take the oil lamp',
  },
  {
    id: 'kettle', label: 'Copper Kettle', action: 'kettle',
    left: 86.5, top: 53, width: 11, height: 20,
    hint: 'The stove flame',
  },
];

/**
 * Build one pulsing, labelled button per hotspot inside `container`.
 * `onActivate` receives the hotspot's action id. Returns the buttons by id.
 */
export function buildHotspots(container, onActivate) {
  const buttons = {};
  for (const spot of HOTSPOTS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hotspot';
    button.id = `hotspot-${spot.id}`;
    button.style.left = `${spot.left}%`;
    button.style.top = `${spot.top}%`;
    button.style.width = `${spot.width}%`;
    button.style.height = `${spot.height}%`;
    button.setAttribute('aria-label', `${spot.label}: ${spot.hint}`);
    button.title = spot.hint;
    const ring = document.createElement('span');
    ring.className = 'ring';
    ring.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = spot.label;
    button.append(ring, label);
    button.addEventListener('click', () => onActivate(spot.action));
    container.append(button);
    buttons[spot.id] = button;
  }
  return buttons;
}
