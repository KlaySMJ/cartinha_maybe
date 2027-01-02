// Números gerais do jogo, reunidos para facilitar o ajuste de equilíbrio.
// A vida do jogador cresce com a run, como a dos inimigos: base + porRodada × rodada.
export const PLAYER_HP = { base: 16, porRodada: 2 };
export const playerHp = round => PLAYER_HP.base + PLAYER_HP.porRodada * round;
export const SLOTS = 3;
export const START_HAND = 3;
export const HAND_LIMIT = 7;
export const MAX_MANA = 7;
export const LONG_FIGHT = 30; // do turno 30 em diante, os dois heróis sofrem 1 de dano por turno
export const ENEMY_EXTRA_MANA = 1; // o inimigo compensa jogar em segundo: começa com 2 e chega a 7 um turno antes
export const UNLOCK_ENEMY = 'silverpawn'; // vencer este inimigo libera o segundo baralho da classe e o quinto tipo de carta. As recompensas novas dos tipos antigos valem desde a primeira run

export const LAST_ROUND = 10;
export const MIN_DECK = 8;
export const PASSIVE_ROUNDS = [1, 5]; // a primeira passiva vem logo depois da primeira vitória
export const SPECIAL_ROUNDS = [3, 6, 9];
export const BOSS_ROUNDS = [5]; // depois delas: passivas de boss na oferta
export const SHOP_COINS = { 3: 2, 5: 3, 7: 2, 9: 2 }; // loja depois da rodada: moedas que a guilda paga ao entrar. O que sobra fica na bolsa (run.moedas)
export const SHOP_ROLL = 1; // preço de rolar a loja. Precisam sobrar SHOP_ROLL_SOBRA moedas, para haver o que comprar depois
export const SHOP_ROLL_SOBRA = 2;
export const SHOP_OPTIONS = 4; // quantas opções aparecem por visita: remover uma carta e as outras sorteadas das que existem em engine/run/shop.js
export const SHOP_HP = 3; // vida máxima da Marmita
export const PACK_SIZE = 3; // cartas por pacote, em todas as rodadas (era 2 a partir da 5; voltou a 3 com os inimigos de 30 de vida)

export const QUADRO_ROUNDS = [2, 3, 4, 6, 7]; // Quadro de Missões: nestas rodadas aparecem dois chefes e o jogador escolhe um
export const BEM_MAIS_DIFICIL = 5; // pontos de vitória, na média das classes, para um chefe do quadro pagar a moeda a todas elas
export const MOEDA_RECUSA = 1; // moeda de quem recusa os três pacotes
export const MOEDA_RODADA = 1; // moeda que toda rodada paga, menos a última. No quadro, só o mais difícil dos dois chefes a paga
export const FREELA_FROM = 6; // Freela: a partir do pagamento desta rodada, um dos pacotes pode ser de outra classe
export const FREELA_CHANCE = 0.5;

// Ferramentas de teste (Testar luta, loja e cartas; inimigas no Compêndio). Desligadas no jogo normal.
// Para usar sem mudar o código, abra index.html#teste.
export const DEBUG = false;
