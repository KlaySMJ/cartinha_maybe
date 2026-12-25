// Salvamento no navegador. Se não houver espaço ou permissão, o jogo segue sem salvar.
import { drawEnemies } from '../../engine/run/index.js';

const KEY = 'guild-for-hire.run';
export function saveRun(run) { try { localStorage.setItem(KEY, JSON.stringify(run)); } catch { /* sem salvamento */ } }
export function loadRun() {
  try { const run = JSON.parse(localStorage.getItem(KEY)); return run?.v === 1 && !['derrota', 'vitoria'].includes(run.stage) ? drawEnemies(run) : null; } catch { return null; }
}
export function clearRun() { try { localStorage.removeItem(KEY); } catch { /* nada a limpar */ } }
