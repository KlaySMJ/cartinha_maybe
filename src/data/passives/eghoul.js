// inicial: só sai depois de liberar o segundo baralho (o da Recaída); terceiro: só com o terceiro (Cemitério de Pets). Ver src/data/liberada.js.
export const eghoul = {
  contatos_antigos: { name: 'Contatos Antigos', icon: '📇', innate: true, text: 'A cada 2 turnos seus, no início do turno, uma carta aleatória do seu descarte volta para a mão. Ela conta como Revirada.', conta: side => 2 - side.turns % 2,
    onTurnStart: g => { if (g.side.turns % 2) return; const n = 1 + g.side.passives.filter(id => id === 'lista_contatos').length; for (let i = 0; i < n && g.pileToHand(); i++) if (!i) g.ativa('contatos_antigos'); } },
  lista_contatos: { name: 'Lista de Contatos', icon: '📒', cls: 'eghoul', text: 'Contatos Antigos devolve 2 cartas em vez de 1.' },
  ultima_mensagem: { name: 'Última Mensagem', icon: '✉️', cls: 'eghoul', text: 'Em cada luta, o primeiro Ao descartar ativa duas vezes.', dobraPrimeiro: true },
  contato_emergencia: { name: 'Contato de Emergência', icon: '🆘', cls: 'eghoul', text: 'Em cada luta, a primeira carta que você Revirar custa 2 a menos.', rummageCoupon: 2 },
  figurinha: { name: 'Figurinha', icon: '🧷', cls: 'eghoul', text: 'A cada 2 cartas que você descarta, restaure 1 de vida de um personagem aliado aleatório.', onDiscard: g => { if (g.side.descartadas % 2 === 0 && g.healAny(1)) g.ativa('figurinha'); } },
  fantasma_grudento: { name: 'Fantasma Grudento', icon: '👻', cls: 'eghoul', text: 'Comece cada luta com um Fantasminha 1/1 em campo.', onBattleStart: g => { if (g.summon('fantasminha')) g.ativa('fantasma_grudento'); } },
  contato_fixado: { name: 'Contato Fixado', icon: '📌', cls: 'eghoul', inicial: 'eghoul', text: 'No começo de cada luta, uma criatura aleatória do seu baralho vai para o descarte.', onBattleStart: g => { if (g.deckToPile()) g.ativa('contato_fixado'); } },
  dessa_vez: { name: 'Dessa Vez é Diferente', icon: '💞', cls: 'eghoul', inicial: 'eghoul', text: 'Em cada luta, a primeira criatura invocada do seu descarte recebe +2/+2.', onRevive: (g, c) => { if (g.side.once.dessa_vez) return; g.side.once.dessa_vez = true; g.buff(c.uid, 2, 2); g.ativa('dessa_vez'); } },
  osso_enterrado: { name: 'Osso Enterrado', icon: '🦴', cls: 'eghoul', terceiro: true, text: 'Comece cada luta com um Cachorrinho no descarte.', onBattleStart: g => { g.bury(['cachorrinho']); g.ativa('osso_enterrado'); } },
  barriga_cheia: { name: 'Barriga Cheia', icon: '😋', cls: 'eghoul', terceiro: true, text: 'A cada 2 turnos, ao remover uma carta do seu descarte, restaure 2 de vida.', onRemove: g => { const { once, turns } = g.side; if (once.barriga !== undefined && turns - once.barriga < 2) return; once.barriga = turns; g.heal(2); g.ativa('barriga_cheia'); } },
};
