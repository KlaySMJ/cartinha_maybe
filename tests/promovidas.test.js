import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { donoDe, passivasDe, PROMOVIDAS, promovidaDe, serve } from '../src/data/promovidas.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import * as B from '../src/engine/battle/index.js';
import { lutaDe, newRun } from '../src/engine/run/index.js';

test('Chefe Promovido: só no SSS, igual ao recarregar, de chefe da mesma rodada ou anterior, e nunca uma que ele já tem', () => {
  for (let s = 1; s < 60; s++) {
    const run = newRun(s, 'cacador', { nivel: 10 }), antes = run.rng;
    for (run.round = 1; run.round <= 10; run.round++) {
      const p = promovidaDe(run), id = run.enemies[run.round - 1]; assert.ok(PASSIVES[p], `${id} ${p}`); assert.equal(promovidaDe(structuredClone(run)), p); assert.ok(!passivasDe(id).includes(p)); assert.ok(ENEMIES[donoDe(p)[0]].round <= run.round);
      const b = B.createBattle(lutaDe(run)); assert.deepEqual(b.sides.enemy.passives, [...passivasDe(id), p]); assert.equal(b.sides.player.hand.length, 3, 'não tira mais carta');
    }
    assert.equal(run.rng, antes);
  }
  const ss = newRun(3, 'cacador', { nivel: 9 }); assert.equal(promovidaDe(ss), null); assert.equal(B.createBattle(lutaDe(ss)).sides.enemy.passives.length, passivasDe(ss.enemies[0]).length);
  for (const id in ENEMIES) assert.ok(PROMOVIDAS.some(p => serve(p, id)), id);
});

test('Chefe Promovido: a passiva emprestada funciona no outro chefe, e toda combinação termina a luta', () => {
  let b = B.createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: 'slime', promovida: 'ossoduro', seed: 3 }); B.mulligan(b, []);
  for (let i = 0; i < 3; i++) { b.sides.enemy.hand = []; B.endTurn(b); if (i === 2) assert.ok(b.sides.enemy.hand.some(c => c.id === 'ossudo')); B.endTurn(b); }
  for (const enemyId in ENEMIES) for (const promovida of PROMOVIDAS.filter(p => serve(p, enemyId))) {
    b = B.createBattle({ ...lutaDe(newRun(5, 'eghoul')), enemyId, promovida }); B.mulligan(b, []);
    for (let n = 0; n < 200 && !b.winner; n++) {
      if (b.active === 'enemy') { enemyTurn(b); continue; }
      for (const c of [...b.sides.player.hand]) if (CARDS[c.id].type === 'criatura' && !CARDS[c.id].tribute && !b.escolha && !B.whyNotPlay(b, 'player', c.uid)) B.playCard(b, 'player', c.uid, { slot: B.openSlots(b, 'player')[0], targets: (CARDS[c.id].target || []).map(s => B.validTargets(b, 'player', s)[0]).filter(Boolean) });
      for (const c of [...b.sides.player.board]) if (!b.escolha && b.active === 'player' && B.canAttack(b, c)) B.attack(b, c.uid, B.attackTargets(b, c)[0]);
      if (b.active === 'player') B.endTurn(b);
    }
    assert.ok(b.winner, `${enemyId} com ${promovida}`);
  }
});
