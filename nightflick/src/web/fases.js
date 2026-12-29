// Gerado por src/build/gerar.mjs (busca e solucionador) e nomeado à mão. min = menor número de jogadas, provado por busca em largura.
export const MUNDOS = [
 {
  "nome": "Cine Íris",
  "regra": "Deslizar",
  "como": "Você desliza até bater em algo. Encostar numa sombra é o golpe.",
  "dica": "Cristais acendem a linha e a coluna inteiras."
 },
 {
  "nome": "Plataforma Fantasma",
  "regra": "Trilhos",
  "como": "A cada três jogadas o trem passa. Quem estiver no trilho some, inclusive você.",
  "dica": "O trem também derruba inimigos: dá para atrair um deles."
 },
 {
  "nome": "Estufa da Meia-Noite",
  "regra": "Cipós",
  "como": "O cipó segura você no meio do caminho e abre paradas novas.",
  "dica": "Parar ao lado de um inimigo com casca não serve: ele pede embalo."
 },
 {
  "nome": "Parque Carrossel",
  "regra": "Plataformas que giram",
  "como": "Depois de cada jogada o disco dá um quarto de volta e leva quem estiver em cima.",
  "dica": "Inimigos também giram, então a mira muda a cada jogada."
 },
 {
  "nome": "Cais Naufragado",
  "regra": "Correntezas",
  "como": "A água muda sua direção e leva você até a próxima borda.",
  "dica": "Uma corrente bem usada faz três curvas numa jogada só."
 },
 {
  "nome": "Gruta de Gelo",
  "regra": "Gelo fino",
  "como": "A placa quebra depois que você passa. Cair no buraco perde a fase.",
  "dica": "Buracos servem de armadilha para quem escorrega."
 },
 {
  "nome": "Hotel dos Espelhos",
  "regra": "Espelhos",
  "como": "Entrar num espelho do chão faz você sair pelo outro, com o mesmo embalo.",
  "dica": "O que está atrás do segundo espelho decide onde você para."
 },
 {
  "nome": "Torre do Relógio",
  "regra": "Portões par e ímpar",
  "como": "O portão laranja abre nas jogadas ímpares e o azul nas pares.",
  "dica": "Às vezes vale gastar uma jogada só para acertar a hora."
 },
 {
  "nome": "Ópera das Sombras",
  "regra": "Contrapesos",
  "como": "O botão sobe uma cortina e desce outra.",
  "dica": "Cortina fechada também serve de parede para parar no lugar certo."
 },
 {
  "nome": "Eclipse",
  "regra": "Tudo junto",
  "como": "Peças dos outros mundos voltam misturadas e alguém anda atrás de você.",
  "dica": "Parado, você é alcançado: cada jogada precisa abrir distância ou acabar com a perseguição."
 }
];
export const FASES = [
{"w": 0, "nome": "Bilheteria aberta", "mapa": ["......", "...#..", "...##.", ".#@...", "....#.", ".....#"], "v": [["sombra", 24], ["sombra", 23]], "min": 4},
{"w": 0, "nome": "Sessão das quatro", "mapa": ["......", "##....", ".##...", "......", "#.#@#.", "#.R..."], "v": [["sombra", 35], ["sombra", 22], ["sombra", 5], ["sombra", 19]], "min": 6},
{"w": 0, "nome": "Rolo trocado", "mapa": ["...###", "R..R..", ".#.#@.", ".#...#", "....#.", "......"], "v": [["sombra", 1], ["sombra", 35], ["sombra", 2], ["sombra", 14], ["sombra", 21]], "min": 9},
{"w": 1, "nome": "Primeira chamada", "mapa": [".#....", ".##...", "##....", "TTTTTT", "@.....", "......"], "v": [["sombra", 32], ["sombra", 5], ["vigia", 27, 1]], "min": 5},
{"w": 1, "nome": "Troca de plantão", "mapa": ["......", "#.#...", "@.#.#.", "TTTTTT", "..#...", "...###"], "v": [["sombra", 7], ["vigia", 31, 1], ["vigia", 9, 3]], "min": 8},
{"w": 1, "nome": "Cruzamento", "mapa": ["..T..#", "..T.#@", ".#T...", "..T.#.", "TTTTTT", "#.T..#"], "v": [["vigia", 6, 3], ["vigia", 31, 1], ["vigia", 19, 3], ["sombra", 4]], "min": 10},
{"w": 2, "nome": "Raiz curiosa", "mapa": ["#..@..", "....#.", "..#..c", ".#.#..", ".#.##.", "......"], "v": [["sombra", 30], ["sombra", 6], ["casca", 15]], "min": 6},
{"w": 2, "nome": "Entre cristais", "mapa": ["c....#", ".##...", ".c@...", "...#..", "...#c.", "......"], "v": [["casca", 4], ["casca", 35], ["sombra", 11]], "min": 9},
{"w": 2, "nome": "Jardim fechado", "mapa": ["...c.#", "...@#.", "...#..", "..c.#.", ".#..c.", "......"], "v": [["casca", 8], ["casca", 0], ["vigia", 2, 0], ["sombra", 11]], "min": 13},
{"w": 3, "nome": "Meia volta", "mapa": [".....#", ".....#", "......", ".#....", ".#....", "@...#."], "v": [["sombra", 9], ["sombra", 28], ["molejo", 21, [21, 33]]], "giros": [20], "min": 6},
{"w": 3, "nome": "Pula e gira", "mapa": ["....#.", "......", "#.##..", ".#.@..", "#.....", "......"], "v": [["molejo", 30, [30, 18]], ["molejo", 34, [34, 32]], ["sombra", 0]], "giros": [10, 0], "min": 9},
{"w": 3, "nome": "Realejo", "mapa": ["......", "..#...", "......", "......", ".....#", "#.#..@"], "v": [["realejo", 7, [7, 28, 6]], ["sombra", 0]], "giros": [20, 12], "min": 13},
{"w": 4, "nome": "Maré cheia", "mapa": ["@.....", "^>....", ".^...<", "......", "#.#...", "####.."], "v": [["sombra", 8], ["sombra", 10], ["baiacu", 29]], "min": 6},
{"w": 4, "nome": "Dois espinhos", "mapa": ["......", ".#.<.<", ">...<v", "....#.", ".#.#..", "....@."], "v": [["baiacu", 8], ["baiacu", 23], ["sombra", 20]], "min": 9},
{"w": 4, "nome": "Contracorrente", "mapa": ["v.....", "..>..<", "...v@.", ".<..#.", ".##>..", "<....#"], "v": [["baiacu", 17], ["baiacu", 2], ["baiacu", 14], ["molejo", 32, [32, 34]]], "min": 10},
{"w": 5, "nome": "Passo leve", "mapa": ["#f#..#", "#@f.f.", "..f...", "...#..", "f#.#..", "......"], "v": [["sombra", 12], ["sombra", 15], ["friagem", 31]], "min": 6},
{"w": 5, "nome": "Empurrão", "mapa": ["......", "#.....", ".....f", "@#ff..", "f##o..", "f.f.f."], "v": [["friagem", 1], ["friagem", 16], ["sombra", 35]], "min": 9},
{"w": 5, "nome": "Sem volta", "mapa": [".@....", "f.#...", "f.ff#f", "#...f#", "f.o..f", "....ff"], "v": [["friagem", 27], ["friagem", 25], ["friagem", 4], ["casca", 7]], "min": 13},
{"w": 6, "nome": "Do outro lado", "mapa": [".....1", "@...#.", ".#....", "1.....", "#.#...", "......"], "v": [["sombra", 11], ["sombra", 32], ["reflexo", 22]], "min": 6},
{"w": 6, "nome": "Reflexos", "mapa": [".#.@.#", ".1....", "......", "......", "#.....", "#.1..."], "v": [["reflexo", 17], ["reflexo", 23], ["vigia", 26, 1]], "min": 9},
{"w": 6, "nome": "Madame Lustre", "mapa": ["......", ".@....", "#.....", "....1.", ".1...#", "#....."], "v": [["madame", 35, [35, 6, 10]], ["reflexo", 14]], "min": 13},
{"w": 7, "nome": "Par ou ímpar", "mapa": ["..p#..", "...#q.", "......", "....q@", ".#....", "......"], "v": [["sombra", 19], ["sombra", 1], ["cuco", 29, 2]], "min": 6},
{"w": 7, "nome": "Dois ponteiros", "mapa": ["...#..", ".p....", "..q#..", "....qq", ".#..p.", "....@."], "v": [["cuco", 26, 0], ["cuco", 16, 2], ["sombra", 0]], "min": 9},
{"w": 7, "nome": "Meia-noite em ponto", "mapa": ["..q.@q", "..#..#", ".....#", ".p....", "..p...", ".....#"], "v": [["cuco", 3, 1], ["cuco", 20, 0], ["vigia", 32, 0], ["casca", 29]], "min": 12},
{"w": 8, "nome": "Dueto", "mapa": ["......", "......", "b##..y", "@.....", ".x....", "##..y#"], "v": [["riso", 29], ["pranto", 24]], "min": 5},
{"w": 8, "nome": "Contrapeso", "mapa": ["#..@..", "x..y..", "..y.##", "....y.", "#.xxb.", "##..#."], "v": [["riso", 29], ["pranto", 35], ["sombra", 1]], "min": 8},
{"w": 8, "nome": "Grande final", "mapa": ["#x.#@.", ".....b", ".#....", "b.y.x.", ".y..#.", "x....."], "v": [["riso", 34], ["pranto", 35], ["molejo", 5, [5, 17]], ["vigia", 15, 3]], "min": 10},
{"w": 9, "nome": "Luz acesa", "mapa": ["...#..", "..#...", "...#..", "......", ".....@", ".#.#.."], "v": [["cacaluz", 14], ["sombra", 4], ["sombra", 0]], "min": 8},
{"w": 9, "nome": "Frio e corda", "mapa": ["@f...#", "......", "^..#..", ".....f", "f#.#..", "f....>"], "v": [["cacaluz", 19], ["friagem", 9], ["cuco", 33, 0]], "min": 9},
{"w": 9, "nome": "Penumbra", "mapa": ["..1...", "#.#...", ".....@", "..1...", ".>#.#.", "......"], "v": [["penumbra", 7, [7, 29, 21, 18]], ["cacaluz", 11]], "min": 16},
];
