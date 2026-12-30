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
  const put = (s, id, slot) => { const d = CARDS[id]; const c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player;
  p.mana = p.maxMana = 7;
  p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  return { b, p, e: b.sides.enemy, h: p.hand.map(c => c.uid), m: mine.map((id, i) => put('player', id, i)), f: foes.map((id, i) => put('enemy', id, i)) };
}
const HERO = 'hero:enemy';

test('hacker: deck de 10, 4 arquétipos do começo e 7 passivas', () => {
  const c = CLASSES.hacker;
  assert.equal(c.deck.length, 10);
  for (const id of c.deck) assert.ok(CARDS[id], id);
  for (const a of Object.keys(c.archetypes).filter(x => x !== c.novo.arch)) assert.equal(Object.values(CARDS).filter(d => d.arch === a && !d.novo && !d.terceiro && !d.inicial && !d.descoberta).length, { malware: 8 }[a] ?? 6, a);
  assert.equal(Object.values(PASSIVES).filter(p => p.cls === 'hacker' && !p.boss && !p.terceiro).length, 7);
  const run = newRun(3, 'hacker');
  assert.equal(makePacks(run).length, 3); assert.equal(new Set(makePassives(run)).size, 3);
});

test('Overclock: 1 de dano aleatório a cada 2 magias, e a conta passa de um turno para o outro', () => {
  const joga = passives => { const { b, e, p, h, f } = setup({ hand: ['ping', 'ping', 'ping', 'ping', 'ping'], foes: ['trollpai'], passives }); p.mana = 99; f[0].hp = f[0].maxHp = 40; const total = () => e.hp + f[0].hp, dif = []; e.hp = e.maxHp = 60; for (const uid of h) { const v = total(); B.playCard(b, 'player', uid, { targets: [HERO] }); dif.push(v - total()); } return dif; };
  assert.deepEqual(joga(), [3, 4, 3, 4, 3]); assert.deepEqual(joga(['superaquecimento']), [3, 5, 3, 4, 3], 'Superaquecimento: uma vez por turno');
  const { b, e, p, h } = setup({ hand: ['ping', 'ping'] }); p.mana = 99; e.hp = e.maxHp = 60; B.playCard(b, 'player', h[0], { targets: [HERO] }); assert.equal(PASSIVES.overclock.conta(p), 1); B.endTurn(b); e.hand = []; e.board = []; B.endTurn(b); p.mana = 99; const v = e.hp; B.playCard(b, 'player', h[1], { targets: [HERO] }); assert.equal(v - e.hp, 4);
});

test('Overclock sorteia entre herói e criaturas, e o Cooler de Gelo dobra o dano', () => {
  const hit = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const { b, e, h, f } = setup({ hand: ['ping', 'ping'], foes: ['trollpai'], passives: ['turbinado'] });
    b.rng = seed * 7919;
    B.playCard(b, 'player', h[0], { targets: [HERO] }); B.playCard(b, 'player', h[1], { targets: [HERO] });
    const onHero = e.maxHp - 6 - e.hp, onFoe = CARDS.trollpai.hp - f[0].hp;
    assert.equal(onHero + onFoe, 2);
    hit.add(onHero ? 'hero' : 'foe');
  }
  assert.equal(hit.size, 2);
});

test('Ctrl+V copia a próxima magia comum de custo até 3 e ignora as outras', () => {
  const { b, p, e, h, f } = setup({ hand: ['telaazul', 'ping', 'firewall'], foes: ['rato', 'rato'] });
  p.mana = 20;
  assert.match(B.whyNotPower(b), /0\/4/);
  p.power.progress = 4;
  const mao = p.hand.length;
  B.usePower(b);
  assert.equal(p.hand.length, mao + 1);
  B.playCard(b, 'player', h[0], { targets: [f[0].uid] });
  assert.equal(p.copyNext, true, 'custo 4 não gasta a cópia');
  assert.equal(e.board.length, 1);
  B.playCard(b, 'player', h[2]);
  assert.equal(p.copyNext, true, 'magia de campo não gasta a cópia');
  e.board = []; // só o herói pode ser sorteado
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

test('Firewall queima só a primeira criatura que ataca em cada turno, também quando o alvo é uma criatura', () => {
  const { b, p, h, f, m } = setup({ hand: ['firewall'], mine: ['servidor'], foes: ['trollpai', 'orc'] }); f[0].hp = f[1].hp = 30; m[0].hp = 60; m[0].atk = 0;
  B.playCard(b, 'player', h[0]); B.endTurn(b); b.sides.enemy.hand = [];
  B.attack(b, f[0].uid, m[0].uid); B.attack(b, f[1].uid, m[0].uid); assert.deepEqual([f[0].hp, f[1].hp], [28, 30]);
  assert.equal(p.fields[0].id, 'firewall');
});
test('Firewall reduz 2 só no primeiro ataque direto de cada turno e dura 3 turnos', () => {
  const { b, p, h, f } = setup({ hand: ['firewall'], foes: ['trollpai', 'sapo'] }); f[0].atk = 5;
  B.playCard(b, 'player', h[0]);
  B.endTurn(b);
  const hp = p.hp;
  B.attack(b, f[0].uid, 'hero:player'); assert.equal(p.hp, hp - 3);
  B.attack(b, f[1].uid, 'hero:player'); assert.equal(p.hp, hp - 4);
  B.endTurn(b); B.endTurn(b);
  B.attack(b, f[0].uid, 'hero:player'); assert.equal(p.hp, hp - 7);
  B.endTurn(b); B.endTurn(b); B.endTurn(b);
  assert.equal(p.fields.length, 0);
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
  B.playCard(b, 'player', h[1]);
  assert.equal(b.sides.player.hand.at(-1).id, 'script', 'Baixar Mais RAM dá um Script Pronto');
  assert.equal(b.sides.player.deck.filter(c => c.id === 'script').length, 2, 'e embaralha dois no baralho');
  assert.equal(B.getAtk(b, m[0]), CARDS.drone.atk + 2);
  B.endTurn(b);
  assert.equal(B.getAtk(b, m[0]), CARDS.drone.atk);
});

test('magia de campo não reage a si mesma; Pendrive fere no início do seu turno', () => {
  const { b, e, h, f } = setup({ hand: ['newsletter', 'pendrive'], foes: ['trollpai'] });
  const total = () => e.hp + f[0].hp;
  const t0 = total();
  B.playCard(b, 'player', h[0]); assert.equal(total(), t0);
  B.playCard(b, 'player', h[1], { targets: [f[0].uid] }); assert.equal(total(), t0 - 2, 'Newsletter e Overclock');
  const hp = f[0].hp;
  B.endTurn(b); assert.equal(f[0].hp, hp);
  B.endTurn(b); assert.equal(f[0].hp, hp - 2);
});

test('Servidor do Porão e Modo Madrugada barateiam a magia certa', () => {
  const { b, p, h } = setup({ hand: ['ping', 'ping', 'sobrecarga'], mine: ['servidor'], passives: ['madrugada'] });
  const cost = i => B.getCost(b, 'player', p.hand.find(c => c.uid === h[i]));
  assert.equal(cost(0), 0); B.playCard(b, 'player', h[0], { targets: [HERO] });
  assert.equal(cost(1), 1); B.playCard(b, 'player', h[1], { targets: [HERO] });
  assert.equal(cost(2), CARDS.sobrecarga.cost - 2);
});
