// Roanoke, "taken down": papercraft film for The Margin Notes. World: a wooded island (left), a cold sound, the island
// of Croatoan (right), and an old chart (far left). Houses fold flat because the evidence says they were taken down.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, layeredCard } from 'papercraft/lib/paperkit-3d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { boxHouse } from 'papercraft/examples/built-ground.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';
import TL from '../timeline.json';

const C = { ground: '#c6bf9d', wash: '#9ea17c', washB: '#d3caa6', sand: '#e9dcbb', clear: '#d8c898', sea: '#6f969b', deep: '#4a7580', foam: '#eee7d2', pine: '#4c6a4d', oakA: '#8a8f48', oakB: '#a9873a',
  oakC: '#6f7f4c', trunk: '#63432c', wall: '#eadfc2', thatch: '#c69c52', timber: '#6d4930', bark: '#70513a', stripped: '#ecd7a8', ink: '#2e2016', red: '#b23a26', bush: '#5f7f5c', grass: '#b7a95c', stone: '#a59a86', iron: '#565a5c', cream: '#f0e5c9', parch: '#e6d3a2' };
const day = { key: '#ffe0b4', ki: 3.0, dir: [-0.8, 0.95, 0.55] };
const moods = { ...MOODS,
  golden: { ...MOODS.golden, key: '#ffe2bd', ki: 3.0, leak: '#7a5a48', post: { ...MOODS.golden.post, exposure: 0.84, tint: [0.99, 1.0, 1.0], saturation: 0.82, haze: '#d5c8a8' } },
  dusk: { ...MOODS.dusk, lamp: 4, post: { ...MOODS.dusk.post, haze: '#8d8aa0', tint: [0.98, 0.99, 1.02], saturation: 0.8 } },
  night: { ...MOODS.night, ki: 2.0, lamp: 6, post: { ...MOODS.night.post, exposure: 0.98, saturation: 0.82, hazeAmount: 0.85 } },
  mist: { key: '#e9e6da', ki: 2.3, dir: [-0.8, 0.8, 0.5], fill: '#c4d0d4', fi: 1.05, sky: '#dfe8ea', skyG: '#8d8f86', si: 0.8, leak: '#5d6e72', post: { exposure: 0.86, tint: [0.98, 1.0, 1.01], saturation: 0.74, haze: '#cfd3cb', hazeStart: 16, hazeEnd: 60, hazeAmount: 0.62, shadowTint: '#26343a' } },
  storm: { key: '#b7c6d2', ki: 2.0, dir: [-0.8, 0.8, 0.4], fill: '#7f93a4', fi: 0.9, sky: '#7e93a6', skyG: '#333f48', si: 0.9, leak: '#2c4456', lamp: 3, glow: 1, post: { exposure: 0.82, tint: [0.96, 1.0, 1.04], saturation: 0.68, haze: '#5d6f7a', hazeStart: 14, hazeEnd: 55, hazeAmount: 0.6, vignette: 0.2, vignetteColor: '#141c24', shadowTint: '#16242e' } },
};
const H = createHarness({ size: [1920, 1080], ground: C.ground, stock: '#f5efe2', bounds: { x0: -132, x1: 150, z0: -56, z1: 36 }, view: { pitch: 42, dist: 46, target: [0, 1.5, -4] }, autoOpen: false, roam: true, crossTurn: 34, moods });
const D = P2.draw2; let rnd = P2.rng(11); const bt = (a, b) => a + rnd() * (b - a);
const sin = Math.sin, cos = Math.cos;

// ---- printed ground ----
const coast = (z) => 33 + 3 * sin(z * 0.13 + 1) + 1.4 * sin(z * 0.33);
const isW = (z) => 88 + 2.4 * sin(z * 0.17 + 2) + 1.2 * sin(z * 0.41), isE = (z) => 127 + 3 * sin(z * 0.15) + sin(z * 0.4 + 1);
const CL = { x: 0, z: -4, rx: 17, rz: 12 };
const clr = (x, z, k = 1) => ((x - CL.x) / (CL.rx * k)) ** 2 + ((z - CL.z) / (CL.rz * k)) ** 2 < 1;
const ring = (cx, cz, rx, rz, w = 0.06) => Array.from({ length: 60 }, (_, i) => { const a = i / 60 * 6.283, k = 1 + w * sin(a * 3 + 1) + w * 0.7 * sin(a * 5); return [cx + cos(a) * rx * k, cz + sin(a) * rz * k]; });
const trail = P2.pathLine([[14, 0], [20, 3], [25, 0.5], [30, 2], [38, 3]]);
// the chart (x -128..-66): the coast running top (north) to bottom (south)
const M = { x0: -127, x1: -67, z0: -44, z1: 30 };
const mp = { roanoke: [-92, -13], croatoan: [-88, 9], inland: [-112, -15] };
const mainC = (z) => -101 + 2.5 * sin(z * 0.2) + 2 * sin(z * 0.47 + 1);
const bankC = (z) => -83 + 3.2 * sin((z + 10) * 0.09) - Math.max(0, z - 4) * 0.35;
const HOUSES = [[-10, -8, 0.3, 5, 4.2], [-3.2, -11.2, 0.1, 5.4, 4], [4.4, -11, -0.1, 4.8, 4], [11, -7.6, -0.35, 5, 4.2], [-12, -0.6, 0.45, 4.6, 3.8], [12.2, -0.4, -0.45, 4.4, 3.8], [-1, -4.4, 0.05, 5, 4]];
H.printGround(({ g, ppu, X, Z, rnd, washes, torn, drifts, bandOf }) => {
  const Z0 = H.bounds.z0, Z1 = H.bounds.z1, edge = (f, o = 0) => { const a = []; for (let z = Z0 - 2; z <= Z1 + 2; z += 0.8) a.push([f(z) + o, z]); return a; };
  washes([C.wash, C.wash, C.washB, C.washB, '#b3ab84']);
  torn(ring(CL.x, CL.z, CL.rx * 0.98, CL.rz * 0.98), C.clear, 'rgba(250,240,214,0.5)');
  torn(bandOf(trail.pts, 1.3), C.sand);
  // beach, sea, the far island
  torn([...edge(coast, -5), [H.bounds.x1 + 3, Z1 + 2], [H.bounds.x1 + 3, Z0 - 2]], C.sand);
  torn([...edge(coast, 0), [H.bounds.x1 + 3, Z1 + 2], [H.bounds.x1 + 3, Z0 - 2]], C.foam);
  torn([...edge(coast, 0.7), [H.bounds.x1 + 3, Z1 + 2], [H.bounds.x1 + 3, Z0 - 2]], C.sea);
  torn([...edge(coast, 7), ...edge(isW, -7).reverse()], P2.rgba(C.deep, 0.55), 'rgba(238,231,210,0.16)');
  torn([...edge(coast, 14), ...edge(isW, -15).reverse()], P2.rgba(C.deep, 0.5), 'rgba(0,0,0,0)');
  torn([...edge(isW, -0.8), ...edge(isE, 0.8).reverse()], C.foam);
  torn([...edge(isW), ...edge(isE).reverse()], C.sand);
  torn([...edge(isW, 4.5), ...edge(isE, -5).reverse()], '#c3b98c', 'rgba(250,240,214,0.5)');
  torn(ring(106, -3, 12, 8.5), C.clear, 'rgba(250,240,214,0.5)');
  for (let k = 0; k < 2200; k++) { const z = Z0 + rnd() * (Z1 - Z0), x = 36 + rnd() * 112; if ((x < coast(z) + 1.6) || (x > isW(z) - 1.4 && x < isE(z) + 1.4)) continue;
    const l = (0.6 + rnd() * 1.6) * ppu; g.strokeStyle = k % 3 ? P2.rgba(C.foam, 0.55) : P2.rgba('#335a66', 0.55); g.lineWidth = 0.1 * ppu; g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.22 * ppu, X(x) + l / 2, Z(z)); g.stroke(); }
  for (let k = 0; k < 900; k++) { const z = Z0 + rnd() * (Z1 - Z0), x = rnd() < 0.6 ? coast(z) - rnd() * 5 : isW(z) + rnd() * 4; g.fillStyle = P2.rgba(rnd() < 0.5 ? '#b79d68' : '#fff8e6', 0.6); g.beginPath(); g.arc(X(x), Z(z), 1.4 + rnd() * 1.4, 0, 7); g.fill(); }
  // footprints coming up from the beach
  trail.pts.forEach(([x, z], i) => { if (i % 2) return; g.fillStyle = P2.rgba('#8f7850', 0.8); g.beginPath(); g.ellipse(X(x), Z(z + (i % 4 ? 0.28 : -0.28)), 0.3 * ppu, 0.13 * ppu, 0.1, 0, 7); g.fill(); });
  // where each house stood: a pale footprint with a dark sill line
  for (const [x, z, , w] of HOUSES) { g.fillStyle = P2.rgba('#b79f6a', 0.75); g.fillRect(X(x - w / 2), Z(z - 3.4), w * ppu, 3.4 * ppu); g.strokeStyle = P2.rgba(C.timber, 0.7); g.lineWidth = 0.14 * ppu; g.setLineDash([0.5 * ppu, 0.3 * ppu]); g.strokeRect(X(x - w / 2), Z(z - 3.4), w * ppu, 3.4 * ppu); g.setLineDash([]); }
  drifts((x, y) => { const wx = x / ppu + H.bounds.x0, wz = y / ppu + Z0; if ((wx > coast(wz) - 5 && wx < isW(wz) + 5) || wx > isE(wz) - 5 || wx < -60) return;
    g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#6c7448' : '#8d8a52', 0.75); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - 5 - rnd() * 5); g.stroke(); });
  // ---- the chart ----
  g.fillStyle = '#4a3323'; g.fillRect(X(H.bounds.x0), 0, (-60 - H.bounds.x0) * ppu, H.bounds.z1 * ppu * 4);
  torn([[M.x0 - 6, Z0 - 3], [M.x1 + 5, Z0 - 3], [M.x1 + 5, Z1 + 3], [M.x0 - 6, Z1 + 3]], C.parch);
  const blot = ['#d8bf86', '#efe0b8', '#dcc592']; for (let i = 0; i < 160; i++) { const x = X(M.x0 - 4 + rnd() * 68), y = rnd() * (Z1 - Z0) * ppu, r = 40 + rnd() * 160, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, P2.rgba(blot[i % 3], 0.35)); gr.addColorStop(1, P2.rgba(blot[i % 3], 0)); g.save(); g.beginPath(); g.rect(X(M.x0 - 5), 0, 70 * ppu, 9999); g.clip(); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
  torn([[M.x0 - 6, Z0 - 2], ...edge(mainC), [M.x0 - 6, Z1 + 2]], '#cdb57c', 'rgba(255,248,226,0.8)');
  const seaP = [...edge(bankC, 1.6), [M.x1 + 5, Z1 + 2], [M.x1 + 5, Z0 - 2]]; torn(seaP, '#9db1a6', 'rgba(255,248,226,0.8)');
  for (let z = Z0; z < Z1; z += 1.1) { g.strokeStyle = P2.rgba('#5f7f7c', 0.35); g.lineWidth = 2; g.beginPath(); g.moveTo(X(bankC(z) + 2.6), Z(z)); g.lineTo(X(bankC(z) + 5 + 4 * rnd()), Z(z)); g.stroke(); }
  torn(bandOf(Array.from({ length: 70 }, (_, i) => { const z = Z0 + i * (Z1 - Z0) / 69; return [bankC(z) + 0.8, z]; }), 0.75), '#cdb57c', 'rgba(255,248,226,0.7)');
  torn(ring(mp.roanoke[0], mp.roanoke[1], 2.3, 4, 0.1), '#b99a5a', 'rgba(255,248,226,0.8)');
  torn(ring(mp.croatoan[0] + 2.5, mp.croatoan[1], 5.5, 2, 0.08), '#b99a5a', 'rgba(255,248,226,0.8)');
  for (let k = 0; k < 120; k++) { const z = Z0 + rnd() * (Z1 - Z0), x = M.x0 - 3 + rnd() * 24; if (x > mainC(z) - 2) continue; g.strokeStyle = P2.rgba('#6f5a33', 0.5); g.lineWidth = 2.4; const a = X(x), b = Z(z); g.beginPath(); g.moveTo(a - 12, b); g.quadraticCurveTo(a, b - 24, a + 12, b); g.moveTo(a, b); g.lineTo(a, b + 8); g.stroke(); }
  const txt = (s, x, z, px, rot = 0, col = C.ink, sp = '0px') => { g.save(); g.translate(X(x), Z(z)); g.rotate(rot); g.font = `${px * ppu}px Georgia, serif`; g.letterSpacing = sp; g.textAlign = 'center'; g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); };
  txt('ROANOKE', -92, -18.4, 1.9, 0, C.ink, '4px'); txt('CROATOAN', -86, 14.2, 1.9, 0, C.ink, '4px'); txt('THE  MAIN', -113, 0, 2.6, -0.2, P2.rgba(C.ink, 0.7), '14px'); txt('the  sound', -95.5, 1, 1.3, -0.3, P2.rgba('#4a4a3a', 0.8)); txt('T H E   O C E A N', -73.5, -4, 1.7, Math.PI / 2, P2.rgba('#35524f', 0.8));
  // compass rose and scale
  g.save(); g.translate(X(-74), Z(20)); for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.fillStyle = i % 4 === 3 ? C.red : P2.rgba(C.ink, i % 2 ? 0.75 : 0.35); const L = (i % 4 === 3 ? 4 : i % 2 ? 3 : 2) * ppu; g.beginPath(); g.moveTo(0, -L); g.lineTo(0.35 * ppu, -0.6 * ppu); g.lineTo(-0.35 * ppu, -0.6 * ppu); g.fill(); } g.restore();
  g.strokeStyle = P2.rgba(C.red, 0.95); g.lineWidth = 0.22 * ppu; g.setLineDash([0.7 * ppu, 0.6 * ppu]); g.beginPath(); g.moveTo(X(-92), Z(-10)); g.quadraticCurveTo(X(-95), Z(0), X(-88), Z(7.5)); g.stroke(); g.setLineDash([]);
}, { ppu: 22 });


// ---- pieces ----
const all = [], G = { base: [], houses: [], palisade: [], folk: [], left: [], party: [], waves: [], armada: [], isl: [], islfolk: [], dig: [], pinC: [], pinX: [], gate: [], token: [], timber: [], rings: [], book: [] };
const yr = P2.rng(55); const put = (grp, pts, paint, o) => { const h = H.popup(pts, paint, o.yaw == null && !o.cross ? { ...o, yaw: (yr() - 0.5) * 0.34 } : o); G[grp].push(h); return h; };
const label = (g, s, x, y, size, col, font = 'Georgia, serif', bold = 'bold') => { g.save(); g.translate(x, y); g.scale(size / 100, -size / 100); g.font = `${bold} 100px ${font}`; g.textAlign = 'center'; g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); };
const piece = (w, h, draw, name) => P2.drawnPiece(draw, { w, h, name });
const mound = (w, h, l = 7, d = 0.18) => P2.roughen(P2.shape.mound(rnd, { w, h, lobes: l, depth: d }), rnd);

// stamped scenery: one print, many cards
const stamps = (n, make, cross) => Array.from({ length: n }, () => { const [pts, paint] = make(); return { pts, paint, materials: H.printed(pts, paint, { res: 0.9, cross }) }; });
const PINES = stamps(5, () => { const h = bt(8.5, 11.5); return [P2.roughen(EX.shape.pine(rnd, { w: h * 0.54, h }), rnd), EX.paintPine({ leaf: P2.shade(C.pine, bt(-0.1, 0.12)), trunk: C.trunk, ink: C.ink })]; }, true);
const OAKS = stamps(5, () => { const h = bt(7, 9); return [P2.roughen(EX.shape.tree(rnd, { w: h * 0.84, h, lobes: 8, canopy: 0.76, trunk: 0.26 }), rnd), EX.paintTree({ leaf: [C.oakA, C.oakB, C.oakC][Math.floor(rnd() * 3)], trunk: C.trunk, ink: C.ink }, { trunkTop: 0.24 })]; }, true);
const BUSH = stamps(5, () => { const w = bt(4, 6); return [mound(w, w * 0.45, 8), EX.paintBush({ leaf: [C.bush, '#7f8a4e', '#4d6d55'][Math.floor(rnd() * 3)] }, { bands: 1 })]; }, false);
const TUFT = stamps(4, () => [P2.shape.mound(rnd, { w: bt(2.6, 3.6), h: bt(1.8, 2.6), lobes: 8, depth: 0.45 }), EX.paintBush({ leaf: rnd() < 0.5 ? C.grass : '#9a9a58' }, { bands: 1, motifs: false })], false);
const ROCK = stamps(3, () => { const w = bt(2.8, 4); return [mound(w, w * 0.5, 4, 0.1), EX.paintRock({ stone: C.stone, ink: C.ink })]; }, false);
const st = (grp, set, x, z, o = {}) => { const s = set[Math.floor(rnd() * set.length)]; return put(grp, s.pts, s.paint, { x, z, materials: s.materials, scale: bt(0.85, 1.12), ...o }); };

// ---- forest, dunes, shore ----
rnd = P2.rng(77); const taken = [];
const far = (x, z, d) => taken.every(([a, b]) => Math.hypot(a - x, b - z) > d);
for (let gz = -50; gz <= 26; gz += 3.6) for (let gx = -44; gx <= 34; gx += 3.8) {
  const x = gx + bt(-1.4, 1.4), z = gz + bt(-1.4, 1.4), ed = coast(z) - x;
  if ((x > 18 && z > -15 && z < 4 && ed > 5 && x < 31 && z < -1 && (x - 22) * 0.4 - 12 < z) || ed < 1.2 || clr(x, z, 1.12) || trail.dist(x, z) < 2.4) continue;
  if (ed < 6) { if (rnd() < 0.5) st('base', TUFT, x, z, { sway: 0.8 }); continue; }
  const front = (z > 4 && Math.abs(x) < 24) || (x > 20 && z > 3);
  if (front || rnd() < 0.3) { st('base', rnd() < 0.5 ? BUSH : rnd() < 0.6 ? TUFT : ROCK, x, z, { sway: 0.5, scale: front ? bt(0.7, 0.95) : bt(0.9, 1.2) }); if (rnd() < 0.6) st('base', TUFT, x + bt(1, 2), z + bt(0.5, 1.5), { sway: 0.7, scale: 0.8 }); }
  else if (far(x, z, 3.4)) { taken.push([x, z]); st('base', rnd() < 0.62 ? PINES : OAKS, x, z, { cross: true, sway: 0.5 }); if (rnd() < 0.5) st('base', BUSH, x + bt(-1.6, 1.6), z + 1.6, { scale: 0.8 }); }
}
for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; if (sin(a) > 0.75) continue; st('base', TUFT, CL.x + cos(a) * 18.2, CL.z + sin(a) * 13.2, { sway: 0.7 }); }

// ---- the village ----
const thatch = (P) => { const { box } = P; P.gradient(P2.shade(C.thatch, 0.1), P2.shade(C.thatch, -0.12), 0); P.felt(0.8);
  for (let k = 0; k < 4; k++) P.layer((g) => { g.beginPath(); const y = box.y1 - box.h * 0.22 * k, n = 18; g.moveTo(box.x0 - 1, box.y1 + 1); g.lineTo(box.x0 - 1, y - box.h * 0.2); for (let i = 0; i <= n; i++) g.lineTo(box.x0 + box.w * i / n, y - box.h * (0.2 + (i % 2 ? 0.05 : 0))); g.lineTo(box.x1 + 1, box.y1 + 1); g.closePath(); g.fill(); }, P2.shade(C.thatch, 0.1 - (3 - k) * 0.07), { lip: 0.8 });
  P.marks('hatch', { color: P2.shade(C.thatch, -0.45), alpha: 0.35, size: 0.05, angle: 1.5 }); };
for (const [x, z, yaw, w, d] of HOUSES) { const i = HOUSES.findIndex((q) => q[0] === x && q[1] === z);
  const node = boxHouse({ w, d, wallH: 3.2, roofH: 2.9, colors: { wall: [C.wall, '#e2d2ad', '#efe4cc'][i % 3], roof: C.thatch, window: '#ffc873', door: C.timber, ink: C.ink, trim: C.timber }, paints: { roof: thatch }, windows: 2, paper: H.paper, seed: 71 + i * 4, print: H.cardOpts(x, z) });
  const h = put('houses', null, null, { node, height: 6, x, z, yaw }); H.glowing(h.group); }
// palisade: sharpened logs on an arc round the clearing, open toward the viewer at the gate
const logs = (w) => { const n = Math.round(w / 0.62); return piece(w + 0.3, 5, (g, ink) => { for (let i = 0; i < n; i++) { const x = -w / 2 + i * w / n, h = 3.5 + 0.45 * sin(i * 2.3 + w), c = P2.shade(C.bark, [0, 0.12, -0.1, 0.05][i % 4]); g.fillStyle = ink(c); D.poly(g, [[x, 0], [x + w / n + 0.02, 0], [x + w / n + 0.02, h], [x + w / n / 2, h + 0.7], [x, h]]); } g.fillStyle = ink(P2.shade(C.bark, -0.3)); D.rect(g, -w / 2, 1.0, w, 0.28); D.rect(g, -w / 2, 2.7, w, 0.28); }, 'logs' + n); };
const LOG = [logs(5.2), logs(5.4), logs(5)];
for (let i = 0; i < 17; i++) { const a = -Math.PI * 1.2 + (i / 16) * Math.PI * 1.4, x = CL.x + cos(a) * 16.2, z = CL.z + sin(a) * 11.4; const tx = -sin(a) * 16.2, tz = cos(a) * 11.4; let yaw = Math.atan2(-tz, tx); if (cos(yaw) < 0) yaw += Math.PI; put('palisade', ...LOG[i % 3], { x, z, yaw }); }
for (const [x, z, y] of [[-8.6, 7.2, 0.25], [8.2, 7.3, -0.2]]) put(x > 0 ? 'gate' : 'palisade', ...LOG[0], { x, z, yaw: y });
// the great post by the gate, bark stripped, the word cut into it; its neighbour still in its bark
const post = (word) => piece(5.2, 8.6, (g, ink) => {
  g.fillStyle = ink(C.bark); D.poly(g, [[-2.3, 0], [2.4, 0], [2.1, 1.2], [2.15, 7.4], [1.2, 8.2], [0.2, 7.8], [-0.8, 8.4], [-2.0, 7.5], [-2.1, 1.2]]);
  for (let i = 0; i < 7; i++) { g.fillStyle = ink(P2.shade(C.bark, i % 2 ? 0.3 : -0.34)); const x = -1.95 + i * 0.58; D.poly(g, [[x, 0.1], [x + 0.3, 0.1], [x + 0.42, 4], [x + 0.22, 7.3], [x - 0.04, 4]]); } g.fillStyle = ink('#3f2c1e'); D.ell(g, -0.9, 6.6, 0.4, 0.28, 0.4); g.fillStyle = ink('#8a6848'); D.ell(g, -0.9, 6.6, 0.2, 0.13, 0.4); g.fillStyle = ink('#6f8052'); D.ell(g, -1.5, 0.35, 0.8, 0.42); D.ell(g, 1.6, 0.3, 0.7, 0.36); g.fillStyle = ink(P2.shade(C.bark, -0.25)); D.poly(g, [[1.9, 6], [2.5, 7], [2.3, 7.1], [1.7, 6.5]]);
  if (word) { g.fillStyle = ink(C.stripped); D.poly(g, [[-1.95, 2.8], [1.95, 2.7], [2.02, 4.1], [1.98, 5.6], [0.4, 5.85], [-1.2, 5.6], [-2.0, 5.5], [-2.04, 4]]);
    g.fillStyle = ink('#c9a96a', 'print'); for (let k = 0; k < 5; k++) D.rect(g, -1.8 + k * 0.1, 3.05 + k * 0.5, 3.4 - k * 0.15, 0.03);
    const c = ink('#3b2413', 'print'); label(g, word, 0.0, 3.86, word.length > 4 ? 0.6 : 1.3, c); } }, 'post' + word);
const POST = [6.2, 9.2]; put('gate', ...post('CROATOAN'), { x: POST[0], z: POST[1], yaw: -0.02, level: true, res: 1.8 });
put('gate', ...post(''), { x: -7.6, z: 8.4, yaw: 0.08, level: true, scale: 0.85 });
put('gate', ...post('CRO'), { x: 24, z: -3.6, yaw: 0.1, level: true, scale: 0.8 });

// ---- people: small paper figures (no likenesses) ----
const person = (o) => piece(2.2, 3.5, (g, ink) => { const { coat, skirt, hat, cap, skin = '#e6c39c', child, cloak } = o;
  if (skirt) { g.fillStyle = ink(skirt); D.poly(g, [[-0.8, 0], [0.8, 0], [0.4, 1.5], [-0.4, 1.5]]); g.fillStyle = ink(C.cream); D.poly(g, [[-0.28, 0.1], [0.28, 0.1], [0.2, 1.4], [-0.2, 1.4]]); }
  else { g.fillStyle = ink('#3d3128'); D.rect(g, -0.42, 0, 0.34, 1.1, 0.08); D.rect(g, 0.08, 0, 0.34, 1.1, 0.08); g.fillStyle = ink(P2.shade(coat, -0.18)); D.rect(g, -0.55, 0.8, 1.1, 0.5, 0.2); }
  if (cloak) { g.fillStyle = ink(cloak); D.poly(g, [[-0.85, 0.5], [0.85, 0.5], [0.5, 2.3], [-0.5, 2.3]]); }
  g.fillStyle = ink(coat); D.rect(g, -0.75, 1.1, 0.28, 1.0, 0.12); D.rect(g, 0.47, 1.1, 0.28, 1.0, 0.12); D.rect(g, -0.5, 1.15, 1.0, 1.1, 0.2);
  g.fillStyle = ink(C.cream); D.ell(g, 0, 2.2, 0.42, 0.14); g.fillStyle = ink(skin); D.ell(g, 0, 2.58, 0.36, 0.4); D.ell(g, -0.6, 1.1, 0.13, 0.13); D.ell(g, 0.6, 1.1, 0.13, 0.13);
  g.fillStyle = ink('#2a1a10', 'print'); D.ell(g, -0.13, 2.56, 0.04, 0.055); D.ell(g, 0.13, 2.56, 0.04, 0.055);
  if (o.hair) { g.fillStyle = ink(o.hair); D.ell(g, 0, 2.82, 0.4, 0.24); D.rect(g, -0.42, 2.3, 0.14, 0.5, 0.06); D.rect(g, 0.28, 2.3, 0.14, 0.5, 0.06); }
  if (cap) { g.fillStyle = ink(cap); D.ell(g, 0, 2.85, 0.42, 0.26); } if (hat) { g.fillStyle = ink(hat); D.rect(g, -0.65, 2.74, 1.3, 0.14, 0.06); D.rect(g, -0.34, 2.8, 0.68, 0.46, 0.1); g.fillStyle = ink(C.red, 'print'); D.rect(g, -0.34, 2.88, 0.68, 0.07); }
  if (o.baby) { g.fillStyle = ink(C.cream); D.ell(g, 0.2, 1.65, 0.46, 0.26, 0.4); g.fillStyle = ink(skin); D.ell(g, 0.48, 1.8, 0.16, 0.16); }
  if (o.book) { g.fillStyle = ink(C.red); D.rect(g, -0.4, 1.3, 0.8, 0.56, 0.04); g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.34, 1.36, 0.32, 0.44); D.rect(g, 0.03, 1.36, 0.32, 0.44); } }, 'p' + JSON.stringify(o).length);
const man = (coat, hat = '#4a3a2c') => person({ coat, hat }), woman = (skirt, coat, x = {}) => person({ skirt, coat, cap: C.cream, ...x });
const FOLK = [man('#6d7a5a'), woman('#8a4b38', '#5a6a70'), man('#8a6a3c', '#3a3028'), woman('#5f6f80', '#7c5a44'), man('#5a4a5c'), woman('#7a7a4a', '#a0764c')];
const WHITE = person({ coat: '#34465a', cloak: '#25303c', hat: '#2a241f' }), MOTHER = woman('#9c5a3c', '#4f5f6a', { baby: true }), SAIL = [person({ coat: '#8b8f84', cap: C.red }), person({ coat: '#7d6a52', cap: '#3f4e58' })];
const MAT = [person({ coat: '#a97f52', skirt: '#b48c5c', hair: '#231a14', skin: '#b5835a' }), person({ coat: '#8f6b46', skirt: '#9c7648', hair: '#231a14', skin: '#b5835a' }), person({ coat: '#b99668', skirt: '#a98254', hair: '#231a14', skin: '#b5835a', book: true })];
const folkAt = [[-6, -5.4], [-4.2, 0.2], [-7.6, 2.2], [1.8, -0.4], [4.6, -5.6], [6.6, 0.8], [8.2, -3.6], [-1.4, 3.2], [3, 3.4], [-9, -2.6], [0.8, -7.4], [10, 3.6]];
folkAt.forEach(([x, z], i) => { const h = put('folk', ...FOLK[i % 6], { x, z, sway: 0.2, scale: i % 5 === 4 ? 0.62 : bt(0.8, 0.95) }); h.roam = [x, z, i]; });
const mother = put('folk', ...MOTHER, { x: 1.5, z: 5, scale: 1 }), whiteV = put('folk', ...WHITE, { x: 3.3, z: 5.2, scale: 1.05 });
const white = put('party', ...WHITE, { x: 34, z: 3, scale: 1.08 }), sail1 = put('party', ...SAIL[0], { x: 35, z: 1.6 }), sail2 = put('party', ...SAIL[1], { x: 36, z: 4 });

// ---- ships and boats ----
const shipArt = (cross, flag) => piece(12, 11.5, (g, ink) => {
  g.fillStyle = ink(C.timber); for (const [x, h] of [[-3, 9], [0.4, 10.6], [3.2, 8.2]]) D.rect(g, x - 0.12, 1.6, 0.24, h - 1.6);
  const sl = (x, y, w, h) => { g.fillStyle = ink(C.cream); D.poly(g, [[x - w / 2, y + h], [x + w / 2, y + h], [x + w / 2 + 0.25, y], [x - w / 2 + 0.25, y]]); g.fillStyle = ink('#cbbb93', 'print'); D.rect(g, x - w / 2 + 0.1, y + h * 0.5, w, 0.06); if (cross) { g.fillStyle = ink(C.red, 'print'); const a = w * 0.34, q = h * 0.36, m = y + h / 2, o = x + 0.12, e = 0.16; D.poly(g, [[o - a, m - q + e], [o - a + e, m - q], [o + a, m + q - e], [o + a - e, m + q]]); D.poly(g, [[o - a, m + q - e], [o - a + e, m + q], [o + a, m - q + e], [o + a - e, m - q]]); } };
  sl(-3, 3.2, 2.5, 2.4); sl(-3, 6, 1.9, 1.7); sl(0.4, 3.3, 3.2, 3); sl(0.4, 6.7, 2.4, 2.2); sl(3.3, 3, 2, 2.2); sl(3.3, 5.5, 1.5, 1.5);
  g.fillStyle = ink(C.red); D.poly(g, [[0.4, 10.5], [1.7, 10.2], [0.4, 9.8]]);
  g.fillStyle = ink('#59402c'); D.poly(g, [[-5.2, 3.4], [-4.2, 3.3], [-3.6, 2.2], [3.4, 2.0], [4.2, 2.9], [5.5, 3.3], [4.6, 0.6], [3.8, 0], [-4, 0], [-4.8, 1.2]]);
  g.fillStyle = ink(cross ? '#8a6a3c' : '#80613f', 'print'); D.poly(g, [[-4.8, 1.8], [4.9, 1.7], [4.8, 1.35], [-4.8, 1.45]]); g.fillStyle = ink('#221710', 'print'); for (let i = 0; i < 6; i++) D.rect(g, -3.4 + i * 1.2, 0.8, 0.36, 0.34);
}, 'ship' + cross);
const boatArt = piece(5, 3.6, (g, ink) => { [[-1.2, '#7d6a52'], [0, '#34465a'], [1.1, '#8b8f84']].forEach(([x, c]) => { g.fillStyle = ink(c); D.rect(g, x - 0.34, 0.5, 0.68, 1.15, 0.2); g.fillStyle = ink('#e0bd95'); D.ell(g, x, 1.85, 0.26, 0.3); g.fillStyle = ink('#33291f'); D.rect(g, x - 0.42, 2.02, 0.84, 0.14); D.rect(g, x - 0.22, 2.05, 0.44, 0.28); });
  g.fillStyle = ink('#6b4b31'); D.poly(g, [[-2.4, 1.1], [2.4, 1.15], [1.7, 0], [-1.7, 0]]); g.fillStyle = ink('#8d6a45', 'print'); D.rect(g, -2.1, 0.62, 4.2, 0.12); g.fillStyle = ink(C.timber); D.rect(g, 1.95, 1, 0.1, 1.5); g.fillStyle = ink('#ffd88a'); D.rect(g, 1.78, 2.2, 0.44, 0.5, 0.06); }, 'boat');
const packBoat = piece(5, 3.2, (g, ink) => { g.fillStyle = ink(C.thatch); D.rect(g, -1.5, 0.8, 1.2, 1.1); g.fillStyle = ink('#8a6a44'); D.rect(g, -0.1, 0.8, 1.5, 0.4); D.rect(g, 0, 1.2, 1.4, 0.4); g.fillStyle = ink('#8a4b38'); D.rect(g, -2, 0.8, 0.5, 1.1, 0.2); g.fillStyle = ink('#e0bd95'); D.ell(g, -1.75, 2.1, 0.25, 0.28); g.fillStyle = ink('#5a6a50'); D.rect(g, 1.45, 0.8, 0.5, 1.1, 0.2); g.fillStyle = ink('#e0bd95'); D.ell(g, 1.7, 2.1, 0.25, 0.28); g.fillStyle = ink('#6b4b31'); D.poly(g, [[-2.5, 1.1], [2.5, 1.15], [1.8, 0], [-1.8, 0]]); }, 'pack');
const ship = put('base', ...shipArt(false), { x: 56, z: -8, yaw: 0.12 });
const boats = [put('party', ...boatArt, { x: 43, z: 2, yaw: 0.15 }), put('party', ...boatArt, { x: 47, z: -2.5, yaw: -0.1, scale: 0.92 })];
const packs = [0, 1, 2].map((i) => put('timber', ...packBoat, { x: 44 + i * 5, z: 1 + i * 2, yaw: 0.1 }));
const armada = []; for (const [x, z, s] of [[58, -14, 1], [67, -8, 1.05], [75, -15, 0.9], [61, -2, 0.95], [72, 1, 1], [52, -7, 0.9], [66, -20, 0.9], [57, 6, 0.8]]) armada.push(put('armada', ...shipArt(true), { x, z, scale: s * 0.72, yaw: bt(-0.15, 0.15) }));
// storm waves: scalloped strips
const waveArt = (w, h, col) => { const pts = [[-w / 2, 0], [w / 2, 0]]; for (let i = 40; i >= 0; i--) { const u = i / 40; pts.push([-w / 2 + w * u, h * (0.4 + 0.6 * Math.abs(sin(u * Math.PI * 4 + 0.4))) * (0.45 + 0.55 * sin(u * Math.PI))]); } return [pts, (P) => { const { box } = P; P.gradient(P2.shade(col, 0.15), P2.shade(col, -0.15), 0.4); P.felt(0.6); for (let k = 1; k < 4; k++) P.layer((g) => { g.beginPath(); g.moveTo(box.x0 - 1, -1); for (let i = 0; i <= 40; i++) { const u = i / 40; g.lineTo(box.x0 + box.w * u, h * (1 - k * 0.24) * (0.4 + 0.6 * Math.abs(sin(u * Math.PI * 4 + 0.4 + k * 0.25))) * (0.45 + 0.55 * sin(u * Math.PI))); } g.lineTo(box.x1 + 1, -1); g.closePath(); g.fill(); }, P2.shade(col, k % 2 ? -0.12 : 0.1), { lip: 1 }); }]; };
const WAVES = [waveArt(15, 3.2, '#4d7482'), waveArt(13, 2.8, '#62898f'), waveArt(16, 3.6, '#3f6472')].map(([p, f]) => ({ pts: p, paint: f, materials: H.printed(p, f) }));
for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) { const s = WAVES[(r + c) % 3], x = 41 + c * 11.5 + (r % 2) * 5, z = -26 + r * 4.2; if (Math.abs(x - 58) < 4 && Math.abs(z + 7) < 2) continue; const h = put('waves', s.pts, s.paint, { x, z, materials: s.materials, yaw: bt(-0.08, 0.08) }); h.wv = [x, z, r * 1.3 + c]; }

// ---- fire in the trees ----
const flame = piece(2.4, 3, (g, ink) => { g.fillStyle = ink('#b8452a'); D.poly(g, [[-1, 0], [1, 0], [0.9, 1.2], [0.4, 1], [0.15, 2.7], [-0.3, 1.4], [-0.8, 1.8]]); g.fillStyle = ink('#ef9a3c'); D.poly(g, [[-0.6, 0], [0.6, 0], [0.4, 0.8], [0.1, 1.8], [-0.5, 0.9]]); g.fillStyle = ink('#ffe08a'); D.poly(g, [[-0.3, 0], [0.3, 0], [0, 0.9]]); }, 'flame');
const FIRE = [26, -10]; const fires = [[0, 0, 1], [1.6, 0.8, 0.8], [-1.6, 0.5, 0.75], [0.6, 1.6, 0.6]].map(([x, z, s]) => put('party', ...flame, { x: FIRE[0] + x, z: FIRE[1] + z, scale: s, sway: 1 }));
H.lamp(FIRE[0], 2, FIRE[1] + 2, 2.2, 22); H.lamp(44.8, 2.4, 2.6, 0.8, 12); H.lamp(48.6, 2.4, -2, 0.7, 11);

// ---- the token: a doorpost, the name, a cross ----
const tokenA = piece(5, 7, (g, ink) => { g.fillStyle = ink(C.bark); D.rect(g, -2.1, 0, 4.2, 6.4, 0.3); g.fillStyle = ink(C.stripped); D.rect(g, -1.75, 1.6, 3.5, 1.9, 0.2); g.fillStyle = ink('#3b2413', 'print'); label(g, 'the name', 0, 2.55, 0.72, ink('#3b2413', 'print'), 'Georgia, serif', 'italic'); label(g, 'of the place', 0, 1.9, 0.56, ink('#3b2413', 'print'), 'Georgia, serif', 'italic'); }, 'tokenA');
const tokenB = piece(5, 7, (g, ink) => { g.fillStyle = ink(C.bark); D.rect(g, -2.1, 0, 4.2, 6.4, 0.3); g.fillStyle = ink(C.stripped); D.rect(g, -1.75, 1.6, 3.5, 3.9, 0.2); label(g, 'in danger', 0, 2.0, 0.6, ink('#3b2413', 'print'), 'Georgia, serif', 'italic'); g.fillStyle = ink(C.red, 'print'); D.rect(g, -0.17, 2.8, 0.34, 2.3); D.rect(g, -0.85, 3.95, 1.7, 0.34); }, 'tokenB');
put('token', ...tokenA, { x: -3.2, z: 8.6, yaw: 0.1, level: true, res: 1.5 }); put('token', ...tokenB, { x: 3.2, z: 8.6, yaw: -0.1, level: true, res: 1.5 });

// ---- what stayed / timber ----
const bars = piece(4, 1.6, (g, ink) => { for (let i = 0; i < 4; i++) { g.fillStyle = ink(P2.shade(C.iron, i * 0.1 - 0.1)); D.poly(g, [[-1.8 + i * 0.15, i * 0.3], [1.7 - i * 0.2, i * 0.3 + 0.12], [1.7 - i * 0.2, i * 0.3 + 0.42], [-1.8 + i * 0.15, i * 0.3 + 0.32]]); } }, 'bars');
const shot = piece(3, 1.6, (g, ink) => { [[-0.8, 0.4], [0, 0.4], [0.8, 0.4], [-0.4, 1.02], [0.4, 1.02]].forEach(([x, y], i) => { g.fillStyle = ink(P2.shade('#4a4c4e', i * 0.07)); D.ell(g, x, y, 0.42, 0.42); }); }, 'shot');
const chest = piece(3.4, 2.8, (g, ink) => { g.fillStyle = ink('#5c3d28'); D.poly(g, [[-1.4, 1.3], [1.4, 1.5], [1.2, 2.5], [-1.5, 2.2]]); g.fillStyle = ink('#7d5636'); D.rect(g, -1.5, 0, 3, 1.4, 0.06); g.fillStyle = ink(C.iron, 'print'); D.rect(g, -1.5, 0.9, 3, 0.14); D.rect(g, -1, 0, 0.2, 1.4); D.rect(g, 0.8, 0, 0.2, 1.4); }, 'chest');
const armour = piece(2.6, 3, (g, ink) => { g.fillStyle = ink('#8a6f58'); D.poly(g, [[-0.9, 0.2], [0.9, 0], [1.1, 1.6], [0.6, 2.2], [-0.6, 2.2], [-1.1, 1.7]]); g.fillStyle = ink('#a5532f', 'print'); D.ell(g, 0.4, 0.8, 0.4, 0.3); D.ell(g, -0.5, 1.5, 0.3, 0.35); D.ell(g, 0.2, 1.8, 0.2, 0.2); g.fillStyle = ink('#5c4a3c', 'print'); D.rect(g, -0.05, 0.2, 0.1, 1.9); g.fillStyle = ink('#79614c'); D.ell(g, -0.1, 2.4, 0.5, 0.4); }, 'armour');
const book = piece(3.2, 2.2, (g, ink) => { g.fillStyle = ink('#6a3a2c'); D.poly(g, [[-1.5, 0.1], [1.5, 0], [1.4, 1.5], [0, 1.2], [-1.4, 1.6]]); g.fillStyle = ink(C.cream); D.poly(g, [[-1.3, 0.3], [-0.05, 0.2], [-0.05, 1.5], [-0.5, 1.4], [-0.9, 1.75], [-1.25, 1.5]]); D.poly(g, [[0.05, 0.2], [1.3, 0.2], [1.25, 1.4], [0.8, 1.7], [0.05, 1.4]]); g.fillStyle = ink('#8a7a5c', 'print'); for (let i = 0; i < 5; i++) { D.rect(g, -1.1, 0.5 + i * 0.18, 0.85, 0.05); D.rect(g, 0.2, 0.5 + i * 0.18, 0.85, 0.05); } }, 'book');
for (const [p, x, z, y, s] of [[bars, -3.2, 2.2, 0.2, 1.1], [bars, -5.2, 0.6, -0.3, 0.9], [shot, -0.2, 3.2, 0, 1], [shot, -7, 3, 0.2, 0.8], [chest, 3.4, 2, -0.2, 1.1], [chest, 6, 0.4, 0.2, 0.9], [armour, 5.6, 3.6, -0.15, 1], [book, 1.6, 4.4, 0.15, 0.85], [book, 8, 2.6, -0.3, 0.75]]) put('left', ...p, { x, z, yaw: y, scale: s });
rnd = P2.rng(5); for (let i = 0; i < 34; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.85; st('left', TUFT, CL.x + cos(a) * 14 * r, CL.z + 1 + sin(a) * 9 * r, { scale: bt(0.4, 0.7), sway: 0.8 }); }
// the tree-ring slice
const ringsArt = (() => { const pts = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * 6.283 - 1.57; return [cos(a) * 4, 4 + sin(a) * 4]; }).map(([x, y]) => [x, y < 0.15 ? 0 : y]); return [pts, (P) => { P.fill(C.bark); let r = 3.75, i = 0; while (r > 0.25) { const dry = i > 5 && i < 9; const col = dry ? (i % 2 ? '#8f3a24' : C.red) : i % 2 ? '#d9b878' : '#ecd4a0', rr = r; P.layer((g) => { g.beginPath(); g.ellipse(0, 4, rr, rr, 0, 0, 7); g.fill(); }, col, { lip: 0.6 }); r -= dry ? 0.11 : 0.32; i++; } }]; })();
put('rings', ...ringsArt, { x: -12, z: 13, yaw: 0.06, level: true, res: 1.4 });
for (let i = 0; i < 9; i++) st('rings', i % 2 ? TUFT : ROCK, -12 + (i - 4) * 1.7, 14.4 + (i % 3) * 0.8, { scale: 0.55 });

// ---- Croatoan: mat-covered longhouses, people, later the dig ----
const archPts = (w, h) => { const p = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; p.push([cos(a) * w / 2, h * 0.35 + sin(a) * h * 0.65]); } return p; };
const matPaint = (front) => (P) => { const { box } = P, c = '#b89a62'; P.gradient(P2.shade(c, 0.12), P2.shade(c, -0.12), 0.5); P.felt(0.7); for (let k = 0; k < 4; k++) P.layer((g) => g.fillRect(box.x0 - 1, box.y0 + box.h * k * 0.25, box.w + 2, box.h * 0.22), P2.shade(c, k % 2 ? -0.1 : 0.06), { lip: 0.8 }); P.marks('hatch', { color: '#5c4522', alpha: 0.4, size: 0.05, angle: 0.8 }); if (front) P.layer((g) => { g.beginPath(); g.moveTo(-0.9, -0.1); g.lineTo(-0.9, 1.5); g.quadraticCurveTo(0, 2.6, 0.9, 1.5); g.lineTo(0.9, -0.1); g.fill(); }, '#4a3320', { lip: 0.6 }); };
const longhouse = (x, z, yaw, w = 5.4, h = 4.2) => { const n = 7; for (let i = 0; i < n; i++) { const d = i * 0.95; const s = archPts(w * (i === n - 1 ? 1.02 : 1), h); put('isl', s, matPaint(i === n - 1), { x: x + sin(yaw) * d, z: z + cos(yaw) * d, yaw, level: true }); } };
longhouse(98, -11, 0.35); longhouse(107, -13, 0.0); longhouse(115, -9, -0.4, 5, 4);
for (const [x, z, p, s] of [[103, -1, 0, 0.95], [106.5, 0.5, 1, 0.9], [112, -2, 0, 0.9], [99.5, 0.8, 1, 0.85]]) put('islfolk', ...MAT[p], { x, z, scale: s, sway: 0.2 });
const bookMan = put('book', ...MAT[2], { x: 105, z: 2.6, scale: 1.05, sway: 0.2 });
for (const [x, z, p, s] of [[101.5, 1.2, 1, 0.9], [108.6, 1.4, 2, 0.95], [110.3, 2.2, 4, 0.9], [104, 3.2, 3, 0.62]]) put('islfolk', ...FOLK[p], { x, z, scale: s, sway: 0.2 });
const anvil = piece(3.4, 2.6, (g, ink) => { g.fillStyle = ink('#6b4b31'); D.rect(g, -0.7, 0, 1.4, 1, 0.1); g.fillStyle = ink('#4c5052'); D.poly(g, [[-1.5, 2.1], [1.2, 2.1], [1.2, 1.7], [0.6, 1.5], [0.6, 1], [-0.6, 1], [-0.6, 1.5], [-1, 1.7]]); g.fillStyle = ink('#e8783a', 'print'); D.rect(g, -0.5, 2.0, 1.1, 0.12); }, 'anvil');
const scale = (() => { const w = 4.2; return [mound(w, 1.5, 5, 0.1), (P) => { P.fill('#5b4a40'); P.marks('dot', { color: '#c9703a', alpha: 0.9, size: 0.06, density: 1.4 }); P.marks('dot', { color: '#22252a', alpha: 0.9, size: 0.07, density: 1.4 }); P.innerShade('#1a1210', { alpha: 0.4, blurPx: 8 }); }]; })();
put('dig', ...anvil, { x: 103, z: 5.4, scale: 1.1 }); put('dig', ...scale, { x: 107, z: 5.4 }); put('dig', ...scale, { x: 109.6, z: 4.6, scale: 0.8 });
rnd = P2.rng(9); for (let i = 0; i < 150; i++) { const z = bt(-44, 26), x = bt(isW(z) + 1.5, isE(z) - 2); const inC = ((x - 106) / 13.5) ** 2 + ((z + 3) / 10) ** 2 < 1; if (inC || (z > 5 && Math.abs(x - 106) < 12 && z < 9)) continue; const e = Math.min(x - isW(z), isE(z) - x); if (e < 5) st('base', TUFT, x, z, { sway: 0.8, scale: bt(0.6, 0.9) }); else if (z < 1 && far(x, z, 3.2)) { taken.push([x, z]); st('base', rnd() < 0.5 ? OAKS : PINES, x, z, { cross: true, sway: 0.5, scale: bt(0.7, 0.95) }); } else st('base', rnd() < 0.6 ? BUSH : ROCK, x, z, { scale: bt(0.6, 0.85) }); }
for (const [p, x, z, sc] of [[chest, 96, 2.5, 0.6], [bars, 112.5, 1.2, 0.55], [packBoat, 91, 9, 0.9]]) put('isl', ...p, { x, z, scale: sc }); for (let i = 0; i < 12; i++) st('base', TUFT, 96 + i * 1.8 + bt(-0.5, 0.5), bt(7.5, 10), { scale: bt(0.45, 0.65), sway: 0.8 }); for (const [x, z] of [[98, 7], [112, 7.5], [116, 3]]) st('base', BUSH, x, z, { scale: 0.7 });

// ---- chart pins ----
const pin = (s, col) => piece(13, 6.4, (g, ink) => { g.fillStyle = ink(C.timber); D.rect(g, -0.14, 0, 0.28, 4.2); g.fillStyle = ink(col); D.poly(g, [[-0.1, 5.6], [6, 5.6], [5.3, 4.5], [6, 3.4], [-0.1, 3.4]]); label(g, s, 2.6, 4.15, 1.25, ink(C.cream, 'print')); }, 'pin' + s);
put('base', ...pin('1587', '#4f6250'), { x: mp.roanoke[0], z: mp.roanoke[1] + 1, yaw: 0, level: true, res: 1.5 });
put('pinC', ...pin('friends', C.red), { x: mp.croatoan[0] + 1, z: mp.croatoan[1], yaw: 0, level: true, res: 1.5 });
put('pinX', ...pin('pottery', '#5d5068'), { x: mp.inland[0], z: mp.inland[1], yaw: 0, level: true, res: 1.5 });
const mapBoat = put('base', ...boatArt, { x: -92, z: -8, scale: 0.75 });
for (const [x, z] of [[-118, -24], [-109, -30], [-121, 8], [-113, 14], [-106, 22], [-118, 22], [-108, -5], [-122, -8]]) st('base', rnd() < 0.5 ? PINES : OAKS, x, z, { cross: true, scale: 0.4 });

// ---- film ----
const T = {}; for (const s of TL.scenes) T[s.id] = { a: s.from / 30, d: s.dur / 30 };
const at = (id, f) => T[id].a + T[id].d * f, END = TL.total / 30;
const state = (t, names, open, gap = 0.12, hard = false) => H.cue(t, () => names.forEach((n) => G[n].forEach((h, i) => { if (hard) { h.reset(open ? 1 : 0); h.group.visible = !!open; } else { if (open) { h.reset(0); h.group.visible = true; } H.fold(h, open, i * gap); } })));
const hide = (t, ...n) => state(t, n, false, 0, true), show = (t, ...n) => state(t, n, true, 0, true);
show(0, 'base', 'palisade', 'party', 'left', 'isl', 'islfolk'); hide(0, 'gate', 'houses', 'folk', 'waves', 'armada', 'dig', 'pinC', 'pinX', 'token', 'timber', 'rings', 'book');
hide(at('landing', 0), 'palisade', 'left', 'party', 'folk');
state(at('landing', 0.3), ['houses'], true, 0.55); state(at('landing', 0.5), ['folk'], true, 0.3);
state(at('plan', 0.5), ['token'], true, 1.6);
hide(at('armada', 0), 'token'); state(at('armada', 0.2), ['armada'], true, 0.35);
hide(at('word', 0), 'armada', 'houses', 'folk'); show(at('word', 0), 'palisade', 'left', 'party', 'gate');
hide(at('houses', 0), 'left', 'party', 'palisade', 'gate'); show(at('houses', 0), 'houses', 'folk');
H.cue(at('houses', 0.5), () => G.houses.forEach((h, i) => H.fold(h, false, i * 0.7))); state(at('houses', 0.82), ['folk'], false, 0.1);
hide(at('left', 0), 'houses', 'folk'); show(at('left', 0), 'palisade'); state(at('left', 0.02), ['left'], true, 0.14);
show(at('joy', 0), 'party', 'left', 'gate'); hide(at('storm', 0), 'party', 'gate'); state(at('joy', 0.52), ['pinC'], true, 0);
state(at('storm', 0.22), ['waves'], true, 0.05);
hide(at('ground', 0), 'waves', 'party'); state(at('ground', 0.04), ['rings'], true, 0.1); state(at('ground', 0.62), ['dig'], true, 0.5);
hide(at('doubt', 0), 'rings'); hide(at('lawson', 0), 'dig'); state(at('doubt', 0.5), ['pinX'], true, 0);
state(at('lawson', 0.2), ['book'], true, 0);
hide(at('end', 0), 'palisade', 'left', 'gate', 'dig'); show(at('end', 0), 'houses', 'folk', 'timber'); H.cue(at('end', 0.08), () => { G.houses.forEach((h, i) => H.fold(h, false, i * 0.28)); G.folk.forEach((h, i) => H.fold(h, false, 1.2 + i * 0.12)); });
show(at('end', 0.6), 'palisade', 'left', 'gate'); hide(at('end', 0.6), 'houses', 'folk');

// shots: [scene, start fraction, mood, from {t, az(deg), p, d}, to]
const S = (x, y, z, az, p, d) => ({ t: [x, y, z], az, p, d });
const SH = [
  ['night', 0, 'night', S(46, 1.2, -1, 16, 40, 44), S(45, 1.4, 0, 6, 33, 30)],
  ['night', 0.42, 'night', S(29, 2, -6, -18, 36, 40), S(27, 2.2, -8, -8, 33, 25)],
  ['night', 0.66, 'night', S(44, 1.2, 1.5, -14, 28, 17), S(45.5, 1.6, 0.5, 8, 40, 40)],
  ['morning', 0, 'mist', S(33, 1.5, 2.5, 22, 40, 34), S(28, 1.5, 1.5, 8, 36, 24)],
  ['morning', 0.5, 'mist', S(26.5, 1.6, -9, 12, 34, 22), S(26, 1.8, -9, -4, 36, 27)],
  ['morning', 0.7, 'mist', S(2, 1.2, 2, 10, 34, 34), S(0, 1.2, -3, -6, 42, 46)],
  ['claim', 0, 'dusk', S(4, 2.5, 4, -24, 33, 34), S(0, 2, -3, -4, 38, 42)],
  ['claim', 0.5, 'dusk', S(2, 1.4, -3, 22, 46, 40), S(3, 2, 2, 8, 34, 28)],
  ['landing', 0, 'golden', S(52, 3, -6, 20, 36, 46), S(42, 2, -2, 8, 36, 38)],
  ['landing', 0.28, 'golden', S(0, 1.5, -4, -16, 40, 44), S(0, 1.8, -5, 10, 38, 36)],
  ['landing', 0.66, 'golden', S(-5, 1.8, -3, 24, 33, 24), S(3, 1.6, -3, 6, 36, 28)],
  ['plan', 0, 'golden', S(2.2, 1.5, 4.5, 14, 28, 12.5), S(2.2, 1.6, 4, -6, 32, 18)],
  ['plan', 0.46, 'golden', S(0, 3.2, 8.4, 10, 24, 24), S(0, 3.2, 8.4, -6, 22, 18)],
  ['armada', 0, 'storm', S(63, 2.5, -6, -18, 36, 40), S(66, 2.5, -7, 10, 38, 50)],
  ['word', 0, 'mist', S(0, 2, 4, 18, 36, 38), S(5.4, 3.6, 8.6, 6, 24, 21)],
  ['word', 0.45, 'mist', S(6.2, 4.1, 9.2, -8, 14, 15), S(6.2, 4.2, 9.2, 4, 12, 10.5)],
  ['houses', 0, 'golden', S(-4, 2, -6, 18, 34, 26), S(1, 2, -7, 4, 36, 30)],
  ['houses', 0.46, 'golden', S(0, 2, -6, -10, 38, 38), S(0, 1, -5, 8, 42, 42)],
  ['left', 0, 'mist', S(-4, 0.8, 2, 14, 32, 14), S(0, 0.8, 2.8, 6, 34, 17)],
  ['left', 0.55, 'mist', S(5.2, 1.0, 2.6, -14, 28, 13), S(4, 1.1, 2.6, 4, 36, 21)],
  ['joy', 0, 'golden', S(3.6, 2.6, 10, -12, 22, 18), S(4.4, 2.8, 10, 8, 26, 22)],
  ['joy', 0.36, 'golden', S(-92, 1, -8, 6, 48, 40), S(-89, 1, 8, -4, 48, 40)],
  ['storm', 0, 'storm', S(55, 3, -7, 18, 34, 42), S(57, 3.5, -8, -2, 30, 33)],
  ['storm', 0.55, 'storm', S(58, 3, -8, 8, 30, 30), S(66, 2.5, -10, 22, 40, 52)],
  ['ground', 0, 'golden', S(-12, 3.6, 13, 14, 26, 25), S(-12, 3.8, 13, -8, 22, 18)],
  ['ground', 0.36, 'golden', S(107, 2, -6, 22, 38, 48), S(106, 1.8, -4, 4, 37, 36)],
  ['ground', 0.6, 'golden', S(105, 1.2, 4.6, -12, 30, 18), S(106.5, 1.2, 4.6, 8, 28, 14)],
  ['doubt', 0, 'golden', S(-88, 1, 11, 8, 47, 38), S(-90, 1, 8, 2, 48, 44)],
  ['doubt', 0.44, 'golden', S(-106, 1, -10, -8, 44, 38), S(-98, 1, 0, 4, 50, 54)],
  ['lawson', 0, 'dusk', S(104, 1.8, -4, -16, 35, 38), S(105, 1.6, 0.5, 4, 32, 22)],
  ['lawson', 0.6, 'dusk', S(105, 1.6, 1.6, 12, 26, 13), S(105, 1.6, 2, -2, 27, 15)],
  ['end', 0, 'golden', S(0, 1.6, -5, 12, 38, 38), S(1, 1.2, -4, -6, 40, 42)],
  ['end', 0.32, 'golden', S(48, 1.2, 3, -14, 38, 34), S(56, 1.2, 2, 8, 40, 40)],
  ['end', 0.6, 'dusk', S(3.5, 2.4, 5, -12, 36, 38), S(6.2, 4.1, 9.2, 4, 14, 11.5)],
].map(([s, f, mood, a, b]) => ({ t0: at(s, f), mood, a, b, s }));
SH.forEach((q, i) => { q.t1 = i + 1 < SH.length ? SH[i + 1].t0 : END; });
const ez = (x) => { x = Math.min(1, Math.max(0, x)); return 0.35 * x + 0.65 * x * x * (3 - 2 * x); };
let curMood = '';
H.onRestart(() => { curMood = ''; });
H.setCameraController((t, dt, ctx) => {
  let q = SH[0]; for (const s of SH) if (t >= s.t0) q = s;
  const u = ez((t - q.t0) / (q.t1 - q.t0)), L = (a, b) => a + (b - a) * u, tg = q.a.t.map((v, i) => L(v, q.b.t[i]));
  const az = (L(q.a.az, q.b.az) + sin(t * 0.5) * 0.25) * Math.PI / 180, p = L(q.a.p, q.b.p) * Math.PI / 180, d = L(q.a.d, q.b.d);
  ctx.target.set(...tg); ctx.camera.position.set(tg[0] + sin(az) * cos(p) * d, tg[1] + sin(p) * d, tg[2] + cos(az) * cos(p) * d); ctx.camera.lookAt(ctx.target);
  ctx.setFocus(...tg); ctx.post.o.focusBand = d < 20 ? 0.42 : 0.36; ctx.post.o.ramp = 0.42; ctx.post.o.maxBlur = 11;
  ctx.fitShadow(ctx.lights, ctx.target);
  if (q.mood !== curMood) { curMood = q.mood; } H.mixMood(q.mood, q.mood, 0); ctx.fitShadow(ctx.lights, ctx.target);
  rain.visible = q.s === 'storm'; birds = q.mood !== 'night';
});
let birds = true;
// rain: thin paper slips
const T3 = H.THREE, rain = new T3.InstancedMesh(new T3.PlaneGeometry(0.045, 1.1), new T3.MeshBasicMaterial({ color: '#c9d6dc', transparent: true, opacity: 0.55 }), 420); rain.frustumCulled = false; rain.visible = false; rain.name = 'life'; H.scene.add(rain);
const _m = new T3.Object3D(), rr = P2.rng(4), drops = Array.from({ length: 420 }, () => [rr(), rr(), rr()]);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3, seed: 7 });
life.fallers({ count: 14, cut: 'leaf', colors: [C.oakB, '#b7773a', '#8d8a48'], size: [0.12, 0.2] }); life.flock({ size: 5, every: 13, cross: 12 }); life.cloudShadows({ count: 3, alpha: 0.1 });
life.puffs({ at: [[FIRE[0], 3, FIRE[1]], [107, 5, -8]], perEmitter: 3, size: [0.14, 0.32] });
life.reset(H.target); H.onRestart(() => life.reset(H.target));
const pos = (h, x, z, y) => { h.group.position.x = x; h.group.position.z = z; h.x = x; h.z = z; if (y != null) h.group.position.y = y; };
H.onStep((t, dt) => {
  life.update(dt, H.target);
  const storm = t >= at('storm', 0) && t < at('ground', 0);
  boats.forEach((h, i) => { pos(h, (i ? 48 : 43.5) - Math.min(t, T.morning.a) * 0.07 + sin(t * 0.5 + i) * 0.2, i ? -2.5 : 2, 0.1 + sin(t * 1.4 + i * 2) * 0.12); h.group.rotation.z = sin(t * 1.1 + i) * 0.05; });
  const k = storm ? 1 : 0; ship.group.rotation.z = sin(t * (0.8 + k * 0.7)) * (0.025 + k * 0.13); ship.group.position.y = 0.2 + sin(t * 1.2) * (0.1 + k * 0.5);
  if (t >= at('landing', 0) && t < at('plan', 0)) pos(ship, 50 - (t - at('landing', 0)) * 0.25, -6); else if (storm) pos(ship, 57 + Math.max(0, t - at('storm', 0.5)) * 1.1, -8); else pos(ship, 56, -8);
  ship.group.visible = !(t >= at('armada', 0) && t < at('word', 0)) && t < at('ground', 0);
  for (const h of G.waves) { const [x, z, p] = h.wv; h.group.position.x = x + sin(t * 1.1 + p) * 1.5; h.group.position.y = Math.sin(t * 1.7 + p) * 0.4 - 0.15; }
  armada.forEach((h, i) => { h.group.position.y = 0.15 + sin(t * 1.3 + i) * 0.12; h.group.rotation.z = sin(t * 0.9 + i * 1.7) * 0.03; if (t > at('armada', 0)) h.group.position.x = h.x - (t - at('armada', 0)) * 0.4; });
  packs.forEach((h, i) => { const w = Math.max(0, t - at('end', 0.3)); pos(h, 42 + i * 5.5 + w * 1.5, 0.5 + i * 2.2, 0.1 + sin(t * 1.5 + i) * 0.12); h.group.rotation.z = sin(t * 1.2 + i) * 0.05; });
  // White and two sailors
  const walk = (h, pts, u, bob) => { const n = pts.length - 1, f = Math.min(0.9999, Math.max(0, u)) * n, i = Math.floor(f), w = f - i; pos(h, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * w, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * w); h.group.rotation.z = u > 0 && u < 1 ? sin(t * 7 + bob) * 0.07 : 0; };
  if (t < at('claim', 0)) { const u = (t - T.morning.a) / T.morning.d, vis = t >= T.morning.a; [white, sail1, sail2].forEach((h) => { h.group.visible = vis; });
    walk(white, [[34, 3], [28, 1.2], [24.5, 2]], u / 0.6, 0); walk(sail1, [[36, 2.2], [30, 0.6], [26.4, 0.6]], u / 0.6, 1); walk(sail2, [[36.5, 4], [30.6, 3], [27, 3.4]], u / 0.6, 2); if (u > 0.7) { pos(white, 1, 3); pos(sail1, 3.4, 2); pos(sail2, -1.6, 2.2); } }
  else { pos(white, 2.6, 10.4); pos(sail1, 0.2, 9.4); pos(sail2, -1.4, 10.4); [white, sail1, sail2].forEach((h) => { h.group.visible = (t >= at('word', 0) && t < at('houses', 0)) || (t >= at('joy', 0) && t < at('storm', 0)); }); white.group.rotation.z = sail1.group.rotation.z = sail2.group.rotation.z = 0; }
  fires.forEach((h, i) => { h.group.rotation.z = sin(t * 5 + i * 2) * 0.05; h.group.scale.y = 1 + 0.1 * sin(t * 6.3 + i); });
  for (const h of G.folk) if (h.roam) { const [x, z, i] = h.roam; pos(h, x + sin(t * 0.35 + i) * 0.9, z + sin(t * 0.27 + i * 2) * 0.4); h.group.rotation.z = sin(t * 4 + i) * 0.04; }
  mother.group.rotation.z = sin(t * 1.6) * 0.03;
  { const u = Math.min(1, Math.max(0, (t - at('joy', 0.55)) / 5)), e = u * u * (3 - 2 * u), a = [-92, -9], b = [-95.5, 0], c = [-89.5, 6.6]; pos(mapBoat, (1 - e) ** 2 * a[0] + 2 * e * (1 - e) * b[0] + e * e * c[0], (1 - e) ** 2 * a[1] + 2 * e * (1 - e) * b[1] + e * e * c[1], 0.1); }
  if (rain.visible) { drops.forEach(([a, b, c], i) => { _m.position.set(H.target.x + (a - 0.5) * 44 - ((t * 5) % 4), ((c * 14 - t * 22) % 14 + 14) % 14, H.target.z + (b - 0.5) * 34); _m.rotation.z = -0.22; _m.updateMatrix(); rain.setMatrixAt(i, _m.matrix); }); rain.instanceMatrix.needsUpdate = true; }
});
H.start();
window.__film = { END, SH: SH.map((s) => [s.t0, s.t1, s.s]), total: TL.total };
