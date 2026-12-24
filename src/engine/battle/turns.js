import { PASSIVES } from '../../data/passives/index.js';
import { MAX_MANA } from '../../data/config.js';
import { checkEnd, resolveDeaths } from './deaths.js';
import { clearField, ctx, draw } from './effects.js';
import { emit } from './events.js';
import { def, other } from './queries.js';
import { weaponTurnEnd, weaponTurnStart } from './weapons.js';

export function startTurn(b, s) {
  const side = b.sides[s];
  b.active = s;
  side.turns++;
  side.maxMana = Math.min(MAX_MANA, side.maxMana + 1);
  side.mana = side.maxMana + (side.turns === 1 ? side.passives.reduce((n, id) => n + (PASSIVES[id].firstTurnMana || 0), 0) : 0);
  side.cardsPlayed = side.creaturesPlayed = side.spellsPlayed = 0;
  b.sides.player.diedThisTurn = b.sides.enemy.diedThisTurn = false;
  b.sides.player.guardUsed = b.sides.enemy.guardUsed = false;
  for (const c of side.board) { c.sick = false; c.attacks = 1; }
  weaponTurnStart(side);
  if (side.power?.cooldown > 0) side.power.cooldown--;
  emit(b, 'turn', { side: s }, s === 'player' ? `Seu turno ${side.turns}` : `Turno de ${side.name}`);
  for (const id of side.passives) PASSIVES[id].onTurnStart?.(ctx(b, s));
  if (side.field) {
    def(side.field).onStart?.(ctx(b, s));
    if (side.field.turns !== null && --side.field.turns <= 0) clearField(b, s);
    resolveDeaths(b);
  }
  for (const c of [...b.sides[other(s)].board, ...side.board]) if (c.equip?.by === s) def(c.equip).onTick?.(ctx(b, s, { self: c.uid }));
  resolveDeaths(b);
  if (!b.winner) draw(b, s);
}
export function endTurn(b) {
  if (b.phase !== 'main' || b.winner) return;
  const s = b.active, side = b.sides[s];
  if (side.pending) throw new Error(side.pending.text);
  side.spellDiscount = 0; side.copyNext = false;
  for (const x of ['player', 'enemy']) for (const c of b.sides[x].board) { c.tempAtk = 0; c.tempKw = []; }
  weaponTurnEnd(side);
  for (const id of side.passives) PASSIVES[id].onTurnEnd?.(ctx(b, s));
  checkEnd(b);
  if (!b.winner) startTurn(b, other(s));
}

