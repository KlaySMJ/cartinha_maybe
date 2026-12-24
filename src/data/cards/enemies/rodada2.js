import { criatura, magia, equipamento, campo } from '../helpers.js';

export const rodada2 = {
  batedor: criatura('Goblin Batedor', '👺', 1, 2, 1, { tribe: 'goblin' }),
  ladrao: criatura('Goblin Ladrão', '💰', 2, 2, 1, { tribe: 'goblin', kw: ['Esquivo'] }),
  dinamite: criatura('Goblin da Dinamite', '🧨', 2, 1, 2, { tribe: 'goblin', text: 'Ao morrer: cause 2 de dano a um inimigo aleatório.', onDeath: g => g.damage(g.randomFoe(), 2) }),
  chefegoblin: criatura('Chefe Goblin', '👑', 4, 3, 4, { tribe: 'goblin', text: 'Ao entrar: seus outros goblins recebem +1/+1.',
    onEnter: g => g.mine().forEach(c => { if (c.uid !== g.self && g.def(c).tribe === 'goblin') g.buff(c.uid, 1, 1); }) }),
  faca: equipamento('Faca Enferrujada', '🔪', 1, '+2 de ataque.', { atk: 2, ai: 'equipar' }),
  esqueleto: criatura('Esqueleto', '💀', 1, 2, 1),
  arqueiro: criatura('Arqueiro Esqueleto', '🏹', 2, 2, 2, { text: 'Ao entrar: cause 1 de dano a uma criatura.', target: ['inimiga'], onEnter: g => g.damage(g.targets[0], 1) }),
  ossudo: criatura('Cavaleiro Ossudo', '☠️', 3, 5, 4, { tribute: 1 }),
  reerguer: magia('Reerguer', '🪦', 2, 'Invoque a última criatura sua que morreu, exceto fichas.', { ai: 'invocar', needsSpace: true, needsDead: true, play: g => g.revive() }),
  esporo: criatura('Esporo', '🍄', 1, 1, 2),
  cogumelao: criatura('Cogumelão', '🍄', 3, 2, 5),
  mofo: equipamento('Mofo', '🦠', 1, 'Maldição: a criatura recebe -2 de ataque.', { target: ['inimiga'], atk: -2, ai: 'maldicao' }),
  nuvem: campo('Nuvem de Esporos', '🌫️', 3, 'Por 2 turnos: no início do turno do dono, cause 1 de dano às criaturas do oponente.', { ai: 'campo', turns: 2, onStart: g => g.damageMany(g.theirs().map(c => c.uid), 1) }),
};
