// Junta src/ em dist/jogo.js e dist/jogo-estilo.css, que o index.html abre sem servidor.
// Uso: npm run montar  |  npm run dev (remonta sozinho a cada arquivo salvo)
import { context } from 'esbuild';
import { fileURLToPath } from 'node:url';

const watch = process.argv.includes('--observar');
const ctx = await context({
  absWorkingDir: fileURLToPath(new URL('..', import.meta.url)),
  entryPoints: { jogo: 'src/ui/main.js', 'jogo-estilo': 'src/styles/index.css' },
  outdir: 'dist', bundle: true, format: 'iife', charset: 'utf8', target: 'es2022',
  loader: { '.woff2': 'dataurl', '.webp': 'dataurl' }, logLevel: 'info',
  banner: { js: '// Gerado por "npm run montar". Edite os arquivos em src/, não este.', css: '/* Gerado por "npm run montar". Edite os arquivos em src/, não este. */' },
});
await ctx.rebuild();
if (watch) { await ctx.watch(); console.log('Observando src/. Salve um arquivo e atualize a página. Ctrl+C para parar.'); } else await ctx.dispose();
