// Peças da missão dos Enigmas CK (selos, terminais, conexões, sinais, pinos, saídas) e célula de energia da Operação Sentinela.
// Só mostra o que regras.js decidiu: não sabe resolver nem muda o resultado.
import { T } from './look.js'; import { todos } from './regras.js';
const { PI, sin, cos, min, max } = Math, V = (x, y, z) => new T.Vector3(x, y, z);
const ESTILO = {
  sol: { cor: '#ffc247', lados: 32, fala: ['DING', 'DANG', 'DONG', 'DIIING'], quebra: 'WRONG NOTE' }, tela: { cor: '#c05cff', lados: 4, fala: ['BOOT 1', 'BOOT 2', 'BOOT 3', 'BOOT 4'], quebra: 'REBOOT' },
  rede: { cor: '#39c4ff', lados: 6, fala: ['LINKED', 'LINKED', 'LINKED', 'LINKED', 'LINKED'], quebra: '?' }, sinal: { cor: '#49e0a4', lados: 32, fala: ['IN SYNC', 'IN SYNC', 'IN SYNC'], quebra: '?' },
  oficina: { cor: '#ffb81c', lados: 6, fala: [], quebra: '' }, placa: { cor: '#ffd76a', lados: 32, fala: [], quebra: '?' }, feitos: { cor: '#49e0a4', lados: 32, fala: [], quebra: '' },
}, PLACA = { SINISTRA: ['#2fa84a', '#ffffff', '\u2190'], DESTRA: ['#f6f4ee', '#26303a', '\u2192'], DRITTO: ['#e03b34', '#ffffff', '\u2191'] }, FEITO = { carro: 'CAR', susto: 'SCARE', cristal: 'CRYSTAL', disco: 'TURNTABLE', trem: 'TRAIN', armario: 'LOCKER' };
const luz = (cor, op = 1) => new T.MeshBasicMaterial({ color: cor, transparent: op < 1, opacity: op, depthWrite: op >= 1, toneMapped: false }), solido = cor => new T.MeshStandardMaterial({ color: cor, roughness: .55, metalness: .15 });
function letreiro(t, [fundo, tinta, seta]) { const c = document.createElement('canvas'); c.width = 384; c.height = 128; const g = c.getContext('2d'); g.fillStyle = fundo; g.beginPath(); g.roundRect(4, 4, 376, 120, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = tinta; g.stroke(); g.fillStyle = tinta; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 56px system-ui,sans-serif'; g.fillText(`${seta} ${t}`, 192, 68, 340); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 4; return new T.MeshBasicMaterial({ map: x, transparent: true, toneMapped: false }); }
export class Missao {
  constructor(j, F) {
    this.j = j; this.F = F; this.g = new T.Group(); j.b.add(this.g); this.E = ESTILO[F.estilo] || ESTILO.rede; this.casas = []; this.mi = 0; const M = F.mi, em = i => j.pt(i, .02);
    const malha = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
    if (F.energia !== undefined) { const g = this.energia = new T.Group(); this.cel = malha(g, new T.OctahedronGeometry(.15, 0).scale(.8, 1.35, .8), new T.MeshStandardMaterial({ color: '#bff6ff', emissive: '#18bfe8', emissiveIntensity: 1.1, roughness: .15, transparent: !!j.energiaJa, opacity: j.energiaJa ? .35 : 1 })); this.aro = malha(g, new T.TorusGeometry(.25, .018, 8, 36), luz('#47dcf9', j.energiaJa ? .3 : 1)); this.cel.castShadow = !j.energiaJa; g.position.copy(j.pt(F.energia, .42)); this.g.add(g); }
    if (!M) return; const q = this.E, m = F.mapa.join('').replace('@', '.');
    (M.casas || []).forEach((i, k) => {
      const g = new T.Group(), c = { g, k, i, luz: luz(q.cor), num: luz(q.cor), acesa: 0, alvo: 0 }, pisa = m[i] === '.' || m[i] === 'T'; g.position.copy(em(i)); c.base = new T.Color(q.cor).multiplyScalar(.5); c.cheia = new T.Color(q.cor); c.clara = new T.Color(q.cor).lerp(new T.Color('#ffffff'), .45); c.num.color.copy(c.clara);
      const b = malha(g, new T.CylinderGeometry(.4, .43, .05, q.lados).rotateY(q.lados === 4 ? PI / 4 : 0), solido('#1b2030'), 0, .02); b.receiveShadow = true; malha(g, new T.TorusGeometry(.35, .03, 8, q.lados === 4 ? 4 : q.lados === 6 ? 6 : 40).rotateX(PI / 2).rotateY(q.lados === 4 ? PI / 4 : 0), c.luz, 0, .055);
      if (F.estilo === 'sol') for (let a = 0; a < 8; a++) malha(g, new T.ConeGeometry(.045, .1, 3).rotateX(PI / 2).rotateY(a * PI / 4), c.luz, .46 * sin(a * PI / 4), .03, .46 * cos(a * PI / 4));
      // em sequência, cada casa mostra o próprio número em pontos de luz
      if (pisa) { const n = M.ordem ? k + 1 : 1; for (let a = 0; a < n; a++) { const w = n === 1 ? 0 : a / n * 2 * PI; malha(g, M.ordem ? new T.SphereGeometry(.066, 12, 8).scale(1, .5, 1) : new T.TorusGeometry(.12, .03, 8, 24).rotateX(PI / 2), c.num, n === 1 ? 0 : .175 * sin(w), .06, n === 1 ? 0 : -.175 * cos(w)); } } else if (M.ordem) for (let a = 0; a <= k; a++) malha(g, new T.SphereGeometry(.058, 10, 8), c.num, (a - k / 2) * .13, .08, .4);
      c.feixe = malha(g, new T.CylinderGeometry(.3, .36, 1.1, 24, 1, true), new T.MeshBasicMaterial({ color: q.cor, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }), 0, .58); c.feixe.visible = false; this.g.add(g); this.casas.push(c);
    });
    this.saidas = [M.saida, ...(M.falsas || [])].filter(i => i !== undefined).map((i, k) => {
      const g = new T.Group(), cor = M.placas ? '#ffe9a0' : q.cor, o = { g, i, certa: !k, luz: luz(cor), seta: luz(new T.Color(cor).lerp(new T.Color('#ffffff'), .5)), base: new T.Color(cor).multiplyScalar(.5), cheia: new T.Color(cor) }; g.position.copy(em(i)); malha(g, new T.CylinderGeometry(.43, .46, .045, 32), solido(new T.Color(cor).lerp(new T.Color('#2c3350'), .55)), 0, .018); malha(g, new T.TorusGeometry(.42, .05, 8, 36, PI).scale(1, 1.25, 1), o.luz, 0, .06, -.3); for (const s of [-1, 1]) malha(g, new T.CylinderGeometry(.035, .05, .1, 10), solido('#39435a'), s * .42, .05, -.3);
      o.veu = malha(g, new T.CircleGeometry(.4, 30, 0, PI).scale(1, 1.25, 1), new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: .1, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }), 0, .06, -.31); const n = M.placas?.[k]; if (n) { const s = malha(g, new T.PlaneGeometry(1.08, .36), letreiro(n, PLACA[n]), 0, .8, -.27); s.rotation.x = -.35; s.renderOrder = 3; } for (let a = 0; a < 3; a++) malha(g, new T.ConeGeometry(.07, .09, 3).rotateX(-PI / 2).scale(1, .3, 1), o.seta, 0, .05, .22 - a * .16); this.g.add(g); return o;
    });
  }
  get aberta() { const s = this.j.st; return !!this.F.mi && this.mi === todos(this.F.mi) && !s.v.some(e => e.h > 0 && e.t !== 'gato'); }
  poe(s) { this.mi = s.mi; for (const c of this.casas) c.alvo = s.mi >> c.k & 1; if (this.energia) { this.energia.visible = !s.en; this.energia.scale.setScalar(1); this.pegando = 0; } }
  // devolve true quando o acontecimento é da missão
  ouve(e) {
    const j = this.j, fx = j.fx, M = this.F.mi, q = this.E; if (e.t === 'energia') { this.pegando = 1e-3; const p = j.pt(e.i, .5); fx.jato(p, 'gota2', ['#47dcf9', '#ffffff', '#8fefff'], { n: 20, vel: 3, grav: 1 }); fx.onda(j.pt(e.i, .08), '#47dcf9', { ate: 1.6 }); j.texto?.('BZZT!', j.pt(e.i, 1.2)); j.pegouEnergia?.(); return true; }
    if (!M) return false; if (e.t === 'selo') { const c = this.casas[e.k]; this.mi |= 1 << e.k; c.alvo = 1; c.pulso = 1; fx.onda(j.pt(e.i, .09), q.cor, { ate: 1.8 }); fx.jato(j.pt(e.i, .3), 'brilho', [q.cor, '#ffffff'], { n: 14, vel: 2.6, grav: 0, vida: .6 }); j.texto?.(M.diz?.[e.n - 1] || q.fala[e.n - 1] || 'ON', j.pt(e.i, 1.2), e.n === this.casas.length ? 1 : 0); return true; }
    if (e.t === 'quebrou') { this.mi = 0; for (const c of this.casas) { if (c.alvo) fx.jato(j.pt(c.i, .2), 'smoke', ['#8a8498', '#4a4658'], { n: 7, vel: 1.2, vida: .6 }); c.alvo = 0; } j.texto?.(q.quebra, j.pt(e.i, 1.2)); j.tremor = .05; return true; }
    if (e.t === 'apagado') { this.casas[e.k].pulso = .5; j.texto?.(M.ritmo ? 'OFF BEAT' : 'NOT YET', j.pt(e.i, 1.1)); return true; }
    if (e.t === 'feito') { const n = M.feitos; j.texto?.(`${FEITO[n[e.k]]}!`, j.h.position.clone().setY(1.5)); fx.onda(j.h.position.clone().setY(.1), q.cor, { ate: 1.5 }); return true; }
    if (e.t === 'saida') { fx.jato(j.pt(e.i, .4), 'brilho', [q.cor, '#ffffff'], { n: 24, vel: 3.4, grav: 0 }); return true; } if (e.t === 'viaErrada') { j.texto?.('WRONG WAY', j.pt(e.i, 1.3), 1); return true; } return false;
  }
  passo(dt, t, s) {
    for (const c of this.casas) { c.acesa += (c.alvo - c.acesa) * (1 - Math.exp(-dt * 9)); c.pulso = max(0, (c.pulso || 0) - dt * 2); c.luz.color.lerpColors(c.base, c.cheia, min(1, c.acesa + c.pulso + (c.alvo ? 0 : .12 + .1 * sin(t * 2.4 + c.k)))); c.feixe.visible = c.acesa > .02; c.feixe.material.opacity = .2 * c.acesa + .3 * c.pulso * c.alvo; }
    if (this.saidas?.length) { const ab = this.aberta || this.F.mi.falsas && this.mi === todos(this.F.mi); for (const o of this.saidas) { o.luz.color.lerpColors(o.base, o.cheia, ab ? .85 + .15 * sin(t * 5) : .25); o.veu.material.opacity = ab ? .34 + .1 * sin(t * 5) : .16; } }
    const g = this.energia; if (g?.visible) { if (this.pegando) { this.pegando = min(1, this.pegando + dt * 2.2); g.position.y = .42 + 1.3 * this.pegando; g.scale.setScalar(max(.01, 1 - this.pegando ** 3)); g.rotation.y += dt * 18; if (this.pegando >= 1) g.visible = false; } else if (!s.en) { g.position.y = .42 + .05 * sin(t * 2.6); this.cel.rotation.y = t * 1.3; this.aro.rotation.set(1.1 + .3 * sin(t * 1.7), t * 1.9, 0); } }
  }
}
