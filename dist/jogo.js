// Gerado por "npm run montar". Edite os arquivos em src/, não este.
(() => {
  // src/data/classes/cacador.js
  var cacador = {
    name: "Caçador",
    icon: "🎯",
    pitch: "Contrata barato, demite rápido e sempre tem outro na fila.",
    deck: ["estagiario", "estagiario", "cavaleiro", "cavaleiro", "entregadora", "entregadora", "capanga", "orc", "rescisao", "adicional"],
    passive: "reposicao",
    archetypes: { descartaveis: "Descartáveis", brutamontes: "Brutamontes", ligeiros: "Ligeiros" },
    power: {
      name: "Hora Extra",
      icon: "📣",
      text: "Suas criaturas em campo recebem +1/+1.",
      req: 5,
      reqEvent: "criatura",
      reqText: "criaturas suas que entraram em campo",
      cooldown: 3,
      whyNot: (g2) => g2.mine().length ? "" : "Precisa de uma criatura sua em campo.",
      use: (g2) => g2.mine().forEach((c) => g2.buff(c.uid, 1, 1))
    }
  };

  // src/data/classes/hacker.js
  var hacker = {
    name: "Hacker",
    pitch: "Invocado por engano. Resolve tudo sem sair da cama.",
    icon: "💻",
    deck: ["ping", "ping", "script", "ram", "sobrecarga", "firewall", "aspirador", "drone", "drone", "suporte"],
    passive: "overclock",
    archetypes: { spam: "Spam", bots: "Bots", malware: "Malware" },
    power: {
      name: "Ctrl+V",
      icon: "📋",
      text: "Neste turno, sua próxima magia comum de custo até 3 faz efeito duas vezes.",
      req: 4,
      reqEvent: "magia",
      reqText: "magias jogadas",
      cooldown: 3,
      whyNot: (g2) => g2.side.copyNext ? "A próxima magia já será copiada." : "",
      use: (g2) => {
        g2.side.copyNext = true;
      }
    }
  };

  // src/data/classes/shinobi.js
  var shinobi = {
    name: "Shinobi",
    pitch: "Tradição milenar, aluguel atrasado e uma lâmina que não para de crescer.",
    icon: "🥷",
    deck: ["aprendiz", "aprendiz", "ferreira", "ferreira", "clone_malfeito", "sapo_burocrata", "espada_usada", "katana", "bomba_fumaca", "shuriken"],
    passive: "kunai_inata",
    archetypes: { golpe: "Golpe Único", forja: "Forja", sombras: "Sombras" },
    power: {
      name: "Passo das Sombras",
      icon: "👣",
      text: "Neste turno, seu ataque com arma pode atingir o herói mesmo com a mesa ocupada.",
      req: 3,
      reqEvent: "melhoria",
      reqText: "melhorias na arma",
      cooldown: 3,
      whyNot: (g2) => g2.side.weapon ? "" : "Precisa de uma arma equipada.",
      use: (g2) => g2.shadowStep()
    }
  };

  // src/data/classes/index.js
  var CLASSES = { cacador, shinobi, hacker };

  // src/data/enemies/rodada1.js
  var rodada1 = {
    ratos: {
      round: 1,
      name: "Rei dos Ratos",
      icon: "🐀",
      hp: 14,
      mission: "Dedetizar o porão da taverna",
      client: '★★☆☆☆ "O último herói virou síndico."',
      tip: "Enche a mesa de ratos fracos.",
      deck: { rato: 5, ratazana: 3, guardarato: 2, ninhada: 2 }
    },
    lobo: {
      round: 1,
      name: "Lobo Solitário",
      icon: "🐺",
      hp: 12,
      mission: "Buscar o lobo que late no condomínio",
      tip: "Bate forte e aguenta pouco.",
      deck: { filhote: 4, lobocinza: 4, loboveloz: 2, uivo: 2 }
    },
    slime: {
      round: 1,
      name: "Slime de Esgoto",
      icon: "🟢",
      hp: 12,
      mission: "Desentupir o esgoto real",
      tip: "Cria muros. Atropelar e Esquivo ajudam.",
      deck: { gosminha: 7, slimemedio: 3, slimegordo: 2 }
    }
  };

  // src/data/enemies/rodada2.js
  var rodada2 = {
    goblins: {
      round: 2,
      name: "Bando de Goblins",
      icon: "👺",
      hp: 17,
      mission: "Cobrar a dívida dos goblins",
      tip: "Ladrões Esquivos ignoram sua mesa.",
      deck: { batedor: 4, ladrao: 4, dinamite: 3, chefegoblin: 2, faca: 2 }
    },
    esqueletos: {
      round: 2,
      name: "Esqueletos do Cemitério",
      icon: "💀",
      hp: 16,
      mission: "Encerrar a festa no cemitério",
      tip: "Sacrificam os fracos para trazer cavaleiros.",
      deck: { esqueleto: 5, arqueiro: 4, ossudo: 3, reerguer: 3 }
    },
    cogumelo: {
      round: 2,
      name: "Cogumelo Tóxico",
      icon: "🍄",
      hp: 18,
      mission: "Vistoriar a horta suspeita",
      tip: "Enfraquece suas criaturas aos poucos.",
      deck: { esporo: 5, cogumelao: 4, mofo: 3, nuvem: 3 }
    }
  };

  // src/data/enemies/rodada3.js
  var rodada3 = {
    bruxa: {
      round: 3,
      name: "Bruxa do Brejo",
      icon: "🧙‍♀️",
      hp: 20,
      mission: "Entregar a intimação à bruxa",
      tip: "Usa muitas magias. Seja rápido.",
      passive: "bruxa",
      deck: { sapo: 5, corvo: 4, golemlama: 3, raio: 4, virousapo: 2 }
    },
    troll: {
      round: 3,
      name: "Troll da Ponte",
      icon: "🧌",
      hp: 22,
      mission: "Renegociar o pedágio da ponte",
      tip: "Limpe a mesa dele para impedir a cura.",
      passive: "troll",
      deck: { cabra: 5, trollzinho: 4, trollpai: 4, pedregulho: 3, pedagio: 2 }
    },
    alfa: {
      round: 3,
      name: "Alfa da Matilha",
      icon: "🐕",
      hp: 21,
      mission: "Multar a matilha sem coleira",
      tip: "Ataca no turno em que joga. Mantenha defesa.",
      passive: "alfa",
      deck: { filhote: 5, lobocinza: 5, rastreador: 3, loboalfa: 3, uivo: 2 }
    }
  };

  // src/data/enemies/index.js
  var ENEMIES = { ...rodada1, ...rodada2, ...rodada3 };

  // src/data/config.js
  var PLAYER_HP = 30;
  var SLOTS = 3;
  var START_HAND = 3;
  var HAND_LIMIT = 7;
  var MAX_MANA = 7;
  var FATIGUE_LIMIT = 5;
  var LAST_ROUND = 3;
  var MIN_DECK = 8;
  var PASSIVE_ROUNDS = [2, 5];
  var packSize = (round) => round <= 4 ? 3 : 2;

  // src/engine/rng.js
  function rand(holder) {
    holder.rng = holder.rng + 1831565813 | 0;
    let t = holder.rng;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  var pick = (h, list) => list[Math.floor(rand(h) * list.length)];
  function shuffle(h, list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand(h) * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // src/data/cards/helpers.js
  var criatura = (name, icon2, cost, atk, hp, extra = {}) => ({ type: "criatura", name, icon: icon2, cost, atk, hp, kw: [], text: "", ...extra });
  var magia = (name, icon2, cost, text2, extra = {}) => ({ type: "magia", name, icon: icon2, cost, text: text2, ...extra });
  var equipamento = (name, icon2, cost, text2, extra = {}) => ({ type: "equipamento", name, icon: icon2, cost, text: text2, target: ["aliada"], ...extra });
  var campo = (name, icon2, cost, text2, extra = {}) => ({ type: "campo", name, icon: icon2, cost, text: text2, ...extra });
  var arma = (name, icon2, cost, atk, dur, extra = {}) => ({ type: "arma", name, icon: icon2, cost, atk, dur, kw: [], text: "", ...extra });
  var TYPE_NAMES = { arma: "Arma", criatura: "Criatura", magia: "Magia", equipamento: "Equipamento", campo: "Magia de campo" };

  // src/data/cards/fichas.js
  var fichas = {
    quebragalho: criatura("Quebra-Galho", "🔧", 0, 1, 1, { token: true, text: "Veio porque o deck acabou." }),
    substituto: criatura("Substituto", "🙋", 0, 1, 1, { token: true, fine: "Rosto não fornecido pela agência." }),
    rato_ficha: criatura("Rato", "🐁", 0, 1, 1, { token: true, fine: "Primeira ocorrência. Era só o caminho da escola." }),
    gosma_ficha: criatura("Gotinha", "💧", 0, 1, 1, { token: true })
  };

  // src/data/cards/neutras.js
  var neutras = {
    aposentado: criatura("Aventureiro Aposentado", "🧓", 3, 3, 4, { arch: "neutra" }),
    mochileira: criatura("Mochileira", "🧭", 2, 1, 3, { arch: "neutra", text: "Ao entrar: compre 1 carta.", onEnter: (g2) => g2.draw(1) }),
    pocao: magia("Poção Genérica", "🧪", 1, "Recupere 5 de vida.", { arch: "neutra", play: (g2) => g2.heal(5) })
  };

  // src/data/cards/cacador.js
  var cacador2 = {
    // deck inicial
    estagiario: criatura("Goblin Estagiário", "👺", 1, 1, 1, { fine: "Remuneração: experiência. Vale-goblin não incluso.", arch: "descartaveis", text: "Ao morrer: invoque um Substituto 1/1.", onDeath: (g2) => g2.summon("substituto") }),
    cavaleiro: criatura("Cavaleiro Desempregado", "🛡️", 2, 2, 3, { fine: "Cláusula 7: traz a própria espada. Penhorada." }),
    entregadora: criatura("Entregadora Fantasma", "👻", 2, 2, 1, { fine: "Já morreu uma vez em serviço. Não teve direito a nada.", arch: "ligeiros", kw: ["Esquivo"] }),
    capanga: criatura("Capanga Apressado", "🏃", 3, 3, 2, { fine: "Atraso tolerado: nenhum. Atraso médio: todos.", arch: "ligeiros", kw: ["Investida"] }),
    orc: criatura("Orc Segurança", "🕶️", 4, 6, 5, { fine: "Seu nome não está na lista. O de ninguém está.", arch: "brutamontes", tribute: 1, kw: ["Atropelar"] }),
    rescisao: magia("Rescisão", "📄", 1, "Destrua uma criatura sua. Cause 3 de dano a uma criatura inimiga.", {
      fine: "Assine aqui, aqui e aqui. Agora corra.",
      target: ["aliada", "inimiga"],
      play: (g2) => {
        g2.destroy(g2.targets[0]);
        g2.damage(g2.targets[1], 3);
      }
    }),
    adicional: equipamento("Adicional de Risco", "🧨", 1, "+1/+1. Ao morrer: cause 2 de dano a um inimigo aleatório.", {
      fine: "O capacete é obrigatório. A dinamite também.",
      atk: 1,
      hp: 1,
      onDeath: (g2) => g2.damage(g2.randomFoe(), 2)
    }),
    // Descartáveis
    esqueleto_t: criatura("Esqueleto Terceirizado", "💀", 1, 2, 1, { arch: "descartaveis", text: "Ao morrer: cause 1 de dano a um inimigo aleatório.", onDeath: (g2) => g2.damage(g2.randomFoe(), 1) }),
    figurante: criatura("Figurante", "🎭", 2, 2, 2, { arch: "descartaveis", text: "Ao entrar: invoque um Substituto 1/1.", onEnter: (g2) => g2.summon("substituto") }),
    necromante: criatura("Necromante do RH", "🧙", 3, 2, 4, { arch: "descartaveis", text: "Quando outra criatura sua morre, recebe +1 de ataque.", onAllyDeath: (g2) => g2.buff(g2.self, 1, 0) }),
    mutirao: magia("Mutirão", "👥", 2, "Invoque dois Substitutos 1/1.", { arch: "descartaveis", needsSpace: true, play: (g2) => {
      g2.summon("substituto");
      g2.summon("substituto");
    } }),
    seguro: campo("Seguro de Vida", "📋", 2, "Por 3 turnos: quando uma criatura sua morre, cause 1 de dano ao herói inimigo.", { arch: "descartaveis", turns: 3, onAllyDeath: (g2) => g2.damage(g2.foeHero, 1) }),
    // Brutamontes
    ogro: criatura("Ogro da Mudança", "📦", 3, 5, 4, { arch: "brutamontes", tribute: 1, kw: ["Atropelar"] }),
    minotauro: criatura("Minotauro Personal", "🐂", 5, 8, 8, { arch: "brutamontes", tribute: 2, kw: ["Atropelar"] }),
    escudeiro: criatura("Escudeiro de Aluguel", "🎒", 2, 1, 2, { arch: "brutamontes", text: "Ao morrer: a próxima criatura que você jogar recebe +2/+2.", onDeath: (g2) => g2.buffNext(2, 2) }),
    exclusividade: equipamento("Contrato de Exclusividade", "🖋️", 2, "+2/+2.", { arch: "brutamontes", atk: 2, hp: 2, kw: ["Atropelar"] }),
    pico: magia("Horário de Pico", "⏰", 1, "Uma criatura sua recebe +3 de ataque e Atropelar neste turno.", { arch: "brutamontes", target: ["aliada"], play: (g2) => g2.temp(g2.targets[0], 3, "Atropelar") }),
    // Ligeiros
    patinete: criatura("Goblin de Patinete", "🛴", 1, 2, 1, { arch: "ligeiros", kw: ["Investida"] }),
    ninja: criatura("Ninja de Aplicativo", "🥷", 3, 3, 2, { arch: "ligeiros", kw: ["Esquivo"] }),
    cauboi: criatura("Caubói Perdido", "🤠", 4, 4, 3, { arch: "ligeiros", kw: ["Investida", "Atropelar"] }),
    cafe: magia("Café Duplo", "☕", 2, "Uma criatura sua recebe +1 de ataque neste turno e um ataque extra.", { arch: "ligeiros", target: ["aliada"], play: (g2) => {
      g2.temp(g2.targets[0], 1);
      g2.extraAttack(g2.targets[0]);
    } }),
    bandeirada: campo("Bandeirada", "🏁", 2, "Por 3 turnos: suas criaturas com Investida ou Esquivo têm +1 de ataque.", { arch: "ligeiros", turns: 3, atkBonus: (has) => has("Investida") || has("Esquivo") ? 1 : 0 })
  };

  // src/data/cards/hacker.js
  var hacker2 = {
    // Fichas
    popup_ficha: criatura("Pop-up", "🪟", 0, 1, 1, { token: true, fine: "O X verdadeiro é o outro." }),
    folha_ficha: criatura("Folha Amassada", "📄", 0, 1, 1, { token: true, fine: "Página 1 de 900." }),
    // Deck inicial
    ping: magia("Ping", "📡", 1, "Cause 3 de dano a um inimigo.", { fine: "Tem alguém aí? Agora tem menos.", target: ["inimigo"], play: (g2) => g2.damage(g2.targets[0], 3) }),
    script: magia("Script Pronto", "📜", 0, "Cause 1 de dano a uma criatura.", { fine: "Copiado de um fórum. Ninguém sabe por que funciona.", target: ["criatura"], play: (g2) => g2.damage(g2.targets[0], 1) }),
    ram: magia("Baixar Mais RAM", "💾", 2, "Compre 1 carta. Coloque um Ping na sua mão.", { fine: "Grátis, seguro e sem pegadinha. Confia.", play: (g2) => {
      g2.draw(1);
      g2.give("ping");
    } }),
    sobrecarga: magia("Sobrecarga", "🔌", 3, "Cause 5 de dano a um inimigo.", { fine: "Sete réguas em uma tomada só.", target: ["inimigo"], play: (g2) => g2.damage(g2.targets[0], 5) }),
    firewall: campo("Firewall", "🧱", 1, "Por 3 turnos: a primeira criatura que atacar você em cada turno causa 2 de dano a menos.", { fine: "É literalmente uma parede pegando fogo.", turns: 3, guard: 2 }),
    aspirador: criatura("Robô Aspirador", "🤖", 1, 2, 3, { fine: "Já mapeou a casa. Está planejando algo." }),
    drone: criatura("Drone de Café", "🚁", 2, 3, 4, { fine: "Entrega quente. Às vezes na cabeça.", text: "Ao jogar uma magia, recebe +1 de ataque neste turno.", onSpell: (g2) => g2.temp(g2.self, 1) }),
    suporte: criatura("Suporte Técnico", "🎧", 3, 3, 4, { fine: "Já tentou desligar o dragão e ligar de novo?", text: "Ao entrar: sua próxima magia neste turno custa 2 a menos.", onEnter: (g2) => {
      g2.side.spellDiscount += 2;
    } }),
    // Spam: muitas magias baratas em sequência
    corrente: magia("Corrente da Vovó", "👵", 1, "Cause 2 de dano a uma criatura. Compre 1 carta.", { arch: "spam", fine: "Repasse a 10 aventureiros ou sua mana cai.", target: ["criatura"], play: (g2) => {
      g2.damage(g2.targets[0], 2);
      g2.draw(1);
    } }),
    popup: magia("Anúncio Pop-up", "🪟", 0, "Invoque um Pop-up 1/1.", { arch: "spam", fine: "Você é o milionésimo visitante do castelo!", needsSpace: true, play: (g2) => g2.summon("popup_ficha") }),
    responder: magia("Responder a Todos", "📧", 2, "Cause 2 de dano a todas as criaturas inimigas.", { arch: "spam", fine: "Era só para o chefe. Foi para o reino.", play: (g2) => g2.damageMany(g2.theirs().map((c) => c.uid), 2) }),
    newsletter: campo("Newsletter Eterna", "📰", 1, "Por 3 turnos: ao jogar uma magia, cause 1 de dano a um inimigo aleatório.", { arch: "spam", fine: "O botão de cancelar leva a outra newsletter.", turns: 3, onSpell: (g2) => g2.damage(g2.randomFoe(), 1) }),
    marketing: criatura("Goblin do Marketing", "📣", 2, 2, 3, { arch: "spam", fine: "Conhece você melhor que sua mãe.", text: "Ao entrar: coloque um Script Pronto na sua mão.", onEnter: (g2) => g2.give("script") }),
    // Bots: lacaios que reagem a cada magia
    chatbot: criatura("Chatbot Sarcástico", "💬", 2, 1, 3, { arch: "bots", fine: 'Não entendi. Você quis dizer "derrota"?', text: "Ao jogar uma magia, recebe +1/+1.", onSpell: (g2) => g2.buff(g2.self, 1, 1) }),
    entregador: criatura("Drone Desgovernado", "🛸", 3, 3, 4, { arch: "bots", fine: "Sua encomenda chegou. Pela janela.", text: "Ao jogar uma magia, cause 1 de dano a um inimigo aleatório.", onSpell: (g2) => g2.damage(g2.randomFoe(), 1) }),
    impressora: criatura("Impressora Possuída", "🖨️", 3, 3, 4, { arch: "bots", fine: "O exorcista também não achou o driver.", text: "Ao jogar sua primeira magia no turno, invoque uma Folha Amassada 1/1.", onSpell: (g2) => {
      if (g2.side.spellsPlayed === 1) g2.summon("folha_ficha");
    } }),
    servidor: criatura("Servidor do Porão", "🗄️", 4, 4, 6, { arch: "bots", fine: "Aquece a guilda inteira no inverno.", text: "Sua primeira magia em cada turno custa 1 a menos.", spellSaving: (side) => side.spellsPlayed === 0 ? 1 : 0 }),
    atualizacao: equipamento("Atualização Forçada", "⬆️", 1, "+2/+2.", { arch: "bots", fine: "Reiniciando no pior momento possível.", atk: 2, hp: 2 }),
    // Malware: maldições e campos que desgastam
    pendrive: equipamento("Pendrive Achado no Chão", "🦠", 1, "Maldição: no início do seu turno, a criatura sofre 2 de dano.", { arch: "malware", fine: 'Estava escrito "fotos do rei". Quem resistiria?', target: ["inimiga"], onTick: (g2) => g2.damage(g2.self, 2) }),
    sequestro: equipamento("Sequestro de Dados", "🔒", 2, "Maldição: o ataque da criatura passa a ser 0.", { arch: "malware", fine: "Sua espada foi criptografada. Pague em queijo.", target: ["inimiga"], setAtk: 0 }),
    telaazul: magia("Tela Azul", "🟦", 4, "Destrua uma criatura inimiga.", { arch: "malware", fine: "Um erro ocorreu. O erro é você.", target: ["inimiga"], play: (g2) => g2.destroy(g2.targets[0]) }),
    mineracao: campo("Mineração Escondida", "⛏️", 2, "Por 3 turnos: no início do seu turno, cause 1 de dano a todos os inimigos.", { arch: "malware", fine: "Por isso o castelo anda tão lento.", turns: 3, onStart: (g2) => {
      g2.damageMany(g2.theirs().map((c) => c.uid), 1);
      g2.damage(g2.foeHero, 1);
    } }),
    golpista: criatura("Príncipe Golpista", "🤴", 3, 3, 4, { arch: "malware", fine: "Herdou uma fortuna. Só falta a sua taxa.", text: "Ao entrar: cause 2 de dano ao herói inimigo e recupere 2 de vida.", onEnter: (g2) => {
      g2.damage(g2.foeHero, 2);
      g2.heal(2);
    } })
  };

  // src/data/cards/shinobi.js
  var shinobi2 = {
    // Fichas
    kunai: arma("Kunai", "🗡️", 0, 1, 1, { token: true, fine: "Sempre tem uma. Ninguém sabe de onde sai." }),
    clone_ficha: criatura("Clone de Amostra", "👥", 0, 1, 1, { token: true, text: "Oferenda: sua arma recebe +1 de ataque.", fine: "Válido enquanto durarem os estoques.", offer: { text: "+1 de ataque", use: (g2) => g2.improve({ atk: 1 }) } }),
    // Deck inicial
    aprendiz: criatura("Aprendiz do Clã", "🥋", 1, 2, 2, { arch: "golpe", text: "Oferenda: sua arma recebe +2 de ataque.", fine: "Mensalidade do clã em atraso. Aceita pagar com serviço.", offer: { text: "+2 de ataque", use: (g2) => g2.improve({ atk: 2 }) } }),
    ferreira: criatura("Ferreira Aposentada", "👵", 2, 2, 4, { arch: "forja", weaponBonus: 1, text: "Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e +1 de durabilidade.", fine: "Aposentou-se três vezes. Voltou nas três.", offer: { text: "+1 de ataque e +1 de durabilidade", use: (g2) => g2.improve({ atk: 1, dur: 1 }) } }),
    clone_malfeito: criatura("Clone Malfeito", "🫥", 2, 3, 2, { arch: "sombras", text: "Ao entrar: ganhe 1 Fumaça. Oferenda: sua arma recebe +2 de ataque.", fine: "Era para ser idêntico. A técnica veio sem manual.", onEnter: (g2) => g2.smoke(1), offer: { text: "+2 de ataque", use: (g2) => g2.improve({ atk: 2 }) } }),
    sapo_burocrata: criatura("Sapo Burocrata", "🐸", 3, 3, 5, { arch: "forja", weaponBonus: 1, text: "Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e Atropelar.", fine: "Invocação sujeita a análise em até 5 dias úteis.", offer: { text: "+1 de ataque e Atropelar", use: (g2) => g2.improve({ atk: 1, kw: "Atropelar" }) } }),
    espada_usada: arma("Espada de Segunda Mão", "⚔️", 2, 3, 3, { arch: "forja", fine: "Único dono. Ele não vai reclamar." }),
    katana: arma("Katana da Família", "🗡️", 3, 4, 3, { arch: "forja", fine: "Passada de pai para filho, com 12 parcelas em aberto." }),
    bomba_fumaca: magia("Bomba de Fumaça", "💣", 1, "Ganhe 1 Fumaça. Sua arma recebe +1 de ataque.", { arch: "sombras", fine: "Não usar perto do detector de incêndio.", play: (g2) => {
      g2.smoke(1);
      g2.improve({ atk: 1 });
    } }),
    shuriken: magia("Shuriken", "✴️", 1, "Cause 3 de dano a uma criatura.", { target: ["criatura"], fine: "Não é um pião. Já perguntaram.", play: (g2) => g2.damage(g2.targets[0], 3) }),
    // Golpe Único
    discipulo: criatura("Discípulo Empolgado", "🔥", 2, 2, 2, { arch: "golpe", text: "Oferenda: sua arma recebe +3 de ataque.", fine: "Leu só o primeiro capítulo e já quer a técnica final.", offer: { text: "+3 de ataque", use: (g2) => g2.improve({ atk: 3 }) } }),
    raposa: criatura("Raposa de Recados", "🦊", 3, 3, 2, { arch: "golpe", kw: ["Investida"], text: "Oferenda: +2 de ataque para sua arma e compre 1 carta.", fine: "Entrega em mãos. Ou em patas, conforme o plano.", offer: { text: "+2 de ataque e compre 1 carta", use: (g2) => {
      g2.improve({ atk: 2 });
      g2.draw(1);
    } } }),
    tutorial: magia("Tutorial de Técnica Secreta", "📱", 2, "Sua arma recebe +2 de ataque e Atropelar.", { arch: "golpe", fine: "Deixe seu joinha antes do golpe final.", play: (g2) => g2.improve({ atk: 2, kw: "Atropelar" }) }),
    grito: magia("Gritar o Nome do Golpe", "📢", 1, "Sua arma recebe +3 de ataque neste turno.", { arch: "golpe", fine: "Quanto mais comprido o nome, maior o dano.", play: (g2) => g2.improve({ temp: 3 }) }),
    clones_oferta: magia("Clones em Oferta", "👥", 2, "Invoque dois Clones 1/1 com Oferenda: +1 de ataque.", { arch: "golpe", needsSpace: true, fine: "Leve dois, pague dois. Mas são clones!", play: (g2) => {
      g2.summon("clone_ficha");
      g2.summon("clone_ficha");
    } }),
    // Forja
    martelo: arma("Martelo de Obra", "🔨", 4, 4, 4, { arch: "forja", kw: ["Atropelar"], fine: "Emprestado do vizinho em 1583." }),
    fita: magia("Fita Isolante", "🩹", 1, "Sua arma recebe +1 de ataque e +1 de durabilidade.", { arch: "forja", fine: "O quinto elemento.", play: (g2) => g2.improve({ atk: 1, dur: 1 }) }),
    bigorna: campo("Bigorna Portátil", "⚒️", 2, "Por 3 turnos: no início do seu turno, sua arma recebe +1 de ataque.", { arch: "forja", turns: 3, fine: "Portátil é modo de dizer.", onStart: (g2) => g2.improve({ atk: 1 }) }),
    afiador: criatura("Afiador Ambulante", "🚲", 3, 2, 3, { arch: "forja", weaponBonus: 1, text: "Em campo: sua arma tem +1 de ataque. Ao entrar: +1 de durabilidade.", fine: "Olha o afiador! Faca, tesoura e lâmina ancestral!", onEnter: (g2) => g2.improve({ dur: 1 }) }),
    cosplay: criatura("Samurai de Cosplay", "🎎", 4, 3, 4, { arch: "forja", weaponBonus: 2, text: "Em campo: sua arma tem +2 de ataque.", fine: "A armadura é de papelão. A pose é de verdade." }),
    // Sombras
    gato_sombra: criatura("Gato das Sombras", "🐈‍⬛", 2, 1, 2, { arch: "sombras", kw: ["Esquivo"], text: "Ao entrar: ganhe 1 Fumaça.", fine: "Derruba copos e regimes.", onEnter: (g2) => g2.smoke(1) }),
    assassina: criatura("Assassina de Agenda Cheia", "📅", 3, 3, 3, { arch: "sombras", text: "Ao entrar: para cada Fumaça sua, cause 1 de dano a um inimigo aleatório.", fine: "Só tem horário quinta às 15h.", onEnter: (g2) => {
      for (let i = g2.side.smoke; i > 0; i--) g2.damage(g2.randomFoe(), 1);
    } }),
    sumico: magia("Sumiço Dramático", "💨", 2, "Gaste toda a sua Fumaça. Cause 2 de dano ao herói inimigo para cada carga.", { arch: "sombras", needsSmoke: true, fine: "Saiu sem pagar a conta.", play: (g2) => g2.damage(g2.foeHero, 2 * g2.spendSmoke(3)) }),
    maquina_fumaca: campo("Máquina de Fumaça", "🌫️", 2, "Por 3 turnos: no início do seu turno, ganhe 1 Fumaça.", { arch: "sombras", turns: 3, fine: "Alugada de uma banda de casamento.", onStart: (g2) => g2.smoke(1) }),
    adaga: arma("Adaga Discreta", "🗡️", 3, 3, 2, { arch: "sombras", kw: ["Esquivo"], fine: "Acompanha capinha de guarda-chuva." })
  };

  // src/data/cards/enemies/rodada1.js
  var rodada12 = {
    rato: criatura("Rato de Porão", "🐀", 1, 1, 1, { fine: "Procurado por barulho depois das 22h." }),
    ratazana: criatura("Ratazana", "🐀", 2, 2, 2, { fine: "Procurada por morder o fiscal. Duas vezes." }),
    guardarato: criatura("Guarda Rato", "🐭", 3, 3, 3, { fine: "Procurado por porte ilegal de escorredor." }),
    ninhada: magia("Ninhada", "🧀", 2, "Invoque dois ratos 1/1.", { fine: "Reunião extraordinária do condomínio.", ai: "invocar", needsSpace: true, play: (g2) => {
      g2.summon("rato_ficha");
      g2.summon("rato_ficha");
    } }),
    filhote: criatura("Filhote", "🐶", 1, 2, 1),
    lobocinza: criatura("Lobo Cinzento", "🐺", 2, 3, 2),
    loboveloz: criatura("Lobo Veloz", "🐺", 3, 3, 2, { kw: ["Investida"] }),
    uivo: magia("Uivo", "🌕", 1, "Criaturas aliadas recebem +1 de ataque neste turno.", { ai: "grito", play: (g2) => g2.mine().forEach((c) => g2.temp(c.uid, 1)) }),
    gosminha: criatura("Gosminha", "🟢", 1, 1, 1),
    slimemedio: criatura("Slime Médio", "🟩", 2, 1, 2, { text: "Ao morrer: invoque uma Gotinha 1/1.", onDeath: (g2) => g2.summon("gosma_ficha") }),
    slimegordo: criatura("Slime Gordo", "🫠", 4, 3, 4)
  };

  // src/data/cards/enemies/rodada2.js
  var rodada22 = {
    batedor: criatura("Goblin Batedor", "👺", 1, 2, 1, { tribe: "goblin" }),
    ladrao: criatura("Goblin Ladrão", "💰", 2, 2, 1, { tribe: "goblin", kw: ["Esquivo"] }),
    dinamite: criatura("Goblin da Dinamite", "🧨", 2, 1, 2, { tribe: "goblin", text: "Ao morrer: cause 2 de dano a um inimigo aleatório.", onDeath: (g2) => g2.damage(g2.randomFoe(), 2) }),
    chefegoblin: criatura("Chefe Goblin", "👑", 4, 3, 4, {
      tribe: "goblin",
      text: "Ao entrar: seus outros goblins recebem +1/+1.",
      onEnter: (g2) => g2.mine().forEach((c) => {
        if (c.uid !== g2.self && g2.def(c).tribe === "goblin") g2.buff(c.uid, 1, 1);
      })
    }),
    faca: equipamento("Faca Enferrujada", "🔪", 1, "+2 de ataque.", { atk: 2, ai: "equipar" }),
    esqueleto: criatura("Esqueleto", "💀", 1, 2, 1),
    arqueiro: criatura("Arqueiro Esqueleto", "🏹", 2, 2, 2, { text: "Ao entrar: cause 1 de dano a uma criatura.", target: ["inimiga"], onEnter: (g2) => g2.damage(g2.targets[0], 1) }),
    ossudo: criatura("Cavaleiro Ossudo", "☠️", 3, 5, 4, { tribute: 1 }),
    reerguer: magia("Reerguer", "🪦", 2, "Invoque a última criatura sua que morreu, exceto fichas.", { ai: "invocar", needsSpace: true, needsDead: true, play: (g2) => g2.revive() }),
    esporo: criatura("Esporo", "🍄", 1, 1, 2),
    cogumelao: criatura("Cogumelão", "🍄", 3, 2, 5),
    mofo: equipamento("Mofo", "🦠", 1, "Maldição: a criatura recebe -2 de ataque.", { target: ["inimiga"], atk: -2, ai: "maldicao" }),
    nuvem: campo("Nuvem de Esporos", "🌫️", 3, "Por 2 turnos: no início do turno do dono, cause 1 de dano às criaturas do oponente.", { ai: "campo", turns: 2, onStart: (g2) => g2.damageMany(g2.theirs().map((c) => c.uid), 1) })
  };

  // src/data/cards/enemies/rodada3.js
  var rodada32 = {
    sapo: criatura("Sapo", "🐸", 1, 1, 2),
    corvo: criatura("Corvo", "🐦‍⬛", 2, 2, 1, { kw: ["Esquivo"] }),
    golemlama: criatura("Golem de Lama", "🗿", 4, 4, 5),
    raio: magia("Raio Verde", "⚡", 2, "Cause 3 de dano a uma criatura.", { target: ["inimiga"], dmg: 3, ai: "remover", play: (g2) => g2.damage(g2.targets[0], 3) }),
    virousapo: equipamento("Virou Sapo", "🐸", 3, "Maldição: o ataque da criatura passa a ser 1.", { target: ["inimiga"], setAtk: 1, ai: "maldicao" }),
    cabra: criatura("Cabra", "🐐", 1, 1, 2),
    trollzinho: criatura("Trollzinho", "🧌", 2, 2, 3),
    trollpai: criatura("Troll Pai", "🧌", 5, 5, 6, { kw: ["Atropelar"] }),
    pedregulho: magia("Pedregulho", "🪨", 3, "Cause 4 de dano a uma criatura.", { target: ["inimiga"], dmg: 4, ai: "remover", play: (g2) => g2.damage(g2.targets[0], 4) }),
    pedagio: campo("Pedágio", "🚧", 2, "Por 2 turnos: a primeira carta do oponente em cada turno custa 1 a mais.", { ai: "campo", turns: 2, toll: 1 }),
    rastreador: criatura("Rastreador", "🐕", 3, 3, 3),
    loboalfa: criatura("Lobo Alfa", "🐺", 4, 6, 5, { tribute: 1, kw: ["Atropelar"] })
  };

  // src/data/cards/index.js
  var CARDS = { ...fichas, ...neutras, ...cacador2, ...shinobi2, ...hacker2, ...rodada12, ...rodada22, ...rodada32 };

  // src/data/passives/cacador.js
  var cacador3 = {
    reposicao: { name: "Reposição", icon: "🔁", innate: true, text: "Na primeira vez em cada turno que uma criatura sua morre, sua próxima criatura custa 1 a menos.", onFirstDeath: (g2) => g2.discount(1) },
    equipe: { name: "Equipe Completa", icon: "🙋", cls: "cacador", text: "Comece cada luta com um Substituto 1/1 em campo.", onBattleStart: (g2) => g2.summon("substituto") },
    taxa: { name: "Taxa de Rescisão", icon: "💸", cls: "cacador", text: "Na primeira vez em cada turno que uma criatura sua morre, cause 1 de dano ao herói inimigo.", onFirstDeath: (g2) => g2.damage(g2.foeHero, 1) },
    treinamento: { name: "Treinamento Pesado", icon: "🏋️", cls: "cacador", text: "Criaturas com Tributo entram com +1/+1.", onPlayCreature: (g2, c) => {
      if (g2.def(c).tribute) {
        c.atk++;
        c.hp++;
        c.maxHp++;
      }
    } },
    frete: { name: "Frete Expresso", icon: "📮", cls: "cacador", text: "Suas criaturas com Investida ou Esquivo têm +1 de ataque.", atkBonus: (has) => has("Investida") || has("Esquivo") ? 1 : 0 }
  };

  // src/data/passives/hacker.js
  var hacker3 = {
    overclock: {
      name: "Overclock",
      icon: "🔥",
      innate: true,
      text: "Ao jogar sua segunda magia no mesmo turno, cause 1 de dano a um inimigo à sua escolha.",
      onSpell: (g2) => {
        if (g2.side.spellsPlayed === 2) g2.ask("overclock", "Overclock: escolha um inimigo.");
      },
      onChoose: (g2, target) => g2.damage(target, g2.side.passives.includes("turbinado") ? 2 : 1)
    },
    turbinado: { name: "Cooler de Gelo", icon: "🧊", cls: "hacker", text: "Overclock causa 2 de dano em vez de 1." },
    madrugada: { name: "Modo Madrugada", icon: "🌙", cls: "hacker", text: "Sua terceira magia em cada turno custa 2 a menos.", spellSaving: (side) => side.spellsPlayed === 2 ? 2 : 0 },
    backup: { name: "Backup na Nuvem", icon: "☁️", cls: "hacker", text: "Comece cada luta com um Script Pronto a mais na mão.", onBattleStart: (g2) => g2.give("script") },
    residencial: { name: "Antivírus Vencido", icon: "🛡️", cls: "hacker", text: "A primeira criatura que atacar você em cada turno causa 1 de dano a menos.", guard: 1 }
  };

  // src/data/passives/shinobi.js
  var shinobi3 = {
    kunai_inata: { name: "Sempre Tem uma Kunai", icon: "🗡️", innate: true, text: "Se um efeito melhorar sua arma e você não tiver uma, equipe uma Kunai 1/1, que já recebe a melhoria.", spareWeapon: "kunai" },
    bainha: { name: "Bainha Reforçada", icon: "🧷", cls: "shinobi", text: "As armas do seu deck entram com +1 de durabilidade.", onEquip: (w, d) => {
      if (!d.token) w.dur++;
    } },
    kunai_premium: { name: "Kunai Premium", icon: "✨", cls: "shinobi", text: "Sua Kunai entra com +1 de ataque e +1 de durabilidade.", onEquip: (w, d) => {
      if (d.token) {
        w.atk++;
        w.dur++;
      }
    } },
    cortina: { name: "Entrada Triunfal", icon: "🌫️", cls: "shinobi", text: "Comece cada luta com 2 de Fumaça.", onBattleStart: (g2) => g2.smoke(2) },
    juramento: { name: "Juramento do Clã", icon: "📜", cls: "shinobi", text: "Na primeira vez em cada turno que uma criatura sua morre, sua arma recebe +1 de ataque.", onFirstDeath: (g2) => g2.improve({ atk: 1 }) }
  };

  // src/data/passives/gerais.js
  var gerais = {
    colete: { name: "Colete Reforçado", icon: "🦺", cls: "geral", text: "Comece cada luta com 35 de vida.", extraHp: 5 },
    mochila: { name: "Mochila Grande", icon: "🎒", cls: "geral", text: "Comece cada luta com 1 carta a mais.", extraCards: 1 },
    cafeguilda: { name: "Café da Guilda", icon: "☕", cls: "geral", text: "No primeiro turno de cada luta, tenha 1 de mana a mais.", firstTurnMana: 1 }
  };

  // src/data/passives/inimigos.js
  var inimigos = {
    bruxa: { name: "Praga", icon: "🤢", text: "No fim do turno, se jogou uma magia, causa 1 de dano a você.", onTurnEnd: (g2) => {
      if (g2.side.spellsPlayed > 0) g2.damage(g2.foeHero, 1);
    } },
    troll: { name: "Regeneração", icon: "💚", text: "No início do turno, recupera 2 de vida se tiver uma criatura em campo.", onTurnStart: (g2) => {
      if (g2.mine().length) g2.heal(2);
    } },
    alfa: { name: "Instinto", icon: "🐾", text: "A primeira criatura que joga em cada turno recebe Investida.", rushFirst: true, onPlayCreature: (g2, c) => {
      if (g2.side.creaturesPlayed === 0) c.kw.push("Investida");
    } }
  };

  // src/data/passives/index.js
  var PASSIVES = { ...cacador3, ...shinobi3, ...hacker3, ...gerais, ...inimigos };

  // src/engine/run/rewards.js
  function makePacks(run2, size = 3) {
    const cards = (arch) => Object.keys(CARDS).filter((id) => CARDS[id].arch === arch);
    return shuffle(run2, Object.keys(CLASSES[run2.cls].archetypes)).slice(0, 3).map((arch) => {
      const pool = shuffle(run2, cards(arch));
      const ids = pool.slice(0, size);
      if (rand(run2) < 0.4) ids[1] = ids[0];
      if (rand(run2) < 0.3) ids[size - 1] = pick(run2, cards("neutra"));
      return { arch, cards: ids };
    });
  }
  function makePassives(run2) {
    const free = Object.keys(PASSIVES).filter((id) => PASSIVES[id].cls && !run2.passives.includes(id));
    const own = shuffle(run2, free.filter((id) => PASSIVES[id].cls === run2.cls)).slice(0, 2);
    return [...own, pick(run2, free.filter((id) => PASSIVES[id].cls === "geral"))];
  }

  // src/engine/run/index.js
  function newRun(seed, cls = "cacador") {
    const run2 = { v: 1, seed, rng: seed | 0, cls, round: 1, stage: "missao", deck: [...CLASSES[cls].deck], passives: [], enemies: [], offer: null, stats: [] };
    for (let r2 = 1; r2 <= LAST_ROUND; r2++) run2.enemies.push(pick(run2, Object.keys(ENEMIES).filter((id) => ENEMIES[id].round === r2)));
    return run2;
  }
  var enemyOf = (run2) => run2.enemies[run2.round - 1];
  var battleSeed = (run2) => Math.imul(run2.seed + run2.round * 7919, 2654435761) | 0;
  function winBattle(run2, stat) {
    run2.stats.push(stat);
    if (run2.round === LAST_ROUND) {
      run2.stage = "vitoria";
      return;
    }
    run2.stage = "pacote";
    run2.offer = makePacks(run2, packSize(run2.round));
  }
  function loseBattle(run2, stat) {
    run2.stats.push(stat);
    run2.stage = "derrota";
  }
  function afterPack(run2) {
    if (PASSIVE_ROUNDS.includes(run2.round)) {
      run2.stage = "passiva";
      run2.offer = makePassives(run2);
    } else nextRound(run2);
  }
  function nextRound(run2) {
    run2.round++;
    run2.stage = "missao";
    run2.offer = null;
  }
  function takePack(run2, i) {
    run2.deck.push(...run2.offer[i].cards);
    afterPack(run2);
  }
  function refusePack(run2, deckIndex) {
    if (deckIndex !== null) {
      if (run2.deck.length <= MIN_DECK) throw new Error(`O deck precisa de pelo menos ${MIN_DECK} cartas.`);
      run2.deck.splice(deckIndex, 1);
    }
    afterPack(run2);
  }
  function takePassive(run2, i) {
    run2.passives.push(run2.offer[i]);
    nextRound(run2);
  }

  // src/ui/art/shared.js
  var INK = "#241a2e";
  var NS = 'stroke="none"';
  var p = (d, fill = "none", o = "") => `<path d="${d}" fill="${fill}" ${o}/>`;
  var flat = (d, fill) => p(d, fill, NS);
  var e = (cx, cy, rx, ry, fill, o = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${o}/>`;
  var dot = (cx, cy, r2, fill = INK) => e(cx, cy, r2, r2, fill, NS);
  var r = (x, y, w, h, fill, rx = 2, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${o}/>`;
  var text = (x, y, size, t, fill = INK, o = "", w = 0) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-weight="900" font-family="Barlow Semi Condensed, Arial Narrow, sans-serif" fill="${fill}" ${NS} ${o} ${w ? `textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ""}>${t}</text>`;
  var eyes = (body3) => `<g class="eyes">${body3}</g>`;
  var g = (transform, body3) => `<g transform="${transform}">${body3}</g>`;
  var layer = (cls, body3) => `<svg class="portrait ${cls}" viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body3}</svg>`;
  var wrap = (back, body3) => layer("back", back) + layer("front", `<g class="fig" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body3}</g>`);
  var idPhoto = (bg, glow, body3) => wrap(`<rect width="120" height="120" fill="${bg}"/><circle cx="60" cy="54" r="48" fill="${glow}"/>`, body3);
  var mugshot = (bg, line, body3) => wrap(`<rect width="120" height="120" fill="${bg}"/>${[18, 36, 54, 72, 90, 108].map((y, i) => `<path d="M0 ${y}H120" stroke="${line}" stroke-width="${i % 2 ? 1.5 : 3}"/>`).join("")}`, body3);
  var prop = (bg, ray, body3) => wrap(`<rect width="120" height="120" fill="${bg}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M60 60L${60 + 110 * Math.cos(i * 0.698)} ${60 + 110 * Math.sin(i * 0.698)}L${60 + 110 * Math.cos(i * 0.698 + 0.35)} ${60 + 110 * Math.sin(i * 0.698 + 0.35)}Z" fill="${ray}"/>`).join("")}`, body3);

  // src/ui/art/characters/brejo.js
  var frog = (tie = "") => [p("M14 124 Q16 100 40 94 H80 Q104 100 106 124Z", "#5fae4a"), p("M42 98 Q60 108 78 98 L74 124 H46Z", "#e8f5b0"), e(38, 38, 17, 17, "#6fc257"), e(82, 38, 17, 17, "#6fc257"), p("M18 66 Q20 40 60 40 Q100 40 102 66 Q100 98 60 98 Q20 98 18 66Z", "#6fc257"), flat("M100 66 Q98 96 62 96 Q92 82 80 44 Q100 50 100 66Z", "#4a9238"), eyes(e(38, 37, 11, 11, "#fff") + e(82, 37, 11, 11, "#fff") + e(40, 38, 5.5, 4, INK) + e(80, 38, 5.5, 4, INK)), p("M24 72 Q60 92 96 72"), dot(55, 60, 1.8), dot(65, 60, 1.8), tie].join("");
  var brejo = {
    heroi_bruxa: () => mugshot("#2a3f3a", "#3d5a52", g("translate(8.4 16.8) scale(.86)", [p("M8 124 Q12 96 40 90 H80 Q108 96 112 124Z", "#4a2f7a"), p("M34 44 Q14 74 20 108 L40 100 V60Z M86 44 Q106 74 100 108 L80 100 V60Z", "#ff7a2f"), p("M34 46 L36 70 Q44 94 60 100 Q76 94 84 70 L86 46Z", "#a5cf6b"), flat("M84 48 L82 70 Q75 92 62 97 Q76 76 74 48Z", "#7ea646"), eyes(e(48, 58, 7, 6.5, "#fff") + e(72, 58, 7, 6.5, "#fff") + dot(50, 59, 3) + dot(70, 59, 3)), p("M38 50 L55 54 M82 50 L65 54", "none", 'stroke-width="4.500"'), p("M60 58 Q48 74 54 78 Q62 80 64 72", "#a5cf6b"), dot(55, 73, 2.5, "#5f8a35"), p("M46 84 Q60 92 76 80"), flat("M56 86 H61 V92 H56Z", "#fff"), p("M6 48 Q60 30 114 48 Q108 58 60 50 Q12 58 6 48Z", "#4a2f7a"), p("M30 43 Q44 16 74 -6 Q92 -8 100 6 Q86 2 82 14 L90 43 Q60 36 30 43Z", "#5b3a96"), p("M34 38 Q60 28 88 37 L89 44 Q60 36 30 44Z", "#c8ff5c"), r(54, 32, 14, 12, "#ffd34d", 2), p("M88 60 Q96 76 74 86", "none", 'stroke-width="3"'), dot(74, 86, 3.5)].join(""))),
    sapo: () => mugshot("#3f6a7a", "#568495", frog(p("M60 104 L46 97 V113 L60 107 L74 113 V97Z", "#e23b4e"))),
    corvo: () => mugshot("#6a5a8a", "#8574a8", [p("M16 124 Q14 80 42 70 H78 Q106 80 104 124Z", "#332d4a"), p("M30 96 L38 110 L44 98 L52 114 L60 100 L68 114 L76 98 L82 110 L90 96", "none"), p("M28 54 Q26 22 60 20 Q94 22 92 54 Q90 86 60 86 Q30 86 28 54Z", "#443c63"), flat("M90 54 Q88 84 62 84 Q82 66 74 24 Q90 32 90 54Z", "#2c2640"), p("M46 24 L38 6 L52 14 L58 0 L64 14 L76 6 L72 24Z", "#443c63"), eyes(e(46, 48, 9, 10, "#fff") + e(74, 48, 9, 10, "#fff") + dot(49, 50, 3.6) + dot(71, 50, 3.6)), p("M36 38 L54 42 M84 38 L66 42", "none", 'stroke-width="4"'), p("M46 58 Q60 52 74 58 L62 84 Q60 87 58 84Z", "#ffb52e"), p("M49 66 L71 66"), p("M60 76 L78 92", "none", 'stroke="#ffd34d" stroke-width="5"'), e(83, 97, 7, 7, "none", 'stroke="#ffd34d" stroke-width="5"')].join("")),
    golemlama: () => mugshot("#5a5a3a", "#76764f", [p("M-2 124 Q0 84 34 80 H86 Q120 84 122 124Z", "#7a5230"), p("M30 44 Q26 22 50 22 Q62 14 76 22 Q96 24 92 46 Q100 70 86 86 Q60 100 34 86 Q20 68 30 44Z", "#96673e"), flat("M90 46 Q98 70 84 84 Q74 92 62 94 Q84 70 74 24 Q92 28 90 46Z", "#6f4826"), e(47, 54, 9, 8, INK), e(73, 54, 9, 8, INK), eyes(dot(47, 54, 4, "#ffb340") + dot(73, 54, 4, "#ffb340")), p("M42 74 Q50 68 58 75 T80 72", "none", 'stroke-width="5"'), p("M20 100 Q24 112 20 122 M96 98 Q92 110 98 122", "none", 'stroke="#5a3a1e" stroke-width="5"'), p("M44 24 L60 -10 L76 24Z", "#ff7a2f"), p("M51 9 L69 9 L73 17 H47Z", "#fff"), p("M36 26 H84", "none", 'stroke-width="7"'), p("M28 48 Q12 44 12 30 Q26 30 32 44Z", "#5fbf4f")].join("")),
    raio: () => prop("#1f3a5e", "#2b5078", [p("M70 2 L26 62 H52 L38 118 L96 46 H66 L88 2Z", "#8dff6b"), flat("M72 8 L82 6 L62 48 H88 L48 100 L60 56 H38Z", "#d8ffc0"), [[18, 30], [104, 76], [22, 96], [104, 22]].map(([x, y]) => p(`M${x} ${y - 7}V${y + 7}M${x - 7} ${y}H${x + 7}`, "none", 'stroke="#d8ffc0"')).join("")].join("")),
    virousapo: () => prop("#6b3fa8", "#8352c4", [g("translate(6 14) scale(.9)", frog(p("M56 98 H64 L69 124 H51Z", "#2f6fe0"))), p("M22 40 Q24 8 60 8 Q98 8 98 40 Q92 26 76 28 Q56 32 50 22 Q42 32 22 40Z", "#6b3a1f"), text(98, 22, 24, "?!", "#fff", `style="paint-order:stroke;stroke:${INK};stroke-width:6px"`)].join(""))
  };

  // src/ui/art/characters/cacador.js
  var goblin = "#7cc24a";
  var goblinDark = "#579a35";
  var cacador4 = {
    heroi_cacador: () => idPhoto("#7a2f4f", "#c4486b", [
      p("M8 122 Q12 94 40 86 L80 86 Q108 94 112 122Z", "#5b3a29"),
      p("M40 86 L52 122 L34 122 L26 92Z", "#7a5038"),
      p("M80 86 L68 122 L86 122 L94 92Z", "#7a5038"),
      p("M50 88 L60 100 L70 88 L68 122 L52 122Z", "#f1e2bd"),
      p("M57 98 L63 98 L66 122 L54 122Z", "#e0a528"),
      p("M36 44 L36 66 Q38 90 60 94 Q82 90 84 66 L84 44Z", "#d99a6c"),
      flat("M82 50 L82 66 Q80 87 60 91 Q72 80 74 50Z", "#b97748"),
      eyes(e(48, 58, 6, 5, "#fff") + e(72, 58, 6, 5, "#fff") + dot(50, 58, 2.8) + dot(74, 58, 2.8)),
      p("M40 51 L55 53", "none", 'stroke-width="5"'),
      p("M65 49 L80 45", "none", 'stroke-width="5"'),
      p("M60 58 L56 68 L63 69"),
      p("M44 74 Q60 68 78 72 Q72 80 60 78 Q50 80 44 74Z", "#4a2a1d"),
      p("M54 82 Q60 96 66 82Z", "#4a2a1d"),
      p("M74 76 L94 70", "none", 'stroke="#f3d9a0" stroke-width="3"'),
      p("M33 40 Q32 10 50 13 Q60 19 70 13 Q88 10 87 40Z", "#8a4b2a"),
      p("M33 40 L34 31 Q60 25 86 31 L87 40Z", "#ff4f8b"),
      p("M4 42 Q60 26 116 42 Q106 54 60 49 Q14 54 4 42Z", "#a55c33"),
      r(76, 28, 14, 10, "#ffd34d", 2, 'transform="rotate(8 83 33)"'),
      text(83, 36, 8, "R$", INK, 'transform="rotate(8 83 33)"')
    ].join("")),
    estagiario: () => idPhoto("#2f6fb3", "#5aa3e0", [
      p("M18 122 Q20 98 42 91 L78 91 Q100 98 102 122Z", "#f7f3ea"),
      p("M46 90 L60 104 L74 90 L70 86 L50 86Z", "#dcd6c8"),
      p("M56 102 L64 102 L69 122 L51 122Z", "#e23b66"),
      r(76, 100, 18, 15, "#fff", 2),
      dot(82, 107, 3, goblin),
      p("M87 105 H91 M87 109 H91", "none", 'stroke-width="1.6"'),
      p("M36 50 Q16 26 1 32 Q6 62 36 70Z", goblin),
      flat("M30 54 Q18 40 9 39 Q14 56 31 63Z", "#ee9a86"),
      p("M84 50 Q104 26 119 32 Q114 62 84 70Z", goblin),
      flat("M90 54 Q102 40 111 39 Q106 56 89 63Z", "#ee9a86"),
      p("M54 32 Q46 18 58 9 Q57 18 67 14 Q63 22 68 32Z", "#3b2a20"),
      p("M30 56 Q30 28 60 28 Q90 28 90 56 Q90 76 74 85 Q60 92 46 85 Q30 76 30 56Z", goblin),
      flat("M47 84 Q60 90 73 84 Q88 76 88 58 Q82 76 60 79 Q50 80 47 84Z", goblinDark),
      eyes(e(47, 54, 11, 12, "#fff") + e(74, 54, 12, 13, "#fff") + dot(50, 57, 3.4) + dot(71, 57, 3.4)),
      p("M33 40 L50 34 M70 33 L88 39", "none", 'stroke-width="4.5"'),
      p("M58 62 Q50 73 60 74 Q70 73 64 62", "#94d862"),
      p("M46 80 Q51 77 55 80 T65 80 T75 78"),
      flat("M55 80 L60 80 L58 85Z", "#fff"),
      p("M96 66 Q90 76 96 79 Q102 76 96 66Z", "#8fdcff", 'stroke-width="2.4"')
    ].join("")),
    cavaleiro: () => idPhoto("#4f5d86", "#8593bd", [
      p("M6 122 Q8 92 38 88 L82 88 Q112 92 114 122Z", "#9aa5b8"),
      p("M10 108 Q26 88 44 104 M110 108 Q94 88 76 104", "none"),
      p("M60 20 Q58 2 84 3 Q104 6 103 32 Q94 18 84 20 Q78 16 70 22Z", "#d8344a"),
      p("M28 62 Q26 17 60 17 Q94 17 92 62 L90 84 Q60 98 30 84Z", "#b7c1d1"),
      flat("M92 62 L90 82 Q78 90 72 90 Q84 60 78 24 Q94 34 92 62Z", "#8d98ad"),
      p("M38 48 Q60 42 82 48 L81 72 Q72 88 60 88 Q48 88 39 72Z", "#efbd94"),
      flat("M40 72 Q48 87 60 87 Q72 87 80 72 L78 66 Q60 78 42 66Z", "#cf9c78"),
      eyes(e(50, 60, 6.5, 6, "#fff") + e(70, 60, 6.5, 6, "#fff") + dot(50, 63, 2.7) + dot(70, 63, 2.7) + flat("M42 53 H58 V60 H42Z M62 53 H78 V60 H62Z", "#e2ac82") + p("M43.500 60 H56.500 M63.500 60 H76.500")),
      p("M45 69 Q50 72 55 69 M65 69 Q70 72 75 69", "none", 'stroke="#a5705a" stroke-width="2"'),
      p("M60 72 Q48 68 42 80 Q54 82 60 76 Q66 82 78 80 Q72 68 60 72Z", "#6e4a33"),
      p("M30 46 Q36 26 60 26 Q84 26 90 46 Q60 34 30 46Z", "#dbe2ec"),
      dot(32, 50, 3),
      dot(88, 50, 3),
      g("rotate(-4 60 106)", r(20, 94, 80, 24, "#c9955b", 2) + text(60, 111, 14, "ACEITO BICO", INK, "", 68))
    ].join("")),
    entregadora: () => idPhoto("#3a2a6b", "#6d4fc0", [
      p("M66 48 L108 42 L114 92 L72 100Z", "#ff7a2f"),
      p("M66 48 L108 42 L109 52 L67 58Z", "#ffa152"),
      p("M92 64 Q84 66 87 75 L95 86 L100 73 Q101 63 92 64Z", "#fff"),
      dot(93.5, 71, 2.6),
      p("M22 122 L23 64 Q24 26 56 26 Q88 26 89 64 L90 122Z", "#f0ebff"),
      flat("M88 64 L89 122 L76 122 Q82 80 74 40 Q88 46 88 64Z", "#c9bcf2"),
      p("M24 88 Q8 84 8 98 Q12 106 26 102", "#f0ebff"),
      g("rotate(-10 14 88)", r(5, 70, 18, 29, "#2b2340", 4) + flat("M8 74 H20 V92 H8Z", "#59f0d0") + p("M11 83 L14 86 L18 79", "none", 'stroke-width="2.4"')),
      p("M40 62 Q44 55 50 62 L50 69 Q45 74 40 69Z", INK),
      dot(44, 63, 2, "#fff"),
      p("M63 66 Q70 58 77 66", "none", 'stroke-width="4.5"'),
      e(37, 77, 5, 3, "#ff9ec4", 'stroke="none"'),
      e(78, 76, 5, 3, "#ff9ec4", 'stroke="none"'),
      p("M47 78 Q58 82 68 77 Q68 94 57 94 Q47 93 47 78Z", "#5b2350"),
      flat("M51 89 Q57 82 64 88 Q61 93 57 92.500 Q53 92 51 89Z", "#ff6f91"),
      p("M18 56 Q16 12 56 12 Q96 12 94 56 Q56 38 18 56Z", "#ff4f8b"),
      flat("M60 14 Q92 16 92 52 Q84 47 76 45 Q76 24 60 14Z", "#cf2f69"),
      p("M50 13 Q46 28 47 44 M62 13 Q66 28 65 44", "none", 'stroke="#fff" stroke-width="4"'),
      p("M18 56 Q56 38 94 56 L93 62 Q56 45 19 62Z", "#59f0d0")
    ].join("")),
    capanga: () => idPhoto("#d9862b", "#ffc35a", [
      p("M0 30 H22 M2 46 H14 M0 64 H18 M4 84 H16", "none", 'stroke="#fff" stroke-width="4"'),
      g("rotate(9 60 70)", [
        p("M14 126 Q18 96 42 90 L80 90 Q104 96 108 126Z", "#33415f"),
        p("M46 88 L60 108 L76 88Z", "#fff"),
        p("M58 100 Q34 92 10 104 L6 94 Q36 80 62 94Z", "#e23b4e"),
        p("M34 46 L34 64 Q36 90 60 92 Q84 90 86 64 L86 46Z", "#b9744a"),
        flat("M84 48 L84 64 Q82 86 62 90 Q74 76 74 48Z", "#94582f"),
        p("M28 52 L20 34 L34 36 L30 14 L48 26 L58 6 L68 24 L88 12 L86 32 L102 30 L90 52 Q60 36 28 52Z", "#2c1d3a"),
        p("M31 52 Q60 38 89 52 L88 44 Q60 30 32 44Z", "#ff4f4f"),
        eyes(e(49, 61, 9, 9.5, "#fff") + e(73, 61, 9, 9.5, "#fff") + dot(52, 61, 2.6) + dot(76, 61, 2.6)),
        p("M60 68 L58 73 L63 74"),
        p("M50 76 Q62 72 74 76 Q74 86 62 86 Q51 86 50 76Z", "#4b1c22"),
        p("M58 76 L84 72 Q92 70 92 78 Q96 88 88 92 L68 97 Q60 96 60 88Z", "#e3a857"),
        flat("M64 80 L84 76 Q88 86 84 88 L68 92 Q64 90 64 80Z", "#fbe0a2")
      ].join("")),
      p("M100 28 Q94 36 100 39 Q106 36 100 28Z", "#8fdcff", 'stroke-width="2.4"'),
      p("M110 50 Q105 57 110 60 Q115 57 110 50Z", "#8fdcff", 'stroke-width="2.4"')
    ].join("")),
    orc: () => idPhoto("#3d1a3f", "#a0347c", [
      p("M-4 122 Q-2 86 34 78 L86 78 Q122 86 124 122Z", "#262238"),
      p("M44 78 L60 104 L76 78 L72 122 L48 122Z", "#f4f1ea"),
      p("M44 78 L38 98 L48 122 L30 122 L24 84Z", "#393354"),
      p("M76 78 L82 98 L72 122 L90 122 L96 84Z", "#393354"),
      p("M60 98 L48 91 L48 106 L60 100 L72 106 L72 91Z", "#ff4f8b"),
      p("M30 50 L12 42 Q12 58 30 64Z", "#6f9e6a"),
      p("M90 50 L108 42 Q108 58 90 64Z", "#6f9e6a"),
      p("M30 48 Q28 16 60 16 Q92 16 90 48 L94 70 Q88 94 60 94 Q32 94 26 70Z", "#86b87f"),
      flat("M88 48 L92 70 Q86 92 62 92 Q80 74 76 24 Q90 32 88 48Z", "#628f60"),
      p("M50 17 Q52 2 66 4 Q74 8 68 17Z", "#2c1d3a"),
      p("M50 17 Q60 13 69 17", "none", 'stroke="#ffd34d" stroke-width="4"'),
      p("M28 42 L56 47 L64 47 L92 42 L90 54 Q86 63 76 62 Q66 61 63 51 L57 51 Q54 61 44 62 Q34 63 30 54Z", INK),
      flat("M36 48 L46 50 L41 57 Q36 56 34 52Z M70 50 L76 49 L72 56Z", "#8d7fd0"),
      p("M54 66 Q60 62 66 66 M52 70 Q60 73 68 70"),
      p("M40 80 Q60 74 80 80 Q60 85 40 80Z", "#4b1c33"),
      p("M42 80 L45 66 L52 78Z", "#fff7dc"),
      p("M78 80 L75 66 L68 78Z", "#fff7dc"),
      p("M102 56 Q108 62 102 66 Q96 70 102 74 Q108 78 100 84", "none", 'stroke="#fff" stroke-width="3"'),
      dot(101, 55, 4, "#fff")
    ].join("")),
    substituto: () => idPhoto("#5d7f7a", "#94b8ae", [
      p("M20 122 Q22 98 44 92 L76 92 Q98 98 100 122Z", "#e8b63a"),
      p("M48 92 L60 104 L72 92", "#f6d274"),
      p("M32 22 L42 17 L50 21 L60 16 L70 21 L79 17 L88 23 L90 94 Q60 100 30 94Z", "#cfa36c"),
      flat("M88 24 L89 92 Q80 96 74 96 L76 20Z", "#a97e4c"),
      p("M36 34 L44 40 M80 78 L86 70", "none", 'stroke="#a97e4c" stroke-width="2.5"'),
      eyes(e(47, 52, 6, 7.5, INK) + e(72, 52, 6, 7.5, INK) + dot(49, 50, 2, "#fff") + dot(74, 50, 2, "#fff")),
      p("M42 70 Q60 86 78 68", "none", 'stroke="#d8344a" stroke-width="5"'),
      r(66, 102, 28, 14, "#fff", 2),
      text(80, 113, 10, "TEMP", INK, "", 21)
    ].join("")),
    rescisao: () => prop("#2c4b9c", "#3a60bd", g("rotate(-8 60 62)", [
      r(28, 14, 64, 92, "#fdf6e3", 3),
      p("M38 28 H70 M38 38 H82 M38 48 H78 M38 86 H60", "none", 'stroke="#9a8f86" stroke-width="3"'),
      p("M62 92 Q66 84 70 92 T80 90", "none", 'stroke="#2f5fc0" stroke-width="3"'),
      g("rotate(-14 60 66)", r(18, 55, 84, 23, "#fdf6e3", 3, 'stroke="#d8243c" stroke-width="4.5"') + text(60, 72, 14.5, "DISPENSADO", "#d8243c", "", 72))
    ].join(""))),
    adicional: () => prop("#6b3fa8", "#8352c4", [
      g("rotate(-10 60 84)", [22, 44, 66].map((x) => r(x, 66, 22, 46, "#e23b4e", 5) + flat(`M${x + 15} 70 h4 v38 h-4Z`, "#a9223b")).join("") + r(18, 80, 74, 12, "#ffd34d", 2) + text(55, 90, 10, "+ 30%")),
      p("M66 66 Q76 58 88 64 Q100 68 102 56", "none", 'stroke="#f3e2bd" stroke-width="4"'),
      p("M102 56 L96 46 L103 49 L106 40 L109 49 L117 46 L111 55 L117 62 L107 61Z", "#ffd34d", 'class="spark"'),
      p("M18 54 Q18 18 54 18 Q88 18 88 54Z", "#ffb52e"),
      flat("M62 20 Q86 24 86 52 L74 52 Q76 32 62 20Z", "#dc8a16"),
      p("M46 19 Q44 34 45 54 M62 19 Q65 34 64 54"),
      p("M10 56 Q12 50 20 50 L88 50 Q98 50 98 56 Q54 64 10 56Z", "#ffcb5c")
    ].join(""))
  };

  // src/ui/art/characters/bases.js
  var brows = { bravo: ["M34 44 L53 51 M86 44 L67 51", 5], medo: ["M35 47 L50 41 M85 47 L70 41", 4.5], calmo: ["", 1] };
  var brow = (mood, dy = 0) => `<g transform="translate(0 ${dy})">${p(brows[mood][0], "none", `stroke-width="${brows[mood][1]}"`)}</g>`;
  var wolf = ({ fur, dark, muzzle, iris = "#ffd34d", mood = "bravo", fangs = true }) => [
    p("M30 52 L20 8 L54 30Z", fur),
    flat("M31 42 L26 20 L44 32Z", "#e79a9a"),
    p("M90 52 L100 8 L66 30Z", fur),
    flat("M89 42 L94 20 L76 32Z", "#e79a9a"),
    p("M26 48 Q34 24 60 26 Q86 24 94 48 L106 66 L92 68 L90 82 L75 83 Q60 100 45 83 L30 82 L28 68 L14 66Z", fur),
    flat("M92 48 L102 64 L90 66 L88 80 L74 81 Q66 92 60 93 Q78 74 74 28 Q88 32 92 48Z", dark),
    p("M43 66 Q60 50 77 66 L73 85 Q60 96 47 85Z", muzzle),
    p("M51 62 Q60 56 69 62 Q67 71 60 72 Q53 71 51 62Z", INK),
    dot(57, 62, 2, "#fff"),
    p("M60 72 V79 M48 79 Q54 86 60 79 Q66 86 72 79"),
    fangs ? flat("M50 82 L54 91 L58 83Z M70 82 L66 91 L62 83Z", "#fff") : "",
    eyes(e(42, 54, 7.5, 7, iris) + e(78, 54, 7.5, 7, iris) + dot(44, 55, 3) + dot(76, 55, 3)),
    brow(mood)
  ].join("");
  var goblin2 = ({ skin = "#7cc24a", dark = "#579a35", mood = "bravo", mouth = "M44 76 Q60 90 78 74 Q70 82 60 82 Q50 82 44 76Z", look = true }) => [
    p("M36 50 Q16 26 1 32 Q6 62 36 70Z", skin),
    flat("M30 54 Q18 40 9 39 Q14 56 31 63Z", "#ee9a86"),
    p("M84 50 Q104 26 119 32 Q114 62 84 70Z", skin),
    flat("M90 54 Q102 40 111 39 Q106 56 89 63Z", "#ee9a86"),
    p("M30 56 Q30 28 60 28 Q90 28 90 56 Q90 76 74 85 Q60 92 46 85 Q30 76 30 56Z", skin),
    flat("M47 84 Q60 90 73 84 Q88 76 88 58 Q82 76 60 79 Q50 80 47 84Z", dark),
    look ? eyes(e(47, 55, 9, 9, "#ffe98a") + e(73, 55, 9, 9, "#ffe98a") + dot(49, 56, 3.4) + dot(71, 56, 3.4)) + brow(mood) : "",
    p("M58 60 Q48 74 60 75 Q72 74 63 60", skin),
    p(mouth, "#4b1c22"),
    flat("M50 79 L54 86 L58 81Z M66 81 L70 84 L72 78Z", "#fff")
  ].join("");
  var skull = ({ bone = "#f3ead3", dark = "#cdbf9f", glow = "#ffb340", sockets = true } = {}) => [
    p("M52 84 L52 104 H68 L68 84", dark),
    p("M27 52 Q25 17 60 17 Q95 17 93 52 Q93 66 82 70 L80 87 Q60 95 40 87 L38 70 Q27 66 27 52Z", bone),
    flat("M91 52 Q91 64 80 69 L78 86 Q72 89 66 90 Q78 60 74 19 Q93 26 91 52Z", dark),
    sockets ? p("M35 52 Q36 40 47 41 Q57 43 55 55 Q52 65 43 64 Q35 62 35 52Z M85 52 Q84 40 73 41 Q63 43 65 55 Q68 65 77 64 Q85 62 85 52Z", INK) + eyes(dot(46, 53, 4, glow) + dot(74, 53, 4, glow)) : "",
    p("M60 60 L55 70 H65Z", INK),
    p("M43 77 Q60 82 77 77 M50 74 V84 M60 75 V86 M70 74 V84", "none", 'stroke-width="2.6"')
  ].join("");
  var ribs = p("M60 96 V124 M36 102 Q60 94 84 102 M34 114 Q60 106 86 114", "none", `stroke="${INK}" stroke-width="12"`) + p("M60 96 V124 M36 102 Q60 94 84 102 M34 114 Q60 106 86 114", "none", 'stroke="#f3ead3" stroke-width="6"');
  var human = ({ skin = "#eab690", dark = "#cb9069", mood = "calmo", look = true, mouth = "M50 80 Q60 86 70 80" } = {}) => [
    p("M36 44 L34 66 Q36 90 60 94 Q84 90 86 66 L84 44 Q82 24 60 24 Q38 24 36 44Z", skin),
    flat("M84 48 L84 66 Q82 87 62 92 Q76 74 74 32 Q82 38 84 48Z", dark),
    look ? eyes(e(48, 58, 6.5, 7, "#fff") + e(72, 58, 6.5, 7, "#fff") + dot(49, 59, 3) + dot(71, 59, 3)) + brow(mood) : "",
    p("M60 62 L57 71 L62 72"),
    p(mouth)
  ].join("");
  var slime = ({ c, dark, light, mood = "calmo", w = 1, inside = "", mouth = "M46 86 Q60 96 74 86" }) => `<g transform="translate(60 0) scale(${w} 1) translate(-60 0)">` + [
    p("M8 122 Q4 100 18 92 Q22 44 60 38 Q98 44 102 92 Q116 100 112 122Z", c),
    flat("M101 92 Q114 100 110 122 L84 122 Q96 84 78 46 Q98 58 101 92Z", dark),
    inside,
    flat("M34 66 Q38 52 50 48 Q54 52 46 56 Q38 62 38 70Z", light),
    dot(34, 78, 3, light),
    eyes(e(46, 72, 8, 9.5, "#fff") + e(74, 72, 8, 9.5, "#fff") + dot(48, 74, 3.6) + dot(72, 74, 3.6)),
    brow(mood, 15),
    p(mouth)
  ].join("") + "</g>";
  var mushroom = ({ cap, capDark, spot = "#fff", mood = "bravo", stem = "#f3e6cd", iris = "#fff" }) => [
    p("M38 56 Q34 100 26 124 H94 Q86 100 82 56Z", stem),
    flat("M80 56 Q84 100 92 124 H74 Q78 90 70 56Z", "#d3c0a0"),
    eyes(e(48, 78, 6.5, 7.5, iris) + e(72, 78, 6.5, 7.5, iris) + dot(49, 79, 3) + dot(71, 79, 3)),
    brow(mood, 23),
    p("M50 95 Q60 89 70 95"),
    p("M6 60 Q10 12 60 10 Q110 12 114 60 Q86 70 60 68 Q34 70 6 60Z", cap),
    flat("M112 59 Q88 68 66 66 Q92 48 78 14 Q108 22 112 59Z", capDark),
    e(36, 34, 10, 8, spot),
    e(70, 24, 9, 6.5, spot),
    e(64, 50, 8, 6, spot),
    e(95, 46, 7, 8, spot),
    e(20, 52, 5, 5, spot)
  ].join("");
  var troll = ({ skin = "#6f93b8", dark = "#4d6f94", hair = "#d8542e", mood = "bravo" }) => [
    p("M30 52 L10 46 Q10 64 30 68Z", skin),
    p("M90 52 L110 46 Q110 64 90 68Z", skin),
    p("M28 50 Q28 22 60 22 Q92 22 92 50 L97 72 Q92 98 60 98 Q28 98 23 72Z", skin),
    flat("M90 50 L95 72 Q90 96 62 96 Q82 78 76 26 Q90 32 90 50Z", dark),
    p("M30 36 L20 16 L36 22 L40 4 L52 17 L62 0 L70 17 L84 5 L84 23 L101 17 L90 36 Q60 22 30 36Z", hair),
    eyes(e(44, 52, 6.5, 6, "#ffe98a") + e(76, 52, 6.5, 6, "#ffe98a") + dot(45, 53, 2.8) + dot(75, 53, 2.8)),
    brow(mood, -3),
    p("M50 54 Q38 78 60 80 Q82 78 70 54 Q60 50 50 54Z", skin),
    dot(54, 74, 2.2),
    dot(66, 74, 2.2),
    p("M38 86 Q60 82 82 86"),
    p("M42 87 L45 74 L51 85Z M78 87 L75 74 L69 85Z", "#fff7dc")
  ].join("");

  // src/ui/art/characters/cacador_recompensas.js
  var bag = (c = "#cfa36c") => p("M32 22 L42 17 L50 21 L60 16 L70 21 L79 17 L88 23 L90 94 Q60 100 30 94Z", c) + flat("M88 24 L89 92 Q80 96 74 96 L76 20Z", "#a97e4c") + e(47, 52, 6, 7.5, INK) + e(72, 52, 6, 7.5, INK) + p("M42 70 Q60 86 78 68", "none", 'stroke="#d8344a" stroke-width="5"');
  var cacadorRecompensas = {
    esqueleto_t: () => idPhoto("#2c6b73", "#4fa3a5", [
      p("M102 10 V124", "none", 'stroke="#a5703f" stroke-width="6"'),
      p("M90 6 H114 L118 30 H86Z", "#e9e4f5"),
      p("M94 14 V30 M102 14 V30 M110 14 V30", "none", 'stroke-width="2"'),
      ribs,
      p("M22 124 L30 96 L46 92 L50 124Z", "#ff8a2f"),
      p("M98 124 L90 96 L74 92 L70 124Z", "#ff8a2f"),
      p("M27 108 L48 106 M93 108 L72 106", "none", 'stroke="#fff27a" stroke-width="5"'),
      skull(),
      p("M26 38 Q28 8 60 8 Q92 8 94 38Z", "#2f6fe0"),
      p("M24 38 Q60 26 100 40 Q104 46 96 46 Q60 34 26 44Z", "#1e4fae"),
      r(46, 16, 28, 12, "#fff", 2),
      text(60, 25.5, 9, "LIMPA+", INK, "", 24)
    ].join("")),
    figurante: () => idPhoto("#6b4fa0", "#9b7fd0", [
      p("M46 88 H74 V124 H46Z", "#9a6237"),
      p("M60 4 Q84 2 88 20 Q112 24 106 48 Q118 66 100 80 Q84 98 60 92 Q36 98 20 80 Q2 66 14 48 Q8 24 32 20 Q36 2 60 4Z", "#4fae52"),
      flat("M88 22 Q110 26 104 48 Q116 66 98 79 Q88 90 76 90 Q98 60 84 14Z", "#36863d"),
      dot(24, 62, 5, "#e23b4e"),
      dot(94, 32, 5, "#e23b4e"),
      dot(40, 18, 5, "#e23b4e"),
      e(60, 52, 25, 27, "#eab690"),
      eyes(e(50, 48, 6, 6.5, "#fff") + e(70, 48, 6, 6.5, "#fff") + dot(52, 46, 2.8) + dot(72, 46, 2.8)),
      p("M43 38 L55 36 M65 36 L77 38"),
      p("M58 52 L56 59 H61"),
      p("M50 67 H70"),
      p("M8 96 L30 90 M112 96 L90 90", "none", 'stroke="#9a6237" stroke-width="7"'),
      g("rotate(4 60 108)", r(40, 100, 40, 17, "#fff", 2) + text(60, 113, 11, "ÁRVORE 3", INK, "", 34))
    ].join("")),
    necromante: () => idPhoto("#1f3a34", "#3f8f6b", [
      p("M6 124 Q10 88 34 80 Q24 20 60 8 Q96 20 86 80 Q110 88 114 124Z", "#3b2a55"),
      flat("M86 80 Q108 88 112 124 L88 124 Q92 60 64 12 Q94 22 84 80Z", "#2a1d40"),
      p("M38 74 Q32 30 60 24 Q88 30 82 74Z", INK),
      p("M42 50 Q42 34 60 34 Q78 34 78 50 L76 72 Q70 86 60 86 Q50 86 44 72Z", "#c9d8cf"),
      eyes(dot(51, 55, 4, "#5dff9a") + dot(69, 55, 4, "#5dff9a")),
      r(43, 48, 15, 13, "none", 4),
      r(62, 48, 15, 13, "none", 4),
      p("M58 53 H62"),
      p("M52 74 H68"),
      p("M50 88 L60 98 L70 88", "#fff"),
      p("M57 96 H63 L66 122 H54Z", "#c2314f"),
      g("rotate(-7 90 104)", r(74, 86, 36, 36, "#ffcf5c", 2) + p("M74 86 V80 H90 L94 86", "#ffcf5c") + text(92, 110, 18, "RH")),
      p("M14 66 Q8 56 14 46 M106 60 Q112 50 106 40", "none", 'stroke="#5dff9a" stroke-width="4"')
    ].join("")),
    mutirao: () => prop("#2c4b9c", "#3a60bd", [g("translate(-6 34) scale(.56)", bag("#d9b07c")), g("translate(58 34) scale(.56)", bag("#c1925a")), g("translate(22 6) scale(.64)", bag()), p("M10 118 Q14 90 30 88 Q46 90 48 118Z M72 118 Q76 90 92 88 Q108 90 112 118Z", "#e8b63a"), p("M36 122 Q40 72 60 70 Q82 72 86 122Z", "#e8b63a"), r(48, 88, 26, 14, "#fff", 2), text(61, 99, 10, "TEMP", INK, "", 21)].join("")),
    seguro: () => prop("#1d6b41", "#2a8453", [
      p("M10 50 Q14 10 60 8 Q106 10 110 50 Q101 41 93 50 Q85 41 77 50 Q68 41 60 50 Q52 41 43 50 Q35 41 27 50 Q19 41 10 50Z", "#e23b4e"),
      p("M43 50 Q44 20 60 8 Q76 20 77 50 Q68 41 60 50 Q52 41 43 50Z", "#fff"),
      p("M60 8 V2 M60 48 V60", "none", 'stroke-width="4.5"'),
      g("rotate(5 60 86)", r(32, 58, 56, 58, "#fdf6e3", 3) + r(48, 53, 24, 10, "#8d95a8", 3) + p("M47 86 Q46 70 60 70 Q74 70 73 86 L69 90 V96 H51 V90Z", "#fff") + dot(54, 83, 3.6) + dot(66, 83, 3.6) + p("M40 105 H80", "none", 'stroke="#9a8f86"'))
    ].join("")),
    ogro: () => idPhoto("#8c4a2a", "#d98247", [
      p("M2 124 Q4 92 36 86 H84 Q116 92 118 124Z", "#3f6fb5"),
      p("M34 88 L42 124 M86 88 L78 124", "none", 'stroke-width="8"'),
      p("M32 58 L16 54 Q18 70 32 72Z M88 58 L104 54 Q102 70 88 72Z", "#e0a35c"),
      p("M32 54 Q32 34 60 34 Q88 34 88 54 L92 76 Q86 98 60 98 Q34 98 28 76Z", "#eab36c"),
      flat("M86 54 L90 76 Q84 96 62 96 Q80 78 74 37 Q86 42 86 54Z", "#c48843"),
      eyes(e(48, 60, 6, 6, "#fff") + e(72, 60, 6, 6, "#fff") + dot(49, 59, 2.8) + dot(73, 59, 2.8)),
      p("M38 50 L54 53 M82 50 L66 53", "none", 'stroke-width="5"'),
      e(60, 70, 9, 7, "#d8965a"),
      p("M42 84 Q60 78 78 84"),
      p("M46 84 L48 75 L54 82Z M74 84 L72 75 L66 82Z", "#fff7dc"),
      flat("M96 66 Q91 74 96 77 Q101 74 96 66Z", "#8fdcff"),
      p("M12 40 V12 Q12 6 18 6 H102 Q108 6 108 12 V40Z", "#c2314f"),
      p("M4 24 Q4 18 12 18 Q18 18 18 26 V34 H102 V26 Q102 18 108 18 Q116 18 116 24 V44 H4Z", "#e0476a"),
      p("M60 8 V34", "none"),
      p("M22 44 V52 M98 44 V52", "none", 'stroke-width="6"')
    ].join("")),
    minotauro: () => idPhoto("#2d5b8a", "#55a0d8", [
      p("M-2 124 Q2 88 34 84 H86 Q118 88 122 124Z", "#a5653c"),
      p("M38 86 L36 124 H84 L82 86 Q60 100 38 86Z", "#ffd34d"),
      text(60, 118, 13, "SEM DOR", INK, "", 38),
      p("M34 36 Q8 38 6 10 Q18 24 42 22Z M86 36 Q112 38 114 10 Q102 24 78 22Z", "#f6e8c6"),
      p("M32 46 L14 44 Q18 58 34 56Z M88 46 L106 44 Q102 58 86 56Z", "#a5653c"),
      p("M32 42 Q36 20 60 20 Q84 20 88 42 L82 66 L84 80 Q76 98 60 98 Q44 98 36 80 L38 66Z", "#b9744a"),
      flat("M86 42 L80 66 L82 80 Q74 96 62 96 Q76 70 74 24 Q84 30 86 42Z", "#8f5330"),
      p("M36 80 Q36 66 60 66 Q84 66 84 80 Q78 98 60 98 Q42 98 36 80Z", "#e9bd94"),
      dot(51, 78, 3.4),
      dot(69, 78, 3.4),
      p("M52 88 Q60 92 68 88"),
      p("M54 82 Q60 96 66 82", "none", 'stroke="#ffd34d" stroke-width="3.6"'),
      eyes(e(46, 52, 6.5, 6, "#fff") + e(74, 52, 6.5, 6, "#fff") + dot(48, 53, 2.8) + dot(72, 53, 2.8)),
      p("M36 42 L54 48 M84 42 L66 48", "none", 'stroke-width="5"'),
      p("M31 37 Q60 22 89 37 L87 28 Q60 12 34 28Z", "#e23b4e")
    ].join("")),
    escudeiro: () => idPhoto("#4a7a3a", "#83bd5c", [
      r(14, 22, 92, 84, "#a5653c", 14),
      p("M14 50 H106", "none"),
      r(8, 10, 104, 18, "#59a0d8", 9),
      p("M30 10 V28 M90 10 V28", "none"),
      p("M100 40 L114 18 L110 14 L95 38", "#c8d0dd"),
      p("M26 124 Q28 98 44 94 H76 Q92 98 94 124Z", "#e8d9b0"),
      p("M36 96 V124 M84 96 V124", "none", 'stroke="#6b3f27" stroke-width="7"'),
      human({ mood: "medo", mouth: "M52 82 Q60 78 68 82" }),
      p("M26 50 Q26 16 60 16 Q94 16 94 50 Q60 42 26 50Z", "#a9b3c4"),
      flat("M92 48 Q92 20 68 18 Q80 30 78 44Z", "#7f8a9f"),
      p("M60 16 V44", "none"),
      g("rotate(12 98 92)", r(82, 82, 32, 18, "#ffe46b", 2) + text(98, 95, 11, "R$ 9,90", INK, "", 26))
    ].join("")),
    exclusividade: () => prop("#6b3fa8", "#8352c4", g("rotate(6 60 60)", [r(24, 10, 72, 94, "#fdf6e3", 3), text(60, 28, 11, "EXCLUSIVO", INK, "", 54), p("M34 38 H86 M34 48 H80 M34 58 H86", "none", 'stroke="#9a8f86" stroke-width="3"'), p("M36 78 Q42 68 46 78 T58 76", "none", 'stroke="#2f5fc0" stroke-width="3"'), p("M72 86 L66 108 L76 102 L84 110 L86 86Z", "#c2314f"), dot(78, 80, 15, INK), dot(78, 80, 12, "#e23b4e"), p("M72 80 L77 85 L85 75", "none", 'stroke="#fff" stroke-width="4"')].join("")) + g("rotate(-38 24 90)", r(18, 58, 12, 48, "#2b3d7a", 3) + p("M18 106 L24 118 L30 106Z", "#ffd34d"))),
    pico: () => prop("#2c4b9c", "#3a60bd", [p("M28 100 L18 114 M92 100 L102 114", "none", 'stroke-width="8"'), e(32, 24, 17, 13, "#ffd34d", 'transform="rotate(-35 32 24)"'), e(88, 24, 17, 13, "#ffd34d", 'transform="rotate(35 88 24)"'), e(60, 66, 44, 44, "#e23b4e"), e(60, 66, 34, 34, "#fff8e6"), p("M60 38 V43 M60 89 V94 M32 66 H37 M83 66 H88"), p("M44 54 L56 60 M76 54 L64 60", "none", 'stroke-width="5"'), dot(51, 65, 4), dot(69, 65, 4), p("M46 82 Q60 70 74 82 Q60 86 46 82Z", "#4b1c22"), p("M4 50 L12 54 M2 70 H11 M116 50 L108 54 M118 70 H109", "none", 'stroke="#fff" stroke-width="4"')].join("")),
    patinete: () => idPhoto("#c2452f", "#ff8a5c", [
      p("M0 40 H16 M2 86 H20 M0 104 H14", "none", 'stroke="#fff" stroke-width="4"'),
      p("M22 124 Q24 98 44 92 H76 Q96 98 98 124Z", "#59c9b0"),
      goblin2({ mouth: "M42 74 Q60 78 80 72 Q76 90 60 90 Q46 90 42 74Z" }),
      p("M27 46 Q26 12 60 12 Q94 12 93 46 Q60 34 27 46Z", "#ffd34d"),
      p("M48 14 Q44 26 45 38 M72 14 Q76 26 75 38", "none"),
      r(33, 45, 25, 20, "#8fdcff", 8),
      r(62, 45, 25, 20, "#8fdcff", 8),
      dot(47, 56, 4),
      dot(73, 56, 4),
      p("M58 54 H62 M33 53 L28 50 M87 53 L92 50"),
      p("M10 108 H110", "none", 'stroke-width="12"'),
      p("M14 108 H106", "none", 'stroke="#c8d0dd" stroke-width="5"'),
      r(4, 101, 18, 14, INK, 5),
      r(98, 101, 18, 14, INK, 5),
      p("M60 108 V124", "none", 'stroke-width="9"')
    ].join("")),
    ninja: () => idPhoto("#2a2f55", "#5865a8", [
      p("M94 30 L116 14 L112 34 L120 44 L94 42Z", "#e23b4e"),
      p("M12 124 Q14 96 42 90 H78 Q106 96 108 124Z", "#312a4a"),
      p("M30 94 L84 124", "none", 'stroke="#ff7a2f" stroke-width="10"'),
      p("M30 54 Q28 18 60 18 Q92 18 90 54 Q92 92 60 94 Q28 92 30 54Z", "#3d3560"),
      flat("M88 54 Q90 90 62 92 Q80 70 74 22 Q90 30 88 54Z", "#2a2445"),
      p("M33 47 Q60 40 87 47 L86 64 Q60 70 34 64Z", "#eab690"),
      eyes(e(47, 56, 7, 5.5, "#fff") + e(73, 56, 7, 5.5, "#fff") + dot(49, 56, 3) + dot(71, 56, 3)),
      p("M36 47 L55 53 M84 47 L65 53", "none", 'stroke-width="4.5"'),
      p("M30 40 Q60 28 90 40 L90 32 Q60 20 31 32Z", "#e23b4e"),
      r(48, 26, 24, 12, "#c8d0dd", 3),
      text(60, 35.5, 9, "4,9 ★", INK, "", 20),
      g("rotate(10 98 92)", r(84, 70, 27, 44, INK, 5) + flat("M88 75 H107 V108 H88Z", "#59f0d0") + p("M97 82 Q90 84 93 91 L97 98 L102 91 Q104 84 97 82Z", "#e23b4e", 'stroke-width="2"'))
    ].join("")),
    cauboi: () => idPhoto("#2f8a8f", "#6fd0c8", [
      p("M14 124 Q18 96 42 90 H78 Q102 96 106 124Z", "#a5653c"),
      human({ skin: "#e2a878", dark: "#bd8055", mood: "medo", mouth: "M54 82 Q60 76 66 82" }),
      p("M36 74 L60 90 L84 74 L82 90 L60 114 L38 90Z", "#e23b4e"),
      dot(50, 90, 2, "#fff"),
      dot(68, 90, 2, "#fff"),
      dot(60, 101, 2, "#fff"),
      p("M32 40 Q34 10 48 10 Q60 18 72 10 Q86 10 88 40Z", "#c98a4b"),
      p("M2 34 Q20 48 60 44 Q100 48 118 34 Q112 54 60 52 Q8 54 2 34Z", "#dba263"),
      p("M33 38 Q60 46 87 38", "none", 'stroke="#6b3f27" stroke-width="5"'),
      g("rotate(-8 92 102)", p("M70 84 L84 88 L98 84 L114 88 V120 L98 116 L84 120 L70 116Z", "#fdf3d8") + p("M84 88 V120 M98 84 V116", "none", 'stroke-width="1.8"') + p("M75 108 Q86 92 94 104 T109 98", "none", 'stroke="#e23b4e" stroke-width="3" stroke-dasharray="4 5"')),
      text(18, 76, 34, "?", "#fff", `style="paint-order:stroke;stroke:${INK};stroke-width:6px"`)
    ].join("")),
    cafe: () => prop("#2c4b9c", "#3a60bd", [[14, 40, 1], [58, 54, 0.98]].map(([x, y, k]) => g(`translate(${x} ${y}) scale(${k})`, p("M42 18 Q58 16 56 30 Q54 42 40 40", "none", 'stroke-width="9"') + p("M2 8 L8 54 Q24 60 38 54 L44 8Z", "#fff8e6") + e(23, 8, 21, 6.5, "#6b3a1f") + p("M7 26 H40 L38 42 H9Z", "#ff4f8b"))).join("") + p("M34 34 L26 20 H36 L30 4", "none", 'stroke="#ffd34d" stroke-width="5"') + p("M84 48 L76 34 H86 L80 16", "none", 'stroke="#ffd34d" stroke-width="5"')),
    bandeirada: () => prop("#1d6b41", "#2a8453", [p("M22 8 V118", "none", 'stroke-width="10"'), p("M22 10 V116", "none", 'stroke="#c98a4b" stroke-width="4"'), p("M26 14 Q50 4 70 16 T112 14 V62 Q92 74 70 62 T26 62Z", "#fff"), [0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => (i + j) % 2 ? "" : flat(`M${28 + i * 21} ${15 + j * 16 + i % 2 * 1} h20 v15 h-20Z`, INK)).join("")).join(""), r(48, 78, 60, 34, "#ffcb45", 5), r(54, 84, 48, 15, INK, 2), text(78, 96, 13, "R$ 88,8", "#ff6b3d", "", 42), text(78, 109, 9, "TÁXI", INK, "", 20)].join(""))
  };

  // src/ui/art/characters/cogumelos.js
  var cogumelos = {
    heroi_cogumelo: () => mugshot("#3a2a4a", "#533d69", g("translate(8.4 16.8) scale(.86)", [mushroom({ cap: "#8d3fb8", capDark: "#642788", spot: "#c8ff5c", iris: "#c8ff5c" }), p("M44 88 Q60 82 76 88 L72 108 Q60 114 48 108Z", "#5c6478"), e(60, 98, 8, 8, "#98a2b8"), p("M55 98 H65 M60 93 V103", "none", 'stroke-width="2.200"'), p("M44 92 L32 84 M76 92 L88 84"), p("M44 12 L40 -4 L51 4 L60 -10 L69 4 L80 -4 L76 12 Q60 6 44 12Z", "#c8ff5c")].join(""))),
    esporo: () => mugshot("#5a7a6a", "#739685", g("translate(16 26) scale(.76)", mushroom({ cap: "#e8a34a", capDark: "#bd7a27", mood: "medo" }))),
    cogumelao: () => mugshot("#6a3a2a", "#8a5040", [mushroom({ cap: "#e23b4e", capDark: "#ac2236" }), p("M34 104 Q14 96 8 78 M86 104 Q106 96 112 78", "none", 'stroke-width="15"'), p("M34 104 Q14 96 8 78 M86 104 Q106 96 112 78", "none", 'stroke="#f3e6cd" stroke-width="8"')].join("")),
    mofo: () => prop("#3f5a24", "#527333", [e(60, 66, 50, 42, "#d8f0ff"), e(60, 60, 46, 36, "#f3fbff"), p("M34 58 Q28 40 46 40 Q52 26 66 36 Q86 32 84 50 Q98 62 82 72 Q74 88 58 78 Q36 84 34 58Z", "#7fae3a"), flat("M82 50 Q96 62 80 70 Q74 84 60 76 Q78 66 70 38 Q84 36 82 50Z", "#5a8424"), eyes(e(51, 56, 5, 6, "#fff") + e(68, 56, 5, 6, "#fff") + dot(52, 57, 2.4) + dot(67, 57, 2.4)), p("M52 68 Q60 64 68 68"), [[24, 50], [92, 40], [40, 88], [84, 84], [30, 74]].map(([x, y]) => dot(x, y, 3.5, "#7fae3a")).join("")].join("")),
    nuvem: () => prop("#1d6b41", "#2a8453", [p("M24 88 Q2 84 8 62 Q10 46 28 48 Q32 20 60 22 Q86 18 92 46 Q114 46 112 66 Q112 88 92 88Z", "#b98fd8"), flat("M92 48 Q112 48 110 66 Q110 86 92 86 H62 Q96 76 80 28 Q90 34 92 48Z", "#8f62b5"), e(46, 58, 9, 11, INK), e(74, 58, 9, 11, INK), dot(47, 58, 3.5, "#c8ff5c"), dot(73, 58, 3.5, "#c8ff5c"), p("M46 77 Q60 70 74 77"), [[26, 102], [50, 108], [74, 102], [96, 108], [38, 116], [86, 117]].map(([x, y]) => dot(x, y, 4, "#c8ff5c")).join("")].join(""))
  };

  // src/ui/art/characters/esqueletos.js
  var esqueletos = {
    heroi_esqueletos: () => mugshot("#2f2450", "#463770", g("translate(8.4 16.8) scale(.86)", [ribs, p("M34 100 Q60 122 86 100", "none", 'stroke="#ff4f8b" stroke-width="7" stroke-dasharray="1 10"'), skull({ sockets: false }), p("M28 44 L40 38 L50 46 L60 44 L70 46 L80 38 L92 44 L88 62 Q76 70 64 58 H56 Q44 70 32 62Z", "#ff4f8b"), flat("M36 50 L52 52 Q44 64 37 58Z M68 52 L84 50 L83 58 Q76 64 68 52Z", "#59f0d0"), p("M38 24 L60 -14 L82 24 Q60 14 38 24Z", "#59f0d0"), p("M46 11 L74 16 M52 0 L68 4", "none", 'stroke="#ffd34d" stroke-width="5"'), dot(60, -13, 6, "#ffd34d"), p("M12 116 L20 78", "none", 'stroke-width="11"'), p("M12 116 L20 78", "none", 'stroke="#8dff6b" stroke-width="5"'), p("M44 90 L20 96", "none", 'stroke="#ffd34d" stroke-width="7"')].join(""))),
    esqueleto: () => mugshot("#4a5a6e", "#62748c", [ribs, skull({ glow: "#8fdcff" }), p("M66 18 L62 28 L69 32 L64 40", "none", 'stroke-width="2.800"'), p("M30 34 Q18 28 16 14 M16 14 L10 18 M16 14 L22 12", "none", 'stroke="#f3ead3"')].join("")),
    arqueiro: () => mugshot("#3f5a3a", "#567550", [ribs, p("M10 124 Q18 92 36 84 Q22 30 60 6 Q98 30 84 84 Q102 92 110 124 H80 L78 90 H42 L40 124Z", "#4f7a35"), g("translate(9 12) scale(.85)", skull({ glow: "#ff6b5e" })), p("M24 38 Q32 16 60 6 Q88 16 96 38 Q60 18 24 38Z", "#3b5e27"), p("M106 18 Q130 66 100 118", "none", 'stroke-width="9"'), p("M106 18 Q130 66 100 118", "none", 'stroke="#c98a4b" stroke-width="4"'), p("M106 18 L88 70 L100 118", "none", 'stroke="#fff" stroke-width="2"'), p("M66 72 L120 66", "none", 'stroke-width="5"')].join("")),
    ossudo: () => mugshot("#4a1f2b", "#69303f", [p("M0 124 Q4 90 36 86 H84 Q116 90 120 124Z", "#3a3650"), e(22, 100, 17, 13, "#57527a"), e(98, 100, 17, 13, "#57527a"), skull({ glow: "#ff4f4f" }), p("M28 34 Q2 26 6 0 Q20 16 40 16Z M92 34 Q118 26 114 0 Q100 16 80 16Z", "#e8dcc0"), p("M24 60 Q20 12 60 10 Q100 12 96 60 L86 72 L84 44 L64 40 L60 62 L56 40 L36 44 L34 72Z", "#57527a"), flat("M94 58 L88 66 L86 42 L72 38 Q84 28 74 14 Q96 22 94 58Z", "#3a3650"), p("M60 10 V40", "none", 'stroke="#d9a441" stroke-width="5"')].join("")),
    reerguer: () => prop("#1f4a5e", "#2b6078", [p("M22 104 V44 Q22 8 60 8 Q98 8 98 44 V104Z", "#a9b0c0"), flat("M96 44 V104 H80 Q88 50 70 10 Q96 14 96 44Z", "#7f879c"), text(60, 42, 18, "R.I.P.", INK, "", 38), text(60, 58, 10, "volta já", INK, "", 32), p("M4 104 Q30 90 60 100 Q90 90 116 104 V122 H4Z", "#7a4f2f"), p("M50 104 V80 M50 84 L38 72 M50 80 L46 64 M52 80 L56 64 M54 82 L66 70", "none", 'stroke-width="11"'), p("M50 104 V80 M50 84 L38 72 M50 80 L46 64 M52 80 L56 64 M54 82 L66 70", "none", 'stroke="#f3ead3" stroke-width="5"'), p("M94 22 L84 40 H94 L86 58", "none", 'stroke="#ffd34d" stroke-width="6"')].join(""))
  };

  // src/ui/art/characters/goblins.js
  var shirt = (c) => p("M16 124 Q20 98 42 91 H78 Q100 98 104 124Z", c);
  var goblins = {
    heroi_goblins: () => mugshot("#4a3a1f", "#65512d", [shirt("#c2314f"), p("M44 92 L60 116 L76 92", "#fff27a"), p("M40 96 Q60 124 80 96", "none", 'stroke-width="9"'), p("M40 96 Q60 124 80 96", "none", 'stroke="#ffd34d" stroke-width="4.500"'), e(60, 113, 9, 9, "#ffd34d"), text(60, 118, 13, "$"), goblin2({ look: false, mouth: "M40 74 Q60 80 82 72 Q76 92 60 92 Q46 91 40 74Z" }), r(50, 77, 9, 8, "#ffd34d", 1, 'stroke-width="2"'), p("M30 46 H57 L55 60 Q46 66 34 60Z M63 46 H90 L86 60 Q74 66 65 60Z", INK), p("M57 49 H63"), text(44, 60, 14, "$", "#ffd34d"), text(76, 60, 14, "$", "#ffd34d"), p("M30 36 Q34 8 60 8 Q88 8 90 36 Q60 26 30 36Z", "#7443b5"), p("M20 40 Q60 22 100 40 L96 32 Q60 16 24 32Z", "#5b2f94"), p("M84 22 Q104 0 110 14 Q104 30 88 28Z", "#59f0d0")].join("")),
    batedor: () => mugshot("#5a7a4a", "#73965f", [shirt("#7a5a35"), goblin2({ look: false, mouth: "M50 82 Q60 78 70 82" }), p("M32 34 Q40 14 60 14 Q80 14 88 34 Q60 24 32 34Z", "#4f7a35"), r(29, 44, 28, 24, INK, 6), r(63, 44, 28, 24, INK, 6), r(54, 48, 12, 10, "#55506b", 2), e(43, 56, 10, 9, "#8fdcff"), e(77, 56, 10, 9, "#8fdcff"), dot(43, 57, 4), dot(77, 57, 4), p("M12 88 Q18 72 30 66 M108 88 Q102 72 90 66", "none", 'stroke="#241a2e" stroke-width="12"'), p("M12 88 Q18 72 30 66 M108 88 Q102 72 90 66", "none", 'stroke="#7cc24a" stroke-width="6"')].join("")),
    ladrao: () => mugshot("#3f3a5e", "#575180", [p("M74 62 Q118 60 116 96 Q114 122 84 122 Q60 110 74 62Z", "#c9a06a"), text(96, 104, 26, "$"), p("M72 66 Q84 56 98 62", "none", 'stroke-width="6"'), shirt("#e9e4f5"), p("M22 106 H98 M19 117 H101", "none", 'stroke-width="6"'), goblin2({ mood: "calmo" }), p("M28 50 Q46 42 60 50 Q74 42 92 50 L88 64 Q74 68 60 60 Q46 68 32 64Z", INK), e(46, 56, 6, 5, "#ffe98a"), e(74, 56, 6, 5, "#ffe98a"), dot(49, 56, 2.6), dot(77, 56, 2.6), p("M30 40 Q32 12 60 12 Q88 12 90 40 Q60 30 30 40Z", "#4a4560"), p("M30 40 Q60 30 90 40", "none", 'stroke-width="7"')].join("")),
    dinamite: () => mugshot("#8a3a24", "#ab5034", [shirt("#4a4560"), [30, 48, 66].map((x) => r(x, 92, 16, 34, "#e23b4e", 4)).join(""), p("M28 106 H84", "none", 'stroke="#ffd34d" stroke-width="6"'), goblin2({ mood: "medo", mouth: "M38 72 Q60 78 84 70 Q80 94 60 94 Q42 92 38 72Z" }), flat("M44 75 H76 L74 81 H46Z", "#fff"), r(50, 4, 20, 32, "#e23b4e", 4), p("M50 14 H70 M50 26 H70", "none", 'stroke="#ffd34d" stroke-width="4"'), p("M60 4 Q64 -8 78 0", "none", 'stroke="#f3e2bd"'), p("M80 0 L76 -8 L83 -4 L90 -8 L87 0 L92 7 L84 6 L78 10Z", "#ffd34d", 'class="spark"')].join("")),
    chefegoblin: () => mugshot("#5a2a4a", "#793d65", [p("M4 124 Q8 94 40 88 H80 Q112 94 116 124Z", "#27304f"), p("M46 90 L60 106 L74 90 L70 124 H50Z", "#fff"), p("M56 102 H64 L68 124 H52Z", "#e23b4e"), goblin2({ skin: "#5fa53f", dark: "#40782a" }), p("M32 38 L24 10 L30 10 L36 20 L38 4 H44 L47 20 L56 2 H64 L73 20 L76 4 H82 L84 20 L90 10 L96 10 L88 38 Q60 28 32 38Z", "#ffd34d"), dot(60, 24, 5, "#e23b4e"), p("M74 78 L98 84", "none", 'stroke="#fff8e6" stroke-width="7"'), p("M96 83 L102 85", "none", 'stroke="#ff7a2f" stroke-width="7"')].join("")),
    faca: () => prop("#6b3fa8", "#8352c4", g("rotate(38 60 60)", [p("M48 74 V14 Q50 2 72 -4 V74Z", "#b9a99c"), flat("M65 2 L70 0 V72 H65Z", "#e8dcd0"), dot(56, 30, 5, "#b5622e"), dot(62, 48, 4, "#b5622e"), dot(54, 58, 3, "#8f4a20"), dot(58, 16, 3, "#8f4a20"), p("M49 40 L53 43 L49 46", "#8352c4"), r(42, 74, 36, 9, "#6b4630", 3), r(50, 83, 20, 36, "#a5653c", 5), p("M50 94 H70 M50 104 H70", "none")].join("")))
  };

  // src/ui/art/characters/hacker.js
  var blue = (b) => prop("#2c4b9c", "#3a60bd", b);
  var violet = (b) => prop("#6b3fa8", "#8352c4", b);
  var green = (b) => prop("#1d6b41", "#2a8453", b);
  var teal = (b) => prop("#1f5f63", "#2c777b", b);
  var cable = (d, c, w = 5) => p(d, "none", `stroke-width="${w + 6}"`) + p(d, "none", `stroke="${c}" stroke-width="${w}"`);
  var win = (x, y, w, h, bar, body3 = "", fill = "#f3f0fa") => r(x, y, w, h, fill, 3) + p(`M${x} ${y + 13} H${x + w}`) + flat(`M${x + 2} ${y + 2} h${w - 4} v9.500 h${4 - w}z`, bar) + p(`M${x + w - 10} ${y + 4} l5 5 m0-5 l-5 5`, "none", 'stroke="#fff" stroke-width="2"') + body3;
  var antenna = (x, y, c) => p(`M${x} ${y} V${y - 14}`) + dot(x, y - 16, 4.5, INK) + dot(x, y - 16, 3, c);
  var hacker4 = {
    heroi_hacker: () => idPhoto("#2b2350", "#5b46a8", [
      p("M10 124 Q14 96 42 90 H78 Q106 96 110 124Z", "#6fb7e8"),
      p("M44 90 L60 106 L76 90 L84 96 L64 118 H56 L36 96Z", "#a9dbf7"),
      [[26, 110], [92, 108], [40, 120], [82, 120]].map(([x, y]) => p(`M${x} ${y - 6} a6 6 0 1 0 5 9 a5 5 0 0 1 -5 -9Z`, "#ffd34d", 'stroke-width="2"')).join(""),
      dot(60, 116, 2.5, "#fff"),
      p("M28 46 Q16 60 24 78 Q34 74 38 60Z M92 46 Q104 60 96 78 Q86 74 82 60Z", "#7a3fb0"),
      human({ skin: "#f0c6a0", dark: "#d19d74", look: false, mouth: "M50 80 Q62 86 72 76" }),
      r(35, 48, 23, 19, "#59f0d0", 6),
      r(62, 48, 23, 19, "#59f0d0", 6),
      p("M58 55 H62"),
      eyes(p("M40 58 Q46 53 53 58 M67 58 Q74 53 80 58", "none", 'stroke-width="4"')),
      p("M41 71 Q46 74 52 71 M68 71 Q74 74 79 71", "none", 'stroke="#b9805f" stroke-width="2.2"'),
      p("M30 44 Q28 18 50 12 Q84 4 100 30 Q112 44 104 66 Q96 60 94 48 Q90 40 88 44 Q60 32 30 44Z", "#ff4f8b"),
      flat("M84 16 Q98 26 102 40 Q106 50 102 60 Q97 54 95 46 Q88 32 78 14Z", "#cf2f69"),
      p("M29 47 Q60 32 90 47 L89 37 Q60 24 31 37Z", "#fff"),
      e(105, 71, 8, 8, "#fff"),
      p("M56 14 L60 32 M74 12 L76 34", "none", 'stroke="#fff" stroke-width="4"'),
      p("M14 84 L20 62 M8 68 L26 72", "none", 'stroke="#ffd34d" stroke-width="3"')
    ].join("")),
    // Fichas
    popup_ficha: () => idPhoto("#a03a6a", "#e0709c", [p("M44 100 L40 120 M76 100 L80 120", "none", 'stroke-width="9"'), win(18, 22, 84, 80, "#2f6fe0", eyes(e(46, 56, 9, 10, "#fff") + e(74, 56, 9, 10, "#fff") + dot(49, 57, 4) + dot(71, 57, 4)) + p("M42 74 Q60 96 78 74Z", "#4b1c22") + flat("M48 77 H72 L70 82 H50Z", "#fff"), "#ffe46b"), p("M8 44 L18 54 M112 44 L102 54", "none", 'stroke-width="7"'), g("rotate(9 86 98)", r(64, 88, 44, 18, "#e23b4e", 3) + text(86, 102, 12, "CLIQUE!", "#fff", "", 34))].join("")),
    folha_ficha: () => idPhoto("#6f7f8f", "#a5b4c2", [p("M44 96 L38 118 M74 96 L82 118", "none", 'stroke-width="6"'), p("M24 30 L46 18 L58 26 L78 14 L98 32 L90 50 L102 72 L86 98 L64 92 L42 104 L22 84 L30 62Z", "#fffaf0"), flat("M96 33 L88 50 L100 72 L85 96 L68 91 Q88 70 76 17Z", "#d6d0c4"), p("M46 18 L52 40 L24 30 M58 26 L52 40 M90 50 L76 44 M42 104 L46 88 M86 98 L78 82", "none", 'stroke-width="2"'), eyes(e(48, 58, 7, 8, "#fff") + e(72, 58, 7, 8, "#fff") + dot(49, 60, 3) + dot(71, 60, 3)), p("M40 48 L52 45 M80 48 L68 45"), p("M50 77 Q60 70 70 77")].join("")),
    // Deck inicial
    ping: () => blue([p("M26 112 L46 76 L66 112Z", "#8d95a8"), p("M22 50 Q20 92 66 92 L78 80 Q40 74 38 38Z", "#e9e4f5"), flat("M40 58 Q48 74 74 80 L66 90 Q40 90 34 70Z", "#b9b0d3"), p("M22 50 Q20 92 66 92 M52 66 L74 44"), dot(76, 42, 7, INK), dot(76, 42, 4.5, "#ff4f8b"), p("M78 22 Q96 24 98 42 M80 8 Q110 10 112 40", "none", 'stroke="#59f0d0" stroke-width="5"'), p("M92 60 l4 8 l8 1 l-6 6 l2 9 l-8-4 l-8 4 l2-9 l-6-6 l8-1Z", "#ffd34d")].join("")),
    script: () => blue([p("M26 22 Q14 22 14 34 H30 V100 Q30 112 42 112 H96 Q84 110 84 98 V34 Q84 22 72 22Z", "#fdf3d8"), p("M84 100 Q86 112 98 112 Q110 110 108 98 H46", "#ecd6a6"), p("M26 22 Q36 24 30 36", "none"), p("M42 42 l8 7 l-8 7 M56 57 h12", "none", 'stroke="#1f9d57" stroke-width="4.5"'), p("M42 70 H74 M42 81 H66", "none", 'stroke="#9a8f86" stroke-width="3"'), g("rotate(10 88 24)", r(64, 8, 50, 22, "#ffe46b", 2) + text(89, 24, 13, "Ctrl+C", INK, "", 40))].join("")),
    ram: () => blue([g("rotate(-9 60 66)", r(8, 44, 104, 42, "#2f9a5a", 4) + p("M12 86 H50 V80 H58 V86 H108 V96 H12Z", "#ffd34d") + [20, 34, 66, 80, 94].map((x) => p(`M${x} 87 V95`, "none", 'stroke-width="2.200"')).join("") + [16, 40, 64, 88].map((x) => r(x, 52, 17, 22, INK, 2)).join("")), p("M60 4 V34 M46 24 L60 40 L74 24", "none", 'stroke-width="14"'), p("M60 4 V34 M46 24 L60 40 L74 24", "none", 'stroke="#8dff6b" stroke-width="7"'), g("rotate(-7 84 104)", r(56, 95, 58, 18, "#fff", 8) + text(85, 108.5, 12, "100% REAL", "#1f9d57", "", 46))].join("")),
    sobrecarga: () => blue([g("rotate(-8 60 76)", r(10, 56, 100, 38, "#fff8e6", 8) + [30, 60, 90].map((x) => e(x, 75, 12, 12, "#d9cfc0") + dot(x - 4, 75, 2.2) + dot(x + 4, 75, 2.2)).join("")), r(48, 34, 26, 30, "#4a4560", 5), cable("M61 34 Q62 14 40 8", "#e23b4e"), p("M88 14 L72 44 H88 L78 70 L108 36 H92 L104 14Z", "#ffd34d", 'class="spark"'), p("M22 44 L12 30 L24 34 L22 18 L34 36", "#ff7a2f"), p("M14 108 Q30 98 44 108 T78 106", "none", 'stroke="#d8dbe8" stroke-width="5"')].join("")),
    firewall: () => green([p("M12 116 V52 H108 V116Z", "#b5523a"), p("M12 73 H108 M12 94 H108 M36 52 V73 M72 52 V73 M24 73 V94 M54 73 V94 M88 73 V94 M40 94 V116 M76 94 V116"), p("M14 54 Q8 34 22 22 Q24 34 32 36 Q30 16 46 4 Q46 24 58 30 Q64 20 62 8 Q80 18 80 36 Q86 32 86 22 Q106 34 106 54Z", "#ff7a2f"), p("M30 54 Q26 42 36 40 Q40 46 46 44 Q46 32 54 28 Q56 40 66 44 Q72 40 74 36 Q86 44 86 54Z", "#ffd34d"), eyes(dot(50, 72, 5, "#fff") + dot(72, 72, 5, "#fff") + dot(51, 73, 2.5) + dot(71, 73, 2.5)), p("M42 62 L55 67 M80 62 L67 67", "none", 'stroke-width="5"'), p("M50 88 Q61 80 72 88", "none", 'stroke-width="4.5"')].join("")),
    aspirador: () => idPhoto("#3f6b8a", "#7fb0cf", [p("M94 20 L84 62", "none", 'stroke-width="6"'), p("M84 14 L106 18 L102 34 L82 30Z", "#c8d0dd"), p("M88 22 L84 4 M96 22 L98 2", "none", 'stroke-width="3"'), e(60, 84, 52, 32, "#4a4560"), e(60, 76, 52, 32, "#e9e4f5"), flat("M110 78 Q104 104 64 106 Q92 92 88 50 Q110 60 110 78Z", "#b9b0d3"), e(60, 66, 27, 13, "#33304a"), eyes(e(50, 66, 5, 6, "#59f0d0", 'stroke="none"') + e(70, 66, 5, 6, "#59f0d0", 'stroke="none"')), p("M44 58 L55 62 M76 58 L65 62", "none", 'stroke="#59f0d0" stroke-width="3"'), p("M40 92 Q60 100 80 92"), e(24, 104, 9, 7, "#9a8f86"), e(13, 110, 6, 5, "#9a8f86")].join("")),
    drone: () => idPhoto("#8a5a3a", "#d6a06a", [p("M30 44 L10 26 M90 44 L110 26", "none", 'stroke-width="8"'), e(12, 22, 22, 6, "#c8f0ff", 'fill-opacity=".85"'), e(108, 22, 22, 6, "#c8f0ff", 'fill-opacity=".85"'), p("M24 50 Q26 24 60 24 Q94 24 96 50 Q94 74 60 74 Q26 74 24 50Z", "#59606f"), flat("M94 50 Q92 72 62 73 Q84 58 78 28 Q94 34 94 50Z", "#3e4452"), r(34, 38, 52, 22, "#1d2230", 10), eyes(e(48, 49, 6, 7, "#ffd34d", 'stroke="none"') + e(72, 49, 6, 7, "#ffd34d", 'stroke="none"')), p("M44 74 L42 86 M76 74 L78 86", "none", 'stroke-width="6"'), p("M40 84 L45 116 H75 L80 84Z", "#fff8e6"), p("M42 94 H78 L76 106 H44Z", "#ff4f8b"), e(60, 84, 21, 5, "#6b3a1f"), p("M86 92 Q92 98 86 104", "none", 'stroke="#fff"')].join("")),
    suporte: () => idPhoto("#2f6a5a", "#62b89c", [p("M12 124 Q16 96 42 90 H78 Q104 96 108 124Z", "#e9e4f5"), p("M46 90 L60 104 L74 90", "#c9c2dc"), p("M56 100 H64 L67 124 H53Z", "#2f6fe0"), human({ skin: "#8f5a3c", dark: "#6e412a", look: false, mouth: "M50 82 H70" }), eyes(e(48, 60, 7, 6.5, "#fff") + e(72, 60, 7, 6.5, "#fff") + dot(48, 62, 3) + dot(72, 62, 3) + flat("M40 52 H56 V59 H40Z M64 52 H80 V59 H64Z", "#7f4e33") + p("M41 59 H55.500 M64.500 59 H79", "none")), p("M34 46 Q30 16 60 14 Q90 16 86 46 Q78 34 60 34 Q42 34 34 46Z", "#2c1d3a"), p("M28 58 Q26 6 60 6 Q94 6 92 58", "none", 'stroke-width="9"'), p("M28 56 Q26 6 60 6 Q94 6 92 56", "none", 'stroke="#ff7a2f" stroke-width="3.500"'), r(20, 50, 17, 24, "#ff7a2f", 7), r(83, 50, 17, 24, "#ff7a2f", 7), p("M28 74 Q30 90 48 86", "none", 'stroke-width="3.500"'), dot(50, 85, 4.5), g("rotate(8 92 106)", r(74, 96, 36, 22, "#ffe46b", 1) + text(92, 106, 9, "JÁ TENTOU", INK, "", 30) + text(92, 114.5, 9, "REINICIAR?", INK, "", 30))].join("")),
    // Spam
    corrente: () => blue([[[20, 16], [44, 30], [70, 44]].map(([x, y], i) => g(`rotate(30 ${x} ${y})`, r(x - 14, y - 8, 32, 17, "none", 8, `stroke-width="10"`) + r(x - 14, y - 8, 32, 17, "none", 8, `stroke="${i % 2 ? "#a9b3c4" : "#dfe5ee"}" stroke-width="4.500"`))).join(""), p("M34 124 Q36 104 56 100 H84 Q104 104 106 124Z", "#b56fc0"), e(70, 40, 13, 10, "#e9e4f5"), p("M42 72 Q38 46 70 44 Q102 46 98 72Z", "#e9e4f5"), p("M46 66 Q48 52 70 52 Q92 52 94 66 L92 84 Q86 104 70 104 Q54 104 48 84Z", "#efc3a0"), e(60, 74, 9, 8, "#fff"), e(81, 74, 9, 8, "#fff"), dot(61, 75, 3), dot(80, 75, 3), p("M69 73 H72"), p("M60 90 Q70 98 81 90"), dot(52, 86, 3, "#ff9ec4"), dot(89, 86, 3, "#ff9ec4")].join("")),
    popup: () => blue([win(6, 8, 66, 50, "#e23b4e", text(39, 45, 24, "OI!", "#e23b4e"), "#fff"), win(42, 28, 70, 50, "#2f9a5a", text(77, 64, 20, "GRÁTIS", "#2f9a5a", "", 54), "#e9ffd8"), win(16, 58, 82, 56, "#2f6fe0", text(57, 88, 13, "VOCÊ GANHOU", INK, "", 68) + r(34, 94, 46, 15, "#ff4f8b", 7) + text(57, 105.5, 11, "RESGATAR", "#fff", "", 34), "#ffe46b")].join("")),
    responder: () => blue([[[-34, 32], [-12, 14], [12, 14], [34, 32]].map(([x, y]) => p(`M60 66 L${60 + x} ${y + 8}`, "none", 'stroke="#ffd34d" stroke-width="5" stroke-dasharray="6 7"') + g(`translate(${60 + x * 1.25 - 13} ${y - 10})`, r(0, 0, 26, 18, "#fff", 2) + p("M0 1 L13 11 L26 1", "none", 'stroke-width="2.400"'))).join(""), r(16, 58, 88, 56, "#fdf6e3", 4), p("M16 60 L60 92 L104 60 M16 112 L46 84 M104 112 L74 84"), dot(60, 88, 15, INK), dot(60, 88, 12, "#e23b4e"), text(60, 93.5, 15, "999", "#fff", "", 19)].join("")),
    newsletter: () => green([p("M18 22 H88 V104 Q88 114 98 114 H28 Q18 114 18 104Z", "#fffaf0"), p("M88 48 H106 V104 Q106 114 97 114 Q88 114 88 104Z", "#d6cdb8"), text(53, 40, 15, "NOTÍCIAS!", INK, "", 58), p("M26 46 H80", "none"), r(26, 52, 26, 24, "#8fdcff", 1), p("M28 74 L36 62 L42 69 L46 64 L51 74", "#2f9a5a", 'stroke-width="2"'), p("M58 55 H80 M58 63 H80 M58 71 H76 M26 84 H80 M26 92 H80", "none", 'stroke="#9a8f86" stroke-width="3"'), text(50, 107, 9, "cancelar (não clique)", "#9a8f86", "", 54), p("M98 4 Q86 6 84 20 L78 28 H116 L110 20 Q110 6 98 4Z", "#ffd34d"), dot(97, 31, 4)].join("")),
    marketing: () => idPhoto("#b8433a", "#ff8f6b", [p("M14 124 Q18 98 42 91 H78 Q102 98 106 124Z", "#7443b5"), p("M46 91 L60 108 L74 91", "#fff"), goblin2({ look: false, mouth: "M42 73 Q60 80 80 71 Q78 92 60 92 Q46 91 42 73Z" }), flat("M47 76 Q60 82 76 75 L74 82 Q60 87 49 82Z", "#fff"), p("M36 40 Q40 14 66 14 Q90 16 88 42 Q74 26 58 34 Q46 38 36 40Z", "#ffb52e"), r(31, 46, 26, 19, "#ffe98a", 4), r(63, 46, 26, 19, "#ffe98a", 4), p("M57 53 H63"), eyes(dot(47, 56, 4.5) + dot(73, 56, 4.5)), p("M96 78 L78 88 L82 102 L102 100Z M96 78 L118 64 L120 116 L102 100Z", "#ffd34d"), p("M96 78 L102 100", "none"), p("M10 88 L20 108 M22 82 L14 108", "none", 'stroke="#fff"')].join("")),
    // Bots
    chatbot: () => idPhoto("#4b3a8a", "#8f7ad8", [p("M30 124 Q32 102 50 98 H70 Q88 102 90 124Z", "#8d95a8"), dot(60, 112, 5, "#ff4f8b"), antenna(60, 24, "#ff4f8b"), p("M20 24 H100 Q110 24 110 34 V78 Q110 88 100 88 H58 L38 106 L40 88 H20 Q10 88 10 78 V34 Q10 24 20 24Z", "#fff"), flat("M100 27 Q107 27 107 34 V78 Q107 85 100 85 H80 Q96 60 88 27Z", "#d5cfe8"), eyes(dot(42, 52, 5) + dot(76, 52, 5) + flat("M34 44 H50 V50 H34Z M68 44 H84 V50 H68Z", "#fff") + p("M34 49 H50 M68 45 L84 41", "none", 'stroke-width="4.500"')), p("M44 70 Q62 72 76 62", "none", 'stroke-width="4.500"')].join("")),
    entregador: () => idPhoto("#2f5a8a", "#6fb0e0", [p("M28 38 L6 40 M92 26 L112 12", "none", 'stroke-width="8"'), g("rotate(-14 8 36)", e(8, 34, 22, 6, "#c8f0ff")), g("rotate(24 110 10)", e(110, 10, 20, 6, "#c8f0ff")), g("rotate(-10 60 44)", p("M24 46 Q26 20 60 20 Q94 20 96 46 Q94 70 60 70 Q26 70 24 46Z", "#e23b4e") + flat("M94 46 Q92 68 62 69 Q84 54 78 24 Q94 30 94 46Z", "#ac2236") + eyes(e(46, 44, 11, 12, "#fff") + e(74, 44, 11, 12, "#fff") + dot(43, 40, 4) + dot(79, 49, 4)) + p("M50 62 Q60 56 70 62")), p("M44 68 L48 82 M78 60 L80 76", "none", 'stroke-width="5"'), g("rotate(14 66 96)", r(40, 78, 52, 38, "#c98a4b", 3) + p("M40 90 H92 M66 78 V90") + text(66, 108, 13, "FRÁGIL", "#e23b4e", "", 38)), p("M20 74 L10 84 L20 86 L12 98", "none", 'stroke="#ffd34d" stroke-width="4"')].join("")),
    impressora: () => idPhoto("#3a1f3f", "#8a3a7a", [p("M34 44 V8 H86 V44Z", "#fffaf0"), p("M42 18 H78 M42 27 H72", "none", 'stroke="#c1272d" stroke-width="3"'), p("M12 50 Q12 40 22 40 H98 Q108 40 108 50 V96 H12Z", "#c8c2d8"), flat("M105 50 V94 H84 Q94 70 86 42 H98 Q105 42 105 50Z", "#988fb0"), eyes(p("M28 54 L52 62 Q44 74 32 68Z M92 54 L68 62 Q76 74 88 68Z", "#ff4f4f") + dot(42, 64, 3) + dot(78, 64, 3)), p("M22 80 H98 L92 94 H28Z", INK), p("M30 80 l5 8 l5-8 l5 8 l5-8 l5 8 l5-8 l5 8 l5-8 l5 8 l5-8 l5 8 l5-8", "#fff", 'stroke-width="2"'), p("M34 92 H86 L92 122 Q78 114 66 122 Q54 126 28 120Z", "#fffaf0"), text(60, 111, 14, "SOCORRO", "#c1272d", "", 42), p("M10 30 Q4 20 12 12 M110 30 Q116 20 108 12", "none", 'stroke="#c77dff" stroke-width="4"')].join("")),
    servidor: () => idPhoto("#1f3a4a", "#3f7a8f", [r(22, 6, 76, 112, "#3e4452", 5), flat("M95 9 V115 H80 V9Z", "#2b303c"), [14, 84, 100].map((y) => r(30, y, 60, 13, "#59606f", 2) + [38, 46, 54].map((x, i) => `<circle cx="${x}" cy="${y + 6.5}" r="2.600" fill="${["#44f08a", "#ffd34d", "#44f08a"][i]}" stroke="none"/>`).join("") + p(`M66 ${y + 6.5} H84`, "none", 'stroke-width="2.200"')).join(""), r(30, 32, 60, 46, "#1d2230", 4), eyes(p("M38 50 Q46 44 53 50 M67 50 Q74 44 82 50", "none", 'stroke="#59f0d0" stroke-width="4"')), p("M50 64 Q60 72 70 64", "none", 'stroke="#59f0d0" stroke-width="4"'), cable("M22 96 Q4 96 6 124", "#ff4f8b", 4), cable("M98 90 Q116 92 112 124", "#ffd34d", 4), p("M22 40 L8 32 M22 40 L6 46 M22 40 L12 22", "none", 'stroke="#fff" stroke-width="1.800"'), p("M100 26 q6-8 0-14 M108 30 q6-8 0-14", "none", 'stroke="#ff8a5c" stroke-width="3.500"')].join("")),
    atualizacao: () => violet([r(14, 14, 92, 68, "#4a4560", 6), r(22, 22, 76, 52, "#2f6fe0", 2), p("M52 82 H68 L72 98 H48Z M36 98 H84 V106 H36Z", "#4a4560"), p("M60 28 L74 42 H66 V52 H54 V42 H46Z", "#fff"), r(32, 58, 56, 10, "#fff", 4, 'stroke-width="2.600"'), flat("M34 60 H82 V66 H34Z", "#8dff6b"), g("rotate(-9 88 92)", r(64, 80, 52, 22, "#ffe46b", 2) + text(90, 96, 13, "99%... 99%", INK, "", 44)), dot(22, 100, 11, INK), dot(22, 100, 8.5, "#fff"), p("M22 94 V100 L27 103", "none", 'stroke-width="2.600"')].join("")),
    // Malware
    pendrive: () => violet([p("M6 100 Q30 88 60 98 Q90 88 114 100 V122 H6Z", "#6b4a35"), dot(24, 110, 3, "#a5876a"), dot(94, 112, 3, "#a5876a"), g("rotate(24 60 56)", r(46, 4, 28, 24, "#c8d0dd", 2) + r(51, 10, 6, 7, INK, 1) + r(63, 10, 6, 7, INK, 1) + r(38, 26, 44, 66, "#7ed348", 9) + flat("M79 35 V83 Q79 89 73 89 H68 Q76 60 70 29 H73 Q79 29 79 35Z", "#58a72c") + eyes(e(51, 46, 6, 7, "#fff") + e(68, 46, 6, 7, "#fff") + dot(52, 48, 3) + dot(67, 48, 3)) + p("M44 38 L55 42 M75 38 L64 42") + p("M48 60 Q60 68 72 58 Q68 72 58 72 Q50 70 48 60Z", "#4b1c22")), g("rotate(-10 34 86)", r(6, 76, 56, 18, "#fff", 1) + text(34, 89, 11, "fotos do rei", INK, "", 46)), p("M92 18 l5 7 M104 30 l-9 2 M108 14 l-4 6", "none", 'stroke="#c8ff5c" stroke-width="4"')].join("")),
    sequestro: () => violet([g("rotate(-28 60 60)", p("M54 4 L60 -6 L66 4 V74 H54Z", "#dfe5ee") + r(38, 74, 44, 9, "#d9a441", 3) + r(54, 83, 12, 26, "#6b4630", 4)), cable("M14 34 Q50 62 104 50 M12 78 Q56 60 106 88", "#a9b3c4", 4), p("M44 56 V42 Q44 26 60 26 Q76 26 76 42 V56", "none", 'stroke-width="13"'), p("M44 56 V42 Q44 26 60 26 Q76 26 76 42 V56", "none", 'stroke="#c8d0dd" stroke-width="6"'), r(32, 54, 56, 46, "#ffcb45", 6), flat("M85 60 V94 Q85 97 82 97 H72 Q80 76 76 57 H82 Q85 57 85 60Z", "#d99a1c"), eyes(e(50, 70, 5, 6, INK) + e(70, 70, 5, 6, INK)), p("M44 61 L55 65 M76 61 L65 65"), p("M50 86 Q60 80 70 86"), g("rotate(7 90 108)", r(62, 100, 54, 17, "#fff", 2) + text(89, 112.5, 11, "3 QUEIJOS", "#e23b4e", "", 44))].join("")),
    telaazul: () => blue([r(8, 10, 104, 78, "#3e4452", 6), r(16, 18, 88, 60, "#1f7fe8", 2), text(38, 52, 34, ":(", "#fff"), p("M60 30 H94 M60 39 H88 M60 48 H92", "none", 'stroke="#fff" stroke-width="3.500"'), text(60, 71, 11, "O ERRO É VOCÊ", "#fff", "", 70), p("M50 88 H70 L74 104 H46Z M32 104 H88 V113 H32Z", "#3e4452"), p("M104 10 L90 26 L98 34 L84 46", "none", 'stroke-width="2.600"'), p("M20 92 q-8 6-2 14 M102 92 q8 6 2 14", "none", 'stroke="#d8dbe8" stroke-width="4"')].join("")),
    mineracao: () => green([p("M4 118 Q8 84 34 78 Q60 62 88 78 Q112 86 116 118Z", "#4a4560"), [[30, 98], [84, 100], [58, 88]].map(([x, y]) => e(x, y, 12, 12, "#ffcb45") + text(x, y + 5.5, 15, "¢")).join(""), g("rotate(38 62 46)", p("M62 14 V92", "none", 'stroke-width="12"') + p("M62 14 V90", "none", 'stroke="#a5703f" stroke-width="5.500"') + p("M24 28 Q62 2 100 28 Q82 22 70 24 V32 H54 V24 Q42 22 24 28Z", "#c8d0dd")), p("M14 40 Q16 18 34 18 Q54 18 54 40Z", "#ffb52e"), p("M8 42 H60", "none", 'stroke-width="7"'), dot(34, 28, 8, INK), dot(34, 28, 5.5, "#fffbe0"), p("M22 22 L6 10 M20 32 L2 30", "none", 'stroke="#fff27a" stroke-width="4"')].join("")),
    golpista: () => idPhoto("#6a2f7a", "#b466c8", [p("M6 124 Q10 92 40 88 H80 Q110 92 114 124Z", "#c2314f"), p("M36 88 Q60 106 84 88 L92 100 Q60 122 28 100Z", "#fff4e0"), dot(42, 102, 2.5), dot(60, 108, 2.5), dot(78, 102, 2.5), human({ skin: "#e6ad84", dark: "#c4855c", look: false, mouth: "M46 78 Q60 82 76 74 Q74 88 60 88 Q50 87 46 78Z" }), flat("M50 80.500 Q60 83 73 78 L71 83 Q60 86 52 84Z", "#fff"), r(66, 78, 6, 6, "#ffd34d", 1, 'stroke-width="1.600"'), eyes(e(48, 58, 7, 6, "#fff") + e(72, 58, 7, 6, "#fff") + dot(52, 58, 3) + dot(76, 58, 3)), p("M39 50 Q47 44 55 51 M65 48 Q74 40 82 47", "none", 'stroke-width="4.500"'), p("M60 72 Q50 66 40 73 M60 72 Q70 66 80 71", "none", 'stroke-width="4"'), p("M34 48 Q30 24 60 24 Q90 24 86 48 Q80 36 60 36 Q40 36 34 48Z", "#2c1d3a"), p("M32 30 L28 4 L44 16 L60 0 L76 16 L92 4 L88 30 Q60 22 32 30Z", "#ffd34d"), r(74, 12, 18, 11, "#fff", 1, 'transform="rotate(12 82 17)" stroke-width="2"'), text(83, 21, 8, "1,99", INK, 'transform="rotate(12 82 17)"', 14), g("rotate(-10 20 100)", r(0, 84, 40, 28, "#fff", 2) + p("M0 85 L20 100 L40 85") + dot(20, 101, 5, "#e23b4e"))].join("")),
    // Passivas
    p_overclock: () => teal([r(28, 40, 64, 64, "#4a4560", 6), [40, 54, 68, 82].map((k) => p(`M${k} 40 V30 M${k} 104 V114 M28 ${k + 12} H18 M92 ${k + 12} H102`, "none", 'stroke="#ffd34d" stroke-width="5"')).join(""), r(40, 52, 40, 40, "#c8d0dd", 3), p("M60 84 Q42 82 44 64 Q50 68 51 60 Q52 38 66 24 Q64 42 74 50 Q84 60 78 74 Q72 84 60 84Z", "#ff7a2f"), p("M60 83 Q51 80 53 70 Q58 70 62 58 Q70 66 69 74 Q67 82 60 83Z", "#ffd34d")].join("")),
    p_turbinado: () => teal([r(16, 24, 88, 84, "#c8f0ff", 10), flat("M101 34 V98 Q101 105 94 105 H84 Q96 66 86 27 H94 Q101 27 101 34Z", "#93d0ec"), e(60, 66, 33, 33, "#33304a"), [0, 72, 144, 216, 288].map((a) => g(`rotate(${a} 60 66)`, p("M60 60 Q52 42 64 36 Q76 42 66 60Z", "#59f0d0", 'stroke-width="2.400"'))).join(""), dot(60, 66, 6, "#fff"), p("M26 24 V8 M20 12 L32 20 M32 12 L20 20 M94 24 V8 M88 12 L100 20 M100 12 L88 20", "none", 'stroke="#fff"'), p("M22 108 V118 M38 108 V114 M90 108 V118", "none", 'stroke="#c8f0ff" stroke-width="6"')].join("")),
    p_madrugada: () => prop("#1f2650", "#2c3569", [p("M78 10 Q44 14 44 48 Q46 82 84 82 Q60 104 32 88 Q8 68 20 36 Q38 6 78 10Z", "#ffe9a3"), eyes(p("M28 52 Q33 47 38 52", "none")), p("M30 66 Q36 70 40 66"), p("M96 22 V34 M90 28 H102 M72 40 V48 M68 44 H76", "none", 'stroke="#fff"'), r(64, 78, 48, 34, "#4a4560", 4), r(69, 83, 38, 22, "#59f0d0", 1), text(88, 99.5, 14, "03:47", INK, "", 30), p("M58 112 H118", "none", 'stroke-width="7"')].join("")),
    p_backup: () => teal([p("M28 80 Q6 80 8 60 Q10 44 28 44 Q32 18 60 18 Q88 18 92 44 Q114 44 112 64 Q110 80 92 80Z", "#fff"), flat("M92 46 Q110 46 109 63 Q108 77 92 77 H66 Q94 66 84 26 Q90 34 92 46Z", "#cfdcec"), r(38, 58, 44, 50, "#2f6fe0", 4), r(47, 58, 26, 17, "#c8d0dd", 1), r(63, 61, 5, 11, INK, 1), r(45, 84, 30, 24, "#fff", 1), p("M50 92 H70 M50 100 H64", "none", 'stroke="#9a8f86" stroke-width="2.600"'), eyes(dot(34, 48, 3) + dot(52, 48, 3)), p("M38 54 Q43 58 48 54", "none", 'stroke-width="2.600"')].join("")),
    p_residencial: () => teal([p("M60 8 L104 22 V58 Q102 94 60 114 Q18 94 16 58 V22Z", "#7ed348"), flat("M101 24 V58 Q99 91 62 110 Q92 70 74 15Z", "#58a72c"), p("M44 34 L58 50 L50 64 L64 78", "none", 'stroke-width="3"'), eyes(p("M34 46 l8 8 m0-8 l-8 8 M78 46 l8 8 m0-8 l-8 8", "none", 'stroke-width="4"')), p("M46 88 Q60 78 74 88"), g("rotate(-10 60 70)", r(14, 62, 92, 20, "#fff", 2, 'stroke="#d8243c" stroke-width="4"') + text(60, 77.5, 15, "EXPIRADO", "#d8243c", "", 72))].join(""))
  };

  // src/ui/art/characters/gosmas.js
  var green2 = { c: "#7ed348", dark: "#58a72c", light: "#d8ffb0" };
  var gosmas = {
    heroi_slime: () => mugshot("#3d4a3a", "#52624c", [slime({ ...green2, mood: "bravo", inside: g("translate(20 104) rotate(-14)", p("M4 0H26M9-6V6M15-7V7M21-5V5", "none", 'stroke="#e9ffd8" stroke-width="3"') + p("M26-6 L38 0 L26 6Z", "#e9ffd8", 'stroke="#e9ffd8"')) + g("translate(78 92) rotate(12)", p("M0 0 H12 V14 L22 18 V24 H0Z", "#8d5a35")), mouth: "M42 88 Q60 84 78 88 Q74 104 60 104 Q46 104 42 88Z" }), flat("M52 89 L56 96 L60 89Z M66 89 L70 96 L73 90Z", "#fff"), e(60, 36, 42, 10, "#5c6478"), e(60, 31, 42, 10, "#98a2b8"), p("M36 31 H84 M46 26 H74 M46 36 H74", "none", 'stroke-width="2.600"'), p("M22 34 Q18 50 22 56 Q28 52 27 38 M94 36 Q92 48 96 52 Q101 48 99 34", "#7ed348")].join("")),
    gosminha: () => mugshot("#5a6b8a", "#7385a6", g("translate(12 30) scale(.8)", slime({ ...green2, mood: "medo", mouth: "M54 90 Q60 86 66 90" }))),
    slimemedio: () => mugshot("#6b5a8a", "#8573a6", slime({ c: "#4fc4b0", dark: "#319484", light: "#cffff4", inside: g("translate(70 96)", p("M0 10 Q-4-2 10-2 Q10-14 20-14 Q30-12 27-2 L34 1 L27 5 Q28 16 12 16 Q2 16 0 10Z", "#ffd34d", 'stroke-width="2.600"') + dot(21, -7, 2)) })),
    slimegordo: () => mugshot("#7a3f55", "#99556d", [slime({ c: "#e87ab0", dark: "#bd4f86", light: "#ffe0ef", w: 1.12, inside: g("translate(74 100)", p("M0 0 Q2-12 15-12 Q28-12 30 0Z", "#e8a34a") + p("M-2 0 H32 V5 H-2Z", "#5fbf4f") + p("M0 5 H30 V9 Q28 13 15 13 Q2 13 0 9Z", "#e8a34a")), mouth: "M50 88 Q60 92 70 88" }), p("M40 100 Q60 110 80 100 M34 111 Q60 122 86 111", "none", 'stroke="#a53f73"')].join("")),
    gosma_ficha: () => mugshot("#4a7a96", "#6397b5", [p("M60 26 Q92 66 90 88 Q88 116 60 116 Q32 116 30 88 Q28 66 60 26Z", "#8fe05a"), flat("M88 88 Q86 114 62 114 Q82 98 70 42 Q90 70 88 88Z", "#61b234"), e(49, 84, 7, 8, "#fff"), e(71, 84, 7, 8, "#fff"), dot(50, 85, 3.2), dot(70, 85, 3.2), p("M55 101 Q60 105 65 101"), p("M42 74 Q46 62 52 56", "none", 'stroke="#e4ffc8" stroke-width="5"')].join(""))
  };

  // src/ui/art/characters/lobos.js
  var grey = { fur: "#8b93a8", dark: "#687088", muzzle: "#dfe3ec" };
  var body = (c, chest) => p("M12 124 Q14 94 40 86 H80 Q106 94 108 124Z", c) + p("M42 88 L50 108 L54 98 L60 116 L66 98 L70 108 L78 88Z", chest);
  var lobos = {
    heroi_lobo: () => mugshot("#33405e", "#4a5a80", [body("#3b3553", "#dfe3ec"), wolf({ ...grey, mood: "medo", fangs: false }), p("M30 34 Q36 14 64 18 Q88 22 92 40 Q80 34 70 38 L62 62 Q50 60 40 68 Q38 46 30 34Z", "#241a3a"), flat("M44 26 Q56 22 64 26 Q58 40 52 52 Q50 36 44 26Z", "#ff4f8b"), p("M16 52 Q14 4 60 4 Q106 4 104 52", "none", 'stroke-width="9"'), p("M16 50 Q14 4 60 4 Q106 4 104 50", "none", 'stroke="#59f0d0" stroke-width="3.500"'), r(6, 46, 18, 26, "#59f0d0", 7), r(96, 46, 18, 26, "#59f0d0", 7), p("M82 64 Q78 72 82 75 Q87 72 82 64Z", "#8fdcff", 'stroke-width="2"')].join("")),
    heroi_alfa: () => mugshot("#5e2230", "#7f3344", [p("M2 124 Q6 92 40 86 H80 Q114 92 118 124Z", "#27304f"), p("M42 88 L60 112 L78 88 L74 124 H46Z", "#fff"), p("M46 96 Q60 120 74 96", "none", 'stroke-width="7"'), p("M46 96 Q60 120 74 96", "none", 'stroke="#ffd34d" stroke-width="3.500"'), wolf({ fur: "#4a4560", dark: "#332f47", muzzle: "#b9a9a0", iris: "#ff6b5e" }), p("M34 32 Q40 10 74 12 Q92 16 88 34 Q74 24 34 32Z", "#ffcb45"), p("M30 48 H56 V56 Q54 64 43 64 Q31 63 30 48Z M64 48 H90 Q89 63 77 64 Q66 64 64 56Z", INK), p("M56 50 H64", "none"), flat("M35 51 H42 L37 58Z M69 51 H76 L71 58Z", "#ff8a5c"), p("M100 58 Q104 82 82 90", "none"), e(80, 90, 5, 4, INK)].join("")),
    filhote: () => mugshot("#5f7a9a", "#7a96b8", g("translate(10 16) scale(.84)", body("#a9a0b8", "#fff") + wolf({ fur: "#b5abc4", dark: "#9187a3", muzzle: "#fff", mood: "medo", iris: "#fff", fangs: false }) + e(60, 84, 13, 10, "#ff8fb5") + e(60, 84, 6, 5, "#fff") + p("M34 100 Q60 112 86 100", "none", 'stroke="#e23b4e" stroke-width="7"') + e(60, 110, 7, 7, "#ffd34d"))),
    lobocinza: () => mugshot("#4a566e", "#61708c", [body("#6b7389", "#dfe3ec"), wolf(grey), p("M36 98 Q60 114 84 98", "none", 'stroke-width="10"'), p("M36 98 Q60 114 84 98", "none", 'stroke="#a5703f" stroke-width="5"'), g("rotate(-4 60 113)", r(38, 104, 44, 16, "#ffd34d", 3) + text(60, 116, 11, "SEM DONO", INK, "", 38)), p("M84 36 L92 48 M89 33 L97 45", "none", 'stroke="#e79a9a" stroke-width="2.600"')].join("")),
    loboveloz: () => mugshot("#a55a24", "#c4742f", [p("M0 26 H14 M0 50 H8 M0 92 H16", "none", 'stroke="#fff" stroke-width="4"'), body("#7a5038", "#f1dcb8"), p("M40 92 Q14 84 2 98 L8 106 Q24 100 44 104Z", "#e23b4e"), wolf({ fur: "#b9784a", dark: "#92552d", muzzle: "#f1dcb8" }), p("M24 44 Q60 26 96 44 L96 50 Q60 34 24 50Z", INK), r(29, 43, 28, 21, "#8fdcff", 9), r(63, 43, 28, 21, "#8fdcff", 9), dot(45, 55, 4), dot(75, 55, 4), p("M57 52 H63"), p("M34 48 L40 46 M68 48 L74 46", "none", 'stroke="#fff"')].join("")),
    uivo: () => prop("#1f2650", "#2c3569", [e(66, 46, 40, 40, "#ffe9a3"), dot(80, 32, 7, "#e8c86a"), dot(56, 60, 5, "#e8c86a"), dot(84, 60, 4, "#e8c86a"), p("M20 122 Q24 86 42 74 L36 52 L48 58 L70 26 L74 40 Q70 58 62 66 L70 84 Q74 104 78 122Z", "#4a4560"), p("M56 50 L62 48", "none", 'stroke="#fff"'), p("M82 22 Q90 18 92 10 M90 32 Q100 28 104 18", "none", 'stroke="#59f0d0" stroke-width="4"')].join("")),
    rastreador: () => mugshot("#5a7050", "#728a66", [p("M14 124 Q18 96 42 90 H78 Q102 96 106 124Z", "#b9793f"), p("M34 34 Q10 40 12 80 Q22 98 34 80Z M86 34 Q110 40 108 80 Q98 98 86 80Z", "#7a4526"), p("M32 46 Q34 22 60 22 Q86 22 88 46 L84 74 Q78 96 60 96 Q42 96 36 74Z", "#c98a4b"), flat("M86 46 L82 74 Q76 94 62 94 Q78 72 74 25 Q86 32 86 46Z", "#a0662f"), p("M42 70 Q60 58 78 70 Q80 92 60 94 Q40 92 42 70Z", "#fbe6c4"), p("M50 66 Q60 60 70 66 Q68 76 60 77 Q52 76 50 66Z", INK), p("M60 77 V85 M50 85 Q60 91 70 85"), dot(48, 50, 4), dot(74, 50, 4), p("M40 42 L54 40 M66 40 L82 42"), e(74, 50, 15, 15, "#d8f3ff", 'fill-opacity=".45" stroke-width="4.500"'), p("M85 61 L102 78", "none", 'stroke-width="8"'), r(42, 104, 36, 14, INK, 4), text(60, 115, 11, "GPS ON", "#59f0a0", "", 28)].join("")),
    loboalfa: () => mugshot("#3a1f2b", "#55303f", [p("M-4 124 Q0 88 36 80 H84 Q120 88 124 124Z", "#332f47"), p("M10 96 L22 82 L26 98 L38 82 L44 102 L60 88 L76 102 L82 82 L94 98 L98 82 L110 96", "#4a4560"), wolf({ fur: "#4a4560", dark: "#332f47", muzzle: "#8d8499", iris: "#ff4f4f" }), p("M72 38 L86 68", "none", 'stroke="#e79a9a" stroke-width="3.500"'), p("M40 30 L46 4 L54 20 L60 0 L66 20 L74 4 L80 30 Q60 20 40 30Z", "#332f47"), flat("M47 82 L52 97 L57 84Z M73 82 L68 97 L63 84Z", "#fff")].join(""))
  };

  // src/ui/art/characters/neutras.js
  var neutras2 = {
    aposentado: () => idPhoto("#6b5a7a", "#a594b5", [
      p("M10 124 Q14 96 42 90 H78 Q106 96 110 124Z", "#7a9a5c"),
      p("M60 96 V124", "none", 'stroke-dasharray="1 9" stroke-width="5"'),
      p("M28 40 Q4 34 6 6 Q18 20 34 22Z M92 40 Q116 34 114 6 Q102 20 86 22Z", "#fff8e6"),
      human({ skin: "#eabf9c", dark: "#cf9c78", look: false, mouth: "" }),
      eyes(dot(47, 59, 3) + dot(73, 59, 3)),
      e(47, 59, 10, 9, "none"),
      e(73, 59, 10, 9, "none"),
      p("M57 58 H63"),
      p("M37 48 Q46 40 55 47 M65 47 Q74 40 83 48", "none", 'stroke="#fff" stroke-width="6"'),
      p("M34 68 Q46 76 60 70 Q74 76 86 68 Q92 108 60 118 Q28 108 34 68Z", "#fff"),
      flat("M85 72 Q90 106 62 116 Q78 100 74 73Z", "#d5d3e0"),
      p("M52 80 Q60 84 68 80"),
      e(60, 69, 7, 5.5, "#e79a86"),
      p("M30 42 Q30 12 60 12 Q90 12 90 42 Q60 34 30 42Z", "#d9a441"),
      flat("M88 40 Q88 16 68 14 Q78 26 77 37Z", "#ab7a26"),
      p("M60 12 V37", "none")
    ].join("")),
    mochileira: () => idPhoto("#a8542f", "#f0a05c", [
      r(12, 34, 96, 72, "#3f9a7a", 16),
      r(6, 16, 108, 20, "#ffcb45", 10),
      p("M24 16 V36 M96 16 V36 M20 60 H100", "none"),
      p("M22 124 Q24 98 44 92 H76 Q96 98 98 124Z", "#f7f3ea"),
      p("M38 94 V124 M82 94 V124", "none", 'stroke="#2a6b54" stroke-width="8"'),
      p("M32 40 Q22 70 32 92 Q42 90 42 60Z M88 40 Q98 70 88 92 Q78 90 78 60Z", "#5b2a1d"),
      human({ skin: "#a86a45", dark: "#85492b", mouth: "M48 78 Q60 82 72 78 Q68 90 60 90 Q52 90 48 78Z" }),
      p("M34 46 Q34 20 60 20 Q86 20 86 46 Q60 34 34 46Z", "#e0476a"),
      dot(48, 32, 2.4, "#fff"),
      dot(62, 27, 2.4, "#fff"),
      dot(75, 34, 2.4, "#fff"),
      e(98, 96, 15, 15, "#d9a441"),
      e(98, 96, 10, 10, "#fff8e6"),
      p("M98 88 L101 96 L98 104 L95 96Z", "#e23b4e", 'stroke-width="2"')
    ].join("")),
    pocao: () => prop("#2c4b9c", "#3a60bd", [r(48, 4, 24, 14, "#c98a4b", 3), p("M50 18 H70 V42 Q102 54 100 86 Q98 114 60 114 Q22 114 20 86 Q18 54 50 42Z", "#d9f5ff"), flat("M24 74 Q42 66 60 74 T97 72 Q104 110 60 111 Q18 110 24 74Z", "#ff5c7a"), dot(40, 86, 4, "#ffb3c1"), dot(80, 100, 5, "#ffb3c1"), r(32, 78, 56, 22, "#fff", 2), text(60, 94, 13, "GENÉRICA", INK, "", 48), p("M34 62 Q38 54 46 52", "none", 'stroke="#fff" stroke-width="5"')].join("")),
    quebragalho: () => idPhoto("#6f8a4a", "#a5c078", [
      p("M44 124 L42 70 L18 46 L10 50 M42 70 L28 40", "none", 'stroke-width="18"'),
      p("M44 124 L42 70 L18 46 M42 72 L29 43", "none", 'stroke="#9a6237" stroke-width="10"'),
      p("M76 84 L104 58 L112 62 M96 65 L98 46", "none", 'stroke-width="15"'),
      p("M76 84 L104 58 L110 61 M96 65 L98 49", "none", 'stroke="#9a6237" stroke-width="8"'),
      p("M36 124 Q42 90 36 50 L46 24 L56 34 L66 10 L74 34 L86 28 L82 54 Q78 92 86 124Z", "#b9793f"),
      flat("M80 54 Q76 92 84 124 H66 Q72 80 64 20 L73 38 L84 33Z", "#8f5a2b"),
      p("M40 88 L82 82 L83 96 L41 102Z", "#c8d0dd"),
      p("M50 87 L52 100 M66 84 L68 98", "none", 'stroke="#8d95a8" stroke-width="2"'),
      eyes(e(50, 56, 7, 8, "#fff") + e(70, 56, 7, 8, "#fff") + dot(51, 57, 3) + dot(69, 57, 3)),
      p("M50 72 Q60 80 71 71"),
      p("M66 10 Q76 -2 90 6 Q84 18 68 14Z", "#5fbf4f"),
      p("M20 44 Q6 40 6 28 Q20 28 24 42Z", "#5fbf4f")
    ].join(""))
  };

  // src/ui/art/characters/passivas.js
  var gold = (b) => prop("#a8742c", "#c08a3c", b);
  var teal2 = (b) => prop("#1f5f63", "#2c777b", b);
  var box = (x, y) => r(x, y, 48, 40, "#c98a4b", 3) + p(`M${x} ${y + 14} H${x + 48} M${x + 24} ${y} V${y + 14}`, "none");
  var passivas = {
    p_reposicao: () => gold(p("M28 74 A34 34 0 0 1 88 42 M92 50 A34 34 0 0 1 32 80", "none", 'stroke-width="15"') + p("M28 74 A34 34 0 0 1 88 42 M92 50 A34 34 0 0 1 32 80", "none", 'stroke="#fff8e6" stroke-width="8"') + p("M80 24 L100 44 L76 52Z M40 98 L20 78 L44 70Z", "#fff8e6")),
    p_equipe: () => gold([[-8, 26, "#d9b07c"], [56, 26, "#c1925a"], [22, 4, "#cfa36c"]].map(([x, y, c]) => g(`translate(${x} ${y}) scale(.62)`, p("M20 122 Q22 98 44 92 H76 Q98 98 100 122Z", "#59c9b0") + p("M32 22 L42 17 L50 21 L60 16 L70 21 L79 17 L88 23 L90 94 Q60 100 30 94Z", c) + e(47, 52, 6, 8, INK) + e(72, 52, 6, 8, INK) + p("M42 70 Q60 86 78 68", "none", 'stroke="#d8344a" stroke-width="6"'))).join("") + r(24, 96, 72, 18, "#ffcb45", 3) + text(60, 110, 14, "EQUIPE", INK, "", 48)),
    p_taxa: () => gold(g("rotate(-10 60 50)", r(14, 26, 92, 48, "#7fc46b", 4) + e(60, 50, 16, 16, "#d8f0c4") + text(60, 57, 20, "R$") + p("M24 36 V64 M96 36 V64", "none")) + p("M20 88 Q60 78 100 88 L92 112 H28Z", "#e23b4e") + text(60, 105, 16, "TAXA", "#fff", "", 36)),
    p_treinamento: () => gold(g("rotate(-14 60 60)", p("M18 60 H102", "none", 'stroke-width="13"') + p("M18 60 H102", "none", 'stroke="#c8d0dd" stroke-width="6"') + r(20, 30, 16, 60, "#e23b4e", 4) + r(84, 30, 16, 60, "#e23b4e", 4) + r(6, 40, 14, 40, "#4a4560", 4) + r(100, 40, 14, 40, "#4a4560", 4))),
    p_frete: () => gold(box(36, 42) + p("M4 46 H26 M10 62 H28 M4 78 H26", "none", 'stroke="#fff" stroke-width="5"') + p("M84 60 L112 30 L104 62 L116 74 L84 76Z", "#fff8e6") + text(60, 74, 11, "URGENTE", "#e23b4e", "", 38)),
    p_colete: () => teal2(p("M30 14 L46 10 Q60 26 74 10 L90 14 L94 40 Q86 48 92 62 V110 H28 V62 Q34 48 26 40Z", "#ff8a2f") + p("M60 22 V110", "none") + p("M30 74 H90 M30 90 H90", "none", 'stroke="#fff27a" stroke-width="8"') + p("M42 12 L46 66 M78 12 L74 66", "none", 'stroke="#fff27a" stroke-width="7"') + text(76, 60, 16, "+5", INK)),
    p_mochila: () => teal2(p("M44 24 Q44 6 60 6 Q76 6 76 24", "none", 'stroke-width="7"') + r(22, 20, 76, 92, "#e0476a", 20) + flat("M96 40 V92 Q96 110 78 110 H70 Q88 80 78 22 Q96 24 96 40Z", "#ab2f4e") + r(32, 66, 56, 36, "#ff7a9a", 8) + p("M32 78 H88", "none") + r(52, 74, 16, 11, "#ffd34d", 2) + p("M34 48 H86", "none", 'stroke="#ffd34d" stroke-width="5"')),
    p_cafeguilda: () => teal2(p("M82 50 Q112 46 108 70 Q104 90 80 86", "none", 'stroke-width="13"') + p("M82 50 Q112 46 108 70 Q104 90 80 86", "none", 'stroke="#fff8e6" stroke-width="6"') + p("M18 42 L26 104 Q54 114 80 104 L88 42Z", "#fff8e6") + e(53, 42, 35, 10, "#6b3a1f") + p("M53 62 L68 68 L65 86 L53 95 L41 86 L38 68Z", "#ff4f8b") + p("M40 26 Q32 16 40 6 M62 26 Q54 14 62 2", "none", 'stroke="#fff" stroke-width="5"'))
  };

  // src/ui/art/characters/ratos.js
  function head({ fur, dark, mood = "bravo", iris = "#fff", tooth = "#fffbe8", ears = true }) {
    const look = {
      bravo: p("M36 46 L53 53 M84 46 L67 53", "none", 'stroke-width="5"'),
      medo: p("M36 48 L50 43 M84 48 L70 43", "none", 'stroke-width="4"'),
      tedio: ""
    }[mood];
    return [
      ears ? e(27, 34, 18, 18, fur) + e(28, 36, 10, 10, "#f0a0a5", 'stroke="none"') + e(93, 34, 18, 18, fur) + e(92, 36, 10, 10, "#f0a0a5", 'stroke="none"') : "",
      p("M30 48 Q32 28 60 28 Q88 28 90 48 Q90 66 74 80 Q66 90 60 90 Q54 90 46 80 Q30 66 30 48Z", fur),
      flat("M88 48 Q88 66 73 78 Q66 88 60 88 Q74 70 72 32 Q88 34 88 48Z", dark),
      eyes(e(46, 57, 7.5, 8, iris) + e(74, 57, 7.5, 8, iris) + dot(48, 59, 3.3) + dot(72, 59, 3.3) + (mood === "tedio" ? p("M37 55 H54 M66 55 H83", "none", 'stroke-width="4.5"') : "")),
      look,
      p("M44 78 L22 72 M44 82 L20 84 M76 78 L98 72 M76 82 L100 84", "none", 'stroke-width="2"'),
      p("M55 86 L65 86 L64 97 L56 97Z", tooth, 'stroke-width="2.6"'),
      p("M60 87 V97", "none", 'stroke-width="2"'),
      e(60, 80, 8, 6.5, "#ff8fa3"),
      dot(57.5, 78, 1.8, "#fff")
    ].join("");
  }
  var ratos = {
    heroi_ratos: () => mugshot("#4a2b45", "#6a3f60", [
      p("M4 124 Q8 94 40 88 L80 88 Q112 94 116 124Z", "#8e1f45"),
      p("M36 88 Q60 104 84 88 L94 98 Q60 122 26 98Z", "#fff4e0"),
      dot(44, 102, 2.5),
      dot(60, 107, 2.5),
      dot(76, 102, 2.5),
      head({ fur: "#8c8798", dark: "#6a6478", mood: "tedio", iris: "#ffe98a" }),
      p("M50 95 Q60 101 70 95", "none", 'stroke-width="2.6"'),
      e(74, 57, 12, 12.5, "none", 'stroke="#ffd34d" stroke-width="3.5"'),
      p("M85 62 Q94 76 90 92", "none", 'stroke="#ffd34d" stroke-width="2.4"'),
      g("rotate(-7 60 22)", p("M34 34 L28 6 L44 17 L60 0 L76 17 L92 6 L86 34 Q60 26 34 34Z", "#ffd34d") + flat("M84 32 L89 12 L76 20 L74 29Z", "#d99a1c") + p("M50 19 L74 24 L52 29Z", "#fff0a6", 'stroke-width="2.4"') + dot(28, 6, 4, "#ff4f8b") + dot(92, 6, 4, "#59f0d0")),
      p("M100 78 V122", "none", 'stroke="#a5703f" stroke-width="7"'),
      p("M84 78 Q86 58 100 58 Q114 58 116 78Z", "#d8344a")
    ].join("")),
    rato: () => mugshot("#6f7f63", "#8a9b7c", [
      p("M18 124 Q20 98 42 90 L78 90 Q100 98 102 124Z", "#3b3553"),
      p("M50 94 V112 M70 94 V112", "none", 'stroke="#fff" stroke-width="2.6"'),
      head({ fur: "#9b8f86", dark: "#776b63" }),
      p("M54 30 L48 8 L58 18 L62 2 L66 18 L76 9 L68 30Z", "#59f0a0"),
      dot(101, 44, 3, "#ffd34d")
    ].join("")),
    ratazana: () => mugshot("#7a5a41", "#96735a", [
      p("M4 124 Q8 92 40 86 L80 86 Q112 92 116 124Z", "#6b4630"),
      p("M34 92 L48 122 M86 92 L72 122", "none", 'stroke="#2c1d3a" stroke-width="6"'),
      head({ fur: "#a06a45", dark: "#7a4b2d", iris: "#ffdf6b", tooth: "#ffd34d" }),
      p("M104 22 L94 30 L106 34 L111 30Z", "#7a5a41"),
      p("M34 44 L88 62", "none", 'stroke-width="4"'),
      e(74, 57, 11, 11, INK),
      p("M38 66 L50 74 M40 73 L48 67", "none", 'stroke="#f3c0a0" stroke-width="2.6"')
    ].join("")),
    guardarato: () => mugshot("#50627e", "#6b7f9e", [
      p("M108 0 V124", "none", 'stroke="#a5703f" stroke-width="7"'),
      p("M97 34 L119 34 L122 6 L94 6Z", "#e8c25a"),
      p("M101 32 V10 M108 32 V8 M115 32 V10", "none", 'stroke-width="2"'),
      p("M8 124 Q10 94 40 88 L80 88 Q104 94 106 124Z", "#4668b0"),
      p("M60 92 L72 98 L69 114 L60 121 L51 114 L48 98Z", "#ffd34d"),
      text(60, 112, 13, "G"),
      head({ fur: "#b0a7b5", dark: "#877d8f", mood: "bravo" }),
      p("M26 42 Q26 10 60 10 Q94 10 94 42Z", "#a9b3c4"),
      flat("M92 40 Q92 16 68 12 Q80 24 79 40Z", "#7f8a9f"),
      p("M18 42 H102", "none", 'stroke-width="7"'),
      p("M20 42 H100", "none", 'stroke="#c8d0dd" stroke-width="3"'),
      [38, 50, 62, 74].map((x) => dot(x, 24, 2.4) + dot(x + 6, 33, 2.4)).join(""),
      p("M94 28 H112", "none", 'stroke-width="7"')
    ].join("")),
    rato_ficha: () => mugshot("#8a6d8f", "#a588aa", g("translate(12 18) scale(.8)", p("M22 130 Q26 98 44 90 L76 90 Q94 98 98 130Z", "#cfc6d6") + head({ fur: "#cfc6d6", dark: "#a89db3", mood: "medo" }))),
    ninhada: () => prop("#8a5a1c", "#a8742c", [
      p("M6 104 L30 58 L112 78 L112 112 L6 112Z", "#ffcf4a"),
      p("M6 104 L112 90", "none"),
      e(38, 84, 7, 5, "#d99a1c"),
      e(92, 104, 8, 5, "#d99a1c"),
      e(50, 106, 6, 4, "#d99a1c"),
      g("translate(4 20) scale(.44)", head({ fur: "#9b8f86", dark: "#776b63" })),
      g("translate(62 24) scale(.44)", head({ fur: "#cfc6d6", dark: "#a89db3", mood: "medo" })),
      g("translate(30 2) scale(.52)", head({ fur: "#a06a45", dark: "#7a4b2d" }))
    ].join(""))
  };

  // src/ui/art/characters/shinobi.js
  var steel = "#dfe5ee";
  var steelDark = "#a3adc0";
  var night = "#3b3560";
  var nightDark = "#28223f";
  var red = "#e23b4e";
  var forge = (b) => prop("#8a3f1f", "#a9522b", b);
  var smokeBg = (b) => prop("#3b3560", "#4b4478", b);
  var blow = (b) => prop("#a8233f", "#c43550", b);
  var puff = (x, y, k = 1, c = "#cfc8e6") => g(`translate(${x} ${y}) scale(${k})`, p("M-26 12 Q-40 8 -34 -6 Q-32 -20 -16 -16 Q-8 -30 6 -22 Q22 -28 26 -12 Q40 -8 34 6 Q32 16 18 14 Q4 22 -8 14 Q-18 20 -26 12Z", c));
  var kunaiShape = p("M60 6 L78 46 L60 74 L42 46Z", steel) + flat("M61 12 L75 46 L61 69Z", steelDark) + r(54, 72, 12, 26, red, 2) + p("M54 80 H66 M54 88 H66", "none", 'stroke-width="2.4"') + e(60, 106, 9, 9, "none", 'stroke-width="9"') + e(60, 106, 9, 9, "none", `stroke="${steelDark}" stroke-width="3.5"`);
  var blade = (d, hi) => p(d, steel) + flat(hi, steelDark);
  var ninja = ({ cloth = night, dark = nightDark, skin = "#eab690", band = red, mood = "M36 48 L55 53 M84 48 L65 53" }) => [
    p("M30 54 Q28 18 60 18 Q92 18 90 54 Q92 92 60 94 Q28 92 30 54Z", cloth),
    flat("M88 54 Q90 90 62 92 Q80 70 74 22 Q90 30 88 54Z", dark),
    p("M33 47 Q60 40 87 47 L86 65 Q60 71 34 65Z", skin),
    eyes(e(47, 57, 7, 6, "#fff") + e(73, 57, 7, 6, "#fff") + dot(49, 57, 3) + dot(71, 57, 3)),
    p(mood, "none", 'stroke-width="4.5"'),
    p("M30 41 Q60 28 90 41 L90 31 Q60 18 31 31Z", band)
  ].join("");
  var robe = (c, dark) => p("M14 124 Q16 98 42 90 H78 Q104 98 106 124Z", c) + p("M42 90 L64 124 M78 90 L56 116", "none", `stroke="${dark}" stroke-width="6"`);
  var shinobi4 = {
    heroi_shinobi: () => idPhoto("#27204a", "#5b4a9c", [
      p("M100 20 L62 100", "none", 'stroke-width="11"'),
      p("M100 20 L62 100", "none", `stroke="${red}" stroke-width="5"`),
      p("M88 30 L108 38", "none", 'stroke-width="8"'),
      p("M88 34 Q112 26 119 40 Q108 40 106 50 Q98 42 88 44Z", red),
      p("M6 124 Q10 94 40 88 H80 Q110 94 114 124Z", nightDark),
      p("M40 88 L62 124 M80 88 L58 118", "none", 'stroke="#6b5fa5" stroke-width="7"'),
      p("M28 96 Q60 114 92 96 L88 80 Q60 94 32 80Z", red),
      ninja({ skin: "#dba57c" }),
      r(46, 25, 28, 14, steel, 3),
      p("M53 32 H67 M60 27.500 V36.500", "none", 'stroke-width="2.4"'),
      p("M26 22 Q30 8 44 8 L52 16 L60 2 L68 16 L80 8 Q92 10 94 24 Q60 10 26 22Z", "#1b1630"),
      g("rotate(-9 24 104)", r(6, 92, 40, 20, "#ffe46b", 1) + text(26, 106, 10, "ALUGA-SE", INK, "", 34))
    ].join("")),
    kunai: () => blow(g("rotate(38 60 60)", kunaiShape)),
    clone_ficha: () => idPhoto("#4a4580", "#7a72b8", [g("translate(6 0)", robe("#6b63a0", nightDark) + ninja({ cloth: "#6b63a0", dark: "#4f487d", band: "#59c9b0" })), p("M20 22 L34 10 M100 24 L88 10 M12 60 H24", "none", 'stroke="#fff"'), g("rotate(-8 60 106)", r(28, 96, 66, 19, "#fff", 2) + text(61, 110, 12, "AMOSTRA", red, "", 50))].join("")),
    aprendiz: () => idPhoto("#4f8a6b", "#86c79f", [
      robe("#f7f3ea", "#cfc8b8"),
      p("M22 112 H98", "none", `stroke="#fff" stroke-width="8"`),
      p("M22 108 H98 M22 116 H98 M60 112 L52 124 M60 112 L70 124", "none", 'stroke-width="2.6"'),
      human({ skin: "#f0c49c", dark: "#d19f74", mood: "medo", mouth: "M50 80 Q60 88 70 80 Q66 76 60 78 Q54 76 50 80Z" }),
      p("M33 46 Q28 16 60 14 Q92 16 87 46 L78 32 L68 40 L60 28 L50 40 L42 32Z", "#2c1d3a"),
      e(60, 12, 11, 8, "#2c1d3a"),
      p("M33 42 Q60 30 87 42 L87 34 Q60 21 34 34Z", "#fff"),
      dot(60, 32, 3.5, red),
      p("M74 66 L86 72 M75 73 L85 65", "none", 'stroke="#f7d9b8" stroke-width="5"'),
      dot(80, 69, 1.5)
    ].join("")),
    ferreira: () => idPhoto("#8a3f1f", "#f08a3c", [
      p("M12 124 Q16 96 42 90 H78 Q104 96 108 124Z", "#c2314f"),
      p("M40 92 V124 H80 V92 Q60 104 40 92Z", "#7a5038"),
      human({ skin: "#e6b48f", dark: "#c48c66", mood: "calmo", look: false, mouth: "M48 78 Q60 88 72 78" }),
      p("M32 50 Q26 18 60 16 Q94 18 88 50 Q82 34 60 34 Q38 34 32 50Z", "#e9e4f5"),
      e(60, 10, 14, 11, "#e9e4f5"),
      p("M46 6 L74 14", "none", `stroke="${red}" stroke-width="4"`),
      p("M36 46 Q60 38 84 46", "none", 'stroke-width="6"'),
      r(35, 48, 23, 19, "#ffb340", 7),
      r(62, 48, 23, 19, "#ffb340", 7),
      eyes(dot(47, 58, 3.5) + dot(73, 58, 3.5)),
      p("M40 54 L46 51 M67 54 L73 51", "none", 'stroke="#fff"'),
      p("M40 72 L46 74 M80 72 L74 74", "none", 'stroke="#b5795a" stroke-width="2"'),
      p("M100 124 V74", "none", 'stroke-width="10"'),
      p("M100 124 V76", "none", 'stroke="#c98a4b" stroke-width="4"'),
      r(84, 58, 34, 20, "#8d95a8", 3),
      p("M88 48 L84 40 M100 46 V36 M112 48 L117 40", "none", 'stroke="#ffd34d"')
    ].join("")),
    clone_malfeito: () => idPhoto("#5a4a8a", "#9484cc", [
      puff(20, 100, 0.8),
      puff(102, 96, 0.7),
      robe(night, "#6b5fa5"),
      p("M30 58 Q22 22 56 18 Q96 14 92 50 Q98 88 64 95 Q26 96 30 58Z", "#59508c"),
      flat("M90 50 Q96 86 66 93 Q86 70 76 20 Q92 28 90 50Z", "#423a6d"),
      p("M34 50 Q58 38 90 50 L86 72 Q58 74 36 66Z", "#eab690"),
      eyes(e(46, 58, 10, 10, "#fff") + e(76, 62, 5.5, 5.5, "#fff") + dot(43, 60, 3) + dot(78, 61, 2.5)),
      p("M36 43 L54 42 M68 53 L84 50", "none", 'stroke-width="4.5"'),
      p("M32 38 Q58 20 92 42 L93 33 Q60 10 34 29Z", red),
      p("M50 82 Q60 76 70 84", "none", 'stroke-width="3"'),
      p("M88 84 Q104 80 108 62", "none", 'stroke-width="14"'),
      p("M88 84 Q104 80 108 62", "none", 'stroke="#59508c" stroke-width="7"'),
      p("M104 58 V44 M109 58 L112 46 M100 60 L95 50 M113 62 L120 54 M99 66 L91 63 M112 68 L120 68", "none", 'stroke-width="7"'),
      p("M104 58 V45 M109 58 L112 47 M100 60 L95 51 M113 62 L119 55 M99 66 L92 63 M112 68 L119 68", "none", 'stroke="#eab690" stroke-width="3"')
    ].join("")),
    sapo_burocrata: () => idPhoto("#4a6a8a", "#84a9cc", [
      p("M10 124 Q14 100 40 94 H80 Q106 100 110 124Z", "#6b6480"),
      p("M44 95 L60 112 L76 95 L72 124 H48Z", "#fff"),
      p("M56 106 H64 L68 124 H52Z", "#2f6fe0"),
      e(38, 36, 17, 17, "#8fae4a"),
      e(82, 36, 17, 17, "#8fae4a"),
      p("M16 66 Q18 40 60 40 Q102 40 104 66 Q102 100 60 100 Q18 100 16 66Z", "#8fae4a"),
      flat("M102 66 Q100 98 62 98 Q94 82 82 44 Q102 50 102 66Z", "#6a8530"),
      eyes(e(38, 36, 11, 11, "#fff") + e(82, 36, 11, 11, "#fff") + dot(40, 39, 4) + dot(80, 39, 4) + flat("M27 25 H49 V33 H27Z M71 25 H93 V33 H71Z", "#8fae4a") + p("M27 33 H49 M71 33 H93")),
      e(38, 38, 15, 14, "none"),
      e(82, 38, 15, 14, "none"),
      p("M53 38 H67"),
      p("M30 78 Q60 72 90 78"),
      dot(55, 60, 1.8),
      dot(65, 60, 1.8),
      g("rotate(12 98 96)", r(84, 98, 28, 12, red, 2) + p("M92 98 Q90 82 98 80 Q106 82 104 98Z", "#c98a4b")),
      g("rotate(-10 22 104)", r(6, 88, 34, 32, "#fdf6e3", 2) + p("M11 96 H34 M11 103 H30", "none", 'stroke="#9a8f86" stroke-width="2.4"') + text(23, 116, 9, "VIA 3", red, "", 20))
    ].join("")),
    espada_usada: () => forge(g("rotate(40 60 60)", blade("M50 78 V12 L60 -4 L70 12 V78Z", "M61 0 L68 12 V77 H61Z") + p("M70 28 L64 32 L70 36", "#a9522b") + p("M52 52 h10 M52 44 h6", "none", 'stroke="#a5703f"') + r(38, 77, 44, 10, "#c9973c", 3) + r(54, 87, 12, 24, "#6b3f27", 3) + e(60, 115, 7, 7, "#c9973c")) + g("rotate(-10 34 88)", p("M8 76 H50 L60 88 L50 100 H8Z", "#ffe46b") + dot(50, 88, 3) + text(29, 93, 12, "USADA", INK, "", 32))),
    katana: () => forge(g("rotate(42 60 60)", blade("M54 80 Q48 30 62 -8 L70 -2 Q60 34 66 80Z", "M62 80 Q58 34 67 -3 L70 -2 Q60 34 66 80Z") + e(60, 82, 15, 6, "#ffd34d") + r(53, 87, 14, 36, red, 4) + p("M53 94 L67 102 M67 94 L53 102 M53 107 L67 115 M67 107 L53 115", "none", 'stroke="#fff" stroke-width="2.6"')) + g("rotate(8 84 92)", r(58, 80, 54, 26, "#fdf6e3", 3) + text(85, 91, 9, "PARCELA", INK, "", 36) + text(85, 102, 11, "3 de 12", red, "", 32))),
    bomba_fumaca: () => smokeBg(puff(28, 34, 0.9) + puff(94, 40, 0.8) + puff(24, 98, 0.8) + puff(98, 100, 0.9) + e(60, 68, 32, 32, "#4a4560") + flat("M86 56 Q96 88 64 98 Q82 80 76 44Z", "#312a4a") + r(52, 28, 16, 14, "#8d95a8", 3) + p("M60 28 Q62 14 76 14", "none", 'stroke="#f3e2bd" stroke-width="4"') + p("M78 14 L74 5 L82 9 L88 2 L88 11 L96 14 L87 18 L84 25Z", "#ffd34d", 'class="spark"') + p("M40 58 Q44 50 52 48", "none", 'stroke="#fff" stroke-width="4"') + eyes(dot(50, 68, 4, "#fff") + dot(70, 68, 4, "#fff")) + p("M50 80 Q60 86 70 80", "none", 'stroke="#fff"')),
    shuriken: () => blow(g("rotate(18 60 60)", p("M60 2 L74 44 L118 60 L76 74 L60 118 L46 74 L2 60 L44 46Z", steel) + flat("M60 2 L74 44 L60 60Z M118 60 L76 74 L60 60Z M60 118 L46 74 L60 60Z M2 60 L44 46 L60 60Z", steelDark) + e(60, 60, 11, 11, INK) + e(60, 60, 6, 6, "#c43550")) + p("M10 20 Q20 10 32 10 M110 100 Q100 110 88 110", "none", 'stroke="#fff" stroke-width="4"')),
    discipulo: () => idPhoto("#c2452f", "#ffab4a", [
      p("M18 112 Q4 86 20 66 Q18 82 30 84 Q26 58 42 46 Q40 60 50 62 L78 62 Q82 44 78 34 Q98 48 92 78 Q104 74 102 60 Q118 88 102 114Z", "#ffd34d"),
      robe("#ff7a2f", "#a93f12"),
      human({ skin: "#c98a5c", dark: "#a56a40", mood: "bravo", mouth: "M44 74 Q60 70 76 74 Q74 92 60 92 Q46 92 44 74Z" }),
      flat("M48 76 H72 L71 81 H49Z", "#fff"),
      p("M32 46 L22 26 L38 28 L38 8 L52 20 L62 2 L70 20 L86 8 L84 28 L98 28 L88 46 Q60 32 32 46Z", "#7a2414"),
      p("M33 46 Q60 33 87 46 L87 38 Q60 25 34 38Z", "#2f6fe0"),
      text(60, 41, 9, "Nº 1", "#fff", "", 15)
    ].join("")),
    raposa: () => idPhoto("#3f7a6b", "#7ac2ab", [
      p("M18 124 Q22 98 44 92 H76 Q98 98 102 124Z", "#e8762c"),
      p("M46 94 L60 122 L74 94Z", "#fff"),
      p("M28 54 L22 6 L54 32Z", "#e8762c"),
      flat("M31 42 L28 20 L45 34Z", INK),
      p("M92 54 L98 6 L66 32Z", "#e8762c"),
      flat("M89 42 L92 20 L75 34Z", INK),
      p("M24 50 Q34 26 60 28 Q86 26 96 50 L108 66 L86 74 L60 98 L34 74 L12 66Z", "#f28a3c"),
      flat("M96 52 L106 65 L85 72 L62 94 Q80 66 74 31 Q90 36 96 52Z", "#c9601c"),
      p("M12 66 L38 62 L60 78 L82 62 L108 66 L86 74 L60 98 L34 74Z", "#fff"),
      e(60, 92, 6, 5, INK),
      p("M38 54 Q45 48 51 56 M82 54 Q75 48 69 56", "none", 'stroke-width="4.5"'),
      p("M34 40 Q60 26 86 40 L84 24 Q60 10 36 24Z", "#2f5fc0"),
      p("M30 38 Q60 26 92 40", "none", 'stroke-width="6"'),
      r(50, 17, 20, 13, "#fff", 1),
      p("M50 17 L60 25 L70 17", "none", 'stroke-width="2.4"'),
      g("rotate(9 92 104)", r(74, 90, 40, 27, "#fdf6e3", 2) + p("M74 90 L94 106 L114 90") + dot(94, 106, 4, red))
    ].join("")),
    tutorial: () => blow(g("rotate(-7 60 60)", r(30, 4, 60, 110, INK, 9) + r(36, 14, 48, 88, "#8fdcff", 2) + p("M44 102 Q46 78 60 76 Q74 78 76 102Z", night) + e(60, 62, 14, 15, night) + r(49, 57, 22, 9, "#eab690", 3) + dot(55, 62, 2) + dot(65, 62, 2) + p("M74 84 L82 62", "none", 'stroke="#fff" stroke-width="4"') + p("M52 36 L52 20 L68 28Z", "#fff") + r(36, 95, 48, 7, "#fff", 0, 'stroke-width="2"') + flat("M37 96 H62 V101 H37Z", red)) + g("rotate(8 96 28)", p("M86 38 V22 L94 22 L98 10 Q104 10 103 20 H113 L110 38Z", "#ffd34d") + r(78, 21, 8, 18, "#2f6fe0", 1))),
    grito: () => blow(p("M52 6 L62 16 L74 2 L80 16 L96 8 L96 22 L114 22 L106 36 L118 48 L104 54 L110 70 L92 66 L84 78 L74 66 L58 70 L58 56 L44 50 L54 40 L44 24 L58 24Z", "#fff") + text(82, 36, 13, "GOLPE", red, "", 40) + text(82, 51, 13, "FINAAAL!", red, "", 46) + g("translate(-14 40) scale(.74)", p("M24 122 Q26 100 44 94 H76 Q94 100 96 122Z", night) + p("M30 54 Q28 18 60 18 Q92 18 90 54 Q92 94 60 96 Q28 94 30 54Z", "#59508c") + p("M34 42 Q60 34 86 42 L87 84 Q60 98 33 84Z", "#eab690") + p("M40 54 L52 59 L40 64 M80 54 L68 59 L80 64", "none", 'stroke-width="4.5"') + p("M42 70 Q60 62 78 70 Q78 92 60 92 Q42 92 42 70Z", "#4b1c22") + flat("M50 86 Q60 78 70 86 Q66 91 60 91 Q54 91 50 86Z", "#ff6f91"))),
    clones_oferta: () => blow([[-10, 30, "#6b63a0", "#4f487d", "#59c9b0"], [58, 30, "#59508c", "#423a6d", "#ffcb45"]].map(([x, y, c, d, k]) => g(`translate(${x} ${y}) scale(.6)`, robe(c, d) + ninja({ cloth: c, dark: d, band: k }))).join("") + g("rotate(-5 60 20)", p("M10 6 H110 L104 20 L110 34 H10 L16 20Z", "#ffd34d") + text(60, 27, 19, "LEVE 2!", red, "", 62)) + r(26, 100, 68, 18, "#fff", 2) + text(60, 114, 13, "PAGUE 2", INK, "", 46)),
    martelo: () => forge(g("rotate(-28 60 60)", r(54, 40, 13, 84, "#c98a4b", 4) + p("M54 96 H67 M54 104 H67", "none", 'stroke-width="2.4"') + r(18, 8, 84, 38, "#8d95a8", 5) + flat("M80 10 H99 V44 H80Z", "#6b748a") + r(10, 12, 14, 30, "#c8d0dd", 3) + r(96, 12, 14, 30, "#c8d0dd", 3)) + g("rotate(-28 60 60)", text(60, 34, 16, "OBRA", "#fff", "", 36)) + p("M10 92 L20 86 M14 108 L26 102 M4 76 L14 74", "none", 'stroke="#ffd34d" stroke-width="4"')),
    fita: () => forge(g("rotate(40 70 40)", blade("M62 78 V-8 L70 -20 L78 -8 V78Z", "M71 -16 L77 -8 V77 H71Z") + r(56, 16, 28, 16, "#4a4560", 2) + p("M56 22 L84 18 M56 28 L84 25", "none", 'stroke="#7d75a0" stroke-width="2"')) + e(42, 78, 34, 34, "#4a4560") + e(42, 78, 24, 24, "#332d4a") + e(42, 78, 15, 15, "#e9dcc0") + e(42, 78, 11, 11, "#8a3f1f") + p("M42 112 H92 L96 118 L88 124 H40", "#4a4560") + p("M22 60 Q30 50 42 50", "none", 'stroke="#8d86b0" stroke-width="4"')),
    bigorna: () => forge(p("M18 46 H92 Q106 46 116 36 V54 Q104 66 82 68 V84 H96 V100 H24 V84 H42 V68 Q24 64 18 46Z", "#5c6478") + flat("M80 68 V84 H94 V98 H70 V68Z", "#444b5e") + p("M46 46 Q46 20 60 20 Q74 20 74 46", "none", 'stroke-width="13"') + p("M46 46 Q46 20 60 20 Q74 20 74 46", "none", 'stroke="#c98a4b" stroke-width="6"') + dot(34, 106, 10, INK) + dot(34, 106, 5, "#c8d0dd") + dot(86, 106, 10, INK) + dot(86, 106, 5, "#c8d0dd") + text(60, 63, 13, "180 KG", "#ffd34d", "", 36) + p("M14 22 L22 30 M104 14 L98 24 M22 10 L26 20", "none", 'stroke="#ffd34d" stroke-width="4"')),
    afiador: () => idPhoto("#3f6b8a", "#7fb4d6", [
      p("M16 124 Q20 96 42 90 H78 Q100 96 104 124Z", "#5d8a4a"),
      human({ skin: "#a86a45", dark: "#85492b", mouth: "M50 80 Q60 84 70 80" }),
      p("M60 72 Q48 68 40 76 Q52 84 60 77 Q68 84 80 76 Q72 68 60 72Z", "#4a2a1d"),
      p("M28 44 Q60 32 104 46 Q108 52 100 52 Q60 40 28 50Z", "#c2a24a"),
      p("M32 44 Q32 16 60 14 Q88 16 88 44 Q60 34 32 44Z", "#e0c060"),
      e(26, 100, 23, 23, "#a9b0c0"),
      e(26, 100, 14, 14, "#c8d0dd"),
      dot(26, 100, 4),
      g("rotate(-20 66 92)", p("M44 88 H92 L98 94 L92 99 H44Z", steel) + r(92, 88, 20, 11, "#6b3f27", 3)),
      p("M44 88 L54 76 M48 94 L62 84 M42 80 L46 68", "none", 'stroke="#ffd34d" stroke-width="4"')
    ].join("")),
    cosplay: () => idPhoto("#8a2f4a", "#e07a94", [
      p("M4 124 Q6 92 38 88 H82 Q114 92 116 124Z", "#c9955b"),
      p("M12 106 H42 M10 116 H42 M78 106 H108 M78 116 H110", "none", 'stroke="#8f5a2b" stroke-width="3"'),
      p("M44 90 H76 V124 H44Z", "#d9a96c"),
      p("M44 102 L76 98", "none", 'stroke="#cfd6e2" stroke-width="7"'),
      human({ skin: "#f0c49c", dark: "#d19f74", mood: "bravo", mouth: "M48 80 H72" }),
      r(37, 51, 21, 16, "none", 4),
      r(62, 51, 21, 16, "none", 4),
      p("M58 58 H62"),
      p("M28 48 Q26 14 60 14 Q94 14 92 48 L104 62 L90 60 L86 44 Q60 34 34 44 L30 60 L16 62Z", "#c9955b"),
      flat("M90 46 Q92 20 68 16 Q82 28 80 40Z", "#a5733f"),
      p("M60 22 Q36 18 30 -4 Q44 10 60 10 Q76 10 90 -4 Q84 18 60 22Z", "#ffd34d"),
      p("M44 30 L52 24 M70 32 L80 28", "none", 'stroke="#cfd6e2" stroke-width="6"'),
      g("rotate(-6 60 112)", r(40, 107, 40, 13, "#fff", 1) + text(60, 117, 10, "FRÁGIL ↑", INK, "", 32))
    ].join("")),
    gato_sombra: () => idPhoto("#3a4a7a", "#7f92cc", [
      puff(16, 104, 0.8, "#aab4dc"),
      puff(104, 104, 0.8, "#aab4dc"),
      p("M24 124 Q26 98 44 92 H76 Q94 98 96 124Z", "#2f2948"),
      p("M28 54 L22 12 L52 32Z", "#3b3458"),
      flat("M32 42 L29 24 L43 34Z", "#e79a9a"),
      p("M92 54 L98 12 L68 32Z", "#3b3458"),
      flat("M88 42 L91 24 L77 34Z", "#e79a9a"),
      p("M22 60 Q24 28 60 28 Q96 28 98 60 Q96 96 60 96 Q24 96 22 60Z", "#3b3458"),
      flat("M96 60 Q94 94 62 94 Q86 72 76 31 Q94 38 96 60Z", "#28223f"),
      eyes(e(44, 58, 11, 12, "#c8ff5c") + e(76, 58, 11, 12, "#c8ff5c") + e(45, 58, 3, 9, INK) + e(75, 58, 3, 9, INK)),
      p("M55 74 H65 L60 79Z", "#ff8fa3"),
      p("M60 79 V83 M50 85 Q55 89 60 83 Q65 89 70 85"),
      p("M36 76 L12 72 M36 81 L12 86 M84 76 L108 72 M84 81 L108 86", "none", 'stroke-width="2.2"'),
      p("M34 98 Q60 112 86 98", "none", `stroke="${red}" stroke-width="7"`),
      e(60, 107, 6, 6, "#ffd34d")
    ].join("")),
    assassina: () => idPhoto("#5a2a4a", "#c0568f", [
      p("M12 124 Q16 96 42 90 H78 Q104 96 108 124Z", "#2f2948"),
      p("M34 40 Q18 70 28 100 L46 92 V60Z M86 40 Q102 70 92 100 L74 92 V60Z", "#2c1d3a"),
      human({ skin: "#f3d3b8", dark: "#d3a98a", look: false, mouth: "" }),
      p("M35 68 Q60 62 85 68 Q82 92 60 95 Q38 92 35 68Z", red),
      eyes(e(48, 57, 7, 5.5, "#fff") + e(72, 57, 7, 5.5, "#fff") + dot(46, 57, 3) + dot(70, 57, 3)),
      p("M39 51 L55 53 M81 51 L65 53", "none", 'stroke-width="4"'),
      p("M32 48 Q30 16 60 14 Q90 16 88 48 Q82 34 62 32 Q44 34 32 48Z", "#2c1d3a"),
      p("M76 18 L102 2 M80 22 L106 12", "none", 'stroke-width="7"'),
      p("M76 18 L102 2 M80 22 L106 12", "none", 'stroke="#ffd34d" stroke-width="3"'),
      g("rotate(8 92 98)", r(72, 78, 42, 40, "#fdf6e3", 3) + p("M72 78 H114 V88 H72Z", red) + p("M82 74 V82 M104 74 V82", "none", 'stroke-width="4"') + [0, 1, 2].map((i) => [0, 1].map((j) => p(`M${78 + i * 12} ${94 + j * 12} l6 6 m0 -6 l-6 6`, "none", `stroke="${red}" stroke-width="2.6"`)).join("")).join(""))
    ].join("")),
    sumico: () => smokeBg(puff(60, 66, 1.5) + puff(28, 88, 0.9, "#e6e0f7") + puff(92, 90, 0.9, "#e6e0f7") + puff(62, 34, 0.9, "#e6e0f7") + p("M60 50 L60 82 M48 58 L72 58", "none", 'stroke-dasharray="4 7" stroke-width="3"') + p("M38 116 L34 104 L46 104 L48 116Z M74 116 L72 104 L84 104 L86 116Z", night) + p("M33 116 H52 M72 116 H91", "none", 'stroke-width="6"') + g("rotate(-9 88 56)", r(68, 42, 42, 30, "#fff", 2) + text(89, 56, 11, "CONTA", INK, "", 30) + text(89, 67, 10, "R$ 87,40", red, "", 32))),
    maquina_fumaca: () => prop("#1d6b41", "#2a8453", puff(92, 26, 0.9, "#fff") + puff(62, 16, 0.7, "#e6f2ea") + puff(104, 52, 0.6, "#e6f2ea") + p("M56 56 L84 34 L98 50 L74 72Z", "#8d95a8") + r(12, 54, 74, 46, "#4a4560", 6) + flat("M70 56 H84 V98 H70Z", "#332d4a") + r(20, 62, 40, 16, "#ff4f8b", 3) + text(40, 74.5, 11, "BAILE", "#fff", "", 28) + dot(28, 89, 4, "#59f0a0") + dot(42, 89, 4, "#ffd34d") + dot(56, 89, 4, red) + p("M20 100 V112 M78 100 V112", "none", 'stroke-width="7"') + p("M12 90 Q0 96 4 116", "none", 'stroke-width="5"')),
    adaga: () => smokeBg(g("rotate(38 60 60)", blade("M60 -8 Q76 22 68 66 H52 Q44 22 60 -8Z", "M61 -4 Q74 24 67 65 H61Z") + p("M36 66 Q60 78 84 66 L82 76 Q60 86 38 76Z", "#59f0d0") + r(53, 78, 14, 30, "#4a4560", 4) + p("M60 108 Q60 122 72 118 Q78 114 74 108", "none", 'stroke-width="9"') + p("M60 108 Q60 122 72 118 Q78 114 74 108", "none", 'stroke="#c98a4b" stroke-width="4"')) + p("M14 34 Q20 22 32 26 M88 96 Q100 100 106 88", "none", 'stroke="#cfc8e6" stroke-width="4"') + g("rotate(-8 30 94)", r(8, 84, 48, 18, "#fff", 2) + text(32, 97, 10, "GUARDA-CHUVA", INK, "", 42))),
    p_kunai_inata: () => prop("#a8742c", "#c08a3c", g("translate(-22 6) rotate(-24 60 60) scale(.9)", kunaiShape) + g("translate(28 6) rotate(24 60 60) scale(.9)", kunaiShape) + g("translate(6 4) scale(.98)", kunaiShape)),
    p_bainha: () => prop("#a8742c", "#c08a3c", g("rotate(40 60 60)", r(48, 26, 24, 92, "#7a2036", 8) + flat("M62 28 H70 V114 H62Z", "#581527") + p("M48 44 H72 M48 58 H72", "none", 'stroke="#ffd34d" stroke-width="5"') + e(60, 24, 18, 6, "#ffd34d") + r(53, -8, 14, 28, INK, 4)) + g("rotate(-8 32 92)", r(10, 82, 46, 20, "#fff", 2) + text(33, 97, 14, "+1 USO", INK, "", 36))),
    p_kunai_premium: () => prop("#a8742c", "#c08a3c", g("rotate(20 60 60)", p("M60 6 L78 46 L60 74 L42 46Z", "#ffd34d") + flat("M61 12 L75 46 L61 69Z", "#d99a1c") + r(54, 72, 12, 26, "#7443b5", 2) + e(60, 106, 9, 9, "none", 'stroke-width="9"') + e(60, 106, 9, 9, "none", 'stroke="#ffd34d" stroke-width="3.5"')) + [[24, 28, 1], [98, 34, 0.8], [26, 88, 0.7], [96, 92, 1]].map(([x, y, k]) => g(`translate(${x} ${y}) scale(${k})`, p("M0 -13 L4 -4 L13 0 L4 4 L0 13 L-4 4 L-13 0 L-4 -4Z", "#fff"))).join("")),
    p_cortina: () => prop("#a8742c", "#c08a3c", puff(30, 92, 1) + puff(92, 92, 1) + p("M10 8 H110 V20 H10Z", "#ffd34d") + p("M12 20 Q40 50 16 108 H6 V20Z M108 20 Q80 50 104 108 H114 V20Z", red) + g("translate(27 30) scale(.55)", robe(night, "#6b5fa5") + ninja({})) + puff(60, 104, 0.9, "#fff")),
    p_juramento: () => prop("#a8742c", "#c08a3c", r(26, 16, 68, 88, "#fdf3d8", 2) + r(16, 8, 88, 14, "#c98a4b", 6) + r(16, 98, 88, 14, "#c98a4b", 6) + text(60, 42, 15, "JURO", INK, "", 34) + p("M38 52 H82 M38 62 H74", "none", 'stroke="#9a8f86" stroke-width="3"') + e(70, 82, 12, 12, red) + p("M70 75 V89 M63 82 H77", "none", 'stroke="#fff" stroke-width="3"'))
  };

  // src/ui/art/characters/trolls.js
  var body2 = (c) => p("M0 124 Q4 94 36 88 H84 Q116 94 120 124Z", c);
  var trolls = {
    heroi_troll: () => mugshot("#2f4a5e", "#446379", [body2("#ff8a2f"), p("M30 92 L36 124 M90 92 L84 124", "none", 'stroke="#fff27a" stroke-width="8"'), troll({}), p("M28 34 Q26 4 60 2 Q94 4 92 34Z", "#27304f"), p("M20 34 Q60 22 104 36 Q108 44 98 44 Q60 30 24 42Z", "#1a2038"), r(38, 11, 44, 15, "#ffd34d", 2), text(60, 23, 12, "PEDÁGIO", INK, "", 38), g("rotate(-9 22 98)", r(4, 74, 34, 48, "#4a4560", 5) + flat("M9 79 H33 V92 H9Z", "#8dffb8") + text(21, 89.5, 9, "R$ 40", INK, "", 20) + [0, 1, 2].map((i) => [0, 1].map((j) => dot(13 + i * 8, 100 + j * 9, 2.8, "#fff")).join("")).join("")), p("M26 68 Q34 62 40 66 M22 62 Q34 54 44 60", "none", 'stroke="#8dffb8" stroke-width="3"')].join("")),
    cabra: () => mugshot("#7a8a5a", "#94a672", [p("M16 124 Q20 98 42 92 H78 Q100 98 104 124Z", "#e8e0cf"), p("M40 32 Q24 22 28 0 Q42 6 52 26Z M80 32 Q96 22 92 0 Q78 6 68 26Z", "#b99a6b"), p("M34 44 L8 42 Q14 60 36 58Z M86 44 L112 42 Q106 60 84 58Z", "#d8ccb5"), p("M34 44 Q36 24 60 24 Q84 24 86 44 L78 80 Q72 94 60 94 Q48 94 42 80Z", "#fffaf0"), flat("M84 44 L76 80 Q71 92 62 92 Q76 70 72 27 Q84 32 84 44Z", "#d3c7b0"), e(45, 50, 8, 7, "#ffe98a"), e(75, 50, 8, 7, "#ffe98a"), p("M40 50 H50 M70 50 H80", "none", 'stroke-width="4"'), p("M54 70 L57 73 M66 70 L63 73"), p("M52 92 Q60 116 68 92Z", "#d8ccb5"), p("M46 82 Q60 88 74 82"), g("rotate(-10 84 86)", r(66, 78, 38, 18, "#ffe46b", 1) + text(86, 91, 11, "MULTA", INK, "", 28)), p("M50 26 Q60 38 70 26 Q66 16 60 20 Q54 16 50 26Z", "#d8ccb5")].join("")),
    trollzinho: () => mugshot("#6a4a7a", "#866298", g("translate(12 22) scale(.8)", body2("#e8b63a") + troll({ skin: "#8fb87a", dark: "#6a9455", hair: "#ff4f8b", mood: "medo" }) + e(98, 74, 16, 16, "#ff8fb5") + p("M98 74 q0-6 6-4 q6 6-4 11 q-12 2-13-9", "none", 'stroke="#fff" stroke-width="3"') + p("M98 90 V122", "none", 'stroke="#fff" stroke-width="5"'))),
    trollpai: () => mugshot("#4a3a2a", "#66513d", [body2("#c2314f"), p("M20 106 H100 M36 90 V124 M60 96 V124 M84 90 V124", "none", 'stroke="#7a1830" stroke-width="5"'), troll({ skin: "#5c7fa5", dark: "#3f5f82", hair: "#6b3a1f" }), p("M60 80 Q40 74 26 88 Q44 98 60 88 Q76 98 94 88 Q80 74 60 80Z", "#6b3a1f"), p("M26 34 Q26 4 60 4 Q94 4 94 34Z", "#ffd34d"), flat("M92 32 Q92 8 68 6 Q80 18 79 32Z", "#d99a1c"), p("M18 34 H102", "none", 'stroke-width="8"'), p("M20 34 H100", "none", 'stroke="#ffe08a" stroke-width="3.500"'), text(56, 25, 14, "PAI", INK, "", 20)].join("")),
    pedregulho: () => prop("#2c4b9c", "#3a60bd", [p("M14 88 L20 46 L46 16 L84 18 L108 52 L104 92 L76 110 L36 108Z", "#98a2b8"), flat("M106 52 L102 91 L76 108 L62 107 L84 66 L78 20 L83 20Z", "#6f7a92"), p("M46 16 L56 44 L20 46 M56 44 L84 66 L108 52 M84 66 L76 110 M56 44 L48 82 L36 108", "none", 'stroke-width="2.600"'), g("rotate(-10 58 70)", r(12, 60, 92, 20, "#fff", 1) + text(58, 76, 16, "FRÁGIL", "#e23b4e", "", 62))].join("")),
    pedagio: () => prop("#1d6b41", "#2a8453", [r(14, 46, 34, 70, "#ffcb45", 4), r(20, 54, 22, 18, "#8fdcff", 2), text(31, 90, 11, "PARE", INK, "", 22), dot(31, 104, 5, "#e23b4e"), g("rotate(-9 40 40)", r(26, 26, 92, 15, "#fff", 3) + [36, 62, 88].map((x) => flat(`M${x} 27.500 h13 l-6 12 h-13Z`, "#e23b4e")).join("")), e(32, 36, 10, 10, "#4a4560"), e(86, 82, 21, 21, "#e23b4e"), e(86, 82, 15, 15, "#fff"), text(86, 88, 17, "R$", INK, "", 20), p("M86 103 V118", "none", 'stroke-width="7"')].join(""))
  };

  // src/ui/art/index.js
  var ART = { ...cacador4, ...cacadorRecompensas, ...neutras2, ...ratos, ...lobos, ...gosmas, ...goblins, ...esqueletos, ...cogumelos, ...brejo, ...trolls, ...passivas, ...shinobi4, ...hacker4 };
  var portrait = (id, icon2) => ART[id]?.() ?? `<span class="emoji">${icon2}</span>`;
  var heroPortrait = (id, icon2) => portrait("heroi_" + id, icon2);

  // src/ui/components/card.js
  var bold = (t) => t.replace(/(Ao entrar|Ao morrer|Maldição|Oferenda|Em campo):/g, "<b>$1:</b>");
  function cardText(d) {
    const kws = [...d.tribute ? [`Tributo ${d.tribute}`] : [], ...d.kw || []];
    return (kws.length ? `<b>${kws.join(". ")}.</b> ` : "") + bold(d.text || "");
  }
  function cardHTML(id, o = {}) {
    const d = CARDS[id], cost = o.cost ?? d.cost;
    const tag = o.act ? "button" : "div";
    const len = cardText(d).replace(/<[^>]+>/g, "").length, size = len > 56 ? "longest" : len > 44 ? "long" : "";
    return `<${tag} class="card t-${d.type} ${size} ${o.cls || ""}" data-card="${id}" ${o.act ? `type="button" data-act="${o.act}" data-arg="${o.arg}"` : ""} ${o.drag ? "data-drag" : ""} ${o.uid ? `data-uid="${o.uid}"` : ""} ${o.style ? `style="${o.style}"` : ""}>
    <span class="cost ${cost < d.cost ? "good" : cost > d.cost ? "bad" : ""}">${cost}</span>
    <span class="tab">${TYPE_NAMES[d.type]}</span>
    <span class="art">${portrait(id, d.icon)}</span>
    <span class="name">${d.name}</span>
    <span class="text"><span>${cardText(d)}</span></span>
    ${d.type === "arma" ? `<span class="atk">${d.atk}</span><span class="dur">${d.dur}</span>` : d.type === "criatura" ? `<span class="atk">${d.atk}</span><span class="hp">${d.hp}</span>` : ""}
    ${o.fine && d.fine ? `<span class="fine">${d.fine}</span>` : ""}
  </${tag}>`;
  }
  function deckHTML(ids, o = {}) {
    const sorted = ids.map((id, i) => ({ id, i })).sort((a, b) => CARDS[a.id].cost - CARDS[b.id].cost || CARDS[a.id].name.localeCompare(CARDS[b.id].name));
    return `<div class="deck-grid">${sorted.map(({ id, i }) => cardHTML(id, o.act ? { act: o.act, arg: i } : {})).join("")}</div>`;
  }

  // src/data/keywords.js
  var KEYWORDS = {
    Atropelar: "Ao atacar uma criatura, o dano que sobra atinge o herói inimigo.",
    Esquivo: "Pode atacar o herói mesmo com criaturas inimigas em campo.",
    Investida: "Pode atacar no turno em que entra.",
    Tributo: "Para jogar, sacrifique essa quantidade de criaturas suas. Isso conta como morte.",
    "Ao entrar": "Ativa quando a criatura é jogada da mão.",
    "Ao morrer": "Ativa quando a criatura morre, inclusive por tributo.",
    Oferenda: "Ativa quando a criatura é sacrificada. Uma vez por turno, você pode sacrificar de graça uma criatura com Oferenda. Tributar também ativa.",
    "Em campo": "Vale enquanto a criatura estiver viva na mesa.",
    Fumaça: "Cada carga anula o próximo dano que seu herói receberia. Máximo de 3."
  };

  // src/engine/battle/events.js
  function emit(b, t, data = {}, text2 = "") {
    if (!b.record) return;
    const { events, ...rest } = b;
    events.push({ t, ...data, text: text2, snap: structuredClone(rest) });
  }

  // src/engine/battle/queries.js
  var other = (s2) => s2 === "player" ? "enemy" : "player";
  var def = (c) => CARDS[c.id];
  var find = (b, uid) => b.sides.player.board.find((c) => c.uid === uid) || b.sides.enemy.board.find((c) => c.uid === uid) || null;
  function openSlots(b, s2, tributes = []) {
    const side = b.sides[s2], taken = side.board.filter((c) => !tributes.includes(c.uid)).map((c) => c.slot);
    return Array.from({ length: SLOTS }, (_, i) => i).filter((i) => i !== side.reserved && !taken.includes(i));
  }
  function hasKw(b, c, kw) {
    return !!(def(c).kw?.includes(kw) || c.kw.includes(kw) || c.tempKw.includes(kw) || c.equip && def(c.equip).kw?.includes(kw));
  }
  function getAtk(b, c) {
    const side = b.sides[c.owner];
    const eq = c.equip && def(c.equip);
    if (eq && eq.setAtk !== void 0) return Math.max(0, eq.setAtk + c.tempAtk);
    const has = (kw) => hasKw(b, c, kw);
    let a = c.atk + c.tempAtk + (eq?.atk || 0);
    if (side.field) a += def(side.field).atkBonus?.(has) || 0;
    for (const id of side.passives) a += PASSIVES[id].atkBonus?.(has) || 0;
    return Math.max(0, a);
  }
  function getCost(b, s2, card) {
    const side = b.sides[s2], d = def(card);
    let cost = d.cost;
    if (d.type === "criatura") cost -= side.discount;
    else {
      cost -= side.spellDiscount;
      for (const src of [...side.board.map(def), ...side.passives.map((id) => PASSIVES[id])]) cost -= src.spellSaving?.(side) || 0;
    }
    const foeField = b.sides[other(s2)].field;
    if (foeField && def(foeField).toll && side.cardsPlayed === 0) cost += def(foeField).toll;
    return Math.max(0, cost);
  }
  function validTargets(b, s2, spec) {
    const mine = b.sides[s2].board.map((c) => c.uid), foes = b.sides[other(s2)].board.map((c) => c.uid);
    if (spec === "inimigo") return [...foes, "hero:" + other(s2)];
    return spec === "aliada" ? mine : spec === "inimiga" ? foes : [...mine, ...foes];
  }
  function whyNotPlay(b, s2, uid) {
    const side = b.sides[s2], card = side.hand.find((c) => c.uid === uid);
    if (b.phase !== "main" || b.winner || b.active !== s2) return "Não é a sua vez.";
    if (side.pending) return side.pending.text;
    if (!card) return "A carta não está na mão.";
    const d = def(card);
    if (getCost(b, s2, card) > side.mana) return "Mana insuficiente.";
    if (d.type === "criatura") {
      if (d.tribute && side.board.length < d.tribute) return `Precisa de ${d.tribute} criatura${d.tribute > 1 ? "s" : ""} sua${d.tribute > 1 ? "s" : ""} para o tributo.`;
      if (!d.tribute && side.board.length >= SLOTS) return "Sua mesa está cheia.";
    } else {
      for (const spec of d.target || []) if (!validTargets(b, s2, spec).length) return spec === "aliada" ? "Precisa de uma criatura sua em campo." : "Precisa de uma criatura inimiga em campo.";
      if (d.needsSpace && side.board.length >= SLOTS) return "Sua mesa está cheia.";
      if (d.needsSmoke && !side.smoke) return "Você não tem Fumaça.";
      if (d.needsDead && !side.lastDead) return "Nenhuma criatura morreu ainda.";
    }
    return "";
  }
  function canAttack(b, c) {
    return !b.winner && b.phase === "main" && b.active === c.owner && !b.sides[c.owner].pending && c.attacks > 0 && (!c.sick || hasKw(b, c, "Investida")) && getAtk(b, c) > 0;
  }
  function attackTargets(b, c) {
    const foe = other(c.owner), list = b.sides[foe].board.map((x) => x.uid);
    if (!list.length || hasKw(b, c, "Esquivo")) list.push("hero:" + foe);
    return list;
  }
  function whyNotPower(b) {
    const p2 = b.sides.player, pw = CLASSES[b.cls].power;
    if (b.active !== "player" || b.winner || b.phase !== "main") return "Não é a sua vez.";
    if (p2.pending) return p2.pending.text;
    if (p2.power.progress < pw.req) return `Falta cumprir o requisito: ${p2.power.progress}/${pw.req}.`;
    if (p2.power.cooldown > 0) return `Em recarga: ${p2.power.cooldown} turno(s).`;
    return pw.whyNot?.(ctx(b, "player")) || "";
  }

  // src/engine/battle/deaths.js
  function resolveDeaths(b) {
    while (!b.winner) {
      const dead = [b.active, other(b.active)].flatMap((s2) => b.sides[s2].board.filter((c) => c.hp <= 0 || c.doomed));
      if (!dead.length) break;
      emit(b, "death", { uids: dead.map((c) => c.uid) }, dead.map((c) => def(c).name).join(", ") + (dead.length > 1 ? " morreram." : " morreu."));
      for (const s2 of ["player", "enemy"]) b.sides[s2].board = b.sides[s2].board.filter((c) => !dead.includes(c));
      const equips = new Map(dead.map((c) => [c, c.equip]));
      for (const c of dead) {
        removeEquip(b, c);
        if (!def(c).token) {
          b.sides[c.owner].discard.push({ uid: c.uid, id: c.id });
          b.sides[c.owner].lastDead = c.uid;
        }
      }
      for (const c of dead) {
        const side = b.sides[c.owner], eq = equips.get(c);
        if (!side.diedThisTurn) {
          side.diedThisTurn = true;
          for (const id of side.passives) PASSIVES[id].onFirstDeath?.(ctx(b, c.owner));
        }
        if (c.sacrificed) def(c).offer?.use(ctx(b, c.owner, { self: c.uid }));
        def(c).onDeath?.(ctx(b, c.owner, { self: c.uid, near: c.slot }));
        if (eq) def(eq).onDeath?.(ctx(b, c.owner, { self: c.uid, near: c.slot }));
        for (const ally of [...side.board]) if (!dead.includes(ally)) def(ally).onAllyDeath?.(ctx(b, c.owner, { self: ally.uid }));
        if (side.field) def(side.field).onAllyDeath?.(ctx(b, c.owner));
      }
    }
    checkEnd(b);
  }
  function checkEnd(b) {
    if (b.winner) return;
    if (b.sides.player.hp <= 0) finish(b, "enemy", "vida");
    else if (b.sides.enemy.hp <= 0) finish(b, "player", "vida");
  }
  function finish(b, winner, reason) {
    if (b.winner) return;
    b.winner = winner;
    b.endReason = reason;
    b.phase = "over";
    emit(b, "end", { winner });
  }

  // src/engine/battle/weapons.js
  var MAX_SMOKE = 3;
  var weaponState = () => ({ weapon: null, weaponTemp: 0, smoke: 0, offered: false, stepped: false, heroAttacks: 1 });
  function getWeaponAtk(b, s2) {
    const side = b.sides[s2];
    if (!side.weapon) return 0;
    const aura = side.board.reduce((n, c) => n + (def(c).weaponBonus || 0), 0);
    return Math.max(0, side.weapon.atk + side.weaponTemp + aura);
  }
  var weaponKw = (w, kw) => w.kw.includes(kw) || !!def(w).kw?.includes(kw);
  var myTurn = (b, s2) => !b.winner && b.phase === "main" && b.active === s2;
  function canHeroAttack(b, s2) {
    const w = b.sides[s2].weapon;
    return myTurn(b, s2) && !!w && w.attacks > 0 && getWeaponAtk(b, s2) > 0;
  }
  function heroAttackTargets(b, s2) {
    const side = b.sides[s2], foe = other(s2), list = b.sides[foe].board.map((c) => c.uid);
    if (!side.weapon) return [];
    if (!list.length || side.stepped || weaponKw(side.weapon, "Esquivo")) list.push("hero:" + foe);
    return list;
  }
  var canOffer = (b, c) => myTurn(b, c.owner) && !!def(c).offer && !b.sides[c.owner].offered;
  function dropWeapon(b, s2) {
    const side = b.sides[s2], w = side.weapon;
    if (w && !def(w).token) side.discard.push({ uid: w.uid, id: w.id });
    side.weapon = null;
  }
  function equipWeapon(b, s2, id, uid = b.nextUid++) {
    const side = b.sides[s2], d = def({ id });
    dropWeapon(b, s2);
    side.weapon = { uid, id, atk: d.atk, dur: d.dur, kw: [], attacks: side.heroAttacks };
    for (const p2 of side.passives) PASSIVES[p2].onEquip?.(side.weapon, d);
    emit(b, "weapon", { side: s2 }, `${side.name}: arma equipada, ${d.name} ${side.weapon.atk}/${side.weapon.dur}.`);
  }
  function improveWeapon(b, s2, { atk = 0, dur = 0, kw = null, temp = 0 }) {
    const side = b.sides[s2];
    if (!side.weapon) {
      const spare = side.passives.map((p2) => PASSIVES[p2].spareWeapon).find(Boolean);
      if (!spare) return;
      equipWeapon(b, s2, spare);
    }
    const w = side.weapon;
    w.atk += atk;
    w.dur += dur;
    side.weaponTemp += temp;
    if (kw && !w.kw.includes(kw)) w.kw.push(kw);
    countForPower(b, s2, "melhoria");
    const parts = [atk + temp && `+${atk + temp} de ataque`, dur && `+${dur} de durabilidade`, kw].filter(Boolean);
    emit(b, "weapon", { side: s2 }, `${def(w).name} melhorou: ${parts.join(", ")}.`);
  }
  function heroAttack(b, target) {
    const s2 = b.active, side = b.sides[s2], foe = other(s2), w = side.weapon;
    if (!canHeroAttack(b, s2)) throw new Error(w ? "Seu herói já atacou neste turno." : "Você não tem uma arma.");
    if (!heroAttackTargets(b, s2).includes(target)) throw new Error("Alvo inválido.");
    const a = getWeaponAtk(b, s2), name = def(w).name;
    side.heroAttacks--;
    w.attacks--;
    emit(b, "attack", { uid: "hero:" + s2, target }, `${side.name}: ataque com ${name} em ${typeof target === "string" ? b.sides[foe].name : def(find(b, target)).name}.`);
    if (typeof target === "string") damageHero(b, foe, a);
    else {
      const t = find(b, target), back = getAtk(b, t), excess = a - t.hp;
      t.hp -= a;
      emit(b, "damage", { hits: [{ target, n: a }] });
      damageHero(b, s2, back);
      if (excess > 0 && weaponKw(w, "Atropelar")) damageHero(b, foe, excess);
    }
    if (--w.dur <= 0) {
      dropWeapon(b, s2);
      emit(b, "weapon", { side: s2 }, `${name} quebrou.`);
    }
    resolveDeaths(b);
  }
  function offer(b, uid) {
    const c = find(b, uid);
    if (!c || !canOffer(b, c)) throw new Error(c && def(c).offer ? "Você só pode fazer uma Oferenda por turno." : "Esta criatura não tem Oferenda.");
    b.sides[c.owner].offered = true;
    c.doomed = c.sacrificed = true;
    resolveDeaths(b);
  }
  function gainSmoke(b, s2, n) {
    const side = b.sides[s2], real = Math.min(n, MAX_SMOKE - side.smoke);
    if (real <= 0) return;
    side.smoke += real;
    emit(b, "smoke", { side: s2, n: real }, `${side.name}: +${real} de Fumaça (${side.smoke}/${MAX_SMOKE}).`);
  }
  function spendSmoke(b, s2, n, text2 = `${b.sides[s2].name}: ${n} de Fumaça usada.`) {
    const side = b.sides[s2], real = Math.min(n, side.smoke);
    if (real <= 0) return 0;
    side.smoke -= real;
    emit(b, "smoke", { side: s2, n: -real }, text2);
    return real;
  }
  var smokeBlocks = (b, s2) => spendSmoke(b, s2, 1, `${b.sides[s2].name}: a Fumaça anulou o dano.`) > 0;
  function weaponTurnStart(side) {
    side.offered = false;
    side.heroAttacks = 1;
    if (side.weapon) side.weapon.attacks = 1;
  }
  function weaponTurnEnd(side) {
    side.weaponTemp = 0;
    side.stepped = false;
  }
  var weaponCtx = (b, s2) => ({
    improve: (up) => improveWeapon(b, s2, up),
    smoke: (n) => gainSmoke(b, s2, n),
    spendSmoke: (n) => spendSmoke(b, s2, n),
    shadowStep: () => {
      b.sides[s2].stepped = true;
    }
  });

  // src/engine/battle/effects.js
  function countForPower(b, s2, event) {
    const side = b.sides[s2], pw = CLASSES[b.cls].power;
    if (side.power && pw.reqEvent === event) side.power.progress = Math.min(pw.req, side.power.progress + 1);
  }
  function enter(b, s2, creature, slot) {
    creature.slot = slot;
    b.sides[s2].board.push(creature);
    b.sides[s2].board.sort((x, y) => x.slot - y.slot);
    countForPower(b, s2, "criatura");
  }
  function damageHero(b, s2, n) {
    if (n <= 0 || smokeBlocks(b, s2)) return;
    b.sides[s2].hp -= n;
    emit(b, "damage", { hits: [{ target: "hero:" + s2, n }] });
  }
  function damageMany(b, uids, n) {
    const hits = [];
    for (const u of uids) {
      const c = find(b, u);
      if (c) {
        c.hp -= n;
        hits.push({ target: u, n });
      }
    }
    if (hits.length) emit(b, "damage", { hits });
  }
  function heal(b, s2, n) {
    const side = b.sides[s2], real = Math.min(n, side.maxHp - side.hp);
    if (real > 0) {
      side.hp += real;
      emit(b, "heal", { target: "hero:" + s2, n: real }, `${side.name}: +${real} de vida.`);
    }
  }
  function draw(b, s2, n = 1) {
    const side = b.sides[s2];
    for (let i = 0; i < n && !b.winner; i++) {
      let card = side.deck.shift();
      if (!card) {
        side.fatigue++;
        card = { uid: b.nextUid++, id: "quebragalho" };
      }
      if (side.hand.length < HAND_LIMIT) {
        side.hand.push(card);
        emit(b, "draw", { side: s2, uid: card.uid }, card.id === "quebragalho" ? `${side.name}: deck vazio, Quebra-Galho ${side.fatigue}/${FATIGUE_LIMIT}.` : "");
      } else {
        if (!def(card).token) side.discard.push(card);
        emit(b, "burn", { side: s2, id: card.id }, s2 === "player" ? `Mão cheia: ${def(card).name} foi para o descarte.` : `${side.name}: mão cheia, uma carta foi para o descarte.`);
      }
      if (side.fatigue >= FATIGUE_LIMIT) finish(b, other(s2), "deck");
    }
  }
  function summon(b, s2, id, { card = null, near = null } = {}) {
    const side = b.sides[s2], open = openSlots(b, s2);
    if (!open.length) return false;
    card ??= { uid: b.nextUid++, id };
    enter(b, s2, newCreature(card, s2), open.includes(near) ? near : open[0]);
    emit(b, "summon", { uid: card.uid }, `${def(card).name} entrou em campo (${side.name}).`);
    return true;
  }
  function give(b, s2, id) {
    const side = b.sides[s2], uid = b.nextUid++;
    if (side.hand.length >= HAND_LIMIT) return;
    side.hand.push({ uid, id });
    emit(b, "draw", { side: s2, uid }, s2 === "player" ? `${def({ id }).name} entrou na sua mão.` : "");
  }
  function guard(b, s2) {
    const side = b.sides[s2];
    if (side.guardUsed) return 0;
    side.guardUsed = true;
    return (side.field && def(side.field).guard || 0) + side.passives.reduce((n, id) => n + (PASSIVES[id].guard || 0), 0);
  }
  function buff(b, uid, a, h) {
    const c = find(b, uid);
    if (!c) return;
    c.atk += a;
    c.hp += h;
    c.maxHp += h;
    emit(b, "buff", { target: uid, text2: `+${a}/+${h}` });
  }
  function removeEquip(b, c) {
    if (!c.equip) return;
    const d = def(c.equip);
    b.sides[c.equip.by].discard.push({ uid: c.equip.uid, id: c.equip.id });
    if (d.hp) {
      c.maxHp -= d.hp;
      c.hp = Math.min(c.hp, c.maxHp);
    }
    c.equip = null;
  }
  function clearField(b, s2) {
    const side = b.sides[s2];
    if (side.field) side.discard.push({ uid: side.field.uid, id: side.field.id });
    side.field = null;
  }
  function ctx(b, s2, extra = {}) {
    const foe = other(s2);
    const g2 = {
      self: null,
      targets: [],
      foeHero: "hero:" + foe,
      side: b.sides[s2],
      def,
      discount: (n) => {
        b.sides[s2].discount = n;
      },
      mine: () => [...b.sides[s2].board],
      theirs: () => [...b.sides[foe].board],
      damage: (t, n) => typeof t === "string" ? damageHero(b, t.slice(5), n) : damageMany(b, [t], n),
      damageMany: (list, n) => damageMany(b, list, n),
      destroy: (t) => {
        const c = find(b, t);
        if (c) {
          c.doomed = true;
          resolveDeaths(b);
        }
      },
      heal: (n) => heal(b, s2, n),
      draw: (n) => draw(b, s2, n),
      summon: (id) => summon(b, s2, id, { near: extra.near }),
      give: (id) => give(b, s2, id),
      // Pede ao jogador um alvo inimigo; a passiva "id" resolve a escolha em onChoose.
      ask: (id, text2) => {
        b.sides[s2].pending = { id, valid: [], text: text2 };
      },
      buff: (t, a, h) => buff(b, t, a, h),
      buffNext: (a, h) => {
        const x = b.sides[s2].nextBuff || { atk: 0, hp: 0 };
        b.sides[s2].nextBuff = { atk: x.atk + a, hp: x.hp + h };
      },
      temp: (t, a, kw) => {
        const c = find(b, t);
        if (c) {
          c.tempAtk += a;
          if (kw) c.tempKw.push(kw);
          emit(b, "buff", { target: t, text2: `+${a}` });
        }
      },
      extraAttack: (t) => {
        const c = find(b, t);
        if (c) c.attacks += 1;
      },
      randomFoe: () => pick(b, ["hero:" + foe, ...b.sides[foe].board.filter((c) => c.hp > 0).map((c) => c.uid)]),
      revive: () => {
        const side = b.sides[s2], i = side.discard.findIndex((c) => c.uid === side.lastDead);
        if (i >= 0 && side.board.length < SLOTS) {
          const [card] = side.discard.splice(i, 1);
          side.lastDead = null;
          summon(b, s2, card.id, { card });
        }
      },
      ...weaponCtx(b, s2),
      ...extra
    };
    return g2;
  }

  // src/engine/battle/turns.js
  function startTurn(b, s2) {
    const side = b.sides[s2];
    b.active = s2;
    side.turns++;
    side.maxMana = Math.min(MAX_MANA, side.maxMana + 1);
    side.mana = side.maxMana + (side.turns === 1 ? side.passives.reduce((n, id) => n + (PASSIVES[id].firstTurnMana || 0), 0) : 0);
    side.cardsPlayed = side.creaturesPlayed = side.spellsPlayed = 0;
    b.sides.player.diedThisTurn = b.sides.enemy.diedThisTurn = false;
    b.sides.player.guardUsed = b.sides.enemy.guardUsed = false;
    for (const c of side.board) {
      c.sick = false;
      c.attacks = 1;
    }
    weaponTurnStart(side);
    if (side.power?.cooldown > 0) side.power.cooldown--;
    emit(b, "turn", { side: s2 }, s2 === "player" ? `Seu turno ${side.turns}` : `Turno de ${side.name}`);
    for (const id of side.passives) PASSIVES[id].onTurnStart?.(ctx(b, s2));
    if (side.field) {
      def(side.field).onStart?.(ctx(b, s2));
      if (side.field.turns !== null && --side.field.turns <= 0) clearField(b, s2);
      resolveDeaths(b);
    }
    for (const c of [...b.sides[other(s2)].board, ...side.board]) if (c.equip?.by === s2) def(c.equip).onTick?.(ctx(b, s2, { self: c.uid }));
    resolveDeaths(b);
    if (!b.winner) draw(b, s2);
  }
  function endTurn(b) {
    if (b.phase !== "main" || b.winner) return;
    const s2 = b.active, side = b.sides[s2];
    if (side.pending) throw new Error(side.pending.text);
    side.spellDiscount = 0;
    side.copyNext = false;
    for (const x of ["player", "enemy"]) for (const c of b.sides[x].board) {
      c.tempAtk = 0;
      c.tempKw = [];
    }
    weaponTurnEnd(side);
    for (const id of side.passives) PASSIVES[id].onTurnEnd?.(ctx(b, s2));
    checkEnd(b);
    if (!b.winner) startTurn(b, other(s2));
  }

  // src/engine/battle/state.js
  function makeSide(b, id, name, baseHp, ids, passives2) {
    const sum = (key) => passives2.reduce((n, p2) => n + (PASSIVES[p2][key] || 0), 0);
    const hp = baseHp + sum("extraHp");
    const deck = shuffle(b, ids.map((i) => ({ uid: b.nextUid++, id: i })));
    return {
      id,
      name,
      hp,
      maxHp: hp,
      mana: 0,
      maxMana: 0,
      turns: 0,
      fatigue: 0,
      hand: deck.splice(0, START_HAND + sum("extraCards")),
      deck,
      board: [],
      discard: [],
      field: null,
      passives: [...passives2],
      discount: 0,
      spellDiscount: 0,
      copyNext: false,
      pending: null,
      guardUsed: false,
      nextBuff: null,
      reserved: null,
      diedThisTurn: false,
      cardsPlayed: 0,
      creaturesPlayed: 0,
      spellsPlayed: 0,
      lastDead: null,
      power: null,
      ...weaponState()
    };
  }
  function createBattle({ deck, enemyId, passives: passives2 = [], cls = "cacador", seed = 1, record = false }) {
    const b = { rng: seed | 0, nextUid: 1, phase: "mulligan", active: "player", winner: null, endReason: "", enemyId, cls, record, events: [], sides: {} };
    const e2 = ENEMIES[enemyId];
    const enemyDeck = Object.entries(e2.deck).flatMap(([id, n]) => Array(n).fill(id));
    b.sides.player = makeSide(b, "player", "Você", PLAYER_HP, deck, [CLASSES[cls].passive, ...passives2]);
    b.sides.enemy = makeSide(b, "enemy", e2.name, e2.hp, enemyDeck, e2.passive ? [e2.passive] : []);
    b.sides.player.power = { progress: 0, cooldown: 0 };
    return b;
  }
  function newCreature(card, owner) {
    const d = CARDS[card.id];
    return { uid: card.uid, id: card.id, owner, slot: null, atk: d.atk, hp: d.hp, maxHp: d.hp, tempAtk: 0, kw: [], tempKw: [], equip: null, sick: true, attacks: 1 };
  }
  function mulligan(b, uids) {
    if (b.phase !== "mulligan") throw new Error("A troca inicial já aconteceu.");
    const p2 = b.sides.player;
    const out = p2.hand.filter((c) => uids.includes(c.uid));
    p2.hand = p2.hand.filter((c) => !uids.includes(c.uid));
    p2.hand.push(...p2.deck.splice(0, out.length));
    p2.deck = shuffle(b, [...p2.deck, ...out]);
    b.phase = "main";
    for (const s2 of ["player", "enemy"]) for (const id of b.sides[s2].passives) PASSIVES[id].onBattleStart?.(ctx(b, s2));
    startTurn(b, "player");
  }

  // src/engine/battle/actions.js
  var COPY_MAX_COST = 3;
  function playCard(b, s2, uid, { tributes = [], targets = [], slot } = {}) {
    const why = whyNotPlay(b, s2, uid);
    if (why) throw new Error(why);
    const side = b.sides[s2], card = side.hand.find((c) => c.uid === uid), d = def(card);
    const isCreature = d.type === "criatura";
    if (new Set(tributes).size !== (d.tribute || 0) || tributes.some((t) => !side.board.some((c) => c.uid === t))) throw new Error("Tributo inválido.");
    (d.target || []).forEach((spec, i) => {
      const valid = validTargets(b, s2, spec);
      if (isCreature && !valid.length) return;
      if (!valid.includes(targets[i])) throw new Error("Alvo inválido.");
    });
    if (isCreature) {
      const open = openSlots(b, s2, tributes);
      slot ??= tributes.length ? find(b, tributes[0]).slot : open[0];
      if (!open.includes(slot)) throw new Error("Essa coluna está ocupada.");
    }
    side.mana -= getCost(b, s2, card);
    side.hand = side.hand.filter((c) => c !== card);
    side.cardsPlayed++;
    if (isCreature) side.discount = 0;
    else if (d.type !== "arma") {
      side.spellDiscount = 0;
      side.spellsPlayed++;
      countForPower(b, s2, "magia");
    }
    emit(b, "play", { side: s2, id: card.id, targets }, `${side.name}: ${d.name}.`);
    if (isCreature) {
      if (d.tribute) {
        side.reserved = slot;
        for (const t of tributes) find(b, t).doomed = find(b, t).sacrificed = true;
        resolveDeaths(b);
        side.reserved = null;
        if (b.winner) return;
      }
      const c = newCreature(card, s2);
      if (side.nextBuff) {
        c.atk += side.nextBuff.atk;
        c.hp += side.nextBuff.hp;
        c.maxHp += side.nextBuff.hp;
        side.nextBuff = null;
      }
      for (const id of side.passives) PASSIVES[id].onPlayCreature?.(ctx(b, s2), c);
      side.creaturesPlayed++;
      enter(b, s2, c, slot);
      emit(b, "summon", { uid });
      d.onEnter?.(ctx(b, s2, { self: uid, targets }));
    } else if (d.type === "equipamento") {
      const c = find(b, targets[0]);
      removeEquip(b, c);
      c.equip = { uid, id: card.id, by: s2 };
      if (d.hp) {
        c.hp += d.hp;
        c.maxHp += d.hp;
      }
      emit(b, "buff", { target: c.uid, text2: d.icon });
    } else if (d.type === "arma") {
      equipWeapon(b, s2, card.id, uid);
    } else if (d.type === "campo") {
      clearField(b, s2);
      side.field = { uid, id: card.id, turns: d.turns ?? null };
      emit(b, "field", { side: s2 });
    } else {
      const twice = side.copyNext && d.cost <= COPY_MAX_COST;
      d.play(ctx(b, s2, { targets }));
      if (twice) {
        side.copyNext = false;
        resolveDeaths(b);
        if (!b.winner) {
          emit(b, "copy", { side: s2, id: card.id, targets }, `${d.name} fez efeito de novo.`);
          d.play(ctx(b, s2, { targets }));
        }
      }
      side.discard.push(card);
    }
    resolveDeaths(b);
    if (!isCreature) afterSpell(b, s2, uid, d);
  }
  function afterSpell(b, s2, uid, spell) {
    const side = b.sides[s2];
    for (const c of [...side.board]) if (!b.winner && side.board.includes(c)) def(c).onSpell?.(ctx(b, s2, { self: c.uid }), spell);
    if (!b.winner && side.field && side.field.uid !== uid) def(side.field).onSpell?.(ctx(b, s2), spell);
    resolveDeaths(b);
    if (b.winner) return;
    for (const id of side.passives) PASSIVES[id].onSpell?.(ctx(b, s2), spell);
    resolveDeaths(b);
    if (!side.pending) return;
    side.pending.valid = b.winner ? [] : validTargets(b, s2, "inimigo");
    if (!side.pending.valid.length) side.pending = null;
    else emit(b, "ask", { side: s2 });
  }
  function choosePending(b, target) {
    const s2 = b.active, side = b.sides[s2], ask = side.pending;
    if (!ask || b.winner) throw new Error("Não há nada para escolher.");
    if (!ask.valid.includes(target)) throw new Error("Alvo inválido.");
    side.pending = null;
    emit(b, "choose", { side: s2, target }, `${side.name}: ${PASSIVES[ask.id].name}.`);
    PASSIVES[ask.id].onChoose(ctx(b, s2), target);
    resolveDeaths(b);
  }
  function attack(b, uid, target) {
    const c = find(b, uid);
    if (!c || !canAttack(b, c)) throw new Error("Esta criatura não pode atacar agora.");
    if (!attackTargets(b, c).includes(target)) throw new Error("Alvo inválido.");
    c.attacks--;
    const a = getAtk(b, c), foe = other(c.owner);
    emit(b, "attack", { uid, target }, `${def(c).name} atacou ${typeof target === "string" ? foe === "player" ? "você" : b.sides[foe].name : def(find(b, target)).name}.`);
    if (typeof target === "string") damageHero(b, foe, a - guard(b, foe));
    else {
      const t = find(b, target), back = getAtk(b, t), excess = a - t.hp;
      t.hp -= a;
      c.hp -= back;
      const hits = [{ target, n: a }];
      if (back) hits.push({ target: uid, n: back });
      emit(b, "damage", { hits });
      if (excess > 0 && hasKw(b, c, "Atropelar")) damageHero(b, foe, excess);
    }
    resolveDeaths(b);
  }
  function usePower(b) {
    const why = whyNotPower(b);
    if (why) throw new Error(why);
    const pw = CLASSES[b.cls].power;
    b.sides.player.power.cooldown = pw.cooldown;
    emit(b, "power", { side: "player" }, `Você: ${pw.name}.`);
    pw.use(ctx(b, "player"));
    resolveDeaths(b);
  }
  function act(b, a) {
    if (a.t === "play") playCard(b, b.active, a.uid, a);
    else if (a.t === "attack") attack(b, a.uid, a.target);
    else if (a.t === "power") usePower(b);
    else if (a.t === "choose") choosePending(b, a.target);
    else if (a.t === "heroAttack") heroAttack(b, a.target);
    else if (a.t === "offer") offer(b, a.uid);
    else endTurn(b);
  }

  // src/ui/components/inspector.js
  function setupInspector(getBattle) {
    const box3 = document.getElementById("inspector");
    const hide = () => {
      box3.hidden = true;
    };
    const show2 = (el3) => {
      const d = CARDS[el3.dataset.card], b = getBattle(), c = b && el3.dataset.uid && find(b, Number(el3.dataset.uid));
      const words = `${cardText(d)} ${(c?.kw || []).join(" ")} ${c?.equip ? def(c.equip).text : ""}`;
      const keys = Object.keys(KEYWORDS).filter((k) => words.includes(k));
      box3.innerHTML = cardHTML(el3.dataset.card, { fine: true }) + (c?.equip ? `<p><b>${def(c.equip).icon} ${def(c.equip).name}</b> ${def(c.equip).text}</p>` : "") + keys.map((k) => `<p><b>${k}</b> ${KEYWORDS[k]}</p>`).join("");
      box3.hidden = false;
      const r2 = el3.getBoundingClientRect(), w = box3.offsetWidth, h = box3.offsetHeight;
      const table = el3.closest(".table");
      if (table) {
        box3.style.left = table.getBoundingClientRect().right - w - 14 + "px";
        box3.style.top = "5rem";
        return;
      }
      const row = el3.closest(".screen .row")?.getBoundingClientRect();
      if (row && row.right + w + 12 < innerWidth) {
        box3.style.left = row.right + 14 + "px";
        box3.style.top = Math.max(8, Math.min(innerHeight - h - 8, row.top + row.height / 2 - h / 2)) + "px";
        return;
      }
      box3.style.left = (r2.right + w + 12 < innerWidth ? r2.right + 10 : Math.max(8, r2.left - w - 10)) + "px";
      box3.style.top = Math.max(8, Math.min(innerHeight - h - 8, r2.top + r2.height / 2 - h / 2)) + "px";
    };
    const over = (e2) => {
      const el3 = e2.target.closest?.("[data-card]");
      el3 && !box3.contains(el3) && !el3.closest(".mulligan") ? show2(el3) : hide();
    };
    document.addEventListener("mouseover", over);
    document.addEventListener("focusin", over);
    document.addEventListener("pointerdown", hide);
    return hide;
  }

  // src/ui/components/modal.js
  var el = () => document.getElementById("modal");
  function openModal(title, html) {
    el().innerHTML = `<div class="modal-box" role="dialog" aria-modal="true" aria-label="${title}"><header><h2>${title}</h2><button type="button" class="btn small" data-act="close-modal">Fechar</button></header>${html}</div>`;
    el().hidden = false;
    el().querySelector('[data-act="close-modal"]').focus();
  }
  function closeModal() {
    el().hidden = true;
    el().innerHTML = "";
  }
  var modalOpen = () => !el().hidden;

  // src/ui/components/rules.js
  var rulesHTML = () => `<div class="rules">
  <ul>
    <li>Vence quem zerar a vida do oponente. Sua mana sobe 1 por turno, até 7.</li>
    <li><b>O herói só pode ser atacado se não houver criaturas no lado dele.</b> Magias ignoram isso. Com a mesa dele vazia, um clique na sua criatura já ataca.</li>
    <li>Cada lado tem 3 espaços. Criaturas esperam um turno para atacar.</li>
    <li>A mão tem limite de 7 cartas. As que passarem vão para o descarte.</li>
    <li>Com o deck vazio, você compra Quebra-Galhos 1/1. Quem comprar 5 perde.</li>
  </ul>
  <h3>Palavras-chave</h3><dl>${Object.entries(KEYWORDS).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
  <h3>Controles</h3><p>Clique ou arraste. Ao jogar uma criatura, escolha a coluna: ela fica nesse lugar até morrer. Magias sem alvo são jogadas clicando na sua mesa. <b>Esc</b> ou botão direito cancela, <b>E</b> encerra o turno.</p>
</div>`;

  // src/ui/lib/input.js
  function listen(root, onAct) {
    let down = null;
    const at = (e2) => document.elementFromPoint(e2.clientX, e2.clientY)?.closest("[data-act]");
    const fire = (el3, drag = false) => {
      if (el3 && !el3.disabled) onAct(el3.dataset.act, el3.dataset.arg, { drag });
    };
    root.addEventListener("pointerdown", (e2) => {
      if (e2.button !== 0) return;
      const el3 = e2.target.closest("[data-act]");
      down = el3 && { el: el3, x: e2.clientX, y: e2.clientY, dragging: false };
    });
    root.addEventListener("pointermove", (e2) => {
      if (!down || down.dragging || !("drag" in down.el.dataset)) return;
      if (Math.hypot(e2.clientX - down.x, e2.clientY - down.y) > 10) {
        down.dragging = true;
        fire(down.el, true);
      }
    });
    root.addEventListener("pointerup", (e2) => {
      if (!down) return;
      const d = down, el3 = at(e2);
      down = null;
      if (d.dragging) {
        if (el3 && !(el3.dataset.act === d.el.dataset.act && el3.dataset.arg === d.el.dataset.arg)) fire(el3);
      } else if (el3 && el3.dataset.act === d.el.dataset.act && el3.dataset.arg === d.el.dataset.arg) fire(el3);
    });
    root.addEventListener("click", (e2) => {
      if (e2.detail === 0) fire(e2.target.closest("[data-act]"));
    });
    root.addEventListener("dragstart", (e2) => e2.preventDefault());
  }

  // src/ui/lib/storage.js
  var KEY = "guild-for-hire.run";
  function saveRun(run2) {
    try {
      localStorage.setItem(KEY, JSON.stringify(run2));
    } catch {
    }
  }
  function loadRun() {
    try {
      const run2 = JSON.parse(localStorage.getItem(KEY));
      return run2?.v === 1 && !["derrota", "vitoria"].includes(run2.stage) ? run2 : null;
    } catch {
      return null;
    }
  }
  function clearRun() {
    try {
      localStorage.removeItem(KEY);
    } catch {
    }
  }

  // src/engine/ai/index.js
  var value = (b, c) => getAtk(b, c) + c.hp + (def(c).kw?.length || 0) + (def(c).onDeath ? 1 : 0);
  var cardValue = (d) => d.atk + d.hp + (d.kw?.length || 0);
  function bestAttack(b, s2) {
    const ready = b.sides[s2].board.filter((c) => canAttack(b, c));
    const foe = b.sides[other(s2)], hero2 = "hero:" + other(s2);
    const face = ready.filter((c) => attackTargets(b, c).includes(hero2));
    if (face.length && face.reduce((n, c) => n + getAtk(b, c), 0) >= foe.hp) return { t: "attack", uid: face[0].uid, target: hero2 };
    let best = null, bestScore = 0;
    for (const c of ready) for (const target of attackTargets(b, c)) {
      const a = getAtk(b, c);
      let score;
      if (target === hero2) score = 5 + a;
      else {
        const t = find(b, target), kills = a >= t.hp, dies = getAtk(b, t) >= c.hp;
        const together = ready.reduce((n, x) => n + getAtk(b, x), 0) >= t.hp;
        if (kills && !dies) score = 10 + value(b, t);
        else if (kills) score = value(b, t) - value(b, c) + 3;
        else if (!dies) score = 1;
        else score = together && value(b, t) > value(b, c) ? 2 : -1;
        if (hasKw(b, c, "Atropelar")) score += Math.max(0, a - t.hp);
      }
      if (score > bestScore) {
        best = { t: "attack", uid: c.uid, target };
        bestScore = score;
      }
    }
    return best;
  }
  function removalAction(b, s2, playable) {
    const foes = [...b.sides[other(s2)].board].sort((x, y) => value(b, y) - value(b, x));
    if (!foes.length) return null;
    for (const card of playable) {
      const d = def(card);
      let t = null;
      if (d.ai === "remover") t = foes.find((c) => c.hp <= d.dmg && value(b, c) >= 4) || foes.find((c) => value(b, c) >= 7);
      if (d.ai === "maldicao") t = foes.filter((c) => !c.equip || (def(c.equip).atk || 0) > 0).sort((x, y) => getAtk(b, y) - getAtk(b, x)).find((c) => getAtk(b, c) >= (d.setAtk !== void 0 ? 3 : 2));
      if (t) return { t: "play", uid: card.uid, targets: [t.uid] };
    }
    return null;
  }
  function creatureAction(b, s2, cards) {
    const side = b.sides[s2];
    for (const card of cards) {
      const d = def(card);
      let tributes = [];
      if (d.tribute) {
        tributes = [...side.board].sort((x, y) => value(b, x) - value(b, y)).slice(0, d.tribute);
        if (tributes.reduce((n, c) => n + value(b, c), 0) >= cardValue(d)) continue;
      }
      const targets = (d.target || []).map((spec) => validTargets(b, s2, spec).sort((x, y) => find(b, x).hp - find(b, y).hp)[0]);
      return { t: "play", uid: card.uid, tributes: tributes.map((c) => c.uid), targets };
    }
    return null;
  }
  function enemyAction(b) {
    const s2 = b.active, side = b.sides[s2];
    const playable = side.hand.filter((c) => !whyNotPlay(b, s2, c.uid)).sort((x, y) => getCost(b, s2, y) - getCost(b, s2, x));
    const creatures = playable.filter((c) => def(c).type === "criatura");
    const by = (kind) => playable.find((c) => def(c).ai === kind);
    const ready = side.board.filter((c) => canAttack(b, c));
    const lethal = bestAttack(b, s2);
    const foe = b.sides[other(s2)];
    if (lethal && typeof lethal.target === "string" && ready.reduce((n, c) => n + getAtk(b, c), 0) >= foe.hp) return lethal;
    const removal = removalAction(b, s2, playable);
    if (removal) return removal;
    const rush = side.passives.some((id) => PASSIVES[id].rushFirst) && side.creaturesPlayed === 0 ? creatures : creatures.filter((c) => def(c).kw.includes("Investida"));
    const rushed = creatureAction(b, s2, rush);
    if (rushed) return rushed;
    if (by("grito") && ready.length) return { t: "play", uid: by("grito").uid };
    const holder = side.board.filter((c) => !c.equip || (def(c.equip).atk || 0) < 0).sort((x, y) => y.hp - x.hp)[0];
    if (by("equipar") && holder) return { t: "play", uid: by("equipar").uid, targets: [holder.uid] };
    const hit = bestAttack(b, s2);
    if (hit) return hit;
    const creature = creatureAction(b, s2, creatures);
    const extra = by("invocar") || !side.field && by("campo");
    if (extra && (!creature || def(extra).ai === "invocar" && side.board.length <= SLOTS - 2 && def(extra).cost >= def(side.hand.find((c) => c.uid === creature.uid)).cost)) return { t: "play", uid: extra.uid };
    return creature || { t: "end" };
  }

  // src/ui/art/props.js
  var obj = (w, h, body3) => `<svg viewBox="0 0 ${w} ${h}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body3}</svg>`;
  var candle = (x, y, h) => r(x - 11, y - h, 22, h, "#f6e7c1", 4) + flat(`M${x + 3} ${y - h + 3}h6v${h - 6}h-6z`, "#d9bf8a") + p(`M${x - 11} ${y - h + 6}q3 16 7 4q4 20 8 2`, "#fff6dc") + p(`M${x} ${y - h}v-6`) + `<g class="flame"><path d="M${x} ${y - h - 34}q14 16 8 25q-8 8-16 0q-6-9 8-25z" fill="#ff9a2e"/><path d="M${x} ${y - h - 20}q6 8 3 13q-3 3-6 0q-3-5 3-13z" fill="#fff2a8" stroke="none"/></g>`;
  var candles = () => obj(170, 170, e(85, 146, 74, 16, "#a5732c") + e(85, 141, 66, 11, "#d9a441") + candle(50, 142, 52) + candle(118, 144, 38) + candle(84, 148, 78));
  var router = () => obj(220, 170, [
    p("M160 126 Q186 128 194 142 T236 156 H900", "none", `stroke="${INK}" stroke-width="10"`),
    p("M160 126 Q186 128 194 142 T236 156 H900", "none", 'stroke="#59f0d0" stroke-width="4"'),
    p("M44 86 L30 18", "none", 'stroke-width="10"'),
    p("M146 86 L160 18", "none", 'stroke-width="10"'),
    dot(30, 17, 7, "#ff4f8b"),
    dot(160, 17, 7, "#ff4f8b"),
    r(18, 84, 154, 52, "#e9e4f5", 12),
    flat("M22 120h146v6q-4 7-10 7h-126q-8 0-10-7z", "#b9b0d3"),
    p("M30 136v8M160 136v8", "none", 'stroke-width="7"'),
    [0, 1, 2, 3].map((i) => `<circle class="led" style="animation-delay:-${i * 0.37}s" cx="${100 + i * 16}" cy="104" r="4.5" fill="#44f08a" stroke-width="2"/>`).join(""),
    p("M40 106q12-12 24 0M46 112q6-6 12 0", "none", 'stroke="#6d4fc0"'),
    dot(52, 117, 2.5, "#6d4fc0")
  ].join(""));
  var mug = () => obj(190, 150, [
    p("M92 60 Q132 52 130 84 Q128 108 92 106", "none", 'stroke-width="16"'),
    p("M92 60 Q132 52 130 84 Q128 108 92 106", "none", 'stroke="#b9793f" stroke-width="9"'),
    p("M24 46 L32 132 Q62 142 92 132 L100 46Z", "#c98a4b"),
    p("M44 50 L49 134 M80 50 L75 134"),
    p("M26 62 Q62 72 98 62 L97 74 Q62 84 27 74Z", "#8d95a8"),
    p("M30 112 Q62 122 94 112 L93 123 Q62 133 31 123Z", "#8d95a8"),
    e(62, 46, 38, 11, "#f0e0c0"),
    e(62, 47, 30, 7, "#3c2113"),
    `<g class="steam" fill="none" stroke="#fff" stroke-opacity=".6"><path d="M50 32q-8-10 0-18"/><path d="M70 30q8-10 0-20"/></g>`,
    r(128, 116, 48, 18, "#7a2036", 3),
    r(134, 102, 36, 14, "#a8623a", 3),
    p("M146 102 Q142 84 152 78 Q162 84 158 102Z", "#c98a4b")
  ].join(""));

  // src/ui/battle/scene.js
  var box2 = () => document.getElementById("scene");
  function showScene(b) {
    const e2 = ENEMIES[b.enemyId];
    box2().innerHTML = `<div class="wood"></div><div class="thing neon"><b>Guilda</b><span>aberta 24h</span></div><div class="ambient"></div>
    <div class="thing candles">${candles()}</div><div class="thing mug">${mug()}</div><div class="thing router">${router()}</div>
    <div class="thing memo"><small>Ordem de serviço</small><b>${e2.mission}</b>${e2.client ? `<span>${e2.client}</span>` : ""}</div>`;
    box2().hidden = false;
  }
  function hideScene() {
    box2().hidden = true;
    box2().innerHTML = "";
  }

  // src/ui/battle/animate.js
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sleep = (ms) => new Promise((r2) => setTimeout(r2, ms));
  var el2 = (t) => typeof t === "string" ? document.querySelector(`[data-hero="${t.slice(5)}"]`) : document.querySelector(`.board [data-uid="${t}"]`);
  var run = (node, frames, options) => node && !calm ? node.animate(frames, typeof options === "number" ? { duration: options, easing: "ease-out" } : options) : null;
  var middle = (node) => {
    const r2 = node.getBoundingClientRect();
    return [r2.left + r2.width / 2, r2.top + r2.height / 2];
  };
  var lunge = null;
  function overlay(cls, [x, y], html, ms) {
    const n = document.createElement("div");
    n.className = cls;
    n.innerHTML = html;
    n.style.left = x + "px";
    n.style.top = y + "px";
    document.body.append(n);
    setTimeout(() => n.remove(), ms);
    return n;
  }
  var float = (target, text2, cls) => {
    const n = el2(target);
    if (n) overlay(`float ${cls}`, middle(n), text2, 900);
  };
  async function flash(html, ms) {
    const f = document.createElement("div");
    f.className = "flash";
    f.innerHTML = html;
    document.body.append(f);
    const scale = getComputedStyle(f.firstElementChild).transform === "none" ? 1 : 1.6;
    run(f.firstElementChild, [{ transform: `scale(${scale * 1.5}) rotate(-5deg)`, opacity: 0 }, { transform: `scale(${scale * 0.96})`, opacity: 1, offset: 0.7 }, { transform: `scale(${scale})` }], 200);
    await sleep(ms);
    f.remove();
  }
  function shake(power) {
    const d = Math.min(12, 2 + power * 1.6);
    run(document.querySelector(".table"), [{ transform: "none" }, { transform: `translate(${d}px,${-d / 2}px)` }, { transform: `translate(${-d}px,${d / 2}px)` }, { transform: `translate(${d / 2}px,${d / 3}px)` }, { transform: "none" }], 240);
  }
  function impact(at, power) {
    if (calm) return;
    const pts = Array.from({ length: 18 }, (_, i) => {
      const a = i / 18 * Math.PI * 2, r2 = i % 2 ? 22 : 40 + i % 4 * 4;
      return `${50 + r2 * Math.cos(a)},${50 + r2 * Math.sin(a)}`;
    }).join(" ");
    const n = overlay("hit", at, `<svg viewBox="0 0 100 100"><polygon points="${pts}" fill="#fff3b0" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`, 230);
    const s2 = Math.min(1.5, 0.6 + power * 0.12);
    run(n, [{ transform: `scale(${s2 * 0.4}) rotate(-20deg)` }, { transform: `scale(${s2})`, offset: 0.45 }, { transform: `scale(${s2 * 1.15})`, opacity: 0 }], { duration: 230, fill: "forwards" });
  }
  function slash(at, angle, power) {
    if (calm) return;
    const n = overlay("slash", at, `<svg viewBox="0 0 120 120"><path d="M8 84 Q60 6 112 44 Q64 34 8 84Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`, 260);
    const s2 = Math.min(1.5, 0.85 + power * 0.07), turn = `rotate(${angle}deg)`;
    run(n, [{ transform: `${turn} scale(${s2}) `, clipPath: "inset(0 100% 0 0)" }, { transform: `${turn} scale(${s2})`, clipPath: "inset(0 0 0 0)", offset: 0.4 }, { transform: `${turn} scale(${s2 * 1.08})`, clipPath: "inset(0 0 0 100%)" }], { duration: 250, fill: "forwards" });
  }
  function flinch(node, dx = 0, dy = 0) {
    const far = Math.hypot(dx, dy) || 1, x = dx / far * 16, y = dy / far * 10, tilt = x >= 0 ? 9 : -9;
    const red2 = "sepia(1) saturate(7) hue-rotate(-45deg)";
    run(node.querySelector(".front"), [{ transform: "none", filter: "brightness(2.4)" }, { transform: `translate(${x}px,${y}px) rotate(${tilt}deg) scale(1.06,.86)`, filter: red2, offset: 0.25 }, { transform: `translate(${x * 0.5}px,${y * 0.4}px) rotate(${-tilt * 0.5}deg) scale(.97,1.05)`, filter: red2, offset: 0.55 }, { transform: "none", filter: "none" }], 440);
    run(node.querySelector(".eyes"), [{ transform: "scaleY(.12)" }, { transform: "scaleY(.12)", offset: 0.75 }, { transform: "none" }], 460);
  }
  function dust(node) {
    if (calm) return;
    const r2 = node.getBoundingClientRect();
    for (let i = 0; i < 8; i++) {
      const side = i < 4 ? -1 : 1, k = i % 4;
      run(overlay("puff", [r2.left + r2.width / 2 + side * r2.width * 0.42, r2.bottom - 6], "", 480), [{ transform: "scale(.5)", opacity: 1 }, { transform: `translate(${side * (18 + k * 16)}px,${-6 - k * 9}px) scale(${1.1 - k * 0.15})`, opacity: 0.9, offset: 0.5 }, { transform: `translate(${side * (28 + k * 20)}px,${-10 - k * 12}px) scale(.2)`, opacity: 0 }], { duration: 460, fill: "forwards", easing: "ease-out" });
    }
  }
  var POSES = {
    riso: [[0, -9, 0, -9, 0, -6, 0].map((y) => ({ transform: `translateY(${y}px) rotate(${y / 3}deg)` })), 520],
    salto: [[{ transform: "none" }, { transform: "scale(1.08,.88)" }, { transform: "translateY(-34px) scale(.96,1.08) rotate(-5deg)" }, { transform: "scale(1.05,.93)" }, { transform: "none" }], 520],
    gesto: [[{ transform: "none" }, { transform: "translate(8px,-10px) rotate(6deg)" }, { transform: "none" }], 300]
  };
  var react = (who, pose) => run(document.querySelector(`.hero.${who} .front`), ...POSES[pose]);
  var SHOW = {
    async attack(ev) {
      const a = el2(ev.uid), t = el2(ev.target);
      lunge = null;
      if (!a || !t) return;
      const [ax, ay] = middle(a), [tx, ty] = middle(t), dx = (tx - ax) * 0.75, dy = (ty - ay) * 0.75;
      a.style.zIndex = 5;
      run(a, [{ transform: "none" }, { transform: `translate(${-dx * 0.12}px,${-dy * 0.16}px) scale(1.12) rotate(${dx > 0 ? -5 : 5}deg)`, offset: 0.55, easing: "cubic-bezier(.7,0,1,.6)" }, { transform: `translate(${dx}px,${dy}px) scale(1.05) rotate(${dx > 0 ? 6 : -6}deg)` }], { duration: 330, fill: "forwards" });
      run(a.querySelector(".front"), [{ transform: "none" }, { transform: "scale(1.08,.86) translateY(4px)", offset: 0.5, easing: "ease-in" }, { transform: `scale(.94,1.14) rotate(${dx >= 0 ? 8 : -8}deg)` }], { duration: 330, fill: "forwards" });
      lunge = { uid: ev.uid, dx, dy };
      await sleep(calm ? 60 : 330);
    },
    async damage(ev) {
      const lunge0 = lunge, back = lunge && el2(lunge.uid);
      if (back) {
        back.style.zIndex = 5;
        run(back, [{ transform: `translate(${lunge.dx}px,${lunge.dy}px)` }, { transform: `translate(${lunge.dx}px,${lunge.dy}px)`, offset: 0.25 }, { transform: "none" }], 340);
      }
      const top = Math.max(...ev.hits.map((h) => h.n));
      for (const h of ev.hits) {
        float(h.target, "-" + h.n, "dmg");
        const n = el2(h.target);
        if (!n) continue;
        if (lunge && h.target === lunge.uid) {
          setTimeout(() => n.isConnected && flinch(n, -lunge0.dx, -lunge0.dy), calm ? 0 : 130);
          continue;
        }
        if (lunge) slash(middle(n), Math.atan2(lunge.dy, lunge.dx) * 180 / Math.PI + 90, h.n);
        if (!lunge || h.n >= 4) impact(middle(n), h.n);
        flinch(n, lunge?.dx, lunge?.dy);
        if (!n.classList.contains("hero")) run(n, [{ transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(-3px)" }, {}], 260);
      }
      if (ev.hits.some((h) => h.target === "hero:enemy")) react("mine", "riso");
      if (ev.hits.some((h) => h.target === "hero:player")) {
        react("foe", "riso");
        float("hero:enemy", "Ha!", "laugh");
      }
      if (top >= 4) shake(top);
      lunge = null;
      await sleep(top >= 4 ? 540 : 460);
    },
    async death(ev) {
      for (const u of ev.uids) {
        const n = el2(u);
        if (!n) continue;
        const s2 = overlay("stamp", [0, 0], n.classList.contains("hired") ? "DISPENSADO" : "RESOLVIDO", 640), [x, y] = middle(n);
        s2.style.left = x - s2.offsetWidth / 2 + "px";
        s2.style.top = y - s2.offsetHeight / 2 + "px";
        s2.style.rotate = "-13deg";
        run(s2, [{ transform: "scale(2.6)", opacity: 0 }, { transform: "scale(.92)", opacity: 1, offset: 0.2 }, { transform: "scale(1)", opacity: 1, offset: 0.65 }, { transform: "translateY(40px) scale(.9)", opacity: 0 }], { duration: 630, fill: "forwards" });
        run(n, [{ filter: "grayscale(0)" }, { transform: "scale(.95)", filter: "grayscale(1)", offset: 0.2 }, { transform: "scale(.95)", filter: "grayscale(1)", offset: 0.62, opacity: 1 }, { transform: "translateY(60px) rotate(10deg) scale(.8)", filter: "grayscale(1)", opacity: 0 }], { duration: 630, fill: "forwards" });
      }
      await sleep(600);
    },
    async summon(ev) {
      const n = el2(ev.uid);
      run(n, [{ opacity: 0, transform: "translateY(-60px) scale(1.35) rotate(-6deg)" }, { opacity: 1, transform: "translateY(0) scale(1.06, .9)", offset: 0.6, easing: "ease-out" }, { transform: "none" }], { duration: 290, easing: "ease-in" });
      if (n) setTimeout(() => n.isConnected && dust(n), calm ? 0 : 165);
      await sleep(320);
    },
    async weapon() {
      run(document.querySelector(".weapon"), [{ transform: "scale(1.5) rotate(-14deg)" }, { transform: "none" }], 280);
      await sleep(260);
    },
    async smoke(ev) {
      if (ev.n < 0) float("hero:" + ev.side, "Puf!", "buff");
      run(document.querySelector(".smoke"), [{ transform: "scale(1.6)", opacity: 0.4 }, { transform: "none", opacity: 1 }], 280);
      await sleep(300);
    },
    async buff(ev) {
      float(ev.target, ev.text2, "buff");
      run(el2(ev.target), [{ transform: "none" }, { transform: "scale(1.1)", filter: "brightness(1.35)" }, { transform: "none" }], 260);
      await sleep(300);
    },
    async heal(ev) {
      float(ev.target, "+" + ev.n, "buff");
      await sleep(350);
    },
    async play(ev) {
      react(ev.side === "enemy" ? "foe" : "mine", "gesto");
      if (ev.side === "enemy") await flash(cardHTML(ev.id), 950);
    },
    async turn(ev) {
      await flash(`<div class="banner ${ev.side === "player" ? "" : "foe"}">${ev.side === "player" ? "Sua vez" : ev.snap.sides.enemy.name}</div>`, 650);
    },
    async copy() {
      await flash('<div class="banner">Copiado!</div>', 550);
    },
    async power(ev) {
      react("mine", "salto");
      shake(4);
      await flash(`<div class="banner">${CLASSES[ev.snap.cls].power.name}!</div>`, 700);
    },
    async burn() {
      await flash('<div class="banner foe">Mão cheia: carta descartada</div>', 750);
    },
    async draw(ev) {
      if (ev.side === "player") run(document.querySelector(`.hand [data-uid="${ev.uid}"]`), [{ transform: "translate(180px,60px) rotate(14deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 220);
      await sleep(ev.side === "player" ? 200 : 40);
    }
  };
  async function dealHand() {
    document.querySelectorAll(".hand .card").forEach((n, i) => run(n, [{ transform: "translateY(-24rem) scale(1.25)", opacity: 0.4 }, { transform: "none", opacity: 1 }], { duration: 380, delay: i * 70, fill: "backwards", easing: "cubic-bezier(.3,0,.2,1.2)" }));
    await sleep(calm ? 0 : 560);
  }
  var animate = async (ev) => {
    await SHOW[ev.t]?.(ev);
  };

  // src/ui/battle/selection.js
  function nextStep(b, sel) {
    const pending = b.sides.player.pending;
    if (pending) return { kind: "pending", valid: pending.valid, hint: pending.text };
    if (!sel) return null;
    if (sel.kind === "heroAttack") return { kind: "heroAttack", valid: heroAttackTargets(b, "player"), hint: "Escolha o alvo da sua arma." };
    if (sel.kind === "attack") return { kind: "attack", valid: attackTargets(b, find(b, sel.uid)), hint: "Escolha o alvo do ataque." };
    const p2 = b.sides.player, d = def(p2.hand.find((c) => c.uid === sel.uid));
    const left = (d.tribute || 0) - sel.tributes.length;
    if (left > 0) return { kind: "tribute", valid: p2.board.map((c) => c.uid).filter((u) => !sel.tributes.includes(u)), hint: `Escolha ${left} criatura${left > 1 ? "s" : ""} sua${left > 1 ? "s" : ""} para sacrificar.` };
    const spec = (d.target || [])[sel.targets.length];
    if (spec) return { kind: "target", valid: validTargets(b, "player", spec), hint: spec === "aliada" ? "Escolha uma criatura sua." : spec === "inimigo" ? "Escolha um inimigo." : spec === "inimiga" ? "Escolha uma criatura inimiga." : "Escolha uma criatura." };
    if (d.type === "criatura" && sel.slot === void 0) return { kind: "slot", valid: openSlots(b, "player", sel.tributes), hint: "Escolha a coluna." };
    return { kind: "confirm", valid: [], hint: "Clique na sua mesa para jogar." };
  }

  // src/ui/art/icons.js
  var s = (body3, fill = "none") => `<svg class="ico" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body3}</svg>`;
  var ICONS = {
    atropelar: s('<path d="M3 12h11M9 5l8 7-8 7M21 4v16"/>'),
    esquivo: s('<path d="M3 8h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 18h6"/>'),
    investida: s('<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>', "#ffd34d"),
    morrer: s('<path d="M4 11a8 8 0 0 1 16 0c0 3-1 4-3 5v4H7v-4c-2-1-3-2-3-5z"/><path d="M9 11h.1M15 11h.1M12 17v3" stroke-width="3.4"/>', "#fff"),
    espadas: s('<path d="M4 3l11 12M4 3v4l9 10M20 3L9 15M20 3v4l-9 10M3 15l6 6M21 15l-6 6M4 21l3-3M20 21l-3-3"/>'),
    deck: s('<path d="M8 3h11v15H8z"/><path d="M8 6H5v15h11v-3"/>'),
    mao: s('<path d="M4 9l6-4 5 11-6 4zM11 5l7-1 1 13-4 1"/>'),
    megafone: `<svg class="ico" viewBox="0 0 48 48" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8 19h9l19-11v32L17 29H8z" fill="#ffd34d"/><path d="M12 29l3 12h7l-3-11" fill="#ff7a2f"/><path d="M36 8v32" stroke-width="5"/><path d="M41 17l4-3M42 24h4M41 31l4 3" fill="none" stroke="#fff"/></svg>`
  };
  var big = (body3) => `<svg class="ico" viewBox="0 0 48 48" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body3}</svg>`;
  var POWERS = {
    cacador: ICONS.megafone,
    shinobi: big('<path d="M31 5A20 20 0 1 0 43 33 17 17 0 0 1 31 5z" fill="#ffd34d"/><path d="M24 14l4 7 8 1-6 6 2 9-8-5-8 5 2-9-6-6 8-1z" fill="#e9e4f5"/><circle cx="24" cy="26" r="3" fill="#241a2e"/>'),
    hacker: big('<path d="M6 6h24v28H6z" fill="#8d7fd0"/><path d="M17 14h25v28H17z" fill="#59f0d0"/><path d="M24 23l5 5-5 5M32 34h5" fill="none"/>')
  };
  var icon = (name) => ICONS[name];
  var powerIcon = (cls) => POWERS[cls] || ICONS.megafone;

  // src/ui/components/creature.js
  var BADGES = { Atropelar: icon("atropelar"), Esquivo: icon("esquivo"), Investida: icon("investida") };
  function creatureHTML(b, c, ui) {
    const d = def(c), atk = getAtk(b, c);
    const cls = [
      "creature",
      c.owner === "player" ? "hired" : "wanted",
      ui.live && c.owner === "player" && canAttack(b, c) ? "ready" : "",
      c.sick && !hasKw(b, c, "Investida") ? "sick" : "",
      ui.targets?.has(c.uid) ? "target" : "",
      ui.selected?.has(c.uid) ? "selected" : ""
    ].join(" ");
    const badges = Object.keys(BADGES).filter((k) => hasKw(b, c, k)).map((k) => `<i title="${k}">${BADGES[k]}</i>`).join("") + (d.onDeath ? `<i title="Ao morrer">${icon("morrer")}</i>` : "") + (c.equip ? `<i class="equip" title="${def(c.equip).name}">${def(c.equip).icon}</i>` : "");
    return `<button type="button" class="${cls}" data-act="creature" data-arg="${c.uid}" data-uid="${c.uid}" data-card="${c.id}" data-drag style="--d:-${c.uid % 7 * 0.8}s"
    aria-label="${d.name}, ${atk} de ataque, ${c.hp} de vida">
    ${ui.live && c.owner === "player" && canAttack(b, c) ? `<span class="aura"></span><span class="mark">${icon("espadas")}</span>` : c.owner === "player" && c.sick && !hasKw(b, c, "Investida") ? '<span class="zzz" title="Ataca no próximo turno">z<b>Z</b></span>' : ""}
    <span class="art">${portrait(c.id, d.icon)}</span><span class="badges">${badges}</span><span class="name">${d.name}</span>
    <span class="atk ${atk > d.atk ? "good" : atk < d.atk ? "bad" : ""}">${atk}</span>
    <span class="hp ${c.hp < c.maxHp ? "bad" : c.maxHp > d.hp ? "good" : ""}">${Math.max(0, c.hp)}</span>
  </button>${ui.live && c.owner === "player" && !ui.pending && canOffer(b, c) ? `<button type="button" class="offer" data-act="offer" data-arg="${c.uid}" title="Oferenda: ${d.offer.text}">Oferenda</button>` : ""}`;
  }

  // src/ui/battle/view.js
  var PANIC = 0.35;
  var crystals = (s2) => `<span class="mana" aria-label="Mana ${s2.mana} de ${s2.maxMana}"><b>${s2.mana}/${s2.maxMana}</b>${Array.from({ length: Math.max(MAX_MANA, s2.mana) }, (_, i) => `<i class="${i < s2.mana ? "full" : i < s2.maxMana ? "used" : ""}"></i>`).join("")}</span>`;
  var passives = (s2) => s2.passives.map((id) => `<span class="chip" title="${PASSIVES[id].text}">${PASSIVES[id].name}</span>`).join("");
  var field = (s2) => s2.field ? `<span class="chip field" data-card="${s2.field.id}">${def(s2.field).name}${s2.field.turns ? ` (${s2.field.turns})` : ""}</span>` : "";
  var fatigue = (s2) => s2.fatigue ? `<small>Quebra-Galho ${s2.fatigue}/${FATIGUE_LIMIT}</small>` : "";
  function hero(s2, art, ui, cls) {
    const panic = s2.hp > 0 && s2.hp <= s2.maxHp * PANIC;
    const armed = s2.id === "player" && ui.live && !ui.pending && canHeroAttack(ui.b, "player");
    return `<button type="button" class="hero ${cls} ${armed ? "ready" : ""} ${ui.selected?.has("hero:" + s2.id) ? "selected" : ""} ${panic ? "panic" : ""} ${ui.targets?.has("hero:" + s2.id) ? "target" : ""}" data-act="hero" data-arg="hero:${s2.id}" data-hero="${s2.id}" data-drag aria-label="${s2.name}, ${s2.hp} de vida">
    ${armed ? `<span class="aura"></span><span class="mark">${icon("espadas")}</span>` : ""}<span class="art">${art}</span>${panic ? '<span class="sweat"><i></i><i></i><i></i></span>' : ""}<span class="hp ${s2.hp < s2.maxHp ? "bad" : ""}">${Math.max(0, s2.hp)}</span></button>`;
  }
  function gear(b, s2) {
    const w = s2.weapon;
    return `${w ? `<span class="weapon" data-card="${w.id}"><span class="art">${portrait(w.id, def(w).icon)}</span><span class="atk ${getWeaponAtk(b, s2.id) > def(w).atk ? "good" : ""}">${getWeaponAtk(b, s2.id)}</span><span class="dur">${w.dur}</span></span>` : ""}${s2.smoke ? `<span class="smoke" title="Fumaça: cada carga anula o próximo dano que você receberia">${"<i></i>".repeat(s2.smoke)}</span>` : ""}`;
  }
  function board(b, s2, ui) {
    const mine = s2.id === "player";
    const cell = (i) => {
      const c = s2.board.find((x) => x.slot === i);
      if (c) return creatureHTML(b, c, ui);
      return mine ? `<button type="button" class="slot ${ui.slots?.has(i) ? "open" : ""}" data-act="slot" data-arg="${i}" aria-label="Coluna ${i + 1}, vazia" ${ui.slots?.size ? "" : 'tabindex="-1"'}>${ui.slots?.has(i) ? "Contratar aqui" : "Vaga aberta"}</button>` : '<span class="slot"></span>';
    };
    const cells = Array.from({ length: SLOTS }, (_, i) => `<div class="cell">${cell(i)}</div>`).join("");
    return `<div class="board ${s2.id} ${mine && ui.confirm ? "drop" : ""}" data-act="board" data-arg="${s2.id}">${cells}</div>`;
  }
  function battleHTML(b, ui) {
    ui.b = b;
    ui.pending = !!b.sides.player.pending;
    const { player: p2, enemy: e2 } = b.sides, cls = CLASSES[b.cls], pw = cls.power, why = whyNotPower(b);
    const unlocked = p2.power.progress >= pw.req;
    const n = p2.hand.length, fan = (i) => `--r:${((i - (n - 1) / 2) * 2.2).toFixed(1)}deg;--y:${(Math.abs(i - (n - 1) / 2) ** 2 * 0.13).toFixed(2)}rem;${i && n > 4 ? `margin-left:${(37.6 / (n - 1) - 11.2).toFixed(2)}rem` : ""}`;
    const hint = ui.swap ? "Clique nas cartas que quer trocar" : ui.hint || (b.active === "player" ? `Senha ${String(p2.turns).padStart(3, "0")} · Sua vez` : `Aguarde · Atendendo ${e2.name}`);
    return `<section class="battle ${ui.swap ? "choosing" : ""} ${ui.live ? "live" : "busy"}" style="--phase:-${(performance.now() % 6e4 / 1e3).toFixed(2)}s">
    <div class="table">
      <header class="top">
        <div class="foe-info"><strong>${e2.name}</strong>${crystals(e2)}
          <span class="counts"><span title="Cartas na mão">${icon("mao")} ${e2.hand.length} na mão</span><span class="${e2.deck.length <= 2 ? "low" : ""}" title="Cartas no deck">${icon("deck")} ${e2.deck.length} no deck</span>${fatigue(e2)}</span>
          <span class="chips">${passives(e2)}${field(e2)}</span></div>
        ${hero(e2, heroPortrait(b.enemyId, ENEMIES[b.enemyId].icon), ui, "foe")}
        <div class="tools"><button type="button" class="btn small" data-act="log" aria-expanded="${!!ui.logOpen}">Registro</button><button type="button" class="btn small" data-act="menu">Menu</button></div>
      </header>
      ${board(b, e2, ui)}
      <div class="mid"><p class="hint" aria-live="polite">${hint}</p>
        <button type="button" class="btn end ${ui.idle ? "glow" : ""}" data-act="end" ${ui.live ? "" : "disabled"}>${b.active === "player" ? "Encerrar turno" : "Turno do inimigo"}</button></div>
      ${board(b, p2, ui)}
      <footer class="bottom">
        <div class="me">
          ${hero(p2, heroPortrait(b.cls, cls.icon), ui, "mine")}
          <div class="me-side"><div class="gear">${gear(b, p2)}</div>
            <button type="button" class="power ${ui.live && !why ? "ready" : ""}" data-act="power" title="${pw.name}: ${pw.text} Requisito: ${pw.req} ${pw.reqText}. Recarga: ${pw.cooldown} turnos.">
              <span>${powerIcon(b.cls)}</span><small>${!unlocked ? `${p2.power.progress}/${pw.req}` : p2.power.cooldown ? `volta em ${p2.power.cooldown}` : pw.name}</small></button></div>
          <div class="plate"><strong>${cls.name}</strong>${crystals(p2)}</div>
        </div>
        <div class="hand">${ui.swap ? "" : p2.hand.map((c, i) => cardHTML(c.id, {
      cost: getCost(b, "player", c),
      act: "hand",
      arg: c.uid,
      uid: c.uid,
      drag: true,
      style: fan(i),
      cls: `${ui.live && !whyNotPlay(b, "player", c.uid) ? "playable" : "blocked"} ${ui.selected?.has(c.uid) ? "selected" : ""}`
    })).join("")}</div>
        <div class="mine-info"><div class="pile ${p2.deck.length <= 2 ? "low" : ""} ${p2.deck.length ? "" : "empty"}" title="Cartas no seu deck"><b>${p2.deck.length}</b><small>no deck</small></div>${fatigue(p2)}
          <span class="chips">${passives(p2)}${field(p2)}${p2.discount ? '<span class="chip on" title="Reposição">Próxima criatura: -1</span>' : ""}${p2.spellDiscount ? `<span class="chip on">Próxima magia: -${p2.spellDiscount}</span>` : ""}${p2.copyNext ? '<span class="chip on">Próxima magia: em dobro</span>' : ""}${p2.nextBuff ? `<span class="chip on">Próxima criatura: +${p2.nextBuff.atk}/+${p2.nextBuff.hp}</span>` : ""}</span></div>
      </footer>
    </div>
    ${ui.swap ? mulliganHTML(p2, ui.swap) : ""}
    ${ui.logOpen ? `<aside class="drawer"><header><h3>Livro de ocorrências</h3><button type="button" class="btn small" data-act="log">Fechar</button></header><ol class="log">${ui.log.slice(-80).map((t) => `<li class="${/^(Seu turno|Turno de)/.test(t) ? "turn" : ""}">${t}</li>`).join("")}</ol></aside>` : ""}
    <svg class="arrow" aria-hidden="true"><path/></svg>
  </section>`;
  }
  function mulliganHTML(p2, chosen) {
    return `<div class="mulligan"><h2>Sua mão inicial</h2>
    <div class="row">${p2.hand.map((c) => `<div class="pick ${chosen.has(c.uid) ? "out" : ""}">${cardHTML(c.id, { act: "swap", arg: c.uid })}<b>${chosen.has(c.uid) ? "Trocar" : "Manter"}</b></div>`).join("")}</div>
    <button type="button" class="btn big" data-act="start">${chosen.size ? `Trocar ${chosen.size} e começar` : "Manter todas e começar"}</button></div>`;
  }

  // src/ui/screens/battle.js
  function battleScreen(app2) {
    const b = createBattle({ deck: app2.run.deck, enemyId: enemyOf(app2.run), passives: app2.run.passives, cls: app2.run.cls, seed: battleSeed(app2.run), record: true });
    const swap = /* @__PURE__ */ new Set(), log = [];
    const started = Date.now();
    let sel = null, busy = false, notice = "", alive = true, logOpen = false;
    showScene(b);
    const live = () => alive && !busy && !b.winner && b.phase === "main" && b.active === "player";
    let lastSnap = null;
    function draw2(snap = null) {
      if (!alive) return;
      lastSnap = snap;
      const on = !snap && live(), step = on ? nextStep(b, sel) : null, p2 = b.sides.player;
      const idle = on && !sel && !p2.hand.some((c) => !whyNotPlay(b, "player", c.uid)) && !p2.board.some((c) => canAttack(b, c)) && !canHeroAttack(b, "player") && !!whyNotPower(b);
      const focus = document.activeElement?.dataset;
      const key2 = focus?.act && [focus.act, focus.arg];
      app2.root.innerHTML = battleHTML(snap || b, {
        live: on,
        idle,
        log,
        swap: b.phase === "mulligan" ? swap : null,
        hint: notice || step?.hint,
        confirm: step?.kind === "confirm",
        targets: new Set(step?.kind === "slot" ? [] : step?.valid),
        slots: new Set(step?.kind === "slot" ? step.valid : []),
        logOpen,
        selected: new Set(sel ? [sel.uid, ...sel.tributes || [], ...sel.targets || []] : [])
      });
      const list = app2.root.querySelector(".log");
      if (list) list.scrollTop = list.scrollHeight;
      if (key2) app2.root.querySelector(`[data-act="${key2[0]}"]${key2[1] ? `[data-arg="${key2[1]}"]` : ""}`)?.focus({ preventScroll: true });
    }
    async function playEvents() {
      for (const ev of b.events.splice(0)) {
        if (!alive) return;
        if (ev.text) log.push(ev.text);
        draw2(ev.snap);
        await animate(ev);
      }
    }
    async function perform(fn) {
      sel = null;
      notice = "";
      busy = true;
      try {
        fn();
      } catch (e2) {
        notice = e2.message;
      }
      await playEvents();
      for (let i = 0; alive && b.active === "enemy" && !b.winner; i++) {
        draw2(b);
        await sleep(350);
        act(b, i < 60 ? enemyAction(b) : { t: "end" });
        await playEvents();
      }
      busy = false;
      if (!alive) return;
      draw2();
      if (b.winner) finish2();
    }
    function finish2() {
      const won = b.winner === "player";
      const stat = { enemyId: b.enemyId, won, turns: b.sides.player.turns, ms: Date.now() - started, hp: Math.max(0, b.sides.player.hp), reason: b.endReason };
      (won ? winBattle : loseBattle)(app2.run, stat);
      app2.save();
      const why = b.endReason === "deck" ? won ? "O inimigo comprou o quinto Quebra-Galho." : "Você comprou o quinto Quebra-Galho." : won ? "A vida do inimigo chegou a zero." : "Sua vida chegou a zero.";
      app2.root.insertAdjacentHTML("beforeend", `<div class="over"><div class="modal-box"><h1>${won ? "Missão cumprida!" : "Missão fracassada"}</h1><p>${why}</p><button type="button" class="btn big" data-act="continue">Continuar</button></div></div>`);
      app2.root.querySelector('[data-act="continue"]').focus();
    }
    function advance() {
      let step = nextStep(b, sel);
      if (step.kind === "slot" && step.valid.length === 1) {
        sel.slot = step.valid[0];
        step = nextStep(b, sel);
      }
      if (step.kind !== "confirm") return draw2();
      const s2 = sel;
      perform(() => playCard(b, "player", s2.uid, s2));
    }
    function choose(target) {
      const step = nextStep(b, sel);
      if (step.kind === "pending") {
        if (step.valid.includes(target)) perform(() => choosePending(b, target));
        return;
      }
      if (!step.valid.includes(target)) {
        notice = /attack/i.test(sel.kind) && String(target).startsWith("hero") ? "O herói só pode ser atacado com a mesa vazia." : "Esse alvo não é válido.";
        draw2();
        return;
      }
      notice = "";
      if (step.kind === "heroAttack") perform(() => heroAttack(b, target));
      else if (step.kind === "attack") {
        const u = sel.uid;
        perform(() => attack(b, u, target));
      } else {
        sel[step.kind === "tribute" ? "tributes" : "targets"].push(target);
        advance();
      }
    }
    function place(slot) {
      const step = nextStep(b, sel);
      if (step.kind !== "slot") return;
      if (!step.valid.includes(slot)) {
        notice = "Essa coluna está ocupada.";
        draw2();
        return;
      }
      sel.slot = slot;
      advance();
    }
    const cancel = () => {
      if (busy) return;
      sel = null;
      notice = "";
      draw2();
    };
    const actions = {
      swap(arg) {
        const u = Number(arg);
        swap.has(u) ? swap.delete(u) : swap.add(u);
        draw2();
      },
      async start() {
        if (busy || b.phase !== "mulligan") return;
        busy = true;
        mulligan(b, [...swap]);
        draw2(b.events[0].snap);
        await dealHand();
        if (alive) perform(() => {
        });
      },
      hand(arg, { drag }) {
        if (!live()) return;
        const uid = Number(arg);
        if (b.sides.player.pending) return;
        if (sel?.uid === uid && !drag) {
          if (nextStep(b, sel).kind === "confirm") return advance();
          return cancel();
        }
        const why = whyNotPlay(b, "player", uid);
        sel = why ? null : { kind: "card", uid, tributes: [], targets: [] };
        notice = why;
        draw2();
      },
      creature(arg, { drag }) {
        if (!live()) return;
        const uid = Number(arg), c = find(b, uid);
        if (b.sides.player.pending) return choose(uid);
        if (sel?.kind === "heroAttack") return c.owner === "enemy" ? choose(uid) : cancel();
        if (sel?.kind === "card" && nextStep(b, sel).kind === "slot") return c.owner === "player" ? place(c.slot) : void 0;
        if (sel?.kind === "card") return nextStep(b, sel).kind === "confirm" ? c.owner === "player" ? advance() : void 0 : choose(uid);
        if (sel?.kind === "attack" && c.owner === "enemy") return choose(uid);
        if (c.owner === "enemy") return;
        if (sel?.uid === uid && !drag) return cancel();
        if (!drag && canAttack(b, c) && !b.sides.enemy.board.length) return perform(() => attack(b, uid, "hero:enemy"));
        sel = canAttack(b, c) ? { kind: "attack", uid } : null;
        notice = sel ? "" : c.attacks < 1 ? `${def(c).name} já atacou neste turno.` : c.sick ? `${def(c).name} só pode atacar no próximo turno.` : "Sem ataque para usar.";
        draw2();
      },
      slot(arg) {
        if (!live() || !sel) return;
        const kind = nextStep(b, sel).kind;
        if (kind === "slot") place(Number(arg));
        else if (kind === "confirm") advance();
      },
      log() {
        logOpen = !logOpen;
        draw2(busy ? lastSnap : null);
      },
      hero(arg, { drag }) {
        if (!live()) return;
        if (b.sides.player.pending || sel && arg === "hero:enemy") return choose(arg);
        if (arg !== "hero:player" || !b.sides.player.weapon) return;
        if (sel?.kind === "heroAttack" && !drag) return cancel();
        if (!canHeroAttack(b, "player")) {
          sel = null;
          notice = "Você já atacou com a arma neste turno.";
          return draw2();
        }
        if (!drag && !b.sides.enemy.board.length) return perform(() => heroAttack(b, "hero:enemy"));
        sel = { kind: "heroAttack", uid: "hero:player" };
        notice = "";
        draw2();
      },
      offer(arg) {
        if (live() && canOffer(b, find(b, Number(arg)))) perform(() => offer(b, Number(arg)));
      },
      board(arg) {
        if (!live() || !sel) return;
        if (arg === "enemy" && /attack/i.test(sel.kind) && !b.sides.enemy.board.length) return choose("hero:enemy");
        if (arg === "player" && sel.kind === "card" && nextStep(b, sel).kind === "confirm") advance();
      },
      power() {
        if (!live()) return;
        const why = whyNotPower(b);
        if (why) {
          sel = null;
          notice = why;
          draw2();
        } else perform(() => usePower(b));
      },
      end() {
        if (live() && !b.sides.player.pending) perform(() => endTurn(b));
      },
      menu() {
        openModal("Menu", `<div class="stack"><button type="button" class="btn" data-act="show-rules">Ver regras</button><button type="button" class="btn" data-act="show-deck">Ver meu deck</button>
        <button type="button" class="btn" data-act="leave">Sair (a run fica salva; esta luta recomeça)</button><button type="button" class="btn danger" data-act="quit-run">Abandonar a run</button></div>`);
      },
      leave() {
        closeModal();
        app2.title();
      },
      continue() {
        app2.next();
      }
    };
    function arrow(e2) {
      const path = app2.root.querySelector(".arrow path");
      if (!path) return;
      const step = live() ? nextStep(b, sel) : null;
      const from = app2.root.querySelector(sel?.kind === "heroAttack" || b.sides.player.pending ? ".hero.mine" : `[data-uid="${sel?.uid}"]`);
      if (!step || step.kind === "confirm" || !from) {
        path.setAttribute("d", "");
        return;
      }
      const r2 = from.getBoundingClientRect(), x = r2.left + r2.width / 2, y = r2.top + 10;
      path.setAttribute("d", `M${x},${y} Q${(x + e2.clientX) / 2},${Math.min(y, e2.clientY) - 50} ${e2.clientX},${e2.clientY}`);
    }
    const key = (e2) => {
      if (e2.key === "Escape") cancel();
      if (e2.key.toLowerCase() === "e" && !e2.repeat && !e2.ctrlKey && !e2.metaKey && !e2.altKey) actions.end();
    };
    return { battle: b, draw: draw2, actions, key, cancel, move: arrow, destroy() {
      alive = false;
      hideScene();
    } };
  }

  // src/ui/screens/classes.js
  function classScreen(app2) {
    const ready = Object.keys(CLASSES).filter((id) => CLASSES[id].deck);
    return {
      draw() {
        app2.root.innerHTML = `<section class="screen"><h1>Quem aceita o serviço?</h1>
        <div class="classes">${ready.map((id) => {
          const c = CLASSES[id];
          return `<article class="class-card"><div class="foe">${heroPortrait(id, c.icon)}</div><h2>${c.name}</h2>${c.pitch ? `<p class="pitch">${c.pitch}</p>` : ""}
          <p><b>${PASSIVES[c.passive].name}.</b> ${PASSIVES[c.passive].text}</p><p><b>${c.power.name}.</b> ${c.power.text}</p>
          <div class="row"><button type="button" class="btn small" data-act="class-deck" data-arg="${id}">Ver deck</button><button type="button" class="btn big" data-act="pick-class" data-arg="${id}">Contratar</button></div></article>`;
        }).join("")}</div>
        <button type="button" class="btn" data-act="back-title">Voltar</button></section>`;
      },
      actions: {
        "pick-class"(id) {
          app2.start(id);
        },
        "class-deck"(id) {
          openModal(`Deck inicial: ${CLASSES[id].name}`, deckHTML(CLASSES[id].deck));
        },
        "back-title"() {
          app2.title();
        }
      }
    };
  }

  // src/ui/screens/mission.js
  function missionScreen(app2) {
    const { run: run2 } = app2, e2 = ENEMIES[enemyOf(run2)], cls = CLASSES[run2.cls], pw = cls.power;
    const chip = (id) => `<li><span class="art">${portrait("p_" + id, PASSIVES[id].icon)}</span><span><b>${PASSIVES[id].name}</b> ${PASSIVES[id].text}</span></li>`;
    return {
      draw() {
        app2.root.innerHTML = `<section class="screen"><p class="round">Rodada ${run2.round} de ${LAST_ROUND}</p>
        <article class="poster"><h1>${e2.mission}</h1><div class="foe">${heroPortrait(enemyOf(run2), e2.icon)}</div><h2>${e2.name}</h2><p class="life">${e2.hp}</p><p>${e2.tip}</p>
          ${e2.passive ? `<p class="warn"><b>${PASSIVES[e2.passive].name}:</b> ${PASSIVES[e2.passive].text}</p>` : ""}</article>
        <ul class="kit">${[cls.passive, ...run2.passives].map(chip).join("")}<li><span class="art mega">${powerIcon(run2.cls)}</span><span><b>${pw.name}</b> ${pw.text} Libera com ${pw.req} ${pw.reqText}. Recarga de ${pw.cooldown} turnos.</span></li></ul>
        <div class="row"><button type="button" class="btn" data-act="show-deck">Ver deck (${run2.deck.length})</button><button type="button" class="btn big" data-act="fight">Aceitar missão</button></div></section>`;
      },
      actions: { fight() {
        app2.battle();
      } }
    };
  }

  // src/ui/screens/reward.js
  function packScreen(app2) {
    const { run: run2 } = app2;
    let removing = false;
    const done = (fn) => {
      fn();
      app2.save();
      app2.next();
    };
    const self = {
      draw() {
        const canRemove = run2.deck.length > MIN_DECK;
        app2.root.innerHTML = removing ? `<section class="screen"><h1>Remover 1 carta</h1><p>Você recusa os pacotes e tira esta carta do deck até o fim da run.</p>${deckHTML(run2.deck, { act: "remove" })}<button type="button" class="btn" data-act="back">Voltar aos pacotes</button></section>` : `<section class="screen"><h1>Escolha um pacote</h1><p>Todas as cartas do pacote entram no seu deck, que tem ${run2.deck.length} cartas.</p>
          <div class="packs">${run2.offer.map((p2, i) => `<article class="pack"><h2>${CLASSES[run2.cls].archetypes[p2.arch]}</h2><div class="row">${p2.cards.map((id) => cardHTML(id)).join("")}</div><button type="button" class="btn big" data-act="take" data-arg="${i}">Levar este</button></article>`).join("")}</div>
          <div class="row"><button type="button" class="btn" data-act="show-deck">Ver deck</button><button type="button" class="btn" data-act="refuse">${canRemove ? "Recusar e remover 1 carta" : "Recusar"}</button></div></section>`;
      },
      actions: {
        take(i) {
          done(() => takePack(run2, Number(i)));
        },
        refuse() {
          if (run2.deck.length > MIN_DECK) {
            removing = true;
            self.draw();
          } else done(() => refusePack(run2, null));
        },
        remove(i) {
          done(() => refusePack(run2, Number(i)));
        },
        back() {
          removing = false;
          self.draw();
        }
      }
    };
    return self;
  }
  function passiveScreen(app2) {
    const { run: run2 } = app2;
    return {
      draw() {
        app2.root.innerHTML = `<section class="screen"><h1>Escolha uma passiva</h1><p>Vale até o fim da run.</p>
        <div class="row">${run2.offer.map((id, i) => `<button type="button" class="perk" data-act="perk" data-arg="${i}"><span class="art">${portrait("p_" + id, PASSIVES[id].icon)}</span><b>${PASSIVES[id].name}</b><span>${PASSIVES[id].text}</span><small>${PASSIVES[id].cls === "geral" ? "Geral" : CLASSES[run2.cls].name}</small></button>`).join("")}</div></section>`;
      },
      actions: { perk(i) {
        takePassive(run2, Number(i));
        app2.save();
        app2.next();
      } }
    };
  }

  // src/ui/screens/result.js
  var time = (ms) => `${Math.floor(ms / 6e4)}:${String(Math.round(ms / 1e3) % 60).padStart(2, "0")}`;
  function resultScreen(app2) {
    const { run: run2 } = app2, won = run2.stage === "vitoria";
    return {
      draw() {
        app2.root.innerHTML = `<section class="screen"><h1>${won ? "Você completou o protótipo!" : "A run acabou"}</h1><p>${won ? "As 3 missões foram cumpridas." : "A guilda já está preparando seu próximo contrato."}</p>
        <table class="stats"><thead><tr><th>Rodada</th><th>Inimigo</th><th>Resultado</th><th>Turnos</th><th>Vida final</th><th>Tempo</th></tr></thead>
        <tbody>${run2.stats.map((s2, i) => `<tr><td>${i + 1}</td><td>${ENEMIES[s2.enemyId].icon} ${ENEMIES[s2.enemyId].name}</td><td>${s2.won ? "Vitória" : s2.reason === "deck" ? "Derrota por deck vazio" : "Derrota"}</td><td>${s2.turns}</td><td>${s2.hp}</td><td>${time(s2.ms)}</td></tr>`).join("")}</tbody></table>
        <div class="row"><button type="button" class="btn" data-act="show-deck">Ver deck final</button><button type="button" class="btn big" data-act="new-run">Nova run</button></div></section>`;
      },
      actions: { "new-run"() {
        app2.classes();
      } }
    };
  }

  // src/ui/screens/title.js
  function titleScreen(app2) {
    const saved = loadRun();
    return {
      draw() {
        app2.root.innerHTML = `<section class="screen title"><h1 class="logo">Guild <span>for</span> Hire</h1>
        <p>A guilda invocou os heróis errados. As missões continuam as mesmas.</p>
        <div class="stack">${saved ? `<button type="button" class="btn big" data-act="resume">Continuar (rodada ${saved.round})</button>` : ""}
        <button type="button" class="btn ${saved ? "" : "big"}" data-act="new-run">Nova run</button><button type="button" class="btn" data-act="show-rules">Como jogar</button></div>
        <p class="note">Protótipo: 3 rodadas.${saved ? " Começar uma nova run apaga a salva." : ""}</p></section>`;
      },
      actions: { resume() {
        app2.run = saved;
        app2.next();
      }, "new-run"() {
        app2.classes();
      } }
    };
  }

  // src/ui/main.js
  var STAGES = { missao: missionScreen, pacote: packScreen, passiva: passiveScreen, derrota: resultScreen, vitoria: resultScreen };
  var screen = null;
  var show = (make) => {
    screen?.destroy?.();
    closeModal();
    hideInspector();
    screen = make(app);
    screen.draw();
    scrollTo(0, 0);
  };
  var app = {
    root: document.getElementById("app"),
    run: null,
    save() {
      saveRun(app.run);
    },
    start(cls) {
      app.run = newRun(Math.floor(Math.random() * 2 ** 31), cls);
      app.save();
      app.next();
    },
    next() {
      show(STAGES[app.run.stage]);
    },
    battle() {
      show(battleScreen);
    },
    classes() {
      show(classScreen);
    },
    title() {
      show(titleScreen);
    }
  };
  var common = {
    "show-rules"() {
      openModal("Como jogar", rulesHTML());
    },
    "show-deck"() {
      openModal(`Seu deck (${app.run.deck.length})`, deckHTML(app.run.deck));
    },
    "close-modal"() {
      closeModal();
    },
    "quit-run"() {
      openModal("Abandonar a run?", '<div class="stack"><p>O progresso desta run será apagado.</p><button type="button" class="btn danger" data-act="quit-yes">Sim, abandonar</button><button type="button" class="btn" data-act="close-modal">Continuar jogando</button></div>');
    },
    "quit-yes"() {
      clearRun();
      app.title();
    }
  };
  var hideInspector = setupInspector(() => screen?.battle);
  listen(document.body, (name, arg, info) => {
    hideInspector();
    const fn = screen.actions[name] || common[name];
    fn?.(arg, info);
  });
  document.addEventListener("keydown", (e2) => {
    if (modalOpen()) {
      if (e2.key === "Escape") closeModal();
      return;
    }
    screen.key?.(e2);
  });
  document.addEventListener("contextmenu", (e2) => {
    if (screen.cancel) {
      e2.preventDefault();
      screen.cancel();
    }
  });
  document.addEventListener("pointermove", (e2) => screen.move?.(e2));
  show(titleScreen);
})();
