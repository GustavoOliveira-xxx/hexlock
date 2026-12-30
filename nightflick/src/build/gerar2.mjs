// Procura as fases dos mundos 2 a 4, com moeda. Cada fase precisa usar mesmo a sua ideia (q), ficar diferente sem ela (prova) e ter duas soluções provadas.
// uso: node src/build/gerar2.mjs [segundos] [semente] [fases: 2-01,3-05]. Guarda as melhores em dist/fases/oM-NN.json e soma com o que já havia.
import {inicio,mover,resolver,vizinho,vista} from '../web/regras.js';import {fork} from 'child_process';import fs from 'fs';
const troca=(a,b)=>F=>({...F,mapa:F.mapa.map(l=>[...l].map(c=>a.includes(c)?b:c).join(''))}),sem=k=>F=>{const G={...F};delete G[k];return G},semV=t=>F=>({...F,v:F.v.filter(e=>e[0]!==t)}),com=x=>F=>({...F,...x});
// n: mínimo de jogadas, o: obstáculos, v: inimigos, u: último, p: peças, x: extras, q: acontecimentos exigidos, prova: [mudança, efeito]
const S='sombra',V='vigia',C='casca',J='molejo';
export const REC={
'2-01':{n:[5,7],o:[5,7],v:{[S]:3},u:S,x:{T:1},q:{cTrem:1},prova:[[troca('T','.'),'muda']]},
'2-02':{n:[5,9],o:[5,7],v:{[S]:4},u:S,x:{T:1},q:{cTrem:2,foge:2,empurrou:2},prova:[[troca('T','.'),'mais']]},
'2-03':{n:[5,8],o:[5,7],v:{[S]:2,[V]:1},u:S,q:{foge:1},prova:[[semV(V),'menos2']]},
'2-04':{n:[6,9],o:[4,7],v:{[S]:2,[V]:1},u:V,p:{k:[1,2]},q:{balde:1,tapou:1},prova:[[troca('k','.'),'muda'],[troca('k','#'),'mais']]},
'2-05':{n:[6,9],o:[4,7],v:{[S]:3,[V]:1},u:V,q:{vira:1},prova:[[com({fixo:1}),'muda']]},
'2-06':{n:[7,10],o:[3,6],v:{[S]:4,[V]:1},u:S,x:{T:2},q:{cTrem:2,foge:2},prova:[[troca('T','.'),'mais']]},
'2-07':{n:[6,9],o:[5,8],v:{[S]:2,[V]:1},u:V,p:{3:[2,2]},q:{atende:2},prova:[[troca('3','.'),'mais']]},
'2-08':{n:[7,10],o:[4,7],v:{[S]:3,[V]:1},u:S,p:{3:[2,2]},x:{T:1},q:{chamouTrem:1},prova:[[troca('3','.'),'mais']]},
'2-09':{n:[7,10],o:[3,6],v:{[S]:4},u:S,p:{t:[2,3]},q:{tranca:2},prova:[[troca('t','.'),'muda'],[troca('t','#'),'mais']]},
'2-10':{n:[7,10],o:[4,6],v:{[S]:3,[V]:1},u:V,x:{T:1,trem:2},q:{cTrem:1},prova:[[sem('trem'),'muda']]},
'2-11':{n:[8,11],o:[4,6],v:{[S]:3,[V]:2},u:V,p:{3:[3,3]},q:{atende:3,duplaLinha:1},prova:[[troca('3','.'),'mais']]},
'2-12':{n:[9,13],o:[3,6],v:{[S]:3,[V]:1},u:V,p:{k:[1,1],t:[1,2]},x:{T:1,uTrem:1},q:{cTrem:1,balde:1,tranca:1},prova:[]},
'3-01':{n:[5,7],o:[4,7],v:{[S]:3},u:S,p:{c:[2,3]},q:{cipo:2},prova:[[troca('c','.'),'mais']]},
'3-02':{n:[6,9],o:[4,7],v:{[S]:4},u:S,p:{c:[2,4]},q:{preso:2},prova:[[troca('c','.'),'mais']]},
'3-03':{n:[7,10],o:[5,8],v:{[C]:2,[S]:1},u:C,p:{c:[0,1]},q:{racha:2},prova:[]},
'3-04':{n:[7,10],o:[4,6],v:{[S]:3,[C]:1},u:C,p:{h:[1,1],m:[2,3]},q:{rega:1,cipo:2},prova:[[troca('h','.'),'mais']]},
'3-05':{n:[7,10],o:[4,6],v:{[S]:2,[C]:1},u:C,p:{A:[2,3]},q:{tomba:2,cArmario:1},prova:[[troca('A','#'),'mais']]},
'3-06':{n:[7,10],o:[3,5],v:{[S]:3,[C]:1},u:C,p:{A:[2,2],o:[3,4]},q:{tapa:1,ponte:1},prova:[[troca('A','#'),'mais']]},
'3-07':{n:[7,9],o:[4,7],v:{[S]:3,[C]:1},u:S,x:{boca:[1,2]},q:{nhac:1},prova:[[sem('boca'),'mais']]},
'3-08':{n:[7,10],o:[3,6],v:{[S]:5},u:S,p:{c:[0,2]},x:{boca:[2,2]},q:{nhac:2,foge:2},prova:[[sem('boca'),'mais']]},
'3-09':{n:[7,11],o:[4,6],v:{[S]:2,[V]:2},u:V,p:{n:[1,3]},q:{polen:1},prova:[[troca('n','.'),'mais']]},
'3-10':{n:[8,11],o:[3,5],v:{[S]:3,[C]:1},u:C,x:{cresce:12},q:{cipo:2,brota:5},prova:[[sem('cresce'),'mais']]},
'3-11':{n:[8,12],o:[4,6],v:{[C]:3},u:C,p:{c:[0,2]},x:{casca:1},q:{racha:3,cascaFoge:2},prova:[[sem('casca'),'muda']]},
'3-12':{n:[9,14],o:[3,5],v:{[S]:3,[C]:1},u:C,p:{A:[2,2],R:[1,2],c:[1,2]},x:{casca:1},q:{estufa:1,cLuz:1,cipo:1},prova:[[troca('A','#'),'mais'],[troca('R','.'),'mais']]},
'4-01':{n:[5,7],o:[4,7],v:{[S]:3},u:S,x:{G:1},q:{leva:1,levaV:1},prova:[[sem('giros'),'muda']]},
'4-02':{n:[6,9],o:[4,7],v:{[S]:4},u:S,x:{G:1},q:{leva:3},prova:[[sem('giros'),'mais']]},
'4-03':{n:[7,10],o:[4,7],v:{[J]:2,[S]:1},u:J,q:{pula:3},prova:[[semV(J),'menos2']]},
'4-04':{n:[6,9],o:[4,7],v:{[S]:4},u:S,p:{a:[1,2]},q:{estoura:1,susto2:1},prova:[[troca('a','.'),'mais']]},
'4-05':{n:[7,10],o:[3,6],v:{[S]:3,[J]:1},u:J,x:{G:2,contra:1},q:{leva:2,levaV:2},prova:[[sem('contra'),'mais']]},
'4-06':{n:[7,10],o:[3,6],v:{[S]:4},u:J,p:{r:[2,2]},q:{prende:1},prova:[[troca('r','.'),'mais']]},
'4-07':{n:[7,10],o:[4,7],v:{[S]:3,[J]:1},u:S,x:{roda:1},q:{cabH:1},prova:[[sem('roda'),'mais']]},
'4-08':{n:[7,10],o:[3,6],v:{[S]:4},u:J,p:{d:[2,3]},q:{algodao:2,macio:1},prova:[[troca('d','.'),'mais'],[troca('d','c'),'muda']]},
'4-09':{n:[7,10],o:[4,6],v:{[S]:3,[J]:1},u:S,p:{u:[1,1]},q:{carro:4,cCarro:2},prova:[[troca('u','.'),'mais']]},
'4-10':{n:[8,12],o:[3,6],v:{[J]:2,[S]:2},u:J,x:{G:1},q:{levaJ:1,pula:3,leva:1},prova:[[sem('giros'),'muda']]},
'4-11':{n:[8,12],o:[3,5],v:{[S]:5},u:J,p:{d:[0,1]},x:{G:2,contra:1,para:1},q:{leva:2,levaV:2},prova:[[sem('para'),'muda']]},
'4-12':{n:[9,15],o:[3,6],v:{realejo:1,[S]:2},p:{r:[0,1],a:[0,1]},x:{G:2},q:{leva:1,fere:2},prova:[[sem('giros'),'muda']]}};
export function conta(F,h){const ct={},m=(k,n=1)=>ct[k]=(ct[k]||0)+n;let s=inicio(F);const chamou=new Set(),fugiu=new Set(),pontes=new Set();for(const d of h){const a=s;s=mover(F,s,d);const E=s.ev,nf={};E.forEach((e,x)=>{m(e.t);if(e.t==='cai'){m('c'+e.como[0].toUpperCase()+e.como.slice(1));if(e.como==='trem'&&chamou.has(e.k))m('chamouTrem');if(e.como==='trem'&&fugiu.has(e.k))m('empurrou')}if(e.t==='atende')chamou.add(e.k);if(e.t==='foge'){fugiu.add(e.k);m('_f');if(s.m[e.para]==='c')m('preso');if(F.v[e.k]?.[0]==='casca')m('cascaFoge')}if(e.t==='tomba'){if(e.tapa){m('tapa');pontes.add(e.para)}if(E[x+1]?.t==='cristal')m('estufa')}if(e.t==='anda'&&pontes.has(e.i))m('ponte');if(e.t==='carro'&&e.k!==undefined)m('cCarro');if(e.t==='cabine'&&e.h)m('cabH');if(e.t==='levaV'&&(F.v[e.k]?.[0]??F.u[0])==='molejo')m('levaJ');if(e.t==='algodao'&&[0,1,2,3].some(j=>s.v.some(q=>q.t==='sombra'&&q.h>0&&!q.u&&q.p===vizinho(e.i,j))))m('macio')});if(E.some(e=>e.t==='estoura')&&E.filter(e=>e.t==='foge').length>1)m('susto2');if(E.filter(e=>e.t==='atende').length>1)m('duplaLinha');if(E.some(e=>e.t==='balde')){const i=E.find(e=>e.t==='balde').para;for(const g of s.v)if(g.t==='vigia'&&g.h>0&&vista({...s,m:s.m.replace(/k/g,'.')},g).includes(i))m('tapou')}}return{ct,s}}
const dir=process.argv[2];
if(process.send){const f=process.argv[2],lim=+process.argv[3]*1000,C=REC[f];let sd=+process.argv[4];const R=()=>(sd=(sd*48271)%2147483647)/2147483647,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),T0=Date.now(),ok=[];let tent=0;
 const moeda=(F,h)=>{const s0=inicio(F),z=F.mapa.join(''),l=[],lado=new Set([...(F.roda||[])]);{let s=s0;for(const d of h){s=mover(F,s,d);for(const e of s.ev)if(e.t==='anda')lado.add(e.i)}}const I=[];for(let i=0;i<36;i++)if(z[i]==='.'&&!F.v.some(e=>e[1]===i)&&!(F.u&&F.u[1]===i)&&!F.roda?.includes(i))I.push([lado.has(i)?1:0,R(),i]);I.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const [,,i] of I.slice(0,14)){const G={...F,moeda:i},a=resolver(G,s0,25000);if(!a||a.length!==h.length)continue;const c=resolver(G,s0,40000,true);if(!c)continue;const x=c.length-h.length;if(x<1||x>3)continue;l.push([Math.min(2,x)*2+(lado.has(i)?0:2)+R(),i,c.length]);if(l.length>2)break}l.sort((a,b)=>b[0]-a[0]);return l[0]};
 while(Date.now()-T0<lim){tent++;const X=C.x||{},g=Array(36).fill('.'),v=[],res=new Set(),vago=()=>{for(let t=0;t<400;t++){const i=ri(0,35);if(g[i]==='.'&&!res.has(i)&&!v.some(e=>e[1]===i||(Array.isArray(e[2])&&e[2].includes(i))))return i}return -1};const F={passa:1};
  if(X.T){const l=ri(1,4),c=ri(1,4),h=X.T>1||R()<.7;for(let i=0;i<6;i++)g[h?l*6+i:i*6+l]='T';if(X.T>1)for(let i=0;i<6;i++)g[i*6+c]='T'}if(X.trem)F.trem=X.trem;
  if(X.G){F.giros=[];while(F.giros.length<X.G){const x=ri(0,4),y=ri(0,4);if(F.giros.every(a=>Math.abs(a%6-x)>1||Math.abs(Math.floor(a/6)-y)>1))F.giros.push(y*6+x)}for(const a of F.giros)for(const i of [a,a+1,a+6,a+7])res.add(i);if(X.contra)F.contra=[F.giros[1]]}if(X.para)F.para=1;if(X.casca)F.casca=1;
  const disco=[...res];if(X.roda){const a=vago();let b;do b=vago();while(b===a||Math.abs(a%6-b%6)+Math.abs(Math.floor(a/6)-Math.floor(b/6))<3);F.roda=[a,b];res.add(a);res.add(b)}
  if(X.boca){F.boca=[];for(let k=ri(...X.boca);k--;){let i,j,t=0;do{i=vago();j=ri(0,3)}while(t++<50&&(vizinho(i,j)<0||g[vizinho(i,j)]!=='.'));if(t>50)break;g[i]='P';F.boca.push([i,j]);res.add(vizinho(i,j))}}
  for(let k=ri(...C.o);k--;){const i=vago();if(i>=0)g[i]='#'}for(const t in C.p||{})for(let k=ri(...C.p[t]);k--;){const i=vago();if(i>=0)g[i]=t}
  const at=vago();if(at<0)continue;g[at]='@';const solo=()=>{if(disco.length&&R()<.45){const i=disco[ri(0,disco.length-1)];if(g[i]==='.'&&!v.some(e=>e[1]===i))return i}return vago()};let falha=0;for(const t in C.v)for(let k=C.v[t];k--;){const i=t==='realejo'?vago():solo();if(i<0){falha=1;break}const e=[t,i];if(t==='vigia')e.push(ri(0,3));if(t==='molejo'){const l=[2,-2,12,-12].map(q=>i+q).filter(q=>q>=0&&q<36&&(Math.abs(q-i)===12||Math.floor(q/6)===Math.floor(i/6))&&g[q]==='.');if(!l.length){falha=1;break}e.push([i,l[ri(0,l.length-1)]])}if(t==='realejo'){const a=vago(),b=vago();if(new Set([i,a,b,-1]).size<4){falha=1;break}e.push([i,a,b])}v.push(e)}if(falha)continue;
  if(X.cresce){F.cresce=[];const u=new Set();for(let t=0;t<200&&F.cresce.length<X.cresce;t++){const i=vago();if(i>=0&&!u.has(i)){u.add(i);F.cresce.push(i)}}}
  F.mapa=[0,1,2,3,4,5].map(y=>g.slice(y*6,y*6+6).join(''));F.v=v;if(C.u){let u;if(X.uTrem){const l=g.map((c,i)=>c==='T'&&!v.some(e=>e[1]===i)?i:-1).filter(i=>i>=0);u=l[ri(0,l.length-1)];F.uTrem=1}else u=vago();if(u===undefined||u<0||u===at||F.cresce?.includes(u))continue;F.u=[C.u,u]}
  const s0=inicio(F);if(s0.v.some(e=>(e.t===S)&&!e.u&&[0,1,2,3].some(j=>vizinho(s0.p,j)===e.p)))continue;if(s0.v.some(e=>e.t===V&&!e.u&&(vista(s0,e).includes(s0.p)||vista(s0,e).length<2)))continue;
  const h=resolver(F,s0,14000);if(!h||h.length<C.n[0]||h.length>C.n[1])continue;const est=resolver.vistos,{ct}=conta(F,h);if(Object.entries(C.q).some(([k,n])=>(ct[k]||0)<n))continue;
  let peso=0,cai=0;for(const [muda,como] of C.prova||[]){const G=muda(F),o=resolver(G,inicio(G),14000),l=o?o.length:99;if(como==='mais'?l<=h.length:como==='menos2'?l>h.length-2:l===h.length){cai=1;break}peso+=Math.min(4,Math.abs(l-h.length))}if(cai)continue;
  let largo=0;{let q=s0;for(const d of h){for(let j=0;j<4;j++)if(mover(F,q,j))largo++;q=mover(F,q,d)}largo/=h.length}if(largo<1.8)continue;const nota=(ct.golpe||0)*2+new Set(h).size*1.5+Math.min(7,Math.log2(est))+Object.keys(C.q).reduce((a,k)=>a+Math.min(3,ct[k]||0),0)+peso+(ct.foge||0)*.5+largo+h.length*.5;if(ok.length===3&&nota<=ok[2].nota)continue;const m=moeda(F,h);if(!m)continue;ok.push({nota:+nota.toFixed(2),F:{...F,moeda:m[1]},min:h.length,minM:m[2],ct});ok.sort((a,b)=>b.nota-a.nota);ok.length=Math.min(3,ok.length)}
 process.send({f,ok,tent});process.exit(0)}
else{const seg=process.argv[2]||'15',sd=+(process.argv[3]||1),T=(process.argv[4]||Object.keys(REC).join()).split(','),todas=Object.keys(REC);let viv=0;fs.mkdirSync('dist/fases',{recursive:true});await new Promise(fim=>{const vai=()=>{if(!T.length){if(!viv)fim();return}const f=T.shift();viv++;const p=fork(process.argv[1],[f,seg,todas.indexOf(f)*997+sd*131+5]);p.on('message',r=>{const q=`dist/fases/o${f}.json`,era=fs.existsSync(q)?JSON.parse(fs.readFileSync(q)):[],l=[...r.ok,...era].sort((a,b)=>b.nota-a.nota).filter((x,i,a)=>a.findIndex(y=>y.F.mapa.join()===x.F.mapa.join())===i).slice(0,4);fs.writeFileSync(q,JSON.stringify(l));const o=l[0];console.log(f,'tentativas',r.tent,'achadas',r.ok.length,o?`min ${o.min} com moeda ${o.minM} nota ${o.nota} ${JSON.stringify(o.ct)}`:'NADA')});p.on('exit',()=>{viv--;vai()})};for(let i=0;i<+(process.env.N||4);i++)vai()})}
