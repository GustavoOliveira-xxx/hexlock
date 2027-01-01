# Ficha de validação: Sentinela CK

ID `ck-secret-sentinela-001`, skin 86. Situação: **revisada, falta a sua aprovação**. Nome definitivo: **Sentinela CK**.

## Autoria

Personagem criado e desenhado pelo Gustavo, conforme declarado por ele em 31/12/2026. Nome e desenho estão definidos. **Não alterar o personagem sem um pedido dele, nem no lançamento.**

## O que veio e o que mudou

| | Arquivo enviado | Agora |
|---|---|---|
| Estrutura | 37 peças rígidas em 38 nós | Uma malha com 45 ossos, 166 partes |
| Triângulos | 81.612 | 123.336 (galeria) e 24.627 (tabuleiro) |
| Placas | Facetadas | Cascos lisos, com emendas e parafusos |
| Rosto | Desenho único, sem partes | Pálpebras, olhos, sobrancelhas e boca separados |
| Elmo | Plano atrás | Fechado, com painéis e nuca |
| Pernas | Finas e curtas | Com volume e articulação |
| Armadura | Peça fixa | Matéria viva: chega em roupa civil, a armadura percorre o corpo e volta |

O modelo atual segue a arte aprovada do pacote Secret CK, que não tem as aletas do arquivo antigo. Preservado: rosto, paleta, cavanhaque, topete, elmo aberto e núcleo. O arquivo original está intacto em `fontes/sentinela-origem/`.

## Animações

| Clipe | Segundos | Laço | Clipe | Segundos | Laço |
|---|---:|---|---|---:|---|
| Idle | 3 | sim | Victory | 2,5 | não |
| Entrance | 2,2 | não | Impact | 0,8 | não |
| Power | 1,65 | não | Finisher | 1,8 | não |
| Run | 1,2 | sim | HoverStart | 0,42 | não |
| Prank | 1,7 | não | HoverBrake | 0,48 | não |

São os dez nomes e durações do contrato. A posição na grade é sempre do jogo, nunca da animação. As transições do contrato estão na galeria, no menu Transitions. Além disso há o golpe "Pocket Size" com inimigo e a cena final "Good Night, City".

## Conferido

| Verificação | Resultado |
|---|---|
| Frente, lado e costas, zoom e câmera lenta | visto |
| Tabuleiro, quatro direções | visto |
| As seis transições do contrato | vistas em sequência de quadros |
| Valores inválidos, pés no chão, mão no corpo | nenhum problema |
| Caminho completo: pista, enigma, revelação, equipar, jogar, recarregar | cinco percursos em quatro tamanhos de tela, sem falha |
| Leitura no Blender | dez ações, 45 ossos |
| iPhone real | **não testado** |

Pendências pequenas: a cabeça chega a 0,096 de deslocamento em um quadro na arrancada (o limite que uso é 0,09), e há uma dobra pequena atrás do calcanhar.

## Arquivos

- Fonte editável: `src/secretas/sentinela.mjs` e `dist/blender/86.blend`
- Com esqueleto e dez clipes: `dist/animados/86.glb`
- Usados pelo jogo: `dist/glb/86.glb` e `dist/leve/86.glb`
- Efeitos: `src/web/vivos.js` (armadura em simbiose e luz), `src/web/finais-s.js`, `src/web/cenas-s.js`
- Vídeo: `dist/demo/sentinela-ck.mp4`
- Imagens: `docs/fichas/secretas/86.jpg`, `docs/fichas/detalhes-4.jpg` e `docs/fichas/estados-5.jpg`
