// Ajustes do jogador: volume da música, volume dos efeitos e velocidade das animações. Ficam salvos no navegador.
import { estaMudo, temSom, volumes } from './som.js';

const KEY = 'guild-for-hire.ajustes';
export const AJUSTES = {
  musica: { nome: 'Música', min: 0, max: 100, passo: 5, padrao: 100 },
  efeitos: { nome: 'Efeitos sonoros', min: 0, max: 100, passo: 5, padrao: 100 },
  velocidade: { nome: 'Velocidade das animações', min: 50, max: 300, passo: 25, padrao: 100 },
};
const v = Object.fromEntries(Object.entries(AJUSTES).map(([k, a]) => [k, a.padrao]));
try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; for (const k in v) if (Number.isFinite(s[k])) v[k] = Math.min(AJUSTES[k].max, Math.max(AJUSTES[k].min, s[k])); } catch { /* sem salvamento: usa o padrão */ }
export const velocidade = () => v.velocidade / 100;
const aplica = () => volumes(v.musica / 100, v.efeitos / 100);
export function ajusta(k, n) { v[k] = +n; aplica(); try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* sem salvamento */ } }
aplica();

// Toda animação do jogo passa por Element.animate: a velocidade é aplicada aqui, uma vez só. As esperas usam esp(), no main.js.
const nativo = Element.prototype.animate;
Element.prototype.animate = function (quadros, op) {
  const x = velocidade(); if (x === 1) return nativo.call(this, quadros, op);
  return nativo.call(this, quadros, typeof op === 'number' ? op / x : { ...op, duration: (op?.duration || 0) / x, delay: (op?.delay || 0) / x });
};

const linha = k => { const a = AJUSTES[k]; return `<label class="ajuste"><span>${a.nome}</span><input type="range" data-ajuste="${k}" min="${a.min}" max="${a.max}" step="${a.passo}" value="${v[k]}" style="--p:${100 * (v[k] - a.min) / (a.max - a.min)}%"><output>${v[k]}%</output></label>`; };
export const telaAjustes = () => `<div class="ajustes">${Object.keys(AJUSTES).map(linha).join('')}${temSom ? `<button class="btn men ${estaMudo() ? 'sec' : ''}" data-a="mudo" aria-pressed="${!estaMudo()}">Som ${estaMudo() ? 'desligado' : 'ligado'}</button>` : ''}<button class="btn men sec" data-a="padroes">Voltar ao padrão</button></div>`;
export const padroes = () => { for (const k in AJUSTES) ajusta(k, AJUSTES[k].padrao); };
// Arrastar já muda o som e a velocidade. Devolve o ajuste mexido, ou nada.
export function arrasta(el) {
  const k = el.dataset.ajuste; if (!k) return; const a = AJUSTES[k];
  ajusta(k, el.value); el.style.setProperty('--p', `${100 * (el.value - a.min) / (a.max - a.min)}%`); el.nextElementSibling.textContent = el.value + '%'; return k;
}
