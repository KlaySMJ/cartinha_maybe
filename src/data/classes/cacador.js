import { t } from '../../idiomas/index.js';
export const cacador = {
  name: 'Caçador', icon: '🎯', pitch: 'Contrata barato, demite rápido e sempre tem outro na fila.',
  deck: ['estagiario', 'estagiario', 'cavaleiro', 'cavaleiro', 'entregadora', 'entregadora', 'capanga', 'orc', 'rescisao', 'adicional'],
  deckName: 'Mão de Obra Barata',
  // segundo baralho inicial, liberado ao vencer o UNLOCK_ENEMY com a classe. arch: tipo de recompensa que vem junto
  novo: { name: 'Pesk Pague', pitch: 'Enfraqueça, fisgue e use contra o dono.', arch: 'captura', deck: ['minhoca', 'minhoca', 'perdigueiro', 'perdigueiro', 'rede_borboleta', 'rede_borboleta', 'pescador', 'estilingue', 'avestruz', 'mamute'] },
  // terceiro baralho inicial, liberado ao vencer o chefe da última rodada com a classe. arch: tipo das cartas dele. tipoNovo: o mesmo tipo, se só existe com ele
  terceiro: { name: 'Safári sem Volta', pitch: 'Siga o rastro e leve o bicho que encontrar.', arch: 'safari', tipoNovo: 'safari', deck: ['binoculo', 'binoculo', 'mochileiro', 'mochileiro', 'turista', 'turista', 'lanche_trilha', 'dardo_tranquilizante', 'jipe', 'gorila'] },
  passive: 'reposicao',
  archetypes: { descartaveis: 'Descartáveis', brutamontes: 'Brutamontes', ligeiros: 'Ligeiros', equipados: 'Equipados', captura: 'Captura', safari: 'Safári' },
  power: {
    name: 'Hora Extra', icon: '📣', text: 'Suas criaturas em campo recebem +1/+1. Compre 1 carta.',
    req: 5, reqEvent: 'criatura', reqText: 'criaturas suas que entraram em campo', cooldown: 4,
    whyNot: g => (g.mine().length ? '' : t('Precisa de uma criatura sua em campo.')),
    use: g => { g.mine().forEach(c => g.buff(c.uid, 1, 1)); g.draw(1); },
  },
  // Poderes alternativos: o jogador escolhe um antes da run. cond: como liberar (o mesmo formato de cards/descobertas.js)
  poderes: {
    entrevista: {
      name: 'Entrevista em Grupo', icon: '🪑', text: 'Veja as 3 cartas do topo do seu baralho e leve uma criatura para a mão. As outras vão para o fundo.',
      req: 4, reqEvent: 'criatura', reqText: 'criaturas suas que entraram em campo', cooldown: 2,
      whyNot: g => (g.side.hand.length >= 7 ? t('Sua mão está cheia.') : g.podeComprar() ? '' : t('Seu baralho acabou.')),
      use: g => g.interview(3),
      cond: { de: 'soma', chave: 'criaturas.cacador', meta: 60, texto: 'Ponha 60 criaturas em campo com o Caçador.' },
    },
    promocao: {
      name: 'Promoção Relâmpago', icon: '⚡', text: 'Sua criatura com mais ataque recebe +4 de ataque e Atropelar neste turno.',
      req: 3, reqEvent: 'criatura', reqText: 'criaturas suas que entraram em campo', cooldown: 2,
      whyNot: g => (g.mine().length ? '' : t('Precisa de uma criatura sua em campo.')),
      use: g => { const c = g.mine().sort((x, y) => g.canHit(y) - g.canHit(x) || g.atk(y) - g.atk(x))[0]; g.temp(c.uid, 4, 'Atropelar'); },
      cond: { de: 'rec', chave: 'golpe.cacador', meta: 10, texto: 'Cause 10 de dano em um golpe de uma única criatura com o Caçador.' },
    },
  },
};
