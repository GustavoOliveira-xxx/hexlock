// Gera docs/TROCA-26.md: as 20 trocas, as 6 inclusões, Comet e Aurora, com origem, situação e medidas por estado. uso: troca.mjs
import fs from 'fs';import {CATALOGO} from '../web/colecao.js';import {MUNDOS} from '../web/regras.js';import {CORRIDAS} from '../web/corridas.js';import {FINAIS} from '../web/finais.js';import {CENAS} from '../web/cenas.js';import {SECRETAS} from '../web/secretas.js';
const J=f=>JSON.parse(fs.readFileSync(f)),D=J('dist/site/dados.json'),V=J('docs/varredura-animacoes.json'),A=J('docs/auditoria-maos.json'),M=J('dist/manifesto.json'),velhas={9:'Arcade',11:'Kraken',12:'Corsair',13:'Coral',19:'Tempest',20:'Eclipse',21:'Solaris',27:'Clockwork',29:'Divinity',30:'Poppy',31:'Carnivora',32:'Mycelium',36:'Disco',39:'Squeezebox',45:'Inkborn',54:'Scarab',65:'Lionheart',69:'Serpent',82:'Reverb',83:'Blossom'},novas=[94,95,96,97,98,99];
const q=i=>CATALOGO.find(c=>c.id===i),d=i=>D.find(x=>x.id===i),v=i=>V.find(x=>x.id===i),a=i=>A.find(x=>x.id===i),or=i=>{const c=q(i);return c.origem==='CAMPAIGN'?`Campanha, ${MUNDOS[c.mundo-1].nome}, ${c.fase}`:'MorphPop, 2 moedas'};
const conta=o=>CATALOGO.filter(c=>c.origem===o).length,reg=CATALOGO.length,sec=SECRETAS.length;if(reg+sec!==D.length||new Set(D.map(x=>x.id)).size!==D.length)throw Error('contagem');
const todas=[...Object.keys(velhas).map(Number),24,73,...novas].sort((x,y)=>x-y),ES=['idle','enter','power','prank','win','brake','fin'];
const lin=(i,t)=>`| ${i} | ${t} | **${d(i).nome}** | ${d(i).colecao} | ${or(i)} | No jogo, testada. Falta a sua aprovação |`;
const qa=i=>{const x=v(i),y=a(i),m=M.find(z=>z.id===i);return `| ${i} | ${d(i).nome} | ${ES.map(e=>y.tr[e][0].toFixed(3)).join(' | ')} | ${x.invalidos} | ${x.itemNoCorpo||0} | ${Math.max(y.corpo.L[0],y.corpo.R[0])} | ${m.triangulos} |`};
const nomes=i=>`| ${i} | ${d(i).nome} | ${CORRIDAS[i].n} | ${FINAIS[i].n} | ${CENAS[i].n} |`;
fs.writeFileSync('docs/TROCA-26.md',`# Troca de 26 skins, Comet e Aurora

Gerado por \`node src/build/troca.mjs\` a partir do catálogo que o jogo usa e das medições.

**Contagem:** ${reg} regulares (${conta('DEFAULT')} inicial, ${conta('CAMPAIGN')} da campanha, ${conta('GACHA')} da MorphPop) e ${sec} secretas: **${D.length}**. Antes eram 86 e 8, total 94. As secretas continuam nos IDs 86 a 93; as seis novas ocupam 94 a 99. Regular ou secreta é decidido pelo registro, nunca pelo número do ID.

## Vinte trocas, com o mesmo ID, origem e posse

| ID | Saiu | Entrou | Coleção | Origem | Situação |
|---:|---|---|---|---|---|
${Object.entries(velhas).map(([i,n])=>lin(+i,n)).join('\n')}

## Seis inclusões

| ID | Tipo | Skin | Coleção | Origem | Situação |
|---:|---|---|---|---|---|
${novas.map(i=>lin(i,'Nova')).join('\n')}

## Mantidas

| ID | Tipo | Skin | Coleção | Origem | Situação |
|---:|---|---|---|---|---|
${lin(24,'Polida, mesma personagem')}
${lin(73,'Remodelada, mesma identidade')}

## Imagens

- \`fichas/troca-28.jpg\`: arte aprovada ao lado do modelo que está no jogo.
- \`fichas/vesper-eclipse.jpg\`: corrida do Eclipse e da Vesper na câmera do celular, quatro direções, e na freada.
- \`fichas/detalhes-*.jpg\` (cinco vistas) e \`fichas/estados-*.jpg\` (nove estados), das 100.

## Movimentos próprios

| ID | Skin | Corrida | Finalização | Cena final |
|---:|---|---|---|---|
${todas.map(nomes).join('\n')}

**Vesper:** a função da corrida é a mesma do Eclipse, comparada caractere a caractere, com o mesmo rastro e a mesma altura de voo. Mudam o modelo, a cor da aura e a pose da freada, que agora termina com o dedo de silêncio.

## Matriz por skin e estado

O número de cada estado é a maior mudança brusca de velocidade da mão de um quadro para o outro, a 60 quadros por segundo, em unidades (um boneco mede perto de 2,5). Serve para achar trancos: os valores mais altos, perto de 0,15, são pousos e saques de item na entrada. Mão no corpo abaixo de 0,08 não aparece; nas que passam, a imagem foi olhada. Corrida, impacto e cena final foram conferidos por imagem e pelos testes de jogo.

| ID | Skin | Idle | Entrada | Poder | Travessura | Vitória | Freada | Finalização | Inválidos | Item no corpo | Mão no corpo | Triângulos |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
${todas.map(qa).join('\n')}

## Testes desta rodada

| Comando | O que prova | Resultado |
|---|---|---|
| \`varre.mjs\`, \`audita.mjs\`, \`clipcheck.mjs\` | Sete estados das 100: valores, pés, mãos, item, partitura própria | 0 inválidos, 0 falhas, nenhum item no corpo acima de 0,06 |
| \`check.mjs\` | Arquivos de modelo abrem e têm esqueleto | 100 de 100 |
| \`elenco.mjs\` | Cada skin escolhida, equipada e vencendo a 1-01 na página real | 100 de 100 |
| \`cenas.mjs\`, \`finais.mjs\` | Cena final e finalização até o fim | 100 de 100 |
| \`trocas.mjs\` | Três voltas trocando de skin e cortando movimentos no meio | Memória igual nas três voltas, sem 404, sem erro |
| \`fases.mjs\`, \`joga.mjs\` | Solução normal e com moeda nas 67 fases prontas, e derrotas | 67 de 67 |
| \`acaso.mjs\` | Jogo ao acaso: jogada ruim, desfazer, reiniciar, relógio irregular | 67 tabuleiros sem erro nem trava |
| \`progresso.mjs\` | Economia simulada até esgotar | 81 de 92 ao fim da campanha, 92 com 142 moedas, sobram 58 |
| \`saves.mjs\` | Saves feitos pelo código antigo abertos no novo | Posse, moedas e fases mantidas; 86 de 86 vira 86 de 92; abrir de novo não muda nada |
| \`secretas.mjs\`, \`fluxosec.mjs\` | Missões, busca e revelação das oito secretas | Sem falhas |
| \`fluxo.mjs\` | Interface: coleção, MorphPop, saldo curto, toque duplo, recarregar no meio | Sem falhas |
| \`teste.mjs\`, \`teste2.mjs\`, \`fichas.mjs\` | Telas em computador, tablet e celular (360x640, 390x844, 1280x800) | Sem erros nem cortes |

## Problemas achados, corrigidos e testados de novo

| Skin | Problema | Correção |
|---|---|---|
| Comet | Mão e estrela encostavam no tronco na freada e na espera | Poses afastadas |
| Pangolin | Rolava quicando, fora do eixo | Eixo do rolamento na altura do corpo encolhido |
| Silk Shadow | Mão atravessava o quadril ao sacar | As lâminas saltam da fumaça para a mão |
| Koi Samurai | Mão perto demais da roupa na entrada | Pose corrigida |
| Glacier, Nimbus | A cena final acabava com um objeto na frente do herói | O herói vem para a frente no fecho |
| Brass Knight, Star Paladin | De frente, a espada parecia um canivete | Lâmina larga, em três quartos, com guarda-mão à vista |
| Interface | Testes e matriz tratavam ID acima de 85 como secreta | Consulta ao registro |
| Miniaturas | Cópia antiga voltava por cima da nova | Uma única pasta de origem |

## Desempenho

Processador por quadro na fase 1-1, sem placa de vídeo, em milissegundos: de 0,17 a 0,43 antes e de 0,13 a 0,36 agora, com variação de uma medida para outra maior que a diferença entre skins. Cena desenhada: perto de 104 mil triângulos antes e de 103 a 107 mil agora, com exceção da Frostbite, 112 mil (7% a mais, por causa do pelo). O número de desenhos por quadro é o mesmo, 22 a 24. Nenhuma passa de 10%.

## Fontes e como refazer

Modelos em \`src/novas/\`, partituras em \`src/atuacao/o.txt\`, corridas em \`src/web/corridas.js\`, finalizações e cenas em \`src/web/finais-*.js\` e \`src/web/cenas-n.js\`, origem em \`src/web/colecao.js\`.

\`\`\`bash
node src/novas/build.mjs && node src/build/leve.mjs skins && node src/build/atos.mjs && node src/build/ingles.mjs && node src/build/site.mjs
\`\`\`

## Limites

- Nada foi testado em iPhone nem em placa de vídeo real.
- Prontas para jogar: 49 das 200 fases, mais 18 da Reviravolta. A economia das 200 foi simulada, não jogada.
- As medidas de mão e item usam o volume aproximado do corpo. Por isso as imagens também foram olhadas.
- Os modelos são feitos por código, com a malha e o esqueleto do jogo. Seguem a prancha em silhueta, cores e rosto, mas não têm o nível de detalhe da pintura.
`);console.log('ok',todas.length,reg,sec,D.length)
