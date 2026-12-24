// Ícones pequenos de traço único.
import { INK } from './shared.js';
const s = (body, fill = 'none') => `<svg class="ico" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body}</svg>`;
const ICONS = {
  atropelar: s('<path d="M3 12h11M9 5l8 7-8 7M21 4v16"/>'),
  esquivo: s('<path d="M3 8h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 18h6"/>'),
  investida: s('<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>', '#ffd34d'),
  morrer: s('<path d="M4 11a8 8 0 0 1 16 0c0 3-1 4-3 5v4H7v-4c-2-1-3-2-3-5z"/><path d="M9 11h.1M15 11h.1M12 17v3" stroke-width="3.4"/>', '#fff'),
  espadas: s('<path d="M4 3l11 12M4 3v4l9 10M20 3L9 15M20 3v4l-9 10M3 15l6 6M21 15l-6 6M4 21l3-3M20 21l-3-3"/>'),
  deck: s('<path d="M8 3h11v15H8z"/><path d="M8 6H5v15h11v-3"/>'),
  mao: s('<path d="M4 9l6-4 5 11-6 4zM11 5l7-1 1 13-4 1"/>'),
  megafone: `<svg class="ico" viewBox="0 0 48 48" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8 19h9l19-11v32L17 29H8z" fill="#ffd34d"/><path d="M12 29l3 12h7l-3-11" fill="#ff7a2f"/><path d="M36 8v32" stroke-width="5"/><path d="M41 17l4-3M42 24h4M41 31l4 3" fill="none" stroke="#fff"/></svg>`,
};
const big = body => `<svg class="ico" viewBox="0 0 48 48" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body}</svg>`;
// Um ícone de poder por classe.
const POWERS = {
  cacador: ICONS.megafone,
  shinobi: big('<path d="M31 5A20 20 0 1 0 43 33 17 17 0 0 1 31 5z" fill="#ffd34d"/><path d="M24 14l4 7 8 1-6 6 2 9-8-5-8 5 2-9-6-6 8-1z" fill="#e9e4f5"/><circle cx="24" cy="26" r="3" fill="#241a2e"/>'),
  hacker: big('<path d="M6 6h24v28H6z" fill="#8d7fd0"/><path d="M17 14h25v28H17z" fill="#59f0d0"/><path d="M24 23l5 5-5 5M32 34h5" fill="none"/>'),
};
export const icon = name => ICONS[name];
export const powerIcon = cls => POWERS[cls] || ICONS.megafone;
