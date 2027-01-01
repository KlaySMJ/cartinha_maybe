import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const fonte = readFileSync(new URL('../src/ui/danca.js', import.meta.url), 'utf8').replace(/^import .*$/m, 'const pontoDaMusica = () => null;');
const { PASSOS, passo } = await import('data:text/javascript,' + encodeURIComponent(fonte));
const som = readFileSync(new URL('../src/ui/som.js', import.meta.url), 'utf8');
test('a música de quem dança fecha em compassos inteiros, para o passo não pular na repetição', () => {
  for (const k in PASSOS) { const L = +som.match(new RegExp(`LACO = .*\\bmusica_${k}: ([\\d.]+)`))[1], n = L / (240 / PASSOS[k].bpm); assert.ok(Math.abs(n - Math.round(n)) < 1e-3, k); }
});
test('o passo volta ao começo a cada compasso e o refrão é o mais solto', () => {
  assert.equal(passo('alfa', 1.875 * 3).ms, 0); assert.equal(Math.round(passo('alfa', 1.875 * 3 + .46875).ms), 469);
  assert.ok(passo('alfa', 1.875 * 24).forca > passo('alfa', 1.875 * 23).forca);
});
