// Junta src/ em dist/jogo.js e dist/jogo-estilo.css, que o index.html abre sem servidor.
// As imagens ficam soltas em dist/arte, os efeitos em dist/efeitos.js, as músicas em dist/musica*.js e as vozes em dist/vozes: só carregam quando o jogo precisa.
// Uso: npm run montar  |  npm run dev (remonta sozinho a cada arquivo salvo)
import { context } from 'esbuild';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { valida } from './validar.mjs';

const watch = process.argv.includes('--observar');
// Junta todo .mp3 de src/ui/sons, sem precisar listar um por um. As músicas (musica*.mp3) são grandes e saem
// cada uma em arquivo próprio; com elas, o ruído de escritório não toca e fica de fora. As vozes (inv_*.mp3) são muitas e também saem soltas.
const pastaSons = fileURLToPath(new URL('../src/ui/sons', import.meta.url));
const dist = fileURLToPath(new URL('../dist', import.meta.url));
const sons = { name: 'sons', setup(b) {
  b.onResolve({ filter: /^sons:arquivos$/ }, () => ({ path: 'arquivos', namespace: 'sons' }));
  b.onLoad({ filter: /.*/, namespace: 'sons' }, () => {
    let l = []; try { l = readdirSync(pastaSons).filter(f => f.endsWith('.mp3')).sort(); } catch { /* pasta ainda sem sons */ }
    const trilhas = l.filter(f => /^musica.*\.mp3$/.test(f)).map(f => f.slice(0, -4)); l = l.filter(f => !trilhas.includes(f.slice(0, -4)) && !(trilhas.length && f === 'escritorio.mp3'));
    const vozes = l.filter(f => f.startsWith('inv_')).map(f => f.slice(0, -4)); l = l.filter(f => !f.startsWith('inv_'));
    // Os efeitos vão juntos em um arquivo só, pedido no primeiro toque: antes dele o navegador não toca nada, e eram dois terços do jogo.js.
    mkdirSync(dist, { recursive: true }); writeFileSync(`${dist}/efeitos.js`, `// Gerado por "npm run montar".\nwindow.EFEITOS={${l.map(f => `${JSON.stringify(f.slice(0, -4))}:"${readFileSync(`${pastaSons}/${f}`).toString('base64')}"`)}};`);
    return { contents: `export const efeitos = ${JSON.stringify(l.map(f => f.slice(0, -4)))};export const trilhas = ${JSON.stringify(trilhas)};export const vozes = ${JSON.stringify(vozes)};`, resolveDir: pastaSons, watchDirs: [pastaSons] };
  });
  // Vai como script, e não como .mp3, porque o navegador não deixa ler arquivos quando o jogo abre com dois cliques.
  b.onEnd(() => { try {
    const l = readdirSync(pastaSons).filter(f => /^inv_.*\.mp3$/.test(f)).map(f => f.slice(0, -4)), pasta = dist + '/vozes'; mkdirSync(pasta, { recursive: true });
    for (const k of l) writeFileSync(`${pasta}/${k}.js`, `(window.VOZ??={}).${k}="${readFileSync(`${pastaSons}/${k}.mp3`).toString('base64')}";`);
    for (const f of readdirSync(pasta)) if (!l.includes(f.slice(0, -3))) rmSync(`${pasta}/${f}`);
  } catch { /* ainda sem vozes */ } });
  b.onEnd(() => { try { for (const f of readdirSync(pastaSons).filter(f => /^musica.*\.mp3$/.test(f))) { mkdirSync(dist, { recursive: true }); writeFileSync(`${dist}/${f.slice(0, -4)}.js`, `// Gerado por "npm run montar".\nwindow.TRILHA="${readFileSync(`${pastaSons}/${f}`).toString('base64')}";`); } } catch { /* ainda sem trilha */ } });
} };
// A versão é um resumo do jogo montado: só muda quando ele muda. Vai no index.html, para o navegador não usar arquivo antigo,
// e em dist/versao.json, que o menu consulta para saber se há versão nova (src/ui/lib/versao.js).
const versao = { name: 'versao', setup(b) { b.onEnd(r => {
  if (r.errors.length) return;
  const h = createHash('sha256'); for (const f of ['jogo.js', 'jogo-estilo.css', 'nuvem.js']) h.update(readFileSync(`${dist}/${f}`)); const v = h.digest('hex').slice(0, 10);
  writeFileSync(`${dist}/versao.json`, `{"v":"${v}"}\n`);
  const pagina = fileURLToPath(new URL('../index.html', import.meta.url)), antes = readFileSync(pagina, 'utf8'), depois = antes.replace(/(dist\/jogo(?:\.js|-estilo\.css))(\?v=\w+)?"/g, `$1?v=${v}"`);
  if (depois !== antes) writeFileSync(pagina, depois);
}); } };
const ctx = await context({
  absWorkingDir: fileURLToPath(new URL('..', import.meta.url)),
  entryPoints: { jogo: 'src/ui/main.js', nuvem: 'src/ui/lib/firebase.js', 'jogo-estilo': 'src/styles/index.css' },
  outdir: 'dist', bundle: true, format: 'iife', charset: 'utf8', target: 'es2022',
  loader: { '.woff2': 'dataurl', '.webp': 'file', '.mp3': 'dataurl' }, assetNames: 'arte/[name]', publicPath: 'dist', plugins: [sons, versao], logLevel: 'info',
  banner: { js: '// Gerado por "npm run montar". Edite os arquivos em src/, não este.', css: '/* Gerado por "npm run montar". Edite os arquivos em src/, não este. */' },
});
const erros = await valida();
if (erros.length) { console.error(`Dados com problema:\n${erros.join('\n')}`); if (!watch) { await ctx.dispose(); process.exit(1); } }
await ctx.rebuild();
if (watch) { await ctx.watch(); console.log('Observando src/. Salve um arquivo e atualize a página. Ctrl+C para parar.'); } else await ctx.dispose();
