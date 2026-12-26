export const hacker = {
  name: 'Hacker', pitch: 'Invocado por engano. Resolve tudo sem sair da cama.', icon: '💻',
  deck: ['ping', 'ping', 'script', 'ram', 'sobrecarga', 'marketing', 'aspirador', 'drone', 'drone', 'suporte'],
  passive: 'overclock',
  archetypes: { spam: 'Spam', bots: 'Bots', malware: 'Malware', nuvem: 'Nuvem' },
  power: {
    name: 'Ctrl+V', icon: '📋', text: 'Neste turno, sua próxima magia comum de custo até 3 faz efeito duas vezes.',
    req: 4, reqEvent: 'magia', reqText: 'magias jogadas', cooldown: 3,
    whyNot: g => (g.side.copyNext ? 'A próxima magia já será copiada.' : ''),
    use: g => { g.side.copyNext = true; },
  },
};
