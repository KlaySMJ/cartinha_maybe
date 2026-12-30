// Decisão do inimigo: uma ação por vez, na ordem descrita em docs/regras.md (1.10).
import { act, attackTargets, canAttack, canHeroAttack, combatDamage, def, find, getAtk, getCost, getWeaponAtk, hasKw, hordeKw, heroAttackTargets, other, validTargets, whyNotPlay } from '../battle/index.js';
import { PASSIVES } from '../../data/passives/index.js';
import { SLOTS } from '../../data/config.js';

// ameaca: criatura que cresce a cada turno se ficar viva (Namorado Vampiro). Calada, ela perde a marca.
export const value = (b, c) => getAtk(b, c) + c.hp + (def(c).kw?.length || 0) + (def(c).onDeath ? 1 : 0) + (c.block ? 2 : 0) + (def(c).ameaca || 0);
const keep = (b, c) => (c.home ? 0 : value(b, c)); // criatura do outro lado: pode ser gasta à vontade
const cardValue = d => d.atk + d.hp + (d.kw?.length || 0);

// Cerco: a mesa pronta de hoje mais a de amanhã (quem sobrevive, quem acabou de entrar e o que a mana ainda paga) matam a criatura em 2 turnos?
// O dano não se cura, então vale gastar as pequenas em vez de ficar parado diante de uma criatura grande.
function cerco(b, s, ready, t) {
  const side = b.sides[s], volta = getAtk(b, t);
  let forca = side.board.reduce((n, x) => n + combatDamage(t, getAtk(b, x)) * (ready.includes(x) && combatDamage(x, volta) < x.hp ? 2 : 1), 0), mana = side.mana, vagas = SLOTS - side.board.length + ready.length;
  for (const c of side.hand.filter(c => def(c).type === 'criatura' && !def(c).tribute).sort((x, y) => getCost(b, s, y) - getCost(b, s, x))) {
    const custo = getCost(b, s, c); if (custo > mana || vagas < 1) continue;
    mana -= custo; vagas--; forca += combatDamage(t, def(c).atk);
  }
  return forca >= t.hp;
}

function bestAttack(b, s) {
  const ready = b.sides[s].board.filter(c => canAttack(b, c));
  const foe = b.sides[other(s)], hero = 'hero:' + other(s);
  const face = ready.filter(c => attackTargets(b, c).includes(hero));
  if (face.length && face.reduce((n, c) => n + getAtk(b, c), 0) >= foe.hp) return { t: 'attack', uid: face[0].uid, target: hero };

  const resort = b.sides[s].fields.some(f => def(f).resort); // com o Resort, quem ataca morre de qualquer jeito
  let best = null, bestScore = 0;
  for (const c of ready) for (const target of attackTargets(b, c)) {
    const a = getAtk(b, c);
    let score;
    if (target === hero) score = 5 + a;
    else {
      const t = find(b, target), kills = combatDamage(t, a) >= t.hp, dies = combatDamage(c, getAtk(b, t)) >= c.hp;
      const together = ready.reduce((n, x) => n + getAtk(b, x), 0) >= t.hp;
      if (resort) score = kills ? 10 + value(b, t) : 2;
      else if (kills && !dies) score = 10 + value(b, t);
      else if (kills) score = value(b, t) - keep(b, c) + 3;
      else if (!dies) score = 1 + (def(t).ameaca ? .5 : 0); // entre golpes que não matam, primeiro em quem cresce
      else if (c.home) score = 1;
      else if (value(b, t) <= value(b, c)) score = -1;
      else if (together) score = 2;
      else score = a > 0 && cerco(b, s, ready, t) ? .9 - value(b, c) / 100 : -1; // as mais fracas vão primeiro
      if (hasKw(b, c, 'Atropelar')) score += Math.max(0, a - t.hp);
    }
    if (score > bestScore) { best = { t: 'attack', uid: c.uid, target }; bestScore = score; }
  }
  return best;
}

// Golpe do herói com a arma. Ele leva o ataque de volta, então só vale quando rende: bater em você, matar ou varrer a mesa.
function heroStrike(b, s) {
  if (!canHeroAttack(b, s)) return null;
  const side = b.sides[s], foe = b.sides[other(s)], a = getWeaponAtk(b, s), hero = 'hero:' + other(s), volta = side.passives.reduce((n, p) => n + (PASSIVES[p].sweep || 0), 0);
  let best = null, bestScore = 2;
  for (const target of heroAttackTargets(b, s)) {
    let score = 5 + a;
    if (target === hero) { if (a >= foe.hp) return { t: 'heroAttack', target }; }
    else {
      const t = find(b, target), back = getAtk(b, t), sai = n => (c => (c.hp <= n && !c.block ? value(b, c) + 3 : 0));
      if (back >= side.hp && !side.shield) continue;
      score = sai(a)(t) + Math.min(a, t.hp) + foe.board.filter(c => c !== t).reduce((n, c) => n + sai(volta)(c) + (volta ? 1 : 0), 0) - back * (side.hp <= 10 ? 1.6 : .8);
    }
    if (score > bestScore) { best = { t: 'heroAttack', target }; bestScore = score; }
  }
  return best;
}

// Cambalhota: vira quem tem mais vida que ataque e já pode atacar; se não houver, só recicla a carta em quem quase não muda.
function flipAction(b, s, playable) {
  const card = playable.find(c => def(c).ai === 'inverter'), side = b.sides[s], ganho = c => c.hp - c.atk;
  if (!card) return null;
  const meus = side.board.filter(c => !c.home && c.hp > 0), pronto = meus.filter(c => canAttack(b, c) && ganho(c) >= 2).sort((x, y) => ganho(y) - ganho(x))[0];
  const neutro = side.deck.length > 6 && side.hand.length <= 5 ? meus.find(c => Math.abs(ganho(c)) <= 1) : null, t = pronto || neutro;
  return t ? { t: 'play', uid: card.uid, targets: [t.uid] } : null;
}

function removalAction(b, s, playable) {
  const foes = [...b.sides[other(s)].board].sort((x, y) => value(b, y) - value(b, x));
  if (!foes.length) return null;
  const bom = d => foes.length >= 2 || foes.some(c => c.hp <= d.dmg && value(b, c) >= 4); // vale gastar dano em área?
  for (const card of playable) {
    const d = def(card);
    let t = null;
    if (d.ai === 'varrer' && bom(d)) return { t: 'play', uid: card.uid };
    const mata = c => c.hp <= (d.dmgOn ? d.dmgOn(getAtk(b, c), c.hp) : d.dmg) && !c.block;
    if (d.ai === 'remover' && d.dmgOn) t = foes.find(c => mata(c) && value(b, c) >= 4);
    // Corta Essa: mata, ou cala quem tem efeito para perder. Pula Essa Parte: só acerta a última que entrou.
    else if (d.ai === 'calar') t = foes.find(c => mata(c) && value(b, c) >= 3) || foes.find(c => !c.mute && (def(c).text || def(c).kw?.length) && value(b, c) >= 5);
    else if (d.ai === 'ultima') { const u = [...foes].sort((x, y) => (y.order || 0) - (x.order || 0))[0]; if ((mata(u) && value(b, u) >= 4) || value(b, u) >= 8) return { t: 'play', uid: card.uid }; }
    else if (d.ai === 'remover') t = foes.find(c => c.hp <= d.dmg && value(b, c) >= 4) || (!d.cost && foes.find(c => c.hp <= d.dmg)) || foes.find(c => value(b, c) >= 7);
    if (d.ai === 'maldicao') t = foes.filter(c => !c.equips.some(q => q.id === card.id || def(q).setAtk !== undefined)).sort((x, y) => getAtk(b, y) - getAtk(b, x)).find(c => getAtk(b, c) >= (d.setAtk !== undefined ? 3 : 2));
    if (t) return { t: 'play', uid: card.uid, targets: [t.uid] };
  }
  return null;
}

// Magias de classe que chegam à mão do inimigo (Feiticeira) não têm "ai": aqui está quando vale usar cada uma.
// Devolve os alvos, ou null para esperar. As que dependem de arma não estão na lista e saem só com a mana que sobrar.
const FRACA = 3, FORTE = 4;
const USOS = {
  ping: x => [x.mata(3) ?? x.hero], sobrecarga: x => [x.mata(6) ?? x.hero], satelite: x => [x.mata(8) ?? x.hero],
  shuriken: x => x.um(x.mata(3)), script: x => x.um(x.mata(1)), corrente: x => x.um(x.mata(2) ?? x.foes[0]?.uid),
  telaazul: x => x.um(x.foes.find(c => value(x.b, c) >= FORTE + 1)?.uid),
  rescisao: x => { const m = x.fraca(), t = x.mata(3); return m && t !== undefined ? [m, t] : null; },
  vale: x => (x.side.hand.length <= 4 && x.compra ? x.um(x.fraca()) : null),
  pico: x => x.um(x.pronto), cafe: x => x.um(x.pronto),
  gemeo: x => x.um([...x.side.board].filter(c => !c.home && value(x.b, c) >= FORTE).sort((p, q) => value(x.b, q) - value(x.b, p))[0]?.uid),
  responder: x => x.se(x.foes.length >= 2 || x.mata(2) !== undefined), chuva: x => x.se(x.foes.length > 0), mineracao: x => x.se(x.falta('mineracao')),
  mutirao: x => x.se(x.side.board.length <= 1), clones_oferta: x => x.se(x.side.board.length <= 1), revoada: x => x.se(x.side.board.length <= 1), popup: x => x.se(x.side.board.length <= 1),
  pocao: x => (x.side.maxHp - x.side.hp >= 5 ? [x.eu] : x.um(x.ferida(3))), fogueira: x => x.se(x.falta('fogueira') && x.side.maxHp - x.side.hp >= 4), modo_deus: x => x.se(x.side.hp <= 10),
  ram: x => x.se(x.compra), abas: x => x.se(x.compra), wifi: x => x.se(x.compra && x.side.hand.length <= 3), manual: x => x.se(x.compra), bola_cristal: x => x.se(x.compra && x.falta('bola_cristal')),
  seguro: x => x.se(x.falta('seguro')), bandeirada: x => x.se(x.falta('bandeirada') && x.side.board.some(c => hasKw(x.b, c, 'Investida'))), firewall: x => x.se(x.falta('firewall')), newsletter: x => x.se(x.falta('newsletter')), maquina_fumaca: x => x.se(x.falta('maquina_fumaca')),
  pirata: x => x.se(x.side.hand.length <= 6), sumico: x => x.se(true), bomba_fumaca: x => x.se(true),
  dardo: x => x.um(x.foes.filter(c => !c.stone && getAtk(x.b, c) >= 2).sort((p, q) => getAtk(x.b, q) - getAtk(x.b, p))[0]?.uid),
  bumerangue: x => x.um(x.mata(1)), acertou: x => x.um(x.mata(1)), jogar_fora: x => x.um(x.mata(3)), caixa_kunais: x => x.se(x.falta('caixa_kunais')),
  achados: x => x.se(x.compra), torrent: x => x.se(x.compra), sincronizar: x => x.se(x.side.hand.length <= 5), zip: x => x.se(x.side.scripts >= 2),
  botao: x => x.se(x.soma(x.foes) - x.soma(x.side.board) >= 5), voltar_tempo: x => x.se(x.foes.length - x.side.board.length >= 2),
  // Baralhos novos. Carregar por Três Episódios e Garantia dependem de arma e ficam de fora.
  rede_borboleta: x => x.um(x.fracos(2)), arrastao: x => x.um(x.fracos(4)), estilingue: x => x.um(x.mata(2) ?? (x.compra ? x.foes[0]?.uid : undefined)), caixote: x => x.se(x.falta('caixote')), toto: x => x.se(true),
  reprise: x => x.se(x.side.board.length <= 1), atalho: x => x.um(x.pronto),
  wasabi: x => [x.foes.find(c => !c.poison)?.uid ?? x.hero], molho_vencido: x => [x.foes.find(c => !c.poison)?.uid ?? x.hero], vapor: x => x.se(true), intoxicacao: x => x.um(x.foes.find(c => c.poison)?.uid), rodizio: x => x.se(x.foes.length > 0), esteira_sushi: x => x.se(x.falta('esteira_sushi')), alibi: x => x.se(x.compra), disco_praia: x => x.um(x.mata(1)),
  boa_noite: x => x.se(x.side.hand.length <= 6), doacao: x => x.se(x.side.hand.length <= 5), clipe: x => x.se(x.side.hand.length <= 6), reacao: x => x.se(x.foes.length >= 2 || x.mata(1) !== undefined), enquete: x => x.se(true), doze_horas: x => x.se(x.falta('doze_horas')), raid: x => x.se(x.side.board.length <= 1), cookies: x => [x.mata(x.side.spellsPlayed + 1) ?? x.hero], restaurar: x => x.se(x.compra), acesso_remoto: x => x.um([...x.foes].sort((p, q) => getAtk(x.b, q) - getAtk(x.b, p)).find(c => getAtk(x.b, c) > 0)?.uid),
  // Terceiros baralhos
  caixa_ferramentas: x => x.se(x.compra), curto_circuito: x => x.um(x.mata(2)), jiad: x => x.se(x.side.board.length >= 2),
  juntar_sucatas: x => { const a = x.fraca(), c = x.side.board.filter(c => !c.home && c.uid !== a).sort((p, q) => value(x.b, q) - value(x.b, p))[0]?.uid; return a !== undefined && c !== undefined ? [a, c] : null; },
  saida_emergencia: x => (x.compra ? x.um(x.ferida(3) ?? x.side.board.find(c => !c.home && def(c).onEnter && !def(c).tribute)?.uid) : null), golpe_costas: x => x.um(x.mata(3)), lista_suspeitos: x => (x.compra ? [x.mata(x.side.hand.length) ?? x.hero] : null), crime_perfeito: x => x.se(x.side.board.length + x.side.hand.length <= 7 && x.side.board.some(c => !c.home && def(c).onEnter && c.attacks < 1)),
  binoculo: x => x.se(x.side.hand.length <= 5), dardo_tranquilizante: x => x.um(x.mata(3)), zoologico: x => x.se(x.side.hand.length <= 4), parque: x => x.se(x.side.board.length <= 1), ja_vi: x => x.se(x.side.board.length <= 2), lanche_trilha: x => x.se(x.compra),
  impressora3d: x => x.se(x.falta('impressora3d')), porta_fundos: x => x.se(x.falta('porta_fundos')), safari_ferias: x => x.se(x.falta('safari_ferias')),
  // E-Ghoul
  tres_manha: x => x.se(x.side.discard.length > 0 && x.side.hand.length <= 5), bloqueado: x => (x.compra ? x.um(x.mata(3) ?? x.foes[0]?.uid) : null), textao: x => x.se(true),
  story_apagado: x => x.se(x.compra && x.side.hand.length >= 2), saudade: x => x.se(x.side.board.length <= 2), liga_ex: x => x.se(x.side.board.length <= 1), baile_mortos: x => x.se(x.side.board.length <= 1), agora_meu: x => x.se(x.side.board.length <= 2),
  pega: x => x.se(true), casamento_relampago: x => x.se(x.side.deck.length > 6 && x.side.hand.length <= 2), mensagem_repetida: x => x.se(x.side.hand.length >= 6 || x.side.hand.some(c => def(c).onDiscard)), pacote_petisco: x => x.se(true), casa_assombrada: x => x.se(x.falta('casa_assombrada')),
  petisco: x => x.se(x.side.board.length > 0), indireta: x => x.um(x.mata(x.side.turn.descartou ? 4 : 2)), primeira_mordida: x => x.um(x.mata(5) ?? x.foes.find(c => value(x.b, c) >= 7)?.uid), fingir_morto: x => x.um(x.mata(2)),
  vacuo: x => x.um(x.foes.filter(c => !c.stone && getAtk(x.b, c) >= 2).sort((p, q) => getAtk(x.b, q) - getAtk(x.b, p))[0]?.uid), dossie: x => { const n = Math.min(6, Math.floor(x.b.sides[other(x.s)].discard.length / 2)); return n >= 3 ? [x.mata(n) ?? x.hero] : null; },
  mudar_ele: x => x.um(x.pronto ?? x.side.board.find(c => !c.home)?.uid), dar_um_tempo: x => x.um(x.ferida(4)), print_vazado: x => x.se(x.side.hand.length <= 6), mais_uma_vez: x => x.se(x.side.hand.length <= 5),
  hora_racao: x => x.se(x.soma(x.foes) >= 5), sumi_vida: x => x.se(x.soma(x.foes) >= 4), uivo_solitario: x => x.se(x.falta('uivo_solitario')), apedrejamento: x => x.se(x.falta('apedrejamento')),
  // Descobertas
  churrasco: x => x.se(x.side.board.length >= 2), formatar: x => x.se(x.foes.filter(c => !c.mute && (def(c).text || def(c).kw?.length)).length >= 2 || x.mata(1) !== undefined), mapa: x => x.se(x.compra),
  caminhao_zoo: x => x.se(x.falta('caminhao_zoo')), nuvem_particular: x => x.se(x.falta('nuvem_particular')), plano_carreira: x => x.um(x.pronto ?? x.side.board[0]?.uid), ultimo_capitulo: x => x.se(true), encaminhado: x => x.se(true), relatorio_erros: x => x.se(true),
  cheat: x => x.se(x.side.hand.some(c => { const n = getCost(x.b, x.s, c); return n > x.side.mana && n <= x.side.mana + 3; })),
};
function feiticoAction(b, s, playable) {
  const side = b.sides[s], foes = [...b.sides[other(s)].board].sort((p, q) => value(b, q) - value(b, p));
  const x = { b, s, side, foes, hero: 'hero:' + other(s), eu: 'hero:' + s, compra: side.deck.length > 6 && side.hand.length <= 5,
    um: t => (t === undefined ? null : [t]), se: ok => (ok ? [] : null), soma: l => l.reduce((n, c) => n + value(b, c), 0),
    falta: id => !side.fields.some(f => f.id === id), // magia de campo que ainda não está em campo
    fracos: n => foes.find(c => c.hp <= n)?.uid,
    mata: n => foes.find(c => c.hp <= n && !c.block)?.uid,
    ferida: n => side.board.filter(c => !c.home && c.maxHp - c.hp >= n).sort((p, q) => value(b, q) - value(b, p))[0]?.uid, // aliada que perdeu pelo menos n de vida
    fraca: () => side.board.filter(c => c.home || value(b, c) <= FRACA).sort((p, q) => keep(b, p) - keep(b, q))[0]?.uid,
    pronto: side.board.filter(c => canAttack(b, c)).sort((p, q) => q.hp - p.hp)[0]?.uid };
  for (const card of playable) {
    const targets = !def(card).ai && USOS[card.id]?.(x);
    if (targets) return { t: 'play', uid: card.uid, targets };
  }
  return null;
}

function creatureAction(b, s, cards) {
  const side = b.sides[s];
  for (const card of cards) {
    const d = def(card);
    if (d.selfDamage >= side.hp && !side.shield) continue;
    let tributes = [];
    if (d.tribute) {
      tributes = [...side.board].sort((x, y) => value(b, x) - value(b, y)).slice(0, d.tribute);
      if (tributes.reduce((n, c) => n + value(b, c), 0) >= cardValue(d)) continue;
    }
    const targets = (d.target || []).map(spec => validTargets(b, s, spec).sort((x, y) => find(b, x).hp - find(b, y).hp)[0]);
    return { t: 'play', uid: card.uid, tributes: tributes.map(c => c.uid), targets };
  }
  return null;
}

export function enemyAction(b) {
  const s = b.active, side = b.sides[s];
  const playable = side.hand.filter(c => !whyNotPlay(b, s, c.uid)).sort((x, y) => getCost(b, s, y) - getCost(b, s, x));
  const creatures = playable.filter(c => def(c).type === 'criatura');
  const by = kind => playable.find(c => def(c).ai === kind);
  const ready = side.board.filter(c => canAttack(b, c));

  const campoNovo = c => !side.fields.some(f => f.id === c.id); // magia de campo que ainda não está em campo

  const lethal = bestAttack(b, s);
  const foe = b.sides[other(s)];
  if (lethal && typeof lethal.target === 'string' && ready.reduce((n, c) => n + getAtk(b, c), 0) >= foe.hp) return lethal;
  // Arma: equipa se for melhor que a atual e bate antes das criaturas, para abrir caminho.
  const arma = playable.find(c => def(c).type === 'arma' && (!side.weapon || def(c).atk > getWeaponAtk(b, s)));
  if (arma) return { t: 'play', uid: arma.uid };

  // Arsenal Real: busca uma arma quando não há nenhuma na mão nem equipada.
  const busca = by('buscar_arma');
  if (busca && !side.weapon && !side.hand.some(c => def(c).type === 'arma') && side.deck.some(c => def(c).type === 'arma')) return { t: 'play', uid: busca.uid };
  const removal = removalAction(b, s, playable);
  if (removal) return removal;
  const feitico = feiticoAction(b, s, playable);
  if (feitico) return feitico;
  const vira = flipAction(b, s, playable);
  if (vira) return vira;

  const rush = side.passives.some(id => PASSIVES[id].rushFirst?.(side)) && side.creaturesPlayed === 0 ? creatures : creatures.filter(c => def(c).kw.some(k => ['Investida', 'Ímpeto'].includes(k)) || hordeKw(side, def(c), 'Investida'));
  const rushed = creatureAction(b, s, rush);
  if (rushed) return rushed;

  if (by('grito') && ready.length) return { t: 'play', uid: by('grito').uid };
  const veste = by('equipar') || playable.find(c => def(c).type === 'equipamento' && !def(c).ai && def(c).target[0] === 'aliada'); // sem "ai": equipamento roubado do jogador
  // Quem veste: de preferência quem ganha algo ao ser equipado, consegue atacar, dura mais e ainda não está carregado. Um segundo bloqueio não soma.
  const cabe = c => (def(c).onEquipped ? 4 : 0) + (getAtk(b, c) > 0 ? 6 : 0) + c.hp - 2 * c.equips.length - (veste && def(veste).onAttach && c.block ? 5 : 0) - (veste && def(veste).atk && c.equips.some(q => def(q).setAtk !== undefined) ? 8 : 0);
  const holder = side.board.filter(c => !c.home && c.hp > 0).sort((x, y) => cabe(y) - cabe(x))[0];
  if (veste && holder) return { t: 'play', uid: veste.uid, targets: [holder.uid] };

  const hit = heroStrike(b, s) || bestAttack(b, s);
  if (hit) return hit;

  const creature = creatureAction(b, s, creatures);
  const extra = by('invocar') || playable.find(c => def(c).ai === 'campo' && campoNovo(c)) || by('campo'); // campo repetido soma os turnos, mas o novo vem primeiro
  if (extra && (!creature || (def(extra).ai === 'invocar' && side.board.length <= SLOTS - 2 && def(extra).cost >= def(side.hand.find(c => c.uid === creature.uid)).cost))) return { t: 'play', uid: extra.uid };
  // Compra quando a mão está curta e não atrapalha a jogada do turno. Perto do fim do baralho, para de comprar.
  const custo = c => (c ? getCost(b, s, side.hand.find(x => x.uid === c.uid)) : 0);
  const compra = by('comprar');
  if (compra && side.hand.length <= 5 && side.deck.length > 6 && (!creature || side.board.length >= 2 || side.mana >= custo(creature) + custo(compra))) return { t: 'play', uid: compra.uid };
  const solta = by('sempre');
  if (solta && (!creature || side.board.length >= 2 || side.mana >= custo(creature) + custo(solta))) return { t: 'play', uid: solta.uid };
  if (creature) return creature;
  // Magias sem uso para ela (as de arma) saem com a mana que sobrou.
  const sobra = playable.find(c => ['magia', 'campo'].includes(def(c).type) && (!def(c).ai || c === busca) && !USOS[c.id] && !def(c).target && !(def(c).type === 'campo' && !campoNovo(c)));
  return sobra ? { t: 'play', uid: sobra.uid } : { t: 'end' };
}

// Joga o turno inteiro do inimigo.
export function enemyTurn(b) {
  for (let i = 0; i < 60 && b.active === 'enemy' && !b.winner; i++) act(b, enemyAction(b));
  if (b.active === 'enemy' && !b.winner) act(b, { t: 'end' });
}
