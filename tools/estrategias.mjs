// Compara jeitos de jogar: % de vitória de cada estilo e de cada tipo de carta, por classe, baralho e inimigo.
//   npm run estrategias                    100 runs por combinação
//   npm run estrategias -- 300             mais runs, margem menor
//   npm run estrategias -- 200 shinobi     só uma classe
//   npm run estrategias -- 100 todas normal   nível de quem planeja: rapido (padrão), normal ou forte
//   --estilos ou --tipos: faz só uma das partes
// Estilos: ESTILOS, em jogador.mjs. Tipos: jogador equilibrado que pega sempre o mesmo tipo de carta, quando aparece.
// Quem perde uma luta continua, só para medir: assim todo inimigo é enfrentado por todos. A run só conta como vencida sem nenhuma derrota.
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { battleSeed, enemyOf, leaveShop, newRun, takePack, takePassive, takeSpecial, winBattle } from '../src/engine/run/index.js';
import { ESTILOS, escolhePacote, escolheUm, fazCompras, NIVEIS, semeia, trocaInicial, turno } from './jogador.mjs';

function joga({ cls, baralho, estilo, tipo, nivel, semente }) {
  const run = newRun(semente, cls, { baralho, novas: true }), modo = { estilo: ESTILOS[estilo], tipo }, lutas = [];
  semeia(semente * 31 + 7);
  while (run.stage === 'missao') {
    const id = enemyOf(run), b = createBattle({ cls, deck: run.deck, enemyId: id, passives: run.passives, bonusHp: run.bonusHp, novas: run.novas, seed: battleSeed(run) });
    mulligan(b, trocaInicial(b, modo));
    while (!b.winner) b.active === 'player' ? turno(b, NIVEIS[nivel], modo.estilo) : enemyTurn(b);
    lutas.push([id, b.winner === 'player' ? 1 : 0, b.sides.player.turns]);
    winBattle(run, {});
    if (run.stage === 'pacote') takePack(run, escolhePacote(run, modo));
    if (run.stage === 'passiva') takePassive(run, escolheUm(run, modo));
    if (run.stage === 'especial') takeSpecial(run, escolheUm(run, modo));
    if (run.stage === 'loja') { fazCompras(run, modo); leaveShop(run); }
  }
  return lutas;
}

if (!isMainThread) parentPort.on('message', t => parentPort.postMessage({ t, lutas: joga(t) }));
else {
  const args = process.argv.slice(2), so = args.find(a => a.startsWith('--')), [N = '100', classe = 'todas', nivel = 'rapido'] = args.filter(a => !a.startsWith('--'));
  if (!(+N > 0) || !NIVEIS[nivel] || (classe !== 'todas' && !CLASSES[classe]) || (so && !['--estilos', '--tipos'].includes(so))) { console.error(`Uso: npm run estrategias -- <runs> <todas|${Object.keys(CLASSES).join('|')}> <${Object.keys(NIVEIS).join('|')}> [--estilos|--tipos]`); process.exit(1); }
  const classes = classe === 'todas' ? Object.keys(CLASSES) : [classe], fila = [];
  for (let i = 0; i < +N; i++) for (const cls of classes) {
    if (so !== '--tipos') for (const baralho of ['base', 'novo']) for (const estilo of Object.keys(ESTILOS)) fila.push({ parte: 'estilo', cls, baralho, estilo, nivel, semente: 1000 + i });
    if (so !== '--estilos') for (const tipo of Object.keys(CLASSES[cls].archetypes)) fila.push({ parte: 'tipo', cls, baralho: i % 2 ? 'novo' : 'base', estilo: 'equilibrado', tipo, nivel, semente: 1000 + i });
  }
  const todos = await new Promise((ok, erro) => {
    const out = []; let i = 0, vivos = 0;
    for (let k = 0; k < Math.min(availableParallelism(), fila.length); k++) {
      const w = new Worker(new URL(import.meta.url)); vivos++;
      const manda = () => { if (i < fila.length) w.postMessage(fila[i++]); else { w.terminate(); if (!--vivos) ok(out); } };
      w.on('message', r => { out.push(r); if (process.stderr.isTTY) process.stderr.write(`\r${out.length} de ${fila.length} runs`); manda(); }); w.on('error', erro); manda();
    }
  });
  const pc = l => (l.length ? Math.round(100 * l.reduce((a, n) => a + n, 0) / l.length) : null);
  const venceu = l => pc(l.map(r => +r.lutas.every(x => x[1]))), ate = l => +(l.reduce((s, r) => { const i = r.lutas.findIndex(x => !x[1]); return s + (i < 0 ? r.lutas.length : i); }, 0) / l.length).toFixed(1);
  const contra = (l, id) => pc(l.flatMap(r => r.lutas.filter(x => x[0] === id).map(x => x[1])));
  const E = todos.filter(r => r.t.parte === 'estilo'), T = todos.filter(r => r.t.parte === 'tipo'), estilos = Object.keys(ESTILOS), inimigos = Object.keys(ENEMIES), nomeI = id => `R${ENEMIES[id].round} ${ENEMIES[id].name}`;
  const linhas = l => Object.fromEntries(l);
  console.log(`Jogador ${nivel}, ${N} runs por combinação. Margem de erro de uns ${Math.round(100 / Math.sqrt(+N))} pontos.`);
  if (E.length) {
    const grupos = classes.flatMap(c => ['base', 'novo'].map(d => [`${CLASSES[c].name}, ${d === 'novo' ? CLASSES[c].novo.name : CLASSES[c].deckName}`, E.filter(r => r.t.cls === c && r.t.baralho === d)]));
    const tab = f => linhas(grupos.map(([n, l]) => [n, linhas(estilos.map(e => [ESTILOS[e].nome, f(l.filter(r => r.t.estilo === e))]))]));
    console.log('\nRuns vencidas (%), por estilo'); console.table(tab(venceu));
    console.log('\nLutas vencidas em média antes da primeira derrota (de 10), por estilo'); console.table(tab(ate));
    console.log('\nVitória contra cada inimigo (%), por estilo, todas as classes'); console.table(linhas(inimigos.map(id => [nomeI(id), linhas(estilos.map(e => [ESTILOS[e].nome, contra(E.filter(r => r.t.estilo === e), id)]))])));
    console.log('\nVitória contra cada inimigo (%), por baralho, média de equilibrado, agressivo e paciente'); console.table(linhas(inimigos.map(id => [nomeI(id), linhas(grupos.map(([n, l]) => [n.split(', ')[0] + (n.endsWith(l[0].t.baralho === 'novo' ? CLASSES[l[0].t.cls].novo.name : '\0') ? ' novo' : ''), contra(l.filter(r => !ESTILOS[r.t.estilo].erro), id)]))])));
  }
  if (T.length) {
    console.log('\nApostar sempre no mesmo tipo de carta');
    console.table(linhas(classes.flatMap(c => Object.entries(CLASSES[c].archetypes).map(([t, n]) => { const l = T.filter(r => r.t.cls === c && r.t.tipo === t); return [`${CLASSES[c].name}, ${n}`, { 'runs vencidas %': venceu(l), 'lutas até perder': ate(l), 'lutas vencidas %': pc(l.flatMap(r => r.lutas.map(x => x[1]))) }]; }))));
  }
}
