// Constrói as skins com DNA próprio. uso: node src/dna/build.mjs [ids]   (SAIDA=pasta, padrão dist/glb)
import {Dna} from './base.mjs';import {COSTAS} from './costas.mjs';import {ACAB} from './acabamento.mjs';import fs from 'fs';import {fork} from 'child_process';
export const IDS=[...Array(86).keys()].filter(i=>![0,6,23,52,75,78,80].includes(i));
const u=p=>new URL(p,import.meta.url),cat=JSON.parse(fs.readFileSync(u('../../docs/catalogo-origem.json')));let S={};for(const f of fs.readdirSync(u('../skins')).filter(f=>/^[a-z]\.mjs$/.test(f)))S={...S,...(await import('../skins/'+f)).default};
const meta=JSON.parse(fs.readFileSync(u('../molde/meta-v1.json')));
const out=process.env.SAIDA||'dist/glb';fs.mkdirSync(out,{recursive:true});let ids=process.argv.slice(2).flatMap(a=>a.split(',')).flatMap(a=>{const [x,y]=a.split('-').map(Number);return y===undefined?[x]:Array.from({length:y-x+1},(_,i)=>x+i)}).filter(i=>IDS.includes(i));if(process.argv.length<3)ids=[...IDS];
if(process.send){process.on('message',async i=>{try{const k=new Dna(i,cat[i].name);S[i](k);COSTAS[i]?.(k);ACAB[i]?.(k);k.build(1);await k.glb(`${out}/${String(i).padStart(2,'0')}.glb`)}catch(e){console.error('ERRO',i,cat[i].name,e.stack.split('\n').slice(0,4).join('\n'))}process.send(1)});process.send(-1)}
else{const n=Math.min(4,ids.length),t=ids.length;let v=n;for(let c=0;c<n;c++){const p=fork(process.argv[1],[]);p.on('message',()=>{const i=ids.shift();if(i===undefined){p.kill();if(!--v)console.log('pronto',t)}else p.send(i)})}}
