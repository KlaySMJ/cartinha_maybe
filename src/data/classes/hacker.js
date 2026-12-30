import { t } from '../../idiomas/index.js';
export const hacker = {
  name: 'Hacker', pitch: 'Invocado por engano. Resolve tudo sem sair da cama.', icon: '💻',
  deck: ['ping', 'ping', 'script', 'ram', 'sobrecarga', 'marketing', 'aspirador', 'drone', 'drone', 'suporte'],
  deckName: 'Kit de Sobrevivência',
  // segundo baralho inicial, liberado ao vencer o UNLOCK_ENEMY com a classe. arch: tipo de recompensa que vem junto
  novo: { name: 'No Ar', pitch: 'Abra a live e deixe o chat escolher as magias.', arch: 'aovivo', deck: ['enquete', 'reacao', 'boa_noite', 'boa_noite', 'fa_um', 'fa_um', 'camera_capacete', 'camera_capacete', 'reacao', 'moderador'] },
  // terceiro baralho inicial, liberado ao vencer o chefe da última rodada com a classe. arch: tipo das cartas dele. tipoNovo: o mesmo tipo, se só existe com ele
  terceiro: { name: 'Oficina de Garagem', pitch: 'Monte seus robôs peça por peça.', arch: 'bots', tipoNovo: null, deck: ['robozinho', 'robozinho', 'caixa_ferramentas', 'caixa_ferramentas', 'rc001', 'rc001', 'monitoria', 'chave_estrela', 'curto_circuito', 'robo_corda'] },
  passive: 'overclock',
  archetypes: { spam: 'Spam', bots: 'Bots', malware: 'Malware', nuvem: 'Nuvem', aovivo: 'Ao Vivo' },
  power: {
    name: 'Ctrl+V', icon: '📋', text: 'Compre 1 carta. Neste turno, sua próxima magia comum de custo até 3 faz efeito duas vezes.',
    req: 4, reqEvent: 'magia', reqText: 'magias jogadas', cooldown: 4,
    whyNot: g => (g.side.copyNext ? t('A próxima magia já será copiada.') : ''),
    use: g => { g.side.copyNext = true; g.draw(1); },
  },
  poderes: { // ver cacador.js
    desfazer: {
      name: 'Desfazer', icon: '↩️', text: 'A última magia comum que você jogou volta para a sua mão.',
      req: 4, reqEvent: 'magia', reqText: 'magias jogadas', cooldown: 3,
      whyNot: g => (g.side.hand.length >= 7 ? t('Sua mão está cheia.') : g.lastMagic() ? '' : t('Nenhuma magia comum no seu descarte.')),
      use: g => g.undoSpell(),
      cond: { de: 'soma', chave: 'passiva.overclock', meta: 15, texto: 'Ative o Overclock 15 vezes.' },
    },
    botnet: {
      name: 'Botnet', icon: '🕸️', text: 'Encha sua mesa de Pop-ups 1/1.',
      req: 4, reqEvent: 'magia', reqText: 'magias jogadas', cooldown: 3,
      whyNot: g => (g.mine().length < 3 ? '' : t('Sua mesa está cheia.')),
      use: g => { for (let i = 0; i < 3; i++) g.summon('popup_ficha'); },
      cond: { de: 'soma', chave: 'criaturas.hacker', meta: 50, texto: 'Ponha 50 criaturas em campo com o Hacker.' },
    },
  },
};
