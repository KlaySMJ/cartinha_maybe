import { CLASSES } from '../../data/classes/index.js';
import { MIN_DECK } from '../../data/config.js';
import { PASSIVES } from '../../data/passives/index.js';
import { refusePack, takePack, takePassive } from '../../engine/run/index.js';
import { portrait } from '../art/index.js';
import { cardHTML, deckHTML } from '../components/card.js';

export function packScreen(app) {
  const { run } = app;
  let removing = false;
  const done = fn => { fn(); app.save(); app.next(); };
  const self = {
    draw() {
      const canRemove = run.deck.length > MIN_DECK;
      app.root.innerHTML = removing
        ? `<section class="screen"><h1>Remover 1 carta</h1><p>Você recusa os pacotes e tira esta carta do deck até o fim da run.</p>${deckHTML(run.deck, { act: 'remove' })}<button type="button" class="btn" data-act="back">Voltar aos pacotes</button></section>`
        : `<section class="screen"><h1>Escolha um pacote</h1><p>Todas as cartas do pacote entram no seu deck, que tem ${run.deck.length} cartas.</p>
          <div class="packs">${run.offer.map((p, i) => `<article class="pack"><h2>${CLASSES[run.cls].archetypes[p.arch]}</h2><div class="row">${p.cards.map(id => cardHTML(id)).join('')}</div><button type="button" class="btn big" data-act="take" data-arg="${i}">Levar este</button></article>`).join('')}</div>
          <div class="row"><button type="button" class="btn" data-act="show-deck">Ver deck</button><button type="button" class="btn" data-act="refuse">${canRemove ? 'Recusar e remover 1 carta' : 'Recusar'}</button></div></section>`;
    },
    actions: {
      take(i) { done(() => takePack(run, Number(i))); },
      refuse() { if (run.deck.length > MIN_DECK) { removing = true; self.draw(); } else done(() => refusePack(run, null)); },
      remove(i) { done(() => refusePack(run, Number(i))); },
      back() { removing = false; self.draw(); },
    },
  };
  return self;
}

export function passiveScreen(app) {
  const { run } = app;
  return {
    draw() {
      app.root.innerHTML = `<section class="screen"><h1>Escolha uma passiva</h1><p>Vale até o fim da run.</p>
        <div class="row">${run.offer.map((id, i) => `<button type="button" class="perk" data-act="perk" data-arg="${i}"><span class="art">${portrait('p_' + id, PASSIVES[id].icon)}</span><b>${PASSIVES[id].name}</b><span>${PASSIVES[id].text}</span><small>${PASSIVES[id].cls === 'geral' ? 'Geral' : CLASSES[run.cls].name}</small></button>`).join('')}</div></section>`;
    },
    actions: { perk(i) { takePassive(run, Number(i)); app.save(); app.next(); } },
  };
}
