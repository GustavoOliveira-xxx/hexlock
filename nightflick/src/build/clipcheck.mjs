// Autoria: toda skin tem pose própria e partitura própria nos 7 estados e na corrida; nenhuma pode repetir a de outra.
// A comparação do movimento de verdade, medido nos ossos, está em varre.mjs.
import {TODAS} from './catalogo.mjs';import {ATOS,POSES} from '../web/atos.js';
const E=['idle','enter','power','prank','win','brake','fin','dash'];let bad=0;const falha=(...a)=>{bad++;console.log('FALHA',...a)};
const curva=c=>{const o=[];for(const ch of ['B','H','C','N','L','R','P','I'])for(let i=0;i<=16;i++){const t=i/16*c.d;let a=[0,[]],b=[c.d,[]];for(const [q,k] of c.k)if(k[ch]){if(q<=t)a=[q,k[ch]];else{b=[q,k[ch]];break}}const u=(t-a[0])/((b[0]-a[0])||1);for(let j=0;j<6;j++)o.push((a[1][j]??0)*(1-u)+(b[1][j]??0)*u)}return o};
const poses=[],C=Object.fromEntries(E.map(e=>[e,[]])),menor=[];
for(const i of TODAS){const at=ATOS[i],p=POSES[i];if(!at||!p){falha('sem partitura',i);continue}
 const v=[...'LR'].flatMap(c=>Array.from({length:6},(_,j)=>p[c]?.[j]??0));for(const [j,w] of poses){const d=Math.hypot(...v.map((x,n)=>x-w[n]));menor.push([d,'pose',i,j]);if(d<.25)falha('pose muito parecida',i,j,d.toFixed(2))}poses.push([i,v]);
 for(const e of E){const c=at[e];if(!c){falha('sem estado',i,e);continue}let t=-1;for(const [q] of c.k){if(q<t)falha(i,e,'tempo fora de ordem',q);t=q}if((e==='power'||e==='fin')&&!(c.hit>0&&c.hit<c.d))falha(i,e,'sem instante de efeito');const w=curva(c);for(const [j,z] of C[e]){const d=Math.sqrt(w.reduce((a,x,n)=>a+(x-z[n])**2,0));menor.push([d,e,i,j]);if(d<.6)falha(e,i,'muito parecido com',j,d.toFixed(2))}C[e].push([i,w])}}
menor.sort((a,b)=>a[0]-b[0]);console.log('poses:',poses.length,'| partituras:',E.map(e=>e+' '+C[e].length).join(', '),'| falhas',bad,'| mais próximas',menor.slice(0,5).map(x=>x[1]+' '+x[2]+'~'+x[3]+' '+x[0].toFixed(2)).join(' '));
