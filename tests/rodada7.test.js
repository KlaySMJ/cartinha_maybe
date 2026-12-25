import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import * as B from '../src/engine/battle/index.js';
import { FEITICOS } from '../src/engine/battle/effects.js';
import { enemyTurn } from '../src/engine/ai/index.js';

function setup({ hand = [], mine = [], foes = [], enemy = 'slime', cls = 'cacador', seed = 7 } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: enemy, cls, seed, record: true });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equip: null, sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy;
  p.mana = p.maxMana = 7; p.hand = hand.map(id => ({ uid: b.nextUid++, id })); e.hand = [];
  b.events = [];
  return { b, p, e, h: p.hand.map(c => c.uid), m: mine.map(id => put('player', id)), f: foes.map(id => put('enemy', id)) };
}
const play = (x, i = 0, o = {}) => B.playCard(x.b, 'player', x.h[i], o);
const tipos = (x, t) => x.b.events.filter(e => e.t === t);

test('Bloqueio anula só o primeiro dano, em ataque, magia e Atropelar', () => {
  const x = setup({ hand: ['ping'], mine: ['orc', 'cavaleiro'], foes: ['escudeiro_espelho'] });
  x.f[0].block = true;
  const vida = x.e.hp;
  B.attack(x.b, x.m[0].uid, x.f[0].uid);
  assert.equal(x.f[0].hp, 3); assert.equal(x.f[0].block, false); assert.equal(x.e.hp, vida, 'Atropelar não passa pelo bloqueio');
  play(x, 0, { targets: [x.f[0].uid] }); assert.equal(x.e.board.length, 0);
});
test('Brilho Próprio: só a primeira criatura do turno bloqueia', () => {
  const x = setup({ enemy: 'paladino' }); B.endTurn(x.b);
  x.e.mana = 7; x.e.hand = ['escudeiro_espelho', 'escudeiro_espelho'].map(id => ({ uid: x.b.nextUid++, id }));
  for (const c of [...x.e.hand]) B.playCard(x.b, 'enemy', c.uid);
  assert.deepEqual(x.e.board.sort((a, b) => a.uid - b.uid).map(c => !!c.block), [true, false]);
});
test('Olhem pra Mim: 3 de dano se ele foi ignorado, menos no primeiro turno', () => {
  const x = setup({ enemy: 'paladino', hand: ['ping'] }), v = x.p.hp;
  B.endTurn(x.b); assert.equal(x.p.hp, v); B.endTurn(x.b);
  play(x, 0, { targets: ['hero:enemy'] }); B.endTurn(x.b); assert.equal(x.p.hp, v, 'atacado: não reclama'); B.endTurn(x.b);
  B.endTurn(x.b); assert.equal(x.p.hp, v - 3);
});
test('Feiticeira: nada no primeiro turno, uma magia depois, duas com metade da vida', () => {
  const x = setup({ enemy: 'feiticeira', mine: ['minotauro'] }); x.p.hp = 99;
  const n = () => { x.b.events = []; B.endTurn(x.b); const k = tipos(x, 'cast').length; B.endTurn(x.b); return k; };
  assert.equal(n(), 0); assert.equal(n(), 1); x.e.hp = 10; assert.equal(n(), 2);
});
test('toda magia sorteada funciona sozinha, com a mesa vazia ou cheia', () => {
  for (const id of FEITICOS) assert.equal(CARDS[id].type, 'magia', id);
  for (let seed = 1; seed < 60; seed++) { const x = setup({ enemy: 'feiticeira', seed, mine: seed % 2 ? ['cavaleiro', 'orc'] : [], foes: seed % 3 ? ['caldeirao'] : [] }); x.p.hp = 99; for (let i = 0; i < 6 && !x.b.winner; i++) { B.endTurn(x.b); if (!x.b.winner) enemyTurn(x.b); } }
});
test('Arqueira: 3 flechas, mais 1 com o Centauro, e uma de 3 na primeira morte', () => {
  const x = setup({ enemy: 'arqueira' }); x.p.hp = 50;
  B.endTurn(x.b); assert.equal(x.p.hp, 50); B.endTurn(x.b);
  B.endTurn(x.b); assert.equal(x.p.hp, 47, 'mesa vazia: tudo no herói'); B.endTurn(x.b);
  const y = setup({ enemy: 'arqueira', foes: ['centauro'] }); y.p.hp = 50; y.e.turns = 1; B.endTurn(y.b); assert.equal(y.p.hp, 46);
  let viu = 0;
  for (let seed = 1; seed < 40; seed++) { const z = setup({ enemy: 'arqueira', seed, mine: ['substituto', 'substituto', 'substituto'] }); z.p.hp = 50; z.e.turns = 1; B.endTurn(z.b); const f = tipos(z, 'arrow'), g = f.filter(e => e.big).length; assert.ok(g <= 1); if (tipos(z, 'death').length) { assert.equal(g, 1); viu++; } }
  assert.ok(viu > 5);
});
test('compra dos inimigos: usam a carta e param perto do fim do baralho', () => {
  const x = setup({ enemy: 'arqueira' }); B.endTurn(x.b); x.e.mana = 2; x.e.hand = [{ uid: x.b.nextUid++, id: 'aljava' }];
  const d = x.e.deck.length; enemyTurn(x.b); assert.equal(x.e.deck.length, d - 2);
  B.endTurn(x.b); x.e.mana = 2; x.e.hand = [{ uid: x.b.nextUid++, id: 'aljava' }]; x.e.deck.length = 5; enemyTurn(x.b); assert.equal(x.e.deck.length, 5);
});
test('cartas de compra das classes', () => {
  let x = setup({ cls: 'hacker', hand: ['abas'] }); play(x); assert.equal(x.p.hand.length, 2);
  x = setup({ cls: 'hacker', hand: ['wifi'] }); play(x); assert.equal(x.p.hand.length, 2); assert.equal(x.e.hand.length, 2);
  x = setup({ cls: 'hacker', hand: ['popup', 'popup'], mine: ['assistente'] }); play(x); assert.equal(x.p.hand.length, 1); play(x, 1); assert.equal(x.p.hand.length, 1);
  x = setup({ cls: 'hacker', hand: ['pirata'] }); assert.throws(() => play(x), /sem cartas/); x.e.hand = [{ uid: 999, id: 'caldeirao' }]; play(x); assert.equal(x.p.hand[0].id, 'caldeirao'); assert.equal(x.e.hand.length, 1);
  x = setup({ hand: ['vale'], mine: ['cavaleiro'] }); play(x, 0, { targets: [x.m[0].uid] }); assert.equal(x.p.hand.length, 2); assert.equal(x.p.board.length, 0);
  x = setup({ hand: ['ogro'], mine: ['olheiro', 'cavaleiro'] }); play(x, 0, { tributes: [x.m[1].uid] }); assert.equal(x.p.hand.length, 1);
  x = setup({ mine: ['carteiro'], foes: ['cavaleiro'] }); B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.equal(x.p.hand.length, 1);
  x = setup({ cls: 'shinobi', hand: ['espia', 'espia'] }); x.p.smoke = 1; play(x); assert.equal(x.p.smoke, 0); assert.equal(x.p.hand.length, 3); play(x, 1); assert.equal(x.p.hand.length, 2);
  x = setup({ cls: 'shinobi', hand: ['manual'] }); play(x); assert.equal(x.p.hand.length, 1);
});
test('o Rei dos Ratos invoca Rato, e o Flautista, Rato Fã', () => { assert.equal(CARDS.rato_ficha.name, 'Rato'); assert.equal(CARDS.rato_fa.name, 'Rato Fã'); });
