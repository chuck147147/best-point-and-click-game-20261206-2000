// The three painted rooms of the lighthouse, and everything clickable in
// them. Positions are percentages of the 1280x720 stage, measured against
// each painting itself. Every hotspot names where Bram walks to stand
// (walkX/walkY, his feet in percent) before its action fires, and may carry
// a `when` predicate: a taken or spent thing stops offering itself.
// Hotspot order is paint order — the first in the list sits deepest.
// The bottom bar overlays the stage's last 128px (below 82.2%): only its
// dialogue box (left, at most 672px wide, from 83.9% down) and the
// inventory slots (right, from x=740px, 83.9% down) take clicks there,
// so every hotspot's centre must sit above 82.2% — or, for the oil drum,
// in the open floor between box and slots. Low rects reach up from
// their painted things until their centres clear that line.
export const SCENES = {
  cottage: {
    image: './assets/scene.webp',
    alt: "Keeper Bram's lighthouse cottage in a storm: a great round window over a wild sea, a ship, and the lighthouse beam",
    entry: { x: 71, y: 97 },
    bramHeight: 470,
    ghostSpot: null,
    ghostHeight: 0,
    hotspots: [
      {
        id: 'window', label: 'Round Window', action: 'window',
        left: 4, top: 12, width: 46, height: 62, walkX: 30, walkY: 92,
        hint: 'Look out at the storm',
      },
      {
        id: 'telescope', label: 'Brass Telescope', action: 'telescope',
        left: 34, top: 53, width: 25, height: 17, walkX: 46, walkY: 90,
        hint: 'Peer through the telescope',
      },
      {
        id: 'logbook', label: 'Logbook', action: 'logbook',
        left: 45, top: 70, width: 21, height: 14, walkX: 53, walkY: 92,
        hint: 'Read the open logbook',
      },
      {
        id: 'desk-lamp', label: 'Oil Lamp', action: 'desk-lamp',
        left: 56.5, top: 44, width: 7, height: 28, walkX: 59, walkY: 90,
        hint: 'Take the oil lamp',
        when: (s) => !s.hasLamp,
      },
      {
        id: 'kettle', label: 'Copper Kettle', action: 'kettle',
        left: 86.5, top: 53, width: 11, height: 20, walkX: 83, walkY: 90,
        hint: 'The stove flame',
      },
      {
        id: 'stairs', label: 'Tower Stairs', action: 'stairs-up',
        left: 0, top: 50, width: 10, height: 48, walkX: 9, walkY: 93,
        hint: 'Climb to the tower room',
      },
    ],
  },

  interior: {
    image: './assets/interior.webp',
    alt: 'The tower room: an iron spiral stair, shelves of brass oil cans and rope, a workbench under a burning lantern',
    entry: { x: 14, y: 95 },
    bramHeight: 330,
    ghostSpot: { x: 50, y: 90 },
    ghostHeight: 320,
    hotspots: [
      {
        id: 'tower-window', label: 'Tower Window', action: 'tower-window',
        left: 7, top: 28, width: 16, height: 46, walkX: 17, walkY: 90,
        hint: 'Look out at the ship',
      },
      {
        id: 'lamp-door', label: 'Lamp-Room Stairs', action: 'lamp-door',
        left: 36, top: 6, width: 22, height: 54, walkX: 45, walkY: 88,
        hint: 'Climb to the lamp room',
      },
      {
        id: 'oil-cans', label: 'Oil Cans', action: 'oil-cans',
        left: 79, top: 26, width: 19, height: 18, walkX: 84, walkY: 90,
        hint: 'Take an oil can',
      },
      {
        id: 'tool-hooks', label: 'Tool Hooks', action: 'tool-hooks',
        left: 77, top: 56, width: 16, height: 18, walkX: 82, walkY: 90,
        hint: 'The hanging tools',
      },
      {
        id: 'workbench', label: 'Workbench', action: 'workbench',
        left: 62, top: 70, width: 36, height: 23, walkX: 74, walkY: 93,
        hint: 'The wick tin and tools',
      },
      {
        id: 'oil-drum', label: 'Oil Drum', action: 'oil-drum',
        left: 50, top: 82, width: 13, height: 16, walkX: 55, walkY: 94,
        hint: 'The lamp-oil drum',
      },
      {
        id: 'ghost', label: 'Ansel, the Keeper Before', action: 'ghost',
        left: 43, top: 50, width: 13, height: 42, walkX: 41, walkY: 91,
        hint: 'Speak with the ghost',
        when: (s) => s.ghostHere,
      },
      {
        id: 'stairs-down', label: 'Cottage Stairs', action: 'stairs-down',
        left: 1, top: 73, width: 14, height: 13, walkX: 10, walkY: 94,
        hint: 'Back down to the cottage',
      },
    ],
  },

  lamproom: {
    image: './assets/lamproom.webp',
    alt: 'The lamp room: the great Fresnel lens in its brass cage, storm glass on every side, a ship small on a black sea',
    entry: { x: 86, y: 95 },
    bramHeight: 330,
    ghostSpot: { x: 79, y: 64 },
    ghostHeight: 300,
    hotspots: [
      {
        id: 'gallery', label: 'Storm Glass', action: 'gallery',
        left: 8, top: 14, width: 22, height: 58, walkX: 21, walkY: 90,
        hint: 'Look out — or fire the flare',
      },
      {
        id: 'great-lamp', label: 'The Great Lamp', action: 'great-lamp',
        left: 37, top: 12, width: 30, height: 62, walkX: 50, walkY: 91,
        hint: 'The great lamp herself',
      },
      {
        id: 'reservoir', label: 'Oil Reservoir', action: 'reservoir',
        left: 36, top: 76, width: 16, height: 14, walkX: 44, walkY: 93,
        hint: 'Her oil reservoir',
      },
      {
        id: 'clockwork', label: 'Clockwork', action: 'clockwork',
        left: 60, top: 74, width: 13, height: 14, walkX: 64, walkY: 93,
        hint: 'The turning clockwork',
      },
      {
        id: 'bench', label: 'Chart Bench', action: 'bench',
        left: 16, top: 72, width: 15, height: 17, walkX: 25, walkY: 93,
        hint: 'The bench drawer',
      },
      {
        id: 'flare-case', label: 'Flare Case', action: 'flare-case',
        left: 11, top: 71, width: 10, height: 23, walkX: 18, walkY: 95,
        hint: 'The signal-flare case',
      },
      {
        id: 'ghost-top', label: 'Ansel, the Keeper Before', action: 'ghost',
        left: 74, top: 32, width: 11, height: 36, walkX: 71, walkY: 90,
        hint: 'Speak with the ghost',
        when: (s) => s.ghostHere,
      },
      {
        id: 'stairs-down-top', label: 'Tower Stairs', action: 'stairs-down',
        left: 90, top: 74, width: 10, height: 12, walkX: 90, walkY: 94,
        hint: 'Back down to the tower room',
      },
    ],
  },
};
