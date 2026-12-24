import { criatura, magia } from './helpers.js';

export const neutras = {
  aposentado: criatura('Aventureiro Aposentado', '🧓', 3, 3, 4, { arch: 'neutra' }),
  mochileira: criatura('Mochileira', '🧭', 2, 1, 3, { arch: 'neutra', text: 'Ao entrar: compre 1 carta.', onEnter: g => g.draw(1) }),
  pocao: magia('Poção Genérica', '🧪', 1, 'Recupere 5 de vida.', { arch: 'neutra', play: g => g.heal(5) }),
};
