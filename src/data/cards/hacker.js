import { campo, criatura, equipamento, magia } from './helpers.js';

export const hacker = {
  // Fichas
  popup_ficha: criatura('Pop-up', '🪟', 0, 1, 1, { token: true, fine: 'O X verdadeiro é o outro.' }),
  folha_ficha: criatura('Folha Amassada', '📄', 0, 1, 1, { token: true, fine: 'Página 1 de 900.' }),

  // Deck inicial
  ping: magia('Ping', '📡', 1, 'Cause 3 de dano a um inimigo.', { fine: 'Tem alguém aí? Agora tem menos.', target: ['inimigo'], play: g => g.damage(g.targets[0], 3) }),
  script: magia('Script Pronto', '📜', 0, 'Cause 1 de dano a uma criatura.', { fine: 'Copiado de um fórum. Ninguém sabe por que funciona.', target: ['criatura'], play: g => g.damage(g.targets[0], 1 + g.mine().reduce((n, c) => n + (g.def(c).scriptPower || 0), 0)) }),
  ram: magia('Baixar Mais RAM', '💾', 2, 'Compre 1 carta. Coloque um Script Pronto na sua mão e embaralhe 2 no seu baralho.', { fine: 'Grátis, seguro e sem pegadinha. Confia.', play: g => { g.draw(1); g.give('script'); g.shuffleIn('script', 2); } }),
  sobrecarga: magia('Sobrecarga', '🔌', 3, 'Cause 6 de dano a um inimigo.', { fine: 'Sete réguas em uma tomada só.', target: ['inimigo'], play: g => g.damage(g.targets[0], 6) }),
  firewall: campo('Firewall', '🧱', 1, 'Por 3 turnos: a primeira criatura inimiga que atacar em cada turno sofre 2 de dano. Se atacar você, causa 2 a menos.', { arch: 'malware', fine: 'É literalmente uma parede pegando fogo.', turns: 3, guard: 2, burn: 2 }),
  aspirador: criatura('Robô Aspirador', '🤖', 1, 2, 2, { fine: 'Já mapeou a casa. Está planejando algo.' }),
  drone: criatura('Drone de Café', '🚁', 2, 2, 3, { fine: 'Entrega quente. Às vezes na cabeça.', text: 'Ao jogar uma magia, recebe +1 de ataque neste turno.', onSpell: g => g.temp(g.self, 1) }),
  suporte: criatura('Suporte Técnico', '🎧', 3, 3, 4, { fine: 'Já tentou desligar o dragão e ligar de novo?', text: 'Ao entrar: sua próxima magia neste turno custa 2 a menos.', onEnter: g => { g.side.spellDiscount += 2; } }),

  // Spam: muitas magias baratas em sequência
  corrente: magia('Corrente da Vovó', '👵', 1, 'Cause 2 de dano a uma criatura. Compre 1 carta.', { arch: 'spam', fine: 'Repasse a 10 aventureiros ou sua mana cai.', target: ['criatura'], play: g => { g.damage(g.targets[0], 2); g.draw(1); } }),
  popup: magia('Anúncio Pop-up', '🪟', 0, 'Invoque um Pop-up 1/1.', { arch: 'spam', fine: 'Você é o milionésimo visitante do castelo!', needsSpace: true, play: g => g.summon('popup_ficha') }),
  responder: magia('Responder a Todos', '📧', 3, 'Cause 2 de dano a todas as criaturas inimigas.', { arch: 'spam', fine: 'Era só para o chefe. Foi para o reino.', play: g => g.damageMany(g.theirs().map(c => c.uid), 2) }),
  newsletter: campo('Newsletter Eterna', '📰', 1, 'Por 3 turnos: ao jogar uma magia, cause 1 de dano a um inimigo aleatório.', { arch: 'spam', fine: 'O botão de cancelar leva a outra newsletter.', turns: 3, onSpell: g => g.damage(g.randomFoe(), 1) }),
  marketing: criatura('Goblin do Marketing', '📣', 2, 2, 3, { arch: 'spam', fine: 'Conhece você melhor que sua mãe.', text: 'Ao entrar: coloque um Script Pronto na sua mão.', onEnter: g => g.give('script') }),

  // Bots: lacaios que reagem a cada magia
  chatbot: criatura('Chatbot Sarcástico', '💬', 2, 1, 3, { arch: 'bots', fine: 'Não entendi. Você quis dizer "derrota"?', text: 'Ao jogar uma magia, recebe +1/+1.', onSpell: g => g.buff(g.self, 1, 1) }),
  entregador: criatura('Drone Desgovernado', '🛸', 3, 2, 4, { arch: 'bots', fine: 'Sua encomenda chegou. Pela janela.', text: 'Ao jogar uma magia, cause 1 de dano a um inimigo aleatório.', onSpell: g => g.damage(g.randomFoe(), 1) }),
  impressora: criatura('Impressora Possuída', '🖨️', 3, 2, 4, { arch: 'bots', fine: 'O exorcista também não achou o driver.', text: 'Ao jogar sua primeira magia no turno, invoque uma Folha Amassada 1/1.', onSpell: g => { if (g.side.spellsPlayed === 1) g.summon('folha_ficha'); } }),
  servidor: criatura('Servidor do Porão', '🗄️', 4, 3, 5, { arch: 'bots', fine: 'Aquece a guilda inteira no inverno.', text: 'Sua primeira magia em cada turno custa 1 a menos.', spellSaving: side => (side.spellsPlayed === 0 ? 1 : 0) }),
  atualizacao: equipamento('Atualização Forçada', '⬆️', 1, '+1/+2.', { arch: 'bots', fine: 'Reiniciando no pior momento possível.', atk: 1, hp: 2 }),

  // Malware: maldições e campos que desgastam
  pendrive: equipamento('Pendrive Achado no Chão', '🦠', 1, 'Maldição: no início do seu turno, a criatura sofre 2 de dano.', { arch: 'malware', fine: 'Estava escrito "fotos do rei". Quem resistiria?', target: ['inimiga'], onTick: g => g.damage(g.self, 2) }),
  sequestro: equipamento('Sequestro de Dados', '🔒', 2, 'Maldição: o ataque da criatura passa a ser 0.', { arch: 'malware', fine: 'Sua espada foi criptografada. Pague em queijo.', target: ['inimiga'], setAtk: 0 }),
  telaazul: magia('Tela Azul', '🟦', 4, 'Destrua uma criatura inimiga.', { arch: 'malware', fine: 'Um erro ocorreu. O erro é você.', target: ['inimiga'], play: g => g.destroy(g.targets[0]) }),
  mineracao: campo('Mineração Escondida', '⛏️', 3, 'Por 3 turnos: no início do seu turno, cause 1 de dano a todos os inimigos.', { arch: 'malware', fine: 'Por isso o castelo anda tão lento.', turns: 3, onStart: g => { g.damageMany(g.theirs().map(c => c.uid), 1); g.damage(g.foeHero, 1); } }),
  golpista: criatura('Príncipe Golpista', '🤴', 3, 3, 4, { arch: 'malware', fine: 'Herdou uma fortuna. Só falta a sua taxa.', text: 'Ao entrar: cause 2 de dano ao herói inimigo e recupere 2 de vida.', onEnter: g => { g.damage(g.foeHero, 2); g.heal(2); } }),

  // Compra de cartas
  abas: magia('Abas Demais', '🗂️', 2, 'Compre 2 cartas.', { arch: 'spam', fine: 'Uma delas está tocando música. Ninguém acha qual.', play: g => g.draw(2) }),
  assistente: criatura('Assistente de Voz', '🔊', 3, 2, 4, { arch: 'bots', fine: 'Pediu silêncio? Tocando "Silêncio", ao vivo.', text: 'Ao jogar sua segunda magia no turno, compre 1 carta.', onSpell: g => { if (g.side.spellsPlayed === 2) g.draw(1); } }),
  wifi: magia('Wi-Fi Aberto', '📶', 0, 'Os dois jogadores compram 2 cartas.', { arch: 'malware', fine: 'A senha era "dragao123". Agora nem isso.', play: g => { g.draw(2); g.foeDraw(2); } }),
  pirata: magia('Cópia Pirata', '🏴‍☠️', 1, 'Coloque na sua mão uma cópia de uma carta aleatória da mão do inimigo.', { arch: 'malware', fine: 'Você não roubaria um feitiço. Baixar, talvez.', needsFoeHand: true, play: g => g.stealCopy() }),
  // Nuvem: enche o próprio baralho de Scripts e ganha com isso
  torrent: magia('Torrent Suspeito', '🧲', 1, 'Embaralhe 3 Scripts Prontos no seu baralho. Compre 1 carta.', { arch: 'nuvem', fine: 'Baixou o filme. Veio uma aula de tricô.', play: g => { g.shuffleIn('script', 3); g.draw(1); } }),
  sincronizar: magia('Sincronizando 99%', '🔄', 1, 'Coloque na sua mão até 2 Scripts Prontos do seu baralho.', { arch: 'nuvem', needsDeck: 'script', fine: 'Falta 1% desde o reinado passado.', play: g => g.fetch('script', 2) }),
  sonambula: criatura('Programadora Sonâmbula', '😴', 3, 2, 4, { arch: 'nuvem', scriptPower: 1, text: 'Seus Scripts Prontos causam +1 de dano.', fine: 'O código dela só funciona enquanto ela dorme.' }),
  nuvenzinha: criatura('Nuvenzinha Carregada', '⛈️', 3, 2, 4, { arch: 'nuvem', text: 'Uma vez por turno, ao jogar um Script Pronto, compre 1 carta.', fine: 'Guarda suas fotos, seus segredos e um raio.', onSpell: (g, d) => { if (d === hacker.script && g.once()) g.draw(1); } }),
  zip: magia('Zip Bomba', '🗜️', 3, 'Cause 1 de dano a um inimigo aleatório para cada Script Pronto que você jogou nesta luta, até 8.', { arch: 'nuvem', needsScripts: true, fine: 'Não descompacte dentro de casa.', play: g => { for (let i = Math.min(8, g.side.scripts); i > 0; i--) g.damage(g.randomFoe(), 1); } }),
  dragao_dados: criatura('Dragão de Dados', '🐲', 5, 4, 4, { arch: 'nuvem', text: 'Ao entrar: recebe +1/+1 para cada 2 Scripts Prontos que você jogou nesta luta, até +4/+4.', fine: 'Dorme em cima de um tesouro de 40 terabytes.', onEnter: g => { const n = Math.min(4, Math.floor(g.side.scripts / 2)); if (n) g.buff(g.self, n, n); } }),
};
