// The sights book. Every well-known place is a tile, blue and white like an azulejo until you have been there, then in colour.
// A photo you take of a place becomes its tile. What was found and the small photos stay on this device.
import * as THREE from 'three'; import { PL } from './place.js'; import { LANDMARKS, SAY } from './models/here.js'; import { clamp } from './util.js';
/** The line that goes with a sight. The well-known buildings bring their own (SAY). */
const LINES = PL.id ? SAY : { arco: 'The triumphal arch closed the rebuilt Baixa in 1875', jose: 'The king who lost the city in the 1755 earthquake', justa: 'An iron lift from 1902, up to Largo do Carmo', se: 'The cathedral has stood here since 1147', castelo: 'Moorish walls with eleven towers', panteao: 'Begun in 1682, finished in 1966', svf: 'The monastery church above Alfama', carmo: 'Roofless since the 1755 earthquake', chafariz: 'The aqueduct fed this fountain, and water sellers filled their barrels here', pedro: 'Pedro IV looks down on the wave paving', marques: 'The minister who rebuilt Lisbon', obelisco: 'For the end of Spanish rule in 1640', ...SAY };
/** How close counts as having been there, in metres. Large or set back from the street: more. The castle: at its gate, not from the streets below. */
const NEAR = { castelo: 75, cordoaria: 100, fonte: 95, torre: 85, albuquerque: 75, champalimaud: 75, tejo: 70, padrao: 70 };
const el = (tag, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }, touch = matchMedia('(pointer: coarse)').matches;
const far = (m) => (m > 950 ? `${(m / 1000).toFixed(1)} km` : `${Math.max(10, Math.round(m / 10) * 10)} m`), V = new THREE.Vector3();
export class Sights {
  /** o: { world, S, hud, sound, bike, goal(sight), standing(id) }. S.sights is the set of found ids, kept by main.js through keep(). */
  constructor(o) {
    Object.assign(this, o); this.news = []; this.album = {}; try { this.album = JSON.parse(localStorage.getItem('album' + PL.key) ?? '{}') ?? {}; } catch { /* private mode */ }
    const size = (l) => clamp(l.r ?? Math.max(4, ...l.colliders.map((c) => Math.hypot(c.x, c.z) + Math.max(c.hx, c.hz))), 4, 70);
    this.list = LANDMARKS.filter((l) => LINES[l.id] && !l.far && this.standing(l.id)).map((l) => ({ id: l.id, name: l.name, line: LINES[l.id], x: l.at.x, z: l.at.z, mx: l.at.x + (l.mid?.[0] ?? 0), mz: l.at.z + (l.mid?.[1] ?? 0), r: NEAR[l.id] ?? 62, size: size(l), sight: true }));
    this.by = Object.fromEntries(this.list.map((s) => [s.id, s])); this.S.places = this.list; this.S.nSights = this.list.length;
    this.box = el('div'); this.box.id = 'book'; this.box.hidden = true; document.body.append(this.box); this.box.onclick = (e) => { if (e.target === this.box) this.hide(); };
  }
  has(id) { return this.S.sights.has(id); }
  /** How many of the sights that stand here are found (an older visit may have left other ids). */
  get count() { let n = 0; for (const s of this.list) if (this.has(s.id)) n++; return n; }
  get paused() { return !this.box.hidden; }
  dist(s) { return Math.hypot(s.x - this.bike.x, s.z - this.bike.z); }
  find(s) { if (this.has(s.id)) return; this.S.sights.add(s.id); this.keep(); const n = this.count, all = n === this.list.length; this.news.push([s.name, s.line, all ? `All ${n} sights found. ${PL.all}` : `Sight ${n} of ${this.list.length}${n < 3 ? (touch ? '. Tap Sights to see them all' : '. L opens the book') : ''}`]); }
  /** Once a frame while riding, not during a race. Several at one square are found together and told one after the other. */
  step() {
    const G = this.S.goal; for (const s of this.list) { if (this.has(s.id) && G !== s) continue; if (this.dist(s) < s.r) { this.find(s); if (G === s) this.arrived(); } }
    if (this.news.length && performance.now() > (this.hud.until ?? 0)) { const [big, line, note] = this.news.shift(); this.hud.toast(big, line, clamp(3 + line.length * .035, 4.4, 7), note); this.sound.chime(); }
  }
  arrived() { this.S.goal = null; if (!this.S.auto) this.S.route = null; }
  /** Shows the way to a sight. */
  guide(s) { this.hide(); this.goal(s); this.hud.toast(s.name, `${far(this.way(s))} to ride, follow the blue line`); }
  /** Which sight is in this picture: in the frame, near enough and not behind a house. The camera has the shape of the picture. */
  inView(cam) {
    const w = this.world, c = cam.position; let best = null, b = 1e9; for (const s of this.list) { const D = Math.hypot(s.mx - c.x, s.mz - c.z); if (D > Math.max(150, s.size * 2.4)) continue; V.set(s.mx, w.height(s.mx, s.mz) + 7, s.mz).project(cam); if (V.z > 1 || Math.abs(V.x) > .9 || Math.abs(V.y) > 1.5) continue;
      let open = true; for (let q = 3; q < D - s.size - 2 && open; q += 2) if (w.surface(c.x + (s.mx - c.x) * q / D, c.z + (s.mz - c.z) * q / D) === 255) open = false; const v = Math.abs(V.x) + D / 160; if (open && v < b) { b = v; best = s; } } return best;
  }
  /** A photo of a sight: its tile from now on. thumb: small picture as a data address. */
  photo(s, thumb) { this.find(s); delete this.album[s.id]; this.album[s.id] = thumb; try { localStorage.setItem('album' + PL.key, JSON.stringify(this.album)); } catch { /* full or private: it stays until the page is closed */ } }
  toggle() { this.paused ? this.hide() : this.open(); }
  hide() { if (!this.paused) return; this.box.hidden = true; this.box.innerHTML = ''; document.activeElement?.blur?.(); }
  tile(s) {
    const got = this.has(s.id), b = el('button', got ? 'sight got' : 'sight'), f = el('span', 'pic'), i = el('img'), mine = this.album[s.id]; i.loading = 'lazy'; i.alt = ''; i.width = 360; i.height = 240; i.src = mine ?? `${PL.dir}sights/${s.id}.webp`; f.append(i); if (mine) f.append(el('em', '', 'Your photo'));
    b.append(f, el('b', '', s.name), el('span', 'say', got ? s.line : `${this.S.area(s.x, s.z)}, ${far(s.way)}`)); b.setAttribute('aria-label', `${s.name}. ${got ? `Found. ${s.line}` : 'Not found yet'}. Ride there`); b.onclick = () => this.guide(s); return b;
  }
  open() {
    for (const s of this.list) s.way = this.way(s); // by road, not as the crow flies
    const n = this.count, N = this.list.length, got = this.list.filter((s) => this.has(s.id)), todo = this.list.filter((s) => !this.has(s.id)).sort((a, b) => a.way - b.way), next = todo[0], order = [...this.S.sights]; got.sort((a, b) => order.indexOf(b.id) - order.indexOf(a.id));
    const p = el('div', 'page'), h = el('header'), t = el('div'), x = el('button', 'shut', 'Close'); p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Sights'); t.append(el('h2', '', PL.id ? `Sights of ${PL.name}` : 'Sights of the centre'), el('p', '', n === N ? `All ${N} found. ${PL.all}.` : `${n} of ${N} found. Ride up to one, or take a photo of it, and its tile turns to colour.`)); x.onclick = () => this.hide(); h.append(t); p.append(x, h);
    if (next) { const go = el('button', 'go', `Show me the way to the nearest: ${next.name}, ${far(next.way)}`); go.onclick = () => this.guide(next); p.append(go); }
    for (const [title, l] of [[todo.length ? 'Found' : '', got], [got.length ? 'Still to find, nearest first' : '', todo]]) if (l.length) { if (title) p.append(el('h3', '', title)); const g = el('div', 'tiles'); g.append(...l.map((s) => this.tile(s))); p.append(g); }
    this.box.innerHTML = ''; this.box.append(p); this.box.hidden = false; this.box.scrollTop = 0; (p.querySelector('.go') ?? x).focus({ preventScroll: true });
  }
}
