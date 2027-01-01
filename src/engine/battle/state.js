// Criação do estado da luta. É só dados: dá para clonar, salvar e simular.
import { t } from '../../idiomas/index.js';
import { ANOMALIAS, anomalia } from '../../data/anomalias.js';
import { CARDS } from '../../data/cards/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { PLANTAO_ANTES } from '../../data/contratos.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { ENEMY_EXTRA_MANA, playerHp, START_HAND } from '../../data/config.js';
import { shuffle } from '../rng.js';
import { ctx, summon } from './effects.js';
import { emit } from './events.js';
import { startTurn } from './turns.js';
import { weaponState } from './weapons.js';

// Um id errado para na criação da luta, dizendo de quem é: sem isso, o erro só aparece longe da causa (foi assim com as passivas do Rodolf).
const exige = (tabela, tipo, id, onde) => { if (!Object.hasOwn(tabela, id)) throw new Error(`${tipo} "${id}" não existe (${onde}).`); return tabela[id]; };

function makeSide(b, id, name, baseHp, ids, passives) {
  for (const p of passives) exige(PASSIVES, 'Passiva', p, `passivas de ${name}`);
  for (const i of ids) exige(CARDS, 'Carta', i, `baralho de ${name}`);
  const sum = key => passives.reduce((n, p) => n + (PASSIVES[p][key] || 0), 0);
  const hp = baseHp + sum('extraHp');
  const deck = shuffle(b, ids.map(i => ({ uid: b.nextUid++, id: i })));
  return {
    id, name, hp, maxHp: hp, mana: 0, maxMana: 0, turns: 0, resets: 0,
    hand: deck.splice(0, START_HAND + sum('extraCards')), deck, board: [], discard: [], fields: [], passives: [...passives],
    discount: 0, spellDiscount: 0, copyNext: false, immune: false, encore: false, fase: 0, once: {}, turn: {}, glare: false, stress: 0, heroStone: 0, guardUsed: false, nextBuff: null, reserved: null, diedThisTurn: false,
    cardsPlayed: 0, creaturesPlayed: 0, spellsPlayed: 0, lastDead: null, returning: [], manaDebt: 0, fallen: {}, graves: [], tally: 0, hex: 0, fallenIds: [], caught: null, charge: 0, pawBonus: 0, pawKill: false, nextHp: 0, nextOf: {}, agenda: [], shield: 0, spellNull: 0, arrows: 0, scripts: 0, magias: 0, capNext: null, pecas: 0, rastreadas: 0, ultimaRast: null, rastNext: null, descartadas: 0, dourada: false, mines: 0, lastSpell: null, barrel: 0, poison: 0, item: null, lastHurt: false, power: null, ativou: {}, tresFas: false,
    ...weaponState(),
  };
}

// Vida do chefe com as características do contrato. A tela de missão mostra este número.
export const vidaDoChefe = (id, caracteristicas = []) => ENEMIES[id].hp + (caracteristicas.includes('vida') ? 3 : 0);

export function createBattle({ deck, enemyId, passives = [], cls = 'cacador', seed = 1, bonusHp = 0, novas = false, terceiras = false, descobertas = [], poder = null, caracteristicas = [], anomalia: fora = null, promovida = null, record = false }) {
  exige(ENEMIES, 'Inimigo', enemyId, 'criação da luta'); exige(CLASSES, 'Classe', cls, 'criação da luta');
  if (fora) exige(ANOMALIAS, 'Anomalia', fora, 'criação da luta');
  const b = { rng: seed | 0, nextUid: 1, entered: 0, phase: 'mulligan', active: 'player', winner: null, endReason: '', enemyId, cls, novas, terceiras, descobertas, poder, escolha: null, fila: [], fechando: false, encerrando: false, regras: caracteristicas, anomalia: fora, record, events: [], sides: {} };
  const e = ENEMIES[enemyId], regra = k => caracteristicas.includes(k); // Características da Guilda, em data/contratos.js
  const enemyDeck = Object.entries(e.deck).flatMap(([id, n]) => Array(n).fill(id));
  b.sides.player = makeSide(b, 'player', t('Você'), playerHp(e.round) + bonusHp - (regra('fragil') ? 3 : 0), deck, [CLASSES[cls].passive, ...passives]);
  b.sides.enemy = makeSide(b, 'enemy', e.name, vidaDoChefe(enemyId, caracteristicas), enemyDeck, [...(e.passives || (e.passive ? [e.passive] : [])), ...(promovida ? [promovida] : [])]); // promovida: a passiva do Chefe Promovido
  b.sides.enemy.maxMana = ENEMY_EXTRA_MANA; for (const s of ['player', 'enemy']) b.sides[s].maxMana += anomalia(b).mana || 0;
  if (regra('carta')) b.sides.enemy.hand.push(b.sides.enemy.deck.shift());
  b.sides.player.power = { progress: 0, cooldown: 0 };
  return b;
}

export function newCreature(card, owner) {
  const d = CARDS[card.id];
  return { uid: card.uid, id: card.id, owner, slot: null, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: true, attacks: 1, ...(card.rast && { rast: true }), ...(card.copia && { copia: true, token: true }) }; // copia: cópia do Cerberuszinho, que some ao morrer
}

export function mulligan(b, uids) {
  if (b.phase !== 'mulligan') throw new Error(t('A troca inicial já aconteceu.'));
  const p = b.sides.player;
  const out = p.hand.filter(c => uids.includes(c.uid));
  p.hand = p.hand.filter(c => !uids.includes(c.uid));
  p.hand.push(...p.deck.splice(0, out.length));
  p.deck = shuffle(b, [...p.deck, ...out]);
  b.phase = 'main';
  emit(b, 'deal'); // a mão é distribuída antes de qualquer efeito de início de luta
  if (b.anomalia) emit(b, 'anomalia', { abre: true }, t('Anomalia: {0}.', anomalia(b).nome));
  for (const s of ['player', 'enemy']) for (const id of b.sides[s].passives) PASSIVES[id].onBattleStart?.(ctx(b, s));
  const r = ENEMIES[b.enemyId].round; if ((b.regras?.includes('plantao') && r >= 6) || (b.regras?.includes('fas') && PLANTAO_ANTES.includes(r))) dePlantao(b);
  startTurn(b, 'player');
}
// Chefe de Plantão e Casa Cheia: uma criatura barata do baralho dele já começa em campo.
function dePlantao(b) {
  const { deck } = b.sides.enemy, i = deck.findIndex(c => { const d = CARDS[c.id]; return d.type === 'criatura' && d.cost <= 3 && !d.tribute; });
  if (i >= 0) { const [card] = deck.splice(i, 1); summon(b, 'enemy', card.id, { card }); }
}
