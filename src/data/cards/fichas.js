import { criatura } from './helpers.js';

export const fichas = {
  quebragalho: criatura('Quebra-Galho', '🔧', 0, 1, 1, { token: true, fine: 'Veio porque o deck acabou.' }),
  substituto: criatura('Substituto', '🙋', 0, 1, 1, { token: true, fine: 'Rosto não fornecido pela agência.' }),
  // também é carta do baralho do Rei dos Ratos; a invocada pela Ninhada vira ficha sozinha (ver summon)
  rato_ficha: criatura('Rato', '🐁', 2, 1, 1, { tribe: 'rato', horda: 'rato', text: 'Tem +1/+1 para cada outro rato do seu lado.', fine: 'Primeira ocorrência. Era só o caminho da escola.' }),
  gosma_ficha: criatura('Gotinha', '💧', 0, 1, 1, { token: true }),
  sapo_ficha: criatura('Sapinho', '🐸', 0, 1, 1, { token: true, fine: 'Ontem era guerreiro. Hoje tem um metro de língua.' }),
  gosmicula: criatura('Gosmícula', '🫧', 0, 0, 1, { token: true, fine: 'Se espirrar, vira duas.' }),
  caixa: criatura('Caixa', '📦', 0, 0, 1, { token: true, fine: 'Frágil. Este lado para cima. Ou não.' }),
  goblin_ficha: criatura('Goblin', '👺', 0, 1, 1, { token: true, tribe: 'goblin', kw: ['Investida'], fine: 'Chegou correndo. Não sabe para quê.' }),
};
