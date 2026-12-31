// 6 skins-âncora: Esmeralda, Original, Ronin, Overclock, Extinção, Singularidade
import * as K from '../build/kits.mjs';const {Q,Char,M,T,put,mx,lens,angry,grin,feather,rib,crystal,gem,facet,topHat,torso,shirtV,lapels,belt,buttons,collar,neck,epaulette,turned,sheet,lathe,join,chainLinks,card2,star,diamond,flame2,LX}=K;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc,sc3,mir,flipX,off,shell,groove,dis,radial,Tube,Loft,Ext,Puff,Rev,Dec,Skin3,reg,surf,clamp,lerp,ss,mk,Pl,poly,cpoly,circ,ngon,stroke,u2,d2,i2,o2,t2,m2,noise,hash,twist}=Q;const {PI,sin,cos,hypot,max,min,abs,exp,atan2}=Math;const star2=Q.star;
export default {
0(k){const N=M.velvet('#1c2338'),NG=M.cloth('#0f8f6d'),G=M.gold(),W=M.matte('#f3ead8'),DK=M.lac('#10131f'),EM=M.gem('#35f0ae',.55),GL=M.glow('#7dffcf',1.1),GV=M.matte('#f4efe2');
 // cabeça: máscara laqueada com sobrolho esculpido
 let h=SU(.12,E(.5,.44,.46),E(.36,.28,.4,0,-.16,.04));h=SU(.05,h,mir(Tube([[.05,.05,.455,.035],[.2,.12,.43,.05],[.36,.17,.31,.035]],4)));k.hd=h;const e=angry(.135,.075,.35),gr=grin(.3,.2,.12,8,{y:-.12,len:.62,k:.62});
 k.H(SD(.02,h,mir(Ext(o2(t2(e,.19,.03,.12),.012),1,.01)).b?reg((x,y,z)=>z<0?1:max(t2(e,.19,.03,.12)(abs(x),y)-.01,-(h(x,y,z)+.03)),[-.4,-.2,0,.4,.3,.6]):0,reg((x,y,z)=>z<0?1:max(gr.m(x,y)-.012,-(h(x,y,z)+.035)),[-.35,-.4,0,.35,.1,.6])),DK,{h:.0105});
 const hi=off(h,-.02);k.eye(e,M.glow('#fff3c8',1.1),{on:hi,x:.19,y:.03,a:.12});k.mouth(gr.m,M.matte('#a3271c'),{on:off(h,-.034),t:.004,c:[0,-.16]});k.mouth(gr.t,M.glow('#fff6de',.55),{on:hi,t:.012});
 k.dec(o2(d2(o2(gr.m,.03),o2(gr.m,.014)),0),G,{t:.012});
 // chifres-abafadores laterais
 k.H(mir(SU(.03,at(rz(Cyl(.13,.05,.03),PI/2),.485,-.02,0),at(rz(Tor(.1,.02),PI/2),.53,-.02,0))),N);k.H(mir(at(rz(turned([[-.02,.075],[.02,.07],[.04,.03]]),-PI/2),.52,-.02,0)),EM);
 const th=topHat(k,N,NG,G,{h:.52,fl:1.17,rim:1,tilt:-.1,crush:1,y:.3});k.H(xf2(facet(.075,.1,.05),0,.075,.36,th),EM);k.H(th.P(at(Ext(d2(diamond(.1,.128),diamond(.07,.095)),.02,.008),0,.075,.35)),G);
 const pl=[['#19b48b',.62,-.62,.1],['#f0762e',.5,-.95,.05],['#5de8b8',.52,-1.25,.12]];k.chain('plume',[[-.36,2.5,.05],[-.56,2.68,0],[-.78,2.78,-.05]],'head',{k:60,c:6});pl.forEach(([c,L,a,z],i)=>k.add([put(feather(L,.1,{bend:.45})[0],-.3,2.5,.06+z*.3,-.15,-1.2,-a)].concat([]),M.silk(c),'plume0',{world:1,w:['head','plume0','plume1'],soft:.2}));
 k.wisp(GL,0,{n:3,r:.045});
 // casaca
 torso(k,N,{w:1.05});shirtV(k,W,{w:.17});lapels(k,NG,G,{w:1.1});neck(k,N,GL);collar(k,NG,{h:.2,trim:G,fl:1.45,point:.5});
 k.C(SU(.03,mir(at(rz(E(.085,.05,.035),.35),.075,1.37,.265)),S(.034,0,1.365,.28)),NG);k.C(put(facet(.036,.05,.04),0,1.365,.31),EM);buttons(k,G,[[0,1.2],[0,1.1],[0,1.0]],.02);
 belt(k,M.leather('#12141f'),{buckle:G,gem:EM});k.C(chainLinks([[.05,.93,.215],[.13,.87,.24],[.22,.92,.2],[.27,1.03,.18]],.021,.0075),G,{h:.0075,b:'hips'});
 k.tails(N,NG,{y1:.33,w:.21,trim:G,point:1});epaulette(k,NG,G,{r:.205,fringe:G});
 k.sleeve(N,{r:[.17,.15,.128,.12]});k.cuffs(GV,{y:-.03,r:.12,t:.03});k.cuffs(NG,{y:-.105,flare:1,r:.128});k.cuffs(G,{y:-.045,r:.142,t:.012});
 k.hand('L','fist',GV);k.hand('R','open',GV);k.legs(N,{});k.boots(M.leather('#171b2a'),M.rubber('#0c0e16'),{top:NG,cap:M.lac('#0f8f6d')});
 k.pair(U([0,1].map(i=>at(S(.018),.12,.06-i*.07,.08))),G,'footL');
 // bengala: cabo facetado engastado
 k.hasItem=1;k.It(turned([[-.86,.026],[-.6,.027],[-.2,.033],[0,.036],[.12,.036]]),M.lac('#141828'));k.It([turned([[-.9,.03],[-.88,.036],[-.8,.036],[-.78,.03]]),turned([[.1,.04],[.13,.062],[.17,.05],[.2,.066],[.225,.075],[.24,.06]]),...[0,1,2,3].map(i=>rot(Tube([[0,.22,.055,.018],[0,.3,.105,.017],[0,.375,.098,.011],[0,.42,.07,.005]],4),0,i*PI/2+PI/4,0))],G);k.It(put(gem(.085,.2,6),0,.335,0),EM);
 // Ás fantasma
 const c=card2(.13,.185);k.Pw(Ext(c,.014,.006),M.paper('#fbf3df'));k.Pw([1,-1].map(s=>at(Ext(d2(o2(c,-.012),o2(c,-.022)),.004,.001),0,0,s*.013)),NG);k.Pw([1,-1].map(s=>at(Ext(u2(diamond(.055,.075),t2(diamond(.016,.022),-.085,.14),t2(diamond(.016,.022),.085,-.14)),.006,.002),0,0,s*.015)),GL);
 k.meta={len:.9,idle:'cane',power:'cardspin',prank:'hatjuggle',win:'bow',brake:'heel',fin:'cards',em:['#66ffcc','#f0b545'],step:1}},
75(k){const B1=M.paint('#1f49d8'),R=M.paint('#e2292f'),Y=M.gold('#ffc83a'),SK=M.skin('#f0b08a'),HR=M.matte('#1a1c33');k.J.armL=[.5,1.38,-.01];k.J.foreL=[.75,1.1,0];k.J.handL=[.9,.84,.06];k.hs=1.18;
 // rosto heroico: queixo quadrado, covinha, máscara e topete
 let h=SU(.09,Loft([[-.42,.2,.2,.07],[-.34,.3,.28,.05],[-.14,.4,.38,.02],[.1,.43,.42],[.3,.38,.38],[.42,.22,.24]],2.5,.06),E(.19,.1,.12,0,-.32,.29),E(.06,.075,.09,0,-.06,.41));h=SD(.03,h,Cap([0,-.4,.43],[0,-.3,.45],.016));k.hd=h;k.H(h,SK);k.H(mir(SU(.02,E(.05,.09,.06,.43,-.05,0))),SK);
 const msk=reg((x,y,z)=>max(-(y+.075+.16*exp(-((x/.09)**2))*(z>0?1:0)-abs(x)*.1),y-.6),[-.6,-.2,-.6,.6,.6,.6]);k.H(Skin3(h,msk,.026),B1);const e=cpoly([[-.1,-.03],[-.02,.055],[.12,.085],[.13,.0],[.03,-.05]],5);k.H(mir(at(rot(Tube([[0,0,0,.05],[.08,.1,-.02,.045],[.1,.26,-.1,.008]],4),0,0,-.5),.42,.08,0)),Y);
 k.eye(e,M.glow('#f4fbff',.7),{x:.165,y:.07,t:.034});k.dec(m2(t2(stroke([[-.12,.02],[.02,.04],[.15,.08]],u=>.012+.012*u),.16,.16)),HR,{t:.036});
 const mo=cpoly([[-.13,-.235],[0,-.25],[.15,-.2],[.13,-.27],[0,-.305],[-.1,-.28]],5);k.mouth(mo,M.matte('#7a1f22'),{t:.006});k.mouth(i2(o2(mo,-.004),poly([[-.2,-.262],[.2,-.235],[.2,-.1],[-.2,-.1]])),M.matte('#fffaf0'),{t:.011});
 k.H(SU(.05,E(.4,.2,.38,0,.33,-.06),Tube([[-.22,.36,.2,.09],[-.05,.5,.3,.12],[.16,.53,.3,.1],[.27,.42,.36,.06],[.22,.33,.42,.02]],5),Tube([[.25,.42,.1,.1],[.36,.4,-.05,.1],[.36,.2,-.2,.09]],4),Tube([[-.25,.42,.1,.1],[-.36,.36,-.05,.1],[-.36,.18,-.2,.08]],4)),HR,{h:.013});
 k.wisp(M.glow('#ffde65',1.2),0,{n:3});
 // corpo atlético contínuo
 torso(k,B1,{w:1.16,d:1.05,waist:.95,fx:f=>groove(groove(SU(.1,f,mir(E(.17,.115,.1,.15,1.235,.17))),(x,y,z)=>z<0?1:max(abs(x),abs(y-1.18)-.1),.02,.012),(x,y,z)=>z<.05||y>1.1||y<.86?1:min(abs(y-1.06),abs(y-.97)),.014,.007)});
 k.C(Skin3(k.ts,reg((x,y,z)=>-(y-1.36+abs(x)*.2-max(0,z)*.25),[-1,1.2,-1,1,1.7,1]),.016),R);neck(k,R,M.glow('#ffde65',1));
 const em=poly([[0,1.09],[.17,1.24],[.12,1.34],[-.12,1.34],[-.17,1.24]],.01);k.C(Dec(k.ts,em,.026),Y,{h:.009});k.C(Dec(k.ts,o2(em,-.022),.034),R,{h:.0085});k.C(Dec(k.ts,t2(K.bolt(.085),0,1.23,-.2),.044),M.glow('#fff0a0',.9),{h:.0075});
 belt(k,Y,{w:.042});k.W(at(rx(Cyl(.075,.02,.012),PI/2),0,.84,.235),Y);k.W(at(rx(Cyl(.045,.012,.008),PI/2),0,.84,.256),M.gem('#ff5a3c',.6));
 k.sleeve(B1,{r:[.19,.165,.13,.125],folds:.25,fx:(f,s,{a})=>f});const cf={flare:1,r:.15};k.cuffs(R,cf);k.cuffs(Y,{y:.02,r:.175,t:.013});k.cuffs(Y,{y:-.09,r:.142,t:.014});k.hand('L','fist',R,{rh:.018});k.hand('R','open',R);
 k.legs(B1,{r:[.18,.165,.13,.13],folds:.2});k.W(Skin3(k.pel,reg((x,y,z)=>.0+y*0+max(y-.83,-(y-.6-abs(x)*.55)),[-.5,.5,-.5,.5,.9,.5]),.014),R);k.boots(R,M.rubber('#8f1420'),{shaft:.2,top:Y});
 k.cape(R,M.silk('#a3121f'),{w0:.42,w1:.72,y1:.12,z1:-.55,pleats:6,scallop:0});k.pair(at(rx(Cyl(.06,.02,.012),PI/2.3),.24,1.4,.16),Y,'chest');
 k.Pw(put(lathe([[.001,-.1],[.1,0],[.001,.1]],8,{st:0}),0,0,0,PI/2),M.gem('#ffcf4a',.9));k.Pw(Ext(d2(star2(8,.2,.12),circ(.095)),.02,.01),M.glow('#ffb52e',1.1));k.Pw(Tor(.225,.012).b?rx(Tor(.24,.011),PI/2):0,M.glow('#fff1a8',1.3));
 k.meta={idle:'hero',power:'beam',prank:'flex',win:'superjump',brake:'landing',fin:'pulse',em:['#ffde65','#ff5a3c'],step:1.1}},
15(k){const R=M.lac('#a8231d'),DR=M.cloth('#2a1a1c'),G=M.gold('#e9a94c'),BK=M.lac('#1d1518'),CO=M.cloth('#ffb545'),ST=M.steel('#dfe8f2');k.J.armL=[.47,1.37,-.01];
 // mempo (máscara) com nariz, bochechas e presas; bigode de crina
 let sk=E(.42,.42,.42);const CP=M.cloth('#3a1c20',{r:.8});k.H(sk,CP);k.H(Skin3(sk,reg((x,y,z)=>max(abs(y+.13+z*.25)-.028,z-.02),[-.6,-.6,-.6,.6,.3,.1]),.026),CO);k.H(SU(.02,S(.05,0,-.06,-.44),Tube([[.01,-.07,-.46,.03],[.09,-.17,-.5,.036],[.1,-.31,-.47,.014]],4),Tube([[-.01,-.07,-.46,.03],[-.07,-.2,-.49,.034],[-.13,-.29,-.47,.012]],4)),CO);let m=SU(.05,I(E(.445,.42,.46,0,-.02,0),reg((x,y,z)=>max(-(z+.05+.12*ss(.0,-.3,y)),y-.03-abs(x)*.1),[-.6,-.6,-.3,.6,.1,.6])),mir(E(.12,.1,.08,.24,-.1,.33)),Tube([[0,.05,.43,.045],[0,-.05,.5,.065],[0,-.1,.49,.05]],3),E(.16,.09,.08,0,-.36,.32));
 const mo=grin(.21,.15,.05,6,{y:-.17,len:.55,up:1});m=SD(.02,m,reg((x,y,z)=>z<0?1:max(mo.m(x,y),-(m0(x,y,z)+.05)),[-.3,-.4,0,.3,0,.6]));function m0(x,y,z){return hypot(x/.445,y/.42,z/.46)*.44-.44}m=groove(m,(x,y,z)=>abs(y+.05+abs(x)*.5-.07),.014,.011);k.H(m,R);
 // borda dourada do mempo, orelheira e babador laminado que prende sob o queixo
 {const bo=E(.445,.42,.46,0,-.02,0),l=(y)=>-.05-.12*ss(.0,-.3,y);k.H(Skin3(bo,reg((x,y,z)=>max(abs(z-l(y))-.014,y-.03,-y-.42),[-.6,-.6,-.3,.6,.1,.3]),.022),G,{h:.009});k.H(mir(at(rz(Cyl(.075,.03,.016),PI/2),.44,-.06,-.02)),BK);k.H(mir(at(rz(Tor(.062,.013),PI/2),.468,-.06,-.02)),G,{h:.009});
  for(let i=0;i<2;i++){k.H(sheet((u,v)=>{const a=lerp(-1.05,1.05,u),r=.3+.03*i+.03*v;return [r*sin(a)*1.06,-.375-.07*i-.075*v,r*cos(a)*.95+.03]},20,3,.022),i?BK:R);k.H(Tube(Array.from({length:19},(_,j)=>{const a=lerp(-1.05,1.05,j/18),r=.332+.03*i;return [r*sin(a)*1.06,-.45-.07*i,r*cos(a)*.95+.03,.0095]}),1),G,{h:.009})}}
 k.hd=E(.445,.42,.46,0,-.02,0);
 k.mouth(mo.m,M.matte('#1a0708'),{on:off(k.hd,-.03),t:.004,c:[0,-.22]});k.mouth(mo.t,M.matte('#ffe9c2'),{on:off(k.hd,-.008),t:.014});k.H(mir(Tube([[.17,-.31,.36,.03],[.19,-.25,.4,.026],[.2,-.15,.42,.006]],4)),M.matte('#ffe9c2'));
 const e=cpoly([[-.115,-.035],[-.03,.02],[.1,.055],[.11,.02],[.0,-.035]],5);k.eye(e,M.glow('#ffc04a',1.4),{on:sk,x:.17,y:.075,t:.02});k.H(mir(Tube([[.05,.13,.42,.028],[.18,.17,.41,.035],[.33,.27,.27,.012]],4)),G);
 k.H(mir(Tube([[.05,-.13,.52,.02],[.16,-.12,.52,.038],[.27,-.18,.46,.03],[.33,-.3,.38,.004]],5)),M.fur('#f3e6d0'));
 // kabuto com shikoro em lâminas
 let kb=Loft([[.1,.5,.5],[.24,.49,.49],[.4,.4,.4],[.5,.24,.24],[.54,.08,.08]],2,.03);kb=mk((g=>(x,y,z)=>g(x,y,z)+.012*(1-abs(cos(atan2(x,z)*6)))**.0*max(0,-cos(atan2(x,z)*12))*ss(.55,.2,y))(kb),kb.b);k.H(kb,BK);k.H(Tube([[0,.52,0,.05],[0,.56,0,.04]],1),G);k.H(radial(Tube([[0,.13,.505,.012],[0,.28,.482,.012],[0,.42,.385,.012],[0,.5,.24,.01]],4),12,.26),G,{h:.009});
 for(let i=0;i<3;i++)k.H(sheet((u,v)=>{const a=lerp(.95,2*PI-.95,u),r=.49+.05*i+.075*v;return [r*sin(a)*1.05,.13-.09*i-.1*v,r*cos(a)]},34,3,.028),i%2?BK:R);k.H([0,1,2].map(i=>Tube(Array.from({length:25},(_,j)=>{const a=lerp(.95,2*PI-.95,j/24),r=.565+.05*i;return [r*sin(a)*1.05,.03-.09*i,r*cos(a),.012]}),1)),G,{h:.01});
 k.H(sheet((u,v)=>{const a=lerp(-1,1,u),r=.47+.17*v;return [r*sin(a),.17-.05*v+.02*cos(a*3),r*cos(a)]},22,4,.026),BK);k.H(Ext(d2(circ(.42,0,.32),circ(.4,0,.44)),.022,.01).b?at(rx(Ext(i2(d2(circ(.42,0,.3),circ(.385,0,.42)),poly([[-.6,-.2],[.6,-.2],[.6,.6],[-.6,.6]])),.02,.01),-.12),0,.3,.47):0,G);k.H(at(rx(Cyl(.07,.02,.01),PI/2-.1),0,.25,.52),R);k.H(at(rx(Tor(.07,.014),PI/2-.1),0,.25,.53),G);
 k.wisp(M.glow('#ff8a3c',1.1),0,{n:2,tw:5});
 // dô: placas lamelares sobrepostas com cordões
 torso(k,DR,{w:1.02});const rows=[1.31,1.22,1.13,1.04,.95,.86];rows.forEach((y,i)=>{const g=reg((x,yy,z)=>abs(yy-y)-.052);const f=mk((s=>(x,yy,z)=>s(x,yy,z)-.022*clamp((y+.05-yy)/.1))(k.ts),[k.ts.b[0]-.03,k.ts.b[1],k.ts.b[2]-.03,k.ts.b[3]+.03,k.ts.b[4],k.ts.b[5]+.03]);k.C(groove(Skin3(f,g,.02),(x,yy,z)=>{const a=atan2(x,z)*7/PI*2;return abs(a-Math.round(a))*.08},.008,.006),i%2?BK:R,{b:0,h:.0105,...(i>3?{}:{})});});
 k.C(U([-3,-2,-1,1,2,3].flatMap(j=>rows.slice(0,5).map(y=>{const x=j*.075,z=surf(k.ts,x,y-.045);return at(rot(E(.013,.036,.014),0,0,0),x,y-.045,z+.05)}))),CO,{h:.0085});neck(k,BK,M.glow('#ff8a3c',.9));
 k.C(Skin3(off(k.ts,.02),reg((x,y,z)=>abs(y-1.4)-.03),.03),G);
 // ombreiras sode articuladas
 for(let i=0;i<4;i++)k.pair(sheet((u,v)=>{const a=lerp(-1.15,1.15,u),r=.235+.018*i+.03*v;const [x,y,z]=k.J.armL;return [x+.015+r*cos(a)*.95+.05*i*.5,y+.16-.085*i-.105*v,z+r*sin(a)*1.05]},16,4,.026),i%2?BK:R,'armL');k.pair([0,1,2,3].map(i=>Tube(Array.from({length:15},(_,j)=>{const a=lerp(-1.15,1.15,j/14),r=.268+.018*i;const [x,y,z]=k.J.armL;return [x+.015+r*cos(a)*.95+.025*i,y+.055-.085*i,z+r*sin(a)*1.05,.012]}),1)),G,'armL',{h:.01});k.pair(at(E(.17,.07,.19),...LX(k,.02,.15)),R,'armL');
 k.sleeve(DR,{r:[.15,.135,.115,.11]});k.band(R,1.55,.09,.03);k.band(G,1.36,.014,.04);k.band(G,1.72,.014,.04);k.cuffs(BK,{y:-.02,r:.118});k.hand('L','fist',M.leather('#3a2023'));k.hand('R','open',M.leather('#3a2023'));
 // kusazuri + faixa
 belt(k,CO,{y:.83,w:.05,t:.045});k.W(SU(.02,S(.055,0,.83,.27),Tube([[.02,.82,.28,.035],[.12,.72,.31,.04],[.14,.58,.31,.03]],4),Tube([[-.02,.82,.28,.035],[-.08,.7,.31,.04],[-.07,.6,.31,.03]],4)),CO);
 for(const [a,w] of [[.5,.3],[1.5,.3],[2.6,.32]])[0,1,2].forEach(i=>k.pair(sheet((u,v)=>{const b=a+(u-.5)*w*2.6,r=.265+.03*i+.045*v;return [r*sin(b)*1.12,.79-.085*i-.1*v,r*cos(b)*.92]},9,3,.024),i%2?BK:R,'hips'));
 k.legs(M.cloth('#3b2526'),{r:[.17,.17,.14,.115]});k.pair(Skin3(k.lgL,reg((x,y,z)=>max(abs(y-.36)-.1,-z-.03)),.028),R,'shinL');k.boots(BK,M.wood('#6d4028'),{toe:.85,top:CO});
 // katana: guarda, tsuka trançada, lâmina curva com hamon
 k.hasItem=1;const bl=sheet((u,v)=>{const s=(u-.5)*2,w=.042*(v>.93?(1-v)/.07:1);return [0,.13+1.02*v,.085*v*v*-1+s*w-(v>.93?.02*(v-.93)/.07:0)]},4,34,(u)=>.006+.018*(1-abs(u-.35)*1.4));k.It(bl,ST);k.It(sheet((u,v)=>[0,.13+1.0*v,.085*v*v*-1+.026+u*.017],2,30,(u,v)=>.013),M.glow('#ffd9a0',.35));k.It(at(SI(.01,Cyl(.095,.014,.008),B(.09,.03,.09,.03)),0,.115,0),G);k.It(groove(Loft([[-.24,.03,.04],[-.1,.031,.042],[.1,.032,.043]],2,.01),(x,y,z)=>{const t=((y*16+(x>0?1:-1)*z*9)%1+1)%1-.5;return abs(t)*.06},.012,.007),M.cloth('#7d1a18'));k.It(turned([[-.27,.03],[-.25,.045],[-.22,.042]]),G);
 // bainha nas costas
 k.C(at(rot(SI(.02,Loft([[-.6,.028,.045],[.5,.034,.052]],2,.02),B(1,1,1)),0,0,.75),.02,1.1,-.31),BK);k.C(at(rot(U(Cyl(.06,.03,.01,0,.42,0),Cyl(.055,.05,.02,0,-.58,0)),0,0,.75),.02,1.1,-.31),G);
 k.Pw(Ext(K.crescent(.2,.17,.09),.03,.015),M.glow('#fff0c9',.8));k.Pw(Ext(d2(K.crescent(.225,.17,.09),K.crescent(.205,.17,.09)),.012,.004),G);
 k.meta={idle:'stance',power:'moonslash',prank:'sheath',win:'swordtwirl',brake:'plant',fin:'slash',em:['#ffc467','#ff4a2a'],step:.9}},
6(k){const W=M.paint('#eef3fa'),BL=M.paint('#1f7fee'),DK=M.iron('#2a3350'),CY=M.glow('#5fffff',1.4),LM=M.glow('#b4ff3c',1.2),RB=M.rubber('#1c2136');k.J.armL=[.52,1.36,0];k.J.foreL=[.77,1.08,0];k.J.handL=[.9,.82,.08];k.J.legL=[.21,.7,0];k.J.shinL=[.25,.43,.02];k.J.footL=[.27,.16,0];k.hs=1.2;
 // capacete monolente
 let h=SU(.03,Loft([[-.36,.36,.34,.0],[-.28,.44,.41,.0],[.0,.49,.44],[.24,.46,.42],[.36,.34,.32]],3.4,.09),Loft([[.3,.15,.3],[.42,.12,.27]],3,.05));h=SD(.03,h,at(Ext(poly([[-.34,-.2],[.34,-.2],[.38,.02],[.33,.2],[-.33,.2],[-.38,.02]],.03),.12,.02),0,0,.44));h=groove(h,(x,y,z)=>min(abs(z+.05-abs(y)*.12),abs(abs(x)-.15)+(z>.2?1:0)),.011,.012);k.hd=h;k.H(h,W);
 const vis=E(.42,.3,.4,0,0,.045);k.H(I(vis,at(Ext(poly([[-.33,-.19],[.33,-.19],[.37,.02],[.32,.19],[-.32,.19],[-.37,.02]],.025),.5,.02),0,0,.3)),M.lac('#0b1124'));k.hd=vis;
 k.eye(d2(circ(.135),circ(.108)),CY,{one:1,x:0,y:0});k.eye(circ(.07),LM,{one:1,x:0,y:0,t:.018});k.eye(circ(.026,.025,.028),M.glow('#ffffff',1),{one:1,x:0,y:0,t:.024});k.dec(u2([0,1,2].map(i=>t2(poly([[-.03,-.01],[.03,-.01],[.03,.01],[-.03,.01]]),.24+.0*i,.07-.07*i))),CY);k.dec(u2([0,1].map(i=>t2(poly([[-.04,-.01],[.02,-.01],[.02,.01],[-.04,.01]]),-.25,.035-.07*i))),BL);
 k.H(mir(SU(.02,at(rz(Cyl(.17,.05,.025),PI/2),.5,-.02,-.02),at(rz(Cyl(.11,.05,.02),PI/2),.55,-.02,-.02))),BL);k.H(mir(at(rz(Tor(.075,.016),PI/2),.6,-.02,-.02)),CY);k.H(mir(Tube([[.5,.08,-.08,.045],[.55,.3,-.12,.035],[.56,.5,-.16,.02]],3)),DK);k.H(mir(S(.032,.56,.52,-.165)),LM);
 k.H(U(at(B(.2,.13,.05,.03),0,-.02,-.44)),DK);k.H([-.07,0,.07].map(y=>at(B(.14,.016,.02,.008),0,y-.02,-.495)),CY);
 k.wisp(CY,0,{n:2,th:.018,r:.03});k.C(Loft([[1.44,.13,.13],[1.52,.115,.115],[1.6,.09,.09]],2,.03),DK);k.C([1.5,1.555].map(y=>Tor(.115-(y-1.5)*.35,.014,0,y,0)),RB);
 // chassi com painéis
 torso(k,RB,{waist:.86});let c=Loft([[1.0,.27,.22,.01],[1.08,.35,.27,.015],[1.24,.42,.3,.01],[1.38,.39,.27,-.005],[1.46,.24,.2]],3,.05);c=SD(.025,c,at(rx(Cyl(.13,.08,.02),PI/2),0,1.25,.33));c=groove(c,(x,y,z)=>min(abs(abs(x)-.21-(y-1.2)*.3),abs(y-1.12)+(abs(x)<.2?0:0)),.011,.013);k.C(c,W);k.cts=c;k.C(at(rx(Tor(.115,.026),PI/2),0,1.25,.3),BL);k.C(at(rx(Cyl(.09,.03,.015),PI/2),0,1.25,.27),M.gem('#5fffff',1.2));k.C(at(Ext(ngon(6,.05),.02,.008),0,1.25,.31),LM);
 k.C(Dec(c,m2(poly([[.25,1.3],[.36,1.34],[.36,1.24],[.27,1.2]],.01)),.02),BL);k.C(Dec(c,m2(u2([0,1,2].map(i=>t2(poly([[-.035,-.007],[.035,-.007],[.035,.007],[-.035,.007]]),.3,1.13-.025*i,.2)))),.008),RB,{h:.008});
 // mochila com ventoinhas
 k.C(SU(.03,at(B(.26,.2,.09,.05),0,1.24,-.32),at(B(.17,.1,.06,.03),0,1.02,-.29)),DK);k.C([1,-1].map(s=>at(rx(Tor(.082,.02),PI/2),s*.12,1.27,-.42)),BL);k.C([1,-1].map(s=>at(rx(U(Cyl(.018,.02,.005),radial(rot(B(.015,.006,.035,.004,0,0,.04),0,0,.5),6)),PI/2),s*.12,1.27,-.425)),CY,{h:.008});k.C([0,1,2].map(i=>at(B(.13,.012,.02,.006),0,1.04-.04*i,-.36)),CY,{h:.009});
 k.C([.9,.96].map(y=>off(I(k.ts,reg((x,yy,z)=>abs(yy-y)-.018)),.02)),DK);belt(k,BL,{y:.82,w:.045,t:.035});k.W(at(B(.08,.055,.03,.015),0,.82,.24),W);k.W(at(B(.05,.012,.02,.005),0,.82,.262),LM);
 // braços: pistão, ombro-carenagem
 k.sleeve(RB,{r:[.12,.105,.1,.1],folds:0,fx:f=>f});k.band(DK,.55,.03,.02);k.band(DK,.72,.02,.024);k.pair(at(rz(SD(.02,groove(Loft([[-.13,.17,.18],[-.02,.2,.21],[.1,.17,.18],[.17,.09,.1]],2.8,.05),(x,y,z)=>abs(y+.03),.011,.012),B(.05,.3,.3,.02,-.2,-.05,0)),-.35),...LX(k,.04,.03)),W,'armL');k.pair(at(rz(Loft([[-.03,.205,.215],[.03,.2,.21]],2.8,.02),-.35),...LX(k,.045,.045)),BL,'armL');k.pair(at(B(.03,.05,.05,.012),...LX(k,.235,-.01)),CY,'armL');
 const e=V(k,'foreL');k.pair(at(rz(rx(Cyl(.1,.12,.02),PI/2),0),...k.J.foreL),BL,'foreL');k.pair(at(rx(Cyl(.055,.13,.012),PI/2),...k.J.foreL),LM,'foreL');
 // antebraço direito + mão mecânica
 k.add(groove(Loft([[-.23,.115,.12],[-.12,.155,.16],[-.03,.145,.15],[.0,.12,.125]],3,.03),(x,y,z)=>min(abs(y+.07),abs(x)+(z<0?1:0)),.01,.011),W,'foreR',{frame:'handR'});k.add([Tor(.14,.018,0,-.02,0)],BL,'foreR',{frame:'handR'});k.hand('R','open',DK,{fr:1.02,back:.012});k.add(flat3([[.1,.11]],k.hs),W,'handR');
 // canhão de íons no braço esquerdo
 k.itemSide='L';const cn=f=>f;k.add(groove(SD(.02,Loft([[-.2,.12,.12],[-.1,.17,.17],[.06,.205,.205],[.2,.2,.2],[.28,.16,.16]],2,.03),Cyl(.115,.2,.03,0,.3,0)),(x,y,z)=>min(abs(y+.02),abs(y-.14)),.011,.013),W,'handL');k.add([Tor(.165,.03,0,.27,0),Tor(.2,.016,0,.06,0)],BL,'handL');k.add(Cyl(.12,.02,.01,0,.14,0),M.gem('#5fffff',1.4),'handL');k.add([Tor(.09,.014,0,.2,0),Tor(.1,.012,0,.25,0)],LM,'handL');k.add([0,1,2].map(i=>rot(at(B(.022,.13,.03,.01),0,.08,.2),0,i*2*PI/3,0)),DK,'handL');k.add([0,1,2].map(i=>rot(at(B(.009,.07,.02,.004),0,.08,.225),0,i*2*PI/3,0)),CY,'handL');
 // pernas blindadas
 k.legs(RB,{r:[.14,.13,.115,.11],folds:0});k.pair(groove(Loft([[.5,.13,.14,.01,.215],[.62,.17,.175,.01,.21],[.73,.14,.15,0,.205]],3,.04),(x,y,z)=>abs(y-.6),.01,.011),W,'legL');k.pair(at(rx(Cyl(.075,.05,.02),PI/2),.24,.45,.13),BL,'shinL');k.pair(groove(Loft([[.2,.16,.175,.0,.26],[.3,.165,.18,.005,.255],[.41,.13,.14,.01,.24]],3,.04),(x,y,z)=>abs(abs(x-.255)-.07)+(z<0?1:0),.01,.011),W,'shinL');k.pair(at(B(.03,.07,.02,.008),.257,.31,.185),CY,'shinL');
 k.pair(SU(.04,I(E(.17,.17,.26,0,-.07,.07),Pl(0,-1,0,.11)),B(.13,.05,.1,.03,0,-.07,-.09)),W,'footL');k.pair(SD(.01,B(.165,.026,.235,.02,0,-.133,.065),...[0,1,2].map(i=>B(.3,.012,.02,.004,0,-.16,-.06+.11*i))),BL,'footL');k.pair(at(B(.1,.012,.012,.005),0,-.035,.29),CY,'footL');
 k.Pw(put(lathe([[.001,-.12],[.1,-.05],[.1,.05],[.001,.12]],6),0,0,0),M.gem('#b4ff3c',1));k.Pw([0,1].map(i=>rot(Tor(.19,.013),PI/2*i+.4,.3,0)),CY);
 k.meta={idle:'servo',power:'cannon',prank:'reboot',win:'robodance',brake:'servo',fin:'laser',em:['#5fffff','#b4ff3c'],step:1,cannon:1}},
52(k){const RK=M.stone('#3a3037'),RK2=M.stone('#544047'),LV=M.glow('#ff7a1c',1.6),LV2=M.glow('#ffc23c',1.6),HN=M.stone('#211b22');k.J.armL=[.6,1.36,0];k.J.foreL=[.87,1.04,.02];k.J.handL=[.98,.74,.1];k.J.head=[0,2.02,.1];k.J.legL=[.24,.66,0];k.J.shinL=[.28,.42,.03];k.J.footL=[.3,.17,0];k.hs=1.45;
 // magma interno + placas de basalto por cima
 let h=SU(.07,Loft([[-.38,.34,.32,.08],[-.2,.45,.42,.04],[.06,.47,.42],[.26,.4,.36,-.03],[.36,.24,.24,-.05]],2.6,.06),mir(Tube([[.04,.1,.42,.07],[.2,.17,.42,.09],[.38,.2,.3,.07]],3)),E(.36,.13,.2,0,-.33,.24));const mo=grin(.34,.21,.1,7,{y:-.1,len:.7,k:.5});
 const ck=(f,s=1)=>{return dis(f,(x,y,z)=>.022*noise(x*5+s,y*5,z*5)+.01*noise(x*12,y*12+s,z*12),.04)};k.hd=h;const rock=ck(h);
 k.H(SD(.02,rock,reg((x,y,z)=>z<0?1:max(mo.m(x,y),-(h(x,y,z)+.07)),[-.4,-.4,0,.4,.1,.7]),reg((x,y,z)=>z<0?1:max(angry(.12,.07,.3)((abs(x)-.19),y-.05),-(h(x,y,z)+.05)),[-.4,-.1,0,.4,.2,.7])),RK,{h:.015,flat:1,err:.0075});
 k.H(off(h,-.04),LV);k.eye(angry(.12,.07,.3),LV2,{on:off(h,-.028),x:.19,y:.05});k.mouth(mo.m,M.glow('#ff5a10',1.4),{on:off(h,-.05),t:.006,c:[0,-.15]});k.mouth(mo.t,HN,{on:off(h,-.03),t:.03,h:.0095});
 k.H(mir(Tube([[.38,.12,0,.12],[.6,.22,.0,.1],[.72,.45,.06,.065],[.66,.66,.14,.012]],5)),HN,{flat:1,err:.006,h:.015});k.H(mir(SU(.02,...[0,1].map(i=>{const p=[[.56,.2,0,.1],[.68,.4,.05,.076]][i];return Tor(p[3]*.98,.016)&&at(rot(Tor(p[3]*.95,.014),0,0,-.9+i*.6),p[0],p[1],p[2])}))),LV);
 k.H([[0,.32,-.05,.2],[-.14,.3,-.02,.15],[.14,.3,-.03,.14],[.03,.3,-.2,.14]].map(([x,y,z,s],i)=>at(rot(Ext(flame2(s*1.25),.045,.04),-.15,i*.6-.5,-x*1.4),x,y+s*.5,z)),LV2,{h:.012});k.H([[0,.3,.08,.16],[-.2,.24,.02,.12],[.2,.24,.0,.12]].map(([x,y,z,s],i)=>at(rot(Ext(flame2(s*1.25),.04,.035),0,i*.7-.4,-x*1.6),x,y+s*.5,z)),LV,{h:.012});
 k.wisp(LV,1,{n:3,r:.06,th:.04,y0:-.05});
 // torso musculoso rachado
 let t=SU(.1,Loft([[.62,.25,.2],[.82,.27,.21],[1.0,.35,.26,.01],[1.2,.46,.31,.01],[1.38,.44,.28,-.02],[1.47,.26,.2,-.02]],2.4,.06),mir(E(.22,.15,.14,.19,1.25,.21)),mir(E(.2,.15,.18,.34,1.42,-.04)));k.ts=t;k.C(off(t,-.022),LV);
 const cr=(f,seed,w=.018)=>mk((x,y,z)=>{const f0=f(x,y,z);if(f0>.06||f0<-.12)return max(f0-.014,-(f0+.07));const p=[x*3.4+seed,y*3.4,z*3.4];let a=9,b=9;const i=Math.floor(p[0]),j=Math.floor(p[1]),l=Math.floor(p[2]);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(let q=-1;q<2;q++){const H=(i+u)*17.3+(j+v)*71.9+(l+q)*133.7;const d=hypot(i+u+hash(H)-p[0],j+v+hash(H+1.3)-p[1],l+q+hash(H+2.6)-p[2]);if(d<a){b=a;a=d}else if(d<b)b=d}const g=(b-a)/3.4;return max(f0-.012*noise(x*9,y*9,z*9),(w-g)*.6,-(f0+.07))},[f.b[0]-.02,f.b[1]-.02,f.b[2]-.02,f.b[3]+.02,f.b[4]+.02,f.b[5]+.02]);
 k.C(cr(t,.3),RK,{h:.0125,err:.0042,nw:.6});k.C(put(gem(.11,.24,6),0,1.22,.3,0,0,0),LV2);k.C(at(rx(dis(Tor(.13,.045),(x,y,z)=>.02*noise(x*14,y*14,z*14),.03),PI/2),0,1.22,.29),RK2,{flat:1,err:.006});
 k.sleeve(LV,{r:[.17,.16,.17,.16],folds:0});for(const s of ['L','R'])k.add(cr(off(k['sl'+s],.028),s==='L'?1.7:2.9),RK,'arm'+s,{w:['arm'+s,'fore'+s],soft:.1,h:.0125,err:.0042});
 k.pair([[0,.17,0,.13,.3,0],[.13,.1,.02,.1,.24,.6],[-.04,.16,-.12,.09,.2,-.2]].map(([x,y,z,r,l,a],i)=>put(crystal(r,l,6,{seed:i+3}),k.J.armL[0]+x,k.J.armL[1]+y-.06,z,-.2+z*3,0,-.5-a*.5)),HN,'armL');
 k.hand('L','fist',RK2,{rh:.02,fr:1.1,flat:1,err:.006,h:.0145,back:.012,fx:f=>dis(f,(x,y,z)=>.008*noise(x*18,y*18,z*18),.01)});k.hand('R','open',RK2,{fr:1.12,h:.0135,err:.005,claw:LV2});k.cuffs(LV,{y:-.02,r:.1,t:.03});
 k.legs(LV,{r:[.18,.17,.15,.15],folds:0,pelvis:1});for(const s of ['L','R'])k.add(cr(off(k['lg'+s],.026),s==='L'?4.1:5.7),RK,'leg'+s,{w:['leg'+s,'shin'+s],soft:.1,h:.0125,err:.0042});k.W(cr(off(k.pel,.03),7.7),RK,{h:.0135,err:.004});k.paws(RK2,LV2,{w:1.25,flat:1,fx:f=>dis(f,(x,y,z)=>.01*noise(x*14,y*14,z*14),.02)});
 {const pts=[[0,.75,-.22],[0,.55,-.48],[0,.4,-.72],[0,.46,-.94],[0,.62,-1.08]];const c=k.chain('tail',pts,'hips',{k:50,c:6,amp:.25});const tl=Tube([[0,.78,-.12,.17],[0,.55,-.48,.13],[0,.4,-.72,.095],[0,.46,-.94,.06],[0,.62,-1.08,.015]],5);k.add(off(tl,-.018),LV,c[0],{world:1,w:['hips',...c]});k.add(cr(tl,9.1,.014),RK,c[0],{world:1,w:['hips',...c],h:.0125,err:.004})}
 k.Pw(off(SU(.05,S(.12),S(.08,.08,.06,.03),S(.07,-.07,-.06,.05)),-.012),LV2);k.Pw(cr(SU(.05,S(.12),S(.08,.08,.06,.03),S(.07,-.07,-.06,.05)),3.3,.02),RK,{h:.009});
 k.meta={idle:'brute',power:'quake',prank:'roar',win:'chestbeat',brake:'heavy',fin:'magma',em:['#ff9924','#ff3a10'],step:.7}},
23(k){const DK=M.lac('#120a26'),VI=M.paint('#6a35d9'),LG=M.silk('#c9a8ff'),GL=M.glow('#d58bff',1.4),CY=M.glow('#8fe9ff',1.4),GO=M.gold('#e8c8ff');k.J.head=[0,2.16,0];k.J.armL=[.44,1.38,0];k.J.foreL=[.68,1.12,0];k.J.handL=[.84,.87,.06];
 // cabeça: vazio central com disco de acreção
 const vo=S(.3);k.hd=vo;k.H(vo,M.lac('#05030d'));k.H([Tor(.345,.022)].map(f=>rx(f,PI/2)),GL);k.H(rx(shell2(.36,.43,.034),PI/2),VI);
 k.eye(d2(circ(.12),circ(.1)),GL,{one:1,x:0,y:0});k.eye(lens(.115,.035),CY,{one:1,x:0,y:0,t:.016});k.dec(u2([[.16,.1],[-.14,.13],[-.18,-.08],[.12,-.15],[.05,.2]].map(([x,y],i)=>t2(star(4,.022+.006*(i%2),.007),x,y))),M.glow('#ffffff',1));
 k.bone('ringA',[0,2.16,0],'head');k.bone('ringB',[0,2.16,0],'head');k.add(at(rot(SU(.01,ringBand(.56,.05,.014)),.45,0,.35),0,0,0),LG,'ringA');k.add(rot(radial(at(Ext(diamond(.03,.05),.02,.008).b?rx(Ext(diamond(.028,.05),.02,.008),PI/2):0,0,0,.56),8),.45,0,.35),CY,'ringA',{h:.0085});k.add(rot(Tor(.66,.013),-.35,0,-.5),GL,'ringB');k.add(rot(U(S(.062,.66,0,0),S(.035,-.66,0,0),S(.026,0,0,.66)),-.35,0,-.5),GO,'ringB');
 k.H([put(brill(.07,.15,.05,4),0,.6,0),put(brill(.045,.1,.035,4),0,-.52,.0)],M.gem('#c78aff',.7));function brill(...a){return K.brill(...a)}
 k.wisp(GL,0,{n:3,r:.09,tw:6,th:.018,y0:-.02,y1:.34});
 // torso: carapaça em V com núcleo aberto
 let t=Loft([[.86,.1,.09],[.95,.16,.13],[1.1,.27,.2],[1.26,.37,.23],[1.38,.33,.2,-.01],[1.47,.16,.14]],2.1,.05);t=SD(.03,t,at(rx(Cyl(.12,.6,.02),PI/2),0,1.22,0));k.ts=t;k.C(t,DK);k.C([1,-1].map(s=>at(rx(Tor(.125,.02),PI/2),0,1.22,s*.215)),GO);k.C(at(rx(Tor(.08,.012),PI/2),0,1.22,.12),CY);k.C(S(.05,0,1.22,0),M.glow('#ffffff',1.6));
 k.C(Skin3(t,reg((x,y,z)=>max(abs(abs(x)-.2-(y-1.2)*.55)-.028,-(y-1.02))),.022),VI);k.C(Skin3(t,reg((x,y,z)=>max(abs(abs(x)-.245-(y-1.2)*.55)-.008,-(y-1.02))),.028),GL,{h:.009});
 k.pair([0,1,2].map(i=>sheet((u,v)=>{const s=(u-.5)*2,[x,y,z]=k.J.armL;return [x-.1+.05*i+(.44-.08*i)*v,y+.1-.09*i+.3*v*v-.0*i,z+s*(.17-.02*i)*(1-v**1.5)-.06*v]},8,12,.026)),VI,'armL');k.pair([0,1,2].map(i=>Tube([0,.25,.5,.75,1].map(v=>{const [x,y,z]=k.J.armL;return [x-.1+.05*i+(.44-.08*i)*v,y+.115-.09*i+.3*v*v,z-.06*v,.012*(1.1-v)]}),4)),GL,'armL',{h:.009});
 k.sleeve(DK,{r:[.13,.105,.11,.13],folds:0});k.band(GL,.62,.01,.012);k.band(VI,1.6,.06,.024);k.band(GL,1.42,.01,.024);k.cuffs(GO,{y:-.035,r:.125,t:.02});k.hand('L','open',M.lac('#2b1a57'),{tw:.9});k.hand('R','open',M.lac('#2b1a57'));
 // cauda de fluxo: três fitas espirais que convergem
 {const pts=[[0,.95,0],[0,.75,0],[.03,.56,0],[-.02,.38,.0],[0,.2,0]];const c=k.chain('tail',pts,'hips',{k:40,c:5,amp:.22,sp:1.4});[DK,VI,LG].forEach((m,q)=>k.add(sheet((u,v)=>{const a=q*2.094+v*5.2+(u-.5)*(1.5-.9*v),r=.23*(1-v)**.65+.012;return [r*sin(a),lerp(1.02,.12,v),r*cos(a)]},10,40,(u,v)=>.022*(1-v*.6)),m,'tail0',{world:1,w:['hips',...c],soft:.14}));k.add(Tube(Array.from({length:14},(_,i)=>{const v=i/13,a=v*8,r=.12*(1-v)+.0;return [r*sin(a),lerp(1.0,.15,v),r*cos(a),.022*(1-v)+.006]}),3),GL,'tail0',{world:1,w:['hips',...c],soft:.14});
  k.bone('ringC',[0,.62,0],'hips');k.add(rot(Tor(.36,.014),.25,0,.2),CY,'ringC');k.add(rot(U(S(.045,.36,0,0),S(.03,-.25,0,-.25)),.25,0,.2),GO,'ringC')}
 k.Pw(S(.085),M.lac('#05030d'));k.Pw(rot(shell2(.12,.2,.012),.5,0,.3),GL);k.Pw(rot(Tor(.23,.009),.5,0,.3),CY);k.Pw(S(.09).b?rx(Tor(.092,.01),PI/2):0,M.glow('#ffffff',1.4));
 k.meta={idle:'orbit',power:'blackhole',prank:'swapgrav',win:'supernova',brake:'warp',fin:'implode',em:['#e9a7ff','#8fe9ff'],step:1,fly:1,spin:{ringA:[0,.5,0],ringB:[0,-.8,0],ringC:[0,1.4,0]}}},
};
const xf2=(g,x,y,z,th)=>{const m=mx(0,.3,-.02).multiply(mx(0,0,0,-.06,0,-.1)).multiply(mx(x,y,z));return K.xf(g,m)};
const V=()=>0;const flat3=(l,s)=>sc(at(SI(.02,B(.1,.075,.03,.02),B(1,1,1)),0,.1,-.05),s);
const shell2=(a,b,h)=>D(Cyl(b,h,.012),Cyl(a,h*3,.0));const ringBand=(R,w,t)=>D(Cyl(R+t,w*.5,.008),Cyl(R-t,w*3,0));
