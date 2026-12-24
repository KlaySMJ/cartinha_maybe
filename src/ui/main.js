// Ponto de entrada: troca de telas, salvamento e ações comuns.
import { newRun } from '../engine/run/index.js';
import { deckHTML } from './components/card.js';
import { setupInspector } from './components/inspector.js';
import { closeModal, modalOpen, openModal } from './components/modal.js';
import { rulesHTML } from './components/rules.js';
import { listen } from './lib/input.js';
import { clearRun, saveRun } from './lib/storage.js';
import { battleScreen } from './screens/battle.js';
import { classScreen } from './screens/classes.js';
import { missionScreen } from './screens/mission.js';
import { packScreen, passiveScreen } from './screens/reward.js';
import { resultScreen } from './screens/result.js';
import { titleScreen } from './screens/title.js';

const STAGES = { missao: missionScreen, pacote: packScreen, passiva: passiveScreen, derrota: resultScreen, vitoria: resultScreen };
let screen = null;
const show = make => { screen?.destroy?.(); closeModal(); hideInspector(); screen = make(app); screen.draw(); scrollTo(0, 0); };

const app = {
  root: document.getElementById('app'),
  run: null,
  save() { saveRun(app.run); },
  start(cls) { app.run = newRun(Math.floor(Math.random() * 2 ** 31), cls); app.save(); app.next(); },
  next() { show(STAGES[app.run.stage]); },
  battle() { show(battleScreen); },
  classes() { show(classScreen); },
  title() { show(titleScreen); },
};

const common = {
  'show-rules'() { openModal('Como jogar', rulesHTML()); },
  'show-deck'() { openModal(`Seu deck (${app.run.deck.length})`, deckHTML(app.run.deck)); },
  'close-modal'() { closeModal(); },
  'quit-run'() { openModal('Abandonar a run?', '<div class="stack"><p>O progresso desta run será apagado.</p><button type="button" class="btn danger" data-act="quit-yes">Sim, abandonar</button><button type="button" class="btn" data-act="close-modal">Continuar jogando</button></div>'); },
  'quit-yes'() { clearRun(); app.title(); },
};

const hideInspector = setupInspector(() => screen?.battle);
listen(document.body, (name, arg, info) => {
  hideInspector();
  const fn = screen.actions[name] || common[name];
  fn?.(arg, info);
});
document.addEventListener('keydown', e => {
  if (modalOpen()) { if (e.key === 'Escape') closeModal(); return; }
  screen.key?.(e);
});
document.addEventListener('contextmenu', e => { if (screen.cancel) { e.preventDefault(); screen.cancel(); } });
document.addEventListener('pointermove', e => screen.move?.(e));
show(titleScreen);
