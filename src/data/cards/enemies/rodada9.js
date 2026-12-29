import { t } from '../../../idiomas/index.js';
import { campo, criatura, equipamento, magia } from '../helpers.js';

const uids = l => l.filter(c => c.hp > 0).map(c => c.uid);
const inverteTodas = g => { for (const u of uids(g.theirs())) g.invert(u); };

export const rodada9 = {
  // Centauro ao Contrário
  peixe_pernas: criatura('Peixe com Pernas', '🐟', 1, 1, 3, { text: 'No início de cada turno seu: inverte o ataque e a vida.', onTurnStart: g => g.invert(g.self), fine: 'Aprendeu a andar. Não achou para onde.' }),
  potro: criatura('Potro Confuso', '🐴', 1, 2, 1, { text: 'Ao morrer: Inverta uma criatura inimiga aleatória.', onDeath: g => { if (uids(g.theirs()).length) g.invert(g.randomFoeCreature()); }, fine: 'Relincha com sotaque.' }),
  cambalhota: magia('Cambalhota', '🤸', 1, 'Inverta uma criatura aliada. Compre 1 carta.', { target: ['aliada'], ai: 'inverter', fine: 'Caiu de pé. Nas mãos.', play: g => { g.invert(g.targets[0]); g.draw(1); } }),
  morcego_pe: criatura('Morcego em Pé', '🦇', 2, 2, 2, { kw: ['Esquivo'], fine: 'A família não fala dele.' }),
  tartaruga_barriga: criatura('Tartaruga de Barriga pra Cima', '🐢', 2, 1, 6, { fine: 'Está ótima. Não ajude.' }),
  do_avesso: equipamento('Vestiu do Avesso', '👕', 2, 'Maldição: quando a criatura ataca, ela sofre 2 de dano.', { target: ['inimiga'], ai: 'maldicao', onWearerAttack: g => g.damage(g.self, 2), fine: 'O espinho era do lado de fora.' }),
  cavalo_gente: criatura('Cavalo Montado em Gente', '🐎', 3, 4, 2, { kw: ['Investida'], fine: 'Pediu para trocar só um pouquinho.' }),
  ferradura: magia('Ferradura na Testa', '🧲', 3, 'Cause 3 de dano a uma criatura, ou 6 se ela tiver mais ataque que vida.', { target: ['inimiga'], ai: 'remover', dmg: 3, dmgOn: (atk, hp) => (atk > hp ? 6 : 3), fine: 'Dá sorte. Para quem joga.', play: g => { const c = g.theirs().find(x => x.uid === g.targets[0]); if (c) g.damage(c.uid, g.atk(c) > c.hp ? 6 : 3); } }),
  tras_frente: magia('Ler de Trás pra Frente', '📖', 3, 'Compre 2 cartas.', { ai: 'comprar', fine: 'Já sabe o fim. Agora quer saber o começo.', play: g => g.draw(2) }),
  lobisomem: criatura('Lobisomem de Dia', '🐺', 4, 3, 5, { text: 'Ao morrer: invoque o Valdir 2/2.', onDeath: g => g.summon('valdir'), fine: 'Na lua cheia, vira o Valdir.' }),
  valdir: criatura('Valdir', '🧔', 0, 2, 2, { token: true, fine: 'Acordou no mato, sem camisa. De novo.' }),
  espelho_torto: criatura('Espelho Torto', '🪞', 4, 3, 4, { text: 'Ao entrar: Inverta todas as criaturas inimigas.', onEnter: inverteTodas, fine: 'Ele se acha lindo. O espelho também.' }),
  mundo_avesso: campo('Mundo do Avesso', '🙃', 4, 'Por 3 turnos: no início do seu turno, Inverta uma criatura inimiga aleatória.', { ai: 'campo', turns: 3, onStart: g => { if (uids(g.theirs()).length) g.invert(g.randomFoeCreature()); }, fine: 'O teto está precisando de uma varrida.' }),
  centauro_normal: criatura('Centauro Normal', '🏇', 5, 5, 6, { kw: ['Atropelar'], fine: 'Jura que o estranho é o outro.' }),
  duas_frentes: criatura('Cavalo de Duas Frentes', '🎠', 7, 6, 8, { text: 'Ao entrar: Inverta todas as criaturas inimigas e cause 2 de dano a cada uma.', onEnter: g => { inverteTodas(g); g.damageMany(uids(g.theirs()), 2); }, fine: 'Discutem o caminho. Vão os dois.' }),

  // Guerreira Blá-Blá-Blá
  pergaminho: criatura('Pergaminho Lacrado', '📜', 1, 1, 2, { text: 'Ao morrer: compre 1 carta.', onDeath: g => g.draw(1), fine: 'Missão urgente. Da semana retrasada.' }),
  seta: criatura('Seta Amarela', '👇', 2, 2, 1, { text: 'Ao entrar: cause 2 de dano a um inimigo aleatório.', onEnter: g => g.damage(g.randomFoe(), 2), fine: 'Aponta para a luta. Ela nem pergunta qual.' }),
  resumo: magia('Resumo do Resumo', '🗒️', 1, 'Compre 1 carta. Neste turno, sua próxima criatura custa 1 a menos.', { ai: 'comprar', fine: 'Herói, vilão, bate. Pronto.', play: g => { g.draw(1); g.discount(1); g.side.turn.desconto = true; } }),
  lootinho: criatura('Zé Lootinho', '🎒', 2, 1, 4, { text: 'Ao entrar: a próxima criatura que você jogar recebe +1/+1.', onEnter: g => g.buffNext(1, 1), fine: 'Já pegou tudo que estava no chão. Falta o chão.' }),
  papagaio: criatura('Papagaio Resumidor', '🦜', 2, 2, 2, { kw: ['Esquivo'], fine: 'Repete só o final. Ela acha suficiente.' }),
  corta_essa: magia('Corta Essa', '✂️', 2, 'Cale uma criatura inimiga e cause 2 de dano a ela.', { target: ['inimiga'], ai: 'calar', dmg: 2, fine: 'Ia dizer algo importante. Nunca saberemos.', play: g => { g.mute(g.targets[0]); g.damage(g.targets[0], 2); } }),
  contexto: equipamento('Contexto Demais', '📚', 2, 'Maldição: -2 de ataque.', { target: ['inimiga'], atk: -2, ai: 'maldicao', fine: 'Tudo começou há mil anos, quando...' }),
  missao_sec: criatura('Missão Secundária', '❗', 3, 2, 3, { text: 'Depois de 2 turnos em campo, vira a Missão Principal 6/6.', onTurnStart: g => { const c = g.me(); c.wait = (c.wait || 0) + 1; if (c.wait < 2) g.show('buff', { target: g.self, text2: t('Falta 1 turno') }); else g.transform(g.self, 'missao_prin'); }, fine: 'Era só achar uma galinha. Agora envolve um deus antigo.' }),
  missao_prin: criatura('Missão Principal', '👑', 0, 6, 6, { token: true, fine: 'A galinha era o deus antigo.' }),
  pula_parte: magia('Pula Essa Parte', '⏭️', 3, 'Cause 4 de dano à criatura inimiga que entrou por último.', { ai: 'ultima', dmg: 4, needsFoeCreature: true, fine: 'Era a melhor parte.', play: g => { const c = g.theirs().sort((x, y) => (y.order || 0) - (x.order || 0))[0]; if (c) g.damage(c.uid, 4); } }),
  final_visto: magia('Já Vi Esse Final', '🍿', 3, 'Compre 2 cartas.', { ai: 'comprar', fine: 'Errou o final. Não ficou para saber.', play: g => g.draw(2) }),
  sabio: criatura('Sábio Tagarela', '🧙', 4, 3, 5, { text: 'Quando o oponente joga a segunda carta no turno, ele sofre 1 de dano.', onFoeCard: (g, n) => { if (n === 2) g.damage(g.foeHero, 1); }, fine: 'A resposta é curta. Ele, não.' }),
  spoiler: criatura('Dona Spoiler', '🙊', 4, 4, 4, { text: 'Ao entrar: compre 1 carta e restaure 2 de vida.', onEnter: g => { g.draw(1); g.heal(2); }, fine: 'Sabe de que lado elas deviam estar. Já ia contar.' }),
  legenda: campo('Legenda Acelerada', '💬', 4, 'Por 2 turnos: no fim do turno do oponente, ele sofre 1 de dano por carta na mão, até 3.', { ai: 'campo', turns: 2, onFoeEnd: g => g.damage(g.foeHero, Math.min(3, g.foeHand())), fine: 'Se deu tempo de ler, está lento.' }),
  dragao_frase: criatura('Dragão no Meio da Frase', '🐉', 7, 5, 5, { text: 'Ao entrar: Cale todas as criaturas inimigas e cause 2 de dano a cada uma.', onEnter: g => { const l = uids(g.theirs()); for (const u of l) g.mute(u); g.damageMany(l, 2); }, fine: 'Era uma vez um dra' }),
};
