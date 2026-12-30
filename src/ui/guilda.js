// Telas da guilda: nota dos contratos, Quadro de Missões, Ficha da Guilda, Balcão Personalizado, Serviço do Dia e Funcionário do Mês.
// As regras estão em src/engine (run, ficha e conquistas) e em src/data/contratos.js; aqui só se desenha.
import { idioma, local, t } from '../idiomas/index.js';
import { CARDS } from '../data/cards/index.js';
import { CLASSES, poderDe } from '../data/classes/index.js';
import { CONQUISTAS, TIPOS } from '../data/conquistas.js';
import { CARACTERISTICAS, caracteristicasDe, CLASSES_CONTRATO, NIVEL_MAX } from '../data/contratos.js';
import { ENEMIES } from '../data/enemies/index.js';
import { ALVOS, progresso } from '../engine/conquistas.js';
import { dataCurta, funcionario, nivelLiberado, perfilDe, resumoDoDia } from '../engine/ficha.js';
import { servicoDoDia } from '../engine/run/dia.js';
import { nomeDoBaralho } from '../engine/run/index.js';
import { marca } from './palavras.js';
import { amostra, emUso, tituloEmUso, ficha, temPremio } from './conquistas.js';
import { ICONES } from './poderes.js';

let quadro = null, heroi = null; // desenhos que moram no main.js
export const prepara = o => { quadro = o.quadro; heroi = o.heroi; };
const num = n => (n || 0).toLocaleString(local), moedas = n => t('{0} {0|moeda|moedas}', n);
const botao = (a, v, x, on) => `<button class="btn men ${on ? '' : 'sec'}" data-a="${a}" data-v="${v}" aria-pressed="${on}">${x}</button>`;

/* ---------- nota e características ---------- */
const COR = { F: '#8d95a8', E: '#6fa04f', D: '#2f9e76', C: '#2a8fa3', B: '#4468cc', A: '#7a4fc0', 'A+': '#a83fc9', S: '#d18a14', 'S+': '#e0661a', SS: '#cf2f3a', SSS: '#1a1020' };
// Carimbo da nota. Quanto mais alta, mais enfeite: borda dupla no A+, raios no S em diante, dourado no SSS.
export const carimbo = (n, x = '') => `<b class="nota n${CLASSES_CONTRATO.indexOf(n)} ${x}" style="--c:${COR[n]}" role="img" aria-label="${t('Contrato classe {0}', n)}"><span>${n}</span></b>`;
export const moeda = (n, x = '') => (n > 6 ? `<i class="moeda ${x}"></i><b class="num mq">×${n}</b>` : `<i class="moeda ${x}"></i>`.repeat(n));
export const listaCaracteristicas = l => (l.length ? `<ol class="cars">${l.map(k => `<li><b>${CARACTERISTICAS[k].nome}</b><span>${CARACTERISTICAS[k].texto}</span></li>`).join('')}</ol>` : `<p>${t('Contrato simples: nenhuma característica extra.')}</p>`);
export const telaClasses = cls => { const max = nivelLiberado(ficha, cls); return [t('Características da Guilda'), t('Cada classe de contrato soma uma regra às anteriores. Vencer uma run libera a próxima, em cada herói. Com o {0}, você assina até a {1}.', CLASSES[cls].name, CLASSES_CONTRATO[max]), `<ol class="cars todas">${CLASSES_CONTRATO.map((n, i) => { const c = CARACTERISTICAS[caracteristicasDe(i).at(-1)]; return `<li class="${i > max ? 'presa' : ''}">${carimbo(n)}<div><b>${c ? c.nome : t('Contrato simples')}</b><span>${c ? c.texto : t('O jogo como ele é.')}</span></div></li>`; }).join('')}</ol>`]; };
// Seletor da tela de baralho.
export function seletor(cls, nivel) {
  const max = nivelLiberado(ficha, cls), c = CARACTERISTICAS[caracteristicasDe(nivel).at(-1)];
  return `<div class="contrato"><button class="seta" data-a="nivel" data-v="-1" ${nivel ? '' : 'disabled'} aria-label="${t('Classe anterior')}">‹</button>${carimbo(CLASSES_CONTRATO[nivel])}<button class="seta" data-a="nivel" data-v="1" ${nivel < max ? '' : 'disabled'} aria-label="${t('Próxima classe')}">›</button><button class="diz" data-a="classes"><b>${t('Contrato classe {0}', CLASSES_CONTRATO[nivel])}</b><span>${c ? (nivel > 1 ? t('+{0} e:', nivel - 1) + ' ' : '') + c.texto : max ? t('Sem características extras.') : t('Vença uma run para liberar a {0}.', CLASSES_CONTRATO[1])}</span></button></div>`;
}

/* ---------- poderes heroicos ---------- */
export const poderSolto = (cls, id) => !id || !!ficha.achados['poder:' + id];
const barraDe = cond => { const n = progresso(ficha, cond); return `<u class="fita" role="img" aria-label="${t('{0} de {1}', num(n), num(cond.meta))}"><i style="width:${100 * n / cond.meta}%"></i><small>${t('{0} de {1}', num(n), num(cond.meta))}</small></u>`; };
export function escolhaPoder(cls, atual) {
  const pw = poderDe(cls, atual), solto = poderSolto(cls, atual);
  return `<div class="poderes" role="group" aria-label="${t('Poder heroico')}">${[null, ...Object.keys(CLASSES[cls].poderes)].map(id => { const P = poderDe(cls, id), s = poderSolto(cls, id); return `<button class="pw ${id === atual ? 'sim' : ''} ${s ? '' : 'preso'}" data-a="poder" data-v="${id ?? ''}" aria-pressed="${id === atual}" aria-label="${P.name}${s ? '' : ', ' + t('trancado')}"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="46" class="o" fill="#2f2a55"/>${ICONES[id ?? cls]}</svg>${s ? '' : '<svg class="cad" viewBox="0 0 100 100"><use href="#s-cadeado"/></svg>'}</button>`; }).join('')}</div>
<div class="info poderinfo"><b>${pw.name}</b>${marca(pw.text)}${solto ? '' : `<span>${t('Para liberar: {0}{1}', pw.cond.texto, barraDe(pw.cond))}</span>`}</div>`;
}

/* ---------- descobertas no Compêndio ---------- */
export const descobertaPresa = id => !!CARDS[id].descoberta && !ficha.achados[id];
export const celaDescoberta = (id, carta) => `<div class="desc ${descobertaPresa(id) ? 'presa' : ''}">${carta}<span>${descobertaPresa(id) ? CARDS[id].cond.texto + barraDe(ALVOS[id]) : t('Liberada')}</span></div>`;

/* ---------- Quadro de Missões ---------- */
// q: os dois contratos (quadroDe). partes: habilidades de cada chefe, [desenho, nome, texto].
export const telaQuadro = (q, { titulo, partes, vida }) => q.map((m, i) => { const E = ENEMIES[m.id]; return `<div class="cartaz" style="left:${100 + i * 880}px;--g:${i ? 1.1 : -1.1}deg"><div class="foto">${quadro('heroi_' + m.id)}</div>${carimbo(m.nota)}<h2>${titulo(m.id)}</h2><div class="nomeq"><i><svg><use href="#s-cera"/></svg><span class="num">${vida(m.id)}</span></i>${E.name}</div><div class="car">${E.mission}</div>${partes(m.id).map(([d, n, x]) => `<div class="habq"><div class="obj">${quadro(d)}</div><div><b>${n}</b>${x}</div></div>`).join('')}<div class="pe"><button class="btn" data-a="aceita" data-v="${i}">${t('Aceitar missão')}</button>${m.moedas ? `<span class="paga">${t('{0} Paga {1}', moeda(m.moedas), moedas(m.moedas))}</span>` : ''}</div></div>`; }).join('');

/* ---------- Funcionário do Mês ---------- */
export function doMes(run) { const f = funcionario(run); return f ? `<div class="mes"><small>${t('Funcionário do Mês')}</small><div class="retrato">${quadro(f.id)}</div><b>${CARDS[f.id].name}</b><span><b>${num(f.d)}</b> ${t('de dano. {0}', f.frase)}</span></div>` : ''; }
export const novidades = run => (run.novidades?.length ? `<ul class="novas"><li class="tit">${t('Entrou na sua ficha')}</li>${run.novidades.slice(0, 3).map(x => `<li>${x}</li>`).join('')}${run.novidades.length > 3 ? `<li>${t('E mais {0}.', run.novidades.length - 3)}</li>` : ''}</ul>` : '');

/* ---------- Serviço do Dia ---------- */
const br = dia => dataCurta(dia);
export function telaDia(dia, andando) {
  const pronto = ficha.dias[dia], s = servicoDoDia(dia), C = CLASSES[s.cls], pw = poderDe(s.cls, s.poder), ontem = andando && andando.dia !== dia, antigo = andando && !ontem && andando.baralho !== 'sorteado'; // antigo: começado quando o dia usava um baralho pronto
  return `<h1 style="left:0;right:0;top:40px;text-align:center">${t('Serviço de {0}', br(dia))}</h1><div class="chao" style="left:180px;top:930px;width:480px;height:76px"></div><img class="heroi" src="${heroi(s.cls)}" alt="${C.name}" style="left:420px;top:190px;height:790px;translate:-50% 0">
<div class="folhadia"><p>${pronto ? t('Você já cumpriu o serviço de hoje. Amanhã tem outro, e faltar não custa nada.') : t('Uma run por dia, igual para todo mundo: mesmas cartas iniciais, mesmos chefes, mesmas regras. Só vale uma tentativa.')}</p>
<div class="linhadia"><div class="obj">${quadro(antigo ? andando.deck[0] : s.deck[0])}</div><div><b>${C.name}</b>${antigo ? nomeDoBaralho(s.cls, andando.baralho) : t('{0} cartas iniciais, sorteadas para hoje.', s.deck.length)}</div>${antigo ? '' : `<button class="btn sec men" data-a="vebaralhodia">${t('Ver cartas')}</button>`}</div>
<div class="linhadia"><div class="obj"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="52" fill="#2f2a55"/>${ICONES[s.poder ?? s.cls]}</svg></div><div><b>${pw.name}</b>${marca(pw.text)}</div></div>
<h3>${t('Características de hoje')}</h3>${listaCaracteristicas(s.caracteristicas)}
${pronto ? `<textarea readonly rows="3" aria-label="${t('Resultado para copiar')}">${pronto}</textarea>` : ''}</div>
<button class="btn sec men" data-a="menu" style="left:900px;top:960px">${t('Voltar')}</button>${pronto ? `<button class="btn" data-a="copiadia" style="left:1090px;top:944px">${t('Copiar resultado')}</button>` : `<button class="btn" data-a="${andando && !ontem ? 'continuadia' : 'comecadia'}" style="left:1090px;top:944px">${andando && !ontem ? t('Continuar o serviço') : t('Começar o serviço')}</button>`}${ontem ? `<button class="btn sec men" data-a="continuadia" style="left:1480px;top:960px;white-space:nowrap">${t('Terminar o de {0}', br(andando.dia))}</button>` : ''}`;
}
export const textoDoDia = (dia, run) => (run?.dia ? resumoDoDia(run) : ficha.dias[dia]);

/* ---------- Ficha da Guilda ---------- */
const ABAS = { resumo: t('Resumo'), chefes: t('Chefes'), recordes: t('Recordes'), historico: t('Histórico') };
let aba = 'resumo'; export const trocaAbaFicha = k => { aba = k; };
// Janela da Guilda: três partes no topo. A Ficha tem as próprias abas embaixo.
export const partesGuilda = p => `<div class="abas">${[['ficha', t('Ficha')], ['conquistas', t('Conquistas')], ['balcao', t('Balcão')]].map(([k, n]) => botao('gaba', k, n, k === p)).join('')}</div>`;
const RECORDES = [['golpe', t('Maior golpe de uma criatura'), n => t('{0} de dano', n)], ['arma', t('Arma mais forte em um ataque'), n => t('{0} de ataque', n)], ['venenoUm', t('Maior Veneno em uma criatura'), num], ['invocou', t('Criaturas em campo no mesmo turno'), num], ['acao', t('Criaturas destruídas em uma ação'), num], ['magiasTurno', t('Magias no mesmo turno'), num], ['cura', t('Vida restaurada em um turno'), num], ['protecao', t('Danos anulados em uma luta'), num], ['ativacao', t('Mesma passiva em uma luta'), n => t('{0} {0|vez|vezes}', n)], ['efeitos', t('Dano por efeitos em uma luta'), num]];
const TOTAIS = [['lutas', t('Lutas vencidas')], ['dano', t('Dano aos chefes')], ['criaturas', t('Criaturas em campo')], ['derrotou', t('Criaturas destruídas')], ['veneno', t('Veneno aplicado')], ['capturas', t('Capturas')], ['scripts', t('Scripts Prontos jogados')], ['tributos', t('Tributos pagos')], ['melhorias', t('Melhorias de arma')], ['dias', t('Serviços do Dia')]];
const tab = l => `<dl class="nums">${l.map(([x, n]) => `<div><dt>${x}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
const quando = d => new Date(d).toLocaleDateString(local, { day: '2-digit', month: '2-digit' });
const ONDE = { titulo: t('Embaixo do nome da classe.'), verso: t('Costas do seu baralho.'), moldura: t('Placa do herói e cartas de criatura.'), sineta: t('Cor e som.') };
// Também aparece no Compêndio.
export const listaChefes = () => `<div class="chefes">${Object.keys(ENEMIES).map(id => { const c = ficha.chefes[id], v = c?.v || 0; return `<div class="${v ? '' : 'falta'}"><i>${quadro('heroi_' + id)}</i><b>${c ? ENEMIES[id].name : '???'}</b><span>${c ? t('{0} V · {1} D', num(v), num(c.d)) : t('Rodada {0}', ENEMIES[id].round)}</span></div>`; }).join('')}</div>`;
const CORPO = {
  resumo: () => { const T = Object.keys(CLASSES).map(c => perfilDe(ficha, c)), runs = T.reduce((n, p) => n + p.runs, 0);
    return `<div class="tresfichas">${Object.keys(CLASSES).map(c => { const p = perfilDe(ficha, c); return `<div class="fc"><div class="rosto" data-cls="${c}"><img src="${heroi(c)}" alt=""></div><div><b>${CLASSES[c].name}${tituloEmUso()}</b>${carimbo(CLASSES_CONTRATO[nivelLiberado(ficha, c)])}</div>${tab([[t('Runs'), num(p.runs)], [t('Vitórias'), num(p.vitorias)], [t('Melhor rodada'), p.rodada || '–'], [t('Menos turnos'), p.turnos || '–']])}</div>`; }).join('')}</div>
${runs ? '' : `<p>${t('Sua ficha está em branco. Termine uma run e ela começa a contar.')}</p>`}`; },
  chefes: () => listaChefes(),
  recordes: () => `<div class="duas"><div><h3>${t('Recordes')}</h3>${tab(RECORDES.map(([k, x, f]) => [x, ficha.rec[k] ? f(ficha.rec[k]) : '–']))}</div><div><h3>${t('Totais')}</h3>${tab(TOTAIS.map(([k, x]) => [x, num(ficha.soma[k])]))}</div></div>`,
  historico: () => (ficha.historico.length ? `<div class="hist">${ficha.historico.map(h => `<div class="${h.venceu ? 'sim' : ''}"><span>${quando(h.em)}${h.dia ? `<br>${t('do dia')}` : ''}</span>${carimbo(CLASSES_CONTRATO[h.nivel])}<div><b>${CLASSES[h.cls].name}, ${nomeDoBaralho(h.cls, h.baralho)}</b>${h.venceu ? t('Dez serviços cumpridos em {0} {0|turno|turnos}.', h.turnos) : t('Caiu na rodada {0} para: {1}. {2} {2|turno|turnos}.', h.rodada, ENEMIES[h.chefe]?.name ?? '?', h.turnos)}</div>${h.func && CARDS[h.func.id] ? `<i title="${t('Funcionário do Mês')}">${quadro(h.func.id)}</i>` : '<i></i>'}</div>`).join('')}</div>` : `<p>${t('Nenhuma run terminada ainda.')}</p>`),
  // Balcão Personalizado: os prêmios das conquistas, separados por tipo. Nenhum muda a força.
  balcao: () => `<div class="balcoes">${Object.keys(TIPOS).map(k => { const l = Object.keys(CONQUISTAS).filter(id => CONQUISTAS[id].premio?.tipo === k), meus = l.filter(temPremio), uso = emUso(k);
    return `<div><h3>${TIPOS[k]} <small>${t('{0} de {1}', meus.length, l.length)}</small></h3><p>${ONDE[k]}</p></div><div class="vitrine"><button class="premiado ${uso ? '' : 'sim'}" data-a="tirapremio" data-v="${k}" aria-pressed="${!uso}"><span>${t('Original')}</span></button>${meus.map(id => { const p = CONQUISTAS[id].premio; return `<button class="premiado ${uso === p ? 'sim' : ''}" data-a="poepremio" data-v="${id}" aria-pressed="${uso === p}">${k === 'titulo' ? '' : amostra(p)}<span>${p.nome}</span></button>`; }).join('')}</div>`; }).join('')}</div>`,
};
export const telaFicha = () => [t('Guilda'), '', `<div class="livro">${partesGuilda(aba === 'balcao' ? 'balcao' : 'ficha')}${aba === 'balcao' ? '' : `<div>${Object.entries(ABAS).map(([k, n]) => botao('fichaaba', k, n, k === aba)).join('')}</div>`}</div><div class="ficha">${CORPO[aba]()}</div>`];
export { NIVEL_MAX };
