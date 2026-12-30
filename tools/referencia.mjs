// Referência de balanceamento: um retrato do jogo para comparar antes e depois de uma mudança.
//   npm run referencia                      60 runs por baralho, classe F
//   npm run referencia -- 120               mais runs, margem menor
//   npm run referencia -- 40 --niveis=0,3,5,7,10     também mede outras classes de contrato
//   --saida=arquivo.json                    grava os números
//   --semente=20000                         outros sorteios (padrão 9000), para conferir se um resultado se repete
// Quem perde continua, para todo chefe ser enfrentado. "Runs vencidas" conta só quem não perdeu nenhuma luta.
// As sementes são fixas: o mesmo código dá sempre o mesmo resultado.
import { writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { CLASSES } from '../src/data/classes/index.js';
import { CLASSES_CONTRATO } from '../src/data/contratos.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { enemyOf, lutaDe, newRun } from '../src/engine/run/index.js';
import { NIVEIS, passaRodada, semeia, trocaInicial, turno } from './jogador.mjs';

function joga({ cls, baralho, nivel, semente }) {
  semeia(semente);
  const run = newRun(semente, cls, { baralho, novas: true, nivel }), lutas = [];
  run.quadro = {}; // sem escolha: mede todos os chefes
  while (run.stage === 'missao') {
    const b = createBattle(lutaDe(run)), p = b.sides.player; mulligan(b, trocaInicial(b));
    let sobra = 0;
    while (!b.winner) { if (b.active === 'player') { const t = p.turns; turno(b, NIVEIS.rapido); if (b.sides.player.turns === t) sobra += b.sides.player.mana; } else enemyTurn(b); }
    const f = b.sides.player, presas = new Set([...f.hand, ...f.deck].map(c => c.uid));
    lutas.push({ id: enemyOf(run), v: +(b.winner === 'player'), t: f.turns, sobra, deck: +(b.endReason === 'deck'), passivas: run.passives, ativou: f.ativou,
      usadas: [...f.discard, ...f.board].map(c => c.id), paradas: [...f.hand].filter(c => presas.has(c.uid)).map(c => c.id) });
    passaRodada(run);
  }
  return lutas;
}
if (!isMainThread) parentPort.on('message', t => parentPort.postMessage({ t, lutas: joga(t) }));
else {
  const args = process.argv.slice(2), op = k => args.find(a => a.startsWith(`--${k}=`))?.split('=')[1], N = +(args.find(a => /^\d+$/.test(a)) || 60);
  const niveis = (op('niveis') || '0').split(',').map(Number), fila = [], ini = Date.now();
  for (const nivel of niveis) for (let i = 0; i < N; i++) for (const cls in CLASSES) for (const baralho of ['base', 'novo', 'terceiro']) fila.push({ cls, baralho, nivel, semente: +(op('semente') || 9000) + i });
  const feitas = []; let i = 0, vivos = 0;
  await new Promise((ok, erro) => {
    for (let k = 0; k < availableParallelism(); k++) {
      const w = new Worker(new URL(import.meta.url)); vivos++;
      const manda = () => { if (i < fila.length) w.postMessage(fila[i++]); else { w.terminate(); if (!--vivos) ok(); } };
      w.on('message', m => { feitas.push(m); manda(); }); w.on('error', erro); manda();
    }
  });
  const media = l => (l.length ? l.reduce((a, n) => a + n, 0) / l.length : 0), pc = l => Math.round(100 * media(l)), r1 = n => +n.toFixed(1);
  const saida = { runs: N, segundos: Math.round((Date.now() - ini) / 1000), geral: {}, chefes: {}, baralhos: {}, fimPorBaralho: {}, passivas: {}, cartas: {} };
  for (const nivel of niveis) for (const cls in CLASSES) for (const baralho of ['base', 'novo', 'terceiro']) {
    const rs = feitas.filter(f => f.t.nivel === nivel && f.t.cls === cls && f.t.baralho === baralho).map(f => f.lutas), todas = rs.flat(), perde = rs.map(r => r.findIndex(l => !l.v) + 1).filter(Boolean);
    saida.geral[`${CLASSES_CONTRATO[nivel]} ${CLASSES[cls].name} ${baralho}`] = { 'runs vencidas %': pc(rs.map(r => +r.every(l => l.v))), 'lutas vencidas %': pc(todas.map(l => l.v)), 'rodada da 1ª derrota': r1(media(perde)), 'turnos por luta': r1(media(todas.map(l => l.t))), 'mana parada por turno': r1(media(todas.map(l => l.sobra / l.t))), 'fim por baralho %': pc(todas.map(l => l.deck)) };
  }
  const base = feitas.filter(f => f.t.nivel === niveis[0]);
  for (const id in ENEMIES) saida.chefes[id] = Object.fromEntries(Object.keys(CLASSES).map(c => [c, pc(base.filter(f => f.t.cls === c).flatMap(f => f.lutas).filter(l => l.id === id).map(l => l.v))]));
  // O mesmo por baralho, e quantas lutas terminaram por fim do baralho. Cada casa tem só as runs que sortearam aquele chefe.
  for (const id in ENEMIES) for (const cls in CLASSES) for (const d of ['base', 'novo', 'terceiro']) {
    const l = base.filter(f => f.t.cls === cls && f.t.baralho === d).flatMap(f => f.lutas).filter(l => l.id === id), k = `${CLASSES[cls].name} ${{ base: 1, novo: 2, terceiro: 3 }[d]}`;
    (saida.baralhos[id] ??= {})[k] = l.length ? pc(l.map(x => x.v)) : null; (saida.fimPorBaralho[id] ??= {})[k] = l.length ? pc(l.map(x => x.deck)) : null;
  }
  // Passiva: quanto quem a tem vence a mais ou a menos que a média da mesma classe contra o mesmo chefe.
  const esperado = {}; for (const f of base) for (const l of f.lutas) (esperado[f.t.cls + l.id] ??= []).push(l.v);
  const acc = {}, uso = {};
  for (const f of base) for (const l of f.lutas) {
    for (const p of l.passivas) { const a = acc[p] ??= { n: 0, dif: 0, ativ: 0 }; a.n++; a.dif += l.v - media(esperado[f.t.cls + l.id]); a.ativ += l.ativou[p] || 0; }
    for (const [k, lista] of [['usadas', l.usadas], ['paradas', l.paradas]]) for (const c of lista) (uso[c] ??= { usadas: 0, paradas: 0 })[k]++;
  }
  for (const [p, a] of Object.entries(acc).sort((x, y) => y[1].dif / y[1].n - x[1].dif / x[1].n)) saida.passivas[p] = { lutas: a.n, 'vitória a mais %': Math.round(100 * a.dif / a.n), 'ativações por luta': r1(a.ativ / a.n) };
  for (const [c, u] of Object.entries(uso).filter(([, u]) => u.usadas + u.paradas >= 30).sort((x, y) => x[1].usadas / (x[1].usadas + x[1].paradas) - y[1].usadas / (y[1].usadas + y[1].paradas))) saida.cartas[c] = { vezes: u.usadas + u.paradas, 'jogada %': Math.round(100 * u.usadas / (u.usadas + u.paradas)) };
  console.log(`${fila.length} runs em ${saida.segundos}s`); console.table(saida.geral); console.table(saida.chefes); console.log('Vitória (%) por baralho inicial (1, 2 e 3) contra cada chefe:'); console.table(saida.baralhos); console.log('Lutas (%) que terminaram por fim do baralho:'); console.table(saida.fimPorBaralho); console.table(saida.passivas);
  console.log('Cartas que mais ficam paradas na mão:'); console.table(Object.fromEntries(Object.entries(saida.cartas).slice(0, 15)));
  if (op('saida')) writeFileSync(op('saida'), JSON.stringify(saida, null, 1));
}
