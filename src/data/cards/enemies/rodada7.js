import { t } from '../../../idiomas/index.js';
import { campo, criatura, magia } from '../helpers.js';

export const rodada7 = {
  // Paladino Vaidoso
  escudeiro_espelho: criatura('Escudeiro do Espelho', '🪞', 1, 1, 3, { fine: 'Segura o espelho há seis anos. O braço esquerdo já é outro.' }),
  cabeleireiro: criatura('Cabeleireiro Real', '💈', 2, 2, 3, { text: 'Ao entrar: outra criatura sua recebe +1/+1.', fine: 'Só as pontinhas. Do inimigo, também.', onEnter: g => { const c = g.mine().filter(x => x.uid !== g.self).sort((x, y) => g.atk(y) - g.atk(x))[0]; if (c) g.buff(c.uid, 1, 1); } }),
  pintor: criatura('Pintor da Corte', '🎨', 3, 2, 4, { text: 'Ao entrar: compre 2 cartas.', fine: 'Aprendeu cedo a não pintar o que vê.', onEnter: g => g.draw(2) }),
  cavalo_escovado: criatura('Cavalo Escovado', '🐎', 3, 4, 2, { kw: ['Investida'], fine: 'Cem escovadas por dia. Ele conta.' }),
  irmao_feio: criatura('Irmão Menos Bonito', '🛡️', 4, 4, 5, { text: 'Ao entrar: cause 2 de dano a uma criatura. Se ela morrer, compre 1 carta.', target: ['inimiga'], onEnter: g => { const c = g.theirs().find(x => x.uid === g.targets[0]); if (!c) return; g.damage(c.uid, 2); if (c.hp <= 0) g.draw(1); }, fine: 'Fez todas as missões. Não saiu em nenhum quadro.' }),
  estatua: criatura('Estátua de Si Mesmo', '🗿', 5, 4, 7, { text: 'Ao morrer: invoque uma Estátua Feia 0/7.', onDeath: g => g.summon('estatua_feia'), fine: 'Encomendada por ele. Inaugurada por ele. Aplaudida por ele.' }),
  estatua_feia: criatura('Estátua Feia', '🗿', 0, 0, 7, { token: true, fine: 'O escultor cobrava por hora. Acabou a verba.' }),
  espelho_meu: criatura('Espelho Meu', '🪞', 3, 0, 5, { text: 'Ao entrar: se o seu herói não sofreu dano no turno anterior, recebe +3 de ataque.', fine: 'Existe alguém mais belo? Ele pediu para pensar.', onEnter: g => { if (!g.side.lastHurt) g.buff(g.self, 3, 0); } }),
  irma_bela: criatura('Irmã Bela', '👸', 6, 2, 5, { text: 'Ao entrar: invoque um Irmão Menos Bonito do seu baralho.', fine: 'Ficou com o nariz da família. O irmão, com o resto.', onEnter: g => g.summonFromDeck('irmao_feio') }),
  sacerdote: criatura('Sacerdote Envergonhado', '🙈', 2, 3, 3, { selfDamage: 3, text: 'Ao entrar: cause 3 de dano ao seu herói.', fine: 'Benzeu o espelho. Depois pediu perdão.', onEnter: g => g.damage(g.hero, 3) }),
  adoram: magia('Eles Me Adoram', '🛡️', 2, 'Seu herói ganha um escudo, que anula o próximo dano.', { fine: 'Só que não.', ai: 'sempre', play: g => { g.side.shield++; } }),
  pose: magia('Pose Heroica', '💪', 2, 'Suas criaturas recebem +1 de ataque neste turno.', { fine: 'Queixo para cima. O vento é contratado.', ai: 'grito', play: g => g.mine().forEach(c => g.temp(c.uid, 1)) }),
  jogada_cabelo: magia('Jogada de Cabelo', '💇', 3, 'Cause 2 de dano a todas as criaturas inimigas.', { fine: 'Em câmera lenta, segundo as vítimas.', ai: 'varrer', dmg: 2, play: g => g.damageMany(g.theirs().map(c => c.uid), 2) }),
  autobiografia: magia('Autobiografia em Três Volumes', '📚', 3, 'Compre 2 cartas.', { fine: 'O primeiro volume é só o prefácio.', ai: 'comprar', play: g => g.draw(2) }),

  // Feiticeira Indecisa
  vassoura: criatura('Vassoura Perdida', '🧹', 1, 1, 1, { text: 'Ao entrar: gere uma magia aleatória na sua mão.', onEnter: g => g.giveFeitico(), fine: 'Ela pediu norte. Depois sul. Depois um lanche.' }),
  gato_discorda: criatura('Gato que Discorda', '🐈', 2, 1, 3, { text: 'Ao morrer: anula a próxima magia do oponente.', onDeath: g => g.nullNext(), fine: 'Escolha o que escolher, ele preferia o outro.' }),
  aprendiz_confusa: criatura('Aprendiz Confusa', '📓', 2, 1, 4, { text: 'Quando você lança uma magia, recebe +1 de ataque.', fine: 'Anotou tudo. Inclusive as sete correções.', onSpell: g => g.buff(g.self, 1, 0) }),
  coruja: criatura('Coruja Vira-Casaca', '🦉', 3, 2, 3, { kw: ['Esquivo'], text: 'Ao entrar: compre 1 carta.', fine: 'Vira a cabeça e, junto, a opinião.', onEnter: g => g.draw(1) }),
  caldeirao: criatura('Caldeirão Andante', '🫕', 4, 3, 4, { text: 'Ao entrar: gere na sua mão uma criatura aleatória do jogo inteiro.', onEnter: g => g.giveCreature(), fine: 'Sopa ou veneno? Decide no caminho.' }),
  golem_rascunho: criatura('Golem de Rascunho', '📝', 5, 4, 5, { text: 'Ao entrar: gere 2 magias aleatórias na sua mão.', onEnter: g => { g.giveFeitico(); g.giveFeitico(); }, fine: 'Versão final_2_agora_vai.' }),
  mago_relogio: criatura('Mago do Relógio', '⏱️', 2, 1, 1, { text: 'Ao entrar: jogue uma moeda. Cara: destrua uma criatura inimiga aleatória. Coroa: destrua esta.', fine: 'Tem hora marcada. Só não sabe com quem.', onEnter: g => { if (g.chance()) { g.announce(t('Cara!')); g.destroy(g.randomFoeCreature()); } else { g.announce(t('Coroa!')); g.destroy(g.self); } } }),
  melhor_maga: magia('A Melhor Maga de Todas', '🏆', 2, 'Lance uma magia aleatória.', { fine: 'Segundo pesquisa feita por ela, com ela.', ai: 'sempre', play: g => g.castRandom() }),
  isekai_magia: magia('ISEKAI', '🚚', 2, 'Invoque um Herói Atropelado 3/3.', { fine: 'Um caminhão, um clarão e nenhum seguro.', ai: 'invocar', needsSpace: true, play: g => g.summon('isekai') }),
  escola_magia: magia('Escola de Magia', '🏰', 4, 'Lance 3 magias aleatórias.', { fine: 'Três aulas. Nenhuma presença.', ai: 'sempre', play: g => { for (let i = 0; i < 3; i++) g.castRandom(); } }),
  quem_quer: campo('Quem Quer Feitiço?', '🎤', 3, 'Por 3 turnos: no início do turno do dono, cada herói recebe uma magia aleatória na mão.', { fine: 'Aviãozinho de pergaminho para a plateia.', ai: 'campo', turns: 3, onStart: g => { g.giveFeitico(); g.foeGiveFeitico(); } }),
  cara_coroa: magia('Cara ou Coroa', '🪙', 2, 'Sorteie: 3 de dano a uma criatura inimiga aleatória ou 2 ao herói inimigo.', { fine: 'Melhor de três. De cinco. De sete.', ai: 'sempre', play: g => {
    const l = g.theirs();
    if (l.length && g.chance()) g.damage(g.randomFoeCreature(), 3); else g.damage(g.foeHero, 2);
  } }),
  mais_uma: magia('Mais uma, Vai', '✨', 2, 'Lance uma magia aleatória em um alvo aleatório.', { fine: 'A última foi só para testar a varinha.', ai: 'sempre', play: g => g.castRandom() }),
  livro_sem: magia('Livro Sem Marcador', '📖', 3, 'Compre 2 cartas.', { fine: 'Já leu a página 12 quarenta vezes.', ai: 'comprar', play: g => g.draw(2) }),

  // Arqueira Míope
  falcao: criatura('Falcão-Guia', '🦅', 1, 1, 1, { kw: ['Esquivo'], fine: 'Um pio é esquerda. Dois é "abaixa!".' }),
  catador: criatura('Catador de Flechas', '🧺', 2, 1, 3, { text: 'Ao entrar: compre 1 carta.', fine: 'Acha flecha em árvore, em vaca e em si mesmo.', onEnter: g => g.draw(1) }),
  alvo_palha: criatura('Alvo de Palha', '🎯', 2, 0, 6, { fine: 'Vinte anos de serviço. Nenhum arranhão.' }),
  elfo_pe: criatura('Elfo Flechado no Pé', '🧝', 3, 3, 3, { arrows: 1, text: 'Em campo: a Arqueira atira 1 flecha a mais por turno.', fine: 'Era aventureiro também. Aí veio o treino com ela.' }),
  cervo: criatura('Cervo Assustado', '🦌', 3, 2, 5, { kw: ['Investida'], fine: 'Corre para o lado dela, o único lugar seguro.' }),
  centauro: criatura('Centauro Instrutor', '🐎', 4, 2, 5, { arrows: 1, text: 'Em campo: a Arqueira atira 1 flecha a mais por turno.', fine: 'Já desistiu do alvo. Agora ensina a gritar "cuidado".' }),
  urso_flechas: criatura('Urso Cheio de Flechas', '🐻', 5, 4, 5, { text: 'Ao morrer: ative Atira Primeiro.', onDeath: g => g.volley(), fine: 'Nenhuma era para ele.' }),
  elfo_charmoso: criatura('Elfo Charmoso', '😉', 2, 2, 2, { text: 'Ao entrar: dispare 2 flechas de 1 de dano em inimigos aleatórios.', fine: 'Errou o alvo. Acertou o coração.', onEnter: g => g.shoot(2) }),
  golem_flechas: criatura('Golem Cheio de Flechas', '🗿', 20, 6, 7, { saving: side => side.arrows, text: 'Custa 1 a menos para cada flecha que você disparou nesta luta.', fine: 'Ninguém mirou nele. Por isso mesmo.' }),
  competicao: campo('Competição de Tiro', '🏆', 2, 'Por 3 turnos: na primeira vez em cada turno que uma flecha das suas passivas mata uma criatura, compre 1 carta.', { fine: 'O prêmio é um par de óculos. Ninguém contou a ela.', ai: 'campo', turns: 3, onPassiveKill: g => { if (!g.side.turn.competicao) { g.side.turn.competicao = true; g.draw(1); } } }),
  oculos_grau: campo('Óculos de Grau', '👓', 3, 'Por 2 turnos: Atira Primeiro dispara uma só flecha, de 3 de dano, em um alvo aleatório. Cada flecha extra soma 1 de dano.', { fine: 'Então aquilo nunca foi uma árvore.', ai: 'campo', turns: 2, aim: true }),
  chuva_mira: magia('Chuva sem Mira', '🌧️', 3, 'Dispare 4 flechas de 1 de dano em inimigos aleatórios.', { fine: 'Se atirar bastante, uma delas chama de acerto.', ai: 'sempre', play: g => g.shoot(4) }),
  aljava: magia('Aljava Nova', '🪶', 2, 'Compre 2 cartas.', { fine: 'Veio com manual. Letra miúda demais.', ai: 'comprar', play: g => g.draw(2) }),
};
