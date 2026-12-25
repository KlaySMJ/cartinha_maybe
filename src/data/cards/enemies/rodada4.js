import { criatura, magia, equipamento, campo } from '../helpers.js';

export const rodada4 = {
  // Mímico
  bau_ficha: criatura('Bauzinho', '🧰', 0, 1, 1, { token: true, fine: 'Ainda não sabe fingir. Morde mesmo assim.' }),
  baujr: criatura('Baú Júnior', '🧰', 1, 1, 2, { fine: 'Contém: dentes. Só dentes.' }),
  cadeira: criatura('Cadeira Mordedora', '🪑', 2, 2, 2, { fine: 'Ninguém senta duas vezes.' }),
  portafalsa: criatura('Porta Falsa', '🚪', 3, 1, 4, { fine: 'Leva a uma parede. A parede também é um mímico.' }),
  armario: criatura('Armário Faminto', '🗄️', 4, 3, 4, { fine: 'Do outro lado havia neve, um leão e um lampião. Ele comeu os três.' }),
  tapete: magia('Tapete Engolidor', '🧶', 2, 'Cause 3 de dano a uma criatura.', { fine: 'Voava, até descobrir a emboscada.', target: ['inimiga'], dmg: 3, ai: 'remover', play: g => g.damage(g.targets[0], 3) }),
  liquidacao: magia('Tesouro Suspeito', '🪙', 3, 'Invoque dois Bauzinhos 1/1.', { fine: 'Dois baús sozinhos no corredor. Que sorte!', ai: 'invocar', needsSpace: true, play: g => { g.summon('bau_ficha'); g.summon('bau_ficha'); } }),

  // Disco Voador
  homenzinho_ficha: criatura('Clone Verde', '👽', 0, 1, 1, { token: true, fine: 'Saiu do milharal já falando mal do planeta.' }),
  homenzinho: criatura('Homenzinho Verde', '👽', 1, 2, 1, { fine: 'Vem em paz. Trouxe um raio, por via das dúvidas.' }),
  vaca: criatura('Vaca Abduzida', '🐄', 2, 2, 3, { fine: 'Viu as estrelas de perto. Prefere capim.' }),
  sonda: criatura('Sonda Curiosa', '🛰️', 2, 2, 1, { kw: ['Esquivo'], fine: 'Só quer ver de perto. Bem de perto.' }),
  androide: criatura('Androide Educado', '🤖', 4, 4, 4, { fine: 'Pede licença antes de desintegrar.' }),
  trator: magia('Raio Trator', '🔦', 3, 'Devolva uma criatura à mão do dono.', { fine: 'Não ara a terra. Já perguntaram na fazenda.', target: ['inimiga'], dmg: 99, ai: 'remover', play: g => g.bounce(g.targets[0]) }),
  circulo: campo('Círculo no Milharal', '🌾', 2, 'Por 3 turnos: no início do turno do dono, invoque um Clone Verde 1/1.', { fine: 'Visto de cima, é um convite.', ai: 'campo', turns: 3, onStart: g => g.summon('homenzinho_ficha') }),

  // Vampiro de Praia
  morcego: criatura('Morcego de Sunga', '🦇', 1, 1, 1, { kw: ['Esquivo'], fine: 'Dorme pendurado no guarda-sol.' }),
  banhista: criatura('Banhista Pálido', '🩳', 2, 3, 2, { fine: 'Entrou no mar em 1743. A água ainda está fria.' }),
  salvavidas: criatura('Salva-Mortes', '🛟', 3, 3, 4, { fine: 'Só resgata quem já se afogou.' }),
  conde: criatura('Conde do Quiosque', '🍹', 5, 5, 5, { fine: 'O suco é de tomate. Não pergunte mais nada.' }),
  protetor: equipamento('Protetor Fator 5000', '🧴', 1, '+1/+2.', { fine: 'Reaplicar a cada século.', atk: 1, hp: 2, ai: 'equipar' }),
  mare: magia('Maré Vermelha', '🌊', 3, 'Cause 4 de dano a uma criatura.', { fine: 'Bandeira vermelha. Mar também.', target: ['inimiga'], dmg: 4, ai: 'remover', play: g => g.damage(g.targets[0], 4) }),
};
