// Anatomia própria: membros por perfil, peças rígidas sobre um corpo escuro, mãos articuladas e placas curvas. Cada skin define as suas medidas; nada aqui fixa proporção.
import * as P from './pecas.mjs';export * from './pecas.mjs';const {Q,M,T,local,rng,toca,olha,surf,sheet}=P;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,SI,at,rot,rx,ry,rz,sc,sc3,mir,flipX,off,Tube,Loft,Ext,Skin3,Dec,reg,mk,lerp,cpoly,stroke,u2,t2}=Q;const {PI,sin,cos,hypot,max,min,abs,sqrt,atan2}=Math;
export const LADO={L:1,R:-1},dist=(a,b)=>hypot(...a.map((v,i)=>v-b[i]));
// esqueleto pelas medidas da referência: só para esculpir. k.traco leva tudo para o corpo compacto do jogo
export const medidas=(k,J,o={})=>{Object.assign(k.J,J);k.hs=o.hs??.9;k.footY=o.footY??.2;const h=k.J.hips[1],c=k.J.chest[1];k.seg.hips=[[0,h-.16,0],[0,h+.1,0]];k.seg.chest=[[0,c,0],[0,c+.5,0]]};
// membro anatômico entre duas juntas. perfil: [t, meia largura, meia profundidade, desvio lateral, desvio frontal]
export const membro=(a,b,sg,pr,n=2,cap=.03,m=.4)=>{const l=dist(a,b),f=Loft(pr.map(([t,x,z,ox,oz])=>[t*l,x,z,oz||0,ox||0]),n,cap);return local(a,b,sg,(x,t,fr)=>f(x,t*l,fr),m)};
// decalque na frente ou em volta de um membro: g(x lateral, y ao longo em unidades, a partir da junta de cima)
export const tira=(f,a,b,sg,g,t=.01,o={})=>Skin3(f,local(a,b,sg,(x,u,fr,l)=>o.frente&&fr<0?.2:o.costas&&fr>0?.2:g(x,u*l,fr),.4),t,.03);
// corpo escuro por baixo das peças: cotovelos, joelhos, cintura e pescoço sempre cobertos
export const nucleo=(k,m,o={})=>{const J=k.J;for(const s of ['L','R']){if(!k.done)k.fin();const a=J['arm'+s],e=J['fore'+s],h=J['hand'+s];if(o.br!==0){const r=o.br??.07,q=o.bp??r*.86;k.seg['arm'+s]=[a,e];k.seg['fore'+s]=[e,h];k['sl'+s]=Tube([[...a,r*1.2],[...P.meio(a,e,.5),r],[...e,r*1.02],[...P.meio(e,h,.5),q],[...h,q*.95]],4);k.add(k['sl'+s],m,'arm'+s,{w:['arm'+s,'fore'+s],soft:.1,h:.0125})}
  if(o.pr!==0&&!k.nl){const l=J['leg'+s],i=J['shin'+s],f=J['foot'+s],r=o.pr??.1,q=o.pp??r*.8;k.seg['leg'+s]=[l,i];k.seg['shin'+s]=[i,f];k['lg'+s]=Tube([[l[0]*.85,l[1]+.05,l[2],r*1.15],[...P.meio(l,i,.5),r*1.05],[...i,r],[...P.meio(i,f,.5),q],[f[0],f[1]+.03,f[2],q]],4);k.add(k['lg'+s],m,'leg'+s,{w:['leg'+s,'shin'+s],soft:.1,h:.0135})}}};
// peça nos dois lados: fn(s,sg,a,b) devolve o volume no espaço do modelo
export const par=(k,osso,m,fn,o={})=>{if(!k.done)k.fin();const nx={arm:'fore',fore:'hand',leg:'shin',shin:'foot'}[osso];for(const s of ['L','R']){const f=fn(s,LADO[s],k.J[osso+s],k.J[nx+s]);if(f)k.add(f,m,osso+s,{world:1,...o})}};
// linha escura de desenho, rente à superfície
export const risco=(f,g,w=.006,t=.0035,z=1)=>Dec(f,g.b?g:stroke(g,w,4),t,z,.02);
// mão articulada: palma, dorso e falanges separadas por juntas escuras; polegar em +X na direita
export const maoSeg=(k,s,m,j,o={})=>{if(!k.done)k.fin();const h=o.s??k.hs,sg=s==='R'?1:-1,b='hand'+s,F=k.F[b],n=o.n??4,fl=f=>{f=Array.isArray(f)?U(f):f;return sc(sg<0?flipX(f):f,h)},X=p=>new T.Vector3(p[0]*sg*h,p[1]*h,p[2]*h).applyMatrix4(F).toArray();
 const xs=o.xs||(n===4?[.097,.034,-.03,-.09]:n===3?[.085,0,-.085]:[.06,-.06]),cm=o.cm||(n===4?[.93,1.06,1,.83]:n===3?[.95,1.06,.9]:[1,.95]),r=o.r??.034,cu=o.curl??1,L=o.len??1,sp=o.splay??1,W=o.w??1,hh=o.h??.0092,pt=o.pt??.74;
 const add=(f,mt,bn)=>k.add(fl(f),mt,bn,{frame:b,h:hh});k.seg[b]=[k.J[b],X([0,.14,0])];
 if(o.palma!==0){const pl=SU(.03,Loft([[-.03,.062*W,.046],[.05,.09*W,.05],[.12,.116*W,.05],[.165,.114*W,.04]],2.6,.02),at(rot(E(.042,.07,.04),0,0,-.5),.072*W,.055,.028));add(o.fxp?o.fxp(pl):pl,o.mp||m,b);add(Cap([0,-.06,0],[0,.02,0],.056,.062),j,b)}
 const d=(a,c)=>[-sin(a)*cos(c),cos(a)*cos(c),sin(c)],pas=(p,v,l)=>p.map((q,i)=>q+v[i]*l),fal=(p,q,r0,r1,ab=.1)=>Tube([[...P.meio(p,q,ab),r0*.9],[...P.meio(p,q,.3),r0*1.02],[...P.meio(p,q,.72),r1*1.03],[...P.meio(p,q,1-ab),r1*.92]],2);
 xs.forEach((x0,i)=>{const x=x0*W,a=-x*2.3*sp,K=L*cm[i],g=r*(o.gr?.[i]??1),c1=.16*cu,c2=.62*cu,c3=1.0*cu,p0=[x,.158-abs(x)*.14,-.004],p1=pas(p0,d(a,c1),.105*K),p2=pas(p1,d(a,c2),.078*K),p3=pas(p2,d(a,c3),.056*K),nm=s+(i+1);
  k.bone(nm+'a',X(p0),b,{rot:F.clone().setPosition(...X(p0))});k.bone(nm+'b',X(p1),nm+'a',{rot:F.clone().setPosition(...X(p1))});
  add(fal(p0,p1,g,g*.95),m,nm+'a');add([S(g*.86,...p0)],j,b);add([S(g*.86,...p1)],j,nm+'a');add([S(g*.78,...p2)],j,nm+'b');add(SU(.004,fal(p1,p2,g*.96,g*.9),Tube([[...P.meio(p2,p3,.16),g*.88],[...P.meio(p2,p3,.6),g*.88],[...p3,g*pt]],2)),m,nm+'b');
  if(o.unha){const v=d(a,c3),nn=[v[0]*-sin(c3),-sin(c3)*cos(a),cos(c3)].map(q=>-q);add(Q.off(SI(.006,Tube([[...pas(p3,v,-.03),g*pt*.92],[...pas(p3,v,.02),g*pt*.86]],1),reg((x,y,z)=>.0-((x-p3[0])*nn[0]+(y-p3[1])*nn[1]+(z-p3[2])*nn[2]))),.007),o.unha,nm+'b')}
  if(o.garra)add(Tube([[...p3.map((v,q)=>v-d(a,c3)[q]*.02),g*.72],[...pas(p3,d(a,c3+.35),.04*(o.gl??1)),g*.5],[...pas(p3,d(a,c3+.7),.085*(o.gl??1)),.004]],3),o.garra,nm+'b')});
 {const tw=(o.tw??1)*W,t0=[.082*tw,.045,.022],t1=[.158*tw,.1,.05],t2=[.196*tw,.172,.085],nm=s+'T',g=r*1.14;k.bone(nm+'a',X(t0),b,{rot:F.clone().setPosition(...X(t0))});add([S(g*.9,...t0),S(g*.84,...t1)],j,nm+'a');if(o.unha)add(Q.off(SI(.006,Tube([[...P.meio(t1,t2,.74),g*pt*.92],[t2[0]+.006,t2[1]+.016,t2[2]+.008,g*pt*.86]],1),reg((x,y,z)=>z-t2[2]-(y-t2[1])*.45)),.007),o.unha,nm+'a');add([fal(t0,t1,g*1.06,g),Tube([[...P.meio(t1,t2,.14),g*.94],[...P.meio(t1,t2,.6),g*.94],[...t2,g*pt]],2)],m,nm+'a');if(o.garra)add(Tube([[...t2,g*.66],[t2[0]+.02,t2[1]+.045,t2[2]+.03,g*.42],[t2[0]+.03,t2[1]+.08,t2[2]+.075,.004]],3),o.garra,nm+'a')}};
// gola ou aba por arco: raio R(v,a), altura Y(v,a); a em radianos a partir da frente
export const aba=(a0,a1,fn,th=.03,nu=40,nv=8)=>sheet((u,v)=>fn(lerp(a0,a1,u),v),nu,nv,th);
// calçado de bico: cano, peito do pé e sola
export const calcado=(k,m,ms,o={})=>{const w=o.w??.1,l=o.l??.34,h=o.h??.1,t=o.tr??.1,f=SU(.06,Loft([[-.13,w*.95,t*1.05,-.01],[0,w*.86,t*.95,-.012],[h,w*.9,t*.98,-.015]],2.2,.03),Tube([[0,-.07,.02,w*.88],[0,-.085,l*.5,w*.92],[0,-.1,l*.82,w*(o.bico??.66)]],3),E(w*.9,.07,.08,0,-.09,-.05)),g=Q.I(f,Q.Pl(0,-1,0,.138));k.bt=g;k.pair(o.fx?o.fx(g):g,m,'footL',{h:.0115});if(ms)k.pair(SI(.008,off(f,.008),reg((x,y,z)=>abs(y+.145)-.022)),ms,'footL',{h:.0115});return g};
// emissor de som: aro grosso de borracha e lente convexa em degraus, do azul fundo ao miolo claro. a,b = raios; g = giro em torno da normal
export const emissor=(k,add,p,n,a,b,m,o={})=>{const e=o.e??.045,q=f=>olha(ry(sc3(f,a,1,b),o.g??0),p,n),r=min(a,b);add(olha(ry(SD(.006,SU(.01,sc3(Cyl(1,e*.5,.008),a,1,b),at(elip(a*.9,b*.9,r*.16),0,e*.42,0)),at(E(a*.84,e*.9,b*.84),0,e*.95,0)),o.g??0),p,n),m.aro,{h:o.h??.0092});
 (o.an??[.84,.69,.54,.39,.22]).forEach((u,i)=>add(olha(ry(at(sc3(Cyl(1,.011,.004),a*u,1,b*u),0,e*.30+i*.0065,0),o.g??0),p,n),m.luz[min(i,m.luz.length-1)],{h:.0085,err:.0012}))};
// anel elíptico deitado em Y
export const elip=(a,b,r)=>mk((x,y,z)=>{const t=atan2(z/b,x/a);let c=a*cos(t),s=b*sin(t);return hypot(x-c,z-s,y)*.96-r},[-a-r,-r,-b-r,a+r,r,b+r]);
// fole: tubo com anéis
export const fole=(f,fr=70,d=.008,eixo=[0,1,0])=>mk((x,y,z)=>f(x,y,z)-d*sin((x*eixo[0]+y*eixo[1]+z*eixo[2])*fr),f.b);
// feixe de raízes: fios torcidos em volta de um caminho. pts [x,y,z,raio do feixe], fios n, torção tw, grossura gr
export const feixe=(pts,o={})=>{const n=o.n??5,tw=o.tw??1.4,N=o.N??9,s=Q.spl(pts,4),L=[];const at_=u=>{const q=u*(s.length-1),i=min(s.length-2,Math.floor(q)),f=q-i;return s[i].map((v,j)=>lerp(v,s[i+1][j],f))};
 for(let j=0;j<n;j++){const w=[];for(let i=0;i<N;i++){const u=i/(N-1),p=at_(u),q=at_(min(1,u+.02)),p0=at_(max(0,u-.02)),d=new T.Vector3(q[0]-p0[0],q[1]-p0[1],q[2]-p0[2]).normalize(),e=new T.Vector3(0,0,1).addScaledVector(d,-d.z).normalize(),c=new T.Vector3().crossVectors(d,e),a=j/n*2*PI+u*tw+(o.ph??0),R=p[3]*.56,g=p[3]*(o.gr??.56)*(.88+.24*Q.hash(j*7+(o.sd??0)));w.push([p[0]+(e.x*cos(a)+c.x*sin(a))*R,p[1]+(e.y*cos(a)+c.y*sin(a))*R,p[2]+(e.z*cos(a)+c.z*sin(a))*R,g])}L.push(Tube(w,2))}return SU(o.k??.016,Tube(pts.map(p=>[p[0],p[1],p[2],p[3]*(o.nuc??.8)]),3),...L)};
// lasca: galho curvo que nasce grosso e termina em ponta; quina leve por achatamento
export const galho=(pts,n=5)=>Tube(pts,n);

// pata: tornozelo cheio, dedos separados e unhas grossas na frente
export const pata=(k,m,un,o={})=>{const w=o.w??.17,l=o.l??.2,n=o.n??3,h=o.h??.1,base=-(k.J.footL[1]),ds=[],us=[];for(let i=0;i<n;i++){const q=n===1?0:(i/(n-1)-.5)*2,x=q*w*.68,z=l*(1-.22*q*q),r=w*(o.g??1.18)/n;ds.push(Tube([[x*.6,base+r*1.15,z*.35,r*1.05],[x,base+r*1.05,z*.8,r*1.08],[x*1.06,base+r*.9,z,r*.98]],2));us.push(SI(.006,Q.off(E(r*.82,r*.86,r*.9,x*1.08,base+r*.8,z+r*.52),.004),reg((a,b,c)=>z+r*.42-c+.25*(b-base-r))))}
 const f=SU(o.k??.03,Loft([[base+.01,w*.95,l*.78,.0],[base+.1,w*.92,l*.72,-.01],[h*.3,w*.74,w*.8,-.02],[h,w*.78,w*.8,-.02]],2.2,.04),...ds),g=SI(.01,f,reg((x,y,z)=>base+.004-y));k.bt=g;k.pair(o.fx?o.fx(g):g,m,'footL',{h:.0125});k.pair(us.map(q=>SI(.006,q,reg((x,y,z)=>base-y))),un,'footL',{h:.009});return g};
// calombos curvos de couro: [p, direção, largura, altura]
export const crista=(f,o,d,L,w,al,g=0)=>{const p=toca(f,o,d,1.2),n=new T.Vector3(...d).normalize(),u=new T.Vector3(cos(g),sin(g),0);u.addScaledVector(n,-u.dot(n)).normalize();const at_=(q,e)=>p.map((v,i)=>v+u.getComponent(i)*q+n.getComponent(i)*e);return Tube([[...at_(-L,-w*.9),w*.2],[...at_(-L*.5,al*.5-w*.7),w*.8],[...at_(0,al-w*.7),w],[...at_(L*.5,al*.5-w*.7),w*.8],[...at_(L,-w*.9),w*.2]],3)};

// bloco de quina cortada, bloco afunilado entre duas juntas, pirâmide sextavada (espinho) e talha: poliedro que envolve um volume
export const cub=(a,b,c,q=.03,x=0,y=0,z=0)=>mk((X,Y,Z)=>{const u=abs(X-x)-a,v=abs(Y-y)-b,w=abs(Z-z)-c;return max(u,v,w,(u+v+q)*.7071,(u+w+q)*.7071,(v+w+q)*.7071,(u+v+w+1.75*q)*.577)},[x-a,y-b,z-c,x+a,y+b,z+c]);
export const bloco=(a,b,sg,[t0,x0,z0,ox0=0,oz0=0],[t1,x1,z1,ox1=0,oz1=0],q=.04,m=.6)=>local(a,b,sg,(x,t,f,l)=>{const s=Q.clamp((t-t0)/(t1-t0)),u=abs(x-lerp(ox0,ox1,s))-lerp(x0,x1,s),w=abs(f-lerp(oz0,oz1,s))-lerp(z0,z1,s),v=(abs(t-(t0+t1)/2)-(t1-t0)/2)*l;return max(u,v,w,(u+v+q)*.7071,(u+w+q)*.7071,(v+w+q)*.7071,(u+v+w+1.75*q)*.577)*.96},m);
export const espinho=(p,n,L,R,N=6,r=.004)=>olha(mk((x,y,z)=>{const a=Math.round(atan2(z,x)/(2*PI/N))*(2*PI/N),h=x*cos(a)+z*sin(a);return max((h-R*(1-y/L))*(L/hypot(L,R)),-y-.03)-r},[-R*1.2,-.04,-R*1.2,R*1.2,L+.01,R*1.2]),p,n);
export const talha=(f,c,N=34,k=.985,sd=0)=>{const P_=[],g=PI*(3-sqrt(5));for(let i=0;i<900;i++){const y=1-2*(i+.5)/900,r=sqrt(1-y*y),a=i*g;P_.push(toca(f,c,[r*cos(a),y,r*sin(a)],1.3))}const D=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=sqrt(1-y*y),a=i*g+sd,n=[abs(r*cos(a)),y,r*sin(a)];for(const s of n[0]>.12?[1,-1]:[0])D.push([n[0]*s,n[1],n[2]])}for(const n of D){const l=hypot(...n);n[0]/=l;n[1]/=l;n[2]/=l;let h=-9;for(const p of P_)h=max(h,p[0]*n[0]+p[1]*n[1]+p[2]*n[2]);const o=c[0]*n[0]+c[1]*n[1]+c[2]*n[2];n.push(o+(h-o)*k)}return mk((x,y,z)=>{let d=-9;for(const n of D)d=max(d,n[0]*x+n[1]*y+n[2]*z-n[3]);return d},f.b.map((v,i)=>v+(i<3?-.09:.09)))};
// contorno de luz: casca do avesso, vista só no perfil
export const contorno=(k,f,m,b,t=.016,o={})=>k.add(off(f,t),m,b,{h:.0165,...o,inv:1});
