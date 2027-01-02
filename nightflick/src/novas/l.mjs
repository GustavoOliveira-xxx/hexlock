// Revisão artística das 13: armaduras e autômatos. Cada corpo nasce das medidas da sua referência.
import * as P from './heroi.mjs';const {Q,M,T,local,rng,surf,sheet,CK,selo,disco,aro,meio,oct,cone,toca,olha,medidas,membro,tira,nucleo,par,risco,maoSeg,aba,calcado,dist,emissor,elip,fole,galho}=P;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc,sc3,mir,flipX,off,Tube,Loft,Ext,Puff,Skin3,Dec,reg,mk,lerp,ss,poly,cpoly,circ,star,stroke,u2,d2,m2,i2,o2,t2,groove:sulco0}=Q;const groove=(f,g,w=.012,d=.012)=>sulco0(f,g,max(w,.0118),d);/* sulco nunca mais fino que a malha: abaixo disso ele vira pontilhado */const {PI,sin,cos,hypot,max,min,abs,exp,sqrt,atan2}=Math;
const fen=(y,p,w)=>abs(((y/p)%1+1)%1-.5)*p-w;
export default {
51(k){ // ROVER RIDER: armadura de exploração pesada, elmo laranja de máscara dourada, três reatores no peito, punhos-canhão e propulsores nas costas e nas botas
 medidas(k,{head:[0,2.2,.03],armL:[.56,1.98,-.02],foreL:[.72,1.66,0],handL:[.82,1.16,.08],legL:[.21,1.24,0],shinL:[.27,.98,.02],footL:[.33,.27,.0],hips:[0,1.34,0],chest:[0,1.6,0],power:[-1.35,1.9,.5]},{hs:1.05,footY:.3});
 const OR=M.paint('#d9560c',{r:.36,m:.15,g0:.76,g1:1.12}),OE=M.paint('#a83a08',{r:.4,m:.2}),AM=M.paint('#e0b010',{r:.3,m:.3}),AE=M.paint('#c98a0a',{r:.38,m:.25}),CZ=M.steel('#6c686c',{m:.45,r:.4}),CM=M.steel('#4e4a50',{m:.45,r:.44}),CE=M.steel('#3a373e',{m:.4,r:.48}),PT=M.rubber('#1b1a20',{r:.55}),L=[M.glow('#35b9dd',.8),M.glow('#7fe3f5',1.0),M.glow('#b5f3ff',1.2),M.glow('#e4fdff',1.5)],ml={aro:CZ,luz:L};
 const H=(f,m,o)=>k.H(f,m,o),C=(f,m,o)=>k.C(f,m,o);
 // ---- elmo
 const c=SU(.05,E(.275,.3,.3,0,.25,-.01),Loft([[-.13,.125,.1,.12],[-.07,.175,.17,.085],[.05,.24,.255,.03],[.2,.275,.295,0]],2.6,.04));k.hd=c;
 H(groove(groove(c,(x,y,z)=>z>.16?1:abs(z+.02-.25*(y-.2)),.006,.01),(x,y,z)=>z<.1?1:abs(abs(x)-.085)+max(0,-.0-y)*0+(y>.38?0:1),.005,.008),OR,{h:.0092});
 H(Skin3(c,reg((x,y,z)=>max(abs(x)-.052-.01*max(0,y-.4),.34-y-(z<0?.5:0),.05-y)),.014),CE,{h:.0092});
 const ms=m2(poly([[0,.325],[.05,.325],[.085,.34],[.145,.4],[.18,.36],[.235,.3],[.232,.13],[.17,.02],[.115,-.075],[0,-.08]],.006));H(Dec(c,ms,.03,1,.04),AM,{h:.008});
 H(Dec(c,m2(poly([[0,.235],[.04,.235],[.05,.12],[.105,.02],[.088,-.05],[0,-.052]],.006)),.046,1,.03),AM,{h:.0078});
 {const so=poly([[-.082,-.03],[-.02,.03],[.082,.085],[.086,.03],[.03,-.03],[-.045,-.055]],.003),o={x:.125,y:.19,on:off(c,.026)};k.eye(so,PT,{...o,t:.006});k.eye(t2(so,.006,.002,0,.72),L[1],{...o,t:.012});k.eye(t2(so,.01,.004,0,.46),L[3],{...o,t:.017,h:.006})}
 for(const g of [[[.06,.1],[.13,.02],[.1,-.05]],[[.03,.3],[.05,.235],[.045,.19]],[[.215,.28],[.2,.14],[.13,-.02]]])H(mir(risco(off(c,.03),g,.0035,.006)),OE,{h:.0062});k.mouth(poly([[-.07,-.012],[.07,-.012],[.06,-.022],[-.06,-.022]],.002),OE,{on:c,t:.049,h:.006});
 H(mir(at(rz(SU(.01,Cyl(.085,.02,.012),at(Cyl(.052,.02,.01),0,.02,0)),-PI/2),.272,.19,-.03)),CZ,{h:.0092});H(mir(U(rng(3,i=>at(rot(B(.008,.035,.02,.005),0,0,.5),.2,.42-.0*i,-.02-.045*i)))),PT,{h:.0078});
 H(SU(.02,Loft([[-.17,.13,.1,.1],[-.11,.15,.13,.085]],3,.02)),OE,{h:.0092});
 // ---- corpo mecânico escuro com costelas
 k.add(fole(Loft([[2.0,.2,.18],[2.1,.15,.14],[2.24,.14,.13]],2,.02),90,.009),PT,'chest',{w:['chest','head'],soft:.2,h:.0098});
 const t=SU(.04,Loft([[1.34,.19,.16],[1.46,.215,.175],[1.6,.3,.225,.01],[1.78,.4,.265,.01],[1.96,.43,.265,-.01],[2.08,.34,.21,-.03],[2.16,.2,.15,-.03]],2.5,.04));k.ts=t;
 C(groove(groove(t,(x,y,z)=>y>1.8?1:abs(((y-.3*abs(x))*15%1+1)%1-.5)/15,.007,.012),(x,y,z)=>y>1.66||z<0?1:abs(abs(x)-.075),.006,.01),CE,{w:['hips','chest'],soft:.14,h:.0118});
 // peitoral laranja em Y com borda
 {const g=m2(poly([[0,1.95],[.1,1.965],[.19,2.09],[.36,2.15],[.5,2.05],[.5,1.88],[.37,1.84],[.235,1.72],[.14,1.585],[0,1.57]],.02)),G=(x,y,z)=>z>0?g(x,y):max(1.84-y,y-2.13+.0*x),y=Skin3(t,reg(G),.05);k.pe=y;C(groove(y,(x,y,z)=>z<0?1:min(abs(y-1.815-.9*max(0,abs(x)-.15))+(abs(x)<.12||abs(x)>.3?1:0),abs(abs(x)-.31)+(y<1.95?1:0)),.005,.01),OR,{h:.0105});C(Skin3(t,reg((x,y,z)=>abs(G(x,y,z))-.011),.042),OE,{h:.0098});
  C(mir(U(rng(4,i=>{const x=.215+.042*i,p=toca(y,[x,2.07,0],[0,.35,1],.6);return at(rot(B(.011,.034,.014,.005),-.5,0,-.25),...p)}))),PT,{h:.0082});
  const on=(f,m,o)=>C(f,m,o);for(const s of [1,-1]){const n=[s*.22,.08,.95],p=toca(y,[s*.255,1.915,0],n,.6);emissor(k,on,p,n,.088,.088,ml,{e:.045,an:[.84,.64,.42]});C(at(rot(E(.03,.017,.012),0,0,s*.6),s*.175,1.745,surf(y,.175,1.745)+.004),CE,{h:.0082})}
  emissor(k,on,toca(y,[0,1.72,0],[0,-.08,1],.6),[0,-.08,1],.128,.128,ml,{e:.065,an:[.84,.68,.5,.3]})}
 // mochila com dois propulsores e mangueiras
 C(SU(.015,B(.25,.2,.07,.04,0,1.9,-.3),B(.1,.24,.06,.03,0,1.86,-.34)),CM,{h:.0118});C(at(B(.17,.05,.02,.012),0,1.99,-.385),OR,{h:.0105});C(mir(SD(.008,at(Loft([[-.17,.12,.12],[-.06,.08,.08],[.08,.1,.1],[.16,.07,.07]],2,.02),.17,1.72,-.39),E(.095,.12,.095,.17,1.53,-.39))),CZ,{h:.0108});C(mir(at(Cyl(.085,.012,.005),.17,1.585,-.39)),L[1],{h:.0098});
 k.add(fole(mir(Tube([[.13,2.03,-.3,.034],[.17,2.2,-.27,.034],[.27,2.19,-.13,.034],[.27,2.08,-.02,.034]],5)),100,.005),PT,'chest',{h:.0095});
 // ---- cinturão e bacia
 const b=Loft([[1.1,.09,.13],[1.18,.16,.17],[1.3,.22,.19],[1.44,.235,.195]],2.5,.03);k.W(b,PT,{h:.0118});k.W(groove(SI(.01,off(b,.05),reg((x,y,z)=>abs(y-1.405+.07*max(0,z)*(abs(x)<.14?1:.6))-.052)),(x,y,z)=>min(abs(abs(x)-.17),z>0?abs(y-1.405+.05)+(abs(x)>.13?1:0):1),.005,.009),CZ,{h:.0108});
 k.W(groove(Skin3(b,reg((x,y,z)=>z>0?max(abs(x)-.03-.65*max(0,y-1.14),y-1.39,1.12-y):max(abs(x)-.13,y-1.37,1.16-y)),.05),(x,y,z)=>abs(y-1.27),.004,.008),CZ,{h:.0105});
 nucleo(k,PT,{br:.092,bp:.085,pr:.115,pp:.1});
 par(k,'arm',CM,(s,sg,a,b2)=>groove(membro(a,b2,sg,[[.1,.11,.11],[.4,.128,.128,.01,.01],[.72,.1,.1]],2.4),local(a,b2,sg,(x,t,f)=>abs(x+.04),.5),.005,.01),{h:.0115});
 // ---- ombreiras: cúpula amarela, saia laranja e flanco cinza com furo
 {const [x,y,z]=k.J.armL,o=[x+.06,y+.015,z],q=f=>at(rz(f,-.16),...o),d=Loft([[-.2,.2,.235],[-.05,.21,.245],[.08,.2,.235],[.18,.14,.17],[.235,.05,.07]],2.7,.03),cas=SD(.01,d,at(Loft([[-.3,.16,.19],[-.02,.165,.195],[.1,.1,.12]],2.5,.02),0,0,0));
  k.pair(q(groove(cas,(a,b,c)=>min(abs(b+.055),abs(c)+(b>-.055?1:0)),.006,.012)),OR,'armL',{h:.0108});k.pair(q(Skin3(d,reg((a,b,c)=>max(.045-b,abs(c)-.17,-.13-a)),.016)),AM,'armL',{h:.01});
  k.pair(q(SD(.008,Skin3(d,reg((a,b,c)=>max(hypot(a+.06,b+.055)-.145,.05-c)),.04),at(rx(Cyl(.072,.2,.01),PI/2),-.06,-.045,.2))),CZ,'armL',{h:.0098});k.pair(q(at(S(.07),-.06,-.045,.195)),PT,'armL',{h:.0098});k.pair(q(U([[-.155,-.13],[.035,-.14]].map(([a,b])=>at(S(.014),a,b,.255-abs(a)*.25)))),CE,'armL',{h:.0078})}
 // ---- punhos-canhão
 const F={};par(k,'fore',CZ,(s,sg,a,b2)=>{const m=membro(a,b2,sg,[[-.1,.19,.19],[0,.235,.235],[.25,.25,.25],[.6,.245,.245],[.9,.215,.215],[1.02,.17,.17]],2.7,.025);F[s]=m;return groove(SD(.012,m,membro(a,b2,sg,[[-.5,.14,.14],[.08,.155,.155],[.2,.12,.12]]),membro(a,b2,sg,[[.85,.1,.1],[.95,.15,.15],[1.4,.18,.18]])),local(a,b2,sg,(x,t,f)=>min(abs(t-.16),abs(t-.82)),.6),.007,.012)},{h:.0112});
 par(k,'fore',OR,(s,sg,a,b2)=>groove(tira(F[s],a,b2,sg,(x,y)=>abs(y-.285)-.105,.02),local(a,b2,sg,(x,t,f)=>abs(x-.06),.5),.005,.01),{h:.0105});
 for(const s of ['L','R']){const g=s==='L'?1:-1,a=k.J['fore'+s],h=k.J['hand'+s],po=(u,x,z)=>meio(a,h,u).map((v,i)=>v+[g*x,0,z][i]),ad=(f,m,o)=>k.add(f,m,'fore'+s,{world:1,...o});
  ad(U(rng(3,i=>{const n=[g*(-.28+.2*i),0,1],p=toca(F[s],meio(a,h,.56),n,.5);return at(rot(B(.014,.045,.02,.006),0,g*(-.28+.2*i),g*.17),...p)})),PT,{h:.0082});
  const n=[g*.95,.1,.32],p=toca(F[s],meio(a,h,.3),n,.5),J=(f,m,o)=>ad(olha(rx(f,-PI/2),p,n),m,o);J(SU(.006,B(.125,.125,.03,.02,0,.0,.01),B(.09,.07,.035,.02,0,.11,.02)),CZ,{h:.0102});J(SD(.005,B(.1,.045,.045,.012,0,.09,.022),B(.03,.03,.06,.005,.0,.05,.05)),AM,{h:.0092});J(B(.05,.035,.05,.01,0,.12,.03),OR,{h:.0092});J(at(rot(B(.085,.016,.045,.005),0,0,g*.22),0,.0,.012),L[2],{h:.0085});J(at(rx(SU(.006,Cyl(.06,.045,.008),at(Tor(.05,.013),0,.045,0)),PI/2),.0,-.115,.02),OR,{h:.0092});J(at(E(.03,.03,.016),0,-.115,.068),M.glow('#ffd84a',1.1),{h:.0078})}
 for(const s of ['L','R']){maoSeg(k,s,CM,PT,{curl:1.1,r:.038,pt:.72,w:1.02});k.add([at(rx(Cyl(.06,.016,.006),PI/2),0,.085,-.058)],CZ,'hand'+s,{h:.0092});k.add(at(rx(Cyl(.048,.016,.006),PI/2),0,.085,-.066),L[2],'hand'+s,{h:.0085})}
 // ---- coxas: anel com placa em degrau
 par(k,'leg',CZ,(s,sg,a,b2)=>groove(SD(.01,membro(a,b2,sg,[[.05,.155,.17],[.3,.19,.195],[.72,.175,.185]],3,.02),membro(a,b2,sg,[[-.3,.13,.13],[.5,.135,.14],[1.3,.13,.13]])),local(a,b2,sg,(x,t,f)=>abs(t-.55),.5),.005,.01),{h:.0112});
 for(const s of ['L','R']){const g=s==='L'?1:-1,a=k.J['leg'+s],h=k.J['shin'+s],c0=meio(a,h,.38),n=[g*.32,.1,.94],p=toca(membro(a,h,g,[[.05,.155,.17],[.3,.19,.195],[.72,.175,.185]],3,.02),c0,n,.4),J=(f,m)=>k.add(olha(rx(f,-PI/2),p,n),m,'leg'+s,{world:1,h:.0092});J(B(.1,.036,.016,.008,0,.028,0),OR);J(SD(.004,B(.088,.036,.019,.007,0,-.02,0),B(.03,.022,.05,.004,0,-.05,0)),AM)}
 // ---- canelas em prisma: joelho facetado, canal com barra âmbar e placas laterais
 {const J=k.J.shinL,Fo=k.J.footL,px=y=>lerp(J[0],Fo[0],(J[1]-y)/(J[1]-Fo[1])),w=(y,a,b2,z=.0)=>[y,a,b2,z+.02,px(y)],o={world:1,h:.0115},K=(f,m,q)=>k.pair(f,m,'shinL',{...o,...q});const cn=Loft([w(.34,.215,.215,-.01),w(.45,.225,.22),w(.7,.185,.19),w(.92,.15,.155),w(1.0,.125,.13)],4,.02);
  K(groove(SD(.01,cn,at(B(.062,.2,.06,.01),px(.62)-.01,.62,.24)),(x,y,z)=>min(abs(y-.49+.25*max(0,z))+(z>.14&&abs(x-px(y)+.01)<.09?1:0),z<0?abs(abs(x-px(y))-.07):1),.006,.012),CE);
  K(SD(.008,Skin3(cn,reg((x,y,z)=>{const q=abs(x-px(y)+.01);return max(.0-z,q-.13,.05-q,y-.93,.37-y)}),.028),at(B(.06,.2,.2,.01),px(.62)-.01,.62,.24)),CZ,{h:.0105});
  K(Skin3(cn,reg((x,y,z)=>max(y-.84-.25*(x-px(y)),.39-y,abs(z-.01)-.1,(.05-abs(x-px(y))))),.045),CM);
  K(SU(.006,at(rx(B(.07,.085,.045,.02),-.16),px(.95)-.01,.95,.17),at(rx(B(.05,.05,.03,.015),.3),px(.85)-.01,.845,.2)),CZ,{h:.0102});
  K(SU(.004,B(.034,.125,.02,.006,px(.56)-.01,.56,.205),B(.05,.042,.018,.006,px(.56)-.01,.57,.205)),AE,{h:.0092});K(at(rx(Tor(.026,.012),PI/2),px(.75)-.01,.752,.2),CZ,{h:.0078});K(at(S(.016),px(.75)-.01,.752,.196),PT,{h:.0078})}
 // ---- botas: biqueira laranja, sola de garras e bocais de propulsão
 {const ba=-.27,f=SU(.02,Loft([[ba+.05,.19,.27,.07],[ba+.14,.18,.25,.065],[ba+.24,.15,.17,.01],[ba+.33,.13,.14,-.01]],3.2,.03));k.bt=f;k.pair(f,CM,'footL',{h:.0115});k.pair(groove(Skin3(f,reg((x,y,z)=>max(.05-z+.25*abs(x)*0,ba+.105-y,-abs(x)+.0)),.02),(x,y,z)=>min(abs(abs(x)-.055),abs(z-.14)+(abs(x)<.055?1:0)),.008,.014),OR,'footL',{h:.0102});
  k.pair(at(SU(.006,B(.045,.03,.05,.012,0,ba+.16,.27),B(.05,.05,.035,.015,0,ba+.3,.13)),0,0,0),CZ,'footL',{h:.0102});const so_=Loft([[ba+.005,.21,.295,.07],[ba+.085,.215,.3,.07]],3.4,.012);k.pair(SD(.006,so_,mk((x,y,z)=>{const a=atan2(x*1.35,z-.07),q=abs(((a/(PI/6.5))%1+1)%1-.5)*(PI/6.5)*.24;return max(q-.016,y-ba-.05,.155-hypot(x,(z-.07)*.72))},[-.3,ba-.1,-.4,.3,ba+.06,.5])),CZ,'footL',{h:.0102});k.pair([at(Cyl(.09,.008,.003),0,ba+.006,.08)],L[1],'footL',{h:.0092})}
 // chamas dos quatro propulsores: crescem com a força do voo
 {const CH=M.glass('#5cc8ff',.5,{e:'#3aa8ff',s:.9}),CN=M.glow('#f2fdff',1.5),fl=(r,L)=>Tube([[0,0,0,r*.72],[0,-L*.3,0,r],[0,-L*.65,0,r*.55],[0,-L,0,r*.06]],5);for(const s of ['L','R']){const g=s==='L'?1:-1,f=k.J['foot'+s],b='jato'+s,a='jatoC'+s;k.bone(b,[f[0],f[1]-.26,f[2]+.05],'foot'+s);k.add(fl(.1,.62),CH,b,{h:.0125});k.add(fl(.055,.4),CN,b,{h:.01});k.bone(a,[g*.17,1.45,-.39],'chest');k.add(rx(fl(.085,.6),.28),CH,a,{h:.012});k.add(rx(fl(.046,.38),.28),CN,a,{h:.0098})}}
 // poder: reator portátil
 k.Pw(SD(.01,Cyl(.19,.07,.025),at(Cyl(.13,.05,.01),0,.07,0),at(Cyl(.13,.05,.01),0,-.07,0)),CZ,{h:.0105});k.Pw(S(.125),L[1],{h:.0098});k.Pw(E(.06,.135,.06),L[3],{h:.0092});k.Pw(Tor(.195,.02),OR,{h:.0095});
 k.oculto=['jatoL','jatoR','jatoCL','jatoCR'];
 k.traco={J:{head:[0,1.9,.05],armL:[.56,1.42,0],foreL:[.75,1.1,.03],handL:[.86,.8,.13],legL:[.22,.76,0],shinL:[.275,.55,.01],footL:[.325,.17,0],hips:[0,.8,0],chest:[0,1.08,0]},cab:1.12,cabD:[0,-.17,.02],br:1,co:1.06,mao:1.15,pe:1,tz:.86,tx:1.04};
 k.meta={fly:1,weight:1.7,len:.98,em:['#ff7a2a','#8ff0ff'],step:.85,shape:'spark',idle:'breath',power:'slam',prank:'think',win:'flex',brake:'heel',fin:'smash',enter:'fall',ph:.35}},

55(k){ // BUBBLEROB: cavaleiro esguio de porcelana perolada, zíper violeta da testa ao umbigo, âncora, chifres de sino e quadris de concha
 medidas(k,{head:[0,2.02,.02],armL:[.45,1.82,-.02],foreL:[.6,1.5,-.01],handL:[.7,1.17,.08],legL:[.185,1.16,0],shinL:[.255,.745,.02],footL:[.31,.24,.0],hips:[0,1.2,0],chest:[0,1.45,0],power:[-.95,1.75,.5]},{hs:.88,footY:.27});
 const PE=M.pearl('#bfdcd3',{m:.16,r:.17,g0:.78}),PC=M.pearl('#d3e8e2',{m:.18,r:.13}),PL=M.pearl('#a9b8c8',{m:.25,r:.18}),VI=M.lac('#3414bd',{r:.2}),VE=M.lac('#1a0a64',{r:.3}),AC=M.steel('#b9bfca',{r:.16}),ES=M.steel('#6f7680',{r:.08}),OU=M.paint('#ffc21a',{r:.24}),BR=M.glow('#ffffff',.95),VD=M.glass('#c9d8ff',.34,{r:.02}),SO=M.steel('#8d94a8',{r:.3});
 const H=(f,m,o)=>k.H(f,m,o),C=(f,m,o)=>k.C(f,m,o);
 // ---- cabeça em gota invertida, chifres horizontais de sino
 const c=Loft([[-.115,.035,.04,.12],[-.06,.095,.1,.1],[.03,.165,.175,.06],[.14,.222,.235,.03],[.26,.25,.262,.005],[.38,.232,.242,-.005],[.48,.17,.178,-.012],[.54,.1,.104,-.016],[.57,.03,.03,-.016]],2,.02);k.hd=c;
 const ch=mir(SU(.05,Tube([[.16,.215,-.01,.105],[.235,.222,-.01,.082],[.31,.236,-.015,.05],[.39,.25,-.02,.033],[.47,.262,-.02,.026]],5)));H(SU(.035,c,ch),PE,{h:.0092});
 const zp=(f,y0,y1,x0=0)=>{const g=(w)=>{const q=(x,y)=>max(abs(x-x0)-w,y0-y,y-y1);q.b=[x0-.06,y0-.02,x0+.06,y1+.02];return q};const d=(x,y)=>max(g(.0235)(x,y),abs(((y*46)%1+1)%1-.5)/46-.0068);d.b=g(.03).b;return [[Dec(f,o2(g(.03),.006),.003,1,.02),PL],[Dec(f,g(.03),.006,1,.02),VE],[Dec(f,d,.0165,1,.02),VI]]};
 for(const [f,m] of zp(c,-.1,.43))H(f,m,{h:m===VI?.0062:.0082});
 for(const s of ['L','R']){const g=s==='L'?1:-1,x=.118,y=.18,z=surf(c,x,y);k.eye(circ(.047),AC,{x,y,t:.011});k.eye(circ(.04),VE,{x,y,t:.014});k.add(at(sc3(S(.035),1,1,.75),g*x,y,z+.01),ES,'eye'+s,{frame:'head',h:.0072});k.add([at(E(.012,.009,.006),g*x-.012,y+.014,z+.032),at(E(.006,.004,.004),g*x+.012,y-.012,z+.032)],BR,'eye'+s,{frame:'head',h:.0055})}
 k.add(Loft([[1.84,.1,.095],[1.94,.082,.08],[2.06,.085,.085]],2,.02),VE,'chest',{w:['chest','head'],soft:.16,h:.0095});
 // ---- gola rolê aberta em V: um rolo de porcelana que desce dos ombros ao zíper
 C(SU(.012,...[1,-1].map(s=>Tube([[0,1.975,-.17,.05],[s*.12,1.985,-.135,.055],[s*.195,1.955,-.01,.06],[s*.17,1.88,.1,.056],[s*.09,1.8,.175,.044],[s*.015,1.745,.2,.03]],6))),PC,{h:.0102});
 // ---- tronco: peito largo que afina como taça
 const t=SU(.03,Loft([[1.27,.125,.12],[1.34,.135,.125],[1.44,.19,.15],[1.56,.28,.185,.005],[1.68,.36,.215,.01],[1.78,.385,.215,.005],[1.86,.34,.185,-.01],[1.92,.22,.145,-.02]],2.35,.04));k.ts=t;
 C(groove(t,(x,y,z)=>z<.02?1:abs(y-1.655+.03*cos(x*8))+(abs(x)>.33?1:0),.006,.008),PE,{w:['hips','chest'],soft:.1,h:.0108});for(const [f,m] of zp(t,1.285,1.69))C(f,m,{h:m===VI?.0068:.0088});
 {const an=f=>m2(u2(stroke([[0,1.425],[.07,1.43],[.125,1.462],[.15,1.52]],f+.0185,6),poly([[.15-.05-f,1.512-f],[.15+.05+f,1.512-f],[.152,1.585+f*1.5]])));C(Dec(t,an(.008),.004,1,.02),PL,{h:.0082});C(Dec(t,an(0),.0095,1,.02),VI,{h:.0078})}
 selo(k,C,[0,1.735,surf(t,0,1.735)+.006],.072,{aro:AC,fundo:M.lac('#4420d4',{r:.14}),letra:BR},{e:.03});
 // ---- cintura, bacia e quadris de concha
 k.W(SI(.01,Loft([[1.22,.17,.155],[1.29,.15,.135],[1.34,.165,.15]],2.2,.02),reg((x,y,z)=>1.235-y)),PC,{h:.0098});k.W(Loft([[1.0,.055,.085,.015],[1.06,.095,.125,.01],[1.16,.11,.14,.005],[1.25,.13,.13]],2.5,.03),PC,{h:.0102});k.W(mir(S(.088,.165,1.15,0)),VI,{h:.0098});
 k.pair(SI(.01,SD(.012,at(rot(E(.13,.22,.2),-.05,0,.42),.315,1.1,-.01),at(rot(E(.125,.225,.2),-.05,0,.42),.265,1.08,-.005)),reg((x,y,z)=>.9-y-.2*x)),PE,'hips',{h:.0105});
 // ---- membros esguios: conchas de porcelana entre esferas violetas
 const pr=(osso,m,p,o={})=>par(k,osso,m,(s,g,a,b)=>membro(a,b,g,p,o.n??2.1,.03),{h:.0102});
 k.pair(S(.095,...k.J.armL),VI,'armL',{h:.0098});nucleo(k,VE,{br:.055,bp:.05,pr:.06,pp:.055});
 pr('arm',PE,[[.16,.078,.08],[.42,.1,.1,.01],[.7,.084,.085],[.86,.07,.072]]);k.pair(S(.072,...k.J.foreL),VI,'foreL',{h:.0095});
 par(k,'fore',PE,(s,g,a,b)=>SD(.01,membro(a,b,g,[[.02,.088,.09,.012],[.16,.115,.112,.012],[.36,.122,.116,.01],[.68,.095,.094],[.94,.08,.082]],2.1,.02),at(S(.078),...a)),{h:.0102});par(k,'fore',VI,(s,g,a,b)=>at(S(.058),...meio(a,b,.98)),{h:.0095});
 {const [x,y,z]=k.J.armL,o=[x+.04,y-.02,z],f=at(rz(SI(.012,D(E(.17,.17,.19),E(.142,.145,.162,-.014,-.022,0)),reg((a,b,c)=>-.045-.15*a-b)),-.35),...o);k.pair(f,PE,'armL',{h:.0102});const n=[.5,.4,.77],q=toca(f,o,n,.4);k.add(olha(rx(Puff(star(5,.082,.038),.028,.016),-PI/2),q,n),OU,'armL',{world:1,h:.0075})}
 for(const s of ['L','R']){maoSeg(k,s,PE,VE,{curl:s==='L'?.9:.75,r:.033,pt:.72,len:1.05,w:.9});k.add([at(sc3(S(.03),1,1,.55),s==='L'?.035:-.035,.13,-.05),at(sc3(S(.027),1,1,.55),s==='L'?-.032:.032,.128,-.048)],VI,'hand'+s,{h:.0078})}
 par(k,'leg',PE,(s,g,a,b)=>SD(.012,membro(a,b,g,[[.06,.118,.125,.005],[.3,.15,.155,.012],[.6,.122,.13,.004],[.84,.1,.108],[.95,.108,.115]],2.1,.02),at(S(.098),b[0],b[1],b[2]+.02)),{h:.0108});k.pair(S(.085,k.J.shinL[0],k.J.shinL[1],k.J.shinL[2]+.015),VI,'shinL',{h:.0098});
 par(k,'shin',PE,(s,g,a,b)=>SD(.012,membro(a,b,g,[[.06,.11,.115],[.22,.13,.132,.012,-.012],[.45,.118,.122,.006,-.012],[.75,.084,.092],[.98,.105,.112]],2.1,.02),at(E(.09,.1,.12),a[0],a[1]+.02,a[2]+.04)),{h:.0108});
 // ---- sapato de bico, lingueta e sola de metal
 {const ba=-.24,f=SU(.05,Loft([[ba+.03,.092,.12,0],[-.08,.088,.115,0],[.06,.078,.092,-.005]],2,.03),Tube([[0,ba+.1,.03,.088],[0,ba+.085,.14,.082],[0,ba+.068,.25,.055],[0,ba+.055,.31,.03]],4)),g=SI(.008,f,reg((x,y,z)=>ba+.032-y));k.bt=g;k.pair(groove(g,(x,y,z)=>abs(z-.1+.6*(y+.1)),.005,.01),PE,'footL',{h:.0102});k.pair(mk((q=>(x,y,z)=>q(x,z,y-ba-.02))(Ext(cpoly([[0,-.14],[.08,-.11],[.085,0],[.095,.12],[.075,.24],[0,.345],[-.075,.24],[-.095,.12],[-.085,0],[-.08,-.11]],4),.017,.006)),[-.12,ba-.02,-.16,.12,ba+.06,.37]),SO,'footL',{h:.0098})}
 // poder: bolhas
 {const bo=[[0,0,0,.16],[.15,.2,.02,.07],[.21,-.05,.02,.045]];k.Pw(bo.map(([x,y,z,r])=>S(r,x,y,z)),VD,{h:.0105});k.Pw(bo.map(([x,y,z,r])=>at(rz(E(r*.3,r*.13,r*.1),.7),x-r*.42,y+r*.5,z+r*.66)),BR,{h:.0085});k.Pw(bo.slice(0,1).map(([x,y,z,r])=>at(rz(E(r*.34,r*.07,r*.06),.7),x+r*.4,y-r*.55,z+r*.66)),M.glow('#e59bff',.9),{h:.0078})}
 k.traco={J:{head:[0,2.06,.03],armL:[.5,1.47,0],foreL:[.68,1.16,0],handL:[.79,.87,.09],legL:[.2,.84,0],shinL:[.24,.5,.01],footL:[.28,.17,.01],hips:[0,.86,0],chest:[0,1.1,0]},cab:1.3,cabD:[0,-.27,0],br:1.22,co:1.08,mao:1.25,pe:1.05,tz:1.1,tx:1.04};
 k.meta={weight:1,len:1,em:['#b9a4ff','#dff6ff'],step:1,shape:'bubble',idle:'float',power:'cast',prank:'juggle',win:'bow',brake:'heel',fin:'pop',enter:'spinin',ph:.3}},

70(k){ // KEYMASTER: caldeira de latão em forma de sino com vigia verde, cabecinha de visor sob a grande chave giratória, punhos-sino com palma de luz
 medidas(k,{head:[0,1.94,0],armL:[.62,1.6,-.02],foreL:[.86,1.28,0],handL:[.95,.74,.08],legL:[.25,.86,0],shinL:[.29,.58,.01],footL:[.32,.24,.0],hips:[0,.95,0],chest:[0,1.25,0],power:[-1.25,1.6,.5]},{hs:1.0,footY:.28});
 const OU=M.gold('#b8862f',{m:.55,r:.36,g0:.7,g1:1.14}),OC=M.gold('#d3a548',{m:.6,r:.32}),OE=M.gold('#7d5619',{m:.6,r:.44}),PT=M.rubber('#131317',{r:.48}),PM=M.iron('#232329',{r:.42}),VD=M.glow('#8fe005',.9),VC=M.glow('#c8ff4a',1.25),VE=M.glow('#5fa600',.55),BR=M.cer('#eef6d8'),VZ=M.glow('#a2f01a',1.15);
 const H=(f,m,o)=>k.H(f,m,o),C=(f,m,o)=>k.C(f,m,o);
 // ---- cabeça: trapézio com visor e sorriso
 const c=Loft([[-.01,.27,.215],[.05,.262,.21],[.15,.21,.18],[.19,.19,.165]],3,.02);k.hd=c;const vs=poly([[-.2,.15],[-.08,.15],[-.055,.125],[.055,.125],[.08,.15],[.2,.15],[.222,.05],[.17,.03],[-.17,.03],[-.222,.05]],.008);
 H(SD(.006,c,Dec(c,vs,.014,1,.03)),OU,{h:.0088});H(Dec(c,o2(vs,-.004),.0045,1,.02),PT,{h:.0082});H(Dec(c,d2(o2(vs,.016),vs),.013,1,.02),OC,{h:.0078});k.eye(circ(.0225),VZ,{x:.1,y:.105,t:.012});k.eye(circ(.011),VC,{x:.098,y:.108,t:.017,h:.0055});k.mouth(cpoly([[-.06,.066],[-.045,.053],[0,.049],[.045,.053],[.06,.066],[.05,.072],[.036,.064],[0,.061],[-.036,.064],[-.05,.072]],4),VZ,{on:c,t:.012,h:.0058});
 // chave: osso próprio para girar
 k.bone('chave',[0,2.13,0],'head');{const K=(f,m,o)=>k.add(f,m,'chave',o),f=d2(poly([[-.41,.06],[-.405,.03],[-.38,.02],[.38,.02],[.405,.03],[.41,.06],[.39,.16],[.32,.28],[.22,.36],[.14,.4],[.1,.445],[.0,.462],[-.1,.445],[-.14,.4],[-.22,.36],[-.32,.28],[-.39,.16]],.012),circ(.082,0,.345));const g=d2(d2(f,circ(.056,.19,.185)),circ(.056,-.19,.185));K(at(Ext(g,.058,.014),0,.03,0),OU,{h:.0098});
  for(const z of [.058,-.058])K(at(Ext(i2(o2(f,-.004),(q=>{const r=(x,y)=>max(q(x,y)+.003,-q(x,y)-.02);r.b=q.b;return r})(g)),.008,.004),0,.03,z),OC,{h:.0078});for(const [x,y,r] of [[0,.345,.082],[.19,.185,.056],[-.19,.185,.056]])K(at(rx(sc3(Tor(r+.006,.011),1,6.2,1),PI/2),x,y+.03,0),OC,{h:.0082});K(Loft([[-.02,.11,.1],[.0,.095,.088],[.09,.075,.07]],2,.014),OC,{h:.0088})}
 // ---- caldeira: sino de latão com costelas, faixas pretas e rebites
 const t=Loft([[.72,.16,.14],[.78,.27,.24],[.92,.37,.32],[1.1,.46,.385],[1.3,.535,.43],[1.55,.58,.455],[1.74,.565,.44],[1.86,.5,.39],[1.92,.42,.33]],2.25,.04);k.ts=t;k.seg.hips=[[0,.8,0],[0,1.0,0]];C(off(t,-.012),PT,{h:.0135});
 const pl=(g,m,th=.02,h=.0108)=>C(Skin3(t,reg(g),th),m,{h});
 // tampo e avental central
 pl((x,y,z)=>{const a=abs(x);return z>0?max(min(max(1.62-y+.0*a,-1),max(a-.25-.06*(y-1.08),1.085-y)),y-1.96,-(hypot(x,y-1.52)-.2)):max(1.5-y,y-1.96)},OU,.026);pl((x,y,z)=>max(abs(y-1.845)-.006,-.5),OE,.0285,.0092);
 pl((x,y,z)=>max(abs(x)-.19-.12*(y-.8),y-1.03,.74-y,-z),OU,.026);
 // costelas laterais em três faixas com rebite
 for(const [y0,y1] of [[1.37,1.52],[1.18,1.32],[.84,1.13]])pl((x,y,z)=>{const a=atan2(abs(x),z*1.25),q=y+.10*max(0,1.2-a)*(y0>1?1:.35);return max(y0-q,q-y1,.285+.07*(y-1.08)-(z>0?abs(x):9),(z<0?.045-abs(x):-1))},OU,.03);
 {const rb=[[.37,1.48],[.375,1.27],[.33,1.03]];C(mir(U(rb.map(([x,y])=>{const p=toca(t,[x*.5,y,0],[.5,0,.8],.9);return at(S(.033),p[0]+.012,p[1],p[2]+.02)}))),OC,{h:.0088})}C(mir(U([1.48,1.27,1.03].map(y=>{const p=toca(t,[0,y,0],[.55,0,-.8],.9);return at(S(.03),p[0]+.01,p[1],p[2]-.018)}))),OC,{h:.0088});
 // vigia: aro de borracha, líquido verde com bolhas e selo
 {const n=[0,.03,1],p=toca(off(t,.02),[0,1.52,0],n,.8),V=(f,m,o)=>C(olha(f,p,n),m,o);V(SU(.01,Cyl(.235,.03,.012),at(Tor(.215,.034),0,.03,0)),PM,{h:.0102});V(at(Cyl(.19,.02,.008),0,.03,0),VD,{h:.0092});V(U(rng(11,i=>{const a=i*2*PI/11+.2*Q.hash(i),r=.135+.035*Q.hash(i+5);return at(ry(E(.018+.016*Q.hash(i+9),.006,.03),a),sin(a)*r,.05,cos(a)*r)})),VC,{h:.0078});V(U(rng(7,i=>{const a=i*2*PI/7+.5,r=.15;return at(ry(E(.035,.006,.014),a),sin(a)*r,.0495,cos(a)*r)})),VE,{h:.0078});V(at(Cyl(.096,.03,.008),0,.045,0),PT,{h:.0088});C(olha(rx(at(Ext(CK(.125,-.008,0,1,.1),.012,.004),0,0,.08),-PI/2),p,n),BR,{h:.0066})}
 // costas: fechadura
 {const p=toca(off(t,.02),[0,1.42,0],[0,0,-1],.8),V=(f,m)=>C(olha(f,p,[0,0,-1]),m,{h:.0095});V(SU(.008,Cyl(.15,.022,.01),at(Tor(.13,.02),0,.02,0)),OC);V(at(rx(Ext(u2(circ(.04,0,.03),poly([[-.02,.02],[.02,.02],[.04,-.08],[-.04,-.08]],.004)),.012,.004),-PI/2),0,.026,0),PT)}
 // ---- ombros de canhão com parafuso e braço de borracha com anéis de luz
 k.pair(at(rz(Cyl(.215,.05,.02),PI/2-.1),.52,1.6,-.02),PT,'chest',{h:.0112});
 {const A=k.J.armL;k.pair(at(rz(Loft([[-.13,.2,.2],[-.06,.215,.215],[-.03,.19,.19],[.1,.165,.165],[.13,.14,.14]],2,.02),-PI/2+.1),A[0]+.03,A[1]+.01,A[2]),OU,'armL',{h:.0112});k.pair(at(rz(SU(.02,Cyl(.1,.03,.012),at(E(.085,.055,.085),0,.045,0)),-PI/2+.1),A[0]+.185,A[1]+.0,A[2]),OC,'armL',{h:.0098});k.pair(E(.16,.15,.16,A[0]+.09,A[1]-.05,A[2]),OU,'armL',{h:.0112})}
 nucleo(k,PT,{br:.11,bp:.1,pr:.16,pp:.15});
 par(k,'arm',VZ,(s,g,a,b)=>U([.48,.74].map(u=>membro(a,b,g,[[u-.022,.116,.116],[u+.022,.116,.116]],2,.004))),{h:.0088});par(k,'leg',VZ,(s,g,a,b)=>U([.28,.62].map(u=>membro(a,b,g,[[u-.03,.169,.169],[u+.03,.168,.168]],2,.004))),{h:.0092});
 // ---- punhos-sino: fenda em L, faixa ondulada, parafusos por fora e palma de luz
 const F={},pb=[[-.3,.14,.15,.05],[-.22,.19,.2,.045],[.1,.255,.26,.03],[.5,.305,.305,.015],[.86,.325,.325,0],[.95,.315,.315]];par(k,'fore',OU,(s,g,a,b)=>{const m=membro(a,b,g,pb,2.5,.025);F[s]=m;return SD(.01,groove(m,local(a,b,g,(x,u,f)=>f<0?1:min(abs(u-.27)+(x>-.02?1:0),abs(u-.68)),.6),.02,.016),membro(a,b,g,[[-.9,.13,.13],[.02,.145,.145],[.3,.1,.1]]),membro(a,b,g,[[.9,.2,.2],[1.3,.24,.24]]))},{h:.0125});
 par(k,'fore',PM,(s,g,a,b)=>tira(F[s],a,b,g,(x,y,f)=>f<.02?.2:min(max(abs(x+.02)-.022,y-.19,-.2-y),max(abs(y-.17)-.022,x+.0,-.3-x)),.014),{h:.0102});par(k,'fore',PM,(s,g,a,b)=>tira(F[s],a,b,g,(x,y,f)=>abs(y-.4)-.028,.016),{h:.0108});
 for(const s of ['L','R']){const g=s==='L'?1:-1,a=k.J['fore'+s],b=k.J['hand'+s];for(const u of [-.0,.46]){const n=[g*.95,.12,.3],p=toca(F[s],meio(a,b,u),n,.6);k.add(olha(SU(.01,Cyl(.075,.028,.012),at(E(.05,.03,.05),0,.032,0)),p,n),OC,'fore'+s,{world:1,h:.0095})}k.add(membro(a,b,g,[[.98,.245,.245],[1.12,.255,.255]],2,.015),OU,'fore'+s,{world:1,h:.0108});k.add(membro(a,b,g,[[1.06,.205,.205],[1.145,.205,.205]],2,.008),VD,'fore'+s,{world:1,h:.0098});k.add(membro(a,b,g,[[1.1,.14,.14],[1.16,.13,.13]],2,.008),VC,'fore'+s,{world:1,h:.0092})}
 for(const s of ['L','R'])maoSeg(k,s,OU,OE,{palma:0,n:3,xs:[.19,.0,-.19],cm:[.92,1,.92],s:1.02,r:.056,len:1.12,curl:.62,splay:.12,tw:2.2,pt:.86,h:.0108});
 // ---- botas de latão em camadas
 {const A=k.J.shinL,Fo=k.J.footL,o={world:1,h:.0118};k.pair(SD(.01,Loft([[.4,.255,.25,0,Fo[0]],[.49,.265,.262,0,Fo[0]],[.56,.235,.235,0,Fo[0]-.01],[.585,.215,.215,0,Fo[0]-.01]],2.4,.02),Loft([[.5,.18,.18,0,Fo[0]-.01],[.7,.2,.2,0,Fo[0]-.01]],2)),OU,'shinL',o);k.pair(Skin3(Loft([[.3,.25,.245,0,Fo[0]],[.49,.262,.26,0,Fo[0]]],2.4,.02),reg((x,y,z)=>max(abs(x-Fo[0])-.15+1.6*max(0,.44-y),y-.47,-z)),.02),OU,'shinL',{...o,h:.0105});k.pair(Loft([[.27,.225,.225,0,Fo[0]],[.42,.235,.235,0,Fo[0]-.0]],2.4,.02),PT,'shinL',o);
  const ba=-.24,f=Loft([[ba+.005,.255,.25,-.0],[ba+.1,.26,.25,0],[ba+.22,.25,.235,0]],2.5,.02),e=SI(.01,E(.225,.235,.3,.0,ba+.02,.1),reg((x,y,z)=>ba+.003-y));k.bt=U(f,e);k.pair(groove(f,(x,y,z)=>abs(y-ba-.12),.006,.012),OU,'footL',{h:.0115});k.pair(e,OU,'footL',{h:.0115});k.pair(SI(.006,off(e,.006),reg((x,y,z)=>abs(y-ba-.018)-.016)),OE,'footL',{h:.0102});const n=[.2,.55,.8],p=toca(e,[.02,ba+.02,.1],n,.5);k.pair(olha(SU(.01,Cyl(.068,.018,.008),at(E(.045,.028,.045),0,.022,0)),p,n),OC,'footL',{h:.0092})}
 // poder: engrenagem com fechadura
 {const g=(x,y)=>{const a=atan2(y,x),r=hypot(x,y);return (r-.17-.032*Math.tanh(4*cos(a*8)))*.8};g.b=[-.22,-.22,.22,.22];k.Pw(Ext(d2(g,circ(.095)),.032,.01),OC,{h:.0098});k.Pw(at(disco(.1,.018,.006),0,0,0),VD,{h:.0092});k.Pw(Ext(u2(circ(.03,0,.022),poly([[-.014,.01],[.014,.01],[.028,-.055],[-.028,-.055]],.003)),.024,.005),PT,{h:.0078})}
 k.traco={J:{head:[0,1.66,.02],armL:[.56,1.36,0],foreL:[.76,1.06,.04],handL:[.84,.72,.14],legL:[.22,.66,0],shinL:[.26,.42,.01],footL:[.3,.17,.01],hips:[0,.74,0],chest:[0,1.05,0]},cab:1.15,br:.92,co:.95,mao:1,pe:.93,tz:.82,tx:1.05};
 k.meta={weight:1.6,len:.96,em:['#ffd060','#a4ee12'],step:.85,shape:'gear',idle:'tick',power:'cast',prank:'think',win:'flex',brake:'heel',fin:'smash',enter:'fall',ph:.55}},

77(k){ // CANNONBALL: o corpo inteiro é a cabeça. Mais largo que alto, cúpula noite, ombros e antebraços de placa dourada, garras no chão
 medidas(k,{head:[0,.96,0],armL:[.62,1.28,-.02],foreL:[.96,.92,.02],handL:[1.03,.4,.12],legL:[.27,.4,0],shinL:[.275,.27,.01],footL:[.28,.14,.0],hips:[0,.52,0],chest:[0,.86,0],power:[-1.35,1.5,.5]},{hs:1.4,footY:.16});
 const BR=M.skin('#b9c9b4',{r:.52,g0:.76}),BE=M.skin('#8fa18f',{r:.55}),NO=M.lac('#141a31',{r:.36}),PT=M.rubber('#141419',{r:.5}),OU=M.gold('#eda01a',{m:.5,r:.36,g0:.76}),OE=M.gold('#bb7409',{m:.5,r:.42}),AC=M.steel('#b9bec6',{r:.2}),GL=M.glow('#9cf010',1.1),GC=M.glow('#dcff7a',1.4),GA=M.lac('#20273c',{r:.24}),PR=M.lac('#0b0d10',{r:.3});
 const c=SU(.1,E(.69,.6,.6,0,.19,-.04),E(.58,.56,.5,0,-.14,.02),E(.4,.24,.36,0,-.58,.01));k.hd=c;k.H(groove(c,(x,y,z)=>z<.05?1:abs(abs(x)-(y>-.36?.33-.42*(y+.02)*(y<0?1:0)+.0:.47+.55*(y+.36)))+(y>-.06?1:0),.005,.009),BR,{h:.0132});
 // cúpula: desce em V até o nariz, sobe sobre os olhos e fecha atrás
 const hz=[[0,.13],[.12,.13],[.25,.47],[.5,.62],[.95,.6],[1.3,.4],[1.7,-.2],[2.4,-.5],[3.2,-.52]],bz=a=>{let i=0;while(i<hz.length-2&&a>hz[i+1][0])i++;const u=Q.clamp((a-hz[i][0])/(hz[i+1][0]-hz[i][0]));return lerp(hz[i][1],hz[i+1][1],u)},zo=(x,y,z)=>{const g=atan2(abs(x),z+.05);return (bz(g)-y)*(g<.24?.36:.72)};
 k.H(Skin3(c,reg(zo),.024),NO,{h:.0125});k.H(Skin3(c,reg((x,y,z)=>abs(zo(x,y,z))-.011),.032),PT,{h:.0105});
 const ol=e=>cpoly([[-.15-e*.8,-.075-e],[.0,-.1-e],[.1,-.06-e*.8],[.175+e*1.5,.11+e*1.5],[.05,.06+e],[-.06,.005+e]],3);k.eye(ol(.03),PT,{x:.27,y:.285,t:.012});k.eye(t2(ol(0),-.012,-.012,0,.84),GL,{x:.27,y:.285,t:.02});k.eye(t2(ol(0),-.012,-.018,0,.42),GC,{x:.27,y:.285,t:.0265});
 {const bo=m2(poly([[0,.045],[.17,.098],[.33,.07],[.455,-.055],[.395,-.115],[.3,.0],[.17,.032],[0,-.025]],.006));k.H(SD(.01,Dec(c,o2(bo,.012),.022,1,.03),Dec(c,bo,.05,1,.0)),BR,{h:.009});k.mouth(bo,PT,{t:.016,h:.0088})}
 {const fx=(x,y)=>max(abs(x)-.062-.07*ss(-.3,-.75,y),y+.14,-.86-y);fx.b=[-.16,-.88,.16,-.12];k.H(Dec(c,fx,.016,1,.03),PT,{h:.0102});const n=[0,-.1,1],p=toca(c,[0,-.335,0],n,.9);selo(k,(f,m,o)=>k.H(f,m,o),[p[0],p[1],p[2]+.012],.122,{aro:AC,fundo:PR,letra:GL},{e:.045,n,t:1.05})}
 // ---- ombros dourados presos à cúpula
 {const g=f=>at(rot(f,0,-.25,.4),.56,.37,.02);k.H(mir(g(E(.17,.31,.35))),PT,{h:.0125});k.H(mir(g(groove(E(.19,.265,.305,.085,.0,.0),(x,y,z)=>abs(y+.1+.5*z)+(x<0?1:0),.006,.012))),OU,{h:.0112})}
 // ---- braços: o antebraço é maior que a cabeça de outros heróis
 if(!k.done)k.fin();const F={};for(const s of ['L','R']){const g=s==='L'?1:-1,A=k.J['arm'+s],Fo=k.J['fore'+s],Ha=k.J['hand'+s];k.seg['arm'+s]=[A,Fo];k.seg['fore'+s]=[Fo,Ha];const o={world:1,w:['arm'+s,'fore'+s],soft:.16},f=SU(.08,Tube([[A[0]-g*.06,A[1]-.02,A[2],.18],[...meio(A,Fo,.55),.2],[...Fo,.235]],4),membro(Fo,Ha,g,[[-.15,.2,.22],[.1,.26,.28,.01],[.45,.31,.325,.02],[.8,.28,.3,.0,.01],[1.02,.2,.23,0,.02]],2.1,.05));F[s]=f;k.add(f,BR,'fore'+s,{...o,h:.0128});
  const q=(x,y,z)=>{const e=(x-Fo[0])*g,d=y-Ha[1];return -(e*.95-(.0+.05*cos(d*5.2)))*.8-.12*max(0,-z+.1)};k.add(Skin3(f,reg(q),.016),NO,'fore'+s,{...o,h:.0115});k.add(Skin3(f,reg((x,y,z)=>abs(q(x,y,z))-.017),.025),PT,'fore'+s,{...o,h:.0102});
  const n=[g*.76,.06,.65],ce=meio(Fo,Ha,.5),p=toca(f,ce,n,.7),pf=mk((h=>(x,y,z)=>h(x,y,z))(at(rot(E(.15,.285,.245),0,g*-.72,g*.06),p[0]-n[0]*.07,p[1],p[2]-n[2]*.07)),[p[0]-.34,p[1]-.34,p[2]-.34,p[0]+.34,p[1]+.34,p[2]+.34]);k.add(pf,OU,'fore'+s,{world:1,h:.0108});
  k.add(at(E(.205,.17,.215),Ha[0],Ha[1]+.03,Ha[2]+.01),BR,'hand'+s,{world:1,h:.012});/* palma: fecha o punho em qualquer pose e segura a raiz das garras */k.add([[-.17,.1,.0],[-.04,.2,.0],[.13,.17,0],[.22,.0,0]].map(([x,z])=>{const X=Ha[0]+g*x;return Tube([[Ha[0]+g*x*.45,Ha[1]+.02,Ha[2]+z*.45,.06],[X*1-g*x*.12,Ha[1]-.06,Ha[2]+z*.95,.066],[X+g*x*.16,Ha[1]-.17,Ha[2]+z*1.28,.045],[X+g*x*.05,Ha[1]-.31,Ha[2]+z*1.12,.004]],5)}),GA,'hand'+s,{world:1,h:.0092});}
 // ---- pernas curtas com joelheira dourada
 {const a=k.J.legL,f=k.J.footL;k.pair(SU(.05,E(.19,.2,.19,a[0],a[1]+.02,a[2]),Loft([[.005,.165,.17,0,f[0]],[.09,.152,.158,0,f[0]],[.24,.15,.155,0,f[0]],[.4,.16,.165,0,a[0]]],2.2,.025)),BR,'legL',{w:['legL','shinL'],soft:.12,world:1,h:.0122});const n=[.62,.08,.78],g=x=>at(rot(x,0,.66,0),a[0]+.085,a[1]-.0,a[2]+.125);k.pair(g(E(.15,.2,.1)),PT,'legL',{world:1,h:.0112});k.pair(g(groove(E(.1,.15,.085,.01,0,.035),(x,y,z)=>abs(x+.05+1.2*y*y),.004,.008)),OU,'legL',{world:1,h:.0102});k.pair(S(.01,0,-.08,0),BR,'footL')}
 // casca da esfera: só aparece quando ele se recolhe por inteiro
 {k.bone('bola',[0,.75,0],'hips');const b=S(.72),bx=o=>k.add(o[0],o[1],'bola',o[2]);bx([groove(b,(x,y,z)=>min(abs(abs(x)-.3),abs(y)+(abs(x)<.3?1:0)),.007,.013),NO,{h:.0135}]);bx([Skin3(b,reg((x,y,z)=>abs(x)-.15),.03),OU,{h:.012}]);bx([Skin3(b,reg((x,y,z)=>abs(abs(x)-.175)-.018),.036),PT,{h:.0112}]);bx([mir(U(...rng(5,i=>{const a=i*2*PI/5+.3,n=[.72,.69*cos(a),.69*sin(a)];return at(sc3(S(.1),1,1,1),n[0]*.66,n[1]*.66,n[2]*.66)}))),OE,{h:.0105}]);for(const z of [1,-1])selo(k,(f,m,o)=>k.add(f,m,'bola',o),[0,0,z*.735],.13,{aro:AC,fundo:PR,letra:GL},{e:.045,n:[0,0,z],t:1.05})}
 k.Pw(S(.2),NO);k.Pw(rng(3,i=>ry(at(sc3(S(.11),1,1,.5),0,0,.165),i*2*PI/3)),OU,{h:.0098});k.Pw(Tor(.2,.014),GL,{h:.0095});
 k.oculto=['bola'];
 k.traco={J:{head:[0,1.12,0],chest:[0,1.0,0],hips:[0,.62,0],armL:[.66,1.3,-.02],foreL:[.93,.98,.05],handL:[.98,.6,.16],legL:[.27,.5,0],shinL:[.28,.34,.01],footL:[.285,.17,.01]},cab:1,br:1,co:1.05,mao:1.2,pe:1,tz:1};
 k.meta={weight:1.7,len:.95,em:['#a6ff1e','#ffb31e'],step:.9,shape:'shard',idle:'breath',power:'slam',prank:'think',win:'flex',brake:'heel',fin:'smash',enter:'fall',ph:.45}},
};
