import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { ENEMIES } from '../src/data/enemies/index.js';
const som = readFileSync(new URL('../src/ui/som.js', import.meta.url), 'utf8');
const musicas = readdirSync(new URL('../src/ui/sons/', import.meta.url)).filter(f => /^musica.*\.mp3$/.test(f)).map(f => f.slice(0, -4));
const linha = nome => som.split('\n').find(l => l.startsWith(`const ${nome} = {`));
test('toda música tem laço e volume em som.js', () => {
  for (const k of musicas) for (const t of ['LACO', 'VOL']) assert.match(linha(t), new RegExp(`\\b${k}: [\\d.]+`), `${k} sem ${t}`);
});
test('música de chefe usa o id de um chefe', () => {
  const telas = ['musica', 'musica_escolhas', 'musica_loja', 'musica_luta', 'musica_final', 'musica_javali'];
  for (const k of musicas) assert.ok(telas.includes(k) || ENEMIES[k.slice(7)], k);
});
