// Adereços esculpidos das finalizações. uso: node src/finais/build.mjs [ids]  (saída em dist/finais)
import {Dna} from '../dna/base.mjs';import fs from 'fs';import {fork} from 'child_process';
let X={};for(const f of fs.readdirSync(new URL('.',import.meta.url)).filter(f=>/^[a-z]\.mjs$/.test(f)))X={...X,...(await import('./'+f)).default};
fs.mkdirSync('dist/finais',{recursive:true});let ids=process.argv[2]?process.argv[2].split(',').flatMap(a=>{const [x,y]=a.split('-').map(Number);return y===undefined?[x]:Array.from({length:y-x+1},(_,i)=>x+i)}):Object.keys(X).map(Number);
if(process.send){process.on('message',async n=>{try{const k=new Dna(200+n,'final'+n);k.fino=false;k.lod=+(process.env.LOD||1.9);k.noLegs();
 // P(peça, material, formas, opções): cada peça é um osso solto na origem
 let nb=0;const P=(b,m,g,o={})=>{if(!k.J[b])k.bone(b,[6*nb++,0,0],'root');k.add(g,m,b,{frame:b,h:.0112,...o})};X[n](k,P);k.meta={};k.build();await k.glb(`dist/finais/${String(n).padStart(2,'0')}.glb`)}catch(e){console.error('ERRO',n,e.stack.split('\n').slice(0,3).join('\n'))}process.send(1)});process.send(-1)}
else{const t0=Date.now(),n=Math.min(4,ids.length),t=ids.length;let v=n;for(let c=0;c<n;c++){const p=fork(process.argv[1],[]);p.on('message',()=>{const i=ids.shift();if(i===undefined){p.kill();if(!--v){let kb=0;for(const f of fs.readdirSync('dist/finais'))kb+=fs.statSync('dist/finais/'+f).size;console.log('pronto',t,((Date.now()-t0)/1e3).toFixed(0)+'s','total',(kb/1e6).toFixed(1)+'MB')}}else p.send(i)})}}
