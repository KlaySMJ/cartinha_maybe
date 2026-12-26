// Só para teste: monta uma run que já chega na luta escolhida, com recompensas sorteadas pelo caminho.
// lojaDa: para na loja que vem depois dessa rodada.
import { ENEMIES } from '../../data/enemies/index.js';
import { pick } from '../rng.js';
import { leaveShop, newRun, takePack, takePassive, takeSpecial, winBattle } from './index.js';

export function debugRun(seed, cls, enemyId, half = false, lojaDa = 0) {
  const run = newRun(seed, cls), { round } = ENEMIES[enemyId];
  run.enemies[round - 1] = enemyId;
  const any = () => pick(run, run.offer.map((_, i) => i));
  while (run.round < round) {
    if (run.stage === 'missao') winBattle(run, { enemyId: run.enemies[run.round - 1], won: true, turns: 0, hp: 0 });
    else if (run.stage === 'pacote') takePack(run, any());
    else if (run.stage === 'passiva') takePassive(run, any());
    else if (run.stage === 'loja') { if (run.round === lojaDa) break; leaveShop(run); }
    else takeSpecial(run, any());
  }
  run.stats = [];
  run.debug = { half };
  return run;
}
