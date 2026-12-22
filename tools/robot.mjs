// Robot cyclist: rides the real bike code over the real map and reports where it gets stuck.
//   node tools/robot.mjs [rides=240] [seed=1] [workers=8]   → data/robot.json and a short report
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import fs from 'node:fs'; import path from 'node:path';
import RAPIER from '@dimforge/rapier3d-compat'; import { World, route, nearestEdge, along, SURF_NAME } from '../src/sim/world.js'; import { Bike, Pilot } from '../src/sim/bike.js'; import { rng } from '../src/util.js'; import { toLonLat } from '../src/geo.js'; import { LANDMARKS } from '../src/models/here.js';
const ROOT = path.resolve(import.meta.dirname, '..'), RIDES = +(process.argv[2] ?? 240), SEED = +(process.argv[3] ?? 1), W = +(process.argv[4] ?? 8);
async function makeWorld() { await RAPIER.init(); const w = new World(async (n) => new Uint8Array(fs.readFileSync(`${ROOT}/public/world${process.env.PLACE ? '_' + process.env.PLACE : ''}/${n}`)), RAPIER); w.only = ['ras', 'col']; await w.init(); w.addLandmarks(LANDMARKS); return w; }
if (isMainThread) {
  const t0 = Date.now(), w = await makeWorld(), g = w.graph, r = rng(SEED), jobs = [], main = (n) => g.comp[n] === g.main;
  const near = (x, z) => { const n = nearestEdge(g, x, z, (e) => main(e.a)); return n.s < n.e.len / 2 ? n.e.a : n.e.b; }, stations = w.base.gira.map((s) => ({ name: 'GIRA ' + s.ref, n: near(s.x, s.z) })), free = g.nodes.map((_, i) => i).filter(main);
  for (let i = 0; i < RIDES; i++) { const a = i < stations.length * 2 ? stations[i % stations.length] : { name: 'street', n: free[(r() * free.length) | 0] }; let b; do b = r() < .4 ? stations[(r() * stations.length) | 0] : { name: 'street', n: free[(r() * free.length) | 0] }; while (b.n === a.n || Math.hypot(g.nodes[a.n][0] - g.nodes[b.n][0], g.nodes[a.n][1] - g.nodes[b.n][1]) > 1300); jobs.push({ i, from: a, to: b }); }
  const out = []; await Promise.all(Array.from({ length: W }, (_, k) => new Promise((ok, no) => { const wk = new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % W === k), argv: process.argv.slice(2) }); wk.on('message', (m) => out.push(m)); wk.on('error', no); wk.on('exit', ok); })));
  const bad = out.flatMap((o) => o.bugs), spots = []; for (const b of bad) { const s = spots.find((q) => q.kind === b.kind && Math.hypot(q.x - b.x, q.z - b.z) < 6); if (s) s.n++; else spots.push({ ...b, n: 1 }); } spots.sort((a, b) => b.n - a.n);
  const km = out.reduce((s, o) => s + o.dist, 0) / 1000, okr = out.filter((o) => o.done).length; fs.mkdirSync(ROOT + '/data', { recursive: true }); fs.writeFileSync(ROOT + '/data/robot.json', JSON.stringify({ rides: out.length, done: okr, km, spots, out }, null, 1));
  const kinds = {}; for (const b of bad) kinds[b.kind] = (kinds[b.kind] ?? 0) + 1; const cov = new Set(out.flatMap((o) => o.edges)).size, tot = g.edges.filter((e) => main(e.a)).length;
  console.log(`rides ${out.length}  arrived ${okr} (${(100 * okr / out.length).toFixed(1)}%)  ${km.toFixed(0)} km  street pieces ridden ${cov}/${tot}  mean speed ${(3.6 * out.reduce((s, o) => s + o.dist, 0) / out.reduce((s, o) => s + o.time, 0)).toFixed(1)} km/h  in ${((Date.now() - t0) / 1e3).toFixed(0)}s`); console.log('problems', kinds, 'at', spots.length, 'places');
  for (const s of spots.slice(0, 24)) console.log(`${String(s.n).padStart(3)}x ${s.kind.padEnd(8)} x=${s.x.toFixed(1)} z=${s.z.toFixed(1)}  ${s.street || '?'}  on ${s.surf}, slope ${(100 * s.slope).toFixed(0)}%, ${s.note}`);
} else {
  const w = await makeWorld(), g = w.graph, b = new Bike(w), DT = 1 / 120; 
  for (const j of workerData) {
    const rt = route(g, j.from.n, j.to.n, w), o = { i: j.i, from: j.from.name, to: j.to.name, bugs: [], dist: 0, time: 0, done: false, edges: rt ? rt.legs.map((l) => l[0]) : [] }; if (!rt) { parentPort.postMessage(o); continue; }
    const p = new Pilot(rt.pts), [q, q2] = rt.pts, yaw = Math.atan2(q2[0] - q[0], -(q2[1] - q[1])); for (const [x, z] of rt.pts) await w.tile(w.key(x, z)); for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) for (const [x, z] of [q, rt.pts.at(-1)]) await w.tile(w.key(x + a * 125, z + c * 125));
    b.reset(q[0], q[1], yaw); w.keepSolid(b.x, b.z, 40); let mark = { x: b.x, z: b.z, t: 0 }, skips = 0; const max = 200000;
    const bug = (kind, note) => { const e = nearestEdge(g, b.x, b.z); o.bugs.push({ kind, note, x: b.x, z: b.z, lonlat: toLonLat(b.x, b.z).map((v) => +v.toFixed(6)), street: e?.e.n, edge: e?.e.i, surf: b.surf === 255 ? 'building' : b.surf === 254 ? 'sea' : SURF_NAME[b.surf], slope: b.slopeNow, y: b.y }); };
    for (let k = 0; k < max && !p.done; k++) {
      if (k % 240 === 0) w.keepSolid(b.x, b.z, 40); b.step(DT, p.drive(b)); o.time += DT; const gnd = w.height(b.x, b.z);
      if (!isFinite(b.x + b.y + b.v)) { bug('NaN', 'state broke'); break; }
      if (Math.abs(b.y - gnd) > 3) { bug('fell', `bike at ${b.y.toFixed(1)} m, ground ${gnd.toFixed(1)} m`); b.reset(b.x, b.z, b.yaw); }
      if (b.surf >= 254 && !(o.last === b.surf)) bug(b.surf === 254 ? 'sea' : 'inside', 'left the street'); o.last = b.surf;
      if (Math.hypot(b.x - mark.x, b.z - mark.z) > 1.5) mark = { x: b.x, z: b.z, t: 0 }; else if ((mark.t += DT) > 5) { bug('stuck', `off line ${p.off.toFixed(1)} m, against ${w.what.get(b.touch) ?? 'nothing'}`); if (++skips > 6) break; // carry on 6 m further along the line, so one bad spot does not hide the rest
        let n = p.i, L = 6; while (n < p.p.length - 2 && L > 0) { L -= Math.hypot(p.p[n + 1][0] - p.p[n][0], p.p[n + 1][1] - p.p[n][1]); n++; } const [a, c] = [p.p[n], p.p[Math.min(n + 1, p.p.length - 1)]]; p.i = Math.min(n, p.p.length - 2); b.reset(a[0], a[1], Math.atan2(c[0] - a[0], -(c[1] - a[1]))); mark = { x: b.x, z: b.z, t: 0 }; if (n >= p.p.length - 2) { p.done = true; } }
      if (b.slopeNow > .34 && !(o.steep > b.slopeNow - .02)) { o.steep = b.slopeNow; bug('steep', 'too steep to be real'); }
    }
    o.done = p.done && skips === 0; o.dist = b.dist; parentPort.postMessage(o);
  }
  process.exit(0);
}
