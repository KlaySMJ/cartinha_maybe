import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { HAND_LIMIT } from '../src/data/config.js';
import * as B from '../src/engine/battle/index.js';
import { enemyAction, enemyTurn } from '../src/engine/ai/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { drawEnemies, winBattle } from '../src/engine/run/index.js';
import { drawn } from '../src/ui/art/index.js';

function setup({ hand = [], mine = [], foes = [], foeHand = [], cls = 'cacador', seed = 7, arma, armaDele, fase = 0 } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: 'rodolf', cls, seed, record: true });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy, por = l => l.map(id => ({ uid: b.nextUid++, id })), pega = (s, id) => { b.sides[s].weapon = { uid: b.nextUid++, id, atk: CARDS[id].atk, dur: CARDS[id].dur, kw: [], attacks: 1 }; };
  p.mana = p.maxMana = 7; p.hand = por(hand); e.hand = por(foeHand);
  if (arma) pega('player', arma); if (armaDele) pega('enemy', armaDele);
  e.fase = fase; b.events = [];
  return { b, p, e, h: p.hand.map(c => c.uid), m: mine.map(id => put('player', id)), f: foes.map(id => put('enemy', id)) };
}
const ids = side => side.board.map(c => c.id);
// Vai para o turno inimigo de número n, sem jogar nada.
const vez = (x, n) => { x.e.turns = n - 1; B.endTurn(x.b); };

test('Rodolf: 40 de vida, 40 cartas, até 3 cópias, tudo desenhado e sem carta sem frase', () => {
  const E = ENEMIES.rodolf, d = drawn();
  assert.equal(E.hp, 40); assert.equal(Object.values(E.deck).reduce((a, n) => a + n), 40); assert.ok(Object.values(E.deck).every(n => n <= 3));
  for (const id of [...Object.keys(E.deck), 'irmao2', 'irmao3', 'recruta_orc', 'presas']) { assert.ok(CARDS[id].fine, id); assert.ok(d.includes(id), 'sem desenho: ' + id); }
  for (const id of ['heroi_rodolf', 'heroi_rodolf_1', 'heroi_rodolf_2', 'heroi_rodolf_javali', 'p_meu', 'p_vilao', 'p_reiporcos', 'p_javali', 'p_segredo']) assert.ok(d.includes(id), id);
  assert.ok(PASSIVES.javali.secret);
});
test('run salva com o boss provisório passa a ter o Rodolf', () => {
  const run = debugRun(3, 'cacador', 'rodolf'); run.enemies[9] = 'provisorio';
  assert.equal(drawEnemies(run).enemies[9], 'rodolf');
  winBattle(run, {}); assert.equal(run.stage, 'vitoria');
});
// Roda o roubo com várias sementes e conta o que ele levou.
const sorteia = op => { const r = { arma: 0, criatura: 0, carta: 0, nada: 0 }; for (let seed = 1; seed <= 90; seed++) { const x = setup({ ...op, seed }); vez(x, 3); const ev = x.b.events.find(q => q.t === 'steal'); r[ev?.what || 'nada']++; op.confere?.(x, ev); } return r; };
test('É Meu!: sorteia entre arma, criatura e carta da mão, sem ordem', () => {
  const r = sorteia({ arma: 'katana', mine: ['cavaleiro', 'estagiario', 'cavaleiro'], hand: ['cavaleiro', 'estagiario'], cls: 'shinobi' });
  assert.ok(r.arma > 15 && r.criatura > 15 && r.carta > 15, JSON.stringify(r)); assert.equal(r.nada, 0);
});
test('É Meu!: só sorteia o que você tem', () => {
  assert.equal(sorteia({ arma: 'katana', cls: 'shinobi' }).arma, 90); assert.equal(sorteia({ mine: ['cavaleiro'] }).criatura, 90);
  assert.equal(sorteia({ hand: ['cavaleiro'] }).carta, 90); assert.equal(sorteia({}).nada, 90);
});
test('É Meu!: a criatura também é sorteada, e não volta', () => {
  const quais = new Set(); sorteia({ mine: ['cavaleiro', 'estagiario'], confere: (x, ev) => { quais.add(ev.id); assert.equal(x.p.board.length, 1); assert.ok(x.e.hand.some(c => c.uid === ev.target)); assert.equal(x.e.board.length, 0); assert.ok(!x.p.discard.some(c => c.uid === ev.target)); } });
  assert.equal(quais.size, 2);
});
test('É Meu!: a arma vai para a mão dele, sem os bônus, e a dele fica equipada', () => {
  const x = setup({ arma: 'katana', armaDele: 'tridente', cls: 'shinobi' }); x.p.weapon.atk += 2; const u = x.p.weapon.uid; vez(x, 3);
  assert.equal(x.p.weapon, null); assert.equal(x.e.weapon.id, 'tridente'); assert.deepEqual(x.e.hand.find(c => c.uid === u), { uid: u, id: 'katana' });
});
test('É Meu!: só a cada 3 turnos', () => {
  for (const [n, rouba] of [[1, false], [2, false], [3, true], [4, false], [6, true]]) { const x = setup({ mine: ['cavaleiro'] }); vez(x, n); assert.equal(x.p.board.length, rouba ? 0 : 1, 'turno ' + n); }
});
test('É Meu!: com a mão dele cheia, a criatura vai para o descarte dele', () => {
  const x = setup({ mine: ['cavaleiro'], foeHand: Array(HAND_LIMIT).fill('campeao_rei') }); vez(x, 3);
  assert.equal(x.p.board.length, 0); assert.ok(x.e.discard.some(c => c.uid === x.m[0].uid));
});
test('Vilão Principal, com um terço da vida: magia não mira nem fere o Rodolf, mas fere os orcs', () => {
  const x = setup({ hand: ['sobrecarga'], cls: 'hacker', fase: 2 });
  assert.notEqual(B.whyNotPlay(x.b, 'player', x.h[0]), '');
  const y = setup({ hand: ['sobrecarga'], foes: ['carrasco'], cls: 'hacker', fase: 2 });
  assert.deepEqual(B.validTargets(y.b, 'player', 'inimigo', CARDS.sobrecarga), [y.f[0].uid]);
  B.playCard(y.b, 'player', y.h[0], { targets: [y.f[0].uid] }); assert.equal(y.e.board.length, 0); assert.equal(y.e.hp, 40);
  const z = setup({ hand: ['chuva'], foes: ['carrasco'], cls: 'shinobi', fase: 2 });
  B.playCard(z.b, 'player', z.h[0]); assert.equal(z.e.hp, 40); assert.equal(z.f[0].hp, 3); assert.ok(z.b.events.some(ev => ev.t === 'immune'));
});
test('Vilão Principal: nos outros chefes a magia continua acertando', () => {
  const b = B.createBattle({ deck: Array(20).fill('sobrecarga'), enemyId: 'lince', cls: 'hacker', seed: 1 }); B.mulligan(b, []); b.sides.player.mana = 7;
  B.playCard(b, 'player', b.sides.player.hand[0].uid, { targets: ['hero:enemy'] }); assert.ok(b.sides.enemy.hp < 30);
});
test('Vilão Principal: criatura e arma ferem o Rodolf', () => {
  const x = setup({ mine: ['cavaleiro'], arma: 'katana', cls: 'shinobi' });
  B.attack(x.b, x.m[0].uid, 'hero:enemy'); const n = x.e.hp; assert.ok(n < 40); B.heroAttack(x.b, 'hero:enemy'); assert.ok(x.e.hp < n);
});
test('Rei dos Porcos: orcs têm Investida só depois da primeira fase e com ele armado, e criatura roubada não', () => {
  const x = setup({ foes: ['carrasco', 'cavaleiro'], armaDele: 'tridente' }), [o, c] = x.f;
  assert.ok(!B.hasKw(x.b, o, 'Investida'), 'a arma sozinha não basta');
  for (const fase of [1, 2]) { x.e.fase = fase; assert.ok(B.hasKw(x.b, o, 'Investida')); assert.ok(!B.hasKw(x.b, c, 'Investida')); }
  x.e.weapon = null; assert.ok(!B.hasKw(x.b, o, 'Investida'), 'sem arma, perde');
});
test('A coroa se parte: muda com 26 e com 13 de vida, avisa e não volta atrás com cura', () => {
  const golpe = hp => { const x = setup({ mine: ['cavaleiro'] }), d = CARDS.cavaleiro.atk; x.e.hp = hp + d; B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.equal(x.e.hp, hp); return x; };
  for (const [hp, fase] of [[27, 0], [26, 1], [14, 1], [13, 2]]) { const x = golpe(hp); assert.equal(x.e.fase, fase, hp + ' de vida'); assert.equal(x.b.events.filter(v => v.t === 'crown').length, fase ? 1 : 0); }
  const x = golpe(26); x.e.hp = 40; B.endTurn(x.b); assert.equal(x.e.fase, 1); assert.ok(!x.b.events.slice().some(v => v.t === 'crown' && v.fase === 2));
});
test('A coroa se parte: com mais vida, os limites sobem junto', () => {
  const x = setup({ mine: ['cavaleiro'] }); x.e.maxHp = 53; x.e.hp = 35 + CARDS.cavaleiro.atk; B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.equal(x.e.fase, 1);
});
test('Fases: a magia fere o Rei e o General, e ele só rouba enquanto é Rei', () => {
  for (const fase of [0, 1]) { const x = setup({ hand: ['sobrecarga'], cls: 'hacker', fase }); B.playCard(x.b, 'player', x.h[0], { targets: ['hero:enemy'] }); assert.ok(x.e.hp < 40); }
  for (const [fase, rouba] of [[0, true], [1, false], [2, false]]) { const x = setup({ mine: ['cavaleiro'], fase }); vez(x, 3); assert.equal(x.b.events.some(v => v.t === 'steal'), rouba, 'fase ' + fase); }
});
test('A IA joga primeiro os orcs que já entram atacando', () => {
  const x = setup({ foeHand: ['carrasco'], fase: 1, armaDele: 'tridente' }); B.endTurn(x.b); x.e.hand = x.e.hand.filter(c => c.id === 'carrasco').slice(0, 1); x.e.mana = 4; const v = x.p.hp;
  x.e.weapon.attacks = 0; B.act(x.b, enemyAction(x.b)); B.act(x.b, enemyAction(x.b)); assert.equal(x.p.hp, v - CARDS.carrasco.atk);
});
test('Orcs: espinhos, irmãos, carrasco, condenado, capitã e campeão', () => {
  const a = setup({ mine: ['cavaleiro'], foes: ['guarda_espinhos'], arma: 'katana', cls: 'shinobi' }), v = a.p.hp; a.p.passives = []; // sem a passiva do Shinobi, que tira 1 do dano devolvido
  B.heroAttack(a.b, a.f[0].uid); assert.equal(a.p.hp, v - 1 - 1); // 1 de volta e 1 dos espinhos
  const i = setup({ mine: ['cavaleiro'], foes: ['irmao1'] }); B.attack(i.b, i.m[0].uid, i.f[0].uid); assert.deepEqual(ids(i.e), ['irmao2']);
  i.e.board[0].hp = 0; B.endTurn(i.b); assert.ok(ids(i.e).includes('irmao3'));
  const k = setup({ mine: ['estagiario'], foes: ['carrasco'] }); k.e.hp = 30; B.attack(k.b, k.m[0].uid, k.f[0].uid); assert.equal(k.e.hp, 32);
  const d = setup({ mine: ['cavaleiro', 'cavaleiro'], foes: ['condenado'] }), antes = d.m[1].hp; d.f[0].hp = 1; B.attack(d.b, d.m[0].uid, d.f[0].uid); assert.equal(d.m[1].hp, antes - 1);
  const c = setup({ mine: ['cavaleiro'], foes: ['armeiro'], foeHand: ['capita', 'campeao_rei'] }); B.endTurn(c.b); c.e.mana = 20;
  B.playCard(c.b, 'enemy', c.e.hand.find(q => q.id === 'capita').uid); assert.equal(c.f[0].atk, 2);
  B.playCard(c.b, 'enemy', c.e.hand.find(q => q.id === 'campeao_rei').uid); assert.equal(c.p.board.length, 0); assert.ok(c.e.hand.some(q => q.id === 'cavaleiro'));
});
test('IA: usa o Arsenal Real para buscar arma e depois equipa', () => {
  const x = setup({ foeHand: ['arsenal'] }); B.endTurn(x.b); x.e.hand = x.e.hand.filter(c => c.id === 'arsenal'); x.e.mana = 7;
  const a = enemyAction(x.b); assert.equal(a.uid, x.e.hand[0].uid); B.act(x.b, a); assert.equal(CARDS[x.e.hand[0].id].type, 'arma');
  B.act(x.b, enemyAction(x.b)); assert.ok(x.e.weapon);
});
test('Secreta: levanta javali com 15, limpa a mesa sem Ao morrer e encerra o seu turno', () => {
  const x = setup({ mine: ['cavaleiro', 'cavaleiro'], foes: [], hand: ['cavaleiro'], armaDele: 'tridente' }); x.e.hp = 1; x.e.board = [];
  const outro = x.m[1].uid; B.attack(x.b, x.m[0].uid, 'hero:enemy');
  assert.equal(x.b.winner, null); assert.equal(x.e.hp, 15); assert.equal(x.p.board.length, 0); assert.equal(x.e.weapon.id, 'presas');
  assert.equal(x.b.active, 'enemy'); assert.ok(x.p.discard.some(c => c.uid === outro)); assert.equal(x.p.hand.length, 3, 'compra 2');
  const ev = x.b.events.map(q => q.t); assert.ok(ev.indexOf('fall') < ev.indexOf('rise'));
  B.heroAttack(x.b, 'hero:player'); assert.equal(x.e.weapon.id, 'presas', 'não quebra');
  x.e.hp = 0; B.endTurn(x.b); assert.equal(x.b.winner, 'player', 'só levanta uma vez');
});
test('Secreta: compra 2 mesmo com 1 carta no baralho, porque ele recomeça', () => {
  const x = setup({ mine: ['cavaleiro'] }); x.e.hp = 1; x.p.deck = x.p.deck.slice(0, 1); B.attack(x.b, x.m[0].uid, 'hero:enemy');
  assert.equal(x.b.winner, null); assert.equal(x.p.hand.length, 2); assert.equal(x.p.resets, 1);
});
test('Javali: com as presas os orcs continuam com Investida; magias não o afetam e o Cavaleiro perde o bônus da arma', () => {
  const x = setup({ mine: ['cavaleiro'] }); x.e.hp = 1; B.attack(x.b, x.m[0].uid, 'hero:enemy');
  assert.equal(x.e.hp, 15); assert.equal(x.e.fase, 2); assert.ok(B.spellProof(x.b, 'enemy'));
  const y = setup({ foes: ['carrasco', 'cavaleiro_javali'], fase: 2 }); y.e.weapon = { uid: 997, id: 'presas', atk: 3, dur: 1, kw: [], attacks: 1 };
  assert.ok(B.hasKw(y.b, y.f[0], 'Investida')); assert.equal(B.getAtk(y.b, y.f[1]), 3); y.e.weapon.id = 'tridente'; assert.equal(B.getAtk(y.b, y.f[1]), 5);
});
test('Secreta: orcs que deixariam outro ao morrer somem da mesa', () => {
  const x = setup({ foes: ['irmao1', 'condenado'], mine: ['cavaleiro'] }); x.e.hp = 0; B.endTurn(x.b);
  assert.equal(x.e.hp, 15); assert.ok(!ids(x.e).includes('irmao2'));
});
test('Javali: não rouba, não troca as presas e atropela', () => {
  const x = setup({ foeHand: ['lamina_ruina'], mine: [] }); x.e.hp = 0; x.e.turns = 1; B.endTurn(x.b); // levanta antes do turno dele
  x.e.mana = 7; const l = x.e.hand.find(c => c.id === 'lamina_ruina'); assert.notEqual(B.whyNotPlay(x.b, 'enemy', l.uid), '');
  const y = setup({ mine: ['estagiario'] }); y.e.once.rise = true; y.e.weapon = { uid: 998, id: 'presas', atk: 3, dur: 1, kw: [], attacks: 1 }; vez(y, 3);
  assert.equal(y.p.board.length, 1, 'não rouba'); const v = y.p.hp; B.heroAttack(y.b, y.m[0].uid); assert.equal(y.p.hp, v - (3 - CARDS.estagiario.hp));
});
test('a IA joga lutas inteiras com as três classes', () => {
  for (const cls of ['cacador', 'shinobi', 'hacker']) for (let seed = 1; seed < 9; seed++) {
    const run = debugRun(seed, cls, 'rodolf'), b = B.createBattle({ cls, deck: run.deck, passives: run.passives, enemyId: 'rodolf', seed }); B.mulligan(b, []);
    for (let i = 0; i < 500 && !b.winner; i++) {
      if (b.active === 'enemy') { enemyTurn(b); continue; }
      const c = b.sides.player.hand.find(h => !B.whyNotPlay(b, 'player', h.uid) && !CARDS[h.id].target && !CARDS[h.id].tribute), a = b.sides.player.board.find(q => B.canAttack(b, q));
      if (c) B.playCard(b, 'player', c.uid); else if (a) B.attack(b, a.uid, B.attackTargets(b, a)[0]); else B.endTurn(b);
    }
    assert.ok(b.winner, cls + seed);
  }
});
