// Fase 3: textos padronizados e idiomas.
import { execFile } from 'node:child_process';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { USA_ARMA } from '../src/engine/run/rewards.js';
import { idioma, preenche, t, TRADUCOES } from '../src/idiomas/index.js';
import { chaves, validaTraducoes } from '../tools/traducoes.mjs';

test('padronização: cartas e passivas usam os termos combinados', () => {
  for (const [id, x] of [...Object.entries(CARDS), ...Object.entries(PASSIVES)]) assert.doesNotMatch(x.text || '', /recuper|\bdeck\b|devolva|ganh\w+ \+/i, id);
});
test('Freela: a lista das cartas que dependem de arma acompanha o texto delas', () => {
  const tipos = Object.values(CLASSES).flatMap(c => Object.keys(c.archetypes).filter(a => a !== c.novo?.arch));
  const pede = Object.keys(CARDS).filter(id => !CARDS[id].terceiro && tipos.includes(CARDS[id].arch) && CARDS[id].type !== 'arma' && /arma|Arremesso|Kunai/i.test(CARDS[id].text || ''));
  assert.deepEqual([...USA_ARMA].sort(), pede.sort());
});

// Traduções
const RAIZ = fileURLToPath(new URL('..', import.meta.url)), textos = chaves(RAIZ);
test('inglês e espanhol estão completos, com os mesmos números, valores e palavras-chave', () => assert.deepEqual(validaTraducoes(textos), []));
test('a conferência acusa tradução que falta, número trocado, palavra-chave esquecida, valor perdido e sobra', () => {
  const T = structuredClone(TRADUCOES.en); delete T.cartas.ping; T.cartas.ram[1] = T.cartas.ram[1].replace('2', '3'); T.cartas.revoada[1] = T.cartas.revoada[1].replace('Momentum', 'speed');
  delete T.textos.Baralho; T.textos['{0} caiu.'] = 'It fell.'; T.textos.sobra = 'extra'; T.palavras.Veneno.texto = 'Poison 2.';
  const e = validaTraducoes(textos, { en: T }); assert.equal(e.length, 7);
  for (const x of ['"ping": sem tradução', '"ram": números', '"revoada": palavras-chave', '"Baralho"', '"{0} caiu."', '"sobra"', '"Veneno": os números']) assert.ok(e.some(l => l.includes(x)), x);
});
test('t(): valores, singular e plural, e português quando não há tradução', () => {
  assert.equal(idioma, 'pt'); assert.equal(t('{0} {0|moeda|moedas}', 1), '1 moeda'); assert.equal(t('{0} {0|moeda|moedas}', 0), '0 moedas'); assert.equal(preenche('{1} de {0}', ['a', 'b']), 'b de a'); assert.equal(t('texto sem tradução'), 'texto sem tradução');
});
test('idioma: vale o salvo; na primeira vez, o do navegador; se ele não existe no jogo, português', async () => {
  const antes = { document: globalThis.document, localStorage: globalThis.localStorage, navigator: Object.getOwnPropertyDescriptor(globalThis, 'navigator') };
  let n = 0; const abre = async (salvo, languages) => {
    globalThis.document = {}; globalThis.localStorage = { getItem: () => salvo }; Object.defineProperty(globalThis, 'navigator', { value: { languages }, configurable: true });
    return (await import(`../src/idiomas/index.js?teste=${n++}`)).idioma;
  };
  try {
    assert.equal(await abre('es', ['en-US']), 'es'); assert.equal(await abre(null, ['en-GB', 'pt-BR']), 'en'); assert.equal(await abre(null, ['fr-FR', 'es-MX']), 'es');
    assert.equal(await abre(null, ['ja-JP']), 'pt'); assert.equal(await abre('xx', ['pt-PT']), 'pt');
  } finally { globalThis.document = antes.document; globalThis.localStorage = antes.localStorage; if (antes.navigator) Object.defineProperty(globalThis, 'navigator', antes.navigator); }
});
test('as mesmas lutas terminam iguais nos três idiomas, e nenhuma mensagem fica em português', async () => {
  const joga = l => new Promise((ok, erro) => execFile(process.execPath, [join(RAIZ, 'tests/ajuda/luta_em.mjs'), l], { maxBuffer: 1 << 26 }, (e, saida) => (e ? erro(e) : ok(JSON.parse(saida)))));
  const [pt, en, es] = await Promise.all(['pt', 'en', 'es'].map(joga));
  assert.ok(pt.lutas.every(l => l[2]));
  for (const o of [en, es]) { assert.deepEqual(o.lutas, pt.lutas); assert.equal(o.textos.length, pt.textos.length); }
  // Em inglês, só pode ficar igual a mensagem feita só de nomes que não mudam. O espanhol tem muita frase igual de verdade ("Turno de Rodolf").
  const nomes = new Set([...en.nomes, 'Rodolf', 'Silverpawn']), iguais = new Set(en.textos.filter((x, i) => x === pt.textos[i] && /\p{L}{3}/u.test(x) && !x.replace(/\.$/, '').split(': ').every(p => nomes.has(p))));
  assert.deepEqual([...iguais], []);
  for (const o of [en, es]) assert.ok(!o.textos.some(x => /ção|ções|\bvocê\b|\bnão\b|\bpara o\b|ã/i.test(x)), o.textos.find(x => /ção|ções|\bvocê\b|\bnão\b|\bpara o\b|ã/i.test(x)));
});
