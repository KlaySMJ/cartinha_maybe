// Salvamento no navegador. Se não houver espaço ou permissão, o jogo segue sem salvar.
import { drawEnemies } from '../../engine/run/index.js';
import { UNLOCK_ENEMY } from '../../data/config.js';
import { CARDS } from '../../data/cards/index.js';
import { PASSIVES } from '../../data/passives/index.js';

// O Serviço do Dia tem lugar próprio: não apaga a run normal, nem a luta dela.
const KEY = 'guild-for-hire.run', DIA = 'guild-for-hire.dia';
export function saveRun(run) { try { localStorage.setItem(run.dia ? DIA : KEY, JSON.stringify(run)); } catch { /* sem salvamento */ } }
export function loadRun(dia = false) {
  try { const run = JSON.parse(localStorage.getItem(dia ? DIA : KEY)); return run?.v === 1 && !['derrota', 'vitoria'].includes(run.stage) ? drawEnemies(run) : null; } catch { return null; }
}
// Luta em andamento, salva a cada jogada: sair e voltar continua do mesmo ponto. conta: o que as conquistas já contaram nela.
const LUTA = 'guild-for-hire.luta', lugar = run => (run.dia ? LUTA + '.dia' : LUTA), chaveDe = run => [run.seed, run.cls, run.round, run.enemies[run.round - 1]].join('.');
export function salvaLuta(run, b, conta) { try { const { events, ...luta } = b; localStorage.setItem(lugar(run), JSON.stringify({ v: 1, chave: chaveDe(run), luta, conta })); } catch { /* sem salvamento */ } }
export function apagaLuta(run) { try { localStorage.removeItem(lugar(run)); } catch { /* nada a apagar */ } }
// Só devolve a luta da rodada atual desta run, e só se todas as cartas e passivas dela ainda existirem no jogo.
export function carregaLuta(run) {
  try {
    const s = JSON.parse(localStorage.getItem(lugar(run))); if (run.stage !== 'missao' || s?.v !== 1 || s.chave !== chaveDe(run) || s.luta.phase === 'mulligan') return null;
    for (const x of Object.values(s.luta.sides)) if ([...x.hand, ...x.deck, ...x.discard, ...x.board, ...(s.luta.escolha?.cartas || []), ...x.board.map(c => c.equip), x.weapon, x.field].some(c => c && !CARDS[c.id]) || x.passives.some(id => !PASSIVES[id])) return null;
    for (const x of Object.values(s.luta.sides)) x.ativou ??= {}; // luta salva antes da contagem de passivas
    return { luta: { poder: null, escolha: null, regras: [], ...s.luta, events: [] }, conta: s.conta };
  } catch { return null; }
}
// Segundos baralhos já liberados, por classe. Uma vitória que ainda esteja na última run salva também conta.
const BARALHOS = 'guild-for-hire.baralhos';
const liberados = () => { try { return JSON.parse(localStorage.getItem(BARALHOS)) || {}; } catch { return {}; } };
export function liberado(cls) {
  if (liberados()[cls]) return true;
  try { const run = JSON.parse(localStorage.getItem(KEY)); return run?.cls === cls && !!run.stats?.some(s => s.enemyId === UNLOCK_ENEMY && s.won); } catch { return false; }
}
export function libera(cls, sim = true) { try { localStorage.setItem(BARALHOS, JSON.stringify({ ...liberados(), [cls]: sim })); } catch { /* sem salvamento */ } }
// Última oferta de passivas de cada classe, para a próxima run mostrar outras.
const VISTAS = 'guild-for-hire.passivas';
export function passivasVistas(cls) { try { return JSON.parse(localStorage.getItem(VISTAS))?.[cls] || []; } catch { return []; } }
export function lembraPassivas(cls, ids) { try { localStorage.setItem(VISTAS, JSON.stringify({ ...JSON.parse(localStorage.getItem(VISTAS)), [cls]: ids })); } catch { /* sem salvamento */ } }
// Ficha das conquistas: vale para todas as runs. Quem conta e confere é src/engine/conquistas.js.
const FICHA = 'guild-for-hire.conquistas';
export function carregaFicha() { try { const f = JSON.parse(localStorage.getItem(FICHA)); return f?.v === 1 ? f : null; } catch { return null; } }
export function salvaFicha(f) { try { localStorage.setItem(FICHA, JSON.stringify(f)); } catch { /* sem salvamento */ } }
export function clearRun() { try { localStorage.removeItem(KEY); } catch { /* nada a limpar */ } }

// ---------- conta ----------
// Todo o progresso de uma vez, para a conta (src/ui/nuvem.js). Ajustes de som e velocidade ficam só no aparelho.
const le = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const poe = (k, v) => (v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k));
const comLuta = (k, l) => { const run = le(k); return run?.v === 1 ? { run, luta: le(l) } : null; };
export const leTudo = () => ({ ficha: carregaFicha(), baralhos: liberados(), passivas: le(VISTAS) || {}, run: comLuta(KEY, LUTA), dia: comLuta(DIA, LUTA + '.dia') });
export function gravaTudo(d) { poe(FICHA, d.ficha); poe(BARALHOS, d.baralhos); poe(VISTAS, d.passivas); poe(KEY, d.run?.run); poe(LUTA, d.run?.luta); poe(DIA, d.dia?.run); poe(LUTA + '.dia', d.dia?.luta); }
// Situação da conta neste aparelho. Aqui um erro precisa aparecer: sem ela, a próxima junção contaria em dobro.
const CONTA = 'guild-for-hire.conta';
export const leConta = (uid = '') => le(CONTA + (uid && '.' + uid));
export const gravaConta = (c, uid = '') => poe(CONTA + (uid && '.' + uid), c);
