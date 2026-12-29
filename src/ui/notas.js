// Janela das notas da atualização: o que há de novo e, lado a lado, como cada carta, passiva e regra era e como ficou. Os dados estão em src/data/notas.js.
import { CARDS } from '../data/cards/index.js';
import { CLASSES } from '../data/classes/index.js';
import { CARACTERISTICAS, CLASSES_CONTRATO, ORDEM } from '../data/contratos.js';
import { ENEMIES } from '../data/enemies/index.js';
import { nomePalavra } from '../data/keywords.js';
import { NOTAS } from '../data/notas.js';
import { PASSIVES } from '../data/passives/index.js';
import { local, t } from '../idiomas/index.js';
import { drawn } from './art/index.js';
import { marca } from './palavras.js';

const DESENHOS = new Set(drawn());
let M = null; // o que mora no main.js: mini, quadro, dono, invocadas e botao
export const preparaNotas = o => { M = o; };
const vendo = { nota: 0, aba: 'novidades', grupo: 'cacador' };
export const mudaNota = o => Object.assign(vendo, o);

const TABELA = { cartas: CARDS, passivas: PASSIVES, contrato: CARACTERISTICAS };
// Como a carta (ou passiva, ou característica) ficou depois da nota i: a do jogo atual, desfazendo as notas mais novas que mexeram nela.
export const depois = (i, tipo, id) => NOTAS.slice(0, i).reduce((d, n) => ({ ...d, ...n[tipo][id] }), { ...TABELA[tipo][id] });
export const antes = (i, tipo, id) => ({ ...depois(i, tipo, id), ...NOTAS[i][tipo][id] });
// A carta clicada na janela, para a ampliada mostrar a versão certa.
export const daNota = el => { const [q, i, id] = (el.dataset.nota || '').split(' '); return q ? (q === 'antes' ? antes : depois)(+i, 'cartas', id) : undefined; };

const NUMEROS = { cost: () => t('Custo'), atk: () => t('Ataque'), hp: () => t('Vida'), dur: () => t('Durabilidade') };
const naLuta = x => ['cost', 'atk', 'hp', 'dur', 'kw', 'text'].some(k => k in x), palavras = l => (l || []).map(nomePalavra).join(', ') || '—';
const troca = (nome, a, d) => `<li><b>${nome}</b> ${a} → ${d}</li>`;
function resumo(i, id) {
  const x = NOTAS[i].cartas[id], a = antes(i, 'cartas', id), d = depois(i, 'cartas', id), l = Object.keys(NUMEROS).filter(k => k in x).map(k => troca(NUMEROS[k](), a[k], d[k]));
  if (x.kw) l.push(`<li>${palavras(a.kw)} → ${palavras(d.kw)}</li>`);
  if ('text' in x) l.push(`<li>${t('Efeito')}</li>`); if (x.name) l.push(`<li>${t('Nome')}</li>`); if (x.arte) l.push(`<li>${t('Desenho')}</li>`);
  return `<ul>${l.join('')}</ul>${x.pede ? `<p>${t('Para liberar')}: <s>${x.pede}</s> ${d.cond.texto}</p>` : ''}`;
}
const lado = (i, q, id) => `<div><small>${q === 'antes' ? t('Antes') : t('Agora')}</small>${M.mini(id, .62, `data-nota="${q} ${i} ${id}"`, 0, (q === 'antes' ? antes : depois)(i, 'cartas', id))}</div>`;
const par = (i, id) => `<div class="par"><div class="lados">${lado(i, 'antes', id)}<i>→</i>${lado(i, 'agora', id)}</div>${resumo(i, id)}</div>`;
const pares = (i, l) => (l.length ? `<div class="pares">${l.map(id => par(i, id)).join('')}</div>` : '');
const texto = (nome, a, d, medalha = '') => `<div class="era">${medalha}<div><b>${nome}</b><p><small>${t('Antes')}</small><span>${a}</span></p><p class="ficou"><small>${t('Agora')}</small><span>${d}</span></p></div></div>`;
// Só alguns chefes têm desenho próprio de passiva; nos outros vai o retrato dele.
const passivas = (i, l, chefe) => l.map(k => texto(PASSIVES[k].name, marca(antes(i, 'passivas', k).text), marca(depois(i, 'passivas', k).text), `<div class="obj">${M.quadro(chefe && !DESENHOS.has('p_' + k) ? 'heroi_' + chefe : 'p_' + k)}</div>`)).join('');

// Cada carta aparece uma vez só: com a classe dela, com o primeiro chefe que a usa ou nas neutras.
export function separa(i) {
  const N = NOTAS[i], grupos = Object.fromEntries([...Object.keys(CLASSES), 'neutras'].map(k => [k, { cartas: [], passivas: [] }])), chefes = {};
  const chefe = id => (chefes[id] ??= { cartas: [], passivas: [] }), acha = f => Object.keys(ENEMIES).find(f);
  for (const id in N.cartas) {
    const c = M.dono(id); if (c) { grupos[c].cartas.push(id); continue; }
    const e = CARDS[id].arch !== 'neutra' && acha(k => ENEMIES[k].deck[id] || M.invocadas(k).includes(id)); (e ? chefe(e) : grupos.neutras).cartas.push(id);
  }
  for (const id in N.passivas) { const e = acha(k => (ENEMIES[k].passives || [ENEMIES[k].passive]).includes(id)); (e ? chefe(e) : grupos[PASSIVES[id].cls] || grupos.neutras).passivas.push(id); }
  return { grupos, chefes: Object.keys(ENEMIES).filter(k => chefes[k]).map(k => [k, chefes[k]]) };
}
const CORPO = {
  novidades: i => `<div class="novid">${NOTAS[i].novidades.map(([tit, l]) => `<section><h3>${tit}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`,
  cartas: i => {
    const { cartas, passivas: ps } = separa(i).grupos[vendo.grupo], x = NOTAS[i].cartas, so = Object.fromEntries(cartas.map(id => [id, Object.keys(x[id]).join() === 'kw']));
    const luta = cartas.filter(id => naLuta(x[id])).sort((a, b) => so[a] - so[b]), resto = cartas.filter(id => !naLuta(x[id])); // as que só trocaram de palavra-chave vão por último
    return `${luta.length || ps.length ? `<h3>${t('Mudou na luta')}</h3>${passivas(i, ps)}${pares(i, luta)}` : ''}${resto.length ? `<h3>${t('Só o nome ou o desenho')}</h3>${pares(i, resto)}` : ''}`;
  },
  chefes: i => separa(i).chefes.map(([k, g]) => `<h3>${ENEMIES[k].name} <small>${t('Rodada {0}', ENEMIES[k].round)}</small></h3>${passivas(i, g.passivas, k)}${pares(i, g.cartas)}`).join(''),
  contrato: i => Object.keys(NOTAS[i].contrato).map(k => texto(`${CLASSES_CONTRATO[ORDEM.indexOf(k) + 1]} · ${CARACTERISTICAS[k].nome}`, antes(i, 'contrato', k).texto, depois(i, 'contrato', k).texto)).join(''),
};
const data = dia => new Date(dia + 'T12:00').toLocaleDateString(local);
export function telaNotas() {
  const i = vendo.nota, N = NOTAS[i], s = separa(i), cheios = Object.keys(s.grupos).filter(k => s.grupos[k].cartas.length || s.grupos[k].passivas.length);
  const abas = [['novidades', t('Novidades'), N.novidades.length], ['cartas', t('Cartas'), cheios.length], ['chefes', t('Chefes'), s.chefes.length], ['contrato', t('Contrato'), Object.keys(N.contrato).length]].filter(a => a[2]);
  if (!abas.some(([k]) => k === vendo.aba)) vendo.aba = abas[0][0]; if (!cheios.includes(vendo.grupo)) vendo.grupo = cheios[0];
  const linha = l => `<div>${l.join('')}</div>`;
  return [t('Patch notes'), NOTAS.length > 1 ? '' : data(N.dia), `<div class="livro"><div class="abas">${abas.map(([k, n]) => M.botao('ntaba', k, n, k === vendo.aba)).join('')}</div>${NOTAS.length > 1 ? linha(NOTAS.map((n, j) => M.botao('ntdia', j, data(n.dia), j === i))) : ''}${vendo.aba === 'cartas' ? linha(cheios.map(k => M.botao('ntgrupo', k, CLASSES[k]?.name || t('Neutras'), k === vendo.grupo))) : ''}</div><div class="ficha notas ${vendo.aba === 'cartas' || NOTAS.length > 1 ? 'menor' : ''}">${CORPO[vendo.aba](i)}</div>`];
}
