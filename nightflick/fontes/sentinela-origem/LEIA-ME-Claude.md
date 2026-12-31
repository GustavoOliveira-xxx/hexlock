# Sentinela da CK • skin para WarloCK

Comece importando Sentinela-CK-Galeria.glb no visualizador do jogo. Use a prévia para conferir escala e orientação. A frente aponta em +Z, o eixo vertical é +Y. Ajuste a escala no contêiner do personagem ao lado de Emerald.

A face usa o retrato da logo aplicado sobre uma superfície tridimensional com relevo de nariz, maçãs, sobrancelhas e queixo. Para ajustes finos de expressão, separe olhos, pálpebras e boca em peças animáveis. Preserve a identidade facial, a faixa na testa, a luz do queixo, a placa peitoral com núcleo oval, as palmas luminosas e as cinco pontas de dedo por mão. Pernas e costas são uma interpretação para esta versão.

A hierarquia usa pivôs rígidos. Instancie a cena completa e toque os clipes por nome. Mantenha a raiz visual separada do deslocamento no tabuleiro. As oito ações da galeria têm clipes correspondentes, além de HoverStart e HoverBrake. Verifique o enquadramento nas câmeras Body, Face, Hand and item, Power e Back do projeto. Confira a pose Power pelo lado da palma.

Para editar e reconstruir, execute node build-model.cjs na pasta fonte. O script gera o GLB e as prévias nesse diretório. Execute node validate-model.cjs em seguida. Basta Node.js. Retrato.png é a textura embutida no GLB. head.bmp fornece as cores da mesma textura para o renderizador de prévias. Se editar o retrato, sincronize os dois arquivos preservando suas dimensões.

Antes de integrar, confira o orçamento de triângulos e chamadas de desenho no iPhone e reduza a subdivisão onde ela não altera a silhueta. O polimento no motor inclui conferir contatos e poses no chão e a troca de skin na galeria real.
