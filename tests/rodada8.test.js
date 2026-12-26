import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PACK_SIZE } from '../src/data/config.js';
import { PASSIVES } from '../src/data/passives/index.js';
import * as B from '../src/engine/battle/index.js';
import { enemyAction, enemyTurn } from '../src/engine/ai/index.js';
import { debugRun, debugShop } from '../src/engine/run/debug.js';
import { useShop } from '../src/engine/run/shop.js';
import { drawn } from '../src/ui/art/index.js';

function setup({ hand = [], mine = [], foes = [], enemy = 'lince', cls = 'cacador', seed = 7 } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: enemy, cls, seed, record: true });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equip: null, sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy;
  p.mana = p.maxMana = 7; p.hand = hand.map(id => ({ uid: b.nextUid++, id })); e.hand = [];
  b.events = [];
  return { b, p, e, h: p.hand.map(c => c.uid), m: mine.map(id => put('player', id)), f: foes.map(id => put('enemy', id)) };
}
const ids = side => side.board.map(c => c.id);
// Vai para o turno inimigo de número n, sem jogar nada nos anteriores.
const turnoRival = (x, n) => { x.e.turns = n - 1; B.endTurn(x.b); };
const joga = (x, id, o = {}) => { const uid = x.b.nextUid++; x.e.mana = 9; x.e.hand.push({ uid, id }); B.playCard(x.b, 'enemy', uid, o); return uid; };
const tem = (x, t) => x.b.events.filter(e => e.t === t);

test('rodada 8: dois inimigos de 30 de vida, 38 cartas, até 3 cópias, e pacotes sempre de 3', () => {
  const l = Object.values(ENEMIES).filter(e => e.round === 8); assert.equal(l.length, 2); assert.equal(PACK_SIZE, 3);
  for (const e of l) { assert.equal(e.hp, 30); assert.equal(Object.values(e.deck).reduce((a, n) => a + n), 38); assert.ok(Object.values(e.deck).every(n => n <= 3)); for (const i of e.passives) assert.ok(PASSIVES[i], i); }
  for (const item of [null, 'espada', 'bomba', 'gancho']) assert.ok(drawn().includes(PASSIVES.bau.face({ item })));
});

test('Lince: baú a cada 2 turnos, primeiro a espada e depois sorteio', () => {
  let x = setup(); turnoRival(x, 1); assert.equal(tem(x, 'chest').length, 0);
  x = setup(); assert.equal(PASSIVES.bau.face(x.e), 'bau_espada'); turnoRival(x, 2); assert.deepEqual([x.e.weapon.id, x.e.weapon.atk, x.e.weapon.dur], ['espada_madeira', 3, 2]);
  const usa = (item, mine) => { const x = setup({ mine }); x.e.item = item; turnoRival(x, 4); return x; };
  x = setup({ mine: ['orc', 'estagiario'] }); const vida = x.m[0].hp; x.e.item = 'bomba'; turnoRival(x, 4); assert.equal(vida - x.m[0].hp, 3, 'bomba na mais forte');
  x = usa('gancho', ['orc', 'estagiario']); assert.deepEqual(ids(x.p), ['orc']); assert.ok(x.p.hand.some(c => c.uid === x.m[1].uid));
  x = setup(); B.endTurn(x.b); joga(x, 'ferreiro'); B.endTurn(x.b); x.e.item = 'espada'; turnoRival(x, 6); assert.deepEqual([x.e.weapon.id, x.e.weapon.dur], ['espada_montanha', 4], 'conserta a que ele já tem');
  const saiu = new Set(); for (let seed = 1; seed < 40; seed++) { x = setup({ seed }); turnoRival(x, 2); saiu.add(x.e.item); assert.equal(PASSIVES.bau.face(x.e), 'bau_' + x.e.item); } assert.equal(saiu.size, 3);
});

test('Lince: ataca com a arma, leva o dano de volta e quebra tudo em volta', () => {
  const x = setup({ mine: ['orc', 'cavaleiro', 'estagiario'] }); B.endTurn(x.b); joga(x, 'ferreiro');
  const [a, c, d] = x.m, antes = [c.hp, d.hp], hp = x.e.hp, back = B.getAtk(x.b, a);
  B.heroAttack(x.b, a.uid);
  assert.ok(a.hp <= 0); assert.equal(x.e.hp, hp - back); assert.deepEqual([c.hp, d.hp], antes.map(n => n - 1)); assert.equal(x.e.weapon.dur, 1);
  assert.throws(() => B.heroAttack(x.b, c.uid), /já atacou/);
});

test('Lince: a IA equipa, bate com a arma e some com ela quando acaba', () => {
  const x = setup(); x.e.deck = []; B.endTurn(x.b); x.e.item = 'gancho'; x.e.hand = [{ uid: 990, id: 'ferreiro' }]; x.e.mana = 5; const hp = x.p.hp;
  enemyTurn(x.b); assert.equal(x.p.hp, hp - 5); assert.equal(x.e.weapon.dur, 1); B.endTurn(x.b);
  x.e.hand = []; assert.equal(enemyAction(x.b).t, 'heroAttack');
  while (x.b.active === 'enemy') enemyTurn(x.b); assert.equal(x.e.weapon, null); assert.ok(!x.e.discard.some(c => c.id === 'espada_montanha'));
});

test('Lince: cartas', () => {
  let x = setup({ mine: ['cavaleiro'] }); B.endTurn(x.b); const n = x.e.hand.length;
  joga(x, 'fadinha'); assert.equal(x.e.weapon, null); joga(x, 'guardiao_pedra'); assert.ok(!B.canAttack(x.b, x.e.board[1]));
  x = setup({ mine: ['cavaleiro'] }); B.endTurn(x.b); joga(x, 'ferreiro'); joga(x, 'fadinha'); assert.equal(B.getWeaponAtk(x.b, 'enemy'), 6); joga(x, 'guardiao_pedra'); assert.ok(B.canAttack(x.b, x.e.board.find(c => c.id === 'guardiao_pedra')), 'armado, tem Investida');
  x = setup(); B.endTurn(x.b); x.e.hand = []; joga(x, 'bau_grande'); joga(x, 'coruja_tagarela'); assert.ok(x.e.hand.some(c => c.id === 'bau_grande'));
  x = setup({ foes: ['cavalo_emburrado'] }); B.endTurn(x.b); joga(x, 'escudo_madeira', { targets: [x.f[0].uid] }); assert.ok(x.f[0].block); assert.equal(x.f[0].hp, 5);
  x = setup({ mine: ['orc', 'estagiario'] }); B.endTurn(x.b); joga(x, 'templo_agua'); x.m[1].hp = 2; B.endTurn(x.b); assert.ok(!B.canAttack(x.b, x.m[1])); assert.equal(B.heldBy(x.b, x.m[1]), 'Templo da Água'); x.m[1].hp = 3; assert.ok(B.canAttack(x.b, x.m[1]));
  x = setup(); B.endTurn(x.b); joga(x, 'espada_lendaria'); const hp = x.p.hp; B.heroAttack(x.b, 'hero:player'); assert.equal(x.p.hp, hp - 6);
  x = setup(); B.endTurn(x.b); joga(x, 'espada_lendaria'); x.e.hp = 19; const h2 = x.p.hp; B.heroAttack(x.b, 'hero:player'); assert.equal(x.p.hp, h2 - 4);
});

test('Cobra: se esconde no próprio barril, que pode ser atacado com a mesa cheia; sem quebrar, dá o bote', () => {
  const x = setup({ enemy: 'cobra', mine: ['drone', 'drone'], foes: ['soldado47', 'soldado47', 'soldado47'] }); turnoRival(x, 2);
  assert.equal(x.e.barrel, 6); assert.equal(x.e.board.length, 3, 'não ocupa vaga'); x.e.hand = []; B.endTurn(x.b);
  assert.ok(B.attackTargets(x.b, x.m[0]).includes('hero:enemy')); const v = x.e.hp, a = B.getAtk(x.b, x.m[0]); B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.equal(x.e.hp, v); assert.equal(x.e.barrel, Math.max(0, 6 - a));
  const y = setup({ enemy: 'cobra' }); turnoRival(y, 2); y.e.hand = []; B.endTurn(y.b); const hp = y.p.hp; B.endTurn(y.b); assert.equal(y.p.hp, hp - 4); assert.equal(y.e.barrel, 0); assert.equal(tem(y, 'ambush').length, 1);
});

test('Cobra: quebrar o barril acha a Cobra ou chama um guarda, e não há bote', () => {
  const r = { achou: 0, alarme: 0 };
  for (let seed = 1; seed <= 60; seed++) {
    const x = setup({ enemy: 'cobra', mine: ['orc'], seed }); turnoRival(x, 2); x.e.hand = []; B.endTurn(x.b);
    const hp = x.e.hp; x.e.barrel = 3; B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.ok(!B.hidden(x.b, 'enemy'));
    if (x.e.board.length) { r.alarme++; assert.deepEqual(ids(x.e), ['guarda_plantao']); assert.equal(x.e.hp, hp); } else { r.achou++; assert.equal(x.e.hp, hp - 4); }
    const vida = x.p.hp; x.e.board = []; B.endTurn(x.b); assert.equal(x.p.hp, vida, 'sem bote');
  }
  assert.ok(r.achou > 15 && r.alarme > 15, JSON.stringify(r));
});

test('Cobra: barril de carta sempre dá o alarme, e os guardas reagem a qualquer barril', () => {
  for (let seed = 1; seed <= 12; seed++) { const x = setup({ enemy: 'cobra', seed }); B.endTurn(x.b); joga(x, 'barril_reserva'); const hp = x.e.hp; x.e.board[0].hp = 0; B.endTurn(x.b); assert.deepEqual(ids(x.e), ['guarda_plantao']); assert.equal(x.e.hp, hp); }
  const x = setup({ enemy: 'cobra', mine: ['orc'], foes: ['guarda_distraido', 'guarda_noite'] }); x.e.barrel = 3; B.attack(x.b, x.m[0].uid, 'hero:enemy');
  assert.equal(x.f[0].sono, 'distraido'); assert.equal(B.getAtk(x.b, x.f[1]), 5); B.endTurn(x.b); assert.ok(!B.canAttack(x.b, x.f[0])); assert.ok(B.canAttack(x.b, x.f[1])); B.endTurn(x.b); assert.ok(!x.f[0].sono);
});

test('Cobra: cartas', () => {
  let x = setup({ enemy: 'cobra', foes: ['guarda_distraido', 'arbusto'] }); turnoRival(x, 1); assert.equal(B.getAtk(x.b, x.f[1]), 2);
  joga(x, 'barril_reserva'); assert.ok(B.canAttack(x.b, x.f[0]), 'barril inteiro não distrai');
  x = setup({ enemy: 'cobra', mine: ['orc'] }); B.endTurn(x.b); joga(x, 'dardo', { targets: [x.m[0].uid] }); assert.ok(x.m[0].sono); B.endTurn(x.b); assert.ok(!B.canAttack(x.b, x.m[0])); B.endTurn(x.b); assert.ok(!x.m[0].sono); B.endTurn(x.b); assert.ok(B.canAttack(x.b, x.m[0]));
  x = setup({ enemy: 'cobra', foes: ['guarda_noite', 'barril'] }); x.f[1].hp = 0; B.endTurn(x.b); assert.equal(B.getAtk(x.b, x.f[0]), 5);
  x = setup({ enemy: 'cobra', foes: ['barril', 'barril'] }); B.endTurn(x.b); x.e.hand = []; joga(x, 'concha'); assert.equal(x.e.hand.length, 3);
  x = setup({ enemy: 'cobra' }); B.endTurn(x.b); x.e.hand = []; joga(x, 'vibora'); assert.ok(B.canAttack(x.b, x.e.board[0])); assert.equal(B.getAtk(x.b, x.e.board[0]), 6); B.endTurn(x.b); assert.equal(B.getAtk(x.b, x.e.board[0]), 2);
  x = setup({ enemy: 'cobra', hand: ['cavaleiro'] }); B.endTurn(x.b); joga(x, 'mina'); x.e.hand = []; B.endTurn(x.b); x.p.mana = 7; B.playCard(x.b, 'player', x.h[0]); assert.equal(x.p.board.length, CARDS.cavaleiro.hp > 3 ? 1 : 0); assert.equal(x.e.mines, 0);
  x = setup({ enemy: 'cobra', mine: ['trex'], foes: ['barril'] }); B.endTurn(x.b); const v = x.m[0].hp; joga(x, 'costas', { targets: [x.m[0].uid] }); assert.equal(x.m[0].hp, v - 3); x.e.barrel = 3; joga(x, 'costas', { targets: [x.m[0].uid] }); assert.ok(x.m[0].hp <= v - 8);
  x = setup({ enemy: 'cobra', foes: ['torre_vigia'], mine: ['orc', 'estagiario'] }); B.endTurn(x.b); const w = x.m[1].hp; B.endTurn(x.b); assert.equal(w - x.m[1].hp, 2);
  x = setup({ enemy: 'cobra', foes: ['soldado47', 'carroca_barris'] }); x.f[0].hp = x.f[1].hp = 0; B.endTurn(x.b); assert.deepEqual(ids(x.e).sort(), ['barril', 'barril', 'soldado48']);
  x = setup({ enemy: 'cobra', mine: ['trex', 'estagiario'] }); B.endTurn(x.b); const t = x.m[0].hp; joga(x, 'engenhoca'); assert.equal(t - x.m[0].hp, 4);
  x = setup({ enemy: 'cobra' }); B.endTurn(x.b); joga(x, 'alarme'); B.endTurn(x.b); B.endTurn(x.b); assert.deepEqual(ids(x.e).filter(i => i === 'reforco'), ['reforco']);
});

test('loja de teste: mostra só as opções escolhidas, com as moedas pedidas, ou sorteia', () => {
  const run = debugRun(5, 'hacker', 'medusa', false, 5); assert.equal(run.stage, 'loja');
  const o = debugShop(run, ['vitrine', 'passiva', 'especial'], 7); assert.deepEqual(o.options, ['vitrine', 'passiva', 'especial']); assert.equal(o.points, 7);
  for (const id of o.options) assert.equal(o.show[id].length, 3);
  useShop(run, 'vitrine', 0); useShop(run, 'passiva', { sai: 0, entra: 0 }); useShop(run, 'especial', 0); assert.equal(o.points, 0);
  assert.equal(debugShop(run).options.length, 3); assert.equal(run.offer.points, 3);
});
