import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { shinobi } from '../src/data/cards/shinobi.js';
import { CLASSES } from '../src/data/classes/index.js';
import * as B from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { makePacks, makePassives } from '../src/engine/run/rewards.js';
import { newRun } from '../src/engine/run/index.js';

function setup({ hand = [], mine = [], foes = [], passives = [], weapon } = {}) {
  const b = B.createBattle({ cls: 'shinobi', deck: Array(20).fill('shuriken'), enemyId: 'slime', passives, seed: 7 });
  B.mulligan(b, []);
  const put = (s, id, slot) => { const d = CARDS[id]; const c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player;
  p.mana = p.maxMana = 7;
  p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  const m = mine.map((id, i) => put('player', id, i)), f = foes.map((id, i) => put('enemy', id, i));
  if (weapon) p.weapon = { uid: b.nextUid++, id: weapon, atk: CARDS[weapon].atk, dur: CARDS[weapon].dur, kw: [], attacks: 1 };
  return { b, p, e: b.sides.enemy, h: p.hand.map(c => c.uid), m, f };
}
const round = b => { B.endTurn(b); b.sides.enemy.hand = []; B.endTurn(b); };

test('classe tem deck de 10 e 5 cartas novas por arquétipo', () => {
  const deck = CLASSES.shinobi.deck;
  assert.equal(deck.length, 10);
  for (const arch of Object.keys(CLASSES.shinobi.archetypes).filter(x => ![CLASSES.shinobi.novo.arch, CLASSES.shinobi.terceiro.arch].includes(x))) assert.equal(Object.keys(shinobi).filter(id => shinobi[id].arch === arch && !deck.includes(id)).length, { golpe: 5, forja: 7 }[arch] ?? 6, arch);
  for (const id of Object.keys(shinobi)) assert.equal(CARDS[id], shinobi[id], 'id repetido em outro arquivo: ' + id);
  const run = newRun(4, 'shinobi');
  assert.equal(makePacks(run).length, 3);
  assert.equal(new Set(makePassives(run)).size, 3);
});

test('Espada Comprida Demais não leva dano de volta de criatura e não gasta a Meditação Guiada', () => {
  const { b, p, f } = setup({ foes: ['orc'], weapon: 'espada_longa', passives: ['meditacao'] }), hp = p.hp, vida = f[0].hp;
  B.heroAttack(b, f[0].uid);
  assert.equal(p.hp, hp); assert.equal(f[0].hp, vida - 1); assert.equal(p.weapon.dur, 2); assert.ok(!p.once.calmo);
});

test('toda Oferenda compra 1 carta; morrer em combate, não', () => {
  for (const id of Object.keys(CARDS).filter(i => CARDS[i].offer)) { const y = setup({ mine: [id], weapon: 'katana' }); B.offer(y.b, y.m[0].uid); assert.equal(y.p.hand.length, 1, id); }
  const x = setup({ mine: ['aprendiz'], foes: ['orc'], weapon: 'katana' });
  B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(x.p.board.length, 0); assert.equal(x.p.hand.length, 0);
});

test('Discípulo Empolgado e Dragão de Origami dão durabilidade', () => {
  let x = setup({ mine: ['discipulo'], weapon: 'espada_usada' });
  B.offer(x.b, x.m[0].uid); assert.equal(x.p.weapon.atk, 5); assert.equal(x.p.weapon.dur, 3);
  x = setup({ hand: ['origami'], weapon: 'espada_usada' });
  B.playCard(x.b, 'player', x.h[0], {}); assert.equal(x.p.weapon.atk, 7); assert.equal(x.p.weapon.dur, 3);
});

test('arma equipa, ataca no mesmo turno, uma vez por turno, e quebra', () => {
  const { b, h, p, e } = setup({ hand: ['espada_usada'] });
  B.playCard(b, 'player', h[0]);
  assert.equal(p.spellsPlayed, 0, 'arma não é magia');
  B.heroAttack(b, 'hero:enemy');
  assert.equal(e.hp, e.maxHp - 3);
  assert.equal(p.weapon.dur, CARDS.espada_usada.dur - 1);
  p.weapon.dur = 1;
  assert.throws(() => B.heroAttack(b, 'hero:enemy'), /já atacou/);
  round(b);
  B.heroAttack(b, 'hero:enemy');
  assert.equal(p.weapon, null);
  assert.ok(p.discard.some(c => c.id === 'espada_usada'));
});

test('trocar de arma não dá um segundo ataque e perde as melhorias', () => {
  const { b, h, p } = setup({ hand: ['fita', 'katana'], weapon: 'espada_usada' });
  B.playCard(b, 'player', h[0]);
  assert.equal(B.getWeaponAtk(b, 'player'), 4);
  assert.equal(p.weapon.dur, CARDS.espada_usada.dur + 1);
  B.heroAttack(b, 'hero:enemy');
  B.playCard(b, 'player', h[1]);
  assert.equal(B.getWeaponAtk(b, 'player'), CARDS.katana.atk, 'só o ataque da katana');
  assert.equal(p.weapon.dur, CARDS.katana.dur);
  assert.equal(B.canHeroAttack(b, 'player'), false);
});

test('melhorar sem arma equipa a Kunai já melhorada', () => {
  const { b, h, p } = setup({ hand: ['tutorial'] });
  B.playCard(b, 'player', h[0]);
  assert.equal(p.weapon.id, 'kunai');
  assert.equal(B.getWeaponAtk(b, 'player'), 3);
  B.heroAttack(b, 'hero:enemy');
  assert.equal(p.weapon.dur, 1, 'Kunai 1/2: aguenta dois ataques'); p.heroAttacks = p.weapon.attacks = 1; B.heroAttack(b, 'hero:enemy');
  assert.equal(p.weapon, null);
  assert.ok(!p.discard.some(c => c.id === 'kunai'), 'a Kunai some, sem ir para o descarte');
});

test('bônus Em campo vale só com arma e não cria Kunai', () => {
  const { b, h, p, m } = setup({ hand: ['ferreira', 'espada_usada'] });
  B.playCard(b, 'player', h[0]);
  assert.equal(p.weapon, null);
  assert.equal(p.power.progress, 0);
  B.playCard(b, 'player', h[1]);
  assert.equal(B.getWeaponAtk(b, 'player'), 4);
  B.offer(b, h[0]);
  assert.equal(p.weapon.atk, 4);
  assert.equal(p.weapon.dur, CARDS.espada_usada.dur + 1);
  assert.equal(B.getWeaponAtk(b, 'player'), 4, 'perde o bônus Em campo e ganha o da Oferenda');
});

test('Oferenda grátis uma vez por turno, conta como morte', () => {
  const { b, p, m } = setup({ mine: ['aprendiz', 'aprendiz', 'afiador'], passives: ['juramento'] });
  assert.equal(B.canOffer(b, m[2]), false);
  B.offer(b, m[0].uid);
  assert.equal(p.weapon.atk, 4, 'kunai 1 + Oferenda 2 + Juramento 1');
  assert.throws(() => B.offer(b, m[1].uid), /por turno/);
  round(b);
  assert.equal(B.canOffer(b, m[1]), true);
});

test('tributar ativa a Oferenda, morrer em combate não', () => {
  const { b, h, p, m } = setup({ hand: ['orc'], mine: ['aprendiz'] });
  B.playCard(b, 'player', h[0], { tributes: [m[0].uid] });
  assert.equal(p.weapon.atk, 3);
  assert.equal(p.offered, false);
  const x = setup({ mine: ['aprendiz'], foes: ['slimegordo'] });
  B.attack(x.b, x.m[0].uid, x.f[0].uid);
  assert.equal(x.p.board.length, 0);
  assert.equal(x.p.weapon, null);
});

test('ataque do herói segue a mesa vazia e recebe dano de volta', () => {
  const { b, p, f } = setup({ foes: ['slimegordo'], weapon: 'katana' });
  assert.deepEqual(B.heroAttackTargets(b, 'player'), [f[0].uid]);
  B.heroAttack(b, f[0].uid);
  assert.equal(f[0].hp, CARDS.slimegordo.hp - CARDS.katana.atk);
  assert.equal(p.hp, p.maxHp - 3); // 4 do Slime Gordo, menos 1 da passiva da classe
});

test('Atropelar na arma passa o excesso; Ímpeto ignora a mesa', () => {
  const { b, e, f } = setup({ foes: ['gosminha'], weapon: 'martelo' });
  B.heroAttack(b, f[0].uid);
  assert.equal(e.hp, e.maxHp - 3);
  const x = setup({ foes: ['gosminha'], weapon: 'adaga' });
  assert.ok(B.heroAttackTargets(x.b, 'player').includes('hero:enemy'));
});

test('Fumaça anula um dano inteiro, até 3 cargas', () => {
  const { b, h, p, f } = setup({ hand: ['bomba_fumaca', 'sumico'], foes: ['slimegordo'], weapon: 'katana' });
  p.smoke = 3;
  B.playCard(b, 'player', h[0]);
  assert.equal(p.smoke, 3);
  f[0].hp = 9;
  B.heroAttack(b, f[0].uid);
  assert.equal(p.hp, p.maxHp);
  assert.equal(p.smoke, 2);
  B.playCard(b, 'player', h[1]);
  assert.equal(b.sides.enemy.hp, b.sides.enemy.maxHp - 9, 'Sumiço: 2 cargas + 1 que ele ganha, 3 de dano cada');
  assert.equal(p.smoke, 0);
  const x = setup({ hand: ['sumico'] });
  B.playCard(x.b, 'player', x.h[0]);
  assert.equal(x.b.sides.enemy.hp, x.b.sides.enemy.maxHp - 3, 'sem Fumaça, ainda usa a que ganha');
});

test('Passo das Sombras exige 3 melhorias e uma arma, e dura só o turno', () => {
  const { b, h, p, e } = setup({ hand: ['fita', 'fita', 'fita'], foes: ['slimegordo'] });
  B.playCard(b, 'player', h[0]); B.playCard(b, 'player', h[1]);
  assert.match(B.whyNotPower(b), /2\/3/);
  B.playCard(b, 'player', h[2]);
  B.usePower(b);
  B.heroAttack(b, 'hero:enemy');
  assert.equal(e.hp, e.maxHp - 4);
  round(b);
  assert.ok(!B.heroAttackTargets(b, 'player').includes('hero:enemy'));
  p.weapon = null; p.power.cooldown = 0;
  assert.match(B.whyNotPower(b), /arma/);
});

test('Grito some no fim do turno e a Bigorna melhora por 3 turnos', () => {
  const { b, h, p } = setup({ hand: ['grito', 'bigorna'], weapon: 'katana' });
  B.playCard(b, 'player', h[0]);
  assert.equal(B.getWeaponAtk(b, 'player'), CARDS.katana.atk + 3);
  B.playCard(b, 'player', h[1]);
  for (let i = 0; i < 4; i++) round(b);
  assert.equal(B.getWeaponAtk(b, 'player'), CARDS.katana.atk + 3);
});

test('lutas completas com todas as cartas não quebram', () => {
  const ids = Object.keys(shinobi).filter(id => !shinobi[id].token);
  for (let seed = 1; seed <= 60; seed++) {
    const b = B.createBattle({ cls: 'shinobi', deck: ids, enemyId: ['alfa', 'goblins', 'bruxa'][seed % 3], passives: ['bainha', 'cortina', 'juramento', 'kunai_premium'], seed });
    B.mulligan(b, []);
    for (let i = 0; i < 90 && !b.winner; i++) {
      if (b.active === 'enemy') { enemyTurn(b); continue; }
      const p = b.sides.player, card = p.hand.find(c => !B.whyNotPlay(b, 'player', c.uid)), off = p.board.find(c => B.canOffer(b, c));
      if (card) B.playCard(b, 'player', card.uid, { targets: (CARDS[card.id].target || []).map(t => B.validTargets(b, 'player', t).at(-1)) });
      else if (off && i % 2) B.act(b, { t: 'offer', uid: off.uid });
      else if (B.canHeroAttack(b, 'player')) B.act(b, { t: 'heroAttack', target: B.heroAttackTargets(b, 'player').at(-1) });
      else B.endTurn(b);
      assert.ok(p.smoke >= 0 && p.smoke <= 3);
      assert.ok(!p.weapon || p.weapon.dur > 0);
    }
  }
});

test('a passiva inata tira 1 do dano de volta e a Bomba de Fumaça dá durabilidade', () => {
  const golpe = (passives, foe) => { const { b, p, f } = setup({ foes: [foe], weapon: 'katana' }); p.passives = passives; const hp = p.hp; B.heroAttack(b, f[0].uid); return hp - p.hp; };
  const volta = CARDS.orc.atk;
  assert.equal(golpe([], 'orc'), volta); assert.equal(golpe(['kunai_inata'], 'orc'), volta - 1); assert.equal(golpe(['kunai_inata'], 'gosmicula'), 0, 'nunca cura');
  const { b, h, p } = setup({ hand: ['bomba_fumaca'], weapon: 'katana' }); B.playCard(b, 'player', h[0], []); assert.equal(p.weapon.atk, CARDS.katana.atk + 1); assert.equal(p.weapon.dur, CARDS.katana.dur + 1);
});
