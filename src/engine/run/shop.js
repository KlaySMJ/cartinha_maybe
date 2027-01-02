// Loja: a cada visita, 4 opções: remover uma carta, que sempre aparece, e mais 3 sorteadas. Cada uma só pode ser usada uma vez. As moedas ficam na bolsa da run (run.moedas).
// Preços revistos em 27/12: com a bolsa, o quadro e os contratos difíceis, a run rende mais que as 9 moedas de antes.
import { t } from '../../idiomas/index.js';
import { CARDS } from '../../data/cards/index.js';
import { BOSS_ROUNDS, MIN_DECK, SHOP_HP, SHOP_OPTIONS, SHOP_ROLL, SHOP_ROLL_SOBRA } from '../../data/config.js';
import { pick, shuffle } from '../rng.js';
import { cartasDe, daClasse, makeBossPassives, makePassives, makeSpecials, shopCard } from './rewards.js';

const leva = (run, id) => { run.deck.push(id); run.offer.bought.push(id); return id; };
const da = (lista, i) => { const x = lista?.[i]; if (x === undefined) throw new Error(t('Escolha inválida.')); return x; };

// cost: moedas. pode: se a opção faz sentido nesta run. sorteia: o que a opção mostra, fixado ao abrir a loja.
// usa(run, escolha, mostra): aplica o efeito e devolve o que entrou no baralho, se for carta.
export const SHOP = {
  escuro: { cost: 1, name: t('Comprar no escuro'), text: t('Uma carta sorteada da sua classe entra no baralho.'), usa: run => leva(run, shopCard(run)) },
  remover: { cost: 2, name: t('Remover uma carta'), text: t('Tire uma carta do baralho até o fim da run.'), pode: run => run.deck.length > MIN_DECK, usa: (run, i) => { da(run.deck, i); run.deck.splice(i, 1); } },
  marmita: { cost: 2, name: t('Marmita da Guilda'), text: t('+{0} de vida máxima até o fim da run.', SHOP_HP), usa: run => { run.bonusHp = (run.bonusHp || 0) + SHOP_HP; } },
  vitrine: { cost: 2, name: t('Vitrine'), text: t('Veja 3 cartas, sendo 1 neutra, e leve a que quiser.'), sorteia: run => [...shuffle(run, daClasse(run)).slice(0, 2), pick(run, cartasDe('neutra', run))], usa: (run, i, mostra) => leva(run, da(mostra, i)) },
  xerox: { cost: 3, name: t('Xerox Mágica'), text: t('Leve uma cópia de uma carta do seu baralho. Não vale carta especial.'), usa: (run, i) => { const id = da(run.deck, i); if (CARDS[id].special) throw new Error(t('Carta especial não pode ser copiada.')); return leva(run, id); } },
  passiva: { cost: 2, name: t('Trocar passiva'), text: t('Devolva uma passiva e escolha outra entre 3.'), pode: run => run.passives.length > 0, sorteia: run => (run.round < BOSS_ROUNDS[0] ? makePassives : makeBossPassives)(run), // antes do primeiro boss, só as normais
    usa: (run, { sai, entra }, mostra) => { da(run.passives, sai); run.passives[sai] = da(mostra, entra); } },
  especial: { cost: 4, name: t('Debaixo do balcão'), text: t('Escolha 1 entre 3 cartas especiais da sua classe.'), pode: run => makeSpecials({ ...run }).length > 0, sorteia: makeSpecials, usa: (run, i, mostra) => leva(run, da(mostra, i)) },
};

// Sempre há Remover uma carta, com 2 moedas ou mais. Sem ela, entra Comprar no escuro, para o troco servir para algo. O que custa mais que a bolsa não aparece.
// antes: a oferta que está sendo rolada. O que já foi usado não volta nesta visita, e o que não estava nela tem preferência.
export function makeShop(run, antes = null) {
  const max = Math.max(1, run.moedas), quantas = run.caracteristicas?.includes('loja') ? SHOP_OPTIONS - 1 : SHOP_OPTIONS; // Estoque Baixo
  const ids = shuffle(run, Object.keys(SHOP).filter(id => !antes?.used.includes(id) && SHOP[id].cost <= max && (SHOP[id].pode?.(run) ?? true))), fixa = ids.includes('remover') ? 'remover' : ids.find(id => SHOP[id].cost === 1); // no baralho mínimo não há o que remover
  const options = shuffle(run, [fixa, ...ids.filter(id => id !== fixa).sort((a, b) => !!antes?.options.includes(a) - !!antes?.options.includes(b)).slice(0, quantas - 1)].filter(Boolean));
  return { options, used: [...(antes?.used ?? [])], bought: [...(antes?.bought ?? [])], show: Object.fromEntries(options.filter(id => SHOP[id].sorteia).map(id => [id, SHOP[id].sorteia(run)])) };
}
// Por que a opção não pode ser usada agora. Vazio quando pode.
export function whyNotShop(run, id) {
  const o = run.offer;
  if (!o.options.includes(id)) return t('Esta opção não está à venda.');
  if (o.used.includes(id)) return t('Esgotado');
  if (run.moedas < SHOP[id].cost) return t('Faltam moedas');
  return (SHOP[id].pode?.(run) ?? true) ? '' : t('Não dá agora');
}
// Rolar a loja: troca as opções por outras. Pode repetir enquanto houver moeda.
export const podeRolar = run => run.moedas >= SHOP_ROLL + SHOP_ROLL_SOBRA && Object.keys(SHOP).some(id => !run.offer.used.includes(id) && SHOP[id].cost <= run.moedas - SHOP_ROLL && (SHOP[id].pode?.(run) ?? true));
export function rollShop(run) {
  if (!podeRolar(run)) throw new Error(t('Faltam moedas'));
  run.moedas -= SHOP_ROLL; run.offer = makeShop(run, run.offer);
}
export function useShop(run, id, escolha) {
  const why = whyNotShop(run, id);
  if (why) throw new Error(why);
  const entrou = SHOP[id].usa(run, escolha, run.offer.show[id]);
  run.moedas -= SHOP[id].cost; run.offer.used.push(id);
  return entrou;
}
