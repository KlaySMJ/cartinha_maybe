// Fundo desfocado das janelas (#insp, #cartas e #troca). É uma foto pequena e já borrada do que está atrás, feita uma vez, quando a janela abre.
// O desfoque ao vivo (backdrop-filter) refazia a tela inteira a cada quadro em que algo se mexia por cima dele, e a carta ampliada entrava travando.
// A foto só tem as imagens e os fundos de cor: borrada e escurecida, o resto não faz falta.
const L = 480, A = 270, E = 8; // a janela cobre 3840x2160 do palco: a foto tem um oitavo disso
const JANELAS = ['troca', 'cartas', 'insp'];

function borra(x, c) { // desfoque por cópias deslocadas: funciona também no Safari, que não tem ctx.filter
  for (const d of [1, 2, 1]) for (const [dx, dy] of [[d, 0], [0, d]]) { x.globalAlpha = 1 / 2; x.drawImage(c, dx, dy); x.globalAlpha = 1 / 3; x.drawImage(c, -dx, -dy); }
  x.globalAlpha = 1;
}
// Imagem de dentro de um SVG (o porão): o canvas precisa dela solta. Se ainda não carregou, a foto é refeita quando chegar.
const soltas = {}, solta = (src, pronta) => { const i = soltas[src] ??= Object.assign(new Image(), { src }); if (!i.complete) i.onload = pronta; return i; };
function foto(st, janela, c) {
  const x = c.getContext('2d'), z = e => +getComputedStyle(e).zIndex || 0, meu = z(janela);
  // Do que se vê na tela para as medidas do palco, que pode estar reduzido e, no celular, girado.
  const m = new DOMMatrix(getComputedStyle(st).transform); m.e = m.f = 0; const volta = m.inverse(), cx = innerWidth / 2, cy = innerHeight / 2;
  const caixa = e => {
    const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.right < 0 || r.bottom < 0 || r.left > innerWidth || r.top > innerHeight) return null;
    const p = volta.transformPoint({ x: r.left - cx, y: r.top - cy }), q = volta.transformPoint({ x: r.right - cx, y: r.bottom - cy });
    return [Math.min(p.x, q.x) / E + L / 2, Math.min(p.y, q.y) / E + A / 2, Math.abs(p.x - q.x) / E, Math.abs(p.y - q.y) / E];
  };
  x.globalAlpha = 1; x.imageSmoothingQuality = 'high'; x.fillStyle = '#20132a'; x.fillRect(0, 0, L, A);
  const camadas = [...st.children].filter(e => e !== janela && !e.matches('.nevoa,#tip') && z(e) <= meu).sort((a, b) => z(a) - z(b));
  for (const k of camadas) for (const e of [k, ...k.querySelectorAll('img,image,div,button')]) {
    const r = caixa(e); if (!r) continue; const s = getComputedStyle(e); if (s.opacity === '0' || s.visibility === 'hidden') continue;
    const f = e.localName === 'image' ? solta(e.href.baseVal, () => { if (!c.hidden) foto(st, janela, c); }) : e;
    if (f.localName !== 'img') { if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') { x.fillStyle = s.backgroundColor; x.fillRect(...r); } continue; }
    if (!f.complete || !f.naturalWidth) continue;
    x.save(); if (s.clipPath !== 'none') { x.beginPath(); x.rect(r[0], r[1], r[2], r[3] * .58); x.clip(); } // Shinobi e Hacker: só da cintura para cima
    try { x.drawImage(f, ...r); } catch { /* imagem quebrada: fica sem ela */ } x.restore();
  }
  borra(x, c);
}
// ligada: diz se a qualidade atual tem desfoque.
export function ligaNevoa(st, ligada) {
  for (const id of JANELAS) {
    const w = st.querySelector('#' + id), c = document.createElement('canvas'); let aberta = false;
    c.className = 'nevoa'; c.width = L; c.height = A; c.hidden = true; c.style.zIndex = getComputedStyle(w).zIndex; c.setAttribute('aria-hidden', 'true'); w.before(c);
    new MutationObserver(() => { const on = w.classList.contains('on'); if (on === aberta) return; aberta = on; c.hidden = !on || !ligada(); if (!c.hidden) foto(st, w, c); }).observe(w, { attributeFilter: ['class'] });
  }
}
