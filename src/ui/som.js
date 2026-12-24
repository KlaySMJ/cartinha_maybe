// Toca os sons de src/ui/sons. O nome do arquivo, sem .mp3, é o nome do som. Som sem arquivo é ignorado.
import ARQ from 'sons:arquivos';
const VOL = { carimbo: .7, caneta: .35, papel: .4, pasta: .45, teclas: .5, baque: .75, gaveta: .55, sineta: .6, senha: .4, altofalante: .5, faca: .5, spray: .5, cafe: .5, grampo: .5, maquina: .5, lampada: .5, escritorio: .14 };
const KEY = 'guild-for-hire.som', buf = {}, ult = {};
let cx = null, geral = null, mudo = false;
try { mudo = localStorage.getItem(KEY) === 'mudo'; } catch { /* sem salvamento */ }
export const temSom = Object.keys(ARQ).length > 0;
export const estaMudo = () => mudo;
const bytes = u => Uint8Array.from(atob(u.slice(u.indexOf(',') + 1)), c => c.charCodeAt(0)).buffer;
// O navegador só libera áudio depois do primeiro clique ou tecla.
function liga() {
  if (cx || !temSom) return;
  cx = new AudioContext(); geral = cx.createGain(); geral.gain.value = mudo ? 0 : 1; geral.connect(cx.destination);
  for (const k in ARQ) buf[k] = cx.decodeAudioData(bytes(ARQ[k])).then(b => (buf[k] = b), () => (buf[k] = null));
  Promise.resolve(buf.escritorio).then(b => { if (b) solta('escritorio', b, 1, true); });
}
for (const t of ['pointerdown', 'keydown']) addEventListener(t, liga, { once: true, capture: true });
document.addEventListener('visibilitychange', () => { if (cx) document.hidden ? cx.suspend() : cx.resume(); });
function solta(k, b, ritmo, laco) {
  const s = cx.createBufferSource(), g = cx.createGain(); s.buffer = b; s.loop = !!laco; s.playbackRate.value = ritmo; g.gain.value = VOL[k] ?? .5; s.connect(g).connect(geral); s.start(); return s;
}
export function som(k) {
  if (!cx || mudo || !buf[k]) return; const t = cx.currentTime; if (t - (ult[k] ?? -1) < .06) return; ult[k] = t;
  // Varia um pouco o tom para a repetição não cansar.
  Promise.resolve(buf[k]).then(b => { if (b) solta(k, b, .95 + Math.random() * .1); });
}
export function alternaSom() {
  mudo = !mudo; if (geral) geral.gain.setTargetAtTime(mudo ? 0 : 1, cx.currentTime, .03);
  try { localStorage.setItem(KEY, mudo ? 'mudo' : 'ligado'); } catch { /* sem salvamento */ } return mudo;
}
