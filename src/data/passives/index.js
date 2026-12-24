// Ganchos disponíveis: onBattleStart, onTurnStart, onTurnEnd, onFirstDeath, onPlayCreature, atkBonus.
// Valores diretos: extraHp, extraCards, firstTurnMana.
import { cacador } from './cacador.js';
import { hacker } from './hacker.js';
import { shinobi } from './shinobi.js';
import { gerais } from './gerais.js';
import { inimigos } from './inimigos.js';

export const PASSIVES = { ...cacador, ...shinobi, ...hacker, ...gerais, ...inimigos };
