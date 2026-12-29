// Conquistas: o que pedem, o que dão e quando valem. Nenhum prêmio muda a força do jogador.
// ok(x): x.l é a conta da luta (engine/conquistas.js), x.f a ficha salva, x.run a run.
//   quando: 'luta' vale a qualquer momento da luta; 'venceu', só ao vencer uma luta; 'run', só ao vencer a run; 'ficha', depende do que está salvo.
// valor(f) e meta: as que contam de pouco em pouco; a tela mostra a barra e ok é dispensado.
// grupo e grau: conquista progressiva, com vários patamares. A tela junta o grupo num cartão só; premio é opcional e vem no último grau.
// Os textos são traduzidos em src/idiomas/aplica.js, menos nome e req das progressivas, que são montados aqui.
// secreta: aparece como "???" até ser feita.
import { local, t } from '../idiomas/index.js';
import { CARDS } from './cards/index.js';
import { CLASSES } from './classes/index.js';
import { ENEMIES } from './enemies/index.js';

const classes = Object.keys(CLASSES), chefes = Object.keys(ENEMIES);
const especiais = cls => Object.keys(CARDS).filter(id => CARDS[id].special === cls && !CARDS[id].descoberta);
const classesQue = (f, id) => classes.filter(c => f.venceu[id]?.includes(c)).length;

export const CATEGORIAS = { combate: 'Combate', numeros: 'Estatísticas', carreira: 'Carreira', progresso: 'Progressão', colecao: 'Coleção', dificil: 'Difíceis', secreta: 'Secretas', classe: 'Personagens' };

// Prêmios. titulo: aparece na placa do herói. verso: a pilha do baralho e as costas das cartas compradas. moldura: a placa do herói e a borda das cartas de criatura. sineta: a cor dela.
const titulo = nome => ({ tipo: 'titulo', nome });
const verso = (nome, a, b, d) => ({ tipo: 'verso', nome, cor: [a, b], d });
const moldura = (nome, fundo, letra = '#1a1020') => ({ tipo: 'moldura', nome, cor: [fundo, letra] });
// som da sineta: [nome do som, tom, força]. Sem ele, toca o de sempre.
const sineta = (nome, a, b, botao, som) => ({ tipo: 'sineta', nome, cor: [a, b, botao], som });
export const TIPOS = { titulo: 'Título', verso: 'Verso', moldura: 'Moldura', sineta: 'Sineta' };

// Conquista progressiva: um objeto por patamar. req usa # no lugar da meta.
const ROMANO = ['I', 'II', 'III', 'IV'];
export const PROGRESSIVAS = []; // nomes e pedidos como foram escritos, para conferir as traduções
const graus = (cat, grupo, nome, req, valor, metas, textos, premio) => PROGRESSIVAS.push(nome, ...[req].flat()) && Object.fromEntries(metas.map((meta, i) => [`${grupo}${i + 1}`, { cat, grupo, grau: i + 1, de: metas.length, nome: `${t(nome)} ${ROMANO[i]}`, texto: textos[i], req: t(Array.isArray(req) ? req[i] : req).replace('#', meta.toLocaleString(local)), quando: 'ficha', meta, valor, premio: i === metas.length - 1 ? premio : undefined }]));
const rec = k => f => f.rec[k] || 0, soma = k => f => f.soma[k] || 0;

export const CONQUISTAS = {
  // ---------- combate ----------
  primeiro: { cat: 'combate', nome: 'Primeiro Serviço', texto: 'O balcão agora sabe o seu nome.', req: 'Vença 1 luta.', quando: 'venceu', ok: () => true, premio: titulo('Estagiário') },
  limpo: { cat: 'combate', nome: 'Uniforme Limpo', texto: 'Nem uma mancha. Suspeito.', req: 'Da rodada 4 em diante, vença uma luta sem perder vida.', quando: 'venceu', ok: x => x.run.round >= 4 && !x.l.perdeu, premio: verso('Avental Branco', '#c9cee2', '#f3f0e6', 'M7 3v5c0 4 10 4 10 0V3M5 9h14l2 12H3z') },
  fio: { cat: 'combate', nome: 'Por um Fio', texto: 'O fio também era emprestado.', req: 'Vença uma luta com 1 de vida.', quando: 'venceu', ok: x => x.vida === 1, premio: titulo('Ainda Respira') },
  troco: { cat: 'combate', nome: 'Troco a Mais', texto: 'Pediram uma lição. Você deu o curso.', req: 'Cause 20 de dano ou mais ao chefe em um turno.', quando: 'luta', ok: x => x.l.maxDano >= 20, premio: moldura('Rachada', 'repeating-linear-gradient(115deg,#c9c4d6 0 26px,#77708f 26px 30px)') },
  faxina: { cat: 'combate', nome: 'Faxina Geral', texto: 'Três de uma vez, e ainda varreu embaixo.', req: 'Destrua 3 criaturas inimigas no mesmo turno seu.', quando: 'luta', ok: x => x.l.maxDele >= 3, premio: sineta('Vassourada', '#7fc47a', '#4b8a52', '#a8673c', ['papel', .7, 1.8]) },
  virada: { cat: 'combate', nome: 'Virada de Mesa', texto: 'A mesa, no caso, era sua.', req: 'Vença depois de estar com 5 de vida ou menos contra 15 ou mais do chefe.', quando: 'venceu', ok: x => x.l.sufoco, premio: titulo('Teimosia Pura') },
  // ---------- progressão ----------
  experiencia: { cat: 'progresso', nome: 'Período de Experiência', texto: 'Metade do contrato. Metade da paciência.', req: 'Chegue à rodada 5.', quando: 'ficha', ok: x => x.f.rodada >= 5, premio: verso('Crachá', '#d99a2b', '#f4be3f', 'M4 5h16v15H4zM9 2h6v3H9zM8 16q4-5 8 0M12 8a2.5 2.5 0 1 0 .1 0') },
  cumprido: { cat: 'progresso', nome: 'Contrato Cumprido', texto: 'Dez serviços. Zero agradecimentos.', req: 'Vença 1 run.', quando: 'run', ok: () => true, premio: titulo('Veterano da Casa') },
  quadro: { cat: 'progresso', nome: 'Quadro Completo', texto: 'A folha de pagamento chorou.', req: 'Vença uma run com cada classe.', quando: 'ficha', meta: classes.length, valor: f => classes.filter(c => f.runs[c]).length, premio: verso('Folha de Pagamento', '#3b8f69', '#4fb286', 'M4 3h16v18H4zM7 8h10M7 12h10M7 16h6') },
  tresbis: { cat: 'progresso', nome: 'Bis em Três Vozes', texto: 'O urso já pede para você não voltar.', req: 'Vença o Silverpawn com cada classe.', quando: 'ficha', meta: classes.length, valor: f => classesQue(f, 'silverpawn'), premio: sineta('Acorde de Urso', '#ee7a9b', '#b8456a', '#2f2a55', ['inv_baixo', 1, 1.2]) },
  // ---------- coleção ----------
  cem: { cat: 'colecao', nome: 'Cem Currículos', texto: 'Ninguém leu, mas estão todos arquivados.', req: 'Jogue 100 cartas diferentes.', quando: 'ficha', meta: 100, valor: f => f.cartas.length, premio: verso('Arquivo Morto', '#5b5570', '#77708f', 'M3 5h7l2 3h9v12H3zM8 13h8') },
  vitrine: { cat: 'colecao', nome: 'Vitrine Particular', texto: 'Todas especiais. Todas exigentes.', req: 'Jogue as 8 cartas especiais de uma mesma classe.', quando: 'ficha', meta: 8, valor: f => Math.max(...classes.map(c => especiais(c).filter(id => f.cartas.includes(id)).length)), premio: moldura('Vitrine', 'linear-gradient(120deg,#8fe3ff 0 32%,#e9fbff 33% 42%,#8fe3ff 43%)') },
  retratos: { cat: 'colecao', nome: 'Parede de Retratos', texto: 'Alguns posaram. Outros fugiram.', req: 'Vença todos os chefes ao menos uma vez.', quando: 'ficha', meta: chefes.length, valor: f => chefes.filter(id => f.venceu[id]?.length).length, premio: titulo('Cobrador Oficial') },
  // ---------- difíceis ----------
  enxuta: { cat: 'dificil', nome: 'Equipe Enxuta', texto: 'Demitiu até quem não tinha contratado.', req: 'Vença a run com 20 cartas ou menos no baralho.', quando: 'run', ok: x => x.run.deck.length <= 20, premio: verso('Folha em Branco', '#d8d3e3', '#ffffff', 'M5 3h10l4 4v14H5z') },
  basico: { cat: 'dificil', nome: 'Nada de Especial', texto: 'O básico, só que dez vezes.', req: 'Vença a run sem carta especial no baralho.', quando: 'run', ok: x => !x.run.deck.some(id => CARDS[id].special), premio: titulo('Feijão com Arroz') },
  expresso: { cat: 'dificil', nome: 'Expresso do Reino', texto: 'O carteiro mandou parabéns. Atrasado.', req: 'Vença a run em até 60 turnos no total.', quando: 'run', ok: x => x.run.stats.reduce((n, s) => n + s.turns, 0) <= 60, premio: sineta('Buzina', '#e8503a', '#a93228', '#1a1020', ['altofalante', .8, 1.3]) },
  bolso: { cat: 'dificil', nome: 'Mãos no Bolso', texto: 'O poder existia. A vontade, não.', req: 'Vença a run sem usar o poder heroico.', quando: 'run', ok: x => !!x.run.marcas && !x.run.marcas.poder, premio: verso('Mãos no Bolso', '#35538f', '#5b7fe0', 'M4 4h16v10q0 7-8 7t-8-7zM4 8h16M8 12h2M14 12h2') },
  // ---------- secretas ----------
  barril: { cat: 'secreta', secreta: true, nome: 'Era Só um Barril', texto: 'E era mesmo.', req: 'Vença a Cobra no Barril sem quebrar nenhum barril.', quando: 'venceu', ok: x => x.chefe === 'cobra' && !x.l.barril, premio: verso('Barril', '#7a4636', '#a8673c', 'M7 3h10q4 9 0 18H7q-4-9 0-18zM5 9h14M5 15h14') },
  ouvinte: { cat: 'secreta', secreta: true, nome: 'Deixa Ela Terminar', texto: 'A história era ótima.', req: 'Vença a Guerreira Blá-Blá-Blá jogando no máximo 2 cartas por turno.', quando: 'venceu', ok: x => x.chefe === 'blabla' && x.l.maxCartas <= 2, premio: titulo('Bom Ouvinte') },
  lobos: { cat: 'secreta', secreta: true, nome: 'Solidão Compartilhada', texto: 'Agora são três lobos solitários.', req: 'Vença o Lobo Solitário depois de ele encher a própria mesa.', quando: 'venceu', ok: x => x.chefe === 'lobo' && x.l.mesaCheia, premio: moldura('Lua Cheia', 'radial-gradient(circle at calc(100% - 11px) 12px,#fff3c0 0 7px,transparent 8px),#4b3a78', '#f3f0e6') },
  galho: { cat: 'secreta', secreta: true, nome: 'Quebrou o Galho', texto: 'Clipe, chiclete e vitória.', req: 'Dê o golpe final no chefe com um Quebra-Galho.', quando: 'venceu', ok: x => x.golpe === 'quebragalho', premio: titulo('Gambiarra Certificada') },
  sineta: { cat: 'secreta', secreta: true, nome: 'Já Ouvimos', texto: 'A atendente escondeu a sineta.', req: 'Toque 30 vezes na sineta durante o turno do inimigo, na mesma luta.', quando: 'luta', ok: x => x.l.toques >= 30, premio: sineta('Abafada', '#77708f', '#4d4763', '#c9c4d6', ['sineta', .6, .45]) },
  // ---------- engraçadas ----------
  justa: { cat: 'secreta', secreta: true, nome: 'Justa Causa', texto: 'A causa foi você.', req: 'No seu turno, perca 3 criaturas suas.', quando: 'luta', ok: x => x.l.maxMinhas >= 3, premio: verso('Carta de Demissão', '#b92a58', '#d93a6a', 'M3 6h18v13H3zM3 6l9 7 9-7') },
  fenix: { cat: 'secreta', secreta: true, nome: 'Morreu, mas Passa Bem', texto: 'Ela já tem armário no necrotério.', req: 'Jogue a Fênix Teimosa 5 vezes na mesma luta.', quando: 'luta', ok: x => x.l.fenix >= 5, premio: moldura('Chamuscada', 'linear-gradient(0deg,#1a1020 0 12%,#e8503a 40%,#f4be3f)') },
  email: { cat: 'secreta', secreta: true, nome: 'Podia Ser um E-mail', texto: 'Reunião encerrada sem decisões.', req: 'Encerre 3 turnos seguidos sem fazer nada e vença a luta.', quando: 'venceu', ok: x => x.l.maxParado >= 3, premio: titulo('Presente na Reunião') },
  pombo: { cat: 'secreta', secreta: true, nome: 'Correio Aéreo', texto: 'Mensagem entregue. Na cabeça.', req: 'Dê o golpe final no chefe com um Pombo.', quando: 'venceu', ok: x => x.golpe === 'pombo_ficha', premio: sineta('Arrulho', '#aeb7cc', '#77809d', '#ee7a9b', ['inv_pombo', 1, 1.2]) },
  reiniciar: { cat: 'secreta', secreta: true, nome: 'Já Tentou Reiniciar?', texto: 'Ele ia dizer alguma coisa.', req: 'Use a Tela Azul no Dragão no Meio da Frase.', quando: 'luta', ok: x => x.l.telaAzul, premio: titulo('Suporte Nível 1') },
  zoo: { cat: 'secreta', secreta: true, nome: 'Zoológico Sem Alvará', texto: 'Nenhum deles assinou nada.', req: 'Tenha 3 criaturas capturadas em campo.', quando: 'luta', ok: x => x.l.capturadas >= 3, premio: verso('Jaula', '#33633f', '#5a9a63', 'M3 4h18v16H3zM8 4v16M12 4v16M16 4v16') },
  // ---------- personagens ----------
  muquirana: { cat: 'classe', nome: 'Muquirana de Carteirinha', texto: 'A moeda tem até nome.', req: 'Vença uma run com o Caçador sem gastar moedas.', quando: 'run', ok: x => x.run.cls === 'cacador' && !!x.run.marcas && !x.run.marcas.gastou, premio: moldura('Cofrinho', 'radial-gradient(circle,#ffd34d 0 5px,transparent 6px) 0 0/26px 22px,#ee9ab0') },
  monologo: { cat: 'classe', nome: 'Um Golpe, Um Monólogo', texto: 'O discurso durou mais que a luta.', req: 'Cause 15 de dano ou mais em um golpe com a arma do Shinobi.', quando: 'luta', ok: x => x.run.cls === 'shinobi' && x.l.maxGolpe >= 15, premio: titulo('Dramático') },
  aluguel: { cat: 'classe', nome: 'Aluguel em Dia', texto: 'O dojo respira até o mês que vem.', req: 'Vença uma run com o Shinobi.', quando: 'run', ok: x => x.run.cls === 'shinobi', premio: verso('Dojo', '#8f2f2a', '#c4473d', 'M2 7q10-4 20 0M5 11h14M7 7v14M17 7v14') },
  cama: { cat: 'classe', nome: 'Sem Sair da Cama', texto: 'Levantar era opcional.', req: 'Vença uma luta com o Hacker sem jogar criaturas.', quando: 'venceu', ok: x => x.run.cls === 'hacker' && !x.l.criaturas, premio: verso('Travesseiro', '#2a8796', '#6fc7d4', 'M4 6q8 3 16 0q-2 6 0 12q-8-3-16 0q2-6 0-12z') },
  dedetizacao: { cat: 'classe', nome: 'Dedetização Completa', texto: 'O síndico foi avisado.', req: 'Vença o Rei dos Ratos antes de ele receber a Ratazana Real.', quando: 'venceu', ok: x => x.chefe === 'ratos' && !x.l.ratazana, premio: moldura('Queijo', 'radial-gradient(circle,#c98a2c 0 5px,transparent 6px) 6px 4px/38px 26px,#ffd34d') },
  cancelado: { cat: 'classe', nome: 'Show Cancelado', texto: 'Devolveram os ingressos.', req: 'Vença o Silverpawn antes do Bis.', quando: 'venceu', ok: x => x.chefe === 'silverpawn' && !x.l.bis, premio: titulo('Plateia Difícil') },
  // ---------- estatísticas: recordes de uma luta ou de um turno ----------
  ...graus('numeros', 'golpe', 'Mão Pesada', 'Cause # de dano ou mais em um golpe de uma única criatura.', rec('golpe'), [10, 16, 24], ['Bateu o ponto. E o balcão. E o chefe.', 'O chefe pediu para falar com o gerente.', 'O golpe tem CEP próprio.'], moldura('Punho de Ferro', 'linear-gradient(160deg,#dfe5ee 0 40%,#a3adc0 41% 60%,#dfe5ee 61%)')),
  ...graus('numeros', 'dose', 'Dose Caprichada', 'Deixe uma única criatura inimiga com # de Veneno.', rec('venenoUm'), [5, 9, 15], ['Uma pitada. Duas. Virou o pote.', 'A receita pedia “a gosto”. Foi a gosto.', 'A panela derreteu antes do cliente.'], verso('Caveira de Cozinha', '#4f9a3a', '#7bd15a', 'M6 11q0-8 6-8t6 8l-3 4v4H9v-4zM10 10v1M14 10v1')),
  ...graus('numeros', 'arma', 'Porte de Espada', 'Ataque com uma arma de # ou mais de ataque.', rec('arma'), [8, 14, 22], ['Registro em dia. Bom senso, nem tanto.', 'Não passa mais no detector. O detector foge.', 'A espada agora tem espada.'], titulo('Lâmina Registrada')),
  ...graus('numeros', 'turma', 'Contratação em Massa', 'Ponha # criaturas suas em campo no mesmo turno.', rec('invocou'), [3, 5, 8], ['Leu os currículos na vertical.', 'O refeitório pediu socorro.', 'Ninguém sabe o nome de ninguém.'], verso('Fila de Admissão', '#c98a2c', '#ffd34d', 'M5 8a2 2 0 1 0 .1 0M12 8a2 2 0 1 0 .1 0M19 8a2 2 0 1 0 .1 0M2 20q3-8 6 0M9 20q3-8 6 0M16 20q3-8 6 0')),
  ...graus('numeros', 'combo', 'Dois Coelhos', 'Destrua # criaturas inimigas com uma única ação.', rec('acao'), [2, 3], ['Uma cajadada. O cajado pediu férias.', 'O terceiro coelho só estava passando.'], sineta('Cajadada', '#c98a4b', '#8f5a2c', '#ffffff')),
  ...graus('numeros', 'cura', 'Atestado Médico', 'Restaure # de vida no mesmo turno.', rec('cura'), [5, 8, 12], ['Sopa resolve quase tudo.', 'O médico assinou sem olhar.', 'Voltou melhor do que nasceu.'], titulo('Caso de Estudo')),
  ...graus('numeros', 'escudo', 'Seguro Contra Tudo', 'Anule # danos na mesma luta, com Fumaça, bloqueio ou escudo.', rec('protecao'), [3, 6, 10], ['Leu a apólice. Funcionou.', 'O chefe errou? Não. Você é que é caro.', 'A seguradora faliu. Você, não.'], moldura('Blindada', 'repeating-linear-gradient(90deg,#77809d 0 18px,#aeb7cc 18px 22px)', '#ffffff')),
  ...graus('numeros', 'disco', 'Vira o Disco', 'Ative a mesma passiva # vezes na mesma luta.', rec('ativacao'), [5, 9, 14], ['É boa. Mas é a mesma.', 'O vizinho já sabe a letra.', 'A passiva pediu para ser ativa.'], sineta('Disco Riscado', '#3b3560', '#1a1020', '#e8503a')),
  ...graus('numeros', 'efeito', 'Efeito Colateral', 'Cause # de dano por efeitos, sem contar ataques, na mesma luta.', rec('efeitos'), [20, 40, 70], ['Estava na bula. Em letra pequena.', 'A bula virou livro.', 'O livro virou série.'], titulo('Contraindicado')),
  ...graus('numeros', 'magias', 'Fala Sem Respirar', 'Jogue # magias ou equipamentos no mesmo turno.', rec('magiasTurno'), [4, 6, 9], ['O mestre de cerimônias se perdeu.', 'Perdeu o ar no meio da quarta.', 'Usou o ar dos outros.'], verso('Balão de Fala', '#5b7fe0', '#8fa8ee', 'M4 4h16v11h-9l-5 5v-5H4zM8 8h8M8 11h5')),
  // vencer com um estilo de jogo
  ...graus('numeros', 'estilo', 'Carteira Assinada', ['Vença uma luta com 8 cartas do mesmo tipo no baralho.', 'Faça isso com 5 tipos diferentes.', 'Faça isso com 15 tipos diferentes.'], f => Object.keys(f.estilos || {}).length, [1, 5, 15], ['Profissão definida. A família respirou.', 'Cinco crachás, um pescoço.', 'Quinze profissões e nenhuma folga.'], titulo('Faz-Tudo')),
  // ---------- carreira: totais entre runs ----------
  ...graus('carreira', 'plano', 'Plano de Cargos', 'Vença # lutas.', soma('lutas'), [10, 50, 200, 500], ['O crachá já tem foto.', 'A foto já está velha.', 'O crachá virou relíquia.', 'A guilda cobra ingresso para ver o crachá.'], verso('Crachá de Ouro', '#b57a26', '#ffe08a', 'M4 6h16v14H4zM10 2h4v4h-4zM12 9l1 3h3l-2 2 1 3-3-2-3 2 1-3-2-2h3z')),
  ...graus('carreira', 'pessoal', 'Departamento Pessoal', 'Ponha # criaturas em campo.', soma('criaturas'), [100, 500, 2000], ['Todas com contrato de experiência.', 'Duas voltaram com nome falso.', 'O reino inteiro já trabalhou para você.'], titulo('Chefe do RH')),
  ...graus('carreira', 'metas', 'Meta Batida', 'Cause # de dano aos chefes.', soma('dano'), [500, 2500, 10000], ['A meta era 499.', 'A meta agora é outra. Sempre é outra.', 'O gráfico saiu do papel e subiu pela parede.'], moldura('Gráfico', 'linear-gradient(155deg,#e9f3ff 0 48%,#4fb286 49% 56%,#e9f3ff 57%)')),
  ...graus('carreira', 'despejo', 'Ordem de Despejo', 'Destrua # criaturas inimigas.', soma('derrotou'), [100, 500, 2000], ['Saíram sem levar a mobília.', 'O oficial de justiça pediu autógrafo.', 'Sobrou o porão. O porão é seu.'], sineta('Martelo do Juiz', '#7a4636', '#5b3226', '#e0a63a', ['carimbo', .8, 1.3])),
  ...graus('carreira', 'escada', 'Subindo na Vida', ['Vença uma run com contrato de classe E ou maior.', 'Vença uma run com contrato de classe B ou maior.', 'Vença uma run com contrato de classe S ou maior.', 'Vença uma run com contrato de classe SSS.'], f => (f.rec.contrato ?? -1) + 1, [2, 5, 8, 11], ['Primeiro degrau. Rangeu.', 'A vista daqui já cobra ingresso.', 'O elevador é só para diretores. Você foi pela janela.', 'Leu as letras miúdas. Todas as dez.'], verso('Letra Dourada', '#1a1020', '#f4be3f', 'M16 6q-8-4-8 1c0 5 8 3 8 8s-8 5-9 1')),
  ...graus('carreira', 'achei', 'Achados e Achados', 'Libere # cartas de Descoberta.', f => Object.keys(f.achados).filter(k => !k.startsWith('poder:')).length, [3, 12, 31], ['Estavam atrás do balcão o tempo todo.', 'A gaveta de baixo também abre.', 'Não sobrou gaveta.'], moldura('Lupa', 'radial-gradient(circle at 30px 50%,#8fe3ff 0 12px,#1a1020 13px 16px,#ffe08a 17px)')),
  ...graus('carreira', 'poderes', 'Segunda Opinião', 'Libere # poderes heroicos alternativos.', f => Object.keys(f.achados).filter(k => k.startsWith('poder:')).length, [1, 3, 6], ['O primeiro poder ficou com ciúme.', 'Agora são três reuniões por dia.', 'Tem poder sobrando na geladeira.'], titulo('Multitarefa')),
  ...graus('carreira', 'diaria', 'Diarista', 'Termine # Serviços do Dia.', soma('dias'), [1, 7, 30], ['Pagou em dinheiro. Trocado.', 'Já tem a chave da porta dos fundos.', 'A casa é praticamente sua.'], sineta('Interfone', '#8fd0b2', '#4fb286', '#1a1020', ['teclas', .9, 1.4])),
};
