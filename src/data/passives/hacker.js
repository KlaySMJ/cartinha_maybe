export const hacker = {
  overclock: { name: 'Overclock', icon: '🔥', innate: true, text: 'A cada 2 magias que você jogar, cause 1 de dano a um inimigo aleatório.', conta: side => 2 - side.magias % 2,
    onSpell: g => { // side.magias: magias da luta, então a conta passa de um turno para o outro
      if (g.side.magias % 2) return;
      const vezes = g.side.passives.includes('superaquecimento') && !g.side.turn.superaquecido ? 2 : 1; if (vezes > 1) g.side.turn.superaquecido = true;
      for (let i = 0; i < vezes; i++) { g.damage(g.randomFoe(), g.side.passives.includes('turbinado') ? 2 : 1); g.ativa('overclock'); }
    } },

  turbinado: { name: 'Cooler de Gelo', icon: '🧊', cls: 'hacker', text: 'Overclock causa 2 de dano em vez de 1.' },
  madrugada: { name: 'Modo Madrugada', icon: '🌙', cls: 'hacker', text: 'Sua terceira magia em cada turno custa 2 a menos.', spellSaving: side => (side.spellsPlayed === 2 ? 2 : 0) },
  backup: { name: 'Backup na Nuvem', icon: '☁️', cls: 'hacker', text: 'Comece cada luta com um Script Pronto a mais na mão.', onBattleStart: g => { g.give('script'); g.ativa('backup'); } },
  residencial: { name: 'Antivírus Vencido', icon: '🛡️', cls: 'hacker', text: 'A primeira criatura que atacar você em cada turno causa 1 de dano a menos.', guard: 1 },
  captcha: { name: 'Captcha', icon: '☑️', cls: 'hacker', text: 'A primeira criatura que o inimigo jogar em cada luta perde o primeiro ataque.', onFoeCreature: (g, c) => { if (g.side.once.captcha) return; g.side.once.captcha = true; g.petrify(c.uid); g.ativa('captcha'); } },
  premium: { name: 'Assinatura Premium', icon: '💳', cls: 'hacker', text: 'Sua primeira magia de custo 4 ou mais em cada luta custa 2 a menos.', coupon: { min: 4, menos: 2, magia: true } },
  peca_sobrando: { name: 'Peça Sobrando', icon: '🔩', cls: 'hacker', terceiro: true, text: 'Comece cada luta com uma Peça na mão.', onBattleStart: g => { g.give('peca'); g.ativa('peca_sobrando'); } },
  garantia_fabrica: { name: 'Garantia de Fábrica', icon: '🧾', cls: 'hacker', terceiro: true, text: 'A cada 3 magias que você joga na luta, gere uma Peça na sua mão.', onSpell: (g, d) => { if (d.type !== 'arma' && g.side.magias % 3 === 0) { g.give('peca'); g.ativa('garantia_fabrica'); } } },
  ilimitada: { name: 'Nuvem Ilimitada', icon: '🌥️', cls: 'hacker', text: 'Comece cada luta com 2 Scripts Prontos a mais na mão.', onBattleStart: g => { g.give('script'); g.give('script'); g.ativa('ilimitada'); } },
};
