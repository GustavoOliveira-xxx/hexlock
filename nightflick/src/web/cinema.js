// Final Cut: a cena de tela inteira que só o último inimigo da fase recebe. Íris de cinema para acertar o tempo, seis planos de câmera e fundo próprio por skin.
import { T } from './look.js'; import { FINAIS } from './finais.js';
const { sin, cos, PI, min, max, abs, exp, tan } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), macio = u => (u = min(1, max(0, u)), u * u * (3 - 2 * u)), sorte = i => { const s = sin(i * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };
const FUNDO = `uniform float t,modo,forca;uniform vec3 a,b;uniform vec2 res,meio;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec2 p=(gl_FragCoord.xy-meio*res)/min(res.x,res.y);float r=length(p),g=atan(p.y,p.x),k=0.;
if(modo<.5){k=smoothstep(.0,.06,sin(g*14.+t*.6));}
else if(modo<1.5){k=smoothstep(.0,.08,sin(r*26.-t*3.));}
else if(modo<2.5){vec2 q=mat2(.8,-.6,.6,.8)*p*13.;q.y-=t*.7;vec2 c=fract(q)-.5;k=1.-smoothstep(.0,.05,length(c)-.08-.36*smoothstep(1.1,.1,r));}
else if(modo<3.5){float f=p.x*.5+p.y;f=fract(f*2.2-t*.18);float m=step(.12,f)*step(f,.88);float s=step(.35,fract((p.x-p.y*.5)*9.+t*.4));k=m*.55+(1.-m)*s;}
else if(modo<4.5){float z=abs(fract(p.x*2.6+.5)-.5)*.5;k=smoothstep(.0,.03,sin((p.y+z)*22.-t*2.4));}
else{float s=floor(g*26.);float q=fract(h(vec2(s,1.))+r*.55-t*(.5+h(vec2(s,3.))));k=smoothstep(.9,1.,q)*step(.35,h(vec2(s,7.)))*smoothstep(.08,.3,r);}
vec3 c=mix(a,b,k*(.12+.22*forca));c+=b*.34*forca*exp(-r*2.6);float n=0.,q=.5;vec2 u=p*2.2+vec2(t*.05,-t*.09);for(int i=0;i<4;i++){vec2 e=floor(u),f=fract(u);f=f*f*(3.-2.*f);n+=q*mix(mix(h(e),h(e+vec2(1,0)),f.x),mix(h(e+vec2(0,1)),h(e+vec2(1,1)),f.x),f.y);u=u*2.1+3.7;q*=.5;}c*=mix(.16,.95,smoothstep(.28,.72,n)*(1.-.72*smoothstep(.15,1.05,r)));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
export class Cinema {
  constructor(jogo) {
    this.j = jogo; this.ativo = false; this.tempo = 1; this.v = null;
    const g = this.g = new T.Group(); g.visible = false; jogo.cena.add(g);
    this.u = { t: { value: 0 }, modo: { value: 0 }, forca: { value: .3 }, a: { value: new T.Color('#140d22') }, b: { value: new T.Color('#ffffff') }, res: { value: new T.Vector2(1, 1) }, meio: { value: new T.Vector2(.5, .5) } };
    const f = new T.Mesh(new T.SphereGeometry(16, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: this.u, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: FUNDO })); f.renderOrder = -5; f.frustumCulled = false; g.add(f);
    this.mc = new T.MeshStandardMaterial({ color: '#2a2038', roughness: .7, envMapIntensity: .25 }); this.ma = new T.MeshStandardMaterial({ color: '#ffd98a', emissive: '#ffb84a', emissiveIntensity: .7, roughness: .4 });
    const chao = new T.Mesh(new T.LatheGeometry([[0, -.5], [1.5, -.5], [1.72, -.3], [1.8, -.06], [1.76, 0], [0, 0]].map(q => new T.Vector2(...q)), 72), this.mc); chao.receiveShadow = true; const aro = new T.Mesh(new T.TorusGeometry(1.66, .022, 8, 90).rotateX(PI / 2).translate(0, .012, 0), this.ma); g.add(chao, aro);
  }
  // leitura para a interface: raio da íris e a faixa certa, de 0 a 1
  get iris() { return this.mira ? { r: this.mira.r, a: this.mira.a, tol: this.mira.tol } : null; }
  toque() { if (this.mira && this.mira.t > .25) this.mira.fim = true; else if (this.ativo && this.rel > 1) this.pular = true; }
  *rodar(q, d) {
    const j = this.j, a = j.a, id = a.info.id, fx = j.fx, h = j.h, em = j.em, pos = h.position.clone(), rot = j.rot, qp = q.g.position.clone(); this.pular = false; this.rel = 0; this.ativo = true;
    // ---- a íris: aproxima, tudo para, um toque decide
    const lado = V(-cos([-PI / 2, PI, 0, PI / 2][d]), 0, sin([-PI / 2, PI, 0, PI / 2][d])), meio = pos.clone().lerp(qp, .5).setY(.5); a.play('idle', true); q.assustar();
    const M = this.mira = { t: 0, r: 1, a: .26 + .3 * sorte(id * 3.7 + j.f * 1.9 + j.st.n), tol: .06, fim: false }; j.palcoTela?.('mira', { alvo: M.a, tol: M.tol }); const yawM = Math.atan2(lado.x, lado.z), yM = abs(yawM) > 1.6 ? yawM + PI : yawM; this.v = { alvo: meio, yaw: yM * .55, pitch: .3, alt: .78, larg: .72, k: 7 };
    while (!M.fim && M.t < 7.2) { M.t += j.dtReal; const u = (M.t / 1.8) % 1; M.r = 1 - .92 * u; if (j.demo && M.t > 1.9 && abs(M.r - M.a) < .03) M.fim = true; j.palcoTela?.('raio', M.r); yield; }
    const bom = M.fim && abs(M.r - M.a) <= M.tol * 1.15; this.mira = null; j.nota = bom ? 'cut' : 'ok'; j.palcoTela?.('decidiu', bom); if (!bom) { yield* this.espera(.35); this.fechar(false); return false; }
    // ---- palco próprio
    yield* this.espera(.28); const some = [j.cen.g, j.b, ...j.v_.filter(e => e !== q).map(e => e.g)].map(o => [o, o.visible]); for (const [o] of some) o.visible = false; fx.limpar(7 + id); this.g.visible = true; j.nitido(true); const H = {}; new T.Color(em[0]).getHSL(H); this.u.modo.value = Math.floor(sorte(id + 5) * 6); this.u.a.value.setHSL(H.h, min(.55, H.s), .07); this.u.b.value.set(em[0]); this.u.forca.value = .55; this.mc.color.setHSL(H.h, min(.45, H.s), .035); this.ma.color.set(em[0]); this.ma.emissive.set(em[0]);
    const s = sorte(id + 40) < .5 ? 1 : -1; h.position.set(0, .0, -.4); j.rot = j.alvoRot = 0; q.g.position.set(0, .0, .44); q.g.rotation.set(0, PI, 0); q.alvoY = null; const cab = () => a.b.head.getWorldPosition(V()), volta = f => { for (const [o, v] of some) o.visible = v; this.g.visible = false; j.nitido(false); h.position.copy(pos); j.rot = j.alvoRot = rot; if (f) q.g.position.copy(qp); };
    // plano 1: o herói enche a tela e mostra o poder dele
    j.palcoTela?.('faixa', true); q.g.visible = false; a.play('power', false); const hp = a.clip.hit || 1; a.t = max(0, hp - .75); for (const c in a.x) { a.x[c] = a.target(c, a.t); a.v[c].fill(0); } this.corte({ alvo: cab().add(V(0, -.08, 0)), yaw: .5 * s, pitch: -.16, alt: .62, larg: .52, k: 3 }); this.v.para = { yaw: .22 * s, alt: .5, larg: .44 }; yield* this.plano(1.15, u => { const c = cab(); this.v.alvo.lerp(c.add(V(0, -.06, 0)), .12); this.u.forca.value = .5 + .5 * u; });
    // plano 2: a cara de quem percebeu
    q.g.visible = true; if (!this.pular) { h.visible = false; this.u.b.value.set(q.a.info.em?.[0] || '#ffe06a'); q.susto = 0; q.assustar(); const o = q.s.bones.head.getWorldPosition(V()); this.corte({ alvo: o.clone(), yaw: PI - .55 * s, pitch: .1, alt: .52, larg: .46, k: 5 }); this.v.para = { alt: .36, larg: .32 }; yield* this.plano(.85, () => { const c = q.s.bones.head.getWorldPosition(V()); this.v.alvo.lerp(c, .2); this.treme = .006; }); this.treme = 0; }
    // plano 3: o golpe, em câmera lenta no contato
    h.visible = true;     this.u.b.value.set(em[0]); q.g.position.set(0, 0, .44); a.play('fin', false); a.speed = (a.info.tempo || 1) * 1.15; const hit = a.clip.free ? a.clip.hit || 1 : (a.clip.hit || 1) / 1.15; this.corte({ alvo: V(0, .5, .02), yaw: 1.35 * s, pitch: .02, alt: .98, larg: .92, k: 4 }); this.v.para = { yaw: .95 * s, alt: .8, larg: .82 }; let t = 0; while (t < hit) { this.tempo = hit - t < .2 ? .3 : 1; t += j.dt; this.u.forca.value = .4 + .6 * macio(t / hit); yield; }
    const p = q.g.position.clone().setY(.45); fx.jato(p, j.forma, em, { n: 34, vel: 4.6 }); fx.jato(p, 'spark', ['#fff6dc', em[0]], { n: 20, vel: 5.4, vida: .5, grav: 0 }); fx.onda(q.g.position.clone().setY(.04), em[0], { ate: 2.4 }); j.palcoTela?.('clarao'); this.treme = .035; this.tempo = .3; yield* this.espera(.34); this.tempo = 1;
    // planos 4 e 5: a finalização da skin, com um corte no meio
    q.finalizar(id, j.props, j.cena, { yaw: 0, plateia: 1.02 * s, em, forma: j.forma, fx, fala: (x, p, f) => { if (!this.pular) j.texto?.(x, p, f); }, heroi: a }); q.vel = 1; const D = FINAIS[id].d; this.corte({ alvo: V(0, .56, .16), yaw: .86 * s, pitch: .12, alt: 1.0, larg: 1.02, k: 2.5, retrato: 1.2 }); this.v.para = { yaw: 1.22 * s }; t = 0; const o = V(); let virou = false; while (t < D + .1 && !q.fora && !(this.pular && t > .4)) { t += j.dt; this.tempo = t > D * .8 ? 1.7 : 1; this.treme = max(0, this.treme - j.dt * .08); if (q.g.visible) { q.s.bones.head.getWorldPosition(o); if (isFinite(o.x) && o.length() < 2.6) { const m = (o.z + h.position.z) * .42, n = o.x * .42; this.v.alvo.z += (m - this.v.alvo.z) * .05; this.v.alvo.x += (n - this.v.alvo.x) * .05; this.v.alvo.y += (max(.5, min(.85, o.y * .62)) - this.v.alvo.y) * .04; } } if (!virou && t > D * .52) { virou = true; this.corte({ alvo: V(0, .5, .3), yaw: .62 * s, pitch: .34, alt: .86, larg: .86, k: 2, retrato: 1.2 }); this.v.para = { yaw: 1.0 * s, alt: .98, larg: .98 }; } if (a.done) a.play('idle', true); yield; }
    this.tempo = 1; q.fora = true; q.fim?.largar(); q.fim = null; q.g.visible = false; a.speed = a.info.tempo || 1; this.treme = 0;
    // plano 6: assinatura
    a.play('win', true); h.position.set(0, 0, 0); fx.jato(V(0, .1, -.3), j.forma, [...em, '#fff3d8'], { n: 44, vel: 6.4, vida: 1.8, grav: 4, dir: V(0, 1, 0), abre: .5 }); this.u.forca.value = .9; this.corte({ alvo: V(0, .78, 0), yaw: .28 * s, pitch: -.04, alt: 1.02, larg: .8, k: 2.4 }); this.v.para = { yaw: -.12 * s, alt: .92 }; j.palcoTela?.('titulo', { golpe: FINAIS[id].n }); this.pular = false; const r0 = this.rel; while (this.rel - r0 < 2.7 && !(this.pular && this.rel - r0 > .6)) yield;
    j.palcoTela?.('fecha'); yield* this.espera(.3); volta(false); h.position.copy(pos); a.play('idle', true); fx.limpar(3); this.fechar(true); return true;
  }
  fechar(foi) { this.ativo = false; this.tempo = 1; this.v = null; this.treme = 0; this.mira = null; this.j.v.d = foi ? NaN : this.j.v.d; this.j.palcoTela?.('fim'); }
  largar() { if (!this.ativo && !this.g.visible) return; this.g.visible = false; this.j.nitido(false); this.j.h.visible = true; for (const o of [this.j.cen?.g, this.j.b]) if (o) o.visible = true; this.fechar(true); }
  *espera(s) { let t = 0; while (t < s) { t += this.j.dtReal; yield; } }
  *plano(s, f) { let t = 0; while (t < s && !this.pular) { t += this.j.dt; f?.(min(1, t / s)); yield; } }
  corte(v) { this.v = { ...v, alvo: v.alvo.clone(), corta: true }; }
  passo(dt) { this.u.t.value += dt; if (this.ativo) this.rel += dt; }
  camera(dt, W, H, dens) {
    const c = this.j.cam, v = this.v, asp = W / H, tv = tan(c.fov * PI / 360); c.aspect = asp; for (const k of ['yaw', 'pitch', 'alt', 'larg']) if (v.para?.[k] !== undefined) v[k] += (v.para[k] - v[k]) * (1 - exp(-dt * 1.1)); const d = max(v.alt / tv, v.larg * (asp < .9 && v.retrato || 1) / (tv * asp)) + .3, s = this.s ||= { a: V(), d: 5, yaw: 0, pitch: 0 }, k = v.corta ? 1 : 1 - exp(-dt * v.k); if (v.corta === undefined && !s.vivo) { s.a.copy(this.j.v.a); s.d = this.j.v.d; s.yaw = 0; s.pitch = this.j.v.pitch; } s.vivo = true; v.corta = false;
    s.a.lerp(v.alvo, k); s.d += (d - s.d) * k; s.yaw += (v.yaw - s.yaw) * k; s.pitch += (v.pitch - s.pitch) * k; const tr = this.j.calmo ? 0 : this.treme || 0, w = performance.now() * .06; c.position.set(s.a.x + sin(s.yaw) * cos(s.pitch) * s.d + sin(w * 1.7) * tr, max(.07, s.a.y + sin(s.pitch) * s.d + sin(w * 2.3) * tr), s.a.z + cos(s.yaw) * cos(s.pitch) * s.d); c.lookAt(s.a); c.clearViewOffset(); c.updateProjectionMatrix(); this.u.res.value.set(W * dens, H * dens);
  }
}
