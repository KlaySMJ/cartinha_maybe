export const hacker = {
  name: 'Hacker', pitch: 'Invocado por engano. Resolve tudo sem sair da cama.', icon: '💻',
  deck: ['ping', 'ping', 'script', 'ram', 'sobrecarga', 'marketing', 'aspirador', 'drone', 'drone', 'suporte'],
  deckName: 'Kit de Sobrevivência',
  // segundo baralho inicial, liberado ao vencer o UNLOCK_ENEMY com a classe. arch: tipo de recompensa que vem junto
  novo: { name: 'No Ar', pitch: 'Abra a live e deixe o chat escolher as magias.', arch: 'aovivo', deck: ['enquete', 'enquete', 'boa_noite', 'boa_noite', 'fa_um', 'fa_um', 'camera_capacete', 'camera_capacete', 'reacao', 'moderador'] },
  passive: 'overclock',
  archetypes: { spam: 'Spam', bots: 'Bots', malware: 'Malware', nuvem: 'Nuvem', aovivo: 'Ao Vivo' },
  power: {
    name: 'Ctrl+V', icon: '📋', text: 'Neste turno, sua próxima magia comum de custo até 3 faz efeito duas vezes.',
    req: 4, reqEvent: 'magia', reqText: 'magias jogadas', cooldown: 3,
    whyNot: g => (g.side.copyNext ? 'A próxima magia já será copiada.' : ''),
    use: g => { g.side.copyNext = true; },
  },
};
