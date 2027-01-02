// Auras e rastros. Aura: disco no chão (c), véu atrás do corpo (v) e peças em órbita (o). Rastro: o que cada corrida deixa para trás.
import { T } from './look.js'; import { FORMAS, onde } from './fx.js'; import { CORRIDAS } from './corridas.js';
const { sin, cos, PI, max, min, abs, exp } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const CHAO = { anel: 0, runa: 1, onda: 2, sol: 3, espiral: 4, sombra: 5, estrela: 6, grade: 7 }, VEU = { fogo: 0, raio: 1, halo: 2, nevoa: 3, vortice: 4, cortina: 5, brilho: 6, pixels: 7, som: 8, agua: 9 };
// c:tipo:lados v:tipo:força o:forma:quantas:modo (0 anel, 1 átomo, 2 hélice, 3 coroa). Quem não está aqui não tem aura: só rastro.
export const AURAS = {
  8: 'c:sombra v:raio:.45 o:shard:6:0', 10: 'c:estrela:3 v:vortice:.7 o:soul:6:0', 13: 'c:sombra v:nevoa:.5 o:heart:3:1', 14: 'c:onda v:brilho:.5 o:leaf:8:2', 23: 'c:estrela:3 v:halo:.9 o:star:9:1', 24: 'c:sol v:fogo:.45 o:ember:9:2',
  25: 'c:grade v:nevoa:.35 o:rock:6:0', 26: 'c:runa:8 v:pixels:.6 o:bit:8:0', 30: 'c:anel v:halo:.7 o:spark:8:1', 33: 'c:espiral v:nevoa:.55 o:goo:7:2', 35: 'c:anel v:raio:1.2 o:bolt:6:0', 38: 'c:sol v:brilho:.5 o:shard:6:3',
  100: 'c:grade v:brilho:.5 o:gear:5:0',
  1: 'c:runa:4 v:brilho:.5 o:cross:5:0', 2: 'c:espiral v:nevoa:.4 o:star:10:1', 7: 'c:grade v:brilho:.3 o:shard:7:0', 17: 'c:sol v:nevoa:.5 o:leaf:6:0', 18: 'c:anel v:halo:.4 o:ring:4:1', 42: 'c:espiral v:fogo:.6 o:soul:8:2', 51: 'c:grade v:halo:.5 o:spark:7:0', 66: 'c:onda v:som:.9 o:note:7:0', 70: 'c:grade v:brilho:.5 o:gear:6:0',
  0: 'c:estrela:5 o:star:5:0', 3: 'v:halo:.5', 4: 'v:brilho:.4 o:ribbon:4:0', 6: 'c:grade v:raio:1', 15: 'c:sombra v:brilho:.8', 16: 'c:sol v:fogo:.6', 22: 'o:gem:4:1', 28: 'c:sol o:coin:6:3', 34: 'c:onda v:nevoa:1.1 o:goo:6:2', 37: 'c:sombra v:brilho:.7 o:moon:3:1', 43: 'c:runa:6 v:nevoa:1 o:shard:7:0', 44: 'c:sombra v:nevoa:.9 o:soul:4:0', 49: 'c:grade v:pixels:1', 52: 'c:sol v:fogo:1.2 o:ember:8:2', 56: 'c:anel v:brilho:.6 o:petal:6:2', 57: 'c:espiral v:vortice:1.2', 58: 'c:estrela:7 o:sprinkle:8:2', 60: 'c:sombra v:nevoa:1.2 o:soul:5:2', 61: 'v:nevoa:.8 o:feather:4:0', 64: 'c:sol v:halo:.6', 67: 'v:fogo:.5', 68: 'c:sol v:fogo:1.3 o:feather:6:2', 71: 'c:sol v:fogo:.9 o:ember:8:2', 75: 'c:anel v:raio:.6', 76: 'c:onda o:drop:5:0', 78: 'c:sombra v:brilho:.5', 79: 'c:estrela:9 v:halo:.8 o:shard:6:3', 81: 'c:sombra v:fogo:.7 o:leaf:5:0', 85: 'c:espiral v:nevoa:.9 o:star:5:1', 86: 'c:onda v:brilho:.3 o:gota2:5:2', 87: 'c:runa:8 v:vortice:.5 o:runa:6:1', 88: 'c:sol v:halo:.7 o:raio:6:0', 89: 'c:grade v:raio:.5 o:bit:8:0', 90: 'c:anel v:brilho:.4 o:no:6:1', 91: 'c:espiral v:halo:.5 o:brilho:7:2', 92: 'c:anel v:brilho:.35 o:fitinha:7:0', 93: 'c:sol v:halo:1 o:brilho:7:1',
  53: 'c:espiral v:nevoa:.7 o:goo:7:2', 55: 'c:onda v:brilho:.5 o:bubble:9:2', 63: 'c:sombra v:nevoa:.8 o:bat:7:0', 77: 'c:estrela:6 v:brilho:.4 o:shard:6:0',
  9: 'c:estrela:6 o:bola:8:1', 11: 'c:onda v:agua:.9 o:bubble:10:2', 12: 'c:onda o:gota2:7:0', 
  19: 'c:espiral v:raio:1.1 o:bolt:5:0', 20: 'c:sombra v:halo:.8 o:moon:5:1', 21: 'c:anel v:halo:.5 o:star:8:0', 
  27: 'c:grade v:brilho:.4 o:gear:6:0', 29: 'c:runa:4 v:halo:.45 o:runa:5:1', 31: 'c:espiral o:leaf:9:2',
  32: 'c:estrela:6 v:nevoa:.6 o:flake:9:2', 36: 'c:anel v:som:.8 o:note:8:0', 39: 'c:onda v:som:1 o:ring:5:1', 45: 'c:sol o:petal:10:2',
  54: 'c:runa:6 v:fogo:.5 o:runa:8:1', 65: 'c:espiral o:shard:7:0', 69: 'c:onda v:agua:.7 o:drop:8:2', 73: 'c:estrela:6 v:cortina:1.1 o:ribbon:6:0',
  82: 'c:grade v:pixels:.5 o:film:7:0', 83: 'c:onda v:brilho:.6 o:bubble:12:2', 94: 'c:estrela:5 v:halo:.8 o:star:7:1', 95: 'c:sombra v:brilho:.5 o:coin:9:0',
  96: 'c:estrela:8 o:bola:5:0', 97: 'c:onda v:agua:.8 o:gota2:10:0', 98: 'c:estrela:6 v:nevoa:1 o:snow:12:2', 99: 'c:sombra v:vortice:.6 o:fitinha:7:0',
};
const RUIDO = `float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return .55*n2(p)+.3*n2(p*2.1+3.7)+.15*n2(p*4.3+9.1);}`;
const FCHAO = `varying vec2 vUv;uniform float t,tipo,n,k;uniform vec3 a,b;${RUIDO}
float lin(float x,float w){return smoothstep(w,0.,abs(x));}
void main(){vec2 p=vUv*2.-1.;float r=length(p),g=atan(p.y,p.x),v=0.;vec3 c=a;float f=smoothstep(1.,.86,r);
if(tipo<.5){v=lin(r-.74-.03*sin(t*2.),.09)+.45*smoothstep(.75,.0,r)*.5;}
else if(tipo<1.5){float w=6.28318/n,q=abs(mod(g+t*.5,w)-w*.5);v=lin(r-.86,.03)+lin(r-.64,.02)+step(q,.07)*step(.68,r)*step(r,.82);float s=cos(floor(.5+(g-t*.5)/w)*w-(g-t*.5))*r;v+=lin(s-.5,.03);c=mix(a,b,step(r,.62));}
else if(tipo<2.5){float q=fract(r*2.-t*.7);v=smoothstep(.75,1.,q)*smoothstep(0.,.25,r)*(1.-r)*2.2;}
else if(tipo<3.5){float q=.5+.5*sin(g*14.+t*.8);v=smoothstep(.45,.75,q)*smoothstep(1.,.45,r)*step(.4,r)*.9+lin(r-.42,.035);c=mix(b,a,r);}
else if(tipo<4.5){float q=fract((g/6.28318)*3.+r*1.8+t*.55);v=smoothstep(.62,1.,q)*smoothstep(1.,.55,r)*smoothstep(.05,.3,r)*1.1;c=mix(a,b,r);}
else if(tipo<5.5){float q=fb(p*3.+vec2(t*.3,-t*.2));v=smoothstep(1.,.2,r+q*.4-.2);gl_FragColor=vec4(mix(vec3(.02,.01,.04),a*.35,smoothstep(.5,1.,r)),v*.62*k*f);
#include <colorspace_fragment>
return;}
else if(tipo<6.5){float w=6.28318/n,z=mod(g-t*.35,w)-w*.5;float d=r*cos(z)-.42-.42*(1.-abs(z)/(w*.5));v=lin(d*.55,.035)+lin(r-.9,.022)*.8;c=mix(a,b,step(.88,r));}
else{vec2 q=floor(p*7.);float s=h(q+floor(t*5.));v=step(.62,s)*step(length((q+.5)/7.),.92)*.85*step(.12,fract(p.x*7.))*step(.12,fract(p.y*7.));c=mix(a,b,step(.8,s));}
gl_FragColor=vec4(c*v*k*f,1.);
#include <colorspace_fragment>
}`, FVEU = `varying vec2 vUv;uniform float t,tipo,k;uniform vec3 a,b;${RUIDO}
void main(){vec2 p=vUv*2.-1.;float r=length(p*vec2(1.,.92)),g=atan(p.y,p.x),v=0.;vec3 c=a;float m=smoothstep(1.,.3,r);float y=vUv.y;
if(tipo<.5){float q=fb(vec2(p.x*3.2,y*3.-t*2.3));float w=.82*(1.-.55*y);v=smoothstep(.0,.4,q*1.5+.18-abs(p.x)/w*.85-y*.62)*smoothstep(0.,.24,y)*smoothstep(1.,.7,abs(p.x));c=mix(b,a,smoothstep(.1,.9,v+.2-y*.5));v*=.9;}
else if(tipo<1.5){for(float i=0.;i<3.;i++){float z=floor(t*9.+i*3.3);float x=p.x-(.62*sin(i*2.1+z)*.9+.24*(n2(vec2(y*7.,z+i*7.))-.5)*2.);v+=smoothstep(.05,.0,abs(x))*step(.45,h(vec2(z,i)));v+=.22*smoothstep(.3,0.,abs(x))*step(.45,h(vec2(z,i)));}v*=m*1.6;c=mix(a,vec3(1.),.35);}
else if(tipo<2.5){vec2 q=p-vec2(0.,.3);float R=length(q),G=atan(q.y,q.x);v=smoothstep(.2,1.,.5+.5*sin(G*12.+t*.7))*smoothstep(.95,.3,R)*.3+smoothstep(.035,0.,abs(R-.5))*.55+smoothstep(.6,.1,R)*.22;v*=smoothstep(1.,.8,abs(p.x))*smoothstep(1.,.85,abs(p.y));c=mix(b,a,R);}
else if(tipo<3.5){float q=fb(vec2(p.x*2.2+t*.25,p.y*1.8-t*.5));v=smoothstep(.32,.8,q)*m*1.1;c=mix(b,a,q);}
else if(tipo<4.5){float q=fract(g/6.28318*3.-r*1.6+t*.8);v=smoothstep(.45,1.,q)*m*smoothstep(.12,.4,r)*1.1;c=mix(b,a,q);}
else if(tipo<5.5){float x=p.x+.16*sin(p.y*3.+t*1.6)+.08*sin(p.y*7.-t);float q=.5+.5*sin(x*15.+n2(vec2(x*3.,t*.5))*4.);v=(.35+.65*q)*smoothstep(0.,.2,y)*smoothstep(1.,.45,y)*smoothstep(1.,.55,abs(p.x));c=mix(a,b,y+.25*sin(x*4.+t));}
else if(tipo<6.5){v=exp(-r*r*4.2)*.85*(.85+.15*sin(t*2.6))*smoothstep(1.,.5,r);}
else if(tipo<7.5){vec2 q=vec2(floor(p.x*11.),floor(y*14.-t*(3.+4.*h(vec2(floor(p.x*11.),2.)))));float s=h(q);v=step(.78,s)*m*1.2;c=mix(a,b,step(.9,s));}
else if(tipo<8.5){float q=fract(r*2.6-t*1.3);v=smoothstep(.7,.95,q)*smoothstep(1.,.9,q)*m*smoothstep(.35,.85,abs(cos(g)))*2.2;c=mix(a,b,r);}
else{float q=sin(p.y*9.+g*3.-t*4.+3.*n2(p*2.+t*.4));v=smoothstep(.3,1.,q)*m*.85*smoothstep(.2,.5,r);c=mix(a,vec3(1.),.3*q);}
gl_FragColor=vec4(c*v*k,1.);
#include <colorspace_fragment>
}`, VERT = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), S = V(), P = V(), O = V();
export class Aura {
  constructor(cena) {
    this.g = new T.Group(); cena.add(this.g); this.t = 0; const mat = (f, u, soma) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: soma ? T.AdditiveBlending : T.NormalBlending, uniforms: { t: { value: 0 }, tipo: { value: 0 }, k: { value: 1 }, a: { value: new T.Color() }, b: { value: new T.Color() }, ...u }, vertexShader: VERT, fragmentShader: f });
    this.chao = new T.Mesh(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), mat(FCHAO, { n: { value: 6 } }, true)); this.veu = new T.Mesh(new T.PlaneGeometry(2, 2), mat(FVEU, {}, true)); this.chao.renderOrder = 1; this.veu.renderOrder = 3; for (const m of [this.chao, this.veu]) { m.visible = false; m.frustumCulled = false; this.g.add(m); } this.orb = null; this.k = 0; this.geos = {};
  }
  vestir(id, em) {
    this.id = id; if (this.orb) { this.orb.removeFromParent(); this.orb.dispose(); this.orb = null; } this.chao.visible = this.veu.visible = false; this.forca = 1; const cores = [em[0], em[1] || em[0]];
    for (const x of (AURAS[id] || '').split(' ')) { const [q, n, a, b] = x.split(':'); if (q === 'c') { const u = this.chao.material; u.uniforms.tipo.value = CHAO[n]; u.uniforms.n.value = +a || 6; u.blending = n === 'sombra' ? T.NormalBlending : T.AdditiveBlending; u.uniforms.a.value.set(cores[0]); u.uniforms.b.value.set(cores[1]); this.chao.visible = true; } else if (q === 'v') { const u = this.veu.material.uniforms; u.tipo.value = VEU[n]; this.kv = +a || 1; u.a.value.set(cores[0]); u.b.value.set(cores[1]); this.veu.visible = true; } else if (q === 'o') { const N = +a, m = this.orb = new T.InstancedMesh(this.geos[n] ||= FORMAS[n](), this.mo ||= new T.MeshStandardMaterial({ roughness: .4, emissive: '#ffffff', emissiveIntensity: .12 }), N); m.modo = +b; const c = new T.Color(); for (let i = 0; i < N; i++) m.setColorAt(i, c.set(em[i % em.length])); m.frustumCulled = false; this.g.add(m); } }
  }
  // p: pés do herói no mundo; e: escala; f: força (parado 1, correndo e no golpe mais)
  passo(dt, p, e, cam, f = 1, ver = true, larg = 0) {
    this.t += dt * (.6 + .5 * f); this.k += ((ver ? f : 0) - this.k) * (1 - exp(-dt * 7)); const k = this.k; this.g.visible = k > .02; if (!this.g.visible) return; const t = this.t;
    if (this.chao.visible) { const u = this.chao.material.uniforms; u.t.value = t; u.k.value = min(1.25, k) * .8; this.chao.position.set(p.x, p.y + .055 * e, p.z); this.chao.scale.setScalar(e * (1.12 + .1 * k)); }
    if (this.veu.visible) { const u = this.veu.material.uniforms; u.t.value = t; u.k.value = k * this.kv * .62; O.set(cam.position.x - p.x, 0, cam.position.z - p.z).normalize(); this.veu.position.set(p.x - O.x * .55 * e, p.y + 1.45 * e, p.z - O.z * .55 * e); this.veu.rotation.y = Math.atan2(O.x, O.z); this.veu.scale.set(e * (1.55 + larg), e * (1.75 + .15 * k), 1); }
    if (this.orb) { const m = this.orb, n = m.count, s = e * .82 * min(1, k); for (let i = 0; i < n; i++) { const w = i / n * 2 * PI + t * (m.modo === 1 ? 1.5 : 1.05), R = (1.12 + larg) * e; if (m.modo === 0) P.set(R * sin(w), (1.05 + .16 * sin(t * 1.9 + i * 1.7)) * e, R * cos(w)); else if (m.modo === 1) { const j = i % 3 * PI / 3; P.set(R * sin(w), R * cos(w) * sin(.5 + j) * .9, R * cos(w) * cos(.5 + j)); P.y += 1.3 * e; } else if (m.modo === 2) { const u = (i / n + t * .16) % 1; P.set(R * .92 * sin(w * 1.4), (.1 + 2.5 * u) * e, R * .92 * cos(w * 1.4)); } else P.set(.72 * e * sin(w), (3.0 + .06 * sin(t * 3 + i)) * e, .72 * e * cos(w)); const u2 = m.modo === 2 ? sin(PI * ((i / n + t * .16) % 1)) : 1; m.setMatrixAt(i, M.compose(P.add(p), Q.setFromEuler(E.set(t * .7 + i, w, t * .5)), S.setScalar(s * max(.01, u2)))); } m.instanceMatrix.needsUpdate = true; }
  }
}
// ---------- rastros
const SELOS = ['risca', 'olho', 'poca', 'rachadura', 'pata', 'bota', 'tapete', 'flor', 'cogumelo', 'disco', 'gelo', 'tinta', 'buraco', 'pip', 'casco', 'lava', 'onda', 'quadra', 'pinta', 'vitral', 'placa', 'ferradura', 'bola'];
const LADO = { risca: 2, pata: 2, bota: 2, casco: 2, ferradura: 2, pinta: 2, placa: 2 }, ESCURO = /risca|pata|bota|rachadura|tinta|buraco|casco|placa|pinta|ferradura|bola/;
function atlas() {
  const L = 128, e = document.createElement('canvas'); e.width = L * 5; e.height = L * 5; const c = e.getContext('2d'); c.lineCap = c.lineJoin = 'round'; const O = (x, y, r, y2 = r) => { c.beginPath(); c.ellipse(x, y, r, y2, 0, 0, 7); c.fill(); }, li = (...p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); }, blob = (r, k, s) => { c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 2 * PI, q = r * (1 + k * sin(a * 3 + s) + k * .6 * sin(a * 5 + s * 2)); c.lineTo(q * cos(a), q * sin(a)); } c.fill(); };
  const D = {
    risca() { c.lineWidth = 22; c.setLineDash([12, 9]); c.lineCap = 'butt'; li([0, -60], [0, 60]); c.setLineDash([]); c.lineCap = 'round'; }, olho() { c.lineWidth = 8; c.beginPath(); c.moveTo(-46, 0); c.quadraticCurveTo(0, -40, 46, 0); c.quadraticCurveTo(0, 30, -46, 0); c.stroke(); O(0, -2, 13); li([-8, 18], [-14, 44]); li([12, 18], [34, 38], [44, 28]); }, poca() { blob(40, .1, 1); O(44, -30, 8); O(-46, 22, 6); }, rachadura() { c.lineWidth = 7; for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI + .3; li([6 * cos(a), 6 * sin(a)], [28 * cos(a + .22), 28 * sin(a + .22)], [54 * cos(a - .05), 54 * sin(a - .05)]); } }, pata() { O(0, 14, 20, 16); for (const [x, y] of [[-24, -8], [-9, -24], [9, -24], [24, -8]]) O(x, y, 8, 11); }, bota() { O(0, -16, 18, 26); O(0, 32, 14, 13); }, tapete() { c.fillRect(-40, -62, 80, 124); }, flor() { for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * PI / 3); O(0, -28, 13, 22); c.restore(); } c.globalCompositeOperation = 'destination-out'; O(0, 0, 9); c.globalCompositeOperation = 'source-over'; }, cogumelo() { c.beginPath(); c.arc(0, 0, 38, PI, 0); c.fill(); c.fillRect(-13, 0, 26, 34); }, disco() { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) c.fillRect(-48 + i * 24, -48 + j * 24, 22, 22); }, gelo() { c.lineWidth = 6; for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * PI / 3); li([0, 0], [0, -52]); li([-13, -44], [0, -30], [13, -44]); c.restore(); } }, tinta() { blob(36, .22, 2); O(50, 10, 7); O(-40, -40, 9); O(12, 52, 6); }, buraco() { c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.stroke(); O(0, 0, 33); }, pip() { for (const [x, y] of [[-26, -26], [26, 26], [0, 0], [-26, 26], [26, -26]]) O(x, y, 12); }, casco() { c.beginPath(); c.arc(0, 0, 26, .5, PI - .5, true); c.lineTo(-8, 4); c.lineTo(8, 4); c.fill(); }, lava() { blob(42, .14, 4); }, onda() { c.lineWidth = 8; for (const y of [-26, 0, 26]) { c.beginPath(); for (let x = -50; x <= 50; x += 5) c.lineTo(x, y + 9 * sin(x * .13)); c.stroke(); } }, quadra() { c.lineWidth = 8; c.strokeRect(-46, -46, 92, 92); li([-46, 0], [0, 0], [0, 46]); }, pinta() { for (const y of [-34, -10, 14, 38]) O(0, y, 7); }, vitral() { for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 48, i * PI / 3 + .08, i * PI / 3 + PI / 3 - .08); c.fill(); } }, placa() { c.fillRect(-22, -34, 44, 68); }, ferradura() { c.lineWidth = 13; c.beginPath(); c.arc(0, -4, 24, .7, PI - .7, true); c.stroke(); }, bola() { c.lineWidth = 10; li([-14, -60], [-14, 60]); li([14, -60], [14, 60]); },
  };
  c.fillStyle = c.strokeStyle = '#fff'; SELOS.forEach((n, i) => { c.save(); c.translate(i % 5 * L + 64, Math.floor(i / 5) * L + 64); D[n](); c.restore(); }); const t = new T.CanvasTexture(e); t.flipY = false; t.anisotropy = 4; return t;
}
const NS = 48; let selos = null;
export class Rastro {
  constructor(cena, fx) {
    this.fx = fx; const g = new T.PlaneGeometry(1, 1).rotateX(-PI / 2), uv = new T.InstancedBufferAttribute(new Float32Array(NS * 4), 4), cor = new T.InstancedBufferAttribute(new Float32Array(NS * 3), 3); g.setAttribute('sel', uv); g.setAttribute('tom', cor);
    const m = this.m = new T.InstancedMesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { m: { value: selos ||= atlas() } }, vertexShader: 'attribute vec4 sel;attribute vec3 tom;varying vec2 u;varying vec4 c;void main(){u=(uv+sel.xy)/5.;c=vec4(tom,sel.z);gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D m;varying vec2 u;varying vec4 c;void main(){float a=texture2D(m,u).a*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);\n#include <colorspace_fragment>\n}' }), NS); m.frustumCulled = false; m.renderOrder = 1; m.count = 0; cena.add(m); this.uv = uv; this.cor = cor; this.l = []; this.cena = cena; this.fant = []; this.vestir(0, ['#fff']);
  }
  vestir(id, em, s) { this.p = (CORRIDAS[id]?.r || '').split(' ').filter(Boolean).map(x => x.split(':')); this.em = em; this.ac = this.p.map(() => 0); this.dist = 0; this.limpar(); for (const f of this.fant) { f.m.removeFromParent(); f.sk.dispose(); } this.fant = []; this.fi = 0; this.s = s; this.pe = 1; }
  comecar(a, h) { this.dist = .3; this.em && this.p.forEach(([k, w]) => { if (k !== 'f' && k !== 'c') return; const fx = this.fx, e = h.scale.x, esp = (k === 'c' ? .035 : w === 'c' || w === 'h' ? .34 : .12) * e; const me = this.vez = (this.vez || 0); fx.fita(() => { if (this.vez !== me) return null; const p = onde(a, w, h); return w === 'b' ? [p.clone().add(O.set(-.3 * e, .04, 0)), p.clone().add(O.set(.3 * e, .04, 0))] : [p.clone().setY(p.y - esp), p.setY(p.y + esp)]; }, 2.6, this.em[0], this.em[1] || this.em[0]); }); }
  parar() { this.vez = (this.vez || 0) + 1; for (const f of this.fx.fitas) if (f.dur === 2.6) f.dur = 0; }
  // andou: distância percorrida neste quadro; d: direção
  passo(dt, a, h, andou, rot, ghost = true) {
    const fx = this.fx, e = h.scale.x, em = this.em, S_ = e / .48; if (andou > 0) {
      this.p.forEach(([k, w, n], i) => { if (k === 'p') { this.ac[i] += dt * +n; while (this.ac[i] > 1) { this.ac[i]--; const c = h.position, z = fx.r() - .5; O.set(c.x + (cos(rot) * z * .5 - sin(rot) * .18) * S_, c.y + (.12 + fx.r() * (w === 'dust' || w === 'smoke' ? .15 : 1)) * S_, c.z - (cos(rot) * .18 + sin(rot) * z * .5) * S_); fx.jato(O, w, w === 'dust' || w === 'smoke' ? ['#f2e9da', '#d8ccb8', em[0]] : em, { n: 1, vel: .9, vida: .6, grav: w === 'smoke' || w === 'flame' || w === 'ember' || w === 'bubble' || w === 'soul' ? -1.6 : 1.4, tam: 1.05, ar: 1.2 }); } } else if (k === 'o') { this.ac[i] += dt; if (this.ac[i] > +w) { this.ac[i] = 0; fx.onda(O.copy(h.position).setY(.07), em[0], { ate: 1.4, vida: .45 }); } } });
      this.dist += andou; const d = this.p.find(x => x[0] === 'd'); if (d) { const passo = ({ tapete: .32, risca: .3, bola: .3, onda: .6, pinta: .3, olho: .8, disco: .75, buraco: .95 }[d[1]] || .45) * S_; while (this.dist > passo) { this.dist -= passo; this.pe = -this.pe; const lado = LADO[d[1]] ? .11 * this.pe * S_ : 0; this.es = S_; this.py = h.position.y + .048; this.carimba(d[1], h.position.x + cos(rot) * lado, h.position.z - sin(rot) * lado, rot); if (d[1] === 'risca' || d[1] === 'bola') { const l2 = -lado; this.carimba(d[1], h.position.x + cos(rot) * l2, h.position.z - sin(rot) * l2, rot); } } }
      if (ghost && this.s && this.p.some(x => x[0] === 'g')) { this.gt = (this.gt || 0) + dt; if (this.gt > .075) { this.gt = 0; this.fantasma(); } }
    }
    for (const f of this.fant) { f.t += dt; const u = f.t / .3; f.m.visible = u < 1; f.m.material.opacity = .2 * (1 - u); }
    if (this.l.length || this.m.count) { this.l = this.l.filter(o => (o.t += dt) < o.d); let i = 0; const c = this._c ||= new T.Color(); for (const o of this.l) { const u = o.t / o.d, s = o.s * min(1, o.t * 16 + .4); this.m.setMatrixAt(i, M.compose(P.set(o.x, o.y, o.z), Q.setFromEuler(E.set(0, o.r, 0)), S.set(s, 1, s))); this.uv.setXYZW(i, o.i % 5, Math.floor(o.i / 5), o.a * (1 - u * u), 0); c.set(o.c); this.cor.setXYZ(i, c.r, c.g, c.b); i++; } this.m.count = i; this.m.instanceMatrix.needsUpdate = this.uv.needsUpdate = this.cor.needsUpdate = true; }
  }
  carimba(n, x, z, r) { if (this.l.length >= NS) this.l.shift(); const es = ESCURO.test(n); this.l.push({ i: SELOS.indexOf(n), x, z, r, t: 0, d: 1.5, y: this.py ?? .068, s: (this.es || 1) * ({ tapete: .42, rachadura: .7, poca: .55, lava: .6, tinta: .62, buraco: .62, vitral: .6, disco: .66, quadra: .62, onda: .6, gelo: .55 }[n] || .34), a: es ? .5 : .8, c: es && n !== 'buraco' ? '#1a1220' : n === 'tapete' ? '#c8283c' : this.em[this.l.length % 2 && this.em[1] ? 1 : 0] }); }
  fantasma() {
    let f = this.fant[this.fi]; const src = this.s.malha ||= (() => { let m; this.s.scene.traverse(o => { if (o.isSkinnedMesh) m ||= o; }); return m; })(); if (!src) return;
    if (!f) { const sk = new T.Skeleton(src.skeleton.bones, src.skeleton.boneInverses), m = new T.SkinnedMesh(src.geometry, new T.MeshBasicMaterial({ color: this.em[this.fi % 2 && this.em[1] ? 1 : 0], transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); m.bind(sk, src.bindMatrix); sk.calcula = sk.update.bind(sk); sk.update = () => { }; m.frustumCulled = false; this.cena.add(m); f = this.fant[this.fi] = { m, sk, t: 0 }; }
    f.sk.calcula(); if (f.sk.boneTexture) f.sk.boneTexture.needsUpdate = true; f.t = 0; this.fi = (this.fi + 1) % 4;
  }
  limpar() { this.l = []; this.m.count = 0; for (const f of this.fant) { f.t = 9; f.m.visible = false; } this.parar(); }
}
