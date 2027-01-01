# WarloCK: 86 skins, 8 skins secretas, finalizações, inimigos, cenários e fases

- `dist/WarloCK-offline.html`: protótipo com as oito abas em um único arquivo (cerca de 94 MB), abre sem internet.
- `dist/animados/NN.glb`: skin com malha, esqueleto e sete animações. `dist/manifesto.json` descreve todas.
- `dist/glb/NN.glb`: skin sem animação gravada, usada pela galeria (o movimento é calculado na página).
- `dist/blender/`: seis skins em `.blend`, com a Sentinela CK. `dist/demo/sentinela-ck.mp4` é o vídeo dela. As demais saem com os comandos abaixo.
- `src/dna/` e `src/skins/`: fonte editável de 79 personagens, cada um com corpo, rosto e roupa próprios. `src/skins/*.mjs` tem o desenho de cada um, `src/dna/base.mjs` o acabamento comum (malha, mangas, calças, botas) e `src/dna/costas.mjs` os detalhes das costas.
- `src/molde/`: fonte dos outros 7 (Esmeralda, Overclock, Singularidade, Extinção, Original, Ferrão e Demolidor), feitos sobre o gerador original do projeto (`projeto-original.js`, sem alteração).
- `src/atuacao/*.txt`: a pose e as partituras de movimento de cada skin, nos sete estados. `node src/build/atos.mjs` gera `src/web/atos.js` a partir delas. `src/web/motion.js` executa as partituras e `src/web/clips.js` é só reserva antiga.
- `src/web/finais-{a,b,c,d}.js`: as 86 finalizações. `src/web/final.js` é o palco delas e `src/finais/` esculpe os adereços (`dist/finais/`).
- `src/inimigos/`: os 14 inimigos e a gata Ticket (`dist/inimigos/`). `src/cenarios/`: os dez mundos (`dist/cenarios/`), montados por `src/web/cenario.js`.
- `src/web/regras.js`: regras do jogo e resolvedor. `src/web/fases.js`: as 67 fases jogáveis (mundos 1 a 4 com 48, uma avançada e 18 ensaios). `src/web/jogo.js`: o jogo na tela. `src/web/textos.js`: textos das abas.
- `src/web/cinema.js`: a cena Final Cut do último inimigo. `src/web/saque.js`: como cada skin pega o item. `src/web/plano.js`: o plano das 200 fases.
- `src/web/maquina.js`: a MorphPop, máquina que entrega os tokens. `src/web/casa.js`: tela inicial e ingresso da fase. `src/web/identidade.js` e `identidade.css`: ícones, botões, íris e rebobinar. `src/web/corridas.js` e `auras.js`: corrida, aura e rastro de cada skin. `src/web/cena.js`, `cenas-*.js`, `palcos.js`: as 86 cenas finais. `src/web/tokens.html`, `src/build/tokens.mjs` e `tokens.py`: geram os tokens. `src/web/colecao.js`: origem das 86 skins, custo e quantidades. `src/web/progresso.js`: moedas, sorteio e gravação. `src/web/progressao.js`: a aba Progressão. Regras em `docs/PROGRESSAO.md`.
- `src/secretas/`, `src/web/secretas.js`, `segredo.js`, `missao.js` e `vivos.js`: Skins Secretas CK (modelo, registro, telas e efeitos). `fontes/sentinela-origem/` guarda o arquivo enviado, intacto. `branding/`: logo, ícones e manifesto.
- `src/idioma/`: nomes, golpes e onomatopeias em inglês. `src/idioma/fichas-en.txt` tem a ficha de cada personagem. `src/build/gerar.mjs`, `gerar1.mjs` e `gerar2.mjs` procuram fases novas e `src/build/montafases.mjs` monta o arquivo final.
- `src/build/build.mjs` e `src/build/sets.mjs`: histórico. Não rode, sobrescrevem `dist/glb/`.
- `docs/PROGRESSAO.md`, `docs/RELATORIO-PROGRESSAO.md`, `docs/MATRIZ-ORIGEM.md`, `docs/simulacao-economia.md`, `docs/solucoes.md`: regras, mudanças, origem das skins, contas e soluções das fases.
- `docs/POLIMENTO.md`: registro do polimento, um por skin. `docs/SKINS-SECRETAS.md`: as oito secretas e a tabela de desbloqueio. `docs/PESQUISA-SECRETAS.md`: fontes de cada uma. `docs/AUDITORIA-94.md`: auditoria skin por skin (`node src/build/auditoria.mjs`). `docs/SENTINELA.md`: ficha da Sentinela.
- `docs/MATRIZ.md`, `docs/RELATORIO-QA.md`, `docs/fichas/`: catálogo, testes e folhas de revisão.

Como ver cada skin: na galeria, aba Skins, escolha o personagem. Os botões tocam cada animação, Transitions emenda uma na outra, a velocidade vai até 0,25x, Compare mostra o antes e Polish record abre o registro. Também funciona pelo endereço, como `index.html#ronin`.

Comandos, dentro desta pasta, após `npm install`:

- Refazer uma skin: `node src/dna/build.mjs 37`. Para 0, 6, 23, 52, 75, 78 e 80, use `node src/molde/build.mjs 0`. Rodar o `molde` com outro número troca o personagem pela versão antiga.
- Gravar animações: `node src/build/grava.mjs`
- Conferir: `node src/build/clipcheck.mjs` (poses e partituras sem repetição) e `node src/build/varre.mjs` (mede o movimento)
- Refazer adereços, inimigos ou cenários: `node src/finais/build.mjs 0-93`, `node src/inimigos/build.mjs`, `node src/cenarios/build.mjs cine`
- Capas das listas: `node src/build/capas.mjs`
- Conferir o jogo: `node src/build/fases.mjs`, `node src/build/finais.mjs`, `node src/build/joga.mjs 0-9`, `node src/build/teste.mjs t desk 1`, `node src/build/fluxo.mjs a` (até `e`), `node src/build/elenco.mjs 0-28`, `node src/build/cenas.mjs 0-21` (as cenas finais pela página), `node src/build/acaso.mjs 0-11` (joga ao acaso procurando travamento), `node src/build/fichas.mjs 390 844`
- Conferir a economia: `node src/build/progresso.mjs`
- Refazer uma secreta: `node src/secretas/build.mjs 86` (até 93). Conferir a categoria secreta: `node src/build/secretas.mjs` e `node src/build/fluxosec.mjs a` (até `g`)
- Folhas de inspeção: `node src/build/folhas.mjs 0-21` (até 93) e depois `node src/build/folhas.mjs junta`. Registro: `node src/build/polimento.mjs`. Vídeo: `node src/build/video.mjs a` (até `d`) e `junta`
- Atualizar as matrizes: `node src/build/matriz.mjs`
- Montar a galeria: `node src/build/site.mjs` e `node src/build/offline.mjs`
- Gerar `.blend`: `node src/build/solta.mjs 17 pasta` e `python3 src/build/blender.py pasta dist/blender` (requer `pip install bpy`)
