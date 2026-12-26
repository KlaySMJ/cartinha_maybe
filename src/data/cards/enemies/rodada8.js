import { arma, campo, criatura, equipamento, magia } from '../helpers.js';

const barris = g => g.mine().filter(c => c.id === 'barril').length;

export const rodada8 = {
  // Lince
  vaso: criatura('Vaso Falante', '🏺', 1, 0, 3, { text: 'Ao morrer: compre 1 carta.', onDeath: g => g.draw(1), fine: 'Só queria uma tarde inteira. Inteira mesmo.' }),
  grama: magia('Cortar Grama', '🌿', 1, 'Sorteie: recupere 3 de vida, compre 1 carta ou cause 2 de dano a um inimigo aleatório.', { ai: 'sempre', fine: 'Tem dinheiro ali. Ninguém sabe quem perde.', play: g => g.oneOf([() => g.heal(3), () => g.draw(1), () => g.damage(g.randomFoe(), 2)])() }),
  fadinha: criatura('Fadinha Grudenta', '🧚', 2, 1, 1, { kw: ['Esquivo'], text: 'Ao entrar: a arma do seu herói recebe +1 de ataque.', onEnter: g => { if (g.side.weapon) g.improve({ atk: 1 }); }, fine: 'Ei! Ei! Ei! Ei! Escuta!' }),
  osso: magia('Bumerangue de Osso', '🦴', 2, 'Cause 1 de dano a 2 inimigos aleatórios. Compre 1 carta.', { ai: 'sempre', fine: 'Sempre volta. O cachorro também.', play: g => { for (const t of g.sampleFoes(2)) g.damage(t, 1); g.draw(1); } }),
  lince_jovem: criatura('Lince Jovem', '🐱', 2, 3, 2, { kw: ['Investida'], fine: 'Já quebra vaso. Ainda não alcança o baú.' }),
  escudo_madeira: equipamento('Escudo de Madeira', '🛡️', 2, 'Recebe +0/+3 e bloqueia o primeiro dano que sofrer.', { hp: 3, ai: 'equipar', fine: 'Não deixar perto da tocha.', onAttach: g => { g.me().block = true; } }),
  cavalo_emburrado: criatura('Cavalo Emburrado', '🐴', 3, 4, 2, { kw: ['Atropelar'], fine: 'Só anda com cenoura. E com vontade.' }),
  bau_grande: magia('Baú Grande', '🎁', 3, 'Compre 2 cartas.', { ai: 'comprar', fine: 'Ergueu a carta acima da cabeça. Tocou música.', play: g => g.draw(2) }),
  coruja_tagarela: criatura('Coruja Tagarela', '🦉', 3, 2, 3, { text: 'Ao entrar: coloque na mão uma cópia da última magia que você jogou.', onEnter: g => { if (g.side.lastSpell) g.give(g.side.lastSpell); }, fine: 'Quer ouvir tudo de novo? Sim. Ela marcou sim.' }),
  golpe_giratorio: magia('Golpe Giratório', '🌀', 4, 'Cause 2 de dano ao herói inimigo e a todas as criaturas dele.', { ai: 'varrer', dmg: 2, fine: 'Ele carrega girando. Depois fica tonto.', play: g => { g.damageMany(g.theirs().map(c => c.uid), 2); g.damage(g.foeHero, 2); } }),
  templo_agua: campo('Templo da Água', '🌊', 4, 'Por 3 turnos: criaturas do oponente com 2 de vida ou menos não atacam.', { ai: 'campo', turns: 3, drown: 2, fine: 'Sobe a água, desce a água, esquece a chave.' }),
  ferreiro: criatura('Ferreiro da Montanha', '⚒️', 5, 1, 4, { text: 'Ao entrar: seu herói equipa uma Espada da Montanha 5/2.', onEnter: g => g.equipWeapon('espada_montanha'), fine: 'Come pedra no almoço. Reclama do tempero.' }),
  guardiao_pedra: criatura('Guardião de Pedra', '🗿', 5, 5, 6, { text: 'Ao entrar: ganha Investida se o seu herói tiver uma arma.', onEnter: g => { if (g.side.weapon) g.me().kw.push('Investida'); }, fine: 'Dormiu mil anos. Acordou com alguém subindo nele.' }),
  espada_lendaria: arma('Espada Lendária', '🗡️', 6, 4, 3, { text: 'Com 20 de vida ou mais, cada golpe causa também 2 de dano ao herói inimigo.', onStrike: g => { if (g.side.hp >= 20) g.damage(g.foeHero, 2); }, fine: 'Esperava um herói. Veio um gato.' }),
  espada_madeira: arma('Espada de Madeira', '🗡️', 1, 3, 2, { token: true, fine: 'É perigoso ir só. Leve farpas.' }),
  espada_montanha: arma('Espada da Montanha', '⚔️', 5, 5, 2, { token: true, fine: 'Pesa mais que ele. Ele não comentou nada.' }),

  // Cobra no Barril
  // O barril da passiva (c.toca) é o único em que ela pode estar. Os outros sempre dão o alarme.
  barril: criatura('Barril Suspeito', '🛢️', 0, 0, 3, { token: true, text: 'Ao morrer: soa o alarme e entra um Guarda de Plantão 3/2. Se a Cobra se escondeu neste, metade das vezes ela é achada e sofre 4 de dano.', onDeath: g => {
    if (g.corpo?.toca && g.chance()) { g.show('found', { target: g.hero }); g.damage(g.hero, 4); } else { g.show('alarm', {}); g.summon('guarda_plantao'); }
  }, fine: 'Estava ali ontem? Deve ser impressão.' }),
  guarda_plantao: criatura('Guarda de Plantão', '❗', 0, 3, 2, { token: true, kw: ['Investida'], fine: 'Acordou com um ponto de exclamação na cabeça.' }),
  reforco: criatura('Reforço', '💂', 0, 2, 1, { token: true, fine: 'Chegou correndo. Volta ao posto em 99 segundos.' }),
  arbusto: criatura('Arbusto que Anda', '🌳', 1, 1, 2, { kw: ['Esquivo'], text: 'No início de cada turno seu: recebe +1 de ataque.', onTurnStart: g => g.buff(g.self, 1, 0), fine: 'Ontem estava do outro lado do muro.' }),
  guarda_distraido: criatura('Guarda Distraído', '💂', 2, 4, 4, { idleWith: 'barril', text: 'Não ataca enquanto houver um Barril Suspeito em campo.', fine: 'Quem está aí? Deve ter sido o vento.' }),
  dardo: magia('Dardo Sonífero', '💉', 2, 'Uma criatura inimiga dorme e não ataca no próximo turno.', { target: ['inimiga'], fine: 'Boa noite. São três da tarde.', play: g => g.sleep(g.targets[0]) }),
  barril_reserva: magia('Barril de Reserva', '🛢️', 2, 'Invoque um Barril Suspeito 0/3.', { ai: 'invocar', needsSpace: true, fine: 'Veio com furinhos para os olhos.', play: g => g.summon('barril') }),
  guarda_noite: criatura('Guarda da Noite', '🔦', 3, 3, 3, { text: 'Quando um Barril Suspeito seu morre, recebe +2 de ataque.', onAllyDeath: (g, c) => { if (c.id === 'barril') g.buff(g.self, 2, 0); }, fine: 'Ouviu um barulho. Agora é pessoal.' }),
  concha: magia('Concha que Fala', '🐚', 3, 'Compre 1 carta, mais 1 para cada Barril Suspeito seu em campo.', { ai: 'comprar', fine: 'Alô? Aqui é a Cobra. Aqui é o mar.', play: g => g.draw(1 + barris(g)) }),
  vibora: criatura('Víbora de Elite', '🐍', 3, 2, 2, { text: 'Ao entrar: neste turno, recebe +4 de ataque e Investida.', onEnter: g => g.temp(g.self, 4, 'Investida'), fine: 'Treinou para isto. Só para isto.' }),
  mina: magia('Mina no Chão', '💣', 3, 'A próxima criatura que o oponente puser em campo sofre 3 de dano.', { ai: 'sempre', fine: 'A placa de aviso ficou para depois.', play: g => g.layMine() }),
  costas: magia('Pelas Costas', '🗡️', 3, 'Cause 3 de dano a uma criatura inimiga, ou 5 se o seu herói estiver escondido.', { target: ['inimiga'], ai: 'remover', dmg: 3, fine: 'Pela frente também serve. Só rende menos.', play: g => g.damage(g.targets[0], g.hiding() ? 5 : 3) }),
  alarme: campo('Alarme!', '🚨', 3, 'Por 3 turnos: no início do seu turno, invoque um Reforço 2/1.', { ai: 'campo', turns: 3, onStart: g => g.summon('reforco'), fine: 'Alguém tropeçou. Ninguém assumiu.' }),
  soldado47: criatura('Soldado Número 47', '🪖', 4, 4, 4, { text: 'Ao morrer: invoque o Número 48 2/2.', onDeath: g => g.summon('soldado48'), fine: 'O 46 não quis comentar.' }),
  soldado48: criatura('Número 48', '🪖', 0, 2, 2, { token: true, fine: 'O capacete já veio furado.' }),
  torre_vigia: criatura('Torre de Vigia', '🗼', 4, 0, 6, { text: 'No fim do seu turno: cause 2 de dano à criatura inimiga com menos vida.', onTurnEnd: g => { const c = g.theirs().filter(x => x.hp > 0).sort((x, y) => x.hp - y.hp)[0]; if (c) g.damage(c.uid, 2); }, fine: 'Vê tudo. Menos o que está embaixo dela.' }),
  carroca_barris: criatura('Carroça de Barris', '🛒', 5, 2, 5, { text: 'Ao morrer: invoque 2 Barris Suspeitos.', onDeath: g => { g.summon('barril'); g.summon('barril'); }, fine: 'Um deles tossiu na subida.' }),
  engenhoca: criatura('Engenhoca de Duas Pernas', '🤖', 7, 7, 7, { kw: ['Atropelar'], text: 'Ao entrar: cause 4 de dano à criatura inimiga com mais ataque.', onEnter: g => { const c = g.theirs().sort((x, y) => g.atk(y) - g.atk(x))[0]; if (c) g.damage(c.uid, 4); }, fine: 'O inventor pediu quatro pernas. Cortaram a verba.' }),
};
