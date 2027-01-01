// Aba Progressão: origem de cada skin, contas feitas com o mesmo código do jogo e ferramentas para testar qualquer ponto
import { Progresso, memoria } from './progresso.js'; import { CAMPANHA, skinRegular, TOTAL, GACHA, PRINCIPAIS, VIRADAS, REGRA } from './colecao.js';
const TUDO = [...PRINCIPAIS, ...VIRADAS];
const completa = REGRA.custo * GACHA.length, sobra = TUDO.length - completa, fimCampanha = 1 + CAMPANHA.length + PRINCIPAIS.length / REGRA.custo;
const PONTOS = [[0, 'Início'], [2, 'Fase 2'], [6, 'Fase 6'], [12, 'Fim do mundo 1'], [48, 'Fim do mundo 4'], [60, 'Fim do mundo 5'], [120, 'Fim da campanha'], [completa, `Mais ${completa - PRINCIPAIS.length} da Plot Twist`], [200, 'Fim de tudo']];
export const SAIU = [
  ['Night Shift, o modo de farm', 'Removido. Agora cada fase dá uma moeda, uma vez só.'],
  ['Quadros e fragmentos de skin', 'Removidos. Duas moedas abrem uma skin inteira.'],
  ['Daily Show e presença diária', 'Removidos. Nada depende do dia em que você joga.'],
  ['Oito skins pagas e Director\'s Pass', 'Removidos. As oito foram para o gacha gratuito.'],
  ['Audition, por estrelas', 'Removida. O jogo não tem mais estrelas.'],
  ['Skins secretas', 'Removidas. Origem e prévia de todas ficam à vista na coleção.'],
  ['Lançar com 40 e soltar 46 por mês', 'Removido. Todas entram juntas e não vencem.'],
  ['Uma skin por mundo, na fase 12', 'Virou duas por mundo, nas fases 6 e 12.'],
  ['Ticket por Final Cut', 'Removido. A cena é só espetáculo.'],
];
const DECIDIR = ['Qual vai ser o nome da moeda? Enquanto você não escolhe, o jogo diz só coin.'];
const DECIDIDO = ['As 20 skins da campanha e a ordem delas.', 'Duas skins fixas por mundo e uma moeda colecionável por fase.', 'Sem estrelas e sem nota por número de jogadas.', 'A Plot Twist abre depois do mundo 10. Neste protótipo ela abre depois do mundo 1, para dar para testar.', 'O gacha é uma máquina que entrega tokens. Pegou o token, o personagem é seu.'];
export function montarProgressao({ $, dados, posicao, MUNDOS, demo, jogar, colecao, livre }) {
  const cara = (i, x = '') => `<li${x}><i class="tk" style="background-position:${posicao(i)}"></i><span lang="en">${dados[i].nome}</span></li>`;
  const pontos = PONTOS.map(([n, t]) => { const p = new Progresso(memoria()).lote(TUDO.slice(0, n)); return [t, n, p.d.skins.filter(i => skinRegular(i)?.origem === 'CAMPAIGN').length, p.d.aberturas.length, p.total, p.saldo]; });
  // um jogador de exemplo, com o sorteio de verdade, gravado passo a passo
  const guia = new Progresso(memoria()), ordem = [[0, 0]]; TUDO.forEach((f, i) => { const antes = new Set(guia.d.skins); guia.lote([f]); for (const s of guia.d.skins) if (!antes.has(s)) ordem.push([s, i + 1]); }); const quando = Object.fromEntries(ordem);
  $('progressao').innerHTML = `<section class="abre"><div><h1>As ${TOTAL} são suas, só jogando</h1><p>Duas skins fixas por mundo e uma surpresa a cada duas moedas. Cada fase guarda uma moeda, que só se pega uma vez.</p><p>Você termina a campanha com ${fimCampanha} e completa as ${TOTAL} em mais ${completa - PRINCIPAIS.length} fases. Aí ainda sobram ${TUDO.length - completa} fases novas para usar todas.</p><div class="linha"><button id="pJogar" class="forte">Jogar o mundo 1</button><button id="pColecao">Abrir a coleção</button></div></div></section>
<section><h2>Arraste e veja a coleção encher</h2><div id="ensaioCol"><label for="pFase" id="pLido"></label><input id="pFase" type="range" min="0" max="200" value="12"><ul class="rostos mosaico" id="pMosaico">${dados.map(d => cara(d.id, ` data-i="${d.id}"`)).join('')}</ul><div class="linha"><button id="pDemo" class="forte">Entrar no jogo com este progresso</button><button id="pReal">Voltar ao meu progresso</button><button id="pLivre" aria-pressed="false">Liberar todas as fases prontas</button></div><p class="nota" id="testeEstado" role="status"></p><p class="nota">Estes três botões são só para você testar. Não vão para o jogo.</p></div>
<div class="rola"><table><thead><tr><th>Marco</th><th>Moedas</th><th>Campanha</th><th>Máquina</th><th>Coleção</th><th>Saldo</th></tr></thead><tbody>${pontos.map(([t, n, c, g, tot, s]) => `<tr><td>${t}</td><td>${n}</td><td>${c}</td><td>${g}</td><td><b>${tot} de ${TOTAL}</b></td><td>${s}</td></tr>`).join('')}</tbody></table></div><p class="nota" style="margin-top:12px">Pegando todas as moedas e abrindo a cada par. As ${sobra} que sobram ficam guardadas para extras opcionais, que ainda não existem.</p></section>
<section style="background:var(--fundo)"><h2>As 20 da campanha</h2><p>Lista e ordem aprovadas por você. A fase 6 entrega a primeira, a fase 12 entrega a segunda.</p><ol id="vinte">${MUNDOS.map((m, w) => `<li><h3 lang="en">${w + 1}. ${m.nome}</h3>${CAMPANHA.filter(c => c[0] === w + 1).map(([, f, s, t]) => `<div><i class="tk" style="background-position:${posicao(s)}"></i><p><b lang="en">${dados[s].nome}</b><em>Fase ${f}</em><br>${t}</p></div>`).join('')}</li>`).join('')}</ol></section>
<section><h2>As ${GACHA.length} da máquina de tokens</h2><p>Mesma chance para todas as que faltam. Nunca sai repetida, nunca sai vazio, e a skin já está salva antes de a manivela girar. Na máquina, cada token é um personagem que ainda falta. Emerald é a padrão e fica fora.</p><ul class="rostos muitos">${GACHA.map(i => cara(i)).join('')}</ul></section>
<section style="background:var(--fundo)"><h2>O que saiu da proposta anterior</h2><dl class="troca">${SAIU.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="claro"><h2>O que você já decidiu</h2><ul>${DECIDIDO.map(t => `<li>${t}</li>`).join('')}</ul><h2 style="margin-top:26px">O que falta decidir</h2><ol>${DECIDIR.map(t => `<li>${t}</li>`).join('')}</ol></section>`;
  const li = [...$('pMosaico').children], pinta = () => { const n = +$('pFase').value; let t = 0; for (const x of li) { const v = quando[x.dataset.i] <= n; x.className = v ? '' : 'nao'; t += v; } const f = !n ? 'Antes de jogar' : n <= 120 ? `Mundo ${Math.ceil(n / 12)}, fase ${(n - 1) % 12 + 1}` : `Plot Twist, fase ${n - 120} de 80`; $('pLido').innerHTML = `<b>${t} de ${TOTAL}</b>${f}`; };
  $('pFase').oninput = pinta; pinta(); $('pJogar').onclick = jogar; $('pColecao').onclick = colecao; $('pDemo').onclick = () => { demo(+$('pFase').value); colecao(); }; $('pReal').onclick = () => demo(null); $('pLivre').onclick = e => e.target.setAttribute('aria-pressed', livre(!livre()));
}
