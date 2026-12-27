// A run: rodadas, etapas e o que é salvo entre sessões.
import { CLASSES } from '../../data/classes/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { BOSS_ROUNDS, LAST_ROUND, MIN_DECK, PASSIVE_ROUNDS, PACK_SIZE, SHOP_COINS, SPECIAL_ROUNDS } from '../../data/config.js';
import { pick } from '../rng.js';
import { makeBossPassives, makePacks, makePassives, makeSpecials } from './rewards.js';
import { makeShop } from './shop.js';

// baralho: 'novo' usa o segundo baralho inicial da classe. novas: as recompensas novas já foram liberadas.
export const deckOf = (cls, baralho) => (baralho === 'novo' ? CLASSES[cls].novo.deck : CLASSES[cls].deck);
export function newRun(seed, cls = 'cacador', { baralho = 'base', novas = baralho === 'novo' } = {}) {
  const run = { v: 1, seed, rng: seed | 0, cls, round: 1, stage: 'missao', baralho, novas, deck: [...deckOf(cls, baralho)], passives: [], enemies: [], offer: null, stats: [] };
  return drawEnemies(run);
}
// Sorteia os inimigos que faltam. Também completa runs salvas quando o jogo tinha menos rodadas.
export function drawEnemies(run) {
  const some = run.enemies.findIndex(id => !ENEMIES[id]); // inimigo que saiu do jogo
  if (some >= 0) run.enemies.length = some;
  for (let r = run.enemies.length + 1; r <= LAST_ROUND; r++) run.enemies.push(pick(run, Object.keys(ENEMIES).filter(id => ENEMIES[id].round === r)));
  if (run.stage === 'loja' && !run.offer?.options) run.offer = makeShop(run); // loja salva antes das opções sorteadas
  return run;
}
export const enemyOf = run => run.enemies[run.round - 1];
// A mesma luta sempre usa a mesma semente: recarregar a página não muda a sorte.
export const battleSeed = run => Math.imul(run.seed + run.round * 7919, 2654435761) | 0;

export function winBattle(run, stat) {
  run.stats.push(stat);
  if (run.round === LAST_ROUND && !SHOP_COINS[run.round]) { run.stage = 'vitoria'; return; } // última rodada com loja ainda paga as recompensas
  run.stage = 'pacote';
  run.offer = makePacks(run, PACK_SIZE);
}
export function loseBattle(run, stat) { run.stats.push(stat); run.stage = 'derrota'; }

// Ordem: pacote, passiva, carta especial, loja.
function afterPack(run) {
  // Sem nenhuma passiva: run salva na rodada 2 quando a primeira passiva só vinha depois dela.
  if (PASSIVE_ROUNDS.includes(run.round) || !run.passives.length) { run.stage = 'passiva'; run.offer = (BOSS_ROUNDS.includes(run.round) ? makeBossPassives : makePassives)(run); } else afterPassive(run);
}
function afterPassive(run) {
  if (SPECIAL_ROUNDS.includes(run.round)) { run.stage = 'especial'; run.offer = makeSpecials(run); } else afterSpecial(run);
}
function afterSpecial(run) {
  if (SHOP_COINS[run.round]) { run.stage = 'loja'; run.offer = makeShop(run); } else nextRound(run);
}
function nextRound(run) {
  run.offer = null;
  if (run.round === LAST_ROUND) { run.stage = 'vitoria'; return; }
  run.round++; run.stage = 'missao';
}
export function takePack(run, i) { run.deck.push(...run.offer[i].cards); afterPack(run); }
export function refusePack(run, deckIndex) {
  if (deckIndex !== null) {
    if (run.deck.length <= MIN_DECK) throw new Error(`O deck precisa de pelo menos ${MIN_DECK} cartas.`);
    run.deck.splice(deckIndex, 1);
  }
  afterPack(run);
}
export function takePassive(run, i) { run.passives.push(run.offer[i]); afterPassive(run); }
export function takeSpecial(run, i) { run.deck.push(run.offer[i]); afterSpecial(run); }
export function leaveShop(run) { nextRound(run); }
