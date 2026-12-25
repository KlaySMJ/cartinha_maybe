// A partir da rodada 6, os inimigos têm duas passivas.
export const rodada6 = {
  medusa: { round: 6, name: 'Medusa de Ressaca', icon: '🕶️', hp: 24, mission: 'Pedir silêncio na festa da Medusa', tip: 'Quando ela tira os óculos, atacar custa caro.',
    passives: ['medusa', 'cobras'],
    deck: { cobrinha: 6, convidado: 5, satiro: 4, gorgona: 3, ciclope: 3, olhar: 3, dor: 3, jarra: 3 } },
  flautista: { round: 6, name: 'Flautista Desafinado', icon: '🪈', hp: 24, mission: 'Comprar a flauta. Qualquer preço.', tip: 'Ele leva sua criatura mais fraca. Deixe uma isca.',
    passives: ['flautista', 'praga'],
    deck: { rato_coral: 6, aldeao: 5, alaude: 4, bobo: 3, carroca: 3, solo: 3, bis_ninguem: 3, vendedor: 3 } },
  semcabeca: { round: 6, name: 'Cavaleiro sem Cabeça', icon: '🎃', hp: 22, mission: 'Devolver uma cabeça perdida', tip: 'Cada morte o irrita. Escolha quem matar e ataque o herói.',
    passives: ['semcabeca', 'pavio'],
    deck: { morcego_abobora: 6, escudeiro_assombrado: 5, cavalo_trevas: 4, carruagem: 3, abobora: 3, machado: 3, cabeca: 3, cartaz: 3 } },
};
