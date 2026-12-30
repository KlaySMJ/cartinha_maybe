// Armas, Oferenda e Fumaça. O estado existe nos dois lados: usam armas o Shinobi e o Lince (rodada 8).
import { t } from '../../idiomas/index.js';
import { nomePalavra } from '../../data/keywords.js';
import { PASSIVES } from '../../data/passives/index.js';
import { HAND_LIMIT } from '../../data/config.js';
import { resolveDeaths } from './deaths.js';
import { ativa, countForPower, ctx, damageHero, damageMany, embora, foeAttacked, soak } from './effects.js';
import { emit } from './events.js';
import { def, find, getAtk, hidden, other } from './queries.js';
import { cutTurn } from './actions.js';

export const MAX_SMOKE = 3;
export const weaponState = () => ({ weapon: null, weaponTemp: 0, smoke: 0, offered: false, stepped: false, noFace: false, heroAttacks: 1 });

// ---------- Consultas ----------
export function getWeaponAtk(b, s) {
  const side = b.sides[s];
  if (!side.weapon) return 0;
  const aura = side.board.reduce((n, c) => n + (def(c).weaponBonus || 0), 0);
  return Math.max(0, side.weapon.atk + side.weaponTemp + aura);
}
const weaponKw = (w, kw) => w.kw.includes(kw) || !!def(w).kw?.includes(kw);
const myTurn = (b, s) => !b.winner && b.phase === 'main' && b.active === s;
export function canHeroAttack(b, s) {
  const w = b.sides[s].weapon;
  return myTurn(b, s) && !!w && w.attacks > 0 && !b.sides[s].heroStone && getWeaponAtk(b, s) > 0 && !(b.sides[s].noFace && !b.sides[other(s)].board.length);
}
export function heroAttackTargets(b, s) {
  const side = b.sides[s], foe = other(s), list = b.sides[foe].board.map(c => c.uid);
  if (!side.weapon) return [];
  if (side.noFace) return list; // Treino na Cachoeira: neste turno, só criaturas
  if (!list.length || hidden(b, foe) || side.stepped || weaponKw(side.weapon, 'Ímpeto')) list.push('hero:' + foe);
  return list;
}
export const canOffer = (b, c) => myTurn(b, c.owner) && !!def(c).offer && !b.sides[c.owner].offered;

// ---------- Arma ----------
function dropWeapon(b, s) {
  const side = b.sides[s], w = side.weapon;
  if (w && !def(w).token) side.discard.push({ uid: w.uid, id: w.id });
  side.weapon = null; // as melhorias somem com a arma
}
// A arma quebrou: avisa passivas e criaturas. A do deck vai para o descarte.
function breakWeapon(b, s) {
  const side = b.sides[s], w = side.weapon, name = def(w).name;
  if (w.garantia && side.hand.length < HAND_LIMIT) { side.weapon = null; side.hand.push({ uid: w.uid, id: w.id }); emit(b, 'draw', { side: s, uid: w.uid, de: 'arma' }, t('{0} voltou para a mão: estava na garantia.', name)); }
  dropWeapon(b, s);
  emit(b, 'weapon', { side: s }, t('{0} quebrou.', name));
  if (side.dourada && !side.weapon) { side.dourada = false; equipWeapon(b, s, 'kunai_dourada'); } // Kunai Dourada: a próxima que quebra vira outra
  for (const p of b.sides[s].passives) PASSIVES[p].onBreak?.(ctx(b, s));
  for (const c of [...b.sides[s].board]) if (c.hp > 0 && !c.doomed) def(c).onBreak?.(ctx(b, s, { self: c.uid }));
}
const wear = (b, s) => { const side = b.sides[s]; if (!def(side.weapon).forever && !side.fields.some(f => def(f).keepsWeapon) && --side.weapon.dur <= 0) breakWeapon(b, s); };
// Arremesso: gasta 1 de durabilidade (ou quebra a arma) e devolve o dano. Sem arma, é uma Kunai de 1, que não conta como arma.
// kunai: arremessa uma Kunai avulsa, sem gastar a arma.
export function throwPower(b, s, { quebra = false, kunai = false } = {}) {
  const side = b.sides[s], bonus = side.passives.reduce((n, p) => n + (PASSIVES[p].throwBonus || 0), 0);
  const dur = side.passives.find(p => PASSIVES[p].throwDur);
  if (dur && side.weapon && !quebra && !side.turn.mira) { side.turn.mira = true; side.weapon.dur += PASSIVES[dur].throwDur; ativa(b, s, dur); } // Mira de Fliperama: antes do desgaste, então a arma não quebra
  if (kunai || !side.weapon) return 1 + bonus;
  const n = getWeaponAtk(b, s);
  if (quebra) breakWeapon(b, s); else wear(b, s);
  return n + bonus;
}
export function equipWeapon(b, s, id, uid = b.nextUid++) {
  const side = b.sides[s], d = def({ id });
  dropWeapon(b, s);
  side.weapon = { uid, id, atk: d.atk, dur: d.dur, kw: [], attacks: side.heroAttacks };
  for (const p of side.passives) PASSIVES[p].onEquip?.(side.weapon, d, ctx(b, s));
  emit(b, 'weapon', { side: s, equipou: id }, t('{0}: arma equipada, {1} {2}/{3}.', side.name, d.name, side.weapon.atk, side.weapon.dur));
}
// É Meu!: a arma do outro lado vai para a mão do lado s, sem os bônus. Quem chama guarda a carta (ver stealCreature).
export function stealWeapon(b, s) {
  const dono = b.sides[other(s)], w = dono.weapon;
  if (!w) return null;
  dono.weapon = null; dono.weaponTemp = 0;
  emit(b, 'steal', { what: 'arma', id: w.id }, t('{0} roubou {1}.', b.sides[s].name, def(w).name));
  return w;
}
// As presas do javali: não quebram e não saem.
export function growTusks(b, s) {
  const side = b.sides[s]; dropWeapon(b, s);
  side.weapon = { uid: b.nextUid++, id: 'presas', atk: def({ id: 'presas' }).atk, dur: 1, kw: [], attacks: 1 };
  side.heroAttacks = 1; side.weaponTemp = 0;
}

// Melhora a arma. Sem arma, a passiva da classe pode fornecer uma (a Kunai), que já recebe a melhoria.
export function improveWeapon(b, s, { atk = 0, dur = 0, kw = null, temp = 0 }) {
  const side = b.sides[s];
  if (!side.weapon) {
    const spare = side.passives.map(p => PASSIVES[p].spareWeapon).find(Boolean);
    if (!spare) return;
    equipWeapon(b, s, spare); ativa(b, s, side.passives.find(p => PASSIVES[p].spareWeapon));
  }
  const w = side.weapon;
  w.atk += atk + (def(w).reforma || 0); w.dur += dur; side.weaponTemp += temp;
  if (kw && !w.kw.includes(kw)) w.kw.push(kw);
  countForPower(b, s, 'melhoria');
  const mais = atk + temp + (def(w).reforma || 0), parts = [mais && t('+{0} de ataque', mais), dur && t('+{0} de durabilidade', dur), kw && nomePalavra(kw)].filter(Boolean);
  emit(b, 'weapon', { side: s, melhorou: true }, t('{0} melhorou: {1}.', def(w).name, parts.join(', ')));
}

export function heroAttack(b, target) {
  const s = b.active, side = b.sides[s], foe = other(s), w = side.weapon;
  if (!canHeroAttack(b, s)) throw new Error(w ? t('Seu herói já atacou neste turno.') : t('Você não tem uma arma.'));
  if (!heroAttackTargets(b, s).includes(target)) throw new Error(t('Alvo inválido.'));
  const a = getWeaponAtk(b, s) + (find(b, target)?.poison ? def(w).vsPoison || 0 : 0), name = def(w).name;
  side.heroAttacks--; w.attacks--;
  emit(b, 'attack', { uid: 'hero:' + s, target }, t('{0}: ataque com {1} em {2}.', side.name, name, typeof target === 'string' ? b.sides[foe].name : def(find(b, target)).name));
  if (typeof target === 'string') damageHero(b, foe, a);
  else {
    const calmo = !def(w).reach && !side.once.calmo && side.passives.some(p => PASSIVES[p].calmAttack);
    if (calmo) { side.once.calmo = true; ativa(b, s, side.passives.find(p => PASSIVES[p].calmAttack)); }
    else if (!def(w).reach && getAtk(b, find(b, target)) > 0) for (const p of side.passives) if (PASSIVES[p].softAttack) ativa(b, s, p);
    const t = find(b, target), back = calmo || def(w).reach ? 0 : Math.max(0, getAtk(b, t) - side.passives.reduce((n, p) => n + (PASSIVES[p].softAttack || 0), 0)), dado = soak(b, t, a), excess = dado - t.hp;
    t.hp -= dado; if (dado > 0) t.hurt = true;
    if (dado) emit(b, 'damage', { hits: [{ target, n: dado }] });
    if (damageHero(b, s, back) > 0) t.causou = true;
    if (excess > 0 && weaponKw(w, 'Atropelar')) damageHero(b, foe, excess);
  }
  // Quebra Tudo em Volta e efeitos da própria arma
  const volta = side.passives.reduce((n, p) => n + (PASSIVES[p].sweep || 0), 0);
  if (volta) damageMany(b, b.sides[foe].board.filter(c => c.uid !== target && c.hp > 0).map(c => c.uid), volta);
  def(w).onStrike?.(ctx(b, s, { targets: [target] }));
  foeAttacked(b, s, 'hero:' + s, target);
  if (def(w).growth) { w.atk += def(w).growth; emit(b, 'weapon', { side: s }, t('{0}: +{1} de ataque.', name, def(w).growth)); }
  if (side.weapon === w) wear(b, s);
  resolveDeaths(b); embora(b);
  cutTurn(b);
}

// ---------- Oferenda ----------
// Sacrificar marca a criatura; a Oferenda ativa junto com a morte (ver deaths.js).
export function offer(b, uid) {
  const c = find(b, uid);
  if (!c || !canOffer(b, c)) throw new Error(c && def(c).offer ? t('Você só pode fazer uma Oferenda por turno.') : t('Esta criatura não tem Oferenda.'));
  b.sides[c.owner].offered = true;
  c.doomed = c.sacrificed = true;
  resolveDeaths(b);
  cutTurn(b);
}

// ---------- Fumaça ----------
export function gainSmoke(b, s, n) {
  const side = b.sides[s], real = Math.min(n, MAX_SMOKE - side.smoke);
  if (real <= 0) return;
  side.smoke += real;
  emit(b, 'smoke', { side: s, n: real }, t('{0}: +{1} de Fumaça ({2}/{3}).', side.name, real, side.smoke, MAX_SMOKE));
  for (const c of [...side.board]) if (c.hp > 0 && !c.doomed) def(c).onSmoke?.(ctx(b, s, { self: c.uid }));
}
export function spendSmoke(b, s, n, text = t('{0}: {1} de Fumaça usada.', b.sides[s].name, n), anulou = false) {
  const side = b.sides[s], real = Math.min(n, side.smoke);
  if (real <= 0) return 0;
  side.smoke -= real;
  emit(b, 'smoke', { side: s, n: -real, anulou }, text);
  return real;
}
// Devolve true se uma carga de Fumaça anulou o dano por completo.
export function smokeBlocks(b, s) {
  if (!spendSmoke(b, s, 1, t('{0}: a Fumaça anulou o dano.', b.sides[s].name), true)) return false;
  for (const p of b.sides[s].passives) PASSIVES[p].onSmokeBlock?.(ctx(b, s));
  return true;
}

// ---------- Turno ----------
export function weaponTurnStart(side) {
  side.offered = false; side.heroAttacks = 1;
  if (side.weapon) side.weapon.attacks = 1;
}
export function weaponTurnEnd(side) { side.weaponTemp = 0; side.stepped = side.noFace = false; }

// Funções acrescentadas ao contexto "g" dos efeitos.
export const weaponCtx = (b, s) => ({
  improve: up => improveWeapon(b, s, up),
  smoke: n => gainSmoke(b, s, n),
  spendSmoke: n => spendSmoke(b, s, n),
  warranty: () => { const w = b.sides[s].weapon; if (w) { w.garantia = true; emit(b, 'weapon', { side: s }, t('{0} está na garantia.', def(w).name)); } },
  charge: n => { b.sides[s].charge += n; },
  extraHeroAttack: () => { const side = b.sides[s]; side.heroAttacks++; if (side.weapon) side.weapon.attacks++; },
  shadowStep: () => { b.sides[s].stepped = true; },
  weaponAtk: () => getWeaponAtk(b, s),
  // Troca de Mão: só os números da própria arma; bônus de campo e do turno ficam por cima
  swapWeapon: () => { const w = b.sides[s].weapon; if (!w) return; [w.atk, w.dur] = [w.dur, Math.max(1, w.atk)]; emit(b, 'weapon', { side: s }, t('{0} trocou: {1}/{2}.', def(w).name, w.atk, w.dur)); },
});
