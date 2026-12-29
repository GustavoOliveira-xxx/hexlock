# NightFliCK: reconstrução das 86 skins

- `dist/NightFliCK-offline.html`: galeria e demo em um único arquivo, abre sem internet.
- `dist/animados/NN.glb`: skin com malha, esqueleto e sete animações. `dist/manifesto.json` descreve todas.
- `dist/glb/NN.glb`: skin sem animação gravada, usada pela galeria (o movimento é calculado na página).
- `dist/blender/`: cinco skins em `.blend`. As demais saem com os comandos abaixo.
- `src/molde/`: fonte editável dos personagens. Parte do gerador original do projeto (`projeto-original.js`, sem alteração) e funde as peças em volumes contínuos; `rostos.js` tem as expressões e `skins.mjs` os ajustes por personagem.
- `src/web/atos.js`: lobby e poder exclusivos de cada skin. `src/web/clips.js`: biblioteca dos outros cinco estados.
- `src/skins/`, `src/build/build.mjs` e `src/build/sets.mjs`: primeira versão da coleção, guardada só como histórico. Não rode, ela sobrescreve `dist/glb/`.
- `docs/MATRIZ.md`, `docs/RELATORIO-QA.md`, `docs/fichas/`: catálogo, testes e folhas de revisão.

Comandos, dentro desta pasta, após `npm install`:

- Refazer uma skin: `node src/molde/build.mjs 37`
- Gravar animações: `node src/build/grava.mjs`
- Conferir: `node src/build/clipcheck.mjs` e `node src/build/varre.mjs`
- Atualizar a matriz: `node src/build/matriz.mjs`
- Montar a galeria: `node src/build/site.mjs` e `node src/build/offline.mjs`
- Gerar `.blend`: `node src/build/solta.mjs 17 pasta` e `python3 src/build/blender.py pasta dist/blender` (requer `pip install bpy`)
