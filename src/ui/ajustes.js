// Ajustes do jogador: volume da música, volume dos efeitos, velocidade das animações e qualidade visual. Ficam salvos no navegador.
import { idioma, IDIOMAS, t } from '../idiomas/index.js';
import { estaMudo, temSom, volumes } from './som.js';

const KEY = 'guild-for-hire.ajustes';
export const AJUSTES = {
  musica: { nome: t('Música'), min: 0, max: 100, passo: 5, padrao: 100 },
  efeitos: { nome: t('Efeitos sonoros'), min: 0, max: 100, passo: 5, padrao: 100 },
  velocidade: { nome: t('Velocidade das animações'), min: 50, max: 300, passo: 25, padrao: 100 },
};
// Qualidade visual: só aparência, nunca regra. O número é o nível: 2 tudo, 1 menos partículas, brilhos e movimento de fundo, 0 só o que explica a jogada.
export const QUALIDADES = {
  completa: { n: 2, nome: t('Completa'), texto: t('Todos os efeitos visuais.') },
  reduzida: { n: 1, nome: t('Reduzida'), texto: t('Menos partículas, brilhos e movimento de fundo.') },
  minima: { n: 0, nome: t('Mínima'), texto: t('Só as animações que explicam a jogada. Para aparelhos mais fracos.') },
};
// Sem escolha do jogador, segue o aparelho: quem pede menos movimento começa na mínima.
const doAparelho = () => (matchMedia('(prefers-reduced-motion:reduce)').matches ? 'minima' : 'completa');
let escolhida = null, falas = true;
export const comFalas = () => falas;
export function mudaFalas(x = !falas) { falas = x; guarda(); }
export const nomeQualidade = () => escolhida ?? doAparelho();
export const qualidade = () => QUALIDADES[nomeQualidade()].n;
const veste = () => { const c = document.documentElement.classList, n = qualidade(); c.toggle('leve', n < 2); c.toggle('minima', n < 1); };
const guarda = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...v, ...(!falas && { falas }), ...(escolhida && { qualidade: escolhida }) })); } catch { /* sem salvamento */ } };
export function mudaQualidade(k) { escolhida = QUALIDADES[k] ? k : null; veste(); guarda(); }
const v = Object.fromEntries(Object.entries(AJUSTES).map(([k, a]) => [k, a.padrao]));
try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; if (Object.hasOwn(QUALIDADES, s.qualidade)) escolhida = s.qualidade; if (s.falas === false) falas = false; for (const k in v) if (Number.isFinite(s[k])) v[k] = Math.min(AJUSTES[k].max, Math.max(AJUSTES[k].min, s[k])); } catch { /* sem salvamento: usa o padrão */ }
export const velocidade = () => v.velocidade / 100;
const aplica = () => volumes(v.musica / 100, v.efeitos / 100);
export function ajusta(k, n) { v[k] = +n; aplica(); guarda(); }
aplica(); veste();

// Toda animação do jogo passa por Element.animate: a velocidade é aplicada aqui, uma vez só. As esperas usam esp(), no main.js.
const nativo = Element.prototype.animate;
Element.prototype.animate = function (quadros, op) {
  const x = velocidade(); if (x === 1) return nativo.call(this, quadros, op);
  return nativo.call(this, quadros, typeof op === 'number' ? op / x : { ...op, duration: (op?.duration || 0) / x, delay: (op?.delay || 0) / x });
};

const linha = k => { const a = AJUSTES[k]; return `<label class="ajuste"><span>${a.nome}</span><input type="range" data-ajuste="${k}" min="${a.min}" max="${a.max}" step="${a.passo}" value="${v[k]}" style="--p:${100 * (v[k] - a.min) / (a.max - a.min)}%"><output>${v[k]}%</output></label>`; };
// O nome de cada idioma nunca é traduzido.
const linguas = () => `<div class="linguas" role="group" aria-label="${t('Idioma')}"><span>${t('Idioma')}</span>${Object.entries(IDIOMAS).map(([k, n]) => `<button class="btn men ${k === idioma ? '' : 'sec'}" lang="${k}" data-a="idioma" data-v="${k}" aria-pressed="${k === idioma}">${n}</button>`).join('')}</div>`;
const qualidades = () => { const q = nomeQualidade(); return `<div class="linguas quali" role="group" aria-label="${t('Qualidade visual')}"><span>${t('Qualidade visual')}</span>${Object.entries(QUALIDADES).map(([k, x]) => `<button class="btn men ${k === q ? '' : 'sec'}" data-a="qualidade" data-v="${k}" aria-pressed="${k === q}">${x.nome}</button>`).join('')}<small>${QUALIDADES[q].texto}</small></div>`; };
export const telaAjustes = () => `<div class="ajustes">${linguas()}${qualidades()}${Object.keys(AJUSTES).map(linha).join('')}${temSom ? `<button class="btn men ${estaMudo() ? 'sec' : ''}" data-a="mudo" aria-pressed="${!estaMudo()}">${estaMudo() ? t('Som desligado') : t('Som ligado')}</button>` : ''}<button class="btn men ${falas ? '' : 'sec'}" data-a="falas" aria-pressed="${falas}">${falas ? t('Falas dos chefes ligadas') : t('Falas dos chefes desligadas')}</button><button class="btn men sec" data-a="padroes">${t('Voltar ao padrão')}</button></div>`;
export const padroes = () => { for (const k in AJUSTES) ajusta(k, AJUSTES[k].padrao); mudaFalas(true); mudaQualidade(null); };
// Arrastar já muda o som e a velocidade. Devolve o ajuste mexido, ou nada.
export function arrasta(el) {
  const k = el.dataset.ajuste; if (!k) return; const a = AJUSTES[k];
  ajusta(k, el.value); el.style.setProperty('--p', `${100 * (el.value - a.min) / (a.max - a.min)}%`); el.nextElementSibling.textContent = el.value + '%'; return k;
}
