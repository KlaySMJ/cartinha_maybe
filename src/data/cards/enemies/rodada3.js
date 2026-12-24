import { criatura, magia, equipamento, campo } from '../helpers.js';

export const rodada3 = {
  sapo: criatura('Sapo', '🐸', 1, 1, 2),
  corvo: criatura('Corvo', '🐦‍⬛', 2, 2, 1, { kw: ['Esquivo'] }),
  golemlama: criatura('Golem de Lama', '🗿', 4, 4, 5),
  raio: magia('Raio Verde', '⚡', 2, 'Cause 3 de dano a uma criatura.', { target: ['inimiga'], dmg: 3, ai: 'remover', play: g => g.damage(g.targets[0], 3) }),
  virousapo: equipamento('Virou Sapo', '🐸', 3, 'Maldição: o ataque da criatura passa a ser 1.', { target: ['inimiga'], setAtk: 1, ai: 'maldicao' }),
  cabra: criatura('Cabra', '🐐', 1, 1, 2),
  trollzinho: criatura('Trollzinho', '🧌', 2, 2, 3),
  trollpai: criatura('Troll Pai', '🧌', 5, 5, 6, { kw: ['Atropelar'] }),
  pedregulho: magia('Pedregulho', '🪨', 3, 'Cause 4 de dano a uma criatura.', { target: ['inimiga'], dmg: 4, ai: 'remover', play: g => g.damage(g.targets[0], 4) }),
  pedagio: campo('Pedágio', '🚧', 2, 'Por 2 turnos: a primeira carta do oponente em cada turno custa 1 a mais.', { ai: 'campo', turns: 2, toll: 1 }),
  rastreador: criatura('Rastreador', '🐕', 3, 3, 3),
  loboalfa: criatura('Lobo Alfa', '🐺', 4, 6, 5, { tribute: 1, kw: ['Atropelar'] }),
};
