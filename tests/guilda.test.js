// Sistemas da guilda (27/12): quadro, bolsa, contratos, Freela, poderes alternativos, ficha, Serviço do Dia e Funcionário do Mês.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES, PRONTAS, poderDe } from '../src/data/classes/index.js';
import { CARACTERISTICAS, caracteristicasDe, chance, CLASSES_CONTRATO, NIVEL_MAX, nota, ORDEM, pagaMais } from '../src/data/contratos.js';
import { DEBUG, SHOP_COINS } from '../src/data/config.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import * as B from '../src/engine/battle/index.js';
import { checkEnd } from '../src/engine/battle/deaths.js';
import { newCreature } from '../src/engine/battle/state.js';
import { achou, confere, contaNova, fichaNova, olha, progresso, registra } from '../src/engine/conquistas.js';
import { fechaRun, funcionario, nivelLiberado, perfilDe, resumoDoDia, somaFolha } from '../src/engine/ficha.js';
import { hoje, runDoDia, servicoDoDia } from '../src/engine/run/dia.js';
import { chooseMission, contrato, drawEnemies, enemyOf, leaveShop, loseBattle, lutaDe, newRun, quadroDe, takePack, takePassive, takeSpecial, winBattle } from '../src/engine/run/index.js';
import { freelas, makePacks, makePassives } from '../src/engine/run/rewards.js';
import { makeShop, SHOP, useShop } from '../src/engine/run/shop.js';

const stat = run => ({ enemyId: enemyOf(run), won: true, turns: 8, hp: 10, reason: 'vida' });
function ate(run, round, stage) {
  for (let i = 0; !(run.round === round && run.stage === stage); i++) {
    assert.ok(i < 90, `não chegou a ${stage}${round}`);
    if (run.stage === 'missao') winBattle(run, stat(run)); else if (run.stage === 'quadro') chooseMission(run, 0); else if (run.stage === 'pacote') takePack(run, 0);
    else if (run.stage === 'passiva') takePassive(run, 0); else if (run.stage === 'especial') takeSpecial(run, 0); else leaveShop(run);
  }
  return run;
}
function luta({ cls = 'cacador', enemyId = 'lobo', mao = [], meus = [], deles = [], op = {} } = {}) {
  const b = B.createBattle({ deck: Array(12).fill('cavaleiro'), cls, enemyId, seed: 3, record: true, ...op }), { player: p, enemy: e } = b.sides; B.mulligan(b, []);
  p.hand = mao.map(id => ({ uid: b.nextUid++, id })); p.mana = p.maxMana = 7; p.board = []; e.board = []; e.hand = [];
  for (const [lado, ids] of [['player', meus], ['enemy', deles]]) ids.forEach((id, i) => { const c = newCreature({ uid: b.nextUid++, id }, lado); c.slot = i; c.sick = false; b.sides[lado].board.push(c); });
  return { b, p, e, joga: (i = 0, o) => B.playCard(b, 'player', p.hand[i].uid, o) };
}

test('versão normal: ferramentas de teste desligadas', () => assert.equal(DEBUG, false));

test('Quadro: rodadas 2, 3, 4, 6 e 7, dois chefes diferentes, e sempre um deles, o mais difícil, paga a moeda da rodada', () => {
  for (const cls in CLASSES) for (let s = 1; s < 40; s++) {
    const run = newRun(s, cls); assert.deepEqual(Object.keys(run.quadro).map(Number), [2, 3, 4, 6, 7]);
    for (const r of [2, 3, 4, 6, 7]) {
      ate(run, r, 'quadro'); const q = quadroDe(run), geral = q.map(m => chance(m.id, null)), [x, y] = Math.abs(geral[0] - geral[1]) >= 5 ? geral : q.map(m => chance(m.id, cls)); assert.notEqual(q[0].id, q[1].id);
      assert.equal(q[0].extra + q[1].extra, 1); if (x !== y) assert.deepEqual(q.map(m => m.extra), x < y ? [1, 0] : [0, 1]); assert.equal(q[0].moedas, pagaMais(q[0].id) + q[0].extra);
      const antes = run.moedas, i = s % 2; chooseMission(run, i); assert.equal(enemyOf(run), q[i].id); assert.equal(contrato(run).moedas, q[i].moedas);
      winBattle(run, stat(run)); assert.equal(run.moedas, antes + q[i].moedas);
    }
  }
});

test('Toda rodada paga pelo menos 1 moeda a qualquer classe; a última, nenhuma', () => {
  for (const cls in CLASSES) for (let s = 1; s < 20; s++) {
    const run = newRun(s, cls);
    for (let r = 1; r <= 9; r++) { ate(run, r, run.quadro[r] ? 'quadro' : 'missao'); if (run.quadro[r]) chooseMission(run, quadroDe(run).findIndex(m => m.extra)); assert.ok(contrato(run).moedas >= 1, `${cls} ${r}`); }
    ate(run, 10, 'missao'); assert.equal(contrato(run).moedas, 0);
  }
});

test('Bolsa: o que sobra de uma loja vale na próxima, e a run antiga continua de onde parou', () => {
  const run = ate(newRun(7, 'hacker'), 3, 'loja'), tinha = run.moedas; assert.ok(tinha >= SHOP_COINS[3]); leaveShop(run); assert.equal(run.moedas, tinha);
  ate(run, 5, 'loja'); assert.ok(run.moedas >= tinha + SHOP_COINS[5]);
  const antes = run.moedas; run.offer.options[0] = 'escuro'; run.offer.used = []; useShop(run, 'escuro'); assert.equal(run.moedas, antes - SHOP.escuro.cost);
  const velha = newRun(3); for (const k of ['moedas', 'quadro', 'extra', 'caracteristicas', 'descobertas', 'folha', 'nivel']) delete velha[k];
  drawEnemies(velha); winBattle(velha, stat(velha)); takePack(velha, 0); takePassive(velha, 0); assert.equal(velha.stage, 'missao'); assert.equal(velha.moedas, velha.stats[0].moedas);
});

test('A letra da missão é a classe do contrato da run, em todo chefe, e o pagamento pela dificuldade é igual para todas as classes', () => {
  for (const cls in CLASSES) CLASSES_CONTRATO.forEach((letra, nivel) => {
    const run = newRun(5, cls, { nivel });
    for (const id in ENEMIES) { run.round = ENEMIES[id].round; const k = contrato(run, id, 0); assert.equal(k.nota, letra, id); assert.equal(k.moedas, run.round === 10 ? 0 : pagaMais(id, run.caracteristicas)); }
  });
  const run = newRun(5, 'cacador', { nivel: 3 }); assert.ok(quadroDe(Object.assign(run, { round: 2 })).every(m => m.nota === 'C')); winBattle(run, stat(run)); assert.equal(run.stats[0].nota, 'C');
});

test('Notas: dez características, uma por classe, e a dificuldade nunca cai quando a classe sobe', () => {
  assert.equal(CLASSES_CONTRATO.join(), 'F,E,D,C,B,A,A+,S,S+,SS,SSS'); assert.equal(NIVEL_MAX, 10); assert.equal(caracteristicasDe(0).length, 0);
  for (const id in ENEMIES) for (const cls in CLASSES) {
    let antes = 101, posto = 0;
    for (let n = 0; n <= NIVEL_MAX; n++) { const c = chance(id, cls, caracteristicasDe(n)), i = CLASSES_CONTRATO.indexOf(nota(id, cls, caracteristicasDe(n))); assert.ok(c <= antes && i >= posto, `${id} ${cls} ${n}`); antes = c; posto = i; }
  }
  for (const id in ENEMIES) { let antes = 0; for (let n = 0; n <= NIVEL_MAX; n++) { const m = pagaMais(id, caracteristicasDe(n)); assert.ok(m >= antes, `${id} ${n}`); antes = m; } }
});

test('Características: cada uma muda o que diz', () => {
  const cria = (enemyId, k) => B.createBattle({ deck: Array(12).fill('cavaleiro'), enemyId, seed: 5, caracteristicas: k ? [k] : [] });
  assert.equal(cria('lobo', 'vida').sides.enemy.hp, ENEMIES.lobo.hp + 3); assert.equal(B.vidaDoChefe('lobo', ['vida']), 15);
  assert.equal(cria('lobo', 'carta').sides.enemy.hand.length, 4); assert.equal(cria('lobo').sides.enemy.hand.length, 3);
  assert.equal(cria('lobo', 'fragil').sides.player.maxHp, 15);
  assert.equal(B.createBattle({ deck: Array(12).fill('cavaleiro'), enemyId: 'lince', caracteristicas: ['mao', 'final'] }).sides.player.hand.length, 3); // nenhuma das duas tira carta
  for (let seed = 1; seed < 30; seed++) { // Papelada: dois Formulários, nunca na mão inicial, e jogar um só gasta a mana
    const b = B.createBattle({ deck: Array(12).fill('cavaleiro'), enemyId: 'lobo', seed, caracteristicas: ['fas'] }); B.mulligan(b, b.sides.player.hand.map(c => c.uid)); const p = b.sides.player;
    assert.ok(p.hand.every(c => c.id !== 'formulario')); assert.equal(p.deck.filter(c => c.id === 'formulario').length, 2); assert.equal(p.deck.length, 11); assert.ok(b.sides.enemy.deck.every(c => c.id !== 'formulario'));
    p.hand.push(p.deck.splice(p.deck.findIndex(c => c.id === 'formulario'), 1)[0]); p.mana = 1; B.playCard(b, 'player', p.hand.at(-1).uid); assert.equal(p.mana, 0); assert.equal(p.discard.at(-1).id, 'formulario');
  }
  for (const id of Object.keys(ENEMIES)) for (const k of ['plantao', null]) { // Chefe Enfurecido: uma vez, ao chegar à metade
    const b = cria(id, k); B.mulligan(b, []); const e = b.sides.enemy, meio = Math.floor(e.maxHp / 2), n = e.hand.length, m = e.maxMana;
    e.hp = meio + 1; checkEnd(b); assert.equal(e.hand.length, n); e.hp = meio; checkEnd(b); checkEnd(b); assert.deepEqual([e.hand.length, e.maxMana], k ? [n + 2, m + 1] : [n, m], id);
  }
  { const b = cria('lobo', 'plantao'); B.mulligan(b, []); const e = b.sides.enemy; e.maxMana = 7; e.hp = 1; checkEnd(b); assert.equal(e.maxMana, 7); }
  for (const [nivel, dif] of [[3, 0], [4, 1]]) { const run = ate(newRun(7, 'hacker', { nivel }), 3, 'pacote'), tinha = run.moedas; ate(run, 3, 'loja'); assert.equal(run.moedas - tinha, SHOP_COINS[3] - dif); }
  for (const [nivel, n] of [[7, 3], [8, 2]]) for (let s = 1; s < 20; s++) { const run = ate(newRun(s, 'cacador', { nivel }), 5, 'passiva'); assert.equal(run.offer.length, n); assert.ok(run.offer.some(id => PASSIVES[id].boss)); }
  for (let s = 1; s < 60; s++) {
    assert.equal(makePacks(newRun(s, 'hacker', { nivel: 2 })).filter(p => p.fechado).length, 1); assert.ok(makePacks(newRun(s, 'hacker', { nivel: 1 })).every(p => !p.fechado));
    const loja = newRun(s, 'hacker', { nivel: 4 }); Object.assign(loja, { round: 5, moedas: 4, passives: ['colete'] }); assert.equal(makeShop(loja).options.length, 2);
    const p = newRun(s, 'hacker', { nivel: 8 }); assert.equal(makePassives(p).length, 2); p.passives = ['colete']; assert.equal(makePassives(p).length, 3);
  }
  assert.equal(ORDEM.length, 10); assert.ok(Object.values(CARACTERISTICAS).every(c => c.nome && c.texto && (typeof c.peso === 'function' ? c.peso(1) > 0 && c.peso(9) > 0 : c.peso > 0)));
});

test('Freela: só do pagamento da rodada 6 em diante, um pacote, de outra classe e sem nada que dependa de arma', () => {
  let com = 0;
  for (const cls of PRONTAS) {
    for (const f of freelas(newRun(1, cls))) { assert.notEqual(f.cls, cls); assert.notEqual(f.arch, CLASSES[f.cls].novo.arch); for (const id of f.pool) assert.ok(CARDS[id].type !== 'arma' && !/arma|arremesso/i.test(CARDS[id].text || ''), id); }
    for (let s = 1; s < 120; s++) { const run = newRun(s, cls); run.round = 5; assert.ok(makePacks(run).every(p => !p.freela)); run.round = 6; const l = makePacks(run).filter(p => p.freela); assert.ok(l.length <= 1); com += l.length; for (const p of l) assert.ok(p.arch in CLASSES[p.freela].archetypes && p.cards.length === 3); }
  }
  assert.ok(com > 160 && com < 320, `${com} de 476`); // perto da metade
});

test('Poderes alternativos: três por classe, com condição, e cada um faz o que diz', () => {
  for (const cls of PRONTAS) { assert.equal(Object.keys(CLASSES[cls].poderes).length, 2); for (const p of Object.values(CLASSES[cls].poderes)) assert.ok(p.cond.meta > 0 && p.cond.texto && p.name && p.text && p.req && p.cooldown); assert.equal(poderDe(cls, null), CLASSES[cls].power); }
  const pronto = (cls, poder, o = {}) => { const x = luta({ cls, op: { poder }, ...o }); x.p.power.progress = 9; return x; };
  let x = pronto('cacador', 'entrevista'); x.p.deck = ['rescisao', 'orc', 'cavaleiro', 'capanga'].map(id => ({ uid: x.b.nextUid++, id })); B.usePower(x.b);
  assert.deepEqual(x.b.escolha.cartas.map(c => c.id), ['rescisao', 'orc', 'cavaleiro']); assert.match(B.whyNotPower(x.b), /Escolha/); assert.throws(() => B.choose(x.b, x.b.escolha.cartas[0].uid), /criatura/);
  const salva = structuredClone(x.b); B.choose(x.b, x.b.escolha.cartas[1].uid); assert.deepEqual(x.p.hand.map(c => c.id), ['orc']); assert.deepEqual(x.p.deck.map(c => c.id), ['capanga', 'rescisao', 'cavaleiro']);
  B.endTurn(salva); assert.equal(salva.escolha, null); assert.equal(salva.sides.player.deck.length, 4); // encerrar sem escolher não perde carta
  x = pronto('cacador', 'promocao', { meus: ['estagiario', 'orc'] }); B.usePower(x.b); assert.equal(B.getAtk(x.b, x.p.board[1]), 10); assert.ok(B.hasKw(x.b, x.p.board[1], 'Atropelar'));
  x = pronto('shinobi', 'troca_mao', { mao: ['katana'] }); x.joga(); B.usePower(x.b); assert.deepEqual([x.p.weapon.atk, x.p.weapon.dur], [3, 5]);
  x = pronto('shinobi', 'tempero', { deles: ['orc', 'orc'] }); B.usePower(x.b); assert.deepEqual(x.e.board.map(c => c.poison), [2, 2]);
  x = pronto('hacker', 'desfazer', { mao: ['ping'] }); assert.match(B.whyNotPower(x.b), /descarte/); x.joga(0, { targets: ['hero:enemy'] }); B.usePower(x.b); assert.deepEqual(x.p.hand.map(c => c.id), ['ping']); assert.equal(x.p.discard.length, 0);
  x = pronto('hacker', 'botnet', { meus: ['drone'] }); B.usePower(x.b); assert.deepEqual(x.p.board.map(c => c.id), ['drone', 'popup_ficha', 'popup_ficha']);
});

test('Ficha: fecha a run, libera a próxima classe só na que está no topo e guarda o histórico', () => {
  const f = fichaNova(), run = newRun(5, 'shinobi'); ate(run, 10, 'missao'); assert.equal(nivelLiberado(f, 'shinobi'), 0);
  winBattle(run, stat(run)); assert.equal(run.stage, 'vitoria'); registra(f, run); const n = fechaRun(f, run, 1); assert.match(n[0], /classe E/); assert.equal(nivelLiberado(f, 'shinobi'), 1); assert.equal(nivelLiberado(f, 'hacker'), 0);
  assert.deepEqual([perfilDe(f, 'shinobi').vitorias, perfilDe(f, 'shinobi').turnos, f.historico.length], [1, 80, 1]);
  const outra = newRun(6, 'shinobi'); ate(outra, 10, 'missao'); winBattle(outra, stat(outra)); fechaRun(f, outra, 2); assert.equal(nivelLiberado(f, 'shinobi'), 1); // vencer de novo na F não pula classe
  const cai = newRun(8, 'hacker'); ate(cai, 7, 'missao'); loseBattle(cai, { ...stat(cai), won: false }); assert.ok(fechaRun(f, cai, 3).some(t => /Hacker: chegou à rodada 7/.test(t))); assert.equal(f.historico[0].chefe, enemyOf(cai));
  assert.equal(nivelLiberado({ ...fichaNova(), runs: { cacador: 2 } }, 'cacador'), 1); // já tinha vencido antes desta versão
  for (let i = 0; i < 50; i++) fechaRun(f, cai, i); assert.equal(f.historico.length, 30);
});

test('Funcionário do Mês: a carta que mais causou dano na run', () => {
  const t = luta({ meus: ['orc'], mao: ['rescisao', 'estagiario'], deles: [] }), l = contaNova(), ve = () => { for (const ev of t.b.events.splice(0)) olha(l, ev, null); };
  ve(); B.attack(t.b, t.p.board[0].uid, 'hero:enemy'); ve(); assert.equal(l.folha.orc.d, 6);
  const run = newRun(1); somaFolha(run, l.folha); somaFolha(run, l.folha); assert.deepEqual([funcionario(run).id, funcionario(run).d], ['orc', 12]); assert.equal(funcionario(newRun(2)), null);
  run.folha.estagiario = { d: 99, m: 31, j: 4 }; assert.equal(funcionario(run).frase, 'Morreu 31 vezes. Ainda sem aumento.');
});

test('Serviço do Dia: a data define tudo, e o resumo serve para colar', () => {
  assert.equal(hoje(new Date(2026, 11, 27, 23, 59)), '2026-12-27'); assert.deepEqual(servicoDoDia('2026-12-27'), servicoDoDia('2026-12-27'));
  const vistos = new Set(), decks = new Set(); for (let d = 1; d < 29; d++) { const s = servicoDoDia(`2027-02-${String(d).padStart(2, '0')}`); vistos.add(s.cls + s.poder); decks.add(s.deck.join());
    const l = [...CLASSES[s.cls].deck, ...CLASSES[s.cls].novo.deck, ...CLASSES[s.cls].terceiro.deck], q = (d, id) => d.filter(x => x === id).length; assert.equal(s.deck.length, 10); assert.ok(s.deck.every(id => q(s.deck, id) <= q(l, id))); assert.ok(s.cls !== 'shinobi' || s.deck.some(id => CARDS[id].type === 'arma')); assert.equal(s.caracteristicas.length, 2); } assert.ok(vistos.size > 5); assert.ok(decks.size > 24);
  const x = runDoDia('2026-12-27'), y = runDoDia('2026-12-27'); assert.deepEqual(x, y); assert.deepEqual(x.deck, servicoDoDia('2026-12-27').deck); ate(x, 3, 'quadro'); ate(y, 3, 'quadro'); assert.deepEqual(x, y); assert.deepEqual(x.descobertas, []);
  ate(x, 4, 'missao'); loseBattle(x, { ...stat(x), won: false }); assert.match(resumoDoDia(x), /^Guild for Hire · Serviço de 27\/12: .+, rodada 4, caí para: .+\. \d+ turnos\. 🟩🟩🟩🟥$/u);
  const f = fichaNova(); fechaRun(f, x); assert.ok(f.dias['2026-12-27']); assert.equal(f.soma.dias, 1); assert.equal(nivelLiberado(f, x.cls), 0);
});

test('Condições: a contagem libera descobertas e poderes uma vez só, e conquistas progressivas sobem por grau', () => {
  const f = fichaNova(), l = contaNova(), t = luta({ mao: ['wasabi', 'wasabi'], deles: ['orc'], cls: 'shinobi' }), ve = () => { for (const ev of t.b.events.splice(0)) olha(l, ev, f); };
  ve(); t.p.mana = 20; for (let i = 0; i < 2; i++) t.joga(0, { targets: [t.e.board[0].uid] }); ve(); assert.equal(f.soma.veneno, 6); assert.equal(f.rec.venenoUm, 6); assert.equal(f.rec.magiasTurno, 2);
  assert.equal(progresso(f, CLASSES.shinobi.poderes.tempero.cond), 6); assert.deepEqual(achou(f), []); f.soma.veneno = 60; assert.deepEqual(achou(f).sort(), ['chef_madrugada', 'poder:tempero']); assert.deepEqual(achou(f), []);
  const n = confere(f, { l, run: newRun(1, 'shinobi') }); assert.ok(n.includes('dose1') && !n.includes('dose2')); f.rec.venenoUm = 15; assert.deepEqual(confere(f, { l, run: newRun(1, 'shinobi') }).filter(k => k.startsWith('dose')), ['dose2', 'dose3']);
});

test('Luta com características e poder alternativo joga até o fim, contra todos os chefes', async () => {
  const { enemyTurn } = await import('../src/engine/ai/index.js');
  for (const id in ENEMIES) for (const cls in CLASSES) { const run = newRun(3, cls, { nivel: 10, poder: Object.keys(CLASSES[cls].poderes)[0] }); run.round = ENEMIES[id].round; run.enemies[run.round - 1] = id; const b = B.createBattle(lutaDe(run)); B.mulligan(b, []); for (let i = 0; i < 200 && !b.winner; i++) b.active === 'player' ? B.endTurn(b) : enemyTurn(b); assert.ok(b.winner); }
});
