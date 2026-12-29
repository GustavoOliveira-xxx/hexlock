// Constrói os inimigos. uso: node src/inimigos/build.mjs [nomes]  (saída em dist/inimigos)
import {Dna} from '../dna/base.mjs';import fs from 'fs';import {fork} from 'child_process';
let X={};for(const f of fs.readdirSync(new URL('.',import.meta.url)).filter(f=>/^[a-z]\.mjs$/.test(f)))X={...X,...(await import('./'+f)).default};
export const NOMES=['vigia','casca','molejo','reflexo','baiacu','friagem','cuco','riso','pranto','cacaluz','realejo','madame','penumbra'];
const E0={vigia:['#ffd964','#8f2f2a'],casca:['#8ccf5a','#8a5a34'],molejo:['#efb93f','#b9345a'],reflexo:['#bfe6ff','#eebb52'],baiacu:['#f6b45a','#a83a3a'],friagem:['#a8ecff','#ffffff'],cuco:['#e8b45a','#7c4a2c'],riso:['#ffd35c','#d2384e'],pranto:['#7fb6ff','#3b4a9a'],cacaluz:['#ffb454','#6e3192'],realejo:['#ffcf5c','#c9363f'],madame:['#9ff0d8','#d9b45e'],penumbra:['#ffb04a','#7a3fb0']};
fs.mkdirSync('dist/inimigos',{recursive:true});let ids=process.argv.slice(2).flatMap(a=>a.split(','));if(!ids.length)ids=NOMES;
if(process.send){process.on('message',async n=>{try{const i=101+NOMES.indexOf(n),k=new Dna(i,n);k.lod=+(process.env.LOD||1.7);X[n](k);k.meta={idle:'sway',fluid:1.3,em:E0[n],shape:'goo',...k.meta,...(k.nl?{fly:1}:{})};k.build(1);await k.glb(`dist/inimigos/${n}.glb`)}catch(e){console.error('ERRO',n,e.stack.split('\n').slice(0,4).join('\n'))}process.send(1)});process.send(-1)}
else{const n=Math.min(4,ids.length),t=ids.length;let v=n;for(let c=0;c<n;c++){const p=fork(process.argv[1],[]);p.on('message',()=>{const i=ids.shift();if(i===undefined){p.kill();if(!--v)console.log('pronto',t)}else p.send(i)})}}
