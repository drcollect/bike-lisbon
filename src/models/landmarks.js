// Landmarks of Lisbon, all made in code. Positions, axes and sizes were read from the OSM footprints
// (data/osm/raw.json) and are written out here as numbers, so nothing is loaded at run time.
//
// Every model is built in its own frame (x = long axis or facade width, y up) and then baked into world
// orientation with rotateY(a), so the caller only has to translate it to `at` (yaw is 0 everywhere).
// Colliders are boxes in that same baked frame: { x, z, hx, hz, yaw, h }, with yaw as in object.rotation.y.
import * as THREE from 'three';
import { box, cyl, cone, sphere, tube, lathe, extrude, merge, tint, place } from './kit.js';
import { rng, lerp } from '../util.js';

const PI = Math.PI, { sin, cos, sqrt, atan2, abs, hypot, floor, round, max, min } = Math;

// ---------------------------------------------------------------- palette
const LIME = '#e4dccb', LIME2 = '#d6ccb8', LIME3 = '#bcb09b';   // pale limestone (lioz), its mouldings, its shade
const WHITE = '#ebe6da', VOID = '#6a6256', GLASS = '#71787a';
const BRONZE = '#5b8a77', BRONZE2 = '#48705f', DARKBRONZE = '#64786a';
const TILE = '#b4613f', ROMAN = '#d5c7aa', ROMAN2 = '#c3b393';
const CASTLE = ['#c2ac89', '#b9a27f', '#c8b390', '#b19a78', '#bea783'];
const IRON = '#5a665f', IRON2 = '#6c7871', IRON3 = '#48534d';

// ---------------------------------------------------------------- geometry helpers
/** Triangle soup (flat normals) or indexed mesh (smooth normals) to a kit-style geometry. */
function mesh(pos, color, index) {
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (index) { g.setIndex(index); g.computeVertexNormals(); g = g.toNonIndexed(); } else g.computeVertexNormals();
  return tint(g, color);
}
const area = (o) => { let s = 0; for (let i = 0; i < o.length; i++) { const p = o[i], q = o[(i + 1) % o.length]; s += p[0] * q[1] - q[0] * p[1]; } return s / 2; };
const ccw = (o) => (area(o) > 0 ? o : [...o].reverse());
/** Grow (d > 0) or shrink a closed [x,z] outline with mitred corners. */
function offset(o, d) {
  const n = o.length;
  return o.map((p, i) => {
    const a = o[(i + n - 1) % n], b = o[(i + 1) % n];
    let e = [p[0] - a[0], p[1] - a[1]], f = [b[0] - p[0], b[1] - p[1]];
    const le = hypot(...e) || 1, lf = hypot(...f) || 1; e = [e[1] / le, -e[0] / le]; f = [f[1] / lf, -f[0] / lf];
    const m = [e[0] + f[0], e[1] + f[1]], k = 2 / max(0.5, m[0] * m[0] + m[1] * m[1]);
    return [p[0] + m[0] * k * d, p[1] + m[1] * k * d];
  });
}
/** Lid over an outline. up = true faces the sky. */
function lid(o, y, color, up = true) {
  const v = o.map((p) => new THREE.Vector2(p[0], p[1])), pos = [];
  for (const t of THREE.ShapeUtils.triangulateShape(v, [])) for (const i of up ? [t[0], t[2], t[1]] : t) pos.push(o[i][0], y, o[i][1]);
  return mesh(pos, color);
}
/** Skin through closed rings of [x,y,z] (same count, counter-clockwise in x/z, bottom to top). Normals are smooth around, hard between bands. */
function rings(list, color, { smooth = true, all = false } = {}) {
  const n = list[0].length, out = [];
  if (all) {
    const pos = list.flat(2), ix = [];
    for (let r = 0; r + 1 < list.length; r++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = r * n; ix.push(a + i, a + n + j, a + j, a + i, a + n + i, a + n + j); }
    return mesh(pos, color, ix);
  }
  for (let r = 0; r + 1 < list.length; r++) {
    const A = list[r], B = list[r + 1], c = Array.isArray(color) ? color[r % color.length] : color;
    if (smooth) {
      const ix = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n; ix.push(i, n + j, j, i, n + i, n + j); }
      out.push(mesh([...A, ...B].flat(), c, ix));
    } else {
      const pos = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n; pos.push(...A[i], ...B[j], ...A[j], ...A[i], ...B[i], ...B[j]); }
      out.push(mesh(pos, c));
    }
  }
  return merge(out);
}
/** Outline pushed up from y0 to y1, with a lid. */
const prism = (o, y0, y1, color, { top = color, smooth = false } = {}) => { o = ccw(o);
  return merge(rings([o.map((p) => [p[0], y0, p[1]]), o.map((p) => [p[0], y1, p[1]])], color, { smooth }), top && lid(o, y1, top)); };
/** Moulded body: profile = [[offset, y], ...] applied to an outline. */
const moulded = (o, profile, color, { top = color, smooth = false } = {}) => { o = ccw(o);
  const rs = profile.map(([d, y]) => offset(o, d).map((p) => [p[0], y, p[1]]));
  return merge(rings(rs, color, { smooth }), top && lid(rs.at(-1).map((p) => [p[0], p[2]]), profile.at(-1)[1], top)); };
/** Smooth limb: path = [[x,y,z, r, r2], ...]; r is measured along the side axis (x, or z for limbs that run along x). folds = drapery depth. */
function limb(path, color, seg = 7, { folds = 0, ref } = {}) {
  const P = path.map((p) => new THREE.Vector3(p[0], p[1], p[2])), n = P.length, pos = [], ix = [];
  const span = P[n - 1].clone().sub(P[0]); const R = ref ? new THREE.Vector3(...ref) : abs(span.x) > max(abs(span.y), abs(span.z)) ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
  P.forEach((c, i) => {
    const t = P[min(i + 1, n - 1)].clone().sub(P[max(i - 1, 0)]).normalize();
    const s = R.clone().addScaledVector(t, -R.dot(t)).normalize(), u = t.clone().cross(s), r = path[i][3], q = path[i][4] ?? r, f = path[i][5] ?? folds;
    for (let k = 0; k < seg; k++) { const a = (k / seg) * 2 * PI, m = 1 + (k % 2 ? -f : f); const v = c.clone().addScaledVector(s, cos(a) * r * m).addScaledVector(u, sin(a) * q * m); pos.push(v.x, v.y, v.z); }
  });
  for (let i = 0; i + 1 < n; i++) for (let k = 0; k < seg; k++) { const j = (k + 1) % seg, a = i * seg, b = a + seg; ix.push(a + k, a + j, b + k, a + j, b + j, b + k); }
  for (const [i, f] of [[0, 1], [n - 1, 0]]) { const c = pos.length / 3; pos.push(P[i].x, P[i].y, P[i].z); for (let k = 0; k < seg; k++) { const j = (k + 1) % seg, a = i * seg; f ? ix.push(c, a + j, a + k) : ix.push(c, a + k, a + j); } }
  return mesh(pos, color, ix);
}
/** Thin sheet seen from both sides, in the x/y plane. The two faces stand 8 cm apart so that they do not shade each other. */
function sheet(outline, holes, color, x = 0, y = 0, z = 0, rot) {
  const s = new THREE.Shape(outline.map((p) => new THREE.Vector2(...p))); for (const h of holes) s.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(...p))));
  const f = new THREE.ShapeGeometry(s).toNonIndexed(); f.deleteAttribute('uv'); tint(f, color);
  return place(merge(f.clone().translate(0, 0, 0.04), flip(f).translate(0, 0, -0.04)), x, y, z, rot);
}
/** Turn a geometry inside out (order of vertices and normals). */
function flip(g, normals = true) {
  for (const a of Object.values(g.attributes)) for (let i = 0; i < a.count; i += 3) for (let k = 0; k < 3; k++) { const i1 = (i + 1) * 3 + k, i2 = (i + 2) * 3 + k, t = a.array[i1]; a.array[i1] = a.array[i2]; a.array[i2] = t; }
  if (normals) { const n = g.attributes.normal.array; for (let i = 0; i < n.length; i++) n[i] = -n[i]; }
  return g;
}
const mirrorX = (g) => { const o = g.clone(); for (const k of ['position', 'normal']) { const a = o.attributes[k].array; for (let i = 0; i < a.length; i += 3) a[i] = -a[i]; } return flip(o, false); };
const at = (g, x, y, z, ry = 0, s = 1) => place(g.clone(), x, y, z, [0, ry, 0], s);
/** Box without its hidden bottom (10 triangles). */
function slab(w, h, d, color, x = 0, y = 0, z = 0, ry = 0) {
  const a = w / 2, b = d / 2, q = [], f = (p1, p2, p3, p4) => q.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
  f([-a, 0, b], [a, 0, b], [a, h, b], [-a, h, b]); f([a, 0, -b], [-a, 0, -b], [-a, h, -b], [a, h, -b]);
  f([a, 0, b], [a, 0, -b], [a, h, -b], [a, h, b]); f([-a, 0, -b], [-a, 0, b], [-a, h, b], [-a, h, -b]); f([-a, h, b], [a, h, b], [a, h, -b], [-a, h, -b]);
  return place(mesh(q, color), x, y, z, [0, ry, 0]);
}
/** Flat picture on a wall: outline in x/y facing +z, then placed. Use for dark windows. */
function decal(outline, color, x, y, z, ry = 0) {
  const g = new THREE.ShapeGeometry(new THREE.Shape(outline.map((p) => new THREE.Vector2(...p)))).toNonIndexed(); g.deleteAttribute('uv');
  return place(tint(g, color), x, y, z, [0, ry, 0]);
}
const UNIT = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const rect = (w, h, y = 0) => [[-w / 2, y], [w / 2, y], [w / 2, y + h], [-w / 2, y + h]];
/** Opening with a round head: half width w, springing height s, floor y0. */
const round_ = (w, s, y0 = 0, n = 10, x = 0) => [[x + w, y0], ...Array.from({ length: n + 1 }, (_, i) => [x + w * cos((i / n) * PI), s + w * sin((i / n) * PI)]), [x - w, y0]];
/** Opening with a pointed head, apex h above the springing. */
function pointed(w, s, h, y0 = 0, n = 5, x = 0) {
  const R = (h * h + w * w) / (2 * w), e = atan2(h, R - w), o = [[x + w, y0]];
  for (let i = 0; i <= n; i++) { const t = (i / n) * e; o.push([x + w - R + R * cos(t), s + R * sin(t)]); }
  for (let i = n - 1; i >= 0; i--) { const t = (i / n) * e; o.push([x - w + R - R * cos(t), s + R * sin(t)]); }
  o.push([x - w, y0]); return o;
}
/** Wall outline x0..x1, y0..y1 with openings that reach the floor (each a list from round_/pointed, right to left). */
const gateWall = (x0, x1, y0, y1, ...open) => [[x0, y0], ...open.flatMap((o) => [...o].reverse()), [x1, y0], [x1, y1], [x0, y1]];
/** Band around an arch head: outline between two openings of the same kind. */
const archBand = (outer, inner) => [...outer, ...[...inner].reverse()];
const circle = (r, n = 16, x = 0, y = 0) => Array.from({ length: n }, (_, i) => [x + r * cos((i / n) * 2 * PI), y + r * sin((i / n) * 2 * PI)]);
/** Merlons along a line at height y. */
function merlons(ax, az, bx, bz, y, color, { w = 0.9, gap = 0.75, h = 1.2, t = 0.5 } = {}) {
  const L = hypot(bx - ax, bz - az), n = max(1, round((L + gap) / (w + gap))), ry = -atan2(bz - az, bx - ax), out = [];
  for (let i = 0; i < n; i++) { const k = n === 1 ? 0.5 : (w / 2 + (i * (L - w)) / (n - 1)) / L; const c = Array.isArray(color) ? color[(i * 7 + round(abs(ax))) % color.length] : color;
    out.push(slab(w, h, t, c, lerp(ax, bx, k), y, lerp(az, bz, k), ry)); }
  return out;
}
/** Hipped roof over a four-sided outline; the ridge runs along the longer side. inset pulls the ridge ends in. */
function hip(o, y, rise, color, inset = 1, eave = 0.3) {
  o = offset(ccw(o), eave); const d = (p, q) => hypot(p[0] - q[0], p[1] - q[1]); if (d(o[0], o[1]) < d(o[1], o[2])) o = [o[1], o[2], o[3], o[0]];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], e = mid(o[1], o[2]), f = mid(o[3], o[0]), L = d(e, f), W = d(o[1], o[2]), k = min(0.5, (inset * W) / 2 / L);
  const E = [lerp(e[0], f[0], k), y + rise, lerp(e[1], f[1], k)], F = [lerp(f[0], e[0], k), y + rise, lerp(f[1], e[1], k)], [a, b, c, g] = o.map((p) => [p[0], y, p[1]]);
  return merge(mesh([...a, ...E, ...b, ...a, ...F, ...E, ...b, ...E, ...c, ...c, ...F, ...g, ...c, ...E, ...F, ...g, ...F, ...a], color), lid(o, y, LIME3, false));
}
const quad = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
/** Soft stains: low-frequency noise per vertex plus a darker foot. */
function weather(g, amt = 0.07, foot = 0, footH = 3) {
  const p = g.attributes.position.array, c = g.attributes.color.array;
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2]; const n = sin(x * 0.71 + y * 0.37 + 1.3) * sin(z * 0.63 - y * 0.41 + 0.7) + 0.6 * sin(x * 1.9 + z * 2.3 + y * 1.1);
    const f = (1 + amt * n * 0.62) * (1 - foot * max(0, 1 - max(0, y) / footH)); c[i] *= f; c[i + 1] *= f; c[i + 2] *= f;
  }
  return g;
}
const bake = (a, ...parts) => merge(parts).rotateY(a);
const solid = (a, ...list) => list.map(([x, z, hx, hz, h, yaw = 0]) => ({ x: +(x * cos(a) + z * sin(a)).toFixed(2), z: +(-x * sin(a) + z * cos(a)).toFixed(2), hx, hz, yaw: a + yaw, h }));

// ---------------------------------------------------------------- figures (all face +z, feet on y = 0)
const HANG = [[0.115, 0.775, 0, 0.034], [0.15, 0.62, 0.01, 0.028], [0.14, 0.47, 0.05, 0.02]];
/** Standing figure of height h. armL is on +x, armR on -x; paths are in units of the height. */
function figure(h, color, { seg = 12, armL = HANG, armR, legs = false, cloak = false, hair = true, low = false, folds = 0.12, head = 8, extra = [] } = {}) {
  if (low) { seg = 8; head = 6; hair = false; }
  const p = [], R = armR ?? HANG.map(([x, ...r]) => [-x, ...r]);
  if (legs) {
    for (const s of [1, -1]) p.push(limb([[s * 0.06, 0, 0.075, 0.03, 0.02], [s * 0.06, 0.03, s > 0 ? 0.03 : 0, 0.032, 0.035], [s * 0.058, 0.25, s > 0 ? 0.02 : 0, 0.042], [s * 0.05, 0.5, 0, 0.055]], color, 6));
    p.push(limb([[0, 0.3, 0, 0.135, 0.11, folds], [0, 0.45, 0, 0.115, 0.095, folds], [0, 0.6, 0, 0.09, 0.075, 0.02], [0, 0.72, 0.01, 0.11, 0.08, 0], [0, 0.79, 0, 0.115, 0.065, 0], [0, 0.84, 0, 0.055, 0.045, 0], [0, 0.89, 0.005, 0.034, 0.034, 0]], color, seg));
  } else {
    p.push(limb([[0, 0, 0, 0.155, 0.135, folds], [0.005, 0.12, 0, 0.14, 0.12, folds], [0.012, 0.32, 0, 0.115, 0.098, folds], [0.012, 0.5, 0, 0.108, 0.088, folds * 0.6], [0.004, 0.61, 0, 0.083, 0.066, 0.02], [0, 0.72, 0.012, 0.107, 0.08, 0], [0, 0.79, 0, 0.112, 0.063, 0], [0, 0.84, 0, 0.055, 0.045, 0], [0, 0.89, 0.005, 0.033, 0.033, 0]], color, seg));
  }
  if (cloak) p.push(limb([[0, 0.05, -0.13, 0.16, 0.05, 0.12], [0, 0.35, -0.11, 0.15, 0.05, 0.12], [0, 0.65, -0.075, 0.125, 0.05, 0.05], [0, 0.82, -0.03, 0.09, 0.05, 0]], color, seg));
  const joint = (a) => [[Math.sign(a[0][0]) * 0.05, 0.785, 0, 0.036], ...a]; // shoulders grow out of the chest
  p.push(limb(joint(armL), color, low ? 4 : 5), limb(joint(R), color, low ? 4 : 5), sphere(0.056, color, 0, 0.935, 0.008, [0.86, 1.14, 1], head, 5), hair && sphere(0.056, color, 0, 0.95, -0.012, [0.98, 1.05, 1], head, 4), ...extra);
  return place(merge(p), 0, 0, 0, [0, 0, 0], h);
}
/** Seated draped figure; h is its height when it would stand. */
function seated(h, color, { armL = [[0.115, 0.5, 0, 0.034], [0.15, 0.36, 0.05, 0.028], [0.1, 0.27, 0.16, 0.02]], armR, seg = 10, head = 8, extra = [] } = {}) {
  const R = armR ?? armL.map(([x, ...r]) => [-x, ...r]);
  return place(merge(
    limb([[0, 0, 0.275, 0.125, 0.08, 0.16], [0, 0.11, 0.27, 0.112, 0.066, 0.16], [0, 0.22, 0.245, 0.115, 0.075, 0.08], [0, 0.265, 0.12, 0.13, 0.075, 0.04], [0, 0.25, -0.02, 0.125, 0.09, 0]], color, seg, { ref: [1, 0, 0] }),
    limb([[0, 0.16, -0.02, 0.12, 0.1], [0, 0.3, -0.01, 0.095, 0.08], [0, 0.44, 0.01, 0.107, 0.078], [0, 0.52, 0, 0.11, 0.06], [0, 0.565, 0, 0.05, 0.042], [0, 0.61, 0.008, 0.033]], color, seg),
    limb([[0.05, 0.51, 0, 0.036], ...armL], color, 5), limb([[-0.05, 0.51, 0, 0.036], ...R], color, 5), sphere(0.056, color, 0, 0.665, 0.012, [0.86, 1.14, 1], head, 5), sphere(0.056, color, 0, 0.68, -0.01, [0.98, 1.05, 1], head, 4), ...extra), 0, 0, 0, [0, 0, 0], h);
}
/** Reclining figure along x (head at +x), length about l. */
const reclining = (l, color) => place(merge(
  limb([[-0.55, 0.05, 0.05, 0.05], [-0.25, 0.16, 0.06, 0.1], [0, 0.13, 0, 0.13], [0.16, 0.24, 0, 0.12], [0.3, 0.42, 0, 0.13], [0.36, 0.5, 0, 0.06], [0.38, 0.56, 0, 0.045]], color, 7),
  limb([[-0.5, 0.04, -0.06, 0.045], [-0.2, 0.09, -0.08, 0.08], [0, 0.12, -0.03, 0.1]], color, 5), limb([[0.3, 0.45, 0.1, 0.045], [0.45, 0.2, 0.12, 0.04], [0.5, 0.03, 0.1, 0.04]], color, 4),
  limb([[0.3, 0.45, -0.08, 0.045], [0.12, 0.34, -0.14, 0.04], [-0.1, 0.24, -0.1, 0.03]], color, 4), sphere(0.075, color, 0.4, 0.62, 0, [0.95, 1.15, 0.95], 7, 5)), 0, 0, 0, [0, 0, 0], l);
/** Wing that rises from (0,0) to the outside (+x) and up. */
const wing = (h, color) => sheet([[0, 0], [0.1, -0.12], [0.2, -0.3], [0.3, -0.24], [0.4, -0.05], [0.5, 0.2], [0.52, 0.45], [0.44, 0.52], [0.3, 0.42], [0.12, 0.22]].map(([x, y]) => [x * h, y * h]), [], color);
/** Horse facing +z in real metres (withers 1.6). raise = the lifted foreleg. */
function horse(color, dark, { low = false } = {}) {
  const leg = (pts) => limb(pts, color, 6), p = [];
  p.push(limb([[0, 1.3, -0.95, 0.1, 0.12], [0, 1.33, -0.84, 0.25, 0.27], [0, 1.3, -0.55, 0.31, 0.35], [0, 1.24, -0.15, 0.31, 0.34], [0, 1.24, 0.25, 0.3, 0.35], [0, 1.32, 0.58, 0.24, 0.33], [0, 1.4, 0.76, 0.12, 0.18]], color, 10));
  p.push(limb([[0, 1.3, 0.42, 0.2, 0.32], [0, 1.6, 0.74, 0.15, 0.25], [0, 1.88, 0.94, 0.115, 0.18], [0, 2.08, 1.02, 0.1, 0.14], [0, 2.18, 1.03, 0.07, 0.09]], color, 9));
  p.push(limb([[0, 2.17, 0.93, 0.07, 0.08], [0, 2.12, 1.05, 0.105, 0.13], [0, 1.98, 1.24, 0.085, 0.11], [0, 1.8, 1.42, 0.06, 0.075], [0, 1.74, 1.47, 0.055, 0.06]], color, 8));
  for (const s of [1, -1]) p.push(cone(0.035, 0.15, color, s * 0.06, 2.2, 0.98, 4));
  p.push(limb([[0, 2.24, 1.02, 0.03, 0.06], [0, 2.1, 0.86, 0.045, 0.1], [0, 1.85, 0.72, 0.05, 0.13], [0, 1.6, 0.48, 0.05, 0.12]], dark, 6));
  p.push(limb([[0, 1.45, -0.86, 0.05], [0, 1.48, -1.06, 0.075], [0, 1.2, -1.28, 0.1], [0, 0.8, -1.34, 0.085], [0, 0.45, -1.28, 0.03]], dark, 7));
  if (!low) {
    p.push(leg([[0.16, 1.2, 0.52, 0.13, 0.17], [0.17, 1.0, 0.72, 0.09, 0.11], [0.17, 0.92, 0.96, 0.065], [0.17, 0.68, 0.94, 0.045], [0.17, 0.52, 0.84, 0.05], [0.17, 0.44, 0.76, 0.055]]));
    p.push(leg([[-0.16, 1.2, 0.5, 0.12, 0.17], [-0.16, 0.85, 0.52, 0.075, 0.09], [-0.16, 0.5, 0.54, 0.055], [-0.16, 0.16, 0.54, 0.045], [-0.16, 0.08, 0.58, 0.065], [-0.16, 0, 0.6, 0.075]]));
    p.push(leg([[0.17, 1.25, -0.66, 0.14, 0.26], [0.18, 0.88, -0.72, 0.09, 0.14], [0.18, 0.58, -0.94, 0.055, 0.07], [0.18, 0.18, -0.88, 0.045], [0.18, 0.08, -0.84, 0.065], [0.18, 0, -0.82, 0.075]]));
    p.push(leg([[-0.17, 1.25, -0.6, 0.14, 0.26], [-0.18, 0.88, -0.5, 0.09, 0.14], [-0.18, 0.56, -0.62, 0.055, 0.07], [-0.18, 0.18, -0.5, 0.045], [-0.18, 0.08, -0.46, 0.065], [-0.18, 0, -0.44, 0.075]]));
  }
  return merge(p);
}
/** Rider in armour with cloak and plumed helmet, for horse(). */
const rider = (color, dark) => merge(
  limb([[0, 1.5, -0.12, 0.2, 0.17], [0, 1.72, -0.12, 0.15, 0.13], [0, 1.95, -0.1, 0.2, 0.14], [0, 2.07, -0.12, 0.2, 0.11], [0, 2.14, -0.12, 0.1, 0.08], [0, 2.22, -0.1, 0.06]], color, 10),
  ...[1, -1].map((s) => limb([[s * 0.12, 1.55, -0.08, 0.13], [s * 0.34, 1.42, 0.16, 0.1], [s * 0.39, 1.05, 0.12, 0.075], [s * 0.38, 0.86, 0.1, 0.055], [s * 0.38, 0.82, 0.28, 0.04]], color, 6, { ref: [0, 0, 1] })),
  limb([[-0.2, 2.02, -0.1, 0.075], [-0.38, 1.85, 0.05, 0.06], [-0.4, 1.95, 0.36, 0.045], [-0.4, 1.98, 0.42, 0.05]], color, 6, { ref: [0, 1, 0] }), tube([-0.4, 1.78, 0.46], [-0.4, 2.5, 0.34], 0.025, dark, 4),
  limb([[0.2, 2.02, -0.1, 0.075], [0.32, 1.8, 0.02, 0.06], [0.14, 1.68, 0.3, 0.045]], color, 6),
  limb([[0, 2.08, -0.2, 0.2, 0.06], [0, 1.8, -0.36, 0.27, 0.08, 0.12], [0, 1.5, -0.62, 0.34, 0.08, 0.14], [0, 1.28, -0.9, 0.34, 0.06, 0.14]], dark, 10),
  sphere(0.115, color, 0, 2.32, -0.08, [0.86, 1.12, 1], 8, 6), sphere(0.13, dark, 0, 2.38, -0.1, [0.95, 0.85, 1.1], 8, 5),
  limb([[0, 2.42, 0.02, 0.03], [0, 2.56, -0.06, 0.07], [0, 2.58, -0.2, 0.075], [0, 2.42, -0.34, 0.05], [0, 2.26, -0.36, 0.02]], dark, 6));
/** Walking lion facing +z, in metres (shoulder 1.1). */
const lion = (color, dark) => merge(
  limb([[0, 0.88, -0.98, 0.1], [0, 0.88, -0.86, 0.22, 0.25], [0, 0.85, -0.45, 0.23, 0.25], [0, 0.86, 0.1, 0.25, 0.29], [0, 0.95, 0.5, 0.26, 0.33], [0, 1.05, 0.72, 0.18, 0.22]], color, 9),
  sphere(0.42, dark, 0, 1.12, 0.66, [0.92, 1.08, 0.8], 10, 7), sphere(0.23, color, 0, 1.22, 1.0, [0.95, 1, 1], 8, 6), limb([[0, 1.2, 1.08, 0.13, 0.12], [0, 1.15, 1.3, 0.1, 0.09]], color, 6),
  ...[[0.17, 0.5, 0.14], [-0.17, 0.5, -0.08], [0.17, -0.7, -0.12], [-0.17, -0.7, 0.12]].map(([x, z, d]) => limb([[x, 0.85, z, 0.13, 0.17], [x, 0.48, z + d * 0.4, 0.085], [x, 0.12, z + d, 0.07], [x, 0.05, z + d + 0.05, 0.09, 0.05], [x, 0.05, z + d + 0.2, 0.08, 0.05]], color, 6, { ref: [1, 0, 0] })),
  limb([[0, 0.95, -0.95, 0.045], [0, 0.75, -1.25, 0.035], [0, 0.4, -1.3, 0.03], [0, 0.3, -1.5, 0.035], [0, 0.38, -1.62, 0.07]], dark, 5));
/** Ox, elephant and other broad beasts, lying: just the body with a head. */
const ox = (color) => merge(limb([[0, 0.95, -1.1, 0.12], [0, 0.95, -0.95, 0.3, 0.33], [0, 0.9, -0.3, 0.34, 0.38], [0, 0.95, 0.4, 0.31, 0.38], [0, 1.1, 0.75, 0.2, 0.26], [0, 1.1, 0.95, 0.15, 0.17], [0, 0.95, 1.25, 0.12, 0.13], [0, 0.85, 1.4, 0.09, 0.09]], color, 7),
  ...[[0.2, 0.5], [-0.2, 0.62], [0.2, -0.85], [-0.2, -0.75]].map(([x, z]) => limb([[x, 0.85, z, 0.13, 0.16], [x, 0.4, z, 0.08], [x, 0, z + 0.05, 0.075]], color, 4)),
  ...[1, -1].map((s) => limb([[s * 0.1, 1.22, 1.0, 0.045], [s * 0.3, 1.3, 1.02, 0.035], [s * 0.36, 1.48, 1.08, 0.012]], LIME3, 4)));

// ---------------------------------------------------------------- parts used by several buildings
/** Corinthian-looking column, total height h, shaft radius r. */
const column = (h, r, color, seg = 14, ped = 0) => merge(slab(r * 2.9, 0.22, r * 2.9, color), lathe([[r * 1.4, 0.2], [r * 1.42, 0.34], [r * 1.15, 0.44], [r * 1.22, 0.58], [r, 0.7], [r, h * 0.35], [r * 0.86, h - r * 2.6], [r * 0.98, h - r * 2.5], [r * 0.88, h - r * 2.35], [r * 1.02, h - r * 1.5], [r * 0.98, h - r * 1.4], [r * 1.4, h - r * 0.4]], color, seg), slab(r * 2.7, r * 0.42, r * 2.7, color, 0, h - r * 0.42, 0));
/** Royal arms: shield, crown and side scrolls; faces +z, height about h. */
const arms = (h, color, dark = color) => place(merge(
  extrude([[0, 0], [0.24, 0.12], [0.33, 0.32], [0.33, 0.62], [-0.33, 0.62], [-0.33, 0.32], [-0.24, 0.12]], 0.16, color), sphere(0.2, dark, 0, 0.38, 0.07, [0.8, 1, 0.35], 8, 6),
  place(lathe([[0.24, 0.6], [0.26, 0.68], [0.2, 0.7], [0.25, 0.8], [0.12, 0.9], [0.05, 0.93], [0.05, 1.0], [0, 1.02]], color, 8), 0, 0, 0.02, [0, 0, 0], [1, 1, 0.55]), ...[1, -1].map((s) => extrude([[0.3, 0.7], [0.42, 0.74], [0.47, 0.6], [0.55, 0.56], [0.5, 0.44], [0.55, 0.34], [0.46, 0.26], [0.46, 0.14], [0.34, 0.12], [0.26, 0], [0.16, 0.02], [0.3, 0.3]].map(([x, y]) => [s * x, y]), 0.09, dark))), 0, 0, 0, [0, 0, 0], h);
/** Balustrade along a line: plinth, rail and posts, with dark gaps suggested by spacing. */
function balustrade(ax, az, bx, bz, y, color, { h = 1.1, step = 1.1, w = 0.32, t = 0.3 } = {}) {
  const L = hypot(bx - ax, bz - az), ry = -atan2(bz - az, bx - ax), n = max(2, round(L / step)), mx = (ax + bx) / 2, mz = (az + bz) / 2, out = [slab(L + t, 0.18, t, color, mx, y, mz, ry), box(L + t, 0.18, t * 1.25, color, mx, y + h - 0.18, mz, [0, ry, 0])];
  for (let i = 0; i <= n; i++) { const g = slab(i % 4 ? w * 0.6 : w * 1.4, h - 0.3, i % 4 ? t * 0.6 : t * 1.1, color, lerp(ax, bx, i / n), y + 0.15, lerp(az, bz, i / n), ry); out.push(g); }
  return out;
}

// ================================================================ 1. Arco da Rua Augusta (w41683195)
// Frame: +z is the river front. Block 20.4 x 14.4 m, arch 8.8 m wide, arcade passage through both piers.
const A_ARCO = 0.282;
function arco() {
  const p = [], W = 10.2, hw = 4.4, sp = 9.7, top = 14.8, seg = 16, open = round_(hw, sp, -3, seg);
  p.push(extrude(gateWall(-W, W, -3, top, open), 3.7, LIME, [], 0, 0, 5.35), extrude(gateWall(-W, W, -3, top, open), 3.6, LIME, [], 0, 0, -5.4));
  p.push(extrude(gateWall(-W, W, 7.4, top, round_(hw, sp, 7.4, seg)), 7.2, LIME2, [], 0, 0, -0.05));
  for (const s of [1, -1]) { // arched mouths of the side passages
    p.push(extrude(gateWall(-3.6, 3.6, -3, 7.5, round_(2.9, 4.1, -3, 8)), 0.8, LIME, [], s * 4.82, 0, -0.05, [0, PI / 2, 0]));
    p.push(extrude(gateWall(-3.6, 3.6, -3, 7.5, round_(2.3, 4.4, -3, 8)), 0.8, LIME2, [], s * 9.78, 0, -0.05, [0, PI / 2, 0]));
  }
  // archivolts, imposts, keystones, vault ribs
  for (const f of [1, -1]) {
    p.push(extrude(archBand(round_(5.15, sp, sp, seg), round_(hw, sp, sp, seg)), 0.45, LIME2, [], 0, 0, f * 7.35), extrude(archBand(round_(5.5, sp, sp, seg), round_(5.1, sp, sp, seg)), 0.75, LIME, [], 0, 0, f * 7.3));
    p.push(extrude([[-0.45, 13.6], [0.45, 13.6], [0.7, 15.2], [-0.7, 15.2]], 1.0, LIME, [], 0, 0, f * 7.5));
  }
  for (const z of [6, 3.3, -3.4, -6]) p.push(extrude(archBand(round_(hw + 0.05, sp, 0, seg), round_(hw - 0.28, sp, 0, seg)), 0.9, LIME2, [], 0, 0, z));
  for (const s of [1, -1]) {
    for (const [z, d] of [[5.35, 4.1], [-5.4, 4]]) { p.push(slab(6.2, 0.55, d, LIME2, s * 7.3, 9.25, z), slab(6.15, 1.1, d + 0.1, LIME2, s * 7.3, 0, z)); }
    // projecting pedestals with paired columns on the river front
    p.push(slab(3.5, 7, 2.2, LIME, s * 6.9, -3, 8.2), slab(3.8, 0.9, 2.5, LIME2, s * 6.9, 0, 8.25), slab(3.85, 0.4, 2.5, LIME2, s * 6.9, 3.8, 8.25));
    p.push(slab(2.5, 2.0, 0.12, LIME2, s * 6.9, 1.3, 9.3));
    for (const x of [6.0, 7.85]) p.push(at(column(10.6, 0.62, LIME), s * x, 4.2, 8.3), slab(1.1, 10.6, 0.35, LIME2, s * x, 4.2, 7.3), at(figure(3.5, LIME, { legs: x > 7, cloak: true, seg: 10, hair: false, armR: x > 7 ? [[-0.11, 0.775, 0, 0.034], [-0.17, 0.66, 0.1, 0.028], [-0.12, 0.8, 0.2, 0.02]] : undefined }), s * x, 18, 8.35));
    p.push(slab(0.9, 10.6, 0.35, LIME2, s * 9.6, 4.2, 7.3), decal(round_(0.6, 2.6, 0, 6), LIME3, s * 8.85, 5.4, 7.24), at(reclining(2.7, LIME), s * 9.35, 18, 6.6, s > 0 ? PI : 0));
    // flat pilasters on the street side
    for (const x of [5.95, 9.4]) p.push(slab(1.15, 13.4, 0.35, LIME2, s * x, 1.1, -7.3), slab(1.45, 0.5, 0.6, LIME, s * x, 14.2, -7.3));
    p.push(decal(rect(1.5, 3), VOID, s * 7.7, 2.2, -7.23, PI), slab(2.1, 0.35, 0.5, LIME2, s * 7.7, 5.3, -7.3), decal(rect(1.5, 2.2), VOID, s * 7.7, 8, -7.23, PI), slab(2.1, 0.3, 0.45, LIME2, s * 7.7, 10.3, -7.3));
  }
  // entablature, broken forward over the columns
  const ent = [[2 * W + 0.15, 0.85, 14.6, LIME2, 14.8], [2 * W - 0.1, 0.95, 14.35, LIME, 15.65], [2 * W + 0.7, 0.35, 15.1, LIME2, 16.6], [2 * W + 1.6, 0.5, 16, LIME, 16.95], [2 * W + 1.9, 0.3, 16.3, LIME2, 17.45]];
  for (const [w, h, d, c, y] of ent) p.push(box(w, h, d, c, 0, y, 0), ...[1, -1].map((s) => box(w - 2 * W + 3.4, h, 2.4 + (d - 14.4) / 2, c, s * 6.93, y, 8.05 + (d - 14.4) / 4)));
  for (let i = 0; i < 24; i++) { const x = -9.9 + (i * 19.8) / 23; p.push(slab(0.38, 0.32, 0.35, LIME, x, 16.62, abs(abs(x) - 6.9) < 1.9 ? 9.6 : 7.65), slab(0.38, 0.32, 0.35, LIME, x, 16.62, -7.65)); }
  p.push(slab(2 * W + 0.4, 0.35, 14.8, LIME3, 0, 17.75, 0), slab(20.4, 0.3, 14.4, LIME3, 0, 17.8, 0));
  // attic with the inscription (river) and the clock (street)
  p.push(slab(16.8, 4.6, 12.2, LIME, 0, 18, 0), slab(17.2, 0.6, 12.6, LIME2, 0, 18, 0), box(17.6, 0.4, 13, LIME2, 0, 22.4, 0), box(18.3, 0.35, 13.7, LIME, 0, 22.8, 0), slab(17, 0.3, 12.4, LIME3, 0, 23.1, 0));
  for (const s of [1, -1]) for (const f of [1, -1]) p.push(slab(1.3, 3.8, 0.35, LIME2, s * 7.6, 18.6, f * 6.2), slab(1.1, 3.8, 0.35, LIME2, s * 5.2, 18.6, f * 6.2));
  p.push(slab(8.8, 2.6, 0.25, LIME2, 0, 19.7, 6.2), slab(8.3, 2.2, 0.32, WHITE, 0, 19.9, 6.2));
  const r = rng(7); [[7.2, 21.5], [6.0, 20.97], [7.0, 20.44]].forEach(([w, y]) => { for (let x = -w / 2; x < w / 2 - 0.3;) { const l = min(w / 2 - x, 0.5 + r() * 1.1); p.push(decal(rect(l, 0.26), LIME3, x + l / 2, y, 6.38)); x += l + 0.22; } });
  p.push(at(arms(4.0, WHITE, LIME), 0, 15.5, 8.1));
  const clock = [extrude(circle(1.55, 20), 0.5, LIME2), extrude(circle(1.2, 20), 0.6, '#f3efe2'), slab(0.12, 0.85, 0.06, VOID, 0, 0, 0.32), place(slab(0.13, 0.62, 0.06, VOID), 0, 0, 0.32, [0, 0, -1.9]), ...[0, 1, 2, 3].map((i) => place(slab(0.12, 0.2, 0.05, VOID, 0, 0.95, 0.31), 0, 0, 0, [0, 0, (i * PI) / 2])),
    ...[1, -1].flatMap((s) => [limb([[s * 1.5, 0.9, 0, 0.12], [s * 2.2, 0.6, 0.05, 0.22], [s * 2.6, -0.4, 0.05, 0.28], [s * 3.3, -1.1, 0.05, 0.3], [s * 4.0, -1.5, 0, 0.12]], LIME, 6, { ref: [0, 0, 1] })]), at(arms(1.7, LIME), 0, 1.4, 0.1)];
  p.push(place(merge(clock), 0, 20.2, -6.35, [0, PI, 0]));
  // stepped base and the group: Glory crowns Genius and Valour
  p.push(slab(8.6, 0.9, 5.6, LIME, 0, 23.4, 0), slab(7.4, 0.35, 4.6, LIME2, 0, 24.3, 0), slab(2.9, 1.5, 2.6, LIME, 0, 24.65, -0.2), box(3.3, 0.25, 3, LIME2, 0, 26.05, -0.2));
  const arm = (s) => [[s * 0.11, 0.775, 0, 0.034], [s * 0.24, 0.76, 0.05, 0.028], [s * 0.36, 0.72, 0.1, 0.019]], crown = lathe([[0.75, 0], [0.95, 0.12], [0.85, 0.3], [0.7, 0.18], [0.75, 0]], LIME2, 10);
  p.push(at(figure(5.4, WHITE, { armL: arm(1), armR: arm(-1), cloak: true, folds: 0.12 }), 0, 26.3, -0.2), at(crown, 2.05, 29.75, 0.4, 0, 0.75), at(crown, -2.05, 29.75, 0.4, 0, 0.75));
  p.push(at(seated(5.0, WHITE, { extra: [limb([[0, 0.7, -0.02, 0.06], [0, 0.76, -0.01, 0.045], [0, 0.79, -0.05, 0.01]], WHITE, 6)] }), 2.4, 24.65, 0.5, 0.35), at(seated(5.0, WHITE), -2.4, 24.65, 0.5, -0.35), slab(1.6, 1.2, 1.6, LIME2, 2.4, 24.6, -0.5), slab(1.6, 1.2, 1.6, LIME2, -2.4, 24.6, -0.5));
  return weather(bake(A_ARCO, p), 0.05, 0.12, 5);
}
const ARCO_COL = solid(A_ARCO, [7.3, 5.1, 2.95, 2.15, 30], [-7.3, 5.1, 2.95, 2.15, 30], [7.3, -5.2, 2.95, 2.05, 30], [-7.3, -5.2, 2.95, 2.05, 30], [6.9, 8.2, 1.9, 1.25, 18], [-6.9, 8.2, 1.9, 1.25, 18]);

// ================================================================ 2. King José I (w663318739), rides toward the river (+z)
const A_JOSE = 0.27;
function jose() {
  const p = [];
  for (const [r, y] of [[8, 0.22], [7.45, 0.44], [6.9, 0.66]]) p.push(prism(circle(r, 24), y > 0.3 ? 0 : -3, y, LIME2, { smooth: true, top: LIME }));
  // low iron fence
  for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI, b = ((i + 1) / 14) * 2 * PI, R = 5.8; p.push(slab(0.1, 1.0, 0.1, IRON3, R * cos(a), 0.66, R * sin(a), -a)); for (const y of [1.45]) p.push(limb([[R * cos(a), y, R * sin(a), 0.035], [R * cos(b), y, R * sin(b), 0.035]], IRON3, 3)); }
  const oval = (hx, hz, n = 20, e = 0.62) => Array.from({ length: n }, (_, i) => { const t = (i / n) * 2 * PI, c = cos(t), s = sin(t); return [hx * Math.sign(c) * abs(c) ** e, hz * Math.sign(s) * abs(s) ** e]; });
  p.push(moulded(oval(1.75, 2.75), [[1.0, 0.66], [1.0, 1.5], [0.7, 1.62], [0.65, 2.15], [0.12, 2.6], [0, 3.0], [0, 6.0], [0.18, 6.1], [0.2, 6.3], [0.5, 6.5], [0.55, 6.85], [0.1, 6.95], [0.1, 7.15]], [LIME, LIME2, LIME, LIME2], { smooth: true, top: BRONZE2 }));
  // front: arms over a bronze medallion; back: relief
  p.push(at(arms(2.4, LIME, LIME2), 0, 3.9, 2.85), extrude(circle(0.62, 14), 0.3, BRONZE2, [], 0, 3.1, 2.85), extrude(circle(0.75, 14), 0.2, LIME2, [], 0, 3.1, 2.8));
  p.push(slab(2.7, 2.3, 0.3, LIME2, 0, 3.3, -2.75), ...[-0.9, -0.3, 0.35, 0.95].map((x, i) => limb([[x, 3.4, -2.92, 0.24, 0.12], [x, 4.3, -2.92, 0.17, 0.12], [x, 4.75 + (i % 2) * 0.2, -2.92, 0.2, 0.12], [x, 5.0 + (i % 2) * 0.2, -2.92, 0.08], [x, 5.1 + (i % 2) * 0.2, -2.94, 0.13], [x, 5.3 + (i % 2) * 0.2, -2.94, 0.08]], LIME, 5)));
  // side groups: Triumph with a horse (west), Fame with an elephant (east)
  for (const s of [1, -1]) {
    p.push(slab(2.7, 1.5, 4.4, LIME, s * 3.0, 0.66, 0), slab(2.95, 0.3, 4.65, LIME2, s * 3.0, 2.0, 0));
    const up = [[-s * 0.11, 0.775, 0, 0.034], [-s * 0.2, 0.9, 0.06, 0.028], [-s * 0.2, 1.08, 0.1, 0.02]], a = s > 0 ? 'armR' : 'armL';
    const w = wing(2.6, LIME); p.push(at(figure(3.5, LIME, { [a]: up, low: true }), s * 2.75, 2.3, 1.15, s * 0.5), at(w, s * 2.75, 4.6, 0.8, s > 0 ? 0.9 : 0.2), place(mirrorX(w), s * 2.75, 4.6, 0.8, [0, s > 0 ? -0.2 : -0.9, 0]));
    p.push(limb([[s * 2.75 - s * 0.7, 5.95, 1.6, 0.03], [s * 2.75 - s * 0.95, 6.9, 1.9, 0.05], [s * 2.75 - s * 1.0, 7.1, 1.95, 0.16]], LIME, 6)); // trumpet / palm
    p.push(at(reclining(1.9, LIME2), s * 3.5, 2.3, 1.6, s > 0 ? -1.2 : -1.9));
  }
  p.push(place(horse(LIME, LIME2, { low: true }), -3.2, 0.95, -0.75, [-0.25, 0.15, 0], 1.45));
  p.push(limb([[3.2, 3.0, -2.1, 0.3], [3.2, 3.2, -1.7, 0.85, 0.85], [3.2, 3.3, -0.8, 1.0, 1.05], [3.2, 3.5, -0.1, 0.75, 0.8], [3.2, 3.75, 0.35, 0.62, 0.72], [3.2, 3.75, 0.75, 0.4, 0.5], [3.2, 3.2, 1.05, 0.22], [3.25, 2.7, 1.2, 0.15], [3.4, 2.45, 1.6, 0.1]], LIME, 10), sphere(0.6, LIME2, 3.95, 3.75, 0.05, [0.2, 1.1, 0.8], 7, 5), sphere(0.6, LIME2, 2.5, 3.75, 0.05, [0.2, 1.1, 0.8], 7, 5));
  p.push(place(merge(horse(BRONZE, BRONZE2), rider(BRONZE, BRONZE2)), 0, 7.15, -0.1, [0, 0, 0], 2.5));
  p.push(limb([[-1.1, 7.25, -1.6, 0.05], [-0.5, 7.35, -0.6, 0.13], [0.5, 7.3, 0.1, 0.14], [-0.4, 7.35, 1.0, 0.14], [0.5, 7.4, 1.9, 0.12], [0.6, 7.75, 2.2, 0.09]], BRONZE2, 6, { ref: [0, 1, 0] }));
  return weather(bake(A_JOSE, p), 0.05, 0.1, 3);
}
const JOSE_COL = solid(A_JOSE, [0, 0, 5.8, 3.2, 14], [0, 0, 3.2, 5.8, 14], [0, 0, 4.4, 4.4, 14, PI / 4]);

// ================================================================ 3. Elevador de Santa Justa (w115238861)
// Frame: +x is Rua do Ouro, -x is Largo do Carmo. Shaft 9 x 5.4 m, crown 15 x 8.5 m from 30 m up, footbridge to x = -28.5.
const A_JUSTA = 0.288;
/** Sheet of iron with n pointed openings and a row of small diamonds over them; w wide, h high. */
function tracery(w, h, n, color, { sill = 0, headroom = 0.24, bar = 0.13 } = {}) {
  const c = w / n, holes = [], top = h * (1 - headroom);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + c * (i + 0.5), a = c / 2 - bar, rise = min(a * 1.9, (top - sill) * 0.5);
    holes.push(pointed(a, top - rise, rise, sill + 0.1, 3, x));
    const d = min(a * 0.66, h * headroom * 0.36), y = h - h * headroom * 0.44;
    if (i) holes.push([[x - c / 2 - d, y], [x - c / 2, y - d * 1.35], [x - c / 2 + d, y], [x - c / 2, y + d]]);
  }
  return sheet(rect(w, h), holes, color);
}
/** Lattice sheet: a strip of diamonds, for parapets and truss sides. */
function lattice(w, h, step, color, edge = 0.1) {
  const n = max(1, round(w / step)), c = w / n, holes = [];
  for (let i = 0; i < n; i++) { const x = -w / 2 + c * (i + 0.5); holes.push([[x - c * 0.4, h / 2], [x, edge], [x + c * 0.4, h / 2], [x, h - edge]]); }
  return sheet(rect(w, h), holes, color);
}
/** The same sheet on four sides of a rectangle (half sizes a, b). */
const four = (gx, gz, a, b, y) => [at(gx, 0, y, b), at(gx, 0, y, -b), at(gz, a, y, 0, PI / 2), at(gz, -a, y, 0, PI / 2)];
function justa() {
  const p = [], W = 4.5, D = 2.7, Y = [0.3, 5.6, 10.5, 15.4, 20.3, 25.2, 30];
  p.push(slab(10.4, 5.3, 6.8, LIME3, 0, -5, 0), slab(9.8, 0.25, 6.2, LIME2, 0, 0.3, 0));
  // corner clusters and intermediate posts run the full height
  for (const sx of [1, -1]) for (const sz of [1, -1]) p.push(slab(0.62, 29.5, 0.62, IRON, sx * W, 0.3, sz * D), slab(0.26, 29.5, 0.26, IRON2, sx * (W + 0.42), 0.3, sz * D), slab(0.26, 29.5, 0.26, IRON2, sx * W, 0.3, sz * (D + 0.42)));
  for (const x of [-1.5, 1.5]) for (const s of [1, -1]) p.push(slab(0.34, 29.5, 0.4, IRON, x, 0.3, s * (D + 0.05)));
  for (const s of [1, -1]) p.push(slab(0.4, 29.5, 0.34, IRON, s * (W + 0.05), 0.3, 0));
  for (let i = 0; i < 6; i++) {
    const h = Y[i + 1] - Y[i]; p.push(...four(tracery(2 * W, h, i ? 6 : 3, IRON2, { sill: i ? h * 0.2 : 0 }), tracery(2 * D, h, i ? 4 : 2, IRON2, { sill: i ? h * 0.2 : 0 }), W, D, Y[i]));
    if (i) for (const s of [1, -1]) p.push(box(2 * W + 0.9, 0.32, 0.36, IRON, 0, Y[i] - 0.16, s * (D + 0.08)), box(0.36, 0.32, 2 * D + 0.9, IRON, s * (W + 0.08), Y[i] - 0.16, 0));
    if (i) p.push(slab(2 * W, 0.12, 0.5, IRON3, 0, Y[i], 0));
  }
  // shaft guides and the two timber cabins
  for (const x of [-3.4, -0.35, 0.35, 3.4]) for (const s of [1, -1]) p.push(slab(0.16, 29.5, 0.16, IRON3, x, 0.3, s * 1.75));
  for (const [x, y] of [[1.85, 0.6], [-1.85, 23.4]]) { p.push(slab(2.7, 3.1, 3.1, '#8a5a35', x, y, 0), slab(2.76, 1.1, 2.6, '#e6d3a0', x, y + 1.35, 0), slab(2.3, 1.1, 3.16, '#e6d3a0', x, y + 1.35, 0), slab(2.8, 0.3, 3.2, '#6a4226', x, y + 3.1, 0)); }
  // fan brackets that carry the crown
  const fan = (r, h) => sheet([[0, 0], [r * 0.12, h * 0.42], [r * 0.38, h * 0.74], [r, h * 0.96], [r, h], [0, h]], [[[r * 0.1, h * 0.93], [r * 0.1, h * 0.6], [r * 0.34, h * 0.86], [r * 0.62, h * 0.93]]], IRON);
  for (const x of [-W, -1.5, 1.5, W]) for (const s of [1, -1]) p.push(at(fan(1.6, 4), x, 26, s * D, -s * PI / 2));
  for (const z of [-D, 0, D]) for (const s of [1, -1]) p.push(at(fan(2.9, 5), s * W, 25, z, s > 0 ? 0 : PI));
  // crown: gallery at 30 m, upper floor at 35.3 m, terrace at 40 m
  const deck = (a, b, y, c = IRON) => [box(2 * a + 0.5, 0.38, 2 * b + 0.5, c, 0, y - 0.38, 0), box(2 * a + 0.9, 0.14, 2 * b + 0.9, IRON2, 0, y - 0.12, 0)];
  p.push(...deck(7.3, 4.15, 30), ...four(tracery(14.6, 4.9, 8, IRON2, { headroom: 0.2 }), tracery(8.3, 4.9, 5, IRON2, { headroom: 0.2 }), 7.3, 4.15, 30), ...four(lattice(14.6, 1.1, 1.45, IRON), lattice(8.3, 1.1, 1.4, IRON), 7.34, 4.19, 30));
  p.push(...deck(7.3, 4.15, 35.2), ...four(lattice(14.6, 1.1, 1.45, IRON2), lattice(8.3, 1.1, 1.4, IRON2), 7.35, 4.2, 35.2), ...four(tracery(11, 4.5, 6, IRON2, { headroom: 0.22 }), tracery(6.6, 4.5, 4, IRON2, { headroom: 0.22 }), 5.5, 3.3, 35.2));
  p.push(...deck(6.2, 3.8, 40), ...four(lattice(12.4, 1.15, 1.4, IRON2), lattice(7.6, 1.15, 1.3, IRON2), 6.25, 3.85, 40), slab(7.2, 9.6, 3.6, IRON3, 0, 30.1, 0));
  for (const sx of [1, -1]) for (const sz of [1, -1]) {
    p.push(slab(0.42, 6.4, 0.42, IRON, sx * 7.3, 30, sz * 4.15), slab(0.36, 5.9, 0.36, IRON, sx * 5.5, 35.3, sz * 3.3), cone(0.26, 1.3, IRON, sx * 7.3, 36.4, sz * 4.15, 4), cone(0.24, 1.2, IRON, sx * 6.25, 41.1, sz * 3.85, 4));
  }
  // machine house on the terrace and the two spiral stairs at the street end
  p.push(slab(4.6, 0.3, 3.4, IRON, -0.6, 43.2, 0), hip(quad(-3.1, 1.9, -1.9, 1.9), 43.5, 1.3, IRON2, 1, 0.3), ...four(tracery(4.4, 3.2, 3, IRON), tracery(3.2, 3.2, 2, IRON), 2.2, 1.6, 40).map((g) => g.translate(-0.6, 0, 0)));
  for (const s of [1, -1]) { p.push(cyl(0.09, 0.09, 10.2, IRON, 6.4, 30.2, s * 3.05, 5), lathe([[0.95, 40], [0.95, 41]], IRON2, 10, 6.4, 0, s * 3.05), flip(lathe([[0.94, 40], [0.94, 41]], IRON2, 10, 6.4, 0, s * 3.05)));
    for (let i = 0; i < 16; i++) { const a = i * 0.6, b = a + 0.6, y = 35.3 + i * 0.29, X = (t) => 6.4 + 0.92 * cos(t), Z = (t) => s * 3.05 - 0.92 * sin(t); // winding flight
      p.push(mesh([6.4, y, s * 3.05, X(a), y, Z(a), X(b), y + 0.29, Z(b), 6.4, y, s * 3.05, X(b), y + 0.29, Z(b), X(a), y, Z(a), X(a), y, Z(a), X(a), y + 0.95, Z(a), X(b), y + 1.24, Z(b), X(b), y + 1.24, Z(b), X(a), y + 0.95, Z(a), X(a), y, Z(a)], IRON2)); } }
  // footbridge to Largo do Carmo on one lattice pylon
  const x0 = -7.4, x1 = -28.6, L_ = x0 - x1, xm = (x0 + x1) / 2;
  p.push(box(L_, 0.3, 2.5, IRON, xm, 29.75, 0.25)); for (const s of [1, -1]) p.push(at(lattice(L_, 1.5, 1.8, IRON2, 0.12), xm, 28.35, 0.25 + s * 1.2), at(lattice(L_, 1.2, 1.5, IRON), xm, 30.05, 0.25 + s * 1.25), box(L_, 0.14, 0.2, IRON, xm, 31.2, 0.25 + s * 1.25), box(L_, 0.2, 0.24, IRON, xm, 28.25, 0.25 + s * 1.2));
  const py = -17.6; p.push(slab(3.2, 7, 3.4, LIME3, py, -6, 0.25), ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => slab(0.34, 27.4, 0.34, IRON, py + a * 1.05, 1, 0.25 + b * 1.15)));
  for (let i = 0; i < 5; i++) { p.push(...four(tracery(2.1, 5.4, 1, IRON2, { headroom: 0.3, bar: 0.2 }), tracery(2.3, 5.4, 1, IRON2, { headroom: 0.3, bar: 0.2 }), 1.05, 1.15, 1 + i * 5.45).map((g) => g.translate(py, 0, 0.25)), box(2.6, 0.24, 2.8, IRON, py, 6.3 + i * 5.45, 0.25)); }
  for (const s of [1, -1]) for (const k of [1, -1]) p.push(at(fan(2.6, 3), py + s * 1.05, 25.3, 0.25 + k * 1.15, s > 0 ? 0 : PI));
  return weather(bake(A_JUSTA, p), 0.06);
}
const JUSTA_COL = solid(A_JUSTA, [0, 0, 5, 3.2, 45], [-17.6, 0.25, 1.6, 1.7, 30]);

// ================================================================ 4. Sé de Lisboa (r19372558)
// Frame: origin at the west door, +x runs east along the nave.
const A_SE = 0.1;
const windowR = (w, h, x, y, z, ry, c = VOID, frame = ROMAN2) => [decal(round_(w / 2 + 0.22, h - w / 2, -0.2, 6), frame, x, y, z, ry), decal(round_(w / 2, h - w / 2, 0, 6), c, x + 0.03 * sin(ry), y, z + 0.03 * cos(ry), ry)];
function se() {
  const p = [], N = -PI / 1, W = -PI / 2, m = { w: 0.95, gap: 0.8, h: 1.25, t: 0.55 }, big = { w: 1.3, gap: 1.15, h: 1.15, t: 0.5 }, deep = -9;
  const ring = (x0, x1, z0, z1, y, o) => [merlons(x0, z0, x1, z0, y, ROMAN, o), merlons(x1, z0, x1, z1, y, ROMAN, o), merlons(x1, z1, x0, z1, y, ROMAN, o), merlons(x0, z1, x0, z0, y, ROMAN, o)];
  // two bell towers
  for (const [z0, z1, zc] of [[-13, -4.6, -8.8], [4.6, 13, 8.8]]) {
    const x0 = 0.2, x1 = 9, xc = 4.6, w = z1 - z0, d = x1 - x0;
    p.push(slab(d, 19.5 - deep, w, ROMAN, xc, deep, zc), box(d + 0.4, 0.4, w + 0.4, ROMAN2, xc, 10.4, zc), box(d + 0.4, 0.45, w + 0.4, ROMAN2, xc, 19.3, zc));
    // belfry with paired round openings on every side
    const side = (l) => extrude(gateWall(-l / 2, l / 2, 0, 6.6, round_(0.95, 3.3, 0, 6, -1.35), round_(0.95, 3.3, 0, 6, 1.35)), 1.1, ROMAN);
    p.push(at(side(w), x0 + 0.55, 19.7, zc, PI / 2), at(side(w), x1 - 0.55, 19.7, zc, PI / 2), at(side(d), xc, 19.7, z0 + 0.55), at(side(d), xc, 19.7, z1 - 0.55), slab(3.4, 6, 3.2, VOID, xc, 19.6, zc));
    p.push(box(d + 0.5, 0.5, w + 0.5, ROMAN2, xc, 26.2, zc), slab(d + 0.3, 1.0, w + 0.3, ROMAN, xc, 26.7, zc), ...ring(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, 27.7, m));
    // stepped corner buttresses
    for (const x of [x0, x1]) for (const z of [z0, z1]) if (abs(z) > 5 || x < 1) { const s = x < 1 ? -1 : 1, t = z < zc ? -1 : 1; p.push(slab(2.0, 18.5 - deep, 1.5, ROMAN, x - s * 0.1, deep, z - t * 0.75 + t * 0.05), slab(1.5, 17.5 - deep, 1.6, ROMAN, x - s * 0.75, deep, z + t * 0.05)); }
    p.push(...windowR(1.0, 3.2, x0 - 0.02, 12.6, zc, W), ...windowR(0.7, 2.4, x0 - 0.02, 4.6, zc, W), ...windowR(1.0, 3.2, xc, 12.6, zc < 0 ? z0 - 0.02 : z1 + 0.02, zc < 0 ? PI : 0));
  }
  // west front between the towers: deep round portal, rose window in its arch, battlements
  const front = [[-4.7, deep], [-3.3, deep], ...[...round_(3.3, 4.7, deep, 12)].reverse().slice(1, -1), [3.3, deep], [4.7, deep], [4.7, 19.2], [-4.7, 19.2]];
  p.push(extrude(front, 2.4, ROMAN, [round_(2.9, 13.2, 9.9, 12)], 1.4, 0, 0, [0, W, 0]), slab(6.2, 19.2 - deep, 9.4, ROMAN, 7.4, deep, 0), slab(1.5, 0.5, 9.4, ROMAN2, 0.9, 19.0, 0), slab(2.2, 1.2, 9.2, ROMAN, 1.4, 19.2, 0), ...merlons(0.5, -4.2, 0.5, 4.2, 20.4, ROMAN, m));
  p.push(extrude(archBand(round_(3.75, 4.7, 4.7, 12), round_(3.3, 4.7, 4.7, 12)), 0.3, ROMAN2, [], 0.1, 0, 0, [0, W, 0]), extrude(archBand(round_(3.3, 13.2, 13.2, 12), round_(2.9, 13.2, 13.2, 12)), 0.3, ROMAN2, [], 0.1, 0, 0, [0, W, 0]));
  for (let i = 0; i < 4; i++) { const r = 3.3 - i * 0.45; p.push(extrude(archBand(round_(r + 0.1, 4.7 - i * 0.12, deep, 10), round_(r - 0.45, 4.7 - i * 0.12, deep, 10)), 0.5, i % 2 ? ROMAN2 : ROMAN, [], 2.3 + i * 0.5, 0, 0, [0, W, 0])); for (const s of [1, -1]) if (i < 3) p.push(cyl(0.14, 0.14, 4.4, ROMAN2, 2.3 + i * 0.5, 0.3, s * (r - 0.35), 6, true)); }
  p.push(decal(round_(1.6, 4.3, 0, 8), '#5d4330', 4.2, 0.3, 0, W), slab(0.05, 4, 0.1, '#3d2b1f', 4.17, 0.3, 0));
  const rose = [extrude(circle(2.35, 20), 0.3, ROMAN2, [circle(1.95, 20)]), extrude(circle(0.55, 10), 0.3, ROMAN2, [circle(0.32, 8)]), decal(circle(2.2, 16), '#4c5560', 0, 0, -0.1)]; for (let i = 0; i < 12; i++) rose.push(place(slab(0.13, 1.5, 0.2, ROMAN2, 0, 0.5, 0), 0, 0, 0, [0, 0, (i * PI) / 6])); for (let i = 0; i < 12; i++) { const a = ((i + 0.5) * PI) / 6; rose.push(decal(circle(0.24, 5, 1.62 * cos(a), 1.62 * sin(a)), ROMAN2, 0, 0, 0.02)); }
  p.push(place(merge(rose), 2.2, 13.0, 0, [0, W, 0]), decal(round_(2.9, 13.2, 9.9, 12), ROMAN2, 2.5, 0, 0, W));
  for (let i = 0; i < 4; i++) p.push(slab(1.1 + i * 0.5, 0.17 + (i ? 0 : 1), 7.4 + i * 0.7, LIME3, -0.2 - i * 0.25, 0.5 - i * 0.17 - (i ? 0 : 1), 0)); // steps
  // nave and aisles
  p.push(slab(30, 16.5 - deep, 11.8, ROMAN, 24.1, deep, 0), hip(quad(9.1, 39.1, -5.6, 5.6), 16.5, 2.6, TILE, 0.02, 0.1), slab(30, 11 - deep, 6.4, ROMAN, 24.1, deep, -9), slab(30, 11 - deep, 6.8, ROMAN, 24.1, deep, 9.4), mesh([9.1, 11.1, -11.6, 9.1, 13.6, -5.9, 39.1, 13.6, -5.9, 9.1, 11.1, -11.6, 39.1, 13.6, -5.9, 39.1, 11.1, -11.6, 9.1, 11.1, 12.2, 39.1, 13.6, 5.9, 9.1, 13.6, 5.9, 9.1, 11.1, 12.2, 39.1, 11.1, 12.2, 39.1, 13.6, 5.9], TILE), slab(31.4, 7.5 - deep, 7.4, ROMAN, 23.4, deep, -15.6), slab(22.4, 8.5 - deep, 9.2, ROMAN, 28.8, deep, 17.4));
  p.push(...merlons(9.4, -5.8, 38.8, -5.8, 16.5, ROMAN, big), ...merlons(9.4, 5.8, 38.8, 5.8, 16.5, ROMAN, big), ...merlons(9.6, -12, 38.8, -12, 11, ROMAN, big), ...merlons(9.6, 12.6, 38.8, 12.6, 11, ROMAN, big), hip(quad(7.9, 39, -19.1, -12.2), 7.5, 1.7, TILE), ...merlons(18, 21.7, 40, 21.7, 8.5, ROMAN, big));
  for (let i = 0; i < 5; i++) { const x = 12.4 + i * 5.9; p.push(...windowR(1.0, 2.2, x, 13.8, -5.93, PI), ...windowR(1.0, 2.2, x, 13.8, 5.93, 0), ...windowR(0.9, 2.6, x, 3.2, -19.33, PI)); if (i > 1) p.push(...windowR(0.9, 2.4, x, 4, 22.03, 0), slab(1.1, 7.5 - deep, 0.9, ROMAN, x - 2.9, deep, 22.2)); p.push(slab(1.1, 6.5 - deep, 0.9, ROMAN2, x - 2.9, deep, -19.5)); }
  // transept, lantern
  p.push(slab(11.6, 17 - deep, 39, ROMAN, 44.9, deep, -0.2), hip(quad(39.4, 50.4, -19.4, 19), 17, 2.8, TILE, 0.02, 0.05)); for (const x of [39.3, 50.5]) for (const [a, b] of [[-19.4, -6.4], [6.4, 19]]) p.push(...merlons(x, a, x, b, 17, ROMAN, big));
  for (const [z, r] of [[-19.72, PI], [19.32, 0]]) { p.push(...merlons(39.8, z + (r ? 0.3 : -0.3), 50, z + (r ? 0.3 : -0.3), 17.4, ROMAN, big), ...windowR(2.6, 5.4, 44.9, 8.6, z, r), ...windowR(1.7, 3.4, 44.9, 0.4, z, r, '#5d4330')); for (const x of [39.8, 50]) p.push(slab(1.5, 17.5 - deep, 1.3, ROMAN, x, deep, z)); }
  p.push(slab(11, 24 - 16, 11.6, ROMAN, 44.9, 16, 0), box(11.4, 0.45, 12, ROMAN2, 44.9, 23.6, 0), hip(quad(40.2, 49.6, -5, 5), 24, 2.2, TILE, 1, 0), ...ring(39.7, 50.1, -5.5, 5.5, 24, big)); for (const s of [1, -1]) { p.push(...windowR(1.3, 3, 42.6, 19.6, s * 5.83, s > 0 ? 0 : PI), ...windowR(1.3, 3, 47.2, 19.6, s * 5.83, s > 0 ? 0 : PI), ...windowR(1.3, 3, 44.9 + s * 5.53, 19.8, -2.3, s * PI / 2), ...windowR(1.3, 3, 44.9 + s * 5.53, 19.8, 2.3, s * PI / 2)); }
  // choir with round end, ambulatory with buttresses and pointed windows
  const apse = (r, c, n) => [[50.6, -r], ...Array.from({ length: n + 1 }, (_, i) => { const a = -PI / 2 + (i / n) * PI; return [c + r * cos(a), r * sin(a)]; }), [50.6, r]];
  p.push(prism(apse(7.3, 63.7, 8), deep, 15.5, ROMAN, { top: TILE }), rings([ccw(apse(7.5, 63.7, 8)).map(([x, z]) => [x, 15.5, z]), ccw(apse(7.5, 63.7, 8)).map(([x, z]) => [lerp(x, min(x, 63), 0.9), 17.8, 0])], TILE, { smooth: false }));
  p.push(prism(apse(16.4, 65, 9).map(([x, z]) => [x, z * (x < 60 ? 1.17 : 1.05)]), deep, 9.4, ROMAN, { top: TILE }));
  for (let i = 0; i < 9; i++) { const a = -PI / 2 + ((i + 0.5) / 9) * PI, x = 65 + 16.25 * cos(a), z = 17.1 * sin(a); p.push(...[decal(pointed(0.95, 4.6, 2.0, 1.6, 4), ROMAN2, x, 0, z, PI / 2 - a), decal(pointed(0.7, 4.6, 1.6, 1.9, 4), VOID, x + 0.04 * cos(a), 0, z + 0.04 * sin(a), PI / 2 - a)]); const b = -PI / 2 + (i / 9) * PI; if (i) p.push(slab(1.6, 9 - deep, 0.9, ROMAN2, 65 + 16.9 * cos(b), deep, 17.6 * sin(b), -b), slab(0.9, 1, 0.9, ROMAN2, 65 + 16.7 * cos(b), 9, 17.4 * sin(b), -b)); }
  for (let i = 0; i < 5; i++) { const a = -PI / 2 + ((i + 1.5) / 8) * PI; p.push(...windowR(1.1, 3.2, 63.7 + 7.2 * cos(a), 11, 7.2 * sin(a), PI / 2 - a)); }
  // cloister wings round the dig in the middle
  const wing_ = (q, h) => p.push(prism(q, deep, h, ROMAN), hip(q, h, 1.8, TILE));
  wing_([[84, -20], [103, -15], [101.4, -7.4], [82.3, -10.6]], 6.6); wing_([[103.4, -15], [121, -7], [114.4, 35.5], [103.6, 33.8]], 6.6); wing_([[78, 24], [102.6, 34.4], [101, 38], [76.8, 27.6]], 6.2);
  return weather(bake(A_SE, p), 0.09, 0.14, 5);
}
const SE_COL = solid(A_SE, [4.6, -8.8, 5.6, 5.2, 28], [4.6, 8.8, 5.6, 5.2, 28], [6.5, 0, 4, 5, 20], [24, -0, 16, 12.9, 17], [23.4, -15.8, 15.8, 3.9, 9], [29.2, 17.4, 11.4, 5, 9.5], [44.9, 0, 6.2, 20.6, 24], [58, 0, 9, 19.4, 16], [72, 0, 9, 13.5, 12], [93, -13.6, 10, 5.4, 8, -0.2], [110.6, 11.5, 6.6, 23, 8, -0.15]);

// ================================================================ 5. Castelo de São Jorge (w1382432568; towers r19072289..r19072299)
// Written in world axes relative to (266,-708). Every outline is the real one.
const CX = 266, CZ = -708, rel = (o) => o.map(([x, z]) => [x - CX, z - CZ]);
/** Rough masonry face from a to b, y0..y1, mottled softly on a grid of about `cell` metres; visible from the right-hand side of a->b seen from above. */
function masonry(a, b, y0, y1, r, cell = 2.1) {
  const L = hypot(b[0] - a[0], b[1] - a[1]), n = max(1, round(L / cell)), rows = [y0, 0.2]; const m = max(1, round((y1 - 0.2) / 2.3)); for (let i = 1; i <= m; i++) rows.push(0.2 + ((y1 - 0.2) * i) / m);
  const pos = [], col = [], c = new THREE.Color(), node = rows.map(() => Array.from({ length: n + 1 }, () => { c.set(CASTLE[floor(r() * CASTLE.length)]).multiplyScalar(0.9 + 0.16 * r()); return [c.r, c.g, c.b]; }));
  for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < n; i++) for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
    const t = (i + u) / n; pos.push(lerp(a[0], b[0], t), rows[j + v], lerp(a[1], b[1], t)); col.push(...node[j + v][i + u]);
  }
  const g = mesh(pos, '#fff'); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
}
const C_TOWERS = [ // outline, height
  [[[291, -682.6], [291.5, -678], [299.9, -678.9], [299, -686.9]], 16], // Torre de Menagem
  [[[258.7, -671.8], [268.9, -672], [268.7, -680.1], [258.8, -679.9]], 15], // Torre de Ulisses
  [[[225.5, -674], [233.5, -672.5], [235.2, -681.6], [227.1, -683]], 14.5], // Torre do Paço
  [[[229.1, -693.4], [232.6, -693.1], [233, -698.2], [229.6, -698.4]], 13.5], [[[228.7, -708.1], [233.8, -707.5], [234.4, -711.8], [229.2, -712.4]], 13.5],
  [[[232.8, -727.4], [237.2, -726.2], [238.6, -730.3], [234.1, -731.5]], 13.5], [[[246.5, -745.2], [248.8, -740.4], [254.3, -742.6], [251.8, -747.3]], 14],
  [[[268.5, -746.4], [267, -739.2], [273.4, -738.3], [274.9, -745]], 14.5], [[[293, -715.4], [293.1, -706.4], [299.5, -706.5], [299.3, -715.5]], 14.5],
  [[[294.9, -740.2], [294.8, -731], [302.4, -731], [302.3, -740.1]], 14.5], [[[263, -718.4], [267.6, -717.2], [268.7, -721.3], [264.1, -722.6]], 15.5],
];
// curtain walls along the outer face: from, to, height
const C_WALLS = [
  [[234.2, -676.0], [258.7, -670], 8.6], [[258.4, -668.8], [268.6, -668.8], 9.2], [[268.6, -670], [270.4, -670.4], 9.2], [[274.2, -671], [288.2, -673.2], 9], [[288.2, -672.4], [305.8, -674.6], 9.2],
  [[305.8, -674.6], [302.9, -697.4], 9.2], [[302.9, -697.4], [302.3, -731.5], 9], [[294.9, -735.4], [281, -739.2], 9], [[281, -739.2], [273.6, -740.6], 9], [[267.6, -741.5], [253.7, -743], 9],
  [[248.2, -741.6], [241.8, -734.6], 9], [[241.8, -734.6], [237.9, -730.3], 9], [[236.6, -726.4], [233.6, -711.6], 9], [[233.1, -707.7], [232.4, -698], 9], [[232, -693.3], [230.3, -682.3], 9],
];
const C_T = 1.9;
function castelo() {
  const p = [], r = rng(11), Y0 = -8, stone = () => CASTLE[floor(r() * CASTLE.length)];
  const crown = (a, b, y, o) => p.push(...merlons(a[0], a[1], b[0], b[1], y, CASTLE, o));
  for (const [A, B, h] of C_WALLS) {
    const [a, b] = rel([A, B]), L = hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; let n = [-t[1], t[0]]; // inward normal points to the yard
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], inw = n[0] * -mid[0] + n[1] * -mid[1] > 0; if (!inw) n = [-n[0], -n[1]];
    const ai = [a[0] + n[0] * C_T, a[1] + n[1] * C_T], bi = [b[0] + n[0] * C_T, b[1] + n[1] * C_T], [o1, o2, i1, i2] = inw ? [b, a, ai, bi] : [a, b, bi, ai];
    p.push(masonry(o1, o2, Y0, h, r), masonry(i1, i2, Y0, h - 1.1, r), masonry(o2, i1, Y0, h - 1.1, r, 9), masonry(i2, o1, Y0, h - 1.1, r, 9)); // outside with parapet, inside to the wall walk
    const pa = [a[0] + n[0] * 0.55, a[1] + n[1] * 0.55], pb = [b[0] + n[0] * 0.55, b[1] + n[1] * 0.55];
    p.push(prism([pa, pb, bi, ai], h - 1.3, h - 1.1, CASTLE[2]), prism([a, b, pb, pa], h - 1.2, h, CASTLE[1]));
    const m = [n[0] * 0.28, n[1] * 0.28]; crown([a[0] + m[0] + t[0] * 0.2, a[1] + m[1] + t[1] * 0.2], [b[0] + m[0] - t[0] * 0.2, b[1] + m[1] - t[1] * 0.2], h, { w: 1.15, gap: 0.95, h: 1.05, t: 0.55 });
  }
  C_TOWERS.forEach(([o, h], i) => {
    o = ccw(rel(o)); for (let k = 0; k < 4; k++) p.push(masonry(o[(k + 1) % 4], o[k], Y0, h, r, 2)); // counter-clockwise outline: outside is on the right
    p.push(lid(o, h - 0.02, CASTLE[2])); const q = offset(o, -0.3); for (let k = 0; k < 4; k++) crown(q[k], q[(k + 1) % 4], h, { w: 1.1, gap: 0.85, h: 1.15, t: 0.6 });
    for (let k = 0; k < 4; k++) { const a = o[k], b = o[(k + 1) % 4], ry = atan2(b[1] - a[1], -(b[0] - a[0])) + 0; const nx = b[1] - a[1], nz = -(b[0] - a[0]), l = hypot(nx, nz), mx = (a[0] + b[0]) / 2 + (nx / l) * 0.03, mz = (a[1] + b[1]) / 2 + (nz / l) * 0.03; p.push(decal(rect(0.28, 1.7), VOID, mx, h - 4.6, mz, atan2(nx, nz))); if (l > 6) p.push(decal(round_(0.55, 1.5, 0, 5), VOID, mx, 6.2, mz, atan2(nx, nz))); }
    if (i === 0) { // the flag
      const [fx, fz] = [o.reduce((s, q) => s + q[0], 0) / 4, o.reduce((s, q) => s + q[1], 0) / 4]; p.push(cyl(0.07, 0.13, 12, '#d8d8d4', fx, h - 0.1, fz, 6), sphere(0.2, '#c9a94a', fx, h + 12, fz, [1, 1, 1], 6, 4));
      const F = (u, v) => [fx + 0.1 + u * 4.6, h + 11.6 - v * 3 - u * 0.25, fz + 0.35 * sin(u * 5)], strip = (u0, u1, c) => { const q = []; for (let k = 0; k < 3; k++) { const a = lerp(u0, u1, k / 3), b = lerp(u0, u1, (k + 1) / 3); q.push(...F(a, 1), ...F(b, 1), ...F(b, 0), ...F(a, 1), ...F(b, 0), ...F(a, 0)); } const g = mesh(q, c); return [g, flip(g.clone())]; };
      p.push(...strip(0, 0.4, '#1f7a3f'), ...strip(0.4, 1, '#c8332b')); const [cx, cy, cz] = F(0.4, 0.5); p.push(sphere(0.5, '#e8c84a', cx, cy, cz, [1, 1, 0.25], 8, 5));
    }
  });
  // main gate in the south wall: arch over the gap at (272.3,-671)
  p.push(extrude(gateWall(-2.2, 2.2, 0, 9.2, pointed(1.65, 3.0, 1.7, 0, 5)), 2.1, CASTLE[1], [], 272.3 - CX, 0, -671.6 - CZ, [0, -0.17, 0]), ...merlons(270.4 - CX, -670.6 - CZ, 274.2 - CX, -671.2 - CZ, 9.2, CASTLE, { w: 1, gap: 0.7, h: 1.05, t: 0.55 }));
  for (const s of [1, -1]) p.push(box(0.6, 8, 2.1, CASTLE[3], 272.3 - CX + s * 1.95, -8, -671.6 - CZ + s * 0.33, [0, -0.17, 0]));
  // a stair up to the wall walk (east side) and low inner cross-wall (w1382432544)
  for (let i = 0; i < 10; i++) p.push(slab(1.6, 0.8 * (i + 1) + 1, 1.05, stone(), 300.2 - CX, -1, -728 - CZ + i * 1.05));
  const iw = rel([[236.9, -683.6], [238, -691.8], [252.4, -690.4]]); for (const [a, b] of [[iw[0], iw[1]], [iw[1], iw[2]]]) { const ry = -atan2(b[1] - a[1], b[0] - a[0]), l = hypot(b[0] - a[0], b[1] - a[1]); p.push(slab(l + 0.6, 11, 0.7, CASTLE[1], (a[0] + b[0]) / 2, -8, (a[1] + b[1]) / 2, ry)); }
  return weather(merge(p), 0.08, 0.1, 3);
}
const CASTELO_COL = [
  ...C_WALLS.map(([A, B, h]) => { const [a, b] = rel([A, B]), L = hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s = (n[0] * -m[0] + n[1] * -m[1] > 0 ? 1 : -1) * C_T / 2; return { x: +(m[0] + n[0] * s).toFixed(2), z: +(m[1] + n[1] * s).toFixed(2), hx: +(L / 2).toFixed(2), hz: C_T / 2, yaw: -atan2(b[1] - a[1], b[0] - a[0]), h }; }),
  ...C_TOWERS.map(([o, h]) => { o = rel(o); const a = o[0], b = o[1], c = o[2]; const L1 = hypot(b[0] - a[0], b[1] - a[1]), L2 = hypot(c[0] - b[0], c[1] - b[1]); return { x: +((a[0] + c[0]) / 2).toFixed(2), z: +((a[1] + c[1]) / 2).toFixed(2), hx: +(L1 / 2).toFixed(2), hz: +(L2 / 2).toFixed(2), yaw: -atan2(b[1] - a[1], b[0] - a[0]), h }; }),
  { x: 300.2 - CX, z: -723.3 - CZ, hx: 0.8, hz: 5.3, yaw: 0, h: 8 }, { x: 237.45 - CX, z: -687.7 - CZ, hx: 0.4, hz: 4.2, yaw: 0.13, h: 3 }, { x: 245.2 - CX, z: -691.1 - CZ, hx: 7.3, hz: 0.4, yaw: -0.097, h: 3 },
];

// ================================================================ 6. Panteão Nacional, Santa Engrácia (w9253917)
// Frame: -x is the entrance front on Campo de Santa Clara. The plan is one quadrant of the real outline, mirrored.
const A_PANT = 0.55;
function panteao() {
  const p = [], Q = [[27.3, 0], [26.7, 3.6], [25.2, 6.7], [23.4, 8.8], [21.4, 8.7], [20, 9.5], [20, 11.2], [21.4, 12.05], [23.4, 12.05], [23.4, 23.4], [12.05, 23.4], [12.05, 21.3], [11.4, 19.9], [10, 19.2], [8.4, 19.6], [7.5, 20.5], [4.1, 22.6], [0, 23.25]];
  const H = [...Q, ...Q.slice(0, -1).reverse().map(([x, z]) => [-x, z])], plan = ccw([...H, ...H.slice(1, -1).reverse().map(([x, z]) => [x, -z])]);
  p.push(moulded(plan, [[0.7, -4], [0.7, 1.9], [0, 2.4], [0, 12.4], [0.35, 12.6], [0.35, 13.3], [0, 13.5], [0, 22.6], [0.3, 22.8], [0.3, 24.2], [1.0, 24.8], [1.1, 25.5], [0, 25.7], [0, 26.6]], [WHITE, WHITE, WHITE, WHITE, LIME2, WHITE, WHITE, WHITE, LIME2, WHITE, LIME2, WHITE, WHITE], { top: LIME2 }));
  // corner pavilions: pilasters, niches, windows and the balustrade that runs over them
  const win = (w, h, x, y, z, ry, c = VOID) => { const s = sin(ry), k = cos(ry); return [decal(rect(w + 0.9, h + 0.7, -0.35), LIME2, x + s * 0.03, y, z + k * 0.03, ry), decal(rect(w, h), c, x + s * 0.06, y, z + k * 0.06, ry), slab(w + 1.3, 0.3, 0.5, LIME, x, y + h + 0.35, z, ry), at(extrude([[-w / 2 - 0.7, 0], [w / 2 + 0.7, 0], [0, 0.85]], 0.5, LIME), x, y + h + 0.65, z, ry)]; };
  for (const sx of [1, -1]) for (const sz of [1, -1]) for (const o of [0, 1]) {
    const ry = o ? (sx > 0 ? PI / 2 : -PI / 2) : sz > 0 ? 0 : PI, P = (t) => (o ? [sx * 23.4, sz * t] : [sx * t, sz * 23.4]);
    for (const t of [12.8, 22.6]) { const [x, z] = P(t); p.push(slab(1.25, 9.9, 0.4, WHITE, x, 2.5, z, ry), slab(1.25, 9.1, 0.4, WHITE, x, 13.5, z, ry), slab(1.6, 0.7, 0.7, LIME, x, 21.9, z, ry), slab(1.6, 0.6, 0.7, LIME, x, 11.8, z, ry)); }
    const [x, z] = P(17.7); p.push(...win(2.1, 4.2, x, 4.4, z, ry), ...win(2.1, 4.4, x, 15.4, z, ry));
    const [a, b] = P(12.3), [c, d] = P(23.2); p.push(...balustrade(a - (o ? sx * 0.3 : 0), b - (o ? 0 : sz * 0.3), c - (o ? sx * 0.3 : 0), d - (o ? 0 : sz * 0.3), 26.6, WHITE, { h: 1.5, step: 3.6, w: 0.9, t: 0.4 }));
  }
  for (const sx of [1, -1]) for (const sz of [1, -1]) p.push(slab(9, 1.1, 9, LIME2, sx * 17.6, 26.5, sz * 17.6), lathe([[0.55, 28.1], [0.7, 28.8], [0.15, 30.4]], WHITE, 6, sx * 23.1, 0, sz * 23.1));
  // rounded arms: tall windows
  for (const [x, z, ry] of [[27.4, 0, PI / 2], [0, 23.4, 0], [0, -23.4, PI]]) p.push(...windowR(3, 6.6, x, 14.6, z, ry, VOID, LIME2), ...windowR(2.6, 4.6, x, 4.4, z, ry, VOID, LIME2));
  for (const s of [1, -1]) for (const [x, z, ry] of [[s * 5.9, 21.72, s * 0.66], [s * 5.9, -21.72, PI - s * 0.66], [25.6, s * 5.9, PI / 2 - s * 0.66]]) p.push(slab(1.0, 20, 0.5, LIME, x, 2.4, z, ry), slab(1.4, 0.6, 0.8, LIME2, x, 21.9, z, ry));
  // entrance: three arches behind free columns, window over them, arms and broad steps
  for (const s of [-1, 0, 1]) p.push(...windowR(s ? 2.0 : 2.6, s ? 4.8 : 6.2, -27.35 + abs(s) * 0.75, 1.9, s * 3.9, -PI / 2 + s * -0.42 * -1 * -1, '#54483c', LIME2));
  for (const s of [1, -1]) for (const z of [1.95, 5.6]) { const x = z < 3 ? -28.1 : -26.5; p.push(at(column(10.2, 0.55, LIME, 8), x, 2.0, s * z), slab(1.7, 2.4, 1.7, WHITE, x, -0.4, s * z), slab(1.7, 1.1, 1.7, LIME, x, 12.2, s * z)); }
  p.push(slab(2.4, 1.0, 5.9, LIME, -27.4, 12.4, 0), at(extrude([[-3.4, 0], [3.4, 0], [0, 1.7]], 1.8, WHITE), -27.3, 13.4, 0, -PI / 2), ...windowR(3.2, 6.4, -27.36, 15.2, 0, -PI / 2, VOID, LIME2), at(arms(2.6, WHITE, LIME2), -27.6, 21.6, 0, -PI / 2));
  for (let i = 0; i < 7; i++) p.push(slab(9.5 - i * 0.95 + 1, 0.26 + (i ? 0 : 3), 15 - i * 0.9, LIME2, -28.4 - (3 - i * 0.5), i * 0.26 - (i ? 0 : 3), 0));
  // drum with coupled pilasters and windows, dome with ribs, lantern
  p.push(lathe([[14.2, 26], [14.2, 28.2], [12.5, 28.6], [12.5, 30], [12, 30.2], [12, 38.6], [12.6, 39], [12.7, 39.8], [13.4, 40.4], [13.3, 41], [12.3, 41.1], [12.3, 42.7]], WHITE, 24));
  for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * 2 * PI, b = (i / 16) * 2 * PI; p.push(slab(1.1, 8.6, 0.6, LIME, 12.05 * sin(a), 30.1, 12.05 * cos(a), a)); if (i % 2 === 0) p.push(...windowR(2.1, 5.2, 12.0 * sin(b), 31.6, 12.0 * cos(b), b, VOID, LIME2).map((g) => g.translate(0.05 * sin(b), 0, 0.05 * cos(b)))); else p.push(decal(rect(1.5, 4.2), LIME2, 12.03 * sin(b), 32.2, 12.03 * cos(b), b)); }
  const dome = Array.from({ length: 10 }, (_, i) => { const t = (i / 9) * (PI / 2 - 0.24); return [11.9 * cos(t), 42.6 + 12.1 * sin(t)]; }); p.push(lathe(dome, '#f3efe6', 24));
  for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * 2 * PI, q = []; // flat ribs, a hand's breadth proud of the shell
    for (let k = 0; k + 1 < dome.length; k++) { const P = (n, s) => { const [r, y] = dome[n], R = r + 0.16, w = s * (0.18 + 0.02 * r); return [R * sin(a) + w * cos(a), y + 0.1, R * cos(a) - w * sin(a)]; }; q.push(...P(k, -1), ...P(k, 1), ...P(k + 1, 1), ...P(k, -1), ...P(k + 1, 1), ...P(k + 1, -1)); }
    p.push(mesh(q, LIME2)); }
  p.push(lathe([[3.1, 54.1], [3.1, 54.9], [2.0, 55], [2.0, 58.3], [2.6, 58.5], [2.6, 58.9], [2.0, 59], [1.7, 60], [0.9, 60.9], [0.3, 61.3], [0.25, 61.6]], WHITE, 12), sphere(0.42, '#c9a94a', 0, 61.9, 0, [1, 1, 1], 8, 5), slab(0.14, 1.6, 0.14, '#c9a94a', 0, 62.2, 0), slab(0.9, 0.14, 0.14, '#c9a94a', 0, 63.1, 0));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI; p.push(...[decal(round_(0.5, 2.0, 0, 4), VOID, 2.03 * sin(a), 55.4, 2.03 * cos(a), a)]); }
  return weather(bake(A_PANT, p), 0.04, 0.1, 5);
}
const PANT_COL = solid(A_PANT, [0, 0, 23.5, 23.5, 28], [24.5, 0, 3, 7.5, 28], [-25.5, 0, 3.6, 6.6, 28]);

// ================================================================ 7. São Vicente de Fora (r3310877)
// Frame: x = 0.4 is the west front, 30 m wide and centred on z = 0.5; the monastery with its two cloisters lies to the south (+z).
const A_SVF = 0.112;
function svf() {
  const p = [], z0 = 0.5, X = 0.35, W = -PI / 2, deep = -7, tw = 7.8;
  // body of the church: nave, transept, low octagon where the dome fell in 1755
  p.push(slab(76.4, 23 - deep, 17.2, WHITE, 46.4, deep, 0.45), box(76.4, 0.8, 18, LIME2, 46.4, 22.2, 0.45), hip(quad(8.3, 84.4, -7.9, 8.8), 23, 3, TILE), slab(19, 23 - deep, 29.6, WHITE, 48, deep, 0.4), box(19.6, 0.8, 30.2, LIME2, 48, 22.2, 0.4), hip(quad(38.7, 57.3, -14.2, 15), 23.02, 3.4, TILE));
  p.push(prism(circle(9.4, 8, 48.2, 0.4), 23, 28, WHITE), prism(circle(9.9, 8, 48.2, 0.4), 27.6, 28.2, LIME2), cone(9.8, 4, TILE, 48.2, 28.2, 0.4, 8));
  for (let i = 0; i < 5; i++) for (const [z, r] of [[-8.17, PI], [9.07, 0]]) p.push(...windowR(1.8, 3.6, 12 + i * 5.4 + (i > 4 ? 22 : 0), 15.4, z, r, VOID, LIME2)); for (let i = 0; i < 4; i++) p.push(...windowR(1.8, 3.6, 62 + i * 5.6, 15.4, -8.17, PI, VOID, LIME2));
  // west front: two storeys of pilasters; three doors, three large windows, niches with saints in the tower bays
  p.push(slab(7.8, 25.4 - deep, 29.8, WHITE, X + 3.9, deep, z0), slab(8.3, 1.6 - deep, 30.3, LIME2, X + 3.9, deep, z0));
  const at_ = (z) => z0 + z, pil = [-14.2, -7.8, -6.4, -2.35, 2.35, 6.4, 7.8, 14.2];
  for (const z of pil) for (const [y, h] of [[1.6, 10.6], [14.6, 9.0]]) p.push(slab(0.5, h, 1.15, LIME, X - 0.1, y, at_(z)), slab(0.8, 0.6, 1.5, LIME2, X - 0.1, y + h - 0.6, at_(z)));
  for (const [y, h, o] of [[12.2, 0.6, 0.35], [12.8, 0.9, 0.2], [13.7, 0.5, 0.75], [14.2, 0.4, 0.3], [23.6, 0.6, 0.35], [24.2, 0.8, 0.2], [25, 0.5, 0.85]]) p.push(box(7.8 + o * 2, h, 29.8 + o * 2, h === 0.5 ? LIME : LIME2, X + 3.9, y, z0));
  for (const z of [-4.35, 0, 4.35]) { // doors under pediments, windows over them
    const m = z ? 1 : 1.25; p.push(decal(round_(1.35 * m, 5.2, 0, 8), '#5a4636', X - 0.03, 1.4, at_(z), W), extrude(archBand(round_(1.75 * m, 5.2, 0, 8), round_(1.35 * m, 5.2, 0, 8)), 0.35, LIME2, [], X - 0.1, 1.4, at_(z), [0, W, 0]));
    p.push(decal(rect(2.1, 4.6), VOID, X - 0.03, 15.8, at_(z), W), extrude([[-1.5, -0.3], [1.5, -0.3], [1.5, 5], [-1.5, 5]], 0.3, LIME2, [rect(2.1, 4.6)], X - 0.08, 15.8, at_(z), [0, W, 0]), at(extrude(z ? [[-1.8, 0], [1.8, 0], [0, 1.1]] : round_(1.8, 0, 0, 6).slice(1, -1).map(([a, b]) => [a, b * 0.6]), 0.7, LIME), X - 0.15, 20.8, at_(z), W));
    p.push(balustrade(X - 0.6, at_(z) - 1.5, X - 0.6, at_(z) + 1.5, 14.6, LIME, { h: 1.1, step: 0.75, t: 0.2 }));
  }
  for (const s of [1, -1]) for (const y of [4.2, 15.9]) { const z = at_(s * 11); p.push(decal(round_(1.0, 3.2, 0, 6), LIME3, X - 0.03, y, z, W), extrude(archBand(round_(1.35, 3.2, 0, 6), round_(1.0, 3.2, 0, 6)), 0.3, LIME2, [], X - 0.08, y, z, [0, W, 0]), at(figure(3, LIME, { low: true }), X - 0.35, y + 0.3, z, W), slab(0.9, 0.4, 1.7, LIME2, X - 0.3, y - 0.1, z), at(extrude([[-1.6, 0], [1.6, 0], [0, 0.9]], 0.6, LIME), X - 0.1, y + 4.8, z, W)); }
  p.push(balustrade(X + 0.3, at_(-6.6), X + 0.3, at_(6.6), 25.5, WHITE, { h: 1.6, step: 0.95, t: 0.4, w: 0.42 }), slab(7.4, 0.3, 13.6, LIME3, X + 4, 25.4, z0)); for (const z of [-2.35, 2.35]) p.push(lathe([[0.45, 27], [0.6, 27.6], [0.3, 28.3], [0.08, 29.2]], WHITE, 6, X + 0.3, 0, at_(z)));
  // bell towers with small domes
  for (const s of [1, -1]) { const zc = at_(s * 11), xc = X + 3.9, half = tw / 2 - 0.35;
    const side = extrude(gateWall(-half, half, 0, 7.4, round_(1.15, 4.3, 0, 6)), 0.9, WHITE);
    for (const [dx, dz, ry] of [[half - 0.45, 0, PI / 2], [-half + 0.45, 0, PI / 2], [0, half - 0.45, 0], [0, -half + 0.45, 0]]) p.push(at(side, xc + dx, 25.5, zc + dz, ry));
    for (const a of [1, -1]) for (const b of [1, -1]) p.push(slab(1.2, 7, 1.2, LIME, xc + a * (half - 0.35), 25.5, zc + b * (half - 0.35)), lathe([[0.35, 34.2], [0.5, 34.8], [0.25, 35.5], [0.05, 36.4]], WHITE, 6, xc + a * (half - 0.2), 0, zc + b * (half - 0.2)));
    p.push(slab(1.6, 5, 1.6, '#4f5a4d', xc, 26.4, zc), box(8, 0.6, 8, LIME2, xc, 32.6, zc), box(8.7, 0.5, 8.7, LIME, xc, 33.2, zc), slab(6.4, 0.8, 6.4, WHITE, xc, 33.7, zc), lathe([[2.95, 34.4], [2.95, 35.2], [2.8, 36.2], [2.2, 37.3], [1.2, 38.1], [0.75, 38.3], [0.75, 39.6], [0.95, 39.8], [0.5, 40.5], [0.08, 41.4]], WHITE, 10, xc, 0, zc)); }
  for (let i = 0; i < 6; i++) p.push(slab(3.4, 0.24 + (i ? 0 : 3), 16.4 - i * 0.5, LIME2, X - 3.4 + i * 0.5, i * 0.24 - (i ? 0 : 3), z0)); // steps
  // monastery wings around the cloisters
  const H = 14.5, wingB = (x0, x1, a, b, h = H) => { p.push(slab(x1 - x0, h - deep, b - a, WHITE, (x0 + x1) / 2, deep, (a + b) / 2), hip(quad(x0, x1, a, b), h, 2.2, TILE, 1, 0.5)); };
  wingB(0.6, 8.1, 15.4, 44.4, 9); wingB(8.1, 16.2, 15.5, 44.4); wingB(0.6, 106.6, 44.2, 56.9); wingB(100, 112.4, -14.4, 56.9); wingB(45.4, 55.9, 15.3, 44.2); wingB(84.5, 100, 9.2, 44.2, 11);
  p.push(slab(29.2, 6.5 - deep, 4.8, LIME, 30.8, deep, 17.7), slab(28.6, 6.5 - deep, 4.9, LIME, 70.2, deep, 17.6)); for (const [x0, x1] of [[16.2, 45.4], [55.9, 84.5]]) for (let i = 0; i < 6; i++) p.push(decal(round_(1.3, 3.2, 0, 5), VOID, lerp(x0, x1, (i + 0.5) / 6), 0.6, 20.13, 0));
  const row = (n, f) => { for (let i = 0; i < n; i++) for (const y of [3.2, 9.2]) { const [x, z, ry] = f((i + 0.5) / n); const h = y > 5 ? 2.3 : 2.6; p.push(decal(rect(1.9, h + 0.5, -0.25), LIME2, x + 0.03 * sin(ry), y, z + 0.03 * cos(ry), ry), decal(rect(1.3, h), VOID, x + 0.06 * sin(ry), y, z + 0.06 * cos(ry), ry)); } };
  row(22, (t) => [lerp(2, 111, t), 56.9, 0]); row(13, (t) => [112.4, lerp(-13, 56, t), PI / 2]); row(2, (t) => [0.6, lerp(45, 56, t), W]); for (let i = 0; i < 6; i++) p.push(decal(rect(1.9, 3.1, -0.25), LIME2, 0.57, 3.6, 18 + i * 4.8, W), decal(rect(1.3, 2.6), VOID, 0.54, 3.6, 18 + i * 4.8, W));
  return weather(bake(A_SVF, p), 0.045, 0.12, 5);
}
const SVF_COL = solid(A_SVF, [4.2, 0.5, 4.6, 15.3, 33], [46.5, 0.5, 38.5, 9, 26], [48, 0.4, 9.7, 15, 26], [8.4, 30, 7.9, 14.6, 15], [53.6, 50.6, 53.2, 6.5, 16], [106.2, 21.2, 6.4, 35.8, 16], [50.6, 30, 5.3, 14.5, 16], [92.2, 26.7, 7.8, 17.6, 12], [30.8, 17.6, 14.8, 2.6, 7], [70.2, 17.6, 14.5, 2.6, 7], [-1.6, 0.5, 2, 8, 1.2]);

// ================================================================ 8. Convento do Carmo, roofless since 1755 (w96301719)
// Frame: origin at the west door on Largo do Carmo, +x runs east to the apse, which stands high over the Baixa.
const A_CARMO = 0.455, GREY = '#cfc6b3', GREY2 = '#bdb29c';
function carmo() {
  const p = [], W = -PI / 2, deep = -6, cz = 0.4;
  const pw = (w, h, x, y, z, ry) => [decal(pointed(w / 2 + 0.25, h * 0.62, h * 0.45, -0.2, 4), GREY2, x + 0.02 * sin(ry), y, z + 0.02 * cos(ry), ry), decal(pointed(w / 2, h * 0.62, h * 0.38, 0, 4), VOID, x + 0.05 * sin(ry), y, z + 0.05 * cos(ry), ry)];
  // west front: nested pointed portal, empty round window, broken gable
  const F = [[-11.9, deep], [-2.6, deep], ...[...pointed(2.6, 4.2, 3.9, deep, 6)].reverse().slice(1, -1), [2.6, deep], [12.7, deep], [12.7, 10.8], [9.6, 11.6], [6.6, 12.2], [6.5, 17.6], [4.6, 18.4], [3.3, 17.7], [1.2, 18.9], [-1.4, 18.3], [-3.6, 19.2], [-5.9, 18.6], [-6.1, 12.4], [-9, 11.9], [-11.9, 11.2]];
  p.push(extrude(F, 1.6, GREY, [circle(2.15, 12, 0, 13.2)], 0.7, 0, 0, [0, W, 0]), extrude(circle(2.6, 12, 0, 13.2), 0.35, GREY2, [circle(2.15, 12, 0, 13.2)], -0.2, 0, 0, [0, W, 0]));
  p.push(extrude([...gateWall(-3.9, 3.9, deep, 9, pointed(2.6, 4.2, 3.9, deep, 6)).slice(0, -2), [3.9, 8], [0, 11], [-3.9, 8]], 1.2, GREY, [], -0.7, 0, 0, [0, W, 0]));
  for (let i = 0; i < 4; i++) { const w = 2.95 - i * 0.34; p.push(extrude(archBand(pointed(w, 4.2, 4.3 - i * 0.4, 0, 5), pointed(w - 0.36, 4.2, 3.8 - i * 0.4, 0, 5)), 0.45, i % 2 ? GREY2 : GREY, [], -1.15 + i * 0.5, 0, 0, [0, W, 0])); }
  p.push(decal(pointed(1.65, 4.2, 2.6, 0, 5), '#5a4433', 0.7, 0.1, 0, W), slab(0.06, 4.6, 0.1, '#3a2a1e', 0.66, 0.1, 0));
  for (const z of [-6.2, 6.5, -11.6, 12.4]) { const h = abs(z) > 9 ? 9.5 : 15; p.push(slab(1.9, h - deep, 1.3, GREY, -0.6, deep, z), slab(1.3, 1.4, 1.1, GREY2, -0.3, h, z)); }
  for (const z of [-9, 9.4]) p.push(...pw(1.1, 4.2, -0.13, 4.2, z, W)); for (let i = 0; i < 3; i++) p.push(slab(1.2, 0.2 + (i ? 0 : 2), 7.6 - i, LIME3, -2.4 + i * 0.45, i * 0.17 - (i ? 0 : 2), 0));
  // lawn and path inside, outer aisle walls with pointed windows and buttresses
  const bays = [1.4, 10.8, 20.1, 29.4, 38.7, 48]; p.push(prism(quad(1, 48.5, -11.2, 12.6), -0.3, 0.05, '#7f8c5c'), prism(quad(1, 57, -1.6, 1.6), -0.2, 0.1, LIME3));
  for (const [z, s] of [[-11.6, -1], [12.4, 1]]) {
    p.push(extrude([[1, deep - 4], [48, deep - 4], [48, 11.6], [42, 11.2], [38, 11.9], [30, 11.3], [22, 11.8], [14, 11.2], [6, 11.7], [1, 11.1]], 1.2, GREY, bays.slice(0, 5).map((b, i) => pointed(0.85, 7.0, 2.2, 3.8, 4, (b + bays[i + 1]) / 2)), 0, 0, z));
    for (let i = 1; i < 5; i++) p.push(slab(1.4, 9.6 - deep + 4, 1.5, GREY, bays[i], deep - 4, z + s * 1.2), slab(1.4, 1.3, 0.8, GREY2, bays[i], 9.6, z + s * 0.8));
  }
  // nave arcades with the clerestory left standing, and the bare ribs across the nave against the sky
  for (const s of [1, -1]) { const z = cz + s * 5.3;
    const top = [[48, 17.6], [44, 17.2], [39.5, 18], [36, 16.8], [30.5, 17.9], [26, 16.6], [21, 17.8], [16, 16.4], [11.5, 17.6], [6, 16.9], [1.4, 17.8]];
    p.push(extrude([[1.4, -0.5], ...bays.slice(0, 5).flatMap((b, i) => [...pointed((bays[i + 1] - b) / 2 - 0.75, 7.4, 4.2, -0.5, 4, (b + bays[i + 1]) / 2)].reverse()), [48, -0.5], ...top], 0.95, GREY, bays.slice(0, 5).map((b, i) => pointed(0.75, 14.4, 1.3, 12.9, 3, (b + bays[i + 1]) / 2)), 0, 0, z));
    for (const b of bays.slice(1, 5)) p.push(cyl(0.72, 0.72, 13.2, GREY2, b, 0, z, 7, true), slab(1.9, 0.6, 1.9, GREY, b, 0, z), cyl(1.0, 0.72, 0.6, GREY, b, 12.8, z, 7)); }
  const rib = (w, sp, h, t, d) => extrude(archBand(pointed(w, sp, h, sp - 0.4, 5), pointed(w - t, sp, h - t * 1.1, sp - 0.4, 5)), d, GREY);
  for (const b of bays.slice(1)) { p.push(place(rib(5.3, 13.2, 7.2, 0.75, b > 45 ? 1.3 : 0.85), b, 0, cz, [0, W, 0])); if (b < 45) for (const s of [1, -1]) p.push(place(rib(3.35, 7.6, 3.9, 0.6, 0.7), b, 0, cz + s * 8.7, [0, W, 0])); }
  // transept stubs, crossing arch, and the vaulted apse with its chapels on tall footings
  for (const [z, s] of [[-19, -1], [17.7, 1]]) { p.push(extrude([[48, deep - 6], [57.4, deep - 6], [57.4, 15.6], [54, 16.4], [51, 15.2], [48, 16]], 1.2, GREY, [pointed(1.3, 9.6, 2.6, 4.6, 4, 52.7)], 0, 0, z)); for (const x of [48.4, 57]) p.push(slab(1.2, 15.5 - deep + 6, Math.abs(z) - 11, GREY, x, deep - 6, z - s * (abs(z) - 11.5) / 2)); }
  p.push(extrude(gateWall(-11.5, 11.5, -0.5, 18.5, pointed(4.3, 11, 5.2, -0.5, 6)), 1.3, GREY, [], 57.4, 0, cz, [0, W, 0]));
  const fd = -18, ap = (r, c, n = 5) => [[57.6, -r], ...Array.from({ length: n + 1 }, (_, i) => { const a = -PI / 2 + (i / n) * PI; return [c + r * cos(a), r * sin(a)]; }), [57.6, r]].map(([x, z]) => [x, z + cz - 0.4]);
  p.push(prism(ap(5.4, 71), fd, 17, GREY, { top: LIME3 }), prism(ap(5.75, 71), 16.4, 17.3, GREY2), rings([ccw(ap(5.5, 71)).map(([x, z]) => [x, 17.3, z]), ccw(ap(5.5, 71)).map(([x, z]) => [min(x, 70.5), 19.4, 0.4])], TILE, { smooth: false }));
  for (const [r, c, z] of [[2.6, 66.5, -8.4], [2.6, 66.5, 8.6]]) p.push(prism(ap(r, c, 4).map(([x, q]) => [x, q + z]), fd, 10.6, GREY, { top: TILE }), ...pw(1.1, 4.6, c + r * 0.97, 3.4, z, PI / 2)); for (const [z, w] of [[-15.4, 8.6], [15, 6.6]]) p.push(slab(11.6, 9 - fd, w, GREY, 63.6, fd, z), hip(quad(57.9, 69.3, z - w / 2, z + w / 2), 9, 1.6, TILE), ...pw(1.1, 3.4, 69.42, 3, z, PI / 2));
  for (let i = 0; i < 5; i++) { const a = -PI / 2 + ((i + 0.5) / 5) * PI, R = 5.4 * cos(PI / 10); p.push(...pw(1.35, 9.4, 71 + R * cos(a), 5, R * sin(a), PI / 2 - a)); }
  for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i / 5) * PI, x = 71 + 5.9 * cos(a), z = 5.9 * sin(a); p.push(slab(1.7, 13 - fd, 0.95, GREY2, x, fd, z, -a), slab(1.1, 2.6, 0.8, GREY, x - 0.3 * cos(a), 13, z - 0.3 * sin(a), -a)); }
  return weather(bake(A_CARMO, p), 0.1, 0.12, 4);
}
const CARMO_COL = solid(A_CARMO, [23.5, 0.4, 25, 13.2, 17], [53, -0.5, 5, 19.2, 16], [67, 0, 10.5, 6.6, 18], [63.6, 0, 6.2, 19.2, 11]);

// ================================================================ 9. Column of Pedro IV, Rossio (w663311597)
const A_PEDRO = 0.325;
function pedro() {
  const p = [], O = [[-7.1, -2.3], [-7.1, 2.3], [-5.6, 2.3], [-4, 2.8], [-2.7, 4.1], [-2.2, 5.4], [-2.1, 7.1], [2.1, 7.1], [2.3, 5.6], [2.9, 4.3], [3.9, 3.4], [5.3, 2.6], [7.1, 2.3], [7.1, -2.3], [5.5, -2.4], [3.8, -3.1], [2.7, -4.3], [2.2, -5.8], [2.1, -7.1], [-2.2, -7.1], [-2.3, -5.3], [-3.2, -3.6], [-4.6, -2.7]]; // real star-shaped kerb
  const turn = ([x, z]) => [(x + z) * Math.SQRT1_2, (z - x) * Math.SQRT1_2], K = O.map(turn), sc = (k) => K.map(([x, z]) => [x * k, z * k]);
  p.push(prism(K, -3, 0.35, LIME2, { top: LIME }), prism(sc(0.86), 0.3, 0.7, LIME2, { top: LIME }), prism(sc(0.72), 0.65, 1.05, LIME2, { top: LIME }));
  const sq = (h, c) => [[-h, -h + c], [-h, h - c], [-h + c, h], [h - c, h], [h, h - c], [h, -h + c], [h - c, -h], [-h + c, -h]];
  p.push(moulded(sq(1.7, 0.45), [[0.9, 1.0], [0.9, 2.1], [0.55, 2.3], [0.5, 2.7], [0.05, 3.0], [0, 5.4], [0.3, 5.6], [0.4, 5.95], [0.05, 6.05], [-0.3, 6.5]], WHITE, { top: WHITE }));
  for (let i = 0; i < 4; i++) { const a = PI / 4 + (i * PI) / 2, c = cos(a), s = sin(a); // Justice, Prudence, Fortitude, Temperance
    p.push(slab(1.5, 1.4, 1.5, LIME, 3.15 * s, 1.0, 3.15 * c, a), at(seated(3.5, WHITE, { seg: 7, head: 5 }), 2.95 * s, 2.35, 2.95 * c, a), decal([[0, 0], [0.35, 0.3], [0.4, 1.0], [-0.4, 1.0], [-0.35, 0.3]], LIME3, 1.74 * sin(a + PI / 4), 3.7, 1.74 * cos(a + PI / 4), a + PI / 4)); }
  // fluted shaft with entasis
  const fl = (r, y) => Array.from({ length: 32 }, (_, i) => { const a = (-i / 32) * 2 * PI, q = i % 2 ? r * 0.93 : r; return [q * sin(a), y, q * cos(a)]; });
  p.push(lathe([[1.35, 6.4], [1.38, 6.65], [1.1, 6.8], [1.16, 7.0], [1.0, 7.15]], WHITE, 14), rings([fl(0.98, 7.1), fl(0.98, 11.5), fl(0.84, 20.9)], WHITE, { smooth: false }), lathe([[0.84, 20.8], [0.98, 21], [0.88, 21.15], [1.0, 21.9], [1.0, 22], [1.45, 22.7]], LIME, 12), slab(2.5, 0.35, 2.5, WHITE, 0, 22.65, 0), lathe([[1.0, 23], [0.85, 23.2], [0.8, 23.9], [0.65, 24]], WHITE, 12));
  p.push(at(figure(3.7, BRONZE2, { legs: true, cloak: true, seg: 8, hair: false, armR: [[-0.115, 0.775, 0, 0.034], [-0.17, 0.64, 0.05, 0.028], [-0.15, 0.68, 0.19, 0.02], [-0.15, 0.76, 0.21, 0.026]], armL: [[0.115, 0.775, 0, 0.034], [0.16, 0.62, 0, 0.028], [0.1, 0.52, 0.1, 0.02]] }), 0, 23.95, 0));
  return weather(bake(A_PEDRO, p), 0.05, 0.1, 3);
}
const PEDRO_COL = solid(A_PEDRO, [0, 0, 2.7, 2.7, 27], [0, 0, 6.2, 1.7, 5, PI / 4], [0, 0, 1.7, 6.2, 5, PI / 4]);

// ================================================================ 10. Marquês de Pombal (w822816252); looks down the avenue to the river (+z)
const A_MARQ = 0.57;
function marques() {
  const p = [], cx = 1, cz = -1.6;
  p.push(prism([[-5.5, -5.5], [-4.2, -5.5], [-4.2, -7.1], [-2.9, -7.1], [-2.9, -8.5], [-0.5, -8.5], [-0.5, -10.4], [1.8, -10.4], [1.8, -8.6], [3.9, -8.6], [3.9, -7.2], [5.8, -7.2], [5.8, -5.6], [7.5, -5.6], [7.5, 2.1], [6, 2.1], [6, 8], [5.2, 8.5], [4.4, 9.4], [3.8, 10.2], [2, 11.3], [0.4, 11.3], [-1.4, 10.4], [-2.6, 9], [-3.7, 8.3], [-3.7, 2.2], [-5.5, 2.2]], -3, 0.9, LIME2, { top: LIME3 }));
  // basin in front
  p.push(prism([[-3, 4], [5.4, 4], [5.4, 7.8], [3.6, 9.8], [1.2, 10.7], [-1.2, 9.8], [-3, 7.8]], 0.8, 1.5, LIME), prism([[-2.6, 4], [5, 4], [5, 7.6], [3.4, 9.4], [1.2, 10.2], [-1, 9.4], [-2.6, 7.6]], 1.4, 1.54, '#5f8d92'));
  const block = (h, y0, y1, c = LIME, d = h) => slab(h * 2, y1 - y0, d * 2, c, cx, y0, cz);
  p.push(block(5.6, 0.8, 2.6, LIME2, 5.1), block(5.0, 2.6, 6.4, LIME, 4.5), block(5.3, 6.4, 6.9, LIME2, 4.8), block(4.0, 6.9, 10.6, LIME, 3.7), block(4.3, 10.6, 11.1, LIME2, 4), block(3.3, 11.1, 12.6, LIME, 3.1));
  // tall pedestal, its cornice with the four medallions
  const S = (h, y) => [[cx - h, y, cz - h], [cx + h, y, cz - h], [cx + h, y, cz + h], [cx - h, y, cz + h]];
  p.push(rings([S(2.75, 12.6), S(2.4, 25.2)], LIME, { smooth: false }), ...[[2.65, 25.2, 0.5, LIME2], [2.45, 25.7, 1.9, LIME], [3.0, 27.6, 0.5, LIME2], [3.35, 28.1, 0.6, LIME], [2.7, 28.7, 0.8, LIME2]].map(([h, y, t, c]) => box(h * 2, t, h * 2, c, cx, y, cz)));
  for (let i = 0; i < 4; i++) { const a = (i * PI) / 2; p.push(place(extrude(circle(0.85, 12), 0.35, DARKBRONZE), cx + 2.5 * sin(a), 26.65, cz + 2.5 * cos(a), [0, a, 0]), decal([[-1.3, 0], [1.3, 0], [1.15, 7], [-1.15, 7]], LIME2, cx + 2.72 * sin(a), 14.6, cz + 2.72 * cos(a), a)); }
  // bronze Marquis in coat, wig and cloak, a lion at his side
  const B = DARKBRONZE, B2 = '#506155', wig = [sphere(0.066, B2, 0, 0.945, -0.014, [1.15, 1.05, 1.05], 8, 5), limb([[0.055, 0.93, -0.01, 0.028], [0.066, 0.87, 0, 0.032], [0.05, 0.82, 0.01, 0.024]], B2, 5), limb([[-0.055, 0.93, -0.01, 0.028], [-0.066, 0.87, 0, 0.032], [-0.05, 0.82, 0.01, 0.024]], B2, 5)];
  p.push(at(figure(9.2, B, { legs: true, seg: 10, cloak: true, hair: false, extra: wig, armR: [[-0.115, 0.775, 0, 0.034], [-0.18, 0.66, 0.03, 0.029], [-0.21, 0.56, 0.12, 0.022]], armL: [[0.115, 0.775, 0, 0.034], [0.18, 0.64, 0.03, 0.029], [0.13, 0.6, 0.14, 0.022]] }), cx + 0.7, 29.5, cz + 0.1), at(lion(B, B2), cx - 1.4, 29.5, cz - 0.55, -0.1, 2.95));
  // stone groups: Lisbon rebuilt (front), Minerva (back), farm and fishing groups at the sides
  p.push(slab(3.4, 1.8, 2.4, LIME2, cx, 0.8, cz + 5.6), at(figure(5, WHITE, { seg: 8, hair: false, armR: [[-0.115, 0.775, 0, 0.034], [-0.2, 0.7, 0.08, 0.028], [-0.24, 0.62, 0.18, 0.02]], armL: [[0.115, 0.775, 0, 0.034], [0.2, 0.7, 0.08, 0.028], [0.24, 0.62, 0.18, 0.02]] }), cx, 2.6, cz + 5.7), slab(2.2, 2.0, 1.8, LIME2, cx - 0.3, 0.8, cz - 6.6), at(seated(4.4, B, { seg: 8, head: 5 }), cx - 0.3, 2.7, cz - 6.5, PI));
  const beast = ox(LIME2); p.push(at(beast, cx - 4.6, 6.9, cz + 1.2, -0.1, 1.5), at(beast, cx + 4.6, 6.9, cz + 1.2, 0.1, 1.5)); for (const s of [1, -1]) for (const [x, z, r, h] of [[4.7, -2.4, 0, 3.4], [2.0, 4.1, 0, 3.1]]) p.push(at(figure(h, LIME, { low: true, legs: z < 0 }), cx + s * x, 6.9, cz + z, r + s * 0.3));
  return weather(bake(A_MARQ, p), 0.05, 0.1, 4);
}
const MARQ_COL = solid(A_MARQ, [1, -1.6, 6.5, 4.2, 40], [1, -7, 3, 3, 6], [1.1, 5.4, 4.8, 3.9, 3], [1.1, 9.6, 2.6, 1.6, 3]);

// ================================================================ 11. Restauradores obelisk (w663347630)
const A_REST = 0.6;
function obelisco() {
  const p = [], oct = [[-6, -7.3], [-7.4, -6], [-7.4, 6], [-6, 7.4], [6, 7.4], [7.4, 6], [7.4, -6], [6, -7.3]], sc = (k) => oct.map(([x, z]) => [x * k, z * k]);
  p.push(prism(oct, -3, 0.35, LIME2, { top: LIME }), prism(sc(0.8), 0.3, 0.7, LIME2, { top: LIME }), prism(sc(0.6), 0.65, 1.05, LIME2, { top: LIME }));
  for (const [h, d, y, t, c] of [[2.6, 3.3, 1, 1.5, LIME], [2.3, 2.9, 2.5, 0.3, LIME2], [1.85, 1.85, 2.8, 3.9, WHITE], [2.2, 2.2, 6.7, 0.35, LIME], [1.7, 1.7, 7.05, 0.8, LIME2]]) p.push(slab(h * 2, t, d * 2, c, 0, y, 0));
  const q = (h, y) => [[-h, y, -h], [h, y, -h], [h, y, h], [-h, y, h]]; p.push(rings([q(1.3, 7.85), q(0.85, 28.2), q(0.02, 30)], WHITE, { smooth: false }));
  for (const y of [11, 15.5, 20]) p.push(slab(2.56 - (y - 7.85) * 0.044, 0.3, 2.56 - (y - 7.85) * 0.044, LIME2, 0, y, 0));
  // bronze Victory (river side) and the Genius of Independence (avenue side)
  const up = [[-0.115, 0.775, 0, 0.034], [-0.19, 0.9, 0.05, 0.028], [-0.2, 1.08, 0.08, 0.02]];
  p.push(at(figure(3.1, BRONZE2, { low: true, armR: up }), 0, 2.8, 2.45), at(figure(3.1, BRONZE2, { low: true, legs: true, armR: up }), 0, 2.8, -2.45, PI)); const w = wing(1.9, BRONZE2); for (const z of [2.1, -2.1]) p.push(at(w, 0.1, 5.0, z, 0.2), at(w, -0.1, 5.0, z, PI - 0.2));
  for (const s of [1, -1]) p.push(place(extrude([[0, 0], [0.45, 0.4], [0.5, 1.4], [-0.5, 1.4], [-0.45, 0.4]], 0.25, BRONZE2), s * 1.95, 3.9, 0, [0, (s * PI) / 2, 0]));
  return weather(bake(A_REST, p), 0.05, 0.1, 3);
}
const REST_COL = solid(A_REST, [0, 0, 2.7, 3.4, 30]);

// ================================================================ 12. Ponte 25 de Abril (far). Origin: middle of the main span, y = 0 is the river, +z runs south.
const PONTE_AT = [-3491, 1983.6]; // between the ends 38.7010,-9.1790 (north) and 38.6790,-9.1745 (south)
const A_PONTE = 0.1588, RED = '#b8432f', RED2 = '#9c3626', CONC = '#c9c4b8';
function ponte() {
  const p = [], HT = 506.5, N = -1272, Z1 = 1201, road = 76, low = 65.5, W = 11.5, TOP = 190, side = 483;
  // cable height: main span, side spans, back stays
  const cable = (z) => { const a = abs(z); if (a <= HT) return 82 + (TOP - 4 - 82) * (a / HT) ** 2; const t = min(1, (a - HT) / side); return lerp(TOP - 4, road + 1, t) - 26 * 4 * t * (1 - t) * 0.5; };
  const bar = (a, b, r, c = RED) => limb([[...a, r], [...b, r]], c, 4);
  for (const s of [1, -1]) {
    const x = s * W, zs = []; for (let i = -10; i <= 10; i++) zs.push((i / 10) * HT);
    for (let i = 0; i < zs.length - 1; i++) p.push(bar([x, cable(zs[i]), zs[i]], [x, cable(zs[i + 1]), zs[i + 1]], 1.35));
    for (const d of [1, -1]) for (let i = 0; i < 4; i++) { const a = d * (HT + (i / 4) * side), b = d * (HT + ((i + 1) / 4) * side); p.push(bar([x, cable(a), a], [x, cable(b), b], 1.35)); }
    // hangers
    const hang = (z) => p.push(mesh(prismBar(x, z, road, cable(z), 0.75), RED));
    for (let i = -17; i <= 17; i++) hang((i / 18) * HT); for (const d of [1, -1]) for (let i = 1; i < 15; i++) hang(d * (HT + (i / 16) * side));
    // stiffening truss: chords and zig-zag web
    const L = Z1 - N, m = (Z1 + N) / 2; p.push(box(1.8, 2.6, L, RED, x, road - 2.2, m), box(1.8, 2.2, L, RED, x, low, m));
    const n = 132, st = (2 * (HT + side)) / n; for (let i = 0; i < n; i++) { const z = -(HT + side) + i * st; p.push(web(x, z, i % 2 ? road - 1 : low + 1, z + st, i % 2 ? low + 1 : road - 1, 0.85)); }
  }
  p.push(box(2 * W + 2, 0.8, Z1 - N, '#7d7a76', 0, road, (Z1 + N) / 2), box(2 * W - 2, 0.8, Z1 - N, RED2, 0, low, (Z1 + N) / 2));
  for (const d of [1, -1]) { // towers: two legs, cross-bracing above and below the deck, on concrete piers
    const z = d * HT, X = (y) => lerp(14.6, 12.2, y / TOP); p.push(slab(44, 16, 26, CONC, 0, -10, z), slab(38, 3, 20, CONC, 0, 6, z));
    for (const s of [1, -1]) p.push(rings([8.5, TOP].map((y) => UNIT.map(([a, b]) => [s * X(y) + a * lerp(2.6, 2.1, y / TOP), y, z + b * lerp(4.4, 3, y / TOP)])), RED, { smooth: false }), lid(quad(s * 12.2 - 2.1, s * 12.2 + 2.1, z - 3, z + 3), TOP, RED), slab(5, 3, 7.4, RED2, s * 12.2, TOP - 1, z));
    for (const y of [36, 62, 92, 124, 156, 184]) p.push(box(2 * X(y), y > 180 ? 5 : 3.2, 3.6, RED, 0, y - 1.6, z));
    for (const [a, b] of [[10, 36], [36, 62], [92, 124], [124, 156], [156, 184]]) for (const s of [1, -1]) p.push(bar([s * X(a), a, z], [-s * X(b), b, z], 1.5));
    // end piers of the side spans and the anchorages
    const e = d * (HT + side); p.push(slab(26, low + 14, 9, CONC, 0, -14, e), slab(30, 58, 40, CONC, 0, -14, e + d * 24));
  }
  // concrete viaduct on both banks
  for (let z = N + 12; z < -(HT + side) - 30; z += 66) for (const s of [1, -1]) p.push(rings([-14, low].map((y) => UNIT.map(([a, b]) => [s * 7.5 + a * (y > 0 ? 1.7 : 2.8), y, z + b * (y > 0 ? 1.7 : 2.8)])), CONC, { smooth: false }), s > 0 && box(24, 3, 4, CONC, 0, low - 3, z));
  for (let z = HT + side + 66; z < Z1; z += 60) p.push(slab(20, low + 14, 4, CONC, 0, -14, z));
  return bake(A_PONTE, p);
}
/** Square upright bar without ends (8 triangles), as a position list. */
function prismBar(x, z, y0, y1, r) { const c = [[-r, -r], [r, -r], [r, r], [-r, r]], o = []; for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4], P = (q, y) => [x + q[0], y, z + q[1]]; o.push(...P(a, y0), ...P(b, y1), ...P(b, y0), ...P(a, y0), ...P(a, y1), ...P(b, y1)); } return o; }
/** Flat diagonal of the truss, seen from both sides (4 triangles). */
function web(x, z0, y0, z1, y1, r) { const q = [x, y0, z0 - r, x, y0, z0 + r, x, y1, z1 + r, x, y0, z0 - r, x, y1, z1 + r, x, y1, z1 - r]; const g = mesh(q, RED); return merge(g, flip(g.clone())); }

// ================================================================ 13. Cristo Rei, Almada (far). y = 0 is the river; the hilltop is at 110 m. Looks north over the river to Lisbon.
const CRISTO_AT = [-3031.3, 3213.7]; // 38.6786,-9.1714
const A_CRISTO = PI - 0.5, HILL = 110;
function cristo() {
  const p = [], r = rng(5), n = 20, hill = (k, y, w) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, q = k * (1 + (r() - 0.5) * w); return [q * 1.25 * cos(a), y + (r() - 0.5) * w * 14, q * sin(a)]; });
  p.push(rings([hill(330, -8, 0.16), hill(262, 38, 0.2), hill(190, 78, 0.16), hill(118, 103, 0.08), hill(62, HILL, 0)], '#727f57', { all: true }), lid(ccw(hill(62, 0, 0).map(([x, , z]) => [x, z])), HILL, '#8a9068'));
  const C = '#dcd7cb', C2 = '#c6c0b2', Y = HILL;
  p.push(slab(40, 7, 40, C2, 0, Y - 4, 0), slab(30, 3, 30, C, 0, Y + 3, 0));
  // four legs that lean together into one gate, tied at the top
  for (const sx of [1, -1]) for (const sz of [1, -1]) p.push(rings([[8.6, 3.1, Y + 6], [6.9, 2.7, Y + 40], [5.9, 2.5, Y + 70]].map(([d, h, y]) => UNIT.map(([a, b]) => [sx * d + a * h, y, sz * d + b * h])), C, { smooth: false }));
  for (const ry of [0, PI / 2]) for (const s of [1, -1]) p.push(place(extrude(gateWall(-6.4, 6.4, Y + 52, Y + 72, round_(3.35, Y + 62, Y + 52, 8)), 3.4, C), ry ? s * 6 : 0, 0, ry ? 0 : s * 6, [0, ry, 0]));
  p.push(box(17.6, 2, 17.6, C2, 0, Y + 70.5, 0), box(20, 1.4, 20, C, 0, Y + 72.5, 0), slab(20, 1.6, 0.5, C2, 0, Y + 73.9, 9.7), slab(20, 1.6, 0.5, C2, 0, Y + 73.9, -9.7), slab(0.5, 1.6, 20, C2, 9.7, Y + 73.9, 0), slab(0.5, 1.6, 20, C2, -9.7, Y + 73.9, 0), box(11, 5, 11, C, 0, Y + 73.9, 0), box(8.6, 3.4, 8.6, C2, 0, Y + 78.8, 0));
  // statue, 28 m, arms open
  const T = Y + 82, W = '#e9e5da', H = 28;
  p.push(place(merge(limb([[0, 0, 0, 0.15, 0.13, 0.1], [0, 0.15, 0, 0.132, 0.115, 0.12], [0, 0.4, 0, 0.115, 0.095, 0.1], [0, 0.58, 0, 0.108, 0.082, 0.05], [0, 0.72, 0.005, 0.118, 0.08, 0], [0, 0.79, 0, 0.115, 0.066, 0], [0, 0.83, 0, 0.06, 0.05, 0], [0, 0.88, 0, 0.036, 0.036, 0]], W, 16),
    ...[1, -1].map((s) => limb([[s * 0.05, 0.765, 0, 0.05, 0.05], [s * 0.2, 0.765, 0.01, 0.036, 0.045], [s * 0.36, 0.745, 0.03, 0.034, 0.066], [s * 0.405, 0.735, 0.035, 0.032, 0.076], [s * 0.41, 0.765, 0.035, 0.017, 0.02], [s * 0.49, 0.775, 0.05, 0.011, 0.024], [s * 0.515, 0.775, 0.055, 0.008, 0.012]], W, 8, { ref: [0, 0, 1] })),
    limb([[0, 0.05, -0.11, 0.15, 0.05, 0.12], [0, 0.4, -0.085, 0.13, 0.05, 0.12], [0, 0.78, -0.03, 0.11, 0.05, 0]], W, 12), sphere(0.055, W, 0, 0.935, 0.008, [0.88, 1.15, 1], 10, 7), limb([[0, 0.99, -0.01, 0.035], [0, 0.96, -0.025, 0.06, 0.05], [0, 0.88, -0.035, 0.062, 0.04], [0, 0.82, -0.04, 0.05, 0.03]], W, 8), limb([[0, 0.905, 0.045, 0.03, 0.02], [0, 0.865, 0.045, 0.018, 0.012]], W, 5)), 0, T, 0, [0, 0, 0], H));
  return bake(A_CRISTO, p);
}

const L = [
  { id: 'arco', name: 'Arco da Rua Augusta', osm: 'w41683195', make: arco, at: { x: -23, z: -99.4 }, yaw: 0, colliders: ARCO_COL, far: false },
  { id: 'jose', name: 'Estátua de D. José I', osm: 'w663318739', make: jose, at: { x: 7.9, z: 3.2 }, yaw: 0, colliders: JOSE_COL, far: false },
  { id: 'justa', name: 'Elevador de Santa Justa', osm: 'w115238861', make: justa, at: { x: -245.75, z: -507 }, yaw: 0, colliders: JUSTA_COL, far: false },
  { id: 'se', name: 'Sé de Lisboa', osm: 'r19372558', make: se, at: { x: 285.9, z: -251.5 }, yaw: 0, colliders: SE_COL, far: false },
  { id: 'castelo', name: 'Castelo de São Jorge', osm: 'w1382432568', make: castelo, at: { x: CX, z: CZ }, yaw: 0, colliders: CASTELO_COL, far: false },
  { id: 'panteao', name: 'Panteão Nacional', osm: 'w9253917', make: panteao, at: { x: 1032.2, z: -824.6 }, yaw: 0, colliders: PANT_COL, far: false },
  { id: 'svf', name: 'Igreja de São Vicente de Fora', osm: 'r3310877', make: svf, at: { x: 730.3, z: -806.2 }, yaw: 0, colliders: SVF_COL, far: false },
  { id: 'carmo', name: 'Convento do Carmo', osm: 'w96301719', make: carmo, at: { x: -355.6, z: -493.4 }, yaw: 0, colliders: CARMO_COL, far: false },
  { id: 'pedro', name: 'Coluna de D. Pedro IV', osm: 'w663311597', make: pedro, at: { x: -245.2, z: -693.4 }, yaw: 0, colliders: PEDRO_COL, far: false },
  { id: 'marques', name: 'Marquês de Pombal', osm: 'w822816252', make: marques, at: { x: -1172, z: -1967 }, yaw: 0, colliders: MARQ_COL, far: false },
  { id: 'obelisco', name: 'Monumento aos Restauradores', osm: 'w663347630', make: obelisco, at: { x: -447.7, z: -910.9 }, yaw: 0, colliders: REST_COL, far: false },
  { id: 'ponte', name: 'Ponte 25 de Abril', osm: null, make: ponte, at: { x: PONTE_AT[0], z: PONTE_AT[1] }, yaw: 0, colliders: [], far: true },
  { id: 'cristo', name: 'Cristo Rei', osm: null, make: cristo, at: { x: CRISTO_AT[0], z: CRISTO_AT[1] }, yaw: 0, colliders: [], far: true },
];
import { FAMOUS } from './famous.js';
export const LANDMARKS = [...L, ...FAMOUS]; // the second list has no make(): src/render/famous.js draws those
/** One landmark's geometry by id (for the model viewer). */
export const one = (id) => LANDMARKS.find((l) => l.id === id).make();
