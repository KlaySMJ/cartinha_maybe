// Números gerais do jogo, reunidos para facilitar o ajuste de equilíbrio.
// A vida do jogador cresce com a run, como a dos inimigos: base + porRodada × rodada.
export const PLAYER_HP = { base: 16, porRodada: 2 };
export const playerHp = round => PLAYER_HP.base + PLAYER_HP.porRodada * round;
export const SLOTS = 3;
export const START_HAND = 3;
export const HAND_LIMIT = 7;
export const MAX_MANA = 7;
export const ENEMY_EXTRA_MANA = 1; // o inimigo compensa jogar em segundo: começa com 2 e chega a 7 um turno antes
export const FATIGUE_LIMIT = 5;
export const UNLOCK_ENEMY = 'silverpawn'; // vencer este inimigo libera o baralho novo da classe, com as recompensas novas

export const LAST_ROUND = 10; // a 10 tem só o Boss Provisório, até o definitivo ser escolhido
export const MIN_DECK = 8;
export const PASSIVE_ROUNDS = [1, 5]; // a primeira passiva vem logo depois da primeira vitória
export const SPECIAL_ROUNDS = [3, 6, 9];
export const BOSS_ROUNDS = [5]; // depois delas: passivas de boss na oferta
export const SHOP_COINS = { 3: 2, 5: 3, 9: 4 }; // loja depois da rodada: moedas da visita.
export const SHOP_OPTIONS = 3; // quantas opções aparecem por visita, sorteadas das que existem em engine/run/shop.js
export const SHOP_HP = 3; // vida máxima da Marmita
export const PACK_SIZE = 3; // cartas por pacote, em todas as rodadas (era 2 a partir da 5; voltou a 3 com os inimigos de 30 de vida)

export const DEBUG = true; // botão "Testar luta" no menu; troque para false na versão final
