# Progressão, campanha e coleção

Especificação vigente, versão 1. Substitui a proposta anterior de desbloqueio. Base: documento "Progressão, campanha e coleção de skins", de 30/12/2026. O jogo se chama WarloCK e a máquina se chama MorphPop.

O que o jogo usa de verdade está em `src/web/colecao.js` (origens, custo e quantidades) e `src/web/progresso.js` (moedas, aberturas e gravação).

## Regras

| Tema | Regra |
|---|---|
| Skins regulares | 92: 1 padrão (Emerald), 20 da campanha, 71 do gacha gratuito. Tabela em `MATRIZ-ORIGEM.md`; as 20 trocas e as 6 inclusões em `TROCA-26.md` |
| Skins secretas | 8, fora das 92, do sorteio e das moedas. Vêm de missões e enigmas. Regras em `SKINS-SECRETAS.md` |
| Campanha principal | 10 mundos de 12 fases. Fases 6 e 12 entregam uma skin fixa na primeira vitória |
| Campanha avançada | 10 mundos de 8 fases, permanente, aberta ao vencer o mundo 10 |
| Moeda | Uma por fase, com ID próprio, 200 no total. Só vale se a fase for vencida com ela na mão |
| Abertura | 2 moedas. Uma skin do gacha que ainda falta, mesma chance para todas |
| Sobra | 58 moedas, guardadas sem prazo para extras por escolha direta |
| Estrelas | Não existem. O jogo não dá nota por número de jogadas |
| Token | Broche redondo com a cabeça do personagem. Pegar o token é liberar o personagem |
| Golpe | O herói para na casa anterior à do inimigo derrotado, em todas as fases |
| Skins | Não mudam alcance, colisão, número de jogadas nem solução |

Não existe farm, tarefa diária, compra, anúncio, passe, fragmento, repetida nem evento com prazo. A campanha segue mesmo sem pegar moeda nenhuma, e a moeda esquecida pode ser buscada depois.

## Gravação

- Fica no aparelho, em duas cópias alternadas com conferência. Se uma estragar, a outra vale.
- O saldo não é guardado: é sempre moedas únicas menos o que foi gasto.
- A abertura grava a skin e o gasto juntos, antes da animação. Fechar no meio mostra a mesma skin na volta. Se a gravação falhar, nada é gasto.
- As skins secretas têm uma gaveta própria no mesmo save. Saves antigos continuam valendo, com o mesmo endereço de gravação do nome antigo do jogo.
- O progresso da versão anterior (três fases do mundo 1) é aproveitado como fase vencida, sem criar moeda.
- No protótipo é o navegador que guarda: limpar os dados do site apaga o progresso. Não há sincronização entre aparelhos.

## Ritmo

Conferido com o código do jogo em `simulacao-economia.md`: 9 de 92 ao fim do mundo 1, 41 ao fim do mundo 5, 81 ao fim da campanha, 92 após mais 22 fases avançadas. Pressupõe pegar todas as moedas e abrir a cada par.

**Se as quantidades mudarem:** custo vezes número de skins do gacha tem de ser menor ou igual ao total de moedas, com folga de fases inéditas depois da última skin.

## Plano em etapas

| Etapa | Entrega | Só avança quando |
|---|---|---|
| 1. Protótipo (feito) | Mundo 1 com 12 fases, dois marcos, uma fase avançada, coleção, máquina de tokens e gravação | 20 skins aprovadas |
| 2. Teste com pessoas | Mundo 1 jogado por gente que nunca viu o jogo, no iPhone | A pessoa entende a moeda e a abertura sem explicação, e nenhuma fase trava a maioria |
| 3. Mundos 2 a 4 (feito, falta sua revisão) | 36 fases com moeda | Cada fase com as duas soluções provadas e revisão sua por mundo |
| 4. Mundos 5 a 7 | 36 fases | O mesmo |
| 5. Mundos 8 a 10 | 36 fases e os chefes finais | O mesmo, e campanha inteira jogada do começo ao fim |
| 6. Campanha avançada | 79 fases restantes, em lotes de dois ou três mundos | O mesmo, e nenhuma fase igual à original com mais paredes |
| 7. Extras | Poses, vitórias e pôsteres pelas 58 moedas que sobram | Só depois das 200 fases. Preços a decidir |

## Critérios de aceitação

Os 11 critérios do documento estão testados em `simulacao-economia.md` (`node src/build/progresso.mjs`) e na página real (`node src/build/fluxo.mjs a` até `e`). O critério 9, duas soluções por fase, vale hoje para as 49 fases prontas. As sequências estão em `solucoes.md`. As outras 151 ainda não existem.
