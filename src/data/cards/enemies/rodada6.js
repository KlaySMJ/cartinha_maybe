import { criatura, magia, equipamento, campo } from '../helpers.js';

const todas = (g, n) => g.damageMany(g.theirs().map(c => c.uid), n);

export const rodada6 = {
  // Medusa de Ressaca
  cobrinha: criatura('Cobrinha Enjoada', '🐍', 1, 2, 1, { fine: 'Caiu do cabelo. Não quer voltar.' }),
  convidado: criatura('Convidado de Pedra', '🗿', 2, 2, 4, { fine: 'Foi o último a sair da festa. Ainda não saiu.' }),
  satiro: criatura('Sátiro da Saideira', '🍷', 3, 4, 3, { fine: 'Esta é a última. Como as outras nove.' }),
  gorgona: criatura('Irmã Górgona', '👩', 4, 4, 5, { fine: 'Veio reclamar do barulho. Trouxe o próprio copo.' }),
  ciclope: criatura('Ciclope Porteiro', '👁️', 5, 6, 6, { fine: 'Confere seu nome na lista com o olho que tem.' }),
  olhar: magia('Olhar Atravessado', '👀', 3, 'Cause 4 de dano a uma criatura.', { fine: 'Você falou alto. Ela virou a cabeça bem devagar.', target: ['inimiga'], dmg: 4, ai: 'remover', play: g => g.damage(g.targets[0], 4) }),
  dor: equipamento('Dor de Cabeça', '🤕', 2, 'Maldição: -2 de ataque.', { fine: 'Contagiosa, segundo quem não foi à festa.', target: ['inimiga'], atk: -2, ai: 'maldicao' }),
  jarra: magia('Jarra d’Água', '🫗', 2, 'Compre 2 cartas.', { fine: 'Era para ter vindo antes do vinho.', ai: 'comprar', play: g => g.draw(2) }),

  // Flautista Desafinado
  rato_fa: criatura('Rato Fã', '🐀', 0, 1, 1, { token: true, fine: 'O único público que ficou até o fim.' }),
  rato_coral: criatura('Rato de Coral', '🐀', 1, 2, 1, { fine: 'Segunda voz. Primeira dor de ouvido.' }),
  aldeao: criatura('Aldeão de Tampão', '🧑‍🌾', 2, 1, 4, { fine: 'Paga para ele tocar. Longe.' }),
  alaude: criatura('Alaúde Rabugento', '🪕', 3, 3, 3, { fine: 'Está afinado. O problema é a companhia.' }),
  bobo: criatura('Bobo da Corte', '🃏', 4, 4, 4, { kw: ['Investida'], fine: 'Ri de tudo, menos do solo.' }),
  carroca: criatura('Carroça da Turnê', '🛒', 5, 4, 6, { fine: 'Doze cidades. Expulso de catorze.' }),
  solo: magia('Solo Interminável', '🎼', 3, 'Cause 2 de dano a todas as criaturas inimigas.', { fine: 'Já dura três luas. Ele acaba de achar o tom.', ai: 'varrer', dmg: 2, play: g => todas(g, 2) }),
  bis_ninguem: campo('Bis que Ninguém Pediu', '🎺', 2, 'Por 2 turnos: as criaturas do dono têm +1 de ataque.', { fine: 'A plateia pediu para parar. Ele ouviu "de novo".', ai: 'campo', turns: 2, atkBonus: () => 1 }),
  vendedor: criatura('Vendedor de Ingressos', '🎟️', 2, 1, 3, { text: 'Ao entrar: compre 1 carta.', fine: 'Lotação esgotada. De gente, não de ingresso.', onEnter: g => g.draw(1) }),

  // Cavaleiro sem Cabeça
  morcego_abobora: criatura('Morcego de Abóbora', '🦇', 1, 2, 1, { fine: 'Metade fruta, metade susto.' }),
  escudeiro_assombrado: criatura('Escudeiro Assombrado', '🕯️', 2, 2, 2, { fine: 'Procura a cabeça do patrão. Já trouxe quatro erradas.' }),
  cavalo_trevas: criatura('Cavalo das Trevas', '🐎', 3, 3, 2, { kw: ['Investida'], fine: 'É ele quem sabe o caminho.' }),
  carruagem: criatura('Carruagem Fantasma', '🛞', 5, 5, 5, { kw: ['Atropelar'], fine: 'Passa à meia-noite. Não para no ponto.' }),
  abobora: criatura('Abóbora Explosiva', '🎃', 2, 1, 1, { text: 'Ao morrer: cause 2 de dano a um inimigo aleatório.', fine: 'O sorriso é de quem sabe.', onDeath: g => g.damage(g.randomFoe(), 2) }),
  machado: magia('Machado Voador', '🪓', 3, 'Cause 4 de dano a uma criatura.', { fine: 'Ele mira pelo barulho.', target: ['inimiga'], dmg: 4, ai: 'remover', play: g => g.damage(g.targets[0], 4) }),
  cabeca: equipamento('Cabeça Emprestada', '💀', 1, '+2/+1.', { fine: 'Um número menor. Serve por hoje.', atk: 2, hp: 1, ai: 'equipar' }),
  cartaz: campo('Cartaz de Procura-se', '📜', 2, 'Por 3 turnos: na primeira vez em cada turno que uma criatura sua morre, compre 1 carta.', { fine: 'Cabeça perdida. Responde pelo próprio nome.', ai: 'campo', turns: 3, onAllyDeath: g => { if (!g.side.turn.cartaz) { g.side.turn.cartaz = true; g.draw(1); } } }),
};
