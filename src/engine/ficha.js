// Ficha da Guilda: o que fica quando a run acaba. Perfil por classe, chefes, recordes, histórico e classes de contrato liberadas.
// Só lê a run e escreve na ficha (fichaNova, em conquistas.js). Quem salva é src/ui/conquistas.js.
import { idioma, t } from '../idiomas/index.js';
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
  const { d, m, j } = run.folha[id];
  const frase = m >= 10 ? t('Morreu {0} vezes. Ainda sem aumento.', m) : m >= 3 ? t('Morreu {0} vezes e voltou ao serviço em todas.', m) : j >= 12 ? t('Bateu ponto {0} vezes. Hora extra: nenhuma.', j) : m ? t('Morreu {0} {0|vez|vezes}. O atestado não foi aceito.', m) : CARDS[id].type === 'criatura' ? t('Nunca morreu. O RH está investigando.') : CARDS[id].type === 'arma' ? t('É uma arma. Ganhou de todo mundo.') : t('É uma magia. Os colegas protestaram.');
  return { id, d, m, j, frase };
}

// Fecha a run na ficha. Devolve as novidades, para a tela de derrota e a de conclusão.
export function fechaRun(ficha, run, agora = Date.now()) {
  const venceu = run.stage === 'vitoria', P = perfilDe(ficha, run.cls), nome = CLASSES[run.cls].name, turnos = run.stats.reduce((n, s) => n + s.turns, 0), ult = run.stats.at(-1), novas = [];
  const primeira = !P.runs, vencidas = run.stats.filter(s => s.won);
  if (run.round > P.rodada && (run.round > 1 || venceu)) { if (!venceu) novas.push(primeira ? t('Primeira run com o {0}: chegou à rodada {1}.', nome, run.round) : t('É a primeira vez que você chega à rodada {0} com o {1}.', run.round, nome)); }
  P.rodada = Math.max(P.rodada, run.round); P.runs++;
  for (const s of run.stats) {
    if (s.demo) continue; // a demonstração do tutorial não é uma vitória do jogador
    const c = ficha.chefes[s.enemyId] ??= { v: 0, d: 0 }; s.won ? c.v++ : c.d++;
    if (s.won && c.v === 1) novas.push(t('Primeira vitória contra: {0}.', ENEMIES[s.enemyId].name));
  }
  if (venceu) {
    P.vitorias++;
    if (!run.tutorial && (!P.turnos || turnos < P.turnos)) { if (P.turnos) novas.push(t('Novo recorde com o {0}: {1} turnos.', nome, turnos)); P.turnos = turnos; }
    if (!run.dia && run.nivel >= (ficha.nivel[run.cls] || 0) && run.nivel < NIVEL_MAX) { ficha.nivel[run.cls] = run.nivel + 1; novas.unshift(t('Contratos de classe {0} liberados para o {1}.', CLASSES_CONTRATO[run.nivel + 1], nome)); }
    if (!run.dia) ficha.rec.contrato = Math.max(ficha.rec.contrato ?? -1, run.nivel);
  }
  const func = funcionario(run);
  ficha.historico.unshift({ em: agora, cls: run.cls, baralho: run.baralho, nivel: run.nivel, dia: run.dia || undefined, venceu, rodada: run.round, chefe: venceu ? undefined : ult?.enemyId, turnos, vencidas: vencidas.length, func: func && { id: func.id, d: func.d, frase: func.frase } });
  ficha.historico.length = Math.min(ficha.historico.length, HISTORICO);
  if (run.dia) { ficha.dias[run.dia] = resumoDoDia(run); ficha.soma.dias = Object.keys(ficha.dias).length; }
  return novas;
}

// ---------- Serviço do Dia ----------
// Dia e mês, na ordem do idioma: em inglês, o mês vem antes.
export const dataCurta = dia => { const [, m, d] = dia.split('-'); return idioma === 'en' ? `${m}/${d}` : `${d}/${m}`; };
// O texto que o jogador cola numa conversa.
export function resumoDoDia(run) {
  const turnos = run.stats.reduce((n, s) => n + s.turns, 0), C = CLASSES[run.cls], E = ENEMIES[run.stats.at(-1)?.enemyId], venceu = run.stage === 'vitoria';
  const fim = venceu ? t('cumpri as 10 rodadas') : t('rodada {0}, caí para: {1}', run.round, E?.name);
  return t('Guild for Hire · Serviço de {0}: {1} ({2}), {3}. {4} turnos. {5}', dataCurta(run.dia), C.name, nomeDoBaralho(run.cls, run.baralho), fim, turnos, run.stats.map(s => (s.won ? '🟩' : '🟥')).join(''));
}
