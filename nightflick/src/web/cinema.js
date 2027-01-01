// Final Cut: a cena de tela inteira que só o último inimigo da fase recebe. Íris de cinema para acertar o tempo e, depois, a cena própria da skin (cenas-*.js), com palco e cortes de câmera dela.
import { T } from './look.js'; import { CENAS } from './cenas.js'; import { Cena } from './cena.js';
const { sin, cos, PI, min, max, abs, exp, tan } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), macio = u => (u = min(1, max(0, u)), u * u * (3 - 2 * u)), sorte = i => { const s = sin(i * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };
export class Cinema {
  constructor(jogo) {
    this.j = jogo; this.ativo = false; this.tempo = 1; this.v = null;
    const g = this.g = new T.Group(); g.visible = false; jogo.cena.add(g);
  }
  // leitura para a interface: raio da íris e a faixa certa, de 0 a 1
  get iris() { return this.mira ? { r: this.mira.r, a: this.mira.a, tol: this.mira.tol } : null; }
  toque() { if (this.mira && this.mira.t > .25) this.mira.fim = true; else if (this.ativo && this.rel > 1) this.pular = true; }
  *rodar(q, d) {
    const j = this.j, a = j.a, id = a.info.id, fx = j.fx, h = j.h, em = j.em, pos = h.position.clone(), rot = j.rot, qp = q.g.position.clone(); this.pular = false; this.rel = 0; this.ativo = true;
    // ---- a íris: aproxima, tudo para, um toque decide
    const lado = V(-cos([-PI / 2, PI, 0, PI / 2][d]), 0, sin([-PI / 2, PI, 0, PI / 2][d])), meio = pos.clone().lerp(qp, .5).setY(.5); a.play('idle', true); q.assustar();
    const M = this.mira = { t: 0, r: 1, a: .26 + .3 * sorte(id * 3.7 + (j.f || 0) * 1.9 + j.st.n), tol: .06, fim: false }; j.palcoTela?.('mira', { alvo: M.a, tol: M.tol }); const yawM = Math.atan2(lado.x, lado.z), yM = abs(yawM) > 1.6 ? yawM + PI : yawM; this.v = { alvo: meio, yaw: yM * .55, pitch: .3, alt: .78, larg: .72, k: 7 };
    while (!M.fim && M.t < 7.2) { M.t += j.dtReal; const u = (M.t / 1.8) % 1; M.r = 1 - .92 * u; if (this.direto) { M.r = M.a; M.fim = true; } if (j.demo && M.t > 1.9 && abs(M.r - M.a) < .03) M.fim = true; j.palcoTela?.('raio', M.r); yield; }
    const bom = M.fim && abs(M.r - M.a) <= M.tol * 1.15; this.mira = null; j.nota = bom ? 'cut' : 'ok'; j.palcoTela?.('decidiu', bom); if (!bom) { yield* this.espera(.35); this.fechar(false); return false; }
    // ---- a cena da skin
    yield* this.espera(.28); const some = [j.cen.g, j.b, ...j.v_.filter(e => e !== q).map(e => e.g)].map(o => [o, o.visible]); for (const [o] of some) o.visible = false; fx.limpar(7 + id); this.g.visible = true; j.nitido(true); j.palcoTela?.('faixa', true); q.susto = 0; q.assustar();
    const c = this.cena = new Cena(id, q, j.props, j.cena, { em, forma: j.forma, fx, fala: (x, p, f) => { if (!this.pular) j.texto?.(x, p, f); }, heroi: a, jogo: j }), D = CENAS[id], ft = D.f ?? D.d - 1.5; q.fim = c; q.vel = 1; let tit = false, cl = -1; this.desfaz = () => { for (const [o, v] of some) o.visible = v; };
    while (!c.acabou) {
      if (this.pular && !tit) { while (c.t < ft && !c.acabou) { q.passo(1 / 30); fx.passo(1 / 30); } this.pular = false; } const [p, novo, u, dur] = c.plano(), [, alvo, yaw, pitch, alt, para = {}] = p, k = c.k, al = c.onde(alvo), lg = .6 * (c.def.lg && alt > .95 ? c.def.lg : 1); if (alvo === 'W') al.set(h.position.x * (c.def.lg ? .42 : .55), max(.78 * k, h.position.y + .5 * k), h.position.z * .5); if (alvo === 'E' || alvo === 'e') al.y = max(al.y, .12 * k);
      if (novo) { this.corte({ alvo: al, yaw, pitch, alt: alt * k * .8, larg: alt * k * lg, k: 5 }); const drift = para.yaw === undefined && para.alt === undefined && para.pitch === undefined ? { yaw: yaw + (cl % 2 ? .1 : -.1), alt: alt * k * .74, ...(c.def.lg ? { larg: alt * k * lg * .94 } : {}) } : { ...para, ...(para.alt ? { alt: para.alt * k * .8, larg: para.alt * k * lg } : {}) }; this.v.para = drift; this.v.dur = dur; cl++; } else if (typeof alvo === 'string') this.v.alvo.lerp(al, .16);
      c.foco = alvo; this.treme = fx.treme * .5; if (!tit && c.t >= ft) { tit = true; if (!D.sw) { a.speed = a.info.tempo || 1; a.play('win', true); } j.palcoTela?.('titulo', { golpe: D.n }); fx.jato(h.position.clone().setY(h.position.y + .1), j.forma, [...em, '#fff3d8'], { n: 26, vel: 5.4, vida: 1.6, grav: 4, dir: V(0, 1, 0), abre: .5 }); } if (tit && this.pular) break; if (a.done && a.state !== 'idle' && !tit) a.play('idle', true); yield;
    }
    let r = 0; while (r < 1.1 && !this.pular) { r += j.dtReal; yield; } j.palcoTela?.('fecha'); yield* this.espera(.3); this.solta(); q.fora = true; q.g.visible = false; q.g.position.copy(qp); h.position.copy(pos); j.rot = j.alvoRot = rot; a.speed = a.info.tempo || 1; a.play('idle', true); fx.limpar(3); this.fechar(true); return true;
  }
  solta() { const c = this.cena; this.cena = null; if (!c) return; if (c.e.fim === c) c.e.fim = null; c.largar(); this.desfaz?.(); this.g.visible = false; this.j.nitido(false); this.j.fx.treme = 0; }
  fechar(foi) { this.ativo = false; this.tempo = 1; this.v = null; this.treme = 0; this.mira = null; this.j.v.d = foi ? NaN : this.j.v.d; this.j.palcoTela?.('fim'); }
  largar() { if (!this.ativo && !this.g.visible) return; this.solta(); this.g.visible = false; this.j.nitido(false); this.j.h.visible = true; for (const o of [this.j.cen?.g, this.j.b]) if (o) o.visible = true; this.fechar(true); }
  *espera(s) { let t = 0; while (t < s) { t += this.j.dtReal; yield; } }
  corte(v) { this.v = { ...v, alvo: v.alvo.clone(), corta: true }; }
  passo(dt) { if (this.ativo) this.rel += dt; }
  camera(dt, W, H, dens) {
    const c = this.j.cam, v = this.v, asp = W / H; c.fov = this.g.visible ? 38 : 30; const tv = tan(c.fov * PI / 360); c.aspect = asp; for (const k of ['yaw', 'pitch', 'alt', 'larg']) if (v.para?.[k] !== undefined) v[k] += (v.para[k] - v[k]) * (1 - exp(-dt * 1.3)); const d = max(v.alt / tv, v.larg * (asp < .9 && v.retrato || 1) / (tv * asp)) + .2, s = this.s ||= { a: V(), d: 5, yaw: 0, pitch: 0 }, k = v.corta ? 1 : 1 - exp(-dt * v.k); if (v.corta === undefined && !s.vivo) { s.a.copy(this.j.v.a); s.d = this.j.v.d; s.yaw = 0; s.pitch = this.j.v.pitch; } s.vivo = true; v.corta = false;
    if (!isFinite(s.d + s.a.x)) { s.a.copy(v.alvo); s.d = d; } s.a.lerp(v.alvo, k); s.d += (d - s.d) * k; s.yaw += (v.yaw - s.yaw) * k; s.pitch += (v.pitch - s.pitch) * k; const tr = this.j.calmo ? 0 : this.treme || 0, w = performance.now() * .06; c.position.set(s.a.x + sin(s.yaw) * cos(s.pitch) * s.d + sin(w * 1.7) * tr, max(.07, s.a.y + sin(s.pitch) * s.d + sin(w * 2.3) * tr), s.a.z + cos(s.yaw) * cos(s.pitch) * s.d); c.lookAt(s.a); c.clearViewOffset(); c.updateProjectionMatrix();
  }
}
