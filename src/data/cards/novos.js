// Cartas do segundo baralho inicial de cada classe e as recompensas que chegam com ele.
//   inicial: classe dona da carta. Depois do desbloqueio, também sai em pacotes, loja e sorteios, no tipo dado por TIPO (ver cartasDe, em engine/run/rewards.js). Nunca pelo Freela.
//   novo:    recompensa que só aparece depois do desbloqueio (ver archetypesOf e daClasse, em engine/run/rewards.js).
// Ganchos: onCapture(g, c) você capturou uma criatura; onFoeDeath(g, c) uma criatura do oponente morreu;
//   onKill(g) esta criatura matou outra ao atacar e sobreviveu; onAttack(g) atacou e sobreviveu.
//   trap (campo): captura a próxima criatura do oponente que entrar com até essa vida; side.capNext: desconto e bônus da próxima capturada que você jogar;
//   vsPoison (arma): ataque a mais contra criatura com Veneno. Alvos novos: 'captura2', 'captura4' e 'envenenada', em queries.js.
import { arma, campo, criatura, equipamento, magia } from './helpers.js';

const marca = (extra, cards) => Object.fromEntries(Object.entries(cards).map(([id, c]) => [id, { ...c, ...extra }]));
// Tipo das iniciais que combinam mais com um tipo antigo. As outras vão para o quinto tipo da classe.
const TIPO = { minhoca: 'descartaveis', avestruz: 'ligeiros', mamute: 'brutamontes', vapor: 'sombras', reacao: 'spam', moderador: 'malware' };
const QUINTO = { cacador: 'captura', shinobi: 'veneno', hacker: 'aovivo' };
const iniciais = (cls, cards) => Object.fromEntries(Object.entries(cards).map(([id, c]) => [id, { ...c, inicial: cls, arch: TIPO[id] ?? QUINTO[cls] }])), recompensas = cards => marca({ novo: true }, cards);
const TODAS = ['cacador', 'shinobi', 'hacker'];
const vivo = (g, uid) => g.theirs().some(c => c.uid === uid && c.hp > 0);

// ---------- Caçador: Pesk Pague ----------
export const novosCacador = {
  ...iniciais('cacador', {
    minhoca: criatura('Isca de Peixe', '🪱', 1, 1, 1, { text: 'Ao morrer: cause 1 de dano a uma criatura inimiga aleatória.', fine: 'Aceitou ser isca. Pediu adicional de periculosidade.', onDeath: g => { const t = g.randomFoeCreature(); if (t !== undefined) g.damage(t, 1); } }),
    perdigueiro: criatura('Companheiro Fiel', '🐕', 2, 2, 1, { text: 'Ao entrar: cause 2 de dano a uma criatura inimiga aleatória.', fine: 'Perdeu o faro na terça. Desde então, vai no chute.', onEnter: g => { const t = g.randomFoeCreature(); if (t !== undefined) g.damage(t, 2); } }),
    rede_borboleta: magia('Rede de Pesca', '🥅', 2, 'Capture uma criatura inimiga com até 2 de vida.', { target: ['captura2'], fine: 'Já pegou borboleta, goblin e um vizinho.', play: g => g.capture(g.targets[0]) }),
    pescador: criatura('Pescador Mentiroso', '🎣', 2, 1, 2, { text: 'Ao entrar: a próxima criatura que você jogar recebe +1/+1.', fine: 'Era desse tamanho! Não, desse. Agora está maior.', onEnter: g => g.buffNext(1, 1) }),
    estilingue: magia('Isca e Anzol', '🪝', 1, 'Cause 2 de dano a uma criatura inimiga. Se ela sobreviver, compre 1 carta.', { target: ['inimiga'], fine: 'Derrubou um gigante uma vez. Ele fala disso até hoje.', play: g => { g.damage(g.targets[0], 2); if (vivo(g, g.targets[0])) g.draw(1); } }),
    avestruz: criatura('Peixe-Espada', '🐟', 3, 2, 2, { kw: ['Ímpeto'], fine: 'Freio não tem. Volante, também não.' }),
    mamute: criatura('Barco de Pesca', '🛶', 5, 5, 3, { tribute: 1, kw: ['Atropelar'], target: ['captura2'], text: 'Ao entrar: capture uma criatura inimiga com até 2 de vida.', fine: 'Extinto em todo lugar, menos no 302.', onEnter: g => g.capture(g.targets[0]) }),
  }),
  ...recompensas({
    // Captura
    figurinhas: criatura('Viciado em Figurinhas', '📒', 2, 2, 2, { arch: 'captura', text: 'Uma vez por turno, quando você captura uma criatura, compre 1 carta.', fine: 'Tem 47 repetidas do mesmo goblin. Troca?', onCapture: g => { if (g.once()) g.draw(1); } }),
    caixote: campo('Fisgar', '🎣', 3, 'Capture a próxima criatura que o inimigo puser em campo com até 3 de vida. Depois, este campo some.', { arch: 'captura', trap: 3, fine: 'Funciona desde o primeiro desenho animado.' }),
    safari: criatura('Guia de Pesca', '🧢', 3, 3, 3, { arch: 'captura', onEnter: g => g.nextCaptured({ menos: 1 }), text: 'Ao entrar: sua próxima criatura capturada custa 1 a menos.', fine: 'À esquerda, um lobo. À direita, o que sobrou do outro guia.' }),
    domadora: criatura('Recrutador', '📋', 3, 2, 3, { arch: 'captura', text: 'Ao entrar: sua próxima criatura capturada entra com +1/+1.', fine: 'Tem nove dedos e muita confiança.', onEnter: g => g.nextCaptured({ bonus: 1 }) }),
    arrastao: magia('Arpão de Pesca', '🔱', 5, 'Capture uma criatura inimiga com até 4 de vida.', { arch: 'captura', target: ['captura4'], fine: 'Veio um troll, duas botas e um carrinho de mercado.', play: g => g.capture(g.targets[0]) }),
    toto: magia('História de Pescador', '🐋', 3, 'Invoque uma cópia da última criatura que você capturou nesta luta.', { arch: 'captura', needsSpace: true, needsCaught: true, fine: 'Atende por Totó. Come como um dragão, porque é um.', play: g => g.summon(g.side.caught) }),
    // Descartáveis
    // balao e reprise mudaram de nome; o id ficou, para não quebrar runs salvas
    balao: criatura('Baiacu', '🐡', 2, 1, 1, { arch: 'descartaveis', text: 'Ao morrer: cause 1 de dano a todas as criaturas inimigas.', fine: 'Cuida de quarenta mil funcionárias. Nenhuma gosta dele.', onDeath: g => g.damageMany(g.theirs().map(c => c.uid), 1) }),
    reprise: magia('Segundo Turno', '🕕', 2, 'Invoque cópias 1/1 das suas 2 últimas criaturas que morreram.', { arch: 'descartaveis', needsSpace: true, needsFallen: true, fine: 'Sobrou um olho e faltou uma perna. Ninguém vai notar.', play: g => g.copyFallen(2) }),
    // Brutamontes
    elefante: criatura('Ogro Enfurecido', '👹', 5, 7, 6, { arch: 'brutamontes', tribute: 1, text: 'Ao entrar: cause 2 de dano a todas as outras criaturas, inclusive as suas.', fine: 'Só entrou para dar uma olhadinha.', onEnter: g => g.damageMany([...g.mine(), ...g.theirs()].map(c => c.uid).filter(u => u !== g.self), 2) }),
    campeao: criatura('Bruce', '🐕', 4, 5, 5, { arch: 'brutamontes', tribute: 1, text: 'Uma vez por turno, ao atacar e matar uma criatura, pode atacar de novo.', fine: 'É tudo combinado. Menos a cadeirada.', onKill: g => { if (g.once()) g.extraAttack(g.self); } }),
    // Ligeiros
    skatista: criatura('Goblin Apressado', '🛹', 3, 2, 3, { arch: 'ligeiros', kw: ['Investida'], text: 'Depois de atacar, recebe +1 de ataque.', fine: 'Desceu a escadaria do castelo. O escudo reclamou.', onAttack: g => g.buff(g.self, 1, 0) }),
    atalho: magia('Atalho Duvidoso', '🗺️', 1, 'Uma criatura sua recebe Ímpeto neste turno. Compre 1 carta.', { arch: 'ligeiros', target: ['aliada'], fine: 'Recalculando a rota. Recalculando. Boa sorte.', play: g => { g.temp(g.targets[0], 0, 'Ímpeto'); g.draw(1); } }),
    // Equipados
    espada_espuma: equipamento('Espada de Espuma', '🍢', 2, '+2 de ataque. Ao morrer: esta carta volta para o seu baralho.', { arch: 'equipados', atk: 2, fine: 'Não corta, não fura, não acaba.', onDeath: g => g.equipToDeck() }),
    costureira: criatura('Costureira de Capas', '🧵', 3, 2, 3, { arch: 'equipados', text: 'Uma vez por turno, ao jogar um equipamento, compre 1 carta.', fine: 'Capa sem bolso é coisa de vilão.', onSpell: (g, d) => { if (d.type === 'equipamento' && g.once()) g.draw(1); } }),
  }),
};

// ---------- Shinobi: Clã do Veneno ----------
const tempero = (n, extra = {}) => ({ onStrike: g => { g.poison(g.targets[0], n); }, ...extra });
// Os ids intoxicacao, tres_episodios, primo, disco_praia e cao_busca são de nomes antigos; ficaram para não quebrar runs salvas.
export const novosShinobi = {
  ...iniciais('shinobi', {
    baiacu: criatura('Kunoichi Iniciante', '🥷', 1, 2, 2, { text: 'Ao entrar: Veneno 2 em uma criatura inimiga aleatória, ou no herói se não houver. Oferenda: sua arma recebe +1 de ataque.', fine: 'O curso de corte era de três anos. Ele fez três horas.', onEnter: g => g.poisonRandom(2), offer: { text: '+1 de ataque', use: g => g.improve({ atk: 1 }) } }),
    garcom: criatura('Espreitador', '👁️', 2, 2, 4, { text: 'Ao entrar: Veneno 1 em todos os inimigos. Oferenda: sua arma recebe +2 de ataque.', fine: 'O prato passou três vezes. Na quarta, ele andou sozinho.', onEnter: g => g.poisonAll(1), offer: { text: '+2 de ataque', use: g => g.improve({ atk: 2 }) } }),
    sushiman: criatura('Oportunista', '🗡️', 3, 3, 5, { weaponBonus: 1, text: 'Em campo: sua arma tem +1 de ataque. Quando uma criatura inimiga com Veneno morre, sua arma recebe +1 de ataque.', fine: 'Diz que o segredo é o arroz. O segredo é não perguntar.', onFoeDeath: (g, c) => { if (c.poison || c.poisoned) g.improve({ atk: 1 }); } }),
    faca_sashimi: arma('Faca Envenenada', '🔪', 2, 2, 3, tempero(2, { text: 'Ao atacar, aplique Veneno 2 no alvo.', fine: 'Lavada toda quinta. Hoje é quarta.' })),
    espeto: arma('Katana Amaldiçoada', '🗡️', 3, 3, 3, { kw: ['Atropelar'], vsPoison: 2, text: 'Causa 2 de dano a mais em criatura com Veneno.', fine: 'Aceita mais um? Não era pergunta.' }),
    wasabi: magia('Wasabi', '🟢', 2, 'Veneno 3 em um inimigo.', { target: ['inimigo'], fine: 'Parecia abacate. Todo mundo acha que é abacate.', play: g => g.poison(g.targets[0], 3) }),
    molho_vencido: magia('Frasco Vencido', '🫙', 1, 'Veneno 2 em um inimigo. Sua arma recebe +1 de durabilidade.', { target: ['inimigo'], fine: 'Melhor antes de 1603.', play: g => { g.poison(g.targets[0], 2); g.improve({ dur: 1 }); } }),
    vapor: magia('Fumaça de Guerra', '💨', 1, 'Ganhe 1 Fumaça. Veneno 1 em todos os inimigos. Sua arma recebe +1 de durabilidade.', { fine: 'Se der para enxergar o fogão, ainda não está pronto.', play: g => { g.smoke(1); g.poisonAll(1); g.improve({ dur: 1 }); } }),
  }),
  ...recompensas({
    // Veneno
    intoxicacao: magia('Toxina Avançada', '🐍', 2, 'Dobre o Veneno de uma criatura inimiga. Compre 1 carta.', { arch: 'veneno', target: ['envenenada'], fine: 'Três anos de treino para aprender a servir de novo.', play: g => { g.poison(g.targets[0], g.poisonOf(g.targets[0])); g.draw(1); } }),
    rodizio: magia('Rodízio Completo', '🍱', 3, 'Veneno 3 em todos os inimigos.', { arch: 'veneno', fine: 'Coma à vontade. A ambulância é à parte.', play: g => g.poisonAll(3) }),
    critica: criatura('Caçadora de Recompensas', '📜', 3, 2, 4, { arch: 'veneno', text: 'Uma vez por turno, quando uma criatura inimiga com Veneno morre, compre 1 carta.', fine: 'Meia estrela. A meia é pelo guardanapo.', onFoeDeath: (g, c) => { if ((c.poison || c.poisoned) && g.once()) g.draw(1); } }),
    vigilancia: criatura('Carrasco Silencioso', '🤫', 5, 3, 4, { arch: 'veneno', text: 'Ao entrar: cada criatura inimiga sofre agora o dano do próprio Veneno, que não diminui.', fine: 'Abriu a geladeira. Fechou. Abriu de novo. Chorou.', onEnter: g => g.burstPoison() }),
    esteira_sushi: campo('Névoa Tóxica', '🌫️', 2, 'Por 3 turnos: no início do seu turno, Veneno 2 em uma criatura inimiga aleatória, ou no herói se não houver.', { arch: 'veneno', turns: 3, fine: 'O salmão amarelo é da primeira volta. Do ano passado.', onStart: g => g.poisonRandom(2) }),
    espada_marinada: arma('Fukiya', '🎋', 4, 1, 3, { arch: 'veneno', text: 'Ao atacar, aplique Veneno 2 em todos os inimigos.', fine: 'Doze horas no molho. O dono também.', onStrike: g => g.poisonAll(2) }),
    // Golpe Único
    tres_episodios: magia('Treino na Cachoeira', '🌊', 2, 'No seu próximo turno, sua arma recebe +5 de ataque, mas não pode atacar o herói inimigo.', { arch: 'golpe', fine: 'A água estava a dois graus. O grito foi técnica, ele jura.', play: g => g.charge(5) }),
    rival: criatura('Rival de Infância', '😤', 3, 3, 4, { arch: 'golpe', text: 'Oferenda: neste turno, sua arma recebe +1 de ataque para cada criatura sua que morreu na luta, mas só ataca criaturas.', fine: 'Está treinando desde o jardim de infância. Você furou a fila.', offer: { text: '+1 de ataque por criatura sua morta na luta, só neste turno e só contra criaturas', use: g => { g.improve({ temp: g.side.fallenIds.length }); g.side.noFace = true; } } }),
    // Forja
    bigorna_estima: criatura('Bigorna de Estimação', '🐾', 3, 0, 7, { arch: 'forja', text: 'No início do seu turno, sua arma recebe +1 de ataque.', fine: 'Não late, não foge e pesa noventa quilos.', onTurnStart: g => g.improve({ atk: 1 }) }),
    garantia: magia('Garantia Estendida', '🧾', 1, 'Sua arma recebe +1 de durabilidade. Quando ela quebrar, volta para a sua mão.', { arch: 'forja', fine: 'Cobre tudo, exceto uso, queda, sangue e segunda-feira.', play: g => { g.improve({ dur: 1 }); g.warranty(); } }),
    // Sombras
    primo: criatura('Mestre da Furtividade', '🥷', 3, 4, 2, { arch: 'sombras', text: 'Ao entrar: se você tiver Fumaça, pode atacar neste turno.', fine: 'Está nesta sala desde ontem. Pode dar oi.', onEnter: g => { if (g.side.smoke) g.temp(g.self, 0, 'Investida'); } }),
    alibi: magia('Álibi Perfeito', '🙈', 1, 'Ganhe 1 Fumaça. Compre 1 carta.', { arch: 'sombras', fine: 'Estava em casa. As doze testemunhas são clones.', play: g => { g.smoke(1); g.draw(1); } }),
    // Arremesso
    disco_praia: magia('Chuva de Kunai', '🌧️', 2, 'Arremesso em uma criatura. Cause 1 de dano às outras criaturas inimigas.', { arch: 'arremesso', target: ['criatura'], fine: 'Previsão do tempo: pontuda, com risco de cortes à tarde.', play: g => { const outras = g.theirs().map(c => c.uid).filter(u => u !== g.targets[0]); g.throwAt(g.targets[0]); g.damageMany(outras, 1); } }),
    cao_busca: criatura('Cachorro Ninja', '🐶', 2, 2, 2, { arch: 'arremesso', text: 'Uma vez por turno, quando você faz um Arremesso, sua arma recebe +1 de durabilidade.', fine: 'Traz a faca de volta. Com baba e com orgulho.', onThrow: g => { if (g.once()) g.improve({ dur: 1 }); } }),
  }),
};

// ---------- Hacker: No Ar ----------
// "Lançar uma magia aleatória" (g.castClass) usa só magias comuns, sem as especiais e sem as marcadas com sorteia.
// Os ids antigos ficaram, para não quebrar runs salvas: camera_capacete é o Fantasma, reacao é o React, patrocinador é a Betty, antivirus é o El Code.
export const novosHacker = {
  // só entra pelo Boa Noite, Chat: sem arch nem inicial, não sai em pacote, loja ou sorteio de magia
  encerrar: magia('Encerrar a Live', '⏹️', 2, 'Gere na sua mão 2 magias aleatórias do Hacker.', { novo: true, fine: 'Disse tchau às nove. Desligou às onze e quarenta.', play: g => { g.giveSpell(['hacker']); g.giveSpell(['hacker']); } }),
  ...iniciais('hacker', {
    enquete: magia('O Chat Decide', '📊', 2, 'Lance uma magia aleatória do Hacker de custo 2 ou menos.', { sorteia: true, fine: 'Venceu a opção C. Não existia opção C.', play: g => g.castClass(['hacker'], 2) }),
    boa_noite: magia('Boa Noite, Chat', '👋', 1, 'Gere na sua mão uma magia aleatória do Hacker. Embaralhe um Encerrar a Live no seu baralho.', { fine: 'São dez da manhã. Ninguém corrigiu.', play: g => { g.giveSpell(['hacker']); g.shuffleIn('encerrar', 1); } }),
    fa_um: criatura('Fã Número Um', '🤩', 1, 1, 2, { text: 'Ao entrar: gere na sua mão uma magia aleatória do Hacker.', fine: 'Existe um Fã Número Dois. Eles não se falam.', onEnter: g => g.giveSpell(['hacker']) }),
    camera_capacete: criatura('Fantasma', '👻', 2, 2, 4, { text: 'Ao entrar: gere na sua mão uma magia aleatória de outra classe.', fine: 'Assiste todo dia, do começo ao fim. Nunca mandou um oi.', onEnter: g => g.giveSpell(['cacador', 'shinobi']) }),
    reacao: magia('React', '😱', 1, 'Cause 1 de dano a um inimigo aleatório, duas vezes.', { fine: 'Pausou o vídeo para concordar com o vídeo.', play: g => { for (let i = 0; i < 2; i++) { g.damage(g.randomFoe(), 1); g.settle(); } } }),
    moderador: criatura('Moderador Implacável', '🔨', 3, 3, 2, { target: ['inimiga'], text: 'Ao entrar: Cale uma criatura inimiga.', fine: 'Baniu o vilão, o chat e, sem querer, a própria mãe.', onEnter: g => { if (g.targets[0] !== undefined) g.mute(g.targets[0]); } }),
  }),
  ...recompensas({
    // Ao Vivo
    antivirus: criatura('El Code', '🐱', 3, 3, 3, { arch: 'aovivo', text: 'Ao entrar: gere na sua mão uma magia aleatória do Hacker, que custa 3 a menos.', fine: 'Dono de tudo que é grande. Inclusive da caixa de areia.', onEnter: g => g.giveSpell(['hacker'], 3) }),
    doacao: magia('Doação Anônima', '💸', 2, 'Gere na sua mão 2 magias aleatórias de qualquer classe, que custam 1 a menos.', { arch: 'aovivo', fine: 'Mandou cinco moedas e a mensagem: "joga direito".', play: g => { g.giveSpell(TODAS, 1); g.giveSpell(TODAS, 1); } }),
    clipe: magia('Clipa Isso', '📈', 1, 'Gere na sua mão uma magia aleatória do Hacker, que custa 3 a menos.', { arch: 'aovivo', fine: 'Dois segundos dele tropeçando. Nove milhões de vezes.', play: g => g.giveSpell(['hacker'], 3) }),
    doze_horas: campo('Live de 24H', '🔴', 3, 'Por 3 turnos: no início do seu turno, lance uma magia aleatória do Hacker.', { arch: 'aovivo', turns: 3, fine: 'Na hora dezoito, ele pediu desculpas ao abajur.', onStart: g => g.castClass(['hacker']) }),
    patrocinador: criatura('Betty', '👵', 4, 3, 5, { arch: 'aovivo', text: 'Uma vez por turno, ao lançar uma magia de custo 2 ou menos, gere na sua mão uma magia aleatória do Hacker.', fine: 'Entrou procurando uma receita de bolo. Virou inscrita.', onSpell: (g, d) => { if (d.cost <= 2 && g.once()) g.giveSpell(['hacker']); } }),
    raid: magia('R.A.I.D', '📣', 5, 'Invoque 3 criaturas aleatórias do Hacker de custo 2 ou menos.', { arch: 'aovivo', needsSpace: true, fine: 'Vieram de outra live. Um deles é uma torradeira.', play: g => { for (let i = 0; i < 3; i++) g.summonClass('hacker', 2); } }),
    avatar_dragao: criatura('Avatar de Dragão', '🐲', 7, 5, 6, { arch: 'aovivo', text: 'Ao entrar: lance 3 magias aleatórias de qualquer classe.', fine: 'O chifre é virtual. A torneira pingando é real.', onEnter: g => { for (let i = 0; i < 3; i++) g.castClass(TODAS); } }),
    // Spam
    cookies: magia('Cookies', '🍪', 1, 'Cause 1 de dano a um inimigo para cada magia que você jogou neste turno, contando esta.', { arch: 'spam', target: ['inimigo'], fine: 'Não são de comer. Ele descobriu tarde.', play: g => g.damage(g.targets[0], g.side.spellsPlayed) }),
    telemarketing: criatura('Robô Telemarketing', '☎️', 3, 2, 4, { arch: 'spam', text: 'Ao jogar sua terceira magia no turno, cause 3 de dano ao herói inimigo.', fine: 'Liga na hora do almoço. De qualquer almoço.', onSpell: g => { if (g.side.spellsPlayed === 3) g.damage(g.foeHero, 3); } }),
    // Bots
    geladeira: criatura('Geladeira Smart', '🧊', 3, 2, 5, { arch: 'bots', text: 'No fim do seu turno, se você jogou uma magia, restaure 2 de vida.', fine: 'Sabe que foi você. Sabe a hora. Tem foto.', onTurnEnd: g => { if (g.side.spellsPlayed) g.heal(2); } }),
    torradeira: criatura('Torradeira de Combate', '🍞', 2, 3, 3, { arch: 'bots', text: 'Ao jogar sua segunda magia no turno, pode atacar mais uma vez.', fine: 'Dois disparos por vez. Dourados por fora.', onSpell: g => { if (g.side.spellsPlayed === 2) g.extraAttack(g.self); } }),
    // Malware
    termos: equipamento('Termos de Uso', '📃', 1, 'Maldição: quando a criatura ataca, o herói dela sofre 2 de dano.', { arch: 'malware', target: ['inimiga'], fine: 'Página 94: "e o seu primogênito". Aceitou.', onWearerAttack: g => g.damage(g.foeHero, 2) }),
    acesso_remoto: magia('Acesso Remoto', '🖱️', 3, 'Escolha uma criatura inimiga. Ela causa o próprio ataque como dano a outro inimigo aleatório.', { arch: 'malware', target: ['inimiga'], fine: 'Só um minutinho, senhor. Pode soltar o mouse.', play: g => { const c = g.theirs().find(x => x.uid === g.targets[0]); if (c && c.hp > 0) g.damage(g.oneOf([g.foeHero, ...g.theirs().filter(x => x !== c && x.hp > 0).map(x => x.uid)]), g.atk(c)); } }),
    // Nuvem
    restaurar: magia('Restaurar Sistema', '♻️', 2, 'Embaralhe no seu baralho as 4 últimas magias comuns do seu descarte. Compre 1 carta.', { arch: 'nuvem', fine: 'Voltou para terça passada. A terça também foi ruim.', play: g => { g.recycleSpells(4); g.draw(1); } }),
    ovelha: criatura('Ovelha Elétrica', '🐑', 2, 2, 2, { arch: 'nuvem', text: 'Ao entrar: embaralhe 2 Pings no seu baralho. Ao morrer: gere um Script Pronto na sua mão.', fine: 'Os robôs contam essa para dormir.', onEnter: g => g.shuffleIn('ping', 2), onDeath: g => g.give('script') }),
  }),
};
