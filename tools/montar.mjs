// Junta src/ em dist/jogo.js e dist/jogo-estilo.css, que o index.html abre sem servidor.
// Uso: npm run montar  |  npm run dev (remonta sozinho a cada arquivo salvo)
import { context } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';

const watch = process.argv.includes('--observar');
// Junta todo .mp3 de src/ui/sons, sem precisar listar um por um.
const pastaSons = fileURLToPath(new URL('../src/ui/sons', import.meta.url));
const sons = { name: 'sons', setup(b) {
  b.onResolve({ filter: /^sons:arquivos$/ }, () => ({ path: 'arquivos', namespace: 'sons' }));
  b.onLoad({ filter: /.*/, namespace: 'sons' }, () => {
    let l = []; try { l = readdirSync(pastaSons).filter(f => f.endsWith('.mp3')).sort(); } catch { /* pasta ainda sem sons */ }
    return { contents: l.map((f, i) => `import s${i} from './${f}';`).join('') + `export default {${l.map((f, i) => `${JSON.stringify(f.slice(0, -4))}:s${i}`)}};`, resolveDir: pastaSons, watchDirs: [pastaSons] };
  });
} };
const ctx = await context({
  absWorkingDir: fileURLToPath(new URL('..', import.meta.url)),
  entryPoints: { jogo: 'src/ui/main.js', 'jogo-estilo': 'src/styles/index.css' },
  outdir: 'dist', bundle: true, format: 'iife', charset: 'utf8', target: 'es2022',
  loader: { '.woff2': 'dataurl', '.webp': 'dataurl', '.mp3': 'dataurl' }, plugins: [sons], logLevel: 'info',
  banner: { js: '// Gerado por "npm run montar". Edite os arquivos em src/, não este.', css: '/* Gerado por "npm run montar". Edite os arquivos em src/, não este. */' },
});
await ctx.rebuild();
if (watch) { await ctx.watch(); console.log('Observando src/. Salve um arquivo e atualize a página. Ctrl+C para parar.'); } else await ctx.dispose();
