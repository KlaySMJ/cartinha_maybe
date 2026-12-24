import { loadRun } from '../lib/storage.js';
export function titleScreen(app) {
  const saved = loadRun();
  return {
    draw() {
      app.root.innerHTML = `<section class="screen title"><h1 class="logo">Guild <span>for</span> Hire</h1>
        <p>A guilda invocou os heróis errados. As missões continuam as mesmas.</p>
        <div class="stack">${saved ? `<button type="button" class="btn big" data-act="resume">Continuar (rodada ${saved.round})</button>` : ''}
        <button type="button" class="btn ${saved ? '' : 'big'}" data-act="new-run">Nova run</button><button type="button" class="btn" data-act="show-rules">Como jogar</button></div>
        <p class="note">Protótipo: 3 rodadas.${saved ? ' Começar uma nova run apaga a salva.' : ''}</p></section>`;
    },
    actions: { resume() { app.run = saved; app.next(); }, 'new-run'() { app.classes(); } },
  };
}
