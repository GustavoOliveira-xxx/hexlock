// Cabeças resculpidas do piloto: um volume só, com a máscara nascendo do crânio em vez de uma placa pousada na frente.
// Coordenadas no espaço do osso da cabeça (centro do rosto). tira: peças do projeto que saem; faz: escultura nova.
import * as Q from '../build/sdf.mjs';import {M} from '../build/char.mjs';import {grin,facet,put} from '../build/kits.mjs';import {ALTO,ESC} from './molde.mjs';
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,at,rot,rx,ry,rz,mir,off,groove,Tube,Loft,Ext,Dec,Skin3,reg,surf,ss,mk,poly,cpoly,circ,stroke,u2,d2,i2,o2,t2,m2,lerp}=Q,{sin,cos,exp,abs,max,min,hypot,atan2,PI}=Math,star2=Q.star;
const R=[-.7,-.7,-.7,.7,.7,.7],rg=f=>reg(f,R);
// sobrancelha em osso próprio, pousada sobre a superfície f; pts em [x,y,raio] do lado esquerdo
const sobr=(k,f,pts,m,o={})=>{const h=k.J.head;for(const s of ['L','R']){const sg=s==='L'?1:-1,P=pts.map(([x,y,r])=>[sg*x,y,surf(f,sg*x,y)+(o.z??.006),r]),c=P[P.length>>1];const n='brow'+s;if(!k.J[n])k.bone(n,[h[0]+c[0],h[1]+c[1],h[2]+c[2]],'head');k.add(Tube(P,4),m,n,{frame:'head',h:o.h??.0085,err:.0012})}};
const soRosto=p=>/^(head|eye|brow|mouth)/.test(p.group);
// 75: tronco heroico contínuo. Peitoral, abdome e costelas saem do mesmo volume; nada de placas somadas
function this_corpo(k){const BL=M.cloth('#1b4be0',{r:.62}),AE=M.cloth('#1238ae',{r:.66}),VM=M.cloth('#d8243a',{r:.6}),GO=M.gold('#ffbf3a');
 let t=Loft([[.70,.285,.235,0],[.80,.268,.222,0],[.95,.30,.236,.005],[1.12,.405,.262,.012],[1.27,.485,.27,.012],[1.38,.44,.235,.0],[1.455,.27,.18,-.012],[1.49,.18,.15,-.015]],2.3,.05);
 t=SU(.07,t,mir(rot(E(.205,.125,.115,0,0,0),0,0,.12)).b?mir(at(rot(E(.2,.122,.11),0,0,.13),.195,1.262,.185)):0);t=SU(.035,t,...[[.985,.074,.047],[1.083,.08,.05],[.89,.068,.044]].map(([y,w,h])=>mir(E(w,h,.05,.083,y,.205))));
 t=SU(.04,t,mir(at(rot(E(.05,.12,.09),0,0,.38),.3,1.05,.13)));t=groove(t,(x,y,z)=>z<.05?1:abs(x)+max(0,y-1.4)*2+max(0,.84-y)*2,.012,.013);k.ts=t;k.C(t,BL,{h:.0105,err:.0016,w:['hips','chest'],soft:.12});k.seg.hips=[[0,.6,0],[0,.9,0]];k.seg.chest=[[0,1.0,0],[0,1.4,0]];
 k.C(Skin3(t,reg((x,y,z)=>max((.225+.3*(y-.72)-abs(x))*.9,y-1.17,.73-y),[-1,.7,-1,1,1.2,1]),.009),AE,{h:.0105,w:['hips','chest'],soft:.12});
 const j=(x,y,z)=>1.365-abs(x)*.05-.075*exp(-((x/.13)**2))*(z>0?1:.4);k.C(Skin3(t,reg((x,y,z)=>j(x,y,z)-y,[-1,1.2,-1,1,1.7,1]),.024),VM,{h:.0105});k.C(Skin3(t,reg((x,y,z)=>abs(y-j(x,y,z))-.0105,[-1,1.2,-1,1,1.6,1]),.034),GO,{h:.0088,err:.0012});
 k.C(mir(at(rx(Cyl(.062,.026,.018),PI/2-.25),.4,1.385,.21)),GO,{h:.0088});k.C(mir(at(rx(Cyl(.03,.02,.012),PI/2-.25),.4,1.39,.232)),M.gem('#ff5a3c',.55),{h:.008})}
export default {
// 75 Original: capuz contínuo da testa à nuca, com borda enrolada; queixo, nariz e boca de carne e osso; lentes embutidas
75:{tira:p=>soRosto(p)||(p.group==='chest'&&!(p.b[2]>.34&&['ffdd46','ffbc32','fff6c9'].includes(p.m))),faz(k){this_corpo(k);const BL=M.paint('#1c4fe6',{r:.36}),BE=M.paint('#0f2f9e',{r:.4}),SK=M.skin('#f4b58c',{g0:.86}),GO=M.gold('#ffbf3a'),VM=M.paint('#d81f36',{r:.35});
 let h=SU(.06,Loft([[-.42,.17,.13,.16],[-.35,.275,.215,.12],[-.22,.355,.32,.065],[-.05,.402,.39,.015],[.12,.425,.42,-.01],[.28,.375,.375,-.03],[.4,.2,.2,-.04]],2.35,.07),mir(E(.13,.1,.1,.19,-.16,.27)),E(.13,.075,.07,0,-.355,.27));
 h=SU(.045,h,Tube([[0,.05,.385,.03],[0,-.05,.445,.04],[0,-.095,.455,.046],[0,-.115,.425,.034]],4),mir(E(.034,.026,.034,.042,-.108,.415)));h=SD(.03,h,Cap([0,-.4,.36],[0,-.34,.375],.014));h=SD(.02,h,mir(Tube([[.09,-.125,.47,.008],[.15,-.17,.455,.011],[.185,-.235,.42,.004]],4)));
 k.H(h,SK,{h:.0088,err:.0011});
 // borda do capuz: V no nariz, sobe na maçã do rosto, desce por trás da mandíbula
 const lim=(x,z)=>-.055-.085*exp(-((x/.07)**2))*ss(.1,.3,z)+.03*exp(-(((abs(x)-.2)/.11)**2))*ss(0,.3,z)-.35*ss(.17,-.03,z)-.12*ss(-.02,-.25,z);
 const cz=off(h,.0);const cow=rg((x,y,z)=>(lim(x,z)-y)*.8);k.H(Skin3(cz,cow,.03),BL,{h:.0092,err:.0012});k.hd=h;
 k.H(Skin3(cz,rg((x,y,z)=>abs(y-lim(x,z)-.012)*.72-.0135),.043),BE,{h:.0088,err:.0011});
 // lentes: aro escuro, vidro claro e brilho; piscam e apertam com a expressão
 const e=cpoly([[-.118,-.028],[-.075,.03],[.02,.075],[.125,.098],[.14,.05],[.085,-.035],[0,-.066],[-.08,-.058]],5);const hc=off(h,.028);
 k.eye(o2(e,.02),M.lac('#0a1030'),{on:hc,x:.178,y:.075,t:.008});k.eye(e,M.glow('#fff9ea',.95),{on:hc,x:.178,y:.075,t:.02});k.eye(t2(cpoly([[-.05,-.012],[0,.014],[.05,.03],[.03,.0],[-.02,-.02]],4),.03,.032,0),M.glow('#ffffff',1.2),{on:hc,x:.178,y:.075,t:.026});
 sobr(k,hc,[[.045,.115,.012],[.12,.165,.026],[.22,.212,.026],[.34,.232,.009]],GO,{z:.012});
 // boca torta e confiante, com dentes e lábio
 const mo=cpoly([[-.105,-.232],[-.02,-.247],[.08,-.232],[.158,-.185],[.15,-.225],[.085,-.283],[-.01,-.296],[-.08,-.268]],5);k.mouth(o2(mo,.008),M.skin('#d98a68'),{t:.004,c:[.02,-.245]});k.mouth(mo,M.matte('#4a1218'),{t:.008});k.mouth(i2(o2(mo,-.007),poly([[-.2,-.262],[.05,-.262],[.2,-.215],[.2,-.1],[-.2,-.1]])),M.matte('#fffaf0'),{t:.014});
 // diadema: faixa que acompanha a testa e estrela com pedra
 const dy=x=>.275-.06*exp(-((x/.1)**2))-.12*max(0,abs(x)-.18);k.H(Skin3(h,rg((x,y,z)=>abs(y-dy(z>0?x:.4))-.02),.048),GO,{h:.0088,err:.0011});
 {const z=surf(h,0,.235)+.045;k.H(at(rx(Ext(star2(5,.115,.05),.026,.02),-.42),0,.25,z),GO,{h:.0085});k.H(at(rx(Ext(star2(5,.055,.026),.02,.012),-.42),0,.253,z+.024),M.gem('#fff3a8',.7),{h:.0075})}
 // protetores de orelha com três penas douradas de seção cheia
 k.H(mir(SU(.012,at(rz(Cyl(.105,.035,.018),PI/2),.435,.0,-.01),at(rz(Tor(.09,.02),PI/2),.463,0,-.01))),BE,{h:.009});k.H(mir(at(rz(Cyl(.062,.026,.016),PI/2),.462,0,-.01)),GO,{h:.0085});
 for(const [a,l,w] of [[.5,.3,.042],[.95,.36,.046],[1.35,.33,.04]])k.H(mir(Q.sc3(Tube([[.455,.0,-.02,w*.7],[.455+l*.45*cos(a),l*.45*sin(a),-.05,w],[.455+l*.85*cos(a+.12),l*.85*sin(a+.12),-.11,w*.55],[.455+l*cos(a+.16),l*sin(a+.16),-.14,.005]],4),1,1,1)),GO,{h:.0085});
 // nuca: emblema e costuras em relevo
 k.H(Dec(h,t2(star2(4,.085,.035),0,.03),.044,-1),GO,{h:.0088});k.H(Dec(h,m2(stroke([[.09,.2],[.2,.1],[.27,-.06],[.2,-.22]],.011)),.04,-1),BE,{h:.0088});k.H(Dec(h,stroke([[0,.12],[0,.36]],.01),.038,-1),BE,{h:.0088})}},
// 0 Esmeralda: elmo laqueado que abraça o rosto inteiro, pálpebras e sorriso cavados com profundidade
0:{tira:p=>/^(eye|brow|mouth)/.test(p.group)||(p.group==='head'&&!(max(abs(p.b[0]),abs(p.b[3]))>.4&&p.b[3]-p.b[0]<.25&&p.b[5]<.3)),faz(k){const LA=M.lac('#10131f',{r:.2}),AZ=M.velvet('#202637'),GO=M.gold('#f3ba52'),FO=M.glow('#ff692c',.55),CR=M.glow('#fff3c8',1.05),DE=M.matte('#fff3d9',{e:'#ffe9b8',s:.35});
 let h=SU(.09,E(.425,.405,.43,0,.0,-.015),mir(E(.17,.13,.12,.18,-.1,.27)),E(.17,.09,.12,0,-.31,.2));k.H(h,AZ,{h:.0095,err:.0013});
 // casca do rosto: borda recortada que passa pela têmpora e fecha sob o queixo
 const lat=y=>.02+.1*ss(-.1,-.35,y)+.05*ss(.12,.3,y);const reb=rg((x,y,z)=>max(lat(y)-z,y-.265-.03*cos(x*7),-(y+.355)+.04*(1-cos(x*3))));
 let f=off(h,.03);const e=cpoly([[-.13,-.004],[-.06,.008],[.03,.032],[.14,.078],[.13,.018],[.07,-.036],[-.02,-.05],[-.09,-.036]],5),gr=grin(.335,.195,.115,11,{y:-.095,len:.82,k:.6});
 f=SU(.045,f,mir(Tube([[.05,.045,.445,.026],[.17,.115,.435,.046],[.33,.205,.32,.02]],4)),Tube([[0,.02,.455,.03],[0,-.045,.478,.034]],3));
 const fu=(g,r)=>rg((x,y,z)=>z<0?1:max(g(x,y)-r,-(h(x,y,z)+.012)));const eM=m2(t2(e,.19,.03,.06));let mas=I(f,reb);mas=SD(.016,mas,rg((x,y,z)=>z<0?1:max(eM(x,y)-.012,-(h(x,y,z)+.02))),rg((x,y,z)=>z<0?1:max(gr.m(x,y)-.012,-(h(x,y,z)+.02))));mas=D(mas,off(h,.002));k.H(mas,LA,{h:.0088,err:.0011});
 k.hd=h;k.H(Dec(h,o2(eM,.02),.006),FO,{h:.0085});k.H(Dec(h,o2(gr.m,.02),.006),M.matte('#7c1f16',{e:'#ff5a24',s:.35}),{h:.0085});
 k.eye(e,CR,{on:h,x:.19,y:.03,a:.06,t:.022});k.mouth(gr.t,DE,{on:h,t:.03,c:[0,-.15]});
 k.H(I(Skin3(off(h,.014),rg((x,y,z)=>abs(max(lat(y)-z,y-.265-.03*cos(x*7),-(y+.355)+.04*(1-cos(x*3))))-.0115),.031),rg((x,y,z)=>-z-.02)),GO,{h:.0085,err:.0011});
 sobr(k,off(h,.034),[[.055,.075,.013],[.16,.135,.027],[.27,.2,.026],[.36,.25,.008]],LA,{z:.01});sobr(k,off(h,.05),[[.1,.118,.004],[.2,.18,.0085],[.31,.238,.004]],GO,{z:.012});
 // nuca: costura e joia
 k.H(Dec(h,m2(stroke([[.02,-.18],[.12,-.06],[.25,.06],[.36,.1]],.0105)),.014,-1),GO,{h:.0088});k.H(Dec(h,d2(cpoly([[0,.1],[.055,0],[0,-.1],[-.055,0]],1),cpoly([[0,.07],[.034,0],[0,-.07],[-.034,0]],1)),.016,-1),GO,{h:.0085});k.H(Dec(h,circ(.02),.02,-1),M.gem('#66ffcc',.7),{h:.008})}},
// 23 Singularidade: o buraco negro é cavado na própria cabeça; espirais nascem da borda e as estrelas pousam na superfície
23:{tira:p=>p.group==='head'&&!p.gem&&!(p.m==='b359ff'||(p.m==='60f9ff'&&max(abs(p.b[2]),abs(p.b[5]))<.12))&&!(p.b[5]<-.05&&p.tam>.045)||/^(eye|mouth)/.test(p.group),faz(k){const NE=M.lac('#120a26',{r:.2}),RX=M.lac('#6b2ee0',{r:.25}),CI=M.glow('#60f9ff',1),LI=M.glow('#d58cff',.9),BR=M.glow('#fffaf0',1.1),PT=M.lac('#020108',{r:.08});
 let h=SU(.09,E(.425,.4,.385,0,.0,-.005),E(.29,.27,.16,0,.01,.29));const cx=-.02,cy=.02;h=SD(.045,h,E(.2,.2,.17,cx,cy,.5));k.H(h,NE,{h:.0092,err:.0012});k.hd=h;
 k.H(Dec(h,d2(circ(.262,cx,cy),circ(.214,cx,cy)),.028),RX,{h:.0085});k.H(Dec(h,d2(circ(.222,cx,cy),circ(.206,cx,cy)),.036),CI,{h:.0082});
 // três braços de galáxia que se desfazem na têmpora
 for(let a=0;a<3;a++){const P=(r0,r1,g)=>stroke(Array.from({length:9},(_,i)=>{const t=i/8,w=a*2*PI/3+.4+t*2.0,r=lerp(r0,r1,t);return [cx+r*cos(w)*1.04,cy+r*sin(w)*.93]}),u=>g*(1-u)**.8+.002);k.H(Dec(h,P(.25,.41,.021),.016),RX,{h:.0085});k.H(Dec(h,P(.262,.4,.0075),.023),a===1?LI:CI,{h:.0075})}
 k.H(S(.158,cx,cy,.335),PT,{h:.009});
 // íris: anel de luz e fenda. É o olho, com osso próprio
 k.eye(d2(circ(.108,0,0),circ(.084,0,0)),CI,{on:S(.158,cx,cy,.335),one:1,x:cx,y:cy,t:.012});k.eye(cpoly([[0,.06],[.017,0],[0,-.06],[-.017,0]],4),BR,{on:S(.158,cx,cy,.335),one:1,x:cx,y:cy,t:.016});
 const V=(yaw,pit,r,g,m)=>{const d=[sin(yaw)*cos(pit),sin(pit),cos(yaw)*cos(pit)];let t=.75;for(let i=0;i<60;i++){const q=h(d[0]*t,d[1]*t,d[2]*t);if(q<.0008)break;t-=q*.7}k.H(at(rot(rz(Ext(star2(4,r,r*.38),.007,.003),g),-pit,yaw,0,'YXZ'),d[0]*t,d[1]*t,d[2]*t),m,{h:.0072})};
 const LS=[];for(let i=0;i<30;i++){const y=1-2*(i+.5)/30,a=i*2.39996+.5,pit=Math.asin(y),yaw=((a+PI)%(2*PI))-PI;if(abs(yaw)<1.0&&abs(pit)<.85||abs(pit)>1.25)continue;V(yaw,pit,.013+.017*((i*7)%5)/4,i,i%3?BR:LI)}}},
// 6 Overclock: casco inteiriço com visor embutido, persianas que fazem de sobrancelha e uma linha de luz que fala
6:{tira:p=>p.group==='head'&&(p.b[2]>.3&&p.b[5]>.36&&!(p.b[2]>.5)&&!(p.b[4]>2.4)||['090b16'].includes(p.m)&&p.tam>.9||p.m==='d6ebfa'&&p.tam>.9||p.b[2]>.18&&p.cam&&p.b[3]-p.b[0]>.5||['142340','90a5be'].includes(p.m)||p.m==='2968ed'&&p.cam)||/^(eye|brow|mouth)/.test(p.group),faz(k){const BC=M.paint('#e4effa',{r:.3}),PR=M.lac('#0a1426',{r:.16}),CZ=M.steel('#7f95b0'),AZ=M.paint('#2968ed',{r:.32}),VD=M.glow('#9aff46',1),ES=M.iron('#24304a');
 let h=Loft([[-.40,.33,.27,.0],[-.31,.425,.345,.0],[-.1,.465,.375],[.12,.46,.375],[.29,.415,.335],[.40,.28,.22]],3.1,.09);h=SU(.05,h,Loft([[-.3,.3,.09,.3],[-.24,.36,.1,.31],[.2,.36,.1,.31],[.27,.3,.09,.3]],3,.05));const vis=poly([[-.35,-.24],[-.27,-.315],[.27,-.315],[.35,-.24],[.375,.02],[.33,.2],[.24,.245],[-.24,.245],[-.33,.2],[-.375,.02]],.02);
 const cas=groove(groove(SD(.022,h,at(Ext(vis,.09,.02),0,0,.45)),(x,y,z)=>z>.2?1:abs(z+.04-abs(y)*.18),.01,.011),(x,y,z)=>z>.2||z<-.02?1:abs(y+.13),.009,.008);k.H(cas,BC,{h:.0092,err:.0012});const v=I(off(h,-.026),at(Ext(o2(vis,-.004),.3,.01),0,0,.3));k.H(v,PR,{h:.0092});k.hd=v;
 k.H(Dec(v,d2(o2(vis,-.012),o2(vis,-.022)),.012),CZ,{h:.0082});k.H(mir(U([0,1,2].map(i=>at(S(.0135),.318,-.13+.062*i,surf(v,.318,-.13+.062*i)+.002)))),VD,{h:.0075});
 // alojamento da lente ligado ao visor por um cone, não solto na frente
 const cx=-.035,cy=.025;k.H(at(rx(Loft([[.22,.27,.27],[.33,.265,.265],[.4,.235,.235],[.45,.228,.228]],2,.02),PI/2),cx,cy,0),ES,{h:.0092});for(let i=0;i<8;i++){const a=i*PI/4+PI/8;k.H(at(S(.013),cx+.246*cos(a),cy+.246*sin(a),.385),CZ,{h:.0075})}
 // persianas: duas placas azuis que sobem, franzem e fecham sobre a lente
 for(const s of ['L','R']){const sg=s==='L'?1:-1,c=[cx+sg*.135,cy+.262,.43],n='brow'+s;k.bone(n,k.J.head.map((q,i)=>q+c[i]),'head');k.add(at(rot(Ext(poly([[-.125,-.028],[.125,-.028],[.105,.032],[-.11,.032]],.012),.05,.014),-.12,sg*.22,-sg*.2),...c),AZ,n,{frame:'head',h:.0088});k.add(at(rot(Ext(poly([[-.07,-.008],[.07,-.008],[.07,.008],[-.07,.008]],.004),.012,.005),-.12,sg*.22,-sg*.2),c[0]+sg*.012,c[1],c[2]+.05),VD,n,{frame:'head',h:.0075})}
 // boca: equalizador
 k.bone('mouth',k.J.head.map((q,i)=>q+[0,-.262,.38][i]),'head');k.add(mir(U([[0,.02],[.034,.032],[.068,.024],[.102,.029],[.136,.017],[.168,.011]].map(([x,q])=>at(B(.0115,q,.02,.006),x,-.262,surf(v,x,-.262)-.004)))),VD,'mouth',{frame:'head',h:.0075})}},
// 52 Extinção: crânio de rocha único, com placas quebradas e fendas de lava também na nuca
52:{tira:p=>p.group==='head'&&(p.tam>.6&&['090b16','361c27'].includes(p.m)||(p.m==='281d2c'&&!p.cam&&p.v.length===3&&hypot((p.b[0]+p.b[3])/2,(p.b[1]+p.b[4])/2-2.18,(p.b[2]+p.b[5])/2-.03)<.62&&(p.b[2]+p.b[5])/2<.34)),faz(k){const RO=M.stone('#3a2232',{r:.78}),PL=M.stone('#2c1d2d',{r:.72}),LV=M.glow('#ff5a12',.95);
 const N=26,pts=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return [r*cos(a),y,r*sin(a)]});// placas facetadas em volta do crânio
 const E0=E(.44,.4,.41,0,.0,-.02);const cel=(x,y,z)=>{const l=hypot(x/.44,y/.4,(z+.02)/.41)||1,u=x/.44/l,v=y/.4/l,w=(z+.02)/.41/l;let a=-9,b=-9;for(const p of pts){const d=p[0]*u+p[1]*v+p[2]*w;if(d>a){b=a;a=d}else if(d>b)b=d}return [a,a-b]};
 let base=SU(.08,E0,E(.3,.13,.17,0,-.25,.2));k.H(base,RO,{h:.0098,err:.0015});k.hd=base;
 const plac=mk((x,y,z)=>{const [a,g]=cel(x,y,z);return max(E0(x,y,z)-.02-.045*(a-.93),-(g-.045)*.42,z-.12-.1*sin(y*9))},[-.52,-.48,-.5,.52,.48,.3]);k.H(plac,PL,{h:.0098,err:.0016});
 k.H(Skin3(E0,reg((x,y,z)=>{const [,g]=cel(x,y,z);return max((g-.03)*.4,z-.05,-.33-y)},[-.5,-.45,-.5,.5,.45,.2]),.014),LV,{h:.0092})}},
// 78 Ferrão: carapaça única de escorpião em placas que se sobrepõem até a nuca; rosto afundado, dois olhos mestres com pálpebra e quelíceras que mastigam
78:{tira:p=>soRosto(p)||/^tendril/.test(p.group),faz(k){const QT=M.paint('#4a2f63',{r:.3}),Q2=M.paint('#2c1840',{r:.34}),GO=M.gold('#ffce4a'),AM=M.gold('#f0a42c',{r:.34}),FA=M.lac('#0a0716',{r:.12}),VD=M.glow('#91ff4c',1.05),V2=M.glow('#eaffaa',1.1),PR=M.lac('#0d1608',{r:.1});
 let h=SU(.07,E(.4,.37,.38,0,.01,-.02),E(.34,.2,.2,0,-.14,.14),mir(E(.12,.15,.17,.31,-.06,.09)));const fz=cpoly([[-.3,.12],[-.16,.2],[0,.15],[.16,.2],[.3,.12],[.27,-.1],[.16,-.25],[0,-.29],[-.16,-.25],[-.27,-.1]],4);
 h=SD(.035,h,I(at(Ext(fz,.3,.02),0,0,.5),mk((x,y,z)=>-(z-.2),[-1,-1,-1,1,1,1])));const casc=h;k.H(h,QT,{h:.0095,err:.0013});const f=I(SU(.05,E(.33,.31,.3,0,.0,-.01),E(.25,.16,.16,0,-.13,.14)),mk((x,y,z)=>-z,[-1,-1,-1,1,1,1]));k.H(f,FA,{h:.0092});k.hd=f;
 // placas do dorso: cinco telhas de quitina, cada uma com filete dourado na borda
 const d0=E(.4,.37,.38,0,.01,-.02);for(let i=0;i<5;i++){const a0=.62+i*.44,ang=(y,z)=>atan2(-(z+.02),y-.01)-0;const w=(y,z)=>ang(y,z)-a0;const lim=.33-.018*i;const pl=reg((x,y,z)=>max(max(-w(y,z),w(y,z)-.42+.9*x*x)*.33,abs(x)-lim),R);const sf=mk((x,y,z)=>d0(x,y,z)-.036*max(0,min(1,w(y,z)/.42)),d0.b.map((v,j)=>v+(j<3?-.05:.05)));k.H(Skin3(sf,pl,.014),Q2,{h:.0095});k.H(Skin3(sf,reg((x,y,z)=>max(abs(w(y,z)-.4+.9*x*x)*.33-.0085,abs(x)-lim),R),.022),GO,{h:.0085})}
 // coroa: arco dourado que nasce da testa, com dois chifres e uma gema
 k.H(Tube([[-.33,.13,.2,.03],[-.2,.24,.27,.044],[0,.2,.345,.05],[.2,.24,.27,.044],[.33,.13,.2,.03]],5),GO,{h:.0092});k.H(mir(Tube([[.24,.24,.15,.07],[.34,.38,.1,.055],[.37,.52,.14,.034],[.32,.62,.22,.004]],5)),GO,{h:.0092});k.H(mir(Tube([[.12,.28,.22,.045],[.15,.38,.21,.03],[.13,.45,.25,.004]],4)),AM,{h:.0088});k.H(at(rot(Ext(poly([[0,.07],[.045,0],[0,-.055],[-.045,0]]),.03,.012),-.15,0,0),0,.215,.385),VD,{h:.008});
 k.H(mir(U(Tube([[.36,-.0,.1,.05],[.46,.03,.0,.033],[.54,.12,-.07,.003]],4),Tube([[.33,-.15,.1,.042],[.41,-.17,.01,.027],[.47,-.13,-.06,.003]],4))),AM,{h:.0092});
 // olhos: dois mestres com fenda e três menores de cada lado
 for(const [x,y,r] of [[.1,.02,.072]]){k.eye(circ(r),VD,{x,y,t:.02});k.eye(d2(circ(r+.016),circ(r-.002)),GO,{x,y,t:.026});k.eye(cpoly([[0,.052],[.015,0],[0,-.052],[-.015,0]],4),PR,{x,y,t:.026});k.eye(circ(.013,.026,.03),V2,{x,y,t:.031})}
 k.H(mir(U([[.215,.055,.034],[.262,-.01,.026],[.2,-.052,.022]].map(([x,y,r])=>at(S(r),x,y,surf(f,x,y)-.004)))),VD,{h:.008});k.H(mir(U([[.215,.055,.034],[.262,-.01,.026],[.2,-.052,.022]].map(([x,y,r])=>at(S(r*.3),x+.01,y+.012,surf(f,x,y)+r*.82)))),V2,{h:.006});
 sobr(k,f,[[.028,.075,.014],[.09,.108,.027],[.165,.115,.025],[.24,.1,.01]],AM,{z:.03});
 // quelíceras: a boca. Garras pequenas articuladas, com dentes
 k.bone('mouth',k.J.head.map((q,i)=>q+[0,-.15,.28][i]),'head');k.add(mir(SU(.018,Tube([[.185,-.13,.22,.03],[.21,-.21,.3,.036],[.155,-.3,.36,.027],[.05,-.29,.38,.003]],5),Tube([[.17,-.23,.295,.015],[.115,-.225,.33,.011],[.065,-.24,.345,.003]],4))),GO,'mouth',{frame:'head',h:.0088});k.add(mir(U([.075,.1,.125].map((x,i)=>at(E(.006,.016,.006),x*.95,-.255+.004*i,.368)))),M.cer('#fff3da'),'mouth',{frame:'head',h:.0065});
 k.H(mir(at(S(.05),.18,-.1,.235)),AM,{h:.0088})}},
// 80 Demolidor: cabine de escavadeira numa peça só; faróis com persiana fazem o olhar, a grade fala, atrás há motor, escapes e faixa de perigo
80:{tira:soRosto,faz(k){const AZ=M.paint('#4b628c',{r:.36}),A2=M.paint('#2f3f60',{r:.4}),LJ=M.paint('#ff9d18',{r:.3}),L2=M.paint('#d9760c',{r:.36}),PT=M.lac('#0b0d1f',{r:.14}),AC=M.steel('#a9b6c8'),EC=M.iron('#2b3142'),AM=M.glow('#ffe36a',1.1),VM=M.glow('#ff5240',1.05),LA=M.glow('#ffb03a',1.05),CL=M.glow('#fff6d8',1.1);
 let h=Loft([[-.40,.34,.28,0],[-.32,.425,.35,0],[-.05,.455,.375],[.16,.44,.365],[.24,.42,.345]],3.6,.05);h=SU(.05,h,Loft([[-.35,.33,.1,.3],[-.28,.375,.11,.31],[-.14,.375,.11,.31],[-.1,.33,.09,.3]],3.4,.04));const jn=poly([[-.33,-.08],[.33,-.08],[.36,.0],[.35,.19],[-.35,.19],[-.36,.0]],.02);h=SD(.022,h,at(Ext(jn,.1,.015),0,0,.44));h=groove(h,(x,y,z)=>z>.2?1:abs(z+.02),.011,.011);k.H(h,AZ,{h:.0098,err:.0013});
 const v=I(off(h,-.02),at(Ext(o2(jn,.01),.3,.01),0,0,.2));k.H(at(Ext(o2(jn,.012),.03,.01),0,0,.335),PT,{h:.0092});const pf=mk((x,y,z)=>z-.362+.12*x*x,[-1,-1,-1,1,1,1]);k.hd=pf;
 // faróis: carcaça presa ao painel, refletor, vidro e brilho. O do meio é a luz de serviço
 for(const [sg,m] of [[1,AM],[-1,VM]]){k.H(at(rx(Loft([[-.02,.118,.118],[.05,.112,.112],[.075,.1,.1]],2,.015),PI/2),sg*.17,.055,.345),EC,{h:.0088})}
 k.eye(d2(circ(.1),circ(.082)),AC,{x:.17,y:.055,t:.085});for(const s of ['L','R']){const sg=s==='L'?1:-1,n='eye'+s;k.add(I(at(E(.084,.084,.05),sg*.17,.055,.44),mk((x,y,z)=>.43-z,[-1,-1,.4,1,1,1])),s==='L'?AM:VM,n,{frame:'head',h:.0085});k.add(at(E(.02,.014,.008),sg*.17+.028,.085,.484),CL,n,{frame:'head',h:.0065})}
 k.H(at(rx(Cyl(.042,.035,.012),PI/2),0,.03,.37),EC,{h:.0085});k.H(at(E(.026,.026,.02),0,.03,.4),LA,{h:.0078});
 for(const s of ['L','R']){const sg=s==='L'?1:-1,c=[sg*.17,.145,.455],n='brow'+s;k.bone(n,k.J.head.map((q,i)=>q+c[i]),'head');k.add(at(rot(Ext(poly([[-.115,-.03],[.115,-.03],[.105,.03],[-.105,.03]],.01),.05,.012),-.1,sg*.1,-sg*.16),...c),LJ,n,{frame:'head',h:.0088});k.add(U([-1,0,1].map(i=>at(rot(Ext(poly([[-.012,-.031],[.014,-.031],[.032,.031],[.006,.031]]),.008,.003),-.1,sg*.1,-sg*.16),c[0]+i*.066,c[1]-sg*i*.0106,c[2]+.047))),PT,n,{frame:'head',h:.0075})}
 // grade: a boca. Moldura fixa e barras que abrem e fecham
 const bz=.415;k.H(at(Ext(poly([[-.25,-.33],[.25,-.33],[.29,-.27],[.27,-.155],[-.27,-.155],[-.29,-.27]],.015),.02,.008),0,0,bz-.012),PT,{h:.0088});k.bone('mouth',k.J.head.map((q,i)=>q+[0,-.245,bz][i]),'head');k.add(U([-3,-2,-1,0,1,2,3].map(i=>at(B(.016,.066-.004*abs(i),.02,.008),i*.07,-.243,bz+.012))),AC,'mouth',{frame:'head',h:.0082});k.add(U(at(B(.26,.011,.014,.005),0,-.243,bz+.016)),LJ,'mouth',{frame:'head',h:.0078});
 // capacete de obra com aba, nervuras e lanterna; nasce do topo da cabine
 let c=Loft([[.2,.47,.42,-.01],[.27,.465,.415,-.01],[.4,.36,.32,-.02],[.47,.19,.17,-.02]],2.4,.06);c=SU(.03,c,Loft([[.185,.5,.46,.02],[.225,.51,.47,.02]],2.5,.015),at(rx(B(.36,.016,.16,.014),.08),0,.232,.46));k.H(c,LJ,{h:.0095,err:.0013});k.H(U([-1,0,1].map(i=>Tube([[i*.15,.25,.4-abs(i)*.03,.02],[i*.14,.42-.02*abs(i),.2,.026],[i*.13,.49-.035*abs(i),-.02,.028],[i*.14,.42-.02*abs(i),-.24,.026],[i*.15,.26,-.41+abs(i)*.03,.02]],5))),L2,{h:.0092});
 k.H(at(rx(B(.085,.055,.045,.018),-.12),0,.345,.375),EC,{h:.0088});k.H(at(rx(B(.06,.034,.02,.012),-.12),0,.345,.415),CL,{h:.008});
 // laterais: abafadores hidráulicos com pistão
 k.H(mir(SU(.015,at(rz(Cyl(.135,.05,.025),PI/2),.485,-.03,-.03),at(rz(Cyl(.09,.075,.02),PI/2),.5,-.03,-.03))),EC,{h:.0092});k.H(mir(at(rz(Tor(.108,.013),PI/2),.538,-.03,-.03)),LJ,{h:.0082});k.H(mir(U([0,1,2,3,4,5].map(i=>at(S(.014),.574,-.03+.055*sin(i*PI/3),-.03+.055*cos(i*PI/3))))),AC,{h:.0072});
 // nuca: motor aparente, dois escapes e faixa de perigo
 k.H(at(B(.24,.12,.03,.02),0,-.0,-.375),EC,{h:.0092});k.H(U([0,1,2,3].map(i=>at(B(.17,.0095,.012,.004),0,.066-.044*i,-.408))),AC,{h:.0075});k.H(U([-1,1].flatMap(a=>[-1,1].map(b=>at(S(.016),a*.21,b*.092,-.4)))),AC,{h:.0072});k.H(at(S(.02),.21,.0,-.402),VM,{h:.0075});
 k.H(mir(Tube([[.3,-.12,-.33,.035],[.33,.0,-.4,.038],[.33,.18,-.42,.038],[.35,.32,-.45,.042],[.36,.42,-.5,.046]],5)),AC,{h:.0092});k.H(mir(at(rot(Cyl(.032,.012,.004),-.45,0,0),.362,.44,-.512)),PT,{h:.008});
 k.H(Dec(h,poly([[-.36,-.3],[.36,-.3],[.36,-.22],[-.36,-.22]]),.012,-1),M.paint('#ffcf2e'),{h:.0085});k.H(Dec(h,u2(...[-4,-3,-2,-1,0,1,2,3,4].map(i=>poly([[i*.08-.022,-.3],[i*.08+.016,-.3],[i*.08+.046,-.22],[i*.08+.008,-.22]]))),.018,-1),PT,{h:.0082})}},
};
export {soRosto};
