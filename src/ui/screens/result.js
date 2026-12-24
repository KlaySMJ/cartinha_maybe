import { ENEMIES } from '../../data/enemies/index.js';
const time = ms => `${Math.floor(ms / 60000)}:${String(Math.round(ms / 1000) % 60).padStart(2, '0')}`;
export function resultScreen(app) {
  const { run } = app, won = run.stage === 'vitoria';
  return {
    draw() {
      app.root.innerHTML = `<section class="screen"><h1>${won ? 'Você completou o protótipo!' : 'A run acabou'}</h1><p>${won ? 'As 3 missões foram cumpridas.' : 'A guilda já está preparando seu próximo contrato.'}</p>
        <table class="stats"><thead><tr><th>Rodada</th><th>Inimigo</th><th>Resultado</th><th>Turnos</th><th>Vida final</th><th>Tempo</th></tr></thead>
        <tbody>${run.stats.map((s, i) => `<tr><td>${i + 1}</td><td>${ENEMIES[s.enemyId].icon} ${ENEMIES[s.enemyId].name}</td><td>${s.won ? 'Vitória' : s.reason === 'deck' ? 'Derrota por deck vazio' : 'Derrota'}</td><td>${s.turns}</td><td>${s.hp}</td><td>${time(s.ms)}</td></tr>`).join('')}</tbody></table>
        <div class="row"><button type="button" class="btn" data-act="show-deck">Ver deck final</button><button type="button" class="btn big" data-act="new-run">Nova run</button></div></section>`;
    },
    actions: { 'new-run'() { app.classes(); } },
  };
}
