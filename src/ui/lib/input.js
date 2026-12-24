// Clique, arraste e teclado viram a mesma coisa: data-act="ação" data-arg="valor".
// Ao soltar um arraste, a tela recebe a ação "drop" com o que estava embaixo (over) e se caiu na área da mão (home).
export function listen(root, onAct) {
  let down = null;
  const at = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-act]');
  const fire = (el, drag = false) => { if (el && !el.disabled) onAct(el.dataset.act, el.dataset.arg, { drag }); };
  root.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const el = e.target.closest('[data-act]');
    down = el && { el, x: e.clientX, y: e.clientY, dragging: false };
  });
  root.addEventListener('pointermove', e => {
    if (!down || down.dragging || !('drag' in down.el.dataset)) return;
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10) { down.dragging = true; fire(down.el, true); }
  });
  root.addEventListener('pointerup', e => {
    if (!down) return;
    const d = down, el = at(e);
    down = null;
    if (d.dragging) onAct('drop', null, { over: el && { act: el.dataset.act, arg: el.dataset.arg }, home: !!document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-home]') });
    else if (el && el.dataset.act === d.el.dataset.act && el.dataset.arg === d.el.dataset.arg) fire(el);
  });
  root.addEventListener('click', e => { if (e.detail === 0) fire(e.target.closest('[data-act]')); }); // teclado
  root.addEventListener('dragstart', e => e.preventDefault());
}
