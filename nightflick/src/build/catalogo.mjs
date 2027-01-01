// Catálogo para os scripts de montagem: ficha de origem de cada skin regular por ID e a lista de todos os IDs do jogo.
// docs/catalogo-origem.json é o arquivo histórico e não muda; src/novas/catalogo.mjs troca e acrescenta por cima dele.
import fs from 'fs';import {REGULARES} from '../web/colecao.js';import {SECRETAS} from '../web/secretas.js';import {TROCAS} from '../novas/catalogo.mjs';
const velho=JSON.parse(fs.readFileSync(new URL('../../docs/catalogo-origem.json',import.meta.url)));
export const CAT=Object.fromEntries(REGULARES.map(id=>{const v=velho[id]?.id===id?velho[id]:undefined,t=TROCAS[id];if(!v&&!t)throw Error('sem ficha de origem '+id);return[id,{...v,...t,id}]}));
export const SECRETOS=SECRETAS.filter(s=>s.estado==='playable').map(s=>s.skin);
export const TODAS=[...REGULARES,...SECRETOS].sort((a,b)=>a-b);if(new Set(TODAS).size!==TODAS.length)throw Error('ID repetido entre regular e secreta');
export const ehSecreta=id=>SECRETOS.includes(id);
export const faixa=(a,b)=>TODAS.filter(i=>i>=a&&i<=b);
