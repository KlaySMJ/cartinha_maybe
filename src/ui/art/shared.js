// Peças comuns dos desenhos. Todos usam uma tela de 120x120 e o mesmo contorno.
export const INK = '#241a2e';
const NS = 'stroke="none"';
export const p = (d, fill = 'none', o = '') => `<path d="${d}" fill="${fill}" ${o}/>`;
export const flat = (d, fill) => p(d, fill, NS);
export const e = (cx, cy, rx, ry, fill, o = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${o}/>`;
export const dot = (cx, cy, r, fill = INK) => e(cx, cy, r, r, fill, NS);
export const r = (x, y, w, h, fill, rx = 2, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${o}/>`;
export const text = (x, y, size, t, fill = INK, o = '', w = 0) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-weight="900" font-family="Barlow Semi Condensed, Arial Narrow, sans-serif" fill="${fill}" ${/stroke=/.test(o) ? '' : NS} ${o} ${w ? `textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}>${t}</text>`;
export const eyes = body => `<g class="eyes">${body}</g>`;
export const g = (transform, body) => `<g transform="${transform}">${body}</g>`;

const layer = (cls, body) => `<svg class="portrait ${cls}" viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
// Fundo e personagem em camadas separadas, para o personagem poder sair da moldura em campo.
const wrap = (back, body) => layer('back', back) + layer('front', `<g class="fig" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body}</g>`);
// Foto 3x4 de contratado: fundo liso com luz atrás da cabeça.
export const idPhoto = (bg, glow, body) => wrap(`<rect width="120" height="120" fill="${bg}"/><circle cx="60" cy="54" r="48" fill="${glow}"/>`, body);
// Foto de fichado: réguas de altura ao fundo.
export const mugshot = (bg, line, body) => wrap(`<rect width="120" height="120" fill="${bg}"/>${[18, 36, 54, 72, 90, 108].map((y, i) => `<path d="M0 ${y}H120" stroke="${line}" stroke-width="${i % 2 ? 1.5 : 3}"/>`).join('')}`, body);
// Objeto sobre raios, para magias e equipamentos.
export const prop = (bg, ray, body) => wrap(`<rect width="120" height="120" fill="${bg}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M60 60L${60 + 110 * Math.cos(i * 0.698)} ${60 + 110 * Math.sin(i * 0.698)}L${60 + 110 * Math.cos(i * 0.698 + 0.35)} ${60 + 110 * Math.sin(i * 0.698 + 0.35)}Z" fill="${ray}"/>`).join('')}`, body);
