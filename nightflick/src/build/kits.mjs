import * as T from 'three';import * as Q from './sdf.mjs';import {meshSDF,sheet,lathe,xf,join,flat} from './mesh.mjs';import {Char,M} from './char.mjs';
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc,sc3,mir,flipX,off,shell,groove,dis,radial,Tube,Loft,Ext,Puff,Rev,Dec,Skin3,reg,surf,clamp,lerp,ss,spl,mk,Pl,poly,cpoly,circ,star,ngon,stroke,u2,d2,i2,o2,t2,m2,noise,hash,BIG}=Q;const {PI,sin,cos,hypot,max,min,abs,sqrt,atan2,exp}=Math;
export const mx=(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),Array.isArray(s)?new T.Vector3(...s):new T.Vector3(s,s,s));
export const put=(g,x=0,y=0,z=0,a=0,b=0,c=0,s=1)=>typeof g==='function'?at(rot(g,a,b,c),x,y,z):xf(Array.isArray(g)?join(g.flat()):g,mx(x,y,z,a,b,c,s));
const rng=(n,f)=>Array.from({length:n},(_,i)=>f(i));
// ---------- formas 2D recorrentes
export const lens=(w,h,p=1)=>{const o=[];for(let i=0;i<=16;i++){const t=i/8-1;o.push([t*w,h*(1-abs(t)**(2*p))])}for(let i=15;i>0;i--){const t=i/8-1;o.push([t*w,-h*(1-abs(t)**(2*p))])}return poly(o)};
export const angry=(w=.13,h=.075,s=.5)=>cpoly([[-w,-h*.1],[-w*.55,h*.62*s],[w*.4,h*1.05],[w,h*1.25],[w*.92,h*.1],[w*.3,-h*.85],[-w*.5,-h*.72]],5); // mais alto por fora
export const drop=(w,h)=>cpoly([[0,h],[w*.35,h*.3],[w,-h*.35],[w*.62,-h*.92],[0,-h*1.05],[-w*.62,-h*.92],[-w,-h*.35],[-w*.35,h*.3]],5);
export const crescent=(R,r,dx,dy=0)=>d2(circ(R),circ(r,dx,dy));
export const heart=(s)=>cpoly([[0,-s],[s*.62,-s*.35],[s*.98,s*.25],[s*.72,s*.82],[s*.28,s*.82],[0,s*.42],[-s*.28,s*.82],[-s*.72,s*.82],[-s*.98,s*.25],[-s*.62,-s*.35]],5);
export const diamond=(w,h)=>poly([[0,h],[w,0],[0,-h],[-w,0]]);
export const bolt=(s)=>poly([[.12,1],[-.5,-.05],[-.08,-.02],[-.3,-1],[.5,.18],[.08,.16],[.42,1]].map(p=>p.map(v=>v*s)));
export const spade=s=>u2(t2(heart(s*.8),0,s*.12,PI),poly([[0,0],[s*.32,-s],[-s*.32,-s]]));
export const club=s=>u2(circ(s*.4,0,s*.45),circ(s*.4,s*.42,-s*.08),circ(s*.4,-s*.42,-s*.08),circ(s*.25),poly([[0,.1*s],[s*.32,-s],[-s*.32,-s]]));
export const gear2=(R,n,d=.16,hole=.45)=>d2(u2(circ(R*(1-d*.6)),...Array.from({length:n},(_,i)=>t2(poly([[-R*.15,R*.6],[R*.15,R*.6],[R*.1,R],[-R*.1,R]]),0,0,i/n*2*PI))),circ(R*hole));
export const flame2=(s)=>cpoly([[0,1.15],[.12,.62],[.42,.34],[.55,-.15],[.36,-.68],[0,-.85],[-.36,-.68],[-.55,-.2],[-.4,.2],[-.24,.1],[-.2,.55]].map(p=>p.map(v=>v*s)),5);
export const spiral2=(R,w,t=2.2,a=0)=>stroke(Array.from({length:26},(_,i)=>{const u=i/25,r=R*(.06+.94*u),g=a+u*t*2*PI;return [r*cos(g),r*sin(g)]}),u=>w*(.55+.45*u),2);
// boca curvada: {m: cavidade, t: dentes, u: gengiva/lábio}
export function grin(w,h,c,n=9,o={}){const yT=x=>c*(x/w)**2+(o.y||0),k=o.k??.75,yB=x=>yT(x)-h*max(0,1-(x/w)**2)**k;const P=[];for(let i=0;i<=20;i++){const x=(i/10-1)*w;P.push([x,yT(x)])}for(let i=19;i>0;i--){const x=(i/10-1)*w;P.push([x,yB(x)])}
 const t=[],L=o.len??.6;const st=2*w*.94/n,x0=-w*.94;if(o.flat){for(let i=0;i<n;i++){const a=x0+i*st+st*.06,b=x0+(i+1)*st-st*.06;const tp=x=>yT(x)-.004,bt=x=>o.full?yB(x)+.004:lerp(yT(x),yB(x),L);t.push(poly([[a,tp(a)],[(a+b)/2,tp((a+b)/2)],[b,tp(b)],[b,bt(b)],[(a+b)/2,bt((a+b)/2)],[a,bt(a)]]))}if(o.line)return {m:poly(P),t:d2(u2(t),stroke(Array.from({length:11},(_,i)=>{const x=(i/5-1)*w;return [x,(yT(x)+yB(x))/2]}),o.line,1))}}
 else{const half=o.up?1:.5;for(let i=0;i<n;i++){const a=x0+i*st,b=a+st,m=(a+b)/2;const H=yT(m)-yB(m);t.push(poly([[a+st*.04,yT(a)],[m,yT(m)],[b-st*.04,yT(b)],[m+(o.lean||0)*st,yT(m)-H*L]]))}if(!o.up)for(let i=0;i<n-1;i++){const a=x0+(i+.5)*st,b=a+st,m=(a+b)/2,H=yT(m)-yB(m);t.push(poly([[a+st*.1,yB(a)],[m,yB(m)],[b-st*.1,yB(b)],[m,yB(m)+H*L*.92]]))}}
 return {m:poly(P),t:u2(t)}}
// ---------- peças orgânicas
export const feather=(L,w,o={})=>{const n=o.n??9,bend=o.bend??.35,cup=o.cup??.25;const c=(v)=>[0,L*v*(1-.12*bend*v),bend*L*v*v];return [sheet((u,v)=>{const s=(u-.5)*2,p=c(v),W=w*(sin(PI*min(1,v*.93+.07)**.75)**.8)*(1-.12*(((v*n)%1)));return [s*W,p[1]-abs(s)*w*.35*(1-v*.3),p[2]-abs(s)**1.6*W*cup]},8,n*3,(u,v)=>.022*(1-abs(u-.5)*1.5)*(1-.5*v)+.004)]};
export const rib=(L,w,bend)=>Tube(Array.from({length:6},(_,i)=>{const v=i/5*.9;return [0,L*v*(1-.12*bend*v),bend*L*v*v,w*(1-v*.8)]}),2);
export const petal=(L,w,o={})=>{const cup=o.cup??.5,curl=o.curl??.3,tip=o.tip??0;return sheet((u,v)=>{const s=(u-.5)*2,W=w*(sin(PI*(v*.86+.09))**.7)*(1-tip*v**3),a=(o.a??0)+curl*v*v*2;let y=0,z=0;const N=8;for(let i=0;i<N;i++){const t=v*i/N,q=(o.a??.2)+curl*2.2*t*t*3;y+=cos(q)*L*v/N;z+=sin(q)*L*v/N}return [s*W,y-(1-cos(s*1.2))*W*.0,z-(-1)*cup*W*(s*s)*.5*-1+sin(s*5+v*6)*(o.wav??.01)]},10,12,(u,v)=>.016*(1-.6*abs(u-.5)*2)+.005)};
export const leaf=(L,w,o={})=>sheet((u,v)=>{const s=(u-.5)*2,W=w*sin(PI*min(1,v*.97+.03)**.7)**.9*(1-(o.saw?.13*((v*9)%1):0)),b=(o.bend??.5);return [s*W,L*v*(1-.15*b*v),b*L*v*v*.6+abs(s)*W*.38-(o.rib??.012)*exp(-((s/.12)**2))]},8,18,(u,v)=>.016*(1-abs(u-.5)*1.7)+.004);
export const crystal=(r,h,n=6,o={})=>lathe([[r*.62,0],[r,h*(o.b??.22)],[r*.86,h*(o.t??.68)],[r*.02,h]],n,{a:o.a||0,jit:(i,k)=>i&&i<3?1+.12*(hash(k*3.1+(o.seed||1)*7.7)-.5):1,sx:o.sx,sz:o.sz});
export const gem=(r,h=r*1.5,n=8)=>lathe([[.001,-h*.75],[r*.62,-h*.3],[r,h*.12],[r*.72,h*.42],[.001,h*.5]],n,{});
export const brill=(w,h,d,n=4)=>lathe([[.001,-h],[w,0],[.001,h]],n,{a:0,sz:d/w});
// gema facetada para frente (lapidação)
export const facet=(w,h,d=.05)=>{const o=[[0,h],[w,0],[0,-h],[-w,0]],i=o.map(p=>p.map(v=>v*.5));const P=[],I=[];o.forEach(p=>P.push(...p,0));i.forEach(p=>P.push(...p,d));o.forEach(p=>P.push(...p.map(v=>v*.9),-d*.5));for(let k=0;k<4;k++){const j=(k+1)%4;I.push(k,k+4,j+4,k,j+4,j);I.push(k,j,j+8,k,j+8,k+8)}I.push(4,7,6,4,6,5,8,9,10,8,10,11);return flat({pos:new Float32Array(P),idx:new Uint32Array(I)})};
export const horn=(pts,n=5)=>Tube(pts,n);
export const ringed=(f,axis,p,d)=>dis(f,(x,y,z)=>d*sin((axis==='y'?y:axis==='x'?x:z)*p),d);
export const chainLinks=(pts,r=.02,t=.007)=>{const s=spl(pts,8),o=[];let acc=0;for(let i=1,n=0;i<s.length;i++){const a=s[i-1],b=s[i];acc+=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(acc>r*1.55){acc=0;const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),n++%2?PI/2:0));const e=new T.Euler().setFromQuaternion(q);o.push(at(rot(sc3(rx(Tor(r*.72,t),PI/2),1,1.35,1),e.x,e.y,e.z),b[0],b[1],b[2]))}}return U(o)};
export const card2=(w,h)=>poly([[-w,-h],[w,-h],[w,h],[-w,h]],.012);
// ---------- chapéus
export function topHat(k,m,band,trim,o={}){const h=o.h??.5,r=o.r??.34,fl=o.fl??1.14,b=o.brim??.62,y=o.y??.3,ti=o.tilt??-.06;const P=f=>at(rot(f,o.tx??-.06,0,ti),o.x??0,y,o.z??-.02);
 const curl=o.curl??.22;let br=Rev(stroke([[r*.7,.0],[r*1.2,-.004],[b*.88,.012],[b,.045]],u=>.02+.008*sin(PI*u),4));br=mk((g=>(x,y,z)=>g(x,y-curl*x*x+z*z*curl*.35,z)*.9)(br),[br.b[0],-.12,br.b[2],br.b[3],.2+curl*b*b,br.b[5]]);
 let c=Loft([[0,r*1.02,r*.98],[h*.12,r*.97,r*.93],[h*.5,r*.98,r*.94],[h*.88,r*fl,r*fl*.96],[h,r*fl*1.02,r*fl*.98]],2,.05);c=SD(.03,c,at(E(r*fl*.86,.05,r*fl*.82),0,h+.012,0));if(o.crush)c=dis(c,(x,y,z)=>-.02*exp(-(((y-h*.55-x*.25)/.07)**2)),.03);
 k.H(P(SU(.03,br,c)),m,{h:.013});if(band)k.H(P(Skin3(c,reg((x,y,z)=>abs(y-.075)-.052),.014)),band,{h:.011});if(trim){k.H(P(Skin3(c,reg((x,y,z)=>min(abs(y-.022),abs(y-.13))-.008),.022)),trim,{h:.009});if(o.rim)k.H(P(mk((g=>(x,y,z)=>g(x,y-curl*x*x+z*z*curl*.35,z)*.9)(Rev(circ(.018,b,.046))),[-b-.05,-.12,-b-.05,b+.05,.3,b+.05])),trim,{h:.01})}return {P,c,h,r}}
// ---------- tronco de alfaiataria
export function torso(k,m,o={}){const w=o.w??1,d=o.d??1,wa=o.waist??1;k.ts=Loft([[.72,.255*wa,.2*d],[.84,.232*wa,.185*d],[.98,.275*w*wa,.212*d,.004],[1.16,.355*w,.255*d,.012],[1.31,.375*w,.25*d,.004],[1.41,.29*w,.205*d,-.01],[1.475,.19,.165,-.01]],o.n??2.25,.045);if(o.fx)k.ts=o.fx(k.ts);k.C(k.ts,m,{w:['hips','chest'],soft:.12,h:.0145});k.seg.hips=[[0,.6,0],[0,.88,0]];k.seg.chest=[[0,1.0,0],[0,1.4,0]];return k.ts}
export const V2=(w=.13,y0=1.0,y1=1.47)=>poly([[0,y0],[w,y1],[-w,y1]]);
export function shirtV(k,m,o={}){k.C(Dec(k.ts,V2(o.w??.15,o.y0??1.02,1.5),.006),m,{h:.011})}
export function lapels(k,m,trim,o={}){const w=o.w??1,y=o.y0??1.03;const L=m2(cpoly([[.012,y],[.13*w,1.16],[.235*w,1.265],[.262*w,1.315],[.2*w,1.318],[.255*w,1.372],[.2,1.45],[.115,1.475],[.085,1.36],[.045,1.18]],3));const g=(x,y)=>L(x,y);g.b=L.b;k.C(Dec(k.ts,L,.03),m,{h:.0105});if(trim)k.C(Dec(k.ts,d2(L,o2(L,-.014)),.04),trim,{h:.0085,err:.0014})}
export function belt(k,m,o={}){const y=o.y??.84;const f=Skin3(off(k.ts,o.o??.004),reg((x,y1,z)=>abs(y1-y)-(o.w??.036)),o.t??.022);k.W(f,m,{h:.011});if(o.buckle){const z=surf(k.ts,0,y)+.03;k.W(at(Ext(d2(poly([[-.07,-.055],[.07,-.055],[.07,.055],[-.07,.055]],.01),poly([[-.04,-.028],[.04,-.028],[.04,.028],[-.04,.028]],.004)),.016),0,y,z),o.buckle,{h:.0085});if(o.gem)k.W(put(facet(.03,.032,.03),0,y,z),o.gem)}}
export function buttons(k,m,l,r=.02){k.C(U(l.map(([x,y])=>at(rx(Cyl(r,.014,.01),PI/2),x,y,surf(k.ts,x,y)+.008))),m,{h:.0075})}
export function collar(k,m,o={}){const h=o.h??.17,r=o.r??.2,open=o.open??.5,fl=o.fl??1.3;k.C(sheet((u,v)=>{const a=lerp(open,2*PI-open,u),q=lerp(r,r*fl,v**1.2),p=(o.point??.35)*exp(-(((u<.5?u:1-u)/.1)**2));return [q*sin(a)*(1+.1*v),(o.y??1.43)+h*v*(1+p),q*cos(a)*.92-.02]},36,7,(u,v)=>.026),m,{...o.o});if(o.trim)k.C(Tube(Array.from({length:37},(_,i)=>{const u=i/36,a=lerp(open,2*PI-open,u),q=r*fl,p=(o.point??.35)*exp(-(((u<.5?u:1-u)/.1)**2));return [q*sin(a)*1.1,(o.y??1.43)+h*(1+p),q*cos(a)*.92-.02,.015]}),1),o.trim,{h:.0105})}
export function neck(k,m,glow,o={}){const r=o.r??.17;k.C(SD(.02,SU(.03,Loft([[1.4,r*1.25,r*1.15],[1.5,r*1.02,r*.95]],2,.03),Tor(r*.98,.026,0,1.51,0)),Loft([[1.44,r*.78,r*.72],[1.6,r*.8,r*.74]],2,.0)),m,{h:.012});if(glow)k.C(Cyl(r*.8,.012,.01,0,1.468,0),glow)}
// ombreira/dragona sobre o ombro esquerdo (espelhada)
export const shoulder=(k)=>k.J.armL;
export function epaulette(k,m,trim,o={}){const [x,y,z]=k.J.armL,r=o.r??.2;const f=at(rz(Loft([[-.02,r*1.02,r*.92],[.035,r*.98,r*.88],[.075,r*.7,r*.62],[.09,r*.3,r*.28]],2,.02),-.38),x+.04,y+.14,z);k.pair(f,m,'armL',{h:.012});if(trim){k.pair(at(rz(Tor(r*.97,.022,0,0,0),-.38),x+.04,y+.14,z),trim,'armL',{h:.011});if(o.fringe)k.pair(Array.from({length:11},(_,i)=>{const a=-.35+i/10*(PI+.7),p=[r*.97*sin(a),0,r*.9*cos(a)],c=cos(-.38),s=sin(-.38);const X=x+.04+p[0]*c,Y=y+.14+p[0]*s;return Cap([X,Y-.01,z+p[2]],[X+.02,Y-.1,z+p[2]*1.03],.02,.024)}),o.fringe===true?trim:o.fringe,'armL',{h:.0105})}}
export const LX=(k,x=0,y=0)=>[k.J.armL[0]+x,k.J.armL[1]+y,k.J.armL[2]];
// bastão torneado: perfil [[y,r],...]
export const turned=(p,n=2)=>Loft(p.map(q=>[q[0],q[1],q[1]]),n,.012);
export {star,ngon,Loft,Tube,lerp,surf,circ,poly,cpoly,stroke,u2,d2,i2,o2,t2,m2};
// ---------- olhos completos
export function eyes(k,o={}){const x=o.x??.18,y=o.y??.03,r=o.r??.1,on=o.on,t=o.t??.012;const P={x,y,on,one:o.one};if(o.white!==0)k.eye(o.shape||circ(r,0,0,o.sx??.9),o.wm||M.cer(o.white||'#fff8ea'),{...P,t});const ir=o.ir??.62;if(o.iris)k.eye(o.shape?i2(o.shape,circ(r*ir,(o.dx??0),(o.dy??0))):circ(r*ir,(o.dx??0),(o.dy??0)),o.im||M.glow(o.iris,.8),{...P,t:t+.007});k.eye(o.pupil2||(o.slit?lens(r*.17,r*.52,.8):circ(r*(o.pr??.36),(o.dx??0),(o.dy??0))),M.cer(o.pup||'#14101c'),{...P,t:t+.013});if(o.glint!==0)k.eye(circ(r*.15,(o.dx??0)-r*.18,(o.dy??0)+r*.22),M.glow('#ffffff',1),{...P,t:t+.018})}
// olho de herói de HQ: globo grande cortado por pálpebra, traço de nanquim em cima, íris com anel, brilho duplo
// lid=[altura no canto interno, altura no canto externo] em frações da altura do olho
export function olhoHQ(k,o={}){const x=o.x??.165,y=o.y??.05,w=o.w??.1,h=o.h??.105,[li,le]=o.lid||[.35,.75],on=o.on,B={x,y,on,one:o.one,a:o.a??0,t:.012},pt=o.t??0,ink=o.ink||M.matte('#1b1220'),dx=o.dx??-.012,dy=o.dy??-.004,r=o.r??h*.62;
 const n=o.n??2.5,g=[];for(let i=0;i<40;i++){const a=i/40*2*PI,c=cos(a),s=sin(a);g.push([w*Math.sign(c)*abs(c)**(2/n),h*(s<0?(o.baixo??.86):1)*Math.sign(s)*abs(s)**(2/n)])}const ov=poly(g),cv=o.cv??.18,L=u=>h*(lerp(li,le,(u+1)/2)+cv*(1-u*u));
 const pl=rng(9,i=>{const u=i/4-1;return [u*w*1.25,L(u*1.0)]}),ab=i2(ov,poly([...pl,[w*1.3,-h*1.4],[-w*1.3,-h*1.4]])),P=t=>({...B,t:t+pt});
 k.eye(o2(ab,o.fio??.009),ink,P(.012));k.eye(ab,o.wm||M.cer(o.white||'#fffaf0'),P(.02));
 if(o.iris!==0){k.eye(i2(circ(r,dx,dy),ab),o.anel||M.cer(o.escuro||'#2a1a3a'),P(.027));k.eye(i2(circ(r*.8,dx,dy),ab),o.im||M.glow(o.iris||'#6fd0ff',.55),P(.032));k.eye(i2(o.pup2?t2(o.pup2,dx,dy):circ(r*.42,dx,dy),ab),M.cer(o.pup||'#120c18'),P(.038));k.eye(i2(u2(circ(r*.27,dx-r*.32,dy+r*.36),circ(r*.12,dx+r*.36,dy-r*.34)),ab),M.glow('#ffffff',.9),P(.044))}
 if(o.palp)k.eye(i2(o2(ov,.012),poly([...pl.map(([a,b])=>[a,b+.004]),[w*1.3,h*1.5],[-w*1.3,h*1.5]])),o.palp,P(.032));
 const q=o.traco??.0145;k.eye(stroke(rng(7,i=>{const u=-1+i/6*(o.gato?1.8:1.96);return [u*w*1.03,min(L(u),h*(1-min(1,abs(u))**n)**(1/n)+.008)]}).concat(o.gato?[[w*1.03+o.gato*.75,min(h*le,h*.72)+o.gato*.55]]:[]),u=>q*(.45+.75*sin(PI*min(1,u*.75+.12)))*(o.gato&&u>.8?(1-u)*4+.2:1),3),ink,P(.047));
 if(o.cil)k.eye(u2(rng(o.cil,i=>{const u=.35+.65*i/max(1,o.cil-1),a=w*u,b=min(L(u),h);return stroke([[a,b],[a+.03+.02*u,b+.045-.012*i]],v=>.0085*(1.2-v),2)})),ink,P(.045))}
// sobrancelha em osso próprio: sobe e desce com a expressão
export function sobr(k,m,p,o={}){for(const s of o.so?[o.so]:['L','R']){const g=s==='L'?1:-1,q=(o.alt&&s==='R'?o.alt:p).map(a=>[a[0]*g,...a.slice(1)]),c=q[q.length>>1],J=k.J.head,b='brow'+s;if(!k.J[b])k.bone(b,[J[0]+c[0],J[1]+c[1],J[2]+c[2]],'head');k.add(Tube(q,4),m,b,{frame:'head',h:.0095,err:.0012,...o.o})}}
// nariz de HQ: ponte fina, ponta curta em cunha
export const nariz=(w=.05,z=.36,o={})=>SU(o.k??.03,Tube([[0,o.y0??.07,z-.05,.022],[0,-.01,z-.005,w*.55],[0,o.y??-.055,z+(o.p??.035),w*.72]],3),mir(E(w*.5,w*.42,w*.55,w*.62,(o.y??-.055)-.012,z)));
export function brow(k,m,p,o={}){k.H(mir(Tube(p,4)),m,{h:.01,...o})}
export function head(k,f,m,o){k.hd=f;k.H(f,m,{h:.0125,...o});return f}
// escava uma forma 2D na superfície frontal
export const carve=(f,g,d=.03,o={})=>{const b=g.b;return mk((x,y,z)=>z<0?1:max(g(x,y)-(o.g??.008),-(f(x,y,z)+d)),[b[0]-.02,b[1]-.02,0,b[2]+.02,b[3]+.02,1])};
// ---------- saias, túnicas
export function skirt(k,m,o={}){const y0=o.y0??.86,y1=o.y1??.5,r0=o.r0??.235,r1=o.r1??.38,n=o.n??9,a=o.a??.02,z=o.z??.86;if(!k.nl)k.skirted=1;const f=(e=0)=>(u,v)=>{const t=u*2*PI,q=lerp(max(r0,k.nl?0:.262),r1,v**(o.e??(k.nl?.8:.6)))+a*v*sin(t*n)+e,h=o.hem?o.hem(t,v):0;return [q*sin(t),lerp(y0,y1,v)+h*v**3,q*cos(t)*z]};const w=k.nl?['hips']:['hips','legL','legR'];if(!k.nl)for(const s of ['L','R'])k.seg['leg'+s]=[k.J['leg'+s],k.J['shin'+s]];k.seg.hips=[[0,.65,0],[0,1,0]];const sh=sheet(f(),o.nu??64,12,o.th??.022);k.W(sh,m,{w,soft:o.soft??.28});if(o.lin)k.W(sheet((u,v)=>f(-.014)(u,lerp(.02,.985,v)),o.nu??64,8,.008),o.lin,{w,soft:.28});if(o.trim)k.W(Tube(Array.from({length:65},(_,i)=>[...f()(i/64,.985),o.tr??.015]),1),o.trim,{w,soft:.28,h:.0115});return f()}
// placas sobrepostas de ombro (esq. espelhada)
export function pauldron(k,mats,o={}){const n=o.n??3,r=o.r??.2,a=o.a??1.25,g=o.g??.075,[x,y,z]=k.J.armL;for(let i=n-1;i>=0;i--){const R=r+.022*(n-1-i)*(o.inv?-1:1),f=(u,v)=>{const s=lerp(-a,a,u),c=lerp(-.35,o.v??1.0,v);const Y=cos(c)*R*.95,q=sin(c)*R+.07;return [x-.02+q*cos(s)*1.05+i*.028,y+.02+Y-i*g+(o.up?o.up*cos(s*1.4)*v**2:0)+(o.pt?-o.pt*exp(-((s/.35)**2))*v**3:0),z+ (q*sin(s)*1.05)]};k.pair(sheet(f,20,9,o.th??.03),mats[i%mats.length],'armL');if(o.trim)k.pair(Tube(Array.from({length:21},(_,j)=>[...f(j/20,.985),.013]),1),o.trim,'armL',{h:.0105})}}
// ---------- caudas, tentáculos, asas
export function tail(k,name,pts,m,o={}){const P=pts.map(p=>p.slice(0,3)),c=k.chain(name,P,o.par||'hips',{k:o.k??55,c:o.c??6,amp:o.amp??.2,sp:o.sp??1,ax:o.ax??'z',ph:o.ph??0,g:o.g??0});let f=Tube(pts,5);if(o.fx)f=o.fx(f);k.add(f,m,c[0],{world:1,w:[o.par||'hips',...c],soft:o.soft??.12,h:o.h??.013,err:o.err??.0019});return {c,f}}
export function wings(k,o={}){const P=o.pts||[[.14,1.3,-.24],[.5,1.58,-.36],[.95,1.72,-.42],[1.35,1.6,-.46]];for(const s of ['L','R']){const sg=s==='L'?1:-1;k.chain('wing'+s,P.map(p=>[p[0]*sg,p[1],p[2]]),'chest',{kind:'wing',amp:o.amp??.12,sp:o.sp??.5,ax:o.ax??'y',g:o.g??.35})}return P}
export const alongP=(P,t)=>{const n=P.length-1,i=min(n-1,floor(t*n)),f=t*n-i;return P[i].map((v,k)=>lerp(v,P[i+1][k],f))};const {floor}=Math;
// sem índice de osso, a peça é pesada ao longo de toda a cadeia da asa
export function wingAdd(k,g,m,i,o={}){if(i&&typeof i==='object'){o=i;i=undefined}if(i===undefined){const w=[0,1,2,3,4].map(j=>'wingL'+j).filter(b=>k.seg[b]);k.pair(g,m,w[0],{world:1,w,soft:.16,...o})}else k.pair(g,m,'wingL'+i,{world:1,...o})}
export {meshSDF};
export {Q,Char,M,T,join,xf,sheet,lathe,flat};
// ---------- flores, engrenagens, notas
export const rose=(R,o={})=>{const n=o.n??15,l=[];for(let i=0;i<n;i++){const t=i/(n-1),a=i*2.4,r=R*(.1+.32*t),L=R*(.62+.5*t),W=R*(.34+.34*t);l.push(xf(petal(L,W,{a:.02+t*.55*(o.open??1),curl:.12+.4*t*(o.open??1),cup:.9-.4*t,wav:.012*R/.2}),mx(0,0,0,0,a,0).multiply(mx(0,-R*.35*t*.4,r*.55))))}return l};
// aba de chapéu: superfície contínua com borda enrolada; w(x,z,r,a)=altura, R(a)=raio externo
export const aba=(w,R,r0=.28,o={})=>{const Rf=typeof R==='function'?R:()=>R,t=o.t??.034,e=o.e??.022,P=(a,r)=>{const x=r*sin(a)*(o.sx??1),z=r*cos(a)*(o.sz??1)+(o.dz??0);return [x,w(x,z,r,a),z]};const n=o.n??88;const f=(u,v)=>{const a=PI+u*2*PI;return P(a,lerp(r0,Rf(a),v))};return {f:sheet(f,n,9,t),b:tuboF(Array.from({length:n},(_,i)=>f(i/n,1)),e)}};
// tubo fechado em malha direta (bordas e vivos lisos)
export const tuboF=(p,r,m=9)=>{const n=p.length,P=[],N=[],I=[],V=T.Vector3,q=p.map(v=>new V(...v)),up=new V(0,1,0);for(let i=0;i<n;i++){const t=q[(i+1)%n].clone().sub(q[(i+n-1)%n]).normalize(),s=new V().crossVectors(up,t).normalize(),u=new V().crossVectors(t,s);for(let j=0;j<m;j++){const a=j/m*2*PI,d=s.clone().multiplyScalar(cos(a)).addScaledVector(u,sin(a));N.push(d.x,d.y,d.z);P.push(q[i].x+d.x*r,q[i].y+d.y*r,q[i].z+d.z*r)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m,c=((i+1)%n)*m+j,d=((i+1)%n)*m+(j+1)%m;I.push(a,b,d,a,d,c)}return {pos:new Float32Array(P),nor:new Float32Array(N),idx:new Uint32Array(I)}};
export const flower=(R,n,o={})=>Array.from({length:n},(_,i)=>xf(petal(R,o.w??R*2.6/n,{a:o.a??1.0,curl:o.curl??.12,cup:o.cup??.5,tip:o.tip??0}),mx(0,0,0,0,i/n*2*PI+(o.off||0),0).multiply(mx(0,0,R*.08))));
export const note2=(s)=>u2(t2(circ(.26*s,0,0,1.35),-.32*s,-.62*s,.35),poly([[-.06*s,-.55*s],[.06*s,-.55*s],[.06*s,.75*s],[-.06*s,.75*s]]),cpoly([[-.06*s,.78*s],[.12*s,.5*s],[.42*s,.3*s],[.5*s,-.05*s],[.34*s,.12*s],[.06*s,.3*s]],4));
export const cloverTrim=0;
// dedos de fio
export const thread=(pts,r)=>Tube(pts.map(p=>[...p,r]),4);
// bigode
export const stache=(k,m,o={})=>{const x=o.w??.3,y=o.y??-.13,c=o.c??.12,r=o.r??.05,h=o.on||k.hd;const Z=(a,b)=>surf(h,a,b)+.012;k.H(mir(Tube([[.012,y,Z(.012,y),r*.7],[x*.4,y-.03,Z(x*.4,y-.03),r],[x*.8,y-.01,Z(x*.8,y-.01),r*.7],[x*1.08,y+c*.6,Z(min(x*1.08,.36),y+c*.6),r*.38],[x*.98,y+c*1.1,Z(min(x*.98,.36),y+c)+.02,r*.12]],5)),m,{h:.0095,...(o.o||{})})};
// membro de madeira torneada com juntas
export function limbs(k,m,mj,o={}){const s=k.J,r=o.r??.115;k.sleeve(m,{folds:0,r:[r*1.2,r*.86,r*.86,r*.8],fx:(f,S,{e})=>SD(.02,f,at(E(.17,.055,.17),...e.toArray()))});k.pair(S(r*1.02,...s.foreL),mj,'foreL');if(!k.nl){k.legs(m,{folds:0,r:[r*1.25,r*1.1,r*.95,r*.85],pelvis:o.pelvis??1,fx:(f,S)=>SD(.02,f,at(E(.2,.05,.2),...s['shin'+S]))});k.pair(S(r*1.1,...s.shinL),mj,'shinL')}}
// ---------- criaturas
export const suckers=(pts,o={})=>{const s=spl(pts,6),n=o.n??7,l=[];for(let i=0;i<n;i++){const t=lerp(o.a??.15,o.b??.92,i/(n-1)),p=s[Math.round(t*(s.length-1))],r=p[3],d=o.d||[0,0,1];l.push(at(S(max(.008,r*.34)),p[0]+d[0]*r*.93,p[1]+d[1]*r*.93,p[2]+d[2]*r*.93))}return l};
export const armFin=(k,m,o={})=>{const a=k.J.foreL,b=k.J.handL;k.pair(sheet((u,v)=>{const t=lerp(-.1,.8,u),H=(o.h??.18)*sin(PI*clamp(u*.88+.06))*(1-(o.saw??.3)*abs(sin(u*PI*(o.n??3))))*v;return [lerp(a[0],b[0],t)+.07+H*.8,lerp(a[1],b[1],t)+.05+H*.35,lerp(a[2],b[2],t)-.07-H*.7]},18,6,.016),m,'foreL')};
// orelha/chifre achatado
export const ear=(pts,f=.45,o={})=>{const g=Tube(pts,5),c=pts[0];return sc3at(g,1,1,f,c)};
export const sc3at=(g,a,b,c,p)=>at(sc3(at(g,-p[0],-p[1],-p[2]),a,b,c),...p);
// cauda felpuda com ponta de outra cor
export const brushTail=(k,name,pts,m,mt,o={})=>{const r=tail(k,name,pts,m,{...o,fx:f=>dis(f,(x,y,z)=>.012*sin(atan2(x,z)*6+y*22),.014)});k.add(Skin3(r.f,o.tip,.004),mt,name+'0',{world:1,w:[o.par||'hips',...r.c],soft:.12,h:.012});return r};
export const cloud=(s,seed=1,n=7)=>SU(.05*s,...Array.from({length:n},(_,i)=>{const a=i/n*2*PI+seed,r=.2*s*(.6+.4*hash(i+seed));return S(.11*s*(.8+.5*hash(i*3+seed)),r*cos(a)*1.25,r*sin(a)*.6,.05*s*(hash(i*7+seed)-.5))}),E(.24*s,.15*s,.12*s));

// rocha: interseção de planos quase aleatórios (quinas intencionais)
export const rock=(a,b,c,seed=1,n=18,o={})=>{const N=[];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,t=i*2.39996+seed,r=sqrt(1-y*y),q=o.j??.16;const v=[r*cos(t)+q*(hash(i+seed*7)-.5),y+q*(hash(i*3+seed)-.5),r*sin(t)+q*(hash(i*5+seed)-.5)],l=hypot(...v);const u=v.map(z=>z/l);N.push([...u,hypot(u[0]*a,u[1]*b,u[2]*c)*(.84+.1*hash(i*11+seed))])}return mk((x,y,z)=>{let d=-9;for(const v of N)d=max(d,x*v[0]+y*v[1]+z*v[2]-v[3]);return d},[-a*1.25,-b*1.25,-c*1.25,a*1.25,b*1.25,c*1.25])};
// malha direta a partir de quadriláteros planos
export const quads=(Q4)=>{const P=[],I=[];for(const q of Q4){const b=P.length/3;for(const v of q)P.push(...v);I.push(b,b+1,b+2,b,b+2,b+3)}return flat({pos:new Float32Array(P),idx:new Uint32Array(I)})};
export const mirrorBall=(R,rows=11,g=.93,o={})=>{const L=[],y0=o.y0??-1.2,y1=o.y1??1.2;for(let j=0;j<rows;j++){const a0=lerp(y0,y1,(j+.5-g/2)/rows)*1.25,a1=lerp(y0,y1,(j+.5+g/2)/rows)*1.25,am=(a0+a1)/2,n=max(5,Math.round(2*PI*cos(am)/(2.5*(y1-y0)/2/rows)));for(let i=0;i<n;i++){const t0=(i+.5-g/2)/n*2*PI,t1=(i+.5+g/2)/n*2*PI;if(o.skip&&o.skip(am,(t0+t1)/2))continue;const p=(a,t)=>[R*cos(a)*sin(t)*(o.sx??1),R*sin(a)*(o.sy??1),R*cos(a)*cos(t)*(o.sz??1)];const jt=.012*(hash(i*7+j*13)-.5);L.push([p(a0,t0),p(a0+jt,t1),p(a1,t1),p(a1-jt,t0)])}}return quads(L)};
export const plate=(g,h=.02,r=.008,o={})=>meshSDF(Ext(g,h,r),{h:.01,err:.001,...o});
// casco convexo de poucos pontos (dobras de papel e prismas)
export const hull=(P)=>{const n=P.length,F=[];const c=[0,1,2].map(k=>P.reduce((s,p)=>s+p[k],0)/n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){const a=P[i],b=P[j],d=P[k];const u=[0,1,2].map(q=>b[q]-a[q]),v=[0,1,2].map(q=>d[q]-a[q]);const N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],L=hypot(...N);if(L<1e-9)continue;let p=0,m=0,ok=1;for(let q=0;q<n;q++){if(q===i||q===j||q===k)continue;const s=(N[0]*(P[q][0]-a[0])+N[1]*(P[q][1]-a[1])+N[2]*(P[q][2]-a[2]))/L;if(s>1e-5)p=1;else if(s<-1e-5)m=1;else if(q<k)ok=ok;if(p&&m){ok=0;break}}if(!ok||(p&&m))continue;F.push(p?[i,k,j]:[i,j,k])}const pos=new Float32Array(P.flat());return flat({pos,idx:new Uint32Array(F.flat())})};
export const mirP=(P)=>P.flatMap(p=>Math.abs(p[0])<1e-6?[p]:[p,[-p[0],p[1],p[2]]]);
// folha dobrada: triângulos com espessura
export const fold=(P,T3,th=.012)=>{const out=[];for(const [i,j,k] of T3){const a=P[i],b=P[j],c=P[k];const u=[0,1,2].map(q=>b[q]-a[q]),v=[0,1,2].map(q=>c[q]-a[q]);let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const L=hypot(...N)||1;N=N.map(x=>x/L*th/2);out.push(hull([a,b,c].flatMap(p=>[p.map((x,q)=>x+N[q]),p.map((x,q)=>x-N[q])])))}return join(out)};
// voxels: mapa de camadas frontais -> por cor, só faces expostas
export const vox=(cells,s,o=[0,0,0])=>{const K=(x,y,z)=>x+','+y+','+z,H=new Map(cells.map(c=>[K(c[0],c[1],c[2]),c[3]])),by={};const D=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];const g=.5;for(const [x,y,z,c] of cells){for(const d of D){if(H.has(K(x+d[0],y+d[1],z+d[2])))continue;const a=d.findIndex(v=>v),b=(a+1)%3,e=(a+2)%3,sg=d[a];const q=[[-g,-g],[g,-g],[g,g],[-g,g]].map(([m,n])=>{const p=[x,y,z];p[a]+=sg*g;p[b]+=m;p[e]+=n;return p.map((v,i)=>v*s+o[i])});if(sg<0)q.reverse();(by[c]||=[]).push(q)}}const r={};for(const c in by)r[c]=quads(by[c]);return r};
export const voxBox=(x0,x1,y0,y1,z0,z1,c,f)=>{const L=[];for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++){const k=f?f(x,y,z):c;if(k)L.push([x,y,z,k])}return L};
export const addVox=(k,cells,s,o,mats,b,opt)=>{const r=vox(cells,s,o);for(const c in r)k.add(r[c],mats[c],b,opt)};
// mãos em blocos (pixel, papel, prisma): geo(w,h,d,x,y,z) devolve malha já posicionada
export const blockHands=(k,m,m2,geo)=>{const s=k.hs||1,g=(w,h,d,x,y,z)=>geo(w*s,h*s,d*s,x*s,y*s,z*s),fl=(b,f)=>({flat:1,frame:f||b});k.add([g(.125,.1,.06,0,.1,0),...[-.09,0,.09].flatMap(x=>[g(.041,.035,.075,x,.24,.05),g(.041,.085,.035,x,.16,.155),g(.041,.035,.06,x,.06,.11)])],m,'handL',{flat:1});k.add([g(.045,.045,.09,-.15,.1,.1),g(.09,.04,.035,-.07,.13,.215)],m2,'handL',{flat:1});k.add([g(.13,.1,.06,0,.1,0)],m,'handR',{flat:1});const M4=k.F.handR,X=p=>new T.Vector3(...p).multiplyScalar(s).applyMatrix4(M4);[-.09,0,.09].forEach((x,i)=>{const n='R'+(i+1),p0=X([x,.2,0]),p1=X([x,.31,0]);k.bone(n+'a',p0.toArray(),'handR',{rot:M4.clone().setPosition(p0)});k.bone(n+'b',p1.toArray(),n+'a',{rot:M4.clone().setPosition(p1)});k.add(g(.039,.06,.04,x,.255,.02),m,n+'a',fl(n,'handR'));k.add(g(.036,.055,.036,x,.365,.03),m2,n+'b',fl(n,'handR'))});k.add([g(.05,.045,.045,.165,.08,.02),g(.038,.065,.038,.2,.17,.03)],m2,'handR',{flat:1})};
