// Jogador automático do simulador. Planeja o turno inteiro e pensa na resposta do inimigo.
//   1. Procura sequências de jogadas, guardando só as mais promissoras a cada passo (busca em feixe).
//   2. Para as melhores, simula o turno do inimigo algumas vezes, com mão e baralho dele embaralhados: não espia nada.
//   3. Executa a melhor. Se algo aleatório sair diferente do previsto, planeja de novo.
import { readFileSync } from 'node:fs';
import { CARDS } from '../src/data/cards/index.js';
import { poderDe } from '../src/data/classes/index.js';
import { act, attackTargets, canAttack, canHeroAttack, canOffer, canRetreat, find, getAtk, getWeaponAtk, hasKw, heroAttackTargets, openSlots, validTargets, whyNotPlay, whyNotPower } from '../src/engine/battle/index.js';
import { enemyTurn, value } from '../src/engine/ai/index.js';
import { shuffle } from '../src/engine/rng.js';
import { chooseMission, leaveShop, quadroDe, refusePack, takePack, takePassive, takeSpecial, winBattle } from '../src/engine/run/index.js';
import { podeRolar, rollShop, SHOP, useShop, whyNotShop } from '../src/engine/run/shop.js';
import { chance } from '../src/data/contratos.js';

export const NIVEIS = { rapido: { feixe: 6, finais: 4, respostas: 2, horizonte: 1 }, normal: { feixe: 12, finais: 8, respostas: 4, horizonte: 1 }, forte: { feixe: 24, finais: 14, respostas: 8, horizonte: 3 } };

const copia = x => { if (x === null || typeof x !== 'object') return x; if (Array.isArray(x)) return x.map(copia); const o = {}; for (const k in x) o[k] = copia(x[k]); return o; };
const combos = (l, k) => k === 0 ? [[]] : l.flatMap((x, i) => combos(l.slice(i + 1), k - 1).map(r => [x, ...r]));
const media = l => l.reduce((a, n) => a + n, 0) / l.length;

export function acoes(b) {
  const p = b.sides.player, out = [], vistas = new Set();
  if (b.escolha?.tipo && b.escolha.tipo !== 'rastrear') { // as escolhas da E-Ghoul, de min a n cartas; iguais contam uma vez
    const { cartas, n = 1, min = 1, tipo } = b.escolha, cara = c => c.id + '/' + (c.menos || 0), vistos = new Set(), lista = [];
    for (let k = min; k <= n; k++) for (const l of combos(k > 1 ? cartas.slice(0, 9) : cartas, k)) for (const q of tipo === 'copiar' ? [l, [...l].reverse()] : [l]) { const m = tipo === 'copiar' ? q.map(cara).join() : q.map(cara).sort().join(); if (!vistos.has(m)) { vistos.add(m); lista.push({ t: 'choose', uid: q.map(c => c.uid) }); } }
    return lista;
  }
  if (b.escolha) return b.escolha.cartas.filter(c => CARDS[c.id].type === 'criatura').map(c => ({ t: 'choose', uid: c.uid })); // Entrevista em Grupo e Rastrear
  for (const c of p.hand) {
    const igual = c.id + (c.cap ? '*' : '') + (c.rast ? '~' : '') + ((c.menos || 0) + (c.menosTurno || 0) || '');
    if (vistas.has(igual) || whyNotPlay(b, 'player', c.uid)) continue;
    vistas.add(igual); // cópias iguais na mão são a mesma jogada
    const d = CARDS[c.id];
    let targets = [[]];
    for (const spec of d.target || []) targets = targets.flatMap(t => validTargets(b, 'player', spec === 'criatura' && b.sides.enemy.board.length ? 'inimiga' : spec, d).map(x => [...t, x]));
    if (d.distintos) targets = targets.filter(l => new Set(l).size === l.length);
    if (d.type === 'criatura') targets = targets.length ? targets : [[]];
    if (d.type === 'equipamento' && d.target[0] === 'inimiga') targets = targets.filter(([u]) => !find(b, u).equips.some(q => q.id === c.id)); // a mesma maldição não acumula
    if (d.target?.[0] === 'aliado') targets = targets.filter(([u]) => typeof u === 'string' || find(b, u).hp < find(b, u).maxHp); // não gasta cura em quem está inteiro
    for (const tributes of combos(p.board.map(x => x.uid), d.tribute || 0)) {
      if (d.type === 'criatura' && !openSlots(b, 'player', tributes).length) continue;
      for (const t of targets) out.push({ t: 'play', uid: c.uid, tributes, targets: t });
    }
  }
  for (const c of p.board) if (canAttack(b, c)) for (const target of attackTargets(b, c)) out.push({ t: 'attack', uid: c.uid, target });
  if (canHeroAttack(b, 'player')) for (const target of heroAttackTargets(b, 'player')) out.push({ t: 'heroAttack', target });
  for (const c of p.board) if (canOffer(b, c)) out.push({ t: 'offer', uid: c.uid });
  for (const c of p.board) if (canRetreat(b, c)) out.push({ t: 'recuar', uid: c.uid });
  if (!whyNotPower(b)) out.push({ t: 'power' });
  return out;
}

// Pesos da avaliação e valor de cada recompensa, aprendidos por lutas simuladas (tools/treinar.mjs).
const APRENDIDO = JSON.parse(readFileSync(new URL('./aprendido.json', import.meta.url), 'utf8'));
export const PESOS = APRENDIDO.pesos;
// Perfis de jogador. Cada um junta uma habilidade (como joga o turno) e um gosto (o que leva e como avalia a mesa).
//   pesos: multiplica a avaliação da mesa. gosto: puxa a escolha de cartas e passivas para o perfil.
//   guloso: uma jogada por vez, sem planejar o turno nem pensar na resposta do inimigo. erro: chance de uma jogada qualquer. passa: chance de encerrar o turno antes da hora.
//   plano: planeja com essa profundidade, no lugar do nível pedido; com finais 1, não pensa na resposta do inimigo. deslize: chance de jogar o turno como guloso.
//   leigo: escolhe recompensas pelo que a carta mostra, sem os valores aprendidos no treino. sorte: recompensas e troca inicial ao acaso.
//   fiel: segue o tipo de carta que já tem mais no baralho. enxuto: com esse tanto de cartas, recusa o pacote pela moeda e, na loja, primeiro tira a pior carta.
//   paga: no quadro, prefere a missão mais difícil, que paga mais. semLoja: não compra nada.
const texto = re => d => (re.test(d.text || '') ? 1 : 0), daDano = texto(/de dano|de ataque/i), dura = texto(/compre \d|recupere|cure|de vida/i), remove = texto(/de dano|destrua|veneno|congel|petrific/i);
const corpo = d => (d.type === 'criatura' ? 1 : 0);
export const ESTILOS = {
  // Habilidade, da menor para a maior
  aleatorio: { nome: 'Aleatório', pesos: {}, guloso: true, erro: 1, passa: .1, sorte: true },
  iniciante: { nome: 'Iniciante', pesos: {}, guloso: true, erro: .15, passa: .05, sorte: true },
  distraido: { nome: 'Distraído', pesos: {}, guloso: true, erro: .05, passa: .03, leigo: true },
  casual: { nome: 'Casual', pesos: {}, guloso: true, leigo: true },
  mediano: { nome: 'Mediano', pesos: {}, plano: { feixe: 3, finais: 1, respostas: 0, horizonte: 0 }, deslize: .15, leigo: true },
  atento: { nome: 'Atento', pesos: {}, plano: { feixe: 3, finais: 2, respostas: 1, horizonte: 1 }, leigo: true },
  equilibrado: { nome: 'Equilibrado', pesos: {} },
  // Gosto: todos planejam o turno como o equilibrado
  agressivo: { nome: 'Agressivo', paga: true, pesos: { chefe: 2, fim: 2, aberto: 1.5, vida: .5, perigo: .5, defendido: .5, meuAtk: 1.3, meuHp: .8, atkDele: .6, hpDele: .6, corpoDele: .6, mao: .7, arma: 1.3 },
    gosto: d => (corpo(d) && d.atk - d.hp) * .012 + (3 - d.cost) * .01 + (d.kw || []).filter(k => ['Investida', 'Ímpeto', 'Atropelar'].includes(k)).length * .02 + daDano(d) * .015 },
  paciente: { nome: 'Paciente', pesos: { chefe: .5, fim: .6, aberto: .6, vida: 1.6, perigo: 1.5, defendido: 1.4, meuAtk: .8, meuHp: 1.3, atkDele: 1.4, hpDele: 1.2, corpoDele: 1.3, mao: 1.3 },
    gosto: d => (corpo(d) && d.hp - d.atk) * .012 + (d.cost - 3) * .01 + dura(d) * .02 },
  controle: { nome: 'Limpa-Mesa', pesos: { atkDele: 1.9, hpDele: 1.6, corpoDele: 2, aberto: 1.8, chefe: .6, meuAtk: .8, corpo: .8, mao: 1.2 },
    gosto: d => (d.type === 'magia' ? .03 : 0) + remove(d) * .03 },
  enxame: { nome: 'Enxame', pesos: { corpo: 1.8, defendido: 1.4, meuHp: .8, mao: .6 },
    gosto: d => corpo(d) * (4 - d.cost) * .02 + texto(/invoque/i)(d) * .03 },
  grandao: { nome: 'Só Carta Grande', pesos: { meuAtk: 1.3, meuHp: 1.2, corpo: .7 }, gosto: d => (d.cost - 3) * .025 + corpo(d) * .01 },
  fiel: { nome: 'Fiel ao Tipo', pesos: {}, fiel: true },
  enxuto: { nome: 'Baralho Enxuto', pesos: {}, enxuto: 18 },
  colecionador: { nome: 'Colecionador', pesos: {}, leigo: true, paga: true, gosto: d => (d.special ? .1 : 0) + (d.text ? .02 : -.05) + d.cost * .01 },
  teimoso: { nome: 'Sem Loja', pesos: {}, semLoja: true },
};
let W = PESOS; // pesos do estilo que está jogando
const pesosDe = e => (e.w ??= Object.fromEntries(Object.entries(PESOS).map(([k, v]) => [k, v * (e.pesos[k] ?? 1)])));
// Quanto vale a posição para o jogador.
export function nota(b) {
  if (b.winner) return b.winner === 'player' ? 1000 : -1000;
  const { player: p, enemy: e } = b.sides, w = W;
  const mesa = (s, a, h, c0) => s.board.reduce((n, c) => { const x = getAtk(b, c); return n + x * a + c.hp * h + c0 + (value(b, c) - x - c.hp) + (hasKw(b, c, 'Ímpeto') ? x * w.esquivo : 0); }, 0);
  let n = p.hp * w.vida - Math.max(0, 10 - p.hp) * w.perigo - e.hp * w.chefe + Math.max(0, 10 - e.hp) * w.fim;
  n += mesa(p, w.meuAtk, w.meuHp, w.corpo) - mesa(e, w.atkDele, w.hpDele, w.corpoDele);
  n += Math.min(p.hand.length, 6) * w.mao - Math.min(e.hand.length, 6) * w.maoDele;
  if (p.board.length) n += w.defendido; if (!e.board.length) n += w.aberto; // mesa vazia deixa o herói exposto
  if (p.weapon) n += getWeaponAtk(b, 'player') * Math.min(3, p.weapon.dur) * w.arma;
  n += p.smoke * w.fumaca + (p.fields.length - e.fields.length) * w.campo;
  n += (p.shield - e.shield) * 3 * w.vida; // escudo: vale mais ou menos um golpe
  // Rodolf: enquanto ele não levanta, conta a segunda vida e a mesa que vai se perder. Sem isso, o jogador evitaria derrubá-lo.
  if (e.passives.includes('javali') && !e.once.rise) n -= 15 * w.chefe + 60;
  for (const [s, v] of [[p, -w.vida], [e, w.vida]]) for (const c of s.board) if (c.poison) n += v * Math.min(c.hp, c.poison * (c.poison + 1) / 2) * .8; // Veneno: dano que ainda vai cair
  n += Math.min(e.hp, e.poison || 0) * w.chefe * .8 - Math.min(p.hp, p.poison || 0) * w.vida * .8; // no herói, 1 por turno
  n += p.charge * w.arma; // golpe carregado
  if (e.barrel) n -= (2 * w.chefe + 4 * w.vida) * (.5 + e.barrel / 12); // barril da Cobra: quebrar evita o bote e pode feri-la
  if (p.power) n += (p.power.progress / poderDe(b.cls, b.poder).req - p.power.cooldown * .2) * w.poder;
  return n;
}

const chave = b => { const lado = s => [s.hp, s.barrel, s.mana, s.smoke, s.discount, s.spellsPlayed, s.resets, s.hand.map(c => c.id + (c.cap ? '*' : '') + (c.rast ? '~' : '') + ((c.menos || 0) + (c.menosTurno || 0) || '')).sort().join(), s.board.map(c => [c.id, c.atk, c.hp, c.tempAtk, c.attacks, c.sick, c.stone, c.block, c.mute, c.poison, c.wait, c.zerado, c.equips.map(q => q.id).sort().join('+')].join()).sort().join('|'), s.weapon && [s.weapon.id, s.weapon.atk, s.weapon.dur, s.weapon.attacks, s.weapon.garantia].join(), s.poison, s.fields.map(f => f.id + f.turns + (f.vezes || '')).join(), s.power?.cooldown, s.copyNext, s.offered, s.stepped, s.noFace, JSON.stringify([s.once, s.turn, s.glare, s.stress, s.heroStone, s.shield, s.spellNull, s.nextHp, s.nextOf, s.hex, s.manaDebt, s.pawBonus, s.pawKill, s.arrows, s.agenda, s.charge, s.caught, s.pecas, s.rastreadas, s.ultimaRast, s.rastNext, s.fallenIds.length, s.ativou, s.turn.mortes, s.descartadas, s.descartadas && s.discard.map(c => c.id).sort()])].join(';'); return lado(b.sides.player) + '#' + lado(b.sides.enemy) + b.winner + (b.escolha?.tipo ?? '') + (b.fila?.length || ''); };

const mesas = b => ['player', 'enemy'].map(s => b.sides[s].board.map(c => c.uid + ':' + c.id + c.hp).join()).join('/') + '~' + b.sides.player.hand.map(c => c.uid + c.id).join() + (b.escolha ? '?' + b.escolha.cartas.map(c => c.uid) : ''); // para conferir se saiu como previsto

let semente = 1;
// Troca o que o jogador não pode saber: ordem dos baralhos, mão do inimigo e sorte futura.
function esconde(b) {
  b.rng = (semente = Math.imul(semente + 0x6d2b79f5, 1597334677)) | 0;
  const { player: p, enemy: e } = b.sides, n = e.hand.length, todas = shuffle(b, [...e.hand, ...e.deck]);
  e.hand = todas.slice(0, n); e.deck = todas.slice(n); p.deck = shuffle(b, [...p.deck]);
  return b;
}
// Turno rápido, só com a melhor jogada imediata. Serve para enxergar mais turnos à frente.
function guloso(b) {
  let atual = nota(b);
  for (let i = 0; i < 12 && !b.winner; i++) {
    let top = null;
    for (const a of acoes(b)) { const c = copia(b); act(c, a); const n = nota(c); if (n > (top?.n ?? atual)) top = { c, n }; }
    if (!top) return;
    Object.assign(b, top.c); atual = top.n;
  }
}
function planeja(b, { feixe, finais, respostas, horizonte }) {
  const raiz = esconde(copia(b)); let frente = [{ b: raiz, seq: [], chaves: [] }]; const fins = new Map([[chave(raiz), { ...frente[0], n: nota(raiz) }]]);
  for (let passo = 0; passo < 14 && frente.length; passo++) {
    const novos = [];
    for (const no of frente) for (const a of acoes(no.b)) {
      const c = copia(no.b); act(c, a); const k = chave(c); if (fins.has(k)) continue;
      const f = { b: c, seq: [...no.seq, a], chaves: [...no.chaves, k + mesas(c)], n: nota(c) }; fins.set(k, f);
      if (c.winner === 'player') return f; if (!c.winner) novos.push(f);
    }
    frente = novos.sort((x, y) => y.n - x.n).slice(0, feixe);
  }
  const todos = [...fins.values()], prontos = todos.filter(f => !f.b.escolha); // não termina o turno com uma escolha aberta
  const melhores = (prontos.length ? prontos : todos).sort((x, y) => y.n - x.n).slice(0, finais);
  if (melhores.length === 1) return melhores[0];
  let top = null;
  for (const f of melhores) {
    f.v = media(Array.from({ length: respostas }, () => { const c = esconde(copia(f.b)); if (c.active === 'player') act(c, { t: 'end' }); enemyTurn(c); for (let i = 1; i < horizonte && !c.winner; i++) { guloso(c); if (!c.winner) { if (c.active === 'player') act(c, { t: 'end' }); enemyTurn(c); } } return nota(c); }));
    if (!top || f.v > top.v) top = f;
  }
  return top;
}
// Perfis gulosos: uma jogada por vez, sem plano. O sorteio deles é separado do da luta.
let dado = 1;
const sorte = () => { dado = (dado + 0x6d2b79f5) | 0; let t = Math.imul(dado ^ (dado >>> 15), 1 | dado); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const algum = l => l[Math.floor(sorte() * l.length)];
export const semeia = n => { dado = semente = n | 0; }; // mesma semente, mesmo resultado
function semPlano(b, e) {
  for (let i = 0; i < 40 && !b.winner && b.active === 'player'; i++) {
    const todas = acoes(b); if (!todas.length || (!b.escolha && sorte() < (e.passa || 0))) break;
    let a = null;
    if (sorte() < (e.erro || 0)) a = algum(todas);
    else { let top = b.escolha ? -Infinity : nota(b); for (const x of todas) { const c = copia(b); c.rng = Math.floor(sorte() * 2 ** 31); act(c, x); const n = nota(c); if (n > top) { top = n; a = x; } } }
    if (!a) break;
    act(b, a);
  }
}
export function turno(b, nivel = NIVEIS.normal, estilo = ESTILOS.equilibrado) {
  W = pesosDe(estilo);
  if (estilo.guloso || (estilo.deslize && sorte() < estilo.deslize)) semPlano(b, estilo); else planejado(b, estilo.plano ?? nivel);
  if (!b.winner && b.active === 'player') act(b, { t: 'end' }); // o Tá, Tá, Tá pode já ter encerrado o turno
}
function planejado(b, nivel) {
  for (let i = 0; i < 40 && !b.winner && b.active === 'player'; i++) {
    const { seq, chaves } = planeja(b, nivel); if (!seq.length) break;
    for (let j = 0; j < seq.length; j++) { const a = seq[j]; if (!acoes(b).some(x => JSON.stringify(x) === JSON.stringify(a))) break; act(b, a); if (b.winner || b.active !== 'player' || chave(b) + mesas(b) !== chaves[j]) break; }
  }
}

// Recompensas: escolhe o que mais ajudou a vencer nas lutas de treino. Carta nova, ainda sem treino, usa uma conta simples.
const rende = id => { const d = CARDS[id]; if (!d) return 0; return ((d.type === 'criatura' ? (d.atk + d.hp) / 2 - d.cost - (d.tribute || 0) * 1.2 : 0) + (d.text ? 1 : 0) + (d.kw?.length || 0) * .8 - 1) * .03; };
// modo: { estilo, tipo }. tipo: aposta sempre no mesmo tipo de carta, quando ele aparece nos pacotes.
const vale = (run, id, modo) => ((modo?.estilo.leigo ? null : APRENDIDO.valores[run.cls]?.[id]) ?? rende(id)) + (CARDS[id] && modo?.estilo.gosto ? modo.estilo.gosto(CARDS[id]) : 0);
const melhor = n => n.indexOf(Math.max(...n));
const qualquer = l => Math.floor(sorte() * l.length);
export function escolhePacote(run, modo) {
  if (modo?.estilo.sorte) return qualquer(run.offer);
  const quantas = a => run.deck.filter(id => CARDS[id].arch === a).length, mais = modo?.estilo.fiel ? Math.max(...run.offer.map(o => quantas(o.arch))) : 0;
  const i = modo?.tipo ? run.offer.findIndex(o => o.arch === modo.tipo) : mais ? run.offer.findIndex(o => quantas(o.arch) === mais) : -1;
  return i >= 0 ? i : melhor(run.offer.map(o => o.cards.reduce((s, id) => s + vale(run, id, modo), 0)));
}
export const escolheUm = (run, modo) => (modo?.estilo.sorte ? qualquer(run.offer) : melhor(run.offer.map(id => vale(run, id, modo)))); // passiva ou carta especial
export const piorCarta = (run, modo) => melhor(run.deck.map(id => -vale(run, id, modo)));
// Loja: usa primeiro as opções que costumam ajudar mais, enquanto houver moeda.
export function fazCompras(run, modo) {
  // Rola atrás da carta especial, que é o que mais ajuda, se ainda sobrar para pagá-la.
  if (!modo?.estilo.leigo && !modo?.estilo.sorte) for (let i = 0; i < 2 && !run.offer.options.includes('especial') && run.moedas > SHOP.especial.cost && podeRolar(run); i++) rollShop(run);
  const maior = l => melhor(l.map(id => (CARDS[id]?.special ? -9 : vale(run, id, modo) + (modo?.tipo && CARDS[id]?.arch === modo.tipo ? .05 : 0)))), mostra = run.offer.show;
  const comum = l => { const i = l.map((id, n) => n).filter(n => !CARDS[l[n]].special); return algum(i); };
  const como = modo?.estilo.sorte
    ? { especial: () => qualquer(mostra.especial), vitrine: () => qualquer(mostra.vitrine), remover: () => qualquer(run.deck), marmita: () => 0, xerox: () => comum(run.deck), escuro: () => 0 }
    : { especial: () => melhor(mostra.especial.map(id => vale(run, id, modo))), vitrine: () => maior(mostra.vitrine), remover: () => piorCarta(run, modo), marmita: () => 0, xerox: () => maior(run.deck), escuro: () => 0 };
  const ordem = Object.keys(como); if (modo?.estilo.sorte) ordem.sort(() => sorte() - .5);
  if (modo?.estilo.enxuto) ordem.sort((a, b) => (b === 'remover') - (a === 'remover'));
  for (const id of ordem) if (!whyNotShop(run, id)) useShop(run, id, como[id]());
}
export const trocaInicial = (b, modo) => b.sides.player.hand.filter(c => (modo?.estilo.sorte ? sorte() < .3 : CARDS[c.id].cost > 2 || CARDS[c.id].tribute)).map(c => c.uid);

// Quadro de Missões: escolhe o chefe mais fácil para a classe. Alguns perfis preferem o que paga mais; quem joga ao acaso, tanto faz.
export function escolheMissao(run, modo) {
  if (modo?.estilo.sorte) return qualquer([0, 1]);
  const q = quadroDe(run), lado = modo?.estilo.paga ? -1 : 1;
  return melhor(q.map(m => lado * chance(m.id, run.cls, run.caracteristicas)));
}
// Depois de uma luta: recebe tudo o que a rodada paga e escolhe a próxima missão. Devolve com a run em "missao" ou "vitoria".
export function passaRodada(run, modo) {
  winBattle(run, {});
  if (run.stage === 'pacote') { if (run.deck.length >= (modo?.estilo.enxuto ?? Infinity)) refusePack(run); else takePack(run, escolhePacote(run, modo)); }
  if (run.stage === 'passiva') takePassive(run, escolheUm(run, modo));
  if (run.stage === 'especial') takeSpecial(run, escolheUm(run, modo));
  if (run.stage === 'loja') { if (!modo?.estilo.semLoja) fazCompras(run, modo); leaveShop(run); }
  if (run.stage === 'quadro') chooseMission(run, escolheMissao(run, modo));
}
