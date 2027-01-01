// Resumo do polimento de 01/01/2027, uma linha por skin: o que estava errado, o que mudou, o que foi visto e o que ainda limita. uso: resumo94.mjs
import fs from 'fs';import {NOTAS} from './polimento.mjs';import {CENAS} from '../web/cenas.js';import {FINAIS} from '../web/finais.js';import {CORRIDAS} from '../web/corridas.js';
const D=JSON.parse(fs.readFileSync('dist/site/dados.json')),V=JSON.parse(fs.readFileSync('docs/varredura-animacoes.json'));if(D.length!==94)throw Error('catálogo incompleto');
// malha com boca própria presa ao osso da boca, e capas de tecido com ossos de mola
const BOCA=[0,1,2,3,4,6,8,9,10,12,13,14,15,16,18,19,20,21,22,24,25,26,27,28,29,30,31,32,33,35,36,37,38,39,40,41,42,43,44,45,46,47,50,52,53,54,55,56,57,58,59,60,61,63,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,82,85,86,88,90],CAPA=[16,28,44,49,56,63,75,81,87,88],FORRO=[16,28,44,56,63,81];
const PROPRIO={0:['Na cena final em tela cheia a boca se separava do rosto: o contorno laranja afundava na cabeça e os dentes saltavam quando ela abria.','A boca agora desliza sobre a superfície medida da cabeça e para antes de descolar. Cena repetida no celular (fase 1-1) e no computador (fase 1-2), com volta ao tabuleiro.'],
37:['No poder e na vitória a lua cheia passava na frente e tampava o rosto.','A lua nasce atrás da cabeça, como um halo, e volta para a mão pelo lado.'],
86:['Íris castanha, e o pedido é azul.','Íris azul em todos os estados e telas. Rosto, cabelo e barba não mudaram. A armadura viva foi revista em entrada, parada, freada e travessura, e segue contínua.'],
87:['Máscara, capuz e capa com pouca leitura, parada genérica e parecida com a do Kairo.','Máscara facetada e capuz refeitos, capa com forro verde e física corrigida, brilho contido. Parada nova, em que ela consulta o orbe e bate o cajado no chão, e corrida nova com o cajado plantando a cada duas passadas.'],
88:['A capa vermelha se amassava e mostrava o avesso.','Capa refeita em faces únicas, com peso, caimento e colisão nas pernas. Vista de costas, na cena final e nas quatro direções.'],
89:['Andar genérico, sem peso de máquina.','Trote pesado refeito pelo vídeo de referência, Heavy Firmware: passada longa que paira no ar, calcanhar esticado à frente, tronco reto e antebraços na altura da cintura. A freada planta os dois pés bem abertos. Os dois rostos seguem voltados para a frente.'],
90:['Cabelo diferente do logotipo e corrida estranha.','Cabelo refeito a partir do logotipo. A corrida virou levitação, Office Hours, escolhida depois de comparada com uma versão no chão. É só visual e não muda a regra.'],
93:['A corrida não lembrava um ninja.','Corrida nova, Gilded Shinobi: corpo baixo, passo curto, sabre firme atrás e rastro dourado e violeta.']};
const CENA={2:'a estrela',10:'o corte fechado',14:'o corte baixo',18:'o bule',32:'o cogumelo',38:'o inimigo',69:'a serpente',78:'o pote'};
const LIMITE={87:'Em um instante do poder a ponta da bota aparece ao lado da capa.',63:'A capa junta por um instante no giro do poder.',93:'O caminho até o Baron depende das 200 fases, e 49 existem. Testado com save completo.'};
const linhas=D.map(d=>{const i=d.id,ruim=[],fez=[];if(PROPRIO[i]){ruim.push(PROPRIO[i][0]);fez.push(PROPRIO[i][1])}
 if(CENA[i]){ruim.push(i===10||i===14?`No encerramento da cena final ${CENA[i]} cortava o herói.`:`No encerramento da cena final ${CENA[i]} tampava o herói.`);fez.push('Câmera do encerramento refeita, com o herói inteiro à vista.')}
 if(FORRO.includes(i)){ruim.push('O forro da capa aparecia através do pano.');fez.push('Pano e forro refeitos em faces únicas.')}
 const g=[];if(i&&BOCA.includes(i))g.push('boca presa à superfície do rosto');if(CAPA.includes(i)&&![87,88].includes(i))g.push('capa com peso e colisão nas pernas');if(g.length)fez.push('Recebeu o ajuste geral: '+g.join(' e ')+'.');
 return `| ${i} | ${d.nome} | ${ruim.join(' ')||'Nenhum defeito próprio visto.'} | ${fez.join(' ')||'Nada a corrigir.'} | ${CORRIDAS[i].n}; ${FINAIS[i].n}; ${CENAS[i].n} | ${[NOTAS[i],LIMITE[i]].filter(Boolean).join(' ')||'Nenhum.'} |`});
fs.writeFileSync('docs/RESUMO-POLIMENTO-94.md',`# Resumo do polimento, 94 skins

Gerado por \`node src/build/resumo94.mjs\`. Rodada de 01/01/2027, pedida no prompt de polimento da Secret CK e das animações.

## Testado em todas as 94

- **Estados:** parada, entrada, corrida, freada, poder, travessura, vitória e impacto, vistos em três quadros cada um.
- **Cena final em tela cheia:** fase 1-1 vencida na página do jogo, oito instantes da cena e a volta ao tabuleiro, todas sem erro (\`filme.mjs\`).
- **Tabuleiro:** corrida nas quatro direções com a câmera do celular (\`quatro.mjs\`), dois instantes por direção, e quatro nas secretas 87, 88, 89, 90 e 93.
- **Troca de skin:** as 94 equipadas em grupos de dez a doze seguidas na mesma página, e a fase 1-1 vencida com cada uma (\`filme.mjs\`, \`elenco.mjs\`).
- **Números:** varredura dos movimentos sem posição inválida, sem inimigo esquecido em cena e sem pé abaixo do piso (\`varre.mjs\`).

Na coluna "Clips próprios" estão, nesta ordem, a corrida, a finalização e a cena final de cada skin.

## Ajustes gerais, que corrigiram várias skins

1. **Boca presa ao rosto (${BOCA.length} skins).** A boca esticava em linha reta e descolava de cabeças redondas. Agora cada ponto desliza sobre a superfície da cabeça. Nas bocas largas, a abertura encolhe se o contorno fosse afundar ou saltar.
2. **Capas de personagens espelhados (87, 88 e 93).** A física lia o corpo invertido e amassava o tecido. Corrigida também nos demais panos dessas skins.
3. **Caimento das capas (${CAPA.length} skins).** O pano tem peso, não vira tábua na arrancada, não atravessa pernas e pés e não entra no piso.
4. **Forro das capas (${FORRO.length} skins regulares, mais Oracle e Bong).** Pano e forro têm uma face só cada um, então um não aparece mais através do outro.
5. **Encerramento das cenas finais (${Object.keys(CENA).length} skins).** O herói fica visível na pose de vitória.
6. **Arquivos.** Versões leves, animações gravadas, miniaturas e tokens refeitos com os modelos atuais.

## Skin por skin

| ID | Skin | O que estava incorreto | O que foi corrigido | Clips próprios | Limitações |
|---:|---|---|---|---|---|
${linhas.join('\n')}

## Limites desta rodada

- Tudo foi visto em quadros parados, em sequência, num navegador sem placa de vídeo. Nada foi testado em iPhone.
- O vídeo do andar do Zola mostra cerca de um segundo de corrida, sempre de três quartos; as vistas de costas e de frente são interpretação.
- Não há som no jogo.
- A aprovação artística final é do Gustavo.
`);console.log('linhas',linhas.length);
