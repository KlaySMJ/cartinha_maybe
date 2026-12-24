// Mortes, efeitos de "Ao morrer" e fim da luta.
import { PASSIVES } from '../../data/passives/index.js';
import { ctx, removeEquip } from './effects.js';
import { emit } from './events.js';
import { def, other } from './queries.js';

export function resolveDeaths(b) {
  while (!b.winner) {
    const dead = [b.active, other(b.active)].flatMap(s => b.sides[s].board.filter(c => c.hp <= 0 || c.doomed));
    if (!dead.length) break;
    emit(b, 'death', { uids: dead.map(c => c.uid) }, dead.map(c => def(c).name).join(', ') + (dead.length > 1 ? ' morreram.' : ' morreu.'));
    for (const s of ['player', 'enemy']) b.sides[s].board = b.sides[s].board.filter(c => !dead.includes(c));
    const equips = new Map(dead.map(c => [c, c.equip]));
    for (const c of dead) {
      removeEquip(b, c);
      if (!def(c).token) { b.sides[c.owner].discard.push({ uid: c.uid, id: c.id }); b.sides[c.owner].lastDead = c.uid; }
    }
    for (const c of dead) {
      const side = b.sides[c.owner], eq = equips.get(c);
      if (!side.diedThisTurn) {
        side.diedThisTurn = true;
        for (const id of side.passives) PASSIVES[id].onFirstDeath?.(ctx(b, c.owner));
      }
      if (c.sacrificed) def(c).offer?.use(ctx(b, c.owner, { self: c.uid }));
      def(c).onDeath?.(ctx(b, c.owner, { self: c.uid, near: c.slot }));
      if (eq) def(eq).onDeath?.(ctx(b, c.owner, { self: c.uid, near: c.slot }));
      for (const ally of [...side.board]) if (!dead.includes(ally)) def(ally).onAllyDeath?.(ctx(b, c.owner, { self: ally.uid }));
      if (side.field) def(side.field).onAllyDeath?.(ctx(b, c.owner));
    }
  }
  checkEnd(b);
}
export function checkEnd(b) {
  if (b.winner) return;
  if (b.sides.player.hp <= 0) finish(b, 'enemy', 'vida'); // empate também é derrota
  else if (b.sides.enemy.hp <= 0) finish(b, 'player', 'vida');
}
export function finish(b, winner, reason) {
  if (b.winner) return;
  b.winner = winner; b.endReason = reason; b.phase = 'over';
  emit(b, 'end', { winner });
}

