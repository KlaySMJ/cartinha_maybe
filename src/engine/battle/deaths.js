// Mortes, efeitos de "Ao morrer" e fim da luta.
import { t } from '../../idiomas/index.js';
import { MAX_MANA } from '../../data/config.js';
import { PASSIVES } from '../../data/passives/index.js';
import { ativa, ctx, draw, heal, removeEquip, sweepBoards, syncHorda } from './effects.js';
import { emit } from './events.js';
import { def, isToken, other } from './queries.js';
import { growTusks } from './weapons.js';

// Avisa cada criatura na primeira vez que ela sofre dano, mesmo que morra.
function firstHurt(b) {
  for (const s of ['player', 'enemy']) for (const c of [...b.sides[s].board]) if (c.hurt && !c.hurtDone && !b.winner) { c.hurtDone = true; def(c).onHurt?.(ctx(b, s, { self: c.uid })); }
}
export function resolveDeaths(b) {
  while (!b.winner) {
    firstHurt(b);
    if (b.winner) break;
    const dead = [b.active, other(b.active)].flatMap(s => b.sides[s].board.filter(c => c.hp <= 0 || c.doomed));
    if (!dead.length) break;
    emit(b, 'death', { uids: dead.map(c => c.uid) }, t(dead.length > 1 ? '{0} morreram.' : '{0} morreu.', dead.map(c => def(c).name).join(', ')));
    for (const s of ['player', 'enemy']) b.sides[s].board = b.sides[s].board.filter(c => !dead.includes(c));
    syncHorda(b);
    const equips = new Map(dead.map(c => [c, c.equips]));
    for (const c of dead) {
      c.equipada = c.equips.some(q => q.by === c.owner); // para quem reage à morte de uma criatura equipada
      removeEquip(b, c);
      if (!isToken(c)) { const dono = b.sides[c.home || c.owner]; dono.discard.push({ uid: c.uid, id: c.id }); dono.lastDead = c.uid; }
    }
    for (const c of dead) {
      const s = c.home || c.owner, side = b.sides[s], grupo = def(c).tribe;
      side.fallenIds.push(c.id); side.turn.mortes = (side.turn.mortes || 0) + 1;
      if (grupo) { side.fallen[grupo] = (side.fallen[grupo] || 0) + 1; side.graves.push(c.id); }
      if (!side.diedThisTurn) {
        side.diedThisTurn = true;
        for (const id of side.passives) PASSIVES[id].onFirstDeath?.(ctx(b, s));
      }
      for (const id of side.passives) PASSIVES[id].onDeath?.(ctx(b, s, { self: c.uid }), c);
      if (c.sacrificed && def(c).offer) { const g = ctx(b, s, { self: c.uid }); def(c).offer.use(g); g.draw(1); } // toda Oferenda também compra 1 carta
      def(c).onDeath?.(ctx(b, s, { self: c.uid, near: c.slot }), c);
      for (const eq of equips.get(c)) def(eq).onDeath?.(ctx(b, s, { self: c.uid, near: c.slot, equip: eq }));
      for (const ally of [...side.board]) if (!dead.includes(ally)) def(ally).onAllyDeath?.(ctx(b, s, { self: ally.uid, near: c.slot }), c);
      const rival = b.sides[other(s)];
      for (const x of [...rival.board]) if (!dead.includes(x)) def(x).onFoeDeath?.(ctx(b, other(s), { self: x.uid }), c);
      for (const f of [...side.fields]) def(f).onAllyDeath?.(ctx(b, s, { field: true }));
      for (const x of ['player', 'enemy']) for (const id of b.sides[x].passives) PASSIVES[id].onAnyDeath?.(ctx(b, x), c);
    }
  }
  checkEnd(b);
}
export function checkEnd(b) {
  if (b.winner) return;
  const p = b.sides.player, life = p.passives.map(id => PASSIVES[id].secondLife).find(Boolean);
  if (p.hp <= 0 && life && !p.once.secondLife) {
    p.once.secondLife = true; p.hp = life;
    emit(b, 'banner', { text2: t('Segunda chance!'), side: 'player' }, t('Você: voltou com {0} de vida.', life)); ativa(b, 'player', p.passives.find(id => PASSIVES[id].secondLife));
  }
  const kit = p.passives.map(id => PASSIVES[id].rescue).find(Boolean);
  if (kit && p.hp > 0 && p.hp <= kit.ate && !p.once.kit) { p.once.kit = true; heal(b, 'player', kit.cura); ativa(b, 'player', p.passives.find(id => PASSIVES[id].rescue)); }
  if (b.sides.player.hp <= 0) finish(b, 'enemy', 'vida'); // empate também é derrota
  else if (b.sides.enemy.hp <= 0 && rise(b)) return;
  else if (b.sides.enemy.hp <= 0) finish(b, 'player', 'vida');
  else { partem(b); enfurece(b); }
}
// Chefe Enfurecido (contrato SS): uma vez por luta, com metade da vida ou menos.
function enfurece(b) {
  const e = b.sides.enemy;
  if (!b.regras?.includes('plantao') || e.once.furia || e.hp > Math.floor(e.maxHp / 2)) return;
  e.once.furia = true; e.maxMana = Math.min(MAX_MANA, e.maxMana + 1);
  emit(b, 'furia', {}, t('{0} se enfureceu: comprou 2 cartas e ganhou 1 de mana máxima.', e.name)); draw(b, 'enemy', 2);
}
// Rodolf: a coroa se parte com dois terços e com um terço da vida. A fase não volta, mesmo que ele se cure.
function partem(b) {
  const e = b.sides.enemy, aviso = e.passives.map(id => PASSIVES[id].crown).find(Boolean);
  if (!aviso || e.once.rise) return;
  const fase = e.hp <= Math.floor(e.maxHp / 3) ? 2 : e.hp <= Math.floor(e.maxHp * 2 / 3) ? 1 : 0;
  if (fase <= (e.fase || 0)) return;
  e.fase = fase; emit(b, 'crown', { fase, texto: aviso[fase - 1] }, `${e.name}: ${aviso[fase - 1]}`);
}
// Passiva secreta do Rodolf: levanta como javali, limpa a mesa sem ativar Ao morrer e encerra o turno do jogador.
function rise(b) {
  const e = b.sides.enemy, vida = e.passives.map(id => PASSIVES[id].rise).find(Boolean);
  if (!vida || e.once.rise) return false;
  emit(b, 'fall', {}, t('{0} caiu.', e.name));
  sweepBoards(b); growTusks(b, 'enemy'); e.once.rise = true; e.fase = 2;
  e.hp = e.maxHp = vida; e.heroStone = 0; e.poison = 0;
  if (b.active === 'player') b.cut = true;
  emit(b, 'rise', {}, t('{0} se levantou como um javali, com {1} de vida.', e.name, vida));
  draw(b, 'player', 2); // último fôlego
  return true;
}
export function finish(b, winner, reason) {
  if (b.winner) return;
  b.winner = winner; b.endReason = reason; b.phase = 'over';
  emit(b, 'end', { winner });
}

