// Cartas de Descoberta (comuns, liberadas por condição) e a oferta de carta especial.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { DESCOBERTAS } from '../src/data/cards/descobertas.js';
import { CLASSES, PRONTAS } from '../src/data/classes/index.js';
import * as B from '../src/engine/battle/index.js';
import { magiasDe } from '../src/engine/battle/effects.js';
import { newCreature } from '../src/engine/battle/state.js';
import { AFINIDADE, makeSpecials, motivo, peso } from '../src/engine/run/descoberta.js';
import { newRun } from '../src/engine/run/index.js';
import { daClasse, makePacks } from '../src/engine/run/rewards.js';
import { SHOP } from '../src/engine/run/shop.js';

function luta(cls, { mao = [], meus = [], deles = [], passivas = [], deck = 'cavaleiro' } = {}) {
  const b = B.createBattle({ deck: Array(14).fill(deck), cls, enemyId: 'lobo', seed: 3, passives: passivas }), { player: p, enemy: e } = b.sides; B.mulligan(b, []); e.passives = []; e.hp = e.maxHp = 60;
  p.hand = mao.map(id => ({ uid: b.nextUid++, id })); p.mana = p.maxMana = 20; p.board = []; e.board = []; e.hand = [];
  for (const [lado, ids] of [['player', meus], ['enemy', deles]]) ids.forEach((id, i) => { const c = newCreature({ uid: b.nextUid++, id }, lado); c.slot = i; c.sick = false; b.sides[lado].board.push(c); });
  return { b, p, e, m: p.board, f: e.board, joga: (i = 0, targets = []) => B.playCard(b, 'player', p.hand[i].uid, { targets }), volta: () => { B.endTurn(b); e.hand = []; B.endTurn(b); }, ids: s => s.board.map(c => c.id) };
}

const TIPO = DESCOBERTAS.filter(id => !CARDS[id].special && CARDS[id].arch !== 'neutra');
// A E-Ghoul ainda não tem cartas de descoberta.
const COM = PRONTAS.filter(k => k !== 'eghoul');
test('31 descobertas: 7 de tipo e 2 especiais por classe, e 4 neutras, todas com condição', () => {
  assert.deepEqual([DESCOBERTAS.length, TIPO.length, DESCOBERTAS.filter(id => CARDS[id].descoberta === 'neutra' && CARDS[id].arch === 'neutra').length], [31, 21, 4]);
  for (const { cond } of DESCOBERTAS.map(id => CARDS[id])) assert.ok(['soma', 'rec'].includes(cond.de) && cond.meta > 0 && cond.chave && cond.texto);
  for (const cls of COM) {
    const l = TIPO.filter(id => CARDS[id].descoberta === cls); assert.equal(l.length, 7); assert.equal(DESCOBERTAS.filter(id => CARDS[id].special === cls && CARDS[id].descoberta === cls).length, 2);
    assert.deepEqual([...new Set(l.map(id => CARDS[id].arch))].sort(), Object.keys(CLASSES[cls].archetypes).filter(k => k !== CLASSES[cls].terceiro.tipoNovo).sort());
    for (const id of Object.keys(CARDS).filter(k => CARDS[k].special === cls)) assert.ok(AFINIDADE[id].every(k => k in CLASSES[cls].archetypes), id);
  }
});

test('Especiais e neutras trancadas não saem; liberadas, saem na oferta, nos pacotes e na Vitrine', () => {
  for (const cls of COM) {
    const esp = DESCOBERTAS.filter(id => CARDS[id].special === cls), neu = DESCOBERTAS.filter(id => CARDS[id].arch === 'neutra'), vi = new Set();
    for (let s = 1; s < 400; s++) {
      const presa = newRun(s, cls), solta = newRun(s, cls, { descobertas: DESCOBERTAS }); presa.moedas = solta.moedas = 9;
      assert.ok([...makeSpecials(presa), ...makePacks(presa).flatMap(p => p.cards), ...SHOP.vitrine.sorteia(presa)].every(id => !CARDS[id].descoberta));
      for (const id of [...makeSpecials(solta), ...makePacks(solta).flatMap(p => p.cards), SHOP.vitrine.sorteia(solta)[2]]) vi.add(id);
    }
    assert.ok([...esp, ...neu].every(id => vi.has(id)));
  }
});

test('Descoberta trancada não sai em lugar nenhum; liberada, sai nos pacotes do tipo dela, na loja e nos sorteios', () => {
  for (const cls of COM) {
    const minhas = TIPO.filter(id => CARDS[id].descoberta === cls), vi = new Set();
    for (let s = 1; s < 400; s++) {
      const presa = newRun(s, cls, { novas: true }), solta = newRun(s, cls, { novas: true, descobertas: minhas }); presa.round = solta.round = s % 10 + 1;
      for (const p of makePacks(presa)) assert.ok(p.cards.every(id => !CARDS[id].descoberta));
      for (const p of makePacks(solta)) for (const id of p.cards) if (CARDS[id].descoberta) { assert.equal(CARDS[id].arch, p.arch); vi.add(id); }
    }
    assert.deepEqual([...vi].sort(), [...minhas].sort());
    assert.ok(!daClasse(newRun(1, cls, { novas: true })).some(id => CARDS[id].descoberta)); assert.equal(daClasse(newRun(1, cls, { novas: true, descobertas: [minhas[0]] })).filter(id => CARDS[id].descoberta).join(), minhas[0]);
    assert.ok(!daClasse(newRun(1, cls, { descobertas: minhas })).some(id => CARDS[id].arch === CLASSES[cls].novo.arch)); // o quinto tipo continua dependendo do Silverpawn
  }
  assert.ok(!magiasDe({ cls: 'hacker', novas: true }, 'hacker').includes('encaminhado')); assert.ok(magiasDe({ cls: 'hacker', novas: true, descobertas: ['encaminhado'] }, 'hacker').includes('encaminhado'));
});

test('Oferta de carta especial: só especiais, e pelo menos uma combina com o baralho', () => {
  for (const cls of PRONTAS) for (let s = 1; s < 150; s++) {
    const run = newRun(s, cls, { descobertas: DESCOBERTAS }), tipos = Object.keys(CLASSES[cls].archetypes).filter(k => k !== CLASSES[cls].terceiro.tipoNovo), tipo = tipos[s % tipos.length]; run.deck = Object.keys(CARDS).filter(id => CARDS[id].arch === tipo);
    const o = makeSpecials(run); assert.equal(new Set(o).size, 3); assert.ok(o.every(id => CARDS[id].special === cls && !run.deck.includes(id))); assert.ok(o.some(id => motivo(run, id)), `${cls} ${tipo}`);
  }
  const run = newRun(1, 'shinobi'); run.deck = Array(9).fill('substituto').concat(['rodizio', 'critica', 'esteira_sushi', 'vigilancia']);
  assert.ok(peso(run, 'chuva') > 5 * peso(run, 'kitsune')); assert.deepEqual(motivo(run, 'chuva'), { tipo: 'veneno', n: 4 }); assert.equal(motivo(run, 'kitsune'), null);
});

test('Caçador: as sete fazem o que dizem', () => {
  let x = luta('cacador', { mao: ['sindicalista'] }); x.joga(); assert.deepEqual(x.ids(x.p).sort(), ['estagiario', 'estagiario', 'sindicalista']);
  x = luta('cacador', { meus: ['hipopotamo'], deles: ['filhote'] }); B.endTurn(x.b); x.e.board[0].sick = false; x.e.board[0].attacks = 1; B.attack(x.b, x.e.board[0].uid, x.p.board[0].uid); assert.equal(x.p.board[0].atk, 6);
  x = luta('cacador', { meus: ['motoboy'], deles: ['orc'] }); const u = x.m[0].uid; B.attack(x.b, u, 'hero:enemy'); assert.equal(x.e.hp, 57); assert.deepEqual([x.p.board.length, x.p.hand[0].id], [0, 'motoboy']);
  x = luta('cacador', { meus: ['estilista', 'cavaleiro'], mao: ['capa', 'capa'] }); x.joga(0, [x.m[1].uid]); assert.equal(x.p.board[0].atk, 3); assert.equal(x.p.board[1].hp, 6); x.joga(0, [x.p.board[0].uid]); assert.equal(x.p.board[0].atk, 3); // só uma vez por turno
  x = luta('cacador', { mao: ['caminhao_zoo'], deles: ['filhote', 'orc'] }); x.joga(); x.volta(); assert.deepEqual(x.ids(x.e), ['orc']); assert.ok(x.p.hand.some(c => c.id === 'filhote' && c.cap));
  x = luta('cacador', { meus: ['gerente', 'substituto', 'substituto'], mao: ['rescisao', 'rescisao'], deles: ['orc', 'orc'] }); x.joga(0, [x.m[1].uid, x.f[0].uid]); assert.equal(x.p.ativou.reposicao, 1); assert.equal(x.p.hand.length, 3, 'uma da Rescisão, uma da passiva'); x.joga(0, [x.p.board[1].uid, x.f[0].uid]); assert.equal(x.p.hand.length, 3, 'só a da Rescisão');
  x = luta('cacador', { meus: ['cavaleiro'], mao: ['plano_carreira'], passivas: ['colete', 'frete'] }); x.joga(0, [x.m[0].uid]); assert.deepEqual([x.p.board[0].atk, x.p.board[0].hp], [5, 6]);
});

test('Shinobi: as sete fazem o que dizem', () => {
  let x = luta('shinobi', { mao: ['katana', 'ultimo_capitulo'] }); x.joga(); x.joga(); assert.equal(B.getWeaponAtk(x.b, 'player'), 8); assert.equal(x.p.weapon.dur, 1); B.heroAttack(x.b, 'hero:enemy'); assert.equal(x.e.hp, 52); assert.equal(x.p.weapon, null);
  x = luta('shinobi', { mao: ['ultimo_capitulo'] }); x.joga(); assert.equal(B.getWeaponAtk(x.b, 'player'), 2); // sem arma, a passiva dá uma Kunai
  x = luta('shinobi', { mao: ['espada_reforma', 'fita', 'manual'] }); x.joga(); x.joga(); assert.equal(x.p.weapon.atk, 4); x.joga(); assert.deepEqual([x.p.weapon.atk, x.p.weapon.dur], [5, 5]);
  x = luta('shinobi', { meus: ['sombra_aluguel'], mao: ['bomba_fumaca'] }); x.joga(); assert.deepEqual([x.p.board[0].atk, x.p.board[0].hp], [3, 4]);
  x = luta('shinobi', { meus: ['dardos_bar'], mao: ['bumerangue', 'bumerangue'], deles: ['orc'] }); x.joga(0, [x.f[0].uid]); assert.equal(x.p.hand.length, 2); x.joga(0, [x.f[0].uid]); assert.equal(x.p.hand.length, 1);
  x = luta('shinobi', { meus: ['chef_madrugada'], mao: ['shuriken'], deles: ['filhote', 'orc'] }); x.f[0].poison = 1; x.joga(0, [x.f[0].uid]); assert.equal(x.e.board[0].poison, 3);
  x = luta('shinobi', { meus: ['sensei', 'clone_ficha'], mao: ['katana', 'capa'], passivas: ['bainha'] }); x.joga(); assert.equal(x.p.ativou.bainha, 1); assert.equal(x.p.weapon.atk, 5);
  x = luta('shinobi', { mao: ['kunai_dourada'], passivas: ['cinto'] }); x.joga(); x.p.weapon.dur = 1; B.heroAttack(x.b, 'hero:enemy'); assert.deepEqual([x.p.weapon.id, x.p.weapon.atk, x.p.weapon.dur], ['kunai_dourada', 3, 2]); assert.equal(x.p.dourada, false, 'só uma vez por carta jogada'); assert.ok(!x.p.once.cinto); // o Cinto fica para a próxima
});

test('Hacker: as sete fazem o que dizem', () => {
  let x = luta('hacker', { mao: ['script', 'script', 'encaminhado'], deles: ['trex'] }); const vida = () => x.e.hp + x.e.board.reduce((n, c) => n + c.hp, 0); x.joga(0, [x.f[0].uid]); x.joga(0, [x.f[0].uid]); const antes = vida(); x.joga(); assert.equal(antes - vida(), 6);
  x = luta('hacker', { meus: ['assembleia', 'drone'], mao: ['pocao', 'pocao'] }); x.joga(0, ['hero:player']); assert.deepEqual(x.p.board.map(c => c.hp), [6, 6]); x.joga(0, ['hero:player']); assert.deepEqual(x.p.board.map(c => c.hp), [6, 6]);
  x = luta('hacker', { mao: ['virus_estimacao'], deles: ['filhote', 'orc'] }); x.joga(); assert.equal(x.e.board[1].equips[0].id, 'pendrive'); x.volta(); assert.equal(x.e.board.find(c => c.id === 'orc').hp, 3);
  x = luta('hacker', { mao: ['nuvem_particular'] }); x.joga(); x.volta(); assert.equal(x.p.hand.filter(c => c.id === 'script').length, 1);
  x = luta('hacker', { meus: ['editor'], mao: ['enquete'], deles: ['orc'], deck: 'cavaleiro' }); const n = x.p.deck.length; x.joga(); assert.ok(x.p.deck.length < n || x.p.deck.length > n); assert.equal(x.p.board[0].used, true);
  x = luta('hacker', { meus: ['sysadmin'], mao: ['pocao', 'pocao'] }); x.joga(0, ['hero:player']); x.joga(0, ['hero:player']); assert.equal(x.p.ativou.overclock, 1); assert.deepEqual(x.p.hand.map(c => c.id), ['script']);
  x = luta('hacker', { mao: ['relatorio_erros'] }); x.p.ativou = { overclock: 5 }; x.joga(); assert.equal(x.e.hp, 55); x = luta('hacker', { mao: ['relatorio_erros'] }); x.joga(); assert.equal(x.e.hp, 58);
});

test('Especiais e neutras novas: as dez fazem o que dizem', () => {
  let x = luta('cacador', { meus: ['hidra'], deles: ['filhote'] }); x.m[0].hp = 1; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.deepEqual(x.ids(x.p), ['hidra_ficha', 'hidra_ficha']); const c = x.p.board[1]; assert.deepEqual([c.atk, c.hp], [2, 2]);
  x = luta('cacador', { meus: ['cavaleiro', 'orc'], mao: ['churrasco'] }); x.joga(); assert.deepEqual(x.p.board.map(k => [k.atk, k.hp]), [[4, 5], [8, 7]]);
  x = luta('shinobi', { mao: ['katana', 'duble'] }); x.joga(); B.heroAttack(x.b, 'hero:enemy'); assert.throws(() => B.heroAttack(x.b, 'hero:enemy')); x.joga(); B.heroAttack(x.b, 'hero:enemy'); assert.equal(x.e.hp, 52); assert.equal(x.p.smoke, 1);
  x = luta('shinobi', { mao: ['motosserra'], deles: ['orc', 'orc'] }); x.joga(); B.heroAttack(x.b, x.f[0].uid); assert.deepEqual(x.e.board.map(k => k.hp), [1, 4]);
  x = luta('hacker', { mao: ['formatar'], deles: ['orc', 'filhote'] }); x.joga(); assert.deepEqual(x.ids(x.e), ['orc']); assert.ok(x.e.board[0].mute && x.e.board[0].hp === 4);
  x = luta('hacker', { mao: ['robo_sucata', 'ram', 'ram'] }); const robo = x.p.hand[0], custo = () => B.getCost(x.b, 'player', robo); assert.equal(custo(), 15); x.joga(1); assert.equal(custo(), 14); x.joga(1); assert.equal(custo(), 13); x.volta(); assert.equal(custo(), 13, 'conta a luta toda');
  x = luta('cacador', { meus: ['coveiro', 'orc'], deles: ['filhote'] }); x.p.hp = 5; B.attack(x.b, x.m[1].uid, x.f[0].uid); assert.equal(x.p.hp, 6);
  x = luta('hacker', { mao: ['cobrador'], deles: ['orc', 'cavaleiro'] }); x.joga(); assert.deepEqual(x.ids(x.e), ['orc']);
  x = luta('shinobi', { mao: ['mapa'] }); x.p.hp = 5; x.joga(); assert.deepEqual([x.p.hand.length, x.p.hp], [2, 7]);
  x = luta('cacador', { meus: ['cavaleiro'], mao: ['plastico_bolha'], deles: ['orc'] }); x.joga(0, [x.m[0].uid]); assert.equal(x.p.board[0].hp, 5); B.attack(x.b, x.p.board[0].uid, x.f[0].uid); assert.equal(x.p.board[0].hp, 5); assert.ok(!x.p.board[0].block);
});
