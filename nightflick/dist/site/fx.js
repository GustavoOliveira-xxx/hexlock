// Partículas esculpidas, ondas e raios. Tudo avança por passo fixo, então a linha do tempo repete o mesmo resultado.
import { T } from './look.js';
const { sin, cos, PI, sqrt } = Math;
function forma(pts, prof = .03, dobra = true) { const s = new T.Shape(); if (dobra) { s.moveTo(...pts[0]); s.splineThru([...pts.slice(1), pts[0]].map(p => new T.Vector2(...p))); } else pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const g = new T.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 1, curveSegments: 4 }); g.center(); return g; }
const estrela = (n, R, r) => Array.from({ length: n * 2 }, (_, i) => { const a = PI / 2 + i * PI / n, q = i % 2 ? r : R; return [q * cos(a), q * sin(a)]; });
export const FORMAS = {
  star: () => forma(estrela(5, .13, .062), .03, false), bolt: () => forma([[-.01, .15], [.07, .15], [.03, .03], [.085, .03], [-.05, -.16], [-.01, -.02], [-.07, -.02]], .03, false), petal: () => forma([[0, -.1], [.065, .01], [.03, .1], [0, .08], [-.03, .1], [-.065, .01]], .012), leaf: () => forma([[0, -.13], [.055, 0], [0, .14], [-.055, 0]], .012),
  flame: () => forma([[0, -.12], [.075, -.04], [.05, .05], [.01, .15], [-.02, .05], [-.07, -.03]], .04), drop: () => { const g = new T.SphereGeometry(.07, 9, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) { const k = 1 - y / .07 * .75; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, y * 1.9); } } g.computeVertexNormals(); return g; },
  gem: () => new T.OctahedronGeometry(.09).scale(.75, 1.15, .75), shard: () => new T.TetrahedronGeometry(.1).scale(.6, 1.3, .6), note: () => forma([[-.07, -.09], [-.02, -.12], [.03, -.08], [.03, .06], [.1, .02], [.09, .08], [.01, .14], [.0, -.04], [-.05, -.04]], .03, false), gear: () => forma(Array.from({ length: 32 }, (_, i) => { const a = i / 32 * 2 * PI, q = i % 4 < 2 ? .12 : .088; return [q * cos(a), q * sin(a)]; }), .03, false),
  flake: () => forma(estrela(6, .13, .03), .012, false), heart: () => forma([[0, -.11], [.1, .0], [.075, .085], [0, .05], [-.075, .085], [-.1, 0]], .035), bubble: () => new T.SphereGeometry(.07, 10, 8), goo: () => new T.SphereGeometry(.075, 9, 7).scale(1, .8, 1), dust: () => new T.IcosahedronGeometry(.1, 1), ring: () => new T.TorusGeometry(.085, .022, 8, 18), pixel: () => new T.BoxGeometry(.09, .09, .09),
  paper: () => new T.BoxGeometry(.12, .15, .008), card: () => forma([[-.07, -.1], [.07, -.1], [.07, .1], [-.07, .1]], .006, false), bat: () => forma([[0, .03], [.06, .06], [.16, .05], [.1, -.03], [.05, -.015], [0, -.06], [-.05, -.015], [-.1, -.03], [-.16, .05], [-.06, .06]], .015, false), sprinkle: () => new T.CapsuleGeometry(.018, .07, 4, 8), ribbon: () => new T.TorusGeometry(.09, .016, 6, 12, 3.6), ember: () => new T.OctahedronGeometry(.05), spark: () => new T.OctahedronGeometry(.07).scale(.35, 1.6, .35),
  soul: () => forma([[0, .11], [.07, .05], [.06, -.06], [.09, -.13], [.0, -.09], [-.07, -.13], [-.06, -.05], [-.07, .05]], .03), ankh: () => new T.TorusGeometry(.06, .02, 6, 14), club: () => new T.IcosahedronGeometry(.07, 1), scrib: () => new T.TorusKnotGeometry(.06, .01, 28, 4),
};
Object.assign(FORMAS, {
  bola: () => new T.SphereGeometry(.085, 12, 9), snow: () => new T.IcosahedronGeometry(.07, 1), rock: () => new T.DodecahedronGeometry(.1, 0),
  coin: () => new T.CylinderGeometry(.08, .08, .022, 20).rotateX(PI / 2), moon: () => forma([[.03, .13], [-.06, .1], [-.11, 0], [-.06, -.1], [.03, -.13], [-.02, -.06], [-.035, 0], [-.02, .06]], .025), feather: () => forma([[0, -.17], [.03, -.08], [.055, .03], [.02, .16], [-.03, .1], [-.045, 0], [-.025, -.09]], .008), clover: () => forma(Array.from({ length: 36 }, (_, i) => { const a = i / 36 * 2 * PI, q = .055 + .06 * Math.abs(cos(a * 1.5 - PI * .75)); return [q * cos(a), q * sin(a)]; }), .025), film: () => { const s = new T.Shape(); s.moveTo(-.085, -.11); s.lineTo(.085, -.11); s.lineTo(.085, .11); s.lineTo(-.085, .11); for (const x of [-.065, .065]) for (let i = -2; i < 3; i++) { const h = new T.Path(); h.absarc(x, i * .042, .011, 0, 2 * PI, true); s.holes.push(h); } const h = new T.Path(); h.moveTo(-.042, -.075); h.lineTo(-.042, .075); h.lineTo(.042, .075); h.lineTo(.042, -.075); s.holes.push(h); const g = new T.ExtrudeGeometry(s, { depth: .008, bevelEnabled: false, curveSegments: 5 }); g.center(); return g; },
  eye: () => forma([[-.13, 0], [-.05, .06], [.05, .06], [.13, 0], [.05, -.06], [-.05, -.06]], .02), smoke: () => new T.IcosahedronGeometry(.12, 1), cross: () => forma([[-.03, .11], [.03, .11], [.03, .03], [.11, .03], [.11, -.03], [.03, -.03], [.03, -.11], [-.03, -.11], [-.03, -.03], [-.11, -.03], [-.11, .03], [-.03, .03]], .025, false),
});
// partículas das Secret CK: finas e pequenas, para o personagem continuar legível
Object.assign(FORMAS, {
  brilho: () => forma(estrela(4, .1, .014), .008, false), raio: () => new T.OctahedronGeometry(.05).scale(.28, 2.1, .28), runa: () => { const a = new T.TorusGeometry(.05, .009, 4, 6), b = new T.BoxGeometry(.012, .1, .012); return junta([a, b]); },
  bit: () => new T.BoxGeometry(.055, .055, .055), no: () => junta([new T.SphereGeometry(.026, 8, 6), new T.TorusGeometry(.055, .007, 4, 14)]), fitinha: () => new T.BoxGeometry(.035, .1, .006), gota2: () => new T.SphereGeometry(.045, 8, 6).scale(.7, 1.35, .7),
});
function junta(l) { const P = [], N = [], I = []; for (let g of l) { if (g.index) g = g.toNonIndexed(); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); return g; }
FORMAS.block = FORMAS.pixel; FORMAS.pip = FORMAS.pixel;
const N = 150, zero = new T.Matrix4().makeScale(0, 0, 0);
export class Efeitos {
  constructor(cena) { this.g = new T.Group(); cena.add(this.g); this.lotes = {}; this.ondas = []; this.sem = 1; this.geoOnda = new T.TorusGeometry(1, .045, 8, 48); this.geoRaio = new T.CylinderGeometry(1, 1, 1, 10, 1, true).rotateX(PI / 2); this.escala = 1; this.fitas = []; this.fontes = []; this.treme = 0; }
  r() { this.sem = (this.sem * 16807) % 2147483647; return this.sem / 2147483647; }
  lote(f) {
    if (!FORMAS[f]) f = 'star'; let l = this.lotes[f]; if (l) return l;
    const mt = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .42, metalness: .05 });
    mt.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.55;'); };
    const m = new T.InstancedMesh(FORMAS[f](), mt, N); m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); for (let i = 0; i < N; i++) { m.setMatrixAt(i, zero); m.setColorAt(i, new T.Color('#fff')); } m.count = 0; m.visible = false; this.g.add(m); return this.lotes[f] = { m, p: Array(N).fill(null), i: 0, vivo: false };
  }
  // o: n, vel, vida, tam, grav, dir, abre (0 a 1), raio
  jato(pos, f, cores, o = {}) {
    const l = this.lote(f), n = o.n ?? 22, dir = o.dir || new T.Vector3(0, 1, 0); l.vivo = true;
    for (let k = 0; k < n; k++) {
      const z = this.r() * 2 - 1, a = this.r() * 2 * PI, q = sqrt(1 - z * z), v = new T.Vector3(q * cos(a), z, q * sin(a)); v.lerp(dir, 1 - (o.abre ?? 1)).normalize(); const p = pos.clone().addScaledVector(v, (o.raio ?? .08) * this.escala); v.multiplyScalar((o.vel ?? 2.6) * (.45 + .75 * this.r()) * this.escala);
      l.p[l.i] = { p, v, t: 0, d: (o.vida ?? .95) * (.7 + .6 * this.r()), s: (o.tam ?? 1) * (.7 + .7 * this.r()) * this.escala, g: (o.grav ?? 4) * this.escala, w: new T.Vector3(this.r() * 9 - 4.5, this.r() * 9 - 4.5, this.r() * 9 - 4.5), e: new T.Euler(this.r() * 6, this.r() * 6, this.r() * 6), ar: o.ar ?? 1.6, gira: o.gira || 0, cen: o.cen || null, alvo: o.alvo || null };
      l.p[l.i].c = new T.Color(cores[k % cores.length]); l.i = (l.i + 1) % N;
    }
  }
  onda(pos, cor, o = {}) { const m = new T.Mesh(this.geoOnda, new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: .9, depthWrite: false })); m.position.copy(pos); if (o.chao !== false) m.rotation.x = PI / 2; else if (o.yaw) m.rotation.y = o.yaw; this.g.add(m); this.ondas.push({ m, t: 0, d: o.vida ?? .55, a: (o.de ?? .2) * this.escala, b: (o.ate ?? 1.8) * this.escala, tipo: 'onda' }); }
  raio(a, b, cor, o = {}) { const m = new T.Mesh(this.geoRaio, new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: .95, depthWrite: false, side: T.DoubleSide })); m.position.copy(a).lerp(b, .5); m.lookAt(b); this.g.add(m); this.ondas.push({ m, t: 0, d: o.vida ?? .4, l: a.distanceTo(b), r: (o.r ?? .07) * this.escala, tipo: 'raio' }); }
  // clarão em cruz que abre e some
  clarao(pos, cor, tam = 1) { for (const [a, b, z] of [[1, .13, 0], [.13, 1, 0], [.5, .09, PI / 4], [.5, .09, -PI / 4]]) { const m = new T.Mesh(this.geoCl ||= new T.OctahedronGeometry(.5), new T.MeshBasicMaterial({ color: z ? cor : '#fffaf0', transparent: true, opacity: 1, depthWrite: false })); m.position.copy(pos); m.rotation.z = z; this.g.add(m); this.ondas.push({ m, t: 0, d: .34, a, b, k: tam * 1.5 * this.escala, tipo: 'clarao' }); } }
  // fita luminosa que segue uma ponta em movimento; pega() devolve dois pontos do mundo (borda de dentro e de fora)
  fita(pega, dur, cor, cor2) { const n = 20, g = new T.BufferGeometry(), P = new Float32Array(n * 6), C = new Float32Array(n * 8), I = []; for (let i = 0; i < n - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('color', new T.BufferAttribute(C, 4)); g.setIndex(I); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide })); m.frustumCulled = false; this.g.add(m); this.fitas.push({ m, n, pega, t: 0, dur, h: [], a: new T.Color(cor), b: new T.Color(cor2 || cor) }); }
  // fonte contínua: chama f(t) n vezes por segundo durante d segundos
  fonte(d, n, f) { this.fontes.push({ t: 0, d, p: 1 / n, prox: 0, f }); }
  passo(dt) {
    this.treme = Math.max(0, this.treme - dt * .28);
    this.fontes = this.fontes.filter(o => { while (o.prox <= o.t && o.prox < o.d) { o.f(o.prox / o.d); o.prox += o.p; } o.t += dt; return o.t < o.d; });
    this.fitas = this.fitas.filter(o => { o.t += dt; if (o.t < o.dur) { const q = o.pega(); if (q) o.h.unshift(q); } else o.h.pop(); if (o.h.length > o.n) o.h.length = o.n; if (o.t > o.dur && o.h.length < 2) { this.g.remove(o.m); o.m.geometry.dispose(); o.m.material.dispose(); return false; } const P = o.m.geometry.attributes.position, C = o.m.geometry.attributes.color, L = o.h.length; if (!L) return true; for (let i = 0; i < o.n; i++) { const q = o.h[Math.min(i, L - 1)], u = Math.min(1, i / Math.max(1, L - 1)), w = 1 - u * u; const m = q[0].clone().lerp(q[1], .5); P.setXYZ(i * 2, m.x + (q[0].x - m.x) * w, m.y + (q[0].y - m.y) * w, m.z + (q[0].z - m.z) * w); P.setXYZ(i * 2 + 1, m.x + (q[1].x - m.x) * w, m.y + (q[1].y - m.y) * w, m.z + (q[1].z - m.z) * w); const al = (1 - u) ** 1.4; C.setXYZW(i * 2, o.b.r, o.b.g, o.b.b, al * .25); C.setXYZW(i * 2 + 1, o.a.r, o.a.g, o.a.b, al * .85); } P.needsUpdate = true; C.needsUpdate = true; return true; });
    const M = new T.Matrix4(), q = new T.Quaternion(), s = new T.Vector3();
    for (const f in this.lotes) { const l = this.lotes[f]; if (!l.vivo) continue; let vivo = 0; for (let i = 0; i < N; i++) { const x = l.p[i]; if (!x) continue; x.t += dt; if (x.t > x.d) { l.p[i] = null; continue; } l.m.setColorAt(vivo, x.c); const j = vivo++; if (x.cen && x.gira) { const c = cos(x.gira * dt), z = sin(x.gira * dt), a = x.p.x - x.cen.x, b = x.p.z - x.cen.z; x.p.x = x.cen.x + a * c + b * z; x.p.z = x.cen.z - a * z + b * c; } if (x.alvo) { const k = Math.min(1, dt * (2 + 16 * (x.t / x.d) ** 2)); x.p.lerp(x.alvo.isVector3 ? x.alvo : x.alvo(), k); } x.v.y -= x.g * dt; x.v.multiplyScalar(1 - Math.min(.9, x.ar * dt)); x.p.addScaledVector(x.v, dt); if (x.p.y < .04 * this.escala && x.v.y < 0) { x.p.y = .04 * this.escala; x.v.y *= -.35; } x.e.x += x.w.x * dt; x.e.y += x.w.y * dt; x.e.z += x.w.z * dt; const u = x.t / x.d, k = x.s * Math.min(1, x.t * 14) * (1 - u ** 3); l.m.setMatrixAt(j, M.compose(x.p, q.setFromEuler(x.e), s.set(k, k, k))); } l.m.count = vivo; l.m.visible = vivo > 0; if (vivo) { l.m.instanceMatrix.needsUpdate = true; l.m.instanceColor.needsUpdate = true; } l.vivo = vivo > 0; }
    this.ondas = this.ondas.filter(o => { o.t += dt; const u = o.t / o.d; if (u >= 1) { this.g.remove(o.m); o.m.material.dispose(); return false; } if (o.tipo === 'onda') { const k = o.a + (o.b - o.a) * (1 - (1 - u) ** 3); o.m.scale.set(k, k, k); } else if (o.tipo === 'clarao') { const k = o.k * (u < .25 ? u * 4 : 1 - (u - .25) / .75); o.m.scale.set(Math.max(.001, o.a * k), Math.max(.001, o.b * k), Math.max(.001, .1 * k)); } else { const k = o.r * (1 - u) * (1 + .3 * sin(o.t * 60)); o.m.scale.set(k, k, o.l); } o.m.material.opacity = 1 - u * u; return true; });
  }
  limpar(sem = 7) { this.sem = sem; for (const f in this.lotes) { const l = this.lotes[f]; l.p.fill(null); l.i = 0; l.vivo = false; l.m.count = 0; l.m.visible = false; } for (const o of this.ondas) { this.g.remove(o.m); o.m.material.dispose(); } this.ondas = []; for (const o of this.fitas) { this.g.remove(o.m); o.m.geometry.dispose(); o.m.material.dispose(); } this.fitas = []; this.fontes = []; this.treme = 0; }
}

// ---------- eventos das partituras: "*tipo:onde:quanto:forma"
// onde: i item, I ponta do item, p poder, l e r mãos, c peito, h cabeça, b chão, a acima da cabeça, f à frente
const _v = () => new T.Vector3();
export function onde(a, w, raiz) {
  const b = a.b, o = { i: b.item, p: b.power, l: b.handL, r: b.handR, c: b.chest, h: b.head }[w], v = _v(); if (o) return o.getWorldPosition(v); if (w === 'I' && b.item) return b.item.localToWorld(v.copy(a.med.ponta || v)); const p = raiz.getWorldPosition(_v()), s = raiz.getWorldScale(_v()).x;
  if (w === 'a') return p.add(v.set(0, 3.1 * s, 0)); if (w === 'S' && a.sq) return raiz.localToWorld(v.set(a.sq.G.x, .06, a.sq.G.z)); if (w === 'f') return raiz.localToWorld(v.set(0, .9, 1)); return p.add(v.set(0, .06 * s, 0));
}
export function evento(e, a, fx, raiz, em, forma) {
  const [k, w = 'c', q, f] = e, n = q === undefined || q === '' ? null : +q, F = f || forma, p = onde(a, w, raiz), E = fx.escala, s = raiz.getWorldScale(_v()).x, luz = ['#fff6dc', em[0]], seg = () => onde(a, w, raiz);
  if (k === 's') { fx.fonte(.32, 46, () => { const d = _v().set(fx.r() * 2 - 1, fx.r() * 2 - 1, fx.r() * 2 - 1).normalize().multiplyScalar(.62 * s); fx.jato(seg().add(d), fx.r() < .55 ? F : 'spark', em, { n: 1, vel: .1, vida: .42, grav: 0, tam: .62, alvo: seg }); }); fx.fonte(.62, 1.7, u => { if (u > .3) { fx.clarao(seg(), em[0], .62 * (n || 1)); fx.onda(seg(), em[0], { chao: false, ate: .62, vida: .4 }); fx.jato(seg(), F, em, { n: 12, vel: 2.1, vida: .7, grav: 1.2, tam: .75 }); } }); }
  else if (k === 'j') fx.jato(p, F, em, { n: n || 16, vel: 3, vida: .9, grav: 2.2 });
  else if (k === 'e') fx.jato(p, 'spark', luz, { n: n || 12, vel: 4.2, vida: .42, grav: 0, tam: .8 });
  else if (k === 't') { const pt = _v(), c0 = _v(); fx.fita(() => { if (w === 'I' && a.b.item) { if (a.b.item.scale.x < .2) return null; const t = a.med.ponta || pt.set(0, .4, 0); return [a.b.item.localToWorld(c0.copy(t).multiplyScalar(.35)).clone(), a.b.item.localToWorld(pt.copy(t)).clone()]; } const v = seg(); return [v.clone().add(_v().set(0, -.09 * s, 0)), v.add(_v().set(0, .09 * s, 0))]; }, n || .8, em[0], em[1] || em[0]); }
  else if (k === 'o') fx.onda(p.setY(raiz.getWorldPosition(_v()).y + .05), em[0], { ate: n || 1.6 });
  else if (k === 'O') fx.onda(p, em[0], { chao: false, ate: n || .9, vida: .5 });
  else if (k === 'p') fx.jato(p.setY(raiz.getWorldPosition(_v()).y + .08), 'smoke', ['#efe6d6', '#d9cfbf', em[1] || em[0]], { n: n || 12, vel: 2.1, vida: .65, grav: -.2, tam: .8, dir: _v().set(0, .25, 0), abre: .75, ar: 3 });
  else if (k === 'f') fx.jato(p, F, em, { n: n || 18, vel: 5.4, vida: 1.5, grav: 5, dir: _v().set(0, 1, 0), abre: .3 });
  else if (k === 'c') fx.fonte(n || .8, 26, () => fx.jato(seg(), F, em, { n: 1, vel: .9, vida: .75, grav: .6, tam: .7 }));
  else if (k === 'v') fx.fonte(n || 1, 42, u => { const g = fx.r() * 2 * PI, c = raiz.getWorldPosition(_v()), R = (.95 + .25 * fx.r()) * s; fx.jato(_v().set(c.x + R * sin(g), c.y + (.1 + fx.r() * .5) * s, c.z + R * cos(g)), F, em, { n: 1, vel: .1, vida: 1.1, grav: -3.2, tam: .75, gira: 5.5, cen: c, ar: .4 }); });
  else if (k === 'h') fx.fonte(n || 1.6, 22, () => { const g = fx.r() * 2 * PI, R = 1.35 * Math.sqrt(fx.r()) * s, c = raiz.getWorldPosition(_v()); fx.jato(_v().set(c.x + R * sin(g), c.y + 3.6 * s, c.z + R * cos(g)), F, em, { n: 1, vel: .4, vida: 1.9, grav: 2.2, ar: .8, tam: .9 }); });
  else if (k === 'k') fx.clarao(p, em[0], n || 1);
  else if (k === 'r') fx.raio(p, onde(a, f || 'f', raiz), em[0], { r: n || .08 });
  else if (k === 'q') fx.treme = Math.max(fx.treme, n || .07);
}
// dispara o que a partitura marcou até o instante atual
export function eventos(a, fx, raiz, em, forma) { const L = a.clip.fx; if (!L) return; while (a.efx < L.length && a.t >= L[a.efx][0]) evento(L[a.efx++][1], a, fx, raiz, em, forma); }
// partículas de presença, discretas, em volta de quem está parado
export function ambiente(am, a, fx, raiz, em, dt) {
  if (!am) return; const [F, modo, taxa] = am; a.amb = (a.amb || 0) + dt * taxa; while (a.amb > 1) {
    a.amb -= 1; const c = raiz.getWorldPosition(_v()), s = raiz.getWorldScale(_v()).x, g = fx.r() * 2 * PI, R = (.75 + .55 * fx.r()) * s, P = _v().set(c.x + R * sin(g), c.y, c.z + R * cos(g));
    if (modo === 'sobe') fx.jato(P.setY(c.y + .15 * s), F, em, { n: 1, vel: .15, vida: 2.2, grav: -.55, ar: .7, tam: .55, gira: .5, cen: c }); else if (modo === 'cai') fx.jato(P.setY(c.y + 3 * s), F, em, { n: 1, vel: .2, vida: 3, grav: .75, ar: .9, tam: .6, gira: .6, cen: c }); else if (modo === 'gira') fx.jato(P.setY(c.y + (.5 + 1.9 * fx.r()) * s), F, em, { n: 1, vel: .05, vida: 2.4, grav: -.05, tam: .55, gira: 1.5, cen: c });
    else if (modo === 'item') fx.jato(onde(a, a.b.item ? 'I' : 'p', raiz), F, em, { n: 1, vel: .35, vida: 1.3, grav: -.5, ar: 1, tam: .5 }); else if (modo === 'poder') fx.jato(onde(a, 'p', raiz), F, em, { n: 1, vel: .45, vida: 1.2, grav: .2, ar: 1, tam: .5 }); else if (modo === 'pinga') fx.jato(onde(a, fx.r() < .5 ? 'r' : a.b.item ? 'I' : 'l', raiz), F, em, { n: 1, vel: .05, vida: 1, grav: 5, ar: .1, tam: .6 });
    else fx.onda(c.setY(c.y + .05), em[0], { ate: 1.35, vida: 1.1 });
  }
}
