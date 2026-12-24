// Cada evento leva uma cópia do estado naquele instante; a tela anima a partir deles.
export function emit(b, t, data = {}, text = '') {
  if (!b.record) return;
  const { events, ...rest } = b;
  events.push({ t, ...data, text, snap: structuredClone(rest) });
}
