// Rodolf e a horda (rodada 10). A pedido de K, nada de piada: olhar fechado, cores escuras e armadura.
import { dot, e, eyes, flat, g, INK, mugshot, p, prop, r } from '../shared.js';

// Tudo dentro de uma função, para os nomes curtos não se misturarem com os dos outros desenhos.
export const rodolfArte = (() => {
const L = 'none', risco = (d, w = 3) => p(d, L, `stroke-width="${w}"`), luz = (d, c = '#fff3c8', w = 4) => p(d, L, `stroke="${c}" stroke-width="${w}"`), fio = (d, c, w = 5) => risco(d, w + 6) + luz(d, c, w);
const FERRO = '#4a4a66', FERRO2 = '#33334c', OURO = '#d9a53a', OURO2 = '#a8752a', SANGUE = '#8f2436', SANGUE2 = '#651a2c', PRESA = '#f3e6c8';
const fundo = body => mugshot('#2e2438', '#3a2e46', body), fogo = body => prop('#3a2030', '#4c2a3a', body);
const espelha = d => d + g('translate(120 0) scale(-1 1)', d);
// Cabeça de orc: focinho de porco, presas para cima e olhos pequenos sob a testa.
const orc = ({ pele = '#74845a', escura = '#53633f', focinho = '#a08c68', olho = '#ffb02e', presa = 1, orelha = true, cicatriz = '' } = {}) => [
  orelha ? espelha(p('M32 44 L6 30 L12 56 L30 64Z', pele) + flat('M28 48 L13 38 L17 53 L28 58Z', escura)) : '',
  p('M28 50 Q28 22 60 20 Q92 22 92 50 L97 72 Q92 96 60 98 Q28 96 23 72Z', pele), flat('M90 50 L95 72 Q90 93 64 96 Q86 76 78 25 Q90 32 90 50Z', escura),
  eyes(espelha(p('M34 48 L56 56 L51 63 Q38 62 34 48Z', INK) + e(46, 57, 3.6, 3.2, olho, 'stroke="none"'))), espelha(p('M29 42 L58 54 L57 45 L35 32Z', escura)),
  p('M42 68 Q44 58 60 58 Q76 58 78 68 Q79 82 60 83 Q41 82 42 68Z', focinho), e(53, 71, 3.6, 5, INK, 'stroke="none"'), e(67, 71, 3.6, 5, INK, 'stroke="none"'),
  risco('M38 89 Q60 95 82 89'), espelha(g(`translate(39 90) scale(${presa}) translate(-39 -90)`, p('M34 91 Q27 76 33 62 Q42 74 46 90Z', PRESA))), cicatriz,
].join('');
const corpo = (c = FERRO, c2 = FERRO2) => p('M6 124 Q10 96 36 88 H84 Q110 96 114 124Z', c) + flat('M112 124 Q108 98 84 90 L78 124Z', c2);
const ombreira = (c = FERRO, c2 = FERRO2) => espelha(p('M2 112 Q2 88 26 86 Q40 90 38 108 Q20 118 2 112Z', c) + p('M8 90 L2 72 L20 86Z M22 86 L22 68 L34 88Z', PRESA, 'stroke-width="2.6"')) + flat('M118 110 Q116 92 98 89 Q108 100 104 114Z', c2);
const elmo = (c = FERRO, c2 = FERRO2) => p('M26 48 Q24 12 60 10 Q96 12 94 48 L78 40 L64 46 V60 H56 V46 L42 40Z', c) + flat('M92 46 Q92 18 70 12 Q82 26 80 39Z', c2);
const crina = (c = '#a8321f', c2 = '#7a2118') => p('M20 52 Q8 20 34 8 Q46 -6 62 2 Q82 -8 92 10 Q114 22 100 54 Q98 74 106 88 Q92 82 88 60 Q88 34 60 32 Q32 34 32 60 Q28 82 14 88 Q22 72 20 52Z', c) + flat('M98 52 Q96 72 102 84 Q92 78 90 58 Q92 34 72 20 Q98 22 98 52Z', c2);
const coroa = (q = '') => p('M34 26 L28 -2 L44 12 L60 -10 L76 12 L92 -2 L86 26 Q60 16 34 26Z', OURO) + flat('M84 24 L89 4 L77 15 L62 -4 V17 Q74 18 84 24Z', OURO2) + p('M60 2 L66 10 L60 18 L54 10Z', '#c8283c', 'stroke-width="2.6"') + q;
const lamina = p('M52 84 L48 22 L60 -4 L72 22 L68 84Z', '#8a8fa8') + flat('M70 23 L66 82 H61 V0Z', '#5c607a') + luz('M55 26 L57 76', '#c8283c', 3) + p('M26 78 L36 88 H84 L94 78 L90 96 H30Z', OURO2) + r(54, 95, 12, 22, '#4a2030', 3) + p('M60 114 L68 121 L60 128 L52 121Z', '#c8283c');
const tridente = risco('M60 30 V126', 14) + luz('M60 34 V124', '#6a3a3a', 7) + p('M54 50 Q28 48 28 18 L22 22 L30 -2 L40 20 L35 19 Q36 36 54 38 V10 L48 12 L60 -14 L72 12 L66 10 V38 Q84 36 85 19 L80 20 L90 -2 L98 22 L92 18 Q92 48 66 50Z', OURO) + flat('M66 48 Q88 46 89 20 L93 16 L90 4 L83 17 L88 18 Q88 38 66 41Z', OURO2) + r(52, 48, 16, 9, '#c8283c', 3);
const machado = risco('M30 122 L78 18', 13) + luz('M31 120 L77 20', '#6a4a3a', 6) + p('M66 20 Q84 -8 114 12 Q118 40 96 56 Q92 40 76 36Z', '#9a9fb8') + flat('M110 14 Q114 38 97 52 Q100 34 92 12Z', '#c8cde0') + p('M64 22 L48 14 L52 32Z', '#9a9fb8');
const bandeira = risco('M22 -4 V124', 12) + luz('M22 -2 V122', '#6a4a3a', 5) + p('M26 4 H98 L84 24 L98 46 H26Z', SANGUE) + flat('M92 6 L80 24 L92 43 H60 L66 24 L60 6Z', SANGUE2) + p('M40 34 Q34 24 40 12 Q46 20 48 32Z M62 34 Q68 24 62 12 Q56 20 54 32Z', PRESA, 'stroke-width="2.6"');
// Javali: fera de verdade, sem nada do rei além da coroa partida. Pelo eriçado, boca aberta e olhos acesos. A pedido de K, sem a crina e a capa vermelhas.
const dobra = pts => 'M' + [...pts, ...pts.map(([x, y]) => [120 - x, y]).reverse()].map(q => q.join(' ')).join('L') + 'Z';
const PELO = '#594940', PELO2 = '#3f332e', COURO = '#7d6857', COURO2 = '#544539';
const javali = [
  p(dobra([[-8, 126], [2, 104], [-10, 98], [5, 86], [-8, 74], [9, 68], [-3, 50], [15, 50], [5, 30], [23, 34], [17, 12], [34, 22], [33, 2], [47, 14], [54, -2]]), PELO),
  flat(dobra([[10, 126], [16, 106], [9, 98], [18, 88], [11, 74], [22, 66], [16, 52], [28, 48], [26, 32], [38, 32], [42, 18], [54, 24]]), PELO2),
  p('M30 46 L4 34 L9 44 L3 50 L14 62 L28 62Z', COURO2) + flat('M26 50 L13 43 L16 55 L25 58Z', '#38292a') + p('M90 46 L116 26 L114 52 L104 63 L92 62Z', COURO2) + flat('M94 50 L109 38 L108 50 L101 58 L95 58Z', '#38292a'),
  p('M30 92 Q32 122 60 124 Q88 122 90 92Z', COURO2),
  p('M36 80 H84 L83 100 Q78 115 60 115 Q42 115 37 100Z', '#150e1a'), flat('M46 108 Q60 96 74 108 Q68 113 60 113 Q52 113 46 108Z', '#75566a'),
  p('M46 113 L49 102 L54 114Z M66 114 L71 102 L74 113Z M56 115 L60 106 L64 115Z', PRESA, 'stroke-width="2"'),
  p(dobra([[36, 92], [27, 88], [18, 90], [24, 79], [15, 74], [24, 66], [18, 57], [27, 52], [30, 38], [42, 28], [54, 26]]), COURO),
  flat('M91 53 L100 58 L95 66 L103 74 L95 79 L100 88 L92 87 L84 90 Q90 64 78 29 L90 39Z', COURO2),
  p('M42 88 L46 100 L51 88Z M69 88 L74 100 L78 88Z', PRESA, 'stroke-width="2"'),
  eyes(espelha(p('M29 50 L54 62 L48 68 Q35 65 29 50Z', INK) + e(43, 61, 4.4, 3.2, '#ff3a2a', 'stroke="none"') + e(44, 61, 1.2, 2.6, '#ffe08a', 'stroke="none"'))),
  espelha(p('M25 42 L35 31 L57 49 L57 59 L42 54Z', COURO2) + risco('M50 63 L45 73', 2.4)), risco('M54 42 L60 46 L66 42 M55 35 L60 38 L65 35', 2.4),
  p('M39 78 Q40 63 52 62 L60 59 L68 62 Q80 63 81 78 Q80 92 60 92 Q40 92 39 78Z', '#9a7d6a'), flat('M78 78 Q78 89 62 90 Q74 80 71 65 Q78 68 78 78Z', '#7a6052'),
  e(51, 78, 5, 6, INK, 'stroke="none" transform="rotate(18 51 78)"'), e(69, 78, 5, 6, INK, 'stroke="none" transform="rotate(-18 69 78)"'), risco('M53 67 L60 64 L67 67', 2.4),
  espelha(p('M43 108 Q8 110 3 54 Q15 78 31 84 Q42 90 46 101Z', PRESA) + luz('M10 74 Q17 95 34 101', '#cdb98c', 3)),
  risco('M71 30 L79 44 L75 50 M85 68 L93 74 M88 63 L94 68', 2.6),
  g('translate(68 12) rotate(17) scale(.5) translate(-60 -10)', coroa(risco('M48 22 L56 10 L52 2', 4))),
].join('');
const irmao = (faixa, extra) => fundo([corpo('#5a4a3a', '#40342a'), orc({ pele: '#7f8c62', escura: '#5c6a46', presa: .8 }), p('M26 38 Q60 22 94 38 L93 48 Q60 32 27 48Z', faixa), p('M92 40 L112 34 L106 46 L114 56 L92 48Z', faixa), extra].join(''));
// Rodolf muda só a coroa: inteira, rachada e, acuado, rachada e torta.
const rachada = risco('M66 24 L58 14 L66 6 L58 -4', 3.4);
const rei = topo => mugshot('#2a1a2a', '#3a2436', [
    p('M-8 124 Q-4 78 30 74 H90 Q124 78 128 124Z', SANGUE), flat('M126 124 Q122 82 92 77 L98 124Z', SANGUE2), p('M20 124 Q22 92 42 88 H78 Q98 92 100 124Z', FERRO2), p('M46 92 L60 108 L74 92 L70 124 H50Z', FERRO), espelha(p('M4 106 Q4 78 30 76 Q46 82 42 102 Q22 114 4 106Z', FERRO) + luz('M10 100 Q12 86 28 83', OURO, 4)), p('M60 98 L68 108 L60 118 L52 108Z', '#c8283c', 'stroke-width="2.8"'),
    crina(), g('translate(0 4)', orc({ pele: '#66734e', escura: '#465238', focinho: '#8f7a5a', olho: '#ff8a1e', presa: 1.2, cicatriz: risco('M72 32 L80 50 M84 60 L88 70', 2.8) })), p('M34 90 Q36 116 60 122 Q84 116 86 90 Q74 102 60 102 Q46 102 34 90Z', '#a8321f'), flat('M84 94 Q82 114 62 120 Q74 108 74 98Z', '#7a2118'), espelha(p('M34 96 Q26 80 32 64 Q42 76 47 95Z', PRESA)), topo,
  ].join(''));

return {
  heroi_rodolf: () => rei(coroa()),
  heroi_rodolf_1: () => rei(coroa(rachada)),
  heroi_rodolf_2: () => rei(g('translate(66 8) rotate(16) scale(.86) translate(-60 -16)', coroa(rachada)) + risco('M38 34 L46 46 M88 40 L82 54', 2.8)),
  heroi_rodolf_javali: () => mugshot('#262536', '#343348', javali),
  presas: () => prop('#4a1820', '#5e222a', espelha(p('M50 112 Q8 100 10 18 Q26 62 60 74 V104Z', PRESA) + luz('M18 48 Q26 84 48 98', '#cdb98c', 5)) + p('M40 96 Q60 84 80 96 L76 118 H44Z', '#66564a')),
  armeiro: () => fundo([corpo('#6a4a3a', '#4c342a'), orc({ pele: '#808a68', escura: '#5c6648', presa: .8 }), r(26, 30, 68, 9, '#4a342a', 3), espelha(e(42, 26, 11, 9, '#8a7a5a') + e(42, 26, 6, 5, '#ffb35a')), g('translate(100 78) rotate(16)', r(-4, 0, 9, 46, '#6a4a3a', 3) + r(-18, -18, 36, 22, '#8a8fa8', 3)), luz('M78 68 L86 58 M86 80 L74 74', '#ffb35a', 3)].join('')),
  guarda_espinhos: () => fundo([corpo(), ombreira(), orc({ orelha: false }), elmo(), espelha(p('M30 24 L16 4 L42 14Z M24 42 L6 30 L26 32Z', PRESA)), p('M54 10 L60 -12 L66 10Z', PRESA)].join('')),
  arqueiro_horda: () => fundo([corpo('#4a5a44', '#364232'), orc({ pele: '#6c7c58', escura: '#4c5a3e', presa: .8 }), p('M18 66 Q12 12 60 8 Q108 12 102 66 L90 50 Q86 28 60 28 Q34 28 30 50Z', '#3f4d3a'), flat('M100 60 Q104 18 70 11 Q92 26 90 48Z', '#2c382a'), risco('M100 18 Q128 66 96 116', 11), luz('M100 18 Q128 66 96 116', '#8a5a3a', 5), luz('M100 18 L82 68 L96 116', '#f3e6c8', 2.4), risco('M34 76 L116 64', 7), luz('M34 76 L112 65', '#c9a06a', 3)].join('')),
  cavaleiro_javali: () => fundo([g('translate(60 22) scale(.62) translate(-60 -20)', corpo() + orc({ orelha: false }) + elmo('#6a4a5a', '#4c3442')), g('translate(60 88) scale(.86) translate(-60 -76)', espelha(p('M36 44 L16 26 L16 50 L30 60Z', '#5a4638')) + p('M26 56 Q28 32 60 30 Q92 32 94 56 L90 84 Q80 106 60 107 Q40 106 30 84Z', '#6f5744') + flat('M92 56 L88 84 Q78 103 64 105 Q84 80 78 34 Q92 42 92 56Z', '#4e3c30') + eyes(espelha(e(43, 60, 5, 4, '#ffb02e') + dot(44, 60, 2))) + espelha(risco('M32 50 L54 58', 5)) + p('M40 82 Q40 70 60 70 Q80 70 80 82 Q80 98 60 98 Q40 98 40 82Z', '#96785e') + dot(52, 84, 3.6) + dot(68, 84, 3.6) + espelha(p('M36 100 Q14 92 12 66 Q24 80 42 86Z', PRESA)) + p('M30 42 Q60 30 90 42 L88 50 Q60 38 32 50Z', SANGUE))].join('')),
  irmao1: () => irmao('#a8321f', risco('M34 104 L86 122', 7)),
  irmao2: () => irmao('#3f5a8a', g('translate(100 86) rotate(20) scale(.5) translate(-60 -60)', machado)),
  irmao3: () => irmao('#e8e0cc', luz('M44 66 V84 M76 66 V80', '#a8d0e8', 3.4) + risco('M70 28 L84 58', 3) + g('translate(18 88) rotate(-20) scale(.5) translate(-60 -60)', lamina)),
  carrasco: () => fundo([corpo('#3a3040', '#2a2230'), orc({ orelha: false }), p('M22 74 Q14 16 60 8 Q106 16 98 74 L88 60 L66 58 L60 50 L54 58 L32 60Z', '#241a2e'), flat('M96 70 Q100 24 68 11 Q92 30 88 58Z', '#17101f'), eyes(espelha(e(45, 49, 5, 3.4, '#ff5a2a'))), g('translate(94 76) scale(.8) translate(-60 -60)', machado)].join('')),
  condenado: () => fundo([corpo('#6a5a4a', '#4e4236'), orc({ pele: '#8a917c', escura: '#666d5c', olho: '#e8e8d8', presa: .7, cicatriz: risco('M30 34 L48 42 M66 26 L74 40 M80 74 L90 84', 3) }), p('M24 100 Q60 112 96 100 V114 Q60 126 24 114Z', '#4a4a66'), ...[34, 60, 86].map(x => e(x, 116, 9, 6, L, 'stroke="#241a2e" stroke-width="7"') + e(x, 116, 9, 6, L, 'stroke="#8a8fa8" stroke-width="3"'))].join('')),
  capita: () => fundo([g('translate(4 0)', bandeira), g('translate(66 66) scale(.9) translate(-60 -58)', p('M24 60 Q14 20 60 14 Q106 20 96 60 Q104 86 96 112 L84 88 H36 L24 112 Q16 86 24 60Z', '#3a2030') + corpo('#6a2a3a', '#4c1e2c') + orc({ pele: '#7c8a5e', escura: '#5a6842', presa: .8 }) + p('M32 34 Q60 20 88 34 L86 42 Q60 28 34 42Z', OURO) + risco('M74 62 L88 70 M76 68 L88 77', 2.8))].join('')),
  campeao_rei: () => fundo([corpo(OURO2, '#7a5420'), ombreira(OURO, OURO2), orc({ pele: '#5f6b4c', escura: '#434d36', orelha: false, olho: '#ff5a2a', presa: 1.15 }), elmo(OURO, OURO2), espelha(p('M30 24 Q2 20 6 -8 Q18 8 42 10Z', PRESA)), p('M52 12 Q60 -16 68 12Z', SANGUE)].join('')),
  recruta_orc: () => fundo([corpo('#7a6a52', '#5a4e3c'), g('translate(60 64) scale(.88) translate(-60 -60)', orc({ pele: '#93a070', escura: '#6e7a52', olho: '#ffe08a', presa: .55 })), p('M28 40 Q30 14 60 14 Q90 14 92 40 Q60 28 28 40Z', '#8a7a62'), g('translate(104 78) rotate(12)', risco('M0 -50 V50', 10) + luz('M0 -48 V48', '#8a6a4a', 4) + p('M-9 -44 L0 -68 L9 -44Z', '#9a9fb8'))].join('')),
  tridente: () => fogo(g('rotate(18 60 60) translate(0 4)', tridente)),
  lamina_ruina: () => prop('#241a34', '#34244a', luz('M60 60 L20 -8 M60 60 L100 -8 M60 60 L-6 70 M60 60 L126 70', '#8f2436', 7) + g('rotate(14 60 60)', lamina)),
  arsenal: () => prop('#2e3450', '#3a4264', [p('M12 118 V44 Q14 8 60 6 Q106 8 108 44 V118Z', '#5a5a78'), p('M24 118 V48 Q26 20 60 18 Q94 20 96 48 V118Z', '#1c1626'), g('translate(40 74) rotate(-10) scale(.56) translate(-60 -60)', lamina), g('translate(80 74) rotate(10) scale(.56) translate(-60 -60)', tridente), g('translate(60 78) scale(.5) translate(-60 -60)', p('M20 20 Q60 4 100 20 Q104 80 60 114 Q16 80 20 20Z', SANGUE) + luz('M20 20 Q60 4 100 20 Q104 80 60 114 Q16 80 20 20Z', OURO, 6))].join('')),
  conselho: () => prop('#3a2e28', '#4a3c34', [p('M2 34 L104 14 L118 96 L16 114Z', '#d8c08a'), flat('M104 16 L116 94 L70 103 Q100 70 88 19Z', '#b89a64'), luz('M22 92 Q40 60 58 72 T96 38', SANGUE, 5), risco('M30 48 L42 58 M42 46 L31 60', 4), p('M84 30 L98 26 L96 44Z', '#5a7a5a', 'stroke-width="2.6"'), g('translate(66 58) rotate(28) scale(.42) translate(-60 -110)', lamina), e(20, 26, 9, 5, '#f3e6c8'), r(12, 26, 16, 22, '#f3e6c8', 3), p('M20 22 Q12 10 20 -2 Q28 10 20 22Z', '#ffb35a')].join('')),
  reliquia: () => prop('#4a3414', '#63481e', ['rotate(0 60 60) translate(0 -3)', 'rotate(120 60 60) translate(0 -3)', 'rotate(240 60 60) translate(0 -3)'].map((t, i) => g(t, p('M45 49 A19 19 0 0 1 75 49 L100 30 A50 50 0 0 0 20 30Z', OURO) + flat('M65 41 L72 14 A48 48 0 0 1 98 31 L76 48Z', OURO2) + e(60, 26, 7, 7, ['#c8283c', '#3f7ac8', '#4f9a5a'][i], 'stroke-width="2.8"'))).join('') + p('M60 47 L71 60 L60 73 L49 60Z', '#fff3c8')),
  convocar: () => prop('#3a2434', '#4c3044', [p('M12 88 Q34 96 60 78 Q82 62 88 30 L114 38 Q108 88 68 108 Q36 120 10 104Z', PRESA), flat('M110 42 Q102 84 66 104 Q38 116 14 102 Q44 104 68 88 Q92 72 98 36Z', '#cdb98c'), p('M86 32 Q100 18 116 36 Q108 46 86 32Z', '#4a3a34'), fio('M44 84 L52 104 M72 66 L88 84', OURO, 5), p('M12 86 L4 90 V104 L12 106Z', OURO), luz('M96 14 L100 0 M112 18 L122 6 M84 16 L80 2', '#ffe08a')].join('')),
  requiem: () => prop('#221a34', '#2e2446', [...[[14, 40], [28, 24], [42, 10], [56, -2], [70, 10], [84, 24], [98, 40]].map(([x, y]) => p(`M${x} 88 V${y} L${x + 6} ${y - 8} L${x + 12} ${y} V88Z`, OURO) + flat(`M${x + 11} 87 V${y + 1} L${x + 7} ${y - 4} V87Z`, OURO2) + p(`M${x + 2} 74 H${x + 10} L${x + 6} 66Z`, INK, 'stroke="none"')), p('M4 86 H116 V122 H4Z', '#4a2a34'), r(16, 96, 88, 14, PRESA, 2), risco('M30 96 V110 M44 96 V110 M58 96 V110 M72 96 V110 M86 96 V110', 2.4), flat('M26 96 H34 V104 H26Z M40 96 H48 V104 H40Z M68 96 H76 V104 H68Z M82 96 H90 V104 H82Z', INK)].join('')),
  p_meu: () => prop('#5a1a2a', '#722436', [g('translate(60 50) rotate(150) scale(.62) translate(-60 -60)', lamina), p('M28 124 L32 84 Q22 62 34 58 L82 56 Q98 58 94 78 L86 124Z', '#66734e'), flat('M92 78 L84 124 H70 Q86 90 80 57 Q96 60 92 78Z', '#465238'), risco('M46 58 V78 M62 57 V78 M78 57 V76', 3.4), p('M28 74 Q40 66 58 76 L56 88 Q40 84 30 88Z', '#66734e')].join('')),
  p_vilao: () => prop('#2a2444', '#3a3260', [p('M16 18 Q60 2 104 18 Q108 82 60 116 Q12 82 16 18Z', FERRO), flat('M102 20 Q104 80 62 112 Q86 72 80 12Z', FERRO2), luz('M22 24 Q60 10 98 24 Q100 78 60 108 Q20 78 22 24Z', OURO, 4), p('M60 34 L68 52 L88 54 L73 66 L78 86 L60 75 L42 86 L47 66 L32 54 L52 52Z', '#8fc8ff'), risco('M30 30 L92 96', 12), luz('M30 30 L92 96', '#c8283c', 6)].join('')),
  p_reiporcos: () => prop('#5a3a14', '#724c1e', g('translate(60 66) scale(.98) translate(-60 -56)', orc({ pele: '#66734e', escura: '#465238', presa: 1.1 }) + coroa())),
  p_javali: () => prop('#262536', '#343348', g('translate(60 62) scale(.94) translate(-60 -58)', javali)),
  p_segredo: () => prop('#1c1626', '#2a2038', p('M36 40 Q36 14 62 14 Q90 16 88 42 Q86 58 70 66 V78 H52 V60 Q70 52 70 42 Q70 32 61 32 Q53 32 53 42Z', '#8a8fa8') + e(61, 96, 10, 10, '#8a8fa8')),
};
})();
