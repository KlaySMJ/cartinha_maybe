// Ensina ao simulador quanto vale cada recompensa: joga lutas contra o último inimigo com baralhos sorteados
// e mede quais cartas e passivas aparecem mais nas vitórias (regressão). Grava em aprendido.json.
//   npm run treinar            3000 lutas por classe
//   npm run treinar -- 6000    mais lutas, valores mais confiáveis
import { readFileSync, writeFileSync } from 'node:fs';
import { LAST_ROUND } from '../src/data/config.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { NIVEIS, trocaInicial, turno } from './jogador.mjs';

const N = +(process.argv[2] || 3000), alvos = Object.keys(ENEMIES).filter(id => ENEMIES[id].round === LAST_ROUND);
const arq = new URL('./aprendido.json', import.meta.url), dados = JSON.parse(readFileSync(arq, 'utf8'));

// Resolve (XtX + r·I) w = Xty por eliminação de Gauss.
function regressao(linhas, y, r = 30) {
  const k = linhas[0].length, m = linhas[0].map((_, j) => linhas.reduce((s, l) => s + l[j], 0) / linhas.length), my = y.reduce((a, n) => a + n) / y.length;
  const A = Array.from({ length: k }, (_, i) => Array.from({ length: k + 1 }, (_, j) => (i === j ? r : 0)));
  linhas.forEach((l, n) => { for (let i = 0; i < k; i++) { const v = l[i] - m[i]; for (let j = 0; j < k; j++) A[i][j] += v * (l[j] - m[j]); A[i][k] += v * (y[n] - my); } });
  for (let i = 0; i < k; i++) for (let l = 0; l < k; l++) if (l !== i) { const f = A[l][i] / A[i][i]; for (let j = i; j <= k; j++) A[l][j] -= f * A[i][j]; }
  return A.map((l, i) => l[k] / l[i]);
}
for (const cls in CLASSES) {
  const lutas = [];
  for (let i = 0; i < N; i++) {
    const id = alvos[i % alvos.length], run = debugRun(700000 + i * 13, cls, id), b = createBattle({ cls, deck: run.deck, enemyId: id, passives: run.passives, seed: i * 31 + 7 });
    mulligan(b, trocaInicial(b));
    while (!b.winner) b.active === 'player' ? turno(b, NIVEIS.rapido) : enemyTurn(b);
    lutas.push({ v: +(b.winner === 'player'), tem: [...run.deck.slice(CLASSES[cls].deck.length), ...run.passives] });
  }
  const ids = [...new Set(lutas.flatMap(l => l.tem))].sort(), w = regressao(lutas.map(l => ids.map(id => l.tem.filter(x => x === id).length)), lutas.map(l => l.v));
  dados.valores[cls] = Object.fromEntries(ids.map((id, i) => [id, +w[i].toFixed(3)]));
  const ordem = Object.entries(dados.valores[cls]).sort((a, b) => b[1] - a[1]), txt = l => l.map(([id, n]) => `${id} ${n > 0 ? '+' : ''}${Math.round(n * 100)}`).join(', ');
  console.log(`${CLASSES[cls].name}: ${Math.round(100 * lutas.reduce((s, l) => s + l.v, 0) / N)}% com baralhos sorteados\n  ajudam mais: ${txt(ordem.slice(0, 8))}\n  ajudam menos: ${txt(ordem.slice(-8))}`);
}
writeFileSync(arq, JSON.stringify(dados, null, 1));
