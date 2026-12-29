# NightFliCK: reconstrução das 86 skins

- `dist/NightFliCK-offline.html`: galeria e demo em um único arquivo, abre sem internet.
- `dist/animados/NN.glb`: skin com malha, esqueleto e sete animações. `dist/manifesto.json` descreve todas.
- `dist/glb/NN.glb`: skin sem animação gravada, usada pela galeria (o movimento é calculado na página).
- `dist/blender/`: cinco skins em `.blend`. As demais saem com os comandos abaixo.
- `src/dna/` e `src/skins/`: fonte editável de 79 personagens, cada um com corpo, rosto e roupa próprios. `src/skins/*.mjs` tem o desenho de cada um, `src/dna/base.mjs` o acabamento comum (malha, mangas, calças, botas) e `src/dna/costas.mjs` os detalhes das costas.
- `src/molde/`: fonte dos outros 7 (Esmeralda, Overclock, Singularidade, Extinção, Original, Ferrão e Demolidor), feitos sobre o gerador original do projeto (`projeto-original.js`, sem alteração).
- `src/atuacao/*.txt`: a pose e as partituras de movimento de cada skin, nos sete estados. `node src/build/atos.mjs` gera `src/web/atos.js` a partir delas. `src/web/motion.js` executa as partituras e `src/web/clips.js` é só reserva antiga.
- `src/build/build.mjs` e `src/build/sets.mjs`: histórico. Não rode, sobrescrevem `dist/glb/`.
- `docs/MATRIZ.md`, `docs/RELATORIO-QA.md`, `docs/fichas/`: catálogo, testes e folhas de revisão.

Comandos, dentro desta pasta, após `npm install`:

- Refazer uma skin: `node src/dna/build.mjs 37`. Para 0, 6, 23, 52, 75, 78 e 80, use `node src/molde/build.mjs 0`. Rodar o `molde` com outro número troca o personagem pela versão antiga.
- Gravar animações: `node src/build/grava.mjs`
- Conferir: `node src/build/clipcheck.mjs` (poses e partituras sem repetição) e `node src/build/varre.mjs` (mede o movimento)
- Atualizar a matriz: `node src/build/matriz.mjs`
- Montar a galeria: `node src/build/site.mjs` e `node src/build/offline.mjs`
- Gerar `.blend`: `node src/build/solta.mjs 17 pasta` e `python3 src/build/blender.py pasta dist/blender` (requer `pip install bpy`)
