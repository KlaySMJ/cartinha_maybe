export const eghoul = {
  contatos_antigos: { name: 'Contatos Antigos', icon: '📇', innate: true, text: 'Na primeira vez em cada turno que você descartar uma carta, Revirar.',
    onDiscard: (g, card) => { if (g.side.turn.contatos) return; g.side.turn.contatos = true; if (g.rummage({ fora: card.uid })) g.ativa('contatos_antigos'); } },
};
