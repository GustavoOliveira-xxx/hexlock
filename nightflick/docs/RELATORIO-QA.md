# Relatório de QA

Ambiente: Chromium sem placa de vídeo, em contêiner Linux. **Nada foi testado em iPhone nem em GPU real**, então não há medida de FPS, calor ou memória em celular.

## Passou

| Verificação | Resultado |
|---|---|
| Integridade dos GLB (cabeçalho, esqueleto, metadados) | 86 de 86 |
| Sete animações gravadas por skin, com encaixes de mão e poder | 86 de 86 |
| Varredura numérica de 86 skins, sete estados | nenhum valor inválido, vilão sempre finalizado |
| Pose de segurar e partituras de movimento | 86 poses e 86 partituras em cada um dos sete estados, mais o impulso, sem repetição por curva |
| Movimento medido (trajetória de corpo, cabeça e mãos) | nenhum par idêntico; o par mais próximo é o lobby de Dragão Imperial e Monarca |
| Inspeção visual de rosto, mão do item, poder e costas | 86 skins, folhas `fichas/detalhes-*.jpg` |
| Inspeção visual de um quadro de cada estado de ação | 86 skins, folhas `fichas/estados-*.jpg` |
| Item na mão | nenhum item surge na mão: as skins com item fazem o gesto de pegar, medido quadro a quadro (`audita.mjs`), e nenhuma mão gira de repente |
| Finalizações | 86 de 86 sem valor inválido, sem erro e com o inimigo fora de cena no fim, cada uma contra dois dos 14 inimigos (`finais.mjs`); todas vistas em sequência de quadros contra a Sombra |
| Quarenta fases | mínimo de jogadas provado por busca (`fases.mjs`), com e sem moeda nas 13 prontas, e cada fase vencida na página com o mínimo, com 10 skins, desfazer e reiniciar (`joga.mjs`) |
| As cinco derrotas (visto, buraco, trem, alcançado, gata) | mostram o motivo e desfazer devolve o jogo (`joga.mjs derrotas`) |
| Oito abas, troca rápida, endereço de cada aba | passaram (`teste.mjs`, `teste2.mjs`) |
| Página em 1280, 720 e 390 px, todas as abas | sem erro, sem rolagem lateral, botões com 44 px |
| Cena final (Final Cut) | vista em quadros com 9 skins (Vintage, Ronin, Ferreiro, Eclipse, Maestro, Obsidiana, Acordeão, Arcade, Mamute), em pé e deitado; nas outras 77 só roda sem erro o que elas dividem com a finalização |
| Economia, gravação e gacha | 22 testes de regra (`progresso.mjs`) e 31 na página (`fluxo.mjs`): toque triplo, recarregar no meio, falta de espaço, moeda recuperada depois |
| Skins não mudam o puzzle | a fase 1-01 vencida com as 86, mesmo resultado no tabuleiro (`elenco.mjs`) |
| Tela de jogo no celular | vista em pé (390 × 844) e deitada (844 × 390), sem texto sobre o tabuleiro |
| Controles (teclado, giro, zoom, linha do tempo, busca) | passaram |
| Versão offline aberta por arquivo, sem rede | passou |
| Leitura no Blender | 5 skins (0, 1, 2, 8, 43), 7 ações cada; as outras 81 não foram abertas |

## Limites e falhas conhecidas

- **Peso para celular:** média de 64 mil triângulos, máximo de 110 mil (Leão). Há 19 skins acima de 80 mil. Não há versões de menor detalhe (LOD).
- **Movimentos:** cada skin tem partitura própria nos sete estados. O motor que as executa (respiração, inércia, encaixe do item na mão) é comum a todas.
- **Item encostando no corpo:** no freio de Shogun (0,13) e parado de Comet (0,08) o item ainda toca o quadril de leve.
- **Punhos:** 16 skins passam de 115 graus por um instante, quase sempre no primeiro quadro do freio.
- **Progresso salvo:** fica só no navegador deste aparelho. Limpar os dados do site apaga tudo.
- **Pés:** em cinco skins (Kitsune, Micélio, Toxic, Inkborn e Pixel) a referência do pé desce até 0,16 abaixo do chão enquanto o corpo achata.
- **Inspeção por quadros:** cada estado de ação foi visto em um quadro por skin, e alguns movimentos em sequência. Atravessamentos rápidos podem existir.
- **Item e corpo:** medido contra um volume aproximado do corpo, a cada 1/30 s. Contato com roupa solta não entra na medida.
- **Finalizações contra outros inimigos:** a checagem automática cobre um inimigo por skin. A combinação completa (86 × 14) não foi testada.
- **Fases:** 49 das 200 estão prontas, mais 18 ensaios sem moeda. O mínimo de jogadas é provado, mas a dificuldade para uma pessoa ainda não foi testada com jogadores.
- **Peso do jogo:** um cenário com personagem e inimigos passa de 170 mil triângulos, chegando a cerca de 300 mil. Precisa de versão leve antes do celular.
- **GLB animado:** os inimigos, os adereços das finalizações, as partículas e as onomatopeias são do motor da página e não estão dentro do GLB.
- **Som:** não há áudio.
- **Aprovação artística final:** pendente, é do Gustavo.
