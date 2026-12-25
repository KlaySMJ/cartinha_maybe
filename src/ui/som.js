// Toca os sons de src/ui/sons. O nome do arquivo, sem .mp3, é o nome do som. Som sem arquivo é ignorado.
import ARQ from 'sons:arquivos';
const VOL = { carimbo: .7, caneta: .35, papel: .4, pasta: .45, teclas: .5, baque: .75, gaveta: .55, sineta: .6, senha: .4, altofalante: .5, faca: .5, spray: .5, cafe: .5, grampo: .5, maquina: .5, lampada: .5, escritorio: .1, musica: .2, pata: .8, bis: .6 };
// A trilha substitui o ruído de escritório assim que src/ui/sons/musica.mp3 existir.
const FUNDO = ARQ.musica ? 'musica' : 'escritorio';
// O arquivo da trilha passa meio segundo do fim do laço, para a emenda cair fora do silêncio que o .mp3 põe nas pontas.
const LACO = 104.3478, COMECO = .2;
const KEY = 'guild-for-hire.som', buf = {}, ult = {}, ajuste = {};
let cx = null, geral = null, mudo = false;
try { mudo = localStorage.getItem(KEY) === 'mudo'; } catch { /* sem salvamento */ }
export const temSom = Object.keys(ARQ).length > 0;
export const estaMudo = () => mudo;
const bytes = u => Uint8Array.from(atob(u.slice(u.indexOf(',') + 1)), c => c.charCodeAt(0)).buffer;
// O navegador só libera áudio depois de um clique ou tecla. No toque, isso só vale quando o dedo sai da tela,
// e o celular pode pausar o áudio sozinho: por isso cada toque confere se ele está rodando.
function liga() {
  if (!temSom) return;
  if (cx) { if (cx.state !== 'running') cx.resume().catch(() => {}); return; }
  cx = new (window.AudioContext || window.webkitAudioContext)(); if (cx.state !== 'running') cx.resume().catch(() => {}); geral = cx.createGain(); geral.gain.value = mudo ? 0 : 1; geral.connect(cx.destination);
  for (const k in ARQ) buf[k] = cx.decodeAudioData(bytes(ARQ[k])).then(b => { ajuste[k] = mede(b); return (buf[k] = b); }, () => (buf[k] = null));
  Promise.resolve(buf[FUNDO]).then(b => { if (b) solta(FUNDO, b, 1, true); });
}
for (const t of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, liga, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (cx) document.hidden ? cx.suspend() : cx.resume(); });
// Os arquivos vêm com silêncio no começo e volumes diferentes. Mede onde o som começa e quanto falta para igualar.
function mede(b) {
  const x = b.getChannelData(0), w = Math.round(b.sampleRate * .05); let pico = 0, forte = 0, soma = 0;
  for (let i = 0; i < x.length; i++) { pico = Math.max(pico, Math.abs(x[i])); soma += x[i] * x[i] - (i >= w ? x[i - w] * x[i - w] : 0); forte = Math.max(forte, soma); }
  let i = 0; while (i < x.length && Math.abs(x[i]) < pico * .06) i++;
  return { inicio: Math.max(0, i / b.sampleRate - .01), ganho: pico ? Math.min(.95 / pico, .25 / Math.sqrt(forte / w), 12) : 1 };
}
function solta(k, b, ritmo, laco, forca = 1) {
  const s = cx.createBufferSource(), g = cx.createGain(); s.buffer = b; s.loop = !!laco; if (laco && b.duration > LACO + COMECO && b.duration < LACO + 1) { s.loopStart = COMECO; s.loopEnd = COMECO + LACO; } s.playbackRate.value = ritmo; g.gain.value = (VOL[k] ?? .5) * ajuste[k].ganho * forca; s.connect(g).connect(geral); s.start(0, laco ? 0 : ajuste[k].inicio); return s;
}
export const existe = k => k in ARQ;
export function som(k, tom = 1, forca = 1) {
  if (!cx || mudo || !buf[k]) return; const t = cx.currentTime; if (t - (ult[k] ?? -1) < .06) return; ult[k] = t;
  // Varia um pouco o tom para a repetição não cansar.
  Promise.resolve(buf[k]).then(b => { if (b) solta(k, b, tom * (.95 + Math.random() * .1), false, forca); });
}
export function alternaSom() {
  mudo = !mudo; if (geral) geral.gain.setTargetAtTime(mudo ? 0 : 1, cx.currentTime, .03);
  try { localStorage.setItem(KEY, mudo ? 'mudo' : 'ligado'); } catch { /* sem salvamento */ } return mudo;
}
