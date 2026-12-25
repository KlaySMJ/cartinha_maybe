import { criatura } from './helpers.js';

export const fichas = {
  quebragalho: criatura('Quebra-Galho', '🔧', 0, 1, 1, { token: true, fine: 'Veio porque o deck acabou.' }),
  substituto: criatura('Substituto', '🙋', 0, 1, 1, { token: true, fine: 'Rosto não fornecido pela agência.' }),
  rato_ficha: criatura('Rato', '🐁', 2, 1, 1, { token: true, tribe: 'rato', horda: 'rato', text: 'Tem +1/+1 para cada outro rato do seu lado.', fine: 'Primeira ocorrência. Era só o caminho da escola.' }),
  gosma_ficha: criatura('Gotinha', '💧', 0, 1, 1, { token: true }),
};
