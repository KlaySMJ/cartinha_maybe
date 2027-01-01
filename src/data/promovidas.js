// Chefe Promovido: a característica SSS do contrato. Cada chefe ganha também a passiva de outro chefe.
// Só entram as que funcionam com qualquer baralho. A passiva vem de um chefe da mesma rodada ou de uma anterior, para as primeiras lutas não ficarem impossíveis.
import { shuffle } from '../engine/rng.js';
import { CARDS } from './cards/index.js';
import { ENEMIES } from './enemies/index.js';

export const PROMOVIDAS = ['sozinho', 'divisao', 'ossoduro', 'bruxa', 'alfa', 'mimico', 'disco', 'vampiro', 'flautista', 'praga', 'semcabeca', 'pavio', 'brilho', 'olhempramim', 'inverte', 'coice'];
export const passivasDe = id => ENEMIES[id].passives ?? [ENEMIES[id].passive];
// De que chefe é a passiva, e em que posição.
export const donoDe = passiva => { const id = Object.keys(ENEMIES).find(k => passivasDe(k).includes(passiva)); return [id, passivasDe(id).indexOf(passiva)]; };
const MAGIAS = 4; // a Praga precisa de um baralho com magias
export const serve = (passiva, id) => {
  const minhas = passivasDe(id);
  if (minhas.includes(passiva) || ENEMIES[donoDe(passiva)[0]].round > ENEMIES[id].round) return false;
  if (passiva === 'divisao' && minhas.includes('quintaserie')) return false; // as duas contam em side.tally
  return passiva !== 'bruxa' || Object.entries(ENEMIES[id].deck).reduce((n, [c, q]) => n + (['magia', 'campo'].includes(CARDS[c].type) ? q : 0), 0) >= MAGIAS;
};
// A passiva extra do chefe desta rodada. Sai da semente da run, sem mexer no sorteio dela, e só repete quando não há outra.
export function promovidaDe(run) {
  if (!run.caracteristicas?.includes('final')) return null;
  const ordem = shuffle({ rng: Math.imul(run.seed ^ 0x1b873593, 2654435761) | 0 }, PROMOVIDAS), usadas = [];
  for (let r = 0; r < run.round; r++) { const l = ordem.filter(p => serve(p, run.enemies[r])); usadas.push(l.find(p => !usadas.includes(p)) ?? l[r % l.length]); }
  return usadas.at(-1);
}
