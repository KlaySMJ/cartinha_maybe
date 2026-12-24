// Transforma os eventos do motor em animações, um por vez.
import { cardHTML } from '../components/card.js';
import { CLASSES } from '../../data/classes/index.js';
import { INK } from '../art/shared.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const sleep = ms => new Promise(r => setTimeout(r, ms));
const el = t => (typeof t === 'string' ? document.querySelector(`[data-hero="${t.slice(5)}"]`) : document.querySelector(`.board [data-uid="${t}"]`));
const run = (node, frames, options) => (node && !calm ? node.animate(frames, typeof options === 'number' ? { duration: options, easing: 'ease-out' } : options) : null);
const middle = node => { const r = node.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
let lunge = null; // quem está avançando, para voltar ao lugar depois do golpe

// Elemento solto sobre a tela, que se apaga sozinho.
function overlay(cls, [x, y], html, ms) {
  const n = document.createElement('div');
  n.className = cls; n.innerHTML = html; n.style.left = x + 'px'; n.style.top = y + 'px';
  document.body.append(n);
  setTimeout(() => n.remove(), ms);
  return n;
}
const float = (target, text, cls) => { const n = el(target); if (n) overlay(`float ${cls}`, middle(n), text, 900); };
async function flash(html, ms) {
  const f = document.createElement('div');
  f.className = 'flash'; f.innerHTML = html;
  document.body.append(f);
  const scale = getComputedStyle(f.firstElementChild).transform === 'none' ? 1 : 1.6;
  run(f.firstElementChild, [{ transform: `scale(${scale * 1.5}) rotate(-5deg)`, opacity: 0 }, { transform: `scale(${scale * 0.96})`, opacity: 1, offset: 0.7 }, { transform: `scale(${scale})` }], 200);
  await sleep(ms);
  f.remove();
}
function shake(power) {
  const d = Math.min(12, 2 + power * 1.6);
  run(document.querySelector('.table'), [{ transform: 'none' }, { transform: `translate(${d}px,${-d / 2}px)` }, { transform: `translate(${-d}px,${d / 2}px)` }, { transform: `translate(${d / 2}px,${d / 3}px)` }, { transform: 'none' }], 240);
}
function impact(at, power) {
  if (calm) return;
  const pts = Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2, r = i % 2 ? 22 : 40 + (i % 4) * 4; return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`; }).join(' ');
  const n = overlay('hit', at, `<svg viewBox="0 0 100 100"><polygon points="${pts}" fill="#fff3b0" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`, 230);
  const s = Math.min(1.5, 0.6 + power * 0.12);
  run(n, [{ transform: `scale(${s * 0.4}) rotate(-20deg)` }, { transform: `scale(${s})`, offset: 0.45 }, { transform: `scale(${s * 1.15})`, opacity: 0 }], { duration: 230, fill: 'forwards' });
}
// Corte que atravessa o alvo na direção do golpe.
function slash(at, angle, power) {
  if (calm) return;
  const n = overlay('slash', at, `<svg viewBox="0 0 120 120"><path d="M8 84 Q60 6 112 44 Q64 34 8 84Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`, 260);
  const s = Math.min(1.5, 0.85 + power * 0.07), turn = `rotate(${angle}deg)`;
  run(n, [{ transform: `${turn} scale(${s}) `, clipPath: 'inset(0 100% 0 0)' }, { transform: `${turn} scale(${s})`, clipPath: 'inset(0 0 0 0)', offset: 0.4 }, { transform: `${turn} scale(${s * 1.08})`, clipPath: 'inset(0 0 0 100%)' }], { duration: 250, fill: 'forwards' });
}
// Quem apanha recua para longe do golpe, fecha os olhos e pisca em vermelho.
function flinch(node, dx = 0, dy = 0) {
  const far = Math.hypot(dx, dy) || 1, x = (dx / far) * 16, y = (dy / far) * 10, tilt = x >= 0 ? 9 : -9;
  const red = 'sepia(1) saturate(7) hue-rotate(-45deg)';
  run(node.querySelector('.front'), [{ transform: 'none', filter: 'brightness(2.4)' }, { transform: `translate(${x}px,${y}px) rotate(${tilt}deg) scale(1.06,.86)`, filter: red, offset: 0.25 }, { transform: `translate(${x * 0.5}px,${y * 0.4}px) rotate(${-tilt * 0.5}deg) scale(.97,1.05)`, filter: red, offset: 0.55 }, { transform: 'none', filter: 'none' }], 440);
  run(node.querySelector('.eyes'), [{ transform: 'scaleY(.12)' }, { transform: 'scaleY(.12)', offset: 0.75 }, { transform: 'none' }], 460);
}
function dust(node) {
  if (calm) return;
  const r = node.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const side = i < 4 ? -1 : 1, k = i % 4;
    run(overlay('puff', [r.left + r.width / 2 + side * r.width * 0.42, r.bottom - 6], '', 480), [{ transform: 'scale(.5)', opacity: 1 }, { transform: `translate(${side * (18 + k * 16)}px,${-6 - k * 9}px) scale(${1.1 - k * 0.15})`, opacity: 0.9, offset: 0.5 }, { transform: `translate(${side * (28 + k * 20)}px,${-10 - k * 12}px) scale(.2)`, opacity: 0 }], { duration: 460, fill: 'forwards', easing: 'ease-out' });
  }
}

// Os heróis reagem: encolhem quando apanham, riem quando o outro apanha, saltam ao usar o poder.
const POSES = {
  riso: [[0, -9, 0, -9, 0, -6, 0].map(y => ({ transform: `translateY(${y}px) rotate(${y / 3}deg)` })), 520],
  salto: [[{ transform: 'none' }, { transform: 'scale(1.08,.88)' }, { transform: 'translateY(-34px) scale(.96,1.08) rotate(-5deg)' }, { transform: 'scale(1.05,.93)' }, { transform: 'none' }], 520],
  gesto: [[{ transform: 'none' }, { transform: 'translate(8px,-10px) rotate(6deg)' }, { transform: 'none' }], 300],
};
const react = (who, pose) => run(document.querySelector(`.hero.${who} .front`), ...POSES[pose]);

const SHOW = {
  async attack(ev) {
    const a = el(ev.uid), t = el(ev.target);
    lunge = null;
    if (!a || !t) return;
    const [ax, ay] = middle(a), [tx, ty] = middle(t), dx = (tx - ax) * 0.75, dy = (ty - ay) * 0.75;
    a.style.zIndex = 5;
    run(a, [{ transform: 'none' }, { transform: `translate(${-dx * 0.12}px,${-dy * 0.16}px) scale(1.12) rotate(${dx > 0 ? -5 : 5}deg)`, offset: 0.55, easing: 'cubic-bezier(.7,0,1,.6)' }, { transform: `translate(${dx}px,${dy}px) scale(1.05) rotate(${dx > 0 ? 6 : -6}deg)` }], { duration: 330, fill: 'forwards' });
    // O personagem recua o corpo, toma impulso e se estica no golpe.
    run(a.querySelector('.front'), [{ transform: 'none' }, { transform: 'scale(1.08,.86) translateY(4px)', offset: 0.5, easing: 'ease-in' }, { transform: `scale(.94,1.14) rotate(${dx >= 0 ? 8 : -8}deg)` }], { duration: 330, fill: 'forwards' });
    lunge = { uid: ev.uid, dx, dy };
    await sleep(calm ? 60 : 330);
  },
  async damage(ev) {
    const lunge0 = lunge, back = lunge && el(lunge.uid);
    if (back) { back.style.zIndex = 5; run(back, [{ transform: `translate(${lunge.dx}px,${lunge.dy}px)` }, { transform: `translate(${lunge.dx}px,${lunge.dy}px)`, offset: 0.25 }, { transform: 'none' }], 340); }
    const top = Math.max(...ev.hits.map(h => h.n));
    for (const h of ev.hits) {
      float(h.target, '-' + h.n, 'dmg');
      const n = el(h.target);
      if (!n) continue;
      if (lunge && h.target === lunge.uid) { setTimeout(() => n.isConnected && flinch(n, -lunge0.dx, -lunge0.dy), calm ? 0 : 130); continue; }
      if (lunge) slash(middle(n), (Math.atan2(lunge.dy, lunge.dx) * 180) / Math.PI + 90, h.n);
      if (!lunge || h.n >= 4) impact(middle(n), h.n);
      flinch(n, lunge?.dx, lunge?.dy);
      if (!n.classList.contains('hero')) run(n, [{ transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-3px)' }, {}], 260);
    }
    // Só golpes fortes tremem a mesa e seguram a cena por um instante.
    if (ev.hits.some(h => h.target === 'hero:enemy')) react('mine', 'riso');
    if (ev.hits.some(h => h.target === 'hero:player')) { react('foe', 'riso'); float('hero:enemy', 'Ha!', 'laugh'); }
    if (top >= 4) shake(top);
    lunge = null;
    await sleep(top >= 4 ? 540 : 460);
  },
  async death(ev) {
    for (const u of ev.uids) {
      const n = el(u);
      if (!n) continue;
      const s = overlay('stamp', [0, 0], n.classList.contains('hired') ? 'DISPENSADO' : 'RESOLVIDO', 640), [x, y] = middle(n);
      s.style.left = x - s.offsetWidth / 2 + 'px'; s.style.top = y - s.offsetHeight / 2 + 'px'; s.style.rotate = '-13deg';
      run(s, [{ transform: 'scale(2.6)', opacity: 0 }, { transform: 'scale(.92)', opacity: 1, offset: 0.2 }, { transform: 'scale(1)', opacity: 1, offset: 0.65 }, { transform: 'translateY(40px) scale(.9)', opacity: 0 }], { duration: 630, fill: 'forwards' });
      run(n, [{ filter: 'grayscale(0)' }, { transform: 'scale(.95)', filter: 'grayscale(1)', offset: 0.2 }, { transform: 'scale(.95)', filter: 'grayscale(1)', offset: 0.62, opacity: 1 }, { transform: 'translateY(60px) rotate(10deg) scale(.8)', filter: 'grayscale(1)', opacity: 0 }], { duration: 630, fill: 'forwards' });
    }
    await sleep(600);
  },
  async summon(ev) {
    const n = el(ev.uid);
    run(n, [{ opacity: 0, transform: 'translateY(-60px) scale(1.35) rotate(-6deg)' }, { opacity: 1, transform: 'translateY(0) scale(1.06, .9)', offset: 0.6, easing: 'ease-out' }, { transform: 'none' }], { duration: 290, easing: 'ease-in' });
    if (n) setTimeout(() => n.isConnected && dust(n), calm ? 0 : 165);
    await sleep(320);
  },
  async weapon() { run(document.querySelector('.weapon'), [{ transform: 'scale(1.5) rotate(-14deg)' }, { transform: 'none' }], 280); await sleep(260); },
  async smoke(ev) { if (ev.n < 0) float('hero:' + ev.side, 'Puf!', 'buff'); run(document.querySelector('.smoke'), [{ transform: 'scale(1.6)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], 280); await sleep(300); },
  async buff(ev) { float(ev.target, ev.text2, 'buff'); run(el(ev.target), [{ transform: 'none' }, { transform: 'scale(1.1)', filter: 'brightness(1.35)' }, { transform: 'none' }], 260); await sleep(300); },
  async heal(ev) { float(ev.target, '+' + ev.n, 'buff'); await sleep(350); },
  async play(ev) { react(ev.side === 'enemy' ? 'foe' : 'mine', 'gesto'); if (ev.side === 'enemy') await flash(cardHTML(ev.id), 950); },
  async turn(ev) { await flash(`<div class="banner ${ev.side === 'player' ? '' : 'foe'}">${ev.side === 'player' ? 'Sua vez' : ev.snap.sides.enemy.name}</div>`, 650); },
  async copy() { await flash('<div class="banner">Copiado!</div>', 550); },
  async power(ev) { react('mine', 'salto'); shake(4); await flash(`<div class="banner">${CLASSES[ev.snap.cls].power.name}!</div>`, 700); },
  async burn() { await flash('<div class="banner foe">Mão cheia: carta descartada</div>', 750); },
  async draw(ev) {
    if (ev.side === 'player') run(document.querySelector(`.hand [data-uid="${ev.uid}"]`), [{ transform: 'translate(180px,60px) rotate(14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 220);
    await sleep(ev.side === 'player' ? 200 : 40);
  },
};
// Depois da troca, as cartas descem do centro da mesa para a mão.
export async function dealHand() {
  document.querySelectorAll('.hand .card').forEach((n, i) => run(n, [{ transform: 'translateY(-24rem) scale(1.25)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: i * 70, fill: 'backwards', easing: 'cubic-bezier(.3,0,.2,1.2)' }));
  await sleep(calm ? 0 : 560);
}
export const animate = async ev => { await SHOW[ev.t]?.(ev); };
