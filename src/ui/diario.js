// Histórico da luta: transforma os eventos do motor em frases, por turno. Só lê os eventos, não muda a luta.
// Regra: nada que o jogador não possa saber. Carta que entra na mão do inimigo não tem nome, e passiva secreta só aparece depois de se revelar.
import { CARDS } from '../data/cards/index.js';
import { PASSIVES } from '../data/passives/index.js';

const MAX = 400; // linhas guardadas; as mais antigas saem primeiro
const nomeDe = (snap, t) => {
  if (typeof t === 'string') return t === 'hero:player' ? 'Você' : snap.sides.enemy.name;
  for (const s of ['player', 'enemy']) for (const l of [snap.sides[s].board, snap.sides[s].discard]) { const c = l.find(x => x.uid === t); if (c) return CARDS[c.id].name; }
  return 'Criatura';
};
const alvo = (snap, t) => (t === 'hero:player' ? 'você' : nomeDe(snap, t));
const cartas = n => `${n} ${n > 1 ? 'cartas' : 'carta'}`;
const contra = (snap, l) => (l?.length ? ` em ${l.map(t => alvo(snap, t)).join(' e ')}` : '');

// Frase de um evento, ou '' para o que é só animação. soma: eventos seguidos com a mesma chave viram uma linha só.
function frase(ev) {
  const S = ev.snap.sides, quem = s => (s === 'player' ? 'Você' : S.enemy.name);
  switch (ev.t) {
    case 'play': return { x: `${quem(ev.side)} jogou ${CARDS[ev.id].name}${contra(ev.snap, ev.targets)}.`, forte: true };
    case 'cast': return { x: `${quem(ev.side)} lançou ${CARDS[ev.id].name}${contra(ev.snap, ev.targets)}.`, forte: true };
    case 'power': return { x: ev.text, forte: true };
    case 'draw': {
      if (ev.side === 'enemy') return { soma: 'recebe', n: 1, faz: n => `${S.enemy.name} recebeu ${cartas(n)}.` };
      if (ev.de !== 'baralho' || ev.text) return { x: ev.text };
      const c = S.player.hand.find(x => x.uid === ev.uid); return c ? { soma: 'compra', nome: CARDS[c.id].name, faz: (n, l) => `Você comprou ${l.join(', ')}.` } : '';
    }
    case 'damage': { const h = ev.hits.filter(x => x.n > 0); return h.length ? { x: h.map(x => `${nomeDe(ev.snap, x.target)}: −${x.n} de vida`).join('. ') + '.' } : ''; }
    case 'buff': return /^\+|^[A-Za-zÀ-ú ]+$/.test(ev.text2 || '') ? { x: `${nomeDe(ev.snap, ev.target)}: ${ev.text2}.` } : '';
    case 'venom': return { x: `O Veneno agiu em ${nomeDe(ev.snap, ev.target)}.` };
    case 'summon': case 'field': case 'arrow': case 'paw': case 'deal': case 'end': return ev.text ? { x: ev.text } : '';
    case 'turn': return ''; // o turno já é o título
    case 'shuffle': return ev.n ? { x: `${cartas(ev.n)} ${ev.n > 1 ? 'entraram' : 'entrou'} no baralho ${ev.side === 'player' ? 'seu' : 'dele'}.` } : '';
    case 'banner': return { x: ev.text || ev.text2 };
    default: return ev.text ? { x: ev.text } : '';
  }
}

export function novoDiario(salvo) {
  const linhas = salvo?.linhas ?? []; let ativou = salvo?.ativou ?? null, aberto = null; // aberto: a última linha, enquanto ainda pode somar
  let vistas = linhas.length, total = linhas.length;
  const poe = l => { linhas.push(l); total++; if (linhas.length > MAX) linhas.shift(); };
  return {
    // Anota um evento. Fica escondido até a animação dele acontecer (mostrou).
    anota(ev) {
      const { snap } = ev, turno = snap.active === 'enemy' ? -snap.sides.enemy.turns : snap.sides.player.turns, agora = {};
      for (const s of ['player', 'enemy']) for (const [id, n] of Object.entries(snap.sides[s].ativou || {})) { agora[s + id] = n; if (ativou && n > (ativou[s + id] || 0) && PASSIVES[id] && !(PASSIVES[id].secret && !snap.sides.enemy.once.rise)) { poe({ t: turno, x: `Passiva: ${PASSIVES[id].name}.`, p: 1 }); aberto = null; } }
      ativou = agora; const f = frase(ev);
      if (f?.soma) {
        if (aberto?.soma === f.soma && aberto.t === turno) { aberto.n++; if (f.nome) aberto.nomes.push(f.nome); aberto.linha.x = f.faz(aberto.n, aberto.nomes); }
        else { const linha = { t: turno }; aberto = { soma: f.soma, t: turno, n: 1, nomes: f.nome ? [f.nome] : [], linha }; linha.x = f.faz(1, aberto.nomes); poe(linha); }
      } else if (f?.x) { poe({ t: turno, x: f.x, ...(f.forte && { f: 1 }) }); aberto = null; }
      ev.ate = total;
    },
    mostrou(ev) { if (ev.ate > vistas) { vistas = ev.ate; return true; } return false; },
    tudo() { vistas = total; },
    // Só o que já apareceu na mesa.
    linhas: () => linhas.slice(0, Math.max(0, linhas.length - (total - vistas))),
    salvo: () => ({ linhas, ativou }),
  };
}
// t: turno do jogador, ou o do chefe com sinal trocado.
export function desenhaDiario(linhas, chefe) {
  if (!linhas.length) return '<p>Nada aconteceu ainda.</p>';
  let h = '', t = null; for (const l of linhas) { if (l.t !== t) { t = l.t; h += `<h3 class="${t < 0 ? 'dele' : ''}">${t < 0 ? `${chefe}, turno ${-t}` : t ? `Seu turno ${t}` : 'Começo da luta'}</h3>`; } h += `<p class="${l.f ? 'forte' : l.p ? 'pas' : ''}">${l.x}</p>`; }
  return h;
}
