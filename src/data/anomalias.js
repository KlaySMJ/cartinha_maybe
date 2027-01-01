// Anomalias: a característica A+ do contrato. Cada luta tem uma, sorteada, e o efeito vale para você e para o chefe.
// Aqui ficam o nome, o texto, o desenho (id de uma carta) e os números que o motor lê (b.anomalia guarda o id). O que não é número está em src/engine/battle, sempre por anomalia(b).
import { shuffle } from '../engine/rng.js';

export const ANOMALIAS = {
  cafe: { nome: 'Café Forte', texto: 'Os dois lados começam com 1 de mana a mais.', arte: 'cafe', mana: 1 },
  promocao: { nome: 'Queima de Estoque', texto: 'A primeira carta de cada turno custa 1 a menos.', arte: 'doacao', menos: 1 },
  rush: { nome: 'Hora do Rush', texto: 'Todas as criaturas têm Investida.', arte: 'capanga', kw: 'Investida' },
  academia: { nome: 'Academia Aberta', texto: 'Toda criatura entra com +1/+1.', arte: 'ex_academia', atk: 1, hp: 1 },
  vidro: { nome: 'Vidro Fino', texto: 'Toda criatura entra com +2 de ataque e -1 de vida, até o mínimo de 1.', arte: 'espelho_torto', atk: 2, hp: -1 },
  piso: { nome: 'Piso Molhado', texto: 'No fim de cada turno, uma criatura aleatória sofre 1 de dano.', arte: 'gosminha', escorrega: 1 },
  substituto: { nome: 'Substituto Imediato', texto: 'A primeira criatura de cada lado que morrer no turno deixa um Substituto 1/1.', arte: 'substituto', deixa: 'substituto' },
  reuniao: { nome: 'Reunião Geral', texto: 'Cada compra de início de turno é de 2 cartas.', arte: 'mutirao', compra: 2 },
  mudanca: { nome: 'Dia de Mudança', texto: 'A cada 3 turnos do chefe, todas as criaturas voltam para a mão.', arte: 'ogro', cada: 3 },
  conta: { nome: 'Conta Dividida', texto: 'Quando uma criatura fere um herói e ele sobrevive, o herói dela sofre 1 de dano.', arte: 'rescisao', volta: 1 },
};
export const anomalia = b => ANOMALIAS[b.anomalia] ?? {};
// A anomalia de cada rodada sai da semente da run: recarregar não muda, e nenhuma se repete na mesma run. Não usa o sorteio da run, para não mexer no resto dela.
export const anomaliaDe = run => (run.caracteristicas?.includes('mao') ? shuffle({ rng: Math.imul(run.seed ^ 0x5bd1e995, 2654435761) | 0 }, Object.keys(ANOMALIAS))[(run.round - 1) % Object.keys(ANOMALIAS).length] : null);
