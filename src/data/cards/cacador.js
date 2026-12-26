import { criatura, magia, equipamento, campo } from './helpers.js';

export const cacador = {
  // deck inicial
  estagiario: criatura('Goblin Estagiário', '👺', 1, 1, 1, { fine: 'Remuneração: experiência. Vale-goblin não incluso.', arch: 'descartaveis', text: 'Ao morrer: invoque um Substituto 1/1.', onDeath: g => g.summon('substituto') }),
  cavaleiro: criatura('Cavaleiro Desempregado', '🛡️', 2, 2, 3, { fine: 'Cláusula 7: traz a própria espada. Penhorada.' }),
  entregadora: criatura('Entregadora Fantasma', '👻', 2, 2, 1, { fine: 'Já morreu uma vez em serviço. Não teve direito a nada.', arch: 'ligeiros', kw: ['Esquivo'] }),
  capanga: criatura('Capanga Apressado', '🏃', 3, 3, 2, { fine: 'Atraso tolerado: nenhum. Atraso médio: todos.', arch: 'ligeiros', kw: ['Investida'] }),
  orc: criatura('Orc Segurança', '🕶️', 4, 6, 5, { fine: 'Seu nome não está na lista. O de ninguém está.', arch: 'brutamontes', tribute: 1, kw: ['Atropelar'] }),
  rescisao: magia('Rescisão', '📄', 1, 'Destrua uma criatura sua. Cause 3 de dano a uma criatura inimiga.', { fine: 'Assine aqui, aqui e aqui. Agora corra.',
    target: ['aliada', 'inimiga'], play: g => { g.destroy(g.targets[0]); g.damage(g.targets[1], 3); } }),
  adicional: equipamento('Adicional de Risco', '🧨', 1, '+1/+1. Ao morrer: cause 2 de dano a um inimigo aleatório.', { fine: 'O capacete é obrigatório. A dinamite também.',
    atk: 1, hp: 1, onDeath: g => g.damage(g.randomFoe(), 2) }),

  // Descartáveis
  esqueleto_t: criatura('Esqueleto Terceirizado', '💀', 1, 2, 1, { arch: 'descartaveis', text: 'Ao morrer: cause 1 de dano a um inimigo aleatório.', onDeath: g => g.damage(g.randomFoe(), 1) }),
  figurante: criatura('Figurante', '🎭', 2, 2, 2, { arch: 'descartaveis', text: 'Ao entrar: invoque um Substituto 1/1.', onEnter: g => g.summon('substituto') }),
  necromante: criatura('Necromante do RH', '🧙', 3, 2, 4, { arch: 'descartaveis', text: 'Quando outra criatura sua morre, recebe +1 de ataque.', onAllyDeath: g => g.buff(g.self, 1, 0) }),
  mutirao: magia('Mutirão', '👥', 2, 'Invoque dois Substitutos 1/1.', { arch: 'descartaveis', needsSpace: true, play: g => { g.summon('substituto'); g.summon('substituto'); } }),
  seguro: campo('Seguro de Vida', '📋', 2, 'Por 3 turnos: quando uma criatura sua morre, cause 1 de dano ao herói inimigo.', { arch: 'descartaveis', turns: 3, onAllyDeath: g => g.damage(g.foeHero, 1) }),

  // Brutamontes
  ogro: criatura('Ogro da Mudança', '📦', 3, 5, 4, { arch: 'brutamontes', tribute: 1, kw: ['Atropelar'] }),
  minotauro: criatura('Minotauro Personal', '🐂', 5, 8, 8, { arch: 'brutamontes', tribute: 2, target: ['inimiga'], text: 'Ao entrar: destrua uma criatura inimiga.', onEnter: g => g.destroy(g.targets[0]) }),
  escudeiro: criatura('Escudeiro de Aluguel', '🎒', 2, 1, 2, { arch: 'brutamontes', text: 'Ao morrer: a próxima criatura que você jogar recebe +2/+2.', onDeath: g => g.buffNext(2, 2) }),
  exclusividade: equipamento('Contrato de Exclusividade', '🖋️', 3, '+2/+2.', { arch: 'brutamontes', atk: 2, hp: 2, kw: ['Atropelar'] }),
  pico: magia('Horário de Pico', '⏰', 1, 'Uma criatura sua recebe +3 de ataque e Atropelar neste turno.', { arch: 'brutamontes', target: ['aliada'], play: g => g.temp(g.targets[0], 3, 'Atropelar') }),

  // Ligeiros
  patinete: criatura('Goblin de Patinete', '🛴', 2, 2, 1, { arch: 'ligeiros', kw: ['Investida'] }),
  ninja: criatura('Ninja de Aplicativo', '🥷', 3, 3, 2, { arch: 'ligeiros', kw: ['Esquivo'] }),
  cauboi: criatura('Caubói Perdido', '🤠', 4, 4, 3, { arch: 'ligeiros', kw: ['Investida', 'Atropelar'] }),
  cafe: magia('Café Duplo', '☕', 2, 'Uma criatura sua recebe +1 de ataque neste turno e um ataque extra.', { arch: 'ligeiros', target: ['aliada'], play: g => { g.temp(g.targets[0], 1); g.extraAttack(g.targets[0]); } }),
  bandeirada: campo('Bandeirada', '🏁', 2, 'Por 3 turnos: suas criaturas com Investida ou Esquivo têm +1 de ataque.', { arch: 'ligeiros', turns: 3, atkBonus: has => (has('Investida') || has('Esquivo') ? 1 : 0) }),

  // Compra de cartas
  vale: magia('Vale-Refeição', '🍱', 1, 'Destrua uma criatura sua. Compre 2 cartas.', { arch: 'descartaveis', target: ['aliada'], fine: 'Não aceito em tavernas, cavernas e em lugar nenhum.', play: g => { g.destroy(g.targets[0]); g.draw(2); } }),
  olheiro: criatura('Olheiro de Talentos', '🔭', 3, 2, 4, { arch: 'brutamontes', text: 'Uma vez por turno, ao pagar um Tributo, compre 1 carta.', fine: 'Vê potencial em todo mundo. Principalmente nos outros.', onTribute: g => { if (g.once()) g.draw(1); } }),
  carteiro: criatura('Carteiro Veloz', '📬', 2, 2, 2, { arch: 'ligeiros', kw: ['Esquivo'], text: 'Ao causar dano ao herói inimigo, compre 1 carta.', fine: 'Só para se o cachorro for maior que ele.', onHeroHit: g => g.draw(1) }),
  // Equipados: poucas criaturas, bem armadas
  colecionador: criatura('Cavaleiro Colecionador', '🏅', 2, 2, 2, { arch: 'equipados', text: 'Quando recebe um equipamento, ganha +1/+1.', fine: 'Guarda tudo na embalagem original. Inclusive a espada.', onEquipped: g => g.buff(g.self, 1, 1) }),
  panela: equipamento('Panela na Cabeça', '🍲', 1, '+0/+1. Bloqueia o primeiro dano que a criatura sofrer.', { arch: 'equipados', atk: 0, hp: 1, fine: 'Protege contra goblins e contra a fome.', onAttach: g => { const c = g.mine().find(x => x.uid === g.self); if (c) c.block = true; } }),
  asa: equipamento('Asa de Papelão', '🪽', 2, '+1/+1.', { arch: 'equipados', atk: 1, hp: 1, kw: ['Esquivo'], fine: 'Não testar em torres com mais de dois andares.' }),
  anao: criatura('Anão da Feira', '🧔', 3, 2, 2, { arch: 'equipados', text: 'Ao entrar: coloque uma Panela na Cabeça na sua mão.', fine: 'Três por dez. Duas por dez. Tá, leva por cinco.', onEnter: g => g.give('panela') }),
  emprestada: criatura('Armadura Emprestada', '🥼', 4, 2, 4, { arch: 'equipados', text: 'Ao entrar: equipa de graça um equipamento do seu baralho.', fine: 'Devolver lavada até segunda-feira.', onEnter: g => g.equipFromDeck(g.self) }),
  achados: magia('Achados e Perdidos', '📦', 1, 'Devolva à sua mão o último equipamento do seu descarte. Compre 1 carta.', { arch: 'equipados', fine: 'Tem três guarda-chuvas e uma espada lendária.', play: g => { g.recoverEquip(); g.draw(1); } }),
};
