// Devolve o desenho de uma carta, herói ou passiva. Sem desenho, usa o emoji da definição.
import { brejo } from './characters/brejo.js';
import { cacador } from './characters/cacador.js';
import { cacadorRecompensas } from './characters/cacador_recompensas.js';
import { cogumelos } from './characters/cogumelos.js';
import { esqueletos } from './characters/esqueletos.js';
import { goblins } from './characters/goblins.js';
import { hacker } from './characters/hacker.js';
import { gosmas } from './characters/gosmas.js';
import { lobos } from './characters/lobos.js';
import { neutras } from './characters/neutras.js';
import { passivas } from './characters/passivas.js';
import { ratos } from './characters/ratos.js';
import { shinobi } from './characters/shinobi.js';
import { trolls } from './characters/trolls.js';

const ART = { ...cacador, ...cacadorRecompensas, ...neutras, ...ratos, ...lobos, ...gosmas, ...goblins, ...esqueletos, ...cogumelos, ...brejo, ...trolls, ...passivas, ...shinobi, ...hacker };
export const portrait = (id, icon) => ART[id]?.() ?? `<span class="emoji">${icon}</span>`;
export const heroPortrait = (id, icon) => portrait('heroi_' + id, icon);
export const drawn = () => Object.keys(ART);
