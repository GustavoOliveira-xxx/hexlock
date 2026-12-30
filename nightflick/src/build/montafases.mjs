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
const fs3=[];let ruim=0;for(let w=0;w<10;w++)for(let n=0;n<3;n++){const o=JSON.parse(fs.readFileSync(`dist/fases/${w}-${n}.json`))[+(process.env['E'+w+n]||0)],F=o.F,s0=inicio(F),h=resolver(F,s0,200000);let s=s0;for(const d of h||[])s=mover(F,s,d);if(!h||s.fim!=='venceu'){ruim++;console.log('FALHA',w,n)}fs3.push({w,nome:o.nome,novo:NOVO[w][n],mapa:F.mapa,v:F.v,...(F.u?{u:F.u}:{}),...(F.giros?{giros:F.giros}:{}),...(F.calmo?{calmo:1}:{}),min:h?.length})}
fs.writeFileSync('src/web/fases.js','// Gerado por src/build/montafases.mjs a partir da busca de gerar.mjs. min = menor número de jogadas, provado por busca em largura. novo = a ideia que só esta fase apresenta. u = o último inimigo e a casa do holofote.\nexport const MUNDOS = '+JSON.stringify(MUNDOS.map(([nome,regra,como,dica])=>({nome,regra,como,dica})),null,1)+';\nexport const FASES = [\n'+fs3.map(f=>JSON.stringify(f)).join(',\n')+'\n];\n');console.log('fases',fs3.length,'falhas',ruim,'mínimos',fs3.map(f=>f.min).join(' '));
