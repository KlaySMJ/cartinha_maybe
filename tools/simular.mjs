// Simula runs para achar exageros e erros de equilíbrio. A palavra final é de quem joga.
//   npm run simular                       100 runs com cada classe
//   npm run simular -- 300 cacador        300 runs com uma classe
//   npm run simular -- 50 todas forte     nível do jogador: rapido, normal ou forte (mais lento)
//   npm run treinar                       reaprende o valor das cartas; rode depois de criar ou mudar cartas
//   npm run simular -- 100 shinobi normal silverpawn   só essa luta, com baralhos sorteados até a rodada dela
//   --novo no fim: usa o segundo baralho da classe. --terceiro: o terceiro. --novas: baralho original, com o quinto tipo já liberado
//   --sorteado: cartas iniciais sorteadas, como no Serviço do Dia
//   --descobertas: todas as cartas de Descoberta liberadas. --nivel=5: classe do contrato, de 0 (F) a 10 (SSS). --poder=entrevista: poder alternativo
import { isMainThread } from 'node:worker_threads';
import { LAST_ROUND } from '../src/data/config.js';
import { DESCOBERTAS } from '../src/data/cards/descobertas.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { baralhoSorteado } from '../src/engine/run/dia.js';
import { enemyOf, lutaDe, newRun } from '../src/engine/run/index.js';
import { NIVEIS, passaRodada, semeia, trocaInicial, turno } from './jogador.mjs';
import { atende, reparte } from './paralelo.mjs';

const [N = '100', classe = 'todas', nivel = 'normal', so] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const args = process.argv, valor = k => args.find(a => a.startsWith(`--${k}=`))?.split('=')[1];
const op = { ...(args.includes('--terceiro') ? { baralho: 'terceiro' } : args.includes('--novo') ? { baralho: 'novo' } : args.includes('--novas') ? { novas: true } : {}), ...(args.includes('--descobertas') && { descobertas: DESCOBERTAS }), nivel: +(valor('nivel') || 0), poder: valor('poder') || null };
if (!NIVEIS[nivel] || (classe !== 'todas' && !CLASSES[classe]) || (so && !ENEMIES[so])) { console.error('Uso: npm run simular -- <runs> <todas|' + Object.keys(CLASSES).join('|') + '> <' + Object.keys(NIVEIS).join('|') + '> [inimigo]'); process.exit(1); }
const pc = (a, b) => (b ? Math.round(100 * a / b) : 0);

function luta(run) {
  const b = createBattle(lutaDe(run));
  mulligan(b, trocaInicial(b));
  while (!b.winner) b.active === 'player' ? turno(b, NIVEIS[nivel]) : enemyTurn(b);
  return b;
}
// Uma run inteira (ou só a luta pedida). Devolve as lutas e se venceu tudo.
function joga({ cls, i }) {
  semeia(1000 + i);
  const lutas = [], run = newRun(1000 + i, cls, args.includes('--sorteado') ? { ...op, novas: true, baralho: 'sorteado', deck: baralhoSorteado(1000 + i, cls) } : op); if (so) { run.enemies[ENEMIES[so].round - 1] = so; delete run.quadro[ENEMIES[so].round]; }
  while (run.stage === 'missao') {
    const id = enemyOf(run);
    if (!so || id === so) {
      const b = luta(run), p = b.sides.player, v = b.winner === 'player';
      lutas.push({ id, v, t: p.turns, hp: p.hp / p.maxHp, recomecos: p.resets });
      if (so || !v) break;
    }
    passaRodada(run);
  }
  return { lutas, tudo: run.stage === 'vitoria' };
}
if (!isMainThread) atende(joga);
else {
const classes = classe === 'todas' ? Object.keys(CLASSES) : [classe], todas = await reparte(import.meta.url, classes.flatMap(cls => Array.from({ length: +N }, (_, i) => ({ cls, i }))));
for (const [k, cls] of classes.entries()) {
  const stat = {}, runs = todas.slice(k * N, (k + 1) * N), ganhas = runs.filter(r => r.tudo).length;
  for (const l of runs.flatMap(r => r.lutas)) { const s = stat[l.id] ??= { n: 0, w: 0, t: 0, hp: 0, aperto: 0, recomecos: 0 }; s.n++; s.t += l.t; s.recomecos += l.recomecos; if (l.v) { s.w++; s.hp += l.hp; if (l.hp <= 1 / 3) s.aperto++; } }
  console.log(`\n${CLASSES[cls].name}: ${so ? `${N} lutas contra ${ENEMIES[so].name}` : `${pc(ganhas, +N)}% de ${N} runs venceram as ${LAST_ROUND} rodadas`} (jogador ${nivel})`);
  console.table(Object.fromEntries(Object.keys(ENEMIES).filter(id => stat[id]).map(id => { const s = stat[id]; return [`R${ENEMIES[id].round} ${ENEMIES[id].name}`, { lutas: s.n, 'vitória %': pc(s.w, s.n), 'vida ao vencer %': pc(s.hp, s.w), 'vitórias apertadas %': pc(s.aperto, s.w), turnos: +(s.t / s.n).toFixed(1), 'recomeços': +(s.recomecos / s.n).toFixed(1) }]; })));
}
}
