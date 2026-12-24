import { dot, e, eyes, flat, g, idPhoto, INK, p, prop, r, text } from '../shared.js';
import { human } from './bases.js';
export const neutras = {
  aposentado: () => idPhoto('#6b5a7a', '#a594b5', [
    p('M10 124 Q14 96 42 90 H78 Q106 96 110 124Z', '#7a9a5c'), p('M60 96 V124', 'none', 'stroke-dasharray="1 9" stroke-width="5"'),
    p('M28 40 Q4 34 6 6 Q18 20 34 22Z M92 40 Q116 34 114 6 Q102 20 86 22Z', '#fff8e6'), human({ skin: '#eabf9c', dark: '#cf9c78', look: false, mouth: '' }), eyes(dot(47, 59, 3) + dot(73, 59, 3)), e(47, 59, 10, 9, 'none'), e(73, 59, 10, 9, 'none'), p('M57 58 H63'),
    p('M37 48 Q46 40 55 47 M65 47 Q74 40 83 48', 'none', 'stroke="#fff" stroke-width="6"'), p('M34 68 Q46 76 60 70 Q74 76 86 68 Q92 108 60 118 Q28 108 34 68Z', '#fff'), flat('M85 72 Q90 106 62 116 Q78 100 74 73Z', '#d5d3e0'), p('M52 80 Q60 84 68 80'), e(60, 69, 7, 5.500, '#e79a86'),
    p('M30 42 Q30 12 60 12 Q90 12 90 42 Q60 34 30 42Z', '#d9a441'), flat('M88 40 Q88 16 68 14 Q78 26 77 37Z', '#ab7a26'), p('M60 12 V37', 'none'),
  ].join('')),
  mochileira: () => idPhoto('#a8542f', '#f0a05c', [
    r(12, 34, 96, 72, '#3f9a7a', 16), r(6, 16, 108, 20, '#ffcb45', 10), p('M24 16 V36 M96 16 V36 M20 60 H100', 'none'), p('M22 124 Q24 98 44 92 H76 Q96 98 98 124Z', '#f7f3ea'), p('M38 94 V124 M82 94 V124', 'none', 'stroke="#2a6b54" stroke-width="8"'),
    p('M32 40 Q22 70 32 92 Q42 90 42 60Z M88 40 Q98 70 88 92 Q78 90 78 60Z', '#5b2a1d'), human({ skin: '#a86a45', dark: '#85492b', mouth: 'M48 78 Q60 82 72 78 Q68 90 60 90 Q52 90 48 78Z' }), p('M34 46 Q34 20 60 20 Q86 20 86 46 Q60 34 34 46Z', '#e0476a'), dot(48, 32, 2.4, '#fff'), dot(62, 27, 2.4, '#fff'), dot(75, 34, 2.4, '#fff'),
    e(98, 96, 15, 15, '#d9a441'), e(98, 96, 10, 10, '#fff8e6'), p('M98 88 L101 96 L98 104 L95 96Z', '#e23b4e', 'stroke-width="2"'),
  ].join('')),
  pocao: () => prop('#2c4b9c', '#3a60bd', [r(48, 4, 24, 14, '#c98a4b', 3), p('M50 18 H70 V42 Q102 54 100 86 Q98 114 60 114 Q22 114 20 86 Q18 54 50 42Z', '#d9f5ff'), flat('M24 74 Q42 66 60 74 T97 72 Q104 110 60 111 Q18 110 24 74Z', '#ff5c7a'), dot(40, 86, 4, '#ffb3c1'), dot(80, 100, 5, '#ffb3c1'), r(32, 78, 56, 22, '#fff', 2), text(60, 94, 13, 'GENÉRICA', INK, '', 48), p('M34 62 Q38 54 46 52', 'none', 'stroke="#fff" stroke-width="5"')].join('')),
  quebragalho: () => idPhoto('#6f8a4a', '#a5c078', [
    p('M44 124 L42 70 L18 46 L10 50 M42 70 L28 40', 'none', 'stroke-width="18"'), p('M44 124 L42 70 L18 46 M42 72 L29 43', 'none', 'stroke="#9a6237" stroke-width="10"'), p('M76 84 L104 58 L112 62 M96 65 L98 46', 'none', 'stroke-width="15"'), p('M76 84 L104 58 L110 61 M96 65 L98 49', 'none', 'stroke="#9a6237" stroke-width="8"'),
    p('M36 124 Q42 90 36 50 L46 24 L56 34 L66 10 L74 34 L86 28 L82 54 Q78 92 86 124Z', '#b9793f'), flat('M80 54 Q76 92 84 124 H66 Q72 80 64 20 L73 38 L84 33Z', '#8f5a2b'), p('M40 88 L82 82 L83 96 L41 102Z', '#c8d0dd'), p('M50 87 L52 100 M66 84 L68 98', 'none', 'stroke="#8d95a8" stroke-width="2"'),
    eyes(e(50, 56, 7, 8, '#fff') + e(70, 56, 7, 8, '#fff') + dot(51, 57, 3) + dot(69, 57, 3)), p('M50 72 Q60 80 71 71'), p('M66 10 Q76 -2 90 6 Q84 18 68 14Z', '#5fbf4f'), p('M20 44 Q6 40 6 28 Q20 28 24 42Z', '#5fbf4f'),
  ].join('')),
};
