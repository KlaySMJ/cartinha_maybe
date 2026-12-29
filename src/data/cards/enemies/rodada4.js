import { criatura, magia, equipamento, campo } from '../helpers.js';

export const rodada4 = {
  // Mímico
  bau_ficha: criatura('Bauzinho', '🧰', 0, 1, 1, { token: true, fine: 'Ainda não sabe fingir. Morde mesmo assim.' }),
  baujr: criatura('Bauzito', '🧰', 1, 1, 3, { fine: 'Contém: dentes. Só dentes.' }),
  cadeira: criatura('Cadeira Mordedora', '🪑', 2, 2, 2, { fine: 'Ninguém senta duas vezes.' }),
  portafalsa: criatura('Porta Falsa', '🚪', 3, 1, 4, { text: 'Ao entrar: bloqueia o primeiro dano que sofrer.', onEnter: g => { g.mine().find(c => c.uid === g.self).block = true; }, fine: 'Leva a uma parede. A parede também é um mímico.' }),
  armario: criatura('Armário Faminto', '🗄️', 4, 3, 4, { text: 'Ao entrar: invoque um Bauzinho 1/1.', onEnter: g => g.summon('bau_ficha'), fine: 'Do outro lado havia neve, um leão e um lampião. Ele comeu os três.' }),
  slime_acido: criatura('Slime de Ácido', '🧪', 3, 1, 1, { text: 'Ao morrer: destrua uma criatura inimiga aleatória.', fine: 'Abraço grátis. A pele é por sua conta.', onDeath: g => { if (g.theirs().some(c => c.hp > 0 && !c.doomed)) g.destroy(g.randomFoeCreature()); } }),
  loot: equipamento('Loot de Herói', '🎒', 2, '+2 de ataque. Ao morrer: invoque uma Espada 3/2 com Investida.', { atk: 2, ai: 'equipar', fine: 'Caiu do último herói. Ele também caiu.', onDeath: g => g.summon('espada_ficha') }),
  espada_ficha: criatura('Espada', '🗡️', 0, 3, 2, { token: true, kw: ['Investida'], fine: 'Procura dono novo. O antigo foi digerido.' }),
  tapete: magia('Tapete Engolidor', '🧶', 2, 'Cause 3 de dano a uma criatura.', { fine: 'Voava, até descobrir a emboscada.', target: ['inimiga'], dmg: 3, ai: 'remover', play: g => g.damage(g.targets[0], 3) }),
  liquidacao: magia('Tesouro Suspeito', '🪙', 3, 'Invoque dois Bauzinhos 1/1.', { fine: 'Dois baús sozinhos no corredor. Que sorte!', ai: 'invocar', needsSpace: true, play: g => { g.summon('bau_ficha'); g.summon('bau_ficha'); } }),

  // Disco Voador
  homenzinho_ficha: criatura('Clone Verde', '👽', 0, 1, 1, { token: true, fine: 'Saiu do milharal já falando mal do planeta.' }),
  homenzinho: criatura('Homenzinho Verde', '👽', 2, 1, 1, { text: 'Ao entrar: invoque outro Homenzinho Verde.', onEnter: g => g.summon('homenzinho'), fine: 'Vem em paz. Trouxe um raio, por via das dúvidas.' }),
  vaca: criatura('Vaca Abduzida', '🐄', 2, 2, 3, { text: 'Ao morrer: invoque um Clone Verde 1/1.', onDeath: g => g.summon('homenzinho_ficha'), fine: 'Viu as estrelas de perto. Prefere capim.' }),
  sonda: criatura('Sonda Curiosa', '🛰️', 2, 2, 1, { kw: ['Esquivo'], fine: 'Só quer ver de perto. Bem de perto.' }),
  androide: criatura('Androide Educado', '🤖', 4, 5, 5, { text: 'Ao entrar: sua outra criatura mais fraca volta para a sua mão.',
    onEnter: g => { const c = g.mine().filter(x => x.uid !== g.self).sort((x, y) => !!x.token - !!y.token || g.atk(x) + x.hp - g.atk(y) - y.hp)[0]; if (c) g.bounce(c.uid); }, fine: 'Pede licença antes de desintegrar.' }),
  mascarado: criatura('Mascarado', '🏒', 6, 2, 2, { text: 'Ao entrar: recebe +2/+2 para cada criatura inimiga.', fine: 'Como ele veio parar aqui?', onEnter: g => { const n = 2 * g.theirs().length; if (n) g.buff(g.self, n, n); } }),
  laser: magia('Raio Laser', '🔫', 3, 'Cause 2 de dano a 2 inimigos aleatórios. Cada criatura que morrer dispara mais um raio de 2 de dano.', { ai: 'sempre', fine: 'Piu. Piu. Às vezes, mais um piu.', play: g => {
    for (let alvos = g.sampleFoes(2); alvos.length;) {
      for (const t of alvos) g.damage(t, 2);
      const mortos = g.theirs().filter(c => c.hp <= 0).length;
      g.settle(); alvos = Array.from({ length: mortos }, () => g.sampleFoes(1)[0]).filter(Boolean);
    }
  } }),
  trator: magia('Raio Trator', '🔦', 3, 'Uma criatura volta para a mão do dono.', { fine: 'Não ara a terra. Já perguntaram na fazenda.', target: ['inimiga'], dmg: 99, ai: 'remover', play: g => g.bounce(g.targets[0]) }),
  circulo: campo('Círculo no Milharal', '🌾', 2, 'Por 3 turnos: no início do turno do dono, invoque um Clone Verde 1/1.', { fine: 'Visto de cima, é um convite.', ai: 'campo', turns: 3, onStart: g => g.summon('homenzinho_ficha') }),

  // Vampiro de Praia
  morcego: criatura('Morcego de Sunga', '🦇', 2, 1, 1, { kw: ['Esquivo', 'Investida'], fine: 'Dorme pendurado no guarda-sol.' }),
  banhista: criatura('Banhista Pálido', '🩳', 2, 3, 2, { text: 'Ao entrar: gere na sua mão uma cópia de uma carta aleatória do seu baralho.', onEnter: g => g.copyFromDeck(), fine: 'Entrou no mar em 1743. A água ainda está fria.' }),
  salvavidas: criatura('Salva-Mortes', '🛟', 4, 2, 5, { text: 'Ao entrar: compre 2 cartas.', onEnter: g => g.draw(2), fine: 'Só resgata quem já se afogou.' }),
  conde: criatura('Conde do Quiosque', '🍹', 5, 5, 5, { text: 'Ao entrar: destrua sua outra criatura mais fraca para invocar mais um Conde do Quiosque.',
    onEnter: g => { const c = g.mine().filter(x => x.uid !== g.self && x.id !== 'conde').sort((x, y) => g.atk(x) + x.hp - g.atk(y) - y.hp)[0]; if (c) { g.destroy(c.uid); g.summon('conde'); } }, fine: 'O suco é de tomate. Não pergunte mais nada.' }),
  protetor: equipamento('Protetor Fator 5000', '🧴', 1, '+1/+2.', { fine: 'Reaplicar a cada século.', atk: 1, hp: 2, ai: 'equipar' }),
  mare: magia('Maré Vermelha', '🌊', 4, 'Cause 2 de dano a todos os inimigos. Restaure vida igual ao dano causado.', { fine: 'Bandeira vermelha. Mar também.', dmg: 2, ai: 'varrer', play: g => g.heal(g.damageMany(g.theirs().map(c => c.uid), 2) + g.damage(g.foeHero, 2)) }),
  hotel: campo('Hotel Barato', '🏨', 2, 'Por 3 turnos: as criaturas inimigas têm -1 de ataque.', { ai: 'campo', turns: 3, foeAtk: -1, fine: 'Café da manhã incluso. O de ontem.' }),
  resort: campo('Resort de Luxo', '🏝️', 4, 'Por 2 turnos: ao atacar, sua criatura morre, volta, ataca um inimigo aleatório e morre de novo.', { ai: 'campo', turns: 2, resort: true, fine: 'Pacote completo: morrer, voltar e morrer bronzeado.' }),
  coconut: equipamento('Coconut', '🥥', 1, '+1/+1. Ao morrer: passa para uma criatura aleatória da sua mão, que já entra com ele.', { atk: 1, hp: 1, ai: 'equipar', fine: 'Sempre cai na cabeça de alguém.', onDeath: g => g.passEquip() }),
};
