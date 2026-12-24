// Desenha a luta a partir do estado (ou de uma cópia dele durante as animações).
import { CLASSES } from '../../data/classes/index.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { FATIGUE_LIMIT, MAX_MANA, SLOTS } from '../../data/config.js';
import { canHeroAttack, def, getCost, getWeaponAtk, whyNotPlay, whyNotPower } from '../../engine/battle/index.js';
import { heroPortrait, portrait } from '../art/index.js';
import { icon, powerIcon } from '../art/icons.js';
import { cardHTML } from '../components/card.js';
import { creatureHTML } from '../components/creature.js';

const PANIC = 0.35; // abaixo desta fração de vida, o herói entra em pânico
const crystals = s => `<span class="mana" aria-label="Mana ${s.mana} de ${s.maxMana}"><b>${s.mana}/${s.maxMana}</b>${Array.from({ length: Math.max(MAX_MANA, s.mana) }, (_, i) => `<i class="${i < s.mana ? 'full' : i < s.maxMana ? 'used' : ''}"></i>`).join('')}</span>`;
const passives = s => s.passives.map(id => `<span class="chip" title="${PASSIVES[id].text}">${PASSIVES[id].name}</span>`).join('');
const field = s => (s.field ? `<span class="chip field" data-card="${s.field.id}">${def(s.field).name}${s.field.turns ? ` (${s.field.turns})` : ''}</span>` : '');
const fatigue = s => (s.fatigue ? `<small>Quebra-Galho ${s.fatigue}/${FATIGUE_LIMIT}</small>` : '');

function hero(s, art, ui, cls) {
  const panic = s.hp > 0 && s.hp <= s.maxHp * PANIC;
  const armed = s.id === 'player' && ui.live && !ui.pending && canHeroAttack(ui.b, 'player');
  return `<button type="button" class="hero ${cls} ${armed ? 'ready' : ''} ${ui.selected?.has('hero:' + s.id) ? 'selected' : ''} ${panic ? 'panic' : ''} ${ui.targets?.has('hero:' + s.id) ? 'target' : ''}" data-act="hero" data-arg="hero:${s.id}" data-hero="${s.id}" data-drag aria-label="${s.name}, ${s.hp} de vida">
    ${armed ? `<span class="aura"></span><span class="mark">${icon('espadas')}</span>` : ''}<span class="art">${art}</span>${panic ? '<span class="sweat"><i></i><i></i><i></i></span>' : ''}<span class="hp ${s.hp < s.maxHp ? 'bad' : ''}">${Math.max(0, s.hp)}</span></button>`;
}
// Arma equipada e cargas de Fumaça ao lado do herói.
function gear(b, s) {
  const w = s.weapon;
  return `${w ? `<span class="weapon" data-card="${w.id}"><span class="art">${portrait(w.id, def(w).icon)}</span><span class="atk ${getWeaponAtk(b, s.id) > def(w).atk ? 'good' : ''}">${getWeaponAtk(b, s.id)}</span><span class="dur">${w.dur}</span></span>` : ''}${s.smoke ? `<span class="smoke" title="Fumaça: cada carga anula o próximo dano que você receberia">${'<i></i>'.repeat(s.smoke)}</span>` : ''}`;
}
// As colunas são fixas: cada criatura aparece sempre no seu lugar.
function board(b, s, ui) {
  const mine = s.id === 'player';
  const cell = i => {
    const c = s.board.find(x => x.slot === i);
    if (c) return creatureHTML(b, c, ui);
    return mine
      ? `<button type="button" class="slot ${ui.slots?.has(i) ? 'open' : ''}" data-act="slot" data-arg="${i}" aria-label="Coluna ${i + 1}, vazia" ${ui.slots?.size ? '' : 'tabindex="-1"'}>${ui.slots?.has(i) ? 'Contratar aqui' : 'Vaga aberta'}</button>`
      : '<span class="slot"></span>';
  };
  const cells = Array.from({ length: SLOTS }, (_, i) => `<div class="cell">${cell(i)}</div>`).join('');
  return `<div class="board ${s.id} ${mine && ui.confirm ? 'drop' : ''}" data-act="board" data-arg="${s.id}">${cells}</div>`;
}

export function battleHTML(b, ui) {
  ui.b = b;
  ui.pending = !!b.sides.player.pending;
  const { player: p, enemy: e } = b.sides, cls = CLASSES[b.cls], pw = cls.power, why = whyNotPower(b);
  const unlocked = p.power.progress >= pw.req;
  // A mão abre em leque e se aperta para caber em 48rem.
  const n = p.hand.length, fan = i => `--r:${((i - (n - 1) / 2) * 2.2).toFixed(1)}deg;--y:${(Math.abs(i - (n - 1) / 2) ** 2 * 0.13).toFixed(2)}rem;${i && n > 4 ? `margin-left:${(37.6 / (n - 1) - 11.2).toFixed(2)}rem` : ''}`;
  const hint = ui.swap ? 'Clique nas cartas que quer trocar' : ui.hint || (b.active === 'player' ? `Senha ${String(p.turns).padStart(3, '0')} · Sua vez` : `Aguarde · Atendendo ${e.name}`);
  return `<section class="battle ${ui.swap ? 'choosing' : ''} ${ui.live ? 'live' : 'busy'}" style="--phase:-${((performance.now() % 60000) / 1000).toFixed(2)}s">
    <div class="table">
      <header class="top">
        <div class="foe-info"><strong>${e.name}</strong>${crystals(e)}
          <span class="counts"><span title="Cartas na mão">${icon('mao')} ${e.hand.length} na mão</span><span class="${e.deck.length <= 2 ? 'low' : ''}" title="Cartas no deck">${icon('deck')} ${e.deck.length} no deck</span>${fatigue(e)}</span>
          <span class="chips">${passives(e)}${field(e)}</span></div>
        ${hero(e, heroPortrait(b.enemyId, ENEMIES[b.enemyId].icon), ui, 'foe')}
        <div class="tools"><button type="button" class="btn small" data-act="log" aria-expanded="${!!ui.logOpen}">Registro</button><button type="button" class="btn small" data-act="menu">Menu</button></div>
      </header>
      ${board(b, e, ui)}
      <div class="mid"><p class="hint" aria-live="polite">${hint}</p>
        <button type="button" class="btn end ${ui.idle ? 'glow' : ''}" data-act="end" ${ui.live ? '' : 'disabled'}>${b.active === 'player' ? 'Encerrar turno' : 'Turno do inimigo'}</button></div>
      ${board(b, p, ui)}
      <footer class="bottom">
        <div class="me">
          ${hero(p, heroPortrait(b.cls, cls.icon), ui, 'mine')}
          <div class="me-side"><div class="gear">${gear(b, p)}</div>
            <button type="button" class="power ${ui.live && !why ? 'ready' : ''}" data-act="power" title="${pw.name}: ${pw.text} Requisito: ${pw.req} ${pw.reqText}. Recarga: ${pw.cooldown} turnos.">
              <span>${powerIcon(b.cls)}</span><small>${!unlocked ? `${p.power.progress}/${pw.req}` : p.power.cooldown ? `volta em ${p.power.cooldown}` : pw.name}</small></button></div>
          <div class="plate"><strong>${cls.name}</strong>${crystals(p)}</div>
        </div>
        <div class="hand">${ui.swap ? '' : p.hand.map((c, i) => cardHTML(c.id, { cost: getCost(b, 'player', c), act: 'hand', arg: c.uid, uid: c.uid, drag: true, style: fan(i),
          cls: `${ui.live && !whyNotPlay(b, 'player', c.uid) ? 'playable' : 'blocked'} ${ui.selected?.has(c.uid) ? 'selected' : ''}` })).join('')}</div>
        <div class="mine-info"><div class="pile ${p.deck.length <= 2 ? 'low' : ''} ${p.deck.length ? '' : 'empty'}" title="Cartas no seu deck"><b>${p.deck.length}</b><small>no deck</small></div>${fatigue(p)}
          <span class="chips">${passives(p)}${field(p)}${p.discount ? '<span class="chip on" title="Reposição">Próxima criatura: -1</span>' : ''}${p.spellDiscount ? `<span class="chip on">Próxima magia: -${p.spellDiscount}</span>` : ''}${p.copyNext ? '<span class="chip on">Próxima magia: em dobro</span>' : ''}${p.nextBuff ? `<span class="chip on">Próxima criatura: +${p.nextBuff.atk}/+${p.nextBuff.hp}</span>` : ''}</span></div>
      </footer>
    </div>
    ${ui.swap ? mulliganHTML(p, ui.swap) : ''}
    ${ui.logOpen ? `<aside class="drawer"><header><h3>Livro de ocorrências</h3><button type="button" class="btn small" data-act="log">Fechar</button></header><ol class="log">${ui.log.slice(-80).map(t => `<li class="${/^(Seu turno|Turno de)/.test(t) ? 'turn' : ''}">${t}</li>`).join('')}</ol></aside>` : ''}
    <svg class="arrow" aria-hidden="true"><path/></svg>
  </section>`;
}

// Troca inicial: acontece sobre a própria mesa, antes do primeiro turno.
function mulliganHTML(p, chosen) {
  return `<div class="mulligan"><h2>Sua mão inicial</h2>
    <div class="row">${p.hand.map(c => `<div class="pick ${chosen.has(c.uid) ? 'out' : ''}">${cardHTML(c.id, { act: 'swap', arg: c.uid })}<b>${chosen.has(c.uid) ? 'Trocar' : 'Manter'}</b></div>`).join('')}</div>
    <button type="button" class="btn big" data-act="start">${chosen.size ? `Trocar ${chosen.size} e começar` : 'Manter todas e começar'}</button></div>`;
}
