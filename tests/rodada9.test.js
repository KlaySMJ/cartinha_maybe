import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import * as B from '../src/engine/battle/index.js';
import { enemyAction, enemyTurn } from '../src/engine/ai/index.js';
import { drawn } from '../src/ui/art/index.js';

function setup({ hand = [], mine = [], foes = [], enemy = 'contrario', cls = 'cacador', seed = 7 } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: enemy, cls, seed, record: true });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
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

// Vai para o seu turno que vem depois do turno inimigo de número n.
const turnoMeu = (x, n) => { turnoRival(x, n); x.e.hand = []; B.endTurn(x.b); x.p.mana = 9; };
const minha = (x, id, o = {}) => { const uid = x.b.nextUid++; x.p.hand.push({ uid, id }); B.playCard(x.b, 'player', uid, o); return B.find(x.b, uid); };
const vivas = (atk, hp) => c => { c.atk = atk; c.hp = c.maxHp = hp; return c; };

test('rodada 9: dois inimigos, 36 e 38 de vida, 40 cartas, até 3 cópias, com desenho nas passivas', () => {
  const l = Object.values(ENEMIES).filter(e => e.round === 9); assert.equal(l.length, 2);
  for (const e of l) { assert.equal(e.hp, e.name.startsWith('Centauro') ? 36 : 38); assert.equal(Object.values(e.deck).reduce((a, n) => a + n), 40); assert.ok(Object.values(e.deck).every(n => n <= 3)); for (const i of e.passives) assert.ok(PASSIVES[i], i); }
  for (const i of ['p_inverte', 'p_coice', 'p_cala', 'p_tatata']) assert.ok(drawn().includes(i), i);
});

test('inverter: troca ataque e vida, sem matar, e perder equipamento depois também não mata', () => {
  const x = setup({ mine: ['orc', 'cavaleiro'] }), [a, c] = x.m; B.endTurn(x.b); x.e.hand = [];
  vivas(1, 7)(a); vivas(0, 5)(c); joga(x, 'espelho_torto');
  assert.deepEqual([a.atk, a.hp, a.maxHp], [7, 1, 1]); assert.deepEqual([c.atk, c.hp], [5, 1], 'vida mínima de 1');
  const y = setup({ mine: ['cavaleiro'] }), d = y.m[0]; vivas(1, 3)(d); minha(y, 'exclusividade', { targets: [d.uid] });
  const hp = d.hp; B.endTurn(y.b); joga(y, 'espelho_torto'); assert.equal(d.atk, hp); assert.equal(d.hp, 1); assert.equal(B.getAtk(y.b, d), hp + 2);
  minha({ ...y, b: (B.endTurn(y.b), y.p.mana = 9, y.b) }, 'adicional', { targets: [d.uid] }); assert.ok(d.hp >= 1, 'trocou de equipamento e sobreviveu');
});

test('Centauro: inverte a de mais vida nos turnos pares e dá coice se foi ferido', () => {
  let x = setup({ mine: ['orc', 'estagiario'] }); vivas(1, 7)(x.m[0]); turnoRival(x, 1); assert.equal(x.m[0].hp, 7);
  x = setup({ mine: ['orc', 'estagiario'] }); vivas(1, 7)(x.m[0]); turnoRival(x, 2); assert.deepEqual([x.m[0].atk, x.m[0].hp], [7, 1]); assert.equal(tem(x, 'kick').length, 0);
  x = setup({ mine: ['orc', 'estagiario'] }); vivas(1, 7)(x.m[0]); B.attack(x.b, x.m[1].uid, 'hero:enemy'); turnoRival(x, 2); assert.ok(!x.p.board.includes(x.m[0]), 'inverteu e levou o coice'); assert.equal(tem(x, 'kick').length, 1);
  x = setup({ mine: ['orc'] }); vivas(4, 5)(x.m[0]); B.attack(x.b, x.m[0].uid, 'hero:enemy'); turnoRival(x, 1); assert.equal(x.m[0].hp, 2, 'coice em turno ímpar também');
});

test('Centauro: cartas', () => {
  let x = setup({ mine: ['orc'] }); vivas(5, 7)(x.m[0]); B.endTurn(x.b); x.e.hand = []; joga(x, 'ferradura', { targets: [x.m[0].uid] }); assert.equal(x.m[0].hp, 4); joga(x, 'ferradura', { targets: [x.m[0].uid] }); assert.ok(!x.p.board.length, '6 em quem tem mais ataque que vida');
  x = setup({ mine: ['orc'], foes: ['peixe_pernas', 'tartaruga_barriga'] }); turnoRival(x, 1); assert.deepEqual([x.f[0].atk, x.f[0].hp], [3, 1]); x.e.hand = [];
  joga(x, 'cambalhota', { targets: [x.f[1].uid] }); assert.deepEqual([x.f[1].atk, x.f[1].hp], [6, 1]); assert.equal(x.e.hand.length, 1);
  joga(x, 'do_avesso', { targets: [x.m[0].uid] }); x.e.board = []; x.e.hand = []; const hp = x.m[0].hp; B.endTurn(x.b); B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.equal(x.m[0].hp, hp - 2);
  x = setup({ mine: ['orc', 'cavaleiro'] }); vivas(5, 3)(x.m[0]); vivas(2, 4)(x.m[1]); B.endTurn(x.b); joga(x, 'duas_frentes'); assert.deepEqual([x.m[0].atk, x.m[0].hp], [3, 3]); assert.ok(!x.p.board.includes(x.m[1]));
  x = setup({ mine: ['orc'], foes: ['lobisomem', 'potro'] }); vivas(9, 4)(x.m[0]); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.ok(ids(x.e).includes('valdir'));
  x = setup({ mine: ['orc'], foes: ['potro'] }); vivas(6, 4)(x.m[0]); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.deepEqual([x.m[0].atk, x.m[0].hp], [2, 6], 'levou 2 e inverteu 6/2');
  x = setup({ mine: ['orc'] }); vivas(2, 6)(x.m[0]); B.endTurn(x.b); joga(x, 'mundo_avesso'); x.e.hand = []; B.endTurn(x.b); x.e.turns = 2; B.endTurn(x.b); assert.deepEqual([x.m[0].atk, x.m[0].hp], [6, 2]);
});

test('a IA usa Cambalhota em quem ganha ataque e Ferradura onde mata', () => {
  const x = setup({ foes: ['tartaruga_barriga'], mine: ['orc'] }); B.endTurn(x.b); x.e.mana = 3; vivas(6, 5)(x.m[0]);
  x.e.hand = [{ uid: 900, id: 'cambalhota' }]; assert.deepEqual(enemyAction(x.b), { t: 'play', uid: 900, targets: [x.f[0].uid] });
  x.e.hand = [{ uid: 901, id: 'ferradura' }]; assert.deepEqual(enemyAction(x.b), { t: 'play', uid: 901, targets: [x.m[0].uid] });
});

test('Guerreira: a primeira criatura entra calada depois de cada segundo turno dela', () => {
  let x = setup({ enemy: 'blabla' }); assert.ok(!minha(x, 'figurante').mute); assert.equal(x.p.board.length, 2);
  x = setup({ enemy: 'blabla' }); turnoMeu(x, 1); assert.ok(!minha(x, 'cavaleiro').mute);
  x = setup({ enemy: 'blabla' }); turnoMeu(x, 2); const c = minha(x, 'figurante'); assert.ok(c.mute); assert.equal(x.p.board.length, 1, 'sem Ao entrar'); assert.ok(!minha(x, 'cavaleiro').mute);
  c.hp = 0; B.endTurn(x.b); assert.equal(B.def({ id: 'figurante' }).text.length > 0, true);
  x = setup({ enemy: 'blabla' }); turnoMeu(x, 2); const n = minha(x, 'capanga'); assert.ok(!B.canAttack(x.b, n), 'perdeu Investida');
});

test('Guerreira: o turno acaba na terceira carta, nos turnos certos', () => {
  let x = setup({ enemy: 'blabla' }); turnoMeu(x, 1); assert.equal(B.cardLimit(x.b, 'player'), 0); for (let i = 0; i < 4; i++) minha(x, 'pocao', { targets: ['hero:player'] }); assert.equal(x.b.active, 'player');
  x = setup({ enemy: 'blabla' }); turnoMeu(x, 2); assert.equal(B.cardLimit(x.b, 'player'), 3); minha(x, 'pocao', { targets: ['hero:player'] }); minha(x, 'pocao', { targets: ['hero:player'] }); assert.equal(x.b.active, 'player'); minha(x, 'pocao', { targets: ['hero:player'] }); assert.equal(x.b.active, 'enemy'); assert.equal(tem(x, 'skip').length, 1);
  assert.equal(B.cardLimit(x.b, 'enemy'), 0, 'só vale para você');
});

test('calar: some o Ao morrer, a palavra-chave e a Oferenda; voltar para a mão devolve o texto', () => {
  const x = setup({ enemy: 'blabla', mine: ['entregadora', 'estagiario', 'aprendiz'], cls: 'shinobi' }), [a, c, d] = x.m; a.hp = c.hp = d.hp = 3; B.endTurn(x.b); x.e.hand = [];
  joga(x, 'dragao_frase'); assert.ok([a, c, d].every(z => z.mute && z.hp === 1)); assert.ok(!B.hasKw(x.b, a, 'Ímpeto')); joga(x, 'seta');
  x.b.active = 'player'; assert.ok(!B.canOffer(x.b, d)); c.hp = 0; x.b.active = 'enemy'; const antes = x.p.board.length; joga(x, 'final_visto'); assert.equal(x.p.board.length, antes - 1, 'o Estagiário calado não deixa Substituto');
});

test('Guerreira: cartas', () => {
  let x = setup({ enemy: 'blabla', mine: ['orc', 'cavaleiro'] }); B.endTurn(x.b); x.e.hand = [];
  joga(x, 'corta_essa', { targets: [x.m[0].uid] }); assert.ok(x.m[0].mute); assert.equal(x.m[0].hp, CARDS.orc.hp - 2);
  joga(x, 'missao_sec'); const m = x.e.board[0]; x.e.hand = []; B.endTurn(x.b); B.endTurn(x.b); assert.equal(m.id, 'missao_sec'); x.e.hand = []; B.endTurn(x.b); B.endTurn(x.b); const q = x.e.board.find(c => c.id === 'missao_prin'); assert.deepEqual([q.atk, q.hp], [6, 6]); assert.ok(x.e.discard.some(c => c.id === 'missao_sec'));
  x = setup({ enemy: 'blabla', mine: ['orc'] }); const novo = minha(x, 'cavaleiro'); B.endTurn(x.b); joga(x, 'pula_parte'); assert.ok(novo.hp <= 0); assert.equal(x.m[0].hp, CARDS.orc.hp);
  x = setup({ enemy: 'blabla' }); assert.match(B.whyNotPlay({ ...x.b, active: 'enemy', sides: { ...x.b.sides, enemy: { ...x.e, mana: 9, hand: [{ uid: 5000, id: 'pula_parte' }] } } }, 'enemy', 5000), /inimiga/);
  x = setup({ enemy: 'blabla', foes: ['sabio'] }); const hp = x.p.hp = x.p.maxHp; minha(x, 'cavaleiro'); assert.equal(x.p.hp, hp); minha(x, 'cavaleiro'); assert.equal(x.p.hp, hp - 1); minha(x, 'cavaleiro'); assert.equal(x.p.hp, hp - 1);
  x = setup({ enemy: 'blabla' }); B.endTurn(x.b); x.e.hand = []; joga(x, 'legenda'); x.e.board = []; x.e.hand = []; B.endTurn(x.b); x.p.hand = [1, 2, 3, 4].map(i => ({ uid: 7000 + i, id: 'cavaleiro' })); const v = x.p.hp; B.endTurn(x.b); assert.equal(x.p.hp, v - 3); x.p.hand = []; x.e.hand = []; B.endTurn(x.b); x.p.hand = [{ uid: 7100, id: 'cavaleiro' }]; B.endTurn(x.b); assert.equal(x.p.hp, v - 4); assert.equal(x.e.fields.length, 0, 'dura 2 turnos');
  x = setup({ enemy: 'blabla' }); B.endTurn(x.b); x.e.hand = []; joga(x, 'resumo'); assert.equal(x.e.discount, 1); B.endTurn(x.b); assert.equal(x.e.discount, 0);
  x = setup({ enemy: 'blabla' }); B.endTurn(x.b); joga(x, 'lootinho'); joga(x, 'papagaio'); assert.deepEqual([x.e.board.at(-1).atk, x.e.board.at(-1).hp].sort(), x.e.board.at(-1).id === 'papagaio' ? [3, 3] : [1, 4]);
  x = setup({ enemy: 'blabla' }); B.endTurn(x.b); const y = x.p.hp; joga(x, 'seta'); assert.equal(x.p.hp, y - 2);
});

test('a IA da Guerreira joga lutas inteiras, com as três classes', () => {
  for (const enemy of ['contrario', 'blabla']) for (const cls of ['cacador', 'shinobi', 'hacker']) for (let seed = 1; seed < 8; seed++) {
    const x = setup({ enemy, cls, seed }); for (let i = 0; i < 80 && !x.b.winner; i++) { if (x.b.active === 'enemy') { enemyTurn(x.b); continue; } const c = x.p.hand.find(h => !B.whyNotPlay(x.b, 'player', h.uid)); if (c) B.playCard(x.b, 'player', c.uid); else B.endTurn(x.b); }
    assert.ok(x.b.winner, enemy + cls + seed);
  }
});
