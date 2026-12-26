// Salvamento no navegador. Se não houver espaço ou permissão, o jogo segue sem salvar.
import { drawEnemies } from '../../engine/run/index.js';
import { UNLOCK_ENEMY } from '../../data/config.js';

const KEY = 'guild-for-hire.run';
export function saveRun(run) { try { localStorage.setItem(KEY, JSON.stringify(run)); } catch { /* sem salvamento */ } }
export function loadRun() {
  try { const run = JSON.parse(localStorage.getItem(KEY)); return run?.v === 1 && !['derrota', 'vitoria'].includes(run.stage) ? drawEnemies(run) : null; } catch { return null; }
}
// Baralhos novos já liberados, por classe. Uma vitória que ainda esteja na última run salva também conta.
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
export function clearRun() { try { localStorage.removeItem(KEY); } catch { /* nada a limpar */ } }
