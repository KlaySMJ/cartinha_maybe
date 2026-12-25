import { dot, e, eyes, flat, g, INK, mugshot, p, prop, r, text } from '../shared.js';
import { wolf } from './bases.js';
const grey = { fur: '#8b93a8', dark: '#687088', muzzle: '#dfe3ec' };
const body = (c, chest) => p('M12 124 Q14 94 40 86 H80 Q106 94 108 124Z', c) + p('M42 88 L50 108 L54 98 L60 116 L66 98 L70 108 L78 88Z', chest);
// Rosto de "chad", do Alfa da Matilha e das criaturas dele: maxilar quadrado, queixo partido, barba e olhar semicerrado.
const rostoChad = ({ fur, dark, muzzle, beard, iris, brow = INK }) => [
  p('M34 26 H86 L89 47 L94 55 L91 65 L96 86 L85 100 H35 L24 86 L29 65 L26 55 L31 47Z', fur),
  flat('M86 28 L87.500 47 L92.500 55 L89.500 65 L94.500 85.500 L84 98.500 H70 L83 84 L79 62 L83 50 L79 28Z', dark), flat('M31 64 L46 73 L39 85Z', dark),
  p('M51 54 H69 L74 69 L84 80 L79 98 H41 L36 80 L46 69Z', muzzle), flat('M38 81 L46 77 H74 L82 81 L77.500 96.500 H42.500Z', beard),
  p('M50 60 Q60 55 70 60 L67 67 Q60 71 53 67Z', INK), dot(57, 61, 1.8, '#fff'), p('M60 69 V74', 'none', 'stroke-width="2.800"'),
  p('M45 78 Q60 81 72 77 L78 71', 'none'), flat('M67 79 L73 77 L72 84.500Z', '#fff'), p('M53 85 H67', 'none', 'stroke-width="2"'), p('M60 90 V96', 'none', 'stroke-width="2.800"'),
  eyes(p('M37 50 H54 L51 56 Q44 58 39 55Z M83 50 H66 L69 56 Q76 58 81 55Z', '#fff', 'stroke-width="2.400"') + dot(48, 52.500, 3, iris) + dot(72, 52.500, 3, iris) + dot(48, 52.500, 1.500) + dot(72, 52.500, 1.500)),
  p('M34 44 L55 47 L55 51 L35 49.500Z M86 44 L65 47 L65 51 L85 49.500Z', brow, 'stroke-width="2"'),
].join('');
const orelhas = c => p('M31 40 L23 6 L50 24Z', c) + flat('M33 32 L28 15 L42 25Z', '#e79a9a') + p('M89 40 L97 6 L70 24Z', c) + flat('M87 32 L92 15 L78 25Z', '#e79a9a');
// Tronco de academia: trapézio, ombros redondos e regata.
const tronco = (c, d, regata) => p('M-8 124 Q-8 100 12 97 L30 86 H90 L108 97 Q128 100 128 124Z', c) + flat('M90 88 L107 98 Q126 102 126 123 H96Z', d) + p('M30 94 Q40 112 38 124 H82 Q80 112 90 94 L80 94 Q76 112 60 112 Q44 112 40 94Z', regata) + p('M14 108 Q22 113 21 124 M106 108 Q98 113 99 124', 'none', 'stroke-width="2.800"');
const corrente = p('M38 98 Q60 121 82 98', 'none', 'stroke-width="7"') + p('M38 98 Q60 121 82 98', 'none', 'stroke="#ffd34d" stroke-width="3.500"');
export const lobos = {
  heroi_lobo: () => mugshot('#33405e', '#4a5a80', [body('#3b3553', '#dfe3ec'), wolf({ ...grey, mood: 'medo', fangs: false }), p('M30 34 Q36 14 64 18 Q88 22 92 40 Q80 34 70 38 L62 62 Q50 60 40 68 Q38 46 30 34Z', '#241a3a'), flat('M44 26 Q56 22 64 26 Q58 40 52 52 Q50 36 44 26Z', '#ff4f8b'), p('M16 52 Q14 4 60 4 Q106 4 104 52', 'none', 'stroke-width="9"'), p('M16 50 Q14 4 60 4 Q106 4 104 50', 'none', 'stroke="#59f0d0" stroke-width="3.500"'), r(6, 46, 18, 26, '#59f0d0', 7), r(96, 46, 18, 26, '#59f0d0', 7), p('M82 64 Q78 72 82 75 Q87 72 82 64Z', '#8fdcff', 'stroke-width="2"')].join('')),
  // O "chad" da matilha: queixo quadrado, olhar semicerrado e topete. A cabeça é própria, não usa o lobo-base.
  heroi_alfa: () => mugshot('#5e2230', '#7f3344', [
    // Pescoço mais largo que a cabeça, ombros e camisa aberta no peito
    p('M-6 124 Q-6 104 10 98 L32 88 H88 L110 98 Q126 104 126 124Z', '#27304f'), p('M30 78 L24 96 L42 108 H78 L96 96 L90 78Z', '#4a4560'), flat('M74 84 H89 L94 95 L78 106 H70Z', '#332f47'),
    p('M36 96 L60 124 L84 96 L92 104 L82 124 H38 L28 104Z', '#fff'), p('M40 100 L60 124 L80 100 Q60 108 40 100Z', '#b9a9a0'), p('M60 106 V122', 'none', 'stroke-width="2.4"'),
    p('M38 98 Q60 121 82 98', 'none', 'stroke-width="7"'), p('M38 98 Q60 121 82 98', 'none', 'stroke="#ffd34d" stroke-width="3.500"'),
    // Orelhas
    p('M31 40 L23 6 L50 24Z', '#4a4560'), flat('M33 32 L28 15 L42 25Z', '#e79a9a'), p('M89 40 L97 6 L70 24Z', '#4a4560'), flat('M87 32 L92 15 L78 25Z', '#e79a9a'),
    rostoChad({ fur: '#4a4560', dark: '#332f47', muzzle: '#b9a9a0', beard: '#85788a', iris: '#ff6b5e' }),
    // Topete
    p('M32 36 Q26 16 46 8 Q70 -2 92 12 Q88 14 90 20 Q92 28 87 36 Q82 27 72 27 Q50 30 40 27 Q35 30 32 36Z', '#ffcb45'), flat('M86 31 Q88 24 86 17 Q74 26 54 26.500 Q78 24 88 33Z', '#e09a2c'), p('M42 20 Q56 9 76 11 M52 23 Q66 16 82 17', 'none', 'stroke="#e09a2c" stroke-width="2.600"'),
    // Brilho no maxilar
    p('M106 66 Q107 75 115 76 Q107 77 106 86 Q105 77 97 76 Q105 75 106 66Z', '#fff', 'stroke-width="2.400"'),
  ].join('')),
  filhote: () => mugshot('#5f7a9a', '#7a96b8', g('translate(10 16) scale(.84)', body('#a9a0b8', '#fff') + wolf({ fur: '#b5abc4', dark: '#9187a3', muzzle: '#fff', mood: 'medo', iris: '#fff', fangs: false }) + e(60, 84, 13, 10, '#ff8fb5') + e(60, 84, 6, 5, '#fff') + p('M34 100 Q60 112 86 100', 'none', 'stroke="#e23b4e" stroke-width="7"') + e(60, 110, 7, 7, '#ffd34d'))),
  lobocinza: () => mugshot('#4a566e', '#61708c', [body('#6b7389', '#dfe3ec'), wolf(grey), p('M36 98 Q60 114 84 98', 'none', 'stroke-width="10"'), p('M36 98 Q60 114 84 98', 'none', 'stroke="#a5703f" stroke-width="5"'), g('rotate(-4 60 113)', r(38, 104, 44, 16, '#ffd34d', 3) + text(60, 116, 11, 'SEM DONO', INK, '', 38)), p('M84 36 L92 48 M89 33 L97 45', 'none', 'stroke="#e79a9a" stroke-width="2.600"')].join('')),
  lobo_bolsa: () => mugshot('#2f5a4a', '#3d725e', [p('M4 104 L22 86 L34 96 L58 60 L72 70 L112 14', 'none', 'stroke="#59f0a0" stroke-width="5"'), p('M98 14 H114 V30', 'none', 'stroke="#59f0a0" stroke-width="5"'), g('translate(8 14) scale(.87)', [p('M8 128 Q10 96 38 88 H82 Q110 96 112 128Z', '#2f3a5f'), p('M42 88 L60 122 L78 88Z', '#fffaf0'), p('M54 98 H66 L64 106 L69 126 H51 L56 106Z', '#e23b4e'), wolf({ ...grey, brow: INK }), p('M36 24 Q60 2 84 24 Q72 18 60 22 Q48 18 36 24Z', '#4a5068'), r(30, 44, 25, 18, 'none', 3, 'stroke="#ffd34d" stroke-width="4"'), r(65, 44, 25, 18, 'none', 3, 'stroke="#ffd34d" stroke-width="4"'), p('M55 50 H65', 'none', 'stroke="#ffd34d" stroke-width="4"')].join('')), e(100, 92, 14, 14, '#ffd34d'), text(100, 99, 19, '$', INK)].join('')),
  loboveloz: () => mugshot('#a55a24', '#c4742f', [p('M0 26 H14 M0 50 H8 M0 92 H16', 'none', 'stroke="#fff" stroke-width="4"'), body('#7a5038', '#f1dcb8'), p('M40 92 Q14 84 2 98 L8 106 Q24 100 44 104Z', '#e23b4e'), wolf({ fur: '#b9784a', dark: '#92552d', muzzle: '#f1dcb8' }), p('M24 44 Q60 26 96 44 L96 50 Q60 34 24 50Z', INK), r(29, 43, 28, 21, '#8fdcff', 9), r(63, 43, 28, 21, '#8fdcff', 9), dot(45, 55, 4), dot(75, 55, 4), p('M57 52 H63'), p('M34 48 L40 46 M68 48 L74 46', 'none', 'stroke="#fff"')].join('')),
  uivo: () => prop('#1f2650', '#2c3569', [e(66, 46, 40, 40, '#ffe9a3'), dot(80, 32, 7, '#e8c86a'), dot(56, 60, 5, '#e8c86a'), dot(84, 60, 4, '#e8c86a'), p('M20 122 Q24 86 42 74 L36 52 L48 58 L70 26 L74 40 Q70 58 62 66 L70 84 Q74 104 78 122Z', '#4a4560'), p('M56 50 L62 48', 'none', 'stroke="#fff"'), p('M82 22 Q90 18 92 10 M90 32 Q100 28 104 18', 'none', 'stroke="#59f0d0" stroke-width="4"')].join('')),
  // Versões da luta do Alfa. O Filhote e o Lobo Cinzento normais continuam na luta do Lobo Solitário.
  filhote_chad: () => mugshot('#5f7a9a', '#7a96b8', [
    g('translate(12 24) scale(.8)', tronco('#a9a0b8', '#9187a3', '#8fdcff') + corrente),
    g('translate(9 17) scale(.85)', orelhas('#b5abc4') + rostoChad({ fur: '#b5abc4', dark: '#9187a3', muzzle: '#fff', beard: '#d3cbdc', iris: '#6fb6e8' }) + p('M48 28 Q46 12 60 10 Q76 10 72 22 Q68 28 62 22', 'none', 'stroke-width="9"') + p('M48 28 Q46 12 60 10 Q76 10 72 22 Q68 28 62 22', 'none', 'stroke="#8a6a4a" stroke-width="4"')),
    // Chupeta pendurada na corrente
    e(60, 113, 11, 6.500, '#ff8fb5'), e(60, 113, 4, 3, '#fff', 'stroke-width="2"'),
  ].join('')),
  lobocinza_chad: () => mugshot('#4a566e', '#61708c', [
    tronco('#7b849b', '#687088', '#dfe3ec'), orelhas('#8b93a8'), rostoChad({ fur: '#8b93a8', dark: '#687088', muzzle: '#dfe3ec', beard: '#a4abbd', iris: '#ffd34d' }),
    p('M36 28 L38 14 L46 20 L52 9 L60 18 L68 9 L74 20 L82 14 L84 28Z', '#dfe3ec'), p('M32 27 Q60 21 88 27 L89 38 Q60 32 31 38Z', '#e23b4e'), p('M37 31 Q60 26 83 31', 'none', 'stroke="#fff" stroke-width="2.200"'),
    g('rotate(-3 60 113)', r(38, 106, 44, 15, '#ffd34d', 3) + text(60, 117.500, 11, 'SEM DONO', INK, '', 38)),
  ].join('')),
  rastreador: () => mugshot('#5a7050', '#728a66', [
    tronco('#b9793f', '#96602f', '#3f5f8a'), rostoChad({ fur: '#c98a4b', dark: '#a0662f', muzzle: '#fbe6c4', beard: '#d3a878', iris: '#59c08a', brow: '#4a2a1a' }),
    p('M36 28 Q12 30 8 62 Q8 84 18 86 Q30 82 32 48Z M84 28 Q108 30 112 62 Q112 84 102 86 Q90 82 88 48Z', '#7a4526'),
    p('M33 32 Q34 12 60 12 Q86 12 87 32 Q60 25 33 32Z', '#3f5f8a'), p('M33 32 Q60 25 87 32 L93 39 Q60 31 27 39Z', '#2d4668'), text(60, 25, 9, 'FARO', '#fff', '', 22),
    e(74, 53, 13, 12, '#d8f3ff', 'fill-opacity=".4" stroke-width="4"'), p('M84 62 L98 76', 'none', 'stroke-width="7"'),
    r(42, 105, 36, 14, INK, 4), text(60, 116, 11, 'GPS ON', '#59f0a0', '', 28),
  ].join('')),
  filhote_alfa: () => lobos.filhote_chad(),
  loba_alfa: () => mugshot('#5a2a5e', '#743d79', [
    p('M8 124 Q10 98 38 88 H82 Q110 98 112 124Z', '#e8547a'), p('M42 88 Q60 108 78 88 L74 98 Q60 112 46 98Z', '#dcc6cf'), orelhas('#8a6a86'), p('M92 12 L99 26 M90 18 L96 14', 'none', 'stroke="#ffd34d" stroke-width="3.4"'),
    p('M32 46 Q34 24 60 24 Q86 24 88 46 L96 64 L88 70 L84 82 L72 96 H48 L36 82 L32 70 L24 64Z', '#8a6a86'), flat('M86 46 L93 63 L86 69 L82 81 L71 94 H62 Q82 74 76 28 Q86 34 86 46Z', '#6b4e68'), p('M46 66 Q60 54 74 66 L70 86 Q60 96 50 86Z', '#eadbe2'), p('M52 63 Q60 58 68 63 Q66 71 60 72 Q54 71 52 63Z', INK), dot(57, 64, 1.8, '#fff'),
    p('M49 80 Q60 88 71 78'), flat('M66 82 L71 79 L70 87Z', '#fff'), eyes(p('M35 54 Q44 44 54 55 Q44 62 35 54Z M85 54 Q76 44 66 55 Q76 62 85 54Z', '#ffe98a', 'stroke-width="2.6"') + dot(46, 54, 3) + dot(74, 54, 3)), p('M35 54 L29 49 M38 49 L33 43 M85 54 L91 49 M82 49 L87 43', 'none', 'stroke-width="2.8"'), p('M36 42 L53 46 M84 42 L67 46', 'none', 'stroke-width="4.5"'),
    p('M36 32 Q40 6 66 8 Q88 10 86 34 Q78 22 64 24 Q52 40 36 32Z', '#f4e6d2'), flat('M84 30 Q82 14 66 11 Q74 18 74 23 Q80 24 84 30Z', '#cdb48f'), corrente, e(60, 115, 6.5, 6.5, '#ffd34d', 'stroke-width="2.6"'),
  ].join('')),
  pretreino: () => prop('#8a1f3a', '#a62c4a', [p('M34 34 H86 L80 116 H40Z', '#59f0a0'), flat('M84 35 L79 115 H64 Q76 80 72 35Z', '#2fbf77'), p('M30 22 H90 V36 H30Z', INK), p('M52 22 V10 H68 V22Z', '#4a4560'), r(38, 58, 44, 34, '#fff', 3), text(60, 73, 13, 'PRÉ', '#e23b4e', '', 26), text(60, 87, 12, 'TREINO', INK, '', 36), p('M16 30 L26 38 M8 58 H20 M14 88 L25 80 M104 30 L94 38 M112 58 H100 M106 88 L95 80', 'none', 'stroke="#ffd34d" stroke-width="5"'), p('M42 44 V52 M50 42 V52', 'none', 'stroke="#d8ffe8" stroke-width="3.4"')].join('')),
  loboalfa: () => mugshot('#3a1f2b', '#55303f', [
    p('M-8 124 Q-10 92 14 88 L34 78 H86 L106 88 Q130 92 128 124Z', '#332f47'), p('M2 104 L16 88 L22 102 L36 90 L44 108 L60 98 L76 108 L84 90 L98 102 L104 88 L118 104', '#4a4560'), corrente,
    g('translate(-6.600 -4) scale(1.11 1.06)', orelhas('#4a4560') + rostoChad({ fur: '#4a4560', dark: '#332f47', muzzle: '#8d8499', beard: '#5c5470', iris: '#ff4f4f' }) + p('M40 30 L46 10 L53 22 L60 4 L67 22 L74 10 L80 30 Q60 22 40 30Z', '#e23b4e') + flat('M46 79 L52 80 L48 87Z', '#fff') + p('M76 38 L84 66', 'none', 'stroke="#e79a9a" stroke-width="3"')),
  ].join('')),
};
