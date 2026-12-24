import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import * as B from '../src/engine/battle/index.js';
import { makePacks, makePassives } from '../src/engine/run/rewards.js';
import { newRun } from '../src/engine/run/index.js';

function setup({ hand = [], mine = [], foes = [], passives = [] } = {}) {
  const b = B.createBattle({ cls: 'hacker', deck: Array(20).fill('aspirador'), enemyId: 'troll', passives, seed: 7, record: true });
  B.mulligan(b, []);
  const put = (s, id, slot) => { const d = CARDS[id]; const c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equip: null, sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player;
  p.mana = p.maxMana = 7;
  p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  return { b, p, e: b.sides.enemy, h: p.hand.map(c => c.uid), m: mine.map((id, i) => put('player', id, i)), f: foes.map((id, i) => put('enemy', id, i)) };
}
const HERO = 'hero:enemy';

test('hacker: deck de 10, 5 recompensas por arquétipo e 4 passivas', () => {
  const c = CLASSES.hacker;
  assert.equal(c.deck.length, 10);
  for (const id of c.deck) assert.ok(CARDS[id], id);
  for (const a of Object.keys(c.archetypes)) assert.equal(Object.values(CARDS).filter(d => d.arch === a).length, 5, a);
  assert.equal(Object.values(PASSIVES).filter(p => p.cls === 'hacker').length, 4);
  const run = newRun(3, 'hacker');
  assert.equal(makePacks(run).length, 3); assert.equal(new Set(makePassives(run)).size, 3);
});

test('Overclock: só na segunda magia, com alvo escolhido', () => {
  const { b, p, e, h, f } = setup({ hand: ['ping', 'ping', 'ping'], foes: ['trollpai'] });
  B.playCard(b, 'player', h[0], { targets: [HERO] });
  assert.equal(p.pending, null);
  B.playCard(b, 'player', h[1], { targets: [HERO] });
  assert.equal(p.pending.id, 'overclock');
  assert.deepEqual(p.pending.valid, [f[0].uid, HERO]);
  assert.throws(() => B.choosePending(b, 'hero:player'));
  B.choosePending(b, f[0].uid);
  assert.equal(f[0].hp, CARDS.trollpai.hp - 1);
  assert.equal(e.hp, e.maxHp - 6);
  B.playCard(b, 'player', h[2], { targets: [HERO] });
  assert.equal(p.pending, null);
  assert.throws(() => B.choosePending(b, HERO));
});

test('Overclock pendente bloqueia as outras ações, e o alvo é o que sobrou em campo', () => {
  const { b, p, h, m } = setup({ hand: ['ping', 'ping', 'aspirador'], mine: ['drone'], foes: ['rato', 'rato'] });
  p.power.progress = 4;
  B.playCard(b, 'player', h[0], { targets: [b.sides.enemy.board[0].uid] });
  B.playCard(b, 'player', h[1], { targets: [b.sides.enemy.board[0].uid] });
  assert.deepEqual(p.pending.valid, [HERO]);
  assert.match(B.whyNotPlay(b, 'player', h[2]), /Overclock/);
  assert.match(B.whyNotPower(b), /Overclock/);
  assert.equal(B.canAttack(b, m[0]), false);
  assert.throws(() => B.endTurn(b), /Overclock/);
  B.act(b, { t: 'choose', target: HERO });
  B.endTurn(b);
  assert.equal(b.active, 'enemy');
});

test('Overclock não fica pendente se a magia venceu a luta', () => {
  const { b, p, e, h } = setup({ hand: ['ping', 'ping'] });
  e.hp = 5;
  B.playCard(b, 'player', h[0], { targets: [HERO] });
  B.playCard(b, 'player', h[1], { targets: [HERO] });
  assert.equal(b.winner, 'player'); assert.equal(p.pending, null);
});

test('Ctrl+V copia a próxima magia comum de custo até 3 e ignora as outras', () => {
  const { b, p, e, h, f } = setup({ hand: ['telaazul', 'ping', 'firewall'], foes: ['rato', 'rato'] });
  p.mana = 20;
  assert.match(B.whyNotPower(b), /0\/4/);
  p.power.progress = 4;
  B.usePower(b);
  B.playCard(b, 'player', h[0], { targets: [f[0].uid] });
  assert.equal(p.copyNext, true, 'custo 4 não gasta a cópia');
  assert.equal(e.board.length, 1);
  B.playCard(b, 'player', h[2]);
  assert.equal(p.copyNext, true, 'magia de campo não gasta a cópia');
  B.choosePending(b, f[1].uid);
  const hp = e.hp;
  B.playCard(b, 'player', h[1], { targets: [HERO] });
  assert.equal(e.hp, hp - 6);
  assert.equal(p.copyNext, false);
  assert.equal(p.spellsPlayed, 3, 'a cópia não conta como outra magia');
});

test('Ctrl+V sem uso se perde no fim do turno', () => {
  const { b, p } = setup();
  p.power.progress = 4;
  B.usePower(b); B.endTurn(b);
  assert.equal(p.copyNext, false);
});

test('Firewall reduz 2 só no primeiro ataque direto de cada turno e dura 3 turnos', () => {
  const { b, p, h, f } = setup({ hand: ['firewall'], foes: ['trollpai', 'cabra'] });
  B.playCard(b, 'player', h[0]);
  B.endTurn(b);
  const hp = p.hp;
  B.attack(b, f[0].uid, 'hero:player'); assert.equal(p.hp, hp - 3);
  B.attack(b, f[1].uid, 'hero:player'); assert.equal(p.hp, hp - 4);
  B.endTurn(b); B.endTurn(b);
  B.attack(b, f[0].uid, 'hero:player'); assert.equal(p.hp, hp - 7);
  B.endTurn(b); B.endTurn(b); B.endTurn(b);
  assert.equal(p.field, null);
});

test('Suporte Técnico: desconto de 2 só na próxima magia e só neste turno', () => {
  const { b, p, h } = setup({ hand: ['suporte', 'sobrecarga', 'sobrecarga'] });
  B.playCard(b, 'player', h[0]);
  assert.equal(B.getCost(b, 'player', p.hand[0]), 1);
  B.playCard(b, 'player', h[1], { targets: [HERO] });
  assert.equal(B.getCost(b, 'player', p.hand[0]), 3);
  p.spellDiscount = 2; B.endTurn(b);
  assert.equal(p.spellDiscount, 0);
});

test('Drone de Café ganha ataque a cada magia, até o fim do turno', () => {
  const { b, h, m } = setup({ hand: ['ping', 'ram'], mine: ['drone'] });
  B.playCard(b, 'player', h[0], { targets: [HERO] });
  B.playCard(b, 'player', h[1]); B.choosePending(b, HERO);
  assert.equal(B.getAtk(b, m[0]), CARDS.drone.atk + 2);
  B.endTurn(b);
  assert.equal(B.getAtk(b, m[0]), CARDS.drone.atk);
});

test('magia de campo não reage a si mesma; Pendrive fere no início do seu turno', () => {
  const { b, e, h, f } = setup({ hand: ['newsletter', 'pendrive'], foes: ['trollpai'] });
  const total = () => e.hp + f[0].hp;
  const t0 = total();
  B.playCard(b, 'player', h[0]); assert.equal(total(), t0);
  B.playCard(b, 'player', h[1], { targets: [f[0].uid] }); assert.equal(total(), t0 - 1);
  B.choosePending(b, HERO);
  const hp = f[0].hp;
  B.endTurn(b); assert.equal(f[0].hp, hp);
  B.endTurn(b); assert.equal(f[0].hp, hp - 2);
});

test('Servidor do Porão e Modo Madrugada barateiam a magia certa', () => {
  const { b, p, h } = setup({ hand: ['ping', 'ping', 'sobrecarga'], mine: ['servidor'], passives: ['madrugada'] });
  const cost = i => B.getCost(b, 'player', p.hand.find(c => c.uid === h[i]));
  assert.equal(cost(0), 0); B.playCard(b, 'player', h[0], { targets: [HERO] });
  assert.equal(cost(1), 1); B.playCard(b, 'player', h[1], { targets: [HERO] });
  B.choosePending(b, HERO);
  assert.equal(cost(2), CARDS.sobrecarga.cost - 2);
});
