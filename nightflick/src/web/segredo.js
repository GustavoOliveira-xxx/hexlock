// Pista, dica opcional e porta do Enigma CK. Só lê o registro (secretas.js) e o progresso: um mascote novo não precisa de tela nova.
import { ICO } from './identidade.js';
// o sinal: um V de luz com dois traços que saem para os lados
export const SIMBOLO = '<svg class="sinal" viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="halo" d="M18 10L32 36 46 10M4 10h14M46 10h14"/><path class="traco" pathLength="100" d="M4 10h14L32 36 46 10h14"/></g><circle cx="32" cy="36" r="4.200" class="no"/></svg>';
export function montarSegredo({ $, SECRETAS, secretaId, prog, falhou, mudou, verMapa, jogar }) {
  let S = null, volta = null; const c = $('segredo');
  const poe = (titulo, linhas, botoes) => { $('segTitulo').textContent = titulo; $('segTexto').innerHTML = ''; for (const t of linhas) $('segTexto').append(Object.assign(document.createElement('p'), { textContent: t })); $('segBotoes').innerHTML = botoes.map(([id, n, forte]) => `<button id="${id}" class="bj faixa ${forte ? 'our' : 'rox'}">${id === 'segJoga' ? ICO.toca : id === 'segDica' ? ICO.holofote : id === 'segMapa' ? ICO.ingressos : ''}<b>${n}</b></button>`).join(''); };
  // quatro momentos: ainda não, a pista está no mapa, o enigma foi achado, resolvido. A solução nunca aparece aqui
  function pinta(dica) {
    const p = prog(), q = p.secreta(S.id), tem = q.skin; c.dataset.e = tem ? 'feito' : q.pista ? 'achou' : p.pistaVisivel(S) ? 'pista' : 'cedo';
    if (tem) poe('First Light', [`${S.nome} is yours for good. The puzzle stays here, just for fun.`], [['segJoga', 'Play again', 1]]);
    else if (q.pista) poe('First Light', dica ? S.enigma.verso : ['A small puzzle someone left behind. No coins, no clock, as many tries as you want.'], [...(dica ? [] : [['segDica', 'A hint']]), ['segJoga', 'Play', 1]]);
    else if (p.pistaVisivel(S)) poe('Someone left a light on', dica ? [S.pista.onde] : ['There is a trail of light somewhere on the level map. Look around, it is not going anywhere.'], [...(dica ? [] : [['segDica', 'A hint']]), ['segMapa', 'Level map', 1]]);
    else poe('? ? ?', [`Nothing to see yet. Finish World ${S.pista.mundo} and look around.`], []);
  }
  function abrir(id, noMapa) {
    S = secretaId(id); if (!S) return; if (noMapa) { try { prog().achar(id); } catch { prog().arm = null; prog().achar(id); falhou(); } }
    volta = document.activeElement; pinta(); c.hidden = false; mudou(); ($('segBotoes').querySelector('.our') || $('segFecha')).focus({ preventScroll: true });
  }
  function fechar() { if (c.hidden) return; c.hidden = true; if (volta?.isConnected) volta.focus({ preventScroll: true }); else $('pista')?.focus({ preventScroll: true }); }
  $('segSinal').innerHTML = SIMBOLO; $('segFecha').onclick = fechar; c.onclick = e => { if (e.target === c) fechar(); };
  $('segBotoes').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'segDica') { pinta(true); $('segBotoes').querySelector('.our')?.focus({ preventScroll: true }); return; } c.hidden = true; if (b.id === 'segMapa') verMapa(); else jogar(S); };
  // resumo no topo da aba Secret CK da coleção
  function painel() { const p = prog(), s = SECRETAS.find(s => s.estado === 'playable' && !p.secreta(s.id).skin); $('painelSegredo').textContent = 'Not in the MorphPop and never part of the 86. No coins, no rush, no advantage in play. ' + (!s ? 'You found them all.' : p.secreta(s.id).pista ? 'Tap the silhouette to go back to the enigma.' : p.pistaVisivel(s) ? 'One clue is out there right now.' : 'Keep playing, the clues find their way.'); }
  return { abrir, fechar, painel, get aberto() { return !c.hidden; } };
}
