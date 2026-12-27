import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { LAST_ROUND } from '../src/data/config.js';
import * as B from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { chooseMission, leaveShop, newRun, takePack, takePassive, takeSpecial, winBattle } from '../src/engine/run/index.js';
import { drawn } from '../src/ui/art/index.js';

test('boss provisório: só cartas e passivas que já existem, 42 cartas e até 3 cópias', () => {
  const E = ENEMIES.provisorio, outros = Object.entries(ENEMIES).filter(([id]) => id !== 'provisorio').flatMap(([, e]) => Object.keys(e.deck));
  assert.equal(E.round, LAST_ROUND); assert.equal(E.hp, 50); assert.ok(E.passives.every(p => PASSIVES[p]));
  for (const [id, n] of Object.entries(E.deck)) { assert.ok(CARDS[id] && outros.includes(id), id); assert.ok(n <= 3); }
  assert.equal(Object.values(E.deck).reduce((a, n) => a + n, 0), 42); assert.ok(drawn().includes('heroi_provisorio'));
});
test('vencer a rodada 10 encerra a run, sem recompensa', () => {
  const run = debugRun(3, 'cacador', 'provisorio'); assert.equal(run.round, 10);
  winBattle(run, {}); assert.equal(run.stage, 'vitoria');
});
test('a IA do boss provisório joga lutas inteiras, com as três classes', () => {
  for (const cls of ['cacador', 'shinobi', 'hacker']) for (let seed = 1; seed < 8; seed++) {
    const run = debugRun(seed, cls, 'provisorio'), b = B.createBattle({ cls, deck: run.deck, passives: run.passives, enemyId: 'provisorio', seed }); B.mulligan(b, []);
    for (let i = 0; i < 400 && !b.winner; i++) { if (b.active === 'enemy') { enemyTurn(b); continue; } const c = b.sides.player.hand.find(h => !B.whyNotPlay(b, 'player', h.uid) && !CARDS[h.id].target && !CARDS[h.id].tribute); if (c) B.playCard(b, 'player', c.uid); else B.endTurn(b); }
    assert.ok(b.winner, cls + seed);
  }
});

test('a primeira passiva vem depois da primeira vitória, antes da rodada 2; a segunda, depois da 5', () => {
  const run = newRun(5), quando = [];
  while (run.stage !== 'vitoria') {
    if (run.stage === 'missao') winBattle(run, {}); else if (run.stage === 'quadro') chooseMission(run, 0); else if (run.stage === 'pacote') takePack(run, 0);
    else if (run.stage === 'passiva') { quando.push(run.round); takePassive(run, 0); } else if (run.stage === 'especial') takeSpecial(run, 0); else leaveShop(run);
  }
  assert.deepEqual(quando, [1, 5]);
  const antiga = newRun(5); antiga.round = 2; winBattle(antiga, {}); takePack(antiga, 0); assert.equal(antiga.stage, 'passiva'); // salva antes da mudança
});
