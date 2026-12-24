export const cacador = {
  reposicao: { name: 'Reposição', icon: '🔁', innate: true, text: 'Na primeira vez em cada turno que uma criatura sua morre, sua próxima criatura custa 1 a menos.', onFirstDeath: g => g.discount(1) },

  equipe: { name: 'Equipe Completa', icon: '🙋', cls: 'cacador', text: 'Comece cada luta com um Substituto 1/1 em campo.', onBattleStart: g => g.summon('substituto') },
  taxa: { name: 'Taxa de Rescisão', icon: '💸', cls: 'cacador', text: 'Na primeira vez em cada turno que uma criatura sua morre, cause 1 de dano ao herói inimigo.', onFirstDeath: g => g.damage(g.foeHero, 1) },
  treinamento: { name: 'Treinamento Pesado', icon: '🏋️', cls: 'cacador', text: 'Criaturas com Tributo entram com +1/+1.', onPlayCreature: (g, c) => { if (g.def(c).tribute) { c.atk++; c.hp++; c.maxHp++; } } },
  frete: { name: 'Frete Expresso', icon: '📮', cls: 'cacador', text: 'Suas criaturas com Investida ou Esquivo têm +1 de ataque.', atkBonus: has => (has('Investida') || has('Esquivo') ? 1 : 0) },
};
