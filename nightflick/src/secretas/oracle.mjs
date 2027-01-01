import * as P from './pecas.mjs';const {Q,M,T,put,facet,hull,fold,almofada,frente,local,lados,torno,anel,olha,pescoco,mao,capa,drape,rng,surf,gem,join}=P;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,at,rot,rx,ry,rz,sc,sc3,mir,off,Tube,Loft,Ext,Puff,Skin3,Dec,reg,mk,lerp,ss,poly,cpoly,circ,star,stroke,u2,d2,m2}=Q;const {PI,sin,cos,hypot,max,min,abs,exp,sqrt}=Math;
// ORACLE CK (id 87, DynamiCK). Medidas tiradas da arte aprovada (1148 px do chão ao topo do capuz = 2,6). Esculpido ao espelho: o cajado fica na mão direita dele.
export default function oracle(k){
 const MA=M.cloth('#ecd5b3',{r:.88}),MA2=M.cloth('#cfae84'),FO=M.velvet('#0f3d33'),AC=M.steel('#a9c3c0',{m:.72,r:.33}),AZ=M.steel('#5d8f88',{m:.6,r:.36}),TE=M.steel('#2f6a60',{m:.45,r:.42}),PR=M.steel('#d9dedd',{r:.28}),MALHA=M.rubber('#13262d',{r:.6}),ESC=M.matte('#08171a'),VE=M.glow('#3dff4a',1.25),VC=M.glow('#c8ffc0',1.6),ESM=M.gem('#0d9a55',.35),PA=M.paper('#f4e2c2'),TI=M.matte('#a8865c'),PAU=M.lac('#0f3a42',{r:.3});
 k.J.head=[0,2.07,0];k.J.armL=[.46,1.44,-.01];k.J.foreL=[.68,1.12,0];k.J.handL=[.84,.86,.06];k.J.legL=[.185,.8,0];k.J.shinL=[.215,.47,.01];k.J.footL=[.235,.165,.01];k.hs=1.2;k.footY=.2;
 // ---------- máscara em placas separadas: testa em V, órbitas fundas, maçãs, bico em cunha e mandíbula; cada quina tem um filete polido
 const AR=M.steel('#eaf3f1',{r:.2,m:.8}),AC2=M.steel('#86a6a3',{m:.7,r:.34}),AZ2=M.steel('#41746d',{m:.62,r:.38});
 const placa=(pts,tr,t,mt)=>k.H(join([fold(pts,tr,t),fold(pts.map(([x,y,z])=>[-x,y,z]),tr,t)]),mt,{flat:1}),filete=(r,...L)=>k.H(mir(U(...L.map(l=>Tube(l.map(q=>[...q,r]),1)))),AR,{h:.0082});
 // testa: duas águas por lado, com a ponta do V descendo entre os olhos
 const t0=[0,.315,.315],t1=[.15,.285,.285],t2=[.305,.2,.175],t3=[.315,.125,.165],t4=[.2,.15,.315],t5=[.085,.085,.385],t6=[0,.02,.435],tm=[0,.19,.395];
 placa([t0,t1,tm,t4,t5,t6],[[0,2,1],[1,2,4],[1,4,3],[2,5,4]].map(f=>f),.05,AC);placa([t1,t2,t3,t4],[[0,2,1],[0,3,2]],.05,AC2);
 // maçãs do rosto: começam atrás da pálpebra e fecham até o queixo
 const c0=[.3,.07,.165],c1=[.285,-.06,.2],c2=[.215,-.2,.235],c3=[.1,-.33,.3],c4=[.165,-.005,.335],c5=[.185,-.1,.345],c6=[.07,-.2,.37];
 placa([c0,c1,c4,c5],[[0,2,1],[2,3,1]],.05,AC2);placa([c1,c2,c3,c5,c6],[[0,3,1],[3,4,1],[4,2,1]],.05,AZ2);
 // bico: ponte, dorso em duas águas e a cunha de baixo
 const b0=[0,.01,.455],b1=[.06,0,.43],b2=[.165,-.105,.4],b3=[0,-.075,.575],b4=[0,-.355,.44],b5=[.098,-.225,.395];
 placa([b0,b1,b2,b3],[[0,3,1],[1,3,2]],.055,AC);placa([b2,b3,b4,b5],[[0,1,3],[1,2,3]],.055,AZ);
 filete(.0055,[t5,[.085,.083,.39],t6],[t4,t5],[t3,t4],[b1,b2],[b2,b3]);filete(.0045,[t0,tm,t6],[b0,b3],[b3,b4],[t1,t4],[c4,c5,c6],[c1,c5],[b2,b4]);
 const cr=Loft([[-.42,.12,.12,.08],[-.25,.24,.2,.03],[0,.3,.27,.0],[.2,.27,.25,-.03],[.36,.17,.15,-.06]],2.1,.05);k.H(cr,ESC);k.hd=cr;
 // olhos: fenda acesa no fundo da órbita, com aro escuro; em ossos próprios para piscar e apertar
 const ol=cpoly([[-.088,-.03],[-.03,-.002],[.085,.05],[.102,.04],[.08,-.016],[.0,-.04]],4),oh=mk((x,y,z)=>max(abs(z-(.372-.62*max(0,abs(x)-.1)))-.03,hypot(x,y)-.4)*.8,[-.4,-.3,.1,.4,.3,.5]);
 k.eye(Q.o2(ol,.03),ESC,{on:oh,x:.172,y:.062,z:.34,t:.004});k.eye(ol,VE,{on:oh,x:.172,y:.062,z:.34,t:.013});k.eye(Q.t2(ol,.008,.0,0,.5),VC,{on:oh,x:.172,y:.062,z:.34,t:.019});
 // ---------- capuz: lã grossa, bico caído para trás, pregas que nascem no alto, bainha costurada e vivo de metal
 const pre=(x,y,z)=>{const a=Math.atan2(x,z),f=ss(-.75,.1,-z+abs(x)*.5);return f*ss(.5,.15,y)*(.013*sin(a*8+y*5)+.007*sin(a*17-y*9))},cap=dis2(SU(.05,Loft([[-.47,.35,.34,.02],[-.36,.47,.44,.015],[-.16,.525,.485,0],[.06,.5,.485,-.02],[.22,.4,.43,-.045],[.38,.265,.33,-.07],[.5,.15,.21,-.1],[.585,.06,.1,-.12]],2.05,.05),Tube([[0,.5,-.1,.12],[0,.55,-.2,.085],[0,.53,-.3,.04],[0,.5,-.34,.012]],4)),(x,y,z)=>.022*exp(-((x/.05)**2))*ss(-.2,.1,y)*(z>0?1.3:.6)-.011*exp(-((x/.022)**2))+pre(x,y,z));
 const ab=cpoly([[0,.385],[.12,.285],[.27,.165],[.38,.03],[.41,-.12],[.365,-.28],[.24,-.41],[0,-.455],[-.24,-.41],[-.365,-.28],[-.41,-.12],[-.38,.03],[-.27,.165],[-.12,.285]],4),vao=reg((x,y,z)=>max(ab(x,y),.08-z),[-1,-1,0,1,1,1]),faixa=(a,b)=>reg((x,y,z)=>max(abs(ab(x,y)-(a+b)/2)-(b-a)/2,.02-z),[-1,-1,0,1,1,1]);
 k.H(D(SD(.03,cap,vao),off(cap,-.05)),MA,{h:.0115});k.H(D(D(off(cap,-.046),off(cap,-.066)),vao),FO,{h:.0135});k.H(Skin3(cap,faixa(-.026,.022),.02,.055),AC2,{h:.0092});k.H(Skin3(cap,faixa(.018,.095),.017,.05),MA,{h:.0105});
 k.H(Dec(cap,stroke([[0,.3],[0,.1],[0,-.2],[0,-.42]],.006),.006,-1),MA2,{h:.0095});
 // ---------- tronco: malha escura, peitoral em V, costelas com fendas acesas
 const tr=SU(.05,Loft([[.7,.22,.17],[.82,.225,.17],[.95,.25,.182],[1.1,.32,.215,.005],[1.27,.395,.24,.004],[1.4,.385,.22,-.006],[1.5,.27,.185,-.012],[1.58,.17,.145,-.012]],2.3,.05),mir(E(.18,.12,.09,.18,1.35,.16)));
 k.ts=tr;k.C(tr,MALHA,{w:['hips','chest'],soft:.12});k.seg.hips=[[0,.6,0],[0,.88,0]];k.seg.chest=[[0,1.0,0],[0,1.4,0]];pescoco(k,MALHA,{r:.14,y1:1.86});
 const pl=(g,mt,t=.045,w=.05,l=1)=>k.C(almofada(tr,frente(g,l),t,w),mt,{h:.0105});
 pl(m2(cpoly([[.0,1.17],[.12,1.25],[.3,1.31],[.375,1.42],[.3,1.5],[0,1.48]],3)),AC,.05);pl(m2(cpoly([[.012,1.24],[.1,1.3],[.25,1.36],[.26,1.46],[.012,1.45]],3)),AZ,.062,.03);
 k.C(mir(Dec(tr,stroke([[.004,1.175],[.12,1.255],[.3,1.315],[.37,1.415]],.007,2),.052)),AR,{h:.0086});k.C(mir(Dec(tr,stroke([[.012,1.245],[.1,1.305],[.245,1.362]],.0055,2),.066)),AR,{h:.0084});k.C(mir(U(...[[.33,1.43],[.2,1.3],[.06,1.215]].map(([x,y])=>S(.0135,x,y,surf(tr,x,y)+.05)))),PR,{h:.0082});
 for(const [y,w] of [[1.17,1],[1.06,.86]]){pl(m2(cpoly([[.05,y-.05],[.08,y+.02],[.27*w,y+.115],[.31*w,y+.075],[.25*w,y-.01],[.1,y-.075]],4)),AC,.036,.035);k.C(Dec(tr,m2(cpoly([[.085,y+.0],[.22*w,y+.075],[.25*w,y+.062],[.17*w,y+.005],[.1,y-.03]],4)),.045),VE,{h:.0088})}
 pl(cpoly([[0,1.2],[.03,1.1],[.022,.98],[0,.95],[-.022,.98],[-.03,1.1]],4),TE,.03,.02);
 k.C(U(rng(5,i=>{const y=1.42-.1*i;return at(B(.05-.004*i,.034,.03,.012),0,y,surf(tr,0,y,-1)-.012)})),AZ,{h:.0098});
 // cinto e livro aberto na fivela
 k.W(Skin3(off(tr,.006),reg((x,y,z)=>abs(y-.92)-.05),.03),TE,{h:.0105});k.W(Skin3(off(tr,.03),reg((x,y,z)=>min(abs(y-.965),abs(y-.875))-.009),.012),AC,{h:.009});
 {const y=.945,z=surf(tr,0,y)+.085,lado=(f,s)=>at(ry(f,-s*.3),s*.082,0,0),Z=f=>at(rx(f,-.14),0,y,z);
  k.W(Z(U(...[1,-1].map(s=>lado(Ext(poly([[-.098,-.105],[.098,-.105],[.098,.1],[-.098,.1]],.004),.014,.006),s)),at(Cyl(.02,.108,.01),0,0,.0))),TI,{h:.0088});
  const pag=s=>mk((x,yy,q)=>{const a=(x*s+.088)/.176,c=.022*sin(PI*min(1,max(0,a*.85+.1)));return max(abs(q-.024-c*.7)-.018,abs(x)-.09,abs(yy+.0)-.094)*.8},[-.1,-.1,-.02,.1,.1,.08]);k.W(Z(U(lado(pag(1),1),lado(pag(-1),-1))),PA,{h:.0085});
  k.W(Z(U(...[1,-1].flatMap(s=>[.055,.022,-.011,-.044].map((v,i)=>lado(Tube([[-.06,v+.004,.055,.0052],[0,v,.062,.0052],[.052-.014*(i%3),v+.003,.052,.0052]],3),s))))),TI,{h:.0075})}
 // ---------- cachecol largo que cruza o peito
 const cx=(f)=>k.C(f,MA,{h:.0125});cx(drape([[-.36,1.5,-.12,.1],[-.36,1.51,.12,.105],[-.2,1.46,.3,.105],[.02,1.52,.335,.09],[.22,1.6,.26,.085],[.34,1.6,.05,.09],[.3,1.58,-.16,.09]],{n:2,d:.011,a:1.3,b:-.2,c:.2,fr:30}));cx(drape([[.31,1.61,.02,.075],[.2,1.655,.24,.078],[0,1.62,.32,.08],[-.22,1.56,.26,.085],[-.37,1.55,.02,.085],[-.28,1.58,-.2,.09],[0,1.6,-.25,.095],[.24,1.62,-.18,.085]],{n:2,d:.011,a:1.3,b:.2,c:-.1,fr:30}));
 // quadril e saiote de placas
 const pv=Loft([[.6,.13,.13],[.68,.225,.178],[.78,.262,.2],[.88,.245,.185]],2.3,.05);k.W(almofada(SU(.05,pv,tr),frente(m2(cpoly([[0,.6],[.07,.66],[.13,.8],[.12,.88],[0,.88]],4))),.035,.05),TE,{h:.0105});
 k.legs(MALHA,{folds:.3,r:[.155,.145,.12,.115]});
 {const cx=[.2,.72,0],vol=E(.2,.3,.215,...cx);for(let i=0;i<3;i++){const y=.79-.105*i,f=Skin3(off(vol,.035-.004*i+.012*(i>0)),reg((x,yy,z)=>max(abs(yy-y+.25*(z*z))-.066-.0*x,.2-x-.35*abs(z),abs(z+.02)-.175)),.03,.022);k.pair(f,i%2?AZ:AC,'legL',{world:1,w:['hips','legL'],soft:.22,h:.0105});k.pair(at(S(.019),...(()=>{const X=.33+.012*i;return [X,y-.03]})(),.15),PR,'legL',{world:1,w:['hips','legL'],soft:.22,h:.0085})}}
 // coxa, joelheira em pirâmide, greva com runas
 {const c=k.J.legL,j=k.J.shinL,f=k.J.footL,lg=k.lgL,X=y=>lerp(f[0],c[0],(y-f[1])/(c[1]-f[1]));
  k.pair(almofada(lg,(x,y,z)=>max(abs(y-.56+.25*(x-X(y)))-.06,-.05-z),.03,.05),TE,'legL',{world:1,h:.011});
  k.pair(put(hull([[-.1,.03,0],[.1,.03,0],[-.055,.1,.01],[.055,.1,.01],[0,-.115,.0],[-.09,-.03,0],[.09,-.03,0],[0,.02,.1],[-.09,0,-.05],[.09,0,-.05]]),j[0],j[1]+.015,j[2]+.115),PR,'shinL',{world:1,flat:1});
  const ca=SU(.03,lg,E(.13,.16,.14,j[0]+.005,.31,-.005)),gr=cpoly([[-.15,.36],[-.12,.42],[0,.36],[.12,.42],[.155,.36],[.135,.24],[.09,.15],[-.09,.15],[-.135,.24]].map(([a,b])=>[a+X(b),b]),3);k.pair(almofada(ca,(x,y,z)=>max(gr(x,y),-.02-z),.05,.045),AZ,'shinL',{world:1,h:.0105});k.pair(almofada(ca,(x,y,z)=>max(abs(y-.29)-.13,z+.0),.04,.045),TE,'shinL',{world:1,h:.0115});
  for(const s of [1,-1])k.pair(Dec(ca,stroke([[X(.35)+s*.09,.36],[X(.3)+s*.055,.31],[X(.22)+s*.05,.2]],u=>.0125*(1.1-u*.55)),.056),VE,'shinL',{world:1,h:.0088});k.pair(anel(f,j,1,.12,.128,.022),AC,'shinL',{world:1,h:.0098})}
 k.boots(AZ,PR,{w:1.14,l:1.08,shaft:.05,toe:1.12,top:0,fx:f=>P.facetas(f,[P.plano([0,.045,.12],[0,1,.5]),P.plano([.085,.02,.14],[1,.62,.35]),P.plano([-.085,.02,.14],[-1,.62,.35])])});k.pair(almofada(k.bt,(x,y,z)=>max(abs(z-.16)-.07,-.05-y),.014,.03),AC,'footL',{h:.0095});
 // ---------- braços: malha, ombreira de três lâminas, manopla e pulseiras
 k.sleeve(MALHA,{r:[.145,.12,.105,.1,.105],folds:.3});
 lados(k,(s,sg,A,F,H)=>{const ar='arm'+s,fo='fore'+s,om=SU(.03,at(rot(E(.19,.165,.195),0,0,-sg*.45),A[0]+sg*.05,A[1]+.0,A[2]),at(E(.13,.12,.15),A[0]+sg*.12,A[1]-.09,A[2]));
  for(let i=0;i<3;i++){const e=(2-i)*.017,cort=reg((x,y,z)=>{const q=(y-A[1])*.86+(A[0]-x)*sg*.5;return max(q-(.2-i*.095),(.085-i*.1)-q,-(x-A[0])*sg-.09)});k.add(D(Skin3(off(om,e),cort,.02,.03),off(om,e-.024)),i===1?AZ:AC,ar,{world:1,h:.0108})}
  k.add(torno(F,H,sg,[[.0,.1],[.18,.128],[.55,.13],[.82,.112]]),TE,fo,{world:1,h:.0108});k.add(anel(F,H,sg,.3,.128,.026,{fl:.8}),PR,fo,{world:1,h:.0098});k.add(anel(F,H,sg,.84,.112,.034,{fl:.75}),PR,fo,{world:1,h:.0098});k.add(at(SU(.02,E(.07,.075,.06)),F[0]+sg*.03,F[1],F[2]-.08),AC,fo,{world:1})});
 const LV=M.paint('#4b8a7e',{m:.25,r:.4});mao(k,'L','fist',LV,{rh:.045});mao(k,'R','open',LV,{curl:.62});
 for(const b of ['fistL','maoL','handR'])k.add(U(at(Cyl(.098*k.hs,.03,.014),0,-.02,0)),AC,b,{h:.0098});
 // ---------- capa longa: marfim por fora, verde profundo por dentro
 const CP=(s,v,e)=>{const a=s*lerp(1.62,1.28,v**.7),R=lerp(.4,.84,v**.75),Z=lerp(.25,.54,v**.8),on=(cos(s*PI*3.5)*.05+.02*cos(s*PI*8+1))*ss(.02,.8,v)*(1-.35*abs(s)),q=1-e*.022;return [sin(a)*(R+on)*q,lerp(1.53,.2,v)+.1*abs(sin(s*PI*1.5))*v**5-.02*v+.07*(abs(s)**3)*(1-v),-cos(a)*(Z+on)*q-.02]};
 {const {c,P:PP}=capa(k,MA,FO,{pts:[[0,1.5,-.22],[0,1.2,-.32],[0,.88,-.4],[0,.56,-.46],[0,.2,-.5]],k:48,c:7,f:CP,nu:84,nv:34,trim:MA,tr:.021,nt:61});for(const [v,r,m] of [[.93,.0055,MA2],[.9,.0035,MA2]])k.add(Tube(rng(73,i=>{const u=.02+.96*i/72,p=PP(u,v,-.55);return [...p,r]}),1),m,c[0],{world:1,w:c,soft:.2,h:.0088});}
 // ---------- cajado: haste laqueada, anéis de prata, duas lâminas que abraçam a gema
 k.hasItem=1;const It=(f,m,o)=>k.It(f,m,o);It(Tube([[0,-1.12,0,.044],[0,-.4,0,.046],[0,.4,0,.046],[0,.86,0,.05]],2),PAU);It(U(...[[.62,.062,.022],[.7,.07,.026],[.79,.078,.028],[-1.0,.06,.02],[-1.07,.064,.022],[-.2,.05,.012],[.24,.05,.012]].map(([y,r,t])=>Tor(r-.008,t,0,y,0))),PR,{h:.0095});It(Loft([[.76,.05,.05],[.83,.085,.085],[.9,.07,.07],[.94,.03,.03]],2,.02),PAU);
 const lam=(s,esc)=>{const p=q=>q.map(([x,y])=>[s*x*esc,.8+(y-.8)*esc]);return [cpoly(p([[.03,.8],[.17,.9],[.265,1.05],[.262,1.22],[.17,1.36],[.045,1.46],[-.045,1.53],[.05,1.36],[.13,1.22],[.145,1.08],[.1,.95],[.03,.88]]),4),cpoly(p([[.06,.87],[.155,.97],[.19,1.1],[.165,1.25],[.06,1.4],[.13,1.22],[.145,1.08],[.1,.95]]),4)]};
 for(const [s,e] of [[-1,1],[1,.86]]){const [g,i]=lam(s,e);It(Puff(g,.046,.075),AC,{h:.0098});It(Puff(Q.o2(i,.012),.055,.03),VE,{h:.0095})}
 It(put(hull([[0,.155,0],[0,-.15,0],...rng(6,i=>[.085*sin(i*PI/3),.1,.085*cos(i*PI/3)]),...rng(6,i=>[.128*sin(i*PI/3+PI/6),.02,.128*cos(i*PI/3+PI/6)]),...rng(6,i=>[.09*sin(i*PI/3),-.085,.09*cos(i*PI/3)])]),0,1.09,0),M.gem('#1fe653',.85),{flat:1});It(hull([[0,.085,0],[0,-.085,0],...rng(5,i=>[.05*sin(i*PI*.4),0,.05*cos(i*PI*.4)])]).translate?.(0,1.09,0)||at(E(.05,.085,.05),0,1.09,0),VC,{h:.0085});for(const [R,a,b] of [[.178,.5,.3],[.19,-.55,-.25]])It(at(rot(Tor(R,.0055),a,0,b),0,1.09,0),VE,{h:.0078});
 k.bone('fita',[0,0,0],'item',{rot:k.frame('item').clone()});k.add(Tube(rng(15,i=>{const u=i/14,a=u*4.6+.6,r=.115-.03*u;return [r*cos(a),.08+.5*u,r*sin(a),.004+.017*sin(PI*u)]}),2),VE,'fita',{h:.0092});
 // ---------- orbe: globo com meridianos e dois anéis orbitais independentes
 k.J.power=[-.98,1.5,.45];k.Pw(S(.155),ESM,{h:.0105});k.Pw([Tor(.157,.0055),...[-.4,.4].flatMap(a=>[at(Tor(.157*cos(a),.0055),0,.157*sin(a),0)]),...[0,1,2].map(i=>ry(rx(Tor(.157,.0055),PI/2),i*PI/3))],VE,{h:.0075});
 for(const [n,R,r,a,b] of [['orbA',.235,.0085,.28,.1],['orbB',.25,.0065,1.35,-.35]]){k.bone(n,k.J.power,'power');k.add(rot(Tor(R,r),a,0,b),VE,n,{h:.0085});k.add(rot(S(.021,R,0,0),a,0,b),VC,n,{h:.008})}
 k.meta={espelha:1,weight:1.05,len:1,item:'cane',em:['#3dff4a','#c8ffc0'],step:1,shape:'runa',idle:'float',power:'cast',prank:'juggle',win:'bow',brake:'heel',fin:'cards',enter:'spinin',secreta:'ck-secret-oracle-001',ph:.42};
}
const dis2=(f,g)=>Q.dis(f,g,.03);
