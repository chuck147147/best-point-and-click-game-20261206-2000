// The painted people, cut out of their paintings when the game loads.
// Bram was painted twice — standing, and mid-stride — on flat chroma
// green; this file keys the green away with a feathered edge and pulls
// the green spill out of the paint that remains, then crops him to his
// own outline. Ansel was painted on pure black, so he needs no cutting:
// cropped to his glow and laid over the room with 'screen' blending,
// the black simply never arrives. What the page shows is the paintings
// themselves, never a drawn silhouette.

/** Load one of the game's own asset files as an image. */
function loadPainting(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`painting failed to load: ${src}`));
    img.src = src;
  });
}

/** Draw a painting onto a fresh canvas at its natural size. */
function paintCanvas(img) {
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  canvas.getContext('2d').drawImage(img, 0, 0);
  return canvas;
}

/** The colour of a painting's ground, averaged from its four corners. */
function groundColour(data, width, height) {
  let r = 0, g = 0, b = 0, n = 0;
  const patches = [[0, 0], [width - 10, 0], [0, height - 10], [width - 10, height - 10]];
  for (const [px, py] of patches) {
    for (let y = py; y < py + 10; y += 1) {
      for (let x = px; x < px + 10; x += 1) {
        const i = (y * width + x) * 4;
        r += data[i]; g += data[i + 1]; b += data[i + 2]; n += 1;
      }
    }
  }
  return { r: r / n, g: g / n, b: b / n };
}

/**
 * Cut Bram out of the green: alpha follows the distance from the ground
 * colour through a soft step, so impasto edges feather instead of
 * fringing, and any pixel that stays has its green pulled back toward
 * its own red and blue — no green halo survives the cut.
 */
function keyOutGreen(img) {
  const canvas = paintCanvas(img);
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const image = ctx.getImageData(0, 0, width, height);
  const data = image.data;
  const key = groundColour(data, width, height);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const dist = Math.hypot(r - key.r, g - key.g, b - key.b);
    let a = (dist - 42) / 78;
    a = a < 0 ? 0 : a > 1 ? 1 : a;
    a = a * a * (3 - 2 * a);
    data[i + 3] = Math.round(a * 255);
    if (a > 0) {
      const strongest = Math.max(r, b);
      if (g > strongest) data[i + 1] = Math.round(strongest + (g - strongest) * 0.22);
    }
  }
  ctx.putImageData(image, 0, 0);
  return cropCanvas(canvas, (data, i) => data[i + 3] > 10);
}

/** Cut Ansel out of the black by his light alone; his paint stays whole. */
function cropByLight(img) {
  const canvas = paintCanvas(img);
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const data = ctx.getImageData(0, 0, width, height).data;
  return cropCanvas(canvas, (d, i) => Math.max(d[i], d[i + 1], d[i + 2]) > 14);
}

/** Crop a canvas to the bounding box of the pixels `keeps` accepts. */
function cropCanvas(canvas, keeps) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const data = ctx.getImageData(0, 0, width, height).data;
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (keeps(data, (y * width + x) * 4)) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  if (right < 0) return canvas;
  left = Math.max(0, left - 2);
  top = Math.max(0, top - 2);
  right = Math.min(width - 1, right + 2);
  bottom = Math.min(height - 1, bottom + 2);
  const cut = document.createElement('canvas');
  cut.width = right - left + 1;
  cut.height = bottom - top + 1;
  cut.getContext('2d').drawImage(canvas, left, top, cut.width, cut.height, 0, 0, cut.width, cut.height);
  return cut;
}

/** Paint a cut-out figure into one of the page's frame canvases. */
function fillFrame(frame, cut) {
  frame.width = cut.width;
  frame.height = cut.height;
  frame.getContext('2d').drawImage(cut, 0, 0);
}

/**
 * Cut the three paintings and lay them into the page: Bram's two frames
 * into #bram, Ansel into #ghost, each element's aspect set to its own
 * figure so the renderer only ever chooses a height. Calls `onReady`
 * once the people are painted in, so the stage can repaint with them.
 */
export function loadSprites(onReady) {
  const bramEl = document.getElementById('bram');
  const ghostEl = document.getElementById('ghost');
  Promise.all([
    loadPainting('./assets/bram-idle.webp'),
    loadPainting('./assets/bram-stride.webp'),
    loadPainting('./assets/ansel.webp'),
  ]).then(([idle, stride, ghost]) => {
    const idleCut = keyOutGreen(idle);
    const strideCut = keyOutGreen(stride);
    const ghostCut = cropByLight(ghost);
    fillFrame(bramEl.querySelector('.frame-idle'), idleCut);
    fillFrame(bramEl.querySelector('.frame-stride'), strideCut);
    fillFrame(ghostEl.querySelector('.frame'), ghostCut);
    bramEl.style.aspectRatio = `${idleCut.width} / ${idleCut.height}`;
    ghostEl.style.aspectRatio = `${ghostCut.width} / ${ghostCut.height}`;
    onReady();
  }).catch(() => {
    // A painting that fails to load leaves its figure unpainted; the
    // rooms, words and puzzles carry on without it.
  });
}
