// Constrói as 28 skins da troca. uso: node src/novas/build.mjs [ids] (SAIDA=pasta, padrão dist/glb; OSSO=regex só essas partes, para conferir rápido)
import {Dna} from '../dna/base.mjs';import fs from 'fs';import {cabecao} from './pecas.mjs';import {NOVAS} from './lista.mjs';
const ids=(process.argv[2]?process.argv[2].split(',').map(Number):Object.keys(NOVAS).map(Number)),out=process.env.SAIDA||'dist/glb';fs.mkdirSync(out,{recursive:true});
let S={};for(const f of fs.readdirSync(new URL('.',import.meta.url)).filter(f=>/^[a-n]\.mjs$/.test(f)))S={...S,...(await import('./'+f)).default};
for(const i of ids){if(!S[i]){console.log('sem modelo',i);continue}const k=new Dna(i,NOVAS[i][0]);S[i](k);if(k.meta.cab)cabecao(k,k.meta.cab);if(process.env.OSSO){const r=RegExp(process.env.OSSO);k.parts=k.parts.filter(p=>r.test(p.b))}k.build(1);await k.glb(`${out}/${String(i).padStart(2,'0')}.glb`)}
