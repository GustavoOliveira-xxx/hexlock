// uso: node src/build/audita.mjs [ids] [saida.json]
import {TODAS} from './catalogo.mjs';import {open,base,srv} from './shot.mjs';import fs from 'fs';const ids=process.argv[2]&&process.argv[2]!=='-'?process.argv[2].split(',').map(Number):TODAS,{b}=await open(),fila=[];for(let i=0;i<ids.length;i+=4)fila.push(ids.slice(i,i+4));const o=[];
await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.log(String(e.stack||e).slice(0,500));process.exit(1)});while(fila.length){const g=fila.shift();await p.goto(base+'src/web/audita.html?ids='+g);await p.waitForFunction(()=>document.title==='ok',null,{timeout:120000});o.push(...await p.evaluate(()=>window.saida))}}));o.sort((a,b)=>a.id-b.id);if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(o));
const l=(n,f,g)=>{const x=o.filter(f);console.log(n+' ['+x.length+']: '+x.map(g).join(' | '))};
l('surge na mão',x=>x.pop.some(p=>/NA_MAO/.test(p)),x=>x.id+' '+x.pop.filter(p=>/NA_MAO/.test(p)).map(p=>p.replace(' NA_MAO','')).join(','));l('solto no corpo >.05',x=>x.solto[0]>.05,x=>x.id+' '+x.solto);
for(const S of ['L','R']){l('punho '+S+' >115',x=>x.punho[S][0]>115,x=>x.id+' '+x.punho[S]);l('vira '+S+' >28',x=>x.vira[S][0]>28,x=>x.id+' '+x.vira[S]);l('mão no corpo '+S+' >.08',x=>x.corpo[S][0]>.08,x=>x.id+' '+x.corpo[S]);l('cotovelo '+S+' >11',x=>x.cot[S][0]>11,x=>x.id+' '+x.cot[S])}
l('punho torcido por muito tempo',x=>x.punhoT,x=>x.id+' '+JSON.stringify(x.punhoT).replace(/["{}]/g,''));
await b.close();srv.close();process.exit(0)
