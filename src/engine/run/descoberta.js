// Descoberta: a oferta de carta especial. Não é um sorteio cego: pesa a classe, o tipo que domina o baralho, as passivas
// escolhidas e o que o jogador já liberou (run.descobertas).
import { CARDS } from '../../data/cards/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { rand } from '../rng.js';

// Tipos com que cada carta especial comum combina. As de descoberta trazem o próprio "estilo".
export const AFINIDADE = {
  dragao_bolso: ['ligeiros'], trex: ['brutamontes', 'descartaveis'], fenix: ['descartaveis', 'ligeiros'], cavalo_troia: ['descartaveis', 'brutamontes'], lich: ['descartaveis'], revoada: ['descartaveis', 'ligeiros'], espada_pedra: ['equipados', 'ligeiros'], botao: ['captura', 'descartaveis'],
  espada_fala: ['forja'], lamina_laser: ['forja', 'golpe'], tartaruga: ['forja', 'golpe'], kitsune: ['sombras'], origami: ['golpe', 'forja'], chuva: ['arremesso', 'veneno'], lua: ['forja', 'arremesso'], replay: ['golpe', 'veneno'],
  gato_teclado: ['spam', 'aovivo'], ia: ['spam', 'aovivo', 'nuvem'], nave_mae: ['bots', 'spam'], modo_deus: ['malware'], satelite: ['malware'], voltar_tempo: ['malware', 'bots'], cheat: ['spam', 'bots'], bola_cristal: ['nuvem', 'malware'],
};
const estilosDe = id => (CARDS[id].estilo ? [CARDS[id].estilo] : AFINIDADE[id] || []);
// Quantas cartas de cada tipo da classe o baralho tem.
export function contaTipos(deck, cls) { const n = Object.fromEntries(Object.keys(CLASSES[cls].archetypes).map(k => [k, 0])); for (const id of deck) if (CARDS[id].arch in n) n[CARDS[id].arch]++; return n; }

// Por que a carta combina com esta run: o tipo mais comum entre os dela, ou uma passiva. Vazio quando não combina.
const MINIMO = 3; // cartas do tipo para ele contar como plano de jogo
export function motivo(run, id) {
  const n = contaTipos(run.deck, run.cls), tipo = estilosDe(id).sort((x, y) => n[y] - n[x])[0];
  const passiva = (CARDS[id].passivas || []).find(p => run.passives.includes(p)) ?? (CARDS[id].passivas || []).find(p => p === CLASSES[run.cls].passive);
  if (tipo && n[tipo] >= MINIMO) return { tipo, n: n[tipo], texto: `Combina com ${CLASSES[run.cls].archetypes[tipo]}: ${n[tipo]} cartas no baralho` };
  if (passiva) return { passiva, texto: `Combina com a passiva ${PASSIVES[passiva].name}` };
  return null;
}
// Peso no sorteio. Carta de um tipo que o baralho não usa quase não aparece.
export function peso(run, id) {
  const n = contaTipos(run.deck, run.cls), total = Object.values(n).reduce((a, x) => a + x, 0) || 1, tipo = Math.max(0, ...estilosDe(id).map(k => n[k] / total));
  const passivas = (CARDS[id].passivas || []).filter(p => run.passives.includes(p)).length;
  const base = CARDS[id].descoberta ? (CARDS[id].estilo ? .1 : .6) : 1;
  return base + tipo * 6 + passivas * 2;
}
const sorteia = (run, ids) => { let r = rand(run) * ids.reduce((n, id) => n + peso(run, id), 0); return ids.find(id => (r -= peso(run, id)) <= 0) ?? ids.at(-1); };

// Três cartas especiais que ainda não estão no baralho: a primeira combina com o plano do jogador, se houver alguma; as outras saem por peso,
// e pelo menos uma é das comuns, para a oferta não virar sempre a mesma.
export function makeSpecials(run) {
  let livres = Object.keys(CARDS).filter(id => CARDS[id].special === run.cls && !run.deck.includes(id) && (!CARDS[id].descoberta || run.descobertas?.includes(id)));
  const out = [], tira = id => { out.push(id); livres = livres.filter(x => x !== id); };
  const combina = livres.filter(id => motivo(run, id)); if (combina.length) tira(sorteia(run, combina));
  while (out.length < 3 && livres.length) {
    const comuns = livres.filter(id => !CARDS[id].descoberta), falta = out.length === 2 && comuns.length && out.every(id => CARDS[id].descoberta);
    tira(sorteia(run, falta ? comuns : livres));
  }
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand(run) * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } // a que combina não fica sempre no mesmo lugar
  return out;
}
