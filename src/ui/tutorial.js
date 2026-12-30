// Balão do tutorial: a atendente fala, um anel marca o assunto e o jogo espera o clique.
import { t } from '../idiomas/index.js';

export const tiraBalao = () => document.querySelectorAll('.tuto').forEach(e => e.remove());
// alvo: o elemento marcado, ou nada. Devolve true se a pessoa pediu para pular o resto.
export function balao(st, texto, alvo, { xy, rosto, ultima = false }) {
  tiraBalao();
  const B = document.createElement('div'); B.className = 'tuto recado'; B.setAttribute('role', 'dialog'); B.setAttribute('aria-label', t('Tutorial'));
  B.innerHTML = `<i><img src="${rosto}" alt="" draggable="false"></i><div><p>${texto}</p><div class="bts">${ultima ? '' : `<button class="btn sec men" data-t="pula">${t('Pular tutorial')}</button>`}<button class="btn men" data-t="segue">${ultima ? t('Receber pagamento') : t('Continuar')}</button></div></div>`;
  st.append(B);
  const w = B.offsetWidth, h = B.offsetHeight; let x = 960 - w / 2, y = 540 - h / 2;
  if (alvo) {
    const r = alvo.getBoundingClientRect(), a = xy({ clientX: r.left, clientY: r.top }), c = xy({ clientX: r.right, clientY: r.bottom }), F = 14;
    const x0 = Math.min(a.x, c.x) - F, x1 = Math.max(a.x, c.x) + F, y0 = Math.min(a.y, c.y) - F, y1 = Math.max(a.y, c.y) + F;
    const A = document.createElement('div'); A.className = 'tuto anel-tuto'; A.style.cssText = `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px`; st.append(A);
    // Acima ou abaixo do alvo, onde houver espaço, sem sair da tela.
    x = Math.max(24, Math.min(1896 - w, (x0 + x1) / 2 - w / 2)); y = y0 - h - 22 > 16 ? y0 - h - 22 : Math.min(1064 - h, y1 + 22);
    if (y0 > 780) y = Math.min(y, 780 - h); // não cobre a mão
  }
  B.style.left = x + 'px'; B.style.top = y + 'px';
  B.querySelector('[data-t=segue]').focus({ preventScroll: true });
  return new Promise(ok => B.addEventListener('click', e => { const k = e.target.closest('[data-t]')?.dataset.t; if (k) { tiraBalao(); ok(k === 'pula'); } }));
}
