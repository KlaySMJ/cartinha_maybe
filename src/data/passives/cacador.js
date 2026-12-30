export const cacador = {
  reposicao: { name: 'Reposição', icon: '🔁', innate: true, text: 'Na primeira vez em cada turno que uma criatura sua morre, sua próxima criatura custa 1 a menos. Só vale para uma criatura por turno.', onFirstDeath: g => { if (!g.side.turn.descontou) { g.discount(1); g.ativa('reposicao'); } } },

  equipe: { name: 'Equipe Completa', icon: '🙋', cls: 'cacador', text: 'Comece cada luta com um Substituto 1/1 em campo.', onBattleStart: g => { g.summon('substituto'); g.ativa('equipe'); } },
  taxa: { name: 'Taxa de Rescisão', icon: '💸', cls: 'cacador', text: 'Na primeira vez em cada turno que uma criatura sua morre, cause 1 de dano ao herói inimigo.', onFirstDeath: g => { g.damage(g.foeHero, 1); g.ativa('taxa'); } },
  treinamento: { name: 'Treinamento Pesado', icon: '🏋️', cls: 'cacador', text: 'Criaturas com Tributo entram com +2/+2.', onPlayCreature: (g, c) => { if (g.def(c).tribute) { c.atk += 2; c.hp += 2; c.maxHp += 2; g.ativa('treinamento'); } } },
  frete: { name: 'Frete Expresso', icon: '📮', cls: 'cacador', text: 'Suas criaturas com Investida ou Ímpeto têm +1 de ataque.', atkBonus: has => (has('Investida') ? 1 : 0) },
  folga: { name: 'Cobrindo Folga', icon: '🛋️', cls: 'cacador', text: 'Uma vez por luta, quando sua última criatura em campo morrer, invoque dois Substitutos 1/1.',
    onDeath: g => { if (g.mine().length || g.side.reserved !== null || g.side.once.folga) return; g.side.once.folga = true; g.summon('substituto'); g.summon('substituto'); g.ativa('folga'); } },
  fila: { name: 'Fila de Espera', icon: '🎫', cls: 'cacador', text: 'Quando sua terceira criatura morrer em cada luta, compre 2 cartas.', onDeath: g => { g.side.once.mortes = (g.side.once.mortes || 0) + 1; if (g.side.once.mortes === 3) { g.draw(2); g.ativa('fila'); } } },
  faro_fino: { name: 'Faro Fino', icon: '👃', cls: 'cacador', terceiro: true, text: 'Rastrear mostra 4 criaturas em vez de 3.', trackMore: 1 },
  carteirinha: { name: 'Carteirinha do Parque', icon: '🎟️', cls: 'cacador', terceiro: true, text: 'Em cada luta, a primeira criatura rastreada que você joga custa 2 a menos.', trackCoupon: 2 },
  boasvindas: { name: 'Kit de Boas-Vindas', icon: '🎁', cls: 'cacador', text: 'A primeira criatura que você equipar em cada luta recebe +1/+1 a mais, e você compra 1 carta.', onEquipped: (g, c) => { if (g.side.once.boasvindas) return; g.side.once.boasvindas = true; g.buff(c.uid, 1, 1); g.draw(1); g.ativa('boasvindas'); } },
};
