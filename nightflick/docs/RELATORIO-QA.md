# Relatório de QA

Ambiente: Chromium sem placa de vídeo, em contêiner Linux. **Nada foi testado em iPhone nem em GPU real**, então não há medida de FPS, calor ou memória em celular.

## Passou

| Verificação | Resultado |
|---|---|
| Integridade dos GLB (cabeçalho, esqueleto, metadados) | 86 de 86 |
| Sete animações gravadas por skin, com encaixes de mão e poder | 86 de 86 |
| Varredura numérica de 86 skins × 7 estados | nenhum valor inválido, vilão sempre finalizado, nenhum pé afunda no chão |
| Lobby e poder exclusivos por skin | 86 lobbies e 86 poderes diferentes entre si, comparados por curva |
| Combinação dos outros cinco estados | 86 combinações sem repetição |
| Inspeção visual de rosto, mão do item, poder e costas | 86 skins, folhas `fichas/detalhes-*.jpg` |
| Inspeção visual de um quadro de cada estado de ação | 86 skins, folhas `fichas/estados-*.jpg` |
| Demo jogada até o fim pelo resolvedor | 3 fases × 5 skins, com desfazer |
| Página em 1280, 720 e 390 px | sem erro e sem rolagem lateral |
| Controles (teclado, giro, zoom, linha do tempo, busca) | passaram |
| Versão offline aberta por arquivo, sem rede | passou |
| Leitura no Blender | 5 skins (0, 1, 2, 8, 43), 7 ações cada; as outras 81 não foram abertas |

## Limites e falhas conhecidas

- **Peso para celular:** média de 69 mil triângulos, máximo de 91 mil (Fênix). Ficou mais pesado que a versão anterior (média de 47 mil). Dez skins passam de 80 mil: Carmesim, Faraó Digital, Dragão Imperial, Monarca, Carnívora, Revenant, Extinção, Ópera, Leão e Fênix. Não há versões de menor detalhe (LOD).
- **Movimentos:** lobby e poder são exclusivos de cada skin. Entrada, travessura, vitória, impacto e finalização vêm de uma biblioteca comum, com postura, ritmo, peso e efeitos próprios.
- **Inspeção por quadros:** cada estado de ação foi visto em um quadro por skin, e alguns movimentos em sequência. Atravessamentos rápidos podem existir.
- **Pegada:** em parte das skins o item desliza até 0,11 unidade dentro da mão (altura do boneco: cerca de 2,8).
- **GLB animado:** o vilão, as partículas e as onomatopeias são do motor da página e não estão dentro do GLB.
- **Som:** não há áudio.
- **Aprovação artística final:** pendente, é do Gustavo.
