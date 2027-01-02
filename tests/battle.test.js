import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import * as B from '../src/engine/battle/index.js';
import { draw } from '../src/engine/battle/effects.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { resolveDeaths } from '../src/engine/battle/deaths.js';
import { battleSeed, enemyOf, newRun, refusePack, takePack } from '../src/engine/run/index.js';
import { makeShop, podeRolar, rollShop, useShop } from '../src/engine/run/shop.js';
import { makePacks, makePassives } from '../src/engine/run/rewards.js';

// Luta controlada: mesa vazia, mão escolhida e 7 de mana.
function setup({ hand = [], mine = [], foes = [], enemy = 'slime', passives = [], deck } = {}) {
  const b = B.createBattle({ deck: deck || Array(20).fill('cavaleiro'), enemyId: enemy, passives, seed: 7 });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id]; const c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player;
  p.mana = p.maxMana = 7;
  p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  return { b, p, e: b.sides.enemy, h: p.hand.map(c => c.uid), m: mine.map(id => put('player', id)), f: foes.map(id => put('enemy', id)) };
}

test('decks têm o tamanho definido', () => {
  assert.equal(CLASSES.cacador.deck.length, 10);
  for (const e of Object.values(ENEMIES)) {
    assert.equal(Object.values(e.deck).reduce((a, n) => a + n), { 6: 30, 7: 34, 8: 38, 9: 40, 10: 40 }[e.round] ?? 9 + e.round * 3);
    for (const id of Object.keys(e.deck)) assert.ok(CARDS[id], id);
  }
});

test('começa com 3 cartas, só compra a partir do turno 2 e a mana vai até 7', () => {
  const b = B.createBattle({ deck: Array(30).fill('cavaleiro'), enemyId: 'slime' });
  assert.equal(b.sides.player.hand.length, 3);
  B.mulligan(b, [b.sides.player.hand[0].uid]);
  assert.equal(b.sides.player.hand.length, 3, 'sem compra no primeiro turno'); const dele = b.sides.enemy.hand.length;
  assert.equal(b.sides.player.mana, 1);
  B.endTurn(b); assert.equal(b.sides.enemy.hand.length, dele + 1, 'o chefe compra desde o primeiro'); b.sides.enemy.hand = []; B.endTurn(b); assert.equal(b.sides.player.hand.length, 4);
  for (let i = 0; i < 8; i++) { B.endTurn(b); b.sides.enemy.hand = []; B.endTurn(b); }
  assert.equal(b.sides.player.mana, 7);
  assert.equal(b.sides.player.hand.length, 7, 'mão limitada a 7');
});

test('baralho vazio: o descarte volta embaralhado, sem descontos; sem nada para voltar, não compra e ninguém perde', () => {
  const b = B.createBattle({ deck: CLASSES.cacador.deck, enemyId: 'slime' }), p = b.sides.player, e = b.sides.enemy; B.mulligan(b, []); b.record = true;
  p.deck = []; p.hand = []; p.discard = [{ uid: 901, id: 'cavaleiro', menos: 3 }, { uid: 902, id: 'pocao' }, { uid: 903, id: 'crush_zumbi' }, { uid: 904, id: 'sumi_vida' }];
  b.events = []; draw(b, 'player'); assert.equal(p.hand.length, 1); assert.equal(p.deck.length, 1); assert.deepEqual(p.discard.map(c => c.id), ['crush_zumbi', 'sumi_vida'], 'Do Além fica');
  assert.deepEqual(b.events.map(x => x.t), ['shuffle', 'draw']); assert.ok(b.events[0].reset); assert.equal(p.resets, 1);
  draw(b, 'player', 5); assert.deepEqual(p.hand.map(c => c.uid).sort(), [901, 902]); assert.ok(p.hand.every(c => !c.menos)); assert.equal(b.winner, null); assert.equal(p.resets, 1);
  p.hand = []; p.deck = []; p.discard = [{ uid: 906, id: 'fenix' }]; p.returning = [906]; draw(b, 'player'); assert.equal(p.hand.length, 0, 'a Fênix espera o fim do turno'); p.returning = [];
  e.deck = []; e.hand = []; e.discard = [{ uid: 905, id: 'gosminha' }]; draw(b, 'enemy'); assert.equal(e.hand.length, 1, 'vale para o chefe');
  const c = B.createBattle({ deck: CLASSES.cacador.deck, enemyId: 'slime' }); B.mulligan(c, []); for (let i = 0; i < 60; i++) { c.sides.player.hp = c.sides.enemy.hp = 9; B.endTurn(c); } assert.equal(c.winner, null);
});
test('Do Além: Textão e Restaurar não embaralham essas cartas de volta', () => {
  const b = B.createBattle({ cls: 'eghoul', deck: CLASSES.eghoul.deck, enemyId: 'slime' }), p = b.sides.player; B.mulligan(b, []); p.mana = 20; p.passives = [];
  p.hand = [{ uid: 901, id: 'textao' }]; p.discard = [{ uid: 902, id: 'peixinho' }, { uid: 903, id: 'orc' }, { uid: 904, id: 'sumi_vida' }]; B.playCard(b, 'player', 901);
  assert.deepEqual(p.discard.map(c => c.id).sort(), ['peixinho', 'sumi_vida', 'textao']);
  for (const [id, d] of Object.entries(CARDS)) if (d.onRemoved || d.onRevive) assert.ok(d.kw?.includes('Do Além'), id);
});

test('herói só é atacado com a mesa vazia, exceto por Ímpeto', () => {
  const { b, m, f, e } = setup({ mine: ['cavaleiro', 'entregadora'], foes: ['rato'] });
  assert.deepEqual(B.attackTargets(b, m[0]), [f[0].uid]);
  assert.ok(B.attackTargets(b, m[1]).includes('hero:enemy'));
  B.attack(b, m[0].uid, f[0].uid);
  assert.equal(e.board.length, 0);
  assert.deepEqual(B.attackTargets(b, m[1]), ['hero:enemy']);
});

test('Atropelar passa o excesso e só ao atacar', () => {
  const { b, m, f, e } = setup({ mine: ['orc'], foes: ['rato'] });
  B.attack(b, m[0].uid, f[0].uid);
  assert.equal(e.hp, ENEMIES.slime.hp - 5);
});

test('criatura nova espera um turno, salvo Investida', () => {
  const { b, h } = setup({ hand: ['cavaleiro', 'capanga'] });
  B.playCard(b, 'player', h[0]); B.playCard(b, 'player', h[1]);
  assert.equal(B.canAttack(b, B.find(b, h[0])), false);
  assert.equal(B.canAttack(b, B.find(b, h[1])), true);
});

test('tributo com mesa cheia reserva o espaço e a ficha não bloqueia a carta', () => {
  const { b, h, m, p } = setup({ hand: ['orc'], mine: ['estagiario', 'cavaleiro', 'cavaleiro'] });
  B.playCard(b, 'player', h[0], { tributes: [m[0].uid] });
  assert.deepEqual(p.board.map(c => c.id), ['orc', 'cavaleiro', 'cavaleiro']);
});

test('tributo com espaço sobrando ainda invoca a ficha de Ao morrer', () => {
  const { b, h, m, p } = setup({ hand: ['orc'], mine: ['estagiario'] });
  B.playCard(b, 'player', h[0], { tributes: [m[0].uid] });
  assert.deepEqual(p.board.map(c => c.id), ['orc', 'substituto']);
  assert.equal(p.discount, 1, 'Reposição vale para a próxima criatura');
});

test('Reposição: só uma redução por turno, mesmo com morte no turno do inimigo', () => {
  const { b, p, e } = setup({ mine: ['cavaleiro', 'cavaleiro'] });
  const mata = () => { p.board[0].hp = 0; resolveDeaths(b); };
  B.endTurn(b); mata(); assert.equal(p.discount, 1, 'morte no turno do inimigo dá a redução');
  e.hand = []; e.board = []; B.endTurn(b); p.mana = 7;
  p.hand = ['capanga', 'cavaleiro'].map(id => ({ uid: b.nextUid++, id }));
  B.playCard(b, 'player', p.hand[0].uid); assert.equal(p.discount, 0);
  mata(); assert.equal(p.discount, 0, 'a segunda morte não dá outra redução no mesmo turno');
  assert.equal(B.getCost(b, 'player', p.hand[0]), CARDS.cavaleiro.cost);
  B.endTurn(b); mata(); assert.equal(p.discount, 1, 'no turno do inimigo volta a valer');
});

test('mesa cheia impede criatura comum e tributo é sempre exigido', () => {
  const { b, h } = setup({ hand: ['cavaleiro'], mine: ['cavaleiro', 'cavaleiro', 'cavaleiro'] });
  assert.match(B.whyNotPlay(b, 'player', h[0]), /cheia/);
  const x = setup({ hand: ['orc'] });
  assert.match(B.whyNotPlay(x.b, 'player', x.h[0]), /tributo/);
});

test('Escudeiro tributado fortalece a criatura que entra', () => {
  const { b, h, m, p } = setup({ hand: ['ogro'], mine: ['escudeiro'] });
  B.playCard(b, 'player', h[0], { tributes: [m[0].uid] });
  assert.equal(p.board[0].atk, 7);
});

test('equipamento e maldição ficam juntos na mesma criatura', () => {
  const { b, h, m, e } = setup({ hand: ['exclusividade'], mine: ['cavaleiro'] });
  B.playCard(b, 'player', h[0], { targets: [m[0].uid] });
  assert.equal(B.getAtk(b, m[0]), 4); assert.equal(m[0].hp, 5);
  b.active = 'enemy'; e.mana = 7; e.hand = [{ uid: 999, id: 'mofo' }];
  B.playCard(b, 'enemy', 999, { targets: [m[0].uid] });
  assert.equal(B.getAtk(b, m[0]), 2, '2 da criatura, +2 da melhoria e -2 do Mofo'); assert.equal(m[0].hp, 5);
  assert.deepEqual(m[0].equips.map(q => q.id), ['exclusividade', 'mofo']); assert.ok(!b.sides.player.discard.some(c => c.id === 'exclusividade'));
});

test('empate é derrota do jogador', () => {
  const { b, m, f, p, e } = setup({ mine: ['orc'], foes: ['dinamite'] });
  p.hp = 1; e.hp = 1;
  p.board = [m[0]]; m[0].hp = 1; f[0].atk = 1;
  // o orc morre junto; a dinamite só pode acertar o herói
  B.attack(b, m[0].uid, f[0].uid);
  assert.equal(b.winner, 'enemy');
});

test('Hora Extra libera após 5 criaturas, compra 1 carta e recarrega em 4 turnos', () => {
  const { b, p, h } = setup({ hand: ['mutirao', 'cavaleiro'] });
  p.power.progress = 2;
  B.playCard(b, 'player', h[0]);
  assert.notEqual(B.whyNotPower(b), '');
  B.playCard(b, 'player', h[1]);
  const mao = p.hand.length;
  B.usePower(b);
  assert.equal(p.hand.length, mao + 1);
  assert.deepEqual(p.board.map(c => c.atk), [2, 2, 3]);
  const used = p.turns;
  while (B.whyNotPower(b)) { B.endTurn(b); }
  assert.equal(p.turns, used + 4);
});

test('magia de campo dura o número de turnos escrito', () => {
  const { b, h, p } = setup({ hand: ['seguro'] });
  B.playCard(b, 'player', h[0]);
  for (let i = 0; i < 2; i++) { B.endTurn(b); B.endTurn(b); }
  assert.ok(p.fields.length);
  B.endTurn(b); B.endTurn(b);
  assert.equal(p.fields.length, 0);
});

test('Pedágio encarece só a primeira carta do turno', () => {
  const { b, h, p, e } = setup({ hand: ['cavaleiro', 'cavaleiro'] });
  e.fields = [{ uid: 900, id: 'pedagio', turns: 2 }];
  B.playCard(b, 'player', h[0]);
  assert.equal(p.mana, 4);
  assert.equal(B.getCost(b, 'player', p.hand[0]), 2);
});

test('cartas nunca se perdem nem se duplicam durante lutas completas', () => {
  for (const enemyId of Object.keys(ENEMIES)) for (let seed = 1; seed <= 30; seed++) {
    const run = newRun(seed); takePack(run, (run.offer = makePacks(run), 0));
    const b = B.createBattle({ deck: run.deck, enemyId, seed });
    B.mulligan(b, []);
    const novas = b.nextUid; // cartas criadas durante a luta não contam
    const count = s => { const x = b.sides[s]; const eq = [...b.sides.player.board, ...b.sides.enemy.board].flatMap(c => c.equips).filter(q => q.by === s && q.uid < novas).length;
      return x.hand.filter(c => c.gift?.uid < novas).length + x.deck.filter(c => c.uid < novas).length + [...x.hand, ...x.discard, ...x.board.filter(c => !c.home), ...b.sides[s === 'player' ? 'enemy' : 'player'].board.filter(c => c.home)].filter(c => !c.token && !CARDS[c.id].token && c.uid < novas).length + x.fields.filter(f => f.uid < novas).length + (x.weapon?.uid < novas ? 1 : 0) + eq; };
    const total = { player: count('player'), enemy: count('enemy') }, rouba = ENEMIES[enemyId].passives?.includes('meu'); // o Rodolf fica com cartas suas: só o total se mantém
    for (let i = 0; i < 80 && !b.winner; i++) {
      if (b.active === 'enemy') enemyTurn(b);
      else {
        const card = b.sides.player.hand.find(c => !B.whyNotPlay(b, 'player', c.uid));
        if (card) {
          const d = CARDS[card.id];
          B.playCard(b, 'player', card.uid, { tributes: b.sides.player.board.slice(0, d.tribute || 0).map(c => c.uid), targets: (d.target || []).map(t => B.validTargets(b, 'player', t)[0]) });
        } else B.endTurn(b);
      }
      for (const s of ['player', 'enemy']) {
        const slots = b.sides[s].board.map(c => c.slot);
        assert.ok(slots.every(x => [0, 1, 2].includes(x)));
        assert.deepEqual(slots, [...new Set(slots)].sort(), 'colunas únicas e em ordem');
      }
      if (!b.winner && rouba) assert.equal(count('player') + count('enemy'), total.player + total.enemy, enemyId);
      else if (!b.winner && enemyId === 'feiticeira') assert.ok(count('player') + count('enemy') <= total.player + total.enemy); // as magias da E-Ghoul, na mão dela, tiram cartas do descarte e levam criaturas do seu
      else if (!b.winner) { assert.equal(count('player'), total.player, enemyId); assert.equal(count('enemy'), total.enemy, enemyId); }
    }
  }
});

test('neutras: dez no total, cada uma com desenho, e as novas fazem o que dizem', async () => {
  const { drawn } = await import('../src/ui/art/index.js'), ids = Object.keys(CARDS).filter(id => CARDS[id].arch === 'neutra' && !CARDS[id].descoberta);
  assert.equal(ids.length, 10); for (const id of ids) assert.ok(drawn().includes(id), id);
  const luta = (id, foes = 0) => {
    const b = B.createBattle({ cls: 'cacador', deck: Array(20).fill('cavaleiro'), enemyId: 'troll', passives: [], seed: 3, record: true }), p = b.sides.player, e = b.sides.enemy;
    B.mulligan(b, []); p.mana = 9; p.hand.push({ uid: 900, id }); e.passives = [];
    for (let i = 0; i < foes; i++) { e.hand.push({ uid: 910 + i, id: 'cavaleiro' }); e.board.push({ ...criaturaCrua(910 + i), slot: i }); } e.hand = [];
    return { b, p, e };
  };
  const criaturaCrua = uid => ({ uid, id: 'cavaleiro', owner: 'enemy', atk: 2, hp: 3, maxHp: 3, kw: [], tempAtk: 0, tempKw: [], attacks: 0, sick: false, equips: [] });
  let x = luta('isekai', 2); B.playCard(x.b, 'player', 900); assert.deepEqual([x.p.board[0].atk, x.p.board[0].hp], [5, 5]);
  x = luta('gemeo'); x.p.hand.push({ uid: 901, id: 'necromante' }); B.playCard(x.b, 'player', 901); B.playCard(x.b, 'player', 900, { targets: [901] }); assert.deepEqual(x.p.board.map(c => [c.id, c.atk, c.hp]), [['necromante', 2, 4], ['necromante', 2, 2]]);
  x = luta('estatua_viva'); B.playCard(x.b, 'player', 900); assert.equal(x.p.board[0].block, true); assert.equal(CARDS.estatua_viva.hp, x.p.board[0].hp);
  x = luta('taverneira', 2); x.e.board[1].atk = 4; B.playCard(x.b, 'player', 900); assert.deepEqual([x.e.board.map(c => c.uid), x.e.hand.map(c => c.uid)], [[910], [911]]);
  x = luta('fogueira'); x.p.hp = 5; B.playCard(x.b, 'player', 900); B.endTurn(x.b); x.p.hp = 5; if (x.b.active === 'enemy') B.endTurn(x.b); assert.equal(x.p.hp, 7);
  x = luta('bardo'); x.p.hand.push({ uid: 902, id: 'cavaleiro' }); B.playCard(x.b, 'player', 902); B.playCard(x.b, 'player', 900); assert.deepEqual(x.p.board.map(c => B.getAtk(x.b, c)), [3, 2]);
  x = luta('aposentado', 1); B.playCard(x.b, 'player', 900); let m = x.p.hand.length; x.p.board[0].sick = false; x.p.hand.push({ uid: 903, id: 'ping' });
  B.attack(x.b, 900, 910); assert.equal(x.p.hand.length, m + 2); B.playCard(x.b, 'player', 903, { targets: ['hero:enemy'] }); assert.equal(x.p.hand.length, m + 1);
  x.p.hand.push({ uid: 904, id: 'script' }); B.playCard(x.b, 'player', 904, { targets: [900] }); assert.equal(x.p.hand.length, m + 1); // só na primeira vez
  x = luta('aposentado'); B.playCard(x.b, 'player', 900); m = x.p.hand.length; x.p.hand.push({ uid: 905, id: 'vale' }); B.playCard(x.b, 'player', 905, { targets: [900] }); assert.equal(x.p.hand.length, m + 2); // destruir não é dano
  x = luta('capa'); x.p.hand.push({ uid: 902, id: 'cavaleiro' }); B.playCard(x.b, 'player', 902); B.playCard(x.b, 'player', 900, { targets: [902] }); assert.deepEqual([B.getAtk(x.b, x.p.board[0]), x.p.board[0].hp], [3, 5]);
});

test('recompensas: 3 pacotes de 3, no máximo 1 neutra, 2 passivas da classe e 1 geral', () => {
  for (let seed = 1; seed < 300; seed++) {
    const run = newRun(seed), packs = makePacks(run);
    assert.equal(new Set(packs.map(p => p.arch)).size, 3);
    for (const p of packs) { assert.equal(p.cards.length, 3); assert.ok(p.cards.filter(id => CARDS[id].arch === 'neutra').length <= 1); assert.ok(new Set(p.cards).size >= 2); }
    assert.equal(new Set(makePassives(run)).size, 3);
  }
});

test('pacote traz no máximo 1 arma e sempre 3 cartas', () => {
  let armas = 0;
  for (let s = 1; s <= 600; s++) for (const p of makePacks(newRun(s, 'shinobi', { novas: true, terceiras: true }))) {
    const n = p.cards.filter(id => CARDS[id].type === 'arma').length; armas += n;
    assert.ok(n <= 1); assert.equal(p.cards.length, 3); assert.ok(p.cards.every(id => CARDS[id]));
  }
  assert.ok(armas > 100);
});

test('recusar pacote dá 1 moeda e não mexe no baralho', () => {
  const run = newRun(3), deck = [...run.deck], moedas = run.moedas;
  run.offer = makePacks(run); refusePack(run);
  assert.deepEqual(run.deck, deck); assert.equal(run.moedas, moedas + 1); assert.notEqual(run.stage, 'pacote');
});

test('rolar a loja custa 1 moeda, troca as opções e não devolve o que já foi usado', () => {
  for (let s = 1; s <= 60; s++) {
    const run = newRun(s, 'cacador'); Object.assign(run, { round: 7, moedas: 7, passives: ['colete'] }); run.offer = makeShop(run);
    const antes = run.offer.options.filter(id => id !== 'remover'); useShop(run, 'remover', 0); rollShop(run);
    assert.equal(run.moedas, 4); assert.ok(!run.offer.options.includes('remover')); assert.ok(run.offer.options.some(id => !antes.includes(id)));
    rollShop(run); assert.equal(run.moedas, 3); rollShop(run); assert.equal(run.moedas, 2);
    assert.ok(!podeRolar(run)); assert.throws(() => rollShop(run)); assert.deepEqual(run.offer.used, ['remover']);
  }
});

test('a loja sempre oferece remover uma carta, menos com o baralho no mínimo', () => {
  for (let s = 1; s <= 60; s++) for (const nivel of [0, 4]) {
    const run = newRun(s, 'cacador', { nivel }); Object.assign(run, { round: 5, moedas: 4, passives: ['colete'] });
    const { options } = makeShop(run); assert.ok(options.includes('remover')); assert.equal(new Set(options).size, options.length);
    run.deck.length = 8; assert.ok(!makeShop(run).options.includes('remover'));
  }
});

test('recomeçar a luta salva repete a mesma mão e o mesmo deck', () => {
  const run = newRun(5), again = JSON.parse(JSON.stringify(run));
  const make = r => B.createBattle({ deck: r.deck, enemyId: enemyOf(r), passives: r.passives, seed: battleSeed(r) });
  assert.deepEqual(make(run), make(again));
  run.round = 2;
  assert.notDeepEqual(make(run).sides.player.hand, make(again).sides.player.hand);
});

const layout = side => [0, 1, 2].map(i => side.board.find(c => c.slot === i)?.id || null);

test('criatura mantém a coluna quando outra morre', () => {
  const { b, p, m, h } = setup({ hand: ['cavaleiro'], mine: ['cavaleiro', 'entregadora', 'capanga'], foes: ['orc'] });
  B.attack(b, m[0].uid, b.sides.enemy.board[0].uid);
  assert.deepEqual(layout(p), [null, 'entregadora', 'capanga']);
  assert.deepEqual(B.openSlots(b, 'player'), [0]);
  B.playCard(b, 'player', h[0]);
  assert.deepEqual(layout(p), ['cavaleiro', 'entregadora', 'capanga']);
});

test('jogador escolhe a coluna; coluna ocupada é recusada sem gastar mana', () => {
  const { b, p, h } = setup({ hand: ['cavaleiro', 'capanga'] });
  B.playCard(b, 'player', h[0], { slot: 2 });
  assert.deepEqual(layout(p), [null, null, 'cavaleiro']);
  const mana = p.mana;
  for (const slot of [2, 3, -1]) assert.throws(() => B.playCard(b, 'player', h[1], { slot }), /coluna/);
  assert.equal(p.mana, mana);
  assert.equal(p.hand.length, 1);
  B.playCard(b, 'player', h[1], { slot: 1 });
  assert.deepEqual(layout(p), [null, 'capanga', 'cavaleiro']);
});

test('tributo entra na coluna escolhida e a ficha não a ocupa', () => {
  const a = setup({ hand: ['orc'], mine: ['estagiario', 'cavaleiro'] });
  assert.deepEqual(B.openSlots(a.b, 'player', [a.m[0].uid]), [0, 2]);
  assert.throws(() => B.playCard(a.b, 'player', a.h[0], { tributes: [a.m[0].uid], slot: 1 }), /coluna/);
  B.playCard(a.b, 'player', a.h[0], { tributes: [a.m[0].uid], slot: 2 });
  assert.deepEqual(layout(a.p), ['substituto', 'cavaleiro', 'orc']);
  const c = setup({ hand: ['orc'], mine: ['estagiario', 'cavaleiro'] });
  B.playCard(c.b, 'player', c.h[0], { tributes: [c.m[0].uid], slot: 0 });
  assert.deepEqual(layout(c.p), ['orc', 'cavaleiro', 'substituto']);
});

test('ficha de Ao morrer surge na coluna de quem morreu', () => {
  const { b, p, m, f } = setup({ mine: ['cavaleiro', 'cavaleiro', 'estagiario'], foes: ['ratazana'] });
  p.board.shift();
  B.attack(b, m[2].uid, f[0].uid);
  assert.deepEqual(layout(p), [null, 'cavaleiro', 'substituto']);
});

test('a vida do jogador cresce a cada rodada: 18, 20, 22', () => {
  for (const [enemyId, e] of Object.entries(ENEMIES)) {
    const hp = passives => B.createBattle({ deck: CLASSES.cacador.deck, enemyId, passives }).sides.player.hp;
    assert.equal(hp([]), 16 + 2 * e.round);
    assert.equal(hp(['colete']), 21 + 2 * e.round);
  }
});

test('inimigo começa com 2 de mana e chega a 7 um turno antes', () => {
  const b = B.createBattle({ deck: Array(30).fill('cavaleiro'), enemyId: 'troll' });
  B.mulligan(b, []);
  const seen = [];
  for (let i = 0; i < 7; i++) { B.endTurn(b); seen.push(b.sides.enemy.mana); B.endTurn(b); }
  assert.deepEqual(seen, [2, 3, 4, 5, 6, 7, 7]);
});

test('inimigo sorteia a coluna ao jogar e ao invocar', () => {
  for (const id of ['rato', 'ninhada']) {
    const used = new Set();
    for (let seed = 1; seed <= 40; seed++) {
      const b = B.createBattle({ deck: CLASSES.cacador.deck, enemyId: 'ratos', seed });
      B.mulligan(b, []); B.endTurn(b);
      b.sides.enemy.hand = [{ uid: 900, id }]; b.sides.enemy.board = []; b.sides.enemy.mana = 9;
      B.playCard(b, 'enemy', 900);
      const slots = b.sides.enemy.board.map(c => c.slot);
      assert.deepEqual(slots, [...slots].sort());
      slots.forEach(s => used.add(s));
    }
    assert.equal(used.size, 3, id);
  }
});

test('Rei dos Ratos: Rato, Rato de Porão, Ratazana e Guarda Rato', () => {
  const { b, e, f, m } = setup({ enemy: 'ratos', foes: ['rato'], mine: ['orc'] }), a = c => [B.getAtk(b, c), c.hp];
  B.endTurn(b); e.mana = 9; e.hand = [{ uid: 900, id: 'ninhada' }]; B.playCard(b, 'enemy', 900);
  const [r1, r2] = e.board.filter(c => c.id === 'rato_ficha');
  assert.deepEqual([a(f[0]), a(r1), a(r2)], [[3, 1], [1, 1], [1, 1]], 'invocado, o Rato não ativa Ao entrar');
  B.endTurn(b); B.attack(b, m[0].uid, r1.uid);
  assert.equal(e.fallen.rato, 1);
  B.endTurn(b); e.mana = 9; e.hand = [{ uid: 903, id: 'rato_ficha' }]; B.playCard(b, 'enemy', 903); const novo = e.board.find(c => c.uid === 903); assert.deepEqual(a(novo), [3, 1]);
  B.endTurn(b); m[0].attacks = 1; B.attack(b, m[0].uid, r2.uid); assert.deepEqual(a(novo), [3, 1], 'o bônus fica');
  B.endTurn(b); e.mana = 9; e.board = []; e.hand = [{ uid: 901, id: 'ratazana' }, { uid: 902, id: 'guardarato' }]; B.playCard(b, 'enemy', 901); B.playCard(b, 'enemy', 902);
  assert.deepEqual(a(e.board.find(c => c.uid === 901)), [4, 1]); assert.ok(!e.board.find(c => c.uid === 902).block);
});
test('Guarda Rato: ao morrer, o próximo rato jogado ganha +1 de ataque; invocado não gasta o bônus', () => {
  const { b, e, f, m } = setup({ enemy: 'ratos', foes: ['guardarato', 'guardarato'], mine: ['orc', 'orc'] }); m.forEach(c => { c.hp = 9; });
  B.attack(b, m[0].uid, f[0].uid); B.attack(b, m[1].uid, f[1].uid); assert.equal(e.nextOf.rato, 2, 'acumula');
  B.endTurn(b); e.mana = 9; e.hand = ['ninhada', 'rato', 'rato'].map((id, i) => ({ uid: 900 + i, id })); B.playCard(b, 'enemy', 900); assert.equal(e.nextOf.rato, 2); e.board = [];
  B.playCard(b, 'enemy', 901); B.playCard(b, 'enemy', 902); assert.deepEqual([901, 902].map(u => B.getAtk(b, e.board.find(c => c.uid === u))), [4, 1]);
});
test('Ratazana Real: vem no sexto rato morto, uma vez, e sofre o dobro de criaturas', () => {
  const { b, e, p, m } = setup({ enemy: 'ratos', mine: ['cavaleiro'] });
  e.hand = []; e.board = []; e.fallen.rato = 4;
  const poe = id => { const c = { uid: b.nextUid++, id, owner: 'enemy', slot: e.board.length, atk: CARDS[id].atk, hp: CARDS[id].hp, maxHp: CARDS[id].hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; e.board.push(c); return c; };
  const mata = () => { poe('rato'); poe('rato'); for (const c of e.board) c.hp = 0; B.endTurn(b); };
  mata(); assert.equal(e.hand.filter(c => c.id === 'ratazana_real').length, 1);
  B.endTurn(b); mata(); assert.equal(e.hand.filter(c => c.id === 'ratazana_real').length, 1); B.endTurn(b);
  const real = poe('ratazana_real'); m[0].hp = 99; B.attack(b, m[0].uid, real.uid); assert.equal(real.hp, 5, 'o cavaleiro tem 2 de ataque'); assert.equal(m[0].hp, 89);
});

test('Lobo Solitário: Filhote fere, Cinzento em dupla e +1 de vida para quem está sozinho', () => {
  const { b, e, p, f, m } = setup({ enemy: 'lobo', foes: ['lobocinza'], mine: ['cavaleiro'] });
  assert.equal(B.getAtk(b, f[0]), 3); e.hand = []; B.endTurn(b); assert.equal(f[0].hp, 3);
  e.mana = 9; e.hand = [{ uid: 900, id: 'filhote' }]; B.playCard(b, 'enemy', 900, { targets: [m[0].uid] });
  assert.equal(m[0].hp, 2); assert.equal(B.getAtk(b, f[0]), 4); B.endTurn(b); e.hand = []; B.endTurn(b); assert.equal(f[0].hp, 3, 'com duas criaturas, nada');
});
test('Slime de Esgoto: Gosmícula ao entrar, Slime Médio ao morrer e a cada 5 mortes, sem contar as Gotinhas', () => {
  const { b, e, f, m } = setup({ enemy: 'slime', foes: ['slimegordo'], mine: ['orc', 'cavaleiro'] }), nomes = () => e.board.map(c => c.id).sort();
  B.attack(b, m[0].uid, f[0].uid); assert.deepEqual(nomes(), ['slimemedio']); assert.equal(e.tally, 1);
  e.board[0].hp = 1; B.attack(b, m[1].uid, e.board[0].uid); assert.deepEqual(nomes(), ['gosma_ficha']); assert.equal(e.discard.filter(c => c.id === 'slimemedio').length, 0);
  m[0].attacks = 1; B.attack(b, m[0].uid, e.board[0].uid); assert.deepEqual(nomes(), []); assert.equal(e.tally, 2, 'a Gotinha não conta'); e.tally = 4;
  B.endTurn(b); e.mana = 9; e.hand = [{ uid: 900, id: 'gosminha' }]; B.playCard(b, 'enemy', 900); assert.deepEqual(nomes(), ['gosmicula', 'gosminha']);
  e.board.find(c => c.id === 'gosmicula').hp = 0; resolveDeaths(b); assert.equal(e.tally, 5); assert.deepEqual(nomes(), ['gosmicula', 'gosminha'], 'a quinta morte traz outra');
});
test('Bando de Goblins: Caixa, Goblin K.O. e Quinta Série', () => {
  const { b, e, f, m } = setup({ enemy: 'goblins', foes: ['goblin_ko', 'ladrao'], mine: ['cavaleiro'] });
  B.attack(b, m[0].uid, f[1].uid); assert.deepEqual(e.board.map(c => c.id), ['goblin_ko', 'goblin_ficha']); assert.equal(e.tally, 1);
  B.endTurn(b); e.tally = 4; e.mana = 9; e.hand = [{ uid: 900, id: 'batedor' }]; e.board.pop(); B.playCard(b, 'enemy', 900);
  assert.deepEqual(e.board.map(c => [c.id, c.atk, c.hp]).sort(), [['batedor', 3, 2], ['caixa', 0, 1], ['goblin_ko', 3, 2]]);
});
test('Esqueletos: um Cavaleiro Ossudo a cada 3 turnos', () => {
  const { b, e } = setup({ enemy: 'esqueletos' }); e.deck = Array.from({ length: 9 }, () => ({ uid: b.nextUid++, id: 'esqueleto' })); e.hand = [];
  for (let i = 1; i <= 6; i++) { B.endTurn(b); assert.equal(e.hand.filter(c => c.id === 'ossudo').length, Math.floor(i / 3)); B.endTurn(b); }
});
test('Cogumelo Tóxico: quem mata o da Caverna leva Mofo, e ele compra', () => {
  const { b, e, p, f, m } = setup({ enemy: 'cogumelo', foes: ['cogumelo_caverna', 'cogumelo_caverna'], mine: ['orc', 'entregadora'] }); let n = e.hand.length;
  B.attack(b, m[0].uid, f[0].uid); assert.equal(m[0].equips[0].id, 'mofo'); assert.equal(B.getAtk(b, m[0]), 4); assert.equal(e.hand.length, n + 1);
  B.attack(b, m[1].uid, f[1].uid); assert.equal(e.hand.length, n + 1, 'os dois morreram: sem Mofo'); assert.equal(e.discard.filter(c => c.id === 'mofo').length, 0);
  B.endTurn(b); n = e.hand.length; e.mana = 9; e.hand.push({ uid: 900, id: 'mofo' }); m[0].equips = []; B.playCard(b, 'enemy', 900, { targets: [m[0].uid] }); assert.equal(e.hand.length, n + 1);
});

test('Cogumelo do Prado traz de volta um cogumelo morto; sem mortos, entra sozinho', () => {
  const { b, e, f, m } = setup({ enemy: 'cogumelo', foes: ['esporo'], mine: ['orc'] }); e.passives = [];
  B.endTurn(b); e.mana = 9; e.hand = [{ uid: 900, id: 'cogumelo_prado' }, { uid: 901, id: 'cogumelo_prado' }]; B.playCard(b, 'enemy', 900); assert.equal(e.board.length, 2);
  B.endTurn(b); m[0].hp = 9; B.attack(b, m[0].uid, f[0].uid); B.endTurn(b); e.mana = 9; B.playCard(b, 'enemy', 901); assert.deepEqual(e.board.map(c => c.id).sort(), ['cogumelo_prado', 'cogumelo_prado', 'esporo']);
});
test('Mexer o Esqueleto: um esqueleto no fim de cada um dos 4 turnos', () => {
  const { b, e, p } = setup({ enemy: 'esqueletos' }); e.passives = []; p.hp = 99; B.endTurn(b); e.mana = 9; e.hand = [{ uid: 900, id: 'mexer_esqueleto' }]; B.playCard(b, 'enemy', 900);
  for (let i = 1; i <= 5; i++) { e.board = []; B.endTurn(b); assert.equal(e.board.length, i <= 4 ? 1 : 0, 'turno ' + i); if (i <= 4) assert.ok(['esqueleto', 'arqueiro', 'ossudo'].includes(e.board[0].id)); B.endTurn(b); }
});
test('nenhum inimigo tem mais de 3 cópias da mesma carta', () => {
  for (const e of Object.values(ENEMIES)) assert.ok(Object.values(e.deck).every(n => n <= 3), e.name);
});
test('Lobo da Bolsa, Gelatina, Fominha, Carregadores e Pessoa Amada', () => {
  const vez = (o, hand) => { const x = setup(o); x.e.passives = []; B.endTurn(x.b); x.e.mana = 9; x.e.hand = hand.map((id, i) => ({ uid: 900 + i, id })); return x; };
  let x = vez({}, ['lobo_bolsa', 'lobo_bolsa']); B.playCard(x.b, 'enemy', 900); B.playCard(x.b, 'enemy', 901); assert.deepEqual(x.e.board.map(c => c.hp).sort(), [2, 3]);
  x = setup({ foes: ['gelatina', 'gosminha'], mine: ['orc'] }); x.e.passives = []; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.deepEqual(x.e.board.map(c => [c.id, c.atk, c.hp]), [['gosminha', 2, 2]]);
  x = vez({ foes: ['gosminha', 'gosminha'] }, ['slime_fominha']); B.playCard(x.b, 'enemy', 900); assert.deepEqual(x.e.board.map(c => [c.id, c.atk, c.hp]), [['slime_fominha', 6, 6]]);
  x = setup({ foes: ['carregadores'], mine: ['orc'] }); x.e.passives = []; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(x.e.board.length, 1); assert.ok(['esqueleto', 'arqueiro', 'ossudo'].includes(x.e.board[0].id));
  x = vez({ mine: ['orc', 'cavaleiro'] }, ['pessoa_amada']); B.playCard(x.b, 'enemy', 900, { targets: [x.m[0].uid] }); assert.equal(x.m[0].owner, 'enemy'); assert.ok(B.canAttack(x.b, x.m[0])); B.attack(x.b, x.m[0].uid, x.m[1].uid); B.endTurn(x.b); assert.deepEqual(x.p.board.map(c => c.id), ['orc']); assert.equal(x.e.board.length, 0);
});
