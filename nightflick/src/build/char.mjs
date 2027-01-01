import fs from 'fs';
import * as T from 'three';import zlib from 'zlib';
import {Document,NodeIO,Accessor} from '@gltf-transform/core';import {ALL_EXTENSIONS,KHRMaterialsEmissiveStrength} from '@gltf-transform/extensions';import {meshopt} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder,MeshoptSimplifier as MS} from 'meshoptimizer';
import * as Q from './sdf.mjs';import {meshSDF,sheet,lathe,xf,join,flat,simp} from './mesh.mjs';
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,mir,flipX,off,shell,groove,Tube,Loft,Ext,Dec,surf,clamp,lerp,ss,spl,mk}=Q;const {PI,sin,cos,hypot,max,min,abs}=Math;
const dk=(c,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
// ---------- materiais: c cor, m metal, r rugosidade, e emissão, d detalhe procedural, a alfa
export const M={
 cloth:(c,o)=>({c,m:0,r:.86,d:1,...o}),velvet:(c,o)=>({c,m:0,r:.96,d:7,...o}),leather:(c,o)=>({c,m:0,r:.52,d:2,...o}),silk:(c,o)=>({c,m:.12,r:.42,d:0,...o}),
 bronze:(c='#c07a3e',o)=>({c,m:1,r:.36,d:3,...o}),pearl:(c,o)=>({c,m:.45,r:.22,d:0,...o}),
 gold:(c='#f0b545',o)=>({c,m:1,r:.27,d:3,...o}),steel:(c='#c9d6e4',o)=>({c,m:1,r:.3,d:3,...o}),iron:(c='#59616e',o)=>({c,m:.9,r:.48,d:3,...o}),
 paint:(c,o)=>({c,m:.05,r:.3,d:0,...o}),skin:(c,o)=>({c,m:0,r:.55,d:0,...o}),matte:(c,o)=>({c,m:0,r:.8,d:0,...o}),lac:(c,o)=>({c,m:.1,r:.16,d:0,...o}),
 glow:(c,s=1,o)=>({c:dk(c,.3),m:0,r:.6,e:c,s:s*.62,d:0,ng:1,...o}),gem:(c,s=.35,o)=>({c,m:.15,r:.06,e:c,s,d:0,...o}),
 stone:(c,o)=>({c,m:0,r:.93,d:4,...o}),wood:(c,o)=>({c,m:0,r:.62,d:5,...o}),fur:(c,o)=>({c,m:0,r:.97,d:6,...o}),rubber:(c,o)=>({c,m:0,r:.7,d:2,...o}),cer:(c,o)=>({c,m:0,r:.1,d:0,...o}),
 ice:(c,o)=>({c,m:.05,r:.09,e:c,s:.16,d:0,...o}),glass:(c,a=.35,o)=>({c,m:0,r:.04,a,d:0,...o}),paper:(c,o)=>({c,m:0,r:.9,d:0,...o}),scale:(c,o)=>({c,m:.1,r:.42,d:8,...o})};
const srgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255]};
export function png(w,h,px){const crcT=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcT[n]=c>>>0}const crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return ~c>>>0};const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(8+b.length);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc(b),4+b.length);return o};const H=Buffer.alloc(13);H.writeUInt32BE(w);H.writeUInt32BE(h,4);H[8]=8;H[9]=6;const r=Buffer.alloc(h*(w*4+1));for(let y=0;y<h;y++)for(let i=0;i<w*4;i++)r[y*(w*4+1)+1+i]=px[y*w*4+i];return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',H),ch('IDAT',zlib.deflateSync(r)),ch('IEND',Buffer.alloc(0))])}
const V=(a)=>new T.Vector3(...a);
export class Char{
 constructor(id,name){this.id=id;this.name=name;this.parts=[];this.pal=[];this.palKey=new Map();this.chains=[];this.meta={};
  this.J={root:[0,0,0],body:[0,0,0],hips:[0,.74,0],chest:[0,1,0],head:[0,2.1,0],wisp:[0,1.5,0],armL:[.45,1.36,-.01],foreL:[.68,1.07,0],handL:[.85,.82,.05],legL:[.2,.72,0],shinL:[.23,.44,.015],footL:[.25,.16,0],power:[-1,1.3,.5]};
  this.par={root:null,body:'root',hips:'body',chest:'hips',head:'body',wisp:'chest',armL:'chest',foreL:'armL',handL:'foreL',armR:'chest',foreR:'armR',handR:'foreR',legL:'hips',shinL:'legL',footL:'shinL',legR:'hips',shinR:'legR',footR:'shinR',power:'body',item:'handL'};
  this.seg={};this.hs=1.12;this.footY=.2;this.grip=[0,.15,.085]}
 noLegs(){for(const n of ['leg','shin','foot'])for(const s of ['L','R']){delete this.J[n+s];delete this.par[n+s]}this.nl=1;return this}
 fin(){const J=this.J;for(const n of this.nl?['arm','fore','hand']:['arm','fore','hand','leg','shin','foot'])J[n+'R']??=[-J[n+'L'][0],J[n+'L'][1],J[n+'L'][2]];
  const fr=(s)=>{const y=V(J['hand'+s]).sub(V(J['fore'+s])).normalize(),z=V([s==='L'?-1:1,0,0]);z.addScaledVector(y,-z.dot(y)).normalize();const x=new T.Vector3().crossVectors(y,z);return new T.Matrix4().makeBasis(x,y,z).setPosition(V(J['hand'+s]))};
  this.F={handL:fr('L'),handR:fr('R')};this.setItem();if(!this.nl)for(const s of ['L','R'])this.F['foot'+s]=new T.Matrix4().makeRotationY((s==='L'?1:-1)*this.footY).setPosition(V(J['foot'+s]));this.done=1}
 setItem(side='L'){this.itemSide=side;this.par.item='hand'+side;const s=side==='L'?-1:1,h=this.hs;// Y do item = lado do polegar, Z = para a frente
  const m=new T.Matrix4().makeBasis(V([0,0,-s*0-1]).multiplyScalar(1),V([s,0,0]),V([0,1,0]));if(m.determinant()<0)m.makeBasis(V([0,0,1]),V([s,0,0]),V([0,1,0]));
  m.setPosition(V(this.grip).multiplyScalar(h));this.F.item=this.F['hand'+side].clone().multiply(m)}
 frame(b){if(!this.done)this.fin();return this.F[b]||new T.Matrix4().setPosition(V(this.J[b]))}
 mat(m){const k=JSON.stringify(m);let i=this.palKey.get(k);if(i===undefined){i=this.pal.length;this.pal.push(m);this.palKey.set(k,i)}return i}
 // world:true => geometria no espaço do modelo; caso contrário, no espaço do osso
 add(g,m,b='chest',o={}){if(this.cam&&!o.camada)o={...o,camada:this.cam};if(!this.done)this.fin();if(!g)return;if(Array.isArray(g)&&!g.pos){g=g.flat(3).filter(Boolean);const F=g.filter(q=>typeof q==='function'),J=g.filter(q=>typeof q!=='function');if(F.length&&J.length){this.add(F,m,b,o);g=J}g=typeof g[0]==='function'?U(...g):join(g)}const wb=['chest','hips','body','root','armL','armR','foreL','foreR','legL','legR','shinL','shinR'];
  const F=o.frame?this.frame(o.frame):(o.world||(wb.includes(b)))?new T.Matrix4():this.frame(b);this.parts.push({g,m:this.mat(m),b,o,F,al:m.a!==undefined&&m.a<1});return g}
 H(g,m,o){return this.add(g,m,'head',o)} C(g,m,o){return this.add(g,m,'chest',o)} W(g,m,o){return this.add(g,m,'hips',o)} It(g,m,o){return this.add(g,m,'item',o)} Pw(g,m,o){return this.add(g,m,'power',o)}
 pair(g,m,b,o={}){if(Array.isArray(g)&&!g.pos){g=g.flat(3).filter(Boolean);const F=g.filter(q=>typeof q==='function'),J=g.filter(q=>typeof q!=='function');if(F.length&&J.length){this.pair(F,m,b,o);g=J}}const f=typeof g==='function'?flipX(g):(Array.isArray(g)&&typeof g[0]==='function')?flipX(U(...g)):xf(Array.isArray(g)?join(g):g,new T.Matrix4().makeScale(-1,1,1));const sw=x=>x&&(Array.isArray(x)?x.map(sw):x.replace(/L(\d*)$/,'R$1').replace(/^L(?=[1-3T])/,'R'));this.add(g,m,b,o);this.add(f,m,sw(b),{...o,w:sw(o.w),frame:sw(o.frame)})}
 bone(n,p,par,o={}){this.J[n]=p;this.par[n]=par;if(o.rot)this.F[n]=o.rot;return n}
 // corrente dinâmica: pts no espaço do modelo
 chain(n,pts,par,o={}){const l=[];pts.forEach((p,i)=>{if(i===pts.length-1)return;this.bone(n+i,p,i?n+(i-1):par);this.seg[n+i]=[p,pts[i+1]];l.push(n+i)});this.chains.push({n:l,tip:pts.at(-1),k:o.k??90,c:o.c??9,g:o.g??0,amp:o.amp??0,sp:o.sp??1,ax:o.ax??'z',ph:o.ph??0,kind:o.kind||'spring'});return l}
 // ---------- luvas e punhos esculpidos (polegar em +X; espelhado para a esquerda)
 // a mão do item tem duas formas: punho (segurando) e aberta (item ainda não chegou ou foi solto); a atuação troca uma pela outra
 hand(side,kind,m,o={}){if(!this.done)this.fin();
  if(side==='L'&&kind==='fist'&&!o.bn&&!o.so){for(const n of ['fistL','maoL'])this.bone(n,this.J.handL,'handL',{rot:this.F.handL.clone()});this.oculto='maoL';const r=this.hand('L','fist',m,{...o,bn:'fistL'});const {fx,claw,rh,back,...q}=o;this.hand('L','open',m,{...q,bn:'maoL',back:back??.006,claw:claw||undefined,h:(o.h??.0105)*1.12});return r}
  // cinco volumes de verdade: palma que alarga nos nós, base do polegar, borda da palma, dedos de comprimentos diferentes que afinam até a ponta
  const h=o.s??this.hs,sg=side==='R'?1:-1,b=o.bn||'hand'+side,sq=o.sq??0,fr=o.fr??1,nf=o.n??3,ab=nf===3?.0915:nf===4?.034:.066,xs=nf===3?[ab*fr,0,-ab*fr]:nf===4?[.099,.034,-.032,-.096]:[.064,-.064],rr=(nf===4?.0375:nf===2?.063:.0475)*fr;
  const cm=nf===3?[.95,1.06,.87]:nf===4?[.93,1.06,.99,.79]:[1,.93],gr=nf===3?[1,1.03,.93]:nf===4?[1,1.02,.98,.86]:[1,.96];// comprimento e grossura de cada dedo
  const fl=f=>{f=sg<0?flipX(f):f;return Q.sc(f,h)},w=[b];let mesh,bk;const claws=[];
  const palma=(z=0)=>SU(.045,Loft([[-.045,.078,.052,z],[.03,.094*(.5+.5*fr),.056,z],[.105,.124*fr,.055,z],[.155,.131*fr,.047,z],[.178,.118*fr,.034,z]],2.5,.02),at(rot(E(.05,.078,.044),0,0,-.5),.074*fr,.062,z+.03),E(.043,.07,.036,-.078*fr,.066,z+.024));
  if(kind==='fist'){const rh=o.rh??.04,cy=.15,cz=.085,a=rh+rr*.98;
   const pts=[[0,.165,-.03,1],[0,cy+a*.97,cz-.045,1.1],[0,cy+a*.95,cz+.045,.98],[0,cy+a*.34,cz+a*1.02,1.07],[0,cy-a*.36,cz+a*.93,.94],[0,cy-a*.82,cz+a*.42,.95],[0,cy-a*.84,cz-.005,.82]];
   const fs=xs.map((x,i)=>Tube(pts.map((p,j)=>[x*(1+.05*(j===3)),p[1]-(cm[i]<.96?.007:0)-(cm[i]<.9?.006:0),p[2],rr*gr[i]*p[3]]),4));
   const palm=SU(.04,B(.126*fr,.09,.05,.042,0,.1,-.005),E(.1*fr,.075,.055,-.02,.05,.035),at(rot(E(.046,.07,.05),0,0,-.45),.082*fr,.05,.03),Cap([0,-.05,0],[0,.03,0],.076,.09));
   const fg=SU(.0075,...fs);const th=Tube([[.085*fr,.03,.012,.052*fr],[.138*fr,.075,.066,.05*fr],[.136*fr,.128,.138,.0535*fr],[.082*fr,.154,.186,.0455*fr],[.026*fr,.163,.205,.047*fr],[.004,.165,.206,.038*fr]],4);
   mesh=SU(.009,SU(.022,palm,fg),th);bk=palm;
   if(o.claw)xs.forEach(x=>claws.push([Cap([x,cy-a*.75,cz+.02],[x,cy-a*.5,cz-.03],rr*.5,.008),b]))
  }else{const cu=o.curl??1,sp=o.splay??1,L=o.len??1;const palm=SU(.04,SD(.05,palma(),S(.15,.0,.115,.178)),Cap([0,-.05,0],[0,.03,0],.076,.088));
   const fs=[];xs.forEach((x,i)=>{const a=-x*2.75*sp,c1=.2*cu,c2=.75*cu,c3=1.15*cu,K=L*cm[i],g=rr*gr[i],l1=.112*K,l2=.086*K,l3=.056*K;const d=(c)=>[-sin(a)*cos(c),cos(a)*cos(c),sin(c)];const p0=[x*1.0,.162-abs(x)*.12,-.006],p1=p0.map((v,k)=>v+d(c1)[k]*l1),p2=p1.map((v,k)=>v+d(c2)[k]*l2),p3=p2.map((v,k)=>v+d(c3)[k]*l3),mid=(q,u,t=.5)=>q.map((v,k)=>v+(u[k]-v)*t);
     fs.push(Tube([[...p0,g*1.0],[...mid(p0,p1),g*.95],[...p1,g*1.04],[...mid(p1,p2),g*.9],[...p2,g*.95],[...mid(p2,p3,.55),g*.93],[...p3,g*(o.claw?.7:.76)]],3));const nm=side+(i+1);const X=p=>{const v=V([p[0]*sg,p[1],p[2]].map(q=>q*h)).applyMatrix4(this.F[b]);return v.toArray()};
     if(!o.rigid){this.bone(nm+'a',X(p0),b,{rot:this.F[b].clone().setPosition(V(X(p0)))});this.bone(nm+'b',X(p1),nm+'a',{rot:this.F[b].clone().setPosition(V(X(p1)))});this.seg[nm+'a']=[X(p0),X(p1)];this.seg[nm+'b']=[X(p1),X(p3)];w.push(nm+'a',nm+'b')}
     if(o.claw)claws.push([Tube([[...p2,g*.4],[...p3.map((v,k)=>v+d(c3)[k]*.02),g*.62],[...p3.map((v,k)=>v+d(c3+.5)[k]*.085),.006]],4),o.rigid?b:nm+'b'])});
   const tw=o.tw??1,t0=[.094*fr,.05,.02],t1=[.17*tw*fr,.1,.052],t2=[.204*tw*fr,.176,.088];const th=Tube([[...t0,.054*fr],[.136*tw*fr,.072,.036,.049*fr],[...t1,.0515*fr],[.192*tw*fr,.138,.072,.0475*fr],[...t2,.0395*fr]],4);
   {const X=p=>V([p[0]*sg,p[1],p[2]].map(q=>q*h)).applyMatrix4(this.F[b]).toArray(),nm=side+'T';if(!o.rigid){this.bone(nm+'a',X(t0),b,{rot:this.F[b].clone().setPosition(V(X(t0)))});this.seg[nm+'a']=[X(t0),X(t2)];w.push(nm+'a')}
    if(o.claw)claws.push([Tube([[...t2,rr*.55],[.225,.235,.13,.006]],3),o.rigid?b:nm+'a'])}
   mesh=SU(.02,palm,SU(.006,...fs),th);bk=palm}
  if(o.back!==0&&kind!=='x'){const g=o.back??.006;mesh=groove(mesh,(x,y,z)=>z>-.02||y<.06||y>.17?1:min(...(nf===3?[.042,-.042]:[0,.06,-.06]).map(q=>abs(x-q))),.008,g)}
  if(o.fx)mesh=o.fx(mesh);
  this.seg[b]=[this.J[b],V([0,.14*h,0]).applyMatrix4(this.F[b]).toArray()];
  this.add(fl(mesh),m,b,{w:w.length>1?w:undefined,soft:.05,h:o.h??.0105,err:o.err??.0013,flat:o.flat});
  for(const [c,bn] of claws)this.add(fl(c),o.claw,bn,{frame:b,h:.008,err:.001});
  if(o.tip){}return {mesh,h,fl,b}}
 // punho dobrado de luva/anel no pulso, no espaço da mão
 cuff(side,m,o={}){const y=o.y??-.035,r=o.r??.115,t=o.t??.032;const f=o.f||(o.flare?Loft([[y-.05,r*.86],[y,r*.96],[y+.05,r*1.16],[y+.075,r*1.14]],2,.03):SU(.02,Tor(r-t*.4,t,0,y,0,t*1.25),Cyl(r-t*.3,t*1.1,.02,0,y,0)));this.add(f,m,'fore'+side,{frame:'hand'+side,h:.011,...o.o})}
 cuffs(m,o){this.cuff('L',m,o);this.cuff('R',m,o)}
 // manga orgânica com vincos de cotovelo
 sleeve(m,o={}){if(!this.done)this.fin();const J=this.J,r=o.r||[.165,.15,.125,.125,.13];for(const s of o.sides||['L','R']){const a=V(J['arm'+s]),e=V(J['fore'+s]),h=V(J['hand'+s]),sg=s==='L'?1:-1;const P=[a.clone().add(V([-.09*sg,.0,0])),a.clone().add(V([.03*sg,-.02,0])),a.clone().lerp(e,.55),e,e.clone().lerp(h,.5),e.clone().lerp(h,o.end??.94)];const R=[r[0]*.9,r[0],lerp(r[0],r[1],.6),r[1],r[2],r[3]];
   let f=Tube(P.map((p,i)=>[p.x,p.y,p.z,R[i]]),5);const ax=h.clone().sub(a).normalize();
   if(o.folds!==0){const n=o.folds??1;f=mk(((g)=>(x,y,z)=>{const t=(x-e.x)*ax.x+(y-e.y)*ax.y+(z-e.z)*ax.z,q=(z*.55+(x-e.x)*sg*.35);const v=Math.exp(-((t/.13)**2))*sin((t+q*.32)*48)*.0105*n+Math.exp(-(((t+.2)/.09)**2))*sin((t-q*.4)*40)*.007*n;return g(x,y,z)-v})(f),f.b)}
   if(o.fx)f=o.fx(f,s,{a,e,h});this.seg['arm'+s]=[J['arm'+s],J['fore'+s]];this.seg['fore'+s]=[J['fore'+s],J['hand'+s]];this['sl'+s]=f;this.add(f,o.m2&&s==='R'?o.m2:m,'arm'+s,{w:['arm'+s,'fore'+s],soft:.13,h:o.h??.0135,err:o.err??.002,flat:o.flat,max:o.max})}return this}
 // anel/faixa ajustada ao braço. t: 0 ombro .. 1 cotovelo .. 2 pulso
 band(m,t,wd=.03,th=.018,o={}){for(const s of o.sides||['L','R']){const a=V(this.J['arm'+s]),e=V(this.J['fore'+s]),h=V(this.J['hand'+s]);const p=t<1?a.clone().lerp(e,t):e.clone().lerp(h,t-1),d=(t<1?e.clone().sub(a):h.clone().sub(e)).normalize();const g=(x,y,z)=>abs((x-p.x)*d.x+(y-p.y)*d.y+(z-p.z)*d.z)-wd;this.add(Q.Skin3(this['sl'+s],Q.reg(g),th),m,(t<1?'arm':'fore')+s,{h:.011,...o})}}
 // calças: tubo quadril-tornozelo
 legs(m,o={}){if(!this.done)this.fin();const J=this.J,r=(o.r||[.165,.16,.135,.13]).slice();if(this.skirted){r[0]=min(r[0],.115);r[1]=min(r[1],.13);o={...o,pelvis:0}}for(const s of ['L','R']){const a=V(J['leg'+s]),e=V(J['shin'+s]),h=V(J['foot'+s]);let f=Tube([[a.x*.8,a.y+.04,a.z,r[0]],[a.x,a.y-.06,a.z,r[0]],[lerp(a.x,e.x,.7),lerp(a.y,e.y,.7),e.z,r[1]],[e.x,e.y-.05,e.z-.005,r[2]],[h.x,h.y+(o.end??.1),h.z,r[3]]],5);
   if(o.folds!==0)f=mk(((g)=>(x,y,z)=>g(x,y,z)-(Math.exp(-(((y-.4)/.1)**2))*sin((y+z*.35+abs(x)*.2)*62)*.0095+Math.exp(-(((y-.62)/.07)**2))*sin((y-abs(x)*.6)*55)*.006)*(o.folds??1))(f),f.b);
   if(o.fx)f=o.fx(f,s);this.seg['leg'+s]=[J['leg'+s],J['shin'+s]];this.seg['shin'+s]=[J['shin'+s],J['foot'+s]];this['lg'+s]=f;this.add(f,m,'leg'+s,{w:['leg'+s,'shin'+s],soft:.12,h:.0135,flat:o.flat,max:o.max})}
  const pv=o.pelvis??1;if(pv){const f=Loft([[.56,.15,.13],[.64,.27,.2],[.76,.28,.21],[.86,.25,.19]],2.3,.05);this.pel=f;this.W(f,m,{h:.016})}return this}
 // bota contínua: cano, peito do pé, biqueira, sola
 boots(m,sm,o={}){const w=o.w??1,l=o.l??1,sh=o.shaft??.16,toe=o.toe??1;let up=SU(.09,Loft([[-.1,.105*w,.12*w],[.02,.115*w,.122*w,-.005],[sh*.6,.13*w,.135*w,-.005],[sh,.142*w,.146*w,-.005]],2,.03),E(.125*w,.095*toe,.17*l,0,-.055,.09*l),E(.14*w,.1*toe,.13*l,0,-.055,.16*l),E(.11*w,.085,.1,0,-.07,-.06));
  up=I(up,Q.Pl(0,-1,0,.118));up=groove(up,(x,y,z)=>y-.02-z*.55,.013,.009);up=groove(up,(x,y,z)=>y>.1?1:(y+.02+(z-.2)*(z-.2)*0-(.0))*1+((z-.17*l)*1.4),.01,.006);if(o.fx)up=o.fx(up);
  const sole=Ext(Q.cpoly([[0,-.155],[.095*w,-.12],[.105*w,.0],[.15*w,.13*l],[.125*w,.26*l],[0,.305*l],[-.125*w,.26*l],[-.15*w,.13*l],[-.105*w,0],[-.095*w,-.12]],4),.028,.016);const so=mk((x,y,z)=>sole(x,z,y+.132),[-.17*w,-.162,-.17,.17*w,-.1,.33*l]);
  this.bt=up;this.pair(up,m,'footL',{h:.013});if(sm)this.pair(so,sm,'footL',{h:.013});if(o.top)this.pair(Q.Skin3(up,Q.reg((x,y,z)=>abs(y-sh+.03)-.03),.018),o.top,'footL',{h:.012});if(o.cap)this.pair(Q.Skin3(up,Q.reg((x,y,z)=>.19*l-z+max(0,y)*1.),.012),o.cap,'footL',{h:.012});
  if(o.heel)this.pair(B(.09,.05,.06,.02,0,-.12,-.09),sm,'footL');return this}
 // pata com garras
 paws(m,cm,o={}){const w=o.w??1,n=o.n??3,sh=o.shaft??.12;const toes=[];const cl=[];for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(.21/n)*w*1.35,z=.2-abs(x)*.35;toes.push(E(.066*w*3/n*1.05,.07,.1,x,-.085,z));cl.push(Tube([[x,-.07,z+.055,.03*3/n+.004],[x*1.04,-.075,z+.115,.022],[x*1.08,-.125,z+.155,.005]],4))}
  const f=SU(.045,SU(.09,Loft([[-.1,.11*w,.12*w],[.0,.11*w,.12*w],[sh,.135*w,.14*w]],2,.03),E(.135*w,.085,.15,0,-.075,.06)),...toes);this.bt=f;this.pair(I(o.fx?o.fx(f):f,Q.Pl(0,-1,0,.158)),m,'footL',{h:.013,flat:o.flat,max:o.max});if(cm)this.pair(U(cl),cm,'footL',{h:.009,err:.0012});return this}
 // rosto
 eye(g,m,o={}){const f=o.on||this.hd,x=o.x??.17,y=o.y??.02;const z=o.z??surf(f,x,y);for(const s of o.one?['L']:['L','R']){const sg=s==='L'?1:-1,n='eye'+(o.one&&!x?'C':s)+(o.id||'');const bn=n;if(!this.J[bn]){const h=this.J.head;this.bone(bn,[h[0]+sg*x,h[1]+y,h[2]+z],'head')}
   const q=Q.t2(g,0,0,(o.a??0),o.s??1);const G=(a,b)=>q((a*sg-x)*(1),b-y);G.b=sg>0?[q.b[0]+x,q.b[1]+y,q.b[2]+x,q.b[3]+y]:[-q.b[2]-x,q.b[1]+y,-q.b[0]-x,q.b[3]+y];
   this.add(Dec(f,G,o.t??.01,1,.03),m,bn,{frame:'head',h:o.h??.0085,err:.0011})}}
 dec(g,m,o={}){this.H(Dec(o.on||this.hd,g,o.t??.01,o.side??1,.03),m,{h:.0085,err:.0012,...o})}
 // boca em osso próprio
 mouth(g,m,o={}){if(!this.J.mouth){const c=o.c||[0,(g.b[1]+g.b[3])/2];const h=this.J.head;this.bone('mouth',[h[0]+c[0],h[1]+c[1],h[2]+surf(o.on||this.hd,c[0],c[1])],'head')}this.add(Dec(o.on||this.hd,g,o.t??.008,1,.03),m,'mouth',{frame:'head',h:o.h??.0085,err:.001})}
 // chama/fio de energia que liga a cabeça flutuante ao corpo
 wisp(m,kind=0,o={}){const y0=o.y0??-.06,y1=o.y1??.24;const g=[];const n=o.n??2;for(let i=0;i<n;i++){const p=i/n*2*PI;g.push(Tube(Array.from({length:7},(_,j)=>{const t=j/6,a=p+t*(o.tw??4.2),r=(o.r??.05)*(1-.35*t);return [r*cos(a),lerp(y0,y1,t),r*sin(a),(o.th??.024)*(sin(PI*(t*.8+.12))**.7)]}),3))}this.wy=y1-y0;this.add(kind?SU(.05,...g):SU(.02,...g),m,'wisp',{h:.0095,err:.0015})}
 // capa: superfície com pregas e corrente dinâmica
 cape(m,lin,o={}){const w0=o.w0??.33,w1=o.w1??.62,y0=o.y0??1.42,y1=o.y1??.2,z0=o.z0??-.2,z1=o.z1??-.46,n=o.pleats??5,cv=o.curve??.16,sc=o.scallop??0;const pts=[0,1,2,3,4].map(i=>[0,lerp(y0,y1,i/4),lerp(z0,z1,(i/4)**.8)]);const c=this.chain('cape',pts,'chest',{k:o.k??60,c:7,g:1.2});
  const fn=(e=0)=>(u,v)=>{const s=(u-.5)*2,w=lerp(w0,w1,v**.85),y=lerp(y0,y1,v)+(sc?abs(sin(u*PI*sc))*.09*v**6-.04*v**6:0)+(o.tail?-(1-abs(s))*.18*v**3+.06*v**3:0),z=lerp(z0,z1,v**.8)+abs(s)**2.2*cv*(1-.35*v)+cos(s*PI*n/2)*(.012+.045*v)+e;return [s*w,y,z]};
  this.add(sheet(fn(),44,22,.02),m,'cape0',{world:1,w:c,soft:.2});if(lin)this.add(sheet((u,v)=>fn(.013)(lerp(.012,.988,u),lerp(.01,.992,v)),44,22,.01),lin,'cape0',{world:1,w:c,soft:.2});
  if(o.trim)this.add(Tube(Array.from({length:33},(_,i)=>[...fn()(i/32,.985),.016]),1),o.trim,'cape0',{world:1,w:c,soft:.2,h:.012});return fn()}
 // abas de casaca
 tails(m,lin,o={}){const y0=o.y0??.84,y1=o.y1??.3,w=o.w??.2,x0=o.x??.13,out=o.out??.1,z0=o.z0??-.17,z1=o.z1??-.34;for(const s of ['L','R']){const sg=s==='L'?1:-1,pts=[0,1,2,3].map(i=>{const t=i/3;return [sg*(x0+out*t),lerp(y0,y1,t),lerp(z0,z1,t)]});const c=this.chain('tail'+s,pts,'hips',{k:70,c:8,g:.8});
   const fn=(e)=>(u,v)=>{if(sg<0)u=1-u;const q=(u-.5)*2,W=lerp(w*.8,w*1.12,v)*(o.point?lerp(1,.12,ss(.55,1,v)):1);return [sg*(x0+out*v+q*W*.62),lerp(y0,y1,v)-(o.point?0:(q*.05*v)),lerp(z0,z1,v)+abs(q)**2*.05+Math.max(0,q)*.16*(1-v*.3)+cos(q*4.5)*.02*v+(e||0)*(sg>0?1:1)]};
   this.add(sheet(fn(0),14,14,.022),m,c[0],{world:1,w:c,soft:.15});if(lin)this.add(sheet((u,v)=>fn(.014)(lerp(.06,.94,u),lerp(.02,.95,v)),14,14,.012),lin,c[0],{world:1,w:c,soft:.15});
   if(o.trim)this.add(Tube([...Array.from({length:9},(_,i)=>[...fn(0)(0.02,i/8*.98),.012]),...Array.from({length:9},(_,i)=>[...fn(0)(i/8*.96+.02,.985),.012]),...Array.from({length:9},(_,i)=>[...fn(0)(.98,1-i/8*.98),.012])],1),o.trim,c[0],{world:1,w:c,soft:.15,h:.0105})}}
 // ---------- compilar
 build(log){const t0=Date.now(),P=[];for(const p of this.parts){const o=p.o;let g=p.g;if(typeof g==='function'){g=meshSDF(g,{h:(o.h??.0135)*(this.fino&&!o.flat?((o.h??.0135)<.0112?.72:.86):1),err:o.flat?(o.err??.0021):this.fino?.0004:.0009,max:o.max,flat:o.flat,nw:o.nw,larga:this.fino})}else if(!g.flat)g=simp(g,.0007);if(!g.idx.length){console.warn('  ! vazio',this.name,p.b,this.pal[p.m].c);continue}P.push({...p,g:xf(g,p.F),sdf:typeof p.g==='function'?p.g:null})}
  // SDF global em pose de descanso para oclusão
  const occ=P.filter(p=>p.sdf&&!p.al&&p.b!=='power').map(p=>{const inv=p.F.clone().invert().elements,f=p.sdf,b=f.b,o=[1e9,1e9,1e9,-1e9,-1e9,-1e9],e=p.F.elements;for(let i=0;i<8;i++){const x=clamp(b[i&1?3:0],-5,5),y=clamp(b[i&2?4:1],-5,5),z=clamp(b[i&4?5:2],-5,5);for(let j=0;j<3;j++){const v=e[j]*x+e[4+j]*y+e[8+j]*z+e[12+j];o[j]=min(o[j],v);o[j+3]=max(o[j+3],v)}}return mk((x,y,z)=>f(inv[0]*x+inv[4]*y+inv[8]*z+inv[12],inv[1]*x+inv[5]*y+inv[9]*z+inv[13],inv[2]*x+inv[6]*y+inv[10]*z+inv[14]),o)});const W=occ.length?U(...occ):()=>1;
  const names=Object.keys(this.par).filter(n=>this.J[n]||this.F[n]);const bi=Object.fromEntries(names.map((n,i)=>[n,i]));
  const CAM=['corpo','translucido','civil','gosma','placa'];/* camadas da armadura viva: cada uma é um material com onda própria */const out=CAM.map(()=>({p:[],n:[],c:[],u:[],j:[],w:[],i:[]}));let tris=0;
  for(const p of P){const o=out[p.o.camada?CAM.indexOf(p.o.camada):p.al?1:0],g=p.g,mt=this.pal[p.m];const n=g.pos.length/3;let y0=1e9,y1=-1e9;for(let i=0;i<n;i++){y0=min(y0,g.pos[i*3+1]);y1=max(y1,g.pos[i*3+1])}const lo=mt.g0??.78,hi=mt.g1??1.08;
   if(bi[p.b]===undefined)console.log('ERRO osso inexistente',p.b);const W2=p.o.w?p.o.w.map(b=>({b,s:this.seg[b]||[this.J[b],this.J[b]]})):null;const L={p:[],n:[],c:[],u:[],j:[],w:[]};
   for(let i=0;i<n;i++){const x=g.pos[i*3],y=g.pos[i*3+1],z=g.pos[i*3+2],a=g.nor[i*3],b=g.nor[i*3+1],c=g.nor[i*3+2];let k=1;
    if(!mt.ng&&p.b!=='power'){let oc=0,w=1;for(const h of [.022,.055,.11,.2]){oc+=(h-max(-.02,min(h,W(x+a*h,y+b*h,z+c*h))))/h*w;w*=.72}k=clamp(1-oc*.36,.2,1);
     if(p.sdf&&p.o.cav!==0){const F=p.F.elements;/* curvatura: realce de aresta */const e=.02;const q=W(x-a*e,y-b*e,z-c*e)+e;k*=1+clamp(q*9,-.05,.16)*(k>.75?1:.2)}}
    (p.k||=[]).push(k);const t=(y-y0)/(y1-y0||1),gr=mt.ng?1:lerp(lo,hi,ss(-.1,1.05,t));let v=k*gr;const col=mt.ng?[1,1,1]:[v*.96+.04*v*v,v,v+ (1-v)*.09*v+.015];const o=L;o.p.push(x,y,z);o.n.push(a,b,c);o.c.push(...col.map(q=>clamp(q*.92)),1);o.u.push((p.m+.5)/64,p.o.camada?clamp(this.onda(x,y,z)):.5);
    if(!W2){L.j.push(bi[p.b],0,0,0);L.w.push(1,0,0,0)}else{const D=W2.map(({b,s})=>{const [q,r]=s,dx=r[0]-q[0],dy=r[1]-q[1],dz=r[2]-q[2];let t=((x-q[0])*dx+(y-q[1])*dy+(z-q[2])*dz)/(dx*dx+dy*dy+dz*dz||1e-9);t=clamp(t);return [bi[b],hypot(x-q[0]-dx*t,y-q[1]-dy*t,z-q[2]-dz*t)]}).sort((l,r)=>l[1]-r[1]).slice(0,4);const sf=p.o.soft??.1;let q=D.map(d=>max(0,1-(d[1]-D[0][1])/sf)**2),s=q.reduce((l,r)=>l+r,0);for(let h=0;h<4;h++){L.j.push(D[h]?.[0]&&q[h]>0?D[h][0]:0);L.w.push(D[h]?q[h]/s:0)}}}
   let idx=g.idx;if(this.fino&&!g.flat&&p.k){/* sombra suave: tira o listrado do sombreamento por vértice */const I=g.idx,ps=new Map(),rep=new Int32Array(n);for(let i=0;i<n;i++){const q=g.pos[i*3].toFixed(4)+','+g.pos[i*3+1].toFixed(4)+','+g.pos[i*3+2].toFixed(4);const j=ps.get(q);rep[i]=j??i;if(j===undefined)ps.set(q,i)}for(let t=0;t<4;t++){const a=new Float32Array(n),c=new Float32Array(n);for(let i=0;i<I.length;i+=3)for(let e=0;e<3;e++){const u=rep[I[i+e]],v=rep[I[i+(e+1)%3]];a[u]+=p.k[v];c[u]++;a[v]+=p.k[u];c[v]++}for(let i=0;i<n;i++){const u=rep[i];if(rep[i]===i&&c[u])p.k[i]=p.k[i]*.4+a[u]/c[u]*.6}for(let i=0;i<n;i++)p.k[i]=p.k[rep[i]]}for(let i=0;i<n;i++)if(!mt.ng){const t=(g.pos[i*3+1]-y0)/(y1-y0||1),v=p.k[i]*lerp(lo,hi,ss(-.1,1.05,t)),q=[v*.96+.04*v*v,v,v+(1-v)*.09*v+.015];for(let e=0;e<3;e++)L.c[i*4+e]=clamp(q[e]*.92)}}
   if(!g.flat){const A=new Float32Array(n*4);for(let i=0;i<n;i++){A[i*4]=g.nor[i*3];A[i*4+1]=g.nor[i*3+1];A[i*4+2]=g.nor[i*3+2];A[i*4+3]=p.k[i]}const er=(p.o.err??.0021)*(this.lod??1)*(this.fino?(p.b==='head'||/^(eye|mouth)/.test(p.b)?.6:.85):1),w=.35*er*4;[idx]=MS.simplifyWithAttributes(g.idx,g.pos,3,A,4,[w,w,w,er*(this.fino?9:5)],null,0,er,['ErrorAbsolute','Prune'])}
   const mp=new Map(),b0=o.p.length/3;for(const i of idx){let j=mp.get(i);if(j===undefined){j=mp.size;mp.set(i,j);for(const [f,z] of [['p',3],['n',3],['c',4],['u',2],['j',4],['w',4]])for(let q=0;q<z;q++)o[f].push(L[f][i*z+q])}o.i.push(b0+j)}tris+=idx.length/3;if(process.env.CONTA)console.log(p.b,this.pal[p.m].c,idx.length/3)}
  this.tris=tris;this.names=names;this.out=out;if(this.pal.length>64)throw Error('paleta '+this.pal.length);if(log)console.log(String(this.id).padStart(2,'0'),this.name,'tris',tris,'partes',P.length,'ossos',names.length,'mat',this.pal.length,((Date.now()-t0)/1000).toFixed(1)+'s');return this}
 restM(n){return this.F[n]||new T.Matrix4().setPosition(V(this.J[n]))}
 async glb(path,clips){const d=new Document(),buf=d.createBuffer(),sc=d.createScene(this.name);d.getRoot().setDefaultScene(sc);const raiz=this.meta.espelha?d.createNode('espelho').setScale([-1,1,1]):sc;if(raiz!==sc)sc.addChild(raiz);/* canhoto na escultura, destro na cena: a arte aprovada segura com a direita */const nodes={};
  for(const n of this.names){const p=this.par[n],m=(p?this.restM(p).clone().invert():new T.Matrix4()).multiply(this.restM(n)),t=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();m.decompose(t,q,s);nodes[n]=d.createNode(n).setTranslation(t.toArray()).setRotation(q.toArray()).setScale(n===this.oculto?[.001,.001,.001]:[1,1,1]);if(p)nodes[p].addChild(nodes[n]);else raiz.addChild(nodes[n])}
  const ib=[];for(const n of this.names)ib.push(...this.restM(n).clone().invert().elements);const skin=d.createSkin('rig').setSkeleton(nodes.root).setInverseBindMatrices(d.createAccessor().setType('MAT4').setArray(new Float32Array(ib)).setBuffer(buf));this.names.forEach(n=>skin.addJoint(nodes[n]));
  const px=(f)=>png(64,1,Buffer.from(Array.from({length:64},(_,i)=>f(this.pal[i]||{c:'#000000',m:0,r:1})).flat()));
  const tx=(n,f)=>d.createTexture(n).setMimeType('image/png').setImage(new Uint8Array(px(f)));const bc=tx('paleta',m=>[...srgb(m.c),Math.round((m.a??1)*255)]),mr=tx('superficie',m=>[(m.d||0)*16,Math.round(m.r*255),Math.round(m.m*255),255]),mxs=1.25,em=tx('emissao',m=>m.e?[...srgb(m.e).map(v=>{const l=(v/255)**2.2*min(1,(m.s??1)/mxs);return Math.round(255*l**(1/2.2))}),255]:[0,0,0,255]);
  const es=d.createExtension(KHRMaterialsEmissiveStrength);const mesh=d.createMesh(this.name);
  this.out.forEach((o,k)=>{if(!o.i.length)return;const mt=d.createMaterial(['corpo','translucido','civil','gosma','placa'][k]).setBaseColorTexture(bc).setMetallicRoughnessTexture(mr).setEmissiveTexture(em).setEmissiveFactor([1,1,1]).setMetallicFactor(1).setRoughnessFactor(1).setExtension('KHR_materials_emissive_strength',es.createEmissiveStrength().setEmissiveStrength(mxs));for(const i of [mt.getBaseColorTextureInfo(),mt.getMetallicRoughnessTextureInfo(),mt.getEmissiveTextureInfo()])i.setMagFilter(9728).setMinFilter(9728).setWrapS(33071).setWrapT(33071);if(k===1)mt.setAlphaMode('BLEND');
   const A=(t,a)=>d.createAccessor().setType(t).setArray(a).setBuffer(buf);const pr=d.createPrimitive().setMaterial(mt).setIndices(A('SCALAR',new Uint32Array(o.i))).setAttribute('POSITION',A('VEC3',new Float32Array(o.p))).setAttribute('NORMAL',A('VEC3',new Float32Array(o.n))).setAttribute('COLOR_0',A('VEC4',new Uint8Array(o.c.map(v=>Math.round(v*255)))).setNormalized(true)).setAttribute('TEXCOORD_0',A('VEC2',new Float32Array(o.u))).setAttribute('JOINTS_0',A('VEC4',new Uint8Array(o.j))).setAttribute('WEIGHTS_0',A('VEC4',new Float32Array(o.w)));mesh.addPrimitive(pr)});
  raiz.addChild(d.createNode('malha').setMesh(mesh).setSkin(skin));
  this.rigInfo={hs:this.hs,chains:this.chains,item:!!this.hasItem,itemSide:this.itemSide,...this.meta};d.getRoot().setExtras({nightflick:{id:this.id,nome:this.name,tris:this.tris,...this.rigInfo}});
  if(clips)for(const c of clips){const an=d.createAnimation(c.name);const ti=d.createAccessor().setType('SCALAR').setArray(new Float32Array(c.t)).setBuffer(buf);for(const tr of c.tracks){if(!nodes[tr.n])continue;const sm=d.createAnimationSampler().setInput(ti).setOutput(d.createAccessor().setType(tr.p==='rotation'?'VEC4':'VEC3').setArray(new Float32Array(tr.v)).setBuffer(buf)).setInterpolation('LINEAR');an.addSampler(sm).addChannel(d.createAnimationChannel().setTargetNode(nodes[tr.n]).setTargetPath(tr.p).setSampler(sm))}}
  await d.transform(meshopt({encoder:MeshoptEncoder,level:'high',quantizePosition:14,quantizeNormal:10,quantizeTexcoord:12,quantizeColor:8}));
  const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});await io.write(path+'.tmp.glb',d);fs.renameSync(path+'.tmp.glb',path);return path}}
