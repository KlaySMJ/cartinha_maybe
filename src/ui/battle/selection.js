// O que está selecionado e o que falta escolher para completar a jogada.
import { t } from '../../idiomas/index.js';
import { attackTargets, def, find, heroAttackTargets, LIMITE, openSlots, validTargets } from '../../engine/battle/index.js';

export function nextStep(b, sel) {
  if (!sel) return null;
  if (sel.kind === 'heroAttack') return { kind: 'heroAttack', valid: heroAttackTargets(b, 'player'), hint: t('Escolha o alvo da sua arma.') };
  if (sel.kind === 'attack') return { kind: 'attack', valid: attackTargets(b, find(b, sel.uid)), hint: t('Escolha o alvo do ataque.') };
  const p = b.sides.player, d = def(p.hand.find(c => c.uid === sel.uid));
  const left = (d.tribute || 0) - sel.tributes.length;
  if (left > 0) return { kind: 'tribute', valid: p.board.map(c => c.uid).filter(u => !sel.tributes.includes(u)), hint: t('Escolha {0} {0|criatura sua|criaturas suas} para sacrificar.', left) };
  const spec = (d.target || [])[sel.targets.length];
  const valid = spec ? validTargets(b, 'player', spec, d).filter(u => !d.distintos || !sel.targets.includes(u)) : [];
  // criatura com alvo ao entrar: sem alvo na mesa, entra mesmo assim
  if (spec && (valid.length || d.type !== 'criatura')) return { kind: 'target', valid, hint: d.distintos ? (sel.targets.length ? t('Agora, escolha quem recebe.') : t('Escolha a criatura que será destruída.')) : LIMITE[spec] ? t('Escolha quem capturar: até {0} de vida.', LIMITE[spec]) : spec === 'envenenada' ? t('Escolha uma criatura com Veneno.') : spec === 'aliada' ? t('Escolha uma criatura sua.') : spec === 'aliado' ? t('Escolha uma criatura sua ou o seu herói.') : spec === 'inimigo' ? t('Escolha um inimigo.') : spec === 'inimiga' ? t('Escolha uma criatura inimiga.') : t('Escolha uma criatura.') };
  if (d.type === 'criatura' && sel.slot === undefined) return { kind: 'slot', valid: openSlots(b, 'player', sel.tributes), hint: t('Escolha a coluna.') };
  return { kind: 'confirm', valid: [], hint: t('Solte a carta para usar.') };
}
