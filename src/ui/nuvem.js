// Conta do jogador: login com e-mail e senha e progresso guardado no Firebase. É opcional; sem conta, nada aqui roda.
// O jogo continua salvando no navegador a cada jogada. A conta recebe uma cópia ao abrir o menu, no fim de cada luta e ao sair da aba.
import { local, t } from '../idiomas/index.js';
import { CLASSES } from '../data/classes/index.js';
import { ENEMIES } from '../data/enemies/index.js';
import { igual, junta, vazio } from './lib/junta.js';
import { PROJETO, SITES } from './lib/nuvem-config.js';
import { gravaConta, gravaTudo, leConta, leTudo, libera, liberado } from './lib/storage.js';
import { recarregaFicha } from './conquistas.js';

export const temNuvem = !!PROJETO && location.protocol.startsWith('http') && SITES.includes(location.hostname);
const aqui = document.currentScript?.src || location.href;
// conta: { uid, nome, dentro, aparelho, base, envios }. base: último progresso igual nos dois lados. envios: gravações sem confirmação.
let conta = leConta(), api = null, usuario, estado = '', pendentes = [], remotas = {}, fila = Promise.resolve(), jogo = { noMenu: () => false, mudou() {}, trocou() {} };
const diz = x => { estado = x; jogo.mudou(); };
const hora = () => new Date().toLocaleTimeString(local, { hour: '2-digit', minute: '2-digit' });

let vindo = null;
const carrega = () => vindo ??= new Promise((ok, erro) => {
  const s = document.createElement('script'); s.src = new URL('nuvem.js' + new URL(aqui).search, aqui); s.onload = ok; s.onerror = () => { vindo = null; s.remove(); erro(new Error('rede')); }; document.head.append(s);
}).then(() => { api = window.NUVEM(PROJETO, local); return new Promise(ok => api.vigia(u => { recebe(u); ok(); })); });

// Quem entrou agora. Outra conta no mesmo aparelho: o progresso da anterior é guardado à parte e volta quando ela entrar de novo.
function recebe(u) {
  usuario = u;
  if (!u) { if (conta?.dentro) { conta.dentro = false; gravaConta(conta); } return diz(''); }
  if (conta?.uid !== u.uid) {
    if (conta) { gravaConta({ conta, dados: leTudo() }, conta.uid); const volta = leConta(u.uid); gravaTudo(volta?.dados || vazio()); recarregaFicha(); conta = volta?.conta || null; jogo.trocou(); }
    conta ??= { uid: u.uid, aparelho: crypto.randomUUID(), base: null, envios: [] };
  }
  Object.assign(conta, { nome: u.nome, dentro: true }); gravaConta(conta); gravaConta(null, u.uid); jogo.mudou();
}

// Uma sincronização por vez, também entre abas abertas do jogo.
export function sincroniza(escolha) {
  if (!temNuvem || !conta?.dentro) return Promise.resolve();
  const vez = () => faz(escolha).catch(e => { console.warn('conta:', e); diz(navigator.onLine && e?.message !== 'rede' ? t('Não deu para salvar na conta agora. O progresso está neste aparelho e o jogo tenta de novo.') : t('Sem internet. O progresso está neste aparelho e vai para a conta quando a conexão voltar.')); });
  return fila = fila.then(() => (navigator.locks ? navigator.locks.request('guild-for-hire.conta', vez) : vez()));
}
async function faz(escolha) {
  await carrega(); if (!usuario) return;
  conta = leConta() || conta; if (conta.uid !== usuario.uid) return; // outra aba trocou de conta
  for (const k in CLASSES) if (liberado(k)) libera(k); // vitória que só estava na run salva
  const antes = leTudo(), jogando = !jogo.noMenu(); let J;
  if (jogando && !conta.envios.length && !pendentes.length && igual(antes, { ...conta.base, vistos: undefined })) return;
  diz(t('Salvando na conta…'));
  await api.troca(r => {
    // O envio anterior chegou, mas a confirmação se perdeu: o ponto em comum é o que ele levou.
    const veio = conta.envios.find(e => e.id === r?.vistos?.[conta.aparelho]); if (veio) conta.base = veio.base;
    J = junta(conta.base, antes, r, { escolha, jogando });
    if (r && igual(J.conta, { ...r, vistos: undefined })) { conta.envios = []; return null; }
    const id = crypto.randomUUID(); conta.envios = [...conta.envios.slice(-1), { id, base: J.base }];
    gravaConta(conta); // antes de enviar: se a página fechar no meio, a próxima vez sabe o que foi
    return { ...J.conta, vistos: { ...r?.vistos, [conta.aparelho]: id } };
  });
  // O jogador pode ter jogado enquanto a resposta vinha: junta de novo com o que está salvo agora.
  const agora = leTudo(), K = junta(antes, agora, J.aqui, { jogando: !jogo.noMenu() }), base = { ...J.base };
  for (const k of K.pendentes) base[k] = conta.base?.[k] ?? null;
  // A base vai antes do progresso: se a página fechar entre os dois, nenhum total conta em dobro.
  conta.base = base; conta.envios = []; gravaConta(conta);
  if (!igual(K.aqui, agora)) { gravaTudo(K.aqui); recarregaFicha(); }
  remotas = J.conta;
  pendentes = [...new Set([...J.pendentes, ...K.pendentes])];
  diz(t('Progresso salvo na conta às {0}.', hora()));
  if (jogo.noMenu()) { if (!igual(K.aqui.run, agora.run) || !igual(K.aqui.dia, agora.dia) || !igual(K.aqui.ficha, agora.ficha)) jogo.trocou(); if (pendentes.length) jogo.pergunta(); }
}

// ---------- tela ----------
const botao = (a, nome, sec = true) => `<button class="btn ${sec ? 'sec' : ''}" data-a="${a}">${nome}</button>`;
let erro = '', apagando = false;
export const botaoConta = teste => (temNuvem ? `<button class="conta${conta?.dentro ? ' dentro' : ''}" data-a="conta" aria-label="${t('Conta')}" title="${conta?.dentro ? t('Conta') : t('Entrar para salvar o progresso')}" style="right:${teste ? 440 : 106}px"><svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="30" class="o" fill="#2f2a55"/><circle cx="35" cy="27" r="9" fill="#f3f0e6"/><path d="M18 52c1-19 33-19 34 0z" fill="#f3f0e6"/><circle class="luz" cx="55" cy="54" r="9" fill="#4fb286" stroke="#1a1020" stroke-width="4"/></svg></button>` : '');
const seguro = x => x.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
export function telaConta() {
  const aviso = `<p class="erro" role="alert">${erro}</p>`, senha = nova => `<label>${t('Senha')}<input name="senha" type="password" autocomplete="${nova ? 'new-password' : 'current-password'}"></label>`;
  if (!conta?.dentro) return [t('Conta'), t('Entre para continuar do mesmo ponto em outro aparelho. Sem conta, o jogo continua salvando só neste.'), `<form class="janela-conta" novalidate><label>${t('E-mail')}<input name="email" type="email" autocomplete="username" autocapitalize="none"></label>${senha()}${aviso}<div><button class="btn" data-a="entra" ${api ? '' : 'disabled'}>${t('Entrar')}</button><button type="button" class="btn sec" data-a="criaconta" ${api ? '' : 'disabled'}>${t('Criar conta')}</button><button type="button" class="btn sec" data-a="esqueci" ${api ? '' : 'disabled'}>${t('Esqueci a senha')}</button></div></form>`];
  if (apagando) return [t('Apagar a conta?'), t('O progresso guardado na conta some de vez. O deste aparelho continua aqui. Digite a senha para confirmar.'), `<form class="janela-conta" novalidate>${senha()}${aviso}<div><button class="btn" data-a="apagasim">${t('Apagar a conta')}</button><button type="button" class="btn sec" data-a="conta">${t('Voltar')}</button></div></form>`];
  return [seguro(conta.nome), estado || t('Conferindo a conta…'), `<div class="janela-conta">${aviso}<div>${botao('contasalva', t('Salvar agora'))}${botao('contasai', t('Sair da conta'))}${botao('apaga', t('Apagar a conta'))}</div></div>`];
}
const resumo = x => { const r = x.run, n = r.stats.filter(s => s.won).length; return `<b>${CLASSES[r.cls].name}</b><span>${t('Rodada {0}, contra {1}', r.round, ENEMIES[r.enemies[r.round - 1]]?.name || t('um chefe a escolher'))}</span><span>${t('{0} {0|vitória|vitórias}, {1} cartas', n, r.deck.length)}</span>`; };
export function telaPergunta() {
  const k = pendentes[0], l = leTudo()[k], r = remotas[k];
  return [k === 'dia' ? t('Qual Serviço do Dia continuar?') : t('Qual run continuar?'), t('Há uma run neste aparelho e outra na conta. A que você não escolher some. Conquistas e desbloqueios não mudam.'), `<div class="duas-runs">${[['aqui', t('Neste aparelho'), l], ['conta', t('Na conta'), r]].map(([v, lugar, x]) => `<div><small>${lugar}</small>${resumo(x)}<button class="btn" data-a="ficarun" data-v="${v}">${t('Continuar esta')}</button></div>`).join('')}</div>`, t('Decidir depois')];
}

const FALHAS = {
  'auth/invalid-credential': t('E-mail ou senha errados.'), 'auth/wrong-password': t('Senha errada.'), 'auth/user-not-found': t('E-mail ou senha errados.'), 'auth/invalid-email': t('Confira o e-mail.'), 'auth/missing-email': t('Digite o e-mail.'), 'auth/missing-password': t('Digite a senha.'),
  'auth/email-already-in-use': t('Já existe uma conta com esse e-mail. Use Entrar.'), 'auth/weak-password': t('A senha precisa ter pelo menos 6 caracteres.'), 'auth/too-many-requests': t('Muitas tentativas. Espere alguns minutos.'), 'auth/network-request-failed': t('Sem internet. Tente de novo quando a conexão voltar.'),
};
const mostraErro = x => { erro = x; jogo.mudou(); }, falhou = e => { console.warn('conta:', e?.code || e); mostraErro(FALHAS[e?.code] ?? t('Não deu certo. Tente de novo.')); };
const campo = n => document.querySelector(`.janela-conta [name=${n}]`)?.value || '';
let ocupado = false; // dois toques seguidos não mandam dois pedidos
const pede = async f => { if (ocupado || !api) return; ocupado = true; erro = ''; try { await f(); } catch (e) { falhou(e); } finally { ocupado = false; } };
export const ACOES = {
  entra: () => pede(async () => { await api.entra(campo('email').trim(), campo('senha')); await sincroniza(); }),
  criaconta: () => pede(async () => { await api.cria(campo('email').trim(), campo('senha')); await sincroniza(); }),
  esqueci: () => pede(async () => { await api.esqueci(campo('email').trim()).catch(e => { if (e?.code !== 'auth/user-not-found') throw e; }); mostraErro(t('Se houver uma conta com esse e-mail, chega uma mensagem para criar outra senha. Olhe também o spam.')); }),
  contasalva: () => sincroniza(),
  contasai: () => pede(async () => { await sincroniza(); await api.sai(); }),
  apaga() { apagando = true; erro = ''; jogo.mudou(); },
  apagasim: () => pede(async () => { const senha = campo('senha'); await fila; await api.apaga(senha); conta = null; gravaConta(null); apagando = false; jogo.mudou(); }),
  ficarun(v) { const k = pendentes[0]; jogo.fecha(); return sincroniza({ [k]: v }); },
};
export function preparaConta() { apagando = false; erro = ''; if (!api) carrega().then(jogo.mudou, () => { mostraErro(FALHAS['auth/network-request-failed']); }); }
export function ligaNuvem(j) {
  jogo = j; if (!temNuvem) return;
  addEventListener('submit', e => e.preventDefault()); // Enter aciona o primeiro botão, que já trata o pedido
  addEventListener('visibilitychange', () => sincroniza()); addEventListener('online', () => sincroniza());
}
