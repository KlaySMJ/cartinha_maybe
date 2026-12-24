// Escolha da classe no começo da run.
import { CLASSES } from '../../data/classes/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { heroPortrait } from '../art/index.js';
import { deckHTML } from '../components/card.js';
import { openModal } from '../components/modal.js';

export function classScreen(app) {
  const ready = Object.keys(CLASSES).filter(id => CLASSES[id].deck);
  return {
    draw() {
      app.root.innerHTML = `<section class="screen"><h1>Quem aceita o serviço?</h1>
        <div class="classes">${ready.map(id => { const c = CLASSES[id]; return `<article class="class-card"><div class="foe">${heroPortrait(id, c.icon)}</div><h2>${c.name}</h2>${c.pitch ? `<p class="pitch">${c.pitch}</p>` : ''}
          <p><b>${PASSIVES[c.passive].name}.</b> ${PASSIVES[c.passive].text}</p><p><b>${c.power.name}.</b> ${c.power.text}</p>
          <div class="row"><button type="button" class="btn small" data-act="class-deck" data-arg="${id}">Ver deck</button><button type="button" class="btn big" data-act="pick-class" data-arg="${id}">Contratar</button></div></article>`; }).join('')}</div>
        <button type="button" class="btn" data-act="back-title">Voltar</button></section>`;
    },
    actions: {
      'pick-class'(id) { app.start(id); },
      'class-deck'(id) { openModal(`Deck inicial: ${CLASSES[id].name}`, deckHTML(CLASSES[id].deck)); },
      'back-title'() { app.title(); },
    },
  };
}
