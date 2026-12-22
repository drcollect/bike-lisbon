// The bike: a single-track model on top of Rapier's character controller for walls. Runs at a fixed 120 Hz, in the browser and in the robot tester.
import { clamp, damp, lerp, smooth } from '../util.js';
import { FEEL } from './world.js';

const G = 9.81, MASS = 96, WB = 1.1, STEP = 1 / 120, RAD = .3;
export const freshInput = () => ({ pedal: 0, brake: 0, steer: 0, sprint: 0, wheelie: 0 });

/* What the road does to the bike. Per surface: height and length of the fine unevenness, height and length of the coarse one (metres),
   then how far apart stones may stand proud, what share of them does, and how hard they knock (0 to 1). */
const CALC = [.0014, .15, .0004, .5, 1.1, .3, .24], ASPH = [.00012, .3, .0004, 2.2, 6, .2, .12];
const ROAD = { 0: CALC, 1: ASPH, 2: [.0017, .22, .0017, .5, .55, .42, .55], 3: [.0001, .3, .0003, 2.6, 7, .15, .1], 4: [.0004, .3, .003, .9, 1.5, .3, .2], 5: [.0012, .14, .0012, .5, 1, .3, .22], 6: [.0005, .2, .001, .5, 9, 0, 0], 7: [.0005, .3, .0009, 1.1, 2, .25, .18], 8: [.0004, .3, .002, .8, 2, .2, .2], 9: [.001, .3, .004, .65, .6, .5, .7], 10: [.0002, .3, .0025, 1.1, 3, .2, .1], 11: CALC, 12: [.0004, .4, .0008, 1.2, 1.2, .25, .17], 13: [.0003, .3, .0006, 1, 1, .3, .16], 14: ASPH };
const h1 = (i) => { let h = Math.imul(i ^ (i >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const uneven = (x) => { const i = Math.floor(x), f = x - i, a = h1(i), b = h1(i + 1); return (a + (b - a) * f * f * (3 - 2 * f)) * 2 - 1; };
/** The random numbers of the ground shader (hs in materials.js), so that a lid or a repair you see is one you feel. */
const spot = (a, b, c) => { let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2246822519 | 0)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h = (h ^ (h >>> 16)) >>> 0; return [(h & 1023) / 1023, ((h >>> 10) & 1023) / 1023, ((h >>> 20) & 1023) / 1023]; };
const GAUGE = .45, RC = 8, cell = (x, z) => (Math.floor(x / RC) + 4096) * 8192 + Math.floor(z / RC) + 4096;
/** Tram lines as short pieces in a grid of 8 m cells. Many routes share a track: each piece counts once. */
function railGrid(trams) {
  const G = new Map(), seen = new Set(); for (const r of trams ?? []) for (let k = 1; k < r.p.length; k++) { const [ax, az] = r.p[k - 1], [bx, bz] = r.p[k], key = [ax, az, bx, bz].join(), back = [bx, bz, ax, az].join(), l = Math.hypot(bx - ax, bz - az); if (l < .05 || seen.has(key) || seen.has(back)) continue; seen.add(key);
    const s = [ax, az, (bx - ax) / l, (bz - az) / l, l], own = new Set(); for (let d = 0; ; d += 3) { const t = Math.min(d, l); for (const [u, v] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) own.add(cell(ax + s[2] * t + u, az + s[3] * t + v)); if (d >= l) break; } for (const c of own) { if (!G.has(c)) G.set(c, []); G.get(c).push(s); } } return G;
}

export class Bike {
  constructor(world) {
    this.w = world; this.acc = 0; this.on = null;
    if (world.R) { const R = world.R; this.col = world.phys.createCollider(R.ColliderDesc.capsule(.45, RAD).setTranslation(0, 0, 0)); this.kcc = world.phys.createCharacterController(.02); this.kcc.setSlideEnabled(true); this.kcc.setUp({ x: 0, y: 1, z: 0 }); }
    this.reset(0, 0, 0);
  }
  /** Put the rear wheel at x,z looking along yaw (0 = north, clockwise seen from above). */
  reset(x, z, yaw) {
    Object.assign(this, { x, z, yaw, v: 0, lean: 0, kappa: 0, pitch: 0, pitchV: 0, vy: 0, air: 0, cad: 0, crank: 0, wheel: 0, steer: 0, dist: 0, bump: 0, hit: 0, wheelieT: 0, wheelieD: 0, wheelieBest: this.wheelieBest ?? 0, slopeNow: 0, crash: 0, power: 0, rattle: 0,
      jb: 0, jw: 0, jy: 0, jc: 0, jt: 0, wob: 0, slip: 0, loose: 0, slipT: 0, slipK: 0, slipD: 1, slipW: 0, vb: 0, vc: 0, xb: 0, xc: 0, stone: 0, sw: 0, stand: 0, work: 0, breath: 0, pd: 0, br: 0, lid: null, on_: false, fix: null, in_: false, cl: NaN, cf: NaN, ev: [], after: [], rl: -9, kick: 0 });
    this.y = this.w.ride(x, z); this.gp = 0; this.ry = this.y; this.fy = this.w.ride(x + Math.sin(yaw) * WB, z - Math.cos(yaw) * WB); this.hr0 = this.y; this.hf0 = this.fy; this.px = x + Math.sin(yaw) * WB; this.pz = z - Math.cos(yaw) * WB; this.surf = this.w.surface(x, z); this.prev = this.pose(); return this;
  }
  pose() { return { x: this.x, y: this.y, z: this.z, yaw: this.yaw, pitch: this.gp + this.pitch, lean: this.lean, steer: this.steer, crank: this.crank, wheel: this.wheel,
    jb: this.jb, jw: this.jw, jy: this.jy, jc: this.jc, jt: this.jt, wob: this.wob, slip: this.slip, sway: this.sw * Math.sin(this.crank), stand: this.stand, bob: this.work * Math.sin(this.breath), turn: this.kappa * this.v }; }
  /** Advance by real time; returns a pose blended between the last two steps, so motion stays smooth at any frame rate. */
  update(dt, inp) {
    this.acc = Math.min(this.acc + dt, .1); while (this.acc >= STEP) { this.prev = this.pose(); this.step(STEP, inp); this.acc -= STEP; }
    const a = this.prev, b = this.pose(), t = this.acc / STEP, o = {}; for (const k in b) o[k] = lerp(a[k], b[k], t); return o;
  }
  step(dt, inp) {
    const w = this.w, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = sn, dz = -cs, grounded = this.air <= 0;
    this.crash = Math.max(0, this.crash - dt); const alive = this.crash <= 0;
    // --- along the road
    const slope = this.slopeNow, [rough, crr] = FEEL[this.surf] ?? FEEL[0], v = this.v, cosS = 1 / Math.hypot(1, slope), sinS = slope * cosS;
    const pmax = inp.sprint ? 980 : 520, fmax = inp.sprint ? 330 : 250; // rider plus the share bike's motor, so that Lisbon's hills can be climbed
    let push = 0; if (alive && inp.pedal > 0) { push = Math.min(fmax, pmax / Math.max(v, 1.2)) * inp.pedal; const top = inp.sprint ? 12.5 : 8.6; if (v > top) push *= clamp(1 - (v - top) / 1.5, 0, 1); }
    if (inp.pedal < 0 && v < .6 && alive) push = -90; // walk it backwards
    this.power = push * v;
    let a = (push - (grounded ? MASS * G * sinS : 0) - .5 * 1.2 * .55 * v * Math.abs(v)) / MASS, brake = alive ? inp.brake : 1;
    if (inp.pedal < 0 && v > .6) brake = Math.max(brake, .8);
    // a foot on the ground: the bike never rolls backwards by itself, only while you hold the back key
    const foot = alive && inp.pedal >= 0 && (v < -.02 || (inp.pedal === 0 && v < .15 && sinS > 0)) ? 1 : 0;
    const hold = (grounded ? crr * G * cosS + foot * 7 + brake * 5.6 * (1 - .28 * (this.wet ?? 0)) : 0) + (this.surf === 8 ? 3 : 0); // friction can stop the bike but not push it back
    let nv = v + a * dt; const fr = hold * dt; nv = Math.abs(nv) <= fr && (brake > .05 || foot || Math.abs(a) < hold) ? 0 : nv - Math.sign(nv) * Math.min(fr, Math.abs(nv)); nv = clamp(nv, -1.3, 24);
    // --- steering: what the rider asks for is a lean; how tight that turns depends on speed
    const grip = this.surf === 4 || this.surf === 10 || this.surf === 5 ? 4.4 : 6.4, sp = Math.abs(v), kmax = Math.min(1 / 1.55, grip / Math.max(sp * sp, .1)); const target = (alive ? inp.steer : 0) * kmax * (1 - .3 * this.loose);
    if (grounded) this.kappa = damp(this.kappa, target, sp > 6 ? 5.2 : 7.5, dt); this.yaw += this.kappa * v * dt;
    this.steer = damp(this.steer, clamp(Math.atan(this.kappa * WB) + (sp < .4 ? inp.steer * .35 : 0), -.8, .8), 14, dt);
    this.lean = damp(this.lean, clamp(Math.atan(v * v * this.kappa / G) * 1.02, -.75, .75), 9, dt);
    // --- move, letting Rapier slide us along anything solid
    let mx = dx * nv * cosS * dt, mz = dz * nv * cosS * dt; const want = Math.hypot(mx, mz);
    if (this.kcc && want > 1e-6) {
      const c = WB * .5, up = .95 + RAD; this.col.setTranslation({ x: this.x + dx * c, y: this.y + up, z: this.z + dz * c }); this.kcc.computeColliderMovement(this.col, { x: mx, y: 0, z: mz }, undefined, undefined, (o) => o.handle !== this.col.handle && !(o.ghost));
      const m = this.kcc.computedMovement(), got = m.x * dx * Math.sign(nv) + m.z * dz * Math.sign(nv);
      this.pushed = got < want * .5 ? .3 : Math.max(0, (this.pushed ?? 0) - dt); // held up by something solid
      if (got < want * .985) { this.touch = this.kcc.computedCollision(0)?.collider?.handle; // scraped or bumped into something
        const lost = 1 - Math.max(0, got) / want, side = m.x * dz * -1 + m.z * dx; this.hit = Math.max(this.hit, lost * sp); if (lost > .55 && sp > 7) { this.crash = 1.1; nv = -nv * .18; } else nv *= 1 - lost * .85;
        if (Math.hypot(m.x, m.z) > want * .05 && lost < .9) this.yaw += Math.sign(side) * -1 * Math.min(.05, lost * .09) * (nv >= 0 ? 1 : -1); // nudge the bars along the wall
      }
      mx = m.x; mz = m.z;
    }
    this.v = nv; this.hit *= Math.exp(-6 * dt); const ox = this.x, oz = this.z; this.x += mx; this.z += mz; const moved = Math.hypot(this.x - ox, this.z - oz); this.dist += moved; this.wheel += nv * dt / .34;
    if (inp.pedal > 0 && alive) { this.cad = damp(this.cad, clamp(nv / (.34 * 2.3) * (1 - .38 * clamp(slope / .11, 0, 1)), 2.2, 9.4), 5, dt); /* a low, heavy tread uphill */ this.crank += this.cad * dt; } else this.cad = damp(this.cad, 0, 6, dt);
    // --- height under each wheel, softened by tyres and arms
    const s2 = Math.sin(this.yaw), c2 = Math.cos(this.yaw), fx = this.x + s2 * WB, fz = this.z - c2 * WB, hr = w.ride(this.x, this.z), hf = w.ride(fx, fz); this.surf = w.surface(this.x + s2 * .5, this.z - c2 * .5);
    const soft = 1 - Math.exp(-(10 + sp * 9) * dt), gy = hr; if (this.air > 0 || this.vy > 0) { this.vy -= G * dt; this.y += this.vy * dt; this.air += dt; if (this.y <= gy) { this.bump = Math.max(this.bump, Math.min(1, -this.vy * .16)); this.y = gy; this.vy = 0; this.air = 0; this.ry = gy; this.fy = hf; this.kick = 1.1 * this.bump; this.say('kerb', this.bump, 1); } else { this.ry = this.y; this.fy = Math.max(hf, this.fy + this.vy * dt); } }
    else { const oy = this.y; this.bump = Math.max(this.bump * Math.exp(-7 * dt), Math.min(1, Math.abs(hf - this.fy) * Math.min(sp, 8) * .5 * (Math.abs(hf - this.fy) > .05 ? 1 : 0))); this.ry += (hr - this.ry) * soft; this.fy += (hf - this.fy) * soft; this.y = this.ry; const rise = (this.y - oy) / dt; this.climb = damp(this.climb ?? 0, rise, 12, dt); if (hr < this.y - .28 && sp > 3) { this.air = dt; this.vy = clamp(this.climb, -3, 3.2); } }
    this.gp = damp(this.gp, Math.atan2(this.fy - this.ry, WB), 26, dt); this.slopeNow = damp(slope, w.slope(this.x + s2 * .5, this.z - c2 * .5, s2, -c2), 10, dt); this.rattle = rough * Math.min(1, sp / 5); this.road(dt, sp, moved, hf, hr, fx, fz); this.body(dt, inp, alive, slope, sp, brake);
    // --- wheelie: an upside-down pendulum about the rear axle; pull to lift, keep it near the balance point
    const bal = .86, th = this.pitch; let tq = 0; if (alive && inp.wheelie && sp > 1.4) tq = th < .1 ? 7.5 : 3.6 + inp.pedal * 1.1 - Math.max(0, th - .42) * 17; if (brake > .2) tq -= 9 * brake;
    if (th > 0 || tq > 0) { this.pitchV += (tq - 6.2 * Math.cos(th + (1.5708 - bal)) - 1.9 * this.pitchV) * dt; if (th <= 0 && this.pitchV < 0) this.pitchV = 0; this.pitch = th + this.pitchV * dt; if (this.pitch <= 0) { if (this.pitchV < -1) { this.bump = Math.max(this.bump, .5); this.kick = .8; this.say('kerb', .6); } this.pitch = 0; this.pitchV = 0; } if (this.pitch > 1.35) { this.crash = 1.2; this.pitchV = -2.2; this.pitch = 1.34; } }
    if (this.pitch > .14) { this.wheelieT += dt; this.wheelieD += moved; this.wheelieBest = Math.max(this.wheelieBest, this.wheelieD); } else if (this.pitch <= 0) { this.wheelieT = 0; this.wheelieD = 0; }
  }
  say(kind, a, wheel = 0) { if (this.ev.length < 24) this.ev.push([kind, a, wheel]); }
  /** What the wheels meet: stones, kerbs, lids, repairs, rails. It all follows from the place and the ground covered, never from chance, so it is the same at any frame rate.
      Leaves the shake in jb (handlebar, m), jw (its twist, rad), jy (frame, m), jc and jt (the little that reaches the head: m, rad) and what happened in ev: [kind, strength 0..1, wheel]. */
  road(dt, sp, moved, hf, hr, fx, fz) {
    const q = ROAD[this.surf] ?? CALC, d = this.dist, df = d + WB, R = this.air > 0 ? 0 : 1, F = this.pitch > .04 ? 0 : R, hard = Math.min(1, sp / 7), loud = sp < .05 ? 0 : (.3 + .7 * hard), soft = (L) => { const f = sp / L / 60; return 1 / (1 + f * f * f * f); }; // tyres swallow what comes too quickly
    const a1 = q[0] * soft(q[1]) * loud, a2 = q[2] * soft(q[3]) * loud, front = F * (uneven(df / q[1]) * a1 + uneven(df / q[3] + 77) * a2), rear = R * (uneven(d / q[1]) * a1 + uneven(d / q[3] + 77) * a2); let kb = 0, kc = 0;
    if (moved > 0 && moved < 1) {
      const n = Math.floor(df / q[4]); if (n !== this.stone) { this.stone = n; const h = h1(n + 5000); if (h < q[5] && F) { const a = (.35 + .65 * h1(n + 9000)) * q[6] * hard; kb += a * .75; kc += a * .03; this.say('stone', a); this.after.push([d + WB, 'stone', a * .8]); } }
      const lim = .045 + Math.abs(this.slopeNow) * moved * 1.6, uf = hf - this.hf0, ur = hr - this.hr0; if (F && Math.abs(uf) > lim) { const a = clamp(Math.abs(uf) / .13, 0, 1) * clamp(sp / 6, .15, 1); kb += a * 1.05; kc += a * .12; this.say('kerb', a); } if (R && Math.abs(ur) > lim) { const a = clamp(Math.abs(ur) / .13, 0, 1) * clamp(sp / 6, .15, 1); kb += a * .25; kc += a * .19; this.say('kerb', a * .9, 1); }
      if (F && (this.surf < 3 || this.surf === 11 || this.surf === 12 || this.surf === 14)) this.lids(fx, fz, sp); if (F) this.rails(fx, fz, sp);
      for (let i = this.after.length; i--;) if (d >= this.after[i][0]) { const [, k, a] = this.after[i]; this.after.splice(i, 1); this.say(k, a, 1); kc += a * (k === 'stone' ? .03 : .06); }
    } this.hf0 = hf; this.hr0 = hr; this.px = fx; this.pz = fz; kb += this.kick; kc += this.kick * .1; this.kick = 0;
    // handlebar on tyre and fork: 13 Hz, rings a little. Rider on saddle and arms: 4 Hz, well damped.
    this.vb += (-6700 * this.xb - 34 * this.vb) * dt - kb; this.xb = clamp(this.xb + this.vb * dt, -.014, .014); this.vc += (-680 * this.xc - 27 * this.vc) * dt - kc; this.xc = clamp(this.xc + this.vc * dt, -.006, .006);
    this.jb = front * 2.2 + this.xb * 1.3; this.jy = (front + rear) * .3 + this.xb * .2; this.jc = this.xc + (front + rear) * .2; this.jt = this.xc * .7 + (front - rear) * .5; this.jw = F * (uneven(df / q[3] + 191) * a2 + uneven(df / q[1] + 311) * a1) * 4 + this.xb * .8;
    // a slip on a rail: the front wheel goes a few centimetres sideways and comes back by itself; about a fifth of the turn stays
    if (this.slipT > 0) { const T = .5, y = (u) => Math.sin(Math.PI * u) ** 2, u0 = 1 - this.slipT / T; this.slipT = Math.max(0, this.slipT - dt); const u = 1 - this.slipT / T, A = .055 * this.slipK, w = Math.sin(6.2832 * u) * (1 - u * .6) * this.slipK * this.slipD; this.yaw += this.slipD * A * (y(u) - y(u0) + .2 * (u - u0)); this.slip = this.slipD * A * y(u); this.loose = this.slipK * y(u); this.wob = .055 * w; this.jw -= .17 * w; } else this.slip = this.loose = this.wob = 0;
    this.slipW = Math.max(0, this.slipW - dt);
  }
  /** Manhole lids and repaired rectangles, where the ground shader draws them. */
  lids(x, z, sp) {
    const i = Math.floor(x / 11), j = Math.floor(z / 11), c = i * 8192 + j, tar = this.surf === 1 || this.surf === 14, k = clamp(sp / 7, .1, 1); if (c !== this.cl) { this.cl = c; const m = spot(i, j, 55); this.lid = [(i + .5 + (m[1] - .5) * .7) * 11, (j + .5 + (m[2] - .5) * .7) * 11, m[0]]; }
    const L = this.lid, on = L[2] < (this.surf === 1 ? .2 : .11) && (x - L[0]) ** 2 + (z - L[1]) ** 2 < .137; if (on && !this.on_) { this.say('lid', k); this.kick = .26 * k; this.after.push([this.dist + WB, 'lid', k * .8]); } this.on_ = on; if (!tar) { this.in_ = false; return; }
    const u = Math.floor(x / 7), v = Math.floor(z / 7), e = u * 8192 + v; if (e !== this.cf) { this.cf = e; const r = spot(u, v, 3), t = spot(u, v, 8), a = Math.floor(r[2] * 4) * 1.5708 + (t[0] - .5) * .3; this.fix = t[1] < .12 ? [(u + .5 + (r[0] - .5) * .4) * 7, (v + .5 + (r[1] - .5) * .4) * 7, Math.cos(a), Math.sin(a), .6 + t[2] * 1.2, .5 + r[0] * .7] : null; }
    const f = this.fix; let in_ = false; if (f) { const X = x - f[0], Z = z - f[1]; in_ = Math.abs(f[2] * X + f[3] * Z) < f[4] && Math.abs(f[2] * Z - f[3] * X) < f[5]; } if (in_ !== this.in_) { this.say('patch', k * .7); this.kick = .15 * k; this.after.push([this.dist + WB, 'patch', k * .55]); } this.in_ = in_;
  }
  /** Tram rails, .9 m apart. Across them they tick; at a flat angle the front wheel slides along the steel for a moment. */
  rails(x, z, sp) {
    const G = (this.w.railGrid ??= railGrid(this.w.base?.trams)), l = G.get(cell(x, z)); if (!l) return; const sn = Math.sin(this.yaw), cs = -Math.cos(this.yaw);
    for (const [ax, az, dx, dz, L] of l) { const t = (x - ax) * dx + (z - az) * dz; if (t < 0 || t > L) continue; const o1 = (z - az) * dx - (x - ax) * dz, o0 = (this.pz - az) * dx - (this.px - ax) * dz; for (const g of [GAUGE, -GAUGE]) { if ((o0 - g) * (o1 - g) > 0 || o0 === o1 || this.dist - this.rl < .12) continue; const s = this.w.surface(x, z); if (s !== 1 && s !== 2 && s !== 14) continue; /* pavements lie over the rails */ this.rl = this.dist; // the same rail in two routes
      const cr = cs * dx - sn * dz, sin = Math.abs(cr), k = sp < 1.2 ? 0 : (1 - smooth(.14, .45, sin)) * clamp(sp / 4, .35, 1); if (k > .12 && this.slipW <= 0) { this.slipK = k; this.slipT = .5; this.slipW = 1.3; this.slipD = -Math.sign(cr) * (sn * dx + cs * dz >= 0 ? 1 : -1); this.say('slip', k); this.kick = .2 * k; } else { const a = clamp(sp / 7, .15, 1) * (.4 + .6 * sin); this.say('rail', a); this.kick = .24 * a; } this.after.push([this.dist + WB / Math.max(sin, .5), 'rail', clamp(sp / 7, .15, 1) * .6]); } }
  }
  /** How hard the rider works: sway, standing up, breath. Only for show and sound; it does not change the ride. */
  body(dt, inp, alive, slope, sp, brake) {
    const pd = (this.pd = inp.pedal > 0 && alive ? inp.pedal : 0), up = clamp((slope - .015) / .085, 0, 1); this.br = sp > .15 && alive ? brake : 0; this.stand = damp(this.stand, pd && inp.sprint && slope > .03 && sp < 9.5 && this.pitch < .05 ? 1 : 0, 4, dt); this.sw = damp(this.sw, pd ? up * .8 + this.stand * .3 : 0, 3, dt);
    const load = pd ? clamp((inp.sprint ? .5 : .16) + up * .62, 0, 1) : 0; this.work = damp(this.work, load, load > this.work ? .14 : .09, dt); const o = this.breath; this.breath += dt * 6.2832 * (.3 + .42 * this.work); if (this.work > .2) { if (Math.floor(o / 6.2832) !== Math.floor(this.breath / 6.2832)) this.say('in', this.work); else if (Math.floor((o + 3.3) / 6.2832) !== Math.floor((this.breath + 3.3) / 6.2832)) this.say('out', this.work); }
  }
}

/** Follows a point list with pure pursuit. Used by the autopilot, by the robot tester and by other cyclists' logic. */
export class Pilot {
  constructor(pts, { cruise = 6.2, side = 0 } = {}) { this.p = side ? shift(pts, side) : pts; this.i = 0; this.t = 0; this.cruise = cruise; this.done = pts.length < 2; this.inp = freshInput(); }
  /** Returns inputs for the bike. */
  drive(b) {
    const P = this.p, fx = b.x + Math.sin(b.yaw) * WB, fz = b.z - Math.cos(b.yaw) * WB; let best = Infinity, bi = this.i, bt = this.t;
    for (let k = this.i; k < Math.min(P.length - 1, this.i + 14); k++) { const [ax, az] = P[k], ex = P[k + 1][0] - ax, ez = P[k + 1][1] - az, l = ex * ex + ez * ez || 1e-6, t = clamp(((fx - ax) * ex + (fz - az) * ez) / l, 0, 1), d = Math.hypot(ax + ex * t - fx, az + ez * t - fz) + (k - this.i) * .25; if (d < best) { best = d; bi = k; bt = t; } }
    this.i = bi; this.t = bt; this.off = best; const look = (L) => { let k = bi, t = bt, left = L; for (;;) { const ex = P[k + 1][0] - P[k][0], ez = P[k + 1][1] - P[k][1], l = Math.hypot(ex, ez), r = l * (1 - t); if (r >= left) { t += left / l; return [P[k][0] + ex * t, P[k][1] + ez * t]; } left -= r; if (k + 2 >= P.length) return P[P.length - 1]; k++; t = 0; } };
    const end = P[P.length - 1]; if (Math.hypot(end[0] - fx, end[1] - fz) < 2.2) this.done = true;
    const curv = (q) => { const X = q[0] - b.x, Z = q[1] - b.z, s = Math.sin(b.yaw), c = Math.cos(b.yaw), fwd = X * s - Z * c, right = X * c + Z * s, d2 = fwd * fwd + right * right; return fwd < .2 ? Math.sign(right || 1) * .65 : 2 * right / Math.max(d2, .3); };
    // a sharp corner ahead: slow down for it and don't aim across it
    let dv = 99; for (let q = bi, run = Math.hypot(P[bi + 1][0] - P[bi][0], P[bi + 1][1] - P[bi][1]) * (1 - bt); q + 2 < P.length && run < 9; q++) { const ax = P[q + 1][0] - P[q][0], az = P[q + 1][1] - P[q][1], cx = P[q + 2][0] - P[q + 1][0], cz = P[q + 2][1] - P[q + 1][1], m = Math.hypot(cx, cz); if ((ax * cx + az * cz) / (Math.hypot(ax, az) * m || 1) < .5) { dv = run; break; } run += m; }
    const v = Math.abs(b.v), L_ = clamp(1.5 + v * .42, 1.7, 5.5), k = curv(look(dv < 9 ? Math.min(L_, dv + 1.7) : L_)), ahead = Math.max(Math.abs(curv(look(3 + v * .9))), Math.abs(k)), kmax = Math.min(1 / 1.55, 6.4 / Math.max(v * v, .1)), steep = Math.max(0, -b.slopeNow - .06) * 14;
    const goal = clamp(Math.min(this.cruise - steep, Math.sqrt(3.1 / Math.max(ahead, .02)), Math.sqrt(3.6 + 4.4 * Math.max(0, dv - .8))), 1.9, this.cruise), o = this.inp; o.steer = clamp(k / kmax, -1, 1); o.pedal = v < goal ? clamp((goal - v) * .9 + .25, 0, 1) : 0; o.brake = v > goal + .35 ? clamp((v - goal) * .35, 0, .9) : 0; o.sprint = b.slopeNow > .09 && v < 3 ? 1 : 0; o.wheelie = 0; return o;
  }
}
/** Same line moved to the right by d metres. */
export function shift(p, d) { return p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z) || 1; return [q[0] - (z / l) * d, q[1] + (x / l) * d]; }); }
