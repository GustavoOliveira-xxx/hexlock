// Saque: o item é um objeto da cena e o personagem vai até ele, abre a mão, agarra e puxa. Nada nasce dentro do punho.
// Cada skin: [estilo, opções]. g = ponto da pegada (x,y,z somados ao padrão do estilo), sp = voltas por segundo, eixo = inclinação do item, puxa = força do arranque
import * as T from './vendor/three.module.min.js';
const { sin, cos, PI, max, min, abs, exp, hypot, atan2, sign } = Math, ss = u => { u = min(1, max(0, u)); return u * u * (3 - 2 * u) }, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = (ax, a) => new T.Quaternion().setFromAxisAngle(ax, a), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
export const SAQUES = {
  0: ['queda', { sp: 2, g: [0, .05, 0] }], 1: ['broto', { puxa: 1, fx: 'petal' }], 2: ['flutua', { sp: .4 }], 3: ['rola', {}], 4: ['pendulo', { g: [.24, .04, .12] }], 5: ['chute', { sp: 1 }], 7: ['crava', { fx: 'shard' }], 8: ['planta', { g: [0, 0, .04] }], 
  15: ['quadril', { lamina: 1, g: [-.02, .04, .05], rapido: 1 }], 16: ['planta', { g: [.04, .05, -.06], gira: 1 }], 17: ['bumerangue', { sp: 1, dir: 1 }], 18: ['flutua', { sp: -.6, onda: .5 }], 
  22: ['deriva', { sp: .5 }], 25: ['costas', {}], 26: ['queda', { sp: .5, lento: 1, g: [.02, -.35, .2] }], 28: ['planta', { g: [-.02, .02, .1], solene: 1 }], 
  33: ['planta', { g: [.06, 0, -.04], puxa: 1 }], 34: ['salta', { sp: 0, fx: 'goo' }], 35: ['ima', { treme: 2 }], 38: ['queda', { sp: 3, g: [.14, -.2, .16] }], 
  40: ['dardo', { d: [1, .1, .35], sp: 0 }], 41: ['bumerangue', { sp: 3, dir: 1, g: [0, -.15, .1] }], 42: ['broto', { fx: 'snow', g: [0, 0, -.06] }], 44: ['salta', { sp: -1, fx: 'soul', g: [0, .1, 0] }], 46: ['costas', { g: [-.03, .1, .04] }], 47: ['costas', { g: [-.12, -.1, 0], puxa: .6 }], 48: ['flutua', { folha: 1, sp: 0 }], 49: ['salta', { sp: 2, fx: 'pixel' }],
  50: ['quadril', { g: [.03, -.05, .02], rapido: 1 }], 51: ['queda', { sp: 0, lento: 1, g: [.05, -.1, .1] }], 53: ['queda', { sp: 4, g: [.05, -.2, .1] }], 55: ['piao', {}], 56: ['costas', { g: [.08, -.1, -.1], eixo: -.2 }], 57: ['ima', { treme: .4, g: [0, .1, 0] }], 58: ['quica', { sp: -2, g: [0, .15, 0] }],
  61: ['quadril', { g: [.02, 0, .1] }], 62: ['crava', { fx: 'smoke', g: [.02, .1, -.05] }], 63: ['bumerangue', { sp: 0, dir: -1, voo: 1 }], 64: ['pendulo', { g: [.05, -.1, .1] }], 67: ['salta', { sp: 1, fx: 'smoke', pisa: 1 }], 70: ['costas', { g: [.05, .05, 0], puxa: 1 }], 71: ['salta', { sp: 1, fx: 'ember', g: [.05, 0, 0] }], 72: ['bolha', {}], 
  74: ['dardo', { d: [.5, .2, 1], sp: 1 }], 76: ['queda', { sp: 0, g: [.12, -.3, .1], pesa: 1 }], 77: ['piao', { g: [0, .1, .1] }], 81: ['broto', { fx: 'leaf', puxa: 1.2, g: [.06, 0, .05] }], 84: ['planta', { g: [.1, .1, .1], puxa: 1.4 }], 85: ['bolha', { sp: .5 }],
  87: ['broto', { puxa: .5, fx: 'gem', g: [-.02, .1, .02] }], 93: ['crava', { fx: 'star', g: [-.04, .05, .04], tombo: .16 }],
  12: ['planta', { g: [0, .02, .04], fx: 'drop' }], 24: ['queda', { sp: 2, fx: 'star' }], 27: ['crava', { fx: 'gear', lamina: 1 }], 29: ['planta', { g: [0, 0, .06], fx: 'runa' }],
  30: ['flutua', { sp: .3, fx: 'drop' }], 31: ['pendulo', { g: [.1, .06, .1] }], 32: ['crava', { fx: 'snow' }], 39: ['rola', { fx: 'ring' }],
  45: ['deriva', { fx: 'petal' }], 94: ['queda', { sp: 1, fx: 'star', lamina: 1 }], 97: ['quadril', { fx: 'gota2', lamina: 1 }], 99: ['salta', { sp: 2, fx: 'smoke', lamina: 1, g: [.05, 0, 0] }],
};
const G0 = { planta: [.86, 0, .38], crava: [.88, 0, .4], broto: [.84, 0, .44], piao: [.86, 0, .42], queda: [.8, 1.72, .38], chute: [.84, 1.3, .6], quica: [.88, 1.2, .52], rola: [.86, 1.12, .55], flutua: [.8, 1.45, .55], deriva: [.95, 1.5, .4], pendulo: [.84, 1.5, .5], bolha: [.84, 1.35, .58], bumerangue: [1.0, 1.5, .28], dardo: [1.03, 1.42, .34], ima: [.95, 1.32, .52], salta: [.84, 1.4, .58], costas: [.66, 1.4, -.42], quadril: [.74, .92, .2] };
const NOCHAO = /^(planta|crava|broto|piao)$/;
export function planejar(a, tg) {
  const [est, o] = SAQUES[a.info.id], M = a.med, lar = a.largura, g = G0[est].map((v, i) => v + (o.g?.[i] || 0)), arm = a.arm.L; g[0] += lar * .7; if (NOCHAO.test(est)) g[1] = max(.66, -M.y0 + .02 + (o.g?.[1] || 0));
  const S = { tg, est, o, G: V(...g), y0: M.y0, y1: M.y1, r: max(.12, ...M.item.map(p => hypot(p.x, p.z))), fx: o.fx, chao: NOCHAO.test(est), anc: g[1] + M.y0 }, eixo = est === 'costas' ? V(-.35 + (o.eixo || 0), .93, -.08) : est === 'quadril' ? (o.lamina ? V(.16, -.42, -.9) : V(.25, .95, -.15)) : est === 'queda' && o.sp ? V(.3, .95, .1) : V(.08, 1, .05);
  // escolhe em que volta o cabo é agarrado para o pulso ficar confortável
  const al = new T.Quaternion().setFromUnitVectors(Y, eixo.normalize()), il = a.R.item.lq.clone().invert(), cot = arm.a.clone().add(V(.14, est === 'costas' ? .1 : -.26, est === 'costas' ? .3 : -.16)), f = S.G.clone().sub(cot).normalize(); let mel = -9;
  for (let k = 0; k < 36; k++) { const qi = al.clone().multiply(Q(Y, k * PI / 18)), qh = qi.clone().multiply(il), d = V(0, 1, 0).applyQuaternion(qh).dot(f); if (d > mel) { mel = d; S.qi = qi; S.qh = qh } }
  S.fim = S.G.clone().sub(a.R.item.lp.clone().applyQuaternion(S.qh)); S.palma = V(0, .35, 1).normalize().applyQuaternion(S.qh); if (S.chao && S.palma.y > .5) S.palma.y *= .3; return S;
}
// onde o item está em cada instante antes da pegada (espaço do chão): posição, rotação e tamanho
export function situar(S, t, fora) {
  const { G, o, est, y0, y1 } = S, u = S.tg - t, q = S.qi.clone(), p = G.clone(), sp = (o.sp || 0) * 2 * PI; let s = 1; const meio = (y0 + y1) / 2, gira = (ax, a) => { const c = V(0, meio, 0), w = Q(ax, a); const antes = c.clone().applyQuaternion(q); q.premultiply(w); p.add(antes).sub(c.applyQuaternion(q)) }, base = (ax, a) => { const c = V(0, y0, 0), w = Q(ax, a), an = c.clone().applyQuaternion(q); q.premultiply(w); p.add(an).sub(c.applyQuaternion(q)) };
  if (u <= 0) return { p, q, s };
  if (est === 'planta') { base(Z, .02 * sin(t * 2.1) * min(1, u * 3)); if (o.puxa && u < .3) base(Z, .05 * sin(u * 60)) }
  else if (est === 'crava') { const t1 = o.rapido ? .75 : 1.05; if (u > t1) { p.y += (u - t1) * 15; p.x += (u - t1) * 2.2; } else { const v = t1 - u; base(Z, (o.tombo || .22) * exp(-5.5 * v) * sin(26 * v)) } }
  else if (est === 'broto') { const t1 = 1.7, k = min(1, max(0, (t1 - u) / .7)); s = u > t1 ? .001 : max(.001, 1 - exp(-5 * k) * cos(k * 9)); if (k >= 1) s = 1; p.y = S.anc + (G.y - S.anc) * s; if (u < .34 && o.puxa) base(Z, .06 * sin(u * 55) * o.puxa) }
  else if (est === 'piao') { const k = min(1, u / 1.4); q.multiply(Q(Y, 9 * u * k)); p.x += .34 * k * sin(u * 3.1); p.z += .3 * k * (cos(u * 3.1) - 1) * .6 + .1 * k; base(X, .16 * k * sin(u * 7)); base(Z, .16 * k * cos(u * 7)) }
  else if (est === 'queda') { const v = o.lento ? 1.1 : 1.6, g = o.lento ? 1.1 : o.pesa ? 14 : 8.5; p.y += v * u + g * u * u / 2; p.x += (o.pesa ? 0 : .12) * sin(u * 3); if (sp) gira(Z, sp * u); else q.premultiply(Q(Y, o.lento ? u * 1.6 : 0)) }
  else if (est === 'chute') { const T0 = .62, C = V(.62, .14, .95); if (u > T0) { p.copy(C); q.copy(Q(Z, PI / 2 * sign(o.sp || 1))).multiply(Q(Y, .4)); p.x -= meio * -sign(o.sp || 1) } else { const k = 1 - u / T0, C2 = C.clone(); C2.x -= meio * -sign(o.sp || 1); p.lerpVectors(C2, G, k); p.y += 3.6 * k * (1 - k); q.premultiply(Q(Z, (PI / 2 + 2 * PI) * sign(o.sp || 1) * (1 - k))) } }
  else if (est === 'quica' || est === 'rola') {
    const R = est === 'rola' ? S.r : max(.16, (y1 - y0) * .5), B = [.52, 1.02, 1.42, 1.76, 2.05], h0 = R; const vx = 2.6, pos = w => G.x + max(0, w - 0) * vx * (w > .52 ? 1 : .55) + (w > .52 ? -.52 * vx * .45 : 0); const cy = w => { if (est === 'rola' && w > .52) return h0; let i = B.findIndex(b => w < b); if (i < 0) return h0; const a = i ? B[i - 1] : 0, b = B[i], k = (w - a) / (b - a), y0_ = i ? h0 : G.y + meio, H = i ? .42 + .1 * i : .75; return y0_ + (h0 - y0_) * k + 4 * H * k * (1 - k) * (o.pulo && i ? .7 : 1) };
    const c = V(pos(u), cy(u), G.z + .35 * min(1, u)); if (est === 'rola') q.premultiply(Q(Z, (c.x - G.x) / -R * -1)); else if (o.pulo) q.premultiply(Q(Z, .22 * sin(u * 9) * min(1, u * 2))); else q.premultiply(Q(Z, sp * u)); p.copy(c).sub(V(0, meio, 0).applyQuaternion(q)); if (u < .12) p.lerp(G, 1 - ss(u / .12))
  } else if (est === 'flutua') { const k = min(1, u / .8); p.y += (o.alto ? .85 : .62) * Math.pow(u, 1.35); p.x += (o.folha ? .55 : .2) * sin(u * 2.4) * k; p.z += .18 * sin(u * 1.7) * k; if (o.folha) gira(Z, .75 * sin(u * 2.4 + .4) * k); q.premultiply(Q(Y, sp * u)) }
  else if (est === 'deriva') { const k = u; p.x += .75 * k; p.y += .22 * sin(u * 1.3) + .16 * k; p.z += .2 * k; gira(Z, sp * .5 * u); gira(X, sp * .3 * u) }
  else if (est === 'pendulo') { const k = min(1, u / 1.2), L = 3.2, a = (o.curto ? .1 : .24) * sin(u * 3.4) * k; p.y += .75 * max(0, u - .35) ** 1.4; p.x += L * sin(a) * .45; q.premultiply(Q(Z, a)); if (sp) q.multiply(Q(Y, sp * u)) }
  else if (est === 'bolha') { const k = ss(u / 1.7), b = -y0 + .1; p.y += (b - G.y) * k + .06 * sin(u * 5) * min(1, u); p.x += .35 * k + .08 * sin(u * 3) * min(1, u); p.z += .25 * k; q.premultiply(Q(Y, (sp || 1.2) * min(u, 1.7))) }
  else if (est === 'bumerangue') { const r0 = hypot(G.x, G.z), a0 = atan2(G.x, G.z), w = a0 + (o.dir || 1) * 3.6 * u, r = r0 + .55 * min(u, 1.2) + max(0, u - 1.5) * 3.4; p.set(r * sin(w), G.y + .35 * sin(u * 2.6) * min(1, u) + max(0, u - 1.5) * .8, r * cos(w)); if (o.voo) { q.premultiply(Q(Z, .35 * sin(u * 11) * min(1, u * 2))); q.premultiply(Q(Y, (o.dir || 1) * 3.6 * u)) } else gira(Z, sp * u) }
  else if (est === 'dardo') { const d = V(...o.d).normalize(), k = 1.1 * u + 8.5 * u * u; p.addScaledVector(d, k); if (sp) gira(Z, sp * u) }
  else if (est === 'ima') { const C = V(1.12, .16, .98), T0 = .42, deitado = Q(Z, -PI / 2).multiply(Q(Y, .5)); C.x -= meio * .6; if (u > T0) { p.copy(C); q.copy(deitado); const k = min(1, max(0, 1.5 - u) / 1); p.y += .05 * k * abs(sin(t * 26 * (o.treme || 1))); q.premultiply(Q(Y, .07 * k * sin(t * 33))) } else { const k = (1 - u / T0) ** 2; p.lerpVectors(C, G, k); p.y += .5 * k * (1 - k); q.copy(deitado).slerp(S.qi, ss(k)) } }
  else if (est === 'salta') { const T0 = 1.02, b = -.1 - y1 * .4; if (u > T0) { s = .001; p.y = -.05 } else { const k = 1 - u / T0; s = min(1, .15 + k * 7); p.y = b + (G.y - b) * k + 5.4 * k * (1 - k); p.x += .12 * (1 - k); p.z += .1 * (1 - k); if (sp) gira(Z, sp * u) } }
  return { p, q, s };
}
export { ss };
