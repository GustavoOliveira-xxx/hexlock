// Rosto vivo: olhar, pálpebra, sobrancelha e boca com temperamento próprio por personagem.
// O olhar puxa, a cabeça acompanha depois. Cada skin tem feição de repouso, repertório de reações e intensidade.
const { sin, cos, PI, abs, max, min, exp, floor } = Math, ss = u => (u = min(1, max(0, u)), u * u * (3 - 2 * u)), janela = (u, a, b, c, d) => ss((u - a) / (b - a)) * (1 - ss((u - c) / (d - c))), pulso = (u, c, l) => exp(-(((u - c) / l) ** 2));
// ol: abertura do olho, lw: largura, gx/gy: olhar, ti: inclinação (+ zangado), as: diferença entre os lados, by/bt: sobrancelha, mo/mw/mr/mx: boca (abrir, alargar, torcer, deslocar), gd: olhos divergem, hx/hy/hz: cabeça
const G = {
  olha: [2.8, u => { const g = janela(u, .04, .1, .36, .44) - janela(u, .5, .56, .84, .94); return { gx: g, hy: .22 * (janela(u, .1, .24, .4, .52) - janela(u, .56, .7, .86, 1)), ol: pulso(u, .47, .02) * -.9, by: .4 * abs(g) }; }],
  espia: [1.5, u => { const g = janela(u, .06, .14, .7, .82); return { gx: -g, ol: -.38 * g, as: .2 * g, hy: .1 * g, hz: .06 * g, mr: .1 * g }; }],
  pisca: [.95, u => { const g = janela(u, .12, .24, .5, .68); return { as: 1.5 * g, ol: -.12 * g, mr: .16 * g, mw: .12 * g, hz: -.1 * g, by: .5 * g }; }],
  dupla: [.7, u => ({ ol: -.95 * (pulso(u, .2, .09) + pulso(u, .55, .09)), by: .3 * janela(u, 0, .2, .7, 1) })],
  sorri: [1.9, u => { const g = janela(u, .05, .22, .7, .95); return { mw: .2 * g, mo: .22 * g, ol: -.26 * g, by: .8 * g, ti: -.1 * g, hz: .07 * g, hx: -.04 * g }; }],
  aperta: [1.7, u => { const g = janela(u, .06, .2, .74, .92); return { ol: -.45 * g, ti: .12 * g, bt: .8 * g, by: -.8 * g, hx: .07 * g, mw: -.08 * g }; }],
  susto: [1.1, u => { const g = janela(u, .02, .09, .55, .85); return { ol: .34 * g - .9 * pulso(u, .8, .05), lw: .12 * g, by: 1.4 * g, mo: .75 * g, mw: -.16 * g, hx: -.12 * g }; }],
  sono: [3.2, u => { const g = u < .72 ? ss(u / .66) : 0, a = pulso(u, .77, .035); return { ol: -.82 * g + .35 * a, hx: .26 * g - .12 * a, by: -.5 * g + 1.4 * a, mo: -.3 * g + .5 * a }; }],
  ri: [1.7, u => { const g = janela(u, .04, .14, .82, .98), w = sin(u * 2 * PI * 6.5); return { mo: g * (.55 + .4 * w), mw: .16 * g, ol: -.42 * g, by: .8 * g, hx: g * (-.09 + .045 * w), hz: g * .05 * sin(u * 2 * PI * 2) }; }],
  fala: [1.6, u => { const g = janela(u, .03, .1, .85, .97), w = sin(u * 41) * .5 + sin(u * 67 + 1) * .5; return { mo: g * (.2 + .6 * w), mw: g * .1 * sin(u * 29), hx: g * .04 * w, hy: g * .06 * sin(u * 9), by: g * .5 * max(0, sin(u * 12)) }; }],
  rosna: [1.5, u => { const g = janela(u, .08, .22, .76, .94); return { mo: g * (.3 + .06 * sin(u * 150)), mw: .14 * g, ti: .18 * g, bt: 1.1 * g, by: -.9 * g, ol: -.24 * g, hx: .08 * g, hz: .02 * g * sin(u * 120) }; }],
  varre: [2.6, u => { const f = floor(u * 9) / 9, g = janela(u, .03, .08, .9, .97); return { gx: g * (1 - 2 * f), ol: -.12 * g + .1 * pulso(u * 9 % 1, .1, .12) * g, hy: .1 * g * (1 - 2 * f) }; }],
  falha: [.8, u => { const g = janela(u, .02, .06, .8, .95), n = k => sin(floor(u * 16) * 91.7 + k * 13) * g; return { gx: .5 * n(1), gy: .4 * n(2), lw: .3 * n(3), ol: .3 * n(4), mw: .3 * n(5), mo: .5 * n(6), hz: .05 * n(7) }; }],
  pulsa: [1.4, u => { const g = pulso(u, .22, .1) + pulso(u, .6, .1); return { ol: .26 * g, lw: .16 * g, mo: .4 * g, by: .6 * g }; }],
  doido: [1.7, u => { const g = janela(u, .05, .14, .8, .95); return { gd: g * sin(u * 13), gy: .8 * g * cos(u * 13), gx: .3 * g * cos(u * 9), ol: .16 * g, as: .3 * g * sin(u * 17), mr: .14 * g * sin(u * 11), hz: .1 * g * sin(u * 8) }; }],
  suspira: [2.4, u => { const g = janela(u, .1, .3, .7, .95); return { gy: -.8 * g, ol: -.35 * g, by: .5 * g, bt: -.9 * g, mo: -.25 * g, hx: .13 * g, ti: -.1 * g }; }],
  desdem: [2, u => { const g = janela(u, .07, .2, .75, .93); return { gx: .8 * g, gy: -.4 * g, ol: -.34 * g, as: .32 * g, mr: -.2 * g, mx: .3 * g, hy: -.16 * g, hx: -.08 * g, by: .7 * g }; }],
  mastiga: [1.7, u => { const g = janela(u, .05, .12, .85, .97), w = u * 2 * PI * 4; return { mw: .13 * g * cos(w), mo: g * (.12 + .28 * sin(w)), mx: .3 * g * sin(w * .5), ol: -.12 * g, hx: .025 * g * sin(w) }; }],
  ceu: [2.2, u => { const g = janela(u, .06, .2, .72, .92); return { gy: g, hx: -.17 * g, by: g, mo: .25 * g, ol: .1 * g }; }],
};
// feição de repouso [abertura, inclinação, boca abre, boca larga, boca torta], repertório em ordem de uso, intensidade, ritmo (s entre gestos), corrida, extras
// pl: rosto plano (o olhar desliza em vez de girar); ri: máscara rígida (boca mexe pouco)
const R = (r, g, i, q, d, x = {}) => ({ r, g: g.split(' '), i, q, d, ...x });
export const ROSTOS = {
  53: R([1, 0, 1, 1, 0], 'varre pulsa dupla olha', 1.1, 2.0, 'aperta'), 55: R([1, 0, 1, 1, 0], 'olha dupla ceu espia', 1, 2.2, 'olha', { ri: 1 }), 63: R([.95, .03, 1, 1, 0], 'aperta varre espia', .8, 2.9, 'aperta', { ri: 1 }), 77: R([1, 0, 1, 1, 0], 'rosna aperta varre desdem', .7, 2.6, 'rosna', { ri: 1 }),
  0: R([.94, .03, 1, 1.02, .02], 'sorri espia pisca ri desdem', 1, 2.1, 'ri'), 1: R([.86, 0, 1, 1, .05], 'desdem pisca suspira sorri', .85, 2.8, 'desdem'), 2: R([1, -.04, 1, 1, 0], 'ceu pulsa sorri dupla', .8, 3, 'ceu'),
  3: R([1.04, 0, 1, 1, 0], 'susto olha espia dupla fala', 1.25, 1.5, 'susto'), 4: R([1, 0, 1, 1, .04], 'fala doido falha ri', 1.1, 1.8, 'doido'), 5: R([.9, .05, 1, 1, 0], 'aperta olha dupla rosna', .9, 2.2, 'aperta'),
  6: R([1, 0, 1, 1, 0], 'varre falha pulsa fala dupla', 1.1, 1.6, 'susto', { pl: 1 }), 7: R([1, 0, 1, 1, 0], 'pulsa varre aperta', .9, 2.7, 'aperta'), 8: R([.95, 0, 1, 1, 0], 'varre falha desdem', .8, 3, 'varre'),
  10: R([.96, .04, 1, 1, 0], 'olha pulsa rosna sono', .85, 3.1, 'pulsa'), 
  14: R([.95, 0, 1, 1, .03], 'pisca sorri ceu', 1, 2.2, 'sorri'),
  15: R([.82, .06, 1, 1, 0], 'aperta foco rosna espia', .8, 3.4, 'aperta'), 16: R([.86, .05, 1, 1, 0], 'rosna desdem fala', .9, 3, 'rosna', { ri: 1 }), 17: R([.92, .04, 1, 1, 0], 'espia rosna sono ceu', .95, 2.9, 'rosna'),
  18: R([.84, .02, 1, 1, .05], 'pisca espia sorri desdem', 1, 2, 'sorri'), 
  22: R([1.03, -.02, 1, 1, 0], 'ceu susto olha sorri', 1.05, 2.1, 'susto'), 23: R([1, 0, 1, 1, 0], 'pulsa varre aperta olha', 1, 2.5, 'pulsa'),
  25: R([.8, .05, 1, 1, 0], 'sono aperta rosna', .8, 3.8, 'rosna'), 26: R([.92, .02, 1, 1, .04], 'pisca desdem sorri', .95, 2.3, 'desdem'),
  28: R([.88, .02, 1, 1, .05], 'desdem suspira aperta sorri', .95, 2.8, 'desdem'), 
  33: R([.76, -.05, 1, 1, .02], 'suspira sono olha desdem', .9, 3.1, 'suspira'), 34: R([1, .02, 1, 1, 0], 'doido olha dupla aperta', 1.05, 2, 'doido'), 35: R([.95, .02, 1, 1, .04], 'pisca fala aperta sorri', 1, 1.9, 'aperta'),
  37: R([.84, .02, 1, 1, .04], 'espia sono sorri pisca', .9, 2.9, 'desdem'), 38: R([.9, .03, 1, 1, 0], 'suspira fala desdem susto', 1.15, 1.9, 'fala'),
  40: R([1, 0, 1, 1, .03], 'olha susto suspira dupla', .95, 2.4, 'susto'), 41: R([.95, .06, 1, 1.02, 0], 'ri espia rosna', 1.05, 2, 'ri'),
  42: R([.93, -.02, 1, 1, 0], 'suspira ceu sorri olha', .9, 2.7, 'suspira'), 43: R([.88, .04, 1, 1, 0], 'aperta varre desdem', .75, 3.4, 'aperta'), 44: R([.96, .04, 1, 1, .03], 'mastiga rosna doido sono', 1.1, 2, 'rosna'),
  46: R([1, 0, 1, 1, .03], 'falha olha susto fala', 1.15, 1.6, 'falha'), 47: R([1.02, 0, 1, 1, 0], 'varre dupla sorri fala', 1.1, 1.6, 'sorri'),
  48: R([1, 0, 1, 1, 0], 'dupla aperta olha', .85, 2.6, 'aperta'), 49: R([1, 0, 1, 1, 0], 'dupla falha varre susto', 1, 1.7, 'falha', { pl: 1 }), 50: R([.78, .03, 1, 1, .08], 'aperta mastiga espia desdem', .95, 2.7, 'aperta'),
  51: R([.92, .03, 1, 1, 0], 'desdem aperta varre', .8, 3.1, 'aperta'), 52: R([.98, .05, 1, 1, 0], 'rosna mastiga aperta pulsa', 1.1, 2.1, 'rosna'), 
  56: R([1, 0, 1, 1, 0], 'suspira ri fala susto', 1, 2.1, 'fala', { ri: 1 }),
  57: R([.92, .04, 1, 1, 0], 'pulsa falha espia', .9, 2.9, 'pulsa'), 58: R([1, 0, 1, 1.03, .05], 'ri doido pisca sorri susto', 1.3, 1.1, 'doido'), 59: R([1, 0, 1, 1, 0], 'dupla susto sorri olha', 1.05, 1.8, 'susto', { pl: 1 }),
  60: R([1, -.05, 1, 1, 0], 'suspira susto pulsa sono', 1, 2.5, 'susto'), 61: R([.9, 0, 1, 1, 0], 'espia aperta', .8, 3, 'aperta'), 62: R([.86, .06, 1, 1, 0], 'sono rosna olha', .9, 3.4, 'rosna'),
  64: R([.92, 0, 1, 1, 0], 'olha aperta sono dupla', .95, 2.7, 'olha'), 
  66: R([1.04, -.03, 1, 1, 0], 'olha pulsa susto dupla', 1, 2, 'olha'), 67: R([.92, .08, 1, 1, 0], 'rosna aperta mastiga', 1.1, 2, 'rosna'), 68: R([.94, .05, 1, 1, 0], 'ceu rosna pulsa', .95, 2.5, 'pulsa'),
  70: R([.88, .04, 1, 1, .03], 'aperta suspira ri fala', 1, 2.3, 'aperta'), 71: R([1, .08, 1, 1, 0], 'rosna pulsa susto', 1.15, 1.8, 'rosna'),
  72: R([1.06, 0, 1, 1, .04], 'doido susto ri fala', 1.35, 1.2, 'doido'), 74: R([1, 0, 1, 1, 0], 'aperta varre fala olha', .9, 2.3, 'varre'),
  75: R([.97, .03, 1, 1.03, .06], 'sorri pisca aperta ceu', 1.1, 2, 'aperta'), 76: R([.95, .06, 1, 1.02, 0], 'ri espia mastiga rosna', 1.1, 1.8, 'rosna'), 
  78: R([.92, .05, 1, 1, 0], 'varre aperta dupla', .95, 2.2, 'aperta'), 79: R([.95, -.02, 1, 1, 0], 'suspira ceu pulsa', .7, 3.3, 'ceu'), 80: R([.95, .06, 1, 1, 0], 'varre rosna pulsa', 1, 2.2, 'rosna'),
  81: R([1, .05, 1, 1.03, 0], 'ri pulsa espia', 1.1, 1.7, 'ri'), 
  84: R([.88, 0, 1, 1, 0], 'suspira olha sono', .85, 3.3, 'suspira'), 85: R([.9, .02, 1, 1, .06], 'desdem pisca pulsa sorri', 1, 2.3, 'desdem'),
  86: R([.98, -.05, 1, 1, .06], 'pisca olha sorri desdem ceu', 1.05, 2, 'aperta'),
  87: R([.86, .1, 1, 1, 0], 'varre aperta pulsa', .7, 3.2, 'aperta', { ri: 1 }), 88: R([1, -.03, 1, 1, 0], 'sorri desdem rosna olha', .85, 2.4, 'rosna', { ri: 1 }), 89: R([1, 0, 1, 1, 0], 'varre dupla pulsa falha', .6, 2.2, 'varre', { pl: 1 }),
  90: R([1, -.05, 1.02, 1.02, 0], 'sorri fala pisca ri ceu olha', 1.1, 1.7, 'ri'), 91: R([1, 0, 1, 1, 0], 'ceu pulsa', .5, 3.6, 'pulsa', { pl: 1 }), 92: R([1, 0, 1, 1, 0], 'olha susto fala dupla', .8, 1.9, 'susto', { pl: 1 }), 93: R([.9, .1, 1, 1, 0], 'desdem aperta varre', .7, 3, 'aperta', { ri: 1 }),
  9: R([1.02, -.03, 1, 1.02, 0], 'sorri dupla ceu susto', 1.2, 1.5, 'ri'), 11: R([.9, 0, 1, 1, 0], 'olha suspira aperta', .8, 3.2, 'aperta'), 12: R([.9, .05, 1, 1, 0], 'desdem espia pisca', .9, 2.6, 'desdem'), 13: R([.94, .04, 1, 1, 0], 'olha suspira dupla', .8, 2.9, 'foco'),
  19: R([.9, .14, 1, 1.02, 0], 'aperta rosna olha', 1.1, 1.8, 'rosna'), 20: R([.9, .08, 1, 1, 0], 'espia pulsa aperta', .9, 3, 'pulsa'), 21: R([.98, -.02, 1, 1, 0], 'ceu olha pulsa', .8, 3.1, 'foco'), 24: R([1.02, -.03, 1, 1.03, .04], 'sorri ceu pisca dupla', 1.15, 1.7, 'sorri'),
  27: R([.95, .03, 1, 1, 0], 'olha varre falha', .9, 2.4, 'foco'), 29: R([.86, .07, 1, 1, 0], 'desdem olha sono', .75, 3.5, 'desdem'), 30: R([.96, -.02, 1, 1.02, .04], 'pisca sorri dupla desdem', 1.05, 1.8, 'susto', { pl: 1 }), 31: R([1.04, -.04, 1, 1.02, 0], 'espia sorri susto olha', 1.15, 1.6, 'sorri'),
  32: R([.95, .03, 1, 1, 0], 'sono suspira olha aperta', .9, 2.5, 'aperta'), 36: R([.9, .04, 1, 1.03, .05], 'pisca sorri varre desdem', 1.1, 1.6, 'sorri'), 39: R([.9, .1, 1, 1, 0], 'aperta rosna olha', .95, 2.7, 'rosna'), 45: R([.88, .03, 1, .98, .02], 'suspira espia pisca', .85, 2.8, 'foco'),
  54: R([.84, .1, 1, 1, 0], 'sono pulsa aperta', .7, 4, 'pulsa'), 65: R([1, 0, 1, 1.02, .03], 'olha mastiga susto sorri', 1.1, 1.7, 'aperta'), 69: R([1.05, -.05, 1, 1.05, 0], 'sorri ri dupla susto', 1.25, 1.4, 'ri'), 73: R([.95, -.02, 1, 1.01, 0], 'ceu suspira sorri', .9, 2.9, 'ceu'),
  82: R([1, 0, 1, 1, 0], 'varre foco dupla susto', 1, 1.9, 'foco'), 83: R([1, -.03, 1, 1, 0], 'dupla ceu susto suspira', 1, 2.2, 'susto', { pl: 1 }), 94: R([.94, .07, 1, 1, 0], 'aperta ceu olha', .95, 2.6, 'aperta'), 95: R([1.04, .07, 1, 1.05, 0], 'espia mastiga ri doido', 1.25, 1.5, 'ri'),
  96: R([1.03, -.03, 1, 1.04, .03], 'pisca ri dupla susto', 1.2, 1.4, 'ri'), 97: R([.88, .1, 1, 1, 0], 'aperta olha suspira', .8, 3.1, 'aperta'), 98: R([1, .05, 1, 1.03, 0], 'rosna mastiga susto sorri', 1.1, 2, 'rosna'), 99: R([.86, .12, 1, 1, 0], 'espia aperta olha', .95, 2.1, 'aperta'),
};
G.foco = G.aperta;
const ZERO = () => ({ ol: 0, lw: 0, gx: 0, gy: 0, ti: 0, as: 0, by: 0, bt: 0, mo: 0, mw: 0, mr: 0, mx: 0, gd: 0, hx: 0, hy: 0, hz: 0 }), CANAIS = Object.keys(ZERO());
const junta = (o, a, k = 1) => { if (a) for (const c in a) o[c] = (o[c] || 0) + a[c] * k; return o; };
// reação de cada estado; t em segundos, h o instante do golpe, d a duração
const ESTADO = {
  enter: (t, d, h, p) => t < d * .32 ? { ol: -.3, ti: .05 } : t < d * .5 ? G.susto[1]((t - d * .32) / (d * .3)) : G[p.g[0]][1](min(1, (t - d * .5) / (d * .42))),
  power: (t, d, h) => { const a = ss(t / max(.3, h - .15)) * (1 - ss((t - h) / .08)), b = janela(t, h - .06, h + .06, h + .7, h + 1.3); return { ol: -.4 * a + .3 * b, ti: .1 * a, bt: a, by: -.8 * a + 1.1 * b, mo: -.2 * a + .9 * b, mw: -.08 * a + .1 * b, hx: .06 * a - .1 * b }; },
  prank: (t, d, h, p) => t < d * .38 ? G.espia[1](t / (d * .42)) : G.ri[1](min(1, (t - d * .38) / (d * .55))),
  win: (t, d, h, p) => { const u = (t / 1.9) % 2; return u < 1 ? junta(G.sorri[1](u), { gy: .3 }) : G.ri[1](u - 1); },
  brake: t => { const g = janela(t, 0, .06, .3, .6), b = janela(t, .55, .7, .95, 1.2); return { ol: .28 * g - .2 * b, by: 1.2 * g + .4 * b, mo: .55 * g, mw: -.12 * g + .12 * b, gy: -.5 * g }; },
  bump: t => { const g = janela(t, 0, .04, .3, .46), z = janela(t, .42, .55, 1.15, 1.45); return { ol: -.86 * g + .1 * z, mw: -.2 * g, mo: .35 * g + .2 * z, bt: 1.2 * g, by: -g, gd: z * sin(t * 11), gy: z * .7 * cos(t * 11), hz: .13 * z * sin(t * 7), mr: .12 * z }; },
  fin: (t, d, h) => { const a = ss(t / .25) * (1 - ss((t - h) / .1)), b = janela(t, h, h + .12, d - .3, d); return { ol: -.35 * a - .16 * b, ti: .16 * a, bt: 1.1 * a, by: -a + .8 * b, mo: .15 * a + .5 * b, mw: .06 * a + .2 * b, hx: .07 * a - .05 * b }; },
  dash: (t, d, h, p) => { const q = G[p.d]?.[1](.45 + .12 * sin(t * 6)) || {}, e = min(1, t / .16); return junta(junta(ZERO(), q, .75 * e), { gy: -.12, ol: .3 * pulso(t, .05, .06), by: pulso(t, .05, .06) }); },
};
export class Rosto {
  constructor(a) {
    this.a = a; const b = a.b, id = a.info.id; this.p = ROSTOS[id] || R([1, 0, 1, 1, 0], 'olha dupla espia', .9, 2.4, 'susto'); this.x = ZERO(); this.v = ZERO(); this.n = 0; this.t = 0; this.prox = .9 + (id * .37) % 1.4; this.ato = null; this.extra = null; this.olhos = []; this.mira = null;
    for (const n in b) { const m = /^(eye|pupil|orbitEye)([LRC]?)(\w*)$/.exec(n); if (!m || !b[n].position) continue; const o = b[n], p = o.position.clone(); this.olhos.push({ o, p, q: o.quaternion.clone(), s: m[2] === 'L' ? 1 : m[2] === 'R' ? -1 : p.x > .04 ? 1 : p.x < -.04 ? -1 : 0, pup: /^p/.test(m[3]) || m[1] === 'pupil', r: p.length() || .4 }); }
    this.temPup = this.olhos.some(o => o.pup && o.s) || this.olhos.some(o => o.pup);
    this.sob = ['L', 'R'].map(s => b['brow' + s]).filter(Boolean).map((o, i) => ({ o, p: o.position.clone(), q: o.quaternion.clone(), s: o.name.endsWith('L') ? 1 : -1 })); this.boca = b.mouth && { o: b.mouth, p: b.mouth.position.clone(), q: b.mouth.quaternion.clone() };
  }
  // reação avulsa pedida pelo jogo (trombada, susto, moeda)
  reage(nome) { if (G[nome]) this.extra = { f: G[nome][1], d: G[nome][0], t: 0 }; }
  sim(h, tg) {
    const a = this.a, p = this.p, st = a.state, alvo = ZERO(), c = a.clip; this.t += h; if (st !== this.st) { this.st = st; this.ato = null; this.prox = min(this.prox, .8); }
    if (st === 'idle') { this.prox -= h; if (!this.ato && this.prox <= 0) { const g = G[p.g[this.n++ % p.g.length]] || G.olha; this.ato = { f: g[1], d: g[0], t: 0, m: this.n % 3 === 1 ? -1 : 1 }; } if (this.ato) { const q = this.ato; q.t += h; if (q.t >= q.d) { this.ato = null; this.prox = p.q * (.7 + .6 * abs(sin(this.n * 7.7 + a.seed))); } else { const e = q.f(q.t / q.d); if (q.m < 0) for (const k of ['gx', 'hy', 'hz', 'mr', 'mx', 'as']) if (e[k]) e[k] = -e[k]; junta(alvo, e, p.i); } } }
    else { const f = ESTADO[st]; if (f) junta(alvo, f(a.t, c.d, c.hit || 1.2, p), p.i); }
    if (this.extra) { const q = this.extra; q.t += h; if (q.t >= q.d) this.extra = null; else { for (const k in alvo) alvo[k] *= .25; junta(alvo, q.f(q.t / q.d), p.i); } }
    if (this.mira && st === 'idle' && !this.ato) { alvo.gx += this.mira[0]; alvo.gy += this.mira[1] || 0; alvo.hy += this.mira[0] * .3; }
    // micro movimento do olho: nunca totalmente parado, sem tremer
    const m = floor(this.t * 1.15 + a.seed), k = n => sin(m * 78.2 + n * 37.7); alvo.gx += .13 * k(1); alvo.gy += .08 * k(2);
    for (const q of CANAIS) { const w = /^h/.test(q) ? 13 : /^g/.test(q) ? 30 : 22, z = /^h/.test(q) ? .8 : .72; this.v[q] += (w * w * (alvo[q] - this.x[q]) - 2 * z * w * this.v[q]) * h; this.x[q] += this.v[q] * h; }
    const x = this.x, quanto = st === 'idle' ? 1 : .6; tg.N[3] += x.hx * quanto; tg.N[4] += x.hy * quanto; tg.N[5] += x.hz * quanto;
  }
  pose(e0, e1, pisca) {
    const x = this.x, [r0, r1, r2, r3, r4] = this.p.r, pl = this.p.pl, bl = 1 - sin(min(1, pisca) * PI) * .93, T = this;
    for (const q of this.olhos) {
      const s = q.s, ab = max(.05, min(1.5, r0 * e0 * (1 + x.ol) * (1 - max(0, x.as * (s || 0))))) * bl, k = this.temPup ? (q.pup ? 1 : 0) : .75, yaw = (x.gx + x.gd * s) * .17 * k, pit = (x.gy - (1 - min(1, ab)) * .1) * .13 * k, o = q.o, p = q.p;
      if (pl || q.pup) o.position.set(p.x + yaw * (q.pup ? .27 : .36), p.y + pit * (q.pup ? .24 : .34), p.z); else { const cy = cos(yaw), sy = sin(yaw), cp = cos(pit), sp = sin(pit), z1 = p.z * cp - p.y * sp, y1 = p.y * cp + p.z * sp; o.position.set(p.x * cy + z1 * sy, y1, z1 * cy - p.x * sy); }
      const g = (r1 + x.ti) * s, QQ = o.quaternion; if (pl || q.pup) QQ.set(0, 0, sin(g / 2), cos(g / 2)); else { const a = -pit / 2, b = yaw / 2, c = g / 2, sa = sin(a), ca = cos(a), sb = sin(b), cb = cos(b), sc = sin(c), cc = cos(c); QQ.set(sa * cb * cc + ca * sb * sc, ca * sb * cc - sa * cb * sc, ca * cb * sc - sa * sb * cc, ca * cb * cc + sa * sb * sc); } QQ.multiply(q.q); const lar = max(.6, 1 + x.lw + (1 - min(1, ab)) * .06); o.scale.set(lar, max(.05, ab), 1);
    }
    for (const q of this.sob) { const v = max(-.05, min(.05, (min(e0 * r0, 1.35) - .92) * .06 + x.by * .024 * (1 + .25 * q.s * (x.as || 0)) + max(0, -x.as * q.s) * .03)); q.o.position.set(q.p.x - q.s * max(0, x.bt) * .008, q.p.y + v, q.p.z); const g = q.s * (x.bt * .16 + r1 * .6 - max(0, x.by) * .05) / 2; q.o.quaternion.set(0, 0, sin(g), cos(g)).multiply(q.q); }
    if (this.boca) {
      const q = this.boca, d = this.p.ri ? .5 : 1, g = r4 + x.mr * d, lx = max(.6, r3 * (1 + x.mw * d) * (1 + .06 * (e1 - 1))), ly = max(.22, min(2.3, r2 * e1 * (1 + x.mo * d))), c = q.o.userData.boca;
      if (c) { const L = c.cy - 1, a = ly > 1 ? 1 + L * (1 - exp(-(ly - 1) / max(.05, L))) : ly; this.abre = a; c.e.set(min(c.cx, lx), a, g, x.mx * .03 * d); c.d.value = -max(0, x.mo) * .006; if (globalThis.EXPORTA) { q.o.scale.set(min(c.cx, lx), a, 1); q.o.quaternion.set(0, 0, sin(g / 2), cos(g / 2)).multiply(q.q); } } // aproxima do limite do queixo sem bater nele
      else { this.abre = ly; q.o.scale.set(lx, ly, 1); q.o.position.set(q.p.x + x.mx * .03 * d, q.p.y - max(0, x.mo) * .012, q.p.z); q.o.quaternion.set(0, 0, sin(g / 2), cos(g / 2)).multiply(q.q); }
    }
  }
}
