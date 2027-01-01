import * as K from '../build/kits.mjs';const {Q,M}=K;
const {S,E,B,Cyl,D,U,I,SU,at,rx,ry,rz,Ext,poly,Tor,Loft,Tube,Cap,sc3}=Q;const {PI,sin,cos,abs}=Math;
import {Ex,PR,gira} from './a.mjs';
const hex=(R)=>poly(Array.from({length:6},(_,i)=>[R*sin(i/6*2*PI),R*cos(i/6*2*PI)]));
// Skins Secretas CK
export default {
// Sentinela CK: duas placas de campo e a ficha que sobra do inimigo
86(k,P){const W=M.lac('#e6eef8',{r:.22}),N=M.lac('#1a2440',{r:.3}),C=M.glow('#47dcf9',1.8),I=M.glow('#bdf8ff',1.6);
 for(const n of ['cima','baixo']){const s=n==='cima'?1:-1;P(n,W,rx(D(Ex(hex(.66),.055,.018),Ex(hex(.5),.2)),PI/2));P(n,N,at(rx(D(Ex(hex(.52),.03,.01),Ex(hex(.43),.1)),PI/2),0,s*.012,0));P(n,C,at(rx(D(Ex(hex(.445),.022,.006),Ex(hex(.405),.1)),PI/2),0,-s*.012,0));P(n,N,gira(6,a=>at(ry(B(.11,.1,.07,.02),a),.6*sin(a),0,.6*cos(a))));P(n,I,gira(6,a=>at(S(.028),.66*sin(a),0,.66*cos(a))))}
 P('ficha',N,Ex(hex(.3),.13,.03));P('ficha',C,D(Ex(hex(.325),.075,.02),Ex(hex(.27),.3)));P('ficha',W,at(Ex(hex(.225),.03,.012),0,0,.125));P('ficha',PR,[1,-1].map(s=>at(E(.038,.06,.02),s*.075,.03,.158)));P('ficha',PR,at(E(.04,.014,.015),0,-.075,.156))},
// Oracle: o livro de capa dura que se fecha e o selo de runas
87(k,P){const TE=M.lac('#0f5a58',{r:.3}),PG=M.cloth('#f2ead2'),AC=M.steel('#c9d6da'),V=M.glow('#2dff5c',1.8),VE=M.glow('#8dffa0',1.5);
 for(const [n,s] of [['capaE',-1],['capaD',1]]){P(n,TE,at(B(.3,.4,.03,.02),s*.31,0,0));P(n,AC,[[1,1],[1,-1]].map(([a,b])=>at(B(.055,.055,.042,.012),s*.56,b*.34,0)));P(n,PG,at(B(.265,.36,.03,.008),s*.285,0,.05));P(n,V,[0,1,2,3].map(i=>at(B(.17-.03*(i%2),.011,.008,.004),s*.28,.2-i*.13,.083)));P(n,VE,at(rx(Tor(.13,.014),PI/2),s*.31,0,-.036))}
 P('selo',V,[Tor(.7,.016),Tor(.54,.01)]);P('selo',VE,gira(8,a=>at(ry(B(.045,.014,.016,.004),a),.62*sin(a),0,.62*cos(a))));P('selo',V,gira(3,a=>at(ry(B(.43,.01,.011,.004),a),.27*sin(a),0,.27*cos(a))))},
// Bong: o sino de verdade, com badalo
88(k,P){const O=M.gold('#f0a92c',{r:.2}),O2=M.gold('#c87a16',{r:.3}),VM=M.lac('#b5202a'),L=M.glow('#ffc247',1.6);
 P('sino',O,D(Loft([[0,.72,.72],[.06,.74,.74],[.16,.62,.62],[.5,.5,.5],[.9,.43,.43],[1.12,.32,.32],[1.24,.12,.12]],2,.05),Loft([[-.1,.66,.66],[.14,.54,.54],[.5,.42,.42],[.86,.35,.35],[1.04,.2,.2]],2,.05)));P('sino',O2,[[.07,.735],[.2,.6],[.84,.445]].map(([y,r])=>at(Tor(r,.022),0,y,0)));P('sino',O2,at(rx(Tor(.13,.04),PI/2),0,1.34,0));P('sino',VM,gira(10,a=>at(ry(E(.05,.07,.02),a),.53*sin(a),.38,.53*cos(a))));P('sino',L,gira(10,a=>at(S(.022),.5*sin(a),.56,.5*cos(a))));
 P('badalo',O2,[Cap([0,1.0,0],[0,.28,0],.03),at(S(.13),0,.2,0)])},
// ZolaCK: quadro de leitura, arquivo em cubo e a lixeira que arrota
89(k,P){const R=M.lac('#7a1fa8',{r:.3}),R2=M.lac('#4d1170'),A=M.lac('#f0b41c'),N=M.rubber('#1b1420'),V=M.glow('#d05aff',1.7),Y=M.glow('#ffd84a',1.6);
 P('quadro',N,rx(D(B(.72,.72,.035,.05),B(.64,.64,.2,.03)),PI/2));P('quadro',V,rx(D(B(.65,.65,.018,.03),B(.625,.625,.2,.03)),PI/2));P('quadro',A,[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>at(B(.09,.06,.09,.02),a*.68,0,b*.68)));
 P('cubo',R2,B(.2,.2,.2,.03));P('cubo',Y,[0,1,2,3].flatMap(i=>[[-.07,.06],[.07,.06]].map(([x,y])=>ry(at(B(.03,.045,.01,.006),x,y,.2),i*PI/2)).concat(ry(at(B(.085,.016,.01,.005),0,-.07,.2),i*PI/2))));
 P('lixo',R,D(Loft([[0,.3,.3],[.05,.33,.33],[.62,.42,.42],[.68,.42,.42]],2.6,.03),Loft([[.08,.27,.27],[.6,.36,.36],[.9,.4,.4]],2.6,.03)));P('lixo',A,at(Tor(.43,.035),0,.67,0));P('lixo',N,[1,-1].map(s=>at(E(.06,.075,.03),s*.13,.44,.36)));P('lixo',Y,[1,-1].map(s=>at(S(.028),s*.13,.45,.39)));P('lixo',N,at(B(.13,.022,.03,.012),0,.27,.345));P('tampa',R,at(Loft([[0,.45,.45],[.05,.45,.45],[.12,.3,.3],[.15,.1,.1]],2.6,.03),0,0,0));P('tampa',A,at(rx(Tor(.07,.026),PI/2),0,.19,0))},
// Senhor ConneCK: capelo com borla e diploma
90(k,P){const N=M.velvet('#1c2c5c'),O=M.gold('#ffc94a'),PG=M.cloth('#fbf6e6'),VM=M.silk('#d2303a'),C=M.glow('#4ab8ff',1.7);
 P('capelo',N,[at(Loft([[-.14,.25,.25],[.02,.24,.24]],2,.02),0,0,0),at(ry(B(.4,.022,.4,.012),PI/4),0,.05,0)]);P('capelo',O,[at(S(.035),0,.085,0),Tube([[0,.085,0,.014],[.24,.08,.1,.013],[.38,-.02,.16,.012],[.385,-.2,.16,.012]],5),at(Loft([[-.34,.045,.045],[-.24,.03,.03],[-.19,.014,.014]],2,.01),.385,0,.16)]);
 P('diploma',PG,rz(Cyl(.075,.3,.01),PI/2));P('diploma',VM,[rz(Cyl(.082,.05,.01),PI/2),at(rz(B(.022,.1,.01,.006),.3),.03,-.13,.06),at(rz(B(.022,.1,.01,.006),-.3),-.03,-.13,.06)]);P('no',C,S(.055));P('no',C,rx(Tor(.09,.008),PI/2))},
// Kairo: três anéis e a estrela que sobra
91(k,P){const E1=M.glow('#1fe08a',1.7),E2=M.glow('#b6ffe0',1.6),CB=M.metal?M.metal('#a8705a'):M.gold('#a8705a');
 [.82,.7,.58].forEach((r,i)=>{P('aro'+i,i===1?E2:E1,rx(Tor(r,.013),PI/2));P('aro'+i,CB,gira(4,a=>at(rz(B(.05,.03,.022,.01),-a),r*sin(a),r*cos(a),0)));P('aro'+i,E2,gira(4,a=>at(S(.016),r*sin(a+PI/4),r*cos(a+PI/4),0)))});
 const st=poly(Array.from({length:8},(_,i)=>{const r=i%2?.05:.26,a=i/8*2*PI;return [r*sin(a),r*cos(a)]}));P('astro',E2,Ext(st,.03,.02))},
// italiCK: massa, molho, queijo, manjericão e pá de forno
92(k,P){const DO=M.cloth('#e9b566'),DO2=M.cloth('#c98532'),MO=M.goo?M.goo('#d22f1e'):M.lac('#d22f1e'),QJ=M.silk('#fff3cf'),MJ=M.lac('#2f9a3a'),MD=M.cloth('#a8703a'),FE=M.steel('#c4ccd4');
 P('massa',DO,SU(.03,Cyl(.56,.035,.02),at(Tor(.55,.07),0,.03,0)));P('massa',DO2,gira(9,a=>at(E(.05,.02,.04),.57*sin(a),.095,.57*cos(a))));
 P('molho',MO,at(Cyl(.47,.016,.012),0,.045,0));P('queijo',QJ,[[0,.1],[.25,-.1],[-.24,-.14],[.1,-.3],[-.14,.3],[.28,.2],[-.33,.12]].map(([x,z],i)=>at(E(.1+.02*(i%3),.022,.085),x,.068,z)));P('folha',MJ,[[.02,-.06,.4],[.16,.12,2],[-.2,.03,3.6],[-.03,.24,5]].map(([x,z,a])=>at(ry(E(.1,.014,.05),a),x,.098,z)));
 P('pa',MD,[Cap([0,-.02,.66],[0,-.02,1.7],.035)]);P('pa',FE,at(B(.6,.012,.62,.02),0,-.03,0))},
// Baron: o selo solar da CK
93(k,P){const O=M.gold('#ffc63a',{r:.18}),R=M.lac('#4b1a86',{r:.25}),V=M.glow('#a86bff',1.7),L=M.glow('#ffe39a',1.5);
 P('selo',R,rx(Cyl(.5,.035,.015),PI/2));P('selo',O,[rx(Tor(.5,.042),PI/2),at(rx(Tor(.415,.012),PI/2),0,0,.03)]);
 const C=[];for(let i=0;i<14;i++){const a=(.17+.66*i/13)*2*PI;C.push([-.13+.165*cos(a),.19*sin(a),.045,.037])}P('selo',O,[Tube(C,5),Cap([.1,-.19,.045],[.1,.19,.045],.037),Cap([.11,-.01,.045],[.27,.19,.045],.035),Cap([.13,.02,.045],[.285,-.19,.045],.035)]);P('selo',V,gira(24,a=>at(S(.011),.46*sin(a),.46*cos(a),.04)));
 P('raios',O,gira(16,(a,i)=>{const l=i%2?.3:.48;return rz(at(Ext(poly([[-.055,0],[.055,0],[0,l]]),.016,.008),0,.56,-.01),-a)}));P('raios',L,gira(16,a=>{const b=a+PI/16;return at(S(.016),.64*sin(b),.64*cos(b),0)}))},
};
