// Gerado por src/build/montafases.mjs. min e minMoeda = menor número de jogadas, sem e com a moeda, provados por busca em largura. novo = a ideia que só esta fase apresenta. u = o último inimigo e a casa do holofote. ensaio = fora da campanha, sem moeda.
export const MUNDOS = [
 {
  "nome": "Iris Cinema",
  "regra": "Slide",
  "como": "You slide until something stops you. Bump into an enemy to strike.",
  "dica": "Stop next to a Shade and it bolts away. Use that to line it up."
 },
 {
  "nome": "Phantom Platform",
  "regra": "Tracks",
  "como": "Every third move the ghost train runs. Anyone on the tracks is gone, you included.",
  "dica": "Scare a Shade onto the tracks and let the train do the work."
 },
 {
  "nome": "Midnight Greenhouse",
  "regra": "Vines",
  "como": "Vines grab you halfway and give you a new place to stop.",
  "dica": "A Nutshell needs a running start. Stopping right beside it is no use."
 },
 {
  "nome": "Carousel Park",
  "regra": "Turntables",
  "como": "After each move the discs make a quarter turn and carry whoever is on them.",
  "dica": "Enemies ride too, so your aim changes every turn."
 },
 {
  "nome": "Shipwreck Pier",
  "regra": "Currents",
  "como": "Water changes your direction and carries you on.",
  "dica": "One good current can turn three corners in a single move."
 },
 {
  "nome": "Ice Grotto",
  "regra": "Thin ice",
  "como": "Ice breaks once you have crossed it. Fall in a hole and the level is lost.",
  "dica": "Holes work both ways. Scared Shades never look down."
 },
 {
  "nome": "Mirror Hotel",
  "regra": "Mirrors",
  "como": "Step into a floor mirror and you slide out of the other one.",
  "dica": "What waits behind the second mirror decides where you stop."
 },
 {
  "nome": "Clock Tower",
  "regra": "Odd and even gates",
  "como": "Orange gates open on odd moves, blue gates on even ones.",
  "dica": "Sometimes a move spent just to change the hour is a good move."
 },
 {
  "nome": "Shadow Opera",
  "regra": "Counterweights",
  "como": "The button raises one curtain and drops the other.",
  "dica": "A closed curtain is also a wall to stop against."
 },
 {
  "nome": "Eclipse",
  "regra": "Everything at once",
  "como": "Pieces from every world come back together, and something is following you.",
  "dica": "Stand still and you get caught. Every move has to open distance."
 }
];
export const FASES = [
{"id":"1-01","w":0,"n":1,"nome":"Opening Night","novo":"Slide and strike","mapa":["#.....","....#.","..#...","..#.#.",".@....","......"],"v":[["sombra",27],["sombra",29]],"u":["sombra",19],"calmo":1,"moeda":7,"minMoeda":5,"min":5},
{"id":"1-02","w":0,"n":2,"nome":"Boo!","novo":"Stop beside a Shade and it runs away","mapa":["......","......","..@...",".#....",".#...#","..#..#"],"v":[["sombra",11],["sombra",4],["sombra",18]],"u":["sombra",31],"moeda":21,"minMoeda":9,"min":6},
{"id":"1-03","w":0,"n":3,"nome":"Corner Seat","novo":"Scare a Shade into a corner","mapa":["......","#...#.","....#.","......","..@..#","....#."],"v":[["sombra",3],["sombra",24],["sombra",22]],"u":["sombra",32],"moeda":27,"minMoeda":8,"min":6},
{"id":"1-04","w":0,"n":4,"nome":"Crystal Row","novo":"Crystals light a whole row and column","mapa":["##@...",".#...R","...#..",".....R","..#...","......"],"v":[["sombra",33],["sombra",34],["sombra",9],["sombra",4]],"u":["sombra",20],"moeda":12,"minMoeda":9,"min":7},
{"id":"1-05","w":0,"n":5,"nome":"Popcorn","novo":"Shove the popcorn cart one tile","mapa":["#.....","#.....","....#.",".k....","...#..","k....@"],"v":[["sombra",22],["sombra",5],["sombra",4]],"u":["sombra",28],"moeda":33,"minMoeda":8,"min":6},
{"id":"1-06","w":0,"n":6,"nome":"Pass It On","novo":"A running Shade passes the scare on","mapa":["......","......","....@.","...#..","##....","......"],"v":[["sombra",5],["sombra",2],["sombra",8],["sombra",26],["sombra",4]],"u":["sombra",19],"passa":1,"moeda":31,"minMoeda":10,"min":7},
{"id":"1-07","w":0,"n":7,"nome":"Double Feature","novo":"One crystal sets off the next","mapa":[".....#",".....#","##...#","RR....","..@##.","R....."],"v":[["sombra",24],["sombra",10],["sombra",35],["sombra",1],["sombra",33]],"u":["sombra",21],"passa":1,"moeda":31,"minMoeda":9,"min":6},
{"id":"1-08","w":0,"n":8,"nome":"Usher","novo":"Ropes only open the way the arrow points","mapa":["L#....","#..#..","..N#.@","#..N..","......","......"],"v":[["sombra",5],["sombra",32],["sombra",13]],"u":["sombra",20],"passa":1,"moeda":30,"minMoeda":11,"min":8},
{"id":"1-09","w":0,"n":9,"nome":"Bubblegum","novo":"Gum stops a running Shade","mapa":[".g....","......","@..#..",".g.#..","#g....","#..#.."],"v":[["sombra",4],["sombra",26],["sombra",31],["sombra",7]],"u":["sombra",32],"passa":1,"moeda":34,"minMoeda":11,"min":8},
{"id":"1-10","w":0,"n":10,"nome":"Trailer","novo":"Scare two Shades with one stop","mapa":["#.....","......","..#.#.","g...#.","......","..#.@."],"v":[["sombra",24],["sombra",7],["sombra",23],["sombra",10],["sombra",4]],"u":["sombra",29],"passa":1,"moeda":19,"minMoeda":10,"min":9},
{"id":"1-11","w":0,"n":11,"nome":"Reel Change","novo":"The reel door opens when one enemy is left","mapa":["......","..#...","#...#.",".D....","...#..",".#.#.@"],"v":[["sombra",11],["sombra",18],["sombra",5],["sombra",21]],"u":["sombra",0],"passa":1,"moeda":7,"minMoeda":12,"min":10},
{"id":"1-12","w":0,"n":12,"nome":"The End?","novo":"The last one appears where you started","mapa":["......","..#...","@k.L..","#.....","#R....","#..#.g"],"v":[["sombra",7],["sombra",9],["sombra",23],["sombra",17]],"u":["sombra",12],"passa":1,"moeda":32,"minMoeda":15,"min":12},
{"id":"2-01","w":1,"n":1,"ensaio":1,"nome":"Last Train","novo":"The train passes every third move","mapa":["......","..##..","..#...","TTTTTT","##..#.","....@."],"v":[["sombra",4],["sombra",6],["sombra",12]],"u":["vigia",7],"min":7},
{"id":"2-03","w":1,"n":3,"ensaio":1,"nome":"Night Watch","novo":"Watchmen see in a straight line","mapa":["......",".@....",".#....",".#....","....##","####.."],"v":[["sombra",10],["sombra",9],["vigia",12,1]],"u":["vigia",11],"min":8},
{"id":"2-07","w":1,"n":7,"ensaio":1,"nome":"Wrong Number","novo":"Phones call whoever can see them","mapa":["....3.",".#....","...#..","#.#...","@...3.",".##..."],"v":[["sombra",34],["sombra",10],["vigia",13,2]],"u":["vigia",22],"min":8},
{"id":"3-01","w":2,"n":1,"ensaio":1,"nome":"Loose Vines","novo":"Vines stop you mid-slide","mapa":["......","..##..","..##..","c.c...","......",".c@..."],"v":[["sombra",2],["sombra",25],["sombra",11]],"u":["casca",13],"min":6},
{"id":"3-03","w":2,"n":3,"ensaio":1,"nome":"Tough Nut","novo":"Nutshells take two running hits","mapa":["..##..","......","..#@..","#.c#..","......","......"],"v":[["casca",6],["casca",10],["sombra",13]],"u":["casca",5],"min":9},
{"id":"3-05","w":2,"n":5,"ensaio":1,"nome":"Timber!","novo":"Wardrobes topple when you ram them","mapa":[".##...","@.A...",".....A","......","#.....",".....#"],"v":[["sombra",11],["sombra",22],["casca",25]],"u":["casca",12],"min":8},
{"id":"4-01","w":3,"n":1,"ensaio":1,"nome":"Round and Round","novo":"Turntables carry everyone","mapa":["......","..@...","......","#....#","...#..",".#...."],"v":[["sombra",1],["sombra",0],["sombra",22]],"u":["molejo",24],"giros":[0],"min":8},
{"id":"4-03","w":3,"n":3,"ensaio":1,"nome":"Jack Jump","novo":"Springjacks hop between two tiles","mapa":["......",".#....",".@....",".#....","...#.#","......"],"v":[["molejo",9,[9,21]],["molejo",4,[4,16]],["sombra",33]],"u":["molejo",20],"giros":[10],"min":9},
{"id":"4-12","w":3,"n":12,"ensaio":1,"nome":"The Organ Grinder","novo":"Boss: three hits, and the discs reverse","mapa":["......","#...#.",".#..#.","......",".@....","......"],"v":[["realejo",28,[28,8,22]],["sombra",4]],"giros":[1,24],"min":11},
{"id":"5-01","w":4,"n":1,"ensaio":1,"nome":"Rip Current","novo":"Currents bend your path","mapa":[">..v##","<...#.","....<.",".#.@^.","^..##.","......"],"v":[["sombra",33],["sombra",7],["sombra",12]],"u":["baiacu",11],"min":8},
{"id":"5-03","w":4,"n":3,"ensaio":1,"nome":"Short Fuse","novo":"Puffers spike up on even moves","mapa":["..@...",".#.#..","<#>..v","......","#.....","..^<.#"],"v":[["baiacu",25],["baiacu",0],["sombra",6]],"u":["baiacu",16],"min":10},
{"id":"5-04","w":4,"n":4,"ensaio":1,"nome":"Nine Lives","novo":"Never bump into the cat","mapa":["...>#.","#.....","...@..","......",".v##..","......"],"v":[["sombra",29],["sombra",34],["sombra",31],["gato",13]],"u":["baiacu",16],"min":10},
{"id":"6-01","w":5,"n":1,"ensaio":1,"nome":"Thin Ice","novo":"Ice breaks behind you","mapa":["....#f","f...f.",".f###.","f#.#.f","..f.@.","...ff."],"v":[["sombra",24],["sombra",32],["sombra",35]],"u":["friagem",31],"min":8},
{"id":"6-03","w":5,"n":3,"ensaio":1,"nome":"Cold Shoulder","novo":"Chills slide away when hit","mapa":["..f...",".#..@.","##..f.","..f...",".f#f..","......"],"v":[["friagem",28],["friagem",24],["sombra",29]],"u":["friagem",1],"min":8},
{"id":"6-04","w":5,"n":4,"ensaio":1,"nome":"Mind the Gap","novo":"Scare Shades into the holes","mapa":["...f..","@.#f#.",".o....","..o...","###f..","o..f.#"],"v":[["sombra",19],["sombra",1],["sombra",32],["sombra",4]],"u":["friagem",17],"min":9},
{"id":"7-01","w":6,"n":1,"ensaio":1,"nome":"Room Service","novo":"Mirrors move you across the board","mapa":["...1..",".#....","#.....","###...","....1@","....#."],"v":[["sombra",27],["sombra",31],["sombra",1]],"u":["reflexo",16],"min":8},
{"id":"7-03","w":6,"n":3,"ensaio":1,"nome":"Copycat","novo":"Copycats mirror your moves","mapa":[".#.#@.",".....#","1.....",".#....","....1.","......"],"v":[["reflexo",20],["reflexo",7],["sombra",27]],"u":["reflexo",31],"min":10},
{"id":"7-12","w":6,"n":12,"ensaio":1,"nome":"Madame Chandelier","novo":"Boss: falling chandeliers become walls","mapa":[".....#","....1.","#....#","......","..@...","1....."],"v":[["madame",19,[19,4,7]],["reflexo",0]],"min":12},
{"id":"8-01","w":7,"n":1,"ensaio":1,"nome":"Odd and Even","novo":"Gates open on odd or even moves","mapa":[".....@","....#q",".#....",".....#","..#...","p.pq.#"],"v":[["sombra",28],["sombra",25],["sombra",20]],"u":["cuco",9],"min":8},
{"id":"8-03","w":7,"n":3,"ensaio":1,"nome":"Cuckoo","novo":"Cuckoos march back and forth","mapa":[".....@","...p..","#..#q.","##....","......","......"],"v":[["cuco",1,1],["cuco",24,2],["sombra",25]],"u":["cuco",20],"min":10},
{"id":"8-04","w":7,"n":4,"ensaio":1,"nome":"Lights Out","novo":"Lights off: nobody sees, nobody runs","mapa":[".#...#","......",".#...#","l.....","...@..","..l..#"],"v":[["vigia",9,0],["vigia",2,3],["sombra",30],["cuco",12,2]],"u":["cuco",21],"min":10},
{"id":"9-01","w":8,"n":1,"ensaio":1,"nome":"Curtain Call","novo":"Buttons swap the curtains","mapa":["...x..",".##y@.","x#b.y.","......",".y....","..b..."],"v":[["sombra",35],["sombra",1],["sombra",33]],"u":["riso",31],"min":6},
{"id":"9-03","w":8,"n":3,"ensaio":1,"nome":"Laugh Now, Cry Later","novo":"Drop both twins back to back","mapa":[".@##..","#....b",".x....","##....","......",".y...."],"v":[["riso",23],["pranto",5],["sombra",17]],"u":["pranto",27],"min":10},
{"id":"9-04","w":8,"n":4,"ensaio":1,"nome":"Trapeze","novo":"Trampolines throw you over one tile","mapa":["......","...j..","#...#j",".....#","@j....",".#..##"],"v":[["riso",2],["pranto",4],["sombra",32]],"u":["riso",28],"min":10},
{"id":"10-01","w":9,"n":1,"ensaio":1,"nome":"The Light Eater","novo":"The Snuffer walks after you","mapa":[".#....","......","...#..",".#..#.","....@.","......"],"v":[["cacaluz",32],["sombra",8],["sombra",18]],"u":["cacaluz",34],"min":9},
{"id":"10-02","w":9,"n":2,"ensaio":1,"nome":"Echo","novo":"Records leave an echo it chases","mapa":["..###.","....@.","......","..e...","#.....","...e.."],"v":[["cacaluz",32],["sombra",1],["sombra",26]],"u":["cacaluz",16],"min":11},
{"id":"10-12","w":9,"n":12,"ensaio":1,"nome":"Penumbra","novo":"Boss: four hits, and it hunts you","mapa":[".#1...","@#l...","......","......","..#...","e1...."],"v":[["penumbra",21,[21,5,9,32]],["cacaluz",27]],"min":13},
{"id":"T1-01","w":0,"n":1,"virada":1,"nome":"Double Exposure","novo":"Floor mirrors and a Watchman crash the cinema","mapa":["..N..1","##....","R.....",".....#","k.g#..","....1@"],"v":[["sombra",17],["sombra",10],["sombra",25],["vigia",20,0]],"u":["vigia",18],"passa":1,"moeda":33,"minMoeda":14,"min":12}
];
