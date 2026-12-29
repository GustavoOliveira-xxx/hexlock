// Regras do tabuleiro 6 x 6: S sombra, # obstáculo, R cristal, @ início
export const FASES = [
  { nome: 'Portão do Cine Íris', peca: 'pipoca', cores: ['#7d2f3a', '#a8505a', '#4a1a24', '#e8bd6a'], mapa: ['.....S', '.##...', '.S.R.S', '...#..', '.#....', '@....S'] },
  { nome: 'Plataforma fantasma', peca: 'malas', cores: ['#3f6f78', '#5f949a', '#22424b', '#d9b36c'], mapa: ['..S..#', '.#.#.S', '..R..R', 'S.#..#', '..#S..', '@...#.'] },
  { nome: 'Estufa à meia-noite', peca: 'vaso', cores: ['#4c7a4a', '#75a263', '#274a30', '#e6a07a'], mapa: ['.#..S.', '..S.#.', '#..R.S', '.#..#.', 'S..R.#', '@.#..S'] },
];
export const DIRS = [[-1, 0, 'esquerda'], [0, -1, 'cima'], [0, 1, 'baixo'], [1, 0, 'direita']];
export function inicio(fase) { const z = FASES[fase].mapa.join(''); return { p: z.indexOf('@'), m: z.replace('@', '.'), passos: 0 }; }
export function vizinho(p, d) { const x = p % 6 + DIRS[d][0], y = Math.floor(p / 6) + DIRS[d][1]; return x < 0 || x > 5 || y < 0 || y > 5 ? -1 : y * 6 + x; }
// Desliza até a borda, um obstáculo ou a primeira sombra; cristal tocado acende a linha e a coluna, em cadeia
export function mover({ p, m, passos }, d) {
  const grade = m.split(''), caminho = [], luz = [], fila = []; let captura = -1;
  const acende = i => { if (grade[i] === 'R') fila.push(i); const era = grade[i]; if (era === 'R' || era === 'S') grade[i] = '.'; return era; };
  for (; ;) { const n = vizinho(p, d); if (n < 0 || grade[n] === '#') break; p = n; caminho.push(p); if (acende(p) === 'S') { captura = p; break; } }
  if (!caminho.length) return null;
  for (let i = 0; i < fila.length; i++) for (let j = 0; j < 4; j++) { let n = fila[i], k = 0; while ((n = vizinho(n, j)) >= 0 && grade[n] !== '#') { luz.push({ i: n, de: fila[i], onda: i, k: k++, era: acende(n) }); } }
  return { p, m: grade.join(''), passos: passos + 1, caminho, captura, cristais: fila, luz };
}
export function resolver(e) {
  const visto = new Set(), q = [[e, []]];
  for (let i = 0; i < q.length; i++) { const [s, h] = q[i], c = s.p + s.m; if (visto.has(c)) continue; visto.add(c); if (!s.m.includes('S')) return h; for (let d = 0; d < 4; d++) { const n = mover(s, d); if (n) q.push([n, [...h, d]]); } }
  return null;
}
