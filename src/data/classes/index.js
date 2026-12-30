import { cacador } from './cacador.js';
import { eghoul } from './eghoul.js';
import { hacker } from './hacker.js';
import { shinobi } from './shinobi.js';

export const CLASSES = { cacador, shinobi, hacker, eghoul };
// Classes com os três baralhos no jogo. As outras ficam fora do Serviço do Dia e das conquistas que pedem todas as classes.
export const PRONTAS = Object.keys(CLASSES).filter(k => CLASSES[k].novo && CLASSES[k].terceiro);

// Poder heroico da luta ou da run: o da classe, ou o alternativo escolhido.
export const poderDe = (cls, id) => CLASSES[cls].poderes[id] ?? CLASSES[cls].power;
