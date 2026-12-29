import { t } from '../../idiomas/index.js';
import { CARDS } from '../cards/index.js';
// Silverpawn: depois de chegar à metade da vida, a pata bate em todo turno, mesmo que ele se cure.
const furioso = side => side.encore || side.hp <= side.maxHp / 2;
// Rodolf: a coroa se parte com dois terços e com um terço da vida (side.fase, em deaths.js).
const limite = (side, fase) => Math.floor(side.maxHp * (3 - fase) / 3);
const ITENS = ['bomba', 'gancho', 'espada'];

export const inimigos = {
  ninhada_furia: { name: 'Ninhada em Fúria', icon: '👑', text: 'Uma vez por luta, quando o sexto rato dele morre, ele recebe na mão a Ratazana Real, uma criatura 10/10.', conta: side => `${Math.min(6, side.fallen.rato || 0)}/6`,
    onDeath: (g, c) => { if (g.def(c).tribe === 'rato' && g.side.fallen.rato === 6) { g.announce(t('A Ratazana Real vem aí!')); g.give('ratazana_real'); } } },
  sozinho: { name: 'Sozinho Me Deito, Sem Chifres Me Levanto', icon: '🐺', text: 'No início do turno dele, se ele tiver só uma criatura em campo, ela recebe +1 de vida.', onTurnStart: g => { const l = g.mine(); if (l.length === 1) g.buff(l[0].uid, 0, 1); } },
  divisao: { name: 'Divisão Celular', icon: '🫧', text: 'A cada 3 criaturas dele que morrem, ele invoca uma Gosmícula 0/1.', conta: side => `${side.tally % 3}/3`, onDeath: (g, c) => { if (!CARDS[c.id].semDivisao && ++g.side.tally % 3 === 0) g.summon('gosmicula'); } },
  quintaserie: { name: 'Quinta Série', icon: '👺', text: 'A cada 5 goblins que entram do lado dele, todos os goblins dele em campo recebem +1/+1.', conta: side => `${side.tally % 5}/5`, onJoin: (g, c) => {
    if (g.def(c).tribe !== 'goblin' || ++g.side.tally % 5) return;
    g.announce(t('Quinta Série!')); for (const x of g.mine()) if (g.def(x).tribe === 'goblin') g.buff(x.uid, 1, 1);
  } },
  ossoduro: { name: 'Osso Duro de Roer', icon: '☠️', text: 'A cada 3 turnos dele, recebe um Cavaleiro Ossudo na mão.', conta: side => `${side.turns % 3}/3`, onTurnStart: g => { if (g.side.turns % 3 === 0) g.give('ossudo'); } },
  oportunista: { name: 'Fungo Oportunista', icon: '🦠', text: 'Quando uma criatura sua perde ataque por uma maldição dele, ele compra 1 carta.', onWeaken: g => { if (g.side.deck.length) g.draw(1); } },
  bruxa: { name: 'Praga', icon: '🤢', text: 'No fim do turno, se jogou uma magia, causa 1 de dano a você.', onTurnEnd: g => { if (g.side.spellsPlayed > 0) g.damage(g.foeHero, 1); } },
  troll: { name: 'Regeneração', icon: '💚', text: 'Quando um Pedregulho dele mata uma criatura, restaura 1 de vida.', onCardKill: (g, id) => { if (id === 'pedregulho') g.heal(1); } },
  alfa: { name: 'Instinto', icon: '🐾', text: 'A cada 2 turnos dele, a primeira criatura que joga recebe Investida.', conta: side => String(2 - side.turns % 2), rushFirst: side => side.turns % 2 === 0, onPlayCreature: (g, c) => { if (g.side.turns % 2 === 0 && g.side.creaturesPlayed === 0) c.kw.push('Investida'); } },
  mimico: { name: 'Imitação', icon: '🧰', text: 'A primeira criatura que você joga em cada turno ganha uma cópia 1/1 do lado dele.', onFoeCreature: (g, c, first) => { if (first) g.copy(c); } },
  disco: { name: 'Abdução', icon: '🛸', text: 'A cada 3 turnos dele, sua criatura com mais ataque volta para a sua mão.', onTurnStart: g => {
    const alvo = g.theirs().sort((x, y) => g.atk(y) - g.atk(x) || y.hp - x.hp)[0];
    if (g.side.turns % 3 === 0 && alvo) { g.announce(t('Abdução!')); g.bounce(alvo.uid); }
  } },
  vampiro: { name: 'Bronzeado de Sangue', icon: '🧛', text: 'Quando uma criatura dele causa dano a você, ele restaura a mesma quantidade de vida.', onHeroHit: (g, n) => g.heal(n) },
  silverpawn: { name: 'Pata de Metal', icon: '🦾', text: 'A cada 2 turnos dele, no fim do turno, causa 1 de dano à sua criatura com mais vida, ou a você se a sua mesa estiver vazia. Depois de chegar à metade da vida, bate em todo turno. Bis: uma vez por luta, com metade da vida ou menos, ele chama dois Fãs Invasores 2/2.',
    onTurnStart: g => {
      if (g.side.encore || g.side.hp > g.side.maxHp / 2) return;
      g.side.encore = true; g.show('encore');
      for (let i = g.side.tresFas ? 3 : 2; i > 0; i--) g.summon('fa_ficha');
    },
    paw: true, conta: side => [!furioso(side) && 2 - side.turns % 2, side.pawBonus && `+${side.pawBonus}`, side.pawKill && '☠'].filter(Boolean).join(' '),
    onTurnEnd: g => { if (furioso(g.side) || g.side.turns % 2 === 0) g.paw(); } },
  // Medusa: olhar ligado (side.glare) vale durante o turno seguinte do jogador.
  medusa: { name: 'Quem Acendeu a Luz?', icon: '🕶️', text: 'A cada 2 turnos, ela tira os óculos. No seu turno seguinte, quem atacar vira pedra e não ataca no próximo, inclusive o seu herói.',
    onTurnStart: g => { if (g.side.turns % 2 === 0) { g.side.glare = true; g.show('glare', { on: true }); } },
    onFoeTurnEnd: g => { if (g.side.glare) { g.side.glare = false; g.show('glare', { on: false }); } },
    onFoeAttack: (g, who) => { if (g.side.glare) g.petrify(who); } },
  cobras: { name: 'Cobras no Cabelo', icon: '🐍', text: 'Quem ataca a Medusa diretamente sofre 1 de dano, inclusive o seu herói.', onFoeAttack: (g, who, target) => { if (target === g.hero) g.damage(who, 1); } },
  flautista: { name: 'Nota Errada', icon: '🪈', text: 'A cada 2 turnos, sua criatura mais fraca passa para o lado dele, pode atacar e volta no fim do turno. Se a mesa dele estiver cheia, ela foge para a sua mão.',
    onTurnStart: g => {
      const alvo = g.theirs().sort((x, y) => g.atk(x) - g.atk(y) || x.hp - y.hp)[0];
      if (g.side.turns % 2 === 0 && alvo) g.lure(alvo.uid);
    },
    onTurnEnd: g => { for (const c of g.mine().filter(c => c.home)) g.sendBack(c.uid); } },
  praga: { name: 'Praga de Ratos', icon: '🐀', text: 'No fim do turno dele, se tiver menos de 2 criaturas, invoca um Rato Fã 1/1.', onTurnEnd: g => { if (g.mine().length < 2) g.summon('rato_fa'); } },
  semcabeca: { name: 'Sem Pé nem Cabeça', icon: '🎃', text: 'Quando a primeira criatura dele morre em cada turno, a próxima que entrar do lado dele recebe +2 de vida.', conta: side => (side.nextHp ? `+${side.nextHp}` : ''), onDeath: g => { if (!g.side.turn.semcabeca) { g.side.turn.semcabeca = true; g.side.nextHp += 2; } } },
  // Rodada 7
  brilho: { name: 'Brilho Próprio', icon: '✨', text: 'A cada 2 turnos dele, a primeira criatura que joga bloqueia o primeiro dano que sofrer.', conta: side => String(2 - side.turns % 2), onPlayCreature: (g, c) => { if (g.side.turns % 2 === 0 && g.side.creaturesPlayed === 0) c.block = true; } },
  olhempramim: { name: 'Olhem pra Mim!', icon: '🪞', text: 'Se ele não sofrer dano no seu turno, causa 3 de dano a você. Não vale no seu primeiro turno.', wantsAttention: 3, onFoeTurnEnd: g => { if (g.side.turns > 0 && !g.side.turn.hurt) { g.show('vain'); g.damage(g.foeHero, 3); } } },
  qualera: { name: 'Qual Era Mesmo?', icon: '🎩', text: 'A partir do segundo turno dela, lança de graça uma magia aleatória do jogo inteiro por turno, em um alvo aleatório.', onTurnStart: g => { if (g.side.turns > 1) g.castRandom(); } },
  asduas: { name: 'Na Dúvida, as Duas', icon: '🪄', text: 'Com metade da vida ou menos, lança duas magias por turno.', onTurnStart: g => { if (g.side.hp <= g.side.maxHp / 2) g.castRandom(); } },
  atira: { name: 'Atira Primeiro', icon: '🏹', text: 'A partir do segundo turno dela, dispara 2 flechas de 1 de dano por turno em alvos aleatórios entre você e suas criaturas.', onTurnStart: g => { if (g.side.turns > 1) g.volley(); },
    // a rajada: também é ativada pelo Urso Cheio de Flechas; com os Óculos de Grau, vira uma flecha só, de 3 de dano mais 1 por flecha extra
    volley: g => { const mira = g.side.field && g.def(g.side.field).aim, n = (mira ? 3 : 2) + g.mine().reduce((t, c) => t + (g.def(c).arrows || 0), 0); if (mira) g.shoot(1, n, { passiva: true }); else g.shoot(n, 1, { passiva: true }); } },
  acertei: { name: 'Acertei?', icon: '🎯', text: 'Na primeira vez em cada turno que uma flecha mata uma criatura, dispara outra de 3 de dano em um alvo aleatório.', onArrowKill: g => { if (g.side.turn.acertei) return; g.side.turn.acertei = true; g.announce(t('Acertei?')); g.shoot(1, 3, { passiva: true }); } },
  // Rodada 8
  // Lince: o baú abre nos turnos pares dele, primeiro a espada, depois um item sorteado. side.item guarda o próximo, para o ícone mostrar.
  bau: { name: 'Achou um Item!', icon: '🎁', text: 'A cada 2 turnos dele, abre um baú e usa o item na hora. O primeiro é sempre a espada; depois, sorteia. Espada de Madeira: arma 3/2 ou, se ele já tiver uma arma, +2 de durabilidade nela. Bomba: 3 de dano à sua criatura mais forte. Gancho: sua criatura mais fraca volta para a mão. O ícone mostra o próximo.',
    conta: side => 2 - side.turns % 2, face: side => 'bau_' + (side.item || 'espada'),
    onTurnStart: g => {
      if (g.side.turns % 2) return;
      const item = g.side.item || 'espada', por = (a, b) => g.atk(a) - g.atk(b) || a.hp - b.hp, l = g.theirs().sort(por);
      g.side.item = g.oneOf(ITENS);
      g.show('chest', { item, target: item === 'bomba' ? l.at(-1)?.uid : item === 'gancho' ? l[0]?.uid : undefined });
      if (item === 'espada') { if (g.side.weapon) g.improve({ dur: 2 }); else g.equipWeapon('espada_madeira'); }
      else if (l.length && item === 'bomba') g.damage(l.at(-1).uid, 3);
      else if (l.length) g.bounce(l[0].uid);
    } },
  quebra: { name: 'Quebra Tudo em Volta', icon: '🏺', text: 'Quando ele ataca com a arma, causa também 1 de dano às suas outras criaturas.', sweep: 1 },
  // Cobra: se esconde nos turnos pares dela (side.barrel) e sai no turno seguinte. O sorteio de quando ele quebra fica em hitBarrel, em effects.js.
  barril: { name: 'É Só um Barril', icon: '🛢️', text: 'A cada 2 turnos dela, se esconde no próprio barril, de 6 de vida. Enquanto ele durar, todo dano nela pega no barril, e você pode atacá-lo mesmo com criaturas na frente. Ao quebrar: ou ela é achada e sofre 4 de dano, ou soa o alarme e entra um Guarda de Plantão 3/2.',
    conta: side => (side.barrel ? '!' : 2 - side.turns % 2),
    onTurnStart: g => { if (g.side.turns % 2 === 0) { g.side.barrel = 6; g.show('hide', {}); } } },
  bote: { name: 'Bote', icon: '🐍', text: 'Se você não quebrar o barril, no turno seguinte ela sai dele e causa 4 de dano a você.',
    onTurnStart: g => { if (g.side.turns % 2 && g.side.barrel) { g.side.barrel = 0; g.show('ambush', {}); g.damage(g.foeHero, 4); } } },
  // Rodada 9
  inverte: { name: 'Ao Contrário', icon: '🙃', text: 'A cada 2 turnos dele, sua criatura com mais vida troca o ataque pela vida.', conta: side => 2 - side.turns % 2,
    onTurnStart: g => {
      if (g.side.turns % 2) return;
      const alvo = g.theirs().sort((x, y) => y.hp - x.hp || g.atk(x) - g.atk(y))[0];
      if (alvo) { g.show('backwards', {}); g.invert(alvo.uid); }
    } },
  coice: { name: 'Tá Olhando o Quê?', icon: '🐴', text: 'Se ele sofrer dano no seu turno, dá um coice no turno dele: 3 de dano à sua criatura com mais ataque.',
    onTurnStart: g => {
      const alvo = g.side.lastHurt && g.theirs().filter(c => c.hp > 0).sort((x, y) => g.atk(y) - g.atk(x) || x.hp - y.hp)[0];
      if (alvo) { g.show('kick', { target: alvo.uid }); g.damage(alvo.uid, 3); }
    } },
  cala: { name: 'Nem Se Apresentou', icon: '🤫', text: 'A cada 2 turnos dela, a primeira criatura que você jogar no seu turno seguinte entra calada: perde os efeitos escritos na carta.', conta: side => (side.turns && side.turns % 2 === 0 ? '!' : 2 - side.turns % 2),
    mutes: (side, foe) => side.turns > 0 && side.turns % 2 === 0 && foe.creaturesPlayed === 0 },
  tatata: { name: 'Tá, Tá, Tá', icon: '⏩', text: 'A cada 2 turnos dela, o seu turno seguinte acaba assim que você joga a terceira carta. Ataque antes.', conta: side => (side.turns && side.turns % 2 === 0 ? '!' : 2 - side.turns % 2),
    cardLimit: side => (side.turns > 0 && side.turns % 2 === 0 ? 3 : 0) },
  pavio: { name: 'Pavio Curto', icon: '😤', text: 'Cada criatura dele que morre dá 1 de estresse. Com 4, ele perde a cabeça: causa 2 de dano a todas as suas criaturas e volta a zero.', stressMax: 4, onDeath: g => g.stress(1) },
  // Rodada 10: Rodolf. A última é secreta: na luta aparece como "?", e a tela de missão não fala dela.
  meu: { name: 'É Meu!', icon: '✊', text: 'A cada 3 turnos dele, rouba algo seu para sempre, ao acaso, e leva para a mão dele: a arma, uma criatura ou uma carta da mão. Para de roubar com dois terços da vida ou menos.', conta: side => (side.fase || side.once.rise ? '' : 3 - side.turns % 3), dorme: side => !!side.fase,
    onTurnStart: g => { if (!g.side.fase && !g.side.once.rise && g.side.turns % 3 === 0) g.steal(); } },
  vilao: { name: 'Vilão Principal', icon: '🛡️', text: 'Depois de chegar a um terço da vida, magias não podem mais afetar o Rodolf.', spellProof: 2, conta: side => (side.fase >= 2 ? '!' : limite(side, 2)), dorme: side => side.fase < 2 },
  reiporcos: { name: 'Rei dos Porcos', icon: '👑', text: 'Depois que o Rodolf chega a dois terços da vida, os orcs dele têm Investida enquanto ele tiver uma arma equipada. Vale até o fim da luta.', crown: ['A coroa se parte!', 'O rei está acuado!'], hordeKw: { tribe: 'orc', kw: 'Investida', fase: 1 }, conta: side => (side.fase ? '!' : limite(side, 1)), dorme: side => !side.fase || !side.weapon },
  javali: { name: 'O Rei Não Cai', icon: '🐗', text: 'Quando a vida dele chega a 0, ele se levanta como um javali, com 15 de vida, e você compra 2 cartas. As presas dele não quebram, e com elas os orcs continuam com Investida.', secret: true, rise: 15 },
};
