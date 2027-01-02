// Saves antigos no catálogo novo. Os saves são gerados pelo código anterior à troca das 26 (git) e abertos pelo atual. uso: saves.mjs pasta-do-codigo-antigo/src/web
import path from 'path';import {pathToFileURL} from 'url';const P=process.argv[2];if(!P){console.log('falta a pasta do código antigo, por exemplo: git archive <commit>^ nightflick/src/web | tar x -C pasta');process.exit(2)}
const de=f=>import(pathToFileURL(path.resolve(P,f)));const A=await de('progresso.js'),AC=await de('colecao.js'),AS=await de('secretas.js');
import {Progresso,memoria} from '../web/progresso.js';import {CATALOGO,GACHA,TOTAL} from '../web/colecao.js';import {SECRETAS,ENIGMAS,ENERGIA} from '../web/secretas.js';
const dado=s=>n=>{s=(s*48271)%2147483647;return Math.floor((s-1)/2147483646*n)};let mal=0;const ok=(n,v,x='')=>{if(!v)mal++;console.log(v?'ok    ':'FALHA ',n,v?'':x)};
const ord=a=>[...a].sort((x,y)=>x-y).join(),igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b),TODAS=[...AC.PRINCIPAIS,...AC.VIRADAS],N0=AC.CATALOGO.length,NOVAS=CATALOGO.filter(c=>!AC.CATALOGO.some(x=>x.id===c.id)).map(c=>c.id);
ok(`antes ${AC.CATALOGO.length} regulares, agora ${TOTAL}; secretas seguem nos IDs 86 a 93`,(N0===86||N0===92)&&NOVAS.length===92-N0&&TOTAL===92&&SECRETAS.map(s=>s.skin).join()==='86,87,88,89,90,91,92,93');
ok(`as ${N0} antigas mantêm ID e origem`,AC.CATALOGO.every(c=>{const d=CATALOGO.find(x=>x.id===c.id);return d&&d.origem===c.origem&&d.fase===c.fase}));
const cen={
 'limpo':()=>{},
 'parcial, 30 fases com moeda':p=>p.lote(TODAS.slice(0,30)),
 'parcial com saldo guardado':p=>TODAS.slice(0,25).forEach((f,i)=>p.concluir(f,{moeda:i%3>0,estrelas:1+i%3})),
 'coleção antiga completa, 200 fases':p=>p.lote(TODAS),
 'com secretas e Baron':p=>{p.lote(TODAS);for(const f in AS.ENERGIA)p.concluir(f,{energia:true});for(const s of AS.SECRETAS){p.achar(s.id);for(const f of s.enigma.fases)p.decifrar(s.id,AS.ENIGMAS[f].id)}p.equipar(93)},
};
for(const [nome,f] of Object.entries(cen)){const m={},v=new A.Progresso(memoria(m),dado(7));f(v);const d0=JSON.parse(JSON.stringify(new A.Progresso(memoria(m)).d)),s0=v.saldo,b0=JSON.stringify(m);
 const n=new Progresso(memoria(m),dado(9));
 ok(`${nome}: ${v.total}/${N0} vira ${n.total}/${TOTAL}, saldo ${n.saldo}`,n.total===v.total&&n.saldo===s0&&ord(n.d.skins)===ord(d0.skins),[n.total,n.saldo]);
 ok(`${nome}: fases, moedas, equipada e aberturas iguais`,igual(n.d.fases,d0.fases)&&ord(n.d.moedas.map(x=>TODAS.indexOf(x)))===ord(d0.moedas.map(x=>TODAS.indexOf(x)))&&n.equipada===d0.equipada&&igual(n.d.aberturas,d0.aberturas));
 ok(`${nome}: secretas iguais`,igual(n.d.secretas,d0.secretas)&&igual(n.d.energia,d0.energia)&&n.secretasTotal===v.secretasTotal);
 const d1=JSON.stringify(n.d),n2=new Progresso(memoria(m)),n3=new Progresso(memoria(m));ok(`${nome}: abrir de novo dá o mesmo resultado e não reescreve o save`,JSON.stringify(n2.d)===d1&&JSON.stringify(n3.d)===d1&&JSON.stringify(m)===b0);
 if(nome.startsWith('coleção')||nome.startsWith('com secretas')){ok(`${nome}: faltam só as ${NOVAS.length} novas`,ord(n.faltam)===NOVAS.join()&&n.podeAbrir()===NOVAS.length>0&&!NOVAS.some(i=>n.tem(i)));const g=[];while(n.podeAbrir())g.push(n.abrir().skin);ok(`${nome}: ${NOVAS.length*2} moedas completam ${n.total}/${TOTAL}, sobram ${n.saldo}`,ord(g)===NOVAS.join()&&n.total===TOTAL&&n.saldo===s0-NOVAS.length*2&&new Progresso(memoria(m)).total===TOTAL);ok(`${nome}: equipa a 99 e reabre com ela`,n.equipar(99)&&new Progresso(memoria(m)).equipada===99)}
}
// troca no mesmo ID: quem tinha ou usava a antiga abre com a nova
{const T13=[1,2,7,17,18,42,51,53,55,63,66,70,77],bons=T13.filter(i=>{const m={},v=new A.Progresso(memoria(m),dado(7));v.lote(TODAS);if(!v.equipar(i))return false;const n=new Progresso(memoria(m));return n.tem(i)&&n.equipada===i});ok(`as 13 trocadas: antiga equipada abre com a nova equipada (${bons.length} de 13)`,bons.length===13)}
// queda no meio da obtenção: o save antigo tem uma abertura feita e não vista
{const m={},v=new A.Progresso(memoria(m),dado(3));v.concluir('1-01',{moeda:true});v.concluir('1-02',{moeda:true});const a=v.abrir();const n=new Progresso(memoria(m));ok('fechou na revelação: a mesma skin volta pendente, sem gastar de novo',n.pendente?.skin===a.skin&&n.tem(a.skin)&&n.saldo===0);n.viu(a.n);ok('vista uma vez, não volta',new Progresso(memoria(m)).pendente===null)}
{const m={},p=new Progresso(memoria(m),()=>GACHA.length-1);p.concluir('1-01',{moeda:true});p.concluir('1-02',{moeda:true});const r=p.abrir(0),q=new Progresso(memoria(m),()=>0);ok('skin nova (99) sorteada e jogo fechado: é a 99 que volta',r.skin===99&&q.pendente?.skin===99&&q.abrir(0).skin===99&&q.saldo===0)}
// voltar para a versão antiga não perde a nova
{const m={},p=new Progresso(memoria(m));p.lote(TODAS);p.equipar(97);const v=new A.Progresso(memoria(m));v.concluir('1-01',{moeda:true,estrelas:3});const n=new Progresso(memoria(m));ok('passar pela versão antiga e voltar mantém as 92',n.total===92)}
// Baron: contrato igual
{const a=AS.SECRETAS.at(-1),b=SECRETAS.at(-1);ok('missão do Baron idêntica',igual(a.missao,b.missao)&&igual(a.enigma,b.enigma)&&igual(a.pista,b.pista))}
console.log(mal?mal+' falhas':'sem falhas');process.exit(mal?1:0)
