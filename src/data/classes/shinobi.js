import { t } from '../../idiomas/index.js';
export const shinobi = {
  name: 'Shinobi', pitch: 'Tradição milenar, aluguel atrasado e uma lâmina que não para de crescer.', icon: '🥷',
  deck: ['aprendiz', 'aprendiz', 'ferreira', 'ferreira', 'clone_malfeito', 'sapo_burocrata', 'espada_usada', 'katana', 'bomba_fumaca', 'shuriken'],
  deckName: 'Herança do Clã',
  // segundo baralho inicial, liberado ao vencer o UNLOCK_ENEMY com a classe. arch: tipo de recompensa que vem junto
  novo: { name: 'Clã do Veneno', pitch: 'Envenene em silêncio e espere agir.', arch: 'veneno', deck: ['baiacu', 'baiacu', 'garcom', 'garcom', 'sushiman', 'faca_sashimi', 'espeto', 'wasabi', 'molho_vencido', 'vapor'] },
  // terceiro baralho inicial, liberado ao vencer o chefe da última rodada com a classe. arch: tipo das cartas dele. tipoNovo: o mesmo tipo, se só existe com ele
  terceiro: { name: 'Fuga Planejada', pitch: 'Entre, faça o serviço e suma. Depois, entre de novo.', arch: 'bateevolta', tipoNovo: 'bateevolta', deck: ['ninja_meio', 'ninja_meio', 'batedora_carteiras', 'batedora_carteiras', 'mestre_ji', 'shadow', 'mestra_disfarces', 'nunchaku', 'saida_emergencia', 'golpe_costas'] },
  passive: 'kunai_inata',
  archetypes: { golpe: 'Golpe Único', forja: 'Forja', sombras: 'Sombras', arremesso: 'Arremesso', veneno: 'Veneno', bateevolta: 'Bate e Volta' },
  power: {
    name: 'Passo das Sombras', icon: '👣', text: 'Neste turno, seu ataque com arma pode atingir o herói mesmo com a mesa ocupada.',
    req: 3, reqEvent: 'melhoria', reqText: 'melhorias na arma', cooldown: 3,
    whyNot: g => (g.side.weapon ? '' : t('Precisa de uma arma equipada.')),
    use: g => g.shadowStep(),
  },
  poderes: { // ver cacador.js
    troca_mao: {
      name: 'Troca de Mão', icon: '🔀', text: 'Sua arma troca o ataque pela durabilidade. Depois, recebe +1 de cada.',
      req: 2, reqEvent: 'melhoria', reqText: 'melhorias na arma', cooldown: 2,
      whyNot: g => (g.side.weapon ? '' : t('Precisa de uma arma equipada.')),
      use: g => { g.swapWeapon(); g.improve({ atk: 1, dur: 1 }); },
      cond: { de: 'rec', chave: 'arma', meta: 8, texto: 'Ataque com uma arma de 8 ou mais de ataque.' },
    },
    tempero: {
      name: 'Tempero da Casa', icon: '🌶️', text: 'Veneno 2 em todos os inimigos.',
      req: 2, reqEvent: 'melhoria', reqText: 'melhorias na arma', cooldown: 2,
      use: g => g.poisonAll(2),
      cond: { de: 'soma', chave: 'veneno', meta: 25, texto: 'Aplique 25 de Veneno.' },
    },
  },
};
