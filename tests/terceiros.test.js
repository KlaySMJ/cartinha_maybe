// Terceiro baralho de cada classe (Fase 6): desbloqueio, Peças, Recuar, Rastrear, especiais e passivas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { eghoul } from '../src/data/cards/eghoul.js';
import { terceiros as deTres } from '../src/data/cards/terceiros.js';
import { CLASSES, PRONTAS } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { ARMA_DEMAIS, FORA_DO_RASTRO } from '../src/data/rastro.js';
import * as B from '../src/engine/battle/index.js';
import { magiasDe } from '../src/engine/battle/effects.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { freelas, makePacks, makePassives, makeSpecials, shopCard } from '../src/engine/run/rewards.js';
import { lutaDe, newRun } from '../src/engine/run/index.js';
import { drawn } from '../src/ui/art/index.js';
import { VOZES } from '../src/ui/invocacoes.js';
import { EFEITOS } from '../src/ui/especiais.js';
import { acoes } from '../tools/jogador.mjs';

const terceiros = { ...deTres, ...Object.fromEntries(Object.entries(eghoul).filter(([, c]) => c.terceiro)) };
function setup(cls, { hand = [], mine = [], foes = [], passives = [], weapon, enemy = 'slime', seed = 7 } = {}) {
  const b = B.createBattle({ cls, deck: Array(20).fill('cavaleiro'), enemyId: enemy, passives, seed, novas: true, terceiras: true });
  b.sides.enemy.passives = []; B.mulligan(b, []);
  const put = (s, id, slot) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy; p.mana = p.maxMana = 20; p.hand = hand.map(id => ({ uid: b.nextUid++, id })); e.hand = [];
  const m = mine.map((id, i) => put('player', id, i)), f = foes.map((id, i) => put('enemy', id, i));
  if (weapon) p.weapon = { uid: b.nextUid++, id: weapon, atk: CARDS[weapon].atk, dur: CARDS[weapon].dur, kw: [], attacks: 1 };
  const volta = () => { e.hand = []; e.deck = Array.from({ length: 5 }, () => ({ uid: b.nextUid++, id: 'orc' })); B.endTurn(b); e.hand = []; B.endTurn(b); };
  const usa = (id, targets = [], op = {}) => B.playCard(b, 'player', p.hand.find(c => c.id === id).uid, { targets, ...op });
  return { b, p, e, m, f, volta, usa, mao: () => p.hand.map(c => c.id), acha: id => p.board.find(c => c.id === id), escolhe: () => { const c = b.escolha.cartas[0]; B.choose(b, c.uid); return c.id; } };
}
const conta = (l, id) => l.filter(x => x === id).length;

test('terceiro baralho: 10 cartas só dele, 6 recompensas, 2 especiais e 2 passivas por classe, com desenho, voz e efeito', () => {
  for (const [cls, C] of PRONTAS.map(k => [k, CLASSES[k]])) {
    const T = C.terceiro, l = Object.entries(terceiros); assert.equal(T.deck.length, 10); assert.ok(T.deck.every(id => CARDS[id].inicial === cls && CARDS[id].terceiro && CARDS[id].arch === T.arch && !C.deck.includes(id) && !C.novo.deck.includes(id)));
    assert.equal(l.filter(([, c]) => c.arch === T.arch && !c.inicial).length, 6); assert.equal(l.filter(([, c]) => c.special === cls).length, 2);
    assert.equal(Object.values(PASSIVES).filter(p => p.cls === cls && p.terceiro).length, 2); assert.equal(T.tipoNovo in C.archetypes || T.tipoNovo === null, true);
    assert.deepEqual(newRun(1, cls, { baralho: 'terceiro' }).deck, T.deck); assert.equal(newRun(1, cls, { baralho: 'terceiro' }).terceiras, true);
  }
  for (const [id, c] of Object.entries(terceiros)) { assert.equal(CARDS[id], c, 'id repetido em outro arquivo: ' + id); assert.ok(drawn().includes(id), id); if (c.type === 'criatura') assert.ok(VOZES[id], id); if (c.special) assert.ok(EFEITOS[id], id); }
  for (const id of [...FORA_DO_RASTRO, ...ARMA_DEMAIS]) assert.equal(CARDS[id]?.type, 'criatura', id);
});

test('trancado: nada do terceiro baralho sai em pacote, loja, especiais, passivas ou sorteio; liberado, sai tudo', () => {
  for (const [cls, C] of PRONTAS.map(k => [k, CLASSES[k]])) {
    const cartas = new Set(), esp = new Set(), pas = new Set();
    for (let s = 1; s < 500; s++) {
      const presa = newRun(s, cls, { novas: true }), solta = newRun(s, cls, { novas: true, terceiras: true });
      for (const k of makePacks(presa)) { assert.notEqual(k.arch, C.terceiro.tipoNovo); assert.ok(k.cards.every(id => !CARDS[id].terceiro)); } assert.ok(!CARDS[shopCard(presa)].terceiro);
      assert.ok(makeSpecials(presa).every(id => !CARDS[id].terceiro)); assert.ok(makePassives(presa).every(id => !PASSIVES[id].terceiro));
      for (const r of [presa, solta]) for (const f of freelas(r)) assert.ok(f.pool.every(id => !CARDS[id].terceiro));
      makePacks(solta).forEach(k => k.cards.forEach(id => CARDS[id].terceiro && cartas.add(id))); makeSpecials(solta).forEach(id => CARDS[id].terceiro && esp.add(id)); makePassives(solta).forEach(id => PASSIVES[id].terceiro && pas.add(id));
    }
    assert.deepEqual([...cartas].sort(), Object.keys(terceiros).filter(id => terceiros[id].arch === C.terceiro.arch && !terceiros[id].token).sort()); assert.equal(esp.size, 2); assert.equal(pas.size, 2);
    assert.ok(magiasDe({ cls, novas: true }, cls).every(id => !CARDS[id].terceiro)); assert.ok(magiasDe({ cls, novas: true, terceiras: true }, cls).some(id => CARDS[id].terceiro));
  }
  assert.equal(lutaDe(newRun(1, 'hacker', { terceiras: true })).terceiras, true);
});

test('Peças: contam só as que você equipa, e o Robô de Corda entra com todas', () => {
  const x = setup('hacker', { hand: ['caixa_ferramentas', 'peca', 'peca', 'robo_corda', 'curto_circuito'], mine: ['rc001', 'mecatraje'], foes: ['trollpai'] }), v = x.f[0].hp = x.f[0].maxHp = 40;
  x.usa('caixa_ferramentas'); assert.equal(conta(x.mao(), 'peca'), 3); assert.ok(x.mao().includes('cavaleiro'));
  x.usa('peca', [x.m[0].uid]); assert.equal(x.f[0].hp, v - 2); assert.deepEqual([B.getAtk(x.b, x.m[0]), x.m[1].atk, x.p.pecas], [3, 4, 1]); // R.C. 001 causa 1 e o Overclock, 1; o MecaTraje ganha +1/+1
  x.usa('peca', [x.m[0].uid]); x.usa('robo_corda'); const r = x.acha('robo_corda'); assert.deepEqual([B.getAtk(x.b, r), r.hp, r.equips.length, x.p.pecas], [4, 8, 2, 2]);
  x.usa('curto_circuito', [x.f[0].uid]); assert.equal(x.f[0].hp, v - 3 - 6 - 1); // 2 + 4 equipamentos; é a quarta magia, e o Overclock ativa de novo
});

test('Peças geradas: Robozinho, Bateria, Ímã, Impressora 3D e Antena Espiã', () => {
  let x = setup('hacker', { hand: ['bateria', 'impressora3d'], mine: ['robozinho', 'ima'], foes: ['orc'] });
  x.usa('bateria', [x.m[0].uid]); x.usa('impressora3d'); x.volta(); assert.equal(conta(x.mao(), 'peca'), 2);
  x.p.board.find(c => c.id === 'robozinho').hp = 1; x.f[0].atk = 9; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(conta(x.mao(), 'peca'), 4); // Ao morrer e Ímã
  x = setup('hacker', { hand: ['drone_espiao'] }); x.usa('drone_espiao'); assert.deepEqual([x.p.weapon.id, x.p.weapon.atk, x.p.weapon.dur], ['antena_espia', 1, 3]); B.heroAttack(x.b, 'hero:enemy'); assert.equal(conta(x.mao(), 'peca'), 1);
});

test('Juntar as Sucatas soma ataque, vida e equipamentos, e pede duas criaturas diferentes', () => {
  const x = setup('hacker', { hand: ['peca', 'juntar_sucatas'], mine: ['cavaleiro', 'orc'] }); x.usa('peca', [x.m[0].uid]);
  const [a, c] = x.m, at = a.atk + c.atk, vi = a.hp + c.hp; assert.throws(() => x.usa('juntar_sucatas', [a.uid, a.uid]));
  x.usa('juntar_sucatas', [a.uid, c.uid]); assert.equal(x.p.board.length, 1); assert.deepEqual([c.atk, c.hp, c.equips.length], [at, vi, 1]);
  const y = setup('hacker', { hand: ['juntar_sucatas'], mine: ['orc'] }); assert.ok(B.whyNotPlay(y.b, 'player', y.p.hand[0].uid));
});

test('Hacker: J.I.A.D., Caminhão de Brinquedo e as duas passivas', () => {
  const x = setup('hacker', { hand: ['jiad'], mine: ['caminhao_brinquedo', 'orc'] }); x.usa('jiad'); assert.deepEqual(x.p.board.map(c => c.equips.length), [2, 2]); assert.equal(x.p.pecas, 4);
  const hp = x.e.hp; B.attack(x.b, x.m[0].uid, 'hero:enemy'); assert.equal(x.e.hp, hp - 6 - 2);
  const y = setup('hacker', { passives: ['peca_sobrando'] }); const z = B.createBattle({ cls: 'hacker', deck: Array(20).fill('cavaleiro'), enemyId: 'slime', passives: ['peca_sobrando'], seed: 3 }); B.mulligan(z, []); assert.ok(y && z.sides.player.hand.some(c => c.id === 'peca'));
  const g = setup('hacker', { hand: ['caixa_ferramentas', 'caixa_ferramentas', 'caixa_ferramentas'], passives: ['garantia_fabrica'] }); for (let i = 0; i < 3; i++) g.usa('caixa_ferramentas'); assert.equal(conta(g.mao(), 'peca'), 4);
});

test('Recuar: de graça, uma vez por turno, custa 1 a menos e volta limpa', () => {
  const x = setup('shinobi', { hand: ['ninja_meio', 'shadow'], mine: ['mestra_disfarces'], foes: ['trollpai'], weapon: 'nunchaku' }), v = x.f[0].hp;
  x.usa('ninja_meio'); assert.equal(x.f[0].hp, v - 1); const n = x.acha('ninja_meio'), mana = x.p.mana; n.atk += 3; n.hp = 1;
  assert.throws(() => B.retreat(x.b, x.m[0].uid)); assert.ok(acoes(x.b).some(a => a.t === 'recuar' && a.uid === n.uid));
  B.act(x.b, { t: 'recuar', uid: n.uid }); assert.equal(x.p.mana, mana); assert.equal(x.p.weapon.atk, 2); assert.ok(x.mao().includes('cavaleiro'), 'a Mestra compra 1 carta');
  const c = x.p.hand.find(q => q.id === 'ninja_meio'); assert.equal(B.getCost(x.b, 'player', c), 0); x.usa('ninja_meio'); assert.equal(x.f[0].hp, v - 2); assert.deepEqual([x.acha('ninja_meio').atk, x.acha('ninja_meio').hp], [2, 2]);
  assert.equal(B.canRetreat(x.b, x.acha('ninja_meio')), false); assert.throws(() => B.retreat(x.b, x.acha('ninja_meio').uid)); x.volta(); assert.equal(B.canRetreat(x.b, x.acha('ninja_meio')), true);
});

test('Shinobi: Mestre Ji zera o ataque até o próximo turno, Chefe do Clã repete e Golpe pelas Costas soma quem entrou', () => {
  let x = setup('shinobi', { hand: ['mestre_ji'], foes: ['trollpai'] }); x.usa('mestre_ji', [x.f[0].uid]); assert.equal(B.getAtk(x.b, x.f[0]), 0); B.endTurn(x.b); assert.equal(B.getAtk(x.b, x.f[0]), 0); B.endTurn(x.b); assert.equal(B.getAtk(x.b, x.f[0]), CARDS.trollpai.atk);
  x = setup('shinobi', { hand: ['chefe_cla'], mine: ['batedora_carteiras', 'chefe_cla'], weapon: 'nunchaku' }); x.usa('chefe_cla'); assert.equal(x.p.weapon.atk, 2);
  x = setup('shinobi', { hand: ['shadow', 'dupla_assalto', 'golpe_costas'], foes: ['trollpai'] }); x.f[0].hp = x.f[0].maxHp = 30; const total = () => x.f[0].hp + x.e.hp, antes = total(); x.usa('shadow'); x.usa('dupla_assalto'); assert.equal(total(), antes - 3); const v = x.f[0].hp; x.usa('golpe_costas', [x.f[0].uid]); assert.equal(x.f[0].hp, v - 7);
});

test('Shinobi: Saída de Emergência, Crime Perfeito, Porta dos Fundos, Adaga, Lista e Mestre Woo', () => {
  let x = setup('shinobi', { hand: ['saida_emergencia'], mine: ['shadow'] }); x.usa('saida_emergencia', [x.m[0].uid]); const c = x.p.hand.find(q => q.id === 'shadow'); assert.equal(B.getCost(x.b, 'player', c), 1); x.volta(); assert.equal(B.getCost(x.b, 'player', x.p.hand.find(q => q.id === 'shadow')), 3);
  x = setup('shinobi', { hand: ['crime_perfeito'], mine: ['shadow', 'orc'] }); x.usa('crime_perfeito'); assert.equal(x.p.board.length, 0); assert.ok(x.p.hand.every(q => B.getCost(x.b, 'player', q) === 0));
  x = setup('shinobi', { hand: ['porta_fundos', 'adaga_cerimonial', 'shadow', 'batedora_carteiras', 'lista_suspeitos'] }); x.usa('porta_fundos'); x.usa('adaga_cerimonial'); assert.equal(B.getCost(x.b, 'player', x.p.hand.find(q => q.id === 'shadow')), 1); x.usa('shadow'); assert.equal(B.getCost(x.b, 'player', x.p.hand.find(q => q.id === 'batedora_carteiras')), 2); assert.equal(B.getWeaponAtk(x.b, 'player'), 4);
  const hp = x.e.hp; x.usa('lista_suspeitos', ['hero:enemy']); assert.equal(x.e.hp, hp - x.p.hand.length); x.volta(); assert.equal(B.getWeaponAtk(x.b, 'player'), 2);
  x = setup('shinobi', { hand: ['mestre_woo'], foes: ['trollpai'], weapon: 'nunchaku' }); const a = x.f[0].atk, n = Math.min(3, a); x.usa('mestre_woo', [x.f[0].uid]); assert.deepEqual([x.f[0].atk, x.p.weapon.atk], [a - n, 1 + n]);
  x = setup('shinobi', { hand: ['especialista_cofres'] }); x.p.hp -= 9; const h = x.p.hp; x.usa('especialista_cofres'); assert.deepEqual([x.p.hp, x.p.hand.length], [h + 3, 2]);
});

test('Shinobi: Cortina de Saída a cada 2 turnos e Plano B uma vez por luta', () => {
  const x = setup('shinobi', { mine: ['shadow'], foes: ['orc'], passives: ['cortina_saida', 'plano_b'] }); const s0 = x.p.smoke; B.retreat(x.b, x.m[0].uid); assert.equal(x.p.smoke, s0 + 1);
  x.p.board.push({ ...x.m[0], uid: x.b.nextUid++, hp: 1, equips: [], doomed: false }); x.f[0].atk = 5; B.attack(x.b, x.p.board[0].uid, x.f[0].uid); assert.equal(conta(x.mao(), 'shadow'), 2);
});

test('Rastrear: 3 opções diferentes, uma do chefe, escolha obrigatória e cópia na mão', () => {
  for (let seed = 1; seed < 80; seed++) {
    const x = setup('cacador', { hand: ['binoculo', 'mochileiro'], seed, enemy: 'goblins' }), deck = x.e.deck.length; x.usa('binoculo'); const e = x.b.escolha;
    assert.equal(new Set(e.cartas.map(c => c.id)).size, 3); assert.ok(e.cartas.every(c => CARDS[c.id].type === 'criatura' && CARDS[c.id].cost <= 2 && !FORA_DO_RASTRO.has(c.id) && !ARMA_DEMAIS.has(c.id))); assert.ok(e.cartas.some(c => ENEMIES.goblins.deck[c.id]));
    assert.throws(() => B.choose(x.b)); assert.throws(() => x.usa('mochileiro')); const id = x.escolhe(); assert.ok(x.p.hand.some(c => c.id === id && c.rast)); assert.equal(x.b.escolha, null); assert.equal(x.e.deck.length, deck, 'não rouba do chefe');
  }
  const x = setup('cacador', { hand: ['binoculo'], passives: ['faro_fino'] }); x.usa('binoculo'); assert.equal(x.b.escolha.cartas.length, 4);
});

test('Rastreadas: Mochileiro, Fotógrafa, Lanche, Jipe, Gorila, Carteirinha e Já Vi Esse Cachorro', () => {
  const x = setup('cacador', { hand: ['lanche_trilha', 'jipe', 'gorila', 'ja_vi'], mine: ['mochileiro', 'fotografa'], passives: ['carteirinha'] }), rast = id => { const c = { uid: x.b.nextUid++, id, rast: true }; x.p.hand.push(c); return c; }, ja = x.p.hand.find(c => c.id === 'ja_vi').uid;
  assert.ok(B.whyNotPlay(x.b, 'player', ja)); x.usa('lanche_trilha'); const c = rast('skatista'), base = CARDS.skatista.cost; assert.equal(B.getCost(x.b, 'player', c), Math.max(0, base - 2));
  const n = x.p.hand.length; x.usa('skatista'); const o = x.acha('skatista'); assert.deepEqual([o.atk, o.hp], [CARDS.skatista.atk + 1, CARDS.skatista.hp + 2]); assert.equal(x.m[0].atk, 2); assert.equal(x.p.hand.length, n); // jogou 1, comprou 1
  assert.equal(B.getCost(x.b, 'player', x.p.hand.find(q => q.id === 'gorila')), 4); assert.equal(B.getCost(x.b, 'player', rast('skatista')), base);
  x.p.board = x.p.board.filter(q => q !== o); x.usa('ja_vi'); const copia = x.acha('skatista'); assert.deepEqual([copia.atk, copia.hp], [CARDS.skatista.atk, CARDS.skatista.hp]);
  x.p.board = [x.m[0]]; x.usa('jipe'); assert.equal(B.getCost(x.b, 'player', x.p.hand.find(q => q.id === 'skatista')), base - 1);
});

test('Rastrear em fila e em campo: Zoológico, Parque, Dardo, Safári de Férias, Papagaio, Empregado e Caçadora de Lendas', () => {
  let x = setup('cacador', { hand: ['zoologico'] }); x.usa('zoologico'); assert.equal(x.b.fila.length, 1); x.escolhe(); assert.ok(x.b.escolha); x.escolhe(); assert.equal(x.b.escolha, null); assert.equal(x.p.hand.filter(c => c.rast).length, 2);
  x = setup('cacador', { hand: ['parque'], mine: ['orc'] }); x.usa('parque'); x.escolhe(); x.escolhe(); assert.equal(x.p.board.length, 3); assert.equal(x.p.hand.length, 0);
  x = setup('cacador', { hand: ['dardo_tranquilizante', 'dardo_tranquilizante'], foes: ['trollpai', 'substituto'] }); x.usa('dardo_tranquilizante', [x.f[0].uid]); assert.equal(x.b.escolha, null); x.usa('dardo_tranquilizante', [x.f[1].uid]); assert.ok(x.b.escolha);
  x = setup('cacador', { hand: ['safari_ferias'] }); x.usa('safari_ferias'); x.volta(); assert.ok(x.b.escolha.cartas.every(c => CARDS[c.id].cost <= 3)); x.escolhe(); assert.equal(x.p.hand.find(c => c.rast).menos, 1);
  x = setup('cacador', { hand: ['papagaio_tradutor'] }); x.usa('papagaio_tradutor'); assert.ok(x.b.escolha.cartas.every(c => CARDS[c.id].onEnter));
  x = setup('cacador', { hand: ['empregado'] }); x.usa('empregado'); assert.equal(x.b.escolha, null); assert.ok(x.p.hand[0].rast);
  x = setup('cacador', { hand: ['cacadora_lendas'] }); x.usa('cacadora_lendas'); assert.ok(x.b.escolha.cartas.every(c => CARDS[c.id].cost >= 5)); const id = x.escolhe(); assert.equal(B.getCost(x.b, 'player', x.p.hand[0]), Math.max(0, CARDS[id].cost - 3));
});

test('encerrar o turno com rastreio pendente não trava, e a luta salva no meio dele continua', () => {
  const x = setup('cacador', { hand: ['zoologico'] }); x.usa('zoologico'); const { events, ...luta } = x.b, copia = { ...JSON.parse(JSON.stringify(luta)), events: [] }; assert.deepEqual(JSON.parse(JSON.stringify(luta)), luta, 'a luta precisa ser só dados');
  B.choose(copia, copia.escolha.cartas[0].uid); B.choose(copia, copia.escolha.cartas[0].uid); assert.equal(copia.escolha, null);
  try { B.endTurn(x.b); assert.equal(x.b.escolha, null); assert.equal(x.b.fila.length, 0); } catch (e) { assert.ok(x.b.escolha, e.message); }
});

test('lutas inteiras sorteadas com os três baralhos, sem erro e com a luta sempre salvável', () => {
  for (const cls of PRONTAS) for (let seed = 1; seed < 13; seed++) {
    const extra = Object.keys(terceiros).filter(id => !terceiros[id].token && (terceiros[id].special === cls || (terceiros[id].arch === CLASSES[cls].terceiro.arch && !terceiros[id].inicial)));
    const b = B.createBattle({ cls, deck: [...CLASSES[cls].terceiro.deck, ...extra], enemyId: Object.keys(ENEMIES)[seed * 2 % Object.keys(ENEMIES).length], passives: Object.keys(PASSIVES).filter(id => PASSIVES[id].cls === cls && PASSIVES[id].terceiro), seed, novas: true, terceiras: true }); B.mulligan(b, []);
    let r = seed; const sorte = n => (r = r * 48271 % 2147483647) % n;
    for (let i = 0; i < 400 && !b.winner; i++) { b.events = []; if (b.active === 'enemy') enemyTurn(b); else { const l = acoes(b); if (l.length && sorte(9)) B.act(b, l[sorte(l.length)]); else if (!b.escolha) B.endTurn(b); } const { events, ...luta } = b; assert.deepEqual(JSON.parse(JSON.stringify(luta)), luta); }
  }
});
