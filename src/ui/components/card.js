import { CARDS } from '../../data/cards/index.js';
import { TYPE_NAMES } from '../../data/cards/helpers.js';
import { portrait } from '../art/index.js';

const bold = t => t.replace(/(Ao entrar|Ao morrer|Maldição|Oferenda|Em campo):/g, '<b>$1:</b>');
export function cardText(d) {
  const kws = [...(d.tribute ? [`Tributo ${d.tribute}`] : []), ...(d.kw || [])];
  return (kws.length ? `<b>${kws.join('. ')}.</b> ` : '') + bold(d.text || '');
}
// opts: cost, act, arg, cls, drag, uid, style, fine (mostra a letra miúda)
export function cardHTML(id, o = {}) {
  const d = CARDS[id], cost = o.cost ?? d.cost;
  const tag = o.act ? 'button' : 'div';
  // Texto comprido: a arte cede espaço e a letra diminui um pouco.
  const len = cardText(d).replace(/<[^>]+>/g, '').length, size = len > 56 ? 'longest' : len > 44 ? 'long' : '';
  return `<${tag} class="card t-${d.type} ${size} ${o.cls || ''}" data-card="${id}" ${o.act ? `type="button" data-act="${o.act}" data-arg="${o.arg}"` : ''} ${o.drag ? 'data-drag' : ''} ${o.uid ? `data-uid="${o.uid}"` : ''} ${o.style ? `style="${o.style}"` : ''}>
    <span class="cost ${cost < d.cost ? 'good' : cost > d.cost ? 'bad' : ''}">${cost}</span>
    <span class="tab">${TYPE_NAMES[d.type]}</span>
    <span class="art">${portrait(id, d.icon)}</span>
    <span class="name">${d.name}</span>
    <span class="text"><span>${cardText(d)}</span></span>
    ${d.type === 'arma' ? `<span class="atk">${d.atk}</span><span class="dur">${d.dur}</span>` : d.type === 'criatura' ? `<span class="atk">${d.atk}</span><span class="hp">${d.hp}</span>` : ''}
    ${o.fine && d.fine ? `<span class="fine">${d.fine}</span>` : ''}
  </${tag}>`;
}
export function deckHTML(ids, o = {}) {
  const sorted = ids.map((id, i) => ({ id, i })).sort((a, b) => CARDS[a.id].cost - CARDS[b.id].cost || CARDS[a.id].name.localeCompare(CARDS[b.id].name));
  return `<div class="deck-grid">${sorted.map(({ id, i }) => cardHTML(id, o.act ? { act: o.act, arg: i } : {})).join('')}</div>`;
}
