// Partículas esculpidas, ondas e raios. Tudo avança por passo fixo, então a linha do tempo repete o mesmo resultado.
import { T } from './look.js';
const { sin, cos, PI, sqrt } = Math;
function forma(pts, prof = .03, dobra = true) { const s = new T.Shape(); if (dobra) { s.moveTo(...pts[0]); s.splineThru([...pts.slice(1), pts[0]].map(p => new T.Vector2(...p))); } else pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const g = new T.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 2, curveSegments: 8 }); g.center(); return g; }
const estrela = (n, R, r) => Array.from({ length: n * 2 }, (_, i) => { const a = PI / 2 + i * PI / n, q = i % 2 ? r : R; return [q * cos(a), q * sin(a)]; });
const FORMAS = {
  star: () => forma(estrela(5, .13, .062), .03, false), bolt: () => forma([[-.01, .15], [.07, .15], [.03, .03], [.085, .03], [-.05, -.16], [-.01, -.02], [-.07, -.02]], .03, false), petal: () => forma([[0, -.1], [.065, .01], [.03, .1], [0, .08], [-.03, .1], [-.065, .01]], .012), leaf: () => forma([[0, -.13], [.055, 0], [0, .14], [-.055, 0]], .012),
  flame: () => forma([[0, -.12], [.075, -.04], [.05, .05], [.01, .15], [-.02, .05], [-.07, -.03]], .04), drop: () => { const g = new T.SphereGeometry(.07, 12, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) { const k = 1 - y / .07 * .75; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, y * 1.9); } } g.computeVertexNormals(); return g; },
  gem: () => new T.OctahedronGeometry(.09).scale(.75, 1.15, .75), shard: () => new T.TetrahedronGeometry(.1).scale(.6, 1.3, .6), note: () => forma([[-.07, -.09], [-.02, -.12], [.03, -.08], [.03, .06], [.1, .02], [.09, .08], [.01, .14], [.0, -.04], [-.05, -.04]], .03, false), gear: () => forma(Array.from({ length: 32 }, (_, i) => { const a = i / 32 * 2 * PI, q = i % 4 < 2 ? .12 : .088; return [q * cos(a), q * sin(a)]; }), .03, false),
  flake: () => forma(estrela(6, .13, .03), .012, false), heart: () => forma([[0, -.11], [.1, .0], [.075, .085], [0, .05], [-.075, .085], [-.1, 0]], .035), bubble: () => new T.SphereGeometry(.07, 14, 10), goo: () => new T.SphereGeometry(.075, 12, 9).scale(1, .8, 1), dust: () => new T.IcosahedronGeometry(.1, 1), ring: () => new T.TorusGeometry(.085, .022, 8, 18), pixel: () => new T.BoxGeometry(.09, .09, .09),
  paper: () => new T.BoxGeometry(.12, .15, .008), card: () => forma([[-.07, -.1], [.07, -.1], [.07, .1], [-.07, .1]], .006, false), bat: () => forma([[0, .03], [.06, .06], [.16, .05], [.1, -.03], [.05, -.015], [0, -.06], [-.05, -.015], [-.1, -.03], [-.16, .05], [-.06, .06]], .015, false), sprinkle: () => new T.CapsuleGeometry(.018, .07, 4, 8), ribbon: () => new T.TorusGeometry(.09, .016, 6, 12, 3.6), ember: () => new T.OctahedronGeometry(.05), spark: () => new T.OctahedronGeometry(.07).scale(.35, 1.6, .35),
  soul: () => forma([[0, .11], [.07, .05], [.06, -.06], [.09, -.13], [.0, -.09], [-.07, -.13], [-.06, -.05], [-.07, .05]], .03), ankh: () => new T.TorusGeometry(.06, .02, 6, 14), club: () => new T.IcosahedronGeometry(.07, 1), scrib: () => new T.TorusKnotGeometry(.06, .01, 40, 5),
};
FORMAS.block = FORMAS.pixel; FORMAS.pip = FORMAS.pixel; FORMAS.film = FORMAS.paper;
const N = 110, zero = new T.Matrix4().makeScale(0, 0, 0);
export class Efeitos {
  constructor(cena) { this.g = new T.Group(); cena.add(this.g); this.lotes = {}; this.ondas = []; this.sem = 1; this.geoOnda = new T.TorusGeometry(1, .045, 8, 48); this.geoRaio = new T.CylinderGeometry(1, 1, 1, 10, 1, true).rotateX(PI / 2); this.escala = 1; }
  r() { this.sem = (this.sem * 16807) % 2147483647; return this.sem / 2147483647; }
  lote(f) {
    if (!FORMAS[f]) f = 'star'; let l = this.lotes[f]; if (l) return l;
    const mt = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .42, metalness: .05 });
    mt.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.55;'); };
    const m = new T.InstancedMesh(FORMAS[f](), mt, N); m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); for (let i = 0; i < N; i++) { m.setMatrixAt(i, zero); m.setColorAt(i, new T.Color('#fff')); } this.g.add(m); return this.lotes[f] = { m, p: Array(N).fill(null), i: 0, vivo: false };
  }
  // o: n, vel, vida, tam, grav, dir, abre (0 a 1), raio
  jato(pos, f, cores, o = {}) {
    const l = this.lote(f), n = o.n ?? 22, dir = o.dir || new T.Vector3(0, 1, 0), c = new T.Color(); l.vivo = true;
    for (let k = 0; k < n; k++) {
      const z = this.r() * 2 - 1, a = this.r() * 2 * PI, q = sqrt(1 - z * z), v = new T.Vector3(q * cos(a), z, q * sin(a)); v.lerp(dir, 1 - (o.abre ?? 1)).normalize(); const p = pos.clone().addScaledVector(v, (o.raio ?? .08) * this.escala); v.multiplyScalar((o.vel ?? 2.6) * (.45 + .75 * this.r()) * this.escala);
      l.p[l.i] = { p, v, t: 0, d: (o.vida ?? .95) * (.7 + .6 * this.r()), s: (o.tam ?? 1) * (.7 + .7 * this.r()) * this.escala, g: (o.grav ?? 4) * this.escala, w: new T.Vector3(this.r() * 9 - 4.5, this.r() * 9 - 4.5, this.r() * 9 - 4.5), e: new T.Euler(this.r() * 6, this.r() * 6, this.r() * 6), ar: o.ar ?? 1.6 };
      l.m.setColorAt(l.i, c.set(cores[k % cores.length])); l.i = (l.i + 1) % N;
    } l.m.instanceColor.needsUpdate = true;
  }
  onda(pos, cor, o = {}) { const m = new T.Mesh(this.geoOnda, new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: .9, depthWrite: false })); m.position.copy(pos); if (o.chao !== false) m.rotation.x = PI / 2; else if (o.yaw) m.rotation.y = o.yaw; this.g.add(m); this.ondas.push({ m, t: 0, d: o.vida ?? .55, a: (o.de ?? .2) * this.escala, b: (o.ate ?? 1.8) * this.escala, tipo: 'onda' }); }
  raio(a, b, cor, o = {}) { const m = new T.Mesh(this.geoRaio, new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: .95, depthWrite: false, side: T.DoubleSide })); m.position.copy(a).lerp(b, .5); m.lookAt(b); this.g.add(m); this.ondas.push({ m, t: 0, d: o.vida ?? .4, l: a.distanceTo(b), r: (o.r ?? .07) * this.escala, tipo: 'raio' }); }
  passo(dt) {
    const M = new T.Matrix4(), q = new T.Quaternion(), s = new T.Vector3();
    for (const f in this.lotes) { const l = this.lotes[f]; if (!l.vivo) continue; let vivo = false; for (let i = 0; i < N; i++) { const x = l.p[i]; if (!x) continue; x.t += dt; if (x.t > x.d) { l.p[i] = null; l.m.setMatrixAt(i, zero); continue; } vivo = true; x.v.y -= x.g * dt; x.v.multiplyScalar(1 - Math.min(.9, x.ar * dt)); x.p.addScaledVector(x.v, dt); if (x.p.y < .04 * this.escala && x.v.y < 0) { x.p.y = .04 * this.escala; x.v.y *= -.35; } x.e.x += x.w.x * dt; x.e.y += x.w.y * dt; x.e.z += x.w.z * dt; const u = x.t / x.d, k = x.s * Math.min(1, x.t * 14) * (1 - u ** 3); l.m.setMatrixAt(i, M.compose(x.p, q.setFromEuler(x.e), s.set(k, k, k))); } l.m.instanceMatrix.needsUpdate = true; l.vivo = vivo; }
    this.ondas = this.ondas.filter(o => { o.t += dt; const u = o.t / o.d; if (u >= 1) { this.g.remove(o.m); o.m.material.dispose(); return false; } if (o.tipo === 'onda') { const k = o.a + (o.b - o.a) * (1 - (1 - u) ** 3); o.m.scale.set(k, k, k); } else { const k = o.r * (1 - u) * (1 + .3 * sin(o.t * 60)); o.m.scale.set(k, k, o.l); } o.m.material.opacity = 1 - u * u; return true; });
  }
  limpar(sem = 7) { this.sem = sem; for (const f in this.lotes) { const l = this.lotes[f]; l.p.fill(null); l.i = 0; l.vivo = false; for (let i = 0; i < N; i++) l.m.setMatrixAt(i, zero); l.m.instanceMatrix.needsUpdate = true; } for (const o of this.ondas) { this.g.remove(o.m); o.m.material.dispose(); } this.ondas = []; }
}
