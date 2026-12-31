// Peças vivas das Skins Secretas CK: barbatanas, chamas e luz da armadura. Só aparência; a posição na grade continua sendo da engine.
import { T } from './look.js';
const { sin, cos, exp, max, min, abs, PI } = Math, E = new T.Euler(), Q = new T.Quaternion();
const ss = u => (u = min(1, max(0, u)), u * u * (3 - 2 * u)), janela = (t, a, b, c, d) => ss((t - a) / (b - a)) * (1 - ss((t - c) / (d - c)));
// [abre (para o lado), varre (para trás), chama, luz] em função do estado e do tempo dele
const ALVO = {
  idle: (t, a) => { const w = a.time; return [.1 + .07 * sin(w * 1.7) + .04 * sin(w * 2.9 + 1), .05 * sin(w * 1.25 + .6), .72 + .1 * sin(w * 3.1), .94 + .08 * sin(w * 2.1)]; },
  enter: t => t < .8 ? [-.05, .55, 1.9, 1.15] : t < 1.3 ? [.75, -.3, 1.6 * (1 - ss((t - .95) / .35)) + .7, 1.35] : [.2, 0, .75, 1],
  power: t => { const c = ss(t / .7) * (1 - ss((t - .95) / .1)), s = janela(t, .92, 1.0, 1.15, 1.6); return [.2 - .35 * c + .9 * s, .25 * c - .3 * s, .7 + .5 * c + 1.1 * s, 1 + .55 * c * (1 + .25 * sin(t * 34)) + 1.1 * s]; },
  prank: t => [.1 + .12 * janela(t, .25, .4, 1.15, 1.35) * sin(t * 21), .1 * janela(t, 1.1, 1.3, 1.5, 1.7), .7, 1],
  win: t => { const s = janela(t, .55, .8, 1.9, 2.4); return [.1 + 1.0 * s + .06 * s * sin(t * 9), -.2 * s, .7 + 1.4 * s + .15 * s * sin(t * 26), 1 + .5 * s]; },
  brake: t => { const s = janela(t, 0, .1, .22, .46); return [.15 + .85 * s, -.55 * s, .55 + .9 * s, 1 + .3 * s]; },
  bump: t => { const s = 1 - ss((t - .1) / .65), f = sin(t * 71) * sin(t * 43 + 1); return [.1 + .5 * s * sin(t * 30), .3 * s * sin(t * 24 + 1), .7 * (1 - s) + s * (.35 + .5 * max(0, f)), 1 - .55 * s + .5 * s * f]; },
  fin: t => { const c = janela(t, .1, .7, .9, .97), s = janela(t, .92, 1.0, 1.15, 1.5); return [.1 - .3 * c + .8 * s, .3 * c - .35 * s, .7 + .4 * c + 1.2 * s, 1 + .6 * c + .9 * s]; },
  dash: t => { const p = ss(t / .16) * (1 - ss((t - .16) / .14)), v = ss((t - .16) / .24); return [.1 + .3 * p - .16 * v + .03 * v * sin(t * 13), .1 * p + .62 * v + .05 * v * sin(t * 8.3), .7 - .35 * p + 1.35 * v + .16 * v * sin(t * 31), 1 + .25 * v]; },
};
export class Propulsao {
  constructor(a, cena) {
    this.a = a; this.x = [.1, 0, .7, 1]; this.v = [0, 0, 0, 0]; this.fin = ['L', 'R'].map(s => a.b['fin' + s] && { o: a.b['fin' + s], q: a.b['fin' + s].quaternion.clone(), f: a.b['flux' + s], g: s === 'L' ? 1 : -1 }).filter(Boolean);
    this.luz = []; cena.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) * m.emissiveIntensity > .05 && !this.luz.some(l => l.m === m)) this.luz.push({ m, i: m.emissiveIntensity }); });
  }
  sim(h) { const a = this.a, q = (ALVO[a.state] || ALVO.idle)(a.t, a), K = [17, 15, 26, 30], Z = [.55, .6, .8, .9]; for (let i = 0; i < 4; i++) { this.v[i] += (K[i] * K[i] * (q[i] - this.x[i]) - 2 * Z[i] * K[i] * this.v[i]) * h; this.x[i] += this.v[i] * h; } }
  pose() {
    const [ab, va, ch, lu] = this.x, a = this.a, w = a.time, gy = max(-1, min(1, (a.v.B[4] || 0) * .06));
    for (const f of this.fin) { const tr = .015 * sin(w * 7 + f.g); f.o.quaternion.copy(f.q).multiply(Q.setFromEuler(E.set(-va + tr, f.g * ab * .35, -f.g * (ab * .62 + gy * f.g * .3)))); if (f.f) { const p = 1 + .1 * sin(w * 23 + f.g * 1.3) + .06 * sin(w * 41), k = max(.05, ch); f.f.scale.set(.75 + .3 * k, k * p, .75 + .3 * k); } }
    for (const l of this.luz) l.m.emissiveIntensity = l.i * max(.25, lu);
  }
}
