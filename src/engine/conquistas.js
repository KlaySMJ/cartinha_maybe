// Conta o que acontece na luta e confere as conquistas. Só observa os eventos: nenhuma regra depende daqui.
import { CARDS } from '../data/cards/index.js';
import { CLASSES } from '../data/classes/index.js';
import { DESCOBERTAS } from '../data/cards/descobertas.js';
import { CONQUISTAS } from '../data/conquistas.js';
import { getWeaponAtk } from './battle/index.js';

// O que fica salvo entre runs. cartas: ids já jogados. venceu: classes que venceram cada chefe. runs: vitórias por classe. uso: prêmio escolhido de cada tipo.
// soma: totais entre runs; rec: recordes. As chaves estão em estatistica(), mais abaixo, e são as mesmas das condições (cond) de descobertas e poderes.
// achados: descobertas e poderes alternativos já liberados. O resto da Ficha da Guilda (perfil, histórico) está em engine/ficha.js.
export const fichaNova = () => ({ v: 1, feitas: {}, cartas: [], venceu: {}, runs: {}, rodada: 0, uso: {}, soma: {}, rec: {}, achados: {}, estilos: {}, nivel: {}, perfil: {}, chefes: {}, historico: [], dias: {} });
// Ficha salva por cima da nova: o que falta ou veio com o formato errado fica com o valor inicial, e o resto do progresso é mantido.
const forma = x => (Array.isArray(x) ? 'lista' : x === null ? 'nada' : typeof x);
export function juntaFicha(salva) { const f = fichaNova(); for (const k in salva || {}) if (!(k in f) || forma(salva[k]) === forma(f[k])) f[k] = salva[k]; return f; }
export const contaNova = () => ({ meuTurno: false, agiu: false, dano: 0, maxDano: 0, dele: 0, maxDele: 0, minhas: 0, maxMinhas: 0, cartas: 0, maxCartas: 0, parado: 0, maxParado: 0, criaturas: 0, fenix: 0, capturadas: 0, toques: 0, maxGolpe: 0, perdeu: false, sufoco: false, mesaCheia: false, barril: false, ratazana: false, bis: false, telaAzul: false, poder: false, origem: null, alvo: null, golpe: null, fonte: null, acao: 0, magias: 0, cura: 0, invocou: 0, efeitos: 0, protecao: 0, ativou: {}, folha: {} });

// Um evento do motor por vez, na ordem. ev.snap é a luta naquele instante.
export function olha(l, ev, ficha) {
  const { player: p, enemy: e } = ev.snap.sides, meu = ev.side === 'player';
  if (p.hp > 0 && p.hp <= 5 && e.hp >= 15) l.sufoco = true;
  if (e.board.length === 3) l.mesaCheia = true;
  if (e.encore) l.bis = true;
  if ((e.fallen.rato || 0) >= 6) l.ratazana = true;
  l.capturadas = Math.max(l.capturadas, p.board.filter(c => c.cap).length);
  estatistica(l, ev, ficha);
  switch (ev.t) {
    case 'turn':
      if (l.meuTurno && !meu) { l.parado = l.agiu ? 0 : l.parado + 1; l.maxParado = Math.max(l.maxParado, l.parado); }
      l.meuTurno = meu; l.agiu = false; l.dano = l.dele = l.minhas = l.cartas = 0; l.origem = null; break;
    case 'play':
      l.origem = null; if (!meu) break;
      l.agiu = true; l.maxCartas = Math.max(l.maxCartas, ++l.cartas);
      if (CARDS[ev.id].type === 'criatura') l.criaturas++;
      if (ev.id === 'fenix') l.fenix++;
      if (ev.id === 'telaazul' && e.board.some(c => c.uid === ev.targets?.[0] && c.id === 'dragao_frase')) l.telaAzul = true;
      if (ficha && !CARDS[ev.id].token && !ficha.cartas.includes(ev.id)) ficha.cartas.push(ev.id);
      break;
    case 'attack':
      l.alvo = ev.target; l.origem = ev.uid === 'hero:player' ? 'arma' : p.board.find(c => c.uid === ev.uid)?.id ?? null;
      if (l.origem) l.agiu = true; break;
    case 'shuffle': if (ev.reset && meu) l.recomecou = (l.recomecou || 0) + 1; break;
    case 'power': l.agiu = l.poder = true; l.origem = null; break;
    case 'damage':
      for (const h of ev.hits) {
        if (h.target === 'hero:player') l.perdeu = true;
        if (h.target === 'hero:enemy') { l.golpe = l.origem; if (l.meuTurno) l.maxDano = Math.max(l.maxDano, l.dano += h.n); }
        if (l.origem === 'arma' && h.target === l.alvo) l.maxGolpe = Math.max(l.maxGolpe, h.n);
      } break;
    case 'death':
      l.origem = null;
      if (e.board.some(c => ev.uids.includes(c.uid) && c.id === 'barril')) l.barril = true;
      if (!l.meuTurno) break;
      l.maxDele = Math.max(l.maxDele, l.dele += e.board.filter(c => ev.uids.includes(c.uid)).length);
      { const n = p.board.filter(c => ev.uids.includes(c.uid)).length; if (n) l.agiu = true; l.maxMinhas = Math.max(l.maxMinhas, l.minhas += n); } break;
    case 'found': case 'alarm': l.barril = true; break;
    case 'copy': case 'cast': case 'arrow': case 'venom': case 'paw': l.origem = null; break;
  }
}

// Números para as conquistas de estatística, as descobertas, os poderes e o Funcionário do Mês. Roda antes do resto de olha(): l ainda está como no evento anterior.
const vale = (id, kw) => CARDS[id].kw?.includes(kw);
function estatistica(l, ev, ficha) {
  const { player: p, enemy: e } = ev.snap.sides, cls = ev.snap.cls, meu = ev.side === 'player', dele = u => e.board.some(c => c.uid === u);
  const soma = (k, n = 1) => { if (ficha && n > 0) ficha.soma[k] = (ficha.soma[k] || 0) + n; }, rec = (k, n) => { if (ficha && n > (ficha.rec[k] || 0)) ficha.rec[k] = n; };
  const folha = (id, k, n = 1) => { if (id) (l.folha[id] ??= { d: 0, m: 0, j: 0 })[k] += n; };
  // passivas: o motor soma em side.ativou; aqui entra só o que mudou
  let total = 0; for (const id in p.ativou) { const n = p.ativou[id] - (l.ativou[id] || 0); total += p.ativou[id]; if (n > 0) { soma('passiva.' + id, n); l.ativou[id] = p.ativou[id]; } rec('ativacao', p.ativou[id]); }
  rec('ativacoes.' + cls, total);
  switch (ev.t) {
    case 'turn':
      if (l.meuTurno && !meu && p.board.length === 3) soma('cheia.' + cls);
      l.acao = l.magias = l.cura = l.invocou = 0; l.fonte = null; break;
    case 'play': {
      l.fonte = meu ? ev.id : null; l.acao = 0; if (!meu) break;
      const d = CARDS[ev.id]; folha(ev.id, 'j'); soma('tributos', d.tribute || 0);
      if (d.type === 'criatura' || d.type === 'arma') break;
      rec('magiasTurno', ++l.magias); if (ev.id === 'script') soma('scripts');
      if (d.type === 'equipamento') soma(d.target[0] === 'aliada' ? 'equips' : 'maldicoes'); break;
    }
    case 'attack': l.acao = 0; l.fonte = ev.uid === 'hero:player' ? p.weapon?.id : p.board.find(c => c.uid === ev.uid)?.id ?? null; if (ev.uid === 'hero:player') rec('arma', getWeaponAtk(ev.snap, 'player')); break;
    case 'power': l.acao = 0; l.fonte = null; break;
    case 'cast': l.fonte = meu ? ev.id : null; if (meu) soma('casts'); break;
    case 'arrow': if (meu && ev.kunai) soma('arremessos'); break;
    case 'venom': case 'paw': l.fonte = null; break;
    case 'summon': if (p.board.some(c => c.uid === ev.uid)) { soma('criaturas'); soma('criaturas.' + cls); if (l.meuTurno) rec('invocou', ++l.invocou); } break;
    case 'damage':
      if (!l.meuTurno) break;
      for (const h of ev.hits) {
        const chefe = h.target === 'hero:enemy'; if (!chefe && !dele(h.target)) continue;
        folha(l.fonte, 'd', h.n); if (chefe) soma('dano', h.n);
        const golpe = l.origem && h.target === l.alvo;
        if (golpe && l.origem !== 'arma') { rec('golpe', h.n); rec('golpe.' + cls, h.n); if (chefe && (vale(l.origem, 'Investida') || vale(l.origem, 'Ímpeto'))) soma('ligeiro', h.n); }
        if (!golpe) rec('efeitos', l.efeitos += h.n);
      } break;
    case 'death': {
      const meus = p.board.filter(c => ev.uids.includes(c.uid)), seus = e.board.filter(c => ev.uids.includes(c.uid)).length;
      for (const c of meus) folha(c.id, 'm'); soma('aoMorrer', meus.filter(c => !c.mute && (CARDS[c.id].onDeath || c.equips.some(q => CARDS[q.id].onDeath))).length); soma('derrotou', seus); l.fonte = null;
      if (l.meuTurno) rec('acao', l.acao += seus); break;
    }
    case 'heal': if (ev.target === 'hero:player') rec('cura', l.cura += ev.n); break;
    case 'capture': if (meu) soma('capturas'); break;
    case 'discard': if (meu) soma('descartes.' + cls); break;
    case 'revive': if (meu) soma('doDescarte.' + cls); break;
    case 'poison': if (ev.target === 'hero:enemy') soma('veneno', ev.n); else if (dele(ev.target)) { soma('veneno', ev.n); rec('venenoUm', e.board.find(c => c.uid === ev.target).poison); } break;
    case 'weapon': if (meu && ev.melhorou) soma('melhorias'); if (meu && ev.equipou === 'kunai') soma('kunais'); break;
    case 'smoke': if (meu && ev.anulou) { soma('fumaca'); rec('protecao', ++l.protecao); } break;
    case 'immune': if (meu) rec('protecao', ++l.protecao); break;
    case 'block': if (ev.target === 'hero:player' || p.board.some(c => c.uid === ev.target)) rec('protecao', ++l.protecao); break;
  }
}

// Condições de descobertas e poderes (cond). Devolve quanto já foi feito, até a meta.
export const progresso = (ficha, cond) => Math.min(cond.meta, ficha[cond.de]?.[cond.chave] || 0);
export const ALVOS = { ...Object.fromEntries(DESCOBERTAS.map(id => [id, CARDS[id].cond])), ...Object.fromEntries(Object.values(CLASSES).flatMap(C => Object.entries(C.poderes).map(([id, pw]) => ['poder:' + id, pw.cond]))) };
// O que acabou de ser liberado: ids de cartas e 'poder:id'.
export function achou(ficha) {
  const novos = Object.keys(ALVOS).filter(k => !ficha.achados[k] && progresso(ficha, ALVOS[k]) >= ALVOS[k].meta);
  for (const k of novos) ficha.achados[k] = Date.now();
  return novos;
}

// Guarda na ficha a luta vencida e, se foi a última, a run. Conta todas as lutas da run, para pegar as anteriores a uma atualização.
export function registra(ficha, run) {
  ficha.soma.lutas = (ficha.soma.lutas || 0) + 1;
  const tipos = {}; for (const id of run.deck) { const a = CARDS[id].arch; if (a && a !== 'neutra' && !CARDS[id].inicial) tipos[a] = (tipos[a] || 0) + 1; }
  for (const a in tipos) if (tipos[a] >= 8) ficha.estilos[a] = true; // Carteira Assinada. As iniciais do segundo baralho não contam: o do Shinobi já começa com 9 de Veneno
  for (const s of run.stats) if (s.won && !s.demo) { const v = ficha.venceu[s.enemyId] ??= []; if (!v.includes(run.cls)) v.push(run.cls); }
  if (run.stage === 'vitoria') ficha.runs[run.cls] = (ficha.runs[run.cls] || 0) + 1;
}

// Confere o que ainda falta e devolve os ids novos. venceu e run dizem em que momento estamos.
export function confere(ficha, { l = contaNova(), run, b = null, venceu = false, fimDaRun = false }) {
  ficha.rodada = Math.max(ficha.rodada, run.round);
  const x = { f: ficha, l, run, chefe: b?.enemyId, vida: b?.sides.player.hp, golpe: b?.endReason === 'vida' ? l.golpe : null };
  const agora = { luta: true, ficha: true, venceu, run: fimDaRun };
  const novas = Object.keys(CONQUISTAS).filter(id => { const c = CONQUISTAS[id]; return !ficha.feitas[id] && agora[c.quando] && (c.meta ? c.valor(ficha) >= c.meta : c.ok(x)); });
  for (const id of novas) ficha.feitas[id] = Date.now();
  return novas;
}
