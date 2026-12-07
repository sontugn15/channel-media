// First Emperor's tomb: papercraft film. Sets on one sheet: Ming silk (-165), court (-85), pit of the army (0), the hill (80), the palace below (165).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, boxFold } from 'papercraft/lib/paperkit-3d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';
import TL from './timeline.json';
const C = { ground: '#cdb98f', loess: '#c9a870', pit: '#a77f4e', wallE: '#b98f5a', jade: '#3f8f74', jadeD: '#2c6b58', verm: '#c4392a', gold: '#dba63a', azure: '#3f78b0', purple: '#7a4b98', pink: '#e2a08c', cream: '#f2e6cb', ink: '#2b1d16', clay: '#a5937c', clayD: '#857360', black: '#2a2326', silver: '#c9d2d8', grass: '#7f9c50', skin: '#eab79b', wood: '#7b4c2e' };
const moods = { ...MOODS,
  golden: { ...MOODS.golden, key: '#ffe3bd', ki: 3.1, fi: 1.05, si: 0.6, leak: '#946a50', post: { ...MOODS.golden.post, exposure: 0.94, tint: [1, 1, 0.99], saturation: 0.98, haze: '#dcc59a' } },
  dust: { key: '#ffe9c8', ki: 2.8, dir: [-0.8, 0.85, 0.5], fill: '#e0d4bc', fi: 1.2, sky: '#f3e6cc', skyG: '#a08862', si: 0.8, leak: '#7b5638', post: { exposure: 0.84, tint: [1, 1, 1], saturation: 0.95, haze: '#dcc8a0', hazeStart: 22, hazeEnd: 70, hazeAmount: 0.45 } },
  grey: { key: '#e6e4dc', ki: 2.2, dir: [-0.8, 0.8, 0.5], fill: '#c2c8ca', fi: 1.0, sky: '#d8dde0', skyG: '#8a8880', si: 0.8, leak: '#5e6468', post: { exposure: 0.84, tint: [0.99, 1, 1.01], saturation: 0.72, haze: '#c8c8c0', hazeStart: 18, hazeEnd: 60, hazeAmount: 0.5, shadowTint: '#2a3034' } },
  dusk: { ...MOODS.dusk, lamp: 4, post: { ...MOODS.dusk.post, haze: '#8d8aa0', tint: [0.99, 0.99, 1.02], saturation: 0.9 } },
  tomb: { ...MOODS.night, key: '#9fb4e8', ki: 1.9, fill: '#7a7fc0', fi: 0.9, sky: '#4456a0', si: 0.9, leak: '#1c2458', lamp: 9, glow: 1.6, post: { ...MOODS.night.post, exposure: 1.2, saturation: 1.08, haze: '#0a0e26', hazeStart: 16, hazeEnd: 50, hazeAmount: 0.92 } },
};
const X = { silk: -165, court: -85, pit: 0, hill: 82, tomb: 168 };
const H = createHarness({ size: [1920, 1080], ground: C.ground, stock: '#f6efdf', bounds: { x0: -205, x1: 212, z0: -58, z1: 36 }, view: { pitch: 42, dist: 46, target: [0, 1.5, -4] }, autoOpen: false, roam: true, crossTurn: 34, moods });
const D = P2.draw2, { sin, cos } = Math; let rnd = P2.rng(21); const bt = (a, b) => a + rnd() * (b - a);
const ringP = (cx, cz, rx, rz, w = 0.06) => Array.from({ length: 64 }, (_, i) => { const a = i / 64 * 6.283, k = 1 + w * sin(a * 3 + 1) + w * 0.7 * sin(a * 5); return [cx + cos(a) * rx * k, cz + sin(a) * rz * k]; });
const ROWS = [-15.5, -12, -8.5, -5, -1.5, 2, 5.5, 9];
const rivA = P2.pathLine([[140, -12], [152, -16], [160, -8], [170, -12], [180, -5], [190, -8], [198, -2]]), rivB = P2.pathLine([[140, 4], [150, 1], [160, 5], [170, 1.5], [181, 6], [189, 0], [198, 1]]);
const pathC = P2.pathLine([[-85, 34], [-85.6, 20], [-84.6, 8], [-85, -6]]);
H.printGround(({ g, ppu, X: GX, Z, rnd, washes, torn, bandOf, drifts }) => {
  const Z0 = H.bounds.z0, Z1 = H.bounds.z1, rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  washes(['#bda679', '#d9c79b', '#c8b184', '#b9a676']);
  // Ming hall: warm grey slabs, a red carpet
  torn(rect(-207, -128, Z0 - 3, Z1 + 3), '#b7ad9d'); g.strokeStyle = P2.rgba('#7d7265', 0.5); g.lineWidth = 3; for (let x = -206; x < -128; x += 4) for (let z = Z0; z < Z1; z += 4) g.strokeRect(GX(x + (Math.round(z / 4) % 2 ? 2 : 0)), Z(z), 4 * ppu, 4 * ppu);
  torn(rect(-173, -157, -24, 34), '#9c3527'); for (let z = -22; z < 34; z += 3) { g.strokeStyle = P2.rgba(C.gold, 0.8); g.lineWidth = 4; g.beginPath(); g.arc(GX(-165), Z(z), 1.1 * ppu, 0, 7); g.stroke(); }
  // court: pale stone terrace with a red and gold road
  torn(rect(-127, -44, Z0 - 3, Z1 + 3), '#dccfae'); torn(ringP(-85, -6, 34, 24, 0.02), '#e8dcc0'); g.strokeStyle = P2.rgba('#a8966d', 0.55); g.lineWidth = 3; for (let x = -126; x < -44; x += 3.4) for (let z = Z0; z < Z1; z += 3.4) g.strokeRect(GX(x), Z(z), 3.4 * ppu, 3.4 * ppu);
  torn(bandOf(pathC.pts, 3), C.verm, 'rgba(250,226,170,0.9)'); for (const [, z] of pathC.pts.filter((_, i) => i % 8 === 0)) { g.fillStyle = P2.rgba(C.gold, 0.9); g.save(); g.translate(GX(-85), Z(z)); g.rotate(0.785); g.fillRect(-0.6 * ppu, -0.6 * ppu, 1.2 * ppu, 1.2 * ppu); g.restore(); }
  // the pit: earth floor, trench aisles of paving brick between rammed-earth walls
  torn(rect(-38, 38, -24, 16), '#8f6a3f', 'rgba(250,230,190,0.6)'); for (const z of ROWS) { torn(rect(-36, 36, z - 1.25, z + 1.05), '#b4946a', 'rgba(240,220,180,0.4)'); for (let x = -36; x < 36; x += 1.5) { g.strokeStyle = P2.rgba('#6c5133', 0.4); g.lineWidth = 2; g.strokeRect(GX(x), Z(z - 1.2), 1.5 * ppu, 2.2 * ppu); } }
  // fields round the hill
  torn(rect(45, 130, Z0 - 3, Z1 + 3), '#b9b377'); const fc = ['#a7b063', '#cdb95f', '#c79a55', '#93a65a', '#d9c67c']; for (let i = 0; i < 34; i++) { const x = 48 + rnd() * 78, z = Z0 + 4 + rnd() * 84, w = 8 + rnd() * 8, d = 5 + rnd() * 5; torn(rect(x, x + w, z, z + d), P2.rgba(fc[i % 5], 0.85)); g.strokeStyle = P2.rgba('#5f5a2c', 0.35); g.lineWidth = 4; for (let k = 0.7; k < d; k += 0.9) { g.beginPath(); g.moveTo(GX(x + 0.4), Z(z + k)); g.lineTo(GX(x + w - 0.4), Z(z + k + 0.2)); g.stroke(); } }
  torn(ringP(82, -6, 25, 17), '#8fa35a');
  // the palace below: black lacquer floor, land in jade and ochre, rivers of mercury to a silver sea
  torn(rect(131, 214, Z0 - 3, Z1 + 3), '#1e1a26', 'rgba(120,110,150,0.3)'); torn(ringP(166, -6, 31, 23, 0.07), '#2f5a50', 'rgba(220,190,110,0.75)'); for (const [x, z, a, b, c] of [[152, -18, 9, 4.5, '#4c6a48'], [175, -19, 11, 4, '#6b6a3c'], [156, 10, 9, 4, '#7a5a38'], [178, 9, 9, 4, '#3f6f60'], [165, -4, 7, 2.5, '#58683f']]) torn(ringP(x, z, a, b, 0.09), c, 'rgba(230,205,130,0.6)');
  for (const r of [rivA, rivB]) { torn(bandOf(r.pts, 1.5), '#d9b65c', 'rgba(250,230,160,0.8)'); torn(bandOf(r.pts, 1.1), C.silver, 'rgba(255,255,255,0.8)'); torn(bandOf(r.pts, 0.4), '#f2f7fa', 'rgba(0,0,0,0)'); }
  torn(ringP(201, -3, 9, 17, 0.06), '#d9b65c'); torn(ringP(201.6, -3, 8.4, 16, 0.06), C.silver); for (let i = 0; i < 160; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.9, l = (0.6 + rnd()) * ppu; g.strokeStyle = P2.rgba(i % 2 ? '#8b9aa8' : '#ffffff', 0.8); g.lineWidth = 2.6; const x = GX(201.6 + cos(a) * 8 * r), y = Z(-3 + sin(a) * 15 * r); g.beginPath(); g.moveTo(x - l / 2, y); g.quadraticCurveTo(x, y - 6, x + l / 2, y); g.stroke(); }
  for (let i = 0; i < 260; i++) { const x = 134 + rnd() * 76, z = Z0 + rnd() * (Z1 - Z0); if (((x - 166) / 33) ** 2 + ((z + 6) / 25) ** 2 < 1) continue; g.fillStyle = P2.rgba('#e9d48c', 0.6); g.beginPath(); g.arc(GX(x), Z(z), 1.2 + rnd() * 2.4, 0, 7); g.fill(); }
  drifts((x, y) => { const wx = x / ppu + H.bounds.x0, wz = y / ppu + Z0; if (!((wx > 46 && wx < 128) || (wx > -42 && wx < 44 && (wz < -26 || wz > 17)))) return; g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#6f7a3c' : '#9a8a4a', 0.75); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - 5 - rnd() * 5); g.stroke(); });
}, { ppu: 22 });

const G = {}; const yr = P2.rng(55);
const put = (grp, pts, paint, o) => { const h = H.popup(pts, paint, o.yaw == null && !o.cross ? { ...o, yaw: (yr() - 0.5) * 0.24 } : o); h.yaw0 = h.group.rotation.y; (G[grp] = G[grp] || []).push(h); return h; };
const piece = (w, h, draw, name) => P2.drawnPiece(draw, { w, h, name });
const label = (g, s, x, y, size, col, font = '"Noto Serif CJK SC","Microsoft YaHei",SimSun,Georgia,serif') => { g.save(); g.translate(x, y); g.scale(size / 100, -size / 100); g.font = `bold 100px ${font}`; g.textAlign = 'center'; g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); };
const stamp = (p, o = {}) => ({ pts: p[0], paint: p[1], materials: H.printed(p[0], p[1], o) });
const st = (grp, s, x, z, o = {}) => put(grp, s.pts, s.paint, { x, z, materials: s.materials, ...o });
const pick = (a) => a[Math.floor(rnd() * a.length)];
// a card printed on both faces: colour in front, bare clay (or faded silk) behind; it turns round its upright axis
const twoSided = (draw, w, h, A, B, name) => { const a = piece(w, h, (g, ink) => draw(g, ink, A), name), b = piece(w, h, (g, ink) => { g.save(); g.scale(-1, 1); draw(g, ink, B); g.restore(); }, name + 'b'); return { pts: a[0], paint: a[1], materials: makeCard(a[0], { paint: a[1], back: b[1], backRes: 1, paper: H.paper, seed: name.length * 7 + w * 3, thickness: 0.08, edgeWidth: 0.08, pxPerUnit: 52 }).material }; };
const CLAY = { coat: C.clay, arm: C.clayD, lace: '#76654f', trim: '#b5a48c', legs: '#8f7d68', skin: '#b4a28b', hair: '#6f5f4e', lip: '#8f7d68', scarf: '#9a8873', eye: '#4c4036' };
const soldier = (g, ink, c) => {
  g.fillStyle = ink(c.legs); D.rect(g, -0.5, 0, 0.42, 1.2, 0.08); D.rect(g, 0.08, 0, 0.42, 1.2, 0.08); g.fillStyle = ink(c.hair); D.rect(g, -0.58, 0, 0.52, 0.24, 0.08); D.rect(g, 0.06, 0, 0.52, 0.24, 0.08);
  g.fillStyle = ink(c.coat); D.poly(g, [[-0.85, 0.8], [0.85, 0.8], [0.6, 2], [-0.6, 2]]); D.rect(g, -0.95, 1.4, 0.36, 1.3, 0.16); D.rect(g, 0.59, 1.4, 0.36, 1.3, 0.16); g.fillStyle = ink(c.trim); D.rect(g, -0.97, 1.36, 0.4, 0.18); D.rect(g, 0.57, 1.36, 0.4, 0.18); D.poly(g, [[-0.86, 0.8], [0.86, 0.8], [0.83, 1], [-0.83, 1]]);
  g.fillStyle = ink(c.skin); D.ell(g, -0.77, 1.26, 0.15, 0.17); D.ell(g, 0.77, 1.26, 0.15, 0.17);
  g.fillStyle = ink(c.arm); D.rect(g, -0.62, 1.25, 1.24, 1.5, 0.14); g.fillStyle = ink(c.lace, 'print'); for (let r = 0; r < 4; r++) { D.rect(g, -0.6, 1.5 + r * 0.33, 1.2, 0.045); for (let k = 0; k < 4; k++) D.rect(g, -0.47 + k * 0.3, 1.34 + r * 0.33, 0.09, 0.09); }
  g.fillStyle = ink(c.scarf); D.ell(g, 0, 2.76, 0.46, 0.18); g.fillStyle = ink(c.skin); D.ell(g, 0, 3.2, 0.42, 0.48); D.ell(g, -0.43, 3.2, 0.09, 0.14); D.ell(g, 0.43, 3.2, 0.09, 0.14);
  g.fillStyle = ink(c.hair); D.poly(g, [[-0.42, 3.3], [-0.36, 3.62], [0, 3.76], [0.36, 3.62], [0.42, 3.3], [0.3, 3.46], [0, 3.54], [-0.3, 3.46]]); D.ell(g, 0.1, 3.86, 0.2, 0.27); g.fillStyle = ink(c.scarf, 'print'); D.rect(g, 0.02, 3.66, 0.28, 0.08);
  g.fillStyle = ink(c.eye, 'print'); D.ell(g, -0.16, 3.24, 0.055, 0.065); D.ell(g, 0.16, 3.24, 0.055, 0.065); D.rect(g, -0.26, 3.36, 0.2, 0.045); D.rect(g, 0.06, 3.36, 0.2, 0.045); D.poly(g, [[-0.03, 3.06], [-0.03, 3.01], [-0.24, 2.93]]); D.poly(g, [[0.03, 3.06], [0.03, 3.01], [0.24, 2.93]]); D.ell(g, 0, 2.8, 0.05, 0.07); g.fillStyle = ink(c.lip, 'print'); D.ell(g, 0, 2.95, 0.1, 0.045); };
const archer = (g, ink, c) => { g.fillStyle = ink(c.legs); D.poly(g, [[-1, 0], [0.9, 0], [0.9, 0.7], [-0.2, 1], [-1, 0.5]]); g.fillStyle = ink(c.coat); D.poly(g, [[-0.8, 0.5], [0.8, 0.5], [0.6, 1.3], [-0.6, 1.3]]); g.save(); g.translate(0, -0.75); g.fillStyle = ink(c.coat); D.rect(g, -0.95, 1.5, 0.36, 1.2, 0.16); D.rect(g, 0.59, 1.5, 0.36, 1.2, 0.16); g.fillStyle = ink(c.arm); D.rect(g, -0.62, 1.4, 1.24, 1.35, 0.14); g.fillStyle = ink(c.lace, 'print'); for (let r = 0; r < 3; r++) { D.rect(g, -0.6, 1.7 + r * 0.33, 1.2, 0.045); for (let k = 0; k < 4; k++) D.rect(g, -0.47 + k * 0.3, 1.54 + r * 0.33, 0.09, 0.09); } g.fillStyle = ink(c.skin); D.ell(g, 0.5, 1.55, 0.17, 0.17); D.ell(g, 0.72, 1.75, 0.15, 0.15); g.fillStyle = ink(c.scarf); D.ell(g, 0, 2.76, 0.46, 0.18); g.fillStyle = ink(c.skin); D.ell(g, 0, 3.2, 0.42, 0.48); g.fillStyle = ink(c.hair); D.poly(g, [[-0.42, 3.3], [-0.36, 3.62], [0, 3.76], [0.36, 3.62], [0.42, 3.3], [0.3, 3.46], [0, 3.54], [-0.3, 3.46]]); D.ell(g, -0.14, 3.86, 0.2, 0.27); g.fillStyle = ink(c.eye, 'print'); D.ell(g, -0.16, 3.24, 0.055, 0.065); D.ell(g, 0.16, 3.24, 0.055, 0.065); D.poly(g, [[-0.03, 3.06], [-0.03, 3.01], [-0.24, 2.93]]); D.poly(g, [[0.03, 3.06], [0.03, 3.01], [0.24, 2.93]]); g.fillStyle = ink(c.lip, 'print'); D.ell(g, 0, 2.93, 0.11, 0.05); g.restore(); };
const horse = (g, ink, c) => { g.fillStyle = ink(c.coat); for (const x of [-1.5, -1.05, 0.9, 1.35]) D.rect(g, x, 0, 0.36, 1.8, 0.1); D.ell(g, 0, 2.1, 1.95, 0.8); D.poly(g, [[0.9, 2.2], [1.7, 1.9], [2.35, 3.6], [1.6, 4]]); D.ell(g, 2.3, 3.75, 0.75, 0.38, -0.5); D.poly(g, [[1.75, 3.9], [1.95, 4.45], [2.1, 3.95]]); g.fillStyle = ink(c.hair); D.poly(g, [[0.8, 2.5], [1.2, 2.5], [1.85, 4.1], [1.5, 4.1]]); D.poly(g, [[-1.9, 2.5], [-2.35, 1], [-2.05, 0.9], [-1.6, 2.2]]); g.fillStyle = ink(c.scarf); D.rect(g, -0.6, 1.5, 1.1, 1.35, 0.2); g.fillStyle = ink(c.trim, 'print'); D.rect(g, -0.6, 1.6, 1.1, 0.14); D.rect(g, -0.6, 2.5, 1.1, 0.14); g.fillStyle = ink(c.eye, 'print'); D.ell(g, 2.35, 3.85, 0.07, 0.07); };
const col = (coat, arm, scarf, legs, o = {}) => ({ coat, arm, lace: C.verm, trim: C.cream, legs, skin: C.skin, hair: '#2b2024', lip: C.verm, scarf, eye: '#2a1a14', ...o });
const CS = [col(C.verm, '#4a3a3a', C.jade, C.azure), col(C.jade, '#51403c', C.purple, C.pink), col(C.purple, '#463838', C.gold, C.jade, { lace: C.gold }), col(C.azure, '#5a4640', C.verm, C.purple), col(C.pink, '#4d3c3c', C.azure, C.jadeD), col('#d9773a', '#463a44', C.jade, C.azure, { lace: C.cream })];
const SOL = CS.map((c, i) => twoSided(soldier, 2.4, 4.3, c, CLAY, 'sol' + 'x'.repeat(i))), ARC = [twoSided(archer, 2.4, 3.5, { ...CS[1], skin: '#7fae7c' }, CLAY, 'arcG'), twoSided(archer, 2.4, 3.5, CS[0], CLAY, 'arcRR'), twoSided(archer, 2.4, 3.5, CS[3], CLAY, 'arcBBB')], HOR = [twoSided(horse, 6, 4.8, { ...CS[0], coat: '#7a4a34', hair: '#2b2024', scarf: C.verm, trim: C.gold }, CLAY, 'horseA'), twoSided(horse, 6, 4.8, { ...CS[1], coat: '#3d3234', hair: '#8a3b2a', scarf: C.jade, trim: C.gold }, CLAY, 'horseBB')];
// ---- the pit ----
const army = [];
ROWS.forEach((z, r) => { for (let c = 0; c < 17; c++) { const x = -32 + c * 4 + (r % 2) * 0.5; if ((r === 3 && c >= 6 && c <= 10) || (r === 4 && c >= 7 && c <= 9) || (r >= 5 && c === 8)) continue; let s = SOL[(c * 5 + r * 7 + (c >> 1)) % 6], k = 1; if (r === 6 && c % 2) s = ARC[c % 3 === 0 ? 1 : 2]; if ((r === 2 || r === 5) && (c === 3 || c === 13)) { s = HOR[c % 2 ? (r === 2 ? 0 : 1) : 1]; k = 0.9; } const h = st('army', s, x + bt(-0.2, 0.2), z + bt(-0.15, 0.15), { scale: k * bt(0.94, 1.04), yaw: bt(-0.1, 0.1) }); h.fl = 0; army.push(h); } });
const hero = st('army', SOL[2], 0, -5.1, { scale: 1.12, yaw: 0 }), greenMan = st('army', ARC[0], 4.2, -5, { scale: 1.1, yaw: -0.1 }), archR = st('army', SOL[0], -4.2, -5.1, { scale: 1.05, yaw: 0.1 }); for (const h of [hero, greenMan, archR]) army.push(h);
const chariot = piece(6, 4.6, (g, ink) => { g.fillStyle = ink(C.wood); D.rect(g, -2.3, 1.2, 4.4, 0.4); D.rect(g, -2.2, 1.4, 0.3, 1.6); D.rect(g, 1.2, 1.4, 0.3, 1.6); D.rect(g, -2.2, 2.8, 3.7, 0.3); g.fillStyle = ink(C.verm); D.ell(g, -0.2, 1.3, 1.3, 1.3); g.fillStyle = ink(C.gold); D.ell(g, -0.2, 1.3, 1, 1); g.fillStyle = ink(C.wood); for (let i = 0; i < 4; i++) { g.save(); g.translate(-0.2, 1.3); g.rotate(i * 0.785); D.rect(g, -1.05, -0.1, 2.1, 0.2); g.restore(); } D.ell(g, -0.2, 1.3, 0.3, 0.3); g.fillStyle = ink(C.jade); D.ell(g, -0.3, 4.0, 2, 0.5); g.fillStyle = ink(C.wood); D.rect(g, -0.4, 2.8, 0.2, 1.2); }, 'chariot');
put('army', ...chariot, { x: -10.5, z: -8.4, scale: 0.8, yaw: 0.1 });
const berm = stamp((() => { const w = 12, pts = [[-w / 2, 0], [w / 2, 0]]; for (let i = 24; i >= 0; i--) pts.push([-w / 2 + w * i / 24, 1.15 + 0.12 * sin(i * 1.3) + 0.06 * sin(i * 3.1)]); return [pts, (P) => { const { box } = P; P.gradient('#c39a62', '#8f683c', 0.5); P.felt(0.8); for (let k = 0; k < 3; k++) P.layer((g) => g.fillRect(box.x0 - 1, box.y0 + box.h * (0.12 + k * 0.3), box.w + 2, box.h * 0.13), k % 2 ? '#a97e4a' : '#d0aa72', { lip: 0.7 }); P.marks('tick', { color: '#5e4223', alpha: 0.4, size: 0.05, angle: 0.2 }); }]; })());
ROWS.forEach((z, r) => { if (r === 0) return; for (let k = -3; k <= 3; k++) { if (r === 4 && k === 0) continue; st('base', berm, k * 11.2 + (r % 2) * 3 - 1, z - 1.9, { yaw: bt(-0.03, 0.03), scale: 0.95 }); } }); for (let k = -3; k <= 3; k++) st('base', berm, k * 11.5, -18.5, { scale: 1.5, yaw: 0 });
// trees and scrub
const TREES = [['#9aa844', 8], ['#c4702f', 7.5], ['#d7a23a', 8], ['#6e9150', 8.5], ['#c94a38', 6.5]].map(([c, h]) => stamp([P2.roughen(EX.shape.tree(rnd, { w: h * 0.86, h, lobes: 8, canopy: 0.76, trunk: 0.26 }), rnd), EX.paintTree({ leaf: c, trunk: C.wood, ink: C.ink }, { trunkTop: 0.24 })], { cross: true }));
const PINE = [0, 1].map(() => { const h = bt(7, 9); return stamp([P2.roughen(EX.shape.pine(rnd, { w: h * 0.56, h }), rnd), EX.paintPine({ leaf: '#3f7a58', trunk: C.wood, ink: C.ink })], { cross: true }); });
const mound = (w, h, l = 7, d = 0.18) => P2.roughen(P2.shape.mound(rnd, { w, h, lobes: l, depth: d }), rnd);
const BUSH = ['#7f9c50', '#a3a24a', '#4f8a64', '#c98a52'].map((c) => stamp([mound(bt(3.6, 5), bt(1.7, 2.4), 8), EX.paintBush({ leaf: c }, { bands: 1, flowers: c === '#7f9c50' })]));
rnd = P2.rng(8); for (let i = 0; i < 90; i++) { const x = bt(-44, 46), z = rnd() < 0.72 ? bt(-50, -22) : bt(18, 28); if (z > 15) st('base', pick(BUSH), x, z, { scale: bt(0.6, 0.9) }); else rnd() < 0.55 ? st('base', pick(TREES), x, z, { cross: true, sway: 0.6, scale: bt(0.8, 1) }) : st('base', pick(BUSH), x, z, { sway: 0.4 }); }
// people of today: brush and hat
const digger = (coat, hat) => piece(3.4, 3.4, (g, ink) => { g.fillStyle = ink('#44516a'); D.poly(g, [[-1, 0], [0.8, 0], [0.8, 0.6], [0, 1], [-1, 0.5]]); g.fillStyle = ink(coat); D.rect(g, -0.55, 0.6, 1.1, 1.3, 0.25); D.rect(g, 0.3, 1.1, 0.9, 0.3, 0.12); D.rect(g, -0.8, 0.7, 0.3, 1.0, 0.12); g.fillStyle = ink(C.skin); D.ell(g, 1.2, 1.25, 0.15, 0.15); D.ell(g, 0, 2.3, 0.38, 0.42); g.fillStyle = ink('#2b2024', 'print'); D.ell(g, 0.02, 2.3, 0.045, 0.055); D.ell(g, 0.22, 2.3, 0.045, 0.055); g.fillStyle = ink(hat); D.rect(g, -0.75, 2.5, 1.5, 0.16, 0.06); D.rect(g, -0.38, 2.55, 0.76, 0.4, 0.14); g.fillStyle = ink(C.wood); D.rect(g, 1.15, 1.2, 0.12, 0.5); g.fillStyle = ink(C.cream); D.rect(g, 1.07, 1.6, 0.28, 0.22); }, 'digger' + hat);
put('dig', ...digger('#d8c79c', '#e7d7a6'), { x: -2.1, z: -4.0, yaw: 0.15, scale: 0.95 }); put('dig', ...digger('#6b8f8a', '#d6b36a'), { x: 9, z: 3, yaw: -0.2, scale: 0.95 }); put('dig', ...digger('#b5654a', '#e7d7a6'), { x: -12, z: 7, yaw: 0.2, scale: 0.95 });
const farmer = piece(3.2, 3.8, (g, ink) => { g.fillStyle = ink('#3f5573'); D.rect(g, -0.5, 0, 0.4, 1.2, 0.1); D.rect(g, 0.1, 0, 0.4, 1.2, 0.1); g.fillStyle = ink('#4d6a8c'); D.rect(g, -0.6, 1, 1.2, 1.3, 0.25); D.rect(g, 0.4, 1.5, 0.7, 0.3, 0.1); g.fillStyle = ink(C.skin); D.ell(g, 0, 2.6, 0.38, 0.42); g.fillStyle = ink(C.cream); D.ell(g, 0, 2.9, 0.42, 0.2); g.fillStyle = ink('#2b2024', 'print'); D.ell(g, -0.12, 2.6, 0.045, 0.055); D.ell(g, 0.14, 2.6, 0.045, 0.055); g.fillStyle = ink(C.wood); D.rect(g, 1, 0.2, 0.12, 2.6); g.fillStyle = ink('#6b6f72'); D.poly(g, [[0.8, 0], [1.35, 0], [1.3, 0.6], [0.85, 0.6]]); }, 'farmer');
const wellC = piece(4, 2, (g, ink) => { g.fillStyle = ink('#9a8f7f'); D.rect(g, -1.6, 0, 3.2, 1.3, 0.1); g.fillStyle = ink('#b5aa98'); D.rect(g, -1.75, 1.1, 3.5, 0.4, 0.1); g.fillStyle = ink('#6f665a', 'print'); for (let i = 0; i < 4; i++) D.rect(g, -1.4 + i * 0.8, 0.3 + (i % 2) * 0.35, 0.6, 0.06); }, 'well');
put('farm', ...wellC, { x: 0, z: 12.5, yaw: 0 }); for (const [x, z] of [[-2.6, 13.2], [2.5, 13], [4.3, 11.8]]) put('farm', ...farmer, { x, z });

// ---- the court ----
const roofUp = (g, ink, y, w, h, c) => { g.fillStyle = ink(c); g.beginPath(); g.moveTo(-w / 2, y); g.quadraticCurveTo(-w * 0.36, y + h * 0.2, -w * 0.26, y + h); g.lineTo(w * 0.26, y + h); g.quadraticCurveTo(w * 0.36, y + h * 0.2, w / 2, y); g.quadraticCurveTo(w * 0.53, y + h * 0.35, w * 0.55, y + h * 0.55); g.quadraticCurveTo(w * 0.56, y + h * 0.1, w * 0.5, y - h * 0.12); g.lineTo(-w * 0.5, y - h * 0.12); g.quadraticCurveTo(-w * 0.56, y + h * 0.1, -w * 0.55, y + h * 0.55); g.quadraticCurveTo(-w * 0.53, y + h * 0.35, -w / 2, y); g.fill(); g.fillStyle = ink(P2.shade(c, 0.25), 'print'); for (let i = -6; i <= 6; i++) D.poly(g, [[i * w * 0.07, y], [i * w * 0.07 + w * 0.012, y], [i * w * 0.042 + w * 0.01, y + h], [i * w * 0.042, y + h]]); g.fillStyle = ink(C.gold); D.rect(g, -w * 0.28, y + h * 0.96, w * 0.56, h * 0.14, 0.1); D.rect(g, -w * 0.5, y - h * 0.17, w, h * 0.12); };
const palaceArt = (tiers, rc, wall, name) => { const W = 16, HH = 5 + tiers * 4.4; return piece(W + 3, HH + 1.5, (g, ink) => { g.fillStyle = ink('#e9e0cc'); D.rect(g, -W / 2, 0, W, 0.7); D.rect(g, -W * 0.46, 0.6, W * 0.92, 0.5); g.fillStyle = ink('#c9bda2', 'print'); D.rect(g, -W / 2, 0.55, W, 0.08); for (let t = 0; t < tiers; t++) { const w = W * (0.84 - t * 0.2), y = 1.1 + t * 4.4; g.fillStyle = ink(wall); D.rect(g, -w / 2, y, w, 2.8); g.fillStyle = ink(P2.shade(C.gold, 0.1)); for (let i = 0; i < 4; i++) { const x = -w * 0.36 + i * w * 0.24; D.rect(g, x - w * 0.055, y + 0.35, w * 0.11, 1.6, 0.08); } g.fillStyle = ink('#6e2a1e', 'print'); for (let i = 0; i < 4; i++) { const x = -w * 0.36 + i * w * 0.24; for (let k = -1; k <= 1; k++) D.rect(g, x + k * w * 0.03 - 0.03, y + 0.35, 0.06, 1.6); D.rect(g, x - w * 0.055, y + 1.1, w * 0.11, 0.06); } g.fillStyle = ink(C.verm); for (let i = 0; i < 5; i++) D.rect(g, -w / 2 + i * (w - 0.5) / 4, y, 0.5, 2.9, 0.1); g.fillStyle = ink(C.azure); D.rect(g, -w / 2 - 0.1, y + 2.4, w + 0.2, 0.5); g.fillStyle = ink(C.gold, 'print'); for (let i = 0; i < 9; i++) D.ell(g, -w * 0.45 + i * w * 0.112, y + 2.65, 0.14, 0.14); roofUp(g, ink, y + 3, w * 1.2, 2.2, rc); } }, name); };
const PAL = [palaceArt(2, '#2f6f62', '#b4412f', 'palA'), palaceArt(1, '#39669a', '#a53b2c', 'palB'), palaceArt(3, '#3c7a5a', '#b4412f', 'palC')];
put('court', ...palaceArt(3, '#2f6f62', '#b4412f', 'palBig'), { x: -85, z: -18, yaw: 0, scale: 1.25, level: true }); for (const [x, z, p, y, s] of [[-106, -14, 1, 0.3, 1], [-64, -14, 1, -0.3, 1], [-112, -28, 0, 0.2, 1], [-58, -28, 0, -0.2, 1], [-97, -32, 2, 0, 1], [-73, -32, 2, 0, 1], [-85, -38, 2, 0, 1.2]]) put('court', ...PAL[p], { x, z, yaw: y, scale: s, level: true });
const banner = (c, t, n) => piece(2.6, 7.6, (g, ink) => { g.fillStyle = ink(C.wood); D.rect(g, -0.1, 0, 0.2, 7.3); D.rect(g, -1.2, 6.8, 2.4, 0.2); g.fillStyle = ink(c); D.poly(g, [[-1, 6.9], [1, 6.9], [1, 2.4], [0.5, 1.9], [0, 2.4], [-0.5, 1.9], [-1, 2.4]]); g.fillStyle = ink(C.gold); D.ell(g, 0, 5.2, 0.8, 0.8); g.fillStyle = ink(c); D.ell(g, 0, 5.2, 0.68, 0.68); label(g, t, 0, 4.78, 1.15, ink(C.cream, 'print')); g.fillStyle = ink(C.gold, 'print'); D.rect(g, -1, 3, 2, 0.12); D.rect(g, -1, 3.3, 2, 0.06); }, 'ban' + n);
const BAN = [banner('#2b2226', '秦', 1), banner(C.verm, '秦', 22), banner(C.azure, '天', 333), banner(C.purple, '水', 4444)].map((p) => stamp(p));
for (let i = 0; i < 6; i++) for (const s of [-1, 1]) st('court', BAN[(i + (s > 0 ? 1 : 0)) % 4], -85 + s * 5.4, -6 + i * 4.2, { sway: 0.8, yaw: -s * 0.15, scale: 0.85 });
const robe = (o) => piece(3, 4.4, (g, ink) => { const c = o.c, t = o.t; g.fillStyle = ink(c); D.poly(g, [[-1.1, 0], [1.1, 0], [0.6, 2.8], [-0.6, 2.8]]); g.fillStyle = ink(t); D.poly(g, [[-1.1, 0], [1.1, 0], [1.05, 0.35], [-1.05, 0.35]]); D.rect(g, -0.16, 0.2, 0.32, 2.2); g.fillStyle = ink(P2.shade(c, 0.12)); D.poly(g, [[-0.6, 2.6], [-1.25, 1.2], [-0.5, 1.0], [0, 1.6]]); D.poly(g, [[0.6, 2.6], [1.25, 1.2], [0.5, 1.0], [0, 1.6]]); g.fillStyle = ink(t); D.rect(g, -0.6, 1.5, 1.2, 0.26); D.poly(g, [[-0.4, 2.85], [0.4, 2.85], [0, 2.2]]); g.fillStyle = ink(C.skin); D.ell(g, 0, 3.2, 0.42, 0.47); g.fillStyle = ink('#2b2024'); D.ell(g, 0, 3.55, 0.42, 0.2); g.fillStyle = ink('#2b2024', 'print'); D.ell(g, -0.15, 3.22, 0.05, 0.06); D.ell(g, 0.15, 3.22, 0.05, 0.06); if (o.beard) { g.fillStyle = ink('#2b2024'); D.poly(g, [[-0.2, 2.95], [0.2, 2.95], [0, 2.35]]); } if (o.crown) { g.fillStyle = ink('#2b2226'); D.rect(g, -0.9, 3.75, 1.8, 0.2); D.rect(g, -0.35, 3.5, 0.7, 0.3); g.fillStyle = ink(C.gold); for (let i = 0; i < 5; i++) D.rect(g, -0.85 + i * 0.4, 3.3, 0.08, 0.5); } else { g.fillStyle = ink('#2b2226'); D.rect(g, -0.4, 3.55, 0.8, 0.34, 0.08); D.rect(g, -0.16, 3.8, 0.32, 0.26); } if (o.scroll) { g.fillStyle = ink('#d8b878'); D.rect(g, -0.55, 1.5, 1.1, 0.7); g.fillStyle = ink('#6a4a2a', 'print'); for (let i = 0; i < 6; i++) D.rect(g, -0.46 + i * 0.18, 1.54, 0.04, 0.6); } }, 'robe' + JSON.stringify(o).length + o.c);
const emperor = put('court', ...robe({ c: '#2b2430', t: C.verm, crown: 1, beard: 1 }), { x: -85, z: -6, yaw: 0, scale: 1.35 });
const MIN = [robe({ c: C.azure, t: C.gold, beard: 1 }), robe({ c: C.purple, t: C.cream }), robe({ c: C.jade, t: C.gold, beard: 1 }), robe({ c: C.verm, t: C.cream })].map((p) => stamp(p));
for (let i = 0; i < 5; i++) for (const s of [-1, 1]) st('court', MIN[(i * 2 + (s > 0 ? 1 : 0) + i) % 4], -85 + s * (8.2 + (i % 2)), -4 + i * 3.6, { yaw: -s * 0.35, scale: bt(0.85, 0.95), sway: 0.2 });
for (const [x, z] of [[-100, 2], [-70, 2], [-103, 12], [-67, 12], [-97, 20], [-73, 20], [-108, -4], [-62, -4], [-112, 6], [-58, 6]]) st('court', pick(TREES.slice(2)), x, z, { cross: true, sway: 0.5, scale: 0.6 }); for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1; st('court', pick(BUSH), -85 + s * bt(13, 30), bt(0, 26), { scale: 0.55 }); }
// Sima Qian at his desk
const scribe = put('scribe', ...robe({ c: '#6a5a7a', t: C.cream, beard: 1, scroll: 1 }), { x: -85, z: 10, yaw: 0, scale: 1.3 });
put('scribe', ...piece(6, 2.2, (g, ink) => { g.fillStyle = ink('#6b3527'); D.rect(g, -2.6, 1.2, 5.2, 0.4, 0.1); D.rect(g, -2.3, 0, 0.5, 1.3); D.rect(g, 1.8, 0, 0.5, 1.3); g.fillStyle = ink('#d8b878'); D.rect(g, -1.6, 1.6, 1.8, 0.3); g.fillStyle = ink('#2b2226'); D.rect(g, 0.8, 1.6, 0.7, 0.2); D.rect(g, 1.7, 1.6, 0.12, 0.6); }, 'desk'), { x: -85, z: 11.3, yaw: 0 });

// ---- the hill ----
const hillSlice = (w, h, c, k) => { const pts = [[-w / 2, 0], [w / 2, 0]]; for (let i = 30; i >= 0; i--) { const u = i / 30, v = Math.min(1, Math.min(u, 1 - u) * 3.1); pts.push([-w / 2 + w * u, h * v * v * (3 - 2 * v) * (0.97 + 0.03 * sin(i * 1.7 + k))]); } return [pts, EX.paintHill({ ground: c, accent: '#f3e6c8', ink: C.ink })]; };
for (let k = 0; k < 8; k++) put('hill', ...hillSlice(34 - Math.abs(k - 2) * 1.4 + k * 0.6, 12.5 - k * 1.45, P2.shade('#7f9c50', -0.16 + k * 0.045), k), { x: 82 + sin(k * 2) * 0.7, z: -13 + k * 1.5, yaw: 0, level: true });
rnd = P2.rng(31); { const pl = []; for (let i = 0; i < 500 && pl.length < 34; i++) { const x = 82 + bt(-21, 21), z = bt(0.6, 9); if ((x < 75 && z > 2) || pl.some(([a, b]) => Math.hypot(a - x, b - z) < 2.6)) continue; pl.push([x, z]); st('hilltrees', pl.length % 4 ? pick(TREES) : pick(PINE), x, z, { cross: true, scale: bt(0.36, 0.5), sway: 0.5 }); } for (let k = 0; k < 7; k++) for (let j = 0; j < 4; j++) { const s = pick(TREES); st('hilltrees', s, 82 + (j - 1.5) * (7 - k * 0.2) + bt(-1.5, 1.5), -13 + k * 1.5 + 0.75, { scale: bt(0.22, 0.32), yaw: 0 }); } } for (let i = 0; i < 64; i++) { const x = bt(48, 126), z = bt(-48, 26); if (Math.abs(x - 82) < 22 && z > -20 && z < 10) continue; if (z > 8) st('base', pick(BUSH), x, z, { scale: bt(0.6, 0.85) }); else st('base', rnd() < 0.6 ? pick(TREES) : pick(BUSH), x, z, rnd() < 2 ? { scale: bt(0.6, 0.9), yaw: 0 } : {}); }
const lidar = piece(6, 4, (g, ink) => { g.fillStyle = ink('#e6e2d6'); D.rect(g, -2.6, 0.7, 3.7, 2.2, 0.2); g.fillStyle = ink('#d8d2c2'); D.poly(g, [[1, 0.7], [2.6, 0.7], [2.6, 1.6], [1.9, 2.6], [1, 2.6]]); g.fillStyle = ink('#8fb0c0'); D.poly(g, [[1.3, 1.6], [2.4, 1.6], [1.8, 2.4], [1.3, 2.4]]); g.fillStyle = ink(C.jade); D.rect(g, -2.6, 1.3, 3.7, 0.3); g.fillStyle = ink('#3a3436'); D.ell(g, -1.5, 0.55, 0.55, 0.55); D.ell(g, 1.6, 0.55, 0.55, 0.55); D.rect(g, -1.2, 2.8, 0.9, 0.6); D.poly(g, [[-1.0, 3.3], [-0.5, 3.3], [-0.2, 3.9], [-0.7, 3.95]]); }, 'lidar');
put('laser', ...lidar, { x: 66, z: 8, yaw: 0.1 }); put('laser', ...digger('#e6e2d6', '#e7d7a6'), { x: 70, z: 9, scale: 0.9 });
const T3 = H.THREE, beam = new T3.Mesh(new T3.CylinderGeometry(0.09, 0.14, 1, 6), new T3.MeshBasicMaterial({ color: '#8fffb0', transparent: true, opacity: 0.85 })); beam.name = 'life'; beam.visible = false; H.scene.add(beam);

// ---- the palace below ----
for (const [x, z, p, s, y] of [[166, -17, 2, 0.75, 0], [150, -21, 1, 0.6, 0.15], [182, -21, 1, 0.6, -0.15], [145, -8, 0, 0.5, 0.2], [187, -14, 0, 0.5, -0.2], [158, -26, 0, 0.6, 0], [175, -27, 2, 0.55, 0], [152, 8, 1, 0.4, 0.1], [180, 10, 1, 0.4, -0.1]]) put('tomb', ...PAL[p], { x, z, yaw: y, scale: s, level: true });
const coffin = boxFold({ w: 7, d: 4, wallH: 2.4, roofH: 1.2, overhang: 0.5, paper: H.paper, seed: 301, print: H.cardOpts(166, 0), paints: { front: (P) => { const { box } = P; P.gradient('#8a5a2c', '#5e3a1c', 0.5); P.felt(0.6); P.layer((g) => { for (let i = 0; i < 5; i++) g.fillRect(box.x0 + 0.3 + i * 1.35, box.y0 + 0.4, 1, 1.5); }, '#b8823a', { lip: 1 }); P.layer((g) => { for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(box.x0 + 0.8 + i * 1.35, box.y0 + 1.15, 0.32, 0.45, 0, 0, 7); g.fill(); } }, '#2f7a68', { lip: 0.8 }); }, gable: (P) => { P.gradient('#8a5a2c', '#5e3a1c', 0.5); P.felt(0.6); }, roof: (P) => { P.gradient('#a8742f', '#6b431c', 0.4); P.marks('scallop', { color: '#e0b35a', alpha: 0.6, size: 0.1 }); } } });
H.popup; { const h = H.popup(null, null, { node: coffin, height: 4, x: 166, z: -5.5, yaw: 0, level: true, scale: 0.9 }); h.yaw0 = 0; (G.tomb = G.tomb || []).push(h); }
const lampArt = piece(1.8, 3.6, (g, ink) => { g.fillStyle = ink('#8a5a2c'); D.rect(g, -0.1, 0.2, 0.2, 2.2); D.rect(g, -0.6, 0, 1.2, 0.25, 0.1); D.poly(g, [[-0.7, 2.6], [0.7, 2.6], [0.35, 2.2], [-0.35, 2.2]]); g.fillStyle = ink('#ffb84a'); D.poly(g, [[-0.35, 2.6], [0.35, 2.6], [0.25, 3], [0, 3.5], [-0.25, 3]]); g.fillStyle = ink('#fff0b8'); D.poly(g, [[-0.15, 2.6], [0.15, 2.6], [0, 3.1]]); }, 'lamp');
const LAMP = stamp(lampArt); for (const [x, z] of [[160.5, -4], [171.5, -4], [156, -12], [176, -12], [160, 3.5], [172, 3.5]]) { st('tomb', LAMP, x, z, { yaw: 0 }); } for (const [x, z] of [[160.5, -3.4], [171.5, -3.4], [158, -12], [174, -12], [160, 4.4], [172, 4.4], [157, 13.5], [175, 13.5]]) H.lamp(x, 3, z + 0.6, 0.9, 17); for (const [x, z] of [[147, 2], [186, 3], [150, -14], [181, -15], [148, 13], [184, 14], [157, 13], [175, 13]]) st('tomb', LAMP, x, z, { yaw: 0, scale: 0.8 });
const jadeT = [['#4fa58a', '#d8b860'], ['#6f88c9', '#e7d9b0'], ['#c95f6a', '#e8c060']].map(([a]) => stamp([P2.roughen(EX.shape.tree(rnd, { w: 4.6, h: 5.4, lobes: 8, canopy: 0.76, trunk: 0.26 }), rnd), EX.paintTree({ leaf: a, trunk: '#b8823a', ink: C.ink }, { trunkTop: 0.24 })], { cross: true })); rnd = P2.rng(77); { const pl = [[166, -5]]; for (let i = 0; i < 400 && pl.length < 46; i++) { const x = bt(138, 196), z = bt(-28, 15); if (rivA.dist(x, z) < 2.4 || rivB.dist(x, z) < 2.4 || (Math.abs(x - 166) < 8 && z > -12 && z < 4) || (Math.abs(x - 166) < 11 && z > 6) || pl.some(([a, b]) => Math.hypot(a - x, b - z) < 3.4)) continue; pl.push([x, z]); st('tomb', pick(jadeT), x, z, { cross: true, scale: bt(0.45, 0.75) }); } }
const goose = piece(2.4, 2.4, (g, ink) => { g.fillStyle = ink('#c08a3c'); D.ell(g, 0, 0.9, 0.9, 0.5); D.rect(g, -0.15, 0, 0.12, 0.6); D.rect(g, 0.15, 0, 0.12, 0.6); D.poly(g, [[0.5, 0.9], [0.8, 1], [0.95, 1.9], [0.7, 2]]); D.ell(g, 0.9, 1.95, 0.26, 0.18); D.poly(g, [[1.05, 2], [1.17, 1.92], [1.05, 1.86]]); g.fillStyle = ink('#3f8f74'); D.ell(g, -0.2, 0.95, 0.6, 0.3); }, 'goose'); for (const [k, r] of [[0.2, rivB], [0.36, rivB], [0.55, rivB], [0.7, rivB], [0.3, rivA], [0.62, rivA]]) { const q = r.pts[Math.floor(k * r.pts.length)]; put('tomb', ...goose, { x: q[0], z: q[1] + 2, scale: 0.8 }); }
const bow = piece(5, 3.4, (g, ink) => { g.fillStyle = ink('#a8703c'); D.rect(g, -0.2, 0, 0.4, 2.2); D.rect(g, -0.9, 0, 1.8, 0.3); D.rect(g, -1.9, 2, 3.6, 0.36, 0.1); g.fillStyle = ink('#c9542f'); g.beginPath(); g.moveTo(1.0, 3.3); g.quadraticCurveTo(2.2, 2.2, 1.0, 1); g.lineTo(1.25, 1); g.quadraticCurveTo(2.6, 2.2, 1.25, 3.3); g.fill(); g.fillStyle = ink('#d8c79a'); D.poly(g, [[1, 3.25], [1.1, 3.3], [-0.9, 2.3], [-0.9, 2.15]]); D.poly(g, [[1, 1.05], [1.1, 1], [-0.9, 2.1], [-0.9, 2.25]]); g.fillStyle = ink('#b8823a'); D.poly(g, [[2, 2.45], [2.45, 2.2], [2, 1.95]]); D.rect(g, -1.5, 1.5, 0.5, 0.6); }, 'bow');
const BOW = stamp(bow); for (const [x, z, y, s] of [[158, 12, 0.35, 1], [174, 12.5, 2.8, 1], [153, 5.5, 0.2, 0.9], [179, 5.5, 2.95, 0.9], [162, 15, 0.5, 0.9]]) st('bows', BOW, x, z, { yaw: y, scale: s });
const gate = piece(15, 10, (g, ink) => { g.fillStyle = ink('#a39a90'); D.rect(g, -7, 0, 2.2, 8.6); D.rect(g, 4.8, 0, 2.2, 8.6); D.rect(g, -7.2, 7.6, 14.4, 1.8, 0.2); g.fillStyle = ink('#8f3a2a'); D.rect(g, -4.9, 0, 9.8, 7.7); g.fillStyle = ink('#e0b050', 'print'); D.rect(g, -0.08, 0, 0.16, 7.6); for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) D.ell(g, -4.1 + c * 1.64, 0.9 + r * 1.4, 0.22, 0.22); g.fillStyle = ink(C.gold); D.ell(g, -0.9, 3.6, 0.5, 0.5); D.ell(g, 0.9, 3.6, 0.5, 0.5); g.fillStyle = ink('#4b4340'); D.ell(g, -0.9, 3.5, 0.28, 0.28); D.ell(g, 0.9, 3.5, 0.28, 0.28); g.fillStyle = ink(C.verm, 'print'); D.rect(g, -6.4, 8.1, 12.8, 0.4); }, 'gate');
put('gate', ...gate, { x: 166, z: 18, yaw: 0, level: true, res: 1.2 });
const CRAFT = ['#8a6a4a', '#6a7a6a', '#9a5a44'].map((c) => stamp(robe({ c, t: C.cream }))); for (const [x, z, i] of [[161.5, 9, 0], [164, 10.2, 1], [167.6, 9.2, 2], [170.5, 10.2, 0], [166, 12.2, 1]]) st('craft', CRAFT[i], x, z, { scale: 0.8, sway: 0.2 });

// ---- Ming silk ----
const silk = (g, ink, c) => { g.fillStyle = ink('#5c3322'); D.rect(g, -2.1, 7.2, 4.2, 0.3); D.rect(g, -2.1, 0, 0.22, 7.4); D.rect(g, 1.88, 0, 0.22, 7.4); g.fillStyle = ink(c.a); D.poly(g, [[-1.8, 7.3], [1.8, 7.3], [1.8, 0.9], [1.2, 0.5], [0.6, 0.9], [0, 0.5], [-0.6, 0.9], [-1.2, 0.5], [-1.8, 0.9]]); g.fillStyle = ink(c.b); for (const [x, y] of [[-0.8, 6], [0.8, 4.7], [-0.8, 3.4], [0.8, 2.1]]) D.ell(g, x, y, 0.62, 0.62); g.fillStyle = ink(c.a); for (const [x, y] of [[-0.8, 6], [0.8, 4.7], [-0.8, 3.4], [0.8, 2.1]]) D.ell(g, x, y, 0.34, 0.34); g.fillStyle = ink(c.d); D.rect(g, -1.8, 6.85, 3.6, 0.22); D.rect(g, -1.8, 1.2, 3.6, 0.22); g.fillStyle = ink(c.d, 'print'); for (const [x, y] of [[0.8, 6.1], [-0.8, 4.7], [0.8, 3.4], [-0.8, 2.1]]) for (let k = 0; k < 5; k++) D.ell(g, x + cos(k * 1.257) * 0.3, y + sin(k * 1.257) * 0.3, 0.16, 0.16); };
const FADE = { a: '#8f7c62', b: '#7d6b54', d: '#6b5a46' }, SILK = [[C.verm, C.gold, '#f2d27a'], [C.azure, '#e7d9b0', C.gold], [C.gold, C.verm, '#a8341f'], [C.purple, C.pink, C.gold], [C.jade, C.gold, C.cream], ['#d1628a', '#f2d9b8', C.gold]].map(([a, b, d], i) => twoSided(silk, 4.6, 7.8, { a, b, d }, FADE, 'silk' + '.'.repeat(i)));
const silks = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { if (c === 3 && r > 0) continue; const h = st('silk', SILK[(c * 2 + r * 3) % 6], -165 + (c - 3) * 5.4 + (r % 2) * 1.2, -12 + r * 7, { yaw: -(c - 3) * 0.06, sway: 0.5, scale: 1 - r * 0.06 }); silks.push(h); }
put('silk', ...palaceArt(2, '#c99a34', '#a53b2c', 'ming'), { x: -165, z: -22, yaw: 0, scale: 1.5, level: true }); for (const s of [-1, 1]) for (let k = 0; k < 2; k++) put('silk', ...PAL[0], { x: -165 + s * (21 + k * 6), z: -22 - k * 8, yaw: -s * 0.25, scale: 0.9 });
const chestM = piece(4, 2.6, (g, ink) => { g.fillStyle = ink('#7a2c20'); D.rect(g, -1.7, 0, 3.4, 1.6, 0.1); g.fillStyle = ink(C.gold); D.rect(g, -1.7, 1.1, 3.4, 0.16); D.ell(g, 0, 0.8, 0.3, 0.3); g.fillStyle = ink(C.azure); D.ell(g, -0.8, 1.8, 0.7, 0.35); g.fillStyle = ink(C.pink); D.ell(g, 0.1, 1.95, 0.7, 0.4); g.fillStyle = ink(C.jade); D.ell(g, 0.9, 1.8, 0.65, 0.35); }, 'chestM');
for (const [x, z] of [[-168, 6.5], [-162, 7.5], [-172.5, 9], [-158, 9.5]]) put('silk', ...chestM, { x, z }); put('silk', ...digger('#6b7f9a', '#b9a06a'), { x: -165, z: 8, scale: 1 });
// tree tops for the Ming sides
for (const [x, z] of [[-190, -6], [-141, -6], [-192, 8], [-139, 8], [-187, 18], [-144, 18]]) st('silk', pick(PINE), x, z, { cross: true, scale: 0.8 });
// the conservator's bottle
put('peg', ...piece(2.6, 3, (g, ink) => { g.fillStyle = ink('#a9c9c4'); D.rect(g, -0.7, 0, 1.4, 1.7, 0.2); g.fillStyle = ink('#eef4ee'); D.rect(g, -0.5, 0.4, 1, 0.7); g.fillStyle = ink('#c4392a'); D.rect(g, -0.25, 1.6, 0.5, 0.5); D.rect(g, -0.25, 2, 1.1, 0.35, 0.08); }, 'peg'), { x: 2.1, z: -3.9, yaw: -0.1 });

// ---- film ----
const T = {}; for (const s of TL.scenes) T[s.id] = { a: s.from / 30, d: s.dur / 30 };
const at = (id, f) => T[id].a + T[id].d * f, END = TL.total / 30;
const state = (t, names, open, gap = 0.12, hard = false) => H.cue(t, () => names.forEach((n) => G[n].forEach((h, i) => { if (hard) { h.reset(open ? 1 : 0); h.group.visible = !!open; } else { if (open) { h.reset(0); h.group.visible = true; } H.fold(h, open, i * gap); } })));
const hide = (t, ...n) => state(t, n, false, 0, true), show = (t, ...n) => state(t, n, true, 0, true);
show(at('claim', 0.4), 'tomb'); hide(at('emperor', 0), 'tomb');
show(0, 'base', 'army', 'dig', 'hill', 'hilltrees'); hide(0, 'court', 'tomb', 'bows', 'gate', 'craft', 'silk', 'peg', 'laser', 'farm', 'scribe');
state(at('emperor', 0.02), ['court'], true, 0.07);
show(at('palace', 0), 'scribe'); hide(at('palace', 0.22), 'scribe'); state(at('palace', 0.23), ['tomb'], true, 0.1); H.cue(at('palace', 0), () => G.court.forEach((h) => {}));
state(at('traps', 0.1), ['bows'], true, 0.4); show(at('traps', 0.34), 'craft'); state(at('traps', 0.5), ['gate'], true); hide(at('traps', 0.78), 'hilltrees'); state(at('traps', 0.8), ['hilltrees'], true, 0.1);
show(at('doubt', 0), 'scribe'); hide(at('doubt', 0), 'gate', 'craft'); hide(at('mercury', 0), 'scribe'); state(at('mercury', 0.2), ['laser'], true, 0.4);
hide(at('bows', 0), 'laser'); show(at('colour', 0), 'farm'); hide(at('colour', 0), 'dig', 'army'); state(at('colour', 0.1), ['army'], true, 0.012); show(at('colour', 0.28), 'dig'); state(at('silk', 0.02), ['silk'], true, 0.1); show(at('cure', 0), 'dig'); state(at('cure', 0.2), ['peg'], true); hide(at('cure', 0), 'farm');
hide(at('end', 0), 'peg');
// colour turns: each entry flips a set of two-sided cards to face 0 (colour) or 1 (bare)
const FL = [];
const turn = (t, list, to, gap, dur = 0.7) => list.forEach((h, i) => FL.push({ h, t: t + (typeof gap === 'function' ? gap(h, i) : i * gap), to, dur }));
army.forEach((h) => FL.push({ h, t: -1, to: 0, dur: 0.01 })); silks.forEach((h) => FL.push({ h, t: -1, to: 0, dur: 0.01 }));
const wave = (k) => (h) => Math.hypot(h.group.position.x, h.group.position.z + 5) * k;
turn(at('face', 0.5), [hero], 1, 0, 1.6); turn(at('face', 0.64), army.filter((h) => h !== hero), 1, wave(0.14)); // the whole army loses its colour
turn(at('colour', 0.32), army, 0, wave(0.09)); turn(at('colour', 0.8), army, 1, wave(0.1)); turn(at('silk', 0.6), silks, 1, 0.16, 0.9); turn(at('cure', 0.02), [hero], 0, 0, 0.01); turn(at('cure', 0.62), army.filter((h) => h !== hero), 0, wave(0.0), 0.01);
turn(at('end', 0), army, 0, 0, 0.01);
FL.sort((a, b) => a.t - b.t);
const flipOf = new Map(); for (const e of FL) { if (!flipOf.has(e.h)) flipOf.set(e.h, []); flipOf.get(e.h).push(e); }

const S = (x, y, z, az, p, d) => ({ t: [x, y, z], az, p, d });
const SH = [
  ['face', 0, 'golden', S(0, 3.0, -5, 10, 18, 11), S(0, 3.1, -5, -4, 16, 8.6)],
  ['face', 0.6, 'dust', S(0, 1.8, -4, -14, 30, 24), S(0, 1.4, -3, 8, 38, 44)],
  ['claim', 0, 'golden', S(80, 4, -4, 18, 38, 62), S(82, 5, -6, 4, 33, 50)],
  ['claim', 0.44, 'tomb', S(168, 2, -4, -18, 40, 46), S(166, 2, -4, 4, 36, 34)],
  ['claim', 0.74, 'golden', S(82, 5, -5, -16, 32, 46), S(82, 4, -4, 4, 40, 62)],
  ['emperor', 0, 'golden', S(-85, 5, -6, 14, 36, 62), S(-85, 5, -9, 2, 30, 42)],
  ['emperor', 0.42, 'golden', S(-85, 2.6, -5, -16, 24, 15), S(-85, 3.2, -6, 6, 26, 20)],
  ['emperor', 0.72, 'golden', S(-82, 6, -12, 24, 33, 38), S(-86, 6, -14, -8, 35, 56)],
  ['palace', 0, 'dusk', S(-85, 2.2, 10.5, 12, 26, 15), S(-85, 2.4, 10.5, -4, 24, 13)],
  ['palace', 0.22, 'tomb', S(166, 2, -8, 16, 44, 54), S(166, 2, -8, -4, 38, 40)],
  ['palace', 0.55, 'tomb', S(152, 1, 1, -12, 36, 28), S(184, 1, 0, 12, 36, 30)],
  ['palace', 0.8, 'tomb', S(161, 2, -4, 14, 26, 18), S(166, 2, -6, -6, 28, 22)],
  ['traps', 0, 'tomb', S(156, 2, 10, 20, 26, 20), S(166, 2, 10, -6, 30, 30)],
  ['traps', 0.34, 'tomb', S(166, 2.5, 11, 12, 28, 28), S(166, 4, 17, -2, 22, 26)],
  ['traps', 0.76, 'golden', S(82, 5, -4, -18, 34, 48), S(82, 4.5, -4, 6, 38, 58)],
  ['doubt', 0, 'dusk', S(-85, 2.4, 10.5, -12, 25, 14), S(-85, 2.4, 10.5, 8, 25, 17)],
  ['doubt', 0.46, 'dust', S(-8, 1.6, -2, 18, 30, 24), S(8, 1.4, -4, -8, 38, 42)],
  ['mercury', 0, 'grey', S(82, 5, -4, 14, 36, 54), S(79, 4.5, -2, 4, 32, 44)],
  ['mercury', 0.36, 'grey', S(69, 3, 4, -16, 26, 26), S(76, 4, 0, 6, 32, 40)],
  ['mercury', 0.76, 'tomb', S(196, 1, -2, -14, 38, 30), S(176, 1.4, -3, 6, 38, 34)],
  ['bows', 0, 'tomb', S(166, 1.6, 2, -14, 34, 32), S(164, 1.6, 6, 8, 30, 26)],
  ['bows', 0.46, 'tomb', S(158.2, 1.8, 12, 12, 20, 13), S(160, 1.8, 11.5, -6, 26, 18)],
  ['colour', 0, 'grey', S(1, 1.6, 12.4, 14, 28, 16), S(0.5, 1.4, 11.6, -4, 34, 24)],
  ['colour', 0.24, 'golden', S(0, 1.6, -3, -14, 36, 36), S(-2, 1.8, -5, 8, 32, 24)],
  ['colour', 0.5, 'golden', S(1.6, 2.6, -5, 12, 20, 13), S(4.2, 2, -5, -6, 20, 9.5)],
  ['colour', 0.74, 'dust', S(2, 1.6, -4, 10, 34, 28), S(0, 1.2, -3, -6, 42, 48)],
  ['silk', 0, 'golden', S(-165, 3, -6, -16, 34, 46), S(-165, 3, -4, 4, 30, 34)],
  ['silk', 0.5, 'dust', S(-162, 3.4, -2, 14, 26, 26), S(-167, 3.2, -4, -8, 34, 44)],
  ['cure', 0, 'golden', S(-0.5, 2.4, -4.6, -14, 22, 13), S(0.4, 2.4, -4.6, 8, 22, 11)],
  ['cure', 0.6, 'tomb', S(160, 2, -10, -16, 36, 34), S(168, 2, -9, 8, 40, 44)],
  ['end', 0, 'dusk', S(82, 5, -5, -12, 34, 50), S(82, 5, -5, 4, 36, 54)],
  ['end', 0.3, 'golden', S(0, 1.6, -4, 14, 38, 46), S(0, 2, -5, -4, 28, 24)],
  ['end', 0.6, 'tomb', S(166, 2, -4, -10, 30, 30), S(166, 2.2, -5, 4, 26, 18)],
  ['end', 0.82, 'golden', S(82, 5, -6, 8, 30, 42), S(82, 4, -3, -2, 40, 64)],
].map(([s, f, mood, a, b]) => ({ t0: at(s, f), mood, a, b, s }));
SH.forEach((q, i) => { q.t1 = i + 1 < SH.length ? SH[i + 1].t0 : END; });
const ez = (x) => { x = Math.min(1, Math.max(0, x)); return 0.35 * x + 0.65 * x * x * (3 - 2 * x); };
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3, seed: 7 });
life.fallers({ count: 16, cut: 'leaf', colors: [C.gold, C.verm, '#c98a52'], size: [0.12, 0.2] }); life.flock({ size: 5, every: 14, cross: 12 }); life.cloudShadows({ count: 3, alpha: 0.08 });
life.reset(H.target); H.onRestart(() => life.reset(H.target));
// mercury glints running down the rivers; lamp light on the tomb ceiling: gold stars
const glints = new T3.InstancedMesh(new T3.CircleGeometry(0.16, 10), new T3.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 }), 90); glints.frustumCulled = false; glints.name = 'life'; H.scene.add(glints);
const stars = new T3.InstancedMesh(new T3.CircleGeometry(0.1, 5), new T3.MeshBasicMaterial({ color: '#ffe6a0' }), 120); stars.frustumCulled = false; stars.name = 'life'; H.scene.add(stars);
const ob = new T3.Object3D(), sr = P2.rng(3), SP = Array.from({ length: 120 }, () => [134 + sr() * 66, 5 + sr() * 8, -34 + sr() * 40, sr() * 6]);
const vap = new T3.InstancedMesh(new T3.CircleGeometry(0.28, 12), new T3.MeshBasicMaterial({ color: '#dfe8ee', transparent: true, opacity: 0.45, depthWrite: false }), 40); vap.frustumCulled = false; vap.name = 'life'; H.scene.add(vap);
H.setCameraController((t, dt, ctx) => {
  let q = SH[0]; for (const s of SH) if (t >= s.t0) q = s;
  const u = ez((t - q.t0) / (q.t1 - q.t0)), L = (a, b) => a + (b - a) * u, tg = q.a.t.map((v, i) => L(v, q.b.t[i]));
  const az = (L(q.a.az, q.b.az) + sin(t * 0.5) * 0.25) * Math.PI / 180, p = L(q.a.p, q.b.p) * Math.PI / 180, d = L(q.a.d, q.b.d);
  ctx.target.set(...tg); ctx.camera.position.set(tg[0] + sin(az) * cos(p) * d, tg[1] + sin(p) * d, tg[2] + cos(az) * cos(p) * d); ctx.camera.lookAt(ctx.target);
  ctx.setFocus(...tg); ctx.post.o.focusBand = d < 20 ? 0.42 : 0.36; ctx.post.o.ramp = 0.42; ctx.post.o.maxBlur = 11;
  H.mixMood(q.mood, q.mood, 0); ctx.fitShadow(ctx.lights, ctx.target);
  life.group && (life.group.visible = q.mood !== 'tomb'); const tomb = q.mood === 'tomb'; glints.visible = stars.visible = tomb; vap.visible = q.s === 'mercury' && !tomb; H.scene.traverse((o) => { if (o.name === 'life' && o.isGroup) o.visible = !tomb; });
  beam.visible = q.s === 'mercury' && t > at('mercury', 0.36) && t < at('mercury', 0.76);
});
H.onStep((t, dt) => {
  life.update(dt, H.target);
  for (const [h, es] of flipOf) { let a = 0, prev = 0; for (const e of es) { if (t < e.t) break; const u = Math.min(1, (t - e.t) / e.dur), k = u * u * (3 - 2 * u); a = prev + (e.to - prev) * k; prev = e.to; } h.group.rotation.y = h.yaw0 + a * Math.PI; }
  let i = 0; for (const r of [rivA, rivB]) for (let k = 0; k < 45; k++) { const n = r.pts.length, f = ((k / 45 + t * 0.03) % 1) * (n - 1), p = r.pts[Math.floor(f)], o = Math.sin(k * 7.3) * 0.7; ob.position.set(p[0], 0.12, p[1] + o); ob.rotation.set(-Math.PI / 2, 0, 0); ob.scale.set(1.6 + 0.8 * sin(k * 3), 0.5, 1); ob.updateMatrix(); glints.setMatrixAt(i++, ob.matrix); } glints.instanceMatrix.needsUpdate = true;
  SP.forEach(([x, y, z, p], k) => { ob.position.set(x, y, z); ob.rotation.set(-0.5, 0, 0); ob.scale.setScalar(0.7 + 0.35 * sin(t * 1.2 + p)); ob.updateMatrix(); stars.setMatrixAt(k, ob.matrix); }); stars.instanceMatrix.needsUpdate = true;
  for (let k = 0; k < 40; k++) { const u = (t * 0.09 + k / 40) % 1; ob.position.set(82 + sin(k * 4.1) * 11 + sin(t * 0.6 + k) * 0.6, 4 + u * 9 + (k % 3), -2 - (k % 5)); ob.rotation.set(0, 0, 0); ob.scale.setScalar((0.4 + u) * Math.min(1, (1 - u) * 3)); ob.updateMatrix(); vap.setMatrixAt(k, ob.matrix); } vap.instanceMatrix.needsUpdate = true;
  { const a = new T3.Vector3(65.2, 3.8, 8), b = new T3.Vector3(92, 9.5 + sin(t * 0.9) * 2.4, -2); beam.position.copy(a).add(b).multiplyScalar(0.5); beam.scale.y = a.distanceTo(b); beam.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), b.clone().sub(a).normalize()); }
  emperor.group.rotation.z = sin(t * 0.9) * 0.02; scribe.group.rotation.z = sin(t * 1.3) * 0.03;
  for (const [k, h] of (G.dig || []).entries()) h.group.rotation.z = sin(t * 3.2 + k * 2) * 0.05; for (const [k, h] of G.farm.entries()) if (k) h.group.rotation.z = sin(t * 2.6 + k) * 0.06; for (const [k, h] of G.craft.entries()) h.group.rotation.z = sin(t * 2 + k) * 0.05;
});
H.start();
window.__film = { END, SH: SH.map((s) => [s.t0, s.t1, s.s]), total: TL.total };
