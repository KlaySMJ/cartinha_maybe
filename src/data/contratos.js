// Classificação dos contratos e Características da Guilda.
// A mesma escala, de F a SSS, serve para duas coisas:
//   1. O contrato da run: o jogador escolhe a classe antes de começar. Cada classe acima de F soma uma característica.
//   2. A dificuldade de cada luta, pela chance de vitória medida no simulador (VITORIA) e pelas características. Só serve para o pagamento: a letra que a missão mostra é a do contrato.
import { ENEMIES } from './enemies/index.js';
import { VITORIA } from './vitorias.js';

export const CLASSES_CONTRATO = ['F', 'E', 'D', 'C', 'B', 'A', 'A+', 'S', 'S+', 'SS', 'SSS'];

// Uma por classe, na ordem: E tem só a primeira; SSS tem as dez.
// peso: quanto ela tira da chance de vitória, em logit, nas lutas em que vale (número, ou função da rodada). Conferido com "npm run classificar -- 110 --nivel=5" e "--nivel=10". vale(rodada, lista): em quais lutas ela pesa; sem isso, em todas. A lista evita contar duas vezes regras que se sobrepõem.
// A escada foi refeita em 29/12, medida em docs/ascensao-proposta.md. Os ids fas, mao e final são das regras antigas e ficaram por causa das runs salvas.
export const PLANTAO_ANTES = [5, 7]; // rodadas da Casa Cheia
export const CARACTERISTICAS = {
  vida: { nome: 'Chefe Bem Alimentado', texto: 'Chefes com +3 de vida.', peso: r => (r <= 4 ? .8 : .3) },
  fechado: { nome: 'Envelope Lacrado', texto: 'Um dos três pacotes vem fechado e mostra só o tipo.', peso: .04 },
  carta: { nome: 'Mão Extra', texto: 'O chefe começa com 1 carta a mais.', peso: .15 },
  loja: { nome: 'Estoque Baixo', texto: 'Loja com 2 opções e 1 moeda a menos.', peso: .06, vale: r => r > 3 },
  fas: { nome: 'Casa Cheia', texto: 'Chefe já com criatura nas rodadas 5 e 7.', peso: r => (r === 7 ? .8 : .1), vale: r => PLANTAO_ANTES.includes(r) },
  mao: { nome: 'Anomalia', texto: 'Cada luta tem um efeito sorteado, que vale para você e para o chefe.', peso: .1 }, // data/anomalias.js. O id é o da regra antiga, por causa das runs salvas
  fragil: { nome: 'Plano de Saúde Básico', texto: 'Você começa cada luta com 3 de vida a menos.', peso: .2 },
  passiva: { nome: 'Treinamento Corrido', texto: 'Cada oferta de passiva mostra 2 opções em vez de 3.', peso: .1, vale: r => r > 1 },
  plantao: { nome: 'Chefe de Plantão', texto: 'Da rodada 6 em diante, o chefe começa com uma criatura em campo.', peso: .35, vale: (r, lista) => r >= 6 && !(r === 7 && lista.includes('fas')) },
  final: { nome: 'Chefe Promovido', texto: 'Cada chefe ganha também a passiva de outro chefe, sorteada.', peso: .5 }, // data/promovidas.js
};
export const ORDEM = Object.keys(CARACTERISTICAS);
export const NIVEL_MAX = ORDEM.length;
export const caracteristicasDe = nivel => ORDEM.slice(0, nivel);

// Vitórias (%) do jogador simulado contra cada chefe, para quem chega a ele com um contrato F. Refaça com "npm run classificar".
export { VITORIA };
// Mínimo de vitórias (%) de cada nota; abaixo da última, SSS.
const CORTES = [95, 91, 87, 82, 76, 69, 60, 50, 38, 25];

const logit = p => Math.log(p / (1 - p));
// Chance estimada de vencer o chefe com esta classe e estas características. Sem classe (null), a média de todas: é ela que define o pagamento, igual para todo mundo.
const medida = (id, cls) => { const v = VITORIA[id] ?? {}, l = Object.values(v); return cls ? v[cls] ?? 80 : l.length ? l.reduce((n, x) => n + x, 0) / l.length : 80; };
export function chance(id, cls, lista = []) {
  const p = Math.min(.97, Math.max(.02, medida(id, cls) / 100)), r = ENEMIES[id].round;
  const peso = lista.reduce((n, k) => { const c = CARACTERISTICAS[k]; return n + (c.vale && !c.vale(r, lista) ? 0 : typeof c.peso === 'function' ? c.peso(r) : c.peso); }, 0);
  return 100 / (1 + Math.exp(+peso.toFixed(4) - logit(p))); // sem o resto do arredondamento, que faria a chance subir um fio
}
export function nota(id, cls, lista = []) {
  const p = chance(id, cls, lista), i = CORTES.findIndex(n => p >= n);
  return CLASSES_CONTRATO[i < 0 ? CORTES.length : i];
}
// Moedas pela dificuldade, além da moeda garantida da rodada (MOEDA_RODADA). Usa a média das classes: o chefe vale o mesmo para todas.
// [abaixo de quantos % de vitória, moedas a mais]
export const PAGA = [[38, 3], [80, 2], [90.4, 1]];
export const pagaMais = (id, lista = []) => { const p = chance(id, null, lista); return PAGA.find(([corte]) => p < corte)?.[1] ?? 0; };
