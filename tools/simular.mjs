// Simula runs para achar exageros e erros de equilíbrio. A palavra final é de quem joga.
//   npm run simular                       100 runs com cada classe
//   npm run simular -- 300 cacador        300 runs com uma classe
//   npm run simular -- 50 todas forte     nível do jogador: rapido, normal ou forte (mais lento)
//   npm run treinar                       reaprende o valor das cartas; rode depois de criar ou mudar cartas
//   npm run simular -- 100 shinobi normal silverpawn   só essa luta, com baralhos sorteados até a rodada dela
//   --novo no fim: usa o segundo baralho da classe, com as recompensas novas. --novas: baralho original com as recompensas novas
import { LAST_ROUND } from '../src/data/config.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { battleSeed, enemyOf, leaveShop, newRun, takePack, takePassive, takeSpecial, winBattle } from '../src/engine/run/index.js';
import { escolhePacote, escolheUm, fazCompras, NIVEIS, trocaInicial, turno } from './jogador.mjs';

const [N = '100', classe = 'todas', nivel = 'normal', so] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const op = process.argv.includes('--novo') ? { baralho: 'novo' } : process.argv.includes('--novas') ? { novas: true } : {};
if (!NIVEIS[nivel] || (classe !== 'todas' && !CLASSES[classe]) || (so && !ENEMIES[so])) { console.error('Uso: npm run simular -- <runs> <todas|' + Object.keys(CLASSES).join('|') + '> <' + Object.keys(NIVEIS).join('|') + '> [inimigo]'); process.exit(1); }
const pc = (a, b) => (b ? Math.round(100 * a / b) : 0);

function luta(run, id) {
  const b = createBattle({ cls: run.cls, deck: run.deck, enemyId: id, passives: run.passives, bonusHp: run.bonusHp, novas: run.novas, seed: battleSeed(run) });
  mulligan(b, trocaInicial(b));
  while (!b.winner) b.active === 'player' ? turno(b, NIVEIS[nivel]) : enemyTurn(b);
  return b;
}
function recompensa(run) {
  winBattle(run, {});
  if (run.stage === 'pacote') takePack(run, escolhePacote(run));
  if (run.stage === 'passiva') takePassive(run, escolheUm(run));
  if (run.stage === 'especial') takeSpecial(run, escolheUm(run));
  if (run.stage === 'loja') { fazCompras(run); leaveShop(run); }
}
for (const cls of classe === 'todas' ? Object.keys(CLASSES) : [classe]) {
  const stat = {}; let ganhas = 0;
  for (let i = 0; i < +N; i++) {
    const run = newRun(1000 + i, cls, op); if (so) run.enemies[ENEMIES[so].round - 1] = so;
    while (run.stage === 'missao') {
      const id = enemyOf(run), pula = so && id !== so;
      if (!pula) {
        const b = luta(run, id), s = stat[id] ??= { n: 0, w: 0, t: 0, hp: 0, aperto: 0, deck: 0 }, p = b.sides.player;
        s.n++; s.t += p.turns; if (b.endReason === 'deck') s.deck++;
        if (b.winner !== 'player') break;
        s.w++; s.hp += p.hp / p.maxHp; if (p.hp <= p.maxHp / 3) s.aperto++;
        if (so) break;
      }
      recompensa(run);
    }
    if (run.stage === 'vitoria') ganhas++;
  }
  console.log(`\n${CLASSES[cls].name}: ${so ? `${N} lutas contra ${ENEMIES[so].name}` : `${pc(ganhas, +N)}% de ${N} runs venceram as ${LAST_ROUND} rodadas`} (jogador ${nivel})`);
  console.table(Object.fromEntries(Object.keys(ENEMIES).filter(id => stat[id]).map(id => { const s = stat[id]; return [`R${ENEMIES[id].round} ${ENEMIES[id].name}`, { lutas: s.n, 'vitória %': pc(s.w, s.n), 'vida ao vencer %': pc(s.hp, s.w), 'vitórias apertadas %': pc(s.aperto, s.w), turnos: +(s.t / s.n).toFixed(1), 'fim por deck %': pc(s.deck, s.n) }]; })));
}
