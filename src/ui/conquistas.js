// Tela, avisos e prêmios das conquistas. O que cada uma pede está em src/data/conquistas.js e a contagem, em src/engine/conquistas.js.
import { local, t } from '../idiomas/index.js';
import { CATEGORIAS, CONQUISTAS, TIPOS } from '../data/conquistas.js';
import { achou, confere, contaNova, juntaFicha, olha, registra } from '../engine/conquistas.js';
import { fechaRun, perfilDe, somaFolha } from '../engine/ficha.js';
import { CARDS } from '../data/cards/index.js';
import { CLASSES } from '../data/classes/index.js';
import { carregaFicha, salvaFicha } from './lib/storage.js';
import { som } from './som.js';

export const ficha = juntaFicha(carregaFicha()), ids = Object.keys(CONQUISTAS), $ = s => document.querySelector(s);
// Quem já jogava antes da Ficha da Guilda: aproveita, uma vez só, as vitórias que as conquistas já guardavam.
if (!ficha.migrada) {
  for (const c in CLASSES) if (ficha.runs[c]) { Object.assign(perfilDe(ficha, c), { runs: ficha.runs[c], vitorias: ficha.runs[c], rodada: 10 }); ficha.nivel[c] ??= 1; }
  for (const id in ficha.venceu) ficha.chefes[id] ??= { v: ficha.venceu[id].length, d: 0 };
  ficha.migrada = true; salvaFicha(ficha);
}
// O progresso mudou por fora (conta, em nuvem.js): troca o conteúdo da ficha sem trocar o objeto, que outros arquivos já usam.
export function recarregaFicha() { for (const k in ficha) delete ficha[k]; Object.assign(ficha, juntaFicha(carregaFicha()), { migrada: true }); vesteCartas(); }
let l = contaNova(), aba = 'combate', tudo = false; // tudo: só no modo de teste, mostra e deixa usar todos os prêmios
const tem = id => tudo || !!ficha.feitas[id];

/* ---------- contagem ---------- */
export const novaConta = salva => { l = Object.assign(contaNova(), salva); }; // salva: a conta de uma luta retomada
export const contaAtual = () => l;
export const vigia = (ev, teste) => olha(l, ev, teste ? null : ficha); // luta de teste não entra na ficha
export const toqueNaSineta = () => { l.toques++; };
// Uma passiva escolhida, na run de verdade.
export function contaPassiva(run) { if (run.debug) return; const k = 'passivas.' + run.cls; ficha.soma[k] = (ficha.soma[k] || 0) + 1; confereAgora(run); }
// Confere depois de cada jogada, ao entrar numa rodada e no fim da luta. Lutas de teste não contam.
export function confereAgora(run, extra = {}) {
  if (run.debug) return;
  if (extra.venceu) registra(ficha, run);
  if (l.poder && run.marcas) run.marcas.poder = true;
  const achados = achou(ficha);
  if (!run.dia) run.descobertas.push(...achados.filter(k => CARDS[k] && !run.descobertas.includes(k))); // já podem sair nesta run
  const novas = confere(ficha, { l, run, ...extra, fimDaRun: !!extra.venceu && run.stage === 'vitoria' });
  salvaFicha(ficha); [...achados, ...novas].forEach(avisa);
}
// Fim de uma luta: soma o que cada carta fez. Fim da run: fecha a ficha e guarda as novidades na run, para a tela mostrar.
export function encerra(run) {
  if (run.debug) return;
  somaFolha(run, l.folha); if (!['vitoria', 'derrota'].includes(run.stage)) return;
  run.novidades = fechaRun(ficha, run); salvaFicha(ficha); confereAgora(run);
}

/* ---------- aviso ---------- */
const MEDALHA = '<svg viewBox="0 0 100 100"><path class="o" fill="#d93a6a" d="M30 6h40l-8 36H38z"/><path fill="#8f2247" d="M50 6h20l-8 36H50z"/><circle class="o" cx="50" cy="62" r="30" fill="#f4be3f"/><circle cx="50" cy="62" r="20" fill="none" stroke="#b57a26" stroke-width="4"/><path fill="#fff3c0" stroke="#b57a26" stroke-width="3" stroke-linejoin="round" d="M50 46l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/></svg>';
// Conquista, carta de Descoberta ou poder alternativo: o que o aviso diz. Há conquistas com o mesmo id de uma carta comum (barril, fenix).
function anuncio(id) {
  if (CARDS[id]?.descoberta) { const d = CARDS[id], C = CLASSES[d.descoberta]; return { tipo: t('Descoberta'), nome: d.name, extra: !C ? t('Já pode sair nos pacotes de qualquer classe') : t('Já pode sair em {0}, de {1}', d.special ? t('Especiais') : C.archetypes[d.arch], C.name) }; }
  if (id.startsWith('poder:')) { const k = id.slice(6), C = Object.values(CLASSES).find(x => x.poderes[k]); return { tipo: t('Poder heroico novo'), nome: C.poderes[k].name, extra: t('Escolha na tela de baralho de {0}', C.name) }; }
  const c = CONQUISTAS[id]; return { tipo: t('Conquista'), nome: c.nome, extra: c.premio ? `${TIPOS[c.premio.tipo]}: ${c.premio.nome}` : t('Grau {0} de {1}', c.grau, c.de) };
}
const fila = []; let mostrando = false;
function avisa(id) { fila.push(id); if (!mostrando) proximo(); }
async function proximo() {
  const id = fila.shift(); if (!id) { mostrando = false; return; } mostrando = true;
  const c = anuncio(id), e = document.createElement('div'); e.className = 'conquista'; e.setAttribute('role', 'status');
  e.innerHTML = `${MEDALHA}<div><small>${c.tipo}</small><b>${c.nome}</b><span>${c.extra}</span></div>`; $('#stage').append(e); som('carimbo');
  await new Promise(r => setTimeout(r, fila.length ? 1700 : 3400)); // com outros na fila, passa mais rápido
  e.classList.add('sai'); await new Promise(r => setTimeout(r, 350)); e.remove(); proximo();
}

/* ---------- prêmios em uso ---------- */
export const emUso = tipo => { const id = ficha.uso[tipo]; return id && tem(id) && CONQUISTAS[id]?.premio?.tipo === tipo ? CONQUISTAS[id].premio : null; };
// Título escolhido, em letra menor. Vai sempre embaixo do nome da classe.
export const tituloEmUso = () => { const p = emUso('titulo'); return p ? `<small>${p.nome}</small>` : ''; };
const desenho = (p, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#1a1020" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${p.d}"/></g>`;
// Costas de uma carta com o verso escolhido, em 300x450. Vazio sem verso em uso.
const frente = v => `<rect x="3" y="3" width="294" height="444" rx="22" fill="${v.cor[1]}" stroke="#1a1020" stroke-width="6"/><rect x="24" y="24" width="252" height="402" rx="13" fill="none" stroke="${v.cor[0]}" stroke-width="9"/>${[[62, 62], [238, 62], [62, 388], [238, 388]].map(([x, y]) => `<path d="M${x} ${y - 15}l15 15-15 15-15-15z" fill="${v.cor[0]}"/>`).join('')}<circle cx="150" cy="225" r="88" fill="${v.cor[0]}" stroke="#1a1020" stroke-width="6"/>${desenho({ d: v.d }, 84, 159, 5.5)}`;
export const costas = () => { const v = emUso('verso'); return v ? `<svg class="dorso" viewBox="0 0 300 450" preserveAspectRatio="none" aria-hidden="true">${frente(v)}</svg>` : ''; };
// Moldura das cartas de criatura do jogador, em qualquer tela.
export function vesteCartas() { const m = emUso('moldura'), S = $('#stage'); S.classList.toggle('moldurada', !!m); S.style.setProperty('--mol', m ? m.cor[0] : ''); }
// Pinta a mesa com o que o jogador escolheu. Sem escolha, tudo volta ao original.
export function vestePremios(nome) {
  const v = emUso('verso'), m = emUso('moldura'), s = emUso('sineta'), P = $('#eu .plaq'), D = $('#deck svg'), S = $('#sineta');
  P.innerHTML = nome + tituloEmUso(); P.style.background = m ? m.cor[0] : ''; P.style.color = m ? m.cor[1] : '';
  D.querySelector('.verso')?.remove(); D.classList.toggle('vestido', !!v); vesteCartas();
  if (v) D.insertAdjacentHTML('beforeend', `<g class="verso">${[[40, 2, 7], [31, 1, -3], [24, 0, 1]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g} 50 78) scale(.35)">${frente(v)}</g>`).join('')}</g>`);
  S.classList.toggle('vestida', !!s); if (s) ['--s1', '--s2', '--s3'].forEach((k, i) => S.style.setProperty(k, s.cor[i]));
}
// Som da sineta escolhida.
export const somDaSineta = () => emUso('sineta')?.som ?? ['sineta'];
export const amostra = p => ({
  titulo: () => '<i class="am tit">“ ”</i>',
  verso: () => `<i class="am"><svg viewBox="0 0 60 76"><rect class="o" style="stroke-width:4" x="4" y="4" width="52" height="68" rx="8" fill="${p.cor[1]}"/><rect x="10" y="10" width="40" height="56" rx="4" fill="none" stroke="${p.cor[0]}" stroke-width="4"/>${desenho(p, 16, 24, 1.15)}</svg></i>`,
  moldura: () => `<i class="am mol" style="background:${p.cor[0]};color:${p.cor[1]}">Aa</i>`,
  sineta: () => `<i class="am"><svg viewBox="0 0 80 76"><path class="o" style="stroke-width:4" fill="#7a4636" d="M8 60h64l3 11H5z"/><path class="o" style="stroke-width:4" fill="${p.cor[0]}" d="M12 58c0-26 10-40 28-40s28 14 28 40z"/><path fill="${p.cor[1]}" d="M66 56H36c18-4 24-14 22-28 6 7 8 17 8 28z"/><path class="o" style="stroke-width:4" fill="${p.cor[2]}" d="M34 17c-1-9 13-9 12 0z"/></svg></i>`,
}[p.tipo]());

/* ---------- tela ---------- */
const COR = { combate: '#e8503a', numeros: '#3fb6c9', carreira: '#c98a2c', progresso: '#4fb286', colecao: '#5b7fe0', dificil: '#4b3a78', secreta: '#1a1020', classe: '#e0a63a' };
// Conquista progressiva: um cartão por grupo, no primeiro patamar que falta. O prêmio é o do último.
const ultimo = id => { const c = CONQUISTAS[id]; return c.grupo ? c.grupo + c.de : id; };
const cartoes = k => { const l = ids.filter(id => CONQUISTAS[id].cat === k); return l.filter(id => { const c = CONQUISTAS[id]; return !c.grupo || (feito(id) ? c.grau === c.de : c.grau === 1 || feito(c.grupo + (c.grau - 1))); }); };
const feito = id => !!ficha.feitas[id];
const num = n => n.toLocaleString(local);
function item(id) {
  const c = CONQUISTAS[id], dono = ultimo(id), feita = c.grupo ? feito(id) : tem(id), pode = tem(dono), oculta = c.secreta && !feita, p = CONQUISTAS[dono].premio, usa = ficha.uso[p.tipo] === dono, n = c.meta && Math.min(c.meta, c.valor(ficha));
  const antes = c.grau > 1 && !feita ? CONQUISTAS[c.grupo + (c.grau - 1)].texto : '', pinos = c.grupo ? `<small class="pinos" aria-label="${t('{0} de {1} graus', feita ? c.de : c.grau - 1, c.de)}">${Array.from({ length: c.de }, (_, i) => `<i class="${feito(c.grupo + (i + 1)) ? 'on' : ''}"></i>`).join('')}</small>` : '';
  return `<div class="cq ${feita ? 'feita' : c.grau > 1 ? 'meia' : ''}" style="--cor:${COR[c.cat]}"><i class="med">${feita || c.grau > 1 ? MEDALHA : '<svg viewBox="0 0 100 100"><use href="#s-cadeado"/></svg>'}${pinos}</i><div class="qual"><b>${oculta ? '???' : c.nome}</b><span>${oculta ? t('Conquista secreta.') : c.req}</span>${feita ? `<em>${c.texto}</em>` : c.meta ? `${antes ? `<em>${antes}</em>` : ''}<u role="img" aria-label="${t('{0} de {1}', num(n), num(c.meta))}"><i style="width:${100 * n / c.meta}%"></i><small>${t('{0} de {1}', num(n), num(c.meta))}</small></u>` : ''}</div>
<div class="premio">${oculta ? '<i class="am tit">?</i>' : amostra(p)}<span>${oculta ? t('Prêmio secreto') : `${TIPOS[p.tipo]}<br><b>${p.nome}</b>`}</span>${pode ? `<button class="btn men ${usa ? '' : 'sec'}" data-a="cqusa" data-v="${dono}" aria-pressed="${usa}">${usa ? t('Em uso') : t('Usar')}</button>` : ''}</div></div>`;
}
// partes: as abas da janela da Guilda.
export function telaConquistas(teste, partes = '') {
  const feitas = l => l.filter(feito).length, da = k => ids.filter(id => CONQUISTAS[id].cat === k), bt = (a, v, x, on) => `<button class="btn men ${on ? '' : 'sec'}" data-a="${a}" data-v="${v}" aria-pressed="${on}">${x}</button>`, lista = cartoes(aba).filter(id => !falta || !feito(id));
  return [t('Guilda'), '', `<div class="livro">${partes}<div>${Object.keys(CATEGORIAS).map(k => bt('cqaba', k, `${CATEGORIAS[k]} ${feitas(da(k))}/${da(k).length}`, k === aba)).join('')}</div><div>${bt('cqfalta', '', t('Só o que falta'), falta)}</div>${teste ? `<div>${bt('cqtudo', '', tudo ? 'Mostrando todas (teste)' : 'Mostrar todas (teste)', tudo)}</div>` : ''}</div><p class="miudo">${t('{0} de {1} conquistas', feitas(ids), ids.length)}</p><div class="cqs">${lista.map(item).join('')}</div>${lista.length ? '' : `<p>${t('Nada falta aqui. Tudo feito nesta categoria.')}</p>`}`];
}
export const trocaAba = k => { aba = k; };
// Filtro da janela: esconde as conquistas já feitas. Vale para todas as abas, até fechar o jogo.
let falta = false;
export const soFalta = () => { falta = !falta; };
export const mostraTudo = () => { tudo = !tudo; };
// Usar de novo o prêmio que já está em uso tira ele.
export const temPremio = tem;
export function usaPremio(id) { const k = CONQUISTAS[id].premio.tipo; if (!tem(id)) return; if (ficha.uso[k] === id) delete ficha.uso[k]; else ficha.uso[k] = id; salvaFicha(ficha); vesteCartas(); }
