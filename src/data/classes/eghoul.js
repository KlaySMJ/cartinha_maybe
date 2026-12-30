import { t } from '../../idiomas/index.js';
import { CARDS } from '../cards/index.js';
// Quarta classe, em montagem: só o baralho 1 existe. Sem novo e sem terceiro, ela fica fora do Serviço do Dia e das conquistas "com cada classe" (ver PRONTAS, em index.js).
const VOLTA = 3; // custo máximo de quem volta com o poder
export const voltavel = c => { const d = CARDS[c.id]; return d.type === 'criatura' && d.cost <= VOLTA && !d.tribute; };
export const eghoul = {
  name: 'E-Ghoul', pitch: 'Fala com os mortos. Eles visualizam e não respondem.', icon: '💀',
  deck: ['contatinho', 'contatinho', 'namorado_vampiro', 'tres_manha', 'bloqueado', 'bloqueado', 'ex_ghost', 'ex_ghost', 'bff', 'textao'],
  deckName: 'Visualizou e Sumiu',
  emMontagem: true, // tirar quando os baralhos 2 e 3 entrarem: a conferência dos dados volta a cobrar os três
  passive: 'contatos_antigos',
  archetypes: { ghosting: 'Ghosting' },
  power: {
    name: 'Oi, Sumido', icon: '📱', text: 'Escolha uma criatura de custo 3 ou menos no seu descarte e invoque-a.',
    req: 3, reqEvent: 'descarte', reqText: 'cartas descartadas', cooldown: 5,
    whyNot: g => (!g.livres() ? t('Sua mesa está cheia.') : g.side.discard.some(voltavel) ? '' : t('Nenhuma criatura de custo 3 ou menos no seu descarte.')),
    use: g => g.callBack(),
  },
  poderes: {},
};
