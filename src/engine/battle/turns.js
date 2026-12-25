import { PASSIVES } from '../../data/passives/index.js';
import { MAX_MANA } from '../../data/config.js';
import { resolveDeaths } from './deaths.js';
import { clearField, ctx, draw } from './effects.js';
import { emit } from './events.js';
import { def, other } from './queries.js';
import { weaponTurnEnd, weaponTurnStart } from './weapons.js';

export function startTurn(b, s) {
  const side = b.sides[s];
  b.active = s;
  side.immune = false;
  side.turns++;
  side.maxMana = Math.min(MAX_MANA, side.maxMana + 1);
  side.mana = side.maxMana + (side.turns === 1 ? side.passives.reduce((n, id) => n + (PASSIVES[id].firstTurnMana || 0), 0) : 0) + side.passives.filter(id => side.turns <= (PASSIVES[id].earlyMana || 0)).length;
  side.mana = Math.max(0, side.mana - side.manaDebt); side.manaDebt = 0; // Cheat de Mana
  for (const x of ['player', 'enemy']) b.sides[x].turn = {};
  side.cardsPlayed = side.creaturesPlayed = side.spellsPlayed = 0;
  b.sides.player.diedThisTurn = b.sides.enemy.diedThisTurn = false;
  b.sides.player.guardUsed = b.sides.enemy.guardUsed = false;
  for (const c of side.board) { c.sick = false; c.attacks = c.stone ? 0 : 1; }
  for (const x of ['player', 'enemy']) for (const c of b.sides[x].board) c.used = false;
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
  side.spellDiscount = 0; side.copyNext = false;
  for (const x of ['player', 'enemy']) for (const c of b.sides[x].board) { c.tempAtk = 0; c.tempKw = []; if (x === s && c.stone) c.stone--; }
  if (side.heroStone) side.heroStone--;
  weaponTurnEnd(side);
  for (const id of side.passives) PASSIVES[id].onTurnEnd?.(ctx(b, s));
  for (const id of b.sides[other(s)].passives) PASSIVES[id].onFoeTurnEnd?.(ctx(b, other(s)));
  resolveDeaths(b);
  if (!b.winner) for (const x of ['player', 'enemy']) for (const uid of b.sides[x].returning.splice(0)) ctx(b, x, { self: uid }).recall();
  if (!b.winner) startTurn(b, other(s));
}

