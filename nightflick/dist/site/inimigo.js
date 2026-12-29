// Sombra: reage a cada tipo de finalização com pantomima de desenho animado
import { T } from './look.js'; import { Actor } from './motion.js';
const { sin, cos, PI, min, max, abs, exp } = Math, faixa = (t, a, b) => min(1, max(0, (t - a) / (b - a))), suave = u => u * u * (3 - 2 * u);
export const REACAO = { smash: 'esmaga', clamp: 'esmaga', squeeze: 'esmaga', magma: 'queima', slash: 'corta', cards: 'corta', laser: 'voa', blast: 'voa', pulse: 'voa', implode: 'some', bite: 'engole', lasso: 'laco', snap: 'congela' };
export const SOM = { smash: 'PLAFT!', clamp: 'CRAC!', squeeze: 'NHEC!', magma: 'FUÁÁ!', slash: 'TCHAC!', cards: 'ZUPT!', laser: 'ZAAAP!', blast: 'BUUM!', pulse: 'VUUUM!', implode: 'FLUP!', bite: 'NHAC!', lasso: 'VUPT!', snap: 'CLIC!' };
export const DURA = { esmaga: 1.5, queima: 1.6, corta: 1.5, voa: 1.35, some: .9, engole: .6, laco: 1.5, congela: 1.6 };
export class Inimigo {
  constructor(s, esc = .62) { this.s = s; this.a = new Actor(s); this.a.info.tempo = 1; this.g = new T.Group(); this.in = new T.Group(); this.in.add(s.scene); this.g.add(this.in); this.esc = esc; this.g.scale.setScalar(esc); this.mat = []; s.scene.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); this.mat.push(o.material); } }); this.seed = Math.random() * 9; this.voltar(); }
  voltar() { this.tipo = null; this.t = 0; this.fora = false; this.g.visible = true; this.in.position.set(0, 0, 0); this.in.rotation.set(0, 0, 0); this.in.scale.set(1, 1, 1); this.susto = 0; for (const m of this.mat) { m.color.set('#ffffff'); m.emissiveIntensity = 1.25; } this.a.play('idle', true); }
  assustar() { if (this.susto) return; this.susto = 1; this.a.play('prank', true); }
  // alvo: ponto local (em relação ao inimigo) para onde ele é puxado; para trás = +Z do golpe
  reagir(tipo, alvo) { this.tipo = tipo; this.t = 0; this.alvo = alvo || new T.Vector3(); this.a.play('idle', true); }
  passo(dt, fx, cores, estilo) {
    if (this.fora) return; const a = this.a, i = this.in, t = this.t += dt;
    if (!this.tipo) { if (this.susto) { i.position.x = sin(t * 46) * .018; i.position.z = -.12 * suave(faixa(t, 0, .3)); a.x.e[0] = 1.4; a.v.e[0] = 0; } a.update(dt); return; }
    const fim = DURA[this.tipo], y0 = this.g.getWorldPosition(new T.Vector3()); let poof = t >= fim;
    a.x.e[0] = 1.5;
    if (this.tipo === 'esmaga') { const k = t < .07 ? 1 - .86 * faixa(t, 0, .07) : t < .85 ? .14 + .05 * exp(-(t - .07) * 7) * sin((t - .07) * 38) : .14 + .75 * suave(faixa(t, .85, 1)) + .25 * exp(-(t - 1) * 5) * sin((t - 1) * 26) * (t > 1); i.scale.set(1 + (1 - k) * .75, max(.1, k), 1 + (1 - k) * .75); if (t > 1) i.rotation.y = (t - 1) * 5; }
    else if (this.tipo === 'corta') { const u = max(0, t - .22); if (t < .22) i.position.x = sin(t * 90) * .03; else { i.rotation.y = 22 * (1 - exp(-u * 2.2)) / 2.2 * 1.3; i.rotation.z = .35 * sin(u * 9) * min(1, u * 3); i.position.y = .5 * sin(min(1, u / 1.1) * PI); const k = 1 - .9 * suave(faixa(t, 1.05, 1.5)); i.scale.set(k, k, k); } }
    else if (this.tipo === 'voa') { const u = faixa(t, .06, fim), k = 1 - .93 * u ** 1.6; i.position.set(0, 1.1 * 4 * u * (1 - u * .35), -7.5 * u); i.rotation.x = -14 * u; i.scale.set(k, k, k); }
    else if (this.tipo === 'some') { const u = faixa(t, .1, fim), q = u * u; i.rotation.y = 18 * u * u; i.position.copy(this.alvo).multiplyScalar(q); const k = 1 - .97 * q; i.scale.set(k * (1 - .4 * sin(u * PI)), k * (1 + .7 * sin(u * PI)), k); }
    else if (this.tipo === 'engole') { const q = suave(faixa(t, 0, .22)); i.position.copy(this.alvo).multiplyScalar(q); const k = 1 - .95 * q; i.scale.set(k, k * (1 + .6 * sin(q * PI)), k); }
    else if (this.tipo === 'laco') { const q = suave(faixa(t, .1, .35)); i.position.copy(this.alvo).multiplyScalar(.34 * q); i.scale.set(1 - .32 * q, 1 + .16 * q, 1 - .32 * q); i.rotation.y = sin(t * 24) * .3 * q * (t < .95); if (t > .95) { const u = faixa(t, .95, fim); i.position.y = 5 * u; i.rotation.x = 10 * u; i.scale.multiplyScalar(1 - .8 * u); } }
    else if (this.tipo === 'congela') { for (const m of this.mat) { m.color.set('#ffffff').lerp(new T.Color(cores[0]), .75 * faixa(t, 0, .2)); m.emissiveIntensity = 1.25 * (1 - .7 * faixa(t, 0, .2)); } i.position.x = t > 1 ? sin(t * 80) * .03 * faixa(t, 1, fim) : 0; const p = 1 + .1 * exp(-t * 9) * sin(t * 40); i.scale.set(p, 2 - p, p); }
    else if (this.tipo === 'queima') { const u = faixa(t, 0, .85), c = faixa(t, 0, .25); i.position.y = 3.1 * 4 * u * (1 - u) * .62; i.rotation.y = 12 * u; for (const m of this.mat) m.color.set('#ffffff').lerp(new T.Color('#3a2a26'), c); if (t > .85) { const k = .25 + .75 * (1 - exp(-(t - .85) * 9) * abs(cos((t - .85) * 12))); i.scale.set(1.5 - .5 * k, k, 1.5 - .5 * k); } if (((t * 30) | 0) % 3 === 0 && t < .9) fx.jato(y0.clone().add(new T.Vector3(0, i.position.y * this.esc + .2, 0)), 'flame', cores, { n: 2, vel: 1, vida: .5, grav: -1, tam: .9 }); }
    if (this.tipo !== 'congela') a.update(dt); else if (t < .05) a.update(dt);
    if (poof) { this.fora = true; this.g.visible = false; const p = i.getWorldPosition(new T.Vector3()).add(new T.Vector3(0, .5 * this.esc, 0)); const dentro = this.tipo === 'engole' || this.tipo === 'some'; fx.jato(p, 'goo', ['#4a3258', '#33223f', '#6d4a86'], { n: dentro ? 8 : 18, vel: 2.4, vida: .8, tam: .9 }); fx.jato(p, estilo, cores, { n: dentro ? 10 : 18, vel: 3, vida: 1, grav: 2.4 }); fx.jato(p, 'film', ['#17101c', '#e9dcc0'], { n: 8, vel: 2.6, vida: 1.1, tam: .8 }); }
  }
}
