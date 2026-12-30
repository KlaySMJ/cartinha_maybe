// Oferta de carta especial. As de Descoberta entram depois de liberadas (solta). Não é um sorteio cego: pesa os tipos do baralho.
import { CARDS } from '../../data/cards/index.js';
import { CLASSES } from '../../data/classes/index.js';
import { liberada } from '../../data/liberada.js';
import { rand } from '../rng.js';

// Carta de Descoberta só entra depois de liberada pelo jogador. Daí em diante é igual às outras do grupo dela.
export const solta = (run, id) => !CARDS[id].descoberta || !!run.descobertas?.includes(id);

// Tipos com que cada carta especial combina.
export const AFINIDADE = {
  dragao_bolso: ['ligeiros'], trex: ['brutamontes', 'descartaveis'], fenix: ['descartaveis', 'ligeiros'], cavalo_troia: ['descartaveis', 'brutamontes'], lich: ['descartaveis'], revoada: ['descartaveis', 'ligeiros'], espada_pedra: ['equipados', 'ligeiros'], botao: ['captura', 'descartaveis'], cacadora_lendas: ['safari', 'brutamontes'], parque: ['safari'], hidra: ['descartaveis', 'brutamontes'], churrasco: ['descartaveis', 'ligeiros'],
  espada_fala: ['forja'], lamina_laser: ['forja', 'golpe'], tartaruga: ['forja', 'golpe'], kitsune: ['sombras'], origami: ['golpe', 'forja'], chuva: ['arremesso', 'veneno'], lua: ['forja', 'arremesso'], replay: ['golpe', 'veneno'], duble: ['sombras', 'golpe'], motosserra: ['forja', 'veneno'], mestre_woo: ['bateevolta', 'forja'], crime_perfeito: ['bateevolta'],
  gato_teclado: ['spam', 'aovivo'], ia: ['spam', 'aovivo', 'nuvem'], nave_mae: ['bots', 'spam'], modo_deus: ['malware'], satelite: ['malware'], voltar_tempo: ['malware', 'bots'], cheat: ['spam', 'bots'], bola_cristal: ['nuvem', 'malware'], formatar: ['malware'], robo_sucata: ['spam', 'nuvem'], caminhao_brinquedo: ['bots'], jiad: ['bots', 'spam'],
  casa_assombrada: ['ghosting', 'redflag'], ex_vampiro: ['ghosting', 'recaida'], mais_uma_vez: ['recaida', 'exposed'], rainha_drama: ['ghosting'], sumi_vida: ['pets'], noiva_carnical: ['recaida', 'redflag'], cerberuszinho: ['pets'], baile_mortos: ['recaida', 'redflag'],
};
const estilosDe = id => AFINIDADE[id] || [];
// Quantas cartas de cada tipo da classe o baralho tem.
export function contaTipos(deck, cls) { const n = Object.fromEntries(Object.keys(CLASSES[cls].archetypes).map(k => [k, 0])); for (const id of deck) if (CARDS[id].arch in n) n[CARDS[id].arch]++; return n; }

// Por que a carta combina com esta run: o tipo mais comum entre os dela. Vazio quando não combina.
const MINIMO = 3; // cartas do tipo para ele contar como plano de jogo
export function motivo(run, id) {
  const n = contaTipos(run.deck, run.cls), tipo = [...estilosDe(id)].sort((x, y) => n[y] - n[x])[0];
  return n[tipo] >= MINIMO ? { tipo, n: n[tipo] } : null;
}
// Peso no sorteio: carta que combina com o baralho aparece mais.
export function peso(run, id) {
  const n = contaTipos(run.deck, run.cls), total = Object.values(n).reduce((a, x) => a + x, 0) || 1;
  return 1 + Math.max(0, ...estilosDe(id).map(k => n[k] / total)) * 6;
}
const sorteia = (run, ids) => { let r = rand(run) * ids.reduce((n, id) => n + peso(run, id), 0); return ids.find(id => (r -= peso(run, id)) <= 0) ?? ids.at(-1); };

// Três cartas especiais que ainda não estão no baralho: a primeira combina com o plano do jogador, se houver alguma; as outras saem por peso.
export function makeSpecials(run) {
  let livres = Object.keys(CARDS).filter(id => CARDS[id].special === run.cls && !run.deck.includes(id) && liberada(run, CARDS[id]) && solta(run, id));
  const out = [], tira = id => { out.push(id); livres = livres.filter(x => x !== id); };
  const combina = livres.filter(id => motivo(run, id)); if (combina.length) tira(sorteia(run, combina));
  while (out.length < 3 && livres.length) tira(sorteia(run, livres));
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand(run) * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } // a que combina não fica sempre no mesmo lugar
  return out;
}
