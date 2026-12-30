# Relatório de mudanças: progressão e coleção

## Auditoria: o que havia e o que aconteceu

| Proposta anterior | Situação |
|---|---|
| Night Shift, modo de farm | Removido |
| Quadros e fragmentos de skin | Removidos |
| Daily Show, presença diária | Removido |
| Oito skins pagas e Director's Pass | Removidos. As oito passaram para o gacha gratuito |
| Audition, skins por estrelas | Removida. Estrelas ficaram só como recorde pessoal |
| Skins secretas | Removidas. Origem e prévia de todas ficam à vista |
| Lançamento com 40 skins e 46 em eventos | Removido. As 86 entram juntas |
| Uma skin por mundo, na fase 12 | Virou duas por mundo, nas fases 6 e 12 |
| "+1 ticket" ao acertar o Final Cut | Removido |
| 30 fases soltas, três por mundo | Mundo 1 refeito com 12 fases. As 27 dos outros mundos viraram ensaios, sem moeda |

Arquivos apagados: `src/web/desbloqueio.js`, `src/web/economia.js`, `src/build/economia.mjs`. O histórico do Git guarda tudo.

## O que foi criado

- Mundo 1 completo: 12 fases com moeda e marcos em 1-06 (Vintage) e 1-12 (Inkborn).
- Uma fase avançada, "Double Exposure", com luz própria e peças de outros mundos.
- Peças novas: moeda, carrinho de pipoca que empurra, chiclete, cordão de mão única, porta de rolo e susto que passa adiante.
- Aba Collection: 86 skins, origem, prévia em 3D, filtros, equipar e a Premiere.
- Aba Progressão: tabela, simulador e modo de demonstração que não toca no progresso real.
- Mapa com moedas pendentes, prêmio visível antes de jogar e painel de fim de fase com a skin nova.

## Testes rodados

| Teste | Resultado |
|---|---|
| Critérios 1 a 11 e simulação (`progresso.mjs`) | 22 de 22 |
| Mínimo de jogadas das 40 fases, e com moeda nas 13 prontas (`fases.mjs`) | 40 de 40 |
| Fases jogadas na página com desfazer e reiniciar (`joga.mjs`) | 40 de 40 |
| Caminho completo clicando na página, em quatro tamanhos de tela (`fluxo.mjs`) | 31 de 31 |
| Fase 1-01 vencida com cada uma das 86 skins, mesma sequência e mesmo tabuleiro final (`elenco.mjs`) | 86 de 86 |
| Regras antigas contra as novas nas fases que já existiam | 56.123 jogadas iguais |

O caminho completo usa o resolvedor para vencer as fases e adianta o relógio do jogo. No teste do mundo 1, as fases 1-01, 1-02, 1-06, 1-12 e a avançada são vencidas na tela; as outras são lançadas direto no progresso.

As sequências normal e com moeda de cada fase estão em `solucoes.md`.

## O que falta

- 108 fases principais e 79 avançadas.
- Teste com pessoas. As fases têm solução, mas ninguém disse ainda se são divertidas, claras ou difíceis demais.
- iPhone real: desempenho, calor, memória e toque.
- Sincronização entre aparelhos, som e extras para as 70 moedas que sobram.

## Divergências para sua aprovação

1. **As 20 skins da campanha** são escolha minha, por tema. Ver `MATRIZ-ORIGEM.md`.
2. **Nomes de trabalho:** moeda do olho, Premiere (gacha), Plot Twist (Reviravolta em inglês) e Double Exposure.
3. **Nomes das skins:** o jogo usa os ingleses, pedidos na rodada anterior. Os originais seguem na matriz.
4. **"Wet Floor" virou "Bubblegum".** O piso molhado não mudava nada, porque quem foge já corre até a borda.
5. **"Pass It On"** agora é o susto que passa de uma Sombra para outra ao esbarrar. A regra anterior já acontecia sozinha.
6. **A campanha avançada abre após o mundo 1 no protótipo.** No jogo completo, só após o mundo 10.
7. **Estrelas** continuam aparecendo, sem prêmio. O documento não fala delas.
