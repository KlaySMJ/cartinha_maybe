import { campo, criatura, equipamento, magia } from './helpers.js';

export const neutras = {
  aposentado: criatura('Aventureiro Aposentado', '🧓', 3, 3, 4, { arch: 'neutra', text: 'Na primeira vez que sofrer dano, compre 1 carta.', onHurt: g => g.draw(1) }),
  mochileira: criatura('Mochileira', '🧭', 2, 1, 3, { arch: 'neutra', text: 'Ao entrar: compre 1 carta.', onEnter: g => g.draw(1) }),
  pocao: magia('Poção Genérica', '🧪', 1, 'Restaure 5 de vida ao seu herói ou a uma criatura aliada.', { arch: 'neutra', target: ['aliado'], play: g => g.heal(5, g.targets[0]) }),
  gemeo: magia('Irmão Gêmeo do Mal', '🧔', 1, 'Invoque uma cópia 2/2 de uma criatura sua, com as mesmas habilidades.', { arch: 'neutra', target: ['aliada'], needsSpace: true, fine: 'Idêntico em tudo. Menos no cavanhaque.', play: g => { const c = g.mine().find(x => x.uid === g.targets[0]); if (c) g.copy(c, 2); } }),
  estatua_viva: criatura('Estátua Viva', '🗽', 3, 3, 3, { arch: 'neutra', fine: 'Está parada desde terça. Só se mexe se cair moeda.', text: 'Ao entrar: bloqueia o primeiro dano que sofrer.', onEnter: g => { g.mine().find(c => c.uid === g.self).block = true; } }),
  bardo: criatura('Bardo de Uma Música Só', '🪕', 3, 2, 3, { arch: 'neutra', fine: 'Toca Raul? Toca. É a única que ele sabe.', text: 'Ao entrar: suas outras criaturas recebem +1 de ataque neste turno.', onEnter: g => { for (const c of g.mine()) if (c.uid !== g.self) g.temp(c.uid, 1); } }),
  isekai: criatura('Herói Atropelado', '🚚', 4, 3, 3, { arch: 'neutra', fine: 'Veio parar aqui por causa de um caminhão. Melhor dia da vida dele.', text: 'Ao entrar: recebe +1/+1 para cada criatura inimiga.', onEnter: g => { const n = g.theirs().length; if (n) g.buff(g.self, n, n); } }),
  taverneira: criatura('Taverneira de Vassoura', '🧹', 4, 3, 3, { arch: 'neutra', fine: 'A cozinha fechou. O dragão também tem que ir.', text: 'Ao entrar: a criatura inimiga com mais ataque volta para a mão do dono.', onEnter: g => { const c = g.theirs().sort((x, y) => g.atk(y) - g.atk(x))[0]; if (c) g.bounce(c.uid); } }),
  capa: equipamento('Capa Esvoaçante', '🧣', 1, '+1/+2.', { arch: 'neutra', atk: 1, hp: 2, fine: 'Sem vento, ela balança do mesmo jeito.' }),
  fogueira: campo('Fogueira de Descanso', '🔥', 2, 'Por 3 turnos: no início do seu turno, restaure 2 de vida.', { arch: 'neutra', turns: 3, fine: 'Sente um pouco. Os monstros também voltam descansados.', onStart: g => g.heal(2) }),
};
