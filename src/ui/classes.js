// Telas de classe, baralho e passiva: estratégia. Só textos e desenhos; as regras estão no motor.
import { CLASSES } from '../data/classes/index.js';
import { PASSIVES } from '../data/passives/index.js';
import { marca } from './palavras.js';

const PLANO = {
  cacador: { base: ['Descartáveis e Ligeiros', 'Encha a mesa cedo e ataque primeiro.'], novo: ['Captura', 'Enfraqueça, capture e jogue como sua.'] },
  shinobi: { base: ['Forja', 'Melhore a mesma arma a cada turno.'], novo: ['Veneno', 'Envenene as grandes e espere agir.'] },
  hacker: { base: ['Magias e bots', 'Defenda com bots e junte magias no turno.'], novo: ['Ao Vivo', 'Gere magias aleatórias e guarde mana.'] },
};
export const plano = (cls, k) => PLANO[cls][k];

const doTipo = c => Object.keys(PASSIVES).filter(k => PASSIVES[k].cls === c).sort((x, y) => !!PASSIVES[x].boss - !!PASSIVES[y].boss);
export const GRUPOS_PASSIVA = [...Object.keys(CLASSES).map(k => [k, CLASSES[k].name]), ['geral', 'Todas as classes']];
export const listaPassivas = (c, quadro) => `<div class="gloss passivas">${[...(CLASSES[c] ? [CLASSES[c].passive] : []), ...doTipo(c)].map(k => { const P = PASSIVES[k]; return `<div><div class="obj">${quadro('p_' + k)}</div><p><b>${P.name}${P.boss ? ' <em>Prêmio de boss</em>' : CLASSES[c]?.passive === k ? ' <em>Desde o começo</em>' : ''}</b>${marca(P.text)}</p></div>`; }).join('')}</div>`;
export const listaClasses = heroi => `<div class="tresfichas doclasse">${Object.keys(CLASSES).map(c => { const C = CLASSES[c], P = PASSIVES[C.passive]; return `<div class="fc"><div class="rosto" data-cls="${c}"><img src="${heroi(c)}" alt=""></div><div><b>${C.name}</b></div><p><b>${P.name}</b>${marca(P.text)}</p><p><b>${C.power.name}</b>${marca(C.power.text)}</p></div>`; }).join('')}</div>`;
