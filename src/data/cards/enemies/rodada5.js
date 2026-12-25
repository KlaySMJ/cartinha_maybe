import { criatura, magia, equipamento, campo } from '../helpers.js';

const todas = (g, n) => g.damageMany(g.theirs().map(c => c.uid), n);

export const rodada5 = {
  // Silverpawn
  fa_ficha: criatura('Fã Invasor', '🎤', 0, 1, 1, { token: true, fine: 'Subiu no palco. O segurança também é fã.' }),
  fagrade: criatura('Fã da Grade', '🤘', 1, 2, 1, { fine: 'Acampou três luas para ver o show de costas.' }),
  ursopunk: criatura('Urso Punk', '🐻', 2, 2, 2, { fine: 'Hiberna contra o sistema.' }),
  polvo: criatura('Polvo Baterista', '🐙', 3, 2, 3, { text: 'Ao entrar: cause 1 de dano a todas as criaturas inimigas.', fine: 'Oito baquetas, nenhum ritmo.', onEnter: g => todas(g, 1) }),
  baixista: criatura('Ex-Baixista', '🎸', 4, 4, 3, { kw: ['Investida'], fine: 'Saiu da banda. Ninguém ouviu.' }),
  distorcao: magia('Distorção', '📢', 4, 'Cause 2 de dano a todas as criaturas inimigas.', { fine: 'Três notas. As três erradas de propósito.', ai: 'varrer', dmg: 2, play: g => todas(g, 2) }),
  volume: campo('Volume no 11', '🎚️', 2, 'Por 3 turnos: as criaturas do dono têm +1 de ataque.', { fine: 'O botão ia até 10. Ele trouxe o próprio botão.', ai: 'campo', turns: 3, atkBonus: () => 1 }),
  voz: equipamento('Voz na Sua Cabeça', '👻', 2, 'Maldição: -1 de ataque. No início do turno do dono, a criatura sofre 1 de dano.', { fine: 'É um urso. Ele tem opinião sobre tudo.', target: ['inimiga'], atk: -1, ai: 'maldicao', onTick: g => g.damage(g.self, 1) }),
};
