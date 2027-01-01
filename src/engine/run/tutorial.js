// Tutorial: a primeira luta de quem nunca jogou é uma demonstração. O jogo joga sozinho, e o controle passa ao jogador no segundo chefe.
// Aqui ficam a mesa montada e o roteiro. O motor é o mesmo das lutas de verdade: se uma carta mudar e o roteiro quebrar, tests/tutorial.test.js acusa.
import { t } from '../../idiomas/index.js';
import { act, attack, createBattle, endTurn, mulligan, playCard, usePower } from '../battle/index.js';
import { enemyAction } from '../ai/index.js';
import { lutaDe, newRun, winBattle } from './index.js';

export const CHEFE_TUTORIAL = 'ratos';
const VIDA_CHEFE = 6; // ele começa ferido, para a demonstração caber em quatro turnos
const MINHAS = ['estagiario', 'cavaleiro', 'adicional', 'entregadora', 'capanga', 'rescisao', 'estagiario', 'orc']; // as 3 primeiras já estão na mão
const DELE = ['rato', 'ratazana', 'guardarato', 'ninhada', 'rato', 'ratazana', 'guardarato'];

// Uma run normal do Caçador, que começa na demonstração.
export function runTutorial(seed, op = {}) {
  const run = newRun(seed, 'cacador', op); run.enemies[0] = CHEFE_TUTORIAL; run.tutorial = true;
  return run;
}
export const naDemonstracao = run => !!run?.tutorial && run.round === 1 && run.stage === 'missao';

// Põe as cartas do lado na ordem dada. As que sobram ficam no fim.
function ordena(side, ids, naMao) {
  const sobra = [...side.hand, ...side.deck], l = ids.map(id => sobra.splice(sobra.findIndex(c => c.id === id), 1)[0]);
  side.hand = l.slice(0, naMao); side.deck = [...l.slice(naMao), ...sobra];
}
export function lutaTutorial(run) {
  const b = createBattle({ ...lutaDe(run), enemyId: CHEFE_TUTORIAL, anomalia: null, promovida: null, seed: 1, record: true }), { player, enemy } = b.sides;
  ordena(enemy, DELE, 3); mulligan(b, []); b.events.length = 0; // sem troca inicial: a luta já abre no turno 1
  ordena(player, MINHAS, 3); enemy.hp = VIDA_CHEFE;
  return b;
}

// Cada passo é uma fala (diz, e o que ela aponta) ou uma jogada. Nas jogadas, "meu" e "dele" são cartas na mesa.
export const ROTEIRO = [
  { diz: t('Primeiro dia? Só assista. Esta luta se joga sozinha, e a próxima é sua. Vence quem zerar a vida do outro.'), aponta: 'chefe' },
  { diz: t('Toda carta custa mana, o número no canto dela. A mana sobe 1 por turno, até 7, e o que sobra se perde.'), aponta: 'mana' },
  { joga: 'estagiario', vaga: 1 },
  { diz: t('Criaturas ocupam uma das suas três colunas e esperam um turno para atacar. Enquanto houver uma na mesa, o chefe não ataca você.'), aponta: 'meu:estagiario' },
  { diz: t('Quando não houver mais o que fazer, toque a sineta. Aí é a vez do chefe.'), aponta: 'sineta' },
  { fim: true },
  { diz: t('O chefe também se protege: enquanto houver criaturas na mesa dele, ataque elas primeiro. As duas causam dano ao mesmo tempo.'), aponta: 'dele:ratazana' },
  { ataca: 'estagiario', alvo: 'ratazana' },
  { diz: t('O Goblin caiu e deixou um Substituto. O texto da carta diz o que ela faz ao entrar ou ao morrer.'), aponta: 'meu:substituto' },
  { diz: t('Esta é a sua passiva, que funciona sozinha. Uma criatura sua morreu, então a próxima custa 1 a menos.'), aponta: 'passiva' },
  { joga: 'cavaleiro', vaga: 0 },
  { joga: 'adicional', meu: 'cavaleiro' },
  { diz: t('Equipamento fica preso em uma criatura. Este deu +1/+1.'), aponta: 'meu:cavaleiro' },
  { fim: true },
  { ataca: 'substituto', alvo: 'rato_ficha' },
  { ataca: 'cavaleiro', alvo: 'rato_ficha' },
  { joga: 'capanga', vaga: 1 },
  { diz: t('Com Investida, ele ataca no turno em que entra. E a mesa do chefe está vazia: caminho livre.'), aponta: 'meu:capanga' },
  { ataca: 'capanga', alvo: 'chefe' },
  { fim: true },
  { diz: t('Magias fazem efeito e vão para o descarte. Rescisão troca uma criatura sua por 3 de dano em uma inimiga.'), aponta: 'dele:guardarato' },
  { joga: 'rescisao', meu: 'capanga', dele: 'guardarato' },
  { joga: 'entregadora', vaga: 1 },
  { diz: t('Cinco criaturas suas em campo carregaram o poder heroico. Quando ele brilhar, use.'), aponta: 'poder' },
  { poder: true },
  { diz: t('Com Ímpeto, ela passa pelas criaturas e atinge o chefe. É o golpe final!'), aponta: 'meu:entregadora' },
  { ataca: 'entregadora', alvo: 'chefe' },
  { diz: t('Missão cumprida! Depois de cada luta, você escolhe um pagamento para o seu baralho. Daqui em diante, quem joga é você.') },
];

export const naMesa = (b, lado, id) => b.sides[lado].board.find(c => c.id === id);
// Faz uma jogada do roteiro. O turno do chefe, depois de "fim", fica com quem chama: a tela anima cada ação dele.
export function fazPasso(b, p) {
  const uid = (lado, id) => naMesa(b, lado, id).uid;
  if (p.joga) return playCard(b, 'player', b.sides.player.hand.find(c => c.id === p.joga).uid, { slot: p.vaga, targets: [p.meu && uid('player', p.meu), p.dele && uid('enemy', p.dele)].filter(Boolean) });
  if (p.ataca) return attack(b, uid('player', p.ataca), p.alvo === 'chefe' ? 'hero:enemy' : uid('enemy', p.alvo));
  if (p.poder) return usePower(b);
  if (p.fim) return endTurn(b);
}
// O resto do roteiro de uma vez, sem animação: para os testes e para quem pula.
export function terminaRoteiro(b, passos = ROTEIRO) {
  for (const p of passos) { fazPasso(b, p); for (let i = 0; i < 60 && b.active === 'enemy' && !b.winner; i++) act(b, enemyAction(b)); }
  return b;
}
// A demonstração paga como uma vitória, mas não conta na Ficha nem nas conquistas (demo).
export const pagaTutorial = (run, turnos) => winBattle(run, { enemyId: CHEFE_TUTORIAL, won: true, turns: turnos, hp: 0, reason: '', demo: true });
