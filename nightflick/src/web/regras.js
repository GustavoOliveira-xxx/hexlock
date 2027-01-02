// Regras do WarloCK. Tudo é determinístico e por turno: o herói desliza, depois o mundo e os inimigos respondem.
// O golpe acontece da casa anterior: quem derrota fica onde parou, ao lado do inimigo, e não entra na casa dele.
// Piso: . livre  # obstáculo  R cristal  T trilho  c cipó  f gelo fino  o buraco  > < ^ v correnteza  1 2 portais  p porta aberta em jogada ímpar  q porta aberta em jogada par  b botão  x cortina fechada  y cortina aberta
// k balde que anda uma casa  g chiclete que prende quem foge  L U N Z cordão que só abre num sentido (esquerda, cima, baixo, direita)  D porta que abre quando sobra um inimigo. F.moeda = casa da moeda. F.passa: quem foge e esbarra em outra Sombra passa o susto adiante
// 3 par de telefones  A armário que tomba  B armário caído  l interruptor  j trampolim  e fita de eco. F.u = [inimigo, casa]: o último, que só surge no holofote quando os outros caem. F.calmo: ninguém se assusta
// t catraca que tranca atrás de você (X trancada)  h regador que faz crescer cipó na terra molhada m  P planta que engole quem parar na frente da boca (F.boca = [casa, sentido])  n pólen que esconde você por duas jogadas
// a balão que estoura e assusta a linha e a coluna  r argola que segura o próximo que ia fugir  d algodão-doce que para você sem assustar ninguém  u carrinho bate-bate que repete a sua direção
// F.trem = de quantas em quantas jogadas ele passa (3)  F.uTrem: o último desce do trem  F.cresce: casas onde nasce cipó, uma por jogada  F.casca: casca rachada foge  F.contra: discos que giram ao contrário  F.para: discos param quando sobram dois  F.roda = [a, b]: cabine que troca as duas casas a cada duas jogadas
import { FASES, MUNDOS } from './fases.js'; import { ENIGMAS, BASE_ENIGMA, ENERGIA } from './secretas.js';
export { FASES, MUNDOS, ENIGMAS, BASE_ENIGMA };
// fases comuns pelo índice; enigmas secretos a partir de BASE_ENIGMA, para nunca entrarem na contagem das fases
export const faseDe = i => FASES[i] || ENIGMAS[i - BASE_ENIGMA];
// célula de energia da Operação Sentinela: uma casa a mais em oito fases, apanhada como a moeda e sem mudar regra nenhuma
for (const f of FASES) if (ENERGIA[f.id] !== undefined) f.energia = ENERGIA[f.id];
export const LADO = 6, DIRS = [[-1, 0, 'esquerda'], [0, -1, 'cima'], [0, 1, 'baixo'], [1, 0, 'direita']], CORDA = { L: 0, U: 1, N: 2, Z: 3 }, OPOSTO = [3, 2, 1, 0], GIRA = [1, 3, 0, 2];
const MEDROSO = { sombra: 1, gato: 1 }, SETA = { '<': 0, '^': 1, v: 2, '>': 3 }, CHEFE = { realejo: 3, madame: 3, penumbra: 4 };
export const xy = i => [i % LADO, Math.floor(i / LADO)];
export function vizinho(p, d) { const x = p % LADO + DIRS[d][0], y = Math.floor(p / LADO) + DIRS[d][1]; return x < 0 || x >= LADO || y < 0 || y >= LADO ? -1 : y * LADO + x; }
export function inicio(F) { const z = F.mapa.join(''); const v = F.v.slice(); if (F.u) v.push([F.u[0], F.u[1]]); return { p: z.indexOf('@'), m: z.replace('@', '.'), n: 0, mo: 0, en: 0, mi: 0, fe: 0, alt: 0, gi: 1, noite: 0, po: 0, arg: 0, cr: 0, tb: [], eco: -1, ecoN: 0, fim: '', v: v.map(([t, p, x], k) => ({ k, t, p, h: CHEFE[t] || (t === 'casca' ? 2 : 1), d: typeof x === 'number' ? x : 2, r: Array.isArray(x) ? x : null, i: 0, ca: 0, an: 0, ...(F.u && k === F.v.length ? { u: 1, ca: 9 } : {}) })) }; }
export const portaAberta = (c, n) => c === 'p' ? n % 2 === 1 : n % 2 === 0;
export const restam = s => s.v.filter(e => e.h > 0 && !e.u && e.t !== 'gato').length;
export function fechado(s, i, d) { const c = s.m[i]; return c === '#' || c === 'A' || c === 'B' || c === 'k' || c === 'X' || c === 'P' || c === 'u' || (CORDA[c] !== undefined && CORDA[c] !== d) || (c === 'D' && restam(s) > 1) || s.eco === i || ((c === 'p' || c === 'q') && !portaAberta(c, s.n)) || (c === 'x' && !s.alt) || (c === 'y' && s.alt === 1); }
export const cheio = s => s.n % 2 === 0; // baiacu inchado nas jogadas pares
export function vista(s, e) { const l = []; if (s.noite) return l; let i = e.p; while ((i = vizinho(i, e.d)) >= 0 && !fechado(s, i)) { l.push(i); if (s.v.some(q => q !== e && q.h > 0 && !q.ca && q.p === i)) break; } return l; }
export const proximoTrem = (s, F = {}) => (F.trem || 3) - s.n % (F.trem || 3);
function turno(F, st, d0) {
  const s = { ...st, v: st.v.map(e => ({ ...e })) }, ev = []; const passou = new Set(); let d = d0, p = s.p, corre = 0, valeu = false, para = false; const g = s.m.split(''), sinc = () => { s.m = g.join(''); }, quem = i => i < 0 ? undefined : s.v.find(e => e.h > 0 && !e.ca && e.p === i);
  const cai = (e, como) => { e.h = 0; ev.push({ t: 'cai', k: e.k, como, em: e.p }); }, livre = i => i >= 0 && !fechado(s, i) && !quem(i) && i !== p && g[i] !== 'o' && g[i] !== '1' && g[i] !== '2' && g[i] !== 't' && g[i] !== 'a';
  const med = e => MEDROSO[e.t] || (F.casca && e.t === 'casca' && e.h < 2), pocos = [], sai = i => { if (g[i] === 'f') { g[i] = 'o'; sinc(); ev.push({ t: 'quebra', i }); } else if (g[i] === 't') { g[i] = 'X'; sinc(); ev.push({ t: 'tranca', i }); } }; let macio = false; if (s.po) s.po--;
  const salta = e => { const r = e.r; for (let j = 0; j < r.length; j++) { e.i = (e.i + 1) % r.length; const q = r[e.i]; if (q !== e.p && livre(q)) { ev.push({ t: 'salta', k: e.k, de: e.p, para: q }); e.p = q; return; } } };
  const cristal = i => { const f = [i]; for (let a = 0; a < f.length; a++) { g[f[a]] = '.'; ev.push({ t: 'cristal', i: f[a], onda: a }); for (let j = 0; j < 4; j++) { let q = f[a]; while ((q = vizinho(q, j)) >= 0 && g[q] !== '#') { if ('ABkXPu'.includes(g[q]) || (g[q] === 'D' && restam(s) > 1)) break; if (g[q] === 'R' && !f.includes(q)) f.push(q); const e = quem(q); if (e && !CHEFE[e.t] && e.t !== 'casca' && e.t !== 'gato' && !e.u) cai(e, 'luz'); } } } sinc(); };
  const ligou = []; let ecoEm = -1;
  for (let lim = 0; lim < 48 && !para && !s.fim; lim++) {
    const ch = p * 4 + d; if (passou.has(ch)) break; passou.add(ch); const n = vizinho(p, d);
    if (n >= 0 && g[n] === 'A' && corre) { const w = vizinho(n, d); if (w >= 0 && (g[w] === '.' || g[w] === 'o' || g[w] === 'R') && w !== s.eco) { const e = quem(w); if (!e || (!CHEFE[e.t] && e.t !== 'gato' && !e.u)) { const tapa = g[w] === 'o', luz = g[w] === 'R'; g[n] = '.'; if (!luz) g[w] = tapa ? '.' : 'B'; sinc(); s.tb = [...s.tb, [n, w, d, tapa]]; ev.push({ t: 'tomba', i: n, para: w, d, tapa }); if (e) cai(e, 'armario'); if (luz) { cristal(w); g[w] = 'B'; sinc(); } valeu = true; } } break; }
    if (n >= 0 && g[n] === 'k') { const w = vizinho(n, d); if (w >= 0 && g[w] === '.' && !quem(w) && w !== s.eco && (w !== F.moeda || s.mo) && !(F.u && w === F.u[1])) { g[n] = '.'; g[w] = 'k'; sinc(); valeu = true; ev.push({ t: 'balde', i: n, para: w, d }); } break; }
    if (n < 0 || fechado(s, n, d)) break; const e = quem(n);
    if (e) {
      if (e.t === 'gato') { s.fim = 'gato'; ev.push({ t: 'gato', k: e.k }); valeu = true; break; }
      if (e.t === 'vigia' && e.d === OPOSTO[d] && !e.u && !s.noite && !s.po) { s.fim = 'visto'; ev.push({ t: 'visto', k: e.k }); valeu = true; break; }
      if (e.t === 'baiacu' && cheio(s) && !e.u) { if (corre) ev.push({ t: 'espeta', k: e.k }); break; }
      if (e.t === 'casca' && !e.u) { if (!corre) break; valeu = true; if (e.h > 1) { e.h--; ev.push({ t: 'racha', k: e.k, d }); break; } }
      if (e.t === 'friagem' && !e.u) { let q = e.p, l = 0, foi = false; for (; ;) { const w = vizinho(q, d); if (w < 0 || fechado(s, w) || quem(w)) break; q = w; l++; if (g[q] === 'o') { foi = true; break; } } if (l) { ev.push({ t: 'empurra', k: e.k, de: e.p, para: q, d }); e.p = q; valeu = true; if (foi) cai(e, 'buraco'); break; } }
      if (CHEFE[e.t] && e.h > 1) { e.h--; valeu = true; ev.push({ t: 'fere', k: e.k, h: e.h, d }); const era = e.p; if (e.t === 'realejo') { s.gi = -s.gi; salta(e); } else if (e.t === 'madame') { salta(e); if (era !== e.p && g[era] === '.') { g[era] = '#'; sinc(); ev.push({ t: 'lustre', i: era }); } } else salta(e); break; }
      valeu = true; if ((e.t === 'riso' || e.t === 'pranto') && !e.u) { const o = s.v.find(q => q !== e && q.h > 0 && (q.t === 'riso' || q.t === 'pranto')); if (o && !o.ca) { e.ca = 3; ev.push({ t: 'golpe', k: e.k, d, i: n, volta: 1 }); break; } if (o) o.h = 0; } e.h = 0; ev.push({ t: 'golpe', k: e.k, d, i: n }); break;
    }
    sai(p); p = n; corre++; valeu = true; ev.push({ t: 'anda', i: n, d }); const c = g[n];
    if (c === 'o') { s.fim = 'caiu'; ev.push({ t: 'buraco', i: n }); } else if (c === 'R') cristal(n);
    else if (c === 'h') { ev.push({ t: 'rega', i: n }); g.forEach((q, i) => { if (q === 'm') { g[i] = 'c'; ev.push({ t: 'brota', i, agua: 1 }); } }); sinc(); } else if (c === 'n') { s.po = 2; g[n] = '.'; sinc(); ev.push({ t: 'polen', i: n }); } else if (c === 'r') { s.arg = 1; g[n] = '.'; sinc(); ev.push({ t: 'argola', i: n }); }
    else if (c === 'a') { g[n] = '.'; sinc(); pocos.push(n); ev.push({ t: 'estoura', i: n }); } else if (c === 'd') { g[n] = '.'; sinc(); macio = true; para = true; ev.push({ t: 'algodao', i: n }); }
    else if (c === 'c') { ev.push({ t: 'cipo', i: n }); para = true; } else if (c === 'b') { s.alt ^= 1; ev.push({ t: 'botao', i: n, alt: s.alt }); }
    else if (SETA[c] !== undefined) { if (SETA[c] !== d) ev.push({ t: 'corrente', i: n, d: SETA[c] }); d = SETA[c]; } else if (c === '1' || c === '2') { const o = g.findIndex((q, i) => q === c && i !== n); if (o >= 0) { ev.push({ t: 'portal', de: n, para: o }); p = o; if (quem(o)) para = true; } }
    else if (c === '3') { g.forEach((q, o) => { if (q === c && o !== n && !ligou.includes(o)) { ligou.push(o); ev.push({ t: 'toca', de: n, para: o }); } }); } else if (c === 'l') { s.noite ^= 1; ev.push({ t: 'luz', i: n, noite: s.noite }); } else if (c === 'e') { ecoEm = n; }
    else if (c === 'j') { const a = vizinho(n, d), b = a < 0 ? -1 : vizinho(a, d); if (b >= 0 && !fechado(s, b) && !quem(b) && g[b] !== '1' && g[b] !== '2') { ev.push({ t: 'mola', i: n, para: b, d }); p = b; const q = g[b]; if (q === 'o') { s.fim = 'caiu'; ev.push({ t: 'buraco', i: b }); } else if (q === 'R') cristal(b); else if (q === 'c') para = true; else if (q === 'b') { s.alt ^= 1; ev.push({ t: 'botao', i: b, alt: s.alt }); } else if (q === 'l') { s.noite ^= 1; ev.push({ t: 'luz', i: b, noite: s.noite }); } else if (SETA[q] !== undefined) d = SETA[q]; } else para = true; }
  }
  if (!valeu) return null; s.p = p; s.n++; const conta = e => e.h > 0 && !e.u && e.t !== 'gato', vivos = () => s.v.some(conta), ult = s.v.find(e => e.u); if (s.fim) return { ...s, ev };
  // acabou? sem último marcado, vence; com ele, o holofote acende e ele surge
  const fecha = () => { if (vivos() || s.fim || F.mi) return; if (!ult || ult.h <= 0) { s.fim = 'venceu'; return; } if (ult.ca && p !== ult.p && (!F.uTrem || s.n % (F.trem || 3) === 0)) { const x = s.v.find(e => e !== ult && e.h > 0 && e.p === ult.p); if (x) return; ult.ca = 0; ev.push({ t: 'surge', k: ult.k, i: ult.p }); } };
  if (!F.mi && !vivos() && (!ult || ult.h <= 0)) { s.fim = 'venceu'; return { ...s, ev }; }
  if (s.eco >= 0 && --s.ecoN <= 0) { ev.push({ t: 'ecoSome', i: s.eco }); s.eco = -1; } if (ecoEm >= 0 && ecoEm !== p && !quem(ecoEm)) { s.eco = ecoEm; s.ecoN = 2; ev.push({ t: 'eco', i: ecoEm }); }
  // telefone: quem enxerga o outro aparelho em linha reta vai atender; o mais perto primeiro
  for (const o of ligou) { let m = null; for (let j = 0; j < 4; j++) { let q = o, k = 0; while ((q = vizinho(q, j)) >= 0) { k++; const e = quem(q); if (e) { if (!CHEFE[e.t] && !e.u && (!m || k < m.k)) m = { e, k, d: OPOSTO[j] }; break; } if (!livre(q) && g[q] !== 'o') break; } } if (m && o !== p && !quem(o)) { const e = m.e, de = e.p; let q = e.p, foi = false; while (q !== o) { q = vizinho(q, m.d); if (g[q] === 'o' && e.t !== 'gato') { foi = true; break; } } e.p = q; e.d = m.d; ev.push({ t: 'atende', k: e.k, de, para: q, d: m.d }); if (foi) cai(e, 'buraco'); } }
  // susto: a sombra que fica ao lado do herói dispara para longe até bater em algo
  const foge = (e, j, de0) => { const de = e.p; let foi = false, w; if (g[e.p] === 'g' || e.an) return; if (s.arg) { s.arg = 0; e.an = 2; ev.push({ t: 'prende', k: e.k, i: e.p }); return; } for (; ;) { w = vizinho(e.p, j); if (w >= 0 && g[w] === 'o' && !quem(w) && e.t !== 'gato') { e.p = w; foi = true; break; } if (!livre(w)) break; e.p = w; if (g[w] === 'c' || g[w] === 'g') break; } if (de !== e.p) ev.push({ t: 'foge', k: e.k, de, para: e.p, d: j, ...(de0 ? { passou: 1 } : {}), ...(g[e.p] === 'g' ? { gruda: 1 } : {}) }); if (foi) { cai(e, 'buraco'); return; } if (de !== e.p && g[e.p] !== 'g') { const o = quem(w); if (o && w >= 0 && o.t === 'vigia' && !o.u && !F.fixo) { if (o.d !== OPOSTO[j]) { o.d = OPOSTO[j]; ev.push({ t: 'vira', k: o.k, d: o.d }); } } else if (F.passa && o && med(o) && !o.u && w >= 0) foge(o, j, 1); } };
  if (!s.noite) for (const b of pocos) for (let j = 0; j < 4; j++) { const l = []; let q = b; while ((q = vizinho(q, j)) >= 0 && (q === p || !fechado(s, q))) { const e = quem(q); if (e && med(e) && !e.u) l.unshift(e); } for (const e of l) foge(e, j); }
  if (!F.calmo && !s.noite && !macio) for (let j = 0; j < 4; j++) { const e = quem(vizinho(p, j)); if (!e || !med(e) || e.u || ev.some(x => x.t === 'foge' && x.k === e.k)) continue; foge(e, j); }
  ev.push({ t: 'mundo' });
  if (F.giros && !(F.para && restam(s) <= 2)) for (const a of F.giros) { const gi = F.contra?.includes(a) ? -s.gi : s.gi, c = [a, a + 1, a + LADO + 1, a + LADO], r = i => { const j = c.indexOf(i); return j < 0 ? i : c[(j + gi + 4) % 4]; }; ev.push({ t: 'gira', i: a, s: gi }); if (r(p) !== p) { p = r(p); ev.push({ t: 'leva', i: p }); } for (const e of s.v) if (e.h > 0 && r(e.p) !== e.p) { const de = e.p; e.p = r(e.p); if (e.t === 'vigia') e.d = gi > 0 ? GIRA[e.d] : GIRA.indexOf(e.d); ev.push({ t: 'levaV', k: e.k, de, para: e.p }); } } s.p = p;
  if (F.roda && s.n % 2 === 0) { const [a, b] = F.roda, x = quem(a), y = quem(b), h = p === a || p === b; if (x || y || h) { if (h) p = s.p = p === a ? b : a; if (x) x.p = b; if (y) y.p = a; } ev.push({ t: 'cabine', a, b, h, ks: [x, y].filter(Boolean).map(e => [e.k, e.p]) }); }
  if (g.includes('u')) for (const i of g.map((c, i) => c === 'u' ? i : -1).filter(i => i >= 0)) { let q = i, k; for (; ;) { const w = vizinho(q, d0); if (w < 0 || g[w] !== '.' || w === p || w === s.eco || (w === F.moeda && !s.mo) || (F.u && w === F.u[1]) || F.roda?.includes(w)) break; const e = quem(w); if (e) { if (CHEFE[e.t] || e.t === 'gato' || e.u) break; e.h = 0; k = e.k; q = w; break; } q = w; } if (q !== i) { g[i] = '.'; g[q] = 'u'; sinc(); ev.push({ t: 'carro', i, para: q, d: d0, ...(k !== undefined ? { k } : {}) }); } }
  const passoAte = e => { const al = s.eco >= 0 ? s.eco : p, [x, y] = xy(e.p), [a, b] = xy(al), dx = a - x, dy = b - y, op = []; if (dx) op.push([Math.abs(dx), dx > 0 ? 3 : 0]); if (dy) op.push([Math.abs(dy) + .5 * (Math.abs(dy) >= Math.abs(dx)), dy > 0 ? 2 : 1]); op.sort((m, n) => n[0] - m[0]); for (const [, q] of op) { const w = vizinho(e.p, q); if (w === p) { ev.push({ t: 'passo', k: e.k, de: e.p, para: w, d: q }); e.p = w; s.fim = 'pego'; return; } if (livre(w)) { ev.push({ t: 'passo', k: e.k, de: e.p, para: w, d: q }); e.p = w; e.d = q; return; } } };
  for (const e of s.v) {
    if (e.h <= 0 || s.fim || e.u || e.t === 'gato') continue; if (e.an) { e.an--; if (!e.an) ev.push({ t: 'solta', k: e.k }); if (e.t !== 'sombra') continue; } if (e.ca) { e.ca--; if (e.ca === 1 && true) { if (p === e.p || s.v.some(q => q !== e && q.h > 0 && q.p === e.p)) e.ca = 2; else { e.ca = 0; ev.push({ t: 'volta', k: e.k }); } } continue; }
    if (e.t === 'molejo') { const a = e.r[(e.i + 1) % e.r.length]; if (livre(a)) { ev.push({ t: 'pula', k: e.k, de: e.p, para: a }); e.p = a; e.i = (e.i + 1) % e.r.length; } }
    else if (e.t === 'cuco') { for (let j = 0; j < 2; j++) { const w = vizinho(e.p, e.d); if (livre(w)) { ev.push({ t: 'passo', k: e.k, de: e.p, para: w, d: e.d }); e.p = w; break; } e.d = OPOSTO[e.d]; } }
    else if (e.t === 'reflexo') { const q = OPOSTO[d0], de = e.p; for (; ;) { const w = vizinho(e.p, q); if (!livre(w)) break; e.p = w; } if (de !== e.p) ev.push({ t: 'espelha', k: e.k, de, para: e.p, d: q }); }
    else if (e.t === 'cacaluz') passoAte(e); else if (e.t === 'penumbra' && e.h < 4 && s.n % 2 === 0) passoAte(e);
  }
  if (!s.fim && s.m.includes('T') && s.n % (F.trem || 3) === 0) { ev.push({ t: 'trem' }); if (s.m[p] === 'T') s.fim = 'trem'; for (const e of s.v) if (e.h > 0 && s.m[e.p] === 'T' && !e.ca && e.t !== 'gato' && !e.u) cai(e, 'trem'); }
  if (F.cresce && s.cr < F.cresce.length) { const i = F.cresce[s.cr++]; if (g[i] === '.' && i !== p && !quem(i)) { g[i] = 'c'; sinc(); ev.push({ t: 'brota', i }); } }
  if (!s.fim && F.boca) for (const [i, j] of F.boca) { const f = vizinho(i, j); if (f < 0) continue; if (f === p) { s.fim = 'planta'; ev.push({ t: 'nhac', i, d: j }); break; } const e = quem(f); if (e && !CHEFE[e.t] && !e.u && e.t !== 'gato') { e.h = 0; ev.push({ t: 'nhac', i, d: j, k: e.k }); } }
  if (!s.fim && !s.po) for (const e of s.v) if (e.t === 'vigia' && e.h > 0 && !e.u && vista(s, e).includes(p)) { s.fim = 'visto'; ev.push({ t: 'visto', k: e.k }); break; }
  fecha(); return { ...s, ev };
}
// a moeda e a célula de energia são apanhadas ao passar por cima ou parar nelas; não mudam nenhuma outra regra
const pisou = (e, i) => ((e.t === 'anda' || e.t === 'leva') && e.i === i) || ((e.t === 'portal' || e.t === 'mola') && e.para === i);
export function mover(F, st, d0) {
  const n = turno(F, st, d0); if (!n) return n;
  for (const [c, t, casa] of [['mo', 'moeda', F.moeda], ['en', 'energia', F.energia]]) { if (casa === undefined || st[c]) continue; const k = n.ev.findIndex(e => pisou(e, casa)); if (k >= 0) { n.ev.splice(k + 1, 0, { t, i: casa }); n[c] = 1; } }
  return F.mi ? missao(F, n) : n;
}
// Missão dos Enigmas CK, por cima das regras comuns. F.mi = { casas, ordem, erra, para, ritmo, feitos, saida, falsas }
// casas: selos, terminais, conexões ou sinais. ordem: só valem em sequência. erra: fora de ordem apaga todos. para: é preciso parar em cima. ritmo: só acende na jogada em que o trem passa
// feitos: o que precisa acontecer no tabuleiro (carro, susto, cristal, disco). saida: casa que vence com tudo aceso e ninguém de pé. falsas: saídas erradas
export const todos = M => (1 << (M.casas?.length || 0)) - 1, FEITOS = { carro: e => e.t === 'carro' && e.k !== undefined, susto: e => e.t === 'foge' && e.passou, cristal: e => e.t === 'cai' && e.como === 'luz', disco: e => e.t === 'levaV', armario: e => e.t === 'cai' && e.como === 'armario', trem: e => e.t === 'cai' && e.como === 'trem' };
function missao(F, s) {
  const M = F.mi, C = M.casas || [], tot = todos(M), ev = []; let fim = 0; const fica = (() => { let q = -1; for (const e of s.ev) { if (e.t === 'mundo') break; if (e.t === 'anda') q = e.i; else if (e.t === 'portal' || e.t === 'mola') q = e.para; } return q; })();
  const limpo = () => !s.v.some(e => e.h > 0 && !e.u && e.t !== 'gato') && !s.v.some(e => e.u && e.h > 0), feitos = () => (M.feitos || []).every((_, k) => s.fe >> k & 1);
  for (const [n_, e] of s.ev.entries()) {
    ev.push(e); (M.feitos || []).forEach((f, k) => { if (!(s.fe >> k & 1) && FEITOS[f](e)) { s.fe |= 1 << k; ev.push({ t: 'feito', k }); } });
    const i = e.t === 'anda' || e.t === 'leva' ? e.i : e.t === 'portal' || e.t === 'mola' ? e.para : -1; if (i < 0 || fim) continue;
    const k = C.indexOf(i); if (k >= 0 && !(s.mi >> k & 1) && (!M.para || i === fica && e.t !== 'leva')) { const vez = s.mi === (1 << k) - 1; if (M.ritmo && s.n % M.ritmo) ev.push({ t: 'apagado', i, k }); else if (!M.ordem || vez) { s.mi |= 1 << k; ev.push({ t: 'selo', i, k, n: C.filter((_, q) => s.mi >> q & 1).length }); } else if (M.erra && s.mi) { s.mi = 0; ev.push({ t: 'quebrou', i, k }); } else ev.push({ t: 'apagado', i, k }); }
    if (M.falsas?.includes(i)) fim = 'via'; else if (i === M.saida && s.mi === tot && feitos() && limpo() && !s.ev.slice(n_ + 1).some(q => q.t === 'cai' || q.t === 'golpe')) fim = 'venceu';
  }
  if (!s.fim && fim) { s.fim = fim; ev.push({ t: fim === 'via' ? 'viaErrada' : 'saida', i: fim === 'via' ? s.p : M.saida }); }
  if (!s.fim && M.saida === undefined && limpo()) { if (!feitos()) s.fim = 'faltou'; else if (s.mi === tot) s.fim = 'venceu'; }
  s.ev = ev; return s;
}
const chave = s => s.mi + '/' + s.fe + '/' + s.p + '|' + s.m + '|' + s.n % 6 + s.alt + s.gi + s.noite + s.eco + s.ecoN + s.po + s.arg + '.' + s.cr + '|' + s.v.map(e => e.h > 0 ? e.p + ',' + e.h + ',' + e.d + ',' + e.i + ',' + e.ca + e.an : '').join(';');
// Mestre da Prática (JJ): com que mecanismo cada vilão caiu e de que tipo ele era. Só lê os acontecimentos já decididos pelas regras
export const MEIOS = ['cristal', 'trem', 'armario', 'planta', 'carro', 'buraco'], COMO = { luz: 'cristal', trem: 'trem', armario: 'armario', buraco: 'buraco' };
const meio = e => e.t === 'cai' ? COMO[e.como] : e.k === undefined ? undefined : e.t === 'carro' ? 'carro' : e.t === 'nhac' ? 'planta' : undefined;
// estados = a partida inteira, jogada por jogada, como o jogo guarda para o Undo: o que foi desfeito não está na lista e não conta
export function pratica(estados) { const meios = new Set(), tipos = new Set(); for (const s of estados) for (const e of s.ev || []) { const m = meio(e); if (m) meios.add(m); if (m || e.t === 'golpe') { const q = s.v.find(x => x.k === e.k); if (q && q.t !== 'gato') tipos.add(q.t); } } return { meios: [...meios], tipos: [...tipos] }; }
// Busca em largura: devolve a menor sequência de direções, [] se já venceu, null se não há saída
// moeda = true exige terminar com a moeda na mão; moeda = 'en', com a célula de energia
export function resolver(F, e, lim = 60000, moeda = false) {
  if (e.fim) return e.fim === 'venceu' && (!moeda || e[moeda === 'en' ? 'en' : 'mo']) ? [] : null; const qual = moeda === 'en' ? 'en' : 'mo', chv = moeda ? s => s[qual] + chave(s) : chave; const visto = new Set([chv(e)]), q = [{ s: e, a: -1, d: -1 }];
  for (let i = 0; i < q.length && i < lim; i++) for (let d = 0; d < 4; d++) { const n = mover(F, q[i].s, d); if (!n) continue; if (n.fim === 'venceu' && (!moeda || n[qual])) { const h = [d]; for (let j = i; q[j].a >= 0; j = q[j].a) h.unshift(q[j].d); resolver.vistos = q.length; return h; } if (n.fim) continue; delete n.ev; const c = chv(n); if (visto.has(c)) continue; visto.add(c); q.push({ s: n, a: i, d }); }
  resolver.vistos = q.length; return null;
}
