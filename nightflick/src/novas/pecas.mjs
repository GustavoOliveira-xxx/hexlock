// Peças comuns das 28 skins da troca: proporção de boneco da prancha aprovada, rosto escuro com olhos de luz, olhos bravos, fitas soltas e ornamentos.
import * as P from '../secretas/pecas.mjs';export * from '../secretas/pecas.mjs';const {Q,M,T,rng,sheet,surf,almofada}=P;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,at,rot,rx,rz,mir,Tube,Loft,Ext,Puff,Skin3,Dec,reg,mk,lerp,ss,poly,cpoly,circ,star,stroke,u2,d2,t2,m2}=Q;const {PI,sin,cos,max,min,abs,sqrt}=Math;
// esqueleto de boneco: cabeça grande, tronco curto, pernas firmes
export const esq=(k,o={})=>{Object.assign(k.J,{head:[0,2.0,0],armL:[.42,1.34,-.01],foreL:[.64,1.07,0],handL:[.8,.85,.06],legL:[.19,.7,0],shinL:[.215,.44,.01],footL:[.24,.17,.01],hips:[0,.74,0],chest:[0,1,0],power:[-1,1.45,.45]},o.J);k.hs=o.hs??1.2;k.footY=o.footY??.2;k.seg.hips=[[0,.6,0],[0,.88,0]];k.seg.chest=[[0,1,0],[0,1.4,0]]};
// olho de luz: 'oval' | 'bravo' | 'sereno'; com miolo mais claro e halo fundo
export const forma={oval:(w,h)=>circ(h,0,0,w/h),bravo:(w,h)=>cpoly([[-w,-h*.05],[-w*.35,h*.2],[w*.5,h*.85],[w,h*1.15],[w*1.02,h*.35],[w*.62,-h*.6],[-w*.1,-h*.8],[-w*.72,-h*.5]],5),sereno:(w,h)=>cpoly([[-w,-h*.2],[-w*.4,h*.55],[w*.35,h*.8],[w,h*.45],[w*.6,-h*.55],[-w*.3,-h*.6]],5)};
export const luz=(k,tipo,c,o={})=>{const {x=.13,y=0,w=.05,h=.085,on=k.hd,t=.012,one}=o,f=forma[tipo];k.eye(f(w*1.22,h*1.16),M.glow(o.fundo||c,.55),{x,y,on,t,one,a:o.a});k.eye(f(w,h),M.glow(c,o.s??1.25),{x,y,on,t:t+.007,one,a:o.a});k.eye(t2(f(w*.5,h*.55),0,-h*.05),M.glow(o.claro||'#fffbe0',1.5),{x,y,on,t:t+.013,one,a:o.a})};
// placa escura de rosto, assentada na superfície
export const rosto=(k,on,g,m,t=.014)=>k.H(Dec(on,g,t,1,.04),m,{h:.0095});
// fita solta: corrente + lâmina larga com ondulação e ponta. pts do modelo; w(v) meia largura; lado = direção da largura
export const fita=(k,n,pts,par,m,lin,o={})=>{const c=k.chain(n,pts.map(p=>p.slice(0,3)),par,{k:o.k??46,c:o.c??6,g:o.g??.7,amp:o.amp??.1,sp:o.sp??1,ph:o.ph??0}),s=Q.spl(pts,8),L=o.lado||[1,0,0],W=o.w||(v=>.1),at_=(v)=>{const q=v*(s.length-1),i=min(s.length-2,Math.floor(q)),f=q-i;return s[i].map((a,j)=>lerp(a,s[i+1][j],f))};
 const fn=(u,v,e=0)=>{const q=(u-.5)*2,p=at_(v),w=W(v),z=(o.dobra??.02)*sin(u*PI*(o.n??2)+v*5)*(.4+v)+e;return [p[0]+L[0]*q*w+z*(o.nz?.[0]??0),p[1]+L[1]*q*w+z*(o.nz?.[1]??0)-(o.bico??0)*v**6*(1-abs(q)),p[2]+L[2]*q*w+z*(o.nz?.[2]??1)]},w=[...(o.preso||[par]),...c],op={world:1,w,soft:o.soft??.14};
 k.add(sheet((u,v)=>fn(u,v),12,26,o.th??.022,lin?1:0),m,c[0],op);if(lin)k.add(sheet((u,v)=>fn(u,v),12,26,.012,-1),lin,c[0],op);
 if(o.trim)k.add(Tube([...rng(15,i=>[...fn(.02,i/14*.985),o.tr??.013]),...rng(7,i=>[...fn(.02+i/6*.96,.985),o.tr??.013]),...rng(15,i=>[...fn(.98,(1-i/14)*.985),o.tr??.013])],1),o.trim,c[0],{...op,h:.0095});return {c,fn}};
// bota com biqueira e aro; joelheira de metal
export const joelho=(k,m,o={})=>{const [x,y,z]=k.J.shinL;k.pair(Loft([[y-(o.b??.07),(o.r??.15),(o.r??.15),0],[y,(o.r??.15)*1.06,(o.r??.15)*1.08],[y+(o.a??.06),(o.r??.15),(o.r??.15)]].map(q=>[q[0],q[1],q[2],z,x]),2,.02),m,'shinL',{world:1})};
// membro de boneco com juntas de borracha
export const juntas=(k,m,o={})=>{const r=o.r??.1,n=o.n??7;k.sleeve(m,{folds:0,r:[r,r,r,r,r],end:.95,fx:(f,s,{a,e,h})=>{const ax=h.clone().sub(a).normalize();return mk((x,y,z)=>f(x,y,z)-.009*sin(((x-e.x)*ax.x+(y-e.y)*ax.y+(z-e.z)*ax.z)*(o.fr??78)),f.b)}})};
export const pernasBor=(k,m,o={})=>{const r=o.r??.115;k.legs(m,{folds:0,pelvis:o.pelvis??0,r:[r,r,r,r],fx:f=>mk((x,y,z)=>f(x,y,z)-.008*sin(y*78),f.b)})};
// volutas de nuvem/filigrana: traço em espiral
export const vol=(x,y,r,a=0,w=.009,t=1.4,s=1)=>t2(stroke(rng(18,i=>{const u=i/17,g=u*t*2*PI,q=r*(1-.86*u);return [q*cos(g)*s,q*sin(g)]}),u=>w*(1-.45*u),2),x,y,a);
export const anelB=(k,s,t,R,r,m,o={})=>{const b=o.b||'fore',A=k.J[(b==='fore'?'fore':'arm')+s],H=k.J[(b==='fore'?'hand':'fore')+s];k.add(P.torno(A,H,s==='L'?1:-1,[[t-(o.l??.1),R],[t,R*(o.inc??1.02)],[t+(o.l??.1),R]],{q:r??.02}),m,b+s,{world:1,h:.0105})};
export const punhos=(k,t,R,m,o)=>{anelB(k,'L',t,R,.02,m,o);anelB(k,'R',t,R,.02,m,o)};
export const nevada=(k,a,b)=>0;

// cabeça de boneco: aumenta tudo o que vive na cabeça em torno do pescoço, ossos e correntes junto
export const cabecao=(k,s)=>{const H=k.J.head,filho=n=>{for(let q=n;q;q=k.par[q])if(q==='head')return 1;return 0},m=new T.Matrix4().makeTranslation(...H).multiply(new T.Matrix4().makeScale(s,s,s)).multiply(new T.Matrix4().makeTranslation(...H.map(v=>-v))),e=p=>p.map((v,i)=>i<3?H[i]+(v-H[i])*s:v);for(const n of Object.keys(k.J))if(n!=='head'&&filho(n)){k.J[n]=e(k.J[n]);if(k.F[n])k.F[n]=k.F[n].clone().setPosition(...k.J[n]);if(k.seg[n])k.seg[n]=k.seg[n].map(e)}for(const c of k.chains)if(filho(c.n[0]))c.tip=e(c.tip);for(const p of k.parts)if(filho(p.b)||p.o.cab)p.F=m.clone().multiply(p.F)};
// só a metade da frente de um volume que não está no centro da cabeça
export const so=(f,z0)=>mk((x,y,z)=>z<z0?.3:f(x,y,z),[f.b[0],f.b[1],z0,f.b[3],f.b[4],f.b[5]]);
export const ouro=(c='#ffb23c',o)=>M.gold(c,{m:.72,r:.27,...o});

// mão de boneco: dedos curtos e cheios
export const mao=(k,s,tipo,m,o={})=>P.mao(k,s,tipo,m,{len:.84,fr:1.16,...o});
// calota: meia casca de ombreira ou joelheira, apoiada em p e inclinada
export const calota=(rx_,ry_,rz_,corte=0)=>Q.SI(.02,E(rx_,ry_,rz_),reg((x,y,z)=>corte-y));

// placa de escama ou tufo de pelo: nasce em p, cresce para d, com a face para n
export const escama=(p,d,n,L,W,o={})=>{const V=v=>new T.Vector3(...v),D=V(d).normalize(),Nn=V(n),s=new T.Vector3().crossVectors(D,Nn).normalize();Nn.crossVectors(s,D).normalize();const l=o.l??.05,c=o.c??.05,b=o.b??.7;return sheet((u,v)=>{const q=(u-.5)*2,w=W*(v<b?lerp(.62,1,sin(v/b*PI/2)):o.pt?max(0,1-(v-b)/(1-b))**o.pt:sqrt(max(0,1-((v-b)/(1-b))**(o.po??1.5)))),e=l*sin(v*PI*.8)+(o.ab??.03)*v-c*q*q*(.4+v)+.006*(1-abs(q))*4*(o.q??1);return [0,1,2].map(i=>p[i]+D.getComponent(i)*L*v+s.getComponent(i)*q*w+Nn.getComponent(i)*e)},o.nu??6,o.nv??8,o.th??.026)};
// espalha placas em fileiras sobre um elipsoide: a cai do topo para baixo, com direção de queda
export const fileiras=(c,r,rows,mats,add,o={})=>{rows.forEach(([th,n,a0,a1,L,W],j)=>{for(let i=0;i<n;i++){const a=n===1?(a0+a1)/2:lerp(a0,a1,(i+(o.alt&&j%2?.5:0))/(n-(o.alt&&j%2?0:1)||1)),st=sin(th),ct=cos(th),N=[st*sin(a),ct,st*cos(a)],p=[c[0]+r[0]*N[0],c[1]+r[1]*N[1],c[2]+r[2]*N[2]],d=[ct*sin(a),-st,ct*cos(a)],g=Q.hash(j*13+i),G=o.dir?o.dir(d,N,a,th):d;add(escama(p,G,[N[0]/r[0],N[1]/r[1],N[2]/r[2]],L*(.9+.2*g),W*(.94+.12*g),o.e),mats[(i*2+j)%mats.length],N,p)}})};
// mesma pega da mão do item, do outro lado
export const outraMao=(k,n)=>{const S_=new T.Matrix4().makeScale(-1,1,1),F=S_.clone().multiply(k.frame('item')).multiply(S_);k.bone(n,[F.elements[12],F.elements[13],F.elements[14]],'handR',{rot:F});return n};

// alça do escudo: barra que passa por dentro do punho, presa ao disco por duas hastes
export const alca=(k,m,lin,g=.24)=>{k.bone('alca',k.J.escudo,'escudo',{rot:k.F.escudo.clone()});k.add(Tube([[-.2,0,-.03,.028],[-.19,0,-g*.72,.03],[-.12,0,-g,.032],[.12,0,-g,.032],[.19,0,-g*.72,.03],[.2,0,-.03,.028]],4),m,'alca',{h:.0098});k.add([S(.04,-.2,0,-.05),S(.04,.2,0,-.05)],lin,'alca',{h:.0098})};
// símbolo CK: C em arco e K de três traços, altura h; fl=-1 quando a skin é esculpida ao espelho
export const CK=(h,x=0,y=0,fl=1,w=.1)=>t2(u2(stroke(rng(15,i=>{const a=.72+i/14*(2*PI-1.44);return [-.34+.4*cos(a),.46*sin(a)]}),w,1),stroke([[.2,-.46],[.2,.46]],w,1),stroke([[.62,.46],[.27,.0]],w,1),stroke([[.3,.05],[.64,-.46]],w,1)),x,y,0,h,fl);
export const disco=(R,h,r=.01)=>rx(Cyl(R,h,r),PI/2),aro=(R,r)=>rx(Tor(R,r),PI/2);
// emblema CK: aro, fundo e letras em relevo, virado para n
export const selo=(k,add,p,R,m,o={})=>{const q=f=>P.olha(rx(f,-PI/2),p,o.n||[0,0,1]);add(q(SU(.008,disco(R*.95,o.e??.03,.01),at(aro(R,R*.14),0,0,.02))),m.aro,{h:.0098});add(q(at(disco(R*.86,.012,.004),0,0,(o.e??.03)+.006)),m.fundo,{h:.0098});add(q(at(Ext(CK(R*(o.t??1.0),-R*.07*(o.fl??1),0,o.fl??1,.1),.012,.004),0,0,(o.e??.03)+.02)),m.letra,{h:.0066,err:.0007})};
// ponto a caminho de dois pontos
export const meio=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
// losango 3D, cone de espinho, ponto onde um raio toca a superfície, trama de faixas cruzadas e emissor de luz redondo
export const oct=(a,b,c)=>mk((x,y,z)=>(abs(x)/a+abs(y)/b+abs(z)/c-1)/Math.hypot(1/a,1/b,1/c),[-a,-b,-c,a,b,c]);
export const cone=(p,d,L,R,c=1)=>{const l=Math.hypot(...d),q=u=>p.map((v,i)=>v+d[i]/l*u);return Tube([[...q(-.03),R*1.02],[...q(L*.5*c),R*.55],[...q(L),.004]],3)};
export const toca=(f,o,d,r=.7)=>{const l=Math.hypot(...d),u=d.map(v=>v/l);while(r>.01&&f(...o.map((v,i)=>v+u[i]*r))>0)r-=.002;return o.map((v,i)=>v+u[i]*r)};
export const trama=(x,y,p,w)=>{const f=u=>abs(((u/p+.5)%1+1)%1-.5)*p;return min(f((x+y)*.7071),f((x-y)*.7071))-w};
export const tramaM=(a,b,sg,r,n,w)=>P.local(a,b,sg,(x,t,f,l)=>trama(Math.atan2(x,f)*r,t*l,2*PI*r/n*.7071,w));
export const falante=(k,add,p,n,R,m,o={})=>{const q=f=>P.olha(rx(f,-PI/2),p,n),s=o.sy??1,v=f=>s===1?f:Q.sc3(f,1,s,1);add(q(v(SU(.008,disco(R*.98,o.e??.035,.01),at(aro(R,R*.13),0,0,.02)))),m.aro,{h:.0102});add(q(v(at(disco(R*.86,.012,.004),0,0,(o.e??.035)+.004))),m.luz,{h:.0102});for(const u of o.an??[.62,.36])add(q(v(at(aro(R*u,.0085),0,0,(o.e??.035)+.016))),m.claro,{h:.0085})};
// pontos espalhados na superfície: estrelas de poucos triângulos
export const pontos=(f,n,o={})=>{const g=[],b=o.caixa;for(let i=0,j=0;i<n&&j<n*20;j++){const h=q=>Q.hash(j*7.13+q*31.7+(o.sd||0)),a=h(1)*2*PI,y=lerp(b[0],b[1],h(2)),c=o.c||[0,0],p=toca(f,[c[0],y,c[1]],[sin(a),(h(3)-.5)*.3,cos(a)],o.r??.8);if(Math.hypot(p[0]-c[0],p[2]-c[1])<.03||o.nao?.(...p))continue;const s=(h(4)>.84?.025:.0095)*(.8+.5*h(5)),e=new T.OctahedronGeometry(1,0);const G=(sx,sy,sz)=>{const k=e.clone();k.scale(sx,sy,sz);k.translate(...p);const A=new Float32Array(k.attributes.position.array),n=A.length/3;return {pos:A,nor:new Float32Array(k.attributes.normal.array),idx:Uint32Array.from({length:n},(_,i)=>i)}};if(s>.012)g.push(G(s*1.5,s*.22,s*.4),G(s*.22,s*1.5,s*.4),G(s*.45,s*.45,s*.45));else g.push(G(s,s,s));i++}return g};
