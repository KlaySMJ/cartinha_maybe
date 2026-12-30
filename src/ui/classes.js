// Telas de classe, baralho e passiva: estratégia. Só textos e desenhos; as regras estão no motor.
import { t } from '../idiomas/index.js';
import { CLASSES } from '../data/classes/index.js';
import { PASSIVES } from '../data/passives/index.js';
import { marca } from './palavras.js';

const PLANO = {
  cacador: { base: [t('Descartáveis e Ligeiros'), t('Encha a mesa cedo e ataque primeiro.')], novo: [t('Captura'), t('Enfraqueça, capture e jogue como sua.')], terceiro: [t('Safári'), t('Rastreie criaturas e ganhe bônus com elas.')] },
  shinobi: { base: [t('Forja'), t('Melhore a mesma arma a cada turno.')], novo: [t('Veneno'), t('Envenene as grandes e espere agir.')], terceiro: [t('Bate e Volta'), t('Recue as criaturas para repetir os efeitos.')] },
  eghoul: { base: [t('Ghosting'), t('Descarte para ativar efeitos e traga as cartas de volta.')], novo: [t('Recaída'), t('Descarte as grandes e invoque barato do descarte.')], terceiro: [t('Pets'), t('Encha o descarte e gaste as cartas dele em efeitos grandes.')] },
  hacker: { base: [t('Magias e bots'), t('Defenda com bots e junte magias no turno.')], novo: [t('Ao Vivo'), t('Gere magias aleatórias e guarde mana.')], terceiro: [t('Bots'), t('Junte Peças e monte um robô enorme.')] },
};
export const plano = (cls, k) => PLANO[cls][k];

const doTipo = c => Object.keys(PASSIVES).filter(k => PASSIVES[k].cls === c).sort((x, y) => !!PASSIVES[x].boss - !!PASSIVES[y].boss);
export const GRUPOS_PASSIVA = [...Object.keys(CLASSES).map(k => [k, CLASSES[k].name]), ['geral', t('Todas as classes')]];
export const listaPassivas = (c, quadro) => `<div class="gloss passivas">${[...(CLASSES[c] ? [CLASSES[c].passive] : []), ...doTipo(c)].map(k => { const P = PASSIVES[k]; return `<div><div class="obj">${quadro('p_' + k)}</div><p><b>${P.name}${P.boss ? ` <em>${t('Prêmio de boss')}</em>` : CLASSES[c]?.passive === k ? ` <em>${t('Desde o começo')}</em>` : ''}</b>${marca(P.text)}</p></div>`; }).join('')}</div>`;
export const listaClasses = heroi => `<div class="tresfichas doclasse">${Object.keys(CLASSES).map(c => { const C = CLASSES[c], P = PASSIVES[C.passive]; return `<div class="fc"><div class="rosto" data-cls="${c}"><img src="${heroi(c)}" alt=""></div><div><b>${C.name}</b></div><p><b>${P.name}</b>${marca(P.text)}</p><p><b>${C.power.name}</b>${marca(C.power.text)}</p></div>`; }).join('')}</div>`;
