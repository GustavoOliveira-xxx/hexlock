// Peças vivas das Secret CK: anéis, halos, lentes, rodas, globos, rosto do peito e a armadura em simbiose. Só aparência; a posição na grade continua sendo da engine.
import { T } from './look.js';
const { sin, cos, exp, max, min, abs, PI, floor } = Math, TAU = 2 * PI, E = new T.Euler(), Q = new T.Quaternion(), A = new T.Vector3(), B = new T.Vector3();
const ss = u => (u = min(1, max(0, u)), u * u * (3 - 2 * u)), janela = (t, a, b, c, d) => ss((t - a) / (b - a)) * (1 - ss((t - c) / (d - c)));
// [abre, varre, giro, luz] em função do estado e do tempo dele. Uma mola leva cada valor ao alvo: nada salta entre estados
const ALVO = {
  idle: (t, a) => { const w = a.time; return [.1 + .07 * sin(w * 1.7) + .04 * sin(w * 2.9 + 1), .05 * sin(w * 1.25 + .6), 1, .94 + .07 * sin(w * 2.1)]; },
  enter: (t, a) => { const g = a.sq ? a.sq.tg : 1, s = janela(t, g - .5, g, g + .2, g + .9); return [.05 + .8 * s, -.2 * s, 1 + 2.2 * s, .75 + .25 * ss(t / g) + .6 * s]; },
  power: (t, a) => { const g = a.clip.pico || .95, c = ss(t / (g * .8)) * (1 - ss((t - g) / .1)), s = janela(t, g - .03, g + .06, g + .25, g + .75); return [.1 - .35 * c + 1.0 * s, .25 * c - .3 * s, 1 + 3 * c + 4 * s, 1 + .45 * c + .9 * s]; },
  prank: t => [.15 + .25 * janela(t, .3, .5, 1.3, 1.6) * sin(t * 13), .1, 1.6, 1],
  win: t => { const s = janela(t, .55, .8, 1.9, 2.5); return [.1 + .9 * s + .06 * s * sin(t * 9), -.2 * s, 1 + 2 * s, 1 + .5 * s]; },
  brake: t => { const s = janela(t, 0, .1, .22, .46); return [.15 + .6 * s, -.55 * s, 1 + 2 * s, 1 + .3 * s]; },
  bump: t => { const s = 1 - ss((t - .1) / .65), f = sin(t * 71) * sin(t * 43 + 1); return [.1 + .5 * s * sin(t * 30), .3 * s * sin(t * 24 + 1), 1 - .9 * s, 1 - .5 * s + .45 * s * f]; },
  fin: (t, a) => { const g = a.clip.hit || .95, c = janela(t, .1, g * .7, g - .05, g), s = janela(t, g - .03, g + .05, g + .2, g + .55); return [.1 - .3 * c + .8 * s, .3 * c - .35 * s, 1 + 3 * c + 4 * s, 1 + .5 * c + .8 * s]; },
  dash: t => { const v = ss((t - .12) / .24); return [.1 + .15 * v, .1 + .55 * v + .05 * v * sin(t * 8.3), 1 + 1.6 * v, 1 + .2 * v]; },
};
const fala = (t, a, b, hz = 9) => janela(t, a, a + .12, b - .12, b) * (.35 + .65 * abs(sin(t * hz) * cos(t * hz * .43 + 1)));
// cada personagem: o que se mexe além do esqueleto. g(nome) devolve o osso com a pose de descanso restaurada; z é a fase de giro acumulada
const VIDA = {
  86(v, a, [ab, va, gi, lu], z) { v.r('gotas', .3 * sin(z), z * 1.3, 0); v.r('anelV', .5 + .3 * sin(z * .7), z * .6, 0); const s = 1 + .06 * sin(a.time * 4.3); v.s('gotas', s, 2 - s, s); simbiose(v, a); },
  87(v, a, [ab, va, gi, lu], z) { v.r('orbA', .2 * sin(z * .5), z * .9, 0); v.r('orbB', z * .7, .25 * sin(z * .4), .3 * cos(z * .4)); v.s('orbA', 1 + ab * .3); v.s('orbB', 1 + ab * .22); v.r('fita', 0, -z * 1.4, 0); const f = 1 + .1 * sin(a.time * 2.6) + ab * .25; v.s('fita', f, 1 + .05 * sin(a.time * 1.9 + 1), f); },
  88(v, a, [ab, va, gi, lu], z) { v.r('selo', 0, 0, z * .35); v.r('medalhas', 0, 0, -z * .6); v.s('selo', 1 + ab * .28); v.s('medalhas', 1 + .1 * sin(a.time * 1.6) + ab * .4); const c = a.v.N; v.r('broto', -c[3] * .05 + .05 * sin(a.time * 2.3), 0, -c[5] * .05 + .06 * sin(a.time * 1.7)); },
  89(v, a, [ab, va, gi, lu], z) { const w = a.time, st = a.state, t = a.t, passo = k => ss(1 - abs(((w * .55 + k / 3) % 1) * 6 - 1)), m = st === 'idle' ? 1 : 0, sobe = max(0, ab) * .11;
    'LCR'.split('').forEach((s, i) => { const h = .045 * passo(i) * m + sobe * (.7 + .3 * sin(t * 40 + i * 2)), x = s === 'L' ? .41 : s === 'R' ? -.41 : 0; v.t('pino' + s, h * sin(x), h * cos(x), 0); });
    const pis = (w * .31 + .2) % 1 < .03 ? .1 : 1, ri = st === 'win' ? fala(t, .5, 2.2, 11) : st === 'prank' ? fala(t, .25, 1.6, 10) : st === 'power' ? .9 * janela(t, .6, .9, 1.25, 1.6) : st === 'fin' ? .9 * janela(t, .8, .95, 1.3, 1.7) : st === 'bump' ? .7 * janela(t, .05, .1, .5, .8) : st === 'enter' ? fala(t, 1.5, 2.2, 8) : .22 * max(0, sin(w * .7)) * abs(sin(w * 7));
    v.k.boca = (v.k.boca || 0) + (ri - (v.k.boca || 0)) * .35; const q = v.k.boca; v.t('pQueixo', 0, -.028 * q, .006 * q); v.t('pTesta', 0, .014 * q - .012 * (st === 'fin' || st === 'power' ? 1 : .5 + .5 * sin(w * .9)), 0); const gx = .012 * sin(w * .8) * (m || .4); for (const s of 'LR') { v.t('pOlho' + s, gx, .003 * q, 0); v.s('pOlho' + s, 1, pis * (1 - .25 * q), 1); }
    v.r('dados', 0, 0, floor(z * 1.6) * TAU / 10 + ss((z * 1.6) % 1) * TAU / 10); v.r('dadosB', .3 * sin(z * .5), z * 1.1, 0); v.s('dadosB', 1 + ab * .35); },
  90(v, a, [ab, va, gi, lu], z) { const w = a.time, sg = .5 + .5 * sin(w * 23) * sin(w * 9); v.r('powerR', 0, 0, floor(w * 14) * 1.7); v.r('globoBR', 0, 0, -floor(w * 13) * 2.1); v.s('powerR', 1 + .05 * sg + ab * .2); v.s('globoBR', 1 + .05 * sg + ab * .2);
    // o segundo globo acompanha a mão esquerda com atraso de mola, como o primeiro acompanha a direita
    const g = a.b.globoB, h = a.b.handL, p = a.x.P; if (g && h) { h.updateWorldMatrix(true, false); A.setFromMatrixPosition(h.matrixWorld); g.parent.worldToLocal(A); A.y += .47 + .02 * sin(w * 2 + 2); A.z += .05; const m = a.state === 'power' || a.state === 'fin' || a.state === 'win' ? .85 : 0; B.set(-p[0], p[1], p[2]); A.lerp(B, m * ss(a.t / .4)); const c = v.k.gl ||= A.clone(); c.lerp(A, .22); if (c.distanceTo(A) > 1.2) c.copy(A); g.position.copy(c); g.scale.setScalar(max(.001, p[3])); } },
  91(v, a, [ab, va, gi, lu], z) { const w = a.time, c = max(0, -ab) * 2.6, al = a.state === 'power' || a.state === 'fin' ? ss(c + max(0, ab - .2) * 1.4) : 0; v.r('nevoa', .12 * sin(w * .4), .55 * sin(w * .33) + .25 * va, .1 * sin(w * .5) + (gi - 1) * .12); v.r('ceu', .06 * sin(w * .6), -.18 * sin(w * .27), .05 * sin(w * .45)); const s = 1 + .05 * sin(w * 3.1); v.s('ceu', s); v.r('aro', .05 * sin(w * .9), .18 * sin(w * .7), .1 * sin(w * .55) + va * .3); v.t('aro', 0, .02 * sin(w * 1.3) + .06 * max(0, ab), 0);
    for (const [S, g] of [['L', 1], ['R', -1]]) { const k = .5 + .5 * sin(w * .9 + g); v.r('fita' + S, .12 * sin(w * 1.1 + g), g * (.45 * sin(w * .6 + g) + z * .12), .1 * sin(w * .8)); v.s('fita' + S, .85 + .25 * k + .3 * max(0, ab), 1, .85 + .25 * k + .3 * max(0, ab)); }
    const u = 1 - al; v.r('sinA', (z * .9) * u + PI * 4 * al * 0 + .2 * al, .3 * u, 0); v.r('sinB', 1.1 * u + .2 * al, 0, z * .7 * u); v.r('sinC', .4 * u + .2 * al, 0, 1.3 * u - z * .5 * u); const q = 1 + .35 * max(0, ab); v.s('sinA', q); v.s('sinB', q * 1.05); v.s('sinC', q * 1.1); },
  92(v, a, [ab, va, gi, lu], z, h) { const w = a.time, st = a.state, t = a.t, k = v.k, pis = (w * .27) % 1 < .035 ? .12 : 1, zm = janela(t, .2, .35, 1.1, 1.3) * (st === 'prank' || st === 'power' ? 1 : 0);
    k.ox = (k.ox || 0) + ((sin(floor(w * .9) * 12.9) * .028 * (st === 'idle' ? 1 : .2)) - (k.ox || 0)) * .2; v.t('iris', k.ox, .01 * sin(floor(w * .7) * 7.1), .0); v.s('iris', 1 + .18 * zm, pis, 1); v.s('camera', 1, 1, 1 + .35 * zm + .08 * max(0, ab)); k.he = (k.he || 0) + h * (.5 + 5 * max(0, gi - 1) + (st === 'dash' ? 9 : 0)); v.r('helice', 0, 0, -k.he);
    const bi = st === 'win' ? .22 * sin(t * 15) * janela(t, .5, .7, 1.8, 2.3) : st === 'prank' ? .16 * janela(t, .2, .35, 1.3, 1.5) : .03 * sin(w * 2.2) + .07 * max(0, sin(w * .8)) ** 8, qd = st === 'bump' ? -.28 * janela(t, .03, .1, .5, .8) : st === 'dash' ? .12 + .03 * sin(t * 17) : 0; for (const s of [1, -1]) v.r('bigode' + (s > 0 ? 'L' : 'R'), 0, 0, s * (bi + qd + .12 * max(0, ab)));
    const vel = st === 'dash' ? 15 * ss(t / .2) : st === 'brake' ? 6 * (1 - ss(t / .25)) : 0; k.rv = (k.rv || 0) + (vel - (k.rv || 0)) * .25; k.ro = (k.ro || 0) + (k.rv + a.v.B[2] * 2.2) * h; const gu = (a.guina || 0) * .25; v.r('rodaL', k.ro + gu * h * 8, 0, 0); v.r('rodaR', k.ro - gu * h * 8, 0, 0);
    v.r('botao', 0, 0, .5 * sin(floor(w * .5) * 3.3)); const l = .75 + .35 * (sin(w * 5) > .2 ? 1 : 0); v.s('luzes', 1, 1, l); v.r('rota', 0, z * .5, 0); v.r('rotaB', 0, -z * .35, 0); v.s('rotaB', 1 + .25 * max(0, ab));
    // mão direita aponta: indicador reto, os outros dobram; na corrida ela fecha
    const ap = st === 'dash' || st === 'bump' ? 0 : st === 'win' ? .25 : 1; k.ap = (k.ap ?? 1) + (ap - (k.ap ?? 1)) * .2; for (let i = 1; i <= 4; i++) for (const j of 'ab') { const c = i === 1 ? -.42 * k.ap : (j === 'a' ? 1.05 : 1.2) * k.ap; v.m('R' + i + j, c, 0, 0); } v.m('RTa', .15 * k.ap, 0, -.5 * k.ap);
    // a fatia sai da palma e volta: lançada na travessura, mordiscada na vitória
    const lan = st === 'prank' ? min(1, max(0, (t - .62) / .62)) : 0, alt = 4 * lan * (1 - lan); v.r('pizza', .06 * sin(w * 3) + TAU * ss(lan), 0, .05 * sin(w * 2.1)); if (alt) v.t('pizza', 0, 0, .95 * alt); },
  93(v, a, [ab, va, gi, lu], z) { const w = a.time; v.r('halo', 0, 0, .09 * sin(w * .7) + .05 * sin(w * 1.9)); v.r('haloB', 0, 0, -.14 * sin(w * .55)); const p = 1 + .018 * sin(w * 2.4), o = max(0, ab - .15); v.s('halo', p + .3 * o); v.s('haloB', p + .5 * o); v.t('halo', 0, .05 * o, 0); v.r('solA', 0, 0, z * .6); v.r('solB', 0, 0, -z * .4); v.s('solA', 1 + .3 * o); v.s('solB', 1 + .2 * o + .04 * sin(w * 3)); },
};
// Simbiose: a onda sai do núcleo. 0 = só a roupa, 1,6 = tudo em placa. Sem troca de modelo: as três camadas estão sempre no mesmo esqueleto
function simbiose(v, a) {
  const t = a.t, st = a.state; let f = 1.9; if (st === 'enter') f = -.2 + 2.1 * ss((t - .6) / 1.75); else if (st === 'prank') f = 1.9 - 1.45 * janela(t, .3, .85, 1.35, 1.95);
  const k = v.k; k.f = k.f === undefined || st === 'enter' ? f : k.f + (f - k.f) * .3; onda(v.cena, k.f, st === 'idle' || st === 'win' ? 1 : .5);
}
export function onda(cena, f, vida = 1) { cena.traverse(o => { const u = o.isMesh && o.material.userData.uOnda; if (!u) return; u.value = f; o.material.userData.uVida.value = vida; const c = o.material.name; o.visible = c === 'civil' ? f < 1.25 : f > -.1; }); }

export class Propulsao {
  constructor(a, cena) {
    this.a = a; this.cena = cena; this.x = [.1, 0, 1, 1]; this.v = [0, 0, 0, 0]; this.z = (a.info.id * 1.7) % 6; this.k = {}; this.r0 = {}; this.h = 0; this.vida = VIDA[a.info.id]; this.luz = [];
    cena.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) * m.emissiveIntensity > .05 && !this.luz.some(l => l.m === m)) this.luz.push({ m, i: m.userData.luz0 ??= m.emissiveIntensity }); });
  }
  d(n) { const o = this.a.b[n], R = this.a.R[n]; return o && R ? [o, R] : null; }
  r(n, x, y, z) { const q = this.d(n); if (q) q[0].quaternion.copy(q[1].lq).multiply(Q.setFromEuler(E.set(x, y, z))); }
  m(n, x, y, z) { const q = this.d(n); if (q) q[0].quaternion.multiply(Q.setFromEuler(E.set(x, y, z))); }
  s(n, x, y = x, z = x) { const q = this.d(n); if (q) q[0].scale.set(max(.001, x), max(.001, y), max(.001, z)); }
  t(n, x, y, z) { const q = this.d(n); if (q) q[0].position.copy(q[1].lp).add(A.set(x, y, z).applyQuaternion(q[1].lq)); }
  sim(h) { const a = this.a, q = (ALVO[a.state] || ALVO.idle)(a.t, a), K = [17, 15, 9, 24], Z = [.55, .6, 1, .9]; for (let i = 0; i < 4; i++) { this.v[i] += (K[i] * K[i] * (q[i] - this.x[i]) - 2 * Z[i] * K[i] * this.v[i]) * h; this.x[i] += this.v[i] * h; } this.z += h * max(0, this.x[2]); this.h += h; }
  pose() { const a = this.a, lu = this.x[3], h = this.h; this.h = 0; this.vida?.(this, a, this.x, this.z, h); for (const l of this.luz) l.m.emissiveIntensity = l.i * max(.25, lu); }
}
