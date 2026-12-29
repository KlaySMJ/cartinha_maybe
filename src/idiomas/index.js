// Idioma do jogo. O português fica junto dos dados e das telas; cada outro idioma é um arquivo desta pasta (en.js, es.js).
// O idioma vale enquanto a página estiver aberta. Trocar em Ajustes salva a escolha e recarrega: a luta é salva a cada jogada, então volta do mesmo ponto.
// Este módulo não depende da tela nem dos dados, para o motor também poder usar t(). Fora do navegador (testes e simulador), o idioma é o português.
import { en } from './en.js';
import { es } from './es.js';

const KEY = 'guild-for-hire.idioma';
export const TRADUCOES = { en, es };
// Cada idioma aparece com o nome que tem nele mesmo.
export const IDIOMAS = { pt: 'Português', en: 'English', es: 'Español' };
const LOCAIS = { pt: 'pt-BR', en: 'en-US', es: 'es' };

function escolhido() {
  if (!globalThis.document || !globalThis.localStorage) return 'pt';
  try { const s = localStorage.getItem(KEY); if (IDIOMAS[s]) return s; } catch { /* sem salvamento */ }
  for (const l of globalThis.navigator?.languages ?? []) { const k = l.slice(0, 2).toLowerCase(); if (IDIOMAS[k]) return k; }
  return 'pt';
}
export const idioma = escolhido();
export const local = LOCAIS[idioma];
export const guardaIdioma = k => { try { localStorage.setItem(KEY, k); } catch { /* sem salvamento */ } };

// {0}, {1}...: os valores. {0|carta|cartas}: a palavra no singular quando o valor é 1, e no plural no resto.
export const preenche = (s, args) => s.replace(/\{(\d)(?:\|([^|}]*)\|([^|}]*))?\}/g, (m, i, um, mais) => (um === undefined ? args[i] : +args[i] === 1 ? um : mais));
const T = TRADUCOES[idioma]?.textos ?? {};
// A chave é o próprio texto em português. Sem tradução, ele mesmo aparece.
export const t = (texto, ...args) => preenche(T[texto] ?? texto, args);
