// Mede a chance de vitória contra cada chefe, por classe, e grava em src/data/vitorias.js: é dela que sai a nota de cada missão (src/data/contratos.js).
//   npm run classificar            240 runs por classe, divididas entre os três baralhos
//   npm run classificar -- 600     mais runs, margem menor
//   npm run classificar -- 240 --nivel=5   só mostra os números com um contrato de classe A, sem gravar. Serve para conferir os pesos das características
// Quem perde continua, para todo chefe ser enfrentado. O chefe de cada rodada é sorteado, e não escolhido no quadro.
import { writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { DESCOBERTAS } from '../src/data/cards/descobertas.js';
import { CLASSES } from '../src/data/classes/index.js';
import { caracteristicasDe, chance, CLASSES_CONTRATO, nota } from '../src/data/contratos.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { enemyOf, lutaDe, newRun } from '../src/engine/run/index.js';
import { NIVEIS, passaRodada, trocaInicial, turno } from './jogador.mjs';

function joga({ cls, baralho, nivel, semente }) {
  const run = newRun(semente, cls, { baralho, novas: true, terceiras: baralho === 'terceiro', nivel, descobertas: semente % 2 ? DESCOBERTAS : [] }), lutas = [];
  run.quadro = {}; // sem escolha: mede todos
  while (run.stage === 'missao') {
    const b = createBattle(lutaDe(run)); mulligan(b, trocaInicial(b));
    while (!b.winner) b.active === 'player' ? turno(b, NIVEIS.rapido) : enemyTurn(b);
    lutas.push([enemyOf(run), +(b.winner === 'player')]); passaRodada(run);
  }
  return lutas;
}
if (!isMainThread) parentPort.on('message', t => parentPort.postMessage({ cls: t.cls, lutas: joga(t) }));
else {
  const args = process.argv.slice(2), nivel = +(args.find(a => a.startsWith('--nivel='))?.split('=')[1] || 0), N = +(args.find(a => /^\d+$/.test(a)) || 240), fila = [];
  for (let i = 0; i < N; i++) for (const cls in CLASSES) fila.push({ cls, baralho: ['base', 'novo', 'terceiro'][i % 3], nivel, semente: 5000 + Math.floor(i / 3) });
  const conta = {}; let i = 0, vivos = 0, limpas = {};
  await new Promise((ok, erro) => {
    for (let k = 0; k < availableParallelism(); k++) {
      const w = new Worker(new URL(import.meta.url)); vivos++;
      const manda = () => { if (i < fila.length) w.postMessage(fila[i++]); else { w.terminate(); if (!--vivos) ok(); } };
      w.on('message', ({ cls, lutas }) => { for (const [id, v] of lutas) { const c = (conta[id] ??= {})[cls] ??= [0, 0]; c[0]++; c[1] += v; } if (lutas.every(l => l[1])) limpas[cls] = (limpas[cls] || 0) + 1; manda(); }); w.on('error', erro); manda();
    }
  });
  const pc = {}; for (const id of Object.keys(ENEMIES)) { pc[id] = {}; for (const cls in CLASSES) { const [n, v] = conta[id]?.[cls] || [0, 0]; pc[id][cls] = Math.round(100 * (v + 1) / (n + 2)); } }
  console.log(`Contrato ${CLASSES_CONTRATO[nivel]}, ${N} runs por classe. Sem nenhuma derrota: ${Object.keys(CLASSES).map(c => `${CLASSES[c].name} ${Math.round(100 * (limpas[c] || 0) / N)}%`).join(', ')}`);
  if (!nivel) { writeFileSync(new URL('../src/data/vitorias.js', import.meta.url), `// Gerado por "npm run classificar": vitórias (%) do jogador simulado contra cada chefe, com ${N} runs por classe.\nexport const VITORIA = {\n${Object.entries(pc).map(([id, x]) => `  ${id}: { ${Object.entries(x).map(([c, n]) => `${c}: ${n}`).join(', ')} },`).join('\n')}\n};\n`); console.table(pc); }
  else console.table(Object.fromEntries(Object.keys(pc).map(id => [id, Object.fromEntries(Object.keys(CLASSES).flatMap(c => [[c, pc[id][c]], [c + ' estimado', Math.round(chance(id, c, caracteristicasDe(nivel)))], [c + ' nota', nota(id, c, caracteristicasDe(nivel))]]))])));
}
