import { createRng, haar2D, inverseHaar2D } from './math.mjs';
import { bindHorizontalControl } from './direct-input.mjs';

export const FIELD_SIZE = 64;
const SIZE = FIELD_SIZE;
const SVG_NS = 'http://www.w3.org/2000/svg';
const COLORS = {
  ivory: [233, 234, 211],
  forest: [40, 65, 47],
  copper: [179, 100, 66],
  dark: [32, 53, 44],
  ink: '#425b37',
  muted: '#7e8e6d',
  line: '#abb999'
};
const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
const blend = (a, b, amount) => a.map((channel, index) => Math.round(channel + (b[index] - channel) * amount));
const cssColor = channels => `rgb(${channels.join(',')})`;
const smooth = amount => { const t = clamp(amount); return t * t * (3 - 2 * t); };
const sceneNames = { fields: 'field patterns', buildings: 'rooftops', texture: 'busy texture' };

/** Deterministic normalized-intensity teaching images, not empirical study data. */
export function generateTeachingImage(scene = 'fields', size = SIZE) {
  if (!sceneNames[scene] || !Number.isInteger(size) || size < 2) throw new RangeError('Unknown teaching image or invalid size.');
  const rng = createRng({ fields: 7381, buildings: 2917, texture: 15038 }[scene]);
  const image = new Float64Array(size * size);
  const fieldLevels = [0.37, 0.69, 0.49, 0.79, 0.57, 0.31, 0.64, 0.43, 0.73, 0.53, 0.82, 0.46, 0.62, 0.4, 0.76, 0.55];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xx = x * SIZE / size;
      const yy = y * SIZE / size;
      let value;
      if (scene === 'fields') {
        const fieldX = Math.floor(xx / 16);
        const fieldY = Math.floor(yy / 16);
        value = fieldLevels[fieldY * 4 + fieldX] + 0.014 * Math.sin((xx + yy * 0.16) * Math.PI);
        const river = 37 + 4 * Math.sin(yy / 14);
        if (Math.abs(xx - river) < 2.3) value = 0.21;
        if (Math.abs(xx - 0.52 * yy - 5) < 1.3) value = 0.91;
        if (Math.abs(yy - 47) < 1.1 && xx < 35) value = 0.86;
      } else if (scene === 'buildings') {
        const blockX = Math.floor(xx / 16);
        const blockY = Math.floor(yy / 16);
        const localX = xx % 16;
        const localY = yy % 16;
        value = 0.36;
        if (localX < 2 || localY < 2) value = 0.2;
        if (localX >= 5 && localX <= 14 && localY >= 5 && localY <= 14) value = 0.28;
        if (localX >= 3 && localX <= 12 && localY >= 3 && localY <= 12) {
          value = 0.63 + 0.1 * ((blockX + 2 * blockY) % 3);
          if (localX > 7) value -= 0.1;
          if (localY > 7) value -= 0.035;
        }
        if (localX >= 6 && localX <= 8 && localY >= 5 && localY <= 7) value = 0.4;
      } else {
        value = 0.5 + 0.14 * Math.sin(xx * 1.8 + yy * 0.7) + 0.12 * Math.cos(yy * 1.65 - xx * 0.6) + 0.38 * (rng() - 0.5);
      }
      image[y * size + x] = clamp(value);
    }
  }
  return image;
}

const retentionOrder = new WeakMap();
/** Retain DC plus the strongest requested fraction of all original details. */
export function retainHaarDetails(transform, percent, targetBuffer = null) {
  const count = transform.coefficients.length - 1;
  const keep = Math.max(0, Math.min(count, Math.round(count * clamp(percent, 0, 100) / 100)));
  let ordered = retentionOrder.get(transform.coefficients);
  if (!ordered) {
    ordered = Array.from({ length: count }, (_, index) => index + 1)
      .sort((a, b) => Math.abs(transform.coefficients[b]) - Math.abs(transform.coefficients[a]) || a - b);
    retentionOrder.set(transform.coefficients, ordered);
  }
  const coefficients = targetBuffer && targetBuffer.length === transform.coefficients.length
    ? targetBuffer.fill(0)
    : new Float64Array(transform.coefficients.length);
  coefficients[0] = transform.coefficients[0];
  for (let i = 0; i < keep; i++) coefficients[ordered[i]] = transform.coefficients[ordered[i]];
  return { ...transform, coefficients, retained: keep };
}

export function paintField(ctx, values, x, y, width) {
  const columns = Math.sqrt(values.length);
  const cell = width / columns;
  for (let i = 0; i < values.length; i++) {
    ctx.fillStyle = cssColor(intensityColor(values[i]));
    ctx.fillRect(x + i % columns * cell, y + Math.floor(i / columns) * cell, cell * .94, cell * .94);
  }
}

function intensityColor(value) {
  return blend(COLORS.forest, COLORS.ivory, clamp(value));
}

function coefficientColor(value, maximum) {
  const strength = Math.log1p(Math.abs(value) * 18) / Math.log1p(Math.max(maximum, 1e-12) * 18);
  return blend(COLORS.ivory, value < 0 ? COLORS.copper : COLORS.forest, clamp(strength));
}

const gridBuffers = new WeakMap();
function renderGrid(canvas, values, colorFor) {
  const context = canvas.getContext('2d');
  if (!context) return;
  let buffer = gridBuffers.get(canvas);
  if (!buffer) {
    const temporary = document.createElement('canvas'); temporary.width = SIZE; temporary.height = SIZE;
    const temporaryContext = temporary.getContext('2d'); if (!temporaryContext) return;
    buffer = { temporary, temporaryContext, pixels: temporaryContext.createImageData(SIZE, SIZE) };
    gridBuffers.set(canvas, buffer);
  }
  const { temporary, temporaryContext, pixels } = buffer;
  for (let index = 0; index < values.length; index++) {
    const rgb = colorFor(values[index]);
    const p = index * 4;
    pixels.data[p] = rgb[0];
    pixels.data[p + 1] = rgb[1];
    pixels.data[p + 2] = rgb[2];
    pixels.data[p + 3] = 255;
  }
  temporaryContext.putImageData(pixels, 0, 0);
  context.imageSmoothingEnabled = false;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(temporary, 0, 0, canvas.width, canvas.height);
}

function histogram(values, { bins = 36, minimum, maximum } = {}) {
  if (minimum === undefined || maximum === undefined) {
    let magnitude = 1e-8;
    for (let i = 0; i < values.length; i++) { const a = Math.abs(values[i]); if (a > magnitude) magnitude = a; }
    minimum = -magnitude * 1.001;
    maximum = magnitude * 1.001;
  }
  const counts = new Uint32Array(bins);
  const assignments = new Uint16Array(values.length);
  for (let index = 0; index < values.length; index++) {
    const bin = Math.max(0, Math.min(bins - 1, Math.floor((values[index] - minimum) / (maximum - minimum) * bins)));
    assignments[index] = bin;
    counts[bin]++;
  }
  return { counts, assignments, minimum, maximum, bins, length: values.length };
}

function svgElement(tag, attributes = {}, text = null) {
  const element = document.createElementNS(SVG_NS, tag);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
  if (text !== null) element.textContent = text;
  return element;
}
function setAttr(el, name, val) {
  const s = String(val);
  if (el.getAttribute(name) !== s) el.setAttribute(name, s);
}

// Persistent SVG histogram with interactive hover/focus bin readout (zero replaceChildren).
function drawHistogram(svg, values, mode, scene) {
  const data = histogram(values, mode === 'pixels' ? { minimum: 0, maximum: 1 } : {});
  const width = 520, height = 230;
  const bounds = { left: 54, right: 501, top: 29, bottom: 189 };
  const plotWidth = bounds.right - bounds.left, plotHeight = bounds.bottom - bounds.top;
  const maximumShare = Math.max(...data.counts) / values.length;
  const step = maximumShare > .45 ? .2 : maximumShare > .2 ? .1 : maximumShare > .08 ? .05 : .025;
  const maximumY = Math.max(step, Math.ceil(maximumShare / step) * step);
  const xPosition = value => bounds.left + (value - data.minimum) / (data.maximum - data.minimum) * plotWidth;
  const yPosition = value => bounds.bottom - value / maximumY * plotHeight;
  const representation = mode === 'pixels' ? 'normalized pixel intensities' : 'original, unthresholded Haar detail coefficients';

  let state = svg._histState;
  if (!state) {
    setAttr(svg, 'viewBox', `0 0 ${width} ${height}`);
    const title = svgElement('title');
    const desc = svgElement('desc');
    const yHeading = svgElement('text', { x: bounds.left, y: 14, fill: COLORS.muted, 'font-family': 'Inter, Arial, sans-serif', 'font-size': 11 }, 'SHARE OF VALUES (%)');
    const hoverReadout = svgElement('text', { x: bounds.right, y: 14, fill: '#915236', 'font-family': 'Inter, Arial, sans-serif', 'font-size': 10.5, 'text-anchor': 'end' }, '');
    const gridGroup = svgElement('g');
    const barsGroup = svgElement('g');
    const baseLine = svgElement('line', { x1: bounds.left, x2: bounds.right, y1: bounds.bottom, y2: bounds.bottom, stroke: COLORS.line, 'stroke-width': 1 });
    const xTicks = Array.from({ length: 5 }, () => {
      const tickLine = svgElement('line', { y1: bounds.bottom, y2: bounds.bottom + 4, stroke: COLORS.line, 'stroke-width': 1 });
      const tickText = svgElement('text', { y: bounds.bottom + 20, fill: COLORS.muted, 'font-family': 'Inter, Arial, sans-serif', 'font-size': 11, 'text-anchor': 'middle' });
      gridGroup.append(tickLine, tickText);
      return { tickLine, tickText };
    });
    const zeroLine = svgElement('line', { y1: bounds.top, y2: bounds.bottom, stroke: '#bf9673', 'stroke-width': .8, 'stroke-dasharray': '3 4' });
    const bars = Array.from({ length: data.bins }, () => {
      const rect = svgElement('rect', { opacity: .85, rx: 1 });
      barsGroup.append(rect);
      return rect;
    });
    svg.append(title, desc, yHeading, hoverReadout, gridGroup, barsGroup, baseLine, zeroLine);
    state = svg._histState = { title, desc, hoverReadout, gridGroup, yGridPool: [], xTicks, zeroLine, bars, current: null, activeBin: -1 };

    const highlightBin = idx => {
      if (!state.current || idx === state.activeBin) return;
      state.activeBin = idx;
      const d = state.current;
      state.bars.forEach((rect, i) => {
        setAttr(rect, 'opacity', idx < 0 ? .85 : i === idx ? 1 : .35);
      });
      if (idx < 0) { state.hoverReadout.textContent = ''; return; }
      const lo = d.minimum + idx / d.bins * (d.maximum - d.minimum);
      const hi = d.minimum + (idx + 1) / d.bins * (d.maximum - d.minimum);
      const cnt = d.counts[idx], pct = (cnt / d.length * 100).toFixed(1);
      state.hoverReadout.textContent = `[${lo.toFixed(2)}, ${hi.toFixed(2)}] · ${cnt.toLocaleString('en-US')} (${pct}%)`.replace(/-/g, '−');
    };
    svg.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' && !event.buttons) return;
      const rect = svg.getBoundingClientRect();
      const vx = (event.clientX - rect.left) / Math.max(1, rect.width) * width;
      if (vx < bounds.left || vx > bounds.right) { highlightBin(-1); return; }
      highlightBin(Math.max(0, Math.min(data.bins - 1, Math.floor((vx - bounds.left) / plotWidth * data.bins))));
    }, { passive: true });
    svg.addEventListener('pointerleave', () => highlightBin(-1));
  }

  state.current = data;
  state.activeBin = -1;
  state.hoverReadout.textContent = '';
  setAttr(svg, 'aria-label', `Histogram of ${values.length.toLocaleString('en-US')} ${representation} for generated ${sceneNames[scene]}.`);
  state.title.textContent = `${sceneNames[scene]}: ${representation}`;
  state.desc.textContent = `All values counted in ${data.bins} equal-width bins.`;

  const tickCount = Math.round(maximumY / step);
  while (state.yGridPool.length <= tickCount) {
    const gl = svgElement('line', { x1: bounds.left, x2: bounds.right, stroke: COLORS.line, 'stroke-width': .6, 'stroke-opacity': .45 });
    const tx = svgElement('text', { x: bounds.left - 9, fill: COLORS.muted, 'font-family': 'Inter, Arial, sans-serif', 'font-size': 11, 'text-anchor': 'end' });
    state.gridGroup.append(gl, tx);
    state.yGridPool.push({ gl, tx });
  }
  state.yGridPool.forEach((item, index) => {
    if (index > tickCount) { setAttr(item.gl, 'display', 'none'); setAttr(item.tx, 'display', 'none'); return; }
    const value = index * step, y = yPosition(value);
    setAttr(item.gl, 'display', ''); setAttr(item.tx, 'display', '');
    setAttr(item.gl, 'y1', y); setAttr(item.gl, 'y2', y);
    setAttr(item.tx, 'y', y + 4); item.tx.textContent = `${Math.round(value * 100)}%`;
  });

  const barWidth = plotWidth / data.bins;
  data.counts.forEach((count, index) => {
    const share = count / values.length;
    const center = data.minimum + (index + .5) / data.bins * (data.maximum - data.minimum);
    const rect = state.bars[index];
    const py = yPosition(share);
    setAttr(rect, 'x', (bounds.left + index * barWidth + .5).toFixed(2));
    setAttr(rect, 'y', py.toFixed(2));
    setAttr(rect, 'width', Math.max(.5, barWidth - 1).toFixed(2));
    setAttr(rect, 'height', Math.max(0, bounds.bottom - py).toFixed(2));
    setAttr(rect, 'fill', mode === 'haar' && center < 0 ? '#b67a57' : '#4e6c44');
    setAttr(rect, 'opacity', .85);
  });

  state.xTicks.forEach((item, index) => {
    const value = data.minimum + index / 4 * (data.maximum - data.minimum);
    const x = xPosition(value);
    const shown = Math.abs(value) < 1e-8 ? '0' : mode === 'pixels' ? value.toFixed(2) : value.toFixed(Math.abs(value) < 1 ? 2 : 1);
    setAttr(item.tickLine, 'x1', x); setAttr(item.tickLine, 'x2', x);
    setAttr(item.tickText, 'x', x); item.tickText.textContent = shown.replace('-', '−');
  });

  if (mode === 'haar') {
    const zx = xPosition(0);
    setAttr(state.zeroLine, 'display', ''); setAttr(state.zeroLine, 'x1', zx); setAttr(state.zeroLine, 'x2', zx);
  } else setAttr(state.zeroLine, 'display', 'none');
}

/** Initialize chapter 02. Returns a function removing its event listeners. */
export function initImageLab() {
  const originalCanvas = document.getElementById('original-image');
  const coefficientCanvas = document.getElementById('coeff-image');
  const reconstructedCanvas = document.getElementById('reconstructed-image');
  const keepInput = document.getElementById('keep');
  const histogramSvg = document.getElementById('image-hist');
  if (!originalCanvas || !coefficientCanvas || !reconstructedCanvas || !keepInput || !histogramSvg) return () => {};
  const lab = originalCanvas.closest('.image-lab');
  const sceneButtons = [...lab.querySelectorAll('[data-scene]')];
  const histogramButtons = [...lab.querySelectorAll('[data-hist]')];
  const listeners = [];
  const bind = (element, event, listener) => { element.addEventListener(event, listener); listeners.push(() => element.removeEventListener(event, listener)); };
  let scene = sceneButtons.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.scene || 'fields';
  let mode = histogramButtons.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.hist || 'haar';
  let original, transform, keepFrame = 0;
  const scratchCoefficients = new Float64Array(SIZE * SIZE);

  bindHorizontalControl(reconstructedCanvas, keepInput);
  bindHorizontalControl(coefficientCanvas, keepInput);

  function renderReconstruction() {
    keepFrame = 0;
    const percent = clamp(Number(keepInput.value), 1, 100);
    const retained = retainHaarDetails(transform, percent, scratchCoefficients);
    const reconstructed = inverseHaar2D(retained);
    let sumSq = 0;
    for (let i = 0; i < original.length; i++) { const diff = original[i] - reconstructed[i]; sumSq += diff * diff; }
    const error = Math.sqrt(sumSq / original.length);
    document.getElementById('keep-value').textContent = `${percent}%`;
    document.getElementById('retained-count').textContent = retained.retained.toLocaleString('en-US');
    document.getElementById('image-rmse').textContent = error < .00005 ? '0.0000' : error.toFixed(4);
    keepInput.setAttribute('aria-valuetext', `${percent} percent: ${retained.retained.toLocaleString('en-US')} of 4,095 detail coefficients, plus the DC average.`);
    renderGrid(reconstructedCanvas, reconstructed, intensityColor);
    reconstructedCanvas.setAttribute('aria-label', `Generated ${sceneNames[scene]} reconstructed from ${retained.retained.toLocaleString('en-US')} of 4,095 strongest Haar details plus the original DC average. Root mean squared error ${error.toFixed(4)}.`);
  }
  function scheduleReconstruction() {
    if (!keepFrame) keepFrame = requestAnimationFrame(renderReconstruction);
  }

  function renderHistogram() {
    const values = mode === 'pixels' ? original : transform.coefficients.slice(1);
    drawHistogram(histogramSvg, values, mode, scene);
    document.getElementById('hist-axis').textContent = mode === 'pixels' ? 'Normalized pixel intensity (0 dark → 1 light)' : 'Signed Haar detail value · hover bars to inspect';
    document.getElementById('hist-explanation').textContent = mode === 'pixels'
      ? '4,096 brightness values before changing representation (normalized 0 to 1).'
      : 'All 4,095 original Haar details (DC average omitted). Near zero means smooth neighbors; large magnitudes encode sharp edges.';
    histogramButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.hist === mode)));
  }

  function changeScene() {
    original = generateTeachingImage(scene);
    transform = haar2D(original, SIZE);
    let maximum = 1e-8;
    for (let i = 1; i < transform.coefficients.length; i++) { const a = Math.abs(transform.coefficients[i]); if (a > maximum) maximum = a; }
    renderGrid(originalCanvas, original, intensityColor);
    renderGrid(coefficientCanvas, transform.coefficients, value => coefficientColor(value, maximum));
    originalCanvas.setAttribute('aria-label', `Original 64 by 64 generated ${sceneNames[scene]} teaching image.`);
    coefficientCanvas.setAttribute('aria-label', `All 4,096 original orthonormal Haar coefficients of generated ${sceneNames[scene]}.`);
    coefficientCanvas.title = 'Original signed coefficients: copper negative · ivory zero · forest positive.';
    sceneButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.scene === scene)));
    renderReconstruction();
    renderHistogram();
  }
  bind(keepInput, 'input', scheduleReconstruction);
  sceneButtons.forEach(button => bind(button, 'click', () => { scene = button.dataset.scene; changeScene(); }));
  histogramButtons.forEach(button => bind(button, 'click', () => { mode = button.dataset.hist; renderHistogram(); }));
  changeScene();
  return () => { if (keepFrame) cancelAnimationFrame(keepFrame); listeners.forEach(remove => remove()); };
}

export function initHeroArt({ motionEnabled = () => !matchMedia('(prefers-reduced-motion: reduce)').matches } = {}) {
  const canvas = document.getElementById('hero-canvas');
  const slider = document.getElementById('hero-morph');
  const play = document.getElementById('hero-play');
  const state = document.getElementById('hero-state');
  if (!canvas || !slider || !play || !state) return () => {};
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  const width = canvas.width, height = canvas.height;
  const original = generateTeachingImage('fields');
  const transform = haar2D(original, SIZE);
  const details = transform.coefficients.slice(1);
  let detailMaximum = 1e-8;
  for (let i = 0; i < details.length; i++) { const a = Math.abs(details[i]); if (a > detailMaximum) detailMaximum = a; }
  const distribution = histogram(details, { bins: 40 });
  const gridSize = Math.min(width * .62, height * .76);
  const gridLeft = (width - gridSize) / 2, gridTop = 48, cell = gridSize / SIZE;
  const baseline = height - 75, plotLeft = 54, plotRight = width - 40;
  const binWidth = (plotRight - plotLeft) / distribution.bins;
  const columns = Math.max(1, Math.floor((binWidth - 2) / 2));
  const largestBin = Math.max(...distribution.counts);
  const rows = Math.ceil(largestBin / columns);
  const rowHeight = Math.min(2, (baseline - 75) / rows);
  const counters = new Uint32Array(distribution.bins);
  const targetList = Array.from(details, (_, index) => {
    const bin = distribution.assignments[index];
    const position = counters[bin]++;
    return {
      bin, index,
      x: plotLeft + bin * binWidth + 2 + (position % columns) * 2,
      y: baseline - (Math.floor(position / columns) + 1) * rowHeight
    };
  });

  let frame = 0, run = 0, scrubFrame = 0, lastAmount = -1;
  const originalRaster = document.createElement('canvas'), coefficientRaster = document.createElement('canvas'), distributionRaster = document.createElement('canvas');
  for (const raster of [originalRaster, coefficientRaster, distributionRaster]) { raster.width = width; raster.height = height; }
  const originalContext = originalRaster.getContext('2d'), coefficientContext = coefficientRaster.getContext('2d'), distributionContext = distributionRaster.getContext('2d');
  if (!originalContext || !coefficientContext || !distributionContext) return () => {};
  paintField(originalContext, original, gridLeft, gridTop, gridSize);
  const particlesByColor = new Map();
  let dcParticle;
  for (let index = 0; index < original.length; index++) {
    const x = gridLeft + (index % SIZE) * cell, y = gridTop + Math.floor(index / SIZE) * cell;
    const color = cssColor(coefficientColor(transform.coefficients[index], detailMaximum));
    coefficientContext.fillStyle = color; coefficientContext.fillRect(x, y, cell * .94, cell * .94);
    const target = index ? targetList[index - 1] : { x, y };
    const particle = { x, y, tx: target.x, ty: target.y };
    if (!index) { dcParticle = { ...particle, color }; continue; }
    if (!particlesByColor.has(color)) particlesByColor.set(color, []);
    particlesByColor.get(color).push(particle);
    distributionContext.fillStyle = color; distributionContext.fillRect(target.x, target.y, 1.7, Math.max(.6, rowHeight * .86));
  }

  function draw(progress) {
    const amount = clamp(progress);
    if (amount === lastAmount) return;
    lastAmount = amount;
    canvas.dispatchEvent(new CustomEvent('research:representation'));
    const crossfade = smooth(amount * 2);
    const moving = smooth((amount - .5) * 2);
    context.clearRect(0, 0, width, height);
    context.save();
    context.font = '12px Inter, Arial, sans-serif';
    context.letterSpacing = '1px';
    context.fillStyle = '#aab99a';
    const stateName = amount < .25 ? 'Pixels' : amount < .75 ? 'Coefficients' : 'Distribution';
    if (state.textContent !== stateName) state.textContent = stateName;
    slider.setAttribute('aria-valuetext', `${stateName}: ${Math.round(amount * 100)} percent through the representation transformation.`);
    context.textAlign = 'left'; context.fillText('01 / PIXELS', 36, 25);
    context.textAlign = 'center'; context.fillText('02 / COEFFICIENTS', width / 2, 25);
    context.textAlign = 'right'; context.fillText('03 / DISTRIBUTION', width - 36, 25);
    context.fillStyle = '#c9a27c';
    const activeX = stateName === 'Pixels' ? 36 : stateName === 'Coefficients' ? width / 2 - 73 : width - 181;
    context.fillRect(activeX, 32, Math.min(125, width * .17), 1);

    if (moving > 0) {
      context.globalAlpha = moving;
      context.strokeStyle = '#95a78577';
      context.lineWidth = 1;
      context.beginPath(); context.moveTo(plotLeft, baseline + 4); context.lineTo(plotRight, baseline + 4); context.stroke();
      context.font = '12px Inter, Arial, sans-serif';
      context.fillStyle = '#b3c1a1';
      for (let tick = 0; tick <= 4; tick++) {
        const value = distribution.minimum + (distribution.maximum - distribution.minimum) * tick / 4;
        const xx = plotLeft + (plotRight - plotLeft) * tick / 4;
        context.textAlign = 'center';
        context.fillText((Math.abs(value) < 1e-8 ? '0' : value.toFixed(1)).replace('-', '−'), xx, baseline + 23);
      }
      context.fillStyle = '#a1b18f';
      context.font = '11px Inter, Arial, sans-serif';
      context.fillText('SIGNED HAAR DETAIL VALUE', (plotLeft + plotRight) / 2, baseline + 42);
    }
    context.globalAlpha = 1;
    if (amount <= .5) {
      context.drawImage(originalRaster, 0, 0);
      context.globalAlpha = crossfade; context.drawImage(coefficientRaster, 0, 0); context.globalAlpha = 1;
    } else if (amount === 1) {
      context.drawImage(distributionRaster, 0, 0);
    } else {
      const dotWidth = cell * .94 + (1.7 - cell * .94) * moving;
      const dotHeight = cell * .94 + (Math.max(.6, rowHeight * .86) - cell * .94) * moving;
      for (const [color, particles] of particlesByColor) {
        context.fillStyle = color;
        for (const particle of particles) context.fillRect(particle.x + (particle.tx - particle.x) * moving, particle.y + (particle.ty - particle.y) * moving, dotWidth, dotHeight);
      }
      context.globalAlpha = 1 - moving; context.fillStyle = dcParticle.color; context.fillRect(dcParticle.x, dcParticle.y, dotWidth, dotHeight); context.globalAlpha = 1;
    }
    context.textAlign = 'center';
    context.font = '12px Inter, Arial, sans-serif';
    context.fillStyle = '#adbd9c';
    const caption = amount < .25 ? '64 × 64 GENERATED INTENSITIES' : amount < .75 ? 'ORTHONORMAL HAAR · AVERAGES + DIFFERENCES' : '4,095 DETAILS · ONE POINT PER COEFFICIENT · DC OMITTED';
    context.fillText(caption, width / 2, height - 13);
    context.restore();
    canvas.setAttribute('aria-label', `${stateName} representation of a generated 64 by 64 field-pattern teaching image.`);
  }

  function cancel() {
    run++;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    play.textContent = '▶';
    play.setAttribute('aria-label', 'Play the image-to-distribution transformation');
    play.setAttribute('aria-pressed', 'false');
  }
  function onSlider() {
    cancel();
    if (!scrubFrame) scrubFrame = requestAnimationFrame(() => { scrubFrame = 0; draw(Number(slider.value)); });
  }
  function onPlay() {
    if (frame) { cancel(); return; }
    if (!motionEnabled()) { cancel(); slider.value = '1'; draw(1); return; }
    const from = Number(slider.value) >= .99 ? 0 : Number(slider.value);
    slider.value = String(from);
    const started = performance.now();
    const duration = 4000 * (1 - from);
    const activeRun = ++run;
    play.textContent = 'Ⅱ';
    play.setAttribute('aria-label', 'Pause the image-to-distribution transformation');
    play.setAttribute('aria-pressed', 'true');
    function tick(time) {
      if (activeRun !== run) return;
      if (!motionEnabled()) { cancel(); slider.value = '1'; draw(1); return; }
      const fraction = clamp((time - started) / Math.max(duration, 1));
      const progress = from + (1 - from) * fraction;
      slider.value = progress.toFixed(2);
      draw(Number(slider.value));
      if (fraction < 1) frame = requestAnimationFrame(tick);
      else cancel();
    }
    frame = requestAnimationFrame(tick);
  }
  slider.addEventListener('input', onSlider);
  play.addEventListener('click', onPlay);
  canvas.style.cursor = 'ew-resize'; canvas.style.touchAction = 'pan-y';
  let gesture = null;
  const scrub = event => {
    const rect = canvas.getBoundingClientRect();
    slider.value = String(clamp((event.clientX - rect.left) / Math.max(rect.width, 1)));
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const down = event => {
    if (event.button !== 0) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, captured: event.pointerType !== 'touch' };
    if (gesture.captured) { canvas.setPointerCapture(event.pointerId); scrub(event); }
  };
  const move = event => {
    if (gesture?.id === event.pointerId) {
      if (!gesture.captured) {
        const dx = Math.abs(event.clientX - gesture.x), dy = Math.abs(event.clientY - gesture.y);
        if (dx > 8 && dx > dy * 1.2) { gesture.captured = true; canvas.setPointerCapture(event.pointerId); }
      }
      if (gesture.captured) scrub(event);
    } else if (event.pointerType === 'mouse' && !event.buttons && document.activeElement !== slider && motionEnabled()) scrub(event);
  };
  const up = event => {
    if (gesture?.id === event.pointerId && !gesture.captured && Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) < 8) scrub(event);
    gesture = null;
  };
  const abort = () => { gesture = null; };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', abort); canvas.addEventListener('lostpointercapture', abort);
  play.setAttribute('aria-pressed', 'false');
  draw(Number(slider.value));
  return () => {
    cancel(); cancelAnimationFrame(scrubFrame); slider.removeEventListener('input', onSlider); play.removeEventListener('click', onPlay);
    canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', up);
    canvas.removeEventListener('pointercancel', abort); canvas.removeEventListener('lostpointercapture', abort);
  };
}
