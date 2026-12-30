// E-Ghoul: Recaída, Cemitério de Pets, recompensas, especiais, passivas e poderes. O baralho 1 está em eghoul.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CLASSES, PRONTAS } from '../src/data/classes/index.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import * as B from '../src/engine/battle/index.js';
import { removePile } from '../src/engine/battle/effects.js';
import { resolveDeaths } from '../src/engine/battle/deaths.js';
import { contaNova, fichaNova, olha } from '../src/engine/conquistas.js';
import { enemyAction, enemyTurn, value } from '../src/engine/ai/index.js';
import { debugRun } from '../src/engine/run/debug.js';
import { baralhoSorteado, servicoDoDia } from '../src/engine/run/dia.js';
import { lutaDe, newRun } from '../src/engine/run/index.js';
import { makePacks, makePassives } from '../src/engine/run/rewards.js';
import { drawn } from '../src/ui/art/index.js';
import { NIVEIS, passaRodada, turno } from '../tools/jogador.mjs';

function setup({ hand = [], mine = [], foes = [], pile = [], enemy = 'slime', seed = 7, passiva = true } = {}) {
  const b = B.createBattle({ cls: 'eghoul', deck: Array(20).fill('cavaleiro'), enemyId: enemy, seed });
  b.sides.enemy.passives = []; if (!passiva) b.sides.player.passives = []; B.mulligan(b, []);
  const put = (s, id, slot) => { const d = CARDS[id], c = { uid: b.nextUid++, id, owner: s, slot, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equips: [], sick: false, attacks: 1 }; b.sides[s].board.push(c); return c; };
  const p = b.sides.player, e = b.sides.enemy, cartas = l => l.map(id => ({ uid: b.nextUid++, id })); p.mana = p.maxMana = 20; p.hand = cartas(hand); p.discard = cartas(pile); e.hand = [];
  const m = mine.map((id, i) => put('player', id, i)), f = foes.map((id, i) => put('enemy', id, i));
  return { b, p, e, m, f, usa: (id, targets = []) => B.playCard(b, 'player', p.hand.find(c => c.id === id).uid, { targets }), pega: id => B.choose(b, b.escolha.cartas.find(c => c.id === id).uid), mao: () => p.hand.map(c => c.id), pilha: () => p.discard.map(c => c.id) };
}
const larga = x => { while (x.b.escolha) B.choose(x.b, x.b.escolha.cartas.slice(0, x.b.escolha.min).map(c => c.uid)); };
const pega = (x, ...ids) => { const l = [...x.b.escolha.cartas]; B.choose(x.b, ids.map(id => l.splice(l.findIndex(c => c.id === id), 1)[0].uid)); };
const base = o => setup({ passiva: false, ...o });

test('Invocar do descarte: só ativa "Se for invocado do descarte", espera um turno e volta para lá ao morrer', () => {
  let x = base({ hand: ['saudade'], pile: ['ex_academia', 'dragao_possessivo', 'orc', 'crush_zumbi'] }); x.usa('saudade'); assert.deepEqual(x.b.escolha.cartas.map(c => c.id).sort(), ['crush_zumbi', 'ex_academia', 'orc'].filter(id => !CARDS[id].tribute).sort(), 'o Dragão custa 6: fora da Saudade'); pega(x, 'crush_zumbi');
  let c = x.p.board[0]; assert.deepEqual([c.atk, c.hp], [4, 5]); assert.ok(!B.canAttack(x.b, c)); c.hp = 0; B.endTurn(x.b); assert.ok(x.pilha().includes('crush_zumbi'));
  x = base({ hand: ['saudade'], pile: ['ex_academia'] }); x.usa('saudade'); pega(x, 'ex_academia'); assert.ok(B.canAttack(x.b, x.p.board[0]));
  x = base({ hand: ['ex_academia'] }); x.usa('ex_academia'); assert.ok(!B.canAttack(x.b, x.p.board[0]), 'da mão, não tem Investida');
  x = base({ hand: ['saudade'], pile: ['ex_toxico'], foes: ['ogro', 'cavaleiro'] }); const v = x.f.map(q => q.hp); x.usa('saudade'); pega(x, 'ex_toxico'); assert.deepEqual(x.f.map(q => q.hp), v.map(n => n - 2));
  x = base({ hand: ['saudade'], pile: ['ex_nerd'] }); x.usa('saudade'); pega(x, 'ex_nerd'); assert.equal(CARDS[x.mao()[0]].type, 'magia');
  x = base({ hand: ['saudade'], pile: ['ex_musico'] }); x.usa('saudade'); pega(x, 'ex_musico'); assert.equal(x.p.hand.length, 1);
  x = base({ hand: ['saudade'], pile: ['ex_ciumento'], foes: ['ogro', 'cavaleiro'] }); x.f[0].hp = 9; x.f[1].hp = 2; x.usa('saudade'); pega(x, 'ex_ciumento'); assert.deepEqual(x.e.board.map(q => q.id), ['ogro']);
  x = base({ hand: ['saudade'], pile: ['pocao'] }); assert.ok(B.whyNotPlay(x.b, 'player', x.p.hand[0].uid), 'sem criatura no descarte');
});
test('Recaída: Amiga Falsa, Cupido, Dar um Tempo, Liga dos Ex e Ex de Outra Cidade', () => {
  let x = base({ hand: ['amiga_falsa', 'orc', 'pocao'] }); x.usa('amiga_falsa'); pega(x, 'orc'); assert.deepEqual([x.p.board[0].atk, x.p.board[0].hp], [3, 4]);
  x = base({ hand: ['amiga_falsa', 'pocao'] }); x.usa('amiga_falsa'); pega(x, 'pocao'); assert.equal(x.p.board[0].atk, 2);
  x = base({ hand: ['cupido_demitido', 'pocao', 'ex_toxico'] }); x.usa('cupido_demitido'); assert.deepEqual(x.pilha(), ['ex_toxico']); assert.equal(x.p.board[0].atk, 3);
  x = base({ hand: ['cupido_demitido'] }); x.usa('cupido_demitido'); assert.equal(x.p.board[0].atk, 2, 'sem descartar, sem bônus');
  x = base({ hand: ['dar_um_tempo'], mine: ['crush_zumbi', 'fantasminha'] }); x.m[0].hp = 1; x.usa('dar_um_tempo', [x.m[0].uid]); let c = x.p.board.find(q => q.id === 'crush_zumbi'); assert.deepEqual([c.atk, c.hp, c.slot], [4, 5, x.m[0].slot]); assert.deepEqual(x.pilha(), ['dar_um_tempo']);
  x = base({ hand: ['dar_um_tempo'], mine: ['fantasminha'] }); x.usa('dar_um_tempo', [x.m[0].uid]); assert.equal(x.p.board.length, 1); assert.ok(x.p.board[0].token); assert.deepEqual(x.pilha(), ['dar_um_tempo']);
  x = base({ hand: ['liga_ex'], pile: ['ex_nerd', 'ex_ghost', 'ex_toxico'] }); x.usa('liga_ex'); assert.deepEqual([x.b.escolha.n, x.b.escolha.min, x.b.escolha.cartas.length], [2, 2, 2]); assert.throws(() => B.choose(x.b, [x.b.escolha.cartas[0].uid])); pega(x, 'ex_ghost', 'ex_nerd'); assert.equal(x.p.board.length, 2);
  x = base({ hand: ['liga_ex'], pile: ['ex_nerd', 'ex_ghost'], mine: ['orc', 'orc'] }); x.usa('liga_ex'); assert.equal(x.b.escolha.n, 1, 'só cabe uma');
  x = base({ hand: ['ex_cidade'] }); x.usa('ex_cidade'); assert.equal(new Set(x.pilha()).size, 2); assert.ok(x.pilha().every(id => CARDS[id].onRevive));
});
test('Remover do descarte: sai da luta, o jogador escolhe, "até" permite parar, e não conta como descartar', () => {
  let x = base({ hand: ['hamster_imortal'], pile: ['pocao', 'orc', 'bff'] }); x.usa('hamster_imortal'); assert.deepEqual([x.b.escolha.min, x.b.escolha.n], [0, 2]); pega(x, 'orc', 'pocao'); assert.deepEqual([x.p.board[0].atk, x.p.board[0].hp], [4, 5]); assert.deepEqual(x.pilha(), ['bff']); assert.equal(x.p.descartadas, 0);
  x = base({ hand: ['hamster_imortal'], pile: ['pocao'] }); x.usa('hamster_imortal'); B.choose(x.b, []); assert.equal(x.p.board[0].atk, 2); assert.deepEqual(x.pilha(), ['pocao']);
  x = base({ hand: ['pega', 'orc'] }); const n = x.p.deck.length; x.usa('pega'); assert.equal(x.b.escolha, null); assert.deepEqual(x.pilha().sort(), ['cachorrinho', 'cachorrinho', 'pega']); assert.deepEqual([x.p.deck.length, x.p.deck.filter(c => c.id === 'cachorrinho').length, x.p.descartadas, x.p.hand.length], [n + 1, 1, 0, 1]);
  x = base({ hand: ['poodle_inferno'], pile: ['orc', 'orc', 'orc', 'orc'], foes: ['ogro', 'ogro'] }); x.f.forEach(q => { q.hp = 9; }); x.usa('poodle_inferno'); pega(x, 'orc', 'orc', 'orc'); assert.deepEqual(x.f.map(q => q.hp), [6, 6]);
  x = base({ hand: ['hora_racao'], pile: ['orc', 'orc'], foes: ['ogro', 'ogro', 'ogro'] }); x.usa('hora_racao'); pega(x, 'orc', 'orc'); assert.equal(x.e.board.length, 1); assert.deepEqual(x.pilha(), ['hora_racao']);
  x = base({ hand: ['hora_racao'], pile: ['orc'], foes: ['ogro'] }); assert.ok(B.whyNotPlay(x.b, 'player', x.p.hand[0].uid));
  x = base({ hand: ['fingir_morto'], pile: ['ex_toxico'], foes: ['ogro'] }); x.f[0].hp = 9; x.usa('fingir_morto', [x.f[0].uid]); pega(x, 'ex_toxico'); assert.equal(x.f[0].hp, 3);
  x = base({ hand: ['cria_devorador'], pile: ['orc', 'orc'] }); x.e.hand = [{ uid: 900, id: 'orc' }, { uid: 901, id: 'orc' }, { uid: 902, id: 'orc' }]; x.usa('cria_devorador'); pega(x, 'orc', 'orc'); assert.equal(x.e.hand.length, 1);
  x = base({ pile: ['peixinho', 'petisco'], mine: ['jabuti'] }); x.p.hp = 5; removePile(x.b, 'player', x.p.discard.map(c => c.uid)); assert.equal(x.p.hand.length, 1); assert.equal(x.m[0].atk, 2); assert.equal(x.p.hp, 7, 'uma vez por turno');
});
test('Cachorrinho, Cerberuszinho, Furão e Sumi da Sua Vida reagem ao sair do descarte', () => {
  let x = base({ pile: ['cachorrinho', 'furao'], foes: ['ogro'] }), hp = x.e.hp; x.f[0].hp = 9; removePile(x.b, 'player', x.p.discard.map(c => c.uid)); assert.deepEqual(x.p.board.map(c => c.id), ['cachorrinho', 'furao']); assert.equal(x.b.escolha, null, 'sem Ao entrar'); assert.equal(x.e.hp, hp - 1); assert.equal(x.f[0].hp, 8); assert.ok(B.canAttack(x.b, x.p.board[1]));
  for (const c of x.p.board) c.hp = 0; resolveDeaths(x.b); assert.deepEqual(x.pilha(), [], 'somem ao morrer');
  x = base({ hand: ['cerberuszinho'] }); hp = x.e.hp; x.usa('cerberuszinho'); x.p.board[0].hp = 0; resolveDeaths(x.b); assert.deepEqual(x.pilha(), ['cerberuszinho', 'cerberuszinho']);
  const copia = x.p.discard.find(c => c.copia); removePile(x.b, 'player', [copia.uid]); assert.equal(x.e.hp, hp - 4); assert.equal(x.p.board.length, 1); x.p.board[0].hp = 0; resolveDeaths(x.b); assert.equal(x.pilha().length, 1, 'a cópia não deixa outra');
  x = base({ pile: ['sumi_vida'], foes: ['ogro'] }); removePile(x.b, 'player', [x.p.discard[0].uid]); assert.equal(x.e.board.length, 0); assert.ok(x.e.hp > 0);
});
test('Ursinho no início do turno, Uivo no fim: a escolha abre, e o turno espera por ela', () => {
  let x = base({ pile: ['orc', 'orc', 'pocao'], mine: ['ursinho_suspeito'] }); B.endTurn(x.b); x.e.hand = []; enemyTurn(x.b); assert.equal(x.b.active, 'player'); assert.equal(x.b.escolha.tipo, 'remover'); pega(x, 'pocao'); assert.ok(!x.pilha().includes('pocao')); assert.equal(x.b.active, 'player');
  x = base({ hand: ['uivo_solitario'], pile: ['orc', 'orc'], foes: ['ogro'] }); x.f[0].hp = 9; const hp = x.e.hp; x.usa('uivo_solitario'); B.endTurn(x.b); assert.equal(x.b.active, 'player'); assert.equal(x.b.escolha.tipo, 'remover'); assert.ok(x.b.fechando); pega(x, 'orc'); assert.equal(x.b.active, 'enemy'); assert.equal(x.e.hp, hp - 1); assert.equal(x.f[0].hp, 8); assert.equal(x.p.discard.length, 1);
  x = base({ hand: ['uivo_solitario'], pile: ['orc'] }); x.usa('uivo_solitario'); B.endTurn(x.b); B.endTurn(x.b); assert.equal(x.b.active, 'enemy', 'apertar de novo resolve ao acaso'); assert.equal(x.p.discard.length, 0);
  x = base({ hand: ['uivo_solitario'] }); let n = 0; x.usa('uivo_solitario'); for (let i = 0; i < 5; i++) { const v = x.e.hp; B.endTurn(x.b); larga(x); if (x.e.hp < v) n++; x.e.hand = []; x.e.board = []; if (x.b.active === 'enemy') B.endTurn(x.b); } assert.equal(n, 3);
});
test('Caramelo mira só depois de remover; Deixou no Vácuo e Amor à Primeira Mordida', () => {
  let x = base({ hand: ['caramelo'], foes: ['ogro'] }); x.usa('caramelo'); assert.equal(x.b.escolha, null);
  x = base({ hand: ['hamster_imortal', 'caramelo'], pile: ['orc'], foes: ['ogro', 'cavaleiro'] }); x.usa('hamster_imortal'); pega(x, 'orc'); x.usa('caramelo'); assert.deepEqual([x.b.escolha.tipo, x.b.escolha.efeito], ['alvo', 'destruir']); B.choose(x.b, x.f[0].uid); assert.deepEqual(x.e.board.map(c => c.id), ['cavaleiro']);
  x = base({ hand: ['contatinho', 'vacuo'], foes: ['ogro'] }); x.usa('contatinho'); pega(x, 'vacuo'); assert.equal(x.b.escolha.efeito, 'vacuo'); B.choose(x.b, x.f[0].uid); assert.ok(x.f[0].stone); assert.equal(x.f[0].hp, CARDS.ogro.hp);
  x = base({ hand: ['primeira_mordida', 'pocao'], foes: ['ogro'] }); x.f[0].hp = 9; x.usa('primeira_mordida', [x.f[0].uid]); assert.equal(x.f[0].hp, 4); pega(x, 'pocao');
});
test('Ghosting: Indireta, Ex Insistente, Mensagem Repetida, Fantasma Espião e Amiga Gótica', () => {
  let x = base({ hand: ['indireta', 'indireta', 'contatinho', 'ex_insistente'], foes: ['ogro'] }); x.f[0].hp = 9; x.usa('indireta', [x.f[0].uid]); assert.equal(x.f[0].hp, 7); x.usa('contatinho'); pega(x, 'ex_insistente'); x.usa('indireta', [x.f[0].uid]); assert.equal(x.f[0].hp, 3); B.endTurn(x.b); assert.ok(x.mao().includes('ex_insistente'));
  x = base({ hand: ['mensagem_repetida', 'ex_ghost'] }); x.usa('mensagem_repetida'); pega(x, 'ex_ghost'); assert.equal(x.p.board.length, 2);
  x = base({ hand: ['contatinho', 'contatinho', 'pocao', 'pocao'], mine: ['fantasma_espiao'], foes: ['ogro', 'ogro'] }); x.f.forEach(q => { q.hp = 9; }); x.usa('contatinho'); pega(x, 'pocao'); x.usa('contatinho'); pega(x, 'pocao'); assert.deepEqual(x.f.map(q => q.hp), [8, 8]);
  x = base({ hand: ['amiga_gotica', 'pocao'] }); x.usa('amiga_gotica'); pega(x, 'pocao'); assert.deepEqual(x.p.board.map(c => c.id).sort(), ['amiga_gotica', 'aparicao']);
});
test('Red Flag: Eu Consigo Mudar Ele, Bad Boy, Poeta, Casamento e Dragão Possessivo', () => {
  let x = base({ hand: ['mudar_ele', 'pocao'], mine: ['orc'] }); const a = x.m[0].atk, n = x.p.deck.length; x.usa('mudar_ele', [x.m[0].uid]); assert.equal(x.m[0].atk, a + 3); pega(x, 'pocao'); assert.equal(x.p.deck.length, n + 1); assert.equal(x.p.descartadas, 0);
  x = base({ mine: ['bad_boy'], foes: ['ogro'] }); x.f[0].hp = 9; x.f[0].atk = 1; B.attack(x.b, x.m[0].uid, x.f[0].uid); assert.equal(x.p.board.length, 0); assert.deepEqual(x.pilha(), ['bad_boy']); assert.ok(!x.p.diedThisTurn);
  x = base({ mine: ['bad_boy'], foes: ['ogro'] }); x.f[0].atk = 1; x.b.active = 'enemy'; B.attack(x.b, x.f[0].uid, x.m[0].uid); assert.equal(x.p.board.length, 0, 'também ao se defender');
  x = base({ mine: ['poeta_maldito'] }); const k = x.p.deck.length; B.endTurn(x.b); assert.equal(x.p.deck.length, k - 1); assert.equal(x.pilha().length, 1); assert.equal(x.p.descartadas, 0);
  x = base({ hand: ['casamento_relampago', 'ex_ghost', 'pocao'] }); x.usa('casamento_relampago'); assert.equal(x.p.hand.length, 3); assert.equal(x.p.board.length, 1); assert.equal(x.p.descartadas, 2);
  x = base({ hand: ['dragao_possessivo', 'pocao', 'orc'] }); x.usa('dragao_possessivo'); assert.equal(x.p.hand.length, 0); assert.ok(B.canAttack(x.b, x.p.board[0]));
});
test('Exposed: mexe na mão, no baralho e no descarte do inimigo', () => {
  const mao = (x, ...ids) => { x.e.hand = ids.map((id, i) => ({ uid: 900 + i, id })); }, lixo = (x, ...ids) => { x.e.discard = ids.map((id, i) => ({ uid: 950 + i, id })); };
  let x = base({ hand: ['print_vazado'] }); assert.ok(B.whyNotPlay(x.b, 'player', x.p.hand[0].uid)); mao(x, 'gosminha'); x.usa('print_vazado'); assert.deepEqual(x.mao(), ['gosminha']); assert.equal(x.e.hand.length, 0); assert.equal(x.e.discard.length, 1);
  x = base({ hand: ['fofoqueira'] }); lixo(x, 'gosminha', 'orc'); x.usa('fofoqueira'); pega(x, 'orc'); assert.deepEqual(x.pilha(), ['orc']); assert.deepEqual(x.e.discard.map(c => c.id), ['gosminha']);
  x = base({ hand: ['dossie'] }); lixo(x, 'orc'); assert.ok(B.whyNotPlay(x.b, 'player', x.p.hand[0].uid)); lixo(x, ...Array(20).fill('orc')); const hp = x.e.hp; x.usa('dossie', ['hero:enemy']); assert.equal(x.e.hp, hp - 6);
  x = base({ hand: ['agora_meu'] }); lixo(x, 'gosminha', 'pocao'); x.usa('agora_meu'); assert.equal(x.b.escolha.cartas.length, 1); pega(x, 'gosminha'); assert.equal(x.p.board[0].owner, 'player'); assert.equal(x.e.discard.length, 1);
  x = base({ hand: ['apedrejamento'] }); x.usa('apedrejamento'); B.endTurn(x.b); mao(x, 'orc'); x.e.board = []; let v = x.e.hp; B.endTurn(x.b); assert.equal(x.e.hand.length, 0); assert.equal(x.e.hp, v); B.endTurn(x.b); x.e.hand = []; B.endTurn(x.b); assert.equal(x.e.hp, v - 2);
  x = base({ mine: ['detetive'] }); B.endTurn(x.b); x.e.board = []; x.e.deck[0].id = 'orc'; B.endTurn(x.b); assert.equal(x.m[0].atk, 3); assert.equal(x.e.discard.at(-1).id, 'orc');
});
test('Especiais: Casa Assombrada, Ex Vampiro, Mais uma Vez, Rainha do Drama, Noiva e Baile', () => {
  let x = base({ hand: ['casa_assombrada', 'tres_manha'], pile: ['orc', 'orc', 'orc', 'orc'] }); x.usa('casa_assombrada'); x.usa('tres_manha'); assert.equal(x.b.escolha.cartas.length, 3); pega(x, 'orc'); assert.equal(B.getCost(x.b, 'player', x.p.hand[0]), Math.max(0, CARDS.orc.cost - 3)); B.endTurn(x.b); assert.equal(x.p.hand[0].menos, 2, 'o desconto fica');
  x = base({ mine: ['ex_vampiro'], hand: ['pocao', 'pocao'] }); x.m[0].hp = 0; resolveDeaths(x.b); pega(x, 'pocao'); assert.deepEqual(x.p.board.map(c => c.id), ['ex_vampiro']); assert.equal(x.p.board[0].hp, 2); x.p.board[0].hp = 0; resolveDeaths(x.b); assert.equal(x.p.board.length, 0); assert.equal(x.b.escolha, null, 'uma vez por luta');
  x = base({ mine: ['ex_vampiro'], hand: ['pocao'] }); x.b.active = 'enemy'; x.m[0].hp = 0; resolveDeaths(x.b); assert.equal(x.b.escolha, null, 'no turno do inimigo, sem janela'); assert.equal(x.p.board.length, 1); assert.equal(x.p.hand.length, 0);
  x = base({ hand: ['mais_uma_vez'], pile: ['orc', 'bff'] }); x.usa('mais_uma_vez'); pega(x, 'bff', 'orc'); assert.deepEqual(x.mao(), ['bff']); assert.deepEqual(x.pilha().sort(), ['bff', 'mais_uma_vez', 'orc', 'orc']);
  x = base({ hand: ['contatinho', 'contatinho', 'ex_ghost', 'ex_ghost'], mine: ['rainha_drama'], foes: [] }); x.usa('contatinho'); pega(x, 'contatinho'); assert.equal(x.e.maxHp - x.e.hp, 2);
  x = base({ hand: ['noiva_carnical'], pile: ['ex_ghost', 'crush_zumbi', 'ex_toxico'] }); x.usa('noiva_carnical'); assert.equal(x.b.escolha.cartas.length, 2); pega(x, 'ex_ghost', 'crush_zumbi'); assert.equal(x.p.board.length, 3);
  x = base({ hand: ['baile_mortos'], pile: ['ex_ghost', 'crush_zumbi', 'ex_toxico', 'bff', 'pocao'] }); x.usa('baile_mortos'); assert.equal(x.p.board.length, 3); assert.equal(x.b.escolha, null);
});
test('Passivas da E-Ghoul', () => {
  const com = (id, o) => { const x = base(o); x.p.passives = [id]; return x; }, luta = id => { const b = B.createBattle({ cls: 'eghoul', enemyId: 'slime', seed: 4, deck: CLASSES.eghoul.deck, passives: [id] }); B.mulligan(b, []); return b.sides.player; };
  const volta = p => { const x = com(p, { pile: ['orc', 'orc', 'orc'] }); x.p.passives.push('contatos_antigos'); x.p.turns = 1; B.endTurn(x.b); x.e.hand = []; B.endTurn(x.b); return x.p.hand.filter(c => c.id === 'orc').length; };
  assert.deepEqual([volta('mochila'), volta('lista_contatos')], [1, 2]);
  let x = base({ hand: ['pacote_petisco'] }); x.p.deck = [{ uid: 990, id: 'orc' }]; x.usa('pacote_petisco'); assert.deepEqual([x.mao(), x.pilha().filter(i => i === 'petisco').length], [['orc'], 2]);
  x = com('ultima_mensagem', { hand: ['contatinho', 'contatinho', 'contatinho'] }); x.usa('contatinho'); pega(x, 'contatinho'); assert.equal(x.e.maxHp - x.e.hp, 2);
  x = com('contato_emergencia', { hand: ['tres_manha', 'tres_manha'], pile: ['ogro', 'ogro'] }); x.usa('tres_manha'); pega(x, 'ogro'); assert.equal(x.p.hand.at(-1).menos, 2); x.usa('tres_manha'); pega(x, 'ogro'); assert.equal(x.p.hand.at(-1).menos, undefined);
  x = com('figurinha', { hand: ['contatinho', 'story_apagado', 'orc', 'pocao'] }); x.p.hp = 5; x.usa('contatinho'); pega(x, 'pocao'); assert.equal(x.p.hp, 5); x.usa('story_apagado'); pega(x, 'orc'); assert.equal(x.p.hp, 6);
  x = com('dessa_vez', { hand: ['liga_ex'], pile: ['ex_ghost', 'ex_ghost'] }); x.usa('liga_ex'); pega(x, 'ex_ghost', 'ex_ghost'); assert.deepEqual(x.p.board.map(c => c.atk).sort(), [2, 4]);
  x = com('barriga_cheia', { pile: ['orc', 'orc', 'orc'] }); x.p.hp = 5; for (let i = 0; i < 2; i++) removePile(x.b, 'player', [x.p.discard[0].uid]); assert.equal(x.p.hp, 7); x.p.turns += 2; removePile(x.b, 'player', [x.p.discard[0].uid]); assert.equal(x.p.hp, 9);
  assert.equal(luta('fantasma_grudento').board[0].id, 'fantasminha'); assert.equal(luta('osso_enterrado').discard[0].id, 'cachorrinho'); const p = luta('contato_fixado'); assert.equal(p.discard.length, 1); assert.equal(CARDS[p.discard[0].id].type, 'criatura');
});
test('Poderes alternativos e o que os libera', () => {
  let x = base({ hand: ['orc'] }); x.b.poder = 'ghosting'; x.p.power.progress = 2; assert.equal(B.whyNotPower(x.b), ''); B.usePower(x.b); pega(x, 'orc'); assert.equal(x.p.hand.length, 1); assert.equal(x.p.power.cooldown, 2);
  x = base({}); x.b.poder = 'soltar_furao'; x.p.power.progress = 3; B.usePower(x.b); assert.deepEqual(x.pilha(), ['furao']); removePile(x.b, 'player', [x.p.discard[0].uid]); assert.equal(x.p.board[0].id, 'furao');
  x = base({ hand: ['contatinho', 'orc', 'saudade'], pile: ['crush_zumbi'] }); x.b.record = true; x.b.events = []; x.usa('contatinho'); pega(x, 'orc'); x.usa('saudade'); pega(x, 'crush_zumbi'); const f = fichaNova(), l = contaNova(); for (const ev of x.b.events) olha(l, ev, f); assert.equal(f.soma['descartes.eghoul'], 1); assert.equal(f.soma['doDescarte.eghoul'], 1);
});
test('Nas mãos do inimigo, nenhuma carta dela abre escolha para o jogador, e a luta anda', () => {
  for (const id of Object.keys(CARDS).filter(k => CARDS[k].special === 'eghoul' || CARDS[k].arch in CLASSES.eghoul.archetypes)) {
    const x = base({ mine: ['cavaleiro', 'orc'], foes: ['ogro'] }); x.b.active = 'enemy'; x.e.mana = 9; x.e.discard = ['orc', 'crush_zumbi', 'ex_ghost'].map((k, i) => ({ uid: 900 + i, id: k })); x.p.discard = ['orc', 'cavaleiro', 'orc', 'orc'].map((k, i) => ({ uid: 920 + i, id: k })); x.p.hand = [{ uid: 940, id: 'bloqueado' }]; x.e.hand = [{ uid: 901.5, id }, { uid: 903.5, id: 'orc' }];
    const alvo = { aliada: x.f[0].uid, inimiga: x.m[0].uid, criatura: x.m[0].uid, inimigo: x.m[0].uid }; B.playCard(x.b, 'enemy', 901.5, { targets: (CARDS[id].target || []).map(k => alvo[k]) }); assert.equal(x.b.escolha, null, id); B.endTurn(x.b); if (!x.b.winner) assert.equal(x.b.active, 'player', id);
  }
});
