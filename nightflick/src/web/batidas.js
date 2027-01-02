// Trombada: o que cada personagem faz quando tenta ir para onde não dá. Nove maneiras de bater, e cada skin tem a sua com força, tempo e som próprios.
import { lerAto } from './atos.js';
const n = (x, k = 1) => +(x * k).toFixed(3);
const JEITOS = {
  // cara na parede, corpo achata, volta tonto
  pasta: k => `|0 C.2|.07! B0,0,.14 C.12 H0,0,.1 q${n(1 - .3 * k)} L.6,1.5,.55,.4 R-.6,1.5,.55,.4 c1,1 N0,0,.05,-.2 *j:h:5:star *q:.05|.24 B0,0,.1 q${n(1 + .1 * k)}|.5 B0,0,-.1 C${n(-.28, k)} H0,-.06,-.06 L.75,1.0,.1 R-.75,1.0,.1 N0,0,0,-.25 q.97|.85 B0,0,-.06 C0,0,${n(.14, k)} N0,0,0,.1,.2,.2|1.12 C0,0,${n(-.1, k)} N0,0,0,.05,-.2,-.15`,
  // segura com as duas mãos e empurra de volta
  palmas: k => `|0 C.1|.09! L.36,1.42,.78,-1.2 R-.36,1.42,.78,-1.2 c1,1 C.24 H0,-.06,.08 B0,0,.08 N0,0,0,-.18 *k:f:.6 *q:.03|.4 C.3 H0,-.1,.04 q.95|.62! C-.12 B0,0,-.05 L.4,1.36,.7,-1.2 R-.4,1.36,.7,-1.2 q1.04|.95 C-.05`,
  // ricocheteia, pula para trás e cai de pé
  mola: k => `|0 C.15|.06! B0,0,.12 q.76 C.2 L.7,1.3,.3 R-.7,1.3,.3 c1,1 *j:c:6:star|.3 B0,${n(.42, k)},-.12,${n(-.35, k)} q1.12 l0,.1,.2 r0,.05,.3 L.95,1.6,-.1 R-.95,1.6,-.1 N0,0,0,-.1|.52! B0,0,-.06 q.8 H0,-.14 l0 r0 C.2 *p:b:7|.74 q1.05 H0,.01|.95 q1`,
  // pesado: a parede é que sente
  muro: k => `|0 C.14 H0,-.05|.1! B0,0,.1 C.3,-.45 H0,-.08,.1 N0,-.02,.03,.12 *q:${n(.1, k)} *p:f:9 *k:f:.8 q.95|.34 B0,0,.02 C.1,-.2|.6 C-.08 N0,0,0,-.14,.3|.95 N0,0,0,-.1,-.3`,
  // máquina: tranco seco, recalcula em etapas
  lata: k => `|0 C.05|.05! B0,0,.08 C.12 q.92 N0,-.03,0,.1 *j:c:5:spark *q:.04|.14- B0,0,-.08 C-.16 q1.02 N0,0,0,-.16|.4- C0,.3 N0,0,0,0,.5|.44- C0,.3 N0,0,0,0,.5|.62- C0,-.3 N0,0,0,0,-.5|.8- C0,-.3 N0,0,0,0,-.5|1- C0`,
  // no ar: vira de costas, boia e se endireita
  ar: k => `|0 B0,.05,.05,.2|.08! B0,.1,.12,.35 C.2 q.88 L.6,1.5,.5 R-.6,1.5,.5 c1,1 *k:f:.6|.36 B${n(.06, k)},.28,-.16,${n(-.6, k)},0,${n(.25, k)} L.9,1.4,-.2 R-.9,1.4,-.2 l0,.1,.25 r0,.05,.32 N0,0,0,.2|.75 B${n(-.05, k)},.12,-.05,.14,0,${n(-.12, k)} l0 r0|1.1 B0,0,0,0,0,0`,
  // elegante: para com um dedo e ajeita a roupa
  classe: k => `|0 C.05|.1! R-.22,1.45,.82,-1.3 c.3,.9 C.08,-.25 H0,-.02,.03 N0,.02,0,-.08,.1 *e:r:3|.45 R-.24,1.45,.78,-1.3 N0,.03,0,-.14,.45 C.02,-.2|.75! R-.28,1.18,.44,.2 c.7 C-.08 N0,.03,0,-.12,-.1|.92! R-.26,1.05,.46,.2|1.1 R-.28,1.2,.42,.2`,
  // rodopia com o impacto e tenta fingir que foi de propósito
  roda: k => `|0 C.1|.07! B0,0,.1 C.15 q.86 L.7,1.4,.4 R-.7,1.4,.4 c1,1 *j:c:6:star|.5 B0,.08,-.08,0,6.283 q1.04 L1.0,1.3,0 R-1.0,1.3,0|.7 B0,0,0,0,6.283,.12 H.05 C0,0,-.12|.9 B0,0,0,0,6.283,-.06 C0,0,.08 L.85,1.45,.25 R-.85,1.45,.25 N0,.02,0,-.14|1.1 B0,0,0,0,6.283`,
  // leva o golpe na testa, segura a cabeça e bate o pé
  testa: k => `|0 N0,0,.05,.2|.07! B0,0,.1 N0,-.03,.08,.28 C.16 q.94 *j:h:4:star *q:.03|.26 B0,0,-.08 N0,0,-.04,-.35 C-.2 R-.7,1.4,.3|.5 R-.24,1.95,.62,-1.2,.3 c.7 C.18 H0,-.08 N0,0,0,.18,0,.14 e.3,.7|.72 r0,.14,.12 R-.24,1.98,.62,-1.2,.3|.84! r0,0 q.96 *p:f:4|1.0 C.05`,
};
const D = { pasta: 1.4, palmas: 1.15, mola: 1.15, muro: 1.2, lata: 1.15, ar: 1.35, classe: 1.4, roda: 1.4, testa: 1.3 };
// jeito, força, som
const Q = `0 classe 1 AHEM
1 classe 1.1 TSSK
2 ar 1 WHOOM
3 lata 1 CLICK
4 pasta 1.3 CLACK
5 palmas 1.1 SKID
6 lata 1.2 BZZT
7 muro 1.2 KRAKK
8 ar 1 KRRK
9 mola 1.3 BOINK
10 ar 1.1 WHUMP
11 muro .8 CLONK
12 testa .9 SCUSI
13 ar .7 OOPS
14 muro 1.1 SQUISH
15 palmas .8 HMM
16 muro 1 CLANK
17 muro 1.1 THUD
18 mola 1.2 BOING
19 ar 1.2 GRUMBLE
20 ar .9 HUSH
21 lata .9 DING
22 ar 1.1 THUNK
23 classe .8 VOIP
24 lata 1.3 BONG
25 testa 1.3 KRAK
26 lata 1 CLANG
27 lata 1.3 CLANK
28 classe 1 HMPH
29 muro 1.1 THUNK
30 lata 1.1 CLONK
31 testa 1 BONK
32 palmas 1.1 SKID
33 testa 1.2 THUD
34 pasta 1.4 SPLAT
35 mola 1.2 BZZT
36 roda 1.2 SCRATCH
37 ar .9 SHH
38 muro 1.4 THOOM
39 muro 1.3 BWOING
40 pasta 1 FLOP
41 roda .8 RUSTLE
42 palmas .9 CREAK
43 ar .8 CLINK
44 pasta .9 UGH
45 classe .8 TINK
46 pasta 1.3 SMUDGE
47 lata 1.2 CLONK
48 mola .8 FOLD
49 lata 1.3 BEEP
50 testa 1 DANG
51 palmas 1 CLANG
52 muro 1.3 KRAK
53 mola 1 SPLUT
54 muro 1.5 DOOM
55 ar 1 BLOOP
56 roda .9 GASP
57 ar 1.1 VOID
58 pasta 1.4 BOING
59 mola 1.2 ROLL
60 ar 1.2 BOO
61 palmas .7 HMM
62 muro 1.2 GRIND
63 muro 1.1 KLANG
64 testa .9 OOF
65 mola 1 CLACK
66 roda .9 WUB
67 muro 1.1 BUTT
68 ar 1 FWOOM
69 pasta 1.3 SQUISH
70 lata 1.1 CLONK
71 muro 1.2 BUBBLE
72 pasta 1.2 EUREKA
73 ar .8 SHIMMER
74 palmas 1 LEVEL
75 mola 1.1 BONK
76 testa 1.2 CHOMP
77 muro 1 KRUNCH
78 lata 1 TWANG
79 palmas .7 TING
80 lata 1.3 CLUNK
81 mola 1.1 BONK
82 lata 1 FLICK
83 mola 1.5 BLOOP
84 classe .8 REST
85 ar 1 SHIMMER
94 palmas 1.2 CLANG
95 pasta 1.4 CHOMP
96 roda 1 RATTLE
97 classe 1.1 RIPPLE
98 testa 1.3 GROWF
99 roda .9 FSSH`;
export const BATIDAS = Object.fromEntries(Q.split('\n').map(l => { const [id, j, k, som] = l.split(' '); return [id, lerAto(`${D[j]} !${som} ` + JEITOS[j](+k))]; }));
// Sentinela CK: o corpo para primeiro, a cabeça chega depois e a luz da armadura falha
BATIDAS[86] = lerAto('.8 !CLANK |0 C.12|.07! B0,.06,.12,.3 C.22 q.9 L.62,1.45,.5,-1 R-.62,1.45,.5,-1 c1,1 N0,0,-.04,-.22 *k:f:.6 *j:f:7:spark *q:.05|.2 B.03,.16,-.12,-.45,0,.16 N0,-.02,.08,.34,.1 L.92,1.35,-.1 R-.88,1.45,-.15 l0,.08,.25 r0,.03,.34|.42 B-.03,.1,-.06,.12,0,-.12 N0,.02,0,-.12,-.22,-.12 C-.08 c.4,.2|.62 B.01,.04,0,-.04,0,.04 N0,.02,0,.04,.14');
export const JEITO = Object.fromEntries(Q.split('\n').map(l => l.split(' ').slice(0, 2)));
JEITO[86] = 'ar';
// Secret CK: cada um tropeça do próprio jeito
Object.assign(BATIDAS, {
  86: lerAto('.9 !SPLORCH |0 C.12|.07! B0,.0,.12,.16 C.22 q.86 L.66,1.4,.5,-1 R-.66,1.4,.5,-1 c.6,.6 N0,0,-.04,-.22 *k:f:.6 *j:f:9:gota2 *q:.05|.24 B0,.02,-.1,-.3 q1.05 N0,-.02,.08,.3,.1 L.94,1.3,-.1 R-.9,1.4,-.15 l0,.04,.25 r0,.02,.34|.5 B0,0,-.05,.06 N0,.02,0,-.1,-.18,-.1 C-.08 c.3,.2|.72 B0 N0,.02,0,.02,.1'),
  87: lerAto('.9 !BONK |0 C.1|.08! B0,0,.12,.12 C.2 N0,-.06,.0,.34 q.92 L.6,1.3,.5,.2 R-.66,1.3,.4,-.6 *k:f:.5 *j:h:6:runa *q:.04|.3 B0,0,-.08,-.12 N0,0,0,-.2,.16 L.72,1.1,.4,.1 R-.5,1.62,.5,-.7,0,0 C-.06|.6 N0,0,.02,.16,-.1 R-.48,1.58,.52,-.7|.8 N0,0,0,.05'),
  88: lerAto('1.15 !BOOONG |0 C.14|.08! B0,0,.14,.14 q.84 C.26 N0,0,.02,.1 L.7,1.1,.4,.6,0,1.5 R-.8,1.3,.1 *k:h:1.1 *o:b:1.8 *j:h:9:raio *q:.08 ~N5:.24,34,0,.08,1.1|.34 B0,0,-.08,-.12 q1.04 C-.06 H0,-.03|.7 B.03,0,-.02 N0,0,0,-.05,.3 H.04|.95 B0 N0,0,0,.04,-.1'),
  89: lerAto('.9 !CLONK |0! C.1|.08! B0,0,.1,.1 C.2 N0,-.12,.0,.1,.5 q.9 *k:f:.6 *j:h:8:bit *p:f:6 *q:.06|.22! B0,0,-.04,-.08 N0,-.1,0,0,2.2|.36! N0,-.06,0,0,4.1 L.9,1.1,.3,.4,0,1.7|.5! N0,-.02,0,0,5.6 C.04|.64! N0,.06,0,-.06,6.283 *j:h:4:bit|.78! N0,0,0,0,6.283'),
  90: lerAto('.95 !OOF |0 C.1|.08! B0,0,.12 q.88 C.2 L.5,1.44,.62,-1.2 R-.5,1.44,.62,-1.2 N0,0,.02,-.2 c.2,.2 *k:f:.6 *j:f:7:no *q:.04|.3 B0,0,-.1,-.2 L1.0,1.5,-.1,-.3,.9 R-1.0,1.5,-.1,-.3,-.9 l0,0,.3,-.2 N0,0,.04,.2|.55 B0,0,-.02,.04 L.76,1.24,.4 R-.76,1.24,.4 N0,0,.02,-.1,.2,.1|.78 N0,0,.02,-.12,-.1'),
  91: lerAto('1 !TINK |0 C.06|.09! B0,.04,.1,.1 N0,.02,.05,.1,0,.0 R-.5,1.3,.6,-1 L.6,1.2,.5,-.8 q.95 *k:h:.6 *j:h:8:brilho *q:.03|.32 B0,.12,-.14,-.25 N0,.1,-.03,-.2,0,.5 R-.9,1.2,.1 L.9,1.2,.1|.62 B0,.06,-.06,.05 N0,.04,0,.05,0,-.3|.85 B0,.01,0 N0,.01,0,0,0,.05'),
  92: lerAto('1 !MAMMA |0|.08! B0,0,.12,.2 N0,0,.05,.2 q.9 L.9,1.5,.5 R-.6,1.3,.6,-1 *k:f:.5 *j:f:8:fitinha *q:.05|.24 B0,.03,-.16,-.34 N0,.02,-.02,-.2,0,.3 L.84,1.6,.2|.46 B0,0,-.04,.18,.0,.06 N0,0,.03,.14,0,-.3 L.8,1.24,.46|.68 B0,0,0,-.08 N0,0,0,-.04,.3,.1|.85 B0 R-.74,1.4,.3,-1.5 N0,0,0,0,-.2'),
  100: lerAto('1 !KA-CLUNK |0 C.1|.08! B0,0,.12,.1 C.2 N0,0,.05,.12 q.94 L.8,1.35,.5,-1 R-.8,1.35,.5,-1 c0,0 *k:f:.7 *e:f:12 *j:f:4:gear *q:.06|.26 B0,0,-.14,-.1 C-.14 N0,.03,-.02,-.12 L1.0,1.1,.1 R-1.0,1.1,.1|.44! N0,0,0,.05,.22|.58! N0,0,0,.05,-.22|.74! N0,0,0,.02,0 C.02'),
  93: lerAto('.85 !TCH |0 C.08|.08! B0,0,.08,.05 C.16,.2 L.46,1.2,.72,1.4,-1,0 R-.7,1.3,.4,-.4 N0,0,.02,.1 q.96 *k:f:.6 *s:I:.5 *j:f:6:raio *q:.04|.28 B0,0,-.05,-.08 C-.1,.1 N0,.02,0,-.12,-.3 R-.84,.95,.2,1,0,-1.9|.56 N0,0,0,.06,.35 L.72,.96,.34,1.7,-.62,0|.72 N0,0,0,.08,.06'),
});
Object.assign(JEITO, { 86: 'ar', 87: 'lata', 88: 'muro', 89: 'lata', 90: 'palmas', 91: 'ar', 92: 'roda', 93: 'classe', 100: 'lata' });
