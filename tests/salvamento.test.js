import test from 'node:test';
import assert from 'node:assert/strict';
import { enemyAction } from '../src/engine/ai/index.js';
import { act, createBattle, mulligan, whyNotPlay } from '../src/engine/battle/index.js';
import { attackTargets, canAttack, validTargets } from '../src/engine/battle/index.js';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { newRun } from '../src/engine/run/index.js';

const guardado = {}; globalThis.localStorage = { getItem: k => guardado[k] ?? null, setItem: (k, v) => { guardado[k] = String(v); }, removeItem: k => { delete guardado[k]; } };
const { apagaLuta, carregaLuta, salvaLuta } = await import('../src/ui/lib/storage.js');

// Jogador simples: a primeira jogada possível, depois ataques, depois encerra.
function jogada(b) {
  const p = b.sides.player;
  for (const c of p.hand) {
    const d = CARDS[c.id]; if (d.tribute || whyNotPlay(b, 'player', c.uid)) continue;
    const targets = (d.target || []).map(t => validTargets(b, 'player', t)[0]); if (targets.includes(undefined)) continue;
    return { t: 'play', uid: c.uid, targets };
  }
  for (const c of p.board) if (canAttack(b, c)) { const t = attackTargets(b, c)[0]; if (t !== undefined) return { t: 'attack', uid: c.uid, target: t }; }
  return { t: 'end' };
}
const passo = b => { try { act(b, b.active === 'player' ? jogada(b) : enemyAction(b)); } catch { act(b, { t: 'end' }); } };

test('Luta salva e retomada a cada jogada termina igual à que nunca parou, contra todos os chefes', () => {
  for (const cls of Object.keys(CLASSES)) for (const enemyId of Object.keys(ENEMIES)) {
    const run = newRun(5, cls, { novas: true }); run.round = ENEMIES[enemyId].round; run.enemies[run.round - 1] = enemyId;
    const deck = [...run.deck, ...CLASSES[cls].novo.deck, ...Object.keys(CARDS).filter(id => CARDS[id].special === cls)], op = { cls, deck, enemyId, seed: 11, novas: true };
    const a = createBattle(op); let b = createBattle(op); mulligan(a, []); mulligan(b, []);
    for (let i = 0; i < 600 && !a.winner; i++) { passo(a); passo(b); salvaLuta(run, b, { toques: i }); const s = carregaLuta(run); assert.ok(s, enemyId); assert.equal(s.conta.toques, i); b = s.luta; }
    assert.ok(a.winner, enemyId); assert.deepEqual(JSON.parse(JSON.stringify(b)), JSON.parse(JSON.stringify(a)), `${cls} x ${enemyId}`);
  }
});

test('Só volta a luta certa: outra run, outra rodada, carta que saiu do jogo ou troca inicial recomeçam', () => {
  const run = newRun(5, 'cacador'), b = createBattle({ cls: 'cacador', deck: run.deck, enemyId: run.enemies[0], seed: 1 });
  salvaLuta(run, b, {}); assert.equal(carregaLuta(run), null);
  mulligan(b, []); salvaLuta(run, b, {}); assert.ok(carregaLuta(run));
  assert.equal(carregaLuta({ ...run, seed: 6 }), null); assert.equal(carregaLuta({ ...run, round: 2 }), null); assert.equal(carregaLuta({ ...run, stage: 'pacote' }), null);
  b.sides.enemy.deck[0].id = 'carta_que_saiu'; salvaLuta(run, b, {}); assert.equal(carregaLuta(run), null);
  apagaLuta(run); assert.equal(carregaLuta(run), null);
});
