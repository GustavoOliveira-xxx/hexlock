// Gera docs/TROCA-13.md: a troca 13 por 13, com origem, situação e medidas por estado. uso: troca13.mjs
import fs from 'fs';import {CATALOGO} from '../web/colecao.js';import {SECRETAS} from '../web/secretas.js';import {CORRIDAS} from '../web/corridas.js';import {FINAIS} from '../web/finais.js';import {CENAS} from '../web/cenas.js';import {ATOS} from '../web/atos.js';
const J=f=>JSON.parse(fs.readFileSync(f)),D=J('dist/site/dados.json'),V=J('docs/varredura-animacoes.json'),A=J('docs/auditoria-maos.json');
const T=[[1,'Crimson'],[7,'Polygon'],[2,'Astral'],[18,'Kitsune'],[17,'Imperial Dragon'],[42,'Frost'],[51,'Anubis'],[53,'Obsidian'],[55,'Ace of Clubs'],[63,'The Count'],[70,'Blacksmith'],[77,'Frosting'],[66,'Moth']],E=['idle','enter','power','dash','prank','win','brake','fin'];
const d=i=>D.find(x=>x.id===i),c=i=>CATALOGO.find(x=>x.id===i),v=i=>V.find(x=>x.id===i),or=i=>{const x=c(i);return x.fase?`Campanha ${x.fase}`:'MorphPop'},tem=f=>fs.existsSync(f)?'sim':'NÃO',nn=i=>String(i).padStart(2,'0');
if(D.length!==100||CATALOGO.length!==92||SECRETAS.length!==8)throw Error('contagem mudou');
fs.writeFileSync('docs/TROCA-13.md',`# Troca 13 por 13

Gerado por \`node src/build/troca13.mjs\`. Contagem antes: 92 regulares + 8 secretas = 100. Contagem agora: ${CATALOGO.length} + ${SECRETAS.length} = ${D.length}.
Cada personagem nova ficou no mesmo ID, na mesma coleção e com a mesma forma de obtenção. Quem já tinha a antiga abre o jogo com a nova.

Revisão artística posterior: \`REVISAO-13.md\`.
Imagens: \`trocas/troca-13-referencias.jpg\` (modelo integrado ao lado da referência) e \`trocas/corrida-ace-bubblerob.jpg\`.

| ID | Saiu | Entrou | Coleção | Obtenção | Situação |
|---|---|---|---|---|---|
${T.map(([i,a])=>`| ${i} | ${a} | ${d(i).nome} | ${d(i).colecao} | ${or(i)} | integrada, aguarda aprovação |`).join('\n')}

## O que é próprio de cada uma

| Skin | Corrida | Golpe final | Final Cut |
|---|---|---|---|
${T.map(([i])=>`| ${d(i).nome} | ${CORRIDAS[i].n}: ${CORRIDAS[i].x??'estrela herdada do Ace of Clubs, sem mudança de movimento'} | ${FINAIS[i].n} | ${CENAS[i].n} |`).join('\n')}

## Lista de conferência por estado

Número: semelhança de movimento com a skin mais parecida do catálogo (distância medida nos ossos; zero seria cópia). "sim" em arquivos quer dizer que o arquivo existe na página montada.

| Skin | ${E.filter(e=>e!=='dash').join(' | ')} | corrida | completo | leve | token | golpe |
|---|${'---|'.repeat(E.length+4)}
${T.map(([i])=>{const x=v(i);return `| ${d(i).nome} | ${E.filter(e=>e!=='dash').map(e=>x.maisParecida?.[e]?.[1]??'?').join(' | ')} | ${ATOS[i].dash?'própria':'NÃO'} | ${tem(`dist/site/skins/${nn(i)}.glb`)} | ${tem(`dist/site/leve/${nn(i)}.glb`)} | ${tem(`dist/tokens-web/${nn(i)}.webp`)} | ${FINAIS[i].corpo?'próprio corpo':tem(`dist/site/finais/${nn(i)}.glb`)} |`}).join('\n')}

## Defeitos achados e corrigidos

| Onde | Defeito | Correção |
|---|---|---|
| Gong Knight e Star Paladin | escudo solto do braço e mão virada | alça com osso próprio, punho fechado em volta dela, conferido de costas em espera, entrada, poder e brincadeira |
| Keymaster | travava ao animar: garra com uma junta só | motor aceita dedo de uma ou duas juntas |
| Cannonball | braços e mãos para fora da bola na rolagem | braços recolhem ao enrolar e voltam na parada |
| Bubblerob | freada pousava de cabeça para baixo | freada, pernas e ritmo do Ace restaurados |
| Plan Y e Soundmaster | pose de base parecida demais com a de outras | poses refeitas |
| Plan Y, Martian Guy e Keymaster | Final Cut terminava de costas | comemoração sem reinício, termina de frente |
| Block Man Hard | inimigo flutuava no fim da cena | pousa no chão |
| Martian Guy | borda do disco voador cobria a nave | borda refeita |

## Limites

Medido em computador sem placa de vídeo. Não foi testado em iPhone de verdade.
`);console.log('TROCA-13 ok');
