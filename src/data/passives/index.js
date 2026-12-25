// Ganchos disponíveis: onBattleStart, onTurnStart, onTurnEnd, onFirstDeath, onPlayCreature, atkBonus,
// onFoeCreature (o oponente jogou uma criatura) e onHeroHit (uma criatura sua feriu o herói inimigo),
// onCreatureIn (criatura sua entrou), onDeath (cada morte sua), onEquip, onBreak, onSmokeBlock,
// onArrowKill (uma flecha matou uma criatura),
// onFoeAttack (o oponente atacou: quem, alvo) e onFoeTurnEnd.
// Valores diretos: extraHp, extraCards, firstTurnMana, earlyMana, secondLife, echo.
import { cacador } from './cacador.js';
import { hacker } from './hacker.js';
import { shinobi } from './shinobi.js';
import { gerais } from './gerais.js';
import { boss } from './boss.js';
import { inimigos } from './inimigos.js';

export const PASSIVES = { ...cacador, ...shinobi, ...hacker, ...gerais, ...boss, ...inimigos };
