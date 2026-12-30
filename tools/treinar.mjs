// Ensina ao simulador quanto vale cada recompensa: joga lutas contra o último inimigo com baralhos sorteados
// e mede quais cartas e passivas aparecem mais nas vitórias (regressão). Grava em aprendido.json.
//   npm run treinar            3000 lutas por classe
//   npm run treinar -- 6000    mais lutas, valores mais confiáveis
//   npm run treinar -- 3000 hacker   só uma classe
//   npm run treinar -- 6000 --rodada 9   treina contra os inimigos de outra rodada. Serve se quase ninguém vencer a última:
//   sem vitórias, o treino não aprende nada
//   npm run treinar -- 200 --teste   mostra o resultado sem gravar
// Os treinos se dividem entre os três baralhos da classe, e todas as recompensas entram em todos. Usa todos os núcleos do computador.
import { readFileSync, writeFileSync } from 'node:fs';
import { isMainThread } from 'node:worker_threads';
import { LAST_ROUND } from '../src/data/config.js';
import { DESCOBERTAS } from '../src/data/cards/descobertas.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { deckOf } from '../src/engine/run/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { NIVEIS, semeia, trocaInicial, turno } from './jogador.mjs';
import { atende, reparte } from './paralelo.mjs';

const args = process.argv.slice(2).filter(a => a !== '--teste'), teste = process.argv.includes('--teste'), r = args.indexOf('--rodada'), RODADA = r < 0 ? LAST_ROUND : +args.splice(r, 2)[1];
const N = +(args[0] || 3000), so = args[1], BARALHOS = ['base', 'novo', 'terceiro'], alvosDe = r => Object.keys(ENEMIES).filter(id => ENEMIES[id].round === r);
let alvos = alvosDe(RODADA);
if (isMainThread && (!(N > 0) || !alvos.length || (so && !CLASSES[so]))) { console.error(`Uso: npm run treinar -- <lutas por classe> [${Object.keys(CLASSES).join('|')}] [--rodada N] [--teste]`); process.exit(1); }
const arq = new URL('./aprendido.json', import.meta.url), valores = {};

// Resolve (XtX + r·I) w = Xty por eliminação de Gauss.
function regressao(linhas, y, r = 30) {
  const k = linhas[0].length, m = linhas[0].map((_, j) => linhas.reduce((s, l) => s + l[j], 0) / linhas.length), my = y.reduce((a, n) => a + n) / y.length;
  const A = Array.from({ length: k }, (_, i) => Array.from({ length: k + 1 }, (_, j) => (i === j ? r : 0)));
  linhas.forEach((l, n) => { for (let i = 0; i < k; i++) { const v = l[i] - m[i]; for (let j = 0; j < k; j++) A[i][j] += v * (l[j] - m[j]); A[i][k] += v * (y[n] - my); } });
  for (let i = 0; i < k; i++) for (let l = 0; l < k; l++) if (l !== i) { const f = A[l][i] / A[i][i]; for (let j = i; j <= k; j++) A[l][j] -= f * A[i][j]; }
  return A.map((l, i) => l[k] / l[i]);
}
// Uma luta de treino: baralho inicial (cada um dos três por vez) mais recompensas sorteadas até a rodada do alvo.
function luta({ cls, i }) {
  const id = alvos[i % alvos.length], baralho = BARALHOS[Math.floor(i / alvos.length) % 3];
  semeia(i * 31 + 7);
  const run = debugRun(700000 + i * 13, cls, id, false, 0, { baralho, novas: true, terceiras: true, descobertas: DESCOBERTAS }), b = createBattle({ cls, deck: run.deck, enemyId: id, passives: run.passives, novas: true, terceiras: true, seed: i * 31 + 7 });
  mulligan(b, trocaInicial(b));
  while (!b.winner) b.active === 'player' ? turno(b, NIVEIS.rapido) : enemyTurn(b);
  return { v: +(b.winner === 'player'), tem: [...run.deck.slice(deckOf(cls, baralho).length), ...run.passives] };
}
if (!isMainThread) atende(({ RODADA: r, ...t }) => { alvos = alvosDe(r); return luta(t); });
else {
const classes = so ? [so] : Object.keys(CLASSES), todas = await reparte(import.meta.url, classes.flatMap(cls => Array.from({ length: N }, (_, i) => ({ cls, i, RODADA }))));
for (const [k, cls] of classes.entries()) {
  const lutas = todas.slice(k * N, (k + 1) * N);
  const ids = [...new Set(lutas.flatMap(l => l.tem))].sort(), w = regressao(lutas.map(l => ids.map(id => l.tem.filter(x => x === id).length)), lutas.map(l => l.v));
  valores[cls] = Object.fromEntries(ids.map((id, i) => [id, +w[i].toFixed(3)]));
  const ordem = Object.entries(valores[cls]).sort((a, b) => b[1] - a[1]), txt = l => l.map(([id, n]) => `${id} ${n > 0 ? '+' : ''}${Math.round(n * 100)}`).join(', ');
  console.log(`${CLASSES[cls].name}: ${Math.round(100 * lutas.reduce((s, l) => s + l.v, 0) / N)}% com baralhos sorteados\n  ajudam mais: ${txt(ordem.slice(0, 8))}\n  ajudam menos: ${txt(ordem.slice(-8))}`);
}
const dados = JSON.parse(readFileSync(arq, 'utf8')); Object.assign(dados.valores, valores);
if (teste) console.log('Teste: nada foi gravado.'); else writeFileSync(arq, JSON.stringify(dados, null, 1));
}
