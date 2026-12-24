import { criatura, magia } from '../helpers.js';

export const rodada1 = {
  rato: criatura('Rato de Porão', '🐀', 1, 1, 1, { fine: 'Procurado por barulho depois das 22h.' }),
  ratazana: criatura('Ratazana', '🐀', 2, 2, 2, { fine: 'Procurada por morder o fiscal. Duas vezes.' }),
  guardarato: criatura('Guarda Rato', '🐭', 3, 3, 3, { fine: 'Procurado por porte ilegal de escorredor.' }),
  ninhada: magia('Ninhada', '🧀', 2, 'Invoque dois ratos 1/1.', { fine: 'Reunião extraordinária do condomínio.', ai: 'invocar', needsSpace: true, play: g => { g.summon('rato_ficha'); g.summon('rato_ficha'); } }),
  filhote: criatura('Filhote', '🐶', 1, 2, 1),
  lobocinza: criatura('Lobo Cinzento', '🐺', 2, 3, 2),
  loboveloz: criatura('Lobo Veloz', '🐺', 3, 3, 2, { kw: ['Investida'] }),
  uivo: magia('Uivo', '🌕', 1, 'Criaturas aliadas recebem +1 de ataque neste turno.', { ai: 'grito', play: g => g.mine().forEach(c => g.temp(c.uid, 1)) }),
  gosminha: criatura('Gosminha', '🟢', 1, 1, 1),
  slimemedio: criatura('Slime Médio', '🟩', 2, 1, 2, { text: 'Ao morrer: invoque uma Gotinha 1/1.', onDeath: g => g.summon('gosma_ficha') }),
  slimegordo: criatura('Slime Gordo', '🫠', 4, 3, 4),
};
