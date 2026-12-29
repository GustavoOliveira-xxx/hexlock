# Relatório de QA

Ambiente: Chromium sem placa de vídeo, em contêiner Linux. **Nada foi testado em iPhone nem em GPU real**, então não há medida de FPS, calor ou memória em celular.

## Passou

| Verificação | Resultado |
|---|---|
| Integridade dos GLB (cabeçalho, esqueleto, metadados) | 86 de 86 |
| Sete animações gravadas por skin, com encaixes de mão e poder | 86 de 86 |
| Varredura numérica de 86 skins × 7 estados | nenhum valor inválido, vilão sempre finalizado |
| Inspeção visual de rosto, mão do item, poder e costas | 86 skins, folhas `fichas/detalhes-*.jpg` |
| Inspeção visual de um quadro de cada estado de ação | 86 skins, folhas `fichas/estados-*.jpg` |
| Demo jogada até o fim pelo resolvedor | 3 fases × 5 skins, com desfazer |
| Página em 1280, 720 e 390 px | sem erro e sem rolagem lateral |
| Controles (teclado, giro, zoom, linha do tempo, busca) | passaram |
| Versão offline aberta por arquivo, sem rede | passou |
| Leitura no Blender | 5 skins (0, 1, 2, 8, 43), 7 ações cada; as outras 81 não foram abertas |

## Limites e falhas conhecidas

- **Peso para celular:** média de 47 mil triângulos, máximo de 79 mil. Sete skins passam de 65 mil: Carmesim, Ronin, Ópera, Leão, Mariposa, Fênix e Florada. Não há versões de menor detalhe (LOD).
- **Inspeção por quadros:** cada animação foi vista em um quadro por skin; a sequência completa de cada tipo de movimento foi vista em uma skin representativa. Atravessamentos rápidos em combinações específicas podem existir.
- **Movimentos compartilhados:** as skins combinam movimentos de uma biblioteca comum, com postura, ritmo, peso e efeitos próprios. Não são sete animações exclusivas por personagem.
- **Pés:** Bufão (0,08) e Glacê (0,07) afundam de leve no freio.
- **Pegada:** em parte das skins o item desliza até 0,09 unidade dentro da mão (altura do boneco: cerca de 2,8).
- **Acabamento:** barra das botas de Toxic serrilhada; cachecol de Tempestade rígido; filete de Discoteca e faixas da perna de Asfalto irregulares; mangas de Espectro em lâmina; costas do avental e óculos de Ferreiro simplificados.
- **GLB animado:** o vilão, as partículas e as onomatopeias são do motor da página e não estão dentro do GLB.
- **Som:** não há áudio.
- **Aprovação artística final:** pendente, é do Gustavo.
