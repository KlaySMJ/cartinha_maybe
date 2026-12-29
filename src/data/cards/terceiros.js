// Terceiro baralho inicial de cada classe, com as recompensas, as especiais e as fichas que chegam com ele. Efeitos e números de K (docs/fase-6-proposta.md).
// Tudo aqui leva terceiro: true e só sai depois de vencer o chefe da última rodada com a classe (ver src/data/liberada.js).
//   Peça: equipamento criado por outras cartas. side.pecas conta as que você equipou na luta.
//   Recuar (kw): ver retreat, em engine/battle/actions.js. Rastrear: ver rastrear, em engine/battle/effects.js; a carta rastreada leva rast: true.
import { arma, campo, criatura, equipamento, magia } from './helpers.js';

const marca = (extra, cards) => Object.fromEntries(Object.entries(cards).map(([id, c]) => [id, { ...c, terceiro: true, ...extra }]));
const iniciais = (cls, arch, cards) => marca({ inicial: cls, arch }, cards), recompensas = (arch, cards) => marca({ arch }, cards), especiais = (cls, cards) => marca({ special: cls }, cards);
const R = ['Recuar'];

export const terceiros = {
  // ---------- Fichas do Hacker ----------
  peca: equipamento('Peça', '🔩', 1, '+1/+1.', { token: true, atk: 1, hp: 1, fine: 'Sobrou da montagem. Sempre sobra.' }),
  antena_espia: arma('Antena Espiã', '📡', 0, 1, 3, { token: true, text: 'Ao atacar: gere uma Peça na sua mão.', fine: 'Pega três canais e uma conversa do vizinho.', onStrike: g => g.give('peca') }),

  // ---------- Hacker: Oficina de Garagem ----------
  ...iniciais('hacker', 'bots', {
    robozinho: criatura('Robozinho', '🤖', 1, 1, 1, { text: 'Ao morrer: gere uma Peça na sua mão.', fine: 'Feito em casa. Dá para notar.', onDeath: g => g.give('peca') }),
    caixa_ferramentas: magia('Caixa de Ferramentas', '🧰', 1, 'Gere uma Peça na sua mão. Compre 1 carta.', { fine: 'Tem tudo, menos a chave que você precisa.', play: g => { g.give('peca'); g.draw(1); } }),
    rc001: criatura('R.C. 001', '🏎️', 2, 2, 2, { text: 'Quando é equipado, cause 1 de dano a uma criatura inimiga aleatória.', fine: 'O 002 ainda está na caixa.', onEquipped: g => { const t = g.randomFoeCreature(); if (t !== undefined) g.damage(t, 1); } }),
    monitoria: criatura('Monitoria', '🖥️', 2, 1, 4, { text: 'Ao entrar: gere uma Peça na sua mão.', fine: 'Explica tudo. Duas vezes, se precisar.', onEnter: g => g.give('peca') }),
    chave_estrela: equipamento('Chave Estrela', '🔧', 2, '+2 de ataque.', { atk: 2, kw: ['Atropelar'], fine: 'Aperta parafuso e resolve discussão.' }),
    curto_circuito: magia('Curto-Circuito', '⚡', 2, 'Cause 2 de dano a uma criatura inimiga, mais 1 para cada equipamento nas suas criaturas, até 6.', { target: ['inimiga'], fine: 'O disjuntor avisou.', play: g => g.damage(g.targets[0], Math.min(6, 2 + g.equips())) }),
    robo_corda: criatura('Robô de Corda', '🗝️', 5, 2, 6, { text: 'Ao entrar: equipa em si uma Peça para cada Peça que você equipou nesta luta.', fine: 'Dê corda e saia de perto.', onEnter: g => g.equipPeca(g.self, g.side.pecas, false) }),
  }),
  ...recompensas('bots', {
    bateria: equipamento('Bateria Viciada', '🔋', 1, '+0/+2. No início do seu turno, gere uma Peça na sua mão.', { hp: 2, fine: 'Carrega até 40% e já quer sair.', onTick: g => g.give('peca') }),
    ima: criatura('Ímã de Geladeira', '🧲', 3, 2, 5, { text: 'Uma vez por turno, quando uma criatura sua equipada morre, gere uma Peça na sua mão.', fine: 'Tem o telefone de três pizzarias.', onAllyDeath: (g, c) => { if (c.equipada && g.once()) g.give('peca'); } }),
    drone_espiao: criatura('Drone de Espião', '🛰️', 3, 2, 3, { text: 'Ao entrar: equipe uma Antena Espiã, uma arma 1/3 que gera uma Peça na sua mão a cada ataque.', fine: 'Discreto como um liquidificador.', onEnter: g => g.equipWeapon('antena_espia') }),
    impressora3d: campo('Impressora 3D', '🖨️', 3, 'Por 3 turnos: no início do seu turno, gere uma Peça na sua mão.', { turns: 3, fine: 'Seis horas para fazer um chaveiro.', onStart: g => g.give('peca') }),
    juntar_sucatas: magia('Juntar as Sucatas', '🔗', 4, 'Destrua uma criatura sua. Outra criatura sua recebe o ataque, a vida e os equipamentos dela.', { target: ['aliada', 'aliada'], distintos: true, needsAlly: 2, fine: 'Dois meio quebrados fazem um inteiro.', play: g => g.merge(g.targets[0], g.targets[1]) }),
    mecatraje: criatura('MecaTraje', '🦾', 5, 3, 5, { text: 'Quando você joga um equipamento, recebe +1/+1.', fine: 'Hora de juntar todo mundo.', onSpell: (g, d) => { if (d.type === 'equipamento') g.buff(g.self, 1, 1); } }),
  }),

  // ---------- Shinobi: Fuga Planejada ----------
  ...iniciais('shinobi', 'bateevolta', {
    ninja_meio: criatura('Ninja de Meio Período', '🥷', 1, 2, 2, { kw: R, text: 'Ao entrar: cause 2 de dano a uma criatura inimiga aleatória.', fine: 'Às seis, tem faculdade.', onEnter: g => { const t = g.randomFoeCreature(); if (t !== undefined) g.damage(t, 2); } }),
    batedora_carteiras: criatura('Batedora de Carteiras', '👛', 2, 2, 3, { kw: R, text: 'Ao entrar: sua arma recebe +2 de ataque.', fine: 'Confira os bolsos depois de ler isto.', onEnter: g => g.improve({ atk: 2 }) }),
    mestre_ji: criatura('Mestre Ji', '🧘', 2, 2, 4, { kw: R, target: ['inimiga'], text: 'Ao entrar: o ataque de uma criatura inimiga passa a ser 0 até o seu próximo turno.', fine: 'Venceu a luta sentado.', onEnter: g => g.zero(g.targets[0]) }),
    shadow: criatura('Shadow', '🌑', 3, 4, 3, { kw: ['Recuar', 'Investida'], fine: 'Você piscou. Ele agradece.' }),
    mestra_disfarces: criatura('Mestra dos Disfarces', '🎭', 3, 3, 4, { text: 'Uma vez por turno, quando uma criatura sua volta para a mão, compre 1 carta.', fine: 'Já foi três clientes hoje.', onReturn: g => { if (g.once()) g.draw(1); } }),
    nunchaku: arma('Nunchaku', '🥢', 1, 1, 3, { text: 'Quando uma criatura sua volta para a mão, recebe +1 de ataque.', fine: 'O primeiro a apanhar é o dono.', onReturn: g => g.improve({ atk: 1 }) }),
    saida_emergencia: magia('Saída de Emergência', '🚪', 2, 'Uma criatura sua volta para a mão e custa 2 a menos neste turno. Compre 1 carta.', { target: ['aliada'], fine: 'Em caso de luta, quebre o vidro.', play: g => { g.bounce(g.targets[0], { menosTurno: 2 }); g.draw(1); } }),
    golpe_costas: magia('Golpe pelas Costas', '🔪', 2, 'Cause 3 de dano a uma criatura inimiga, mais 2 para cada criatura sua que entrou em campo neste turno.', { target: ['inimiga'], fine: 'Pela frente também serve, mas dá trabalho.', play: g => g.damage(g.targets[0], 3 + 2 * g.entered()) }),
  }),
  ...recompensas('bateevolta', {
    dupla_assalto: criatura('Dupla de Assalto', '👥', 2, 3, 3, { kw: R, text: 'Ao entrar: se outra criatura sua entrou neste turno, cause 3 de dano a um inimigo aleatório.', fine: 'Um distrai. O outro também.', onEnter: g => { if (g.entered() > 1) g.damage(g.randomFoe(), 3); } }),
    especialista_cofres: criatura('Especialista em Cofres', '🔐', 4, 2, 5, { kw: R, text: 'Ao entrar: compre 2 cartas e restaure 3 de vida.', fine: 'A senha era 1234.', onEnter: g => { g.draw(2); g.heal(3); } }),
    chefe_cla: criatura('Chefe do Clã', '👑', 5, 4, 5, { text: 'Ao entrar: repete o Ao entrar das suas outras criaturas.', fine: 'De novo, e agora com vontade.', onEnter: g => g.repeatEnter() }),
    porta_fundos: campo('Porta dos Fundos', '🚪', 2, 'Por 3 turnos: a primeira criatura que você joga em cada turno custa 2 a menos.', { turns: 3, firstCreature: 2, fine: 'Entrada só para funcionários e ninjas.' }),
    adaga_cerimonial: arma('Adaga Cerimonial', '🗡️', 2, 2, 3, { text: 'Quando uma criatura sua entra, esta arma recebe +2 de ataque neste turno.', fine: 'Só sai da caixa em dia de festa.', onAllyIn: g => g.improve({ temp: 2 }) }),
    lista_suspeitos: magia('Lista de Suspeitos', '📋', 2, 'Compre 1 carta. Depois, cause 1 de dano a um inimigo para cada carta na sua mão.', { target: ['inimigo'], fine: 'Você está nela. Todo mundo está.', play: g => { g.draw(1); if (g.side.hand.length) g.damage(g.targets[0], g.side.hand.length); } }),
  }),

  // ---------- Caçador: Safári sem Volta ----------
  ...iniciais('cacador', 'safari', {
    binoculo: magia('Binóculo de Brinquedo', '🔭', 1, 'Rastrear uma criatura de custo 2 ou menos.', { fine: 'Só enxerga o que está perto.', play: g => g.rastrear({ max: 2 }) }),
    mochileiro: criatura('Mochileiro', '🎒', 1, 1, 2, { text: 'Quando você joga uma criatura rastreada, recebe +1 de ataque.', fine: 'Saiu por uma semana. Faz oito meses.', onTracked: g => g.buff(g.self, 1, 0) }),
    turista: criatura('Turista Perdido', '🗺️', 2, 1, 3, { text: 'Ao entrar: Rastrear uma criatura de custo 3 ou menos.', fine: 'O mapa está de cabeça para baixo.', onEnter: g => g.rastrear({ max: 3 }) }),
    lanche_trilha: magia('Lanche na Trilha', '🥪', 1, 'Compre 1 carta. Sua próxima criatura rastreada recebe +1/+2.', { fine: 'Metade areia, metade queijo.', play: g => { g.draw(1); g.nextTracked(1, 2); } }),
    dardo_tranquilizante: magia('Dardo Tranquilizante', '💉', 2, 'Cause 3 de dano a uma criatura inimiga. Se ela morrer, Rastrear uma criatura de custo 3 ou menos.', { target: ['inimiga'], fine: 'Dorme em cinco segundos. Corra por seis.', play: g => { const c = g.theirs().find(x => x.uid === g.targets[0]); g.damage(g.targets[0], 3); if (c && c.hp <= 0) g.rastrear({ max: 3 }); } }),
    jipe: criatura('Jipe Alugado', '🚙', 3, 3, 3, { text: 'Ao entrar: as criaturas rastreadas na sua mão custam 1 a menos.', fine: 'Devolver com o tanque cheio e sem mordidas.', onEnter: g => g.discountTracked(1) }),
    gorila: criatura('Gorila Fotogênico', '🦍', 5, 5, 5, { text: 'Custa 1 a menos para cada criatura rastreada que você jogou nesta luta.', fine: 'Só fotografa pelo lado esquerdo.', saving: side => side.rastreadas || 0 }),
  }),
  ...recompensas('safari', {
    ja_vi: magia('Já Vi Esse Cachorro', '🐕', 2, 'Invoque uma cópia da última criatura rastreada que você jogou nesta luta.', { needsSpace: true, needsTracked: true, fine: 'Ele também já viu você.', play: g => g.summon(g.side.ultimaRast) }),
    safari_ferias: campo('Safári de Férias', '🏕️', 2, 'Por 3 turnos: no início do seu turno, Rastrear uma criatura de custo 3 ou menos. Ela custa 1 a menos.', { turns: 3, fine: 'Pacote completo. Seguro à parte.', onStart: g => g.rastrear({ max: 3, menos: 1 }) }),
    papagaio_tradutor: criatura('Papagaio Tradutor', '🦜', 1, 1, 1, { text: 'Ao entrar: Rastrear uma criatura de custo 4 ou menos que tenha Ao entrar.', fine: 'Traduz tudo. Inventa metade.', onEnter: g => g.rastrear({ max: 4, filtro: d => !!d.onEnter }) }),
    fotografa: criatura('Fotógrafa da Natureza', '📷', 3, 2, 4, { text: 'Uma vez por turno, quando você joga uma criatura rastreada, compre 1 carta.', fine: 'Esperou nove horas. Saiu piscando.', onTracked: g => { if (g.once()) g.draw(1); } }),
    zoologico: magia('Zoológico Clandestino', '🐘', 4, 'Rastrear duas criaturas de custo 5 ou menos.', { fine: 'Fica no terceiro andar. O elevador reclama.', play: g => { g.rastrear({ max: 5 }); g.rastrear({ max: 5 }); } }),
    empregado: criatura('Empregado Assustado', '😱', 4, 3, 4, { text: 'Ao entrar: gere na sua mão uma criatura rastreada aleatória.', fine: 'Abriu a jaula errada. Todas eram a errada.', onEnter: g => g.giveTracked() }),
  }),

  // ---------- Especiais ----------
  ...especiais('hacker', {
    caminhao_brinquedo: criatura('Caminhão de Brinquedo', '🚚', 5, 4, 4, { text: 'Ao atacar: cause 1 de dano a um inimigo aleatório para cada equipamento nesta criatura.', fine: 'Vira robô. Pilhas não inclusas.', onSwing: g => { for (let i = g.equips(g.self); i > 0; i--) g.damage(g.randomFoe(), 1); } }),
    jiad: magia('J.I.A.D.', '📶', 4, 'Equipe 2 Peças em cada criatura sua.', { needsAlly: 1, fine: 'Jammer de Inteligência Artificial Danificada.', play: g => { for (const c of g.mine()) g.equipPeca(c.uid, 2); } }),
  }),
  ...especiais('shinobi', {
    mestre_woo: criatura('Mestre Woo', '🥋', 4, 3, 4, { kw: R, target: ['inimiga'], text: 'Ao entrar: roube 3 de ataque de uma criatura inimiga. Sua arma recebe esse ataque.', fine: 'Pegou emprestado. Não disse até quando.', onEnter: g => { const n = g.drainAtk(g.targets[0], 3); if (n) g.improve({ atk: n }); } }),
    crime_perfeito: magia('Crime Perfeito', '🕵️', 3, 'Todas as suas criaturas voltam para a mão e custam 0 neste turno.', { needsAlly: 1, fine: 'Ninguém viu. Nem você, que acabou de ler.', play: g => { for (const c of g.mine()) g.bounce(c.uid, { menosTurno: 99 }); } }),
  }),
  ...especiais('cacador', {
    cacadora_lendas: criatura('Caçadora de Lendas', '🏹', 5, 4, 4, { text: 'Ao entrar: Rastrear uma criatura de custo 5 ou mais. Ela custa 3 a menos.', fine: 'Tem foto de todas. Tremidas.', onEnter: g => g.rastrear({ min: 5, menos: 3 }) }),
    parque: magia('Parque Quase Seguro', '🦕', 6, 'Rastrear duas criaturas de custo 5 ou menos. As escolhidas entram direto em campo, sem ativar o Ao entrar.', { needsSpace: true, fine: 'A cerca funciona nove dias em dez.', play: g => { g.rastrear({ max: 5, para: 'campo' }); g.rastrear({ max: 5, para: 'campo' }); } }),
  }),
};
