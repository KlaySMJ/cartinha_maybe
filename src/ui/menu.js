// Cenário da tela inicial. A arte de fundo é `arte/tela_menu.webp`; aqui ficam a luz e os objetos da guilda,
// desenhados por cima dela, sempre à direita do título e dos botões.
const T = '#241c3b';
const L = (d, f, w = 6) => `<path d="${d}" fill="${f}" stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const F = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
const R = (d, c, w = 4, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const svg = s => `<svg class="menu-arte" viewBox="0 0 1920 1080" aria-hidden="true">${s}</svg>`;

// Espada em pé, com o cabo na origem e a lâmina para cima.
const espada = (x, y, a, e = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${e})">${L('M-11 0L-10 -132L0 -156L10 -132L11 0Z', '#c9cee2')}${F('M1 -148L7 -131L8 -3H1Z', '#8f94b5')}${L('M-34 -6Q0 8 34 -6L36 10Q0 22 -36 10Z', '#e0a63a')}${L('M-8 14H8V50H-8Z', '#8a3a3f')}${R('M-7 27L7 21M-7 40L7 34', T, 3)}${L('M0 48A11 11 0 1 0 .1 48Z', '#e0a63a')}</g>`;
// Brasão: escudo com a garra da guilda, sem letras.
const brasao = (x, y, e, c, k) => `<g transform="translate(${x} ${y}) scale(${e})">${espada(-38, 52, 38, .72)}${espada(38, 52, -38, .72)}${L('M-50 -52Q0 -70 50 -52Q58 26 0 66Q-58 26 -50 -52Z', '#e0a63a', 7)}${L('M-36 -40Q0 -53 36 -40Q42 18 0 48Q-42 18 -36 -40Z', c, 4)}${F('M0 -46Q20 -47 36 -40Q42 18 0 48Z', '#241c3b', .22)}${F('M-22 6Q-12 -8 0 -8T22 6Q26 26 0 26T-22 6ZM-25 -14a8 11 0 1 0 .1 0ZM-9 -28a8 12 0 1 0 .1 0ZM9 -28a8 12 0 1 0 .1 0ZM25 -14a8 11 0 1 0 .1 0Z', k)}</g>`;
const moeda = (x, y) => L(`M${x - 13} ${y}a13 7 0 1 0 26 0a13 7 0 1 0 -26 0v5a13 7 0 0 0 26 0v-5`, '#f4be3f', 4) + R(`M${x - 6} ${y - 2}q5 -3 10 -1`, '#ffe59a', 3);

// Atrás do personagem do balcão: luz do lampião e brasão no estandarte.
export const MENU_TRAS = svg(`<defs>
<radialGradient id="mlamp"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".62"/><stop offset=".45" stop-color="#ff9a3c" stop-opacity=".25"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
<radialGradient id="mchao"><stop offset="0" stop-color="#ffb347" stop-opacity=".34"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="1750" cy="230" rx="330" ry="270" fill="url(#mlamp)"/>
<ellipse cx="1290" cy="860" rx="620" ry="230" fill="url(#mchao)"/>
${brasao(1503, 132, .92, '#4a4fb5', '#f4be3f')}`);

// À frente do balcão e no chão: os objetos de quem trabalha ali.
export const MENU_FRENTE = svg(`<g transform="translate(52 2)"><!-- sineta -->${L('M1562 424H1612V434H1562Z', '#8a5237', 5)}${L('M1566 424Q1566 396 1587 396T1608 424Z', '#f4be3f', 5)}${F('M1590 399Q1605 402 1605 421H1594Z', '#b5702b', .7)}${R('M1573 416Q1574 405 1582 402', '#fff0b8', 3)}${L('M1587 396v-7m-5 0h10', 'none', 5)}</g>
<g><!-- contratos e vela -->${L('M1838 424L1896 419L1902 434L1842 438Z', '#eadfc0', 5)}${L('M1842 413L1894 410L1898 422L1845 426Z', '#f7f0dc', 5)}${R('M1852 419L1884 416', '#b9a98c', 3)}${L('M1889 404a10 7 0 1 0 .1 0Z', '#d94a4a', 4)}</g>
<g transform="translate(176 126) scale(.86)"><!-- baú com a espada encostada -->
<path d="M786 902L1016 890Q1080 892 1092 914Q1060 944 822 946Q780 936 786 902Z" fill="#1a1020" opacity=".5"/>${espada(1012, 858, 14, 1.12)}
${L('M812 800L1000 792L1008 908L822 922Z', '#a8673c', 7)}${F('M930 795L1000 792L1008 908L934 914Z', '#241c3b', .24)}${R('M818 846L1004 836', T, 5)}${R('M822 806L992 799', '#d9965a', 4)}
${L('M804 800Q800 728 862 722L952 716Q1008 716 1004 792Z', '#8a4f33', 7)}${F('M916 720L952 716Q1008 716 1004 792L926 796Z', '#241c3b', .26)}${R('M818 780Q820 742 864 736', '#c98650', 4)}
${L('M838 726L860 722L870 918L846 920Z', '#e0a63a', 5)}${L('M950 716L972 718L984 909L960 911Z', '#c98a2c', 5)}
${L('M890 822L926 820L928 862Q909 874 892 864Z', '#f4be3f', 5)}${F('M906 836a6 6 0 1 1 6 1l2 14h-9l1 -14Z', T)}
${moeda(796, 922)}${moeda(768, 934)}${moeda(806, 942)}</g>`);
