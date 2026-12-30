// Fonte única da coleção: de onde vem cada uma das 86 skins e quanto custa abrir. IDs estáveis, os mesmos de dist/glb.
export const REGRA = { versao: 1, custo: 2, mundos: 10, fases: 12, marcos: [6, 12], mundosVirada: 10, fasesVirada: 8 };
export const PADRAO = 0;
// [mundo, fase, skin, motivo] motivo em português para a revisão; não aparece no jogo
export const CAMPANHA = [
  [1, 6, 3, 'O homem do filme mudo é a cara do cinema. Entrega cedo uma das favoritas.'],
  [1, 12, 45, 'Tinta de desenho animado antigo que ganhou vida: primeira transformação total do corpo, já no mundo 1.'],
  [2, 6, 70, 'Fornalha, ferro e martelo: quem mantém a locomotiva andando.'],
  [2, 12, 60, 'O passageiro do trem fantasma. Perde as pernas e flutua.'],
  [3, 6, 66, 'Mariposa atraída pelas luzes da estufa à meia-noite. Primeira com asas.'],
  [3, 12, 31, 'A planta que comeu a estufa inteira. Cabeça vira boca.'],
  [4, 6, 58, 'O bobo que comanda o parque.'],
  [4, 12, 65, 'O leão do carrossel que desceu do poste. Vira fera.'],
  [5, 6, 12, 'O capitão do navio encalhado no cenário.'],
  [5, 12, 11, 'O que afundou o navio. Pernas viram tentáculos.'],
  [6, 6, 73, 'A aurora que aparece no céu da gruta.'],
  [6, 12, 43, 'O próprio gelo da gruta. Corpo de cristal que flutua.'],
  [7, 6, 63, 'Hóspede antigo que não aparece no espelho.'],
  [7, 12, 79, 'Corpo inteiro de vidro colorido, o oposto do espelho.'],
  [8, 6, 27, 'Relógio de corda com o rosto no mostrador.'],
  [8, 12, 62, 'A estátua que vigiava a torre acorda com asas de pedra.'],
  [9, 6, 38, 'Rege a orquestra da ópera.'],
  [9, 12, 56, 'A ópera em pessoa: cortina, máscara e palco no corpo.'],
  [10, 6, 20, 'O dono do último mundo.'],
  [10, 12, 23, 'O que sobra depois do eclipse. A maior mudança de presença do elenco, e ainda há 80 fases para usar.'],
];
const dois = n => String(n).padStart(2, '0');
export const idFase = (mundo, fase, virada) => (virada ? 'T' : '') + mundo + '-' + dois(fase);
export const MARCO = Object.fromEntries(CAMPANHA.map(([m, f, s]) => [idFase(m, f), s]));
const daCampanha = new Map(CAMPANHA.map(([m, f, s, t]) => [s, { origem: 'CAMPAIGN', fase: idFase(m, f), mundo: m, motivo: t }]));
export const CATALOGO = Array.from({ length: 86 }, (_, id) => id === PADRAO ? { id, origem: 'DEFAULT' } : { id, ...(daCampanha.get(id) || { origem: 'GACHA' }) });
export const GACHA = CATALOGO.filter(c => c.origem === 'GACHA').map(c => c.id);
// ordem oficial das 200 fases do plano; as que ainda não existem entram nas contas, nunca no jogo
export const PRINCIPAIS = Array.from({ length: REGRA.mundos * REGRA.fases }, (_, i) => idFase(Math.floor(i / REGRA.fases) + 1, i % REGRA.fases + 1));
export const VIRADAS = Array.from({ length: REGRA.mundosVirada * REGRA.fasesVirada }, (_, i) => idFase(Math.floor(i / REGRA.fasesVirada) + 1, i % REGRA.fasesVirada + 1, 1));
export const OFICIAIS = new Set([...PRINCIPAIS, ...VIRADAS]);
