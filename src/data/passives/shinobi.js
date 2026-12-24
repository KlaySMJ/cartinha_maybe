export const shinobi = {
  kunai_inata: { name: 'Sempre Tem uma Kunai', icon: '🗡️', innate: true, text: 'Se um efeito melhorar sua arma e você não tiver uma, equipe uma Kunai 1/1, que já recebe a melhoria.', spareWeapon: 'kunai' },

  bainha: { name: 'Bainha Reforçada', icon: '🧷', cls: 'shinobi', text: 'As armas do seu deck entram com +1 de durabilidade.', onEquip: (w, d) => { if (!d.token) w.dur++; } },
  kunai_premium: { name: 'Kunai Premium', icon: '✨', cls: 'shinobi', text: 'Sua Kunai entra com +1 de ataque e +1 de durabilidade.', onEquip: (w, d) => { if (d.token) { w.atk++; w.dur++; } } },
  cortina: { name: 'Entrada Triunfal', icon: '🌫️', cls: 'shinobi', text: 'Comece cada luta com 2 de Fumaça.', onBattleStart: g => g.smoke(2) },
  juramento: { name: 'Juramento do Clã', icon: '📜', cls: 'shinobi', text: 'Na primeira vez em cada turno que uma criatura sua morre, sua arma recebe +1 de ataque.', onFirstDeath: g => g.improve({ atk: 1 }) },
};
