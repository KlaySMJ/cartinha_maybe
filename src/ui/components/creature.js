import { portrait } from '../art/index.js';
import { icon } from '../art/icons.js';
import { canAttack, canOffer, def, getAtk, hasKw } from '../../engine/battle/index.js';

const BADGES = { Atropelar: icon('atropelar'), Esquivo: icon('esquivo'), Investida: icon('investida') };
export function creatureHTML(b, c, ui) {
  const d = def(c), atk = getAtk(b, c);
  const cls = [
    'creature', c.owner === 'player' ? 'hired' : 'wanted',
    ui.live && c.owner === 'player' && canAttack(b, c) ? 'ready' : '',
    c.sick && !hasKw(b, c, 'Investida') ? 'sick' : '',
    ui.targets?.has(c.uid) ? 'target' : '',
    ui.selected?.has(c.uid) ? 'selected' : '',
  ].join(' ');
  const badges = Object.keys(BADGES).filter(k => hasKw(b, c, k)).map(k => `<i title="${k}">${BADGES[k]}</i>`).join('') + (d.onDeath ? `<i title="Ao morrer">${icon('morrer')}</i>` : '') + (c.equip ? `<i class="equip" title="${def(c.equip).name}">${def(c.equip).icon}</i>` : '');
  return `<button type="button" class="${cls}" data-act="creature" data-arg="${c.uid}" data-uid="${c.uid}" data-card="${c.id}" data-drag style="--d:-${(c.uid % 7) * 0.8}s"
    aria-label="${d.name}, ${atk} de ataque, ${c.hp} de vida">
    ${ui.live && c.owner === 'player' && canAttack(b, c) ? `<span class="aura"></span><span class="mark">${icon('espadas')}</span>` : c.owner === 'player' && c.sick && !hasKw(b, c, 'Investida') ? '<span class="zzz" title="Ataca no próximo turno">z<b>Z</b></span>' : ''}
    <span class="art">${portrait(c.id, d.icon)}</span><span class="badges">${badges}</span><span class="name">${d.name}</span>
    <span class="atk ${atk > d.atk ? 'good' : atk < d.atk ? 'bad' : ''}">${atk}</span>
    <span class="hp ${c.hp < c.maxHp ? 'bad' : c.maxHp > d.hp ? 'good' : ''}">${Math.max(0, c.hp)}</span>
  </button>${ui.live && c.owner === 'player' && !ui.pending && canOffer(b, c) ? `<button type="button" class="offer" data-act="offer" data-arg="${c.uid}" title="Oferenda: ${d.offer.text}">Oferenda</button>` : ''}`;
}
