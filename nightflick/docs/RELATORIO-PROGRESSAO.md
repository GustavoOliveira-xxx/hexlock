# Relatório de mudanças: progressão e coleção

## Auditoria: o que havia e o que aconteceu

| Proposta anterior | Situação |
|---|---|
| Night Shift, modo de farm | Removido |
| Quadros e fragmentos de skin | Removidos |
| Daily Show, presença diária | Removido |
| Oito skins pagas e Director's Pass | Removidos. As oito passaram para o gacha gratuito |
| Audition, skins por estrelas | Removida. Depois, as estrelas saíram do jogo inteiro |
| Skins secretas | A ideia antiga foi removida. A categoria nova, Skins Secretas CK, é outra coisa e está em `SKINS-SECRETAS.md` |
| Lançamento com 40 skins e 46 em eventos | Removido. As 86 entram juntas |
| Uma skin por mundo, na fase 12 | Virou duas por mundo, nas fases 6 e 12 |
| "+1 ticket" ao acertar o Final Cut | Removido |
| 30 fases soltas, três por mundo | Mundo 1 refeito com 12 fases. As 27 dos outros mundos viraram ensaios, sem moeda |

Arquivos apagados: `src/web/desbloqueio.js`, `src/web/economia.js`, `src/build/economia.mjs`. O histórico do Git guarda tudo.

## O que foi criado

- Mundo 1 completo: 12 fases com moeda e marcos em 1-06 (Vintage) e 1-12 (Inkborn).
- Uma fase avançada, "Double Exposure", com luz própria e peças de outros mundos.
- Peças novas: moeda, carrinho de pipoca que empurra, chiclete, cordão de mão única, porta de rolo e susto que passa adiante.
- Aba Collection: 86 skins, origem, prévia em 3D, filtros, equipar, máquina de tokens, token e carta de cada personagem.
- Aba Progressão: tabela, simulador e modo de demonstração que não toca no progresso real.
- Mapa com moedas pendentes, prêmio visível antes de jogar e painel de fim de fase com a skin nova.

## Rodada dos mundos 2 a 4

- 36 fases oficiais novas (2-01 a 4-12), uma moeda em cada, skins fixas nas fases 6 e 12. Os ensaios antigos desses mundos saíram.
- Peças novas: segundo trilho, mala, catraca, trem expresso, regador e terra molhada, planta carnívora, pólen, cipó que cresce, balão, argola, cabines, algodão-doce, carrinho que repete a direção e o pódio.
- Travamento do Play corrigido. Causa: uma jogada feita durante a animação era guardada e apagada no mesmo instante, e o jogo ficava esperando para sempre. Agora ela entra quando o turno acaba, e há uma rede de proteção que devolve o controle se uma animação falhar.
- Gacha é a MorphPop: uma máquina própria do jogo, com dois rolos de filme que são os olhos e um tambor com um token por skin que falta. A skin é gravada antes de a manivela girar, e a cena pode ser pulada. Sem contagem regressiva, quase-acerto ou aposta de habilidade.
- Ficha dos 86 personagens: título, história curta, item, poder, golpe final, do que gosta e o que detesta. Textos em `src/idioma/fichas-en.txt`.

## Testes rodados

| Teste | Resultado |
|---|---|
| Critérios 1 a 11 e simulação (`progresso.mjs`) | 22 de 22 |
| Mínimo de jogadas das 67 fases, e com moeda nas 49 prontas (`fases.mjs`) | 67 de 67 |
| Fases jogadas na página com desfazer e reiniciar (`joga.mjs`) | 67 de 67 |
| As seis derrotas, cada uma com saída por Undo (`joga.mjs derrotas`) | 6 de 6 |
| Partidas ao acaso com deslizes durante a animação, mundos 2 a 4 (`acaso.mjs`) | 108 partidas, 3.676 jogadas, nenhuma travou |
| Ficha dos 86 personagens sem texto cortado, em quatro tamanhos de tela (`fichas.mjs`) | 86 de 86 |
| Caminho completo clicando na página, em quatro tamanhos de tela (`fluxo.mjs`) | sem falhas |
| Fase 1-01 vencida com cada uma das 86 skins, mesma sequência e mesmo tabuleiro final (`elenco.mjs`) | 86 de 86 |
| Regras antigas contra as novas nas fases que já existiam (rodada do mundo 1) | 56.123 jogadas iguais |

O caminho completo usa o resolvedor para vencer as fases e adianta o relógio do jogo. No teste do mundo 1, as fases 1-01, 1-02, 1-06, 1-12 e a avançada são vencidas na tela; as outras são lançadas direto no progresso.

As sequências normal e com moeda de cada fase estão em `solucoes.md`.

## O que falta

- 72 fases principais (mundos 5 a 10) e 79 avançadas.
- Teste com pessoas. As fases têm solução, mas ninguém disse ainda se são divertidas, claras ou difíceis demais.
- iPhone real: desempenho, calor, memória e toque.
- Sincronização entre aparelhos, som e extras para as 70 moedas que sobram.

## Decisões e divergências

1. **As 20 skins da campanha** e a ordem delas: aprovadas. Ver `MATRIZ-ORIGEM.md`.
2. **Nome da moeda:** em aberto. O jogo diz só "coin" até a escolha. Plot Twist e Double Exposure seguem como nomes de trabalho.
3. **Nomes das skins:** o jogo usa os ingleses, pedidos na rodada anterior. Os originais seguem na matriz.
4. **"Wet Floor" virou "Bubblegum".** O piso molhado não mudava nada, porque quem foge já corre até a borda.
5. **"Pass It On"** agora é o susto que passa de uma Sombra para outra ao esbarrar. A regra anterior já acontecia sozinha.
6. **A campanha avançada abre após o mundo 1 no protótipo.** No jogo completo, só após o mundo 10.
7. **Estrelas** saíram do jogo a pedido do Gustavo: não há nota por número de jogadas.
