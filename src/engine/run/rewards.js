// Sorteio das recompensas.
import { CARDS } from '../../data/cards/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { pick, rand, shuffle } from '../rng.js';

export function makePacks(run, size = 3) {
  const cards = arch => Object.keys(CARDS).filter(id => CARDS[id].arch === arch);
  return shuffle(run, Object.keys(CLASSES[run.cls].archetypes)).slice(0, 3).map(arch => {
    const pool = shuffle(run, cards(arch));
    const ids = pool.slice(0, size);
    if (rand(run) < 0.4) ids[1] = ids[0];
    if (rand(run) < 0.3) ids[size - 1] = pick(run, cards('neutra'));
    return { arch, cards: ids };
  });
}
export function makePassives(run) {
  const free = Object.keys(PASSIVES).filter(id => PASSIVES[id].cls && !run.passives.includes(id));
  const own = shuffle(run, free.filter(id => PASSIVES[id].cls === run.cls)).slice(0, 2);
  return [...own, pick(run, free.filter(id => PASSIVES[id].cls === 'geral'))];
}
