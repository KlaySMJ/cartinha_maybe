// Criação do estado da luta. É só dados: dá para clonar, salvar e simular.
import { CARDS } from '../../data/cards/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { ENEMY_EXTRA_MANA, playerHp, START_HAND } from '../../data/config.js';
import { shuffle } from '../rng.js';
import { ctx } from './effects.js';
import { startTurn } from './turns.js';
import { weaponState } from './weapons.js';

function makeSide(b, id, name, baseHp, ids, passives) {
  const sum = key => passives.reduce((n, p) => n + (PASSIVES[p][key] || 0), 0);
  const hp = baseHp + sum('extraHp');
  const deck = shuffle(b, ids.map(i => ({ uid: b.nextUid++, id: i })));
  return {
    id, name, hp, maxHp: hp, mana: 0, maxMana: 0, turns: 0, fatigue: 0,
    hand: deck.splice(0, START_HAND + sum('extraCards')), deck, board: [], discard: [], field: null, passives: [...passives],
    discount: 0, spellDiscount: 0, copyNext: false, immune: false, encore: false, once: {}, turn: {}, glare: false, stress: 0, heroStone: 0, guardUsed: false, nextBuff: null, reserved: null, diedThisTurn: false,
    cardsPlayed: 0, creaturesPlayed: 0, spellsPlayed: 0, lastDead: null, returning: [], manaDebt: 0, fallen: {}, graves: [], tally: 0, hex: 0, fallenIds: [], caught: null, charge: 0, pawBonus: 0, pawKill: false, nextHp: 0, nextOf: {}, agenda: [], shield: 0, spellNull: 0, arrows: 0, scripts: 0, mines: 0, lastSpell: null, barrel: 0, item: null, lastHurt: false, power: null,
    ...weaponState(),
  };
}

export function createBattle({ deck, enemyId, passives = [], cls = 'cacador', seed = 1, bonusHp = 0, novas = false, record = false }) {
  const b = { rng: seed | 0, nextUid: 1, entered: 0, phase: 'mulligan', active: 'player', winner: null, endReason: '', enemyId, cls, novas, record, events: [], sides: {} };
  const e = ENEMIES[enemyId];
  const enemyDeck = Object.entries(e.deck).flatMap(([id, n]) => Array(n).fill(id));
  b.sides.player = makeSide(b, 'player', 'Você', playerHp(e.round) + bonusHp, deck, [CLASSES[cls].passive, ...passives]);
  b.sides.enemy = makeSide(b, 'enemy', e.name, e.hp, enemyDeck, e.passives || (e.passive ? [e.passive] : []));
  b.sides.enemy.maxMana = ENEMY_EXTRA_MANA;
  b.sides.player.power = { progress: 0, cooldown: 0 };
  return b;
}

export function newCreature(card, owner) {
  const d = CARDS[card.id];
  return { uid: card.uid, id: card.id, owner, slot: null, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equip: null, sick: true, attacks: 1 };
}

export function mulligan(b, uids) {
  if (b.phase !== 'mulligan') throw new Error('A troca inicial já aconteceu.');
  const p = b.sides.player;
  const out = p.hand.filter(c => uids.includes(c.uid));
  p.hand = p.hand.filter(c => !uids.includes(c.uid));
  p.hand.push(...p.deck.splice(0, out.length));
  p.deck = shuffle(b, [...p.deck, ...out]);
  b.phase = 'main';
  for (const s of ['player', 'enemy']) for (const id of b.sides[s].passives) PASSIVES[id].onBattleStart?.(ctx(b, s));
  startTurn(b, 'player');
}
