// E-Ghoul: os três baralhos, as recompensas, as especiais e as fichas. Efeitos e números de K (docs/e-ghoul-decisoes.md).
//   Removida do descarte: sai até o fim da luta. Não é descartar. Quem invoca a si mesma ao ser removida some ao morrer.
//   fim(g, cartas): o que acontece depois que o jogador escolheu as cartas pedidas com "por" (ver pede, em engine/battle/effects.js).
import { campo, criatura, magia } from './helpers.js';

const marca = (extra, cards) => Object.fromEntries(Object.entries(cards).map(([id, c]) => [id, { ...extra, ...c }]));
const inimigas = g => g.theirs().map(c => c.uid);

export const eghoul = {
  // ---------- Fichas ----------
  fantasminha: criatura('Fantasminha', '👻', 0, 1, 1, { token: true }),
  aparicao: criatura('Aparição', '👻', 2, 2, 2, { token: true }),
  petisco: magia('Petisco', '🦴', 1, 'Ao jogar ou ao ser removido do descarte: uma criatura sua aleatória recebe +1/+1.', { kw: ['Do Além'], token: true, needsAlly: 1, play: g => g.buff(g.randomAlly(), 1, 1), onRemoved: g => { if (g.mine().length) g.buff(g.randomAlly(), 1, 1); } }),
  furao: criatura('Furão', '🦦', 3, 3, 3, { token: true, kw: ['Do Além', 'Investida'], text: 'Ao ser removido do descarte: é invocado.', onRemoved: g => g.riseRemoved() }),

  // ---------- Baralho 1: Visualizou e Sumiu ----------
  contatinho: criatura('Contatinho', '💬', 1, 2, 2, { arch: 'ghosting', text: 'Ao entrar: descarte 1 carta. Ao descartar: cause 1 de dano a um inimigo aleatório.', onEnter: g => g.discard(), onDiscard: g => g.damage(g.randomFoe(), 1) }),
  // ameaca: quanto o inimigo simulado soma ao valor desta criatura na hora de escolher um alvo
  namorado_vampiro: criatura('Namorado Vampiro', '🧛', 1, 1, 2, { arch: 'ghosting', ameaca: 4, text: 'Uma vez por turno, quando você descarta uma carta, recebe +1/+1.', onMyDiscard: g => { if (g.once()) g.buff(g.self, 1, 1); } }),
  tres_manha: magia('Três da Manhã', '🌃', 1, 'Revirar. A carta escolhida custa 1 a menos neste turno.', { arch: 'ghosting', play: g => g.rummage({ menos: 1 }) }),
  bloqueado: magia('Bloqueado', '🚫', 2, 'Ao jogar ou descartar: cause 3 de dano a uma criatura e compre 1 carta.', { arch: 'ghosting', target: ['criatura'], play: g => { g.damage(g.targets[0], 3); g.draw(1); }, onDiscard: g => g.pickFoe({ compra: 1 }) }),
  ex_ghost: criatura('Ex Ghost', '👻', 2, 2, 3, { arch: 'ghosting', text: 'Ao descartar: invoque um Fantasminha 1/1.', onDiscard: g => g.summon('fantasminha') }),
  bff: criatura('BFF', '💅', 3, 3, 3, { arch: 'ghosting', text: 'Ao entrar: descarte 1 carta. Compre 1 carta.', onEnter: g => g.discard({ compra: 1 }) }),
  textao: magia('Textão', '📝', 3, 'Cause 3 de dano a um inimigo aleatório. Embaralhe no seu baralho 5 cartas aleatórias do seu descarte.', { arch: 'ghosting', play: g => { g.damage(g.randomFoe(), 3); g.recycle(5); } }),

  // ---------- Baralho 2: Recaída. onRevive: "Se for invocado do descarte" ----------
  ...marca({ inicial: 'eghoul', arch: 'recaida' }, {
    story_apagado: magia('Story Apagado', '🗑️', 1, 'Descarte 1 carta. Compre 1 carta.', { play: g => g.discard({ compra: 1 }) }),
    ex_nerd: criatura('Ex Nerd', '🤓', 1, 1, 2, { kw: ['Do Além'], text: 'Se for invocado do descarte, gere na sua mão uma magia aleatória da E-Ghoul.', onRevive: g => g.giveSpell(['eghoul']) }),
    amiga_falsa: criatura('Amiga Falsa', '🐍', 2, 2, 3, { text: 'Ao entrar: descarte 1 carta. Se for uma criatura, recebe +1/+1.', onEnter: g => g.discard({ por: 'amiga_falsa' }), fim: (g, [c]) => { if (c && g.def(c).type === 'criatura') g.buff(g.self, 1, 1); } }),
    crush_zumbi: criatura('Crush Zumbi', '🧟', 3, 3, 3, { kw: ['Do Além'], text: 'Se for invocado do descarte, recebe +1/+2.', onRevive: g => g.buff(g.self, 1, 2) }),
    saudade: magia('Saudade', '💌', 3, 'Invoque do seu descarte uma criatura de custo 5 ou menos, entre 3 sorteadas.', { needsSpace: true, needsPile: { criatura: true, max: 5 }, play: g => g.callBack({ max: 5 }) }),
    ex_academia: criatura('Ex da Academia', '🏋️', 5, 5, 6, { kw: ['Do Além', 'Atropelar'], text: 'Se for invocado do descarte, tem Investida.', onRevive: g => g.temp(g.self, 0, 'Investida') }),
    ex_toxico: criatura('Ex Tóxico', '☣️', 5, 5, 5, { kw: ['Do Além'], text: 'Se for invocado do descarte, cause 2 de dano a todas as criaturas inimigas.', onRevive: g => g.damageMany(inimigas(g), 2) }),
  }),

  // ---------- Baralho 3: Cemitério de Pets ----------
  ...marca({ inicial: 'eghoul', arch: 'pets', terceiro: true }, {
    pega: magia('Pega!', '🎾', 1, 'Coloque 2 Cachorrinhos no seu descarte. Embaralhe 1 no seu baralho.', { play: g => { g.bury(['cachorrinho', 'cachorrinho']); g.shuffleIn('cachorrinho', 1); } }),
    cachorrinho: criatura('Cachorrinho', '🐶', 2, 2, 2, { kw: ['Do Além'], text: 'Ao entrar: descarte 1 carta. Ao ser removido do descarte: é invocado e causa 1 de dano a todos os inimigos. Uma vez por luta.', onEnter: g => g.discard(), onRemoved: g => { g.riseRemoved(); g.hitAll(1); } }),
    ursinho_suspeito: criatura('Ursinho Suspeito', '🧸', 2, 1, 4, { text: 'No início do seu turno, remova 1 carta do seu descarte.', onTurnStart: g => g.removeCards({ n: 1 }) }),
    hamster_imortal: criatura('Hamster Imortal', '🐹', 2, 2, 3, { text: 'Ao entrar: remova até 2 cartas do seu descarte. Recebe +1/+1 para cada uma.', onEnter: g => g.removeCards({ n: 2, min: 0, por: 'hamster_imortal' }), fim: (g, l) => { if (l.length) g.buff(g.self, l.length, l.length); } }),
    uivo_solitario: campo('Uivo Solitário', '🌕', 2, 'Por 3 turnos: no fim do seu turno, remova 1 carta do seu descarte e cause 1 de dano a todos os inimigos.', { turns: 3, onClose: g => g.removeCards({ n: 1, por: 'uivo_solitario' }), fim: g => g.hitAll(1) }),
    caramelo: criatura('Caramelo Desenterrado', '🐕', 3, 3, 3, { text: 'Ao entrar: se você removeu uma carta do descarte neste turno, destrua uma criatura inimiga.', onEnter: g => { if (g.side.turn.removeu) g.pickFoe({ efeito: 'destruir', por: 'caramelo' }); } }),
    poodle_inferno: criatura('Poodle do Inferno', '🐩', 4, 3, 4, { text: 'Ao entrar: remova até 3 cartas do seu descarte. Cause 1 de dano a todas as criaturas inimigas para cada uma.', onEnter: g => g.removeCards({ n: 3, min: 0, por: 'poodle_inferno' }), fim: (g, l) => { if (l.length) g.damageMany(inimigas(g), l.length); } }),
    hora_racao: magia('Hora da Ração', '🥣', 4, 'Remova 2 cartas do seu descarte. Destrua 2 criaturas inimigas aleatórias.', { needsPile: { n: 2 }, needsFoeCreature: true, play: g => g.removeCards({ n: 2, por: 'hora_racao' }), fim: g => g.destroyMany(g.sampleCreatures(2)) }),
  }),

  // ---------- Recompensas: Ghosting ----------
  ...marca({ arch: 'ghosting' }, {
    indireta: magia('Indireta', '💅', 1, 'Cause 2 de dano a uma criatura. Se você descartou uma carta neste turno, cause 4.', { target: ['criatura'], play: g => g.damage(g.targets[0], g.side.turn.descartou ? 4 : 2) }),
    ex_insistente: criatura('Ex Insistente', '📲', 1, 1, 2, { text: 'Ao descartar: no fim do turno, volta para a sua mão.', onDiscard: g => g.returnLater() }),
    mensagem_repetida: magia('Mensagem Repetida', '🔁', 3, 'Descarte 1 carta. O Ao descartar dela ativa duas vezes.', { play: g => g.discard({ dobra: true }) }),
    vacuo: magia('Deixou no Vácuo', '🕳️', 2, 'Ao jogar ou descartar: uma criatura inimiga perde o próximo ataque.', { target: ['inimiga'], play: g => g.distract(g.targets[0]), onDiscard: g => g.pickFoe({ efeito: 'vacuo' }) }),
    fantasma_espiao: criatura('Fantasma Espião', '🕵️', 3, 2, 4, { text: 'Uma vez por turno, quando você descarta uma carta, cause 1 de dano a 2 criaturas inimigas aleatórias.', onMyDiscard: g => { if (g.theirs().length && g.once()) g.damageMany(g.sampleCreatures(2), 1); } }),
    amiga_gotica: criatura('Amiga Gótica', '🖤', 4, 3, 4, { text: 'Ao entrar: descarte 1 carta. Invoque uma Aparição 2/2.', onEnter: g => { g.discard(); g.summon('aparicao'); } }),
  }),

  // ---------- Recompensas: Recaída ----------
  ...marca({ arch: 'recaida', novo: true }, {
    cupido_demitido: criatura('Cupido Demitido', '💘', 2, 2, 3, { text: 'Ao entrar: descarte sua carta de maior custo. Recebe +1/+1.', onEnter: g => { const c = [...g.side.hand].sort((x, y) => g.def(y).cost - g.def(x).cost)[0]; if (c && g.discardCard(c.uid)) g.buff(g.self, 1, 1); } }),
    dar_um_tempo: magia('Dar um Tempo', '⏳', 3, 'Uma criatura sua em campo vai para o descarte e é invocada de lá na hora, com a vida cheia.', { target: ['aliada'], play: g => g.refresh(g.targets[0]) }),
    liga_ex: magia('Liga dos Ex', '🤝', 3, 'Invoque do seu descarte duas criaturas de custo 2 ou menos, entre 3 sorteadas.', { needsSpace: true, needsPile: { criatura: true, max: 2 }, play: g => g.callBack({ n: 2, max: 2 }) }),
    ex_musico: criatura('Ex Músico', '🎸', 4, 4, 4, { kw: ['Do Além'], text: 'Se for invocado do descarte, compre 1 carta.', onRevive: g => g.draw(1) }),
    ex_ciumento: criatura('Ex Ciumento', '😠', 4, 3, 5, { kw: ['Do Além'], text: 'Se for invocado do descarte, destrua a criatura inimiga com menos vida.', onRevive: g => { const c = g.theirs().filter(x => x.hp > 0).sort((x, y) => x.hp - y.hp)[0]; if (c) g.destroy(c.uid); } }),
    ex_cidade: criatura('Ex de Outra Cidade', '🧳', 2, 2, 2, { text: 'Ao entrar: coloque no seu descarte duas criaturas aleatórias que tenham "Se for invocado do descarte".', onEnter: g => { const a = g.oneOf(QUE_VOLTAM); g.bury([a, g.oneOf(QUE_VOLTAM.filter(id => id !== a))]); } }),
  }),

  // ---------- Recompensas: Pets ----------
  ...marca({ arch: 'pets', terceiro: true }, {
    peixinho: criatura('Peixinho da Descarga', '🐟', 1, 1, 2, { kw: ['Do Além'], text: 'Ao ser removido do descarte: compre 1 carta.', onRemoved: g => g.draw(1) }),
    pacote_petisco: magia('Pacote de Petisco', '🦴', 1, 'Coloque 2 Petiscos no seu descarte. Ao ser removido, cada um dá +1/+1 a uma criatura sua aleatória.', { play: g => g.bury(['petisco', 'petisco']) }),
    fingir_morto: magia('Fingir de Morto', '🙃', 2, 'Remova 1 carta do seu descarte. Cause a uma criatura dano igual ao custo dela mais 1.', { target: ['criatura'], needsPile: { n: 1 }, play: g => g.removeCards({ n: 1, por: 'fingir_morto', targets: g.targets }), fim: (g, [c]) => { if (c) g.damage(g.targets[0], g.def(c).cost + 1); } }),
    jabuti: criatura('Jabuti Preguiçoso', '🐢', 3, 1, 6, { text: 'Uma vez por turno, quando você remove uma carta do seu descarte, restaure 2 de vida.', onMyRemove: g => { if (g.once()) g.heal(2); } }),
    coelha_zumbi: criatura('Coelha Zumbi', '🐰', 3, 2, 3, { kw: ['Ímpeto'], text: 'Ao entrar: você e o inimigo descartam 1 carta.', onEnter: g => { g.discard(); g.foeDiscard(1); } }),
    cria_devorador: criatura('Cria de Devorador de Mentes', '🐙', 4, 3, 4, { text: 'Ao entrar: remova até 2 cartas do seu descarte. O inimigo descarta 1 carta aleatória para cada uma.', onEnter: g => g.removeCards({ n: 2, min: 0, por: 'cria_devorador' }), fim: (g, l) => { g.foeDiscard(l.length); } }),
  }),

  // ---------- Recompensas: Red Flag ----------
  ...marca({ arch: 'redflag' }, {
    mudar_ele: magia('Eu Consigo Mudar Ele', '🛠️', 1, 'Uma criatura sua recebe +3/+3. Embaralhe 1 carta da sua mão no baralho.', { target: ['aliada'], play: g => { g.buff(g.targets[0], 3, 3); g.shuffleHand(); } }),
    bad_boy: criatura('Bad Boy de Dragão', '🏍️', 2, 4, 5, { vaiEmbora: true, text: 'Depois de causar dano, vai para o seu descarte.' }),
    primeira_mordida: magia('Amor à Primeira Mordida', '🫦', 2, 'Cause 5 de dano a uma criatura. Descarte 1 carta.', { target: ['criatura'], play: g => { g.damage(g.targets[0], 5); g.discard(); } }),
    poeta_maldito: criatura('Poeta Maldito', '🥀', 3, 3, 5, { text: 'No fim do seu turno, a carta do topo do seu baralho vai para o descarte.', onTurnEnd: g => g.mill() }),
    casamento_relampago: magia('Casamento Relâmpago', '💍', 3, 'Descarte a sua mão. Compre 3 cartas.', { play: g => { g.discardHand(); g.draw(3); } }),
    dragao_possessivo: criatura('Dragão Possessivo', '🐉', 6, 7, 8, { kw: ['Ímpeto', 'Atropelar'], text: 'Ao entrar: descarte a sua mão.', onEnter: g => g.discardHand() }),
  }),

  // ---------- Recompensas: Exposed ----------
  ...marca({ arch: 'exposed' }, {
    print_vazado: magia('Print Vazado', '📸', 2, 'O inimigo descarta 1 carta aleatória. Gere uma cópia dela na sua mão.', { needsFoeHand: true, play: g => { const [c] = g.foeDiscard(1); if (c) g.give(c.id); } }),
    fofoqueira: criatura('Fofoqueira da Torre', '🗣️', 2, 2, 3, { text: 'Ao entrar: escolha 1 carta do descarte do inimigo. Ela vai para o seu descarte.', onEnter: g => g.gossip() }),
    detetive: criatura('Detetive Particular', '🔍', 3, 2, 4, { text: 'No início do seu turno, a carta do topo do baralho do inimigo vai para o descarte dele. Se for uma criatura, recebe +1/+1.', onTurnStart: g => { const c = g.millFoe(); if (c && g.def(c).type === 'criatura') g.buff(g.self, 1, 1); } }),
    dossie: magia('Dossiê Completo', '🗂️', 3, 'Cause a um inimigo 1 de dano para cada 2 cartas no descarte do inimigo, até 6.', { target: ['inimigo'], needsPile: { n: 2, dele: true }, play: g => g.damage(g.targets[0], Math.min(6, Math.floor(g.foePile() / 2))) }),
    apedrejamento: campo('Apedrejamento', '🪨', 3, 'Por 3 turnos: no fim do turno do inimigo, ele descarta 1 carta aleatória. Se não tiver, sofre 2 de dano.', { turns: 3, onFoeEnd: g => { if (!g.foeDiscard(1).length) g.damage(g.foeHero, 2); } }),
    agora_meu: magia('Agora é Meu!', '🫳', 4, 'Invoque do seu lado uma criatura de custo 4 ou menos do descarte do inimigo, entre 3 sorteadas.', { needsSpace: true, needsPile: { criatura: true, max: 4, dele: true }, play: g => g.callBack({ max: 4, dele: true }) }),
  }),

  // ---------- Especiais ----------
  ...marca({ special: 'eghoul' }, {
    casa_assombrada: campo('Casa Assombrada', '🏚️', 3, 'Por 3 turnos: as cartas que você Revirar custam 2 a menos, e Revirar mostra 1 opção a menos.', { turns: 3, rummageSaving: 2, rummageLess: 1 }),
    ex_vampiro: criatura('Ex Vampiro', '🧛', 3, 4, 2, { kw: ['Investida'], text: 'Uma vez por luta, ao morrer, descarte 1 carta para invocá-lo de novo.', onDeath: g => { const k = 'ex_vampiro' + g.self; if (g.side.once[k] || !g.side.hand.length || !g.inDiscard()) return; g.side.once[k] = true; g.discard({ por: 'ex_vampiro' }); }, fim: (g, [c]) => { if (c) g.fromPile(g.self); } }),
    mais_uma_vez: magia('Mais uma Vez!', '🎤', 3, 'Escolha 2 cartas do seu descarte. Gere uma cópia de uma na sua mão e uma cópia da outra no descarte.', { needsPile: { n: 2 }, play: g => g.copyPile(['mao', 'descarte']) }),
    rainha_drama: criatura('Rainha do Drama', '👑', 4, 3, 5, { dobraDescarte: true, text: 'Uma vez por turno, um Ao descartar seu ativa duas vezes.' }),
    sumi_vida: magia('Sumi da Sua Vida', '💨', 4, 'Ao jogar ou ao ser removida do descarte: destrua uma criatura inimiga aleatória.', { kw: ['Do Além'], terceiro: true, needsFoeCreature: true, play: g => g.destroy(g.randomFoeCreature()), onRemoved: g => g.destroy(g.randomFoeCreature()) }),
    noiva_carnical: criatura('Noiva Carniçal', '👰', 5, 4, 4, { text: 'Ao entrar: invoque do seu descarte duas criaturas de custo 3 ou menos, entre 3 sorteadas.', onEnter: g => g.callBack({ n: 2, max: 3 }) }),
    cerberuszinho: criatura('Cerberuszinho', '🐕‍🦺', 5, 5, 5, { terceiro: true, kw: ['Do Além', 'Investida'], text: 'Ao ser removido do descarte: é invocado e causa 3 de dano a um inimigo aleatório, duas vezes. Ao morrer: coloque uma cópia dele no seu descarte. A cópia não deixa outra.', onRemoved: g => { g.riseRemoved(); for (let i = 0; i < 2; i++) g.damage(g.randomFoe(), 3); }, onDeath: (g, c) => { if (!c.copia) g.bury(['cerberuszinho'], { copia: true }); } }),
    baile_mortos: magia('Baile dos Mortos', '🪩', 6, 'Encha a sua mesa com criaturas aleatórias do seu descarte.', { needsSpace: true, needsPile: { criatura: true }, play: g => g.fillFromPile() }),
  }),
};
const QUE_VOLTAM = Object.keys(eghoul).filter(id => eghoul[id].onRevive);
