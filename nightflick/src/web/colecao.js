// Fonte única da coleção regular: de onde vem cada skin e quanto custa abrir. IDs estáveis, os mesmos de dist/glb.
// Regular ou secreta é decisão do registro, nunca da faixa do número: as secretas vivem em secretas.js e há regulares antes e depois delas.
export const REGRA = { versao: 2, custo: 2, mundos: 10, fases: 12, marcos: [6, 12], mundosVirada: 10, fasesVirada: 8 };
export const PADRAO = 0;
// [mundo, fase, skin, motivo] motivo em português para a revisão; não aparece no jogo
export const CAMPANHA = [
  [1, 6, 3, 'O homem do filme mudo é a cara do cinema. Entrega cedo uma das favoritas.'],
  [1, 12, 45, 'Boneca de porcelana que dança com o leque no palco do cinema: primeira figura de ateliê, já no mundo 1.'],
  [2, 6, 70, 'Autômato de corda da estação: gira a chave, abre a plataforma e nunca perde o horário.'],
  [2, 12, 60, 'O passageiro do trem fantasma. Perde as pernas e flutua.'],
  [3, 6, 66, 'Armadura de som que faz as plantas da estufa dançarem à meia-noite. Cada emissor acende num compasso.'],
  [3, 12, 31, 'A exploradora que levou um pedaço da estufa dentro do próprio capacete.'],
  [4, 6, 58, 'O bobo que comanda o parque.'],
  [4, 12, 65, 'O bicho de escamas que virou a atração do parque: enrola, rola e volta para a fila.'],
  [5, 6, 12, 'Quem leva os passageiros até o navio encalhado, sempre com o remo na mão.'],
  [5, 12, 11, 'Desceu para procurar o navio e gostou tanto do fundo que ficou.'],
  [6, 6, 73, 'A luz do norte que aparece no céu da gruta, agora em pessoa.'],
  [6, 12, 43, 'O próprio gelo da gruta. Corpo de cristal que flutua.'],
  [7, 6, 63, 'Porteiro noturno do hotel: chifres, capa e marreta. Os espelhos preferem não refletir.'],
  [7, 12, 79, 'Corpo inteiro de vidro colorido, o oposto do espelho.'],
  [8, 6, 27, 'Cavaleiro de bronze movido a corda, guarda do relógio da torre.'],
  [8, 12, 62, 'A estátua que vigiava a torre acorda com asas de pedra.'],
  [9, 6, 38, 'O último portão da ópera só abre para quem entra de ombro.'],
  [9, 12, 56, 'A ópera em pessoa: cortina, máscara e palco no corpo.'],
  [10, 6, 20, 'A sombra elegante que é dona do último mundo.'],
  [10, 12, 23, 'O plano final, guardado para o último portão da campanha. Levita, dobra o espaço e ainda há 80 fases para usar.'],
];
const dois = n => String(n).padStart(2, '0');
export const idFase = (mundo, fase, virada) => (virada ? 'T' : '') + mundo + '-' + dois(fase);
export const MARCO = Object.fromEntries(CAMPANHA.map(([m, f, s]) => [idFase(m, f), s]));
const daCampanha = new Map(CAMPANHA.map(([m, f, s, t]) => [s, { origem: 'CAMPAIGN', fase: idFase(m, f), mundo: m, motivo: t }]));
// IDs regulares em trechos [de, até]. Os que faltam no meio pertencem às secretas; uma skin nova entra aqui, sem renumerar ninguém
export const REGULARES = [[0, 85], [94, 99]].flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
export const CATALOGO = REGULARES.map(id => id === PADRAO ? { id, origem: 'DEFAULT' } : { id, ...(daCampanha.get(id) || { origem: 'GACHA' }) });
const porId = new Map(CATALOGO.map(c => [c.id, c]));
// folhas de retratos e tokens: dez por linha, na posição do ID. Com a JJ no 100 são onze linhas (o CSS usa o mesmo 1100%)
export const LINHAS = 11;
// busca por ID: devolve undefined para secreta ou ID desconhecido
export const skinRegular = id => porId.get(id);
export const TOTAL = CATALOGO.length;
export const GACHA = CATALOGO.filter(c => c.origem === 'GACHA').map(c => c.id);
// ordem oficial das 200 fases do plano; as que ainda não existem entram nas contas, nunca no jogo
export const PRINCIPAIS = Array.from({ length: REGRA.mundos * REGRA.fases }, (_, i) => idFase(Math.floor(i / REGRA.fases) + 1, i % REGRA.fases + 1));
export const VIRADAS = Array.from({ length: REGRA.mundosVirada * REGRA.fasesVirada }, (_, i) => idFase(Math.floor(i / REGRA.fasesVirada) + 1, i % REGRA.fasesVirada + 1, 1));
export const OFICIAIS = new Set([...PRINCIPAIS, ...VIRADAS]);
