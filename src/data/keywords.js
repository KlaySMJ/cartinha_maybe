// Catálogo único das palavras-chave: cartas, passivas, inspeção, dicas e Compêndio leem daqui.
// texto: a explicação. forma: como a palavra aparece nos textos (sem isso, é a própria palavra). cond: é uma condição de ativação, e não uma palavra-chave; no texto, vem com dois-pontos.
// O nome das que são verbo fica no infinitivo; a carta usa a forma dela ("Cale uma criatura"). O desenho de cada uma fica em src/ui/palavras.js.
export const PALAVRAS = {
  Investida: { texto: 'Pode atacar no turno em que entra.' },
  Esquivo: { texto: 'Pode atacar o herói mesmo com criaturas inimigas em campo.' },
  Atropelar: { texto: 'Ao atacar uma criatura, o dano que sobra atinge o herói inimigo.' },
  Tributo: { texto: 'Para jogar, sacrifique essa quantidade de criaturas suas. Isso conta como morte.' },
  Oferenda: { texto: 'Ativa quando a criatura é sacrificada, e você também compra 1 carta. Uma vez por turno, você pode sacrificar de graça uma criatura com Oferenda. Tributar também ativa.' },
  Veneno: { texto: 'No fim do turno do oponente dela, a criatura sofre esse dano. Depois, o Veneno diminui 1. Vários venenos se somam.' },
  Fumaça: { texto: 'Cada carga anula o próximo dano que seu herói receberia. Máximo de 3.' },
  Arremesso: { forma: '[Aa]rremess(?:os?|e)', texto: 'Gasta 1 de durabilidade da sua arma e causa o ataque dela, sem levar dano de volta. Sem arma, causa 1.' },
  Capturar: { forma: '[Cc]aptur(?:ar|adas?|ou|e|a)', texto: 'A criatura inimiga sai de campo sem morrer, e uma cópia dela, com a vida cheia, vai para a sua mão até o fim da luta, custando 1 a mais. Com a mão cheia, a cópia se perde.' },
  Calar: { forma: 'Calar|Cale|calada', texto: 'A criatura perde os efeitos escritos na carta até sair de campo. Ficam só o ataque e a vida.' },
  Inverter: { forma: 'Inverter|[Ii]nvert[ae]', texto: 'Troca o ataque pela vida. A vida nunca fica abaixo de 1. Bônus de equipamento e de campo ficam por cima.' },
  Maldição: { forma: 'Maldição(?=:)', texto: 'Equipamento que você prende a uma criatura inimiga. A mesma maldição não acumula: a nova toma o lugar da igual. Maldições diferentes somam.' },
  'Ao entrar': { cond: true, texto: 'Ativa quando a criatura é jogada da mão. Não ativa se outra carta a invocar.' },
  'Ao morrer': { cond: true, texto: 'Ativa quando a criatura morre, inclusive por tributo.' },
  'Em campo': { cond: true, texto: 'Vale enquanto a criatura estiver viva na mesa.' },
};
const formaDe = k => PALAVRAS[k].forma ?? (PALAVRAS[k].cond ? k + '(?=:)' : k);
const NOMES = Object.keys(PALAVRAS), LIMITE = ['(?<![\\p{L}])(?:', ')(?![\\p{L}])'];
const TODAS = new RegExp(LIMITE[0] + NOMES.map(k => `(${formaDe(k)})`).join('|') + LIMITE[1], 'gu');
// Troca cada termo do texto pelo que f(trecho, nome) devolver.
export const trocaPalavras = (t, f) => t.replace(TODAS, (m, ...g) => f(m, NOMES[g.findIndex((x, i) => i < NOMES.length && x !== undefined)]));
// Termos que aparecem no texto, na ordem do catálogo.
export const palavrasDe = t => { const s = new Set(); trocaPalavras(t, (m, k) => { s.add(k); return m; }); return NOMES.filter(k => s.has(k)); };
