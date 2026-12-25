import { criatura, magia } from '../helpers.js';

export const rodada7 = {
  // Paladino Vaidoso
  escudeiro_espelho: criatura('Escudeiro do Espelho', '🪞', 1, 1, 3, { fine: 'Segura o espelho há seis anos. O braço esquerdo já é outro.' }),
  cabeleireiro: criatura('Cabeleireiro Real', '💈', 2, 2, 3, { text: 'Ao entrar: outra criatura sua recebe +1/+1.', fine: 'Só as pontinhas. Do inimigo, também.', onEnter: g => { const c = g.mine().filter(x => x.uid !== g.self).sort((x, y) => g.atk(y) - g.atk(x))[0]; if (c) g.buff(c.uid, 1, 1); } }),
  pintor: criatura('Pintor da Corte', '🎨', 3, 2, 4, { text: 'Ao entrar: compre 1 carta.', fine: 'Aprendeu cedo a não pintar o que vê.', onEnter: g => g.draw(1) }),
  cavalo_escovado: criatura('Cavalo Escovado', '🐎', 3, 4, 2, { kw: ['Investida'], fine: 'Cem escovadas por dia. Ele conta.' }),
  irmao_feio: criatura('Irmão Menos Bonito', '🛡️', 4, 4, 5, { fine: 'Fez todas as missões. Não saiu em nenhum quadro.' }),
  estatua: criatura('Estátua de Si Mesmo', '🗿', 5, 5, 7, { fine: 'Encomendada por ele. Inaugurada por ele. Aplaudida por ele.' }),
  pose: magia('Pose Heroica', '💪', 2, 'Suas criaturas recebem +1 de ataque neste turno.', { fine: 'Queixo para cima. O vento é contratado.', ai: 'grito', play: g => g.mine().forEach(c => g.temp(c.uid, 1)) }),
  jogada_cabelo: magia('Jogada de Cabelo', '💇', 3, 'Cause 2 de dano a todas as criaturas inimigas.', { fine: 'Em câmera lenta, segundo as vítimas.', ai: 'varrer', dmg: 2, play: g => g.damageMany(g.theirs().map(c => c.uid), 2) }),
  autobiografia: magia('Autobiografia em Três Volumes', '📚', 3, 'Compre 2 cartas.', { fine: 'O primeiro volume é só o prefácio.', ai: 'comprar', play: g => g.draw(2) }),

  // Feiticeira Indecisa
  vassoura: criatura('Vassoura Perdida', '🧹', 1, 1, 1, { fine: 'Ela pediu norte. Depois sul. Depois um lanche.' }),
  gato_discorda: criatura('Gato que Discorda', '🐈', 2, 1, 3, { fine: 'Escolha o que escolher, ele preferia o outro.' }),
  aprendiz_confusa: criatura('Aprendiz Confusa', '📓', 2, 1, 4, { text: 'Quando você lança uma magia, recebe +1 de ataque.', fine: 'Anotou tudo. Inclusive as sete correções.', onSpell: g => g.buff(g.self, 1, 0) }),
  coruja: criatura('Coruja Vira-Casaca', '🦉', 3, 2, 3, { kw: ['Esquivo'], text: 'Ao entrar: compre 1 carta.', fine: 'Vira a cabeça e, junto, a opinião.', onEnter: g => g.draw(1) }),
  caldeirao: criatura('Caldeirão Andante', '🫕', 4, 3, 4, { fine: 'Sopa ou veneno? Decide no caminho.' }),
  golem_rascunho: criatura('Golem de Rascunho', '📝', 5, 4, 5, { fine: 'Versão final_2_agora_vai.' }),
  cara_coroa: magia('Cara ou Coroa', '🪙', 2, 'Sorteie: 3 de dano a uma criatura inimiga aleatória ou 2 ao herói inimigo.', { fine: 'Melhor de três. De cinco. De sete.', ai: 'sempre', play: g => {
    const l = g.theirs();
    if (l.length && g.chance()) g.damage(g.randomFoeCreature(), 3); else g.damage(g.foeHero, 2);
  } }),
  mais_uma: magia('Mais uma, Vai', '✨', 2, 'Lance uma magia aleatória de qualquer classe em um alvo aleatório.', { fine: 'A última foi só para testar a varinha.', ai: 'sempre', play: g => g.castRandom() }),
  livro_sem: magia('Livro Sem Marcador', '📖', 3, 'Compre 2 cartas.', { fine: 'Já leu a página 12 quarenta vezes.', ai: 'comprar', play: g => g.draw(2) }),

  // Arqueira Míope
  falcao: criatura('Falcão-Guia', '🦅', 1, 1, 1, { kw: ['Esquivo'], fine: 'Um pio é esquerda. Dois é "abaixa!".' }),
  catador: criatura('Catador de Flechas', '🧺', 2, 1, 3, { text: 'Ao entrar: compre 1 carta.', fine: 'Acha flecha em árvore, em vaca e em si mesmo.', onEnter: g => g.draw(1) }),
  alvo_palha: criatura('Alvo de Palha', '🎯', 2, 0, 6, { fine: 'Vinte anos de serviço. Nenhum arranhão.' }),
  elfo_pe: criatura('Elfo Flechado no Pé', '🧝', 3, 3, 3, { fine: 'Era aventureiro também. Aí veio o treino com ela.' }),
  cervo: criatura('Cervo Assustado', '🦌', 3, 2, 3, { kw: ['Investida'], fine: 'Corre para o lado dela, o único lugar seguro.' }),
  centauro: criatura('Centauro Instrutor', '🐎', 4, 2, 5, { arrows: 1, text: 'Em campo: a Arqueira atira 1 flecha a mais por turno.', fine: 'Já desistiu do alvo. Agora ensina a gritar "cuidado".' }),
  urso_flechas: criatura('Urso Cheio de Flechas', '🐻', 5, 4, 5, { fine: 'Nenhuma era para ele.' }),
  chuva_mira: magia('Chuva sem Mira', '🌧️', 3, 'Dispare 4 flechas de 1 de dano em inimigos aleatórios.', { fine: 'Se atirar bastante, uma delas chama de acerto.', ai: 'sempre', play: g => g.shoot(4) }),
  aljava: magia('Aljava Nova', '🪶', 2, 'Compre 2 cartas.', { fine: 'Veio com manual. Letra miúda demais.', ai: 'comprar', play: g => g.draw(2) }),
};
