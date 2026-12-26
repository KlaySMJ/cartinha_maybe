// Sorteio das recompensas.
import { CARDS } from '../../data/cards/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { pick, rand, shuffle } from '../rng.js';

// Tipos e cartas que a run pode oferecer. As novas dependem do desbloqueio (run.novas).
export const archetypesOf = run => Object.keys(CLASSES[run.cls].archetypes).filter(a => run.novas || a !== CLASSES[run.cls].novo.arch);
export const daClasse = run => { const tipos = archetypesOf(run); return Object.keys(CARDS).filter(id => tipos.includes(CARDS[id].arch) && (run.novas || !CARDS[id].novo)); };

export function makePacks(run, size = 3) {
  const cards = arch => Object.keys(CARDS).filter(id => CARDS[id].arch === arch && (run.novas || !CARDS[id].novo));
  return shuffle(run, archetypesOf(run)).slice(0, 3).map(arch => {
    const pool = shuffle(run, cards(arch));
    const ids = pool.slice(0, size);
    if (rand(run) < 0.4) ids[1] = ids[0];
    if (rand(run) < 0.45) ids[size - 1] = pick(run, cards('neutra'));
    return { arch, cards: ids };
  });
}
// Depois de um boss: normais e de boss no mesmo sorteio, com pelo menos uma de boss.
export function makeBossPassives(run) {
  const free = shuffle(run, Object.keys(PASSIVES).filter(id => [run.cls, 'geral'].includes(PASSIVES[id].cls) && !run.passives.includes(id)));
  const first = free.find(id => PASSIVES[id].boss);
  return shuffle(run, [first, ...free.filter(id => id !== first).slice(0, 2)]);
}
// Carta da loja: qualquer uma dos arquétipos da classe, sem as especiais.
export const shopCard = run => pick(run, daClasse(run));
// run.evita: passivas que o jogador acabou de ver (na última run da classe ou na oferta anterior); só voltam se faltar opção.
export function makePassives(run) {
  const novas = l => { const v = shuffle(run, l), e = run.evita || []; return [...v.filter(id => !e.includes(id)), ...v.filter(id => e.includes(id))]; };
  const free = Object.keys(PASSIVES).filter(id => PASSIVES[id].cls && !PASSIVES[id].boss && !run.passives.includes(id));
  const own = novas(free.filter(id => PASSIVES[id].cls === run.cls)).slice(0, 2);
  return (run.evita = [...own, novas(free.filter(id => PASSIVES[id].cls === 'geral'))[0]]);
}
// Três cartas especiais da classe que ainda não estão no deck.
export function makeSpecials(run) {
  return shuffle(run, Object.keys(CARDS).filter(id => CARDS[id].special === run.cls && !run.deck.includes(id))).slice(0, 3);
}
