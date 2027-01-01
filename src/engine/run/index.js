// A run: rodadas, etapas e o que é salvo entre sessões.
import { t } from '../../idiomas/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { CARDS } from '../../data/cards/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { anomaliaDe } from '../../data/anomalias.js';
import { promovidaDe } from '../../data/promovidas.js';
import { caracteristicasDe, chance, CLASSES_CONTRATO, pagaMais } from '../../data/contratos.js';
import { BEM_MAIS_DIFICIL, BOSS_ROUNDS, LAST_ROUND, MIN_DECK, MOEDA_RODADA, PASSIVE_ROUNDS, PACK_SIZE, QUADRO_ROUNDS, SHOP_COINS, SPECIAL_ROUNDS } from '../../data/config.js';
import { pick, shuffle } from '../rng.js';
import { makeBossPassives, makePacks, makePassives, makeSpecials } from './rewards.js';
import { makeShop, SHOP } from './shop.js';

// baralho: 'novo' usa o segundo baralho inicial da classe, e 'terceiro', o terceiro. novas: o quinto tipo de carta já foi liberado. terceiras: as cartas do terceiro baralho, também.
// poder: poder heroico alternativo. nivel: classe do contrato, de 0 (F) a 10 (SSS). descobertas: cartas de Descoberta que o jogador já liberou e que podem sair nos pacotes, na loja e nos sorteios.
// dia: data do Serviço do Dia (AAAA-MM-DD), que define as próprias características.
// Nome do baralho inicial de uma run. 'sorteado' só existe no Serviço do Dia.
export const nomeDoBaralho = (cls, baralho) => (baralho === 'sorteado' ? t('Baralho Sorteado') : CLASSES[cls][baralho]?.name ?? CLASSES[cls].deckName);
export const deckOf = (cls, baralho) => CLASSES[cls][baralho]?.deck ?? CLASSES[cls].deck;
export function newRun(seed, cls = 'cacador', { baralho = 'base', novas = baralho === 'novo', terceiras = baralho === 'terceiro', poder = null, nivel = 0, caracteristicas = caracteristicasDe(nivel), descobertas = [], dia = null, deck = deckOf(cls, baralho) } = {}) {
  const run = { v: 1, seed, rng: seed | 0, cls, round: 1, stage: 'missao', baralho, novas, terceiras, poder, nivel, caracteristicas, descobertas: [...descobertas], dia, moedas: 0, extra: 0, deck: [...deck], passives: [], enemies: [], quadro: {}, offer: null, stats: [], folha: {} };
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
// Run salva por outra versão do jogo: tira cartas e passivas que não existem mais e sorteia de novo a oferta que as usava.
// O resto do progresso fica. Sem conserto (classe que saiu do jogo ou dados incompletos), devolve null.
export function consertaRun(run) {
  if (!CLASSES[run.cls] || !Array.isArray(run.deck) || !Array.isArray(run.enemies) || !Array.isArray(run.passives) || !(run.round >= 1 && run.round <= LAST_ROUND) || !Number.isFinite(run.rng) || !Number.isFinite(run.seed)) return null;
  run.stats ??= [];
  run.deck = run.deck.filter(id => CARDS[id]); run.passives = run.passives.filter(id => PASSIVES[id]);
  if (run.descobertas) run.descobertas = run.descobertas.filter(id => CARDS[id]);
  for (let i = 0; run.deck.length < MIN_DECK; i++) run.deck.push(CLASSES[run.cls].deck[i % CLASSES[run.cls].deck.length]);
  for (const r in run.quadro || {}) if (run.quadro[r].some(id => !ENEMIES[id])) { delete run.quadro[r]; if (run.stage === 'quadro' && +r === run.round) run.stage = 'missao'; }
  drawEnemies(run);
  const o = run.offer, some = l => !Array.isArray(l) || l.some(id => !CARDS[id]);
  if (run.stage === 'pacote' && (!Array.isArray(o) || o.some(p => some(p?.cards)))) run.offer = makePacks(run, PACK_SIZE);
  if (run.stage === 'passiva' && (!Array.isArray(o) || o.some(id => !PASSIVES[id]))) run.offer = ofertaPassiva(run);
  if (run.stage === 'especial' && some(o)) run.offer = makeSpecials(run);
  if (run.stage === 'loja' && (o.options.some(id => !SHOP[id]) || Object.values(o.show || {}).flat().some(id => typeof id === 'string' && !CARDS[id] && !PASSIVES[id]))) run.offer = makeShop(run);
  return run;
}
export const enemyOf = run => run.enemies[run.round - 1];
// A mesma luta sempre usa a mesma semente: recarregar a página não muda a sorte.
export const battleSeed = run => Math.imul(run.seed + run.round * 7919, 2654435761) | 0;
// O que createBattle precisa saber desta run.
export const lutaDe = run => ({ cls: run.cls, deck: run.deck, enemyId: enemyOf(run), passives: run.passives, bonusHp: run.bonusHp, novas: run.novas, terceiras: run.terceiras, descobertas: run.descobertas, poder: run.poder, caracteristicas: run.caracteristicas, anomalia: anomaliaDe(run), promovida: promovidaDe(run), seed: battleSeed(run) });

// ---------- Contrato da missão ----------
// A nota da missão é a classe do contrato da run (a ascensão). O pagamento sai da dificuldade do chefe, que não aparece como letra.
// Toda rodada tem uma moeda garantida (extra): no quadro ela é de um dos dois chefes; nas outras rodadas, do chefe que veio.
// A dificuldade, igual para todas as classes, soma mais moedas (PAGA).
export function contrato(run, id = enemyOf(run), extra = run.quadro?.[run.round] ? run.extra : MOEDA_RODADA) {
  return { nota: CLASSES_CONTRATO[run.nivel || 0], moedas: run.round === LAST_ROUND ? 0 : pagaMais(id, run.caracteristicas) + extra };
}
// Os dois contratos do quadro. Se um chefe é bem mais difícil na média das classes, ele paga a moeda a todas. Se são parecidos, paga o mais difícil para a classe desta run; no empate, o primeiro (a ordem já foi sorteada).
export function quadroDe(run) {
  const ids = run.quadro[run.round], dif = cls => chance(ids[0], cls, run.caracteristicas) - chance(ids[1], cls, run.caracteristicas), geral = dif(null), dono = (Math.abs(geral) >= BEM_MAIS_DIFICIL ? geral : dif(run.cls)) <= 0 ? 0 : 1;
  return ids.map((id, i) => { const extra = i === dono ? MOEDA_RODADA : 0; return { id, ...contrato(run, id, extra), extra }; });
}
export function chooseMission(run, i) { const q = quadroDe(run)[i]; if (!q) throw new Error(t('Escolha inválida.')); run.enemies[run.round - 1] = q.id; run.extra = q.extra; run.stage = 'missao'; }

export function winBattle(run, stat) {
  const { nota: n, moedas } = contrato(run);
  run.stats.push({ ...stat, nota: n, moedas }); run.moedas += moedas; run.extra = 0;
  if (run.round === LAST_ROUND && !SHOP_COINS[run.round]) { run.stage = 'vitoria'; return; } // última rodada com loja ainda paga as recompensas
  run.stage = 'pacote';
  run.offer = makePacks(run, PACK_SIZE);
}
export function loseBattle(run, stat) { run.stats.push({ ...stat, nota: contrato(run).nota }); run.stage = 'derrota'; }

// Treinamento Corrido: 2 opções. A troca de passiva da loja continua com 3.
const ofertaPassiva = run => (BOSS_ROUNDS.includes(run.round) ? makeBossPassives(run, run.caracteristicas?.includes('passiva') ? 2 : 3) : makePassives(run));
// Ordem: pacote, passiva, carta especial, loja.
function afterPack(run) {
  // Sem nenhuma passiva: run salva na rodada 2 quando a primeira passiva só vinha depois dela.
  if (PASSIVE_ROUNDS.includes(run.round) || !run.passives.length) { run.stage = 'passiva'; run.offer = ofertaPassiva(run); } else afterPassive(run);
}
function afterPassive(run) {
  const o = SPECIAL_ROUNDS.includes(run.round) ? makeSpecials(run) : []; // classe sem cartas especiais pula a etapa
  if (o.length) { run.stage = 'especial'; run.offer = o; } else afterSpecial(run);
}
function afterSpecial(run) {
  if (SHOP_COINS[run.round]) { run.moedas += SHOP_COINS[run.round] - (run.caracteristicas?.includes('loja') ? 1 : 0); /* Estoque Baixo */ run.stage = 'loja'; run.offer = makeShop(run); } else nextRound(run);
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
