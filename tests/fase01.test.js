// Regressões das fases 0 e 1 do PRD: erros claros, validação dos dados, salvamento, equipamentos somados, Poção com alvo e origem das cartas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { enemyAction } from '../src/engine/ai/index.js';
import * as B from '../src/engine/battle/index.js';
import { ctx } from '../src/engine/battle/effects.js';
import { resolveDeaths } from '../src/engine/battle/deaths.js';
import { juntaFicha } from '../src/engine/conquistas.js';
import { lutaDe, newRun } from '../src/engine/run/index.js';
import { valida, validaDados } from '../tools/validar.mjs';

const guardado = {}; globalThis.localStorage = { getItem: k => guardado[k] ?? null, setItem: (k, v) => { guardado[k] = String(v); }, removeItem: k => { delete guardado[k]; } };
const { carregaFicha, carregaLuta, loadRun, salvaLuta, saveRun } = await import('../src/ui/lib/storage.js');

function setup({ hand = [], mine = [], foes = [], enemy = 'troll', passives = [], cls = 'cacador', record = false } = {}) {
  const b = B.createBattle({ cls, deck: Array(20).fill('cavaleiro'), enemyId: enemy, passives, seed: 7, record }); B.mulligan(b, []);
  const p = b.sides.player, e = b.sides.enemy; p.mana = p.maxMana = 7;
  const put = (s, id) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot: b.sides[s].board.length, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  p.hand = hand.map(id => ({ uid: b.nextUid++, id }));
  const m = mine.map(id => put('player', id)), f = foes.map(id => put('enemy', id));
  return { b, p, e, m, f, joga: (id, ...targets) => { const uid = b.nextUid++; p.hand.push({ uid, id }); p.mana = 7; if (b.events) b.events = []; B.playCard(b, 'player', uid, { targets }); return uid; }, dele: (id, ...targets) => { const uid = b.nextUid++; e.hand.push({ uid, id }); e.mana = 7; const a = b.active; b.active = 'enemy'; B.playCard(b, 'enemy', uid, { targets }); b.active = a; } };
}
const numeros = (b, c) => [B.getAtk(b, c), c.hp, c.maxHp];

// ---------- Fase 0 ----------
test('Os dados do jogo passam na validação', async () => { assert.deepEqual(await valida(), []); });
test('A validação aponta a entidade e o id errado', () => {
  const tem = (dados, re) => assert.ok(validaDados(dados).erros.some(e => re.test(e)), String(re));
  const cartas = { ...CARDS, torta: { ...CARDS.cavaleiro, hp: undefined, kw: ['Voar'], target: ['vizinho'], onEnter: g => { g.summon('ninguem'); g.dancar(); } } };
  tem({ cartas }, /Carta "torta": "hp" inválido/); tem({ cartas }, /Carta "torta": a palavra-chave "Voar"/); tem({ cartas }, /Carta "torta": o alvo "vizinho"/);
  tem({ cartas }, /Carta "torta": a carta "ninguem" não existe/); tem({ cartas }, /Carta "torta": usa o efeito "g.dancar"/); tem({ cartas }, /Carta "torta": criatura sem desenho/);
  tem({ inimigos: { ...ENEMIES, rodolf: { ...ENEMIES.rodolf, passives: ['meu', 'sumiu'], deck: { armeiro: 4 } } } }, /Inimigo "rodolf": a passiva "sumiu" não existe/);
  tem({ inimigos: { ...ENEMIES, rodolf: { ...ENEMIES.rodolf, deck: { armeiro: 4 } } } }, /4 cópias de "armeiro"/);
  tem({ classes: { ...CLASSES, hacker: { ...CLASSES.hacker, passive: 'nada' } } }, /Classe "hacker": a passiva "nada"/);
});
test('Luta com id que não existe diz o que está errado e onde', () => {
  assert.throws(() => B.createBattle({ deck: ['cavaleiro', 'carta_fantasma'], enemyId: 'slime' }), /carta_fantasma/);
  assert.throws(() => B.createBattle({ deck: ['cavaleiro'], enemyId: 'chefe_fantasma' }), /chefe_fantasma/);
  assert.throws(() => B.createBattle({ deck: ['cavaleiro'], enemyId: 'slime', passives: ['passiva_fantasma'] }), /passiva_fantasma/);
});
test('Matar em combate ativa o efeito uma vez só', () => {
  const x = setup({ enemy: 'rodolf', mine: ['filhote'], foes: ['carrasco'] }); x.e.hp = 20; let n = 0; const antes = CARDS.carrasco.onKill;
  CARDS.carrasco.onKill = g => { n++; antes(g); };
  try { x.b.active = 'enemy'; B.attack(x.b, x.f[0].uid, x.m[0].uid); } finally { CARDS.carrasco.onKill = antes; }
  assert.equal(n, 1); assert.equal(x.e.hp, 22);
});
test('Run com cartas e passivas que saíram do jogo continua, sem elas', () => {
  const run = newRun(9, 'cacador'); run.deck.push('carta_antiga'); run.passives = ['passiva_antiga', 'colete']; run.round = 2; run.stage = 'pacote'; run.offer = [{ arch: 'ligeiros', cards: ['carta_antiga'] }]; run.moedas = 4;
  saveRun(run); const r = loadRun();
  assert.equal(r.deck.length, 10); assert.deepEqual(r.passives, ['colete']); assert.equal(r.moedas, 4); assert.equal(r.round, 2);
  assert.ok(r.offer.length === 3 && r.offer.every(p => p.cards.every(id => CARDS[id]))); B.createBattle(lutaDe(r));
});
test('Salvamento quebrado não trava o jogo e deixa uma cópia', () => {
  guardado['guild-for-hire.run'] = '{"v":1,"deck":['; assert.equal(loadRun(), null); assert.equal(guardado['guild-for-hire.run.copia'], '{"v":1,"deck":[');
  guardado['guild-for-hire.conquistas'] = '{"v":1,'; assert.equal(carregaFicha(), null); assert.equal(guardado['guild-for-hire.conquistas.copia'], '{"v":1,');
  guardado['guild-for-hire.conquistas'] = JSON.stringify({ v: 1, feitas: { primeira: 1 }, cartas: 'x' }); const f = juntaFicha(carregaFicha());
  assert.deepEqual(f.feitas, { primeira: 1 }); assert.deepEqual(f.cartas, []); assert.deepEqual(f.historico, []);
  const run = newRun(9, 'cacador'); run.stage = 'vitoria'; saveRun(run); delete guardado['guild-for-hire.run.copia']; assert.equal(loadRun(), null); assert.equal(guardado['guild-for-hire.run.copia'], undefined, 'run encerrada não é defeito');
});

// ---------- Fase 1 ----------
test('Equipamentos: os bônus somam e tirar um não mexe nos outros', () => {
  const x = setup({ mine: ['cavaleiro'] }), c = x.m[0], [a, h] = [c.atk, c.hp];
  x.joga('exclusividade', c.uid); x.joga('capa', c.uid); x.joga('capa', c.uid);
  assert.deepEqual(numeros(x.b, c), [a + 4, h + 6, h + 6]); assert.equal(c.equips.length, 3); assert.ok(B.hasKw(x.b, c, 'Atropelar'));
  const g = ctx(x.b, 'player'); g.bounce(c.uid); assert.equal(x.p.discard.filter(q => ['exclusividade', 'capa'].includes(q.id)).length, 3, 'todos vão para o descarte');
});
test('Maldições diferentes somam, a mesma não acumula e a que fixa o ataque prevalece', () => {
  const x = setup({ mine: ['orc'] }), c = x.m[0], a = c.atk; x.joga('exclusividade', c.uid);
  x.dele('mofo', c.uid); assert.equal(B.getAtk(x.b, c), a); x.dele('mofo', c.uid); assert.equal(B.getAtk(x.b, c), a, 'o segundo Mofo toma o lugar do primeiro'); assert.equal(c.equips.length, 2);
  x.dele('contexto', c.uid); assert.equal(B.getAtk(x.b, c), Math.max(0, a - 2)); x.dele('virousapo', c.uid); assert.equal(B.getAtk(x.b, c), 1); assert.equal(c.equips.length, 4);
});
test('Ao morrer vale para cada equipamento da criatura', () => {
  const x = setup({ mine: ['cavaleiro'] }), c = x.m[0]; x.joga('adicional', c.uid); x.joga('adicional', c.uid); const v = x.e.hp; c.hp = 0; resolveDeaths(x.b); assert.equal(x.e.hp, v - 4);
});
test('Cavaleiro Colecionador ganha com cada equipamento, inclusive repetido', () => {
  const x = setup({ mine: ['colecionador'], passives: ['boasvindas'] }), c = x.m[0]; x.joga('atualizacao', c.uid); assert.deepEqual(numeros(x.b, c).slice(0, 2), [5, 6]); x.joga('atualizacao', c.uid); assert.deepEqual(numeros(x.b, c).slice(0, 2), [7, 9]);
});
test('Poção Genérica: cura 5 do herói ou de uma criatura sua, sem passar do máximo', () => {
  const x = setup({ mine: ['ogro'], foes: ['orc'] }), c = x.m[0]; c.hp = c.maxHp - 2; x.p.hp = 5;
  assert.equal(CARDS.pocao.cost, 1); assert.equal(CARDS.pocao.text, 'Restaure 5 de vida ao seu herói ou a uma criatura aliada.');
  x.joga('pocao', c.uid); assert.equal(c.hp, c.maxHp); assert.equal(x.p.hp, 5); x.joga('pocao', 'hero:player'); assert.equal(x.p.hp, 10);
  assert.throws(() => x.joga('pocao', x.f[0].uid)); assert.throws(() => x.joga('pocao', 'hero:enemy')); assert.throws(() => x.joga('pocao'));
});
test('A IA equipa quem já tem equipamento e não repete a mesma maldição', () => {
  const x = setup({ mine: ['orc'], foes: ['ladrao'], enemy: 'goblins' }), b = x.b; b.active = 'enemy'; x.e.mana = 1; x.e.hand = [{ uid: 900, id: 'faca' }]; x.f[0].attacks = 0; x.f[0].equips = [{ uid: 901, id: 'faca', by: 'enemy' }];
  assert.deepEqual(enemyAction(b), { t: 'play', uid: 900, targets: [x.f[0].uid] });
  x.e.hand = [{ uid: 902, id: 'mofo' }]; x.m[0].equips = [{ uid: 903, id: 'mofo', by: 'enemy' }]; assert.notEqual(enemyAction(b).uid, 902);
});
test('Luta salva quando cada criatura levava um equipamento só é convertida', () => {
  const run = newRun(5, 'cacador'), b = B.createBattle(lutaDe(run)); B.mulligan(b, []);
  const c = { uid: 900, id: 'cavaleiro', owner: 'player', slot: 0, atk: 2, hp: 5, maxHp: 5, tempAtk: 0, kw: [], tempKw: [], equip: { uid: 901, id: 'exclusividade', by: 'player' }, sick: false, attacks: 1 };
  b.sides.player.board = [c, { ...c, uid: 902, slot: 1, equip: null }]; salvaLuta(run, b, {});
  const v = carregaLuta(run).luta.sides.player.board; assert.deepEqual(v.map(q => q.equips.length), [1, 0]); assert.ok(!('equip' in v[0]));
});
test('Início da luta: a mão é distribuída antes do Substituto entrar', () => {
  const b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: 'slime', passives: ['equipe'], seed: 3, record: true }); B.mulligan(b, []);
  const i = b.events.findIndex(e => e.t === 'deal'), j = b.events.findIndex(e => e.t === 'summon'); assert.ok(i >= 0 && j > i);
  assert.equal(b.events[i].snap.sides.player.board.length, 0); assert.equal(b.events[i].snap.sides.player.hand.length, 3); assert.equal(b.events[j].snap.sides.player.board.length, 1); assert.equal(b.events.filter(e => e.t === 'summon').length, 1);
});
test('Cada carta que chega à mão diz de onde veio', () => {
  const de = (x, t = 'draw') => x.b.events.filter(e => e.t === t && e.side === 'player').map(e => e.de);
  let x = setup({ record: true }); x.joga('anao'); assert.deepEqual(de(x), ['gerada']);
  x = setup({ record: true }); x.p.discard = [{ uid: 800, id: 'panela' }]; x.joga('achados'); assert.deepEqual(de(x), ['descarte', 'baralho']);
  x = setup({ record: true, foes: ['filhote'] }); ctx(x.b, 'player').capture(x.f[0].uid); assert.deepEqual(de(x).slice(-1), ['captura']);
  x = setup({ record: true }); x.e.hand = [{ uid: 801, id: 'orc' }]; ctx(x.b, 'player').stealCopy(); assert.deepEqual(de(x).slice(-1), ['copia']);
  x = setup({ record: true, mine: ['orc'] }); ctx(x.b, 'player').bounce(x.m[0].uid); assert.equal(x.b.events.findLast(e => e.t === 'bounce').para, 'mao');
  x = setup({ record: true, foes: ['orc'] }); ctx(x.b, 'player').shuffleIn('orc', 2); const s = x.b.events.at(-1); assert.deepEqual([s.t, s.n, s.de, s.ids], ['shuffle', 2, 'gerada', ['orc', 'orc']]);
  for (const cls of Object.keys(CLASSES)) { const y = setup({ cls, record: true }); for (const ev of y.b.events) if (ev.t === 'draw') assert.ok(ev.de, 'compra sem origem'); }
});
