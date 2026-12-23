/* Live Problem cards (7.1 mockups): the isometric Oversold and Unwatched illustrations, drawn in SVG over the
   still image's illustration area. Ported from ultra-unwatched-card.html: on run the heatsink lifts, port lamps
   blink, data flows along the traces, the controller glows (Oversold); the fan spins up, the fins chase and a
   light sweeps the board (Unwatched). Callouts pop in. UltraCards.mount(el) builds one; el.dataset.card picks which. */
window.UltraCards = (() => {
const NS = 'http://www.w3.org/2000/svg', c = Math.sqrt(3) / 2, s = 0.5;
const C = {
  /* Ultra greens: Lime #D0EF0E for the lit parts, Olive #A5BA21 for traces, deep olive for the board */
  ghost: '#56565B', boardBody: '#2C3309', boardTop: '#1A1F06', boardLine: '#6B7A1C', gold: '#A5BA21',
  yBody: '#9DB80A', yTop: '#D0EF0E', yLine: '#E4FF4D', dBody: '#0E0E10', dTop: '#18181B', dLine: '#9A9A9A', dInner: '#5C5C60',
  capBody: '#1A1F06', capTop: '#252C08'
};
const iso = (ox, oy) => (i, j, z = 0) => [ox + (i - j) * c, oy + (i + j) * s - z];
function E(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e); return e;
}
const d = (pts, close = true) => pts.map((p, n) => (n ? 'L' : 'M') + p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('') + (close ? 'Z' : '');
function hull(P) {
  const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
function rr(i0, j0, A, B, r, n = 6) {
  r = Math.min(r, A / 2, B / 2);
  const cs = [[i0 + r, j0 + r, Math.PI], [i0 + A - r, j0 + r, 1.5 * Math.PI], [i0 + A - r, j0 + B - r, 0], [i0 + r, j0 + B - r, .5 * Math.PI]];
  const out = [];
  for (const [ci, cj, a0] of cs) for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * Math.PI / 2; out.push([ci + r * Math.cos(a), cj + r * Math.sin(a)]); }
  return out;
}
const circle = (ci, cj, R, n = 40) => Array.from({ length: n }, (_, k) => { const a = k / n * 2 * Math.PI; return [ci + R * Math.cos(a), cj + R * Math.sin(a)]; });
const lift = (P, plane, z) => plane.map(([i, j]) => P(i, j, z));
function solid(P, plane, z, h, st, g, edge = true) {
  const top = lift(P, plane, z + h), bot = lift(P, plane, z);
  const common = { stroke: st.line, 'stroke-width': 1, 'stroke-linejoin': 'round', 'stroke-dasharray': st.dash };
  E('path', { d: d(hull(top.concat(bot))), fill: st.body || 'none', ...common }, g);
  const t = E('path', { d: d(top), fill: st.top || 'none', ...common }, g);
  if (edge) {
    const f = top.reduce((a, b) => b[1] > a[1] ? b : a);
    E('path', { d: `M${f[0].toFixed(2)} ${f[1].toFixed(2)}V${(f[1] + h).toFixed(2)}`, stroke: st.line, 'stroke-width': 1, 'stroke-dasharray': st.dash }, g);
  }
  return t;
}
const outline = (P, plane, z, stroke, g, extra = {}) => E('path', { d: d(lift(P, plane, z)), fill: 'none', stroke, 'stroke-width': 1, 'stroke-linejoin': 'round', ...extra }, g);
const seg = (P, a, b, stroke, g, extra = {}) => { const p = P(...a), q = P(...b);
  return E('path', { d: `M${p[0].toFixed(2)} ${p[1].toFixed(2)}L${q[0].toFixed(2)} ${q[1].toFixed(2)}`, stroke, 'stroke-width': 1, fill: 'none', ...extra }, g); };
function pixelGrid(P, i0, j0, A, B, z, step, g) {
  let p = '';
  for (let i = i0 + step; i < i0 + A - 2; i += step) { const a = P(i, j0 + 3, z), b = P(i, j0 + B - 3, z); p += `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`; }
  for (let j = j0 + step; j < j0 + B - 2; j += step) { const a = P(i0 + 3, j, z), b = P(i0 + A - 3, j, z); p += `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`; }
  return E('path', { d: p, stroke: C.boardLine, 'stroke-opacity': .35, 'stroke-width': .75, fill: 'none' }, g);
}
const BOARD = { body: C.boardBody, top: C.boardTop, line: C.boardLine };
const HERO = { body: C.yBody, top: C.yTop, line: C.yLine };
const DARK = { body: C.dBody, top: C.dTop, line: C.dLine };
const vlineAt = P => (path, i, j, z0, z1) => { const a = P(i, j, z0), b = P(i, j, z1);
  path.setAttribute('d', `M${a[0].toFixed(2)} ${a[1].toFixed(2)}V${b[1].toFixed(2)}`); };
let uid = 0;

/* callouts: measured in px on the 510-wide Figma card, written here in cqw of that width so they scale with the tile */
function callouts(W, list) {
  const u = v => (v / W * 100).toFixed(3) + 'cqw';
  return '<div class="pc-co">' + list.map(co => `<div class="co ${co.dir}${co.l ? ' l-shape' : ''}" style="--d:${co.d}ms">` +
    co.parts.map(([cls, x, y, w, h]) => `<span class="${cls}" style="left:${u(x)};top:${u(y)}${w ? `;width:${u(w)}` : ''}${h ? `;height:${u(h)}` : ''}">${cls === 'tag' ? co.t : ''}</span>`).join('') +
    '</div>').join('') + '</div>';
}

function oversold(el) {
  el.innerHTML = '<svg class="pc-svg" viewBox="0 0 428 365" aria-hidden="true"></svg>' + callouts(515.1, [
    { dir: 'to-left', d: 700, t: 'HEATSINK', parts: [['tag', 14, 114.12], ['leader', 87, 124.62, 109], ['marker', 196, 118.12]] },
    { dir: 'to-right', l: 1, d: 300, t: 'NETWORK PORTS', parts: [['marker', 307, 270.12], ['vleader', 314, 284.12, 0, 33], ['leader', 314, 317.12, 42], ['tag', 356, 306.12]] }
  ]);
  const svg = el.firstChild;
  const P = iso(170.4, 98.7), A = 195.8, B = 106.2, dash = '2.7 2.7', RISE = 56.5 - 7.2;
  const extremes = plane => { const xs = plane.map(([i, j]) => P(i, j)[0]), ys = plane.map(([i, j]) => P(i, j)[1]);
    return { L: plane[xs.indexOf(Math.min(...xs))], R: plane[xs.indexOf(Math.max(...xs))], F: plane[ys.indexOf(Math.max(...ys))] }; };
  const vl = vlineAt(P), vline = (path, [i, j], z0, z1) => vl(path, i, j, z0, z1);
  const guidePath = () => E('path', { stroke: C.ghost, 'stroke-dasharray': dash, 'stroke-width': 1, fill: 'none' }, svg);
  solid(P, rr(0, 0, A, B, 6), -43.9, 7.1, { line: C.ghost, dash }, svg);
  for (let k = 0; k < 12; k++) outline(P, rr(25.6 + 10.75 * k, 99.7, 6, 4, 1.5), -36.8, C.ghost, svg, { 'stroke-dasharray': '1.8 1.8' });
  const be = extremes(rr(0, 0, A, B, 6));
  vline(guidePath(), be.L, -36.8, -4.5); vline(guidePath(), be.R, -36.8, -4.5);
  const board = E('g', {}, svg);
  solid(P, rr(0, 0, A, B, 6), -4.5, 4.5, BOARD, board);
  pixelGrid(P, 0, 0, A, B, 0, 12.2, board);
  outline(P, rr(17, 16.6, 34, 26, 3), 0, C.gold, board);
  outline(P, rr(17, 56, 34, 26, 3), 0, C.gold, board);
  for (const j of [39.5, 52, 64.5]) {
    seg(P, [109.8, j, 0], [170.4, j, 0], C.gold, board);
    seg(P, [109.8, j, 0], [170.4, j, 0], C.yLine, board, { class: 'flow', 'stroke-width': 1.6, 'stroke-dasharray': '6 26', 'stroke-linecap': 'round' });
  }
  solid(P, rr(70.4, 31, 39.4, 39.4, 5), 0, 7.2, HERO, board).setAttribute('class', 'chip');
  for (let k = 3; k >= 0; k--) {
    const j0 = 71.9 - 21.5 * k;
    solid(P, rr(170.4, j0, 21.9, 16.5, 3), 0, 14.4, DARK, board);
    E('path', { d: d(lift(P, rr(173.4, j0 + 3, 15.9, 10.5, 2), 14.4)), fill: C.yTop, class: 'lamp',
                style: `--d:${(.6 + Math.random() * 1.4).toFixed(2)}s; --o:${(-Math.random() * 2).toFixed(2)}s` }, board);
    outline(P, rr(173.4, j0 + 3, 15.9, 10.5, 2), 14.4, C.dInner, board);
  }
  const hsPlane = rr(70.4, 31, 39.4, 39.4, 5), he = extremes(hsPlane);
  const hg = [guidePath(), guidePath(), guidePath()];
  const heatsink = E('g', {}, svg);
  solid(P, hsPlane, 56.5, 16.1, DARK, heatsink);
  for (let k = 1; k <= 4; k++) seg(P, [72.9 + 6.7 * k, 34.5, 72.6], [72.9 + 6.7 * k, 66.9, 72.6], C.dInner, heatsink);
  function layout(e) {
    const down = RISE * (1 - e), top = 56.5 - down;
    heatsink.setAttribute('transform', `translate(0 ${down.toFixed(2)})`);
    vline(hg[0], he.L, 7.2, top); vline(hg[1], he.F, 7.2, top); vline(hg[2], he.R, 7.2, top);
    hg.forEach(g => g.setAttribute('opacity', Math.max(0, Math.min(1, e * 1.5)).toFixed(2)));
  }
  const easeOutBack = t => { const k = 1.5; return 1 + (k + 1) * Math.pow(t - 1, 3) + k * Math.pow(t - 1, 2); };
  let raf = 0;
  layout(0);
  return {
    play() {
      cancelAnimationFrame(raf); el.classList.add('running');
      const t0 = performance.now(), DELAY = 60, DUR = 750;
      const tick = now => { const t = Math.min(1, Math.max(0, (now - t0 - DELAY) / DUR));
        layout(easeOutBack(t)); if (t < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    },
    stop() { cancelAnimationFrame(raf); el.classList.remove('running'); layout(0); }
  };
}

function unwatched(el) {
  el.innerHTML = '<svg class="pc-svg" viewBox="0 0 424 365" aria-hidden="true"></svg>' + callouts(510.3, [
    { dir: 'to-right', d: 150, t: 'COOLING FAN', parts: [['marker', 316, 113.11], ['leader', 330, 120.11, 54], ['tag', 384, 109.11]] },
    { dir: 'to-left', d: 380, t: 'CAPACITORS', parts: [['marker', 143, 200.11], ['leader', 106, 207.11, 37], ['tag', 17, 196.11]] }
  ]);
  const svg = el.firstChild, id = 'pc' + (++uid);
  const P = iso(187.6, 126.9), A = 181.9, B = 102, dash = '2.5 2.5';
  const housing = E('g', {}, svg);
  solid(P, rr(0, 0, A, B, 6), -54.9, 28.3, { line: C.ghost, dash }, housing);
  const gl = () => E('path', { stroke: C.ghost, 'stroke-dasharray': dash, 'stroke-width': 1 }, svg);
  const gLow = [gl(), gl()];
  const board = E('g', {}, svg);
  solid(P, rr(0, 0, A, B, 6), -5, 5, BOARD, board);
  pixelGrid(P, 0, 0, A, B, 0, 11.4, board);
  const defs = E('defs', {}, svg);
  const grad = E('linearGradient', { id: id + 'g', gradientUnits: 'userSpaceOnUse' }, defs);
  [[0, 0], [.5, 1], [1, 0]].forEach(([o, a]) => E('stop', { offset: o, 'stop-color': '#fff', 'stop-opacity': a }, grad));
  const scanMask = E('mask', { id: id + 'm', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 424, height: 365 }, defs);
  E('rect', { x: 0, y: 0, width: 424, height: 365, fill: `url(#${id}g)` }, scanMask);
  const scan = E('g', { class: 'scan', mask: `url(#${id}m)` }, board);
  E('path', { d: d(lift(P, rr(0, 0, A, B, 6), 0)), fill: C.yTop, 'fill-opacity': .1 }, scan);
  const sg = pixelGrid(P, 0, 0, A, B, 0, 11.4, scan);
  sg.setAttribute('stroke', C.yLine); sg.setAttribute('stroke-opacity', '.85'); sg.setAttribute('stroke-width', '1');
  for (let k = 0; k < 6; k++) {
    E('path', { d: d(lift(P, rr(13.4 + 11.65 * k, 8, 3, 34, 1.5), 0)), fill: C.yTop, class: 'fin-light', style: `--k:${k}` }, board);
    outline(P, rr(13.4 + 11.65 * k, 8, 3, 34, 1.5), 0, C.gold, board);
  }
  outline(P, rr(91.5, 9.4, 30, 26, 3), 0, C.gold, board);
  outline(P, rr(162.3, 15, 10, 75, 3), 0, C.gold, board);
  for (const [ci, cj] of [[20.4, 65.4], [38.8, 65.4], [20.5, 83.7], [38.7, 83.7]])
    solid(P, circle(ci, cj, 6.66), 0, 13.4, { body: C.capBody, top: C.capTop, line: C.gold }, board, false);
  solid(P, rr(70.3, 58.6, 31.6, 26.7, 4), 0, 15, BOARD, board);
  solid(P, rr(116.9, 55.3, 36.6, 31.6, 5), 0, 18.3, HERO, board);
  const gUp = [gl(), gl()];
  const cover = E('g', {}, svg);
  solid(P, rr(0, 0, A, B, 6), 67.6, 6.7, DARK, cover);
  for (let k = 0; k < 6; k++) outline(P, rr(12.15 + 10 * k, 11.9, 3.5, 79, 1.75), 74.3, C.dInner, cover);
  const fc = [124.6, 51.4], fz = 74.3;
  outline(P, circle(fc[0], fc[1], 38.3, 64), fz, C.dLine, cover);
  const blades = E('path', { stroke: C.dLine, 'stroke-width': 1, fill: 'none', 'stroke-linecap': 'round' }, cover);
  outline(P, circle(fc[0], fc[1], 9.56, 32), fz, C.dLine, cover, { fill: C.dTop });
  function drawFan(angle) {
    let p = '';
    for (let k = 0; k < 11; k++) {
      const pts = [];
      for (let t = 0; t <= 1.0001; t += .125) {
        const r = 10.5 + 25 * t, a = angle + k * 2 * Math.PI / 11 + 1.05 * Math.pow(t, .75);
        pts.push(P(fc[0] + r * Math.cos(a), fc[1] + r * Math.sin(a), fz));
      }
      p += d(pts, false);
    }
    blades.setAttribute('d', p);
  }
  const vline = vlineAt(P);
  const outlinePts = rr(0, 0, A, B, 6), xs = outlinePts.map(([i, j]) => P(i, j)[0]);
  const Lp = outlinePts[xs.indexOf(Math.min(...xs))], Rp = outlinePts[xs.indexOf(Math.max(...xs))];
  vline(gLow[0], Lp[0], Lp[1], -26.6, -5); vline(gLow[1], Rp[0], Rp[1], -26.6, -5);
  vline(gUp[0], Lp[0], Lp[1], 0, 67.6);    vline(gUp[1], Rp[0], Rp[1], 0, 67.6);
  const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const SPINUP_MS = 1100, TOP_SPEED = 11, SCAN_MS = 2200;
  const s0 = P(-30, B / 2, 0), s1 = P(A + 30, B / 2, 0), span = [s1[0] - s0[0], s1[1] - s0[1]];
  function setScan(u) {
    const w = .32, cx = s0[0] + span[0] * u, cy = s0[1] + span[1] * u;
    grad.setAttribute('x1', (cx - span[0] * w / 2).toFixed(2)); grad.setAttribute('y1', (cy - span[1] * w / 2).toFixed(2));
    grad.setAttribute('x2', (cx + span[0] * w / 2).toFixed(2)); grad.setAttribute('y2', (cy + span[1] * w / 2).toFixed(2));
  }
  let raf = 0, angle = 0;
  drawFan(0); setScan(-1);
  return {
    play() {
      cancelAnimationFrame(raf); el.classList.add('running');
      const t0 = performance.now(); let last = t0;
      const tick = now => {
        const t = now - t0, dt = Math.min(.05, (now - last) / 1000); last = now;
        angle += TOP_SPEED * easeInOut(Math.min(1, t / SPINUP_MS)) * dt; drawFan(angle);
        setScan((t % SCAN_MS) / SCAN_MS);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    },
    stop() { cancelAnimationFrame(raf); el.classList.remove('running'); angle = 0; drawFan(0); setScan(-1); }
  };
}

/* Inference carousel: the GPU redrawn in three layers (board, heatsink, fan shroud) in the slide's own coordinates
   (800 × 500 thumb space). It starts closed as one stack, then opens layer by layer: the heatsink lifts off the board,
   the shroud lifts off the heatsink, the guides and callouts draw in and the fans spin. It holds open, closes, repeats. */
function gpu(el) {
  el.innerHTML = '<svg class="pc-svg" viewBox="226 100 334 345" aria-hidden="true"></svg>';
  const svg = el.firstChild, P = iso(322, 143), A = 240, B = 92;
  const LIME = '#D0EF0E', OLIVE = '#A5BA21', GREY = '#7A7A7A', LINE = '#D9D9D9';
  const SH = { body: '#0E0E10', top: '#121214', line: LINE }, PLATE = { body: '#1A1F06', top: '#151905', line: OLIVE },
        FIN = { body: '#2C3309', top: '#3A440C', line: LIME }, PIPE = { body: '#9DB80A', top: LIME, line: '#E4FF4D' },
        GHOST = { line: GREY, dash: '3 3' };
  const guides = E('g', { stroke: GREY, 'stroke-dasharray': '3 3', 'stroke-width': .8, fill: 'none' }, svg);
  /* board (stays put) */
  const board = E('g', {}, svg);
  solid(P, rr(0, 0, A, B, 6), -98, 6, GHOST, board);
  for (const [i, j, a, b] of [[30, 20, 16, 12], [60, 60, 14, 10], [170, 20, 18, 12], [190, 62, 16, 12]])
    outline(P, rr(i, j, a, b, 2), -92, GREY, board, { 'stroke-dasharray': '2 2' });
  outline(P, rr(122, 44, 30, 30, 3), -92, GREY, board, { 'stroke-dasharray': '2 2' });
  /* heatsink: plate, fins, heat pipes */
  const hs = E('g', {}, svg);
  solid(P, rr(0, 0, A, B, 4), -65, 6, PLATE, hs);
  for (let k = 0; k < 35; k++) solid(P, rr(5 + k * 6.6, 4, 1.8, 84, .6), -59, 18, FIN, hs, false);
  solid(P, rr(196, 8, 32, 8, 4), -41, 5, PIPE, hs, false);
  solid(P, rr(188, 24, 36, 8, 4), -41, 5, PIPE, hs, false);
  /* fan shroud: plate, vent slots, two fans with a lime pipe seen through each */
  const sh = E('g', {}, svg);
  solid(P, rr(0, 0, A, B, 8), 0, 8, SH, sh);
  for (let k = 0; k < 7; k++) seg(P, [104, 22 + k * 7, 8], [130, 22 + k * 7, 8], '#5C5C60', sh);
  const fans = [64, 176].map(ci => {
    solid(P, rr(ci - 32, 40, 62, 11, 5), 8, 2, PIPE, sh, false);
    outline(P, circle(ci, 46, 38, 64), 8, LINE, sh);
    const bl = E('path', { stroke: '#9A9A9A', 'stroke-width': .8, fill: 'none', 'stroke-linecap': 'round' }, sh);
    outline(P, circle(ci, 46, 9, 32), 8, LINE, sh, { fill: '#18181B' });
    return { ci, bl };
  });
  function drawFans(angle) {
    for (const { ci, bl } of fans) {
      let p = '';
      for (let k = 0; k < 9; k++) { const pts = [];
        for (let t = 0; t <= 1.0001; t += .125) { const r = 10 + 26 * t, a = angle + k * 2 * Math.PI / 9 + 1.05 * Math.pow(t, .75);
          pts.push(P(ci + r * Math.cos(a), 46 + r * Math.sin(a), 10)); }
        p += d(pts, false); }
      bl.setAttribute('d', p);
    }
  }
  /* callouts: fixed label, leader drawn to an anchor that rides its layer */
  const co = E('g', {}, svg);
  const CALL = [
    { t: 'FAN SHROUD', at: [382, 112], a: [66, 0, 8], layer: 'sh', d: 0 },
    { t: 'HEAT PIPES', at: [503, 112], a: [220, 11, -36], layer: 'hs', d: 150 },
    { t: 'HEATSINK', at: [262, 432], a: [21, 90, -41], layer: 'hs', d: 300 },
    { t: 'GPU DIE', at: [388, 432], a: [137, 59, -92], layer: 'b', d: 450 }
  ].map(c => {
    const g = E('g', { opacity: 0 }, co);
    const tx = E('text', { x: c.at[0], y: c.at[1], 'text-anchor': 'middle', 'font-size': 7.4, 'letter-spacing': .6, fill: '#8A8A8A' }, g);
    tx.textContent = c.t;
    const ln = E('path', { stroke: '#BDBDBD', 'stroke-width': .8, fill: 'none' }, co);
    const ring = E('circle', { r: 2.8, fill: '#0E0E10', stroke: '#E6E6E6', 'stroke-width': .8 }, co);
    const dot = E('circle', { r: 1.2, fill: '#E6E6E6' }, co);
    return { ...c, g, ln, ring, dot };
  });
  const outlinePts = rr(0, 0, A, B, 6), xs = outlinePts.map(([i, j]) => P(i, j)[0]);
  const Lp = outlinePts[xs.indexOf(Math.min(...xs))], Rp = outlinePts[xs.indexOf(Math.max(...xs))];
  const gpaths = [0, 1, 2, 3].map(() => E('path', {}, guides));
  const vl = (p, [i, j], z0, z1) => { const a = P(i, j, z0), b = P(i, j, z1); p.setAttribute('d', `M${a[0].toFixed(2)} ${a[1].toFixed(2)}V${b[1].toFixed(2)}`); };
  const HS_CLOSED = -27, SH_REL_CLOSED = -41;          // how far each layer drops when the stack is shut
  const clamp = v => Math.max(0, Math.min(1, v)), easeOutBack = t => { const k = 1.4; return 1 + (k + 1) * Math.pow(t - 1, 3) + k * Math.pow(t - 1, 2); };
  const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function frame(eh, es, ec) {                           // eh, es: 0 shut → 1 open; ec: callouts 0 → 1
    const hOff = HS_CLOSED * (1 - eh), sOff = hOff + SH_REL_CLOSED * (1 - es);
    hs.setAttribute('transform', `translate(0 ${(-hOff).toFixed(2)})`);
    sh.setAttribute('transform', `translate(0 ${(-sOff).toFixed(2)})`);
    vl(gpaths[0], Lp, -92, -65 + hOff); vl(gpaths[1], Rp, -92, -65 + hOff);
    vl(gpaths[2], Lp, -41 + hOff, 0 + sOff); vl(gpaths[3], Rp, -41 + hOff, 0 + sOff);
    guides.setAttribute('opacity', clamp(eh * 1.4).toFixed(2));
    for (const c of CALL) {
      const off = c.layer === 'sh' ? sOff : c.layer === 'hs' ? hOff : 0;
      const p = P(c.a[0], c.a[1], c.a[2] + off), u = clamp((ec * 1000 - c.d) / 450);
      const from = [c.at[0], c.at[1] + (c.at[1] < 300 ? 5 : -10)];
      const q = [from[0] + (p[0] - from[0]) * easeInOut(clamp(u * 1.5)), from[1] + (p[1] - from[1]) * easeInOut(clamp(u * 1.5))];
      c.ln.setAttribute('d', `M${from[0]} ${from[1]}L${q[0].toFixed(2)} ${q[1].toFixed(2)}`);
      c.ln.setAttribute('opacity', u > 0 ? 1 : 0);
      for (const m of [c.ring, c.dot]) { m.setAttribute('cx', p[0].toFixed(2)); m.setAttribute('cy', p[1].toFixed(2)); m.setAttribute('opacity', clamp(u * 3 - 1.5).toFixed(2)); }
      c.g.setAttribute('opacity', clamp(u * 2.5 - 1.5).toFixed(2));
    }
  }
  const LOOP = 7800;
  let raf = 0, angle = 0;
  function at(t) {                                       // the whole timeline as a function of time in the loop
    const open = (a, b) => clamp((t - a) / (b - a)), close = (a, b) => 1 - clamp((t - a) / (b - a));
    const eh = t < 6400 ? easeOutBack(open(500, 1300)) : easeInOut(close(6800, 7400));
    const es = t < 6400 ? easeOutBack(open(1200, 2000)) : easeInOut(close(6400, 7000));
    const ec = t < 6000 ? clamp((t - 1900) / 1000) : clamp(1 - (t - 6000) / 400);
    return [eh, es, ec];
  }
  frame(0, 0, 0); drawFans(0);
  return {
    play() {
      cancelAnimationFrame(raf); el.classList.add('running');
      const t0 = performance.now(); let last = t0;
      const tick = now => {
        const t = (now - t0) % LOOP, dt = Math.min(.05, (now - last) / 1000); last = now;
        const [eh, es, ec] = at(t); frame(eh, es, ec);
        angle += 9 * es * dt; drawFans(angle);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    },
    stop() { cancelAnimationFrame(raf); el.classList.remove('running'); frame(0, 0, 0); }
  };
}

/* runs while the tile is on screen; hovering or focusing the tile replays it from the start */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  const c = e.target._pc; if (!c) return; if (e.isIntersecting) c.play(); else c.stop();
}), { threshold: .3 }) : null;
function mount(el) {
  if (el._pc) return;
  const c = ({ oversold, unwatched, gpu })[el.dataset.card](el);
  el._pc = c;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const host = el.closest('.tile') || el;
  host.addEventListener('mouseenter', () => { c.stop(); c.play(); });
  host.addEventListener('focus', () => { c.stop(); c.play(); });
  if (io) io.observe(el); else c.play();
}
return { mount };
})();
