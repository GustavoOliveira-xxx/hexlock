# Secret CK: as nove skins secretas

Categoria permanente, separada das 92 regulares. Ao todo são 101 skins: as secretas ficam nos IDs 86 a 93 e 100 e as regulares em 0 a 85 e 94 a 99. A JJ (ID 100) entrou no lote 2, com detalhes em `TROCA-LOTE2.md`. Prancha: `fichas/secretas/colecao.jpg`, com a arte aprovada em cima e o modelo embaixo. Cada uma tem a sua, de frente, de lado, de costas e de rosto: `fichas/secretas/86.jpg` a `93.jpg`.

## Desbloqueio implementado

| ID | Skin | Missão | Pista aparece | O que pedir | Enigma | Mínimo | Sai em |
|---:|---|---|---|---|---|---:|---|
| 86 | Sentinela CK | Operation Sentinela | 1-12 | 8 células de energia e o enigma | CK-01 First Light | 7 | 2-11 |
| 87 | Oracle CK | Chain Reaction | 3-04 | Carrinho, susto em cadeia, cristal e disco giratório no mesmo tabuleiro | CK-02 Chain Reaction | 9 | 3-04 |
| 88 | Bong | Solar Symphony | 2-08 | 50 vilões derrotados e três selos na ordem | CK-03 Solar Symphony | 9 | 2-08 |
| 89 | ZolaCK | ZolaCK Protocol | 3-08 | Quatro terminais na ordem, parando em cada um | CK-04 ZolaCK Protocol | 13 | 3-08 |
| 90 | Senhor ConneCK | Knowledge Link | 4-04 | Três conexões, cada uma liga a próxima, e a saída | CK-05 Knowledge Link | 12 | 4-04 |
| 91 | Kairo | Perfect Sync | 4-08 | Três sinais no mesmo turno do trem | CK-06 Perfect Sync | 12 | 4-08 |
| 92 | italiCK | La Via Segreta | 2-04 | Três pistas de rota e a placa certa | CK-07 La Via Segreta | 9 | 2-04 |
| 100 | JJ | Practice Makes Master | 4-10 | Cinco mecanismos diferentes usados para derrotar vilões e três tipos de vilão | CK-13 The Right Tool | 11 | 4-10 |
| 93 | Baron CK | Ascension of the CK | as outras oito | 200 fases, 200 moedas, 8 células, as 8 secretas e 5 tabuleiros lendários | CK-08 a CK-12 | 16, 16, 17, 17, 19 | fim de tudo |

"Sai em" é a primeira fase da campanha depois da qual a skin pode sair, medida jogando a campanha em ordem. O mínimo de jogadas é provado por busca. Não há limite de jogadas.

**Células:** 1-03, 1-05, 1-08, 1-10, 2-03, 2-05, 2-07 e 2-11. Em cada fase foi provado que dá para pegar a célula e vencer. Quem já passou por elas pode voltar e pegar.

## Regras

- Fora da MorphPop, fora das skins fixas e fora da conta 92 de 92. Sorteio, moedas e custos não mudaram.
- Sem compra, sorte, prazo ou repetição. Sem vantagem: é só aparência.
- A skin sai sozinha quando o último pedido fecha, em qualquer ordem, com aviso e revelação. Entrega uma vez só. Repetir o enigma não dá nada de novo.
- Cada vilão conta uma vez por fase vencida. Refazer a fase não soma.
- Antes da pista, a coleção mostra silhueta e a busca não entrega o nome. Depois, a busca aceita nome, marca e apelido (DynamiCK, AutoniCK, CodeCK, ConneCK, SynCK, EnriCKo, WarloCK, Barão, JJ), sem diferença de acento ou maiúscula.
- A revelação do Baron é própria, pode ser pulada e revista na coleção, no botão Entrance.

## Decisões registradas

1. **First Light.** Já existia como enigma único da Sentinela. Passou a ser o tabuleiro de cristais da Operação Sentinela, com as oito células. Quem já tinha a Sentinela continua com ela, sem precisar das células. Quem resolver o enigma antes das células tem o resultado guardado.
2. **50 vilões do Bong.** O número do pacote foi mantido: na campanha em ordem ele fecha antes da 2-08.
3. **Baron hoje.** Só 49 das 200 fases estão prontas, então ninguém chega a ele jogando ainda. O caminho todo foi testado com um save completo.
4. **JJ e o Baron.** O Baron passou a pedir oito secretas. Quem já o tinha continua com ele.
5. **italiCK.** A pista mistura italiano e português, como o pacote pede. O resto do jogo continua em inglês.

<details><summary>Soluções (estragam a surpresa)</summary>

| Enigma | Solução |
|---|---|
| CK-01 | ↓ → ↑ ← ↓ ← ↑ |
| CK-02 | → ← → ↑ ← ↑ ← ← ↓ |
| CK-03 | ← ↑ ← ↑ ↓ → ↓ ← ↓ |
| CK-04 | → → ↑ ← ↓ ↑ ↑ ← → ↓ → ↑ ↓ |
| CK-05 | ← ↑ ↓ ← ↑ → ← ↓ → ↑ → ↓ |
| CK-06 | ↑ ↓ → ↓ ↓ ↑ ← → → ← ← ↑ |
| CK-07 | ↑ ← ↓ → ← ↑ → ↑ ← |
| CK-08 | ← → ↓ ← ↑ → ← ↓ → ↑ ← ← ↑ → ↑ → |
| CK-09 | ↑ ← → → ↓ ← ← ↑ → → ↓ ↓ → ← ↑ ← |
| CK-10 | ↑ ← → ↓ ↑ ← → ↓ ↑ ← ↓ → ↓ → ← ↑ → |
| CK-11 | ↑ → ↓ ↑ ← ↓ ↑ → ↓ → ↑ ↓ → ↑ ← ↑ → |
| CK-12 | ↑ ↓ → ← ↑ ↓ → ↓ ↑ ↓ ↓ ← ↓ → ↑ ← → ↓ ← |

</details>

## Onde mexer

Registro e enigmas em `src/web/secretas.js`, modelos em `src/secretas/`, movimento em `src/atuacao/s.txt`, golpe em `src/web/finais-s.js`, cena final em `src/web/cenas-s.js`, corrida em `src/web/corridas.js`. Depois, `node src/build/secretas.mjs` confere regras e soluções, e `node src/build/fluxosec.mjs a` (até `g`) percorre tudo na página.
