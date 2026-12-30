// Joga as mesmas lutas em um idioma e escreve o que aconteceu. Quem compara é tests/idiomas.test.js.
// O idioma vale para o processo inteiro, então cada um roda no seu.
const [, , lingua] = process.argv;
globalThis.document = {}; globalThis.localStorage = { getItem: k => (k === 'guild-for-hire.idioma' ? lingua : null), setItem() {}, removeItem() {} };
await import('../../src/idiomas/aplica.js');
const { enemyAction } = await import('../../src/engine/ai/index.js');
const { act, attackTargets, canAttack, canHeroAttack, createBattle, heroAttackTargets, mulligan, validTargets, whyNotPlay, whyNotPower } = await import('../../src/engine/battle/index.js');
const { CARDS } = await import('../../src/data/cards/index.js');
const { CLASSES } = await import('../../src/data/classes/index.js');
const { ENEMIES } = await import('../../src/data/enemies/index.js');

function jogada(b) {
  const p = b.sides.player;
  if (b.turnos !== p.turns && !whyNotPower(b)) { b.turnos = p.turns; return { t: 'power' }; }
  for (const c of p.hand) {
    const d = CARDS[c.id]; if (d.tribute || whyNotPlay(b, 'player', c.uid)) continue;
    const targets = (d.target || []).map(x => validTargets(b, 'player', x, d)[0]); if (targets.includes(undefined)) continue;
    return { t: 'play', uid: c.uid, targets };
  }
  if (canHeroAttack(b, 'player')) { const alvo = heroAttackTargets(b, 'player')[0]; if (alvo !== undefined) return { t: 'heroAttack', target: alvo }; }
  for (const c of p.board) if (canAttack(b, c)) { const alvo = attackTargets(b, c)[0]; if (alvo !== undefined) return { t: 'attack', uid: c.uid, target: alvo }; }
  return { t: 'end' };
}
const lutas = [], textos = [];
for (const cls of Object.keys(CLASSES)) for (const enemyId of Object.keys(ENEMIES)) {
  const deck = [...CLASSES[cls].deck, ...(CLASSES[cls].novo?.deck ?? []), ...Object.keys(CARDS).filter(id => CARDS[id].special === cls)];
  const b = createBattle({ cls, deck, enemyId, seed: 7, novas: true, record: true }); mulligan(b, []);
  for (let i = 0; i < 600 && !b.winner; i++) {
    try { act(b, b.active === 'player' ? jogada(b) : enemyAction(b)); } catch { act(b, { t: 'end' }); }
    for (const e of b.events) for (const k of ['text', 'text2']) if (e[k]) textos.push(e[k]);
    b.events.length = 0;
  }
  const lado = s => [s.hp, s.turns, s.deck.length, s.discard.map(c => c.id), s.board.map(c => [c.id, c.atk, c.hp])];
  lutas.push([cls, enemyId, b.winner, lado(b.sides.player), lado(b.sides[enemyId] ?? b.sides.enemy)]);
}
process.stdout.write(JSON.stringify({ lutas, textos, nomes: Object.values(CARDS).map(c => c.name) }));
