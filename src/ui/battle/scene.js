// Cenário fixo da luta. Fica fora da tela redesenhada a cada jogada.
import { ENEMIES } from '../../data/enemies/index.js';
import { candles, mug, router } from '../art/props.js';

const box = () => document.getElementById('scene');
export function showScene(b) {
  const e = ENEMIES[b.enemyId];
  box().innerHTML = `<div class="wood"></div><div class="thing neon"><b>Guilda</b><span>aberta 24h</span></div><div class="ambient"></div>
    <div class="thing candles">${candles()}</div><div class="thing mug">${mug()}</div><div class="thing router">${router()}</div>
    <div class="thing memo"><small>Ordem de serviço</small><b>${e.mission}</b>${e.client ? `<span>${e.client}</span>` : ''}</div>`;
  box().hidden = false;
}
export function hideScene() { box().hidden = true; box().innerHTML = ''; }
