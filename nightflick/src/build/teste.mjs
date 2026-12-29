// Teste da página montada em três larguras, todas as abas. uso: teste.mjs prefixo desk|meio|fone
import {open,base,srv} from './shot.mjs';const [pre='t',n='desk']=process.argv.slice(2),R=process.env.R||'revisao',erros=[];
const [w,h,o]={desk:[1280,800,{}],meio:[720,800,{}],fone:[390,844,{isMobile:true,hasTouch:true}]}[n];const {b}=await open();const c=await b.newContext({viewport:{width:w,height:h},...o});const p=await c.newPage();
p.on('pageerror',e=>erros.push(String(e).slice(0,300)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|fonts/.test(m.text()))erros.push(m.text().slice(0,300))});p.on('response',r=>{if(r.status()>=400)erros.push(r.status()+' '+r.url())});await p.route(/fonts\.g/,r=>r.abort());
await p.goto(base+'dist/site/index.html');await p.waitForFunction(()=>document.documentElement.dataset.pronto,null,{timeout:60000});await p.evaluate(()=>{NF.dens=1});
const f=async(x,o={})=>{await p.waitForTimeout(o.t??700);await p.screenshot({path:`${R}/${pre}-${n}-${x}.jpg`,type:'jpeg',quality:85,timeout:30000,fullPage:!!o.full});const s=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,[...document.querySelectorAll('button,select,input')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43&&e.type!=='range').map(e=>e.id)]);if(s[0]>s[1])erros.push(x+' rolagem lateral '+s[0]);if(s[2].length)erros.push(x+' alvo pequeno '+s[2])};
const aba=v=>p.click('#aba-'+v);
try{await f('skins');await p.click('#estado-power');await p.click('#foco-rosto');
 await aba('finais');await p.waitForFunction(()=>NF.palco.estado==='fin',null,{timeout:30000});await p.evaluate(()=>{NF.palco.ir(NF.palco.golpe+1.6);NF.palco.v.d=NaN});await f('finais',{t:300});
 if(n==='fone'){await p.click('#depoisSkin')}else await p.click('#skin-vintage');await p.selectOption('#alvo','riso');await p.waitForFunction(()=>NF.palco.inimigo.nome==='riso'&&NF.palco.estado==='fin',null,{timeout:30000});await p.evaluate(()=>{NF.palco.ir(NF.palco.golpe+1.6);NF.palco.v.d=NaN});await f('finais2',{t:300});
 await aba('inimigos');await p.click('#vil-realejo');await p.waitForFunction(()=>NF.vitrine.e?.nome==='realejo',null,{timeout:30000});await p.click('#vil-estado-power');await f('inimigos');
 await aba('cenarios');await p.click('#mundo-parque');await p.waitForFunction(()=>NF.jogo.cen?.w===3&&NF.jogo.modo!=='vazio',null,{timeout:40000});await f('cenarios',{t:2500});await p.click('#jogaMundo');await p.waitForFunction(()=>NF.vista==='jogar'&&NF.jogo.modo==='livre',null,{timeout:40000});await f('jogar');
 await p.click('#ajuda');const d=await p.evaluate(()=>document.getElementById('placar').textContent);if(!/Deslize para/.test(d))erros.push('dica: '+d);await p.click('#ir-'+/(cima|baixo|esquerda|direita)/.exec(d)[1]);await p.waitForFunction(()=>NF.jogo.st.n===1&&NF.jogo.modo==='livre',null,{timeout:30000});await p.click('#volta');if(await p.evaluate(()=>NF.jogo.st.n))erros.push('desfazer');
 await aba('plano');await f('plano',{full:1});await p.click('#fita-gruta');await p.waitForFunction(()=>NF.vista==='cenarios'&&NF.jogo.cen?.w===5&&NF.jogo.modo!=='vazio',null,{timeout:40000});await f('gruta');
 await aba('skins');await p.waitForFunction(()=>NF.palco.s.scene.parent===NF.palco.h);await f('volta');
}catch(e){erros.push(String(e).slice(0,400))}
console.log(n,erros.length?[...new Set(erros)].join('\n'):'sem erros');await b.close();srv.close();process.exit(0);
