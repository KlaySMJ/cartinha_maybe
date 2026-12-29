import { t } from '../../../idiomas/index.js';
import { arma, criatura, magia } from '../helpers.js';

// Rodolf. A pedido de K, nada aqui é piada: nem os nomes, nem as frases.
export const rodada10 = (() => {
const orc = (name, icon, cost, atk, hp, extra) => criatura(name, icon, cost, atk, hp, { tribe: 'orc', ...extra });
const armado = side => !!side.weapon && side.weapon.id !== 'presas'; // para o Armeiro e o Cavaleiro, presas não contam como arma
const orcs = g => g.mine().filter(c => g.def(c).tribe === 'orc' && c.hp > 0);
return {
  armeiro: orc('Armeiro Orc', '🔨', 1, 1, 3, { text: 'Ao entrar: a arma do seu herói recebe +1 de durabilidade.', onEnter: g => { if (armado(g.side)) g.improve({ dur: 1 }); }, fine: 'Forjou a arma que matou o irmão.' }),
  guarda_espinhos: orc('Guarda de Espinhos', '🛡️', 2, 1, 4, { text: 'Quem ataca esta criatura sofre 1 de dano.', thorns: 1, fine: 'Ninguém passou por ele. Ninguém tentou duas vezes.' }),
  arqueiro_horda: orc('Arqueiro da Horda', '🏹', 3, 2, 3, { text: 'Ao entrar: cause 2 de dano a um inimigo aleatório.', onEnter: g => g.damage(g.randomFoe(), 2), fine: 'A flecha já saiu quando você ouve a corda.' }),
  cavaleiro_javali: orc('Cavaleiro de Javali', '🐗', 3, 3, 3, { kw: ['Atropelar'], text: 'Recebe +2 de ataque enquanto o seu herói tiver uma arma.', extraAtk: side => (armado(side) ? 2 : 0), fine: 'A terra treme antes de ele aparecer.' }),
  irmao1: orc('Primeiro Irmão', '⚔️', 3, 1, 1, { text: 'Ao morrer: invoque o Segundo Irmão 2/2.', onDeath: g => g.summon('irmao2'), fine: 'Foi na frente para que os outros vivessem.' }),
  irmao2: orc('Segundo Irmão', '⚔️', 0, 2, 2, { token: true, text: 'Ao morrer: invoque o Último Irmão 3/3.', onDeath: g => g.summon('irmao3'), fine: 'Viu o primeiro cair.' }),
  irmao3: orc('Último Irmão', '⚔️', 0, 3, 3, { token: true, fine: 'Não tem mais por quem voltar.' }),
  carrasco: orc('Carrasco do Rei', '🪓', 4, 4, 4, { text: 'Ao matar uma criatura em combate: seu herói restaura 2 de vida.', onKill: g => g.heal(2), fine: 'O rei nunca precisou repetir uma ordem.' }),
  condenado: orc('Orc Condenado', '⛓️', 4, 5, 3, { text: 'Ao morrer: cause 1 de dano a todas as criaturas inimigas.', onDeath: g => g.damageMany(g.theirs().map(c => c.uid), 1), fine: 'Já estava morto quando a guerra começou.' }),
  capita: orc('Capitã da Horda', '🚩', 5, 4, 5, { text: 'Ao entrar: seus outros orcs recebem +1/+1.', onEnter: g => { for (const c of orcs(g)) if (c.uid !== g.self) g.buff(c.uid, 1, 1); }, fine: 'Onde a bandeira dela está, ninguém recua.' }),
  campeao_rei: orc('Campeão do Rei', '🏆', 7, 7, 8, { text: 'Ao entrar: roube a criatura inimiga mais fraca.', onEnter: g => { const c = g.theirs().filter(x => x.hp > 0).sort((x, y) => g.atk(x) - g.atk(y) || x.hp - y.hp)[0]; if (c) g.stealCreature(c.uid); }, fine: 'Cem duelos. Nenhum foi longo.' }),
  recruta_orc: orc('Recruta Orc', '🗡️', 0, 1, 1, { token: true, fine: 'Ontem ainda cuidava dos campos.' }),
  tridente: arma('Tridente do Rei', '🔱', 3, 3, 3, { fine: 'Três pontas. Uma para cada reino que caiu.' }),
  lamina_ruina: arma('Lâmina da Ruína', '🗡️', 5, 5, 2, { fine: 'Só saiu da bainha duas vezes.' }),
  presas: arma('Presas do Javali', '🐗', 0, 3, 1, { token: true, forever: true, kw: ['Atropelar'], text: 'Não gasta durabilidade. Os orcs continuam com Investida.', fine: 'O que sobrou dele não sabe mais falar.' }),
  arsenal: magia('Arsenal Real', '🏰', 2, 'Coloque na sua mão uma arma do seu baralho.', { ai: 'buscar_arma', play: g => g.fetchType('arma'), fine: 'As portas só abrem para o rei.' }),
  conselho: magia('Conselho de Guerra', '🗺️', 3, 'Compre 2 cartas.', { ai: 'comprar', play: g => g.draw(2), fine: 'Decidiram o seu destino antes de você chegar.' }),
  reliquia: magia('Relíquia Dourada', '🏅', 3, 'Sorteie: Força, seus orcs em campo recebem +1 de ataque; Sabedoria, compre 2 cartas; Coragem, restaure 4 de vida.', { ai: 'sempre', fine: 'Eram três partes. Ele ficou com todas.', play: g => {
    const l = orcs(g), op = [[t('Sabedoria'), () => g.draw(2)], [t('Coragem'), () => g.heal(4)]];
    if (l.length) op.push([t('Força'), () => { for (const c of l) g.buff(c.uid, 1, 0); }]);
    const [nome, faz] = g.oneOf(op); g.announce(nome); faz();
  } }),
  convocar: magia('Convocar a Horda', '📯', 3, 'Invoque dois Recrutas Orcs 1/1.', { ai: 'invocar', needsSpace: true, play: g => { g.summon('recruta_orc'); g.summon('recruta_orc'); }, fine: 'Uma nota só. O vale inteiro respondeu.' }),
  requiem: magia('Réquiem da Torre', '🎼', 4, 'Cause 2 de dano a todas as criaturas inimigas.', { ai: 'varrer', dmg: 2, play: g => g.damageMany(g.theirs().map(c => c.uid), 2), fine: 'Ele toca sozinho, todas as noites, para os que matou.' }),
};
})();
