import { dot, e, eyes, flat, g, idPhoto, INK, p, prop, r, text } from '../shared.js';
import { goblin, human, ribs, skull } from './bases.js';

const bag = (c = '#cfa36c') => p('M32 22 L42 17 L50 21 L60 16 L70 21 L79 17 L88 23 L90 94 Q60 100 30 94Z', c) + flat('M88 24 L89 92 Q80 96 74 96 L76 20Z', '#a97e4c') + e(47, 52, 6, 7.5, INK) + e(72, 52, 6, 7.5, INK) + p('M42 70 Q60 86 78 68', 'none', 'stroke="#d8344a" stroke-width="5"');
export const cacadorRecompensas = {
  esqueleto_t: () => idPhoto('#2c6b73', '#4fa3a5', [
    p('M102 10 V124', 'none', 'stroke="#a5703f" stroke-width="6"'), p('M90 6 H114 L118 30 H86Z', '#e9e4f5'), p('M94 14 V30 M102 14 V30 M110 14 V30', 'none', 'stroke-width="2"'),
    ribs, p('M22 124 L30 96 L46 92 L50 124Z', '#ff8a2f'), p('M98 124 L90 96 L74 92 L70 124Z', '#ff8a2f'), p('M27 108 L48 106 M93 108 L72 106', 'none', 'stroke="#fff27a" stroke-width="5"'),
    skull(), p('M26 38 Q28 8 60 8 Q92 8 94 38Z', '#2f6fe0'), p('M24 38 Q60 26 100 40 Q104 46 96 46 Q60 34 26 44Z', '#1e4fae'), r(46, 16, 28, 12, '#fff', 2), text(60, 25.500, 9, 'LIMPA+', INK, '', 24),
  ].join('')),
  figurante: () => idPhoto('#6b4fa0', '#9b7fd0', [
    p('M46 88 H74 V124 H46Z', '#9a6237'), p('M60 4 Q84 2 88 20 Q112 24 106 48 Q118 66 100 80 Q84 98 60 92 Q36 98 20 80 Q2 66 14 48 Q8 24 32 20 Q36 2 60 4Z', '#4fae52'),
    flat('M88 22 Q110 26 104 48 Q116 66 98 79 Q88 90 76 90 Q98 60 84 14Z', '#36863d'), dot(24, 62, 5, '#e23b4e'), dot(94, 32, 5, '#e23b4e'), dot(40, 18, 5, '#e23b4e'),
    e(60, 52, 25, 27, '#eab690'), eyes(e(50, 48, 6, 6.500, '#fff') + e(70, 48, 6, 6.500, '#fff') + dot(52, 46, 2.8) + dot(72, 46, 2.8)), p('M43 38 L55 36 M65 36 L77 38'), p('M58 52 L56 59 H61'), p('M50 67 H70'),
    p('M8 96 L30 90 M112 96 L90 90', 'none', 'stroke="#9a6237" stroke-width="7"'), g('rotate(4 60 108)', r(40, 100, 40, 17, '#fff', 2) + text(60, 113, 11, 'ÁRVORE 3', INK, '', 34)),
  ].join('')),
  necromante: () => idPhoto('#1f3a34', '#3f8f6b', [
    p('M6 124 Q10 88 34 80 Q24 20 60 8 Q96 20 86 80 Q110 88 114 124Z', '#3b2a55'), flat('M86 80 Q108 88 112 124 L88 124 Q92 60 64 12 Q94 22 84 80Z', '#2a1d40'), p('M38 74 Q32 30 60 24 Q88 30 82 74Z', INK),
    p('M42 50 Q42 34 60 34 Q78 34 78 50 L76 72 Q70 86 60 86 Q50 86 44 72Z', '#c9d8cf'), eyes(dot(51, 55, 4, '#5dff9a') + dot(69, 55, 4, '#5dff9a')), r(43, 48, 15, 13, 'none', 4), r(62, 48, 15, 13, 'none', 4), p('M58 53 H62'), p('M52 74 H68'),
    p('M50 88 L60 98 L70 88', '#fff'), p('M57 96 H63 L66 122 H54Z', '#c2314f'), g('rotate(-7 90 104)', r(74, 86, 36, 36, '#ffcf5c', 2) + p('M74 86 V80 H90 L94 86', '#ffcf5c') + text(92, 110, 18, 'RH')),
    p('M14 66 Q8 56 14 46 M106 60 Q112 50 106 40', 'none', 'stroke="#5dff9a" stroke-width="4"'),
  ].join('')),
  mutirao: () => prop('#2c4b9c', '#3a60bd', [g('translate(-6 34) scale(.56)', bag('#d9b07c')), g('translate(58 34) scale(.56)', bag('#c1925a')), g('translate(22 6) scale(.64)', bag()), p('M10 118 Q14 90 30 88 Q46 90 48 118Z M72 118 Q76 90 92 88 Q108 90 112 118Z', '#e8b63a'), p('M36 122 Q40 72 60 70 Q82 72 86 122Z', '#e8b63a'), r(48, 88, 26, 14, '#fff', 2), text(61, 99, 10, 'TEMP', INK, '', 21)].join('')),
  seguro: () => prop('#1d6b41', '#2a8453', [
    p('M10 50 Q14 10 60 8 Q106 10 110 50 Q101 41 93 50 Q85 41 77 50 Q68 41 60 50 Q52 41 43 50 Q35 41 27 50 Q19 41 10 50Z', '#e23b4e'), p('M43 50 Q44 20 60 8 Q76 20 77 50 Q68 41 60 50 Q52 41 43 50Z', '#fff'), p('M60 8 V2 M60 48 V60', 'none', 'stroke-width="4.5"'),
    g('rotate(5 60 86)', r(32, 58, 56, 58, '#fdf6e3', 3) + r(48, 53, 24, 10, '#8d95a8', 3) + p('M47 86 Q46 70 60 70 Q74 70 73 86 L69 90 V96 H51 V90Z', '#fff') + dot(54, 83, 3.6) + dot(66, 83, 3.6) + p('M40 105 H80', 'none', 'stroke="#9a8f86"')),
  ].join('')),
  ogro: () => idPhoto('#8c4a2a', '#d98247', [
    p('M2 124 Q4 92 36 86 H84 Q116 92 118 124Z', '#3f6fb5'), p('M34 88 L42 124 M86 88 L78 124', 'none', 'stroke-width="8"'),
    p('M32 58 L16 54 Q18 70 32 72Z M88 58 L104 54 Q102 70 88 72Z', '#e0a35c'), p('M32 54 Q32 34 60 34 Q88 34 88 54 L92 76 Q86 98 60 98 Q34 98 28 76Z', '#eab36c'), flat('M86 54 L90 76 Q84 96 62 96 Q80 78 74 37 Q86 42 86 54Z', '#c48843'),
    eyes(e(48, 60, 6, 6, '#fff') + e(72, 60, 6, 6, '#fff') + dot(49, 59, 2.8) + dot(73, 59, 2.8)), p('M38 50 L54 53 M82 50 L66 53', 'none', 'stroke-width="5"'), e(60, 70, 9, 7, '#d8965a'), p('M42 84 Q60 78 78 84'), p('M46 84 L48 75 L54 82Z M74 84 L72 75 L66 82Z', '#fff7dc'), flat('M96 66 Q91 74 96 77 Q101 74 96 66Z', '#8fdcff'),
    p('M12 40 V12 Q12 6 18 6 H102 Q108 6 108 12 V40Z', '#c2314f'), p('M4 24 Q4 18 12 18 Q18 18 18 26 V34 H102 V26 Q102 18 108 18 Q116 18 116 24 V44 H4Z', '#e0476a'), p('M60 8 V34', 'none'), p('M22 44 V52 M98 44 V52', 'none', 'stroke-width="6"'),
  ].join('')),
  minotauro: () => idPhoto('#2d5b8a', '#55a0d8', [
    p('M-2 124 Q2 88 34 84 H86 Q118 88 122 124Z', '#a5653c'), p('M38 86 L36 124 H84 L82 86 Q60 100 38 86Z', '#ffd34d'), text(60, 118, 13, 'SEM DOR', INK, '', 38),
    p('M34 36 Q8 38 6 10 Q18 24 42 22Z M86 36 Q112 38 114 10 Q102 24 78 22Z', '#f6e8c6'), p('M32 46 L14 44 Q18 58 34 56Z M88 46 L106 44 Q102 58 86 56Z', '#a5653c'),
    p('M32 42 Q36 20 60 20 Q84 20 88 42 L82 66 L84 80 Q76 98 60 98 Q44 98 36 80 L38 66Z', '#b9744a'), flat('M86 42 L80 66 L82 80 Q74 96 62 96 Q76 70 74 24 Q84 30 86 42Z', '#8f5330'),
    p('M36 80 Q36 66 60 66 Q84 66 84 80 Q78 98 60 98 Q42 98 36 80Z', '#e9bd94'), dot(51, 78, 3.4), dot(69, 78, 3.4), p('M52 88 Q60 92 68 88'), p('M54 82 Q60 96 66 82', 'none', 'stroke="#ffd34d" stroke-width="3.6"'),
    eyes(e(46, 52, 6.500, 6, '#fff') + e(74, 52, 6.500, 6, '#fff') + dot(48, 53, 2.8) + dot(72, 53, 2.8)), p('M36 42 L54 48 M84 42 L66 48', 'none', 'stroke-width="5"'), p('M31 37 Q60 22 89 37 L87 28 Q60 12 34 28Z', '#e23b4e'),
  ].join('')),
  escudeiro: () => idPhoto('#4a7a3a', '#83bd5c', [
    r(14, 22, 92, 84, '#a5653c', 14), p('M14 50 H106', 'none'), r(8, 10, 104, 18, '#59a0d8', 9), p('M30 10 V28 M90 10 V28', 'none'), p('M100 40 L114 18 L110 14 L95 38', '#c8d0dd'),
    p('M26 124 Q28 98 44 94 H76 Q92 98 94 124Z', '#e8d9b0'), p('M36 96 V124 M84 96 V124', 'none', 'stroke="#6b3f27" stroke-width="7"'),
    human({ mood: 'medo', mouth: 'M52 82 Q60 78 68 82' }), p('M26 50 Q26 16 60 16 Q94 16 94 50 Q60 42 26 50Z', '#a9b3c4'), flat('M92 48 Q92 20 68 18 Q80 30 78 44Z', '#7f8a9f'), p('M60 16 V44', 'none'),
    g('rotate(12 98 92)', r(82, 82, 32, 18, '#ffe46b', 2) + text(98, 95, 11, 'R$ 9,90', INK, '', 26)),
  ].join('')),
  exclusividade: () => prop('#6b3fa8', '#8352c4', g('rotate(6 60 60)', [r(24, 10, 72, 94, '#fdf6e3', 3), text(60, 28, 11, 'EXCLUSIVO', INK, '', 54), p('M34 38 H86 M34 48 H80 M34 58 H86', 'none', 'stroke="#9a8f86" stroke-width="3"'), p('M36 78 Q42 68 46 78 T58 76', 'none', 'stroke="#2f5fc0" stroke-width="3"'), p('M72 86 L66 108 L76 102 L84 110 L86 86Z', '#c2314f'), dot(78, 80, 15, INK), dot(78, 80, 12, '#e23b4e'), p('M72 80 L77 85 L85 75', 'none', 'stroke="#fff" stroke-width="4"')].join('')) + g('rotate(-38 24 90)', r(18, 58, 12, 48, '#2b3d7a', 3) + p('M18 106 L24 118 L30 106Z', '#ffd34d'))),
  pico: () => prop('#2c4b9c', '#3a60bd', [p('M28 100 L18 114 M92 100 L102 114', 'none', 'stroke-width="8"'), e(32, 24, 17, 13, '#ffd34d', 'transform="rotate(-35 32 24)"'), e(88, 24, 17, 13, '#ffd34d', 'transform="rotate(35 88 24)"'), e(60, 66, 44, 44, '#e23b4e'), e(60, 66, 34, 34, '#fff8e6'), p('M60 38 V43 M60 89 V94 M32 66 H37 M83 66 H88'), p('M44 54 L56 60 M76 54 L64 60', 'none', 'stroke-width="5"'), dot(51, 65, 4), dot(69, 65, 4), p('M46 82 Q60 70 74 82 Q60 86 46 82Z', '#4b1c22'), p('M4 50 L12 54 M2 70 H11 M116 50 L108 54 M118 70 H109', 'none', 'stroke="#fff" stroke-width="4"')].join('')),
  patinete: () => idPhoto('#c2452f', '#ff8a5c', [
    p('M0 40 H16 M2 86 H20 M0 104 H14', 'none', 'stroke="#fff" stroke-width="4"'), p('M22 124 Q24 98 44 92 H76 Q96 98 98 124Z', '#59c9b0'), goblin({ mouth: 'M42 74 Q60 78 80 72 Q76 90 60 90 Q46 90 42 74Z' }),
    p('M27 46 Q26 12 60 12 Q94 12 93 46 Q60 34 27 46Z', '#ffd34d'), p('M48 14 Q44 26 45 38 M72 14 Q76 26 75 38', 'none'), r(33, 45, 25, 20, '#8fdcff', 8), r(62, 45, 25, 20, '#8fdcff', 8), dot(47, 56, 4), dot(73, 56, 4), p('M58 54 H62 M33 53 L28 50 M87 53 L92 50'),
    p('M10 108 H110', 'none', 'stroke-width="12"'), p('M14 108 H106', 'none', 'stroke="#c8d0dd" stroke-width="5"'), r(4, 101, 18, 14, INK, 5), r(98, 101, 18, 14, INK, 5), p('M60 108 V124', 'none', 'stroke-width="9"'),
  ].join('')),
  ninja: () => idPhoto('#2a2f55', '#5865a8', [
    p('M94 30 L116 14 L112 34 L120 44 L94 42Z', '#e23b4e'), p('M12 124 Q14 96 42 90 H78 Q106 96 108 124Z', '#312a4a'), p('M30 94 L84 124', 'none', 'stroke="#ff7a2f" stroke-width="10"'),
    p('M30 54 Q28 18 60 18 Q92 18 90 54 Q92 92 60 94 Q28 92 30 54Z', '#3d3560'), flat('M88 54 Q90 90 62 92 Q80 70 74 22 Q90 30 88 54Z', '#2a2445'), p('M33 47 Q60 40 87 47 L86 64 Q60 70 34 64Z', '#eab690'),
    eyes(e(47, 56, 7, 5.500, '#fff') + e(73, 56, 7, 5.500, '#fff') + dot(49, 56, 3) + dot(71, 56, 3)), p('M36 47 L55 53 M84 47 L65 53', 'none', 'stroke-width="4.5"'), p('M30 40 Q60 28 90 40 L90 32 Q60 20 31 32Z', '#e23b4e'), r(48, 26, 24, 12, '#c8d0dd', 3), text(60, 35.500, 9, '4,9 ★', INK, '', 20),
    g('rotate(10 98 92)', r(84, 70, 27, 44, INK, 5) + flat('M88 75 H107 V108 H88Z', '#59f0d0') + p('M97 82 Q90 84 93 91 L97 98 L102 91 Q104 84 97 82Z', '#e23b4e', 'stroke-width="2"')),
  ].join('')),
  cauboi: () => idPhoto('#2f8a8f', '#6fd0c8', [
    p('M14 124 Q18 96 42 90 H78 Q102 96 106 124Z', '#a5653c'), human({ skin: '#e2a878', dark: '#bd8055', mood: 'medo', mouth: 'M54 82 Q60 76 66 82' }), p('M36 74 L60 90 L84 74 L82 90 L60 114 L38 90Z', '#e23b4e'), dot(50, 90, 2, '#fff'), dot(68, 90, 2, '#fff'), dot(60, 101, 2, '#fff'),
    p('M32 40 Q34 10 48 10 Q60 18 72 10 Q86 10 88 40Z', '#c98a4b'), p('M2 34 Q20 48 60 44 Q100 48 118 34 Q112 54 60 52 Q8 54 2 34Z', '#dba263'), p('M33 38 Q60 46 87 38', 'none', 'stroke="#6b3f27" stroke-width="5"'),
    g('rotate(-8 92 102)', p('M70 84 L84 88 L98 84 L114 88 V120 L98 116 L84 120 L70 116Z', '#fdf3d8') + p('M84 88 V120 M98 84 V116', 'none', 'stroke-width="1.8"') + p('M75 108 Q86 92 94 104 T109 98', 'none', 'stroke="#e23b4e" stroke-width="3" stroke-dasharray="4 5"')), text(18, 76, 34, '?', '#fff', `style="paint-order:stroke;stroke:${INK};stroke-width:6px"`),
  ].join('')),
  cafe: () => prop('#2c4b9c', '#3a60bd', [[14, 40, 1], [58, 54, 0.98]].map(([x, y, k]) => g(`translate(${x} ${y}) scale(${k})`, p('M42 18 Q58 16 56 30 Q54 42 40 40', 'none', 'stroke-width="9"') + p('M2 8 L8 54 Q24 60 38 54 L44 8Z', '#fff8e6') + e(23, 8, 21, 6.500, '#6b3a1f') + p('M7 26 H40 L38 42 H9Z', '#ff4f8b'))).join('') + p('M34 34 L26 20 H36 L30 4', 'none', 'stroke="#ffd34d" stroke-width="5"') + p('M84 48 L76 34 H86 L80 16', 'none', 'stroke="#ffd34d" stroke-width="5"')),
  bandeirada: () => prop('#1d6b41', '#2a8453', [p('M22 8 V118', 'none', 'stroke-width="10"'), p('M22 10 V116', 'none', 'stroke="#c98a4b" stroke-width="4"'), p('M26 14 Q50 4 70 16 T112 14 V62 Q92 74 70 62 T26 62Z', '#fff'), [0, 1, 2, 3].map(i => [0, 1, 2].map(j => (i + j) % 2 ? '' : flat(`M${28 + i * 21} ${15 + j * 16 + (i % 2) * 1} h20 v15 h-20Z`, INK)).join('')).join(''), r(48, 78, 60, 34, '#ffcb45', 5), r(54, 84, 48, 15, INK, 2), text(78, 96, 13, 'R$ 88,8', '#ff6b3d', '', 42), text(78, 109, 9, 'TÁXI', INK, '', 20)].join('')),
};
