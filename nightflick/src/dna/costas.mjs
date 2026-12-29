// Costas com desenho próprio: cada skin recebe um detalhe do seu tema (nada de costas lisas).
import * as K from '../build/kits.mjs';
const {Q,M,T,put,mx,club,spade,bolt,gear2,heart,diamond,crescent,drop,turned,brill,rose,leaf,xf,join,plate}=K;const {S,E,B,Cyl,Tor,Cap,U,SU,I,at,rot,rx,ry,rz,off,mir,Tube,Dec,Skin3,reg,surf,poly,cpoly,circ,star,ngon,stroke,u2,d2,o2,t2,m2,ss,clamp}=Q;const {PI,sin,cos,abs,max,min}=Math;
const rng=(n,f)=>Array.from({length:n},(_,i)=>f(i)),cx=Q.box2??((a,b)=>poly([[-a,-b],[a,-b],[a,b],[-a,b]]));
const D2=(k,g,m,t=.024,h=.0095)=>k.C(Dec(k.ts,g,t,-1),m,{h});
const zc=(k,x,y)=>surf(k.ts,x,y,-1);
const botao=(k,m,x,y,r=.024)=>k.C(at(E(r,r,r*.55),x,y,zc(k,x,y)-.012),m,{h:.0085});
// martingale: tira na cintura com fivela
const tira=(k,m,g,y=1.0,w=.2,h=.034)=>{D2(k,t2(cx(w,h),0,y),m,.03);D2(k,t2(d2(cx(.055,.05),cx(.034,.028)),0,y),g,.044,.009);[-1,1].forEach(s=>botao(k,g,s*w*.86,y,.018))};
const costura=(k,m,y0=.86,y1=1.4)=>D2(k,stroke([[0,y0],[0,y1]],.006),m,.012,.0085);
// cabelo de nuca: calota aderente que cobre a parte de trás
const nuca=(k,m,a=.12,b=.8,t=.03,zm=9)=>k.H(I(off(k.hd,t),(x,y,z)=>max(-(y-a-b*z),z-zm)),m);
export const COSTAS={
1(k){const H=M.fur('#43101f'),G=M.gold('#f2b85c');nuca(k,H,.13,.95,.045);k.H(SU(.03,E(.17,.15,.13,0,-.06,-.44),E(.1,.09,.08,0,.03,-.53)),H);k.H(rose(.1,{n:9}).map(g=>put(g,.0,.1,-.47,-PI/2+.2,0,0)),M.silk('#e02a48'));tira(k,M.velvet('#c3233f'),G,1.02);costura(k,M.velvet('#5a0c1f'),1.06,1.4)},
2(k){const L=M.steel('#c9d4ff');D2(k,t2(crescent(.13,.115,.055),-.01,1.2),L,.026);D2(k,u2(...[[.1,1.27,.035],[.07,1.13,.022],[.14,1.19,.02]].map(([x,y,r])=>t2(star(4,r,r*.35),x,y))),M.glow('#fff6d8',.8),.026,.008)},
3(k){const E2=M.cloth('#4a3b33'),G=M.gold('#d8b878');D2(k,u2(...rng(5,i=>t2(cx(.006,.28),-.22+.11*i,1.03))),E2,.03,.0085);tira(k,E2,G,.96,.19,.03);nuca(k,M.velvet('#231d1c'),.02,.62,.022,-.09)},
4(k){const G=M.gold('#f3c691');[-1,1].forEach(s=>D2(k,t2(cx(.05,.012),0,1.08+.0*s,0),G,.03));D2(k,u2(...rng(3,i=>t2(cx(.12-.02*i,.011),0,1.32-.1*i))),G,.03);rng(3,i=>[-1,1].forEach(s=>botao(k,G,s*(.12-.02*i),1.32-.1*i,.02)));k.C(at(Tor(.05,.014),0,1.44,-.2),G)},
5(k){D2(k,stroke([[-.065,1.34],[.06,1.34],[.06,1.24],[0,1.25],[-.06,1.215],[-.06,1.15],[0,1.115],[.065,1.135]],.016),M.paint('#fff6ea'),.028);tira(k,M.leather('#1c202b'),M.steel('#d6dae4'),.98)},
8(k){const G=M.gold('#f7c544');D2(k,u2(stroke([[0,1.0],[0,1.3]],.014),stroke([[-.12,1.22],[0,1.12],[.12,1.22]],.012),stroke([[-.09,1.1],[0,1.02],[.09,1.1]],.012)),M.glow('#3afbe2',1.2),.014);D2(k,t2(circ(.035),0,1.33),G,.03);k.H(K.sheet((u,v)=>{const a=PI+(u-.5)*1.9,r=.44+.1*v-.05*v*v;return [r*sin(a),.2-.78*v,r*cos(a)]},18,14,.03),M.paint('#14607a'));k.H(rng(5,i=>Tube(rng(13,j=>{const v=.12+.18*i,a=PI+(j/12-.5)*1.9,r=.465+.1*v-.05*v*v;return [r*sin(a),.2-.78*v,r*cos(a),.026]}),1)),G)},
9(k){D2(k,o2(t2(cx(.13,.09),0,1.2),.015),M.lac('#120b26'),.026);D2(k,t2(cx(.022,.055),0,1.2),M.glow('#ff5ab4',1.2),.036,.0085);D2(k,u2(t2(cx(.09,.012),0,1.02),t2(cx(.09,.012),0,.97)),M.paint('#ffd93d'),.024)},
12(k){const G=M.gold('#dfa64b');rng(3,i=>[-1,1].forEach(s=>botao(k,G,s*.09,1.0-.06*i,.018)));costura(k,M.velvet('#151a2c'),.86,1.1)},
13(k){D2(k,t2(u2(...rng(5,i=>t2(drop(.028,.075),.0+.055*(i-2),.0-.012*(i-2)**2,(2-i)*.28))),0,1.2),M.skin('#ff9c84'),.03)},
19(k){D2(k,t2(bolt(.17),0,1.2),M.glow('#97f4ff',1.3),.026);D2(k,t2(d2(o2(bolt(.17),.022),o2(bolt(.17),.008)),0,1.2),M.steel('#dfe6ff'),.024)},
21(k){const G=M.gold('#ffc93d');D2(k,t2(u2(circ(.055),...rng(8,i=>t2(poly([[-.016,.07],[.016,.07],[0,.13]]),0,0,i*PI/4))),0,1.12),G,.03)},
24(k){D2(k,t2(u2(star(4,.1,.028)),0,1.22),M.steel('#d1ffff'),.028);D2(k,u2(...rng(3,i=>t2(cx(.008,.07-.015*i),(i-1)*.05,1.05))),M.glow('#62fdf9',1.2),.022)},
26(k){},
27(k){const B1=M.gold('#ffe390'),C=M.gold('#c8753a',{r:.34});D2(k,t2(d2(gear2(.12,12,.12,.2),circ(.05)),0,1.2),C,.03);botao(k,B1,0,1.2,.035);tira(k,M.velvet('#4a2a28'),B1,.98)},
28(k){},
29(k){const H=M.silk('#f0c878');nuca(k,H,.2,.95,.05);k.H(rng(5,i=>Tube([[(i-2)*.13,.2,-.36+.02*abs(i-2),.075],[(i-2)*.15,-.12,-.42+.03*abs(i-2),.075],[(i-2)*.13,-.4,-.36,.05],[(i-2)*.12,-.55,-.3,.008]],4)),H)},
30(k){nuca(k,M.matte('#20131f'),.1,.55,.025)},
32(k){},
33(k){nuca(k,M.fur('#3a1c12'),.05,.75,.028,-.03);const G=M.gold('#f2b441');[-1,1].forEach(s=>botao(k,G,s*.16,1.32,.022));botao(k,G,0,1.13,.028)},
35(k){D2(k,o2(t2(cx(.13,.1),0,1.18),.015),M.paint('#f8be16'),.026);D2(k,u2(...rng(4,i=>t2(cx(.1,.01),0,1.25-.047*i))),M.rubber('#15161f'),.036,.0085)},
36(k){D2(k,t2(star(5,.16,.07),0,1.2),M.gold('#ffe690'),.028);D2(k,t2(star(5,.105,.046),0,1.2),M.silk('#8d2e89',{r:.34}),.038)},
38(k){[-1,1].forEach(s=>botao(k,M.gold('#f0c060'),s*.085,.98,.024));costura(k,M.lac('#0c0b11'),.86,1.4)},
40(k){D2(k,t2(heart(.1),0,1.18),M.cloth('#eadae7'),.026);D2(k,u2(...rng(8,i=>{const a=i*PI/4;return t2(cx(.018,.005),.105*sin(a),1.18+.1*cos(a),-a+PI/2)})),M.silk('#ff7194'),.036,.008)},
41(k){D2(k,t2(cx(.09,.08),.05,1.12,.12),M.cloth('#c9722d'),.026);D2(k,u2(...rng(4,i=>t2(cx(.006,.018),-.02+.047*i,1.2+.006*i)),...rng(4,i=>t2(cx(.006,.018),-.0+.047*i,1.035+.006*i))),M.cloth('#f0c95a'),.036,.008)},
42(k){D2(k,t2(u2(...rng(6,i=>t2(u2(cx(.009,.11),t2(cx(.007,.03),.016,.075,-.8),t2(cx(.007,.03),-.016,.075,.8)),0,0,i*PI/3))),0,1.16),M.cer('#f4fbff',{r:.5}),.026,.008)},
46(k){D2(k,t2(stroke(rng(26,i=>{const a=i*.55,r=.012+.0052*i;return [r*sin(a),r*cos(a)]}),.008),0,1.18),M.cloth('#2a2547'),.018,.008)},
50(k){D2(k,t2(star(5,.13,.058),0,1.16),M.leather('#5e2f1b'),.026);D2(k,stroke([[-.27,1.32],[0,1.27],[.27,1.32]],.01),M.leather('#5e2f1b'),.024)},
51(k){},
55(k){D2(k,t2(club(.12),0,1.16),M.velvet('#0f4a33'),.028);tira(k,M.lac('#161f20'),M.gold('#f3cf6d'),.93,.15,.026)},
56(k){},
58(k){},
59(k){D2(k,u2(...rng(5,i=>t2(cx(.007,.25),-.2+.1*i,1.05))),M.velvet('#8f1f33'),.024,.0085);D2(k,t2(diamond(.075,.1),0,1.28),M.paint('#e23845'),.028)},
61(k){},
62(k){},
64(k){D2(k,t2(u2(cx(.011,.11),t2(cx(.05,.011),0,.06),t2(d2(circ(.032),circ(.018)),0,.135),stroke([[-.1,-.03],[-.07,-.095],[0,-.12],[.07,-.095],[.1,-.03]],.012)),0,1.16),M.cloth('#f3ead2'),.026)},
70(k){nuca(k,M.fur('#c9521f'),.12,.95,.035);const L=M.leather('#3a2118');D2(k,u2(stroke([[-.2,1.4],[.16,.9]],.026),stroke([[.2,1.4],[-.16,.9]],.026)),L,.024);botao(k,M.bronze('#c89259'),0,1.13,.034)},
72(k){tira(k,M.velvet('#3c2964'),M.gold('#f6ba53'),.97,.2,.032);costura(k,M.velvet('#3c2964'),1.02,1.4)},
73(k){nuca(k,M.silk('#263370'),.12,.95,.032);D2(k,t2(diamond(.05,.12),0,1.18),M.glow('#72fff2',1.2),.022);D2(k,t2(d2(o2(diamond(.05,.12),.022),o2(diamond(.05,.12),.006)),0,1.18),M.steel('#dff9ff'),.026)},
74(k){D2(k,t2(u2(circ(.05,0,.04),poly([[-.025,.03],[.025,.03],[.05,-.12],[-.05,-.12]])),0,1.18),M.matte('#0d2233'),.03);D2(k,t2(d2(o2(u2(circ(.05,0,.04),poly([[-.025,.03],[.025,.03],[.05,-.12],[-.05,-.12]])),.03),o2(u2(circ(.05,0,.04),poly([[-.025,.03],[.025,.03],[.05,-.12],[-.05,-.12]])),.006)),0,1.18),M.gold('#f7d47e'),.034)},
10(k){const G=M.glow('#49fffc',1.2);D2(k,u2(...rng(4,i=>t2(circ(.026-.004*i),0,1.34-.11*i))),G,.02,.008);[-1,1].forEach(s=>D2(k,u2(...rng(3,i=>t2(drop(.022,.06),s*.13,1.28-.11*i,s*1.1))),M.skin('#7a4fb0'),.028))},
11(k){const G=M.gold('#eab55a');tira(k,M.velvet('#7c3a8c'),G,1.02,.2,.032);costura(k,M.velvet('#150f26'),1.06,1.4);[-1,1].forEach(s=>botao(k,G,s*.12,1.22,.02))},
20(k){const G=M.gold('#f0a94a');D2(k,t2(d2(circ(.1),circ(.078)),0,1.16),G,.026);D2(k,t2(crescent(.07,.06,.03),0,1.16),M.glow('#ffd9a0',1.1),.024);D2(k,u2(...rng(8,i=>t2(poly([[-.013,.112],[.013,.112],[0,.165]]),0,1.16,i*PI/4))),G,.026)},
37(k){D2(k,u2(...[[0,1.12,.05],[-.11,1.04,.026],[.1,1.02,.03],[.02,.97,.018]].map(([x,y,r])=>t2(star(4,r,r*.34),x,y))),M.glow('#cfe6ff',1.1),.022,.0085)},
60(k){const G=M.glow('#86ffff',1.2);D2(k,t2(d2(o2(drop(.05,.13),.02),o2(drop(.05,.13),.004)),0,1.1),G,.022,.0085);D2(k,u2(t2(circ(.014),-.03,1.09),t2(circ(.014),.03,1.09)),G,.022,.0085)},
76(k){D2(k,t2(u2(cx(.012,.1),t2(cx(.05,.012),0,.055),t2(d2(circ(.032),circ(.018)),0,.125),stroke([[-.095,-.03],[-.065,-.09],[0,-.112],[.065,-.09],[.095,-.03]],.013)),0,1.1),M.gold('#e6b34f'),.062)},
77(k){[-1,1].forEach(s=>D2(k,t2(poly([[0,0],[s*.13,.065],[s*.13,-.065]].sort((a,b)=>s*(a[1]-b[1]))),0,.99),M.silk('#f0334f'),.034));botao(k,M.silk('#ff6b80'),0,.99,.036)},
79(k){const c=['#e0394f','#ffc83d','#2f6fe0','#2fb56a','#8a4fe0','#5fd3ef'];rng(6,i=>D2(k,t2(poly([[0,.03],[.045,.1],[0,.17],[-.045,.1]]),0,1.12,i*PI/3),M.gem(c[i],{r:.18}),.03));botao(k,M.gold('#f4cf7a'),0,1.12,.036)},
82(k){D2(k,t2(bolt(.17),0,1.18),M.glow('#ff5fb1',1.3),.026);D2(k,t2(d2(o2(bolt(.17),.024),o2(bolt(.17),.009)),0,1.18),M.glow('#41f0ff',1.2),.022);D2(k,u2(...rng(7,i=>t2(circ(.013),(i-3)*.055,.96))),M.steel('#dfe6ef'),.028)},
85(k){const G=M.gold('#ffd76b');D2(k,t2(d2(star(8,.12,.075),star(8,.092,.057)),0,1.16),G,.058);D2(k,t2(circ(.034),0,1.16),M.gem('#8a5cf0'),.068);D2(k,u2(...[-1,1].map(s=>stroke([[s*.24,1.32],[s*.17,1.26],[s*.2,1.19],[s*.255,1.22]],.009))),G,.056)},
};
