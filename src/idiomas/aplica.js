// Põe os dados do jogo no idioma escolhido, uma vez, ao abrir a página. Precisa ser o primeiro import do main.js: as telas e o motor já leem os nomes traduzidos.
// Cartas e passivas são traduzidas pelo id; o resto, pelo texto em português. Só os campos listados aqui mudam, nunca um id.
import { CARDS } from '../data/cards/index.js';
import { TYPE_NAMES } from '../data/cards/helpers.js';
import { CLASSES } from '../data/classes/index.js';
import { CATEGORIAS, CONQUISTAS, TIPOS } from '../data/conquistas.js';
import { ANOMALIAS } from '../data/anomalias.js';
import { CARACTERISTICAS } from '../data/contratos.js';
import { ENEMIES } from '../data/enemies/index.js';
import { PALAVRAS } from '../data/keywords.js';
import { NOTAS } from '../data/notas.js';
import { PASSIVES } from '../data/passives/index.js';
import { TITULOS } from '../ui/textos.js';
import { idioma, t, TRADUCOES } from './index.js';

// Chama f(objeto, campo) para cada texto dos dados que não é nome nem texto de carta ou passiva.
export function textosDosDados(f) {
  const c = (o, ...ks) => { for (const k of ks) if (o && typeof o[k] === 'string' && o[k]) f(o, k); }, todos = o => c(o, ...Object.keys(o));
  const poder = p => { c(p, 'name', 'text', 'reqText'); c(p.cond, 'texto'); };
  todos(TYPE_NAMES); todos(TITULOS); todos(CATEGORIAS); todos(TIPOS);
  for (const d of Object.values(CARDS)) { c(d.offer, 'text'); c(d.cond, 'texto'); }
  for (const C of Object.values(CLASSES)) { c(C, 'name', 'pitch', 'deckName'); if (C.novo) c(C.novo, 'name', 'pitch'); if (C.terceiro) c(C.terceiro, 'name', 'pitch'); todos(C.archetypes); poder(C.power); Object.values(C.poderes).forEach(poder); }
  for (const E of Object.values(ENEMIES)) c(E, 'name', 'mission');
  for (const P of Object.values(PASSIVES)) if (P.crown) todos(P.crown);
  for (const q of Object.values(CONQUISTAS)) { c(q, 'texto'); if (!q.grupo) c(q, 'nome', 'req'); if (q.premio) c(q.premio, 'nome'); }
  for (const x of Object.values(CARACTERISTICAS)) c(x, 'nome', 'texto');
  for (const x of Object.values(ANOMALIAS)) c(x, 'nome', 'texto');
  for (const N of NOTAS) {
    for (const [i, g] of Object.entries(N.novidades)) { c(N.novidades[i], 0); todos(g[1]); }
    for (const d of Object.values(N.cartas)) { c(d, 'name', 'text', 'pede'); (d.kw || []).forEach((k, i) => { if (!PALAVRAS[k]) c(d.kw, i); }); } // palavra-chave que saiu do jogo
    for (const d of Object.values(N.passivas)) c(d, 'text'); for (const d of Object.values(N.contrato)) c(d, 'texto');
  }
}

const T = TRADUCOES[idioma];
if (T) {
  for (const [tabela, l] of [[CARDS, T.cartas], [PASSIVES, T.passivas]]) for (const id in l) if (tabela[id]) { tabela[id].name = l[id][0]; if (tabela[id].text) tabela[id].text = l[id][1] || tabela[id].text; }
  textosDosDados((o, k) => { o[k] = t(o[k]); });
}
