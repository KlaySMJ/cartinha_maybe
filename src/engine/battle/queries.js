// Perguntas sobre o estado. Nada aqui altera a luta.
import { t } from '../../idiomas/index.js';
import { anomalia } from '../../data/anomalias.js';
import { CARDS } from '../../data/cards/index.js';
import { poderDe } from '../../data/classes/index.js';
import { voltavel } from '../../data/classes/eghoul.js';
import { PASSIVES } from '../../data/passives/index.js';
import { SLOTS } from '../../data/config.js';
import { ctx } from './effects.js';

export const other = s => (s === 'player' ? 'enemy' : 'player');
// Criatura calada (c.mute, da Guerreira Blá-Blá-Blá): só sobram nome, ataque e vida. Nenhum efeito escrito na carta vale.
const CALADAS = {};
const calada = id => CALADAS[id] ??= (({ type, name, icon, cost, atk, hp, token, tribute, tribe, arch, special, fine }) => ({ type, name, icon, cost, atk, hp, token, tribute, tribe, arch, special, fine, kw: [], text: '', mute: true }))(CARDS[id]);
export const def = c => (c.mute ? calada(c.id) : CARDS[c.id]);
// Quantas cartas o lado s pode jogar neste turno antes que ele acabe, ou 0 se não há limite.
export const cardLimit = (b, s) => b.sides[other(s)].passives.map(id => PASSIVES[id].cardLimit?.(b.sides[other(s)])).find(Boolean) || 0;
export const isToken = c => !!(c.token || def(c).token); // ficha ou cópia: some ao sair de campo
export const find = (b, uid) => b.sides.player.board.find(c => c.uid === uid) || b.sides.enemy.board.find(c => c.uid === uid) || null;

// Colunas (0 a 2) onde uma criatura pode entrar; as tributadas contam como livres.
export function openSlots(b, s, tributes = []) {
  const side = b.sides[s], taken = side.board.filter(c => !tributes.includes(c.uid)).map(c => c.slot);
  return Array.from({ length: SLOTS }, (_, i) => i).filter(i => i !== side.reserved && !taken.includes(i));
}

// Arma de verdade: as presas do javali não contam.
export const armed = side => !!side.weapon && !def(side.weapon).forever;
// Rei dos Porcos: a partir da fase marcada, e até o fim, o grupo do Rodolf tem a palavra-chave enquanto ele tiver uma arma. Aqui as presas do javali contam.
export const hordeKw = (side, d, kw) => !!d.tribe && !!side.weapon && side.passives.some(id => { const h = PASSIVES[id].hordeKw; return h?.kw === kw && h.tribe === d.tribe && (side.fase || 0) >= h.fase; });
const auraKw = (b, c, kw) => hordeKw(b.sides[c.owner], def(c), kw);
// Vilão Principal: a partir da fase marcada, magias, comuns ou de campo, não afetam o herói desse lado.
export const spellProof = (b, s) => b.sides[s].passives.some(id => PASSIVES[id].spellProof <= (b.sides[s].fase || 0));
export function hasKw(b, c, kw) {
  if (kw === 'Investida' && hasKw(b, c, 'Ímpeto')) return true; // Ímpeto inclui a Investida
  return !!(anomalia(b).kw === kw || auraKw(b, c, kw) || def(c).kw?.includes(kw) || c.kw.includes(kw) || c.tempKw.includes(kw) || c.equips.some(q => def(q).kw?.includes(kw)));
}
// Dano que a criatura sofre em combate com outra criatura.
export const combatDamage = (c, n) => (def(c).frail ? n * 2 : n);
export function getAtk(b, c) {
  const side = b.sides[c.owner];
  if (c.zerado) return 0; // Mestre Ji
  // Todos os equipamentos somam. Uma maldição que fixa o ataque vale mais que qualquer bônus que não seja do turno; com duas, vale a menor.
  let fixo, eq = 0;
  for (const q of c.equips) { const d = def(q); eq += d.atk || 0; if (d.setAtk !== undefined) fixo = Math.min(fixo ?? d.setAtk, d.setAtk); }
  if (fixo !== undefined) return Math.max(0, fixo + c.tempAtk);
  const has = kw => hasKw(b, c, kw);
  let a = c.atk + c.tempAtk + eq + (def(c).extraAtk?.(side, c) || 0);
  for (const f of side.fields) a += def(f).atkBonus?.(has) || 0;
  for (const f of b.sides[other(c.owner)].fields) a += def(f).foeAtk || 0;
  for (const id of side.passives) a += PASSIVES[id].atkBonus?.(has) || 0;
  return Math.max(0, a);
}
// Desconto que vale uma vez por luta, na primeira carta com o custo impresso mínimo.
export const couponFor = (side, id, d) => { const q = PASSIVES[id].coupon; return !!q && !side.once[id] && d.cost >= q.min && (!q.magia || !['criatura', 'arma'].includes(d.type)); };
// Carteirinha do Parque: desconto na primeira criatura rastreada jogada na luta.
export const trackCoupon = side => (side.once.rastreada ? 0 : side.passives.reduce((n, id) => n + (PASSIVES[id].trackCoupon || 0), 0));
export function getCost(b, s, card) {
  const side = b.sides[s], d = def(card);
  let cost = d.cost - (card.menos || 0) - (card.menosTurno || 0);
  if (d.type === 'criatura') cost -= side.discount + (d.saving?.(side) || 0) + (card.cap ? (side.capNext?.menos || 0) - 1 : 0) + (card.rast ? trackCoupon(side) : 0) + (side.creaturesPlayed ? 0 : side.fields.reduce((n, f) => n + (def(f).firstCreature || 0), 0)); // capturada custa 1 a mais
  else {
    cost -= side.spellDiscount + (d.type === 'arma' ? 0 : side.hex);
    for (const src of [...side.board.map(def), ...side.passives.map(id => PASSIVES[id])]) cost -= src.spellSaving?.(side) || 0;
  }
  for (const id of side.passives) if (couponFor(side, id, d)) cost -= PASSIVES[id].coupon.menos;
  if (side.cardsPlayed === 0) cost -= anomalia(b).menos || 0;
  if (side.cardsPlayed === 0) for (const f of b.sides[other(s)].fields) cost += def(f).toll || 0;
  return Math.max(0, cost);
}
// d: a carta que vai mirar. Magia não pode escolher um herói imune a magias.
// Alvos de Captura: criatura inimiga com até essa vida.
export const LIMITE = { captura2: 2, captura4: 4 };
export function validTargets(b, s, spec, d) {
  const mine = b.sides[s].board.map(c => c.uid), foes = b.sides[other(s)].board.map(c => c.uid);
  if (LIMITE[spec]) return b.sides[other(s)].board.filter(c => c.hp > 0 && c.hp <= LIMITE[spec]).map(c => c.uid);
  if (spec === 'envenenada') return b.sides[other(s)].board.filter(c => c.poison > 0).map(c => c.uid);
  if (spec === 'aliado') return [...mine, 'hero:' + s]; // criatura sua ou o seu herói
  if (spec === 'inimigo') return ['magia', 'campo'].includes(d?.type) && spellProof(b, other(s)) ? foes : [...foes, 'hero:' + other(s)]; // criatura ou herói
  return spec === 'aliada' ? mine : spec === 'inimiga' ? foes : [...mine, ...foes];
}
// needsPile: cartas exigidas no descarte. n: quantas; criatura: só as que podem ser invocadas, com custo até max; dele: no descarte do oponente.
export const pilhaServe = (b, s, d) => { const q = d.needsPile; return !q || b.sides[q.dele ? other(s) : s].discard.filter(c => !q.criatura || voltavel(c, q.max)).length >= (q.n || 1); };
const faltaPilha = ({ n = 1, criatura, max, dele }) => (criatura ? (max ? (dele ? t('Nenhuma criatura de custo {0} ou menos no descarte do inimigo.', max) : t('Nenhuma criatura de custo {0} ou menos no seu descarte.', max)) : t('Nenhuma criatura no seu descarte.')) : dele ? t('Precisa de {0} {0|carta|cartas} no descarte do inimigo.', n) : t('Precisa de {0} {0|carta|cartas} no seu descarte.', n));
// Devolve '' se a carta pode ser jogada, ou o motivo de não poder.
export function whyNotPlay(b, s, uid) {
  const side = b.sides[s], card = side.hand.find(c => c.uid === uid);
  if (b.phase !== 'main' || b.winner || b.active !== s) return t('Não é a sua vez.');
  if (b.escolha) return t('Escolha uma carta primeiro.');
  if (!card) return t('A carta não está na mão.');
  const d = def(card);
  if (d.type === 'arma' && side.weapon && def(side.weapon).forever) return t('Javali não segura arma.');
  if (getCost(b, s, card) > side.mana) return t('Mana insuficiente.');
  if (d.type === 'criatura') {
    if (d.tribute && side.board.length < d.tribute) return t('Precisa de {0} {0|criatura sua|criaturas suas} para o tributo.', d.tribute);
    if (!d.tribute && side.board.length >= SLOTS) return t('Sua mesa está cheia.');
  } else {
    for (const spec of d.target || []) if (!validTargets(b, s, spec, d).length) return LIMITE[spec] ? t('Precisa de uma criatura inimiga com até {0} de vida.', LIMITE[spec]) : spec === 'envenenada' ? t('Precisa de uma criatura inimiga com Veneno.') : spec === 'aliada' ? t('Precisa de uma criatura sua em campo.') : t('Precisa de uma criatura inimiga em campo.');
    if (d.needsSpace && side.board.length >= SLOTS) return t('Sua mesa está cheia.');
    if (d.needsSmoke && !side.smoke) return t('Você não tem Fumaça.');
    if (d.needsFoeCreature && !b.sides[other(s)].board.length) return t('Precisa de uma criatura inimiga em campo.');
    if (d.needsFoeHand && !b.sides[other(s)].hand.length) return t('O inimigo está sem cartas na mão.');
    if (d.needsDeck && !side.deck.some(c => c.id === d.needsDeck)) return t('Não há {0} no seu baralho.', def({ id: d.needsDeck }).name);
    if (d.needsScripts && !side.scripts) return t('Você ainda não jogou um Script Pronto nesta luta.');
    if (d.needsFallen && !side.fallenIds.length) return t('Nenhuma criatura sua morreu ainda.');
    if (d.needsCaught && !side.caught) return t('Você ainda não capturou ninguém nesta luta.');
    if (d.needsTracked && !side.ultimaRast) return t('Você ainda não jogou uma criatura rastreada nesta luta.');
    if (d.needsAlly && side.board.length < d.needsAlly) return d.needsAlly > 1 ? t('Precisa de {0} criaturas suas em campo.', d.needsAlly) : t('Precisa de uma criatura sua em campo.');
    if (!pilhaServe(b, s, d)) return faltaPilha(d.needsPile);
    if (d.needsDead && !side.lastDead) return t('Nenhuma criatura morreu ainda.');
  }
  return '';
}
// A Cobra está escondida no próprio barril (side.barrel é a vida dele). Todo dano nela pega no barril, que pode ser atacado mesmo com a mesa cheia.
export const hidden = (b, s) => b.sides[s].barrel > 0;
// Magia de campo que impede a criatura de atacar, ou ''.
export function heldBy(b, c) {
  const f = b.sides[other(c.owner)].fields.find(x => c.hp <= (def(x).drown || 0));
  return f ? def(f).name : '';
}
export function canAttack(b, c) {
  return !b.winner && b.phase === 'main' && b.active === c.owner && c.attacks > 0 && !c.stone && (!c.sick || hasKw(b, c, 'Investida')) && getAtk(b, c) > 0 && !heldBy(b, c);
}
export function attackTargets(b, c) {
  const foe = other(c.owner), list = b.sides[foe].board.map(x => x.uid);
  if (!c.noHero && (!list.length || hidden(b, foe) || anomalia(b).livre || hasKw(b, c, 'Ímpeto'))) list.push('hero:' + foe);
  return list;
}
export function whyNotPower(b) {
  const p = b.sides.player, pw = poderDe(b.cls, b.poder);
  if (b.active !== 'player' || b.winner || b.phase !== 'main') return t('Não é a sua vez.');
  if (b.escolha) return t('Escolha uma carta primeiro.');
  if (p.power.progress < pw.req) return t('Falta cumprir o requisito: {0}/{1}.', p.power.progress, pw.req);
  if (p.power.cooldown > 0) return t('Em recarga: {0} {0|turno|turnos}.', p.power.cooldown);
  return pw.whyNot?.(ctx(b, 'player')) || '';
}
