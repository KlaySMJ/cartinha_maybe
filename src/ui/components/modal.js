const el = () => document.getElementById('modal');
export function openModal(title, html) {
  el().innerHTML = `<div class="modal-box" role="dialog" aria-modal="true" aria-label="${title}"><header><h2>${title}</h2><button type="button" class="btn small" data-act="close-modal">Fechar</button></header>${html}</div>`;
  el().hidden = false;
  el().querySelector('[data-act="close-modal"]').focus();
}
export function closeModal() { el().hidden = true; el().innerHTML = ''; }
export const modalOpen = () => !el().hidden;
