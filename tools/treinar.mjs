// Ensina ao simulador quanto vale cada recompensa: joga lutas contra o último inimigo com baralhos sorteados
// e mede quais cartas e passivas aparecem mais nas vitórias (regressão). Grava em aprendido.json.
//   npm run treinar            3000 lutas por classe
//   npm run treinar -- 6000    mais lutas, valores mais confiáveis
//   npm run treinar -- 3000 hacker   só uma classe
//   npm run treinar -- 6000 --rodada 9   treina contra os inimigos de outra rodada. Use enquanto a 10 tiver o boss provisório:
//   contra ele, o Shinobi com baralho sorteado quase nunca vence (2%) e o treino não aprende nada
// Metade dos treinos usa o baralho novo da classe, e as recompensas novas entram em todos.
import { readFileSync, writeFileSync } from 'node:fs';
import { LAST_ROUND } from '../src/data/config.js';
import { DESCOBERTAS } from '../src/data/cards/descobertas.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { NIVEIS, trocaInicial, turno } from './jogador.mjs';

const args = process.argv.slice(2), r = args.indexOf('--rodada'), RODADA = r < 0 ? LAST_ROUND : +args.splice(r, 2)[1];
const N = +(args[0] || 3000), so = args[1], alvos = Object.keys(ENEMIES).filter(id => ENEMIES[id].round === RODADA);
const arq = new URL('./aprendido.json', import.meta.url), valores = {};

// Resolve (XtX + r·I) w = Xty por eliminação de Gauss.
function regressao(linhas, y, r = 30) {
  const k = linhas[0].length, m = linhas[0].map((_, j) => linhas.reduce((s, l) => s + l[j], 0) / linhas.length), my = y.reduce((a, n) => a + n) / y.length;
  const A = Array.from({ length: k }, (_, i) => Array.from({ length: k + 1 }, (_, j) => (i === j ? r : 0)));
  linhas.forEach((l, n) => { for (let i = 0; i < k; i++) { const v = l[i] - m[i]; for (let j = 0; j < k; j++) A[i][j] += v * (l[j] - m[j]); A[i][k] += v * (y[n] - my); } });
  for (let i = 0; i < k; i++) for (let l = 0; l < k; l++) if (l !== i) { const f = A[l][i] / A[i][i]; for (let j = i; j <= k; j++) A[l][j] -= f * A[i][j]; }
  return A.map((l, i) => l[k] / l[i]);
}
for (const cls of so ? [so] : Object.keys(CLASSES)) {
  const lutas = [];
  for (let i = 0; i < N; i++) {
    const id = alvos[i % alvos.length], op = { baralho: i % 4 < 2 ? 'base' : 'novo', novas: true, descobertas: DESCOBERTAS }, run = debugRun(700000 + i * 13, cls, id, false, 0, op), b = createBattle({ cls, deck: run.deck, enemyId: id, passives: run.passives, novas: true, seed: i * 31 + 7 });
    mulligan(b, trocaInicial(b));
    while (!b.winner) b.active === 'player' ? turno(b, NIVEIS.rapido) : enemyTurn(b);
    lutas.push({ v: +(b.winner === 'player'), tem: [...run.deck.slice(CLASSES[cls].deck.length), ...run.passives] });
  }
  const ids = [...new Set(lutas.flatMap(l => l.tem))].sort(), w = regressao(lutas.map(l => ids.map(id => l.tem.filter(x => x === id).length)), lutas.map(l => l.v));
  valores[cls] = Object.fromEntries(ids.map((id, i) => [id, +w[i].toFixed(3)]));
  const ordem = Object.entries(valores[cls]).sort((a, b) => b[1] - a[1]), txt = l => l.map(([id, n]) => `${id} ${n > 0 ? '+' : ''}${Math.round(n * 100)}`).join(', ');
  console.log(`${CLASSES[cls].name}: ${Math.round(100 * lutas.reduce((s, l) => s + l.v, 0) / N)}% com baralhos sorteados\n  ajudam mais: ${txt(ordem.slice(0, 8))}\n  ajudam menos: ${txt(ordem.slice(-8))}`);
}
const dados = JSON.parse(readFileSync(arq, 'utf8')); Object.assign(dados.valores, valores);
writeFileSync(arq, JSON.stringify(dados, null, 1));
