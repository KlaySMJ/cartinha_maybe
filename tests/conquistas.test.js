import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS } from '../src/data/cards/index.js';
import { CATEGORIAS, CONQUISTAS, TIPOS } from '../src/data/conquistas.js';
import { ENEMIES } from '../src/data/enemies/index.js';
import { attack, createBattle, endTurn, heroAttack, mulligan, playCard } from '../src/engine/battle/index.js';
import { draw } from '../src/engine/battle/effects.js';
import { newCreature } from '../src/engine/battle/state.js';
import { confere, contaNova, fichaNova, olha, registra } from '../src/engine/conquistas.js';
import { newRun } from '../src/engine/run/index.js';

// Uma luta que registra eventos, com a mesa e a mão escolhidas. inimigo nunca joga: os turnos dele só passam.
function luta({ cls = 'cacador', enemyId = 'lobo', mao = [], meus = [], deles = [], vida, chefe, mana = 7 } = {}) {
  const b = createBattle({ deck: Array(12).fill('cavaleiro'), cls, enemyId, seed: 3, record: true }), { player: p, enemy: e } = b.sides;
  mulligan(b, []);
  p.hand = mao.map(id => ({ uid: b.nextUid++, id })); p.mana = p.maxMana = mana; p.board = []; e.board = []; e.hand = []; if (vida) p.hp = vida; if (chefe) e.hp = chefe;
  for (const [lado, ids] of [['player', meus], ['enemy', deles]]) ids.forEach((id, i) => { const c = newCreature({ uid: b.nextUid++, id }, lado); c.slot = i; c.sick = false; b.sides[lado].board.push(c); });
  const f = fichaNova(), l = contaNova(), run = Object.assign(newRun(1, cls), { marcas: {} });
  const ve = () => { for (const ev of b.events.splice(0)) olha(l, ev, f); };
  const pega = (extra = {}) => { ve(); return confere(f, { l, run, b, ...extra }); };
  return { b, p, e, f, l, run, ve, pega, joga: (i, o) => playCard(b, 'player', p.hand[i].uid, o), passa: () => { endTurn(b); endTurn(b); } };
}

test('Dados: categorias, prêmios e textos completos, sem prêmio repetido', () => {
  const premios = new Set();
  for (const [id, c] of Object.entries(CONQUISTAS)) {
    assert.ok(c.cat in CATEGORIAS && (c.premio ? c.premio.tipo in TIPOS : c.grupo && c.grau < c.de) && c.nome && c.texto && c.req, id);
    assert.ok(['luta', 'venceu', 'run', 'ficha'].includes(c.quando) && (c.meta ? c.valor : c.ok), id);
    if (c.premio) { assert.ok(!premios.has(c.premio.tipo + c.premio.nome), id); premios.add(c.premio.tipo + c.premio.nome); }
    assert.ok(!CARDS[id]?.descoberta && !id.startsWith('poder:'), id); // o aviso usa o id para saber o que é
    if (c.grau > 1) assert.ok(c.meta > CONQUISTAS[c.grupo + (c.grau - 1)].meta, id);
  }
  assert.equal(CONQUISTAS.retratos.meta, Object.keys(ENEMIES).length);
});

test('Primeira vitória: conta uma vez só, e a luta perdida não conta', () => {
  const t = luta({ meus: ['orc'], chefe: 3 });
  assert.ok(!t.pega().includes('primeiro'));
  attack(t.b, t.p.board[0].uid, 'hero:enemy');
  assert.equal(t.b.winner, 'player');
  assert.ok(t.pega({ venceu: true }).includes('primeiro'));
  assert.deepEqual(t.pega({ venceu: true }), []);
});

test('Uniforme Limpo pede rodada 4 e nenhum dano no herói', () => {
  for (const [round, dano, sai] of [[4, false, true], [3, false, false], [4, true, false]]) {
    const t = luta(); t.run.round = round; t.ve(); t.l.perdeu = dano;
    assert.equal(t.pega({ venceu: true }).includes('limpo'), sai);
  }
});

test('Faxina Geral e Justa Causa: três mortes no mesmo turno', () => {
  const t = luta({ mao: ['botao'], meus: ['substituto', 'substituto', 'substituto'], deles: ['filhote', 'filhote', 'filhote'] });
  t.ve(); t.joga(0);
  const n = t.pega(); assert.ok(n.includes('faxina') && n.includes('justa'));
  const u = luta({ mao: ['botao'], meus: ['substituto', 'substituto'], deles: ['filhote', 'filhote'] });
  u.ve(); u.joga(0); const m = u.pega(); assert.ok(!m.includes('faxina') && !m.includes('justa'));
});

test('Golpe final: Pombo vale só se o último dano foi do ataque dele; Quebrou o Galho conta os recomeços do baralho', () => {
  const t = luta({ meus: ['pombo_ficha'], chefe: 1 }); t.ve(); attack(t.b, t.p.board[0].uid, 'hero:enemy'); assert.ok(t.pega({ venceu: true }).includes('pombo'));
  for (const n of [1, 2]) {
    const u = luta({ cls: 'hacker', mao: ['ping'], chefe: 3 }); for (let i = 0; i < n; i++) { u.p.deck = []; u.p.hand = u.p.hand.slice(0, 1); u.p.discard = [{ uid: 900 + i, id: 'cavaleiro' }]; draw(u.b, 'player'); } u.ve();
    u.joga(0, { targets: ['hero:enemy'] }); assert.equal(u.b.winner, 'player'); assert.equal(u.pega({ venceu: true }).includes('galho'), n === 2);
  }
});

test('Um Golpe, Um Monólogo conta o golpe da arma, e Troco a Mais soma o turno', () => {
  const t = luta({ cls: 'shinobi', mao: ['katana'], chefe: 40 }); t.ve(); t.joga(0); t.p.weapon.atk = 15;
  heroAttack(t.b, 'hero:enemy');
  const n = t.pega(); assert.ok(n.includes('monologo') && !n.includes('troco'));
  assert.equal(t.l.maxDano, 15);
});

test('Podia Ser um E-mail: três turnos parados seguidos e vitória', () => {
  const t = luta({ mao: ['cavaleiro'] }); t.passa(); t.passa(); t.ve(); assert.equal(t.l.maxParado, 2);
  t.joga(t.p.hand.findIndex(c => c.id === 'cavaleiro')); t.passa(); t.ve(); assert.equal(t.l.maxParado, 2);
  t.passa(); t.passa(); t.passa(); t.ve(); assert.equal(t.l.maxParado, 3);
  assert.ok(t.pega({ venceu: true }).includes('email'));
});

test('Tela Azul no Dragão no Meio da Frase', () => {
  const t = luta({ cls: 'hacker', enemyId: 'blabla', mao: ['telaazul'], deles: ['dragao_frase', 'papagaio'] }); t.ve();
  t.joga(0, { targets: [t.e.board[0].uid] }); assert.ok(t.pega().includes('reiniciar'));
  const u = luta({ cls: 'hacker', enemyId: 'blabla', mao: ['telaazul'], deles: ['dragao_frase', 'papagaio'] }); u.ve();
  u.joga(0, { targets: [u.e.board[1].uid] }); assert.ok(!u.pega().includes('reiniciar'));
});

test('Chefes: cada secreta e desafio vale só contra o chefe certo', () => {
  const de = (enemyId, muda = () => {}) => { const t = luta({ enemyId }); t.ve(); muda(t.l); return t.pega({ venceu: true }); };
  assert.ok(de('cobra').includes('barril')); assert.ok(!de('cobra', l => { l.barril = true; }).includes('barril'));
  assert.ok(de('blabla').includes('ouvinte')); assert.ok(!de('blabla', l => { l.maxCartas = 3; }).includes('ouvinte'));
  assert.ok(de('ratos').includes('dedetizacao')); assert.ok(de('silverpawn').includes('cancelado'));
  assert.ok(!de('silverpawn', l => { l.bis = true; }).includes('cancelado'));
  const o = de('lobo'); for (const id of ['barril', 'ouvinte', 'dedetizacao', 'cancelado', 'lobos']) assert.ok(!o.includes(id));
});

test('Ficha: cartas jogadas sem repetir, chefes vencidos e classes', () => {
  const t = luta({ mao: ['cavaleiro', 'cavaleiro'] }); t.ve(); t.joga(0); t.joga(0); t.ve();
  assert.deepEqual(t.f.cartas, ['cavaleiro']);
  t.f.cartas = Object.keys(CARDS).slice(0, 100); assert.ok(t.pega().includes('cem'));
  for (const cls of ['cacador', 'shinobi', 'hacker', 'eghoul']) registra(t.f, { cls, stage: 'pacote', deck: [], stats: [{ enemyId: 'silverpawn', won: true }, { enemyId: 'lobo', won: false }] });
  assert.deepEqual(t.f.venceu, { silverpawn: ['cacador', 'shinobi', 'hacker', 'eghoul'] });
  assert.ok(t.pega().includes('tresbis'));
});

test('Fim da run: marcas de poder e moedas, tamanho do baralho e turnos', () => {
  const fim = (muda = {}) => { const t = luta(); Object.assign(t.run, { stage: 'vitoria', round: 10, deck: Array(20).fill('cavaleiro'), stats: Array(10).fill({ enemyId: 'lobo', won: true, turns: 6 }) }, muda); registra(t.f, t.run); return t.pega({ venceu: true, fimDaRun: true }); };
  for (const id of ['cumprido', 'enxuta', 'basico', 'expresso', 'bolso', 'muquirana', 'experiencia']) assert.ok(fim().includes(id), id);
  assert.ok(!fim({ marcas: { poder: true } }).includes('bolso')); assert.ok(!fim({ marcas: { gastou: true } }).includes('muquirana'));
  const velha = fim({ marcas: undefined }); assert.ok(!velha.includes('bolso') && !velha.includes('muquirana')); // run começada antes das conquistas: não dá para saber
  assert.ok(!fim({ deck: [...Array(20).fill('cavaleiro'), 'trex'] }).includes('enxuta')); assert.ok(!fim({ deck: ['fenix'] }).includes('basico'));
});
