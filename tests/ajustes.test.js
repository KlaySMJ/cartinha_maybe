// Ajustes pontuais de 29/12: magias de campo que somam, Veneno no herói inimigo e Ímpeto.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { enemyAction, value } from '../src/engine/ai/index.js';
import * as B from '../src/engine/battle/index.js';

function setup({ cls = 'shinobi', enemy = 'slime', hand = [], mine = [], foes = [], weapon, passives = [] } = {}) {
  const b = B.createBattle({ cls, deck: Array(20).fill('cavaleiro'), enemyId: enemy, passives: [], seed: 7 });
  b.sides.enemy.passives = passives; B.mulligan(b, []);
  const put = (s, id, slot, sick = false) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [...(d.kw || [])], tempKw: [], equips: [], sick, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy; p.mana = p.maxMana = 20; p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  const m = mine.map((id, i) => put('player', id, i)), f = foes.map((id, i) => put('enemy', id, i));
  if (weapon) p.weapon = { uid: b.nextUid++, id: weapon, atk: CARDS[weapon].atk, dur: CARDS[weapon].dur, kw: [], attacks: 1 };
  e.hand = []; const h = p.hand.map(c => c.uid);
  return { b, p, e, h, m, f, put, joga: (i, targets = []) => B.playCard(b, 'player', h[i], { targets }) };
}
const volta = x => { B.endTurn(x.b); B.endTurn(x.b); };

test('magias de campo diferentes ficam juntas, somam o bônus e contam os próprios turnos', () => {
  const x = setup({ hand: ['fogueira', 'lua'] }); x.joga(0); volta(x); x.p.mana = 20; x.joga(1);
  assert.deepEqual(x.p.fields.map(f => f.id), ['fogueira', 'lua']); assert.equal(x.p.fields[0].turns, CARDS.fogueira.turns - 1); assert.equal(x.p.fields[1].turns, 2);
  const y = setup({ mine: ['capanga'] }), antes = B.getAtk(y.b, y.m[0]); y.p.fields = [{ uid: 900, id: 'bandeirada', turns: 3 }]; y.e.fields = [{ uid: 901, id: 'hotel', turns: 3 }]; const um = B.getAtk(y.b, y.m[0]);
  y.e.fields = []; assert.equal(B.getAtk(y.b, y.m[0]), antes + 1); assert.equal(um, antes + 1 + (CARDS.hotel.foeAtk || 0));
});
test('a magia de campo repetida soma os turnos e não dobra o efeito; a carta vai para o descarte', () => {
  const x = setup({ hand: ['bandeirada', 'bandeirada'], mine: ['capanga'] }), a = B.getAtk(x.b, x.m[0]); x.joga(0); x.joga(1);
  assert.equal(x.p.fields.length, 1); assert.equal(x.p.fields[0].turns, 6); assert.equal(B.getAtk(x.b, x.m[0]), a + 1); assert.equal(x.p.discard.filter(c => c.id === 'bandeirada').length, 1);
  
});
test('dois Caixotes com Graveto capturam duas vezes', () => {
  const x = setup({ cls: 'cacador', hand: ['caixote', 'caixote'] }); x.joga(0); x.joga(1); assert.equal(x.p.fields.length, 1); assert.equal(x.p.fields[0].vezes, 2);
  B.endTurn(x.b); x.e.mana = 20; x.e.hand = [901, 902, 903].map(uid => ({ uid, id: 'rato' }));
  B.playCard(x.b, 'enemy', 901); assert.equal(x.e.board.length, 0); assert.equal(x.p.fields.length, 1);
  B.playCard(x.b, 'enemy', 902); assert.equal(x.e.board.length, 0); assert.equal(x.p.fields.length, 0);
  B.playCard(x.b, 'enemy', 903); assert.equal(x.e.board.length, 1);
});
test('Veneno no chefe: 1 de dano por turno, e mais Veneno só dura mais', () => {
  const x = setup({ hand: ['wasabi', 'wasabi'] }), hp = x.e.hp; assert.ok(B.validTargets(x.b, 'player', 'inimigo', CARDS.wasabi).includes('hero:enemy'));
  x.joga(0, ['hero:enemy']); x.joga(1, ['hero:enemy']); assert.equal(x.e.poison, 6); assert.equal(x.e.hp, hp);
  B.endTurn(x.b); assert.equal(x.e.poison, 5); assert.equal(x.e.hp, hp - 1); B.endTurn(x.b); assert.equal(x.e.hp, hp - 1); B.endTurn(x.b); assert.equal(x.e.hp, hp - 2); assert.equal(x.e.poison, 4);
});
test('"todos os inimigos" envenena as criaturas e o chefe; nas criaturas o Veneno segue como era', () => {
  for (const id of ['rodizio', 'vapor']) { const x = setup({ hand: [id], foes: ['orc'] }), n = id === 'rodizio' ? 3 : 1, vida = x.f[0].hp; x.joga(0); assert.equal(x.f[0].poison, n); assert.equal(x.e.poison, n); B.endTurn(x.b); assert.equal(x.f[0].hp, vida - n); }
  const x = setup({ hand: ['rodizio'] }); assert.equal(B.whyNotPlay(x.b, 'player', x.h[0]), ''); x.joga(0); assert.equal(x.e.poison, 3);
  assert.equal(CLASSES.shinobi.poderes.tempero.whyNot, undefined);
});
test('Planilha de 28/12: Kunoichi, Hidra, Goblin Sindicalista, Recrutador e Guia somados', () => {
  let x = setup({ hand: ['baiacu'] }); x.joga(0); assert.equal(x.e.poison, 2);
  x = setup({ cls: 'cacador', hand: ['safari', 'domadora'] }); x.joga(0); x.joga(1); assert.deepEqual(x.p.capNext, { menos: 1, bonus: 1 }); x.p.hand = [{ uid: 900, id: 'cavaleiro', cap: true }, { uid: 901, id: 'cavaleiro', cap: true }, { uid: 902, id: 'cavaleiro' }];
  assert.deepEqual(x.p.hand.map(c => B.getCost(x.b, 'player', c)), [2, 2, 2]); B.playCard(x.b, 'player', 900); const u = B.find(x.b, 900); assert.deepEqual([u.atk, u.hp], [3, 4]); assert.equal(x.p.capNext, null); assert.equal(B.getCost(x.b, 'player', x.p.hand[0]), 3, 'só a próxima');
  x = setup({ cls: 'cacador', hand: ['sindicalista'] }); x.joga(0); assert.deepEqual(x.p.board.map(c => c.id).sort(), ['estagiario', 'estagiario', 'sindicalista']);
});
test('Veneno de arma pega no chefe; o aleatório só vai nele sem criatura', () => {
  let x = setup({ weapon: 'espada_marinada' }); B.heroAttack(x.b, 'hero:enemy'); assert.equal(x.e.poison, 2);
  x = setup({ foes: ['orc'] }); x.p.fields = [{ uid: 900, id: 'esteira_sushi', turns: 3 }]; volta(x); assert.equal(x.f[0].poison > 0, true); assert.equal(x.e.poison, 0);
  x = setup(); x.p.fields = [{ uid: 900, id: 'esteira_sushi', turns: 3 }]; volta(x); assert.equal(x.e.poison, 2);
});
test('Veneno mata o chefe no fim do turno; escudo anula; magia não envenena o Rodolf imune; some no javali', () => {
  let x = setup({ hand: ['wasabi'] }); x.e.hp = 1; x.joga(0, ['hero:enemy']); B.endTurn(x.b); assert.equal(x.b.winner, 'player');
  x = setup({ hand: ['wasabi'] }); x.e.shield = 1; const hp = x.e.hp; x.joga(0, ['hero:enemy']); B.endTurn(x.b); assert.equal(x.e.hp, hp); assert.equal(x.e.shield, 0);
  x = setup({ enemy: 'rodolf', hand: ['rodizio'], passives: ['javali'] }); x.e.poison = 3; x.e.hp = 1; B.endTurn(x.b); assert.equal(x.b.winner, null); assert.ok(x.e.once.rise); assert.equal(x.e.poison, 0);
});
test('Ímpeto ataca no turno em que entra e alcança o herói com a mesa ocupada', () => {
  const x = setup({ cls: 'cacador', hand: ['entregadora'], foes: ['orc'] }); x.joga(0); const c = x.p.board[0]; assert.ok(B.canAttack(x.b, c)); assert.ok(B.hasKw(x.b, c, 'Investida')); assert.ok(B.attackTargets(x.b, c).includes('hero:enemy'));
  const y = setup({ cls: 'cacador', hand: ['capanga'], foes: ['orc'] }); y.joga(0); assert.ok(B.canAttack(y.b, y.p.board[0])); assert.ok(!B.attackTargets(y.b, y.p.board[0]).includes('hero:enemy'));
  assert.deepEqual([CARDS.capanga.atk, CARDS.capanga.hp, CARDS.avestruz.atk, CARDS.avestruz.hp], [3, 3, 2, 2]);
  assert.ok(!JSON.stringify(CARDS).includes('Esquiv'));
});
test('carta que embaralha algo no baralho embaralha o baralho inteiro', () => {
  for (const [cls, id] of [['hacker', 'ram'], ['hacker', 'torrent'], ['hacker', 'boa_noite'], ['hacker', 'ovelha'], ['hacker', 'restaurar']]) {
    const x = setup({ cls, hand: [id] }); x.p.discard = ['ping', 'ping'].map(k => ({ uid: x.b.nextUid++, id: k })); const antes = x.p.deck.map(c => c.uid);
    x.joga(0); const depois = x.p.deck.map(c => c.uid).filter(u => antes.includes(u)); assert.ok(x.p.deck.length > depois.length, id); assert.notDeepEqual(depois, antes.filter(u => depois.includes(u)), id);
  }
});
test('inimigo travado: desgasta a criatura grande se der para matá-la em 2 turnos, com a mais fraca primeiro', () => {
  const luta = (foes, mao = [], vida) => {
    const x = setup({ mine: ['ogro'], foes }); x.m[0].hp = vida ?? x.m[0].hp; x.b.active = 'enemy'; x.e.mana = 20;
    x.e.hand = mao.map((id, i) => ({ uid: 900 + i, id })); return { ...x, a: enemyAction(x.b) };
  };
  const pequenas = luta(['esqueleto', 'esqueleto']), forca = 2 * B.getAtk(pequenas.b, pequenas.f[0]), hp = pequenas.m[0].hp;
  assert.ok(forca < hp); assert.notEqual(pequenas.a.t, 'attack'); // nem em 2 turnos: espera
  const reforco = luta(['esqueleto', 'esqueleto'], ['carregadores', 'carregadores']);
  assert.equal(reforco.a.t, 'attack'); assert.equal(reforco.a.target, reforco.m[0].uid);
  const mista = luta(['carregadores', 'esqueleto'], ['carregadores', 'carregadores'], 6), fraca = [...mista.f].sort((p, q) => value(mista.b, p) - value(mista.b, q))[0];
  assert.equal(mista.a.t, 'attack'); assert.equal(mista.a.uid, fraca.uid);
});
