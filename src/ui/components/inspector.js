// Mostra a carta grande e explica as palavras-chave ao passar o mouse ou focar.
import { CARDS } from '../../data/cards/index.js';
import { KEYWORDS } from '../../data/keywords.js';
import { def, find } from '../../engine/battle/index.js';
import { cardHTML, cardText } from './card.js';

export function setupInspector(getBattle) {
  const box = document.getElementById('inspector');
  const hide = () => { box.hidden = true; };
  const show = el => {
    const d = CARDS[el.dataset.card], b = getBattle(), c = b && el.dataset.uid && find(b, Number(el.dataset.uid));
    const words = `${cardText(d)} ${(c?.kw || []).join(' ')} ${c?.equip ? def(c.equip).text : ''}`;
    const keys = Object.keys(KEYWORDS).filter(k => words.includes(k));
    box.innerHTML = cardHTML(el.dataset.card, { fine: true }) + (c?.equip ? `<p><b>${def(c.equip).icon} ${def(c.equip).name}</b> ${def(c.equip).text}</p>` : '') + keys.map(k => `<p><b>${k}</b> ${KEYWORDS[k]}</p>`).join('');
    box.hidden = false;
    const r = el.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight;
    // Na luta, fica sempre no canto direito da mesa, sem cobrir a mão nem os espaços.
    const table = el.closest('.table');
    if (table) { box.style.left = table.getBoundingClientRect().right - w - 14 + 'px'; box.style.top = '5rem'; return; }
    const row = el.closest('.screen .row')?.getBoundingClientRect(); // fora da luta, ao lado da fileira inteira
    if (row && row.right + w + 12 < innerWidth) { box.style.left = row.right + 14 + 'px'; box.style.top = Math.max(8, Math.min(innerHeight - h - 8, row.top + row.height / 2 - h / 2)) + 'px'; return; }
    box.style.left = (r.right + w + 12 < innerWidth ? r.right + 10 : Math.max(8, r.left - w - 10)) + 'px';
    box.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top + r.height / 2 - h / 2)) + 'px';
  };
  const over = e => { const el = e.target.closest?.('[data-card]'); el && !box.contains(el) && !el.closest('.mulligan') ? show(el) : hide(); };
  document.addEventListener('mouseover', over);
  document.addEventListener('focusin', over);
  document.addEventListener('pointerdown', hide);
  return hide;
}
