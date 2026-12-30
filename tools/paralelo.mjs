// Divide uma lista de tarefas entre os núcleos do computador. O arquivo que chama responde às tarefas quando roda como trabalhador:
//   if (!isMainThread) atende(tarefa => resultado); else { const r = await reparte(import.meta.url, tarefas); }
// Os resultados voltam na ordem das tarefas, então o número de núcleos não muda a conta.
import { availableParallelism } from 'node:os';
import { parentPort, Worker } from 'node:worker_threads';

export const atende = f => parentPort.on('message', ({ i, t }) => parentPort.postMessage({ i, r: f(t) }));
export async function reparte(url, tarefas) {
  const out = new Array(tarefas.length); let i = 0, feitas = 0;
  await Promise.all(Array.from({ length: Math.min(availableParallelism(), tarefas.length) }, () => new Promise((ok, erro) => {
    const w = new Worker(new URL(url)), manda = () => { if (i < tarefas.length) w.postMessage({ i, t: tarefas[i++] }); else { w.terminate(); ok(); } };
    w.on('message', ({ i: n, r }) => { out[n] = r; feitas++; if (process.stderr.isTTY) process.stderr.write(`\r${feitas} de ${tarefas.length}${feitas === tarefas.length ? '\n' : ''}`); manda(); });
    w.on('error', erro); manda();
  })));
  return out;
}
