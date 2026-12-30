// Junta as melhores fases achadas por gerar.mjs com nomes e textos, prova cada uma e grava src/web/fases.js
import fs from 'fs';import {inicio,mover,resolver} from '../web/regras.js';
const MUNDOS=[
['Iris Cinema','Slide','You slide until something stops you. Bump into an enemy to strike.','Stop next to a Shade and it bolts away. Use that to line it up.'],
['Phantom Platform','Tracks','Every third move the ghost train runs. Anyone on the tracks is gone, you included.','Scare a Shade onto the tracks and let the train do the work.'],
['Midnight Greenhouse','Vines','Vines grab you halfway and give you a new place to stop.','A Nutshell needs a running start. Stopping right beside it is no use.'],
['Carousel Park','Turntables','After each move the discs make a quarter turn and carry whoever is on them.','Enemies ride too, so your aim changes every turn.'],
['Shipwreck Pier','Currents','Water changes your direction and carries you on.','One good current can turn three corners in a single move.'],
['Ice Grotto','Thin ice','Ice breaks once you have crossed it. Fall in a hole and the level is lost.','Holes work both ways. Scared Shades never look down.'],
['Mirror Hotel','Mirrors','Step into a floor mirror and you slide out of the other one.','What waits behind the second mirror decides where you stop.'],
['Clock Tower','Odd and even gates','Orange gates open on odd moves, blue gates on even ones.','Sometimes a move spent just to change the hour is a good move.'],
['Shadow Opera','Counterweights','The button raises one curtain and drops the other.','A closed curtain is also a wall to stop against.'],
['Eclipse','Everything at once','Pieces from every world come back together, and something is following you.','Stand still and you get caught. Every move has to open distance.']];
const NOVO=[
['Slide and strike','Stop beside a Shade and it runs away','Crystals light a whole row and column'],
['The train passes every third move','Watchmen see in a straight line','Phones call whoever can see them'],
['Vines stop you mid-slide','Nutshells take two running hits','Wardrobes topple when you ram them'],
['Turntables carry everyone','Springjacks hop between two tiles','Boss: three hits, and the discs reverse'],
['Currents bend your path','Puffers spike up on even moves','Never bump into the cat'],
['Ice breaks behind you','Chills slide away when hit','Scare Shades into the holes'],
['Mirrors move you across the board','Copycats mirror your moves','Boss: falling chandeliers become walls'],
['Gates open on odd or even moves','Cuckoos march back and forth','Lights off: nobody sees, nobody runs'],
['Buttons swap the curtains','Drop both twins back to back','Trampolines throw you over one tile'],
['The Snuffer walks after you','Records leave an echo it chases','Boss: four hits, and it hunts you']];
// Mundo 1 e Plot Twist: fases oficiais, com moeda. As outras 27 são ensaios das mecânicas dos mundos 2 a 10, sem moeda e fora da campanha até serem refeitas com doze fases cada.
const M1=[['Opening Night','Slide and strike'],['Boo!','Stop beside a Shade and it runs away'],['Corner Seat','Scare a Shade into a corner'],['Crystal Row','Crystals light a whole row and column'],['Popcorn','Shove the popcorn cart one tile'],['Pass It On','A running Shade passes the scare on'],['Double Feature','One crystal sets off the next'],['Usher','Ropes only open the way the arrow points'],['Bubblegum','Gum stops a running Shade'],['Trailer','Scare two Shades with one stop'],['Reel Change','The reel door opens when one enemy is left'],['The End?','The last one appears where you started']];
const POS=[[],[1,3,7],[1,3,5],[1,3,12],[1,3,4],[1,3,4],[1,3,12],[1,3,4],[1,3,4],[1,2,12]];
const fs3=[];let ruim=0;const entra=(F,x)=>{const h=resolver(F,inicio(F),200000),hm=F.moeda===undefined?null:resolver(F,inicio(F),200000,true),venceu=(h,m)=>{let s=inicio(F);for(const d of h||[])s=mover(F,s,d);return h&&s.fim==='venceu'&&(!m||s.mo)};if(!venceu(h)||(F.moeda!==undefined&&!venceu(hm,1))){ruim++;console.log('FALHA',x.id)}fs3.push({...x,mapa:F.mapa,v:F.v,...(F.u?{u:F.u}:{}),...(F.giros?{giros:F.giros}:{}),...(F.calmo?{calmo:1}:{}),...(F.passa?{passa:1}:{}),...(F.moeda!==undefined?{moeda:F.moeda,minMoeda:hm?.length}:{}),min:h?.length})};
const le=(q,k)=>JSON.parse(fs.readFileSync(`dist/fases/${q}.json`))[+(process.env[k]||0)].F,dd=n=>String(n).padStart(2,'0');
M1.forEach(([nome,novo],i)=>entra(le('m1-'+dd(i+1),'M'+(i+1)),{id:'1-'+dd(i+1),w:0,n:i+1,nome,novo}));
for(let w=1;w<10;w++)for(let n=0;n<3;n++){const o=JSON.parse(fs.readFileSync(`dist/fases/${w}-${n}.json`))[0];entra(o.F,{id:`${w+1}-${dd(POS[w][n])}`,w,n:POS[w][n],ensaio:1,nome:o.nome,novo:NOVO[w][n]})}
entra(le('m1-21','M21'),{id:'T1-01',w:0,n:1,virada:1,nome:'Double Exposure',novo:'Floor mirrors and a Watchman crash the cinema'});
fs.writeFileSync('src/web/fases.js','// Gerado por src/build/montafases.mjs. min e minMoeda = menor número de jogadas, sem e com a moeda, provados por busca em largura. novo = a ideia que só esta fase apresenta. u = o último inimigo e a casa do holofote. ensaio = fora da campanha, sem moeda.\nexport const MUNDOS = '+JSON.stringify(MUNDOS.map(([nome,regra,como,dica])=>({nome,regra,como,dica})),null,1)+';\nexport const FASES = [\n'+fs3.map(f=>JSON.stringify(f)).join(',\n')+'\n];\n');console.log('fases',fs3.length,'falhas',ruim,'mínimos',fs3.map(f=>f.min+(f.minMoeda?'/'+f.minMoeda:'')).join(' '));
