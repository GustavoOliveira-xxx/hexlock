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
{"id":"1-01","w":0,"n":1,"nome":"Opening Night","novo":"Slide and strike","mapa":["..#...","..#...",".#....","....@.",".#....","#....."],"v":[["sombra",34],["sombra",27]],"u":["sombra",23],"calmo":1,"moeda":19,"minMoeda":6,"min":4},
{"id":"1-02","w":0,"n":2,"nome":"Boo!","novo":"Stop beside a Shade and it runs away","mapa":["...#..",".#....","..#...","...#..",".#....",".#..@."],"v":[["sombra",27],["sombra",26]],"u":["sombra",8],"moeda":16,"minMoeda":8,"min":6},
{"id":"1-03","w":0,"n":3,"nome":"Corner Seat","novo":"Scare a Shade into a corner","mapa":["##...#","......",".@..#.",".##..#","......","......"],"v":[["sombra",34],["sombra",21],["sombra",32]],"u":["sombra",22],"moeda":7,"minMoeda":8,"min":6},
{"id":"1-04","w":0,"n":4,"nome":"Crystal Row","novo":"Crystals light a whole row and column","mapa":["......","...#..","..#.#@",".#...R","..##.R","..#..."],"v":[["sombra",21],["sombra",7],["sombra",4],["sombra",22]],"u":["sombra",11],"moeda":12,"minMoeda":9,"min":7},
{"id":"1-05","w":0,"n":5,"nome":"Popcorn","novo":"Shove the popcorn cart one tile","mapa":[".#....","...@..","#..k..",".#..##","#.....","#....."],"v":[["sombra",16],["sombra",26],["sombra",14]],"u":["sombra",2],"moeda":5,"minMoeda":8,"min":6},
{"id":"1-06","w":0,"n":6,"nome":"Pass It On","novo":"A running Shade passes the scare on","mapa":["...#..",".@....","...#.#","#.....",".#....","..#..."],"v":[["sombra",28],["sombra",4],["sombra",22],["sombra",14],["sombra",20]],"u":["sombra",2],"passa":1,"moeda":5,"minMoeda":11,"min":8},
{"id":"1-07","w":0,"n":7,"nome":"Double Feature","novo":"One crystal sets off the next","mapa":[".R....","..#.#.","..@...",".R...R","....#.",".....#"],"v":[["sombra",34],["sombra",24],["sombra",6],["sombra",21],["sombra",22]],"u":["sombra",17],"passa":1,"moeda":13,"minMoeda":9,"min":6},
{"id":"1-08","w":0,"n":8,"nome":"Usher","novo":"Ropes only open the way the arrow points","mapa":["L...#.",".Z....","......","#.#...","L#@.#.","......"],"v":[["sombra",21],["sombra",6],["sombra",14]],"u":["sombra",8],"passa":1,"moeda":16,"minMoeda":10,"min":8},
{"id":"1-09","w":0,"n":9,"nome":"Bubblegum","novo":"Gum stops a running Shade","mapa":["......",".##.@.","g.#...","...#.g",".....#",".g...."],"v":[["sombra",15],["sombra",20],["sombra",17],["sombra",33]],"u":["sombra",4],"passa":1,"moeda":30,"minMoeda":10,"min":8},
{"id":"1-10","w":0,"n":10,"nome":"Trailer","novo":"Scare two Shades with one stop","mapa":["......","...g.#",".#....",".#...R","..@..#","......"],"v":[["sombra",31],["sombra",33],["sombra",28],["sombra",0],["sombra",16]],"u":["sombra",12],"passa":1,"moeda":5,"minMoeda":10,"min":8},
{"id":"1-11","w":0,"n":11,"nome":"Reel Change","novo":"The reel door opens when one enemy is left","mapa":["......","#.....",".#.#.#",".....#","...DD.",".@...."],"v":[["sombra",34],["sombra",22],["sombra",26],["sombra",35]],"u":["sombra",25],"passa":1,"moeda":16,"minMoeda":12,"min":10},
{"id":"1-12","w":0,"n":12,"nome":"The End?","novo":"The last one appears where you started","mapa":["..#@#.","..#...",".....#",".....g","...k..",".N...."],"v":[["sombra",29],["sombra",22],["sombra",1],["sombra",0]],"u":["sombra",3],"passa":1,"moeda":11,"minMoeda":15,"min":12},
{"id":"2-01","w":1,"n":1,"nome":"Last Train","novo":"The train runs every third move","mapa":["#.....","#.....","TTTTTT",".@.###","#.....","......"],"v":[["sombra",10],["sombra",3],["sombra",30]],"u":["sombra",2],"passa":1,"moeda":35,"minMoeda":9,"min":7},
{"id":"2-02","w":1,"n":2,"nome":"All Aboard","novo":"Scare Shades onto the tracks","mapa":["....#.",".#....",".#.@##","TTTTTT","..#...","#....."],"v":[["sombra",1],["sombra",28],["sombra",34],["sombra",25]],"u":["sombra",33],"passa":1,"moeda":14,"minMoeda":10,"min":7},
{"id":"2-03","w":1,"n":3,"nome":"Night Watch","novo":"Watchmen see in a straight line","mapa":["@...#.","......","#.#..#","......","..#...","#....."],"v":[["sombra",9],["sombra",7],["vigia",15,2]],"u":["sombra",35],"passa":1,"moeda":29,"minMoeda":11,"min":8},
{"id":"2-04","w":1,"n":4,"nome":"Suitcases","novo":"A suitcase blocks the view","mapa":["@.....","......",".#..#.","k...##",".....#","...k.."],"v":[["sombra",25],["sombra",20],["vigia",14,1]],"u":["vigia",6],"passa":1,"moeda":5,"minMoeda":11,"min":9},
{"id":"2-05","w":1,"n":5,"nome":"Shift Change","novo":"A Shade that bumps a Watchman turns him around","mapa":[".....#","...#.#","......",".@#...","......","......"],"v":[["sombra",31],["sombra",32],["sombra",29],["vigia",34,1]],"u":["vigia",25],"passa":1,"moeda":15,"minMoeda":12,"min":9},
{"id":"2-06","w":1,"n":6,"nome":"Crossing","novo":"Two tracks, one timetable","mapa":[".T.@.#",".T....",".T..#.",".T#...","TTTTTT","#T...."],"v":[["sombra",18],["sombra",6],["sombra",35],["sombra",17],["vigia",34,0]],"u":["sombra",4],"passa":1,"moeda":12,"minMoeda":12,"min":9},
{"id":"2-07","w":1,"n":7,"nome":"Wrong Number","novo":"Phones call whoever can see them","mapa":[".3....","..##..","......","......",".##@..",".#.3.."],"v":[["sombra",34],["sombra",19],["vigia",22,2]],"u":["vigia",15],"passa":1,"moeda":18,"minMoeda":10,"min":9},
{"id":"2-08","w":1,"n":8,"nome":"Hold the Line","novo":"Call someone onto the tracks","mapa":[".###..","....3@","..##..",".....3","TTTTTT","#...#."],"v":[["sombra",9],["sombra",7],["sombra",35],["vigia",4,2]],"u":["sombra",22],"passa":1,"moeda":12,"minMoeda":13,"min":10},
{"id":"2-09","w":1,"n":9,"nome":"Turnstile","novo":"It lets you through once, then locks","mapa":["......","..t.@.","....t#","..#.#.",".t....","##...#"],"v":[["sombra",6],["sombra",21],["sombra",15],["sombra",26]],"u":["sombra",23],"passa":1,"moeda":5,"minMoeda":12,"min":10},
{"id":"2-10","w":1,"n":10,"nome":"Express","novo":"This train runs every second move","mapa":["......","..@...","......","TTTTTT","#...#.","....##"],"v":[["sombra",27],["sombra",15],["sombra",1],["vigia",25,3]],"u":["vigia",13],"passa":1,"trem":2,"moeda":29,"minMoeda":12,"min":10},
{"id":"2-11","w":1,"n":11,"nome":"Party Line","novo":"Three phones ring together","mapa":["......","......",".....@","...3..",".##33.",".#...#"],"v":[["sombra",20],["sombra",3],["sombra",4],["vigia",1,2],["vigia",18,1]],"u":["vigia",14],"passa":1,"moeda":13,"minMoeda":13,"min":10},
{"id":"2-12","w":1,"n":12,"nome":"Lost Property","novo":"The last one gets off the train","mapa":[".#....","#.....",".#@...","TTTTTT",".k...#","t.t..#"],"v":[["sombra",12],["sombra",9],["sombra",24],["vigia",3,3]],"u":["vigia",21],"passa":1,"uTrem":1,"moeda":4,"minMoeda":15,"min":13},
{"id":"3-01","w":2,"n":1,"nome":"Loose Vines","novo":"Vines stop you mid-slide","mapa":[".#@...","#....#","..c...","...#..","..c.c.","......"],"v":[["sombra",27],["sombra",17],["sombra",10]],"u":["sombra",24],"passa":1,"moeda":5,"minMoeda":9,"min":7},
{"id":"3-02","w":2,"n":2,"nome":"Tangled","novo":"Vines catch running Shades too","mapa":["..c..#",".c.###","...#..","..@.#.",".c....",".c...."],"v":[["sombra",28],["sombra",13],["sombra",0],["sombra",17]],"u":["sombra",35],"passa":1,"moeda":33,"minMoeda":10,"min":9},
{"id":"3-03","w":2,"n":3,"nome":"Tough Nut","novo":"Nutshells take two running hits","mapa":["....#.",".#....",".....#","....c.",".#..@.","###..."],"v":[["casca",8],["casca",19],["sombra",6]],"u":["casca",12],"passa":1,"moeda":11,"minMoeda":13,"min":10},
{"id":"3-04","w":2,"n":4,"nome":"Sprinkler","novo":"Cross the sprinkler and wet soil grows vines","mapa":["..@.##",".h.##.","...m..","......","..m..#","..#..."],"v":[["sombra",0],["sombra",22],["sombra",31],["casca",8]],"u":["casca",19],"passa":1,"moeda":12,"minMoeda":13,"min":10},
{"id":"3-05","w":2,"n":5,"nome":"Timber!","novo":"Wardrobes topple when you ram them","mapa":["....#A","A#.#..","...#..","....A.","..@...","...#.."],"v":[["sombra",19],["sombra",13],["casca",16]],"u":["casca",28],"passa":1,"moeda":10,"minMoeda":12,"min":9},
{"id":"3-06","w":2,"n":6,"nome":"Bridge","novo":"A fallen wardrobe covers a hole","mapa":["#...#.","....o.",".o..A.",".@....","#A...#",".o...."],"v":[["sombra",34],["sombra",22],["sombra",33],["casca",7]],"u":["casca",20],"passa":1,"moeda":12,"minMoeda":12,"min":10},
{"id":"3-07","w":2,"n":7,"nome":"Snack Time","novo":"The plant eats whoever stops at its mouth","mapa":["##.##.",".#....","......","@.#...","..P...","......"],"v":[["sombra",33],["sombra",15],["sombra",25],["casca",6]],"u":["sombra",5],"passa":1,"boca":[[26,2]],"moeda":10,"minMoeda":12,"min":9},
{"id":"3-08","w":2,"n":8,"nome":"Feeding Hour","novo":"Scare Shades into the plant","mapa":["....P.","c.....","P....#",".....#","#.....","@..###"],"v":[["sombra",22],["sombra",27],["sombra",26],["sombra",2],["sombra",21]],"u":["sombra",0],"passa":1,"boca":[[4,0],[12,2]],"moeda":5,"minMoeda":12,"min":9},
{"id":"3-09","w":2,"n":9,"nome":"Pollen","novo":"Pollen hides you for two moves","mapa":[".....@","......","....#n","..n...","...#..","##n..#"],"v":[["sombra",26],["sombra",28],["vigia",6,3],["vigia",8,2]],"u":["vigia",4],"passa":1,"moeda":22,"minMoeda":12,"min":11},
{"id":"3-10","w":2,"n":10,"nome":"Overgrown","novo":"A new vine grows after every move","mapa":["......","......","......","@..#..","....#.","#....."],"v":[["sombra",20],["sombra",14],["sombra",11],["casca",10]],"u":["casca",15],"passa":1,"cresce":[8,16,23,0,4,35,24,27,31,22,12,32],"moeda":22,"minMoeda":12,"min":10},
{"id":"3-11","w":2,"n":11,"nome":"Shell Game","novo":"A cracked Nutshell runs like a Shade","mapa":[".....c","...@..","....c.","..#...","..##..",".....#"],"v":[["casca",19],["casca",22],["casca",8]],"u":["casca",3],"passa":1,"casca":1,"moeda":15,"minMoeda":14,"min":12},
{"id":"3-12","w":2,"n":12,"nome":"Greenhouse Effect","novo":"Drop a wardrobe on a crystal","mapa":["RA....",".##...","......","..A.c.",".##c..",".#.R.@"],"v":[["sombra",28],["sombra",24],["sombra",17],["casca",3]],"u":["casca",9],"passa":1,"casca":1,"moeda":32,"minMoeda":14,"min":12},
{"id":"4-01","w":3,"n":1,"nome":"Round and Round","novo":"Turntables carry everyone a quarter turn","mapa":["...#.#","@...#.","...#..","......","......","#....."],"v":[["sombra",21],["sombra",18],["sombra",19]],"u":["sombra",16],"giros":[18],"passa":1,"moeda":13,"minMoeda":9,"min":7},
{"id":"4-02","w":3,"n":2,"nome":"Hitch a Ride","novo":"Ride the disc where sliding cannot take you","mapa":["......",".....@","..#...","#...#.","......",".....#"],"v":[["sombra",9],["sombra",16],["sombra",15],["sombra",20]],"u":["sombra",8],"giros":[9],"passa":1,"moeda":26,"minMoeda":11,"min":9},
{"id":"4-03","w":3,"n":3,"nome":"Jack Jump","novo":"Springjacks hop between two tiles","mapa":["..#..#",".#.#..","......","....#.","....@.","#....."],"v":[["molejo",20,[20,8]],["molejo",16,[16,14]],["sombra",32]],"u":["molejo",23],"passa":1,"moeda":24,"minMoeda":12,"min":10},
{"id":"4-04","w":3,"n":4,"nome":"Balloon","novo":"A popped balloon scares its whole row and column","mapa":["..a...","...#..","#.@...","......","#.#...","....a."],"v":[["sombra",17],["sombra",4],["sombra",32],["sombra",33]],"u":["sombra",18],"passa":1,"moeda":11,"minMoeda":10,"min":8},
{"id":"4-05","w":3,"n":5,"nome":"Counter Spin","novo":"Two discs, opposite ways","mapa":["#...##","..#...","......",".@..#.","......","....#."],"v":[["sombra",10],["sombra",11],["sombra",28],["molejo",1,[1,3]]],"u":["molejo",35],"giros":[10,14],"passa":1,"contra":[14],"moeda":30,"minMoeda":12,"min":10},
{"id":"4-06","w":3,"n":6,"nome":"Ring Toss","novo":"A ring holds the next Shade that would run","mapa":[".#...#",".#...#","......","@#....","....r.",".....r"],"v":[["sombra",17],["sombra",25],["sombra",15],["sombra",22]],"u":["molejo",20],"passa":1,"moeda":3,"minMoeda":11,"min":8},
{"id":"4-07","w":3,"n":7,"nome":"Ferris Wheel","novo":"Cabins swap places every second move","mapa":["#.....","......","#..@..",".##...","....#.","..#..."],"v":[["sombra",4],["sombra",23],["sombra",26],["molejo",8,[8,10]]],"u":["sombra",2],"passa":1,"roda":[17,24],"moeda":31,"minMoeda":12,"min":10},
{"id":"4-08","w":3,"n":8,"nome":"Cotton Candy","novo":"Soft stop, and nobody gets scared","mapa":["#.....","......","..d..d","#@#d..","....#.","......"],"v":[["sombra",34],["sombra",35],["sombra",8],["sombra",16]],"u":["molejo",29],"passa":1,"moeda":24,"minMoeda":13,"min":10},
{"id":"4-09","w":3,"n":9,"nome":"Bumper Cars","novo":"The bumper car copies your direction","mapa":["....#.",".#....","..#u..","....#.","@.....","......"],"v":[["sombra",31],["sombra",13],["sombra",10],["molejo",3,[3,1]]],"u":["sombra",16],"passa":1,"moeda":17,"minMoeda":11,"min":10},
{"id":"4-10","w":3,"n":10,"nome":"Fun House","novo":"Springjacks on a turntable","mapa":["......",".@....","..#...","....#.","......","..##.."],"v":[["molejo",35,[35,23]],["molejo",27,[27,15]],["sombra",21],["sombra",17]],"u":["molejo",10],"giros":[20],"passa":1,"moeda":31,"minMoeda":15,"min":12},
{"id":"4-11","w":3,"n":11,"nome":"Closing Time","novo":"The discs stop when two are left","mapa":["..##..","..#...",".....#","......","......","@....."],"v":[["sombra",6],["sombra",10],["sombra",14],["sombra",9],["sombra",13]],"u":["molejo",19],"giros":[6,9],"passa":1,"contra":[9],"para":1,"moeda":11,"minMoeda":13,"min":12},
{"id":"4-12","w":3,"n":12,"nome":"The Organ Grinder","novo":"Boss: three hits, and the discs reverse","mapa":["...#..","..#...","......","...r..","#.....","#...@#"],"v":[["realejo",14,[14,9,17]],["sombra",26],["sombra",15]],"giros":[6,4],"passa":1,"moeda":18,"minMoeda":17,"min":15},
{"id":"5-01","w":4,"n":1,"ensaio":1,"nome":"Rip Current","novo":"Currents bend your path","mapa":["...##@",".>..#.",".^.#^.",".<....",".#>..#","...<.."],"v":[["sombra",1],["sombra",9],["sombra",28]],"u":["baiacu",12],"min":8},
{"id":"5-03","w":4,"n":3,"ensaio":1,"nome":"Short Fuse","novo":"Puffers spike up on even moves","mapa":["..##..","^.....",".@#^..",".>....",".....#","..^..."],"v":[["baiacu",22],["baiacu",10],["sombra",31]],"u":["baiacu",0],"min":10},
{"id":"5-04","w":4,"n":4,"ensaio":1,"nome":"Nine Lives","novo":"Never bump into the cat","mapa":["....#.","....#.","#.....",".@...v",".#...^","...<.."],"v":[["sombra",27],["sombra",8],["sombra",2],["gato",22]],"u":["baiacu",11],"min":9},
{"id":"6-01","w":5,"n":1,"ensaio":1,"nome":"Thin Ice","novo":"Ice breaks behind you","mapa":["f#....","#..#..","f..f.f","..f#.@","....f.",".....#"],"v":[["sombra",31],["sombra",27],["sombra",8]],"u":["friagem",32],"min":8},
{"id":"6-03","w":5,"n":3,"ensaio":1,"nome":"Cold Shoulder","novo":"Chills slide away when hit","mapa":["...#.@",".#...f",".f.#..","......","...f..",".f.#.."],"v":[["friagem",14],["friagem",17],["sombra",1]],"u":["friagem",9],"min":10},
{"id":"6-04","w":5,"n":4,"ensaio":1,"nome":"Mind the Gap","novo":"Scare Shades into the holes","mapa":["......","......",".ff#..",".....#","@#...f","of...o"],"v":[["sombra",33],["sombra",6],["sombra",7],["sombra",1]],"u":["friagem",32],"min":9},
{"id":"7-01","w":6,"n":1,"ensaio":1,"nome":"Room Service","novo":"Mirrors move you across the board","mapa":["####..","@.....","1.....","..1...",".#..##","......"],"v":[["sombra",4],["sombra",26],["sombra",13]],"u":["reflexo",30],"min":8},
{"id":"7-03","w":6,"n":3,"ensaio":1,"nome":"Copycat","novo":"Copycats mirror your moves","mapa":["#..#.#","...##.","......",".@..1.","......",".1..#."],"v":[["reflexo",17],["reflexo",8],["sombra",27]],"u":["reflexo",33],"min":9},
{"id":"7-12","w":6,"n":12,"ensaio":1,"nome":"Madame Chandelier","novo":"Boss: falling chandeliers become walls","mapa":[".11...","....#.","......","..#...","......",".@..#."],"v":[["madame",8,[8,9,25]],["reflexo",28]],"min":12},
{"id":"8-01","w":7,"n":1,"ensaio":1,"nome":"Odd and Even","novo":"Gates open on odd or even moves","mapa":["......","@...pq",".##.#.","#.....",".q#p..",".....p"],"v":[["sombra",15],["sombra",28],["sombra",30]],"u":["cuco",3],"min":8},
{"id":"8-03","w":7,"n":3,"ensaio":1,"nome":"Cuckoo","novo":"Cuckoos march back and forth","mapa":["......","##.@.q","#.....","q###..",".p....","......"],"v":[["cuco",23,1],["cuco",0,1],["sombra",24]],"u":["cuco",5],"min":9},
{"id":"8-04","w":7,"n":4,"ensaio":1,"nome":"Lights Out","novo":"Lights off: nobody sees, nobody runs","mapa":["..@..#",".l....","......","l..##.",".....#","......"],"v":[["vigia",32,3],["vigia",34,0],["sombra",28],["cuco",10,2]],"u":["cuco",27],"min":10},
{"id":"9-01","w":8,"n":1,"ensaio":1,"nome":"Curtain Call","novo":"Buttons swap the curtains","mapa":["..x#..","...y..","#x.#..","...yb#","..@x#.","..b..."],"v":[["sombra",19],["sombra",1],["sombra",33]],"u":["riso",18],"min":8},
{"id":"9-03","w":8,"n":3,"ensaio":1,"nome":"Laugh Now, Cry Later","novo":"Drop both twins back to back","mapa":[".....#","..@...","...xb#",".....#","...#.#",".....y"],"v":[["riso",0],["pranto",9],["sombra",4]],"u":["pranto",21],"min":10},
{"id":"9-04","w":8,"n":4,"ensaio":1,"nome":"Trapeze","novo":"Trampolines throw you over one tile","mapa":[".....#","#....#","......","...jj#","..#..#","#.@..."],"v":[["riso",33],["pranto",3],["sombra",14]],"u":["riso",27],"min":10},
{"id":"10-01","w":9,"n":1,"ensaio":1,"nome":"The Light Eater","novo":"The Snuffer walks after you","mapa":["#c##..","......","..@...",".....#","......","......"],"v":[["cacaluz",9],["sombra",22],["sombra",28]],"u":["cacaluz",17],"min":9},
{"id":"10-02","w":9,"n":2,"ensaio":1,"nome":"Echo","novo":"Records leave an echo it chases","mapa":["#.....",".#...e",".#....",".#....",".R...@",".#e#.."],"v":[["cacaluz",20],["sombra",1],["sombra",15]],"u":["cacaluz",24],"min":9},
{"id":"10-12","w":9,"n":12,"ensaio":1,"nome":"Penumbra","novo":"Boss: four hits, and it hunts you","mapa":["......","......","1e....",".#.1#@",".....#","......"],"v":[["penumbra",35,[35,14,8,11]],["cacaluz",0]],"min":16},
{"id":"T1-01","w":0,"n":1,"virada":1,"nome":"Double Exposure","novo":"Floor mirrors and a Watchman crash the cinema","mapa":["#..kR#","@#....","..1...","...g.#","U.....","....1."],"v":[["sombra",15],["sombra",17],["sombra",19],["vigia",27,3]],"u":["vigia",12],"passa":1,"moeda":11,"minMoeda":14,"min":11}
];
