import { CLASSES } from '../../data/classes/index.js';
import { LAST_ROUND, playerHp } from '../../data/config.js';
import { ENEMIES } from '../../data/enemies/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { heroPortrait, portrait } from '../art/index.js';
import { powerIcon } from '../art/icons.js';
import { enemyOf } from '../../engine/run/index.js';

export function missionScreen(app) {
  const { run } = app, e = ENEMIES[enemyOf(run)], cls = CLASSES[run.cls], pw = cls.power;
  const chip = id => `<li><span class="art">${portrait('p_' + id, PASSIVES[id].icon)}</span><span><b>${PASSIVES[id].name}</b> ${PASSIVES[id].text}</span></li>`;
  const hp = playerHp(run.round) + run.passives.reduce((n, id) => n + (PASSIVES[id].extraHp || 0), 0);
  return {
    draw() {
      app.root.innerHTML = `<section class="screen"><p class="round">Rodada ${run.round} de ${LAST_ROUND}</p>
        <article class="poster"><h1>${e.mission}</h1><div class="foe">${heroPortrait(enemyOf(run), e.icon)}</div><h2>${e.name}</h2><div class="lives"><span>Inimigo <b class="life">${e.hp}</b></span><span>Você <b class="life">${hp}</b></span></div><p>${e.tip}</p>
          ${e.passive ? `<p class="warn"><b>${PASSIVES[e.passive].name}:</b> ${PASSIVES[e.passive].text}</p>` : ''}</article>
        <ul class="kit">${[cls.passive, ...run.passives].map(chip).join('')}<li><span class="art mega">${powerIcon(run.cls)}</span><span><b>${pw.name}</b> ${pw.text} Libera com ${pw.req} ${pw.reqText}. Recarga de ${pw.cooldown} turnos.</span></li></ul>
        <div class="row"><button type="button" class="btn" data-act="show-deck">Ver deck (${run.deck.length})</button><button type="button" class="btn big" data-act="fight">Aceitar missão</button></div></section>`;
    },
    actions: { fight() { app.battle(); } },
  };
}
