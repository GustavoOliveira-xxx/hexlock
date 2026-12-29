# NightFliCK: reconstrução das 86 skins

- `dist/NightFliCK-offline.html`: galeria e demo em um único arquivo, abre sem internet.
- `dist/animados/NN.glb`: skin com malha, esqueleto e sete animações. `dist/manifesto.json` descreve todas.
- `dist/glb/NN.glb`: skin sem animação gravada, usada pela galeria (o movimento é calculado na página).
- `dist/blender/`: cinco skins em `.blend`. As demais saem com os comandos abaixo.
- `src/skins/`: fonte editável de cada personagem (modelagem por código). `src/web/clips.js`: movimentos.
- `docs/MATRIZ.md`, `docs/RELATORIO-QA.md`, `docs/fichas/`: catálogo, testes e folhas de revisão.

Comandos, dentro desta pasta, após `npm install`:

- Refazer uma skin: `node src/build/build.mjs 37`
- Gravar animações: `node src/build/grava.mjs`
- Montar a galeria: `node src/build/site.mjs` e `node src/build/offline.mjs`
- Gerar `.blend`: `node src/build/solta.mjs 17 pasta` e `python3 src/build/blender.py pasta dist/blender` (requer `pip install bpy`)
