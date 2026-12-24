// Números gerais do jogo, reunidos para facilitar o ajuste de equilíbrio.
// A vida do jogador cresce com a run, como a dos inimigos: base + porRodada × rodada.
export const PLAYER_HP = { base: 10, porRodada: 2 };
export const playerHp = round => PLAYER_HP.base + PLAYER_HP.porRodada * round;
export const SLOTS = 3;
export const START_HAND = 3;
export const HAND_LIMIT = 7;
export const MAX_MANA = 7;
export const ENEMY_EXTRA_MANA = 1; // o inimigo compensa jogar em segundo: começa com 2 e chega a 7 um turno antes
export const FATIGUE_LIMIT = 5;

export const LAST_ROUND = 3; // 10 na versão completa
export const MIN_DECK = 8;
export const PASSIVE_ROUNDS = [2, 5];
export const packSize = round => (round <= 4 ? 3 : 2);
