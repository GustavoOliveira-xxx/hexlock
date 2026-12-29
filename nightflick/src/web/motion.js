// Atuação procedural. Cada skin traz a própria partitura (atuacao/*.js); aqui ficam as leis do movimento:
// curvas contínuas, sobreposição entre partes, arcos, arrasto do pulso, passos plantados, colisão do item com o corpo e correntes.
// O mesmo código roda na galeria (ao vivo) e na gravação das animações nos GLB.
import * as T from './vendor/three.module.min.js';
import { CLIPS, STANCE } from './clips.js';
import { ATOS, POSES } from './atos.js';
const { sin, cos, PI, max, min, abs, hypot, exp, sqrt } = Math, TAU = 2 * PI;
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Qn = () => new T.Quaternion();
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) };
// canal: tamanho, frequência da mola, amortecimento
export const CH = { B: [6, 5.4, .74], H: [6, 5.2, .72], C: [3, 4.8, .64], N: [6, 4, .56], L: [6, 6, .7], R: [6, 6, .68], l: [4, 8, .85], r: [4, 8, .85], c: [2, 8, .72], e: [2, 10, .8], q: [2, 6.5, .42], P: [8, 5.4, .68], I: [8, 9, .82], g: [1, 8, .6] };
// sobreposição: quadril puxa, peito segue, cabeça e mãos chegam depois; o olhar chega antes
const ATRASO = { B: 0, H: 0, C: .035, N: .06, L: .045, R: .045, l: 0, r: 0, c: .07, e: -.05, q: 0, P: .05, I: .045, g: .03 };
export const ATRASO_GOLPE = .05;
// índices de rotação de cada canal: voltas inteiras não são desfeitas ao fim de um ato
const GIRO = c => c === 'C' ? [0, 3] : c === 'P' || c === 'I' ? [4, 7] : [3, 6];
const e1 = new T.Euler(), v1 = V(), v2 = V(), v3 = V(), m1 = new T.Matrix4(), UP = V(0, 1, 0);
const qe = (x, y, z, o = 'YXZ') => Qn().setFromEuler(e1.set(x, y, z, o));
function frame(dir, nor, out) { const z = v3.copy(nor).addScaledVector(dir, -nor.dot(dir)); if (z.lengthSq() < 1e-8) z.set(dir.y, -dir.x, .01); z.normalize(); const x = v2.crossVectors(dir, z).normalize(); m1.makeBasis(x, dir, z); return out.setFromRotationMatrix(m1) }

// volumes do corpo (fatias elípticas) e pontos extremos do item, medidos na própria malha
export function medir(s) {
  if (s.medidas) return s.medidas; const b = s.bones, info = s.info, M = { cabeca: null, tronco: null, item: [], rp: .2 }, H = [], Tn = [], It = []; let rp = 0; s.scene.updateMatrixWorld(true); const inv = b.root.parent ? b.root.parent.matrixWorld.clone().invert() : new T.Matrix4();
  const raiz = o => { let x = o; while (x) { if (/^(item|power|head|chest|hips|handL|handR|armL|armR|foreL|foreR|legL|legR|wisp|cape0|wing[LR]0|tail\w*0)$/.test(x.name)) return x.name; if (/^(shin|foot)/.test(x.name)) return 'perna'; x = x.parent } return '' };
  s.scene.traverse(o => {
    if (!o.isSkinnedMesh) return; const P = o.geometry.attributes.position, J = o.geometry.attributes.skinIndex, W = o.geometry.attributes.skinWeight, sk = o.skeleton; const mt = sk.bones.map((x, i) => inv.clone().multiply(x.matrixWorld).multiply(sk.boneInverses[i])), nm = sk.bones.map(raiz), iv = b.item && inv.clone().multiply(b.item.matrixWorld).invert(), pv = b.power && inv.clone().multiply(b.power.matrixWorld).invert(), v = V();
    for (let k = 0; k < P.count; k++) { let m = 0, mi = 0; for (let e = 0; e < 4; e++) { const w = W.getComponent(k, e); if (w > m) { m = w; mi = J.getComponent(k, e) } } const n = nm[mi]; if (!n) continue; v.fromBufferAttribute(P, k).applyMatrix4(mt[mi]); if (n === 'item') { v.applyMatrix4(iv); It.push(v.x, v.y, v.z) } else if (n === 'power') { v.applyMatrix4(pv); rp = max(rp, v.length()) } else if (n === 'head') H.push(v.x, v.y, v.z); else if (n === 'chest' || n === 'hips' || n === 'legL' || n === 'legR') Tn.push(v.x, v.y, v.z) }
  });
  const fatias = (A, c) => { if (A.length < 60) return null; let y0 = 9, y1 = -9; for (let i = 1; i < A.length; i += 3) { y0 = min(y0, A[i]); y1 = max(y1, A[i]) } const n = 9, h = (y1 - y0) / n, S = Array.from({ length: n }, () => [9, -9, 9, -9]); for (let i = 0; i < A.length; i += 3) { const q = S[min(n - 1, Math.floor((A[i + 1] - y0) / h))]; q[0] = min(q[0], A[i]); q[1] = max(q[1], A[i]); q[2] = min(q[2], A[i + 2]); q[3] = max(q[3], A[i + 2]) } let u = null; for (const q of S) { if (q[1] < q[0]) q.splice(0, 4, ...(u || [0, 0, 0, 0])); u = q } return { y0: y0 - c.y, h, n, S: S.map(q => [(q[0] + q[1]) / 2 - c.x, (q[1] - q[0]) / 2, (q[2] + q[3]) / 2 - c.z, (q[3] - q[2]) / 2]) } };
  const p0 = n => V().setFromMatrixPosition(inv.clone().multiply(b[n].matrixWorld)); M.cabeca = fatias(H, p0('head')); M.tronco = fatias(Tn, p0('hips'));
  if (It.length) { let y0 = 9, y1 = -9; for (let i = 1; i < It.length; i += 3) { y0 = min(y0, It[i]); y1 = max(y1, It[i]) } const n = 8, best = Array.from({ length: n * 6 }, () => [-9, null]); for (let i = 0; i < It.length; i += 3) { const x = It[i], y = It[i + 1], z = It[i + 2], k = min(n - 1, Math.floor((y - y0) / (y1 - y0) * n)); for (let d = 0; d < 6; d++) { const a = d * PI / 3, u = x * cos(a) + z * sin(a); if (u > best[k * 6 + d][0]) best[k * 6 + d] = [u, [x, y, z]] } } M.item = best.filter(q => q[1]).map(q => V(...q[1])); M.y0 = y0; M.y1 = y1; let far = V(), D = 0; for (const p of M.item) if (p.lengthSq() > D && p.y > 0) { D = p.lengthSq(); far = p } M.ponta = V(0, y1, 0).lerp(far, .35) }
  M.rp = min(.5, rp || .2); return s.medidas = M;
}
// empurra o ponto p (no espaço do volume) para fora; devolve a profundidade
export function dentro(F, p, folga, out) {
  if (!F) return 0; const u = (p.y - F.y0) / F.h; if (u < 0 || u > F.n) return 0; const a = clamp(Math.floor(u - .5), 0, F.n - 1), b = min(F.n - 1, a + 1), w = clamp(u - .5 - a, 0, 1), A = F.S[a], B = F.S[b], cx = A[0] + (B[0] - A[0]) * w, rx = A[1] + (B[1] - A[1]) * w + folga, cz = A[2] + (B[2] - A[2]) * w, rz = A[3] + (B[3] - A[3]) * w + folga; const x = (p.x - cx) / rx, z = (p.z - cz) / rz, r = hypot(x, z); if (r >= 1) return 0; const borda = min(1, min(u, F.n - u) * 1.6); const d = (1 - r) * min(rx, rz) * borda; out.set(x / rx, 0, z / rz + .5 / rz); if (out.lengthSq() < 1e-6) out.set(0, 0, 1); out.normalize(); return d;
}

export class Actor {
  constructor(s) {
    this.b = s.bones; this.info = s.info; this.scene = s.scene; const b = this.b, md = this.info; this.R = {}; s.scene.updateMatrixWorld(true);
    if (s.descanso) { this.R = s.descanso; for (const n in this.R) { const o = b[n], q = this.R[n]; o.position.copy(q.lp); o.quaternion.copy(q.lq); o.scale.set(1, 1, 1); } s.scene.updateMatrixWorld(true) }
    const inv = b.root.parent ? b.root.parent.matrixWorld.clone().invert() : new T.Matrix4();
    if (!s.descanso) for (const n in b) { const o = b[n]; if (!o || !o.position) continue; const m = inv.clone().multiply(o.matrixWorld), p = V(), q = Qn(), sc = V(); m.decompose(p, q, sc); this.R[n] = { p, q, lp: o.position.clone(), lq: o.quaternion.clone() } }
    s.descanso = this.R; this.med = medir(s);
    this.atos = (md.idle || md.item !== undefined) ? ATOS[md.id] : null; const ps = this.atos && POSES[md.id];
    this.st = ps ? { ...STANCE.base, ...ps } : { ...STANCE.base, ...(STANCE[md.st || md.idle] || {}), ...(md.stance || {}) };
    { const g = this.largura = max(0, this.R.armL.p.x - .45); if (g > .05) for (const S of ['L', 'R']) { const a = this.st[S].slice(); a[0] += (S === 'L' ? 1 : -1) * g * .5; a[1] -= .05; a[2] += .1; this.st[S] = a } }
    this.w = md.weight ?? 1; this.fluid = md.fluid ?? 1; this.step = md.step ?? 1; this.fly = !!md.fly; this.side = 'L'; this.temItem = !!(b.item && md.item); this.pm = this.st.pm || 'flutua'; this.phv = this.st.ph ?? md.ph ?? .46;
    this.v = {}; this.x = {}; for (const c in CH) { this.x[c] = this.def(c); this.v[c] = this.x[c].map(() => 0) }
    this.arm = {}; for (const S of ['L', 'R']) { const a = this.R['arm' + S].p, f = this.R['fore' + S].p, h = this.R['hand' + S].p, sg = S === 'L' ? 1 : -1, pole = V(sg * .7, -.2, -1).normalize(); const d1 = f.clone().sub(a), d2 = h.clone().sub(f); this.arm[S] = { l1: d1.length(), l2: d2.length(), r1: frame(d1.normalize(), pole, Qn()).invert().clone(), r2: frame(d2.normalize(), pole, Qn()).invert().clone(), pole, sg, a: a.clone(), arr: Qn(), vel: V(), ant: null, emp: V() } }
    if (b.legL) { this.leg = {}; for (const S of ['L', 'R']) { const a = this.R['leg' + S].p, f = this.R['shin' + S].p, h = this.R['foot' + S].p, pole = V((S === 'L' ? .25 : -.25), 0, 1).normalize(); const d1 = f.clone().sub(a), d2 = h.clone().sub(f); this.leg[S] = { l1: d1.length(), l2: d2.length(), r1: frame(d1.normalize(), pole, Qn()).invert().clone(), r2: frame(d2.normalize(), pole, Qn()).invert().clone(), pole, pe: null } } }
    // bases da mão: punho (polegar para cima, dedos em +Z) e palma aberta para cima
    const B = (y, z) => { const x = V().crossVectors(y, z); return Qn().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)) }; this.base = { L: B(V(0, 0, 1), this.temItem ? V(-1, 0, 0) : V(0, 1, 0)), R: B(V(0, 0, 1), V(0, 1, 0)) };
    this.grip = { L: (this.temItem ? V(0, .15, .085) : V(0, .13, .03)).multiplyScalar(md.hs || 1.12), R: V(0, .13, .03).multiplyScalar(md.hs || 1.12) };
    this.ch = (md.chains || []).map(c => { const seg = c.n.map((n, i) => { const o = b[n]; const nx = c.n[i + 1] ? this.R[c.n[i + 1]].p : V(...c.tip); const r = this.R[n]; const d = nx.clone().sub(r.p), l = d.length(); return { o, r, l, axis: d.normalize(), cur: null } }); return { ...c, seg } });
    this.t = 0; this.time = 0; this.speed = md.tempo || 1; this.clip = null; this.blinkT = 2; this.blink = 0; this.root = b.root; this.flap = 1; this.evt = null; this.seed = (md.id || 0) * 1.37; this.pega = 1; this.ar = this.fly ? 1 : 0;
    this.play('idle', true);
  }
  def(c) { const s = this.st[c], n = CH[c][0], o = Array.from({ length: n }, (_, i) => (c === 'e' || c === 'q' || ((c === 'P' || c === 'I') && i === 3)) ? 1 : 0); if (s) for (let i = 0; i < n; i++) if (s[i] !== undefined && s[i] !== null) o[i] = s[i]; return o }
  names() { const m = this.info, i = String(m.id).padStart(2, '0'); if (this.atos) return Object.fromEntries(['idle', 'enter', 'power', 'prank', 'win', 'brake', 'fin', 'dash', 'bump', 'turn'].map(e => [e, e === 'fin' ? (this.atos.fin?.tipo || m.fin) : e + '-' + i])); return { idle: m.idle, prank: m.prank, dash: 'dash' } }
  play(state, loop) {
    this.unwind(); let c = this.atos?.[state]; if (!c && this.atos && state === 'bump') c = this.atos.brake; if (!c) { const nm = this.names()[state]; c = (CLIPS[state] || {})[nm] || Object.values(CLIPS[state] || CLIPS.idle)[0] } if (typeof c === 'function') c = c(this);
    this.state = state; this.clip = c; this.t = 0; this.loop = loop ?? (state === 'idle' || state === 'dash'); this.done = false; this.hit = false; this.tr = {}; this.efx = 0; const D = c.d;
    for (const [t, k, pas] of c.k || []) for (const ch in k) (this.tr[ch] ||= [{ t: 0, v: this.def(ch) }]).push({ t, v: this.abs(ch, k[ch]), pas });
    for (const ch in this.tr) this.tr[ch] = this.compila(ch, this.tr[ch], D); return D;
  }
  // valores da partitura: mãos, olhos, dedos, poder e item são absolutos; corpo, quadril, peito, cabeça e pés somam à postura
  abs(ch, k) { const o = this.def(ch); if (k) for (let i = 0; i < o.length; i++) { const v = k[i]; if (v === undefined || v === null) continue; if (ch === 'L' || ch === 'R') o[i] = this.atos ? (i < 3 && this.largura > .05 ? v + (i === 0 ? v * .1 : i === 1 ? -.05 : .06) : v) : i < 3 ? v : o[i] + v; else o[i] = /[eqcgPI]/.test(ch) || (this.st.abs && /[HCN]/.test(ch)) ? v : o[i] + v } return o }
  compila(ch, k, D) {
    // depois de uma volta inteira, voltar ao zero significa ficar onde está, e não desenrolar o corpo ao contrário
    if (this.atos && /[BHCN]/.test(ch)) { const z = this.def(ch); for (let j = GIRO(ch)[0]; j < GIRO(ch)[1]; j++) { let off = 0, ant = 0; k = k.map((x, i) => { const r = x.v[j] - z[j], n = Math.round(ant / TAU); if (i > 1 && n && abs(ant - n * TAU) < .4 && abs(r) < .4) off += n * TAU; ant = r; if (!off) return x; const v = x.v.slice(); v[j] += off; return { ...x, v } }) } }
    const q = []; for (const x of k) { if (q.length && x.t <= q.at(-1).t + 1e-4) q[q.length - 1] = { ...x, t: q.at(-1).t }; else q.push(x) } if (q.at(-1).t < D - 1e-3) { const v = this.def(ch), u = q.at(-1).v; if (this.atos && /[BHCNLRPI]/.test(ch)) for (let i = GIRO(ch)[0]; i < GIRO(ch)[1]; i++) v[i] += TAU * Math.round((u[i] - v[i]) / TAU); q.push({ t: D, v }) } const n = q[0].v.length;
    // tangentes monótonas: atravessa poses intermediárias sem parar e assenta suavemente nas extremas
    q.forEach((x, i) => { x.m = new Array(n).fill(0); if (!i || i === q.length - 1) return; const a = q[i - 1], b = q[i + 1], h0 = x.t - a.t, h1 = b.t - x.t; for (let j = 0; j < n; j++) { const s0 = (x.v[j] - a.v[j]) / h0, s1 = (b.v[j] - x.v[j]) / h1; if (s0 * s1 > 0) { const w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; x.m[j] = (w1 + w2) / (w1 / s0 + w2 / s1) } } });
    if (ch === 'L' || ch === 'R') { const s = this.arm[ch].a; for (const x of q) x.r = hypot(x.v[0] - s.x, x.v[1] - s.y, x.v[2] - s.z) } return q;
  }
  unwind() { for (const c of ['B', 'H', 'C', 'N', 'L', 'R', 'P', 'I']) for (let i = GIRO(c)[0]; i < GIRO(c)[1]; i++) { const d = this.st[c] ? this.st[c][i] || 0 : 0; this.x[c][i] -= TAU * Math.round((this.x[c][i] - d) / TAU) } }
  get dur() { return this.clip.d / (this.clip.free ? 1 : this.speed) }
  amostra(ch, t) {
    const q = this.tr[ch]; let i = 0; while (i < q.length - 2 && q[i + 1].t <= t) i++; const a = q[i], b = q[i + 1]; if (!b) return a.v.slice(); const h = b.t - a.t, u = clamp((t - a.t) / h, 0, 1), n = a.v.length, o = new Array(n);
    if (b.pas === '!') { const w = u ** 2.6; for (let j = 0; j < n; j++) o[j] = a.v[j] + (b.v[j] - a.v[j]) * w } else if (b.pas === '-') for (let j = 0; j < n; j++) o[j] = a.v[j] + (b.v[j] - a.v[j]) * u;
    else { const u2 = u * u, u3 = u2 * u, h0 = 2 * u3 - 3 * u2 + 1, h1 = u3 - 2 * u2 + u, h2 = 3 * u2 - 2 * u3, h3 = u3 - u2; for (let j = 0; j < n; j++) o[j] = h0 * a.v[j] + h1 * h * a.m[j] + h2 * b.v[j] + h3 * h * b.m[j] }
    if (a.r !== undefined) { const s = this.arm[ch].a, dx = o[0] - s.x, dy = o[1] - s.y, dz = o[2] - s.z, r = hypot(dx, dy, dz); if (r > .1) { const k = 1 + ((a.r + (b.r - a.r) * ss(u)) / r - 1) * .75; o[0] = s.x + dx * k; o[1] = s.y + dy * k; o[2] = s.z + dz * k } } return o;
  }
  target(ch, t) {
    if (!this.tr[ch]) return this.def(ch); const D = this.clip.d, f = lag => { let u = t - lag; if (u < 0) { if (!this.loop) return this.amostra(ch, 0); const o = this.amostra(ch, u + D), a = this.tr[ch][0].v, z = this.tr[ch].at(-1).v; for (let j = 0; j < o.length; j++) o[j] += a[j] - z[j]; return o } return this.amostra(ch, min(u, D)) }; const g = (this.atos ? ATRASO[ch] : 0) * (.7 + .3 * this.fluid) * sqrt(this.w), o = f(g);
    if (this.atos && (ch === 'L' || ch === 'R' || ch === 'N')) { const p = f(ch === 'N' ? g - .09 : g + .035); if (ch === 'N') { if (!(this.loop && t < .1)) o[4] = p[4] } else { o[3] = p[3]; o[4] = p[4]; o[5] = p[5] } } return o;
  }
  solve(cq, root, hip, tg, lim) { // dois ossos; retorna rotações no espaço do modelo
    const d = v1.copy(tg).sub(hip); let L = d.length(); const mx = (lim.l1 + lim.l2) * .995, mn = abs(lim.l1 - lim.l2) + .02; L = clamp(L, mn, mx); d.normalize(); const pole = V().copy(lim.pole); if (cq) pole.applyQuaternion(cq); if (lim.sg) { const alto = clamp((tg.y - hip.y - .1) * .9, 0, .9); pole.y -= alto * .5; pole.x += lim.sg * alto * .7 } const p = pole.addScaledVector(d, -pole.dot(d)).normalize(); const ca = clamp((lim.l1 * lim.l1 + L * L - lim.l2 * lim.l2) / (2 * lim.l1 * L), -1, 1), sa = sqrt(1 - ca * ca); const elbow = V().copy(hip).addScaledVector(d, ca * lim.l1).addScaledVector(p, sa * lim.l1), end = V().copy(hip).addScaledVector(d, L);
    const nrm = p.clone(); const a = elbow.clone().sub(hip).normalize(), c = end.clone().sub(elbow).normalize(); const qa = frame(a, nrm, Qn()).multiply(lim.r1), qb = frame(c, nrm, Qn()).multiply(lim.r2); return { qa: qa.clone(), qb: qb.clone(), elbow, end }
  }
  quieto(dt) { this.sim(dt) }
  update(dt) { dt = min(dt, .1); const n = max(1, Math.ceil(dt * 60 - .01)); for (let i = 0; i < n; i++) this.sim(dt / n); this.pose(dt) }
  sim(h) {
    const sp = this.clip.free ? 1 : this.speed; this.t += h * sp; this.time += h; const D = this.clip.d; const gol = this.clip.hit + (this.atos ? ATRASO_GOLPE : 0); if (this.clip.hit && !this.hit && this.t >= gol) { this.hit = true; this.evt && this.evt('hit', this) } if (this.t >= D) { if (this.loop) { this.t -= D; this.efx = 0; this.unwind() } else { this.t = D; if (!this.done) { this.done = true; this.evt && this.evt('end', this) } } }
    const tg = {}; for (const c in CH) tg[c] = this.target(c, this.t); const f = this.fly, W = this.w, st = this.st, tt = this.time * sp + this.seed;
    // vida: respiração e pequenas trocas de peso com períodos que nunca coincidem
    const vivo = (this.clip.live ?? 1) * (this.state === 'dash' ? .2 : 1), lob = vivo * (this.state === 'idle' ? 1 : .45), y = this.ritmo ||= (() => { const r = k => { const z = sin((this.info.id + 1) * 12.9898 + k * 78.233) * 43758.5453; return z - Math.floor(z) }, w = .92 / sqrt(this.w); return { a: w * (.85 + r(1) * .45), b: w * (.47 + r(2) * .28), c: w * (1.02 + r(3) * .4), r: (2.1 + r(4) * .9) * sqrt(w), g: .8 + r(5) * .5, h: .7 + r(6) * .6, m: .7 + r(7) * .7, l: r(8) < .5 ? -1 : 1 } })();
    // cada personagem respira e troca o peso no próprio compasso: quadril conduz, peito compensa, cabeça e mãos chegam depois
    const br = sin(tt * y.r), bt = sin(tt * y.r - .75), n1 = sin(tt * y.a) + .55 * sin(tt * y.c + 1), n2 = sin(tt * y.b + 2) + .5 * sin(tt * y.c * 1.13), n3 = sin(tt * y.b * .8 + 4) + .5 * sin(tt * y.a * 1.4 + 2), pz = sin(tt * y.a - .5), pm = sin(tt * y.a - 1.1);
    tg.C[0] += br * .028 * y.g * vivo + n1 * .009 * lob; tg.C[1] += n2 * .026 * y.m * lob; tg.C[2] += (n3 * .012 - pz * .02 * y.l) * lob; tg.H[0] += (n3 * .006 + sin(tt * y.a) * .034 * y.l) * y.h * lob; tg.H[1] += f ? 0 : (br * .014 - .01) * vivo - abs(sin(tt * y.a)) * .012 * lob; tg.H[5] += sin(tt * y.a) * .016 * y.l * lob;
    tg.N[1] += bt * .015 * vivo; tg.N[3] += n1 * .02 * lob; tg.N[4] += n2 * .042 * lob; tg.N[5] += (n3 * .018 + pm * .022 * y.l) * lob; tg.L[0] += sin(tt * y.b + 1.3) * .012 * lob; tg.L[1] += bt * .022 * y.g * vivo; tg.L[2] += n1 * .008 * lob; tg.R[1] += sin(tt * y.r - 1.15) * .028 * y.g * vivo; tg.R[0] += n1 * .02 * lob; tg.R[2] += sin(tt * y.c + .6) * .012 * lob; tg.R[4] += n2 * .045 * lob; tg.R[5] += pm * .03 * lob;
    if (f) { tg.B[1] += sin(tt * 1.6) * .055; tg.B[0] += sin(tt * .8) * .025; tg.B[3] += sin(tt * 1.1) * .03; tg.B[5] += sin(tt * .8 + .6) * .04 }
    if (this.clip.f) this.clip.f(this.t, tg, this, tt);
    // mecânica do corpo: braço alto ergue o ombro, braço à frente gira o tronco, golpe para baixo dobra a coluna
    if (this.atos) { const l = tg.L, r = tg.R, L0 = st.L, R0 = st.R, ly = l[1] - L0[1], ry = r[1] - R0[1], lz = l[2] - L0[2], rz = r[2] - R0[2], lx = l[0] - L0[0], rx = r[0] - R0[0]; tg.C[2] += clamp((ly - ry) * .13, -.16, .16); tg.C[1] += clamp((rz - lz) * .22, -.2, .2); tg.C[0] += clamp(-(ly + ry) * .07, -.12, .12); tg.H[0] += clamp(-(lx + rx) * .05, -.05, .05); tg.N[5] -= tg.C[2] * .25; tg.H[4] += sin(tg.C[1]) * .18; const vy = this.v.B[1]; tg.q[0] += clamp(vy * .05, -.12, .14) }
    const fl = this.fluid; for (const c in CH) { const [n, fr, z] = CH[c], x = this.x[c], v = this.v[c], w = TAU * fr * .62 / sqrt(c === 'I' ? 1 : W), zz = clamp(z / (c === 'I' ? 1 : fl), .3, 1.2); for (let i = 0; i < n; i++) { v[i] += (w * w * (tg[c][i] - x[i]) - 2 * zz * w * v[i]) * h; x[i] += v[i] * h } }
    this.passos(h); this.maos(h);
    this.blinkT -= h; if (this.blinkT < 0) { this.blink = 1; this.blinkT = 1.6 + 3.2 * abs(sin(this.time * 7.3 + this.seed)) } this.blink = max(0, this.blink - h * 6.5)
  }
  // pés plantados: só saem do chão dando um passo; no ar, seguem o corpo
  passos(h) {
    if (!this.leg) return; const x = this.x, B = x.B, dash = this.state === 'dash', livre = this.fly || dash || B[1] > .045 || abs(this.v.B[4]) > 6.5; this.ar += ((livre ? 1 : 0) - this.ar) * (1 - exp(-h * (livre ? 40 : 22)));
    for (const S of ['L', 'R']) {
      const lg = this.leg[S], f0 = this.R['foot' + S].p, c = x[S === 'L' ? 'l' : 'r'], cy = cos(B[4]), sy = sin(B[4]), lx = f0.x + c[0], lz = f0.z + c[2], dx = B[0] + lx * cy + lz * sy, dz = B[2] - lx * sy + lz * cy, dy = B[4]; const o = this.leg[S === 'L' ? 'R' : 'L'].pe; let p = lg.pe; if (!p) p = lg.pe = { x: dx, z: dz, a: dy, u: 1, y: 0, dx, dz };
      const vx = (dx - p.dx) / h, vz = (dz - p.dz) / h; p.dx = dx; p.dz = dz; const alca = c[1] > .025;
      if (livre || alca) { const k = 1 - exp(-h * 26); p.x += (dx - p.x) * k; p.z += (dz - p.z) * k; p.a += (dy - p.a) * k; p.u = 1; p.y *= 1 - k; continue }
      if (p.u < 1) { p.u = min(1, p.u + h / p.d); const u = p.u, w = u * u * (3 - 2 * u), tx = dx + clamp(vx * (1 - u) * p.d * .5, -.12, .12), tz = dz + clamp(vz * (1 - u) * p.d * .5, -.12, .12); p.x = p.x0 + (tx - p.x0) * w; p.z = p.z0 + (tz - p.z0) * w; p.a = p.a0 + (dy - p.a0) * w; p.y = sin(PI * u) * p.h; if (u === 1) this.pisou = S; continue }
      const e = hypot(dx - p.x, dz - p.z), g = abs(dy - p.a), falta = e / .085 + g / .38; if (falta > 1 && (!o || o.u >= 1 || o.u > .82 || falta > 3)) { Object.assign(p, { u: 0, x0: p.x, z0: p.z, a0: p.a, d: clamp(.24 - falta * .02, .13, .22) * sqrt(this.w), h: clamp(.045 + e * .28 + g * .03, .05, .15) }) }
    }
  }
  maos(h) { for (const S of ['L', 'R']) { const a = this.arm[S], v = this.v[S]; a.vel.lerp(v1.set(v[0] + this.v.B[0], v[1] + this.v.B[1] * .8, v[2] + this.v.B[2]), 1 - exp(-h * 16)) }
    const I = this.x.I, perto = hypot(I[0], I[1], I[2]) < .1 && I[7] < .15 && I[3] > .3; this.pega += ((perto ? 1 : 0) - this.pega) * (1 - exp(-h * (perto ? 30 : 24))) }
  pose(dt) {
    const { b, R, x } = this, set = (n, p, q, s) => { const o = b[n]; if (!o) return; if (p) o.position.copy(p); if (q) o.quaternion.copy(q); if (s) o.scale.copy(s) };
    const X = this._ || (this._ = {}); const B = x.B, H = x.H, C = x.C, N = x.N; const qB = qe(B[3], B[4], B[5]); const sq = clamp(x.q[0], this.clip.mole ? .04 : .62, 1.7), es = max(.02, x.q[1]), sw = min(1.7, 1 / sqrt(sq)) * es, gup = v3.set(0, 1, 0).applyQuaternion(qB).y, giro = ss((Math.acos(clamp(gup, -1, 1)) - .55) / .75), by = max(B[1], this.fly ? -9 : -.02 - giro);
    const pB = V(B[0], by, B[2]); { // cambalhota gira pelo meio do corpo, não pelos pés
      const up = v3.set(0, 1, 0).applyQuaternion(qB), g = giro; if (g > 0) { const c = 1.15 * es; pB.x -= up.x * c * g; pB.y += (1 - up.y) * c * g; pB.z -= up.z * c * g } }
    set('body', pB, qB, V(sw, sq * es, sw));
    const sy = sq * es, qH = qe(H[3], H[4], H[5], 'XYZ'), pH = R.hips.p.clone().add(V(H[0], min(H[1], .1), H[2])); set('hips', pH.clone().sub(R.body.p), qH);
    const qCl = qe(C[0], C[1], C[2], 'XYZ'), qC = qH.clone().multiply(qCl), pC = R.chest.p.clone().sub(R.hips.p).applyQuaternion(qH).add(pH); set('chest', null, qCl);
    const up = p => p.clone().sub(R.chest.p).applyQuaternion(qC).add(pC);
    const qN = qe(N[3], N[4], N[5]).premultiply(Qn().slerp(qC, .45)), pN = up(R.head.p).lerp(R.head.p, .25).add(V(N[0], N[1], N[2])); set('head', pN, qN); const iN = qN.clone().invert(), iH = qH.clone().invert();
    if (b.wisp) { const w0 = up(R.wisp.p), d = pN.clone().add(V(0, -.36, 0).applyQuaternion(qN)).sub(w0), l = max(.05, d.length()); const q = Qn().setFromUnitVectors(V(0, 1, 0), d.normalize()); set('wisp', null, qC.clone().invert().multiply(q).multiply(Qn().setFromAxisAngle(V(0, 1, 0), this.time * 1.6)), V(1, clamp(l / .24, .4, 3), 1)) }
    // profundidade de um ponto dentro da cabeça ou do tronco, com a direção de saída no espaço do corpo
    const nor = V(), loc = V(), fora = (p, folga, out) => { let m = 0; loc.copy(p).sub(pN).applyQuaternion(iN); let d = dentro(this.med.cabeca, loc, folga, nor); if (d > m) { m = d; out.copy(nor).applyQuaternion(qN) } loc.copy(p).sub(pH).applyQuaternion(iH); d = dentro(this.med.tronco, loc, folga, nor); if (d > m) { m = d; out.copy(nor).applyQuaternion(qH) } return m };
    const k = dt > 0 ? 1 - exp(-dt * 16) : 1, palm = {}, item = b.item && R.item, I = x.I, preso = item && this.temItem && this.pega > .5, qI = qe(I[4], I[5], I[6]).clone(), sI = max(.001, I[3]), oI = V(I[0], I[1], I[2]).multiplyScalar(1 - clamp(I[7], 0, 1)); // giro, tamanho e folga do item dentro da mão
    for (const S of ['L', 'R']) {
      let c = x[S]; { const g = C[1] * ss((abs(C[1]) - .7) / .9); if (this.atos && g) { const a = cos(g), b = sin(g); c = c.slice(); [c[0], c[2]] = [c[0] * a + c[2] * b, c[2] * a - c[0] * b]; c[4] += g } } // tronco que gira leva os braços junto
      const lim = this.arm[S], sobe = clamp((c[1] - 1.45) * .16, 0, .09), sh = up(R['arm' + S].p).add(V(0, sobe, 0)), qh = qe(c[3], c[4], c[5]).premultiply(Qn().slerp(qC, .35)).multiply(this.base[S]);
      { // o pulso arrasta atrás do movimento da mão
        const vel = lim.vel, ax = V().crossVectors(UP, vel).negate().add(V().crossVectors(v1.set(0, 0, 1).applyQuaternion(qe(c[3], c[4], c[5])), vel).multiplyScalar(-.8)), a = ax.length(), g = min(.42, a * .055 / sqrt(this.w)); if (this.atos && a > 1e-3) qh.premultiply(Qn().setFromAxisAngle(ax.divideScalar(a), g)) }
      const g = this.grip[S].clone().applyQuaternion(qh), bod = up(R.chest.p).sub(R.chest.p).multiplyScalar(.75), alvo = V(c[0], c[1], c[2]).add(bod);
      if (this.atos) { const cur = alvo.clone(), out = V(), t0 = V(); for (let it = 0; it < 4; it++) { let m = 0; const dir = V(); if (S === 'L' && preso && !this.clip.toca) for (const q of this.med.item) { t0.copy(q).multiplyScalar(sI).applyQuaternion(qI).applyQuaternion(R.item.lq).applyQuaternion(qh).add(cur).add(oI); const d = fora(t0, .025, out); if (d > m) { m = d; dir.copy(out) } } { const d = fora(cur, .02, out); if (d > m) { m = d; dir.copy(out) } } if (m < .004) break; cur.addScaledVector(dir, m * 1.02) } const e = cur.sub(alvo); if (e.length() > .62) e.setLength(.62); lim.emp.lerp(e, dt > 0 && e.lengthSq() > lim.emp.lengthSq() ? 1 - exp(-dt * 46) : k); alvo.add(lim.emp) }
      const tgt = alvo.sub(g); let r = this.solve(qC, null, sh, tgt, lim);
      if (S === 'L' && preso && this.atos && !this.clip.toca) { // o que o braço não resolve, o pulso resolve: a mão gira até o item sair do corpo e volta devagar; o que sobrar, o braço afasta de novo
        const gq = lim.gq ||= Qn(), un = Qn(), c = V(), t0 = V(), out = V(), eixo = V(), dq = Qn(), dir = V(), pior = V(), extra = lim.ex ||= V(); gq.slerp(un, dt > 0 ? 1 - exp(-dt * 7) : 1); extra.multiplyScalar(dt > 0 ? exp(-dt * 7) : 0); tgt.add(extra); r = this.solve(qC, null, sh, tgt, lim);
        const qf = gq.clone().multiply(qh), mede = () => { let m = 0; const base = c.copy(R.item.lp).applyQuaternion(qf); for (const q of this.med.item) { t0.copy(q).multiplyScalar(sI).applyQuaternion(qI).applyQuaternion(R.item.lq).applyQuaternion(qf).add(base).add(oI); const d = fora(v1.copy(t0).add(r.end).clone(), .016, out); if (d > m) { m = d; dir.copy(out); pior.copy(t0) } } return m };
        for (let volta = 0; volta < 4; volta++) { let m = mede(); for (let it = 0; it < 8 && m > .003; it++) { eixo.crossVectors(pior, dir); const se = eixo.length(); if (se < .04) break; dq.setFromAxisAngle(eixo.divideScalar(se), min(.16, m * 1.1 / max(.12, se))); const novo = dq.clone().multiply(gq); if (novo.angleTo(un) > 1.25) break; gq.copy(novo); qf.copy(gq).multiply(qh); m = mede() }
          if (m < .006 || extra.length() > .5) break; dir.multiplyScalar(m * 1.15); extra.add(dir); tgt.add(dir); r = this.solve(qC, null, sh, tgt, lim) }
        qh.copy(qf); g.copy(this.grip[S]).applyQuaternion(qh) } set('arm' + S, lim.lp0 ? lim.lp0.clone().add(V(0, sobe, 0).applyQuaternion(qC.clone().invert())) : (lim.lp0 = R['arm' + S].lp.clone()), qC.clone().invert().multiply(r.qa)); set('fore' + S, null, r.qa.clone().invert().multiply(r.qb)); set('hand' + S, null, r.qb.clone().invert().multiply(qh)); palm[S] = r.end.clone().add(g); X['q' + S] = qh; X['p' + S] = r.end;
      // dedos: abrem e fecham em leque, com vida própria; a mão do item troca para o punho quando agarra
      const dupla = S === 'L' && b.fistL; let cu = x.c[S === 'R' ? 0 : 1]; if (dupla) { const f = this.pega > .72; cu = f ? 1 : max(cu, clamp(this.pega * 1.35, 0, 1)); const z = V(1, 1, 1), n = V(.001, .001, .001); set('fistL', null, null, f ? z : n); set('maoL', null, null, f ? n : z) }
      if (b[S + '1a']) { for (const i of [1, 2, 3, 4]) if (b[S + i + 'a']) { const w = sin(this.time * 1.7 + i * .9) * .07 * (1 - cu), lq = clamp(cu * 1.25 - (4 - i) * .07, 0, 1), an = -.34 + lq * 1.55 + w - clamp(lim.vel.y * .05, -.25, .25) * (1 - cu); b[S + i + 'a'].quaternion.setFromAxisAngle(v1.set(1, 0, 0), an); b[S + i + 'b'].quaternion.setFromAxisAngle(v1.set(1, 0, 0), an * 1.05) } if (b[S + 'Ta']) b[S + 'Ta'].quaternion.setFromEuler(e1.set(cu * .7, 0, cu * .75 * (S === 'R' ? 1 : -1), 'XYZ')) }
    } this.palm = palm;
    if (item && this.temItem) { // item preso na mão, solto no ar ou no espaço do corpo
      const s = max(.001, I[3]), qh = X.qL, p0 = X.pL.clone().add(R.item.lp.clone().applyQuaternion(qh)), ab = clamp(I[7], 0, 1), p = p0.add(V(I[0], I[1], I[2]).multiplyScalar(1 - ab)).lerp(V(I[0], I[1], I[2]), ab), q0 = qh.clone().multiply(R.item.lq), qi = qe(I[4], I[5], I[6]); const q = q0.clone().multiply(qi).slerp(qi, ab); const iq = qh.clone().invert(); set('item', p.clone().sub(X.pL).applyQuaternion(iq), iq.clone().multiply(q), V(s, s, s)); this.itemPos = p; this.pontaPos = (this.med.ponta || V()).clone().multiplyScalar(s).applyQuaternion(q).add(p);
    }
    if (this.leg) { const iB = qB.clone().invert(); for (const S of ['L', 'R']) { const c = x[S === 'L' ? 'l' : 'r'], lim = this.leg[S], hp = R['leg' + S].p.clone().sub(R.hips.p).applyQuaternion(qH).add(pH), f0 = R['foot' + S].p, y0 = max(0, c[1]), pe = lim.pe; const tgt = V(f0.x + c[0], f0.y + y0, f0.z + c[2]); { const dy = f0.y - v3.set(tgt.x * sw, tgt.y * sy, tgt.z * sw).applyQuaternion(qB).y - by; if (dy > 0) tgt.y += min(dy, .3) / sy } let qf = Qn();
      if (pe && this.ar < .98) { const g = V(pe.x - B[0], f0.y + y0 + pe.y - by, pe.z - B[2]).applyQuaternion(iB); g.set(g.x / sw, g.y / sy, g.z / sw); const w = 1 - this.ar; tgt.lerp(g, w); qf.slerp(iB.clone().multiply(Qn().setFromAxisAngle(UP, pe.a)), w) } const r = this.solve(null, null, hp, tgt, lim); set('leg' + S, null, qH.clone().invert().multiply(r.qa)); set('shin' + S, null, r.qa.clone().invert().multiply(r.qb)); const pit = c[3] + (pe && pe.u < 1 ? sin(PI * pe.u) * .5 * (1 - 1.4 * pe.u) + .1 * sin(PI * pe.u) : 0); set('foot' + S, null, r.qb.clone().invert().multiply(qf).multiply(qe(pit, 0, 0, 'XYZ')).multiply(R['foot' + S].q)) } }
    const bl = 1 - sin(min(1, this.blink) * PI) * .92, ey = max(.06, x.e[0] * bl); for (const n in b) if (n.startsWith('eye')) b[n].scale.set(1, ey, 1); if (b.browL) { const v = max(-.05, min(.045, (min(x.e[0], 1.35) - .92) * .075)); for (const s of ['L', 'R']) { const q = b['brow' + s]; if (!q) continue; q.userData.y0 ??= q.position.y; q.position.y = q.userData.y0 + v * (s === 'L' ? 1.15 : .85); q.rotation.z = (s === 'L' ? -1 : 1) * min(0, v) * 3; } } if (b.mouth) b.mouth.scale.set(1 + .06 * (x.e[1] - 1), max(.25, x.e[1]), 1);
    if (b.power) { // poder: flutua com distância, assenta na palma, gira no dedo ou orbita
      const P = x.P, qr = X.qR, pm = this.pm, flu = pm === 'flutua', h = this.phv, base = palm.R.clone().add(V(0, flu ? .03 : .01, h + (flu ? sin(this.time * 2.1) * .022 : 0)).applyQuaternion(qr)); if (pm === 'orbita') { const w = this.time * 1.15 + this.seed; base.set(sin(w) * (this.largura + .95), 1.25 + sin(w * 1.7) * .22, cos(w) * .95) } const ab = clamp(P[7], 0, 1), p = base.add(V(P[0], P[1], P[2]).multiplyScalar(1 - ab)).lerp(V(P[0], P[1], P[2]), ab), s = max(.001, P[3]); if (this.atos && !this.clip.toca && s > .1) { const out = V(), m = fora(p, this.med.rp * s * .85, out); if (m > 0) p.addScaledVector(out, m) }
      const vv = flu || pm === 'orbita' ? 1 : .25, q = qe(P[4] + sin(this.time * 1.3) * .08 * vv, P[5] + sin(this.time * .9) * .25 * vv, P[6]); if (pm === 'palma') q.premultiply(qr.clone().multiply(this.base.R.clone().invert()).slerp(Qn(), ab)); set('power', p, q, V(s, s, s)); this.powerPos = p }
    const m = this.info; if (m.spin) for (const n in m.spin) if (b[n]) { const s = m.spin[n]; const k = this.time * (1 + (this.state === 'power' ? .8 : 0)); b[n].quaternion.copy(R[n].lq).multiply(qe(s[0] * k, s[1] * k, s[2] * k, 'XYZ')) }
    if (m.osc) for (const n in m.osc) if (b[n]) { const [ax, am, fr, ph, g] = m.osc[n], a = am * sin(this.time * fr + (ph || 0)) + (g || 0) * x.g[0]; b[n].quaternion.copy(R[n].lq).multiply(qe(ax === 'x' ? a : 0, ax === 'y' ? a : 0, ax === 'z' ? a : 0, 'XYZ')) }
    if (m.pump) for (const n in m.pump) if (b[n]) { const [am, fr, g] = m.pump[n], k = 1 + am * sin(this.time * fr) + (g || 0) * x.g[0]; b[n].scale.set(m.pump[n][3] === 'x' ? k : 1, m.pump[n][3] === 'x' ? 1 : k, 1) }
    this.springs(dt);
  }
  springs(dt) {
    if (!this.ch.length) return; const par = this.root.parent; (par || this.root).updateMatrixWorld(true); const bodyInv = this.b.body.matrixWorld.clone().invert(), sc = this.b.root.getWorldScale(V()).x;
    for (const c of this.ch) {
      if (c.kind === 'wing') { const sg = c.n[0].includes('R') ? -1 : 1; c.seg.forEach((s, i) => { const a = (sin(this.time * c.sp * 5 * this.flap - i * .7) * c.amp * (1 + .8 * i) + c.g * this.x.g[0]) * sg; s.o.quaternion.copy(s.r.lq).multiply(c.ax === 'y' ? Qn().setFromAxisAngle(V(0, 1, 0), -a) : Qn().setFromAxisAngle(V(0, 0, 1), a)); }); this.wingHook && this.wingHook(c); continue }
      c.seg.forEach((s, i) => {
        const o = s.o, pm = o.parent.matrixWorld, pq = o.parent.getWorldQuaternion(Qn()); const pos = V().copy(s.r.lp).applyMatrix4(pm); const w = c.amp * sin(this.time * c.sp * 2.4 - i * .85 + c.ph); const ax = s.axis.clone(); const lax = ax.applyQuaternion(Qn().setFromAxisAngle(c.ax === 'x' ? V(1, 0, 0) : c.ax === 'y' ? V(0, 1, 0) : V(0, 0, 1), w));
        // eixo em repouso no espaço do pai
        const prq = this.parentRest(o), la = lax.clone().applyQuaternion(prq.clone().invert()); const dir = la.applyQuaternion(pq), rest = pos.clone().addScaledVector(dir, s.l * sc);
        if (!s.cur || s.cur.distanceToSquared(rest) > 9 * sc * sc) { s.cur = rest.clone(); s.vel = V() }
        const n = max(1, Math.round(dt * 60)), h = min(dt / n, 1 / 30); for (let k = 0; k < n && dt > 0; k++) { s.vel.addScaledVector(rest.clone().sub(s.cur), c.k * h).addScaledVector(s.vel, -min(.9, c.c * h)); s.vel.y -= c.g * h * sc; s.cur.addScaledVector(s.vel, h) }
        const d = s.cur.clone().sub(pos); if (d.lengthSq() < 1e-9) d.copy(dir); d.normalize(); const dot = clamp(d.dot(dir), -1, 1), ang = Math.acos(dot), lim = c.lim || .75; if (ang > lim) d.lerpVectors(dir, d, lim / ang).normalize(); s.cur.copy(pos).addScaledVector(d, s.l * sc);
        if (/^(cape|tail)/.test(c.n[0]) && !this.fly) { const lp = s.cur.clone().applyMatrix4(bodyInv), rz = c.seg[i + 1] ? c.seg[i + 1].r.p.z : c.tip[2]; const zm = rz + .1; if (lp.z > zm || lp.y < .05) { lp.z = min(lp.z, zm); lp.y = max(lp.y, .05); s.cur.copy(lp.applyMatrix4(this.b.body.matrixWorld)); d.copy(s.cur).sub(pos).normalize() } }
        const base = pq.clone().multiply(s.r.lq), restDir = s.axis.clone().applyQuaternion(s.r.q.clone().invert()).applyQuaternion(base); const q = Qn().setFromUnitVectors(restDir.normalize(), d); o.quaternion.copy(pq.clone().invert().multiply(q).multiply(base)); o.updateMatrixWorld(true)
      })
    }
  }
  parentRest(o) { return (o.parent && this.R[o.parent.name]?.q) || Qn() }
}
