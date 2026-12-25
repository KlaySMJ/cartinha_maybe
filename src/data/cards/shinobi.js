import { arma, campo, criatura, magia } from './helpers.js';

// offer:       efeito de Oferenda, ativado quando a criatura é sacrificada ou tributada
// weaponBonus: ataque que a arma ganha enquanto a criatura está em campo
export const shinobi = {
  // Fichas
  kunai: arma('Kunai', '🗡️', 0, 1, 1, { token: true, fine: 'Sempre tem uma. Ninguém sabe de onde sai.' }),
  clone_ficha: criatura('Clone de Amostra', '👥', 0, 1, 1, { token: true, text: 'Oferenda: sua arma recebe +1 de ataque.', fine: 'Válido enquanto durarem os estoques.', offer: { text: '+1 de ataque', use: g => g.improve({ atk: 1 }) } }),

  // Deck inicial
  aprendiz: criatura('Aprendiz do Clã', '🥋', 1, 2, 2, { arch: 'golpe', text: 'Oferenda: sua arma recebe +2 de ataque.', fine: 'Mensalidade do clã em atraso. Aceita pagar com serviço.', offer: { text: '+2 de ataque', use: g => g.improve({ atk: 2 }) } }),
  ferreira: criatura('Ferreira Aposentada', '👵', 2, 2, 3, { arch: 'forja', weaponBonus: 1, text: 'Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e +1 de durabilidade.', fine: 'Aposentou-se três vezes. Voltou nas três.', offer: { text: '+1 de ataque e +1 de durabilidade', use: g => g.improve({ atk: 1, dur: 1 }) } }),
  clone_malfeito: criatura('Clone Malfeito', '🫥', 2, 3, 2, { arch: 'sombras', text: 'Ao entrar: ganhe 1 Fumaça. Oferenda: sua arma recebe +2 de ataque.', fine: 'Era para ser idêntico. A técnica veio sem manual.', onEnter: g => g.smoke(1), offer: { text: '+2 de ataque', use: g => g.improve({ atk: 2 }) } }),
  sapo_burocrata: criatura('Sapo Burocrata', '🐸', 3, 3, 4, { arch: 'forja', weaponBonus: 1, text: 'Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e Atropelar.', fine: 'Invocação sujeita a análise em até 5 dias úteis.', offer: { text: '+1 de ataque e Atropelar', use: g => g.improve({ atk: 1, kw: 'Atropelar' }) } }),
  espada_usada: arma('Espada de Segunda Mão', '⚔️', 2, 3, 3, { arch: 'forja', fine: 'Único dono. Ele não vai reclamar.' }),
  katana: arma('Katana da Família', '🗡️', 3, 4, 3, { arch: 'forja', fine: 'Passada de pai para filho, com 12 parcelas em aberto.' }),
  bomba_fumaca: magia('Bomba de Fumaça', '💣', 1, 'Ganhe 1 Fumaça. Sua arma recebe +1 de ataque.', { arch: 'sombras', fine: 'Não usar perto do detector de incêndio.', play: g => { g.smoke(1); g.improve({ atk: 1 }); } }),
  shuriken: magia('Shuriken', '✴️', 1, 'Cause 3 de dano a uma criatura.', { target: ['criatura'], fine: 'Não é um pião. Já perguntaram.', play: g => g.damage(g.targets[0], 3) }),

  // Golpe Único
  discipulo: criatura('Discípulo Empolgado', '🔥', 2, 2, 2, { arch: 'golpe', text: 'Oferenda: sua arma recebe +3 de ataque.', fine: 'Leu só o primeiro capítulo e já quer a técnica final.', offer: { text: '+3 de ataque', use: g => g.improve({ atk: 3 }) } }),
  raposa: criatura('Raposa de Recados', '🦊', 3, 3, 2, { arch: 'golpe', kw: ['Investida'], text: 'Oferenda: +2 de ataque para sua arma e compre 1 carta.', fine: 'Entrega em mãos. Ou em patas, conforme o plano.', offer: { text: '+2 de ataque e compre 1 carta', use: g => { g.improve({ atk: 2 }); g.draw(1); } } }),
  tutorial: magia('Tutorial de Técnica Secreta', '📱', 2, 'Sua arma recebe +2 de ataque e Atropelar.', { arch: 'golpe', fine: 'Deixe seu joinha antes do golpe final.', play: g => g.improve({ atk: 2, kw: 'Atropelar' }) }),
  grito: magia('Gritar o Nome do Golpe', '📢', 1, 'Sua arma recebe +3 de ataque neste turno.', { arch: 'golpe', fine: 'Quanto mais comprido o nome, maior o dano.', play: g => g.improve({ temp: 3 }) }),
  clones_oferta: magia('Clones em Oferta', '👥', 2, 'Invoque dois Clones 1/1 com Oferenda: +1 de ataque.', { arch: 'golpe', needsSpace: true, fine: 'Leve dois, pague dois. Mas são clones!', play: g => { g.summon('clone_ficha'); g.summon('clone_ficha'); } }),

  // Forja
  martelo: arma('Martelo de Obra', '🔨', 4, 4, 4, { arch: 'forja', kw: ['Atropelar'], fine: 'Emprestado do vizinho em 1583.' }),
  fita: magia('Fita Isolante', '🩹', 1, 'Sua arma recebe +1 de ataque e +1 de durabilidade.', { arch: 'forja', fine: 'O quinto elemento.', play: g => g.improve({ atk: 1, dur: 1 }) }),
  bigorna: campo('Bigorna Portátil', '⚒️', 2, 'Por 3 turnos: no início do seu turno, sua arma recebe +1 de ataque.', { arch: 'forja', turns: 3, fine: 'Portátil é modo de dizer.', onStart: g => g.improve({ atk: 1 }) }),
  afiador: criatura('Afiador Ambulante', '🚲', 3, 2, 3, { arch: 'forja', weaponBonus: 1, text: 'Em campo: sua arma tem +1 de ataque. Ao entrar: +1 de durabilidade.', fine: 'Olha o afiador! Faca, tesoura e lâmina ancestral!', onEnter: g => g.improve({ dur: 1 }) }),
  cosplay: criatura('Samurai de Cosplay', '🎎', 4, 3, 4, { arch: 'forja', weaponBonus: 2, text: 'Em campo: sua arma tem +2 de ataque.', fine: 'A armadura é de papelão. A pose é de verdade.' }),

  // Sombras
  gato_sombra: criatura('Gato das Sombras', '🐈‍⬛', 2, 1, 2, { arch: 'sombras', kw: ['Esquivo'], text: 'Ao entrar: ganhe 1 Fumaça.', fine: 'Derruba copos e regimes.', onEnter: g => g.smoke(1) }),
  assassina: criatura('Assassina de Agenda Cheia', '📅', 3, 3, 3, { arch: 'sombras', text: 'Ao entrar: para cada Fumaça sua, cause 1 de dano a um inimigo aleatório.', fine: 'Só tem horário quinta às 15h.', onEnter: g => { for (let i = g.side.smoke; i > 0; i--) g.damage(g.randomFoe(), 1); } }),
  sumico: magia('Sumiço Dramático', '💨', 2, 'Gaste toda a sua Fumaça. Cause 2 de dano ao herói inimigo para cada carga.', { arch: 'sombras', needsSmoke: true, fine: 'Saiu sem pagar a conta.', play: g => g.damage(g.foeHero, 2 * g.spendSmoke(3)) }),
  maquina_fumaca: campo('Máquina de Fumaça', '🌫️', 2, 'Por 3 turnos: no início do seu turno, ganhe 1 Fumaça.', { arch: 'sombras', turns: 3, fine: 'Alugada de uma banda de casamento.', onStart: g => g.smoke(1) }),
  adaga: arma('Adaga Discreta', '🗡️', 3, 3, 2, { arch: 'sombras', kw: ['Esquivo'], fine: 'Acompanha capinha de guarda-chuva.' }),

  // Compra de cartas
  espia: criatura('Espiã do Telhado', '🏮', 2, 2, 2, { arch: 'sombras', text: 'Ao entrar: gaste 1 Fumaça para comprar 2 cartas.', fine: 'Sabe de tudo. Só não sabe descer.', onEnter: g => { if (g.spendSmoke(1)) g.draw(2); } }),
  manual: magia('Manual de Instruções', '📖', 1, 'Sua arma recebe +1 de durabilidade. Compre 1 carta.', { arch: 'forja', fine: 'Passo 1: não segurar por este lado.', play: g => { g.improve({ dur: 1 }); g.draw(1); } }),
};
