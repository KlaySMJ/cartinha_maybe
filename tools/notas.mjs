// Escreve as listas "cartas", "passivas" e "contrato" de uma nota da atualização (src/data/notas.js): como cada uma era no commit dado, só com o que mudou.
// Uso: npm run notas -- <commit de antes>. Copie o resultado para a nota nova, no começo de NOTAS.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url)), commit = process.argv[2];
if (!commit) { console.log('Uso: npm run notas -- <commit de antes>'); process.exit(1); }
const pasta = mkdtempSync(join(tmpdir(), 'notas-'));
const le = async raiz => {
  const m = f => import(pathToFileURL(join(raiz, 'src/data', f)));
  return { cartas: (await m('cards/index.js')).CARDS, passivas: (await m('passives/index.js')).PASSIVES, contrato: (await m('contratos.js')).CARACTERISTICAS };
};
const js = v => (Array.isArray(v) ? `[${v.map(js).join(', ')}]` : typeof v === 'string' ? `'${v.replace(/[\\']/g, '\\$&')}'` : String(v));
try {
  const tar = join(pasta, 'src.tar'); execFileSync('git', ['archive', '-o', tar, commit, 'src', 'package.json'], { cwd: RAIZ }); execFileSync('tar', ['xf', 'src.tar'], { cwd: pasta });
  const velho = await le(pasta), novo = await le(RAIZ);
  for (const [tipo, campos] of [['cartas', ['name', 'cost', 'atk', 'hp', 'dur', 'kw', 'text']], ['passivas', ['text']], ['contrato', ['texto']]]) {
    console.log(`  ${tipo}: {`);
    for (const id in velho[tipo]) {
      const a = velho[tipo][id], d = novo[tipo][id]; if (!d || a.secret) continue;
      const l = campos.filter(k => js(a[k] ?? (k === 'kw' ? [] : '')) !== js(d[k] ?? (k === 'kw' ? [] : ''))).map(k => `${k}: ${js(a[k] ?? (k === 'kw' ? [] : ''))}`);
      if (a.cond?.texto && d.cond?.texto && a.cond.texto !== d.cond.texto) l.push(`pede: ${js(a.cond.texto)}`);
      if (l.length) console.log(`    ${id}: { ${l.join(', ')} },`);
    }
    console.log('  },');
  }
} finally { rmSync(pasta, { recursive: true, force: true }); }
