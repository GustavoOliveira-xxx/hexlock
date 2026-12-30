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
{"id":"2-01","w":1,"n":1,"nome":"Last Train","novo":"The train runs every third move","mapa":["...##.","TTTTTT","...@..",".....#",".#....",".#...#"],"v":[["sombra",33],["sombra",28],["sombra",26]],"u":["sombra",18],"passa":1,"moeda":22,"minMoeda":9,"min":6},
{"id":"2-02","w":1,"n":2,"nome":"All Aboard","novo":"Scare Shades onto the tracks","mapa":[".#.T#.","...T##","#.#T.@","...T#.","...T..","...T.."],"v":[["sombra",19],["sombra",32],["sombra",8],["sombra",26]],"u":["sombra",34],"passa":1,"moeda":16,"minMoeda":10,"min":8},
{"id":"2-03","w":1,"n":3,"nome":"Night Watch","novo":"Watchmen see in a straight line","mapa":["....#.","....#.","......","@.....","##.#..",".....#"],"v":[["sombra",9],["sombra",1],["vigia",20,3]],"u":["sombra",29],"passa":1,"moeda":13,"minMoeda":10,"min":7},
{"id":"2-04","w":1,"n":4,"nome":"Suitcases","novo":"A suitcase blocks the view","mapa":["...@..",".#.k.#","....#.","k..#..","......","......"],"v":[["sombra",14],["sombra",19],["vigia",26,3]],"u":["vigia",0],"passa":1,"moeda":15,"minMoeda":9,"min":7},
{"id":"2-05","w":1,"n":5,"nome":"Shift Change","novo":"A Shade that bumps a Watchman turns him around","mapa":["......","@..#..",".#....","......","......","#..###"],"v":[["sombra",27],["sombra",23],["sombra",25],["vigia",5,0]],"u":["vigia",24],"passa":1,"moeda":8,"minMoeda":9,"min":8},
{"id":"2-06","w":1,"n":6,"nome":"Crossing","novo":"Two tracks, one timetable","mapa":["..T#.#","..T...","TTTTTT","..T.#.","#.T..@","..T#.."],"v":[["sombra",10],["sombra",25],["sombra",19],["sombra",7],["vigia",28,0]],"u":["sombra",0],"passa":1,"moeda":21,"minMoeda":10,"min":8},
{"id":"2-07","w":1,"n":7,"nome":"Wrong Number","novo":"Phones call whoever can see them","mapa":["##....","......","#.....","#....#","33....","@..##."],"v":[["sombra",27],["sombra",19],["vigia",7,2]],"u":["vigia",17],"passa":1,"moeda":3,"minMoeda":10,"min":8},
{"id":"2-08","w":1,"n":8,"nome":"Hold the Line","novo":"Call someone onto the tracks","mapa":["#....#","#.....",".3..#.","TTTTTT",".....3","@....."],"v":[["sombra",12],["sombra",27],["sombra",25],["vigia",14,0]],"u":["sombra",15],"passa":1,"moeda":4,"minMoeda":12,"min":9},
{"id":"2-09","w":1,"n":9,"nome":"Turnstile","novo":"It lets you through once, then locks","mapa":[".#t@..","..t.t.","......","##....","#.....","......"],"v":[["sombra",15],["sombra",31],["sombra",34],["sombra",22]],"u":["sombra",27],"passa":1,"moeda":12,"minMoeda":12,"min":9},
{"id":"2-10","w":1,"n":10,"nome":"Express","novo":"This train runs every second move","mapa":["......","#.....","TTTTTT",".#.@..","...#.#","....#."],"v":[["sombra",32],["sombra",10],["sombra",11],["vigia",1,2]],"u":["vigia",5],"passa":1,"trem":2,"moeda":9,"minMoeda":11,"min":9},
{"id":"2-11","w":1,"n":11,"nome":"Party Line","novo":"Three phones ring together","mapa":["......",".....#","3@...#","..3..#","...##.",".3...."],"v":[["sombra",21],["sombra",6],["sombra",30],["vigia",16,1],["vigia",2,3]],"u":["vigia",19],"passa":1,"moeda":3,"minMoeda":12,"min":9},
{"id":"2-12","w":1,"n":12,"nome":"Lost Property","novo":"The last one gets off the train","mapa":["...t..","TTTTTT","t.....",".k...@","..#.#.","....#."],"v":[["sombra",0],["sombra",32],["sombra",27],["vigia",1,3]],"u":["vigia",7],"passa":1,"uTrem":1,"moeda":29,"minMoeda":14,"min":12},
{"id":"3-01","w":2,"n":1,"nome":"Loose Vines","novo":"Vines stop you mid-slide","mapa":["..#...","...#..","..@..c",".#c...",".#.#..","......"],"v":[["sombra",21],["sombra",30],["sombra",12]],"u":["sombra",35],"passa":1,"moeda":1,"minMoeda":9,"min":6},
{"id":"3-02","w":2,"n":2,"nome":"Tangled","novo":"Vines catch running Shades too","mapa":[".....#","......","...@.#","c..###","....c.","c..#c."],"v":[["sombra",6],["sombra",0],["sombra",19],["sombra",10]],"u":["sombra",31],"passa":1,"moeda":11,"minMoeda":10,"min":8},
{"id":"3-03","w":2,"n":3,"nome":"Tough Nut","novo":"Nutshells take two running hits","mapa":["#....#","......",".##...",".##...","#...@.",".....#"],"v":[["casca",11],["casca",9],["sombra",16]],"u":["casca",32],"passa":1,"moeda":7,"minMoeda":11,"min":9},
{"id":"3-04","w":2,"n":4,"nome":"Sprinkler","novo":"Cross the sprinkler and wet soil grows vines","mapa":["..m...",".....m","....#@",".h..##","#.....",".#.m.."],"v":[["sombra",7],["sombra",8],["sombra",5],["casca",0]],"u":["casca",26],"passa":1,"moeda":9,"minMoeda":12,"min":9},
{"id":"3-05","w":2,"n":5,"nome":"Timber!","novo":"Wardrobes topple when you ram them","mapa":[".#....","...A..",".....#","#.A@..","......","#....."],"v":[["sombra",8],["sombra",29],["casca",3]],"u":["casca",31],"passa":1,"moeda":11,"minMoeda":11,"min":9},
{"id":"3-06","w":2,"n":6,"nome":"Bridge","novo":"A fallen wardrobe covers a hole","mapa":["..A...","...##.",".....o",".oA.@#","......",".o...."],"v":[["sombra",18],["sombra",6],["sombra",1],["casca",0]],"u":["casca",25],"passa":1,"moeda":34,"minMoeda":12,"min":9},
{"id":"3-07","w":2,"n":7,"nome":"Snack Time","novo":"The plant eats whoever stops at its mouth","mapa":[".P.P..","..#...","..#..@","#....#",".#.#.#","......"],"v":[["sombra",13],["sombra",20],["sombra",15],["casca",4]],"u":["sombra",34],"passa":1,"boca":[[3,0],[1,2]],"moeda":5,"minMoeda":10,"min":8},
{"id":"3-08","w":2,"n":8,"nome":"Feeding Hour","novo":"Scare Shades into the plant","mapa":["....@#","......","##..c.","......","...P.P","##...."],"v":[["sombra",20],["sombra",2],["sombra",32],["sombra",21],["sombra",17]],"u":["sombra",10],"passa":1,"boca":[[29,1],[27,0]],"moeda":35,"minMoeda":10,"min":8},
{"id":"3-09","w":2,"n":9,"nome":"Pollen","novo":"Pollen hides you for two moves","mapa":["@....#","#.#...","....n.",".#....","....#n","......"],"v":[["sombra",14],["sombra",21],["vigia",32,0],["vigia",30,3]],"u":["vigia",34],"passa":1,"moeda":9,"minMoeda":13,"min":10},
{"id":"3-10","w":2,"n":10,"nome":"Overgrown","novo":"A new vine grows after every move","mapa":[".#....","....#.",".#....","......","......","@....."],"v":[["sombra",8],["sombra",9],["sombra",18],["casca",26]],"u":["casca",4],"passa":1,"cresce":[24,23,12,35,14,15,21,31,16,6,22,33],"moeda":22,"minMoeda":12,"min":10},
{"id":"3-11","w":2,"n":11,"nome":"Shell Game","novo":"A cracked Nutshell runs like a Shade","mapa":[".##...","......","c.....","......","......","#c##.@"],"v":[["casca",13],["casca",20],["casca",11]],"u":["casca",24],"passa":1,"casca":1,"moeda":6,"minMoeda":13,"min":11},
{"id":"3-12","w":2,"n":12,"nome":"Greenhouse Effect","novo":"Drop a wardrobe on a crystal","mapa":["......","##Ac..","...@..",".#..#A","R#...R","c....."],"v":[["sombra",0],["sombra",35],["sombra",20],["casca",27]],"u":["casca",21],"passa":1,"casca":1,"moeda":28,"minMoeda":13,"min":12},
{"id":"4-01","w":3,"n":1,"nome":"Round and Round","novo":"Turntables carry everyone a quarter turn","mapa":[".#....",".#....","@.....","#...#.","#..#..","......"],"v":[["sombra",11],["sombra",10],["sombra",4]],"u":["sombra",20],"giros":[4],"passa":1,"moeda":33,"minMoeda":9,"min":6},
{"id":"4-02","w":3,"n":2,"nome":"Hitch a Ride","novo":"Ride the disc where sliding cannot take you","mapa":[".....#","...#..","......","......","###.@#","......"],"v":[["sombra",16],["sombra",6],["sombra",19],["sombra",3]],"u":["sombra",14],"giros":[16],"passa":1,"moeda":27,"minMoeda":9,"min":7},
{"id":"4-03","w":3,"n":3,"nome":"Jack Jump","novo":"Springjacks hop between two tiles","mapa":["......","..##.#","#....#","......","....#.",".#..@."],"v":[["molejo",19,[19,21]],["molejo",27,[27,29]],["sombra",26]],"u":["molejo",2],"passa":1,"moeda":5,"minMoeda":11,"min":9},
{"id":"4-04","w":3,"n":4,"nome":"Balloon","novo":"A popped balloon scares its whole row and column","mapa":["..@...","a.....","a.....","##.#..","..#...","..##.."],"v":[["sombra",28],["sombra",13],["sombra",35],["sombra",9]],"u":["sombra",1],"passa":1,"moeda":20,"minMoeda":10,"min":8},
{"id":"4-05","w":3,"n":5,"nome":"Counter Spin","novo":"Two discs, opposite ways","mapa":["......","....#.","......","......","##..@.","....#."],"v":[["sombra",32],["sombra",19],["sombra",6],["molejo",2,[2,0]]],"u":["molejo",31],"giros":[12,26],"passa":1,"contra":[26],"moeda":27,"minMoeda":11,"min":9},
{"id":"4-06","w":3,"n":6,"nome":"Ring Toss","novo":"A ring holds the next Shade that would run","mapa":["#..#..","@...#.","##...#","......","...r..",".r...."],"v":[["sombra",34],["sombra",32],["sombra",15],["sombra",26]],"u":["molejo",28],"passa":1,"moeda":25,"minMoeda":10,"min":9},
{"id":"4-07","w":3,"n":7,"nome":"Ferris Wheel","novo":"Cabins swap places every second move","mapa":["#.....","#..##.","..#...","...@..","...#.#","......"],"v":[["sombra",26],["sombra",17],["sombra",12],["molejo",3,[3,1]]],"u":["sombra",11],"passa":1,"roda":[5,24],"moeda":35,"minMoeda":12,"min":9},
{"id":"4-08","w":3,"n":8,"nome":"Cotton Candy","novo":"Soft stop, and nobody gets scared","mapa":["......","......",".....d","......","@.#d..","..#.#."],"v":[["sombra",21],["sombra",0],["sombra",16],["sombra",5]],"u":["molejo",19],"passa":1,"moeda":25,"minMoeda":10,"min":8},
{"id":"4-09","w":3,"n":9,"nome":"Bumper Cars","novo":"The bumper car copies your direction","mapa":["...#.#",".#.#..","...@..","......","#.....","u....."],"v":[["sombra",25],["sombra",34],["sombra",8],["molejo",33,[33,35]]],"u":["sombra",2],"passa":1,"moeda":4,"minMoeda":12,"min":9},
{"id":"4-10","w":3,"n":10,"nome":"Fun House","novo":"Springjacks on a turntable","mapa":[".#.#..","......","#.....","....@.","......","......"],"v":[["molejo",24,[24,26]],["molejo",25,[25,13]],["sombra",19],["sombra",2]],"u":["molejo",9],"giros":[24],"passa":1,"moeda":0,"minMoeda":14,"min":11},
{"id":"4-11","w":3,"n":11,"nome":"Closing Time","novo":"The discs stop when two are left","mapa":["...#..",".#....","......","....#.",".#....","@d...."],"v":[["sombra",29],["sombra",16],["sombra",1],["sombra",20],["sombra",18]],"u":["molejo",28],"giros":[20,9],"passa":1,"contra":[9],"para":1,"moeda":10,"minMoeda":13,"min":11},
{"id":"4-12","w":3,"n":12,"nome":"The Organ Grinder","novo":"Boss: three hits, and the discs reverse","mapa":["......","......",".....r",".....@","......",".#..##"],"v":[["realejo",8,[8,2,16]],["sombra",32],["sombra",26]],"giros":[0,26],"passa":1,"moeda":15,"minMoeda":16,"min":14},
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
