// Fase 4 do PRD: o que a montagem separa em arquivos próprios.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url)), sons = raiz + 'src/ui/sons/';

test('os efeitos sonoros saem todos em dist/efeitos.js, e nenhum fica no jogo.js', () => {
  const janela = {}; new Function('window', readFileSync(raiz + 'dist/efeitos.js', 'utf8'))(janela);
  const esperados = readdirSync(sons).filter(f => f.endsWith('.mp3') && !/^(inv_|musica|escritorio)/.test(f)).map(f => f.slice(0, -4)).sort();
  assert.deepEqual(Object.keys(janela.EFEITOS).sort(), esperados);
  for (const k of esperados) assert.equal(Buffer.from(janela.EFEITOS[k], 'base64').length, statSync(`${sons}${k}.mp3`).size, k);
  assert.ok(!readFileSync(raiz + 'dist/jogo.js', 'utf8').includes('data:audio'));
});

// Espada na Pedra: sem animação especial, por decisão de K (29/12).
test('toda carta especial tem um efeito próprio, menos a Espada na Pedra, e nenhum efeito sobra', async () => {
  const { CARDS } = await import('../src/data/cards/index.js'), { CHEGADA, EFEITOS } = await import('../src/ui/especiais.js');
  assert.deepEqual([...new Set([...Object.keys(EFEITOS), ...Object.keys(CHEGADA)])].sort(), Object.keys(CARDS).filter(id => CARDS[id].special && !CARDS[id].token && id !== 'espada_pedra').sort());
});
