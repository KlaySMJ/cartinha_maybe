// draw: carta que chega à mão. "de" diz de onde: baralho, gerada, copia, captura, descarte, campo, arma ou escolha. fonte: criatura que causou.
// shuffle: cartas que entram no baralho, com o mesmo "de" (ou mao). bounce: "para" diz se a criatura foi para a mao, o baralho, o descarte ou sumiu.
// Cada evento leva uma cópia do estado naquele instante; a tela anima a partir deles.
export function emit(b, t, data = {}, text = '') {
  if (!b.record) return;
  const { events, ...rest } = b;
  events.push({ t, ...data, text, snap: structuredClone(rest) });
}
