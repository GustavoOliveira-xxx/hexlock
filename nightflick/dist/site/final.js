// Motor das finalizações. O espaço é o do inimigo: origem no pé dele, 1,25 de altura, herói em -Z. Cada finalização é função pura do tempo desde o golpe.
import { T, loadSkin, soltar } from './look.js';
import { FINAIS } from './finais.js';
const { sin, cos, PI, min, max, abs, exp } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const ALT = 1.25;
const guarda = new Map();
export async function carregarFinal(id, dir = 'finais/') { if (FINAIS[id]?.corpo) return null; // golpe de corpo: não há adereço para carregar
  if (guarda.has(id)) return guarda.get(id); const p = loadSkin(dir + String(id).padStart(2, '0') + '.glb').catch(e => { guarda.delete(id); throw e; }); guarda.set(id, p); if (guarda.size > 5) { const [k, v] = guarda.entries().next().value; guarda.delete(k); v.then(s => { if (!s.scene.parent) soltar(s); }).catch(() => { }); } return p; }
const E = new T.Euler(), Q = new T.Quaternion(), S3 = V(), P3 = V(), M4 = new T.Matrix4();
const monta = (o, h, out) => { const s = o.s ?? 1, m = o.m ? h * (typeof o.m === 'number' ? o.m : .5) : 0; S3.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1)); Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0, o.ord || 'YXZ')); P3.set(o.x || 0, (o.y || 0) + m, o.z || 0); out.compose(P3, Q, S3); if (m) out.multiply(M4.makeTranslation(0, -m, 0)); return out; };
export class Final {
  // e: Inimigo; props: cena carregada; pai: grupo onde tudo vive; dir: rotação Y do sentido do golpe; esc: escala do herói na cena; D: distância até o herói (unidades do herói)
  constructor(id, e, props, pai, { yaw = 0, em, forma, fx, fala, heroi, plateia = 0 }) {
    this.id = id; this.def = FINAIS[id]; this.e = e; this.pr = props; this.pai = pai; this.em = em; this.forma = forma; this.fx = fx; this.falar = fala || (() => { }); this.heroi = heroi; this.t = 0; this.ant = -1; this.fim = false; const g = this.g = new T.Group(); pai.add(g); g.position.copy(e.g.position); g.rotation.y = yaw; const alt = e.corpo.H * e.g.scale.y; this.k = alt / ALT; g.scale.setScalar(this.k);
    g.updateMatrix(); e.g.updateMatrix(); this.base = g.matrix.clone().invert().multiply(e.g.matrix); this.inv = this.base.clone().invert(); this.fy = plateia - yaw; { const d = this.fy - (e.g.rotation.y - yaw); this.vf = d - 2 * PI * Math.round(d / (2 * PI)); } this.fitas = {}; if (props) { g.add(props.scene); this.ossos = {}; for (const n in props.bones) { const o = props.bones[n]; if (o.isBone && n !== 'root' && n !== 'body') { this.ossos[n] = o; } } }
    e.in.matrixAutoUpdate = false; this.e.corpo.zerar(); this.esvaziar();
  }
  esvaziar() { for (const n in this.ossos) this.ossos[n].scale.setScalar(1e-4); for (const n in this.fitas) this.fitas[n].visible = false; }
  // ---------- tempo
  s(a, b, t = this.t) { const u = min(1, max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); }
  l(a, b, t = this.t) { return min(1, max(0, (t - a) / (b - a))); }
  i(a, b, t = this.t) { const u = this.l(a, b, t); return u * u * u; }
  o(a, b, t = this.t) { return 1 - (1 - this.l(a, b, t)) ** 3; }
  b(a, b, t = this.t) { const u = this.l(a, b, t) - 1; return u === -1 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; } // chega passando do ponto
  p(a, f = 22, d = 6, t = this.t) { const u = t - a; return u < 0 ? 0 : exp(-u * d) * sin(u * f); } // tremida que assenta
  q(a, b, n = 2, t = this.t) { let u = this.l(a, b, t); const f = 1 / 2.75; return u < f ? 7.5625 * u * u : u < 2 * f ? 7.5625 * (u -= 1.5 * f) * u + .75 : u < 2.5 * f ? 7.5625 * (u -= 2.25 * f) * u + .9375 : 7.5625 * (u -= 2.625 * f) * u + .984375; } // queda com quiques
  em1(a) { return this.ant < a && this.t >= a; }
  // ---------- corpo
  C(o) { this.cv = true; monta(o, ALT, this._m ||= new T.Matrix4()); this.e.in.matrix.copy(this.inv).multiply(this._m).multiply(this.base); if (o.mx ?? o.my ?? o.mz) this.e.in.matrix.multiply(M4.makeScale(o.mx ?? 1, o.my ?? 1, o.mz ?? 1)); this.e.in.matrixWorldNeedsUpdate = true; }
  some() { this.cv = false; }
  U(o, u = this.e.corpo.u) {
    for (const k in o) { const v = o[k]; switch (k) {
      case 'torce': u.uTorce.value = v; break; case 'infla': u.uInfla.value = v; break; case 'derrete': u.uDerrete.value = v; break; case 'pixel': u.uPixel.value = v; break; case 'onda': u.uOnda.value.set(...v); break; case 'fole': u.uFole.value.set(...v); break;
      case 'suga': { const p = this.modelo(V(v[0], v[1], v[2])); u.uSuga.value.set(p.x, p.y, p.z, v[3]); u.uGiro.value = v[4] || 0; break; }
      case 'some': u.uSome.value = v; break; case 'modo': u.uModo.value = v; break; case 'borda': u.uBorda.value.set(v); break; case 'tinta': u.uTinta.value.set(v); break; case 'q': u.uQuanto.value = v; break; case 'sobe': u.uFrente.value = v; break; case 'mat': u.uMat.value.set(v[0], v[1], 1); break; case 'luz': u.uLuz.value.set(v); break; case 'luzq': u.uLuz.value.multiplyScalar(v); break; case 'brilho': u.uBrilho.value = v; break; case 'corte': u.uCorte.value.set(...v); break;
    } }
  }
  modelo(p) { return p.applyMatrix4(this.inv); }
  // corta em n fatias; f(i, u) devolve o deslocamento de cada uma
  fatias(n, ang, f, o = {}) { const P = this.e.corpo.fatiar(n, ang, o.miolo); P.forEach((p, i) => { zeraPeca(p.u); p.u.uCorte.value.set(p.nx, p.ny, p.z0, p.z1); if (o.U) this.U(o.U, p.u); const q = f(i, n) || {}; monta({ ...q, m: 0 }, 0, M5); const c = M6.makeTranslation(...p.c.clone().applyMatrix4(this.base).toArray()); p.u.uPeca.value.copy(this.inv).multiply(c).multiply(M5).multiply(c.clone().invert()).multiply(this.base); if (q.some) p.u.uSome.value = q.some; }); }
  cacos(t0, n = 60, o = {}) { if (this.t < t0) return; this.e.corpo.quebrar(n, this.id + 3); const u = this.e.corpo.u, r = this.e.corpo.H / ALT; u.uTc.value = max(1e-4, (this.t - t0) * (o.vel ?? 1)); u.uVel.value = (o.v ?? 1.3) * r; u.uGrav.value = (o.g ?? 5) * r; const p = this.modelo(V(...(o.de || [0, .6, -.2]))); u.uOrig.value.copy(p); }
  // posição vista da plateia: x para a direita, z para a câmera
  W(x = 0, y = 0, z = 0, o) { const a = this.fy, C = cos(a), S = sin(a); return { x: x * C + z * S, y, z: -x * S + z * C, ...o, ry: a + (o?.ry || 0) }; }
  P(x = 0, y = 0, z = 0) { const a = this.fy, C = cos(a), S = sin(a); return [x * C + z * S, y, -x * S + z * C]; }
  // corpo no referencial da plateia
  B(x, y, z, o = {}) { this.C({ ...this.W(x, y, z), ...o, ry: this.vf * (o.v ?? 1) + (o.ry || 0) }); }
  // ---------- adereços
  O(n, o = {}) { const b = this.ossos?.[n]; if (!b) { if (!this.faltou) { this.faltou = 1; console.error('adereço ausente', this.id, n); } return; } b.position.set(o.x || 0, o.y || 0, o.z || 0); b.quaternion.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0, o.ord || 'YXZ')); const s = max(1e-4, o.s ?? 1); b.scale.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1)); }
  // fita ou corda viva: f(u) devolve ponto; tipo corda | fita | filme | luz
  fita(n, f, o = {}) {
    let m = this.fitas[n]; const N = o.n || 48, L = o.tipo === 'fita' || o.tipo === 'filme' ? 2 : 8;
    if (!m) { const g = new T.BufferGeometry(), I = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * L * 3), 3)); const uv = new Float32Array(N * L * 2); for (let i = 0; i < N; i++) for (let j = 0; j < L; j++) { uv[(i * L + j) * 2] = j / (L - 1); uv[(i * L + j) * 2 + 1] = i / (N - 1) * (o.rep || 1); if (i < N - 1 && (L > 2 || j < 1)) { const a = i * L + j, b = i * L + (j + 1) % L; I.push(a, b, a + L, b, b + L, a + L); } } g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(I);
      const mt = o.tipo === 'luz' ? new T.MeshBasicMaterial({ color: o.cor || this.em[0], transparent: true, depthWrite: false }) : new T.MeshStandardMaterial({ color: o.tipo === 'filme' ? '#ffffff' : o.cor || this.em[0], roughness: o.rug ?? .5, metalness: o.metal || 0, side: T.DoubleSide, emissive: o.luz || '#000000', map: o.tipo === 'filme' ? pelicula() : null, alphaTest: o.tipo === 'filme' ? .5 : 0 }); m = new T.Mesh(g, mt); m.frustumCulled = false; m.castShadow = o.tipo !== 'luz'; this.g.add(m); this.fitas[n] = m; }
    m.visible = true; if (o.op !== undefined) { m.material.opacity = o.op; m.material.transparent = true; } const A = m.geometry.attributes.position, p = [], u0 = o.u0 ?? 0, u1 = o.u1 ?? 1; for (let i = 0; i < N; i++) { const u = u0 + (u1 - u0) * i / (N - 1), q = f(u); p.push(V(q[0], q[1], q[2])); } const tg = V(), nr = V(), bn = V(), ref = o.lado ? V(...o.lado) : V(0, 1, 0); let ant = null;
    for (let i = 0; i < N; i++) { tg.copy(p[min(N - 1, i + 1)]).sub(p[max(0, i - 1)]).normalize(); if (!tg.lengthSq()) tg.set(0, 1, 0); if (L === 2) { bn.copy(ref); if (abs(bn.dot(tg)) > .95) bn.set(1, 0, 0); bn.addScaledVector(tg, -bn.dot(tg)).normalize(); const w = (typeof o.r === 'function' ? o.r(i / (N - 1)) : o.r || .08); A.setXYZ(i * 2, p[i].x - bn.x * w, p[i].y - bn.y * w, p[i].z - bn.z * w); A.setXYZ(i * 2 + 1, p[i].x + bn.x * w, p[i].y + bn.y * w, p[i].z + bn.z * w); } else { if (!ant) ant = abs(tg.y) > .9 ? V(1, 0, 0) : V(0, 1, 0); nr.copy(ant).addScaledVector(tg, -ant.dot(tg)).normalize(); ant = nr.clone(); bn.crossVectors(tg, nr); const w = typeof o.r === 'function' ? o.r(i / (N - 1)) : o.r || .02; for (let j = 0; j < L; j++) { const a = j / L * 2 * PI, c = cos(a) * w, s = sin(a) * w; A.setXYZ(i * L + j, p[i].x + nr.x * c + bn.x * s, p[i].y + nr.y * c + bn.y * s, p[i].z + nr.z * c + bn.z * s); } } } A.needsUpdate = true; m.geometry.computeVertexNormals(); return m;
  }
  // bolha: casca translúcida com contorno e brilho voltados para a plateia
  bolha(n, p, r, o = {}) {
    let m = this.fitas[n]; if (!m) { m = new T.Mesh(new T.SphereGeometry(1, 40, 28), new T.MeshStandardMaterial({ color: o.cor || '#dff6ff', transparent: true, opacity: .2, roughness: .04, metalness: .1, depthWrite: false, envMapIntensity: 1.6 })); m.renderOrder = 3; m.frustumCulled = false; this.g.add(m); this.fitas[n] = m; }
    m.visible = r > .01; m.position.set(...p); m.scale.set(max(1e-4, r * (o.sx ?? 1)), max(1e-4, r * (o.sy ?? 1)), max(1e-4, r * (o.sz ?? o.sx ?? 1))); m.material.opacity = o.op ?? .2; const op = (o.op ?? .2) * 3.6;
    const arc = (q, k, a0, a1, e, cor) => this.fita(n + q, u => { const a = a0 + (a1 - a0) * u, d = this.P(r * k * cos(a) * (o.sx ?? 1), r * k * sin(a) * (o.sy ?? 1), r * .12); return [p[0] + d[0], p[1] + d[1], p[2] + d[2]]; }, { tipo: 'luz', cor, r: e * r + 1e-4, n: 44, op: min(.95, op) });
    arc('o', .99, 0, 6.2832, .016, o.borda || '#b9e6ff'); arc('b', .8, 1.9, 2.75, .045, '#ffffff'); arc('c', .8, 5.2, 5.6, .03, '#ffffff'); arc('d', .9, -.5, .7, .018, o.iris || '#ffc8f4');
  }
  mao(n = 'power') { const b = this.heroi?.b, o = b?.[n] || b?.handL; if (!o) return [0, 1, -1.3]; const p = o.getWorldPosition(V()); if (n === 'item' && b.item && this.heroi.med.ponta) b.item.localToWorld(p.copy(this.heroi.med.ponta)); return this.g.worldToLocal(p).toArray(); }
  // ---------- efeitos de uma vez só
  w(p) { return this.g.updateWorldMatrix(true, false), this.g.localToWorld(V(...p)); }
  J(a, p, forma, n = 14, o = {}) { if (this.em1(a)) { const f = this.fx, k = f.escala; f.escala = k * this.k; f.jato(this.w(p), forma || this.forma, o.cores || this.em, { n, vel: 2.8, vida: .9, grav: 3, ...o, dir: o.dir ? V(...o.dir).applyAxisAngle(V(0, 1, 0), this.g.rotation.y) : undefined }); f.escala = k; } }
  // chuva contínua de partículas entre a e b
  R(a, b, r, p, forma, o = {}) { if (this.t < a || this.t > b) return; const n = Math.floor((this.t - a) * r) - Math.floor((max(a, this.ant) - a) * r); if (n > 0) { const f = this.fx, k = f.escala; f.escala = k * this.k; for (let i = 0; i < min(4, n); i++) { const q = typeof p === 'function' ? p(() => f.r()) : p; f.jato(this.w(q), forma || this.forma, o.cores || this.em, { n: 1, vel: .8, vida: .8, grav: 1, tam: .8, ...o }); } f.escala = k; } }
  A(a, y = .04, o = {}) { if (this.em1(a)) this.fx.onda(this.w([o.x || 0, y, o.z || 0]), o.cor || this.em[0], { ate: 1.6 * this.k, ...o }); }
  K(a, p, q = 1, cor) { if (this.em1(a)) this.fx.clarao(this.w(p), cor || this.em[0], q * this.k); }
  L(a, p, q, o = {}) { if (this.em1(a)) this.fx.raio(this.w(p), this.w(q), o.cor || this.em[0], { r: .07, ...o }); }
  T(a, q = .08) { if (this.em1(a)) this.fx.treme = max(this.fx.treme, q * this.fx.escala); }
  F(a, txt, p = [0, 1.6, 0], forte) { if (this.em1(a)) this.falar(txt, this.w(p), forte); }
  passo(dt) {
    if (this.fim) return; this.ant = this.t || -1; if (!this.andou) { this.andou = 1; this.ant = -1; } else this.t += dt; const e = this.e; e.corpo.zerar(); this.esvaziar(); this.cv = true; this.C({}); this.def.a(this, this.t); e.g.visible = this.cv; if (this.t >= this.def.d) { this.fim = true; e.g.visible = false; this.esvaziar(); }
  }
  largar() { this.esvaziar(); if (this.pr) this.pr.scene.removeFromParent(); for (const n in this.fitas) { this.fitas[n].geometry.dispose(); this.fitas[n].material.dispose(); } this.g.removeFromParent(); this.e.in.matrixAutoUpdate = true; this.e.in.matrix.identity(); this.e.corpo.limpar(); }
}
const M5 = new T.Matrix4(), M6 = new T.Matrix4();
function zeraPeca(u) { u.uTorce.value = u.uInfla.value = u.uDerrete.value = u.uPixel.value = u.uSome.value = u.uQuanto.value = 0; u.uOnda.value.set(0, 0, 0); u.uSuga.value.set(0, 0, 0, 0); u.uLuz.value.set(0); u.uBrilho.value = 1; }
let _pel; function pelicula() { if (_pel) return _pel; const w = 64, h = 64, D = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, borda = x < 13 || x > 50, furo = borda && ((x > 3 && x < 10) || (x > 53 && x < 60)) && (y % 16) > 4 && (y % 16) < 13, q = !borda && y > 5 && y < 59; const c = q ? [214 - (y >> 1), 186 - (y >> 1), 138 - (y >> 1)] : [34, 26, 38]; D.set([...c, furo ? 0 : 255], i); } _pel = new T.DataTexture(D, w, h); _pel.colorSpace = T.SRGBColorSpace; _pel.wrapT = T.RepeatWrapping; _pel.magFilter = T.LinearFilter; _pel.minFilter = T.LinearFilter; _pel.needsUpdate = true; return _pel; }
