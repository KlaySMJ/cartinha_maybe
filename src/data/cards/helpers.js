// Construtores de carta. Os efeitos recebem "g", o contexto criado em engine/battle/effects.js.
//   target: alvos exigidos, em ordem: 'aliada' | 'inimiga' | 'criatura' | 'inimigo' (criatura ou herói)
//   arch:   arquétipo usado para montar os pacotes de recompensa ('neutra' para cartas neutras)
//   onHurt: na primeira vez que a criatura sofre dano, mesmo que morra
//   special: classe dona da carta especial (só em especiais.js)
//   ai:     dica de uso para o inimigo: 'remover' | 'varrer' | 'grito' | 'invocar' | 'campo' | 'equipar' | 'maldicao'
//   tribe:   grupo da criatura ('rato'); side.fallen conta as mortes de cada grupo na luta
//   horda:   recebe +1/+1 para cada outra criatura desse grupo do mesmo lado
//   extraAtk(side): ataque que varia com o estado da luta · frail: sofre o dobro no combate com criaturas
//   onAllyIn(g, c): outra criatura entrou do mesmo lado
export const criatura = (name, icon, cost, atk, hp, extra = {}) => ({ type: 'criatura', name, icon, cost, atk, hp, kw: [], text: '', ...extra });
export const magia = (name, icon, cost, text, extra = {}) => ({ type: 'magia', name, icon, cost, text, ...extra });
export const equipamento = (name, icon, cost, text, extra = {}) => ({ type: 'equipamento', name, icon, cost, text, target: ['aliada'], ...extra });
export const campo = (name, icon, cost, text, extra = {}) => ({ type: 'campo', name, icon, cost, text, ...extra });
export const arma = (name, icon, cost, atk, dur, extra = {}) => ({ type: 'arma', name, icon, cost, atk, dur, kw: [], text: '', ...extra });

export const TYPE_NAMES = { arma: 'Arma', criatura: 'Criatura', magia: 'Magia', equipamento: 'Equipamento', campo: 'Magia de campo' };
