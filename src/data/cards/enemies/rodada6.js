import { criatura, magia, equipamento, campo } from '../helpers.js';

const todas = (g, n) => g.damageMany(g.theirs().map(c => c.uid), n);

export const rodada6 = {
  // Medusa de Ressaca
  cobrinha: criatura('Cobrinha Enjoada', '🐍', 1, 3, 1, { fine: 'Caiu do cabelo. Não quer voltar.' }),
  convidado: criatura('Convidado de Pedra', '🗿', 2, 1, 4, { text: 'Cada criatura que atacar esta vira pedra.', onAttacked: (g, who) => g.petrify(who), fine: 'Foi o último a sair da festa. Ainda não saiu.' }),
  satiro: criatura('Sátiro da Saideira', '🍷', 3, 4, 3, { fine: 'Esta é a última. Como as outras nove.' }),
  gorgona: criatura('Irmã Górgona', '👩', 4, 4, 5, { fine: 'Veio reclamar do barulho. Trouxe o próprio copo.' }),
  ciclope: criatura('Ciclope Porteiro', '👁️', 5, 6, 6, { fine: 'Confere seu nome na lista com o olho que tem.' }),
  olhar: magia('Olhar Atravessado', '👀', 3, 'Cause 2 de dano a um inimigo aleatório e transforme-o em pedra.', { fine: 'Você falou alto. Ela virou a cabeça bem devagar.', ai: 'sempre', play: g => { const [t] = g.sampleFoes(1); g.damage(t, 2); g.petrify(t); } }),
  minotauro_baladeiro: criatura('Minotauro Baladeiro', '🐂', 5, 5, 5, { text: 'Ao entrar: destrua todas as criaturas inimigas que atacaram no turno anterior.', fine: 'Lembra de todo mundo que pisou no casco dele.', onEnter: g => g.destroyMany(g.theirs().filter(c => c.attacked).map(c => c.uid)) }),
  perseus: criatura('Perseus???', '🛡️', 4, 3, 3, { text: 'Ao entrar: cause 2 de dano a 3 inimigos aleatórios.', fine: 'Até tu?', onEnter: g => { for (const t of g.sampleFoes(3)) g.damage(t, 2); } }),
  atena: criatura('Atena', '🦉', 0, 2, 2, { token: true, fine: 'Deusa da sabedoria. Foi embora antes do karaokê.' }),
  saida_francesa: magia('Saída à Francesa', '🚪', 3, 'Invoque uma Atena 2/2 e transforme um inimigo aleatório em pedra.', { ai: 'sempre', fine: 'Foi ao banheiro. Já está em outro reino.', play: g => { g.summon('atena'); g.petrify(g.sampleFoes(1)[0]); } }),
  dor: equipamento('Dor de Cabeça', '🤕', 2, 'Maldição: -2 de ataque.', { fine: 'Contagiosa, segundo quem não foi à festa.', target: ['inimiga'], atk: -2, ai: 'maldicao' }),
  jarra: magia('Jarra d’Água', '🫗', 2, 'Compre 2 cartas.', { fine: 'Era para ter vindo antes do vinho.', ai: 'comprar', play: g => g.draw(2) }),

  // Flautista Desafinado
  rato_fa: criatura('Rato Fã', '🐀', 0, 1, 1, { token: true, fine: 'O único público que ficou até o fim.' }),
  rato_coral: criatura('Rato de Coral', '🐀', 2, 2, 1, { text: 'Ao entrar: invoque dois Ratinhos do Coro 0/1.', onEnter: g => { g.summon('ratinho'); g.summon('ratinho'); }, fine: 'Segunda voz. Primeira dor de ouvido.' }),
  aldeao: criatura('Aldeão de Tampão', '🧑‍🌾', 2, 1, 4, { text: 'Ao morrer: uma criatura inimiga aleatória passa para o seu lado até o fim do seu turno.', onDeath: g => { const c = g.randomFoeCreature(); if (c) g.lure(c); }, fine: 'Paga para ele tocar. Longe.' }),
  alaude: criatura('Tartaruga no Alaúde', '🐢', 3, 4, 5, { text: 'Ao morrer: invoque uma Tartaruguinha Intrusa 2/2 para o oponente.', fine: 'Não foi convidado, mas veio mesmo assim.', onDeath: g => g.foeSummon('tartaruguinha') }),
  tartaruguinha: criatura('Tartaruguinha Intrusa', '🐢', 0, 2, 2, { token: true, fine: 'Entrou pelos fundos. Levou dois dias.' }),
  ratinho: criatura('Ratinho do Coro', '🐁', 0, 0, 1, { token: true, text: 'Ao morrer: cause 1 de dano a um inimigo aleatório.', fine: 'Só mexe a boca. Quem canta é o de trás.', onDeath: g => g.damage(g.randomFoe(), 1) }),
  bobo: criatura('Bobo da Corte', '🃏', 5, 4, 4, { kw: ['Investida'], text: 'Ao entrar: neste turno, tem +10 de ataque e não pode atacar heróis.', onEnter: g => { g.temp(g.self, 10); g.mine().find(c => c.uid === g.self).noHero = true; }, fine: 'Ri de tudo, menos do solo.' }),
  carroca: criatura('Carroça da Turnê', '🛒', 5, 4, 6, { text: 'Ao morrer: invoque dois Vendedores de Ingressos.', onDeath: g => { g.summon('vendedor'); g.summon('vendedor'); }, fine: 'Doze cidades. Expulso de catorze.' }),
  solo: magia('Solo Interminável', '🎼', 3, 'Cause 2 de dano a todas as criaturas inimigas. Compre 1 carta.', { fine: 'Já dura três luas. Ele acaba de achar o tom.', ai: 'varrer', dmg: 2, play: g => { todas(g, 2); g.draw(1); } }),
  turne_mundial: magia('Turnê Mundial', '🌍', 3, 'Daqui a 3 turnos seus, invoque uma Carroça da Turnê.', { ai: 'sempre', fine: 'Três reinos, um público. É o mesmo rato.', play: g => g.schedule('carroca', 3) }),
  rato_nao_para: magia('É Rato que Não Para', '🐀', 3, 'Embaralhe 3 cópias de Rato de Coral no seu baralho. Compre 1 carta.', { ai: 'sempre', fine: 'Você fecha a porta. Eles têm ensaio.', play: g => { g.shuffleIn('rato_coral', 3); g.draw(1); } }),
  nota_desafinada: magia('Nota Desafinada', '🎵', 2, 'Uma carta aleatória da mão do oponente volta para o baralho dele.', { ai: 'sempre', needsFoeHand: true, fine: 'Até a sua carta tapou os ouvidos.', play: g => g.foeHandToDeck() }),
  nota_errada: magia('Fora do Tom', '🎶', 2, 'Uma criatura inimiga volta para o baralho do dono. O oponente compra 1 carta.', { target: ['inimiga'], dmg: 99, ai: 'remover', fine: 'Era um dó. Deu dó.', play: g => { g.toDeck(g.targets[0]); g.foeDraw(1); } }),
  bis_ninguem: campo('Bis que Ninguém Pediu', '🎺', 2, 'Por 2 turnos: as criaturas do dono têm +1 de ataque.', { fine: 'A plateia pediu para parar. Ele ouviu "de novo".', ai: 'campo', turns: 2, atkBonus: () => 1 }),
  vendedor: criatura('Vendedor de Ingressos', '🎟️', 2, 1, 3, { text: 'Ao entrar: compre 1 carta.', fine: 'Lotação esgotada. De gente, não de ingresso.', onEnter: g => g.draw(1) }),

  // Cavaleiro sem Cabeça
  morcego_abobora: criatura('Morcego de Abóbora', '🦇', 1, 2, 1, { text: 'Ao morrer: aumente seu estresse em 1.', onDeath: g => g.stress(1), fine: 'Metade fruta, metade susto.' }),
  escudeiro_assombrado: criatura('Escudeiro Assombrado', '🕯️', 2, 2, 1, { text: 'Ao morrer: compre 1 carta.', onDeath: g => g.draw(1), fine: 'Procura a cabeça do patrão. Já trouxe quatro erradas.' }),
  cavalo_trevas: criatura('Cavalo das Trevas', '🐎', 3, 4, 1, { kw: ['Investida'], fine: 'É ele quem sabe o caminho.' }),
  carruagem: criatura('Carruagem Fantasma', '🛞', 5, 5, 5, { kw: ['Atropelar'], text: 'Ao morrer: invoque um Cavalinho das Sombras 2/1 com Investida.', onDeath: g => g.summon('cavalinho'), fine: 'Passa à meia-noite. Não para no ponto.' }),
  abobora: criatura('Abóbora Explosiva', '🎃', 2, 1, 1, { text: 'Ao morrer: cause 2 de dano a um inimigo aleatório.', fine: 'O sorriso é de quem sabe.', onDeath: g => g.damage(g.randomFoe(), 2) }),
  cavalinho: criatura('Cavalinho das Sombras', '🐴', 0, 2, 1, { token: true, kw: ['Investida'], fine: 'Ainda usa rodinhas.' }),
  aldeao_furioso: criatura('Aldeão Furioso', '🔥', 0, 2, 4, { token: true, fine: 'Trouxe a forquilha. Esqueceu o motivo.' }),
  tochas: magia('Tochas e Forquilhas', '🔥', 4, 'Invoque um Aldeão Furioso 2/4. Cause 1 de dano a todos os inimigos. Reduza seu estresse em 1.', { ai: 'sempre', fine: 'Reunião de bairro, versão completa.', play: g => { g.summon('aldeao_furioso'); todas(g, 1); g.damage(g.foeHero, 1); g.stress(-1); } }),
  de_novo_nao: magia('De Novo Não', '🤦', 3, 'Compre 2 cartas. Aumente seu estresse em 1.', { ai: 'comprar', fine: 'É a terceira cabeça só esta semana.', play: g => { g.draw(2); g.stress(1); } }),
  pe_de_pano: magia('Pé de Pano', '🐎', 7, 'Invoque três Cavalos das Trevas 4/1 com Investida.', { ai: 'invocar', needsSpace: true, fine: 'Costurado à mão. A mão era de outro.', play: g => { for (let i = 0; i < 3; i++) g.summon('cavalo_trevas'); } }),
  machado: magia('Machado Voador', '🪓', 3, 'Cause 3 de dano a uma criatura. Se ela morrer, esta carta volta para a sua mão no fim do turno.', { fine: 'Ele mira pelo barulho.', target: ['inimiga'], dmg: 3, ai: 'remover', play: g => { const c = g.theirs().find(x => x.uid === g.targets[0]); g.damage(g.targets[0], 3); if (c?.hp <= 0) g.side.returning.push(g.card); } }),
  cabeca: equipamento('Cabeça Emprestada', '💀', 1, '+2/+1.', { fine: 'Um número menor. Serve por hoje.', atk: 2, hp: 1, ai: 'equipar' }),
  cartaz: campo('Cartaz de Procura-se', '📜', 2, 'Por 3 turnos: na primeira vez em cada turno que uma criatura sua morre, compre 1 carta.', { fine: 'Cabeça perdida. Responde pelo próprio nome.', ai: 'campo', turns: 3, onAllyDeath: g => { if (!g.side.turn.cartaz) { g.side.turn.cartaz = true; g.draw(1); } } }),
};
