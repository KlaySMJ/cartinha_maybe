// Catálogo único das palavras-chave: cartas, passivas, inspeção, dicas e Compêndio leem daqui.
// texto: a explicação. forma: como a palavra aparece nos textos (sem isso, é a própria palavra). cond: é uma condição de ativação, e não uma palavra-chave; no texto, vem com dois-pontos.
// A chave é o nome interno, sempre em português. Nos outros idiomas, nome, forma e texto vêm do arquivo do idioma.
// O nome das que são verbo fica no infinitivo; a carta usa a forma dela ("Cale uma criatura"). O desenho de cada uma fica em src/ui/palavras.js.
import { idioma, TRADUCOES } from '../idiomas/index.js';

export const PALAVRAS = {
  Investida: { texto: 'Pode atacar no turno em que entra.' },
  Ímpeto: { texto: 'Pode atacar no turno em que entra e pode atacar o herói mesmo com criaturas inimigas em campo.' },
  Atropelar: { texto: 'Ao atacar uma criatura, o dano que sobra atinge o herói inimigo.' },
  Tributo: { texto: 'Para jogar, sacrifique essa quantidade de criaturas suas. Isso conta como morte.' },
  Oferenda: { texto: 'Ativa quando a criatura é sacrificada, e você também compra 1 carta. Uma vez por turno, você pode sacrificar de graça uma criatura com Oferenda. Tributar também ativa.' },
  Veneno: { texto: 'No fim do turno do oponente dela, a criatura sofre esse dano. Depois, o Veneno diminui 1. Vários venenos se somam. Em um herói, causa sempre 1 de dano por turno.' },
  Fumaça: { texto: 'Cada carga anula o próximo dano que seu herói receberia. Máximo de 3.' },
  Arremesso: { forma: '[Aa]rremess(?:os?|e)', texto: 'Gasta 1 de durabilidade da sua arma e causa o ataque dela, sem levar dano de volta. Sem arma, causa 1.' },
  Capturar: { forma: '[Cc]aptur(?:ar|adas?|ou|e|a)', texto: 'A criatura inimiga sai de campo sem morrer, e uma cópia dela, com a vida cheia, vai para a sua mão até o fim da luta, custando 1 a mais. Com a mão cheia, a cópia se perde.' },
  Recuar: { texto: 'Uma vez por turno, você pode devolver de graça para a mão uma criatura com Recuar. Ela custa 1 a menos na próxima vez que for jogada, mas perde bônus, dano e equipamentos.' },
  Rastrear: { forma: 'Rastrear|rastread[ao]s?', texto: 'Aparecem 3 criaturas do jogo, uma delas do chefe da luta, se houver. Escolha uma: uma cópia vai para a sua mão. Ela é uma criatura rastreada.' },
  Calar: { forma: 'Calar|Cale|calada', texto: 'A criatura perde os efeitos escritos na carta até sair de campo. Ficam só o ataque e a vida.' },
  Inverter: { forma: 'Inverter|[Ii]nvert[ae]', texto: 'Troca o ataque pela vida. A vida nunca fica abaixo de 1. Bônus de equipamento e de campo ficam por cima.' },
  Maldição: { forma: 'Maldição(?=:)', texto: 'Equipamento que você prende a uma criatura inimiga. A mesma maldição não acumula: a nova toma o lugar da igual. Maldições diferentes somam.' },
  Descartar: { forma: '[Dd]escart(?:a[rm]?|ou|adas?|e(?= (?:até )?\\d| (?:a )?sua ))', texto: 'Uma carta da sua mão vai para o descarte por efeito de outra. Aparecem 3 cartas sorteadas da sua mão, e você escolhe. Usar uma magia ou perder uma criatura não conta.' },
  Revirar: { forma: 'Revirar|Revirada', texto: 'Aparecem 3 cartas sorteadas do seu descarte. Escolha uma: ela vai para a sua mão.' },
  'Do Além': { texto: 'Quando o baralho acaba e as cartas do descarte voltam para ele, esta continua no descarte. Outros efeitos também não a embaralham de volta.' },
  'Ao entrar': { cond: true, texto: 'Ativa quando a criatura é jogada da mão. Não ativa se outra carta a invocar.' },
  'Ao morrer': { cond: true, texto: 'Ativa quando a criatura morre, inclusive por tributo.' },
  'Ao descartar': { cond: true, texto: 'Ativa quando a carta é descartada da sua mão por um efeito.' },
  'Em campo': { cond: true, texto: 'Vale enquanto a criatura estiver viva na mesa.' },
};
const NOMES = Object.keys(PALAVRAS), LIMITE = ['(?<![\\p{L}])(?:', ')(?![\\p{L}])'];
// Procura de todos os termos em um idioma. Também serve à conferência das traduções.
export const buscaPalavras = l => new RegExp(LIMITE[0] + NOMES.map(k => { const P = TRADUCOES[l]?.palavras[k] ?? PALAVRAS[k], n = P.nome ?? k; return `(${P.forma ?? (PALAVRAS[k].cond ? n + '(?=:)' : n)})`; }).join('|') + LIMITE[1], 'gu');
const TODAS = buscaPalavras(idioma);
if (TRADUCOES[idioma]) for (const k of NOMES) Object.assign(PALAVRAS[k], TRADUCOES[idioma].palavras[k]);
// O nome que aparece na tela.
export const nomePalavra = k => PALAVRAS[k]?.nome ?? k;
// Troca cada termo do texto pelo que f(trecho, nome) devolver.
export const trocaPalavras = (t, f, busca = TODAS) => t.replace(busca, (m, ...g) => f(m, NOMES[g.findIndex((x, i) => i < NOMES.length && x !== undefined)]));
// Termos que aparecem no texto, na ordem do catálogo.
export const palavrasDe = (t, busca) => { const s = new Set(); trocaPalavras(t, (m, k) => { s.add(k); return m; }, busca); return NOMES.filter(k => s.has(k)); };
