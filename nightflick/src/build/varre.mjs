// uso: node src/build/varre.mjs [ids]   roda a varredura em 4 páginas e compara as trajetórias medidas entre as skins
import {open,base,srv} from './shot.mjs';import fs from 'fs';
const ids=process.argv[2]?process.argv[2].split(',').map(Number):[...Array(86).keys()],{b}=await open(),t0=Date.now();
const J=[0,1,2,3].map(k=>ids.filter((_,i)=>i%4===k)).filter(x=>x.length);
const o=(await Promise.all(J.map(async g=>{const p=await b.newPage();p.on('pageerror',e=>{console.log('ERRO',g[0],String(e.stack||e).slice(0,500));process.exit(1)});const r=[];for(let i=0;i<g.length;i+=4){await p.goto(base+'src/web/varre.html?ids='+g.slice(i,i+4));await p.waitForFunction(()=>document.title==='ok',null,{timeout:100000});r.push(...await p.evaluate(()=>window.saida))}return r}))).flat().sort((a,b)=>a.id-b.id);
// distância média entre as mãos, cabeça e peito ao longo de 24 instantes, por estado
const E=['idle','enter','power','prank','win','brake','fin'],dist=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=3)s+=Math.hypot(a[i]-b[i],a[i+1]-b[i+1],a[i+2]-b[i+2]);return s/(a.length/3)},perto=[];
for(const e of E)for(let i=0;i<o.length;i++)for(let j=i+1;j<o.length;j++){const d=dist(o[i].traj[e],o[j].traj[e]);if(d<(o[i][e+'_d']??9)){o[i][e+'_d']=d;o[i][e+'_p']=o[j].id}if(d<(o[j][e+'_d']??9)){o[j][e+'_d']=d;o[j][e+'_p']=o[i].id}perto.push([d,e,o[i].id,o[j].id])}
perto.sort((a,b)=>a[0]-b[0]);
if(!process.argv[2])fs.writeFileSync('docs/varredura-animacoes.json','[\n'+o.map(x=>JSON.stringify({id:x.id,duracoes:x.est,invalidos:x.nan,pe:x.pe,tranco:x.tranco,trancoEm:x.trEm,parado:x.parado,itemNoCorpo:x.fundo,itemEm:x.fuEm,maisParecida:Object.fromEntries(E.map(e=>[e,[x[e+'_p'],+(x[e+'_d']??0).toFixed(3)]]))})).join(',\n')+'\n]\n');
const l=(f,g)=>o.filter(f).map(g).join(' | ')||'nenhum';
console.log('skins',o.length,'em',((Date.now()-t0)/1e3).toFixed(0)+'s\ninválidos:',l(x=>x.nan,x=>x.id),'\nvilão sobrou:',l(x=>x.sobrou,x=>x.id),'\npé < -0,06:',l(x=>x.pe<-.06,x=>x.id+':'+x.pe+' '+x.peEm),'\ntranco > 0,09:',l(x=>x.tranco>.09,x=>x.id+':'+x.tranco+' '+x.trEm),'\nparado > 15%:',l(x=>x.parado>.15,x=>x.id+':'+x.parado),'\nitem no corpo > 0,06:',l(x=>x.fundo>.06,x=>x.id+':'+x.fundo+' '+x.fuEm),'\nmais próximas:',perto.slice(0,16).map(x=>x[1]+' '+x[2]+'~'+x[3]+' '+x[0].toFixed(3)).join(' | '));await b.close();srv.close();process.exit(0)
