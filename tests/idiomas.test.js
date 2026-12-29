// Fase 3: textos padronizados e idiomas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { USA_ARMA } from '../src/engine/run/rewards.js';

test('padronização: cartas e passivas usam os termos combinados', () => {
  for (const [id, x] of [...Object.entries(CARDS), ...Object.entries(PASSIVES)]) assert.doesNotMatch(x.text || '', /recuper|\bdeck\b|devolva|ganh\w+ \+/i, id);
});
test('Freela: a lista das cartas que dependem de arma acompanha o texto delas', () => {
  const tipos = Object.values(CLASSES).flatMap(c => Object.keys(c.archetypes).filter(a => a !== c.novo.arch));
  const pede = Object.keys(CARDS).filter(id => tipos.includes(CARDS[id].arch) && CARDS[id].type !== 'arma' && /arma|Arremesso|Kunai/i.test(CARDS[id].text || ''));
  assert.deepEqual([...USA_ARMA].sort(), pede.sort());
});
