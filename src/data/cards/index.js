// Para uma classe nova: crie o arquivo dela aqui e inclua na lista.
import { fichas } from './fichas.js';
import { neutras } from './neutras.js';
import { cacador } from './cacador.js';
import { hacker } from './hacker.js';
import { shinobi } from './shinobi.js';
import { eghoul } from './eghoul.js';
import { novosCacador, novosHacker, novosShinobi } from './novos.js';
import { terceiros } from './terceiros.js';
import { rodada1 } from './enemies/rodada1.js';
import { rodada2 } from './enemies/rodada2.js';
import { especiais } from './especiais.js';
import { descobertas } from './descobertas.js';
import { rodada3 } from './enemies/rodada3.js';
import { rodada4 } from './enemies/rodada4.js';
import { rodada5 } from './enemies/rodada5.js';
import { rodada6 } from './enemies/rodada6.js';
import { rodada7 } from './enemies/rodada7.js';
import { rodada8 } from './enemies/rodada8.js';
import { rodada9 } from './enemies/rodada9.js';
import { rodada10 } from './enemies/rodada10.js';

export const CARDS = { ...fichas, ...neutras, ...cacador, ...shinobi, ...hacker, ...eghoul, ...especiais, ...descobertas, ...novosCacador, ...novosShinobi, ...novosHacker, ...terceiros, ...rodada1, ...rodada2, ...rodada3, ...rodada4, ...rodada5, ...rodada6, ...rodada7, ...rodada8, ...rodada9, ...rodada10 };
