// Só para teste: monta uma run que já chega na luta escolhida, com recompensas sorteadas pelo caminho.
// lojaDa: para na loja que vem depois dessa rodada; dispensa o enemyId.
import { ENEMIES } from '../../data/enemies/index.js';
import { SHOP_COINS } from '../../data/config.js';
import { pick } from '../rng.js';
import { makeShop, SHOP } from './shop.js';
import { chooseMission, leaveShop, newRun, takePack, takePassive, takeSpecial, winBattle } from './index.js';

export function debugRun(seed, cls, enemyId, half = false, lojaDa = 0, op = {}) {
  const run = newRun(seed, cls, op), round = lojaDa ? lojaDa + 1 : ENEMIES[enemyId].round;
  if (enemyId) { run.enemies[round - 1] = enemyId; delete run.quadro[round]; }
  const any = () => pick(run, run.offer.map((_, i) => i));
  while (run.round < round) {
    if (run.stage === 'missao') winBattle(run, { enemyId: run.enemies[run.round - 1], won: true, turns: 0, hp: 0 });
    else if (run.stage === 'quadro') chooseMission(run, pick(run, [0, 1]));
    else if (run.stage === 'pacote') takePack(run, any());
    else if (run.stage === 'passiva') takePassive(run, any());
    else if (run.stage === 'loja') { if (run.round === lojaDa) break; leaveShop(run); }
    else takeSpecial(run, any());
  }
  run.stats = [];
  run.debug = { half };
  return run;
}
// Loja de teste. ids: opções escolhidas à mão (até 3); vazio, sorteia como no jogo. points: moedas na bolsa; sem valor, usa as da rodada.
export function debugShop(run, ids = [], points) {
  run.moedas = points ?? SHOP_COINS[run.round];
  const o = run.offer = makeShop(run);
  if (ids.length) { o.options = [...ids]; o.show = Object.fromEntries(ids.filter(id => SHOP[id].sorteia).map(id => [id, SHOP[id].sorteia(run)])); }
  return o;
}
