# Relatório de QA

Ambiente: Chromium sem placa de vídeo, em contêiner Linux. **Nada foi testado em iPhone nem em GPU real**, então não há medida de FPS, calor ou memória em celular.

Última rodada: a do lote 2, com 101 skins, 9 secretas e 13 enigmas. Resultados, medidas e limites em `TROCA-LOTE2.md`. As anteriores estão em `TROCA-13.md` e `TROCA-26.md`. O que segue é a rodada de 94 skins, mantida como histórico.

Rodada de 01/01/2027, depois do polimento da Secret CK e das animações: 94 skins. Os testes abaixo foram repetidos nela, menos a leitura no Blender e as vistas de tela marcadas como de rodadas anteriores. O que estava errado e o que mudou em cada skin está em `RESUMO-POLIMENTO-94.md`; as medidas, em `AUDITORIA-94.md`.

## Passou

| Verificação | Resultado |
|---|---|
| Integridade dos GLB (cabeçalho, esqueleto, metadados) | 94 de 94 |
| Animações gravadas, com encaixes de mão e poder | 94 de 94: sete em cada uma e dez na Sentinela CK |
| Varredura numérica de 94 skins, sete estados | nenhum valor inválido, vilão sempre finalizado, nenhum pé mais de 0,06 abaixo do piso |
| Pose de segurar e partituras de movimento | 94 poses e 94 partituras em cada um dos sete estados, mais o impulso, sem repetição por curva |
| Movimento medido (trajetória de corpo, cabeça e mãos) | nenhum par idêntico; o par mais próximo é a parada de Astral e Senhor ConneCK |
| Inspeção visual de rosto, mão do item, poder e costas | 94 skins, cinco vistas cada, folhas `fichas/detalhes-*.jpg` refeitas com os modelos atuais |
| Inspeção visual de um quadro de cada um dos nove estados | 94 skins, folhas `fichas/estados-*.jpg` |
| Item na mão | nenhum item surge na mão sem gesto: as skins com item pegam o seu, e o cajado do Oracle brota do piso antes de a mão fechar, medido quadro a quadro (`audita.mjs`), e nenhuma mão gira de repente |
| Finalizações | 94 de 94 sem valor inválido, sem erro e com o inimigo fora de cena no fim, cada uma contra dois dos 14 inimigos (`finais.mjs`); todas vistas em sequência de quadros contra a Sombra |
| 67 fases com a regra nova (herói para na casa anterior ao inimigo) | solução provada por busca (`fases.mjs`), com e sem moeda nas 49 prontas, e cada fase vencida na página, com desfazer e reiniciar (`joga.mjs`) |
| As cinco derrotas (visto, buraco, trem, alcançado, gata) | mostram o motivo e desfazer devolve o jogo (`joga.mjs derrotas`) |
| Oito abas, troca rápida, endereço de cada aba | passaram (`teste.mjs`, `teste2.mjs`) |
| Tela inicial, ingresso, mapa, máquina e revelação | vistos em 390 × 844; tela inicial e ingresso também em 1280 × 800 e 844 × 390 |
| Página em 1280, 720 e 390 px, todas as abas | sem erro, sem rolagem lateral, botões com 44 px |
| Cena final (Final Cut) | 94 cenas próprias, todas vistas em folha de quadros contra a Sombra e rodadas do começo ao fim na página (`cenas.mjs`); 5 vistas contra outro inimigo e 4 em formato largo |
| Cena final na página, com enquadramento e volta ao jogo | 94 de 94 vistas em oito instantes no formato do celular (`filme.mjs`), 8 encerramentos corrigidos e revistos; a da Esmeralda repetida no celular e no computador (`cine.mjs`) |
| Corrida nas quatro direções com a câmera do tabuleiro | 94 de 94 (`quatro.mjs`) |
| Capas e mantos de costas | 28 skins com pano, em oito estados |
| Tokens | 94 vistos um a um; 640 px cada um, e folha de 240 px por token para as listas |
| Corridas | 94 ciclos próprios, com aura e rastro por skin |
| Economia, gravação e gacha | 22 testes de regra (`progresso.mjs`) e 31 na página (`fluxo.mjs`): toque triplo, recarregar no meio, falta de espaço, moeda recuperada depois |
| Secret CK | regras, doze enigmas com solução provada, save novo, intermediário, antigo e completo, Baron trancado sem cada um dos critérios (`secretas.mjs`). Sete percursos completos na página, em celular e computador, com revelação, busca e reprise (`fluxosec.mjs`) |
| Transições entre estados | seis sequências na galeria, vistas quadro a quadro na Sentinela e em parte do piloto (Esmeralda, Original, Ronin, Extinção) |
| Skins não mudam o puzzle | a fase 1-01 vencida com as 94, mesmo resultado no tabuleiro (`elenco.mjs`) |
| Tela de jogo no celular | vista em pé (390 × 844) e deitada (844 × 390), sem texto sobre o tabuleiro |
| Controles (teclado, giro, zoom, linha do tempo, busca) | passaram |
| Versão offline aberta por arquivo, sem rede | passou, com secretas carregadas; 93,7 MB |
| Leitura no Blender | 6 skins (0, 1, 2, 8, 43 com sete ações e a Sentinela com dez); as outras 88 não foram abertas |
| Processamento por quadro no tabuleiro | dez skins medidas (`custo.mjs`): média de 0,15 a 0,26 ms, perto de 104 mil triângulos por quadro na fase 1-1 |

## Limites e falhas conhecidas

- **Teste instável:** um percurso da Sentinela (`fluxosec.mjs c`) estourou o tempo de um clique uma vez, com três navegadores abertos. Repetido quatro vezes, passou nas quatro.
- **Peso para celular:** média de 71 mil triângulos, máximo de 133 mil (Baron CK). Há 31 skins acima de 80 mil. No tabuleiro o jogo usa versões leves (`dist/leve`), e a completa só aparece de perto.
- **Movimentos:** cada skin tem partitura própria nos sete estados. O motor que as executa (respiração, inércia, encaixe do item na mão) é comum a todas.
- **Item encostando no corpo:** as pancadas de Comet e Harvest na corrida foram corrigidas. Restam toques abaixo de 0,05 em seis skins e um de 0,06 na travessura de Overclock, medidos contra um volume aproximado.
- **Punhos:** 11 skins passam de 115 graus por um instante, quase sempre no primeiro quadro do freio.
- **Progresso salvo:** fica só no navegador deste aparelho. Limpar os dados do site apaga tudo.
- **Pés:** corrigido. Cinco skins (Kitsune, Mycelium, Toxic, Inkborn e Pixel) afundavam o pé no piso ao achatar; o motor agora ergue o corpo o necessário.
- **Inspeção por quadros:** cada estado de ação foi visto em um quadro por skin, e alguns movimentos em sequência. Atravessamentos rápidos podem existir.
- **Item e corpo:** medido contra um volume aproximado do corpo, a cada 1/30 s. Contato com roupa solta não entra na medida.
- **Finalizações contra outros inimigos:** a checagem automática cobre um inimigo por skin. A combinação completa (94 × 14) não foi testada.
- **Fases:** 49 das 200 estão prontas, mais 18 ensaios sem moeda. O mínimo de jogadas é provado, mas a dificuldade para uma pessoa ainda não foi testada com jogadores.
- **Peso do jogo:** com as versões leves, uma fase desenha entre 160 mil e 317 mil triângulos, com menos de 1 ms de processamento por quadro no contêiner. Falta medir no iPhone.
- **Vídeo de referência:** o YouTube bloqueou a reprodução daqui. A comparação com o jogo do Jason usou quatro imagens do vídeo, texto da Wikipédia e a descrição do Gustavo.
- **GLB animado:** os inimigos, os adereços das finalizações, as partículas e as onomatopeias são do motor da página e não estão dentro do GLB.
- **Baron CK:** o caminho até ele depende das 200 fases, e 49 existem. Testado só com save completo.
- **Repositórios da CK:** não consultados. Ver `PESQUISA-SECRETAS.md`.
- **Som:** não há áudio.
- **Aprovação artística final:** pendente, é do Gustavo.
