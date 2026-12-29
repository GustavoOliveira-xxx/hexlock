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
| Demo jogada até o fim pelo resolvedor | 3 fases × 5 skins, com desfazer |
| Página em 1280, 720 e 390 px | sem erro e sem rolagem lateral |
| Controles (teclado, giro, zoom, linha do tempo, busca) | passaram |
| Versão offline aberta por arquivo, sem rede | passou |
| Leitura no Blender | 5 skins (0, 1, 2, 8, 43), 7 ações cada; as outras 81 não foram abertas |

## Limites e falhas conhecidas

- **Peso para celular:** média de 64 mil triângulos, máximo de 110 mil (Leão). Há 19 skins acima de 80 mil. Não há versões de menor detalhe (LOD).
- **Movimentos:** cada skin tem partitura própria nos sete estados. O motor que as executa (respiração, inércia, encaixe do item na mão) é comum a todas.
- **Pés:** em cinco skins (Kitsune, Micélio, Toxic, Inkborn e Pixel) a referência do pé desce até 0,16 abaixo do chão enquanto o corpo achata.
- **Inspeção por quadros:** cada estado de ação foi visto em um quadro por skin, e alguns movimentos em sequência. Atravessamentos rápidos podem existir.
- **Item e corpo:** o item é afastado do corpo por cálculo, mas cerca de 27 skins ainda têm contato breve em golpes rápidos, segundo um volume aproximado. Os maiores: Carnívora (travessura), Colheita (finalização), Origami e Demolidor (vitória), Xogum (finalização).
- **GLB animado:** o vilão, as partículas e as onomatopeias são do motor da página e não estão dentro do GLB.
- **Som:** não há áudio.
- **Aprovação artística final:** pendente, é do Gustavo.
