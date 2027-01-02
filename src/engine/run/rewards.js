// Sorteio das recompensas.
import { CARDS } from '../../data/cards/index.js';
import { CLASSES, PRONTAS } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { FREELA_CHANCE, FREELA_FROM, PACK_SIZE } from '../../data/config.js';
import { pick, rand, shuffle } from '../rng.js';
import { solta } from './descoberta.js';
import { liberada, tipoLiberado } from '../../data/liberada.js';

export { makeSpecials } from './descoberta.js';

// Tipos e cartas que a run pode oferecer. O quinto tipo e as iniciais do segundo baralho dependem do desbloqueio (run.novas); o sexto tipo e tudo do terceiro baralho, de run.terceiras. As recompensas novas dos tipos antigos valem sempre.
export const archetypesOf = run => Object.keys(CLASSES[run.cls].archetypes).filter(a => tipoLiberado(run, CLASSES[run.cls], a));
export const cartasDe = (arch, run) => Object.keys(CARDS).filter(id => CARDS[id].arch === arch && liberada(run, CARDS[id]) && solta(run, id));
export const daClasse = run => archetypesOf(run).flatMap(a => cartasDe(a, run));

// Freela: tipos de outra classe que servem para qualquer uma. Ficam fora as cartas que dependem de arma ou de um baralho próprio, e o quinto tipo.
// A lista é de ids, e não uma busca no texto, para não depender da redação nem do idioma. O teste cobra carta nova que cite arma.
export const USA_ARMA = new Set('aprendiz ferreira clone_malfeito sapo_burocrata bomba_fumaca vapor discipulo raposa tutorial grito fita bigorna afiador cosplay manual bumerangue acertou jogar_fora colecionadora malabarista caixa_kunais ultimo_capitulo dardos_bar sensei tres_episodios rival bigorna_estima garantia disco_praia cao_busca'.split(' '));
const servePraTodos = id => { const d = CARDS[id]; return d.type !== 'arma' && !d.inicial && !d.terceiro && !d.needsDeck && !d.needsScripts && !USA_ARMA.has(id); };
export const freelas = run => PRONTAS.filter(k => k !== run.cls).flatMap(k => Object.keys(CLASSES[k].archetypes).filter(a => ![CLASSES[k].novo?.arch, CLASSES[k].terceiro?.tipoNovo].includes(a)).map(arch => ({ cls: k, arch, pool: cartasDe(arch, run).filter(servePraTodos) }))).filter(f => f.pool.length >= PACK_SIZE);

export function makePacks(run, size = 3) {
  const arma = id => CARDS[id].type === 'arma';
  const monta = (arch, cartas) => {
    const todas = shuffle(run, cartas), uma = todas.find(arma), fila = todas.filter(id => !arma(id) || id === uma); // no máximo 1 arma por pacote: as outras encalham na mão
    if (arma(fila[0])) fila.splice(2, 0, fila.shift()); // a primeira pode vir em dobro
    const ids = fila.slice(0, size);
    if (rand(run) < 0.4) ids[1] = ids[0];
    if (rand(run) < 0.45) ids[size - 1] = pick(run, cartasDe('neutra', run));
    return { arch, cards: ids };
  };
  const tipos = shuffle(run, archetypesOf(run)).slice(0, 3); while (tipos.length < 3) tipos.push(tipos[0]); // classe em montagem: um tipo só
  const packs = tipos.map(arch => monta(arch, cartasDe(arch, run)));
  if (run.round >= FREELA_FROM && rand(run) < FREELA_CHANCE) { const f = pick(run, freelas(run)); packs[2] = { ...monta(f.arch, f.pool), freela: f.cls }; }
  if (run.caracteristicas?.includes('fechado')) pick(run, packs).fechado = true; // Envelope Lacrado: só mostra o tipo
  return packs;
}
// Depois de um boss: normais e de boss no mesmo sorteio, com pelo menos uma de boss.
export function makeBossPassives(run, n = 3) {
  const free = shuffle(run, Object.keys(PASSIVES).filter(id => [run.cls, 'geral'].includes(PASSIVES[id].cls) && liberada(run, PASSIVES[id]) && !run.passives.includes(id)));
  const first = free.find(id => PASSIVES[id].boss);
  return shuffle(run, [first, ...free.filter(id => id !== first).slice(0, n - 1)]);
}
// Carta da loja: qualquer uma dos arquétipos da classe, sem as especiais.
export const shopCard = run => pick(run, daClasse(run));
// run.evita: passivas que o jogador acabou de ver (na última run da classe ou na oferta anterior); só voltam se faltar opção.
export function makePassives(run) {
  const novas = l => { const v = shuffle(run, l), e = run.evita || []; return [...v.filter(id => !e.includes(id)), ...v.filter(id => e.includes(id))]; };
  const free = Object.keys(PASSIVES).filter(id => PASSIVES[id].cls && !PASSIVES[id].boss && liberada(run, PASSIVES[id]) && !run.passives.includes(id));
  const own = novas(free.filter(id => PASSIVES[id].cls === run.cls)).slice(0, !run.passives.length && run.caracteristicas?.includes('passiva') ? 1 : 2); // Treinamento Corrido
  const quantas = !run.passives.length && run.caracteristicas?.includes('passiva') ? 2 : 3; // classe sem passivas próprias completa com as gerais
  return (run.evita = [...own, ...novas(free.filter(id => PASSIVES[id].cls === 'geral')).slice(0, own.length ? 1 : quantas)]);
}
