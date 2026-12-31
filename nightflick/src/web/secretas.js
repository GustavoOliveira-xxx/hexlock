// Skins Secretas CK: registro permanente e extensível, separado das 86 regulares.
// Fora do sorteio da MorphPop, fora da conta 86/86, sem moeda, sem prazo e sem vantagem de jogo.
// Para somar um mascote aprovado: uma entrada nova em SECRETAS, com ID estável, skin a partir de 86 e enigma provado por src/build/secretas.mjs.
/** SecretSkinDefinition: id, skin, mascote, origem, estado (playable | in_development | planned), nome, pista, enigma, premio, vantagem, ficha */
export const SECRETAS = [
  {
    id: 'ck-secret-sentinela-001', skin: 86, mascote: 'ck-mascot-sentinela', origem: 'SECRET_CK', estado: 'playable', nome: 'Sentinela CK', nomeProvisorio: true,
    pista: { id: 'ck-clue-sentinela-001', depoisDe: '1-12', mundo: 1, permanente: true, onde: 'Look at the picture of World 1 on the level map. The old projector is still on.' },
    enigma: { id: 'ck-enigma-sentinela-001', modo: 'SECRET_PUZZLE', fase: 0, moedas: 0, verso: ['Six in the dark, one in the doorway.', 'Do not chase them. Let the V do it.'] },
    premio: { tipo: 'SKIN', skin: 86, unico: true, equipaNaHora: true }, vantagem: false,
    ficha: { titulo: 'The One Who Left the Light On', bio: 'Somebody kept the projector running after everyone went home. Turns out it was not a projector. He hovers in corners, tidies the dark and looks far too pleased about it.', ama: 'Clean landings', odeia: 'Flickering bulbs', item: 'Dorsal fins', poder: 'Flux Cell' },
  },
];
export const PRIMEIRA_SECRETA = 86, COLECAO_SECRETA = 'CK Secret Skins';
export const secretaDe = i => SECRETAS.find(s => s.skin === i), secretaId = id => SECRETAS.find(s => s.id === id), jogaveis = SECRETAS.filter(s => s.estado === 'playable');
/** SecretSkinProgress: pista descoberta, desafio concluído, skin desbloqueada e revelação já vista */
export const progressoVazio = () => ({ pista: false, enigma: false, skin: false, vista: false });
// Enigmas CK: puzzles próprios, com ID e contagem fora das 200 fases. Só peças que o mundo 1 já ensinou.
export const ENIGMAS = [
  { id: 'CK-01', w: 0, n: 1, secreta: 'ck-secret-sentinela-001', nome: 'First Light', novo: 'The V remembers the way', mapa: ['.@##..', '.R##R.', '..RR..', '#U..U#', '#....#', '.#UU#.'], v: [['sombra', 25], ['sombra', 28], ['sombra', 26], ['sombra', 27], ['sombra', 12], ['sombra', 17]], u: ['sombra', 0], passa: 1, min: 7 },
];
export const BASE_ENIGMA = 1000;
