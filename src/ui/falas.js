// Falas dos chefes, aprovadas por K (docs/fase-4-proposta.md, seção 1). Só decide o que dizer: o balão é do main.js, e a luta nunca espera por ele.
// O nome de cada fala é "chefe_momento" (silverpawn_metade), para receber uma voz gravada depois.
import { t } from '../idiomas/index.js';

const tres = (comeco, metade, derrota) => ({ comeco, metade, derrota });
export const FALAS_CHEFES = {
  silverpawn: { ...tres(t('Boa noite, porão!'), t('Agora vem o solo.'), t('Isso ficou gravado?')), habilidade: t('Essa é com a pata esquerda.'), ganhando: t('Tá pedindo bis?'), perdendo: t('Meu empresário vai ligar.'), atoa: t('Alguém viu meu baixista?') },
  medusa: { ...tres(t('Fala baixo. Por favor.'), t('Ok. Agora acordei.'), t('Finalmente. Silêncio.')), habilidade: t('Quem mexeu na cortina?'), ganhando: t('Viu? Silêncio resolve.'), perdendo: t('Eu devia ter ficado na cama.'), atoa: t('Tem água nessa caverna?') },
  // Rodolf é sério. A metade dele é a coroa que racha, e a derrota vem antes de ele levantar. O javali não fala.
  rodolf: { ...tres(t('Ajoelhe-se.'), t('Esta coroa custou mais que o seu sangue.'), t('O rei não cai.')), habilidade: t('Isto agora é meu.'), ganhando: t('Era só isso?'), perdendo: t('Ainda estou de pé.'), atoa: t('Continue. Quero ver até onde vai.') },
  // Rei mandão. Frases de K, como as do Lobo.
  ratos: { ...tres(t('Intrusos? No meu reino? Guardas!'), t('Parem esse tumulto. AGORA!'), t('NÃOOO! MEU TRONO!')), ganhando: t('Ajoelhe-se, criatura imunda!'), perdendo: t('Onde estão os guardas?'), atoa: t('Estou com fome. Será que o jantar está pronto?') },
  // Emo.
  lobo: { ...tres(t('Não é só um momento!'), t('A dor é... dolorosa?'), t('Eu já estava morto... por dentro.')), ganhando: t('Nem vencer me alegra...'), perdendo: t('Não sinto nada...'), atoa: t('Gostou da minha franja? Não que eu me importe.') },
  // Só sabe dizer "blub": a graça é a entonação. Aprovado por K.
  slime: { ...tres(t('Blub.'), t('Blub?!'), t('Bl...')), ganhando: t('Blub blub blub!'), perdendo: t('Blub... blub...'), atoa: t('Blub?') },
  goblins: tres(t('Dívida? Que dívida?'), t('Dá pra parcelar?'), t('Põe na conta.')),
  esqueletos: tres(t('A festa é até o sol nascer.'), t('Quem pegou minha perna?'), t('Tô morto. De novo.')),
  cogumelo: tres(t('Cheira. Pode cheirar.'), t('Não era pra lavar!'), t('Eu era orgânico.')),
  bruxa: tres(t('Intimação? Quarta gaveta.'), t('Agora eu fiquei ofendida.'), t('Falem com meu gato.')),
  troll: tres(t('Tem trocado?'), t('O pedágio subiu.'), t('Pode passar.')),
  // "Chad" de academia.
  alfa: { ...tres(t('E aí, beta. Bora treinar?'), t('Relaxa. Isso é só aquecimento.'), t('Perdi? Era dia de descanso.')), habilidade: t('Matilha, foco no shape!'), ganhando: t('Sem dor, sem ganho. A dor é sua.'), perdendo: t('Cadê meu whey?'), atoa: t('Eu acordo às 4 da manhã. E você?') },
  mimico: tres(t('Sou um baú.'), t('Um baú bravo.'), t('Tá. Não era um baú.')),
  disco: tres(t('Viemos pelas vacas.'), t('Isso não estava no manual.'), t('Uma estrela para este planeta.')),
  vampiro: tres(t('Alguém tem protetor?'), t('Quem fechou o guarda-sol?'), t('Eu devia ter vindo à noite.')),
  flautista: tres(t('Essa é inédita.'), t('Vou aumentar o volume.'), t('Vocês não entendem de arte.')),
  semcabeca: tres(t('Alguém viu minha cabeça?'), t('Estou perdendo a cabeça!'), t('Achei. Tarde demais.')),
  paladino: tres(t('Esse é meu melhor ângulo.'), t('No rosto, não!'), t('Pelo menos caí bonito.')),
  feiticeira: tres(t('Essa varinha. Não, essa.'), t('As duas. Pronto.'), t('Eu sabia que era a outra.')),
  arqueira: tres(t('Quem está aí?'), t('Acertei? Alguém confirma?'), t('Aquilo era uma árvore?')),
  lince: tres(t('Quantos vasos!'), t('Ainda sobrou um vaso.'), t('Quem vai limpar isso?')),
  cobra: tres(t('Sou um barril.'), t('Barril ferido. Preciso de apoio.'), t('Missão encerrada.')),
  contrario: tres(t('O que foi? Nunca viu?'), t('Fala isso na minha cara. Qual delas?'), t('Fui de costas.')),
  blabla: tres(t('Tá, já entendi.'), t('Resume.'), t('Blá, blá, perdi.')),
};
// Pensamento, e não fala: letra miúda e bolinhas no lugar do bico.
const PENSA = new Set(['ratos_atoa']);
// Estes não esperam o intervalo de 2 turnos.
const SEMPRE = ['comeco', 'metade', 'derrota'], CHANCE = { habilidade: 1 / 3, atoa: .08 }, INTERVALO = 2, MUITO = .4;

// O que o chefe já disse nesta luta. Luta retomada: ele não repete o começo, nem a metade se já passou dela.
export function novaConversa(chefe, retomada) {
  const c = { chefe, ditas: new Set(), turno: -INTERVALO }; if (!retomada) return c;
  const e = retomada.sides.enemy; c.ditas.add('comeco'); if (e.hp <= e.maxHp / 2 || e.fase) c.ditas.add('metade'); if (e.once.rise) c.muda = true; return c;
}
// Devolve { id, texto } se o chefe fala agora, ou nada. Cada momento só fala uma vez por luta, e por isso nenhuma frase se repete.
export function fala(c, momento, turno, sorte = Math.random) {
  const texto = FALAS_CHEFES[c.chefe]?.[momento]; if (!texto || c.muda || c.ditas.has(momento)) return;
  if (!SEMPRE.includes(momento) && turno - c.turno < INTERVALO || momento === 'atoa' && turno <= 2 || sorte() >= (CHANCE[momento] ?? 1)) return;
  c.ditas.add(momento); c.turno = turno; const id = `${c.chefe}_${momento}`; return { id, texto, pensa: PENSA.has(id) };
}
// O que um acontecimento da luta dá para comentar, do mais importante ao menos. `foto` é a luta logo depois dele.
export function motivos(ev, foto) {
  const { enemy: e, player: p } = foto.sides, l = [], rei = foto.enemyId === 'rodolf'; if (e.hp <= 0 && ev.t !== 'fall') return l;
  if (ev.t === 'fall') return ['derrota'];
  if (rei ? ev.t === 'crown' : e.hp <= e.maxHp / 2) l.push('metade');
  if (ev.t === 'turn' && ev.side === 'player') { const d = e.hp / e.maxHp - p.hp / p.maxHp; if (d >= MUITO) l.push('ganhando'); if (d <= -MUITO) l.push('perdendo'); l.push('atoa'); }
  return l;
}
