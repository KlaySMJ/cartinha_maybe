import { dot, e, eyes, flat, g, idPhoto, INK, p, prop, r, text } from '../shared.js';
import { human } from './bases.js';

const steel = '#dfe5ee', steelDark = '#a3adc0', night = '#3b3560', nightDark = '#28223f', red = '#e23b4e';
const forge = b => prop('#8a3f1f', '#a9522b', b), smokeBg = b => prop('#3b3560', '#4b4478', b), blow = b => prop('#a8233f', '#c43550', b);
const puff = (x, y, k = 1, c = '#cfc8e6') => g(`translate(${x} ${y}) scale(${k})`, p('M-26 12 Q-40 8 -34 -6 Q-32 -20 -16 -16 Q-8 -30 6 -22 Q22 -28 26 -12 Q40 -8 34 6 Q32 16 18 14 Q4 22 -8 14 Q-18 20 -26 12Z', c));
const kunaiShape = p('M60 6 L78 46 L60 74 L42 46Z', steel) + flat('M61 12 L75 46 L61 69Z', steelDark) + r(54, 72, 12, 26, red, 2) + p('M54 80 H66 M54 88 H66', 'none', 'stroke-width="2.4"') + e(60, 106, 9, 9, 'none', 'stroke-width="9"') + e(60, 106, 9, 9, 'none', `stroke="${steelDark}" stroke-width="3.5"`);
const blade = (d, hi) => p(d, steel) + flat(hi, steelDark);
// Rosto coberto de ninja, com faixa na testa.
const ninja = ({ cloth = night, dark = nightDark, skin = '#eab690', band = red, mood = 'M36 48 L55 53 M84 48 L65 53' }) => [
  p('M30 54 Q28 18 60 18 Q92 18 90 54 Q92 92 60 94 Q28 92 30 54Z', cloth), flat('M88 54 Q90 90 62 92 Q80 70 74 22 Q90 30 88 54Z', dark), p('M33 47 Q60 40 87 47 L86 65 Q60 71 34 65Z', skin),
  eyes(e(47, 57, 7, 6, '#fff') + e(73, 57, 7, 6, '#fff') + dot(49, 57, 3) + dot(71, 57, 3)), p(mood, 'none', 'stroke-width="4.5"'), p('M30 41 Q60 28 90 41 L90 31 Q60 18 31 31Z', band),
].join('');
const robe = (c, dark) => p('M14 124 Q16 98 42 90 H78 Q104 98 106 124Z', c) + p('M42 90 L64 124 M78 90 L56 116', 'none', `stroke="${dark}" stroke-width="6"`);

export const shinobi = {
  heroi_shinobi: () => idPhoto('#27204a', '#5b4a9c', [
    p('M100 20 L62 100', 'none', 'stroke-width="11"'), p('M100 20 L62 100', 'none', `stroke="${red}" stroke-width="5"`), p('M88 30 L108 38', 'none', 'stroke-width="8"'),
    p('M88 34 Q112 26 119 40 Q108 40 106 50 Q98 42 88 44Z', red),
    p('M6 124 Q10 94 40 88 H80 Q110 94 114 124Z', nightDark), p('M40 88 L62 124 M80 88 L58 118', 'none', 'stroke="#6b5fa5" stroke-width="7"'),
    p('M28 96 Q60 114 92 96 L88 80 Q60 94 32 80Z', red), ninja({ skin: '#dba57c' }),
    r(46, 25, 28, 14, steel, 3), p('M53 32 H67 M60 27.500 V36.500', 'none', 'stroke-width="2.4"'),
    p('M26 22 Q30 8 44 8 L52 16 L60 2 L68 16 L80 8 Q92 10 94 24 Q60 10 26 22Z', '#1b1630'),
    g('rotate(-9 24 104)', r(6, 92, 40, 20, '#ffe46b', 1) + text(26, 106, 10, 'ALUGA-SE', INK, '', 34)),
  ].join('')),
  kunai: () => blow(g('rotate(38 60 60)', kunaiShape)),
  clone_ficha: () => idPhoto('#4a4580', '#7a72b8', [g('translate(6 0)', robe('#6b63a0', nightDark) + ninja({ cloth: '#6b63a0', dark: '#4f487d', band: '#59c9b0' })), p('M20 22 L34 10 M100 24 L88 10 M12 60 H24', 'none', 'stroke="#fff"'), g('rotate(-8 60 106)', r(28, 96, 66, 19, '#fff', 2) + text(61, 110, 12, 'AMOSTRA', red, '', 50))].join('')),

  aprendiz: () => idPhoto('#4f8a6b', '#86c79f', [
    robe('#f7f3ea', '#cfc8b8'), p('M22 112 H98', 'none', `stroke="#fff" stroke-width="8"`), p('M22 108 H98 M22 116 H98 M60 112 L52 124 M60 112 L70 124', 'none', 'stroke-width="2.6"'),
    human({ skin: '#f0c49c', dark: '#d19f74', mood: 'medo', mouth: 'M50 80 Q60 88 70 80 Q66 76 60 78 Q54 76 50 80Z' }), p('M33 46 Q28 16 60 14 Q92 16 87 46 L78 32 L68 40 L60 28 L50 40 L42 32Z', '#2c1d3a'), e(60, 12, 11, 8, '#2c1d3a'),
    p('M33 42 Q60 30 87 42 L87 34 Q60 21 34 34Z', '#fff'), dot(60, 32, 3.500, red), p('M74 66 L86 72 M75 73 L85 65', 'none', 'stroke="#f7d9b8" stroke-width="5"'), dot(80, 69, 1.500),
  ].join('')),
  ferreira: () => idPhoto('#8a3f1f', '#f08a3c', [
    p('M12 124 Q16 96 42 90 H78 Q104 96 108 124Z', '#c2314f'), p('M40 92 V124 H80 V92 Q60 104 40 92Z', '#7a5038'), human({ skin: '#e6b48f', dark: '#c48c66', mood: 'calmo', look: false, mouth: 'M48 78 Q60 88 72 78' }),
    p('M32 50 Q26 18 60 16 Q94 18 88 50 Q82 34 60 34 Q38 34 32 50Z', '#e9e4f5'), e(60, 10, 14, 11, '#e9e4f5'), p('M46 6 L74 14', 'none', `stroke="${red}" stroke-width="4"`),
    p('M36 46 Q60 38 84 46', 'none', 'stroke-width="6"'), r(35, 48, 23, 19, '#ffb340', 7), r(62, 48, 23, 19, '#ffb340', 7), eyes(dot(47, 58, 3.500) + dot(73, 58, 3.500)), p('M40 54 L46 51 M67 54 L73 51', 'none', 'stroke="#fff"'), p('M40 72 L46 74 M80 72 L74 74', 'none', 'stroke="#b5795a" stroke-width="2"'),
    p('M100 124 V74', 'none', 'stroke-width="10"'), p('M100 124 V76', 'none', 'stroke="#c98a4b" stroke-width="4"'), r(84, 58, 34, 20, '#8d95a8', 3), p('M88 48 L84 40 M100 46 V36 M112 48 L117 40', 'none', 'stroke="#ffd34d"'),
  ].join('')),
  clone_malfeito: () => idPhoto('#5a4a8a', '#9484cc', [
    puff(20, 100, 0.8), puff(102, 96, 0.7), robe(night, '#6b5fa5'), p('M30 58 Q22 22 56 18 Q96 14 92 50 Q98 88 64 95 Q26 96 30 58Z', '#59508c'), flat('M90 50 Q96 86 66 93 Q86 70 76 20 Q92 28 90 50Z', '#423a6d'), p('M34 50 Q58 38 90 50 L86 72 Q58 74 36 66Z', '#eab690'),
    eyes(e(46, 58, 10, 10, '#fff') + e(76, 62, 5.500, 5.500, '#fff') + dot(43, 60, 3) + dot(78, 61, 2.500)), p('M36 43 L54 42 M68 53 L84 50', 'none', 'stroke-width="4.5"'), p('M32 38 Q58 20 92 42 L93 33 Q60 10 34 29Z', red), p('M50 82 Q60 76 70 84', 'none', 'stroke-width="3"'),
    p('M88 84 Q104 80 108 62', 'none', 'stroke-width="14"'), p('M88 84 Q104 80 108 62', 'none', 'stroke="#59508c" stroke-width="7"'), p('M104 58 V44 M109 58 L112 46 M100 60 L95 50 M113 62 L120 54 M99 66 L91 63 M112 68 L120 68', 'none', 'stroke-width="7"'), p('M104 58 V45 M109 58 L112 47 M100 60 L95 51 M113 62 L119 55 M99 66 L92 63 M112 68 L119 68', 'none', 'stroke="#eab690" stroke-width="3"'),
  ].join('')),
  sapo_burocrata: () => idPhoto('#4a6a8a', '#84a9cc', [
    p('M10 124 Q14 100 40 94 H80 Q106 100 110 124Z', '#6b6480'), p('M44 95 L60 112 L76 95 L72 124 H48Z', '#fff'), p('M56 106 H64 L68 124 H52Z', '#2f6fe0'), e(38, 36, 17, 17, '#8fae4a'), e(82, 36, 17, 17, '#8fae4a'),
    p('M16 66 Q18 40 60 40 Q102 40 104 66 Q102 100 60 100 Q18 100 16 66Z', '#8fae4a'), flat('M102 66 Q100 98 62 98 Q94 82 82 44 Q102 50 102 66Z', '#6a8530'), eyes(e(38, 36, 11, 11, '#fff') + e(82, 36, 11, 11, '#fff') + dot(40, 39, 4) + dot(80, 39, 4) + flat('M27 25 H49 V33 H27Z M71 25 H93 V33 H71Z', '#8fae4a') + p('M27 33 H49 M71 33 H93')),
    e(38, 38, 15, 14, 'none'), e(82, 38, 15, 14, 'none'), p('M53 38 H67'), p('M30 78 Q60 72 90 78'), dot(55, 60, 1.800), dot(65, 60, 1.800),
    g('rotate(12 98 96)', r(84, 98, 28, 12, red, 2) + p('M92 98 Q90 82 98 80 Q106 82 104 98Z', '#c98a4b')), g('rotate(-10 22 104)', r(6, 88, 34, 32, '#fdf6e3', 2) + p('M11 96 H34 M11 103 H30', 'none', 'stroke="#9a8f86" stroke-width="2.4"') + text(23, 116, 9, 'VIA 3', red, '', 20)),
  ].join('')),
  espada_usada: () => forge(g('rotate(40 60 60)', blade('M50 78 V12 L60 -4 L70 12 V78Z', 'M61 0 L68 12 V77 H61Z') + p('M70 28 L64 32 L70 36', '#a9522b') + p('M52 52 h10 M52 44 h6', 'none', 'stroke="#a5703f"') + r(38, 77, 44, 10, '#c9973c', 3) + r(54, 87, 12, 24, '#6b3f27', 3) + e(60, 115, 7, 7, '#c9973c')) + g('rotate(-10 34 88)', p('M8 76 H50 L60 88 L50 100 H8Z', '#ffe46b') + dot(50, 88, 3) + text(29, 93, 12, 'USADA', INK, '', 32))),
  katana: () => forge(g('rotate(42 60 60)', blade('M54 80 Q48 30 62 -8 L70 -2 Q60 34 66 80Z', 'M62 80 Q58 34 67 -3 L70 -2 Q60 34 66 80Z') + e(60, 82, 15, 6, '#ffd34d') + r(53, 87, 14, 36, red, 4) + p('M53 94 L67 102 M67 94 L53 102 M53 107 L67 115 M67 107 L53 115', 'none', 'stroke="#fff" stroke-width="2.6"')) + g('rotate(8 84 92)', r(58, 80, 54, 26, '#fdf6e3', 3) + text(85, 91, 9, 'PARCELA', INK, '', 36) + text(85, 102, 11, '3 de 12', red, '', 32))),
  bomba_fumaca: () => smokeBg(puff(28, 34, 0.9) + puff(94, 40, 0.8) + puff(24, 98, 0.8) + puff(98, 100, 0.9) + e(60, 68, 32, 32, '#4a4560') + flat('M86 56 Q96 88 64 98 Q82 80 76 44Z', '#312a4a') + r(52, 28, 16, 14, '#8d95a8', 3) + p('M60 28 Q62 14 76 14', 'none', 'stroke="#f3e2bd" stroke-width="4"') + p('M78 14 L74 5 L82 9 L88 2 L88 11 L96 14 L87 18 L84 25Z', '#ffd34d', 'class="spark"') + p('M40 58 Q44 50 52 48', 'none', 'stroke="#fff" stroke-width="4"') + eyes(dot(50, 68, 4, '#fff') + dot(70, 68, 4, '#fff')) + p('M50 80 Q60 86 70 80', 'none', 'stroke="#fff"')),
  shuriken: () => blow(g('rotate(18 60 60)', p('M60 2 L74 44 L118 60 L76 74 L60 118 L46 74 L2 60 L44 46Z', steel) + flat('M60 2 L74 44 L60 60Z M118 60 L76 74 L60 60Z M60 118 L46 74 L60 60Z M2 60 L44 46 L60 60Z', steelDark) + e(60, 60, 11, 11, INK) + e(60, 60, 6, 6, '#c43550')) + p('M10 20 Q20 10 32 10 M110 100 Q100 110 88 110', 'none', 'stroke="#fff" stroke-width="4"')),

  discipulo: () => idPhoto('#c2452f', '#ffab4a', [
    p('M18 112 Q4 86 20 66 Q18 82 30 84 Q26 58 42 46 Q40 60 50 62 L78 62 Q82 44 78 34 Q98 48 92 78 Q104 74 102 60 Q118 88 102 114Z', '#ffd34d'), robe('#ff7a2f', '#a93f12'),
    human({ skin: '#c98a5c', dark: '#a56a40', mood: 'bravo', mouth: 'M44 74 Q60 70 76 74 Q74 92 60 92 Q46 92 44 74Z' }), flat('M48 76 H72 L71 81 H49Z', '#fff'), p('M32 46 L22 26 L38 28 L38 8 L52 20 L62 2 L70 20 L86 8 L84 28 L98 28 L88 46 Q60 32 32 46Z', '#7a2414'), p('M33 46 Q60 33 87 46 L87 38 Q60 25 34 38Z', '#2f6fe0'), text(60, 41, 9, 'Nº 1', '#fff', '', 15),
  ].join('')),
  raposa: () => idPhoto('#3f7a6b', '#7ac2ab', [
    p('M18 124 Q22 98 44 92 H76 Q98 98 102 124Z', '#e8762c'), p('M46 94 L60 122 L74 94Z', '#fff'), p('M28 54 L22 6 L54 32Z', '#e8762c'), flat('M31 42 L28 20 L45 34Z', INK), p('M92 54 L98 6 L66 32Z', '#e8762c'), flat('M89 42 L92 20 L75 34Z', INK),
    p('M24 50 Q34 26 60 28 Q86 26 96 50 L108 66 L86 74 L60 98 L34 74 L12 66Z', '#f28a3c'), flat('M96 52 L106 65 L85 72 L62 94 Q80 66 74 31 Q90 36 96 52Z', '#c9601c'), p('M12 66 L38 62 L60 78 L82 62 L108 66 L86 74 L60 98 L34 74Z', '#fff'), e(60, 92, 6, 5, INK),
    p('M38 54 Q45 48 51 56 M82 54 Q75 48 69 56', 'none', 'stroke-width="4.5"'), p('M34 40 Q60 26 86 40 L84 24 Q60 10 36 24Z', '#2f5fc0'), p('M30 38 Q60 26 92 40', 'none', 'stroke-width="6"'), r(50, 17, 20, 13, '#fff', 1), p('M50 17 L60 25 L70 17', 'none', 'stroke-width="2.4"'),
    g('rotate(9 92 104)', r(74, 90, 40, 27, '#fdf6e3', 2) + p('M74 90 L94 106 L114 90') + dot(94, 106, 4, red)),
  ].join('')),
  tutorial: () => blow(g('rotate(-7 60 60)', r(30, 4, 60, 110, INK, 9) + r(36, 14, 48, 88, '#8fdcff', 2) + p('M44 102 Q46 78 60 76 Q74 78 76 102Z', night) + e(60, 62, 14, 15, night) + r(49, 57, 22, 9, '#eab690', 3) + dot(55, 62, 2) + dot(65, 62, 2) + p('M74 84 L82 62', 'none', 'stroke="#fff" stroke-width="4"') + p('M52 36 L52 20 L68 28Z', '#fff') + r(36, 95, 48, 7, '#fff', 0, 'stroke-width="2"') + flat('M37 96 H62 V101 H37Z', red)) + g('rotate(8 96 28)', p('M86 38 V22 L94 22 L98 10 Q104 10 103 20 H113 L110 38Z', '#ffd34d') + r(78, 21, 8, 18, '#2f6fe0', 1))),
  grito: () => blow(p('M52 6 L62 16 L74 2 L80 16 L96 8 L96 22 L114 22 L106 36 L118 48 L104 54 L110 70 L92 66 L84 78 L74 66 L58 70 L58 56 L44 50 L54 40 L44 24 L58 24Z', '#fff') + text(82, 36, 13, 'GOLPE', red, '', 40) + text(82, 51, 13, 'FINAAAL!', red, '', 46) + g('translate(-14 40) scale(.74)', p('M24 122 Q26 100 44 94 H76 Q94 100 96 122Z', night) + p('M30 54 Q28 18 60 18 Q92 18 90 54 Q92 94 60 96 Q28 94 30 54Z', '#59508c') + p('M34 42 Q60 34 86 42 L87 84 Q60 98 33 84Z', '#eab690') + p('M40 54 L52 59 L40 64 M80 54 L68 59 L80 64', 'none', 'stroke-width="4.5"') + p('M42 70 Q60 62 78 70 Q78 92 60 92 Q42 92 42 70Z', '#4b1c22') + flat('M50 86 Q60 78 70 86 Q66 91 60 91 Q54 91 50 86Z', '#ff6f91'))),
  clones_oferta: () => blow([[-10, 30, '#6b63a0', '#4f487d', '#59c9b0'], [58, 30, '#59508c', '#423a6d', '#ffcb45'], [24, 40, '#7a6fb5', '#5a5090', '#ff8ab8']].map(([x, y, c, d, k]) => g(`translate(${x} ${y}) scale(.6)`, robe(c, d) + ninja({ cloth: c, dark: d, band: k }))).join('') + g('rotate(-5 60 20)', p('M10 6 H110 L104 20 L110 34 H10 L16 20Z', '#ffd34d') + text(60, 27, 19, 'LEVE 3!', red, '', 62)) + r(26, 100, 68, 18, '#fff', 2) + text(60, 114, 13, 'PAGUE 2', INK, '', 46)),

  espada_longa: () => forge(g('rotate(45 60 60)', blade('M54 84 V-26 L60 -40 L66 -26 V84Z', 'M61 -36 L65 -26 V83 H61Z') + p('M54 62 H60 M54 48 H58 M54 34 H60 M54 20 H58 M54 6 H60', 'none', 'stroke-width="2.2"') + r(44, 83, 32, 8, '#ffd34d', 3) + r(55, 90, 10, 22, red, 3) + p('M55 96 L65 102 M65 96 L55 102 M55 104 L65 110', 'none', 'stroke="#fff" stroke-width="2.2"')) + p('M104 74 L94 84 M112 58 L106 64 M84 100 L78 106', 'none', 'stroke="#ffd34d" stroke-width="4"') + g('rotate(-6 34 34)', r(6, 20, 58, 26, '#fdf6e3', 3) + text(35, 39, 16, '2,40 m', INK, '', 46))),
  martelo: () => forge(g('rotate(-28 60 60)', r(54, 40, 13, 84, '#c98a4b', 4) + p('M54 96 H67 M54 104 H67', 'none', 'stroke-width="2.4"') + r(18, 8, 84, 38, '#8d95a8', 5) + flat('M80 10 H99 V44 H80Z', '#6b748a') + r(10, 12, 14, 30, '#c8d0dd', 3) + r(96, 12, 14, 30, '#c8d0dd', 3)) + g('rotate(-28 60 60)', text(60, 34, 16, 'OBRA', '#fff', '', 36)) + p('M10 92 L20 86 M14 108 L26 102 M4 76 L14 74', 'none', 'stroke="#ffd34d" stroke-width="4"')),
  fita: () => forge(g('rotate(40 70 40)', blade('M62 78 V-8 L70 -20 L78 -8 V78Z', 'M71 -16 L77 -8 V77 H71Z') + r(56, 16, 28, 16, '#4a4560', 2) + p('M56 22 L84 18 M56 28 L84 25', 'none', 'stroke="#7d75a0" stroke-width="2"')) + e(42, 78, 34, 34, '#4a4560') + e(42, 78, 24, 24, '#332d4a') + e(42, 78, 15, 15, '#e9dcc0') + e(42, 78, 11, 11, '#8a3f1f') + p('M42 112 H92 L96 118 L88 124 H40', '#4a4560') + p('M22 60 Q30 50 42 50', 'none', 'stroke="#8d86b0" stroke-width="4"')),
  bigorna: () => forge(p('M18 46 H92 Q106 46 116 36 V54 Q104 66 82 68 V84 H96 V100 H24 V84 H42 V68 Q24 64 18 46Z', '#5c6478') + flat('M80 68 V84 H94 V98 H70 V68Z', '#444b5e') + p('M46 46 Q46 20 60 20 Q74 20 74 46', 'none', 'stroke-width="13"') + p('M46 46 Q46 20 60 20 Q74 20 74 46', 'none', 'stroke="#c98a4b" stroke-width="6"') + dot(34, 106, 10, INK) + dot(34, 106, 5, '#c8d0dd') + dot(86, 106, 10, INK) + dot(86, 106, 5, '#c8d0dd') + text(60, 63, 13, '180 KG', '#ffd34d', '', 36) + p('M14 22 L22 30 M104 14 L98 24 M22 10 L26 20', 'none', 'stroke="#ffd34d" stroke-width="4"')),
  afiador: () => {
    const asa = p('M36 92 Q2 80 2 28 L13 42 Q12 24 20 12 L27 32 Q32 20 40 18 L48 66Z', '#2f2948');
    return idPhoto('#3f6b8a', '#7fb4d6', g('translate(4.8 11) scale(.92)', [
      asa, g('translate(120 0) scale(-1 1)', asa), p('M14 124 Q18 98 42 92 H78 Q102 98 106 124Z', '#f3ead2'), p('M44 92 L60 112 L76 92', 'none', 'stroke-width="3"'), dot(84, 106, 6.5, '#ffa53a'), e(84, 106, 6.5, 6.5, '#ffa53a', 'stroke-width="2.6"'),
      p('M30 46 Q30 22 60 20 Q90 22 90 46 L98 66 L88 66 L90 80 H30 L32 66 L22 66Z', '#f7f3ea'), p('M34 54 Q34 28 60 28 Q86 28 86 54 Q86 90 60 92 Q34 90 34 54Z', '#dd3b30'), flat('M84 54 Q84 86 62 90 Q78 74 76 66 L84 62Z', '#a92820'),
      p('M42 82 Q60 74 78 82 L70 96 L64 90 L60 108 L54 91 L48 96Z', '#f7f3ea'), p('M50 81 Q58 77 67 81', 'none', 'stroke-width="3"'),
      eyes(e(46, 54, 7, 6.5, '#ffe46b') + e(72, 54, 7, 6.5, '#ffe46b') + dot(48, 55, 2.9) + dot(74, 55, 2.9)), p('M34 44 Q44 36 56 49 Q44 48 36 52Z M84 42 Q74 36 63 49 Q74 47 84 51Z', '#f7f3ea', 'stroke-width="2.6"'),
      p('M54 62 Q58 55 68 57 L106 50 Q116 50 116 58 Q115 65 106 66 L70 74 Q55 75 54 62Z', '#ee5a48'), p('M96 56 L107 54', 'none', 'stroke="#ffb3a0" stroke-width="3"'),
      p('M47 25 L51 10 H69 L73 25 Q60 19 47 25Z', '#2c1d3a'),
      e(24, 100, 20, 20, '#a9b0c0'), e(24, 100, 11, 11, '#c8d0dd'), dot(24, 100, 3.5), g('rotate(-14 60 108)', p('M40 101 H84 V112 H40 L33 106Z', steel) + r(84, 100, 20, 13, '#6b3f27', 3)), p('M36 84 L44 72 M42 90 L54 82 M28 76 L30 66', 'none', 'stroke="#ffd34d" stroke-width="4"'),
    ].join('')));
  },
  cosplay: () => idPhoto('#8a2f4a', '#e07a94', [
    p('M4 124 Q6 92 38 88 H82 Q114 92 116 124Z', '#c9955b'), p('M12 106 H42 M10 116 H42 M78 106 H108 M78 116 H110', 'none', 'stroke="#8f5a2b" stroke-width="3"'), p('M44 90 H76 V124 H44Z', '#d9a96c'), p('M44 102 L76 98', 'none', 'stroke="#cfd6e2" stroke-width="7"'), human({ skin: '#f0c49c', dark: '#d19f74', mood: 'bravo', mouth: 'M48 80 H72' }), r(37, 51, 21, 16, 'none', 4), r(62, 51, 21, 16, 'none', 4), p('M58 58 H62'),
    p('M28 48 Q26 14 60 14 Q94 14 92 48 L104 62 L90 60 L86 44 Q60 34 34 44 L30 60 L16 62Z', '#c9955b'), flat('M90 46 Q92 20 68 16 Q82 28 80 40Z', '#a5733f'), p('M60 22 Q36 18 30 -4 Q44 10 60 10 Q76 10 90 -4 Q84 18 60 22Z', '#ffd34d'), p('M44 30 L52 24 M70 32 L80 28', 'none', 'stroke="#cfd6e2" stroke-width="6"'), g('rotate(-6 60 112)', r(40, 107, 40, 13, '#fff', 1) + text(60, 117, 10, 'FRÁGIL ↑', INK, '', 32)),
  ].join('')),

  gato_sombra: () => idPhoto('#3a4a7a', '#7f92cc', [
    puff(16, 104, 0.8, '#aab4dc'), puff(104, 104, 0.8, '#aab4dc'), p('M24 124 Q26 98 44 92 H76 Q94 98 96 124Z', '#2f2948'), p('M28 54 L22 12 L52 32Z', '#3b3458'), flat('M32 42 L29 24 L43 34Z', '#e79a9a'), p('M92 54 L98 12 L68 32Z', '#3b3458'), flat('M88 42 L91 24 L77 34Z', '#e79a9a'), p('M22 60 Q24 28 60 28 Q96 28 98 60 Q96 96 60 96 Q24 96 22 60Z', '#3b3458'), flat('M96 60 Q94 94 62 94 Q86 72 76 31 Q94 38 96 60Z', '#28223f'),
    eyes(e(44, 58, 11, 12, '#c8ff5c') + e(76, 58, 11, 12, '#c8ff5c') + e(45, 58, 3, 9, INK) + e(75, 58, 3, 9, INK)), p('M55 74 H65 L60 79Z', '#ff8fa3'), p('M60 79 V83 M50 85 Q55 89 60 83 Q65 89 70 85'), p('M36 76 L12 72 M36 81 L12 86 M84 76 L108 72 M84 81 L108 86', 'none', 'stroke-width="2.2"'), p('M34 98 Q60 112 86 98', 'none', `stroke="${red}" stroke-width="7"`), e(60, 107, 6, 6, '#ffd34d'),
  ].join('')),
  assassina: () => {
    const nota = (x, y, a, c) => g(`rotate(${a} ${x} ${y})`, r(x - 11, y - 10, 22, 20, c, 1.5, 'stroke-width="2.6"') + p(`M${x - 6} ${y - 3} H${x + 6} M${x - 6} ${y + 3} H${x + 2}`, 'none', 'stroke-width="2"'));
    return idPhoto('#17384a', '#2f7f88', g('translate(4.8 11) scale(.92)', [
      p('M6 124 Q10 94 36 86 H84 Q110 94 114 124Z', '#3b2d5c'), p('M60 8 Q100 16 99 62 Q98 86 84 98 Q60 106 36 98 Q22 86 21 62 Q20 16 60 8Z', '#54408a'), flat('M97 62 Q96 86 83 96 Q74 100 66 101 Q92 76 86 26 Q98 40 97 62Z', '#3f2f6b'),
      p('M60 22 Q86 28 85 60 Q84 84 60 92 Q36 84 35 60 Q34 28 60 22Z', '#1f1733'), p('M41 56 Q41 38 60 36 Q79 38 79 56 Q79 80 60 86 Q41 80 41 56Z', '#f3d3b8', 'stroke-width="2.6"'),
      eyes(e(51, 60, 6.5, 6, '#fff', 'stroke-width="2.4"') + e(70, 60, 6.5, 6, '#fff', 'stroke-width="2.4"') + dot(54, 61, 3) + dot(73, 61, 3)), flat('M43 59 Q44 52 51 52 Q58 52 59 59Z M62 59 Q63 52 70 52 Q77 52 78 59Z', '#d3a98a'), p('M44 59 H56 M66 59 H77', 'none', 'stroke-width="2.6"'),
      p('M41 69 Q60 64 79 69 Q77 82 60 88 Q43 82 41 69Z', red, 'stroke-width="2.6"'), p('M40 58 Q36 34 60 31 Q83 34 80 54 Q74 44 66 41 Q56 53 40 58Z', '#e8e2f5', 'stroke-width="2.6"'),
      nota(24, 104, -12, '#ffe46b'), nota(48, 108, 7, '#8fe3ff'),
      g('rotate(16 94 74)', p('M88 84 V24 L94 10 L100 24 V84Z', steel) + nota(94, 34, -9, '#ff8ab8') + nota(94, 50, 8, '#ffe46b') + nota(94, 66, -5, '#a9f0c8') + p('M95 14 V24', 'none', 'stroke="#fff" stroke-width="2.4"') + r(80, 82, 28, 7, '#ffd34d', 3) + r(89, 89, 10, 24, '#6b3f27', 3)), e(88, 102, 9, 8, '#f3d3b8'),
    ].join('')));
  },
  sumico: () => smokeBg(puff(60, 66, 1.5) + puff(28, 88, 0.9, '#e6e0f7') + puff(92, 90, 0.9, '#e6e0f7') + puff(62, 34, 0.9, '#e6e0f7') + p('M60 50 L60 82 M48 58 L72 58', 'none', 'stroke-dasharray="4 7" stroke-width="3"') + p('M38 116 L34 104 L46 104 L48 116Z M74 116 L72 104 L84 104 L86 116Z', night) + p('M33 116 H52 M72 116 H91', 'none', 'stroke-width="6"') + g('rotate(-9 88 56)', r(68, 42, 42, 30, '#fff', 2) + text(89, 56, 11, 'CONTA', INK, '', 30) + text(89, 67, 10, 'R$ 87,40', red, '', 32))),
  maquina_fumaca: () => prop('#1d6b41', '#2a8453', puff(92, 26, 0.9, '#fff') + puff(62, 16, 0.7, '#e6f2ea') + puff(104, 52, 0.6, '#e6f2ea') + p('M56 56 L84 34 L98 50 L74 72Z', '#8d95a8') + r(12, 54, 74, 46, '#4a4560', 6) + flat('M70 56 H84 V98 H70Z', '#332d4a') + r(20, 62, 40, 16, '#ff4f8b', 3) + text(40, 74.500, 11, 'BAILE', '#fff', '', 28) + dot(28, 89, 4, '#59f0a0') + dot(42, 89, 4, '#ffd34d') + dot(56, 89, 4, red) + p('M20 100 V112 M78 100 V112', 'none', 'stroke-width="7"') + p('M12 90 Q0 96 4 116', 'none', 'stroke-width="5"')),
  adaga: () => smokeBg(g('rotate(38 60 60)', blade('M60 -8 Q76 22 68 66 H52 Q44 22 60 -8Z', 'M61 -4 Q74 24 67 65 H61Z') + p('M36 66 Q60 78 84 66 L82 76 Q60 86 38 76Z', '#59f0d0') + r(53, 78, 14, 30, '#4a4560', 4) + p('M60 108 Q60 122 72 118 Q78 114 74 108', 'none', 'stroke-width="9"') + p('M60 108 Q60 122 72 118 Q78 114 74 108', 'none', 'stroke="#c98a4b" stroke-width="4"')) + p('M14 34 Q20 22 32 26 M88 96 Q100 100 106 88', 'none', 'stroke="#cfc8e6" stroke-width="4"') + g('rotate(-8 30 94)', r(8, 84, 48, 18, '#fff', 2) + text(32, 97, 10, 'GUARDA-CHUVA', INK, '', 42))),

  p_kunai_inata: () => prop('#a8742c', '#c08a3c', g('translate(-22 6) rotate(-24 60 60) scale(.9)', kunaiShape) + g('translate(28 6) rotate(24 60 60) scale(.9)', kunaiShape) + g('translate(6 4) scale(.98)', kunaiShape)),
  p_bainha: () => prop('#a8742c', '#c08a3c', g('rotate(40 60 60)', r(48, 26, 24, 92, '#7a2036', 8) + flat('M62 28 H70 V114 H62Z', '#581527') + p('M48 44 H72 M48 58 H72', 'none', 'stroke="#ffd34d" stroke-width="5"') + e(60, 24, 18, 6, '#ffd34d') + r(53, -8, 14, 28, INK, 4)) + g('rotate(-8 32 92)', r(10, 82, 46, 20, '#fff', 2) + text(33, 97, 14, '+1 USO', INK, '', 36))),
  p_kunai_premium: () => prop('#a8742c', '#c08a3c', g('rotate(20 60 60)', p('M60 6 L78 46 L60 74 L42 46Z', '#ffd34d') + flat('M61 12 L75 46 L61 69Z', '#d99a1c') + r(54, 72, 12, 26, '#7443b5', 2) + e(60, 106, 9, 9, 'none', 'stroke-width="9"') + e(60, 106, 9, 9, 'none', 'stroke="#ffd34d" stroke-width="3.5"')) + [[24, 28, 1], [98, 34, 0.8], [26, 88, 0.7], [96, 92, 1]].map(([x, y, k]) => g(`translate(${x} ${y}) scale(${k})`, p('M0 -13 L4 -4 L13 0 L4 4 L0 13 L-4 4 L-13 0 L-4 -4Z', '#fff'))).join('')),
  p_cortina: () => prop('#a8742c', '#c08a3c', puff(30, 92, 1) + puff(92, 92, 1) + p('M10 8 H110 V20 H10Z', '#ffd34d') + p('M12 20 Q40 50 16 108 H6 V20Z M108 20 Q80 50 104 108 H114 V20Z', red) + g('translate(27 30) scale(.55)', robe(night, '#6b5fa5') + ninja({})) + puff(60, 104, 0.9, '#fff')),
  p_juramento: () => prop('#a8742c', '#c08a3c', r(26, 16, 68, 88, '#fdf3d8', 2) + r(16, 8, 88, 14, '#c98a4b', 6) + r(16, 98, 88, 14, '#c98a4b', 6) + text(60, 42, 15, 'JURO', INK, '', 34) + p('M38 52 H82 M38 62 H74', 'none', 'stroke="#9a8f86" stroke-width="3"') + e(70, 82, 12, 12, red) + p('M70 75 V89 M63 82 H77', 'none', 'stroke="#fff" stroke-width="3"')),
};
