// Tutorial: a demonstração da primeira luta. Se uma carta do roteiro mudar e a luta não fechar mais, estes testes acusam.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { act, getAtk, getCost } from '../src/engine/battle/index.js';
import { juntaFicha, registra } from '../src/engine/conquistas.js';
import { fechaRun } from '../src/engine/ficha.js';
import { enemyAction } from '../src/engine/ai/index.js';
import { CHEFE_TUTORIAL, fazPasso, lutaTutorial, naDemonstracao, naMesa, pagaTutorial, ROTEIRO, runTutorial, terminaRoteiro } from '../src/engine/run/tutorial.js';
import { newRun, takePack, takePassive } from '../src/engine/run/index.js';

test('o roteiro inteiro funciona e vence em 4 turnos, em qualquer run', () => {
  for (const seed of [1, 77, 123456]) { const run = runTutorial(seed); assert.ok(naDemonstracao(run)); const b = terminaRoteiro(lutaTutorial(run)); assert.equal(b.winner, 'player'); assert.equal(b.sides.player.turns, 4); assert.equal(b.sides.player.hp, b.sides.player.maxHp); }
});
test('cada fala aponta algo que está na mesa e diz a verdade sobre as cartas', () => {
  const b = lutaTutorial(runTutorial(1));
  for (const p of ROTEIRO) {
    if (p.diz) {
      const [l, id] = (p.aponta || '').split(':'); if (id) assert.ok(naMesa(b, l === 'meu' ? 'player' : 'enemy', id), p.diz);
      if (p.aponta === 'passiva') { const c = b.sides.player.hand.find(x => x.id === 'cavaleiro'); assert.equal(getCost(b, 'player', c), CARDS.cavaleiro.cost - 1); }
      if (p.aponta === 'meu:cavaleiro') { const c = naMesa(b, 'player', 'cavaleiro'); assert.equal(getAtk(b, c), CARDS.cavaleiro.atk + 1); assert.equal(c.hp, CARDS.cavaleiro.hp + 1); }
      if (p.aponta === 'meu:capanga') { assert.ok(CARDS.capanga.kw.includes('Investida')); assert.equal(b.sides.enemy.board.length, 0); }
      if (p.aponta === 'poder') assert.equal(b.sides.player.power.progress, 5);
      if (p.aponta === 'meu:entregadora') { assert.ok(CARDS.entregadora.kw.includes('Ímpeto')); assert.ok(b.sides.enemy.board.length); }
    }
    fazPasso(b, p); while (b.active === 'enemy' && !b.winner) act(b, enemyAction(b));
  }
});
test('pular de qualquer fala também termina em vitória', () => {
  ROTEIRO.forEach((p, i) => { if (!p.diz) return; const b = lutaTutorial(runTutorial(5)); terminaRoteiro(b, ROTEIRO.slice(0, i)); assert.equal(terminaRoteiro(b, ROTEIRO.slice(i)).winner, 'player'); });
});
test('depois da demonstração, a run segue normal até o segundo chefe', () => {
  const run = runTutorial(9); pagaTutorial(run, 4); assert.equal(run.stage, 'pacote'); assert.ok(!naDemonstracao(run)); assert.equal(run.moedas > 0, true);
  takePack(run, 0); assert.equal(run.stage, 'passiva'); takePassive(run, 0); assert.equal(run.round, 2); assert.equal(run.stage, 'quadro');
});
test('a demonstração não conta como vitória na Ficha nem nas conquistas', () => {
  const ficha = juntaFicha(null), run = runTutorial(9); pagaTutorial(run, 4); registra(ficha, run); assert.equal(ficha.venceu[CHEFE_TUTORIAL], undefined);
  run.stage = 'derrota'; run.round = 2; run.stats.push({ enemyId: run.enemies[1], won: false, turns: 5, hp: 0 }); fechaRun(ficha, run); assert.equal(ficha.chefes[CHEFE_TUTORIAL], undefined); assert.equal(ficha.chefes[run.enemies[1]].d, 1);
});
test('uma run comum nunca abre a demonstração', () => assert.equal(naDemonstracao(newRun(1)), false));
