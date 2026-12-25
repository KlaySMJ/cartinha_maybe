// A run: rodadas, etapas e o que é salvo entre sessões.
import { CLASSES } from '../../data/classes/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { BOSS_ROUNDS, LAST_ROUND, MIN_DECK, PASSIVE_ROUNDS, packSize, SHOP_POINTS, SPECIAL_ROUNDS } from '../../data/config.js';
import { pick } from '../rng.js';
import { makeBossPassives, makePacks, makePassives, makeSpecials, shopCard } from './rewards.js';

export function newRun(seed, cls = 'cacador') {
  const run = { v: 1, seed, rng: seed | 0, cls, round: 1, stage: 'missao', deck: [...CLASSES[cls].deck], passives: [], enemies: [], offer: null, stats: [] };
  return drawEnemies(run);
}
// Sorteia os inimigos que faltam. Também completa runs salvas quando o jogo tinha menos rodadas.
export function drawEnemies(run) {
  const some = run.enemies.findIndex(id => !ENEMIES[id]); // inimigo que saiu do jogo
  if (some >= 0) run.enemies.length = some;
  for (let r = run.enemies.length + 1; r <= LAST_ROUND; r++) run.enemies.push(pick(run, Object.keys(ENEMIES).filter(id => ENEMIES[id].round === r)));
  return run;
}
export const enemyOf = run => run.enemies[run.round - 1];
// A mesma luta sempre usa a mesma semente: recarregar a página não muda a sorte.
export const battleSeed = run => Math.imul(run.seed + run.round * 7919, 2654435761) | 0;

export function winBattle(run, stat) {
  run.stats.push(stat);
  if (run.round === LAST_ROUND) { run.stage = 'vitoria'; return; }
  run.stage = 'pacote';
  run.offer = makePacks(run, packSize(run.round));
}
export function loseBattle(run, stat) { run.stats.push(stat); run.stage = 'derrota'; }

// Ordem: pacote, passiva, carta especial, loja.
function afterPack(run) {
  if (PASSIVE_ROUNDS.includes(run.round)) { run.stage = 'passiva'; run.offer = (BOSS_ROUNDS.includes(run.round) ? makeBossPassives : makePassives)(run); } else afterPassive(run);
}
function afterPassive(run) {
  if (SPECIAL_ROUNDS.includes(run.round)) { run.stage = 'especial'; run.offer = makeSpecials(run); } else afterSpecial(run);
}
function afterSpecial(run) {
  if (BOSS_ROUNDS.includes(run.round)) { run.stage = 'loja'; run.offer = { points: SHOP_POINTS, bought: [] }; } else nextRound(run);
}
function nextRound(run) { run.round++; run.stage = 'missao'; run.offer = null; }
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
// Loja: cada ponto compra uma carta aleatória da classe ou remove uma do deck.
function pay(run) { if (run.offer.points < 1) throw new Error('Seus pontos acabaram.'); run.offer.points--; }
export function shopBuy(run) { pay(run); const id = shopCard(run); run.deck.push(id); run.offer.bought.push(id); return id; }
export function shopRemove(run, deckIndex) {
  if (run.deck.length <= MIN_DECK) throw new Error(`O deck precisa de pelo menos ${MIN_DECK} cartas.`);
  pay(run); run.deck.splice(deckIndex, 1);
}
export function leaveShop(run) { nextRound(run); }
