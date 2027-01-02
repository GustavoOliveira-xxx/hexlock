// Lote 2, piloto: armadura de contenção com forma de fogo, colosso de tubos e espectro sem pernas.
import * as P from './heroi.mjs';const {Q,M,T,local,rng,surf,sheet,CK,selo,disco,aro,meio,toca,olha,medidas,membro,tira,nucleo,par,risco,maoSeg,mao,fole,contorno,linha,veia,naPele,torso,bracoM,pernaM,fenda,LADO,dist}=P;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc,sc3,mir,flipX,off,Tube,Loft,Ext,Puff,Skin3,Dec,reg,mk,lerp,ss,poly,cpoly,circ,star,stroke,u2,d2,m2,i2,o2,t2,groove:sulco0}=Q;const groove=(f,g,w=.012,d=.012)=>sulco0(f,g,max(w*1.6,.019),d*.75);const {PI,sin,cos,hypot,max,min,abs,exp,sqrt,atan2}=Math;
const AP=s=>['arm'+s,'fore'+s],LP=s=>['leg'+s,'shin'+s];
export default {
24(k){ // ENERGY KEEPER: traje de contenção sem cabeça, gola-fornalha com três fendas derretidas. A forma de fogo mora dentro, com esqueleto próprio, e só sai por um instante
 medidas(k,{head:[0,1.68,0],armL:[.62,1.62,-.02],foreL:[.88,1.3,0],handL:[.98,.86,.1],legL:[.22,.76,0],shinL:[.37,.48,.01],footL:[.46,.2,.02],hips:[0,.82,0],chest:[0,1.15,0],power:[-1.45,1.5,.5]},{hs:1.3,footY:.32});
 const VA=M.iron('#586b64',{m:.34,r:.46,g0:.72,g1:1.1}),VC=M.iron('#73877f',{m:.4,r:.42}),VE=M.iron('#2a3334',{m:.3,r:.56}),VP=M.iron('#232a2c',{m:.3,r:.55}),PT=M.rubber('#15171a',{r:.55}),AC=M.iron('#4a5456',{m:.5,r:.4}),FO=M.glow('#ff8a14',1.35),FC=M.glow('#ffd05a',1.6),VD=M.glow('#a4e01a',1.15),VF=M.lac('#4d6a1c',{r:.3});
 const C=(f,m,o)=>k.C(f,m,{w:['hips','chest'],soft:.1,...o}),H=(f,m,o)=>k.H(f,m,o);
 // ---- gola: cone de metal escuro, boca aberta com brasa dentro
 const c0=Loft([[-.1,.43,.37],[.02,.4,.35],[.16,.33,.3],[.27,.292,.27],[.33,.285,.262]],2,.02);const c=SD(.014,c0,Loft([[.02,.2,.18],[.16,.24,.22],[.5,.248,.226]],2,.02));k.hd=c0;
 const fx=[-.12,0,.12],fe=u2(...fx.map(x=>t2(stroke([[0,.06],[0,.19]],.04,1),x,0)));
 H(SD(.008,groove(c,(x,y,z)=>abs(y-.262),.006,.009),Dec(c0,fe,.02,1,.03)),VE,{h:.0098});H(Loft([[.05,.23,.21],[.09,.24,.22]],2,.01),FC,{h:.0125});H(at(aro2(.27,.249,.022),0,.328,0),AC,{h:.0095});function aro2(a,b,r){return P.elip(a,b,r)}
 for(const [x,s] of [[fx[0],'R'],[fx[2],'L']]){}k.eye(t2(stroke([[0,.06],[0,.19]],.033,1),0,-.125),FO,{x:.12,y:.125,t:-.006});H(Dec(c0,stroke([[0,.06],[0,.19]],.033,1),-.006,1,.03),FO,{h:.0085});
 H(Dec(c0,u2(...fx.map((x,i)=>stroke([[x,.06],[x+.004,-.03-.02*(i===1)],[x,-.075-.02*(i===2)]],u=>.0135-.006*sin(u*PI)+.004*u,4))),.006,1,.02),FO,{h:.0078});
 // ---- tronco barril
 const t=Loft([[.84,.37,.31],[.94,.47,.38],[1.1,.535,.43,.01],[1.32,.56,.44,.015],[1.5,.54,.42,.01],[1.63,.46,.37],[1.72,.38,.33]],2.3,.05);k.ts=t;
 C(groove(groove(t,(x,y,z)=>abs(y-1.0+.05*cos(atan2(x,z))),.008,.016),(x,y,z)=>y<1.02?1:abs(abs(atan2(x,z))-1.62),.007,.012),VA,{h:.0125});
 C(Skin3(t,reg((x,y,z)=>1.6-.17*(z>0?exp(-((x/.2)**2)):.25)-y),.034),PT,{h:.0112});C(Skin3(t,reg((x,y,z)=>{const q=1.6-.17*(z>0?exp(-((x/.2)**2)):.25);return abs(y-q-.012)-.017}),.05),VP,{h:.0102});
 C(linha(t,[[-.33,1.5,.3],[-.29,1.46,.34],[-.31,1.42,.34]],.005,.001),VP,{h:.008});C(linha(t,[[.38,1.2,.3],[.35,1.15,.34],[.37,1.1,.33]],.005,.001),VP,{h:.008});
 // emblema, orelhas com parafuso e mangueiras
 {const n=[0,.02,1],p=toca(t,[0,1.3,0],n,.9),V=(f,m,o)=>C(olha(f,p,n),m,o);V(SU(.014,Cyl(.205,.045,.015),at(Tor(.175,.03),0,.045,0)),VP,{h:.0105});V(at(Cyl(.142,.03,.01),0,.042,0),VF,{h:.0095});V(at(Tor(.14,.0115),0,.07,0),VD,{h:.0088});C(olha(rx(at(Ext(CK(.15,-.012,0,1,.105),.014,.005),0,0,.08),-PI/2),p,n),VD,{h:.0068});V(U(rng(8,i=>{const a=i*PI/4+.39;return at(S(.014),.178*sin(a),.073,.178*cos(a))})),AC,{h:.0078});
  for(const s of [1,-1]){const q=[s*.5,.03,.86],e=toca(t,[0,1.345,0],q,.9);C(olha(rx(B(.1,.075,.03,.016),-PI/2),e,q),VE,{h:.0102});C(olha(at(fenda(.034,.016,s*.5),s*.035,.032,0),e,q),VC,{h:.0078})}}
 C(fole(mir(Tube([[.13,1.16,.46,.05],[.27,1.06,.47,.055],[.43,1.01,.36,.058],[.535,1.03,.12,.058],[.53,1.1,-.14,.056],[.4,1.25,-.34,.054],[.2,1.36,-.43,.05]],6)),62,.008,[1,.4,.5]),PT,{h:.0108});
 // costas: válvula redonda e respiros
 {const n=[0,.05,-1],p=toca(t,[0,1.36,0],n,.9),V=(f,m,o)=>C(olha(f,p,n),m,o);V(SU(.012,Cyl(.19,.05,.015),at(Tor(.16,.026),0,.05,0)),VP,{h:.0112});V(at(U(Cyl(.03,.03,.008),...[0,1,2].map(i=>ry(B(.13,.012,.018,.006),i*PI/3))),0,.06,0),VC,{h:.0092});C(mir(U(rng(3,i=>at(B(.055,.011,.02,.005),.2,1.13-.045*i,-.41)))),FO,{h:.0085})}
 // ---- bacia
 k.W(groove(Loft([[.54,.12,.19],[.62,.3,.27],[.74,.39,.315],[.88,.38,.31]],2.3,.04),(x,y,z)=>abs(y-.8),.007,.012),VA,{h:.0122});
 if(!k.done)k.fin();
 for(const s of ['L','R']){const g=LADO[s],A=k.J['arm'+s],F=k.J['fore'+s],Ha=k.J['hand'+s];k.seg['arm'+s]=[A,F];k.seg['fore'+s]=[F,Ha];
  const a=(f,m,b='arm',o={})=>k.add(f,m,b+s,{world:1,h:.0115,...o}),pf=(f,c,n,r,b,w=.6)=>{const p=toca(f,c,n,.9);a(olha(Cyl(r*1.5,.008,.004),p,n),VP,b,{h:.0085});a(olha(fenda(r,.018,w),p,n),VC,b,{h:.0078})};
  // ombro escuro, braço de metal, antebraço-bola em duas conchas
  const o=SU(.05,E(.27,.255,.27,A[0]-g*.005,A[1]+.01,A[2]),E(.2,.17,.24,A[0]-g*.13,A[1]+.06,A[2])),bc=reg((x,y,z)=>A[1]-.085-(x-A[0])*g*.55-y);a(SI(.014,o,bc),VE);a(Skin3(o,reg((x,y,z)=>abs(bc(x,y,z)+.034)-.032),.022),VP);pf(o,A,[g*.55,.5,.75],.036,'arm');
  a(membro(A,F,g,[[.35,.14,.145],[.7,.155,.16],[1.05,.15,.155]],2.2),VA);a(membro(A,F,g,[[-.1,.12,.12],[1.1,.12,.12]]),PT,'arm',{w:AP(s),soft:.08});
  const fo=membro(F,Ha,g,[[-.26,.2,.21],[-.05,.275,.285,.01],[.25,.325,.335,.015],[.6,.33,.34,.015],[.9,.285,.295],[1.06,.235,.245]],2.1,.03),oc=membro(F,Ha,g,[[.78,.16,.17],[1.0,.2,.21],[1.4,.25,.25]]);
  a(SD(.012,groove(fo,local(F,Ha,g,(x,u)=>min(abs(u-.2),abs(u-.72)),.7),.008,.014),oc),VA,'fore',{h:.0122});a(tira(fo,F,Ha,g,(x,y)=>{const l=dist(F,Ha);return abs(y-.04*l)-.055},.016),VP,'fore');
  for(const [u,n,r] of [[.46,[g*.35,.0,.94],.032],[.46,[g*.98,.0,.1],.032],[.05,[g*.3,.35,.9],.03]])pf(fo,meio(F,Ha,u),n,r,'fore',g*.5);
  // pernas em anéis
  const L=k.J['leg'+s],K=k.J['shin'+s],Fo=k.J['foot'+s];k.seg['leg'+s]=[L,K];k.seg['shin'+s]=[K,Fo];a(membro(L,K,g,[[-.1,.15,.16],[1.1,.14,.15]]),PT,'leg',{w:LP(s),soft:.08});const cx=membro(L,K,g,[[-.3,.15,.17],[.05,.215,.225],[.45,.225,.235],[.74,.185,.195]],2.2,.03);a(cx,VA,'leg');pf(cx,meio(L,K,.3),[g*.25,.1,.95],.036,'leg');
  a(Loft([[.19,.2,.21,.01,Fo[0]-g*.01],[.27,.215,.225,.01,Fo[0]-g*.02],[.36,.205,.215,.01,Fo[0]-g*.04]],2.2,.025),VE,'shin');const an=Loft([[.35,.2,.215,.01,Fo[0]-g*.045],[.41,.235,.25,.012,Fo[0]-g*.055],[.5,.235,.25,.01,Fo[0]-g*.085],[.55,.2,.215,.01,Fo[0]-g*.1]],2.2,.02);a(groove(an,(x,y,z)=>abs(y-.385),.006,.01),VA,'shin');for(const q of [.55,-.45])pf(an,[Fo[0]-g*.07,.455,.01],[sin(q*g+.0),0,cos(q)],.028,'shin')}
 // botas: biqueira larga com três fendas
 {const ba=-.19,f=SI(.012,SU(.05,Loft([[ba,.2,.215,.02],[-.06,.195,.21,.02],[.06,.18,.19,0]],2.3,.03),E(.215,.15,.27,0,ba+.03,.1)),reg((x,y,z)=>ba-y)),fd=f2=>f2;k.bt=f;const g3=reg((x,y,z)=>max(min(...[-.088,0,.088].map(q=>abs(x-q)))-.024,ba+.03-y,y+.055,.14-z));k.pair(SD(.006,f,I(off(f,.02),g3)),VA,'footL',{h:.0115});k.pair(I(off(f,-.012),g3),PT,'footL',{h:.0115});k.pair(SI(.006,off(f,.008),reg((x,y,z)=>y-ba-.03)),VP,'footL',{h:.0108})}
 for(const s of ['L','R'])mao(k,s,'fist',VP,{fr:1.22,rh:.004});
 // ---------- forma de fogo: corpo esguio com esqueleto próprio, nasce da boca da gola
 {const FG={c:'#e8320a',m:0,r:.5,e:'#ff3c06',s:.5,d:0,g0:.8,g1:1.1},LZ=M.glow('#ffb02e',1.35),PR=M.cloth('#141214',{r:.7}),VB=M.paint('#55b81a',{r:.4,e:'#3f9a10',s:.25}),OV=M.glow('#d8ff4a',1.45),DE=M.glow('#fff3c8',1.25),CH=M.glass('#ff9a2a',.5,{e:'#ff8210',s:1.0});
  const by=1.9,X=(x,y,z=0)=>[x,by+y,z];k.bone('fogo',X(0,0),'chest');k.bone('fogoT',X(0,.55),'fogo');k.bone('fogoH',X(0,1.02),'fogoT');const J={AL:X(.26,.93,-.01),BL:X(.47,.64,.03),AR:X(-.26,.93,-.01),BR:X(-.47,.64,.03),ML:X(.72,.6,.16),MR:X(-.72,.6,.16)};for(const s of ['L','R']){k.bone('fogoA'+s,J['A'+s],'fogoT');k.bone('fogoB'+s,J['B'+s],'fogoA'+s)}
  const a=(f,m,b,o={})=>k.add(f,m,b,{world:1,h:.0095,...o}),cn=(f,b)=>a(f,LZ,b,{inv:1,h:.0125}),corpo=(f,b)=>{a(f,FG,b);cn(off(f,.011),b)};
  // tronco
  const tr=torso({pr:[[by+.42,.125,.1],[by+.52,.13,.1],[by+.66,.165,.12],[by+.8,.22,.14],[by+.93,.235,.13],[by+1.0,.13,.1],[by+1.06,.075,.075]],n:2.1,peito:[.1,by+.82,.105,.075,.05,.15],kp:.02,abd:[[by+.69,.05,.028],[by+.62,.047,.027],[by+.56,.043,.025]]});corpo(tr,'fogoT');
  a(Dec(tr,m2(stroke([[.17,by+.97],[.135,by+.82],[.03,by+.5]],.0235,4)),.016,1,.03),PR,'fogoT');a(Dec(tr,m2(stroke([[.17,by+.97],[.11,by+.8],[.1,by+.5]],.0235,4)),.016,-1,.03),PR,'fogoT');for(const y of [.865,.715])a(Dec(tr,i2(m2(stroke([[0,by+y],[.2,by+y+.008]],.02,2)),m2(poly([[0,by+.4],[.02,by+.4],[.145,by+.97],[0,by+1.1]]))),.011,1,.02),VB,'fogoT');
  const cn_=Loft([[by+.43,.142,.115],[by+.51,.142,.115]],2.1,.01);a(cn_,VB,'fogoT');{const p=[0,by+.47,surf(cn_,0,by+.47)];a(at(disco(.062,.018,.008),...p),VB,'fogoT');a(at(disco(.048,.012,.004),p[0],p[1],p[2]+.012),PR,'fogoT');a(at(Ext(CK(.056,-.004,0,1,.11),.01,.003),p[0],p[1],p[2]+.026),OV,'fogoT',{h:.006})}
  // pernas: a direita dobrada, a esquerda desce para dentro da gola; calção preto com barra verde
  const pd=SU(.02,Tube([[-.07,by+.38,0,.1],[-.2,by+.3,.12,.098],[-.33,by+.24,.24,.075]],4),Tube([[-.33,by+.24,.24,.074],[-.26,by+.1,.16,.066],[-.14,by-.02,.06,.045],[-.07,by-.1,.04,.03]],4)),pe=Tube([[.07,by+.38,0,.1],[.1,by+.2,.03,.092],[.09,by+.02,.02,.07],[.05,by-.16,0,.05]],4);corpo(pd,'fogo');corpo(pe,'fogo');
  const ca=SU(.03,Loft([[by+.3,.11,.1],[by+.37,.155,.118],[by+.45,.14,.11]],2.1,.02),off(SI(.01,pd,reg((x,y,z)=>-.235-x)),.012),off(SI(.01,pe,reg((x,y,z)=>by+.17-y)),.012));a(ca,PR,'fogo');a(Skin3(pd,reg((x,y,z)=>abs(x+.235)-.032),.022),VB,'fogo');a(Skin3(pe,reg((x,y,z)=>abs(y-by-.15+.35*(x-.1))-.032),.022),VB,'fogo');
  // braços abertos, punho preto, mãos de palma para cima
  for(const s of ['L','R']){const g=LADO[s],A=J['A'+s],F=J['B'+s],Ha=J['M'+s];corpo(SU(.02,Tube([[...A,.085],[...meio(A,F,.5),.07],[...F,.058]],3),S(.095,A[0]+g*.01,A[1],A[2])),'fogoA'+s);const an=Tube([[...F,.058],[...meio(F,Ha,.3),.07],[...meio(F,Ha,.8),.047],[...Ha,.043]],3);corpo(an,'fogoB'+s);a(tira(an,F,Ha,g,(x,y)=>abs(y-.2)-.024,.016),PR,'fogoB'+s);
   const pz=[Ha[0]+g*.06,Ha[1]+.01,Ha[2]+.03],d=[[.1,.045,.1],[.125,.03,.05],[.125,.02,-.005],[.1,.02,-.05]];const mm=SU(.014,E(.062,.03,.055,...pz),...d.map(([x,y,z])=>Tube([[pz[0]+g*x*.35,pz[1],pz[2]+z*.7,.022],[pz[0]+g*x*.85,pz[1]-.008,pz[2]+z,.02],[pz[0]+g*(x+.03),pz[1]+y,pz[2]+z*1.1,.013]],3)),Tube([[pz[0],pz[1]+.0,pz[2]+.03,.022],[pz[0]-g*.01,pz[1]+.05,pz[2]+.06,.018],[pz[0]-g*.005,pz[1]+.1,pz[2]+.06,.012]],3));corpo(mm,'fogoB'+s)}
  // cabeça em gota: olhos alados e sorriso de serra
  const hc=at(Loft([[0,.06,.065,.03],[.05,.093,.1,.02],[.15,.118,.122,.005],[.25,.105,.115,0],[.33,.055,.06,-.005]],2,.03),0,by+1.02,0);corpo(hc,'fogoH');const hy=y=>by+1.02+y;
  a(Dec(hc,m2(poly([[.012,hy(.13)],[.04,hy(.105)],[.09,hy(.125)],[.125,hy(.2)],[.15,hy(.265)],[.1,hy(.215)]],.004)),.014,1,.06),VB,'fogoH',{h:.008});a(Dec(hc,m2(poly([[.022,hy(.133)],[.045,hy(.117)],[.082,hy(.135)],[.108,hy(.19)]],.003)),.02,1,.05),OV,'fogoH',{h:.0072});
  a(mir(Puff2([[.1,.15],[.155,.17],[.2,.275],[.13,.215]])),VB,'fogoH',{h:.008});function Puff2(p){return at(Ext(poly(p.map(([x,y])=>[x,hy(y)]),.003),.012,.006),0,0,.05)}
  const zz=m2(poly([[0,hy(.058)],[.02,hy(.07)],[.036,hy(.058)],[.05,hy(.076)],[.072,hy(.096)],[.066,hy(.066)],[.05,hy(.04)],[.036,hy(.05)],[.02,hy(.032)],[0,hy(.044)]],.002));a(Dec(hc,o2(zz,.006),.005,1,.02),M.glow('#7a1000',.6),'fogoH',{h:.0075});a(Dec(hc,zz,.011,1,.02),DE,'fogoH',{h:.0068});
  // labaredas que ligam o corpo à fornalha
  k.bone('fogoL',X(0,-.02),'fogo');a(SU(.03,...rng(6,i=>{const q=i*PI/3+.3,r=.15+.05*Q.hash(i),h=.26+.2*Q.hash(i+4);return Tube([[r*sin(q),by-.14,r*cos(q),.05],[r*1.15*sin(q+.3),by+h*.4,r*1.15*cos(q+.3),.04],[r*.9*sin(q+.9),by+h,r*.9*cos(q+.9),.004]],4)})),CH,'fogoL',{h:.0115});a([[-.22,.62,-.1,1],[.24,.5,-.12,-1],[.05,1.2,-.14,1]].map(([x,y,z,g])=>Tube(rng(7,i=>{const u=i/6;return [x+g*.13*sin(u*4.2),by+y+u*.34,z+.05*cos(u*5),.014*(1-u)+.003]}),3)),CH,'fogoL',{h:.0092})}
 // poder: núcleo de brasa em gaiola
 k.Pw(S(.12),FO,{h:.0105});k.Pw(S(.07),FC,{h:.0105});k.Pw([0,1,2].map(i=>ry(rx(Tor(.165,.019),PI/2),i*PI/3)),VE,{h:.0095});k.Pw([at(Cyl(.07,.025,.01),0,.165,0),at(Cyl(.07,.025,.01),0,-.165,0)],VC,{h:.0095});
 k.oculto=['fogo'];
 k.traco={J:{head:[0,1.55,0],armL:[.59,1.52,-.02],foreL:[.84,1.2,.03],handL:[.92,.78,.13],legL:[.22,.72,0],shinL:[.35,.46,.01],footL:[.42,.19,.02],hips:[0,.78,0],chest:[0,1.08,0]},cab:1,br:1,co:1,mao:1.16,pe:1,tz:1};
 k.meta={weight:1.9,len:.95,em:['#ff8a14','#a4e01a'],step:.8,shape:'flame',idle:'breath',power:'cast',prank:'think',win:'flex',brake:'heel',fin:'smash',enter:'fall',ph:.2}},

33(k){ // TOXIC BEAST: colosso de músculo laranja, caveira sobre malha preta, reservatório nas costas e quatro mangueiras vivas
 medidas(k,{head:[0,2.24,.05],armL:[.54,2.0,-.02],foreL:[.74,1.58,0],handL:[.8,1.14,.1],legL:[.215,1.3,0],shinL:[.29,.82,.02],footL:[.32,.24,0],hips:[0,1.4,0],chest:[0,1.68,0],power:[-1.3,1.9,.5]},{hs:1.12,footY:.32});
 const PE=M.skin('#e8702a',{r:.46,g0:.8,g1:1.06}),VE=M.skin('#8a9a22',{r:.4}),PT=M.cloth('#17181c',{r:.72}),CA=M.cloth('#2b3046',{r:.82}),CE=M.cloth('#1c2032',{r:.86}),CO=M.leather('#1c1d21',{r:.5}),CC=M.leather('#2c2d33',{r:.5}),BR=M.cer('#e9e4da',{r:.38}),ME=M.steel('#3a3d44',{m:.75,r:.26}),MC=M.steel('#8d9199',{m:.8,r:.26}),MP=M.iron('#1d1f25',{m:.5,r:.34}),NE=M.lac('#86e00c',{r:.14,e:'#6ecf00',s:.42}),OL=M.glow('#ff2418',1.3),ES=M.lac('#0b0a0c',{r:.4});
 const verm=(x,y,z)=>{const u=ss(.5,.2,abs(x))*ss(2.16,1.9,y)*(z>-.05?1:.35);return [1-.14*u,1-.72*u,1-.2*u]};
 const H=(f,m,o)=>k.H(f,m,o),C=(f,m,o)=>k.C(f,m,{w:['hips','chest'],soft:.1,...o});
 // ---- cabeça: malha preta e máscara de osso
 const c=SU(.05,E(.2,.245,.225,0,.17,-.01),Loft([[-.15,.11,.12,.06],[-.07,.155,.17,.04],[.05,.19,.205,.01],[.16,.19,.21]],2.2,.03));k.hd=c;H(groove(c,(x,y,z)=>y<.3?1:abs(x),.005,.006),PT,{h:.0102});
 const ma=m2(poly([[0,.155],[.05,.18],[.115,.255],[.17,.235],[.182,.15],[.17,.055],[.115,.0],[.098,-.095],[.06,-.13],[0,-.135]],.008)),so=poly([[-.06,-.028],[.0,-.04],[.062,.0],[.07,.05],[.0,.02],[-.052,-.004]],.003);
 H(SD(.006,Dec(c,ma,.026,1,.04),mir(Dec(c,t2(so,.092,.13),.05,1,.0))),BR,{h:.0085});H(mir(Dec(c,t2(so,.092,.13,0,1.12),.008,1,.03)),ES,{h:.0085});k.eye(t2(so,.006,-.004,0,.62),OL,{x:.092,y:.13,t:.016});
 H(at(rx(Cap([0,.13,0],[0,.05,.016],.016,.024),0),0,-.0,surf(c,0,.09)+.012),BR,{h:.0085});k.mouth(u2(...[-.072,-.043,-.0145,.0145,.043,.072].map(x=>stroke([[x,-.035-.1*abs(x)],[x*.96,-.112+.25*abs(x)]],.0098,1))),ES,{on:c,t:.03,h:.0066});
 // ---- tronco
 const t=torso({pr:[[1.34,.27,.21],[1.46,.28,.215],[1.6,.315,.235],[1.76,.42,.28,.005],[1.92,.51,.295,0],[2.06,.46,.265,-.02],[2.15,.27,.2,-.02],[2.24,.17,.16,0]],peito:[.215,1.86,.24,.145,.1,.14],kp:.03,abd:[[1.66,.105,.052],[1.565,.1,.048],[1.48,.094,.044]],cost:[[.62,1.66,.1],[.6,1.58,.09]],trap:[[.1,2.3,-.02,.1],[.26,2.17,-.05,.13],[.44,2.07,-.04,.12]]});k.ts=t;k.seg.head=[[0,2.34,.03],[0,2.7,.03]];
 k.C(t,PE,{w:['hips','chest','head'],soft:.12,h:.0118,tom:verm});k.seg.head=undefined;
 C(Skin3(t,reg((x,y,z)=>{const a=abs(x),f=z>0?a-.255-.16*max(0,1.72-y)*0:9;return max(y-1.79+.35*max(0,z)*1,(z>.0?.262+.28*max(0,y-1.6)-a:-1))}),.012),PT,{h:.0112});
 // veias: nascem do pescoço, cruzam peito e abdome
 const vt=(ps,r=.0125)=>k.C(veia(t,ps,u=>r*(1-.55*u),.35),VE,{h:.0078});for(const s of [1,-1]){vt([[s*.12,2.24,.12],[s*.2,2.12,.2],[s*.33,2.07,.18],[s*.44,2.0,.2]],.015);vt([[s*.2,2.12,.2],[s*.12,2.04,.28],[s*.05,1.98,.3]],.012);vt([[s*.44,1.9,.25],[s*.3,1.84,.4],[s*.2,1.89,.42],[s*.1,1.86,.42]],.014);vt([[s*.3,1.84,.4],[s*.24,1.74,.38],[s*.2,1.7,.3],[s*.17,1.58,.3],[s*.2,1.48,.3]],.013);vt([[s*.1,1.86,.42],[s*.06,1.93,.4],[s*.07,2.02,.3]],.01);vt([[s*.44,1.9,.25],[s*.4,2.0,.25],[s*.3,2.04,.28]],.012);vt([[s*.17,1.58,.3],[s*.08,1.54,.3],[s*.05,1.45,.3]],.01);vt([[s*.3,2.1,-.2],[s*.25,1.95,-.3],[s*.3,1.82,-.3]],.014)}
 // ---- braços
 if(!k.done)k.fin();const SL={};for(const s of ['L','R']){const g=LADO[s],A=k.J['arm'+s],F=k.J['fore'+s],Ha=k.J['hand'+s],o={w:AP(s),soft:.12},f=bracoM(k,s,1.3,{k:.016});SL[s]=f;k.add(f,PE,'arm'+s,{...o,h:.0118,tom:(x,y,z)=>{const u=ss(1.95,1.45,y);return [1-.1*u,1-.6*u,1-.15*u]}});
  const V=(ps,r)=>k.add(veia(f,ps.map(([u,x,z])=>{const q=u<1?meio(A,F,u):meio(F,Ha,u-1);return [q[0]+g*x,q[1],q[2]+z]}),v=>r*(1-.5*v),.35),VE,'arm'+s,{...o,h:.0078});V([[-.3,.02,.2],[.1,.16,.18],[.35,.1,.2],[.62,.02,.2],[.95,.06,.15],[1.3,.02,.18]],.0155);V([[.35,.1,.2],[.55,.16,.12],[.8,.17,.06]],.012);V([[.1,.16,.18],[.2,.24,.05],[.45,.2,-.05]],.012);V([[-.3,.02,.2],[-.1,-.08,.2],[.2,-.06,.2]],.011);V([[.95,.06,.15],[1.15,.14,.08],[1.33,.1,.1]],.011);V([[.62,.02,.2],[.78,-.1,.16],[1.0,-.1,.12]],.011);
  // manopla de gomos, soquete e punho de couro
  const gm=membro(F,Ha,g,[[.36,.195,.2],[.42,.2,.205],[.9,.165,.17],[.98,.155,.16]],2,.012),gr=local(F,Ha,g,(x,u,f)=>{const a=atan2(x,f),n=PI/7;return abs(((a/n)%1+1)%1-.5)*n*.18},.5);k.add(groove(gm,gr,.009,.01),MP,'fore'+s,{world:1,h:.0108});k.add(membro(F,Ha,g,[[.3,.205,.21],[.36,.215,.22],[.45,.212,.216]],2,.01),ME,'fore'+s,{world:1,h:.0105});k.add(membro(F,Ha,g,[[.63,.192,.197],[.69,.19,.195]],2,.008),ME,'fore'+s,{world:1,h:.01});
  k.add(tira(gm,F,Ha,g,(x,y,f)=>{const a=atan2(x,f);return max(min(abs(a-.5),abs(a-1.9),abs(a+.9))*.17-.016,y-.42,.2-y)},.006),MC,'fore'+s,{world:1,h:.0095});
  const sp=toca(gm,meio(F,Ha,.42),[g*.8,0,-.35],.5),sn=[g*.35,.95,-.12];k.add(olha(SU(.006,Cyl(.066,.05,.01),at(Cyl(.055,.03,.008),0,.06,0)),sp,sn),MC,'fore'+s,{world:1,h:.0092});
  // mangueira do reservatório à manopla: acompanha ombro, cotovelo e antebraço
  k.seg.chest=[[g*.2,1.9,-.34],[g*.34,2.1,-.36]];k.add(Tube([[g*.3,2.0,-.37,.05],[g*.52,2.06,-.42,.05],[g*.78,1.97,-.37,.05],[g*.95,1.76,-.25,.05],[g*.99,1.6,-.15,.05],[sp[0]+sn[0]*.07,sp[1]+.09,sp[2],.05]],7),NE,'arm'+s,{w:['chest','arm'+s,'fore'+s],soft:.34,h:.0105});
  // ombro: soquete e alça curta
  const on=[g*.15,.85,-.45],op=toca(f,[A[0]-g*.02,A[1],A[2]],on,.6);k.add(olha(SU(.006,Cyl(.075,.045,.01),at(Cyl(.06,.03,.008),0,.055,0)),op,on),MC,'arm'+s,{world:1,h:.0092});k.add(Tube([[op[0]+on[0]*.08,op[1]+.08,op[2]-.04,.046],[op[0]+g*.01,op[1]+.24,op[2]-.1,.046],[g*.4,2.5,-.36,.046],[g*.3,2.42,-.42,.046],[g*.25,2.24,-.38,.046]],7),NE,'arm'+s,{w:['chest','arm'+s],soft:.3,h:.0105})}
 k.seg.chest=[[0,1.68,0],[0,2.18,0]];
 // reservatório
 k.C(SU(.03,at(rz(Cyl(.135,.24,.04),PI/2),0,2.1,-.36),B(.17,.3,.07,.05,0,1.88,-.32),mir(S(.12,.26,2.08,-.36))),MP,{h:.0118});k.C(mir(U(at(Cyl(.065,.05,.01),.25,2.2,-.38),at(rz(Cyl(.065,.05,.01),PI/2),.32,2.01,-.37))),MC,{h:.0095});k.C(at(Cyl(.07,.05,.01),0,2.24,-.38),MC,{h:.0095});k.C([at(rz(Cyl(.145,.02,.008),PI/2),.12,2.1,-.36),at(rz(Cyl(.145,.02,.008),PI/2),-.12,2.1,-.36)],ME,{h:.0098});k.C(U(rng(3,i=>at(B(.1,.018,.03,.008),0,1.97-.07*i,-.385))),NE,{h:.0092});
 // mangueira da nuca: presa no alto da máscara, com folga para a cabeça girar
 {const y=k.J.head[1]+.4;k.H(at(SU(.006,Cyl(.07,.04,.01),at(Cyl(.056,.03,.008),0,.05,0)),0,.41,-.02),MC,{h:.0092});k.seg.head=[[0,y,0],[0,y+.25,-.05]];k.seg.chest=[[0,2.1,-.4],[0,2.35,-.42]];k.add(Tube([[0,y+.07,.03,.047],[0,y+.26,-.02,.047],[0,y+.33,-.16,.047],[0,y+.22,-.32,.047],[0,y-.05,-.42,.047],[0,2.28,-.39,.047]],7),NE,'chest',{w:['head','chest'],soft:.5,h:.0105});k.seg.head=undefined;k.seg.chest=[[0,1.68,0],[0,2.18,0]]}
 // ---- cinto duplo com bolsos
 {const b=Loft([[1.2,.285,.235],[1.34,.305,.25],[1.46,.3,.245]],2.3,.02);k.W(SI(.006,b,reg((x,y,z)=>1.35-y)),CO,{h:.0108});k.W(SI(.006,off(b,.012),reg((x,y,z)=>abs(y-1.26+.03*cos(atan2(x,z)))-.04)),CC,{h:.0108});const bo=(a,y,w,h)=>{const n=[sin(a),0,cos(a)],p=toca(off(b,.012),[0,y,0],n,.7),q=f=>olha(rx(f,-PI/2),p,n);k.W(q(SU(.008,B(w,h,.045,.018),B(w*1.06,h*.42,.052,.014,0,h*.6,0))),CO,{h:.0102});k.W(q(at(S(.0125),0,h*.35,.052)),MC,{h:.0078})};for(const s of [1,-1]){bo(s*.42,1.4,.062,.062);bo(s*.95,1.4,.066,.066);bo(s*1.55,1.4,.06,.064);bo(s*.72,1.235,.06,.07);bo(s*1.2,1.225,.07,.085);bo(s*2.4,1.38,.07,.06)}
  const z=surf(off(b,.012),0,1.25);k.W(at(SD(.005,B(.085,.058,.02,.012),B(.066,.04,.04,.008,0,0,.04)),0,1.25,z+.006),MC,{h:.0092});k.W(at(B(.07,.044,.014,.006),0,1.25,z+.008),MP,{h:.0095});k.W(at(Ext(CK(.056,-.008,0,1,.115),.01,.003),0,1.25,z+.026),MC,{h:.0062})}
 // ---- calças com costura e dobras, botas de cadarço
 for(const s of ['L','R']){const g=LADO[s],L=k.J['leg'+s],K=k.J['shin'+s],Fo=k.J['foot'+s],o={w:LP(s),soft:.1};let f=SU(.03,pernaM(k,s,1.06,{k:.05}),Loft([[.34,.135,.14,0,Fo[0]-g*.0],[.5,.15,.155,0,Fo[0]-g*.01],[.62,.15,.155,0,Fo[0]-g*.02]],2,.04));const f0=f;f=mk((x,y,z)=>f0(x,y,z)-(exp(-(((y-.42)/.09)**2))*sin((y+z*.3+x*g*.3)*58)*.009+exp(-(((y-1.12)/.1)**2))*sin((y+(x*g-.2)*.9)*46)*.007),f0.b);k.add(f,CA,'leg'+s,{...o,h:.0125});k.add(linha(f,[[L[0]+g*.17,1.28,.1],[L[0]+g*.16,1.0,.14],[K[0]+g*.14,.8,.08],[Fo[0]+g*.12,.55,.08],[Fo[0]+g*.12,.38,.06]],.0095,.005),CE,'leg'+s,{...o,h:.0085})}
 k.W(Loft([[1.1,.12,.16],[1.18,.24,.2],[1.3,.285,.23],[1.37,.28,.225]],2.3,.04),CA,{h:.0125});
 {const ba=-.225,f=SI(.01,SU(.04,Loft([[ba,.125,.15,0],[-.05,.12,.145,0],[.12,.125,.14,-.005],[.19,.135,.145,-.005]],2.1,.03),E(.145,.115,.2,0,ba+.055,.13)),reg((x,y,z)=>ba+.03-y));k.bt=f;k.pair(groove(f,(x,y,z)=>min(abs(z-.2+.5*(y-ba)),z>.06||y>.1?1:abs(y-.02)),.006,.011),CO,'footL',{h:.0112});k.pair(groove(mk((q=>(x,y,z)=>q(x,z,y-ba-.02))(Ext(cpoly([[0,-.17],[.12,-.14],[.13,0],[.165,.14],[.14,.29],[0,.35],[-.14,.29],[-.165,.14],[-.13,0],[-.12,-.14]],4),.035,.01)),[-.18,ba-.03,-.18,.18,ba+.06,.37]),(x,y,z)=>y>ba+.02?1:abs(((z/.062)%1+1)%1-.5)*.062,.012,.014),CC,'footL',{h:.0105});
  k.pair(Skin3(f,reg((x,y,z)=>max(abs(y-.165)-.035)),.016),CC,'footL',{h:.0102});k.pair(U(rng(5,i=>{const y=.1-.05*i,zf=surf(f,0,y);return Tube([[-.055,y+.018,surf(f,.055,y+.018)+.006,.0095],[0,y,zf+.012,.0095],[.055,y-.018,surf(f,.055,y-.018)+.006,.0095]],2)})),ME,'footL',{h:.0078})}
 for(const s of ['L','R'])mao(k,s,'fist',CO,{fr:1.1,rh:.008});
 // poder: frasco de toxina
 k.Pw(Loft([[-.15,.1,.1],[-.11,.13,.13],[.06,.13,.13],[.1,.1,.1]],2,.02),M.glass('#a8f02a',.45,{e:'#7ad800',s:.5}),{h:.0105});k.Pw([at(Cyl(.105,.03,.01),0,.13,0),at(Cyl(.12,.025,.01),0,-.16,0)],ME,{h:.0098});k.Pw([S(.05,0,-.05,0),S(.03,.04,.03,.02),S(.022,-.04,.05,-.01)],NE,{h:.0095});
 k.traco={J:{head:[0,1.82,.04],armL:[.55,1.46,-.01],foreL:[.75,1.13,.02],handL:[.84,.79,.12],legL:[.21,.78,0],shinL:[.265,.48,.01],footL:[.3,.17,0],hips:[0,.84,0],chest:[0,1.1,0]},cab:1.18,cabD:[0,-.06,.02],br:.94,co:1,mao:1.1,pe:.98,tz:.9};
 k.meta={weight:1.7,len:1,em:['#9df01a','#ff7a2a'],step:.9,shape:'gota2',idle:'breath',power:'slam',prank:'flex',win:'flex',brake:'heel',fin:'smash',enter:'fall',ph:.5}},

13(k){ // SHY GHOST: manto espectral de dobras cinza e marcas escuras, um olho só na fenda, braços longos de cotovelo pontudo e cauda de fumaça no lugar das pernas
 k.noLegs();medidas(k,{head:[0,1.98,.06],armL:[.34,1.66,0],foreL:[.66,1.36,.0],handL:[.74,.94,.14],hips:[0,.98,0],chest:[0,1.3,0],power:[-1.15,1.6,.5]},{hs:1.16});
 const CZ=M.skin('#6d6976',{r:.6,g0:.66,g1:1.12}),CC=M.skin('#86818f',{r:.56,g0:.72,g1:1.1}),ES=M.skin('#25242d',{r:.55}),OL=M.glow('#c86aff',1.25),OC=M.glow('#f3c8ff',1.5),PU=M.lac('#3a0c52',{r:.2}),VE=M.glass('#7f7a92',.7,{r:.55}),FU=M.glass('#c9c4e0',.34,{r:.6}),AC=M.steel('#a3a3ab',{r:.3}),PR=M.lac('#0e0e12',{r:.3});
 const H=(f,m,o)=>k.H(f,m,o);
 // ---- capuz: gota alta, levemente caída para o lado do olho
 const c=SU(.08,E(.25,.3,.255,.015,.33,-.015),E(.235,.28,.24,-.005,.12,.01),Loft([[-.16,.16,.16,0],[0,.215,.21,0]],2,.04));k.hd=c;
 const X=x=>(x-672)*.00222,Y=y=>.63-(y-25)*.00222,pt=L=>L.map(([a,b])=>[X(a),Y(b)]),dec=(p,w,m=ES,t=.006,o={})=>H(Dec(c,stroke(pt(p),w,6),t,1,.03),m,{h:.0092,...o});H(c,CZ,{h:.0118});
 // marcas escuras: descem da testa, contornam o olho e escorrem pelo queixo
 dec([[598,62],[640,42],[690,44],[728,78],[733,125],[712,165],[700,190]],u=>.02+.03*sin(u*PI*.95));dec([[690,60],[682,92],[648,128],[628,150]],u=>.038*(1-u)+.003);dec([[664,290],[628,335],[598,385],[606,440]],u=>.042-.012*u);
 // pétalas de tecido em relevo: a grande cruza o rosto, a menor fecha por baixo
 const pe=(p,t,m)=>{const g=cpoly(pt(p),5);H(P.almofada(c,(x,y,z)=>z<-.02?.3:g(x,y),t,.075),m,{h:.0102})};pe([[722,106],[700,98],[655,128],[590,190],[545,258],[528,322],[545,362],[575,345],[620,300],[668,240],[690,185],[716,140]],.042,CC);pe([[752,262],[700,282],[650,322],[622,372],[628,412],[655,408],[700,362],[742,315]],.036,CC);
 // olho na fenda, inclinado
 {const q=pt([[694,222]])[0],lf=(w,h)=>cpoly([[-w*.55,-h],[-w,-h*.2],[-w*.35,h*.55],[w*.7,h],[w,h*.25],[w*.45,-h*.55]],5);H(Dec(c,t2(lf(.046,.13),q[0],q[1],-.12),.014,1,.03),ES,{h:.0088});k.eye(t2(lf(.03,.088),0,0,-.12),OL,{x:q[0],y:q[1],one:1,t:.021});k.eye(t2(lf(.016,.05),.004,0,-.12),OC,{x:q[0],y:q[1],one:1,t:.026});k.eye(circ(.0125,.002,.006,.6),PU,{x:q[0],y:q[1],one:1,t:.032,h:.0066})}
 // costas do capuz: risco que desce a nuca
 H(Dec(c,stroke([[-.1,.5],[.02,.42],[.06,.25],[-.04,.08],[-.02,-.08]],u=>.012+.028*sin(u*PI),6),.006,-1,.03),ES,{h:.0095});
 // ---- manto dos ombros, peito e cintura de fumaça
 const t=SU(.05,Loft([[.84,.2,.17,-.01],[.96,.215,.18],[1.1,.165,.14,.0],[1.24,.2,.155,.005],[1.42,.3,.2,.01],[1.58,.32,.2,0],[1.7,.24,.17],[1.8,.16,.14,.02]],2.1,.05));k.ts=t;const wc=['hips','chest'];k.C(t,CZ,{w:wc,soft:.14,h:.0118});
 const tr=(p,w,m=ES,side=1)=>k.C(Dec(t,stroke(p,w,6),.007,side,.03),m,{w:wc,soft:.14,h:.0092});
 tr([[-.29,1.46],[-.2,1.52],[-.05,1.51],[.08,1.45],[.2,1.44]],u=>.045*sin(.5+u*2.3)*.9);tr([[-.28,1.44],[-.26,1.34],[-.22,1.27]],u=>.03*(1-u)+.004);tr([[.2,1.38],[.1,1.33],[.02,1.24],[.03,1.14]],u=>.04*(1-u)+.006);tr([[-.19,1.14],[-.08,1.08],[.05,1.02],[.2,.9]],u=>.022+.03*sin(u*PI));tr([[.27,1.52],[.25,1.4],[.19,1.28],[.14,1.2]],u=>.03*sin(.3+u*2.6));tr([[.27,1.5],[.1,1.44],[-.12,1.36],[-.2,1.22]],u=>.034*(1-u*.8),ES,-1);tr([[.14,1.1],[0,1.04],[-.16,.94]],u=>.03*sin(.4+u*2.3),ES,-1);
 // gola drapeada: pregas grossas que se cruzam no peito
 {const g=[[[-.33,1.67,-.02],[-.24,1.66,.14],[-.1,1.585,.23],[.03,1.53,.245]],[[.33,1.67,-.02],[.26,1.66,.13],[.14,1.585,.215],[.02,1.525,.24]],[[-.24,1.77,-.02],[-.19,1.745,.13],[-.08,1.67,.21],[.04,1.61,.22]],[[.24,1.77,-.02],[.2,1.745,.12],[.12,1.67,.2],[.02,1.61,.215]],[[-.33,1.64,-.02],[-.2,1.64,-.15],[0,1.64,-.17],[.2,1.64,-.15],[.33,1.64,-.02]]];k.C(SU(.035,...g.map((p,i)=>Tube(p.map((q,j)=>[...q,(i<2||i===4?.066:.056)*(i<4?[1,1.05,.95,.6][j]:1)]),5))),CC,{w:['chest'],h:.0112})}
 // pano do capuz: desce da nuca e das faces até cobrir os ombros, dividido entre cabeça e peito
 {const hy=k.J.head[1];k.seg.head=[[0,hy-.12,.04],[0,hy+.3,.03]];const pano=SU(.05,Loft([[1.56,.36,.235,-.01],[1.66,.32,.235,.0],[1.78,.262,.225,.02],[1.9,.236,.225,.045],[2.0,.215,.215,.05]],2.1,.05),mir(Tube([[.17,1.9,.1,.05],[.25,1.74,.1,.06],[.33,1.6,.03,.05]],4)));k.add(pano,CZ,'chest',{w:['head','chest'],soft:.34,world:1,h:.0112});k.add(Dec(pano,stroke([[-.1,1.97],[-.13,1.86],[-.03,1.74],[.06,1.66]],u=>.012+.034*sin(u*PI),6),.007,1,.03),ES,'chest',{w:['head','chest'],soft:.34,world:1,h:.0092});k.seg.head=undefined}
 // pingente CK
 {k.chain('pingente',[[.01,1.55,.27],[.01,1.47,.285],[.01,1.37,.285]],'chest',{k:60,c:6,g:1});const p=[.01,1.43,.3];k.add(U(Cap([.01,1.56,.28],[.01,1.49,.3],.011)),AC,'pingente0',{world:1,h:.0082});k.add(at(SU(.006,disco(.062,.014,.006),aro(.058,.011)),...p),AC,'pingente1',{world:1,h:.0085});k.add(at(disco(.05,.008,.003),p[0],p[1],p[2]+.012),PR,'pingente1',{world:1,h:.0085});k.add(at(Ext(CK(.062,-.004,0,1,.115),.01,.003),p[0],p[1],p[2]+.024),AC,'pingente1',{world:1,h:.006})}
 // ---- cauda: véus que se torcem e somem em ponta
 {const ps=[[0,.97,0],[.045,.8,-.02],[.085,.63,-.06],[.02,.46,-.1],[-.085,.33,-.08],[-.07,.19,-.02],[.06,.13,.05]],cc=k.chain('cauda',ps,'hips',{k:34,c:5,g:-.15,amp:.16,sp:.9}),o={world:1,w:['hips',...cc],soft:.16};
  const r=[.195,.2,.175,.135,.09,.05,.004],P_=u=>{const q=u*6,a=min(5,Math.floor(q)),f=q-a;return [ps[a].map((v,e)=>lerp(v,ps[a+1][e],f)),lerp(r[a],r[a+1],f)]},esp=(g0,v,rr,n=13,u1=1)=>Tube(rng(n,i=>{const u=i/(n-1)*u1,[p,R]=P_(u),g=g0+u*v;return [p[0]+R*.86*cos(g),p[1],p[2]+R*.86*sin(g),rr(u/u1)*R+.003]}),4);
  const corpo=SU(.035,Tube(ps.map((p,i)=>[...p,r[i]*.84]),6),esp(.4,4.4,u=>.36*min(1,u*5)),esp(2.5,4.4,u=>.33*min(1,u*5)),esp(4.5,4.4,u=>.34*min(1,u*5)));const fim=(x,y,z)=>.06*Q.ss(.52,.2,y);k.add(mk((x,y,z)=>corpo(x,y,z)+fim(x,y,z),corpo.b),CZ,cc[0],{...o,h:.0112});k.add(SI(.02,off(corpo,.003),reg((x,y,z)=>y-.5)),VE,cc[2],{...o,h:.0098});
  for(const [g0,w] of [[1.45,.2],[3.6,.17]])k.add(linha(corpo,rng(8,i=>{const u=.02+i/7*.6,[p,R]=P_(u),g=g0+u*4.4;return [p[0]+R*cos(g),p[1],p[2]+R*sin(g)]}),u=>w*.2*sin(.25+u*2.75)+.003,.006),ES,cc[0],{...o,h:.0092});
  k.add([[.2,.9,.05,1],[-.2,.8,-.05,-1],[.14,.5,-.1,1]].map(([x,y,z,g])=>Tube(rng(8,i=>{const u=i/7;return [x+g*(.11*sin(u*3.4)+.05*u),y+.1-.34*u,z-.06*sin(u*4),.012*sin(.25+u*2.7)+.002]}),3)),FU,cc[1],{world:1,h:.0085})}
 // ---- braços: ombro coberto, cotovelo em lâmina para fora, antebraço que afina
 if(!k.done)k.fin();for(const s of ['L','R']){const g=LADO[s],A=k.J['arm'+s],F=k.J['fore'+s],Ha=k.J['hand'+s],o={w:AP(s),soft:.12};k.seg['arm'+s]=[A,F];k.seg['fore'+s]=[F,Ha];
  const f=SU(.05,Tube([[A[0]-g*.1,A[1]-.0,A[2],.12],[...A,.115],[...meio(A,F,.5),.082],[...F,.1],[...meio(F,Ha,.3),.1],[...meio(F,Ha,.72),.062],[...Ha,.056]],5),Tube([[F[0]-g*.02,F[1]-.06,F[2],.085],[F[0]+g*.1,F[1]+.02,F[2]-.03,.07],[F[0]+g*.17,F[1]+.15,F[2]-.07,.036],[F[0]+g*.19,F[1]+.29,F[2]-.1,.004]],5));k.add(f,CZ,'arm'+s,{...o,h:.0112});
  const V=(ps,w)=>k.add(linha(f,ps.map(([u,x,z])=>{const q=u<1?meio(A,F,u):meio(F,Ha,u-1);return [q[0]+g*x,q[1],q[2]+z]}),w,.007),ES,'arm'+s,{...o,h:.009});V([[.3,-.05,.08],[.42,.0,.1],[.5,.09,.05],[.55,.1,-.05]],u=>.028*sin(.35+u*2.4));V([[.98,.1,.06],[1.12,.04,.11],[1.3,-.04,.1],[1.42,-.09,.05]],u=>.034*sin(.35+u*2.5));V([[.06,.08,.1],[.18,.02,.12],[.34,-.07,.07]],u=>.026*sin(.35+u*2.4));
  maoSeg(k,s,CZ,CZ,{curl:s==='L'?.8:1.05,r:.026,pt:.62,len:1.42,w:.8,splay:1.35,garra:CC,gl:.75})}
 // poder: o próprio olho, grande e assustado
 k.Pw(sc3(S(.16),1,.8,.8),PR,{h:.0105});k.Pw(at(sc3(S(.11),.8,1.02,.5),0,0,.09),OL,{h:.0095});k.Pw(at(S(.04),0,.0,.135),PU,{h:.0085});k.Pw(at(S(.022),-.035,.045,.14),OC,{h:.0075});
 k.traco={J:{head:[0,1.72,.05],armL:[.37,1.47,0],foreL:[.66,1.2,.0],handL:[.76,.84,.14],hips:[0,.9,0],chest:[0,1.14,0]},cab:1.04,br:1,an:1,mao:1,tz:1};
 k.meta={weight:.85,len:1.05,em:['#c86aff','#d8d4ee'],step:1,shape:'gota2',idle:'float',power:'cast',prank:'hide',win:'ascend',brake:'wobble',fin:'implode',enter:'rise',ph:.7}},
};
