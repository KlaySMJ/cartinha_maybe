// Junta o progresso deste aparelho com o da conta. Só contas: não lê o navegador nem a internet.
// base é o que os dois tinham em comum na última vez. Sem ela não dá para saber o que é novo em cada lado, e os totais contariam em dobro.
const ordena = x => (Array.isArray(x) ? x.map(ordena) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).filter(k => x[k] !== undefined).sort().map(k => [k, ordena(x[k])])) : x);
export const igual = (x, y) => JSON.stringify(ordena(x ?? null)) === JSON.stringify(ordena(y ?? null));
export const vazio = () => ({ ficha: null, baralhos: {}, passivas: {}, run: null, dia: null });

const chaves = (...l) => [...new Set(l.flatMap(x => Object.keys(x || {})))];
const cada = (f, b, l, r) => Object.fromEntries(chaves(l, r).map(k => [k, f(b?.[k], l?.[k], r?.[k])]).filter(([, v]) => v !== undefined));
const mapa = f => (b, l, r) => cada(f, b, l, r);
// Total: soma o que cada lado fez desde a base. Nunca fica abaixo do que um dos lados já mostra.
const total = (b = 0, l = 0, r = 0) => Math.max(l, r, l + r - b);
const maior = (b, l, r) => (l === undefined ? r : r === undefined ? l : Math.max(l, r));
const menor = (b, l, r) => (l && r ? Math.min(l, r) : l || r);
const lista = (b, l, r) => [...new Set([...(l || []), ...(r || [])])];
const primeiro = (b, l, r) => l ?? r;
const mudou = (b, l, r) => (igual(l, b) ? r : l); // escolha do jogador: vale a daqui, se mudou aqui
const PERFIL = { rodada: maior, turnos: menor };
const FICHA = {
  v: maior, feitas: mapa(menor), achados: mapa(menor), cartas: lista, venceu: mapa(lista), runs: mapa(total), rodada: maior, uso: mapa(mudou),
  soma: mapa(total), rec: mapa(maior), estilos: mapa(primeiro), nivel: mapa(maior), chefes: mapa(mapa(total)), dias: mapa(primeiro), migrada: primeiro,
  perfil: mapa((b, l, r) => Object.fromEntries(chaves(l, r).map(k => [k, (PERFIL[k] || total)(b?.[k], l?.[k], r?.[k])]))),
  historico: (b, l, r) => [...new Map([...(l || []), ...(r || [])].map(h => [h.em, h])).values()].sort((x, y) => y.em - x.em).slice(0, 30),
};
export function juntaFicha(b, l, r) {
  if (!l || !r) return l || r || null;
  const f = Object.fromEntries(chaves(l, r).map(k => [k, (FICHA[k] || mudou)(b?.[k], l[k], r[k])]));
  if (f.soma && Object.keys(f.dias || {}).length) f.soma.dias = Object.keys(f.dias).length; // o mesmo dia jogado nos dois aparelhos conta uma vez
  return f;
}

// Run em andamento, com a luta dela. Devolve 'aqui', 'conta' ou null, quando só o jogador pode dizer.
const acabou = x => ['derrota', 'vitoria'].includes(x.run.stage);
export function qualRun(b, l, r) {
  if (igual(l, r) || igual(r, b) || !r) return 'aqui';
  if (igual(l, b) || !l) return 'conta';
  if (l.run.dia !== r.run.dia) return (l.run.dia || '') > (r.run.dia || '') ? 'aqui' : 'conta';
  if (acabou(l) && acabou(r)) return 'aqui';
  // A mesma run terminada em um lado: vale o fim, para uma derrota não ser desfeita. Runs diferentes: vale a que ainda está em andamento.
  if (acabou(l) !== acabou(r)) return acabou(l) === (l.run.seed === r.run.seed) ? 'aqui' : 'conta';
  return null;
}

// escolha: o que o jogador respondeu, por lugar. jogando: há uma run aberta na tela, então a daqui não pode ser trocada agora.
// aqui e conta são o que cada lado deve guardar; base, o novo ponto em comum. Run pendente continua diferente nos dois até ser resolvida.
export function junta(base, local, remoto, { escolha = {}, jogando = false } = {}) {
  const b = base || vazio(), l = local || vazio(), r = remoto || vazio(), pendentes = [];
  const comum = { ficha: juntaFicha(b.ficha, l.ficha, r.ficha), baralhos: mapa((x, y, z) => !!(y || z))(b.baralhos, l.baralhos, r.baralhos), passivas: mapa(mudou)(b.passivas, l.passivas, r.passivas) };
  const aqui = { ...comum }, conta = { ...comum }, nova = { ...comum };
  for (const k of ['run', 'dia']) {
    let q = qualRun(b[k], l[k], r[k]); if (!q && escolha[k]) q = escolha[k];
    if (!q || (q === 'conta' && jogando)) { aqui[k] = l[k] ?? null; conta[k] = r[k] ?? null; nova[k] = b[k] ?? null; pendentes.push(k); }
    else aqui[k] = conta[k] = nova[k] = (q === 'aqui' ? l : r)[k] ?? null;
  }
  return { aqui, conta, base: nova, pendentes };
}
