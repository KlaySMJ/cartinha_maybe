// Telas da guilda: nota dos contratos, Quadro de Missões, Ficha da Guilda, Balcão Personalizado, Serviço do Dia e Funcionário do Mês.
// As regras estão em src/engine (run, ficha e conquistas) e em src/data/contratos.js; aqui só se desenha.
import { CARDS } from '../data/cards/index.js';
import { CLASSES, poderDe } from '../data/classes/index.js';
import { CONQUISTAS, TIPOS } from '../data/conquistas.js';
import { CARACTERISTICAS, caracteristicasDe, CLASSES_CONTRATO, NIVEL_MAX } from '../data/contratos.js';
import { ENEMIES } from '../data/enemies/index.js';
import { ALVOS, progresso } from '../engine/conquistas.js';
import { funcionario, nivelLiberado, perfilDe, resumoDoDia } from '../engine/ficha.js';
import { servicoDoDia } from '../engine/run/dia.js';
import { amostra, emUso, ficha, temPremio } from './conquistas.js';
import { ICONES } from './poderes.js';

let quadro = null, heroi = null; // desenhos que moram no main.js
export const prepara = o => { quadro = o.quadro; heroi = o.heroi; };
const num = n => (n || 0).toLocaleString('pt-BR'), moedas = n => `${n} ${n === 1 ? 'moeda' : 'moedas'}`;
const botao = (a, v, t, on) => `<button class="btn men ${on ? '' : 'sec'}" data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;

/* ---------- nota e características ---------- */
const COR = { F: '#8d95a8', E: '#6fa04f', D: '#2f9e76', C: '#2a8fa3', B: '#4468cc', A: '#7a4fc0', 'A+': '#a83fc9', S: '#d18a14', 'S+': '#e0661a', SS: '#cf2f3a', SSS: '#1a1020' };
// Carimbo da nota. Quanto mais alta, mais enfeite: borda dupla no A+, raios no S em diante, dourado no SSS.
export const carimbo = (n, x = '') => `<b class="nota n${CLASSES_CONTRATO.indexOf(n)} ${x}" style="--c:${COR[n]}" role="img" aria-label="Classe ${n}"><span>${n}</span></b>`;
export const moeda = (n, x = '') => (n > 6 ? `<i class="moeda ${x}"></i><b class="num mq">×${n}</b>` : `<i class="moeda ${x}"></i>`.repeat(n));
export const listaCaracteristicas = l => (l.length ? `<ol class="cars">${l.map(k => `<li><b>${CARACTERISTICAS[k].nome}</b><span>${CARACTERISTICAS[k].texto}</span></li>`).join('')}</ol>` : '<p>Contrato simples: nenhuma característica extra.</p>');
export const telaClasses = cls => { const max = nivelLiberado(ficha, cls); return ['Características da Guilda', `Cada classe de contrato soma uma regra às anteriores. Vencer uma run libera a próxima, em cada herói. Com o ${CLASSES[cls].name}, você assina até a ${CLASSES_CONTRATO[max]}.`, `<ol class="cars todas">${CLASSES_CONTRATO.map((n, i) => { const c = CARACTERISTICAS[caracteristicasDe(i).at(-1)]; return `<li class="${i > max ? 'presa' : ''}">${carimbo(n)}<div><b>${c ? c.nome : 'Contrato simples'}</b><span>${c ? c.texto : 'O jogo como ele é.'}</span></div></li>`; }).join('')}</ol>`]; };
// Seletor da tela de baralho.
export function seletor(cls, nivel) {
  const max = nivelLiberado(ficha, cls), c = CARACTERISTICAS[caracteristicasDe(nivel).at(-1)];
  return `<div class="contrato"><button class="seta" data-a="nivel" data-v="-1" ${nivel ? '' : 'disabled'} aria-label="Classe anterior">‹</button>${carimbo(CLASSES_CONTRATO[nivel])}<button class="seta" data-a="nivel" data-v="1" ${nivel < max ? '' : 'disabled'} aria-label="Próxima classe">›</button><button class="diz" data-a="classes"><b>Contrato classe ${CLASSES_CONTRATO[nivel]}</b><span>${c ? (nivel > 1 ? `+${nivel - 1} e: ` : '') + c.texto : max ? 'Sem características extras.' : `Vença uma run para liberar a ${CLASSES_CONTRATO[1]}.`}</span></button></div>`;
}

/* ---------- poderes heroicos ---------- */
export const poderSolto = (cls, id) => !id || !!ficha.achados['poder:' + id];
const barraDe = cond => { const n = progresso(ficha, cond); return `<u class="fita" role="img" aria-label="${num(n)} de ${num(cond.meta)}"><i style="width:${100 * n / cond.meta}%"></i><small>${num(n)} de ${num(cond.meta)}</small></u>`; };
export function escolhaPoder(cls, atual) {
  const pw = poderDe(cls, atual), solto = poderSolto(cls, atual);
  return `<div class="poderes" role="group" aria-label="Poder heroico">${[null, ...Object.keys(CLASSES[cls].poderes)].map(id => { const P = poderDe(cls, id), s = poderSolto(cls, id); return `<button class="pw ${id === atual ? 'sim' : ''} ${s ? '' : 'preso'}" data-a="poder" data-v="${id ?? ''}" aria-pressed="${id === atual}" aria-label="${P.name}${s ? '' : ', trancado'}"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="46" class="o" fill="#2f2a55"/>${ICONES[id ?? cls]}</svg>${s ? '' : '<svg class="cad" viewBox="0 0 100 100"><use href="#s-cadeado"/></svg>'}</button>`; }).join('')}</div>
<div class="info poderinfo"><b>${pw.name}</b>${pw.text}<span>${solto ? `Libera com ${pw.req} ${pw.reqText}. Recarga: ${pw.cooldown}.` : `Para liberar: ${pw.cond.texto}${barraDe(pw.cond)}`}</span></div>`;
}

/* ---------- descobertas no Compêndio ---------- */
export const descobertaPresa = id => !!CARDS[id].descoberta && !ficha.achados[id];
export const celaDescoberta = (id, carta) => `<div class="desc ${descobertaPresa(id) ? 'presa' : ''}">${carta}<span>${descobertaPresa(id) ? CARDS[id].cond.texto + barraDe(ALVOS[id]) : 'Liberada'}</span></div>`;

/* ---------- Quadro de Missões ---------- */
// q: os dois contratos (quadroDe). partes: habilidades de cada chefe, [desenho, nome, texto].
export const telaQuadro = (q, { titulo, partes, vida }) => q.map((m, i) => { const E = ENEMIES[m.id]; return `<div class="cartaz" style="left:${100 + i * 880}px;--g:${i ? 1.1 : -1.1}deg"><div class="foto">${quadro('heroi_' + m.id)}</div>${carimbo(m.nota)}<h2>${titulo(m.id)}</h2><div class="nomeq"><i><svg><use href="#s-cera"/></svg><span class="num">${vida(m.id)}</span></i>${E.name}</div><div class="car">${E.mission}</div>${partes(m.id).map(([d, n, t]) => `<div class="habq"><div class="obj">${quadro(d)}</div><div><b>${n}</b>${t}</div></div>`).join('')}<div class="pe"><button class="btn" data-a="aceita" data-v="${i}">Aceitar missão</button><span class="paga">${m.moedas ? `${moeda(m.moedas)} Paga ${moedas(m.moedas)}` : 'Paga só o pacote'}</span></div></div>`; }).join('');

/* ---------- Funcionário do Mês ---------- */
export function doMes(run) { const f = funcionario(run); return f ? `<div class="mes"><small>Funcionário do Mês</small><div class="retrato">${quadro(f.id)}</div><b>${CARDS[f.id].name}</b><span><b>${num(f.d)}</b> de dano. ${f.frase}</span></div>` : ''; }
export const novidades = run => (run.novidades?.length ? `<ul class="novas"><li class="tit">Entrou na sua ficha</li>${run.novidades.slice(0, 3).map(t => `<li>${t}</li>`).join('')}${run.novidades.length > 3 ? `<li>E mais ${run.novidades.length - 3}.</li>` : ''}</ul>` : '');

/* ---------- Serviço do Dia ---------- */
const br = dia => dia.split('-').reverse().slice(0, 2).join('/');
export function telaDia(dia, andando) {
  const pronto = ficha.dias[dia], s = servicoDoDia(dia), C = CLASSES[s.cls], pw = poderDe(s.cls, s.poder), ontem = andando && andando.dia !== dia;
  return `<h1 style="left:0;right:0;top:40px;text-align:center">Serviço de ${br(dia)}</h1><div class="chao" style="left:180px;top:930px;width:480px;height:76px"></div><img class="heroi" src="${heroi(s.cls)}" alt="${C.name}" style="left:420px;top:190px;height:790px;translate:-50% 0">
<div class="folhadia"><p>${pronto ? 'Você já cumpriu o serviço de hoje. Amanhã tem outro, e faltar não custa nada.' : 'Uma run por dia, igual para todo mundo: mesma classe, mesmos chefes, mesmas regras. Só vale uma tentativa.'}</p>
<div class="linhadia"><div class="obj">${quadro((s.baralho === 'novo' ? C.novo.deck : C.deck)[0])}</div><div><b>${C.name}</b>${s.baralho === 'novo' ? C.novo.name : C.deckName}</div></div>
<div class="linhadia"><div class="obj"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="52" fill="#2f2a55"/>${ICONES[s.poder ?? s.cls]}</svg></div><div><b>${pw.name}</b>${pw.text}</div></div>
<h3>Características de hoje</h3>${listaCaracteristicas(s.caracteristicas)}
${pronto ? `<textarea readonly rows="3" aria-label="Resultado para copiar">${pronto}</textarea>` : ''}</div>
<button class="btn sec men" data-a="menu" style="left:900px;top:960px">Voltar</button>${pronto ? '<button class="btn" data-a="copiadia" style="left:1090px;top:944px">Copiar resultado</button>' : `<button class="btn" data-a="${andando && !ontem ? 'continuadia' : 'comecadia'}" style="left:1090px;top:944px">${andando && !ontem ? 'Continuar o serviço' : 'Começar o serviço'}</button>`}${ontem ? `<button class="btn sec men" data-a="continuadia" style="left:1480px;top:960px;white-space:nowrap">Terminar o de ${br(andando.dia)}</button>` : ''}`;
}
export const textoDoDia = (dia, run) => (run?.dia ? resumoDoDia(run) : ficha.dias[dia]);

/* ---------- Ficha da Guilda ---------- */
const ABAS = { resumo: 'Resumo', chefes: 'Chefes', recordes: 'Recordes', historico: 'Histórico', balcao: 'Balcão' };
let aba = 'resumo'; export const trocaAbaFicha = k => { aba = k; };
const RECORDES = [['golpe', 'Maior golpe de uma criatura', n => `${n} de dano`], ['arma', 'Arma mais forte em um ataque', n => `${n} de ataque`], ['venenoUm', 'Maior Veneno em uma criatura', num], ['invocou', 'Criaturas em campo no mesmo turno', num], ['acao', 'Criaturas destruídas em uma ação', num], ['magiasTurno', 'Magias no mesmo turno', num], ['cura', 'Vida recuperada em um turno', num], ['protecao', 'Danos anulados em uma luta', num], ['ativacao', 'Mesma passiva em uma luta', n => `${n} vezes`], ['efeitos', 'Dano por efeitos em uma luta', num]];
const TOTAIS = [['lutas', 'Lutas vencidas'], ['dano', 'Dano aos chefes'], ['criaturas', 'Criaturas em campo'], ['derrotou', 'Criaturas destruídas'], ['veneno', 'Veneno aplicado'], ['capturas', 'Capturas'], ['scripts', 'Scripts Prontos jogados'], ['tributos', 'Tributos pagos'], ['melhorias', 'Melhorias de arma'], ['dias', 'Serviços do Dia']];
const tab = l => `<dl class="nums">${l.map(([t, n]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
const quando = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const CORPO = {
  resumo: () => { const T = Object.keys(CLASSES).map(c => perfilDe(ficha, c)), runs = T.reduce((n, p) => n + p.runs, 0), ult = ficha.historico.find(h => h.func);
    return `<div class="tresfichas">${Object.keys(CLASSES).map(c => { const p = perfilDe(ficha, c); return `<div class="fc"><div class="rosto"><img src="${heroi(c)}" alt=""></div><div><b>${CLASSES[c].name}</b>${carimbo(CLASSES_CONTRATO[nivelLiberado(ficha, c)])}</div>${tab([['Runs', num(p.runs)], ['Vitórias', num(p.vitorias)], ['Melhor rodada', p.rodada || '–'], ['Menos turnos', p.turnos || '–']])}</div>`; }).join('')}</div>
<p>${runs ? `${num(runs)} ${runs === 1 ? 'run terminada' : 'runs terminadas'}. Conquistas: ${Object.keys(ficha.feitas).length}. Descobertas: ${Object.keys(ficha.achados).filter(k => CARDS[k]).length}. Poderes alternativos: ${Object.keys(ficha.achados).filter(k => !CARDS[k]).length}.` : 'Sua ficha está em branco. Termine uma run e ela começa a contar.'}</p>${ult ? `<div class="parede">${ficha.historico.filter(h => h.func).slice(0, 5).map(h => `<div class="mes mini"><div class="retrato">${quadro(h.func.id)}</div><b>${CARDS[h.func.id]?.name}</b><span>${num(h.func.d)} de dano</span></div>`).join('')}</div>` : ''}`; },
  chefes: () => `<div class="chefes">${Object.keys(ENEMIES).map(id => { const c = ficha.chefes[id], v = c?.v || 0; return `<div class="${v ? '' : 'falta'}"><i>${quadro('heroi_' + id)}</i><b>${c ? ENEMIES[id].name : '???'}</b><span>${c ? `${num(v)} V · ${num(c.d)} D` : `Rodada ${ENEMIES[id].round}`}</span></div>`; }).join('')}</div>`,
  recordes: () => `<div class="duas"><div><h3>Recordes</h3>${tab(RECORDES.map(([k, t, f]) => [t, ficha.rec[k] ? f(ficha.rec[k]) : '–']))}</div><div><h3>Totais</h3>${tab(TOTAIS.map(([k, t]) => [t, num(ficha.soma[k])]))}</div></div>`,
  historico: () => (ficha.historico.length ? `<div class="hist">${ficha.historico.map(h => `<div class="${h.venceu ? 'sim' : ''}"><span>${quando(h.em)}${h.dia ? '<br>do dia' : ''}</span>${carimbo(CLASSES_CONTRATO[h.nivel])}<div><b>${CLASSES[h.cls].name}, ${h.baralho === 'novo' ? CLASSES[h.cls].novo.name : CLASSES[h.cls].deckName}</b>${h.venceu ? 'Dez serviços cumpridos' : `Caiu na rodada ${h.rodada} para: ${ENEMIES[h.chefe]?.name ?? '?'}`} em ${h.turnos} turnos.</div>${h.func && CARDS[h.func.id] ? `<i title="Funcionário do Mês">${quadro(h.func.id)}</i>` : '<i></i>'}</div>`).join('')}</div>` : '<p>Nenhuma run terminada ainda.</p>'),
  // Balcão Personalizado: os prêmios das conquistas, separados por tipo. Nenhum muda a força.
  balcao: () => `<p>Título e moldura vão na placa do herói, o verso pinta o seu baralho e a sineta muda de cor e de som. Nada disso muda a força.</p>${Object.keys(TIPOS).map(t => { const l = Object.keys(CONQUISTAS).filter(id => CONQUISTAS[id].premio?.tipo === t), meus = l.filter(temPremio), uso = emUso(t); return `<h3>${TIPOS[t]} <small>${meus.length} de ${l.length}</small></h3><div class="vitrine"><button class="premiado ${uso ? '' : 'sim'}" data-a="tirapremio" data-v="${t}" aria-pressed="${!uso}"><i class="am tit">–</i><span>Original</span></button>${meus.map(id => `<button class="premiado ${uso === CONQUISTAS[id].premio ? 'sim' : ''}" data-a="poepremio" data-v="${id}" aria-pressed="${uso === CONQUISTAS[id].premio}">${amostra(CONQUISTAS[id].premio)}<span>${CONQUISTAS[id].premio.nome}</span></button>`).join('')}</div>`; }).join('')}`,
};
export const telaFicha = () => ['Ficha da Guilda', '', `<div class="livro"><div>${Object.entries(ABAS).map(([k, n]) => botao('fichaaba', k, n, k === aba)).join('')}</div></div><div class="ficha">${CORPO[aba]()}</div>`];
export { NIVEL_MAX };
