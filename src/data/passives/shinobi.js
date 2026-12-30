export const shinobi = {
  kunai_inata: { name: 'Sempre Tem uma Kunai', icon: '🗡️', innate: true, text: 'Se um efeito melhorar sua arma e você não tiver uma, equipe uma Kunai 1/1, que já recebe a melhoria. Seu herói sofre 1 de dano a menos ao atacar criaturas com uma arma.', spareWeapon: 'kunai', softAttack: 1 },

  bainha: { name: 'Bainha Reforçada', icon: '🧷', cls: 'shinobi', text: 'As armas do seu baralho entram com +1 de durabilidade.', onEquip: (w, d, g) => { if (!d.token) { w.dur++; g.ativa('bainha'); } } },
  kunai_premium: { name: 'Kunai Premium', icon: '✨', cls: 'shinobi', text: 'Sua Kunai entra com +1 de ataque e +1 de durabilidade.', onEquip: (w, d, g) => { if (d.token) { w.atk++; w.dur++; g.ativa('kunai_premium'); } } },
  cortina: { name: 'Entrada Triunfal', icon: '🌫️', cls: 'shinobi', text: 'Comece cada luta com 2 de Fumaça.', onBattleStart: g => { g.smoke(2); g.ativa('cortina'); } },
  juramento: { name: 'Juramento do Clã', icon: '📜', cls: 'shinobi', text: 'Na primeira vez em cada turno que uma criatura sua morre, sua arma recebe +1 de ataque.', onFirstDeath: g => { g.improve({ atk: 1 }); g.ativa('juramento'); } },
  cinto: { name: 'Cinto Cheio', icon: '🥋', cls: 'shinobi', text: 'Na primeira vez que sua arma quebrar em cada luta, equipe uma Kunai 2/2.', onBreak: g => { if (g.side.weapon || g.side.once.cinto) return; g.side.once.cinto = true; g.equipWeapon('kunai', { atk: 1, dur: 1 }); g.ativa('cinto'); } },
  meditacao: { name: 'Meditação Guiada', icon: '🧘', cls: 'shinobi', text: 'Em cada luta, o primeiro ataque do seu herói a uma criatura não recebe dano de volta.', calmAttack: true },
  cortina_saida: { name: 'Cortina de Saída', icon: '💨', cls: 'shinobi', terceiro: true, text: 'A cada 2 turnos, ao Recuar uma criatura, ganhe 1 de Fumaça.', onRetreat: g => { const { once, turns } = g.side; if (once.saida && turns - once.saida < 2) return; once.saida = turns; g.smoke(1); g.ativa('cortina_saida'); } },
  plano_b: { name: 'Plano B', icon: '🅱️', cls: 'shinobi', terceiro: true, text: 'Uma vez por luta, quando uma criatura sua com Recuar morre, ela volta para a mão.', onDeath: (g, c) => { if (g.side.once.planoB || !g.def(c).kw?.includes('Recuar') || !g.recall()) return; g.side.once.planoB = true; g.ativa('plano_b'); } },
  mira: { name: 'Mira de Fliperama', icon: '🕹️', cls: 'shinobi', text: 'Seus arremessos causam +1 de dano. O primeiro de cada turno dá +1 de durabilidade à sua arma.', throwBonus: 1, throwDur: 1 },
};
