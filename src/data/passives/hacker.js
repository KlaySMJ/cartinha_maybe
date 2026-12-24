export const hacker = {
  overclock: { name: 'Overclock', icon: '🔥', innate: true, text: 'Ao jogar sua segunda magia no mesmo turno, cause 1 de dano a um inimigo à sua escolha.',
    onSpell: g => { if (g.side.spellsPlayed === 2) g.ask('overclock', 'Overclock: escolha um inimigo.'); },
    onChoose: (g, target) => g.damage(target, g.side.passives.includes('turbinado') ? 2 : 1) },

  turbinado: { name: 'Cooler de Gelo', icon: '🧊', cls: 'hacker', text: 'Overclock causa 2 de dano em vez de 1.' },
  madrugada: { name: 'Modo Madrugada', icon: '🌙', cls: 'hacker', text: 'Sua terceira magia em cada turno custa 2 a menos.', spellSaving: side => (side.spellsPlayed === 2 ? 2 : 0) },
  backup: { name: 'Backup na Nuvem', icon: '☁️', cls: 'hacker', text: 'Comece cada luta com um Script Pronto a mais na mão.', onBattleStart: g => g.give('script') },
  residencial: { name: 'Antivírus Vencido', icon: '🛡️', cls: 'hacker', text: 'A primeira criatura que atacar você em cada turno causa 1 de dano a menos.', guard: 1 },
};
