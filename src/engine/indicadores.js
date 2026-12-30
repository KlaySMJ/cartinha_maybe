// Indicadores de balanceamento: o que foi oferecido, escolhido, jogado e vencido em cada run.
// O jogo e o simulador usam o mesmo registro e o mesmo relatório; "origem" separa os dois. Só observa: nenhuma regra depende daqui.
// Fica só no navegador. Quem salva é src/ui/lib/storage.js; quem mostra é src/ui/indicadores.js, no modo de teste.
import { CARDS } from '../data/cards/index.js';
import { CLASSES } from '../data/classes/index.js';
import { CLASSES_CONTRATO } from '../data/contratos.js';
import { ENEMIES } from '../data/enemies/index.js';

const VERSAO = 1;
const unicos = l => [...new Set(l)];
const soma1 = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

// ---------- ofertas ----------
// Fica em run.registro, criado com a run. Run que já estava em andamento quando os indicadores chegaram não tem registro e não entra na conta.
export const registroNovo = () => ({ ofertas: [], lutas: [] });
// de: pacote, passiva, especial, vitrine, balcao ou troca. viu: o que o jogador podia ver. levou: o que ele escolheu entre isso.
export function anotaOferta(run, de, viu, levou = []) {
  if (!run.registro) return;
  const v = unicos(viu); run.registro.ofertas.push({ r: run.round, de, viu: v, levou: unicos(levou).filter(id => v.includes(id)) });
}
// O Envelope Lacrado não mostra as cartas: elas não contam como oferecidas.
export const anotaPacote = (run, i) => anotaOferta(run, 'pacote', run.offer.filter(p => !p.fechado).flatMap(p => p.cards), run.offer[i] && !run.offer[i].fechado ? run.offer[i].cards : []);

// ---------- luta ----------
// viu: cartas que chegaram à mão. usadas: cartas jogadas. sobra: mana parada ao fim dos turnos do jogador.
export const medidaNova = () => ({ turnos: 0, sobra: 0, poder: 0, equips: 0, viu: {}, usadas: {} });
// Um evento do motor por vez.
export function mede(m, ev) {
  const p = ev.snap.sides.player;
  if (ev.t === 'deal') for (const c of p.hand) soma1(m.viu, c.id);
  else if (ev.t === 'turn' && ev.side === 'enemy') { m.turnos++; m.sobra += p.mana; }
  else if (ev.side !== 'player') return;
  else if (ev.t === 'draw') { const c = p.hand.find(x => x.uid === ev.uid); if (c) soma1(m.viu, c.id); }
  else if (ev.t === 'power') m.poder++;
  else if (ev.t === 'play') { soma1(m.usadas, ev.id); const d = CARDS[ev.id]; if (d.type === 'equipamento' && d.target[0] === 'aliada') m.equips++; }
}
// Quantas cartas de cada tipo há no baralho. As do segundo baralho contam no quinto tipo, que é o dele.
export function tiposDe(deck, cls) {
  const N = CLASSES[cls].novo ?? { deck: [] }, t = {};
  for (const id of deck) { const a = CARDS[id]?.arch ?? (N.deck.includes(id) ? N.arch : null); if (a && a !== 'neutra') soma1(t, a); }
  return t;
}
export function anotaLuta(run, b, m) {
  const p = b.sides.player;
  run.registro?.lutas.push({ r: run.round, id: b.enemyId, v: +(b.winner === 'player'), t: p.turns, vida: Math.max(0, p.hp), fim: b.endReason, deck: run.deck.length, tipos: tiposDe(run.deck, run.cls), passivas: [...run.passives], ativou: { ...p.ativou }, ...m });
}

// ---------- histórico ----------
export const historicoNovo = (origem = 'jogo') => ({ v: VERSAO, origem, runs: [] });
export const LIMITE = 150; // runs guardadas; a mais antiga sai
// Fecha a run: passa o registro para o histórico. Devolve se algo entrou.
export function guardaRun(h, run, em = Date.now()) {
  const g = run.registro; if (!g || !g.lutas.length) return false;
  h.runs.push({ em, cls: run.cls, baralho: run.baralho, nivel: run.nivel, poder: run.poder, dia: run.dia || undefined, venceu: g.lutas.every(l => l.v) && run.stage === 'vitoria', ...g });
  if (h.runs.length > LIMITE) h.runs.splice(0, h.runs.length - LIMITE);
  delete run.registro; return true;
}

// ---------- relatório ----------
const media = l => (l.length ? l.reduce((a, n) => a + n, 0) / l.length : null), r1 = n => (n === null ? null : +n.toFixed(1)), pc = (n, d) => (d ? Math.round(100 * n / d) : null);
const agrupa = (l, f) => { const o = new Map(); for (const x of l) { const k = f(x); if (!o.has(k)) o.set(k, []); o.get(k).push(x); } return o; };
const BASE = { base: c => c.deckName, novo: c => c.novo.name, sorteado: () => 'Sorteado' };
export const nomeBaralho = r => `${CLASSES[r.cls].name}, ${BASE[r.baralho]?.(CLASSES[r.cls]) ?? r.baralho}`;
const tipoNome = (cls, a) => CLASSES[cls].archetypes[a] ?? Object.values(CLASSES).find(c => c.archetypes[a])?.archetypes[a] ?? a;
// O que o baralho é na última luta da run: o tipo com mais cartas e, se um segundo também pesar, a mistura dos dois.
export const PESA = 4;
export function estrategia(run) {
  const t = Object.entries(run.lutas.at(-1).tipos).filter(([, n]) => n >= PESA).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  return t.length ? t.slice(0, 2).map(([a]) => a) : ['nenhum'];
}
function resumo(runs) {
  const L = runs.flatMap(r => r.lutas), quedas = runs.map(r => r.lutas.find(l => !l.v)?.r).filter(Boolean), turnos = L.reduce((n, l) => n + l.turnos, 0);
  return { runs: runs.length, 'runs vencidas %': pc(runs.filter(r => r.venceu).length, runs.length), 'lutas vencidas %': pc(L.filter(l => l.v).length, L.length), 'rodada da derrota': r1(media(quedas)), 'turnos por luta': r1(media(L.map(l => l.t))), 'mana parada por turno': turnos ? r1(L.reduce((n, l) => n + l.sobra, 0) / turnos) : null, 'poder por luta': r1(media(L.map(l => l.poder))), 'equipamentos por luta': r1(media(L.map(l => l.equips))) };
}
const porGrupo = (runs, f, ordem) => Object.fromEntries([...agrupa(runs, f)].sort((x, y) => (ordem ? ordem(x[0]) - ordem(y[0]) : x[0].localeCompare(y[0]))).map(([k, l]) => [k, resumo(l)]));

// Todas as tabelas, a partir de uma lista de runs. Vazio (null) quer dizer que não há dados para aquele número.
export function relatorio(runs) {
  const lutas = runs.flatMap(r => r.lutas.map(l => ({ ...l, cls: r.cls, nivel: r.nivel }))), T = {};
  T.classes = porGrupo(runs, r => CLASSES[r.cls].name);
  T.baralhos = porGrupo(runs, nomeBaralho);
  T.contratos = porGrupo(runs, r => CLASSES_CONTRATO[r.nivel || 0], k => CLASSES_CONTRATO.indexOf(k));
  T.tipos = porGrupo(runs, r => { const [a] = estrategia(r); return `${CLASSES[r.cls].name}, ${a === 'nenhum' ? 'sem tipo dominante' : tipoNome(r.cls, a)}`; });
  T.misturas = porGrupo(runs.filter(r => estrategia(r).length > 1), r => `${CLASSES[r.cls].name}, ${estrategia(r).map(a => tipoNome(r.cls, a)).sort().join(' + ')}`);
  T.chefes = Object.fromEntries(Object.keys(ENEMIES).map(id => [id, lutas.filter(l => l.id === id)]).filter(([, l]) => l.length).map(([id, l]) => [`${ENEMIES[id].round}. ${ENEMIES[id].name}`, { lutas: l.length, 'derrotas %': pc(l.filter(x => !x.v).length, l.length), 'turnos': r1(media(l.map(x => x.t))), 'fim por baralho %': pc(l.filter(x => x.fim === 'deck').length, l.length) }]));

  // Vitória esperada: a média da mesma classe e do mesmo contrato contra o mesmo chefe. "A mais" é a distância até ela.
  const chave = l => [l.cls, l.nivel, l.id].join(), esperado = new Map([...agrupa(lutas, chave)].map(([k, l]) => [k, media(l.map(x => x.v))])), amais = l => l.v - esperado.get(chave(l));
  const of = {}; for (const r of runs) for (const o of r.ofertas) for (const id of o.viu) { const x = of[id] ??= { viu: 0, levou: 0 }; x.viu++; if (o.levou.includes(id)) x.levou++; }
  const P = {}, C = {};
  for (const l of lutas) {
    for (const id of l.passivas) { const x = P[id] ??= { n: 0, com: 0, ativ: 0, dif: 0 }; x.n++; x.dif += amais(l); if (l.ativou[id]) { x.com++; x.ativ += l.ativou[id]; } }
    for (const id of new Set([...Object.keys(l.viu), ...Object.keys(l.usadas)])) { const x = C[id] ??= { viu: 0, usou: 0, lutas: 0, dif: 0 }; x.viu += l.viu[id] || 0; x.usou += l.usadas[id] || 0; if (l.usadas[id]) { x.lutas++; x.dif += amais(l); } }
  }
  const junta = (tab, extra) => Object.fromEntries(unicos([...Object.keys(tab), ...Object.keys(of).filter(extra)]).map(id => [id, { ...tab[id], of: of[id] }]));
  const ordena = o => Object.fromEntries(Object.entries(o).sort((x, y) => (y[1]['escolhida %'] ?? -1) - (x[1]['escolhida %'] ?? -1) || x[0].localeCompare(y[0])));
  T.passivas = ordena(Object.fromEntries(Object.entries(junta(P, id => !CARDS[id])).map(([id, x]) => [id, { oferecida: x.of?.viu ?? 0, 'escolhida %': pc(x.of?.levou, x.of?.viu), lutas: x.n ?? 0, 'ativou em % das lutas': pc(x.com, x.n), 'ativações por luta': x.n ? r1(x.ativ / x.n) : null, 'vitória a mais': x.n ? Math.round(100 * x.dif / x.n) : null }])));
  T.cartas = ordena(Object.fromEntries(Object.entries(junta(C, id => !!CARDS[id])).map(([id, x]) => [id, { oferecida: x.of?.viu ?? 0, 'escolhida %': pc(x.of?.levou, x.of?.viu), 'na mão': x.viu ?? 0, 'jogada %': x.viu ? Math.min(100, pc(x.usou, x.viu)) : null, 'lutas em que saiu': x.lutas ?? 0, 'vitória a mais': x.lutas ? Math.round(100 * x.dif / x.lutas) : null }])));
  return T;
}
// Uma linha por número, para abrir em qualquer planilha. Ponto e vírgula, com vírgula decimal: é o que o Excel em português espera.
const celula = v => { const s = v === null || v === undefined ? '' : typeof v === 'number' ? String(v).replace('.', ',') : String(v); return /[;"\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s; };
export const paraCsv = (T, origem) => ['origem;tabela;item;indicador;valor', ...Object.entries(T).flatMap(([t, linhas]) => Object.entries(linhas).flatMap(([i, l]) => Object.entries(l).map(([k, v]) => [origem, t, i, k, v].map(celula).join(';'))))].join('\r\n');
