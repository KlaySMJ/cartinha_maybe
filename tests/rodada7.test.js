import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import * as B from '../src/engine/battle/index.js';
import { CRIATURAS, FEITICOS } from '../src/engine/battle/effects.js';
import { enemyTurn } from '../src/engine/ai/index.js';

function setup({ hand = [], mine = [], foes = [], enemy = 'slime', cls = 'cacador', seed = 7 } = {}) {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: enemy, cls, seed, record: true });
  B.mulligan(b, []);
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy;
  p.mana = p.maxMana = 7; p.hand = hand.map(id => ({ uid: b.nextUid++, id })); e.hand = [];
  b.events = [];
  return { b, p, e, h: p.hand.map(c => c.uid), m: mine.map(id => put('player', id)), f: foes.map(id => put('enemy', id)) };
}
const play = (x, i = 0, o = {}) => B.playCard(x.b, 'player', x.h[i], o);
const tipos = (x, t) => x.b.events.filter(e => e.t === t);

test('Bloqueio anula só o primeiro dano, em ataque, magia e Atropelar', () => {
  const x = setup({ hand: ['ping'], mine: ['orc', 'cavaleiro'], foes: ['escudeiro_espelho'] });
  x.f[0].block = true;
  const vida = x.e.hp;
  B.attack(x.b, x.m[0].uid, x.f[0].uid);
  assert.equal(x.f[0].hp, 3); assert.equal(x.f[0].block, false); assert.equal(x.e.hp, vida, 'Atropelar não passa pelo bloqueio');
  play(x, 0, { targets: [x.f[0].uid] }); assert.equal(x.e.board.length, 0);
});
test('Brilho Próprio: a cada 2 turnos, só a primeira criatura bloqueia', () => {
  const x = setup({ enemy: 'paladino' }); B.endTurn(x.b);
  x.e.mana = 7; x.e.hand = [{ uid: 900, id: 'escudeiro_espelho' }]; B.playCard(x.b, 'enemy', 900); assert.ok(!x.e.board[0].block, 'turno ímpar: sem brilho');
  B.endTurn(x.b); B.endTurn(x.b); x.e.board = [];
  x.e.mana = 7; x.e.hand = ['escudeiro_espelho', 'escudeiro_espelho'].map(id => ({ uid: x.b.nextUid++, id }));
  for (const c of [...x.e.hand]) B.playCard(x.b, 'enemy', c.uid);
  assert.deepEqual(x.e.board.sort((a, b) => a.uid - b.uid).map(c => !!c.block), [true, false]);
});
test('Olhem pra Mim: 3 de dano se ele foi ignorado, menos no primeiro turno', () => {
  const x = setup({ enemy: 'paladino', hand: ['ping'] }), v = x.p.hp;
  B.endTurn(x.b); assert.equal(x.p.hp, v); B.endTurn(x.b);
  play(x, 0, { targets: ['hero:enemy'] }); B.endTurn(x.b); assert.equal(x.p.hp, v, 'atacado: não reclama'); B.endTurn(x.b);
  B.endTurn(x.b); assert.equal(x.p.hp, v - 3);
});
test('Feiticeira: nada no primeiro turno, uma magia depois, duas com metade da vida', () => {
  const x = setup({ enemy: 'feiticeira', mine: ['minotauro'] }); x.p.hp = 99;
  const n = () => { x.b.events = []; B.endTurn(x.b); const k = tipos(x, 'cast').length; B.endTurn(x.b); return k; };
  assert.equal(n(), 0); assert.ok(n() >= 1); x.e.hp = 10; x.e.passives = ['asduas', 'qualera']; assert.ok(x.b.winner || n() >= 2);
});
test('toda magia sorteada funciona sozinha, com a mesa vazia ou cheia', () => {
  for (const id of FEITICOS) assert.ok(['magia', 'campo'].includes(CARDS[id].type), id);
  assert.ok(['ping', 'fita', 'pocao', 'botao', 'uivo', 'escola_magia', 'nuvem'].every(id => FEITICOS.includes(id)));
  for (let seed = 1; seed < 60; seed++) { const x = setup({ enemy: 'feiticeira', seed, mine: seed % 2 ? ['cavaleiro', 'orc'] : [], foes: seed % 3 ? ['caldeirao'] : [] }); x.p.hp = 99; for (let i = 0; i < 6 && !x.b.winner; i++) { B.endTurn(x.b); if (!x.b.winner) enemyTurn(x.b); } }
});
test('Arqueira: 2 flechas, mais 1 com o Centauro, e uma de 3 na primeira morte', () => {
  const x = setup({ enemy: 'arqueira' }); x.p.hp = 50;
  B.endTurn(x.b); assert.equal(x.p.hp, 50); B.endTurn(x.b);
  B.endTurn(x.b); assert.equal(x.p.hp, 48, 'mesa vazia: tudo no herói'); B.endTurn(x.b);
  const y = setup({ enemy: 'arqueira', foes: ['centauro'] }); y.p.hp = 50; y.e.turns = 1; B.endTurn(y.b); assert.equal(y.p.hp, 47);
  let viu = 0;
  for (let seed = 1; seed < 40; seed++) { const z = setup({ enemy: 'arqueira', seed, mine: ['substituto', 'substituto', 'substituto'] }); z.p.hp = 50; z.e.turns = 1; B.endTurn(z.b); const f = tipos(z, 'arrow'), g = f.filter(e => e.big).length; assert.ok(g <= 1); if (tipos(z, 'death').length) { assert.equal(g, 1); viu++; } }
  assert.ok(viu > 5);
});
test('compra dos inimigos: usam a carta e param perto do fim do baralho', () => {
  const x = setup({ enemy: 'arqueira' }); B.endTurn(x.b); x.e.mana = 2; x.e.hand = [{ uid: x.b.nextUid++, id: 'aljava' }];
  const d = x.e.deck.length; enemyTurn(x.b); assert.equal(x.e.deck.length, d - 2);
  B.endTurn(x.b); x.e.mana = 2; x.e.hand = [{ uid: x.b.nextUid++, id: 'aljava' }]; x.e.deck.length = 5; enemyTurn(x.b); assert.equal(x.e.deck.length, 5);
});
test('cartas de compra das classes', () => {
  let x = setup({ cls: 'hacker', hand: ['abas'] }); play(x); assert.equal(x.p.hand.length, 2);
  x = setup({ cls: 'hacker', hand: ['wifi'] }); play(x); assert.equal(x.p.hand.length, 2); assert.equal(x.e.hand.length, 2);
  x = setup({ cls: 'hacker', hand: ['popup', 'popup'], mine: ['assistente'] }); play(x); assert.equal(x.p.hand.length, 1); play(x, 1); assert.equal(x.p.hand.length, 1);
  x = setup({ cls: 'hacker', hand: ['pirata'] }); assert.throws(() => play(x), /sem cartas/); x.e.hand = [{ uid: 999, id: 'caldeirao' }]; play(x); assert.equal(x.p.hand[0].id, 'caldeirao'); assert.equal(x.e.hand.length, 1);
  x = setup({ hand: ['vale'], mine: ['cavaleiro'] }); play(x, 0, { targets: [x.m[0].uid] }); assert.equal(x.p.hand.length, 2); assert.equal(x.p.board.length, 0);
  x = setup({ hand: ['ogro'], mine: ['olheiro', 'cavaleiro'] }); play(x, 0, { tributes: [x.m[1].uid] }); assert.equal(x.p.hand.length, 1);
  x = setup({ mine: ['carteiro'], foes: ['cavaleiro'] }); B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.equal(x.p.hand.length, 1);
  x = setup({ cls: 'shinobi', hand: ['espia', 'espia'] }); x.p.smoke = 1; play(x); assert.equal(x.p.smoke, 0); assert.equal(x.p.hand.length, 3); play(x, 1); assert.equal(x.p.hand.length, 2);
  x = setup({ cls: 'shinobi', hand: ['manual'] }); play(x); assert.equal(x.p.hand.length, 1);
});
test('o Rei dos Ratos invoca Rato, e o Flautista, Rato Fã', () => { assert.equal(CARDS.rato_ficha.name, 'Rato'); assert.equal(CARDS.rato_fa.name, 'Rato Fã'); });
const vez = (enemy, hand, o = {}) => { const x = setup({ enemy, ...o }); x.e.passives = o.passives || []; B.endTurn(x.b); x.e.hand = hand.map((id, i) => ({ uid: 900 + i, id })); x.joga = (i, p = {}) => { x.e.mana = 20; B.playCard(x.b, 'enemy', 900 + i, p); }; return x; };
const nomes = side => side.board.map(c => c.id).sort();
test('Paladino: cartas novas', () => {
  let x = vez('paladino', ['irmao_feio', 'irmao_feio', 'pintor'], { mine: ['substituto', 'orc'] }); x.joga(0, { targets: [x.m[0].uid] }); assert.equal(x.e.hand.length, 3); assert.equal(x.p.board.length, 1); x.joga(1, { targets: [x.m[1].uid] }); assert.equal(x.e.hand.length, 2); x.joga(2); assert.equal(x.e.hand.length, 3);
  x = setup({ enemy: 'paladino', mine: ['orc'], foes: ['estatua'] }); x.f[0].hp = 1; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.deepEqual(x.e.board.map(c => [c.id, c.atk, c.hp]), [['estatua_feia', 0, 7]]);
  // escudo: anula um dano, e o Sacerdote gasta o escudo
  x = vez('paladino', ['adoram', 'sacerdote', 'sacerdote']); const v = x.e.hp; x.joga(0); assert.equal(x.e.shield, 1); x.joga(1); assert.equal(x.e.hp, v); assert.equal(x.e.shield, 0); x.joga(2); assert.equal(x.e.hp, v - 3);
  x = vez('paladino', ['sacerdote']); x.e.hp = 3; x.e.deck = []; x.e.mana = 7; enemyTurn(x.b); assert.equal(x.b.winner, null);
  x = vez('paladino', ['espelho_meu']); x.joga(0); assert.equal(x.e.board[0].atk, 3);
  x = setup({ enemy: 'paladino', hand: ['ping'] }); play(x, 0, { targets: ['hero:enemy'] }); B.endTurn(x.b); x.e.mana = 9; x.e.hand = [{ uid: 900, id: 'espelho_meu' }]; B.playCard(x.b, 'enemy', 900); assert.equal(x.e.board[0].atk, 0);
  x = vez('paladino', ['irma_bela']); x.e.deck = ['pose', 'irmao_feio', 'pose'].map((id, i) => ({ uid: 950 + i, id })); x.joga(0); assert.deepEqual(nomes(x.e), ['irma_bela', 'irmao_feio']); assert.equal(x.e.deck.length, 2);
});
test('Feiticeira: cartas novas', () => {
  let x = vez('feiticeira', ['vassoura', 'golem_rascunho', 'caldeirao']); x.joga(0); assert.equal(x.e.hand.length, 3); x.joga(1); assert.equal(x.e.hand.length, 4); assert.ok(x.e.hand.slice(1).every(c => FEITICOS.includes(c.id))); x.joga(2); assert.ok(CRIATURAS.includes(x.e.hand.at(-1).id));
  x = setup({ enemy: 'feiticeira', cls: 'hacker', hand: ['ping', 'ping'], mine: ['orc'], foes: ['gato_discorda'] }); B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(x.p.spellNull, 1); const v = x.e.hp; play(x, 0, { targets: ['hero:enemy'] }); assert.equal(x.e.hp, v); assert.equal(x.p.discard.length, 1); play(x, 1, { targets: ['hero:enemy'] }); assert.ok(x.e.hp < v); assert.equal(x.p.spellNull, 0);
  let cara = 0, coroa = 0; for (let seed = 1; seed < 40; seed++) { x = vez('feiticeira', ['mago_relogio'], { mine: ['orc'], seed }); x.joga(0); if (x.p.board.length) { coroa++; assert.equal(x.e.board.length, 0); } else { cara++; assert.equal(x.e.board.length, 1); } } assert.ok(cara > 5 && coroa > 5);
  x = vez('feiticeira', ['melhor_maga', 'escola_magia']); x.p.hp = 99; x.b.events = []; x.joga(0); const k = tipos(x, 'cast').length; assert.ok(k >= 1); x.joga(1); assert.ok(tipos(x, 'cast').length >= k + 3);
  x = vez('feiticeira', ['isekai_magia']); x.joga(0); assert.deepEqual(nomes(x.e), ['isekai']);
  x = vez('feiticeira', ['quem_quer']); x.joga(0); let p = 0; for (let i = 0; i < 4; i++) { x.e.hand = []; B.endTurn(x.b); x.p.hand = []; x.e.hand = []; B.endTurn(x.b); if (x.p.hand.length) { p++; assert.ok(FEITICOS.includes(x.p.hand[0].id)); } } assert.equal(p, 3); assert.equal(x.e.fields.length, 0);
});
test('Arqueira: cartas novas', () => {
  const p = ['atira', 'acertei'];
  let x = setup({ enemy: 'arqueira', foes: ['elfo_pe', 'centauro'] }); x.p.hp = 50; x.e.turns = 1; B.endTurn(x.b); assert.equal(x.p.hp, 46); assert.equal(x.e.arrows, 4); assert.equal(B.getCost(x.b, 'enemy', { uid: 1, id: 'golem_flechas' }), 16);
  x = setup({ enemy: 'arqueira', mine: ['orc'], foes: ['urso_flechas'] }); x.p.hp = 50; x.f[0].hp = 1; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(tipos(x, 'arrow').length >= 2, true);
  x = vez('arqueira', ['elfo_charmoso']); x.p.hp = 50; x.joga(0); assert.equal(x.p.hp, 48);
  // Óculos: uma flecha só, de 3 de dano, por dois turnos; o alvo é sorteado
  const alvos = new Set();
  for (let seed = 1; seed < 20; seed++) { x = vez('arqueira', ['oculos_grau'], { passives: ['atira'], mine: ['orc'], seed }); x.p.hp = 50; x.m[0].hp = 30; x.e.turns = 1; x.joga(0); for (let i = 1; i <= 2; i++) { x.e.hand = []; B.endTurn(x.b); x.b.events = []; B.endTurn(x.b); assert.equal(tipos(x, 'arrow').length, 1); alvos.add(typeof tipos(x, 'arrow')[0].target); assert.equal(x.p.hp + x.m[0].hp, 80 - 3 * i); } assert.equal(x.e.fields.length, 0); }
  assert.equal(alvos.size, 2);
  let comprou = 0;
  for (let seed = 1; seed < 30; seed++) { x = vez('arqueira', ['competicao'], { passives: p, seed, mine: ['substituto', 'substituto', 'substituto'] }); x.p.hp = 50; x.e.turns = 1; x.joga(0); B.endTurn(x.b); x.b.events = []; B.endTurn(x.b); const mortes = tipos(x, 'death').length; assert.equal(x.e.hand.length, mortes ? 2 : 1); comprou += !!mortes; } assert.ok(comprou > 5);
});
test('toda magia sorteada funciona nas mãos dos dois lados', () => {
  for (const id of FEITICOS) for (const cls of ['cacador', 'shinobi', 'hacker', 'eghoul']) {
    const x = setup({ enemy: 'feiticeira', cls, hand: [id], mine: ['cavaleiro', 'orc'], foes: ['caldeirao'] }); x.p.smoke = 1; x.p.lastDead = -1; x.p.scripts = 3; x.p.caught = 'vassoura'; x.p.ultimaRast = 'orc'; x.p.fallenIds = ['orc', 'cavaleiro']; x.e.board[0].hp = 2; x.e.board[0].poison = 2; x.p.deck.push({ uid: 992, id: 'script' }); x.e.hand = [{ uid: 990, id: 'coruja' }]; x.p.discard = ['orc', 'fantasminha', 'fantasminha', 'story_apagado'].map((k, i) => ({ uid: 970 + i, id: k })); x.e.discard = ['coruja', 'vassoura', 'coruja'].map((k, i) => ({ uid: 980 + i, id: k })); x.p.hand.push({ uid: 989, id: 'orc' });
    play(x, 0, { targets: (CARDS[id].target || []).map((t, i) => B.validTargets(x.b, 'player', t)[CARDS[id].distintos ? i : 0]) }); x.e.hp = x.p.hp = 60;
    for (let i = 0; i < 6 && !x.b.winner; i++) if (x.b.active === 'enemy') enemyTurn(x.b); else B.endTurn(x.b);
  }
  // na mão da Feiticeira, toda magia acaba usada ou esperando a hora certa, sem erro
  const usadas = new Set();
  for (const id of FEITICOS) for (let seed = 1; seed < 9; seed++) {
    const x = setup({ enemy: 'feiticeira', seed, mine: [['orc'], ['cavaleiro', 'orc', 'orc'], []][seed % 3], foes: seed % 2 ? ['vassoura', 'gato_discorda'] : ['caldeirao'] }); x.p.hp = 60; x.e.passives = []; x.p.hand = [{ uid: 991, id: 'orc' }]; B.endTurn(x.b);
    x.e.hp = 9; x.e.mana = [7, 20][seed % 2]; x.e.smoke = 1; x.e.lastDead = -1; x.e.scripts = 3; x.e.caught = 'vassoura'; x.e.ultimaRast = 'orc'; x.e.fallenIds = ['coruja', 'vassoura']; if (seed > 4) for (const c of x.p.board) { c.hp = 2; c.poison = 2; } x.e.deck.push({ uid: 993, id: 'script' }); x.e.hand = [{ uid: 900, id }]; enemyTurn(x.b); if (!x.e.hand.some(c => c.uid === 900)) usadas.add(id);
  }
  // estas só saem na hora certa: matar algo de 1 de vida, ter Ímpeto em campo e ter carta cara na mão
  const sai = (id, o, mao = []) => { const x = setup({ enemy: 'feiticeira', ...o }); x.e.passives = []; B.endTurn(x.b); x.e.mana = 2; x.e.hand = [{ uid: 900, id }, ...mao]; enemyTurn(x.b); if (!x.e.hand.some(c => c.uid === 900)) usadas.add(id); };
  sai('script', { mine: ['substituto'] }); sai('bumerangue', { mine: ['substituto'] }); sai('acertou', { mine: ['substituto'] }); sai('disco_praia', { mine: ['substituto'] }); sai('bandeirada', { foes: ['coruja'], mine: ['orc'] }); sai('saida_emergencia', { foes: ['caldeirao', 'polvo'] }); sai('cheat', {}, [{ uid: 901, id: 'golem_rascunho' }]);
  const mao = [901, 902].map(uid => ({ uid, id: 'coruja' })), cheio = { mine: ['orc', 'orc', 'caldeirao'], foes: ['urso_flechas'] };
  for (const id of ['story_apagado', 'pega', 'hora_racao', 'mensagem_repetida', 'dar_um_tempo', 'dossie', 'mais_uma_vez']) { const x = setup({ enemy: 'feiticeira', ...cheio }); x.e.passives = []; x.f[0].hp = 1; for (const s of [x.p, x.e]) s.discard = Array.from({ length: 8 }, (_, i) => ({ uid: 950 + i + (s === x.p ? 20 : 0), id: 'coruja' })); B.endTurn(x.b); x.e.mana = 7; x.e.hand = [{ uid: 900, id }, ...mao, { uid: 903, id: 'contatinho' }]; enemyTurn(x.b); if (!x.e.hand.some(c => c.uid === 900)) usadas.add(id); }
  assert.deepEqual(FEITICOS.filter(id => !usadas.has(id)), []);
});
