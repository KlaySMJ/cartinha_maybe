// E-Ghoul, baralho 1: Descartar, Ao descartar, Revirar, passiva, poder e a mira do inimigo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES, PRONTAS } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import * as B from '../src/engine/battle/index.js';
import { enemyAction, enemyTurn, value } from '../src/engine/ai/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { baralhoSorteado, servicoDoDia } from '../src/engine/run/dia.js';
import { lutaDe, newRun } from '../src/engine/run/index.js';
import { makePacks, makePassives } from '../src/engine/run/rewards.js';
import { drawn } from '../src/ui/art/index.js';
import { NIVEIS, passaRodada, turno } from '../tools/jogador.mjs';

function setup({ hand = [], mine = [], foes = [], pile = [], enemy = 'slime', seed = 7, passiva = true } = {}) {
  const b = B.createBattle({ cls: 'eghoul', deck: Array(20).fill('cavaleiro'), enemyId: enemy, seed });
  b.sides.enemy.passives = []; if (!passiva) b.sides.player.passives = []; B.mulligan(b, []);
  const put = (s, id, slot) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy, cartas = l => l.map(id => ({ uid: b.nextUid++, id })); p.mana = p.maxMana = 20; p.hand = cartas(hand); p.discard = cartas(pile); e.hand = [];
  const m = mine.map((id, i) => put('player', id, i)), f = foes.map((id, i) => put('enemy', id, i));
  return { b, p, e, m, f, usa: (id, targets = []) => B.playCard(b, 'player', p.hand.find(c => c.id === id).uid, { targets }), pega: id => B.choose(b, b.escolha.cartas.find(c => c.id === id).uid), mao: () => p.hand.map(c => c.id), pilha: () => p.discard.map(c => c.id) };
}

test('Descartar: você escolhe, conta para o poder, e a escolha é obrigatória', () => {
  const x = setup({ hand: ['contatinho', 'cavaleiro', 'pocao'], passiva: false }); x.usa('contatinho');
  assert.equal(x.b.escolha.tipo, 'descartar'); assert.deepEqual(x.b.escolha.cartas.map(c => c.id), ['cavaleiro', 'pocao']);
  assert.throws(() => B.choose(x.b, null)); assert.ok(B.whyNotPlay(x.b, 'player', x.p.hand[0].uid));
  x.pega('pocao'); assert.deepEqual(x.pilha(), ['pocao']); assert.equal(x.p.descartadas, 1); assert.equal(x.p.power.progress, 1); assert.equal(x.b.escolha, null);
});
test('Magia usada, morte e mão vazia não contam como descartar', () => {
  const x = setup({ hand: ['textao'], mine: ['ex_ghost'] }); x.e.board = []; x.usa('textao'); assert.equal(x.p.descartadas, 0);
  const y = setup({ hand: ['contatinho'] }); y.usa('contatinho'); assert.equal(y.b.escolha, null); assert.equal(y.p.descartadas, 0);
});
test('Contatinho, Ex Ghost e BFF', () => {
  let x = setup({ hand: ['contatinho', 'contatinho'], passiva: false }); const antes = x.e.hp; x.usa('contatinho'); x.pega('contatinho'); assert.equal(x.e.hp, antes - 1);
  x = setup({ hand: ['contatinho', 'ex_ghost'], passiva: false }); x.usa('contatinho'); x.pega('ex_ghost'); assert.deepEqual(x.p.board.map(c => c.id), ['contatinho', 'fantasminha']);
  x = setup({ hand: ['bff', 'pocao'], passiva: false }); x.usa('bff'); x.pega('pocao'); assert.deepEqual(x.mao(), ['cavaleiro'], 'compra depois de descartar');
  x = setup({ hand: ['bff'], passiva: false }); x.usa('bff'); assert.deepEqual(x.mao(), ['cavaleiro'], 'sem o que descartar, ainda compra');
});
test('Bloqueado: jogado ou descartado, 3 de dano e compra; sem criatura, só compra', () => {
  let x = setup({ hand: ['bloqueado'], foes: ['ogro'], passiva: false }); x.f[0].hp = 9; x.usa('bloqueado', [x.f[0].uid]); assert.equal(x.f[0].hp, 6); assert.equal(x.p.hand.length, 1);
  x = setup({ hand: ['contatinho', 'bloqueado'], foes: ['ogro', 'ogro'], passiva: false }); x.f[0].hp = x.f[1].hp = 9; x.usa('contatinho'); x.pega('bloqueado');
  assert.equal(x.b.escolha.tipo, 'alvo'); B.choose(x.b, x.f[1].uid); assert.equal(x.f[1].hp, 6); assert.equal(x.f[0].hp, 9); assert.equal(x.p.hand.length, 1);
  x = setup({ hand: ['contatinho', 'bloqueado'], passiva: false }); x.usa('contatinho'); x.pega('bloqueado'); assert.equal(x.b.escolha, null); assert.equal(x.p.hand.length, 1);
});
test('Namorado Vampiro: +1/+1 uma vez por turno', () => {
  const x = setup({ hand: ['contatinho', 'contatinho', 'pocao', 'pocao'], mine: ['namorado_vampiro'], passiva: false }), n = x.m[0];
  x.usa('contatinho'); x.pega('pocao'); assert.deepEqual([n.atk, n.hp], [2, 3]); x.usa('contatinho'); x.pega('pocao'); assert.deepEqual([n.atk, n.hp], [2, 3]);
});
test('Textão: 3 de dano em um inimigo e até 5 cartas do descarte voltam ao baralho, sem ele mesmo', () => {
  for (const n of [0, 3, 8]) {
    const x = setup({ hand: ['textao'], pile: Array(n).fill('ex_ghost') }), hp = x.e.hp, deck = x.p.deck.length, vai = Math.min(5, n); x.usa('textao');
    assert.equal(hp - x.e.hp, 3); assert.equal(x.p.deck.length, deck + vai); assert.equal(x.p.deck.filter(c => c.id === 'ex_ghost').length, vai); assert.deepEqual(x.pilha(), [...Array(n - vai).fill('ex_ghost'), 'textao']);
  }
});
test('Três da Manhã: a carta volta do descarte e custa 1 a menos só neste turno', () => {
  const x = setup({ hand: ['tres_manha'], pile: ['bff', 'textao'] }); x.usa('tres_manha'); assert.equal(x.b.escolha.tipo, 'revirar'); assert.ok(!x.b.escolha.cartas.some(c => c.id === 'tres_manha'));
  x.pega('bff'); const c = x.p.hand[0]; assert.equal(B.getCost(x.b, 'player', c), 2); assert.deepEqual(x.pilha().sort(), ['textao', 'tres_manha']);
  B.endTurn(x.b); assert.equal(B.getCost(x.b, 'player', c), 3);
});
test('Contatos Antigos: uma vez por turno, sem a recém-descartada, e depois do Ao descartar', () => {
  const x = setup({ hand: ['contatinho', 'contatinho', 'bloqueado', 'pocao'], pile: ['ex_ghost'], foes: ['ogro'] }); x.f[0].hp = 9;
  x.usa('contatinho'); x.pega('bloqueado'); assert.equal(x.b.escolha.tipo, 'alvo'); B.choose(x.b, x.f[0].uid);
  assert.equal(x.b.escolha.tipo, 'revirar'); assert.deepEqual(x.b.escolha.cartas.map(c => c.id), ['ex_ghost']); x.pega('ex_ghost'); assert.ok(x.mao().includes('ex_ghost'));
  x.usa('contatinho'); x.pega('pocao'); assert.equal(x.b.escolha, null, 'segunda vez no turno');
  const y = setup({ hand: ['contatinho', 'pocao'] }); y.usa('contatinho'); y.pega('pocao'); assert.equal(y.b.escolha, null, 'descarte vazio');
});
test('Mão cheia: não Revira, e nada passa do limite', () => {
  const x = setup({ hand: ['bff', 'pocao', 'pocao', 'pocao', 'pocao', 'pocao', 'pocao'], pile: ['ex_ghost'] }); x.p.hand.push({ uid: 999, id: 'pocao' }); x.usa('bff'); x.pega('pocao'); assert.equal(x.p.hand.length, 7); assert.equal(x.b.escolha, null);
});
test('Oi, Sumido: 3 descartes, só criatura de custo até 3, sem Ao entrar; recarga 5', () => {
  const x = setup({ pile: ['contatinho', 'ogro', 'pocao', 'bff'], hand: ['pocao'] }); assert.ok(B.whyNotPower(x.b)); x.p.power.progress = 3; assert.equal(B.whyNotPower(x.b), '');
  B.usePower(x.b); const ids = x.b.escolha.cartas.map(c => c.id); assert.ok(ids.every(id => CARDS[id].type === 'criatura' && CARDS[id].cost <= 3 && !CARDS[id].tribute)); assert.ok(ids.includes('contatinho'));
  x.pega('contatinho'); assert.equal(x.b.escolha, null, 'não ativa Ao entrar'); const c = x.p.board[0]; assert.ok(c.sick); assert.ok(!B.canAttack(x.b, c)); assert.equal(x.p.power.cooldown, 5);
  c.hp = 0; B.endTurn(x.b); assert.ok(x.pilha().includes('contatinho'), 'volta ao descarte ao morrer');
  const y = setup({ pile: ['pocao'] }); y.p.power.progress = 3; assert.ok(B.whyNotPower(y.b));
});
test('Turno que acaba com a escolha aberta: resolve sozinho, sem escapar do descarte', () => {
  const x = setup({ hand: ['contatinho', 'cavaleiro', 'pocao'], pile: ['bff'] }); x.usa('contatinho'); B.endTurn(x.b); assert.equal(x.p.descartadas, 1); assert.equal(x.b.escolha, null); assert.equal(x.b.active, 'enemy');
});
test('Tá, Tá, Tá espera a escolha antes de encerrar o turno', () => {
  const x = setup({ enemy: 'blabla', hand: ['pocao', 'pocao', 'contatinho', 'cavaleiro'] }); x.e.passives = ['tatata']; x.p.cardsPlayed = 2; for (let i = 0; i < 6 && !B.cardLimit(x.b, 'player'); i++) x.e.turns++;
  assert.equal(B.cardLimit(x.b, 'player'), 3); x.usa('contatinho'); assert.equal(x.b.active, 'player'); assert.equal(x.b.escolha.tipo, 'descartar'); x.pega('cavaleiro'); while (x.b.escolha) B.choose(x.b, x.b.escolha.cartas[0].uid); assert.equal(x.b.active, 'enemy');
});
test('Inimigo: vai no Namorado Vampiro, mas o golpe final no herói vem antes', () => {
  const vez = (mine, foes, mao = []) => { const x = setup({ mine, foes }); x.b.active = 'enemy'; x.e.mana = x.e.maxMana = 7; x.e.hand = mao.map(id => ({ uid: x.b.nextUid++, id })); return x; };
  let x = vez(['cavaleiro', 'namorado_vampiro'], ['cavaleiro']); x.m[0].atk = x.m[1].atk = 1; x.m[0].hp = x.m[1].hp = 5; let a = enemyAction(x.b); assert.deepEqual([a.t, a.target], ['attack', x.m[1].uid], 'mesmo sem matar');
  x = vez(['cavaleiro', 'namorado_vampiro'], []); assert.ok(value(x.b, x.m[1]) > value(x.b, { ...x.m[1], id: 'cavaleiro' })); x.m[1].mute = true; assert.equal(value(x.b, x.m[1]), 3, 'calado, perde a marca');
  const rem = Object.keys(CARDS).find(id => CARDS[id].ai === 'remover' && CARDS[id].dmg >= 2 && CARDS[id].dmg <= 3 && CARDS[id].cost <= 3); x = vez(['estagiario', 'namorado_vampiro'], [], [rem]); a = enemyAction(x.b); assert.deepEqual(a.targets, [x.m[1].uid], 'remoção já no primeiro turno');
  x = vez([], ['cavaleiro']); x.p.hp = 1; a = enemyAction(x.b); assert.equal(a.target, 'hero:player');
});
test('Nas mãos do inimigo, as cartas dela funcionam sem abrir escolha para o jogador', () => {
  for (const id of ['contatinho', 'bff', 'tres_manha', 'bloqueado', 'textao']) { const x = setup({ mine: ['cavaleiro'] }); x.b.active = 'enemy'; x.e.mana = 7; x.e.discard = [{ uid: 900, id: 'orc' }]; x.e.hand = [{ uid: 901, id }, { uid: 902, id: 'bloqueado' }, { uid: 903, id: 'orc' }]; B.playCard(x.b, 'enemy', 901, { targets: CARDS[id].target ? [x.m[0].uid] : [] }); assert.equal(x.b.escolha, null, id); }
});
test('Classe completa: três baralhos, no Serviço do Dia, e a run anda até o fim', () => {
  assert.deepEqual(PRONTAS, ['cacador', 'shinobi', 'hacker', 'eghoul']); assert.ok(Array.from({ length: 28 }, (_, i) => servicoDoDia(`2026-12-${String(i + 1).padStart(2, '0')}`).cls).includes('eghoul')); assert.equal(baralhoSorteado(1, 'eghoul').length, 10);
  const r = newRun(3, 'eghoul'), k = makePacks(r); assert.equal(k.length, 3); assert.ok(k.every(q => q.cards.length === 3)); const o = makePassives(r); assert.equal(new Set(o).size, 3);
  for (let i = 0; i < 6; i++) { const run = newRun(40 + i, 'eghoul'); while (run.stage === 'missao') { B.createBattle(lutaDe(run)); passaRodada(run); } assert.equal(run.stage, 'vitoria'); }
  assert.equal(debugRun(5, 'eghoul', 'rodolf').round, 10);
  for (const id of [...CLASSES.eghoul.deck, 'fantasminha', 'heroi_eghoul', 'p_contatos_antigos']) assert.ok(drawn().includes(id), id);
});
test('Lutas inteiras contra todos os chefes: terminam, e o estado é só dados', () => {
  for (const enemyId of Object.keys(ENEMIES)) { const run = debugRun(9, 'eghoul', enemyId), b = B.createBattle(lutaDe(run)); B.mulligan(b, []); for (let i = 0; i < 80 && !b.winner; i++) { b.active === 'player' ? turno(b, { ...NIVEIS.rapido, feixe: 2, finais: 1, respostas: 1 }) : enemyTurn(b); assert.deepEqual(JSON.parse(JSON.stringify(b)), b); assert.ok(b.sides.player.hand.length <= 7); } assert.ok(b.winner, enemyId); }
});
