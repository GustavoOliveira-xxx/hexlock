# Aplica os textos em inglês dos inimigos em src/web/textos.js
p='src/web/textos.js';s=open(p).read()
i=s.index('export const INIMIGOS');j=s.index('// posição proposta')
D=[
("sombra","Shade","Early game",0,1,"'#6d4a86', '#ffe06a'","A leftover strip of film that grew a body. Crooked hood, film scarf.","Stands still until you stop right beside it. Then it bolts away until something blocks it.","Slide into it, or scare it into a trap.","Haunt"),
("vigia","Watchman","Early game",1,2,"'#ffd964', '#8f2f2a'","A station master with a lantern for a face.","Lights the straight line ahead. End a move in the light, or hit it head on, and you lose.","Come from the sides or from behind. Or turn the lights off.","Light the lantern"),
("casca","Nutshell","Early game",2,3,"'#8ccf5a', '#8a5a34'","A shadow hiding inside a walnut.","Shrugs off the first hit, and only cracks if you had at least one tile of run-up.","One hit breaks the shell, the second finishes it.","Shell spin"),
("molejo","Springjack","Early game",3,4,"'#efb93f', '#b9345a'","A spring clown that escaped its jack-in-the-box.","Hops between two tiles every move. The white ring marks the next one.","Aim where it will be, not where it is.","Spring jump"),
("baiacu","Puffer","Mid game",4,5,"'#f6b45a', '#a83a3a'","A short-fused sailor covered in spikes.","Puffs up every other move. While puffed you just bounce off and stop.","Strike while it is flat, or use it as a wall.","Puff up"),
("friagem","Chill","Mid game",5,6,"'#a8ecff', '#ffffff'","An ice cube with a woolly hat and skates.","The first touch only pushes it, and it slides until something stops it.","Pin it to a wall and hit again, or push it down a hole.","Skate"),
("reflexo","Copycat","Mid game",6,7,"'#bfe6ff', '#eebb52'","Someone got stuck in the frame and learned to imitate.","Repeats your move backwards. You go right, it slides left.","Use obstacles to park the copy where you want it.","Mirror"),
("cuco","Cuckoo","Mid game",7,7,"'#e8b45a', '#7c4a2c'","A bird that left the clock and took the house along.","Walks one tile per move and turns back when it bumps. It looks where it is going.","Count the moves and cut it off.","Strike the hour"),
("riso","Giggle","Late game",8,8,"'#ffd35c', '#d2384e'","Half of the opera duo. Laughs only when the other one cries.","Knocked down alone, it gets back up on the next move.","Drop Giggle and Sob in back-to-back moves.","Big laugh"),
("pranto","Sob","Late game",8,8,"'#7fb6ff', '#3b4a9a'","The other half. Cries even when it wins.","Same rule: if the twin is standing, it comes back.","Set up the second hit before you land the first.","Waterworks"),
("cacaluz","Snuffer","Late game",9,9,"'#ffb454', '#6e3192'","A candle snuffer who collects flames on its shoulders.","Walks one tile per move towards you. If it reaches you, it is over.","It moves after you. Run in a straight line, come back swinging, or leave an echo.","Snuff the light"),
("realejo","The Organ Grinder","Bosses",3,6,"'#ffcf5c', '#c9363f'","Owner of the park, with a whole organ strapped on.","Three hits. After each one it leaps to another corner and reverses the turntables.","Learn the three corners and let the discs carry you there.","Turn the crank"),
("madame","Madame Chandelier","Bosses",6,8,"'#9ff0d8', '#d9b45e'","Crystal gown, candles on her head and no patience at all.","Three hits. After each one she moves and drops a chandelier that becomes a wall.","The chandeliers close paths, but they also give you new places to stop.","Drop the chandelier"),
("penumbra","Penumbra","Bosses",9,10,"'#ffb04a', '#7a3fb0'","The eclipse itself, with a burning crown and a cloak of film.","Four hits. It moves after each one and, once hurt, hunts you on even moves.","Hit, get out of reach and use the mirrors to come back.","Cover the sun"),
("gato","Ticket","Friends",4,5,"'#f0a44a', '#a8f0b0'","The house cat. Sells tickets, judges everyone.","Not an enemy. Bump into her and the level is lost. She bolts when you stop beside her.","Never hit her. Scare her out of the way, or keep your distance.","Judge you"),
]
q=lambda t:"'"+t.replace("'","\\'")+"'"
b="export const INIMIGOS = [\n"+"".join(f"  {{ id: {q(a)}, nome: {q(n)}, fase: {q(f)}, mundo: {m}, nivel: {k}, em: [{e}], ideia: {q(i1)}, faz: {q(fz)}, vence: {q(v)}, poder: {q(po)} }},\n" for a,n,f,m,k,e,i1,fz,v,po in D)+"];\n"
open(p,'w').write(s[:i]+b+s[j:])
