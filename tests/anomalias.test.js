import test from 'node:test';
import assert from 'node:assert/strict';
import { ANOMALIAS, anomaliaDe } from '../src/data/anomalias.js';
import { CARDS } from '../src/data/cards/index.js';
import * as B from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { summon } from '../src/engine/battle/effects.js';
import { lutaDe, newRun } from '../src/engine/run/index.js';

// Mesa limpa: sem passivas do chefe e com as criaturas pedidas de cada lado.
function setup(anomalia, { mine = [], foes = [] } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: 'slime', seed: 7, anomalia, record: true }); B.mulligan(b, []);
  const { player: p, enemy: e } = b.sides; e.passives = []; p.passives = [];
  for (const id of mine) summon(b, 'player', id, { card: { uid: b.nextUid++, id } }); for (const id of foes) summon(b, 'enemy', id, { card: { uid: b.nextUid++, id } });
  for (const c of [...p.board, ...e.board]) c.sick = false;
  return { b, p, e };
}
const { atk, hp, cost } = CARDS.cavaleiro;

test('Anomalia: só no contrato A+ em diante, uma por rodada, sem repetir, e igual ao recarregar', () => {
  for (let s = 1; s < 40; s++) {
    const run = newRun(s, 'cacador', { nivel: 6 }), antes = run.rng, l = []; for (run.round = 1; run.round <= 10; run.round++) { l.push(anomaliaDe(run)); assert.equal(anomaliaDe(structuredClone(run)), l.at(-1)); }
    assert.equal(new Set(l).size, 10); assert.equal(run.rng, antes, 'não mexe no sorteio da run');
  }
  const baixa = newRun(3, 'cacador', { nivel: 5 }); assert.equal(anomaliaDe(baixa), null); assert.equal(B.createBattle(lutaDe(baixa)).anomalia, null);
  const alta = newRun(3, 'cacador', { nivel: 6 }); assert.ok(ANOMALIAS[B.createBattle(lutaDe(alta)).anomalia]); assert.equal(B.createBattle(lutaDe(alta)).sides.player.hand.length, 3, 'não tira mais carta');
  assert.throws(() => B.createBattle({ deck: ['cavaleiro'], enemyId: 'slime', anomalia: 'nada' }), /nada/); for (const A of Object.values(ANOMALIAS)) assert.ok(CARDS[A.arte], A.arte);
});

test('Anomalias: cada uma faz o que diz, dos dois lados', () => {
  let x = setup('cafe'); assert.equal(x.p.mana, 2); B.endTurn(x.b); assert.equal(x.e.mana, 3);
  x = setup('promocao'); x.p.mana = 9; const [um, dois] = x.p.hand; assert.equal(B.getCost(x.b, 'player', um), cost - 1); B.playCard(x.b, 'player', um.uid, { slot: 0 }); assert.equal(x.p.mana, 9 - cost + 1); assert.equal(B.getCost(x.b, 'player', dois), cost);
  assert.equal(B.getCost(x.b, 'enemy', { uid: 1, id: 'cavaleiro' }), cost - 1);
  x = setup('rush', { foes: ['cavaleiro'] }); x.p.mana = 9; const c = x.p.hand[0]; B.playCard(x.b, 'player', c.uid, { slot: 0 }); assert.ok(B.canAttack(x.b, x.p.board[0])); assert.ok(B.hasKw(x.b, x.e.board[0], 'Investida'));
  x = setup('academia', { mine: ['cavaleiro'], foes: ['cavaleiro'] }); for (const c of [x.p.board[0], x.e.board[0]]) assert.deepEqual([c.atk, c.hp, c.maxHp], [atk + 1, hp + 1, hp + 1]);
  x = setup('vidro', { mine: ['cavaleiro'], foes: ['substituto'] }); assert.deepEqual([x.p.board[0].atk, x.p.board[0].hp], [atk + 2, hp - 1]); assert.deepEqual([x.e.board[0].atk, x.e.board[0].hp], [3, 1], 'mínimo de 1');
  x = setup('piso', { mine: ['cavaleiro'] }); B.endTurn(x.b); assert.equal(x.p.board[0].hp, hp - 1); x.e.hand = []; B.endTurn(x.b); assert.equal(x.p.board[0].hp, hp - 2);
  x = setup('reuniao'); assert.equal(x.p.hand.length, 3, 'o primeiro turno continua sem compra'); const n = x.e.hand.length; B.endTurn(x.b); assert.equal(x.e.hand.length, n + 2); B.endTurn(x.b); assert.equal(x.p.hand.length, 5);
});

test('Anomalias: Substituto Imediato, Dia de Mudança e Conta Dividida', () => {
  let x = setup('substituto', { mine: ['cavaleiro', 'cavaleiro'], foes: ['cavaleiro'] }); for (const c of [...x.p.board, ...x.e.board]) c.hp = 1;
  B.attack(x.b, x.p.board[0].uid, x.e.board[0].uid); assert.deepEqual(x.p.board.map(c => c.id).sort(), ['cavaleiro', 'substituto']); assert.deepEqual(x.e.board.map(c => c.id), ['substituto']);
  B.attack(x.b, x.p.board.find(c => c.id === 'cavaleiro').uid, x.e.board[0].uid); assert.deepEqual(x.p.board.map(c => c.id), ['substituto'], 'só a primeira do turno'); assert.equal(x.e.board.length, 0);
  x = setup('mudanca', { mine: ['cavaleiro', 'substituto'], foes: ['cavaleiro'] }); x.p.board.find(c => c.id === 'substituto').token = true;
  for (let i = 1; i <= 3; i++) { B.endTurn(x.b); x.e.hand = []; x.p.hand = []; assert.equal(x.p.board.length + x.e.board.length, 3); B.endTurn(x.b); }
  assert.equal(x.p.board.length + x.e.board.length, 0); assert.equal(x.p.hand.length, 2, 'o cavaleiro e a compra do turno: a ficha some'); assert.equal(x.e.hand.length, 1);
  x = setup('conta', { mine: ['cavaleiro'] }); let eu = x.p.hp, ele = x.e.hp; B.attack(x.b, x.p.board[0].uid, 'hero:enemy'); assert.equal(x.e.hp, ele - atk); assert.equal(x.p.hp, eu - 1);
  x = setup('conta', { mine: ['cavaleiro'] }); x.p.hp = 1; x.e.hp = atk; B.attack(x.b, x.p.board[0].uid, 'hero:enemy'); assert.equal(x.b.winner, 'player', 'o golpe final não volta'); assert.equal(x.p.hp, 1);
  x = setup('conta', { foes: ['cavaleiro'] }); eu = x.p.hp; ele = x.e.hp; B.endTurn(x.b); B.attack(x.b, x.e.board[0].uid, 'hero:player'); assert.equal(x.p.hp, eu - atk); assert.equal(x.e.hp, ele - 1, 'vale para o chefe');
});

test('Anomalias: lutas inteiras terminam, com qualquer uma delas', () => {
  for (const anomalia in ANOMALIAS) for (const [i, enemyId] of ['lobo', 'troll', 'flautista', 'medusa', 'lince', 'rodolf'].entries()) {
    const cls = ['cacador', 'shinobi', 'hacker', 'eghoul'][i % 4], run = newRun(i + 1, cls), b = B.createBattle({ ...lutaDe(run), enemyId, anomalia }); B.mulligan(b, []);
    for (let n = 0; n < 200 && !b.winner; n++) {
      if (b.active === 'enemy') { enemyTurn(b); continue; }
      for (const c of [...b.sides.player.hand]) if (CARDS[c.id].type === 'criatura' && !CARDS[c.id].tribute && !b.escolha && !B.whyNotPlay(b, 'player', c.uid)) B.playCard(b, 'player', c.uid, { slot: B.openSlots(b, 'player')[0], targets: (CARDS[c.id].target || []).map(s => B.validTargets(b, 'player', s)[0]).filter(Boolean) });
      for (const c of [...b.sides.player.board]) if (!b.escolha && b.active === 'player' && B.canAttack(b, c)) B.attack(b, c.uid, B.attackTargets(b, c)[0]);
      if (b.active === 'player') B.endTurn(b);
    }
    assert.ok(b.winner, `${anomalia} ${enemyId}`);
  }
});
