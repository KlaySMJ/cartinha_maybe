// Efeitos básicos e o contexto "g" usado por cartas, passivas e poderes.
import { CLASSES } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { FATIGUE_LIMIT, HAND_LIMIT, SLOTS } from '../../data/config.js';
import { pick } from '../rng.js';
import { finish, resolveDeaths } from './deaths.js';
import { emit } from './events.js';
import { def, find, openSlots, other } from './queries.js';
import { newCreature } from './state.js';
import { smokeBlocks, weaponCtx } from './weapons.js';

// Avança o requisito do poder heroico quando acontece o evento que ele conta.
export function countForPower(b, s, event) {
  const side = b.sides[s], pw = CLASSES[b.cls].power;
  if (side.power && pw.reqEvent === event) side.power.progress = Math.min(pw.req, side.power.progress + 1);
}
// A coluna (slot) não muda enquanto a criatura estiver em campo; a mesa fica ordenada por ela.
export function enter(b, s, creature, slot) {
  creature.slot = slot;
  b.sides[s].board.push(creature);
  b.sides[s].board.sort((x, y) => x.slot - y.slot);
  countForPower(b, s, 'criatura');
}
export function damageHero(b, s, n) {
  if (n <= 0 || smokeBlocks(b, s)) return;
  b.sides[s].hp -= n;
  emit(b, 'damage', { hits: [{ target: 'hero:' + s, n }] });
}
export function damageMany(b, uids, n) {
  const hits = [];
  for (const u of uids) { const c = find(b, u); if (c) { c.hp -= n; hits.push({ target: u, n }); } }
  if (hits.length) emit(b, 'damage', { hits });
}
export function heal(b, s, n) {
  const side = b.sides[s], real = Math.min(n, side.maxHp - side.hp);
  if (real > 0) { side.hp += real; emit(b, 'heal', { target: 'hero:' + s, n: real }, `${side.name}: +${real} de vida.`); }
}
export function draw(b, s, n = 1) {
  const side = b.sides[s];
  for (let i = 0; i < n && !b.winner; i++) {
    let card = side.deck.shift();
    if (!card) { side.fatigue++; card = { uid: b.nextUid++, id: 'quebragalho' }; }
    if (side.hand.length < HAND_LIMIT) {
      side.hand.push(card);
      emit(b, 'draw', { side: s, uid: card.uid }, card.id === 'quebragalho' ? `${side.name}: deck vazio, Quebra-Galho ${side.fatigue}/${FATIGUE_LIMIT}.` : '');
    } else {
      if (!def(card).token) side.discard.push(card);
      emit(b, 'burn', { side: s, id: card.id }, s === 'player' ? `Mão cheia: ${def(card).name} foi para o descarte.` : `${side.name}: mão cheia, uma carta foi para o descarte.`);
    }
    if (side.fatigue >= FATIGUE_LIMIT) finish(b, other(s), 'deck');
  }
}
// Coluna usada quando ninguém escolheu: sorteada para o inimigo, a mais à esquerda para o jogador.
export const autoSlot = (b, s, open) => (s === 'enemy' ? pick(b, open) : open[0]);
// near: coluna preferida (a de quem morreu, nos efeitos de Ao morrer).
export function summon(b, s, id, { card = null, near = null } = {}) {
  const side = b.sides[s], open = openSlots(b, s);
  if (!open.length) return false;
  card ??= { uid: b.nextUid++, id };
  enter(b, s, newCreature(card, s), open.includes(near) ? near : autoSlot(b, s, open));
  emit(b, 'summon', { uid: card.uid }, `${def(card).name} entrou em campo (${side.name}).`);
  return true;
}
// Põe na mão uma carta criada por efeito. Ela só existe nesta luta.
export function give(b, s, id) {
  const side = b.sides[s], uid = b.nextUid++;
  if (side.hand.length >= HAND_LIMIT) return;
  side.hand.push({ uid, id });
  emit(b, 'draw', { side: s, uid }, s === 'player' ? `${def({ id }).name} entrou na sua mão.` : '');
}
// Quanto o herói deixa de sofrer no primeiro ataque direto de cada turno (guard em campo ou passiva).
export function guard(b, s) {
  const side = b.sides[s];
  if (side.guardUsed) return 0;
  side.guardUsed = true;
  return (side.field && def(side.field).guard || 0) + side.passives.reduce((n, id) => n + (PASSIVES[id].guard || 0), 0);
}
export function buff(b, uid, a, h) {
  const c = find(b, uid);
  if (!c) return;
  c.atk += a; c.hp += h; c.maxHp += h;
  emit(b, 'buff', { target: uid, text2: `+${a}/+${h}` });
}
export function removeEquip(b, c) {
  if (!c.equip) return;
  const d = def(c.equip);
  b.sides[c.equip.by].discard.push({ uid: c.equip.uid, id: c.equip.id });
  if (d.hp) { c.maxHp -= d.hp; c.hp = Math.min(c.hp, c.maxHp); }
  c.equip = null;
}
export function clearField(b, s) {
  const side = b.sides[s];
  if (side.field) side.discard.push({ uid: side.field.uid, id: side.field.id });
  side.field = null;
}


export function ctx(b, s, extra = {}) {
  const foe = other(s);
  const g = {
    self: null, targets: [], foeHero: 'hero:' + foe, side: b.sides[s], def,
    discount: n => { b.sides[s].discount = n; },
    mine: () => [...b.sides[s].board], theirs: () => [...b.sides[foe].board],
    damage: (t, n) => (typeof t === 'string' ? damageHero(b, t.slice(5), n) : damageMany(b, [t], n)),
    damageMany: (list, n) => damageMany(b, list, n),
    destroy: t => { const c = find(b, t); if (c) { c.doomed = true; resolveDeaths(b); } },
    heal: n => heal(b, s, n), draw: n => draw(b, s, n), summon: id => summon(b, s, id, { near: extra.near }),
    give: id => give(b, s, id),
    buff: (t, a, h) => buff(b, t, a, h),
    buffNext: (a, h) => { const x = b.sides[s].nextBuff || { atk: 0, hp: 0 }; b.sides[s].nextBuff = { atk: x.atk + a, hp: x.hp + h }; },
    temp: (t, a, kw) => { const c = find(b, t); if (c) { c.tempAtk += a; if (kw) c.tempKw.push(kw); emit(b, 'buff', { target: t, text2: `+${a}` }); } },
    extraAttack: t => { const c = find(b, t); if (c) c.attacks += 1; },
    randomFoe: () => pick(b, ['hero:' + foe, ...b.sides[foe].board.filter(c => c.hp > 0).map(c => c.uid)]),
    revive: () => {
      const side = b.sides[s], i = side.discard.findIndex(c => c.uid === side.lastDead);
      if (i >= 0 && side.board.length < SLOTS) { const [card] = side.discard.splice(i, 1); side.lastDead = null; summon(b, s, card.id, { card }); }
    },
    ...weaponCtx(b, s),
    ...extra,
  };
  return g;
}

