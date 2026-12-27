// Ficha da Guilda: o que fica quando a run acaba. Perfil por classe, chefes, recordes, histórico e classes de contrato liberadas.
// Só lê a run e escreve na ficha (fichaNova, em conquistas.js). Quem salva é src/ui/conquistas.js.
import { CARDS } from '../data/cards/index.js';
import { CLASSES } from '../data/classes/index.js';
import { CLASSES_CONTRATO, NIVEL_MAX } from '../data/contratos.js';
import { ENEMIES } from '../data/enemies/index.js';
import { nomeDoBaralho } from './run/index.js';

const HISTORICO = 30;
export const perfilDe = (ficha, cls) => ficha.perfil[cls] ??= { runs: 0, vitorias: 0, rodada: 0, turnos: 0 };
// Classe de contrato mais alta que a classe pode assinar. Vencer uma run abre a seguinte; quem já tinha vencido antes desta versão começa com a E.
export const nivelLiberado = (ficha, cls) => Math.min(NIVEL_MAX, ficha.nivel[cls] ?? (ficha.runs[cls] ? 1 : 0));

// ---------- Funcionário do Mês ----------
// Junta na run o que cada carta fez na luta que acabou.
export function somaFolha(run, folha) { for (const id in folha) { const f = (run.folha ??= {})[id] ??= { d: 0, m: 0, j: 0 }; for (const k in f) f[k] += folha[id][k] || 0; } }
// A carta que mais causou dano na run, com um número para a parede.
export function funcionario(run) {
  const id = Object.keys(run.folha || {}).filter(k => CARDS[k] && run.folha[k].d > 0).sort((x, y) => run.folha[y].d - run.folha[x].d)[0];
  if (!id) return null;
  const { d, m, j } = run.folha[id], vez = (n, um, mais) => `${n} ${n === 1 ? um : mais}`;
  const frase = m >= 10 ? `Morreu ${m} vezes. Ainda sem aumento.` : m >= 3 ? `Morreu ${m} vezes e voltou ao serviço em todas.` : j >= 12 ? `Bateu ponto ${j} vezes. Hora extra: nenhuma.` : m ? `Morreu ${vez(m, 'vez', 'vezes')}. O atestado não foi aceito.` : CARDS[id].type === 'criatura' ? 'Nunca morreu. O RH está investigando.' : CARDS[id].type === 'arma' ? 'É uma arma. Ganhou de todo mundo.' : 'É uma magia. Os colegas protestaram.';
  return { id, d, m, j, frase };
}

// Fecha a run na ficha. Devolve as novidades, para a tela de derrota e a de conclusão.
export function fechaRun(ficha, run, agora = Date.now()) {
  const venceu = run.stage === 'vitoria', P = perfilDe(ficha, run.cls), nome = CLASSES[run.cls].name, turnos = run.stats.reduce((n, s) => n + s.turns, 0), ult = run.stats.at(-1), novas = [];
  const primeira = !P.runs, vencidas = run.stats.filter(s => s.won);
  if (run.round > P.rodada && (run.round > 1 || venceu)) { if (!venceu) novas.push(primeira ? `Primeira run com o ${nome}: chegou à rodada ${run.round}.` : `É a primeira vez que você chega à rodada ${run.round} com o ${nome}.`); }
  P.rodada = Math.max(P.rodada, run.round); P.runs++;
  for (const s of run.stats) {
    const c = ficha.chefes[s.enemyId] ??= { v: 0, d: 0 }; s.won ? c.v++ : c.d++;
    if (s.won && c.v === 1) novas.push(`Primeira vitória contra: ${ENEMIES[s.enemyId].name}.`);
  }
  if (venceu) {
    P.vitorias++;
    if (!P.turnos || turnos < P.turnos) { if (P.turnos) novas.push(`Novo recorde com o ${nome}: ${turnos} turnos.`); P.turnos = turnos; }
    if (!run.dia && run.nivel >= (ficha.nivel[run.cls] || 0) && run.nivel < NIVEL_MAX) { ficha.nivel[run.cls] = run.nivel + 1; novas.unshift(`Contratos de classe ${CLASSES_CONTRATO[run.nivel + 1]} liberados para o ${nome}.`); }
    if (!run.dia) ficha.rec.contrato = Math.max(ficha.rec.contrato ?? -1, run.nivel);
  }
  const func = funcionario(run);
  ficha.historico.unshift({ em: agora, cls: run.cls, baralho: run.baralho, nivel: run.nivel, dia: run.dia || undefined, venceu, rodada: run.round, chefe: venceu ? undefined : ult?.enemyId, turnos, vencidas: vencidas.length, func: func && { id: func.id, d: func.d, frase: func.frase } });
  ficha.historico.length = Math.min(ficha.historico.length, HISTORICO);
  if (run.dia) { ficha.dias[run.dia] = resumoDoDia(run); ficha.soma.dias = Object.keys(ficha.dias).length; }
  return novas;
}

// ---------- Serviço do Dia ----------
const dataBR = dia => dia.split('-').reverse().slice(0, 2).join('/');
// O texto que o jogador cola numa conversa.
export function resumoDoDia(run) {
  const turnos = run.stats.reduce((n, s) => n + s.turns, 0), C = CLASSES[run.cls], E = ENEMIES[run.stats.at(-1)?.enemyId], venceu = run.stage === 'vitoria';
  const fim = venceu ? 'cumpri as 10 rodadas' : `rodada ${run.round}, caí para: ${E?.name}`;
  return `Guild for Hire · Serviço de ${dataBR(run.dia)}: ${C.name} (${nomeDoBaralho(run.cls, run.baralho)}), ${fim}. ${turnos} turnos. ${run.stats.map(s => (s.won ? '🟩' : '🟥')).join('')}`;
}
