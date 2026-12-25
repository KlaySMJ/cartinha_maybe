// O que um lado pode fazer no seu turno.
import { CLASSES } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { resolveDeaths } from './deaths.js';
import { autoSlot, clearField, countForPower, ctx, damageHero, enter, foeAttacked, guard, heroHit, joined, removeEquip, soak } from './effects.js';
import { emit } from './events.js';
import { attackTargets, canAttack, combatDamage, def, find, getAtk, getCost, hasKw, openSlots, other, validTargets, whyNotPlay, whyNotPower } from './queries.js';
import { newCreature } from './state.js';
import { endTurn } from './turns.js';
import { equipWeapon, heroAttack, offer } from './weapons.js';

const COPY_MAX_COST = 3; // custo impresso máximo da magia que pode ser copiada

// slot: coluna escolhida para a criatura. Sem ela, usa a do primeiro tributo ou a livre mais à esquerda.
export function playCard(b, s, uid, { tributes = [], targets = [], slot } = {}) {
  const why = whyNotPlay(b, s, uid);
  if (why) throw new Error(why);
  const side = b.sides[s], card = side.hand.find(c => c.uid === uid), d = def(card);
  const isCreature = d.type === 'criatura';
  if (new Set(tributes).size !== (d.tribute || 0) || tributes.some(t => !side.board.some(c => c.uid === t))) throw new Error('Tributo inválido.');
  (d.target || []).forEach((spec, i) => {
    const valid = validTargets(b, s, spec);
    if (isCreature && !valid.length) return;
    if (!valid.includes(targets[i])) throw new Error('Alvo inválido.');
  });
  if (isCreature) {
    const open = openSlots(b, s, tributes);
    slot ??= s === 'player' && tributes.length ? find(b, tributes[0]).slot : autoSlot(b, s, open);
    if (!open.includes(slot)) throw new Error('Essa coluna está ocupada.');
  }

  side.mana -= getCost(b, s, card);
  side.hand = side.hand.filter(c => c !== card);
  side.cardsPlayed++;
  if (isCreature) side.discount = 0;
  else if (d.type !== 'arma') { side.spellDiscount = 0; side.spellsPlayed++; countForPower(b, s, 'magia'); }
  emit(b, 'play', { side: s, id: card.id, targets }, `${side.name}: ${d.name}.`);

  if (isCreature) {
    if (d.tribute) {
      side.reserved = slot; // guarda a coluna da nova criatura
      for (const t of tributes) find(b, t).doomed = find(b, t).sacrificed = true;
      resolveDeaths(b);
      side.reserved = null;
      for (const x of [...side.board]) def(x).onTribute?.(ctx(b, s, { self: x.uid }));
      if (b.winner) return;
    }
    const c = newCreature(card, s);
    if (side.nextBuff) { c.atk += side.nextBuff.atk; c.hp += side.nextBuff.hp; c.maxHp += side.nextBuff.hp; side.nextBuff = null; }
    for (const id of side.passives) PASSIVES[id].onPlayCreature?.(ctx(b, s), c);
    side.creaturesPlayed++;
    enter(b, s, c, slot);
    emit(b, 'summon', { uid });
    joined(b, s, c);
    d.onEnter?.(ctx(b, s, { self: uid, targets }));
    for (const id of b.sides[other(s)].passives) PASSIVES[id].onFoeCreature?.(ctx(b, other(s)), c, side.creaturesPlayed === 1);
    if (find(b, uid)) for (const id of side.passives) PASSIVES[id].onCreatureIn?.(ctx(b, s), c);
  } else if (d.type === 'equipamento') {
    const c = find(b, targets[0]);
    removeEquip(b, c);
    c.equip = { uid, id: card.id, by: s };
    if (d.hp) { c.hp += d.hp; c.maxHp += d.hp; }
    emit(b, 'buff', { target: c.uid, text2: d.icon });
  } else if (d.type === 'arma') {
    equipWeapon(b, s, card.id, uid);
  } else if (d.type === 'campo') {
    clearField(b, s);
    side.field = { uid, id: card.id, turns: d.turns ?? null };
    emit(b, 'field', { side: s });
  } else {
    const byPower = side.copyNext && d.cost <= COPY_MAX_COST;
    const echo = !byPower && !side.once.echo && side.passives.some(id => d.cost <= (PASSIVES[id].echo ?? -1));
    const twice = byPower || echo;
    d.play(ctx(b, s, { targets, spell: true }));
    if (twice) {
      if (echo) side.once.echo = true; else side.copyNext = false;
      resolveDeaths(b);
      if (!b.winner) { emit(b, 'copy', { side: s, id: card.id, targets }, `${d.name} fez efeito de novo.`); d.play(ctx(b, s, { targets, spell: true })); }
    }
    side.discard.push(card);
  }
  resolveDeaths(b);
  if (!isCreature) afterSpell(b, s, uid, d);
}

// Avisa quem reage a magias. A própria magia recém-jogada não reage a si mesma.
function afterSpell(b, s, uid, spell) {
  const side = b.sides[s];
  for (const c of [...side.board]) if (!b.winner && side.board.includes(c)) def(c).onSpell?.(ctx(b, s, { self: c.uid }), spell);
  if (!b.winner && side.field && side.field.uid !== uid) def(side.field).onSpell?.(ctx(b, s), spell);
  resolveDeaths(b);
  if (b.winner) return;
  for (const id of side.passives) PASSIVES[id].onSpell?.(ctx(b, s), spell);
  resolveDeaths(b);
}

export function attack(b, uid, target) {
  const c = find(b, uid);
  if (!c || !canAttack(b, c)) throw new Error('Esta criatura não pode atacar agora.');
  if (!attackTargets(b, c).includes(target)) throw new Error('Alvo inválido.');
  c.attacks--;
  const a = getAtk(b, c), foe = other(c.owner);
  emit(b, 'attack', { uid, target }, `${def(c).name} atacou ${typeof target === 'string' ? (foe === 'player' ? 'você' : b.sides[foe].name) : def(find(b, target)).name}.`);
  const feriu = n => { heroHit(b, c.owner, n); if (n > 0) def(c).onHeroHit?.(ctx(b, c.owner, { self: uid })); };
  if (typeof target === 'string') feriu(damageHero(b, foe, a - guard(b, foe)));
  else {
    const t = find(b, target), back = soak(b, c, combatDamage(c, getAtk(b, t))), dado = soak(b, t, combatDamage(t, a)), excess = Math.floor((dado - t.hp) / combatDamage(t, 1));
    t.hp -= dado; c.hp -= back; if (dado > 0) t.hurt = true; if (back > 0) c.hurt = true;
    const hits = dado ? [{ target, n: dado }] : [];
    if (back) hits.push({ target: uid, n: back });
    if (hits.length) emit(b, 'damage', { hits });
    if (excess > 0 && hasKw(b, c, 'Atropelar')) feriu(damageHero(b, foe, excess));
  }
  foeAttacked(b, c.owner, uid, target);
  resolveDeaths(b);
}

export function usePower(b) {
  const why = whyNotPower(b);
  if (why) throw new Error(why);
  const pw = CLASSES[b.cls].power;
  b.sides.player.power.cooldown = pw.cooldown;
  emit(b, 'power', { side: 'player' }, `Você: ${pw.name}.`);
  pw.use(ctx(b, 'player'));
  resolveDeaths(b);
}

// Executa uma ação descrita como dados (usado pelo inimigo, pelo simulador e pelos testes).
export function act(b, a) {
  if (a.t === 'play') playCard(b, b.active, a.uid, a);
  else if (a.t === 'attack') attack(b, a.uid, a.target);
  else if (a.t === 'power') usePower(b);
  else if (a.t === 'heroAttack') heroAttack(b, a.target);
  else if (a.t === 'offer') offer(b, a.uid);
  else endTurn(b);
}
