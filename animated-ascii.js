/* Word-only portrait, adapted from the MIT Animated ASCII Portrait project.
 * Source photo pixels are sampled on a hidden canvas. Every visible detail is
 * painted as love-word letters; cached letter layers keep mobile rendering fast.
 * Original project credits and copyright are retained in LICENSE.
 */
(() => {
  'use strict';
  const canvas = document.getElementById('portrait'), ctx = canvas.getContext('2d');
  const letters = document.createElement('canvas'), letterCtx = letters.getContext('2d');
  const eyeLetters = document.createElement('canvas'), eyeCtx = eyeLetters.getContext('2d');
  letters.id = 'portrait-letters'; eyeLetters.id = 'portrait-eye-letters';
  const sample = document.createElement('canvas'), sampleCtx = sample.getContext('2d', { willReadFrequently: true });
  const settings = window.PORTRAIT_SETTINGS || {};
  const words = (settings.words || ['LOVE', 'CARE', 'ADMIRE']).map(word => String(word).trim().toUpperCase()).filter(word => /^[A-Z]+$/.test(word));
  const lines = words.map((_, start) => words.slice(start).concat(words.slice(0, start)).join(' ') + ' ');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = preference.matches, image = null, layout = null, dpr = 2;
  let cols = 0, rows = 0, cellW = 1, cellH = 1, cells = [], grid = [], eyes = [];
  let cacheKey = '', eyeKey = '', dirty = true, startTime = performance.now(), lastFrame = 0, tapTime = -20;
  let gazeX = 0, gazeY = 0;
  const pointer = { x: 0, y: 0, active: false };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const ease = value => 1 - (1 - clamp(value, 0, 1)) ** 3;
  const name = document.getElementById('person-name'), message = document.getElementById('person-message');
  name.textContent = window.PORTRAIT_TITLE || 'Nehal';
  message.textContent = window.PORTRAIT_MESSAGE || '';
  document.title = 'Happy Birthday, ' + (window.PORTRAIT_TITLE || 'Nehal');

  function wordAt(column, row) { const line = lines[row % lines.length]; return line[(column + row * 7) % line.length]; }
  function color(r, g, b) {
    const gain = settings.brightness || 1.12;
    const channel = value => Math.round(clamp((14 + 241 * (value / 255) ** .88) * gain, 14, 255) / 3) * 3;
    return `rgb(${channel(r)},${channel(g)},${channel(b)})`;
  }
  function paintLetter(context, cell, ink = cell.color) {
    if (cell.char === ' ' || cell.fade <= 0) return;
    context.fillStyle = ink; context.globalAlpha = cell.fade;
    context.fillText(cell.char, cell.x, cell.y);
    context.globalAlpha = cell.fade * .4;
    context.fillText(cell.char, cell.x + cellW * .025, cell.y);
  }
  function setLetterFont(context) {
    context.font = `bold ${cellH * 1.22}px Consolas, Menlo, monospace`;
    context.textBaseline = 'top';
  }
  function build() {
    if (!image) return;
    const desiredDpr = innerWidth < 600 ? 4 : Math.min(3, Math.max(2, devicePixelRatio || 1));
    dpr = Math.min(desiredDpr, Math.sqrt(8000000 / (innerWidth * innerHeight)));
    canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr);
    canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingEnabled = false;
    const heading = document.querySelector('.dedication').getBoundingClientRect();
    const note = document.querySelector('.birthday-note').getBoundingClientRect();
    const landscape = innerWidth >= 600 && innerHeight <= 520;
    const top = landscape ? innerHeight * .1 : heading.bottom + 16;
    const bottom = landscape ? innerHeight * .9 : note.top - 36;
    const aspect = image.naturalWidth / image.naturalHeight;
    const height = Math.min(Math.max(80, bottom - top), innerWidth * (landscape ? .42 : .985) / aspect);
    const width = height * aspect;
    layout = { x: Math.round((innerWidth - width) * dpr / 2) / dpr,
      y: Math.round((top + (bottom - top - height) / 2) * dpr) / dpr, width, height };
    window.PORTRAIT_LAYOUT = Object.freeze({ ...layout });
    const hint = document.getElementById('portrait-hint');
    if (hint) {
      hint.style.top = Math.round(layout.y + layout.height + 10) + 'px';
      hint.textContent = innerWidth < 600 ? 'Pinch to read the love words' : 'Zoom in to read the love words';
    }
    let nextCols = clamp(Math.round(width / (innerWidth < 600 ? 1.4 : 2.2)), 140, 500);
    let nextRows = Math.round(nextCols * .6 / aspect);
    if (nextRows > 175) { nextRows = 175; nextCols = Math.round(nextRows * aspect / .6); }
    const key = [width.toFixed(2), height.toFixed(2), dpr, nextCols, nextRows].join(':');
    if (key !== cacheKey) {
      cacheKey = key; cols = nextCols; rows = nextRows; cellW = width / cols; cellH = height / rows;
      sample.width = cols; sample.height = rows;
      sampleCtx.drawImage(image, 0, 0, cols, rows);
      const pixels = sampleCtx.getImageData(0, 0, cols, rows).data;
      for (const layer of [letters, eyeLetters]) { layer.width = Math.round(width * dpr); layer.height = Math.round(height * dpr); }
      letterCtx.setTransform(dpr, 0, 0, dpr, 0, 0); eyeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setLetterFont(letterCtx); setLetterFont(eyeCtx);
      eyes = (settings.eyes || []).map(eye => ({ cx: eye.x * cols, cy: eye.y * rows,
        rx: eye.w * cols / 2, ry: eye.h * rows / 2, cells: [], lid: '' }));
      grid = Array.from({ length: rows }, () => Array(cols)); cells = [];
      const feather = Math.max(2, Math.min(width * .02, height * .025));
      for (let row = 0; row < rows; row++) for (let column = 0; column < cols; column++) {
        const p = (row * cols + column) * 4;
        const edge = Math.min((column + .5) * cellW, (cols - column - .5) * cellW,
          (row + .5) * cellH, (rows - row - .5) * cellH);
        const cell = { column, row, x: column * cellW, y: row * cellH, char: wordAt(column, row),
          color: color(pixels[p], pixels[p + 1], pixels[p + 2]), fade: clamp(edge / feather, 0, 1), eye: -1 };
        for (let i = 0; i < eyes.length; i++) {
          const eye = eyes[i], u = (column - eye.cx) / eye.rx, v = (row - eye.cy) / eye.ry;
          if (u * u + v * v <= 1) { cell.eye = i; cell.u = u; cell.v = v; eye.cells.push(cell); break; }
        }
        cells.push(cell); grid[row][column] = cell;
        if (cell.eye < 0) paintLetter(letterCtx, cell);
      }
      for (const eye of eyes) eye.lid = grid[clamp(Math.round(eye.cy - eye.ry - 2), 0, rows - 1)]?.[Math.round(eye.cx)]?.color || 'rgb(210,155,140)';
      eyeKey = ''; window.PORTRAIT_DETAIL = Object.freeze({ columns: cols, rows, letters: cells.length });
    }
    dirty = true;
  }
  function blinkAt(time) {
    if (reduced || time < 8) return 0;
    const local = (time - 8) % 7.3;
    return local < .2 ? Math.sin(local / .2 * Math.PI) : 0;
  }
  function paintEyes(blink) {
    const offsets = eyes.map(eye => [Math.round(gazeX * eye.rx * .13), Math.round(gazeY * eye.ry * .13)]);
    const key = offsets.flat().join(':') + ':' + Math.round(blink * 12);
    if (key === eyeKey) return false;
    eyeKey = key; eyeCtx.clearRect(0, 0, layout.width, layout.height); setLetterFont(eyeCtx);
    eyes.forEach((eye, index) => {
      const [dx, dy] = offsets[index];
      for (const cell of eye.cells) {
        let ink = cell.color;
        const shifted = grid[cell.row - dy]?.[cell.column - dx];
        if (shifted && shifted.eye === index && Math.abs(cell.u) < .84) ink = shifted.color;
        const lidLine = -1 + 2.2 * blink;
        if (blink > .025 && cell.v < lidLine - .22) ink = eye.lid;
        else if (blink > .08 && cell.v < lidLine + .22) ink = 'rgb(80,58,75)';
        paintLetter(eyeCtx, cell, ink);
      }
    });
    return true;
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (!image || !layout || document.hidden || now - lastFrame < 1000 / 30) return;
    lastFrame = now;
    const time = (now - startTime) / 1000;
    const targetX = !reduced && pointer.active ? clamp((pointer.x - layout.x - layout.width / 2) / (layout.width * .65), -1, 1) : 0;
    const targetY = !reduced && pointer.active ? clamp((pointer.y - layout.y - layout.height / 2) / (layout.height * 1.3), -1, 1) : 0;
    gazeX += (targetX - gazeX) * .16; gazeY += (targetY - gazeY) * .16;
    const eyesChanged = paintEyes(blinkAt(time));
    const opening = reduced ? 1 : ease(time / 1.35);
    const pulse = reduced ? 0 : Math.max(0, 1 - (time - tapTime) / .65) * .003;
    if (!dirty && !eyesChanged && opening === 1 && pulse === 0) return;
    dirty = false; ctx.clearRect(0, 0, innerWidth, innerHeight); ctx.save();
    ctx.globalAlpha = opening;
    const scale = 1 + (1 - opening) * .025 + pulse;
    ctx.translate(layout.x + layout.width / 2, layout.y + layout.height / 2); ctx.scale(scale, scale);
    ctx.drawImage(letters, -layout.width / 2, -layout.height / 2, layout.width, layout.height);
    ctx.drawImage(eyeLetters, -layout.width / 2, -layout.height / 2, layout.width, layout.height);
    ctx.restore();
  }
  canvas.addEventListener('pointermove', event => { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; });
  canvas.addEventListener('pointerleave', () => { pointer.active = false; });
  canvas.addEventListener('pointerdown', event => {
    if (reduced || !layout) return;
    pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true;
    if (pointer.x >= layout.x && pointer.x <= layout.x + layout.width && pointer.y >= layout.y && pointer.y <= layout.y + layout.height) tapTime = (performance.now() - startTime) / 1000;
  });
  preference.addEventListener('change', event => { reduced = event.matches; dirty = true; eyeKey = ''; });
  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(build, 100); });
  document.fonts.ready.then(() => { if (image) build(); });
  const loading = document.getElementById('loading');
  const source = new Image();
  source.onload = () => { image = source; build(); startTime = performance.now(); loading.hidden = true; };
  source.onerror = () => { loading.textContent = 'This portrait could not be loaded.'; };
  source.src = window.PORTRAIT_SRC;
  requestAnimationFrame(frame);
})();
