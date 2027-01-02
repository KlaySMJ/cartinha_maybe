import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { PRONTAS } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { portrait } from '../src/ui/art/index.js';
import { HAND_LIMIT, LAST_ROUND } from '../src/data/config.js';
import * as B from '../src/engine/battle/index.js';
import { chooseMission, enemyOf, drawEnemies, quadroDe, leaveShop, newRun, takePack, takePassive, takeSpecial, winBattle } from '../src/engine/run/index.js';
import { makeShop, SHOP, useShop } from '../src/engine/run/shop.js';
import { debugRun } from '../src/engine/run/debug.js';
import { makeBossPassives, makePacks } from '../src/engine/run/rewards.js';
import { nextStep } from '../src/ui/battle/selection.js';
import { drawn } from '../src/ui/art/index.js';

function setup({ hand = [], mine = [], foes = [], enemy = 'slime', cls = 'cacador' } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: enemy, cls, seed: 7 });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy;
  if (enemy === 'slime') e.passives = []; // inimigo neutro para estes testes
  p.mana = p.maxMana = 7; p.hand = hand.map(id => ({ uid: b.nextUid++, id })); e.hand = [];
  return { b, p, e, h: p.hand.map(c => c.uid), m: mine.map(id => put('player', id)), f: foes.map(id => put('enemy', id)) };
}
const ids = side => side.board.map(c => c.id);
const play = (x, i = 0, o = {}) => B.playCard(x.b, 'player', x.h[i], o);

test('loja: 3 opções sorteadas, uma vez cada, com troco sempre útil', () => {
  const vistas = new Set(), naLoja = (seed, cls, options) => { const run = newRun(seed, cls); run.round = 5; run.stage = 'loja'; run.passives = ['colete']; run.moedas = 4; run.offer = makeShop(run); if (options) { run.offer.options = options; for (const id of options) run.offer.show[id] ??= SHOP[id].sorteia?.(run); } return run; };
  for (let i = 0; i < 300; i++) {
    const run = naLoja(i, PRONTAS[i % 3]), { options } = run.offer; options.forEach(id => vistas.add(id));
    assert.equal(new Set(options).size, 4); assert.ok(options.some(id => SHOP[id].cost === 1));
  }
  assert.equal(vistas.size, 7);
  let run = naLoja(4, 'hacker', ['escuro', 'marmita', 'remover']); const n = run.deck.length;
  useShop(run, 'escuro'); assert.throws(() => useShop(run, 'escuro'), /Esgotado/); useShop(run, 'marmita'); useShop(run, 'remover', 0); assert.equal(run.deck.length, n); assert.equal(run.moedas, 0);
  const vida = bonusHp => B.createBattle({ deck: run.deck, enemyId: 'troll', cls: 'hacker', bonusHp }).sides.player.maxHp; assert.equal(vida(run.bonusHp), vida(0) + 3);
  run = naLoja(5, 'shinobi', ['vitrine', 'xerox', 'passiva']); assert.equal(new Set(run.offer.show.vitrine).size, 3); assert.equal(CARDS[run.offer.show.vitrine[2]].arch, 'neutra');
  assert.equal(useShop(run, 'vitrine', 1), run.offer.show.vitrine[1]); assert.throws(() => useShop(run, 'xerox', 0), /moedas/);
  run = naLoja(6, 'cacador', ['passiva', 'xerox', 'especial']); assert.ok(!run.offer.show.passiva.includes('colete'));
  useShop(run, 'passiva', { sai: 0, entra: 2 }); assert.deepEqual(run.passives, [run.offer.show.passiva[2]]);
  run = naLoja(7, 'cacador', ['xerox', 'especial', 'escuro']); run.deck.push('trex'); assert.throws(() => useShop(run, 'xerox', run.deck.length - 1), /especial/); assert.equal(run.moedas, 4); assert.equal(useShop(run, 'xerox', 0), run.deck[0]);
  run = naLoja(8, 'cacador', ['especial', 'escuro', 'remover']); assert.equal(CARDS[useShop(run, 'especial', 2)].special, 'cacador'); assert.equal(run.moedas, 0);
  run.offer = { points: 3, bought: [] }; delete run.moedas; drawEnemies(run); assert.equal(run.offer.options.length, 4); assert.equal(run.moedas, 3); // run salva na loja antiga
});

test('lojas com só o pagamento da rodada na bolsa: nada mais caro que ela', () => {
  for (const [round, moedas] of [[3, 2], [5, 3], [9, 4]]) for (let i = 0; i < 200; i++) {
    const run = newRun(i, PRONTAS[i % 3]); run.round = round; run.passives = ['colete']; run.moedas = moedas; run.offer = makeShop(run); const { options, show } = run.offer;
    assert.equal(new Set(options).size, 4); assert.ok(options.every(id => SHOP[id].cost <= moedas)); assert.ok(options.some(id => SHOP[id].cost === 1));
    if (show.passiva) { assert.equal(new Set(show.passiva).size, 3); assert.equal(show.passiva.some(id => PASSIVES[id].boss), round > 3); assert.ok(!show.passiva.includes('colete')); }
  }
});

test('a run vai até a rodada 10, com Silverpawn na 5, passiva depois dele e loja na 3, na 5, na 7 e na 9', () => {
  for (const cls of PRONTAS) {
    const run = newRun(11, cls), etapas = [];
    while (run.stage !== 'vitoria') {
      etapas.push(run.stage + run.round);
      if (run.stage === 'missao') { assert.equal(ENEMIES[enemyOf(run)].round, run.round); winBattle(run, {}); }
      else if (run.stage === 'pacote') takePack(run, 0);
      else if (run.stage === 'passiva') { if (run.round === 5) assert.ok(run.offer.some(id => PASSIVES[id].boss)); else assert.ok(run.offer.every(id => !PASSIVES[id].boss)); takePassive(run, 0); }
      else if (run.stage === 'loja') leaveShop(run);
      else if (run.stage === 'quadro') { const q = quadroDe(run); assert.equal(new Set(q.map(m => m.id)).size, 2); assert.ok(q.every(m => ENEMIES[m.id].round === run.round)); chooseMission(run, 1); assert.equal(enemyOf(run), q[1].id); }
      else { assert.equal(new Set(run.offer).size, 3); assert.ok(run.offer.every(id => CARDS[id].special === cls)); takeSpecial(run, 1); }
    }
    assert.deepEqual(etapas, ['missao1', 'pacote1', 'passiva1', 'quadro2', 'missao2', 'pacote2', 'quadro3', 'missao3', 'pacote3', 'especial3', 'loja3', 'quadro4', 'missao4', 'pacote4', 'missao5', 'pacote5', 'passiva5', 'loja5', 'quadro6', 'missao6', 'pacote6', 'especial6', 'quadro7', 'missao7', 'pacote7', 'loja7', 'missao8', 'pacote8', 'missao9', 'pacote9', 'especial9', 'loja9', 'missao10']);
    assert.equal(run.enemies[4], 'silverpawn');
    assert.equal(run.deck.length, 10 + 9 * 3 + 3); assert.equal(run.round, LAST_ROUND);
  }
});
test('run salva com 3 rodadas ganha os inimigos que faltam', () => {
  const run = newRun(4); run.enemies.length = 3;
  assert.equal(drawEnemies(run).enemies.length, LAST_ROUND);
  assert.ok(run.enemies.every((id, i) => ENEMIES[id].round === i + 1));
});
test('8 especiais por classe, fora dos pacotes, e toda carta e chefe tem desenho', () => {
  for (const cls of PRONTAS) assert.equal(Object.values(CARDS).filter(c => c.special === cls && !c.descoberta && !c.terceiro).length, cls === 'eghoul' ? 6 : 8); // as da E-Ghoul são 8 contando as 2 do terceiro baralho
  for (let s = 1; s < 100; s++) for (const p of makePacks(newRun(s))) assert.ok(p.cards.every(id => !CARDS[id].special));
  const d = drawn();
  for (const id of Object.keys(CARDS)) assert.ok(d.includes(id), id);
  for (const id of Object.keys(ENEMIES)) assert.ok(d.includes('heroi_' + id), id);
});

test('nenhum desenho repete atributo na mesma peça (o navegador não mostra a imagem)', () => {
  for (const id of drawn()) for (const [tag] of portrait(id).matchAll(/<[a-z][^>]*>/gi)) { const l = [...tag.matchAll(/\s([\w:-]+)="/g)].map(m => m[1]); assert.equal(new Set(l).size, l.length, `${id}: ${tag.slice(0, 120)}`); }
});

test('Mímico copia só a primeira criatura do turno; a cópia some ao morrer', () => {
  const x = setup({ enemy: 'mimico', hand: ['entregadora', 'cavaleiro'] });
  play(x); play(x, 1);
  assert.deepEqual(ids(x.e), ['entregadora']);
  const c = x.e.board[0];
  assert.deepEqual([c.atk, c.hp], [2, 2]);
  assert.ok(B.hasKw(x.b, c, 'Ímpeto'));
  const antes = x.e.discard.length; c.hp = 0; B.endTurn(x.b);
  assert.equal(x.e.discard.length, antes);
});
test('Disco Voador abduz a criatura com mais ataque no terceiro turno dele', () => {
  const x = setup({ enemy: 'disco', mine: ['cavaleiro', 'orc'] });
  x.e.deck = Array(9).fill(0).map(() => ({ uid: x.b.nextUid++, id: 'androide' }));
  for (let i = 1; i <= 3; i++) { assert.equal(x.p.board.length, 2, 'turno ' + i); B.endTurn(x.b); if (i < 3) B.endTurn(x.b); }
  assert.deepEqual(ids(x.p), ['cavaleiro']);
  assert.ok(x.p.hand.some(c => c.uid === x.m[1].uid));
  const clone = x.e.board.find(c => c.id === 'orc'); assert.deepEqual([clone.atk, clone.hp, clone.token], [3, 3, true]);
});
test('Vampiro se cura com o dano que as criaturas dele causam ao herói', () => {
  const x = setup({ enemy: 'vampiro', foes: ['banhista'] });
  x.e.hp = 10; B.endTurn(x.b); B.attack(x.b, x.f[0].uid, 'hero:player');
  assert.equal(x.e.hp, 13);
});
test('Pata de Metal: bate no fim de todo turno dele', () => {
  const x = setup({ enemy: 'silverpawn', mine: ['cavaleiro', 'orc'] }), vira = () => { B.endTurn(x.b); x.e.board = []; x.e.hand = []; B.endTurn(x.b); };
  vira(); assert.equal(x.m[1].hp, 4); vira(); assert.equal(x.m[1].hp + x.m[0].hp, 6); assert.equal(PASSIVES.silverpawn.conta(x.e), '');
  x.p.board = []; const hp = x.p.hp; vira(); assert.equal(x.p.hp, hp - 1);
});
test('Bis: com metade da vida, chama dois fãs uma única vez', () => {
  const x = setup({ enemy: 'silverpawn' });
  x.e.hp = 14; B.endTurn(x.b); assert.equal(x.e.board.length, 0); B.endTurn(x.b);
  x.e.hp = 13; B.endTurn(x.b); assert.deepEqual(ids(x.e), ['fa_ficha', 'fa_ficha']);
  assert.ok(!B.canAttack(x.b, x.e.board[0]), 'fã espera um turno');
  B.endTurn(x.b); x.e.board = []; B.endTurn(x.b); assert.equal(x.e.board.length, 0);
});
test('Pata de Metal pode matar e ativa Ao morrer', () => {
  const x = setup({ enemy: 'silverpawn', mine: ['estagiario'] }); x.e.turns = 1;
  B.endTurn(x.b); B.endTurn(x.b);
  assert.deepEqual(ids(x.p), ['substituto']);
});

test('especiais do Caçador', () => {
  let x = setup({ hand: ['rescisao'], mine: ['fenix'], foes: ['trollpai'] });
  play(x, 0, { targets: [x.m[0].uid, x.f[0].uid] });
  assert.ok(!x.p.hand.some(c => c.id === 'fenix'), 'só volta no fim do turno'); assert.equal(x.p.hand.length, 1, 'comprou 1'); B.endTurn(x.b);
  assert.ok(x.p.hand.some(c => c.id === 'fenix')); assert.ok(!x.p.discard.some(c => c.id === 'fenix'));
  x = setup({ hand: ['botao'], mine: ['cavalo_troia'], foes: ['trollpai', 'rato'] }); play(x);
  assert.deepEqual(ids(x.p), ['substituto', 'substituto', 'substituto']); assert.equal(x.e.board.length, 0);
  x = setup({ hand: ['mutirao', 'botao'], mine: ['lich'] }); play(x); const n = x.p.hand.length;
  x.p.board[1].hp = x.p.board[2].hp = 0; B.playCard(x.b, 'player', (x.p.hand.push({ uid: 999, id: 'pocao' }), 999), { targets: ['hero:player'] });
  assert.equal(x.p.hand.length, n + 1, 'Lich compra só uma vez por turno');
  x = setup({ hand: ['revoada'] }); play(x); assert.equal(x.p.board.length, 3);
  x = setup({ hand: ['espada_pedra', 'cavaleiro'] }); play(x, 1); play(x, 0, { targets: [x.h[1]] });
  assert.ok(B.canAttack(x.b, x.p.board[0])); assert.equal(B.getAtk(x.b, x.p.board[0]), 6);
});
test('especiais do Shinobi', () => {
  let x = setup({ cls: 'shinobi', hand: ['espada_fala', 'replay', 'lua'], enemy: 'troll' });
  x.p.mana = 20; play(x); B.heroAttack(x.b, 'hero:enemy');
  assert.equal(B.getWeaponAtk(x.b, 'player'), 4); assert.equal(x.p.weapon.dur, 2); assert.ok(!B.canHeroAttack(x.b, 'player'));
  play(x, 1); play(x, 2); B.heroAttack(x.b, 'hero:enemy');
  assert.equal(x.e.hp, 22 - 7); assert.equal(x.p.weapon.dur, 2, 'Lua de Sangue preserva a arma');
  B.endTurn(x.b); B.endTurn(x.b); assert.ok(x.p.fields.length, 'vale no turno seguinte'); B.endTurn(x.b); B.endTurn(x.b); assert.equal(x.p.fields.length, 0, 'acaba depois de 2 turnos');
  x = setup({ cls: 'shinobi', hand: ['chuva'], foes: ['trollpai', 'rato'] }); let hp = x.e.hp; const v = x.f[0].hp; play(x);
  assert.equal(x.e.hp, hp - 1); assert.equal(x.f[0].hp, v - 1); assert.equal(B.getWeaponAtk(x.b, 'player'), 2);
  x = setup({ cls: 'shinobi', hand: ['origami'] }); play(x); assert.equal(B.getWeaponAtk(x.b, 'player'), 5); assert.ok(!B.canOffer(x.b, x.p.board[0]));
  x = setup({ cls: 'shinobi', hand: ['clones_oferta'] }); play(x); assert.equal(x.p.board.length, 3); assert.ok(!B.canOffer(x.b, x.p.board[0]));
  x = setup({ cls: 'shinobi', hand: ['espada_usada', 'afiador'], mine: ['raposa'] }); play(x); play(x, 1); assert.equal(x.p.weapon.dur, 3); assert.equal(B.getWeaponAtk(x.b, 'player'), 3);
  const mao = x.p.hand.length; B.offer(x.b, x.m[0].uid); assert.equal(B.getWeaponAtk(x.b, 'player'), 4); assert.equal(x.p.hand.length, mao + 1); // só a carta que toda Oferenda compra
});
test('especiais do Hacker', () => {
  let x = setup({ cls: 'hacker', hand: ['ping'], mine: ['ia'], enemy: 'troll' });
  play(x, 0, { targets: ['hero:enemy'] }); assert.equal(x.e.hp, 18);
  x = setup({ cls: 'hacker', hand: ['modo_deus'], foes: ['trollpai'] }); play(x); const hp = x.p.hp;
  B.endTurn(x.b); B.attack(x.b, x.f[0].uid, 'hero:player'); assert.equal(x.p.hp, hp);
  B.endTurn(x.b); assert.equal(x.p.immune, false);
  x = setup({ cls: 'hacker', hand: ['voltar_tempo'], mine: ['drone', 'popup_ficha'], foes: ['rato'] }); play(x);
  assert.equal(x.p.board.length + x.e.board.length, 0); assert.deepEqual(x.p.hand.map(c => c.id), ['drone']); assert.deepEqual(x.e.hand.map(c => c.id), ['rato']);
  x = setup({ cls: 'hacker', hand: ['cheat', 'script'], mine: ['gato_teclado', 'nave_mae'] }); play(x);
  assert.equal(x.p.mana, 10); assert.equal(x.p.board.length, 3); assert.equal(x.p.hand.length, 2); assert.equal(CARDS[x.p.hand[1].id].type, 'magia');
  B.endTurn(x.b); B.endTurn(x.b); assert.equal(x.p.mana, x.p.maxMana - 2, 'Cheat cobra 2 no turno seguinte'); B.endTurn(x.b); B.endTurn(x.b); assert.equal(x.p.mana, x.p.maxMana, 'e só nele');
  x = setup({ cls: 'hacker', hand: ['satelite'], foes: ['golemlama', 'trollpai'] }); play(x, 0, { targets: [x.f[0].uid] });
  assert.deepEqual(x.e.board.map(c => c.hp), [CARDS.trollpai.hp - 2]);
});
test('Testar luta chega em qualquer inimigo com o baralho da rodada', () => {
  for (const id of Object.keys(ENEMIES)) { const run = debugRun(9, 'shinobi', id); assert.equal(enemyOf(run), id); assert.equal(run.stage, 'missao'); }
  for (const r of [3, 5, 7, 9]) { const run = debugRun(9, 'hacker', null, false, r); assert.equal(run.stage, 'loja'); assert.equal(run.round, r); }
  const run = debugRun(9, 'hacker', 'silverpawn'); assert.equal(run.deck.length, 23); assert.equal(run.passives.length, 1);
});

test('oferta depois do boss varia e nunca repete o que você já tem', () => {
  const vistas = new Set();
  for (let s = 1; s < 300; s++) { const run = newRun(s, 'shinobi'); run.passives = ['colete']; const o = makeBossPassives(run); assert.equal(new Set(o).size, 3); assert.ok(o.some(id => PASSIVES[id].boss)); assert.ok(!o.includes('colete')); o.forEach(id => vistas.add(id)); }
  assert.equal(vistas.size, 18);
});
test('Medusa: com os óculos fora, quem ataca vira pedra por um turno, inclusive o herói', () => {
  const x = setup({ enemy: 'medusa', mine: ['cavaleiro', 'orc', 'trex'], cls: 'shinobi', hand: ['espada_usada'] }); x.e.deck = Array.from({ length: 9 }, () => ({ uid: x.b.nextUid++, id: 'ciclope' }));
  x.p.mana = 9; play(x);
  B.endTurn(x.b); B.endTurn(x.b); assert.equal(x.e.glare, false);
  B.endTurn(x.b); assert.equal(x.e.glare, true); B.endTurn(x.b); assert.equal(x.e.glare, true);
  x.e.board = []; const hp = x.p.hp;
  B.attack(x.b, x.m[1].uid, 'hero:enemy'); assert.equal(x.m[1].hp, 4, 'cobras mordem'); B.heroAttack(x.b, 'hero:enemy'); assert.equal(x.p.hp, hp - 1);
  B.endTurn(x.b); assert.equal(x.e.glare, false); assert.deepEqual(ids(x.p), ['cavaleiro', 'orc'], 'terceiro turno: destrói a de mais ataque'); B.endTurn(x.b);
  assert.deepEqual([B.canAttack(x.b, x.m[0]), B.canAttack(x.b, x.m[1]), B.canHeroAttack(x.b, 'player')], [true, false, false]);
  B.endTurn(x.b); x.e.board = []; B.endTurn(x.b); assert.ok(B.canAttack(x.b, x.m[1])); assert.ok(B.canHeroAttack(x.b, 'player'));
});
test('Flautista leva a mais fraca, ela pode atacar e volta; se morrer, vai para o descarte do dono', () => {
  const x = setup({ enemy: 'flautista', mine: ['cavaleiro', 'orc'] }); B.endTurn(x.b); B.endTurn(x.b); B.endTurn(x.b);
  assert.equal(x.m[0].owner, 'enemy'); assert.ok(B.canAttack(x.b, x.m[0]));
  B.attack(x.b, x.m[0].uid, x.m[1].uid); const vivo = x.m[0].hp > 0; B.endTurn(x.b);
  if (vivo) { assert.equal(x.m[0].owner, 'player'); assert.ok(B.canAttack(x.b, x.m[0])); } else assert.ok(x.p.discard.some(c => c.uid === x.m[0].uid) && !x.e.discard.length);
  const y = setup({ enemy: 'flautista', mine: ['cavaleiro', 'orc'] }); for (let i = 0; i < 4; i++) B.endTurn(y.b); assert.deepEqual(ids(y.p), ['cavaleiro', 'orc']); assert.equal(y.m[0].home, null);
  const z = setup({ enemy: 'flautista', mine: ['cavaleiro'], foes: ['ciclope', 'ciclope', 'ciclope'] }); B.endTurn(z.b); B.endTurn(z.b); B.endTurn(z.b); assert.ok(z.p.hand.some(c => c.uid === z.m[0].uid)); assert.equal(z.p.board.length, 0);
});
test('Praga de Ratos repõe a mesa vazia', () => { const x = setup({ enemy: 'flautista' }); B.endTurn(x.b); B.endTurn(x.b); assert.deepEqual(ids(x.e), ['rato_fa']); });
test('Pavio Curto: a quarta morte causa 2 a todas as suas criaturas e zera', () => {
  const x = setup({ enemy: 'semcabeca', hand: ['botao'], mine: [], foes: ['cavalo_trevas', 'cavalo_trevas', 'cavalo_trevas'] }); x.e.stress = 1; play(x); assert.equal(x.e.stress, 0);
  const y = setup({ enemy: 'semcabeca', mine: ['orc', 'cavaleiro'], foes: ['cavalo_trevas'] }); y.e.stress = 3; B.attack(y.b, y.m[0].uid, y.f[0].uid); assert.equal(y.m[1].hp, 1); assert.equal(y.e.stress, 0);
});
test('Cavaleiro sem Cabeça: a primeira morte do turno dá +2 de vida à próxima criatura que entrar', () => {
  const x = setup({ enemy: 'semcabeca', hand: ['botao'], foes: ['cavalo_trevas', 'cavalo_trevas'] }); play(x);
  assert.equal(x.e.nextHp, 2); assert.equal(x.e.discard.length, 2);
  B.endTurn(x.b); x.e.mana = 9; x.e.hand = ['abobora', 'abobora'].map((id, i) => ({ uid: 950 + i, id })); B.playCard(x.b, 'enemy', 950); B.playCard(x.b, 'enemy', 951);
  assert.deepEqual(x.e.board.map(c => c.hp), [3, 1].sort((a, c) => (x.e.board[0].uid === 950 ? c - a : a - c))); assert.equal(x.e.nextHp, 0);
});
const r6 = (enemy, hand, o = {}) => { const x = setup({ enemy, ...o }); x.e.passives = o.passives || []; B.endTurn(x.b); x.e.mana = 10; x.e.hand = hand.map((id, i) => ({ uid: 900 + i, id })); x.joga = (i, p = {}) => { x.e.mana = 10; B.playCard(x.b, 'enemy', 900 + i, p); }; return x; };
test('Medusa: cartas novas', () => {
  let x = setup({ enemy: 'medusa', mine: ['orc'], foes: ['convidado'] }); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(x.m[0].stone, 2);
  B.endTurn(x.b); B.endTurn(x.b); assert.equal(B.canAttack(x.b, x.m[0]), false); B.endTurn(x.b); B.endTurn(x.b); assert.equal(B.canAttack(x.b, x.m[0]), true);
  // no turno dela, a pedra dura só o próximo turno do jogador
  x = r6('medusa', ['olhar', 'saida_francesa'], {}); const hp = x.p.hp; x.joga(0); assert.equal(x.p.hp, hp - 2); assert.equal(x.p.heroStone, 1); x.joga(1); assert.deepEqual(ids(x.e), ['atena']); assert.equal(x.p.heroStone, 1); B.endTurn(x.b); B.endTurn(x.b); assert.equal(x.p.heroStone, 0);
  x = setup({ enemy: 'medusa', mine: ['orc', 'cavaleiro'] }); B.attack(x.b, x.m[0].uid, 'hero:enemy'); B.endTurn(x.b); x.e.mana = 9; x.e.hand = [{ uid: 900, id: 'minotauro_baladeiro' }]; B.playCard(x.b, 'enemy', 900); assert.deepEqual(ids(x.p), ['cavaleiro']);
  x = r6('medusa', ['perseus'], { mine: ['orc', 'orc'] }); const v = x.p.hp; x.joga(0); assert.equal(x.p.hp, v - 2); assert.ok(x.m.every(c => c.hp === CARDS.orc.hp - 2));
});
test('Flautista: cartas novas', () => {
  let x = r6('flautista', ['rato_coral']); x.joga(0); assert.deepEqual(ids(x.e).sort(), ['ratinho', 'ratinho', 'rato_coral']);
  x = setup({ enemy: 'flautista', mine: ['orc', 'cavaleiro'], foes: ['aldeao'] }); x.e.passives = []; x.f[0].hp = 1; B.attack(x.b, x.m[0].uid, x.f[0].uid);
  assert.equal(x.e.board.length, 1); const c = x.e.board[0]; assert.equal(c.home, 'player'); B.endTurn(x.b); assert.equal(x.e.board.length, 1); assert.ok(B.canAttack(x.b, c)); B.endTurn(x.b); assert.equal(x.e.board.length, 0); assert.equal(x.p.board.length, 2);
  x = r6('flautista', ['bobo'], { mine: ['orc'] }); x.joga(0); const bobo = x.e.board[0]; assert.equal(B.getAtk(x.b, bobo), 14); assert.deepEqual(B.attackTargets(x.b, bobo), [x.m[0].uid]); B.endTurn(x.b); B.endTurn(x.b); assert.equal(B.getAtk(x.b, bobo), 4); x.p.board = []; assert.ok(B.attackTargets(x.b, bobo).includes('hero:player'));
  x = setup({ enemy: 'flautista', mine: ['orc', 'orc'], foes: ['alaude', 'carroca'] }); x.e.passives = []; x.f.forEach(f => { f.hp = 1; }); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.ok(ids(x.p).includes('tartaruguinha')); B.attack(x.b, x.m[1].uid, x.f[1].uid); assert.deepEqual(ids(x.e), ['vendedor', 'vendedor']);
  x = r6('flautista', ['turne_mundial']); x.joga(0); for (let i = 0; i < 3; i++) { assert.equal(x.e.board.length, 0); B.endTurn(x.b); x.p.hand = []; B.endTurn(x.b); x.e.hand = []; } assert.deepEqual(ids(x.e), ['carroca']); assert.equal(x.e.agenda.length, 0);
  x = r6('flautista', ['rato_nao_para', 'nota_desafinada', 'nota_errada'], { mine: ['orc'] }); const d = x.e.deck.length; x.joga(0); assert.equal(x.e.deck.length, d + 2);
  x.p.hand = [{ uid: 990, id: 'capanga' }]; const dp = x.p.deck.length; x.joga(1); assert.equal(x.p.hand.length, 0); assert.equal(x.p.deck.length, dp + 1); assert.ok(x.p.deck.some(k => k.uid === 990));
  x.joga(2, { targets: [x.m[0].uid] }); assert.equal(x.p.board.length, 0); assert.equal(x.p.hand.length, 1); assert.equal(x.p.deck.length, dp + 1);
});
test('Cavaleiro sem Cabeça: cartas novas', () => {
  let x = r6('semcabeca', ['machado', 'machado'], { mine: ['orc', 'capanga'], passives: ['pavio'] }); x.m[0].hp = 9; x.m[1].hp = 3; x.joga(0, { targets: [x.m[1].uid] }); x.joga(1, { targets: [x.m[0].uid] }); B.endTurn(x.b); assert.deepEqual(x.e.hand.map(c => c.uid), [900]); assert.deepEqual(x.e.discard.map(c => c.uid), [901]);
  x = r6('semcabeca', ['de_novo_nao', 'tochas', 'pe_de_pano'], { passives: ['pavio'], mine: ['orc'] }); const hp = x.p.hp; x.joga(0); assert.equal(x.e.stress, 1); x.joga(1); assert.equal(x.e.stress, 0); assert.equal(x.p.hp, hp - 1); assert.equal(x.m[0].hp, CARDS.orc.hp - 1); assert.deepEqual(ids(x.e), ['aldeao_furioso']);
  x.e.board = []; x.joga(2); assert.deepEqual(ids(x.e), Array(3).fill('cavalo_trevas')); assert.ok(x.e.board.every(c => B.canAttack(x.b, c)));
  x = setup({ enemy: 'semcabeca', hand: ['botao'], foes: ['morcego_abobora', 'escudeiro_assombrado', 'carruagem'] }); play(x); assert.equal(x.e.stress, 0); assert.equal(x.e.hand.length, 1); assert.deepEqual(ids(x.e), ['cavalinho']);
});
const com = (id, o) => { const x = setup(o); x.p.passives.push(id); return x; };
test('passivas de boss do Caçador e gerais', () => {
  let x = com('leve_dois', { hand: ['cavaleiro', 'cavaleiro'] }); play(x); play(x, 1); assert.deepEqual(x.p.board.map(c => c.atk), [2, 1, 2]);
  x = com('sem_descanso', { hand: ['capanga', 'cavaleiro', 'cavaleiro'] }); x.p.mana = 9; play(x, 1); play(x, 2); assert.deepEqual(x.p.board.map(c => B.canAttack(x.b, c)), [true, false]);
  x = com('volta_amanha', { hand: ['rescisao', 'rescisao'], mine: ['cavaleiro', 'orc'], foes: ['ciclope'] }); play(x, 0, { targets: [x.m[0].uid, x.f[0].uid] }); play(x, 1, { targets: [x.m[1].uid, x.f[0].uid] }); assert.ok(x.p.hand.some(c => c.uid === x.m[0].uid), 'o Cavaleiro voltou'); assert.ok(!x.p.hand.some(c => c.uid === x.m[1].uid), 'só o primeiro');
  x = com('segunda_chance', { foes: ['ciclope'] }); x.p.hp = 3; B.endTurn(x.b); B.attack(x.b, x.f[0].uid, 'hero:player'); assert.equal(x.p.hp, 10); assert.equal(x.b.winner, null);
  x.p.hp = 1; x.f[0].attacks = 1; B.attack(x.b, x.f[0].uid, 'hero:player'); assert.equal(x.b.winner, 'enemy');
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: 'slime', passives: ['relogio'] }); B.mulligan(b, []); const m = []; for (let i = 0; i < 3; i++) { m.push(b.sides.player.mana); B.endTurn(b); B.endTurn(b); } assert.deepEqual(m, [2, 3, 4]);
  x = com('pata_reserva', { foes: ['ciclope'] }); B.endTurn(x.b); assert.equal(x.f[0].hp, 6); B.endTurn(x.b); B.endTurn(x.b); assert.equal(x.f[0].hp, 5);
});
test('passivas de boss do Shinobi e do Hacker', () => {
  let x = com('mao_dupla', { cls: 'shinobi', enemy: 'troll', hand: ['espada_usada', 'espada_usada'] }); x.p.mana = 9; play(x); B.heroAttack(x.b, 'hero:enemy'); B.heroAttack(x.b, 'hero:enemy'); assert.equal(x.e.hp, 16); play(x, 1); assert.ok(!B.canHeroAttack(x.b, 'player'));
  x = com('heranca', { cls: 'shinobi', enemy: 'troll', hand: ['espada_usada', 'espada_usada'] }); x.p.mana = 9; play(x); x.p.weapon.dur = 1; B.heroAttack(x.b, 'hero:enemy'); play(x, 1); assert.equal(x.p.weapon.atk, 4);
  x = com('contra_fumaca', { cls: 'shinobi', enemy: 'troll', foes: ['ciclope'] }); x.p.smoke = 1; const hp = x.p.hp, soma = x.e.hp + 6; B.endTurn(x.b); B.attack(x.b, x.f[0].uid, 'hero:player'); assert.equal(x.p.hp, hp); assert.equal(x.e.hp + x.f[0].hp, soma - 1);
  x = com('eco', { cls: 'hacker', enemy: 'troll', hand: ['ping', 'ping'] }); play(x, 0, { targets: ['hero:enemy'] }); assert.equal(x.e.hp, 16); 
  x = com('combo', { cls: 'hacker', hand: ['script', 'script', 'script'], foes: ['ciclope'] }); for (let i = 0; i < 3; i++) play(x, i, { targets: [x.f[0].uid] }); assert.equal(x.p.hand.length, 1);
});

test('Fênix: morta no turno do inimigo, volta no fim daquele turno; com a mão cheia, fica no descarte', () => {
  for (const cheia of [false, true]) {
    const x = setup({ mine: ['fenix'], foes: ['trollpai'] });
    B.endTurn(x.b); if (cheia) x.p.hand = Array.from({ length: HAND_LIMIT }, () => ({ uid: x.b.nextUid++, id: 'pocao' }));
    B.attack(x.b, x.f[0].uid, x.m[0].uid);
    assert.ok(!x.p.hand.some(c => c.id === 'fenix')); B.endTurn(x.b);
    assert.equal(x.p.hand.some(c => c.id === 'fenix'), !cheia); assert.equal(x.p.discard.some(c => c.id === 'fenix'), cheia);
  }
});
test('Minotauro: destrói a criatura escolhida ao entrar e entra mesmo sem inimigos', () => {
  let x = setup({ hand: ['minotauro'], mine: ['cavaleiro', 'cavaleiro'], foes: ['trollpai', 'cabra'] });
  const tributes = x.m.map(c => c.uid);
  assert.throws(() => play(x, 0, { tributes }), /Alvo/);
  play(x, 0, { tributes, targets: [x.f[0].uid] });
  assert.deepEqual(ids(x.e), ['cabra']); assert.deepEqual(ids(x.p), ['minotauro']);
  x = setup({ hand: ['minotauro'], mine: ['cavaleiro', 'cavaleiro'] });
  const sel = { kind: 'card', uid: x.h[0], tributes: x.m.map(c => c.uid), targets: [] };
  assert.equal(nextStep(x.b, sel).kind, 'slot', 'a tela não pede alvo com a mesa inimiga vazia');
  play(x, 0, { tributes: sel.tributes }); assert.deepEqual(ids(x.p), ['minotauro']);
});

/* ---------- cartas novas das rodadas 3 e 4 ---------- */
const vez = (enemy, mao, o = {}) => { const x = setup({ enemy, ...o }); x.e.passives = []; x.e.deck = Array.from({ length: 9 }, () => ({ uid: x.b.nextUid++, id: 'sapo' })); B.endTurn(x.b); x.e.mana = 20; x.e.hand = mao.map((id, i) => ({ uid: 900 + i, id })); x.joga = (i, t = {}) => B.playCard(x.b, 'enemy', 900 + i, t); return x; };
const mao = x => x.e.hand.map(c => c.id);
test('Bruxa: Gato Preto, Golem com Lama, Sapo com Raio e Maldição', () => {
  let x = vez('bruxa', ['gato_preto', 'raio', 'raio'], { mine: ['orc'] });
  x.joga(0); assert.equal(B.getCost(x.b, 'enemy', x.e.hand[0]), 1); x.joga(1, { targets: [x.m[0].uid] }); assert.equal(x.m[0].hp, 3); x.joga(2, { targets: [x.m[0].uid] }); assert.equal(x.p.board.length, 0, 'só a próxima magia perde dano');
  x = vez('bruxa', ['golemlama', 'maldicao_bruxa'], { mine: ['estagiario'] }); x.joga(0); assert.ok(mao(x).includes('lama')); B.playCard(x.b, 'enemy', x.e.hand.find(c => c.id === 'lama').uid); assert.equal(x.e.board.length, 2); assert.ok(!mao(x).includes('lama'), 'o Golem invocado não dá outra');
  x.joga(1, { targets: [x.m[0].uid] }); assert.deepEqual(ids(x.p), ['sapo_ficha'], 'sem Ao morrer'); assert.ok(x.p.discard.some(c => c.id === 'estagiario'));
  x = setup({ enemy: 'bruxa', mine: ['orc'], foes: ['sapo'] }); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.deepEqual(mao(x), ['raio']);
});
test('Troll: Demolidor, Trollzinho, Ciclope e Rebanho', () => {
  let x = vez('troll', ['troll_demolidor', 'trollzinho', 'ciclope_confuso'], { mine: ['orc'] }); x.joga(0); x.joga(1); x.joga(2, { targets: [x.m[0].uid] }); assert.deepEqual(mao(x), ['pedregulho', 'sapo']); assert.equal(x.m[0].hp, 2);
  x = vez('troll', ['rebanho']); x.joga(0); assert.deepEqual(ids(x.e), ['cabra', 'cabra']);
});
test('Troll: só se cura e fere o jogador quando o Pedregulho mata', () => {
  const x = setup({ enemy: 'troll', mine: ['orc', 'cavaleiro'], foes: ['cabra'] }); x.e.hp = 10; B.endTurn(x.b); assert.equal(x.e.hp, 10, 'sem cura por turno');
  x.e.mana = 9; x.e.hand = [0, 1].map(i => ({ uid: 900 + i, id: 'pedregulho' })); B.playCard(x.b, 'enemy', 900, { targets: [x.m[0].uid] }); assert.equal(x.m[0].hp, 2); assert.equal(x.e.hp, 10); const hp = x.p.hp;
  B.playCard(x.b, 'enemy', 901, { targets: [x.m[1].uid] }); assert.deepEqual(ids(x.p), ['orc']); assert.equal(x.e.hp, 11); assert.equal(x.p.hp, hp - 2, 'a pedra que mata também fere o jogador');
});
test('Alfa: Loba Alfa deixa um Filhote e o Pré-Treino dá +2', () => {
  const x = setup({ enemy: 'alfa', mine: ['orc'], foes: ['loba_alfa'] }); x.e.passives = []; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.deepEqual(ids(x.e), ['filhote_alfa']);
  x.e.fields = [{ uid: 950, id: 'pretreino', turns: 3 }]; assert.equal(B.getAtk(x.b, x.e.board[0]), 4);
});
test('Mímico: Loot vira Espada, Ácido destrói e Porta bloqueia', () => {
  let x = vez('mimico', ['baujr', 'loot', 'portafalsa'], { mine: ['orc', 'trex'] }); x.joga(0); x.joga(1, { targets: [900] }); x.joga(2); assert.equal(B.getAtk(x.b, x.e.board.find(c => c.uid === 900)), 3); assert.ok(x.e.board.find(c => c.uid === 902).block);
  B.endTurn(x.b); B.attack(x.b, x.m[0].uid, 900); assert.ok(ids(x.e).includes('espada_ficha'));
  x = setup({ enemy: 'mimico', mine: ['orc', 'trex'], foes: ['slime_acido'] }); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(x.p.board.length, 1);
});
test('Disco: Homenzinho em dupla, Androide devolve o mais fraco, Mascarado cresce e o laser encadeia', () => {
  let x = vez('disco', ['homenzinho', 'androide', 'mascarado'], { mine: ['cavaleiro', 'orc'] }); x.joga(0); assert.deepEqual(ids(x.e), ['homenzinho', 'homenzinho']);
  x.joga(1); assert.deepEqual(ids(x.e).sort(), ['androide', 'homenzinho']); assert.ok(mao(x).includes('homenzinho')); x.joga(2); const m = x.e.board.find(c => c.id === 'mascarado'); assert.deepEqual([m.atk, m.hp], [6, 6]);
  for (let i = 0; i < 20; i++) { x = vez('disco', ['laser'], { mine: ['estagiario', 'entregadora', 'orc'] }); x.b.rng = i * 7919; const v = x.p.hp + 7; x.joga(0); const perdeu = v - x.p.hp - x.p.board.reduce((n, c) => n + c.hp, 0); assert.ok(perdeu >= 2, 'causa dano'); }
});
test('Vampiro: Conde, Maré, Hotel, Coconut e Resort', () => {
  let x = vez('vampiro', ['banhista', 'conde', 'mare'], { mine: ['orc', 'cavaleiro'] }); x.joga(0); assert.equal(x.e.hand.length, 3, 'cópia do baralho'); x.joga(1); assert.deepEqual(ids(x.e), ['conde', 'conde']);
  x.e.hp = 10; const v = x.p.hp; x.joga(2); assert.equal(x.p.hp, v - 2); assert.equal(x.e.hp, 16); assert.equal(x.m[0].hp, 3);
  x.e.fields = [{ uid: 950, id: 'hotel', turns: 3 }]; assert.equal(B.getAtk(x.b, x.m[0]), 5);
  x = setup({ enemy: 'vampiro', mine: ['orc'], foes: ['banhista'] }); x.e.passives = []; x.f[0].equips = [{ uid: 960, id: 'coconut', by: 'enemy' }]; x.e.hand = [{ uid: 970, id: 'morcego' }]; B.attack(x.b, x.m[0].uid, x.f[0].uid);
  assert.equal(x.e.hand[0].gift.id, 'coconut'); B.endTurn(x.b); x.e.mana = 9; B.playCard(x.b, 'enemy', 970); const mo = x.e.board[0]; assert.deepEqual([B.getAtk(x.b, mo), mo.hp, mo.equips[0].uid], [2, 2, 960]);
  x = setup({ enemy: 'vampiro', foes: ['banhista'] }); x.e.passives = []; x.e.fields = [{ uid: 950, id: 'resort', turns: 2 }]; B.endTurn(x.b); const hp = x.p.hp; B.attack(x.b, x.f[0].uid, 'hero:player');
  assert.equal(x.p.hp, hp - 6, 'ataca, volta e ataca de novo'); assert.equal(x.e.board.length, 0); assert.equal(x.e.discard.filter(c => c.id === 'banhista').length, 1);
});

test('Silverpawn: Urso Punk ativa a pata, Fã e Luxo reforçam, Estrela ativa e o Moral cura', () => {
  const x = setup({ enemy: 'silverpawn', mine: ['trex', 'cavaleiro'] }), p = i => B.playCard(x.b, 'enemy', 900 + i); x.p.hp = 40; x.e.deck = Array.from({ length: 9 }, () => ({ uid: x.b.nextUid++, id: 'polvo' }));
  B.endTurn(x.b); x.e.mana = 40; x.e.hand = ['fagrade', 'luxo', 'ursopunk', 'estrela_palco', 'moral'].map((id, i) => ({ uid: 900 + i, id }));
  p(0); p(1); assert.equal(x.m[0].hp + x.m[1].hp + x.p.hp, 50, 'Luxo: 1 de dano em 2 inimigos'); assert.ok(x.m[0].hp >= 8 && x.m[1].hp >= 2 && x.p.hp >= 39); x.m[0].hp = 9; p(2); assert.equal(x.m[0].hp, 6, 'pata 1 + 2'); assert.equal(x.e.pawBonus, 0);
  p(3); assert.equal(x.m[0].hp, 5, 'Estrela ativa a pata, já sem reforço'); x.e.hp = 20; p(4); assert.equal(x.e.hp, 25); assert.equal(x.m[0].hp, 4);
});
test('Alfa: Instinto só nos turnos pares dele, e só na primeira criatura', () => {
  const x = setup({ enemy: 'alfa' }); x.p.hp = 60;
  for (let t = 1; t <= 4; t++) { x.e.board = []; x.e.hand = []; B.endTurn(x.b); x.e.mana = 9; x.e.hand = [0, 1].map(i => ({ uid: 900 + t * 10 + i, id: 'rastreador' })); for (const c of [...x.e.hand]) B.playCard(x.b, 'enemy', c.uid); assert.equal(x.e.board.filter(c => B.canAttack(x.b, c)).length, t % 2 ? 0 : 1); B.endTurn(x.b); }
});
test('Café da Guilda: 1 de mana máxima a mais, até o limite de 7, e a luta arrastada fere os dois heróis do turno 30 em diante', () => {
  const x = com('cafeguilda', {}), vira = () => { x.e.hand = []; x.e.board = []; x.e.passives = []; B.endTurn(x.b); x.e.hand = []; B.endTurn(x.b); };
  const nova = B.createBattle({ cls: 'cacador', deck: Array(9).fill('orc'), enemyId: 'ratos', passives: ['cafeguilda'], seed: 1 }); B.mulligan(nova, []); assert.deepEqual([nova.sides.player.mana, nova.sides.player.maxMana], [2, 2]); x.p.maxMana = 7; vira(); assert.equal(x.p.mana, 7);
  const r = com('relogio', {}); r.p.maxMana = 7; for (let i = 0; i < 3; i++) { r.e.hand = []; r.e.board = []; r.e.passives = []; B.endTurn(r.b); r.e.hand = []; B.endTurn(r.b); assert.equal(r.p.mana, 8); }
  x.p.turns = 28; x.p.hp = x.e.hp = 5; vira(); assert.deepEqual([x.p.hp, x.e.hp], [5, 5], 'turno 29'); vira(); assert.deepEqual([x.p.hp, x.e.hp], [4, 4], 'turno 30'); vira(); assert.deepEqual([x.p.hp, x.e.hp], [3, 3]);
  x.p.hp = x.e.hp = 1; vira(); assert.equal(x.b.winner, 'enemy', 'empate é derrota');
});
