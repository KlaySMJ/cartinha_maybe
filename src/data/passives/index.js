// Ganchos disponíveis: onBattleStart, onTurnStart, onTurnEnd, onFirstDeath, onPlayCreature, atkBonus,
// onFoeCreature (o oponente jogou uma criatura) e onHeroHit (uma criatura sua feriu o herói inimigo),
// onCreatureIn (criatura sua entrou), onDeath (cada morte sua), onEquip, onBreak, onSmokeBlock,
// onArrowKill (uma flecha matou uma criatura), onJoin (qualquer criatura entrou do seu lado),
// onAnyDeath (cada morte, dos dois lados), onWeaken (uma maldição sua tirou ataque de uma criatura inimiga),
// onFoeAttack (o oponente atacou: quem, alvo) e onFoeTurnEnd.
// onCardKill (uma carta sua que chama g.cardKill matou uma criatura: id da carta).
// volley: a rajada da Arqueira, chamada por g.volley().
// sweep: dano que o golpe da arma do herói causa também às outras criaturas do oponente. face(side): desenho do ícone que muda durante a luta.
// onEquipped (uma criatura sua recebeu equipamento seu).
// cardLimit(side): quantas cartas o oponente joga antes de o turno dele acabar (0 = sem limite). mutes(side, oponente): a criatura que ele joga agora entra calada.
// armedKw: palavra-chave que o grupo tribe tem enquanto o herói estiver armado. spellProof: magias não afetam o herói.
// rise: vida com que ele se levanta na primeira vez que chega a 0. secret: aparece como "?" até acontecer.
// onRetreat (uma criatura sua recuou). terceiro: só depois de liberar o terceiro baralho. trackMore: opções a mais ao Rastrear; trackCoupon: desconto na primeira rastreada da luta.
// onDiscard(g, carta): você descartou uma carta por efeito, depois do Ao descartar dela.
// Valores diretos: coupon (desconto na primeira carta cara), rescue (cura com pouca vida), calmAttack, softAttack (dano a menos no herói ao atacar criatura), throwBonus, extraHp, extraCards, throwDur (durabilidade no primeiro arremesso do turno), extraMana (em todos os turnos, passa do limite), secondLife, echo.
import { cacador } from './cacador.js';
import { hacker } from './hacker.js';
import { shinobi } from './shinobi.js';
import { eghoul } from './eghoul.js';
import { gerais } from './gerais.js';
import { boss } from './boss.js';
import { inimigos } from './inimigos.js';

export const PASSIVES = { ...cacador, ...shinobi, ...hacker, ...eghoul, ...gerais, ...boss, ...inimigos };
