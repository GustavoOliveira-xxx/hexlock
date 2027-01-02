import { ENIGMAS } from './secretas.js';
// Pista, dica opcional e porta do Enigma CK. Só lê o registro (secretas.js) e o progresso: um mascote novo não precisa de tela nova.
import { ICO } from './identidade.js';
// o sinal: um V de luz com dois traços que saem para os lados
export const SIMBOLO = '<svg class="sinal" viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="halo" d="M18 10L32 36 46 10M4 10h14M46 10h14"/><path class="traco" pathLength="100" d="M4 10h14L32 36 46 10h14"/></g><circle cx="32" cy="36" r="4.200" class="no"/></svg>';
// nome de cada pedido da missão, com a conta
const NUMERO = { 7: 'Seven', 8: 'Eight', 9: 'Nine', 10: 'Ten' };
export const MEIO = { cristal: 'crystal', trem: 'train', armario: 'locker', planta: 'snapping plant', carro: 'bumper car', buraco: 'pit' };
const CONTA = { meios: p => `Different machines used to beat a villain: ${p.tem} of ${p.de}${p.quais?.length ? ` (${p.quais.map(m => MEIO[m]).filter(Boolean).join(', ')})` : ''}`, tipos: p => `Different kinds of villain beaten: ${p.tem} of ${p.de}`, energia: p => `Energy cells from Worlds 1 and 2: ${p.tem} of ${p.de}`, golpes: p => `Kill Count: ${p.tem} of ${p.de}`, enigmas: (p, S) => p.de > 1 ? `${S.enigma.nome}: ${p.tem} of ${p.de}` : `${S.enigma.nome}: ${p.tem ? 'solved' : 'not solved yet'}`, secretas: p => `CK secrets found: ${p.tem} of ${p.de}`, campanha: p => `Levels cleared: ${p.tem} of ${p.de}`, moedas: p => `Coins found: ${p.tem} of ${p.de}` };
export function montarSegredo({ $, SECRETAS, secretaId, prog, falhou, mudou, verMapa, jogar }) {
  let S = null, volta = null; const c = $('segredo');
  const poe = (titulo, linhas, botoes, pedidos) => {
    $('segTitulo').textContent = titulo; $('segTexto').innerHTML = ''; for (const t of linhas) $('segTexto').append(Object.assign(document.createElement('p'), { textContent: t }));
    if (pedidos) { const u = Object.assign(document.createElement('ul'), { className: 'pedidos' }); for (const p of pedidos) u.append(Object.assign(document.createElement('li'), { textContent: CONTA[p.t](p, S), className: p.tem >= p.de ? 'ok' : '' })); $('segTexto').append(u); }
    $('segBotoes').innerHTML = botoes.map(([id, n, forte, f, feito]) => `<button id="${id}"${f === undefined ? '' : ` data-f="${f}"`} class="bj faixa ${forte ? 'our' : 'rox'}${feito ? ' feito' : ''}">${id.startsWith('segJoga') ? ICO.toca : id === 'segDica' ? ICO.holofote : id === 'segMapa' ? ICO.ingressos : ''}<b>${n}</b></button>`).join('');
  };
  const portas = q => { const E = S.enigma; return E.fases.length < 2 ? [['segJoga', q.skin ? 'Play again' : q.enigma ? 'Solved. Play again' : 'Play', 1, E.fase]] : E.fases.map((f, i) => [i ? 'segJoga' + i : 'segJoga', ENIGMAS[f].nome, !q.feitos.includes(ENIGMAS[f].id), f, q.feitos.includes(ENIGMAS[f].id)]); };
  // quatro momentos: ainda não, a pista está no mapa, o enigma foi achado, resolvido. A solução nunca aparece aqui
  function pinta(dica) {
    const p = prog(), q = p.secreta(S.id), E = S.enigma; c.dataset.e = q.skin ? 'feito' : q.pista ? 'achou' : p.pistaVisivel(S) ? 'pista' : 'cedo'; c.classList.toggle('cinco', E.fases.length > 1 && q.pista);
    if (q.skin) poe(S.missao.nome, [`${S.nome} is yours for good. The puzzle stays here, just for fun.`], portas(q));
    else if (q.pista) poe(S.missao.nome, dica ? E.verso : [q.enigma ? 'The enigma is behind you. The rest comes from playing, at your own pace.' : E.regra || 'A small puzzle someone left behind. No coins, no clock, as many tries as you want.'], [...(dica || q.enigma ? [] : [['segDica', 'A hint']]), ...portas(q)], dica ? null : p.pedidos(S));
    else if (p.pistaVisivel(S)) poe('Someone left a light on', dica ? [S.pista.onde] : ['There is a trail of light somewhere on the level map. Look around, it is not going anywhere.'], [...(dica ? [] : [['segDica', 'A hint']]), ['segMapa', 'Level map', 1]]);
    else poe('? ? ?', [S.pista.secretas ? `${NUMERO[S.pista.secretas] || S.pista.secretas} others come first.` : `Nothing to see yet. Keep playing World ${S.pista.mundo} and look around.`], []);
  }
  function abrir(id, noMapa) {
    S = secretaId(id); if (!S) return; if (noMapa) { try { prog().achar(id); } catch { prog().arm = null; prog().achar(id); falhou(); } }
    volta = document.activeElement; pinta(); c.hidden = false; c.scrollTop = 0; mudou(); ($('segBotoes').querySelector('.our') || $('segFecha')).focus({ preventScroll: true });
  }
  function fechar() { if (c.hidden) return; c.hidden = true; if (volta?.isConnected) volta.focus({ preventScroll: true }); else $('pista')?.focus({ preventScroll: true }); }
  $('segSinal').innerHTML = SIMBOLO; $('segFecha').onclick = fechar; c.onclick = e => { if (e.target === c) fechar(); };
  $('segBotoes').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'segDica') { pinta(true); $('segBotoes').querySelector('.our')?.focus({ preventScroll: true }); return; } c.hidden = true; if (b.id === 'segMapa') verMapa(); else jogar(S, +b.dataset.f); };
  // resumo no topo da aba Secret CK da coleção
  function painel() { const p = prog(), f = SECRETAS.filter(s => s.estado === 'playable' && !p.secreta(s.id).skin), acesa = f.filter(s => p.pistaVisivel(s) && !p.secreta(s.id).pista).length; $('painelSegredo').textContent = 'Not in the MorphPop and never part of the regular collection. No coins, no rush, no advantage in play. ' + (!f.length ? 'You found them all.' : acesa ? `${acesa === 1 ? 'One clue is' : acesa + ' clues are'} out there right now.` : f.some(s => p.secreta(s.id).pista) ? 'Tap a silhouette to go back to its enigma.' : 'Keep playing, the clues find their way.'); }
  const falta = S => { const l = prog().pedidos(S).filter(p => p.tem < p.de).map(p => CONTA[p.t](p, S)); return l.join(', '); };
  return { abrir, fechar, painel, falta, get aberto() { return !c.hidden; } };
}
