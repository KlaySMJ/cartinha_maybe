// Serviço do Dia: uma run por dia, igual para todo mundo. A data vira a semente, que escolhe classe, baralho, poder, chefes e duas características do contrato.
import { CLASSES } from '../../data/classes/index.js';
import { ORDEM } from '../../data/contratos.js';
import { pick, shuffle } from '../rng.js';
import { newRun } from './index.js';

export const hoje = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; // dia do relógio do jogador
const semente = dia => { let h = 2166136261; for (const c of 'guilda' + dia) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h | 0; };
export function servicoDoDia(dia) {
  const s = { rng: semente(dia) }, cls = pick(s, Object.keys(CLASSES));
  const baralho = pick(s, ['base', 'novo']), poder = pick(s, [null, ...Object.keys(CLASSES[cls].poderes)]), regras = shuffle(s, ORDEM).slice(0, 2);
  return { dia, seed: semente(dia + '#'), cls, baralho, poder, caracteristicas: ORDEM.filter(k => regras.includes(k)) };
}
// As mesmas regras para todos: o quinto tipo entra, e as descobertas de cada jogador ficam de fora.
export const runDoDia = dia => { const { seed, cls, ...op } = servicoDoDia(dia); return Object.assign(newRun(seed, cls, { ...op, novas: true }), { marcas: {} }); };
