// Loja: a atendente da guilda e o desenho de cada opção.
import { dot, e, eyes, flat, g, idPhoto, INK, p, prop, r, text } from '../shared.js';
import { human } from './bases.js';

const cartao = (x, y, rot, c, dentro = '', s = 1) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-20, -29, 40, 58, c, 5) + r(-14, -22, 28, 26, '#fffaf0', 3, 'stroke-width="2.6"') + p('M-12 13 H12 M-12 20 H7', 'none', 'stroke-width="2.8"') + dentro);
const estrela = (x, y, s, c = '#ffd34d') => g(`translate(${x} ${y}) scale(${s})`, p('M0 -14 L4 -4.500 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4.500Z', c, 'stroke-width="3"'));

export const loja = {
  loja_atendente: () => idPhoto('#3a2f5a', '#5a4a80', [
    // cabelo preso, atrás
    p('M30 50 Q18 74 28 92 Q36 98 42 88 L40 50Z M90 50 Q102 74 92 92 Q84 98 78 88 L80 50Z', '#6b2f2a'), e(60, 13, 17, 13, '#6b2f2a'), p('M50 12 Q60 5 70 12', 'none', 'stroke-width="2.6"'),
    // camisa branca, colete verde com debrum dourado
    p('M8 126 Q8 100 30 96 L46 91 H74 L90 96 Q112 100 112 126Z', '#fffaf0'), flat('M98 99 Q110 104 110 126 H98Z', '#d8d3e2'), p('M28 97 L46 91 L60 112 L74 91 L92 97 L94 126 H26Z', '#2f7f5f'), flat('M80 94 L91 98 L93 126 H78Z', '#235f47'), p('M46 92 L60 113 L74 92', 'none', 'stroke-width="7"'), p('M46 92 L60 113 L74 92', 'none', 'stroke="#ffd34d" stroke-width="3.2"'), p('M60 114 V126', 'none', 'stroke-width="2.8"'),
    // rosto
    human({ skin: '#c98a5e', dark: '#a56b43', look: false, mouth: '' }), flat('M41 73 Q46 70 50 74 Q46 78 41 73Z M79 73 Q74 70 70 74 Q74 78 79 73Z', '#e08a6a'),
    eyes(e(48, 58, 7, 8, '#fff') + e(72, 58, 7, 8, '#fff') + dot(49, 59, 3.8, '#3f7a4f') + dot(71, 59, 3.8, '#3f7a4f') + dot(49, 59, 2) + dot(71, 59, 2)), p('M39 56 Q46 47 56 53 M81 56 Q74 47 64 53', 'none', 'stroke-width="3.8"'), p('M39 56 L35 53 M81 56 L85 53', 'none', 'stroke-width="3"'), p('M40 45 Q47 40 54 43 M66 42 Q74 38 81 44', 'none', 'stroke="#6b2f2a" stroke-width="3.6"'),
    p('M49 78 Q60 88 73 76', 'none', 'stroke-width="3.4"'), p('M54 82 Q61 86 68 81', 'none', 'stroke="#c2314f" stroke-width="2.6"'),
    // franja e boina com a moeda da guilda
    p('M33 54 Q30 26 60 23 Q90 26 87 54 Q82 42 72 37 Q56 47 40 40 Q35 45 33 54Z', '#8a3f34'), p('M30 34 Q24 10 62 10 Q100 10 95 30 Q78 24 62 28 Q44 30 30 34Z', '#2f7f5f'), p('M29 36 Q44 28 62 28 Q80 24 96 32 L95 39 Q78 31 62 35 Q44 36 31 42Z', '#ffd34d', 'stroke-width="3"'), e(78, 20, 7.5, 7.5, '#ffd34d', 'stroke-width="2.8"'), p('M78 15.500 L79.500 18.700 L83 19 L80.400 21.400 L81.200 24.800 L78 23 L74.800 24.800 L75.600 21.400 L73 19 L76.500 18.700Z', '#2f7f5f', 'stroke-width="1.4"'),
    dot(35, 72, 3, '#ffd34d'), dot(85, 72, 3, '#ffd34d'),
    // laço, brasão e crachá
    p('M60 98 Q48 90 46 98 Q46 106 60 101 Q74 106 74 98 Q72 90 60 98Z', '#e23b4e', 'stroke-width="2.8"'), e(60, 99.500, 4, 4, '#a8203a', 'stroke-width="2.4"'),
    p('M36 106 H48 V113 Q46 119 42 121 Q38 119 36 113Z', '#ffd34d', 'stroke-width="2.6"'), dot(42, 112, 2.2, '#2f7f5f'), r(71, 108, 20, 11, '#fffaf0', 2, 'stroke-width="2.4"'), p('M75 112 H87 M75 115.500 H83', 'none', 'stroke-width="1.8"'),
  ].join('')),
  loja_escuro: () => prop('#2c2450', '#3b3168', [cartao(42, 62, -14, '#8a5fc4', '', 1.15), g('translate(72 60) rotate(9) scale(1.25)', r(-20, -29, 40, 58, '#c2314f', 5) + r(-15, -24, 30, 48, '#e0476a', 3, 'stroke-width="2.4"') + text(0, 13, 36, '?', '#fffaf0')), estrela(102, 22, .7), estrela(18, 24, .5, '#fff')].join('')),
  loja_remover: () => prop('#8c2f3a', '#a63c48', [cartao(60, 46, 8, '#f4be3f', '', 1.05), p('M20 66 H100 L92 116 H28Z', '#8d98b0'), flat('M84 68 H98 L91 114 H78Z', '#6b7590'), p('M14 58 H106 V70 H14Z', '#c4ccdc'), p('M42 78 L45 108 M60 78 V108 M78 78 L75 108', 'none', 'stroke-width="3.4"'), p('M22 50 L12 40 M98 50 L108 40 M60 8 V2', 'none', 'stroke="#fff" stroke-width="4.4"')].join('')),
  loja_marmita: () => prop('#2f7f72', '#419a8a', [
    p('M40 28 Q34 20 40 12 M60 26 Q54 16 60 6 M80 28 Q74 20 80 12', 'none', 'stroke="#fff" stroke-width="4.6"'), p('M12 60 H108 V98 Q108 110 96 110 H24 Q12 110 12 98Z', '#c4ccdc'), flat('M92 62 H106 V98 Q106 108 96 108 H84 Q94 90 92 62Z', '#98a3ba'),
    p('M14 58 Q18 38 34 42 Q44 28 58 38 Q72 28 82 40 Q100 36 106 58Z', '#fffaf0'), p('M22 58 Q30 44 46 50 Q54 58 50 62 H22Z', '#8a4f2f'), e(88, 52, 14, 8, '#ffd34d', 'stroke-width="3"'), p('M54 50 Q62 42 70 50 Q66 60 58 58Z', '#5fbf4f', 'stroke-width="2.8"'), r(6, 56, 108, 11, '#e6ecf7', 4),
    p('M60 101 Q44 90 46 81 Q50 73 60 81 Q70 73 74 81 Q76 90 60 101Z', '#e23b4e'),
  ].join('')),
  loja_vitrine: () => prop('#3a60bd', '#4c74d4', [r(8, 22, 104, 82, '#d9f5ff', 5), cartao(32, 66, -7, '#f4be3f', '', .8), cartao(60, 64, 0, '#8fd0b2', '', .88), cartao(88, 66, 7, '#e87fa8', '', .8), p('M16 92 L40 28 M26 98 L50 28', 'none', 'stroke="#fff" stroke-width="5" opacity=".75"'), r(4, 98, 112, 14, '#a8673c', 3), p('M4 10 H116 V24 Q109 34 102 24 Q95 34 88 24 Q81 34 74 24 Q67 34 60 24 Q53 34 46 24 Q39 34 32 24 Q25 34 18 24 Q11 34 4 24Z', '#e23b4e')].join('')),
  loja_xerox: () => prop('#5a4a80', '#6c5a96', [
    cartao(60, 28, 0, '#f4be3f', '', .8), r(10, 44, 100, 46, '#c4ccdc', 6), flat('M94 46 H108 V88 H88 Q98 70 94 46Z', '#98a3ba'), r(20, 38, 80, 12, '#8d98b0', 3), eyes(e(38, 64, 8, 8.500, '#fff') + e(66, 64, 8, 8.500, '#fff') + dot(40, 66, 3.400) + dot(64, 66, 3.400)), p('M28 53 L45 57 M76 53 L59 57', 'none', 'stroke-width="3.400"'), dot(90, 58, 3.600, '#5fbf4f'), dot(90, 69, 3.600, '#e23b4e'),
    r(22, 80, 76, 9, INK, 2), g('translate(60 100)', r(-26, -14, 52, 36, '#f4be3f', 3) + r(-19, -9, 38, 14, '#fffaf0', 2, 'stroke-width="2.6"') + p('M-14 13 H14', 'none', 'stroke-width="2.8"')), estrela(108, 26, .6, '#8dffea'), estrela(14, 26, .5, '#fff'),
  ].join('')),
  loja_passiva: () => prop('#a8622f', '#c27a40', [
    p('M24 46 Q34 14 68 18 L66 6 L92 26 L70 46 L69 34 Q46 32 40 50Z', '#8dffc0'), p('M96 74 Q86 106 52 102 L54 114 L28 94 L50 74 L51 86 Q74 88 80 70Z', '#8dffc0'),
    e(32, 72, 22, 22, '#e0a63a'), p('M36 58 L24 74 H32 L28 87 L42 69 H33Z', '#fffaf0', 'stroke-width="2.600"'), e(88, 50, 22, 22, '#8a5fc4'), p('M88 62 Q74 52 76 45 Q80 38 88 45 Q96 38 100 45 Q102 52 88 62Z', '#ff8ab8', 'stroke-width="2.600"'),
  ].join('')),
  loja_especial: () => prop('#1f1a38', '#2e2752', [
    p('M60 -10 L104 78 H16Z', '#ffe46b', 'stroke="none" opacity=".28"'), g('translate(60 48) scale(1.2)', r(-20, -29, 40, 58, '#ffd34d', 5) + r(-14, -23, 28, 46, '#fff3c8', 3, 'stroke-width="2.6"') + estrela(0, 0, 1, '#ff8a4f')), r(0, 84, 120, 40, '#7d4527', 0), r(-4, 78, 128, 14, '#a8673c', 3), p('M10 104 H50 M70 112 H110', 'none', 'stroke-width="3"'),
    p('M22 92 V74 Q22 66 30 67 Q36 68 35 76 V82 M98 92 V74 Q98 66 90 67 Q84 68 85 76 V82', '#8dffc0'), estrela(102, 20, .6, '#fff'), estrela(18, 26, .5, '#fff'),
  ].join('')),
};
