// GERADO por src/build/atos.mjs a partir de src/atuacao/*.txt. Não edite aqui.
// Cada skin tem a própria pegada (POSES) e oito partituras exclusivas (ATOS): lobby, entrada, poder, travessura, vitória, impacto, finalização e corrida.
const TAM = { B: 6, H: 6, C: 3, N: 6, L: 6, R: 6, l: 4, r: 4, c: 2, e: 2, q: 2, P: 8, I: 8, g: 1 };
const suave = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / .25)), v = Math.min(1, Math.max(0, (b - t) / .25)); return u * u * (3 - 2 * u) * v * v * (3 - 2 * v) };
const nums = (x, ctx) => { const v = x.split(',').map(q => q === '' ? null : Number(q)); if (v.some(q => q !== null && isNaN(q))) throw Error('número em ' + x + ' (' + ctx + ')'); return v };
export function lerPose(s) { const o = {}; for (const x of s.trim().split(/\s+/)) { if (x.includes('=')) { const [k, v] = x.split('='); o[k] = k === 'amb' ? v.split(':').map((q, i) => i === 2 ? +q : q) : k === 'ph' || k === 'abs' ? +v : v; continue } const ch = x[0]; if (!TAM[ch]) throw Error('canal ' + x); o[ch] = nums(x.slice(1), s) } return o }
export function lerAto(s) {
  const p = s.split('|'), cab = p.shift().trim().split(/\s+/), d = +cab[0], c = { d, k: [], osc: [], fx: [] }; if (!(d > 0)) throw Error('duração: ' + s);
  for (const h of cab.slice(1)) { if (h[0] === 'h') c.hit = +h.slice(1); else if (h[0] === ':') c.tipo = h.slice(1); else if (h[0] === '!') c.som = h.slice(1).replace(/_/g, ' ') + '!'; else if (h[0] === 'v') c.live = +h.slice(1); else if (h === 'mole') c.mole = true; else if (h === 'toca') c.toca = true; else throw Error('cabeçalho ' + h) }
  let ant = -1;
  for (const seg of p) {
    const w = seg.trim().split(/\s+/); let ts = w.shift(), pas; if (/[!-]$/.test(ts)) { pas = ts.at(-1); ts = ts.slice(0, -1) } const t = +ts, o = {}; if (!(t >= 0) || t > d + 1e-6 || t < ant) throw Error('tempo inválido em: ' + seg + ' / ' + s.slice(0, 40)); ant = t;
    for (const x of w) {
      if (x[0] === '*') { const e = x.slice(1).split(':'); if (!/^[sjetoOpfcvhkrq]$/.test(e[0])) throw Error('efeito ' + x); c.fx.push([t, e]); continue }
      if (x[0] === '~' || x[0] === '^') { const [a, b] = x.slice(1).split(':'), n = nums(b, seg); if (!TAM[a[0]] || !(+a.slice(1) < TAM[a[0]])) throw Error('oscilador ' + x); c.osc.push([a[0], +a.slice(1), n[0], n[1], n[2] || 0, n[3] ?? null, n[4] ?? null, x[0] === '^']); continue }
      const ch = x[0]; if (!TAM[ch]) throw Error('canal ' + x + ' em ' + seg); const v = nums(x.slice(1), seg); if (v.length > TAM[ch]) throw Error('tamanho ' + x + ' em ' + seg); if (o[ch]) throw Error('repetido ' + ch + ' em ' + seg); o[ch] = v;
    }
    c.k.push([t, o, pas]);
  }
  if (c.k.length === 1 && c.k[0][0] === 0) c.k.push([d, c.k[0][1]]);
  if (c.osc.length) c.f = (t, g) => { for (const [ch, i, a, w, ph, de, ate, ab] of c.osc) { const e = de === null ? 1 : suave(t, de, ate); if (e) { const s = Math.sin(t * w + ph); g[ch][i] += a * e * (ab ? Math.abs(s) : s) } } };
  c.fx.sort((a, b) => a[0] - b[0]); return c;
}
