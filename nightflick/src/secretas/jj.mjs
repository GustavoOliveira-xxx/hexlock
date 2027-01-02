import * as H_ from '../novas/heroi.mjs';import {facetas,plano} from './pecas.mjs';
const {Q,M,local,rng,surf,CK,disco,aro,meio,toca,olha,medidas,membro,tira,fole,maoSeg,linha,fenda,prisma,LADO}=H_;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc3,mir,off,Tube,Loft,Ext,Skin3,Dec,reg,mk,lerp,poly,cpoly,circ,stroke,u2,d2,m2,i2,o2,t2,groove:sulco0}=Q;const groove=(f,g,w=.012,d=.012)=>sulco0(f,g,Math.max(w,.0118),d);const hp=f=>{f.b=[-9,-9,9,9];return f};const {PI,sin,cos,hypot,max,min,abs}=Math;
// JJ (id 100): robô de oficina sobre esteiras; o mestre aparece na tela e tem olhos, testa, boca brava e boca de festa em ossos próprios
export default function jj(k){
 medidas(k,{head:[0,1.9,.02],armL:[.56,1.5,-.01],foreL:[.69,1.13,.02],handL:[.75,.78,.1],legL:[.2,.82,0],shinL:[.3,.55,.01],footL:[.37,.25,.03],hips:[0,.88,0],chest:[0,1.14,0],power:[-1.35,1.5,.5]},{hs:1.3,footY:.25});
 const MV=M.iron('#6b596d',{m:.34,r:.4,g0:.74,g1:1.12}),MC=M.iron('#83708a',{m:.34,r:.36}),ME=M.iron('#54455a',{m:.34,r:.44}),CZ=M.iron('#55525f',{m:.45,r:.38}),CE=M.iron('#3a3843',{m:.4,r:.46}),PT=M.rubber('#17161b',{r:.55}),AC=M.steel('#9a93a0',{r:.3}),AM=M.glow('#ffb81c',1.35),AC2=M.glow('#ffe27a',1.55),VD=M.glow('#8cf01a',1.3),VC=M.glow('#d8ff6a',1.5),VE=M.lac('#0c3a10',{r:.35,e:'#0a5a12',s:.55}),VP=M.lac('#062008',{r:.4,e:'#04300a',s:.3}),PE=M.skin('#8fd62a',{r:.5,e:'#5fb012',s:.5}),PC=M.skin('#b6ee4c',{r:.5,e:'#86d020',s:.55}),PO=M.skin('#4a9416',{r:.5,e:'#2f7a0c',s:.4}),ES=M.iron('#6a5a4c',{m:.3,r:.62}),EE=M.iron('#40362f',{m:.3,r:.66});
 const Hd=(f,m,o)=>k.H(f,m,o),C=(f,m,o)=>k.C(f,m,{w:['chest'],...o}),reb=(f,L,add,r=.0155,m=AC)=>add(U(L.map(([x,y])=>{const z=surf(f,x,y);return at(rx(Cyl(r,.008,.004),PI/2),x,y,z+.006)})),m,{h:.0082});
 // ---------- capacete-monitor
 const ca=facetas(Loft([[-.25,.25,.2],[-.1,.3,.25],[.12,.295,.25],[.25,.235,.21],[.31,.18,.165]],3.2,.03),[plano([.27,.2,0],[.8,.55,0]),plano([-.27,.2,0],[-.8,.55,0])]);k.hd=ca;
 const ret=(w,h,r,x=0,y=-.012)=>poly([[x-w+r,y-h+r],[x+w-r,y-h+r],[x+w-r,y+h-r],[x-w+r,y+h-r]],r),vao=mk((x,y,z)=>max(ret(.214,.15,.035)(x,y),.09-z),[-.25,-.2,0,.25,.2,.5]);
 Hd(SD(.008,ca,vao),MV,{h:.0112});Hd(Skin3(ca,reg((x,y,z)=>max(abs(ret(.214,.15,.035)(x,y)-.016)-.018,.05-z)),.02,.1),CZ,{h:.0098});
 Hd(at(B(.222,.158,.02,.01),0,-.012,.088),VP);for(const s of [1,-1])Hd(at(B(.005,.14,.05,.003),s*.207,-.012,.15),VE);
 Hd(at(Ext(d2(ret(.204,.14,.03,0,0),ret(.19,.126,.03,0,0)),.006,.002),0,-.012,.114),VD,{h:.0085});Hd(at(Ext(ret(.19,.126,.03,0,0),.006,.002),0,-.012,.112),VE,{h:.0098});
 Hd(U(rng(9,i=>at(B(.186,.0028,.004,.001),0,-.118+.0265*i,.119))),PO,{h:.0082});Hd([[-.14,.075,.035],[-.165,.055,.018],[.155,-.095,.022]].map(([x,y,l])=>at(rz(B(l,.0055,.004,.002),.75),x,y,.122)),VC,{h:.0075});
 // rosto do mestre: busto em relevo dentro da tela
 const J=k.J.head,Fz=.118;k.bone('tela',[J[0],J[1]-.05,J[2]+Fz],'head');const T=(f,m,o={})=>k.add(f,m,o.b||'tela',{frame:'head',h:.0084,...o});
 const ro=SU(.03,at(sc3(S(.1),.98,1,.55),0,.012,Fz+.005),at(sc3(S(.1),1.0,.62,.56),0,-.052,Fz+.007),at(sc3(S(.04),1.1,.7,.8),0,-.092,Fz+.03));
 T(Loft([[-.14,.175,.03,Fz],[-.118,.16,.034,Fz],[-.1,.1,.036,Fz]],2.4,.015),VE);T(mir(at(rot(B(.018,.035,.012,.005),0,0,-.5),.105,-.122,Fz+.034)),PO);T(mir(at(SD(.003,B(.014,.012,.006,.004),B(.007,.006,.02,.002)),.1,-.12,Fz+.05)),PC,{h:.007});
 T(mir(at(rot(E(.02,.034,.02),0,0,-.15),.103,-.005,Fz)),PE);T(ro,PE,{h:.0092});
 T(Skin3(ro,reg((x,y,z)=>-(y-.066-.0*abs(x)+.014*cos(x*55)*(abs(x)<.07?1:0)-(abs(x)>.072?.05:0))),.012),VP);// cabelo curto
 const Z=(x,y)=>surf(ro,x,y);T(mir(Dec(ro,stroke([[.022,.038],[.05,.05]],.0032,2),.004)),PO,{h:.0066});T(mir(Tube([[.03,-.022,Z(.03,-.022),.008],[.055,-.04,Z(.055,-.04),.007],[.062,-.07,Z(.062,-.07),.003]],3)),PC,{h:.0075});
 T(SU(.008,E(.02,.018,.022,0,-.018,Z(0,-.018)+.008),mir(E(.011,.01,.013,.018,-.022,Z(.018,-.022)+.003)),Cap([0,.02,Z(0,.02)],[0,-.01,Z(0,-.01)+.008],.009,.012)),PC,{h:.0078});
 {const o=ro;k.eye(poly([[-.021,-.003],[-.012,-.011],[.014,-.01],[.022,.003],[.004,.007],[-.018,.008]],.002),VC,{on:o,x:.041,y:.016,t:.007,h:.0068});k.eye(circ(.0062),VP,{on:o,x:.041,y:.016,t:.013,h:.0058})}
 k.bone('telaT',[J[0],J[1]+.03,J[2]+Fz+.05],'tela');T(mir(Tube([[.01,.022,Z(.01,.022)+.006,.0095],[.035,.033,Z(.035,.033)+.006,.011],[.072,.055,Z(.072,.055)+.002,.006]],3)),VP,{b:'telaT',h:.0072});
 // bigode, boca cerrada e boca de festa
 T(mir(Tube([[0,-.036,Z(0,-.036)+.006,.011],[.028,-.041,Z(.028,-.041)+.006,.014],[.054,-.06,Z(.054,-.06)+.004,.009],[.06,-.076,Z(.06,-.076)+.002,.003]],4)),VP,{h:.0075});
 k.bone('telaB',[J[0],J[1]-.07,J[2]+Fz+.055],'tela');const bo=cpoly([[-.044,-.082],[-.03,-.06],[0,-.055],[.03,-.06],[.044,-.082],[.03,-.086],[0,-.084],[-.03,-.086]],4);T(Dec(ro,o2(bo,.0045),.006,1,.02),VP,{b:'telaB',h:.007});T(I(Dec(ro,bo,.011,1,.02),reg((x,y,z)=>.0026-min(abs(((x/.0155)%1+1)%1-.5)*.0155,abs(y+.071)))),VC,{b:'telaB',h:.0062});
 k.bone('telaF',[J[0],J[1]-.065,J[2]+Fz+.055],'tela');const bf=cpoly([[-.046,-.058],[0,-.064],[.046,-.058],[.034,-.088],[0,-.099],[-.034,-.088]],4);T(Dec(ro,o2(bf,.0045),.007,1,.02),VP,{b:'telaF',h:.007});T(Dec(ro,i2(bf,hp((x,y)=>-.075-y)),.012,1,.02),VC,{b:'telaF',h:.0064});T(Dec(ro,i2(bf,hp((x,y)=>y+.086)),.012,1,.02),PO,{b:'telaF',h:.0068});
 T(Cap([.085,.02,Fz+.045],[.15,.062,Fz+.03],.0085),VC,{h:.0072});T(Cap([.15,.062,Fz+.03],[.166,.072,Fz+.028],.0085,.002),VP,{h:.0068});T(Dec(ro,circ(.01,.062,-.045,.8),.003),PO,{h:.0068});
 // lâmpada de grade na testa, escotilha, aletas com filete âmbar
 {const p=[0,.205,surf(ca,0,.205)],n=[0,.45,1],V=(f,m,o)=>Hd(olha(f,p,n),m,o);V(sc3(Cyl(.105,.022,.008),1,1,.5),CE);V(at(sc3(Cyl(.086,.01,.003),1,1,.47),0,.02,0),VD,{h:.0082});V(U([-.05,-.017,.017,.05].map(x=>at(B(.0038,.005,.036,.002),x,.03,0)),[-.014,.014].map(z=>at(B(.08,.005,.0035,.002),0,.03,z))),CE,{h:.0068})}
 Hd(U(at(Cyl(.145,.02,.008),0,.325,-.02),at(Cyl(.13,.03,.01),0,.35,-.02)),MC,{h:.0098});Hd(at(Cyl(.108,.005,.002),0,.381,-.02),ME,{h:.0092});Hd(rng(6,i=>at(S(.009),.137*sin(i*PI/3),.347,-.02+.137*cos(i*PI/3))),AC,{h:.0075});
 const al=poly([[.285,-.22],[.345,-.2],[.35,.13],[.19,.33],[.165,.44],[.145,.43],[.15,.28],[.285,.12]],.006),al2=poly([[.285,-.1],[.37,-.1],[.37,.14],[.24,.3],[.2,.5],[.115,.5],[.13,.27],[.26,.1]],.006);
 Hd(mir(at(Ext(al,.055,.012),0,0,.19)),MV,{h:.0102});Hd(mir(at(Ext(al2,.075,.014),0,0,.04)),ME,{h:.0108});Hd(mir(at(Ext(poly([[.29,-.19],[.298,-.19],[.298,.125],[.163,.285],[.158,.4],[.151,.4],[.152,.28],[.29,.118]],.0012),.058,.002),0,0,.193)),AM,{h:.0078});Hd(mir(at(Ext(poly([[.2,.32],[.21,.33],[.185,.47],[.175,.47]],.0015),.079,.002),0,0,.04)),AM,{h:.0078});
 Hd(mir(at(B(.05,.11,.1,.02),.31,-.03,-.1)),CZ);Hd(mir(U([.03,-.015,-.06].map(y=>at(B(.012,.0125,.045,.004),.355,y,-.09)))),VD,{h:.008});
 // proteções do queixo, com rebites
 {const q=poly([[.13,-.3],[.24,-.325],[.335,-.2],[.28,-.15],[.205,-.17]],.008);Hd(mir(at(ry(Ext(q,.035,.012),.22),.0,0,.235)),MC,{h:.0098});Hd(mir(U(...[[.235,-.2],[.205,-.275]].map(([x,y])=>at(rx(Cyl(.0145,.01,.004),PI/2),x,y,.27-x*.22+.022)))),AC,{h:.0078})}
 // nuca: exaustor
 Hd(at(B(.15,.1,.03,.015),0,.03,-.25),CE);Hd(U(rng(4,i=>at(B(.12,.0095,.02,.004),0,-.03+.04*i,-.272))),AC,{h:.0082});
 k.C(fole(Loft([[1.52,.2,.18],[1.72,.19,.175]],2,.02),60,.008),PT,{w:['chest','head'],soft:.1});
 // ---------- tronco facetado
 const t=Loft([[.98,.245,.19],[1.08,.28,.215],[1.24,.37,.255],[1.4,.43,.28],[1.52,.42,.265],[1.61,.33,.23],[1.67,.25,.2]],2.9,.04);k.ts=t;C(groove(t,(x,y,z)=>abs(abs(atan(x,z))-1.57)*.3,.013,.008),MV,{h:.0118});function atan(x,z){return Math.atan2(x,z)}
 const pl=(p,m,th=.03,o={})=>C(Dec(t,m2(p),th,1,.03),m,{h:.0102,...o});
 pl(poly([[.1,1.62],[.25,1.6],[.37,1.52],[.345,1.44],[.19,1.42],[.085,1.49]],.008),MC,.045);pl(poly([[.14,1.395],[.185,1.405],[.375,1.43],[.39,1.37],[.3,1.25],[.19,1.24],[.15,1.28]],.008),CZ,.038);
 {const v=m2(poly([[0,1.66],[.085,1.66],[.13,1.6],[.06,1.45],[0,1.45]],.006));C(Dec(t,v,.046,1,.03),CE,{h:.0098});const lo=i2(o2(v,-.008),poly([[-.13,1.58],[.13,1.58],[.13,1.44],[-.13,1.44]],.002));C(Dec(t,i2(lo,u2(...[-.1,-.03,.04,.11].map(q=>stroke([[q-.12,1.62],[q+.06,1.4]],.0155,1)))),.06,1,.03),CZ,{h:.0088});const z=surf(t,0,1.63)+.055;C(at(B(.085,.032,.02,.01),0,1.63,z),MC,{h:.0095});C(U([-.045,0,.045].map(x=>at(B(.014,.02,.012,.004),x,1.63,z+.018))),PT,{h:.0082})}
 reb(off(t,.038),[[.34,1.4],[.235,1.31]].flatMap(([x,y])=>[[x,y],[-x,y]]),C,.0165);
 // farol âmbar gradeado e dois botões giratórios
 {const n=[0,-.06,1],p=toca(t,[0,1.3,0],n,.9),V=(f,m,o)=>C(olha(f,p,n),m,o);V(SU(.01,Cyl(.16,.04,.012),at(Tor(.135,.027),0,.045,0)),MC,{h:.01});V(at(sc3(S(.112),1,.34,1),0,.035,0),AM,{h:.0092});V(at(sc3(S(.062),1,.34,1),0,.055,0),AC2,{h:.0085});V(U([-.075,-.038,0,.038,.075].map(x=>{const h=Math.sqrt(.112**2-x*x);return at(B(.0052,.006,h,.002),x,.066-.9*x*x*3,0)})),ME,{h:.0075})}
 for(const s of ['L','R']){const g=LADO[s],n=[g*.28,-.25,1],p=toca(t,[0,1.16,0],[g*.62,0,1],.9),b='botao'+s;C(olha(SU(.006,Cyl(.066,.026,.008),at(Tor(.053,.013),0,.026,0)),p,n),ME,{h:.0092});k.bone(b,[p[0]+n[0]*.04,p[1]+n[1]*.04,p[2]+.04],'chest');k.add(olha(U(at(Cyl(.036,.018,.005),0,.035,0),at(B(.0125,.02,.034,.005),0,.055,0)),p,n),AC,b,{world:1,h:.0082})}
 C(mir(Dec(t,u2(poly([[.255,1.12],[.305,1.135],[.3,1.115],[.255,1.1]],.003),poly([[.25,1.08],[.295,1.095],[.29,1.075],[.25,1.06]],.003)),.02,1,.02)),VD,{h:.008});
 // costas: motor com escapes e radiador
 C(at(B(.21,.17,.07,.03),0,1.4,-.28),CZ);C(U(rng(5,i=>at(B(.15,.0115,.03,.005),0,1.29+.055*i,-.335))),AC,{h:.0085});C(mir(U(at(Cyl(.05,.15,.012),.25,1.5,-.27),at(Cyl(.06,.02,.008),.25,1.64,-.27))),CE);C(mir(at(Cyl(.036,.01,.003),.25,1.655,-.27),AM),AM,{h:.0085});
 // ---------- cinto com fivela-engrenagem, bacia
 k.W(fole(Loft([[.9,.22,.18],[1.04,.235,.185]],2.3,.02),70,.007),PT,{w:['hips','chest'],soft:.08});
 {const c=Loft([[.85,.3,.235],[.97,.3,.235]],3,.014);k.W(c,CZ,{h:.0105});k.W(mir(at(B(.045,.075,.04,.01),.21,.91,.222)),CE);k.W(mir(at(ry(B(.05,.07,.09,.014),.0),.29,.91,0)),CE);k.W(mir(at(B(.032,.011,.012,.003),.145,.91,surf(c,.145,.91)+.006)),VD,{h:.0078});
  const z=surf(c,0,.91),oc=poly(rng(8,i=>{const a=(i+.5)*PI/4;return [.122*sin(a),.08*cos(a)]}),.004);k.W(at(Ext(oc,.03,.01),0,.91,z+.01),MC,{h:.0098});k.W(at(Ext(o2(oc,-.018),.008,.003),0,.91,z+.038),CE,{h:.0088});
  k.W(at(Ext(u2(d2(circ(.05,-.03,0),circ(.033,-.03,0),poly([[-.02,-.016],[.03,-.04],[.03,.04],[-.02,.016]])),...rng(6,i=>{const a=PI/2+.35+i*.5;return t2(poly([[-.0075,.042],[.0075,.042],[.0055,.063],[-.0055,.063]]),-.03,0,a-PI/2)}),stroke([[.03,.044],[.03,-.046]],.0092,1),stroke([[.076,.044],[.036,.0],[.078,-.046]],.0092,1)),.01,.002),0,.91,z+.05),AC,{h:.0062});
  k.W(at(Ext(poly([[-.11,.85],[.11,.85],[.07,.68],[-.07,.68]],.008),.05,.014),0,0,.13),CE);k.W(Loft([[.66,.1,.13],[.74,.2,.17],[.86,.24,.19]],2.5,.03),PT)}
 // ---------- braços e pernas
 if(!k.done)k.fin();for(const s of ['L','R']){const g=LADO[s],A=k.J['arm'+s],F=k.J['fore'+s],H=k.J['hand'+s],a=(f,m,b='arm',o={})=>k.add(f,m,b+s,{world:1,h:.0108,...o});k.seg['arm'+s]=[A,F];k.seg['fore'+s]=[F,H];
  a(fole(Tube([[A[0]-g*.14,A[1]+.01,A[2],.12],[...A,.115],[...F,.095],[...meio(F,H,.3),.095]],3),75,.007,[1,1,0]),PT,'arm',{w:['arm'+s,'fore'+s],soft:.08});
  // ombreira: calota lilás, aro cinza e luz âmbar
  const o=SU(.03,E(.215,.2,.21,A[0]+g*.05,A[1]+.05,A[2]),B(.13,.1,.17,.06,A[0]+g*.06,A[1]+.01,A[2])),cx=(y)=>reg((x,yy,z)=>A[1]+y-yy+(x-A[0])*g*-.2);a(I(D(SI(.012,facetas(o,[[g*.8,.6,0],[g*.55,.45,.7],[g*.55,.45,-.7],[0,.75,.66],[0,.75,-.66],[g*1,.05,0],[g*.7,.05,.71],[g*.7,.05,-.71],[0,.1,1],[0,.1,-1],[0,1,0]].map(n=>plano([A[0]+g*.05+n[0]*.198,A[1]+.05+n[1]*.184,A[2]+n[2]*.192],n))),cx(-.09)),off(o,-.05))),MV);a(Skin3(o,reg((x,y,z)=>max(abs(cx(-.035)(x,y,z))-.055)),.026),CZ);a(Skin3(o,reg((x,y,z)=>max(abs((x-A[0])*g+.06)-.032,A[1]-.0-y)),.024),CZ);
  for(const n of [[g*.55,-.12,1],[g*1,-.12,-.1]]){const p=toca(off(o,.024),[A[0]+g*.05,A[1]+.0,A[2]],n,.6);a(olha(B(.055,.008,.016,.005),p,n),AM,'arm',{h:.0085});a(olha(SD(.004,B(.068,.01,.028,.006),B(.057,.05,.018,.005)),p,n),CE,'arm',{h:.0088})}
  {const n=[g*-.0,.12,1],p=toca(off(o,.024),[A[0]-g*.03,A[1]+.02,A[2]],n,.6);a(olha(Cyl(.018,.01,.004),p,n),AC,'arm',{h:.008})}
  a(prisma(A,F,g,[[.38,.125],[.48,.148],[.8,.14],[.86,.125]],8),MV);
  // antebraço: cilindro facetado, punho cinza, caixa de ferramentas e barra âmbar
  const f=prisma(F,H,g,[[-.02,.13],[.1,.17],[.5,.178],[.8,.162],[.9,.15]],8);a(f,MV,'fore');a(tira(f,F,H,g,(x,y)=>abs(y-.285)-.042,.018),CZ,'fore');
  {const q=meio(F,H,.38),n=[g,.0,.25],p=toca(f,q,n,.5);a(olha(B(.055,.032,.11,.012),p,n),CE,'fore');a(olha(at(B(.014,.01,.062,.004),0,.034,0),p,n),AM,'fore',{h:.0085})}
  a(SU(.01,at(rot(B(.07,.085,.085,.02),0,0,g*.3),F[0]+g*.11,F[1]-.01,F[2]-.02)),MC,'fore');a(at(rot(B(.01,.03,.045,.004),0,0,g*.3),F[0]+g*.18,F[1]+.01,F[2]-.02),PT,'fore',{h:.0088});{const n=[g*-.2,0,1],p=toca(f,meio(F,H,.35),n,.5);a(olha(Cyl(.016,.01,.004),p,n),AC,'fore',{h:.008})}
  maoSeg(k,s,MC,PT,{curl:s==='L'?.95:1.1,r:.04,pt:.84,len:.84,w:1.04,n:4,mp:MV});
  // pernas
  const L=k.J['leg'+s],K=k.J['shin'+s],P=k.J['foot'+s];k.seg['leg'+s]=[L,K];k.seg['shin'+s]=[K,P];a(Tube([[...L,.13],[...K,.11],[...meio(K,P,.6),.11]],3),PT,'leg',{w:['leg'+s,'shin'+s],soft:.06});
  a(prisma(L,K,g,[[-.24,.12,.15],[-.02,.18,.19],[.42,.19,.195],[.72,.16,.17]],8,{q:.03}),MV,'leg');
  {const q=[K[0]+g*.005,K[1]+.015,K[2]+.03];a(at(SU(.01,I(B(.145,.1,.15,.03),rx(B(.2,.13,.13,.02),PI/4)),B(.12,.07,.155,.02)),...q),CZ,'shin');a(at(rz(Cyl(.055,.165,.012),PI/2),...q),CE,'shin');a(at(rz(Cyl(.03,.175,.006),PI/2),...q),AC,'shin',{h:.0085});a(at(B(.05,.011,.01,.003),q[0],q[1]-.045,q[2]+.153),CE,'shin',{h:.0085})}
  const ca=prisma([P[0]-g*.04,.5,.015],[P[0],.27,.04],g,[[0,.125,.14],[.16,.15,.165],[.58,.19,.21],[1,.205,.235]],8);a(ca,MV,'shin');{const n=[0,.2,1],p=toca(ca,[P[0]-g*.01,.375,.03],n,.6);a(olha(SD(.004,B(.085,.012,.026,.006),B(.07,.05,.016,.004)),p,n),CE,'shin',{h:.0088});a(olha(B(.068,.008,.013,.004),p,n),AM,'shin',{h:.0085})}
  {const n=[g,.12,.25],p=toca(ca,[P[0],.39,.02],n,.6);a(olha(SU(.005,Cyl(.034,.01,.004)),p,n),CE,'shin',{h:.0085});a(olha(B(.008,.014,.02,.003),p,n),AM,'shin',{h:.0078})}
  // ---- esteira: capota, rodas, elos em quatro trechos que se emendam
  const X=P[0],yc=.13,R=.1,zf=.225,zt=-.115,wm=.178,b=(f,m,n,o={})=>k.add(f,m,n,{world:1,h:.0098,...o});
  const cp=SI(.012,Loft([[.15,.212,.3,.02,X],[.24,.212,.295,.02,X],[.31,.195,.26,.02,X],[.35,.17,.215,.02,X]],3.4,.025),reg((x,y,z)=>.17+.035*max(0,1-((z-.03)/.2)**2)+.045*Q.ss(.16,.28,z)-y));b(cp,MV,'foot'+s);b(Skin3(cp,reg((x,y,z)=>max(y-.25-.045*Q.ss(.16,.28,z),.02-abs(z-.0)*.2)),.02),CZ,'foot'+s);{const n=[g*.25,.35,1],p=toca(off(cp,.0),[X+g*.07,.25,.04],n,.6);b(olha(Cyl(.016,.01,.004),p,n),AC,'foot'+s,{h:.008})}
  b(at(B(.095,.06,.17,.03),X,yc,(zf+zt)/2),PT,'foot'+s);
  const elo=(x,y,z,a)=>U([-1,1].map(q=>at(rx(B(wm/2-.007,.0165,.036,.006),a),x+q*wm/2,y,z))),liga=(y,z,a)=>at(rx(B(wm*.94,.009,.046,.004),a),X,y,z);
  const nF='elosF'+s,nT='elosT'+s,nB='elosB'+s,nC='elosC'+s;k.bone(nF,[X,yc,zf],'foot'+s);k.bone(nT,[X,yc,zt],'foot'+s);k.bone(nB,[X,yc-R,0],'foot'+s);k.bone(nC,[X,yc+R,0],'foot'+s);
  const arco=(z0,ini,bo)=>{const E_=[],G=[];for(let i=0;i<4;i++){const t=ini+(i+.5)*PI/4,y=yc-R*cos(t),z=z0+R*sin(t);E_.push(elo(X,y,z,-t));G.push(liga(y+.012*cos(t),z-.012*sin(t),-t))}b(E_,ES,bo,{h:.0092});b(G,EE,bo,{h:.0098})};arco(zf,0,nF);arco(zt,PI,nT);
  for(const [y,bo,a,q] of [[yc-R,nB,0,1],[yc+R,nC,PI,-1]]){b(rng(4,i=>elo(X,y,zt+(i+.5)*.085,a)),ES,bo,{h:.0092});b(rng(4,i=>liga(y+q*.012,zt+(i+.5)*.085,a)),EE,bo,{h:.0098})}
  [zf,zf-.113,zt+.113,zt].forEach((z,i)=>{const n='roda'+s+(i+1);k.bone(n,[X,yc,z],'foot'+s);const r=i%3?.053:.07,y=i%3?yc-.02:yc;b(at(rz(Cyl(r,wm*.97,.01),PI/2),X,yc,z),CE,n,{h:.0095});b(at(rz(U(Tor(r*.72,.0085,0,wm*.97,0),Tor(r*.72,.0085,0,-wm*.97,0),Cyl(r*.34,wm*1.03,.006)),PI/2),X,yc,z),AC,n,{h:.0085});b(U(rng(4,j=>{const a=j*PI/2;return [1,-1].map(q=>at(S(.0085),X+q*wm*.975,yc+r*.5*sin(a),z+r*.5*cos(a)))}).flat()),AC,n,{h:.0075})})}
 // ---------- poder: chave de impacto feita de energia âmbar em volta de uma engrenagem
 const en=Ext(u2(d2(circ(.11),circ(.05)),...rng(8,i=>t2(poly([[-.024,.1],[.024,.1],[.016,.15],[-.016,.15]],.003),0,0,i*PI/4))),.035,.008);k.Pw(en,MC,{h:.0098});k.Pw(S(.045),AM,{h:.0095});k.bone('gira',k.J.power,'power');k.add(rng(6,i=>{const a=i*PI/3;return at(rz(B(.03,.01,.01,.004),-a),.2*sin(a),.2*cos(a),0)}),AM,'gira',{h:.0085});
 k.oculto=[...(k.oculto||[]),'telaF'];
 k.meta={weight:1.7,len:1,em:['#8cf01a','#ffb81c'],step:1,shape:'bit',idle:'breath',power:'slam',prank:'think',win:'flex',brake:'heel',fin:'smash',enter:'fall',secreta:'ck-secret-jj-001',ph:.33};
}
