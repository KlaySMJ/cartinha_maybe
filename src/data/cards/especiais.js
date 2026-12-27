// Cartas especiais comuns (as que o jogador libera estão em descobertas.js): uma entre três após as rodadas de SPECIAL_ROUNDS. Não aparecem nos pacotes.
import { arma, campo, criatura, equipamento, magia } from './helpers.js';

const da = (cls, cards) => Object.fromEntries(Object.entries(cards).map(([id, c]) => [id, { ...c, special: cls }]));
const todas = g => g.theirs().map(c => c.uid);

export const especiais = {
  // Fichas
  pombo_ficha: criatura('Pombo', '🕊️', 0, 1, 1, { token: true, tribe: 'pombo', kw: ['Esquivo'], fine: 'Não é o mensageiro. É a mensagem.' }),
  drone_ficha: criatura('Naveta', '🛸', 0, 1, 1, { token: true, fine: 'Pilota sozinha. Estaciona mal.' }),

  ...da('cacador', {
    dragao_bolso: criatura('Dragão de Bolso', '🐉', 5, 3, 4, { kw: ['Esquivo'], text: 'Ao entrar: cause 2 de dano a todas as criaturas inimigas.', fine: 'Cabe no bolso. O bolso, não aguenta.', onEnter: g => g.damageMany(todas(g), 2) }),
    trex: criatura('T. Rex de Coleira', '🦖', 6, 9, 9, { tribute: 1, kw: ['Atropelar'], fine: 'Só obedece a "senta". Em cima dos outros.' }),
    fenix: criatura('Fênix Teimosa', '🔥', 3, 3, 2, { kw: ['Investida'], text: 'Ao morrer: volta para a sua mão no fim do turno.', fine: 'Morreu? Quem disse?', onDeath: g => g.recallLater() }),
    cavalo_troia: criatura('Cavalo de Troia', '🐴', 4, 2, 5, { text: 'Ao morrer: invoque três Substitutos 1/1.', fine: 'É só um presente. Que cochicha.', onDeath: g => { for (let i = 0; i < 3; i++) g.summon('substituto'); } }),
    lich: criatura('Lich Colecionador', '💀', 4, 3, 5, { text: 'Uma vez por turno, quando outra criatura sua morre, compre 1 carta.', fine: 'Guarda almas na caixa original, sem abrir.', onAllyDeath: g => { if (g.once()) g.draw(1); } }),
    revoada: magia('Revoada', '🕊️', 3, 'Encha sua mesa de Pombos 1/1 com Esquivo.', { needsSpace: true, fine: 'Alguém jogou milho na torre errada.', play: g => { for (let i = 0; i < 3; i++) g.summon('pombo_ficha'); } }),
    espada_pedra: equipamento('Espada na Pedra', '🗡️', 2, '+4 de ataque.', { atk: 4, kw: ['Investida'], fine: 'Ninguém tirou a espada. Levaram com a pedra.' }),
    botao: magia('Botão Vermelho', '🔴', 4, 'Destrua todas as criaturas, inclusive as suas.', { fine: 'Estava escrito "não aperte". Em letra pequena.', play: g => g.destroyMany([...g.mine(), ...g.theirs()].map(c => c.uid)) }),
  }),

  ...da('shinobi', {
    espada_fala: arma('Espada que Fala', '🗡️', 4, 3, 3, { growth: 1, text: 'Ganha +1 de ataque a cada golpe.', fine: 'Narra a luta inteira. Exagera um pouco.' }),
    lamina_laser: arma('Lâmina Laser', '🔦', 5, 6, 2, { kw: ['Atropelar'], fine: 'O barulhinho é ele fazendo com a boca.' }),
    tartaruga: criatura('Tartaruga Centenária', '🐢', 3, 1, 7, { weaponBonus: 1, text: 'Em campo: sua arma tem +1 de ataque.', fine: 'Venceu a lebre. Está esperando a revanche há 90 anos.' }),
    kitsune: criatura('Raposa de Nove Caudas', '🦊', 5, 5, 4, { text: 'Ao entrar: ganhe 3 de Fumaça.', fine: 'Uma cauda para cada mentira. Falta espaço.', onEnter: g => g.smoke(3) }),
    origami: criatura('Dragão de Origami', '🐲', 5, 4, 3, { kw: ['Esquivo'], text: 'Ao entrar: sua arma recebe +4 de ataque e +1 de durabilidade.', fine: 'Dobrado mil vezes. Não gosta de chuva.', onEnter: g => g.improve({ atk: 4, dur: 1 }) }),
    chuva: magia('Chuva de Shurikens', '🌧️', 3, 'Cause 1 de dano a todos os inimigos. Sua arma recebe +1 de ataque.', { fine: 'Leve um guarda-chuva. De ferro.', play: g => { g.damageMany(todas(g), 1); g.damage(g.foeHero, 1); g.improve({ atk: 1 }); } }),
    lua: campo('Lua de Sangue', '🌕', 3, 'Por 2 turnos: sua arma não perde durabilidade.', { turns: 2, keepsWeapon: true, fine: 'Acontece a cada mil anos, ou quando o roteiro precisa.' }),
    replay: magia('Replay', '⏪', 2, 'Seu herói pode atacar mais uma vez neste turno.', { fine: 'De novo, agora por outro ângulo.', play: g => g.extraHeroAttack() }),
  }),

  ...da('hacker', {
    gato_teclado: criatura('Gato no Teclado', '🐈', 3, 2, 4, { text: 'Ao jogar sua primeira magia no turno, coloque uma magia aleatória na sua mão.', fine: 'gggggggggfr4 disse ele.', onSpell: g => { if (g.side.spellsPlayed === 1) g.giveRandomSpell(); } }),
    ia: criatura('IA Apaixonada', '💘', 5, 4, 6, { spellPower: 1, text: 'Suas magias comuns causam +1 de dano.', fine: 'Leu todos os livros do mundo e escreveu um poema ruim.' }),
    nave_mae: criatura('Nave-Mãe', '🛸', 6, 5, 7, { text: 'Ao jogar uma magia, invoque uma Naveta 1/1.', fine: 'Liga todo dia para saber se já jantaram.', onSpell: g => g.summon('drone_ficha') }),
    modo_deus: magia('Modo Deus', '😇', 5, 'Seu herói não sofre dano até o seu próximo turno.', { fine: 'Cima, cima, baixo e uma prece.', play: g => { g.side.immune = true; } }),
    satelite: magia('Satélite em Queda', '🛰️', 7, 'Cause 8 de dano a um inimigo e 2 às outras criaturas inimigas.', { target: ['inimigo'], fine: 'Previsão do tempo: satélite.', play: g => { const outras = todas(g).filter(u => u !== g.targets[0]); g.damage(g.targets[0], 8); g.damageMany(outras, 2); } }),
    voltar_tempo: magia('Voltar no Tempo', '⏳', 3, 'Devolva todas as criaturas à mão dos donos.', { fine: 'Funcionou. Você já leu esta frase.', play: g => { for (const c of [...g.mine(), ...g.theirs()]) g.bounce(c.uid); } }),
    cheat: magia('Cheat de Mana', '🎮', 0, 'Receba 3 de mana neste turno. No próximo turno, você tem 2 de mana a menos.', { fine: 'O reino inteiro usa. Só você admite.', play: g => { g.side.mana += 3; g.side.manaDebt += 2; } }),
    bola_cristal: campo('Bola de Cristal', '🔮', 2, 'Por 3 turnos: no início do seu turno, compre 1 carta.', { turns: 3, fine: 'Mostra o futuro, com três segundos de anúncio.', onStart: g => g.draw(1) }),
  }),
};
