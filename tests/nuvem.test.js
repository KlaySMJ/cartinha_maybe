import test from 'node:test';
import assert from 'node:assert/strict';
import { igual, junta, juntaFicha, qualRun, vazio } from '../src/ui/lib/junta.js';
import { fichaNova } from '../src/engine/conquistas.js';
import { readFileSync } from 'node:fs';

const ficha = x => ({ ...fichaNova(), migrada: true, ...x }), dados = x => ({ ...vazio(), ...x });
const run = (seed, round, x = {}) => ({ run: { v: 1, seed, round, stage: 'missao', stats: [], ...x }, luta: null });

test('Totais somam só o que é novo em cada aparelho, e juntar de novo não muda nada', () => {
  const b = ficha({ soma: { dano: 100 }, runs: { cacador: 2 }, chefes: { slime: { v: 3, d: 1 } } });
  const l = ficha({ soma: { dano: 130, cura: 5 }, runs: { cacador: 3 }, chefes: { slime: { v: 4, d: 1 } } }), r = ficha({ soma: { dano: 120 }, runs: { cacador: 2, hacker: 1 }, chefes: { slime: { v: 3, d: 2 } } });
  const f = juntaFicha(b, l, r); assert.equal(f.soma.dano, 150); assert.equal(f.soma.cura, 5); assert.deepEqual(f.runs, { cacador: 3, hacker: 1 }); assert.deepEqual(f.chefes.slime, { v: 4, d: 2 });
  assert.ok(igual(juntaFicha(f, f, f), f)); assert.ok(igual(juntaFicha(b, l, b), l)); assert.ok(igual(juntaFicha(b, b, r), r));
});

test('Conquistas, desbloqueios, recordes e perfil ficam com o melhor dos dois', () => {
  const l = ficha({ feitas: { a: 5, b: 9 }, cartas: ['x'], venceu: { slime: ['cacador'] }, rec: { golpe: 7 }, nivel: { cacador: 1 }, perfil: { cacador: { runs: 2, vitorias: 1, rodada: 10, turnos: 80 } }, dias: { d1: 'a' }, soma: { dias: 1 }, historico: [{ em: 2 }] });
  const r = ficha({ feitas: { b: 3, c: 1 }, cartas: ['y', 'x'], venceu: { slime: ['hacker'] }, rec: { golpe: 9 }, nivel: { cacador: 3 }, perfil: { cacador: { runs: 1, vitorias: 0, rodada: 4, turnos: 0 } }, dias: { d1: 'a' }, soma: { dias: 1 }, historico: [{ em: 3 }, { em: 2 }] });
  const f = juntaFicha(null, l, r); assert.deepEqual(f.feitas, { a: 5, b: 3, c: 1 }); assert.deepEqual(f.cartas, ['x', 'y']); assert.deepEqual(f.venceu.slime, ['cacador', 'hacker']); assert.equal(f.rec.golpe, 9); assert.equal(f.nivel.cacador, 3);
  assert.deepEqual(f.perfil.cacador, { runs: 3, vitorias: 1, rodada: 10, turnos: 80 }); assert.equal(f.soma.dias, 1); assert.deepEqual(f.historico, [{ em: 3 }, { em: 2 }]);
});

test('Todo campo da ficha tem uma regra própria para juntar', () => {
  const codigo = readFileSync(new URL('../src/ui/lib/junta.js', import.meta.url), 'utf8').match(/const FICHA = \{([\s\S]*?)\n\};/)[1];
  for (const k of Object.keys(fichaNova())) assert.match(codigo, new RegExp(`\\b${k}:`), `${k} sem regra em junta.js`);
});

test('Prêmio em uso: vale a troca mais nova feita aqui, inclusive tirar', () => {
  const b = ficha({ uso: { titulo: 'a', verso: 'v' } });
  assert.deepEqual(juntaFicha(b, ficha({ uso: { verso: 'v' } }), b).uso, { verso: 'v' });
  assert.deepEqual(juntaFicha(b, b, ficha({ uso: { titulo: 'z', verso: 'v' } })).uso, { titulo: 'z', verso: 'v' });
});

test('Run: vale a que andou; a derrota não é desfeita; duas em andamento, o jogador escolhe', () => {
  const a = run(1, 2), a3 = run(1, 3), a4 = run(1, 4), fim = run(1, 3, { stage: 'derrota' }), outra = run(9, 1);
  assert.equal(qualRun(a, a3, a), 'aqui'); assert.equal(qualRun(a, a, a3), 'conta'); assert.equal(qualRun(null, null, a), 'conta'); assert.equal(qualRun(null, a, null), 'aqui');
  assert.equal(qualRun(a, a4, fim), 'conta'); assert.equal(qualRun(a, fim, a4), 'aqui'); assert.equal(qualRun(a, fim, outra), 'conta'); assert.equal(qualRun(a, a3, outra), null);
  assert.equal(qualRun(null, run(1, 1, { dia: '2026-12-29' }), run(2, 5, { dia: '2026-12-28' })), 'aqui');
});

test('Run pendente fica como está nos dois lados até a resposta', () => {
  const b = dados({ run: run(1, 1) }), l = dados({ run: run(1, 2) }), r = dados({ run: run(5, 6) });
  const J = junta(b, l, r); assert.deepEqual(J.pendentes, ['run']); assert.equal(J.aqui.run.run.seed, 1); assert.equal(J.conta.run.run.seed, 5); assert.equal(J.base.run.run.round, 1);
  const K = junta(J.base, J.aqui, J.conta, { escolha: { run: 'conta' } }); assert.deepEqual(K.pendentes, []); assert.equal(K.aqui.run.run.seed, 5); assert.equal(K.conta.run.run.seed, 5);
  const N = junta(b, b, r, { jogando: true }); assert.deepEqual(N.pendentes, ['run']); assert.equal(N.aqui.run.run.seed, 1); assert.equal(N.conta.run.run.seed, 5);
});

test('Baralho liberado em um aparelho fica liberado nos dois', () => { assert.deepEqual(junta(null, dados({ baralhos: { cacador: true } }), dados({ baralhos: { hacker: true, cacador: false } })).conta.baralhos, { cacador: true, hacker: true }); });
