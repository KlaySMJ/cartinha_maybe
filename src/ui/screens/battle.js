// Controla a luta: seleção, ações do jogador, turno do inimigo e fim.
import { attack, canAttack, canHeroAttack, canOffer, choosePending, createBattle, def, endTurn, find, act, heroAttack, mulligan, offer, playCard, usePower, whyNotPlay, whyNotPower } from '../../engine/battle/index.js';
import { enemyAction } from '../../engine/ai/index.js';
import { battleSeed, enemyOf, loseBattle, winBattle } from '../../engine/run/index.js';
import { hideScene, showScene } from '../battle/scene.js';
import { animate, dealHand, sleep } from '../battle/animate.js';
import { nextStep } from '../battle/selection.js';
import { battleHTML } from '../battle/view.js';
import { closeModal, openModal } from '../components/modal.js';

export function battleScreen(app) {
  const b = createBattle({ deck: app.run.deck, enemyId: enemyOf(app.run), passives: app.run.passives, cls: app.run.cls, seed: battleSeed(app.run), record: true });
  const swap = new Set(), log = [];
  const started = Date.now();
  let sel = null, busy = false, notice = '', alive = true, logOpen = false;

  showScene(b);
  const live = () => alive && !busy && !b.winner && b.phase === 'main' && b.active === 'player';
  let lastSnap = null;
  function draw(snap = null) {
    if (!alive) return;
    lastSnap = snap;
    const on = !snap && live(), step = on ? nextStep(b, sel) : null, p = b.sides.player;
    const idle = on && !sel && !p.hand.some(c => !whyNotPlay(b, 'player', c.uid)) && !p.board.some(c => canAttack(b, c)) && !canHeroAttack(b, 'player') && !!whyNotPower(b);
    const focus = document.activeElement?.dataset;
    const key = focus?.act && [focus.act, focus.arg];
    app.root.innerHTML = battleHTML(snap || b, {
      live: on, idle, log, swap: b.phase === 'mulligan' ? swap : null, hint: notice || step?.hint, confirm: step?.kind === 'confirm',
      targets: new Set(step?.kind === 'slot' ? [] : step?.valid), slots: new Set(step?.kind === 'slot' ? step.valid : []), logOpen, selected: new Set(sel ? [sel.uid, ...(sel.tributes || []), ...(sel.targets || [])] : []),
    });
    const list = app.root.querySelector('.log');
    if (list) list.scrollTop = list.scrollHeight;
    if (key) app.root.querySelector(`[data-act="${key[0]}"]${key[1] ? `[data-arg="${key[1]}"]` : ''}`)?.focus({ preventScroll: true });
  }
  async function playEvents() {
    for (const ev of b.events.splice(0)) {
      if (!alive) return;
      if (ev.text) log.push(ev.text);
      draw(ev.snap);
      await animate(ev);
    }
  }
  // Executa uma jogada, anima e, se for a vez do inimigo, joga o turno dele.
  async function perform(fn) {
    sel = null; notice = ''; busy = true;
    try { fn(); } catch (e) { notice = e.message; }
    await playEvents();
    for (let i = 0; alive && b.active === 'enemy' && !b.winner; i++) {
      draw(b);
      await sleep(350);
      act(b, i < 60 ? enemyAction(b) : { t: 'end' });
      await playEvents();
    }
    busy = false;
    if (!alive) return;
    draw();
    if (b.winner) finish();
  }
  function finish() {
    const won = b.winner === 'player';
    const stat = { enemyId: b.enemyId, won, turns: b.sides.player.turns, ms: Date.now() - started, hp: Math.max(0, b.sides.player.hp), reason: b.endReason };
    (won ? winBattle : loseBattle)(app.run, stat);
    app.save();
    const why = b.endReason === 'deck' ? (won ? 'O inimigo comprou o quinto Quebra-Galho.' : 'Você comprou o quinto Quebra-Galho.') : won ? 'A vida do inimigo chegou a zero.' : 'Sua vida chegou a zero.';
    app.root.insertAdjacentHTML('beforeend', `<div class="over"><div class="modal-box"><h1>${won ? 'Missão cumprida!' : 'Missão fracassada'}</h1><p>${why}</p><button type="button" class="btn big" data-act="continue">Continuar</button></div></div>`);
    app.root.querySelector('[data-act="continue"]').focus();
  }
  // Se todas as escolhas foram feitas, joga a carta.
  function advance() {
    let step = nextStep(b, sel);
    if (step.kind === 'slot' && step.valid.length === 1) { sel.slot = step.valid[0]; step = nextStep(b, sel); }
    if (step.kind !== 'confirm') return draw();
    const s = sel;
    perform(() => playCard(b, 'player', s.uid, s));
  }
  function choose(target) {
    const step = nextStep(b, sel);
    if (step.kind === 'pending') { if (step.valid.includes(target)) perform(() => choosePending(b, target)); return; }
    if (!step.valid.includes(target)) { notice = /attack/i.test(sel.kind) && String(target).startsWith('hero') ? 'O herói só pode ser atacado com a mesa vazia.' : 'Esse alvo não é válido.'; draw(); return; }
    notice = '';
    if (step.kind === 'heroAttack') perform(() => heroAttack(b, target));
    else if (step.kind === 'attack') { const u = sel.uid; perform(() => attack(b, u, target)); }
    else { sel[step.kind === 'tribute' ? 'tributes' : 'targets'].push(target); advance(); }
  }
  function place(slot) {
    const step = nextStep(b, sel);
    if (step.kind !== 'slot') return;
    if (!step.valid.includes(slot)) { notice = 'Essa coluna está ocupada.'; draw(); return; }
    sel.slot = slot;
    advance();
  }
  const cancel = () => { if (busy) return; sel = null; notice = ''; draw(); };

  const actions = {
    swap(arg) { const u = Number(arg); swap.has(u) ? swap.delete(u) : swap.add(u); draw(); },
    async start() {
      if (busy || b.phase !== 'mulligan') return;
      busy = true;
      mulligan(b, [...swap]);
      draw(b.events[0].snap);
      await dealHand();
      if (alive) perform(() => {});
    },
    hand(arg, { drag }) {
      if (!live()) return;
      const uid = Number(arg);
      if (b.sides.player.pending) return;
      if (sel?.uid === uid && !drag) { if (nextStep(b, sel).kind === 'confirm') return advance(); return cancel(); }
      const why = whyNotPlay(b, 'player', uid);
      sel = why ? null : { kind: 'card', uid, tributes: [], targets: [] };
      notice = why;
      draw();
    },
    creature(arg, { drag }) {
      if (!live()) return;
      const uid = Number(arg), c = find(b, uid);
      if (b.sides.player.pending) return choose(uid);
      if (sel?.kind === 'heroAttack') return c.owner === 'enemy' ? choose(uid) : cancel();
      if (sel?.kind === 'card' && nextStep(b, sel).kind === 'slot') return c.owner === 'player' ? place(c.slot) : undefined;
      if (sel?.kind === 'card') return nextStep(b, sel).kind === 'confirm' ? (c.owner === 'player' ? advance() : undefined) : choose(uid);
      if (sel?.kind === 'attack' && c.owner === 'enemy') return choose(uid);
      if (c.owner === 'enemy') return;
      if (sel?.uid === uid && !drag) return cancel();
      // Sem criaturas inimigas não há o que escolher: o clique já ataca o herói.
      if (!drag && canAttack(b, c) && !b.sides.enemy.board.length) return perform(() => attack(b, uid, 'hero:enemy'));
      sel = canAttack(b, c) ? { kind: 'attack', uid } : null;
      notice = sel ? '' : c.attacks < 1 ? `${def(c).name} já atacou neste turno.` : c.sick ? `${def(c).name} só pode atacar no próximo turno.` : 'Sem ataque para usar.';
      draw();
    },
    slot(arg) {
      if (!live() || !sel) return;
      const kind = nextStep(b, sel).kind;
      if (kind === 'slot') place(Number(arg)); else if (kind === 'confirm') advance();
    },
    log() { logOpen = !logOpen; draw(busy ? lastSnap : null); },
    hero(arg, { drag }) {
      if (!live()) return;
      if (b.sides.player.pending || (sel && arg === 'hero:enemy')) return choose(arg);
      if (arg !== 'hero:player' || !b.sides.player.weapon) return;
      if (sel?.kind === 'heroAttack' && !drag) return cancel();
      if (!canHeroAttack(b, 'player')) { sel = null; notice = 'Você já atacou com a arma neste turno.'; return draw(); }
      if (!drag && !b.sides.enemy.board.length) return perform(() => heroAttack(b, 'hero:enemy'));
      sel = { kind: 'heroAttack', uid: 'hero:player' };
      notice = '';
      draw();
    },
    offer(arg) { if (live() && canOffer(b, find(b, Number(arg)))) perform(() => offer(b, Number(arg))); },
    board(arg) {
      if (!live() || !sel) return;
      if (arg === 'enemy' && /attack/i.test(sel.kind) && !b.sides.enemy.board.length) return choose('hero:enemy'); // arrastou até a mesa vazia
      if (arg === 'player' && sel.kind === 'card' && nextStep(b, sel).kind === 'confirm') advance();
    },
    power() { if (!live()) return; const why = whyNotPower(b); if (why) { sel = null; notice = why; draw(); } else perform(() => usePower(b)); },
    end() { if (live() && !b.sides.player.pending) perform(() => endTurn(b)); },
    menu() {
      openModal('Menu', `<div class="stack"><button type="button" class="btn" data-act="show-rules">Ver regras</button><button type="button" class="btn" data-act="show-deck">Ver meu deck</button>
        <button type="button" class="btn" data-act="leave">Sair (a run fica salva; esta luta recomeça)</button><button type="button" class="btn danger" data-act="quit-run">Abandonar a run</button></div>`);
    },
    leave() { closeModal(); app.title(); },
    continue() { app.next(); },
  };

  function arrow(e) {
    const path = app.root.querySelector('.arrow path');
    if (!path) return;
    const step = live() ? nextStep(b, sel) : null;
    const from = app.root.querySelector(sel?.kind === 'heroAttack' || b.sides.player.pending ? '.hero.mine' : `[data-uid="${sel?.uid}"]`);
    if (!step || step.kind === 'confirm' || !from) { path.setAttribute('d', ''); return; }
    const r = from.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + 10;
    path.setAttribute('d', `M${x},${y} Q${(x + e.clientX) / 2},${Math.min(y, e.clientY) - 50} ${e.clientX},${e.clientY}`);
  }
  const key = e => {
    if (e.key === 'Escape') cancel();
    if (e.key.toLowerCase() === 'e' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) actions.end();
  };
  return { battle: b, draw, actions, key, cancel, move: arrow, destroy() { alive = false; hideScene(); } };
}
