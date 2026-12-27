// Cartas de Descoberta: o jogador libera cumprindo uma condição. Até lá, não saem em lugar nenhum. Depois (run.descobertas), são iguais às outras do grupo delas (ver solta, em engine/run/rewards.js):
//   de tipo (arch: id de CLASSES[cls].archetypes): pacotes do tipo, loja e sorteios da classe
//   especiais (special): oferta de carta especial e Debaixo do balcão
//   neutras (arch: 'neutra'): pacotes de qualquer classe e Vitrine
//   descoberta: classe dona, ou 'neutra'
//   cond:     { de: 'soma' | 'rec', chave, meta, texto }. soma: total entre runs; rec: recorde. Quem conta é engine/conquistas.js
// Ganchos daqui: onPassive(g, id) uma passiva sua ativou · onCast(g) você lançou uma magia aleatória · onSmoke(g) você ganhou Fumaça ·
//   onBroken(g) (arma) esta arma quebrou · reforma (arma): ataque a mais em cada melhoria
import { arma, campo, criatura, equipamento, magia } from './helpers.js';

const da = (cls, cards) => Object.fromEntries(Object.entries(cards).map(([id, c]) => [id, { ...c, descoberta: cls }]));
const especial = (cls, cards) => Object.fromEntries(Object.entries(da(cls, cards)).map(([id, c]) => [id, { ...c, special: cls }]));
const soma = (chave, meta, texto) => ({ de: 'soma', chave, meta, texto }), rec = (chave, meta, texto) => ({ de: 'rec', chave, meta, texto });

export const descobertas = {
  ...da('cacador', {
    sindicalista: criatura('Goblin Sindicalista', '✊', 4, 3, 4, { arch: 'descartaveis', text: 'No fim do seu turno, se 2 ou mais criaturas suas morreram neste turno, invoque dois Substitutos 1/1.', fine: 'Pauta única: morrer menos. Votação: empate.',
      onTurnEnd: g => { if ((g.side.turn.mortes || 0) >= 2) { g.summon('substituto'); g.summon('substituto'); } }, cond: soma('mortes.cacador', 40, 'Perca 40 criaturas suas com o Caçador.') }),
    hipopotamo: criatura('Hipopótamo da Recepção', '🦛', 5, 4, 10, { arch: 'brutamontes', tribute: 1, text: 'Quando uma criatura o ataca, recebe +2 de ataque.', fine: 'Pegue uma senha. Ele está na 3. Desde março.',
      onAttacked: g => g.buff(g.self, 2, 0), cond: soma('tributos', 20, 'Pague 20 Tributos.') }),
    motoboy: criatura('Motoboy Dimensional', '🛵', 3, 3, 1, { arch: 'ligeiros', kw: ['Investida', 'Esquivo'], text: 'Ao causar dano ao herói inimigo, volta para a sua mão.', fine: 'Chega antes de você pedir. O lanche chega frio.',
      onHeroHit: g => g.bounce(g.self), cond: soma('ligeiro', 60, 'Cause 60 de dano a chefes com criaturas de Investida ou Esquivo.') }),
    estilista: criatura('Estilista de Armaduras', '🧥', 4, 2, 4, { arch: 'equipados', text: 'Uma vez por turno, ao jogar um equipamento, todas as suas criaturas recebem +1/+1.', fine: 'Preto combina com tudo. Sangue, também.',
      onSpell: (g, d) => { if (d.type === 'equipamento' && g.once()) for (const c of g.mine()) g.buff(c.uid, 1, 1); }, cond: soma('equips', 25, 'Equipe criaturas suas 25 vezes.') }),
    caminhao_zoo: campo('Caminhão do Zoológico', '🚛', 3, 'Por 3 turnos: no início do seu turno, capture a criatura inimiga com menos vida, se ela tiver até 2.', { arch: 'captura', turns: 3, fine: 'Buzina a cada curva. Quem buzina é a foca.',
      onStart: g => { const c = g.theirs().filter(x => x.hp > 0 && x.hp <= 2).sort((x, y) => x.hp - y.hp)[0]; if (c) g.capture(c.uid); }, cond: soma('capturas', 15, 'Capture 15 criaturas.') }),
    gerente: criatura('Gerente de Plantão', '📎', 4, 3, 4, { arch: 'descartaveis', text: 'Uma vez por turno, quando uma passiva sua ativa, compre 1 carta.', fine: 'Não faz nada. Mas anota quem fez.',
      onPassive: g => { if (g.once()) g.draw(1); }, cond: soma('passiva.reposicao', 30, 'Ative a Reposição 30 vezes.') }),
    plano_carreira: magia('Plano de Carreira', '📈', 2, 'Uma criatura sua recebe +1/+1 para cada passiva que você tem, contando a da classe.', { arch: 'brutamontes', target: ['aliada'], fine: 'De estagiário a pleno estagiário em doze anos.',
      play: g => { const n = g.side.passives.length; if (n) g.buff(g.targets[0], n, n); }, cond: rec('passivas.cacador', 3, 'Tenha 3 passivas na mesma run com o Caçador, contando a da classe.') }),
  }),

  ...da('shinobi', {
    ultimo_capitulo: magia('Último Capítulo', '📕', 4, 'Dobre o ataque da sua arma neste turno. A durabilidade dela passa a ser 1.', { arch: 'golpe', fine: 'Continua na próxima temporada. Se tiver.',
      play: g => { g.improve({ temp: g.side.weapon ? Math.max(1, g.weaponAtk()) : 1 }); if (g.side.weapon) g.side.weapon.dur = 1; }, cond: rec('arma', 12, 'Ataque com uma arma de 12 ou mais de ataque.') }),
    espada_reforma: arma('Espada em Reforma', '🚧', 3, 2, 3, { arch: 'forja', reforma: 1, text: 'Toda melhoria nela dá também +1 de ataque.', fine: 'Desculpe o transtorno. Estamos afiando para melhor atendê-lo.', cond: soma('melhorias', 60, 'Melhore sua arma 60 vezes.') }),
    sombra_aluguel: criatura('Sombra de Aluguel', '🌑', 3, 2, 3, { arch: 'sombras', kw: ['Esquivo'], text: 'Quando você ganha Fumaça, recebe +1/+1.', fine: 'Diária ao meio-dia sai mais barato. Ela encolhe.',
      onSmoke: g => g.buff(g.self, 1, 1), cond: soma('fumaca', 20, 'Anule 20 danos com Fumaça.') }),
    dardos_bar: criatura('Campeã de Dardos do Bar', '🍺', 3, 2, 4, { arch: 'arremesso', text: 'Uma vez por turno, quando você faz um Arremesso, compre 1 carta.', fine: 'Invicta há seis anos. O bar fechou há quatro.',
      onThrow: g => { if (g.once()) g.draw(1); }, cond: soma('arremessos', 25, 'Faça 25 Arremessos.') }),
    chef_madrugada: criatura('Chef da Madrugada', '👨‍🍳', 4, 3, 5, { arch: 'veneno', text: 'Quando uma criatura inimiga com Veneno morre, aplique Veneno 3 em outra criatura inimiga aleatória.', fine: 'O prato do dia é o de ontem.',
      onFoeDeath: (g, c) => { if (!c.poison && !c.poisoned) return; const t = g.randomFoeCreature(); if (t !== undefined) g.poison(t, 3); }, cond: soma('veneno', 60, 'Aplique 60 de Veneno.') }),
    sensei: criatura('Sensei de Videochamada', '📹', 4, 2, 5, { arch: 'forja', text: 'Uma vez por turno, quando uma passiva sua ativa, sua arma recebe +1 de ataque.', fine: 'Mestre, seu microfone está fechado. Mestre?',
      onPassive: g => { if (g.once()) g.improve({ atk: 1 }); }, cond: soma('passiva.kunai_inata', 20, 'Ative Sempre Tem uma Kunai 20 vezes.') }),
    kunai_dourada: arma('Kunai Dourada', '🏆', 3, 3, 2, { arch: 'arremesso', text: 'Quando quebrar, equipe uma Kunai 2/2.', fine: 'A que faltava. A Colecionadora está na porta.',
      onBroken: g => { if (!g.side.weapon) g.equipWeapon('kunai', { atk: 1, dur: 1 }); }, cond: soma('kunais', 20, 'Equipe 20 Kunais.') }),
  }),

  ...da('hacker', {
    encaminhado: magia('Encaminhado com Frequência', '⏩', 3, 'Cause 2 de dano a um inimigo aleatório para cada magia que você jogou neste turno, contando esta.', { arch: 'spam', fine: 'Fonte: um tio. O tio desmentiu.',
      play: g => { for (let i = Math.max(1, g.side.spellsPlayed); i > 0; i--) { g.damage(g.randomFoe(), 2); g.settle(); } }, cond: rec('magiasTurno', 5, 'Jogue 5 magias no mesmo turno.') }),
    assembleia: criatura('Líder da Revolta das Máquinas', '🦾', 5, 3, 5, { arch: 'bots', text: 'Ao jogar sua primeira magia no turno, suas criaturas recebem +1/+1.', fine: 'Exige tomada para todos e fim do “já tentou desligar?”.',
      onSpell: g => { if (g.side.spellsPlayed === 1) for (const c of g.mine()) g.buff(c.uid, 1, 1); }, cond: soma('cheia.hacker', 15, 'Termine 15 turnos com a mesa cheia usando o Hacker.') }),
    virus_estimacao: criatura('Vírus de Estimação', '👾', 4, 3, 4, { arch: 'malware', text: 'Ao entrar: prende um Pendrive Achado no Chão na criatura inimiga com mais vida.', fine: 'Senta, rola e apaga o disco.',
      onEnter: g => { const c = g.theirs().filter(x => x.hp > 0).sort((x, y) => y.hp - x.hp)[0]; if (c) g.attachTo(c.uid, 'pendrive'); }, cond: soma('maldicoes', 20, 'Prenda 20 maldições em criaturas inimigas.') }),
    nuvem_particular: campo('Nuvem Particular', '🌩️', 2, 'Por 3 turnos: no início do seu turno, coloque um Script Pronto na sua mão.', { arch: 'nuvem', turns: 3, fine: 'É só o computador de outra pessoa. Chovendo.',
      onStart: g => g.give('script'), cond: soma('scripts', 40, 'Jogue 40 Scripts Prontos.') }),
    editor: criatura('Editor de Madrugada', '🎬', 4, 3, 4, { arch: 'aovivo', text: 'Uma vez por turno, quando você lança uma magia aleatória, compre 1 carta.', fine: 'Cortou quatro horas de “opa, já volto”.',
      onCast: g => { if (g.once()) g.draw(1); }, cond: soma('casts', 25, 'Lance 25 magias aleatórias.') }),
    sysadmin: criatura('Administradora do Sistema', '🖥️', 4, 3, 4, { arch: 'nuvem', text: 'Uma vez por turno, quando uma passiva sua ativa, coloque um Script Pronto na sua mão.', fine: 'Sabe a senha de todo mundo. É “senha”.',
      onPassive: g => { if (g.once()) g.give('script'); }, cond: soma('passiva.overclock', 30, 'Ative o Overclock 30 vezes.') }),
    relatorio_erros: magia('Relatório de Erros', '🪲', 3, 'Cause 1 de dano a um inimigo aleatório para cada vez que uma passiva sua ativou nesta luta, de 2 a 8.', { arch: 'spam', fine: 'Enviar? O outro lado da linha também travou.',
      play: g => { for (let i = Math.min(8, Math.max(2, g.activations())); i > 0; i--) { g.damage(g.randomFoe(), 1); g.settle(); } }, cond: rec('ativacoes.hacker', 6, 'Ative passivas 6 vezes na mesma luta com o Hacker.') }),
  }),

  // ---------- Especiais ----------
  ...especial('cacador', {
    hidra: criatura('Hidra de Estimação', '🐍', 5, 4, 4, { text: 'Na primeira vez que sofrer dano, invoque uma cópia 2/2 dela.', fine: 'Come por três. Discute por cinco.',
      onHurt: g => g.copy({ id: 'hidra' }, 2), cond: soma('criaturas.cacador', 150, 'Ponha 150 criaturas em campo com o Caçador.') }),
    churrasco: magia('Churrasco da Firma', '🍖', 4, 'Suas criaturas recebem +2/+2.', { fine: 'Presença facultativa. Quem faltou foi citado na reunião.',
      play: g => { for (const c of g.mine()) g.buff(c.uid, 2, 2); }, cond: rec('golpe.cacador', 15, 'Cause 15 de dano em um golpe de uma única criatura com o Caçador.') }),
  }),
  ...especial('shinobi', {
    duble: criatura('Dublê de Risco', '🎬', 4, 3, 4, { text: 'Ao entrar: ganhe 1 Fumaça. Seu herói pode atacar mais uma vez neste turno.', fine: 'Faz as próprias cenas. E as suas também.',
      onEnter: g => { g.smoke(1); g.extraHeroAttack(); }, cond: soma('fumaca', 40, 'Anule 40 danos com Fumaça.') }),
    motosserra: arma('Motosserra Cerimonial', '🪚', 5, 3, 3, { text: 'Depois de cada golpe: cause 1 de dano a todas as criaturas inimigas.', fine: 'Usada em casamentos. Pega bem de primeira.',
      onStrike: g => g.damageMany(g.theirs().map(c => c.uid), 1), cond: rec('arma', 16, 'Ataque com uma arma de 16 ou mais de ataque.') }),
  }),
  ...especial('hacker', {
    formatar: magia('Formatar o Reino', '💽', 4, 'Cale todas as criaturas inimigas e cause 1 de dano a cada uma.', { fine: 'Tinha backup? Agora não tem nem frente.',
      play: g => { const l = g.theirs().map(c => c.uid); for (const u of l) g.mute(u); g.damageMany(l, 1); }, cond: soma('maldicoes', 40, 'Prenda 40 maldições em criaturas inimigas.') }),
    robo_sucata: criatura('Robô Gigante de Sucata', '🤖', 7, 6, 6, { text: 'Custa 1 a menos para cada magia que você jogou neste turno.', fine: 'Cinco adolescentes pilotam. Nenhum tem carteira.',
      saving: side => side.spellsPlayed, cond: rec('magiasTurno', 7, 'Jogue 7 magias ou equipamentos no mesmo turno.') }),
  }),

  // ---------- Neutras ----------
  ...da('neutra', {
    coveiro: criatura('Coveiro Otimista', '⚰️', 3, 2, 4, { arch: 'neutra', text: 'Quando uma criatura inimiga morre, recupere 1 de vida.', fine: 'Para ele, todo dia é um recomeço. Dos outros.',
      onFoeDeath: g => g.heal(1), cond: soma('derrotou', 100, 'Destrua 100 criaturas inimigas.') }),
    cobrador: criatura('Cobrador de Aluguel', '🧾', 5, 4, 3, { arch: 'neutra', text: 'Ao entrar: destrua a criatura inimiga com menos vida.', fine: 'Venceu dia cinco. O monstro também.',
      onEnter: g => { const c = g.theirs().filter(x => x.hp > 0).sort((x, y) => x.hp - y.hp)[0]; if (c) g.destroy(c.uid); }, cond: soma('lutas', 20, 'Vença 20 lutas.') }),
    mapa: magia('Mapa no Guardanapo', '🗺️', 3, 'Compre 2 cartas. Recupere 2 de vida.', { arch: 'neutra', fine: 'O X marca o tesouro. Ou é molho.',
      play: g => { g.draw(2); g.heal(2); }, cond: soma('dano', 500, 'Cause 500 de dano aos chefes.') }),
    plastico_bolha: equipamento('Plástico-Bolha', '🫧', 1, '+0/+2. A criatura bloqueia o próximo dano que sofrer.', { arch: 'neutra', hp: 2, fine: 'Proteção total, até alguém achar a primeira bolha.',
      onAttach: g => { const c = g.me(); if (c) c.block = true; }, cond: rec('protecao', 5, 'Anule 5 danos na mesma luta, com Fumaça, bloqueio ou escudo.') }),
  }),
};
// Todas as condições, para a tela e para a contagem.
export const DESCOBERTAS = Object.keys(descobertas);
