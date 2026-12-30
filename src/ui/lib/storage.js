// Salvamento no navegador. Se não houver espaço ou permissão, o jogo segue sem salvar.
import { consertaRun } from '../../engine/run/index.js';
import { UNLOCK_ENEMY } from '../../data/config.js';
import { CARDS } from '../../data/cards/index.js';
import { PASSIVES } from '../../data/passives/index.js';

// Lê um item salvo. O que não dá para usar (texto quebrado ou versão mais nova que esta) vira null, mas antes vai para uma cópia ao lado,
// porque o jogo vai gravar por cima. Nenhum progresso é apagado sem deixar essa cópia.
const COPIA = '.copia';
function le(chave, serve = () => true) {
  let t = null; try { t = localStorage.getItem(chave); } catch { return null; }
  if (t === null) return null;
  try { const x = JSON.parse(t); if (x && typeof x === 'object' && serve(x)) return x; } catch { /* texto quebrado */ }
  try { localStorage.setItem(chave + COPIA, t); } catch { /* sem espaço para a cópia */ }
  return null;
}

// O Serviço do Dia tem lugar próprio: não apaga a run normal, nem a luta dela.
const KEY = 'guild-for-hire.run', DIA = 'guild-for-hire.dia';
export function saveRun(run) { try { localStorage.setItem(run.dia ? DIA : KEY, JSON.stringify(run)); } catch { /* sem salvamento */ } }
export function loadRun(dia = false) {
  let pronta = null;
  le(dia ? DIA : KEY, run => { if (run.v !== 1) return false; if (['derrota', 'vitoria'].includes(run.stage)) return true; try { pronta = consertaRun(run); } catch { pronta = null; } return !!pronta; });
  return pronta;
}
// Luta em andamento, salva a cada jogada: sair e voltar continua do mesmo ponto. conta: o que as conquistas já contaram nela.
const LUTA = 'guild-for-hire.luta', lugar = run => (run.dia ? LUTA + '.dia' : LUTA), chaveDe = run => [run.seed, run.cls, run.round, run.enemies[run.round - 1]].join('.');
export function salvaLuta(run, b, conta) { try { const { events, ...luta } = b; localStorage.setItem(lugar(run), JSON.stringify({ v: 1, chave: chaveDe(run), luta, conta })); } catch { /* sem salvamento */ } }
// Histórico da luta: separado do estado dela, para uma falha aqui não estragar a luta.
const diarioDe = run => lugar(run) + '.historico';
export function salvaDiario(run, d) { try { localStorage.setItem(diarioDe(run), JSON.stringify({ chave: chaveDe(run), ...d })); } catch { /* sem salvamento */ } }
export function carregaDiario(run) { try { const d = JSON.parse(localStorage.getItem(diarioDe(run))); return d?.chave === chaveDe(run) && Array.isArray(d.linhas) ? d : null; } catch { return null; } }
export function apagaLuta(run) { try { localStorage.removeItem(lugar(run)); localStorage.removeItem(diarioDe(run)); } catch { /* nada a apagar */ } }
// Só devolve a luta da rodada atual desta run, e só se todas as cartas e passivas dela ainda existirem no jogo.
export function carregaLuta(run) {
  try {
    const s = JSON.parse(localStorage.getItem(lugar(run))); if (run.stage !== 'missao' || s?.v !== 1 || s.chave !== chaveDe(run) || s.luta.phase === 'mulligan') return null;
    for (const x of Object.values(s.luta.sides)) for (const c of x.board) { c.equips ??= c.equip ? [c.equip] : []; delete c.equip; } // luta salva quando cada criatura levava só um
    for (const x of Object.values(s.luta.sides)) { x.fields ??= x.field ? [x.field] : []; delete x.field; } // luta salva quando cada lado só tinha uma magia de campo
    for (const x of Object.values(s.luta.sides)) for (const c of [...x.board, x.weapon]) for (const k of ['kw', 'tempKw']) if (c?.[k]) c[k] = c[k].map(p => (p === 'Esquivo' ? 'Ímpeto' : p)); // e quando o Ímpeto era Esquivo
    for (const x of Object.values(s.luta.sides)) if ([...x.hand, ...x.deck, ...x.discard, ...x.board, ...(s.luta.escolha?.cartas || []), ...(s.luta.fila || []).flatMap(e => e.cartas), ...x.board.flatMap(c => c.equips), x.weapon, ...x.fields].some(c => c && !CARDS[c.id]) || x.passives.some(id => !PASSIVES[id])) return null;
    for (const x of Object.values(s.luta.sides)) { x.ativou ??= {}; x.pecas ??= 0; x.rastreadas ??= 0; x.ultimaRast ??= null; x.rastNext ??= null; } // luta salva antes da contagem de passivas e do terceiro baralho
    for (const e of [s.luta.escolha, ...(s.luta.fila || [])]) if (e) { e.n ??= 1; e.min ??= 1; if (e.tipo === 'alvo') e.efeito ??= 'dano'; } // escolha salva quando era sempre de uma carta
    return { luta: { poder: null, escolha: null, fila: [], regras: [], ...s.luta, events: [] }, conta: s.conta };
  } catch { return null; }
}
// Segundos baralhos já liberados, por classe. Uma vitória que ainda esteja na última run salva também conta.
const BARALHOS = 'guild-for-hire.baralhos';
const liberados = () => { try { return JSON.parse(localStorage.getItem(BARALHOS)) || {}; } catch { return {}; } };
export function liberado(cls) {
  if (liberados()[cls]) return true;
  try { const run = JSON.parse(localStorage.getItem(KEY)); return run?.cls === cls && !!run.stats?.some(s => s.enemyId === UNLOCK_ENEMY && s.won); } catch { return false; }
}
// Terceiro baralho: libera ao vencer a última rodada com a classe. venceu: a ficha já registra uma run vencida, de antes de ele existir.
export const liberado3 = (cls, venceu = false) => liberados()[cls + '3'] ?? !!venceu;
export const libera3 = (cls, sim = true) => libera(cls + '3', sim);
export function libera(cls, sim = true) { try { localStorage.setItem(BARALHOS, JSON.stringify({ ...liberados(), [cls]: sim })); } catch { /* sem salvamento */ } }
// Última oferta de passivas de cada classe, para a próxima run mostrar outras.
const VISTAS = 'guild-for-hire.passivas';
export function passivasVistas(cls) { try { return JSON.parse(localStorage.getItem(VISTAS))?.[cls] || []; } catch { return []; } }
export function lembraPassivas(cls, ids) { try { localStorage.setItem(VISTAS, JSON.stringify({ ...JSON.parse(localStorage.getItem(VISTAS)), [cls]: ids })); } catch { /* sem salvamento */ } }
// Ficha das conquistas: vale para todas as runs. Quem conta e confere é src/engine/conquistas.js.
const FICHA = 'guild-for-hire.conquistas';
export const carregaFicha = () => le(FICHA, f => f.v === 1);
export function salvaFicha(f) { try { localStorage.setItem(FICHA, JSON.stringify(f)); } catch { /* sem salvamento */ } }
// Convite do tutorial: aparece até o jogador responder, uma vez por aparelho.
const TUTORIAL = 'guild-for-hire.tutorial';
export const tutorialVisto = () => { try { return !!localStorage.getItem(TUTORIAL); } catch { return true; } };
export function vistoTutorial() { try { localStorage.setItem(TUTORIAL, '1'); } catch { /* sem salvamento */ } }
export function clearRun() { try { localStorage.removeItem(KEY); } catch { /* nada a limpar */ } }

// ---------- conta ----------
// Todo o progresso de uma vez, para a conta (src/ui/nuvem.js). Ajustes de som e velocidade ficam só no aparelho.
const poe = (k, v) => (v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k));
const comLuta = (k, l) => { const run = le(k); return run?.v === 1 ? { run, luta: le(l), historico: le(l + '.historico') } : null; };
export const leTudo = () => ({ ficha: carregaFicha(), baralhos: liberados(), passivas: le(VISTAS) || {}, run: comLuta(KEY, LUTA), dia: comLuta(DIA, LUTA + '.dia') });
export function gravaTudo(d) { poe(FICHA, d.ficha); poe(BARALHOS, d.baralhos); poe(VISTAS, d.passivas); poe(KEY, d.run?.run); poe(LUTA, d.run?.luta); poe(LUTA + '.historico', d.run?.historico); poe(DIA, d.dia?.run); poe(LUTA + '.dia', d.dia?.luta); poe(LUTA + '.dia.historico', d.dia?.historico); }
// Situação da conta neste aparelho. Aqui um erro precisa aparecer: sem ela, a próxima junção contaria em dobro.
const CONTA = 'guild-for-hire.conta';
export const leConta = (uid = '') => le(CONTA + (uid && '.' + uid));
export const gravaConta = (c, uid = '') => poe(CONTA + (uid && '.' + uid), c);
