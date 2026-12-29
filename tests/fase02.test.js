// Fase 2 do PRD: catálogo de palavras-chave, e textos que a tela usa.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { PALAVRAS, palavrasDe, trocaPalavras } from '../src/data/keywords.js';
import { PIADAS } from '../src/ui/textos.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import * as B from '../src/engine/battle/index.js';
import { enemyAction } from '../src/engine/ai/index.js';
import { desenhaDiario, frase, novoDiario } from '../src/ui/diario.js';

test('Palavras-chave: toda palavra de carta existe, todo termo do catálogo é usado, e a troca não muda o texto', () => {
  const textos = [...Object.values(CARDS), ...Object.values(PASSIVES)].map(d => [...(d.kw || []), d.tribute ? 'Tributo' : '', d.text || ''].join('. '));
  for (const d of Object.values(CARDS)) for (const k of d.kw || []) assert.ok(PALAVRAS[k], `${d.name}: ${k}`);
  for (const k in PALAVRAS) assert.ok(textos.some(t => palavrasDe(t).includes(k)), k);
  for (const t of textos) assert.equal(trocaPalavras(t, m => m), t);
});

test('Palavras-chave: reconhece as formas do verbo e não se confunde com nome nem com frase comum', () => {
  assert.deepEqual(palavrasDe('Ao entrar: Cale uma criatura inimiga.'), ['Calar', 'Ao entrar']);
  assert.deepEqual(palavrasDe('Inverta uma criatura aliada. Compre 1 carta.'), ['Inverter']);
  assert.deepEqual(palavrasDe('Capture uma criatura inimiga com até 2 de vida.'), ['Capturar']);
  assert.deepEqual(palavrasDe('Precisa de uma criatura sua em campo. Herói Atropelado.'), []);
});

test('Piadas: ficam desligadas, e os textos continuam nos dados', () => {
  assert.equal(PIADAS, false); assert.ok(Object.values(CARDS).filter(d => d.fine).length >= 448);
});

// ---------- histórico da luta ----------
function joga(enemyId, seed, turnos, cls = 'cacador') {
  const b = B.createBattle({ deck: [...CLASSES[cls].deck, ...CLASSES[cls].deck], cls, enemyId, seed, record: true }), d = novoDiario(), ve = () => { for (const ev of b.events.splice(0)) { d.anota(ev); d.mostrou(ev); } };
  B.mulligan(b, []); ve();
  for (let i = 0; i < turnos && !b.winner; i++) {
    for (const c of [...b.sides.player.hand]) if (!b.winner && b.active === 'player' && !CARDS[c.id].target && !CARDS[c.id].tribute && !B.whyNotPlay(b, 'player', c.uid)) { B.playCard(b, 'player', c.uid, {}); ve(); }
    if (!b.winner && b.active === 'player') B.endTurn(b); ve();
    for (let k = 0; k < 60 && b.active === 'enemy' && !b.winner; k++) { B.act(b, enemyAction(b)); ve(); }
  }
  return { b, d, l: d.linhas() };
}
const textos = (d, b) => d.linhas().map(l => frase(l, b.sides.enemy.name));
test('Histórico: toda luta vira jogadas com frase e desenho, sem erro, contra todos os chefes', () => {
  for (const id of Object.keys(ENEMIES)) {
    const { l, d, b } = joga(id, 4, 7); assert.ok(l.length > 8, id);
    for (const x of textos(d, b)) assert.ok(x.length > 3 && !/undefined|null|NaN|\[object/.test(x), `${id}: ${x}`);
    const h = desenhaDiario(l, b.sides.enemy.name, k => `<i>${k}</i>`); assert.ok(!/undefined|null|NaN|\[object/.test(h), id);
    assert.deepEqual(JSON.parse(JSON.stringify(d.salvo())), d.salvo()); assert.ok(l.some(x => x.t > 0) && l.some(x => x.t < 0));
    for (const x of l) if (x.k === 'compra' && x.l === 'enemy') assert.ok(x.r.every(r => r.q === 'mao'), id);
  }
});
test('Histórico: o dano e as mortes ficam na jogada que os causou', () => {
  const { d, b } = joga('troll', 4, 6), a = d.linhas().filter(l => l.k === 'ataca'); assert.ok(a.length > 1);
  assert.ok(a.every(l => l.r.length)); assert.ok(a.some(l => l.r.some(r => r.d))); assert.ok(textos(d, b).some(x => /atacou/.test(x)));
});
test('Histórico: carta comprada pelo inimigo não tem nome, e passiva secreta não aparece antes da hora', () => {
  const { b, d } = joga('rodolf', 9, 6), T = textos(d, b); assert.ok(T.some(x => /Rodolf comprou.*carta escondida/.test(x)));
  assert.ok(!b.sides.enemy.once.rise); assert.ok(!T.some(x => x.includes(PASSIVES[b.sides.enemy.passives.find(i => PASSIVES[i].secret)].name)));
});
test('Histórico: só mostra o que já foi animado e volta igual depois de salvo', () => {
  const { b, d } = joga('lobo', 3, 2); assert.ok(textos(d, b).some(x => /^Você comprou/.test(x)));
  const antes = JSON.stringify(d.linhas()); B.endTurn(b); const evs = b.events.splice(0); for (const ev of evs) d.anota(ev);
  assert.equal(JSON.stringify(d.linhas()), antes); for (const ev of evs) d.mostrou(ev); assert.notEqual(JSON.stringify(d.linhas()), antes);
  const volta = novoDiario(JSON.parse(JSON.stringify(d.salvo()))); assert.deepEqual(volta.linhas().map(l => frase(l, 'Lobo')), d.linhas().map(l => frase(l, 'Lobo')));
  assert.ok(desenhaDiario(d.linhas(), 'Lobo', () => '').includes('Seu turno 1')); assert.ok(desenhaDiario([], 'Lobo', () => '').includes('Nada'));
});
