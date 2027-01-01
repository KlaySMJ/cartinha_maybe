// Chefe que dança a própria música. O passo é uma animação de CSS (`danca`, em jogo.css) de 4 batidas;
// aqui ela é acertada pelo relógio do som, e a força muda com o trecho da música.
import { pontoDaMusica } from './som.js';
// `forca` recebe o compasso, contado do zero. O Alfa: começo, acordes, subida (segura) e refrão (solta).
export const PASSOS = { alfa: { bpm: 128, forca: c => c < 8 ? .7 : c < 16 ? .9 : c < 24 ? .4 : 1.35 } };
const FOLGA = 30; // ms de diferença que ninguém percebe
// Onde a dança deve estar, dado o ponto da música em segundos.
export function passo(chefe, s) {
  const { bpm, forca } = PASSOS[chefe], volta = 240 / bpm, c = Math.floor(s / volta + 1e-6);
  return { ms: (s - c * volta) * 1000, volta: volta * 1000, forca: forca(c) };
}
let relogio = 0;
// `pode` diz se ainda vale dançar: muda com a tela e com os Ajustes.
export function danca(R, chefe, pode) {
  clearInterval(relogio); R.classList.remove('danca'); if (!PASSOS[chefe]) return;
  relogio = setInterval(() => {
    const s = pode() ? pontoDaMusica('musica_' + chefe) : null; R.classList.toggle('danca', s !== null); if (s === null) return;
    const p = passo(chefe, s), f = String(p.forca); R.style.setProperty('--volta', p.volta + 'ms'); if (R.style.getPropertyValue('--g') !== f) R.style.setProperty('--g', f);
    const a = R.querySelector('.figc img')?.getAnimations?.().find(x => x.animationName === 'danca'); if (!a || a.playState !== 'running') return;
    const d = ((p.ms - a.currentTime % p.volta) % p.volta + p.volta * 1.5) % p.volta - p.volta / 2; if (Math.abs(d) > FOLGA) a.currentTime = Math.max(0, a.currentTime + d + (a.currentTime + d < 0 ? p.volta : 0));
  }, 200);
}
