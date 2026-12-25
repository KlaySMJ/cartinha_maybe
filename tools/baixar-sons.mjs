// Baixa do ElevenLabs as vozes de invocação para src/ui/sons, com o nome certo, e monta o jogo.
// Uso: dois cliques em tools/baixar-sons.bat  |  node tools/baixar-sons.mjs
// Os links vencem em 26/12/2026 à 1h da manhã. Som que já está na pasta não é baixado de novo.
import { existsSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const BASE = 'https://elevenlabsusercontent.com/database/workspace/bb5a3ae3eef04e32a5c77e0e2513fc4e/content_generation/';
const SONS = {
  inv_goblin: ['EyEsS2P9iuk0DvdTHPZu/Qv5UQHtMAV2Dzj8H2mQs', '1nZJan21Up-ssVgz-NU0bi2kURs='],
  inv_lobo: ['oe5rNWYm5kyUVrsAZXnN/1Z5TzerfP5T0a13DKCGQ', 'QZXFHoCGJ_vbBrdT413M1x92yhI='],
  inv_ossos: ['JbqO8QFwG28umlIihaSJ/SsZ4N7EuhZlh6n95REAi', 'c04MfPj8b-53gljvH9aAxQClBi8='],
  inv_armadura: ['Kd4ugQaKAqeomvRvfkZX/h2LCzTksqYNOmfu7dadN', 'A02mL5o82UZ6A0x_vLIFFx80Bh8='],
  inv_rato: ['5gvnaMwvLreLmYmRA6nm/7I1VbVS6dXWDhKjWcuXc', 'a3j5ExzXDgho4lQn4Mxmcbv9r5Y='],
};
const raiz = fileURLToPath(new URL('..', import.meta.url));
let falhas = 0;
for (const [nome, [id, sig]] of Object.entries(SONS)) {
  const destino = `${raiz}src/ui/sons/${nome}.mp3`;
  if (existsSync(destino)) { console.log(`${nome}: já estava na pasta`); continue; }
  try {
    const r = await fetch(`${BASE}${id}/content.mp3?Expires=1798257600&KeyName=assets-cdn-key-1&Signature=${sig}`);
    if (!r.ok) throw new Error(`o servidor respondeu ${r.status}`);
    const b = Buffer.from(await r.arrayBuffer());
    // Só grava se for mesmo um .mp3: um erro salvo com esse nome quebraria o som sem avisar.
    if (b.length < 1000 || !(b.toString('latin1', 0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0))) throw new Error('o arquivo não é um .mp3');
    writeFileSync(destino, b); console.log(`${nome}: baixado`);
  } catch (e) { falhas++; console.log(`${nome}: NÃO baixou (${e.message})`); }
}
const m = spawnSync(process.execPath, ['tools/montar.mjs'], { cwd: raiz, stdio: 'inherit' });
if (m.status !== 0) { console.log('\nO jogo não foi montado. Rode "npm install" e tente de novo.'); process.exitCode = 1; }
else if (falhas) { console.log(`\n${falhas} som(ns) ficaram de fora. O jogo foi montado com os outros.`); process.exitCode = 1; }
else console.log('\nPronto. Atualize a página do jogo.');
