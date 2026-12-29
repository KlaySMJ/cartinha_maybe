// O que está selecionado e o que falta escolher para completar a jogada.
import { attackTargets, def, find, heroAttackTargets, LIMITE, openSlots, validTargets } from '../../engine/battle/index.js';

export function nextStep(b, sel) {
  if (!sel) return null;
  if (sel.kind === 'heroAttack') return { kind: 'heroAttack', valid: heroAttackTargets(b, 'player'), hint: 'Escolha o alvo da sua arma.' };
  if (sel.kind === 'attack') return { kind: 'attack', valid: attackTargets(b, find(b, sel.uid)), hint: 'Escolha o alvo do ataque.' };
  const p = b.sides.player, d = def(p.hand.find(c => c.uid === sel.uid));
  const left = (d.tribute || 0) - sel.tributes.length;
  if (left > 0) return { kind: 'tribute', valid: p.board.map(c => c.uid).filter(u => !sel.tributes.includes(u)), hint: `Escolha ${left} criatura${left > 1 ? 's' : ''} sua${left > 1 ? 's' : ''} para sacrificar.` };
  const spec = (d.target || [])[sel.targets.length];
  const valid = spec ? validTargets(b, 'player', spec, d) : [];
  // criatura com alvo ao entrar: sem alvo na mesa, entra mesmo assim
  if (spec && (valid.length || d.type !== 'criatura')) return { kind: 'target', valid, hint: LIMITE[spec] ? `Escolha quem capturar: até ${LIMITE[spec]} de vida.` : spec === 'envenenada' ? 'Escolha uma criatura com Veneno.' : spec === 'aliada' ? 'Escolha uma criatura sua.' : spec === 'aliado' ? 'Escolha uma criatura sua ou o seu herói.' : spec === 'inimigo' ? 'Escolha um inimigo.' : spec === 'inimiga' ? 'Escolha uma criatura inimiga.' : 'Escolha uma criatura.' };
  if (d.type === 'criatura' && sel.slot === undefined) return { kind: 'slot', valid: openSlots(b, 'player', sel.tributes), hint: 'Escolha a coluna.' };
  return { kind: 'confirm', valid: [], hint: 'Solte a carta para usar.' };
}
