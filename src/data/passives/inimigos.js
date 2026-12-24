export const inimigos = {
  bruxa: { name: 'Praga', icon: '🤢', text: 'No fim do turno, se jogou uma magia, causa 1 de dano a você.', onTurnEnd: g => { if (g.side.spellsPlayed > 0) g.damage(g.foeHero, 1); } },
  troll: { name: 'Regeneração', icon: '💚', text: 'No início do turno, recupera 2 de vida se tiver uma criatura em campo.', onTurnStart: g => { if (g.mine().length) g.heal(2); } },
  alfa: { name: 'Instinto', icon: '🐾', text: 'A primeira criatura que joga em cada turno recebe Investida.', rushFirst: true, onPlayCreature: (g, c) => { if (g.side.creaturesPlayed === 0) c.kw.push('Investida'); } },
};
