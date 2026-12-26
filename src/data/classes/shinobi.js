export const shinobi = {
  name: 'Shinobi', pitch: 'Tradição milenar, aluguel atrasado e uma lâmina que não para de crescer.', icon: '🥷',
  deck: ['aprendiz', 'aprendiz', 'ferreira', 'ferreira', 'clone_malfeito', 'sapo_burocrata', 'espada_usada', 'katana', 'bomba_fumaca', 'shuriken'],
  passive: 'kunai_inata',
  archetypes: { golpe: 'Golpe Único', forja: 'Forja', sombras: 'Sombras', arremesso: 'Arremesso' },
  power: {
    name: 'Passo das Sombras', icon: '👣', text: 'Neste turno, seu ataque com arma pode atingir o herói mesmo com a mesa ocupada.',
    req: 3, reqEvent: 'melhoria', reqText: 'melhorias na arma', cooldown: 3,
    whyNot: g => (g.side.weapon ? '' : 'Precisa de uma arma equipada.'),
    use: g => g.shadowStep(),
  },
};
