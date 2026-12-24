// Para uma classe nova: crie o arquivo dela aqui e inclua na lista.
import { fichas } from './fichas.js';
import { neutras } from './neutras.js';
import { cacador } from './cacador.js';
import { hacker } from './hacker.js';
import { shinobi } from './shinobi.js';
import { rodada1 } from './enemies/rodada1.js';
import { rodada2 } from './enemies/rodada2.js';
import { rodada3 } from './enemies/rodada3.js';

export const CARDS = { ...fichas, ...neutras, ...cacador, ...shinobi, ...hacker, ...rodada1, ...rodada2, ...rodada3 };
