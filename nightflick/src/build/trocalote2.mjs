// Gera docs/TROCA-LOTE2.md: as 12 trocas do lote 2 e a secreta JJ, com origem, missão, medidas por estado e limites. uso: trocalote2.mjs
import fs from 'fs';import {CATALOGO,GACHA} from '../web/colecao.js';import {SECRETAS,ENIGMAS,PRATICA_CERTA} from '../web/secretas.js';import {CORRIDAS} from '../web/corridas.js';import {FINAIS} from '../web/finais.js';import {CENAS} from '../web/cenas.js';import {ATOS} from '../web/atos.js';
const J=f=>JSON.parse(fs.readFileSync(f)),D=J('dist/site/dados.json'),V=J('docs/varredura-animacoes.json'),A=J('docs/auditoria-maos.json'),P=J('docs/medidas-lote2.json');
const T=[[8,'Cyber Pharaoh'],[10,'Abyssal'],[13,'Pearl'],[14,'Tsunami'],[23,'Singularity'],[24,'Comet'],[25,'Basalt'],[26,'Cobalt'],[30,'Teatime'],[33,'Drought'],[35,'Tuner'],[38,'Maestro']],X=[...T.map(x=>x[0]),100],E=['idle','enter','power','prank','win','brake','fin'];
const d=i=>D.find(x=>x.id===i),c=i=>CATALOGO.find(x=>x.id===i),v=i=>V.find(x=>x.id===i),or=i=>{const x=c(i);return x.fase?`Campanha ${x.fase}`:'MorphPop'},tem=f=>fs.existsSync(f)?'sim':'NÃO',nn=i=>String(i).padStart(2,'0'),JJ=SECRETAS.find(s=>s.skin===100),B=SECRETAS.at(-1),F=ENIGMAS[JJ.enigma.fases[0]];
if(D.length!==101||CATALOGO.length!==92||SECRETAS.length!==9||GACHA.length!==71||A.length!==101)throw Error('contagem mudou');
fs.writeFileSync('docs/TROCA-LOTE2.md',`# Lote 2: doze trocas e a secreta JJ

Gerado por \`node src/build/trocalote2.mjs\`.

| Contagem | Antes | Agora |
|---|---:|---:|
| Regulares | 92 | ${CATALOGO.length} |
| Na MorphPop | 71 | ${GACHA.length} |
| Secret CK | 8 | ${SECRETAS.length} |
| Total | 100 | ${D.length} |

Cada troca ficou no mesmo ID, na mesma coleção e com a mesma forma de obtenção. O jogo não tem raridade por skin: o que cada ID tinha de coleção, marco de campanha ou lugar na MorphPop foi mantido. Quem já tinha ou usava a antiga abre o jogo com a nova, sem custo.

| ID | Saiu | Entrou | Coleção | Obtenção | Situação |
|---|---|---|---|---|---|
${T.map(([i,a])=>`| ${i} | ${a} | ${d(i).nome} | ${d(i).colecao} | ${or(i)} | integrada, aguarda aprovação |`).join('\n')}
| 100 | nenhuma | JJ | Secret CK | missão ${JJ.missao.nome??'Practice Makes Master'} | integrada, aguarda aprovação |

Imagens em \`trocas/\`: \`lote2-referencias-1\` a \`3\` (referência, frente, perfil, costas e rosto), \`lote2-quatro-direcoes\` (câmera real do tabuleiro), \`lote2-corridas\`, \`lote2-golpes\`, \`lote2-final-cut-1\` e \`2\`, \`lote2-energy-keeper\` (transformação) e \`lote2-jj-missao\`.

## O que é próprio de cada uma

| Skin | Corrida | Golpe no tabuleiro | Final Cut |
|---|---|---|---|
${X.map(i=>`| ${d(i).nome} | ${CORRIDAS[i].n}${CORRIDAS[i].x?': '+CORRIDAS[i].x:''} | ${FINAIS[i].n}${FINAIS[i].corpo?' (corpo e poderes próprios)':''} | ${CENAS[i].n} |`).join('\n')}

Energy Keeper é uma skin só: a armadura e a forma de fogo estão no mesmo arquivo e no mesmo ID. A forma de fogo sai pela gola na entrada, no poder, na vitória e no golpe, e volta.

## JJ

- ID 100, \`${JJ.id}\`, fora da MorphPop e fora da conta das 92.
- Pista no Mundo ${JJ.pista.mundo}, depois da fase ${JJ.pista.depoisDe}.
- Cinco mecanismos diferentes usados para derrotar vilões e três tipos de vilão. Cinco mecanismos já aparecem nas soluções dos mundos 1 a 4: cristal, trem, armário, planta e carro. O quinto sai na 4-09 e o terceiro tipo na 3-03, antes da pista, sem repetir fase.
- O caderno guarda conjuntos, não somas: repetir fase, recarregar ou rever animação não conta de novo. Jogada desfeita não conta.
- Save antigo não guardava mecanismos. O jogo aceita como prova só as fases que não têm saída sem aquele mecanismo (${Object.entries(PRATICA_CERTA).map(([a,b])=>a+' '+b).join(', ')}), conferidas por busca completa. O que faltar se completa vencendo de novo uma fase com trem, armário, planta ou carro.
- Enigma ${F.id}, ${F.nome}: ${F.min} jogadas no mínimo, quatro máquinas, provado pelo validador do jogo. Nenhuma regra nova.
- Sem moeda extra, sem tempo, sem sorteio.

## Baron CK

- Agora pede as outras ${B.missao.pedidos.find(p=>p.t==='secretas').n} secretas. O resto da missão é igual.
- Quem já tinha o Baron continua com ele, equipado, e não precisa repetir enigma. JJ entra fechada e pode ser ganha depois.
- Quem estava no meio mantém pista, tabuleiros resolvidos, células e moedas. Ao ganhar a JJ, o Baron sai junto se o resto estiver pronto.

## Conferência por estado

Número: distância de movimento até a skin mais parecida do catálogo, medida nos ossos (zero seria cópia). Todos os estados foram também olhados em tiras de quadros.

| Skin | ${E.join(' | ')} | corrida | completo | leve | token | golpe | Final Cut |
|---|${'---|'.repeat(E.length+6)}
${X.map(i=>{const x=v(i);return `| ${d(i).nome} | ${E.map(e=>x.maisParecida?.[e]?.[1]??'?').join(' | ')} | ${ATOS[i].dash?'própria':'NÃO'} | ${tem(`dist/site/skins/${nn(i)}.glb`)} | ${tem(`dist/site/leve/${nn(i)}.glb`)} | ${tem(`dist/tokens-web/${nn(i)}.webp`)} | próprio | termina |`}).join('\n')}

## Testes executados

| Teste | Resultado |
|---|---|
${P.testes.map(x=>`| ${x[0]} | ${x[1]} |`).join('\n')}

## Desempenho, antes e agora

Mesma máquina, sem placa de vídeo. Antes: a versão entregue na revisão das 13.

| Medida | Antes | Agora |
|---|---:|---:|
${P.medidas.map(x=>`| ${x.join(' | ')} |`).join('\n')}

| ID | Triângulos na cena antes | agora | Desenhos antes | agora | Quadro antes, ms | agora, ms | Arquivo leve antes, KB | agora, KB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
${P.skins.map(x=>`| ${x.join(' | ')} |`).join('\n')}

## Defeitos achados e corrigidos neste lote

| Onde | Defeito | Correção |
|---|---|---|
| MorphPop | rostos das bolinhas desalinhados, porque a máquina lia o atlas com uma linha a menos | mesma medida de atlas em todas as telas |
| Tokens 8, 10, 30, 78 | pedaços do corpo com canto quadrado fora do medalhão | só a cabeça passa da borda |
| JJ | Final Cut travava por uma função não importada | corrigido e reexecutado |
| Energy Keeper, Ruby Gladiator, JJ | pose de base parecida demais com a de outras | poses refeitas |
| Rock Bro, Genius in a Robot | postura de corrida parecida demais com a de outras | posturas refeitas |
| Dez Final Cuts novos | herói cortado na borda em celular em pé | câmera reenquadrada |
| Shy Ghost | fotos da cena final não cabiam e não se entendiam | redesenhadas |

## Limites

- Nada foi testado em iPhone de verdade. Os tempos são de computador sem placa de vídeo.
- As personagens seguem o tamanho e o traço da casa, por decisão do dono do jogo, e não a diferença de estatura pedida no pacote.
- Os mundos 5 a 10 ainda não têm fases jogáveis. Master Plan Z (10-12), Ruby Gladiator (9-06) e o Baron (campanha inteira) foram testados pelo sistema de progresso, não jogando até lá.
- A aprovação artística é do dono do jogo.
`);console.log('TROCA-LOTE2 ok');
