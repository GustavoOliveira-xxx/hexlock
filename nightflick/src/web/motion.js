// Atuação procedural: canais com chaves + molas (antecipação, overshoot e follow-through), IK e correntes dinâmicas.
// O mesmo código roda na galeria (ao vivo) e no Node (para gravar as animações nos GLB).
import * as T from './vendor/three.module.min.js';
import { CLIPS, STANCE } from './clips.js';
import { ATOS } from './atos.js';
const { sin, cos, PI, max, min, abs, hypot, exp } = Math;
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Qn = () => new T.Quaternion();
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
// canal: tamanho, frequência da mola, amortecimento
export const CH = { B: [6, 5.2, .72], H: [6, 5, .7], C: [3, 4.6, .62], N: [6, 3.6, .5], L: [6, 5.6, .68], R: [6, 5.6, .66], l: [4, 7.5, .8], r: [4, 7.5, .8], c: [2, 7, .7], e: [2, 9, .8], q: [1, 6.5, .42], P: [8, 4.6, .62], g: [1, 8, .6] };
const e1 = new T.Euler(), v1 = V(), v2 = V(), v3 = V(), q1 = Qn(), q2 = Qn(), m1 = new T.Matrix4();
function frame(dir, nor, out) { const z = v3.copy(nor).addScaledVector(dir, -nor.dot(dir)); if (z.lengthSq() < 1e-8) z.set(dir.y, -dir.x, .01); z.normalize(); const x = v2.crossVectors(dir, z).normalize(); m1.makeBasis(x, dir, z); return out.setFromRotationMatrix(m1) }

export class Actor {
  constructor(s) {
    this.b = s.bones; this.info = s.info; this.scene = s.scene; const b = this.b, md = this.info; this.R = {}; s.scene.updateMatrixWorld(true);
    if (s.descanso) { this.R = s.descanso; for (const n in this.R) { const o = b[n], q = this.R[n]; o.position.copy(q.lp); o.quaternion.copy(q.lq); o.scale.set(1, 1, 1); } }
    const inv = b.root.parent ? b.root.parent.matrixWorld.clone().invert() : new T.Matrix4();
    if (!s.descanso) for (const n in b) { const o = b[n]; if (!o || !o.position) continue; const m = inv.clone().multiply(o.matrixWorld), p = V(), q = Qn(), sc = V(); m.decompose(p, q, sc); this.R[n] = { p, q, lp: o.position.clone(), lq: o.quaternion.clone() } }
    s.descanso = this.R;
    this.st = { ...STANCE.base, ...(STANCE[md.st || md.idle] || {}), ...(md.stance || {}) }; if (md.len) { const t = this.st.L[3] || 0; this.st = { ...this.st, L: [this.st.L[0], md.len * cos(t) + .02, this.st.L[2], ...this.st.L.slice(3)] } }
    { const g = this.largura = max(0, this.R.armL.p.x - .45); if (g > .05) for (const S of ['L', 'R']) { const a = this.st[S].slice(); a[0] += (S === 'L' ? 1 : -1) * g * .5; a[1] -= .05; a[2] += .1; this.st[S] = a } } this.w = md.weight ?? 1; this.fluid = md.fluid ?? 1; this.step = md.step ?? 1; this.fly = !!md.fly; this.side = md.itemSide || 'L'; this.open = { L: !b.item || !md.item, R: true };
    this.v = {}; this.x = {}; for (const c in CH) { this.x[c] = this.def(c); this.v[c] = this.x[c].map(() => 0) }
    this.arm = {}; for (const S of ['L', 'R']) { const a = this.R['arm' + S].p, f = this.R['fore' + S].p, h = this.R['hand' + S].p, sg = S === 'L' ? 1 : -1, pole = V(sg * .7, -.2, -1).normalize(); const d1 = f.clone().sub(a), d2 = h.clone().sub(f); this.arm[S] = { l1: d1.length(), l2: d2.length(), r1: frame(d1.normalize(), pole, Qn()).invert().clone(), r2: frame(d2.normalize(), pole, Qn()).invert().clone(), pole, sg } }
    if (b.legL) { this.leg = {}; for (const S of ['L', 'R']) { const a = this.R['leg' + S].p, f = this.R['shin' + S].p, h = this.R['foot' + S].p, pole = V((S === 'L' ? .25 : -.25), 0, 1).normalize(); const d1 = f.clone().sub(a), d2 = h.clone().sub(f); this.leg[S] = { l1: d1.length(), l2: d2.length(), r1: frame(d1.normalize(), pole, Qn()).invert().clone(), r2: frame(d2.normalize(), pole, Qn()).invert().clone(), pole } } }
    // bases da mão: punho (polegar para cima, frente +Z) e palma aberta para cima
    const B = (y, z) => { const x = V().crossVectors(y, z); return Qn().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)) }; this.base = { fistL: B(V(0, 0, 1), V(-1, 0, 0)), openR: B(V(0, 0, 1), V(0, 1, 0)), openL: B(V(0, 0, 1), V(0, 1, 0)), fistR: B(V(0, 0, 1), V(1, 0, 0)) };
    this.grip = { fist: V(0, .15, .085).multiplyScalar(md.hs || 1.12), open: V(0, .13, .03).multiplyScalar(md.hs || 1.12) };
    this.ch = (md.chains || []).map(c => { const seg = c.n.map((n, i) => { const o = b[n]; const nx = c.n[i + 1] ? this.R[c.n[i + 1]].p : V(...c.tip); const r = this.R[n]; const d = nx.clone().sub(r.p), l = d.length(); return { o, r, l, axis: d.normalize(), cur: null, prev: null } }); return { ...c, seg } });
    this.t = 0; this.time = 0; this.speed = md.tempo || 1; this.clip = null; this.blinkT = 2; this.blink = 0; this.root = b.root; this.flap = 1; this.pwV = null; this.evt = null; this.seed = (md.id || 0) * 1.37;
    this.play('idle', true);
  }
  def(c) { const s = this.st[c]; return s ? s.slice() : CH[c] ? Array.from({ length: CH[c][0] }, (_, i) => (c === 'e' || c === 'q' || (c === 'P' && i === 3)) ? 1 : 0) : [] }
  names() { const m = this.info; return { idle: m.idle, enter: m.enter || 'drop', power: m.power, prank: m.prank, win: m.win, brake: m.brake, fin: m.fin, dash: m.fly ? 'flydash' : (m.dash || 'dash'), turn: 'turn', bump: 'bump' } }
  play(state, loop) { this.unwind(); const nm = this.names()[state] || state; let c = (ATOS[this.info.id] || {})[state] || (CLIPS[state] || {})[nm] || Object.values(CLIPS[state] || CLIPS.idle)[0]; if (typeof c === 'function') c = c(this); this.state = state; this.clip = c; this.t = 0; this.loop = loop ?? (state === 'idle' || state === 'dash'); this.done = false; this.hit = false; this.tr = {}; for (const [t, k] of c.k || []) for (const ch in k) (this.tr[ch] ||= []).push([t, k[ch]]); return c.d }
  unwind() { const T2 = 2 * PI; for (const c of ['B', 'L', 'R', 'P']) for (let i = c === 'P' ? 4 : 3; i < (c === 'P' ? 7 : 6); i++) this.x[c][i] -= T2 * Math.round((this.x[c][i] - (this.st[c] ? this.st[c][i] || 0 : 0)) / T2) }
  get dur() { return this.clip.d / (this.clip.free ? 1 : this.speed) }
  target(ch, t) {
    const d = this.def(ch), tr = this.tr[ch]; if (!tr) return d; const D = this.clip.d; let a = [0, null], b = [D, null]; for (const k of tr) { if (k[0] <= t) a = k; else { b = k; break } } if (a[0] >= D) b = a; const g = k => { const o = d.slice(); if (k[1]) for (let i = 0; i < o.length; i++) { const v = k[1][i]; if (v !== undefined && v !== null) o[i] = (ch === 'L' || ch === 'R') && i < 3 ? v + (this.largura > .05 ? (i === 0 ? v * .1 : i === 1 ? -.05 : .06) : 0) : (ch === 'P' && i === 3) ? v : (ch === 'e' || ch === 'q' || ch === 'c' || ch === 'g' || ch === 'P') ? v : d[i] + v } return o };
    const A = g(a), Bv = g(b), s = b[0] - a[0], u = s > 0 ? clamp((t - a[0]) / s, 0, 1) : 1, w = u * u * (3 - 2 * u); return A.map((v, i) => v + (Bv[i] - v) * w)
  }
  solve(cq, root, hip, tg, lim, S, side) { // dois ossos; retorna rotações no espaço do modelo
    const d = v1.copy(tg).sub(hip); let L = d.length(); const mx = (lim.l1 + lim.l2) * .998, mn = abs(lim.l1 - lim.l2) + .02; L = clamp(L, mn, mx); d.normalize(); const pole = V().copy(lim.pole); if (cq) pole.applyQuaternion(cq); if (this.poleUp && lim.sg) pole.y += this.poleUp; const p = pole.addScaledVector(d, -pole.dot(d)).normalize(); const ca = clamp((lim.l1 * lim.l1 + L * L - lim.l2 * lim.l2) / (2 * lim.l1 * L), -1, 1), sa = Math.sqrt(1 - ca * ca); const elbow = V().copy(hip).addScaledVector(d, ca * lim.l1).addScaledVector(p, sa * lim.l1), end = V().copy(hip).addScaledVector(d, L);
    const nrm = p.clone(); const a = elbow.clone().sub(hip).normalize(), c = end.clone().sub(elbow).normalize(); const qa = frame(a, nrm, Qn()).multiply(lim.r1), qb = frame(c, nrm, Qn()).multiply(lim.r2); return { qa: qa.clone(), qb: qb.clone(), elbow, end }
  }
  // avanço rápido usado pela linha do tempo: só calcula as molas, sem posar
  quieto(dt) { this.sim(dt) }
  update(dt) { dt = min(dt, .1); const n = max(1, Math.ceil(dt * 60 - .01)); for (let i = 0; i < n; i++) this.sim(dt / n); this.pose(dt) }
  sim(h) {
    const sp = this.clip.free ? 1 : this.speed; this.t += h * sp; this.time += h; const D = this.clip.d; if (this.clip.hit && !this.hit && this.t >= this.clip.hit) { this.hit = true; this.evt && this.evt('hit', this) } if (this.t >= D) { if (this.loop) { this.t -= D; this.unwind() } else { this.t = D; if (!this.done) { this.done = true; this.evt && this.evt('end', this) } } }
    const tg = {}; for (const c in CH) tg[c] = this.target(c, this.t);
    // camada viva: respiração, peso e flutuação
    const tt = this.time * sp + this.seed, idle = this.clip.live ?? 1, br = sin(tt * 2.1) * idle, f = this.fly; tg.C[0] += br * .018; tg.B[1] += f ? sin(tt * 1.7) * .06 : 0; tg.H[1] += f ? 0 : br * .008 - .004; tg.N[1] += sin(tt * 2.1 - .7) * .018 * idle + (f ? sin(tt * 1.7 - 1) * .025 : 0); tg.N[5] += sin(tt * .9) * .025 * idle; tg.N[4] += sin(tt * .53) * .06 * idle; tg.L[1] += br * .006; tg.R[1] += sin(tt * 2.1 - .5) * .014 * idle; if (f) { tg.B[3] += sin(tt * 1.1) * .03; tg.B[5] += sin(tt * .8) * .035 }
    if (this.clip.f) this.clip.f(this.t, tg, this, tt);
    const W = this.w, fl = this.fluid; for (const c in CH) { const [n, fr, z] = CH[c], x = this.x[c], v = this.v[c], w = 2 * PI * fr * .62 / Math.sqrt(W), zz = clamp(z / fl, .25, 1.2); for (let i = 0; i < n; i++) { v[i] += (w * w * (tg[c][i] - x[i]) - 2 * zz * w * v[i]) * h; x[i] += v[i] * h } }
    this.blinkT -= h; if (this.blinkT < 0) { this.blink = 1; this.blinkT = 1.8 + 3 * abs(sin(this.time * 7.3 + this.seed)) } this.blink = max(0, this.blink - h * 6.5)
  }
  pose(dt) {
    const { b, R, x } = this, set = (n, p, q, s) => { const o = b[n]; if (!o) return; if (p) o.position.copy(p); if (q) o.quaternion.copy(q); if (s) o.scale.copy(s) };
    const X = this._ || (this._ = {}); const B = x.B, H = x.H, C = x.C, N = x.N; const qB = Qn().setFromEuler(e1.set(B[3], B[4], B[5], 'YXZ')); const sq = clamp(x.q[0], this.state === 'enter' || (this.state === 'power' && [23, 57].includes(this.info.id)) ? .45 : .62, 1.7), sw = 1 / Math.sqrt(sq);
    set('body', V(B[0], max(B[1], this.fly ? -9 : -.02), B[2]), qB, V(sw, sq, sw));
    const qH = Qn().setFromEuler(e1.set(H[3], H[4], H[5])), pH = R.hips.p.clone().add(V(H[0], min(H[1], .1), H[2])); set('hips', pH.clone().sub(R.body.p), qH);
    const qCl = Qn().setFromEuler(e1.set(C[0], C[1], C[2])), qC = qH.clone().multiply(qCl), pC = R.chest.p.clone().sub(R.hips.p).applyQuaternion(qH).add(pH); set('chest', null, qCl);
    const up = p => p.clone().sub(R.chest.p).applyQuaternion(qC).add(pC);
    // cabeça suspensa: segue o tronco com atraso próprio
    const qN = Qn().setFromEuler(e1.set(N[3], N[4], N[5], 'YXZ')).premultiply(Qn().slerp(qC, .45)), pN = up(R.head.p).lerp(R.head.p, .25).add(V(N[0], N[1], N[2])); set('head', pN, qN);
    if (b.wisp) { const w0 = up(R.wisp.p), d = pN.clone().add(V(0, -.36, 0).applyQuaternion(qN)).sub(w0), l = max(.05, d.length()); const q = Qn().setFromUnitVectors(V(0, 1, 0), d.normalize()); set('wisp', null, qC.clone().invert().multiply(q).multiply(Qn().setFromAxisAngle(V(0, 1, 0), this.time * 1.6)), V(1, clamp(l / .24, .4, 3), 1)) }
    const palm = {}; for (const S of ['L', 'R']) {
      const c = x[S], lim = this.arm[S], sh = up(R['arm' + S].p); const fist = S === this.side && !this.open[S === 'L' ? 'L' : 'L']; const qh = Qn().setFromEuler(e1.set(c[3], c[4], c[5], 'YXZ')).premultiply(Qn().slerp(qC, .35)).multiply(this.base[(fist ? 'fist' : 'open') + S]); const g = (fist ? this.grip.fist : this.grip.open).clone().applyQuaternion(qh); const bod = up(R.chest.p).sub(R.chest.p).multiplyScalar(.75); const tgt = V(c[0], c[1], c[2]).add(bod).sub(g); const r = this.solve(qC, null, sh, tgt, lim, S);
      set('arm' + S, null, qC.clone().invert().multiply(r.qa)); set('fore' + S, null, r.qa.clone().invert().multiply(r.qb)); set('hand' + S, null, r.qb.clone().invert().multiply(qh)); palm[S] = r.end.clone().add(g); X['q' + S] = qh; const cu = x.c[S === 'R' ? 0 : 1]; if (b[S + '1a'] && !fist) for (const i of [1, 2, 3, 4]) if (b[S + i + 'a']) { const w = sin(this.time * 1.9 + i * .8) * .06 * (1 - cu); const k = -.34 + cu * 1.55 + w; b[S + i + 'a'].quaternion.setFromAxisAngle(v1.set(1, 0, 0), k); b[S + i + 'b'].quaternion.setFromAxisAngle(v1.set(1, 0, 0), k * 1.05) } if (b[S + 'Ta'] && !fist) b[S + 'Ta'].quaternion.setFromEuler(e1.set(cu * .7, 0, cu * .75 * (S === 'R' ? 1 : -1)));
    } this.palm = palm;
    if (this.leg) for (const S of ['L', 'R']) { const c = x[S === 'L' ? 'l' : 'r'], lim = this.leg[S], hp = R['leg' + S].p.clone().sub(R.hips.p).applyQuaternion(qH).add(pH), f0 = R['foot' + S].p; const y0 = max(0, c[1]); const tgt = V(f0.x + c[0], f0.y + y0, f0.z + c[2]); { const dy = f0.y - v3.set(tgt.x * sw, tgt.y * sq, tgt.z * sw).applyQuaternion(qB).y - max(B[1], this.fly ? -9 : -.02); if (dy > 0) tgt.y += min(dy, .3) / sq; } const r = this.solve(null, null, hp, tgt, lim, S); set('leg' + S, null, qH.clone().invert().multiply(r.qa)); set('shin' + S, null, r.qa.clone().invert().multiply(r.qb)); set('foot' + S, null, r.qb.clone().invert().multiply(Qn().setFromEuler(e1.set(c[3], 0, 0))).multiply(R['foot' + S].q)) }
    const bl = 1 - sin(min(1, this.blink) * PI) * .92, ey = max(.06, x.e[0] * bl); for (const n in b) if (n.startsWith('eye')) b[n].scale.set(1, ey, 1); if (b.mouth) b.mouth.scale.set(1 + .06 * (x.e[1] - 1), max(.25, x.e[1]), 1);
    if (b.power) { const P = x.P, qr = X.qR, base = palm.R.clone().add(V(0, .03, (this.info.ph || .46) + sin(this.time * 2.3) * .025).applyQuaternion(qr)); const ab = clamp(P[7], 0, 1), p = base.add(V(P[0], P[1], P[2]).multiplyScalar(1 - ab)).multiplyScalar(1).lerp(V(P[0], P[1], P[2]), ab); const sc = max(.001, P[3]); set('power', p, Qn().setFromEuler(e1.set(P[4] + sin(this.time * 1.3) * .08, P[5] + sin(this.time * .9) * .25, P[6])), V(sc, sc, sc)); this.powerPos = p }
    const m = this.info; if (m.spin) for (const n in m.spin) if (b[n]) { const s = m.spin[n], k = this.time * (1 + (this.state === 'power' ? .8 : 0)); b[n].quaternion.copy(R[n].lq).multiply(Qn().setFromEuler(e1.set(s[0] * k, s[1] * k, s[2] * k))) }
    if (m.osc) for (const n in m.osc) if (b[n]) { const [ax, am, fr, ph, g] = m.osc[n], a = am * sin(this.time * fr + (ph || 0)) + (g || 0) * x.g[0]; b[n].quaternion.copy(R[n].lq).multiply(Qn().setFromEuler(e1.set(ax === 'x' ? a : 0, ax === 'y' ? a : 0, ax === 'z' ? a : 0))) }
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
