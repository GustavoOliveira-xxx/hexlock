// Existência dos clipes, autoria única de lobby e poder por skin, e combinação única dos outros cinco estados
import {metas} from './check.mjs';import {CLIPS} from '../web/clips.js';import {ATOS} from '../web/atos.js';
const E=['enter','prank','win','brake','fin'];let bad=0;const falha=(...a)=>{bad++;console.log('FALHA',...a)};const vis={idle:new Map(),power:new Map()},comb=new Map();
// curva amostrada de cada canal, para comparar movimento e não texto
const curva=c=>{const o=[];for(const ch of ['B','H','C','N','L','R'])for(let i=1;i<16;i++){const t=i/16*c.d;let a=[0,[]],b=[c.d,[]];for(const [q,k] of c.k)if(k[ch]){if(q<=t)a=[q,k[ch]];else{b=[q,k[ch]];break}}const u=(t-a[0])/((b[0]-a[0])||1);for(let j=0;j<6;j++)o.push((a[1][j]??0)*(1-u)+(b[1][j]??0)*u)}return o};
const C={idle:[],power:[]};
for(const i in metas){const at=ATOS[i];if(!at){falha('sem atos',i);continue}for(const s of ['idle','power']){const c=at[s];let t=-1;for(const [q] of c.k){if(q<t)falha(i,s,'tempo fora de ordem',q);t=q}if(s==='power'&&!(c.hit>0&&c.hit<c.d))falha(i,'poder sem instante de efeito');const u=C[s];const v=curva(c);for(const [j,w] of u){const d=Math.sqrt(v.reduce((a,x,n)=>a+(x-w[n])**2,0));if(d<.8)falha(s,i,'muito parecido com',j,d.toFixed(2))}u.push([i,v])}
 for(const s of E){const n=metas[i][s]||'drop';if(!(CLIPS[s]||{})[n])falha('clipe inexistente',i,s,n)}const k=E.map(s=>metas[i][s]||'drop').join();if(comb.has(k))falha('mesma combinação',i,comb.get(k));comb.set(k,i)}
console.log('atos próprios:',C.idle.length,'lobbies,',C.power.length,'poderes | combinações dos outros cinco:',comb.size,'| falhas',bad);
