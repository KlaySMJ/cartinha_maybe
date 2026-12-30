import { t } from '../../idiomas/index.js';
import { CARDS } from '../cards/index.js';
// Quarta classe, de descarte. Decisões de K em docs/e-ghoul-decisoes.md.
// Criatura que pode ser invocada do descarte, com custo até max. Com Tributo, nunca.
export const voltavel = (c, max = 99) => { const d = CARDS[c.id]; return d.type === 'criatura' && d.cost <= max && !d.tribute; };
const VOLTA = 3; // custo máximo de quem volta com o poder
export const eghoul = {
  name: 'E-Ghoul', pitch: 'Fala com os mortos. Eles visualizam e não respondem.', icon: '💀',
  deck: ['contatinho', 'contatinho', 'namorado_vampiro', 'tres_manha', 'bloqueado', 'bloqueado', 'ex_ghost', 'ex_ghost', 'bff', 'textao'],
  deckName: 'Visualizou e Sumiu',
  novo: { name: 'Recaída', pitch: 'Suma com o ex, sinta falta e chame de volta.', arch: 'recaida', deck: ['story_apagado', 'ex_nerd', 'ex_nerd', 'amiga_falsa', 'amiga_falsa', 'crush_zumbi', 'saudade', 'saudade', 'ex_academia', 'ex_toxico'] },
  terceiro: { name: 'Cemitério de Pets', pitch: 'Eles voltaram, e voltaram com fome.', arch: 'pets', tipoNovo: 'pets', deck: ['pega', 'pega', 'cachorrinho', 'cachorrinho', 'ursinho_suspeito', 'hamster_imortal', 'uivo_solitario', 'caramelo', 'poodle_inferno', 'hora_racao'] },
  passive: 'contatos_antigos',
  archetypes: { ghosting: 'Ghosting', exposed: 'Exposed', redflag: 'Red Flag', recaida: 'Recaída', pets: 'Pets' },
  power: {
    name: 'Oi, Sumido', icon: '📱', text: 'Invoque do seu descarte uma criatura de custo 3 ou menos, entre 3 sorteadas.',
    req: 3, reqEvent: 'descarte', reqText: 'cartas descartadas', cooldown: 5,
    whyNot: g => (!g.livres() ? t('Sua mesa está cheia.') : g.side.discard.some(c => voltavel(c, VOLTA)) ? '' : t('Nenhuma criatura de custo {0} ou menos no seu descarte.', VOLTA)),
    use: g => g.callBack({ max: VOLTA }),
  },
  poderes: {
    ghosting: {
      name: 'Ghosting', icon: '🙈', text: 'Descarte 1 carta. Compre 1 carta.',
      req: 2, reqEvent: 'descarte', reqText: 'cartas descartadas', cooldown: 2,
      whyNot: g => (g.side.hand.length ? '' : t('Sua mão está vazia.')),
      use: g => g.discard({ compra: 1 }),
      cond: { de: 'soma', chave: 'descartes.eghoul', meta: 60, texto: 'Descarte 60 cartas com a E-Ghoul.' },
    },
    soltar_furao: {
      name: 'Soltar o Furão', icon: '🦦', text: 'Coloque um Furão 3/3 com Investida no seu descarte. Ao ser removido de lá, ele é invocado.',
      req: 3, reqEvent: 'descarte', reqText: 'cartas descartadas', cooldown: 3,
      use: g => g.bury(['furao']),
      cond: { de: 'soma', chave: 'doDescarte.eghoul', meta: 25, texto: 'Invoque 25 criaturas do descarte com a E-Ghoul.' },
    },
  },
};
