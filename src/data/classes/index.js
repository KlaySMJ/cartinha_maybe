import { cacador } from './cacador.js';
import { hacker } from './hacker.js';
import { shinobi } from './shinobi.js';

export const CLASSES = { cacador, shinobi, hacker };

// Poder heroico da luta ou da run: o da classe, ou o alternativo escolhido.
export const poderDe = (cls, id) => CLASSES[cls].poderes[id] ?? CLASSES[cls].power;
