// Gera candidatos a Enigma CK por sorteio semeado e só guarda os provados pelo mesmo resolvedor do jogo. uso: enigmas.mjs tipo segundos semente
import {inicio,mover,resolver,FEITOS,LADO} from '../web/regras.js';const [tipo,seg='40',sem='1']=process.argv.slice(2);let z=+sem*7919+13;const A=()=>((z=Math.imul(z^z>>>15,2246822519)+0x9e3779b9|0),((z^z>>>13)>>>0)/4294967296),R=n=>Math.floor(A()*n),um=l=>l[R(l.length)];
const T={
 italick:{par:[5,10],nv:[1,2],cordas:2,mi:c=>({casas:c(3),saida:c(1)[0],falsas:c(2)}),min:6,max:9},
 bong:{par:[6,11],nv:[2,3],cordas:2,pe:{R:[0,1]},mi:c=>({casas:c(3),ordem:1,erra:1}),min:7,max:10},
 oracle:{par:[4,9],nv:[4,5],pe:{u:[1,1],R:[1,2]},giros:1,passa:1,mi:()=>({feitos:['carro','susto','cristal','disco']}),min:5,max:9},
 zola:{par:[6,11],nv:[1,3],pe:{c:[1,2]},mi:c=>({casas:c(4),ordem:1,erra:1,para:1}),min:9,max:13},
 conneck:{par:[5,10],nv:[2,3],fones:1,pe:{R:[1,1]},mi:(c,x)=>({casas:[x.f[0],x.r[0],x.f[1]],ordem:1,saida:c(1)[0]}),min:8,max:12},
 kairo:{par:[5,10],nv:[2,3],trilho:1,roda:1,mi:c=>({casas:c(3),para:1,ritmo:3,saida:c(1)[0]}),min:9,max:13},
 lenda1:{par:[6,10],nv:[4,5],pe:{R:[2,3]},cordas:2,mi:c=>({casas:c(4),ordem:1,erra:1}),min:10,max:16},
 lenda2:{par:[4,8],nv:[3,4],giros:1,pe:{u:[1,1],c:[1,2]},vil:['sombra','casca'],mi:c=>({casas:c(3),ordem:1,erra:1,para:1}),min:10,max:16},
 lenda3:{par:[5,9],nv:[3,4],trilho:1,fones:1,mi:c=>({casas:c(3),para:1,ritmo:3,saida:c(1)[0]}),min:11,max:17},
 lenda4:{par:[5,9],nv:[3,4],pe:{c:[1,2],R:[1,1]},cordas:2,vil:['sombra','vigia'],mi:c=>({casas:c(4),saida:c(1)[0],falsas:c(1)}),min:11,max:17},
 lenda5:{par:[5,8],nv:[3,4],roda:1,trilho:1,pe:{R:[1,2]},vil:['sombra','casca'],mi:c=>({casas:c(5),ordem:1,saida:c(1)[0]}),min:13,max:20},
 jj:{par:[3,8],nv:[4,4],trilho:1,pe:{A:[1,2],u:[1,1],R:[1,2]},vil:['sombra','casca','cuco'],mi:()=>({feitos:['trem','armario','carro','cristal']}),min:8,max:13,tipos:3},
}[tipo];const fim=Date.now()+seg*1e3;let tent=0;const ach=[];
while(Date.now()<fim){tent++;const g=Array(36).fill('.'),L=[...g.keys()];for(let i=35;i>0;i--){const j=R(i+1);[L[i],L[j]]=[L[j],L[i]]}const x={},c=n=>L.splice(0,n),ent=([a,b])=>a+R(b-a+1);const F={w:0};
 if(T.giros){const a=um([0,1,2,3,4].flatMap(y=>[0,1,2,3,4].map(x=>y*6+x)));F.giros=[a];x.g=[a,a+1,a+6,a+7];for(const q of x.g)L.splice(L.indexOf(q),1);L.push(...x.g.filter(()=>A()<.5))}
 if(T.trilho){const h=A()<.5,k=1+R(4);for(let i=0;i<6;i++){const q=h?k*6+i:i*6+k;g[q]='T';x.t=(x.t||[]).concat(q)}for(const q of x.t)L.splice(L.indexOf(q),1);}
 if(T.roda){F.roda=c(2)}if(T.fones){x.f=c(2);for(const q of x.f)g[q]='3'}for(const k in T.pe||{}){const l=c(ent(T.pe[k]));if(k==='R')x.r=l;for(const q of l)g[q]=k}if(T.cordas)for(const q of c(R(T.cordas+1)))g[q]=um(['L','U','N','Z']);
 const pe=c(ent(T.par));for(const q of pe)g[q]='#';const h=c(1)[0];g[h]='@';F.mi=T.mi(c,x);const v=[...L.slice(0,ent(T.nv))];if(v.some(q=>g[q]!=='.'&&g[q]!=='T')||x.t&&v.some(q=>x.t.includes(q)))continue;F.v=v.map((q,i)=>[i&&T.vil?um(T.vil):'sombra',q]).map(a=>a[0]==='vigia'||a[0]==='cuco'?[...a,R(4)]:a);if(T.tipos&&new Set(F.v.map(a=>a[0])).size<T.tipos)continue;if(T.passa)F.passa=1;F.mapa=[0,1,2,3,4,5].map(i=>g.slice(i*6,i*6+6).join(''));
 // prova: existe, tamanho bom, tudo que o tema pede aparece na solução, e a missão é mesmo o problema
 const s0=inicio(F),sol=resolver(F,s0,26000);if(!sol||sol.length<T.min||sol.length>T.max)continue;const um2=s=>{let st=s0;const E=[];for(const d of s){st=mover(F,st,d);E.push(...st.ev)}return E},E=um2(sol);
 if(T.giros&&!T.passa&&!E.some(e=>e.t==='levaV'||e.t==='leva'))continue;if(T.pe?.R&&!E.some(e=>e.t==='cristal'))continue;if(T.fones&&!E.some(e=>e.t==='atende'))continue;if(T.trilho&&!E.some(e=>e.t==='cai'&&e.como==='trem'))continue;if(T.roda&&!E.some(e=>e.t==='cabine'&&(e.h||e.ks.length)))continue;if(T.pe?.u&&!E.some(e=>e.t==='carro'&&e.k!==undefined))continue;if(T.pe?.c&&!E.some(e=>e.t==='cipo'))continue;
 const se=F.mi;let sem=0;if(!se.feitos){const G={...F};delete G.mi;sem=resolver(G,inicio(G),26000)?.length||0;if(!sem||sem>sol.length-2)continue}
 // errar tem de ser possível: selo fora de ordem, sinal fora de hora ou placa errada aparecem em jogadas comuns
 let erros=0;{const vis=new Set(),q=[s0];for(let i=0;i<q.length&&i<700;i++)for(let d=0;d<4;d++){const n=mover(F,q[i],d);if(!n)continue;if(n.fim==='via'||n.ev.some(e=>e.t==='quebrou'||e.t==='apagado'))erros++;if(n.fim)continue;const k=n.p+n.m+n.mi+n.v.map(e=>e.p*(e.h>0)).join();if(!vis.has(k)){vis.add(k);q.push(n)}}}if(!se.feitos&&erros<12)continue;
 // rotas curtas vencedoras: menos é melhor
 let n=0;const vai=(s,k)=>{if(n>40)return;for(let d=0;d<4;d++){const q=mover(F,s,d);if(!q)continue;if(q.fim==='venceu')n++;else if(!q.fim&&k+1<sol.length){const h=sol.length>9?null:resolver(F,q,4000);if(sol.length>9?0:h&&h.length<=sol.length-k-1)vai(q,k+1)}}};if(sol.length<=9)vai(s0,0);
 const pont=sol.length*3-(n||6)+(sol.length-sem)-pe.length*.3;ach.push([pont,sol.length,n,sem,F,sol,erros]);ach.sort((a,b)=>b[0]-a[0]);ach.length=Math.min(ach.length,3)}
console.log('##',tipo,'tentativas',tent,'achados',ach.length);for(const [p,l,n,sem,F,sol,erros] of ach)console.log(JSON.stringify({p:+p.toFixed(1),min:l,rotas:n,sem,erros,...F,sol:sol.map(d=>'LUDR'[d]).join('')}));
