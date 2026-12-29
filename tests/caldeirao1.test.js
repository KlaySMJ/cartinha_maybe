import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import * as B from '../src/engine/battle/index.js';
import { CRIATURAS, FEITICOS } from '../src/engine/battle/effects.js';
import { enemyTurn } from '../src/engine/ai/index.js';

function setup({ hand = [], mine = [], foes = [], enemy = 'slime', cls = 'cacador', seed = 7 } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: enemy, cls, seed, record: true });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy;
  p.mana = p.maxMana = 7; p.hand = hand.map(id => ({ uid: b.nextUid++, id })); e.hand = [];
  b.events = [];
  return { b, p, e, h: p.hand.map(c => c.uid), m: mine.map(id => put('player', id)), f: foes.map(id => put('enemy', id)) };
}
const play = (x, i = 0, o = {}) => B.playCard(x.b, 'player', x.h[i], o);
const tipos = (x, t) => x.b.events.filter(e => e.t === t);


test('toda criatura que o Caldeirão acha funciona nas mãos dos dois lados, parte 1', () => {
  for (const id of CRIATURAS.filter((_, i) => i % 2 === 0)) for (let seed = 1; seed < 7; seed++) {
    const x = setup({ enemy: 'feiticeira', seed, mine: seed % 2 ? ['cavaleiro', 'orc'] : [], foes: seed % 3 ? ['vassoura', 'gato_discorda'] : [] }); x.p.hp = 99; B.endTurn(x.b); x.e.mana = 20; x.e.hand = [{ uid: 900, id }]; enemyTurn(x.b);
    for (let i = 0; i < 4 && !x.b.winner; i++) { B.endTurn(x.b); if (!x.b.winner && x.b.active === 'enemy') enemyTurn(x.b); }
  }
});
