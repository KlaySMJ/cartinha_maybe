import { dot, e, eyes, flat, g, idPhoto, INK, p, prop, r, text } from '../shared.js';
import { human } from './bases.js';
export const neutras = {
  formulario: () => prop('#5f6b7a', '#77859a', [
    g('rotate(9 60 62)', r(30, 14, 62, 90, '#d9cfb8', 3)), g('rotate(-5 60 62)', r(28, 14, 64, 92, '#fdf6e3', 3) + r(28, 14, 64, 15, '#4a7fc0', 3) + p('M36 21.500 H66', 'none', 'stroke="#fff" stroke-width="4"')
      + [38, 50, 62].map(y => r(35, y, 8, 8, '#fff', 1) + p(`M49 ${y + 4} H84`, 'none', 'stroke="#9a8f86" stroke-width="3"')).join('') + p('M36 42 L39 45 L45 36', 'none', 'stroke="#d8243c" stroke-width="3.5"') + p('M36 94 H62', 'none', 'stroke="#9a8f86" stroke-width="2.5"')),
    g('rotate(-14 78 88)', e(78, 86, 19, 13, 'none', 'stroke="#d8243c" stroke-width="3.5"') + text(78, 90, 10, '3 VIAS', '#d8243c', '', 28)),
  ].join('')),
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
  bardo: () => idPhoto('#3a6a5a', '#5f9a80', [
    p('M12 124 Q16 98 44 92 H76 Q104 98 108 124Z', '#8a4fb0'), p('M40 92 L60 108 L80 92 L74 88 H46Z', '#ffd34d'), p('M32 44 Q22 70 32 88 Q42 86 40 58Z M88 44 Q98 70 88 88 Q78 86 80 58Z', '#d8842e'),
    human({ skin: '#f0c09a', dark: '#d09a70', look: false, mouth: 'M46 76 Q60 72 74 76 Q72 92 60 92 Q48 92 46 76Z' }), flat('M52 87 Q60 81 68 87 Q60 92 52 87Z', '#ff7a8a'), eyes(p('M41 58 Q48 50 55 58 M65 58 Q72 50 79 58', 'none', 'stroke-width="4"')),
    p('M26 40 Q30 14 62 14 Q92 16 94 40 Q60 28 26 40Z', '#8a4fb0'), p('M28 40 Q60 28 92 40 L92 33 Q60 21 28 33Z', '#ffd34d', 'stroke-width="3"'), p('M86 26 Q112 20 114 0 Q92 2 84 22Z', '#ff5f7a'), p('M88 22 Q100 14 108 6', 'none', 'stroke-width="2.4"'),
    g('translate(66 108) rotate(-24)', r(16, -5, 46, 10, '#8a5a34', 2) + r(58, -9, 13, 18, '#5b3a24', 3) + p('M20 0 Q20 -18 -2 -20 Q-32 -20 -34 0 Q-32 20 -2 20 Q20 18 20 0Z', '#d99a52') + dot(-2, 0, 7) + p('M-26 -3 H60 M-26 3 H60', 'none', 'stroke="#fff3d8" stroke-width="1.8"')),
    p('M14 44 V22 L26 18 V38', 'none', 'stroke="#fff" stroke-width="4"'), e(10, 45, 5, 4, '#fff', 'stroke="none"'), e(22, 39, 5, 4, '#fff', 'stroke="none"'),
  ].join('')),
  isekai: () => idPhoto('#2f4f9c', '#6f9ae8', [
    r(2, 10, 116, 78, '#f3f0e6', 10), r(10, 18, 100, 36, '#8fd6ff', 6), flat('M16 50 L40 20 H54 L30 50Z', '#c8ecff'), flat('M86 20 H96 L74 50 H64Z', '#c8ecff'), r(2, 62, 116, 26, '#e23b4e', 6), e(16, 75, 8, 8, '#ffe46b'), e(104, 75, 8, 8, '#ffe46b'),
    p('M14 124 Q18 102 44 98 H76 Q102 102 106 124Z', '#2c2f52'), p('M46 98 L60 114 L74 98', '#fffaf0'), p('M57 106 H63 L67 124 H53Z', '#e23b4e', 'stroke-width="2.8"'),
    g('translate(0 8)', human({ skin: '#f3c49e', dark: '#d59f76', look: false, mouth: 'M46 78 Q60 84 74 78 Q71 92 60 92 Q49 92 46 78Z' }) + eyes(e(47, 61, 8, 9, '#fff') + e(73, 61, 8, 9, '#fff') + p('M47 54 L49 59 L54 61 L49 63 L47 68 L45 63 L40 61 L45 59Z M73 54 L75 59 L80 61 L75 63 L73 68 L71 63 L66 61 L71 59Z', '#ffb340', 'stroke-width="1.8"'))
      + p('M32 54 L26 40 L36 40 L30 22 L44 28 L46 10 L58 22 L70 8 L74 24 L90 18 L86 36 L96 38 L88 54 L82 42 L72 48 L66 38 L54 48 L48 38 L38 46Z', '#2c2440')),
    g('translate(80 36) rotate(16)', r(-12, -5, 24, 10, '#f5d0a8', 5, 'stroke-width="2.8"') + r(-4, -4, 8, 8, '#fffaf0', 1, 'stroke-width="1.6"')),
    g('translate(102 104) rotate(20)', p('M-4 10 V-34 L0 -42 L4 -34 V10Z', '#e6ecf7', 'stroke-width="2.8"') + p('M-12 10 H12', 'none', 'stroke-width="7"') + p('M-10 10 H10', 'none', 'stroke="#ffd34d" stroke-width="3"') + p('M0 12 V22', 'none', 'stroke-width="6"')),
  ].join('')),
  gemeo: () => prop('#5a2f7a', '#7440a0', [
    // o original, claro, e o gêmeo, em cores trocadas e de cavanhaque
    g('translate(-22 -2) scale(.84)', p('M18 160 Q20 102 44 94 H76 Q98 102 100 160Z', '#4fb286') + human({ skin: '#f3c49e', dark: '#d59f76' }) + p('M32 48 Q30 18 60 16 Q92 18 88 48 Q78 32 60 34 Q42 32 32 48Z', '#c9803c')),
    g('translate(34 14) scale(.9)', p('M18 134 Q20 102 44 94 H76 Q100 102 102 134Z', '#2c2440') + p('M34 100 L26 74 L48 92 M86 100 L94 74 L72 92', '#c2314f') + human({ skin: '#e8b48c', dark: '#c28e66', mood: 'bravo', mouth: '' })
      + p('M32 48 Q30 18 60 16 Q92 18 88 48 Q78 34 60 40 Q42 34 32 48Z', '#2c2440') + p('M44 76 Q52 70 60 74 Q68 70 76 76 Q68 80 60 78 Q52 80 44 76Z', '#2c2440', 'stroke-width="2.4"') + p('M52 84 H68 L64 104 L60 110 L56 104Z', '#2c2440') + p('M52 81 Q62 86 72 79', 'none', 'stroke-width="3"')),
  ].join('')),
  estatua_viva: () => idPhoto('#4a7ab0', '#7fb0e0', [
    r(20, 104, 80, 24, '#8d98b0', 3), text(60, 119, 11, 'NÃO TOQUE', INK, '', 58), p('M34 106 Q34 84 46 78 H74 Q86 84 86 106Z', '#c4ccdc'), flat('M84 104 Q84 86 73 80 Q78 92 72 104Z', '#98a3ba'),
    p('M80 84 Q98 74 96 54 L92 34', 'none', 'stroke-width="17"'), p('M80 84 Q98 74 96 54 L92 34', 'none', 'stroke="#c4ccdc" stroke-width="10"'), g('translate(91 26) rotate(-8)', p('M-5 8 L-9 -8 H9 L5 8Z', '#98a3ba', 'stroke-width="3"') + p('M-7 -8 Q-10 -20 0 -28 Q10 -20 7 -8Z', '#ffb347', 'stroke-width="3"')),
    g('translate(3 -4) scale(.92)', human({ skin: '#dbe1ed', dark: '#aab4c8', look: false, mouth: 'M50 80 H70' })), eyes(e(47, 50, 7, 7.5, '#fff') + e(70, 50, 7, 7.5, '#fff') + dot(52, 51, 3.4) + dot(75, 51, 3.4)),
    p('M32 40 Q24 26 36 20 Q38 6 52 12 Q62 2 72 12 Q86 8 86 22 Q94 30 84 42 Q74 28 58 32 Q42 28 32 40Z', '#aab4c8'), p('M42 24 Q48 18 54 24 M62 22 Q70 16 76 24', 'none', 'stroke-width="2.8"'),
    p('M77 38 Q82 46 77 48 Q72 46 77 38Z', '#8fdcff', 'stroke-width="2.2"'), g('translate(20 86)', p('M-16 4 H16 L12 22 H-12Z', '#5b3a24') + e(0, 4, 16, 5, '#3a2416') + dot(-5, 3, 3.4, '#ffd34d') + dot(5, 4, 3.4, '#ffd34d')), e(22, 60, 7, 8, '#ffd34d', 'stroke-width="2.8"'), p('M22 56 V64', 'none', 'stroke-width="2.4"'), p('M14 44 V36 M30 44 V36 M22 42 V32', 'none', 'stroke="#fff" stroke-width="3.4"'),
  ].join('')),
  taverneira: () => idPhoto('#a8622f', '#e39a4a', [
    p('M12 124 Q14 98 42 92 H78 Q106 98 108 124Z', '#fffaf0'), p('M38 94 L42 124 H78 L82 94 Q60 108 38 94Z', '#3f8f6a'), p('M46 108 H74', 'none', 'stroke="#ffe46b" stroke-width="3"'),
    e(60, 14, 17, 13, '#a8402a'), p('M32 58 Q26 24 60 20 Q94 24 88 58Z', '#a8402a'), human({ skin: '#f0b48c', dark: '#d08e64', mood: 'bravo', mouth: 'M46 76 Q60 70 74 76 Q74 90 60 90 Q46 90 46 76Z' }), flat('M49 78 Q60 74 71 78 L70 82 H50Z', '#fff'), e(42, 71, 5, 3.6, '#f08a78', 'stroke="none"'), e(78, 71, 5, 3.6, '#f08a78', 'stroke="none"'),
    p('M33 50 Q34 26 60 26 Q86 26 87 50 Q76 36 60 38 Q44 36 33 50Z', '#c9542f'), p('M34 40 Q60 24 86 40 L88 32 Q60 14 32 32Z', '#e23b4e', 'stroke-width="3"'), dot(46, 28, 2, '#fff'), dot(60, 25, 2, '#fff'), dot(74, 28, 2, '#fff'),
    p('M97 126 L104 50', 'none', 'stroke-width="12"'), p('M97 126 L104 50', 'none', 'stroke="#c98a4b" stroke-width="5.4"'),
    g('translate(104 46) rotate(6) scale(.92)', p('M-9 8 H9 L17 -26 Q0 -34 -17 -26Z', '#ffd34d') + p('M-9 -26 L-5 2 M0 -28 V2 M9 -26 L5 2', 'none', 'stroke-width="2.4"') + r(-10, 2, 20, 8, '#e23b4e', 2, 'stroke-width="3"')), e(99, 94, 10, 9, '#f0b48c'),
    p('M8 40 L20 46 M4 58 H17 M8 76 L20 70', 'none', 'stroke="#fff" stroke-width="4.4"'),
  ].join('')),
  capa: () => prop('#2f7f72', '#419a8a', [
    p('M40 24 Q20 54 8 88 Q2 104 12 106 Q24 96 34 106 Q46 116 56 104 Q70 92 82 104 Q96 114 116 92 Q100 82 96 62 Q92 36 78 24Z', '#d8334a'), flat('M76 26 Q90 38 94 62 Q98 82 112 92 Q98 106 86 102 Q80 60 66 28Z', '#a8203a'), p('M46 38 Q34 68 30 98 M60 38 Q58 70 58 96', 'none', 'stroke="#8c1830" stroke-width="3.4"'),
    p('M34 28 Q34 8 60 8 Q86 8 86 28 Q76 38 60 36 Q44 38 34 28Z', '#e8485e'), p('M42 24 Q60 34 78 24', 'none'), e(60, 31, 8, 8, '#ffd34d'), p('M60 26 L62 30 L66 31 L62 33 L60 37 L58 33 L54 31 L58 30Z', '#fffaf0', 'stroke-width="1.4"'),
    p('M2 40 H22 M-2 54 H14 M100 24 H118 M106 40 H122', 'none', 'stroke="#fff" stroke-width="5"'),
  ].join('')),
  fogueira: () => prop('#2a2450', '#3a3268', [
    dot(16, 18, 2.4, '#fff'), dot(100, 14, 2.8, '#fff'), dot(106, 52, 2, '#fff'), dot(12, 58, 2, '#fff'), e(60, 104, 52, 11, '#5a4a7a'),
    p('M60 8 Q66 28 82 40 Q98 56 92 76 Q86 98 60 98 Q34 98 28 76 Q24 56 40 46 Q42 56 48 56 Q46 30 60 8Z', '#ff7a2f'), flat('M61 38 Q66 54 76 62 Q82 74 76 84 Q70 94 60 94 Q46 94 42 80 Q42 68 50 62 Q54 68 56 66 Q54 50 61 38Z', '#ffd34d'), flat('M60 66 Q70 76 68 86 Q64 93 59 93 Q50 90 52 80Z', '#fffbe0'),
    p('M22 88 L98 108 M98 88 L22 108', 'none', 'stroke-width="17"'), p('M22 88 L98 108', 'none', 'stroke="#8a5a34" stroke-width="10"'), p('M98 88 L22 108', 'none', 'stroke="#a8713f" stroke-width="10"'),
    g('translate(63 62) rotate(10)', p('M-3.500 40 V-46 L0 -54 L3.500 -46 V40Z', '#cfd6e6', 'stroke-width="2.8" transform="rotate(180 0 -4)"') + p('M-13 -26 H13', 'none', 'stroke-width="8"') + p('M-11 -26 H11', 'none', 'stroke="#e0a63a" stroke-width="3.6"') + p('M0 -28 V-46', 'none', 'stroke-width="7"') + dot(0, -48, 5)),
    p('M100 74 Q92 64 100 62 Q104 62 104 67 Q104 62 109 62 Q116 64 104 78Z', '#ff5f7a', 'stroke-width="2.4"'),
  ].join('')),
  quebragalho: () => idPhoto('#6f8a4a', '#a5c078', [
    p('M44 124 L42 70 L18 46 L10 50 M42 70 L28 40', 'none', 'stroke-width="18"'), p('M44 124 L42 70 L18 46 M42 72 L29 43', 'none', 'stroke="#9a6237" stroke-width="10"'), p('M76 84 L104 58 L112 62 M96 65 L98 46', 'none', 'stroke-width="15"'), p('M76 84 L104 58 L110 61 M96 65 L98 49', 'none', 'stroke="#9a6237" stroke-width="8"'),
    p('M36 124 Q42 90 36 50 L46 24 L56 34 L66 10 L74 34 L86 28 L82 54 Q78 92 86 124Z', '#b9793f'), flat('M80 54 Q76 92 84 124 H66 Q72 80 64 20 L73 38 L84 33Z', '#8f5a2b'), p('M40 88 L82 82 L83 96 L41 102Z', '#c8d0dd'), p('M50 87 L52 100 M66 84 L68 98', 'none', 'stroke="#8d95a8" stroke-width="2"'),
    eyes(e(50, 56, 7, 8, '#fff') + e(70, 56, 7, 8, '#fff') + dot(51, 57, 3) + dot(69, 57, 3)), p('M50 72 Q60 80 71 71'), p('M66 10 Q76 -2 90 6 Q84 18 68 14Z', '#5fbf4f'), p('M20 44 Q6 40 6 28 Q20 28 24 42Z', '#5fbf4f'),
  ].join('')),
};
