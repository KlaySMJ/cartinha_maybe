import { arma, campo, criatura, magia } from './helpers.js';

// offer:       efeito de Oferenda, ativado quando a criatura é sacrificada ou tributada
// weaponBonus: ataque que a arma ganha enquanto a criatura está em campo
// reach (arma): o herói não sofre dano de volta ao atacar criaturas com ela
export const shinobi = {
  // Fichas
  kunai: arma('Kunai', '🗡️', 0, 1, 2, { token: true, fine: 'Sempre tem uma. Ninguém sabe de onde sai.' }),
  clone_ficha: criatura('Clone de Amostra', '👥', 0, 1, 1, { token: true, fine: 'Válido enquanto durarem os estoques.' }),

  // Deck inicial
  aprendiz: criatura('Aprendiz do Clã', '🥋', 1, 2, 2, { arch: 'golpe', text: 'Oferenda: sua arma recebe +2 de ataque.', fine: 'Mensalidade do clã em atraso. Aceita pagar com serviço.', offer: { text: '+2 de ataque', use: g => g.improve({ atk: 2 }) } }),
  ferreira: criatura('Ferreira Aposentada', '👵', 2, 2, 4, { arch: 'forja', weaponBonus: 1, text: 'Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e +1 de durabilidade.', fine: 'Aposentou-se três vezes. Voltou nas três.', offer: { text: '+1 de ataque e +1 de durabilidade', use: g => g.improve({ atk: 1, dur: 1 }) } }),
  clone_malfeito: criatura('Clone Malfeito', '🫥', 2, 3, 2, { arch: 'sombras', text: 'Ao entrar: ganhe 1 Fumaça. Oferenda: sua arma recebe +2 de ataque.', fine: 'Era para ser idêntico. A técnica veio sem manual.', onEnter: g => g.smoke(1), offer: { text: '+2 de ataque', use: g => g.improve({ atk: 2 }) } }),
  sapo_burocrata: criatura('Sapo Burocrata', '🐸', 3, 3, 5, { arch: 'forja', weaponBonus: 1, text: 'Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e Atropelar.', fine: 'Invocação sujeita a análise em até 5 dias úteis.', offer: { text: '+1 de ataque e Atropelar', use: g => g.improve({ atk: 1, kw: 'Atropelar' }) } }),
  espada_usada: arma('Espada de Segunda Mão', '⚔️', 2, 3, 2, { arch: 'forja', fine: 'Único dono. Ele não vai reclamar.' }),
  katana: arma('Katana da Família', '🗡️', 3, 4, 2, { arch: 'forja', fine: 'Passada de pai para filho, com 12 parcelas em aberto.' }),
  bomba_fumaca: magia('Bomba de Fumaça', '💣', 1, 'Ganhe 1 Fumaça. Sua arma recebe +1 de ataque e +1 de durabilidade.', { arch: 'sombras', fine: 'Não usar perto do detector de incêndio.', play: g => { g.smoke(1); g.improve({ atk: 1, dur: 1 }); } }),
  shuriken: magia('Shuriken', '✴️', 1, 'Cause 3 de dano a uma criatura.', { target: ['criatura'], fine: 'Não é um pião. Já perguntaram.', play: g => g.damage(g.targets[0], 3) }),

  // Golpe Único
  discipulo: criatura('Discípulo Empolgado', '🔥', 2, 2, 2, { arch: 'golpe', text: 'Oferenda: sua arma recebe +2 de ataque e +1 de durabilidade.', fine: 'Leu só o primeiro capítulo e já quer a técnica final.', offer: { text: '+2 de ataque e +1 de durabilidade', use: g => g.improve({ atk: 2, dur: 1 }) } }),
  raposa: criatura('Raposa de Recados', '🦊', 3, 3, 2, { arch: 'golpe', kw: ['Investida'], text: 'Oferenda: sua arma recebe +1 de ataque.', fine: 'Entrega em mãos. Ou em patas, conforme o plano.', offer: { text: '+1 de ataque', use: g => g.improve({ atk: 1 }) } }),
  tutorial: magia('Tutorial de Técnica Secreta', '📱', 2, 'Sua arma recebe +2 de ataque e Atropelar.', { arch: 'golpe', fine: 'Deixe seu joinha antes do golpe final.', play: g => g.improve({ atk: 2, kw: 'Atropelar' }) }),
  grito: magia('Gritar o Nome do Golpe', '📢', 1, 'Sua arma recebe +3 de ataque neste turno.', { arch: 'golpe', fine: 'Quanto mais comprido o nome, maior o dano.', play: g => g.improve({ temp: 3 }) }),
  clones_oferta: magia('Clones em Oferta', '👥', 2, 'Invoque três Clones 1/1.', { arch: 'golpe', needsSpace: true, fine: 'Leve três, pague dois. Mas são clones!', play: g => { for (let i = 0; i < 3; i++) g.summon('clone_ficha'); } }),

  // Forja
  espada_longa: arma('Yari', '🔱', 2, 1, 3, { arch: 'forja', reach: true, text: 'Seu herói não sofre dano ao atacar criaturas com esta arma.', fine: 'Não cabe na bainha, no elevador nem no ônibus.' }),
  martelo: arma('Martelo de Obra', '🔨', 4, 4, 4, { arch: 'forja', kw: ['Atropelar'], fine: 'Emprestado do vizinho em 1583.' }),
  fita: magia('Fita Isolante', '🩹', 1, 'Sua arma recebe +1 de ataque e +1 de durabilidade.', { arch: 'forja', fine: 'O quinto elemento.', play: g => g.improve({ atk: 1, dur: 1 }) }),
  bigorna: campo('Bigorna Portátil', '⚒️', 2, 'Por 3 turnos: no início do seu turno, sua arma recebe +1 de ataque.', { arch: 'forja', turns: 3, fine: 'Portátil é modo de dizer.', onStart: g => g.improve({ atk: 1 }) }),
  afiador: criatura('Afiador Ambulante', '👺', 3, 2, 3, { arch: 'forja', text: 'Ao entrar: sua arma recebe +1 de durabilidade.', onEnter: g => g.improve({ dur: 1 }) }),
  cosplay: criatura('Samurai de Cosplay', '🎎', 4, 2, 4, { arch: 'forja', weaponBonus: 2, text: 'Em campo: sua arma tem +2 de ataque.', fine: 'A armadura é de papelão. A pose é de verdade.' }),

  // Sombras
  gato_sombra: criatura('Gato das Sombras', '🐈‍⬛', 2, 1, 2, { arch: 'sombras', kw: ['Ímpeto'], text: 'Ao entrar: ganhe 1 Fumaça.', fine: 'Derruba copos e regimes.', onEnter: g => g.smoke(1) }),
  assassina: criatura('Assassina de Agenda Cheia', '📅', 3, 3, 3, { arch: 'sombras', text: 'Ao entrar: para cada Fumaça sua, cause 1 de dano a um inimigo aleatório.', fine: 'Só tem horário quinta às 15h.', onEnter: g => { for (let i = g.side.smoke; i > 0; i--) g.damage(g.randomFoe(), 1); } }),
  sumico: magia('Sumiço Dramático', '💨', 2, 'Ganhe 1 Fumaça e gaste toda a sua Fumaça. Cause 3 de dano ao herói inimigo para cada carga.', { arch: 'sombras', fine: 'Saiu sem pagar a conta.', play: g => { g.smoke(1); g.damage(g.foeHero, 3 * g.spendSmoke(3)); } }),
  maquina_fumaca: campo('Máquina de Fumaça', '🌫️', 2, 'Por 3 turnos: no início do seu turno, ganhe 1 Fumaça.', { arch: 'sombras', turns: 3, fine: 'Alugada de uma banda de casamento.', onStart: g => g.smoke(1) }),
  adaga: arma('Adaga Discreta', '🗡️', 3, 3, 2, { arch: 'sombras', kw: ['Ímpeto'], fine: 'Acompanha capinha de guarda-chuva.' }),

  // Compra de cartas
  espia: criatura('Espiã do Telhado', '🏮', 2, 2, 2, { arch: 'sombras', text: 'Ao entrar: gaste 1 Fumaça para comprar 2 cartas.', fine: 'Sabe de tudo. Só não sabe descer.', onEnter: g => { if (g.spendSmoke(1)) g.draw(2); } }),
  manual: magia('Manual de Instruções', '📖', 1, 'Sua arma recebe +1 de durabilidade. Compre 1 carta.', { arch: 'forja', fine: 'Passo 1: não segurar por este lado.', play: g => { g.improve({ dur: 1 }); g.draw(1); } }),
  // Arremesso: gasta a arma para bater de longe, sem levar dano de volta
  bumerangue: magia('Bumerangue Duvidoso', '🪃', 1, 'Arremesso em uma criatura.', { arch: 'arremesso', target: ['criatura'], fine: 'Volta sempre. Nem sempre para você.', play: g => { g.throwAt(g.targets[0]); } }),
  acertou: magia('Acertou, Ganhou', '🎯', 2, 'Arremesso em uma criatura. Se ela morrer, compre 2 cartas.', { arch: 'arremesso', target: ['criatura'], fine: 'O urso de pelúcia do prêmio é mais caro que a barraca.', play: g => { if (g.throwAt(g.targets[0])) g.draw(2); } }),
  jogar_fora: magia('Jogar a Arma Fora', '🚮', 2, 'Quebre sua arma. Cause o ataque dela +2 a uma criatura inimiga. O dano que sobrar atinge o herói inimigo.', { arch: 'arremesso', target: ['inimiga'], fine: 'Funciona melhor em filme do que na garantia.', play: g => { g.throwAt(g.targets[0], { quebra: true, extra: 2, sobra: true }); } }),
  colecionadora: criatura('Colecionadora de Kunais', '🎒', 2, 2, 3, { arch: 'arremesso', text: 'Uma vez por turno, quando sua arma quebrar, equipe uma Kunai 1/2.', fine: 'Tem todas. Menos a dourada, e disso não se fala.', onBreak: g => { if (!g.side.weapon && g.once()) g.equipWeapon('kunai'); } }),
  malabarista: criatura('Malabarista de Facas', '🤹', 3, 3, 3, { arch: 'arremesso', text: 'Quando você faz um Arremesso, cause 1 de dano a um inimigo aleatório.', fine: 'Começou com dez facas e dez dedos. Ainda tem as facas.', onThrow: g => g.damage(g.randomFoe(), 1) }),
  caixa_kunais: campo('Caixa de Kunais', '🧰', 3, 'Por 3 turnos: no início do seu turno, arremesse uma Kunai em um inimigo aleatório. Ela causa 1 de dano e não gasta sua arma. Depois, compre 1 carta.', { arch: 'arremesso', turns: 3, fine: 'Contém 12 unidades. Contou 11? Olhe para trás.', onStart: g => { g.throwAt(g.randomFoe(), { kunai: true }); g.draw(1); } }),
};
