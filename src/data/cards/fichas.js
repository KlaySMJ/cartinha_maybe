import { criatura, magia } from './helpers.js';

export const fichas = {
  hidra_ficha: criatura('Hidra', '🐍', 2, 2, 2, { token: true }),
  substituto: criatura('Substituto', '🙋', 0, 1, 1, { token: true, fine: 'Rosto não fornecido pela agência.' }),
  // também é carta do baralho do Rei dos Ratos; a invocada pela Ninhada vira ficha sozinha (ver summon)
  rato_ficha: criatura('Rato', '🐁', 2, 1, 1, { tribe: 'rato', text: 'Ao entrar: recebe +1 de ataque para cada outro rato do seu lado.', onEnter: g => { const n = g.mine().filter(c => c.uid !== g.self && g.def(c).tribe === 'rato').length; if (n) g.buff(g.self, n, 0); }, fine: 'Primeira ocorrência. Era só o caminho da escola.' }),
  gosma_ficha: criatura('Gotinha', '💧', 0, 1, 1, { token: true, semDivisao: true }),
  sapo_ficha: criatura('Sapinho', '🐸', 0, 1, 1, { token: true, fine: 'Ontem era guerreiro. Hoje tem um metro de língua.' }),
  gosmicula: criatura('Gosmícula', '🫧', 0, 0, 1, { token: true, fine: 'Se espirrar, vira duas.' }),
  caixa: criatura('Caixa', '📦', 0, 0, 1, { token: true, fine: 'Frágil. Este lado para cima. Ou não.' }),
  goblin_ficha: criatura('Goblin', '👺', 0, 1, 1, { token: true, tribe: 'goblin', kw: ['Investida'], fine: 'Chegou correndo. Não sabe para quê.' }),
  formulario: magia('Formulário', '📄', 1, 'Não faz nada.', { token: true, fine: 'Preencher em três vias. A quarta é para reclamar das três.', play: () => {} }), // da Papelada (contrato A)
};
