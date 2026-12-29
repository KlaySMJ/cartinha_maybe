// Classificação dos contratos e Características da Guilda.
// A mesma escala, de F a SSS, serve para duas coisas:
//   1. O contrato da run: o jogador escolhe a classe antes de começar. Cada classe acima de F soma uma característica.
//   2. A dificuldade de cada luta, pela chance de vitória medida no simulador (VITORIA) e pelas características. Só serve para o pagamento: a letra que a missão mostra é a do contrato.
import { ENEMIES } from './enemies/index.js';
import { VITORIA } from './vitorias.js';

export const CLASSES_CONTRATO = ['F', 'E', 'D', 'C', 'B', 'A', 'A+', 'S', 'S+', 'SS', 'SSS'];

// Uma por classe, na ordem: E tem só a primeira; SSS tem as dez.
// peso: quanto ela tira da chance de vitória, em logit, nas lutas em que vale (número, ou função da rodada). Conferido com "npm run classificar -- 110 --nivel=5" e "--nivel=10". vale(rodada, id): em quais lutas ela pesa; sem isso, em todas.
export const CARACTERISTICAS = {
  vida: { nome: 'Chefe Bem Alimentado', texto: 'Chefes com +3 de vida.', peso: r => (r <= 4 ? .8 : .3) },
  fechado: { nome: 'Envelope Lacrado', texto: 'Um dos três pacotes vem fechado e mostra só o tipo.', peso: .04 },
  carta: { nome: 'Mão Extra', texto: 'O chefe começa com 1 carta a mais.', peso: .15 },
  loja: { nome: 'Estoque Baixo', texto: 'A loja mostra 2 opções em vez de 3.', peso: .04, vale: r => r > 3 },
  fas: { nome: 'Casa Cheia', texto: 'O Bis do Silverpawn chama três Fãs.', peso: .3, vale: (r, id) => id === 'silverpawn' },
  mao: { nome: 'Corte de Pessoal', texto: 'Nas rodadas 4 e 8, você começa com 1 carta a menos.', peso: .35, vale: r => r === 4 || r === 8 },
  fragil: { nome: 'Plano de Saúde Básico', texto: 'Você começa cada luta com 2 de vida a menos.', peso: .15 },
  passiva: { nome: 'Treinamento Corrido', texto: 'A primeira passiva oferece 2 opções.', peso: .04, vale: r => r > 1 },
  plantao: { nome: 'Chefe de Plantão', texto: 'Da rodada 6 em diante, o chefe começa com uma criatura em campo.', peso: .35, vale: r => r >= 6 },
  final: { nome: 'Juros sobre Juros', texto: 'O chefe da rodada 10 tem mais 10 de vida.', peso: .35, vale: r => r === 10 },
};
export const ORDEM = Object.keys(CARACTERISTICAS);
export const NIVEL_MAX = ORDEM.length;
export const caracteristicasDe = nivel => ORDEM.slice(0, nivel);

// Vitórias (%) do jogador simulado contra cada chefe, para quem chega a ele com um contrato F. Refaça com "npm run classificar".
export { VITORIA };
// Mínimo de vitórias (%) de cada nota; abaixo da última, SSS.
const CORTES = [95, 91, 87, 82, 76, 69, 60, 50, 38, 25];

const logit = p => Math.log(p / (1 - p));
// Chance estimada de vencer o chefe com esta classe e estas características.
export function chance(id, cls, lista = []) {
  const p = Math.min(.97, Math.max(.02, (VITORIA[id]?.[cls] ?? 80) / 100)), r = ENEMIES[id].round;
  const peso = lista.reduce((n, k) => { const c = CARACTERISTICAS[k]; return n + (c.vale && !c.vale(r, id) ? 0 : typeof c.peso === 'function' ? c.peso(r) : c.peso); }, 0);
  return 100 / (1 + Math.exp(peso - logit(p)));
}
export function nota(id, cls, lista = []) {
  const p = chance(id, cls, lista), i = CORTES.findIndex(n => p >= n);
  return CLASSES_CONTRATO[i < 0 ? CORTES.length : i];
}
// Moedas que a missão paga pela dificuldade, ao vencer.
export const PAGA = { F: 0, E: 0, D: 0, C: 0, B: 0, A: 1, 'A+': 1, S: 2, 'S+': 2, SS: 3, SSS: 3 };
