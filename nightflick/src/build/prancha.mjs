// Prancha de uma secreta ao lado da arte aprovada. uso: prancha.mjs id saida.jpg [vistas] [query]; ARTE=pasta das artes
import {NOVAS} from '../novas/lista.mjs';import {open,base,srv} from './shot.mjs';import fs from 'fs';import {execFileSync} from 'child_process';const [id,out,v='q,f,s,b,face',q='',W=430,H=560]=process.argv.slice(2);const N={86:'sentinelack',87:'oracleck',88:'bong',89:'zolack',90:'srconneck',91:'kairo',92:'italick',93:'baronck',100:'JJ',...Object.fromEntries(Object.entries(NOVAS).map(([i,n])=>[i,n[1]]))},A=process.env.ARTE;
const {b,p}=await open(300,300);await p.goto(base+`src/web/review.html?ids=${id}&dir=${process.env.DIR||'glb'}&v=${v}&w=${W}&h=${H}${q?'&'+q:''}`);await p.waitForFunction(()=>document.title==='ok',null,{timeout:150000});const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.93));fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await b.close();srv.close();
if(A&&N[+id])execFileSync('python3',['-I','-c',`
import sys
from PIL import Image
a=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]);a.thumbnail((int(sys.argv[3])+60,b.height));o=Image.new('RGB',(a.width+b.width,b.height),(27,33,54));o.paste(a,(0,(b.height-a.height)//2));o.paste(b,(a.width,0));o.save(sys.argv[2],quality=92)`,`${A}/${N[+id]}.png`,out,String(W)]);process.exit(0);
