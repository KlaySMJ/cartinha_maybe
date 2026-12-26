// Boss final PROVISÓRIO, só para fechar a run. Não tem nada próprio: cartas, passivas, desenho e cenário vêm de outros inimigos.
// Quando o definitivo for escolhido, troque esta entrada e apague as linhas de "provisorio" (main.js, textos.js e art/index.js).
export const rodada10 = {
  provisorio: { round: 10, name: 'Boss Provisório', icon: '🐉', hp: 50, mission: 'Vencer quem está cobrindo a vaga de chefe final', tip: 'Acerte-o todo turno.',
    passives: ['bruxa', 'olhempramim'],
    deck: { pergaminho: 3, potro: 3, peixe_pernas: 3, resumo: 3, morcego_pe: 3, papagaio: 3, lootinho: 3, tartaruga_barriga: 3, cavalo_gente: 3, final_visto: 3, soldado47: 3, spoiler: 3, centauro_normal: 3, engenhoca: 1, duas_frentes: 1, dragao_frase: 1 } },
};
