// Revisão artística das 13: máquinas e criaturas. Medidas tiradas das referências aprovadas.
import * as P from './heroi.mjs';const {Q,M,T,local,rng,surf,sheet,CK,selo,disco,aro,meio,oct,cone,toca,olha,trama,medidas,membro,tira,nucleo,par,risco,maoSeg,aba,calcado,dist,emissor,elip,fole,feixe,galho,facetas,plano}=P;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc,sc3,mir,off,Tube,Loft,Ext,Puff,Skin3,Dec,reg,mk,lerp,ss,poly,cpoly,circ,star,stroke,u2,d2,m2,i2,o2,t2,groove:sulco0}=Q;const groove=(f,g,w=.012,d=.012)=>sulco0(f,g,max(w,.0118),d);/* sulco nunca mais fino que a malha: abaixo disso ele vira pontilhado */const {PI,sin,cos,hypot,max,min,abs,exp,sqrt,atan2}=Math;
const dois=(...f)=>mir(U(f.flat()));
export default {
66(k){ // SOUNDMASTER: cabeça larga de alienígena com três bocas de som, ombros e antebraços blindados, calças de sino com emissores, foles à mostra
 medidas(k,{head:[0,2.32,0],armL:[.46,1.86,-.01],foreL:[.565,1.53,0],handL:[.66,1.13,.05],legL:[.17,1.16,0],shinL:[.235,.82,.01],footL:[.33,.2,.02],hips:[0,1.24,0],chest:[0,1.5,0],power:[-1,1.8,.5]},{hs:.9,footY:.3});
 const AZ=M.paint('#1d3fd6',{r:.3,m:.18,g0:.72,g1:1.12}),AZ2=M.paint('#1630a8',{r:.34,m:.18}),PT=M.rubber('#17181f',{r:.5}),PL=M.paint('#1e2029',{r:.34}),FO=M.rubber('#24262e',{r:.62}),VD=M.glow('#a8f211',.95),VC=M.glow('#dcff6a',1.25),ES=M.lac('#0b0c11',{r:.4}),CZ=M.iron('#4a4d57',{m:.4,r:.4}),L=[M.glow('#08a7a6',.75),M.glow('#0fc4bd',.85),M.glow('#22dccf',.95),M.glow('#55f2e2',1.1),M.glow('#a8fff3',1.35)],ml={aro:PL,luz:L};
 const H=(f,m,o)=>k.H(f,m,o),C=(f,m,o)=>k.C(f,m,o);
 // ---- cabeça: disco largo, testa com alto-falante, viseira escura no meio, orelhas que são caixas de som
 const hd=SU(.05,E(.335,.235,.315,0,.02,0),E(.2,.13,.2,0,-.13,.07));k.hd=hd;
 const face=Loft([[-.262,.12,.1,.1],[-.2,.215,.19,.07],[-.1,.305,.27,.03],[.02,.345,.315,0],[.14,.3,.285,-.01],[.235,.18,.18,-.02],[.27,.08,.08,-.02]],2.25,.05);k.hd=face;
 k.H(groove(groove(face,(x,y,z)=>z<0?1:abs(abs(x)-.25+.1*max(0,.1-y))+max(0,-.16-y)*4,.005,.01),(x,y,z)=>z<.05?1:abs(y+.15-.06*max(0,abs(x)-.1))+max(0,abs(x)-.2)*3,.005,.01),AZ,{h:.0092});
 k.H(Dec(face,cpoly([[-.062,.2],[.062,.2],[.066,.06],[.05,-.06],[.058,-.118],[-.058,-.118],[-.05,-.06],[-.066,.06]],3),.006,1,.03),PT,{h:.008});
 k.H(Skin3(face,reg((x,y,z)=>max(.215+.1*max(0,y)-abs(x)+.25*max(0,z-.12),.0-z*.0+(z<-.24?.1:-1))),.012),PT,{h:.0095});
 {const al=cpoly([[-.088,-.028],[-.05,.026],[.012,.07],[.07,.082],[.096,.05],[.088,.0],[.045,-.05],[-.02,-.07],[-.07,-.06]],5),o={x:.158,y:.005,a:.12};k.eye(o2(al,.02),ES,{...o,t:.016});k.eye(al,VD,{...o,t:.021});k.eye(t2(al,.008,.006,0,.62),VC,{...o,t:.0265});k.eye(t2(al,.02,.014,0,.28),M.glow('#f6ffd0',1.5),{...o,t:.031,h:.006})}
 k.H(Dec(face,cpoly([[-.052,-.122],[0,-.116],[.052,-.122],[.04,-.136],[-.04,-.136]],3),.012,1,.03),VD,{h:.0062});k.H(SU(.008,Dec(face,cpoly([[-.125,-.148],[-.06,-.14],[.06,-.14],[.125,-.148],[.1,-.215],[.045,-.245],[-.045,-.245],[-.1,-.215]],2),.022,1,.04)),AZ,{h:.0085});k.mouth(cpoly([[-.04,-.185],[.04,-.185],[.028,-.204],[-.028,-.204]],3),L[3],{on:face,t:.03,h:.006});k.H(risco(face,[[-.062,-.178],[-.05,-.214],[0,-.222],[.05,-.214],[.062,-.178]],.0035,.0245),ES,{h:.0055});
 emissor(k,H,[0,.185,.185],[0,.6,.8],.165,.115,ml,{e:.05});for(const s of [1,-1]){k.H(at(rz(SU(.02,Cyl(.195,.045,.03),at(Cyl(.175,.04,.02),0,.03,0)),-s*PI/2+s*.06),s*.285,.03,-.015),PL,{h:.0098});emissor(k,H,[s*.345,.032,-.015],[s,.06,.12],.145,.165,ml,{e:.045,g:0})}
 k.H(SU(.02,E(.14,.1,.05,0,.06,-.3),B(.09,.03,.04,.012,0,-.1,-.27)),PL,{h:.0105});
 // ---- pescoço de fole e gola
 k.seg.head=[[0,2.12,0],[0,2.5,0]];k.add(fole(Loft([[1.9,.16,.15],[2.0,.118,.115],[2.12,.11,.108],[2.2,.14,.13]],2,.02),95,.009),FO,'chest',{w:['chest','head'],soft:.24,h:.0095});k.seg.head=undefined;
 C(SI(.01,D(Loft([[1.86,.25,.2,-.02],[1.98,.2,.17,-.02],[2.045,.19,.165,-.02]],2.1,.02),Loft([[1.84,.16,.13,-.01],[2.1,.155,.135,-.01]],2,.02)),reg((x,y,z)=>y-2.0-.0*x-max(0,-z)*.3)),PL,{h:.0105});
 // ---- peito: placa larga em cima que afina, dois emissores inclinados e selo em cruz
 const t=SU(.03,Loft([[1.5,.13,.13,.02],[1.58,.19,.175,.02],[1.72,.31,.225,.01],[1.86,.34,.215,0],[1.96,.26,.17,-.015],[2.01,.16,.12,-.02]],2.6,.04),mir(E(.14,.085,.08,.16,1.83,.13)));k.ts=t;
 C(groove(groove(t,(x,y,z)=>z<.0?1:abs(y-1.7-.42*hypot(x,.05))+(abs(x)<.06?1:0),.006,.009),(x,y,z)=>z>-.04?1:min(abs(x)+.0,abs(abs(x)-.18)),.008,.011),AZ,{h:.0105});
 C(Dec(t,cpoly([[-.1,1.655],[.1,1.655],[.14,1.6],[.07,1.53],[-.07,1.53],[-.14,1.6]],2),.018,1,.03),AZ2,{h:.0095});
 for(const s of [1,-1]){const n=[s*.5,-.12,.9],p=toca(t,[s*.18,1.68,-.02],n,.6);emissor(k,C,p,n,.135,.1,ml,{e:.055,g:s*.6})}
 {const zt=surf(t,0,1.845),q=f=>at(f,0,1.845,zt);C(q(at(Ext(cpoly([[0,.045],[.115,.125],[.045,0],[.1,-.12],[0,-.045],[-.1,-.12],[-.045,0],[-.115,.125]],1),.022,.008),0,0,.005)),CZ,{h:.0078});selo(k,C,[0,1.845,zt+.018],.078,{aro:CZ,fundo:M.glow('#3c6a05',.35),letra:VC},{e:.02,t:1.08})}
 // costas: caixa de som e cabos
 C(SU(.015,B(.15,.13,.045,.03,0,1.76,-.215)),PL,{h:.0115});emissor(k,C,[0,1.765,-.258],[0,0,-1],.095,.095,ml,{e:.03,an:[.84,.6,.36]});
 // ---- cintura de fole e bacia
 k.seg.hips=[[0,1.1,0],[0,1.36,0]];k.seg.chest=[[0,1.52,0],[0,2,0]];k.C(fole(Loft([[1.3,.15,.13],[1.42,.135,.12],[1.56,.16,.14]],2,.02),95,.0095),FO,{w:['hips','chest'],soft:.16,h:.0098});
 const b=Loft([[1.02,.07,.1,.0],[1.1,.15,.15],[1.2,.225,.175],[1.32,.215,.165],[1.38,.16,.14]],2.4,.03);k.W(b,PT,{h:.0115});k.W(SI(.01,off(b,.028),reg((x,y,z)=>max(.072-.25*max(0,y-1.2)-abs(x),y-1.375,1.06+.35*max(0,abs(x)-.1)-y))),AZ,{h:.0105});for(const s of [1,-1])emissor(k,(f,m,o)=>k.W(f,m,o),toca(b,[s*.1,1.3,0],[s*.72,.1,.7],.5).map((v,i)=>v+[s*.72,.1,.7][i]*.022),[s*.72,.1,.7],.075,.092,ml,{e:.045,an:[.84,.6,.36]});
 // ---- foles de braços e coxas
 nucleo(k,FO,{br:.082,bp:.075,pr:.115,pp:.1});
 {const fx=(a,b)=>b.map((v,i)=>(v-a[i])/dist(a,b));for(const s of ['L','R']){const A=k.J['arm'+s],F=k.J['fore'+s],L1=k.J['leg'+s],K=k.J['shin'+s];for(const q of k.parts){if(q.g===k['sl'+s])q.g=fole(q.g,92,.0085,fx(A,F));if(q.g===k['lg'+s])q.g=fole(SU(.03,q.g,membro(L1,K,s==='L'?1:-1,[[-.05,.12,.12],[.35,.138,.14],[.8,.115,.12]])),80,.009,fx(L1,K))}}}
 // ---- ombros: bloco azul com emissor para fora, aleta escura atrás e parafuso
 {const [x,y,z]=k.J.armL,o=at(rz(SU(.012,B(.135,.155,.15,.05),at(rz(B(.1,.1,.13,.04),.35),.03,.06,0)),.16),x+.075,y-.01,z);k.pair(groove(o,(X,Y,Z)=>Z<0?1:abs((X-x-.02)+.3*(Y-y)),.006,.01),AZ,'armL',{h:.0108});k.pair(at(rz(SI(.01,D(E(.19,.21,.15),E(.165,.18,.2,-.03,-.03,.06)),reg((a,b,c)=>.02-b)),.1),x+.05,y+.02,z-.05),PL,'armL',{h:.0108});const nx=[.72,.12,.62];for(const s of ['L','R']){const g=s==='L'?1:-1,p=toca(s==='L'?o:Q.flipX(o),[g*(x+.075),y,z],[g*nx[0],nx[1],nx[2]],.5);emissor(k,(f,m,q)=>k.add(f,m,'arm'+s,{world:1,...q}),p,[g*nx[0],nx[1],nx[2]],.128,.158,ml,{e:.055,g:g*.15})}k.pair(at(rx(Cyl(.018,.012,.004),PI/2),x-.045,y-.07,z+.152),ES,'armL',{h:.0075})}
 // ---- antebraços: concha azul grande que cobre o dorso da mão, com emissor e cabo
 {const pr=[[-.16,.05,.06,.05,-.02],[.0,.125,.13,.035,0],[.3,.165,.165,.04,0],[.62,.165,.165,.05,0],[.95,.13,.14,.07,-.01],[1.24,.06,.08,.11,-.03]];const F={};par(k,'fore',AZ,(s,sg,a,b)=>{const m=membro(a,b,sg,pr,2.3);F[s]=SD(.015,m,membro(a,b,sg,[[-.4,.1,.1],[.1,.095,.1],[.6,.1,.11,-.01,0],[1.0,.14,.16,-.035,.03],[1.5,.2,.22,-.06,.05]],2.2));return groove(F[s],local(a,b,sg,(x,t,f,l)=>f<0?1:abs(x+.055-.16*max(0,t-.3)),.5),.006,.01)},{h:.0108});
  for(const s of ['L','R']){const g=s==='L'?1:-1,a=k.J['fore'+s],b2=k.J['hand'+s],c=meio(a,b2,.42),n=[g*.74,.08,.66],p=toca(F[s],[c[0]+g*.06,c[1],c[2]],n,.4);emissor(k,(f,m,q)=>k.add(f,m,'fore'+s,{world:1,...q}),p,n,.128,.17,ml,{e:.055,g:-g*.1});const A=k.J['arm'+s];k.seg['arm'+s]=[A,a];k.seg['fore'+s]=[a,b2];k.add(fole(Tube([[A[0]+g*.12,A[1]-.04,-.14,.024],[A[0]+g*.24,A[1]-.13,-.17,.024],[a[0]+g*.2,a[1]-.02,-.15,.024],[a[0]+g*.13,a[1]-.12,-.1,.024]],5),150,.004),FO,'arm'+s,{w:['arm'+s,'fore'+s],soft:.2,h:.0088});k.add(at(Cyl(.036,.045,.008),a[0]+g*.14,a[1]-.09,-.105),PL,'fore'+s,{world:1,h:.0092})}}
 for(const s of ['L','R'])maoSeg(k,s,PL,PT,{curl:1.25,r:.036,pt:.6});
 // ---- joelheiras e calças de sino em três camadas
 {const pr=(y0,y1,r0,r1,o)=>Loft([[y0,r0,r0*1.05,o],[y1,r1,r1*1.05,o]],2.3,.02),[x,y,z]=k.J.shinL;k.pair(SD(.01,at(SU(.01,Loft([[-.09,.11,.12,.015],[.0,.135,.145,.02],[.1,.15,.15,.02]],3,.025)),x,y,z),at(E(.11,.06,.2),x-.01,y+.13,z+.12)),AZ,'shinL',{world:1,h:.0105});k.pair(at(rx(Cyl(.02,.012,.004),PI/2),x-.055,y-.02,z+.15),ES,'shinL',{world:1,h:.0075});
  const f=k.J.footL,px=t=>lerp(x,f[0],t),P2=(y0,y1,r0,r1,u)=>at(Loft([[y0,r0,r0*1.06],[lerp(y0,y1,.5),(r0+r1)/2*1.03,(r0+r1)/2*1.08],[y1,r1,r1*1.05]],2.5,.03),px(u),0,.02);
  k.pair(fole(Tube([[x,.72,.01,.1],[px(.5),.5,.02,.14],[f[0],.26,.02,.17]],3),82,.009),FO,'shinL',{world:1,h:.0115});const c1=P2(.53,.69,.185,.125,.3),c2=P2(.335,.49,.222,.185,.62);k.pair(groove(c1,(a,b,c)=>c<0?1:abs(a-x+.07),.006,.009),AZ,'shinL',{world:1,h:.0108});k.pair(groove(c2,(a,b,c)=>c<0?1:abs(a-x+.05),.006,.009),AZ,'shinL',{world:1,h:.0108});
  for(const s of ['L','R']){const g=s==='L'?1:-1,n=[g*.3,.22,.92];emissor(k,(q,m,o)=>k.add(q,m,'shin'+s,{world:1,...o}),[g*(px(.45)+.06),.565,.185],n,.142,.152,ml,{e:.06,g:-g*.2});}
  const bt=SU(.03,Loft([[-.155,.19,.23,.03],[-.06,.2,.235,.03],[.04,.19,.2,.01],[.1,.17,.175,0]],2.6,.03),E(.17,.08,.17,0,-.09,.14));k.bt=bt;k.pair(groove(SI(.01,bt,Q.Pl(0,-1,0,.15)),(a,b,c)=>c<0?1:abs(a+.05)+max(0,-.1-b)*3,.006,.01),AZ,'footL',{h:.0112});k.pair(SI(.008,off(bt,.01),reg((a,b,c)=>abs(b+.15)-.035)),PT,'footL',{h:.0112});for(const s of ['L','R']){const g=s==='L'?1:-1;emissor(k,(q,m,o)=>k.add(q,m,'foot'+s,o),[g*.03,.045,.19],[g*.1,.5,.86],.108,.1,ml,{e:.055,an:[.84,.66,.48,.28]})}}
 // poder: onda sonora em três aros com nota
 k.Pw(rx(Tor(.15,.02),PI/2),L[2],{h:.01});k.Pw(rx(Tor(.215,.011),PI/2),L[1],{h:.009});k.Pw([at(rot(E(.042,.032,.03),0,0,.4),-.055,-.06),at(rot(E(.042,.032,.03),0,0,.4),.05,-.035),Cap([-.018,-.05,0],[-.018,.07,0],.011),Cap([.088,-.025,0],[.088,.095,0],.011),Cap([-.018,.07,0],[.088,.095,0],.018)],VC,{h:.0085});
 k.traco={J:{head:[0,1.98,.02],armL:[.46,1.4,0],foreL:[.66,1.1,.02],handL:[.78,.82,.12],legL:[.2,.82,0],shinL:[.275,.59,.01],footL:[.34,.17,.01],hips:[0,.84,0],chest:[0,1.1,0]},cab:1.2,br:1,an:1,co:1.02,mao:1.2,pe:.93,tz:.85};
 k.meta={weight:1,len:1,em:['#18d8d0','#a6ff1e'],step:1.05,shape:'note',idle:'bob',power:'cast',prank:'dance',win:'dance',brake:'slide',fin:'push',enter:'spinin',ph:.15}},
};
