// Efeitos básicos e o contexto "g" usado por cartas, passivas e poderes.
import { t } from '../../idiomas/index.js';
import { nomePalavra } from '../../data/keywords.js';
import { anomalia } from '../../data/anomalias.js';
import { CARDS } from '../../data/cards/index.js';
import { CLASSES, poderDe } from '../../data/classes/index.js';
import { voltavel } from '../../data/classes/eghoul.js';
import { PASSIVES } from '../../data/passives/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { ARMA_DEMAIS, FORA_DO_RASTRO } from '../../data/rastro.js';
import { liberada } from '../../data/liberada.js';
import { HAND_LIMIT, SLOTS } from '../../data/config.js';
import { pick, rand, shuffle } from '../rng.js';
import { finish, resolveDeaths } from './deaths.js';
import { emit } from './events.js';
import { def, find, getAtk, hasKw, hidden, isToken, openSlots, other, pilhaServe, spellProof, validTargets } from './queries.js';
import { newCreature } from './state.js';
import { equipWeapon, smokeBlocks, stealWeapon, throwPower, weaponCtx } from './weapons.js';

// Avança o requisito do poder heroico quando acontece o evento que ele conta.
export function countForPower(b, s, event) {
  const side = b.sides[s], pw = poderDe(b.cls, b.poder);
  if (side.power && pw.reqEvent === event) side.power.progress = Math.min(pw.req, side.power.progress + 1);
}
// Uma passiva do lado s acabou de fazer efeito. Conta (conquistas, descobertas e cartas) e avisa as criaturas.
export function ativa(b, s, id) {
  const side = b.sides[s];
  side.ativou[id] = (side.ativou[id] || 0) + 1;
  for (const c of [...side.board]) if (c.hp > 0 && !c.doomed && !b.winner) def(c).onPassive?.(ctx(b, s, { self: c.uid }), id);
}
// A coluna (slot) não muda enquanto a criatura estiver em campo; a mesa fica ordenada por ela.
export function enter(b, s, creature, slot) {
  creature.slot = slot; creature.order = ++b.entered;
  const extra = b.sides[s].nextHp;
  if (extra) { creature.hp += extra; creature.maxHp += extra; b.sides[s].nextHp = 0; }
  const { atk = 0, hp = 0 } = anomalia(b), vida = Math.max(hp, 1 - creature.hp); // anomalia: a vida não passa do mínimo de 1
  if (atk || hp) { creature.atk += atk; creature.hp += vida; creature.maxHp += vida; }
  b.sides[s].turn.entrou = (b.sides[s].turn.entrou || 0) + 1;
  b.sides[s].board.push(creature);
  b.sides[s].board.sort((x, y) => x.slot - y.slot);
  syncHorda(b);
  countForPower(b, s, 'criatura');
}
// Horda: acerta o +1/+1 de quem conta os companheiros na mesa. Perder o bônus nunca mata.
export function syncHorda(b) {
  for (const s of ['player', 'enemy']) for (const c of b.sides[s].board) {
    const grupo = def(c).horda;
    if (!grupo || c.hp <= 0) continue;
    const n = b.sides[s].board.filter(x => x !== c && x.hp > 0 && !x.doomed && def(x).tribe === grupo).length, d = n - (c.horda || 0);
    if (!d) continue;
    c.horda = n; c.atk += d; c.maxHp += d; c.hp = d > 0 ? c.hp + d : Math.min(c.hp, c.maxHp);
  }
}
// Avisa os companheiros de mesa de que uma criatura entrou.
export function joined(b, s, c) {
  // Mina no Chão: estoura na primeira criatura que o oponente põe em campo.
  const foe = b.sides[other(s)];
  if (foe.mines) { foe.mines--; emit(b, 'mine', { target: c.uid }, t('{0} pisou na mina.', def(c).name)); damageMany(b, [c.uid], 3); }
  for (const x of [...b.sides[s].board]) if (x !== c) def(x).onAllyIn?.(ctx(b, s, { self: x.uid }), c);
  const w = b.active === s && b.sides[s].weapon; if (w) def(w).onAllyIn?.(ctx(b, s), c); // Adaga Cerimonial: só no turno do dono
  for (const id of b.sides[s].passives) PASSIVES[id].onJoin?.(ctx(b, s), c);
}
// ---------- Captura e Veneno (baralhos novos) ----------
// Captura: a criatura sai de campo sem morrer, e uma cópia inteira vai para a mão do lado s até o fim da luta.
export function capture(b, s, uid) {
  const c = find(b, uid), side = b.sides[s];
  if (!c || c.hp <= 0 || c.doomed || c.owner === s) return;
  if (c.home) return bounce(b, uid); // era sua e estava emprestada: só volta para casa
  removeEquip(b, c);
  b.sides[c.owner].board = b.sides[c.owner].board.filter(x => x !== c);
  if (!isToken(c)) b.sides[c.owner].discard.push({ uid: c.uid, id: c.id }); // a carta do dono vai para o descarte dele, sem ativar Ao morrer
  syncHorda(b);
  side.caught = c.id;
  emit(b, 'capture', { uid, side: s }, t('{0} capturou {1}.', side.name, def(c).name));
  if (side.hand.length < HAND_LIMIT) give(b, s, c.id, true);
  for (const x of [...side.board]) if (x.hp > 0 && !x.doomed) def(x).onCapture?.(ctx(b, s, { self: x.uid }), c);
}
// Caixote com Graveto: pega a primeira criatura fraca que o oponente põe em campo, já depois do Ao entrar dela.
export function trap(b, s, c) {
  const dono = other(s), side = b.sides[dono], campo = side.fields.find(f => def(f).trap), max = campo && def(campo).trap;
  if (!max || c.hp <= 0 || c.hp > max || c.doomed || !b.sides[s].board.includes(c)) return;
  if (campo.vezes > 1) campo.vezes--; else dropField(b, dono, campo);
  capture(b, dono, c.uid);
}
// Veneno: no fim do turno do oponente do dono (o herói que envenenou), a criatura sofre esse dano e o Veneno diminui 1. Acumula.
// No herói, cada turno causa sempre 1 de dano: mais Veneno só faz durar mais (regra de K, 29/12).
export function poison(b, uid, n) {
  if (typeof uid === 'string') {
    const side = b.sides[uid.slice(5)];
    if (n <= 0 || b.winner) return;
    side.poison = (side.poison || 0) + n;
    return emit(b, 'poison', { target: uid, n }, t('{0}: +{1} de Veneno ({2}).', side.name, n, side.poison));
  }
  const c = find(b, uid);
  if (!c || c.hp <= 0 || n <= 0) return;
  c.poison = (c.poison || 0) + n;
  emit(b, 'poison', { target: uid, n }, t('{0}: +{1} de Veneno ({2}).', def(c).name, n, c.poison));
}
export function tickPoison(b, s) {
  for (const c of [...b.sides[s].board]) if (c.poison && c.hp > 0 && !c.doomed && !b.winner) { emit(b, 'venom', { target: c.uid }); damageMany(b, [c.uid], c.poison); c.poisoned = c.hp <= 0; c.poison--; }
}
export function tickHeroPoison(b, s) {
  const side = b.sides[s];
  if (!side.poison || b.winner) return;
  side.poison--; emit(b, 'venom', { target: 'hero:' + s }); damageHero(b, s, 1);
}
export const maldicao = card => def(card).target?.[0] === 'inimiga';
// Prende um equipamento na criatura, junto com os que ela já tem. extra: criado por efeito, some do jogo ao sair.
// A mesma maldição não acumula: a nova toma o lugar da igual. Maldições diferentes somam.
// conta: a Peça entra na conta do Robô de Corda.
export function attach(b, s, c, card, extra = false, conta = true) {
  if (card.id === 'peca' && conta && c.owner === s) b.sides[s].pecas++;
  const antes = getAtk(b, c), d = def(card);
  const igual = maldicao(card) && c.equips.find(q => q.id === card.id);
  if (igual) dropEquip(b, c, igual);
  c.equips.push({ uid: card.uid, id: card.id, by: s, extra });
  if (d.hp) { c.hp += d.hp; c.maxHp += d.hp; }
  emit(b, 'buff', { target: c.uid, text2: d.icon });
  d.onAttach?.(ctx(b, s, { self: c.uid }));
  if (c.owner === s) { // equipamento do próprio lado: a criatura e as passivas reagem
    def(c).onEquipped?.(ctx(b, s, { self: c.uid }));
    for (const id of b.sides[s].passives) PASSIVES[id].onEquipped?.(ctx(b, s), c);
  }
  if (c.owner !== s && getAtk(b, c) < antes) for (const id of b.sides[s].passives) PASSIVES[id].onWeaken?.(ctx(b, s), c);
}
// Quem matou em combate uma criatura com "revenge" leva a maldição dela.
export function revenge(b, killer, victim) {
  const id = def(victim).revenge;
  if (id && victim.hp <= 0 && killer.hp > 0) attach(b, victim.owner, killer, { uid: b.nextUid++, id }, true);
}
// Golpe no barril da Cobra. Quebrou: ou ela é achada e sofre 4, ou soa o alarme. O que passar da vida do barril se perde.
function hitBarrel(b, s, n) {
  const side = b.sides[s];
  side.barrel = Math.max(0, side.barrel - n);
  emit(b, 'barrel', { side: s, n }, t('Barril de {0}: -{1}.', side.name, n));
  if (side.barrel) return;
  barrelBroken(b, s);
  if (rand(b) < .5) { emit(b, 'found', {}, t('{0} foi achada!', side.name)); damageHero(b, s, 4); }
  else { emit(b, 'alarm', {}, t('Soou o alarme!')); summon(b, s, 'guarda_plantao'); }
}
// Qualquer barril do lado s quebrou, o da Cobra ou um de carta: as criaturas dela reagem.
function barrelBroken(b, s) { for (const c of [...b.sides[s].board]) if (c.hp > 0 && !c.doomed) def(c).onBarrel?.(ctx(b, s, { self: c.uid })); }
// Devolve o dano realmente sofrido (0 se foi anulado).
export function damageHero(b, s, n) {
  if (n <= 0) return 0;
  if (b.sides[s].immune) { emit(b, 'immune', { side: s }, t('{0}: o dano não teve efeito.', b.sides[s].name)); return 0; }
  if (b.sides[s].shield) { b.sides[s].shield--; emit(b, 'block', { target: 'hero:' + s }, t('{0}: o escudo anulou o dano.', b.sides[s].name)); return 0; }
  if (b.sides[s].barrel) { hitBarrel(b, s, n); return 0; }
  if (smokeBlocks(b, s)) return 0;
  b.sides[s].hp -= n; b.sides[s].turn.hurt = true;
  emit(b, 'damage', { hits: [{ target: 'hero:' + s, n }] });
  return n;
}
// Uma criatura do lado s feriu o herói inimigo.
export function heroHit(b, s, n) { if (n > 0) for (const id of b.sides[s].passives) PASSIVES[id].onHeroHit?.(ctx(b, s), n); }
// Bloqueio: anula o primeiro dano que a criatura sofreria. Devolve o dano que passa.
export function soak(b, c, n) {
  if (n <= 0 || !c.block) return n;
  c.block = false;
  emit(b, 'block', { target: c.uid }, t('{0} bloqueou o dano.', def(c).name));
  return 0;
}
export function damageMany(b, uids, total) {
  const hits = [];
  for (const u of uids) { const c = find(b, u), n = c ? soak(b, c, total) : 0; if (c && n > 0) { c.hp -= n; c.hurt = true; hits.push({ target: u, n }); } }
  if (hits.length) emit(b, 'damage', { hits });
  return hits.reduce((n, h) => n + h.n, 0);
}
export function heal(b, s, n) {
  const side = b.sides[s], real = Math.min(n, side.maxHp - side.hp);
  if (real > 0) { side.hp += real; emit(b, 'heal', { target: 'hero:' + s, n: real }, t('{0}: +{1} de vida.', side.name, real)); }
}
export function healCreature(b, uid, n) {
  const c = find(b, uid), real = c && c.hp > 0 && !c.doomed ? Math.min(n, c.maxHp - c.hp) : 0;
  if (real > 0) { c.hp += real; emit(b, 'heal', { target: uid, n: real }, t('{0}: +{1} de vida.', def(c).name, real)); }
}
// fonte: criatura ou magia de campo que causou a compra, só para a animação.
// Do Além: a carta não sai do descarte para o baralho.
const doAlem = c => def(c).kw?.includes('Do Além');
// Quem já vai voltar para a mão no fim do turno (Fênix, Machado Voador) também espera no descarte.
const fica = (side, c) => doAlem(c) || side.returning.includes(c.uid);
export const podeVoltar = side => side.discard.some(c => !fica(side, c));
// O baralho acabou: as cartas do descarte voltam embaralhadas, sem descontos presos a elas (regra de K, 30/12). Vale para os dois lados.
export function recomeca(b, s) {
  const side = b.sides[s], l = side.discard.filter(c => !fica(side, c)).map(({ menos, menosTurno, ...c }) => c);
  if (side.deck.length || !l.length) return;
  side.discard = side.discard.filter(c => fica(side, c)); side.resets = (side.resets || 0) + 1; side.deck = shuffle(b, l);
  emit(b, 'shuffle', { side: s, n: l.length, de: 'descarte', reset: true, ...(s === 'player' && { ids: l.map(c => c.id) }) }, t('{0}: o baralho recomeçou com {1} {1|carta|cartas} do descarte.', side.name, l.length));
}
// Baralho e descarte vazios: não compra nada.
export function draw(b, s, n = 1, fonte = null) {
  const side = b.sides[s];
  for (let i = 0; i < n && !b.winner; i++) {
    recomeca(b, s); const card = side.deck.shift(); if (!card) return;
    if (side.hand.length < HAND_LIMIT) {
      side.hand.push(card);
      emit(b, 'draw', { side: s, uid: card.uid, de: 'baralho', fonte });
    } else {
      if (!def(card).token) side.discard.push(card);
      emit(b, 'burn', { side: s, id: card.id }, s === 'player' ? t('Mão cheia: {0} foi para o descarte.', def(card).name) : t('{0}: mão cheia, uma carta foi para o descarte.', side.name));
    }
  }
}
// Coluna usada quando ninguém escolheu: sorteada para o inimigo, a mais à esquerda para o jogador.
export const autoSlot = (b, s, open) => (s === 'enemy' ? pick(b, open) : open[0]);
// near: coluna preferida (a de quem morreu, nos efeitos de Ao morrer).
export function summon(b, s, id, { card = null, near = null } = {}) {
  const side = b.sides[s], open = openSlots(b, s);
  if (!open.length) return false;
  const nova = !card;
  card ??= { uid: b.nextUid++, id };
  const c = newCreature(card, s);
  if (nova) c.token = true; // criada por efeito: some do jogo ao morrer
  enter(b, s, c, open.includes(near) ? near : autoSlot(b, s, open));
  emit(b, 'summon', { uid: card.uid }, t('{0} entrou em campo ({1}).', def(card).name, side.name));
  joined(b, s, c); trap(b, s, c);
  return true;
}
// Cópia n/n (1/1 por padrão) de uma criatura, com as mesmas habilidades. Conta como ficha.
export function copyCreature(b, s, src, n = 1) {
  const open = openSlots(b, s);
  if (!open.length) return;
  const c = newCreature({ uid: b.nextUid++, id: src.id }, s);
  c.atk = c.hp = c.maxHp = n; c.token = true;
  enter(b, s, c, autoSlot(b, s, open));
  emit(b, 'summon', { uid: c.uid }, t('{0} copiou {1}.', b.sides[s].name, def(src).name));
  joined(b, s, c); trap(b, s, c);
}
// Avisa o defensor de que foi atacado (criatura pelo uid, herói por 'hero:lado').
export function foeAttacked(b, s, who, target) {
  const side = b.sides[other(s)], fogo = side.fields.reduce((n, f) => n + (def(f).burn || 0), 0), c = typeof who === 'number' && find(b, who);
  if (fogo && c && !side.turn.burned) { side.turn.burned = true; if (c.hp > 0) damageMany(b, [who], fogo); }
  const alvo = typeof target === 'number' && find(b, target);
  if (alvo && def(alvo).thorns) typeof who === 'string' ? damageHero(b, s, def(alvo).thorns) : damageMany(b, [who], def(alvo).thorns);
  for (const id of side.passives) PASSIVES[id].onFoeAttack?.(ctx(b, other(s)), who, target);
}
// Vira pedra: não ataca mais neste turno nem no próximo turno do dono.
// sono: o mesmo efeito, com outro desenho: 'sono' (Dardo Sonífero) ou 'distraido' (Guarda Distraído).
export function petrify(b, who, sono = '') {
  const hero = typeof who === 'string', x = hero ? b.sides[who.slice(5)] : find(b, who);
  if (!x || (!hero && x.hp <= 0)) return;
  // A conta baixa no fim do turno do dono: 2 no turno dele (perde o próximo), 1 no turno do outro.
  const n = b.active === (hero ? who.slice(5) : x.owner) ? 2 : 1;
  if (hero) x.heroStone = Math.max(x.heroStone, n); else { x.sono = !x.stone || x.sono ? sono : ''; x.stone = Math.max(x.stone || 0, n); }
  emit(b, 'petrify', { target: who, sono }, t(sono === 'sono' ? '{0} dormiu.' : sono ? '{0} se distraiu.' : '{0} virou pedra.', hero ? x.name : def(x).name));
}
// Leva a criatura para o outro lado até o fim do turno. Ela continua sendo do dono (home).
function cross(b, c, to, slot) {
  const from = b.sides[c.owner];
  from.board = from.board.filter(x => x !== c);
  c.owner = to; c.slot = slot;
  b.sides[to].board.push(c); b.sides[to].board.sort((x, y) => x.slot - y.slot);
  syncHorda(b);
}
export function lure(b, uid) {
  const c = find(b, uid), to = c && other(c.owner), open = c && openSlots(b, to);
  if (!c) return;
  if (!open.length) { emit(b, 'banner', { text2: t('{0} fugiu!', def(c).name) }); return bounce(b, uid); }
  c.home = c.owner; c.homeSlot = c.slot;
  cross(b, c, to, autoSlot(b, to, open));
  c.sick = false; c.attacks = 1; c.stone = 0;
  emit(b, 'cross', { uid, lured: true }, t('{0} mudou de lado.', def(c).name));
}
// ---------- Rodolf ----------
// O que ele rouba vai para a mão dele, como carta nova: ele precisa pagar para usar. Com a mão cheia, vai para o descarte.
const levaParaMao = (b, s, c) => { const side = b.sides[s]; if (side.hand.length < HAND_LIMIT) side.hand.push({ uid: c.uid, id: c.id }); else if (!isToken(c)) side.discard.push({ uid: c.uid, id: c.id }); };
export function stealCreature(b, s, uid) {
  const c = find(b, uid);
  if (!c || c.owner === s || c.hp <= 0) return false;
  removeEquip(b, c);
  const dono = b.sides[c.owner]; dono.board = dono.board.filter(x => x !== c); syncHorda(b);
  levaParaMao(b, s, c);
  emit(b, 'steal', { what: 'criatura', id: c.id, target: uid }, t('{0} roubou {1}.', b.sides[s].name, def(c).name));
  return true;
}
function stealCard(b, s) {
  const dono = b.sides[other(s)], side = b.sides[s];
  if (!dono.hand.length || side.hand.length >= HAND_LIMIT) return false;
  const c = pick(b, dono.hand);
  dono.hand = dono.hand.filter(x => x !== c); side.hand.push(c);
  emit(b, 'steal', { what: 'carta', id: c.id, uid: c.uid }, t('{0} roubou {1} da mão.', side.name, def(c).name));
  return true;
}
// É Meu!: sorteia entre a arma, uma criatura e uma carta da mão, só com o que você tiver. A criatura e a carta também são sorteadas.
function steal(b, s) {
  const dono = b.sides[other(s)], vivas = dono.board.filter(x => x.hp > 0), op = [];
  if (dono.weapon) op.push(() => levaParaMao(b, s, stealWeapon(b, s)));
  if (vivas.length) op.push(() => stealCreature(b, s, pick(b, vivas).uid));
  if (dono.hand.length && b.sides[s].hand.length < HAND_LIMIT) op.push(() => stealCard(b, s));
  if (op.length) pick(b, op)();
}
// Tira todas as criaturas da mesa, dos dois lados, sem ativar Ao morrer. As cartas vão para o descarte.
export function sweepBoards(b) {
  const todas = [...b.sides.player.board, ...b.sides.enemy.board];
  if (todas.length) emit(b, 'death', { uids: todas.map(c => c.uid) });
  for (const c of todas) { removeEquip(b, c); if (!isToken(c)) b.sides[c.home || c.owner].discard.push({ uid: c.uid, id: c.id }); }
  b.sides.player.board = []; b.sides.enemy.board = [];
}
export function sendBack(b, uid) {
  const c = find(b, uid), open = c && openSlots(b, c.home);
  if (!c || c.hp <= 0) return;
  if (!open.length) return bounce(b, uid);
  cross(b, c, c.home, open.includes(c.homeSlot) ? c.homeSlot : open[0]);
  c.home = null; c.attacks = 0;
  emit(b, 'cross', { uid }, t('{0} voltou.', def(c).name));
}
// Devolve uma criatura à mão do dono. Fichas somem; com a mão cheia, a carta vai para o descarte.
// mais: o que fica na carta que voltou (desconto).
export function bounce(b, uid, mais = {}) {
  const c = find(b, uid);
  if (!c) return;
  const side = b.sides[c.home || c.owner], onBoard = b.sides[c.owner];
  removeEquip(b, c);
  onBoard.board = onBoard.board.filter(x => x !== c);
  syncHorda(b);
  const para = isToken(c) ? 'some' : side.hand.length < HAND_LIMIT ? 'mao' : 'descarte';
  if (para !== 'some') (para === 'mao' ? side.hand : side.discard).push({ uid: c.uid, id: c.id, ...(c.cap && { cap: true }), ...(c.rast && { rast: true }), ...mais });
  emit(b, 'bounce', { uid, para, side: side.id }, t('{0} saiu de campo.', def(c).name));
  if (para === 'mao') returned(b, side.id);
}
// Uma criatura do lado s voltou para a mão: as outras e a arma reagem.
function returned(b, s) {
  for (const x of [...b.sides[s].board]) if (x.hp > 0 && !x.doomed) def(x).onReturn?.(ctx(b, s, { self: x.uid }));
  const w = b.sides[s].weapon; if (w) def(w).onReturn?.(ctx(b, s));
}
// Estresse do Pavio Curto. Com 4, ele perde a cabeça e o contador zera.
export function stress(b, s, n) {
  const side = b.sides[s], max = side.passives.map(id => PASSIVES[id].stressMax).find(Boolean);
  if (!max) return;
  if (n < 0) { if (side.stress) { side.stress--; emit(b, 'stress', {}); } return; }
  if (++side.stress < max) return emit(b, 'stress', {});
  side.stress = 0; emit(b, 'boom', {});
  damageMany(b, b.sides[other(s)].board.map(c => c.uid), 2);
}
// Põe cartas em posições aleatórias do baralho. de: origem, para a animação; sem ela, quem chama já avisa a tela.
function intoDeck(b, s, cards, de, fonte) {
  b.sides[s].deck = shuffle(b, [...b.sides[s].deck, ...cards]);
  if (de && cards.length) emit(b, 'shuffle', { side: s, n: cards.length, de, fonte, ...(s === 'player' && { ids: cards.map(c => c.id) }) }); // as do inimigo entram viradas
}
// Troca a criatura por uma ficha, na mesma coluna. A carta original vai para o descarte sem ativar Ao morrer.
export function transform(b, uid, id) {
  const c = find(b, uid);
  if (!c) return;
  removeEquip(b, c);
  b.sides[c.owner].board = b.sides[c.owner].board.filter(x => x !== c);
  if (!isToken(c)) b.sides[c.home || c.owner].discard.push({ uid: c.uid, id: c.id });
  const n = newCreature({ uid: b.nextUid++, id }, c.owner);
  enter(b, c.owner, n, c.slot);
  emit(b, 'summon', { uid: n.uid }, t('{0} virou {1}.', def(c).name, def(n).name));
}
// ---------- Rodada 7 ----------
// Todas as magias do jogo, comuns e de campo, das classes, neutras, especiais e dos inimigos (regra de K).
export const FEITICOS = Object.keys(CARDS).filter(id => ['magia', 'campo'].includes(CARDS[id].type) && !CARDS[id].token);
// Lança de graça uma delas, em alvo aleatório. Conta como magia para as criaturas que reagem.
// lista: de onde sortear. Sem nenhuma que dê para lançar agora, não faz nada.
export function castRandom(b, s, lista = FEITICOS) {
  if (b.winner) return;
  const foes = b.sides[other(s)].board.filter(c => c.hp > 0).map(c => c.uid), mine = b.sides[s].board.filter(c => c.hp > 0).map(c => c.uid);
  const alvos = { inimigo: ['hero:' + other(s), ...foes], criatura: foes, inimiga: foes, aliada: mine, aliado: ['hero:' + s, ...mine], ...Object.fromEntries(['captura2', 'captura4', 'envenenada'].map(t => [t, validTargets(b, s, t)])) };
  const pode = lista.filter(id => { const d = CARDS[id]; return (d.target || []).every(t => alvos[t].length) && !(d.needsSpace && !openSlots(b, s).length) && !(d.needsSmoke && !b.sides[s].smoke) && !(d.needsDead && !b.sides[s].lastDead) && !(d.needsFoeCreature && !foes.length) && !(d.needsFoeHand && !b.sides[other(s)].hand.length) && !(d.needsDeck && !b.sides[s].deck.some(c => c.id === d.needsDeck)) && !(d.needsScripts && !b.sides[s].scripts) && !(d.needsFallen && !b.sides[s].fallenIds.length) && !(d.needsCaught && !b.sides[s].caught) && !(d.needsTracked && !b.sides[s].ultimaRast) && !(d.needsAlly && mine.length < d.needsAlly) && pilhaServe(b, s, d); });
  if (!pode.length) return;
  const id = pick(b, pode), targets = CARDS[id].distintos ? shuffle(b, mine).slice(0, CARDS[id].target.length) : (CARDS[id].target || []).map(t => pick(b, alvos[t]));
  emit(b, 'cast', { side: s, id, targets }, t('{0} lançou {1}.', b.sides[s].name, CARDS[id].name));
  if (CARDS[id].type === 'campo') putField(b, s, id);
  else CARDS[id].play(ctx(b, s, { targets, spell: true }));
  resolveDeaths(b);
  for (const c of [...b.sides[s].board]) if (!b.winner && b.sides[s].board.includes(c)) def(c).onSpell?.(ctx(b, s, { self: c.uid }), CARDS[id]);
  for (const c of [...b.sides[s].board]) if (!b.winner && c.hp > 0 && b.sides[s].board.includes(c)) def(c).onCast?.(ctx(b, s, { self: c.uid }));
  resolveDeaths(b);
}
// Flechas em alvos aleatórios, uma de cada vez.
// passiva: a flecha veio de uma passiva.
export function shoot(b, s, n, dano = 1, { passiva = false } = {}) {
  for (let i = 0; i < n && !b.winner; i++) {
    b.sides[s].arrows++;
    const foe = other(s), t = pick(b, ['hero:' + foe, ...b.sides[foe].board.filter(c => c.hp > 0).map(c => c.uid)]);
    emit(b, 'arrow', { side: s, target: t, big: dano > 1 });
    if (typeof t === 'string') damageHero(b, foe, dano); else damageMany(b, [t], dano);
    const c = typeof t === 'number' && find(b, t), matou = c && c.hp <= 0;
    resolveDeaths(b);
    if (matou && !b.winner) for (const id of b.sides[s].passives) PASSIVES[id].onArrowKill?.(ctx(b, s));
    if (matou && passiva) for (const f of [...b.sides[s].fields]) if (!b.winner) def(f).onPassiveKill?.(ctx(b, s));
  }
}
// Criaturas que o Caldeirão Andante pode achar: de qualquer classe ou inimigo, sem fichas nem cartas que só vêm de passiva.
export const CRIATURAS = Object.keys(CARDS).filter(id => CARDS[id].type === 'criatura' && !CARDS[id].token && CARDS[id].cost <= 7 && id !== 'ratazana_real');
// Magias comuns de uma classe, sem as especiais. As dos baralhos novos dependem do desbloqueio (b.novas).
// Fora do Shinobi, ficam de fora as que não fazem nada sem uma arma, sem Veneno ou sem captura.
// Trancada: carta do segundo ou do terceiro baralho, ou do tipo de um deles, antes do desbloqueio, e Descoberta que o jogador ainda não liberou.
const trancada = (b, cls, d, id) => (d.descoberta && !b.descobertas?.includes(id)) || !liberada(b, d) || (!b.novas && !!d.arch && d.arch === CLASSES[cls].novo?.arch);
const SO_NA_CLASSE = { shinobi: ['grito', 'tutorial', 'fita', 'garantia', 'tres_episodios', 'intoxicacao', 'ultimo_capitulo'], cacador: ['toto', 'ja_vi', 'lanche_trilha'] };
// ---------- Rastrear ----------
// Criaturas do jogo inteiro que podem aparecer. Fora: as de FORA_DO_RASTRO, as que ainda não foram descobertas e, para quem não tem como ter arma, as que só servem com uma.
const rastro = (b, s, { max = 7, min = 0, filtro }) => { const semArma = !b.sides[s].passives.some(id => PASSIVES[id].spareWeapon); return CRIATURAS.filter(id => { const d = CARDS[id]; return d.cost <= max && d.cost >= min && !FORA_DO_RASTRO.has(id) && !(semArma && ARMA_DEMAIS.has(id)) && !(d.descoberta && !b.descobertas?.includes(id)) && (!filtro || filtro(d)); }); };
// Mostra 3 criaturas, uma delas do chefe da luta, se ele tiver alguma. O jogador escolhe (choose, em actions.js); o inimigo leva uma ao acaso.
// para: 'mao' ou 'campo'. menos: desconto que fica na carta. filtro(d): condição a mais.
function rastrear(b, s, op) {
  const pool = rastro(b, s, op), side = b.sides[s], { menos = 0, para = 'mao' } = op;
  if (!pool.length || b.winner) return;
  if (s !== 'player') { const id = pick(b, pool); return para === 'campo' ? void summon(b, s, id) : give(b, s, id, false, menos, 'gerada', null, { rast: true }); }
  const faro = side.passives.filter(id => PASSIVES[id].trackMore), n = 3 + faro.reduce((x, id) => x + PASSIVES[id].trackMore, 0);
  for (const id of faro) ativa(b, s, id);
  const dele = pool.filter(id => ENEMIES[b.enemyId].deck[id]), primeira = dele.length ? [pick(b, dele)] : [];
  const ids = shuffle(b, [...primeira, ...shuffle(b, pool.filter(id => !primeira.includes(id))).slice(0, n - primeira.length)]);
  b.fila.push({ tipo: 'rastrear', para, menos, cartas: ids.map(id => ({ uid: b.nextUid++, id })) });
  if (!b.escolha) proximaEscolha(b);
}
// ---------- Descartar, Revirar, remover e invocar do descarte ----------
// Ao descartar em dobro: pela Mensagem Repetida, pela Rainha do Drama ou pela primeira vez na luta (Última Mensagem). Uma fonte por carta, para não gastar as outras.
function emDobro(b, s, dobra) {
  const side = b.sides[s]; if (dobra) return true;
  const c = side.board.find(x => x.hp > 0 && !x.doomed && !x.used && def(x).dobraDescarte); if (c) return (c.used = true);
  const id = side.passives.find(x => PASSIVES[x].dobraPrimeiro && !side.once[x]); if (!id) return false;
  side.once[id] = true; ativa(b, s, id); return true;
}
// Só conta como descartar quando um efeito tira a carta da mão: magia usada, morte, troca inicial e mão cheia não contam.
// Ordem: o Ao descartar da carta, as criaturas que reagem e, por último, as passivas.
export function discard(b, s, uid, { dobra = false } = {}) {
  const side = b.sides[s], i = side.hand.findIndex(c => c.uid === uid); if (i < 0) return null;
  const [card] = side.hand.splice(i, 1), d = def(card);
  delete card.menosTurno; side.discard.push(card); side.descartadas++; side.turn.descartou = (side.turn.descartou || 0) + 1;
  countForPower(b, s, 'descarte');
  emit(b, 'discard', { side: s, uid, id: card.id }, t('{0}: descartou {1}.', side.name, d.name));
  if (d.onDiscard) for (let n = emDobro(b, s, dobra) ? 2 : 1; n > 0 && !b.winner; n--) { d.onDiscard(ctx(b, s, { spell: d.type === 'magia', card: uid })); resolveDeaths(b); }
  for (const c of [...side.board]) if (!b.winner && c.hp > 0 && side.board.includes(c)) def(c).onMyDiscard?.(ctx(b, s, { self: c.uid }), card);
  resolveDeaths(b);
  if (!b.winner) for (const id of side.passives) PASSIVES[id].onDiscard?.(ctx(b, s), card);
  return card;
}
// Tira cartas do descarte até o fim da luta. Não é descartar.
export function removePile(b, s, uids) {
  const side = b.sides[s], fora = uids.map(u => side.discard.find(c => c.uid === u)).filter(Boolean); if (!fora.length) return [];
  side.discard = side.discard.filter(c => !fora.includes(c)); side.turn.removeu = (side.turn.removeu || 0) + fora.length;
  emit(b, 'remove', { side: s, ids: fora.map(c => c.id) }, t('{0}: removeu do descarte: {1}.', side.name, fora.map(c => def(c).name).join(', ')));
  for (const card of fora) {
    if (b.winner) break;
    def(card).onRemoved?.(ctx(b, s, { carta: card, card: card.uid })); resolveDeaths(b);
    for (const c of [...side.board]) if (!b.winner && c.hp > 0 && side.board.includes(c)) def(c).onMyRemove?.(ctx(b, s, { self: c.uid }), card);
    if (!b.winner) for (const id of side.passives) PASSIVES[id].onRemove?.(ctx(b, s), card);
  }
  return fora;
}
// Invoca do descarte: do próprio lado ou, com dono, do descarte do oponente. "Se for invocado do descarte" só vale para o próprio.
export function fromPile(b, s, uid, { near = null, dono = s } = {}) {
  const pilha = b.sides[dono].discard, i = pilha.findIndex(c => c.uid === uid);
  if (i < 0 || b.winner || !openSlots(b, s).length) return false;
  const [card] = pilha.splice(i, 1); summon(b, s, card.id, { card, near }); resolveDeaths(b);
  const c = find(b, uid); if (dono !== s || !c || c.owner !== s || c.hp <= 0 || b.winner) return true;
  emit(b, 'revive', { side: s, uid });
  def(c).onRevive?.(ctx(b, s, { self: uid })); resolveDeaths(b);
  if (find(b, uid) && !b.winner) for (const id of b.sides[s].passives) PASSIVES[id].onRevive?.(ctx(b, s), c);
  return true;
}
// A carta do topo do baralho do lado s vai para o descarte dele, sem ativar Ao descartar. Baralho vazio: nada acontece.
export function mill(b, s) {
  const side = b.sides[s], card = side.deck.shift(); if (!card) return null;
  if (!def(card).token) side.discard.push(card);
  emit(b, 'mill', { side: s, id: card.id }, t('{0}: {1} foi do baralho para o descarte.', side.name, def(card).name));
  return card;
}
// Põe no descarte cartas criadas por efeito. Elas só existem nesta luta.
export function bury(b, s, ids, mais = {}) { for (const id of ids) b.sides[s].discard.push({ uid: b.nextUid++, id, ...mais }); emit(b, 'bury', { side: s, ids }, t('{0}: entrou no descarte: {1}.', b.sides[s].name, ids.map(id => CARDS[id].name).join(', '))); }
// Bad Boy de Dragão: depois de um golpe em que causou dano, vai para o descarte sem morrer.
export function embora(b) {
  for (const s of ['player', 'enemy']) for (const c of [...b.sides[s].board]) {
    if (!c.causou) continue;
    delete c.causou; if (!def(c).vaiEmbora || c.hp <= 0 || c.doomed || b.winner) continue;
    paraDescarte(b, c);
  }
}
// A criatura sai de campo para o descarte do dono, sem morrer. Ficha some.
function paraDescarte(b, c) {
  removeEquip(b, c); b.sides[c.owner].board = b.sides[c.owner].board.filter(x => x !== c); syncHorda(b);
  if (!isToken(c)) b.sides[c.home || c.owner].discard.push({ uid: c.uid, id: c.id });
  emit(b, 'bounce', { uid: c.uid, para: isToken(c) ? 'some' : 'descarte', side: c.home || c.owner }, t('{0} saiu de campo.', def(c).name));
}
// Dar um Tempo: sai para o descarte e volta de lá na mesma coluna, inteira. Uma ficha também volta, como ficha.
export function refresh(b, uid) {
  const c = find(b, uid); if (!c) return;
  if (c.home) return sendBack(b, uid);
  const s = c.owner, near = c.slot, ficha = isToken(c); paraDescarte(b, c);
  if (ficha) b.sides[s].discard.push({ uid: c.uid, id: c.id });
  if (fromPile(b, s, uid, { near }) && ficha && find(b, uid)) find(b, uid).token = true;
}
// Pedido de escolha do jogador. O inimigo resolve na hora, ao acaso; no alvo, prefere quem morre com o dano.
//   descartar: 3 cartas da mão. remover: cartas do descarte. embaralhar: carta da mão para o baralho. revirar: 3 cartas do descarte, menos a de uid "fora".
//   invocar: 3 criaturas do descarte com custo até "max" (dele: do descarte do oponente). fofoca: carta do descarte do oponente para o seu.
//   copiar: gera cópias de cartas do descarte (para: lista com 'mao' ou 'descarte', na ordem da escolha). alvo: criatura inimiga (efeito: 'dano', 'destruir' ou 'vacuo').
// n e min: quantas cartas, no máximo e no mínimo. compra: cartas compradas depois. por: carta que pediu; o "fim" dela recebe as cartas escolhidas, mesmo que nenhuma.
// As opções só são montadas quando a vez da escolha chega, porque a anterior pode mudar a mão e o descarte.
function pede(b, s, op) {
  if (b.winner) return;
  const e = { n: 1, min: op.n || 1, ...op };
  if (s === 'player' && b.active === 'player' && !b.encerrando) { b.fila.push(e); proximaEscolha(b); return; } // fora do turno dele, ou no fim, também é ao acaso
  const l = opcoes(b, s, e); if (!l.length) return semOpcao(b, s, e);
  if (e.tipo === 'alvo') return escolhido(b, s, e, [((e.efeito === 'dano' && l.find(x => find(b, x.uid).hp <= 3)) || pick(b, l)).uid]);
  escolhido(b, s, e, shuffle(b, l).slice(0, quantas(b, s, e, l)).map(c => c.uid));
}
const quantas = (b, s, e, l) => Math.min(e.n, l.length, e.tipo === 'invocar' ? openSlots(b, s).length : 99);
const REVIRA = 3;
// Descartar e invocar do descarte mostram só 3 opções sorteadas, na ordem em que estavam (pedido de K, 30/12).
const sorteadas = (b, l) => { if (l.length <= REVIRA) return l; const tres = shuffle(b, l).slice(0, REVIRA); return l.filter(c => tres.includes(c)); };
// Desconto que fica na carta Revirada: Casa Assombrada e, na primeira da luta, Contato de Emergência.
const descontoRevirar = (b, s) => { const side = b.sides[s]; return side.fields.reduce((n, f) => n + (def(f).rummageSaving || 0), 0) + side.passives.reduce((n, id) => n + (side.once[id] ? 0 : PASSIVES[id].rummageCoupon || 0), 0); };
function opcoes(b, s, e) {
  const side = b.sides[s], foe = b.sides[other(s)];
  if (e.tipo === 'descartar') return sorteadas(b, side.hand);
  if (e.tipo === 'embaralhar') return side.hand;
  if (e.tipo === 'remover' || e.tipo === 'copiar') return side.discard.filter(c => c.uid !== e.fora);
  if (e.tipo === 'fofoca') return foe.discard;
  if (e.tipo === 'revirar') return side.hand.length >= HAND_LIMIT ? [] : shuffle(b, side.discard.filter(c => c.uid !== e.fora)).slice(0, REVIRA);
  if (e.tipo === 'invocar') return openSlots(b, s).length ? sorteadas(b, (e.dele ? foe : side).discard.filter(c => voltavel(c, e.max))) : [];
  return foe.board.filter(c => c.hp > 0).map(c => ({ uid: c.uid, id: c.id }));
}
// O fim do efeito da carta que pediu a escolha.
function fimDe(b, s, e, cartas) { if (e.por && !b.winner) { CARDS[e.por].fim?.(ctx(b, s, { self: e.self ?? null, targets: e.targets || [], spell: CARDS[e.por].type === 'magia', field: CARDS[e.por].type === 'campo' }), cartas); resolveDeaths(b); } }
// Sem nada para escolher, o resto do efeito ainda acontece.
function semOpcao(b, s, e) { if (e.compra) draw(b, s, e.compra); fimDe(b, s, e, []); }
// Aplica a escolha. Também é chamado por choose, em actions.js.
export function escolhido(b, s, e, uids) {
  const side = b.sides[s], foe = b.sides[other(s)], acha = (l, u) => l.find(c => c.uid === u), tira = (x, k, u) => { const c = acha(x[k], u); if (c) x[k] = x[k].filter(y => y !== c); return c; };
  let cartas = [];
  if (e.tipo === 'remover') cartas = removePile(b, s, uids);
  else for (const [i, uid] of uids.entries()) {
    if (b.winner) return;
    let c = null;
    if (e.tipo === 'descartar') c = discard(b, s, uid, e);
    else if (e.tipo === 'alvo') { const g = ctx(b, s, { spell: !e.por || CARDS[e.por].type === 'magia' }); e.efeito === 'destruir' ? g.destroy(uid) : e.efeito === 'vacuo' ? g.distract(uid) : g.damage(uid, 3); }
    else if (e.tipo === 'invocar') { c = acha((e.dele ? foe : side).discard, uid); if (c) fromPile(b, s, uid, { dono: e.dele ? other(s) : s }); }
    else if (e.tipo === 'embaralhar') { c = tira(side, 'hand', uid); if (c) { delete c.menosTurno; intoDeck(b, s, [c], 'mao'); } }
    else if (e.tipo === 'fofoca') { c = tira(foe, 'discard', uid); if (c) { side.discard.push({ uid: c.uid, id: c.id }); emit(b, 'gossip', { side: s, id: c.id }, t('{0}: {1} veio do descarte do inimigo.', side.name, def(c).name)); } }
    else if (e.tipo === 'copiar') { c = acha(side.discard, uid); if (c) e.para[i] === 'mao' ? give(b, s, c.id, false, 0, 'copia') : bury(b, s, [c.id]); }
    else {
      const menos = descontoRevirar(b, s); c = tira(side, 'discard', uid); if (!c) continue;
      if (e.menos) c.menosTurno = (c.menosTurno || 0) + e.menos;
      if (menos) c.menos = (c.menos || 0) + menos;
      side.hand.push(c); emit(b, 'draw', { side: s, uid, de: 'descarte' }, t('{0} voltou para a mão.', def(c).name));
      for (const id of side.passives) if (PASSIVES[id].rummageCoupon && !side.once[id]) { side.once[id] = true; ativa(b, s, id); }
    }
    if (c) cartas.push(c);
    resolveDeaths(b);
  }
  resolveDeaths(b);
  if (e.compra && !b.winner) draw(b, s, e.compra);
  fimDe(b, s, e, cartas);
}
export const ESCOLHA_DE_CARTA = ['descartar', 'revirar', 'invocar', 'alvo', 'remover', 'embaralhar', 'fofoca', 'copiar'];
// Uma escolha por vez: a próxima da fila espera a atual.
export function proximaEscolha(b) {
  while (!b.escolha && b.fila?.length && !b.winner) {
    const e = b.fila.shift(); if (!ESCOLHA_DE_CARTA.includes(e.tipo)) { b.escolha = e; return; }
    const l = opcoes(b, 'player', e); if (!l.length) { semOpcao(b, 'player', e); continue; }
    const n = quantas(b, 'player', { n: 1, ...e }, l), desconto = e.tipo === 'revirar' && descontoRevirar(b, 'player');
    b.escolha = { ...e, n, min: Math.min(e.min ?? 1, n), ...(desconto && { desconto }), cartas: l.map(c => ({ ...c })) };
  }
}
// Resposta automática: a quantidade mínima, ao acaso. Vale quando o turno acaba com a escolha aberta.
export const aoAcaso = b => { const { cartas, min = 1 } = b.escolha; return shuffle(b, cartas).slice(0, min).map(c => c.uid); };
export const magiasDe = (b, cls) => { const { deck, archetypes } = CLASSES[cls]; return Object.keys(CARDS).filter(id => { const d = CARDS[id]; return d.type === 'magia' && (deck.includes(id) || archetypes[d.arch] || d.inicial === cls) && !trancada(b, cls, d, id) && !(b.cls !== cls && SO_NA_CLASSE[cls]?.includes(id)); }); };
const criaturasDe = (b, cls) => { const { deck, archetypes } = CLASSES[cls]; return Object.keys(CARDS).filter(id => { const d = CARDS[id]; return d.type === 'criatura' && !d.token && !d.tribute && (deck.includes(id) || archetypes[d.arch] || d.inicial === cls) && !trancada(b, cls, d, id); }); };
// Põe na mão uma carta criada por efeito. Ela só existe nesta luta.
// cap: veio de uma captura. menos: desconto que fica na carta até ela ser jogada.
// de, fonte: ver events.js.
// mais: outras marcas da carta (rast: criatura rastreada).
export function give(b, s, id, cap = false, menos = 0, de = cap ? 'captura' : 'gerada', fonte = null, mais = {}) {
  const side = b.sides[s], uid = b.nextUid++;
  if (side.hand.length >= HAND_LIMIT) return;
  side.hand.push({ uid, id, ...(cap && { cap }), ...(menos && { menos }), ...mais });
  emit(b, 'draw', { side: s, uid, de, fonte }, s === 'player' ? t('{0} entrou na sua mão.', def({ id }).name) : '');
}
// Quanto o herói deixa de sofrer no primeiro ataque direto de cada turno (guard em campo ou passiva).
export function guard(b, s) {
  const side = b.sides[s];
  if (side.guardUsed) return 0;
  side.guardUsed = true;
  for (const id of side.passives) if (PASSIVES[id].guard) ativa(b, s, id);
  return side.fields.reduce((n, f) => n + (def(f).guard || 0), 0) + side.passives.reduce((n, id) => n + (PASSIVES[id].guard || 0), 0);
}
export function buff(b, uid, a, h) {
  const c = find(b, uid);
  if (!c) return;
  c.atk += a; c.hp += h; c.maxHp += h;
  emit(b, 'buff', { target: uid, text2: `+${a}/+${h}` });
}
// Inverter: o ataque vira a vida, e a vida vira o ataque. Bônus de equipamento e de campo ficam por cima. A vida nunca fica abaixo de 1.
export function invert(b, uid) {
  const c = find(b, uid);
  if (!c || c.hp <= 0 || c.doomed) return;
  const vida = Math.max(1, c.atk);
  c.atk = c.hp; c.hp = c.maxHp = vida;
  emit(b, 'invert', { target: uid }, t('{0} inverteu: {1}/{2}.', def(c).name, c.atk, c.hp));
}
// Calar: a criatura perde os efeitos escritos na carta até sair de campo.
export function mute(b, uid) {
  const c = find(b, uid);
  if (!c || c.hp <= 0 || c.mute) return;
  c.mute = true;
  emit(b, 'mute', { target: uid }, t('{0} foi calada.', def(c).name));
}
// Tira um equipamento e só o que ele dava. Ataque e palavras-chave são somados na hora, em queries.js; a vida sai aqui.
export function dropEquip(b, c, q) {
  const d = def(q);
  if (!q.extra && !d.token) b.sides[q.by].discard.push({ uid: q.uid, id: q.id });
  if (d.hp) { c.maxHp = Math.max(1, c.maxHp - d.hp); c.hp = Math.min(c.hp, c.maxHp); }
  c.equips = c.equips.filter(x => x !== q);
}
// Tira todos: a criatura está saindo de campo.
export function removeEquip(b, c) { for (const q of [...c.equips]) dropEquip(b, c, q); }
// Magias de campo: diferentes ficam juntas. A repetida vai para o descarte e soma os turnos na que já está em campo; sem turnos (Caixote), soma um uso.
export function putField(b, s, id, uid = b.nextUid++) {
  const side = b.sides[s], turns = CARDS[id].turns ?? null, igual = side.fields.find(f => f.id === id);
  if (!igual) side.fields.push({ uid, id, turns });
  else { if (turns === null) igual.vezes = (igual.vezes || 1) + 1; else igual.turns += turns; side.discard.push({ uid, id }); }
  emit(b, 'field', { side: s, id, somou: !!igual });
}
export function dropField(b, s, f) {
  const side = b.sides[s];
  side.fields = side.fields.filter(x => x !== f);
  side.discard.push({ uid: f.uid, id: f.id });
}


export function ctx(b, s, extra = {}) {
  const foe = other(s);
  const plus = n => (extra.spell ? Math.max(0, n + b.sides[s].board.reduce((t, c) => t + (def(c).spellPower || 0), 0) - (extra.menos || 0)) : n);
  // Magia contra um herói imune: aparece "Imune!" e nada acontece.
  const barra = k => (extra.spell || extra.field) && typeof k === 'string' && k !== 'hero:' + s && spellProof(b, foe) && (emit(b, 'immune', { side: foe }, t('{0}: magias não o afetam.', b.sides[foe].name)), true);
  const g = {
    self: null, carta: null, targets: [], hero: 'hero:' + s, foeHero: 'hero:' + foe, side: b.sides[s], def,
    discount: n => { b.sides[s].discount = n; },
    mine: () => [...b.sides[s].board], theirs: () => [...b.sides[foe].board],
    damage: (t, n) => barra(t) ? 0 : (typeof t === 'string' ? damageHero(b, t.slice(5), plus(n)) : damageMany(b, [t], plus(n))),
    damageMany: (list, n) => damageMany(b, list, plus(n)),
    destroy: t => { const c = find(b, t); if (c) { c.doomed = true; resolveDeaths(b); } },
    destroyMany: list => { for (const u of list) { const c = find(b, u); if (c) c.doomed = true; } resolveDeaths(b); },
    atk: c => getAtk(b, c),
    copy: (c, n) => copyCreature(b, s, c, n),
    settle: () => resolveDeaths(b),
    // n alvos diferentes entre o herói e as criaturas inimigas
    sampleFoes: n => { const l = ['hero:' + foe, ...b.sides[foe].board.filter(c => c.hp > 0).map(c => c.uid)], r = []; while (r.length < n && l.length && !b.winner) { const t = pick(b, l); l.splice(l.indexOf(t), 1); r.push(t); } return r; },
    stress: n => stress(b, s, n),
    foeSummon: id => summon(b, foe, id),
    schedule: (id, turns) => { b.sides[s].agenda.push({ id, turns }); },
    shuffleIn: (id, n) => intoDeck(b, s, Array.from({ length: n }, () => ({ uid: b.nextUid++, id })), 'gerada', extra.self),
    foeHandToDeck: () => {
      const side = b.sides[foe], c = side.hand.length && pick(b, side.hand);
      if (!c) return;
      side.hand = side.hand.filter(x => x !== c); intoDeck(b, foe, [c], 'mao');
      emit(b, 'banner', { text2: t('{0} voltou para o baralho!', def(c).name), side: s });
    },
    // criatura volta para o baralho do dono; ficha some
    toDeck: u => {
      const c = find(b, u), dono = c && (c.home || c.owner);
      if (!c) return;
      removeEquip(b, c);
      b.sides[c.owner].board = b.sides[c.owner].board.filter(x => x !== c); syncHorda(b);
      if (!isToken(c)) intoDeck(b, dono, [{ uid: c.uid, id: c.id }]);
      emit(b, 'bounce', { uid: u, para: isToken(c) ? 'some' : 'baralho', side: dono }, t('{0} voltou para o baralho.', def(c).name));
    },
    // Pata de Metal: 1 de dano na criatura com mais vida, ou no herói. Os reforços valem só para o próximo golpe.
    paw: () => {
      const side = b.sides[s];
      if (b.winner || !side.passives.some(id => PASSIVES[id].paw)) return;
      const c = b.sides[foe].board.filter(x => x.hp > 0).sort((x, y) => y.hp - x.hp)[0], alvo = c ? c.uid : 'hero:' + foe, n = 1 + side.pawBonus, mata = side.pawKill;
      side.pawBonus = 0; side.pawKill = false;
      emit(b, 'paw', { target: alvo });
      if (!c) damageHero(b, foe, n);
      else if (damageMany(b, [alvo], n) && mata) c.doomed = true;
    },
    summonRandom: ids => summon(b, s, pick(b, ids), { near: extra.near }),
    summonFallen: grupo => { const l = b.sides[s].graves.filter(id => CARDS[id].tribe === grupo); if (l.length) summon(b, s, pick(b, l)); },
    copyFromDeck: () => { const d = b.sides[s].deck; if (d.length) give(b, s, pick(b, d).id, false, 0, 'copia', extra.self); },
    // o equipamento de quem morreu espera em uma criatura da mão, que entra com ele (ver playCard)
    passEquip: () => {
      const side = b.sides[s], i = side.discard.findIndex(c => c.uid === extra.equip?.uid), mao = side.hand.filter(c => def(c).type === 'criatura' && !c.gift);
      if (i < 0 || !mao.length) return;
      const [eq] = side.discard.splice(i, 1);
      pick(b, mao).gift = eq;
      emit(b, 'banner', { text2: t('{0} passou adiante!', def(eq).name), side: s });
    },
    castRandom: () => castRandom(b, s), shoot: (n, dano, op) => shoot(b, s, n, dano, op),
    cardKill: id => { for (const p of b.sides[s].passives) PASSIVES[p].onCardKill?.(g, id); },
    volley: () => { for (const id of b.sides[s].passives) PASSIVES[id].volley?.(g); },
    giveFeitico: () => give(b, s, pick(b, FEITICOS)), foeGiveFeitico: () => give(b, foe, pick(b, FEITICOS)),
    giveCreature: () => give(b, s, pick(b, CRIATURAS)),
    nullNext: () => { b.sides[foe].spellNull++; },
    summonFromDeck: id => {
      const d = b.sides[s].deck, i = d.findIndex(c => c.id === id);
      if (i >= 0 && openSlots(b, s).length) { const [card] = d.splice(i, 1); summon(b, s, id, { card }); }
    },
    // tira do baralho até n cópias da carta e põe na mão
    fetch: (id, n) => {
      const side = b.sides[s];
      for (let k = 0; k < n && side.hand.length < HAND_LIMIT; k++) {
        const i = side.deck.findIndex(c => c.id === id);
        if (i < 0) return;
        const [card] = side.deck.splice(i, 1);
        side.hand.push(card); emit(b, 'draw', { side: s, uid: card.uid, de: 'baralho' }, t('{0} veio do baralho.', def(card).name));
      }
    },
    // o mesmo, com a primeira carta do baralho desse tipo
    fetchType: type => { const c = b.sides[s].deck.find(x => def(x).type === type); if (c) g.fetch(c.id, 1); },
    // prende em uma criatura, de graça, o primeiro equipamento do baralho que não seja maldição
    equipFromDeck: t => {
      const d = b.sides[s].deck, i = d.findIndex(c => def(c).type === 'equipamento' && def(c).target[0] === 'aliada'), c = find(b, t);
      if (i >= 0 && c) attach(b, s, c, d.splice(i, 1)[0]);
    },
    // devolve à mão o último equipamento do descarte
    recoverEquip: () => {
      const side = b.sides[s], i = side.discard.findLastIndex(c => def(c).type === 'equipamento');
      if (i < 0 || side.hand.length >= HAND_LIMIT) return;
      const [card] = side.discard.splice(i, 1);
      side.hand.push(card); emit(b, 'draw', { side: s, uid: card.uid, de: 'descarte' }, t('{0} voltou para a mão.', def(card).name));
    },
    equipWeapon: (id, up = {}) => { equipWeapon(b, s, id); const w = b.sides[s].weapon; w.atk += up.atk || 0; w.dur += up.dur || 0; },
    // Arremesso em t. extra: dano a mais; sobra: o que passar da vida da criatura atinge o herói. Devolve true se a criatura vai morrer.
    throwAt: (t, { extra = 0, sobra = false, ...op } = {}) => {
      const n = throwPower(b, s, op) + extra, c = typeof t === 'number' ? find(b, t) : null;
      emit(b, 'arrow', { side: s, target: t, kunai: true });
      g.damage(t, n);
      if (sobra && c && c.hp < 0 && !barra(g.foeHero)) damageHero(b, foe, -c.hp);
      const matou = !!c && c.hp <= 0;
      for (const x of [...b.sides[s].board]) if (x.hp > 0 && !x.doomed) def(x).onThrow?.(ctx(b, s, { self: x.uid }));
      return matou;
    },
    foeDraw: n => draw(b, foe, n), foeHand: () => b.sides[foe].hand.length,
    stealCopy: () => { const h = b.sides[foe].hand; if (h.length) give(b, s, pick(b, h).id, false, 0, 'copia', extra.self); }, // copia uma carta da mão do outro lado
    capture: t => capture(b, s, t),
    poison: (t, n) => { if (!barra(t)) poison(b, t, n); }, poisonAll: n => { for (const c of [...b.sides[foe].board]) poison(b, c.uid, n); g.poison(g.foeHero, n); },
    // em uma criatura inimiga aleatória ou, sem nenhuma, no herói inimigo
    poisonRandom: n => g.poison(g.randomFoeCreature() ?? g.foeHero, n),
    poisonOf: t => find(b, t)?.poison || 0,
    // o Veneno de cada criatura inimiga age agora, sem diminuir
    burstPoison: () => { for (const c of [...b.sides[foe].board]) if (c.poison && c.hp > 0) damageMany(b, [c.uid], c.poison); },
    attachTo: (t, id) => { const c = find(b, t); if (c) attach(b, s, c, { uid: b.nextUid++, id }, true); },
    // cópias 1/1 das últimas n criaturas suas que morreram
    copyFallen: n => { for (const id of b.sides[s].fallenIds.slice(-n)) copyCreature(b, s, { id }); },
    // o equipamento de quem morreu volta para o baralho, em posição aleatória
    equipToDeck: () => { const side = b.sides[s], i = side.discard.findIndex(c => c.uid === extra.equip?.uid); if (i >= 0) intoDeck(b, s, side.discard.splice(i, 1), 'descarte'); },
    // embaralha no baralho até n magias do descarte, as últimas primeiro. skip: a magia que está sendo jogada
    // N cartas do descarte, ao acaso, voltam para o baralho
    recycle: n => { const side = b.sides[s], l = shuffle(b, side.discard.filter(c => !doAlem(c))).slice(0, n); side.discard = side.discard.filter(c => !l.includes(c)); if (l.length) intoDeck(b, s, l, 'descarte'); },
    recycleSpells: n => { const side = b.sides[s], l = side.discard.filter(c => def(c).type === 'magia' && !doAlem(c)).slice(-n); side.discard = side.discard.filter(c => !l.includes(c)); intoDeck(b, s, l, 'descarte'); },
    podeComprar: () => !!b.sides[s].deck.length || podeVoltar(b.sides[s]),
    chance: () => rand(b) < .5,
    ativa: id => ativa(b, s, id),
    activations: () => Object.values(b.sides[s].ativou).reduce((n, x) => n + x, 0),
    canHit: c => +(c.attacks > 0 && !c.stone && (!c.sick || hasKw(b, c, 'Investida'))),
    // Entrevista em Grupo: mostra as cartas do topo e espera a escolha (choose, em actions.js). Sem criatura, elas vão direto para o fundo.
    interview: n => {
      recomeca(b, s); const side = b.sides[s], cartas = side.deck.splice(0, n);
      if (cartas.some(c => def(c).type === 'criatura')) { b.escolha = { cartas }; return; }
      side.deck.push(...cartas); emit(b, 'banner', { text2: t('Nenhum candidato!'), side: s });
    },
    // Desfazer: a última magia comum do descarte
    lastMagic: () => b.sides[s].discard.findLast(c => def(c).type === 'magia'),
    undoSpell: () => { const side = b.sides[s], c = g.lastMagic(); if (!c || side.hand.length >= HAND_LIMIT) return; side.discard = side.discard.filter(x => x !== c); side.hand.push(c); emit(b, 'draw', { side: s, uid: c.uid, de: 'descarte' }, t('{0} voltou para a mão.', def(c).name)); },
    petrify: t => petrify(b, t), sleep: t => petrify(b, t, 'sono'), distract: t => petrify(b, t, 'distraido'), barrelBroken: () => barrelBroken(b, s),
    me: () => find(b, g.self), oneOf: l => pick(b, l), hiding: () => hidden(b, s), layMine: () => { b.sides[s].mines++; },
    lure: t => lure(b, t), steal: () => steal(b, s), stealCreature: t => stealCreature(b, s, t),
    sendBack: t => sendBack(b, t),
    inDiscard: () => b.sides[s].discard.some(c => c.uid === g.self),
    bounce: (t, mais) => bounce(b, t, mais), transform: (t, id) => transform(b, t, id),
    announce: text => emit(b, 'banner', { text2: text }),
    show: (type, data) => emit(b, type, data), // só animação, sem efeito nas regras
    // magia aleatória das classes: na mão (com desconto) ou lançada na hora, até um custo
    giveSpell: (classes, menos = 0) => give(b, s, pick(b, magiasDe(b, pick(b, classes))), false, menos, 'gerada', extra.self),
    castClass: (classes, max = 99) => castRandom(b, s, classes.flatMap(c => magiasDe(b, c)).filter(id => !CARDS[id].sorteia && CARDS[id].cost <= max)),
    summonClass: (cls, max = 99) => summon(b, s, pick(b, criaturasDe(b, cls).filter(id => CARDS[id].cost <= max)), { near: extra.near }),
    giveRandomSpell: () => give(b, s, pick(b, magiasDe(b, b.cls)), false, 0, 'gerada', extra.self),
    // true só na primeira vez em cada turno para esta criatura
    once: () => { const c = find(b, g.self); if (!c || c.used) return false; return (c.used = true); },
    // tira do descarte a criatura que acabou de morrer e devolve à mão
    recall: () => {
      const side = b.sides[s], i = side.discard.findIndex(c => c.uid === g.self);
      if (i < 0 || side.hand.length >= HAND_LIMIT) return false;
      side.hand.push(...side.discard.splice(i, 1));
      if (side.lastDead === g.self) side.lastDead = null;
      emit(b, 'draw', { side: s, uid: g.self, de: 'descarte' }, t('{0} voltou para a mão.', def(side.hand.at(-1)).name));
      returned(b, s);
      return true;
    },
    // Descartar. n, min, compra e por: ver pede. compra: cartas compradas depois, mesmo sem ter o que descartar
    discard: (op = {}) => pede(b, s, { tipo: 'descartar', compra: 0, self: g.self, ...op }),
    discardHand: () => { for (const c of [...b.sides[s].hand]) if (!b.winner) discard(b, s, c.uid); },
    discardCard: uid => discard(b, s, uid),
    // o oponente descarta n cartas ao acaso; devolve as cartas
    foeDiscard: n => { const l = []; for (let i = 0; i < n && !b.winner; i++) { const c = pick(b, b.sides[foe].hand), d = c && discard(b, foe, c.uid); if (d) l.push(d); } return l; },
    removeCards: op => pede(b, s, { tipo: 'remover', self: g.self, ...op }),
    shuffleHand: () => pede(b, s, { tipo: 'embaralhar' }),
    gossip: () => pede(b, s, { tipo: 'fofoca' }),
    copyPile: para => pede(b, s, { tipo: 'copiar', para, n: para.length }),
    fromPile: uid => fromPile(b, s, uid),
    // Contatos Antigos: Revirar sem escolha, uma carta aleatória do descarte. Leva os descontos de quem é Revirada. Devolve false com a mão cheia ou o descarte vazio.
    pileToHand: () => { const side = b.sides[s], c = side.hand.length < HAND_LIMIT && pick(b, side.discard); if (!c) return false; escolhido(b, s, { tipo: 'revirar' }, [c.uid]); return true; },
    // a carta que acabou de ser removida do descarte é invocada. Some ao morrer: ela já saiu da luta.
    riseRemoved: () => summon(b, s, g.carta.id, g.carta.copia ? { card: { uid: b.nextUid++, id: g.carta.id, copia: true } } : {}),
    // todos os inimigos: as criaturas e o herói
    hitAll: n => { g.damageMany(g.theirs().map(c => c.uid), n); if (!b.winner) g.damage(g.foeHero, n); },
    foePile: () => b.sides[foe].discard.length,
    // a carta descartada volta para a mão no fim do turno
    returnLater: () => { if (extra.card) b.sides[s].returning.push(extra.card); },
    minhaVez: () => b.active === s,
    // restaura n de um personagem ferido aliado, ao acaso: o herói ou uma criatura
    healAny: n => { const side = b.sides[s], l = [...(side.hp < side.maxHp ? ['hero'] : []), ...side.board.filter(c => c.hp > 0 && c.hp < c.maxHp).map(c => c.uid)]; if (!l.length) return false; const q = pick(b, l); g.heal(n, q); return true; },
    // enche a mesa com criaturas do descarte, ao acaso
    fillFromPile: () => { for (const c of shuffle(b, b.sides[s].discard.filter(x => voltavel(x, 99))).slice(0, openSlots(b, s).length)) fromPile(b, s, c.uid); },
    refresh: t => refresh(b, t), mill: () => mill(b, s), millFoe: () => mill(b, foe), bury: (ids, mais) => bury(b, s, ids, mais),
    // uma criatura aleatória do baralho vai para o descarte
    deckToPile: () => { const side = b.sides[s], c = pick(b, side.deck.filter(x => def(x).type === 'criatura')); if (!c) return false; side.deck = side.deck.filter(x => x !== c); side.discard.push(c); emit(b, 'mill', { side: s, id: c.id }, t('{0}: {1} foi do baralho para o descarte.', side.name, def(c).name)); return true; },
    sampleCreatures: n => shuffle(b, b.sides[foe].board.filter(c => c.hp > 0 && !c.doomed)).slice(0, n).map(c => c.uid),
    // Revirar. menos: desconto da escolhida, só neste turno. fora: carta que não aparece. Devolve false se não há o que revirar.
    rummage: ({ menos = 0, fora = null } = {}) => { const e = { tipo: 'revirar', menos, fora }, tem = b.sides[s].discard.some(c => c.uid !== fora); if (tem) pede(b, s, e); return tem; },
    callBack: (op = {}) => pede(b, s, { tipo: 'invocar', max: 3, ...op }),
    pickFoe: (op = {}) => pede(b, s, { tipo: 'alvo', efeito: 'dano', ...op }),
    // o mesmo, mas só no fim do turno em que ela morreu
    recallLater: () => { b.sides[s].returning.push(g.self); },
    heal: (n, t) => (typeof t === 'number' ? healCreature(b, t, n) : heal(b, s, n)), draw: n => draw(b, s, n, extra.campo ?? extra.self ?? null), summon: id => summon(b, s, id, { near: extra.near }),
    give: id => give(b, s, id, false, 0, 'gerada', extra.self),
    buff: (t, a, h) => buff(b, t, a, h), invert: t => invert(b, t), mute: t => mute(b, t),
    // a próxima capturada que você jogar: menos (custo) e bonus (ataque e vida). Somam.
    nextCaptured: ({ menos = 0, bonus = 0 }) => { const x = b.sides[s].capNext || { menos: 0, bonus: 0 }; b.sides[s].capNext = { menos: x.menos + menos, bonus: x.bonus + bonus }; },
    buffNext: (a, h) => { const x = b.sides[s].nextBuff || { atk: 0, hp: 0 }; b.sides[s].nextBuff = { atk: x.atk + a, hp: x.hp + h }; },
    // ataque a mais para a próxima criatura desse grupo jogada da mão; acumula
    buffNextOf: (grupo, n) => { b.sides[s].nextOf[grupo] = (b.sides[s].nextOf[grupo] || 0) + n; },
    temp: (t, a, kw) => { const c = find(b, t); if (c) { c.tempAtk += a; if (kw) c.tempKw.push(kw); emit(b, 'buff', { target: t, text2: a || !kw ? `+${a}` : nomePalavra(kw) }); } },
    extraAttack: t => { const c = find(b, t); if (c) c.attacks += 1; },
    randomFoe: () => pick(b, ['hero:' + foe, ...b.sides[foe].board.filter(c => c.hp > 0).map(c => c.uid)]),
    randomAlly: () => pick(b, b.sides[s].board.filter(c => c.hp > 0 && !c.doomed).map(c => c.uid)),
    randomFoeCreature: () => pick(b, b.sides[foe].board.filter(c => c.hp > 0).map(c => c.uid)),
    revive: () => {
      const side = b.sides[s], i = side.discard.findIndex(c => c.uid === side.lastDead);
      if (i >= 0 && side.board.length < SLOTS) { const u = side.lastDead; side.lastDead = null; fromPile(b, s, u); }
    },
    // ---------- Terceiros baralhos ----------
    // Prende n Peças na criatura, de graça. conta: entram na conta do Robô de Corda.
    equipPeca: (t, n, conta = true) => { for (let i = 0; i < n; i++) { const c = find(b, t); if (c && c.hp > 0) attach(b, s, c, { uid: b.nextUid++, id: 'peca' }, true, conta); } },
    // equipamentos que este lado prendeu nas próprias criaturas, em todas ou em uma
    equips: t => b.sides[s].board.filter(c => t === undefined || c.uid === t).reduce((n, c) => n + c.equips.filter(q => q.by === s).length, 0),
    // Juntar as Sucatas: destrói uma, e a outra recebe o ataque, a vida e os equipamentos dela. Eles não contam como Peças novas.
    merge: (de, para) => {
      const a = find(b, de), c = find(b, para); if (!a || !c || a === c) return;
      const meus = a.equips.filter(q => q.by === s), vida = Math.max(0, a.hp - meus.reduce((n, q) => n + (def(q).hp || 0), 0));
      a.equips = a.equips.filter(q => !meus.includes(q));
      if (a.atk > 0 || vida) buff(b, para, Math.max(0, a.atk), vida);
      for (const q of meus) attach(b, s, c, { uid: q.uid, id: q.id }, q.extra, false);
      a.doomed = true; resolveDeaths(b);
    },
    // Mestre Ji: o ataque da criatura fica em 0 até o próximo turno deste lado
    zero: t => { const c = find(b, t); if (c) { c.zerado = s; emit(b, 'buff', { target: t, text2: '0' }); } },
    // Mestre Woo: tira até n de ataque da criatura e devolve quanto tirou
    drainAtk: (t, n) => { const c = find(b, t), x = c ? Math.min(n, getAtk(b, c)) : 0; if (x > 0) { c.atk -= x; emit(b, 'buff', { target: t, text2: '−' + x }); } return x; },
    // Chefe do Clã: ativa de novo o Ao entrar das outras criaturas, com alvo aleatório. Outro Chefe do Clã não conta.
    repeatEnter: () => {
      for (const x of b.sides[s].board.filter(x => x.uid !== g.self && x.id !== g.me()?.id && def(x).onEnter)) {
        if (b.winner || !find(b, x.uid) || x.hp <= 0) continue;
        def(x).onEnter(ctx(b, s, { self: x.uid, targets: (def(x).target || []).map(spec => pick(b, validTargets(b, s, spec, def(x)))).filter(u => u !== undefined) })); resolveDeaths(b);
      }
    },
    entered: () => b.sides[s].turn.entrou || 0, // criaturas deste lado que entraram neste turno
    rastrear: op => rastrear(b, s, op),
    giveTracked: () => give(b, s, pick(b, rastro(b, s, {})), false, 0, 'gerada', extra.self, { rast: true }),
    // desconto permanente nas criaturas rastreadas que já estão na mão
    discountTracked: n => { for (const c of b.sides[s].hand) if (c.rast) c.menos = (c.menos || 0) + n; },
    nextTracked: (a, h) => { const x = b.sides[s].rastNext || { atk: 0, hp: 0 }; b.sides[s].rastNext = { atk: x.atk + a, hp: x.hp + h }; },
    livres: () => openSlots(b, s).length,
    ...weaponCtx(b, s),
    ...extra,
  };
  return g;
}

