// Voz de cada criatura ao entrar em campo: [arquivo em src/ui/sons sem "inv_", tom].
// Tom abaixo de 1 soa maior e mais grave; acima de 1, menor e mais agudo. Sem arquivo, toca só o carimbo.
export const VOZES = {
  // Goblins, orcs e trolls
  estagiario: ['goblin', 1.1], batedor: ['goblin', 1], ladrao: ['goblin_ladrao', 1], dinamite: ['goblin_dinamite', 1], chefegoblin: ['goblin_chefe', 1], marketing: ['goblin_megafone', 1], patinete: ['patinete', 1],
  orc: ['ogro', 1.1], ogro: ['ogro', .9], trollzinho: ['troll', 1.35], trollpai: ['troll', .9], minotauro: ['minotauro', 1], golemlama: ['golem', 1],
  // Gente
  cavaleiro: ['armadura', 1], escudeiro: ['armadura', 1.2], capanga: ['corrida', 1], figurante: ['aplauso', 1], substituto: ['pop_gente', 1], quebragalho: ['ferramentas', 1], aposentado: ['velho', 1], mochileira: ['mochila', 1], cauboi: ['cauboi', 1], golpista: ['moedas', 1], suporte: ['telefone', 1],
  // Clã
  aprendiz: ['kiai', 1.1], discipulo: ['kiai_fogo', 1], cosplay: ['samurai', 1], ninja: ['ninja', 1], assassina: ['ninja', .9], ferreira: ['bigorna', 1], afiador: ['afiador', 1], clone_ficha: ['clone', 1.15], clone_malfeito: ['clone', .85],
  // Mortos-vivos
  entregadora: ['fantasma', 1], esqueleto: ['ossos', 1], esqueleto_t: ['ossos', 1.1], arqueiro: ['arco', 1], ossudo: ['ossos', .8], necromante: ['necromante', 1], lich: ['necromante', .8],
  // Bichos
  rato: ['rato', 1], rato_ficha: ['rato', 1.2], ratazana: ['rato', .75], guardarato: ['rato_guarda', 1], filhote: ['filhote', 1], rastreador: ['cachorro', 1], lobocinza: ['lobo', 1], loboveloz: ['lobo', 1.15], loboalfa: ['uivo', 1], raposa: ['raposa', 1], kitsune: ['kitsune', 1], gato_sombra: ['gato', .9], gato_teclado: ['gato_teclado', 1], sapo: ['sapo', 1.15], sapo_burocrata: ['sapo', .8], corvo: ['corvo', 1], cabra: ['cabra', 1], vaca: ['vaca', 1], morcego: ['morcego', 1], pombo_ficha: ['pombo', 1], tartaruga: ['tartaruga', 1],
  dragao_bolso: ['dragao', 1.2], trex: ['trex', 1], fenix: ['fenix', 1], cavalo_troia: ['cavalo_madeira', 1], origami: ['origami', 1],
  // Gosmas e cogumelos
  gosminha: ['gosma', 1.1], gosma_ficha: ['gosma', 1.35], slimemedio: ['gosma', .95], slimegordo: ['gosma', .75], esporo: ['cogumelo', 1.25], cogumelao: ['cogumelo', .8],
  // Máquinas
  aspirador: ['aspirador', 1], drone: ['drone', 1], entregador: ['drone_falha', 1], impressora: ['impressora', 1], servidor: ['servidor', 1], chatbot: ['chatbot', 1], ia: ['ia', 1], popup_ficha: ['popup', 1], folha_ficha: ['origami', 1.25], androide: ['androide', 1],
  // Disco voador
  homenzinho: ['alien', 1], homenzinho_ficha: ['alien', 1.2], sonda: ['sonda', 1], drone_ficha: ['sonda', 1.2], nave_mae: ['nave', 1],
  // Mímicos
  baujr: ['bau', 1], bau_ficha: ['bau', 1.25], cadeira: ['cadeira', 1], portafalsa: ['porta', 1], armario: ['porta', .75],
  // Vampiros de praia
  banhista: ['praia', 1], salvavidas: ['apito', 1], conde: ['vampiro', 1],
  // Banda do Silverpawn
  fagrade: ['fa', 1], fa_ficha: ['fa', 1.15], ursopunk: ['urso', 1], polvo: ['bateria', 1], baixista: ['baixo', 1],
};
