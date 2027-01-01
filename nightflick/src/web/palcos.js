// Palcos das cenas finais: céu, chão e peças de fundo montados sob medida para cada skin. Tudo é geometria simples, juntada por peça e repetida por instância.
import { T } from './look.js';
const { sin, cos, PI, min, max, abs } = Math, sorte = i => { const s = sin(i * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };
export const GEO = {
  bola: () => new T.SphereGeometry(.5, 28, 20), caixa: () => new T.BoxGeometry(1, 1, 1), cil: () => new T.CylinderGeometry(.5, .5, 1, 28), cone: () => new T.ConeGeometry(.5, 1, 24), aro: () => new T.TorusGeometry(.5, .06, 10, 40), rosca: () => new T.TorusGeometry(.5, .18, 14, 40), disco: () => new T.CircleGeometry(.5, 40), plano: () => new T.PlaneGeometry(1, 1), meia: () => new T.SphereGeometry(.5, 28, 14, 0, 2 * PI, 0, PI / 2), tubo: () => new T.CylinderGeometry(.5, .5, 1, 28, 1, true), capsula: () => new T.CapsuleGeometry(.25, .5, 6, 18), piram: () => new T.ConeGeometry(.7, 1, 4).rotateY(PI / 4), gema: () => new T.OctahedronGeometry(.5), pedra: () => new T.IcosahedronGeometry(.5, 1), funil: () => new T.CylinderGeometry(.5, .28, 1, 28), dente: () => new T.ConeGeometry(.16, .5, 10), hexa: () => new T.CylinderGeometry(.5, .5, 1, 6),
};
// peça de fundo: lista de [forma, cor, x, y, z, sx, sy, sz, rx, ry, rz]; cor com ! brilha
const L = '#ffd98a!', q = (...a) => a;
const PECA = {
  torre: c => [q('caixa', c, 0, 2, 0, 1, 4, 1), q('piram', c, 0, 4.7, 0, 1, 1.6, 1), q('caixa', L, 0, 3, .51, .22, .5, .04), q('caixa', L, 0, 1.7, .51, .22, .5, .04)],
  predio: c => [q('caixa', c, 0, 2.2, 0, 1.4, 4.4, 1.2), ...[...Array(8)].map((_, i) => q('caixa', i % 3 ? L : c, (i % 2 - .5) * .6, .9 + (i >> 1) * .95, .61, .26, .42, .03))],
  arvore: c => [q('cil', c, 0, .9, 0, .28, 1.8, .28), q('cil', c, .4, 2, 0, .13, 1.3, .13, 0, 0, -.7), q('cil', c, -.4, 2.1, .1, .13, 1.4, .13, 0, 0, .7), q('cil', c, 0, 2.2, -.2, .13, 1.3, .13, -.4), q('cil', c, .95, 2.75, 0, .07, .8, .07, 0, 0, -.2), q('cil', c, -1, 2.8, .1, .07, .8, .07, 0, 0, .1)],
  copa: c => [q('cil', '#4a3028', 0, .8, 0, .3, 1.6, .3), q('pedra', c, 0, 2.2, 0, 1.9, 1.6, 1.9), q('pedra', c, .7, 1.9, .3, 1.1, 1, 1.1), q('pedra', c, -.7, 2, -.2, 1.2, 1, 1.2)],
  pinheiro: c => [q('cil', '#3a281e', 0, .3, 0, .24, .6, .24), q('cone', c, 0, 1.1, 0, 1.6, 1.4, 1.6), q('cone', c, 0, 1.9, 0, 1.25, 1.2, 1.25), q('cone', c, 0, 2.6, 0, .85, 1.1, .85)],
  palmeira: c => [q('cil', '#6a4a30', .1, 1.3, 0, .2, 2.7, .2, 0, 0, -.1), ...[...Array(7)].map((_, i) => q('cone', c, .25 + .6 * sin(i * .9), 2.6, .6 * cos(i * .9), .3, 1.4, .08, 1.75 * cos(i * .9), 0, -1.75 * sin(i * .9)))],
  cacto: c => [q('capsula', c, 0, 1.1, 0, 1.1, 2.2, 1.1), q('capsula', c, .5, 1.3, 0, .6, .9, .6), q('capsula', c, -.5, 1.05, 0, .6, .8, .6), q('caixa', c, 0, 1, 0, 1, .22, .22)],
  coluna: c => [q('cil', c, 0, .12, 0, 1.1, .24, 1.1), q('cil', c, 0, 2, 0, .7, 3.6, .7), q('cil', c, 0, 3.9, 0, 1.1, .26, 1.1), q('caixa', c, 0, 4.1, 0, 1.3, .2, 1.3)],
  arco: c => [q('caixa', c, -1, 1.2, 0, .4, 2.4, .5), q('caixa', c, 1, 1.2, 0, .4, 2.4, .5), q('aro', c, 0, 2.3, 0, 2.2, 2.2, 3)],
  lanterna: c => [q('cil', '#2a1a1a', 0, 5, 0, .03, 3, .03), q('bola', c + '!', 0, 3.2, 0, .9, 1, .9), q('cil', '#2a1a1a', 0, 3.72, 0, .4, .1, .4), q('cil', '#2a1a1a', 0, 2.7, 0, .4, .1, .4)],
  cortina: c => [...Array(7)].map((_, i) => q('cil', c, (i - 3) * .42, 2.6, .1 * (i % 2), .46, 5.4, .4)),
  holofote: c => [q('cone', c + '!', 0, 2.6, 0, 1.7, 5.2, 1.7), q('cil', '#1c1826', 0, 5.4, 0, .6, .6, .6)],
  cristal: c => [q('gema', c, 0, 1.1, 0, .8, 3, .8, 0, 0, .08), q('gema', c, .5, .7, .1, .5, 1.8, .5, 0, 0, -.35), q('gema', c, -.5, .6, 0, .5, 1.6, .5, 0, 0, .4)],
  lapide: c => [q('caixa', c, 0, .6, 0, .9, 1.2, .24), q('cil', c, 0, 1.2, 0, .9, .24, .9, PI / 2), q('caixa', '#241c2c', 0, .9, .13, .5, .07, .02), q('caixa', '#241c2c', 0, .72, .13, .36, .07, .02)],
  roda: c => [q('rosca', c, 0, 2, 0, 3, 3, 2), ...[...Array(10)].map((_, i) => q('caixa', c, 1.9 * sin(i * PI / 5), 2 + 1.9 * cos(i * PI / 5), 0, .4, .5, .5, 0, 0, -i * PI / 5)), q('cil', c, 0, 2, 0, .7, .5, .7, PI / 2)],
  onda: c => [q('meia', c, 0, 0, 0, 3.4, 2.6, 1.3), q('meia', '#e8fbff', .3, .75, .12, 2.3, 1.7, 1), q('meia', c, .5, 0, .3, 3.2, 2, 1.2)],
  nuvem: c => [q('bola', c, 0, 3, 0, 1.6, 1.1, 1.1), q('bola', c, .8, 2.8, .1, 1.2, .8, .9), q('bola', c, -.8, 2.85, 0, 1.3, .8, .9)],
  tori: c => [q('cil', c, -1, 1.4, 0, .26, 2.8, .26), q('cil', c, 1, 1.4, 0, .26, 2.8, .26), q('caixa', c, 0, 2.8, 0, 3.1, .26, .34), q('caixa', '#241418', 0, 3, 0, 3.4, .16, .44), q('caixa', c, 0, 2.2, 0, 2.3, .18, .2)],
  piram: c => [q('piram', c, 0, 1.6, 0, 3.2, 3.2, 3.2), q('piram', '#ffcf5c!', 0, 3.02, 0, .56, .5, .56)],
  duna: c => [q('meia', c, 0, -.1, 0, 5, 1.7, 2.6), q('meia', c, 1.5, -.1, .6, 4, 1.1, 2)],
  estante: c => [q('caixa', c, 0, 1.8, 0, 2, 3.6, .5), ...[...Array(20)].map((_, i) => q('caixa', ['#c94a3a', '#e8b84a', '#3a8a7a', '#5a5aa8', '#d8c8a8'][i * 7 % 5], -.78 + (i % 5) * .39, .55 + (i / 5 | 0) * .85, .16, .28, .62 - .1 * (i % 3), .4))],
  cano: c => [q('cil', c, 0, 2.5, 0, .6, 5, .6), q('cil', c, 0, 1.6, 0, .85, .3, .85), q('cil', c, 0, 3.4, 0, .85, .3, .85), q('bola', '#7dff9a!', 0, 2.5, .3, .3, .3, .2)],
  caixasom: c => [q('caixa', c, 0, 1.6, 0, 1.6, 3.2, 1), q('cil', '#0c0a12', 0, 1, .5, 1.1, .1, 1.1, PI / 2), q('cil', '#ffffff', 0, 1, .55, .4, .1, .4, PI / 2), q('cil', '#0c0a12', 0, 2.4, .5, .8, .1, .8, PI / 2), q('cil', '#ffffff', 0, 2.4, .55, .3, .1, .3, PI / 2)],
  bandeira: c => [q('cil', '#5a3a28', 0, 2, 0, .1, 4, .1), q('caixa', c, .5, 2.7, 0, .9, 2.2, .05), q('cil', '#fff0d0', .5, 2.9, .03, .5, .05, .5, PI / 2)],
  vela: c => [q('cil', c, 0, .9, 0, .5, 1.8, .5), q('bola', '#ffb84a!', 0, 2.1, 0, .26, .55, .26)],
  gelo: c => [q('cone', c, 0, 1.4, 0, .9, 2.8, .9), q('cone', c, .6, .8, .2, .6, 1.6, .6, 0, 0, -.12), q('cone', c, -.6, .7, 0, .6, 1.4, .6, 0, 0, .14)],
  vulcao: c => [q('cone', c, 0, 1.5, 0, 5, 3, 5), q('cil', '#ff7a2a!', 0, 2.6, 0, .9, .2, .9), q('cone', '#ff7a2a!', .5, 1.7, 1.2, .3, 2.2, .1, -.68)],
  cogu: c => [q('cil', '#efe2cc', 0, .9, 0, .5, 1.8, .5), q('meia', c, 0, 1.6, 0, 2.2, 2, 2.2), q('disco', '#fff6e0', .4, 2.35, .72, .4, .4, 1, -.6), q('disco', '#fff6e0', -.45, 2.1, .85, .3, .3, 1, -.4)],
  bolha: c => [q('bola', c, 0, 1, 0, .5, .5, .5), q('bola', c, .4, 2.2, .1, .3, .3, .3), q('bola', c, -.3, 3.3, 0, .4, .4, .4)],
  alga: c => [...Array(5)].map((_, i) => q('capsula', c, .16 * sin(i * 1.4) + (i % 2) * .5, .5 + i * .62, 0, .4, 1.1, .16, 0, 0, .35 * cos(i * 1.4))),
  mastro: c => [q('cil', '#5a3a24', 0, 2.6, 0, .2, 5.2, .2), q('caixa', c, 0, 3.1, .1, 2.6, 2, .08), q('caixa', c, 0, 1.4, .1, 2.2, 1, .08), q('cil', '#5a3a24', 0, 4.15, 0, .1, 2.9, .1, 0, 0, PI / 2)],
  portao: c => [...[...Array(7)].map((_, i) => q('cil', c, (i - 3) * .42, 1.2, 0, .07, 2.4, .07)), ...[...Array(7)].map((_, i) => q('cone', c, (i - 3) * .42, 2.5, 0, .18, .34, .18)), q('caixa', c, 0, 2, 0, 3, .08, .08), q('caixa', c, 0, .5, 0, 3, .08, .08)],
  neon: c => [q('caixa', c + '!', 0, 3.6, 0, 1.6, .08, .08), q('caixa', c + '!', 0, 2, 0, 1.6, .08, .08), q('caixa', c + '!', -.8, 2.8, 0, .08, 1.68, .08), q('caixa', c + '!', .8, 2.8, 0, .08, 1.68, .08)],
  bloco: c => [q('caixa', c, 0, .55, 0, 1.1, 1.1, 1.1), q('caixa', '#fff3d8', .1, 1.6, 0, 1, 1, 1, 0, .4)],
  carta: c => [q('caixa', '#fff6e4', 0, 2, 0, 2, 3, .06, 0, 0, .1), q('gema', c, 0, 2, .04, .9, 1.2, .06, 0, 0, .1)],
  dado: c => [q('caixa', c, 0, .8, 0, 1.6, 1.6, 1.6, 0, .5), q('bola', '#fff6e4', .05, 1.62, .05, .34, .06, .34), q('bola', '#fff6e4', -.45, .8, .72, .34, .34, .06, 0, .5), q('bola', '#fff6e4', .3, 1.1, .8, .3, .3, .2)],
  rocha: c => [q('pedra', c, 0, .9, 0, 1.7, 2.4, 1.5), q('pedra', c, .8, .4, .4, 1.1, 1, 1)],
  pico: c => [q('cone', c, 0, 1.9, 0, 3.6, 3.8, 3.6), q('cone', '#f2f8ff', 0, 3.25, 0, 1.1, 1.16, 1.1)],
  flor: c => [q('cil', '#3f7a3a', 0, 1.2, 0, .14, 2.4, .14), ...[...Array(6)].map((_, i) => q('bola', c, .55 * sin(i * PI / 3), 2.6 + .55 * cos(i * PI / 3), 0, .7, .7, .2)), q('bola', '#ffd35c', 0, 2.6, .1, .5, .5, .3)],
  trigo: c => [...Array(7)].map((_, i) => q('capsula', c, (i - 3) * .3, .8 + .2 * (i % 3), .2 * (i % 2), .22, 1.7, .22, 0, 0, .08 * (i - 3))),
  barril: c => [q('cil', c, 0, .6, 0, .9, 1.2, .9), q('cil', '#2c2030', 0, .3, 0, .95, .1, .95), q('cil', '#2c2030', 0, .9, 0, .95, .1, .95)],
  poste: c => [q('cil', c, 0, 1.7, 0, .12, 3.4, .12), q('bola', L, 0, 3.5, 0, .5, .6, .5), q('cone', c, 0, 3.95, 0, .6, .3, .6)],
  telao: c => [q('caixa', '#15101f', 0, 3, 0, 3, 1.9, .2), q('caixa', c + '!', 0, 3, .11, 2.7, 1.6, .02), q('cil', '#15101f', 0, 1, 0, .16, 2.2, .16)],
  vitral: c => [q('caixa', '#1c1626', 0, 2, 0, 1.7, 3.8, .16), ...[c, '#ffd35c', '#5fd3ef', '#e0394f', '#7dd87d', c].map((k, i) => q('caixa', k + '!', (i % 2 - .5) * .74, .95 + (i >> 1) * 1.1, .1, .64, .96, .03))],
  planeta: c => [q('bola', c, 0, 3.4, 0, 1.9, 1.9, 1.9), q('aro', '#ffe3b0', 0, 3.4, 0, 3, 3, .5, 1.3, .3)],
  lua: c => [q('bola', c + '!', 0, 4.6, 0, 2.6, 2.6, .5)],
  mesa: c => [q('caixa', c, 0, .95, 0, 2.2, .16, 1), q('caixa', c, -.9, .45, 0, .14, .9, .8), q('caixa', c, .9, .45, 0, .14, .9, .8), q('cil', '#7dffb0!', -.4, 1.3, 0, .3, .55, .3), q('bola', '#ff6fb0!', .4, 1.28, 0, .5, .5, .5)],
  prato: c => [q('caixa', '#5a3a28', 0, 1.6, 0, 2.2, 3.2, .2), ...[...Array(6)].map((_, i) => q('cil', i % 2 ? c : '#fff6ec', (i % 2 - .5) * 1, .7 + (i >> 1) * 1, .16, .8, .08, .8, PI / 2))],
  tubo: c => [q('tubo', c, 0, 1.4, 0, 1.3, 2.8, 1.3), q('aro', c, 0, 2.8, 0, 1.4, 1.4, 2, PI / 2)],
  osso: c => [q('rosca', c, 0, .6, 0, 2.6, 3.2, 1), q('rosca', c, 0, .6, .8, 2.2, 2.8, 1), q('rosca', c, 0, .6, -.8, 2.2, 2.8, 1)],
  bambu: c => [...Array(3)].flatMap((_, i) => [q('cil', c, (i - 1) * .5, 2.8, .3 * (i % 2), .22, 5.6, .22), q('cil', '#c8e08a', (i - 1) * .5, 1.4 + i * .5, .3 * (i % 2), .27, .07, .27), q('cil', '#c8e08a', (i - 1) * .5, 3.2 + i * .4, .3 * (i % 2), .27, .07, .27)]),
  galera: c => [...Array(4)].flatMap((_, i) => [q('bola', c, (i - 1.5) * .7, .85 + .12 * (i % 2), 0, .5, .5, .5), q('capsula', c, (i - 1.5) * .7, .35, 0, .9, .9, .7), q('capsula', c, (i - 1.5) * .7 + .28, 1.2, 0, .22, .7, .22, 0, 0, -.2)]),
  fogo: c => [q('cone', c + '!', 0, .8, 0, .9, 1.7, .9), q('cone', '#fff0a0!', 0, .55, .1, .5, 1, .5), q('caixa', '#4a3020', 0, .1, 0, 1.2, .2, .3, 0, .5), q('caixa', '#4a3020', 0, .1, 0, 1.2, .2, .3, 0, -.6)],
  quadro: c => [q('caixa', '#b98a3a', 0, 2.4, 0, 1.7, 2.1, .14), q('caixa', c, 0, 2.4, .08, 1.4, 1.8, .02), q('bola', '#f4e6d0', 0, 2.55, .08, .6, .7, .04)],
  teia: c => [q('aro', c, 0, 2.6, 0, 1.2, 1.2, .4), q('aro', c, 0, 2.6, 0, 2.2, 2.2, .25), q('aro', c, 0, 2.6, 0, 3.2, 3.2, .2), ...[0, 1, 2, 3].map(i => q('caixa', c, 0, 2.6, 0, .04, 3.6, .04, 0, 0, i * PI / 4))],
  cenario: c => [q('caixa', c, 0, 1.4, 0, 3, 2.8, .1), q('caixa', '#fff3d8', 0, 1.4, .06, 2.7, .06, .02), q('caixa', '#5a3a24', -.9, 1.2, -.3, .1, 2.6, .1, .2)],
};
const mergeGeometries = l => { const r = new T.BufferGeometry(); for (const [n, k] of [['position', 3], ['normal', 3], ['color', 3], ['acende', 1]]) { const t = l.reduce((v, g) => v + g.attributes[n].array.length, 0), A = new Float32Array(t); let o = 0; for (const g of l) { A.set(g.attributes[n].array, o); o += g.attributes[n].array.length; } r.setAttribute(n, new T.BufferAttribute(A, k)); } for (const g of l) g.dispose(); return r; };
const vestir = (g, c) => { const n = g.attributes.position.count, C = new Float32Array(n * 3), E = new Float32Array(n), br = c.endsWith('!'), k = new T.Color(br ? c.slice(0, -1) : c); for (let i = 0; i < n; i++) { C[i * 3] = k.r; C[i * 3 + 1] = k.g; C[i * 3 + 2] = k.b; E[i] = br ? 1 : 0; } g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setAttribute('acende', new T.BufferAttribute(E, 1)); return g; };
function junta(l) { const M = new T.Matrix4(), Q = new T.Quaternion(); return mergeGeometries(l.map(([f, c, x, y, z, a = 1, b = a, d = a, rx = 0, ry = 0, rz = 0]) => { let g = GEO[f](); if (g.index) g = g.toNonIndexed(); g.applyMatrix4(M.compose(new T.Vector3(x, y, z), Q.setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(a, b, d))); return vestir(g, c); })); }
const CEU = `uniform float t,modo;uniform vec3 a,b,s;varying vec3 vD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*n2(p);p=p*2.03+7.1;k*=.5;}return v;}
void main(){vec3 d=normalize(vD);float y=d.y,g=atan(d.x,-d.z);vec3 c=mix(b,a,smoothstep(-.02,.62,y));vec2 p=vec2(g*2.4,y*4.);
if(modo<.5){float k=fb(p*1.3+vec2(t*.05,0.));c=mix(c,s,smoothstep(.5,.85,k)*.55*smoothstep(-.02,.2,y));}
else if(modo<1.5){vec2 q=vec2(g*16.,y*22.),i=floor(q);float r=h(i);vec2 f=fract(q)-.5;float m=smoothstep(.13,.0,length(f+.3*vec2(h(i+3.)-.5,h(i+9.)-.5)))*step(.8,r);c+=s*m*(.6+.4*sin(t*2.+r*40.));c=mix(c,s,smoothstep(.55,.95,fb(p+3.))*.28);}
else if(modo<2.5){float r=length(vec2(g,(y-.16)*1.1)*vec2(cos(y),1.));float m=smoothstep(.34,.33,r)*(1.-smoothstep(.0,.02,.5-abs(fract(y*22.-t*.1)-.5)-.3*smoothstep(.3,.0,y))*step(y,.2));c=mix(c,s,m);c+=s*.35*exp(-r*3.);}
else if(modo<3.5){float k=smoothstep(.0,.05,sin(atan(y-.12,g)*14.+t*.5));c=mix(c,s,k*.34);vec2 q=mat2(.8,-.6,.6,.8)*vec2(g,y)*26.;vec2 f=fract(q)-.5;c=mix(c,s,.4*(1.-smoothstep(.0,.08,length(f)-.42*smoothstep(1.2,.2,length(vec2(g,y))))));}
else if(modo<4.5){float k=0.;for(int i=0;i<4;i++){float f=float(i);k+=smoothstep(.10,.0,abs(sin(g*3.+f*1.9+.25*sin(t*.4+f))-.2-y*.1))*(.5-.08*f);}c+=s*k*.4*smoothstep(-.1,.7,y);c+=s*.12*fb(p*2.+t*.1);}
else if(modo<5.5){float f=abs(sin(g*13.+sin(y*3.)*.25));c=mix(b,a,f*.8);c*=.55+.6*smoothstep(1.,.0,abs(g)*.5+abs(y-.2)*.6);c+=s*.25*smoothstep(.55,.0,length(vec2(g,y-.15)));}
else if(modo<6.5){float l=smoothstep(.05,.0,abs(fract(g*7.)-.5)*.5)+smoothstep(.06,.0,abs(fract(y*13.-t*.35)-.5)*.5);c+=s*l*.32*smoothstep(.75,.0,abs(y));}
else if(modo<7.5){float r=length(vec2(g,y-.14)),w=atan(y-.14,g);float k=smoothstep(.0,.6,sin(w*3.+r*13.-t*1.7));c=mix(c,s,k*.5*smoothstep(.0,.35,r));c*=smoothstep(.04,.3,r);}
else if(modo<8.5){float k=smoothstep(.75,.95,fb(vec2(g*3.,y*7.-t*.6)));float w=fb(p*1.4+vec2(t*.2,0.));c=mix(c,s*.5,smoothstep(.35,.8,w)*.6);c+=s*step(.985,sin(floor(t*2.7)*17.3))*.4*smoothstep(.0,.6,y);}
else if(modo<9.5){float w=sin(g*3.+t*.3)*.12+.32;float k=smoothstep(.0,.05,y-w+.1*sin(g*11.+t))*smoothstep(.42,.0,y-w);c+=mix(s,b,smoothstep(.0,.3,y-w))*k*(.55+.35*sin(g*60.+t*2.));}
else{float k=step(.5,fract(g*4.774)),m=step(.5,fract(y*5.));c=mix(c,s,.24*abs(k-m));}
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
const MODO = { nuvens: 0, estrelas: 1, sol: 2, gibi: 3, mar: 4, cortina: 5, neon: 6, vortice: 7, tempestade: 8, aurora: 9, xadrez: 10 };
// desenho do chão em cinza, multiplicado pela cor do palco
const PISO = {
  liso(x) { }, laje(x) { x.strokeStyle = '#6a6a6a'; x.lineWidth = 7; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); } }, madeira(x) { for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#d8d8d8' : '#f4f4f4'; x.fillRect(0, i * 42.7, 256, 42.7); x.fillStyle = '#7a7a7a'; x.fillRect(0, i * 42.7, 256, 3); x.fillRect(i * 97 % 256, i * 42.7, 3, 42.7); } },
  xadrez(x) { x.fillStyle = '#5a5a5a'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) x.fillRect(i * 64, j * 64, 64, 64); }, areia(x) { x.strokeStyle = '#c4c4c4'; x.lineWidth = 6; for (let i = 0; i < 8; i++) { x.beginPath(); for (let k = 0; k <= 256; k += 16) x.lineTo(k, i * 32 + 16 + 6 * sin(k / 256 * 2 * PI * 2)); x.stroke(); } },
  agua(x) { x.strokeStyle = '#ffffff'; x.fillStyle = '#b8b8b8'; x.fillRect(0, 0, 256, 256); x.lineWidth = 7; for (let i = 0; i < 9; i++) { const a = sorte(i) * 220, b = sorte(i + 20) * 230; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 22, b - 12, a + 46, b); x.quadraticCurveTo(a + 60, b + 9, a + 84, b); x.stroke(); } },
  grama(x) { for (let i = 0; i < 240; i++) { x.strokeStyle = i % 2 ? '#ffffff' : '#8a8a8a'; x.lineWidth = 4; const a = sorte(i) * 256, b = sorte(i + 300) * 256; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 6 * (sorte(i + 9) - .5), b - 16); x.stroke(); } }, tijolo(x) { x.strokeStyle = '#6a6a6a'; x.lineWidth = 6; for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) x.strokeRect(i * 64 + (j % 2) * 32, j * 32, 64, 32); },
  grade(x) { x.fillStyle = '#3a3a3a'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#ffffff'; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); } }, lava(x) { x.fillStyle = '#4a4a4a'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#ffffff'; x.lineWidth = 8; for (let i = 0; i < 7; i++) { x.beginPath(); let a = sorte(i) * 256, b = sorte(i + 5) * 256; x.moveTo(a, b); for (let k = 0; k < 4; k++) { a += (sorte(i * 9 + k) - .5) * 120; b += (sorte(i * 7 + k) - .5) * 120; x.lineTo(a, b); } x.stroke(); } },
  listra(x) { for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#8a8a8a' : '#ffffff'; x.fillRect(i * 64, 0, 64, 256); } }, papel(x) { x.fillStyle = '#c4c4c4'; for (let i = 0; i < 8; i++) x.fillRect(0, i * 32, 256, 3); }, tapete(x) { x.strokeStyle = '#8a8a8a'; x.lineWidth = 8; x.strokeRect(14, 14, 228, 228); x.beginPath(); for (let i = 0; i < 17; i++) { const a = i / 16 * 2 * PI, r = i % 2 ? 34 : 84; x.lineTo(128 + r * cos(a), 128 + r * sin(a)); } x.stroke(); },
};
export class Palco3 {
  // d: { c: [alto, horizonte, brilho, chão], m: céu, g: chão, e: 'peca:quantas:raio:escala:cor:y ...' }
  constructor(d, sem) {
    const g = this.g = new T.Group(), [a, b, s, p] = d.c; this.lixo = []; this.u = { t: { value: 0 }, modo: { value: MODO[d.m] ?? 0 }, a: { value: new T.Color(a) }, b: { value: new T.Color(b) }, s: { value: new T.Color(s) } };
    const ceu = new T.Mesh(new T.SphereGeometry(46, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: this.u, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: CEU })); ceu.renderOrder = -5; ceu.frustumCulled = false; g.add(ceu);
    const x = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }).getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 256); (PISO[d.g] || PISO.liso)(x); const tx = this.tx = new T.CanvasTexture(x.canvas); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(16, 16); tx.anisotropy = 4; tx.colorSpace = T.SRGBColorSpace;
    const cb = new T.Color(b), mc = new T.MeshStandardMaterial({ color: p, map: tx, roughness: d.g === 'agua' ? .25 : .75, envMapIntensity: .4 }); mc.onBeforeCompile = o => { o.uniforms.uHor = { value: cb }; o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vCh;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCh=position.xy;'); o.fragmentShader = o.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vCh;uniform vec3 uHor;').replace('#include <opaque_fragment>', 'outgoingLight=mix(outgoingLight,uHor,smoothstep(5.,21.,length(vCh)));\n#include <opaque_fragment>'); };
    const ch = new T.Mesh(new T.CircleGeometry(24, 64), mc); ch.rotation.x = -PI / 2; ch.receiveShadow = true; g.add(ch); this.mov = d.g === 'agua' || d.g === 'lava' ? tx : null;
    const mt = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, envMapIntensity: .35 }); mt.onBeforeCompile = o => { o.uniforms.uHor = { value: cb }; o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nattribute float acende;varying float vAc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAc=acende;'); o.fragmentShader = o.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAc;uniform vec3 uHor;').replace('#include <opaque_fragment>', 'outgoingLight=mix(mix(outgoingLight,uHor,.32),vColor.rgb*1.15,vAc);\n#include <opaque_fragment>'); }; this.lixo.push(mc, mt, ceu.material); this.pecas = [];
    const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(); (d.e || '').split(' ').filter(Boolean).forEach((l, i) => { const [n, k = 8, R = 9, z = 1, cor = '#2a2040', y = 0] = l.split(':'); if (!PECA[n]) { console.error('peça de palco ausente', n); return; } const N = +k, im = new T.InstancedMesh(junta(PECA[n](cor)), mt, N); for (let j = 0; j < N; j++) { const r = sorte(sem * 7 + i * 31 + j), r2 = sorte(sem * 3 + i * 17 + j * 5), g0 = (j + .5 * r + i * .37) / N * 2 * PI, D = +R * (1 + .22 * (r2 - .3)), S = +z * (.8 + .45 * r) * (d.lg && D * cos(g0) > 1.2 ? 1e-4 : 1); im.setMatrixAt(j, M.compose(new T.Vector3(D * sin(g0), +y, D * cos(g0)), Q.setFromEuler(E.set(0, g0 + PI, 0)), new T.Vector3(S, S, S))); } im.frustumCulled = false; g.add(im); this.pecas.push(im); });
  }
  passo(dt) { this.u.t.value += dt; if (this.mov) this.mov.offset.x += dt * .02; }
  largar() { this.g.removeFromParent(); for (const p of this.pecas) { p.geometry.dispose(); p.dispose(); } this.tx.dispose(); for (const m of this.lixo) m.dispose(); this.g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) o.geometry.dispose(); }); }
}
