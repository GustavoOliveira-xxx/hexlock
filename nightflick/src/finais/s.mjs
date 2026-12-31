import * as K from '../build/kits.mjs';const {Q,M}=K;
const {S,E,B,Cyl,D,at,rx,ry,Ext,poly}=Q;const {PI,sin,cos}=Math;
import {Ex,PR,gira} from './a.mjs';
const hex=(R)=>poly(Array.from({length:6},(_,i)=>[R*sin(i/6*2*PI),R*cos(i/6*2*PI)]));
// Skins Secretas CK
export default {
// Sentinela CK: duas placas de campo e a ficha que sobra do inimigo
86(k,P){const W=M.lac('#e6eef8',{r:.22}),N=M.lac('#1a2440',{r:.3}),C=M.glow('#47dcf9',1.8),I=M.glow('#bdf8ff',1.6);
 for(const n of ['cima','baixo']){const s=n==='cima'?1:-1;P(n,W,rx(D(Ex(hex(.66),.055,.018),Ex(hex(.5),.2)),PI/2));P(n,N,at(rx(D(Ex(hex(.52),.03,.01),Ex(hex(.43),.1)),PI/2),0,s*.012,0));P(n,C,at(rx(D(Ex(hex(.445),.022,.006),Ex(hex(.405),.1)),PI/2),0,-s*.012,0));P(n,N,gira(6,a=>at(ry(B(.11,.1,.07,.02),a),.6*sin(a),0,.6*cos(a))));P(n,I,gira(6,a=>at(S(.028),.66*sin(a),0,.66*cos(a))))}
 P('ficha',N,Ex(hex(.3),.13,.03));P('ficha',C,D(Ex(hex(.325),.075,.02),Ex(hex(.27),.3)));P('ficha',W,at(Ex(hex(.225),.03,.012),0,0,.125));P('ficha',PR,[1,-1].map(s=>at(E(.038,.06,.02),s*.075,.03,.158)));P('ficha',PR,at(E(.04,.014,.015),0,-.075,.156))}
};
