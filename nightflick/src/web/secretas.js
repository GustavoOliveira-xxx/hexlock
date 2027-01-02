// Skins Secretas CK: registro permanente e extensível, separado das regulares.
// Fora do sorteio da MorphPop, fora da conta da coleção regular, sem moeda, sem prazo e sem vantagem de jogo.
// Para somar um mascote aprovado: uma entrada nova em SECRETAS, com ID estável, skin com número que nenhuma regular use e enigma provado por src/build/secretas.mjs.
// pista.depoisDe = fase que acende a pista; pista.secretas = quantas outras secretas acendem a pista
// missao.pedidos: energia (células nas fases) | meios (mecanismos diferentes que já derrubaram alguém) | tipos (tipos de vilão já vencidos) | golpes (derrotas contadas uma vez por fase vencida) | enigmas | campanha | moedas | secretas. A skin sai sozinha quando todos fecham, em qualquer ordem
/** SecretSkinDefinition: id, skin, mascote, origem, estado (playable | in_development | planned), nome, busca, pista, enigma, missao, premio, vantagem, ficha */
const S = (n, skin, nome, o) => ({ id: `ck-secret-${n}-001`, skin, mascote: `ck-mascot-${n}`, origem: 'SECRET_CK', estado: 'playable', nome, busca: o.busca || '', pista: { id: `ck-clue-${n}-001`, permanente: true, ...o.pista }, enigma: { id: `ck-enigma-${n}-001`, modo: 'SECRET_PUZZLE', moedas: 0, fases: [o.fase], ...o.enigma, fase: o.enigma.fases?.[0] ?? o.fase }, missao: { nome: o.missao, pedidos: [...(o.pedidos || []), { t: 'enigmas' }] }, premio: { tipo: 'SKIN', skin, unico: true, equipaNaHora: true }, vantagem: false, ficha: o.ficha });
export const SECRETAS = [
  S('sentinela', 86, 'Sentinela CK', { missao: 'Operation Sentinela', fase: 0, busca: 'warlock sentinela operacao armor suit simbiose', pedidos: [{ t: 'energia', n: 8 }],
    pista: { depoisDe: '1-12', mundo: 1, onde: 'Look at the picture of World 1 on the level map. The old projector is still on.' },
    enigma: { nome: 'First Light', verso: ['Six in the dark, one in the doorway.', 'Do not chase them. Let the V do it.'] },
    ficha: { titulo: 'The One Who Left the Light On', bio: 'Somebody kept the projector running after everyone went home. Turns out it was not a projector. He hovers in corners, tidies the dark and looks far too pleased about it.', ama: 'Clean landings', odeia: 'Flickering bulbs', item: 'Living armour', poder: 'Flux Cell' } }),
  S('oracle', 87, 'Oracle CK', { missao: 'Chain Reaction', fase: 1, busca: 'dynamick oraculo prophet profeta orb',
    pista: { depoisDe: '3-04', mundo: 3, onde: 'World 3 on the level map. Something green is breathing between the leaves.' },
    enigma: { nome: 'Chain Reaction', regra: 'Before the last one falls, all four must happen: a bumper car hit, a scare passed along, a crystal kill and a turntable ride.', verso: ['The cart copies your direction. So does trouble.', 'Scare one into another. The second one runs for both.'] },
    ficha: { titulo: 'He Already Knew You Would Tap This', bio: 'Carries tomorrow in a small green orb and forgets his keys today. Never rushes, never explains, never wrong by more than a minute.', ama: 'Long corridors', odeia: 'Spoilers, other people\'s', item: 'Verdant Staff', poder: 'Orb of Morrow' } }),
  S('bong', 88, 'Bong', { missao: 'Solar Symphony', fase: 2, busca: 'autonick sino bell sun sol quilha', pedidos: [{ t: 'golpes', n: 50 }],
    pista: { depoisDe: '2-08', mundo: 2, onde: 'World 2 on the level map. The station clock stopped, but something still chimes.' },
    enigma: { nome: 'Solar Symphony', regra: 'Ring the three sun seals in the right order. One wrong note and the song starts over.', verso: ['Dawn has one ray, noon has two, dusk has three.', 'The day only ever goes one way.'] },
    ficha: { titulo: 'Lunch Is at Noon. It Is Always Noon', bio: 'Half helmet, half cathedral, all appetite. He rings once and every pigeon in four towns changes direction.', ama: 'A good echo', odeia: 'Silent mode', item: 'Sunbeak Mallet', poder: 'High Noon' } }),
  S('zolack', 89, 'ZolaCK', { missao: 'ZolaCK Protocol', fase: 3, busca: 'codeck zola robot robo screen tela brain',
    pista: { depoisDe: '3-08', mundo: 3, onde: 'World 3 on the level map. One of the flowers has a loading bar.' },
    enigma: { nome: 'ZolaCK Protocol', regra: 'Stop on the four terminals in boot order. A wrong one reboots the whole thing.', verso: ['Every terminal wears its own number in little lights.', 'Passing by does nothing. It wants you to stand still and be scanned.'] },
    ficha: { titulo: 'Smiling Since the Last Update', bio: 'His face moved to his chest in version two and nobody filed a complaint. Keeps every mistake you ever made in a neat folder called Misc.', ama: 'Tidy folders', odeia: 'Remind me later', item: 'Console Gauntlet', poder: 'Hard Reset' } }),
  S('conneck', 90, 'Senhor ConneCK', { missao: 'Knowledge Link', fase: 4, busca: 'conneck senhor connect professor teacher',
    pista: { depoisDe: '4-04', mundo: 4, onde: 'World 4 on the level map. Follow the cable behind the carousel.' },
    enigma: { nome: 'Knowledge Link', regra: 'Phone, crystal, phone. Each link wakes the next one. Make all three, then walk out of the lit door.', verso: ['The first lesson rings.', 'A crystal is only a lesson once the phone has called.'] },
    ficha: { titulo: 'There Are No Silly Questions. Well, One', bio: 'Explains everything twice, the second time with his hands. Believes any two things in the world are three steps apart and can usually prove it before the bell.', ama: 'A raised hand', odeia: 'Loose cables', item: 'Link Nodes', poder: 'Eureka Line' } }),
  S('kairo', 91, 'Kairo', { missao: 'Perfect Sync', fase: 5, busca: 'synck time tempo orbit relogio clock',
    pista: { depoisDe: '4-08', mundo: 4, onde: 'World 4 on the level map. The big wheel has one cabin too many.' },
    enigma: { nome: 'Perfect Sync', regra: 'Stop on each signal on the very move the train runs. Three in sync open the way out.', verso: ['Every third move the world breathes in.', 'Waste a step on purpose. Being early is also being late.'] },
    ficha: { titulo: 'Exactly on Time, Whatever That Means', bio: 'Nobody has seen a face behind the glass, only weather. He waits for the right second the way other people wait for a bus, and it always comes.', ama: 'The second before', odeia: 'Five more minutes', item: 'Orbit Rings', poder: 'Alignment' } }),
  S('italick', 92, 'italiCK', { missao: 'La Via Segreta', fase: 6, busca: 'enricko italy italia pizza robot robo moustache bigode',
    pista: { depoisDe: '2-04', mundo: 2, onde: 'World 2 on the level map. Platform nine smells of basil.' },
    enigma: { nome: 'La Via Segreta', regra: 'Three pins, three exits. Each pin tells you something about the way. Then pick one sign and mean it.', verso: ['Non a destra. Non sempre dritto.', 'Nem à direita, nem em frente. A casa fica onde a placa diz SINISTRA.'] },
    ficha: { titulo: 'Recalculating, With Feeling', bio: 'A delivery robot who took one wrong turn in a small town and came back with a moustache, an accent and opinions about dough. Has never once been lost, only early.', ama: 'The long way round', odeia: 'Pineapple detours', item: 'Pin of the Day', poder: 'Tricolore' } }),
  S('jj', 100, 'JJ', { missao: 'Practice Makes Master', fase: 12, busca: 'mestre da pratica practice master robot robo workshop oficina tracks esteira industrial screen tela forklift',
    pista: { depoisDe: '4-10', mundo: 4, onde: 'World 4 on the level map. Behind the rides there is a workshop, and its conveyor is still running.' }, pedidos: [{ t: 'meios', n: 5 }, { t: 'tipos', n: 3 }],
    enigma: { nome: 'The Right Tool', regra: 'Four villains, four machines: train, locker, bumper car and crystal. Each machine takes one, so keep your hands off the rest.', verso: ['The belt takes whoever is standing on it every third move.', 'The locker only falls for someone with a running start, and the car goes where you go.'] },
    ficha: { titulo: 'Nine Thousand Hours and One Spare Bolt', bio: 'Built to hold the door of a repair shop, stayed to learn the trade. He has done every job in the building at least five times and keeps score on his own screen. His smile is a setting. He found it himself.', ama: 'The second try', odeia: 'Instructions with a page missing', item: 'Workshop Tracks', poder: 'Scrap Service' } }),
  S('baron', 93, 'Baron CK', { missao: 'Ascension of the CK', busca: 'barao conscious knowledge baron sabre saber crown final',
    pista: { secretas: 8, mundo: 10, onde: 'The last world on the level map. He kept a light on for you, too.' },
    enigma: { nome: 'The Five Boards', fases: [7, 8, 9, 10, 11], regra: 'Five boards, one for every door he closed. Play them in any order.', verso: ['Everything the eight taught you is in here.', 'Seals in order, signals in sync, signs you can trust once.'] }, pedidos: [{ t: 'secretas', n: 8 }, { t: 'campanha' }, { t: 'moedas' }, { t: 'energia', n: 8 }],
    ficha: { titulo: 'The Light Was Always Waiting for Him', bio: 'Eight found the door. He built it. He does not raise his voice, his sabre or his eyebrows more than once, and the sun has learned to stand behind him.', ama: 'A finished thing', odeia: 'Almost', item: 'Golden Sabre', poder: 'Long Live the Light' } }),
];
export const PRIMEIRA_SECRETA = 86, COLECAO_SECRETA = 'CK Secret Skins';
export const secretaDe = i => SECRETAS.find(s => s.skin === i), secretaId = id => SECRETAS.find(s => s.id === id), jogaveis = SECRETAS.filter(s => s.estado === 'playable');
/** SecretSkinProgress: pista descoberta, desafio concluído, skin desbloqueada, revelação já vista e enigmas vencidos */
export const progressoVazio = () => ({ pista: false, enigma: false, skin: false, vista: false, feitos: [] });
// Operação Sentinela: fase → casa da célula de energia. Cada uma provada alcançável com a fase ainda em aberto
export const ENERGIA = { '1-03': 17, '1-05': 28, '1-08': 19, '1-10': 17, '2-03': 18, '2-05': 21, '2-07': 11, '2-11': 32 };
// Enigmas CK: puzzles próprios, com ID e contagem fora das 200 fases. mi = missão por cima das regras comuns (ver missao em regras.js)
const E = (k, w, secreta, nome, novo, estilo, o) => ({ id: 'CK-' + k, w, n: +k, secreta: `ck-secret-${secreta}-001`, nome, novo, estilo, ...o });
export const ENIGMAS = [
  E('01', 0, 'sentinela', 'First Light', 'The V remembers the way', '', { mapa: ['.@##..', '.R##R.', '..RR..', '#U..U#', '#....#', '.#UU#.'], v: [['sombra', 25], ['sombra', 28], ['sombra', 26], ['sombra', 27], ['sombra', 12], ['sombra', 17]], u: ['sombra', 0], passa: 1, min: 7 }),
  E('02', 2, 'oracle', 'Chain Reaction', 'Car, scare, crystal, turntable', 'feitos', { "giros":[0],"mi":{"feitos":["carro","susto","cristal","disco"]},"v":[["sombra",14],["sombra",2],["sombra",9],["sombra",16],["sombra",19]],"passa":1,"mapa":[".....#","..u...",".R....","....#.","#@....","##.#.R"], min: 9 }),
  E('03', 1, 'bong', 'Solar Symphony', 'Three seals, one song', 'sol', { "mi":{"casas":[1,11,27],"ordem":1,"erra":1},"v":[["sombra",25],["sombra",32]],"mapa":["...##.","#...R.",".#....","...#.@","......",".....#"], min: 9 }),
  E('04', 2, 'zolack', 'ZolaCK Protocol', 'Stop on the terminals in boot order', 'tela', { "mi":{"casas":[32,12,23,35],"ordem":1,"erra":1,"para":1},"v":[["sombra",28]],"mapa":["#.#...",".##..#","...c##","##c...",".@....",".#.#.."], min: 13 }),
  E('05', 3, 'conneck', 'Knowledge Link', 'Phone, crystal, phone, door', 'rede', { "mi":{"casas":[7,22,13],"ordem":1,"saida":20},"v":[["sombra",28],["sombra",10]],"mapa":["...#..","#3....","#3..@.","....R#","...#..","..##.."], min: 12 }),
  E('06', 3, 'kairo', 'Perfect Sync', 'Stop on the signals as the train runs', 'sinal', { "roda":[19,12],"mi":{"casas":[26,17,14],"para":1,"ritmo":3,"saida":0},"v":[["sombra",32],["sombra",15],["sombra",33]],"mapa":[".###T#","..#.T.","....T.","...#T#",".@.#T.",".#..T#"], min: 12 }),
  E('07', 1, 'italick', 'La Via Segreta', 'Three pins, three exits', 'placa', { "mi":{"casas":[18,13,31],"saida":0,"falsas":[19,15],"diz":["NOT DESTRA","NOT DRITTO","SINISTRA!"],"placas":["SINISTRA","DESTRA","DRITTO"]},"v":[["sombra",21]],"mapa":["....Z.","Z..#..","..#...",".....#","...@..","..#.#."], min: 9 }),
  E('08', 4, 'baron', 'The Hall of Light', 'Board one of five', 'sol', { "mi":{"casas":[13,23,10,2],"ordem":1,"erra":1},"v":[["sombra",25],["sombra",6],["sombra",30],["sombra",12]],"mapa":["#..##R","..#...","....@.",".##.L.","R....#","..#..#"], min: 16 }),
  E('09', 5, 'baron', 'The Turning Floor', 'Board two of five', 'tela', { "giros":[0],"mi":{"casas":[24,28,14],"ordem":1,"erra":1,"para":1},"v":[["sombra",34],["sombra",13],["sombra",25],["casca",2]],"mapa":["......","...c..","....u#","..#...","...@..",".#.#.."], min: 16 }),
  E('10', 7, 'baron', 'The Last Timetable', 'Board three of five', 'sinal', { "mi":{"casas":[2,4,26],"para":1,"ritmo":3,"saida":15},"v":[["sombra",0],["sombra",5],["sombra",28]],"mapa":[".3....","..#...",".3..##","TTTTTT","...#..","##@..#"], min: 17 }),
  E('11', 8, 'baron', 'The Watched Garden', 'Board four of five', 'placa', { "mi":{"casas":[6,20,22,4],"saida":14,"falsas":[18],"diz":["EYES OPEN","NOT DESTRA","ALMOST","SINISTRA!"],"placas":["SINISTRA","DESTRA"]},"v":[["sombra",28],["vigia",33,3],["vigia",15,3]],"mapa":["...c.#",".#..R.","#.....",".....#","N@...c","#.#..."], min: 17 }),
  E('12', 9, 'baron', 'The Golden Line', 'Board five of five', 'rede', { "roda":[31,10],"mi":{"casas":[1,11,26,33,8],"ordem":1,"saida":34},"v":[["sombra",35],["casca",29],["sombra",17],["sombra",15]],"mapa":["...#.#","#.....","###.#.","TTTTTT",".@.R..","......"], min: 19 }),
  E('13', 3, 'jj', 'The Right Tool', 'One villain for each machine', 'oficina', { "mi":{"feitos":["trem","armario","carro","cristal"]},"v":[["sombra",21],["casca",2],["cuco",6,3],["casca",4]],"mapa":[".T.A.u",".T....","@T.#..","RTA.R.","#T....",".T#..."], min: 11 }),
];
// Mestre da Prática: fases em que nenhuma vitória existe sem aquele mecanismo, provado por busca completa em src/build/secretas.mjs. Quem já venceu uma delas já praticou, e o save antigo entra com isso contado
export const PRATICA_CERTA = { '1-04': 'cristal', '1-07': 'cristal', '2-10': 'trem', '3-08': 'planta', '3-12': 'cristal' };
export const BASE_ENIGMA = 1000;
