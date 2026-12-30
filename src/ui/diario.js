// Histórico da luta: junta os eventos do motor em jogadas (quem fez, em quem, o que deu) e desenha cada uma com os desenhos das cartas. Só lê os eventos, não muda a luta.
// Regra: nada que o jogador não possa saber. Carta que entra na mão do inimigo não tem nome, e passiva secreta só aparece depois de se revelar.
import { t } from '../idiomas/index.js';
import { CARDS } from '../data/cards/index.js';
import { PASSIVES } from '../data/passives/index.js';

const MAX = 250; // jogadas guardadas; as mais antigas saem primeiro
const LADOS = ['player', 'enemy'];
// O começo da frase de cada tipo de jogada: quando é você e quando é outro. O verbo muda em alguns idiomas.
const QUEM = {
  joga: (eu, N, l, chefe) => (eu ? t('Você jogou {0}', N(l.a)) : t('{0} jogou {1}', chefe, N(l.a))), lanca: (eu, N, l, chefe) => (eu ? t('Você lançou {0}', N(l.a)) : t('{0} lançou {1}', chefe, N(l.a))),
  ataca: (eu, N, l) => (l.a === 'hero:player' ? (l.w ? t('Você atacou com {0}', N(l.w)) : t('Você atacou')) : l.w ? t('{0} atacou com {1}', N(l.a), N(l.w)) : t('{0} atacou', N(l.a))),
  poder: () => t('Você usou o poder'), compra: (eu, N, l) => (l.a === 'hero:player' ? t('Você comprou') : t('{0} comprou', N(l.a))), passiva: (eu, N, l) => t('Passiva: {0}', N(l.a)),
};
// Alvo ou autor: 'hero:player', 'hero:enemy', 'c:<carta>', 'p:<passiva>' ou 'mao' (carta escondida).
export const nomeDe = (k, chefe) => (k === 'hero:player' ? t('Você') : k === 'hero:enemy' ? chefe : k === 'mao' ? t('carta escondida') : k[0] === 'p' ? PASSIVES[k.slice(2)].name : CARDS[k.slice(2)].name);

export function novoDiario(salvo) {
  const linhas = salvo?.linhas ?? [], quem = new Map(); // quem: uid -> carta, para achar o nome de quem já saiu de campo
  let ativou = salvo?.ativou ?? null, passo = 0, visto = 0, atual = null, turno = 0; // passo: conta os eventos; cada pedaço só aparece depois do evento dele
  const arte = u => (typeof u === 'string' ? u : quem.has(u) ? 'c:' + quem.get(u) : null);
  // Uma jogada nova. l: lado; k: tipo; a: quem fez; r: resultados, um por alvo.
  const abre = (k, l, a) => { atual = { t: turno, k, l, a, r: [], n: passo }; linhas.push(atual); if (linhas.length > MAX) linhas.shift(); return atual; };
  // Resultado em um alvo. O mesmo alvo soma na mesma figura.
  const em = (u, soma = {}) => {
    const q = arte(u); if (!q) return; const L = atual ?? abre('outro', turno < 0 ? 'enemy' : 'player', null);
    let r = L.r.find(x => x.u === u); if (!r) { r = { u, q, n: passo }; L.r.push(r); }
    for (const [c, v] of Object.entries(soma)) if (c === 'd' || c === 'v') r[c] = (r[c] || 0) + v; else if (c === 'x') r.x = [...new Set([...(r.x || []), v])].slice(-3); else r[c] = v;
  };
  const nota = x => { const L = atual ?? abre('outro', turno < 0 ? 'enemy' : 'player', null); (L.x ??= []).push({ x, n: passo }); };
  const FAZ = {
    turn: () => { atual = null; },
    play: ev => { abre('joga', ev.side, 'c:' + ev.id); for (const u of ev.targets || []) em(u); },
    cast: ev => { abre('lanca', ev.side, 'c:' + ev.id); for (const u of ev.targets || []) em(u); },
    power: () => { abre('poder', 'player', 'hero:player'); },
    attack: ev => { const a = arte(ev.uid), s = ev.snap.sides; abre('ataca', ev.uid === 'hero:player' || s.player.board.some(c => c.uid === ev.uid) ? 'player' : 'enemy', a ?? 'hero:enemy'); atual.u = ev.uid; const w = String(ev.uid).startsWith('hero') && s[ev.uid.slice(5)].weapon; if (w) atual.w = 'c:' + w.id; em(ev.target); },
    damage: ev => { for (const h of ev.hits) if (h.n > 0) em(h.target, { d: h.n }); },
    heal: ev => em(ev.target, { v: ev.n }),
    death: ev => { for (const u of ev.uids) em(u, { m: 1 }); },
    summon: ev => { if (!(atual?.k === 'joga' && atual.a === arte(ev.uid) && !atual.s)) em(ev.uid, { e: 1 }); else atual.s = 1; },
    buff: ev => { if (/^\+|^[A-Za-zÀ-ú ]+$/.test(ev.text2 || '')) em(ev.target, { x: ev.text2 }); },
    poison: ev => em(ev.target, { x: t('Veneno +{0}', ev.n) }), venom: ev => em(ev.target, { x: t('Veneno') }),
    mute: ev => em(ev.target ?? ev.uid, { x: t('calada') }), invert: ev => em(ev.target, { x: t('inverteu') }), block: ev => em(ev.target, { x: t('bloqueou') }), immune: ev => em('hero:' + ev.side, { x: t('imune') }),
    petrify: ev => em(ev.target, { x: !ev.sono ? t('pedra') : ev.sono === 'sono' ? t('dormiu') : t('distraída') }),
    capture: ev => em(ev.uid, { x: t('capturada') }), cross: ev => em(ev.uid, { x: ev.lured ? t('mudou de lado') : t('voltou') }), bounce: ev => em(ev.uid, { x: t('saiu de campo') }), mine: ev => em(ev.target, { x: t('mina') }),
    smoke: ev => em('hero:' + ev.side, { x: ev.n > 0 ? t('Fumaça +{0}', ev.n) : t('Fumaça anulou') }),
    draw: ev => {
      const dele = ev.side === 'enemy', c = !dele && ev.snap.sides.player.hand.find(x => x.uid === ev.uid), q = c ? 'c:' + c.id : 'mao';
      if (!atual || (atual.k === 'compra' && atual.l !== ev.side)) abre('compra', ev.side, 'hero:' + ev.side);
      const r = atual.r.find(x => x.q === q && x.c); if (r && dele) r.c++; else atual.r.push({ q, c: 1, n: passo });
    },
    discard: ev => { (atual ?? abre('outro', ev.side, null)).r.push({ q: 'c:' + ev.id, x: [t('descartada')], n: passo }); },
    remove: ev => { for (const id of ev.ids) (atual ?? abre('outro', ev.side, null)).r.push({ q: 'c:' + id, x: [t('removida do descarte')], n: passo }); },
    mill: ev => { (atual ?? abre('outro', ev.side, null)).r.push({ q: 'c:' + ev.id, x: [t('do baralho para o descarte')], n: passo }); }, bury: ev => { for (const id of ev.ids) (atual ?? abre('outro', ev.side, null)).r.push({ q: 'c:' + id, x: [t('entrou no descarte')], n: passo }); }, gossip: ev => { (atual ?? abre('outro', ev.side, null)).r.push({ q: 'c:' + ev.id, x: [t('entrou no descarte')], n: passo }); },
    revive: ev => em(ev.uid, { x: t('voltou do descarte') }),
    burn: ev => atual?.r.push({ q: ev.side === 'player' ? 'c:' + ev.id : 'mao', x: [t('mão cheia')], n: passo }),
  };
  const MUDOS = new Set(['turn', 'end', 'field', 'arrow', 'paw', 'boom', 'stress', 'copy']); // só animação, ou já dito por outro evento
  return {
    // Anota um evento. Fica escondido até a animação dele acontecer (mostrou).
    anota(ev) {
      const { snap } = ev; passo++; for (const s of LADOS) for (const l of [snap.sides[s].board, snap.sides[s].discard]) for (const c of l) quem.set(c.uid, c.id);
      const vez = snap.active === 'enemy' ? -snap.sides.enemy.turns : snap.sides.player.turns; if (vez !== turno) { turno = vez; atual = null; }
      const agora = {};
      for (const s of LADOS) for (const [id, n] of Object.entries(snap.sides[s].ativou || {})) { agora[s + id] = n; if (ativou && n > (ativou[s + id] || 0) && PASSIVES[id] && !(PASSIVES[id].secret && !snap.sides.enemy.once.rise)) { const L = atual ?? abre('passiva', s, 'p:' + id); if (L.a !== 'p:' + id) L.r.push({ q: 'p:' + id, n: passo }); } }
      ativou = agora;
      if (FAZ[ev.t]) FAZ[ev.t](ev); else if (!MUDOS.has(ev.t) && (ev.text || ev.text2)) nota(ev.text || ev.text2);
      ev.ate = passo;
    },
    mostrou(ev) { if (ev.ate > visto) { visto = ev.ate; return true; } return false; },
    // Só o que já apareceu na mesa.
    linhas: () => linhas.filter(l => l.n <= visto).map(l => ({ ...l, r: l.r.filter(r => r.n <= visto), x: l.x?.filter(x => x.n <= visto).map(x => x.x) })),
    // O que volta do salvamento já foi visto.
    salvo: () => ({ linhas: linhas.map(l => ({ ...l, n: 0, r: l.r.map(r => ({ ...r, n: 0 })), ...(l.x && { x: l.x.map(x => ({ ...x, n: 0 })) }) })), ativou }),
  };
}

// A jogada em uma frase, para quem para o mouse em cima ou usa leitor de tela.
export function frase(l, chefe) {
  const N = k => nomeDe(k, chefe), res = l.r.map(r => `${N(r.q)}${r.c > 1 ? ` ×${r.c}` : ''}${[r.d && t('−{0} de vida', r.d), r.v && t('+{0} de vida', r.v), r.e && t('entrou em campo'), ...(r.x || []), r.m && t('morreu')].filter(Boolean).map(x => ' ' + x).join(',')}`);
  const autor = l.a && QUEM[l.k] ? QUEM[l.k](l.l === 'player', N, l, chefe) : '';
  return [[autor, res.join('; ')].filter(Boolean).join(': '), ...(l.x || []).map(x => x.replace(/\.$/, ''))].filter(Boolean).join('. ') + '.';
}
const SINAL = {
  joga: '<path d="M4 20h24"/><path class="c" d="M22 8l14 12-14 12z"/>', lanca: '<path class="c" d="M20 3l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>', poder: '<path class="c" d="M23 3L8 23h10l-3 14 17-21H21z"/>',
  ataca: '<path class="c" d="M33 4l3 3-19 21-5-5zM7 4L4 7l19 21 5-5z"/><path d="M8 23l9 9M10 30l-5 6M32 23l-9 9M30 30l5 6"/>', compra: '<path class="c" d="M8 6h18v26H8z"/><path d="M31 12v18M25 21h12"/>', passiva: '<path d="M4 20h24"/><path class="c" d="M22 8l14 12-14 12z"/>',
};
const CAVEIRA = '<svg class="morte" viewBox="0 0 40 40"><path class="c" d="M7 18a13 13 0 0 1 26 0c0 5-2 7-5 9v7H12v-7c-3-2-5-4-5-9z"/><path d="M14 18v2M26 18v2M18 34v-4M22 34v-4"/></svg>';
// figura(k): o desenho de cada autor ou alvo, feito pela tela.
export function desenhaDiario(linhas, chefe, figura) {
  const cheias = linhas.filter(l => (l.r.length || l.x?.length || !['outro', 'compra'].includes(l.k)) && !(l.k === 'compra' && l.l === 'enemy')); if (!cheias.length) return `<p>${t('Nada aconteceu ainda.')}</p>`;
  const fig = (k, dentro = '', cl = '') => `<span class="fig ${k[0] === 'p' ? 'med' : ''} ${cl}" ${k[0] === 'c' ? `data-hc="${k.slice(2)}"` : ''}>${figura(k)}${dentro}</span>`;
  let h = '', vez = null;
  for (const l of cheias) {
    if (l.t !== vez) { vez = l.t; h += `<h3 class="${vez < 0 ? 'dele' : ''}">${vez < 0 ? t('Turno de {0}', chefe) : vez ? t('Seu turno {0}', vez) : t('Começo da luta')}</h3>`; }
    const selos = r => `${r.d ? `<b class="menos">−${r.d}</b>` : ''}${r.v ? `<b class="mais">+${r.v}</b>` : ''}${r.c > 1 ? `<b class="mais">×${r.c}</b>` : ''}${r.m ? CAVEIRA : ''}${r.e ? '<b class="novo">+</b>' : ''}`, eu = l.u && l.r.find(r => r.u === l.u); // o que quem atacou levou de volta fica no desenho dele
    const res = l.r.filter(r => r !== eu).map(r => `<span class="res">${fig(r.q, selos(r), r.m ? 'morta' : '')}${r.x?.length ? `<small>${r.x.join(', ')}</small>` : ''}</span>`).join('');
    h += `<div class="jogada ${l.l === 'enemy' ? 'dele' : ''}" role="img" aria-label="${frase(l, chefe)}" data-hl>${l.a ? `${fig(l.a, eu ? selos(eu) : '', eu?.m ? 'morta' : '')}${l.w ? fig(l.w, '', 'mini') : ''}` : ''}${l.a && (res || l.k !== 'joga') && SINAL[l.k] ? `<svg class="sinal" viewBox="0 0 40 40">${SINAL[l.k]}</svg>` : ''}${res}${l.x?.length ? `<small class="nota-h">${l.x.join(' ')}</small>` : ''}</div>`;
  }
  return h;
}
