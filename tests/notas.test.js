// Notas da atualização: os dados apontam para coisas que existem, e o "antes" é mesmo diferente do "agora".
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CARACTERISTICAS } from '../src/data/contratos.js';
import { NOTAS } from '../src/data/notas.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { drawn } from '../src/ui/art/index.js';
import { antes, depois } from '../src/ui/notas.js';

const TABELA = { cartas: CARDS, passivas: PASSIVES, contrato: CARACTERISTICAS };
test('cada item das notas existe no jogo e mudou de verdade', () => {
  const d = drawn();
  NOTAS.forEach((N, i) => { for (const tipo in TABELA) for (const [id, x] of Object.entries(N[tipo])) {
    assert.ok(TABELA[tipo][id], id); const a = antes(i, tipo, id), b = depois(i, tipo, id);
    for (const k in x) if (k === 'arte') assert.ok(d.includes(x.arte), x.arte); else if (k === 'pede') assert.notEqual(x.pede, b.cond.texto, id); else assert.notDeepEqual(a[k], b[k] ?? (k === 'kw' ? [] : undefined), `${id}: ${k}`);
  } });
});
test('as notas vêm da mais nova para a mais antiga e não contam passiva secreta', () => {
  assert.deepEqual(NOTAS.map(n => n.dia), NOTAS.map(n => n.dia).sort().reverse());
  for (const N of NOTAS) for (const id in N.passivas) assert.ok(!PASSIVES[id].secret, id);
});
test('o "agora" de uma nota antiga não muda quando uma nota nova mexe na mesma carta', () => {
  NOTAS.unshift({ dia: '2099-01-01', novidades: [], cartas: { ratazana: { hp: 9 } }, passivas: {}, contrato: {} });
  const i = NOTAS.findIndex(n => n.dia === '2026-12-29');
  try { assert.equal(depois(i, 'cartas', 'ratazana').hp, 9); assert.equal(antes(i, 'cartas', 'ratazana').hp, 2); assert.equal(depois(0, 'cartas', 'ratazana').hp, CARDS.ratazana.hp); } finally { NOTAS.shift(); }
});
