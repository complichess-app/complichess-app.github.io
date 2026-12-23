/* © Bar Lvovski */
(() => {
/* who appears in every grade, and what they always say */
window.LLV_CAST = {
  a: { m: 'pig', s: 'chick', n: 'אני פיגי' }, b: { m: 'penguin', s: 'polar', n: 'אני פינגי הפינגווין' }, c: { m: 'kangaroo', s: 'koala', n: 'אני קנגי הקנגורו' }, d: { m: 'octopus', s: 'dolphin', n: 'אני תומי התמנון' },
  e: { m: 'monkey', s: 'parrot', n: 'אני קופי הקוף' }, f: { m: 'lion', s: 'elephant', n: 'אני ליאו האריה' }, g: { m: 'raccoon', s: 'owl', n: 'אני רקי הדביבון' }, h: { m: 'bee', s: 'ladybug', n: 'אני זומי הדבורה' },
  i: { m: 'trex', s: 'turtle', n: 'אני רקסי הטירנוזאור' }, j: { m: 'ibex', s: 'eagle', n: 'אני יעלי היעל' }, k: { m: 'panda', s: 'tiger', n: 'אני פנדו הפנדה' }, l: { m: 'swan', s: 'flamingo', n: 'אני ברבורית' },
};
window.LLV_SHARED = (a) => { const C = LLV_CAST[a], old = a >= 'g'; return [
  { id: 'hi', who: C.m, t: `שלום! ${C.n}.` }, { id: 'yes1', who: C.m, t: old ? 'נכון מאוד!' : 'נכון! כל הכבוד!' }, { id: 'yes2', who: C.m, t: 'מצוין! בדיוק ככה!' }, { id: 'yes3', who: C.m, t: 'יפה מאוד!' },
  { id: 'no1', who: C.m, t: 'כמעט! נסו שוב.' }, { id: 'no2', who: C.m, t: 'לא בדיוק. תחשבו עוד רגע.' }, { id: 'bye', who: C.m, t: old ? 'זהו, סיימנו! ועכשיו, בואו לתרגל.' : 'כל הכבוד, חברים! ועכשיו, בואו לתרגל!' }]; };

const LLV_MAKE = (cv, VOICE, which) => {
/* core: a 1280x720 stage drawn at 1920x1080; every frame is a pure function of time */
const W = 1280, H = 720, FPS = 30; let PX = 1.5, LAY = null; const API = {}, GATES = [];
let g = cv.getContext('2d');
const TAU = Math.PI * 2;
const INK = '#3B2340', PINK = '#F06AA0', GOLD = '#FFC531', GREEN = '#2FAE66', BLUE = '#3D8BFF', RED = '#F2554D', ORANGE = '#F5902E';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, d = .5) => clamp((t - a) / d);
const eOut = p => 1 - Math.pow(1 - p, 3);
const eIO = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const eBack = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
const lerp = (a, b, p) => a + (b - a) * p;
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const F = (s, w = 800) => `${w} ${s}px Rubik, "Noto Color Emoji"`;

/* ---------- primitives ---------- */
function mix(a, b, p) {
  const h = c => (c.length < 7 ? c = '#' + [...c.slice(1)].map(x => x + x).join('') : c) && [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, '0')).join('');
}
const lite = (c, p = .35) => mix(c, '#ffffff', p), dark = (c, p = .25) => mix(c, '#3b1a2a', p);
function ell(x, y, rx, ry, fill, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); g.fillStyle = fill; g.fill(); }
// soft toy-like volume: light from the upper left
function ball(x, y, rx, ry, col, rot = 0, k = 1) {
  const gr = g.createRadialGradient(x - rx * .35, y - ry * .45, Math.min(rx, ry) * .1, x, y, Math.max(rx, ry) * 1.12);
  gr.addColorStop(0, lite(col, .34 * k)); gr.addColorStop(.55, col); gr.addColorStop(1, dark(col, .17 * k));
  ell(x, y, rx, ry, gr, rot);
}
function rr(x, y, w, h, r, fill, stroke, lw = 6) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
function line(pts, col, w, close) {
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (close) g.closePath();
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke();
}
function poly(pts, fill) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = fill; g.fill(); }
function curve(d, fill, stroke, lw) { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(p); } }
function txt(s, x, y, size, color = INK, o = {}) {
  g.save(); g.font = F(size, o.w || 800); g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.direction = o.ltr ? 'ltr' : 'rtl';
  if (o.outline) { g.strokeStyle = o.outline; g.lineWidth = size * (o.ow || .18); g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = color; g.fillText(s, x, y); g.restore();
}
function at(x, y, fn, s = 1, rot = 0, a = 1) { if (s <= 0 || a <= 0) return; g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); if (a < 1) g.globalAlpha *= a; fn(); g.restore(); }
const pop = (x, y, p, fn, s = 1) => p > 0 && at(x, y, fn, eBack(p) * s);
function shadowed(fn, blur = 16, dy = 7, a = .22) { g.save(); g.shadowColor = `rgba(70,30,60,${a})`; g.shadowBlur = blur * PX; g.shadowOffsetY = dy * PX; fn(); g.restore(); }

/* ---------- voice, timeline ---------- */
const V = VOICE;             // id -> {who, he, dur, marks[], words[[t0,t1,w]], env[]}
let SCENES = [], TOTAL = 0; const LINES = [], SFX = [];
function scene(o) {
  const c = { s: {}, e: {}, m: {}, dur: 0 };
  let t = o.lead ?? .45;
  for (const it of o.seq || []) {
    if (typeof it === 'number') t += it;
    else if (it.mark) { c.m[it.mark] = t; if (it.mark === 'go') GATES.push({ a: TOTAL + t }); if (it.mark === 'ans') GATES[GATES.length - 1].b = TOTAL + t; }
    else {
      const id = it.id || it, v = V[id]; if (!v) throw Error('no voice for ' + id);
      c.s[id] = t; t += v.dur; c.e[id] = t; t += it.gap ?? .26;
      LINES.push({ id, who: v.who, he: v.he, a: TOTAL + c.s[id], b: TOTAL + c.e[id], env: v.env });
    }
  }
  c.dur = t + (o.tail ?? .5);
  c.n = (id, i) => c.s[id] + V[id].marks[i];                // when the i-th counted word starts
  c.w = (id, i) => c.s[id] + V[id].words[i][0];             // when the i-th word starts
  const S = { at: TOTAL, dur: c.dur, c, draw: o.draw, bg: o.bg || {}, cam: o.cam, quiet: o.quiet };
  for (const [a, k, n] of (o.sfx ? o.sfx(c) : [])) SFX.push([TOTAL + a, k, n || 0]);
  SCENES.push(S); TOTAL += c.dur;
}
// how far open the mouth of `who` is right now
function talk(who, T) { if (API.live) return API.live.who === who ? API.live.v : 0;
  for (const l of LINES) if (l.who === who && T >= l.a && T < l.b) { const x = (T - l.a) * FPS, i = Math.floor(x), e = l.env; return lerp(e[i] || 0, e[i + 1] || 0, x - i); }
  return 0;
}
const saying = T => LINES.find(l => T >= l.a - .05 && T < l.b + .22);

/* ---------- things ---------- */
function apple(r = 34) {
  ball(-r * .26, 4, r * .78, r * .9, RED, 0, .8); ball(r * .26, 4, r * .78, r * .9, RED, 0, .8);
  ell(0, -r * .72, r * .34, r * .13, dark(RED, .3));
  line([[0, -r * .7], [r * .12, -r * 1.14]], '#7A4A26', r * .15);
  ell(r * .5, -r * .97, r * .38, r * .18, '#47B85C', -.4); ell(-r * .5, -r * .24, r * .14, r * .26, 'rgba(255,255,255,.6)', .5);
}
function egg(col = '#FFF1D6', r = 34) {
  g.beginPath(); g.moveTo(0, -r * 1.18); g.bezierCurveTo(r * .72, -r * 1.18, r * .98, -r * .1, r * .98, r * .28); g.bezierCurveTo(r * .98, r * .86, r * .5, r * 1.1, 0, r * 1.1);
  g.bezierCurveTo(-r * .5, r * 1.1, -r * .98, r * .86, -r * .98, r * .28); g.bezierCurveTo(-r * .98, -r * .1, -r * .72, -r * 1.18, 0, -r * 1.18);
  const gr = g.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.3); gr.addColorStop(0, lite(col, .7)); gr.addColorStop(.6, col); gr.addColorStop(1, dark(col, .2)); g.fillStyle = gr; g.fill();
  ell(-r * .36, -r * .5, r * .13, r * .26, 'rgba(255,255,255,.85)', .5);
}
// number tile: a toy block with a digit
function tile(s, x, y, p, col = PINK, size = 92) {
  pop(x, y, p, () => {
    const w = Math.max(size, size * (.42 + .4 * String(s).length)), h = size;
    shadowed(() => rr(-w / 2, -h / 2, w, h, size * .26, dark(col, .16)), 10, 6);
    rr(-w / 2, -h / 2, w, h * .93, size * .26, col); rr(-w / 2 + 7, -h / 2 + 6, w - 14, h * .3, size * .18, 'rgba(255,255,255,.2)');
    txt(String(s), 0, 1, size * .7, '#fff', { ltr: 1 });
  });
}
const sign = (s, x, y, p, col = INK, size = 82) => pop(x, y, p, () => txt(s, 0, 2, size, col, { ltr: 1, outline: '#fff', ow: .22 }));
function badge(n, x, y, p, col = PINK, r = 27) { pop(x, y, p, () => { shadowed(() => ell(0, 0, r, r, '#fff'), 6, 3); ell(0, 0, r * .86, r * .86, col); txt(String(n), 0, 2, r * 1.15, '#fff', { ltr: 1 }); }); }
// numbers and signs in a row, each with its own moment: [[text, time, colour, isSign], ...]
function sum(parts, t, cx, y, size = 92) {
  const wOf = q => q[3] ? size * .74 : Math.max(size, size * (.42 + .4 * String(q[0]).length)) + size * .1;
  const tot = parts.reduce((a, q) => a + wOf(q), 0); let x = cx - tot / 2;
  parts.forEach(q => { const w = wOf(q); q[3] ? sign(q[0], x + w / 2, y, prog(t, q[1], .4), q[2] || INK, size * .84) : tile(q[0], x + w / 2, y, prog(t, q[1], .4), q[2] || PINK, size); x += w; });
}
function panel(x, y, w, h, p = 1, col = '#fff') { pop(x + w / 2, y + h / 2, p, () => shadowed(() => rr(-w / 2, -h / 2, w, h, 34, col === '#fff' ? 'rgba(255,253,250,.94)' : col))); }
// tray of ten: kind 'wood' for chicks, 'carton' for eggs. slots run right to left, top row first
const CELL = 112;
const slot = (i, cx = 640, cy = 265) => [cx + (2 - i % 5) * CELL, cy + (Math.floor(i / 5) - .5) * CELL];
function tray(cx = 640, cy = 265, p = 1, kind = 'wood', glow = 0) {
  pop(cx, cy, p, () => {
    const w = CELL * 5 + 34, h = CELL * 2 + 34, a = kind === 'wood' ? '#D79A5B' : '#6F9CCB';
    if (glow > 0) { g.save(); g.globalAlpha = glow; rr(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 40, null, GOLD, 12); g.restore(); }
    shadowed(() => rr(-w / 2, -h / 2, w, h, 30, dark(a, .2)), 18, 9); rr(-w / 2, -h / 2, w, h - 8, 30, a);
    for (let i = 0; i < 10; i++) { const [x, y] = slot(i, 0, 0); rr(x - 50, y - 50, 100, 100, 20, dark(a, .14)); rr(x - 50, y - 45, 100, 95, 20, kind === 'wood' ? '#FFF3DF' : '#D3E3F4'); }
  });
}
function star(x, y, r, col = GOLD, rot = 0) { at(x, y, () => { const P = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; P.push([Math.cos(a) * q, Math.sin(a) * q]); } g.beginPath(); P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.lineJoin = 'round'; g.lineWidth = r * .3; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fill(); ell(-r * .2, -r * .25, r * .16, r * .24, 'rgba(255,255,255,.6)', .5); }, 1, rot); }
function confetti(t, ox = W / 2, oy = 280) {
  if (t < 0 || t > 2.6) return;
  const cols = [PINK, GOLD, GREEN, BLUE, RED, '#A46BFF'];
  for (let i = 0; i < 110; i++) {
    const a = rnd(i) * TAU, v = 220 + rnd(i + 300) * 520, k = 1 - Math.exp(-2.4 * t);
    const x = ox + Math.cos(a) * v * k * 1.25, y = oy + Math.sin(a) * v * k * .8 - 90 * k + 210 * t * t;
    at(x, y, () => { g.fillStyle = cols[i % 6]; i % 3 ? g.fillRect(-9, -5 * Math.abs(Math.cos(t * 7 + i)) - 1, 18, 10 * Math.abs(Math.cos(t * 7 + i)) + 2) : ell(0, 0, 7, 7, cols[i % 6]); }, 1, a + t * 5, clamp((2.6 - t) * 1.6));
  }
}
function countdown() { }
function title(s, p, y = 58, col = PINK) {
  pop(W / 2, y, p, () => { g.font = F(44); const w = g.measureText(s).width + 84; shadowed(() => rr(-w / 2, -40, w, 80, 40, dark(col, .14)), 12, 6); rr(-w / 2, -40, w, 74, 38, col); txt(s, 0, -1, 44, '#fff'); });
}

/* ---------- frame ---------- */
const COLOR = { pig: '#F06AA0', chick: '#F0A400', hen: '#D9532F', croc: '#2E9E4F', cow: '#7A6A8E', duck: '#1C8C7C', dog: '#C17A2C', horse: '#96592C' };
function subtitle(T) {
  const l = saying(T); if (!l) return;
  const p = Math.min(prog(T, l.a - .05, .18), prog(l.b + .22 - T, 0, .15)); if (p <= 0) return;
  const col = COLOR[l.who]; g.save(); g.globalAlpha = p; g.font = F(38, 700);
  const words = l.he.split(' '), one = g.measureText(l.he).width; let rows = [l.he];
  if (one > 940) { let best = 1e9; for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(' '), b = words.slice(i).join(' '), m = Math.max(g.measureText(a).width, g.measureText(b).width); if (m < best) { best = m; rows = [a, b]; } } }
  const w = Math.max(...rows.map(r => g.measureText(r).width)) + 150, h = rows.length > 1 ? 112 : 74, x = W / 2 - w / 2, y = H - h - 16;
  shadowed(() => rr(x, y, w, h, 36, 'rgba(255,255,255,.96)'), 14, 5); rr(x, y, w, h, 36, null, col, 4.5);
  rows.forEach((r, i) => txt(r, W / 2 - 34, y + h / 2 + (i - (rows.length - 1) / 2) * 46 + 1, 38, INK, { w: 700 }));
  const ix = x + w - 47, iy = y + h / 2;                    // who is speaking
  g.beginPath(); g.arc(ix, iy, 32, 0, TAU); g.fillStyle = lite(col, .72); g.fill(); g.save(); g.clip(); at(ix, iy + 14, () => FACE[l.who](T, { open: talk(l.who, T) }), .3); g.restore();
  g.beginPath(); g.arc(ix, iy, 32, 0, TAU); g.strokeStyle = col; g.lineWidth = 4; g.stroke(); g.restore();
}
function paint(S, T) {
  const t = T - S.at; g.save();
  background(T, S.bg, t, S.c.dur);
  if (S.cam) { const [z, x, y] = S.cam(t, S.c); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-x, -y); }
  S.draw(t, S.c, T); g.restore();
}
const WIPE = .55;
function frame(T) {
  g.setTransform(PX, 0, 0, PX, 0, 0); g.globalAlpha = 1;
  let i = SCENES.findIndex(s => T < s.at + s.dur); if (i < 0) i = SCENES.length - 1;
  const S = SCENES[i], t = T - S.at;
  if (i && t < WIPE) {                                      // the new scene opens in a growing circle
    paint(SCENES[i - 1], T); const R = eIO(t / WIPE) * 760;
    g.save(); g.beginPath(); g.arc(W / 2, 330, R, 0, TAU); g.save(); g.lineWidth = 26; g.strokeStyle = '#fff'; g.stroke(); g.restore(); g.clip(); paint(S, T); g.restore();
  } else paint(S, T);
  subtitle(T);
  if (T < .4) { g.fillStyle = `rgba(255,244,250,${1 - T / .4})`; g.fillRect(0, 0, W, H); }
  if (T > TOTAL - .6) { g.fillStyle = `rgba(255,244,250,${1 - (TOTAL - T) / .6})`; g.fillRect(0, 0, W, H); }
}
/* the farm and everybody who lives there */
const SKIN = {
  pig: { c: '#FFB0CB', d: '#EE84AB', b: '#FFD9E6', hand: '#E978A2' }, cow: { c: '#FFF4E8', d: '#6B5347', b: '#FFE3D6', hand: '#6B5347' },
  dog: { c: '#EDB56C', d: '#B0712F', b: '#FFF0DA', hand: '#FFF0DA' }, horse: { c: '#BC8046', d: '#6A3F1D', b: '#E6C096', hand: '#5A3617' },
  croc: { c: '#57BE62', d: '#2B8F43', b: '#E4F1A8', hand: '#2B8F43' }, hen: { c: '#E58B4B', d: '#B8592A', b: '#FBD9AE', hand: '#C96A34' },
  duck: { c: '#C79A68', d: '#8A5E38', b: '#F0E0C8', hand: '#A9794A' }, chick: { c: '#FFD43B', d: '#E8A200', b: '#FFE88A', hand: '#F5BE1E' },
};
function eyes(dx, y, r, T, o = {}) {
  const blink = ((T + (o.seed || 0)) % 3.9) < .13, [lx, ly] = o.look || [Math.sin(T * .7) * .4, 0];
  for (const s of [-1, 1]) {
    const x = s * dx;
    if (o.happy || blink) { g.beginPath(); g.arc(x, y + r * .4, r, Math.PI * 1.12, Math.PI * 1.88); g.strokeStyle = INK; g.lineWidth = r * .46; g.lineCap = 'round'; g.stroke(); }
    else { const X = x + lx * r * .35, Y = y + ly * r * .35; ell(X, Y, r, r * 1.2, INK); ell(X + r * .3, Y - r * .46, r * .4, r * .4, '#fff'); ell(X - r * .32, Y + r * .5, r * .18, r * .18, 'rgba(255,255,255,.7)'); }
  }
}
function mouth(x, y, w, open, col = '#9C3158') {
  if (open > .07) {
    const h = w * (.3 + open * 1.05); g.save(); g.beginPath(); g.moveTo(x - w * .8, y); g.quadraticCurveTo(x, y + w * .16, x + w * .8, y);
    g.bezierCurveTo(x + w * .8, y + h * 1.25, x - w * .8, y + h * 1.25, x - w * .8, y); g.fillStyle = col; g.fill(); g.clip(); ell(x, y + h * .98, w * .55, h * .42, '#F58CA0'); g.restore();
  } else { g.beginPath(); g.moveTo(x - w * .72, y); g.quadraticCurveTo(x, y + w * .72, x + w * .72, y); g.strokeStyle = col; g.lineWidth = w * .24; g.lineCap = 'round'; g.stroke(); }
}
const cheeks = (dx, y, col = 'rgba(240,80,130,.32)') => { ell(-dx, y, 17, 11, col); ell(dx, y, 17, 11, col); };

const FACE = {
  pig(T, o) {
    const S = SKIN.pig;
    for (const s of [-1, 1]) at(s * 62, -54, () => { curve('M-32 22 Q-6 -64 32 22 Z', S.d); curve('M-15 16 Q-3 -34 17 16 Z', '#FFCBDC'); }, 1, s * (.55 + Math.sin(T * 3 + s) * .05));
    ball(0, 0, 98, 86, S.c); eyes(37, -20, 14.5, T, o); cheeks(64, 14);
    ball(0, 16, 41, 28, S.d); ell(-14, 16, 6.5, 10.5, '#B24A74'); ell(14, 16, 6.5, 10.5, '#B24A74'); mouth(0, 47, 25, o.open || 0);
    at(66, -76, () => { curve('M0 0 C-14 -26 -44 -24 -40 0 C-44 22 -14 22 0 0 Z', GOLD); curve('M0 0 C14 -26 44 -24 40 0 C44 22 14 22 0 0 Z', GOLD); ell(-24, -4, 4, 4, '#fff'); ell(24, 5, 4, 4, '#fff'); ball(0, 0, 10, 10, '#F0A400'); }, .92, .35);
  },
  cow(T, o) {
    const S = SKIN.cow;
    for (const s of [-1, 1]) {
      at(s * 84, -30, () => { ball(s * 18, 0, 34, 18, s > 0 ? S.d : S.c); ell(s * 20, 2, 20, 9, '#FFB9AE'); }, 1, s * (.3 + Math.sin(T * 2.2 + s) * .08));
      at(s * 40, -72, () => curve(`M${-s * 12} 8 Q${s * 2} -10 ${s * 16} -36 Q${s * 30} -8 ${s * 14} 12 Z`, '#F3DDB8'));
    }
    ball(0, 0, 84, 80, S.c); g.save(); g.beginPath(); g.ellipse(0, 0, 84, 80, 0, 0, TAU); g.clip(); ell(48, -34, 42, 46, S.d); ell(-82, 34, 34, 34, S.d); g.restore();
    curve('M-24 -70 Q-10 -96 2 -74 Q14 -98 28 -70 Q10 -54 0 -58 Q-10 -52 -24 -70 Z', '#8B6E5E');
    ell(34, -16, 17, 19, '#fff'); eyes(33, -16, 13, T, o); ball(0, 38, 62, 37, '#FFBFB2'); ell(-23, 27, 6, 8, '#BF766F'); ell(23, 27, 6, 8, '#BF766F'); mouth(0, 45, 25, o.open || 0);
  },
  dog(T, o) {
    const S = SKIN.dog; ball(0, 0, 84, 78, S.c); g.save(); g.beginPath(); g.ellipse(0, 0, 84, 78, 0, 0, TAU); g.clip(); ell(-40, -26, 38, 42, S.d); g.restore();
    eyes(34, -16, 13.5, T, o); ball(0, 32, 50, 36, S.b, 0, .6);
    if (o.happy && !(o.open > .07)) { curve('M-11 44 L-11 66 Q0 80 11 66 L11 44 Z', '#F27D93'); line([[0, 48], [0, 64]], '#D45C77', 3); }
    line([[0, 20], [0, 40]], '#7A4A2A', 4); mouth(0, 41, 24, o.open || 0); ball(0, 11, 18, 12.5, '#3B2340');
    for (const s of [-1, 1]) at(s * 72, -44, () => ball(s * 8, 44, 25, 58, S.d), 1, -s * (.12 + Math.sin(T * 3.1 + s) * .06));
  },
  horse(T, o) {
    const S = SKIN.horse; for (let i = 0; i < 6; i++) ball(62 - i * 1.5, -66 + i * 25, 24, 22, S.d);
    for (const s of [-1, 1]) at(s * 38, -84, () => { curve('M-17 14 Q-10 -38 4 -46 Q20 -20 18 14 Z', S.c); curve('M-7 10 Q-4 -20 4 -28 Q11 -10 9 10 Z', '#F2C9A5'); }, 1, s * (.12 + Math.sin(T * 2.7 + s) * .06));
    ball(0, -14, 68, 84, S.c); ell(0, -8, 13, 46, '#FFF4E8'); eyes(38, -26, 13, T, o); ball(0, 50, 56, 37, S.b, 0, .7); ell(-22, 40, 6, 8, '#8A5A33'); ell(22, 40, 6, 8, '#8A5A33'); mouth(0, 58, 23, o.open || 0);
    curve('M-38 -92 Q0 -116 40 -92 Q34 -60 12 -40 Q10 -66 -4 -72 Q-6 -52 -22 -44 Q-20 -72 -38 -92 Z', S.d);
  },
  croc(T, o) {
    const S = SKIN.croc, op = o.open || 0; ball(0, -4, 88, 58, S.c);
    for (const s of [-1, 1]) { ball(s * 42, -50, 31, 31, S.c); if (o.happy) { g.beginPath(); g.arc(s * 42, -44, 15, Math.PI * 1.1, Math.PI * 1.9); g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); } else { const b = ((T + 1.3) % 4.3) < .13; ell(s * 42, -52, 20, b ? 3 : 20, b ? S.d : '#fff'); if (!b) { ell(s * 42 + (o.look ? o.look[0] * 5 : Math.sin(T * .8) * 3), -50, 8.5, 13, INK); ell(s * 42 + 4, -56, 4, 4, '#fff'); } } }
    const h = 5 + op * 50; ball(0, 38 + h * .6, 74, 26 + h * .25, dark(S.c, .1));                          // lower jaw
    g.save(); g.beginPath(); g.moveTo(-70, 36); g.quadraticCurveTo(0, 60, 70, 36); g.quadraticCurveTo(58, 46 + h * 1.5, 0, 50 + h * 1.5); g.quadraticCurveTo(-58, 46 + h * 1.5, -70, 36); g.fillStyle = '#8E2B3E'; g.fill(); g.clip(); ell(0, 54 + h * 1.5, 36, 12 + h * .4, '#F2788F'); g.restore();
    ball(0, 16, 86, 34, lite(S.c, .1)); ell(-25, 2, 7, 5, S.d); ell(25, 2, 7, 5, S.d);
    for (let i = -3; i <= 3; i++) poly([[i * 19 - 7, 45 - i * i * 1.3], [i * 19 + 7, 45 - i * i * 1.3], [i * 19, 59 - i * i * 1.3]], '#fff');
  },
  hen(T, o) {
    const S = SKIN.hen, op = o.open || 0; for (const [x, y, r] of [[-20, -56, 15], [2, -66, 18], [24, -54, 14]]) ball(x, y, r, r * 1.15, '#E8433B');
    ball(0, 0, 60, 58, S.c); eyes(27, -10, 11.5, T, { ...o, seed: 1.1 }); ell(-42, 14, 12, 8, 'rgba(230,60,50,.3)'); ell(42, 14, 12, 8, 'rgba(230,60,50,.3)');
    ball(-9, 44 + op * 12, 10, 16, '#E8433B'); ball(9, 44 + op * 12, 10, 16, '#E8433B'); beak(0, 8, 19, op, '#FFC02E');
  },
  duck(T, o) {
    const op = o.open || 0; curve('M-8 -52 Q-16 -84 6 -80 Q2 -70 12 -54 Z', '#177A55'); ball(0, 0, 62, 60, '#1F9A6B'); eyes(27, -14, 11.5, T, { ...o, seed: .6 });
    if (op > .07) { ell(0, 26 + op * 14, 30, 8 + op * 12, '#8E3A1E'); ell(0, 32 + op * 24, 27, 9, '#E07F12'); }
    ball(0, 20, 41, 15, '#F9A62B'); ell(-9, 13, 3, 2.4, '#A85B0A'); ell(9, 13, 3, 2.4, '#A85B0A'); if (op <= .07) line([[-32, 24], [0, 30], [32, 24]], '#D97D10', 3);
  },
  chick(T, o) { ball(0, 0, 66, 62, '#FFDC50'); tuft(66); eyes(26, -8, 11, T, o); ell(-42, 14, 11, 7, 'rgba(255,120,60,.35)'); ell(42, 14, 11, 7, 'rgba(255,120,60,.35)'); beak(0, 8, 18, o.open || 0, '#F78F2B'); },
};
function beak(x, y, w, op, col) {
  if (op > .07) { poly([[x - w * .8, y], [x + w * .8, y], [x, y + w * (1 + op * 1.1)]], '#8E2B3E'); poly([[x - w * .66, y + w * op * .55], [x + w * .66, y + w * op * .55], [x, y + w * (1.02 + op * 1.15)]], dark(col, .14)); }
  g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - w * .72, x + w, y); g.quadraticCurveTo(x + w * .3, y + w * .5, x, y + w * (op > .07 ? .5 : .98)); g.quadraticCurveTo(x - w * .3, y + w * .5, x - w, y); g.fillStyle = col; g.fill(); ell(x - w * .3, y - w * .1, w * .2, w * .12, 'rgba(255,255,255,.5)');
}
function tuft(r) { for (const a of [-.5, 0, .5]) at(0, -r * .86, () => curve(`M${-r * .07} 4 Q${-r * .12} ${-r * .26} ${r * .05} ${-r * .36} Q${r * .14} ${-r * .16} ${r * .07} 4 Z`, '#F7BE22'), 1, a); }

/* small chick; r is about half its height */
function chick(r, T, o = {}) {
  const op = o.open || 0, k = o.flap ? Math.sin(T * 22) * .5 : Math.sin(T * 2.6 + (o.seed || 0)) * .06;
  for (const s of [-1, 1]) { line([[s * r * .28, r * .72], [s * r * .3, r * 1.02]], '#EE8427', r * .1); line([[s * r * .14, r * 1.05], [s * r * .3, r * 1.0], [s * r * .46, r * 1.05]], '#EE8427', r * .09); }
  ball(0, r * .24, r * .84, r * .72, '#FFD03A'); ell(0, r * .36, r * .48, r * .44, '#FFE88A');
  for (const s of [-1, 1]) at(s * r * .74, r * .08, () => ball(s * r * .04, r * .24, r * .2, r * .36, '#F5BE1E'), 1, -s * (.35 + (o.cheer ? 1.7 + Math.sin(T * 16) * .3 : k)));
  at(0, -r * .46, () => FACE.chick(T, o), r * .94 / 100);
}
function limb(x0, y0, x1, y1, w, col, bend = .18) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 - (y1 - y0) * bend, (y0 + y1) / 2 + (x1 - x0) * bend, x1, y1); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); }

/* a standing animal. (x, y) is the point between its feet.
   o: open, happy, look, point:[X,Y], cheer, wave, hop, flip */
function critter(who, x, y, s, T, o = {}) {
  const S = SKIN[who], hop = o.hop ? Math.abs(Math.sin(T * 6.5)) * 26 : 0, br = Math.sin(T * 2.3 + who.length) * 2, op = o.open ?? talk(who, T);
  const bird = BIRDS.has(who), tilt = Math.sin(T * 1.7 + who.length) * .035 + (op > .05 ? Math.sin(T * 9) * .025 : 0) + (o.tilt || 0);
  ell(x, y, (88 - hop * .8) * s, 13 * s, 'rgba(50,60,20,.2)');
  g.save(); g.translate(x, y - hop * s); g.scale(o.flip ? -s : s, s);
  if (who === 'chick') { at(0, -86, () => chick(84, T, { ...o, open: op })); g.restore(); return; }
  const tgt = o.point && [(o.point[0] - x) / s * (o.flip ? -1 : 1), (o.point[1] - y) / s + hop];
  if (bird) {
    for (const k of [-1, 1]) { line([[k * 24, -20], [k * 26, -5]], '#EE9427', 9); line([[k * 10, -2], [k * 26, -6], [k * 42, -2]], '#EE9427', 9); }
    if (who === 'hen') for (const [a, q] of [[-.95, 1], [-.6, 1.12], [-.25, 1]]) at(-58, -92, () => ball(-6, -44 * q, 17, 46 * q, a > -.5 ? S.d : dark(S.c, .1)), 1, a);
    else if (who === 'duck' || who === 'swan' || who === 'flamingo' || who === 'parrot') curve('M-58 -60 Q-112 -78 -106 -112 Q-84 -100 -52 -96 Z', S.d);
    ball(0, -72 + br * .5, 80, 66, S.c); ell(0, -58 + br * .5, 52, 44, S.b);
    if (who === 'duck') ell(0, -124, 44, 12, '#fff');
    for (const k of [-1, 1]) {
      let a = .28 + Math.sin(T * 2.2 + k) * .04 + op * .3; if (o.cheer) a = 2.1 + Math.sin(T * 15) * .35; if (tgt && k === (tgt[0] < 0 ? -1 : 1)) a = Math.PI / 2 - Math.atan2(tgt[1] + 96, Math.abs(tgt[0]) - 66);
      at(k * 66, -98, () => { ball(k * 3, 36, 23, 48, S.hand); curve(`M${k * 3 - 12} 58 Q${k * 3} 70 ${k * 3 + 12} 58`, null, dark(S.hand, .2), 4); }, 1, -k * a);
    }
    at(0, -150 + br, () => FACE[who](T, { ...o, open: op }), 1.04, tilt);
  } else {
    if (BACK[who]) BACK[who](T, S);
    if (who === 'dog') at(66, -52, () => curve('M0 0 Q40 -6 44 -52', null, S.c, 20), 1, Math.sin(T * (o.happy ? 14 : 6)) * .3);
    if (who === 'horse') at(64, -66, () => curve('M0 0 Q52 0 46 58', null, S.d, 24), 1, Math.sin(T * 3) * .12);
    if (who === 'croc') { curve('M40 -40 Q130 -20 150 -70 Q150 0 40 -4 Z', S.c); for (let i = 0; i < 3; i++) poly([[84 + i * 20, -28 - i * 8], [104 + i * 18, -34 - i * 9], [98 + i * 18, -50 - i * 10]], S.d); }
    if (who === 'cow') at(66, -60, () => { curve('M0 0 Q36 4 40 44', null, S.c, 11); ball(40, 50, 10, 15, S.d); }, 1, Math.sin(T * 2.6) * .18);
    if (who !== 'octopus') { ball(-34, -10, 30, 17, S.hand); ball(34, -10, 30, 17, S.hand); }
    ball(0, -68 + br * .4, 78, 66, S.c); ell(0, -56 + br * .4, 50, 44, S.b);
    if (EXTRA[who]) EXTRA[who](T, S);
    if (who === 'croc') for (const k of [-76, -58, -40]) line([[-34 + Math.abs(k + 58) * .3, k], [34 - Math.abs(k + 58) * .3, k]], '#C6D97F', 4);
    if (who === 'cow') { g.save(); g.beginPath(); g.ellipse(0, -68, 78, 66, 0, 0, TAU); g.clip(); ell(-70, -92, 34, 30, S.d); ell(70, -40, 30, 28, S.d); g.restore(); }
    for (const k of [-1, 1]) {
      let hx = k * (94 + Math.sin(T * 2 + k) * 2), hy = -50 + Math.sin(T * 2.4 + k) * 4 - op * 16, bend = -k * .22;
      if (o.cheer) { hx = k * 98; hy = -168 + Math.sin(T * 13 + k) * 12; bend = k * .2; }
      if (o.wave && k === 1) { hx = 104 + Math.sin(T * 11) * 14; hy = -176; bend = .22; }
      if (tgt && k === (tgt[0] < 0 ? -1 : 1)) { const dx = tgt[0] - k * 58, dy = tgt[1] + 92, d = Math.hypot(dx, dy) || 1, L = Math.min(d, 96); hx = k * 58 + dx / d * L; hy = -92 + dy / d * L; bend = 0; }
      limb(k * 58, -92, hx, hy, 29, who === 'cow' ? S.c : dark(S.c, .05), bend); ball(hx, hy, 17, 17, S.hand);
    }
    if (who === 'dog') { curve('M-46 -118 Q0 -92 46 -118', null, '#E5484D', 13); ball(0, -98, 12, 12, GOLD); }
    if (who === 'cow') { curve('M-44 -118 Q0 -96 44 -118', null, '#7A5BD0', 10); curve('M-15 -84 Q-13 -106 0 -106 Q13 -106 15 -84 Z', GOLD); ell(0, -83, 16, 4, '#D99A00'); ell(0, -78, 5, 5, '#A87400'); }
    at(0, -164 + br, () => FACE[who](T, { ...o, open: op }), 1, tilt);
  }
  g.restore();
}

/* crocodile from the side; the origin is the corner of its mouth */
const jaw = o => .1 + o * .42;
function crocSide(x, y, s, dir, open, T, o = {}) {
  const S = SKIN.croc, a = jaw(open); ell(x - dir * 90 * s, y + 116 * s, 230 * s, 15 * s, 'rgba(50,60,20,.2)');
  g.save(); g.translate(x, y); g.scale(dir * s, s); const w = Math.sin(T * 3) * 6;
  curve(`M-190 -24 Q-300 -4 ${-372} ${46 + w} Q-290 74 -190 72 Z`, S.c); for (let i = 0; i < 5; i++) { const q = i / 5; poly([[-218 - q * 130, -22 + q * 56 + w * q], [-242 - q * 130, -14 + q * 62 + w * q], [-236 - q * 126, -44 + q * 58 + w * q]], S.d); }
  for (const lx of [-232, -76]) { ball(lx + 10, 80, 25, 34, dark(S.c, .1)); ball(lx + 22, 106, 31, 12, S.d); }
  ball(-140, 22, 134, 66, S.c); g.save(); g.beginPath(); g.ellipse(-140, 22, 134, 66, 0, 0, TAU); g.clip(); ell(-134, 78, 118, 34, S.b); g.restore();
  for (let i = 0; i < 6; i++) { const q = -226 + i * 34; poly([[q - 15, -30 - Math.sin((i + .5) / 6 * Math.PI) * 15], [q + 15, -30 - Math.sin((i + .5) / 6 * Math.PI) * 15], [q, -56 - Math.sin((i + .5) / 6 * Math.PI) * 15]], S.d); }
  g.beginPath(); g.moveTo(-10, 0); g.arc(-10, 0, 142, -a, a); g.closePath(); g.fillStyle = '#A63A50'; g.fill(); at(0, 0, () => ell(64, -3, 60, 11, '#F2788F'), 1, a * .75);
  at(0, 0, () => { rr(-24, -4, 206, 42, [8, 14, 34, 26], dark(S.c, .08)); for (let i = 0; i < 6; i++) poly([[40 + i * 23, -2], [58 + i * 23, -2], [49 + i * 23, -21]], '#fff'); }, 1, a);
  at(0, 0, () => { ball(176, -44, 21, 17, S.c); rr(-24, -46, 214, 50, [30, 26, 12, 8], S.c); ell(182, -48, 5, 4, S.d); for (let i = 0; i < 6; i++) poly([[46 + i * 23, 2], [64 + i * 23, 2], [55 + i * 23, 23]], '#fff'); }, 1, -a);
  ball(-28, -4, 60, 58, S.c); ball(-12, -62, 29, 29, S.c); const b = ((T + 1.3) % 4.3) < .13;
  if (o.happy) { g.beginPath(); g.arc(-10, -58, 14, Math.PI * 1.1, Math.PI * 1.9); g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); } else { ell(-10, -64, 19, b ? 3 : 19, b ? S.d : '#fff'); if (!b) { ell(-3, -62, 8.5, 12, INK); ell(0, -68, 4, 4, '#fff'); } }
  ell(-44, 14, 15, 9, 'rgba(255,255,255,.18)'); g.restore();
}
// the "smaller than" sign that hides in the crocodile's mouth
function mouthSign(x, y, s, dir, open, p, col = GOLD) {
  if (p <= 0) return; const a = jaw(open), R = 176 * s, q = clamp(p); g.save(); g.globalAlpha *= clamp(p * 2);
  const P = [[x + dir * R * Math.cos(a) * q, y - R * Math.sin(a) * q], [x, y], [x + dir * R * Math.cos(a) * q, y + R * Math.sin(a) * q]]; line(P, '#fff', 30 * s); line(P, col, 17 * s); g.restore();
}

/* ---------- places ---------- */
const PLACE = {};
function tree(c, x, y, s, fruit) {
  const G = g; g = c; at(x, y, () => {
    ell(0, 2, 60, 9, 'rgba(50,70,20,.18)'); curve('M-13 0 Q-9 -50 -15 -90 L15 -90 Q9 -50 14 0 Z', '#A06A3C');
    for (const [a, b, r] of [[-46, -110, 46], [46, -112, 46], [0, -96, 50], [-24, -152, 48], [28, -152, 46], [0, -178, 38]]) ball(a, b, r, r, '#6CBB4C');
    if (fruit) for (const [a, b] of [[-52, -112], [-14, -100], [34, -96], [56, -128], [-30, -154], [18, -146], [2, -184]]) ball(a, b, 10, 10, RED);
  }, s); g = G;
}
function paintFarms() { if (PLACE.sky) return;
  const mk = () => { const e = document.createElement('canvas'); e.width = W * PX; e.height = H * PX; const c = e.getContext('2d'); c.scale(PX, PX); return [e, c]; };
  const [sky, c0] = mk(), q = c0.createLinearGradient(0, 0, 0, 470); q.addColorStop(0, '#7CC9FF'); q.addColorStop(.6, '#CFECFF'); q.addColorStop(1, '#FFF4DE'); c0.fillStyle = q; c0.fillRect(0, 0, W, H); PLACE.sky = sky;
  const keep = g;
  for (const kind of ['yard', 'orchard', 'coop', 'meadow']) {
    const [e, c] = mk(); g = c;
    const hill = (d, a, b) => { const gr = c.createLinearGradient(0, 330, 0, 600); gr.addColorStop(0, a); gr.addColorStop(1, b); curve(d, gr); };
    hill('M0 430 Q160 340 360 408 T760 400 Q960 330 1280 420 V720 H0 Z', '#CBEBAE', '#B2DD8C');
    if (kind === 'yard' || kind === 'meadow') { tree(c, 84, 470, .62); tree(c, 178, 456, .5); tree(c, 1236, 462, .56); }
    if (kind === 'orchard') for (const [x, y, s] of [[70, 500, 1.02], [236, 474, .7], [1010, 470, .66], [1214, 506, 1.06], [860, 456, .5], [392, 456, .5]]) tree(c, x, y, s, 1);
    hill('M0 476 Q240 418 520 470 T1000 462 Q1160 436 1280 474 V720 H0 Z', '#AADB7E', '#93CC66');
    if (kind === 'yard') at(1120, 470, () => {                               // barn
      curve('M-92 0 V-84 L0 -142 L92 -84 V0 Z', '#D9534A'); curve('M-108 -76 L0 -150 L108 -76 L98 -60 L0 -128 L-98 -60 Z', '#9E3733'); rr(-34, -66, 68, 66, 3, '#FFF6EC'); line([[-28, -60], [28, -5]], '#D9534A', 7); line([[28, -60], [-28, -5]], '#D9534A', 7); rr(-34, -66, 68, 66, 3, null, '#FFF6EC', 7); ell(0, -96, 15, 15, '#FFF6EC'); ell(0, -96, 9, 9, '#7A2E2B');
    }, .92);
    if (kind === 'coop') { at(150, 512, () => { ell(0, 4, 150, 12, 'rgba(50,70,20,.18)'); rr(-104, -30, 14, 34, 3, '#8A5A33'); rr(86, -30, 14, 34, 3, '#8A5A33'); rr(-116, -150, 230, 124, 8, '#E9B872'); for (let i = 0; i < 5; i++) line([[-114, -128 + i * 24], [112, -128 + i * 24]], '#D49F55', 3); curve('M-142 -144 L0 -226 L142 -144 L128 -126 L0 -200 L-128 -126 Z', '#C2553F'); curve('M-34 -26 V-84 Q0 -122 34 -84 V-26 Z', '#5B3820'); poly([[-24, -26], [24, -26], [66, 4], [18, 4]], '#C98F52'); ell(74, -88, 20, 20, '#FFF1D6'); ell(74, -88, 13, 13, '#7FB6DB'); }, 1); at(1160, 520, () => { ell(0, 2, 104, 10, 'rgba(50,70,20,.18)'); rr(-96, -74, 192, 76, 20, '#F0C95C'); for (let i = 0; i < 9; i++) line([[-82 + i * 20, -64], [-88 + i * 21, -8]], '#D9AC3A', 3); line([[-94, -50], [94, -50]], '#B5762F', 5); line([[-94, -20], [94, -20]], '#B5762F', 5); }); }
    if (kind !== 'meadow') { for (const y of [500, 532]) { rr(-10, y, W + 20, 13, 5, '#FFFDF8'); g.fillStyle = 'rgba(160,120,80,.25)'; g.fillRect(0, y + 11, W, 3); } for (let x = 8; x < W; x += 76) { curve(`M${x} 566 V488 L${x + 14} 470 L${x + 28} 488 V566 Z`, '#FFFDF8'); curve(`M${x + 21} 566 V482 L${x + 28} 488 V566 Z`, '#EFDCC6'); } }
    const gr = c.createLinearGradient(0, 552, 0, H); gr.addColorStop(0, '#8CCB5E'); gr.addColorStop(1, '#69B046'); curve('M0 566 Q320 546 640 560 T1280 556 V720 H0 Z', gr);
    for (let i = 0; i < 60; i++) { const x = rnd(i) * W, y = 582 + rnd(i + 90) * 132, s = .6 + rnd(i + 40) * .6; at(x, y, () => { line([[-6, 0], [-9, -11]], '#5CA23C', 3); line([[0, 0], [0, -15]], '#5CA23C', 3); line([[6, 0], [9, -11]], '#5CA23C', 3); }, s); }
    for (let i = 0; i < 20; i++) { const x = rnd(i + 500) * W, y = 590 + rnd(i + 640) * 118; at(x, y, () => { for (let k = 0; k < 5; k++) ell(Math.cos(k * 1.257) * 6, Math.sin(k * 1.257) * 6, 4.6, 4.6, i % 3 ? '#fff' : '#FFD0E2'); ell(0, 0, 4, 4, GOLD); }, .8 + rnd(i) * .5); }
    const [b, bc] = mk(); bc.setTransform(1, 0, 0, 1, 0, 0); bc.filter = 'blur(9px)'; bc.drawImage(e, 0, 0); PLACE[kind] = [e, b];
  }
  g = keep;
}
function background(T, o, t) {
  const [land, soft] = PLACE[o.place || 'yard'], z = 1 + .018 * Math.min(1, t / 12), im = (c, a = 1) => { if (a > 0) { g.globalAlpha = a; g.drawImage(c, 0, 0, W, H); g.globalAlpha = 1; } };
  im(PLACE.sky); at(104, 96, () => { for (let i = 0; i < 12; i++) { g.rotate(TAU / 12); rr(56, -5, 22 + 5 * Math.sin(T * 3 + i * 2), 10, 5, '#FFD75A'); } }, 1, T * .12); ball(104, 96, 47, 47, '#FFD23F', 0, .8);
  for (const [bx, y, s, v] of [[270, 92, 1, 8], [760, 60, .72, 5], [1130, 142, .86, 10]]) at((bx + T * v) % (W + 280) - 140, y, () => { ell(0, 6, 72, 26, '#fff'); ell(-28, -12, 34, 30, '#fff'); ell(20, -18, 42, 37, '#fff'); ell(52, 0, 26, 22, '#fff'); }, s, 0, .92);
  g.save(); g.translate(W / 2, 560); g.scale(z, z); g.translate(-W / 2, -560); const f = o.focus ? prog(t, o.focus === true ? 0 : o.focus, .6) : 0; im(land); im(soft, f); if (f) { g.fillStyle = `rgba(255,255,255,${.16 * f})`; g.fillRect(-40, -40, W + 80, 600); } g.restore();
}
/* the other grades: their animals and their places */
Object.assign(SKIN, {
  penguin: { c: '#2F4A6B', d: '#1D3049', b: '#FFFFFF', hand: '#26405F' }, polar: { c: '#F4FAFF', d: '#C4DCEC', b: '#FFFFFF', hand: '#DCEBF5' },
  kangaroo: { c: '#D08A50', d: '#9A5C2C', b: '#F6DCBB', hand: '#A9683A' }, koala: { c: '#A3ACB8', d: '#6F7884', b: '#EEF1F5', hand: '#7F8894' },
  octopus: { c: '#A67BEA', d: '#7A4CC6', b: '#D8C4F8', hand: '#8E60DA' }, dolphin: { c: '#5DAEE0', d: '#3380B4', b: '#EAF6FF', hand: '#3F93C9' },
  monkey: { c: '#A56B3F', d: '#74462A', b: '#F0CDA4', hand: '#F0CDA4' }, parrot: { c: '#E8483F', d: '#B22B2B', b: '#FFD86B', hand: '#3D8BFF' },
  lion: { c: '#F3BC5B', d: '#B9651F', b: '#FFE9BC', hand: '#E0A03E' }, elephant: { c: '#9FB3C8', d: '#6E849C', b: '#CBD8E5', hand: '#8299B0' },
  raccoon: { c: '#98A0AE', d: '#474E5C', b: '#E3E7EE', hand: '#474E5C' }, owl: { c: '#A5794F', d: '#6E4B2C', b: '#F2DEC0', hand: '#85603B' },
  bee: { c: '#FFCC33', d: '#4A3420', b: '#FFE58F', hand: '#4A3420' }, ladybug: { c: '#E5484D', d: '#33262E', b: '#FF8E86', hand: '#33262E' },
  trex: { c: '#7DB84B', d: '#4C8A2B', b: '#EAF2B4', hand: '#4C8A2B' }, turtle: { c: '#6CC49A', d: '#35836A', b: '#F4E3A8', hand: '#4BA680' },
  ibex: { c: '#C09A70', d: '#7B5B3A', b: '#F5E7D3', hand: '#6B4D31' }, eagle: { c: '#7A5233', d: '#523420', b: '#A97B52', hand: '#5F3E26' },
  panda: { c: '#FFFFFF', d: '#2E2E38', b: '#FFFFFF', hand: '#2E2E38' }, tiger: { c: '#F59A3C', d: '#5A3314', b: '#FFF0DA', hand: '#FFF0DA' },
  swan: { c: '#FFFFFF', d: '#C9D4E6', b: '#F3F7FF', hand: '#E3EAF6' }, flamingo: { c: '#FF8FB1', d: '#D95784', b: '#FFC4D5', hand: '#F0719A' },
});
const BIRDS = new Set(['hen', 'duck', 'penguin', 'parrot', 'owl', 'eagle', 'swan', 'flamingo']);
const ears = (T, S, dx, y, r, inner, k = 1) => { for (const s of [-1, 1]) { ball(s * dx, y, r, r * k, S.c); ell(s * dx, y + 2, r * .58, r * .58 * k, inner); } };
const nose = (y, w, col = '#3B2340') => ball(0, y, w, w * .7, col);
Object.assign(FACE, {
  penguin(T, o) { ball(0, 0, 72, 68, '#2F4A6B'); ell(-22, 8, 33, 42, '#fff'); ell(22, 8, 33, 42, '#fff'); eyes(25, -6, 12, T, o); cheeks(42, 20); beak(0, 14, 18, o.open || 0, '#FFA62B'); curve('M-10 -64 Q-4 -88 8 -84 Q2 -74 12 -64 Z', '#2F4A6B'); },
  polar(T, o) { const S = SKIN.polar; ears(T, S, 58, -56, 24, '#F7C6CF'); ball(0, 0, 86, 78, S.c, 0, .7); eyes(33, -14, 13, T, o); cheeks(58, 16); ball(0, 30, 44, 32, '#fff', 0, .5); nose(16, 16); mouth(0, 38, 22, o.open || 0); },
  kangaroo(T, o) { const S = SKIN.kangaroo; for (const s of [-1, 1]) at(s * 38, -62, () => { ball(0, -34, 19, 48, S.c); ell(0, -30, 9, 34, '#F7C6A8'); }, 1, s * (.22 + Math.sin(T * 2.8 + s) * .05)); ball(0, -4, 70, 70, S.c); eyes(32, -18, 12.5, T, o); ball(0, 30, 42, 36, S.b, 0, .6); nose(14, 16); mouth(0, 38, 21, o.open || 0); cheeks(50, 12); },
  koala(T, o) { const S = SKIN.koala; for (const s of [-1, 1]) { ball(s * 78, -34, 40, 40, S.c); ell(s * 80, -30, 24, 25, '#F2D7DE'); } ball(0, 0, 80, 74, S.c); eyes(36, -14, 11.5, T, o); ball(0, 10, 19, 29, '#3A3444'); ell(-6, -4, 5, 8, 'rgba(255,255,255,.35)'); mouth(0, 45, 18, o.open || 0); cheeks(56, 22); },
  octopus(T, o) { const S = SKIN.octopus; ball(0, -22, 92, 96, S.c); ell(-44, -76, 10, 14, 'rgba(255,255,255,.35)', .6); ell(-62, -52, 6, 8, 'rgba(255,255,255,.3)'); eyes(34, -8, 16, T, o); cheeks(62, 20, 'rgba(255,110,170,.4)'); mouth(0, 24, 25, o.open || 0); },
  dolphin(T, o) { const S = SKIN.dolphin; curve('M-10 -66 Q6 -112 40 -104 Q18 -88 24 -62 Z', S.d); ball(0, 0, 80, 72, S.c); ell(0, 34, 58, 36, S.b); eyes(42, -8, 12, T, o); ball(0, 24, 46, 20, S.c); mouth(0, 32, 30, o.open || 0); cheeks(60, 18); },
  monkey(T, o) { const S = SKIN.monkey; ears(T, S, 80, -4, 27, '#F0CDA4'); ball(0, 0, 80, 76, S.c); ell(-24, -12, 34, 34, S.b); ell(24, -12, 34, 34, S.b); ball(0, 28, 56, 36, S.b, 0, .5); eyes(26, -12, 12.5, T, o); ell(-7, 16, 4, 5, S.d); ell(7, 16, 4, 5, S.d); mouth(0, 32, 27, o.open || 0); tuft2('#74462A'); },
  parrot(T, o) { ball(0, 0, 62, 60, '#E8483F'); for (const s of [-1, 1]) ell(s * 28, -6, 24, 26, '#fff'); for (const [a, c] of [[-.4, '#FFC531'], [0, '#2FAE66'], [.4, '#3D8BFF']]) at(0, -52, () => ball(0, -16, 8, 22, c), 1, a); eyes(27, -6, 11, T, o); beak(0, 12, 24, o.open || 0, '#4A4450'); },
  lion(T, o) { const S = SKIN.lion; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; ball(Math.cos(a) * 82, Math.sin(a) * 76 - 4, 32, 32, i % 2 ? '#C9752B' : '#B9651F'); } ears(T, S, 56, -58, 21, '#FFD9A8'); ball(0, 0, 76, 72, S.c); eyes(31, -14, 13, T, o); ball(-17, 30, 23, 18, S.b, 0, .4); ball(17, 30, 23, 18, S.b, 0, .4); nose(15, 16, '#7A3B1E'); mouth(0, 38, 22, o.open || 0); cheeks(52, 14); },
  elephant(T, o) { const S = SKIN.elephant; for (const s of [-1, 1]) at(s * 66, -8, () => { ball(s * 30, 0, 46, 56, S.c); ell(s * 32, 4, 30, 39, '#E9C2CE'); }, 1, s * Math.sin(T * 2) * .07); ball(0, 0, 72, 72, S.c); eyes(32, -16, 12, T, o); mouth(0, 42, 26, o.open || 0); limb(0, 8, 14 + Math.sin(T * 2) * 6, 78, 32, S.c, -.18); for (let i = 0; i < 3; i++) line([[-9 + i * 2, 26 + i * 14], [13 + i * 2, 24 + i * 14]], S.d, 3); cheeks(52, 12); },
  raccoon(T, o) { const S = SKIN.raccoon; for (const s of [-1, 1]) at(s * 52, -52, () => { curve('M-22 16 Q-8 -46 24 14 Z', S.d); curve('M-11 12 Q-4 -20 13 12 Z', '#E3E7EE'); }, 1, s * .35); ball(0, 0, 82, 72, S.c); ell(-36, -8, 34, 25, S.d, .35); ell(36, -8, 34, 25, S.d, -.35); ell(-34, -10, 18, 19, '#fff'); ell(34, -10, 18, 19, '#fff'); eyes(33, -9, 11, T, o); ball(0, 28, 38, 28, '#F3F5F9', 0, .5); nose(14, 13); mouth(0, 33, 20, o.open || 0); },
  owl(T, o) { const S = SKIN.owl; for (const s of [-1, 1]) at(s * 44, -48, () => curve('M-16 14 Q2 -34 22 8 Z', S.d), 1, s * .4); ball(0, 0, 72, 64, S.c); ball(-27, -6, 30, 30, S.b, 0, .5); ball(27, -6, 30, 30, S.b, 0, .5); eyes(26, -6, 15, T, o); beak(0, 14, 15, o.open || 0, '#F5A32A'); },
  bee(T, o) { for (const s of [-1, 1]) { line([[s * 18, -60], [s * 34, -96]], '#4A3420', 5); ball(s * 35, -99, 9, 9, '#4A3420'); } ball(0, 0, 74, 70, '#FFCC33'); eyes(29, -8, 14, T, o); cheeks(52, 16, 'rgba(255,100,60,.4)'); mouth(0, 24, 23, o.open || 0); },
  ladybug(T, o) { for (const s of [-1, 1]) { line([[s * 16, -56], [s * 30, -88]], '#33262E', 5); ball(s * 31, -91, 8, 8, '#33262E'); } ball(0, 0, 70, 64, '#33262E'); ell(0, 8, 54, 46, '#FFD9B8'); eyes(24, 0, 12, T, o); cheeks(40, 20); mouth(0, 26, 19, o.open || 0); },
  trex(T, o) { const S = SKIN.trex, op = o.open || 0; for (let i = 0; i < 4; i++) at(-34 + i * 23, -62 - Math.sin((i + .5) / 4 * 3.14) * 14, () => poly([[-11, 8], [11, 8], [0, -18]], S.d)); ball(0, -8, 82, 66, S.c); ball(0, 32 + op * 14, 62, 26 + op * 8, dark(S.c, .1)); if (op > .07) ell(0, 34 + op * 12, 54, 10 + op * 20, '#8E2B3E'); ball(0, 16, 74, 30, lite(S.c, .12)); eyes(36, -26, 14, T, o); ell(-16, 6, 5, 4, S.d); ell(16, 6, 5, 4, S.d); for (let i = -2; i <= 2; i++) poly([[i * 22 - 7, 42 - i * i * 1.6], [i * 22 + 7, 42 - i * i * 1.6], [i * 22, 54 - i * i * 1.6]], '#fff'); },
  turtle(T, o) { const S = SKIN.turtle; ball(0, 0, 70, 66, S.c); ell(-30, -40, 9, 6, S.d); ell(20, -48, 7, 5, S.d); ell(44, -28, 6, 5, S.d); eyes(29, -6, 14, T, o); cheeks(48, 18); mouth(0, 26, 26, o.open || 0); },
  ibex(T, o) { const S = SKIN.ibex; for (const s of [-1, 1]) { curve(`M${s * 18} -58 Q${s * 34} -136 ${s * 92} -118 Q${s * 58} -108 ${s * 44} -50 Z`, '#8D7258'); for (let i = 0; i < 4; i++) line([[s * (24 + i * 8), -70 - i * 13], [s * (44 + i * 5), -64 - i * 14]], '#6C5540', 4); at(s * 66, -24, () => ball(s * 12, 4, 25, 12, S.c), 1, s * .3); } ball(0, -6, 64, 72, S.c); eyes(33, -20, 12, T, o); ball(0, 34, 42, 32, S.b, 0, .5); ell(-12, 24, 4, 6, S.d); ell(12, 24, 4, 6, S.d); mouth(0, 40, 20, o.open || 0); curve('M-11 64 Q0 94 11 64 Z', S.d); },
  eagle(T, o) { ball(0, 0, 62, 58, '#FFFDF6'); for (const a of [-.5, 0, .5]) at(0, -48, () => ball(0, -10, 8, 18, '#FFFDF6'), 1, a); eyes(26, -8, 12, T, o); for (const s of [-1, 1]) line([[s * 12, -22], [s * 40, -32]], '#7A5233', 7); beak(0, 12, 22, o.open || 0, '#FFB52E'); },
  panda(T, o) { const S = SKIN.panda; for (const s of [-1, 1]) ball(s * 60, -58, 27, 27, S.d); ball(0, 0, 90, 80, '#fff', 0, .5); ell(-34, -8, 25, 30, S.d, .4); ell(34, -8, 25, 30, S.d, -.4); ell(-32, -10, 14, 15, '#fff'); ell(32, -10, 14, 15, '#fff'); eyes(32, -10, 9.5, T, o); cheeks(60, 26); nose(18, 14); mouth(0, 32, 21, o.open || 0); },
  tiger(T, o) { const S = SKIN.tiger; ears(T, S, 56, -56, 23, '#FFD3A0'); ball(0, 0, 84, 76, S.c); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) curve(`M${s * 82} ${-22 + i * 20} Q${s * 62} ${-16 + i * 18} ${s * 54} ${-14 + i * 17} Q${s * 64} ${-8 + i * 18} ${s * 80} ${-10 + i * 20} Z`, S.d); for (const x of [-16, 0, 16]) curve(`M${x - 5} -74 L${x} ${x ? -50 : -44} L${x + 5} -74 Z`, S.d); eyes(32, -14, 13, T, o); ball(-18, 30, 24, 19, S.b, 0, .4); ball(18, 30, 24, 19, S.b, 0, .4); nose(15, 14, '#C9586B'); mouth(0, 38, 22, o.open || 0); },
  swan(T, o) { ball(0, 0, 58, 56, '#fff', 0, .6); eyes(25, -8, 11.5, T, o); cheeks(42, 12); at(0, -54, () => { curve('M-26 6 L-30 -18 L-12 -4 L0 -26 L12 -4 L30 -18 L26 6 Z', GOLD); ell(0, -4, 4, 4, RED); }); ell(0, 8, 22, 9, '#33262E'); beak(0, 12, 20, o.open || 0, '#F58A2B'); },
  flamingo(T, o) { ball(0, 0, 56, 54, '#FF8FB1'); tuft2('#F0719A'); eyes(24, -8, 11, T, o); beak(0, 10, 22, o.open || 0, '#4A3A48'); ell(0, 6, 16, 7, '#FFD9E3'); cheeks(40, 12, 'rgba(230,40,100,.3)'); },
});
function tuft2(col) { for (const a of [-.4, .1, .5]) at(0, -56, () => ball(0, -14, 8, 20, col), 1, a); }
/* things on the body that make the animal: called by critter() before the arms */
const EXTRA = {
  bee(T, S) { for (const k of [-46, -72, -98]) { g.save(); g.beginPath(); g.ellipse(0, -68, 78, 66, 0, 0, TAU); g.clip(); g.fillStyle = S.d; g.fillRect(-90, k, 180, 13); g.restore(); } },
  ladybug(T, S) { ell(0, -56, 50, 44, S.b); for (const [x, y] of [[-52, -84], [52, -84], [-60, -50], [60, -50]]) ell(x, y, 11, 11, S.d); },
  tiger(T, S) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) curve(`M${s * 76} ${-90 + i * 19} L${s * 52} ${-82 + i * 18} L${s * 77} ${-78 + i * 19} Z`, S.d); },
  turtle(T, S) { ell(0, -56, 50, 44, S.b); for (let i = 0; i < 3; i++) line([[-40, -74 + i * 18], [40, -74 + i * 18]], '#DCC67E', 4); },
  octopus() { },
};
const BACK = {
  bee(T) { for (const s of [-1, 1]) at(s * 50, -104, () => ell(s * 34, -20, 44, 26, 'rgba(220,240,255,.8)', s * -.5), 1, s * Math.sin(T * 26) * .12); },
  turtle(T, S) { ball(0, -72, 98, 78, '#3F7F55'); for (const [x, y] of [[-78, -90], [78, -90], [-84, -56], [84, -56]]) ell(x, y, 13, 11, '#63A878'); },
  octopus(T, S) { for (let i = 0; i < 6; i++) { const x = -75 + i * 30, w = Math.sin(T * 3 + i) * 12; limb(x * .5, -50, x + w, -8, 27, i % 2 ? S.d : S.c, i < 3 ? .25 : -.25); } },
  kangaroo(T, S) { curve('M50 -50 Q130 -40 150 -6 Q90 -4 44 -14 Z', S.d); }, monkey(T, S) { curve('M60 -50 Q130 -40 118 -100 Q112 -122 96 -112', null, S.d, 13); }, lion(T, S) { at(66, -50, () => { curve('M0 0 Q44 0 46 -46', null, S.c, 12); ball(46, -52, 15, 18, S.d); }, 1, Math.sin(T * 2.6) * .15); },
  raccoon(T, S) { for (let i = 0; i < 5; i++) ball(70 + i * 13, -34 - i * 17, 20 - i, 20 - i, i % 2 ? S.d : S.c); }, tiger(T, S) { curve('M60 -46 Q124 -40 116 -104', null, S.c, 18); curve('M112 -80 Q117 -92 116 -104', null, S.d, 18); },
  trex(T, S) { curve('M36 -48 Q130 -34 158 -78 Q156 4 36 -6 Z', S.c); }, dolphin(T, S) { curve('M44 -30 Q104 -20 132 -50 Q130 -14 150 6 Q110 0 44 -4 Z', S.d); },
};
/* ---------- places: sky, hills and what stands on them ---------- */
const WORLD = {
  b: { sky: ['#8FC9F5', '#DDF1FF', '#F6FBFF'], h: [['#DCEEFB', '#C3E1F5'], ['#F2FAFF', '#DBEDF9']], gr: ['#FFFFFF', '#D3E9F7'], snow: 1, deco(c) { for (const [x, y, s] of [[120, 470, 1], [1130, 480, 1.2], [930, 452, .7], [330, 455, .7]]) at(x, y, () => { poly([[-90, 0], [-20, -130], [70, 0]], '#B9DDF2'); poly([[-20, -130], [70, 0], [4, 0]], '#8FC6E6'); poly([[-46, -82], [-20, -130], [10, -84], [-8, -70], [-26, -86]], '#fff'); }, s); } },
  c: { sky: ['#6FC3F0', '#FFE3B8', '#FFD08C'], h: [['#E9A262', '#D98645'], ['#E48B4C', '#CE6E33']], gr: ['#E9A45C', '#CC7A38'], tuft: '#A9622C', deco() { at(960, 476, () => curve('M-190 0 Q-180 -92 -90 -104 L80 -108 Q176 -96 190 0 Z', '#C2552F')); for (const [x, y, s] of [[110, 500, 1], [1200, 506, .85]]) at(x, y, () => { line([[0, 0], [4, -90]], '#8A5A38', 15); line([[2, -56], [34, -92]], '#8A5A38', 9); for (const [a, b, r] of [[0, -112, 40], [40, -108, 30], [-34, -100, 30]]) ball(a, b, r * 1.25, r * .7, '#8FA653'); }, s); } },
  d: { sky: ['#1E6FB8', '#2F9AD6', '#7FD3EC'], h: [['#2E86B8', '#22709F'], ['#4AA3C6', '#2F86AC']], gr: ['#F0DCA8', '#D9BD7C'], sea: 1, tuft: '#C7A864', deco() { for (const [x, c, s] of [[90, '#F2708F', 1], [190, '#FF9F55', .7], [1120, '#F2708F', .8], [1215, '#A67BEA', 1.1]]) at(x, 566, () => { for (const [a, l] of [[-.5, 80], [-.15, 118], [.2, 104], [.55, 76]]) limb(0, 0, Math.sin(a) * l, -Math.cos(a) * l, 20, c); }, s); for (const x of [300, 340, 990, 1030]) curve(`M${x} 566 q-22 -50 0 -96 q20 -44 0 -92`, null, '#2FA37A', 13); } },
  e: { sky: ['#8ADFC4', '#D8F5C8', '#F6FBD2'], h: [['#6FBF69', '#54A654'], ['#4FA455', '#3C8D47']], gr: ['#5FB052', '#3F8C3D'], deco() { for (const [x, s, d] of [[70, 1.15, 1], [1210, 1.2, -1], [250, .7, 1], [1040, .7, -1]]) at(x, 540, () => { curve('M-14 0 Q-4 -120 16 -220', null, '#8A5F35', 25); for (let i = 0; i < 6; i++) at(16, -222, () => curve('M0 0 Q60 -50 130 6 Q66 -14 0 14 Z', i % 2 ? '#3E9A48' : '#58B757'), 1, -2.6 + i * .95); }, s); } },
  f: { sky: ['#FFB36B', '#FFD998', '#FFF0C4'], h: [['#EBC46D', '#DDAE4E'], ['#E3B552', '#D19C38']], gr: ['#E2B653', '#C08F33'], tuft: '#A87A25', deco() { for (const [x, s] of [[130, 1.15], [1150, 1.25], [860, .6], [400, .55]]) at(x, 510, () => { curve('M0 0 Q-6 -70 -34 -120 M-2 -50 Q14 -90 42 -120', null, '#7C5230', 13); ball(-4, -136, 104, 26, '#7FA04A'); ball(-44, -124, 54, 18, '#8FB057'); }, s); } },
  g: { sky: ['#1B1C4B', '#37357F', '#6A5BB0'], h: [['#3B3A7D', '#2F2F69'], ['#2C4A5E', '#22394C']], gr: ['#2F6157', '#1F453F'], tuft: '#3F7F6E', night: 1, deco() { for (const [x, s] of [[60, 1.1], [180, .8], [1100, .8], [1220, 1.15], [320, .55], [960, .55]]) at(x, 530, () => { rr(-11, -40, 22, 44, 3, '#4A3A44'); for (let i = 0; i < 3; i++) poly([[-72 + i * 13, -34 - i * 52], [72 - i * 13, -34 - i * 52], [0, -130 - i * 48]], i % 2 ? '#2F7A64' : '#276A58'); }, s); } },
  h: { sky: ['#FFE07A', '#FFEFB0', '#FFF8DC'], h: [['#FFD25E', '#F6BC3B'], ['#C6DD78', '#A8C95A']], gr: ['#A9D06A', '#7FB244'], deco() { for (let r = 0; r < 4; r++) for (let k = 0; k < 15; k++) { const x = k * 92 + (r % 2) * 46, y = 60 + r * 80; g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + TAU / 12; g[i ? 'lineTo' : 'moveTo'](x + 49 * Math.cos(a), y + 49 * Math.sin(a)); } g.closePath(); g.strokeStyle = 'rgba(240,170,30,.28)'; g.lineWidth = 6; g.stroke(); } for (const [x, c, s] of [[80, PINK, 1.1], [190, '#fff', .8], [1120, '#A67BEA', .85], [1215, PINK, 1.15]]) at(x, 560, () => { line([[0, 0], [0, -100]], '#5CA23C', 9); for (let i = 0; i < 7; i++) ball(Math.cos(i * TAU / 7) * 25, -116 + Math.sin(i * TAU / 7) * 25, 17, 17, c); ball(0, -116, 17, 17, GOLD); }, s); } },
  i: { sky: ['#F7A07A', '#FFD3A6', '#FFEBCB'], h: [['#B7795A', '#A0644A'], ['#8FB25A', '#75994A']], gr: ['#86B150', '#5F8C38'], deco() { at(980, 470, () => { poly([[-190, 0], [-46, -210], [46, -210], [190, 0]], '#8C5648'); poly([[-46, -210], [46, -210], [22, -170], [4, -190], [-20, -160]], '#FF7A3D'); ball(-10, -248, 34, 25, '#D9C5BE'); ball(26, -274, 28, 22, '#E7D8D2'); }); for (const [x, s] of [[80, 1], [210, .7], [1215, 1]]) at(x, 540, () => { for (let i = 0; i < 7; i++) at(0, 0, () => curve('M-6 0 Q-14 -70 0 -122 Q14 -70 6 0 Z', i % 2 ? '#4F9A45' : '#67B255'), 1, -1.2 + i * .4); }, s); } },
  j: { sky: ['#7DBDF0', '#D5ECFB', '#F7F3E4'], h: [['#8FA6BE', '#A8BBCB'], ['#8FC282', '#74AC68']], gr: ['#86BE6C', '#619C4C'], deco() { for (const [x, y, s] of [[190, 480, 1.5], [1040, 484, 1.7], [620, 470, 1.1]]) at(x, y, () => { poly([[-130, 0], [0, -170], [130, 0]], '#8295AC'); poly([[0, -170], [130, 0], [24, 0]], '#6B7F98'); poly([[-35, -124], [0, -170], [38, -120], [14, -108], [-6, -122], [-20, -106]], '#fff'); }, s); } },
  k: { sky: ['#A5DDD0', '#DDF3E4', '#F5FAE6'], h: [['#A8D6A4', '#8CC48A'], ['#84BD74', '#6BA75C']], gr: ['#7DB866', '#5A9648'], deco() { for (const [x, t] of [[40, 0], [90, 1], [150, 0], [1130, 1], [1190, 0], [1245, 1], [240, 1], [1050, 0]]) { for (let i = 0; i < 9; i++) { rr(x - 10, 510 - i * 62 - t * 22, 20, 58, 7, i % 2 ? '#7FB24A' : '#6EA33E'); } for (const [a, b] of [[14, 330], [-14, 240], [14, 150]]) at(x, b, () => curve(`M0 0 Q${a * 2} -14 ${a * 4} 8 Q${a * 2} 6 0 0 Z`, '#5C9738')); } } },
  l: { sky: ['#7D8CE0', '#F3B6CF', '#FFE0C2'], h: [['#9A93D2', '#8780C2'], ['#7BA6C4', '#5F8DB0']], gr: ['#77B4D6', '#4A8AB8'], lake: 1, tuft: '#9CD0EA', deco() { for (const x of [50, 84, 120, 1160, 1196, 1236]) { line([[x, 570], [x + 6, 450]], '#5B8A5A', 6); ball(x + 6, 440, 8, 24, '#8A5A3A'); } } },
};
function paintWorld(kind) {
  const Z = WORLD[kind], q = g.createLinearGradient(0, 0, 0, 480); Z.sky.forEach((c, i) => q.addColorStop(i / 2, c)); g.fillStyle = q; g.fillRect(-900, -900, 3100, 2700);
  if (Z.night) { for (let i = 0; i < 70; i++) ell(rnd(i) * W, rnd(i + 99) * 380, 1 + rnd(i + 7) * 2, 1 + rnd(i + 7) * 2, '#fff'); ball(1120, 110, 48, 48, '#FFF3C4', 0, .5); ell(1142, 98, 42, 42, Z.sky[0]); } else if (!Z.sea) ball(1140, 100, 46, 46, '#FFE07A', 0, .6);
  if (Z.sea) for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(rnd(i) * W, rnd(i + 50) * 520, 4 + rnd(i + 20) * 9, 0, TAU); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2.5; g.stroke(); }
  else if (!Z.night) for (const [x, y, s] of [[270, 92, 1], [700, 60, .72], [930, 150, .7]]) at(x, y, () => { ell(0, 6, 72, 26, '#fff'); ell(-28, -12, 34, 30, '#fff'); ell(20, -18, 42, 37, '#fff'); }, s, 0, .85);
  const hill = (d, [a, b]) => { const gr = g.createLinearGradient(0, 330, 0, 600); gr.addColorStop(0, a); gr.addColorStop(1, b); curve(d, gr); };
  hill('M0 430 Q160 340 360 408 T760 400 Q960 330 1280 420 V720 H0 Z', Z.h[0]); hill('M0 476 Q240 418 520 470 T1000 462 Q1160 436 1280 474 V720 H0 Z', Z.h[1]); Z.deco();
  hill('M0 566 Q320 546 640 560 T1280 556 V1300 H0 Z', Z.gr); const col = Z.tuft || (Z.snow ? '#BBD9EB' : dark(Z.gr[1], .14)); for (let i = 0; i < 46; i++) at(rnd(i) * W, 588 + rnd(i + 90) * 126, () => { line([[-6, 0], [-9, -10]], col, 3); line([[0, 0], [0, -14]], col, 3); line([[6, 0], [9, -10]], col, 3); }, .6 + rnd(i + 40) * .6);
}

WORLD.a = { sky: ['#7CC9FF', '#CFECFF', '#FFF4DE'], h: [['#CBEBAE', '#B2DD8C'], ['#AADB7E', '#93CC66']], gr: ['#8CCB5E', '#69B046'], deco() { const c = g; tree(c, 84, 500, .85); tree(c, 200, 480, .6, 1); tree(c, 1210, 500, .8, 1); } };
/* pieces shared by the three videos */
const GY = 584;                                             // where animals stand, just above the subtitles
const hopTo = (x0, y0, x1, y1, p, h = 120) => [lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * h];
const active = (t, a, d = .45) => { const p = (t - a) / d; return p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0; };
// apples on a card in rows of five, first apple at the right
function appleCard(n, cx, cy, t, t0, o = {}) {
  const st = o.step ?? .06, gap = 54, rows = Math.ceil(n / 5), w = 5 * gap + 34, h = 3 * gap + 34, p = prog(t, t0 - .35, .4); if (p <= 0) return;
  pop(cx, cy, p, () => { if (o.glow) { g.save(); g.globalAlpha = o.glow; rr(-w / 2 - 9, -h / 2 - 9, w + 18, h + 18, 42, null, GOLD, 11); g.restore(); } shadowed(() => rr(-w / 2, -h / 2, w, h, 34, 'rgba(255,253,248,.96)')); });
  for (let i = 0; i < n; i++) { const r = Math.floor(i / 5), x = cx + (2 - i % 5) * gap, y = cy + (r - (rows - 1) / 2) * gap + 3; pop(x, y, prog(t, t0 + i * st, .35), () => apple(20), 1 + .22 * (o.pulse ? o.pulse(i) : 0)); }
}
// a teaching card of the last scene
function recapCard(x, y, w, h, p, col, fn) { pop(x, y, p, () => { shadowed(() => rr(-w / 2, -h / 2, w, h, 32, '#fffdf9')); rr(-w / 2, -h / 2, w, h, 32, null, col, 6); fn(); }); }
function chip(s, x, y, p, col) { pop(x, y, p, () => { g.font = F(36); const w = g.measureText(s).width + 52; shadowed(() => rr(-w / 2, -31, w, 62, 31, dark(col, .14)), 8, 4); rr(-w / 2, -31, w, 57, 29, col); txt(s, 0, -1, 36, '#fff'); }); }
function heart(x, y, s, p) { pop(x, y, p, () => { curve('M0 14 C-44 -14 -24 -48 0 -24 C24 -48 44 -14 0 14 Z', '#F2487A'); ell(-13, -20, 5, 7, 'rgba(255,255,255,.65)', .6); }, s); }
// two number tiles that are friends: they get faces, lean together and a heart pops up
function friendTiles(a, b, x, y, t, ta, tb, tf, size = 104) {
  const k = eIO(prog(t, tf, .5)), d = lerp(size * 1.0, size * .86, k), bob = k ? Math.abs(Math.sin((t - tf) * 5)) * 8 * (1 - prog(t, tf + 1.6, .5)) : 0;
  [[a, -d, ta, PINK], [b, d, tb, BLUE]].forEach(([n, dx, t0, col]) => tile(n, x + dx, y - bob, prog(t, t0, .4), col, size));
  sign('+', x, y, prog(t, tb - .15, .3), INK, size * .74); heart(x, y - size * .84, .9, prog(t, tf + .25, .5));
}
function credit(p) { if (p <= 0) return; g.save(); g.globalAlpha = .85 * p; txt('הקולות נוצרו במחשב · BlueTTS · LibriTTS-R (CC BY 4.0)', W / 2, 700, 15, '#fff', { w: 700, outline: 'rgba(40,80,20,.55)', ow: .22 }); g.restore(); }
function opening(name, t, bits) {
  bits.forEach(([kind, x, y, col], i) => { const p = prog(t, .5 + i * .12, .5); pop(x, y + Math.sin(t * 2 + i) * 9, p, () => kind(col), 1); });
  pop(W / 2, 150, prog(t, .25, .55), () => { g.font = F(86); const w = g.measureText(name).width + 110; shadowed(() => rr(-w / 2, -74, w, 148, 46, dark(PINK, .16)), 18, 9); rr(-w / 2, -74, w, 140, 44, PINK); rr(-w / 2 + 10, -66, w - 20, 44, 30, 'rgba(255,255,255,.17)'); txt(name, 0, -2, 86, '#fff'); });
  pop(W / 2, 252, prog(t, .75, .45), () => { g.font = F(30); const w = g.measureText('כיתה א׳ · החווה של פיגי').width + 50; shadowed(() => rr(-w / 2, -25, w, 50, 25, '#fff'), 8, 4); txt('כיתה א׳ · החווה של פיגי', 0, 1, 30, PINK); });
}

const OLD = { a_num() {
/* המספרים עד 20 */
const T2 = .86;                                              // scale of the two trays side by side
const twoSlot = (i, y = 232) => { const cx = i < 10 ? 916 : 364, [x, yy] = slot(i % 10, 0, 0); return [cx + x * T2, y + yy * T2]; };
const twoTrays = (t, a, b, y = 232, g1 = 0, g2 = 0) => { at(916, y, () => tray(0, 0, prog(t, a, .45), 'wood', g1), T2); at(364, y, () => tray(0, 0, prog(t, b, .45), 'wood', g2), T2); };

scene({
  seq: ['hello'], tail: .7, lead: 1.5, bg: { place: 'yard' },
  draw(t, c, T) {
    opening('המספרים עד 20', t, [1, 2, 3, 5, 10, 20].map((n, i) => [col => tile(n, 0, 0, 1, col, 78), [170, 1110, 92, 1190, 215, 1064][i], [250, 250, 390, 390, 520, 520][i], [BLUE, GREEN, GOLD, PINK, ORANGE, BLUE][i]]));
    const p = eOut(prog(t, .1, 1.2)); critter('pig', lerp(1500, 640, p), GY + 4, 1.22, T, { hop: p < .97, wave: p > .97, happy: t > c.e.hello });
    [[372, .9], [476, 1.15], [806, 1.3], [908, 1.05]].forEach(([x, a], i) => { const q = prog(t, a, .5); if (q > 0) at(...hopTo(x, 680, x, 540, q, 60), () => chick(42, T, { seed: i, cheer: t > c.w('hello', 3) && t < c.e.hello + .4 })); });
  },
  sfx: c => [[.25, 'chime'], [.1, 'step'], [.55, 'step'], [.95, 'step'], [.9, 'pop', 2], [1.05, 'pop', 4], [1.15, 'pop', 5], [1.3, 'pop', 7]],
});

const AX = i => 1096 - i * 152;
scene({
  seq: ['apples', .15, { id: 'count7', gap: .35 }, 'seven'], tail: .7, bg: { place: 'orchard' },
  draw(t, c, T) {
    title('כמה תפוחים יש?', prog(t, .2, .4));
    let who = -1; for (let i = 0; i < 7; i++) if (t >= c.n('count7', i) - .3) who = i;
    for (let i = 0; i < 7; i++) {
      const n = c.n('count7', i), q = prog(t, .35 + i * .11, .55), y = lerp(-90, 212, q < 1 ? 1 - Math.abs(Math.cos(q * Math.PI * 1.5)) * (1 - q) : 1), b = active(t, n, .5), all = active(t, c.w('seven', 5) + i * .06, .5);
      at(AX(i), y - 26 * b - 18 * all, () => apple(50), 1 + .16 * b); badge(i + 1, AX(i), 312, prog(t, n, .3), i === 6 && t > c.w('seven', 3) ? GREEN : PINK, i === 6 ? 32 + 9 * prog(t, c.w('seven', 1), .4) : 32);
    }
    const px = who < 0 ? AX(0) : lerp(AX(Math.max(0, who - 1)), AX(who), eIO(prog(t, c.n('count7', who) - .3, .34))), mv = who > 0 && t < c.n('count7', who) + .04;
    const x = clamp(px, 330, 1100), done = t > c.s.seven;
    critter('pig', x, GY, .98, T, { point: done && t < c.w('seven', 4) ? [AX(6), 312] : who >= 0 && !done ? [AX(who), 212] : t > c.w('apples', 4) && t < c.e.apples ? [AX(0), 212] : 0, hop: mv, cheer: t > c.w('seven', 5) });
    if (t > c.w('seven', 5)) { tile('7', 720, 455, prog(t, c.w('seven', 5), .45), GREEN, 118); pop(590, 458, prog(t, c.w('seven', 6), .4), () => apple(52)); }
  },
  sfx: c => [...Array.from({ length: 7 }, (_, i) => [.72 + i * .11, 'step']), ...Array.from({ length: 7 }, (_, i) => [c.n('count7', i), 'pop', i]), [c.w('seven', 5), 'chime']],
});

scene({
  seq: ['chicks', .25, { id: 'c10', gap: .3 }, 'ten'], tail: .8, bg: { place: 'yard', focus: .2 },
  draw(t, c, T) {
    title('מסגרת העשר', prog(t, .2, .4)); const full = t > c.s.ten; tray(660, 256, prog(t, .35, .5), 'wood', full ? .55 + .45 * Math.sin(t * 6) : 0);
    let k = 0;
    for (let i = 0; i < 10; i++) {
      const n = c.n('c10', i), p = prog(t, n - .38, .38); if (t >= n) k = i + 1; const [sx, sy] = slot(i, 660, 256), x0 = 420 + (i % 5) * 118, y0 = 552 + (i % 2) * 14;
      const [x, y] = hopTo(x0, y0, sx, sy + 3, eIO(p), 90), me = t >= n - .05 && t < n + .62;
      at(x, y - 10 * active(t, c.w('ten', 0) + i * .05, .4), () => chick(39, T, { seed: i, open: me ? talk('chick', T) : 0, flap: p > 0 && p < 1, cheer: full && t < c.w('ten', 2) + .6 }), prog(t, .5 + i * .06, .3));
    }
    if (k) at(196, 268, () => tile(k, 0, 0, 1, full ? GREEN : PINK, 150), 1 + .13 * active(t, c.n('c10', k - 1), .3));
    critter('pig', 1138, GY, 1.0, T, { point: t < c.w('chicks', 3) ? [900, 300] : 0, look: [-1, -.2], cheer: full && t < c.w('ten', 2) });
    chip('עֲשֶׂרֶת', 196, 402, prog(t, c.w('ten', 6), .4), GREEN); confetti(t - c.w('ten', 6), 660, 250);
  },
  sfx: c => [...Array.from({ length: 10 }, (_, i) => [c.n('c10', i), 'pop', i]), [c.w('ten', 6), 'win']],
});

scene({
  seq: ['after', { id: 'c13', gap: .3 }, { id: 'thirteen', gap: .5 }, { id: 'go20', gap: .15 }, { id: 'c20', gap: .3 }, 'twenty'], tail: .9, bg: { place: 'yard', focus: true },
  draw(t, c, T) {
    title('ומה אחרי 10?', prog(t, .1, .4)); const w13 = i => c.w('thirteen', i), end = t > c.s.twenty, gl = end ? .55 + .45 * Math.sin(t * 6) : 0;
    twoTrays(t, -1, .5, 232, Math.max(gl, active(t, w13(3), 1.1)), Math.max(gl, active(t, w13(4), 1.2)));
    let k = 10;
    for (let i = 0; i < 20; i++) {
      const n = i < 10 ? -9 : i < 13 ? c.n('c13', i - 10) : c.n('c20', i - 13); if (t >= n) k = i + 1; const p = prog(t, n - .36, .36); if (p <= 0) continue;
      const [sx, sy] = twoSlot(i), [x, y] = hopTo(-60, 520, sx, sy + 3, eIO(p), 110), me = i > 9 && t >= n - .05 && t < n + .72;
      at(x, y - 10 * (end ? active(t, c.s.twenty + (i % 10) * .05, .45) : 0), () => chick(33.5, T, { seed: i, open: me ? talk('chick', T) : 0, flap: p < 1, cheer: end }));
    }
    const eq = t > w13(0) - .1 && t < c.s.go20 + .1;
    if (eq) at(600, 478, () => sum([['13', w13(0), GREEN], ['=', w13(2), INK, 1], ['10', w13(3), PINK], ['+', w13(4), INK, 1], ['3', w13(5), BLUE]], t, 0, 0, 104), 1 - prog(t, c.s.go20 - .15, .25));
    else if (k > 10) at(600, 470, () => tile(k, 0, 0, 1, end ? GREEN : k < 14 ? BLUE : ORANGE, 136), 1 + .13 * active(t, k < 14 ? c.n('c13', k - 11) : c.n('c20', k - 14), .3));
    chip('שתי עשרות', 392, 474, prog(t, c.w('twenty', 2), .4), GREEN);
    critter('pig', 1128, GY, .86, T, { point: t > c.w('after', 4) && t < c.e.after + .3 ? [600, 300] : 0, look: [-1, -.4], cheer: end || (t > c.s.go20 && t < c.e.go20 + .3) }); confetti(t - c.w('twenty', 2), 640, 260);
  },
  sfx: c => [[.5, 'whoosh'], ...[0, 1, 2].map(i => [c.n('c13', i), 'pop', i + 5]), [c.w('thirteen', 0), 'pop', 2], [c.w('thirteen', 3), 'pop', 4], [c.w('thirteen', 5), 'chime'], ...Array.from({ length: 7 }, (_, i) => [c.n('c20', i), 'pop', i + 7]), [c.w('twenty', 2), 'win']],
});

function pond(x, y, w, T) { const G = g.createLinearGradient(0, y - 40, 0, y + 46); G.addColorStop(0, '#9FE0F2'); G.addColorStop(1, '#4DB4DC'); ell(x, y + 6, w + 12, 50, '#7DB552'); ell(x, y, w, 44, G); for (let i = 0; i < 4; i++) { const k = (T * .35 + i / 4) % 1; g.beginPath(); g.ellipse(x, y, w * (.3 + .6 * k), 40 * (.3 + .6 * k), 0, 0, TAU); g.strokeStyle = `rgba(255,255,255,${.55 * (1 - k)})`; g.lineWidth = 3.5; g.stroke(); } }
scene({
  seq: ['croc1', 'croc2'], tail: .5, lead: 1.1, bg: { place: 'meadow' },
  draw(t, c, T) {
    pond(640, 560, 300, T); const p = eBack(prog(t, .35, .7));
    g.save(); g.beginPath(); g.rect(0, 0, W, 566); g.clip(); critter('croc', 640, lerp(880, 590, p), 1.42, T, { cheer: t > c.w('croc1', 2) && t < c.e.croc1 + .2, look: t < c.s.croc1 ? [0, 0] : 0, open: Math.max(talk('croc', T), t > c.w('croc2', 3) && t < c.w('croc2', 3) + .75 ? .9 : 0) }); g.restore();
    critter('pig', 1090, GY, .92, T, { look: [-1, 0], cheer: t > .5 && t < 1.5 }); at(196, 520, () => chick(46, T, { seed: 3, cheer: t > .5 && t < 1.6 })); at(300, 545, () => chick(40, T, { seed: 5, cheer: t > .5 && t < 1.6 }));
    title('התנין הרעב', prog(t, .2, .4), 58, '#2E9E4F');
  },
  sfx: c => [[.35, 'whoosh'], [.5, 'boing']],
});

// front view while he thinks, side view once he has decided
function hungry(t, T, turn, dir, x, o) {
  const q = prog(t, turn, .34), sq = q < .5 ? 1 - q * 2 : 0, sd = q > .5 ? q * 2 - 1 : 0;
  if (sq > 0) at(640, 440, () => { g.scale(sq, 1); critter('croc', 0, 0, 1.12, T, { look: [Math.sin(t * 2.2) * 1.6, 0] }); });
  if (sd > 0) { const op = Math.max(o.hold && t > o.hold ? .92 : .55 + .37 * talk('croc', T), 0); g.save(); g.translate(x, 0); g.scale(sd, 1); crocSide(0, 316, .84, dir, op, T, { happy: o.happy }); g.restore(); return op; } return 0;
}
scene({
  seq: ['sides', { id: 'croc3', gap: .5 }, 'sign'], tail: 1.1, bg: { place: 'meadow', focus: true },
  draw(t, c, T) {
    title('מי גדול יותר?', prog(t, .1, .4)); const s = c.s.sign, op = hungry(t, T, c.s.croc3 - .25, 1, 680, { hold: s - .3, happy: t > s });
    appleCard(4, 190, 250, t, c.w('sides', 2)); appleCard(9, 1090, 250, t, c.w('sides', 7) - .2, { step: .05, glow: t > c.s.croc3 && t < s ? .6 + .4 * Math.sin(t * 7) : 0 });
    if (op) mouthSign(680, 316, .84, 1, op, prog(t, s + .1, .5));
    const fly = (n, col, x0, ta, tb, x1) => { const p = eIO(prog(t, tb - .35, .5)); at(lerp(x0, x1, p), lerp(408, 505, p), () => tile(n, 0, 0, prog(t, ta, .4), col, lerp(92, 116, p))); };
    fly('4', BLUE, 190, c.w('sides', 2), c.w('sign', 4), 520); fly('9', GREEN, 1090, c.w('sides', 7), c.w('sign', 6), 760); sign('<', 640, 505, prog(t, c.w('sign', 5) - .1, .4), ORANGE, 120);
  },
  sfx: c => [[c.w('sides', 2), 'pop', 2], [c.w('sides', 7), 'pop', 5], [c.s.croc3 - .25, 'whoosh'], [c.s.croc3 + .5, 'chomp'], [c.s.sign + .1, 'chime'], [c.w('sign', 4), 'pop', 3], [c.w('sign', 5), 'pop', 5], [c.w('sign', 6), 'pop', 7]],
});

scene({
  seq: ['quiz', { mark: 'go' }, 5.2, { mark: 'ans' }, 'quizA'], tail: .8, bg: { place: 'yard', focus: true },
  draw(t, c, T) {
    title('תורכם!', prog(t, .1, .4), 58, ORANGE); const A = c.m.ans, w = i => c.w('quizA', i), ok = t > A; twoTrays(t, .2, .3, 232, Math.max(active(t, c.w('quiz', 6), 1.6), ok ? active(t, w(0), 1) : 0), ok ? active(t, w(1), 1.1) : 0);
    for (let i = 0; i < 15; i++) { const [x, y] = twoSlot(i), n = c.w('quiz', 2) + (i % 10) * .04; at(x, y + 3 - 12 * (ok ? active(t, w(5) + (i % 10) * .05, .45) : 0), () => chick(33.5, T, { seed: i, cheer: t > w(5) }), eBack(prog(t, n, .3))); }
    if (!ok) pop(600, 474, prog(t, c.m.go - .2, .4), () => tile('?', 0, 0, 1, ORANGE, 136), 1 + .05 * Math.sin(t * 6));
    else sum([['10', w(0), PINK], ['+', w(1), INK, 1], ['5', w(2), BLUE], ['=', w(4), INK, 1], ['15', w(5), GREEN]], t, 590, 478, 106);
    countdown(t, c.m.go, 5, 176, 474); critter('pig', 1128, GY, .86, T, { point: t > c.w('quiz', 5) && t < c.m.go ? [980, 340] : 0, look: [-1, -.4], cheer: t > w(5), happy: t > w(5) }); confetti(t - w(5), 640, 260);
  },
  sfx: c => [[c.w('quiz', 2), 'pop', 4], ...[0, 1, 2, 3, 4].map(i => [c.m.go + i, 'tick']), [c.m.ans, 'chime'], [c.w('quizA', 5), 'win']],
});

scene({
  seq: ['quiz2', { mark: 'go' }, 4.2, { mark: 'ans' }, 'quiz2A'], tail: 1, bg: { place: 'meadow', focus: true },
  draw(t, c, T) {
    title('מה התנין יאכל?', prog(t, .1, .4), 58, ORANGE); const A = c.m.ans, w = i => c.w('quiz2A', i), op = hungry(t, T, A - .2, -1, 600, { happy: t > w(7), hold: w(7) });
    appleCard(12, 190, 250, t, c.w('quiz2', 6), { step: .03, glow: t > A ? .6 + .4 * Math.sin(t * 7) : 0, pulse: i => t > A ? (i < 10 ? active(t, w(4) + (i % 5) * .03, .5) : active(t, w(5), .6)) : 0 }); appleCard(8, 1090, 250, t, c.w('quiz2', 4), { step: .03 });
    if (op) mouthSign(600, 316, .84, -1, op, prog(t, w(2), .4)); const k = eIO(prog(t, w(2) - .1, .5));
    at(lerp(190, 510, k), lerp(408, 505, k), () => tile('12', 0, 0, prog(t, c.w('quiz2', 6), .4), GREEN, lerp(92, 116, k))); at(lerp(1090, 770, k), lerp(408, 505, k), () => tile('8', 0, 0, prog(t, c.w('quiz2', 4), .4), BLUE, lerp(92, 116, k))); sign('>', 648, 505, prog(t, w(2) + .3, .4), ORANGE, 120);
    countdown(t, c.m.go, 4, 640, 520); confetti(t - w(7), 640, 260);
  },
  sfx: c => [[c.w('quiz2', 4), 'pop', 3], [c.w('quiz2', 6), 'pop', 6], ...[0, 1, 2, 3].map(i => [c.m.go + i, 'tick']), [c.m.ans - .2, 'whoosh'], [c.m.ans + .2, 'chomp'], [c.w('quiz2A', 7), 'win']],
});

scene({
  seq: ['recap', 'recap1', 'recap2', { id: 'recap3', gap: .4 }, 'bye'], tail: 1.5, bg: { place: 'yard' },
  draw(t, c, T) {
    title('מה למדנו?', prog(t, .1, .4)); const by = t > c.s.bye;
    recapCard(1050, 210, 350, 190, prog(t, c.s.recap1, .45), COLOR.pig, () => [0, 1, 2].forEach(i => { at((1 - i) * 100, -20, () => apple(32)); badge(i + 1, (1 - i) * 100, 50, 1, PINK, 23); }));
    recapCard(640, 210, 400, 190, prog(t, c.s.recap2, .45), COLOR.chick, () => sum([['13', -9, GREEN], ['=', -9, INK, 1], ['10', -9, PINK], ['+', -9, INK, 1], ['3', -9, BLUE]], 9, 0, 4, 68));
    recapCard(230, 210, 350, 190, prog(t, c.s.recap3, .45), COLOR.croc, () => { crocSide(6, 4, .5, 1, .9, T, { happy: 1 }); mouthSign(6, 4, .5, 1, .9, 1); });
    critter('pig', 1050, GY, .98, T, { cheer: by, happy: by, hop: by }); at(640, 494, () => { ell(0, 90, 74, 12, 'rgba(50,60,20,.2)'); at(0, by ? -Math.abs(Math.sin(T * 6.5 + 1)) * 26 : 0, () => chick(82, T, { open: talk('chick', T), cheer: by || (t > c.s.recap2 && t < c.e.recap2), happy: by })); }); critter('croc', 230, GY, .98, T, { cheer: by, happy: by, hop: by });
    confetti(t - c.s.bye - .2); confetti(t - c.s.bye - 1.5, 300, 240); credit(prog(t, c.s.bye, .5));
  },
  sfx: c => [[c.s.recap1, 'pop', 2], [c.s.recap2, 'pop', 4], [c.s.recap3, 'pop', 6], [c.s.bye + .2, 'win']],
});

},
a_add10() {
/* חיבור וחיסור עד 10 */
const SIGN = (s, col) => () => { ball(0, 0, 44, 44, col); txt(s, 0, 2, 66, '#fff', { ltr: 1 }); };
scene({
  seq: ['hello', 'hen0'], tail: .6, lead: 1.4, bg: { place: 'coop' },
  draw(t, c, T) {
    opening('חיבור וחיסור עד 10', t, [[SIGN('+', GREEN), 640, 372], [SIGN('−', RED), 640, 486], [() => egg('#FFF1D6', 40), 1170, 392], [() => egg('#F0C391', 40), 104, 392]].map(([f, x, y]) => [f, x, y]));
    const p = eOut(prog(t, .1, 1.1)), q = eOut(prog(t, c.w('hello', 3) - .5, .9)); critter('pig', lerp(1500, 880, p), GY + 4, 1.2, T, { hop: p < .97, wave: p > .97 && t < c.w('hello', 3), point: t > c.w('hello', 4) && t < c.e.hello + .2 ? [500, 420] : 0 });
    critter('hen', lerp(-220, 400, q), GY + 4, 1.2, T, { hop: q > 0 && q < .97, cheer: t > c.s.hen0 && t < c.w('hen0', 3) });
  },
  sfx: c => [[.25, 'chime'], [.2, 'step'], [.6, 'step'], [c.w('hello', 3) - .4, 'boing'], [c.w('hen0', 5), 'pop', 4], [c.w('hen0', 6), 'pop', 1]],
});
const straw = (x, y, w) => { for (const k of [-1, 1]) { line([[x + k * w * .66, y + 16], [x + k * w * .74, 566]], '#A8713C', 20); line([[x + k * w * .66, y + 16], [x + k * w * .74, 562]], '#C78D50', 12); } ell(x, y + 6, w + 16, 34, 'rgba(120,80,20,.18)'); ball(x, y, w, 30, '#EBC665'); for (let i = 0; i < 26; i++) { const a = x - w + 24 + (i / 25) * (2 * w - 48); line([[a, y - 8 + rnd(i) * 16], [a + 22 * (rnd(i + 9) - .5), y - 18 + rnd(i + 4) * 14]], i % 2 ? '#D8AC43' : '#F7DC8B', 4); } };

scene({
  seq: ['lay3', 'add', 'on', { id: 'eq5', gap: .3 }], tail: .9, bg: { place: 'coop', focus: .3 },
  draw(t, c, T) {
    title('חיבור', prog(t, .2, .4), 58, GREEN); straw(620, 330, 420); const j = eIO(prog(t, c.w('add', 2) - .1, .6)), w = i => c.w('on', i);
    const X = i => i < 3 ? 940 - i * 112 - 60 * j : 420 - (i - 3) * 112 + 124 * j, tm = i => i < 3 ? c.w('lay3', 1) + i * .28 : c.w('lay3', 4) + (i - 3) * .3;
    for (let i = 0; i < 5; i++) { const b = i < 3 ? active(t, w(1), .5) : active(t, w(2 + i), .5); at(X(i), 272 - 22 * b, () => egg(i < 3 ? '#FFF3DD' : '#F0C391', 50), eBack(prog(t, tm(i), .4)) * (1 + .1 * b)); }
    if (t > w(1)) { badge(3, X(2), 372, prog(t, w(1), .3), PINK, 32); badge(4, X(3), 372, prog(t, w(5), .3), BLUE, 32); badge(5, X(4), 372, prog(t, w(6), .3), GREEN, 38); }
    sign('+', 560, 270, prog(t, c.w('lay3', 4) - .1, .3) * (1 - j), GREEN, 96); const e = i => c.w('eq5', i);
    sum([['3', e(0), PINK], ['+', e(1), INK, 1], ['2', e(2), BLUE], ['=', e(3), INK, 1], ['5', e(4), GREEN]], t, 640, 488, 108);
    critter('hen', 1130, GY, 1.0, T, { point: t < c.e.lay3 ? [900, 280] : 0 }); critter('pig', 150, GY, .98, T, { point: t > w(1) && t < c.e.on ? [X(t > w(5) ? 4 : 2), 330] : 0, cheer: t > e(4) });
  },
  sfx: c => [...[0, 1, 2].map(i => [c.w('lay3', 1) + i * .28, 'pop', i]), ...[0, 1].map(i => [c.w('lay3', 4) + i * .3, 'pop', i + 3]), [c.w('add', 2) - .1, 'whoosh'], [c.w('on', 1), 'pop', 2], [c.w('on', 5), 'pop', 3], [c.w('on', 6), 'pop', 4], [c.w('eq5', 4), 'chime']],
});

const shell = (k, col = '#FFF3DD') => { g.beginPath(); k ? g.rect(-70, -90, 140, 92) : g.rect(-70, 0, 140, 90); g.clip(); egg(col, 50); line([[-60, 0], [-36, -10], [-18, 8], [2, -9], [22, 8], [40, -8], [60, 2]], '#D9B98A', 4); };
scene({
  seq: ['six', { id: 'hatch', gap: .3 }, 'sub', 'back', 'eq4'], tail: .9, bg: { place: 'coop', focus: .3 },
  draw(t, c, T) {
    title('חיסור', prog(t, .2, .4), 58, RED); straw(640, 330, 470); const X = i => 1000 - i * 144, H = c.s.hatch - .1, go = c.w('sub', 5) - .1, b = i => c.w('back', i);
    for (let i = 0; i < 6; i++) {
      const out = i > 3, born = out && t > H, a = eBack(prog(t, .5 + i * .12, .4));
      if (out && t > go) { g.save(); g.setLineDash([12, 10]); g.beginPath(); g.ellipse(X(i), 272, 48, 56, 0, 0, TAU); g.strokeStyle = 'rgba(170,110,40,.75)'; g.lineWidth = 5; g.stroke(); g.restore(); const k = prog(t, b(i === 5 ? 4 : 5) - .05, .3); if (k > 0) { line([[X(i) - 34 * k, 272 - 38 * k], [X(i) + 34 * k, 272 + 38 * k]], RED, 11); line([[X(i) + 34 * k, 272 - 38 * k], [X(i) - 34 * k, 272 + 38 * k]], RED, 11); } }
      if (!out || !born) at(X(i), 272, () => egg('#FFF3DD', 50), a, out && t > c.w('six', 4) ? Math.sin(t * 34) * .1 : 0);
      if (born) {
        const u = t - H, m = prog(t, go + (5 - i) * .35, 2.3), x = X(i) - m * 760, y = 262 + (m > 0 ? 190 * eOut(prog(t, go + (5 - i) * .35, .5)) - Math.abs(Math.sin(t * 9 + i)) * 30 : -Math.sin(clamp(u / .5) * Math.PI) * 50);
        if (t < go) at(X(i), 272, () => shell(0)); if (x > -80) at(x, y, () => chick(46, T, { seed: i, open: talk('chick', T), cheer: u > .2 && t < go, flap: m > 0 }), eBack(clamp(u / .35)));
        if (u < .8) at(X(i) + (i % 2 ? 1 : -1) * 90 * u, 272 - 150 * u + 260 * u * u, () => shell(1), 1, (i % 2 ? 1 : -1) * u * 3, clamp((.8 - u) * 3));
      }
    }
    const e = i => c.w('eq4', i), n = t > b(5) ? 4 : t > b(4) ? 5 : 6;
    if (t > b(1) && t < c.s.eq4) at(640, 474, () => tile(n, 0, 0, 1, n === 4 ? GREEN : n === 5 ? ORANGE : PINK, 122), 1 + .14 * active(t, n === 4 ? b(5) : n === 5 ? b(4) : b(1), .3));
    sum([['6', e(0), PINK], ['−', e(1), INK, 1], ['2', e(2), RED], ['=', e(3), INK, 1], ['4', e(4), GREEN]], t, 640, 488, 108);
    critter('hen', 1150, GY, .98, T, { look: t > c.w('six', 4) ? [-1, -.2] : 0, wave: 0, cheer: t > c.w('hatch', 1) && t < c.e.hatch + .5 }); critter('pig', 140, GY, .94, T, { cheer: t > e(4), point: t > b(1) && t < b(5) + .3 ? [330, 300] : 0 });
  },
  sfx: c => [...Array.from({ length: 6 }, (_, i) => [.5 + i * .12, 'pop', i]), [c.w('six', 4), 'crack'], [c.s.hatch - .1, 'crack'], [c.s.hatch, 'pop', 9], [c.w('sub', 5), 'boing'], [c.w('sub', 5) + .4, 'boing'], [c.w('back', 1), 'pop', 5], [c.w('back', 4), 'pop', 4], [c.w('back', 5), 'pop', 3], [c.w('eq4', 4), 'chime']],
});

// a carton with k eggs; the missing ones appear at the given moments
function carton(k, t, t0, miss, wait, glow) {
  tray(640, 250, prog(t, .2, .45), 'carton', glow || 0);
  for (let i = 0; i < 10; i++) { const [x, y] = slot(i, 640, 250); if (i < k) at(x, y + 2, () => egg('#FFF3DD', 38), eBack(prog(t, t0 + i * .07, .35))); else { const a = miss[i - k]; if (a !== undefined && t >= a) at(x, y + 2, () => egg('#7CC4FF', 38), eBack(prog(t, a, .35))); else if (t > wait) txt('?', x, y + 4, 54 + 5 * Math.sin(t * 6), '#8FB4D9', { ltr: 1 }); } }
}
scene({
  seq: ['tray', 'miss2', 'fr82'], tail: .9, bg: { place: 'coop', focus: .1 },
  draw(t, c, T) {
    title('חברים של 10', prog(t, .2, .4), 58, BLUE); const f = i => c.w('fr82', i); carton(8, t, c.w('tray', 6), [c.w('miss2', 0), c.w('miss2', 1)], c.w('tray', 9), active(t, f(5), 1.4));
    friendTiles('8', '2', 560, 488, t, f(0), f(1), f(3), 112); sign('=', 742, 488, prog(t, f(4), .35)); tile('10', 856, 488, prog(t, f(5), .4), GREEN, 112);
    critter('hen', 1130, GY, 1.0, T, { point: t > c.w('tray', 8) && t < c.e.tray ? [800, 320] : 0 }); critter('pig', 158, GY, .98, T, { point: t > c.s.miss2 && t < c.e.miss2 ? [470, 320] : 0, cheer: t > f(5) });
  },
  sfx: c => [[c.w('tray', 6), 'whoosh'], [c.w('miss2', 0), 'pop', 0], [c.w('miss2', 1), 'pop', 1], [c.w('fr82', 3), 'pop', 6], [c.w('fr82', 5), 'chime']],
});
scene({
  seq: ['have6', 'miss4'], tail: .9, bg: { place: 'coop', focus: true },
  draw(t, c, T) {
    title('חברים של 10', 1, 58, BLUE); const f = i => c.w('miss4', i); carton(6, t, .5, [0, 1, 2, 3].map(f), c.w('have6', 4), active(t, f(10), 1.4));
    friendTiles('6', '4', 560, 488, t, f(4), f(5), f(8), 112); sign('=', 742, 488, prog(t, f(9), .35)); tile('10', 856, 488, prog(t, f(10), .4), GREEN, 112);
    critter('hen', 1130, GY, 1.0, T, {}); critter('pig', 158, GY, .98, T, { point: t > f(0) && t < f(4) ? [440, 320] : 0, cheer: t > f(10) });
  },
  sfx: c => [[.5, 'whoosh'], ...[0, 1, 2, 3].map(i => [c.w('miss4', i), 'pop', i]), [c.w('miss4', 8), 'pop', 6], [c.w('miss4', 10), 'chime']],
});

const PAIR = ['p19', 'p28', 'p37', 'p46', 'p55'];
scene({
  seq: ['all', ...PAIR.map(id => ({ id, gap: .42 }))], tail: 1, bg: { place: 'coop', focus: true },
  draw(t, c, T) {
    title('כל החברים של 10', prog(t, .1, .4), 58, BLUE); panel(300, 112, 690, 466, prog(t, .3, .4));
    PAIR.forEach((id, r) => {
      const a = r + 1, y = 164 + r * 88, s = c.s[id], k = eOut(prog(t, s, .4)), m = eOut(prog(t, c.w(id, 1) - .05, .4)); if (k <= 0) return; const up = 5 * active(t, c.e[id], .4);
      for (let i = 0; i < 10; i++) { const mine = i < a, q = mine ? k : m; if (q <= 0) continue; const x = 536 + i * 45 + (mine ? -220 : 220) * (1 - q); g.save(); g.globalAlpha = q; rr(x - 19, y - 29 - up, 38, 58, 11, dark(mine ? PINK : BLUE, .16)); rr(x - 19, y - 29 - up, 38, 53, 11, mine ? PINK : BLUE); ell(x - 6, y - 16 - up, 3.6, 3.6, '#fff'); ell(x + 7, y - 16 - up, 3.6, 3.6, '#fff'); g.restore(); }
      tile(10 - a, 470, y, prog(t, c.w(id, 1) - .05, .35), BLUE, 62); sign('+', 414, y, prog(t, c.w(id, 1) - .2, .3), INK, 46); tile(a, 358, y, prog(t, s, .35), PINK, 62);
    });
    critter('pig', 1130, GY, .98, T, { cheer: t > c.w('p55', 1) }); critter('hen', 146, GY, .98, T, { cheer: t > c.w('p55', 1) });
  },
  sfx: c => [...PAIR.flatMap((id, i) => [[c.s[id], 'pop', i], [c.w(id, 1), 'pop', i + 4]]), [c.e.p55 + .1, 'chime']],
});

scene({
  seq: ['quiz', { mark: 'go' }, 5.2, { mark: 'ans' }, 'quizA'], tail: .8, bg: { place: 'coop', focus: true },
  draw(t, c, T) {
    title('תורכם!', prog(t, .1, .4), 58, ORANGE); const A = c.m.ans, f = i => c.w('quizA', i), ok = t > A; carton(7, t, c.w('quiz', 2), [0, 1, 2].map(i => A + .1 + i * .24), c.w('quiz', 6), active(t, f(5), 1.4));
    const n = -9, q = c.w('quiz', 4); sum([['7', q, PINK], ['+', q + .1, INK, 1], [ok ? '3' : '?', q + .2, ok ? BLUE : ORANGE], ['=', q + .3, INK, 1], ['10', q + .4, GREEN]], t, 640, 488, 108);
    countdown(t, c.m.go, 5, 176, 236); critter('hen', 1130, GY, 1.0, T, { cheer: t > f(6), happy: t > f(6) }); critter('pig', 150, GY, .98, T, { cheer: t > f(6), happy: t > f(6) }); confetti(t - f(5), 640, 250);
  },
  sfx: c => [[c.w('quiz', 2), 'whoosh'], ...[0, 1, 2, 3, 4].map(i => [c.m.go + i, 'tick']), ...[0, 1, 2].map(i => [c.m.ans + .1 + i * .24, 'pop', i]), [c.w('quizA', 5), 'win']],
});

scene({
  seq: ['quiz2', { mark: 'go' }, 4.2, { mark: 'ans' }, { id: 'quiz2B', gap: .3 }, 'quiz2A'], tail: 1, bg: { place: 'yard', focus: true },
  draw(t, c, T) {
    title('עוד חידה!', prog(t, .1, .4), 58, ORANGE); const J = c.w('quiz2', 6), A = c.m.ans, f = i => c.w('quiz2A', i), X = i => 940 - i * 150;
    for (const y of [330, 384]) { shadowed(() => rr(250, y, 780, 24, 9, '#FFFDF6'), 8, 4); } for (const x of [300, 470, 640, 810, 980]) shadowed(() => rr(x - 15, 318, 30, 118, 8, '#FFFDF6'), 8, 4);
    for (let i = 0; i < 5; i++) {
      const u = t - J, off = i === 4 && u > 0; if (!off) at(X(i), 282 - 14 * active(t, c.w('quiz2', 3) + i * .1, .4), () => chick(46, T, { seed: i, open: t > A ? talk('chick', T) : 0, cheer: t > A && t < c.e.quiz2B + .3 }), eBack(prog(t, .5 + i * .1, .35)));
      else { const p = clamp(u / .6), [x, y] = hopTo(X(4), 282, 190, 470, p, 110), m = Math.max(0, u - .8); if (x - m * 330 > -90) at(x - m * 330, y - (m ? Math.abs(Math.sin(m * 9)) * 28 : 0), () => chick(46, T, { seed: i, flap: 1 })); }
    }
    countdown(t, c.m.go, 4, 640, 500); sum([['5', f(1), PINK], ['−', f(2), INK, 1], ['1', f(3), RED], ['=', f(4), INK, 1], ['4', f(5), GREEN]], t, 620, 502, 104);
    critter('pig', 1140, GY, .98, T, { point: t < J && t > c.w('quiz2', 2) ? [960, 280] : 0, look: [-1, -.2], cheer: t > f(5), happy: t > f(5) }); confetti(t - f(5), 600, 250);
  },
  sfx: c => [...Array.from({ length: 5 }, (_, i) => [.5 + i * .1, 'pop', i]), [c.w('quiz2', 6), 'boing'], ...[0, 1, 2, 3].map(i => [c.m.go + i, 'tick']), [c.m.ans, 'chime'], [c.w('quiz2A', 5), 'win']],
});

scene({
  seq: ['recap', 'recap1', 'recap2', { id: 'recap3', gap: .4 }, 'bye'], tail: 1.5, bg: { place: 'coop' },
  draw(t, c, T) {
    title('מה למדנו?', prog(t, .1, .4)); const by = t > c.s.bye, S = (a, o, b, r) => sum([[a, -9, PINK], [o, -9, INK, 1], [b, -9, BLUE], ['=', -9, INK, 1], [r, -9, GREEN]], 9, 0, 4, 70);
    recapCard(1050, 210, 360, 170, prog(t, c.s.recap1, .45), GREEN, () => S('3', '+', '2', '5')); recapCard(640, 210, 360, 170, prog(t, c.s.recap2, .45), RED, () => S('6', '−', '2', '4')); recapCard(230, 210, 360, 170, prog(t, c.s.recap3, .45), BLUE, () => S('8', '+', '2', '10'));
    critter('pig', 1050, GY, .98, T, { cheer: by, happy: by, hop: by }); at(640, 494, () => { ell(0, 90, 74, 12, 'rgba(50,60,20,.2)'); at(0, by ? -Math.abs(Math.sin(T * 6.5 + 1)) * 26 : 0, () => chick(82, T, { open: talk('chick', T), cheer: by || (t > c.s.recap2 && t < c.e.recap2), happy: by })); }); critter('hen', 230, GY, 1.0, T, { cheer: by, happy: by, hop: by });
    confetti(t - c.s.bye - .2); confetti(t - c.s.bye - 1.5, 300, 240); credit(prog(t, c.s.bye, .5));
  },
  sfx: c => [[c.s.recap1, 'pop', 2], [c.s.recap2, 'pop', 4], [c.s.recap3, 'pop', 6], [c.s.bye + .2, 'win']],
});

},
a_geo() {
/* הצורות */
const R0 = 128, PTS = {
  sq: [[-118, -118], [118, -118], [118, 118], [-118, 118]], rect: [[-76, -122], [76, -122], [76, 122], [-76, 122]],
  tri: [[0, -128], [150, 112], [-150, 112]],
};
const SC = { circle: PINK, tri: ORANGE, sq: BLUE, rect: GREEN };
function outline(kind) { g.beginPath(); if (kind === 'circle') g.arc(0, 0, R0, 0, TAU); else { PTS[kind].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); } }
function shape(kind, col, o = {}) {
  g.lineJoin = 'round'; shadowed(() => { outline(kind); g.lineWidth = 16; g.strokeStyle = dark(col, .15); g.stroke(); }, 14, 7); outline(kind); g.fillStyle = lite(col, o.pale ?? .25); g.fill(); g.strokeStyle = col; g.lineWidth = 13; g.stroke();
  if (o.face) at(0, kind === 'tri' ? 34 : 0, () => { eyes(30, -14, 12, o.T || 0, { happy: o.happy }); cheeks(52, 12, 'rgba(255,255,255,.35)'); mouth(0, 16, 24, o.happy ? .55 : 0, '#7A2146'); });
}
// sides light up one after another with a number, corners after them
function trace(kind, t, tm, corners, cols) {
  const P = PTS[kind], n = P.length;
  for (let i = 0; i < n; i++) {
    const p = eOut(prog(t, tm[i], .4)); if (p <= 0) continue; const [a, b] = [P[i], P[(i + 1) % n]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - (kind === 'tri' ? -30 : 0), len = Math.hypot(mx, my) || 1;
    line([a, [lerp(a[0], b[0], p), lerp(a[1], b[1], p)]], '#fff', 25); line([a, [lerp(a[0], b[0], p), lerp(a[1], b[1], p)]], cols ? cols[i] : RED, 16);
    badge(i + 1, (a[0] + b[0]) / 2 + mx / len * 48, (a[1] + b[1]) / 2 + my / len * 48, prog(t, tm[i] + .12, .3), cols ? cols[i] : RED, 27);
  }
  P.forEach((q, i) => pop(q[0], q[1], prog(t, corners + i * .13, .35), () => { ell(0, 0, 25, 25, '#fff'); ball(0, 0, 20, 20, GOLD); }));
}
const wheel = a => at(0, 0, () => { ball(0, 0, R0 + 4, R0 + 4, '#4A4A55'); for (let i = 0; i < 16; i++) { const q = i * TAU / 16; line([[Math.cos(q) * 118, Math.sin(q) * 118], [Math.cos(q + .1) * 131, Math.sin(q + .1) * 131]], '#6A6A78', 9); } ball(0, 0, 82, 82, '#F4B93A'); for (let i = 0; i < 6; i++) { const q = i * TAU / 6; ell(Math.cos(q) * 50, Math.sin(q) * 50, 15, 15, '#C98A16'); } ball(0, 0, 24, 24, '#E5E8EE'); }, 1, a);
const roofHouse = k => { rr(-116, 112, 232, 150, 8, '#F7E3BE'); for (let i = 0; i < 3; i++) line([[-112, 148 + i * 36], [112, 148 + i * 36]], '#E8CD9C', 3); curve('M-32 262 V196 Q0 160 32 196 V262 Z', '#8A5A33'); ell(74, 176, 22, 22, '#fff'); ell(74, 176, 16, 16, '#8FCBEE'); if (k > 0) { g.save(); g.globalAlpha *= k; outline('tri'); g.fillStyle = '#D9534A'; g.lineJoin = 'round'; g.fill(); g.strokeStyle = '#A93B36'; g.lineWidth = 14; g.stroke(); for (let i = 0; i < 3; i++) line([[-46 - i * 40 + 6, -40 + i * 54], [46 + i * 40 - 6, -40 + i * 54]], '#C04640', 6); g.restore(); } };
const windowPane = () => { rr(-124, -124, 248, 248, 10, '#A8713C'); rr(-100, -100, 200, 200, 4, '#9FDCF7'); poly([[-100, 30], [-100, -40], [-10, -100], [50, -100]], 'rgba(255,255,255,.45)'); g.fillStyle = '#A8713C'; g.fillRect(-9, -100, 18, 200); g.fillRect(-100, -9, 200, 18); };
const door = () => { g.scale(.845, .835); rr(-92, -152, 184, 304, 8, '#7C4A22'); rr(-76, -136, 152, 272, 4, '#B9763D'); for (const x of [-38, 0, 38]) line([[x, -134], [x, 134]], '#A2622E', 4); line([[-70, -60], [70, -60]], '#8A5226', 13); line([[-70, 70], [70, 70]], '#8A5226', 13); ball(54, 6, 11, 11, GOLD); };
const CX = 640, CY = 300;
const facts = (t, a) => a.forEach(([s, y, tm, col]) => chip(s, 206, y, prog(t, tm, .4), col));

scene({
  seq: ['hello'], tail: .8, lead: 1.4, bg: { place: 'yard' },
  draw(t, c, T) {
    opening('הצורות', t, [['circle', 176, 268], ['tri', 1100, 262], ['sq', 330, 420], ['rect', 960, 420]].map(([k, x, y]) => [() => at(0, 0, () => shape(k, SC[k], { face: 1, T: T + x, happy: t > c.w('hello', 4) }), .5), x, y]));
    const p = eOut(prog(t, .1, 1.1)); critter('pig', lerp(1500, 640, p), GY + 4, 1.22, T, { hop: p < .97, wave: p > .97 && t < c.w('hello', 3), cheer: t > c.w('hello', 5) });
  },
  sfx: c => [[.25, 'chime'], [.2, 'step'], [.6, 'step'], [.5, 'pop', 1], [.62, 'pop', 3], [.74, 'pop', 5], [.86, 'pop', 7]],
});

scene({
  seq: ['cow1', 'circle', { id: 'cow2', gap: .1 }], tail: 1, bg: { place: 'yard', focus: .8 },
  draw(t, c, T) {
    const w = i => c.w('circle', i), p = eOut(prog(t, .2, 1.3)), off = prog(t, c.w('cow2', 1), 1.5), x = lerp(1460, CX, p) - off * off * 900, k = eIO(prog(t, w(2) - .1, .5)) * (1 - prog(t, c.s.cow2 - .1, .3));
    at(x, CY, () => wheel(-(1 - p) * 6.4 - off * off * 7)); if (k > 0) at(x, CY, () => shape('circle', SC.circle, { pale: .55 }), 1, 0, k);
    if (t > w(2) && t < c.s.cow2) { const a = -Math.PI / 2 + TAU * eIO(prog(t, w(3), 1.5)); at(x, CY, () => star(Math.cos(a) * R0, Math.sin(a) * R0, 24)); }
    title('עיגול', prog(t, w(2) - .05, .4), 58, SC.circle); facts(t, [['0 צלעות', 200, w(5), RED], ['0 פינות', 282, w(8), '#E0A100']]);
    critter('cow', 1096 - 30 * (1 - p), GY, 1.06, T, { point: t < c.e.cow1 + .2 ? [820, 320] : 0, cheer: t > c.w('cow2', 2), hop: t > c.w('cow2', 2) }); critter('pig', 206, GY, .96, T, { point: t > w(2) && t < c.e.circle ? [500, 300] : 0 });
  },
  sfx: c => [[.15, 'roll'], [c.w('circle', 2), 'chime'], [c.w('circle', 5), 'pop', 3], [c.w('circle', 8), 'pop', 5], [c.w('cow2', 1), 'roll']],
});

// three straight-sided shapes share the same staging: the thing, then the shape inside it
function straight(kind, name, thing, seq, ids, who, extra) {
  scene({
    seq, tail: .9, bg: { place: 'yard', focus: .4 },
    draw(t, c, T) {
      const m = ids(c), k = eIO(prog(t, m.name - .1, .5)); pop(CX, CY, prog(t, .3, .5), () => { thing(1); if (k > 0) { g.save(); g.globalAlpha = k; shape(kind, SC[kind], { pale: .55 }); g.restore(); } }); at(CX, CY, () => trace(kind, t, m.sides, m.corners, m.cols && t > m.colsAt ? m.cols : 0));
      title(name, prog(t, m.name - .05, .4), 58, SC[kind]); facts(t, [[m.n + ' צלעות', 200, m.sides[0], RED], [m.n + ' פינות', 282, m.corners, '#E0A100']]); if (extra) extra(t, c, T, m);
      critter(who, 1086, GY, 1.06, T, { point: t < m.name ? [830, 320] : 0, cheer: t > m.end, happy: 0 }); critter('pig', 206, GY, .96, T, { point: t > m.name && t < m.end ? [480, 300] : 0 });
    },
    sfx: c => { const m = ids(c); return [[.3, 'whoosh'], [m.name, 'chime'], ...m.sides.map((a, i) => [a, 'pop', i]), [m.corners, 'pop', 7], ...(m.colsAt ? [[m.colsAt, 'pop', 3], [m.col2, 'pop', 6]] : [])]; },
  });
}
straight('tri', 'משולש', roofHouse, ['duck1', 'tri', 'tri2', { id: 'duck2', gap: .3 }], c => ({ n: 3, name: c.w('tri', 2), sides: [6, 7, 8].map(i => c.w('tri', i)), corners: c.w('tri2', 3), end: c.s.duck2 }), 'duck', (t, c, T) => {
  const y = 520; [['מְשֻׁלָּשׁ', 750, 0], ['שָׁלוֹשׁ', 540, 1]].forEach(([s, x, i]) => pop(x, y, prog(t, c.w('duck2', i), .4), () => { shadowed(() => rr(-98, -36, 196, 72, 26, '#fff'), 8, 4); txt(s, 0, 1, 46, ORANGE); }));
});
straight('sq', 'ריבוע', windowPane, ['dog1', 'sq', 'sq2'], c => ({ n: 4, name: c.w('sq', 2), sides: [5, 6, 7, 8].map(i => c.w('sq', i)), corners: c.w('sq2', 5), end: c.w('sq2', 5) }), 'dog', (t, c) => {
  const q = i => eIO(prog(t, c.w('sq2', 0) + i * .13, .5)); if (t > c.w('sq2', 0)) panel(866, 128, 150, 210, prog(t, c.w('sq2', 0) - .2, .3)); for (let i = 0; i < 4; i++) if (q(i) > 0) { const x = lerp(CX, 894 + i * 31, q(i)); line([[x, 162], [x, 162 + 142 * q(i)]], RED, 13); }
});
straight('rect', 'מלבן', door, ['horse1', 'rect', { id: 'rect2', gap: .3 }], c => ({ n: 4, name: c.w('rect', 2), sides: [0, 1, 2, 3].map(i => c.w('rect', 6) + i * .2), corners: c.w('rect', 9) - .1, end: c.e.rect2, cols: [ORANGE, BLUE, ORANGE, BLUE], colsAt: c.w('rect2', 1), col2: c.w('rect2', 4) }), 'horse', (t, c) => {
  if (t > c.w('rect2', 0)) panel(842, 120, 170, 260, prog(t, c.w('rect2', 0) - .1, .3)); [[0, BLUE, 196, 1], [1, BLUE, 196, 1], [2, ORANGE, 116, 4], [3, ORANGE, 116, 4]].forEach(([i, col, L, w]) => { const p = eOut(prog(t, c.w('rect2', w) + (i % 2) * .18, .45)); if (p > 0) line([[872 + i * 36, 350], [872 + i * 36, 350 - L * p]], col, 15); });
});

function riddle(ids, who, ans, order, answer, first) {
  scene({
    seq: [...ids, { mark: 'go' }, 4.2, { mark: 'ans' }, answer], tail: .9, bg: { place: 'yard', focus: true },
    draw(t, c, T) {
      title(first ? 'תורכם! מי הצורה?' : 'מי אני?', prog(t, .1, .4), 58, ORANGE); const ok = t > c.m.ans;
      order.forEach((k, i) => { const x = 1078 - i * 292, hit = k === ans, z = ok ? (hit ? 1.13 + .03 * Math.sin(t * 7) : .82) : 1; at(x, 232, () => shape(k, ok && !hit ? '#B9BFCC' : SC[k], { face: 1, T: T + i, happy: ok && hit }), eBack(prog(t, .4 + i * .13, .4)) * .72 * z, ok && hit ? Math.sin(t * 5) * .06 : 0, ok && !hit ? .5 : 1); });
      if (ok) star(1078 - order.indexOf(ans) * 292, 104, 26 * eBack(prog(t, c.m.ans + .15, .4)), GOLD, t); countdown(t, c.m.go, 4, 640, 482);
      critter(who, 1060, GY, .84, T, { cheer: ok }); critter('pig', 214, GY, .84, T, { cheer: ok, happy: ok }); confetti(t - c.m.ans - .1, 640, 260);
    },
    sfx: c => [...[0, 1, 2, 3].map(i => [.4 + i * .13, 'pop', i * 2]), ...[0, 1, 2, 3].map(i => [c.m.go + i, 'tick']), [c.m.ans, 'win']],
  });
}
riddle(['riddles', 'r1'], 'duck', 'tri', ['circle', 'sq', 'tri', 'rect'], 'a1', 1);
riddle(['r2'], 'cow', 'circle', ['rect', 'tri', 'sq', 'circle'], 'a2');
riddle(['r3'], 'dog', 'sq', ['rect', 'circle', 'sq', 'tri'], 'a3');

scene({
  seq: ['recap', 'recap1', 'recap2', 'recap3', { id: 'recap4', gap: .4 }, 'bye'], tail: 1.6, bg: { place: 'yard' },
  draw(t, c, T) {
    title('מה למדנו?', prog(t, .1, .4)); const by = t > c.s.bye;
    [['cow', 'circle', 'recap1', 1130], ['duck', 'tri', 'recap2', 885], ['dog', 'sq', 'recap3', 395], ['horse', 'rect', 'recap4', 150]].forEach(([w, k, id, x], i) => { at(x, 214 + (by ? Math.sin(t * 5 + i) * 8 : 0), () => shape(k, SC[k], { face: 1, T: T + i, happy: (t > c.s[id] && t < c.e[id]) || by }), eBack(prog(t, c.s[id] - .05, .45)) * .56); critter(w, x, GY, .86, T, { cheer: by || (t > c.s[id] && t < c.e[id]), hop: by, happy: by }); });
    critter('pig', 640, GY + 6, 1.08, T, { cheer: by, hop: by, happy: by }); confetti(t - c.s.bye - .2); confetti(t - c.s.bye - 1.5, 300, 240); credit(prog(t, c.s.bye, .5));
  },
  sfx: c => [...['recap1', 'recap2', 'recap3', 'recap4'].map((id, i) => [c.s[id], 'pop', i * 2]), [c.s.bye + .2, 'win']],
});

},
 };
for (const k of Object.keys(SKIN)) COLOR[k] = COLOR[k] || SKIN[k].d;
if (which) { OLD[which](); }
let world, mode = 0;
API.cast = a => LLV_CAST[a]; API.color = w => COLOR[w]; API.LINES = LINES; API.SFX = SFX; API.SCENES = SCENES; API.GATES = GATES; API.frame = frame; Object.defineProperty(API, 'TOTAL', { get: () => TOTAL });
API.size = (w, h, px, port, area) => {
  PX = px; g = cv.getContext('2d'); if (which) { for (const k in PLACE) delete PLACE[k]; paintFarms(); return; }
  LAY = port ? { w, h, gy: h - 176, mx: 540, sx: 180, z: 1.12 } : { w, h, gy: 612, mx: 1142, sx: 138, z: 1.0 };
  world = document.createElement('canvas'); world.width = cv.width; world.height = cv.height; const keep = g; g = world.getContext('2d'); g.setTransform(px, 0, 0, px, 0, 0);
  if (port) { const z = LAY.gy / 590; g.translate(w / 2, LAY.gy); g.scale(z, z); g.translate(-640, -590); } paintWorld(area); g = keep;
};
API.talkers = (m, s, T, o) => {
  const L = LAY; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(world, 0, 0); g.setTransform(PX, 0, 0, PX, 0, 0); const t = o.title, one = (who, k, x) => { const j = o.hop[k] ? T - o.hop[k] : 9, y = j < .55 ? -Math.sin(j / .55 * Math.PI) * 70 : 0; critter(who, x, L.gy + y, L.z * (t ? 1.12 : 1), T, { cheer: o.cheer || j < .55, happy: o.cheer, look: o.speaking === who ? 0 : [x > L.w / 2 ? -.8 : .8, -.3], wave: t && k === 'm' && !o.cheer }); };
  one(s, 's', t ? L.w * .3 : L.sx); one(m, 'm', t ? L.w * .7 : L.mx); if (o.conf >= 0) confetti(o.conf, L.w / 2, L.h * .4);
};
return API;
};
/* the player: plays a lesson live, waits for the child to tap, goes on */
const LLVP = (() => {
  const BASE = window.LLV_BASE || 'v/', $h = (t, c, h = '') => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = h; return e; };
  const js = (u) => new Promise((ok, no) => { if (document.querySelector(`script[data-u="${u}"]`)) return ok(); const s = document.createElement('script'); s.src = u; s.dataset.u = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  let AC, BUF = {}, open_ = null;
  const buf = async (u) => BUF[u] || (BUF[u] = await new Promise(async (ok, no) => { try { const r = await fetch(u); if (!r.ok) throw Error(u + ' ' + r.status); AC.decodeAudioData(await r.arrayBuffer(), ok, no); } catch (e) { no(e); } }));
  const OLDQ = {
    a_num: [{ o: ['14', '15', '16'], a: 1 }, { o: ['8', '12'], a: 1 }], a_add10: [{ o: ['2', '3', '4'], a: 1 }, { o: ['3', '4', '5'], a: 1 }],
    a_geo: [{ hit: ['עיגול', 'ריבוע', 'משולש', 'מלבן'], a: 2 }, { hit: ['מלבן', 'משולש', 'ריבוע', 'עיגול'], a: 3 }, { hit: ['מלבן', 'עיגול', 'ריבוע', 'משולש'], a: 2 }],
  };
  async function open(id) {
    if (open_) open_.close();
    const area = id[0], old = !!OLDQ[id], X = $h('div', 'llv'); X.dir = 'rtl'; X.setAttribute('role', 'dialog'); X.setAttribute('aria-label', 'סרטון');
    X.innerHTML = `<div class="llv-view"><div class="llv-stage"><canvas></canvas><div class="llv-dom"></div></div><div class="llv-load">טוענים את הסרטון…</div></div>
      <div class="llv-bar"><button data-c="x" aria-label="סגירה">✕</button><button data-c="prev" aria-label="אחורה">⏮</button><button data-c="play" aria-label="עצירה והמשך">⏸</button><button data-c="next" aria-label="קדימה">⏭</button><div class="llv-prog"><i></i></div><button data-c="mus" aria-label="מוזיקה">🎵</button></div>`;
    document.body.appendChild(X); document.documentElement.classList.add('llv-on');
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { } AC.resume();
    const st = { dead: 0, tok: 0, srcs: new Set(), now: null, cheer: 0, music: 1, hop: {} }; open_ = { close, id };
    const view = X.querySelector('.llv-view'), stage = X.querySelector('.llv-stage'), cv = X.querySelector('canvas'), dom = X.querySelector('.llv-dom'), prog = X.querySelector('.llv-prog i'), playB = X.querySelector('[data-c=play]');
    const ver = window.LLV_VER ? '?v=' + LLV_VER : ''; let D, SH, fx, mu, vb, sb;
    try {
      const J = (u) => fetch(BASE + u + ver).then(r => { if (!r.ok) throw Error(u); return r.json(); });
      [, D, SH, fx] = await Promise.all([old ? 0 : js(BASE + 'g_' + area + '.js' + ver), J(id + '.json'), J('sh_' + area + '.json'), J('fx.json')]);
      [vb, sb, fx.b, mu] = await Promise.all([buf(BASE + id + '.mp3' + ver), buf(BASE + 'sh_' + area + '.mp3' + ver), buf(BASE + 'fx.mp3' + ver), buf(BASE + 'mu' + ({ a: 1, b: 2, c: 3, d: 2, e: 1, f: 3 }[area] || (id.length % 3) + 1) + '.mp3' + ver)]);
    } catch (e) { console.warn('video', e); X.querySelector('.llv-load').textContent = 'הסרטון לא נטען. בדקו את החיבור לאינטרנט ונסו שוב.'; }
    if (!vb) { X.querySelector('[data-c=x]').onclick = close; return; }
    if (st.dead) return; X.querySelector('.llv-load').remove();
    /* sound */
    const mg = AC.createGain(); mg.gain.value = .5; mg.connect(AC.destination); const ms = AC.createBufferSource(); ms.buffer = mu; ms.loop = true; ms.connect(mg); ms.start();
    const duck = (v) => { if (st.music) mg.gain.setTargetAtTime(v ? .2 : .5, AC.currentTime, .15); };
    const clip = (b, o, d, skip = 0, vol = 1) => { const s = AC.createBufferSource(), q = AC.createGain(); q.gain.value = vol; s.buffer = b; s.connect(q); q.connect(AC.destination); s.start(0, o + skip, Math.max(.01, d - skip)); st.srcs.add(s); s.onended = () => st.srcs.delete(s); return s; };
    const sfx = (k, n = 0) => { const f = fx[k + (k === 'pop' ? n % 15 : '')]; if (f) clip(fx.b, f[0], f[1], 0, .55); };
    const hush = () => { st.srcs.forEach(s => { try { s.stop(); } catch (e) { } }); st.srcs.clear(); st.now = null; };
    const raf = () => new Promise(r => requestAnimationFrame(r));
    const sleep = async (d, my) => { const t = AC.currentTime + d; while (AC.currentTime < t && !st.dead && my === st.tok) await raf(); };
    const envAt = (e, t) => { const x = t * 15, i = Math.floor(x), v = j => +(e[j] || 0) / 9; return v(i) + (v(i + 1) - v(i)) * (x - i); };
    let paused = false, K = 1, LW = 1280, LH = 720;
    const API = LLV_MAKE(cv, old ? D.lines : {}, old ? id : null);
    const fit = () => { const w = view.clientWidth, h = view.clientHeight; const port = !old && h > w * 1.05; LW = port ? 720 : 1280; LH = port ? Math.round(clampN(720 * h / w, 1060, 1500)) : 720; K = Math.min(w / LW, h / LH); const px = Math.min(2, K * (devicePixelRatio || 1)); stage.style.cssText = `width:${LW}px;height:${LH}px;transform:translate(-50%,-50%) scale(${K})`; stage.classList.toggle('port', port); cv.width = LW * px; cv.height = LH * px; API.size(LW, LH, px, port, area); if (!old && st.rebuild) st.rebuild(); };
    const clampN = (x, a, b) => Math.max(a, Math.min(b, x)); addEventListener('resize', fit);
    function options(o, a, host) {                                   // resolves when the right one is tapped
      return new Promise(ok => { let miss = 0; host.forEach((b) => { b.onclick = () => { if (st.locked || paused) return; const i = +b.dataset.t; if (i === a) { st.locked = 1; b.classList.add('ok'); host.forEach(x => { if (x !== b) x.classList.add('off'); x.onclick = null; }); st.locked = 0; ok(miss); } else { if (b.classList.contains('bad')) return; miss++; b.classList.add('bad'); sfx('boing'); const n = SH['no' + (miss % 2 + 1)]; hush(); say_(sb, n, API.cast(area).m, 'no' + (miss % 2 + 1)); if (miss > 1) host.forEach(x => { if (+x.dataset.t === a) x.classList.add('hint'); }); } }; }); });
    }
    const say_ = (b, L, who, key) => { st.now = { who, L, a: AC.currentTime, he: L.he }; duck(1); clip(b, L.o, L.d); return L.d; };
    const say = async (b, L, who, my) => { if (!L) return; say_(b, L, who); await sleep(L.d + .12, my); if (my === st.tok) { st.now = null; duck(0); } };
    const praise = () => { sfx('win'); st.cheer = AC.currentTime + 2.2; st.conf = AC.currentTime; };
    const finish = () => { praise(); st.over = 1; const e = $h('div', 'llv-end', `<b>⭐ כל הכבוד! ⭐</b><button data-e="again">🔁 שוב</button><button data-e="done" class="pri">✏️ לתרגל בשיעור</button><small>הקולות נוצרו במחשב · BlueTTS · LibriTTS-R (CC BY 4.0)</small>`); dom.appendChild(e); e.querySelector('[data-e=again]').onclick = () => { e.remove(); st.over = 0; start(0); }; e.querySelector('[data-e=done]').onclick = close; try { if (!getP('vid:' + id, false)) { setP('vid:' + id, true); addXP(20, 'סרטון!'); } } catch (x) { } };
    let start, jump, total;
    if (old) {
      let T = 0, last = 0, fired, gi, waiting = 0; const G = API.GATES, qs = OLDQ[id];
      start = (t0) => { hush(); st.tok++; st.over = 0; dom.innerHTML = ''; T = t0; waiting = 0; last = AC.currentTime; fired = new Set(); API.LINES.forEach((l, i) => { if (l.a < T - .05) fired.add('l' + i); }); API.SFX.forEach((s, i) => { if (s[0] < T) fired.add('s' + i); }); gi = G.findIndex(q => q.a > T); if (gi < 0) gi = G.length; };
      jump = (d) => { const s = API.SCENES, i = s.findIndex(q => T < q.at + q.dur), k = Math.max(0, d < 0 && T - (s[i] || s[s.length - 1]).at > 2 ? i : (i < 0 ? s.length : i) + d); start(k >= s.length ? API.TOTAL - .1 : s[k].at + .01); };
      st.draw = () => {
        const n = AC.currentTime, dt = Math.min(.1, n - last); last = n; if (st.over) { API.frame(API.TOTAL - .7); return; }
        if (!waiting) { T += dt; if (gi < G.length && T >= G[gi].a) { waiting = 1; st.w0 = n; const g = G[gi], q = qs[gi], my = st.tok, box = $h('div', q.hit ? 'llv-hits' : 'llv-opts oldo', (q.hit || q.o).map((s, i) => `<button type="button" class="lvt ${q.hit ? 'hit' : 'opt'}" data-t="${i}" ${q.hit ? `aria-label="${s}" style="left:${1078 - i * 292 - 118}px;top:114px"` : ''}>${q.hit ? '' : s}</button>`).join('')); dom.appendChild(box); options(q, q.a, [...box.querySelectorAll('button')]).then(() => { if (my !== st.tok) return; praise(); setTimeout(() => box.remove(), 500); T = g.b; gi++; waiting = 0; hush(); }); } }
        let F = T; if (waiting) { const u = (n - st.w0) % 7; F = G[gi].a + .3 + (u < 3.5 ? u : 7 - u); }
        if (!waiting) { API.LINES.forEach((l, i) => { if (T >= l.a && T < l.b && !fired.has('l' + i)) { fired.add('l' + i); const L = D.lines[l.id]; clip(vb, L.o, L.dur, T - l.a); } }); API.SFX.forEach((s, i) => { if (T >= s[0] && !fired.has('s' + i)) { fired.add('s' + i); if (T - s[0] < .3 && s[1] !== 'tick') sfx(s[1], s[2]); } }); duck(API.LINES.some(l => T > l.a - .2 && T < l.b + .2)); }
        API.live = st.now && n - st.now.a < st.now.L.d ? { who: st.now.who, v: envAt(st.now.L.env, n - st.now.a) } : null;
        API.frame(Math.min(F, API.TOTAL - .7)); prog.style.width = 100 * T / API.TOTAL + '%'; if (T >= API.TOTAL - .7) finish();
      };
    } else {
      const S = LLV_DATA[id], C = Object.assign({}, API.cast(area), S.s ? { s: S.s } : {}), B = [{ who: 'm', hi: 1, title: 1 }, ...S.b, { who: 'm', bye: 1, keep: 1 }]; let cur = 0, board, opts, subT = '';
      dom.innerHTML = `<div class="llv-title"></div><div class="llv-board"><div class="in"></div></div><div class="llv-opts"></div><div class="llv-sub"><span></span></div>`; const titleE = dom.children[0], boardE = dom.children[1], inE = boardE.firstChild, optE = dom.children[2], subE = dom.children[3]; titleE.textContent = S.t;
      const one = (mw) => { inE.style.maxWidth = mw + 'px'; const w = boardE.clientWidth - 24, h = boardE.clientHeight - 20; const iw = Math.max(inE.scrollWidth, ...[...inE.querySelectorAll('.lve>div')].map(d => d.offsetWidth)); return Math.min(w / iw, h / inE.offsetHeight, inE.querySelector('svg') ? 2.5 : 1.9); };
      const fitBoard = () => {
        inE.style.transform = 'none'; const port = stage.classList.contains('port'), M = port ? [620, 440, 340, 900] : [700, 1000, 1300, 460]; let z = 0, m = M[0]; for (const w of M) { const q = one(w); if (q > z * 1.04) { z = q; m = w; } if (z >= 1.15) break; } one(m); inE.style.transform = `scale(${z})`;
        const B = [...optE.children]; if (B.length) { B.forEach(x => { x.style.fontSize = x.style.padding = ''; x.style.whiteSpace = 'nowrap'; x.style.flex = 'none'; }); const need = B.reduce((n, x) => n + x.offsetWidth, 0) + 18 * (B.length - 1), have = optE.clientWidth - 8, tall = Math.max(...B.map(x => x.offsetHeight)); let f = Math.min(1, have / need, 126 / tall); const wrap = port && f < .66; if (wrap) f = .72; optE.style.setProperty('--f', f); optE.style.flexWrap = wrap ? 'wrap' : 'nowrap'; B.forEach(x => { x.style.fontSize = f < 1 ? ((port ? 38 : 34) * f - .5) + 'px' : ''; x.style.padding = f < 1 ? `${12 * f}px ${28 * f}px` : ''; x.style.whiteSpace = 'nowrap'; }); }
      };
      const htmlOf = (k) => { let i = k, parts = []; while (i > 0 && (!B[i].b || B[i].add)) { if (B[i].b) parts.unshift(B[i].b); i--; } if (B[i].b) parts.unshift(B[i].b); return parts; };
      const tex = (h) => h.replace(/\$([^$]+)\$/g, (m, t) => '$\\displaystyle ' + t.replace(/</g, '\\lt ').replace(/>/g, '\\gt ') + '$').replace(/(\d+[½¼¾])/g, '<bdi dir="ltr">$1</bdi>').replace(/>1 שורות/g, '>שורה אחת').replace(/>1 מאות/g, '>מאה אחת');
      const showBoard = (k, after) => {
        const parts = B[k].title ? [] : after ? [after] : htmlOf(k), q = B[k].q; stage.classList.toggle('q', !!(q && B[k].o)); stage.classList.toggle('nob', !parts.length); titleE.classList.toggle('big', !!B[k].title);
        inE.innerHTML = parts.map((f, i) => `<div class="part ${i === parts.length - 1 && (after || B[k].b) ? 'new' : ''}">${tex(String(typeof f === 'function' ? f() : f))}</div>`).join(''); try { renderMath(inE); if (window.vizInit) vizInit(inE); } catch (e) { }
        optE.innerHTML = q && B[k].o && !after ? B[k].o.map((s, i) => `<button type="button" class="lvt opt" data-t="${i}">${tex(s)}</button>`).join('') : ''; try { renderMath(optE); } catch (e) { } fitBoard(); document.fonts.ready.then(() => { if (cur === k && inE.isConnected) fitBoard(); }); if (B[k].b || after) sfx('pop', k * 2);
      };
      st.rebuild = () => { if (inE.isConnected && cur < B.length && !st.over) fitBoard(); };
      const LN = (k) => D.lines[k - 1];
      start = async (k) => {
        const my = ++st.tok; hush(); st.over = 0; dom.querySelectorAll('.llv-end').forEach(e => e.remove());
        for (; k < B.length; k++) {
          cur = k; const b = B[k], who = C[b.who]; prog.style.width = 100 * k / (B.length - 1) + '%'; if (!b.keep) showBoard(k);
          if (b.hi) { sfx('chime'); await sleep(.7, my); if (my !== st.tok) return; await say(sb, SH.hi, C.m, my); } else if (b.bye) { await say(sb, SH.bye, C.m, my); } else await say(vb, LN(k), who, my);
          if (my !== st.tok || st.dead) return;
          if (b.q) { const host = [...(b.o ? optE : inE).querySelectorAll('[data-t]')]; host.forEach(x => x.classList.add('live')); await options(b.o, b.a, host); if (my !== st.tok) return; hush(); praise(); await sleep(.55, my); const y = 'yes' + (k % 3 + 1); await say(sb, SH[y], C.m, my); if (my !== st.tok) return; if (b.after) showBoard(k, b.after); if (b.yes) await say(vb, D.lines[k - 1 + 'A'], C[b.who], my); if (my !== st.tok) return; }
          await sleep(b.q ? .5 : .32, my); if (my !== st.tok || st.dead) return;
        }
        finish();
      };
      jump = (d) => start(clampN(cur + d, 0, B.length - 1));
      st.draw = () => {
        const n = AC.currentTime, N = st.now && n - st.now.a < st.now.L.d ? st.now : null, ch = n < st.cheer || st.over; API.live = N ? { who: N.who, v: envAt(N.L.env, n - N.a) } : { who: '', v: 0 };
        const t = N ? N.L.he : ''; if (t !== subT) { subT = t; if (t) { subE.firstChild.textContent = t; subE.style.setProperty('--c', API.color(N.who)); } subE.classList.toggle('on', !!t); }
        API.talkers(C.m, C.s, performance.now() / 1000, { cheer: ch, speaking: N && N.who, conf: st.conf ? n - st.conf : -1, title: B[cur] && B[cur].title, hop: st.hop });
      };
    }
    cv.onclick = (e) => { if (old || paused) return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; st.hop[x > .5 ? 'm' : 's'] = performance.now() / 1000; sfx('boing'); };
    const setPause = (v) => { paused = v; v ? AC.suspend() : AC.resume(); playB.textContent = v ? '▶' : '⏸'; };
    X.querySelector('.llv-bar').onclick = (e) => { const c = e.target.dataset.c; if (!c) return; if (c === 'x') close(); if (c === 'play') setPause(!paused); if (c === 'prev' || c === 'next') { if (paused) setPause(false); jump(c === 'prev' ? -1 : 1); } if (c === 'mus') { st.music = st.music ? 0 : 1; mg.gain.setTargetAtTime(st.music ? .5 : 0, AC.currentTime, .05); e.target.style.opacity = st.music ? 1 : .4; } };
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); setPause(!paused); } }, vis = () => { if (document.hidden && !paused) setPause(true); }; addEventListener('keydown', key); document.addEventListener('visibilitychange', vis);
    function close() { st.dead = 1; st.tok++; hush(); try { ms.stop(); } catch (e) { } removeEventListener('resize', fit); removeEventListener('keydown', key); document.removeEventListener('visibilitychange', vis); if (AC.state === 'suspended') AC.resume(); X.remove(); document.documentElement.classList.remove('llv-on'); open_ = null; }
    const loop = () => { if (st.dead) return; try { st.draw(); } catch (e) { if (!st.err) { st.err = 1; console.error(e); } } requestAnimationFrame(loop); };
    try { await Promise.all([700, 800].map(w => document.fonts.load(`${w} 40px Rubik`, 'אב12'))); } catch (e) { }
    if (st.dead) return; fit(); start(0); loop(); open_.jump = jump; open_.st = st; open_.go = start;
  }
  return { open, get cur() { return open_; } };
})();
window.LLV = LLVP;

const st = document.createElement('style'); st.textContent = '.llv-on,.llv-on body{overflow:hidden!important}.llv{position:fixed;inset:0;z-index:9999;background:#1d1830;display:flex;flex-direction:column;font-family:Rubik,"Varela Round",Arial,sans-serif;color:#3B2340;user-select:none;-webkit-user-select:none;touch-action:manipulation}.llv button{font-family:inherit;cursor:pointer}.llv-view{flex:1;position:relative;overflow:hidden;min-height:0}.llv-stage{position:absolute;left:50%;top:50%;transform-origin:center;border-radius:18px;overflow:hidden}.llv-stage canvas{position:absolute;inset:0;width:100%;height:100%}.llv-dom{position:absolute;inset:0;pointer-events:none}.llv-dom button{pointer-events:auto}.llv-load{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:22px;font-weight:700;text-align:center;padding:20px}.llv-bar{display:flex;gap:6px;align-items:center;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:#1d1830;direction:ltr}.llv-bar button{width:44px;height:44px;border:0;border-radius:14px;background:#352c57;color:#fff;font-size:18px;flex:none}.llv-prog{flex:1;height:8px;border-radius:9px;background:#352c57;overflow:hidden}.llv-prog i{display:block;height:100%;width:0;background:#FFC531;border-radius:9px;transition:width .3s}.llv-title{position:absolute;top:14px;left:50%;transform:translateX(-50%);background:#F06AA0;color:#fff;font-weight:800;font-size:30px;padding:8px 32px;border-radius:40px;white-space:nowrap;max-width:94%;box-shadow:0 5px 0 rgba(60,20,50,.18);transition:.4s}.llv-title.big{top:170px;font-size:56px;padding:26px 52px;border-radius:44px;white-space:normal;text-align:center;width:max-content;max-width:86%}.port .llv-title{font-size:32px}.port .llv-title.big{top:200px;font-size:58px}.llv-board{position:absolute;left:258px;width:764px;top:84px;height:508px;background:rgba(255,253,250,.96);border-radius:32px;box-shadow:0 8px 26px rgba(50,20,60,.2);display:grid;place-items:center;color:#2B2350;--ink:#2B2350;--ink-2:#5B5480;--surface:#fff;--accent:#6C4DF6;overflow:hidden}.q .llv-board{height:362px}.nob .llv-board{display:none}.port .llv-board{left:20px;width:680px;top:84px;height:calc(100% - 590px)}.port.q .llv-board{height:calc(100% - 730px)}.llv-board .in{width:max-content;max-width:700px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;transform-origin:center;flex:none}.port .llv-board .in{max-width:620px}.llv-board .part{width:100%;display:flex;flex-direction:column;align-items:center}.llv-board .new{animation:llvpop .45s cubic-bezier(.3,1.5,.5,1) both}@keyframes llvpop{from{opacity:0;transform:scale(.6)}}.llv-board figure{margin:0!important}.llv-board .kfig svg{min-width:300px}.llv-board .shapes svg,.llv-board .kfig svg[style*="max-width:56px"]{min-width:0}.llv-board .kfig svg[style*="max-width:56px"]{width:56px}.lve{font-size:38px;font-weight:700;display:flex;flex-direction:column;gap:8px;align-items:center}.lve .katex{font-size:1.1em}.lve>div{white-space:nowrap;width:max-content;flex:none}.lvw{font-size:31px;font-weight:700;line-height:1.45}.lvr{display:flex;gap:26px;justify-content:center;align-items:center;flex-wrap:wrap;direction:ltr}.lvr>div{direction:rtl}.lvr .kfig svg{min-width:190px}.lvc{display:flex;flex-direction:column;gap:12px;align-items:center}.lvl{display:flex;flex-direction:column;align-items:center;font-weight:700;font-size:26px}.lvl small{font-size:22px;color:#5B5480}.lvtb{border-collapse:separate;border-spacing:5px;font-size:27px;font-weight:700}.lvtb td,.lvtb th{padding:9px 20px;border-radius:12px;background:#F4EEFF}.lvtb th{background:#6C4DF6;color:#fff}.llv .lvt{border:4px solid #D9CCF5;background:#fff;color:#2B2350;border-radius:22px;padding:10px 22px;font-size:32px;font-weight:800;min-width:64px;transition:transform .15s,background .2s,opacity .3s}.llv .lvt.live{animation:llvglow 1.5s infinite}.llv .lvt:active{transform:scale(.94)}.llv .lvt.ok{background:#D6F5E3!important;border-color:#2FAE66!important;animation:none;transform:scale(1.1)}.llv .lvt.bad{background:#FFE3E1;border-color:#F2554D;opacity:.5;animation:llvshake .4s}.llv .lvt.hint{border-color:#FFC531;box-shadow:0 0 0 7px rgba(255,197,49,.5)}.llv .lvt.off{opacity:.35}@keyframes llvglow{50%{box-shadow:0 0 0 9px rgba(108,77,246,.2)}}@keyframes llvshake{25%{transform:translateX(-9px)}75%{transform:translateX(9px)}}.llv-opts{position:absolute;left:258px;width:764px;top:460px;height:132px;display:flex;gap:18px;justify-content:center;align-items:center;flex-wrap:wrap}.port .llv-opts{left:16px;width:688px;top:auto;bottom:510px;height:auto;min-height:120px}.llv-opts .opt{padding:14px 30px;font-size:34px}.port .llv-opts .opt{font-size:38px}.llv-opts:empty{display:none}.llv-opts .opt svg{display:block;max-height:92px;width:auto;min-width:0}.llv-opts .opt figure{margin:0}.llv-opts .opt figure svg{width:170px;height:96px;max-width:none!important}.llv-opts .opt figcaption{display:none}.llv-opts .opt:has(figure){padding:6px 10px}.oldo{top:auto!important;bottom:22px}.llv-opts.oldo{left:260px}.llv-hits .hit{position:absolute;width:236px;height:236px;background:transparent;border:0;border-radius:40px}.llv-hits .hit.live,.llv-hits .hit{animation:llvglow 1.5s infinite}.llv .hit.ok,.llv .hit.bad{background:transparent!important}.llv-sub{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:max-content;max-width:900px;opacity:0;transition:opacity .15s}.llv-sub.on{opacity:1}.llv-sub span{display:block;background:rgba(255,255,255,.96);border:4px solid var(--c,#F06AA0);border-radius:30px;padding:10px 30px;font-size:29px;font-weight:700;line-height:1.3;text-align:center;text-wrap:balance}.port .llv-sub{max-width:690px;bottom:26px}.port .llv-sub span{font-size:32px;padding:12px 24px}.llv-end{position:absolute;inset:0;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;background:rgba(40,20,70,.35);animation:llvpop .4s both}.llv-end b{color:#fff;font-size:58px;text-shadow:0 4px 0 rgba(0,0,0,.25)}.llv-end button{border:0;border-radius:30px;padding:18px 44px;font-size:32px;font-weight:800;background:#fff;color:#3B2340}.llv-end .pri{background:#6C4DF6;color:#fff}.vidcard{display:flex;align-items:center;gap:14px;width:100%;text-align:start;border:0;border-radius:24px;padding:14px 18px;margin:12px 0;cursor:pointer;color:#fff;font-family:inherit;background:linear-gradient(120deg,var(--tc,#6C4DF6),#6C4DF6);box-shadow:0 6px 18px rgba(80,40,140,.25)}.vidcard .pl{width:56px;height:56px;border-radius:50%;background:#fff;color:#6C4DF6;display:grid;place-items:center;font-size:26px;flex:none}.vidcard b{display:block;font-size:1.15rem}.vidcard small{opacity:.92;font-size:.92rem}.llv-end small{color:#fff;opacity:.8;font-size:17px}'; document.head.appendChild(st);
})();
/* how a lesson video is written: a list of beats. M/S = the mascot / its friend speaks (a board function replaces the board, MA/SA add to it), Q = a question the child answers by tapping */
window.LLD = (() => {
  const R = String.raw, bt = (who, add) => (t, b) => ({ who, t, b, add });
  const E = (...a) => `<div class="lve">${a.map(s => `<div dir="ltr">$${s}$</div>`).join('')}</div>`;
  const W = (...a) => `<div class="lvw">${a.map(s => `<div>${s}</div>`).join('')}</div>`;
  const two = (...a) => `<div class="lvr">${a.map(x => `<div>${x}</div>`).join('')}</div>`, col = (...a) => `<div class="lvc">${a.join('')}</div>`;
  const tap = (i, h, c = '') => `<button type="button" class="lvt ${c}" data-t="${i}">${h}</button>`;
  const row = (...a) => `<div class="lvr">${a.join('')}</div>`;
  const sh = (nm, c = '#2F80ED') => `<svg viewBox="0 0 80 80" width="110" height="110"><g fill="${c}" fill-opacity=".85" stroke="#2B2350" stroke-width="2.5" stroke-linejoin="round">${typeof SHAPES === 'undefined' ? '' : SHAPES[nm]}</g></svg>`;
  const lab = (h, s) => `<div class="lvl">${h}<small>${s}</small></div>`;
  const tbl2 = (rows, head = 1) => `<table class="lvtb"${String(rows[0][0])[0] === '$' ? ' dir="ltr"' : ''}>${rows.map((r, i) => `<tr>${r.map(c => head && !i ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const Q = (who, t, b, o, a, yes, after) => ({ who, t, b, o, a, yes, after, q: 1 }), QA = (...x) => Object.assign(Q(...x), { add: 1 });
  return { R, M: bt('m'), S: bt('s'), MA: bt('m', 1), SA: bt('s', 1), Q, QA, E, W, two, col, row, tap, sh, lab, tbl2 };
})();
window.LLV_DATA = window.LLV_DATA || {};
