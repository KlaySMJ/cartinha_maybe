// A run: rodadas, etapas e o que é salvo entre sessões.
import { CLASSES } from '../../data/classes/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { caracteristicasDe, chance, nota, PAGA } from '../../data/contratos.js';
import { BOSS_ROUNDS, LAST_ROUND, MIN_DECK, PASSIVE_ROUNDS, PACK_SIZE, QUADRO_BONUS, QUADRO_ROUNDS, SHOP_COINS, SPECIAL_ROUNDS } from '../../data/config.js';
import { pick, shuffle } from '../rng.js';
import { makeBossPassives, makePacks, makePassives, makeSpecials } from './rewards.js';
import { makeShop } from './shop.js';

// baralho: 'novo' usa o segundo baralho inicial da classe. novas: o quinto tipo de carta já foi liberado.
// poder: poder heroico alternativo. nivel: classe do contrato, de 0 (F) a 10 (SSS). descobertas: cartas de Descoberta que o jogador já liberou e que podem sair nos pacotes, na loja e nos sorteios.
// dia: data do Serviço do Dia (AAAA-MM-DD), que define as próprias características.
// Nome do baralho inicial de uma run. 'sorteado' só existe no Serviço do Dia.
export const nomeDoBaralho = (cls, baralho) => (baralho === 'sorteado' ? 'Baralho Sorteado' : baralho === 'novo' ? CLASSES[cls].novo.name : CLASSES[cls].deckName);
export const deckOf = (cls, baralho) => (baralho === 'novo' ? CLASSES[cls].novo.deck : CLASSES[cls].deck);
export function newRun(seed, cls = 'cacador', { baralho = 'base', novas = baralho === 'novo', poder = null, nivel = 0, caracteristicas = caracteristicasDe(nivel), descobertas = [], dia = null, deck = deckOf(cls, baralho) } = {}) {
  const run = { v: 1, seed, rng: seed | 0, cls, round: 1, stage: 'missao', baralho, novas, poder, nivel, caracteristicas, descobertas: [...descobertas], dia, moedas: 0, extra: 0, deck: [...deck], passives: [], enemies: [], quadro: {}, offer: null, stats: [], folha: {} };
  drawEnemies(run);
  for (const r of QUADRO_ROUNDS) run.quadro[r] = shuffle(run, [run.enemies[r - 1], pick(run, daRodada(r).filter(id => id !== run.enemies[r - 1]))]);
  return run;
}
const daRodada = r => Object.keys(ENEMIES).filter(id => ENEMIES[id].round === r);
// Sorteia os inimigos que faltam. Também completa runs salvas por versões anteriores do jogo.
export function drawEnemies(run) {
  const some = run.enemies.findIndex(id => !ENEMIES[id]); // inimigo que saiu do jogo
  if (some >= 0) run.enemies.length = some;
  for (let r = run.enemies.length + 1; r <= LAST_ROUND; r++) run.enemies.push(pick(run, daRodada(r)));
  run.moedas ??= run.offer?.points ?? 0; run.extra ??= 0; run.caracteristicas ??= []; run.descobertas ??= []; run.quadro ??= {}; run.folha ??= {}; run.nivel ??= 0; // run salva antes da bolsa e do quadro
  if (run.stage === 'loja' && !run.offer?.options) run.offer = makeShop(run); // loja salva antes das opções sorteadas
  return run;
}
export const enemyOf = run => run.enemies[run.round - 1];
// A mesma luta sempre usa a mesma semente: recarregar a página não muda a sorte.
export const battleSeed = run => Math.imul(run.seed + run.round * 7919, 2654435761) | 0;
// O que createBattle precisa saber desta run.
export const lutaDe = run => ({ cls: run.cls, deck: run.deck, enemyId: enemyOf(run), passives: run.passives, bonusHp: run.bonusHp, novas: run.novas, descobertas: run.descobertas, poder: run.poder, caracteristicas: run.caracteristicas, seed: battleSeed(run) });

// ---------- Contrato da missão ----------
// Nota e pagamento de um chefe nesta run. extra: moedas do quadro, para o mais difícil dos dois.
export function contrato(run, id = enemyOf(run), extra = run.extra) {
  const n = nota(id, run.cls, run.caracteristicas);
  return { nota: n, moedas: run.round === LAST_ROUND ? 0 : PAGA[n] + extra };
}
// Os dois contratos do quadro. O chefe com menos chance de vitória para a classe paga mais; empate não paga a ninguém.
export function quadroDe(run) {
  const ids = run.quadro[run.round], p = ids.map(id => chance(id, run.cls, run.caracteristicas));
  return ids.map((id, i) => ({ id, ...contrato(run, id, p[i] < p[1 - i] ? QUADRO_BONUS : 0), extra: p[i] < p[1 - i] ? QUADRO_BONUS : 0 }));
}
export function chooseMission(run, i) { const q = quadroDe(run)[i]; if (!q) throw new Error('Escolha inválida.'); run.enemies[run.round - 1] = q.id; run.extra = q.extra; run.stage = 'missao'; }

export function winBattle(run, stat) {
  const { nota: n, moedas } = contrato(run);
  run.stats.push({ ...stat, nota: n, moedas }); run.moedas += moedas; run.extra = 0;
  if (run.round === LAST_ROUND && !SHOP_COINS[run.round]) { run.stage = 'vitoria'; return; } // última rodada com loja ainda paga as recompensas
  run.stage = 'pacote';
  run.offer = makePacks(run, PACK_SIZE);
}
export function loseBattle(run, stat) { run.stats.push({ ...stat, nota: contrato(run).nota }); run.stage = 'derrota'; }

// Ordem: pacote, passiva, carta especial, loja.
function afterPack(run) {
  // Sem nenhuma passiva: run salva na rodada 2 quando a primeira passiva só vinha depois dela.
  if (PASSIVE_ROUNDS.includes(run.round) || !run.passives.length) { run.stage = 'passiva'; run.offer = (BOSS_ROUNDS.includes(run.round) ? makeBossPassives : makePassives)(run); } else afterPassive(run);
}
function afterPassive(run) {
  if (SPECIAL_ROUNDS.includes(run.round)) { run.stage = 'especial'; run.offer = makeSpecials(run); } else afterSpecial(run);
}
function afterSpecial(run) {
  if (SHOP_COINS[run.round]) { run.moedas += SHOP_COINS[run.round]; run.stage = 'loja'; run.offer = makeShop(run); } else nextRound(run);
}
function nextRound(run) {
  run.offer = null;
  if (run.round === LAST_ROUND) { run.stage = 'vitoria'; return; }
  run.round++; run.extra = 0; run.stage = run.quadro?.[run.round] ? 'quadro' : 'missao';
}
export function takePack(run, i) { run.deck.push(...run.offer[i].cards); afterPack(run); }
export function refusePack(run, deckIndex) {
  if (deckIndex !== null) {
    if (run.deck.length <= MIN_DECK) throw new Error(`O deck precisa de pelo menos ${MIN_DECK} cartas.`);
    run.deck.splice(deckIndex, 1);
  }
  afterPack(run);
}
export function takePassive(run, i) { run.passives.push(run.offer[i]); afterPassive(run); }
export function takeSpecial(run, i) { run.deck.push(run.offer[i]); afterSpecial(run); }
export function leaveShop(run) { nextRound(run); }
