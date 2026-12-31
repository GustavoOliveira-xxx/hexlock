// Progresso do jogador: fases, moedas, skins e aberturas. Sem tela e sem sorte escondida, para poder ser testado sozinho.
// O saldo nunca é guardado: é sempre moedas únicas menos o que foi gasto. Por isso não existe moeda em dobro.
import { REGRA, PADRAO, MARCO, GACHA, CATALOGO, OFICIAIS } from './colecao.js'; import { SECRETAS, secretaDe, secretaId, progressoVazio, jogaveis } from './secretas.js';
const CHAVES = ['nf-progresso-a', 'nf-progresso-b'], ORIGEM = Object.fromEntries(CATALOGO.map(c => [c.id, c]));
const soma = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const vazio = () => ({ v: 1, catalogo: REGRA.versao, rev: 0, fases: {}, moedas: [], skins: [PADRAO], aberturas: [], equipada: PADRAO, secretas: {} });
// sorteio uniforme de verdade: descarta a sobra para nenhum número sair mais que outro
export function sorteioJusto(n) { const m = Math.floor(4294967296 / n) * n, b = new Uint32Array(1); do crypto.getRandomValues(b); while (b[0] >= m); return b[0] % n; }
export const memoria = (m = {}) => ({ getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = String(v); } });
export class Progresso {
  constructor(armazem, sorteio = sorteioJusto) { this.arm = armazem; this.sorteio = sorteio; this.guarda = true; this.d = vazio(); this.ler(); }
  // ---------- guardar: duas cópias alternadas com conferência; se uma estragar, a outra vale
  lido(k) { try { const t = this.arm?.getItem(k); if (!t) return null; const p = t.indexOf('|'), c = t.slice(p + 1); if (soma(c) !== t.slice(0, p)) return null; const d = JSON.parse(c); return d && d.v >= 1 && Array.isArray(d.moedas) ? d : null; } catch { return null; } }
  ler() { const l = CHAVES.map(k => this.lido(k)).filter(Boolean).sort((a, b) => b.rev - a.rev); if (l[0] && l[0].rev >= this.d.rev) this.d = l[0]; else if (!l[0] && !this.d.rev) this.migrar(); this.arrumar(); return this; }
  // grava primeiro, só depois vale: se a gravação falhar, nada mudou
  gravar(n) { n.rev = this.d.rev + 1; const c = JSON.stringify(n); if (this.arm) { try { this.arm.setItem(CHAVES[n.rev % 2], soma(c) + '|' + c); this.guarda = true; } catch (e) { this.guarda = false; e.semGravar = true; throw e; } } this.d = n; this.mudou?.(); }
  copia() { return JSON.parse(JSON.stringify(this.d)); }
  // versão antiga do protótipo guardava só estrelas por posição; vira fase concluída, sem inventar moeda. A chave antiga fica onde está
  migrar() { let v; try { v = JSON.parse(this.arm?.getItem('nf-stars') || 'null'); } catch { } if (!v || typeof v !== 'object') return; const DE = ['1-01', '1-02', '1-04'], n = vazio(); DE.forEach((id, i) => { if (v[i]) n.fases[id] = { e: Math.min(3, +v[i] || 1) }; }); if (Object.keys(n.fases).length) try { this.gravar(n); } catch { this.d = n; } }
  // confere o que foi lido: skin de marco que faltou é entregue, repetição some, nada conquistado é tirado
  arrumar() { const d = this.d; d.moedas = [...new Set(d.moedas)]; for (const f in d.fases) if (MARCO[f] !== undefined) d.skins.push(MARCO[f]); for (const a of d.aberturas) d.skins.push(a.skin); d.skins = [...new Set([PADRAO, ...d.skins])]; this.arrumarSecretas(d); if (!this.tem(d.equipada)) d.equipada = PADRAO; }
  // save de antes das secretas ganha a gaveta vazia; IDs que esta versão não conhece ficam guardados como estão. Secreta nunca fica entre as 86
  arrumarSecretas(d) { if (!d.secretas || typeof d.secretas !== 'object' || Array.isArray(d.secretas)) d.secretas = {}; d.skins = d.skins.filter(i => !secretaDe(i)); for (const s of SECRETAS) { const q = d.secretas[s.id]; if (!q) continue; const n = { ...progressoVazio(), ...q }; if (n.enigma) n.skin = true; if (n.skin) n.pista = true; d.secretas[s.id] = n; } }
  // ---------- perguntas
  get saldo() { return this.d.moedas.length - this.d.aberturas.reduce((a, b) => a + b.custo, 0); }
  get faltam() { return GACHA.filter(i => !this.tem(i)); }
  get total() { return this.d.skins.length; }
  get equipada() { return this.d.equipada; }
  get pendente() { return this.d.aberturas.findLast?.(a => !a.vista) || null; }
  tem(i) { const s = secretaDe(i); return s ? !!this.d.secretas?.[s.id]?.skin : this.d.skins.includes(i); }
  // ---------- secretas CK: contador próprio, nunca somado às 86
  secreta(id) { return { ...progressoVazio(), ...this.d.secretas?.[id] }; }
  get secretasTotal() { return jogaveis.filter(s => this.secreta(s.id).skin).length; }
  get secretasMeta() { return jogaveis.length; }
  get segredoPendente() { return jogaveis.find(s => { const q = this.secreta(s.id); return q.skin && !q.vista; }) || null; }
  pistaVisivel(s) { return s.estado === 'playable' && this.fez(s.pista.depoisDe); }
  marcar(id, o) { const n = this.copia(); n.secretas = { ...n.secretas, [id]: { ...progressoVazio(), ...n.secretas?.[id], ...o } }; this.gravar(n); }
  achar(id) { this.ler(); const s = secretaId(id); if (!s || !this.pistaVisivel(s)) return false; if (!this.secreta(id).pista) this.marcar(id, { pista: true }); return true; }
  // chamada só com o enigma vencido. Entrega uma única vez, sem moeda; repetir devolve a mesma skin e não muda nada
  decifrar(id) { this.ler(); const s = secretaId(id), r = { skin: null, primeira: false }; if (!s || !this.pistaVisivel(s)) return r; r.skin = s.skin; if (this.secreta(id).skin) return r; this.marcar(id, { pista: true, enigma: true, skin: true }); r.primeira = true; return r; }
  viuSecreta(id) { this.ler(); const q = this.secreta(id); if (!q.skin || q.vista) return; try { this.marcar(id, { vista: true }); } catch { } }
  temMoeda(f) { return this.d.moedas.includes(f); }
  fez(f) { return !!this.d.fases[f]; }
  podeAbrir() { return this.saldo >= REGRA.custo && this.faltam.length > 0; }
  // ---------- mudanças
  // chamada só quando a fase foi vencida. A skin do marco não depende da moeda
  concluir(f, { moeda = false, estrelas = 1 } = {}) {
    this.ler(); const r = { moeda: false, skin: null, primeira: false }; if (!OFICIAIS.has(f)) return r; const n = this.copia(), era = n.fases[f]; r.primeira = !era; if (moeda && !n.moedas.includes(f)) { n.moedas.push(f); r.moeda = true; } const s = MARCO[f]; if (s !== undefined && !n.skins.includes(s)) { n.skins.push(s); r.skin = s; }
    if (era && era.e >= estrelas && !r.moeda && r.skin === null) return r; n.fases[f] = { e: Math.max(era?.e || 0, estrelas) }; this.gravar(n); return r;
  }
  // várias fases de uma vez, com moeda, abrindo a cada par: usado na demonstração e nas contas
  lote(ids) { for (const f of ids) { this.concluir(f, { moeda: true, estrelas: 2 }); while (this.podeAbrir()) { const a = this.abrir(); this.d.aberturas[a.n].vista = true; } } return this; }
  // numero = quantas aberturas a tela já conhece. Toque repetido com o mesmo número devolve o mesmo resultado, sem gastar de novo
  abrir(numero = this.d.aberturas.length) {
    this.ler(); const ja = this.d.aberturas[numero]; if (ja) return { ...ja, repetida: true }; if (numero !== this.d.aberturas.length) return null; const l = this.faltam; if (this.saldo < REGRA.custo || !l.length) return null;
    const n = this.copia(), a = { n: numero, skin: l[this.sorteio(l.length)], custo: REGRA.custo, entre: l.length, vista: false }; n.aberturas.push(a); n.skins.push(a.skin); this.gravar(n); return { ...a };
  }
  viu(numero) { this.ler(); const n = this.copia(), a = n.aberturas[numero]; if (!a || a.vista) return; a.vista = true; try { this.gravar(n); } catch { } }
  equipar(i) { if (!this.tem(i) || !(ORIGEM[i] || secretaDe(i))) return false; this.ler(); if (i === this.d.equipada) return true; const n = this.copia(); n.equipada = i; try { this.gravar(n); } catch { this.d = n; } return true; }
}
