// Fundos de cartas que já têm arte nova. O balcão da guilda, onde o estagiário carimba a papelada.
const o = (w = 3) => `stroke="#4a2a44" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const pilha = (x, base, n, s) => Array.from({ length: n }, (_, i) => {
  const dx = [0, 4, -3, 2, -5, 3, -1, 5][(i + s) % 8];
  return `<rect x="${x + dx}" y="${base - 8 * (i + 1)}" width="48" height="8" rx="1.5" fill="${['#f3dfb6', '#e6c795', '#f8e9c8'][(i + s) % 3]}" ${o(2.2)}/>`;
}).join('');
const tijolo = (x, y, w = 26) => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="3" fill="#b9705a"/>`;
const rolo = (x, y, c = '#f3dfb6') => `<circle cx="${x}" cy="${y}" r="7" fill="${c}" ${o(2.4)}/><path d="M${x - 2} ${y}a2.5 2.5 0 1 1 2.5 2.5" fill="none" ${o(1.8)}/>`;
export const FUNDO_ESTAGIARIO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 200" width="768" height="600" preserveAspectRatio="xMidYMid slice">
<rect width="256" height="200" fill="#c98263"/>
${[[92, 10], [128, 24], [104, 40], [2, 96], [30, 110], [222, 84], [196, 98], [228, 112], [150, 8], [8, 124]].map(a => tijolo(...a)).join('')}
<circle cx="118" cy="82" r="92" fill="#f2b56b" opacity=".55"/><circle cx="118" cy="82" r="60" fill="#ffd88f" opacity=".6"/>
<path d="M16 84V40a28 28 0 0 1 56 0V84Z" fill="#6d4a80" ${o(4)}/>
<circle cx="52" cy="36" r="9" fill="#ffe7ad"/><path d="M18 82V66h8v-8h7v8h9V54l7-8 7 8v12h14v16Z" fill="#432c5c"/>
<path d="M44 12V84M16 52H72" ${o(3.4)}/><rect x="10" y="82" width="68" height="8" rx="2" fill="#8a4f3c" ${o()}/>
<rect x="196" y="72" width="70" height="7" fill="#8a4f3c" ${o()}/>${rolo(210, 64)}${rolo(225, 64, '#e6c795')}${rolo(240, 64)}${rolo(217, 51, '#f8e9c8')}${rolo(232, 51)}
<rect x="-6" y="168" width="268" height="40" fill="#8a4f3c" ${o(4)}/><path d="M0 180H256" stroke="#a9654a" stroke-width="4"/>
${pilha(2, 167, 8, 0)}${pilha(206, 167, 9, 3)}
</svg>`;
