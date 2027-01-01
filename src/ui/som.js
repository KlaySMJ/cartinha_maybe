// Toca os sons de src/ui/sons. O nome do arquivo, sem .mp3, é o nome do som. Som sem arquivo é ignorado.
import { efeitos, trilhas, vozes } from 'sons:arquivos';
const VOL = { musica_contrario: .17, musica_blabla: .17, musica_lince: .17, musica_cobra: .17, musica_paladino: .17, musica_feiticeira: .17, musica_arqueira: .17, musica_medusa: .17, musica_flautista: .17, musica_semcabeca: .17, musica_mimico: .17, musica_disco: .17, musica_vampiro: .17, musica_bruxa: .17, musica_troll: .17, musica_alfa: .17, musica_goblins: .17, musica_esqueletos: .17, musica_cogumelo: .17, musica_escolhas: .17, musica_ratos: .17, musica_lobo: .17, musica_slime: .17, musica_rodolf: .17, musica_javali: .19, carimbo: .7, caneta: .35, papel: .4, pasta: .45, teclas: .5, baque: .75, gaveta: .55, sineta: .6, senha: .4, altofalante: .5, faca: .5, spray: .5, cafe: .5, grampo: .5, maquina: .5, lampada: .5, escritorio: .1, musica: .2, musica_luta: .18, musica_silverpawn: .13, musica_loja: .18, musica_final: .15, pata: .8, bis: .3, inv_fa: .25, vitoria: .35, poder_cacador: .7, poder_shinobi: .7, poder_hacker: .6, derrota: .7, dano_forte: .8, dano_heroi: .75, reducao: .5, bloqueio: .55, golpe_arma: .6, flecha: .45, magia_cacador: .5, magia_shinobi: .5, magia_hacker: .5, magia_inimigo: .55, chefe_medusa: .6, petrificar: .6, chefe_flautista: .6, chefe_semcabeca: .7, chefe_paladino: .6, chefe_feiticeira: .55, compra: .55, chefe_lince: .6, chefe_cobra: .6, alarme: .45, mina: .7, bote: .65 };
// As músicas substituem o ruído de escritório assim que src/ui/sons/musica.mp3 existir. Cada uma vem de dist/musica*.js,
// quando a tela pede, depois do primeiro toque e só com o som ligado, para o jogo abrir leve.
const FUNDO = trilhas.includes('musica') ? 'musica' : 'escritorio';
// Duração do laço de cada música, em segundos. O arquivo passa meio segundo do fim do laço, para a emenda cair fora do silêncio que o .mp3 põe nas pontas.
const LACO = { musica_contrario: 69.565217, musica_blabla: 68.571429, musica_lince: 66.976744, musica_cobra: 72.727273, musica_paladino: 68.571429, musica_feiticeira: 64, musica_arqueira: 76.190476, musica_mimico: 75.789474, musica_medusa: 80, musica_flautista: 66.206897, musica_semcabeca: 76.8, musica_disco: 69.818182, musica_vampiro: 72, musica_bruxa: 76.8, musica_troll: 80, musica_alfa: 75, musica_goblins: 76.190476, musica_esqueletos: 68.571429, musica_cogumelo: 91.428571, musica_escolhas: 83.478261, musica_ratos: 71.111111, musica_lobo: 82.285714, musica_slime: 73.846154, musica_rodolf: 100, musica_javali: 91.428571, musica: 104.3478, musica_luta: 106.6667, musica_silverpawn: 101.6471, musica_loja: 102.8571, musica_final: 101.8182 }, COMECO = .2;
const KEY = 'guild-for-hire.som', buf = {}, ult = {}, ajuste = {};
let cx = null, geral = null, mudo = false;
// Dois volumes, escolhidos em Ajustes. O ouvido percebe volume em curva: por isso o quadrado.
const canal = { musica: null, efeitos: null }, nivel = { musica: 1, efeitos: 1 };
export function volumes(musica, efeitos) { Object.assign(nivel, { musica, efeitos }); for (const k in canal) if (canal[k]) canal[k].gain.setTargetAtTime(nivel[k] ** 2, cx.currentTime, .03); }
try { mudo = localStorage.getItem(KEY) === 'mudo'; } catch { /* sem salvamento */ }
export const temSom = trilhas.length > 0 || efeitos.length > 0;
export const estaMudo = () => mudo;
const bytes = u => { const t = atob(u.slice(u.indexOf(',') + 1)), n = t.length, x = new Uint8Array(n); for (let i = 0; i < n; i++) x[i] = t.charCodeAt(i); return x.buffer; };
const abre = u => cx.decodeAudioData(bytes(u));
// Música de fundo. `pedida` é a que a tela atual quer; `tocando` é a que está no ar. A do menu guarda o ponto em que parou.
let pedida = FUNDO, tocando = null, vez = 0; const ponto = {}, faixas = {};
const carrega = k => (faixas[k] ??= new Promise((ok, no) => {
  if (!trilhas.length) return Promise.resolve(buf[k]).then(ok, no);
  const s = document.createElement('script'); s.src = `dist/${k}.js`;
  s.onload = () => { const u = window.TRILHA; delete window.TRILHA; s.remove(); abre(u).then(ok, no); };
  s.onerror = () => { s.remove(); no(new Error(k)); }; document.head.append(s);
}).then(async b => { if (b) ajuste[k] ??= await mede(b); return b; }));
async function ligaFundo(espera = 0) {
  if (mudo || !cx || tocando?.k === pedida) return; const k = pedida, v = ++vez, t = cx.currentTime;
  if (tocando) { const { s, g, k: a, t0 } = tocando, L = LACO[a]; tocando = null; ponto[a] = L ? COMECO + (((t - t0 - COMECO) % L) + L) % L : 0; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .2); s.stop(t + 1.5); }
  // Música decodificada pesa uns 40 MB: fora a do menu, só a da vez fica na memória.
  for (const a in faixas) if (a !== k && a !== FUNDO) delete faixas[a];
  let b = null; try { b = await carrega(k); } catch { delete faixas[k]; }
  // Enquanto carregava, a tela pode ter mudado ou o som ter sido desligado.
  if (v !== vez) return; if (!b || mudo) return;
  const ini = Math.max(cx.currentTime, t + espera), de = k === FUNDO ? ponto[k] ?? 0 : 0, { s, g } = solta(k, b, 1, true, 1, ini, de), alvo = g.gain.value;
  if (de || espera) { g.gain.setValueAtTime(0, ini); g.gain.linearRampToValueAtTime(alvo, ini + 1.2); } tocando = { k, s, g, t0: ini - de };
}
// Troca a música de fundo. `espera` segura a entrada da nova, para um som de vitória aparecer sozinho.
export function musica(k, espera = 0) { pedida = trilhas.includes(k) ? k : FUNDO; ligaFundo(espera); }
// Cala a música sem trocar de faixa, ou devolve o volume dela. Usado na falsa vitória do Rodolf.
export function calaMusica(sim) { if (tocando) { const { k, g } = tocando, t = cx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(sim ? 0 : (VOL[k] ?? .5) * ajuste[k].ganho, t, .15); } }
// Carrega uma música antes da hora, para ela entrar sem espera.
export function preparaMusica(k) { if (trilhas.includes(k) && cx && !mudo) carrega(k).catch(() => { delete faixas[k]; }); }
// Interrompe um som no meio.
const ultimoSom = {};
export function interrompe(k) { const x = ultimoSom[k]; if (!x) return; const t = cx.currentTime; x.g.gain.setTargetAtTime(0, t, .02); x.s.stop(t + .15); delete ultimoSom[k]; }
// Vozes das criaturas: cada uma vem de dist/vozes na primeira vez que é pedida e depois fica na memória.
const voz = {}, espera = 350; let fila = [], buscando = 0;
const carregaVoz = k => (voz[k] ??= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = `dist/vozes/${k}.js`;
  s.onload = () => { const u = window.VOZ?.[k]; s.remove(); if (!u) return no(new Error(k)); delete window.VOZ[k]; abre(u).then(ok, no); };
  s.onerror = () => { s.remove(); no(new Error(k)); }; document.head.append(s);
}).then(async b => { ajuste[k] = await mede(b); return b; }).catch(() => { delete voz[k]; return null; }));
// Busca antes, em segundo plano e duas por vez, as vozes que a luta pode usar. Sem som ligado, a fila espera.
export function preparaVozes(ks) { fila = [...new Set(ks)].filter(k => vozes.includes(k) && !voz[k]); buscaVozes(); }
function buscaVozes() { if (!cx || mudo) return; while (buscando < 2 && fila.length) { buscando++; carregaVoz(fila.shift()).then(() => { buscando--; buscaVozes(); }); } }
// Os efeitos vêm todos de dist/efeitos.js, no primeiro toque com o som ligado. Quem abre o jogo no mudo só os carrega se ligar o som.
let pacote = null;
function carregaEfeitos() {
  if (pacote || !cx || mudo || !efeitos.length) return;
  pacote = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'dist/efeitos.js'; s.onload = () => { const E = window.EFEITOS; delete window.EFEITOS; s.remove(); E ? ok(E) : no(new Error('efeitos')); }; s.onerror = () => { s.remove(); no(new Error('efeitos')); }; document.head.append(s); });
  // Se o arquivo falhar, a próxima troca de som tenta de novo.
  pacote.catch(() => { pacote = null; });
  for (const k of efeitos) buf[k] = pacote.then(E => abre(E[k])).then(async b => { ajuste[k] = await mede(b); return (buf[k] = b); }).catch(() => (buf[k] = null));
}
// O navegador só libera áudio depois de um clique ou tecla. No toque, isso só vale quando o dedo sai da tela,
// e o celular pode pausar o áudio sozinho: por isso cada toque confere se ele está rodando.
function liga() {
  if (!temSom) return;
  if (cx) { if (cx.state !== 'running') cx.resume().catch(() => {}); return; }
  cx = new (window.AudioContext || window.webkitAudioContext)(); if (cx.state !== 'running') cx.resume().catch(() => {}); geral = cx.createGain(); geral.gain.value = mudo ? 0 : 1; geral.connect(cx.destination); for (const k in canal) { canal[k] = cx.createGain(); canal[k].gain.value = nivel[k] ** 2; canal[k].connect(geral); }
  carregaEfeitos(); ligaFundo(); buscaVozes();
}
for (const t of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, liga, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (cx) document.hidden ? cx.suspend() : cx.resume(); });
// Os arquivos vêm com silêncio no começo e volumes diferentes. Mede onde o som começa e quanto falta para igualar.
// A trilha tem milhões de amostras: a conta para um instante a cada pedaço, para a tela não travar.
async function mede(b) {
  const x = b.getChannelData(0), w = Math.round(b.sampleRate * .05); let pico = 0, forte = 0, soma = 0;
  for (let i = 0; i < x.length; i++) { if (i && i % 200000 === 0) await new Promise(r => setTimeout(r)); pico = Math.max(pico, Math.abs(x[i])); soma += x[i] * x[i] - (i >= w ? x[i - w] * x[i - w] : 0); forte = Math.max(forte, soma); }
  let i = 0; while (i < x.length && Math.abs(x[i]) < pico * .06) i++;
  return { inicio: Math.max(0, i / b.sampleRate - .01), ganho: pico ? Math.min(.95 / pico, .25 / Math.sqrt(forte / w), 30) : 1 };
}
function solta(k, b, ritmo, laco, forca = 1, quando = 0, de = 0) {
  const s = cx.createBufferSource(), g = cx.createGain(), L = LACO[k]; s.buffer = b; s.loop = !!laco; if (laco && b.duration > L + COMECO && b.duration < L + 1) { s.loopStart = COMECO; s.loopEnd = COMECO + L; } s.playbackRate.value = ritmo; g.gain.value = (VOL[k] ?? .5) * ajuste[k].ganho * forca; s.connect(g).connect(canal[laco ? 'musica' : 'efeitos']); s.start(quando, laco ? de : ajuste[k].inicio); return { s, g };
}
export const existe = k => efeitos.includes(k) || vozes.includes(k);
export const temMusica = k => trilhas.includes(k);
export function som(k, tom = 1, forca = 1) {
  const fala = vozes.includes(k); if (!cx || mudo || !(fala || buf[k])) return; const t = cx.currentTime; if (t - (ult[k] ?? -1) < .06) return; ult[k] = t;
  // Voz que falha ou demora mais que `espera` dá lugar ao carimbo, para o som não chegar atrasado.
  if (fala) { Promise.race([carregaVoz(k), new Promise(r => setTimeout(r, espera, null))]).then(b => { b ? solta(k, b, tom * (.95 + Math.random() * .1), false, forca) : som('carimbo'); }); return; }
  // Varia um pouco o tom para a repetição não cansar.
  Promise.resolve(buf[k]).then(b => { if (b) ultimoSom[k] = solta(k, b, tom * (.95 + Math.random() * .1), false, forca); });
}
export function alternaSom() {
  mudo = !mudo; if (geral) geral.gain.setTargetAtTime(mudo ? 0 : 1, cx.currentTime, .03); carregaEfeitos(); ligaFundo(); buscaVozes();
  try { localStorage.setItem(KEY, mudo ? 'mudo' : 'ligado'); } catch { /* sem salvamento */ } return mudo;
}
