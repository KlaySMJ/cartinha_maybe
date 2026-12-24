// Objetos do balcão da guilda.
import { dot, e, flat, g, INK, p, r, text } from './shared.js';
const obj = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
const candle = (x, y, h) => r(x - 11, y - h, 22, h, '#f6e7c1', 4) + flat(`M${x + 3} ${y - h + 3}h6v${h - 6}h-6z`, '#d9bf8a') + p(`M${x - 11} ${y - h + 6}q3 16 7 4q4 20 8 2`, '#fff6dc') + p(`M${x} ${y - h}v-6`) + `<g class="flame"><path d="M${x} ${y - h - 34}q14 16 8 25q-8 8-16 0q-6-9 8-25z" fill="#ff9a2e"/><path d="M${x} ${y - h - 20}q6 8 3 13q-3 3-6 0q-3-5 3-13z" fill="#fff2a8" stroke="none"/></g>`;

export const candles = () => obj(170, 170, e(85, 146, 74, 16, '#a5732c') + e(85, 141, 66, 11, '#d9a441') + candle(50, 142, 52) + candle(118, 144, 38) + candle(84, 148, 78));
export const router = () => obj(220, 170, [
  p('M160 126 Q186 128 194 142 T236 156 H900', 'none', `stroke="${INK}" stroke-width="10"`), p('M160 126 Q186 128 194 142 T236 156 H900', 'none', 'stroke="#59f0d0" stroke-width="4"'),
  p('M44 86 L30 18', 'none', 'stroke-width="10"'), p('M146 86 L160 18', 'none', 'stroke-width="10"'), dot(30, 17, 7, '#ff4f8b'), dot(160, 17, 7, '#ff4f8b'),
  r(18, 84, 154, 52, '#e9e4f5', 12), flat('M22 120h146v6q-4 7-10 7h-126q-8 0-10-7z', '#b9b0d3'), p('M30 136v8M160 136v8', 'none', 'stroke-width="7"'),
  [0, 1, 2, 3].map(i => `<circle class="led" style="animation-delay:-${i * 0.37}s" cx="${100 + i * 16}" cy="104" r="4.5" fill="#44f08a" stroke-width="2"/>`).join(''),
  p('M40 106q12-12 24 0M46 112q6-6 12 0', 'none', 'stroke="#6d4fc0"'), dot(52, 117, 2.5, '#6d4fc0'),
].join(''));
export const mug = () => obj(190, 150, [
  p('M92 60 Q132 52 130 84 Q128 108 92 106', 'none', 'stroke-width="16"'), p('M92 60 Q132 52 130 84 Q128 108 92 106', 'none', 'stroke="#b9793f" stroke-width="9"'),
  p('M24 46 L32 132 Q62 142 92 132 L100 46Z', '#c98a4b'), p('M44 50 L49 134 M80 50 L75 134'), p('M26 62 Q62 72 98 62 L97 74 Q62 84 27 74Z', '#8d95a8'), p('M30 112 Q62 122 94 112 L93 123 Q62 133 31 123Z', '#8d95a8'),
  e(62, 46, 38, 11, '#f0e0c0'), e(62, 47, 30, 7, '#3c2113'),
  `<g class="steam" fill="none" stroke="#fff" stroke-opacity=".6"><path d="M50 32q-8-10 0-18"/><path d="M70 30q8-10 0-20"/></g>`,
  r(128, 116, 48, 18, '#7a2036', 3), r(134, 102, 36, 14, '#a8623a', 3), p('M146 102 Q142 84 152 78 Q162 84 158 102Z', '#c98a4b'),
].join(''));
