// Regras do NightFliCK. Tudo é determinístico e por turno: o herói desliza, depois o mundo e os inimigos respondem.
// Piso: . livre  # obstáculo  R cristal  T trilho  c cipó  f gelo fino  o buraco  > < ^ v correnteza  1 2 portais  p porta aberta em jogada ímpar  q porta aberta em jogada par  b botão  x cortina fechada  y cortina aberta
import { FASES, MUNDOS } from './fases.js';
export { FASES, MUNDOS };
export const LADO = 6, DIRS = [[-1, 0, 'esquerda'], [0, -1, 'cima'], [0, 1, 'baixo'], [1, 0, 'direita']], OPOSTO = [3, 2, 1, 0], GIRA = [1, 3, 0, 2];
const SETA = { '<': 0, '^': 1, v: 2, '>': 3 }, CHEFE = { realejo: 3, madame: 3, penumbra: 4 };
export const xy = i => [i % LADO, Math.floor(i / LADO)];
export function vizinho(p, d) { const x = p % LADO + DIRS[d][0], y = Math.floor(p / LADO) + DIRS[d][1]; return x < 0 || x >= LADO || y < 0 || y >= LADO ? -1 : y * LADO + x; }
export function inicio(F) { const z = F.mapa.join(''); return { p: z.indexOf('@'), m: z.replace('@', '.'), n: 0, alt: 0, gi: 1, fim: '', v: F.v.map(([t, p, x], k) => ({ k, t, p, h: CHEFE[t] || (t === 'casca' ? 2 : 1), d: typeof x === 'number' ? x : 2, r: Array.isArray(x) ? x : null, i: 0, ca: 0 })) }; }
export const portaAberta = (c, n) => c === 'p' ? n % 2 === 1 : n % 2 === 0;
export function fechado(s, i) { const c = s.m[i]; return c === '#' || ((c === 'p' || c === 'q') && !portaAberta(c, s.n)) || (c === 'x' && !s.alt) || (c === 'y' && s.alt === 1); }
export const cheio = s => s.n % 2 === 0; // baiacu inchado nas jogadas pares
export function vista(s, e) { const l = []; let i = e.p; while ((i = vizinho(i, e.d)) >= 0 && !fechado(s, i)) { l.push(i); if (s.v.some(q => q !== e && q.h > 0 && !q.ca && q.p === i)) break; } return l; }
export const proximoTrem = s => 3 - s.n % 3;
export function mover(F, st, d0) {
  const s = { ...st, v: st.v.map(e => ({ ...e })) }, ev = []; const passou = new Set(); let d = d0, p = s.p, corre = 0, valeu = false, para = false; const g = s.m.split(''), sinc = () => { s.m = g.join(''); }, quem = i => s.v.find(e => e.h > 0 && !e.ca && e.p === i);
  const cai = (e, como) => { e.h = 0; ev.push({ t: 'cai', k: e.k, como, em: e.p }); }, livre = i => i >= 0 && !fechado(s, i) && !quem(i) && i !== p && g[i] !== 'o' && g[i] !== '1' && g[i] !== '2';
  const salta = e => { const r = e.r; for (let j = 0; j < r.length; j++) { e.i = (e.i + 1) % r.length; const q = r[e.i]; if (q !== e.p && livre(q)) { ev.push({ t: 'salta', k: e.k, de: e.p, para: q }); e.p = q; return; } } };
  const cristal = i => { const f = [i]; for (let a = 0; a < f.length; a++) { g[f[a]] = '.'; ev.push({ t: 'cristal', i: f[a], onda: a }); for (let j = 0; j < 4; j++) { let q = f[a]; while ((q = vizinho(q, j)) >= 0 && g[q] !== '#') { if (g[q] === 'R' && !f.includes(q)) f.push(q); const e = quem(q); if (e && !CHEFE[e.t] && e.t !== 'casca') cai(e, 'luz'); } } } sinc(); };
  for (let lim = 0; lim < 48 && !para && !s.fim; lim++) {
    const ch = p * 4 + d; if (passou.has(ch)) break; passou.add(ch); const n = vizinho(p, d); if (n < 0 || fechado(s, n)) break; const e = quem(n);
    if (e) {
      if (e.t === 'vigia' && e.d === OPOSTO[d]) { s.fim = 'visto'; ev.push({ t: 'visto', k: e.k }); valeu = true; break; }
      if (e.t === 'baiacu' && cheio(s)) { if (corre) ev.push({ t: 'espeta', k: e.k }); break; }
      if (e.t === 'casca') { if (!corre) break; valeu = true; if (e.h > 1) { e.h--; ev.push({ t: 'racha', k: e.k, d }); break; } }
      if (e.t === 'friagem') { let q = e.p, l = 0, foi = false; for (; ;) { const w = vizinho(q, d); if (w < 0 || fechado(s, w) || quem(w)) break; q = w; l++; if (g[q] === 'o') { foi = true; break; } } if (l) { ev.push({ t: 'empurra', k: e.k, de: e.p, para: q, d }); e.p = q; valeu = true; if (foi) cai(e, 'buraco'); break; } }
      if (CHEFE[e.t] && e.h > 1) { e.h--; valeu = true; ev.push({ t: 'fere', k: e.k, h: e.h, d }); const era = e.p; if (e.t === 'realejo') { s.gi = -s.gi; salta(e); } else if (e.t === 'madame') { salta(e); if (era !== e.p && g[era] === '.') { g[era] = '#'; sinc(); ev.push({ t: 'lustre', i: era }); } } else salta(e); break; }
      if (g[p] === 'f') { g[p] = 'o'; sinc(); ev.push({ t: 'quebra', i: p }); } p = n; corre++; valeu = true; ev.push({ t: 'anda', i: n, d }); if (e.t === 'riso' || e.t === 'pranto') { const o = s.v.find(q => q !== e && q.h > 0 && (q.t === 'riso' || q.t === 'pranto')); if (o && !o.ca) { e.ca = 3; ev.push({ t: 'golpe', k: e.k, d, volta: 1 }); break; } if (o) o.h = 0; } e.h = 0; ev.push({ t: 'golpe', k: e.k, d }); break;
    }
    if (g[p] === 'f') { g[p] = 'o'; sinc(); ev.push({ t: 'quebra', i: p }); } p = n; corre++; valeu = true; ev.push({ t: 'anda', i: n, d }); const c = g[n];
    if (c === 'o') { s.fim = 'caiu'; ev.push({ t: 'buraco', i: n }); } else if (c === 'R') cristal(n); else if (c === 'c') { ev.push({ t: 'cipo', i: n }); para = true; } else if (c === 'b') { s.alt ^= 1; ev.push({ t: 'botao', i: n, alt: s.alt }); }
    else if (SETA[c] !== undefined) { if (SETA[c] !== d) ev.push({ t: 'corrente', i: n, d: SETA[c] }); d = SETA[c]; } else if (c === '1' || c === '2') { const o = g.findIndex((q, i) => q === c && i !== n); if (o >= 0) { ev.push({ t: 'portal', de: n, para: o }); p = o; if (quem(o)) para = true; } }
  }
  if (!valeu) return null; s.p = p; s.n++; const vivos = () => s.v.some(e => e.h > 0); if (s.fim) return { ...s, ev }; if (!vivos()) { s.fim = 'venceu'; return { ...s, ev }; }
  ev.push({ t: 'mundo' });
  if (F.giros) for (const a of F.giros) { const c = [a, a + 1, a + LADO + 1, a + LADO], r = i => { const j = c.indexOf(i); return j < 0 ? i : c[(j + s.gi + 4) % 4]; }; ev.push({ t: 'gira', i: a, s: s.gi }); if (r(p) !== p) { p = r(p); ev.push({ t: 'leva', i: p }); } for (const e of s.v) if (e.h > 0 && r(e.p) !== e.p) { const de = e.p; e.p = r(e.p); if (e.t === 'vigia') e.d = s.gi > 0 ? GIRA[e.d] : GIRA.indexOf(e.d); ev.push({ t: 'levaV', k: e.k, de, para: e.p }); } } s.p = p;
  const passoAte = e => { const [x, y] = xy(e.p), [a, b] = xy(p), dx = a - x, dy = b - y, op = []; if (dx) op.push([Math.abs(dx), dx > 0 ? 3 : 0]); if (dy) op.push([Math.abs(dy) + .5 * (Math.abs(dy) >= Math.abs(dx)), dy > 0 ? 2 : 1]); op.sort((m, n) => n[0] - m[0]); for (const [, q] of op) { const w = vizinho(e.p, q); if (w === p) { ev.push({ t: 'passo', k: e.k, de: e.p, para: w, d: q }); e.p = w; s.fim = 'pego'; return; } if (livre(w)) { ev.push({ t: 'passo', k: e.k, de: e.p, para: w, d: q }); e.p = w; e.d = q; return; } } };
  for (const e of s.v) {
    if (e.h <= 0 || s.fim) continue; if (e.ca) { e.ca--; if (e.ca === 1 && true) { if (p === e.p || s.v.some(q => q !== e && q.h > 0 && q.p === e.p)) e.ca = 2; else { e.ca = 0; ev.push({ t: 'volta', k: e.k }); } } continue; }
    if (e.t === 'molejo') { const a = e.r[(e.i + 1) % e.r.length]; if (livre(a)) { ev.push({ t: 'pula', k: e.k, de: e.p, para: a }); e.p = a; e.i = (e.i + 1) % e.r.length; } }
    else if (e.t === 'cuco') { for (let j = 0; j < 2; j++) { const w = vizinho(e.p, e.d); if (livre(w)) { ev.push({ t: 'passo', k: e.k, de: e.p, para: w, d: e.d }); e.p = w; break; } e.d = OPOSTO[e.d]; } }
    else if (e.t === 'reflexo') { const q = OPOSTO[d0], de = e.p; for (; ;) { const w = vizinho(e.p, q); if (!livre(w)) break; e.p = w; } if (de !== e.p) ev.push({ t: 'espelha', k: e.k, de, para: e.p, d: q }); }
    else if (e.t === 'cacaluz') passoAte(e); else if (e.t === 'penumbra' && e.h < 4 && s.n % 2 === 0) passoAte(e);
  }
  if (!s.fim && s.m.includes('T') && s.n % 3 === 0) { ev.push({ t: 'trem' }); if (s.m[p] === 'T') s.fim = 'trem'; for (const e of s.v) if (e.h > 0 && s.m[e.p] === 'T') cai(e, 'trem'); if (!s.fim && !vivos()) s.fim = 'venceu'; }
  if (!s.fim) for (const e of s.v) if (e.t === 'vigia' && e.h > 0 && vista(s, e).includes(p)) { s.fim = 'visto'; ev.push({ t: 'visto', k: e.k }); break; }
  return { ...s, ev };
}
const chave = s => s.p + '|' + s.m + '|' + s.n % 6 + s.alt + s.gi + '|' + s.v.map(e => e.h > 0 ? e.p + ',' + e.h + ',' + e.d + ',' + e.i + ',' + e.ca : '').join(';');
// Busca em largura: devolve a menor sequência de direções, [] se já venceu, null se não há saída
export function resolver(F, e, lim = 60000) {
  if (e.fim) return e.fim === 'venceu' ? [] : null; const visto = new Set([chave(e)]), q = [{ s: e, a: -1, d: -1 }];
  for (let i = 0; i < q.length && i < lim; i++) for (let d = 0; d < 4; d++) { const n = mover(F, q[i].s, d); if (!n) continue; if (n.fim === 'venceu') { const h = [d]; for (let j = i; q[j].a >= 0; j = q[j].a) h.unshift(q[j].d); resolver.vistos = q.length; return h; } if (n.fim) continue; delete n.ev; const c = chave(n); if (visto.has(c)) continue; visto.add(c); q.push({ s: n, a: i, d }); }
  resolver.vistos = q.length; return null;
}
