// Confere os dados do jogo: ids repetidos, referências que não existem, campos que faltam, efeitos sem registro, arquivos ausentes e cartas que ninguém alcança.
// Uso: npm run validar. Também roda dentro de "npm run montar" e dos testes. Cada problema diz a entidade e o id errado.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { transform } from 'esbuild';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { PASSIVES } from '../src/data/passives/index.js';
import { PALAVRAS } from '../src/data/keywords.js';
import { CARACTERISTICAS, VITORIA } from '../src/data/contratos.js';
import { CATEGORIAS, CONQUISTAS, TIPOS } from '../src/data/conquistas.js';
import { LAST_ROUND } from '../src/data/config.js';
import { SHOP } from '../src/engine/run/shop.js';
import { createBattle } from '../src/engine/battle/index.js';
import { ctx } from '../src/engine/battle/effects.js';
import { drawn } from '../src/ui/art/index.js';
import { VOZES } from '../src/ui/invocacoes.js';
import { chaves, validaTraducoes } from './traducoes.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url)), SRC = join(RAIZ, 'src'), SONS = join(SRC, 'ui/sons');
const TIPOS_DE_CARTA = ['criatura', 'magia', 'equipamento', 'campo', 'arma'];
const ALVOS = ['aliada', 'inimiga', 'criatura', 'inimigo', 'aliado', 'captura2', 'captura4', 'envenenada'];
// As dicas de uso que a IA entende são as que aparecem no código dela.
const DICAS = new Set([...readFileSync(join(SRC, 'engine/ai/index.js'), 'utf8').matchAll(/'(\w+)'/g)].map(m => m[1]));
// Efeitos que recebem um id de carta, e em que posição.
const COM_CARTA = { summon: 0, foeSummon: 0, give: 0, schedule: 0, shuffleIn: 0, summonFromDeck: 0, fetch: 0, equipWeapon: 0, cardKill: 0, transform: 1, attachTo: 1 };

const arquivos = (pasta, fim) => readdirSync(pasta, { withFileTypes: true }).flatMap(f => (f.isDirectory() ? arquivos(join(pasta, f.name), fim) : f.name.endsWith(fim) ? [join(pasta, f.name)] : []));
const curto = f => relative(RAIZ, f).replaceAll('\\', '/');
// Todas as funções dentro de uma entidade, como texto.
const funcoes = (x, l = []) => { for (const v of Object.values(x || {})) { if (typeof v === 'function') l.push(String(v)); else if (v && typeof v === 'object') funcoes(v, l); } return l; };
// Existe com exatamente estas maiúsculas e minúsculas? No Windows o arquivo abre de qualquer jeito; no Linux, não.
const pastas = new Map(), lista = p => { if (!pastas.has(p)) pastas.set(p, existsSync(p) ? readdirSync(p) : []); return pastas.get(p); };
const existeExato = alvo => { for (let p = alvo; p.length > resolve(RAIZ).length; p = dirname(p)) if (!lista(dirname(p)).includes(p.slice(dirname(p).length + 1))) return false; return true; };

// Só os dados, sem ler arquivos. Os testes passam dados quebrados de propósito.
export function validaDados({ cartas = CARDS, classes = CLASSES, inimigos = ENEMIES, passivas = PASSIVES, conquistas = CONQUISTAS, loja = SHOP, desenhos = drawn(), vitorias = VITORIA } = {}) {
  const erros = [], err = (quem, oque) => erros.push(`${quem}: ${oque}`), citadas = new Set(), num = v => Number.isFinite(v) && v >= 0;
  const carta = (id, onde) => { citadas.add(id); if (!cartas[id]) err(onde, `a carta "${id}" não existe`); };
  const passiva = (id, onde) => { if (!passivas[id]) err(onde, `a passiva "${id}" não existe`); };
  const g = ctx(createBattle({ deck: Array(20).fill('cavaleiro'), enemyId: 'slime', seed: 1 }), 'player');
  const texto = (x, onde, campos = ['name', 'icon']) => { for (const k of campos) if (typeof x[k] !== 'string' || !x[k]) err(onde, `falta "${k}"`); };
  const efeitos = (x, onde) => {
    for (const f of funcoes(x)) {
      for (const [, k] of f.matchAll(/\bg\.(\w+)/g)) if (!(k in g) && !['spell', 'near', 'equip', 'menos', 'field', 'card', 'carta'].includes(k)) err(onde, `usa o efeito "g.${k}", que não está registrado`);
      for (const [, k, args] of f.matchAll(/\bg\.(\w+)\(([^()]*)\)/g)) { const m = k in COM_CARTA && args.split(',')[COM_CARTA[k]]?.trim().match(/^'(\w+)'$/); if (m) carta(m[1], onde); }
      for (const [, l] of f.matchAll(/summonRandom\(\[([^\]]*)\]/g)) for (const [, id] of l.matchAll(/'(\w+)'/g)) carta(id, onde);
      for (const [, id] of f.matchAll(/\bg\.ativa\('(\w+)'/g)) passiva(id, onde);
      for (const [, id] of f.matchAll(/'(\w+)'/g)) if (cartas[id]) citadas.add(id);
    }
  };

  const tipos = new Set(['neutra', ...Object.values(classes).flatMap(c => Object.keys(c.archetypes || {}))]);
  for (const [id, d] of Object.entries(cartas)) {
    const q = `Carta "${id}"`; texto(d, q);
    if (!TIPOS_DE_CARTA.includes(d.type)) { err(q, `tipo "${d.type}" não existe`); continue; }
    if (!num(d.cost)) err(q, `custo inválido (${d.cost})`);
    for (const k of d.type === 'criatura' ? ['atk', 'hp'] : d.type === 'arma' ? ['atk', 'dur'] : []) if (!num(d[k])) err(q, `"${k}" inválido (${d[k]})`);
    if (d.type === 'criatura' && d.hp < 1) err(q, 'criatura com menos de 1 de vida');
    if (!['criatura', 'arma'].includes(d.type) && !d.text) err(q, 'sem texto do efeito');
    for (const k of d.kw || []) if (!PALAVRAS[k]) err(q, `a palavra-chave "${k}" não existe`);
    for (const t of d.target || []) if (!ALVOS.includes(t)) err(q, `o alvo "${t}" não existe`);
    if (d.type === 'equipamento' && !d.target?.length) err(q, 'equipamento sem alvo');
    if (d.arch && !tipos.has(d.arch)) err(q, `o tipo de recompensa "${d.arch}" não é de nenhuma classe`);
    if (d.special && !classes[d.special]) err(q, `a classe "${d.special}" não existe`);
    if (d.ai && !DICAS.has(d.ai)) err(q, `a dica de IA "${d.ai}" não é usada pela IA`);
    if (d.revenge) carta(d.revenge, q); if (d.needsDeck) carta(d.needsDeck, q);
    if (!desenhos.includes(id) && d.type === 'criatura') err(q, 'criatura sem desenho em src/ui/art');
    efeitos(d, q);
  }
  for (const [id, p] of Object.entries(passivas)) {
    const q = `Passiva "${id}"`; texto(p, q, ['name', 'icon', 'text']);
    if (p.cls && p.cls !== 'geral' && !classes[p.cls]) err(q, `a classe "${p.cls}" não existe`);
    if (p.hordeKw && !PALAVRAS[p.hordeKw.kw]) err(q, `a palavra-chave "${p.hordeKw.kw}" não existe`);
    efeitos(p, q);
  }
  for (const [id, c] of Object.entries(classes)) {
    const q = `Classe "${id}"`; texto(c, q, ['name', 'icon', 'pitch', 'deckName']);
    for (const x of c.deck || []) carta(x, `${q}, baralho inicial`); for (const x of c.novo?.deck || []) carta(x, `${q}, segundo baralho`); for (const x of c.terceiro?.deck || []) carta(x, `${q}, terceiro baralho`);
    if (!c.deck?.length) err(q, 'falta o baralho inicial');
    if (!c.emMontagem && (!c.novo?.deck?.length || !c.terceiro?.deck?.length)) err(q, 'falta um dos três baralhos');
    passiva(c.passive, q);
    if ((c.novo || !c.emMontagem) && !c.archetypes?.[c.novo?.arch]) err(q, `o tipo "${c.novo?.arch}", do segundo baralho, não está na lista de tipos`);
    if ((c.terceiro || !c.emMontagem) && !c.archetypes?.[c.terceiro?.arch]) err(q, `o tipo "${c.terceiro?.arch}", do terceiro baralho, não está na lista de tipos`);
    for (const a of Object.keys(c.archetypes || {})) if (!Object.values(cartas).some(d => d.arch === a)) err(q, `nenhuma carta é do tipo "${a}"`);
    for (const [k, p] of [['power', c.power], ...Object.entries(c.poderes || {})]) { const o = `${q}, poder "${k}"`; if (!p) { err(o, 'não existe'); continue; } texto(p, o, ['name', 'icon', 'text']); if (typeof p.use !== 'function') err(o, 'sem efeito'); efeitos(p, o); }
  }
  for (const [id, e] of Object.entries(inimigos)) {
    const q = `Inimigo "${id}"`; texto(e, q, ['name', 'icon', 'mission']);
    if (!(e.round >= 1 && e.round <= LAST_ROUND)) err(q, `rodada ${e.round} não existe`);
    if (!(e.hp > 0)) err(q, `vida inválida (${e.hp})`);
    for (const p of e.passives || []) passiva(p, q);
    for (const [x, n] of Object.entries(e.deck || {})) { carta(x, `${q}, baralho`); if (!(n >= 1 && n <= 3)) err(q, `${n} cópias de "${x}" (o limite é 3)`); }
    for (const cls of Object.keys(classes)) if (!num(vitorias[id]?.[cls])) err(q, `sem número em src/data/vitorias.js para a classe "${cls}" (rode npm run classificar)`);
    if (!desenhos.includes('heroi_' + id) && id !== 'ratos') err(q, 'chefe sem desenho em src/ui/art');
  }
  for (let r = 1; r <= LAST_ROUND; r++) if (!Object.values(inimigos).some(e => e.round === r)) err(`Rodada ${r}`, 'nenhum inimigo');
  for (const id of Object.keys(vitorias)) if (!inimigos[id]) err('vitorias.js', `o inimigo "${id}" não existe`);
  for (const [id, c] of Object.entries(conquistas)) {
    const q = `Conquista "${id}"`; texto(c, q, ['nome', 'texto', 'req']);
    if (!CATEGORIAS[c.cat]) err(q, `a categoria "${c.cat}" não existe`);
    if (!['luta', 'venceu', 'run', 'ficha'].includes(c.quando)) err(q, `"quando" inválido (${c.quando})`);
    if (typeof c.ok !== 'function' && !(typeof c.valor === 'function' && c.meta > 0)) err(q, 'sem condição (ok, ou valor e meta)');
    if (c.premio && !TIPOS[c.premio.tipo]) err(q, `prêmio do tipo "${c.premio.tipo}" não existe`);
    for (const f of funcoes(c)) for (const [, x] of f.matchAll(/(?:includes|cartas\.includes)\('(\w+)'\)/g)) if (cartas[x]) citadas.add(x);
  }
  for (const [id, o] of Object.entries(loja)) { const q = `Loja "${id}"`; for (const f of funcoes(o)) for (const [, x] of f.matchAll(/'(\w+)'/g)) if (cartas[x]) citadas.add(x); if (!(o.cost >= 0 || o.preco >= 0 || o.price >= 0)) err(q, 'sem preço'); }
  for (const [id, c] of Object.entries(CARACTERISTICAS)) texto(c, `Característica "${id}"`, ['nome', 'texto']);
  return { erros, citadas };
}

export async function valida() {
  const { erros, citadas } = validaDados(), err = (quem, oque) => erros.push(`${quem}: ${oque}`);
  // ids repetidos no mesmo arquivo (o segundo apagaria o primeiro sem aviso) e entre arquivos
  for (const [nome, junto] of [['cards', CARDS], ['enemies', ENEMIES], ['passives', PASSIVES]]) {
    const dono = new Map();
    for (const f of arquivos(join(SRC, 'data', nome), '.js')) {
      const { warnings } = await transform(readFileSync(f, 'utf8'), { loader: 'js', logLevel: 'silent' });
      for (const w of warnings) if (w.id === 'duplicate-object-key') err(curto(f) + ':' + w.location.line, w.text);
      if (/(index|helpers)\.js$/.test(f)) continue;
      for (const [k, grupo] of Object.entries(await import(pathToFileURL(f)))) {
        if (!grupo || typeof grupo !== 'object' || Array.isArray(grupo)) continue;
        for (const [id, x] of Object.entries(grupo)) if (x && typeof x === 'object' && x === junto[id] || (junto[id] && x?.name && x !== junto[id])) { const o = dono.get(id); if (o && o.x !== x) err(`Id "${id}"`, `repetido em ${o.f} e ${curto(f)}`); dono.set(id, { x, f: curto(f) + ' (' + k + ')' }); }
      }
    }
  }
  // arquivos importados, com as maiúsculas certas
  const js = arquivos(SRC, '.js'), fontes = new Map(js.map(f => [f, readFileSync(f, 'utf8')]));
  for (const [f, t] of fontes) for (const [, de] of t.matchAll(/^\s*(?:import|export)[^'"\n]*['"](\.\.?\/[^'"]+)['"]/gm)) { if (!existeExato(resolve(dirname(f), de))) err(curto(f), `importa "${de}", que não existe (confira maiúsculas e minúsculas)`); }
  // sons
  const sons = new Set(readdirSync(SONS).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
  for (const [f, t] of fontes) if (f.includes(join('src', 'ui'))) for (const [, k] of t.matchAll(/\bsom\('(\w+)'[,)]/g)) if (!sons.has(k)) err(curto(f), `toca o som "${k}", que não existe em src/ui/sons`);
  for (const id of Object.keys(VOZES)) if (!CARDS[id]) err('invocacoes.js', `a carta "${id}" não existe`);
  // cartas que ninguém alcança: fora de baralho, pacote, especial e efeito
  const texto = [...fontes].filter(([f]) => f.includes(join('src', 'engine')) || f.includes(join('data', 'cards')) || f.includes(join('data', 'passives'))).map(([, t]) => t).join('\n');
  for (const [id, d] of Object.entries(CARDS)) if (!citadas.has(id) && !d.arch && !d.special && !texto.includes(`'${id}'`)) err(`Carta "${id}"`, 'inacessível: não está em baralho, pacote, oferta especial nem em outro efeito');
  erros.push(...validaTraducoes(chaves(join(SRC, '..'))));
  return erros;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const erros = await valida();
  console.log(erros.length ? erros.join('\n') + `\n\n${erros.length} problema(s) nos dados.` : `Dados conferidos: ${Object.keys(CARDS).length} cartas, ${Object.keys(PASSIVES).length} passivas, ${Object.keys(ENEMIES).length} inimigos e ${Object.keys(CONQUISTAS).length} conquistas. Nenhum problema.`);
  process.exitCode = erros.length ? 1 : 0;
}
