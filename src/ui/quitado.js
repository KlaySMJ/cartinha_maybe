// Carimbo "Quitado" da conclusão da run (e da falsa vitória do Rodolf): lacre de cera com o nome da guilda em volta e uma fita por cima.
const pontas = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, b = a + Math.PI / 24, P = (r, t) => `${(200 + r * Math.cos(t)).toFixed(1)} ${(170 + r * Math.sin(t)).toFixed(1)}`; return `${i ? 'L' : 'M'}${P(158, a)}Q${P(166, (a + b) / 2)} ${P(150, b)}`; }).join('') + 'Z';
const estrela = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.500 7 .8-5.200 4.700 1.500 7L0 5.500-6.300 9l1.500-7L-10-2.700l7-.8z" fill="#ffe6b0"/>`;
export const QUITADO = `<div class="quitado" role="img" aria-label="Quitado"><svg viewBox="0 0 400 340">
<defs><path id="qt-c" d="M84 170a116 116 0 0 1 232 0"/><path id="qt-b" d="M72 170a128 128 0 0 0 256 0"/></defs>
<path d="${pontas}" fill="#c22a50" stroke="#1a1020" stroke-width="9" stroke-linejoin="round"/><path d="M62 128a144 144 0 0 1 116-100" fill="none" stroke="#ff8fa9" stroke-width="8" stroke-linecap="round"/>
<circle cx="200" cy="170" r="134" fill="none" stroke="#8d1838" stroke-width="5"/><circle cx="200" cy="170" r="92" fill="#a81f43" stroke="#8d1838" stroke-width="5"/>
<g fill="#ffe6b0" font-family="Gra" font-weight="800" font-size="27" text-anchor="middle"><text><textPath href="#qt-c" startOffset="50%" textLength="258">GUILD FOR HIRE</textPath></text><text font-size="22"><textPath href="#qt-b" startOffset="50%" textLength="222">DEZ SERVIÇOS</textPath></text></g>
${estrela(200, 108, 1.7)}${estrela(166, 118, 1)}${estrela(234, 118, 1)}${estrela(200, 234, 1.7)}${estrela(166, 224, 1)}${estrela(234, 224, 1)}
<g stroke="#1a1020" stroke-width="8" stroke-linejoin="round"><path d="M4 146h52v62H4l18-31zM396 146h-52v62h52l-18-31z" fill="#c98a1f"/><path d="M34 208v18l24-18zM366 208v18l-24-18z" fill="#7a4d10"/><path d="M34 132q166-14 332 0v76q-166-14-332 0z" fill="#f4be3f"/></g>
<path d="M46 143q154-12 308 0" fill="none" stroke="#fff0bf" stroke-width="5" stroke-linecap="round"/>
<text x="200" y="190" font-family="Gra" font-weight="800" font-size="64" text-anchor="middle" textLength="270" lengthAdjust="spacingAndGlyphs" fill="#fffaf0" stroke="#1a1020" stroke-width="13" stroke-linejoin="round" paint-order="stroke fill">QUITADO</text></svg></div>`;
