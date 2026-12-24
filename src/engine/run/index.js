// A run: rodadas, etapas e o que é salvo entre sessões.
import { CLASSES } from '../../data/classes/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { LAST_ROUND, MIN_DECK, PASSIVE_ROUNDS, packSize } from '../../data/config.js';
import { pick } from '../rng.js';
import { makePacks, makePassives } from './rewards.js';

export function newRun(seed, cls = 'cacador') {
  const run = { v: 1, seed, rng: seed | 0, cls, round: 1, stage: 'missao', deck: [...CLASSES[cls].deck], passives: [], enemies: [], offer: null, stats: [] };
  for (let r = 1; r <= LAST_ROUND; r++) run.enemies.push(pick(run, Object.keys(ENEMIES).filter(id => ENEMIES[id].round === r)));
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

function afterPack(run) {
  if (PASSIVE_ROUNDS.includes(run.round)) { run.stage = 'passiva'; run.offer = makePassives(run); } else nextRound(run);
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
export function takePassive(run, i) { run.passives.push(run.offer[i]); nextRound(run); }
