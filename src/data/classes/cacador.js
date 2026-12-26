export const cacador = {
  name: 'Caçador', icon: '🎯', pitch: 'Contrata barato, demite rápido e sempre tem outro na fila.',
  deck: ['estagiario', 'estagiario', 'cavaleiro', 'cavaleiro', 'entregadora', 'entregadora', 'capanga', 'orc', 'rescisao', 'adicional'],
  passive: 'reposicao',
  archetypes: { descartaveis: 'Descartáveis', brutamontes: 'Brutamontes', ligeiros: 'Ligeiros', equipados: 'Equipados' },
  power: {
    name: 'Hora Extra', icon: '📣', text: 'Suas criaturas em campo recebem +1/+1.',
    req: 5, reqEvent: 'criatura', reqText: 'criaturas suas que entraram em campo', cooldown: 3,
    whyNot: g => (g.mine().length ? '' : 'Precisa de uma criatura sua em campo.'),
    use: g => g.mine().forEach(c => g.buff(c.uid, 1, 1)),
  },
};
