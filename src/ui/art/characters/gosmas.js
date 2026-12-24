import { dot, e, flat, g, INK, mugshot, p, r } from '../shared.js';
import { slime } from './bases.js';
const green = { c: '#7ed348', dark: '#58a72c', light: '#d8ffb0' };
const bone = 'M0 0h26M0 0l-5-5M0 0l-5 5M26 0l5-5v10z';
export const gosmas = {
  heroi_slime: () => mugshot('#3d4a3a', '#52624c', [slime({ ...green, mood: 'bravo', inside: g('translate(20 104) rotate(-14)', p('M4 0H26M9-6V6M15-7V7M21-5V5', 'none', 'stroke="#e9ffd8" stroke-width="3"') + p('M26-6 L38 0 L26 6Z', '#e9ffd8', 'stroke="#e9ffd8"')) + g('translate(78 92) rotate(12)', p('M0 0 H12 V14 L22 18 V24 H0Z', '#8d5a35')), mouth: 'M42 88 Q60 84 78 88 Q74 104 60 104 Q46 104 42 88Z' }), flat('M52 89 L56 96 L60 89Z M66 89 L70 96 L73 90Z', '#fff'), e(60, 36, 42, 10, '#5c6478'), e(60, 31, 42, 10, '#98a2b8'), p('M36 31 H84 M46 26 H74 M46 36 H74', 'none', 'stroke-width="2.600"'), p('M22 34 Q18 50 22 56 Q28 52 27 38 M94 36 Q92 48 96 52 Q101 48 99 34', '#7ed348')].join('')),
  gosminha: () => mugshot('#5a6b8a', '#7385a6', g('translate(12 30) scale(.8)', slime({ ...green, mood: 'medo', mouth: 'M54 90 Q60 86 66 90' }))),
  slimemedio: () => mugshot('#6b5a8a', '#8573a6', slime({ c: '#4fc4b0', dark: '#319484', light: '#cffff4', inside: g('translate(70 96)', p('M0 10 Q-4-2 10-2 Q10-14 20-14 Q30-12 27-2 L34 1 L27 5 Q28 16 12 16 Q2 16 0 10Z', '#ffd34d', 'stroke-width="2.600"') + dot(21, -7, 2)) })),
  slimegordo: () => mugshot('#7a3f55', '#99556d', [slime({ c: '#e87ab0', dark: '#bd4f86', light: '#ffe0ef', w: 1.12, inside: g('translate(74 100)', p('M0 0 Q2-12 15-12 Q28-12 30 0Z', '#e8a34a') + p('M-2 0 H32 V5 H-2Z', '#5fbf4f') + p('M0 5 H30 V9 Q28 13 15 13 Q2 13 0 9Z', '#e8a34a')), mouth: 'M50 88 Q60 92 70 88' }), p('M40 100 Q60 110 80 100 M34 111 Q60 122 86 111', 'none', 'stroke="#a53f73"')].join('')),
  gosma_ficha: () => mugshot('#4a7a96', '#6397b5', [p('M60 26 Q92 66 90 88 Q88 116 60 116 Q32 116 30 88 Q28 66 60 26Z', '#8fe05a'), flat('M88 88 Q86 114 62 114 Q82 98 70 42 Q90 70 88 88Z', '#61b234'), e(49, 84, 7, 8, '#fff'), e(71, 84, 7, 8, '#fff'), dot(50, 85, 3.2), dot(70, 85, 3.2), p('M55 101 Q60 105 65 101'), p('M42 74 Q46 62 52 56', 'none', 'stroke="#e4ffc8" stroke-width="5"')].join('')),
};
