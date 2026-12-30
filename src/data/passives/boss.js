// Passivas de boss: entram na oferta depois das rodadas de BOSS_ROUNDS, misturadas com as normais.
// side.once guarda o que já foi usado na luta; side.turn, no turno.
const once = (box, id) => !box[id] && (box[id] = true);

export const boss = {
  pata_reserva: { name: 'Pata Reserva', icon: '🦾', boss: true, cls: 'geral', text: 'A cada 2 turnos seus, no fim do turno, cause 1 de dano à criatura inimiga com mais vida, ou ao chefe se a mesa dele estiver vazia.', onTurnEnd: g => {
    if (g.side.turns % 2) return;
    const alvo = g.theirs().sort((x, y) => y.hp - x.hp)[0], id = alvo ? alvo.uid : g.foeHero;
    g.show('paw', { target: id, side: 'player' }); g.damage(id, 1); g.ativa('pata_reserva');
  } },
  segunda_chance: { name: 'Segunda Chance', icon: '💗', boss: true, cls: 'geral', text: 'Uma vez por luta, ao chegar a 0 de vida, volte com 10.', secondLife: 10 },
  relogio: { name: 'Relógio Adiantado', icon: '⏰', boss: true, cls: 'geral', text: 'Tenha 1 de mana a mais em todos os seus turnos, mesmo acima do limite de 7.', extraMana: 1 },

  leve_dois: { name: 'Leve Dois', icon: '👯', boss: true, cls: 'cacador', text: 'A primeira criatura que você joga em cada luta entra com uma cópia 1/1.', onCreatureIn: (g, c) => { if (once(g.side.once, 'leve_dois')) { g.copy(c); g.ativa('leve_dois'); } } },
  sem_descanso: { name: 'Sem Descanso', icon: '🏃', boss: true, cls: 'cacador', text: 'A primeira criatura de custo até 2 que você joga em cada turno tem Investida.', onPlayCreature: (g, c) => { if (g.def(c).cost <= 2 && once(g.side.turn, 'sem_descanso')) { c.kw.push('Investida'); g.ativa('sem_descanso'); } } },
  volta_amanha: { name: 'Volta Amanhã', icon: '📅', boss: true, cls: 'cacador', text: 'A primeira criatura sua que morre em cada luta volta para a mão. Fichas não contam.', onDeath: g => { if (g.inDiscard() && once(g.side.once, 'volta_amanha')) { g.recall(); g.ativa('volta_amanha'); } } },

  mao_dupla: { name: 'Mão Dupla', icon: '⚔️', boss: true, cls: 'shinobi', text: 'Uma vez por luta, ao equipar uma arma do seu baralho, seu herói pode atacar mais uma vez neste turno.', onEquip: (w, d, g) => { if (!d.token && once(g.side.once, 'mao_dupla')) { g.extraHeroAttack(); g.ativa('mao_dupla'); } } },
  heranca: { name: 'Herança de Lâmina', icon: '🗡️', boss: true, cls: 'shinobi', text: 'Quando sua arma quebra, a próxima entra com +1 de ataque.', onBreak: g => { g.side.once.heranca = true; }, onEquip: (w, d, g) => { if (g.side.once.heranca) { w.atk++; g.side.once.heranca = false; g.ativa('heranca'); } } },
  contra_fumaca: { name: 'Contra-ataque de Fumaça', icon: '💨', boss: true, cls: 'shinobi', text: 'Quando a Fumaça anula um dano, cause 1 de dano a um inimigo aleatório.', onSmokeBlock: g => { g.damage(g.randomFoe(), 1); g.ativa('contra_fumaca'); } },

  eco: { name: 'Eco', icon: '🔊', boss: true, cls: 'hacker', text: 'Uma vez por luta, sua primeira magia comum de custo até 2 faz efeito duas vezes.', echo: 2 },
  superaquecimento: { name: 'Superaquecimento', icon: '🌋', boss: true, cls: 'hacker', text: 'Uma vez por turno, Overclock ativa duas vezes.' },
  combo: { name: 'Combo Infinito', icon: '♾️', boss: true, cls: 'hacker', text: 'Ao jogar sua terceira magia no turno, compre 1 carta.', onSpell: g => { if (g.side.spellsPlayed === 3) { g.draw(1); g.ativa('combo'); } } },
};
