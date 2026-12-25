import { dot, e, eyes, flat, g, INK, mugshot, p, prop, r, text } from './../shared.js';

// Cabeça de rato de frente, com o focinho apontando para baixo.
function head({ fur, dark, mood = 'bravo', iris = '#fff', tooth = '#fffbe8', ears = true }) {
  const look = {
    bravo: p('M36 46 L53 53 M84 46 L67 53', 'none', 'stroke-width="5"'),
    medo: p('M36 48 L50 43 M84 48 L70 43', 'none', 'stroke-width="4"'),
    tedio: '',
  }[mood];
  return [
    ears ? e(27, 34, 18, 18, fur) + e(28, 36, 10, 10, '#f0a0a5', 'stroke="none"') + e(93, 34, 18, 18, fur) + e(92, 36, 10, 10, '#f0a0a5', 'stroke="none"') : '',
    p('M30 48 Q32 28 60 28 Q88 28 90 48 Q90 66 74 80 Q66 90 60 90 Q54 90 46 80 Q30 66 30 48Z', fur),
    flat('M88 48 Q88 66 73 78 Q66 88 60 88 Q74 70 72 32 Q88 34 88 48Z', dark),
    eyes(e(46, 57, 7.5, 8, iris) + e(74, 57, 7.5, 8, iris) + dot(48, 59, 3.3) + dot(72, 59, 3.3) + (mood === 'tedio' ? p('M37 55 H54 M66 55 H83', 'none', 'stroke-width="4.5"') : '')), look,
    p('M44 78 L22 72 M44 82 L20 84 M76 78 L98 72 M76 82 L100 84', 'none', 'stroke-width="2"'),
    p('M55 86 L65 86 L64 97 L56 97Z', tooth, 'stroke-width="2.6"'), p('M60 87 V97', 'none', 'stroke-width="2"'),
    e(60, 80, 8, 6.500, '#ff8fa3'), dot(57.500, 78, 1.8, '#fff'),
  ].join('');
}

export const ratos = {
  heroi_ratos: () => mugshot('#4a2b45', '#6a3f60', [
    p('M4 124 Q8 94 40 88 L80 88 Q112 94 116 124Z', '#8e1f45'), p('M36 88 Q60 104 84 88 L94 98 Q60 122 26 98Z', '#fff4e0'), dot(44, 102, 2.5), dot(60, 107, 2.5), dot(76, 102, 2.5),
    head({ fur: '#8c8798', dark: '#6a6478', mood: 'tedio', iris: '#ffe98a' }),
    p('M50 95 Q60 101 70 95', 'none', 'stroke-width="2.6"'),
    e(74, 57, 12, 12.500, 'none', 'stroke="#ffd34d" stroke-width="3.5"'), p('M85 62 Q94 76 90 92', 'none', 'stroke="#ffd34d" stroke-width="2.4"'),
    g('rotate(-7 60 22)', p('M34 34 L28 6 L44 17 L60 0 L76 17 L92 6 L86 34 Q60 26 34 34Z', '#ffd34d') + flat('M84 32 L89 12 L76 20 L74 29Z', '#d99a1c') + p('M50 19 L74 24 L52 29Z', '#fff0a6', 'stroke-width="2.4"') + dot(28, 6, 4, '#ff4f8b') + dot(92, 6, 4, '#59f0d0')),
    p('M100 78 V122', 'none', 'stroke="#a5703f" stroke-width="7"'), p('M84 78 Q86 58 100 58 Q114 58 116 78Z', '#d8344a'),
  ].join('')),
  rato: () => mugshot('#6f7f63', '#8a9b7c', [
    p('M18 124 Q20 98 42 90 L78 90 Q100 98 102 124Z', '#3b3553'), p('M50 94 V112 M70 94 V112', 'none', 'stroke="#fff" stroke-width="2.6"'),
    head({ fur: '#9b8f86', dark: '#776b63' }),
    p('M54 30 L48 8 L58 18 L62 2 L66 18 L76 9 L68 30Z', '#59f0a0'), dot(101, 44, 3, '#ffd34d'),
  ].join('')),
  ratazana: () => mugshot('#7a5a41', '#96735a', [
    p('M4 124 Q8 92 40 86 L80 86 Q112 92 116 124Z', '#6b4630'), p('M34 92 L48 122 M86 92 L72 122', 'none', 'stroke="#2c1d3a" stroke-width="6"'),
    head({ fur: '#a06a45', dark: '#7a4b2d', iris: '#ffdf6b', tooth: '#ffd34d' }),
    p('M104 22 L94 30 L106 34 L111 30Z', '#7a5a41'), p('M34 44 L88 62', 'none', 'stroke-width="4"'), e(74, 57, 11, 11, INK), p('M38 66 L50 74 M40 73 L48 67', 'none', 'stroke="#f3c0a0" stroke-width="2.6"'),
  ].join('')),
  guardarato: () => mugshot('#50627e', '#6b7f9e', [
    p('M108 0 V124', 'none', 'stroke="#a5703f" stroke-width="7"'), p('M97 34 L119 34 L122 6 L94 6Z', '#e8c25a'), p('M101 32 V10 M108 32 V8 M115 32 V10', 'none', 'stroke-width="2"'),
    p('M8 124 Q10 94 40 88 L80 88 Q104 94 106 124Z', '#4668b0'), p('M60 92 L72 98 L69 114 L60 121 L51 114 L48 98Z', '#ffd34d'), text(60, 112, 13, 'G'),
    head({ fur: '#b0a7b5', dark: '#877d8f', mood: 'bravo' }),
    p('M26 42 Q26 10 60 10 Q94 10 94 42Z', '#a9b3c4'), flat('M92 40 Q92 16 68 12 Q80 24 79 40Z', '#7f8a9f'), p('M18 42 H102', 'none', 'stroke-width="7"'), p('M20 42 H100', 'none', 'stroke="#c8d0dd" stroke-width="3"'),
    [38, 50, 62, 74].map(x => dot(x, 24, 2.4) + dot(x + 6, 33, 2.4)).join(''), p('M94 28 H112', 'none', 'stroke-width="7"'),
  ].join('')),
  ratazana_real: () => mugshot('#3f1f45', '#5a2f60', g('translate(6 12) scale(.9)', [
    p('M-4 126 Q2 90 38 84 L82 84 Q118 90 124 126Z', '#6b2fa0'), p('M30 86 Q60 104 90 86 L104 100 Q60 130 16 100Z', '#fff4e0'), dot(34, 101, 2.6), dot(48, 108, 2.6), dot(72, 108, 2.6), dot(86, 101, 2.6),
    head({ fur: '#5f5468', dark: '#433a4c', iris: '#ff6a4d', tooth: '#ffd34d' }), p('M16 18 L25 27 L12 32', '#5a2f60'),
    p('M66 44 L84 72 M70 58 L80 52', 'none', 'stroke="#f3a0a5" stroke-width="3"'), p('M40 88 L44 99 L49 90 M80 88 L76 99 L71 90', '#fffbe8', 'stroke-width="2.6"'),
    p('M30 32 L20 -4 L42 12 L60 -10 L78 12 L100 -4 L90 32 Q60 22 30 32Z', '#ffd34d') + flat('M88 30 L96 4 L80 16 L77 27Z', '#d99a1c') + e(60, 14, 6, 7, '#e23b4e', 'stroke-width="2.6"') + dot(38, 20, 3.4, '#59f0d0') + dot(82, 20, 3.4, '#59f0d0'),
  ].join(''))),
  rato_ficha: () => mugshot('#8a6d8f', '#a588aa', g('translate(12 18) scale(.8)', p('M22 130 Q26 98 44 90 L76 90 Q94 98 98 130Z', '#cfc6d6') + head({ fur: '#cfc6d6', dark: '#a89db3', mood: 'medo' }))),
  ninhada: () => prop('#8a5a1c', '#a8742c', [
    p('M6 104 L30 58 L112 78 L112 112 L6 112Z', '#ffcf4a'), p('M6 104 L112 90', 'none'), e(38, 84, 7, 5, '#d99a1c'), e(92, 104, 8, 5, '#d99a1c'), e(50, 106, 6, 4, '#d99a1c'),
    g('translate(4 20) scale(.44)', head({ fur: '#9b8f86', dark: '#776b63' })), g('translate(62 24) scale(.44)', head({ fur: '#cfc6d6', dark: '#a89db3', mood: 'medo' })), g('translate(30 2) scale(.52)', head({ fur: '#a06a45', dark: '#7a4b2d' })),
  ].join('')),
};
