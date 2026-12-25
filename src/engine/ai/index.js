// Decisão do inimigo: uma ação por vez, na ordem descrita em docs/regras.md (1.10).
import { act, attackTargets, canAttack, combatDamage, def, find, getAtk, getCost, hasKw, other, validTargets, whyNotPlay } from '../battle/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { SLOTS } from '../../data/config.js';

export const value = (b, c) => getAtk(b, c) + c.hp + (def(c).kw?.length || 0) + (def(c).onDeath ? 1 : 0) + (c.block ? 2 : 0);
const keep = (b, c) => (c.home ? 0 : value(b, c)); // criatura do outro lado: pode ser gasta à vontade
const cardValue = d => d.atk + d.hp + (d.kw?.length || 0);

function bestAttack(b, s) {
  const ready = b.sides[s].board.filter(c => canAttack(b, c));
  const foe = b.sides[other(s)], hero = 'hero:' + other(s);
  const face = ready.filter(c => attackTargets(b, c).includes(hero));
  if (face.length && face.reduce((n, c) => n + getAtk(b, c), 0) >= foe.hp) return { t: 'attack', uid: face[0].uid, target: hero };

  let best = null, bestScore = 0;
  for (const c of ready) for (const target of attackTargets(b, c)) {
    const a = getAtk(b, c);
    let score;
    if (target === hero) score = 5 + a;
    else {
      const t = find(b, target), kills = combatDamage(t, a) >= t.hp, dies = combatDamage(c, getAtk(b, t)) >= c.hp;
      const together = ready.reduce((n, x) => n + getAtk(b, x), 0) >= t.hp;
      if (kills && !dies) score = 10 + value(b, t);
      else if (kills) score = value(b, t) - keep(b, c) + 3;
      else if (!dies) score = 1;
      else if (c.home) score = 1;
      else score = together && value(b, t) > value(b, c) ? 2 : -1;
      if (hasKw(b, c, 'Atropelar')) score += Math.max(0, a - t.hp);
    }
    if (score > bestScore) { best = { t: 'attack', uid: c.uid, target }; bestScore = score; }
  }
  return best;
}

function removalAction(b, s, playable) {
  const foes = [...b.sides[other(s)].board].sort((x, y) => value(b, y) - value(b, x));
  if (!foes.length) return null;
  const bom = d => foes.length >= 2 || foes.some(c => c.hp <= d.dmg && value(b, c) >= 4); // vale gastar dano em área?
  for (const card of playable) {
    const d = def(card);
    let t = null;
    if (d.ai === 'varrer' && bom(d)) return { t: 'play', uid: card.uid };
    if (d.ai === 'remover') t = foes.find(c => c.hp <= d.dmg && value(b, c) >= 4) || foes.find(c => value(b, c) >= 7);
    if (d.ai === 'maldicao') t = foes.filter(c => !c.equip || (def(c.equip).atk || 0) > 0).sort((x, y) => getAtk(b, y) - getAtk(b, x)).find(c => getAtk(b, c) >= (d.setAtk !== undefined ? 3 : 2));
    if (t) return { t: 'play', uid: card.uid, targets: [t.uid] };
  }
  return null;
}

function creatureAction(b, s, cards) {
  const side = b.sides[s];
  for (const card of cards) {
    const d = def(card);
    let tributes = [];
    if (d.tribute) {
      tributes = [...side.board].sort((x, y) => value(b, x) - value(b, y)).slice(0, d.tribute);
      if (tributes.reduce((n, c) => n + value(b, c), 0) >= cardValue(d)) continue;
    }
    const targets = (d.target || []).map(spec => validTargets(b, s, spec).sort((x, y) => find(b, x).hp - find(b, y).hp)[0]);
    return { t: 'play', uid: card.uid, tributes: tributes.map(c => c.uid), targets };
  }
  return null;
}

export function enemyAction(b) {
  const s = b.active, side = b.sides[s];
  const playable = side.hand.filter(c => !whyNotPlay(b, s, c.uid)).sort((x, y) => getCost(b, s, y) - getCost(b, s, x));
  const creatures = playable.filter(c => def(c).type === 'criatura');
  const by = kind => playable.find(c => def(c).ai === kind);
  const ready = side.board.filter(c => canAttack(b, c));

  const lethal = bestAttack(b, s);
  const foe = b.sides[other(s)];
  if (lethal && typeof lethal.target === 'string' && ready.reduce((n, c) => n + getAtk(b, c), 0) >= foe.hp) return lethal;

  const removal = removalAction(b, s, playable);
  if (removal) return removal;

  const rush = side.passives.some(id => PASSIVES[id].rushFirst) && side.creaturesPlayed === 0 ? creatures : creatures.filter(c => def(c).kw.includes('Investida'));
  const rushed = creatureAction(b, s, rush);
  if (rushed) return rushed;

  if (by('grito') && ready.length) return { t: 'play', uid: by('grito').uid };
  const holder = side.board.filter(c => !c.home).filter(c => !c.equip || (def(c.equip).atk || 0) < 0).sort((x, y) => y.hp - x.hp)[0];
  if (by('equipar') && holder) return { t: 'play', uid: by('equipar').uid, targets: [holder.uid] };

  const hit = bestAttack(b, s);
  if (hit) return hit;

  const creature = creatureAction(b, s, creatures);
  const extra = by('invocar') || (!side.field && by('campo'));
  if (extra && (!creature || (def(extra).ai === 'invocar' && side.board.length <= SLOTS - 2 && def(extra).cost >= def(side.hand.find(c => c.uid === creature.uid)).cost))) return { t: 'play', uid: extra.uid };
  // Compra quando a mão está curta e não atrapalha a jogada do turno. Perto do fim do baralho, para de comprar.
  const custo = c => (c ? getCost(b, s, side.hand.find(x => x.uid === c.uid)) : 0);
  const compra = by('comprar');
  if (compra && side.hand.length <= 5 && side.deck.length > 6 && (!creature || side.board.length >= 2 || side.mana >= custo(creature) + custo(compra))) return { t: 'play', uid: compra.uid };
  const solta = by('sempre');
  if (solta && (!creature || side.board.length >= 2 || side.mana >= custo(creature) + custo(solta))) return { t: 'play', uid: solta.uid };
  return creature || { t: 'end' };
}

// Joga o turno inteiro do inimigo.
export function enemyTurn(b) {
  for (let i = 0; i < 60 && b.active === 'enemy' && !b.winner; i++) act(b, enemyAction(b));
  if (b.active === 'enemy' && !b.winner) act(b, { t: 'end' });
}
