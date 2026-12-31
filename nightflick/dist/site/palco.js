// Palco: uma skin, sete estados e câmera livre. Todo estado é reproduzível por passo fixo, então a linha do tempo pode voltar.
import { T, lights } from './look.js'; import { Actor } from './motion.js'; import { Efeitos, eventos, ambiente } from './fx.js'; import { carregarFinal } from './final.js'; import { FINAIS } from './finais.js'; import { Aura, Rastro } from './auras.js';
const { sin, cos, PI, min, max, abs, exp, tan } = Math, faixa = (t, a, b) => min(1, max(0, (t - a) / (b - a))), suave = u => u * u * (3 - 2 * u), DT = 1 / 60;
const SOM_PODER = ["TA-DA!", "BLOOM!", "VWOOM!", "ACTION!", "TWANG!", "WHOOPS!", "BEWM!", "FSSSH!", "VUUM!", "PEW PEW!", "BLOOP!", "SQUISH!", "YARRR!", "SPLASH!", "KA-SPLASH!", "FWIP... SLASH!", "FWOOO!", "ROOOAR!", "FWOOSH!", "KRAKABOOM!", "LIGHTS OUT!", "SHINE!", "FLOAAAT...", "VWOOOM!", "WHEEEE!", "THOOM! KRAK!", "CLINK CLINK!", "TICK... TOCK!", "BY MY ORDER!", "HALLELUJAH!", "FLOOF!", "CHOMP!", "POOF POOF!", "PHEW...", "GLUB BOOM!", "WUB WUB WUB!", "DISCO!", "SHHH...", "FORTISSIMO!", "HOOONK!", "ZIIIP!", "REAP!", "BRRR!", "KRYSTAAAL!", "BOOOO!", "SPLOT!", "SCRIBBLE!", "TOY-OY-OING!", "FLIP FLAP!", "1UP!", "YEEE-HAW!", "JUDGED!", "KRAAACK!", "SLIM! SLAM!", "BZZZT!", "ALL IN!", "BRAVO!", "GONE!", "WHO, ME?", "DOUBLE SIX!", "WOOOO...", "PSSSST!", "KRASH!", "GOOD EVENING!", "LIGHT HO!", "RRROAAAR!", "FLAP FLAP!", "MOOOO!", "RISE!", "HISSSS...", "FORGED!", "KA-BOOM!", "POOF!", "FLOWWW!", "CLICK!", "JUSTICE!", "CHOMP!", "SWEET!", "CLACK CLACK!", "LIIIGHT!", "BEEP. CRUNCH!", "TRICK!", "WEEOOOW!", "BLOOM!", "BROOOM!", "YOUR WISH!"]; SOM_PODER[86] = 'FLUX!';
// transições como acontecem no jogo: um estado entra no outro sem zerar a pose. s: segundos dos trechos que não têm duração própria
export const SEQS = { chega: ['enter', 'idle'], corre: ['idle', 'dash', 'brake', 'idle'], bate: ['idle', 'dash', 'bump', 'idle'], usa: ['idle', 'power', 'idle'], brinca: ['idle', 'prank', 'idle'], vence: ['dash', 'fin', 'win', 'idle'] };
const PASSO = { idle: 1.1, dash: .75 };
export class Palco {
  constructor() {
    const c = this.cena = new T.Scene(); this.luz = lights(c, { r: 3.2 }); this.fx = new Efeitos(c); this.aura = new Aura(c); this.rastro = new Rastro(c, this.fx); this.h = new T.Group(); c.add(this.h); this.disco = this.pedestal(); c.add(this.disco); this.piso = this.ladrilhos(); this.piso.visible = false; c.add(this.piso);
    this.cam = new T.PerspectiveCamera(30, 1, .1, 60); this.v = { yaw: -.32, pitch: .1, d: 8, a: new T.Vector3(0, 1.4, 0) }; this.q = { yaw: -.32, pitch: .1, z: 1 }; this.foco = 'corpo'; this.jogo = false; this.texto = null; this.calmo = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches; this.estado = 'idle'; this.t = 0; this.alt = 2.8;
  }
  pedestal() {
    const g = new T.Group(), p = [[0, 0], [1.42, 0], [1.5, -.02], [1.53, -.07], [1.5, -.13], [1.44, -.15], [1.44, -.24], [1.62, -.27], [1.66, -.33], [1.64, -.42], [0, -.42]].map(q => new T.Vector2(...q)); const m = this.mPed = new T.MeshStandardMaterial({ color: '#335', roughness: .7, envMapIntensity: .3 }), m2 = this.mAro = new T.MeshStandardMaterial({ color: '#caa', roughness: .35, metalness: .7 });
    const b = new T.Mesh(new T.LatheGeometry(p.reverse(), 72), m); b.receiveShadow = true; g.add(b); const a = new T.Mesh(new T.TorusGeometry(1.49, .035, 10, 80), m2); a.rotation.x = PI / 2; a.position.y = -.07; g.add(a);
    const f = new T.InstancedMesh(new T.CapsuleGeometry(.035, .1, 4, 8), m2, 28), M = new T.Matrix4(); for (let i = 0; i < 28; i++) { const w = i / 28 * 2 * PI; f.setMatrixAt(i, M.makeRotationY(w).multiply(new T.Matrix4().makeTranslation(0, -.195, 1.45))); } g.add(f); return g;
  }
  ladrilhos() { const g = new T.Group(), s = new T.Shape(), a = 1.12, r = .14; s.moveTo(-a + r, -a); s.lineTo(a - r, -a); s.quadraticCurveTo(a, -a, a, -a + r); s.lineTo(a, a - r); s.quadraticCurveTo(a, a, a - r, a); s.lineTo(-a + r, a); s.quadraticCurveTo(-a, a, -a, a - r); s.lineTo(-a, -a + r); s.quadraticCurveTo(-a, -a, -a + r, -a); const geo = new T.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3 }).rotateX(PI / 2).translate(0, -.05, 0); this.mLad = [0, 1].map(() => new T.MeshStandardMaterial({ roughness: .75, envMapIntensity: .3 })); for (let x = -2; x < 3; x++) for (let z = -2; z < 3; z++) { const m = new T.Mesh(geo, this.mLad[(x + z) & 1]); m.position.set(x * 2.38, 0, z * 2.38); m.receiveShadow = true; g.add(m); } return g; }
  cores(cor) { const c = new T.Color(cor), h = {}; c.getHSL(h); const S = min(.5, h.s); this.mPed.color.setHSL(h.h, S * .9, .065); this.mAro.color.setHSL(h.h, S, .55); this.mLad[0].color.setHSL(h.h, S * .8, .08); this.mLad[1].color.setHSL(h.h, S * .8, .13); }
  vestir(s, em) {
    this.h.clear(); this.s = s; this.h.add(s.scene); this.em = em; this.a = new Actor(s); this.forma = this.a.st.forma || s.info.shape || 'star'; for (let i = 0; i < 60; i++) this.a.update(DT); const b = new T.Box3(); this.h.position.set(0, 0, 0); this.h.rotation.set(0, 0, 0); s.scene.updateMatrixWorld(true); s.scene.traverse(o => { if (o.isSkinnedMesh) { o.computeBoundingBox(); b.union(o.boundingBox.clone().applyMatrix4(o.matrixWorld)); } }); this.alt = max(2.3, b.max.y); this.larg = max(1.35, min(2, max(-b.min.x, b.max.x))); this.cores(em[0]); this.aura.vestir(s.info.id || 0, em); this.rastro.vestir(s.info.id || 0, em, s); this.tocar('idle');
  }
  // traz os adereços da finalização desta skin
  async preparar() { const id = this.a.info.id; if (this.propsId !== id) this.props = null; const p = await carregarFinal(id); if (this.a.info.id === id) { this.props = p; this.propsId = id; } return p; }
  // duração total do estado, já somando deslocamento ou reação do vilão
  trecho(e) { const a = this.a; return PASSO[e] ?? (e === 'fin' ? max(a_dur(a, 'fin'), this.golpeEm() + FINAIS[a.info.id].d) : a_dur(a, e)); }
  golpeEm() { a_dur(this.a, 'fin'); return this.a.state === 'fin' ? (this.a.clip.hit || 1.1) / (this.a.clip.free ? 1 : this.a.speed) : this.a._g.fin; }
  get dur() { const a = this.a, d = a.dur; if (SEQS[this.estado]) return SEQS[this.estado].reduce((s, e) => s + this.trecho(e), 0); if (this.estado === 'bump') return .4 + a_dur(a, 'bump') + .3; if (this.estado === 'brake') return .62 + a_dur(a, 'brake') + .35; if (this.estado === 'run') return 5.2; if (this.estado === 'fin') return max(d, this.golpe + FINAIS[a.info.id].d + .35); return d; }
  tocar(estado) {
    if (SEQS[estado]) { this.a.state = null; for (const e of SEQS[estado]) this.trecho(e); } this.estado = estado; this.t = 0; this.fx.limpar(11 + (this.s.info.id || 0)); this.h.position.set(0, 0, 0); this.h.rotation.set(0, 0, 0); this.feito = {}; this.rastro.limpar(); const a = this.a; a.evt = null; a.time = 0;
    if (this.inimigo) { this.inimigo.voltar(); this.inimigo.g.visible = false; }
    this.bloco && (this.bloco.visible = estado === 'bump' || estado === 'bate');
    if (SEQS[estado]) this.sequencia(0, true); else if (estado === 'bump') { this.muro(); a.play('dash', true); this.h.rotation.y = PI / 2; this.h.position.x = -2.2; this.reset(); } else if (estado === 'run') { a.play('dash', true); this.pista(0); this.reset(); this.rastro.comecar(a, this.h); }
    else if (estado === 'brake') { this.a.play('dash', true); this.h.rotation.y = PI / 2; this.h.position.x = -3.4; this.reset(); }
    else if (estado === 'fin') { a.play('fin', false); this.golpe = (a.clip.hit || 1.1) / (a.clip.free ? 1 : a.speed); this.h.position.z = -.75; if (this.inimigo) { const e = this.inimigo; e.g.visible = true; e.g.position.set(0, 0, .9); e.g.rotation.y = PI - .5; e.a.time = 0; } }
    else { a.play(estado, estado === 'idle'); if (estado === 'enter') this.reset(); }
    this.a.update(DT);
  }
  muro() { if (!this.bloco) { const m = this.bloco = new T.Mesh(new T.CapsuleGeometry(.3, .5, 6, 20), this.mAro); m.castShadow = true; m.position.set(1.02, .55, 0); this.cena.add(m); } this.bloco.visible = true; }
  // um trecho da sequência: só troca a animação, sem zerar molas nem posição
  sequencia(i, novo) {
    const L = SEQS[this.estado], e = L[i], a = this.a, h = this.h, golpe = this.estado === 'vence'; this.sq = { i, e, t: 0, d: this.trecho(e), x: h.position.x, z: h.position.z, quer: 0 };
    if (novo) { if (golpe) h.position.set(0, 0, -2.5); else if (L.includes('dash')) h.position.set(-1.05, 0, 0); if (golpe && this.inimigo) { const v = this.inimigo; v.g.visible = true; v.g.position.set(0, 0, .9); v.g.rotation.y = PI - .5; v.a.time = 0; } if (this.estado === 'bate') this.muro(); this.sq.x = h.position.x; this.sq.z = h.position.z; }
    a.play(e, e === 'idle' || e === 'dash'); if (novo && e !== 'idle') this.reset(); if (e === 'fin') { this.golpe = (a.clip.hit || 1.1) / (a.clip.free ? 1 : a.speed); this.sq.d = this.trecho(e); }
  }
  passoSeq(dt) {
    const L = SEQS[this.estado], h = this.h, a = this.a, em = this.em, fx = this.fx; let q = this.sq; q.t += dt; if (q.t >= q.d && q.i < L.length - 1) { this.sequencia(q.i + 1); q = this.sq; }
    const u = min(1, q.t / q.d), lado = this.estado !== 'vence', antes = h.position.clone(), fimX = this.estado === 'bate' ? .28 : -.28;
    if (q.e === 'dash') { const k = u * u * (1.6 - .6 * u); if (lado) h.position.x = q.x + (fimX - q.x) * k; else h.position.z = q.z + (-.75 - q.z) * k; }
    else if (q.e === 'brake') h.position.x = q.x + .28 * (1 - exp(-q.t * 13)); else if (q.e === 'bump') h.position.x = q.x - .28 * (1 - exp(-q.t * 6));
    if (q.e === 'brake' || q.e === 'bump') this.uma('tq' + q.i, () => { const s = q.e === 'bump' ? .75 : .1; fx.jato(new T.Vector3(s, q.e === 'bump' ? .8 : .08, 0), 'dust', ['#efe6d6', em[1] || em[0]], { n: 12, vel: 2.4, vida: .5, grav: .5, dir: new T.Vector3(q.e === 'bump' ? -1 : 1, .4, 0), abre: .6 }); this.fala(a.clip.som || 'TAC!', new T.Vector3(.9, 1.1, 0)); });
    const prox = L[q.i + 1], vira = lado && (q.e === 'dash' || (q.e === 'idle' && prox === 'dash' && q.d - q.t < .22) || ((q.e === 'brake' || q.e === 'bump') && u < .55)), alvo = vira ? PI / 2 : 0; h.rotation.y += (alvo - h.rotation.y) * (1 - exp(-dt * (vira ? 22 : 7)));
    if (q.e === 'fin') { const e = this.inimigo; if (e && q.t > this.golpe - .45) e.assustar(); if (q.t >= this.golpe) this.uma('golpe', () => { const p = new T.Vector3(0, .85, .9); if (e) e.finalizar(a.info.id, this.props, this.cena, { yaw: 0, plateia: 1.02, em, forma: this.forma, fx, fala: (x, y, f) => this.fala(x, y, f), heroi: a }); fx.jato(p, this.forma, em, { n: 18, vel: 3.8, vida: .8 }); fx.onda(new T.Vector3(0, .06, .9), em[0], { ate: 1.7 }); }); }
    if (!lado && this.inimigo && !this.inimigo.fora) this.inimigo.passo(dt, true); return h.position.distanceTo(antes);
  }
  // termina a sequência respirando de onde está, sem recomeçar a pose
  assentar() { this.estado = 'idle'; this.t = 0; if (this.bloco) this.bloco.visible = false; if (this.inimigo) this.inimigo.g.visible = false; }
  // pista: uma volta em círculo, para ver o ciclo da corrida, o rastro e a aura de todos os lados
  pista(t) { const w = t * 2 * PI / 2.6, R = 1.75, h = this.h, o = this._o ||= new T.Vector3(); o.copy(h.position); h.position.set(R * sin(w), 0, R * cos(w)); h.rotation.y = w + PI / 2; return min(.3, o.distanceTo(h.position)); }
  reset() { const a = this.a; for (const c in a.x) { a.x[c] = a.target(c, 0); a.v[c].fill(0); } for (const c of a.ch) for (const s of c.seg) s.cur = null; }
  uma(k, f) { if (!this.feito[k]) { this.feito[k] = 1; f(); } }
  fala(txt, p, forte) { if (!this.mudo && this.texto) this.texto(txt, p, forte); }
  passo(dt, posar = true) {
    const a = this.a, fx = this.fx, em = this.em; this.t += dt; const t = this.t;
    let andou = 0; if (SEQS[this.estado]) andou = this.passoSeq(dt); else if (this.estado === 'run') andou = this.pista(t);
    else if (this.estado === 'bump') { const p = .4; if (t < p) this.h.position.x = -2.2 + 2.48 * t / p; else { this.uma('bate', () => { a.play('bump', false); fx.jato(new T.Vector3(.75, .8, 0), 'dust', ['#efe6d6', em[1] || em[0]], { n: 14, vel: 2.6, vida: .5, grav: .5, dir: new T.Vector3(-1, .4, 0), abre: .7 }); this.fala(a.clip.som || 'TUM!', new T.Vector3(.9, 1.2, 0)); }); const u = t - p; this.h.position.x = .28 * exp(-u * 6); this.h.rotation.y = PI / 2 * (1 - suave(faixa(u, .55, 1.1))); } }
    else if (this.estado === 'brake') {
      const p = .62; if (t < p) { const u = t / p; this.h.position.x = -3.4 + 3.4 * u; this.h.position.y = 0; if (((t * 60) | 0) % 5 === 0) fx.jato(new T.Vector3(this.h.position.x - .4, .08, 0), 'dust', ['#efe6d6', em[1] || em[0]], { n: 2, vel: 1, vida: .45, grav: -.4, tam: .7, dir: new T.Vector3(-1, .4, 0), abre: .3 }); }
      else { this.uma('freio', () => { a.play('brake', false); fx.jato(new T.Vector3(.35, .08, 0), 'dust', ['#efe6d6', '#cfc4b4'], { n: 16, vel: 2.8, vida: .6, grav: .5, dir: new T.Vector3(1, .35, 0), abre: .55 }); fx.jato(new T.Vector3(.4, .1, 0), this.forma, em, { n: 9, vel: 2.6, vida: .8 }); fx.onda(new T.Vector3(.1, .05, 0), em[0], { ate: 1.3 }); this.fala(a.clip.som || 'TAC!', new T.Vector3(.9, .9, 0)); }); const u = t - p; this.h.position.x = .3 * (1 - exp(-u * 13)) * (1 - suave(faixa(u, .55, 1.15))); this.h.rotation.y = PI / 2 * (1 - suave(faixa(u, .85, 1.45))); }
    } else if (this.estado === 'fin') {
      const e = this.inimigo; if (e && t > this.golpe - .45) e.assustar();
      if (t >= this.golpe) this.uma('golpe', () => { const p = new T.Vector3(0, .85, .9); if (e) e.finalizar(a.info.id, this.props, this.cena, { yaw: 0, plateia: 1.02, em, forma: this.forma, fx, fala: (x, q, f) => this.fala(x, q, f), heroi: a }); fx.jato(p, this.forma, em, { n: 18, vel: 3.8, vida: .8 }); fx.jato(p, 'spark', ['#fff6dc', em[0]], { n: 10, vel: 4.6, vida: .45, grav: 0, tam: .9 }); fx.onda(new T.Vector3(0, .06, .9), em[0], { ate: 1.7 }); this.fala(a.clip.som || 'POF!', new T.Vector3(0, 2.0, .3), 1); });
      if (e && !e.fora) e.passo(dt, posar);
    } else {
      const h = a.clip.hit; if (this.estado === 'power' && h && t * (a.clip.free ? 1 : a.speed) >= h) this.uma('poder', () => { const p = a.b.power ? a.b.power.getWorldPosition(new T.Vector3()) : new T.Vector3(0, 1.6, .8); fx.jato(p, this.forma, em, { n: 30, vel: 3.4, vida: 1.2, grav: 1.6, raio: .25 }); fx.jato(p, 'spark', ['#fff6dc', em[0]], { n: 10, vel: 4, vida: .5, grav: 0 }); fx.onda(new T.Vector3(0, .05, 0), em[0], { ate: 2.1, vida: .7 }); this.fala(a.clip.som || SOM_PODER[a.info.id] || 'ZUM!', p.clone().add(new T.Vector3(0, .45, 0)), 1); });
    }
    if (posar) a.update(dt); else a.quieto(dt); eventos(a, fx, this.h, em, this.forma); if (a.pisou) { if (this.estado !== 'idle') fx.jato(this.h.localToWorld(new T.Vector3(a.leg[a.pisou].pe.x, .05, a.leg[a.pisou].pe.z)), 'smoke', ['#efe6d6'], { n: 3, vel: .8, vida: .4, grav: -.2, tam: .4, abre: .8, ar: 3 }); a.pisou = null; } if (this.estado === 'idle') ambiente(a.st.amb, a, fx, this.h, em, dt); fx.passo(dt); this.rastro.passo(dt, a, this.h, andou, this.h.rotation.y, posar); this.aura.passo(dt, this.h.position, 1, this.cam, this.estado === 'power' || this.estado === 'win' || this.estado === 'fin' ? 1.4 : this.estado === 'run' ? 1.25 : .85, true, this.larg - 1.35);
  }
  ir(t) { const f = this.estado; this.mudo = true; this.tocar(f); const n = Math.round(t / DT); for (let i = 0; i < n; i++) this.passo(DT, i > n - 24); this.mudo = false; }
  // ---------- câmera
  focar(f) { this.foco = f; this.q.z = 1; this.q.pitch = f === 'rosto' ? .03 : .1; this.q.yaw = { corpo: -.32, rosto: -.16, item: .55, poder: -.7, costas: PI - .35 }[f] ?? -.32; const d = this.v.yaw - this.q.yaw; this.v.yaw -= 2 * PI * Math.round(d / (2 * PI)); this.solta = false; }
  camera(dt, W, H, corte, m = [0, 0, 0, 0]) { // m: margens ocupadas pela interface (topo, direita, base, esquerda)
    const w = Math.max(60, W - m[1] - m[3]), h = Math.max(60, H - m[0] - m[2]); const c = this.cam, asp = w / h, b = this.a?.b; c.aspect = asp; const tv = tan(c.fov * PI / 360), th = tv * asp, wide = this.estado === 'fin' || this.estado === 'brake', fit = (a, l) => max(a / tv, l / th) + .5; const alvo = new T.Vector3(0, this.alt * .5 + .02, 0); let d, yaw = this.q.yaw, pitch = this.q.pitch;
    const osso = n => b?.[n] ? b[n].getWorldPosition(new T.Vector3()) : null;
    if (this.jogo) { alvo.set(0, .9, 0); d = fit(2.5, 2.5); pitch = .86; yaw = 0; }
    else if (this.estado === 'run') { alvo.set(0, 1.25, 0); d = fit(2.35, 3.0); pitch = this.solta ? pitch : .3; }
    else if (this.foco === 'rosto') { alvo.copy(osso('head') || alvo).y += .06; d = fit(.8, .74); } else if (this.foco === 'item') { const p = osso('hand' + (this.s?.info.itemSide || 'L')); if (p) alvo.copy(p); alvo.y += .1; d = fit(.72, .72); } else if (this.foco === 'poder') { const p = osso('handR'), q = osso('power'); if (p) alvo.copy(p); if (q) alvo.lerp(q, .5); d = fit(.68, .68); }
    else { const alto = ['power', 'win', 'enter'].includes(this.estado) ? .34 : 0; alvo.y += alto; let meia = this.alt * .5 + .22 + alto; if (alto) { const cb = osso('head'), pw = osso('power'), topo = max(cb ? cb.y + 1.02 : 0, pw ? pw.y + .5 * max(1, b.power.getWorldScale(new T.Vector3()).y) : 0), sobra = topo - (alvo.y + meia); if (sobra > 0) { alvo.y += sobra * .5; meia += sobra * .5; } } d = fit(meia, wide ? 2.2 : this.larg + .12); }
    if (wide && !this.jogo && !this.solta && (this.foco === 'corpo')) { yaw = this.estado === 'fin' ? 1.02 : .12; pitch = .14; if (this.estado === 'fin') alvo.z += .12; }
    d *= this.q.z; const k = corte ? 1 : 1 - exp(-dt * 7), v = this.v; if (!isFinite(v.d)) v.d = d; v.yaw += (yaw - v.yaw) * k; v.pitch += (pitch - v.pitch) * k; v.d += (d - v.d) * k; v.a.lerp(alvo, k); c.position.set(v.a.x + sin(v.yaw) * cos(v.pitch) * v.d, max(.06, v.a.y + sin(v.pitch) * v.d), v.a.z + cos(v.yaw) * cos(v.pitch) * v.d); c.lookAt(v.a); if (this.fx.treme > 0 && !this.calmo) { const k = this.fx.treme, w = performance.now() * .05; c.position.x += sin(w * 1.7) * k; c.position.y += sin(w * 2.3 + 1) * k; } c.setViewOffset(w, h, -m[3], -m[0], W, H);
    { const p = this.jogo || this.estado === 'run'; this.disco.visible = !p; this.piso.visible = p; } const sm = this.luz.key.shadow; if (sm) sm.autoUpdate = true;
  }
  girar(dx, dy) { if (this.jogo) return; if (!this.solta) { this.q.yaw = this.v.yaw; this.q.pitch = this.v.pitch; this.solta = true; } this.q.yaw -= dx * .009; this.q.pitch = min(1.25, max(-.35, this.q.pitch + dy * .006)); }
  zoom(f) { this.q.z = min(1.7, max(.3, this.q.z * f)); }
}
function a_dur(a, e) { if (a.state === e) return a.dur; const n = a.names()[e]; a._d ||= {}; return a._d[e] ||= (() => { const s = { c: a.clip, t: a.t, st: a.state, l: a.loop, tr: a.tr, dn: a.done, h: a.hit }; a.play(e); const d = a.dur; (a._g ||= {})[e] = (a.clip.hit || 1.1) / (a.clip.free ? 1 : a.speed); a.clip = s.c; a.t = s.t; a.state = s.st; a.loop = s.l; a.tr = s.tr; a.done = s.dn; a.hit = s.h; return d; })(); }
