// Sorteio das recompensas.
import { CARDS } from '../../data/cards/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { FREELA_CHANCE, FREELA_FROM, PACK_SIZE } from '../../data/config.js';
import { pick, rand, shuffle } from '../rng.js';
import { solta } from './descoberta.js';

export { makeSpecials } from './descoberta.js';

// Tipos e cartas que a run pode oferecer. Só o quinto tipo depende do desbloqueio (run.novas); as recompensas novas dos tipos antigos valem sempre.
export const archetypesOf = run => Object.keys(CLASSES[run.cls].archetypes).filter(a => run.novas || a !== CLASSES[run.cls].novo.arch);
export const cartasDe = (arch, run) => Object.keys(CARDS).filter(id => CARDS[id].arch === arch && solta(run, id));
export const daClasse = run => archetypesOf(run).flatMap(a => cartasDe(a, run));

// Freela: tipos de outra classe que servem para qualquer uma. Ficam fora as cartas que dependem de arma ou de um baralho próprio, e o quinto tipo.
const ARMA = /arma|Arremesso|Kunai/i;
const servePraTodos = id => { const d = CARDS[id]; return d.type !== 'arma' && !d.needsDeck && !d.needsScripts && !ARMA.test(d.text || ''); };
export const freelas = run => Object.keys(CLASSES).filter(k => k !== run.cls).flatMap(k => Object.keys(CLASSES[k].archetypes).filter(a => a !== CLASSES[k].novo.arch).map(arch => ({ cls: k, arch, pool: cartasDe(arch, run).filter(servePraTodos) }))).filter(f => f.pool.length >= PACK_SIZE);

export function makePacks(run, size = 3) {
  const monta = (arch, cartas) => {
    const ids = shuffle(run, cartas).slice(0, size);
    if (rand(run) < 0.4) ids[1] = ids[0];
    if (rand(run) < 0.45) ids[size - 1] = pick(run, cartasDe('neutra', run));
    return { arch, cards: ids };
  };
  const packs = shuffle(run, archetypesOf(run)).slice(0, 3).map(arch => monta(arch, cartasDe(arch, run)));
  if (run.round >= FREELA_FROM && rand(run) < FREELA_CHANCE) { const f = pick(run, freelas(run)); packs[2] = { ...monta(f.arch, f.pool), freela: f.cls }; }
  if (run.caracteristicas?.includes('fechado')) pick(run, packs).fechado = true; // Envelope Lacrado: só mostra o tipo
  return packs;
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
  const own = novas(free.filter(id => PASSIVES[id].cls === run.cls)).slice(0, !run.passives.length && run.caracteristicas?.includes('passiva') ? 1 : 2); // Treinamento Corrido
  return (run.evita = [...own, novas(free.filter(id => PASSIVES[id].cls === 'geral'))[0]]);
}
