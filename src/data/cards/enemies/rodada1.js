import { criatura, magia } from '../helpers.js';

export const rodada1 = {
  rato: criatura('Rato de Porão', '🐀', 1, 1, 1, { tribe: 'rato', text: 'Quando outro rato entra do seu lado, recebe +1 de ataque.', onAllyIn: (g, c) => { if (g.def(c).tribe === 'rato') g.buff(g.self, 1, 0); }, fine: 'Procurado por barulho depois das 22h.' }),
  ratazana: criatura('Ratazana', '🐀', 2, 2, 2, { tribe: 'rato', text: 'Tem +1 de ataque para cada rato do seu lado que morreu nesta luta.', extraAtk: side => side.fallen.rato || 0, fine: 'Procurada por morder o fiscal. Duas vezes.' }),
  guardarato: criatura('Guarda Rato', '🐭', 3, 3, 3, { tribe: 'rato', text: 'Ao entrar: bloqueia o primeiro dano que sofrer.', onEnter: g => { g.mine().find(c => c.uid === g.self).block = true; }, fine: 'Procurado por porte ilegal de escorredor.' }),
  // só entra na mão pela passiva do Rei dos Ratos
  ratazana_real: criatura('Ratazana Real', '👑', 5, 10, 10, { tribe: 'rato', frail: true, text: 'Sofre o dobro do dano ao lutar com criaturas.', fine: 'Usa a coroa para esconder a orelha roída.' }),
  ninhada: magia('Ninhada', '🧀', 2, 'Invoque dois Ratos.', { fine: 'Reunião extraordinária do condomínio.', ai: 'invocar', needsSpace: true, play: g => { g.summon('rato_ficha'); g.summon('rato_ficha'); } }),
  filhote: criatura('Filhote', '🐶', 1, 2, 1, { text: 'Ao entrar: cause 1 de dano a uma criatura.', target: ['inimiga'], onEnter: g => { if (g.targets[0]) g.damage(g.targets[0], 1); } }),
  lobocinza: criatura('Lobo Cinzento', '🐺', 2, 3, 2, { text: 'Tem +1 de ataque se houver outra criatura do seu lado.', extraAtk: (side, c) => (side.board.some(x => x !== c && x.hp > 0) ? 1 : 0) }),
  loboveloz: criatura('Lobo Veloz', '🐺', 3, 3, 2, { kw: ['Investida'] }),
  lobo_bolsa: criatura('Lobo da Bolsa', '📈', 2, 2, 2, { text: 'Ao entrar: se for a única criatura do seu lado, recebe +1/+1.', fine: 'Compra na baixa. Uiva na alta.', onEnter: g => { if (g.mine().length === 1) g.buff(g.self, 1, 1); } }),
  uivo: magia('Uivo', '🌕', 1, 'Criaturas aliadas recebem +1 de ataque neste turno.', { ai: 'grito', play: g => g.mine().forEach(c => g.temp(c.uid, 1)) }),
  gosminha: criatura('Gosminha', '🟢', 1, 1, 1, { text: 'Ao entrar: invoque uma Gosmícula 0/1.', onEnter: g => g.summon('gosmicula') }),
  gelatina: criatura('Gelatina de Festa', '🍮', 1, 1, 2, { text: 'Ao morrer: uma criatura aliada aleatória recebe +1/+1.', fine: 'Sobrou do aniversário do rei. Do rei anterior.', onDeath: g => { const c = g.randomAlly(); if (c) g.buff(c, 1, 1); } }),
  slime_fominha: criatura('Slime Fominha', '🍽️', 4, 2, 2, { text: 'Ao entrar: devore suas outras criaturas e receba +2/+2 para cada uma.', fine: 'Disse que ia só beliscar.', onEnter: g => { const l = g.mine().filter(c => c.uid !== g.self).map(c => c.uid); if (l.length) { g.buff(g.self, 2 * l.length, 2 * l.length); g.destroyMany(l); } } }),
  slimemedio: criatura('Slime Médio', '🟩', 2, 1, 2, { text: 'Ao morrer: invoque uma Gotinha 1/1.', onDeath: g => g.summon('gosma_ficha') }),
  slimegordo: criatura('Slime Gordo', '🫠', 4, 3, 4, { text: 'Ao morrer: invoque um Slime Médio.', onDeath: g => g.summon('slimemedio') }),
};
