import { criatura, magia, equipamento, campo } from '../helpers.js';

export const rodada3 = {
  sapo: criatura('Sapo', '🐸', 1, 1, 2, { text: 'Ao morrer: coloque um Raio Verde na sua mão.', onDeath: g => g.give('raio') }),
  gato_preto: criatura('Gato Preto', '🐈‍⬛', 2, 2, 2, { text: 'Ao entrar: sua próxima magia custa 1 a menos e causa 1 de dano a menos.', fine: 'Cruzou a rua. A rua teve azar.', onEnter: g => { g.side.hex++; } }),
  corvo: criatura('Corvo', '🐦‍⬛', 2, 2, 1, { kw: ['Esquivo'] }),
  golemlama: criatura('Golem de Lama', '🗿', 4, 4, 5, { text: 'Ao entrar: coloque um Punhado de Lama na sua mão.', onEnter: g => g.give('lama') }),
  lama: magia('Punhado de Lama', '🟤', 3, 'Invoque um Golem de Lama 4/5.', { ai: 'invocar', needsSpace: true, fine: 'Só acrescente água e uma palavra escrita errado.', play: g => g.summon('golemlama') }), // vem do Golem de Lama
  maldicao_bruxa: magia('Maldição da Bruxa', '🧙‍♀️', 4, 'Transforme uma criatura inimiga em um Sapinho 1/1.', { target: ['inimiga'], dmg: 99, ai: 'remover', fine: 'Efeitos colaterais: coaxar e gostar de mosca.', play: g => g.transform(g.targets[0], 'sapo_ficha') }),
  pessoa_amada: magia('Trago a Pessoa Amada', '💘', 3, 'Uma criatura inimiga passa para o seu lado e pode atacar. Ela volta no fim do turno.', { target: ['inimiga'], dmg: 99, ai: 'remover', fine: 'Em três dias. Ou em um, com muita pressa.', play: g => g.lure(g.targets[0]) }),
  raio: magia('Raio Verde', '⚡', 2, 'Cause 3 de dano a uma criatura.', { target: ['inimiga'], dmg: 3, ai: 'remover', play: g => g.damage(g.targets[0], 3) }),
  virousapo: equipamento('Virou Sapo', '🐸', 3, 'Maldição: o ataque da criatura passa a ser 1.', { target: ['inimiga'], setAtk: 1, ai: 'maldicao' }),
  cabra: criatura('Cabra', '🐐', 1, 2, 1, { kw: ['Atropelar'] }),
  trollzinho: criatura('Trollzinho', '🧌', 2, 2, 3, { text: 'Ao entrar: compre 1 carta.', onEnter: g => g.draw(1) }),
  troll_demolidor: criatura('Troll Demolidor', '🧌', 2, 1, 4, { text: 'Ao entrar: coloque uma Pedrinha na sua mão.', fine: 'Derruba primeiro. Pede a planta depois.', onEnter: g => g.give('pedrinha') }),
  ciclope_confuso: criatura('Ciclope Confuso', '👁️', 4, 3, 3, { text: 'Ao entrar: cause 3 de dano a uma criatura.', target: ['inimiga'], fine: 'Mirou na placa. Diz que foi de propósito.', onEnter: g => { if (g.targets[0]) g.damage(g.targets[0], 3); } }),
  rebanho: magia('Rebanho', '🐐', 4, 'Invoque duas Cabras 2/1 com Atropelar.', { ai: 'invocar', needsSpace: true, fine: 'Abriram a porteira. Fecharam tarde.', play: g => { g.summon('cabra'); g.summon('cabra'); } }),
  trollpai: criatura('Troll Engenheiro', '🧌', 5, 4, 4, { kw: ['Atropelar'] }),
  // só entra na mão pelo Troll Demolidor
  pedrinha: magia('Pedrinha', '🪨', 0, 'Cause 1 de dano a uma criatura.', { target: ['inimiga'], dmg: 1, ai: 'remover', fine: 'Sobra de obra. Quem achou foi o seu sapato.', play: g => g.damage(g.targets[0], 1) }),
  pedregulho: magia('Pedregulho', '🪨', 3, 'Cause 3 de dano a uma criatura.', { target: ['inimiga'], dmg: 3, ai: 'remover', play: g => { const c = g.theirs().find(x => x.uid === g.targets[0]); g.damage(g.targets[0], 3); if (c?.hp <= 0) g.cardKill('pedregulho'); } }),
  pedagio: campo('Pedágio', '🚧', 2, 'Por 2 turnos: a primeira carta do oponente em cada turno custa 1 a mais.', { ai: 'campo', turns: 2, toll: 1 }),
  rastreador: criatura('Rastreador', '🐕', 3, 3, 3),
  // O Filhote e a Loba da luta do Alfa. O Filhote comum fica com o Lobo Solitário.
  filhote_alfa: criatura('Filhote', '🐶', 1, 2, 1, { kw: ['Esquivo'], text: 'Ao entrar: cause 1 de dano a uma criatura.', target: ['inimiga'], fine: 'Pede mesada para pagar a academia.', onEnter: g => { if (g.targets[0]) g.damage(g.targets[0], 1); } }),
  loba_alfa: criatura('Loba Alfa', '🐺', 3, 4, 2, { text: 'Ao morrer: invoque um Filhote 2/1 com Esquivo.', fine: 'Quem manda na matilha é ela. Ele só fala mais alto.', onDeath: g => g.summon('filhote_alfa') }),
  pretreino: campo('Pré-Treino', '🥤', 3, 'Por 3 turnos: suas criaturas têm +2 de ataque.', { ai: 'campo', turns: 3, atkBonus: () => 2, fine: 'Um copo dá energia. Dois mostram o futuro.' }),
  loboalfa: criatura('Lobo Alfa', '🐺', 4, 6, 5, { tribute: 1, kw: ['Atropelar'] }),
};
