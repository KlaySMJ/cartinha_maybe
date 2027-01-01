// O que um lado pode fazer no seu turno.
import { t } from '../../idiomas/index.js';
import { anomalia } from '../../data/anomalias.js';
import { poderDe } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { resolveDeaths } from './deaths.js';
import { ativa, attach, autoSlot, bounce, countForPower, ctx, damageHero, embora, enter, ESCOLHA_DE_CARTA, escolhido, foeAttacked, guard, heroHit, joined, proximaEscolha, putField, revenge, soak, summon, trap } from './effects.js';
import { emit } from './events.js';
import { attackTargets, canAttack, cardLimit, combatDamage, couponFor, def, find, getAtk, getCost, hasKw, isToken, openSlots, other, trackCoupon, validTargets, whyNotPlay, whyNotPower } from './queries.js';
import { HAND_LIMIT } from '../../data/config.js';
import { pick } from '../rng.js';
import { newCreature } from './state.js';
import { endTurn } from './turns.js';
import { equipWeapon, heroAttack, offer } from './weapons.js';

const COPY_MAX_COST = 3; // custo impresso máximo da magia que pode ser copiada

// slot: coluna escolhida para a criatura. Sem ela, usa a do primeiro tributo ou a livre mais à esquerda.
export function playCard(b, s, uid, { tributes = [], targets = [], slot } = {}) {
  const why = whyNotPlay(b, s, uid);
  if (why) throw new Error(why);
  const side = b.sides[s], card = side.hand.find(c => c.uid === uid), d = def(card);
  const isCreature = d.type === 'criatura';
  let menos = 0; // dano a menos da magia, pelo Gato Preto
  if (new Set(tributes).size !== (d.tribute || 0) || tributes.some(t => !side.board.some(c => c.uid === t))) throw new Error(t('Tributo inválido.'));
  (d.target || []).forEach((spec, i) => {
    const valid = validTargets(b, s, spec, d);
    if (isCreature && !valid.length) return;
    if (!valid.includes(targets[i])) throw new Error(t('Alvo inválido.'));
  });
  if (d.distintos && new Set(targets).size !== targets.length) throw new Error(t('Alvo inválido.'));
  if (isCreature) {
    const open = openSlots(b, s, tributes);
    slot ??= s === 'player' && tributes.length ? find(b, tributes[0]).slot : autoSlot(b, s, open);
    if (!open.includes(slot)) throw new Error(t('Essa coluna está ocupada.'));
  }

  side.mana -= getCost(b, s, card);
  const cupons = side.passives.filter(id => couponFor(side, id, d)); for (const id of cupons) side.once[id] = true;
  if (card.rast && trackCoupon(side)) { cupons.push(...side.passives.filter(id => PASSIVES[id].trackCoupon)); side.once.rastreada = true; }
  side.hand = side.hand.filter(c => c !== card);
  side.cardsPlayed++;
  if (card.id === 'script') side.scripts++;
  if (isCreature) { if (side.discount) side.turn.descontou = true; side.discount = 0; }
  else if (d.type !== 'arma') { side.spellDiscount = 0; menos = side.hex; side.hex = 0; side.spellsPlayed++; side.magias = (side.magias || 0) + 1; countForPower(b, s, 'magia'); }
  emit(b, 'play', { side: s, id: card.id, targets }, `${side.name}: ${d.name}.`);
  if (d.type === 'magia' || d.type === 'campo') side.lastSpell = card.id;
  for (const id of cupons) ativa(b, s, id);
  // Gato que Discorda: a magia é gasta sem fazer efeito.
  if (side.spellNull && (d.type === 'magia' || d.type === 'campo')) {
    side.spellNull--; side.discard.push(card);
    emit(b, 'banner', { text2: t('Magia anulada!'), side: other(s) }, t('{0} foi anulada.', d.name));
    return afterCard(b, s);
  }

  if (isCreature) {
    if (d.tribute) {
      side.reserved = slot; // guarda a coluna da nova criatura
      for (const t of tributes) find(b, t).doomed = find(b, t).sacrificed = true;
      resolveDeaths(b);
      side.reserved = null;
      for (const x of [...side.board]) def(x).onTribute?.(ctx(b, s, { self: x.uid }));
      if (b.winner) return;
    }
    const c = newCreature(card, s);
    if (card.cap) { c.cap = true; const n = side.capNext?.bonus || 0; c.atk += n; c.hp += n; c.maxHp += n; side.capNext = null; }
    if (card.rast && side.rastNext) { const n = side.rastNext; c.atk += n.atk; c.hp += n.hp; c.maxHp += n.hp; side.rastNext = null; }
    if (side.nextBuff) { c.atk += side.nextBuff.atk; c.hp += side.nextBuff.hp; c.maxHp += side.nextBuff.hp; side.nextBuff = null; }
    if (d.tribe && side.nextOf[d.tribe]) { c.atk += side.nextOf[d.tribe]; side.nextOf[d.tribe] = 0; }
    for (const id of side.passives) PASSIVES[id].onPlayCreature?.(ctx(b, s), c);
    for (const id of b.sides[other(s)].passives) if (PASSIVES[id].mutes?.(b.sides[other(s)], side)) c.mute = true; // entra calada, sem Ao entrar
    side.creaturesPlayed++;
    enter(b, s, c, slot);
    emit(b, 'summon', { uid });
    joined(b, s, c);
    if (card.gift) attach(b, s, c, card.gift);
    if (c.mute) emit(b, 'mute', { target: uid }, t('{0} entrou calada.', d.name));
    def(c).onEnter?.(ctx(b, s, { self: uid, targets }));
    for (const id of b.sides[other(s)].passives) PASSIVES[id].onFoeCreature?.(ctx(b, other(s)), c, side.creaturesPlayed === 1);
    if (card.rast) { side.rastreadas++; side.ultimaRast = card.id; for (const x of [...side.board]) if (x.uid !== uid && x.hp > 0 && !x.doomed) def(x).onTracked?.(ctx(b, s, { self: x.uid }), c); }
    if (find(b, uid)) for (const id of side.passives) PASSIVES[id].onCreatureIn?.(ctx(b, s), c);
    trap(b, s, c);
  } else if (d.type === 'equipamento') {
    attach(b, s, find(b, targets[0]), card);
  } else if (d.type === 'arma') {
    equipWeapon(b, s, card.id, uid);
    d.onEnter?.(ctx(b, s));
  } else if (d.type === 'campo') {
    putField(b, s, card.id, uid);
  } else {
    const byPower = side.copyNext && d.cost <= COPY_MAX_COST;
    const echo = !byPower && !side.once.echo && side.passives.some(id => d.cost <= (PASSIVES[id].echo ?? -1));
    const twice = byPower || echo;
    d.play(ctx(b, s, { targets, spell: true, menos, card: uid }));
    if (twice) {
      if (echo) { side.once.echo = true; ativa(b, s, side.passives.find(id => PASSIVES[id].echo)); } else side.copyNext = false;
      resolveDeaths(b);
      if (!b.winner) { emit(b, 'copy', { side: s, id: card.id, targets }, t('{0} fez efeito de novo.', d.name)); d.play(ctx(b, s, { targets, spell: true, menos, card: uid })); }
    }
    side.discard.push(card);
  }
  resolveDeaths(b);
  if (!isCreature) afterSpell(b, s, uid, d);
  afterCard(b, s);
}
// Criaturas que reagem a cada carta do oponente, e o Tá, Tá, Tá da Guerreira, que encerra o turno na última carta permitida.
function afterCard(b, s) {
  const foe = b.sides[other(s)], n = b.sides[s].cardsPlayed, limite = cardLimit(b, s);
  for (const c of [...foe.board]) if (!b.winner && c.hp > 0 && foe.board.includes(c)) def(c).onFoeCard?.(ctx(b, other(s), { self: c.uid }), n);
  resolveDeaths(b);
  if (b.cut) return cutTurn(b);
  if (b.winner || !limite || n < limite || b.active !== s) return;
  emit(b, 'skip', {}, t('{0} pulou o resto do turno.', foe.name));
  if (b.escolha) { b.cut = true; return; } // a escolha aberta termina antes
  endTurn(b);
}

// O Rodolf levantou como javali no meio da jogada: o turno do jogador acaba quando ela termina.
// fechando: o fim do turno esperava uma escolha (endTurn, em turns.js).
export function cutTurn(b) { if ((b.cut || b.fechando) && !b.escolha && !b.winner && b.active === 'player') endTurn(b); }

// Avisa quem reage a magias. A própria magia recém-jogada não reage a si mesma.
function afterSpell(b, s, uid, spell) {
  const side = b.sides[s];
  for (const c of [...side.board]) if (!b.winner && side.board.includes(c)) def(c).onSpell?.(ctx(b, s, { self: c.uid }), spell);
  for (const f of [...side.fields]) if (!b.winner && f.uid !== uid) def(f).onSpell?.(ctx(b, s, { field: true }), spell);
  resolveDeaths(b);
  if (b.winner) return;
  for (const id of side.passives) PASSIVES[id].onSpell?.(ctx(b, s), spell);
  resolveDeaths(b);
}

export function attack(b, uid, target) {
  const c = find(b, uid);
  if (!c || !canAttack(b, c)) throw new Error(t('Esta criatura não pode atacar agora.'));
  if (!attackTargets(b, c).includes(target)) throw new Error(t('Alvo inválido.'));
  c.attacks--;
  const side = b.sides[c.owner], resort = side.fields.some(f => def(f).resort) && !c.home;
  if (resort) side.reserved = c.slot; // ninguém ocupa a coluna de quem vai voltar
  strike(b, c, target);
  if (!resort || b.cut) { side.reserved = null; return cutTurn(b); }
  // Resort de Luxo: morre, volta como nova, ataca um inimigo aleatório e morre de novo.
  if (find(b, uid)) { c.doomed = true; resolveDeaths(b); }
  side.reserved = null;
  const i = side.discard.findIndex(x => x.uid === uid);
  if (b.winner || (i < 0 && !isToken(c))) return;
  const volta = newCreature(i < 0 ? { uid, id: c.id } : side.discard.splice(i, 1)[0], c.owner), foe = other(c.owner);
  volta.token = c.token; volta.attacks = 0;
  enter(b, c.owner, volta, c.slot);
  emit(b, 'summon', { uid });
  joined(b, c.owner, volta);
  strike(b, volta, pick(b, ['hero:' + foe, ...b.sides[foe].board.map(x => x.uid)]));
  if (!b.winner && find(b, uid)) { volta.doomed = true; resolveDeaths(b); }
  cutTurn(b);
}
// Um golpe de criatura, do anúncio às mortes.
function strike(b, c, target) {
  const uid = c.uid, a = getAtk(b, c), foe = other(c.owner);
  emit(b, 'attack', { uid, target }, target === 'hero:player' ? t('{0} atacou você.', def(c).name) : t('{0} atacou {1}.', def(c).name, typeof target === 'string' ? b.sides[foe].name : def(find(b, target)).name));
  const feriu = n => { if (n > 0) c.causou = true; heroHit(b, c.owner, n); if (n > 0) def(c).onHeroHit?.(ctx(b, c.owner, { self: uid })); const { volta } = anomalia(b); if (n > 0 && volta && b.sides[foe].hp > 0) { emit(b, 'anomalia'); damageHero(b, c.owner, volta); } };
  if (typeof target === 'string') feriu(damageHero(b, foe, a - guard(b, foe)));
  else {
    const t = find(b, target), back = soak(b, c, combatDamage(c, getAtk(b, t))), dado = soak(b, t, combatDamage(t, a)), excess = Math.floor((dado - t.hp) / combatDamage(t, 1));
    t.hp -= dado; c.hp -= back; if (dado > 0) t.hurt = c.causou = true; if (back > 0) c.hurt = t.causou = true;
    const hits = dado ? [{ target, n: dado }] : [];
    if (back) hits.push({ target: uid, n: back });
    if (hits.length) emit(b, 'damage', { hits });
    revenge(b, c, t); revenge(b, t, c);
    if (t.hp <= 0) def(c).onKill?.(ctx(b, c.owner, { self: uid }));
    if (c.hp <= 0) def(t).onKill?.(ctx(b, t.owner, { self: target }));
    if (excess > 0 && hasKw(b, c, 'Atropelar')) feriu(damageHero(b, foe, excess));
  }
  if (c.hp > 0) def(c).onAttack?.(ctx(b, c.owner, { self: uid }));
  def(c).onSwing?.(ctx(b, c.owner, { self: uid })); // depois do golpe, mesmo que ela tenha morrido nele
  c.attacked = true;
  for (const q of [...c.equips]) def(q).onWearerAttack?.(ctx(b, q.by, { self: uid }));
  if (typeof target === 'number') { const t = find(b, target); if (t) def(t).onAttacked?.(ctx(b, t.owner, { self: target }), uid); }
  foeAttacked(b, c.owner, uid, target);
  resolveDeaths(b); embora(b);
}

export function usePower(b) {
  const why = whyNotPower(b);
  if (why) throw new Error(why);
  const pw = poderDe(b.cls, b.poder);
  b.sides.player.power.cooldown = pw.cooldown;
  emit(b, 'power', { side: 'player' }, t('Você: {0}.', pw.name));
  pw.use(ctx(b, 'player'));
  resolveDeaths(b);
  cutTurn(b);
}

// Recuar: uma vez por turno, uma criatura sua com a palavra-chave volta para a mão e custa 1 a menos na próxima vez.
export const canRetreat = (b, c) => !b.winner && b.phase === 'main' && !b.escolha && b.active === c.owner && c.hp > 0 && !!def(c).kw?.includes('Recuar') && !isToken(c) && !c.home && !b.sides[c.owner].turn.recuou && b.sides[c.owner].hand.length < HAND_LIMIT;
export function retreat(b, uid) {
  const c = find(b, uid);
  if (!c || !canRetreat(b, c)) throw new Error(!c || !def(c).kw?.includes('Recuar') ? t('Esta criatura não pode Recuar.') : b.sides[c.owner].turn.recuou ? t('Você só pode Recuar uma vez por turno.') : t('Sua mão está cheia.'));
  const s = c.owner, side = b.sides[s];
  side.turn.recuou = true;
  bounce(b, uid, { menos: 1 });
  for (const id of side.passives) PASSIVES[id].onRetreat?.(ctx(b, s));
  resolveDeaths(b);
  cutTurn(b);
}

// Entrevista em Grupo: leva uma das criaturas vistas (uid) ou nenhuma (null). O resto vai para o fundo do baralho.
// Rastrear: a escolha é obrigatória, e as outras somem. Descartar, Revirar, alvo e poder da E-Ghoul: também obrigatória (escolhido, em effects.js).
export function choose(b, uid = null) {
  const e = b.escolha, s = b.active, side = b.sides[s];
  if (!e) throw new Error(t('Não há nada para escolher.'));
  if (ESCOLHA_DE_CARTA.includes(e.tipo)) { // uid: uma carta ou a lista delas, de e.min a e.n
    const uids = uid === null ? [] : [uid].flat(), { n = 1, min = 1 } = e;
    if (uids.length < min || uids.length > n || new Set(uids).size < uids.length || uids.some(u => !e.cartas.some(c => c.uid === u))) throw new Error(t('Escolha inválida.'));
    escolhido(b, 'player', e, uids); b.escolha = null; proximaEscolha(b); // só abre a próxima quando esta terminou, com a compra
    return cutTurn(b);
  }
  const card = uid === null ? null : e.cartas.find(c => c.uid === uid);
  if ((uid !== null || e.tipo === 'rastrear') && (!card || def(card).type !== 'criatura')) throw new Error(t('Escolha uma criatura.'));
  b.escolha = null;
  if (e.tipo === 'rastrear') {
    const nova = { uid: card.uid, id: card.id, rast: true, ...(e.menos && { menos: e.menos }) };
    if (e.para === 'campo' ? !summon(b, s, card.id, { card: nova }) : side.hand.length >= HAND_LIMIT) emit(b, 'banner', { text2: t('{0} fugiu!', def(card).name) });
    else if (e.para !== 'campo') { side.hand.push(nova); emit(b, 'draw', { side: s, uid: card.uid, de: 'escolha' }, t('{0} foi rastreada.', def(card).name)); }
    resolveDeaths(b); proximaEscolha(b);
    return cutTurn(b);
  }
  side.deck.push(...e.cartas.filter(c => c !== card));
  if (card) { side.hand.push(card); emit(b, 'draw', { side: b.active, uid: card.uid, de: 'escolha' }, t('{0} foi contratado.', def(card).name)); }
  proximaEscolha(b); cutTurn(b);
}

// Executa uma ação descrita como dados (usado pelo inimigo, pelo simulador e pelos testes).
export function act(b, a) {
  if (a.t === 'play') playCard(b, b.active, a.uid, a);
  else if (a.t === 'attack') attack(b, a.uid, a.target);
  else if (a.t === 'power') usePower(b);
  else if (a.t === 'heroAttack') heroAttack(b, a.target);
  else if (a.t === 'offer') offer(b, a.uid);
  else if (a.t === 'recuar') retreat(b, a.uid);
  else if (a.t === 'choose') choose(b, a.uid);
  else endTurn(b);
}
