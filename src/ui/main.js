import '../idiomas/aplica.js'; // primeiro de todos: põe os dados no idioma escolhido
import { guardaIdioma, idioma, local, t } from '../idiomas/index.js';
// Telas, animações e controles. As regras ficam em src/engine; aqui só se desenha o estado e os eventos.
import { createBattle, mulligan, playCard, attack, usePower, choose, vidaDoChefe, act, endTurn, heroAttack, offer, whyNotPlay, whyNotPower, canAttack, canHeroAttack, canOffer, canRetreat, retreat, cardLimit, attackTargets, heroAttackTargets, heldBy, hidden, getAtk, getCost, getWeaponAtk, def, find, openSlots } from '../engine/battle/index.js';
import { enemyAction } from '../engine/ai/index.js';
import { nextStep } from './battle/selection.js';
import { ANOMALIAS, anomaliaDe } from '../data/anomalias.js';
import { donoDe, promovidaDe } from '../data/promovidas.js';
import { chooseMission, contrato, deckOf, lutaDe, newRun, enemyOf, quadroDe, winBattle, loseBattle, takePack, refusePack, takePassive, takeSpecial, leaveShop } from '../engine/run/index.js';
import { makeShop, podeRolar, rollShop, SHOP, useShop, whyNotShop } from '../engine/run/shop.js';
import { hoje, runDoDia, servicoDoDia } from '../engine/run/dia.js';
import { debugRun, debugShop } from '../engine/run/debug.js';
import { fazPasso, lutaTutorial, naDemonstracao, naMesa, pagaTutorial, ROTEIRO, runTutorial, terminaRoteiro } from '../engine/run/tutorial.js';
import { CARDS } from '../data/cards/index.js';
import { TYPE_NAMES } from '../data/cards/helpers.js';
import { liberada, tipoLiberado } from '../data/liberada.js';
import { CLASSES, poderDe } from '../data/classes/index.js';
import { CONQUISTAS } from '../data/conquistas.js';
import { CLASSES_CONTRATO } from '../data/contratos.js';
import { ENEMIES } from '../data/enemies/index.js';
import { PASSIVES } from '../data/passives/index.js';
import { nomePalavra, PALAVRAS, palavrasDe } from '../data/keywords.js';
import { QUITADO } from './quitado.js';
import { explica, glossario, ligaPalavras, marca } from './palavras.js';
import { LAST_ROUND, MOEDA_RECUSA, DEBUG, SHOP_COINS, SHOP_ROLL, UNLOCK_ENEMY } from '../data/config.js';
import { drawn, portrait } from './art/index.js';
import { desenhaDiario, novoDiario } from './diario.js';
import { apagaLuta, carregaDiario, carregaLuta, salvaDiario, lembraPassivas, libera, libera3, liberado, liberado3, loadRun, passivasVistas, salvaLuta, saveRun, tutorialVisto, vistoTutorial } from './lib/storage.js';
import { atualiza } from './lib/versao.js';
import { balao, tiraBalao } from './tutorial.js';
import { daNota, mudaNota, preparaNotas, telaNotas } from './notas.js';
import { FRASES, PIADAS, TITULOS } from './textos.js';
import { ACOES as DA_CONTA, botaoConta, ligaNuvem, preparaConta, sincroniza, telaConta, telaPergunta } from './nuvem.js';
import GOB from './arte/spr_estagiario.webp';
import FANTASMA from './arte/spr_entregadora.webp';
import { FUNDO_ESTAGIARIO } from './art/fundos.js';
import HCACADOR from './arte/her_cacador_neutro.webp';
import HSHINOBI from './arte/her_shinobi_neutro.webp';
import HHACKER from './arte/her_hacker_neutro.webp';
import HEGHOUL from './arte/her_eghoul_neutro.webp';
import ATENDENTE from './arte/npc_atendente.webp';
import MENU from './arte/tela_menu.webp';
import MENU_ATENDENTE from './arte/menu_atendente.webp';
import { MENU_TRAS, MENU_FRENTE } from './menu.js';
import RATOS from './arte/che_ratos.webp';
import CENA from './arte/cen_ratos.webp';
import { cena } from './cenas.js';
import { som, musica, temMusica, existe, preparaVozes, calaMusica, interrompe, preparaMusica, temSom, estaMudo, alternaSom } from './som.js';
import { VOZES } from './invocacoes.js';
import { confereAgora, contaAtual, contaPassiva, costas, encerra, ficha, mostraTudo, soFalta, novaConta, somDaSineta, telaConquistas, tituloEmUso, toqueNaSineta, trocaAba, usaPremio, vesteCartas, vestePremios, vigia } from './conquistas.js';
import { arrasta, mudaQualidade, padroes, qualidade, telaAjustes, velocidade } from './ajustes.js';
import { carimbo, celaDescoberta, descobertaPresa, doMes, escolhaPoder, listaCaracteristicas, listaChefes, moeda, novidades, partesGuilda, poderSolto, prepara, seletor, telaClasses, telaDia, telaFicha, telaQuadro, textoDoDia, trocaAbaFicha } from './guilda.js';
import { ICONES } from './poderes.js';
import { ligaNevoa } from './nevoa.js';
import { CHEGADA, EFEITOS, ligaEspeciais, MOMENTOS, SEGUE } from './especiais.js';
import { GRUPOS_PASSIVA, listaClasses, listaPassivas, plano } from './classes.js';

// Ferramentas de teste: desligadas no jogo normal. Abrem com DEBUG, em config.js, ou com index.html#teste.
const TESTE = DEBUG || location.hash === '#teste';

const HER = { cacador: HCACADOR, shinobi: HSHINOBI, hacker: HHACKER, eghoul: HEGHOUL };
const $ = s => document.querySelector(s), calma = matchMedia('(prefers-reduced-motion:reduce)').matches, st = $('#stage');
// Cada desenho antigo tem fundo e figura. Os dois viram imagens separadas: a figura fica de pé no campo.
const RAIZ = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480">';
// Cada desenho só é montado na primeira vez que aparece.
const uri = new Proxy({}, { get: (c, k) => c[k] ??= portrait(k).match(/<svg class="portrait[^]*?<\/svg>/g).map(x => 'data:image/svg+xml,' + encodeURIComponent(x.replace(/<svg [^>]*>/, RAIZ))) });
// Na luta do Alfa, as criaturas que têm desenho "_chad" usam essa versão.
const CHADS = new Set(drawn().filter(k => k.endsWith('_chad')));
const pele = k => b?.enemyId === 'alfa' && T_.hidden && CHADS.has(k + '_chad') ? k + '_chad' : k;
const img = (k, c = 1, at = '') => `<img src="${uri[pele(k)][c]}" alt="" draggable="false" ${at}>`;
const FGOB = 'data:image/svg+xml,' + encodeURIComponent(FUNDO_ESTAGIARIO);
// Criaturas com arte nova, de corpo inteiro. As outras usam o desenho antigo sobre um pedestal.
const NOVAS = { estagiario: GOB, entregadora: FANTASMA };
const quadro = k => k === 'estagiario' ? `<div class="quadro"><img src="${FGOB}" alt="" draggable="false"><img class="gob" src="${GOB}" alt="" draggable="false"></div>` : `<div class="quadro">${img(k, 0)}${NOVAS[k] ? `<img class="nova" src="${NOVAS[k]}" alt="" draggable="false">` : img(k)}</div>`;
const us = i => `<svg width="100%" height="100%"><use href="#s-${i}"/></svg>`;
const esp = ms => new Promise(r => setTimeout(r, (calma ? ms * .4 : ms) / velocidade()));
// Sem enfeite: aparelho que pede menos movimento ou qualidade mínima. O que explica a jogada (golpe, número, carta que anda) continua.
const seco = () => calma || !qualidade();
// Filtro animado redesenha a figura a cada quadro: na mínima, a animação fica só com movimento e transparência.
const semFiltro = k => qualidade() ? k : k.map(({ filter, ...q }) => q);
const an = (el, k, o) => el ? el.animate(semFiltro(k), { fill: 'none', ...o, duration: calma ? 1 : o.duration }).finished.catch(() => {}) : Promise.resolve();
const QUICA = 'cubic-bezier(.34,1.56,.64,1)', SAI = 'cubic-bezier(.2,.8,.2,1)';
const XS = { player: [640, 960, 1280], enemy: [680, 960, 1240] }, YS = { player: 752, enemy: 480 };
let ESC = 1, DEITA = false, b = null, V = null, run = null, sel = null, busy = false, demo = false, hov = null, ger = 0, vagaJogada = null;
const U = new Map(), M = new Map();

/* ---------- cartas ---------- */
const VIA = { criatura: '--manila', magia: '--azul', equipamento: '--verde', campo: '--rosa', arma: '--lilas' };
const ABRE = new RegExp(`(${['Ao entrar', 'Ao morrer', 'Ao descartar', 'Maldição', t('Oferenda'), 'Em campo'].map(nomePalavra).join('|')}):`, 'g');
const negrito = x => x.replace(ABRE, '<b>$1:</b>');
// O texto com os termos marcados, para mostrar a explicação deles.
const texto = d => { const k = [...(d.tribute ? [`${nomePalavra('Tributo')} ${d.tribute}`] : []), ...(d.kw || []).map(nomePalavra)]; return marca((k.length ? `<b>${k.join('. ')}.</b> ` : '') + negrito(d.text || '')); };
// A frase só aparece na carta ampliada do Compêndio (o CSS esconde no resto), e só com PIADAS ligado, em textos.js.
const frase = id => (PIADAS && (CARDS[id].fine || FRASES[id])) || '';
const nomeTipo = d => d.type === 'magia' ? t('Magia comum') : TYPE_NAMES[d.type];
// Identidade de classe: um selo com o símbolo dela no canto de cima, à direita. Neutras e inimigas não têm.
const FICHAS = { cacador: ['substituto', 'hidra_ficha'], shinobi: ['kunai', 'clone_ficha'], hacker: ['popup_ficha', 'folha_ficha', 'encerrar', 'peca', 'antena_espia'], eghoul: ['fantasminha', 'aparicao', 'petisco', 'furao'] };
const dono = id => { const d = CARDS[id]; return d.inicial || d.special || Object.keys(CLASSES).find(k => d.arch in CLASSES[k].archetypes || CLASSES[k].deck.includes(id) || FICHAS[k].includes(id)) || ''; };
const SELO = {
  cacador: '<ellipse cx="50" cy="65" rx="21" ry="17"/><ellipse cx="22" cy="46" rx="8.5" ry="11.5" transform="rotate(-22 22 46)"/><ellipse cx="40" cy="29" rx="8.5" ry="12.5"/><ellipse cx="60" cy="29" rx="8.5" ry="12.5"/><ellipse cx="78" cy="46" rx="8.5" ry="11.5" transform="rotate(22 78 46)"/>',
  shinobi: '<path fill-rule="evenodd" d="M50 4 67 33 96 50 67 67 50 96 33 67 4 50 33 33zM50 41a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/>',
  hacker: '<path d="M10 20h17v12h13v12h13v13H40v12H27v12H10V67h13V55h13V46H23V34H10zM55 67h35v14H55z"/>',
  eghoul: '<path fill-rule="evenodd" d="M50 28 26 12v32l8-5c-9 6-14 14-14 24 0 9 5 14 12 16v13h36V79c7-2 12-7 12-16 0-10-5-18-14-24l8 5V12zM38 54a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM62 54a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"/>',
};
const selo = id => dono(id) ? `<div class="brasao ${dono(id)}" title="${CLASSES[dono(id)].name}"><svg viewBox="0 0 100 100">${SELO[dono(id)]}</svg></div>` : '';
// d: a carta como está no jogo ou, nas notas da atualização, como ela era.
function carta(id, d = CARDS[id]) {
  const x = texto(d), n = x.replace(/<[^>]+>/g, '').length;
  const base = d.type === 'criatura' ? ['losango', d.atk, 'cera', d.hp] : d.type === 'arma' ? ['losango', d.atk, 'escudo', d.dur] : null;
  return `<div class="aba"></div><div class="corpo"></div>${selo(id)}<div class="nome ${d.name.length > 16 ? 'longo' : ''}">${d.name}</div>
<div class="jan">${quadro(d.arte || id)}</div>
<div class="tipo">${nomeTipo(d)}${d.special ? ' ★' : ''}</div><div class="texto ${x ? '' : 'so'} ${n > 140 ? 'mini micro' : n > 92 ? 'mini' : n > 66 ? 'med' : ''}">${x ? `<span>${x}</span>` : ''}<em>${frase(id)}</em></div>
<div class="custo">${us('tinteiro')}<div class="num">${d.cost}</div></div>${base ? `<div class="base"><div class="at">${us(base[0])}<div class="num">${base[1]}</div></div><div class="vi">${us(base[2])}<div class="num">${base[3]}</div></div></div>` : ''}`;
}
function mk(id, cl = '', d = CARDS[id]) { const e = document.createElement('div'); e.className = `carta ${d.type} ${d.type === 'criatura' && (dono(id) || d.arch === 'neutra') ? 'minha' : ''} ${cl}`; if (dono(id)) e.dataset.dono = dono(id); e.style.setProperty('--via', `var(${VIA[d.type]})`); e.innerHTML = carta(id, d); return e; }
const mini = (id, s, at = '', q = 0, d = CARDS[id]) => { const e = mk(id, '', d); e.style.transform = `scale(${s})`; return `<button class="mc" ${at} data-c="${id}" aria-label="${d.name}" style="width:${300 * s}px;height:${450 * s}px">${e.outerHTML}${q > 1 ? `<div class="num qt">×${q}</div>` : ''}</button>`; };

/* ---------- carta em foco, grande na esquerda ---------- */
// Os equipamentos não entram no texto da criatura, que não teria espaço: cada um aparece ao passar o mouse no selo dele.
let fk = '';
function foco(id, c) {
  const F = $('#foco'), k = id ? id + (c ? JSON.stringify(c) : '') : ''; if (k === fk) return; fk = k;
  if (!id) { F.style.opacity = 0; return; }
  F.innerHTML = ''; const e = mk(id, 'guilda'), d = CARDS[id];
  if (c && c.owner) {
    const n = e.querySelectorAll('.base .num'), a = getAtk(V, c); n[0].textContent = a; n[1].textContent = Math.max(0, c.hp); if (c.mute) e.classList.add('calada');
    n[0].className = 'num' + cor(a, d.atk); n[1].className = 'num' + (c.hp < c.maxHp ? ' ferida' : cor(c.maxHp, d.hp));
    const ex = [...new Set([...c.kw, ...c.tempKw])].filter(x => !d.kw?.includes(x));
    e.querySelector('.texto').insertAdjacentHTML('afterbegin', (c.mute ? `<span class="cal"><b>${t('Calada:')}</b> ${t('perdeu os efeitos.')}</span>` : '') + (ex.length ? `<span><b>+ ${ex.map(nomePalavra).join('. ')}.</b></span>` : ''));
  }
  F.append(e); F.style.opacity = 1; an(e, [{ transform: 'scale(1.04) translateX(-24px) rotate(-2deg)' }, { transform: 'scale(1.14)' }], { duration: 150, easing: SAI });
}
const cor = (v, base) => v > base ? ' mais' : v < base ? ' menosn' : '';
// c: a criatura em campo, para listar cada equipamento dela com o efeito.
function insp(id, c, d = CARDS[id]) {
  if (sel) cancela(); const B = $('#insp'), ks = palavrasDe(texto(d));
  B.innerHTML = `<div class="cx"><div class="mold"></div><dl>${(c?.equips || []).map(q => `<dt class="${q.by !== (c.home || c.owner) ? 'mald' : 'eq'}">${CARDS[q.id].name}</dt><dd>${texto(CARDS[q.id])}</dd>`).join('')}${ks.map(k => `<dt>${nomePalavra(k)}</dt><dd>${PALAVRAS[k].texto}</dd>`).join('') || `<dt>${nomeTipo(d)}</dt><dd>${{ criatura: t('Ocupa uma das suas três colunas.'), magia: t('Faz efeito e vai para o descarte.'), equipamento: t('Fica preso a uma criatura. Cada uma pode levar vários, e todos somam.'), campo: t('Fica ativa pelo tempo escrito. Diferentes ficam juntas, e a repetida soma os turnos.'), arma: t('Seu herói ataca uma vez por turno e gasta 1 de durabilidade.') }[d.type]}</dd>`}</dl></div>`;
  B.querySelector('.mold').append(mk(id, '', d)); B.className = $('#cartas').className && $('#cartas .livro') ? 'on livrao' : 'on'; an(B.querySelector('.mold'), [{ transform: 'scale(.7) rotate(-6deg)' }, { transform: 'none' }], { duration: 260, easing: QUICA });
}
$('#insp').onclick = () => { $('#insp').className = ''; };
function dicaObj(e, f) { const D = $('#tip'), m = () => { const r = f(); if (!r) return; const [a, c, x, y] = r; D.innerHTML = `<b>${a}</b>${c}`; D.style.left = x + 'px'; D.style.top = y + 'px'; D.style.opacity = 1; }; e.addEventListener('pointerenter', m); e.addEventListener('focus', () => e.matches(':focus-visible') && m()); for (const v of ['pointerleave', 'blur']) e.addEventListener(v, () => { D.style.opacity = 0; }); }
// Lugar de um elemento na medida do palco, para pôr a dica em cima dele (ou embaixo, se não couber).
function perto(el, tip) { const r = el.getBoundingClientRect(), a = xy({ clientX: r.left, clientY: r.top }), c = xy({ clientX: r.right, clientY: r.bottom }), x0 = Math.min(a.x, c.x), y0 = Math.min(a.y, c.y), y1 = Math.max(a.y, c.y), w = tip.offsetWidth, h = tip.offsetHeight; return { x: Math.max(20, Math.min(1900 - w, x0 - 20)), y: y0 - h - 12 > 10 ? y0 - h - 12 : y1 + 12 }; }
const dica = x => { $('#dica span').textContent = x || ''; };

/* ---------- desenho do estado ---------- */
let figura = ''; const selos = new Map(); // variação do rosto do chefe e contadores das passivas dele e das suas
const vivo = () => !!b && !busy && b.phase === 'main' && b.active === 'player' && !b.winner;
const tint = v => `<svg class="tint ${v ? '' : 'vazio'}" viewBox="0 0 70 78"><path class="o" fill="#4b3a78" d="M10 28c-9 22-3 44 25 45 28 0 34-23 25-45z"/><path class="tinta" fill="#3fb6c9" d="M12 36c-4 18 2 31 23 32 21 0 27-14 23-32-15-5-31-4-46 0z"/><path class="o" fill="#e0a63a" d="M17 28l2-19h32l2 19z"/><path d="M17 44c-1 5-1 9 1 13" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
// Só mexe na tela quando o conteúdo mudou: desenha() roda a cada evento, e quase tudo fica igual.
const posto = new WeakMap(), poe = (el, h) => { if (posto.get(el) !== h) { posto.set(el, h); el.innerHTML = h; } };
const barra = (el, n, m, mais = '') => poe(el, Array.from({ length: Math.max(n, m) }, (_, i) => tint(i < n)).join('') + `<b>${n}/${m}</b>` + mais);
const GOTA = '<svg viewBox="0 0 60 70"><path class="o" style="stroke-width:5" fill="#7bd15a" d="M30 5C42 24 54 32 54 46a24 21 0 0 1-48 0C6 32 18 24 30 5z"/><path fill="#c9f7a8" d="M16 42c1-6 5-9 8-13 2 3-2 8-3 14-1 3-5 2-5-1z"/></svg><div class="num"></div>';
function criaU(c) {
  const e = document.createElement('div'), id = c.id, l = c.owner; e.className = `uni ${l === 'player' ? 'aliada' : 'rival'} ${NOVAS[id] ? 'nova-' + id : 'recorte'}`;
  e.style.cssText = `left:${XS[l][c.slot]}px;top:${YS[l]}px;--d:-${(c.uid * .7) % 2.6}s`;
  e.innerHTML = `<div class="sombra"></div><div class="fig">${NOVAS[id] ? `<img src="${NOVAS[id]}" alt="" draggable="false">` : `<div class="pau"></div>${img(id)}`}</div><button class="alvo" aria-label="${CARDS[id].name}"></button><div class="et at">${us('losango')}<div class="num"></div></div><div class="et vi">${us('cera')}<div class="num"></div></div><div class="espera">${us('ampulheta')}</div><div class="selos"></div><div class="ven" hidden>${GOTA}</div>${CARDS[id].offer ? `<button class="ofer">${nomePalavra('Oferenda')}</button>` : l === 'player' && CARDS[id].kw?.includes('Recuar') ? `<button class="ofer recuo">${nomePalavra('Recuar')}</button>` : ''}`;
  const o = { el: e, uid: c.uid, id, l, slot: c.slot, eq: '' }, B = e.querySelector('.alvo'), v = () => find(V, c.uid);
  B.addEventListener('pointerdown', ev => { if (!ev.button && !sel && l === 'player' && !busy) { ev.preventDefault(); mira({ kind: 'attack', uid: c.uid }, ev); } });
  B.addEventListener('click', ev => { if (ev.detail === 0) sel ? solta({ alvo: c.uid, vaga: l === 'player' ? c.slot : -1 }) : l === 'player' && mira({ kind: 'attack', uid: c.uid }); });
  B.addEventListener('contextmenu', ev => { ev.preventDefault(); insp(id, v()); });
  B.addEventListener('pointerenter', () => { if (sel?.kind === 'escolha') return; if (!sel || sel.kind !== 'card' || sel.fixo) foco(id, v()); }); B.addEventListener('pointerleave', () => { if (sel?.kind === 'escolha') return; if (!sel || sel.kind !== 'card' || sel.fixo) foco(null); });
  // Selo de equipamento: mostra a carta dele à esquerda. O "+N" lista os que não couberam. Clicar nele vale como clicar na criatura.
  const S = e.querySelector('.selos'), livre = () => !sel || (sel.kind !== 'escolha' && (sel.kind !== 'card' || sel.fixo));
  S.addEventListener('pointerover', ev => { const q = ev.target.closest('.selo'); if (!q || !livre()) return; const D = $('#tip'); if (q.dataset.eq) { D.style.opacity = 0; foco(q.dataset.eq); return; } foco(null); D.innerHTML = `<b>${t('Mais equipamentos')}</b>${v().equips.slice(0, -2).map(x => CARDS[x.id].name).join(', ')}.`; const p = perto(q, D); D.style.left = p.x + 'px'; D.style.top = p.y + 'px'; D.style.opacity = 1; });
  S.addEventListener('pointerleave', () => { $('#tip').style.opacity = 0; if (livre()) foco(null); });
  S.addEventListener('pointerdown', ev => { if (ev.pointerType === 'mouse') { $('#tip').style.opacity = 0; B.dispatchEvent(new PointerEvent('pointerdown', ev)); } });
  S.addEventListener('contextmenu', ev => { ev.preventDefault(); const q = ev.target.closest('[data-eq]'); q ? insp(q.dataset.eq) : insp(id, v()); });
  B.addEventListener('focus', () => { if (sel?.kind !== 'escolha' && B.matches(':focus-visible')) foco(id, v()); }); B.addEventListener('blur', () => { if (!sel) foco(null); });
  const of = e.querySelector('.ofer'); if (of?.classList.contains('recuo')) { of.onpointerdown = ev => ev.stopPropagation(); of.onclick = () => { if (vivo()) { cancela(); faz(() => retreat(b, c.uid)); } }; dicaObj(of, () => [nomePalavra('Recuar'), PALAVRAS.Recuar.texto, XS.player[o.slot] - 170, 330]); } else if (of) { of.onpointerdown = ev => ev.stopPropagation(); of.onclick = () => { if (vivo()) { cancela(); faz(() => offer(b, c.uid)); } }; dicaObj(of, () => [nomePalavra('Oferenda'), CARDS[id].offer.completo ? t('Sacrifica esta criatura: {0}. Você compra 1 carta. Uma vez por turno.', CARDS[id].offer.text) : t('Sacrifica esta criatura: {0} para a sua arma. Você compra 1 carta. Uma vez por turno.', CARDS[id].offer.text), XS.player[o.slot] - 170, 330]); }
  st.append(e); U.set(c.uid, o); return o;
}
function tiraU(uid) { const o = U.get(uid); if (o) { o.el.remove(); U.delete(uid); foco(null); } }
// Magias de campo: uma coluna de ícones de cada lado. A primeira fica no lugar de sempre; no lado do chefe, as outras pulam a arma dele.
const lugarCampo = (l, i) => l === 'player' ? { x: 454, y: 580 - i * 112 } : { x: i ? 1370 + i * 112 : 1246, y: 242 };
const campoDe = (l, uid) => $(l === 'player' ? '#campo-eu' : '#campo-ri').querySelector(`[data-uid="${uid}"]`);
function pintaCampos(l, F) {
  const E = $(l === 'player' ? '#campo-eu' : '#campo-ri'); for (const e of [...E.children]) if (!F.some(f => String(f.uid) === e.dataset.uid)) e.remove();
  F.forEach((f, i) => {
    let e = campoDe(l, f.uid); const p = lugarCampo(l, i);
    if (!e) { e = document.createElement('button'); e.className = 'cpo'; e.dataset.uid = f.uid; e.setAttribute('aria-label', CARDS[f.id].name); e.innerHTML = `<div class="disco">${quadro(f.id)}</div><div class="num"></div>`; e.onpointerenter = () => { if (!sel) foco(f.id); }; e.onpointerleave = () => { if (!sel) foco(null); }; e.oncontextmenu = ev => { ev.preventDefault(); insp(f.id); }; E.append(e); }
    e.style.left = p.x - 46 + 'px'; e.style.top = p.y - 46 + 'px'; e.querySelector('.num').textContent = f.turns ?? (f.vezes > 1 ? '×' + f.vezes : '');
  });
}
// No herói: a gota de Veneno (quantos turnos ainda dura) e a auréola do Modo Deus.
for (const [q, l] of [['#eu', 'player'], ['#rival', 'enemy']]) { const e = document.createElement('div'); e.className = 'vh'; e.hidden = true; e.innerHTML = GOTA; $(q).append(e); dicaObj(e, () => [nomePalavra('Veneno'), t('1 de dano no fim de cada turno do oponente. Ainda dura {0} {0|turno|turnos}.', V.sides[l].poison), l === 'player' ? 380 : 1150, l === 'player' ? 600 : 250]); }
$('#eu').insertAdjacentHTML('beforeend', '<div class="divino"><svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="40" ry="13" fill="none" stroke="#1a1020" stroke-width="15"/><ellipse cx="50" cy="50" rx="40" ry="13" fill="none" stroke="#ffd34d" stroke-width="8"/></svg></div>');
function desenha(s) {
  V = s; const p = s.sides.player, e = s.sides.enemy, vistos = new Set();
  for (const c of [...p.board, ...e.board]) {
    vistos.add(c.uid); if (U.get(c.uid) && (U.get(c.uid).l !== c.owner || U.get(c.uid).slot !== c.slot)) tiraU(c.uid); const o = U.get(c.uid) || criaU(c), d = CARDS[c.id], a = getAtk(s, c), [na, nv] = o.el.querySelectorAll('.et .num');
    na.textContent = a; nv.textContent = Math.max(0, c.hp); na.className = 'num' + cor(a, d.atk); nv.className = 'num' + (c.hp < c.maxHp ? ' ferida' : cor(c.maxHp, d.hp));
    const vn = o.el.querySelector('.ven'); vn.hidden = !c.poison; vn.querySelector('.num').textContent = c.poison || '';
    const q = c.equips.map(x => x.uid).join(); if (q !== o.eq) { // um selo por equipamento, até 3; acima disso, o último mostra quantos faltam
      const S = o.el.querySelector('.selos'), n = c.equips.length, ganhou = n > S.dataset.n, vis = n > 3 ? c.equips.slice(-2) : c.equips; o.eq = q; S.dataset.n = n;
      S.innerHTML = vis.map(x => `<div data-eq="${x.id}" class="selo ${x.by !== (c.home || c.owner) ? 'mald' : ''}">${quadro(x.id)}</div>`).join('') + (n > 3 ? `<div class="selo num resto">+${n - 2}</div>` : '');
      if (ganhou) an(S.children[vis.length - 1], [{ transform: 'scale(2.2) rotate(-40deg)' }, { transform: 'none' }], { duration: 320, easing: QUICA });
    }
  }
  for (const k of [...U.keys()]) if (!vistos.has(k)) tiraU(k);
  const naMao = new Set(p.hand.map(c => c.uid)), mostra = s.phase !== 'mulligan';
  for (const [k, c] of [...M]) if (!naMao.has(k)) { c.el.remove(); M.delete(k); }
  if (mostra) p.hand.forEach(c => { if (!M.has(c.uid)) criaC(c); });
  const R = $('#rival-mao'); while (R.children.length > e.hand.length) R.lastChild.remove(); while (R.children.length < e.hand.length) { const v = document.createElement('div'); v.className = 'carta'; v.innerHTML = `<div class="costas">${us('cadeado')}</div>`; R.append(v); }
  const n = e.hand.length; [...R.children].forEach((x, i) => { const k = i - (n - 1) / 2, w = Math.min(88, 420 / Math.max(1, n)); x.style.transform = `translate(${k * w}px,${-k * k * 3}px) rotate(${180 - k * 5}deg) scale(.4)`; });
  poe($('#rivaldeck'), `<div class="pilha"></div><div class="num">${e.deck.length}</div>`);
  $('#eu .vida .num').textContent = Math.max(0, p.hp); $('#rival .vida .num').textContent = Math.max(0, e.hp); $('#eu .vida .num').className = 'num' + (p.hp < p.maxHp ? ' ferida' : ''); $('#rival .vida .num').className = 'num' + (e.hp < e.maxHp ? ' ferida' : '');
  for (const [q, l] of [['#eu', p], ['#rival', e]]) $(q).classList.toggle('panico', l.hp > 0 && l.hp <= l.maxHp * .35);
  for (const [q, l] of [['#eu', p], ['#rival', e]]) { const G = $(q + ' .vh'); G.hidden = !l.poison; G.lastElementChild.textContent = l.poison || ''; }
  $('#eu').classList.toggle('deus', !!p.immune); pintaCampos('player', p.fields); pintaCampos('enemy', e.fields);
  barra($('#mana'), p.mana, p.maxMana, p.manaDebt ? `<small>${t('−{0} no próximo turno', p.manaDebt)}</small>` : ''); barra($('#rmana'), e.mana, e.maxMana);
  $('#turno').textContent = t('Turno {0}', Math.max(1, p.turns));
  $('#deck .num').textContent = p.deck.length; const D = p.discard.length; $('#descarte .num').textContent = D || '';
  poe($('#folhas'), Array.from({ length: Math.min(4, D) }, (_, i) => `<path class="o" style="stroke-width:4" fill="${['#f3f0e6', '#f4be3f', '#8fa8ee', '#8fd0b2'][i]}" d="M${14 + i * 2} ${92 - i * 13}l58-${6 + i * 3} 4 20-60 7z"/>`).join(''));
  const pw = poderDe(s.cls, s.poder); $('#poder .anel').style.strokeDashoffset = 251.3 * (1 - (p.power.progress < pw.req ? p.power.progress / pw.req : p.power.cooldown ? 1 - p.power.cooldown / pw.cooldown : 1));
  for (const [q, l] of [['#arma', p], ['#rarma', e]]) { const w = l.weapon, W = $(q); W.hidden = !w; if (!w) continue; const a = getWeaponAtk(s, l.id); if (W.dataset.uid !== String(w.uid)) { W.dataset.uid = w.uid; W.innerHTML = `<div class="disco">${quadro(w.id)}</div><div class="et at">${us('losango')}<div class="num"></div></div><div class="et vi">${us('escudo')}<div class="num"></div></div>`; } const [x, y] = W.querySelectorAll('.num'); x.textContent = a; x.className = 'num' + cor(a, CARDS[w.id].atk); y.textContent = CARDS[w.id].forever ? '∞' : w.dur; y.className = 'num' + cor(w.dur, CARDS[w.id].dur); }
  poe($('#fumaca'), Array.from({ length: p.smoke }, () => `<i>${us('fumo')}</i>`).join(''));
  $('#estado').innerHTML = [p.copyNext && t('Próxima magia em dobro'), p.stepped && t('Arma alcança o chefe'), p.charge && t('Próximo turno: arma +{0}, só contra criaturas', p.charge), p.noFace && t('Arma só ataca criaturas neste turno'), p.weapon?.garantia && t('Arma na garantia'), p.immune && t('Imune a dano'), p.heroStone && t('Seu herói virou pedra'), e.glare && t('Sem óculos: quem atacar vira pedra'), hidden(s, 'enemy') && t('A Cobra se escondeu: quebre o barril dela ou sofra 4'), e.mines && (e.mines > 1 ? t('Mina no chão: sua próxima criatura sofre 3 ({0} minas)', e.mines) : t('Mina no chão: sua próxima criatura sofre 3')), p.mines && t('Mina no chão: a próxima criatura dele sofre 3'), s.active === 'player' && mostra && e.turns > 0 && !e.turn.hurt && e.passives.includes('olhempramim') && t('Ele quer atenção: cause dano a ele ou sofra 3'), s.active === 'player' && mostra && cardLimit(s, 'player') && t('Ela vai pular seu turno: mais {0} {0|carta|cartas}', cardLimit(s, 'player') - p.cardsPlayed), s.active === 'player' && mostra && e.passives.some(i => PASSIVES[i].mutes?.(e, p)) && t('Sua próxima criatura entra calada'), e.nextOf.rato && t('Próximo rato dele: +{0} de ataque', e.nextOf.rato), e.shield && (e.shield > 1 ? t('Escudo dele: anula os próximos {0} danos', e.shield) : t('Escudo dele: anula o próximo dano')), p.shield && t('Seu escudo anula o próximo dano'), p.spellNull && (p.spellNull > 1 ? t('Suas próximas {0} magias serão anuladas', p.spellNull) : t('Sua próxima magia será anulada')), ...e.agenda.map(x => t('{0} dele chega em {1} {1|turno|turnos}', CARDS[x.id].name, x.turns || 1)), ...p.agenda.map(x => t('Sua {0} chega em {1} {1|turno|turnos}', CARDS[x.id].name, x.turns || 1)), p.nextBuff && t('Próxima criatura +{0}/+{1}', p.nextBuff.atk, p.nextBuff.hp), p.capNext?.menos && t('Próxima capturada custa {0} a menos', p.capNext.menos), p.capNext?.bonus && t('Próxima capturada +{0}/+{0}', p.capNext.bonus), p.dourada && t('A próxima arma que quebrar vira uma Kunai Dourada')].filter(Boolean).map(x => `<span>${x}</span>`).join('');
  $('#rbarril').hidden = !e.barrel; $('#rbarril .num').textContent = e.barrel;
  const jeito = e.once.rise && figura !== '_caido' ? '_javali' : hidden(s, 'enemy') ? '_oculta' : e.fase ? '_' + e.fase : e.glare ? '_olhar' : e.stress ? '_' + e.stress : ''; if (jeito !== figura) { figura = jeito; $('#rival .figc').innerHTML = chefe(s.enemyId + jeito); }
  $('#eu').classList.toggle('pedra', !!p.heroStone); for (const [k, B] of selos) { const i = B.passiva, n = PASSIVES[i].conta ? PASSIVES[i].conta(k === i ? e : p) : PASSIVES[i].stressMax ? `${e.stress}/${PASSIVES[i].stressMax}` : ['medusa', 'flautista'].includes(i) ? 2 - e.turns % 2 : ''; if (B.textContent !== String(n)) { B.textContent = n; pulo(B); } const f = PASSIVES[i].face?.(e); if (f && B.dataset.face !== f) { B.dataset.face = f; B.icone.innerHTML = quadro(f); } B.icone.classList.toggle('dorme', !!PASSIVES[i].dorme?.(e)); }
  st.classList.toggle('vez-rival', s.active === 'enemy' && mostra); marcas(); mao();
}
// O estouro do poder heroico toca uma vez por carga, quando ele fica pronto. O brilho contínuo é do CSS (.livre).
let carregado = false;
function tchan(pw) {
  const q = V.sides.player.power;
  if (q.cooldown > 0 || q.progress < poderDe(V.cls, V.poder).req) { carregado = false; return; }
  if (!pw || carregado) return; carregado = true; const P = $('#poder'); P.classList.remove('tchan'); void P.offsetWidth; P.classList.add('tchan'); an(P, [{ transform: 'scale(1)' }, { transform: 'scale(1.42) rotate(-10deg)', offset: .4 }, { transform: 'scale(.94) rotate(4deg)', offset: .7 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' });
}
function marcas() {
  if (!V) return; const on = vivo(), step = on && sel && !(sel.kind === 'card' && !sel.arr && !sel.fixo) ? passo() : null; let algo = false;
  const alvos = new Set(step && step.kind !== 'slot' ? step.valid : []), esc = new Set(sel ? [sel.uid, ...(sel.tributes || []), ...(sel.targets || [])] : []);
  st.classList.toggle('mirando', !!step && (alvos.size > 0));
  for (const [uid, o] of U) { const c = find(V, uid); if (!c) continue; const m = o.l === 'player', pode = on && m && canAttack(b, c), k = o.el.classList, of = o.el.querySelector('.ofer'); if (pode) algo = true;
    k.toggle('pronta', pode && !sel); k.toggle('dorme', m && c.sick && !canAttack(V, c)); k.toggle('pedra', !!c.stone && !c.sono); k.toggle('sono', c.sono === 'sono'); k.toggle('distraido', c.sono === 'distraido'); k.toggle('calada', !!c.mute); k.toggle('presa', !c.stone && !!heldBy(V, c)); k.toggle('bloqueio', !!c.block); k.toggle('encantada', !!c.home); k.toggle('cansada', m && !c.sick && c.attacks < 1 && V.active === 'player'); k.toggle('valida', alvos.has(uid)); k.toggle('escol', !!step && esc.has(uid)); if (of) { const da = on && (canOffer(b, c) || canRetreat(b, c)); if (da) algo = true; of.hidden = !da || !!sel; } }
  for (const [uid, c] of M) { const h = V.sides.player.hand.find(x => x.uid === uid); if (!h) continue; const cu = getCost(V, 'player', h), d = CARDS[h.id], ok = on && !whyNotPlay(b, 'player', uid); if (ok) algo = true; const k = c.el.classList; k.toggle('ok', ok); k.toggle('nao', on && !ok); k.toggle('menos', cu < d.cost); k.toggle('falta', cu > d.cost || cu > V.sides.player.mana); c.el.querySelector('.custo .num').textContent = cu; c.el.setAttribute('aria-label', t('{0}, custo {1}', d.name, cu)); }
  const arma = on && canHeroAttack(b, 'player'), pw = on && !whyNotPower(b); if (arma || pw) algo = true;
  $('#arma').classList.toggle('pronta', arma && !sel); $('#eu').classList.toggle('pronta', arma && !sel); $('#poder').classList.toggle('livre', pw); tchan(pw); $('#rival').classList.toggle('valida', alvos.has('hero:enemy')); $('#eu').classList.toggle('valida', alvos.has('hero:player'));
  document.querySelectorAll('.vaga').forEach((v, i) => v.classList.toggle('on', !!step && (step.kind === 'slot' ? step.valid.includes(i) : step.kind === 'confirm' && sel.kind === 'card' && !!CARDS[M.get(sel.uid)?.id]?.needsSpace && openSlots(b, 'player').includes(i))));
  const S = $('#sineta'); S.disabled = !on; S.classList.toggle('fim', on && !algo && !b.escolha); S.querySelector('.plaq2').textContent = V.active === 'player' ? t('Encerrar turno') : t('Turno rival');
  if (step) dica(step.kind === 'attack' || step.kind === 'heroAttack' ? (alvos.has('hero:enemy') ? hidden(b, 'enemy') ? t('Escolha o alvo ou bata no barril da Cobra.') : t('Escolha o alvo ou ataque direto o chefe.') : t('Escolha o alvo. O chefe só pode ser atacado com a mesa vazia.')) : step.hint);
}

/* ---------- mão ---------- */
function criaC(c) {
  const el = mk(c.id, c.cap ? 'presa-rede' : c.rast ? 'presa-rede no-rastro' : ''), o = { uid: c.uid, id: c.id, el, novo: true }; el.tabIndex = 0; el.setAttribute('role', 'button'); M.set(c.uid, o); $('#mao').append(el);
  el.addEventListener('focus', () => { if (el.matches(':focus-visible')) { hov = o; mao(); } }); el.addEventListener('blur', () => { if (hov === o && !sel) { hov = null; mao(); } });
  el.addEventListener('pointerdown', e => { if (!e.button) { e.preventDefault(); const c = cartaSob(xy(e)) || o, livre = !sel; if (!pega(c, e) && livre && e.pointerType === 'touch') { hov = c; hovMouse = true; mao(); } } }); el.addEventListener('contextmenu', e => { e.preventDefault(); insp((cartaSob(xy(e)) || o).id); });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (sel?.uid === o.uid) cancela(); else if (vivo()) { cancela(); if (pega(o)) { sel.fixo = true; avanca(); } } } const l = [...M.values()], i = l.indexOf(o), v = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (v) l[(i + v + l.length) % l.length].el.focus(); });
}
function mao() {
  const l = [...M.values()], n = l.length, s = sel?.kind === 'card' ? M.get(sel.uid) : null; if (!sel || s) foco((s || hov || {}).id);
  const base = Math.max(.587, Math.min(.66, .587 * (.8 + .21 * Math.max(1, Math.min(1.4, .68 / ESC))))), w = 300 * base, pa = Math.min(w * .76, (970 - w) / Math.max(1, n - 1)), hi = l.indexOf(hov);
  l.forEach((c, i) => { const k = i - (n - 1) / 2; let x = 965 + k * pa, y = 945 + Math.min(24, k * k * 3.4), r = Math.max(-12, Math.min(12, k * Math.min(4, 24 / n))), z = i + 1, sc = base; c.rep = { x, y, r: r * Math.PI / 180, s: base }; if (hi >= 0 && i !== hi) { const d = i - hi; x += Math.sign(d) * (Math.abs(d) === 1 ? 34 : Math.abs(d) === 2 ? 12 : 0); }
    if (c === hov && c !== s) { sc = base * 1.06; y = 1080 - 225 * sc - 14; r = 0; z = 50; } if (c === s && !sel.arr) { y -= 46; r = 0; z = 50; } c.el.classList.toggle('hov', c === hov); if (!(c === s && sel.arr)) { c.el.style.zIndex = c.voando ? 72 : z; c.el.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${sc})`; } });
}

// Carta da mão sob o ponteiro. Usa o lugar de descanso de cada uma, e não o elemento na tela:
// a carta destacada sobe e empurra as vizinhas, e se isso mudasse o alvo o destaque piscaria.
function cartaSob(p) {
  for (const c of [...M.values()].reverse()) { if (!c.rep) continue; const { x, y, r, s } = c.rep, dx = p.x - x, dy = p.y - y, lx = dx * Math.cos(r) + dy * Math.sin(r), ly = dy * Math.cos(r) - dx * Math.sin(r); if (Math.abs(lx) <= 150 * s && ly >= -225 * s) return c; }
  if (hov?.rep && M.get(hov.uid) === hov) { const s = hov.rep.s * 1.06; if (Math.abs(p.x - hov.rep.x) <= 150 * s && p.y >= 1066 - 450 * s) return hov; } // parte da carta destacada acima da fileira
  return null;
}
let hovMouse = false;
addEventListener('pointermove', e => {
  if (sel || !T_.hidden) return; const c = e.target.closest?.('#insp,#cartas,#troca,#pasta') ? null : cartaSob(xy(e));
  if (c === hov || (!c && !hovMouse)) return; hov = c; hovMouse = !!c; mao();
});

/* ---------- escolha e jogada ---------- */
// Alvo pedido no meio de um efeito (Bloqueado descartado): a mira rosa sai da carta em foco, à esquerda. É obrigatória, então cancelar só mira de novo.
const alvoPendente = () => b?.escolha?.tipo === 'alvo', passo = () => sel.kind === 'escolha' ? { kind: 'escolha', valid: b.escolha.cartas.map(c => c.uid) } : nextStep(b, sel);
let ponta = null; // último lugar do mouse; no toque, a linha começa apontando para o primeiro alvo
const fioEscolha = p => { const F = $('#foco'); fio({ x: F.offsetLeft + F.offsetWidth, y: F.offsetTop + F.offsetHeight * .4 }, p); };
const PEDE = { dano: t('Escolha a criatura que sofre 3 de dano.'), destruir: t('Escolha a criatura que será destruída.'), vacuo: t('Escolha a criatura que perde o próximo ataque.') }, pedeAlvo = () => dica(PEDE[b.escolha.efeito]);
function miraEscolha() { sel = { kind: 'escolha', uid: 'escolha', fixo: true }; hov = null; marcas(); mao(); foco({ dano: 'bloqueado', destruir: b.escolha.por, vacuo: 'vacuo' }[b.escolha.efeito]); pedeAlvo(); fioEscolha(ponta ?? lugar(b.escolha.cartas[0].uid)); }
const xy = e => { const r = st.getBoundingClientRect(); return DEITA ? { x: (e.clientY - r.top) / ESC, y: (r.right - e.clientX) / ESC } : { x: (e.clientX - r.left) / ESC, y: (e.clientY - r.top) / ESC }; };
const treme1 = el => an(el, [0, -7, 7, -5, 5, 0].map(x => ({ translate: x + 'px 0' })), { duration: 280 });
// Por que nada responde agora. O aviso some quando a jogada termina.
const espera = () => { if (b && !demo && !b.winner && b.phase === 'main') dica(b.active === 'enemy' || V.active === 'enemy' ? t('Aguarde a vez do chefe terminar.') : t('Aguarde a jogada terminar.')); };
function pega(o, e) {
  if (!vivo()) { espera(); return false; } if (sel) { cancela(); return false; }
  const why = whyNotPlay(b, 'player', o.uid); if (why) { dica(why); treme1(o.el); return false; }
  sel = { kind: 'card', uid: o.uid, tributes: [], targets: [], ini: e && xy(e), lx: e && xy(e).x, r: 0 }; return true;
}
function mira(s, e) {
  if (!vivo()) return espera(); const heroi = s.kind === 'heroAttack', c = !heroi && find(b, s.uid);
  if (heroi ? !canHeroAttack(b, 'player') : !canAttack(b, c)) { dica(heroi ? (b.sides.player.heroStone ? t('Seu herói virou pedra e não ataca neste turno.') : b.sides.player.weapon ? b.sides.player.noFace && b.sides.player.weapon.attacks > 0 ? t('Neste turno, sua arma só ataca criaturas.') : t('Você já atacou com a arma neste turno.') : '') : c.stone ? t(c.sono === 'sono' ? '{0} está dormindo e não ataca neste turno.' : c.sono ? '{0} se distraiu e não ataca neste turno.' : '{0} virou pedra e não ataca neste turno.', def(c).name) : heldBy(b, c) ? t('{0} não ataca por causa de: {1}.', def(c).name, heldBy(b, c)) : c.sick ? t('{0} só pode atacar no próximo turno.', def(c).name) : c.attacks < 1 ? t('{0} já atacou neste turno.', def(c).name) : t('Sem ataque para usar.')); return; }
  sel = { ...s, ini: e && xy(e) }; if (!e) { if (direto()) return; sel.fixo = true; } marcas();
}
// Só há o chefe para atacar: o clique já ataca.
function direto() { const h = sel.kind === 'heroAttack', v = h ? heroAttackTargets(b, 'player') : attackTargets(b, find(b, sel.uid)); if (v.length === 1 && v[0] === 'hero:enemy') { const u = sel.uid; faz(() => h ? heroAttack(b, v[0]) : attack(b, u, v[0])); return true; } return false; }
function cancela() { const c = sel && M.get(sel.uid); if (c) c.el.classList.remove('arr'); sel = null; hov = null; fio(); if (alvoPendente() && vivo()) return miraEscolha(); marcas(); mao(); dica(''); }
function fio(a, p) { const d = a ? `M${a.x} ${a.y}Q${(a.x + p.x) / 2} ${Math.min(a.y, p.y) - 90} ${p.x} ${p.y}` : ''; $('#fio').setAttribute('d', d); $('#fio0').setAttribute('d', d); }
const lugar = k => k === 'hero:enemy' ? { x: 960, y: 170 } : k === 'hero:player' ? { x: 200, y: 720 } : (o => o ? { x: XS[o.l][o.slot], y: YS[o.l] - (o.l === 'player' ? 130 : 105) } : { x: 960, y: 540 })(U.get(k));
function avanca() {
  let s = passo();
  if (s.kind === 'slot' && (sel.tributes.length || s.valid.length === 1)) { sel.slot = sel.tributes.length ? find(b, sel.tributes.at(-1)).slot : s.valid[0]; s = passo(); }
  if (s.kind !== 'confirm') { const c = M.get(sel.uid); if (c) c.el.classList.remove('arr'); sel.arr = false; sel.fixo = true; marcas(); mao(); return; }
  const j = { tributes: sel.tributes, targets: sel.targets, slot: sel.slot }, u = sel.uid; vagaJogada = sel.slot; faz(() => playCard(b, 'player', u, j));
}
function solta(o) {
  if (!sel || !vivo()) return; const s = passo();
  if (s.kind === 'attack' || s.kind === 'heroAttack') { const k = o.alvo; if (!s.valid.includes(k)) { cancela(); if (k === 'hero:enemy') dica(t('O chefe só pode ser atacado com a mesa vazia.')); return; } const u = sel.uid, h = s.kind === 'heroAttack'; return faz(() => h ? heroAttack(b, k) : attack(b, u, k)); }
  if (s.kind === 'escolha') { if (s.valid.includes(o.alvo)) faz(() => choose(b, o.alvo)); return; }
  if (s.kind === 'confirm') return o.fora ? volta() : avanca();
  if (s.kind === 'slot') { if (s.valid.includes(o.vaga)) { sel.slot = o.vaga; return avanca(); } return volta(o.vaga >= 0 ? t('Essa coluna está ocupada.') : ''); }
  if (s.valid.includes(o.alvo)) { sel[s.kind === 'tribute' ? 'tributes' : 'targets'].push(o.alvo); return avanca(); }
  volta();
}
// Teclas 1 a 7: mesma coisa que clicar na carta. Repetir a tecla cancela.
function escolhe(i) { const o = [...M.values()][i]; if (!o || !T_.hidden || !vivo() || document.querySelector('#cartas.on,#insp.on')) return; const mesma = sel?.uid === o.uid; if (sel) cancela(); if (mesma) return; som('caneta'); if (pega(o)) { sel.fixo = true; avanca(); } }
function volta(txt) { const c = M.get(sel.uid); cancela(); if (txt) dica(txt); if (c) an(c.el, [{ scale: '1.05' }, { scale: '.97' }, { scale: '1' }], { duration: 320 }); }
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' && b) ponta = xy(e);
  if (!sel || !vivo()) return; const p = xy(e); if (sel.kind === 'escolha') return fioEscolha(p);
  if (sel.kind === 'card') { const c = M.get(sel.uid); if (!sel.fixo) { if (!sel.arr && Math.hypot(p.x - sel.ini.x, p.y - sel.ini.y) > 9) { sel.arr = true; hov = null; c.el.classList.add('arr'); marcas(); mao(); } if (sel.arr) { sel.r += ((p.x - sel.lx) * 1.1 - sel.r) * .22; sel.lx = p.x; c.el.style.zIndex = 99; c.el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${Math.max(-10, Math.min(10, sel.r))}deg) scale(${p.y < 790 ? .46 : .64})`; } } else if (['tribute', 'target'].includes(passo().kind)) { const m = new DOMMatrix(getComputedStyle(c.el).transform); fio(sel.targets.length ? lugar(sel.targets.at(-1)) : { x: m.e, y: m.f - 120 }, p); } else fio(); return; }
  fio(sel.kind === 'heroAttack' ? { x: 200, y: 640 } : lugar(sel.uid), p);
});
function sob(p) {
  for (const [uid, o] of U) if (Math.abs(p.x - XS[o.l][o.slot]) < 122 && p.y > YS[o.l] - (o.l === 'player' ? 272 : 215) && p.y < YS[o.l] + 46) return { alvo: uid, vaga: o.l === 'player' ? o.slot : -1 };
  const r = { vaga: p.y > 500 && p.y < 815 ? XS.player.findIndex(x => Math.abs(p.x - x) < 158) : -1, fora: p.y > 800 };
  if (Math.abs(p.x - 960) < 175 && p.y > -30 && p.y < 330) r.alvo = 'hero:enemy'; else if (Math.abs(p.x - 200) < 160 && p.y > 550 && p.y < 890) r.alvo = 'hero:player'; return r;
}
addEventListener('pointerup', e => {
  if (!sel || e.button || !vivo()) return; const p = xy(e);
  if (sel.kind === 'escolha' && (!T_.hidden || e.target.closest?.('#insp,#cartas,#historico,#abrehist,#ajustes,#sair'))) return; // janela por cima da mira
  if (sel.kind === 'card' && !sel.arr && !sel.fixo) { sel.fixo = true; return avanca(); }
  if (sel.kind !== 'card' && !sel.fixo && Math.hypot(p.x - sel.ini.x, p.y - sel.ini.y) < 12) { if (!direto()) { sel.fixo = true; marcas(); } return; }
  if (e.target.closest?.('#sineta,#poder,.ofer')) return; solta(sob(p));
});
$('#rival').addEventListener('click', e => { if (e.detail === 0 && sel) solta({ alvo: 'hero:enemy' }); });
$('#eu').addEventListener('click', e => { if (e.detail === 0 && sel?.kind === 'card') solta({ alvo: 'hero:player' }); });
for (const q of ['#eu', '#arma']) { $(q).addEventListener('pointerdown', e => { if (!e.button && !sel && b?.sides.player.weapon) { e.preventDefault(); mira({ kind: 'heroAttack', uid: 'hero:player' }, e); } }); $(q).addEventListener('click', e => { if (e.detail === 0 && !sel && b?.sides.player.weapon) mira({ kind: 'heroAttack', uid: 'hero:player' }); }); }
$('#poder').onclick = () => { if (!b) return; if (busy) return espera(); const w = whyNotPower(b); cancela(); if (w) return dica(w); faz(() => usePower(b)); };
$('#sineta').onclick = () => { if (!vivo()) return; if (alvoPendente()) return pedeAlvo(); som(...somDaSineta()); cancela(); an($('#sineta .campa'), [0, 10, -10, 6, -4, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 520 }); faz(() => endTurn(b)); };

/* ---------- eventos do motor viram animação ---------- */
// Conta os eventos e salva a luta logo depois de cada ação, antes da animação: sair no meio dela não desfaz a jogada.
function guarda() { for (const ev of b.events) if (!ev.visto) { ev.visto = true; diario.anota(ev); if (!demo) vigia(ev, !!run.debug); } if (!run.debug && !demo) { salvaLuta(run, b, contaAtual()); salvaDiario(run, diario.salvo()); } }
// Histórico da luta: painel fechado por padrão, aberto pelo botão do topo ou pela tecla H. Não para a luta.
let diario = novoDiario();
const H_ = $('#historico');
const figuraDe = k => k === 'hero:player' ? `<img class="cara" data-cls="${run.cls}" src="${HER[run.cls]}" alt="">` : k === 'hero:enemy' ? quadro('heroi_' + enemyOf(run)) : k === 'mao' ? '<svg viewBox="0 0 60 60"><path fill="#8a4b3c" d="M0 0h60v60H0z"/><path d="M12 12h36v36H12z" fill="none" stroke="#e0a63a" stroke-width="5"/></svg>' : quadro(k[0] === 'p' ? 'p_' + k.slice(2) : k.slice(2));
function pintaDiario() { if (H_.hidden || !b) return; const l = H_.lastElementChild, fim = l.scrollHeight - l.scrollTop - l.clientHeight < 60; l.innerHTML = desenhaDiario(diario.linhas(), b.sides.enemy.name, figuraDe); if (fim) l.scrollTop = l.scrollHeight; }
function abreDiario(sim) { H_.hidden = !sim; $('#abrehist').setAttribute('aria-expanded', sim); if (sim) { pintaDiario(); H_.lastElementChild.scrollTop = 1e6; } }
// Parar o mouse numa jogada mostra ela em uma frase; clicar num desenho abre a carta.
H_.lastElementChild.addEventListener('pointerover', e => { const l = e.target.closest('[data-hl]'), tip = $('#tip'); if (!l) { tip.style.opacity = 0; return; } tip.classList.remove('dapc'); tip.textContent = l.getAttribute('aria-label'); const r = l.getBoundingClientRect(), p = xy({ clientX: r.left, clientY: r.top }); tip.style.left = Math.max(20, p.x - tip.offsetWidth - 40) + 'px'; tip.style.top = Math.max(20, p.y) + 'px'; tip.style.opacity = 1; });
H_.lastElementChild.addEventListener('pointerleave', () => { $('#tip').style.opacity = 0; });
H_.lastElementChild.addEventListener('click', e => { const f = e.target.closest('[data-hc]'); if (f) insp(f.dataset.hc); });
$('#abrehist').onclick = () => abreDiario(H_.hidden); H_.querySelector('button').onclick = () => { abreDiario(false); $('#abrehist').focus({ preventScroll: true }); };
async function faz(fn) {
  const g = ger, erro = await jogada(fn);
  if (g !== ger) return; busy = false; vagaJogada = null; try { desenha(foto()); } catch (e) { console.error(e); } dica(erro); if (b.winner) fim(); else if (b.escolha) entrevista();
}
// Uma ação sua, animada, e o turno do chefe, se ela encerrou o seu.
async function jogada(fn) {
  const g = ger; sel = null; hov = null; fio(); busy = true; dica(''); let erro = '';
  try { fn(); } catch (e) { erro = e.message; } guarda(); await toca(g);
  for (let i = 0; g === ger && b.active === 'enemy' && !b.winner; i++) { await esp(300); if (g !== ger) return; act(b, i < 60 ? enemyAction(b) : { t: 'end' }); guarda(); await toca(g); }
  return erro;
}
const ESCOLHAS = {
  descartar: e => [nomePalavra('Descartar'), e.min < e.n ? t('Escolha até {0} cartas da sua mão para descartar.', e.n) : e.n > 1 ? t('Escolha {0} cartas da sua mão para descartar.', e.n) : t('Escolha 1 carta da sua mão para descartar.')],
  remover: e => [t('Remover do descarte'), (e.min < e.n ? t('Escolha até {0} cartas.', e.n) : t('Escolha {0} {0|carta|cartas}.', e.n)) + ' ' + t('{0|Ela sai|Elas saem} do descarte até o fim da luta.', e.n)],
  embaralhar: () => [t('Embaralhar'), t('Escolha 1 carta da sua mão para embaralhar no baralho.')],
  revirar: () => [nomePalavra('Revirar'), t('Escolha 1 carta do seu descarte. Ela vai para a sua mão.')],
  invocar: e => [e.dele ? t('Descarte do inimigo') : t('Chamar de volta'), (e.n > 1 ? t('Escolha {0} criaturas. Elas entram em campo.', e.n) : t('Escolha uma criatura. Ela entra direto em campo.')) + ' ' + t('O Ao entrar não ativa.')],
  fofoca: () => [t('Descarte do inimigo'), t('Escolha 1 carta. Ela vai para o seu descarte.')],
  copiar: () => [t('Copiar'), t('Escolha 2 cartas. A cópia da primeira vai para a sua mão, e a da segunda, para o descarte.')],
};
// Escolha de mais de uma carta, ou que pode ser pulada: marca as cartas, na ordem, e confirma.
let marcadas = [];
function marcaEscolha(u) {
  const { n, min, tipo } = b.escolha; som('grampo'); marcadas = marcadas.includes(u) ? marcadas.filter(x => x !== u) : [...marcadas, u].slice(-n);
  for (const m of document.querySelectorAll('#cartas [data-a=marca]')) { const i = marcadas.indexOf(+m.dataset.v); m.classList.toggle('marcada', i >= 0); m.setAttribute('aria-pressed', i >= 0); m.querySelector('.ordem')?.remove(); if (i >= 0) m.insertAdjacentHTML('beforeend', `<div class="num ordem">${tipo === 'copiar' ? [t('Mão'), t('Descarte')][i] : i + 1}</div>`); }
  const B = $('#cartas [data-a=pronto]'); B.disabled = marcadas.length < min; B.textContent = marcadas.length || min ? t('Confirmar {0} de {1}', marcadas.length, n) : t('Nenhuma');
}
// Entrevista em Grupo: as cartas do topo aparecem e a escolha precisa ser feita. Esc não fecha.
function entrevista() {
  if (alvoPendente()) return miraEscolha();
  const e = b.escolha; if (e.tipo === 'rastrear') { abre(nomePalavra('Rastrear'), (e.para === 'campo' ? t('Escolha uma criatura. Ela entra direto em campo.') : t('Escolha uma criatura. Uma cópia dela vai para a sua mão.')) + (e.menos ? ' ' + t('Ela custa {0} a menos.', e.menos) : '') + (b.fila.length ? ' ' + t('Depois, você escolhe mais uma.') : ''), `<div class="grade rastro">${e.cartas.map(c => mini(c.id, .8, `data-a="contratado" data-v="${c.uid}"`)).join('')}</div>`); $('#cartas .btn:last-child').hidden = true; return; }
  if (e.tipo in ESCOLHAS) { // as da E-Ghoul
    const [tit, sub] = ESCOLHAS[e.tipo](e), n = e.cartas.length, fila = b.fila.length ? ' ' + t('Depois, ainda falta uma escolha.') : '', varias = e.n > 1 || e.min < 1;
    abre(tit, sub + (e.desconto ? ' ' + t('Ela custa {0} a menos.', e.desconto) : '') + (e.menos ? ' ' + t('Ela custa {0} a menos neste turno.', e.menos) : '') + (e.compra ? ' ' + t('Depois, você compra {0} {0|carta|cartas}.', e.compra) : '') + fila, `<div class="grade rastro">${e.cartas.map(c => mini(c.id, n > 12 ? .5 : n > 5 ? .62 : .8, `data-a="${varias ? 'marca' : 'contratado'}" data-v="${c.uid}"`)).join('')}</div>`);
    const B = $('#cartas .btn:last-child'); if (!varias) { B.hidden = true; return; }
    B.dataset.a = 'pronto'; B.classList.remove('sec'); marcadas = []; B.disabled = e.min > 0; B.textContent = e.min ? t('Confirmar {0} de {1}', 0, e.n) : t('Nenhuma'); return;
  }
  abre(t('Entrevista em Grupo'), t('Clique na criatura que vai para a sua mão. As outras voltam para o fundo do baralho.'), `<div class="grade">${b.escolha.cartas.map(c => mini(c.id, .8, CARDS[c.id].type === 'criatura' ? `data-a="contratado" data-v="${c.uid}"` : 'disabled')).join('')}</div>`, t('Não levar ninguém')); $('#cartas .btn:last-child').dataset.a = 'ninguem'; }
const foto = () => { const { events, ...r } = b; return structuredClone(r); };
// Uma animação que falha não pode travar a luta: o evento é pulado, a mesa é redesenhada e a jogada segue.
function pulaAnimacao(e, snap) {
  console.error('animação pulada:', e); try { golpe?.fim?.(); } catch { /* o golpe já ficou pela metade */ } golpe = null; $('#eu').classList.remove('avanca'); $('#rival').classList.remove('avanca'); limpaEfeitos();
  try { if (snap) desenha(snap); } catch (x) { console.error(x); }
}
const limpaEfeitos = () => document.querySelectorAll('.salto,.pap,.faixa,.corte-golpe,.pata-golpe,.holofotes,.notinha,.clarao,.mostra,.voa,.aponta,.falsa,.raios,.fxe').forEach(e => e.remove());
async function toca(g) {
  const L = b.events.splice(0);
  for (const [i, ev] of L.entries()) {
    if (g !== ger) return;
    try {
      if (b.enemyId === 'bruxa' && ev.t === 'damage' && !golpe && L[i + 1]?.t === 'turn' && L[i + 1].side === 'player') usaHab();
      if (b.enemyId === 'troll' && ev.t === 'damage' && !golpe && ev.snap.active === 'enemy' && ev.hits.every(h => h.target === 'hero:player')) usaHab(); // Regeneração: o dano do Pedregulho que matou
      if (golpe && ev.t !== 'damage') recolhe(); await (MOSTRA[ev.t] || (async x => desenha(x.snap)))(ev);
    } catch (e) { if (g !== ger) return; pulaAnimacao(e, ev.snap); }
    if (g === ger && diario.mostrou(ev)) pintaDiario();
  }
  if (golpe) try { recolhe(); } catch (e) { pulaAnimacao(e); }
  if (g === ger && L.length && !b.winner && !demo) { confereAgora(run); if (L.some(x => x.t === 'power')) salva(); }
}
let golpe = null, jaJogouCriatura = false;
// Acende a habilidade do chefe quando ela acontece: pisca o ícone da primeira passiva dele.
function usaHab() { const h = $('#passivas .ri'); if (!h) return; h.classList.remove('usa'); void h.offsetWidth; h.classList.add('usa'); }
// Dano no jogador: a tela inteira treme, mais forte quanto maior o golpe. Sem garra e sem clarão, a pedido de K.
function acertaTela(n) {
  const f = Math.min(26, 11 + n * 2.5); pulo($('#eu .vida'));
  if (!seco()) st.animate([0, 1, -1, .7, -.5, .25, 0].map(y => ({ translate: `${y * f * .5}px ${y * f}px` })), { duration: 340, easing: 'ease-out' });
}
// Só os movimentos do golpe. A respiração vem do CSS e, se for cancelada, não volta.
const paraGolpe = el => el.getAnimations().forEach(a => { if (!(a instanceof CSSAnimation)) a.cancel(); });
function recolhe() { const { el, dx, dy, r, z = 1, fim } = golpe; golpe = null; paraGolpe(el); an(el, [{ transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${z})` }, { transform: 'none' }], { duration: z > 1 ? 380 : 280, easing: SAI }).then(() => { el.style.zIndex = ''; fim?.(); }); }
function salto(p, txt, c) { const e = document.createElement('div'); e.className = 'num salto'; e.textContent = txt; e.style.cssText = `left:${p.x}px;top:${p.y - 80}px;color:${c}`; st.append(e); e.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1.4)', opacity: 1, offset: .22 }, { transform: 'scale(1) translateY(-16px)', opacity: 1, offset: .7 }, { transform: 'translateY(-56px)', opacity: 0 }], { duration: 950, easing: 'ease-out' }).finished.then(() => e.remove()); }
function papeis(x, y, cs, n = 16) { if (seco()) return; if (qualidade() < 2) n = Math.ceil(n / 2); for (let i = 0; i < n; i++) { const e = document.createElement('div'); e.className = 'pap'; const a = Math.random() * 6.28, r = 70 + Math.random() * 130; e.style.cssText = `left:${x - 13}px;top:${y - 9}px;background:${cs[i % cs.length]}`; st.append(e); e.animate([{ transform: 'rotate(0) scale(.6)' }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r * .7 - 40}px) rotate(${a * 120}deg)`, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.25}px,${Math.sin(a) * r * .6 + 110}px) rotate(${a * 260}deg)`, opacity: 0 }], { duration: 650 + Math.random() * 350, easing: 'cubic-bezier(.1,.8,.3,1)' }).finished.then(() => e.remove()); } }
const treme = n => { if (!seco()) $('#cena').animate([0, n, -n, n * .6, -n * .4, 0].map(y => ({ transform: `translate(${y * .4}px,${y}px)` })), { duration: 260 }); };
async function faixa(txt, ms = 650) { const e = document.createElement('div'); e.className = 'faixa'; e.textContent = txt; st.append(e); an(e, [{ transform: 'translate(-50%,-50%) scale(1.8) rotate(6deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-2deg)', opacity: 1 }], { duration: 220, easing: QUICA }); await esp(ms); e.remove(); }
const pulo = el => an(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.32) rotate(-8deg)' }, { transform: 'none' }], { duration: 340, easing: QUICA });
// O herói sai do lugar para atacar: agacha, salta até o alvo e volta quando o golpe acerta.
async function avancaHeroi(ev, A, B) {
  const E = $('#eu'), el = $('#eu .figh'), dx = (B.x - A.x) * .8, dy = (B.y - A.y) * .8 + 30, L = Math.hypot(dx, dy) || 1, ms = calma ? 1 : 460;
  E.classList.add('avanca'); som('golpe_arma');
  el.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${-dx / L * 44}px,${-dy / L * 26}px) rotate(-9deg) scale(1.06,.9)`, offset: .45, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: `translate(${dx}px,${dy}px) rotate(12deg) scale(.86)` }], { duration: ms, fill: 'forwards' });
  golpe = { el, dx, dy, r: 12, uid: ev.uid, corte: true, fim: () => { E.classList.remove('avanca'); } }; await esp(ms);
}
// O chefe salta com a arma: até a criatura, ou na direção da câmera quando o alvo é você.
async function avancaChefe(ev, A, B) {
  const R = $('#rival'), el = $('#rival .figc'), eu = ev.target === 'hero:player', dx = eu ? 0 : (B.x - A.x) * .8, dy = eu ? 420 : (B.y - A.y) * .55, r = dx > 0 ? 10 : -10, z = eu ? 2.1 : 1.02, ms = calma ? 1 : 460;
  R.classList.add('avanca'); som('golpe_arma'); pulo($('#rarma .disco'));
  el.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${-dx * .06}px,-34px) rotate(${-r}deg) scale(.95)`, offset: .45, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${z})` }], { duration: ms, fill: 'forwards' });
  golpe = { el, dx, dy, r, z, uid: ev.uid, corte: true, fim: () => { R.classList.remove('avanca'); } }; await esp(ms);
}
// Risco branco que atravessa o alvo na direção do golpe.
function corte(p, dx, dy, n) {
  if (seco()) return; const e = document.createElement('div'), g = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI + 90}deg) scale(${Math.min(1.5, .9 + n * .06)})`; e.className = 'corte-golpe'; e.style.left = p.x + 'px'; e.style.top = p.y + 'px';
  e.innerHTML = '<svg viewBox="0 0 120 120"><path d="M8 84Q60 6 112 44Q64 34 8 84Z" fill="#fff" stroke="#1a1020" stroke-width="4" stroke-linejoin="round"/></svg>'; st.append(e);
  e.animate([{ transform: g, clipPath: 'inset(0 100% 0 0)' }, { transform: g, clipPath: 'inset(0)', offset: .4 }, { transform: g, clipPath: 'inset(0 0 0 100%)' }], { duration: 300, fill: 'forwards' }).finished.then(() => e.remove());
}
// Espera para dar tempo de ler. Um toque na tela adianta.
const leitura = ms => new Promise(ok => { let r; const fim = () => { clearTimeout(r); removeEventListener('pointerdown', fim, true); ok(); }; r = setTimeout(fim, ms / velocidade()); setTimeout(() => addEventListener('pointerdown', fim, true), 250 / velocidade()); });
// Carta do inimigo: para na esquerda pelo tempo de ler, aponta para o alvo e voa até ele.
async function apresenta(ev, de) {
  const d = CARDS[ev.id], f = mk(ev.id), g = ger, para = 'translate(262px,352px)', alvos = (ev.targets || []).filter(t => typeof t === 'string' || U.has(t)), magia = d.type !== 'criatura';
  foco(null); f.style.cssText += ';left:-150px;top:-225px;z-index:74'; f.classList.add('mostra'); st.append(f);
  const op = { duration: 430, easing: 'cubic-bezier(.3,0,.2,1)' }; if (/rotateY/.test(de)) deCostas(f, COSTAS_DELE, [0, .4], op); // sai da mão dele virada
  await an(f, [{ transform: de }, { transform: para + ' scale(1.12)', offset: .8 }, { transform: para + ' scale(1.04)' }], op); f.style.transform = para + ' scale(1.04)';
  let S = null; if (magia && alvos.length) { S = document.createElement('div'); S.className = 'aponta'; S.innerHTML = `<svg viewBox="0 0 1920 1080">${alvos.map(t => { const p = lugar(t), mx = (430 + p.x) / 2, my = Math.min(352, p.y) - 60; return `<path d="M430 352Q${mx} ${my} ${p.x} ${p.y}"/><circle cx="${p.x}" cy="${p.y}" r="62"/>`; }).join('')}</svg>`; st.append(S); }
  if (g === ger) await leitura(magia ? Math.min(3000, 1100 + d.text.length * 20) : d.text ? Math.min(2200, 700 + d.text.length * 16) : 550);
  S?.remove(); const p = magia && alvos.length ? lugar(alvos.at(-1)) : null;
  if (g === ger) await an(f, p ? [{ transform: para + ' scale(1.04)' }, { transform: `translate(${p.x}px,${p.y}px) scale(.16) rotate(20deg)` }] : [{ transform: para + ' scale(1.04)', opacity: 1 }, { transform: para + ' scale(.8)', opacity: 0 }], { duration: p ? 300 : 200, easing: 'cubic-bezier(.5,0,.9,.6)' });
  f.remove(); if (p) papeis(p.x, p.y, ['#c79bff', '#ffd34d', '#8fe3ff'], 10);
}
// Som da magia: um por classe e um para os inimigos.
const somMagia = ev => ev.side === 'player' ? 'magia_' + ev.snap.cls : 'magia_inimigo';
// Carta especial (special, nos dados): para no centro com raios da cor da classe antes de seguir. Na qualidade mínima, joga como as outras.
const LUZES = { cacador: ['#ff9a5c', '#ffd34d', '#fff3c0'], shinobi: ['#c9b4ff', '#8d6bff', '#f3f0e6'], hacker: ['#c6f27a', '#4fd1a5', '#eafff2'], eghoul: ['#ff7a96', '#C2183F', '#ffe3ea'] };
const luzDe = id => CARDS[id].token || seco() ? null : LUZES[CARDS[id].special];
async function destaca(el, de, id) {
  const L = luzDe(id), para = 'translate(960px,470px) scale(.98)', R = document.createElement('div'); R.className = 'raios'; R.style.setProperty('--luz', L[0]); R.innerHTML = '<i></i>'; st.append(R);
  som(existe('especial') ? 'especial' : 'magia_' + CARDS[id].special);
  an(R, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1)', offset: .35 }, { opacity: 1, transform: 'scale(1.05)', offset: .75 }, { opacity: 0, transform: 'scale(1.3)' }], { duration: 900, easing: 'ease-out' }).then(() => R.remove());
  await an(el, [{ transform: de }, { transform: 'translate(960px,470px) scale(1.06) rotate(-2deg)', offset: .6 }, { transform: para }], { duration: 340, easing: SAI }); el.style.transform = para; papeis(960, 470, L, 14); await esp(330); return para;
}
// O efeito próprio de cada especial fica em especiais.js. Aqui só se dizem os lugares da mesa.
ligaNevoa(st, () => qualidade() > 1);
ligaEspeciais({ st, an, esp, som, treme, papeis, qualidade });
const efeitoDe = (id, em, snap) => luzDe(id) && EFEITOS[id]?.({ em, eu: lugar('hero:player'), chefe: lugar('hero:enemy'), chapa: $('#eu .figh'), deles: snap.sides.enemy.board.map(c => lugar(c.uid)), meus: snap.sides.player.board.map(c => lugar(c.uid)), livres: XS.player.map((x, i) => ({ x, y: YS.player - 130, i })).filter(v => !snap.sides.player.board.some(c => c.slot === v.i)), campo: lugarCampo('player', (F => (i => i < 0 ? F.length : i)(F.findIndex(f => f.id === id)))(snap.sides.player.fields)), arma: !!snap.sides.player.weapon });
// Efeito curto que repete na luta: a cada golpe, magia ou compra. Menos de meio segundo, e nunca na qualidade mínima.
const momento = (k, ...a) => seco() ? undefined : MOMENTOS[k](...a);
let cairam = {}, magiaMinha = false; // cairam: onde a Fênix, o Cavalo e a última criatura sua morreram
// Só com #teste: efeito('fenix') no console, durante uma luta, toca o efeito sem gastar a carta.
if (TESTE) window.efeito = id => { const c = V.sides.player.board.at(-1), d = CARDS[id]; const em = c && d.type !== 'magia' ? lugar(c.uid) : lugar(V.sides.enemy.board[0]?.uid), fig = U.get(c?.uid)?.el.querySelector('.fig'); return Promise.resolve(efeitoDe(id, em, V)).then(() => CHEGADA[id]?.({ em, fig, chapa: $('#eu .figh'), deles: V.sides.enemy.board.map(c => lugar(c.uid)) })); };
const MOSTRA = {
  async play(ev) {
    magiaMinha = ev.side === 'player' && CARDS[ev.id].type === 'magia'; cairam.cavalo_troia = null;
    if (b.enemyId === 'alfa' && ev.side === 'enemy' && CARDS[ev.id].type === 'criatura' && !jaJogouCriatura) { jaJogouCriatura = true; if (b.sides.enemy.turns % 2 === 0) usaHab(); }
    som(CARDS[ev.id].type === 'magia' ? somMagia(ev) : 'pasta'); const d = CARDS[ev.id], x = XS.player[vagaJogada ?? 1];
    if (ev.side === 'player') {
      const uid = [...M.keys()].find(k => !ev.snap.sides.player.hand.some(c => c.uid === k)), c = M.get(uid);
      if (c) { M.delete(uid); c.el.classList.remove('arr', 'ok', 'hov'); c.el.style.zIndex = 70; let de = c.el.style.transform; desenha(ev.snap); if (luzDe(ev.id)) { const g = ger; c.el.style.transition = 'none'; de = await destaca(c.el, de, ev.id); if (g !== ger) return c.el.remove(); } const t = ev.targets?.length ? lugar(ev.targets.at(-1)) : null;
        const cr = d.type === 'criatura', k = cr ? [`translate(${x}px,560px) scale(.42)`, `translate(${x}px,560px) scale(.38)`] : d.type === 'arma' ? ['translate(420px,700px) scale(.6)', 'translate(436px,806px) scale(.16)'] : d.type === 'campo' ? (q => ['translate(560px,560px) scale(.7)', `translate(${q.x}px,${q.y}px) scale(.16)`])(lugarCampo('player', ev.snap.sides.player.fields.length)) : d.type === 'equipamento' && t ? [`translate(${t.x}px,${t.y - 60}px) scale(.5)`, `translate(${t.x + 80}px,${t.y - 60}px) scale(.12) rotate(360deg)`] : ['translate(960px,560px) scale(.86) rotate(-3deg)', 'translate(960px,560px) scale(.8)'];
        // Arma e campo especiais: a carta some no centro, o efeito toca, e só então o ícone aparece.
        if (luzDe(ev.id) && ['arma', 'campo'].includes(d.type)) { await an(c.el, [{ transform: de, opacity: 1 }, { transform: 'translate(960px,440px) scale(.7)', opacity: 0 }], { duration: 200 }); c.el.remove(); await efeitoDe(ev.id, { x: 960, y: 520 }, ev.snap); return; }
        await an(c.el, [{ transform: de }, { transform: k[0], offset: cr ? .7 : .5 }, { transform: k[1], opacity: d.type === 'magia' ? 0 : 1 }], { duration: cr ? 280 : 560, easing: SAI }); c.el.remove(); if (cr) papeis(x, 560, ['#f4be3f', '#f3f0e6', '#d9a02c']); else if (d.type === 'magia') papeis(960, 560, ['#5b7fe0', '#f3f0e6'], 12); if (!cr) { const e = efeitoDe(ev.id, t ?? { x: 960, y: 520 }, ev.snap); await (SEGUE[ev.id] ? esp(SEGUE[ev.id]) : e); } return; }
    }
    desenha(ev.snap); await apresenta(ev, 'translate(610px,20px) scale(.36) rotateY(180deg)');
  },
  // Especial do jogador: o efeito vem antes, e a criatura entra no fim dele.
  async summon(ev) { const N = find(ev.snap, ev.uid), minha = N?.owner === 'player', g = ger; if (minha && !U.has(ev.uid) && luzDe(N.id) && EFEITOS[N.id]) { await Promise.race([efeitoDe(N.id, { x: XS.player[N.slot], y: YS.player - 130 }, ev.snap), esp(840)]); if (g !== ger) return; }
    desenha(ev.snap); const o = U.get(ev.uid); if (!o) return; const C = minha && o.id === 'substituto' && !seco() ? cairam.cavalo_troia : null;
    if (C) { som('gaveta', 1.3); const dx = C.x - XS.player[o.slot], F = o.el.querySelector('.fig'); return an(F, [{ transform: `translate(${dx}px,0) scale(.3)` }, { transform: `translate(${dx / 2}px,-190px) rotate(${dx > 0 ? -180 : 180}deg) scale(.95)`, offset: .5 }, { transform: `translate(0,0) rotate(${dx > 0 ? -360 : 360}deg) scale(1.1,.88)`, offset: .85 }, { transform: `rotate(${dx > 0 ? -360 : 360}deg)` }], { duration: 440 }); }
    if (minha && o.id === 'drone_ficha') { const M_ = ev.snap.sides.player.board.find(c => c.id === 'nave_mae' && !c.mute); if (M_) momento('naveta', lugar(M_.uid), lugar(o.uid)); }
    const f = o.el.querySelector('.fig'), G = CARDS[o.id].tribute || CARDS[o.id].cost > 3, luz = luzDe(o.id); const p = an(f, [{ transform: 'translateY(-190px) scale(.4) rotate(-6deg)', easing: 'cubic-bezier(.55,0,1,.45)' }, { transform: 'translateY(0) scale(1.04,1.06)', offset: .45 }, { transform: 'scale(1.13,.86)', offset: .58 }, { transform: 'scale(.97,1.05)', offset: .78 }, { transform: 'none' }], { duration: 560 }); await esp(250); const [voz, tom] = VOZES[o.id] ?? [], fala = existe('inv_' + voz); fala ? som('inv_' + voz, tom, 1.3) : som('carimbo'); treme(G || luz ? 8 : 3); papeis(XS[o.l][o.slot], YS[o.l], luz ?? ['#b9a6c4', '#d8d3e3'], luz ? 18 : 8); await p; if (luz && minha && CHEGADA[o.id]) await CHEGADA[o.id]({ em: lugar(o.uid), fig: f, chapa: $('#eu .figh'), deles: ev.snap.sides.enemy.board.map(c => lugar(c.uid)) }); },
  async attack(ev) {
    magiaMinha = false; cairam.cavalo_troia = null; desenha(ev.snap); const h = ev.uid === 'hero:player', A = lugar(ev.uid), B = lugar(ev.target); let el;
    if (h) { const arma = ev.snap.sides.player.weapon?.id; await avancaHeroi(ev, A, B); if (golpe) golpe.arma = arma; return; } if (ev.uid === 'hero:enemy') return avancaChefe(ev, A, B); el = U.get(ev.uid)?.el; if (!el) return;
    if (ev.target === 'hero:player') { // salta em direção à câmera
      const o = U.get(ev.uid), z = 2.3, dx = 960 - XS[o.l][o.slot], dy = 1010 - YS[o.l], r = dx > 0 ? 5 : -5; el.style.zIndex = 74;
      el.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${-dx * .06}px,-46px) rotate(${-r}deg) scale(.9)`, offset: .45, easing: 'cubic-bezier(.6,0,1,.5)' }, { transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${z})` }], { duration: calma ? 1 : 460, fill: 'forwards' }); golpe = { el, dx, dy, r, z, uid: ev.uid }; await esp(460); return;
    }
    const f = .74, dx = (B.x - A.x) * f, dy = (B.y - A.y) * f, L = Math.hypot(dx, dy) || 1, r = dx >= 0 ? 7 : -7; el.style.zIndex = 60;
    el.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${-dx / L * 36}px,${-dy / L * 36}px) rotate(${-r}deg)`, offset: .52, easing: 'cubic-bezier(.55,0,1,.45)' }, { transform: `translate(${dx}px,${dy}px) rotate(${r}deg)` }], { duration: calma ? 1 : 330, fill: 'forwards' }); golpe = { el, dx, dy, r, uid: ev.uid }; await esp(330);
  },
  async damage(ev) {
    desenha(ev.snap); const g = golpe, forte = Math.max(...ev.hits.map(h => h.n)); som('baque');
    if (g?.arma === 'motosserra') momento('serra', lugar(ev.hits[0].target)); if (g?.arma === 'espada_fala') momento('fala', lugar('hero:player'));
    if (magiaMinha && !g) { magiaMinha = false; const I = ev.snap.sides.player.board.find(c => c.id === 'ia' && !c.mute); if (I) momento('amor', lugar(I.uid), lugar(ev.hits[0].target)); } treme(forte > 3 ? 8 : 4);
    const l = ev.hits.map(h => { if (h.target === 'hero:player') { acertaTela(h.n); salto({ x: 960, y: 640 }, '-' + h.n, '#ff8a70'); salto({ x: 960, y: 330 }, b.enemyId === 'lince' ? '...' : t('Ha!'), '#f4be3f'); return esp(420); } const p = lugar(h.target), heroi = typeof h.target === 'string'; salto(p, '-' + h.n, '#ff8a70'); if (g?.corte && h.target !== g.uid) corte(p, g.dx, g.dy, h.n); if (!g || h.target !== g.uid) papeis(p.x, p.y, ['#ffe6a3', '#ffb347', '#f3f0e6'], 8);
      const el = heroi ? (h.target === 'hero:enemy' ? $('#rival .figc') : $('#eu')) : U.get(h.target)?.el.querySelector('.fig'), s = h.target === 'hero:enemy' || U.get(h.target)?.l === 'enemy' ? 1 : -1;
      return an(el, [{ transform: 'none', filter: 'brightness(2.6) saturate(.2)' }, { transform: `translateX(${18 * s}px) rotate(${6 * s}deg) scale(.95)`, offset: .3 }, { transform: 'none' }], { duration: 400, easing: SAI }); });
    if (g) { await esp(90); if (golpe) recolhe(); } await Promise.all(l); if (calma) await esp(200);
  },
  async death(ev) { som('gaveta'); desenha(ev.snap); foco(null); for (const u of ev.uids) { const o = U.get(u); if (o?.l !== 'player') continue; cairam[o.id] = cairam.ultima = lugar(u); if (o.id === 'fenix') momento('cinza', lugar(u)); if (o.id === 'cavalo_troia') momento('racha', lugar(u)); } await Promise.all(ev.uids.map(async u => { const o = U.get(u); if (!o) return; o.el.classList.remove('pronta', 'cansada', 'valida', 'escol'); o.el.querySelectorAll('.et,.espera,.selos,.ofer').forEach(x => { x.style.display = 'none'; }); await an(o.el.querySelector('.fig'), [{ transform: 'none', filter: 'saturate(1)' }, { transform: 'scale(1.06)', filter: 'saturate(0) brightness(1.7)', offset: .3 }, { transform: 'translateY(10px) rotate(14deg) scale(.1)', filter: 'saturate(0) brightness(1.7)' }], { duration: 500, easing: 'cubic-bezier(.36,0,.66,-.2)' }); papeis(XS[o.l][o.slot], YS[o.l] - 100, ['#f3f0e6', '#e8503a', '#b8362d'], 16); tiraU(u); })); },
  async draw(ev) { desenha(ev.snap); if (ev.side === 'player') { som('papel'); const c = M.get(ev.uid), id = ev.snap.sides.player.hand.find(x => x.uid === ev.uid)?.id, L = ev.snap.sides.player.board.find(x => x.uid === ev.fonte); if (ev.fonte && campoDe('player', ev.fonte)) pulo(campoDe('player', ev.fonte));
    if (c && !seco() && L?.id === 'lich') { c.el.style.opacity = 0; await momento('alma', cairam.ultima ?? lugar(L.uid), lugar(L.uid)); c.el.style.opacity = ''; await chega(c, { de: 'campo', p: lugar(L.uid) }); } else if (c && !seco() && id === 'fenix' && ev.de === 'descarte' && cairam.fenix) { momento('renasce', cairam.fenix); await chega(c, { de: 'campo', p: cairam.fenix }); cairam.fenix = null; } else if (c) await chega(c, ev); await esp(60); } else { an($('#rival-mao').lastChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); await esp(160); } },
  async buff(ev) { som(/-\d/.test(ev.text2) ? 'reducao' : 'grampo'); desenha(ev.snap); const o = U.get(ev.target); if (!o) return; if (/\d/.test(ev.text2)) salto(lugar(ev.target), ev.text2, /-/.test(ev.text2) ? '#cdb0ff' : '#a9f0c8'); await Promise.all([...o.el.querySelectorAll('.et .num')].map(pulo)); if (calma) await esp(200); },
  async heal(ev) { som('cafe'); if (b.enemyId === 'troll' && ev.target === 'hero:enemy') usaHab(); desenha(ev.snap); salto(lugar(ev.target), '+' + ev.n, '#a9f0c8'); const o = U.get(ev.target); if (o) papeis(XS[o.l][o.slot], YS[o.l] - 110, ['#a9f0c8', '#eafff2', '#ff8ab8'], 10); await pulo(o ? o.el.querySelector('.et.vi') : $(ev.target === 'hero:enemy' ? '#rival .vida' : '#eu .vida')); await esp(150); },
  async weapon(ev) { som('faca'); desenha(ev.snap); await pulo($(ev.side === 'player' ? '#arma .disco' : '#rarma .disco')); }, async field(ev) { desenha(ev.snap); const i = ev.snap.sides[ev.side].fields.findIndex(f => f.id === ev.id), p = lugarCampo(ev.side, i); if (ev.somou) salto({ x: p.x, y: p.y + 40 }, '+' + (CARDS[ev.id].turns ?? 1), '#a9f0c8'); await pulo(campoDe(ev.side, ev.snap.sides[ev.side].fields[i]?.uid)); },
  async smoke(ev) { som('spray'); desenha(ev.snap); if (ev.n < 0) salto(lugar('hero:' + ev.side), t('Puf!'), '#d8d3e3'); await pulo($('#fumaca')); await esp(140); },
  async power(ev) { const P = 'poder_' + ev.snap.cls; som(existe(P) ? P : 'altofalante'); desenha(ev.snap); pulo($('#poder')); an($('#eu'), [{ transform: 'none' }, { transform: 'scale(1.25) rotate(-4deg)', offset: .35 }, { transform: 'scale(1.25) rotate(3deg)', offset: .6 }, { transform: 'none' }], { duration: 700 }); await faixa(poderDe(ev.snap.cls, ev.snap.poder).name + '!', 700); },
  async anomalia(ev) { desenha(ev.snap); const s = $('#passivas .anom'); if (s) { s.classList.remove('usa'); void s.offsetWidth; s.classList.add('usa'); } if (ev.abre) { som('altofalante'); await faixa(ANOMALIAS[ev.snap.anomalia].nome, 600); } },
  async banner(ev) { desenha(ev.snap); som('altofalante'); pulo($(ev.side === 'player' ? '#eu .figh' : '#rival .figc')); await faixa(ev.text2, 600); },
  // A pata sai do chefe, arma o golpe e desce no alvo.
  async paw(ev) {
    desenha(ev.snap); const B = lugar(ev.target), e = document.createElement('div'), meu = ev.side === 'player', F = $(meu ? '#eu .figh' : '#rival .figc'); e.className = 'pata-golpe'; e.innerHTML = img('p_pata'); e.style.left = B.x + 'px'; e.style.top = B.y + 'px'; st.append(e);
    const dx = (meu ? 260 : 1070) - B.x, dy = (meu ? 700 : 210) - B.y; an(F, [{ transform: 'none' }, { transform: 'translate(26px,-14px) rotate(9deg)', offset: .5 }, { transform: 'translate(-14px,18px) rotate(-8deg)', offset: .75 }, { transform: 'none' }], { duration: 760, easing: 'ease-in-out' }); som('pata');
    await an(e, [{ transform: `translate(${dx}px,${dy}px) rotate(0) scale(.45)`, opacity: 0 }, { transform: `translate(${dx * .55}px,${dy * .5 - 150}px) rotate(150deg) scale(1.15)`, opacity: 1, offset: .6, easing: 'cubic-bezier(.7,0,1,.5)' }, { transform: 'translate(0,-46px) rotate(180deg) scale(1)', opacity: 1 }], { duration: 430 });
    e.style.transform = 'translate(0,-46px) rotate(180deg)'; treme(9); papeis(B.x, B.y, ['#eef2fa', '#c8d0dd', '#ffd34d', '#ff7a3a'], 14);
    e.animate([{ transform: 'translate(0,-46px) rotate(180deg) scale(1.12,.86)' }, { transform: 'translate(0,-46px) rotate(180deg)', offset: .3, opacity: 1 }, { transform: 'translate(0,-190px) rotate(180deg) scale(.8)', opacity: 0 }], { duration: calma ? 1 : 520, easing: 'ease-out', fill: 'forwards' }).finished.then(() => e.remove());
  },
  // Metade da vida: apagam as luzes, os holofotes giram e ele muda de cara.
  async encore(ev) {
    desenha(ev.snap); const L = document.createElement('div'); L.className = 'holofotes'; L.innerHTML = '<i></i><i></i><i></i>'; st.append(L); som('bis'); await an(L, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    $('#rival .figc').innerHTML = chefe(b.enemyId + '_bis'); treme(8); an($('#rival .figc'), [{ transform: 'scale(1.5) rotate(-6deg)' }, { transform: 'scale(.94) rotate(4deg)', offset: .5 }, { transform: 'none' }], { duration: 620, easing: QUICA });
    papeis(700, 330, ['#ff4f8b', '#ffd34d', '#1fb5a4', '#f3f0e6'], 22); papeis(1220, 330, ['#ff4f8b', '#ffd34d', '#1fb5a4', '#f3f0e6'], 22); await faixa(t('Bis!'), 1100); an(L, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }).then(() => L.remove());
  },
  // Ela baixa os óculos (e depois põe de volta). A figura troca em desenha().
  async glare(ev) {
    if (!ev.on) return desenha(ev.snap);
    som('chefe_medusa'); const L = document.createElement('div'); L.className = 'clarao'; st.append(L); desenha(ev.snap); treme(6);
    an($('#rival .figc'), [{ transform: 'scale(1.18)' }, { transform: 'scale(.97)', offset: .6 }, { transform: 'none' }], { duration: 520, easing: QUICA });
    an(L, [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 0 }], { duration: 900 }).then(() => L.remove()); await faixa(t('Quem acendeu a luz?'), 900);
  },
  async petrify(ev) {
    som(ev.sono === 'distraido' ? 'altofalante' : ev.sono ? 'spray' : 'petrificar'); desenha(ev.snap); const h = typeof ev.target === 'string', p = lugar(ev.target), el = h ? $('#eu .figh') : U.get(ev.target)?.el.querySelector('.fig');
    papeis(p.x, p.y, ['#b9bccb', '#8e92a8', '#d7d9e4'], 14); salto(p, { sono: 'Zzz', distraido: t('Hã?') }[ev.sono] || t('Pedra!'), '#d7d9e4');
    await an(el, [{ transform: 'none' }, { transform: 'scale(1.08,.94)', offset: .3 }, { transform: 'scale(.98,1.03)', offset: .6 }, { transform: 'none' }], { duration: 380 });
  },
  // Lince: abre o baú, ergue o item e usa.
  async chest(ev) {
    som('chefe_lince'); desenha(ev.snap); const e = document.createElement('div'), T = ev.target !== undefined && U.has(ev.target) ? lugar(ev.target) : null; e.className = 'pata-golpe item'; e.innerHTML = img('bau_' + ev.item); e.style.left = '960px'; e.style.top = '210px'; st.append(e);
    an($('#rival .figc'), [{ transform: 'none' }, { transform: 'translateY(10px) scale(1.04,.94)', offset: .3 }, { transform: 'none' }], { duration: 420 }); papeis(960, 200, ['#ffe46b', '#fffaf0', '#8fe3ff'], 14);
    await Promise.all([an(e, [{ transform: 'translateY(90px) scale(.2)', opacity: 0 }, { transform: 'translateY(-14px) scale(1.25)', opacity: 1, offset: .35 }, { transform: 'scale(1.1)', opacity: 1 }], { duration: 620, easing: 'ease-out' }), faixa({ bomba: t('Achou uma Bomba!'), gancho: t('Achou um Gancho!'), espada: t('Achou uma Espada!') }[ev.item], 900)]);
    const q = ev.item === 'espada' ? { x: 1368, y: 242 } : T; if (q) { if (ev.item !== 'espada') som('flecha'); await an(e, [{ transform: 'scale(1.1)' }, { transform: `translate(${q.x - 960}px,${q.y - 210}px) rotate(${ev.item === 'bomba' ? 500 : 0}deg) scale(${ev.item === 'espada' ? .5 : .9})` }], { duration: 340, easing: 'cubic-bezier(.5,0,.9,.6)' }); if (ev.item === 'bomba') { treme(8); papeis(q.x, q.y, ['#ffb347', '#ffe46b', '#4b4a6e'], 18); } } e.remove();
  },
  // Cobra: some no barril, sai dele no bote, é achada ou o alarme toca.
  async hide(ev) { som('chefe_cobra'); desenha(ev.snap); papeis(960, 230, ['#a8673c', '#8f98a8', '#ffe46b'], 12); an($('#rival .figc'), [{ transform: 'translateY(-60px)' }, { transform: 'scale(1.08,.9)', offset: .5 }, { transform: 'none' }], { duration: 480 }); await faixa(t('É só um barril.'), 800); },
  async barrel(ev) { som('baque'); desenha(ev.snap); salto(lugar('hero:enemy'), '-' + ev.n, '#ffd9a0'); papeis(960, 220, ['#a8673c', '#8f98a8', '#7e4828'], 14); treme(5); if (golpe) recolhe(); await an($('#rival .figc'), [0, -9, 9, -5, 0].map(x => ({ transform: `translateX(${x}px) rotate(${x / 2}deg)` })), { duration: 360 }); },
  async ambush(ev) { som('bote'); desenha(ev.snap); faixa(t('Bote!'), 620); await an($('#rival .figc'), [{ transform: 'translateY(60px) scale(.7)' }, { transform: 'translateY(70px) scale(1.7)', offset: .6 }, { transform: 'none' }], { duration: 640, easing: QUICA }); },
  async found(ev) { som('carimbo'); desenha(ev.snap); papeis(960, 230, ['#a8673c', '#8f98a8'], 18); await faixa(t('Achou a Cobra!'), 760); },
  async alarm(ev) { som('alarme'); desenha(ev.snap); salto({ x: 960, y: 330 }, '!', '#ff4f5f'); treme(5); await faixa(t('Alarme!'), 620); },
  async mine(ev) { som('mina'); desenha(ev.snap); const p = lugar(ev.target); treme(10); salto(p, t('Mina!'), '#ffb347'); papeis(p.x, p.y, ['#ffb347', '#ffe46b', '#7a5a3a'], 20); await esp(240); },
  // Centauro: tudo vira de ponta-cabeça, e o coice sai com pé e ferradura.
  async backwards(ev) { desenha(ev.snap); som('altofalante'); an($('#rival .figc'), [{ transform: 'none' }, { transform: 'rotate(180deg) scale(.9)', offset: .5 }, { transform: 'rotate(360deg)' }], { duration: 700, easing: 'ease-in-out' }); await faixa(t('Ao contrário!'), 640); },
  async invert(ev) {
    som('papel'); const o = U.get(ev.target); if (!o) return desenha(ev.snap); const A = o.el.querySelector('.et.at'), B = o.el.querySelector('.et.vi'), d = B.offsetLeft - A.offsetLeft, F = o.el.querySelector('.fig');
    an(F, [{ transform: 'none' }, { transform: 'translateY(-40px) rotate(180deg)', offset: .5 }, { transform: 'rotate(360deg)' }], { duration: 460, easing: 'ease-in-out' });
    await Promise.all([an(A, [{ transform: 'none' }, { transform: `translate(${d / 2}px,-34px) scale(1.2)`, offset: .5 }, { transform: `translateX(${d}px)` }], { duration: 340, easing: 'ease-in-out' }), an(B, [{ transform: 'none' }, { transform: `translate(${-d / 2}px,34px) scale(1.2)`, offset: .5 }, { transform: `translateX(${-d}px)` }], { duration: 340, easing: 'ease-in-out' })]);
    desenha(ev.snap); await Promise.all([...o.el.querySelectorAll('.et .num')].map(pulo)); if (calma) await esp(200);
  },
  async kick(ev) {
    desenha(ev.snap); som('bote'); const B = lugar(ev.target), e = document.createElement('div'); e.className = 'pata-golpe item'; e.innerHTML = img('p_coice'); e.style.left = B.x + 'px'; e.style.top = B.y + 'px'; st.append(e); faixa(t('Tá olhando o quê?'), 640);
    an($('#rival .figc'), [{ transform: 'none' }, { transform: 'rotate(-14deg) translateY(-10px)', offset: .5 }, { transform: 'none' }], { duration: 520 });
    await an(e, [{ transform: `translate(${960 - B.x}px,${210 - B.y}px) scale(.4)`, opacity: 0 }, { transform: `translate(${(960 - B.x) * .6}px,${(210 - B.y) * .6}px) scale(1)`, opacity: 1, offset: .4, easing: 'cubic-bezier(.7,0,1,.5)' }, { transform: 'scale(1.25)', opacity: 1 }], { duration: 440 }); e.remove(); treme(9); papeis(B.x, B.y, ['#ffe46b', '#c8d0dd', '#a8653c'], 14);
  },
  // Guerreira: cala a criatura ou pula o resto do turno.
  async mute(ev) { som('faca'); desenha(ev.snap); const p = lugar(ev.target); salto(p, t('Shhh!'), '#ff9ab0'); papeis(p.x, p.y, ['#ffffff', '#e23b4e'], 8); await an(U.get(ev.target)?.el.querySelector('.fig'), [0, -8, 8, -5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 340 }); },
  async skip(ev) { som('altofalante'); desenha(ev.snap); an($('#rival .figc'), [0, -9, 9, -9, 9, 0].map(x => ({ transform: `translateX(${x}px) rotate(${x / 3}deg)` })), { duration: 620 }); await faixa(t('Tá, tá, tá! ⏩'), 900); },
  // A criatura atravessa a mesa: some de um lado e o desenho anda até o outro.
  async cross(ev) {
    const A = lugar(ev.uid), g = ger; tiraU(ev.uid); desenha(ev.snap); const B = lugar(ev.uid), F = U.get(ev.uid)?.el; if (!F) return;
    if (ev.lured) { som(b.enemyId === 'flautista' ? 'chefe_flautista' : 'altofalante'); an($('#rival .figc'), [0, -7, 7, -5, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 800 });
      for (let i = 0; i < 6; i++) setTimeout(async () => { if (g !== ger) return; const e = document.createElement('div'); e.className = 'num notinha'; e.textContent = b.enemyId !== 'flautista' ? '♥' : i % 2 ? '♪' : '♫'; e.style.color = ['#ffd34d', '#8dffb8', '#ff8ab8'][i % 3]; st.append(e); await an(e, [{ transform: 'translate(960px,190px) scale(.5)', opacity: 0 }, { transform: `translate(${(960 + A.x) / 2 + (i % 2 ? 90 : -90)}px,${(190 + A.y) / 2}px) scale(1.3) rotate(${i % 2 ? 20 : -20}deg)`, opacity: 1, offset: .55 }, { transform: `translate(${A.x + (i - 2.5) * 30}px,${A.y - 40}px) scale(.8)`, opacity: 0 }], { duration: 700, easing: 'ease-in-out' }); e.remove(); }, i * 80 / velocidade());
    } else som('papel');
    const dx = A.x - B.x, dy = A.y - B.y; F.style.zIndex = 62;
    await an(F, [0, .25, .5, .75, 1].map((t, i) => ({ transform: `translate(${dx * (1 - t)}px,${dy * (1 - t) - (i % 2 ? 34 : 0)}px) rotate(${i % 2 ? (i > 2 ? -7 : 7) : 0}deg)`, offset: t })), { duration: ev.lured ? 900 : 560, easing: 'ease-in-out' }); F.style.zIndex = '';
    if (ev.lured) await faixa(t(b.enemyId === 'flautista' ? '{0} seguiu a flauta!' : '{0} mudou de lado!', CARDS[U.get(ev.uid)?.id]?.name || t('Criatura')), 620);
  },
  // Rodolf: anuncia o roubo e leva a carta para a mão dele.
  async steal(ev) {
    som('chefe_rodolf'); usaHab(); an($('#rival .figc'), [{ transform: 'none' }, { transform: 'translateY(16px) scale(1.12)', offset: .4 }, { transform: 'none' }], { duration: 620 }); treme(7);
    const L = ev.target && lugar(ev.target); if (ev.target) tiraU(ev.target);
    const A = L ? { x: L.x, y: L.y } : ev.what === 'arma' ? { x: 436, y: 806 } : { x: 960, y: 900 }, f = mk(ev.id), at = (x, y, z) => `translate(${x}px,${y}px) scale(${z})`; f.style.cssText += ';left:-150px;top:-225px;z-index:74'; f.classList.add('mostra'); st.append(f); if (ev.what === 'arma') $('#arma').hidden = true; else desenha(ev.snap);
    faixa(t('É meu!'), 1000); await an(f, [{ transform: at(A.x, A.y, .2) }, { transform: at(700, 540, .8), offset: .3 }, { transform: at(700, 540, .8), offset: .72, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: at(960, 190, .12) }], { duration: 1300, easing: SAI }); f.remove(); desenha(ev.snap);
  },
  // Rodolf muda de fase: a coroa racha, pedaços de ouro voam e as passivas trocam de estado.
  async crown(ev) {
    som('chefe_rodolf', .9); treme(ev.fase > 1 ? 12 : 8); desenha(ev.snap); papeis(960, 60, ['#d9a53a', '#a8752a', '#ffe08a', '#c8283c'], 16); usaHab();
    an($('#rival .figc'), [{ transform: 'none' }, { transform: 'translateY(18px) scale(1.14)', offset: .35 }, { transform: 'translateY(6px) scale(1.04)', offset: .6 }, { transform: 'none' }], { duration: 760 }); await faixa(ev.texto, 1100);
  },
  // Chefe Enfurecido: o retrato treme e avança, com uma faixa.
  async furia(ev) {
    som('dano_heroi'); treme(8); desenha(ev.snap); papeis(960, 60, ['#ff5a3c', '#ffb03a', '#c8283c'], 14); usaHab();
    an($('#rival .figc'), [{ transform: 'none' }, { transform: 'translateY(18px) scale(1.14)', offset: .35 }, { transform: 'translateY(6px) scale(1.04)', offset: .6 }, { transform: 'none' }], { duration: 760 }); await faixa(t('O chefe se enfureceu!'), 1100);
  },
  // A falsa vitória: ele cai, tudo para, o "Quitado" começa a descer e o javali quebra a tela.
  async fall(ev) {
    desenha(ev.snap); const F = $('#rival .figc'); figura = '_caido'; if (golpe) recolhe(); await esp(200); calaMusica(true); som('gaveta'); preparaMusica('musica_javali');
    F.animate([{ transform: 'none', filter: 'none' }, { transform: 'translateY(30px) rotate(-6deg)', filter: 'saturate(.4)', offset: .4 }, { transform: 'translateY(190px) rotate(-14deg) scale(.9)', filter: 'saturate(0) brightness(.5)', opacity: 0 }], { duration: calma ? 1 : 1300, easing: 'ease-in', fill: 'forwards' }); await esp(calma ? 400 : 1700);
    const e = document.createElement('div'); e.className = 'falsa'; e.innerHTML = `<h1>${t('Dívida quitada!')}</h1><p>${t('Dez serviços cumpridos.')}</p>${QUITADO}`; st.append(e); som('vitoria'); await an(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    const Q = e.querySelector('.quitado'); await esp(700); Q.style.opacity = 1; await an(Q, [{ transform: 'rotate(-14deg) scale(3.4)', opacity: 0 }, { transform: 'rotate(-14deg) scale(1.7)', opacity: 1 }], { duration: 620, easing: 'ease-in' }); Q.style.transform = 'rotate(-14deg) scale(1.7)'; interrompe('vitoria'); await esp(calma ? 300 : 750);
  },
  async rise(ev) {
    const T = document.querySelector('.falsa'), F = $('#rival .figc'), nome = $('#rplaca'); paraGolpe(F); som('chefe_javali'); som('mina'); figura = ''; desenha(ev.snap);
    nome.textContent = t('Rodolf, a Fera'); const P = $('#passivas .secreta'); if (P) { P.innerHTML = quadro('p_javali'); P.setAttribute('aria-label', PASSIVES.javali.name); }
    $('#rival').classList.add('fera'); $('#cena').classList.add('fera'); if (!calma) st.animate([0, 1, -1, .8, -.7, .5, -.3, 0].map(y => ({ translate: `${y * 16}px ${y * 26}px` })), { duration: 620 });
    if (T) { T.classList.add('quebra'); T.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 1920 1080"><path d="M960 200L700 0M960 200L420 330L0 300M960 200L760 620L520 1080M960 200L1130 640L1080 1080M960 200L1500 420L1920 380M960 200L1240 0M420 330L300 700L0 820M1500 420L1560 760L1920 900M760 620L1130 640M300 700L520 1080M1560 760L1400 1080"/></svg>'); }
    an(F, [{ transform: 'scale(.4) translateY(80px)', opacity: 0 }, { transform: 'scale(2.6) translateY(60px)', opacity: 1, offset: .35 }, { transform: 'scale(2.4) translateY(60px)', offset: .55 }, { transform: 'none' }], { duration: 1500, easing: 'ease-out' });
    await esp(calma ? 300 : 800); if (T) { await an(T, [{ opacity: 1 }, { opacity: 0, transform: 'scale(1.15)' }], { duration: 380 }); T.remove(); } await esp(calma ? 200 : 600); if (temMusica('musica_javali')) musica('musica_javali'); else calaMusica(false); desenha(ev.snap);
  },
  async stress(ev) { desenha(ev.snap); som('grampo'); salto({ x: 960, y: 150 }, t('Estresse {0} de 4', ev.snap.sides.enemy.stress), '#ffb347'); await an($('#rival .figc'), [0, -6, 6, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 300 }); },
  // Perde a cabeça: a abóbora cai no meio da mesa do jogador e explode.
  async boom(ev) {
    faixa(t('Perdeu a cabeça!'), 800); const e = document.createElement('div'); e.className = 'pata-golpe'; e.innerHTML = img('abobora'); st.append(e); e.style.left = '960px'; e.style.top = '620px'; som('chefe_semcabeca');
    await an(e, [{ transform: 'translate(-60px,-400px) scale(.4)' }, { transform: 'translate(-90px,-520px) rotate(200deg) scale(.8)', offset: .4 }, { transform: 'translate(0,0) rotate(720deg) scale(1.2)' }], { duration: 720, easing: 'ease-in' }); e.remove(); desenha(ev.snap); treme(14); papeis(960, 620, ['#ff8a2f', '#ffe46b', '#8dffb8', '#d9661a'], 26);
  },
  async block(ev) { som('bloqueio'); desenha(ev.snap); const p = lugar(ev.target); salto(p, t('Bloqueou!'), '#ffe6a3'); papeis(p.x, p.y, ['#ffe46b', '#fffaf0', '#8fe3ff'], 10); await an(ev.target === 'hero:enemy' ? $('#rival .figc') : ev.target === 'hero:player' ? $('#eu .figh') : U.get(ev.target)?.el.querySelector('.fig'), [{ transform: 'none' }, { transform: 'scale(1.1,.94)', offset: .3 }, { transform: 'none' }], { duration: 300 }); },
  // O paladino foi ignorado: o reflexo do espelho cega o jogador.
  async vain(ev) {
    som('chefe_paladino'); const L = document.createElement('div'); L.className = 'clarao'; st.append(L); desenha(ev.snap); an($('#rival .figc'), [{ transform: 'none' }, { transform: 'scale(1.2) rotate(-5deg)', offset: .4 }, { transform: 'none' }], { duration: 620, easing: QUICA });
    an(L, [{ opacity: 0 }, { opacity: 1, offset: .25 }, { opacity: 0 }], { duration: 900 }).then(() => L.remove()); await faixa(t('Olhem pra mim!'), 760);
  },
  // Magia sorteada: a carta sai do chapéu, gira e aparece para o jogador ler.
  async cast(ev) {
    som(ev.side !== 'player' && b.enemyId === 'feiticeira' ? 'chefe_feiticeira' : somMagia(ev)); desenha(ev.snap); const meu = ev.side === 'player', x = meu ? 200 : 960, y = meu ? 660 : 120; papeis(x, y + 40, ['#c79bff', '#ffd34d', '#8fe3ff', '#ff8ab8'], 14);
    await apresenta(ev, `translate(${x}px,${y}px) scale(.1) rotate(-200deg)`);
  },
  async arrow(ev) {
    som('flecha'); desenha(ev.snap); const A = ev.side === 'player' ? { x: 230, y: 660 } : { x: 960, y: 170 }, B = lugar(ev.target), e = document.createElement('div'), r = Math.atan2(B.y - A.y, B.x - A.x) * 180 / Math.PI, k = ev.big ? 1.7 : 1; e.className = 'flecha'; e.innerHTML = ev.kunai ? '<svg viewBox="0 0 120 30"><path class="o" fill="#e23b4e" d="M30 11h26v8H30z"/><circle class="o" cx="22" cy="15" r="7" fill="none" style="stroke-width:4"/><path class="o" fill="#dfe5ee" d="M56 15L74 4l40 11-40 11z"/></svg>' : '<svg viewBox="0 0 120 30"><path class="o" d="M14 15H96" style="stroke-width:11"/><path d="M14 15H96" stroke="#c98a4a" stroke-width="5"/><path class="o" fill="#e6ecf7" d="M92 3l26 12-26 12 6-12z"/><path class="o" fill="#ff7a6b" d="M24 15L10 3H0l9 12-9 12h10z"/></svg>'; st.append(e);
    if (ev.side === 'enemy') an($('#rival .figc'), [{ transform: 'none' }, { transform: 'translateY(-8px) scale(1.03)' }, { transform: 'none' }], { duration: 200 });
    await an(e, [{ transform: `translate(${A.x}px,${A.y}px) rotate(${r}deg) scale(${k})` }, { transform: `translate(${B.x}px,${B.y}px) rotate(${r}deg) scale(${k})` }], { duration: ev.big ? 340 : 210, easing: 'cubic-bezier(.5,0,.9,.6)' }); e.remove();
  },
  async immune(ev) { desenha(ev.snap); if (ev.side === 'player') momento('bolha', lugar('hero:player')); salto(lugar('hero:' + ev.side), t('Imune!'), '#ffe6a3'); await esp(200); },
  // Sai de campo. Se for para a mão, a carta nasce onde a criatura estava; se for para o baralho, vai até a pilha.
  async bounce(ev) {
    som('papel'); const o = U.get(ev.uid), p = lugar(ev.uid), meu = ev.side === 'player', F = o?.el.querySelector('.fig'), P = ev.para === 'baralho' ? PILHA[ev.side] : null;
    if (F) await an(F, ev.para === 'mao' && meu ? [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-30px) scale(1.08)', opacity: 1, offset: .4 }, { transform: 'translateY(-60px) scale(.5)', opacity: 0 }] : P ? [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-50px) scale(.9)', opacity: 1, offset: .35 }, { transform: `translate(${P.x - p.x}px,${P.y - p.y - 100}px) rotate(20deg) scale(.15)`, opacity: .4 }] : [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-60px) rotate(8deg) scale(.9)', opacity: 1, offset: .45 }, { transform: 'translateY(-260px) rotate(-14deg) scale(.2)', opacity: 0 }], { duration: ev.para === 'mao' && meu ? 260 : 420, easing: SAI });
    desenha(ev.snap); const c = ev.para === 'mao' && meu && M.get(ev.uid); if (c) await chega(c, { de: 'campo', p }); else if (P) await pulo($(meu ? '#deck' : '#rivaldeck'));
  },
  // Cartas que entram no baralho: as suas aparecem e viram antes de entrar; as do inimigo vão viradas.
  async shuffle(ev) {
    const meu = ev.side === 'player', P = PILHA[ev.side], A = ev.de === 'descarte' ? (meu ? { x: 1850, y: 980 } : { x: 1100, y: 60 }) : ev.de === 'mao' ? (meu ? { x: 965, y: 900 } : { x: 700, y: 60 }) : U.has(ev.fonte) ? lugar(ev.fonte) : meu ? { x: 960, y: 560 } : { x: 960, y: 190 }, n = Math.min(3, ev.n), g = ger;
    desenha(ev.snap); som('papel'); if (ev.reset && meu) salto({ x: P.x - 330, y: P.y - 130 }, t('Baralho renovado!'), '#8fe3ff');
    await Promise.all(Array.from({ length: n }, async (_, i) => {
      await esp(i * 110); if (g !== ger) return; const f = mk(ev.ids?.[i] ?? 'cavaleiro', 'voa'), k = (i - (n - 1) / 2) * 120, s = meu ? .5 : .32, op = { duration: meu ? 620 : 420, easing: 'cubic-bezier(.4,0,.3,1)' }; f.style.zIndex = 74; st.append(f);
      deCostas(f, meu ? costasMinhas() : COSTAS_DELE, meu ? [.62, 1] : [0, 1], op);
      await an(f, [{ transform: `translate(${A.x}px,${A.y}px) rotate(0deg) scale(.1) rotateY(0deg)` }, { transform: `translate(${A.x + k}px,${A.y - 40}px) rotate(${k / 20}deg) scale(${s}) rotateY(0deg)`, offset: .35 }, { transform: `translate(${(A.x + k + P.x) / 2}px,${(A.y + P.y) / 2 - 60}px) rotate(8deg) scale(${s * .85}) rotateY(${meu ? 90 : 0}deg)`, offset: .62 }, { transform: `translate(${P.x}px,${P.y}px) rotate(14deg) scale(.24) rotateY(${meu ? 180 : 0}deg)` }], op); f.remove();
    }));
    await pulo($(meu ? '#deck' : '#rivaldeck'));
  },
  // Começo da luta: a mão é distribuída com a mesa ainda vazia. O que as passivas põem em campo entra depois, com a própria animação.
  async deal(ev) { const g = ger; desenha(ev.snap); const l = [...M.values()], fins = []; l.forEach(c => { c.el.style.opacity = 0; }); for (const c of l) { if (g !== ger) return; c.el.style.opacity = ''; som('papel'); fins.push(chega(c, { de: 'baralho' })); await esp(110); } await Promise.all(fins); },
  // Captura: a rede cai sobre a criatura e leva para a mão.
  async capture(ev) {
    som('magia_cacador'); const p = lugar(ev.uid), o = U.get(ev.uid), e = document.createElement('div'), meu = ev.side === 'player', nome = o ? CARDS[o.id].name : ''; e.className = 'pata-golpe item'; e.innerHTML = img('rede_borboleta'); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; st.append(e); faixa(t('Capturou {0}!', nome), 760);
    await an(e, [{ transform: 'translate(150px,-260px) rotate(50deg) scale(.6)', opacity: 0 }, { transform: 'translate(40px,-60px) rotate(20deg) scale(1.25)', opacity: 1, offset: .6, easing: 'cubic-bezier(.7,0,1,.5)' }, { transform: 'scale(1.1)', opacity: 1 }], { duration: 420 }); treme(5); papeis(p.x, p.y, ['#e9f3f6', '#ffd34d', '#9be37a'], 12);
    const vai = [{ transform: 'none', opacity: 1 }, { transform: `translate(${(960 - p.x) * .6}px,${meu ? 420 : -320}px) scale(.25) rotate(-20deg)`, opacity: 0 }], op = { duration: 380, easing: 'cubic-bezier(.5,0,.9,.6)' }; await Promise.all([an(e, vai, op), an(o?.el.querySelector('.fig'), vai, op)]); e.remove(); desenha(ev.snap);
  },
  async poison(ev) { som('spray', .8); desenha(ev.snap); const o = U.get(ev.target), p = lugar(ev.target); salto(p, t('Veneno +{0}', ev.n), '#a9f08a'); papeis(p.x, p.y, ['#7bd15a', '#c9f7a8', '#4f9a3a'], 8); await pulo(o ? o.el.querySelector('.ven') : $(ev.target === 'hero:enemy' ? '#rival .vh' : '#eu .vh')); await esp(80); },
  async venom(ev) { desenha(ev.snap); const p = lugar(ev.target), o = U.get(ev.target); papeis(p.x, p.y, ['#7bd15a', '#c9f7a8', '#4f9a3a'], 12); await an(o ? o.el.querySelector('.fig') : $(ev.target === 'hero:enemy' ? '#rival .figc' : '#eu .figh'), [0, -8, 8, -5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 240 }); },
  // Descarte por efeito: a carta sobe da mão, dá um piscar e cai na pilha.
  async discard(ev) {
    const c = M.get(ev.uid), minha = ev.side === 'player'; som('papel');
    if (!minha || !c) { desenha(ev.snap); if (!minha) await apresenta(ev, 'translate(610px,20px) scale(.36) rotateY(180deg)'); return; }
    M.delete(ev.uid); const de = c.el.style.transform; c.el.classList.remove('arr', 'ok', 'hov'); c.el.style.zIndex = 70; c.el.style.transition = 'none'; desenha(ev.snap);
    await an(c.el, [{ transform: de, opacity: 1 }, { transform: 'translate(1180px,560px) rotate(-7deg) scale(.62)', opacity: 1, offset: .4 }, { transform: 'translate(1180px,560px) rotate(-7deg) scale(.62)', opacity: 1, offset: .62 }, { transform: 'translate(1850px,960px) rotate(24deg) scale(.14)', opacity: .5 }], { duration: 640, easing: 'ease-in-out' }); c.el.remove(); await pulo($('#descarte'));
  },
  // Cartas removidas do descarte: saem da pilha e se desfazem.
  async remove(ev) {
    if (ev.side !== 'player') { desenha(ev.snap); return; } desenha(ev.snap); som('petrificar', 1.3); pulo($('#descarte')); const g = ger, n = ev.ids.length;
    await Promise.all(ev.ids.map(async (id, i) => { await esp(i * 90); if (g !== ger) return; const f = mk(id, 'voa'), x = 1560 - (n - 1 - i) * 210; f.style.zIndex = 74; st.append(f); esp(420).then(() => { if (g === ger) papeis(x, 620, ['#eef6ff', '#b9cfe8', '#8d6bff'], 12); }); await an(f, [{ transform: 'translate(1850px,960px) scale(.14)', opacity: .6 }, { transform: `translate(${x}px,620px) scale(.5)`, opacity: 1, offset: .4 }, { transform: `translate(${x}px,612px) scale(.5)`, opacity: 1, offset: .62 }, { transform: `translate(${x}px,500px) scale(.56)`, opacity: 0, filter: 'brightness(2)' }], { duration: 720, easing: 'ease-in-out' }); f.remove(); }));
  },
  // Do topo do baralho direto para o descarte, criadas no descarte ou vindas do descarte do chefe. A do baralho do chefe também aparece: o descarte dele é aberto.
  mill: ev => caiNaPilha(ev, [ev.id], ev.side === 'player' ? { x: 1712, y: 960 } : PILHA.enemy), bury: ev => caiNaPilha(ev, ev.ids, ev.side === 'player' ? { x: 960, y: 520 } : { x: 960, y: 220 }), gossip: ev => caiNaPilha(ev, [ev.id], ev.side === 'player' ? { x: 1100, y: 60 } : { x: 1850, y: 980 }),
  async revive(ev) { desenha(ev.snap); const p = lugar(ev.uid); som('petrificar', 1.2); if (p) papeis(p.x, p.y, ['#eef6ff', '#8d6bff', '#C2183F'], 14); await esp(120); },
  async copy(ev) { som('teclas'); desenha(ev.snap); await faixa(t('Copiado!'), 520); }, async burn(ev) { desenha(ev.snap); if (ev.side === 'player') await faixa(t('Mão cheia: {0} foi para o descarte', CARDS[ev.id].name), 900); },
  async turn(ev) { jaJogouCriatura = false; magiaMinha = false; desenha(ev.snap); if (ev.side === 'player' && ev.snap.sides.player.turns > 1) { som('senha'); await faixa(t('Sua vez'), 480); } else await esp(320); },
};
// ---------- de onde vem cada carta ----------
const PILHA = { player: { x: 1712, y: 960 }, enemy: { x: 400, y: 44 } };
const COSTAS_DELE = `<div class="costas">${us('cadeado')}</div>`, costasMinhas = () => costas() || `<div class="costas azul">${us('cadeado')}</div>`;
// Mostra o verso só entre dois momentos da animação (0 a 1), que são os de quando a carta está de perfil. Usa a mesma duração e a mesma curva do movimento.
function deCostas(el, html, [i, f], op) {
  el.insertAdjacentHTML('beforeend', html); const D = el.lastChild, e = .0001, passo = (a, z) => [{ opacity: a }, ...(i > 0 ? [{ opacity: a, offset: i }, { opacity: z, offset: i + e }] : [{ opacity: z, offset: 0 }].slice(1)), ...(f < 1 ? [{ opacity: z, offset: f }, { opacity: a, offset: f + e }] : [])];
  const quadros = i > 0 ? [...passo(0, 1), { opacity: f < 1 ? 0 : 1 }] : [{ opacity: 1 }, { opacity: 1, offset: f < 1 ? f : .9999 }, { opacity: f < 1 ? 0 : 1, offset: f < 1 ? f + e : 1 }, { opacity: f < 1 ? 0 : 1 }];
  const avesso = quadros.map(q => ({ ...q, opacity: 1 - q.opacity })); D.style.opacity = 0; D.style.zIndex = 6;
  for (const x of el.querySelectorAll('.custo,.base,.brasao,.aba')) an(x, avesso, op); // o que sai da borda da carta também some
  an(D, quadros, op).then(() => D.remove());
}
async function caiNaPilha(ev, ids, A) {
  desenha(ev.snap); som('papel'); const g = ger, meu = ev.side === 'player', P = meu ? { x: 1850, y: 960 } : { x: 1100, y: 60 }, M_ = meu ? { x: 1500, y: 600 } : { x: 960, y: 300 };
  await Promise.all(ids.map(async (id, i) => { await esp(i * 120); if (g !== ger) return; const f = mk(id, 'voa'), x = M_.x - (ids.length - 1 - i) * 180; f.style.zIndex = 74; st.append(f); await an(f, [{ transform: `translate(${A.x}px,${A.y}px) scale(.14)`, opacity: .6 }, { transform: `translate(${x}px,${M_.y}px) scale(.5)`, opacity: 1, offset: .38 }, { transform: `translate(${x}px,${M_.y}px) scale(.5)`, opacity: 1, offset: .66 }, { transform: `translate(${P.x}px,${P.y}px) rotate(14deg) scale(.14)`, opacity: .5 }], { duration: 760, easing: 'ease-in-out' }); f.remove(); }));
  if (g === ger && meu) await pulo($('#descarte'));
}
// A carta c chega à mão. O último quadro fica de fora: ela termina onde a mão a colocar, mesmo que a mão se mexa no caminho.
function chega(c, ev) {
  c.novo = false; const el = c.el, de = ev.de || 'baralho', q = (x, y, r, s, ry = 0, extra = {}) => ({ transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${s}) rotateY(${ry}deg)`, ...extra }), vai = (ks, op) => { c.voando = true; el.style.zIndex = 72; return an(el, ks, op).then(() => { c.voando = false; mao(); }); };
  if (de === 'baralho') { const op = { duration: 640, easing: 'cubic-bezier(.45,.1,.3,1)' }; deCostas(el, costasMinhas(), [0, .4], op); return vai([q(1712, 960, -25, .35, 180, { offset: 0 }), q(1570, 860, -16, .54, 90, { offset: .4 }), q(1450, 780, -8, .68, 0, { offset: .62 })], op); }
  const F = U.has(ev.fonte) ? lugar(ev.fonte) : null, P = ev.p || (de === 'captura' ? { x: 960, y: 700 } : de === 'descarte' ? { x: 1850, y: 980 } : de === 'arma' ? { x: 436, y: 806 } : F || { x: 960, y: 560 });
  if (de === 'gerada') { som('grampo'); papeis(P.x, P.y - 40, ['#8fe3ff', '#fffaf0', '#c79bff'], 12); return vai([q(P.x, P.y - 40, 14, .05, 0, { offset: 0, opacity: 0, filter: 'brightness(2.2)' }), q(P.x, P.y - 70, -4, .62, 0, { offset: .38, opacity: 1, filter: 'brightness(1.5)' }), q(P.x, P.y - 70, 0, .56, 0, { offset: .6, opacity: 1, filter: 'none' })], { duration: 680, easing: 'ease-out' }); }
  if (de === 'copia') { // a original aparece apagada e a cópia se separa dela
    const f = mk(c.id, 'voa'), x = F ? F.x : 960, y = F ? F.y - 60 : 330; f.style.zIndex = 71; st.append(f); som('teclas');
    an(f, [q(x, y, 0, .2, 0, { opacity: 0 }), q(x, y, 0, .52, 0, { opacity: .55, offset: .3 }), q(x, y, 0, .52, 0, { opacity: .55, offset: .65 }), q(x, y, 0, .46, 0, { opacity: 0 })], { duration: 760 }).then(() => f.remove());
    return vai([q(x, y, 0, .2, 0, { offset: 0, opacity: 0 }), q(x, y, 0, .52, 0, { offset: .3, opacity: 1 }), q(x + 120, y + 30, 6, .56, 0, { offset: .6, opacity: 1 })], { duration: 760, easing: 'ease-in-out' });
  }
  if (de === 'escolha') { papeis(960, 480, ['#ffd34d', '#fffaf0'], 14); return vai([q(960, 480, 0, .8, 0, { offset: 0 }), q(960, 460, -2, .96, 0, { offset: .3 }), q(960, 460, 0, .92, 0, { offset: .55 })], { duration: 760, easing: 'ease-in-out' }); }
  return vai([q(P.x, P.y - 60, 0, .16, 0, { offset: 0, opacity: .3 }), q(P.x + (de === 'descarte' ? -150 : 0), P.y - 130, -6, .5, 0, { offset: .45, opacity: 1 })], { duration: 480, easing: SAI }); // do campo, do descarte, da arma ou da rede
}

/* ---------- luta ---------- */
const CH = { ratos: ['ratazana_real', t('Ninhada em Fúria'), t('Depois que 6 ratos morrem, ele recebe a Ratazana Real 10/9.'), 'porao'], lobo: ['lobocinza', t('Sozinho Me Deito, Sem Chifres Me Levanto'), t('Se tiver só uma criatura, ela recebe +1 de vida por turno.'), 'patio'], slime: ['gosmicula', t('Divisão Celular'), t('A cada 5 criaturas dele que morrem, invoca uma Gosmícula 0/1.'), 'esgoto'], goblins: ['goblin_ko', t('Quinta Série'), t('A cada 5 goblins que entram, todos os goblins dele recebem +1/+1.'), 'penhor'], esqueletos: ['ossudo', t('Osso Duro de Roer'), t('A cada 3 turnos, recebe um Cavaleiro Ossudo.'), 'cemiterio'], cogumelo: ['mofo', t('Fungo Oportunista'), t('Compra 1 carta quando uma maldição tira ataque da sua criatura.'), 'horta'], bruxa: ['raio', t('Praga'), t('Causa 1 de dano a você no fim do turno em que usar magia.'), 'brejo'], troll: ['trollzinho', t('Regeneração'), t('Quando um Pedregulho mata uma criatura, restaura 1 de vida e causa 2 de dano a você.'), 'ponte'], alfa: ['loboalfa', t('Instinto'), t('A cada 2 turnos dele, a primeira criatura que joga ataca na hora.'), 'bosque'],
  mimico: ['baujr', t('Imitação'), t('Copia sua primeira criatura de cada turno, em versão 2/2.'), 'masmorra'], disco: ['trator', t('Clonagem'), t('A cada 3 turnos, leva sua criatura com mais ataque para a sua mão e fica com um clone 3/3.'), 'pasto'], vampiro: ['morcego', t('Bronzeado de Sangue'), t('Restaura a vida que as criaturas dele tiram de você.'), 'praia'], silverpawn: ['p_pata', t('Pata de Metal'), t('Bate em todo turno dele. Com metade da vida, chama a plateia.'), 'palco'],
  medusa: ['oculos', t('Quem Acendeu a Luz?'), t('A cada 2 turnos ela tira os óculos. No seu turno seguinte, quem atacar vira pedra e não ataca no próximo. A cada 3 turnos, destrói sua criatura com mais ataque.'), 'festa', 'cobrinha', t('Cobras no Cabelo'), t('Quem ataca a Medusa diretamente sofre 1 de dano.')],
  flautista: ['flauta', t('Nota Errada'), t('A cada 2 turnos, leva sua criatura mais fraca para lutar por ele. No fim do turno, ela volta.'), 'praca', 'rato_ficha', t('Praga de Ratos'), t('Com menos de 2 criaturas, ele invoca um Rato Fã 1/1.')],
  semcabeca: ['abobora', t('Sem Pé nem Cabeça'), t('A primeira morte dele em cada turno dá +2 de vida à próxima criatura que entrar.'), 'abobora', 'cha', t('Pavio Curto'), t('A cada 4 mortes dele, perde a cabeça: 2 de dano a todas as suas criaturas.')], paladino: ['brilho', t('Brilho Próprio'), t('A cada 2 turnos dele, a primeira criatura que joga bloqueia o primeiro dano.'), 'salao', 'espelho', t('Olhem pra Mim!'), t('Se ele não sofrer dano no seu turno, causa 3 de dano a você. Não vale no seu primeiro turno.')], feiticeira: ['chapeus', t('Qual Era Mesmo?'), t('Do segundo turno dela em diante, lança uma magia aleatória do jogo inteiro por turno.'), 'torre', 'duas_varinhas', t('Na Dúvida, as Duas'), t('Com metade da vida ou menos, lança duas por turno.')], arqueira: ['flechas', t('Atira Primeiro'), t('Do segundo turno dela em diante, dispara 2 flechas de 1 em você e nas suas criaturas, ao acaso.'), 'clareira', 'acertei', t('Acertei?'), t('A primeira flecha que mata uma criatura no turno rende outra, de 3 de dano.')],
  lince: ['bau_bomba', t('Achou um Item!'), t('A cada 2 turnos dele, usa um item. O primeiro é a Espada. Depois, sorteia: Espada, Bomba ou Gancho.'), 'vilarejo', 'quebra_tudo', t('Quebra Tudo em Volta'), t('O golpe da arma dele causa 1 de dano às suas outras criaturas.')],
  cobra: ['esconderijo', t('É Só um Barril'), t('A cada 2 turnos, se esconde no próprio barril. Quebre-o: ou ela sofre 4 de dano, ou vem um guarda.'), 'quartel', 'bote_cobra', t('Bote'), t('Se você não quebrar o barril a tempo, ela causa 4 de dano a você.')],
  contrario: ['p_inverte', t('Ao Contrário'), t('A cada 2 turnos dele, sua criatura com mais vida troca o ataque pela vida.'), 'avesso', 'p_coice', t('Tá Olhando o Quê?'), t('Se ele sofrer dano no seu turno, causa 3 de dano à sua criatura com mais ataque.')],
  blabla: ['p_cala', t('Nem Se Apresentou'), t('A cada 2 turnos dela, sua primeira criatura do turno seguinte entra calada, sem os efeitos da carta.'), 'mural', 'p_tatata', t('Tá, Tá, Tá'), t('A cada 2 turnos dela, seu turno seguinte acaba na terceira carta.')],
  rodolf: ['p_meu', t('É Meu!'), t('A cada 3 turnos, rouba sua arma, uma criatura ou uma carta. Para com dois terços da vida.'), 'trono', 'p_vilao', t('Vilão Principal'), t('Com um terço da vida, magias não o afetam mais.'), 0, 'p_reiporcos', t('Rei dos Porcos'), t('Com dois terços da vida ou menos, os orcs dele têm Investida enquanto ele tiver uma arma.')] };
// Desenho do ícone da passiva de número k do chefe. A secreta é um "?" até acontecer.
const iconeChefe = (id, k, i) => { if (PASSIVES[i].secret) return 'p_segredo'; const [dono, n] = donoDe(i); return CH[dono][n * 4]; };
// Etiquetas da missão: a passiva do Chefe Promovido (SSS) e a anomalia da luta (A+).
const etiqueta = (arte, tipo, nome, texto) => `<div class="anomalia"><div class="obj">${quadro(arte)}</div><div><small>${tipo}</small><b>${nome}</b>${texto}</div></div>`;
function etiquetas(id, direita) {
  const A = ANOMALIAS[anomaliaDe(run)], p = promovidaDe(run), [dono, n] = p ? donoDe(p) : [], l = [];
  if (p) l.push(etiqueta(CH[dono][n * 4], t('Promovido'), CH[dono][n * 4 + 1], CH[dono][n * 4 + 2]));
  if (A) l.push(etiqueta(A.arte, t('Anomalia'), A.nome, A.texto));
  return l.length ? `<div class="etiquetas ${direita ? 'dir' : ''} ${l.length > 1 ? 'duas' : ''}">${l.join('')}</div>` : '';
}
const chefe = (id, at = '') => id === 'ratos' ? `<img class="novo" src="${RATOS}" alt="" draggable="false" ${at}>` : img('heroi_' + id, 1, at);
const segredo = i => PASSIVES[i].secret && !b?.sides.enemy.once.rise;
// Na tela da missão o próximo chefe já é conhecido: enquanto o jogador lê, a luta vai sendo preparada, um pedaço por vez e só com a tela parada.
const musicaDaLuta = () => { const M = 'musica_' + enemyOf(run); return temMusica(M) ? M : run.round === LAST_ROUND && temMusica('musica_final') ? 'musica_final' : 'musica_luta'; };
const cartasDaLuta = () => { const id = enemyOf(run); return [...new Set([...Object.keys(ENEMIES[id].deck), ...invocadas(id), ...run.deck])]; };
const vozesDaLuta = (mais = []) => [...mais, ...cartasDaLuta()].map(c => 'inv_' + VOZES[c]?.[0]).concat(somDaSineta()[0]);
const ocio = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 1500 }) : f => setTimeout(f, 80);
let adianto = 0, guardadas = []; // as imagens da próxima luta ficam presas aqui até a seguinte, para o navegador não descartar
function adianta() {
  const vez = ++adianto, id = enemyOf(run), guardaImg = src => { const i = new Image(); i.src = src; guardadas.push(i); return i; }; guardadas = [];
  const passos = [() => guardaImg(cenario(CH[id][3])).decode().catch(() => {}), () => preparaVozes(vozesDaLuta()), () => preparaMusica(musicaDaLuta()),
    ...cartasDaLuta().map(k => () => { const p = id === 'alfa' && CHADS.has(k + '_chad') ? k + '_chad' : k; NOVAS[k] ? guardaImg(NOVAS[k]) : guardaImg(uri[p][1]); })];
  const passo = async () => { if (vez !== adianto) return; const f = passos.shift(); if (!f) return; try { await f(); } catch { /* carrega na luta, como antes */ } ocio(passo); };
  setTimeout(passo, seco() ? 200 : 2300); // depois da entrada da tela
}
function comeca() {
  adianto++; // a luta começou: o que falta carrega na hora
  ger++; const g = ger, id = enemyOf(run), E = ENEMIES[id], volta = run.debug || naDemonstracao(run) ? null : carregaLuta(run); demo = naDemonstracao(run); b = demo ? lutaTutorial(run) : volta?.luta ?? createBattle({ ...lutaDe(run), record: true }); b.sides.player.name = t('Você'); b.sides.enemy.name = E.name; /* luta salva em outro idioma */ novaConta(volta?.conta); diario = novoDiario(volta && carregaDiario(run)); abreDiario(false); if (run.debug?.half) b.sides.enemy.hp = Math.floor(b.sides.enemy.maxHp / 2);
  calaMusica(false); $('#rival').classList.remove('fera'); $('#cena').classList.remove('fera'); if (run.debug?.mao) { const { player: p, enemy: e } = b.sides; p.deck.push(...p.hand); p.hand = run.debug.mao.map(k => ({ uid: b.nextUid++, id: k })); p.maxMana = 6; e.maxMana = 3; } // Testar cartas: mão escolhida, 7 de mana e inimigo com 4

  golpe?.fim?.(); $('#eu').classList.remove('avanca'); $('#rival').classList.remove('avanca'); sel = null; golpe = null; vagaJogada = null; busy = true; foco(null); dica(''); for (const k of [...U.keys()]) tiraU(k); for (const c of M.values()) c.el.remove(); M.clear(); document.querySelectorAll('.vaga').forEach(e => e.remove()); limpaEfeitos();
  $('#cena').innerHTML = paisagem(CH[id][3]); $('#prog h1').textContent = TITULOS[id]; $('#pedido').textContent = E.mission; $('#rplaca').textContent = E.name; $('#rival .figc').innerHTML = chefe(id); $('#rival').classList.toggle('inteiro', id === 'ratos'); $('#rival').setAttribute('aria-label', E.name);
  vestePremios(CLASSES[run.cls].name); $('#eu').dataset.cls = run.cls; $('#eu .figh').innerHTML = `<img src="${HER[run.cls]}" alt="" draggable="false">`; $('#poder .ic').innerHTML = ICONES[b.poder ?? run.cls]; carregado = false; $('#poder').classList.remove('tchan'); $('#arma').dataset.uid = $('#rarma').dataset.uid = ''; jaJogouCriatura = false;
  const P = $('#passivas'); P.innerHTML = ''; selos.clear(); const add = (i, x, y, ri) => { const e = document.createElement('button'); e.className = ri ? `extra ri ${PASSIVES[i].secret ? 'secreta' : ''}` : 'extra'; e.style.cssText = `left:${x}px;top:${y}px`; e.innerHTML = ri ? quadro(ri) : quadro('p_' + i); e.setAttribute('aria-label', segredo(i) ? t('Passiva secreta') : PASSIVES[i].name); P.append(e); dicaObj(e, () => [segredo(i) ? '?' : PASSIVES[i].name, segredo(i) ? t('Ninguém voltou para contar.') : PASSIVES[i].text + explica(PASSIVES[i].text), ri ? 1560 : x, ri ? 206 : 740]); };
  [CLASSES[run.cls].passive, ...run.passives].forEach((i, k) => { add(i, 92 + k * 70, 886); if (PASSIVES[i].conta) { const s = document.createElement('b'); s.passiva = i; s.icone = P.lastChild; s.className = 'num conta'; s.style.cssText = `left:${92 + k * 70 + 56}px;top:926px`; P.append(s); selos.set('minha ' + i, s); } }); figura = ''; b.sides.enemy.passives.forEach((i, k) => { const x = 1752 - k * 76; add(i, x, 100, iconeChefe(id, k, i)); const s = document.createElement('b'); s.passiva = i; s.icone = P.lastChild; s.className = 'num conta'; s.style.cssText = `left:${x + 30}px;top:164px`; P.append(s); selos.set(i, s); });
  if (b.anomalia) { const A = ANOMALIAS[b.anomalia], e = document.createElement('button'); e.className = 'extra anom'; e.innerHTML = quadro(A.arte); e.setAttribute('aria-label', t('Anomalia: {0}.', A.nome)); P.append(e); dicaObj(e, () => [A.nome, A.texto + explica(A.texto), 40, 190]); }
  for (let i = 0; i < 3; i++) { const v = document.createElement('button'); v.className = 'vaga'; v.style.cssText = `left:${XS.player[i] - 125}px;top:${YS.player - 52}px`; v.setAttribute('aria-label', t('Coluna {0}', i + 1)); v.onclick = e => { if (e.detail === 0 && sel) solta({ vaga: i }); }; st.append(v); }
  desenha(foto()); const troca = new Set(), H = b.sides.player.hand, T = $('#troca');
  preparaVozes(vozesDaLuta(H.map(c => c.id)));
  if (demo) { T.className = ''; T.onclick = null; demonstra(); return; }
  if (volta) { T.className = ''; T.onclick = null; for (const c of M.values()) c.novo = false; setTimeout(() => g === ger && faz(() => {}), 500); return; } // luta retomada: sem troca inicial
  T.innerHTML = `<div class="cx"><h2>${t('Sua mão inicial')}</h2><p>${t('Clique nas cartas que quer trocar. Só dá para trocar uma vez.')}</p><div class="grade">${H.map(c => mini(c.id, H.length > 4 ? .8 : .95, `data-u="${c.uid}" aria-pressed="false"`)).join('')}</div><button class="btn">${t('Começar a luta')}</button></div>`; T.className = 'on'; T.querySelector('.btn').focus({ preventScroll: true });
  T.onclick = async e => { const c = e.target.closest('.mc'); if (c) { const u = +c.dataset.u; troca.has(u) ? troca.delete(u) : troca.add(u); c.classList.toggle('vai'); c.setAttribute('aria-pressed', troca.has(u)); T.querySelector('.btn').textContent = troca.size ? t('Trocar {0} e começar', troca.size) : t('Começar a luta'); return; }
    if (!e.target.closest('.btn')) return; T.className = ''; T.onclick = null; if (g === ger) faz(() => mulligan(b, [...troca])); };
}
// ---------- tutorial ----------
// O que a fala aponta, na mesa.
const apontado = k => { if (!k) return null; const [l, id] = k.split(':'); return id ? U.get(naMesa(b, l === 'meu' ? 'player' : 'enemy', id)?.uid)?.el.querySelector('.alvo') : $({ chefe: '#rival .vida', mana: '#mana', sineta: '#sineta', poder: '#poder', passiva: '#passivas .extra:not(.ri)' }[k]); };
// Joga o roteiro sozinho e para em cada fala. busy fica ligado o tempo todo: ninguém joga no lugar da demonstração.
async function demonstra() {
  const g = ger; await esp(700);
  for (let i = 0; i < ROTEIRO.length; i++) {
    if (g !== ger) return; const p = ROTEIRO[i];
    if (p.diz) { const pula = await balao(st, p.diz, apontado(p.aponta), { xy, rosto: ATENDENTE, ultima: i === ROTEIRO.length - 1 }); if (g !== ger) return; if (pula) { terminaRoteiro(b, ROTEIRO.slice(i)); break; } continue; }
    vagaJogada = p.vaga ?? null; if (p.fim) { som(...somDaSineta()); pulo($('#sineta .campa')); }
    const erro = await jogada(() => fazPasso(b, p)); if (g !== ger) return; if (erro) break; desenha(foto()); await esp(260);
  }
  if (g !== ger) return; ger++; tiraBalao(); pagaTutorial(run, b.sides.player.turns); novaConta(); salva(); sincroniza(); vai('vitoria');
}
// Só quem nunca jogou, neste aparelho ou na conta, e ainda não respondeu.
const novato = () => !jaJogou() && !tutorialVisto() && !Object.keys(ficha.dias).length && !Object.values(ficha.perfil).some(p => p.runs);
let liberou = false; // a vitória que acabou de acontecer liberou o baralho novo da classe
function fim() { const g = ger, p = b.sides.player, won = b.winner === 'player'; busy = true; marcas(); liberou = won && !!CLASSES[run.cls].novo && b.enemyId === UNLOCK_ENEMY && !run.debug && !liberado(run.cls); if (liberou) { libera(run.cls); if (!run.dia) run.novas = true; } liberou3 = won && !!CLASSES[run.cls].terceiro && run.round === LAST_ROUND && !run.debug && !tem3(run.cls); if (won && run.round === LAST_ROUND && !run.debug) libera3(run.cls); (won ? winBattle : loseBattle)(run, { enemyId: b.enemyId, won, turns: p.turns, hp: Math.max(0, p.hp), reason: b.endReason }); confereAgora(run, { b, venceu: won }); encerra(run); salva(); if (!run.debug) { apagaLuta(run); sincroniza(); } setTimeout(() => g === ger && vai(won ? (run.stage === 'vitoria' ? 'final' : 'vitoria') : 'derrota'), calma ? 50 : 700); }

/* ---------- salvamento ---------- */
const salva = () => { if (run.debug) return; if (run.stage === 'passiva' && !run.passives.length && !run.dia) lembraPassivas(run.cls, run.offer); saveRun(run); }, salvaRun = () => loadRun();
const jaJogou = () => { try { return !!localStorage.getItem('guild-for-hire.run'); } catch { return false; } };

/* ---------- telas ---------- */
// O cenário entra como uma imagem só, feita na primeira visita. O porão fica como SVG porque usa uma arte de fora.
const lugares = {}, VB = 'viewBox="-960 -540 3840 2160"';
const cenario = k => k === 'porao' ? CENA : lugares[k] ??= URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="3840" height="2160" ${VB}>${cena(k)}</svg>`], { type: 'image/svg+xml' }));
const paisagem = k => k === 'porao' ? `<svg ${VB}>${cena(k, CENA)}</svg>` : `<img src="${cenario(k)}" alt="" draggable="false">`;
const fundo = k => `<div class="fundo">${paisagem(k)}</div>`;
const quem = () => `<img src="${HER[run.cls]}" alt="${CLASSES[run.cls].name}" class="heroi" style="position:absolute;left:210px;top:150px;height:820px">`;
// Esteira de missões: as fichas chegam pela esquerda até a rodada atual parar no lugar. Uma ficha por rodada.
const PASSO = 640 / Math.max(1, LAST_ROUND - 1);
const passos = () => { const r = run.round - 1, g = LAST_ROUND > 5 ? .8 : 1; return `<svg class="esteira" viewBox="0 0 800 118"><defs><clipPath id="ce"><rect x="26" y="-20" width="748" height="140"/></clipPath></defs><path class="o" fill="#5b3a4a" d="M150 92h34l8 60h-50zM616 92h34l8 60h-50z"/><rect class="o" x="12" y="62" width="776" height="44" rx="22" fill="#45456f"/><path class="lona" d="M34 68H766" stroke="#77708f" stroke-width="12" stroke-dasharray="26 14"/><path class="lona2" d="M766 100H34" stroke="#2f2a55" stroke-width="8" stroke-dasharray="26 14"/>${[34, 217, 400, 583, 766].map(x => `<g class="roda"><circle cx="${x}" cy="84" r="15" class="o" style="stroke-width:4" fill="#e0a63a"/><path d="M${x - 9} 84h18M${x} 75v18" class="f"/></g>`).join('')}<g clip-path="url(#ce)"><g class="fichas">${Array.from({ length: LAST_ROUND }, (_, i) => `<g transform="translate(${80 + i * PASSO} ${i === r ? 30 : 38}) scale(${g})"><path class="o" fill="${i < r ? '#4fb286' : i === r ? '#f4be3f' : '#77708f'}" d="${i === r ? 'M-46-32h92v62h-92z' : 'M-34-24h68v46h-68z'}"/><path d="M${i === r ? '-46 -14h92' : '-34 -10h68'}" class="f"/>${i < r ? '<path d="M-11 6l8 9 15-17" class="f" style="stroke-width:7"/>' : `<text y="${i === r ? 20 : 14}" text-anchor="middle" font-family="Gra" font-weight="800" font-size="${i === r ? 38 : 26}" fill="#1a1020">${i + 1}</text>`}</g>`).join('')}</g></g></svg>`; };
const lutas = () => `<div class="lutas ${run.stats.length > 5 ? 'muitas filas' : run.stats.length > 3 ? 'muitas' : ''}">${run.stats.map(s => `<div class="${s.won ? '' : 'mal'}"><i>${s.enemyId === 'ratos' ? `<div class="quadro sol"><img src="${RATOS}" alt="" style="object-fit:cover;object-position:50% 22%"></div>` : quadro('heroi_' + s.enemyId)}</i><b>${ENEMIES[s.enemyId].name}</b><span>${s.won ? t('Vitória') : s.reason === 'deck' ? t('Baralho vazio') : t('Derrota')}${run.stats.length > 5 ? ', ' : '<br>'}${t('{0} {0|turno|turnos}', s.turns)}</span></div>`).join('')}</div>`;
const desfecho = (tit, p, bt, a, alto = 0) => `${fundo('guilda')}<div class="chao" style="left:270px;top:920px;width:520px;height:80px"></div>${quem()}<h1 style="left:960px;top:${250 - alto}px;width:880px;font-size:92px">${tit}</h1><p style="left:964px;top:${370 - alto}px;width:780px">${p}</p>${lutas()}<button class="btn" data-a="${a}" style="left:960px;top:880px">${bt}</button>${run.dia && a === 'menu' ? `<button class="btn sec" data-a="copiadia" style="left:1330px;top:880px">${t('Copiar resultado')}</button>` : ''}${run.debug ? '<button class="btn sec" data-a="denovo" style="left:1330px;top:880px">Testar de novo</button>' : ''}`;
let cls = 'cacador', baralho = 'base', poder = null, nivel = 0; // escolhas das telas de classe e de baralho
prepara({ quadro, heroi: k => HER[k] });
for (const [k, x] of [['--capturada', t('Capturada')], ['--rastreada', t('Rastreada')]]) document.documentElement.style.setProperty(k, JSON.stringify(x)); // marcas das cartas da mão, escritas pelo CSS
const doBaralho = (k, c = cls) => CLASSES[c][k] ?? { name: CLASSES[c].deckName };
const BARALHOS = ['base', 'novo', 'terceiro'], baralhosDe = c => BARALHOS.filter(k => k === 'base' || CLASSES[c][k]);
// Terceiro baralho: vale também a run vencida antes de ele existir.
const tem3 = c => liberado3(c, ficha.perfil[c]?.vitorias);
let liberou3 = false;
const trancado = k => k === 'novo' ? !liberado(cls) : k === 'terceiro' && !tem3(cls);
// Jogar troca os botões do menu pelos dois modos, no mesmo lugar.
let noJogar = false;
const botoesMenu = s => { const bt = (a, x, cl = 'sec') => `<button class="btn ${cl}" data-a="${a}">${x}</button>`, dia = bt('dia', t('Serviço do Dia') + (ficha.dias[hoje()] ? ' ✓' : '')); return `<div class="pend" style="top:560px">${noJogar ? bt('nova', t('Nova run'), 'gr') + dia + bt('voltamenu', t('Voltar')) : `${s ? bt('continua', t('Continuar'), 'gr') + bt('jogar', t('Jogar')) : bt('jogar', t('Jogar'), 'gr')}${bt('guilda', t('Guilda'))}${bt('livro', t('Compêndio'))}${bt('notas', t('Patch notes'))}`}</div>`; };
// Telas com a música das escolhas. Menu, tela do dia, derrota e fim ficam com a do menu.
const TELAS_ESCOLHA = new Set(['heroi', 'baralhos', 'missao', 'quadro', 'vitoria', 'pacotes', 'passiva', 'especial']);
const TELA = {
  menu: () => { const s = salvaRun(); return `${fundo('guilda')}<img class="menu-fundo" src="${MENU}" alt="">${MENU_TRAS}<img class="heroi" src="${FANTASMA}" alt="" style="animation-delay:-.7s;left:745px;top:170px;width:290px"><img class="menu-balcao" src="${MENU_ATENDENTE}" alt="">${MENU_FRENTE}<div class="chao" style="left:1190px;top:905px;width:330px;height:66px"></div><img class="heroi" src="${HER.cacador}" alt="" style="left:1070px;top:130px;height:840px"><div class="chao" style="left:1540px;top:930px;width:300px;height:58px"></div><img class="heroi" src="${GOB}" alt="" style="animation-delay:-1.4s;left:1500px;top:575px;width:360px">
<div class="logo">Guild<br><span>for</span> Hire</div>${botoesMenu(s)}${TESTE ? '<button class="btn sec men" data-a="debug" style="left:1500px;top:24px">Testar luta (D)</button><button class="btn sec men" data-a="testaLoja" style="left:1500px;top:104px">Testar loja (L)</button><button class="btn men" data-a="testaCartas" style="left:1500px;top:184px">Testar cartas novas (C)</button><button class="btn sec men" data-a="testaTutorial" style="left:1500px;top:264px">Testar tutorial</button>' : ''}${botaoConta(TESTE)}`; },
  heroi: () => { const h = CLASSES[cls], P = PASSIVES[h.passive]; return `${fundo('guilda')}<h1 style="left:0;right:0;top:32px;text-align:center">${t('Quem aceita o serviço?')}</h1>${Object.keys(CLASSES).map((k, i) => `<button class="nicho ${k === cls ? 'sim' : ''}" aria-pressed="${k === cls}" data-a="ver" data-v="${k}" style="left:${60 + i * 456}px;--c:${{ cacador: '#2f6b57', shinobi: '#b8433a', hacker: '#2a8796', eghoul: '#6d3a86' }[k]}"><div class="quem"><img src="${HER[k]}" alt=""></div><div class="plaq">${CLASSES[k].name}</div></button>`).join('')}
<div class="info" style="left:120px;top:832px;width:400px"><b>${h.name}</b>${h.pitch}</div><div class="info" style="left:560px;top:832px;width:430px"><b>${P.name}</b>${marca(P.text)}</div><div class="info" style="left:1030px;top:832px;width:430px"><b>${h.power.name}</b>${marca(h.power.text)}</div>
<button class="btn" data-a="escolhido" style="left:1520px;top:844px;width:280px">${t('Contratar')}</button><button class="btn sec men" data-a="menu" style="left:1520px;top:946px;width:280px">${t('Voltar')}</button>`; },
  // Depois da classe: os três baralhos dela. Clicar em um lista as cartas; o trancado mostra, mas não deixa começar.
  baralhos: () => { const l = deckOf(cls, baralho), q = {}; l.forEach(x => { q[x] = (q[x] || 0) + 1; }); const ids = Object.keys(q).sort((x, y) => CARDS[x].cost - CARDS[y].cost || CARDS[x].name.localeCompare(CARDS[y].name)), nao = trancado(baralho);
    return `${fundo('guilda')}<h1 style="left:0;right:0;top:32px;text-align:center">${t('Qual baralho?')}</h1><div class="chao" style="left:40px;top:990px;width:380px;height:56px"></div><img class="heroi" src="${HER[cls]}" alt="${CLASSES[cls].name}" style="left:230px;top:520px;height:510px;translate:-50% 0">${escolhaPoder(cls, poder)}
${baralhosDe(cls).map((k, i) => { const D = doBaralho(k), preso = trancado(k); return `<button class="deck ${k === baralho ? 'sim' : ''} ${preso ? 'preso' : ''}" data-a="deck" data-v="${k}" aria-pressed="${k === baralho}" style="left:${490 + i * 462}px"><i class="capa">${quadro(deckOf(cls, k)[0])}${preso ? us('cadeado') : ''}</i><b style="--l:${D.name.length}">${D.name}</b><small>${plano(cls, k)[0]}</small><span>${preso ? (k === 'terceiro' ? t('Vença a rodada {0} para liberar.', LAST_ROUND) : t('Vença o {0} para liberar.', ENEMIES[UNLOCK_ENEMY].name)) : plano(cls, k)[1]}</span></button>`; }).join('')}
<div class="lista ${nao ? 'presa' : ''}">${ids.map(id => mini(id, .68, '', q[id])).join('')}</div>
<button class="btn sec men" data-a="nova" data-v="${cls}" style="left:1090px;top:984px;translate:-100% 0">${t('Voltar')}</button><button class="btn" data-a="contrata" ${nao || !poderSolto(cls, poder) ? 'disabled' : ''} style="left:1130px;top:968px">${nao ? t('Trancado') : poderSolto(cls, poder) ? t('Começar') : t('Poder trancado')}</button>${seletor(cls, nivel)}${TESTE && nao ? '<button class="btn sec men" data-a="destranca" style="left:480px;top:984px;white-space:nowrap">Liberar (teste)</button>' : ''}`; },
  missao: () => { const id = enemyOf(run), E = ENEMIES[id], c = CH[id], novo = id === 'ratos', dois = !!c[4], K = contrato(run); return `${fundo(c[3])}<div class="veu"></div>${passos()}<div class="pedido ${novo && promovidaDe(run) ? 'sobe' : ''}">${carimbo(K.nota)}<h1>${TITULOS[id]}</h1><div class="car">${E.mission}</div>${K.moedas ? `<span class="paga">${moeda(K.moedas)}</span>` : ''}${[0, 4, 8].filter(k => c[k]).map(k => `<div class="hab ${c[8] ? 'par tres' : dois ? 'par' : ''}"><div class="obj">${quadro(c[k])}</div><div><b>${c[k + 1]}</b>${c[k + 2]}</div></div>`).join('')}<div class="acoes ${run.caracteristicas.length ? 'tres' : ''}"><button class="btn" data-a="luta">${t('Aceitar missão')}</button><button class="btn sec men" data-a="baralho">${t('Ver baralho')}</button>${run.caracteristicas.length ? `<button class="btn sec men" data-a="regrasdarun">${t('Características')}</button>` : ''}</div></div>
${novo ? `<div class="chao" style="left:120px;top:950px;width:700px;height:90px"></div><img class="chefao" src="${RATOS}" alt="${E.name}" style="left:125px;top:85px;height:925px">` : `<div class="caixa" style="${promovidaDe(run) ? 'left:185px;top:178px;width:500px;height:500px' : 'left:130px;top:215px;width:610px;height:610px'};transform:rotate(-4deg)">${quadro('heroi_' + id)}</div>`}<div class="nomec" style="top:${novo ? 905 : promovidaDe(run) ? 640 : 800}px"><i>${us('cera')}<span class="num">${vidaDoChefe(id, run.caracteristicas)}</span></i>${E.name}</div>${etiquetas(id, novo)}`; },
  // Quadro de Missões: dois chefes, um serviço.
  quadro: () => `${fundo('guilda')}${passos()}<h1 style="left:100px;top:52px">${t('Quadro de Missões')}</h1>${telaQuadro(quadroDe(run), { titulo: id => TITULOS[id], vida: id => vidaDoChefe(id, run.caracteristicas), partes: id => [0, 4].filter(k => CH[id][k]).map(k => [CH[id][k], CH[id][k + 1], CH[id][k + 2]]) })}<button class="btn sec men" data-a="baralho" style="left:960px;top:996px;translate:-50% 0">${t('Ver baralho')}</button>`,
  dia: () => `${fundo('guilda')}${telaDia(hoje(), loadRun(true))}`,
  vitoria: () => { const s = run.stats.at(-1); return desfecho(t('Missão cumprida!'), t('{0} aceitou os termos. A guilda já descontou a parte dela.', ENEMIES[s.enemyId].name) + (s.moedas ? ' ' + t('{0} {0|moeda|moedas} na bolsa.', s.moedas) : ''), t('Receber pagamento'), 'segue') + (liberou ? `<div class="liberou"><b>${t('Baralho liberado: {0}', CLASSES[run.cls].novo.name)}</b><span>${t('Cartas de {0} já podem aparecer nos pagamentos.', CLASSES[run.cls].archetypes[CLASSES[run.cls].novo.arch])}</span></div>` : ''); },
  derrota: () => desfecho(t('Missão fracassada'), t('Contrato rescindido. O próximo da fila já foi chamado.'), t('Voltar ao balcão'), 'menu', 180) + novidades(run) + doMes(run),
  // Conclusão da run: resumo do baralho, dos turnos e das passivas, com as dez lutas embaixo.
  final: () => `${fundo('guilda')}<div class="chao" style="left:270px;top:920px;width:520px;height:80px"></div>${quem()}<div class="nomefim">${CLASSES[run.cls].name}${tituloEmUso()}</div>${QUITADO}${doMes(run)}${novidades(run).replace('class="novas"', 'class="novas alto"')}<h1 style="left:960px;top:70px;width:900px;font-size:92px">${t('Dívida quitada!')}</h1><p style="left:964px;top:186px;width:820px">${t('Dez serviços cumpridos. A guilda carimbou o contrato e está procurando outra dívida para você.')}</p>
${liberou3 ? `<div class="liberou fim"><b>${t('Baralho liberado: {0}', CLASSES[run.cls].terceiro.name)}</b><span>${t('As cartas dele já podem aparecer nas próximas runs.')}</span></div>` : ''}<div class="resumo">${run.passives.map(k => `<i data-ps="${k}" tabindex="0" role="img" aria-label="${PASSIVES[k].name}">${quadro('p_' + k)}</i>`).join('')}</div>${lutas()}<button class="btn" data-a="menu" style="left:960px;top:900px">${t('Voltar ao balcão')}</button><button class="btn sec" data-a="baralho" style="left:1310px;top:900px">${t('Ver baralho')}</button>${run.dia ? `<button class="btn sec" data-a="copiadia" style="left:1570px;top:900px;white-space:nowrap">${t('Copiar resultado')}</button>` : ''}${run.debug ? '<button class="btn sec" data-a="denovo" style="left:1590px;top:900px">De novo</button>' : ''}`,
  pacotes: () => `${fundo('guilda')}<h1 style="left:0;right:0;top:60px;text-align:center">${t('Escolha seu pagamento')}</h1>${run.offer.map((p, i) => `<div class="pac" style="left:${70 + i * 610}px"><div class="env"></div><div class="leq">${p.cards.map((id, j) => { const onde = `left:${j * 178 + 12}px;top:${j === 1 ? 112 : 134}px;transform:rotate(${(j - 1) * 4}deg)`; return p.fechado ? `<div class="mc lacrada" style="${onde}"><div class="carta guilda">${costas() || `<div class="costas">${us('cadeado')}</div>`}</div></div>` : mini(id, .6, `data-j="${j}"`).replace('style="', `style="${onde};`); }).join('')}</div>${p.freela ? `<div class="freela">${t('Freela: {0}', CLASSES[p.freela].name)}</div>` : ''}<div class="plaq">${CLASSES[p.freela || run.cls].archetypes[p.arch]}</div><button class="btn" data-a="leva" data-v="${i}">${t('Levar este')}</button></div>`).join('')}<button class="btn sec men" data-a="recusa" style="left:960px;top:930px;translate:-50% 0;white-space:nowrap">${t('Recusar e ganhar {0} {0|moeda|moedas}', MOEDA_RECUSA)}</button><button class="btn sec men" data-a="baralho" style="left:80px;top:930px">${t('Ver baralho')}</button>`,
  passiva: () => `${fundo('guilda')}<h1 style="left:0;right:0;top:60px;text-align:center">${run.offer.some(k => PASSIVES[k].boss) ? t('O prêmio do boss') : t('Escolha uma passiva')}</h1><p style="left:0;right:0;top:142px;text-align:center">${run.offer.some(k => PASSIVES[k].boss) ? t('Escolha uma. Vale até o fim da run.') : t('Vale até o fim da run.')}</p>${run.offer.map((k, i) => `<button class="rel ${PASSIVES[k].boss ? 'boss' : ''}" data-a="pass" data-v="${i}" style="left:${745 + (i - (run.offer.length - 1) / 2) * 540}px"><div class="obj">${quadro('p_' + k)}</div><b>${PASSIVES[k].name}</b><span>${marca(PASSIVES[k].text)}</span></button>`).join('')}<div class="minhas"><b>${t('Você já tem')}</b>${[CLASSES[run.cls].passive, ...run.passives].map(k => `<span class="tem" tabindex="0" data-ps="${k}"><i class="obj">${quadro('p_' + k)}</i>${PASSIVES[k].name}</span>`).join('')}</div><button class="btn sec men" data-a="baralho" style="left:960px;top:996px;translate:-50% 0">${t('Ver baralho')}</button>`,
  loja: () => { const { bought: l, options } = run.offer, n = run.moedas;
    return `${fundo('guilda')}<h1 style="left:70px;top:50px">${t('Loja da guilda')}</h1><div class="bolsa" aria-label="${t('{0} {0|moeda|moedas} na bolsa.', n)}">${moeda(n)}<span>${n ? run.round < 9 ? t('O que sobrar fica na bolsa.') : t('É a última loja da run.') : t('A bolsa está vazia.')}</span></div>
<div class="prateleira ${options.length > 3 ? 'quatro' : ''}">${options.map(id => { const o = SHOP[id], nao = whyNotShop(run, id); return `<button class="prod ${nao === t('Esgotado') ? 'foi' : ''}" data-a="prod" data-v="${id}" ${nao ? 'disabled' : ''}><div class="viu">${quadro('loja_' + id)}</div><b>${o.name}</b><span>${o.text}</span><em aria-label="${t('{0} {0|moeda|moedas}', o.cost)}">${nao && nao !== t('Esgotado') ? nao : moeda(o.cost)}</em>${nao === t('Esgotado') ? `<u>${t('Esgotado')}</u>` : ''}</button>`; }).join('')}</div>
<div class="balcao"></div><div class="vende"><img src="${ATENDENTE}" alt="${t('Atendente da guilda')}" draggable="false"></div><div class="fala">${falaLoja || FALAS.oi}</div><div class="sacola">${l.map(id => mini(id, .42)).join('')}</div>
<button class="btn" data-a="sai" style="left:645px;top:950px;translate:-50% 0;white-space:nowrap">${t('Seguir viagem')}</button><button class="btn sec men rola" data-a="rola" ${podeRolar(run) ? '' : 'disabled'} style="left:1050px;top:960px;translate:-50% 0;white-space:nowrap" aria-label="${t('Rolar a loja')}: ${t('{0} {0|moeda|moedas}', SHOP_ROLL)}">${t('Rolar a loja')} ${moeda(SHOP_ROLL)}</button><button class="btn sec men" data-a="baralho" style="left:80px;top:960px">${t('Ver baralho')}</button>${run.debug ? '<div class="barra-teste"><button class="btn sec men" data-a="outraLoja">Repor a loja</button><button class="btn sec men" data-a="testaLoja">Mudar o teste</button><button class="btn sec men" data-a="vePassivas">Ver o que mudou</button></div>' : ''}`; },
  especial: () => `${fundo('guilda')}<h1 style="left:0;right:0;top:60px;text-align:center">${t('Escolha uma carta especial')}</h1><div class="especiais">${run.offer.map((id, i) => `<div>${mini(id, 1.2, `data-a="especial" data-v="${i}"`)}</div>`).join('')}</div><button class="btn sec men" data-a="baralho" style="left:960px;top:950px;translate:-50% 0">${t('Ver baralho')}</button>`,
};
// Frases da atendente, por opção usada.
const FALAS = { oi: t('Bem-vindo à loja da Guilda. Tudo tem preço, menos a minha paciência.'), escuro: t('Não tem devolução. Está na placa. Atrás da placa.'), remover: t('Deixa comigo. Essa carta nunca existiu.'), marmita: t('Come tudo. O último herói deixou a salada, e deu no que deu.'), vitrine: t('Boa escolha! Digo isso para todo mundo, mas hoje é verdade.'), xerox: t('Saiu quentinha. Qual era a original mesmo?'), passiva: t('Troca feita. Assina aqui, aqui e no rodapé.'), rola: t('Embaralhei a prateleira. A moeda era pelo esforço.'), especial: t('Você não comprou isso aqui. E eu estava no almoço.') };
let falaLoja = '';
// Aplica a opção, repinta a loja e mostra a carta que entrou.
function usaLoja(id, escolha) {
  const nova = useShop(run, id, escolha); if (run.marcas) run.marcas.gastou = true; salva(); fechaCartas(); falaLoja = FALAS[id]; som(id === 'remover' ? 'gaveta' : 'compra'); repinta('loja'); pulo(T_.querySelector('.vende img'));
  if (nova) an(T_.querySelector('.sacola .mc:last-child'), [{ transform: 'translate(-700px,-420px) rotateY(180deg) scale(2.2)' }, { transform: 'translate(-700px,-420px) rotateY(0) scale(2.4)', offset: .4 }, { transform: 'translate(-700px,-420px) scale(2.4)', offset: .75 }, { transform: 'none' }], { duration: 1500, easing: SAI });
}
const fichas3 = (ids, a) => `<div class="escolhas">${ids.map((k, i) => `<button class="esc" data-a="${a}" data-v="${i}"><div class="obj">${quadro('p_' + k)}</div><b>${PASSIVES[k].name}</b><span>${marca(PASSIVES[k].text)}</span></button>`).join('')}</div>`;
const T_ = $('#tela');
const foca = (a, v) => $(`#cartas [data-a=${a}][data-v="${v}"]`)?.focus({ preventScroll: true }); // devolve o foco ao botão depois de redesenhar a janela
// Só recarrega com o menu na tela e nenhuma janela aberta por cima. A run e a luta já estão salvas.
const noMenu = () => !T_.hidden && !!T_.querySelector('.logo') && !$('#cartas').classList.contains('on'), confereVersao = () => { if (noMenu()) atualiza(noMenu); };
function pinta(n) {
  const luta = n === 'luta'; if (!luta) demo = false; tiraBalao(); T_.hidden = luta; st.classList.toggle('fora', !luta); $('#abrehist').hidden = !luta; if (!luta) abreDiario(false); $('#sair').hidden = !['luta', 'missao', 'quadro', 'pacotes', 'passiva', 'especial', 'loja'].includes(n); [...st.children].forEach(e => { if (!['tela', 'insp', 'cartas', 'pasta', 'sair', 'ajustes'].includes(e.id)) e.inert = !luta; }); const ganhou = n === 'vitoria' || n === 'final'; if (luta) { musica(musicaDaLuta()); return comeca(); } adianto++; musica(n === 'loja' ? 'musica_loja' : TELAS_ESCOLHA.has(n) ? 'musica_escolhas' : 'musica', ganhou || n === 'derrota' ? 3 : 0); ger++; T_.innerHTML = `<div class="pal">${TELA[n]()}${medidor(n)}</div>`;
  const P = (q, k, o) => T_.querySelectorAll(q).forEach((e, i) => e.animate(k, { fill: 'backwards', duration: seco() ? 1 : 520, delay: seco() ? 0 : i * 130 + (o || 150), easing: 'cubic-bezier(.34,1.4,.64,1)' }));
  if (n === 'missao' || n === 'quadro') confereAgora(run); if (n === 'missao') adianta(); if (n === 'menu') { confereVersao(); sincroniza(); }
  const S = { vitoria: 'vitoria', final: 'vitoria', derrota: 'lampada', pacotes: 'maquina', passiva: 'maquina', especial: 'maquina', loja: 'sineta', quadro: 'papel' }[n]; if (S) setTimeout(som, 350, S);
  if (n === 'pacotes') P('.pac', [{ transform: 'translateY(-900px) rotate(5deg)' }, { transform: 'none' }], 250); if (n === 'passiva') P('.rel', [{ transform: 'translateY(-900px)' }, { transform: 'none' }], 250);
  if (n === 'loja') { P('.prod', [{ transform: 'translateY(-900px) rotate(4deg)' }, { transform: 'none' }], 250); P('.vende', [{ transform: 'translateY(600px)' }, { transform: 'none' }], 500); P('.fala', [{ transform: 'scale(0)' }, { transform: 'none' }], 950); }
  if (n === 'especial') P('.especiais .mc', [{ transform: 'translateY(-900px) rotate(5deg)' }, { transform: 'none' }], 250);
  if (n === 'quadro') P('.cartaz', [{ transform: 'translateY(-1000px) rotate(9deg)' }, { transform: 'rotate(var(--g))' }], 250);
  if (n === 'missao' || n === 'quadro') { if (!seco()) { const o = { duration: 1900, delay: 250, easing: 'cubic-bezier(.3,.1,.25,1)', fill: 'backwards' }, D = run.round === 1 ? 800 : PASSO; T_.querySelector('.fichas').animate([{ transform: `translateX(${-D}px)` }, { transform: 'none' }], o); for (const q of ['.lona', '.lona2']) T_.querySelector(q).animate([{ strokeDashoffset: D }, { strokeDashoffset: 0 }], o); T_.querySelectorAll('.roda').forEach(x => x.animate([{ transform: `rotate(${-D * 3.8}deg)` }, { transform: 'none' }], o)); } P('.pedido', [{ transform: 'scale(1.5) rotate(8deg)', opacity: 0 }, { transform: 'rotate(-1.2deg)', opacity: 1 }], 200); P('.chefao', [{ transform: 'translateX(-700px) rotate(-8deg)' }, { transform: 'none' }], 420); P('.caixa', [{ transform: 'translateX(-700px) rotate(-14deg)' }, { transform: 'rotate(-4deg)' }], 420); P('.nomec', [{ transform: 'translateX(-50%) scale(0) rotate(-14deg)' }, { transform: 'translateX(-50%) rotate(-2deg)' }], 820); }
  if (n === 'final') P('.quitado', [{ transform: 'rotate(-14deg) scale(3)', opacity: 0 }, { transform: 'rotate(-14deg)', opacity: 1 }], 900);
  if (['vitoria', 'derrota', 'final'].includes(n)) P('h1', [{ transform: 'scale(2.6) rotate(14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 250); if (n === 'menu') P('.logo', [{ transform: 'scale(1.7) rotate(9deg)', opacity: 0 }, { transform: 'rotate(-3deg)', opacity: 1 }], 60);
}
// Medidor da bolsa: as moedas da run, em toda tela entre as lutas. A loja já mostra a bolsa dela.
const medidor = n => (['missao', 'quadro', 'pacotes', 'passiva', 'especial', 'vitoria'].includes(n) ? `<div class="medidor" role="img" aria-label="${t('{0} {0|moeda|moedas} na bolsa.', run.moedas)}"><i class="moeda"></i><b class="num">${run.moedas}</b></div>` : '');
const repinta = n => { T_.innerHTML = `<div class="pal">${TELA[n]()}${medidor(n)}</div>`; };
let indo = false;
// ---------- conta ----------
const janela = () => $('#cartas').classList.contains('on'), naConta = () => janela() && !!$('#cartas .janela-conta');
const mostraConta = () => { const f = document.activeElement, q = f?.name ? `[name="${f.name}"]` : f?.dataset.a ? `[data-a="${f.dataset.a}"]` : '', tem = [...document.querySelectorAll('#cartas input')].map(i => [i.name, i.value]);
  abre(...telaConta()); for (const [n, v] of tem) { const i = $(`#cartas [name="${n}"]`); if (i) i.value = v; } if (q) $('#cartas ' + q)?.focus({ preventScroll: true }); }; // redesenha sem perder o que foi digitado
const noBalcao = () => !indo && !T_.hidden && !!T_.querySelector('.logo');
async function vai(n) { if (indo) return; indo = true; som('pasta'); $('#tip').style.opacity = 0; const p = $('#pasta'), [a, c] = p.children, d = { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }; p.style.display = 'block'; an(a, [{ transform: 'translateY(-101%) rotate(-2deg)' }, { transform: 'none' }], d); await an(c, [{ transform: 'translateY(101%) rotate(-2deg)' }, { transform: 'none' }], d); pinta(n); await esp(90); an(a, [{ transform: 'none' }, { transform: 'translateY(-101%) rotate(2deg)' }], d); await an(c, [{ transform: 'none' }, { transform: 'translateY(101%) rotate(2deg)' }], d); p.style.display = 'none'; p.getAnimations({ subtree: true }).forEach(x => x.cancel()); indo = false; }
const segue = () => vai({ missao: 'missao', quadro: 'quadro', pacote: 'pacotes', passiva: 'passiva', especial: 'especial', loja: 'loja', vitoria: 'final' }[run.stage]);
const fechaCartas = () => { $('#cartas').className = ''; $('#tip').style.opacity = 0; };
function abre(tit, sub, corpo, bt = t('Fechar')) { const c = $('#cartas'); c.innerHTML = `<div class="cx"><h2>${tit}</h2><p>${sub}</p>${corpo}<button class="btn sec" data-a="fecha">${bt}</button></div>`; c.className = 'on'; c.scrollTop = 0; c.querySelector('.cx>.btn:last-child').focus({ preventScroll: true }); }
function grade(deck, rem, acao = 'tira') { const q = {}; deck.forEach(x => { q[x] = (q[x] || 0) + 1; }); const ids = Object.keys(q).sort((x, y) => CARDS[x].cost - CARDS[y].cost || CARDS[x].name.localeCompare(CARDS[y].name)), s = ids.length > 14 ? .48 : ids.length > 7 ? .6 : .66; return `<div class="grade" ${s === .6 ? 'style="padding:0 90px"' : ''}>${ids.map(id => mini(id, s, rem ? `data-a="${acao}" data-v="${id}"` : '', q[id])).join('')}</div>`; }
// ---------- compêndio ----------
// Fichas que um chefe põe na mesa, por carta ou passiva.
const invocadas = id => ({ ratos: ['rato_ficha', 'ratazana_real'], slime: ['gosma_ficha', 'gosmicula'], goblins: ['caixa', 'goblin_ficha'], bruxa: ['lama', 'sapo_ficha'], mimico: ['bau_ficha', 'espada_ficha'], disco: ['homenzinho_ficha'], silverpawn: ['fa_ficha'], medusa: ['atena'], flautista: ['rato_fa', 'ratinho', 'tartaruguinha'], semcabeca: ['cavalinho', 'aldeao_furioso'], paladino: ['estatua_feia'], lince: ['espada_madeira', 'espada_montanha'], cobra: ['barril', 'guarda_plantao', 'reforco', 'soldado48'], contrario: ['valdir'], blabla: ['missao_prin'], rodolf: ['irmao2', 'irmao3', 'recruta_orc', 'presas'] }[id] || []).filter(c => CARDS[c] && !ENEMIES[id].deck[c]);
// Aliadas por classe e arquétipo. As inimigas só aparecem com DEBUG ligado.
const livro = { parte: 'cartas', pas: 'cacador', aba: 'cacador', sub: 0, ini: 0 };
const COMO = `<div class="regras"><div><b>${t('Vencer')}</b>${t('Zere a vida do chefe antes que ele zere a sua.')}</div><div><b>${t('Mesa vazia')}</b>${t('O herói só pode ser atacado se não houver criaturas do lado dele. Ímpeto e magias ignoram isso.')}</div><div><b>${t('Mana')}</b>${t('Sobe 1 por turno, até 7. O que sobra não passa para o próximo turno.')}</div><div><b>${t('Criaturas')}</b>${t('Cada lado tem três colunas. Uma criatura espera um turno para atacar.')}</div><div><b>${t('Jogar e atacar')}</b>${t('Arraste, ou clique na carta ou criatura e depois no alvo. Com a arma, clique no seu retrato. Esc cancela.')}</div><div><b>${t('Teclado')}</b>${t('1 a 7 escolhem a carta da mão. E encerra o turno, M liga ou desliga o som, H abre o histórico e Esc abre a saída.')}</div><div><b>${t('Ver de perto')}</b>${t('Clique com o botão direito em qualquer carta. No celular, segure o dedo nela. Pare o mouse ou toque em um termo em negrito para ler o que ele faz.')}</div><div><b>${t('Fim do baralho')}</b>${t('As cartas do descarte voltam embaralhadas para o baralho, dos dois lados. As que têm Do Além ficam lá.')}</div><div><b>${t('Encerrar turno')}</b>${t('Toque a sineta ou aperte E.')}</div><div><b>${t('Contratos')}</b>${t('A letra, de F a SSS, é a classe do contrato da sua run. Missões mais difíceis pagam moedas a mais, e elas ficam na bolsa até você gastar.')}</div></div>`;
const PARTES = { cartas: t('Cartas'), classes: t('Classes'), passivas: t('Passivas'), palavras: t('Palavras-chave'), chefes: t('Chefes'), jogar: t('Como jogar') };
const semFicha = l => l.sort((x, y) => !!CARDS[x].descoberta - !!CARDS[y].descoberta || !!CARDS[x].token - !!CARDS[y].token || CARDS[x].cost - CARDS[y].cost || CARDS[x].name.localeCompare(CARDS[y].name));
function gruposDe(aba) {
  if (aba === 'inimigas') return Array.from({ length: LAST_ROUND }, (_, i) => [t('Rodada {0}', i + 1), Object.keys(ENEMIES).filter(id => ENEMIES[id].round === i + 1)]);
  const todas = Object.keys(CARDS);
  if (aba === 'neutras') return [[t('Neutras'), semFicha(todas.filter(id => CARDS[id].arch === 'neutra' || id === 'formulario'))]];
  const C = CLASSES[aba], fichas = FICHAS[aba], x = { novas: TESTE || liberado(aba), terceiras: TESTE || tem3(aba) }, solto = id => liberada(x, CARDS[id]); // cada baralho e o tipo dele só aparecem depois de liberados
  return [[t('Iniciais'), semFicha([...new Set(C.deck)])], ...['novo', 'terceiro'].filter(k => C[k] && x[k === 'novo' ? 'novas' : 'terceiras']).map(k => [C[k].name, semFicha([...new Set(C[k].deck)])]), ...Object.entries(C.archetypes).filter(([k]) => tipoLiberado(x, C, k)).map(([k, n]) => [n, semFicha(todas.filter(id => CARDS[id].arch === k && !C.deck.includes(id) && !CARDS[id].inicial && !CARDS[id].token && solto(id)))]), ...[[t('Especiais ★'), semFicha(todas.filter(id => CARDS[id].special === aba && solto(id)))]].filter(([, l]) => l.length), [t('Fichas'), fichas.filter(id => solto(id) && (x.novas || !CARDS[id].novo))]];
}
let sai = 0; // passiva que volta para a loja
const testadas = k => { const C = CLASSES[k]; return [...new Set([...(C.terceiro?.deck ?? C.deck), ...Object.keys(CARDS).filter(id => CARDS[id].terceiro && dono(id) === k), ...(C.novo?.deck ?? []), ...Object.keys(CARDS).filter(id => CARDS[id].novo && C.archetypes[CARDS[id].arch]), ...Object.keys(CARDS).filter(id => CARDS[id].special === k && !CARDS[id].token), ...Object.keys(CARDS).filter(id => [k, 'neutra'].includes(CARDS[id].descoberta)), ...(k === 'shinobi' ? ['espada_longa'] : k === 'eghoul' ? Object.keys(CARDS).filter(id => CARDS[id].arch in C.archetypes) : [])])]; };
const POR_PAG = 18; // Testar cartas novas: duas fileiras de nove
const escolhidas = () => teste.mao.length ? `<b>Na mão (${teste.mao.length} de 6):</b>${teste.mao.map(k => `<button class="btn men sec" data-a="cpeg" data-v="${k}" aria-label="Tirar ${CARDS[k].name}">${CARDS[k].name} ✕</button>`).join('')}` : '<b>Nenhuma carta escolhida</b>';
const teste = { pag: 0, mao: [], ultimo: 'dvai', cls: 'cacador', bar: 'base', ini: 'silverpawn', half: false, loja: 5, ops: [], cheio: false };
const outroBar = () => { const l = baralhosDe(teste.cls); teste.bar = l[(l.indexOf(teste.bar) + 1) % l.length]; }, opTeste = () => ({ baralho: teste.bar, novas: teste.bar !== 'base' || liberado(teste.cls), terceiras: teste.bar === 'terceiro' || tem3(teste.cls) }), todos3 = () => Object.keys(CLASSES).every(k => liberado(k) && tem3(k));
const rodaLoja = () => { debugShop(run, teste.ops, teste.cheio ? 7 : undefined); falaLoja = ''; };
const botao = (a, v, x, on) => `<button class="btn men ${on ? '' : 'sec'}" data-a="${a}" data-v="${v}" aria-pressed="${on}">${x}</button>`;
preparaNotas({ mini, quadro, dono, invocadas, botao });
const ACT = {
  jogar() { noJogar = true; ACT.trocamenu('nova'); }, voltamenu() { noJogar = false; ACT.trocamenu('jogar'); },
  trocamenu(foco) { T_.querySelector('.pend').outerHTML = botoesMenu(salvaRun()); T_.querySelector(`.pend [data-a=${foco}]`).focus({ preventScroll: true }); T_.querySelectorAll('.pend .btn').forEach((e, i) => an(e, [{ transform: 'translateX(-40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200 + i * 60, easing: QUICA })); },
  // Convite para quem nunca jogou. Fechar com Esc não responde: ele volta na próxima vez.
  convite() { abre(t('Primeiro dia na Guilda?'), t('Uma luta curta mostra como o jogo funciona. Você assiste, e depois segue a run com o Caçador a partir do segundo chefe.'), `<button class="btn" data-a="tutorial" style="position:static;margin:34px 24px 0 0">${t('Fazer o tutorial')}</button>`, t('Já sei jogar')); const B = $('#cartas .cx>.btn:last-child'); B.dataset.a = 'semtutorial'; $('#cartas [data-a=tutorial]').focus({ preventScroll: true }); },
  testaTutorial() { teste.ultimo = 'testaTutorial'; run = runTutorial(Math.floor(Math.random() * 2 ** 31)); run.marcas = {}; run.debug = {}; vai('luta'); }, // com #teste, para quem já jogou: não mexe na run salva
  semtutorial() { vistoTutorial(); ACT.nova(); },
  tutorial() { vistoTutorial(); fechaCartas(); run = runTutorial(Math.floor(Math.random() * 2 ** 31), { novas: liberado('cacador'), terceiras: tem3('cacador'), descobertas: Object.keys(ficha.achados).filter(k => CARDS[k]) }); run.marcas = {}; run.evita = passivasVistas('cacador'); salva(); vai('luta'); },
  nova(v) { if (!v && novato()) return ACT.convite(); fechaCartas(); cls = v || 'cacador'; baralho = 'base'; vai('heroi'); }, escolhido() { baralho = 'base'; poder = null; nivel = 0; vai('baralhos'); }, deck(v) { baralho = v; repinta('baralhos'); T_.querySelector('.deck.sim').focus({ preventScroll: true }); T_.querySelectorAll('.lista .mc').forEach((e, i) => an(e, [{ transform: 'translateY(60px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 + i * 40, easing: QUICA })); }, continua() { run = salvaRun(); carregaLuta(run) ? vai('luta') : segue(); }, menu() { noJogar = false; vai('menu'); }, ver(v) { cls = v; T_.innerHTML = `<div class="pal">${TELA.heroi()}</div>`; T_.querySelector('.nicho.sim').focus({ preventScroll: true }); },
  contrata(v) { if (trancado(baralho) || !poderSolto(cls, poder)) return; const velha = !v && salvaRun(); if (velha) return abre(t('Começar uma nova run?'), t('Sua run de {0}, na rodada {1}, será apagada.', CLASSES[velha.cls].name, velha.round), `<button class="btn" data-a="contrata" data-v="sim" style="position:static;margin:34px 24px 0 0">${t('Apagar e começar')}</button>`, t('Voltar')); fechaCartas(); const primeira = !jaJogou(); run = newRun(Math.floor(Math.random() * 2 ** 31), cls, { baralho, novas: liberado(cls), terceiras: tem3(cls), poder, nivel, descobertas: Object.keys(ficha.achados).filter(k => CARDS[k]) }); run.marcas = {}; if (primeira) run.enemies[0] = 'ratos'; run.evita = passivasVistas(cls); salva(); segue(); },
  larga() { ger++; busy = true; sel = null; fechaCartas(); noJogar = false; vai('menu'); }, luta: () => vai('luta'), segue, leva(i) { takePack(run, +i); salva(); segue(); }, recusa() { refusePack(run); salva(); segue(); },
  // Quadro, Serviço do Dia, Ficha da Guilda e ajustes
  aceita(i) { chooseMission(run, +i); salva(); vai('luta'); }, regrasdarun() { const [tit] = telaClasses(run.cls); abre(tit, run.dia ? t('As regras do serviço de hoje.') : t('Contrato de classe {0}.', CLASSES_CONTRATO[run.nivel]), listaCaracteristicas(run.caracteristicas)); },
  poder(v) { poder = v || null; repinta('baralhos'); T_.querySelector('.pw.sim').focus({ preventScroll: true }); }, nivel(v) { nivel += +v; repinta('baralhos'); (T_.querySelector(`.seta[data-v="${v}"]:not(:disabled)`) || T_.querySelector('.contrato .diz')).focus({ preventScroll: true }); }, classes() { abre(...telaClasses(cls)); },
  dia() { fechaCartas(); vai('dia'); }, vebaralhodia() { const s = servicoDoDia(hoje()); abre(t('Cartas iniciais de hoje'), t('{0}. Hoje, todo mundo começa com estas {1}.', CLASSES[s.cls].name, s.deck.length), `<div class="grade dodia">${s.deck.map(id => mini(id, .62)).join('')}</div>`); }, comecadia() { run = runDoDia(hoje()); salva(); segue(); }, continuadia() { run = loadRun(true); carregaLuta(run) ? vai('luta') : segue(); },
  async copiadia() { const txt = textoDoDia(hoje(), run?.dia && ['vitoria', 'derrota'].includes(run.stage) && !T_.querySelector('.folhadia') ? run : null), B = T_.querySelector('[data-a=copiadia]'); let foi = false; try { await navigator.clipboard.writeText(txt); foi = true; } catch { const A = document.createElement('textarea'); A.value = txt; document.body.append(A); A.select(); try { foi = document.execCommand('copy'); } catch { /* sem cópia */ } A.remove(); } B.textContent = foi ? t('Copiado!') : t('Não deu. Copie o texto acima.'); },
  guilda: () => ACT.gaba('ficha'), gaba(v) { if (v === 'conquistas') ACT.conquistas(); else { trocaAbaFicha(v === 'ficha' ? 'resumo' : v); ACT.ficha(); } foca('gaba', v); },
  ficha() { abre(...telaFicha()); }, fichaaba(v) { trocaAbaFicha(v); ACT.ficha(); foca('fichaaba', v); }, poepremio(v) { if (ficha.uso[CONQUISTAS[v].premio.tipo] !== v) usaPremio(v); som(...(CONQUISTAS[v].premio.tipo === 'sineta' ? somDaSineta() : ['caneta'])); ACT.ficha(); foca('poepremio', v); }, tirapremio(t) { if (ficha.uso[t]) usaPremio(ficha.uso[t]); ACT.ficha(); foca('tirapremio', t); },
  padroes() { padroes(); ajustes(); }, qualidade(k) { mudaQualidade(k); ajustes(); foca('qualidade', k); }, idioma(k) { if (k !== idioma) { guardaIdioma(k); location.reload(); } }, mudo: () => trocaSom(), contratado(u) { fechaCartas(); faz(() => choose(b, +u)); }, marca(u) { marcaEscolha(+u); }, pronto() { const l = marcadas; fechaCartas(); faz(() => choose(b, l)); }, ninguem() { fechaCartas(); faz(() => choose(b)); },
  prod(id) {
    const m = run.offer.show[id], tres = a => `<div class="grade">${m.map((c, i) => mini(c, .8, `data-a="${a}" data-v="${i}"`)).join('')}</div>`;
    if (id === 'remover') return abre(t('Remover 1 carta'), t('Clique na carta que sai do baralho até o fim da run.'), grade(run.deck, true), t('Voltar à loja'));
    if (id === 'xerox') return abre(t('Copiar 1 carta'), t('Clique na carta que você quer em dobro.'), grade(run.deck.filter(c => !CARDS[c].special), true, 'copia'), t('Voltar à loja'));
    if (id === 'vitrine') return abre(t('Vitrine'), t('Clique na carta que você quer levar.'), tres('vitrine'), t('Voltar à loja'));
    if (id === 'especial') return abre(t('Debaixo do balcão'), t('Clique na carta especial que você quer levar.'), tres('balcao'), t('Voltar à loja'));
    if (id === 'passiva') return run.passives.length > 1 ? abre(t('Qual passiva você devolve?'), t('A troca só vale depois de escolher a nova.'), fichas3(run.passives, 'devolve'), t('Voltar à loja')) : ACT.devolve(0);
    usaLoja(id);
  },
  copia(id) { usaLoja('xerox', run.deck.indexOf(id)); }, vitrine(i) { usaLoja('vitrine', +i); }, balcao(i) { usaLoja('especial', +i); },
  devolve(i) { sai = +i; abre(t('Qual você quer no lugar?'), t('Você devolve {0}.', `<i class="dev" data-ps="${run.passives[sai]}" tabindex="0" role="button">${quadro('p_' + run.passives[sai]).replaceAll('<div', '<span').replaceAll('</div>', '</span>')}${PASSIVES[run.passives[sai]].name}</i>`), fichas3(run.offer.show.passiva, 'recebe'), t('Voltar à loja')); }, recebe(i) { usaLoja('passiva', { sai, entra: +i }); },
  testaLoja() { abre('Testar loja', 'O baralho e as passivas são sorteados como numa run até essa rodada. Não mexe na run salva.', `<div class="debug"><div>${Object.keys(CLASSES).map(k => botao('lcls', k, CLASSES[k].name, k === teste.cls)).join('')}</div><div>${Object.keys(SHOP_COINS).filter(r => r <= LAST_ROUND).map(r => botao('lrod', r, `Depois da rodada ${r}`, +r === teste.loja)).join('')}${botao('lnov', '', t('Baralho: {0}', doBaralho(teste.bar, teste.cls).name), teste.bar !== 'base')}${botao('lmoe', '', teste.cheio ? 'Moedas: 7' : `Moedas: ${SHOP_COINS[teste.loja]} (normal)`, teste.cheio)}</div><p>${teste.ops.length ? `Vão aparecer ${teste.ops.length} de 3. As outras vagas ficam vazias.` : 'Escolha até 3 opções, ou nenhuma para sortear como no jogo.'}</p><div>${Object.keys(SHOP).map(k => botao('lop', k, `${SHOP[k].name} (${SHOP[k].cost})`, teste.ops.includes(k))).join('')}</div><div><button class="btn gr" data-a="dloja">Abrir loja</button></div></div>`); },
  lcls(v) { teste.cls = v; if (!baralhosDe(v).includes(teste.bar)) teste.bar = 'base'; ACT.testaLoja(); }, lrod(v) { teste.loja = +v; ACT.testaLoja(); }, lmoe() { teste.cheio = !teste.cheio; ACT.testaLoja(); }, lop(v) { const o = teste.ops; teste.ops = o.includes(v) ? o.filter(x => x !== v) : [...o, v].slice(-3); ACT.testaLoja(); },
  dloja() { const r = teste.loja; run = debugRun(Math.floor(Math.random() * 2 ** 31), teste.cls, null, false, r, opTeste()); rodaLoja(); fechaCartas(); vai('loja'); }, outraLoja() { rodaLoja(); repinta('loja'); }, vePassivas() { abre('Baralho e passivas', `${run.deck.length} cartas · +${run.bonusHp || 0} de vida · ${run.passives.map(i => PASSIVES[i].name).join(', ') || 'nenhuma passiva'}`, grade(run.deck)); },
  sai() { falaLoja = ''; if (run.debug) return vai('menu'); leaveShop(run); salva(); segue(); },
  rola() { rollShop(run); if (run.marcas) run.marcas.gastou = true; salva(); falaLoja = FALAS.rola; som('compra'); repinta('loja'); pulo(T_.querySelector('.vende img')); },
  tira(id) { usaLoja('remover', run.deck.indexOf(id)); }, pass(i) { takePassive(run, +i); contaPassiva(run); salva(); segue(); }, especial(i) { takeSpecial(run, +i); salva(); segue(); },
  baralho() { const d = run.deck; abre(t('Seu baralho'), t('{0} cartas. Clique em uma para ver de perto.', d.length), grade(d)); }, fecha() { fechaCartas(); if (T_.hidden && b?.escolha && !busy) entrevista(); },
  debug() { const o = botao; abre('Testar luta', 'O baralho é sorteado como numa run até essa rodada. Não mexe na run salva.', `<div class="debug"><div>${Object.keys(CLASSES).map(k => o('dcls', k, CLASSES[k].name, k === teste.cls)).join('')}</div><div>${Object.keys(ENEMIES).reverse().map(k => o('dini', k, `${ENEMIES[k].round}. ${ENEMIES[k].name}`, k === teste.ini)).join('')}</div><div>${o('dnov', '', t('Baralho: {0}', doBaralho(teste.bar, teste.cls).name), teste.bar !== 'base')}${o('dmeia', '', `Chefe com metade da vida: ${teste.half ? 'sim' : 'não'}`, teste.half)}${o('dlib', '', `Baralhos novos: ${todos3() ? 'liberados' : 'trancados'}`, todos3())}</div><div><button class="btn gr" data-a="dvai">Lutar</button> <button class="btn sec" data-a="testaLoja">Testar loja</button></div></div>`); },
  dnov() { outroBar(); ACT.debug(); }, dlib() { const v = !todos3(); for (const k in CLASSES) { libera(k, v); libera3(k, v); } ACT.debug(); }, lnov() { outroBar(); ACT.testaLoja(); },
  dcls(v) { teste.cls = v; if (!baralhosDe(v).includes(teste.bar)) teste.bar = 'base'; ACT.debug(); }, dini(v) { teste.ini = v; ACT.debug(); }, dmeia() { teste.half = !teste.half; ACT.debug(); }, denovo: () => ACT[teste.ultimo](),
  destranca() { baralho === 'terceiro' ? libera3(cls) : libera(cls); repinta('baralhos'); },
  testaCartas() {
    const todas = testadas(teste.cls), n = Math.ceil(todas.length / POR_PAG), p = teste.pag = Math.min(teste.pag, n - 1);
    const seta = (d, x, nome) => `<button class="btn seta" data-a="cpag" data-v="${d}" aria-label="${nome}" ${todas[(p + d) * POR_PAG] ? '' : 'disabled'}>${x}</button>`;
    abre('Testar cartas novas', 'Escolha até 6: elas já começam na sua mão, com 7 de mana. O resto do baralho é o terceiro da classe.', `<div class="debug cartas"><div>${Object.keys(CLASSES).map(k => botao('ccls', k, CLASSES[k].name, k === teste.cls)).join('')}<b class="pagina">Página ${p + 1} de ${n}</b></div><div class="folha">${seta(-1, '‹', 'Página anterior')}<div class="provas">${todas.slice(p * POR_PAG, (p + 1) * POR_PAG).map(k => mini(k, .54, `data-a="cpeg" data-v="${k}" aria-pressed="${teste.mao.includes(k)}"`)).join('')}</div>${seta(1, '›', 'Próxima página')}</div><div class="namao">${escolhidas()}</div><div>${['slime', 'goblins', 'troll', 'silverpawn', 'medusa', 'rodolf'].map(k => botao('cini', k, ENEMIES[k].name, k === teste.ini)).join('')}<button class="btn gr" data-a="cvai">Lutar</button></div></div>`);
  },
  cpag(d) { teste.pag += +d; ACT.testaCartas(); ($(`#cartas [data-a=cpag][data-v="${d}"]:enabled`) || $('#cartas [data-a=cpag]:enabled'))?.focus({ preventScroll: true }); },
  ccls(v) { teste.cls = v; teste.pag = 0; teste.mao = []; ACT.testaCartas(); }, cini(v) { teste.ini = v; for (const e of document.querySelectorAll('#cartas [data-a=cini]')) { const on = e.dataset.v === v; e.classList.toggle('sec', !on); e.setAttribute('aria-pressed', on); } },
  cpeg(v) { const m = teste.mao; teste.mao = m.includes(v) ? m.filter(x => x !== v) : [...m, v].slice(-6); $('#cartas .namao').innerHTML = escolhidas(); for (const e of document.querySelectorAll('#cartas .provas [data-a=cpeg]')) e.setAttribute('aria-pressed', teste.mao.includes(e.dataset.v)); },
  cvai() { teste.ultimo = 'cvai'; fechaCartas(); run = debugRun(Math.floor(Math.random() * 2 ** 31), teste.cls, teste.ini, false, 0, { baralho: 'terceiro', novas: true }); if (teste.mao.length) run.debug.mao = [...teste.mao]; vai('luta'); },
  dvai() { teste.ultimo = 'dvai'; fechaCartas(); run = debugRun(Math.floor(Math.random() * 2 ** 31), teste.cls, teste.ini, teste.half, 0, opTeste()); vai('luta'); },
  livro() {
    const partes = `<div class="abas">${Object.entries(PARTES).map(([k, n]) => botao('lparte', k, n, k === livro.parte)).join('')}</div>`, P = livro.parte;
    if (P !== 'cartas') return abre(t('Compêndio'), '', `<div class="livro">${partes}${P === 'passivas' ? `<div>${GRUPOS_PASSIVA.map(([k, n]) => botao('lpas', k, n, k === livro.pas)).join('')}</div>` : ''}</div><div class="ficha">${{ classes: () => listaClasses(k => HER[k]), passivas: () => listaPassivas(livro.pas, quadro), palavras: glossario, chefes: listaChefes, jogar: () => COMO }[P]()}</div>`);
    const bt = botao, abas = [...Object.keys(CLASSES).map(k => [k, CLASSES[k].name]), ['neutras', t('Neutras')], ...(TESTE ? [['inimigas', 'Inimigas (teste)']] : [])];
    const G = gruposDe(livro.aba), [, lista] = G[livro.sub], mau = livro.aba === 'inimigas', id = mau && lista[livro.ini], E = mau && ENEMIES[id], cartas = mau ? semFicha([...Object.keys(E.deck), ...invocadas(id)]) : lista, s = cartas.length > 12 ? .46 : cartas.length > 8 ? .56 : .6;
    const sub = mau ? t('{0} de vida, {1} cartas. {2}', E.hp, Object.values(E.deck).reduce((a, n) => a + n, 0), (E.passives || (E.passive ? [E.passive] : [])).filter(p => !PASSIVES[p].secret).map(p => `<b>${PASSIVES[p].name}:</b> ${PASSIVES[p].text}`).join(' ')) : cartas.some(descobertaPresa) ? t('Cumpra a condição da carta trancada, e ela passa a poder sair nas suas próximas recompensas.') : t('Toque em uma carta para ver de perto.');
    abre(t('Compêndio'), '', `<div class="livro">${partes}<div>${abas.map(([k, n]) => bt('laba', k, n, k === livro.aba)).join('')}</div>${G.length > 1 ? `<div>${G.map(([n], i) => bt('lsub', i, n, i === livro.sub)).join('')}</div>` : ''}${mau ? `<div>${lista.map((k, i) => bt('lini', i, ENEMIES[k].name, i === livro.ini)).join('')}</div>` : ''}</div><p class="${mau ? 'miudo' : ''}">${sub}</p><div class="grade livreto">${cartas.map(c => CARDS[c].descoberta ? celaDescoberta(c, mini(c, s)) : mini(c, s, '', mau ? E.deck[c] : 0)).join('')}</div>`);
  },
  notas() { abre(...telaNotas()); }, ntaba(v) { mudaNota({ aba: v }); ACT.notas(); foca('ntaba', v); }, ntgrupo(v) { mudaNota({ grupo: v }); ACT.notas(); foca('ntgrupo', v); }, ntdia(v) { mudaNota({ nota: +v }); ACT.notas(); foca('ntdia', v); },
  lparte(v) { livro.parte = v; ACT.livro(); foca('lparte', v); }, lpas(v) { livro.pas = v; ACT.livro(); foca('lpas', v); },
  laba(v) { Object.assign(livro, { aba: v, sub: 0, ini: 0 }); ACT.livro(); foca('laba', v); }, lsub(v) { Object.assign(livro, { sub: +v, ini: 0 }); ACT.livro(); }, lini(v) { livro.ini = +v; ACT.livro(); },
  conquistas() { abre(...telaConquistas(TESTE, partesGuilda('conquistas'))); }, cqaba(v) { trocaAba(v); ACT.conquistas(); foca('cqaba', v); }, cqfalta() { soFalta(); ACT.conquistas(); foca('cqfalta', ''); }, cqtudo() { mostraTudo(); ACT.conquistas(); foca('cqtudo', ''); }, cqusa(v) { usaPremio(v); ACT.conquistas(); foca('cqusa', v); },
  sair() { fechaCartas(); if (sel) cancela(); noJogar = false; vai('menu'); },
};
for (const q of ['#tela', '#cartas']) $(q).addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (x) { if (!indo) ACT[x.dataset.a](x.dataset.v); } else { const c = e.target.closest('.mc'); if (c) insp(c.dataset.c, null, daNota(c)); } });
for (const q of ['#tela', '#cartas', '#troca']) $(q).addEventListener('contextmenu', e => { const c = e.target.closest('.mc'); if (c) { e.preventDefault(); insp(c.dataset.c, null, daNota(c)); } });
dicaObj($('#poder'), () => { const p = poderDe(b.cls, b.poder), s = V.sides.player.power; return [p.name, p.text + explica(p.text) + ' ' + (s.progress < p.req ? t('Faltam: {0} de {1} {2}.', s.progress, p.req, p.reqText) : s.cooldown ? t('Volta em {0} {0|turno|turnos}.', s.cooldown) : t('Pronto para usar.')), 490, 560]; });
dicaObj($('#deck'), () => { const p = V.sides.player; return [t('Seu baralho'), t('{0} {0|carta restante|cartas restantes}.', p.deck.length) + ' ' + t('Clique para ver a ordem.') + ' ' + t('Quando ele acabar, as cartas do descarte voltam.'), 1440, 800]; });
dicaObj($('#descarte'), () => [t('Descarte'), t('{0} {0|carta|cartas}.', V.sides.player.discard.length) + ' ' + t('Clique para ver.'), 1560, 800]); dicaObj($('#rivaldeck'), () => { const e = V.sides.enemy; return [t('Baralho do chefe'), t('{0} {0|carta|cartas} no baralho e {1} na mão.', e.deck.length, e.hand.length) + ' ' + t('Clique para ver o descarte dele.'), 470, 110]; });
// As pilhas da mesa abrem as cartas, também no turno do chefe. O baralho vem na ordem de compra; o do chefe continua escondido, e só o descarte dele aparece.
function verPilha(k) {
  if (!V || !T_.hidden || sel || V.phase === 'mulligan' || $('#cartas').className) return;
  const { player: p, enemy: e } = V.sides, L = k === 'deck' ? p.deck : [...(k === 'descarte' ? p : e).discard].reverse(), n = L.length, s = n > 24 ? .4 : n > 14 ? .46 : n > 7 ? .56 : .66; som('papel');
  const [tit, sub] = { deck: [t('Seu baralho'), t('Na ordem em que você vai comprar. A carta 1 é a próxima.')], descarte: [t('Descarte'), t('A mais recente vem primeiro.')], rivaldeck: [t('Descarte do chefe'), t('A mais recente vem primeiro. O baralho dele continua escondido.')] }[k];
  abre(tit, n ? sub : t('Nenhuma carta aqui.'), `<div class="grade pilhas">${L.map((c, i) => { const x = mini(c.id, s); return k === 'deck' ? x.replace('class="mc"', `class="mc ${i ? '' : 'proxima'}"`).replace(/<\/button>$/, `<div class="num ordem">${i + 1}</div></button>`) : x; }).join('')}</div>`);
}
for (const k of ['deck', 'descarte', 'rivaldeck']) { $('#' + k).addEventListener('click', () => verPilha(k)); $('#' + k).addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); verPilha(k); } }); }
ligaPalavras($('#tip'), perto, () => !sel);
// Passiva mostrada só pela medalha ou pelo nome (data-ps): o texto aparece ao passar o mouse, tocar, clicar ou focar.
for (const q of ['#tela', '#cartas']) {
  for (const ev of ['pointerover', 'focusin', 'click']) $(q).addEventListener(ev, e => { const el = e.target.closest('[data-ps]'); if (!el) return; const P = PASSIVES[el.dataset.ps], tip = $('#tip'); tip.classList.toggle('dapc', q === '#cartas'); tip.innerHTML = `<b>${P.name}</b>${P.text}${explica(P.text)}`; let { x, y } = perto(el, tip); const o = q === '#cartas' && $('#cartas .escolhas .esc:last-child'); if (o) { const r = o.getBoundingClientRect(), a = xy({ clientX: r.left, clientY: r.top }), c = xy({ clientX: r.right, clientY: r.bottom }); x = Math.min(1900 - tip.offsetWidth, Math.max(a.x, c.x) + 24); y = Math.min(a.y, c.y); } tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.style.opacity = 1; }); // na troca, ao lado das opções, para não cobrir nenhuma
  for (const ev of ['pointerout', 'focusout']) $(q).addEventListener(ev, e => { if (e.target.closest('[data-ps]')) $('#tip').style.opacity = 0; });
}
dicaObj($('#fumaca'), () => [nomePalavra('Fumaça'), PALAVRAS.Fumaça.texto, 40, 560]);
for (const [q, f] of [['#arma', () => V.sides.player.weapon], ['#rarma', () => V.sides.enemy.weapon]]) { const E = $(q); E.addEventListener('pointerenter', () => { const c = f(); if (c && !sel) foco(c.id); }); E.addEventListener('pointerleave', () => { if (!sel) foco(null); }); E.addEventListener('contextmenu', e => { e.preventDefault(); const c = f(); if (c) insp(c.id); }); }
if (TESTE) addEventListener('keydown', e => { if ('dlc'.includes(e.key.toLowerCase()) && !e.ctrlKey && !e.metaKey && !e.repeat && !T_.hidden && T_.querySelector('[data-a=debug]') && !$('#cartas').className) ACT[{ d: 'debug', l: 'testaLoja', c: 'testaCartas' }[e.key.toLowerCase()]](); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#insp').className) $('#insp').className = ''; else if ($('#cartas').className) { if (T_.hidden && b?.escolha && !alvoPendente() && !$('#cartas .ajustes')) return; fechaCartas(); if (T_.hidden && b?.escolha) entrevista(); } else if (!T_.hidden && noJogar && T_.querySelector('[data-a=voltamenu]')) ACT.voltamenu(); else if (sel) cancela(); else if (!H_.hidden) abreDiario(false); else if (!$('#sair').hidden && !indo) $('#sair').click(); } if (e.target.closest?.('.janela-conta')) return; if (e.key.toLowerCase() === 'e' && !e.ctrlKey && !e.metaKey && !e.repeat && T_.hidden) $('#sineta').click(); if (/^[1-7]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat) escolhe(+e.key - 1); if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey && !e.repeat && temSom) trocaSom(); if (e.key.toLowerCase() === 'h' && !e.ctrlKey && !e.metaKey && !e.repeat && T_.hidden && !$('#cartas').className && !$('#troca').className) abreDiario(H_.hidden); });
addEventListener('contextmenu', e => { e.preventDefault(); if (sel) cancela(); });
// No toque, segurar o dedo numa carta vale como o botão direito: o iPhone não manda contextmenu. Mexer o dedo ou soltar antes desiste.
{ let relogio = 0, ini = null, abriu = false;
  const para = () => { clearTimeout(relogio); relogio = 0; };
  addEventListener('pointerdown', e => {
    para(); abriu = false; if (e.pointerType !== 'touch') return;
    if (hov && !sel && !e.target.closest('#mao')) { hov = null; hovMouse = false; mao(); } // tocar fora tira a carta em foco
    if (!e.isPrimary) return; const alvo = e.target.closest('#mao .carta,.uni,.cpo,#arma,#rarma,.mc') && e.target; if (!alvo) return;
    ini = { x: e.clientX, y: e.clientY };
    relogio = setTimeout(() => { relogio = 0; if (!alvo.isConnected) return; abriu = true; alvo.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: ini.x, clientY: ini.y })); }, 420);
  }, true);
  addEventListener('pointermove', e => { if (relogio && Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > 10) para(); }, true);
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, para, true);
  addEventListener('contextmenu', e => { if (e.isTrusted && abriu) { e.preventDefault(); e.stopPropagation(); } }, true); // o Android manda o dele logo depois
  addEventListener('click', e => { if (abriu && e.detail) { abriu = false; e.preventDefault(); e.stopPropagation(); } }, true); // soltar o dedo não escolhe a carta nem fecha a janela
}
// No celular em pé, a mesa aparece deitada: basta girar o aparelho.
function ajusta() { const { clientWidth: w, clientHeight: h } = document.documentElement; DEITA = h > w && w < 700; ESC = DEITA ? Math.min(h / 1920, w / 1080) : Math.min(w / 1920, h / 1080); const r = document.documentElement.style; r.setProperty('--giro', DEITA ? '90deg' : '0deg'); r.setProperty('--s', ESC); const cel = ESC < .6; document.documentElement.classList.toggle('cel', cel); r.setProperty('--t', Math.min(cel ? 1.55 : 1.3, Math.max(1, .86 / ESC))); if (V && T_.hidden) mao(); }
// Um só controle de volume: o botão de Ajustes. Ele mostra uma marca quando o som está desligado (tecla M).
const mostraSom = () => { $('#ajustes').classList.toggle('mudo', temSom && estaMudo()); };
function trocaSom() { alternaSom(); mostraSom(); som('caneta'); if ($('#cartas .ajustes')) { ajustes(); $('#cartas [data-a=mudo]').focus(); } }
mostraSom();
// Rótulos fixos do index.html.
document.documentElement.lang = local; for (const e of document.querySelectorAll('#stage [aria-label],#stage [title]')) for (const k of ['aria-label', 'title']) if (e.hasAttribute(k)) e.setAttribute(k, t(e.getAttribute(k)));
$('#historico header b').textContent = t('Histórico');
function ajustes() { abre(t('Ajustes'), t('Valem para todas as runs.'), telaAjustes()); }
$('#ajustes').onclick = () => { if (!indo) { if (sel) cancela(); ajustes(); } };
$('#cartas').addEventListener('input', e => arrasta(e.target)); $('#cartas').addEventListener('change', e => { const k = arrasta(e.target); if (k === 'efeitos') som(...somDaSineta()); else if (k === 'velocidade') pulo(e.target.nextElementSibling); });
$('#sair').onclick = () => { if (indo) return; if (!T_.hidden) return ACT.sair(); if (sel) cancela(); abre(t('Sair da luta?'), run.debug ? 'É uma luta de teste. Nada se perde.' : demo ? t('Ao continuar, a demonstração recomeça do início.') : t('Sua luta fica salva. Ao continuar, ela volta deste ponto.'), `<button class="btn" data-a="larga" style="position:static;margin:34px 24px 0 0">${t('Sair para o menu')}</button>`, t('Continuar lutando')); };
addEventListener('click', e => { if (e.target.closest('.btn,.nicho,.rel,#troca .mc')) som('caneta'); }, true);
// Toques na sineta fora da vez, para a conquista secreta. Desligada, ela não recebe o clique: confere pela posição.
addEventListener('pointerdown', e => { if (!T_.hidden || !b || b.active === 'player' || b.winner) return; const r = $('#sineta').getBoundingClientRect(); if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) toqueNaSineta(); }, true);
addEventListener('visibilitychange', () => { if (!document.hidden) confereVersao(); }); // o celular volta para o jogo sem recarregar a página
Object.assign(ACT, DA_CONTA, { conta() { preparaConta(); abre(...telaConta()); } });
ligaNuvem({
  noMenu: noBalcao, fecha: fechaCartas, mudou() { if (naConta()) mostraConta(); },
  trocou() { if (noBalcao()) repinta('menu'); },
  pergunta() { if (!janela() || naConta()) abre(...telaPergunta()); },
});
addEventListener('resize', ajusta); ajusta(); vesteCartas(); pinta('menu');
