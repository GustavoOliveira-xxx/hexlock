import * as K from '../build/kits.mjs';const {Q,Char,M,T,put,mx,lens,drop,crescent,heart,diamond,bolt,spade,club,gear2,flame2,spiral2,grin,feather,rib,petal,leaf,crystal,gem,brill,facet,horn,ringed,topHat,torso,V2,shirtV,lapels,lapel,belt,buttons,collar,neck,epaulette,turned,sheet,lathe,join,xf,flat,card2,LX,eyes,brow,head,carve,skirt,pauldron,tail,wings,wingAdd,alongP,rose,flower,note2,thread,stache,limbs,suckers,armFin,ear,sc3at,brushTail,cloud,rock,quads,mirrorBall,plate,hull,mirP,fold,vox,voxBox,addVox,blockHands,meshSDF,angry,chainLinks}=K;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc,sc3,mir,flipX,off,shell,groove,dis,radial,twist,spl,Tube,Loft,Ext,Puff,Rev,Dec,Skin3,reg,surf,clamp,lerp,ss,mk,Pl,poly,cpoly,circ,star,ngon,stroke,u2,d2,i2,o2,t2,m2,noise,hash,BIG}=Q;const {PI,sin,cos,hypot,max,min,abs,exp,atan2,floor,sqrt}=Math;
const rng=(n,f)=>Array.from({length:n},(_,i)=>f(i));const box2=(w,h,r=.006)=>poly([[-w+r,-h+r],[w-r,-h+r],[w-r,h-r],[-w+r,h-r]],r);
const ring=(R,r,ax='y')=>ax==='z'?rx(Tor(R,r),PI/2):ax==='x'?rz(Tor(R,r),PI/2):Tor(R,r);
// SENTINELA CK (id 86, categoria Skins Secretas CK)
// Polimento da base enviada pelo dono do projeto (fontes/sentinela-origem). Os contornos das placas, as cores, o núcleo oval, as
// barbatanas, a gola de energia, a faixa em V e as luzes de queixo e palma vêm de sentinela-design.js, na escala do jogo (e = 0,56).
// O que muda: superfícies contínuas no lugar das facetadas, corpo em V, pernas com peso, cinco dedos com ossos e rosto separado em peças.
const e=.56,Y0=1.047,Yp=.896;const tp=p=>p.map(([x,y])=>[x*e,Y0+y*e]),pp=p=>p.map(([x,y])=>[x*e,Yp+y*e]);
const PEARL='dce6f2',WHITE='f8fcff',EDGE='a5b7d0',TITAN='627d9a',NAVY='172b43',INNER='0c1827',RUBBER='31405b',CY='47dcf9',ICE='bdf8ff';
// placa almofadada: segue a superfície de baixo, cresce da borda para o meio e assenta com quina macia
const almofada=(f,g,t,w=.06,b)=>mk((x,y,z)=>{const q=g(x,y,z);const u=min(1,max(0,-q/w)),alto=t*(.45+.55*sqrt(1-(1-u)*(1-u)));const d=f(x,y,z),a=max(d-alto,-d-.02),h=max(.012-abs(a-q),0)/.012;return max(a,q)+h*h*.003},b||[f.b[0]-t,f.b[1]-t,f.b[2]-t,f.b[3]+t,f.b[4]+t,f.b[5]+t]);
const frente=(g,lado=1)=>(x,y,z)=>z*lado<-.02?.3:g(x,y);
export default function sentinela(k){
 const PE=M.paint('#'+PEARL,{m:.28,r:.24}),WH=M.paint('#'+WHITE,{m:.18,r:.18}),ED=M.paint('#'+EDGE,{m:.55,r:.3}),TI=M.steel('#'+TITAN,{r:.36}),NA=M.paint('#'+NAVY,{r:.42}),IN=M.matte('#'+INNER,{r:.55}),RU=M.rubber('#'+RUBBER),CI=M.glow('#'+CY,1.35),IC=M.glow('#'+ICE,1.7);
 const SK=M.skin('#e6b08c'),SK2=M.skin('#c98a68'),HR=M.fur('#202437'),H2=M.fur('#3a4160'),BB=M.fur('#1a1823');
 k.J.head=[0,2.12,0];k.J.armL=[.475,1.45,-.01];k.J.foreL=[.68,1.13,.0];k.J.handL=[.83,.86,.06];k.J.legL=[.185,.8,0];k.J.shinL=[.205,.475,.01];k.J.footL=[.215,.17,0];k.J.wisp=[0,1.64,0];k.hs=1.16;k.footY=.14;
 // ---------- cabeça: queixo quadrado, maçãs do rosto, nariz reto
 let h=SU(.06,Loft([[-.44,.13,.15,.085],[-.35,.235,.245,.06],[-.2,.305,.32,.02],[0,.335,.35],[.2,.33,.345],[.34,.25,.27]],2.35,.06),K.nariz(.05,.352,{y:-.07,p:.045}),mir(E(.1,.05,.06,.19,-.06,.235)),mir(E(.12,.03,.05,.15,.12,.285)),E(.1,.06,.06,0,-.35,.25));
 h=SD(.02,h,mir(Cap([.105,-.1,.41],[.165,-.2,.36],.012)));k.hd=h;k.H(h,SK,{h:.0098});
 // elmo: faixa da testa em V, guardas de têmpora e mandíbula, nuca fechada e queixeira com luz
 const vao=cpoly([[0,.128],[.07,.165],[.17,.205],[.262,.19],[.3,.09],[.298,-.06],[.272,-.19],[.215,-.29],[.13,-.345],[.075,-.325],[0,-.315],[-.075,-.325],[-.13,-.345],[-.215,-.29],[-.272,-.19],[-.298,-.06],[-.3,.09],[-.262,.19],[-.17,.205],[-.07,.165]],4);
 const hb=SU(.07,Loft([[-.46,.13,.15,.09],[-.36,.25,.262,.06],[-.2,.33,.345,.015],[0,.358,.362],[.2,.35,.352],[.33,.27,.28]],2.3,.06),E(.27,.27,.15,0,.02,-.25),E(.1,.075,.07,0,-.385,.2));
 const topo=(x,y,z)=>y-.275-.05*max(0,-z)*2+.03*max(0,z)*3-.02*cos(x*9);
 const casco=(x,y,z)=>max(z>.02?-vao(x,y):-9,topo(x,y,z));
 k.H(almofada(hb,casco,.05,.05),PE,{h:.0098});
 k.H(Skin3(hb,(x,y,z)=>z<.02?.3:abs(vao(x,y)+.004)-.0095,.045,.03),TI,{h:.0088});// friso do vão do rosto
 k.dec(cpoly([[0,.262],[.05,.243],[.018,.19],[0,.158],[-.018,.19],[-.05,.243]],3),ED,{on:hb,t:.056});
 k.H(Skin3(hb,(x,y,z)=>max(abs(z+.02+.16*(y+.05))-.007,y-.24,-.36-y),.053),IN,{h:.0085});k.H(Skin3(hb,(x,y,z)=>max(abs(y+.13+.1*abs(x))-.007,z+.04),.053),IN,{h:.0085});k.H(Skin3(hb,(x,y,z)=>max(abs(abs(x)-.105)-.02,y+.02,-.29-y,z+.05),.056),TI,{h:.0085});k.H(Skin3(hb,(x,y,z)=>max(abs(abs(x)-.105)-.0075,y+.05,-.25-y,z+.05),.062),CI,{h:.0085});
 {const o=(f,x)=>at(rz(f,PI/2),x,-.02,-.015);const X=.392;k.H(mir(o(SU(.012,Cyl(.092,.026,.014),Tor(.078,.016)),X)),TI);k.H(mir(o(Cyl(.062,.02,.01),X+.022)),IN);k.H(mir(o(Tor(.05,.009),X+.04)),CI,{h:.008});k.H(mir(o(Cyl(.024,.012,.006),X+.034)),ED,{h:.008})}// articulação do elmo sobre a orelha
 {const z=surf(hb,0,-.375);k.H(at(sc3(rx(Cyl(.052,.016,.008),PI/2),1,.72,1),0,-.372,z+.036),TI,{h:.0085});k.H(at(sc3(rx(Cyl(.036,.012,.006),PI/2),1,.72,1),0,-.372,z+.05),IC,{h:.008})}// luz do queixo
 // olhos separados, com pálpebra; sobrancelhas em ossos próprios, a esquerda dele um pouco mais alta: confiança
 K.olhoHQ(k,{x:.135,y:.045,w:.084,h:.07,lid:[.34,.5],iris:'#8fc4ea',escuro:'#1f3c5c',palp:SK2,r:.05,fio:.007,baixo:.72,dx:-.006,ink:M.matte('#17141f')});
 K.sobr(k,BB,[[.048,.137,.388,.015],[.14,.172,.372,.024],[.25,.143,.298,.006]],{alt:[[.048,.128,.39,.015],[.14,.156,.374,.024],[.25,.133,.298,.006]]});
 k.dec(m2(stroke([[.075,-.018],[.13,-.034],[.19,-.018]],u=>.005*sin(PI*u)+.001)),SK2,{t:.004});
 // boca com meio sorriso; bigode fino, cavanhaque que desce até a luz
 k.mouth(cpoly([[-.1,-.2],[-.03,-.199],[.04,-.196],[.122,-.164],[.075,-.206],[0,-.219],[-.06,-.214]],5),M.matte('#5a2a26'),{t:.012,c:[0,-.2]});k.mouth(cpoly([[-.02,-.2035],[.04,-.2],[.1,-.18],[.05,-.2075],[.0,-.211]],4),M.cer('#fffaf2'),{t:.018});k.mouth(cpoly([[-.062,-.219],[0,-.223],[.07,-.212],[.034,-.246],[-.03,-.247]],4),M.skin('#c57a66'),{t:.012});
 k.dec(m2(stroke([[.012,-.142],[.06,-.143],[.115,-.165],[.142,-.205],[.138,-.262],[.112,-.31]],u=>.0135*(1-.35*u)+.0015)),BB,{t:.02});k.dec(cpoly([[-.05,-.272],[0,-.262],[.05,-.272],[.092,-.3],[.1,-.34],[0,-.345],[-.1,-.34],[-.092,-.3]],4),BB,{t:.02});
 // cabelo baixo num volume só, repartido do lado direito dele e penteado para trás e para o outro lado; sulcos de pente, contorno em pontas e fios soltos na têmpora
 const tri=v=>abs(v-floor(v)-.5)*2,lin=(x,z)=>{const a=atan2(x,-z);return .265+.02*cos(x*9)-.03*max(0,z)*3-(z<.12?.03+.045*ss(.12,-.2,z)+(.035+.012*sin(a*5))*tri(a*2.6+.2*sin(a*3)):.0)};
 const dom=SU(.09,I(off(hb,.03),mk((x,y,z)=>-(y-.12),[-.6,0,-.6,.6,.8,.6])),E(.285,.15,.285,.02,.33,-.02),E(.2,.1,.13,.03,.375,.16));
 const pente=(x,y,z)=>{const q=(x+.2)*.86+(z-.25)*.34+.25*(y-.4),v=q*13+.35*sin(z*7+x*4);return .011*(1+cos(v*2*PI))**1.25*.62};
 const cab=mk((x,y,z)=>max(dom(x,y,z)+pente(x,y,z)-.012,(lin(x,z)-y)*.8),dom.b.map((v,i)=>v+(i<3?-.03:.03)));k.H(cab,HR,{h:.0112});
 // franja: três mechas que nascem no repartido e atravessam a testa por cima da faixa
 k.H(SU(.02,Tube([[-.2,.3,.27,.02],[-.09,.35,.325,.042],[.06,.355,.335,.046],[.2,.315,.285,.036],[.3,.25,.19,.007]],5),Tube([[-.21,.33,.22,.02],[-.06,.41,.25,.046],[.12,.41,.23,.046],[.27,.33,.13,.03],[.34,.26,.03,.006]],5)),HR,{h:.0092});
 k.H([Tube([[-.21,.315,.27,.02],[-.29,.31,.24,.024],[-.36,.225,.2,.014],[-.385,.13,.19,.003]],4),Tube([[-.22,.34,.18,.022],[-.33,.335,.14,.024],[-.395,.25,.1,.013],[-.415,.17,.09,.003]],4),Tube([[-.16,.34,.32,.016],[-.235,.315,.33,.019],[-.295,.235,.3,.011],[-.315,.165,.285,.003]],4)],HR,{h:.0085});
 k.H([Tube([[-.13,.375,.31,.004],[.0,.415,.32,.01],[.13,.39,.29,.009],[.24,.32,.2,.003]],4),Tube([[-.12,.44,.2,.004],[.03,.475,.17,.011],[.17,.45,.1,.01],[.28,.37,-.02,.003]],4),Tube([[-.08,.465,.02,.004],[.07,.485,-.03,.01],[.2,.43,-.12,.009],[.27,.34,-.2,.003]],4)],H2,{h:.0082});
 // ---------- tronco em V
 const tr=Loft([[.72,.2,.15],[.8,.225,.17],[.9,.232,.178],[1.0,.262,.19,.004],[1.15,.345,.225,.008],[1.3,.408,.242,.004],[1.42,.395,.225,-.006],[1.52,.29,.19,-.012],[1.6,.2,.16,-.012]],2.35,.04);const pt=SU(.05,tr,mir(E(.19,.125,.09,.2,1.4,.17)),mir(E(.12,.09,.06,.21,1.36,-.19)));
 k.ts=pt;k.C(pt,NA,{w:['hips','chest'],soft:.12,h:.0135});k.seg.hips=[[0,.6,0],[0,.88,0]];k.seg.chest=[[0,1.0,0],[0,1.4,0]];
 // peitoral: aro de titânio e placa de porcelana com o contorno da base
 const cv=tp([[.05,.93],[.36,1.02],[.655,.96],[.775,.78],[.69,.54],[.49,.4],[.1,.385],[.04,.52]]),pe=m2(cpoly(cv,5)),co=circ(.158,0,Y0+.743*e,1.16);
 k.C(almofada(pt,frente((x,y)=>max(pe(x,y)-.012,-co(x,y)+.0)),.026,.03),TI);k.C(almofada(pt,frente((x,y)=>max(pe(x,y)+.008,-co(x,y)+.012)),.058,.075),PE,{h:.0105});
 k.C(Dec(pt,m2(t2(circ(.017,0,0,2),.255,1.515)),.066),IC,{h:.0085});k.C(Dec(pt,m2(stroke([[.36,1.29],[.31,1.265],[.24,1.263]],u=>.0085*(1.15-u))),.063),CI,{h:.0085});
 // núcleo oval
 {const zc=surf(pt,0,Y0+.743*e),c=(r,t,z)=>at(sc3(rx(Cyl(r,t,min(t*.7,.012)),PI/2),1.16,1,1),0,Y0+.743*e,zc+z);k.C(c(.15,.04,.012),NA);k.C(at(sc3(rx(Tor(.128,.02),PI/2),1.16,1,1),0,Y0+.743*e,zc+.05),ED);k.C(c(.112,.02,.04),CI);k.C(at(E(.094,.076,.035),0,Y0+.743*e,zc+.05),IC);k.C(rng(3,i=>at(rot(B(.012,.03,.012,.004),0,0,i*2*PI/3),.151*1.16*sin(-i*2*PI/3),Y0+.743*e+.151*cos(i*2*PI/3),zc+.048)),TI)}
 // abdômen: três placas em V que se encaixam
 for(let j=0;j<3;j++){const w=.46-j*.06,H=.36-j*.158,g=cpoly(tp([[-w,H],[0,H+.07],[w,H],[w*.8,H-.125],[0,H-.21],[-w*.8,H-.125]]),4);k.add(almofada(pt,frente(g),.046-.006*j,.045),j?ED:PE,'chest',{w:['hips','chest'],soft:.12})}
 // flancos de borracha com três costelas; a do meio acende
 for(let j=0;j<3;j++){const y=Y0+(.47-j*.13)*e;k.add(Skin3(pt,(x,yy,z)=>max(abs(yy-y+.16*z+.06*(.3-abs(x)))-(j===1?.0105:.02),z-.13,-z-.19),j===1?.02:.026),j===1?CI:TI,'chest',{w:['hips','chest'],soft:.12,h:.0095})}
 // gola e aro de energia
 k.C(SD(.02,Loft([[1.5,.27,.215,-.01],[1.57,.285,.225,-.01],[1.625,.262,.205,-.01],[1.65,.215,.17,-.01]],2.1,.02),Loft([[1.6,.165,.13,-.01],[1.8,.2,.16,-.01]],2,0)),TI);k.C(at(sc3(Tor(.225,.012),1,1,.8),0,1.652,-.01),CI,{h:.009});
 k.wisp(CI,0,{y0:.0,y1:.13,r:.07,th:.02});
 // costas: moldura escura, trilhos e espinha de luz
 const cs=(g)=>frente(g,-1);k.C(almofada(pt,cs(cpoly([[0,1.53],[.2,1.5],[.27,1.36],[.2,1.12],[.1,.99],[-.1,.99],[-.2,1.12],[-.27,1.36],[-.2,1.5]],4)),.03,.05),IN);k.C(almofada(pt,cs(m2(cpoly([[.05,1.47],[.17,1.45],[.215,1.34],[.15,1.13],[.07,1.04],[.045,1.2]],4))),.062,.05),TI);k.C(almofada(pt,cs(m2(cpoly([[.075,1.43],[.15,1.41],[.175,1.33],[.125,1.19],[.08,1.13]],4))),.08,.035),PE);
 k.C(rng(5,i=>{const y=1.45-.09*i;return at(B(.021,.027,.02,.008),0,y,surf(pt,0,y,-1)-.035)}),TI,{h:.0085});k.C(rng(4,i=>{const y=1.405-.09*i;return at(B(.012,.01,.018,.005),0,y,surf(pt,0,y,-1)-.04)}),CI,{h:.008});
 // ---------- quadril: placa assimétrica da base
 const pv=Loft([[.6,.12,.12],[.67,.225,.178],[.76,.262,.2],[.86,.24,.185]],2.3,.05);k.W(almofada(SU(.04,pv,tr),(x,y,z)=>max(y-.905,.66-y+.35*abs(x)*(z>0?1:.5)),.026,.05),TI);k.W(almofada(SU(.04,pv,tr),frente(cpoly(pp([[-.42,.08],[-.32,-.12],[.1,-.27],[.46,-.03],[.4,.12],[.08,.03],[-.08,.16]]),4)),.05,.05),PE);k.W(Dec(SU(.04,pv,tr),stroke(pp([[-.34,.0],[-.08,-.12],[.2,-.15],[.36,-.07]]),u=>.0095*(1.1-u*.6)),.058),CI,{h:.0085});
 k.W(mir(at(rot(SU(.02,E(.075,.1,.12),E(.05,.05,.15)),0,0,.25),.275,.76,0)),PE);k.W(mir(at(rz(Cyl(.036,.02,.008),PI/2),.345,.765,0)),TI,{h:.009});k.W(mir(at(rz(Tor(.024,.006),PI/2),.362,.765,0)),CI,{h:.008});
 // ---------- braços: malha flexível contínua por baixo, armadura rígida por cima
 k.sleeve(RU,{r:[.15,.125,.108,.105,.11],folds:.5});
 for(const s of ['L','R']){const sg=s==='L'?1:-1,V=(b)=>k.J[b+s],eixo=(a,b)=>{const d=b.map((v,i)=>v-a[i]),l=hypot(...d);return {d:d.map(v=>v/l),l}};
  const local=(a,b,fn)=>{const {d,l}=eixo(a,b);let o=[sg,0,0];const p=o[0]*d[0];o=o.map((v,i)=>v-p*d[i]);const n=hypot(...o);o=o.map(v=>v/n);const f=[d[1]*o[2]-d[2]*o[1],d[2]*o[0]-d[0]*o[2],d[0]*o[1]-d[1]*o[0]].map(v=>v*sg);const m=.3,bb=[0,1,2].map(i=>min(a[i],b[i])-m).concat([0,1,2].map(i=>max(a[i],b[i])+m));return mk((x,y,z)=>{const p=[x-a[0],y-a[1],z-a[2]],q=u=>p[0]*u[0]+p[1]*u[1]+p[2]*u[2];return fn(q(o),q(d)/l,q(f),l)},bb)};// (para fora, 0..1 ao longo, para a frente)
  const A=V('arm'),F=V('fore'),Hn=V('hand'),ar='arm'+s,fo='fore'+s;
  // ombreira em calota com disco de luz
  const om=SU(.03,at(rot(E(.2,.165,.2),0,0,-sg*.35),A[0]+sg*.045,A[1]+.02,A[2]),at(E(.12,.1,.14),A[0]+sg*.13,A[1]-.07,A[2]));const omc=SD(.02,om,at(E(.16,.2,.16),A[0]-sg*.09,A[1]-.13,A[2]));
  k.add(omc,PE,ar,{world:1,h:.0115});k.add(Skin3(om,(x,y,z)=>max(abs((y-A[1])*.94+(x-A[0])*sg*.34+.052)-.014,-(x-A[0])*sg-.02),.014),TI,ar,{world:1,h:.0095});
  {const c=[A[0]+sg*.19,A[1]+.045,A[2]+.1],n=[sg*.74,.3,.6],q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...n).normalize()),E3=new T.Euler().setFromQuaternion(q),R=f=>at(rot(f,E3.x,E3.y,E3.z),...c);k.add(R(Cyl(.078,.02,.01)),TI,ar,{world:1,h:.009});k.add(R(at(Cyl(.06,.012,.006),0,.016,0)),NA,ar,{world:1,h:.009});k.add(R(at(Tor(.047,.009),0,.026,0)),CI,ar,{world:1,h:.0085});k.add(R(at(E(.024,.012,.024),0,.026,0)),IC,ar,{world:1,h:.0085})}
  const bi=local(A,F,(o,t,f,l)=>{const r=.128-.02*abs(t-.55);return max(hypot(o*1.0,f)-r,(abs(t-.62)-.2)*l)});const bra=local(A,F,(o,t,f,l)=>max(hypot(o,f)-.118,(abs(t-.6)-.4)*l)),mb=local(A,F,(o,t,f,l)=>max((abs(t-.64)-.17)*l,-o*.8-f*.6-.03));k.add(almofada(bra,mb,.034,.04),PE,ar,{world:1,h:.0098});k.add(local(A,F,(o,t,f,l)=>{const r=hypot(o,f);return max(hypot(r-.15,(t-.64)*l)-.009,-o*.8-f*.6+.012)}),CI,ar,{world:1,h:.0085});
  // cotoveleira
  k.add(at(E(.075,.075,.06),F[0]+sg*.035,F[1],F[2]-.075),TI,fo,{world:1});k.add(at(E(.04,.04,.035),F[0]+sg*.045,F[1],F[2]-.118),PE,fo,{world:1,h:.0095});
  // manopla do antebraço: cilindro que abre no punho, placa por fora e trilho de luz
  const rr=t=>.108+.05*sin(PI*min(1,max(0,(t-.02)*.92)))+.012*ss(.7,.95,t),gau=local(F,Hn,(o,t,f,l)=>{const a=hypot(o,f*1.04)-rr(t),b=(abs(t-.5)-.38)*l;return max(a,b)+(max(.03-abs(a-b),0)/.03)**2*.0075});
  k.add(gau,TI,fo,{world:1,h:.011});const plF=local(F,Hn,(o,t,f,l)=>{const u=atan2(f,o),g=max((abs(u-.75)-(1.55-.9*abs(t-.42)))*.12,(abs(t-.47)-.32)*l);return g});k.add(almofada(gau,(x,y,z)=>plF(x,y,z),.036,.045),PE,fo,{world:1,h:.0105});
  k.add(local(F,Hn,(o,t,f,l)=>{const u=atan2(f,o),r=hypot(o,f*1.04);return max(abs(r-rr(t)-.034)-.0085,(abs(u-.75+.55*(abs(t-.47)-.12))-.07)*r,(abs(t-.47)-.24)*l)}),CI,fo,{world:1,h:.0085});k.add(local(F,Hn,(o,t,f,l)=>hypot(hypot(o,f)-.122,(t-.9)*l*.8)-.027),ED,fo,{world:1,h:.0095});
  // mão de cinco dedos: borracha articulada, falanges e nós de porcelana, propulsor na palma
  const m=k.hand(s,'open',RU,{n:4,fr:1.02,curl:.95,splay:1.12,back:.004}),bn='hand'+s,hs=k.hs,Lh=f=>sc(sg<0?f:flipX(f),hs);
  const G=(n,a,b,r0,r1,mt,rec=1)=>{const S0=k.seg[n];if(!S0)return;const P=u=>S0[0].map((v,i)=>v+(S0[1][i]-v)*u),Fm=k.F[bn],zz=[Fm.elements[8],Fm.elements[9],Fm.elements[10]],o=.02*rec;const p=P(a).map((v,i)=>v-zz[i]*o),q=P(b).map((v,i)=>v-zz[i]*o);const cp=Cap(p,q,r0*hs,r1*hs),dv=q.map((v,i)=>v-p[i]),dl=hypot(...dv);k.add(rec?cp:mk((x,y,z)=>{const pl=-((x-p[0])*dv[0]+(y-p[1])*dv[1]+(z-p[2])*dv[2])/dl,c=cp(x,y,z),h=max(.012-abs(pl-c),0)/.012;return max(pl,c)+h*h*.003},cp.b),mt,n,{world:1,h:.0082,err:.001})};
  for(let i=1;i<=4;i++){G(s+i+'a',.34,.76,.036,.035,PE);G(s+i+'b',.6,1.02,.0425,.0345,WH,0)}G(s+'Ta',.4,.58,.05,.048,PE);G(s+'Ta',.74,1.02,.054,.044,WH,0);
  k.add(Lh(at(SU(.02,E(.105,.075,.03),E(.07,.05,.036)),0,.09,-.05)),PE,bn,{h:.0095});k.add(Lh(U(rng(4,i=>S(.022,[.099,.034,-.032,-.096][i]*1.02,.158-.006*abs(i-1.4),-.04)))),TI,bn,{h:.009});k.add(Lh(Tube([[-.06,.075,-.083,.007],[0,.1,-.09,.009],[.06,.075,-.083,.007]],3)),CI,bn,{h:.008});
  const pal=surf((x,y,z)=>m.mesh(x,y,z),0,.085);k.add(Lh(at(rx(Cyl(.056,.016,.008),PI/2),0,.085,pal+.0)),TI,bn,{h:.009});k.add(Lh(at(rx(Tor(.042,.009),PI/2),0,.085,pal+.014)),CI,bn,{h:.008});k.add(Lh(at(E(.032,.032,.014),0,.085,pal+.013)),IC,bn,{h:.008})}
 // ---------- pernas com peso: coxa e canela em placas, bota com propulsor
 k.legs(RU,{r:[.152,.15,.122,.12],folds:.5});
 {const c=k.J.legL,j=k.J.shinL,p=k.J.footL,lg=k.lgL;const cx=y=>lerp(p[0],c[0],(y-p[1])/(c[1]-p[1])),pl=l=>poly(l.map(([a,b])=>[a+cx(b),b]),.03),p1=pl([[-.115,.74],[-.135,.62],[-.085,.525],[.085,.52],[.14,.625],[.12,.755],[.0,.78]]),p2=pl([[-.095,.415],[-.13,.33],[-.105,.215],[.1,.21],[.135,.33],[.1,.425]]);
  k.pair(almofada(lg,(x,y,z)=>max(p1(x,y),-.03-z),.045,.05),PE,'legL',{world:1,h:.0105});k.pair(Dec(lg,stroke([[cx(.72)+.055,.72],[cx(.63)+.08,.635],[cx(.55)+.03,.555]],u=>.009*(1.1-u*.5)),.052),CI,'legL',{world:1,h:.0085});
  k.pair(almofada(lg,(x,y,z)=>max(abs(y-.63)-.075,abs(x-cx(y))-.095,z+.01),.03,.05),TI,'legL',{world:1});
  k.pair(SU(.02,at(E(.082,.075,.05),j[0],j[1]+.005,j[2]+.105),at(E(.05,.04,.03),j[0],j[1]+.055,j[2]+.11)),TI,'shinL',{world:1});k.pair(at(sc3(rx(Cyl(.03,.014,.006),PI/2),1,1,1),j[0],j[1]+.005,j[2]+.155),WH,'shinL',{world:1,h:.0085});
  const ca=SU(.03,lg,at(E(.12,.15,.125),j[0]+.004,.33,-.02));k.pair(almofada(ca,(x,y,z)=>max(p2(x,y),-.03-z),.045,.05),PE,'shinL',{world:1,h:.0105});k.pair(Dec(ca,stroke([[cx(.4)+.03,.4],[cx(.32)+.065,.32],[cx(.24)+.02,.24]],u=>.0085*(1.1-u*.5)),.052),CI,'shinL',{world:1,h:.0085});k.pair(almofada(ca,(x,y,z)=>max(abs(y-.33)-.1,abs(x-cx(y))-.1,z+.03),.03,.05),NA,'shinL',{world:1});
  k.pair(U(at(rot(B(.012,.075,.05,.008),.3,0,0),j[0],.36,-.185)),PE,'shinL',{world:1,h:.0095})}// aleta da panturrilha
 k.boots(PE,IN,{w:1.12,l:1.12,shaft:.07,toe:1.08,top:0});{const f=k.bt;if(f){k.pair(Skin3(f,(x,y,z)=>max(abs(z-.1-.25*abs(x))-.009,.0-y-.06),.012),TI,'footL',{h:.0088});k.pair(Skin3(f,(x,y,z)=>max(abs(y+.045)-.0085,-z+.06),.014),CI,'footL',{h:.0085})}}
 // ---------- barbatanas dorsais flutuantes: lâminas varridas, com fluxo próprio
 for(const s of ['L','R']){const sg=s==='L'?1:-1,b='finL'.replace('L',s),J=[sg*.2,1.33,-.32];k.bone(b,J,'chest');const w=(f)=>at(rot(sc(f,.88),-.3,sg*.5,sg*.06),J[0]+sg*.05,J[1],J[2]-.03);const X=p=>p.map(([x,y])=>[x*sg,y]);
  const lam=cpoly(X([[-.05,-.2],[.05,-.22],[.14,-.08],[.21,.12],[.235,.3],[.19,.34],[.1,.27],[.02,.15],[-.045,.02]]),5),inn=cpoly(X([[.0,-.13],[.055,-.14],[.115,-.03],[.165,.12],[.185,.25],[.15,.255],[.08,.17],[.015,.02]]),5);
  k.add(w(Puff(lam,.036,.075)),PE,b,{world:1,h:.0105});k.add(w(at(Puff(inn,.034,.05),0,0,-.018)),TI,b,{world:1,h:.0105});k.add(w(Tube([[sg*.03,-.12,-.056,.012],[sg*.075,.0,-.06,.012],[sg*.13,.15,-.055,.01],[sg*.165,.26,-.04,.004]],4)),CI,b,{world:1,h:.0085});
  const l2=cpoly(X([[.0,-.2],[.1,-.2],[.2,-.12],[.34,.02],[.2,-.02],[.08,-.08]]),5);k.add(w(at(Puff(l2,.024,.05),0,-.03,-.03)),ED,b,{world:1,h:.0105});
  k.add(at(SU(.02,S(.055),Cap([0,0,0],[-sg*.05,-.03,.1],.03,.04)),...J),NA,b,{world:1});k.add(at(Tor(.05,.01),J[0]+sg*.045,J[1]-.225,J[2]-.0),TI,b,{world:1,h:.009});
  const f='flux'+s,P=[J[0]+sg*.045,J[1]-.235,J[2]];k.bone(f,P,b);const ch=(r,l)=>Tube([[P[0],P[1]+.01,P[2],r*.6],[P[0],P[1]-l*.22,P[2],r],[P[0],P[1]-l*.6,P[2]-.012,r*.55],[P[0],P[1]-l,P[2]-.03,.003]],4);k.add(ch(.042,.27),CI,f,{world:1,h:.0095});k.add(ch(.026,.15),IC,f,{world:1,h:.0085})}
 // ---------- poder: célula de fluxo hexagonal, o favo da logo
 k.Pw(at(rx(Ext(d2(ngon(6,.15,0,.012),ngon(6,.118,0,.01)),.022,.008),0),0,0,0),WH,{h:.008});k.Pw(Ext(d2(ngon(6,.112,0,.01),ngon(6,.096,0,.008)),.016,.005),CI,{h:.0085});k.Pw(rng(6,i=>{const a=i*PI/3;return at(rz(Ext(ngon(6,.045,0,.006),.012,.004),0),.232*sin(a),.232*cos(a),0)}),ED);k.Pw(E(.07,.07,.05),IC);
 k.meta={fly:true,weight:.95,len:1,em:['#47dcf9','#bdf8ff'],step:1,shape:'hex',idle:'float',power:'cast',prank:'juggle',win:'bow',brake:'heel',fin:'cards',enter:'spinin',secreta:'ck-secret-sentinela-001',ph:.3};
}
