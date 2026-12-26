export const shinobi = {
  name: 'Shinobi', pitch: 'Tradição milenar, aluguel atrasado e uma lâmina que não para de crescer.', icon: '🥷',
  deck: ['aprendiz', 'aprendiz', 'ferreira', 'ferreira', 'clone_malfeito', 'sapo_burocrata', 'espada_usada', 'katana', 'bomba_fumaca', 'shuriken'],
  deckName: 'Herança do Clã',
  // segundo baralho inicial, liberado ao vencer o UNLOCK_ENEMY com a classe. arch: tipo de recompensa que vem junto
  novo: { name: 'Rodízio Suspeito', pitch: 'Sirva veneno e espere o prato agir.', arch: 'veneno', deck: ['baiacu', 'baiacu', 'garcom', 'garcom', 'sushiman', 'faca_sashimi', 'espeto', 'wasabi', 'molho_vencido', 'vapor'] },
  passive: 'kunai_inata',
  archetypes: { golpe: 'Golpe Único', forja: 'Forja', sombras: 'Sombras', arremesso: 'Arremesso', veneno: 'Veneno' },
  power: {
    name: 'Passo das Sombras', icon: '👣', text: 'Neste turno, seu ataque com arma pode atingir o herói mesmo com a mesa ocupada.',
    req: 3, reqEvent: 'melhoria', reqText: 'melhorias na arma', cooldown: 3,
    whyNot: g => (g.side.weapon ? '' : 'Precisa de uma arma equipada.'),
    use: g => g.shadowStep(),
  },
};
