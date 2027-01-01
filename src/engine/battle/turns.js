import { t } from '../../idiomas/index.js';
import { anomalia } from '../../data/anomalias.js';
import { PASSIVES } from '../../data/passives/index.js';
import { LONG_FIGHT, MAX_MANA } from '../../data/config.js';
import { resolveDeaths } from './deaths.js';
import { choose } from './actions.js';
import { aoAcaso, bounce, ctx, damageHero, damageMany, draw, ESCOLHA_DE_CARTA, dropField, sendBack, summon, tickHeroPoison, tickPoison } from './effects.js';
import { emit } from './events.js';
import { def, other } from './queries.js';
import { pick } from '../rng.js';
import { improveWeapon, weaponTurnEnd, weaponTurnStart } from './weapons.js';

export function startTurn(b, s) {
  const side = b.sides[s];
  b.active = s; b.cut = b.encerrando = false;
  side.immune = false;
  side.turns++;
  side.maxMana = Math.min(MAX_MANA, side.maxMana + 1);
  side.mana = side.maxMana + side.passives.reduce((n, id) => n + (PASSIVES[id].extraMana || 0), 0);
  side.mana = Math.max(0, side.mana - side.manaDebt); side.manaDebt = 0; // Cheat de Mana
  for (const x of ['player', 'enemy']) { b.sides[x].lastHurt = !!b.sides[x].turn.hurt; b.sides[x].turn = {}; }
  side.cardsPlayed = side.creaturesPlayed = side.spellsPlayed = 0;
  b.sides.player.diedThisTurn = b.sides.enemy.diedThisTurn = false;
  b.sides.player.guardUsed = b.sides.enemy.guardUsed = false;
  for (const c of side.board) { c.attacked = false; c.sick = false; c.attacks = c.stone ? 0 : 1; }
  for (const x of ['player', 'enemy']) for (const c of b.sides[x].board) { c.used = false; if (c.zerado === s) delete c.zerado; } // Mestre Ji: até o próximo turno de quem zerou
  weaponTurnStart(side);
  if (side.power?.cooldown > 0) side.power.cooldown--;
  emit(b, 'turn', { side: s }, s === 'player' ? t('Seu turno {0}', side.turns) : t('Turno de {0}', side.name));
  if (side.charge) { const n = side.charge; side.charge = 0; side.noFace = true; improveWeapon(b, s, { temp: n }); } // Treino na Cachoeira
  const campos = [...side.fields]; // o que entrar em campo agora só começa a contar no próximo turno
  for (const id of side.passives) PASSIVES[id].onTurnStart?.(ctx(b, s));
  // Invocações marcadas (Turnê Mundial). Sem espaço, espera o próximo turno.
  side.agenda = side.agenda.filter(x => { x.turns = Math.max(0, x.turns - 1); return x.turns || !summon(b, s, x.id); });
  for (const f of campos) {
    if (b.winner || !side.fields.includes(f)) continue;
    def(f).onStart?.(ctx(b, s, { field: true, campo: f.uid }));
    if (f.turns !== null && --f.turns <= 0) dropField(b, s, f);
    resolveDeaths(b);
  }
  for (const c of [...b.sides[other(s)].board, ...side.board]) for (const q of [...c.equips]) if (q.by === s) def(q).onTick?.(ctx(b, s, { self: c.uid }));
  for (const c of [...side.board]) if (c.hp > 0 && !b.winner) def(c).onTurnStart?.(ctx(b, s, { self: c.uid }));
  resolveDeaths(b);
  if (!b.winner && s === 'player' && side.turns >= LONG_FIGHT) arrasta(b, side.turns);
  if (!b.winner && !(s === 'player' && side.turns === 1)) draw(b, s, anomalia(b).compra); // quem começa fica só com a mão inicial no primeiro turno
}
// Luta arrastada: os dois heróis se cansam, para nenhuma luta ficar sem fim. Empate é derrota.
function arrasta(b, turno) {
  if (turno === LONG_FIGHT) emit(b, 'banner', { text2: t('A luta se arrasta! 1 de dano nos dois heróis por turno.') });
  for (const x of ['enemy', 'player']) damageHero(b, x, 1);
  resolveDeaths(b); b.cut = false; // se o Rodolf levantar aqui, o turno que está começando segue
}
export function endTurn(b) {
  if (b.phase !== 'main' || b.winner) return;
  const s = b.active, side = b.sides[s];
  while (ESCOLHA_DE_CARTA.includes(b.escolha?.tipo)) { choose(b, aoAcaso(b)); if (b.winner || b.active !== s) return; } // obrigatória: sem resposta, sai ao acaso
  if (b.escolha && !b.escolha.tipo) side.deck.push(...b.escolha.cartas); // encerrou sem escolher: só as da Entrevista são do baralho
  b.escolha = null; b.fila = [];
  // onClose (campo): efeito de fim de turno que pede uma escolha. O turno espera a resposta, e choose volta para cá (cutTurn).
  if (!b.fechando) { b.fechando = true; for (const f of [...side.fields]) def(f).onClose?.(ctx(b, s, { field: true })); resolveDeaths(b); if (b.escolha || b.winner) return; }
  b.fechando = false; b.encerrando = true; // daqui em diante, nenhuma escolha abre
  for (const c of side.hand) delete c.menosTurno;
  side.spellDiscount = 0; side.copyNext = false; if (side.turn.desconto) side.discount = 0; // Resumo do Resumo: só vale no turno
  for (const x of ['player', 'enemy']) for (const c of b.sides[x].board) { c.tempAtk = 0; c.tempKw = []; c.noHero = false; if (x === s && c.stone && !--c.stone) c.sono = ''; }
  if (side.heroStone) side.heroStone--;
  weaponTurnEnd(side);
  for (const id of side.passives) PASSIVES[id].onTurnEnd?.(ctx(b, s));
  for (const c of [...side.board]) if (c.home) sendBack(b, c.uid); // criatura roubada volta no fim do turno
  for (const c of [...side.board]) if (c.hp > 0) def(c).onTurnEnd?.(ctx(b, s, { self: c.uid }));
  for (const f of [...side.fields]) def(f).onEnd?.(ctx(b, s, { field: true }));
  for (const f of [...b.sides[other(s)].fields]) def(f).onFoeEnd?.(ctx(b, other(s), { field: true }));
  tickHeroPoison(b, other(s)); // antes das passivas: conta como dano que ele sofreu neste turno
  resolveDeaths(b);
  if (b.winner) return;
  for (const id of b.sides[other(s)].passives) PASSIVES[id].onFoeTurnEnd?.(ctx(b, other(s)));
  tickPoison(b, other(s)); // o Veneno nas criaturas do oponente age no fim do seu turno
  resolveDeaths(b);
  if (!b.winner) for (const x of ['player', 'enemy']) for (const uid of b.sides[x].returning.splice(0)) ctx(b, x, { self: uid }).recall();
  if (!b.winner) viraAnomalia(b, s);
  if (!b.winner) startTurn(b, other(s));
}
// O que a anomalia faz no fim do turno do lado s.
function viraAnomalia(b, s) {
  const { escorrega, cada } = anomalia(b), mesa = [...b.sides.player.board, ...b.sides.enemy.board].filter(c => c.hp > 0);
  if (!mesa.length) return;
  if (escorrega) { emit(b, 'anomalia'); damageMany(b, [pick(b, mesa).uid], escorrega); resolveDeaths(b); }
  if (cada && s === 'enemy' && b.sides.enemy.turns % cada === 0) { emit(b, 'anomalia', { abre: true }, t('{0}: todas as criaturas voltaram.', anomalia(b).nome)); for (const c of mesa) bounce(b, c.uid); resolveDeaths(b); }
}

