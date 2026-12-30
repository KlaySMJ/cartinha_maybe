// Palavras-chave na tela: marca nos textos, dica ao passar o mouse ou tocar, desenho e lista do Compêndio.
import { t } from '../idiomas/index.js';
import { nomePalavra, PALAVRAS, palavrasDe, trocaPalavras } from '../data/keywords.js';

const DES = {
  Investida: '<path d="M6 12h20M4 20h16M6 28h20"/><path class="c" d="M24 6l12 14-12 14z"/>',
  Ímpeto: '<path d="M6 32c2-16 12-22 22-20"/><path class="c" d="M25 4l11 9-12 7z"/><circle class="c" cx="13" cy="12" r="4"/>',
  Atropelar: '<path class="c" d="M5 14h14V6l16 14-16 14v-8H5z"/><path d="M36 8v24"/>',
  Tributo: '<path class="c" d="M20 5l5 9 10 2-7 8 1 10-9-4-9 4 1-10-7-8 10-2z"/><path d="M14 37h12"/>',
  Oferenda: '<path class="c" d="M20 4c8 8 9 13 5 19H15c-4-6-3-11 5-19z"/><path d="M6 26h28l-4 9H10z"/>',
  Veneno: '<path class="c" d="M20 4c9 11 12 16 12 21a12 12 0 0 1-24 0c0-5 3-10 12-21z"/><path d="M15 25a5 5 0 0 0 5 6"/>',
  Fumaça: '<path class="c" d="M10 32a7 7 0 0 1-1-14 10 10 0 0 1 19-4 8 8 0 0 1 3 18z"/>',
  Arremesso: '<path class="c" d="M36 4L20 14l6 6z"/><path d="M22 18L6 34M6 24v10h10"/>',
  Capturar: '<ellipse class="c" cx="24" cy="15" rx="12" ry="11"/><path d="M15 23L4 36M17 9l14 13M31 9L17 22"/>',
  Recuar: '<path class="c" d="M18 6L4 18l14 12v-7h16V13H18z"/><path d="M12 36h22"/>',
  Rastrear: '<ellipse class="c" cx="20" cy="26" rx="9" ry="8"/><path class="c" d="M8 12v6M16 7v6M24 7v6M32 12v6"/>',
  Descartar: '<path class="c" d="M12 4h16v18H12z"/><path d="M20 14v18M13 26l7 8 7-8M5 37h30"/>',
  'Do Além': '<path class="c" d="M9 34V17a11 11 0 0 1 22 0v17l-5-4-6 4-6-4z"/><path d="M16 18v2M24 18v2"/>',
  Revirar: '<path class="c" d="M5 20h30v15H5z"/><path d="M20 27V6M13 12l7-8 7 8"/>',
  Calar: '<path class="c" d="M5 7h30v20H20l-8 8v-8H5z"/><path d="M14 12l12 10M26 12L14 22"/>',
  Inverter: '<path d="M12 34V10M28 6v24"/><path class="c" d="M4 14l8-10 8 10zM20 26l8 10 8-10z"/>',
  Maldição: '<path class="c" d="M7 18a13 13 0 0 1 26 0c0 5-2 7-5 9v7H12v-7c-3-2-5-4-5-9z"/><path d="M14 19h1M25 19h1M18 34v-4M22 34v-4"/>',
  'Ao entrar': '<path class="c" d="M20 4h15v32H20z"/><path d="M4 20h18M16 13l7 7-7 7"/>',
  'Ao morrer': '<path class="c" d="M9 36V17a11 11 0 0 1 22 0v19z"/><path d="M20 14v14M15 19h10M5 36h30"/>',
  'Ao descartar': '<path class="c" d="M8 4h16v20H8z"/><path d="M30 10v22M24 26l6 7 6-7M6 37h28"/>',
  'Em campo': '<path class="c" d="M8 24h24v7H8z"/><path d="M20 24V6M20 7l12 4-12 5"/>',
};
export const icone = k => `<svg class="pcic" viewBox="0 0 40 40" aria-hidden="true">${DES[k]}</svg>`;
// Texto de carta ou passiva com cada termo marcado.
export const marca = x => trocaPalavras(x, (m, k) => `<dfn class="${PALAVRAS[k].cond ? "pcond" : "pc"}" data-pc="${k}">${m}</dfn>`);
// Explicação curta de todos os termos de um texto, para as dicas que já são uma caixa.
export const explica = x => palavrasDe(x).filter(k => !PALAVRAS[k].cond).map(k => `<small class="expl"><b>${nomePalavra(k)}:</b> ${PALAVRAS[k].texto}</small>`).join('');
export const glossario = () => { const l = c => Object.keys(PALAVRAS).filter(k => !!PALAVRAS[k].cond === c).map(k => `<div>${icone(k)}<p><b>${nomePalavra(k)}</b>${PALAVRAS[k].texto}</p></div>`).join(''); return `<div class="gloss">${l(false)}</div><h3>${t('Quando o efeito acontece')}</h3><div class="gloss">${l(true)}</div>`; };

// Dica do termo. posicao(el) devolve { x, y, baixo } na medida do palco. livre() diz se a dica pode aparecer agora.
export function ligaPalavras(tip, posicao, livre) {
  let atual = null;
  const some = () => { if (atual) { atual = null; tip.style.opacity = 0; tip.classList.remove('dapc'); } };
  const mostra = el => { if (!livre()) return; atual = el; const k = el.dataset.pc; tip.innerHTML = `<b>${icone(k)}${nomePalavra(k)}</b>${PALAVRAS[k].texto}`; tip.classList.add('dapc'); const { x, y } = posicao(el, tip); tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.style.opacity = 1; };
  const termo = e => e.target.closest?.('#insp') ? null : e.target.closest?.('[data-pc]');
  addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const el = termo(e); if (el !== atual) { some(); if (el) mostra(el); } });
  // No toque, o termo mostra a dica e não aciona o botão em que está. Nas cartas que só abrem a inspeção, o toque segue: ela já explica tudo. Na mão, o toque é da carta.
  let segura = false;
  addEventListener('pointerdown', e => { const el = e.pointerType === 'touch' ? termo(e) : null; some(); segura = !!el?.closest('[data-a]'); if (segura) mostra(el); }, true);
  addEventListener('click', e => { if (segura) { segura = false; if (termo(e)) { e.stopPropagation(); e.preventDefault(); } } }, true);
  addEventListener('keydown', some);
}
