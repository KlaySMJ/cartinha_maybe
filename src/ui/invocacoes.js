// Voz de cada criatura ao entrar em campo: [arquivo em src/ui/sons sem "inv_", tom].
// Tom abaixo de 1 soa maior e mais grave; acima de 1, menor e mais agudo. Sem arquivo, toca só o carimbo.
export const VOZES = {
  // Goblins, orcs e trolls
  estagiario: ['goblin', 1.1], batedor: ['goblin', 1], goblin_ko: ['goblin', .9], goblin_ficha: ['goblin', 1.2], ladrao: ['goblin_ladrao', 1], dinamite: ['goblin_dinamite', 1], chefegoblin: ['goblin_chefe', 1], marketing: ['goblin_marketing', 1], patinete: ['patinete', 1],
  orc: ['ogro', 1.1], ogro: ['ogro', .9], trollzinho: ['troll', 1.35], trollpai: ['troll', .9], troll_demolidor: ['troll', .75], ciclope_confuso: ['ogro', .8], minotauro: ['minotauro', 1], golemlama: ['golem', 1],
  // Gente
  cavaleiro: ['armadura', 1], escudeiro: ['armadura', 1.2], capanga: ['corrida', 1], figurante: ['aplauso', 1], substituto: ['pop_gente', 1], aposentado: ['velho', 1], mochileira: ['mochila', 1], cauboi: ['cauboi', 1], golpista: ['moedas', 1], suporte: ['telefone', 1],
  // E-Ghoul (parte ainda emprestada: ex_academia, ursinho, hamster, caramelo e da linha do ex_insistente em diante)
  contatinho: ['contatinho', 1], namorado_vampiro: ['namorado', 1], ex_ghost: ['ex_ghost', 1], bff: ['bff', 1], fantasminha: ['fantasminha', 1],
  aparicao: ['aparicao', 1], furao: ['furao', 1], ex_nerd: ['nerd', 1], amiga_falsa: ['amiga_falsa', 1], crush_zumbi: ['crush_zumbi', 1], ex_academia: ['ogro', 1], ex_toxico: ['ex_toxico', 1], cachorrinho: ['cachorrinho', 1], ursinho_suspeito: ['urso', 1.35], hamster_imortal: ['rato', 1.35], caramelo: ['cachorro', 1], poodle_inferno: ['poodle', 1],
  ex_insistente: ['telefone', .9], fantasma_espiao: ['espia', 1.1], amiga_gotica: ['corvo', .9], cupido_demitido: ['arco', 1.15], ex_musico: ['baixo', 1.1], ex_ciumento: ['minotauro', 1.25], ex_cidade: ['mochila', .9], peixinho: ['praia', 1.3], jabuti: ['tartaruga', .85], coelha_zumbi: ['filhote', 1.3], cria_devorador: ['gosma', 1.25],
  bad_boy: ['dragao', 1.1], poeta_maldito: ['caderno', .85], dragao_possessivo: ['dragao', .8], fofoqueira: ['taverneira', 1.2], detetive: ['luneta', .9], ex_vampiro: ['vampiro', .85], rainha_drama: ['pop_gente', 1.35], noiva_carnical: ['necromante', 1.25], cerberuszinho: ['lobo', 1.25],
  // Clã
  aprendiz: ['kiai', 1.1], discipulo: ['kiai_fogo', 1], cosplay: ['samurai', 1], ninja: ['ninja', 1], assassina: ['ninja', .9], ferreira: ['bigorna', 1], afiador: ['afiador', 1], clone_ficha: ['clone', 1.15], clone_malfeito: ['clone', .85],
  // Mortos-vivos
  entregadora: ['fantasma', 1], esqueleto: ['ossos', 1], esqueleto_t: ['ossos', 1.1], arqueiro: ['arco', 1], ossudo: ['ossos', .8], necromante: ['necromante', 1], lich: ['necromante', .8],
  // Bichos
  rato: ['rato', 1], rato_ficha: ['rato', 1.2], ratazana: ['rato', .75], gato_preto: ['gato', .85], filhote_alfa: ['filhote', 1], loba_alfa: ['uivo', 1.15], ratazana_real: ['rato', .55], guardarato: ['rato_guarda', 1], filhote: ['filhote', 1], rastreador: ['cachorro', 1], lobocinza: ['lobo', 1], loboveloz: ['lobo', 1.15], loboalfa: ['uivo', 1], raposa: ['raposa', 1], kitsune: ['kitsune', 1], gato_sombra: ['gato', .9], gato_teclado: ['gato_teclado', 1], sapo: ['sapo', 1.15], sapo_burocrata: ['sapo', .8], corvo: ['corvo', 1], cabra: ['cabra', 1], vaca: ['vaca', 1], morcego: ['morcego', 1], pombo_ficha: ['pombo', 1], tartaruga: ['tartaruga', 1],
  dragao_bolso: ['dragao', 1], trex: ['trex', 1], fenix: ['fenix', 1], cavalo_troia: ['cavalo_madeira', 1], origami: ['origami', 1],
  // Gosmas e cogumelos
  lobo_bolsa: ['lobo', 1.1], gelatina: ['gosma', 1.2], slime_fominha: ['gosma', .7], carregadores: ['ossos', .9],
  gosminha: ['gosma', 1.1], gosma_ficha: ['gosma', 1.35], gosmicula: ['gosma', 1.55], slime_acido: ['gosma', .85], sapo_ficha: ['sapo', 1.25], espada_ficha: ['armadura', 1.25], mascarado: ['armadura', .85], cogumelo_caverna: ['cogumelo', 1], cogumelo_prado: ['cogumelo', .9], slimemedio: ['gosma', .95], slimegordo: ['gosma', .75], esporo: ['cogumelo', 1.25], cogumelao: ['cogumelo', .8],
  // Máquinas
  aspirador: ['aspirador', 1], drone: ['drone', 1], entregador: ['drone_falha', 1], impressora: ['impressora', 1], servidor: ['servidor', 1], chatbot: ['chatbot', 1], ia: ['ia', 1], popup_ficha: ['popup', 1], folha_ficha: ['origami', 1.25], androide: ['androide', 1],
  // Disco voador
  homenzinho: ['alien', 1], homenzinho_ficha: ['alien', 1.2], sonda: ['sonda', 1], drone_ficha: ['sonda', 1.2], nave_mae: ['nave', 1],
  // Mímicos
  baujr: ['bau', 1], bau_ficha: ['bau', 1.25], cadeira: ['cadeira', 1], portafalsa: ['porta', 1], armario: ['porta', .75],
  // Vampiros de praia
  banhista: ['praia', 1], salvavidas: ['apito', 1], conde: ['vampiro', 1],
  // Banda do Silverpawn
  fagrade: ['fa', 1], fa_ficha: ['fa', 1.15], ursopunk: ['urso', 1], minotauro_baladeiro: ['minotauro', 1.1], tartaruguinha: ['tartaruga', 1.25], ratinho: ['rato', 1.5], aldeao_furioso: ['pop_gente', .85], perseus: ['armadura', 1.1], estrela_palco: ['urso', .85], polvo: ['bateria', 1], baixista: ['baixo', 1],
  // Rodada 6: festa de pedra, turnê e abóbora
  cobrinha: ['cobra', 1], convidado: ['convidado_pedra', 1], satiro: ['satiro', 1], gorgona: ['gorgona', 1], ciclope: ['ciclope', 1], rato_fa: ['rato', 1.1], rato_coral: ['rato', 1.35], aldeao: ['aldeao', 1], alaude: ['alaude', 1], bobo: ['bobo', 1], carroca: ['carroca', 1], vendedor: ['ingressos', 1], morcego_abobora: ['morcego', .85], escudeiro_assombrado: ['escudeiro_vela', 1], cavalo_trevas: ['cavalo_trevas', 1], carruagem: ['carruagem', 1], abobora: ['abobora', 1],
  // Rodada 7: corte do espelho, bruxa e arqueira
  escudeiro_espelho: ['espelho', 1], cabeleireiro: ['tesoura', 1], pintor: ['pincel', 1], cavalo_escovado: ['cavalo_escovado', 1], irmao_feio: ['irmao', 1], estatua: ['estatua_cinzel', 1], vassoura: ['vassoura', 1], gato_discorda: ['gato', 1.1], aprendiz_confusa: ['caderno', 1], coruja: ['coruja', 1], caldeirao: ['caldeirao', 1], golem_rascunho: ['rascunho', 1], falcao: ['falcao', 1], catador: ['flechas', 1], alvo_palha: ['palha', 1], elfo_pe: ['elfo', 1], cervo: ['cervo', 1], centauro: ['centauro', 1], urso_flechas: ['urso', .85],
  espelho_meu: ['espelho', .85], irma_bela: ['pop_gente', 1.1], sacerdote: ['velho', 1.1], estatua_feia: ['estatua_cinzel', .8], mago_relogio: ['necromante', 1.15], elfo_charmoso: ['elfo', 1.1], golem_flechas: ['golem', .9],
  // Quarto grupo de cada classe
  colecionador: ['armadura', 1.1], anao: ['velho', 1.2], emprestada: ['armadura', .8], colecionadora: ['ninja', 1.2], malabarista: ['bobo', 1.1], sonambula: ['assistente', 1.15], nuvenzinha: ['fantasma', 1.3], dragao_dados: ['dragao', .85],
  // Fichas
  caixa: ['bau', 1.4], atena: ['coruja', .85], cavalinho: ['cavalo_trevas', 1.35],
  // Rodada 8: vila do Lince e quartel da Cobra
  vaso: ['vaso', 1], fadinha: ['fadinha', 1], lince_jovem: ['lince', 1], cavalo_emburrado: ['cavalo_escovado', .85], coruja_tagarela: ['coruja', 1.2], ferreiro: ['bigorna', .9], guardiao_pedra: ['golem', .8],
  barril: ['bau', .85], guarda_plantao: ['apito', 1.1], reforco: ['corrida', 1.1], arbusto: ['arbusto', 1], guarda_distraido: ['pop_gente', .85], guarda_noite: ['armadura', .85], vibora: ['cobra', 1.1], soldado47: ['soldado', 1], soldado48: ['soldado', 1.15], torre_vigia: ['torre', 1], carroca_barris: ['carroca', .9], engenhoca: ['engenhoca', 1],
  // Rodada 9: turma do avesso e missões puladas (vozes emprestadas, até existirem as próprias)
  peixe_pernas: ['praia', 1.2], potro: ['cavalo_escovado', 1.3], morcego_pe: ['morcego', .8], tartaruga_barriga: ['tartaruga', .9], cavalo_gente: ['cavalo_trevas', 1.15], lobisomem: ['lobo', .8], valdir: ['pop_gente', .75], espelho_torto: ['espelho', .8], centauro_normal: ['centauro', .9], duas_frentes: ['cavalo_madeira', .85],
  pergaminho: ['caderno', 1.1], seta: ['popup', 1], lootinho: ['mochila', 1], papagaio: ['corvo', 1.25], missao_sec: ['ingressos', .9], missao_prin: ['falcao', .7], sabio: ['velho', .9], spoiler: ['taverneira', 1.15], dragao_frase: ['dragao', .9],
  // Horda do Rodolf
  armeiro: ['orc_armeiro', 1], guarda_espinhos: ['orc_espinhos', 1], arqueiro_horda: ['orc_arco', 1], cavaleiro_javali: ['javali', 1], irmao1: ['orc_irmao', 1.12], irmao2: ['orc_irmao', 1], irmao3: ['orc_irmao', .88], carrasco: ['carrasco', 1], condenado: ['condenado', 1], capita: ['capita', 1], campeao_rei: ['campeao_rei', 1], recruta_orc: ['orc_recruta', 1],
  // Baralhos novos (vozes emprestadas, até existirem as próprias)
  minhoca: ['gosma', 1.45], perdigueiro: ['cachorro', .9], pescador: ['velho', .95], avestruz: ['praia', .9], mamute: ['carroca', .85], figurinhas: ['pop_gente', 1.15], safari: ['cauboi', .9], domadora: ['velho', 1.15], balao: ['praia', 1.3], elefante: ['ogro', .8], campeao: ['kiai', 1.1], skatista: ['patinete', .9], costureira: ['tesoura', 1.1],
  baiacu: ['ninja', 1.25], garcom: ['espia', .8], sushiman: ['ninja', .9], critica: ['espia', 1.1], vigilancia: ['ninja', .7], rival: ['kiai', .85], bigorna_estima: ['bigorna', 1.15], primo: ['ninja', .8], cao_busca: ['cachorro', 1.2],
  fa_um: ['aplauso', 1.2], camera_capacete: ['fantasma', .85], moderador: ['apito', .85], patrocinador: ['velho', 1.25], avatar_dragao: ['dragao', 1.25], telemarketing: ['telefone', .85], geladeira: ['servidor', 1.15], torradeira: ['impressora', 1.25], antivirus: ['gato', .75], ovelha: ['cabra', 1.2],
  // Terceiros baralhos (vozes emprestadas, até existirem as próprias)
  robozinho: ['androide', 1.25], rc001: ['patinete', 1.2], monitoria: ['chatbot', 1.15], robo_corda: ['ferramentas', .85], ima: ['ferramentas', 1.2], drone_espiao: ['drone', 1.2], mecatraje: ['androide', .75], caminhao_brinquedo: ['caminhao', 1.2],
  ninja_meio: ['ninja', 1.1], batedora_carteiras: ['ninja', 1.3], mestre_ji: ['velho', .85], shadow: ['ninja', .65], mestra_disfarces: ['espia', 1.2], dupla_assalto: ['kiai', 1.2], especialista_cofres: ['espia', .9], chefe_cla: ['kiai', .75], mestre_woo: ['kiai_fogo', .9],
  mochileiro: ['mochila', .9], turista: ['pop_gente', 1.05], jipe: ['caminhao', .85], gorila: ['ogro', .9], papagaio_tradutor: ['corvo', 1.4], fotografa: ['luneta', 1.15], empregado: ['aldeao', 1.2], cacadora_lendas: ['cauboi', 1.1],
  // Neutras e de classe que vieram depois
  estatua_viva: ['estatua_viva', 1], bardo: ['bardo', 1], isekai: ['caminhao', 1], taverneira: ['taverneira', 1], olheiro: ['luneta', 1], carteiro: ['carteiro', 1], espia: ['espia', 1], assistente: ['assistente', 1],
};
