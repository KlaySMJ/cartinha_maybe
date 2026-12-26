// Jogador automático do simulador. Planeja o turno inteiro e pensa na resposta do inimigo.
//   1. Procura sequências de jogadas, guardando só as mais promissoras a cada passo (busca em feixe).
//   2. Para as melhores, simula o turno do inimigo algumas vezes, com mão e baralho dele embaralhados: não espia nada.
//   3. Executa a melhor. Se algo aleatório sair diferente do previsto, planeja de novo.
import { readFileSync } from 'node:fs';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { act, attackTargets, canAttack, canHeroAttack, canOffer, find, getAtk, getWeaponAtk, hasKw, heroAttackTargets, openSlots, validTargets, whyNotPlay, whyNotPower } from '../src/engine/battle/index.js';
import { enemyTurn, value } from '../src/engine/ai/index.js';
import { shuffle } from '../src/engine/rng.js';
import { useShop, whyNotShop } from '../src/engine/run/shop.js';

export const NIVEIS = { rapido: { feixe: 6, finais: 4, respostas: 2, horizonte: 1 }, normal: { feixe: 12, finais: 8, respostas: 4, horizonte: 1 }, forte: { feixe: 24, finais: 14, respostas: 8, horizonte: 3 } };

const copia = x => { if (x === null || typeof x !== 'object') return x; if (Array.isArray(x)) return x.map(copia); const o = {}; for (const k in x) o[k] = copia(x[k]); return o; };
const combos = (l, k) => k === 0 ? [[]] : l.flatMap((x, i) => combos(l.slice(i + 1), k - 1).map(r => [x, ...r]));
const media = l => l.reduce((a, n) => a + n, 0) / l.length;

export function acoes(b) {
  const p = b.sides.player, out = [], vistas = new Set();
  for (const c of p.hand) {
    const igual = c.id + (c.cap ? '*' : '') + (c.menos || '');
    if (vistas.has(igual) || whyNotPlay(b, 'player', c.uid)) continue;
    vistas.add(igual); // cópias iguais na mão são a mesma jogada
    const d = CARDS[c.id];
    let targets = [[]];
    for (const spec of d.target || []) targets = targets.flatMap(t => validTargets(b, 'player', spec === 'criatura' && b.sides.enemy.board.length ? 'inimiga' : spec).map(x => [...t, x]));
    if (d.type === 'criatura') targets = targets.length ? targets : [[]];
    if (d.type === 'equipamento' && (d.atk || 0) >= 0 && d.target[0] === 'aliada') targets = targets.filter(([u]) => !find(b, u).equip);
    for (const tributes of combos(p.board.map(x => x.uid), d.tribute || 0)) {
      if (d.type === 'criatura' && !openSlots(b, 'player', tributes).length) continue;
      for (const t of targets) out.push({ t: 'play', uid: c.uid, tributes, targets: t });
    }
  }
  for (const c of p.board) if (canAttack(b, c)) for (const target of attackTargets(b, c)) out.push({ t: 'attack', uid: c.uid, target });
  if (canHeroAttack(b, 'player')) for (const target of heroAttackTargets(b, 'player')) out.push({ t: 'heroAttack', target });
  for (const c of p.board) if (canOffer(b, c)) out.push({ t: 'offer', uid: c.uid });
  if (!whyNotPower(b)) out.push({ t: 'power' });
  return out;
}

// Pesos da avaliação e valor de cada recompensa, aprendidos por lutas simuladas (tools/treinar.mjs).
const APRENDIDO = JSON.parse(readFileSync(new URL('./aprendido.json', import.meta.url), 'utf8'));
export const PESOS = APRENDIDO.pesos;
// Quanto vale a posição para o jogador.
export function nota(b) {
  if (b.winner) return b.winner === 'player' ? 1000 : -1000;
  const { player: p, enemy: e } = b.sides, w = PESOS;
  const mesa = (s, a, h, c0) => s.board.reduce((n, c) => { const x = getAtk(b, c); return n + x * a + c.hp * h + c0 + (value(b, c) - x - c.hp) + (hasKw(b, c, 'Esquivo') ? x * w.esquivo : 0); }, 0);
  let n = p.hp * w.vida - Math.max(0, 10 - p.hp) * w.perigo - e.hp * w.chefe + Math.max(0, 10 - e.hp) * w.fim;
  n += mesa(p, w.meuAtk, w.meuHp, w.corpo) - mesa(e, w.atkDele, w.hpDele, w.corpoDele);
  n += Math.min(p.hand.length, 6) * w.mao - Math.min(e.hand.length, 6) * w.maoDele;
  if (p.board.length) n += w.defendido; if (!e.board.length) n += w.aberto; // mesa vazia deixa o herói exposto
  if (p.weapon) n += getWeaponAtk(b, 'player') * Math.min(3, p.weapon.dur) * w.arma;
  n += p.smoke * w.fumaca + ((p.field ? 1 : 0) - (e.field ? 1 : 0)) * w.campo - p.fatigue * w.fadiga;
  n += (p.shield - e.shield) * 3 * w.vida; // escudo: vale mais ou menos um golpe
  for (const [s, v] of [[p, -w.vida], [e, w.vida]]) for (const c of s.board) if (c.poison) n += v * Math.min(c.hp, c.poison * (c.poison + 1) / 2) * .8; // Veneno: dano que ainda vai cair
  n += p.charge * w.arma; // golpe carregado
  if (e.barrel) n -= (2 * w.chefe + 4 * w.vida) * (.5 + e.barrel / 12); // barril da Cobra: quebrar evita o bote e pode feri-la
  if (p.power) n += (p.power.progress / CLASSES[b.cls].power.req - p.power.cooldown * .2) * w.poder;
  return n;
}

const chave = b => { const lado = s => [s.hp, s.barrel, s.mana, s.smoke, s.discount, s.spellsPlayed, s.fatigue, s.hand.map(c => c.id + (c.cap ? '*' : '') + (c.menos || '')).sort().join(), s.board.map(c => [c.id, c.atk, c.hp, c.tempAtk, c.attacks, c.sick, c.stone, c.block, c.mute, c.poison, c.wait, c.equip?.id].join()).sort().join('|'), s.weapon && [s.weapon.id, s.weapon.atk, s.weapon.dur, s.weapon.attacks, s.weapon.garantia].join(), s.field?.id, s.power?.cooldown, s.copyNext, s.offered, s.stepped, s.noFace, JSON.stringify([s.once, s.turn, s.glare, s.stress, s.heroStone, s.shield, s.spellNull, s.nextHp, s.nextOf, s.hex, s.manaDebt, s.pawBonus, s.pawKill, s.arrows, s.agenda, s.charge, s.caught, s.fallenIds.length])].join(';'); return lado(b.sides.player) + '#' + lado(b.sides.enemy) + b.winner; };

const mesas = b => ['player', 'enemy'].map(s => b.sides[s].board.map(c => c.uid + ':' + c.id + c.hp).join()).join('/') + '~' + b.sides.player.hand.map(c => c.uid + c.id).join(); // para conferir se saiu como previsto

let semente = 1;
// Troca o que o jogador não pode saber: ordem dos baralhos, mão do inimigo e sorte futura.
function esconde(b) {
  b.rng = (semente = Math.imul(semente + 0x6d2b79f5, 1597334677)) | 0;
  const { player: p, enemy: e } = b.sides, n = e.hand.length, todas = shuffle(b, [...e.hand, ...e.deck]);
  e.hand = todas.slice(0, n); e.deck = todas.slice(n); p.deck = shuffle(b, [...p.deck]);
  return b;
}
// Turno rápido, só com a melhor jogada imediata. Serve para enxergar mais turnos à frente.
function guloso(b) {
  let atual = nota(b);
  for (let i = 0; i < 12 && !b.winner; i++) {
    let top = null;
    for (const a of acoes(b)) { const c = copia(b); act(c, a); const n = nota(c); if (n > (top?.n ?? atual)) top = { c, n }; }
    if (!top) return;
    Object.assign(b, top.c); atual = top.n;
  }
}
function planeja(b, { feixe, finais, respostas, horizonte }) {
  const raiz = esconde(copia(b)); let frente = [{ b: raiz, seq: [], chaves: [] }]; const fins = new Map([[chave(raiz), { ...frente[0], n: nota(raiz) }]]);
  for (let passo = 0; passo < 14 && frente.length; passo++) {
    const novos = [];
    for (const no of frente) for (const a of acoes(no.b)) {
      const c = copia(no.b); act(c, a); const k = chave(c); if (fins.has(k)) continue;
      const f = { b: c, seq: [...no.seq, a], chaves: [...no.chaves, k + mesas(c)], n: nota(c) }; fins.set(k, f);
      if (c.winner === 'player') return f; if (!c.winner) novos.push(f);
    }
    frente = novos.sort((x, y) => y.n - x.n).slice(0, feixe);
  }
  const melhores = [...fins.values()].sort((x, y) => y.n - x.n).slice(0, finais);
  if (melhores.length === 1) return melhores[0];
  let top = null;
  for (const f of melhores) {
    f.v = media(Array.from({ length: respostas }, () => { const c = esconde(copia(f.b)); if (c.active === 'player') act(c, { t: 'end' }); enemyTurn(c); for (let i = 1; i < horizonte && !c.winner; i++) { guloso(c); if (!c.winner) { if (c.active === 'player') act(c, { t: 'end' }); enemyTurn(c); } } return nota(c); }));
    if (!top || f.v > top.v) top = f;
  }
  return top;
}
export function turno(b, nivel = NIVEIS.normal) {
  for (let i = 0; i < 40 && !b.winner && b.active === 'player'; i++) {
    const { seq, chaves } = planeja(b, nivel); if (!seq.length) break;
    for (let j = 0; j < seq.length; j++) { const a = seq[j]; if (a.t === 'play' && whyNotPlay(b, 'player', a.uid)) break; act(b, a); if (b.winner || b.active !== 'player' || chave(b) + mesas(b) !== chaves[j]) break; }
  }
  if (!b.winner && b.active === 'player') act(b, { t: 'end' }); // o Tá, Tá, Tá pode já ter encerrado o turno
}

// Recompensas: escolhe o que mais ajudou a vencer nas lutas de treino. Carta nova, ainda sem treino, usa uma conta simples.
const rende = id => { const d = CARDS[id]; if (!d) return 0; return ((d.type === 'criatura' ? (d.atk + d.hp) / 2 - d.cost - (d.tribute || 0) * 1.2 : 0) + (d.text ? 1 : 0) + (d.kw?.length || 0) * .8 - 1) * .03; };
const vale = (run, id) => APRENDIDO.valores[run.cls]?.[id] ?? rende(id);
const melhor = n => n.indexOf(Math.max(...n));
export const escolhePacote = run => melhor(run.offer.map(o => o.cards.reduce((s, id) => s + vale(run, id), 0)));
export const escolheUm = run => melhor(run.offer.map(id => vale(run, id))); // passiva ou carta especial
export const piorCarta = run => melhor(run.deck.map(id => -vale(run, id)));
// Loja: usa primeiro as opções que costumam ajudar mais, enquanto houver moeda.
export function fazCompras(run) {
  const maior = l => melhor(l.map(id => (CARDS[id]?.special ? -9 : vale(run, id)))), mostra = run.offer.show;
  const como = { especial: () => melhor(mostra.especial.map(id => vale(run, id))), vitrine: () => maior(mostra.vitrine), remover: () => piorCarta(run), marmita: () => 0, xerox: () => maior(run.deck), escuro: () => 0 };
  for (const id of Object.keys(como)) if (!whyNotShop(run, id)) useShop(run, id, como[id]());
}
export const trocaInicial = b => b.sides.player.hand.filter(c => CARDS[c.id].cost > 2 || CARDS[c.id].tribute).map(c => c.uid);
