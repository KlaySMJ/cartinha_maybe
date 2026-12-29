// Serviço do Dia: uma run por dia, igual para todo mundo. A data vira a semente, que escolhe classe, cartas iniciais, poder, chefes e duas características do contrato.
import { CLASSES } from '../../data/classes/index.js';
import { CARDS } from '../../data/cards/index.js';
import { ORDEM } from '../../data/contratos.js';
import { pick, shuffle } from '../rng.js';
import { newRun } from './index.js';

export const hoje = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; // dia do relógio do jogador
const semente = dia => { let h = 2166136261; for (const c of 'guilda' + dia) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h | 0; };
// Dez cartas iniciais da classe, sorteadas entre os três baralhos dela. As cópias de cada carta são as que existem neles.
// Refaz o sorteio até a mão ser jogável: criaturas baratas para ocupar a mesa e, no Shinobi, uma arma para receber as Oferendas.
const baratas = l => l.filter(id => CARDS[id].type === 'criatura' && CARDS[id].cost <= 3).length;
export function baralhoSorteado(seed, cls) {
  const s = { rng: seed | 0 }, todas = [...CLASSES[cls].deck, ...CLASSES[cls].novo.deck, ...CLASSES[cls].terceiro.deck], l = () => shuffle(s, todas).slice(0, CLASSES[cls].deck.length);
  let d = l(); while (baratas(d) < 4 || (cls === 'shinobi' && !d.some(id => CARDS[id].type === 'arma'))) d = l();
  return d.sort((x, y) => CARDS[x].cost - CARDS[y].cost || (x < y ? -1 : x > y ? 1 : 0));
}
export function servicoDoDia(dia) {
  const s = { rng: semente(dia) }, cls = pick(s, Object.keys(CLASSES));
  pick(s, [0, 1]); // era o sorteio entre os dois baralhos prontos; fica para não mudar a classe e as regras dos dias
  const poder = pick(s, [null, ...Object.keys(CLASSES[cls].poderes)]), regras = shuffle(s, ORDEM).slice(0, 2);
  return { dia, seed: semente(dia + '#'), cls, baralho: 'sorteado', deck: baralhoSorteado(semente(dia + 'baralho'), cls), poder, caracteristicas: ORDEM.filter(k => regras.includes(k)) };
}
// As mesmas regras para todos: o quinto e o sexto tipos entram, e as descobertas de cada jogador ficam de fora.
export const runDoDia = dia => { const { seed, cls, ...op } = servicoDoDia(dia); return Object.assign(newRun(seed, cls, { ...op, novas: true, terceiras: true }), { marcas: {} }); };
