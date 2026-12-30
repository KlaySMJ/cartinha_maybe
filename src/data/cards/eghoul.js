// E-Ghoul: baralho 1, Visualizou e Sumiu (tipo Ghosting). Cartas revistas por K em 29 e 30/12.
import { criatura, magia } from './helpers.js';

const TEXTAO_MAX = 7;
export const eghoul = {
  // Ficha
  fantasminha: criatura('Fantasminha', '👻', 0, 1, 1, { token: true }),

  contatinho: criatura('Contatinho', '💬', 1, 2, 2, { arch: 'ghosting', text: 'Ao entrar: descarte 1 carta. Ao descartar: cause 1 de dano a um inimigo aleatório.', onEnter: g => g.discard(), onDiscard: g => g.damage(g.randomFoe(), 1) }),
  // ameaca: quanto o inimigo simulado soma ao valor desta criatura na hora de escolher um alvo
  namorado_vampiro: criatura('Namorado Vampiro', '🧛', 1, 1, 2, { arch: 'ghosting', ameaca: 4, text: 'Uma vez por turno, quando você descarta uma carta, recebe +1/+1.', onMyDiscard: g => { if (g.once()) g.buff(g.self, 1, 1); } }),
  tres_manha: magia('Três da Manhã', '🌃', 1, 'Revirar. A carta escolhida custa 1 a menos neste turno.', { arch: 'ghosting', play: g => g.rummage({ menos: 1 }) }),
  bloqueado: magia('Bloqueado', '🚫', 2, 'Ao jogar ou descartar: cause 3 de dano a uma criatura e compre 1 carta.', { arch: 'ghosting', target: ['criatura'], play: g => { g.damage(g.targets[0], 3); g.draw(1); }, onDiscard: g => g.pickFoe() }),
  ex_ghost: criatura('Ex Ghost', '👻', 2, 2, 3, { arch: 'ghosting', text: 'Ao descartar: invoque um Fantasminha 1/1.', onDiscard: g => g.summon('fantasminha') }),
  bff: criatura('BFF', '💅', 3, 3, 3, { arch: 'ghosting', text: 'Ao entrar: descarte 1 carta. Compre 1 carta.', onEnter: g => g.discard({ compra: 1 }) }),
  textao: magia('Textão', '📝', 3, `Cause 3 de dano a um inimigo aleatório, mais 1 para cada carta que você descartou nesta luta, até ${TEXTAO_MAX}.`, { arch: 'ghosting', play: g => g.damage(g.randomFoe(), Math.min(TEXTAO_MAX, 3 + g.side.descartadas)) }),
};
