// Cabeças-base. Cada personagem muda cores e acrescenta seus acessórios.
import { dot, e, eyes, flat, INK, p } from '../shared.js';

const brows = { bravo: ['M34 44 L53 51 M86 44 L67 51', 5], medo: ['M35 47 L50 41 M85 47 L70 41', 4.5], calmo: ['', 1] };
const brow = (mood, dy = 0) => `<g transform="translate(0 ${dy})">${p(brows[mood][0], 'none', `stroke-width="${brows[mood][1]}"`)}</g>`;

export const wolf = ({ fur, dark, muzzle, iris = '#ffd34d', mood = 'bravo', fangs = true }) => [
  p('M30 52 L20 8 L54 30Z', fur), flat('M31 42 L26 20 L44 32Z', '#e79a9a'), p('M90 52 L100 8 L66 30Z', fur), flat('M89 42 L94 20 L76 32Z', '#e79a9a'),
  p('M26 48 Q34 24 60 26 Q86 24 94 48 L106 66 L92 68 L90 82 L75 83 Q60 100 45 83 L30 82 L28 68 L14 66Z', fur),
  flat('M92 48 L102 64 L90 66 L88 80 L74 81 Q66 92 60 93 Q78 74 74 28 Q88 32 92 48Z', dark),
  p('M43 66 Q60 50 77 66 L73 85 Q60 96 47 85Z', muzzle), p('M51 62 Q60 56 69 62 Q67 71 60 72 Q53 71 51 62Z', INK), dot(57, 62, 2, '#fff'),
  p('M60 72 V79 M48 79 Q54 86 60 79 Q66 86 72 79'), fangs ? flat('M50 82 L54 91 L58 83Z M70 82 L66 91 L62 83Z', '#fff') : '',
  eyes(e(42, 54, 7.5, 7, iris) + e(78, 54, 7.5, 7, iris) + dot(44, 55, 3) + dot(76, 55, 3)), brow(mood),
].join('');

export const goblin = ({ skin = '#7cc24a', dark = '#579a35', mood = 'bravo', mouth = 'M44 76 Q60 90 78 74 Q70 82 60 82 Q50 82 44 76Z', look = true }) => [
  p('M36 50 Q16 26 1 32 Q6 62 36 70Z', skin), flat('M30 54 Q18 40 9 39 Q14 56 31 63Z', '#ee9a86'), p('M84 50 Q104 26 119 32 Q114 62 84 70Z', skin), flat('M90 54 Q102 40 111 39 Q106 56 89 63Z', '#ee9a86'),
  p('M30 56 Q30 28 60 28 Q90 28 90 56 Q90 76 74 85 Q60 92 46 85 Q30 76 30 56Z', skin), flat('M47 84 Q60 90 73 84 Q88 76 88 58 Q82 76 60 79 Q50 80 47 84Z', dark),
  look ? eyes(e(47, 55, 9, 9, '#ffe98a') + e(73, 55, 9, 9, '#ffe98a') + dot(49, 56, 3.4) + dot(71, 56, 3.4)) + brow(mood) : '',
  p('M58 60 Q48 74 60 75 Q72 74 63 60', skin), p(mouth, '#4b1c22'), flat('M50 79 L54 86 L58 81Z M66 81 L70 84 L72 78Z', '#fff'),
].join('');

export const skull = ({ bone = '#f3ead3', dark = '#cdbf9f', glow = '#ffb340', sockets = true } = {}) => [
  p('M52 84 L52 104 H68 L68 84', dark),
  p('M27 52 Q25 17 60 17 Q95 17 93 52 Q93 66 82 70 L80 87 Q60 95 40 87 L38 70 Q27 66 27 52Z', bone), flat('M91 52 Q91 64 80 69 L78 86 Q72 89 66 90 Q78 60 74 19 Q93 26 91 52Z', dark),
  sockets ? p('M35 52 Q36 40 47 41 Q57 43 55 55 Q52 65 43 64 Q35 62 35 52Z M85 52 Q84 40 73 41 Q63 43 65 55 Q68 65 77 64 Q85 62 85 52Z', INK) + eyes(dot(46, 53, 4, glow) + dot(74, 53, 4, glow)) : '',
  p('M60 60 L55 70 H65Z', INK), p('M43 77 Q60 82 77 77 M50 74 V84 M60 75 V86 M70 74 V84', 'none', 'stroke-width="2.6"'),
].join('');
export const ribs = p('M60 96 V124 M36 102 Q60 94 84 102 M34 114 Q60 106 86 114', 'none', `stroke="${INK}" stroke-width="12"`) + p('M60 96 V124 M36 102 Q60 94 84 102 M34 114 Q60 106 86 114', 'none', 'stroke="#f3ead3" stroke-width="6"');

export const human = ({ skin = '#eab690', dark = '#cb9069', mood = 'calmo', look = true, mouth = 'M50 80 Q60 86 70 80' } = {}) => [
  p('M36 44 L34 66 Q36 90 60 94 Q84 90 86 66 L84 44 Q82 24 60 24 Q38 24 36 44Z', skin), flat('M84 48 L84 66 Q82 87 62 92 Q76 74 74 32 Q82 38 84 48Z', dark),
  look ? eyes(e(48, 58, 6.5, 7, '#fff') + e(72, 58, 6.5, 7, '#fff') + dot(49, 59, 3) + dot(71, 59, 3)) + brow(mood) : '', p('M60 62 L57 71 L62 72'), p(mouth),
].join('');

export const slime = ({ c, dark, light, mood = 'calmo', w = 1, inside = '', mouth = 'M46 86 Q60 96 74 86' }) => `<g transform="translate(60 0) scale(${w} 1) translate(-60 0)">` + [
  p('M8 122 Q4 100 18 92 Q22 44 60 38 Q98 44 102 92 Q116 100 112 122Z', c), flat('M101 92 Q114 100 110 122 L84 122 Q96 84 78 46 Q98 58 101 92Z', dark), inside,
  flat('M34 66 Q38 52 50 48 Q54 52 46 56 Q38 62 38 70Z', light), dot(34, 78, 3, light),
  eyes(e(46, 72, 8, 9.500, '#fff') + e(74, 72, 8, 9.500, '#fff') + dot(48, 74, 3.6) + dot(72, 74, 3.6)), brow(mood, 15), p(mouth),
].join('') + '</g>';

export const mushroom = ({ cap, capDark, spot = '#fff', mood = 'bravo', stem = '#f3e6cd', iris = '#fff' }) => [
  p('M38 56 Q34 100 26 124 H94 Q86 100 82 56Z', stem), flat('M80 56 Q84 100 92 124 H74 Q78 90 70 56Z', '#d3c0a0'),
  eyes(e(48, 78, 6.5, 7.5, iris) + e(72, 78, 6.5, 7.5, iris) + dot(49, 79, 3) + dot(71, 79, 3)), brow(mood, 23), p('M50 95 Q60 89 70 95'),
  p('M6 60 Q10 12 60 10 Q110 12 114 60 Q86 70 60 68 Q34 70 6 60Z', cap), flat('M112 59 Q88 68 66 66 Q92 48 78 14 Q108 22 112 59Z', capDark),
  e(36, 34, 10, 8, spot), e(70, 24, 9, 6.500, spot), e(64, 50, 8, 6, spot), e(95, 46, 7, 8, spot), e(20, 52, 5, 5, spot),
].join('');

export const troll = ({ skin = '#6f93b8', dark = '#4d6f94', hair = '#d8542e', mood = 'bravo' }) => [
  p('M30 52 L10 46 Q10 64 30 68Z', skin), p('M90 52 L110 46 Q110 64 90 68Z', skin),
  p('M28 50 Q28 22 60 22 Q92 22 92 50 L97 72 Q92 98 60 98 Q28 98 23 72Z', skin), flat('M90 50 L95 72 Q90 96 62 96 Q82 78 76 26 Q90 32 90 50Z', dark),
  p('M30 36 L20 16 L36 22 L40 4 L52 17 L62 0 L70 17 L84 5 L84 23 L101 17 L90 36 Q60 22 30 36Z', hair),
  eyes(e(44, 52, 6.500, 6, '#ffe98a') + e(76, 52, 6.500, 6, '#ffe98a') + dot(45, 53, 2.8) + dot(75, 53, 2.8)), brow(mood, -3),
  p('M50 54 Q38 78 60 80 Q82 78 70 54 Q60 50 50 54Z', skin), dot(54, 74, 2.2), dot(66, 74, 2.2), p('M38 86 Q60 82 82 86'), p('M42 87 L45 74 L51 85Z M78 87 L75 74 L69 85Z', '#fff7dc'),
].join('');
