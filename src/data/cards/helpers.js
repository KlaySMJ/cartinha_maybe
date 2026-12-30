// Construtores de carta. Os efeitos recebem "g", o contexto criado em engine/battle/effects.js.
//   target: alvos exigidos, em ordem: 'aliada' | 'inimiga' | 'criatura' | 'inimigo' (criatura ou herói inimigo) | 'aliado' (criatura sua ou seu herói)
//   arch:   arquétipo usado para montar os pacotes de recompensa ('neutra' para cartas neutras)
//   onHurt: na primeira vez que a criatura sofre dano, mesmo que morra
//   special: classe dona da carta especial (só em especiais.js)
//   ai:     dica de uso para o inimigo: 'remover' | 'varrer' | 'grito' | 'invocar' | 'campo' | 'equipar' | 'maldicao'
//   tribe:   grupo da criatura ('rato'); side.fallen conta as mortes de cada grupo na luta, e side.graves guarda quem morreu
//   onEnd (campo): no fim do turno de quem jogou
//   horda:   recebe +1/+1 para cada outra criatura desse grupo do mesmo lado
//   burn (campo): dano na primeira criatura inimiga que ataca em cada turno; guard (campo): quanto ela causa a menos no herói
//   foeAtk (campo): muda o ataque das criaturas do oponente · resort (campo): ver attack, em actions.js
//   revenge: maldição que gruda em quem matar esta criatura em combate
//   extraAtk(side, c): ataque que varia com o estado da luta · frail: sofre o dobro no combate com criaturas
//   saving(side): desconto no custo desta carta; selfDamage: dano que ela causa ao próprio herói (o inimigo não a joga se for morrer)
//   onPassiveKill(g): campo; uma flecha de passiva matou uma criatura; aim: campo; a rajada vira uma flecha só, mais forte
//   onEquipped(g): recebeu um equipamento do próprio lado; onAttach(g) (equipamento): acabou de ser preso à criatura
//   onThrow(g): você fez um Arremesso (g.throwAt); onBreak(g): sua arma quebrou; scriptPower: dano a mais dos seus Scripts
//   needsDeck: só pode ser jogada se houver essa carta no baralho; needsScripts: só depois de um Script nesta luta
//   onAttacked(g, quem): uma criatura atacou esta
//   onAllyIn(g, c): outra criatura entrou do mesmo lado
//   onTurnStart(g) e onTurnEnd(g) (criatura): no início e no fim do turno do dono, enquanto ela estiver em campo
//   onBarrel(g): um barril do mesmo lado quebrou
//   drown (campo): criaturas do oponente com essa vida ou menos não atacam
//   onStrike(g) (arma): depois de cada golpe do herói com ela
//   onFoeCard(g, n) (criatura): o oponente jogou a carta de número n neste turno
//   onWearerAttack(g) (equipamento): a criatura que o carrega atacou
//   onFoeEnd(g) (campo): no fim do turno do oponente de quem jogou
//   needsFoeCreature: só pode ser jogada com uma criatura inimiga em campo
//   thorns: dano que quem ataca esta criatura sofre, inclusive um herói; onKill(g): ela matou uma criatura em combate
//   semDivisao: a morte desta criatura não conta para a Divisão Celular do Slime
//   forever (arma): não gasta durabilidade e não pode ser trocada
//   dmgOn(atk, hp): dano da magia "remover" que depende do alvo (a IA usa no lugar de dmg)
//   terceiro: carta do terceiro baralho ou que chega com ele (ver src/data/liberada.js)
//   onSwing(g): a criatura atacou, mesmo que tenha morrido no golpe · onTick(g) (equipamento): no início do turno de quem o prendeu
//   onReturn(g) (criatura ou arma): uma criatura do mesmo lado voltou para a mão · onAllyIn(g, c) também em arma, só no turno do dono
//   onTracked(g, c): você jogou uma criatura rastreada · firstCreature (campo): desconto na primeira criatura do turno
//   needsTracked: só depois de jogar uma rastreada · needsAlly: criaturas suas necessárias · distintos: os alvos não podem se repetir
//   onDiscard(g): esta carta foi descartada da mão por um efeito · onMyDiscard(g, carta) (criatura): você descartou uma carta por efeito
//   onRemoved(g): esta carta foi removida do descarte (g.carta) · onMyRemove(g, carta) (criatura): você removeu uma carta do descarte
//   onRevive(g) (criatura): foi invocada do descarte do dono; nesse caso, o Ao entrar não ativa
//   onClose(g) (campo): no fim do turno de quem jogou, antes de tudo; pode pedir uma escolha, e o turno espera
//   fim(g, cartas): depois da escolha pedida com "por" · needsPile: cartas exigidas no descarte (ver pilhaServe, em queries.js)
//   vaiEmbora: depois de causar dano em combate, vai para o descarte sem morrer · dobraDescarte: um Ao descartar seu por turno ativa duas vezes
//   rummageSaving e rummageLess (campo): desconto da carta Revirada e opções a menos ao Revirar
//   ameaca: quanto o inimigo soma ao valor da criatura ao escolher um alvo
//   Inverter (g.invert) e calar (g.mute) estão em effects.js; uma criatura calada usa a ficha vazia de queries.js
export const criatura = (name, icon, cost, atk, hp, extra = {}) => ({ type: 'criatura', name, icon, cost, atk, hp, kw: [], text: '', ...extra });
export const magia = (name, icon, cost, text, extra = {}) => ({ type: 'magia', name, icon, cost, text, ...extra });
export const equipamento = (name, icon, cost, text, extra = {}) => ({ type: 'equipamento', name, icon, cost, text, target: ['aliada'], ...extra });
export const campo = (name, icon, cost, text, extra = {}) => ({ type: 'campo', name, icon, cost, text, ...extra });
export const arma = (name, icon, cost, atk, dur, extra = {}) => ({ type: 'arma', name, icon, cost, atk, dur, kw: [], text: '', ...extra });

export const TYPE_NAMES = { arma: 'Arma', criatura: 'Criatura', magia: 'Magia', equipamento: 'Equipamento', campo: 'Magia de campo' };
