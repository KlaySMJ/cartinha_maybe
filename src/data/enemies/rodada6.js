// A partir da rodada 6, os inimigos têm duas passivas.
export const rodada6 = {
  medusa: { round: 6, name: 'Medusa de Ressaca', icon: '🕶️', hp: 24, mission: 'Pedir silêncio na festa da Medusa', tip: 'Quando ela tira os óculos, atacar custa caro.',
    passives: ['medusa', 'cobras'],
    deck: { cobrinha: 3, convidado: 3, satiro: 3, gorgona: 3, perseus: 3, minotauro_baladeiro: 1, ciclope: 3, olhar: 3, saida_francesa: 2, dor: 3, jarra: 3 } },
  flautista: { round: 6, name: 'Flautista Desafinado', icon: '🪈', hp: 24, mission: 'Comprar a flauta. Qualquer preço.', tip: 'Ele leva sua criatura mais fraca. Deixe uma isca.',
    passives: ['flautista', 'praga'],
    deck: { rato_coral: 3, aldeao: 3, alaude: 3, bobo: 3, carroca: 3, solo: 3, turne_mundial: 2, rato_nao_para: 2, nota_desafinada: 1, nota_errada: 1, bis_ninguem: 3, vendedor: 3 } },
  semcabeca: { round: 6, name: 'Cavaleiro sem Cabeça', icon: '🎃', hp: 22, mission: 'Devolver uma cabeça perdida', tip: 'Cada morte o irrita. Escolha quem matar e ataque o herói.',
    passives: ['semcabeca', 'pavio'],
    deck: { morcego_abobora: 3, escudeiro_assombrado: 3, cavalo_trevas: 3, carruagem: 3, abobora: 3, machado: 3, de_novo_nao: 2, tochas: 3, pe_de_pano: 1, cabeca: 3, cartaz: 3 } },
};
