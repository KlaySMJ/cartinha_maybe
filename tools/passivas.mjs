// Mede quanto cada passiva neutra ajuda: a mesma luta, com o mesmo baralho e a mesma sorte, sem passiva extra e com cada uma delas.
//   npm run passivas             20 baralhos por classe, baralho inicial e rodada (2 a 10)
//   npm run passivas -- 40       mais lutas, margem menor
//   npm run passivas -- 20 shinobi   mede as passivas dessa classe, e só com ela
// "a mais %": diferença de vitórias para a mesma luta sem passiva. A margem é de uns 95%: diferença menor que ela pode ser sorte.
import { isMainThread } from 'node:worker_threads';
import { CLASSES } from '../src/data/classes/index.js';
import { LAST_ROUND } from '../src/data/config.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { createBattle, mulligan } from '../src/engine/battle/index.js';
import { enemyTurn } from '../src/engine/ai/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { NIVEIS, semeia, trocaInicial, turno } from './jogador.mjs';
import { atende, reparte } from './paralelo.mjs';

const BARALHOS = ['base', 'novo', 'terceiro'];
function luta({ cls, baralho, id, passiva, semente }) {
  const run = debugRun(semente, cls, id, false, 0, { baralho, novas: true, terceiras: true });
  semeia(semente);
  const b = createBattle({ cls, deck: run.deck, enemyId: id, passives: passiva ? [passiva] : [], novas: true, terceiras: true, seed: semente });
  mulligan(b, trocaInicial(b));
  while (!b.winner) b.active === 'player' ? turno(b, NIVEIS.rapido) : enemyTurn(b);
  return { v: +(b.winner === 'player'), hp: Math.max(0, b.sides.player.hp) };
}
if (!isMainThread) atende(luta);
else {
  const [N = '20', so] = process.argv.slice(2);
  if (!(+N > 0) || (so && !CLASSES[so])) { console.error(`Uso: npm run passivas -- <baralhos> [${Object.keys(CLASSES).join('|')}]`); process.exit(1); }
  const classes = so ? [so] : Object.keys(CLASSES), alvo = so || 'geral', lista = [null, ...Object.keys(PASSIVES).filter(id => PASSIVES[id].cls === alvo)], cenas = [];
  for (const cls of classes) for (const baralho of BARALHOS) for (let r = 2; r <= LAST_ROUND; r++) { const ids = Object.keys(ENEMIES).filter(id => ENEMIES[id].round === r); for (let i = 0; i < +N; i++) cenas.push({ cls, baralho, r, id: ids[i % ids.length], semente: 400000 + i * 101 + r * 7 }); }
  const res = await reparte(import.meta.url, cenas.flatMap(c => lista.map(passiva => ({ ...c, passiva })))), L = lista.length;
  const media = l => (l.length ? l.reduce((a, n) => a + n, 0) / l.length : 0), r1 = n => +n.toFixed(1), todas = cenas.map((_, i) => i);
  const dif = (k, l) => l.map(i => res[i * L + k].v - res[i * L].v), pts = d => r1(100 * media(d)), margem = d => { const m = media(d); return r1(196 * Math.sqrt(media(d.map(x => (x - m) ** 2)) / d.length)); };
  console.log(`${cenas.length} lutas por passiva. Sem passiva extra: ${Math.round(100 * media(todas.map(i => res[i * L].v)))}% de vitórias.`);
  const linhas = lista.slice(1).map((id, j) => { const k = j + 1, d = dif(k, todas), faixa = (a, z) => pts(dif(k, todas.filter(i => cenas[i].r >= a && cenas[i].r <= z))); return [PASSIVES[id].name + (PASSIVES[id].boss ? ' (boss)' : ''), { 'a mais %': pts(d), 'margem ±': margem(d), 'vida a mais no fim': r1(media(todas.map(i => res[i * L + k].hp - res[i * L].hp))), 'R2 a 5': faixa(2, 5), 'R6 a 9': faixa(6, 9), R10: faixa(10, 10), ...Object.fromEntries(so ? BARALHOS.map(x => [CLASSES[so][x]?.name ?? CLASSES[so].deckName, pts(dif(k, todas.filter(i => cenas[i].baralho === x)))]) : classes.map(c => [CLASSES[c].name, pts(dif(k, todas.filter(i => cenas[i].cls === c)))])) }]; });
  console.table(Object.fromEntries(linhas.sort((x, y) => x[1]['a mais %'] - y[1]['a mais %'])));
}
