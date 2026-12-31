# Relatório de QA

Ambiente: Chromium sem placa de vídeo, em contêiner Linux. **Nada foi testado em iPhone nem em GPU real**, então não há medida de FPS, calor ou memória em celular.

Rodada de 31/12/2026: polimento das 86, marca WarloCK, MorphPop e Skins Secretas CK. Todos os testes abaixo foram repetidos nela.

## Passou

| Verificação | Resultado |
|---|---|
| Integridade dos GLB (cabeçalho, esqueleto, metadados) | 87 de 87 |
| Animações gravadas, com encaixes de mão e poder | 87 de 87: sete em cada regular e dez na Sentinela CK |
| Varredura numérica de 87 skins, sete estados | nenhum valor inválido, vilão sempre finalizado |
| Pose de segurar e partituras de movimento | 87 poses e 87 partituras em cada um dos sete estados, mais o impulso, sem repetição por curva |
| Movimento medido (trajetória de corpo, cabeça e mãos) | nenhum par idêntico; o par mais próximo é o lobby de Dragão Imperial e Monarca |
| Inspeção visual de rosto, mão do item, poder e costas | 87 skins, cinco vistas cada, folhas `fichas/detalhes-*.jpg` refeitas com os modelos atuais |
| Inspeção visual de um quadro de cada um dos nove estados | 87 skins, folhas `fichas/estados-*.jpg` |
| Item na mão | nenhum item surge na mão: as skins com item fazem o gesto de pegar, medido quadro a quadro (`audita.mjs`), e nenhuma mão gira de repente |
| Finalizações | 87 de 87 sem valor inválido, sem erro e com o inimigo fora de cena no fim, cada uma contra dois dos 14 inimigos (`finais.mjs`); todas vistas em sequência de quadros contra a Sombra |
| 67 fases com a regra nova (herói para na casa anterior ao inimigo) | solução provada por busca (`fases.mjs`), com e sem moeda nas 49 prontas, e cada fase vencida na página, com desfazer e reiniciar (`joga.mjs`) |
| As cinco derrotas (visto, buraco, trem, alcançado, gata) | mostram o motivo e desfazer devolve o jogo (`joga.mjs derrotas`) |
| Oito abas, troca rápida, endereço de cada aba | passaram (`teste.mjs`, `teste2.mjs`) |
| Tela inicial, ingresso, mapa, máquina e revelação | vistos em 390 × 844; tela inicial e ingresso também em 1280 × 800 e 844 × 390 |
| Página em 1280, 720 e 390 px, todas as abas | sem erro, sem rolagem lateral, botões com 44 px |
| Cena final (Final Cut) | 87 cenas próprias, todas vistas em folha de quadros contra a Sombra e rodadas do começo ao fim na página (`cenas.mjs`); 5 vistas contra outro inimigo e 4 em formato largo |
| Tokens | 87 vistos um a um; 640 px cada um, e folha de 240 px por token para as listas |
| Corridas | 87 ciclos próprios, com aura e rastro por skin |
| Economia, gravação e gacha | 22 testes de regra (`progresso.mjs`) e 31 na página (`fluxo.mjs`): toque triplo, recarregar no meio, falta de espaço, moeda recuperada depois |
| Skins Secretas CK | 26 verificações de regra (`secretas.mjs`): solução provada e única, entrega uma vez só, 86/86 e moedas intactas, save antigo preservado. Cinco percursos completos na página, em quatro tamanhos de tela (`fluxosec.mjs`) |
| Transições entre estados | seis sequências na galeria, vistas quadro a quadro na Sentinela e em parte do piloto (Esmeralda, Original, Ronin, Extinção) |
| Skins não mudam o puzzle | a fase 1-01 vencida com as 86, mesmo resultado no tabuleiro (`elenco.mjs`) |
| Tela de jogo no celular | vista em pé (390 × 844) e deitada (844 × 390), sem texto sobre o tabuleiro |
| Controles (teclado, giro, zoom, linha do tempo, busca) | passaram |
| Versão offline aberta por arquivo, sem rede | passou |
| Leitura no Blender | 6 skins (0, 1, 2, 8, 43 com sete ações e a Sentinela com dez); as outras 81 não foram abertas |

## Limites e falhas conhecidas

- **Peso para celular:** média de 69 mil triângulos, máximo de 115 mil (Leão). Há 26 skins acima de 80 mil. No tabuleiro o jogo usa versões leves (`dist/leve`), e a completa só aparece de perto.
- **Movimentos:** cada skin tem partitura própria nos sete estados. O motor que as executa (respiração, inércia, encaixe do item na mão) é comum a todas.
- **Item encostando no corpo:** as pancadas de Comet e Harvest na corrida foram corrigidas. Restam toques abaixo de 0,05 em seis skins e um de 0,06 na travessura de Overclock, medidos contra um volume aproximado.
- **Punhos:** 12 skins passam de 115 graus por um instante, quase sempre no primeiro quadro do freio.
- **Progresso salvo:** fica só no navegador deste aparelho. Limpar os dados do site apaga tudo.
- **Direitos da Sentinela CK:** o visual lembra um personagem de terceiros. Falta a confirmação do responsável antes de lançar.
- **Pés:** em cinco skins (Kitsune, Micélio, Toxic, Inkborn e Pixel) a referência do pé desce até 0,16 abaixo do chão enquanto o corpo achata.
- **Inspeção por quadros:** cada estado de ação foi visto em um quadro por skin, e alguns movimentos em sequência. Atravessamentos rápidos podem existir.
- **Item e corpo:** medido contra um volume aproximado do corpo, a cada 1/30 s. Contato com roupa solta não entra na medida.
- **Finalizações contra outros inimigos:** a checagem automática cobre um inimigo por skin. A combinação completa (87 × 14) não foi testada.
- **Fases:** 49 das 200 estão prontas, mais 18 ensaios sem moeda. O mínimo de jogadas é provado, mas a dificuldade para uma pessoa ainda não foi testada com jogadores.
- **Peso do jogo:** com as versões leves, uma fase desenha entre 160 mil e 317 mil triângulos, com menos de 1 ms de processamento por quadro no contêiner. Falta medir no iPhone.
- **Vídeo de referência:** o YouTube bloqueou a reprodução daqui. A comparação com o jogo do Jason usou quatro imagens do vídeo, texto da Wikipédia e a descrição do Gustavo.
- **GLB animado:** os inimigos, os adereços das finalizações, as partículas e as onomatopeias são do motor da página e não estão dentro do GLB.
- **Som:** não há áudio.
- **Aprovação artística final:** pendente, é do Gustavo.
