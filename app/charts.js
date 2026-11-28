// Hand-drawn SVG charts: a bar chart and a line chart.
// No libraries, no network: everything is computed here and inlined as SVG.

const NS = 'http://www.w3.org/2000/svg';
const INK = '#0f2a43';
const MUTED = '#5b6b7a';
const GRID = '#e3e8ec';
const ACCENT = '#c8401f';
const TEAL = '#0e7a6d';
const BLUE = '#1f6fb2';

function svgEl(tag, attrs, text) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text !== undefined) el.textContent = text;
  return el;
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}

function niceMin(v) {
  if (v >= 0) return 0;
  const p = Math.pow(10, Math.floor(Math.log10(-v)));
  const n = -v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return -m * p;
}

// Bar chart: labels along the bottom, value on top of each bar.
export function barChart({ years, values, unit, color = TEAL }) {
  const W = 640, H = 300, PL = 44, PR = 12, PT = 26, PB = 34;
  const lo = niceMin(Math.min(0, ...values));
  const hi = niceMax(Math.max(...values));
  const iw = W - PL - PR, ih = H - PT - PB;
  const zeroY = PT + ih * (hi / (hi - lo));
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '柱状图' });
  // gridlines
  for (let g = 0; g <= 4; g++) {
    const v = lo + (hi - lo) * g / 4;
    const y = PT + ih * (1 - (v - lo) / (hi - lo));
    svg.appendChild(svgEl('line', { x1: PL, y1: y, x2: W - PR, y2: y, stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: PL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, String(Math.round(v * 10) / 10)));
  }
  svg.appendChild(svgEl('line', { x1: PL, y1: zeroY, x2: W - PR, y2: zeroY, stroke: INK, 'stroke-width': 1 }));
  const slot = iw / years.length;
  const bw = Math.min(46, slot * 0.58);
  years.forEach((yr, i) => {
    const v = values[i];
    const x = PL + slot * i + (slot - bw) / 2;
    const y = v >= 0 ? PT + ih * (1 - (v - lo) / (hi - lo)) : zeroY;
    const h = Math.abs(v) * ih / (hi - lo);
    const bar = svgEl('rect', { x, y, width: bw, height: Math.max(h, 2), rx: 3, fill: v < 0 ? ACCENT : color });
    svg.appendChild(bar);
    svg.appendChild(svgEl('text', { x: x + bw / 2, y: y - 6, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: INK }, String(v)));
    svg.appendChild(svgEl('text', { x: PL + slot * i + slot / 2, y: H - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, yr));
  });
  svg.appendChild(svgEl('text', { x: PL, y: 14, 'font-size': 11, fill: MUTED }, unit));
  return svg;
}

// Line chart: points joined, value labels above points.
export function lineChart({ years, values, unit, color = BLUE }) {
  const W = 640, H = 300, PL = 44, PR = 16, PT = 26, PB = 34;
  const lo = niceMin(Math.min(...values));
  const hi = niceMax(Math.max(...values));
  const iw = W - PL - PR, ih = H - PT - PB;
  const x = i => PL + iw * i / (years.length - 1);
  const y = v => PT + ih * (1 - (v - lo) / (hi - lo));
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '折线图' });
  for (let g = 0; g <= 4; g++) {
    const v = lo + (hi - lo) * g / 4;
    const gy = PT + ih * (1 - (v - lo) / (hi - lo));
    svg.appendChild(svgEl('line', { x1: PL, y1: gy, x2: W - PR, y2: gy, stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: PL - 6, y: gy + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, String(Math.round(v * 10) / 10)));
  }
  const pts = values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  svg.appendChild(svgEl('polyline', { points: pts, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  values.forEach((v, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(v), r: 4.5, fill: '#fff', stroke: color, 'stroke-width': 2.5 }));
    svg.appendChild(svgEl('text', { x: x(i), y: y(v) - 10, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: INK }, String(v)));
    svg.appendChild(svgEl('text', { x: x(i), y: H - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, years[i]));
  });
  svg.appendChild(svgEl('text', { x: PL, y: 14, 'font-size': 11, fill: MUTED }, unit));
  return svg;
}

// Horizontal share bars: label, bar, percent.
export function shareBars(rows, color = TEAL) {
  const wrap = document.createElement('div');
  wrap.className = 'shares';
  const max = Math.max(...rows.map(r => r.pct));
  for (const r of rows) {
    const row = document.createElement('div');
    row.className = 'share-row';
    const lab = document.createElement('span');
    lab.className = 'share-label';
    lab.textContent = r.label;
    const track = document.createElement('div');
    track.className = 'share-track';
    const fill = document.createElement('div');
    fill.className = 'share-fill';
    fill.style.width = `${(r.pct / max) * 100}%`;
    fill.style.background = color;
    track.appendChild(fill);
    const val = document.createElement('span');
    val.className = 'share-value';
    val.textContent = `${r.pct}%`;
    row.append(lab, track, val);
    wrap.appendChild(row);
  }
  return wrap;
}
