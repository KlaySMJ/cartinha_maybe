// Confere as traduções: texto sem tradução, tradução sem dono, número diferente do original, valor trocado e palavra-chave esquecida ou a mais.
// Roda dentro de tools/validar.mjs. Um idioma novo só precisa entrar em TRADUCOES, em src/idiomas/index.js.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { CARDS } from '../src/data/cards/index.js';
import { PROGRESSIVAS } from '../src/data/conquistas.js';
import { buscaPalavras, PALAVRAS, palavrasDe } from '../src/data/keywords.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { textosDosDados } from '../src/idiomas/aplica.js';
import { TRADUCOES } from '../src/idiomas/index.js';

const js = pasta => readdirSync(pasta, { withFileTypes: true }).flatMap(f => (f.isDirectory() ? js(join(pasta, f.name)) : f.name.endsWith('.js') ? [join(pasta, f.name)] : []));
// Os textos dentro de cada t(...). Só o primeiro argumento conta; nele pode haver uma escolha entre dois textos.
export function textosMarcados(src) {
  const l = [];
  for (const m of src.matchAll(/(?<![\w.$])t\(/g)) {
    let i = m.index + m[0].length, fundo = 0;
    for (; i < src.length; i++) {
      const c = src[i];
      if (c === "'" || c === '"') { let j = i + 1, s = ''; for (; src[j] !== c; j++) { if (src[j] === '\\') j++; s += src[j]; } if (!/[!=]==\s*$/.test(src.slice(0, i))) l.push(s); i = j; } else if ('([{'.includes(c)) fundo++; else if (')]}'.includes(c)) { if (!fundo--) break; } else if (c === ',' && !fundo) break;
    }
  }
  return l;
}
// Tudo que precisa de tradução, e onde aparece.
export function chaves(raiz) {
  const m = new Map(), poe = (t, onde) => { if (!m.has(t)) m.set(t, onde); };
  textosDosDados((o, k) => poe(o[k], 'dados')); PROGRESSIVAS.forEach(t => poe(t, 'src/data/conquistas.js'));
  for (const f of js(join(raiz, 'src'))) if (!f.includes('idiomas')) for (const t of textosMarcados(readFileSync(f, 'utf8'))) poe(t, relative(raiz, f).replaceAll('\\', '/'));
  const corpo = readFileSync(join(raiz, 'index.html'), 'utf8'); for (const [, t] of corpo.slice(corpo.indexOf('id="stage"')).matchAll(/(?:aria-label|title)="([^"]+)"/g)) poe(t, 'index.html');
  return m;
}

// Os números do texto, em ordem de valor. Número escrito por extenso não conta: cada idioma escreve do seu jeito.
const numeros = s => (s.replace(/\{\d[^}]*\}/g, '').match(/\d+/g) || []).sort().join(' ');
const valores = s => [...new Set([...s.matchAll(/\{(\d)/g)].map(m => m[1]))].sort().join('') + (s.includes('#') ? '#' : '');
// Palavras que a regra do texto depende. Ficam de fora os nomes e as frases, em que a palavra pode aparecer à toa.
export function validaTraducoes(textos, traducoes = TRADUCOES) {
  const erros = [], pt = buscaPalavras('pt');
  for (const [l, T] of Object.entries(traducoes)) {
    const err = (quem, oque) => erros.push(`Tradução "${l}", ${quem}: ${oque}`), busca = buscaPalavras(l);
    for (const k in PALAVRAS) { const P = T.palavras[k]; if (!P?.nome || !P.texto) err(`palavra-chave "${k}"`, 'falta nome ou texto'); else if (numeros(P.texto) !== numeros(PALAVRAS[k].texto)) err(`palavra-chave "${k}"`, 'os números não são os do original'); }
    for (const [tipo, tabela, trad] of [['carta', CARDS, T.cartas], ['passiva', PASSIVES, T.passivas]]) {
      for (const id in tabela) {
        const d = tabela[id], x = trad[id], q = `${tipo} "${id}"`; if (!x) { err(q, 'sem tradução'); continue; }
        if (!x[0]) err(q, 'falta o nome'); if (!d.text !== !x[1]) { err(q, d.text ? 'falta o texto' : 'tem texto, e o original não'); continue; } if (!d.text) continue;
        if (numeros(d.text) !== numeros(x[1])) err(q, `números diferentes: "${numeros(d.text)}" no original e "${numeros(x[1])}" na tradução`);
        const a = palavrasDe(d.text, pt).join(', '), b = palavrasDe(x[1], busca).join(', '); if (a !== b) err(q, `palavras-chave diferentes: "${a}" no original e "${b}" na tradução`);
      }
      for (const id in trad) if (!tabela[id]) err(`${tipo} "${id}"`, 'não existe mais no jogo');
    }
    for (const [t, onde] of textos) {
      const x = T.textos[t]; if (typeof x !== 'string' || !x) { err(`"${t}" (${onde})`, 'sem tradução'); continue; }
      if (valores(t) !== valores(x)) err(`"${t}"`, 'os valores entre chaves não são os do original'); if (numeros(t) !== numeros(x)) err(`"${t}"`, 'os números não são os do original');
    }
    for (const t in T.textos) if (!textos.has(t)) err(`"${t}"`, 'não é usado em lugar nenhum');
  }
  return erros;
}
