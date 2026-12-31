// Falas dos chefes: todo chefe tem as suas, com os três momentos certos, sem repetir e com intervalo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMIES } from '../src/data/enemies/index.js';
import { FALAS_CHEFES, fala, motivos, novaConversa } from '../src/ui/falas.js';

const sim = () => 0, nao = () => .99, foto = (enemyId, hp, meu = 18) => ({ enemyId, sides: { enemy: { hp, maxHp: 20 }, player: { hp: meu, maxHp: 18 } } });

test('todo chefe tem começo, metade e derrota, e nenhuma frase se repete', () => {
  assert.deepEqual(Object.keys(FALAS_CHEFES).sort(), Object.keys(ENEMIES).sort());
  for (const [id, f] of Object.entries(FALAS_CHEFES)) { for (const m of ['comeco', 'metade', 'derrota']) assert.ok(f[m], id + ' ' + m); assert.equal(new Set(Object.values(f)).size, Object.keys(f).length, id); }
});
test('cada momento fala uma vez, e só metade e derrota ignoram o intervalo de 2 turnos', () => {
  const c = novaConversa('silverpawn'); assert.equal(fala(c, 'comeco', 1, sim).id, 'silverpawn_comeco'); assert.equal(fala(c, 'comeco', 1, sim), undefined);
  assert.equal(fala(c, 'habilidade', 2, sim), undefined); assert.ok(fala(c, 'metade', 2, sim)); assert.equal(fala(c, 'habilidade', 3, sim), undefined);
  assert.equal(fala(c, 'habilidade', 4, nao), undefined); assert.ok(fala(c, 'habilidade', 4, sim)); assert.ok(fala(c, 'derrota', 4, nao));
  assert.equal(fala(novaConversa('medusa'), 'atoa', 2, sim), undefined); assert.ok(fala(novaConversa('medusa'), 'atoa', 3, sim)); assert.equal(fala(novaConversa('troll'), 'atoa', 5, sim), undefined);
});
test('o Rei dos Ratos pensa na janta, e as outras são faladas', () => {
  assert.equal(fala(novaConversa('ratos'), 'atoa', 3, sim).pensa, true); assert.equal(fala(novaConversa('ratos'), 'comeco', 1, sim).pensa, false);
});
test('os motivos saem da luta: vida, vantagem e a coroa do Rodolf', () => {
  assert.deepEqual(motivos({ t: 'damage' }, foto('troll', 10)), ['metade']); assert.deepEqual(motivos({ t: 'damage' }, foto('troll', 11)), []); assert.deepEqual(motivos({ t: 'damage' }, foto('troll', 0)), []);
  assert.deepEqual(motivos({ t: 'turn', side: 'player' }, foto('medusa', 20, 5)), ['ganhando', 'atoa']); assert.deepEqual(motivos({ t: 'turn', side: 'player' }, foto('medusa', 6)), ['metade', 'perdendo', 'atoa']);
  assert.deepEqual(motivos({ t: 'damage' }, foto('rodolf', 9)), []); assert.deepEqual(motivos({ t: 'crown' }, foto('rodolf', 13)), ['metade']); assert.deepEqual(motivos({ t: 'fall' }, foto('rodolf', 0)), ['derrota']);
});
test('luta retomada não repete o que já foi dito, e o javali não fala', () => {
  const s = (hp, once = {}) => ({ sides: { enemy: { hp, maxHp: 20, once } } });
  const c = novaConversa('troll', s(8)); assert.equal(fala(c, 'comeco', 5, sim), undefined); assert.equal(fala(c, 'metade', 5, sim), undefined); assert.ok(fala(c, 'derrota', 5, sim));
  assert.ok(fala(novaConversa('troll', s(18)), 'metade', 5, sim)); assert.equal(fala(novaConversa('rodolf', s(9, { rise: true })), 'derrota', 9, sim), undefined);
});
