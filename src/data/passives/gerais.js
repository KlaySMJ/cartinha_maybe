export const gerais = {
  colete: { name: 'Colete Reforçado', icon: '🦺', cls: 'geral', text: 'Comece cada luta com 5 de vida a mais.', extraHp: 5 },
  mochila: { name: 'Mochila Grande', icon: '🎒', cls: 'geral', text: 'Comece cada luta com 1 carta a mais.', extraCards: 1 },
  cafeguilda: { name: 'Café da Guilda', icon: '☕', cls: 'geral', text: 'No primeiro turno de cada luta, tenha 1 de mana a mais.', firstTurnMana: 1 },
  capacete: { name: 'Capacete de Obra', icon: '⛑️', cls: 'geral', text: 'O primeiro dano que seu herói sofrer em cada luta é anulado.', onBattleStart: g => { g.side.shield++; g.ativa('capacete'); } },
  kit: { name: 'Kit de Emergência', icon: '🩹', cls: 'geral', text: 'Uma vez por luta, ao ficar com 8 de vida ou menos, recupere 4.', rescue: { ate: 8, cura: 4 } },
  cupom: { name: 'Cupom de Primeira Compra', icon: '🏷️', cls: 'geral', text: 'Sua primeira carta de custo 4 ou mais em cada luta custa 1 a menos.', coupon: { min: 4, menos: 1 } },
};
