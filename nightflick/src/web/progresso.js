// Progresso do jogador: fases, moedas, skins e aberturas. Sem tela e sem sorte escondida, para poder ser testado sozinho.
// O saldo nunca é guardado: é sempre moedas únicas menos o que foi gasto. Por isso não existe moeda em dobro.
import { REGRA, PADRAO, MARCO, GACHA, CATALOGO, OFICIAIS } from './colecao.js'; import { SECRETAS, secretaDe, secretaId, progressoVazio, jogaveis, ENIGMAS, ENERGIA, PRATICA_CERTA } from './secretas.js'; import { FASES } from './fases.js';
const CHAVES = ['nf-progresso-a', 'nf-progresso-b'], ORIGEM = Object.fromEntries(CATALOGO.map(c => [c.id, c]));
// quantos inimigos cada fase tem: a contagem global sai das fases vencidas, então repetir fase não rende e save antigo já entra somado
const VILOES = Object.fromEntries(FASES.map(f => [f.id, f.v.filter(v => v[0] !== 'gato').length + (f.u ? 1 : 0)]));
// tipos de vilão de cada fase (o gato não conta): vencer a fase é ter vencido todos eles
const TIPOS = Object.fromEntries(FASES.map(f => [f.id, [...new Set([...f.v.map(v => v[0]), ...(f.u ? [f.u[0]] : [])])].filter(t => t !== 'gato')]));
const soma = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const vazio = () => ({ v: 1, catalogo: REGRA.versao, rev: 0, fases: {}, moedas: [], skins: [PADRAO], aberturas: [], equipada: PADRAO, secretas: {}, energia: [], pratica: { meios: [], tipos: [] } });
// sorteio uniforme de verdade: descarta a sobra para nenhum número sair mais que outro
export function sorteioJusto(n) { const m = Math.floor(4294967296 / n) * n, b = new Uint32Array(1); do crypto.getRandomValues(b); while (b[0] >= m); return b[0] % n; }
export const memoria = (m = {}) => ({ getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = String(v); } });
const idsDe = s => s.enigma.fases.map(f => ENIGMAS[f].id);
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
  // save de antes das secretas ganha a gaveta vazia; IDs que esta versão não conhece ficam guardados como estão. Secreta nunca fica entre as regulares
  arrumarSecretas(d) { if (!d.secretas || typeof d.secretas !== 'object' || Array.isArray(d.secretas)) d.secretas = {}; d.skins = d.skins.filter(i => !secretaDe(i)); for (const s of SECRETAS) { const q = d.secretas[s.id]; if (!q) continue; const n = { ...progressoVazio(), ...q }; if (!Array.isArray(n.feitos)) n.feitos = []; if (n.skin || n.enigma) n.feitos = [...new Set([...n.feitos, ...idsDe(s)])]; n.enigma = idsDe(s).every(i => n.feitos.includes(i)); if (n.skin || n.feitos.length) n.pista = true; d.secretas[s.id] = n; } d.energia = Array.isArray(d.energia) ? [...new Set(d.energia)] : [];
    // save de antes da JJ: ganha o caderno vazio. Quem já via a pista do Baron com sete secretas fica com ela acesa, mesmo sem ter tocado
    if (!d.pratica || typeof d.pratica !== 'object') { for (const s of SECRETAS) if (s.pista.secretas && SECRETAS.filter(q => q !== s && d.secretas[q.id]?.skin).length >= s.pista.secretas - 1) d.secretas[s.id] = { ...progressoVazio(), ...d.secretas[s.id], pista: true }; }
    const q = d.pratica || {}; d.pratica = { meios: [...new Set(Array.isArray(q.meios) ? q.meios : [])], tipos: [...new Set(Array.isArray(q.tipos) ? q.tipos : [])] }; this.liberar(d); }
  // ---------- perguntas
  get saldo() { return this.d.moedas.length - this.d.aberturas.reduce((a, b) => a + b.custo, 0); }
  get faltam() { return GACHA.filter(i => !this.tem(i)); }
  get total() { return this.d.skins.length; }
  get equipada() { return this.d.equipada; }
  get pendente() { return this.d.aberturas.findLast?.(a => !a.vista) || null; }
  tem(i) { const s = secretaDe(i); return s ? !!this.d.secretas?.[s.id]?.skin : this.d.skins.includes(i); }
  // ---------- secretas CK: contador próprio, nunca somado às regulares
  secreta(id) { return { ...progressoVazio(), ...this.d.secretas?.[id] }; }
  get secretasTotal() { return jogaveis.filter(s => this.secreta(s.id).skin).length; }
  get secretasMeta() { return jogaveis.length; }
  get segredoPendente() { return jogaveis.find(s => { const q = this.secreta(s.id); return q.skin && !q.vista; }) || null; }
  pistaVisivel(s, d = this.d) { return s.estado === 'playable' && (!!d.secretas?.[s.id]?.pista || (s.pista.secretas ? SECRETAS.filter(q => q !== s && d.secretas?.[q.id]?.skin).length >= s.pista.secretas : !!d.fases[s.pista.depoisDe])); }
  temEnergia(f) { return !!this.d.energia?.includes(f); }
  golpes(d = this.d) { return Object.keys(d.fases).reduce((a, f) => a + (OFICIAIS.has(f) ? VILOES[f] || 0 : 0), 0); }
  // caderno da prática: o que foi anotado em partida vencida mais o que as fases vencidas já provam sozinhas. São conjuntos: repetir não soma
  praticou(d = this.d) { const f = Object.keys(d.fases).filter(f => OFICIAIS.has(f)); return { meios: [...new Set([...(d.pratica?.meios || []), ...f.map(x => PRATICA_CERTA[x]).filter(Boolean)])], tipos: [...new Set([...(d.pratica?.tipos || []), ...f.flatMap(x => TIPOS[x] || [])])] }; }
  // cada pedido da missão com quanto já tem e quanto precisa
  pedidos(s, d = this.d) {
    const q = d.secretas?.[s.id], n = { energia: () => (d.energia || []).filter(f => ENERGIA[f] !== undefined).length, golpes: () => this.golpes(d), enigmas: () => idsDe(s).filter(i => q?.feitos?.includes(i)).length, secretas: () => SECRETAS.filter(z => z !== s && d.secretas?.[z.id]?.skin).length, campanha: () => Object.keys(d.fases).filter(f => OFICIAIS.has(f)).length, moedas: () => d.moedas.length, meios: () => pr.meios.length, tipos: () => pr.tipos.length }, pr = this.praticou(d);
    return s.missao.pedidos.map(p => { const de = p.n ?? { enigmas: s.enigma.fases.length, campanha: OFICIAIS.size, moedas: OFICIAIS.size }[p.t]; return { t: p.t, tem: Math.min(de, n[p.t]()), de, ...(pr[p.t] ? { quais: pr[p.t] } : {}) }; });
  }
  // entrega o que já fechou, em qualquer ordem. Mexe só no rascunho recebido; quem chama grava de uma vez
  liberar(d) { const l = []; for (const s of jogaveis) { const q = d.secretas[s.id]; if (!q || q.skin || !q.feitos?.length || !this.pedidos(s, d).every(p => p.tem >= p.de)) continue; d.secretas[s.id] = { ...q, pista: true, enigma: true, skin: true }; l.push(s); } return l; }
  marcar(id, o) { const n = this.copia(); n.secretas = { ...n.secretas, [id]: { ...progressoVazio(), ...n.secretas?.[id], ...o } }; this.gravar(n); }
  achar(id) { this.ler(); const s = secretaId(id); if (!s || !this.pistaVisivel(s)) return false; if (!this.secreta(id).pista) this.marcar(id, { pista: true }); return true; }
  // chamada só com o enigma vencido. Guarda o enigma e, se a missão fechou, entrega uma única vez, sem moeda; repetir não muda nada
  decifrar(id, enigma) {
    this.ler(); const s = secretaId(id), r = { skin: null, primeira: false, nova: false }; if (!s || !this.pistaVisivel(s)) return r; const ids = idsDe(s), e = enigma ?? ids[0], q = this.secreta(id); if (!ids.includes(e)) return r; if (q.skin) { r.skin = s.skin; return r; } if (q.feitos.includes(e)) return r;
    const n = this.copia(), feitos = [...q.feitos, e]; n.secretas = { ...n.secretas, [id]: { ...q, pista: true, feitos, enigma: ids.every(i => feitos.includes(i)) } }; r.primeira = true; r.nova = this.liberar(n).includes(s); this.gravar(n); if (r.nova) r.skin = s.skin; return r;
  }
  viuSecreta(id) { this.ler(); const q = this.secreta(id); if (!q.skin || q.vista) return; try { this.marcar(id, { vista: true }); } catch { } }
  temMoeda(f) { return this.d.moedas.includes(f); }
  fez(f) { return !!this.d.fases[f]; }
  podeAbrir() { return this.saldo >= REGRA.custo && this.faltam.length > 0; }
  // ---------- mudanças
  // chamada só quando a fase foi vencida. A skin do marco não depende da moeda
  concluir(f, { moeda = false, energia = false, estrelas = 1, pratica = null } = {}) {
    this.ler(); const r = { moeda: false, skin: null, primeira: false, energia: false, secretas: [], meios: [] }; if (!OFICIAIS.has(f)) return r; const n = this.copia(), era = n.fases[f], sabia = this.praticou(); r.primeira = !era; let anotou = false; if (pratica) for (const t of ['meios', 'tipos']) for (const x of pratica[t] || []) if (!n.pratica[t].includes(x)) { n.pratica[t].push(x); anotou = true; } if (moeda && !n.moedas.includes(f)) { n.moedas.push(f); r.moeda = true; } if (energia && ENERGIA[f] !== undefined && !(n.energia ||= []).includes(f)) { n.energia.push(f); r.energia = true; } const s = MARCO[f]; if (s !== undefined && !n.skins.includes(s)) { n.skins.push(s); r.skin = s; }
    if (era && era.e >= estrelas && !r.moeda && !r.energia && !anotou && r.skin === null) return r; n.fases[f] = { e: Math.max(era?.e || 0, estrelas) }; r.meios = this.praticou(n).meios.filter(x => !sabia.meios.includes(x)); r.secretas = this.liberar(n); this.gravar(n); return r;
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
