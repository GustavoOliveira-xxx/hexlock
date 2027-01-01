// Corpo de desenho animado: deformações, cortes e estilhaços aplicados aos materiais do inimigo
import { T, dress } from './look.js';
const NEUTRO = () => ({
  uH: { value: 2 }, uTorce: { value: 0 }, uOnda: { value: new T.Vector3() }, uInfla: { value: 0 }, uDerrete: { value: 0 }, uPixel: { value: 0 }, uFole: { value: new T.Vector2() }, uSuga: { value: new T.Vector4() }, uGiro: { value: 0 },
  uSome: { value: 0 }, uModo: { value: 0 }, uBorda: { value: new T.Color('#ffd48a') }, uTinta: { value: new T.Color('#ffffff') }, uQuanto: { value: 0 }, uFrente: { value: 0 }, uMat: { value: new T.Vector3(0, .6, 0) }, uLuz: { value: new T.Color('#000000') }, uBrilho: { value: 1 },
  uCorte: { value: new T.Vector4(0, 1, -99, 99) }, uMiolo: { value: new T.Color('#ff9ac0') }, uPeca: { value: new T.Matrix4() }, uTc: { value: 0 }, uVel: { value: 1 }, uGrav: { value: 5 }, uOrig: { value: new T.Vector3(0, .8, 0) },
});
export function zerar(u) { u.uTorce.value = u.uInfla.value = u.uDerrete.value = u.uPixel.value = u.uSome.value = u.uQuanto.value = u.uGiro.value = u.uTc.value = 0; u.uOnda.value.set(0, 0, 0); u.uFole.value.set(0, 0); u.uSuga.value.set(0, 0, 0, 0); u.uFrente.value = u.uModo.value = 0; u.uMat.value.set(0, .6, 0); u.uLuz.value.set(0); u.uBrilho.value = 1; u.uPeca.value.identity(); u.uCorte.value.set(0, 1, -99, 99); }
const DEC = `uniform float uH,uTorce,uInfla,uDerrete,uPixel,uGiro,uTc,uVel,uGrav;uniform vec3 uOnda,uOrig;uniform vec2 uFole;uniform vec4 uSuga;uniform mat4 uPeca;varying vec3 vPose;
#ifdef CACOS
attribute vec3 aC;attribute vec4 aR;
#endif
vec3 rodaE(vec3 v,vec3 e,float a){float c=cos(a),s=sin(a);return v*c+cross(e,v)*s+e*dot(e,v)*(1.-c);}`;
const VERT = `
#ifdef CACOS
if(uTc>0.){vec3 ex=normalize(aR.xyz-.5);vec3 dir=normalize(aC-uOrig+vec3(.001))*(.5+aR.w)+vec3(0.,.55,0.);vec3 cc=aC+dir*uVel*uTc;cc.y-=.5*uGrav*uTc*uTc;float ch=cc.y;cc.y=max(cc.y,.04*uH);transformed=cc+rodaE(transformed-aC,ex,uTc*(3.+9.*aR.x)*(ch>.04*uH?1.:.0)+(ch>.04*uH?0.:3.*aR.y));}
#endif
vPose=transformed;{vec3 p=transformed;float y=clamp(p.y/uH,0.,1.2);
if(uFole.x!=0.){float f=sin(y*uFole.y);p.xz*=1.+uFole.x*(abs(f)*.55-.12);}
if(uInfla!=0.)p+=normalize(vec3(p.x,(p.y-uH*.45)*.8,p.z)+.0001)*uInfla*uH*.22*smoothstep(-.1,.4,y);
if(uOnda.x!=0.){p.x+=sin(y*uOnda.y+uOnda.z)*uOnda.x*uH;p.z+=cos(y*uOnda.y*.8+uOnda.z*1.3)*uOnda.x*uH*.5;}
if(uTorce!=0.){float a=uTorce*y,c=cos(a),s=sin(a);p.xz=mat2(c,-s,s,c)*p.xz;}
if(uDerrete>0.){float d=uDerrete,a=atan(p.x,p.z),g=.16*sin(a*5.)+.1*sin(a*9.+2.);float ny=y*(1.-d);ny=ny*ny/(ny+.12*d+.0001)+.015;p.xz*=1.+d*(1.7+g*2.)*pow(1.-y*.62,2.);p.y=ny*uH;}
if(uPixel>0.){float s=uPixel*uH;p=(floor(p/s)+.5)*s;}
if(uSuga.w>0.){vec3 d=uSuga.xyz-p;float L=length(d)/uH;float w=clamp(uSuga.w*2.2-L*.85,0.,1.);w=w*w*(3.-2.*w);vec3 q=p-uSuga.xyz;float a=uGiro*w,c=cos(a),s=sin(a);q.xz=mat2(c,-s,s,c)*q.xz;p=uSuga.xyz+q*(1.-w);}
transformed=(uPeca*vec4(p,1.)).xyz;}
`;
const FDEC = `uniform float uSome,uModo,uQuanto,uFrente,uBrilho,uH;uniform vec3 uBorda,uTinta,uLuz,uMiolo,uMat;uniform vec4 uCorte;varying vec3 vPose;`;
function vestirCorpo(m, u, cacos) {
  const M = m.material; M.side = T.DoubleSide; const base = M.onBeforeCompile; if (cacos) M.defines = { ...M.defines, CACOS: 1 };
  M.onBeforeCompile = s => {
    base(s); Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('varying vec3 vRest;', 'varying vec3 vRest;' + DEC).replace('#include <project_vertex>', VERT + '#include <project_vertex>').replace('#include <defaultnormal_vertex>', 'if(uTorce!=0.){float a=uTorce*clamp(position.y,0.,1.);}\nobjectNormal=mat3(uPeca)*objectNormal;\n#include <defaultnormal_vertex>');
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vRest;', 'varying vec3 vRest;' + FDEC)
      .replace('#include <map_fragment>', `#include <map_fragment>
      float yN=vPose.y/uH,nE=nz(vRest*7.)*.7+nz(vRest*19.)*.3,sC=dot(vPose.xy,uCorte.xy);if(sC<uCorte.z||sC>uCorte.w)discard;
      float cS=uModo<.5?nE:uModo<1.5?(1.-yN)*.82+nE*.18:uModo<2.5?yN*.82+nE*.18:clamp(.5+vPose.x*.5/uH,0.,1.)*.82+nE*.18;float bS=cS-uSome*1.12;if(uSome>0.&&bS<0.)discard;
      float mT=uFrente<.5?uQuanto:smoothstep(.0,.06,uQuanto*1.25-yN-nE*.16);`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat lT=clamp(dot(diffuseColor.rgb,vec3(.3,.5,.2))*2.2+.35,.3,1.15);diffuseColor.rgb=mix(diffuseColor.rgb,uTinta*lT*(.8+.4*nE),mT);if(!gl_FrontFacing&&uCorte.w<90.)diffuseColor.rgb=uMiolo;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,uMat.x,mT*uMat.z);roughnessFactor=mix(roughnessFactor,uMat.y,mT*uMat.z);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=uBrilho*(1.-mT*uMat.z);totalEmissiveRadiance+=uLuz;if(uSome>0.)totalEmissiveRadiance+=uBorda*2.2*smoothstep(.07,.0,bS);if(!gl_FrontFacing&&uCorte.w<90.)totalEmissiveRadiance+=uMiolo*.5;');
  };
  M.customProgramCacheKey = () => 'nfcorpo' + (M.transparent ? 1 : 0) + (cacos ? 'c' : '') + (m.userData.boca ? 'b' : ''); M.needsUpdate = true;
}
export class Corpo {
  constructor(s) {
    this.s = s; this.u = NEUTRO(); this.malhas = []; this.pecas = []; this.quebrado = null; const b = new T.Box3(); s.scene.updateMatrixWorld(true);
    s.scene.traverse(o => { if (o.isSkinnedMesh) this.malhas.push(o); }); for (const o of this.malhas) { o.computeBoundingBox(); b.union(o.boundingBox); dress(o); vestirCorpo(o, this.u); } this.H = this.u.uH.value = Math.max(.6, b.max.y); this.L = Math.max(b.max.x, -b.min.x);
  }
  zerar() { zerar(this.u); }
  limpar() { this.zerar(); for (const p of this.pecas) for (const m of p.m) { m.removeFromParent(); m.material.dispose(); } this.pecas = []; if (this.quebrado) { for (const m of this.quebrado.m) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } this.quebrado = null; } for (const o of this.malhas) { o.visible = true; o.castShadow = !o.material.transparent; } }
  // n fatias paralelas; ang é o ângulo da normal do corte visto de frente
  fatiar(n, ang = 0, miolo) {
    if (this.pecas.length) return this.pecas; const nx = Math.sin(ang), ny = Math.cos(ang), H = this.H, a = ny * H / n; const lo = -Math.abs(nx) * this.L, hi = ny * H + Math.abs(nx) * this.L;
    for (let i = 0; i < n; i++) { const u = NEUTRO(); u.uH.value = H; if (miolo) u.uMiolo.value.set(miolo); const z0 = i ? lo + (hi - lo) * i / n : -98, z1 = i < n - 1 ? lo + (hi - lo) * (i + 1) / n : 89; const m = this.malhas.map(o => { const q = new T.SkinnedMesh(o.geometry, o.material.clone()); q.bind(o.skeleton, o.bindMatrix); dress(q); vestirCorpo(q, u); o.parent.add(q); q.position.copy(o.position); q.quaternion.copy(o.quaternion); q.scale.copy(o.scale); return q; }); this.pecas.push({ u, m, z0, z1, nx, ny, c: new T.Vector3(nx, ny, 0).multiplyScalar((Math.max(lo, z0) + Math.min(hi, z1)) / 2) }); }
    for (const o of this.malhas) o.visible = false; return this.pecas;
  }
  // congela a pose atual e reparte a malha em n cacos
  quebrar(n = 60, seed = 3) {
    if (this.quebrado) return this.quebrado; let r = seed * 7919 + 17; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; const S = Array.from({ length: n }, () => [(rnd() * 2 - 1) * this.L * .8, rnd() * this.H, (rnd() * 2 - 1) * this.L * .55, rnd(), rnd(), rnd(), rnd()]), soma = S.map(() => [0, 0, 0, 0]), out = [], v = new T.Vector3(); this.s.scene.updateMatrixWorld(true);
    for (const o of this.malhas) {
      o.skeleton.update(); const G = o.geometry, I = G.index, Pn = G.attributes.position.count, P = new Float32Array(Pn * 3); for (let i = 0; i < Pn; i++) { v.fromBufferAttribute(G.attributes.position, i); o.applyBoneTransform(i, v); v.toArray(P, i * 3); }
      const N = I.count, p = new Float32Array(N * 3), nn = new Float32Array(N * 3), uv = new Float32Array(N * 2), cor = new Float32Array(N * 3), id = new Uint16Array(N / 3), R = new Float32Array(N * 4), v2 = new T.Vector3(), A = G.attributes, m3 = new T.Matrix3(), bm = new T.Matrix4();
      for (let f = 0; f < N; f += 3) {
        let cx = 0, cy = 0, cz = 0; for (let e = 0; e < 3; e++) { const i = I.getX(f + e); cx += P[i * 3]; cy += P[i * 3 + 1]; cz += P[i * 3 + 2]; } cx /= 3; cy /= 3; cz /= 3; let b = 0, bd = 1e9; for (let k = 0; k < n; k++) { const q = S[k], d = (q[0] - cx) ** 2 + (q[1] - cy) ** 2 + (q[2] - cz) ** 2; if (d < bd) { bd = d; b = k; } } id[f / 3] = b; const z = soma[b]; z[0] += cx; z[1] += cy; z[2] += cz; z[3]++;
        for (let e = 0; e < 3; e++) { const i = I.getX(f + e), j = f + e; p.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], j * 3); bm.fromArray(o.skeleton.boneMatrices, A.skinIndex.getX(i) * 16).premultiply(o.bindMatrixInverse).multiply(o.bindMatrix); v2.fromBufferAttribute(A.normal, i).transformDirection(bm).toArray(nn, j * 3); uv[j * 2] = A.uv.getX(i); uv[j * 2 + 1] = A.uv.getY(i); cor[j * 3] = A.color.getX(i); cor[j * 3 + 1] = A.color.getY(i); cor[j * 3 + 2] = A.color.getZ(i); R.set(S[b].slice(3), j * 4); }
      }
      out.push({ o, p, nn, uv, cor, id, R });
    }
    const u = this.u, m = out.map(({ o, p, nn, uv, cor, id, R }) => { const g = new T.BufferGeometry(), C = new Float32Array(p.length); for (let j = 0; j < p.length / 3; j++) { const z = soma[id[j / 3 | 0]]; C[j * 3] = z[0] / z[3]; C[j * 3 + 1] = z[1] / z[3]; C[j * 3 + 2] = z[2] / z[3]; } g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(nn, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('color', new T.BufferAttribute(cor, 3)); g.setAttribute('aC', new T.BufferAttribute(C, 3)); g.setAttribute('aR', new T.BufferAttribute(R, 4)); const q = new T.Mesh(g, o.material.clone()); dress(q); vestirCorpo(q, u, true); o.parent.add(q); o.visible = false; return q; });
    return this.quebrado = { m };
  }
}
