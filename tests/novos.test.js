// Baralhos novos de cada classe: desbloqueio, Captura, Veneno, live e as recompensas que vieram junto.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES, PRONTAS } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import * as B from '../src/engine/battle/index.js';
import { damageMany } from '../src/engine/battle/effects.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { freelas, makePacks, shopCard } from '../src/engine/run/rewards.js';
import { makeShop } from '../src/engine/run/shop.js';
import { newRun } from '../src/engine/run/index.js';
import { drawn } from '../src/ui/art/index.js';
import { VOZES } from '../src/ui/invocacoes.js';

function setup(cls, { hand = [], mine = [], foes = [], passives = [], weapon, enemy = 'slime' } = {}) {
  const b = B.createBattle({ cls, deck: Array(20).fill('cavaleiro'), enemyId: enemy, passives, seed: 7 });
  b.sides.enemy.passives = []; B.mulligan(b, []);
  const put = (s, id, slot) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy; p.mana = p.maxMana = 20; p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  const m = mine.map((id, i) => put('player', id, i)), f = foes.map((id, i) => put('enemy', id, i));
  if (weapon) p.weapon = { uid: b.nextUid++, id: weapon, atk: CARDS[weapon].atk, dur: CARDS[weapon].dur, kw: [], attacks: 1 };
  const h = p.hand.map(c => c.uid);
  // passa o turno do inimigo sem que ele jogue nada
  const volta = () => { e.hand = []; e.deck = Array.from({ length: 5 }, (_, i) => ({ uid: 9000 + b.nextUid++ + i, id: 'orc' })); B.endTurn(b); };
  return { b, p, e, h, m, f, volta, joga: (i, targets = [], op = {}) => B.playCard(b, 'player', h[i], { targets, ...op }) };
}
const mao = x => x.p.hand.map(c => c.id);

test('cada classe tem um segundo baralho de 10, só com cartas próprias, e um quinto tipo com 6 cartas e mais 2 por tipo antigo', () => {
  for (const cls of PRONTAS) {
    const { novo, archetypes, deck } = CLASSES[cls];
    assert.equal(novo.deck.length, 10); assert.ok(novo.deck.every(id => CARDS[id].inicial === cls && CARDS[id].arch in archetypes && !deck.includes(id)));
    const tipos = Object.keys(archetypes).filter(a => a !== CLASSES[cls].terceiro.tipoNovo); assert.equal(tipos.length, cls === 'eghoul' ? 4 : 5); assert.ok(archetypes[novo.arch]); if (cls === 'eghoul') continue; // Exposed e Red Flag já nasceram completos: não há tipo antigo com cartas novas
    for (const a of tipos) assert.equal(Object.values(CARDS).filter(c => c.novo && c.arch === a).length, { aovivo: 7 }[a] ?? (a === novo.arch ? 6 : 2), a);
  }
  for (const [id, c] of Object.entries(CARDS)) if (c.novo || c.inicial) { assert.ok(drawn().includes(id), id); assert.ok((c.fine || c.cls === 'eghoul' || c.inicial === 'eghoul' || c.arch === 'recaida') && (c.text || c.kw.length), id); if (c.type === 'criatura') assert.ok(VOZES[id], id); }
});
test('trancado: só o quinto tipo e as iniciais do segundo baralho ficam de fora, e todas saem depois do desbloqueio; as recompensas novas dos tipos antigos valem desde a primeira run', () => {
  for (const cls of PRONTAS) {
    const tipos = new Set(), antigas = new Set(), iniciais = new Set(), loja = new Set();
    for (let s = 1; s < 400; s++) {
      const velha = newRun(s, cls), nova = newRun(s, cls, { novas: true });
      for (const k of makePacks(velha)) { assert.notEqual(k.arch, CLASSES[cls].novo.arch); for (const id of k.cards) { assert.ok(!CARDS[id].inicial && CARDS[id].arch !== CLASSES[cls].novo.arch); if (CARDS[id].novo) antigas.add(id); } } assert.notEqual(CARDS[shopCard(velha)].arch, CLASSES[cls].novo.arch);
      for (const k of makePacks(nova)) { tipos.add(k.arch); for (const id of k.cards) if (CARDS[id].inicial) { assert.equal(CARDS[id].inicial, cls); iniciais.add(id); } }
      assert.ok(!CARDS[shopCard(velha)].inicial); const v = shopCard(nova); if (CARDS[v].inicial) loja.add(v); for (const id of makeShop({ ...velha, round: 5, moedas: 3 }).show.vitrine || []) assert.ok(!CARDS[id].inicial);
      for (const f of [...freelas(velha), ...freelas(nova)]) assert.ok(f.pool.every(id => !CARDS[id].inicial));
    }
    assert.deepEqual([...iniciais].sort(), [...new Set(CLASSES[cls].novo.deck)].sort()); assert.ok(loja.size);
    assert.equal(tipos.size, cls === 'eghoul' ? 4 : 5); assert.equal(antigas.size, cls === 'eghoul' ? 0 : 8); // 2 cartas novas em cada um dos 4 tipos antigos
    assert.deepEqual(newRun(1, cls, { baralho: 'novo' }).deck, CLASSES[cls].novo.deck); assert.equal(newRun(1, cls, { baralho: 'novo' }).novas, true);
  }
});

test('Captura: só pega vida baixa, não conta como morte e a cópia vem inteira, só para esta luta', () => {
  const x = setup('cacador', { hand: ['rede_borboleta', 'rede_borboleta'], foes: ['orc', 'gosma_ficha'] }); x.f[0].hp = 2; x.f[0].poison = 1;
  x.joga(0, [x.f[0].uid]); assert.equal(x.e.board.length, 1); assert.equal(x.e.fallenIds.length, 0);
  const c = x.p.hand.at(-1); assert.deepEqual([c.id, c.cap], ['orc', true]); assert.equal(x.p.caught, 'orc'); assert.ok(x.e.discard.some(q => q.id === 'orc'));
  x.f[1].hp = 3; assert.match(B.whyNotPlay(x.b, 'player', x.h[1]), /até 2 de vida/); x.f[1].hp = 1; x.joga(1, [x.f[1].uid]); assert.ok(x.p.hand.some(q => q.id === 'gosma_ficha'));
});
test('Captura: criatura sua emprestada ao inimigo só volta para a mão, e mão cheia perde a cópia', () => {
  let x = setup('cacador', { hand: ['rede_borboleta'], foes: ['cavaleiro'] }); Object.assign(x.f[0], { home: 'player', hp: 1 }); x.joga(0, [x.f[0].uid]); assert.deepEqual(x.p.hand.map(c => [c.id, c.cap]), [['cavaleiro', undefined]]);
  x = setup('cacador', { hand: ['rede_borboleta', ...Array(7).fill('orc')], foes: ['rato'] }); x.joga(0, [x.f[0].uid]); assert.equal(x.p.hand.length, 7); assert.equal(x.e.board.length, 0);
});
test('Caixote pega a próxima criatura fraca do inimigo e some; a forte passa', () => {
  const x = setup('cacador', { hand: ['caixote'], mine: ['orc'] }); x.joga(0); x.e.hand = [{ uid: 900, id: 'orc' }, { uid: 901, id: 'cavaleiro' }]; x.e.deck = Array.from({ length: 5 }, (_, i) => ({ uid: 950 + i, id: 'orc' })); B.endTurn(x.b); x.e.mana = 9;
  B.playCard(x.b, 'enemy', 901); assert.equal(x.e.board.length, 0); assert.equal(x.p.fields.length, 0); assert.ok(x.p.hand.some(c => c.id === 'cavaleiro' && c.cap));
});
test('Safári, Domadora, Figurinhas e Totó', () => {
  const x = setup('cacador', { hand: ['rede_borboleta', 'toto'], mine: ['safari', 'domadora'], foes: ['cavaleiro'] }); x.f[0].hp = 1;
  assert.match(B.whyNotPlay(x.b, 'player', x.h[1]), /não capturou/); x.joga(0, [x.f[0].uid]); const c = x.p.hand.at(-1); assert.equal(B.getCost(x.b, 'player', c), 3, 'em campo, sem ter entrado agora, não vale mais'); x.p.capNext = { menos: 1, bonus: 1 }; assert.equal(B.getCost(x.b, 'player', c), 2);
  B.playCard(x.b, 'player', c.uid); const u = B.find(x.b, c.uid); assert.deepEqual([u.atk, u.hp], [3, 4]);
  const y = setup('cacador', { hand: ['rede_borboleta', 'rede_borboleta', 'toto'], mine: ['figurinhas'], foes: ['rato', 'cavaleiro'] }); y.f[1].hp = 2; y.joga(0, [y.f[0].uid]); y.joga(1, [y.f[1].uid]);
  assert.equal(mao(y).length, 4, 'compra só uma vez por turno'); y.joga(2); assert.equal(y.p.board.at(-1).id, 'cavaleiro');
});
test('Caçador: Minhoca, Perdigueiro, Pescador, Estilingue e Mamute', () => {
  let x = setup('cacador', { hand: ['perdigueiro', 'pescador', 'estilingue'], foes: ['orc'] }); x.joga(0); assert.equal(x.f[0].hp, 3); x.joga(1); assert.deepEqual(x.p.nextBuff, { atk: 1, hp: 1 });
  x.joga(2, [x.f[0].uid]); assert.equal(x.f[0].hp, 1); assert.equal(x.p.hand.length, 1);
  x = setup('cacador', { hand: ['mamute'], mine: ['minhoca'], foes: ['orc', 'rato'] }); x.joga(0, [x.f[1].uid], { tributes: [x.m[0].uid] }); assert.ok(x.p.board.some(c => c.id === 'mamute')); assert.equal(x.e.board.length, 1);
  x = setup('cacador', { hand: ['estilingue'], foes: ['rato'] }); x.joga(0, [x.f[0].uid]); assert.equal(x.p.hand.length, 0, 'morreu: não compra');
  x = setup('cacador', { hand: ['mamute', 'minhoca', 'perdigueiro'], mine: ['cavaleiro'] }); x.joga(0, [], { tributes: [x.m[0].uid] }); x.joga(2); assert.equal(x.p.board.length, 2);
});
test('Caçador: Balão, Reprise, Elefante, Campeão, Skatista, Atalho, Espada de Espuma e Costureira', () => {
  let x = setup('cacador', { hand: ['elefante', 'reprise'], mine: ['balao', 'cavaleiro', 'orc'], foes: ['orc', 'cavaleiro'] }); x.joga(0, [], { tributes: [x.m[0].uid] });
  assert.deepEqual([x.f[0].hp, x.f[1].hp], [2, 0]); assert.equal(x.m[1].hp, 1); assert.equal(x.m[2].hp, 3); x.p.board = x.p.board.slice(0, 1); x.p.fallenIds = ['cavaleiro', 'orc', 'balao']; x.joga(1); assert.deepEqual(x.p.board.slice(1).map(c => [c.id, c.atk, c.hp]).sort(), [['balao', 1, 1], ['orc', 1, 1]].sort());
  x = setup('cacador', { mine: ['campeao'], foes: ['rato', 'rato', 'rato'] }); B.attack(x.b, x.m[0].uid, x.f[0].uid); B.attack(x.b, x.m[0].uid, x.f[1].uid); assert.ok(!B.canAttack(x.b, x.m[0]));
  x = setup('cacador', { hand: ['skatista', 'atalho'], foes: ['trollpai'] }); x.joga(0); const s = x.p.board[0]; x.joga(1, [s.uid]); B.attack(x.b, s.uid, 'hero:enemy'); assert.equal(s.atk, 3); assert.equal(x.p.hand.length, 1);
  x = setup('cacador', { hand: ['espada_espuma'], mine: ['cavaleiro', 'costureira'], foes: ['orc'] }); x.joga(0, [x.m[0].uid]); assert.equal(B.getAtk(x.b, x.m[0]), 4); assert.equal(x.p.hand.length, 1); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.ok(!mao(x).includes('espada_espuma')); assert.equal(x.p.deck.filter(c => c.id === 'espada_espuma').length, 1); assert.ok(!x.p.discard.some(c => c.id === 'espada_espuma'));
});

test('Veneno: age no fim do turno de quem envenenou, diminui 1, acumula e respeita o bloqueio', () => {
  const x = setup('shinobi', { hand: ['wasabi', 'molho_vencido'], foes: ['trollpai', 'orc'], weapon: 'katana' }); x.f[0].hp = x.f[0].maxHp = 20; x.f[1].block = true; x.f[1].poison = 1;
  x.joga(0, [x.f[0].uid]); x.joga(1, [x.f[0].uid]); assert.equal(x.f[0].poison, 5); assert.deepEqual([x.p.weapon.atk, x.p.weapon.dur], [4, 3]); assert.equal(x.f[0].hp, 20);
  x.volta(); assert.deepEqual([x.f[0].hp, x.f[0].poison], [15, 4]); assert.deepEqual([x.f[1].hp, x.f[1].poison, x.f[1].block], [5, 0, false]);
  x.e.hand = []; B.endTurn(x.b); assert.equal(x.f[0].poison, 4, 'no fim do turno do inimigo, nada'); x.volta(); assert.equal(x.f[0].hp, 11);
});
test('Shinobi: Baiacu, Garçom, Sushiman, Faca, Espeto e Vapor', () => {
  let x = setup('shinobi', { hand: ['garcom', 'vapor'], mine: ['baiacu', 'sushiman'], foes: ['orc'], weapon: 'faca_sashimi' }); x.joga(0); assert.equal(x.f[0].poison, 1); x.joga(1); assert.equal(x.f[0].poison, 2); assert.equal(x.p.smoke, 1); assert.equal(x.p.weapon.dur, 4);
  x.f[0].poison = 4; B.offer(x.b, x.m[0].uid); assert.equal(x.f[0].poison, 4, 'a Oferenda não envenena mais'); assert.equal(x.p.weapon.atk, 3); assert.equal(B.getWeaponAtk(x.b, 'player'), 4);
  B.heroAttack(x.b, x.f[0].uid); assert.equal(x.f[0].hp, 1); assert.equal(x.f[0].poison, 6); x.volta(); assert.equal(x.e.board.length, 0); assert.equal(x.p.weapon.atk, 4, 'Sushiman conta a morte pelo Veneno');
  x = setup('shinobi', { foes: ['trollpai'], weapon: 'espeto' }); x.f[0].hp = 20; x.f[0].poison = 1; B.heroAttack(x.b, x.f[0].uid); assert.equal(x.f[0].hp, 15);
});
test('Shinobi: Intoxicação, Rodízio, Crítica, Fiscal, Esteira e Espada Marinada', () => {
  let x = setup('shinobi', { hand: ['intoxicacao', 'rodizio', 'vigilancia'], mine: ['critica'], foes: ['orc', 'rato', 'rato'] }); assert.match(B.whyNotPlay(x.b, 'player', x.h[0]), /Veneno/);
  x.joga(1); assert.equal(x.f[0].poison, 3); x.f[0].poison = 2; x.joga(0, [x.f[0].uid]); assert.equal(x.f[0].poison, 4); const n = x.p.hand.length; x.joga(2); assert.equal(x.f[0].hp, 1); assert.equal(x.f[0].poison, 4); assert.equal(x.e.board.length, 1); assert.equal(x.p.hand.length, n, 'joga 1 e compra 1');
  x = setup('shinobi', { hand: ['esteira_sushi'], foes: ['trollpai', 'orc'], weapon: 'espada_marinada' }); x.joga(0); B.heroAttack(x.b, x.f[1].uid); assert.deepEqual(x.f.map(c => c.poison), [2, 2]); x.volta(); x.e.hand = []; B.endTurn(x.b); assert.equal(x.f.reduce((s, c) => s + (c.poison || 0), 0), 4);
});
test('Shinobi: Três Episódios, Rival, Bigorna, Garantia, Primo, Álibi, Disco e Cachorro', () => {
  let x = setup('shinobi', { hand: ['tres_episodios'], mine: ['bigorna_estima'], foes: ['trollpai'], weapon: 'katana' }); x.joga(0); assert.equal(B.getWeaponAtk(x.b, 'player'), 4); x.volta(); x.e.hand = []; B.endTurn(x.b); assert.equal(B.getWeaponAtk(x.b, 'player'), 10); assert.deepEqual(B.heroAttackTargets(x.b, 'player'), [x.f[0].uid]); const mesa = x.e.board; x.e.board = []; assert.ok(!B.canHeroAttack(x.b, 'player'), 'mesa vazia: não ataca o herói'); x.e.board = mesa; x.volta(); B.endTurn(x.b); assert.equal(B.getWeaponAtk(x.b, 'player'), 6); x.e.board = []; assert.ok(B.canHeroAttack(x.b, 'player'));
  x = setup('shinobi', { mine: ['rival'], weapon: 'katana' }); x.p.fallenIds = Array(8).fill('orc'); B.offer(x.b, x.m[0].uid); assert.equal(B.getWeaponAtk(x.b, 'player'), 13, 'sem limite'); assert.equal(x.p.weapon.atk, 4); assert.ok(!B.canHeroAttack(x.b, 'player'), 'não ataca o herói'); x.volta(); x.e.board = []; x.e.hand = []; B.endTurn(x.b); assert.equal(B.getWeaponAtk(x.b, 'player'), 4); assert.ok(B.canHeroAttack(x.b, 'player'));
  x = setup('shinobi', { hand: ['garantia', 'primo', 'alibi', 'primo'], weapon: 'kunai' }); x.joga(1); assert.ok(!B.canAttack(x.b, x.p.board[0])); x.joga(2); assert.equal(x.p.smoke, 1); x.joga(3); assert.ok(B.canAttack(x.b, x.p.board[1])); x.joga(0); assert.equal(x.p.weapon.dur, 2);
  x.p.weapon.dur = 1; x.p.weapon.uid = 777; B.heroAttack(x.b, 'hero:enemy'); assert.equal(x.p.weapon, null); assert.ok(x.p.hand.some(c => c.uid === 777));
  x = setup('shinobi', { hand: ['disco_praia'], mine: ['cao_busca'], foes: ['trollpai', 'orc'], weapon: 'katana' }); const v = x.f[0].hp; x.joga(0, [x.f[0].uid]); assert.equal(x.f[0].hp, v - 4); assert.equal(x.f[1].hp, 4); assert.equal(x.p.weapon.dur, 2);
});

test('Live: magias aleatórias na mão, com desconto e sem carta inútil para o Hacker', () => {
  const daClasse = (id, cls) => { const C = CLASSES[cls], d = CARDS[id]; return d.type === 'magia' && !d.special && (C.deck.includes(id) || !!C.archetypes[d.arch] || d.inicial === cls); };
  for (let s = 0; s < 60; s++) {
    const x = setup('hacker', { hand: ['boa_noite', 'fa_um', 'camera_capacete', 'clipe', 'antivirus', 'doacao'] }); x.b.novas = s % 2 > 0; x.b.rng = s * 911;
    const nova = i => { const antes = new Set(x.p.hand.map(c => c.uid)); x.joga(i); return x.p.hand.filter(c => !antes.has(c.uid)); };
    for (const i of [0, 1, 3, 4]) { const l = nova(i); assert.equal(l.length, 1); assert.ok(daClasse(l[0].id, 'hacker'), l[0].id); if (!x.b.novas) assert.ok(CARDS[l[0].id].arch !== 'aovivo' && !CARDS[l[0].id].inicial); if (i > 2) assert.equal(B.getCost(x.b, 'player', l[0]), Math.max(0, CARDS[l[0].id].cost - 3)); x.p.hand = x.p.hand.filter(c => c !== l[0]); }
    const [o] = nova(2); assert.ok(daClasse(o.id, 'cacador') || daClasse(o.id, 'shinobi')); assert.ok(!['grito', 'fita', 'tutorial', 'toto'].includes(o.id)); assert.equal(nova(5).length, 2);
  }
});
test('Live: Chat Decide, Live de 24H, Avatar, R.A.I.D, Betty, React e Moderador', () => {
  const lancadas = (b, fn) => { b.record = true; b.events = []; fn(); return b.events.filter(e => e.t === 'cast').map(e => e.id); };
  for (let s = 0; s < 40; s++) {
    let x = setup('hacker', { hand: ['enquete', 'doze_horas'], foes: ['orc', 'orc'] }); x.b.novas = true; x.b.rng = s * 733; let l = lancadas(x.b, () => x.joga(0)); assert.equal(l.length, 1); assert.ok(CARDS[l[0]].cost <= 2 && CARDS[l[0]].type === 'magia' && l[0] !== 'enquete');
    x.joga(1); x.p.hp = x.e.hp = 90; x.volta(); x.e.hand = []; l = lancadas(x.b, () => B.endTurn(x.b)); assert.equal(l.length, 1);
    x = setup('hacker', { hand: ['avatar_dragao'], foes: ['orc', 'orc'] }); x.b.novas = true; x.b.rng = s * 733; x.p.hp = x.e.hp = 90; assert.equal(lancadas(x.b, () => x.joga(0)).length, 3);
    x = setup('hacker', { hand: ['raid'] }); x.b.novas = true; x.b.rng = s * 733; x.joga(0); assert.equal(x.p.board.length, 3); assert.ok(x.p.board.every(c => c.token && CARDS[c.id].type === 'criatura' && !CARDS[c.id].token && CARDS[c.id].cost <= 2));
  }
  const x = setup('hacker', { hand: ['script', 'sobrecarga', 'reacao', 'moderador'], mine: ['patrocinador'], foes: ['orc'] }); x.p.passives = []; x.joga(1, ['hero:enemy']); assert.equal(x.p.hand.length, 3); x.joga(0, [x.f[0].uid]); assert.equal(x.p.hand.length, 3);
  const v = x.e.hp + x.f[0].hp; x.joga(2); assert.equal(x.e.hp + x.f[0].hp, v - 1); assert.equal(x.p.hand.length, 2, 'a Betty reage só uma vez por turno'); x.joga(3, [x.f[0].uid]); assert.ok(x.f[0].mute);
});
test('Hacker: Cookies, Telemarketing, Geladeira, Torradeira, Termos, El Code, Restaurar e Ovelha', () => {
  let x = setup('hacker', { hand: ['script', 'script', 'cookies'], mine: ['telemarketing', 'torradeira', 'geladeira'], foes: ['trollpai'] }); x.f[0].hp = 30; x.p.passives = []; x.p.hp = 5; const hp = x.e.hp; x.joga(0, [x.f[0].uid]); x.joga(1, [x.f[0].uid]); assert.equal(x.m[1].attacks, 2); x.joga(2, [x.f[0].uid]); assert.equal(x.f[0].hp, 25); assert.equal(x.e.hp, hp - 3); x.volta(); assert.equal(x.p.hp, 7);
  x = setup('hacker', { hand: ['termos'], mine: ['suporte'], foes: ['orc', 'rato'] }); x.joga(0, [x.f[0].uid]); const v = x.e.hp; B.endTurn(x.b); B.attack(x.b, x.f[0].uid, x.m[0].uid); assert.equal(x.e.hp, v - 2); 
  x = setup('hacker', { hand: ['antivirus'], foes: ['rato', 'orc'] }); x.joga(0); assert.equal(x.p.hand.length, 1);
  x = setup('hacker', { hand: ['restaurar', 'ovelha'] }); x.p.discard = ['ping', 'orc', 'ping', 'ping', 'ping', 'sobrecarga'].map((id, i) => ({ uid: 600 + i, id })); const n = x.p.deck.length; x.joga(0); assert.equal(x.p.deck.length, n + 3); assert.deepEqual(x.p.discard.map(c => c.id), ['ping', 'orc', 'restaurar']);
  const antes = x.p.deck.filter(c => c.id === 'ping').length; x.joga(1); assert.equal(x.p.deck.filter(c => c.id === 'ping').length, antes + 2); const o = x.p.board[0]; damageMany(x.b, [o.uid], 9); x.volta(); assert.ok(mao(x).includes('script'));
});

test('toda criatura inimiga capturada funciona do lado do jogador, com qualquer classe', () => {
  const ids = Object.keys(CARDS).filter(id => CARDS[id].type === 'criatura');
  for (const [i, id] of ids.entries()) {
    const x = setup(PRONTAS[i % 3], { hand: ['rede_borboleta', 'toto'], mine: ['cavaleiro', 'orc'], foes: ['cavaleiro', id], enemy: Object.keys(ENEMIES)[i % 23] }); x.f[1].hp = 1; x.p.hp = x.e.hp = 90; x.joga(0, [x.f[1].uid]);
    const c = x.p.hand.find(q => q.cap); assert.equal(c.id, id); x.p.mana = 30; const d = CARDS[id];
    B.playCard(x.b, 'player', c.uid, { tributes: x.p.board.slice(0, d.tribute || 0).map(q => q.uid), targets: (d.target || []).map(t => B.validTargets(x.b, 'player', t)[0]) });
    if (!B.whyNotPlay(x.b, 'player', x.h[1])) x.joga(1);
    for (let t = 0; t < 6 && !x.b.winner; t++) if (x.b.active === 'enemy') enemyTurn(x.b); else { for (const q of [...x.p.board]) if (B.find(x.b, q.uid) && B.canAttack(x.b, q) && B.attackTargets(x.b, q).length) B.attack(x.b, q.uid, B.attackTargets(x.b, q)[0]); if (x.b.active === 'player' && !x.b.winner) B.endTurn(x.b); }
  }
});
test('Slime: a Divisão Celular conta só as mortes das criaturas dele', () => {
  const x = setup('cacador', { mine: ['cavaleiro', 'cavaleiro', 'cavaleiro'], foes: ['orc', 'rato', 'rato'] }); x.e.passives = ['divisao']; x.e.tally = 2;
  damageMany(x.b, x.m.map(c => c.uid), 9); B.endTurn(x.b); assert.equal(x.e.tally, 2);
  x.e.hand = []; damageMany(x.b, x.f.map(c => c.uid), 9); B.endTurn(x.b); assert.equal(x.e.tally, 5); assert.ok(x.e.board.some(c => c.id === 'gosmicula'));
});
test('Acesso Remoto: a criatura escolhida bate em outro inimigo, nunca nela mesma', () => {
  const quem = new Set();
  for (let s = 0; s < 30; s++) {
    const x = setup('hacker', { hand: ['acesso_remoto'], foes: ['orc', 'trollpai'] }); x.b.rng = s * 517; x.p.passives = []; const hp = x.e.hp, v = x.f[1].hp; x.joga(0, [x.f[0].uid]);
    assert.equal(x.f[0].hp, 5); const chefe = hp - x.e.hp, troll = v - x.f[1].hp; assert.equal(chefe + troll, 6); quem.add(chefe ? 'chefe' : 'troll');
  }
  assert.equal(quem.size, 2);
  const x = setup('hacker', { hand: ['acesso_remoto'], foes: ['orc'] }), hp = x.e.hp; x.joga(0, [x.f[0].uid]); assert.equal(x.e.hp, hp - 6);
});

test('No Ar: Boa Noite, Chat embaralha um Encerrar a Live, que dá 2 magias do Hacker; React acerta a mesa inimiga', () => {
  assert.equal(CLASSES.hacker.novo.deck.filter(id => id === 'reacao').length, 2); assert.equal(CLASSES.hacker.novo.deck.filter(id => id === 'enquete').length, 1);
  let x = setup('hacker', { hand: ['boa_noite'] }); x.b.novas = true; const n = x.p.deck.length; x.joga(0);
  assert.equal(x.p.deck.length, n + 1); assert.equal(x.p.deck.filter(c => c.id === 'encerrar').length, 1); assert.equal(x.p.hand.length, 1);
  for (let s = 1; s < 30; s++) {
    x = setup('hacker', { hand: ['encerrar'] }); x.b.novas = true; x.b.rng = s * 517; const mana = x.p.mana; x.joga(0);
    assert.equal(x.p.mana, mana - 2); assert.equal(x.p.hand.length, 2); assert.ok(x.p.hand.every(c => CARDS[c.id].type === 'magia' && c.id !== 'encerrar'));
  }
  x = setup('hacker', { hand: ['reacao'], mine: ['orc'], foes: ['ogro', 'orc'] }); x.p.passives = []; const hp = x.e.hp, v = x.f.map(c => c.hp), m = x.m[0].hp; x.joga(0); assert.equal(x.e.hp, hp); assert.deepEqual(x.f.map(c => c.hp), v.map(n => n - 1)); assert.equal(x.m[0].hp, m);
});
