// Simula runs para estimar dificuldade.
//   npm run simular -- 300        300 runs com um jogador forte (60 tentativas por turno)
//   npm run simular -- 300 4      o mesmo com um jogador iniciante (4 tentativas por turno)
//   CLASSE=shinobi npm run simular -- 300 4   com outra classe
//   npm run simular -- 300 4 r1   só a rodada 1, com o deck inicial: 300 lutas contra cada inimigo
// O jogador simulado testa várias sequências de jogadas por turno e fica com a melhor; é uma estimativa, não um humano.
import { ENEMIES } from '../src/data/enemies/index.js';
import { CARDS } from '../src/data/cards/index.js';
import { act, attackTargets, canAttack, canHeroAttack, canOffer, getWeaponAtk, heroAttackTargets, createBattle, mulligan, validTargets, whyNotPlay, whyNotPower } from '../src/engine/battle/index.js';
import { enemyTurn, value } from '../src/engine/ai/index.js';
import { battleSeed, enemyOf, newRun, takePack, takePassive, winBattle } from '../src/engine/run/index.js';

const RUNS = Number(process.argv[2] || 200), TRIES = Number(process.argv[3] || 60);
const any = l => l[Math.floor(Math.random() * l.length)];
const combos = (l, k) => k === 0 ? [[]] : l.flatMap((x, i) => combos(l.slice(i + 1), k - 1).map(r => [x, ...r]));

function actions(b) {
  const p = b.sides.player, out = [];
  if (p.pending) return p.pending.valid.map(target => ({ t: 'choose', target }));
  for (const c of p.hand) {
    if (whyNotPlay(b, 'player', c.uid)) continue;
    const d = CARDS[c.id];
    let targets = [[]];
    // 'criatura' aceita os dois lados, mas ninguém mira na própria de propósito
    for (const spec of d.target || []) targets = targets.flatMap(t => validTargets(b, 'player', spec === 'criatura' && b.sides.enemy.board.length ? 'inimiga' : spec).map(x => [...t, x]));
    for (const tributes of combos(p.board.map(x => x.uid), d.tribute || 0)) for (const t of targets) out.push({ t: 'play', uid: c.uid, tributes, targets: t });
  }
  for (const c of p.board) if (canAttack(b, c)) for (const target of attackTargets(b, c)) out.push({ t: 'attack', uid: c.uid, target });
  if (canHeroAttack(b, 'player')) for (const target of heroAttackTargets(b, 'player')) out.push({ t: 'heroAttack', target });
  for (const c of p.board) if (canOffer(b, c)) out.push({ t: 'offer', uid: c.uid });
  if (!whyNotPower(b)) out.push({ t: 'power' });
  return out;
}
function score(b) {
  if (b.winner) return b.winner === 'player' ? 1e6 : -1e6;
  const { player: p, enemy: e } = b.sides, sum = s => s.board.reduce((n, c) => n + value(b, c), 0);
  return p.hp * 0.7 - e.hp * 1.5 + sum(p) * 1.5 - sum(e) * 1.8 + p.hand.length + (p.board.length ? 3 : 0) + (p.weapon ? getWeaponAtk(b, 'player') * Math.min(2, p.weapon.dur) * 1.2 : 0) + p.smoke * 2;
}
function playerTurn(b) {
  let best = [], bestScore = -Infinity;
  for (let i = 0; i < TRIES; i++) {
    const c = structuredClone(b), seq = [], offering = Math.random() < 0.5; // metade das tentativas não faz Oferenda
    for (;;) {
      const list = c.winner ? [] : actions(c).filter(a => offering || a.t !== 'offer');
      if (!list.length || (!c.sides.player.pending && Math.random() < 0.06)) break;
      const a = any(list); act(c, a); seq.push(a);
    }
    const s = score(c);
    if (s > bestScore) { bestScore = s; best = seq; }
  }
  for (const a of best) act(b, a);
  if (!b.winner) act(b, { t: 'end' });
}

const stat = Object.fromEntries(Object.keys(ENEMIES).map(id => [id, { n: 0, w: 0, turns: 0, hp: 0, long: 0, deck: 0 }]));
let wins = 0;
const onlyFirst = process.argv[4] === 'r1', first = Object.keys(ENEMIES).filter(id => ENEMIES[id].round === 1);
for (let i = 0; i < RUNS * (onlyFirst ? first.length : 1); i++) {
  const run = newRun(1000 + i, process.env.CLASSE || 'cacador');
  if (onlyFirst) run.enemies[0] = first[i % first.length];
  while (run.stage === 'missao') {
    const id = enemyOf(run), b = createBattle({ cls: run.cls, deck: run.deck, enemyId: id, passives: run.passives, seed: battleSeed(run) });
    mulligan(b, b.sides.player.hand.filter(c => CARDS[c.id].cost > 2).map(c => c.uid));
    while (!b.winner) b.active === 'player' ? playerTurn(b) : enemyTurn(b);
    const s = stat[id], t = b.sides.player.turns;
    s.n++; s.turns += t; if (t > 9) s.long++; if (b.endReason === 'deck') s.deck++;
    if (b.winner !== 'player') break;
    s.w++; s.hp += b.sides.player.hp;
    if (onlyFirst) break;
    winBattle(run, {});
    if (run.stage === 'pacote') takePack(run, Math.floor(Math.random() * 3));
    if (run.stage === 'passiva') takePassive(run, Math.floor(Math.random() * 3));
    if (run.stage === 'vitoria') wins++;
  }
}
if (!onlyFirst) console.log(`${RUNS} runs, vitória nas 3 rodadas: ${(100 * wins / RUNS).toFixed(0)}%`);
console.table(Object.fromEntries(Object.entries(stat).filter(([, s]) => s.n).map(([id, s]) => [`R${ENEMIES[id].round} ${ENEMIES[id].name}`, {
  lutas: s.n, 'vitória %': +(100 * s.w / s.n).toFixed(0), 'turnos (média)': +(s.turns / s.n).toFixed(1), 'vida restante': +(s.hp / s.w).toFixed(0), 'acima de 9 turnos %': +(100 * s.long / s.n).toFixed(0), 'fim por deck %': +(100 * s.deck / s.n).toFixed(0) }])));
