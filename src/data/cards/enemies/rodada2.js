import { criatura, magia, equipamento, campo } from '../helpers.js';

export const rodada2 = {
  batedor: criatura('Goblin Batedor', '👺', 1, 2, 1, { tribe: 'goblin', text: 'Ao entrar: invoque uma Caixa 0/1.', onEnter: g => g.summon('caixa') }),
  goblin_ko: criatura('Goblin K.O.', '🥊', 2, 2, 1, { tribe: 'goblin', text: 'Quando outro goblin seu morre, invoque um Goblin 1/1 com Investida.', fine: 'Pq K.O. nunca tá em campo?', onAllyDeath: (g, c) => { if (g.def(c).tribe === 'goblin') g.summon('goblin_ficha'); } }),
  ladrao: criatura('Goblin Ladrão', '💰', 2, 2, 1, { tribe: 'goblin', kw: ['Esquivo'] }),
  dinamite: criatura('Goblin da Dinamite', '🧨', 2, 1, 2, { tribe: 'goblin', text: 'Ao morrer: cause 2 de dano a um inimigo aleatório.', onDeath: g => g.damage(g.randomFoe(), 2) }),
  chefegoblin: criatura('Chefe Goblin', '👑', 4, 3, 4, { tribe: 'goblin', text: 'Ao entrar: seus outros goblins recebem +1/+1.',
    onEnter: g => g.mine().forEach(c => { if (c.uid !== g.self && g.def(c).tribe === 'goblin') g.buff(c.uid, 1, 1); }) }),
  faca: equipamento('Faca Enferrujada', '🔪', 1, '+2 de ataque.', { atk: 2, ai: 'equipar' }),
  esqueleto: criatura('Esqueleto', '💀', 1, 1, 3),
  arqueiro: criatura('Arqueiro Esqueleto', '🏹', 2, 2, 2, { text: 'Ao entrar: cause 1 de dano a uma criatura.', target: ['inimiga'], onEnter: g => g.damage(g.targets[0], 1) }),
  ossudo: criatura('Cavaleiro Ossudo', '☠️', 3, 4, 3, { tribute: 1 }),
  carregadores: criatura('Carregadores de Caixão', '⚰️', 3, 2, 3, { text: 'Ao morrer: invoque um esqueleto aleatório.', fine: 'Eles dançam. Você paga o velório.', onDeath: g => g.summonRandom(['esqueleto', 'arqueiro', 'ossudo']) }),
  mexer_esqueleto: campo('Mexer o Esqueleto', '🪩', 2, 'Por 4 turnos: no fim do seu turno, invoque um esqueleto aleatório.', { ai: 'campo', turns: 4, fine: 'O corpo foi. O ritmo ficou.', onEnd: g => g.summonRandom(['esqueleto', 'arqueiro', 'ossudo']) }),
  reerguer: magia('Reerguer', '🪦', 2, 'Invoque a última criatura sua que morreu, exceto fichas.', { ai: 'invocar', needsSpace: true, needsDead: true, play: g => g.revive() }),
  esporo: criatura('Esporo', '🍄', 1, 1, 3, { tribe: 'cogumelo' }),
  cogumelo_caverna: criatura('Cogumelo da Caverna', '🍄', 2, 1, 1, { tribe: 'cogumelo', text: 'A criatura que matar esta em combate é equipada com um Mofo.', fine: 'Não coma. Não encoste. Não respire perto.', revenge: 'mofo' }),
  cogumelao: criatura('Cogumelão', '🍄', 3, 2, 5, { tribe: 'cogumelo' }),
  cogumelo_prado: criatura('Cogumelo do Prado', '🍄', 3, 2, 3, { tribe: 'cogumelo', text: 'Ao entrar: invoque uma cópia de um cogumelo aleatório seu que morreu nesta luta.', fine: 'Brota onde outro caiu. Não pergunte o adubo.', onEnter: g => g.summonFallen('cogumelo') }),
  mofo: equipamento('Mofo', '🦠', 1, 'Maldição: a criatura recebe -2 de ataque.', { target: ['inimiga'], atk: -2, ai: 'maldicao' }),
  nuvem: campo('Nuvem de Esporos', '🌫️', 3, 'Por 2 turnos: no início do turno do dono, cause 1 de dano às criaturas do oponente.', { ai: 'campo', turns: 2, onStart: g => g.damageMany(g.theirs().map(c => c.uid), 1) }),
};
