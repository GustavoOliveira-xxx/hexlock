# Simulação da economia

Gerado por `node src/build/progresso.mjs`, usando o mesmo código do jogo (`src/web/progresso.js`). Coleta de todas as moedas e abertura a cada par.

| Marco | Moedas | Skins de campanha | Skins do gacha | Coleção | Saldo |
|---|---:|---:|---:|---:|---:|
| Início | 0 | 0 | 0 | 1/86 | 0 |
| Fase 2 | 2 | 0 | 1 | 2/86 | 0 |
| Fase 6 do mundo 1 | 6 | 1 | 3 | 5/86 | 0 |
| Fim do mundo 1 | 12 | 2 | 6 | 9/86 | 0 |
| Fim do mundo 5 | 60 | 10 | 30 | 41/86 | 0 |
| Fim da campanha principal | 120 | 20 | 60 | 81/86 | 0 |
| Após 10 fases avançadas | 130 | 20 | 65 | 86/86 | 0 |
| Fim da campanha avançada | 200 | 20 | 65 | 86/86 | 70 |

## Critérios de aceitação

| Critério | O que foi testado | Resultado |
|---:|---|---|
| 1 | 1 padrão, 20 da campanha, 65 do gacha, 86 IDs | passou |
| 1 | IDs batem com o catálogo real | passou |
| 2 | Duas skins fixas por mundo, fases 6 e 12, uma vez só, sem moeda | passou |
| 3 | 200 fases, 200 IDs de moeda diferentes | passou |
| 4 | Repetir fase com moeda registrada não muda o saldo | passou |
| 4 | Reiniciar antes de concluir devolve a moeda ao tabuleiro | passou |
| 5 | 130 moedas dão 65 skins diferentes, só do gacha, saldo zero (300 sorteios) | passou |
| 6 | Sem moeda não abre | passou |
| 6 | Com uma moeda não abre | passou |
| 6 | Toque duplo gasta uma vez e mostra a mesma skin | passou |
| 6 | Gravação que falha não gasta nem entrega | passou |
| 6 | Fechar o jogo depois do toque mantém a mesma skin, sem novo sorteio | passou |
| 6 | Arquivo cortado: volta para a cópia anterior inteira | passou |
| 6 | Duas janelas abertas não gastam em dobro | passou |
| 5 | Sorteio uniforme (qui-quadrado abaixo de 112, limite de 0,02%) | passou |
| 7 | Campanha inteira sem moedas dá as 20 fixas; voltar recupera as 120 | passou |
| 8 | 81 de 86 no fim da campanha, 86 após mais 10, sobram 70 fases e 70 moedas (100 jogadores) | passou |
| 9 | 13 fases oficiais prontas: solução normal e solução com moeda | passou |
| 10 | Não equipa skin que não tem | passou |
| 10 | Reabrir preserva coleção, saldo, fases e skin equipada | passou |
| 10 | Progresso do protótipo anterior é aproveitado, sem moeda inventada | passou |
| 11 | Custo do gacha cabe nas moedas e sobra folga | passou |
