// Aparência: materiais com detalhe procedural preso à pose de descanso, luz de estúdio e contraluz
import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {MeshoptDecoder} from './vendor/meshopt.js';
export {T};
// Decodificador: WebAssembly quando a página permite, JavaScript puro quando não permite
let decoder = MeshoptDecoder;
const pronto = (MeshoptDecoder.ready || Promise.reject()).catch(async () => { decoder = (await import('./vendor/meshopt-js.js')).MeshoptDecoder; await decoder.ready; });
export const loader = new GLTFLoader();
loader.setMeshoptDecoder({ supported: true, ready: pronto, decodeGltfBuffer: (...a) => decoder.decodeGltfBuffer(...a) });
// Paletas de 32 x 1 lidas direto do GLB, sem pedido de rede
async function imagem(bytes, tipo) {
  const blob = new Blob([bytes], { type: tipo });
  try { return await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); } catch { }
  const im = new Image(); im.src = URL.createObjectURL(blob); await im.decode(); return im;
}
loader.register(parser => ({
  name: 'NF_paleta',
  async loadTexture(i) {
    const im = parser.json.images[parser.json.textures[i].source], buf = await parser.getDependency('bufferView', im.bufferView);
    const t = new T.Texture(await imagem(buf, im.mimeType)); t.name = im.name || ''; t.flipY = false; t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; parser.associations.set(t, { textures: i }); return t;
  }
}));
// Leitura de arquivos: embutidos (versão offline) ou ao lado da página
const guardados = new Map();
export async function bytes(url) {
  if (guardados.has(url)) return guardados.get(url);
  const dentro = globalThis.NF_ARQUIVOS?.[url]; let ab;
  if (dentro) { const b = atob(dentro), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); ab = u.buffer;
    if (u[0] === 31 && u[1] === 139) ab = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
  else { const r = await fetch(url); if (!r.ok) throw Error(url + ' ' + r.status); ab = await r.arrayBuffer(); }
  guardados.set(url, ab); if (guardados.size > 16) guardados.delete(guardados.keys().next().value); return ab;
}
export const shared = { uTime: { value: 0 }, uRim: { value: new T.Color('#9fc4ff') }, uRimK: { value: .55 }, uDet: { value: 1 } };

const GLSL_NOISE = `
float nh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(nh(i),nh(i+vec3(1,0,0)),f.x),mix(nh(i+vec3(0,1,0)),nh(i+vec3(1,1,0)),f.x),f.y),mix(mix(nh(i+vec3(0,0,1)),nh(i+vec3(1,0,1)),f.x),mix(nh(i+vec3(0,1,1)),nh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float det(int k,vec3 p){
 if(k==1)return .16*sin((p.x+p.z*.6)*420.)*sin((p.y+p.z*.2)*420.)+.42*nz(p*48.);
 if(k==2)return .9*nz(p*75.)+.5*nz(p*150.);
 if(k==3)return .16*nz(p*vec3(18.,260.,18.));
 if(k==4)return 2.2*nz(p*17.)+1.4*nz(p*44.)+.5*nz(p*110.);
 if(k==5){float g=nz(p*vec3(9.,1.3,9.))*7.;return 1.1*abs(fract(g)-.5)+.6*nz(p*vec3(90.,9.,90.));}
 if(k==6)return 1.9*nz(p*vec3(62.,14.,62.))+.8*nz(p*vec3(130.,30.,130.));
 if(k==7)return .5*nz(p*95.);
 if(k==8){vec2 q=vec2(atan(p.x,p.z)*5.,p.y*22.);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;return 2.4*smoothstep(.75,.1,length(vec2(f.x,f.y*.8+.18)));}
 return 0.;}`;
export function dress(mesh) {
  const M = mesh.material; mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true;
  M.vertexColors = true; M.envMapIntensity = 1; M.side = T.FrontSide;
  if (M.transparent) { M.depthWrite = false; mesh.castShadow = false; mesh.renderOrder = 2; M.envMapIntensity = 1.6; }
  const inv = mesh.skeleton ? mesh.skeleton.boneInverses[0].clone() : new T.Matrix4();
  M.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, { uInv: { value: inv } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uInv;varying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest=(uInv*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;uniform vec3 uRim;uniform float uRimK,uDet;' + GLSL_NOISE)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      int dk=int(texture2D(metalnessMap,vMetalnessMapUv).r*255./16.+.5);
      if(dk>0&&uDet>0.){vec3 px=dFdx(vRest),py=dFdy(vRest);float fw=length(px)+length(py);float am=uDet*(dk==4||dk==5||dk==6||dk==8?smoothstep(.03,.004,fw):dk==1?smoothstep(.0052,.0012,fw):smoothstep(.009,.0015,fw));
       if(am>.01){float h0=det(dk,vRest),hx=det(dk,vRest+px)-h0,hy=det(dk,vRest+py)-h0;float sc=(dk==4?.0065:dk==5?.004:dk==6?.0055:dk==8?.006:.0021)*am;
        vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),R1=cross(sy,normal),R2=cross(normal,sx);float dt=dot(sx,R1);vec3 g=sign(dt)*(hx*sc*R1+hy*sc*R2);normal=normalize(abs(dt)*normal-g);
        if(dk>=4&&dk!=7)diffuseColor.rgb*=mix(1.,.74+.2*h0/(dk==4?2.:1.1),am*.8);}}`)
      .replace('#include <opaque_fragment>', `float fr=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);float up=.35+.65*clamp(normal.y*.6+.5+normal.x*.25,0.,1.);
       float sh=(dk==7||dk==6||dk==1)?pow(fr,1.8)*.32:0.;outgoingLight+=(uRim*uRimK*pow(fr,3.2)*up+sh)*(diffuseColor.rgb*1.5+.06)*(1.-metalnessFactor*.5);
       #include <opaque_fragment>`);
  };
  // armadura viva (Sentinela CK): a distância ao núcleo mora em uv.y e a onda decide o que é roupa, substância ou placa
  const cam = { civil: 1, gosma: 2, placa: 3 }[M.name] || 0;
  if (cam) { const u = M.userData.uOnda = { value: 1.9 }, w = M.userData.uVida = { value: 1 }, antes = M.onBeforeCompile; mesh.visible = cam > 1;
    M.onBeforeCompile = s => { antes(s); s.uniforms.uOnda = u; s.uniforms.uVida = w;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uOnda,uVida,uTime;varying float vOnda;' + GLSL_NOISE.split('float det')[0])
        .replace('vRest=(uInv*vec4(position,1.)).xyz;', `vRest=(uInv*vec4(position,1.)).xyz;{float esc=1./length(uInv[0].xyz);vOnda=uv.y;float n=nz(vRest*9.+vec3(0.,-uTime*.9,0.)),o=uv.y+(n-.5)*.16;vec3 nn=normalize(objectNormal);float d=0.;
        ${cam === 2 ? 'float k=(uOnda-o);d=.034*exp(-pow((k-.07)/.09,2.))*(.4+n)+.012*exp(-pow((k-.25)/.16,2.))*sin(vRest.y*38.+uTime*9.);d-=.03*smoothstep(.06,0.,k);d+=uVida*.0028*sin(vRest.y*21.-uTime*2.6+n*4.);' : cam === 3 ? 'float k=(uOnda-.42-o);d=-.055*(1.-smoothstep(0.,.17,k))+.014*exp(-pow((k-.17)/.05,2.));float p=fract(uTime*.19)*1.7-.2;d+=uVida*.0045*exp(-pow((uv.y-p)/.07,2.));' : 'd=-.006*smoothstep(.1,0.,o-uOnda);'}
        transformed+=nn*d*esc;}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uOnda,uVida,uTime;varying float vOnda;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        float on=vOnda+(nz(vRest*9.+vec3(0.,-uTime*.9,0.))-.5)*.16,fk=uOnda-on;${cam === 1 ? 'if(fk>.02)discard;' : cam === 2 ? 'if(fk<0.)discard;' : 'fk-=.42;if(fk<0.)discard;'}`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (cam === 1 ? '' : cam === 2 ? 'float mo=1.-smoothstep(.1,.5,fk);roughnessFactor=mix(roughnessFactor,.07,mo);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.02,.05),mo);' : 'float mo=1.-smoothstep(.02,.2,fk);roughnessFactor=mix(roughnessFactor,.08,mo);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02,.05,.12),mo);'))
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (cam === 1 ? 'totalEmissiveRadiance+=vec3(0.,.25,.5)*smoothstep(-.07,.02,fk);' : cam === 2 ? 'totalEmissiveRadiance+=vec3(.0,.35,.75)*exp(-pow(fk/.018,2.))+vec3(.01,.06,.16)*(1.-smoothstep(.05,.45,fk))*(.5+.5*sin(vRest.y*30.+vRest.x*17.-uTime*6.));' : 'float ps=fract(uTime*.19)*1.7-.2;totalEmissiveRadiance*=smoothstep(.1,.3,fk);totalEmissiveRadiance+=vec3(.0,.5,.9)*exp(-pow((fk-.03)/.03,2.))+uVida*vec3(0.,.05,.09)*exp(-pow((vOnda-ps)/.06,2.));'));
    };
  }
  M.customProgramCacheKey = () => 'nf' + (M.transparent ? 1 : 0) + cam; M.needsUpdate = true; return mesh;
}
export function studio(renderer) {
  renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = 1.12; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const s = new T.Scene(), sky = new T.Mesh(new T.SphereGeometry(10, 24, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float y=normalize(p).y;vec3 a=mix(vec3(.17,.15,.2),vec3(.42,.5,.68),smoothstep(-.5,.7,y));gl_FragColor=vec4(a,1.);}' })); s.add(sky);
  const pan = (w, h, x, y, z, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  pan(5, 4, 4, 6, 5, '#fff2df', 9); pan(2, 6, -7, 2, 3, '#bcd8ff', 5); pan(6, 1.2, 0, 3, -8, '#ffffff', 7); pan(3, 3, 7, 0, -3, '#ffd2a8', 3); pan(8, 1, 0, -5, 6, '#8fa0c8', 1.4);
  const p = new T.PMREMGenerator(renderer), env = p.fromScene(s, .03).texture; p.dispose(); return env;
}
export function lights(scene, o = {}) {
  const key = new T.DirectionalLight('#fff0dc', 2.5); key.position.set(2.6, 5.2, 4.2); key.castShadow = true; key.shadow.mapSize.set(o.sm || 1024, o.sm || 1024); const c = key.shadow.camera, r = o.r || 2.4; c.left = c.bottom = -r; c.right = c.top = r; c.near = .5; c.far = 16; key.shadow.bias = -.0006; key.shadow.normalBias = .018; key.shadow.radius = 3; key.target.position.set(0, 1.1, 0);
  const rim = new T.DirectionalLight('#8fb8ff', 1.7); rim.position.set(-3.5, 3.6, -4); const rim2 = new T.DirectionalLight('#ffc9a0', .8); rim2.position.set(4.5, 2, -3); const h = new T.HemisphereLight('#c9d8ff', '#4a3d4a', .65);
  scene.add(key, key.target, rim, rim2, h); return { key, rim, rim2, h };
}
export async function loadSkin(url) { const g = await loader.parseAsync(await bytes(url), ''); return prepare(g); }
export function soltar(s) { s.scene.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.skeleton?.dispose(); for (const k of ['map', 'metalnessMap', 'roughnessMap', 'emissiveMap']) o.material[k]?.dispose(); o.material.dispose(); } }); }
// Peça fixa (sem esqueleto) para repetir em vários ladrilhos
export function estatico(s, n) {
  const g = new T.Group();
  s.scene.traverse(o => {
    if (!o.isSkinnedMesh) return; const src = o.geometry, inv = o.skeleton.boneInverses[0], nm = new T.Matrix3().getNormalMatrix(inv), geo = new T.BufferGeometry(), P = src.attributes.position, N = src.attributes.normal, p = new Float32Array(P.count * 3), q = new Float32Array(P.count * 3), v = new T.Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(inv).toArray(p, i * 3); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize().toArray(q, i * 3); }
    geo.setAttribute('position', new T.BufferAttribute(p, 3)); geo.setAttribute('normal', new T.BufferAttribute(q, 3)); geo.setAttribute('uv', src.attributes.uv); geo.setAttribute('color', src.attributes.color); geo.setIndex(src.index);
    const m = new T.InstancedMesh(geo, o.material.clone(), n); dress(m); g.add(m);
  }); return g;
}
export function prepare(g) { const bones = {}; let info = {}; g.scene.traverse(o => { if (o.isMesh) dress(o); if (o.isBone || o.name) bones[o.name] = o; }); info = g.scene.userData?.nightflick || g.parser?.json?.extras?.nightflick || g.userData?.nightflick || {}; return { scene: g.scene, bones, info, gltf: g }; }

// a galeria é transparente sobre o fundo da página: luz somada não pode deixar o fundo opaco, senão vira um quadrado preto
export function luzSemCaixa(r) { const g = r.getContext(), s = g.blendFuncSeparate.bind(g), f = g.blendFunc.bind(g); g.blendFuncSeparate = (a, b, c, d) => b === g.ONE && d === g.ONE ? s(a, b, g.ZERO, g.ONE) : s(a, b, c, d); g.blendFunc = (a, b) => b === g.ONE ? s(a, b, g.ZERO, g.ONE) : f(a, b); }
