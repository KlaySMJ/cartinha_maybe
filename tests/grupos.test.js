// Quarto grupo de cada classe (Arremesso, Equipados, Nuvem), passivas novas e memória do sorteio.
import { throwPower } from '../src/engine/battle/weapons.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES, PRONTAS } from '../src/data/classes/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import * as B from '../src/engine/battle/index.js';
import { makePacks, makePassives } from '../src/engine/run/rewards.js';
import { newRun } from '../src/engine/run/index.js';
import { drawn } from '../src/ui/art/index.js';

function setup(cls, { hand = [], mine = [], foes = [], passives = [], weapon, deck } = {}) {
  const b = B.createBattle({ cls, deck: deck || Array(20).fill('cavaleiro'), enemyId: 'slime', passives, seed: 7 });
  b.sides.enemy.passives = []; B.mulligan(b, []);
  const put = (s, id, slot) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player; p.mana = p.maxMana = 20; p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  const m = mine.map((id, i) => put('player', id, i)), f = foes.map((id, i) => put('enemy', id, i));
  if (weapon) p.weapon = { uid: b.nextUid++, id: weapon, atk: CARDS[weapon].atk, dur: CARDS[weapon].dur, kw: [], attacks: 1 };
  const h = p.hand.map(c => c.uid);
  return { b, p, e: b.sides.enemy, h, m, f, joga: (i, targets = []) => B.playCard(b, 'player', h[i], { targets }) };
}

test('quarto grupo: 6 cartas por classe, com desenho e texto, e os pacotes sorteiam 3 dos 4 grupos', () => {
  for (const [cls, a] of [['shinobi', 'arremesso'], ['cacador', 'equipados'], ['hacker', 'nuvem']]) {
    const ids = Object.keys(CARDS).filter(id => CARDS[id].arch === a && !CARDS[id].novo && !CARDS[id].terceiro && !CARDS[id].descoberta); assert.equal(ids.length, 6);
    for (const id of ids) { assert.ok(drawn().includes(id), id); assert.ok(CARDS[id].text && CARDS[id].fine, id); }
    const vistos = new Set(); for (let s = 1; s < 60; s++) { const o = makePacks(newRun(s, cls)); assert.equal(new Set(o.map(x => x.arch)).size, 3); o.forEach(x => vistos.add(x.arch)); }
    assert.deepEqual([...vistos].sort(), Object.keys(CLASSES[cls].archetypes).filter(x => ![CLASSES[cls].novo.arch, CLASSES[cls].terceiro.tipoNovo].includes(x)).sort());
  }
});
test('Arremesso: gasta durabilidade, não devolve dano e não gasta o ataque do herói', () => {
  let x = setup('shinobi', { hand: ['bumerangue'], foes: ['trollpai'], weapon: 'katana' }); const hp = x.p.hp, v = x.f[0].hp;
  x.joga(0, [x.f[0].uid]); assert.equal(x.f[0].hp, v - 4); assert.equal(x.p.hp, hp); assert.equal(x.p.weapon.dur, 1); assert.ok(B.canHeroAttack(x.b, 'player'));
  x = setup('shinobi', { hand: ['bumerangue'], foes: ['trollpai'] }); x.joga(0, [x.f[0].uid]); assert.equal(x.f[0].hp, v - 1); assert.equal(x.p.weapon, null);
  x = setup('shinobi', { hand: ['bumerangue'], foes: ['trollpai'], weapon: 'katana', passives: ['mira'] }); const dur = x.p.weapon.dur; x.joga(0, [x.f[0].uid]); assert.equal(x.f[0].hp, v - 5); assert.equal(x.p.weapon.dur, dur, 'o primeiro arremesso do turno não gasta'); throwPower(x.b, 'player'); assert.equal(x.p.weapon.dur, dur - 1, 'o segundo gasta');
});
test('Acertou, Ganhou compra só se matar; Jogar a Arma Fora quebra a arma e passa a sobra', () => {
  let x = setup('shinobi', { hand: ['acertou'], foes: ['rato'], weapon: 'katana' }); x.joga(0, [x.f[0].uid]); assert.equal(x.p.hand.length, 2);
  x = setup('shinobi', { hand: ['acertou'], foes: ['orc'], weapon: 'katana' }); x.joga(0, [x.f[0].uid]); assert.equal(x.p.hand.length, 0);
  x = setup('shinobi', { hand: ['jogar_fora'], foes: ['capanga'], weapon: 'katana' }); const hp = x.e.hp; x.joga(0, [x.f[0].uid]);
  assert.equal(x.p.weapon, null); assert.equal(x.e.hp, hp - 3); assert.equal(x.p.discard.filter(c => c.id === 'katana').length, 1);
  x = setup('shinobi', { hand: ['jogar_fora'], foes: ['capanga'], weapon: 'katana' }); x.f[0].block = true; x.joga(0, [x.f[0].uid]); assert.equal(x.e.hp, hp); assert.equal(x.e.board.length, 1);
});
test('Colecionadora, Malabarista, Caixa de Kunais e Cinto Cheio', () => {
  let x = setup('shinobi', { hand: ['bumerangue', 'bumerangue'], mine: ['colecionadora'], foes: ['trollpai'], weapon: 'kunai' }); x.p.weapon.dur = 1;
  x.joga(0, [x.f[0].uid]); assert.deepEqual([x.p.weapon.id, x.p.weapon.atk, x.p.weapon.dur], ['kunai', 1, 2]); x.p.weapon.dur = 1; x.joga(1, [x.f[0].uid]); assert.equal(x.p.weapon, null, 'só uma vez por turno');
  x = setup('shinobi', { hand: ['bumerangue'], mine: ['colecionadora'], foes: ['trollpai'], weapon: 'kunai', passives: ['cinto'] }); x.p.weapon.dur = 1; x.joga(0, [x.f[0].uid]); assert.deepEqual([x.p.weapon.atk, x.p.weapon.dur], [2, 2]);
  x = setup('shinobi', { hand: ['bumerangue'], mine: ['malabarista'], foes: ['trollpai'], weapon: 'katana' }); const total = () => x.e.hp + x.f[0].hp, t = total(); x.joga(0, [x.f[0].uid]); assert.equal(total(), t - 5);
  x = setup('shinobi', { hand: ['caixa_kunais'], weapon: 'katana' }); x.joga(0); const baralho = x.p.deck.length; const hp = x.e.hp; x.e.hand = []; x.e.deck = Array.from({ length: 9 }, (_, i) => ({ uid: 800 + i, id: 'orc' })); B.endTurn(x.b); x.e.hand = []; B.endTurn(x.b); assert.equal(x.e.hp, hp - 1); assert.equal(x.p.weapon.dur, 2); assert.equal(x.p.deck.length, baralho - 2); // a compra do turno e a da Caixa
});
test('Meditação Guiada: só o primeiro ataque do herói sai sem troco', () => {
  const x = setup('shinobi', { foes: ['orc'], weapon: 'martelo', passives: ['meditacao'] }); x.f[0].hp = 30; const hp = x.p.hp;
  B.heroAttack(x.b, x.f[0].uid); assert.equal(x.p.hp, hp); x.p.weapon.attacks = 1; x.p.heroAttacks = 1; B.heroAttack(x.b, x.f[0].uid); assert.equal(x.p.hp, hp - 5); // 6 do Orc, menos 1 da passiva da classe
});
test('Equipados: Colecionador, Panela, Asa, Anão, Armadura e Achados', () => {
  let x = setup('cacador', { hand: ['panela', 'asa'], mine: ['colecionador'], foes: ['orc'], passives: ['boasvindas'] }), c = x.m[0];
  const mao = x.p.hand.length; x.joga(0, [c.uid]); assert.equal(x.p.hand.length, mao, 'jogou 1 e o Kit comprou 1'); assert.deepEqual([B.getAtk(x.b, c), c.hp, c.block], [4, 5, true]); // 2/2, +0/+1 da Panela, +1/+1 dele e +1/+1 da passiva
  x.joga(1, [c.uid]); assert.deepEqual([B.getAtk(x.b, c), c.hp], [6, 7]); assert.ok(B.attackTargets(x.b, c).includes('hero:enemy'));
  x = setup('cacador', { hand: ['anao'] }); x.joga(0); assert.deepEqual(x.p.hand.map(q => q.id), ['panela']);
  x = setup('cacador', { hand: ['emprestada'] }); x.p.deck.push({ uid: 700, id: 'asa' }); const n = x.p.deck.length; x.joga(0); c = x.p.board[0]; assert.equal(c.equips[0].id, 'asa'); assert.equal(x.p.deck.length, n - 1);
  x = setup('cacador', { hand: ['achados'] }); x.p.discard = [{ uid: 701, id: 'panela' }, { uid: 702, id: 'asa' }, { uid: 703, id: 'orc' }]; x.joga(0); assert.deepEqual(x.p.hand.map(q => q.id), ['asa', 'cavaleiro']);
  // equipamento do outro lado não conta
  x = setup('cacador', { foes: [], mine: ['colecionador'] }); B.endTurn(x.b); x.e.mana = 9; x.e.hand = [{ uid: 900, id: 'pendrive' }]; B.playCard(x.b, 'enemy', 900, { targets: [x.m[0].uid] }); assert.equal(x.m[0].atk, 2);
});
test('Cobrindo Folga só ativa quando a última criatura morre; Fila de Espera compra na terceira morte', () => {
  let x = setup('cacador', { mine: ['cavaleiro', 'cavaleiro'], hand: ['vale', 'vale'], passives: ['folga'] }); assert.equal(x.p.board.length, 2);
  x.joga(0, [x.m[0].uid]); assert.equal(x.p.board.length, 1); x.joga(1, [x.m[1].uid]); assert.deepEqual(x.p.board.map(c => c.id), ['substituto', 'substituto']);
  x = setup('cacador', { passives: ['folga'] }); assert.equal(x.p.board.length, 0, 'mesa vazia no começo não ativa');
  x = setup('cacador', { mine: ['cavaleiro'], hand: ['ogro'], passives: ['folga'] }); B.playCard(x.b, 'player', x.h[0], { tributes: [x.m[0].uid] }); assert.deepEqual(x.p.board.map(c => c.id), ['ogro'], 'tributo não ativa');
  x = setup('cacador', { mine: ['cavaleiro', 'cavaleiro', 'cavaleiro'], passives: ['fila'], hand: ['botao'] }); x.joga(0); assert.equal(x.p.hand.length, 2);
});
test('Nuvem: Torrent, Sincronizando, Sonâmbula, Nuvenzinha, Zip e Dragão', () => {
  const conta = p => p.deck.filter(c => c.id === 'script').length;
  let x = setup('hacker', { hand: ['torrent', 'sincronizar', 'sincronizar'] }); assert.throws(() => x.joga(1), /baralho/); x.joga(0); assert.equal(conta(x.p) + x.p.hand.filter(c => c.id === 'script').length, 3);
  x = setup('hacker', { hand: ['torrent', 'sincronizar'] }); x.joga(0); const n = conta(x.p), m = x.p.hand.length; x.joga(1); assert.equal(conta(x.p), Math.max(0, n - 2)); assert.equal(x.p.hand.length, m - 1 + Math.min(2, n));
  x.b = B.createBattle({ cls: 'hacker', deck: Array(20).fill('ping'), enemyId: 'slime', passives: ['ilimitada'], seed: 7 }); B.mulligan(x.b, []); assert.equal(x.b.sides.player.hand.filter(c => c.id === 'script').length, 2, 'Nuvem Ilimitada: 2 na mão');
  x = setup('hacker', { hand: ['script', 'script', 'zip', 'dragao_dados'], mine: ['sonambula', 'nuvenzinha'], foes: ['trollpai'] }); const v = x.f[0].hp; assert.throws(() => x.joga(2), /Script/);
  x.joga(0, [x.f[0].uid]); x.joga(1, [x.f[0].uid]); assert.equal(x.f[0].hp, v - 4); assert.equal(x.p.hand.length, 3, 'só uma compra por turno'); x.p.scripts = 20; const t = x.e.hp + 99; x.f[0].hp = 99; x.joga(2); assert.equal(x.e.hp + x.f[0].hp, t - 8);
  x.joga(3); const d = x.p.board.find(c => c.id === 'dragao_dados'); assert.deepEqual([d.atk, d.hp], [8, 8]);
});
test('Cupom e Assinatura valem uma vez; Capacete anula os 2 primeiros danos; Kit cura uma vez; Captcha segura a primeira', () => {
  let x = setup('hacker', { hand: ['telaazul', 'telaazul', 'servidor'], foes: ['orc', 'orc'], passives: ['cupom', 'premium'] }); const custo = i => B.getCost(x.b, 'player', x.p.hand[i]); assert.deepEqual([custo(0), custo(2)], [1, 3]); x.joga(0, [x.f[0].uid]); assert.equal(custo(0), 4); assert.equal(custo(1), 4);
  x = setup('cacador', { foes: ['orc'], passives: ['capacete', 'kit'] }); const hp = x.p.hp; const bate = () => { x.f[0].attacks = 1; x.f[0].sick = false; B.attack(x.b, x.f[0].uid, 'hero:player'); };
  x.b.active = 'enemy'; bate(); bate(); assert.equal(x.p.hp, hp); bate(); assert.equal(x.p.hp, hp - 6); x.p.hp = 14; bate(); assert.equal(x.p.hp, 12); x.p.hp = 14; bate(); assert.equal(x.p.hp, 8, 'só uma vez');
  x = setup('hacker', { passives: ['captcha'] }); B.endTurn(x.b); x.e.mana = 9; x.e.hand = [{ uid: 900, id: 'lobocinza' }, { uid: 901, id: 'lobocinza' }]; B.playCard(x.b, 'enemy', 900); B.playCard(x.b, 'enemy', 901); B.endTurn(x.b); x.e.hand = []; B.endTurn(x.b);
  const pode = u => B.canAttack(x.b, B.find(x.b, u)); assert.deepEqual([pode(900), pode(901)], [false, true]); x.e.hand = []; B.endTurn(x.b); B.endTurn(x.b); assert.ok(pode(900));
});
test('passivas: 7 por classe e 6 gerais, com desenho, e a oferta evita as da última run', () => {
  const quais = c => Object.keys(PASSIVES).filter(id => PASSIVES[id].cls === c && !PASSIVES[id].boss && !PASSIVES[id].terceiro); assert.equal(quais('geral').length, 6);
  for (const cls of PRONTAS) {
    assert.equal(quais(cls).length, 7); let antes = []; const vistas = new Set();
    for (let s = 1; s < 80; s++) { const run = newRun(s * 7, cls, { novas: true }); run.evita = antes; const o = makePassives(run); assert.equal(new Set(o).size, 3); assert.ok(o.every(id => !antes.includes(id))); assert.deepEqual(o.map(id => PASSIVES[id].cls), [cls, cls, 'geral']); antes = o; o.forEach(id => vistas.add(id)); }
    assert.equal(vistas.size, 13);
  }
  for (const id of Object.keys(PASSIVES)) if (PASSIVES[id].cls) assert.ok(drawn().includes('p_' + id), id);
});
