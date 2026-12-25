import { criatura, magia, equipamento, campo } from '../helpers.js';

const todas = (g, n) => g.damageMany(g.theirs().map(c => c.uid), n);

export const rodada5 = {
  // Silverpawn
  fa_ficha: criatura('Fã Invasor', '🎤', 0, 2, 2, { token: true, fine: 'Subiu no palco. O segurança também é fã.' }),
  fagrade: criatura('Fã da Grade', '🤘', 1, 2, 1, { text: 'Ao entrar: a próxima Pata de Metal causa +1 de dano.', onEnter: g => { g.side.pawBonus++; }, fine: 'Acampou três luas para ver o show de costas.' }),
  ursopunk: criatura('Urso Punk', '🐻', 2, 2, 2, { text: 'Ao entrar: ativa a Pata de Metal.', onEnter: g => g.paw(), fine: 'Hiberna contra o sistema.' }),
  polvo: criatura('Polvo Baterista', '🐙', 3, 2, 3, { text: 'Ao entrar: cause 1 de dano a todas as criaturas inimigas.', fine: 'Oito baquetas, nenhum ritmo.', onEnter: g => todas(g, 1) }),
  baixista: criatura('Ex-Baixista', '🎸', 4, 4, 3, { kw: ['Investida'], fine: 'Saiu da banda. Ninguém ouviu.' }),
  estrela_palco: criatura('Estrela do Palco', '🐼', 5, 4, 5, { text: 'Ao entrar: a próxima Pata de Metal destrói a criatura que acertar.', fine: 'Só faz bis se tiver bambu no camarim.', onEnter: g => { g.side.pawKill = true; } }),
  luxo: magia('Luxo e Fama', '💎', 3, 'Cause 1 de dano a todos os inimigos. A próxima Pata de Metal causa +1 de dano.', { ai: 'sempre', fine: 'Exigiu toalhas brancas e queijo sem buraco.', play: g => { todas(g, 1); g.damage(g.foeHero, 1); g.side.pawBonus++; } }),
  moral: magia('Encher o Moral', '❤️', 3, 'Recupere 5 de vida e ative a Pata de Metal.', { ai: 'sempre', fine: 'Elogio de mãe também conta.', play: g => { g.heal(5); g.paw(); } }),
  distorcao: magia('Distorção', '📢', 4, 'Cause 2 de dano a todas as criaturas inimigas.', { fine: 'Três notas. As três erradas de propósito.', ai: 'varrer', dmg: 2, play: g => todas(g, 2) }),
  volume: campo('Volume no 11', '🎚️', 2, 'Por 3 turnos: as criaturas do dono têm +1 de ataque.', { fine: 'O botão ia até 10. Ele trouxe o próprio botão.', ai: 'campo', turns: 3, atkBonus: () => 1 }),
  voz: equipamento('Voz na Sua Cabeça', '👻', 2, 'Maldição: -1 de ataque. No início do turno do dono, a criatura sofre 1 de dano.', { fine: 'É um urso. Ele tem opinião sobre tudo.', target: ['inimiga'], atk: -1, ai: 'maldicao', onTick: g => g.damage(g.self, 1) }),
};
