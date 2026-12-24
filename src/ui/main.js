// Telas, animações e controles. As regras ficam em src/engine; aqui só se desenha o estado e os eventos.
import { createBattle, mulligan, playCard, attack, usePower, act, endTurn, heroAttack, offer, whyNotPlay, whyNotPower, canAttack, canHeroAttack, canOffer, attackTargets, heroAttackTargets, getAtk, getCost, getWeaponAtk, def, find, openSlots } from '../engine/battle/index.js';
import { enemyAction } from '../engine/ai/index.js';
import { nextStep } from './battle/selection.js';
import { newRun, enemyOf, battleSeed, winBattle, loseBattle, takePack, refusePack, takePassive } from '../engine/run/index.js';
import { CARDS } from '../data/cards/index.js';
import { TYPE_NAMES } from '../data/cards/helpers.js';
import { CLASSES } from '../data/classes/index.js';
import { ENEMIES } from '../data/enemies/index.js';
import { PASSIVES } from '../data/passives/index.js';
import { KEYWORDS } from '../data/keywords.js';
import { playerHp, MIN_DECK, LAST_ROUND, FATIGUE_LIMIT } from '../data/config.js';
import { drawn, portrait } from './art/index.js';
import { loadRun, saveRun } from './lib/storage.js';
import { FRASES, TITULOS } from './textos.js';
import GOB from './arte/spr_estagiario.webp';
import HER from './arte/her_cacador_neutro.webp';
import ROSTO from './arte/her_cacador_rosto.webp';
import RATOS from './arte/che_ratos.webp';
import CENA from './arte/cen_ratos.webp';
import { cena } from './cenas.js';
import { som, temSom, estaMudo, alternaSom } from './som.js';

const $ = s => document.querySelector(s), calma = matchMedia('(prefers-reduced-motion:reduce)').matches, st = $('#stage');
// Cada desenho antigo tem fundo e figura. Os dois viram imagens separadas: a figura fica de pé no campo.
const RAIZ = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480">';
const uri = {}; for (const k of drawn()) uri[k] = portrait(k).match(/<svg class="portrait[^]*?<\/svg>/g).map(x => 'data:image/svg+xml,' + encodeURIComponent(x.replace(/<svg [^>]*>/, RAIZ)));
const img = (k, c = 1, at = '') => `<img src="${uri[k][c]}" alt="" draggable="false" ${at}>`;
const quadro = k => k === 'estagiario' ? `<div class="quadro sol"><img src="${GOB}" alt="" draggable="false" style="object-fit:contain;top:6%"></div>` : `<div class="quadro">${img(k, 0)}${img(k)}</div>`;
const us = i => `<svg width="100%" height="100%"><use href="#s-${i}"/></svg>`;
const esp = ms => new Promise(r => setTimeout(r, calma ? ms * .4 : ms));
const an = (el, k, o) => el ? el.animate(k, { fill: 'none', ...o, duration: calma ? 1 : o.duration }).finished.catch(() => {}) : Promise.resolve();
const QUICA = 'cubic-bezier(.34,1.56,.64,1)', SAI = 'cubic-bezier(.2,.8,.2,1)';
const XS = { player: [640, 960, 1280], enemy: [680, 960, 1240] }, YS = { player: 752, enemy: 480 };
let ESC = 1, b = null, V = null, run = null, sel = null, busy = false, hov = null, ger = 0, vagaJogada = null;
const U = new Map(), M = new Map();

/* ---------- cartas ---------- */
const VIA = { criatura: '--manila', magia: '--azul', equipamento: '--verde', campo: '--rosa', arma: '--lilas' };
const negrito = t => t.replace(/(Ao entrar|Ao morrer|Maldição|Oferenda|Em campo):/g, '<b>$1:</b>');
const texto = d => { const k = [...(d.tribute ? [`Tributo ${d.tribute}`] : []), ...(d.kw || [])]; return (k.length ? `<b>${k.join('. ')}.</b> ` : '') + negrito(d.text || ''); };
const frase = id => CARDS[id].fine || FRASES[id] || '';
const nomeTipo = d => d.type === 'magia' ? 'Magia comum' : TYPE_NAMES[d.type];
function carta(id) {
  const d = CARDS[id], t = texto(d), n = t.replace(/<[^>]+>/g, '').length;
  const base = d.type === 'criatura' ? ['losango', d.atk, 'cera', d.hp] : d.type === 'arma' ? ['losango', d.atk, 'escudo', d.dur] : null;
  return `<div class="aba"></div><div class="corpo"></div><div class="nome ${d.name.length > 17 ? 'longo' : ''}">${d.name}</div>
<div class="jan">${id === 'estagiario' ? '<div class="quadro sol"></div>' : quadro(id)}</div>${id === 'estagiario' ? `<img class="arte" src="${GOB}" draggable="false" alt="" style="left:33px;top:20px;width:234px;clip-path:polygon(-5% -5%,105% -5%,105% 91.5%,-5% 91.5%)">` : ''}
<div class="tipo">${nomeTipo(d)}</div><div class="texto ${t ? '' : 'so'} ${n > 92 ? 'mini' : n > 66 ? 'med' : ''}">${t ? `<span>${t}</span>` : ''}<em>${frase(id)}</em></div>
<div class="custo">${us('tinteiro')}<div class="num">${d.cost}</div></div>${base ? `<div class="base"><div class="at">${us(base[0])}<div class="num">${base[1]}</div></div><div class="vi">${us(base[2])}<div class="num">${base[3]}</div></div></div>` : ''}`;
}
function mk(id, cl = '') { const e = document.createElement('div'), d = CARDS[id]; e.className = `carta ${d.type} ${cl}`; e.style.setProperty('--via', `var(${VIA[d.type]})`); e.innerHTML = carta(id); return e; }
const mini = (id, s, at = '', q = 0) => { const e = mk(id); e.style.transform = `scale(${s})`; return `<button class="mc" ${at} data-c="${id}" aria-label="${CARDS[id].name}" style="width:${300 * s}px;height:${450 * s}px">${e.outerHTML}${q > 1 ? `<div class="num qt">×${q}</div>` : ''}</button>`; };

/* ---------- carta em foco, grande na esquerda ---------- */
let fk = '';
function foco(id, c) {
  const F = $('#foco'), k = id ? id + (c ? JSON.stringify(c) : '') : ''; if (k === fk) return; fk = k;
  if (!id) { F.style.opacity = 0; return; }
  F.innerHTML = ''; const e = mk(id, 'guilda'), d = CARDS[id];
  if (c && c.owner) {
    const n = e.querySelectorAll('.base .num'), a = getAtk(V, c); n[0].textContent = a; n[1].textContent = Math.max(0, c.hp);
    n[0].className = 'num' + cor(a, d.atk); n[1].className = 'num' + (c.hp < c.maxHp ? ' ferida' : cor(c.maxHp, d.hp));
    const ex = [...new Set([...c.kw, ...c.tempKw])].filter(x => !d.kw?.includes(x)), q = c.equip && CARDS[c.equip.id];
    e.querySelector('.texto').insertAdjacentHTML('afterbegin', (ex.length ? `<span><b>+ ${ex.join('. ')}.</b></span>` : '') + (q ? `<span class="eqt"><b>${q.name}.</b> ${texto(q)}</span>` : ''));
    if (q) e.querySelector('.texto em').remove();
  }
  F.append(e); F.style.opacity = 1; an(e, [{ transform: 'scale(1.04) translateX(-24px) rotate(-2deg)' }, { transform: 'scale(1.14)' }], { duration: 150, easing: SAI });
}
const cor = (v, base) => v > base ? ' mais' : v < base ? ' menosn' : '';
function insp(id) {
  if (sel) cancela(); const d = CARDS[id], B = $('#insp'), t = texto(d), ks = Object.keys(KEYWORDS).filter(k => t.includes(k));
  B.innerHTML = `<div class="cx"><div class="mold"></div><dl>${ks.map(k => `<dt>${k}</dt><dd>${KEYWORDS[k]}</dd>`).join('') || `<dt>${nomeTipo(d)}</dt><dd>${{ criatura: 'Ocupa uma das suas três colunas.', magia: 'Faz efeito e vai para o descarte.', equipamento: 'Fica preso a uma criatura. Cada uma leva só um.', campo: 'Fica ativa pelo tempo escrito. Só uma de cada vez.', arma: 'Seu herói ataca uma vez por turno e gasta 1 de durabilidade.' }[d.type]}</dd>`}</dl></div>`;
  B.querySelector('.mold').append(mk(id)); B.className = 'on'; an(B.querySelector('.mold'), [{ transform: 'scale(.7) rotate(-6deg)' }, { transform: 'none' }], { duration: 260, easing: QUICA });
}
$('#insp').onclick = () => { $('#insp').className = ''; };
function dicaObj(e, f) { const t = $('#tip'), m = () => { const r = f(); if (!r) return; const [a, c, x, y] = r; t.innerHTML = `<b>${a}</b>${c}`; t.style.left = x + 'px'; t.style.top = y + 'px'; t.style.opacity = 1; }; e.addEventListener('pointerenter', m); e.addEventListener('focus', () => e.matches(':focus-visible') && m()); for (const v of ['pointerleave', 'blur']) e.addEventListener(v, () => { t.style.opacity = 0; }); }
const dica = t => { $('#dica span').textContent = t || ''; };

/* ---------- desenho do estado ---------- */
const vivo = () => !!b && !busy && b.phase === 'main' && b.active === 'player' && !b.winner;
const tint = v => `<svg class="tint ${v ? '' : 'vazio'}" viewBox="0 0 70 78"><path class="o" fill="#4b3a78" d="M10 28c-9 22-3 44 25 45 28 0 34-23 25-45z"/><path class="tinta" fill="#3fb6c9" d="M12 36c-4 18 2 31 23 32 21 0 27-14 23-32-15-5-31-4-46 0z"/><path class="o" fill="#e0a63a" d="M17 28l2-19h32l2 19z"/><path d="M17 44c-1 5-1 9 1 13" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
const barra = (el, n, m) => { el.innerHTML = Array.from({ length: Math.max(n, m) }, (_, i) => tint(i < n)).join('') + `<b>${n}/${m}</b>`; };
function criaU(c) {
  const e = document.createElement('div'), id = c.id, l = c.owner; e.className = `uni ${l === 'player' ? 'aliada' : 'rival'} ${id === 'estagiario' ? '' : 'recorte'}`;
  e.style.cssText = `left:${XS[l][c.slot]}px;top:${YS[l]}px;--d:-${(c.uid * .7) % 2.6}s`;
  e.innerHTML = `<div class="sombra"></div><div class="fig">${id === 'estagiario' ? `<img src="${GOB}" alt="" draggable="false">` : `<div class="pau"></div>${img(id)}`}</div><button class="alvo" aria-label="${CARDS[id].name}"></button><div class="et at">${us('losango')}<div class="num"></div></div><div class="et vi">${us('cera')}<div class="num"></div></div><div class="espera">${us('ampulheta')}</div><div class="selo" hidden></div>${CARDS[id].offer ? '<button class="ofer">Oferenda</button>' : ''}`;
  const o = { el: e, uid: c.uid, id, l, slot: c.slot, eq: null }, B = e.querySelector('.alvo'), v = () => find(V, c.uid);
  B.addEventListener('pointerdown', ev => { if (!ev.button && !sel && l === 'player' && !busy) { ev.preventDefault(); mira({ kind: 'attack', uid: c.uid }, ev); } });
  B.addEventListener('click', ev => { if (ev.detail === 0) sel ? solta({ alvo: c.uid, vaga: l === 'player' ? c.slot : -1 }) : l === 'player' && mira({ kind: 'attack', uid: c.uid }); });
  B.addEventListener('contextmenu', ev => { ev.preventDefault(); insp(id); });
  B.addEventListener('pointerenter', () => { if (!sel || sel.kind !== 'card' || sel.fixo) foco(id, v()); }); B.addEventListener('pointerleave', () => { if (!sel || sel.kind !== 'card' || sel.fixo) foco(null); });
  B.addEventListener('focus', () => { if (B.matches(':focus-visible')) foco(id, v()); }); B.addEventListener('blur', () => { if (!sel) foco(null); });
  const of = e.querySelector('.ofer'); if (of) { of.onpointerdown = ev => ev.stopPropagation(); of.onclick = () => { if (vivo()) { cancela(); faz(() => offer(b, c.uid)); } }; dicaObj(of, () => ['Oferenda', `Sacrifica esta criatura: ${CARDS[id].offer.text} para a sua arma. Uma vez por turno.`, XS.player[o.slot] - 170, 330]); }
  st.append(e); U.set(c.uid, o); return o;
}
function tiraU(uid) { const o = U.get(uid); if (o) { o.el.remove(); U.delete(uid); foco(null); } }
function desenha(s) {
  V = s; const p = s.sides.player, e = s.sides.enemy, vistos = new Set();
  for (const c of [...p.board, ...e.board]) {
    vistos.add(c.uid); const o = U.get(c.uid) || criaU(c), d = CARDS[c.id], a = getAtk(s, c), [na, nv] = o.el.querySelectorAll('.et .num');
    na.textContent = a; nv.textContent = Math.max(0, c.hp); na.className = 'num' + cor(a, d.atk); nv.className = 'num' + (c.hp < c.maxHp ? ' ferida' : cor(c.maxHp, d.hp));
    const q = c.equip?.id || null; if (q !== o.eq) { o.eq = q; const S = o.el.querySelector('.selo'); S.hidden = !q; S.className = 'selo' + (q && (c.equip.by !== c.owner) ? ' mald' : ''); S.innerHTML = q ? quadro(q) : ''; if (q) an(S, [{ transform: 'scale(2.2) rotate(-40deg)' }, { transform: 'none' }], { duration: 320, easing: QUICA }); }
  }
  for (const k of [...U.keys()]) if (!vistos.has(k)) tiraU(k);
  const naMao = new Set(p.hand.map(c => c.uid)), mostra = s.phase !== 'mulligan';
  for (const [k, c] of [...M]) if (!naMao.has(k)) { c.el.remove(); M.delete(k); }
  if (mostra) p.hand.forEach(c => { if (!M.has(c.uid)) criaC(c); });
  const R = $('#rival-mao'); while (R.children.length > e.hand.length) R.lastChild.remove(); while (R.children.length < e.hand.length) { const v = document.createElement('div'); v.className = 'carta'; v.innerHTML = `<div class="costas">${us('cadeado')}</div>`; R.append(v); }
  const n = e.hand.length; [...R.children].forEach((x, i) => { const k = i - (n - 1) / 2, w = Math.min(88, 420 / Math.max(1, n)); x.style.transform = `translate(${k * w}px,${-k * k * 3}px) rotate(${180 - k * 5}deg) scale(.4)`; });
  $('#rivaldeck').innerHTML = `<div class="pilha"></div><div class="num">${e.deck.length}</div>`;
  $('#eu .num').textContent = Math.max(0, p.hp); $('#rival .num').textContent = Math.max(0, e.hp); $('#eu .num').className = 'num' + (p.hp < p.maxHp ? ' ferida' : ''); $('#rival .num').className = 'num' + (e.hp < e.maxHp ? ' ferida' : '');
  for (const [q, l] of [['#eu', p], ['#rival', e]]) $(q).classList.toggle('panico', l.hp > 0 && l.hp <= l.maxHp * .35);
  barra($('#mana'), p.mana, p.maxMana); barra($('#rmana'), e.mana, e.maxMana);
  $('#turno').textContent = `Rodada ${run.round} de ${LAST_ROUND} · Turno ${Math.max(1, p.turns)}`;
  $('#deck .num').textContent = p.deck.length; $('#deck').classList.toggle('pouco', p.deck.length <= 2); const D = p.discard.length; $('#descarte .num').textContent = D || '';
  $('#folhas').innerHTML = Array.from({ length: Math.min(4, D) }, (_, i) => `<path class="o" style="stroke-width:4" fill="${['#f3f0e6', '#f4be3f', '#8fa8ee', '#8fd0b2'][i]}" d="M${14 + i * 2} ${92 - i * 13}l58-${6 + i * 3} 4 20-60 7z"/>`).join('');
  const pw = CLASSES[s.cls].power; $('#poder .anel').style.strokeDashoffset = 251.3 * (1 - (p.power.progress < pw.req ? p.power.progress / pw.req : p.power.cooldown ? 1 - p.power.cooldown / pw.cooldown : 1));
  const w = p.weapon, W = $('#arma'); W.hidden = !w; if (w) { const a = getWeaponAtk(s, 'player'); if (W.dataset.uid !== String(w.uid)) { W.dataset.uid = w.uid; W.innerHTML = `<div class="disco">${quadro(w.id)}</div><div class="et at">${us('losango')}<div class="num"></div></div><div class="et vi">${us('escudo')}<div class="num"></div></div>`; } const [x, y] = W.querySelectorAll('.num'); x.textContent = a; x.className = 'num' + cor(a, CARDS[w.id].atk); y.textContent = w.dur; y.className = 'num' + cor(w.dur, CARDS[w.id].dur); }
  $('#fumaca').innerHTML = Array.from({ length: p.smoke }, () => `<i>${us('fumo')}</i>`).join('');
  for (const [k, l] of [['#campo-eu', p], ['#campo-ri', e]]) { const E = $(k); E.hidden = !l.field; if (l.field && E.dataset.uid !== String(l.field.uid)) { E.dataset.uid = l.field.uid; E.innerHTML = `<div class="disco">${quadro(l.field.id)}</div><div class="num"></div>`; } if (l.field) E.querySelector('.num').textContent = l.field.turns ?? ''; }
  $('#estado').innerHTML = [p.copyNext && 'Próxima magia em dobro', p.stepped && 'Arma alcança o chefe', p.nextBuff && `Próxima criatura +${p.nextBuff.atk}/+${p.nextBuff.hp}`, p.fatigue && `Quebra-Galho ${p.fatigue} de ${FATIGUE_LIMIT}`].filter(Boolean).map(t => `<span>${t}</span>`).join('');
  st.classList.toggle('vez-rival', s.active === 'enemy' && mostra); marcas(); mao();
}
function marcas() {
  if (!V) return; const on = vivo(), step = on && sel && !(sel.kind === 'card' && !sel.arr && !sel.fixo) ? nextStep(b, sel) : null; let algo = false;
  const alvos = new Set(step && step.kind !== 'slot' ? step.valid : []), esc = new Set(sel ? [sel.uid, ...(sel.tributes || []), ...(sel.targets || [])] : []);
  st.classList.toggle('mirando', !!step && (alvos.size > 0));
  for (const [uid, o] of U) { const c = find(V, uid); if (!c) continue; const m = o.l === 'player', pode = on && m && canAttack(b, c), k = o.el.classList, of = o.el.querySelector('.ofer'); if (pode) algo = true;
    k.toggle('pronta', pode && !sel); k.toggle('dorme', m && c.sick && !canAttack(V, c)); k.toggle('cansada', m && !c.sick && c.attacks < 1 && V.active === 'player'); k.toggle('valida', alvos.has(uid)); k.toggle('escol', !!step && esc.has(uid)); if (of) of.hidden = !(on && !sel && canOffer(b, c)); }
  for (const [uid, c] of M) { const h = V.sides.player.hand.find(x => x.uid === uid); if (!h) continue; const cu = getCost(V, 'player', h), d = CARDS[h.id], ok = on && !whyNotPlay(b, 'player', uid); if (ok) algo = true; const k = c.el.classList; k.toggle('ok', ok); k.toggle('nao', on && !ok); k.toggle('menos', cu < d.cost); k.toggle('falta', cu > d.cost || cu > V.sides.player.mana); c.el.querySelector('.custo .num').textContent = cu; c.el.setAttribute('aria-label', `${d.name}, custo ${cu}`); }
  const arma = on && canHeroAttack(b, 'player'), pw = on && !whyNotPower(b); if (arma || pw) algo = true;
  $('#arma').classList.toggle('pronta', arma && !sel); $('#eu').classList.toggle('pronta', arma && !sel); $('#poder').classList.toggle('livre', pw); $('#rival').classList.toggle('valida', alvos.has('hero:enemy'));
  document.querySelectorAll('.vaga').forEach((v, i) => v.classList.toggle('on', !!step && (step.kind === 'slot' ? step.valid.includes(i) : step.kind === 'confirm' && sel.kind === 'card' && !!CARDS[M.get(sel.uid)?.id]?.needsSpace && openSlots(b, 'player').includes(i))));
  const S = $('#sineta'); S.disabled = !on; S.classList.toggle('fim', on && !algo); S.querySelector('.plaq2').textContent = V.active === 'player' ? 'Encerrar turno' : 'Turno rival';
  if (step) dica(step.kind === 'attack' || step.kind === 'heroAttack' ? (alvos.has('hero:enemy') ? 'Escolha o alvo ou ataque direto o chefe.' : 'Escolha o alvo. O chefe só pode ser atacado com a mesa vazia.') : step.hint);
}

/* ---------- mão ---------- */
function criaC(c) {
  const el = mk(c.id), o = { uid: c.uid, id: c.id, el, novo: true }; el.tabIndex = 0; el.setAttribute('role', 'button'); M.set(c.uid, o); $('#mao').append(el);
  el.addEventListener('focus', () => { if (el.matches(':focus-visible')) { hov = o; mao(); } }); el.addEventListener('blur', () => { if (hov === o && !sel) { hov = null; mao(); } });
  el.addEventListener('pointerdown', e => { if (!e.button) { e.preventDefault(); pega(o, e); } }); el.addEventListener('contextmenu', e => { e.preventDefault(); insp(c.id); });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (sel?.uid === o.uid) cancela(); else if (vivo()) { cancela(); if (pega(o)) { sel.fixo = true; avanca(); } } } const l = [...M.values()], i = l.indexOf(o), v = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (v) l[(i + v + l.length) % l.length].el.focus(); });
}
// Qual carta está sob o ponteiro: usa a posição de descanso de cada uma, para o destaque não piscar quando a carta sobe.
let faixaMao = null;
function sobMao(e) {
  const l = [...M.values()]; if (!faixaMao || !l.length || !T_.hidden || document.querySelector('#cartas.on,#troca.on,#insp.on') || e.target.closest?.('button')) return null;
  const p = xy(e), { x0, pa, w, topo, alto } = faixaMao, i = Math.min(l.length - 1, Math.floor((p.x - x0) / pa));
  return i < 0 || p.x > x0 + pa * (l.length - 1) + w || p.y < (l[i] === hov ? alto : topo) ? null : l[i];
}
addEventListener('pointermove', e => { if (sel || !V) return; const o = sobMao(e); if (o !== hov) { hov = o; mao(); } });
document.addEventListener('pointerleave', () => { if (!sel && hov) { hov = null; mao(); } });
function mao() {
  const l = [...M.values()], n = l.length, s = sel?.kind === 'card' ? M.get(sel.uid) : null; if (!sel || s) foco((s || hov || {}).id);
  const base = Math.max(.587, Math.min(.66, .587 * (.8 + .21 * Math.max(1, Math.min(1.4, .68 / ESC))))), w = 300 * base, pa = Math.min(w * .76, (970 - w) / Math.max(1, n - 1)), hi = l.indexOf(hov); faixaMao = { x0: 965 - (n - 1) / 2 * pa - w / 2, pa, w, topo: 945 - 225 * base, alto: 1080 - 450 * base * 1.06 };
  l.forEach((c, i) => { const k = i - (n - 1) / 2; let x = 965 + k * pa, y = 945 + Math.min(24, k * k * 3.4), r = Math.max(-12, Math.min(12, k * Math.min(4, 24 / n))), z = i + 1, sc = base; if (hi >= 0 && i !== hi) { const d = i - hi; x += Math.sign(d) * (Math.abs(d) === 1 ? 34 : Math.abs(d) === 2 ? 12 : 0); }
    if (c === hov && c !== s) { sc = base * 1.06; y = 1080 - 225 * sc - 6; r = 0; z = 50; } if (c === s && !sel.arr) { y -= 46; r = 0; z = 50; } c.el.classList.toggle('hov', c === hov); if (!(c === s && sel.arr)) { c.el.style.zIndex = z; c.el.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${sc})`; } });
}

/* ---------- escolha e jogada ---------- */
const xy = e => { const r = st.getBoundingClientRect(); return { x: (e.clientX - r.left) / ESC, y: (e.clientY - r.top) / ESC }; };
const treme1 = el => an(el, [0, -7, 7, -5, 5, 0].map(x => ({ translate: x + 'px 0' })), { duration: 280 });
function pega(o, e) {
  if (!vivo()) return false; if (sel) { cancela(); return false; }
  const why = whyNotPlay(b, 'player', o.uid); if (why) { dica(why); treme1(o.el); return false; }
  sel = { kind: 'card', uid: o.uid, tributes: [], targets: [], ini: e && xy(e), lx: e && xy(e).x, r: 0 }; return true;
}
function mira(s, e) {
  if (!vivo()) return; const heroi = s.kind === 'heroAttack', c = !heroi && find(b, s.uid);
  if (heroi ? !canHeroAttack(b, 'player') : !canAttack(b, c)) { dica(heroi ? (b.sides.player.weapon ? 'Você já atacou com a arma neste turno.' : '') : c.sick ? `${def(c).name} só pode atacar no próximo turno.` : c.attacks < 1 ? `${def(c).name} já atacou neste turno.` : 'Sem ataque para usar.'); return; }
  sel = { ...s, ini: e && xy(e) }; if (!e) { if (direto()) return; sel.fixo = true; } marcas();
}
// Só há o chefe para atacar: o clique já ataca.
function direto() { const h = sel.kind === 'heroAttack', v = h ? heroAttackTargets(b, 'player') : attackTargets(b, find(b, sel.uid)); if (v.length === 1 && v[0] === 'hero:enemy') { const u = sel.uid; faz(() => h ? heroAttack(b, v[0]) : attack(b, u, v[0])); return true; } return false; }
function cancela() { const c = sel && M.get(sel.uid); if (c) c.el.classList.remove('arr'); sel = null; hov = null; fio(); marcas(); mao(); dica(''); }
function fio(a, p) { const d = a ? `M${a.x} ${a.y}Q${(a.x + p.x) / 2} ${Math.min(a.y, p.y) - 90} ${p.x} ${p.y}` : ''; $('#fio').setAttribute('d', d); $('#fio0').setAttribute('d', d); }
const lugar = t => t === 'hero:enemy' ? { x: 960, y: 170 } : t === 'hero:player' ? { x: 254, y: 772 } : (o => o ? { x: XS[o.l][o.slot], y: YS[o.l] - (o.l === 'player' ? 130 : 105) } : { x: 960, y: 540 })(U.get(t));
function avanca() {
  let s = nextStep(b, sel);
  if (s.kind === 'slot' && (sel.tributes.length || s.valid.length === 1)) { sel.slot = sel.tributes.length ? find(b, sel.tributes.at(-1)).slot : s.valid[0]; s = nextStep(b, sel); }
  if (s.kind !== 'confirm') { const c = M.get(sel.uid); if (c) c.el.classList.remove('arr'); sel.arr = false; sel.fixo = true; marcas(); mao(); return; }
  const j = { tributes: sel.tributes, targets: sel.targets, slot: sel.slot }, u = sel.uid; vagaJogada = sel.slot; faz(() => playCard(b, 'player', u, j));
}
function solta(o) {
  if (!sel || !vivo()) return; const s = nextStep(b, sel);
  if (s.kind === 'attack' || s.kind === 'heroAttack') { const t = o.alvo; if (!s.valid.includes(t)) { cancela(); if (t === 'hero:enemy') dica('O chefe só pode ser atacado com a mesa vazia.'); return; } const u = sel.uid, h = s.kind === 'heroAttack'; return faz(() => h ? heroAttack(b, t) : attack(b, u, t)); }
  if (s.kind === 'confirm') return o.fora ? volta() : avanca();
  if (s.kind === 'slot') { if (s.valid.includes(o.vaga)) { sel.slot = o.vaga; return avanca(); } return volta(o.vaga >= 0 ? 'Essa coluna está ocupada.' : ''); }
  if (s.valid.includes(o.alvo)) { sel[s.kind === 'tribute' ? 'tributes' : 'targets'].push(o.alvo); return avanca(); }
  volta();
}
// Teclas 1 a 7: mesma coisa que clicar na carta. Repetir a tecla cancela.
function escolhe(i) { const o = [...M.values()][i]; if (!o || !T_.hidden || !vivo() || document.querySelector('#cartas.on,#insp.on')) return; const mesma = sel?.uid === o.uid; if (sel) cancela(); if (mesma) return; som('caneta'); if (pega(o)) { sel.fixo = true; avanca(); } }
function volta(t) { const c = M.get(sel.uid); cancela(); if (t) dica(t); if (c) an(c.el, [{ scale: '1.05' }, { scale: '.97' }, { scale: '1' }], { duration: 320 }); }
addEventListener('pointermove', e => {
  if (!sel || !vivo()) return; const p = xy(e);
  if (sel.kind === 'card') { const c = M.get(sel.uid); if (!sel.fixo) { if (!sel.arr && Math.hypot(p.x - sel.ini.x, p.y - sel.ini.y) > 9) { sel.arr = true; hov = null; c.el.classList.add('arr'); marcas(); mao(); } if (sel.arr) { sel.r += ((p.x - sel.lx) * 1.1 - sel.r) * .22; sel.lx = p.x; c.el.style.zIndex = 99; c.el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${Math.max(-10, Math.min(10, sel.r))}deg) scale(${p.y < 790 ? .46 : .64})`; } } else if (['tribute', 'target'].includes(nextStep(b, sel).kind)) { const m = new DOMMatrix(getComputedStyle(c.el).transform); fio(sel.targets.length ? lugar(sel.targets.at(-1)) : { x: m.e, y: m.f - 120 }, p); } else fio(); return; }
  fio(sel.kind === 'heroAttack' ? { x: 254, y: 740 } : lugar(sel.uid), p);
});
function sob(p) {
  for (const [uid, o] of U) if (Math.abs(p.x - XS[o.l][o.slot]) < 122 && p.y > YS[o.l] - (o.l === 'player' ? 272 : 215) && p.y < YS[o.l] + 46) return { alvo: uid, vaga: o.l === 'player' ? o.slot : -1 };
  const r = { vaga: p.y > 500 && p.y < 815 ? XS.player.findIndex(x => Math.abs(p.x - x) < 158) : -1, fora: p.y > 800 };
  if (Math.abs(p.x - 960) < 175 && p.y > -30 && p.y < 330) r.alvo = 'hero:enemy'; else if (Math.hypot(p.x - 254, p.y - 772) < 105) r.alvo = 'hero:player'; return r;
}
addEventListener('pointerup', e => {
  if (!sel || e.button || !vivo()) return; const p = xy(e);
  if (sel.kind === 'card' && !sel.arr && !sel.fixo) { sel.fixo = true; return avanca(); }
  if (sel.kind !== 'card' && !sel.fixo && Math.hypot(p.x - sel.ini.x, p.y - sel.ini.y) < 12) { if (!direto()) { sel.fixo = true; marcas(); } return; }
  if (e.target.closest?.('#sineta,#poder,.ofer')) return; solta(sob(p));
});
$('#rival').addEventListener('click', e => { if (e.detail === 0 && sel) solta({ alvo: 'hero:enemy' }); });
for (const q of ['#eu', '#arma']) { $(q).addEventListener('pointerdown', e => { if (!e.button && !sel && b?.sides.player.weapon) { e.preventDefault(); mira({ kind: 'heroAttack', uid: 'hero:player' }, e); } }); $(q).addEventListener('click', e => { if (e.detail === 0 && !sel && b?.sides.player.weapon) mira({ kind: 'heroAttack', uid: 'hero:player' }); }); }
$('#poder').onclick = () => { if (busy || !b) return; const w = whyNotPower(b); cancela(); if (w) return dica(w); faz(() => usePower(b)); };
$('#sineta').onclick = () => { if (!vivo()) return; som('sineta'); cancela(); an($('#sineta .campa'), [0, 10, -10, 6, -4, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 520 }); faz(() => endTurn(b)); };

/* ---------- eventos do motor viram animação ---------- */
async function faz(fn) {
  const g = ger; sel = null; hov = null; fio(); busy = true; dica(''); let erro = '';
  try { fn(); } catch (e) { erro = e.message; } await toca(g);
  for (let i = 0; g === ger && b.active === 'enemy' && !b.winner; i++) { await esp(300); if (g !== ger) return; act(b, i < 60 ? enemyAction(b) : { t: 'end' }); await toca(g); }
  if (g !== ger) return; busy = false; vagaJogada = null; desenha(foto()); if (erro) dica(erro); if (b.winner) fim();
}
const foto = () => { const { events, ...r } = b; return structuredClone(r); };
async function toca(g) { const L = b.events.splice(0); for (const [i, ev] of L.entries()) { if (g !== ger) return; if (b.enemyId === 'bruxa' && ev.t === 'damage' && !golpe && L[i + 1]?.t === 'turn' && L[i + 1].side === 'player') usaHab(); if (golpe && ev.t !== 'damage') recolhe(); await (MOSTRA[ev.t] || (async x => desenha(x.snap)))(ev); } if (golpe) recolhe(); }
let golpe = null, jaJogouCriatura = false;
// Acende a habilidade do chefe quando ela acontece.
function usaHab() { const h = $('#hab'); h.classList.remove('usa'); void h.offsetWidth; h.classList.add('usa'); }
// O golpe no jogador vem de frente: marca a tela, não o retrato.
function acertaTela(n, garra) {
  $('#golpe').animate([{ opacity: 0 }, { opacity: Math.min(1, .55 + n * .1), offset: .12 }, { opacity: 0 }], { duration: 620, easing: 'ease-out' }); treme(Math.min(22, 9 + n * 2)); pulo($('#eu .vida'));
  if (!garra) return; const R = $('#rasgo'); R.innerHTML = [0, 1, 2].map(i => { const d = `M${250 + i * 150} ${40 + i * 14}Q${330 + i * 120} ${250} ${190 + i * 150} ${500 - i * 14}`; return `<path pathLength="100" d="${d}" stroke="#1a1020" stroke-width="40"/><path pathLength="100" d="${d}" stroke="#ff8a70" stroke-width="24"/><path pathLength="100" d="${d}" stroke="#fff3e0" stroke-width="9"/>`; }).join('');
  [...R.children].forEach((x, i) => x.animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 0, offset: .3 }, { strokeDashoffset: 0, opacity: 1, offset: .6 }, { strokeDashoffset: -100, opacity: 0 }], { duration: 520, delay: Math.floor(i / 3) * 45, easing: 'ease-out' }));
}
function recolhe() { const { el, dx, dy, r, z = 1 } = golpe; golpe = null; el.getAnimations().forEach(a => a.cancel()); an(el, [{ transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${z})` }, { transform: 'none' }], { duration: z > 1 ? 380 : 280, easing: SAI }).then(() => { el.style.zIndex = ''; if (el.dataset.solto) el.remove(); }); }
function salto(p, t, c) { const e = document.createElement('div'); e.className = 'num salto'; e.textContent = t; e.style.cssText = `left:${p.x}px;top:${p.y - 80}px;color:${c}`; st.append(e); e.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1.4)', opacity: 1, offset: .22 }, { transform: 'scale(1) translateY(-16px)', opacity: 1, offset: .7 }, { transform: 'translateY(-56px)', opacity: 0 }], { duration: 950, easing: 'ease-out' }).finished.then(() => e.remove()); }
function papeis(x, y, cs, n = 16) { if (calma) return; for (let i = 0; i < n; i++) { const e = document.createElement('div'); e.className = 'pap'; const a = Math.random() * 6.28, r = 70 + Math.random() * 130; e.style.cssText = `left:${x - 13}px;top:${y - 9}px;background:${cs[i % cs.length]}`; st.append(e); e.animate([{ transform: 'rotate(0) scale(.6)' }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r * .7 - 40}px) rotate(${a * 120}deg)`, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.25}px,${Math.sin(a) * r * .6 + 110}px) rotate(${a * 260}deg)`, opacity: 0 }], { duration: 650 + Math.random() * 350, easing: 'cubic-bezier(.1,.8,.3,1)' }).finished.then(() => e.remove()); } }
const treme = n => { if (!calma) $('#cena').animate([0, n, -n, n * .6, -n * .4, 0].map(y => ({ transform: `translate(${y * .4}px,${y}px)` })), { duration: 260 }); };
async function faixa(t, ms = 650) { const e = document.createElement('div'); e.className = 'faixa'; e.textContent = t; st.append(e); an(e, [{ transform: 'translate(-50%,-50%) scale(1.8) rotate(6deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-2deg)', opacity: 1 }], { duration: 220, easing: QUICA }); await esp(ms); e.remove(); }
const pulo = el => an(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.32) rotate(-8deg)' }, { transform: 'none' }], { duration: 340, easing: QUICA });
const MOSTRA = {
  async play(ev) {
    if (b.enemyId === 'alfa' && ev.side === 'enemy' && CARDS[ev.id].type === 'criatura' && !jaJogouCriatura) { jaJogouCriatura = true; usaHab(); }
    som(CARDS[ev.id].type === 'magia' ? 'maquina' : 'pasta'); const d = CARDS[ev.id], x = XS.player[vagaJogada ?? 1];
    if (ev.side === 'player') {
      const uid = [...M.keys()].find(k => !ev.snap.sides.player.hand.some(c => c.uid === k)), c = M.get(uid);
      if (c) { M.delete(uid); c.el.classList.remove('arr', 'ok', 'hov'); c.el.style.zIndex = 70; const de = c.el.style.transform; desenha(ev.snap); const t = ev.targets?.length ? lugar(ev.targets.at(-1)) : null;
        const cr = d.type === 'criatura', k = cr ? [`translate(${x}px,560px) scale(.42)`, `translate(${x}px,560px) scale(.38)`] : d.type === 'arma' ? ['translate(420px,700px) scale(.6)', 'translate(424px,806px) scale(.16)'] : d.type === 'campo' ? ['translate(560px,560px) scale(.7)', 'translate(452px,578px) scale(.16)'] : d.type === 'equipamento' && t ? [`translate(${t.x}px,${t.y - 60}px) scale(.5)`, `translate(${t.x + 80}px,${t.y - 60}px) scale(.12) rotate(360deg)`] : ['translate(960px,560px) scale(.86) rotate(-3deg)', 'translate(960px,560px) scale(.8)'];
        await an(c.el, [{ transform: de }, { transform: k[0], offset: cr ? .7 : .5 }, { transform: k[1], opacity: d.type === 'magia' ? 0 : 1 }], { duration: cr ? 280 : 560, easing: SAI }); c.el.remove(); if (cr) papeis(x, 560, ['#f4be3f', '#f3f0e6', '#d9a02c']); else if (d.type === 'magia') papeis(960, 560, ['#5b7fe0', '#f3f0e6'], 12); return; }
    }
    desenha(ev.snap); const f = mk(ev.id); f.style.cssText += ';left:-150px;top:-225px;z-index:74'; st.append(f);
    await an(f, [{ transform: 'translate(610px,20px) scale(.36) rotateY(180deg)' }, { transform: 'translate(960px,400px) scale(.95) rotateY(0)', offset: .28 }, { transform: 'translate(960px,400px) scale(.95)', offset: .86 }, { transform: 'translate(960px,400px) scale(.7)', opacity: 0 }], { duration: 1250, easing: 'cubic-bezier(.4,0,.2,1)' }); if (calma) await esp(500); f.remove();
  },
  async summon(ev) { desenha(ev.snap); const o = U.get(ev.uid); if (!o) return; const f = o.el.querySelector('.fig'), G = CARDS[o.id].tribute || CARDS[o.id].cost > 3, p = an(f, [{ transform: 'translateY(-190px) scale(.4) rotate(-6deg)', easing: 'cubic-bezier(.55,0,1,.45)' }, { transform: 'translateY(0) scale(1.04,1.06)', offset: .45 }, { transform: 'scale(1.13,.86)', offset: .58 }, { transform: 'scale(.97,1.05)', offset: .78 }, { transform: 'none' }], { duration: 560 }); await esp(250); som('carimbo'); treme(G ? 8 : 3); papeis(XS[o.l][o.slot], YS[o.l], ['#b9a6c4', '#d8d3e3'], 8); await p; },
  async attack(ev) {
    desenha(ev.snap); const h = ev.uid === 'hero:player', A = lugar(ev.uid), B = lugar(ev.target); let el;
    if (h) { som('faca'); el = document.createElement('div'); el.className = 'arremesso'; el.dataset.solto = 1; el.style.cssText = `left:${A.x + 120}px;top:${A.y - 20}px`; el.innerHTML = quadro(V.sides.player.weapon.id); st.append(el); A.x += 120; pulo($('#eu')); } else el = U.get(ev.uid)?.el; if (!el) return;
    if (ev.target === 'hero:player') { // salta em direção à câmera
      const o = U.get(ev.uid), z = 2.3, dx = 960 - XS[o.l][o.slot], dy = 1010 - YS[o.l], r = dx > 0 ? 5 : -5; el.style.zIndex = 74;
      el.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${-dx * .06}px,-46px) rotate(${-r}deg) scale(.9)`, offset: .45, easing: 'cubic-bezier(.6,0,1,.5)' }, { transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${z})` }], { duration: calma ? 1 : 460, fill: 'forwards' }); golpe = { el, dx, dy, r, z, uid: ev.uid }; await esp(460); return;
    }
    const f = h ? .96 : .74, dx = (B.x - A.x) * f, dy = (B.y - A.y) * f, L = Math.hypot(dx, dy) || 1, r = h ? 380 : dx >= 0 ? 7 : -7; el.style.zIndex = 60;
    el.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${-dx / L * 36}px,${-dy / L * 36}px) rotate(${h ? -30 : -r}deg)`, offset: .52, easing: 'cubic-bezier(.55,0,1,.45)' }, { transform: `translate(${dx}px,${dy}px) rotate(${r}deg)` }], { duration: calma ? 1 : 330, fill: 'forwards' }); golpe = { el, dx, dy, r, uid: ev.uid }; await esp(330);
  },
  async damage(ev) {
    som('baque'); desenha(ev.snap); const g = golpe, forte = Math.max(...ev.hits.map(h => h.n)); treme(forte > 3 ? 8 : 4);
    const l = ev.hits.map(h => { if (h.target === 'hero:player') { acertaTela(h.n, !!g); salto({ x: 960, y: 640 }, '-' + h.n, '#ff8a70'); salto({ x: 960, y: 330 }, 'Ha!', '#f4be3f'); return esp(420); } const p = lugar(h.target), heroi = typeof h.target === 'string'; salto(p, '-' + h.n, '#ff8a70'); if (!g || h.target !== g.uid) papeis(p.x, p.y, ['#ffe6a3', '#ffb347', '#f3f0e6'], 8);
      const el = heroi ? (h.target === 'hero:enemy' ? $('#rival .figc') : $('#eu')) : U.get(h.target)?.el.querySelector('.fig'), s = h.target === 'hero:enemy' || U.get(h.target)?.l === 'enemy' ? 1 : -1;
      return an(el, [{ transform: 'none', filter: 'brightness(2.6) saturate(.2)' }, { transform: `translateX(${18 * s}px) rotate(${6 * s}deg) scale(.95)`, offset: .3 }, { transform: 'none' }], { duration: 400, easing: SAI }); });
    if (g) { await esp(90); if (golpe) recolhe(); } await Promise.all(l); if (calma) await esp(200);
  },
  async death(ev) { som('gaveta'); desenha(ev.snap); foco(null); await Promise.all(ev.uids.map(async u => { const o = U.get(u); if (!o) return; o.el.classList.remove('pronta', 'cansada', 'valida', 'escol'); o.el.querySelectorAll('.et,.espera,.selo,.ofer').forEach(x => { x.style.display = 'none'; }); await an(o.el.querySelector('.fig'), [{ transform: 'none', filter: 'saturate(1)' }, { transform: 'scale(1.06)', filter: 'saturate(0) brightness(1.7)', offset: .3 }, { transform: 'translateY(10px) rotate(14deg) scale(.1)', filter: 'saturate(0) brightness(1.7)' }], { duration: 500, easing: 'cubic-bezier(.36,0,.66,-.2)' }); papeis(XS[o.l][o.slot], YS[o.l] - 100, ['#f3f0e6', '#e8503a', '#b8362d'], 16); tiraU(u); })); },
  async draw(ev) { desenha(ev.snap); if (ev.side === 'player') { som('papel'); const c = M.get(ev.uid); if (c) await compra(c); await esp(60); } else { an($('#rival-mao').lastChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); await esp(160); } },
  async buff(ev) { som('grampo'); desenha(ev.snap); const o = U.get(ev.target); if (!o) return; if (/\d/.test(ev.text2)) salto(lugar(ev.target), ev.text2, /-/.test(ev.text2) ? '#cdb0ff' : '#a9f0c8'); await Promise.all([...o.el.querySelectorAll('.et .num')].map(pulo)); if (calma) await esp(200); },
  async heal(ev) { som('cafe'); if (b.enemyId === 'troll' && ev.target === 'hero:enemy') usaHab(); desenha(ev.snap); salto(lugar(ev.target), '+' + ev.n, '#a9f0c8'); await pulo($(ev.target === 'hero:enemy' ? '#rival .vida' : '#eu .vida')); await esp(150); },
  async weapon(ev) { som('faca'); desenha(ev.snap); await pulo($('#arma .disco')); }, async field(ev) { desenha(ev.snap); await pulo($(ev.side === 'player' ? '#campo-eu' : '#campo-ri')); },
  async smoke(ev) { som('spray'); desenha(ev.snap); if (ev.n < 0) salto(lugar('hero:' + ev.side), 'Puf!', '#d8d3e3'); await pulo($('#fumaca')); await esp(140); },
  async power(ev) { som('altofalante'); desenha(ev.snap); pulo($('#poder')); an($('#eu'), [{ transform: 'none' }, { transform: 'scale(1.25) rotate(-4deg)', offset: .35 }, { transform: 'scale(1.25) rotate(3deg)', offset: .6 }, { transform: 'none' }], { duration: 700 }); await faixa(CLASSES[ev.snap.cls].power.name + '!', 700); },
  async copy(ev) { som('teclas'); desenha(ev.snap); await faixa('Copiado!', 520); }, async burn(ev) { desenha(ev.snap); if (ev.side === 'player') await faixa(`Mão cheia: ${CARDS[ev.id].name} foi para o descarte`, 900); },
  async turn(ev) { jaJogouCriatura = false; desenha(ev.snap); if (ev.side === 'player' && ev.snap.sides.player.turns > 1) { som('senha'); await faixa('Sua vez', 480); } else await esp(320); },
};
const compra = c => { c.novo = false; return an(c.el, [{ transform: 'translate(1712px,960px) rotate(-25deg) scale(.35) rotateY(180deg)' }, { transform: 'translate(1450px,780px) rotate(-8deg) scale(.68)', offset: .5 }, { transform: c.el.style.transform }], { duration: 440, easing: SAI }); };

/* ---------- luta ---------- */
const CH = { ratos: ['rato', 'Bando de ratos', 'Enche a mesa de ratos fracos.', 'porao'], lobo: ['loboveloz', 'Ataque rápido', 'Bate forte, mas aguenta pouco.', 'patio'], slime: ['slimemedio', 'Muro de gosma', 'Enche a mesa de corpos que se dividem ao morrer.', 'esgoto'], goblins: ['ladrao', 'Ladrões esquivos', 'Atacam você mesmo com a sua mesa cheia.', 'penhor'], esqueletos: ['ossudo', 'Sacrifício', 'Troca os fracos por cavaleiros fortes.', 'cemiterio'], cogumelo: ['mofo', 'Esporos', 'Enfraquece suas criaturas aos poucos.', 'horta'], bruxa: ['raio', 'Praga', 'Causa 1 de dano a você no fim do turno em que usar magia.', 'brejo'], troll: ['trollzinho', 'Regeneração', 'Recupera 2 de vida por turno se tiver uma criatura em campo.', 'ponte'], alfa: ['loboalfa', 'Instinto', 'A primeira criatura que joga em cada turno já ataca.', 'bosque'] };
const chefe = (id, at = '') => id === 'ratos' ? `<img class="novo" src="${RATOS}" alt="" draggable="false" ${at}>` : img('heroi_' + id, 1, at);
const ICP = { cacador: '<path class="o" style="stroke-width:4" fill="#ff7a59" d="M26 45l12-2 28-15c5 10 7 30 3 44L39 61l-12-1c-3-5-3-10-1-15z"/><path class="o" style="stroke-width:4" fill="#e0a63a" d="M34 61l5 16h9l-4-14z"/><path class="f" style="stroke:#ffe6a3;stroke-width:4" d="M77 36l7-5M80 50h8M77 64l7 5"/>', shinobi: '<path class="o" style="stroke-width:4" fill="#d8d3e3" d="M38 28c10-2 13 8 11 20-1 9-13 9-15 0-2-9-2-18 4-20zM35 58h13c1 8-12 9-13 0z"/><path class="o" style="stroke-width:4" fill="#8fe3ff" d="M64 40c10-2 13 8 11 20-1 9-13 9-15 0-2-9-2-18 4-20zM61 70h13c1 8-12 9-13 0z"/>', hacker: '<path class="o" style="stroke-width:4" fill="#4fb286" d="M27 26h34v40H27z"/><path class="o" style="stroke-width:4" fill="#c6f27a" d="M42 38h35v40H42z"/><path class="f" style="stroke-width:4" d="M50 50h19M50 59h19M50 68h12"/>' };
const vidaMax = () => playerHp(run.round) + run.passives.reduce((n, i) => n + (PASSIVES[i].extraHp || 0), 0);
function comeca() {
  ger++; const g = ger, id = enemyOf(run), E = ENEMIES[id]; b = createBattle({ deck: run.deck, enemyId: id, passives: run.passives, cls: run.cls, seed: battleSeed(run), record: true });
  sel = null; golpe = null; vagaJogada = null; busy = true; foco(null); dica(''); for (const k of [...U.keys()]) tiraU(k); for (const c of M.values()) c.el.remove(); M.clear(); document.querySelectorAll('.salto,.pap,.vaga,.faixa,.arremesso').forEach(e => e.remove());
  $('#cena').innerHTML = cena(CH[id][3], CENA); $('#prog h1').textContent = TITULOS[id]; $('#pedido').textContent = E.mission; $('#rplaca').textContent = E.name; $('#rival .figc').innerHTML = chefe(id); $('#rival').classList.toggle('inteiro', id === 'ratos'); $('#rival').setAttribute('aria-label', E.name);
  $('#eu .plaq').textContent = CLASSES[run.cls].name; $('#eu .aro').innerHTML = run.cls === 'cacador' ? `<img src="${ROSTO}" alt="" draggable="false">` : quadro('heroi_' + run.cls); $('#poder .ic').innerHTML = ICP[run.cls]; $('#arma').dataset.uid = $('#campo-eu').dataset.uid = $('#campo-ri').dataset.uid = '';
  const P = $('#passivas'); P.innerHTML = ''; const add = (i, x, y) => { const e = document.createElement('button'); e.className = 'extra'; e.style.cssText = `left:${x}px;top:${y}px`; e.innerHTML = quadro('p_' + i); e.setAttribute('aria-label', PASSIVES[i].name); P.append(e); dicaObj(e, () => [PASSIVES[i].name, PASSIVES[i].text, x, 740]); };
  [CLASSES[run.cls].passive, ...run.passives].forEach((i, k) => add(i, 166 + k * 70, 886)); $('#hab').innerHTML = `<span class="disco">${quadro(CH[id][0])}</span><b>${CH[id][1]}</b>`; $('#hab').setAttribute('aria-label', `${CH[id][1]}: ${CH[id][2]}`); jaJogouCriatura = false;
  for (let i = 0; i < 3; i++) { const v = document.createElement('button'); v.className = 'vaga'; v.style.cssText = `left:${XS.player[i] - 125}px;top:${YS.player - 52}px`; v.setAttribute('aria-label', 'Coluna ' + (i + 1)); v.onclick = e => { if (e.detail === 0 && sel) solta({ vaga: i }); }; st.append(v); }
  desenha(foto()); const troca = new Set(), H = b.sides.player.hand, T = $('#troca');
  T.innerHTML = `<div class="cx"><h2>Sua mão inicial</h2><p>Clique nas cartas que quer trocar. Só dá para trocar uma vez.</p><div class="grade">${H.map(c => mini(c.id, H.length > 4 ? .8 : .95, `data-u="${c.uid}" aria-pressed="false"`)).join('')}</div><button class="btn">Começar a luta</button></div>`; T.className = 'on'; T.querySelector('.btn').focus({ preventScroll: true });
  T.onclick = async e => { const c = e.target.closest('.mc'); if (c) { const u = +c.dataset.u; troca.has(u) ? troca.delete(u) : troca.add(u); c.classList.toggle('vai'); c.setAttribute('aria-pressed', troca.has(u)); T.querySelector('.btn').textContent = troca.size ? `Trocar ${troca.size} e começar` : 'Começar a luta'; return; }
    if (!e.target.closest('.btn')) return; T.className = ''; T.onclick = null; mulligan(b, [...troca]); desenha(b.events[0].snap); const l = [...M.values()]; l.forEach(c => { c.el.style.opacity = 0; }); for (const c of l) { if (g !== ger) return; c.el.style.opacity = ''; som('papel'); compra(c); await esp(110); } await esp(300); if (g === ger) faz(() => {}); };
}
function fim() { const g = ger, p = b.sides.player, won = b.winner === 'player'; busy = true; marcas(); (won ? winBattle : loseBattle)(run, { enemyId: b.enemyId, won, turns: p.turns, hp: Math.max(0, p.hp), reason: b.endReason }); salva(); setTimeout(() => g === ger && vai(won ? (run.stage === 'vitoria' ? 'final' : 'vitoria') : 'derrota'), calma ? 50 : 700); }

/* ---------- salvamento ---------- */
const salva = () => saveRun(run), salvaRun = loadRun;
const jaJogou = () => { try { return !!localStorage.getItem('guild-for-hire.run'); } catch { return false; } };

/* ---------- telas ---------- */
const fundo = k => `<svg class="fundo" viewBox="-960 -540 3840 2160">${cena(k, CENA)}</svg>`;
const quem = () => run.cls === 'cacador' ? `<img src="${HER}" alt="Caçador" class="heroi" style="position:absolute;left:210px;top:150px;height:820px">` : `<div class="pau" style="left:230px;top:905px;width:560px"></div>${img('heroi_' + run.cls, 1, 'style="position:absolute;left:200px;top:300px;width:620px"')}`;
// Esteira de missões: as fichas chegam pela esquerda até a rodada atual parar no lugar.
const passos = () => `<svg class="esteira" viewBox="0 0 800 118"><defs><clipPath id="ce"><rect x="26" y="-20" width="748" height="140"/></clipPath></defs><path class="o" fill="#5b3a4a" d="M150 92h34l8 60h-50zM616 92h34l8 60h-50z"/><rect class="o" x="12" y="62" width="776" height="44" rx="22" fill="#45456f"/><path class="lona" d="M34 68H766" stroke="#77708f" stroke-width="12" stroke-dasharray="26 14"/><path class="lona2" d="M766 100H34" stroke="#2f2a55" stroke-width="8" stroke-dasharray="26 14"/>${[34, 217, 400, 583, 766].map(x => `<g class="roda"><circle cx="${x}" cy="84" r="15" class="o" style="stroke-width:4" fill="#e0a63a"/><path d="M${x - 9} 84h18M${x} 75v18" class="f"/></g>`).join('')}<g clip-path="url(#ce)"><g class="fichas">${[140, 400, 660].map((x, i) => { const r = run.round - 1; return `<g transform="translate(${x} ${i === r ? 30 : 38})"><path class="o" fill="${i < r ? '#4fb286' : i === r ? '#f4be3f' : '#77708f'}" d="${i === r ? 'M-46-32h92v62h-92z' : 'M-34-24h68v46h-68z'}"/><path d="M${i === r ? '-46 -14h92' : '-34 -10h68'}" class="f"/>${i < r ? '<path d="M-11 6l8 9 15-17" class="f" style="stroke-width:7"/>' : `<text y="${i === r ? 20 : 14}" text-anchor="middle" font-family="Gra" font-weight="800" font-size="${i === r ? 38 : 26}" fill="#1a1020">${i + 1}</text>`}</g>`; }).join('')}</g></g></svg>`;
const lutas = () => `<div class="lutas">${run.stats.map(s => `<div class="${s.won ? '' : 'mal'}"><i>${s.enemyId === 'ratos' ? `<div class="quadro sol"><img src="${RATOS}" alt="" style="object-fit:cover;object-position:50% 22%"></div>` : quadro('heroi_' + s.enemyId)}</i><b>${ENEMIES[s.enemyId].name}</b><span>${s.won ? 'Vitória' : s.reason === 'deck' ? 'Baralho vazio' : 'Derrota'}<br>${s.turns} ${s.turns > 1 ? 'turnos' : 'turno'}</span></div>`).join('')}</div>`;
const desfecho = (t, p, bt, a) => `${fundo('guilda')}<div class="chao" style="left:270px;top:920px;width:520px;height:80px"></div>${quem()}<h1 style="left:960px;top:${t.length > 19 ? 170 : 250}px;width:880px;font-size:92px">${t}</h1><p style="left:964px;top:${t.length > 19 ? 385 : 370}px;width:780px">${p}</p>${lutas()}<button class="btn" data-a="${a}" style="left:960px;top:840px">${bt}</button>`;
let cls = 'cacador';
const TELA = {
  menu: () => { const s = salvaRun(); return `${fundo('guilda')}${img('entregadora', 1, 'style="position:absolute;left:850px;top:160px;width:300px"')}<div class="pau" style="left:1570px;top:432px;width:290px"></div>${img('orc', 1, 'style="position:absolute;left:1560px;top:134px;width:310px"')}<div class="chao" style="left:1190px;top:905px;width:330px;height:66px"></div><img class="heroi" src="${HER}" alt="" style="left:1110px;top:130px;height:840px"><div class="chao" style="left:1540px;top:930px;width:300px;height:58px"></div><img class="heroi" src="${GOB}" alt="" style="animation-delay:-1.4s;left:1500px;top:575px;width:360px">
<div class="logo">Guild<br><span>for</span> Hire</div><p style="left:136px;top:530px;width:640px;font-size:27px">A guilda invocou os heróis errados. As missões continuam as mesmas.</p><div class="pend">${s ? `<button class="btn gr" data-a="continua">Continuar: rodada ${s.round}, ${CLASSES[s.cls].name}</button>` : ''}<button class="btn ${s ? 'sec' : 'gr'}" data-a="nova">Nova run</button><button class="btn sec" data-a="regras">Como jogar</button></div>`; },
  heroi: () => { const h = CLASSES[cls], P = PASSIVES[h.passive]; return `${fundo('guilda')}<h1 style="left:0;right:0;top:32px;text-align:center">Quem aceita o serviço?</h1>${Object.keys(CLASSES).map((k, i) => `<button class="nicho ${k === cls ? 'sim' : ''}" aria-pressed="${k === cls}" data-a="ver" data-v="${k}" style="left:${120 + i * 580}px;--c:${{ cacador: '#2f6b57', shinobi: '#b8433a', hacker: '#2a8796' }[k]}"><div class="quem">${k === 'cacador' ? `<img src="${HER}" alt="">` : `<div class="pau" style="left:42px;bottom:-14px;width:420px"></div>${img('heroi_' + k, 1, 'class="busto"')}`}</div><div class="plaq">${CLASSES[k].name}</div></button>`).join('')}
<div class="info" style="left:120px;top:832px;width:400px"><b>${h.name}</b>${h.pitch}</div><div class="info" style="left:560px;top:832px;width:430px"><b>${P.name}</b>${P.text}</div><div class="info" style="left:1030px;top:832px;width:430px"><b>${h.power.name}</b>${h.power.text} Libera com ${h.power.req} ${h.power.reqText}.</div>
<button class="btn" data-a="contrata" style="left:1520px;top:824px;width:280px">Contratar</button><button class="btn sec men" data-a="baralho" style="left:1520px;top:918px;width:280px">Ver baralho</button><button class="btn sec men" data-a="menu" style="left:1520px;top:996px;width:280px">Voltar</button>`; },
  missao: () => { const id = enemyOf(run), E = ENEMIES[id], c = CH[id], novo = id === 'ratos'; return `${fundo(c[3])}<div class="veu"></div>${passos()}<div class="pedido"><h1>${TITULOS[id]}</h1><div class="car">${E.mission}</div><div class="hab"><div class="obj">${quadro(c[0])}</div><div><b>${c[1]}</b>${c[2]}</div></div><div class="acoes"><button class="btn" data-a="luta">Aceitar missão</button><button class="btn sec men" data-a="baralho">Ver baralho</button></div></div>
${novo ? `<div class="chao" style="left:120px;top:950px;width:700px;height:90px"></div><img class="chefao" src="${RATOS}" alt="${E.name}" style="left:125px;top:85px;height:925px">` : `<div class="caixa" style="left:130px;top:215px;width:610px;height:610px;transform:rotate(-4deg)">${quadro('heroi_' + id)}</div>`}<div class="nomec" style="top:${novo ? 905 : 800}px"><i>${us('cera')}<span class="num">${E.hp}</span></i>${E.name}</div>`; },
  vitoria: () => { const s = run.stats.at(-1); return desfecho('Missão cumprida!', `${ENEMIES[s.enemyId].name} aceitou os termos. A guilda já descontou a parte dela.`, 'Receber pagamento', 'segue'); },
  derrota: () => desfecho('Missão fracassada', run.stats.at(-1).reason === 'deck' ? 'Você comprou o quinto Quebra-Galho. Contrato rescindido por falta de pessoal.' : 'Contrato rescindido. O próximo da fila já foi chamado.', 'Voltar ao balcão', 'menu'),
  final: () => desfecho('Três serviços cumpridos!', 'Faltam sete para quitar a dívida da guilda, mas o protótipo termina aqui.', 'Voltar ao balcão', 'menu'),
  pacotes: () => `${fundo('guilda')}<h1 style="left:0;right:0;top:36px;text-align:center">Escolha seu pagamento</h1><p style="left:0;right:0;top:112px;text-align:center">Todas as cartas do pacote entram no seu baralho, que tem ${run.deck.length}.</p>${run.offer.map((p, i) => `<div class="pac" style="left:${70 + i * 610}px"><div class="env"></div><div class="leq">${p.cards.map((id, j) => mini(id, .6, `data-j="${j}"`).replace('style="', `style="left:${j * 178 + 12}px;top:${j === 1 ? 112 : 134}px;transform:rotate(${(j - 1) * 4}deg);`)).join('')}</div><div class="plaq">${CLASSES[run.cls].archetypes[p.arch]}</div><button class="btn" data-a="leva" data-v="${i}">Levar este</button></div>`).join('')}<button class="btn sec men" data-a="recusa" style="left:960px;top:930px;translate:-50% 0;white-space:nowrap">${run.deck.length > MIN_DECK ? 'Recusar e remover 1 carta do baralho' : 'Recusar os três'}</button>`,
  passiva: () => `${fundo('guilda')}<h1 style="left:0;right:0;top:60px;text-align:center">Escolha uma passiva</h1><p style="left:0;right:0;top:142px;text-align:center">Vale até o fim da run.</p>${run.offer.map((k, i) => `<button class="rel" data-a="pass" data-v="${i}" style="left:${205 + i * 540}px"><div class="obj">${quadro('p_' + k)}</div><b>${PASSIVES[k].name}</b><span>${PASSIVES[k].text}</span></button>`).join('')}`,
};
const T_ = $('#tela');
function pinta(n) {
  const luta = n === 'luta'; T_.hidden = luta; $('#sair').hidden = !['luta', 'missao', 'pacotes', 'passiva'].includes(n); [...st.children].forEach(e => { if (!['tela', 'insp', 'cartas', 'pasta', 'som', 'sair'].includes(e.id)) e.inert = !luta; }); if (luta) return comeca(); ger++; T_.innerHTML = `<div class="pal">${TELA[n]()}</div>`;
  const P = (q, k, o) => T_.querySelectorAll(q).forEach((e, i) => e.animate(k, { fill: 'backwards', duration: calma ? 1 : 520, delay: calma ? 0 : i * 130 + (o || 150), easing: 'cubic-bezier(.34,1.4,.64,1)' }));
  const S = { vitoria: 'carimbo', final: 'carimbo', derrota: 'lampada', pacotes: 'maquina', passiva: 'maquina' }[n]; if (S) setTimeout(som, 350, S);
  if (n === 'pacotes') P('.pac', [{ transform: 'translateY(-900px) rotate(5deg)' }, { transform: 'none' }], 250); if (n === 'passiva') P('.rel', [{ transform: 'translateY(-900px)' }, { transform: 'none' }], 250);
  if (n === 'missao') { if (!calma) { const o = { duration: 1900, delay: 250, easing: 'cubic-bezier(.3,.1,.25,1)', fill: 'backwards' }, D = run.round === 1 ? 800 : 260; T_.querySelector('.fichas').animate([{ transform: `translateX(${-D}px)` }, { transform: 'none' }], o); for (const q of ['.lona', '.lona2']) T_.querySelector(q).animate([{ strokeDashoffset: D }, { strokeDashoffset: 0 }], o); T_.querySelectorAll('.roda').forEach(x => x.animate([{ transform: `rotate(${-D * 3.8}deg)` }, { transform: 'none' }], o)); } P('.pedido', [{ transform: 'scale(1.5) rotate(8deg)', opacity: 0 }, { transform: 'rotate(-1.2deg)', opacity: 1 }], 200); P('.chefao', [{ transform: 'translateX(-700px) rotate(-8deg)' }, { transform: 'none' }], 420); P('.caixa', [{ transform: 'translateX(-700px) rotate(-14deg)' }, { transform: 'rotate(-4deg)' }], 420); P('.nomec', [{ transform: 'translateX(-50%) scale(0) rotate(-14deg)' }, { transform: 'translateX(-50%) rotate(-2deg)' }], 820); }
  if (['vitoria', 'derrota', 'final'].includes(n)) P('h1', [{ transform: 'scale(2.6) rotate(14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 250); if (n === 'menu') P('.logo', [{ transform: 'scale(1.7) rotate(9deg)', opacity: 0 }, { transform: 'rotate(-3deg)', opacity: 1 }], 60);
}
let indo = false;
async function vai(n) { if (indo) return; indo = true; som('pasta'); $('#tip').style.opacity = 0; const p = $('#pasta'), [a, c] = p.children, d = { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }; p.style.display = 'block'; an(a, [{ transform: 'translateY(-101%) rotate(-2deg)' }, { transform: 'none' }], d); await an(c, [{ transform: 'translateY(101%) rotate(-2deg)' }, { transform: 'none' }], d); pinta(n); await esp(90); an(a, [{ transform: 'none' }, { transform: 'translateY(-101%) rotate(2deg)' }], d); await an(c, [{ transform: 'none' }, { transform: 'translateY(101%) rotate(2deg)' }], d); p.style.display = 'none'; p.getAnimations({ subtree: true }).forEach(x => x.cancel()); indo = false; }
const segue = () => vai({ missao: 'missao', pacote: 'pacotes', passiva: 'passiva' }[run.stage]);
const fechaCartas = () => { $('#cartas').className = ''; };
function abre(tit, sub, corpo, bt = 'Fechar') { const c = $('#cartas'); c.innerHTML = `<div class="cx"><h2>${tit}</h2><p>${sub}</p>${corpo}<button class="btn sec" data-a="fecha">${bt}</button></div>`; c.className = 'on'; c.querySelector('.btn:last-child').focus(); }
function grade(deck, rem) { const q = {}; deck.forEach(x => { q[x] = (q[x] || 0) + 1; }); const ids = Object.keys(q).sort((x, y) => CARDS[x].cost - CARDS[y].cost || CARDS[x].name.localeCompare(CARDS[y].name)), s = ids.length > 14 ? .48 : ids.length > 7 ? .6 : .66; return `<div class="grade" ${s === .6 ? 'style="padding:0 90px"' : ''}>${ids.map(id => mini(id, s, rem ? `data-a="tira" data-v="${id}"` : '', q[id])).join('')}</div>`; }
const ACT = {
  nova() { cls = 'cacador'; vai('heroi'); }, continua() { run = salvaRun(); segue(); }, menu: () => vai('menu'), ver(v) { cls = v; T_.innerHTML = `<div class="pal">${TELA.heroi()}</div>`; T_.querySelector('.nicho.sim').focus({ preventScroll: true }); },
  contrata() { const primeira = !jaJogou(); run = newRun(Math.floor(Math.random() * 2 ** 31), cls); if (primeira) run.enemies[0] = 'ratos'; salva(); segue(); },
  luta: () => vai('luta'), segue, leva(i) { takePack(run, +i); salva(); segue(); }, recusa() { if (run.deck.length > MIN_DECK) abre('Remover 1 carta', 'Clique na carta que sai do baralho até o fim da run.', grade(run.deck, true), 'Voltar aos pagamentos'); else { refusePack(run, null); salva(); segue(); } },
  tira(id) { refusePack(run, run.deck.indexOf(id)); salva(); fechaCartas(); segue(); }, pass(i) { takePassive(run, +i); salva(); segue(); },
  baralho() { const d = T_.querySelector('.nicho') ? CLASSES[cls].deck : run.deck; abre(T_.querySelector('.nicho') ? `Baralho inicial: ${CLASSES[cls].name}` : 'Seu baralho', `${d.length} cartas. Clique em uma para ver de perto.`, grade(d)); }, fecha: fechaCartas,
  sair() { fechaCartas(); if (sel) cancela(); vai('menu'); },
  regras() { abre('Como jogar', '', `<div class="regras"><div><b>Vencer</b>Zere a vida do chefe antes que ele zere a sua.</div><div><b>Mesa vazia</b>O herói só pode ser atacado se não houver criaturas do lado dele. Esquivo e magias ignoram isso.</div><div><b>Mana</b>Sobe 1 por turno, até 7. O que sobra não passa para o próximo turno.</div><div><b>Criaturas</b>Cada lado tem três colunas. Uma criatura espera um turno para atacar.</div><div><b>Jogar e atacar</b>Arraste, ou clique na carta ou criatura e depois no alvo. Com a arma, clique no seu retrato. Esc cancela.</div><div><b>Teclado</b>1 a 7 escolhem a carta da mão. E encerra o turno, M liga ou desliga o som e Esc abre a saída.</div><div><b>Ver de perto</b>Clique com o botão direito em qualquer carta.</div><div><b>Fim do baralho</b>Cada compra vira um Quebra-Galho 1/1. Quem comprar o quinto perde.</div><div><b>Encerrar turno</b>Toque a sineta ou aperte E.</div></div>`); },
};
for (const q of ['#tela', '#cartas']) $(q).addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (x) { if (!indo) ACT[x.dataset.a](x.dataset.v); } else { const c = e.target.closest('.mc'); if (c) insp(c.dataset.c); } });
for (const q of ['#tela', '#cartas', '#troca']) $(q).addEventListener('contextmenu', e => { const c = e.target.closest('.mc'); if (c) { e.preventDefault(); insp(c.dataset.c); } });
dicaObj($('#poder'), () => { const p = CLASSES[b.cls].power, s = V.sides.player.power; return [p.name, `${p.text} ${s.progress < p.req ? `Faltam: ${s.progress} de ${p.req} ${p.reqText}.` : s.cooldown ? `Volta em ${s.cooldown} ${s.cooldown > 1 ? 'turnos' : 'turno'}.` : 'Pronto para usar.'}`, 490, 560]; });
dicaObj($('#hab'), () => { const c = CH[b.enemyId]; return [c[1], c[2], 1200, 290]; });
dicaObj($('#deck'), () => { const p = V.sides.player; return ['Seu baralho', `${p.deck.length} cartas restantes.${p.fatigue ? ` Quebra-Galho ${p.fatigue} de ${FATIGUE_LIMIT}.` : ''}`, 1440, 800]; });
dicaObj($('#descarte'), () => ['Descarte', `${V.sides.player.discard.length} cartas.`, 1560, 800]); dicaObj($('#rivaldeck'), () => { const e = V.sides.enemy; return ['Baralho do chefe', `${e.deck.length} cartas no baralho e ${e.hand.length} na mão.${e.fatigue ? ` Quebra-Galho ${e.fatigue} de ${FATIGUE_LIMIT}.` : ''}`, 470, 110]; });
dicaObj($('#fumaca'), () => ['Fumaça', KEYWORDS.Fumaça, 40, 560]);
for (const [q, f] of [['#arma', () => V.sides.player.weapon], ['#campo-eu', () => V.sides.player.field], ['#campo-ri', () => V.sides.enemy.field]]) { const E = $(q); E.addEventListener('pointerenter', () => { const c = f(); if (c && !sel) foco(c.id); }); E.addEventListener('pointerleave', () => { if (!sel) foco(null); }); E.addEventListener('contextmenu', e => { e.preventDefault(); const c = f(); if (c) insp(c.id); }); }
addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#insp').className) $('#insp').className = ''; else if ($('#cartas').className) fechaCartas(); else if (sel) cancela(); else if (!$('#sair').hidden && !indo) $('#sair').click(); } if (e.key.toLowerCase() === 'e' && !e.ctrlKey && !e.metaKey && !e.repeat && T_.hidden) $('#sineta').click(); if (/^[1-7]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat) escolhe(+e.key - 1); if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey && !e.repeat && temSom) $('#som').click(); });
addEventListener('contextmenu', e => { e.preventDefault(); if (sel) cancela(); });
addEventListener('pointermove', e => { if (!calma && e.pointerType !== 'touch') $('#cena').style.translate = `${(e.clientX / innerWidth - .5) * -12}px ${(e.clientY / innerHeight - .5) * -6}px`; });
function ajusta() { ESC = Math.min(innerWidth / 1920, innerHeight / 1080); const r = document.documentElement.style; r.setProperty('--s', ESC); r.setProperty('--t', Math.min(1.3, Math.max(1, .86 / ESC))); if (V && T_.hidden) mao(); }
$('#sair').onclick = () => { if (indo) return; if (!T_.hidden) return ACT.sair(); const c = $('#cartas'); if (sel) cancela(); c.innerHTML = '<div class="cx"><h2>Voltar ao menu?</h2><p>Sua run fica salva, mas esta luta recomeça do início.</p><div class="dupla"><button class="btn sec" data-a="sair">Voltar ao menu</button><button class="btn" data-a="fecha">Continuar lutando</button></div></div>'; c.className = 'on'; c.querySelector('.btn:last-child').focus({ preventScroll: true }); };
const mostraSom = () => { const e = $('#som'); e.hidden = !temSom; e.classList.toggle('mudo', estaMudo()); e.setAttribute('aria-pressed', !estaMudo()); };
$('#som').onclick = () => { alternaSom(); mostraSom(); som('caneta'); }; mostraSom();
addEventListener('click', e => { if (e.target.closest('.btn,.nicho,.rel,#troca .mc')) som('caneta'); }, true);
addEventListener('resize', ajusta); ajusta(); pinta('menu');
