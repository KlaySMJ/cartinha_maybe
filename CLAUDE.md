# Guild for Hire: contexto e progresso

@AGENTS.md

Siga as instruções de `AGENTS.md` antes de qualquer tarefa. Este arquivo guarda o estado do projeto. Atualizado em 30/12/2026.

## O projeto

Jogo de cartas roguelite para navegador, em JavaScript puro com esbuild. K fala português do Brasil: responda em português e de forma direta.

- **Jogar:** abrir `index.html` com dois cliques. `dist` vai para o repositório porque é o jogo montado.
- **Depois de editar `src`:** `npm install` (só na primeira vez), `npm run montar` e `npm test`.
- **Regras:** `docs/regras.md`. O motor (`src/engine`, `src/data`) não depende da tela. Regra do jogo só muda com aprovação de K.

## Feito até agora

- **Visual novo** no lugar do antigo, ligado ao motor original: `src/ui/main.js`, `cenas.js`, `textos.js` e `src/styles/jogo.css`.
- **Artes novas:** Caçador, Goblin Estagiário, Rei dos Ratos e porão. O resto usa os desenhos antigos (`src/ui/art`) como provisórios, de propósito.
- **Sons:** 17, feitos no ElevenLabs (fluxo "Guild for Hire: efeitos sonoros"), em `src/ui/sons`. O nome do arquivo é o nome do som. Volumes em `src/ui/som.js`.
- **Últimas correções:** golpe do inimigo de frente para a tela, botão de sair, letras centralizadas, habilidade do chefe com ícone, destaque da mão refeito, teclas 1 a 7, suor e tremor com pouca vida, herói e chefe animados, esteira das rodadas na tela de missão.
- **Frases:** 51 reescritas em `textos.js`. As que ficam em `fine`, em `src/data/cards`, são anteriores e não devem mudar sem pedido.

## Decisões de K

- **Tema:** fantasia medieval, dias de hoje e cultura pop. Trabalho é só um dos temas. Exemplo dele: um urso chamado Silverpaw, referência ao Johnny Silverhand.
- **Contorno de quem pode agir:** azul claro, nunca amarelo.
- **Mira:** linha tracejada rosa do jogo antigo.
- **Luta:** chefe grande no meio e carta em foco grande na esquerda. Sem "Últimas ações", sem botão de recomeçar e sem a dica "ou ataque com o goblin".
- **Mesa inimiga vazia:** clicar na criatura já ataca o chefe.
- **Tela de missão:** só o resumo da habilidade. Sem a vida do jogador e sem "O que esperar".
- **Frases de piada:** ocultas em todo o jogo desde 29/12, inclusive no Compêndio. A chave é `PIADAS`, em `textos.js`. A carta sem efeito fica com a caixa vazia.
- **Não aprovado:** `docs/redesign/04_PROPOSTAS_NAO_APROVADAS.md` e os inimigos de `docs/redesign/06_DIRECAO_E_IDEIAS.md`.

## Rodadas 4 a 7 (feito em outra máquina, juntado em 25/12)

O commit "Ajustes" foi feito sem os commits de 24/12 e os dois foram juntados num merge. A run vai até a rodada 10 (`LAST_ROUND = 10`), com loja, cartas especiais, passivas de boss, Compêndio, modo de teste (tecla D) e música. O registro dessas decisões está em `docs/plano.md`.

Escolhas feitas ao juntar:
- **Habilidade do chefe:** ficou o ícone das passivas no canto de cima, à direita, que mostra duas passivas e contadores. O botão `#hab` do remoto saiu; quando a habilidade acontece, o ícone da passiva pisca.
- **Herói:** ficou o de corpo inteiro que avança para atacar. O suor e o tremor com pouca vida foram trazidos para ele.
- **Botão de sair:** ícone de porta, também na missão, nos pacotes e na passiva. Na luta, pede confirmação. Esc abre o botão.
- **Esteira:** uma ficha por rodada, de acordo com `LAST_ROUND`.
- **Sons:** ficaram os arquivos cortados e comprimidos de 24/12.

## Correções de 25/12, depois da junção

- **Passivas de volta na luta:** a junção tinha apagado a linha do `main.js` que põe os ícones na tela. Os do chefe agora ficam abaixo dos botões de sair e som.
- **Menos texto, a pedido de K:** saiu a frase do menu, o botão agora diz só "Continuar" e saiu a frase da tela de pagamento.
- **Memória do projeto:** `docs/memoria.md`.
- **Ataque com arma, a pedido de K:** a arma não aparece mais girando na mão do herói; só ele avança.
- **Hacker reduzido, a pedido de K:** Drone de Café 2/3 (era 3/3; passou por 1/4; agora 2/4, veja 26/12) e Robô Aspirador 2/2 (era 2/3). Simulador, 1.000 runs por classe até a rodada 7: Hacker 43% (54% antes), Caçador 33%, Shinobi 33%. Ponto fraco do Hacker: Troll da Ponte (60%) e Cogumelo Tóxico (80%), em parte por acabar o baralho.
- **Neutras:** agora são 10, limite pedido por K. As 7 novas têm desenho próprio (Irmão Gêmeo do Mal, Estátua Viva, Bardo de Uma Música Só, Herói Atropelado, Taverneira de Vassoura, Capa Esvoaçante, Fogueira de Descanso) e esperam ajustes dele. O `aprendido.json` do simulador ainda não as conhece: rode `npm run treinar` antes de medir. K recusou Galinha Vingativa, Chinelo Teleguiado e Dragão Vegetariano, e pediu menos cartas sem efeito.
- **Aventureiro Aposentado:** 3/4 e agora compra 1 carta na primeira vez que sofre dano (gancho `onHurt`). Nenhuma neutra ficou sem efeito.
- **Neutra nos pacotes:** a chance subiu de 30% para 45% por pacote, a pedido de K.

## Cenários das lutas (25/12)

O chão de tábuas com faixas parecia uma esteira parada. K escolheu trocar por um lugar parado para cada inimigo, sem animação. Os 18 cenários novos são SVG, em `src/ui/cenas.js`; o porão do Rei dos Ratos continua com a arte dele. O fundo da guilda (menu e telas entre as lutas) virou um assoalho comum. Na luta, nada de faixas horizontais no chão, para não voltar a parecer esteira. K ainda não avaliou os desenhos.

## Segundo baralho de cada classe (26/12)

- **Pedido de K:** um baralho inicial novo por classe, liberado ao vencer o Silverpawn com ela, com cartas próprias que não aparecem nos pacotes. Junto, 2 recompensas novas por tipo e um quinto tipo. Ele pediu para fazer tudo seguindo a nossa lógica e vai **ajustar depois**: nomes, números, frases e desenhos são escolhas nossas, a confirmar.
- **Baralhos:** Temporada de Caça (Caçador, tipo Captura), Rodízio Suspeito (Shinobi, tipo Veneno) e No Ar (Hacker, tipo Ao Vivo). São 64 cartas. Tabelas e regras na seção 2.4 de `docs/regras.md`.
- **Tela, a pedido de K:** a escolha do baralho vem depois da classe (`TELA.baralhos`). As duas opções aparecem e clicar em uma lista as cartas. O trancado pode ser visto, mas não escolhido.
- **Código:** cartas em `src/data/cards/novos.js`, desenhos em `characters/novos.js`, testes em `tests/novos.test.js`. `CLASSES[cls].novo` guarda o baralho e o tipo. Nas cartas, `inicial` sai em pacote e loja só com `run.novas`, no tipo de `TIPO` (K mudou em 29/12; os tipos são escolha nossa), e `novo` só sai com `run.novas`. O desbloqueio fica no navegador (`liberado` e `libera`, em `storage.js`; inimigo em `UNLOCK_ENEMY`).
- **Efeitos novos:** `g.capture`, `trap` (Caixote), `card.cap` e `c.cap` (carta capturada, custa 1 a mais), `g.poison` e `c.poison`, `g.mute` agora também em carta do jogador, `g.charge`, `g.warranty`, `side.fallenIds`. Alvos novos: `captura2`, `captura4` e `envenenada`.
- **Para testar** (`index.html#teste`): menu, **Testar cartas novas (C)**: escolhe até 6 cartas, que já começam na mão com 7 de mana (`run.debug.mao`). Na tela de baralho, o trancado tem o botão Liberar (teste). Em Testar luta (D) também dá para trocar o baralho e liberar ou trancar todos.
- **Artefato:** o jogo também está publicado para K em claude.ai, artefato "Guild for Hire" (só ele vê). Para atualizar, publicar `index.html` e o `dist` por cima. Atualizado em 30/12, à noite, com tudo o que estava na main (basta trocar `index.html`, `dist/jogo.js` e `dist/jogo-estilo.css` se artes, vozes e músicas não mudaram). A cópia do `index.html` que vai para lá tem uma `<meta name="claude:search">` e não leva os `?v=`: sem eles, a checagem de versão fica desligada, e o claude.ai já recarrega sozinho.
- **Medição (runs até a rodada 9, antes de juntar o boss provisório da 10; 120 a 150 runs, simulador treinado de novo; margem de uns 8 pontos):** Caçador novo 56% e original 35% (**o novo está forte demais**), Shinobi 28% e 27%, Hacker 20% e 18% a 23%. As runs do original estão abaixo dos 43% a 50% anotados mais abaixo, que são de antes: mesmo com o treino antigo, o Hacker original deu 31%. O treino é anterior aos últimos ajustes dos baralhos do Caçador e do Hacker.
- **Falta:** vozes próprias (hoje são emprestadas) e as cartas novas no brief de imagens.

- **Ajustes do Caçador novo, a pedido de K (26/12), sem medir no simulador:** Caixote com Graveto custa 3 (era 2), Rede de Arrastão 5 (era 4), Mamute 5/3 (era 4/4), Elefante 7/6 (era 6/7) e a Espada de Espuma volta para o baralho, e não para a mão. K achou que Balão Surpresa e Reprise de Novela não combinavam com a classe: viraram Apicultor Azarado e Empalhado às Pressas (nomes, frases e desenhos nossos, a confirmar). Os ids `balao` e `reprise` ficaram, por causa das runs salvas.
- **Ajustes do Shinobi novo, a pedido de K (26/12), sem medir no simulador:** o Veneno agora age no fim do turno do herói que envenenou (era no início do turno do dono da criatura). Espeto 3/3 (era 4/2), Wasabi com esse nome e custo 2 (era 1), Fiscal custa 5 (era 4), Espada Marinada 1/3 com Veneno 2 (era 4/3 com 1) e Bigorna 0/7 (era 0/5). Nomes de K: Mestre da Furtividade (era Primo que Sumiu), Chuva de Kunai (era Disco de Praia) e Cachorro Ninja (era Cachorro que Busca). Nomes nossos, a confirmar: Jutsu da Dose Dupla (era Intoxicação Alimentar) e Treino na Cachoeira (era Carregar por Três Episódios), que no turno do bônus não deixa a arma atacar o herói inimigo (`side.noFace`). Os cinco têm desenho novo e os ids antigos.
- **Hacker novo refeito, a pedido de K (26/12), sem medir no simulador:** a Audiência saiu; a live agora é magia aleatória, como a da Feiticeira. Sorteio em `magiasDe`, `g.giveSpell`, `g.castClass` e `g.summonClass` (`effects.js`); `card.menos` é o desconto preso à carta; `sorteia` tira a carta do sorteio. K definiu nomes e efeitos: Fantasma (era Câmera), React, Clipa Isso, Live de 24H, Betty (era Patrocinador), R.A.I.D e El Code (era Antivírus Falso; homenagem a um streamer, com desenho de gato próprio, sem rosto, logotipo nem nome real), que passou de Malware para Ao Vivo. A Ovelha Elétrica embaralha 2 Pings. Escolhas nossas, a confirmar: Clipa Isso custa 1, Fantasma 2/4, Betty reage também às magias lançadas pelo chat, e as magias que só servem para arma não vêm para o Hacker. No lugar do El Code, o Malware ganhou o Acesso Remoto, aprovado por K. Ids antigos mantidos.
- **Slime de Esgoto, a pedido de K (26/12):** a Divisão Celular conta só as mortes das criaturas dele (contava as dos dois lados).

## Loja (25/12)

- **Regra de K:** 7 opções no total, só 3 aparecem por visita, sorteadas, e cada uma só pode ser usada uma vez. Preços e efeitos em `docs/regras.md`, seção 1.11.
- **Código:** `src/engine/run/shop.js` (regras), `TELA.loja` e `usaLoja` em `main.js`, desenhos em `src/ui/art/characters/loja.js`. Quem atende é uma funcionária com o uniforme da guilda; K não quis o mímico.
- **Escolha nossa, para K avaliar:** sempre vem pelo menos uma opção de 1 moeda.
- **Desde 27/12 as moedas ficam na bolsa e três preços subiram** (seção "Sistemas da guilda").
- **Quando aparece, regra de K (26/12):** depois da rodada 3 com 2 moedas, da 5 com 3 e da **9 com 4**. Tudo em `SHOP_COINS`, em `src/data/config.js`.
- **Loja da rodada 9, a pedido de K (26/12):** já aparece na run. Vencer a 9 dá pacote, carta especial (`SPECIAL_ROUNDS` agora inclui a 9) e loja e segue para a rodada 10. A última rodada só paga recompensas se tiver loja em `SHOP_COINS`; por isso a 10 encerra direto.
- **Medição da loja da rodada 3 (400 runs por classe, antes e depois):** Caçador 33% e 29%, Shinobi 38% e 37%, Hacker 32% e 32%. Dentro da margem de erro. O jogador simulado nunca usa Trocar passiva.
- **Escolhas nossas, para K avaliar:** opção mais cara que a bolsa da visita não aparece, e antes do primeiro boss a troca de passiva só oferece as normais.
- **Trocar passiva, a pedido de K (29/12):** o nome da passiva devolvida mostra o texto dela ao passar o mouse, tocar ou clicar (`.dev` e `data-ps`). As opções da troca (`.esc`) seguem o padrão das janelas, com fundo roxo e título amarelo. A dica (`#tip`) continua clara no jogo todo, decisão dele.
- **Para testar:** menu, Testar loja (L), "Depois da rodada 3", "5" ou "9".
- **Dados da run:** `run.bonusHp` guarda a vida da Marmita e vai para `createBattle`.

## Leitura das cartas do inimigo (25/12)

K achou rápido demais. Agora toda carta do inimigo para à esquerda pelo tempo de ler (1,1 s mais 20 ms por letra nas magias, até 3 s), uma linha rosa mostra o alvo e a carta voa até ele. Um toque na tela adianta. Código: `apresenta` e `leitura`, em `main.js`.

## Desempenho (25/12)

K achou o jogo pesado e pediu que as imagens carregassem só quando preciso.
- **`dist` agora tem mais arquivos:** `jogo.js`, `jogo-estilo.css`, `efeitos.js`, `musica.js`, `musica_luta.js`, `musica_silverpawn.js`, `musica_loja.js`, `musica_final.js` e as pastas `arte` e `vozes`. Copie todos ao mover o jogo.
- **Imagens:** cada `.webp` fica solto em `dist/arte` e carrega quando aparece. Os desenhos SVG das cartas e os cenários são montados no primeiro uso.
- **Trilha:** carrega depois do primeiro toque e só com o som ligado. O ruído de escritório não entra mais no jogo montado. Agora são cinco músicas, uma por arquivo `dist/musica*.js`.
- **Vozes, a pedido de K (26/12):** saíram do `jogo.js`, que caiu de 7,1 MB para 1 MB. Cada uma fica em `dist/vozes` e carrega no começo da luta que pode usá-la (`preparaVozes`, em `som.js`) ou na hora. Voz que falha ou demora mais de 0,35 s dá lugar ao carimbo.
- **Fora da luta:** a classe `fora` no `#stage` esconde a mesa, para ela não animar por trás das telas.
- **Cartas da mão:** a sombra é `box-shadow`. Não volte para `filter`, que é caro em carta que se mexe.
- **Fundo parado, a pedido de K:** o cenário não acompanha mais o mouse. Ele só treme nos golpes.
- **Dano no herói, a pedido de K (26/12):** só a tela treme (`acertaTela`), com o número do dano. A garra e o clarão vermelho saíram.
- **Poder heroico pronto, a pedido de K (26/12):** estoura uma vez quando carrega (`tchan`) e depois fica com halo azul, reflexo e faíscas (`.livre`, no CSS) enquanto puder ser usado.
- K ainda não confirmou se ficou leve no PC dele.

## Balanceamento e design das cartas (começou em 25/12)

K manda uma carta por vez, com o que muda. O que ele não citar fica como está.

- **Goblin Estagiário:** a arte agora fica dentro da moldura, sem cobrir o nome. Fundo novo, o balcão da guilda com pilhas de papel, em `src/ui/art/fundos.js`.

- **Caçador, a pedido de K:** Goblin de Patinete custa 2 (era 1), Dragão de Bolso 3/4 (era 4/4), Contrato de Exclusividade custa 3 (era 2). Minotauro Personal perdeu Atropelar e, ao entrar, destrói uma criatura inimiga escolhida (não o chefe). Fênix Teimosa só volta para a mão no fim do turno (`recallLater` e `returning`) e ganhou desenho novo, de pássaro.
- **Shinobi, a pedido de K (armas fortes demais):** Katana da Família 4/2 e Espada de Segunda Mão 3/2 (eram 3 de durabilidade). Clones em Oferta: três Clones 1/1 sem Oferenda. Raposa de Recados: a Oferenda dá só +1 de ataque. Afiador Ambulante virou um tengu, só com o efeito ao entrar e sem frase. Samurai de Cosplay 2/4. Espada que Fala custa 4. Chuva de Shurikens causa 1 de dano a todos os inimigos, inclusive o chefe. Lua de Sangue dura 2 turnos. Dragão de Origami custa 5 e dá o +4 ao entrar. Assassina de Agenda Cheia com desenho novo.
- **Hacker, a pedido de K:** Baixar Mais RAM dá um Script Pronto (era Ping). Atualização Forçada +1/+2 (era +2/+2). Cheat de Mana tira 2 de mana do turno seguinte (`manaDebt`). Satélite em Queda custa 7 (era 6). Suporte Técnico sem a placa no desenho.
- **Neutras, a pedido de K:** só a Taverneira de Vassoura mudou: custa 4 e é 3/3 (era 5, 4/4).
- **Rei dos Ratos, a pedido de K:** ganhou a passiva Ninhada em Fúria (6 ratos mortos: Ratazana Real 10/10 na mão, com contador no ícone). Rato de Porão ganha ataque quando outro rato entra; Ratazana ganha ataque por rato morto; Guarda Rato, ao morrer, dá +1 de ataque ao próximo rato jogado (`buffNextOf`, `side.nextOf`); a ficha Rato custa 2 e, ao entrar, ganha +1 de ataque por outro rato (era +1/+1 o tempo todo; K cortou depois do simulador). O Rato entrou no baralho: 2 cópias no lugar de 2 Ratos de Porão (quantidade escolhida por nós). Código: `tribe`, `horda`, `extraAtk`, `frail` e `onAllyIn`, explicados em `helpers.js`.
- **Demais inimigos das rodadas 1 e 2, a pedido de K:** todos ganharam passiva. Lobo Solitário: Filhote fere ao entrar, Lobo Cinzento ganha ataque acompanhado. Slime: Gosminha traz Gosmícula 0/1, Slime Gordo vira Slime Médio. Goblins: Batedor traz Caixa 0/1, um Goblin K.O. no lugar de um Ladrão. Esqueleto 1/3. Cogumelo: 3 Esporos 1/3 e 2 Cogumelos da Caverna. O Lobo Cinzento também está no baralho do Alfa (rodada 3). Escolhas nossas, para K avaliar: nomes das passivas (menos a do Lobo), custo 2 e 2/1 do Goblin K.O. e as frases das cartas novas. Ganchos novos em `passives/index.js`: `onJoin`, `onAnyDeath` e `onWeaken`; contador em `side.tally`.
- **Inimigos das rodadas 3 e 4, a pedido de K:** baralhos e cartas novas em `docs/regras.md`. O Filhote do Alfa é uma carta própria (`filhote_alfa`), com Esquivo. O Disco tem 21 cartas: K pediu mais uma e escolhemos um terceiro Círculo no Milharal. Escolhas nossas, para K avaliar: custo e números de Gato Preto (2, 2/2), Maldição da Bruxa (4), Ciclope Confuso (3/3), Pré-Treino (3), Loot (2), Hotel (2, 3 turnos), Resort (4, 2 turnos) e Coconut (1); cópias não citadas; todas as frases novas, menos a do Mascarado. Código novo: `transform`, `sampleFoes`, `copyFromDeck`, `passEquip` (`card.gift`), `side.hex` e o Resort em `attack`.
- **Ajustes da rodada 2, a pedido de K:** Cogumelo do Prado no lugar de um Cogumelão, 2 Mexer o Esqueleto no lugar de 2 Esqueletos, segundo Goblin K.O. no lugar de um Batedor, com a piada de K. O Mascarado é um jogador de hóquei perdido no espaço; não usar a máscara do filme.
- **Silverpawn, a pedido de K:** cartas que ativam ou reforçam a Pata de Metal (`g.paw`, `pawBonus`, `pawKill`), Fãs do Bis 2/2, Ex-Baixista de moicano e urso da Voz na Sua Cabeça com as cores do chefe. Escolhas nossas: Estrela do Palco 4/5 e as três frases novas.
- **Rodada 6, a pedido de K:** cartas novas e mudadas da Medusa, do Flautista e do Cavaleiro sem Cabeça (`onAttacked`, `c.attacked`, `side.agenda`, `side.nextHp`, `g.stress`, `g.toDeck`, `g.shuffleIn`). A passiva Sem Pé nem Cabeça agora dá +2 de vida à próxima criatura. Pedra feita no turno do inimigo tira só um turno do jogador. Escolhas nossas, a confirmar: Perseus??? 4 de custo e 3/3, a terceira cópia de Perseus??? e de Tochas e Forquilhas para fechar 30 cartas, o nome Fora do Tom (id `nota_errada`), e as frases novas, menos as duas ditadas por K (Perseus e Tartaruga).
- **Rodada 7, a pedido de K:** cartas novas e mudadas do Paladino, da Feiticeira e da Arqueira (`side.shield`, `spellNull`, `arrows`, `lastHurt`, `saving`, `g.volley`, `CRIATURAS`; a IA usa magias de classe por `feiticoAction`). O Herói Atropelado tem id `isekai`; a magia ISEKAI é `isekai_magia`. Escolhas nossas, a confirmar: Mais uma, Vai com 2 cópias (o baralho passaria de 34), Elfo Charmoso e Competição de Tiro com 3 (faltavam 2), Competição a 2 de custo e 3 turnos e as frases novas, menos "Só que não.". Regra de K: as magias da Feiticeira (`FEITICOS`) são todas as do jogo; magia de classe nova precisa de uma linha em `USOS`, na IA.
- **Limite de cópias, regra de K:** nenhum inimigo tem 4 cópias da mesma carta; o máximo é 3. Para cumprir isso nas rodadas 1 a 3 entraram cartas nossas, a confirmar: Lobo da Bolsa (2), Gelatina de Festa (3), Slime Fominha (1), Carregadores de Caixão (1) e Trago a Pessoa Amada (1).
- **Simulador depois das mudanças (25/12, já treinado):** 400 runs por classe: Caçador 6%, Shinobi 2%, Hacker 3% (antes 33%, 33% e 43%). Vitória em 200 lutas, Caçador/Shinobi/Hacker: Ratos 66/40/42, Lobo 70/93/72, Slime 100/94/77, Goblins 96/95/84, Esqueletos 50/60/45, Cogumelo 96/96/39, Bruxa 77/75/74, Troll 34/32/7, Alfa 50/40/48, Mímico 89/69/68, Disco 91/87/89, Vampiro 87/70/73, Silverpawn 38/31/50, Medusa 84/37/88, Flautista 82/69/84, Cavaleiro 87/72/87, Paladino 69/33/71, Feiticeira 76/54/81, Arqueira 46/31/45. Estes números são de antes dos cortes abaixo.
- **Vida do herói, a pedido de K (25/12):** começa em 18 na rodada 1 (era 12) e segue com +2 por rodada: 30 na 7. A Arqueira atira 2 flechas por turno (eram 3); com os Óculos, a flecha única continua com 3. Medição atual, média das três classes: Ratos 90, Lobo 80, Slime 91, Goblins 94, Esqueletos 73, Cogumelo 77 (Hacker 37), Bruxa 80, Troll 73, Alfa 84, Mímico 82, Disco 93, Vampiro 75, Silverpawn 61, Medusa 77 (Shinobi 48), Flautista 88, Cavaleiro 88, Paladino 64 (Shinobi 42), Feiticeira 75, Arqueira 80. Runs completas em 400: Caçador 27%, Shinobi 19%, Hacker 13%. Estes números valem no lugar dos de baixo e dos de cima.
- **Silverpawn, a pedido de K (25/12):** a Pata do fim do turno bate a cada 2 turnos e, depois da metade da vida, em todos até o fim (`furioso`; contador no ícone). Silverpawn foi de 60 para 75 (80/75/71). Runs completas em 400: Caçador 27%, Shinobi 24%, Hacker 17%. Depois, a pedido de K, a Estrela do Palco ativa a Pata ao entrar e o Luxo e Fama causa 1 de dano a 2 inimigos aleatórios, além do +1 da Pata: Silverpawn caiu para 65 (69/63/64); o Luxo pesa mais que a Estrela. Com o Ex-Baixista 3/3, foi a 71 (78/69/67).
- **Paladino, a pedido de K (25/12):** Brilho Próprio a cada 2 turnos dele e Sacerdote 3/3: de 63 para 77 (88/56/86). Runs completas em 400: Caçador 32%, Shinobi 23%, Hacker 17%.
- **Hacker, a pedido de K (26/12):** 68% das derrotas dele eram por fim de baralho. Baixar Mais RAM também embaralha 2 Script Pronto no baralho e Sobrecarga causa 6 (era 5). Runs completas em 400: Hacker 17% → 34%; Cogumelo de cerca de 32% para 83%.
- **Shinobi, a pedido de K (26/12):** Ferreira Aposentada 2/4 (era 2/3) e Sapo Burocrata 3/5 (era 3/4), porque a mesa fraca fazia o herói perder vida atacando criaturas. Runs completas em 400: Shinobi 25% → 35%.
- **Cartas fracas, a pedido de K (26/12):** Sumiço Dramático ganha 1 Fumaça antes de gastar e causa 3 por carga (era 2; ficava presa na mão). Irmão Gêmeo do Mal custa 1 e a cópia é 2/2 (`g.copy(c, 2)`; era 2 e 1/1). K não quis mudar a Adaga Discreta nem a Espada que Fala. O `aprendido.json` ainda não conhece essas mudanças: rode `npm run treinar` antes de medir runs completas.
- **Quarto grupo por classe e 12 passivas, aprovados por K (26/12):** Arremesso (Shinobi), Equipados (Caçador) e Nuvem (Hacker), 6 cartas cada, com desenhos em `grupos.js` e testes em `tests/grupos.test.js`. Os pacotes sorteiam 3 dos 4 grupos. São 7 passivas por classe e 6 gerais; `run.evita` e `passivasVistas` (em `storage.js`) impedem que a oferta repita a da última run da classe. K quis manter as cartas iniciais nos pacotes. Efeitos novos: `g.throwAt`, `g.fetch`, `g.equipFromDeck`, `g.recoverEquip`, `side.scripts`, `coupon`, `rescue`. Frases e vozes emprestadas são escolhas nossas.
- **Medição depois disso (400 runs, simulador treinado de novo):** Caçador 53%, Shinobi 44%, Hacker 28%. Sem os grupos novos: 39%, 39% e 30%. Equipados estava forte demais; a pedido de K, Panela na Cabeça +0/+1 (era +1/+1), Anão da Feira 2/2 (era 3/3) e Armadura Emprestada 2/4 (era 3/4): Caçador 43%.
- **Começo do Hacker, a pedido de K (26/12):** a Firewall era carta morta no baralho inicial. Goblin do Marketing entrou no lugar dela, e a Firewall virou recompensa do Malware: queima com 2 de dano a primeira criatura inimiga que atacar em cada turno (`burn`) e segue tirando 2 do ataque ao herói. Runs completas em 400: Hacker 28% → 45% (Caçador 43%, Shinobi 44%).
- **Filhote do Lobo Solitário, a pedido de K (26/12):** 1/1 (era 2/1). Caçador contra o Lobo: 67% → 83% em 300 lutas. A troca de 1 Filhote por 1 Uivo no baralho dele, também sugerida, **não foi aplicada**. O Filhote do Alfa (`filhote_alfa`) segue 2/1.
- **Drone de Café 2/4, a pedido de K (26/12):** era 2/3. Hacker contra o Troll: 81% → 91%; runs completas: 49% (400). Pedregulho do Troll a 4 de mana foi sugerido e **não aplicado**.
- **Estátua de Si Mesmo 4/7, a pedido de K (26/12):** era 5/7. Shinobi contra o Paladino: 71% → 76% (400 lutas). Runs completas em 400, antes dela: Caçador 50%, Shinobi 50%, Hacker 49%. Clone Malfeito 3/4 levaria o Shinobi a 60%: **não aplicado**.
- **Cortes aplicados a pedido de K (25/12):** Rato com +1 de ataque só ao entrar, Cavaleiro Ossudo 4/3, Pedregulho a 2 de dano, Instinto a cada 2 turnos, Loba com 1 Filhote, Estrela do Palco sem efeito, Luxo e Fama sem dano e Elfo Charmoso com flechas de 1. K não quer mexer na vida dos chefes. Médias das três classes: Ratos 47 → 68, Esqueletos 54 → 72, Troll 24 → 44, Alfa 44 → 77, Silverpawn 36 → 52, Arqueira 39 → 47. Runs completas: Caçador 15%, Shinobi 5%, Hacker 9%. O Troll continua o pior. Depois, a pedido de K, o Guarda Rato trocou o bloqueio pelo bônus ao morrer e a Ninhada foi a 3 de custo: Ratos em 88% (99/91/75). K quer rever um inimigo por vez. Troll, números de K: Pedregulho e Ciclope a 3 de dano, Cabra 2/1, Engenheiro 4/4 e Regeneração só quando um Pedregulho mata (cura 1, `onCardKill`): 66%. Depois, Rebanho a 4 de custo e Demolidor dando Pedrinha (custo 0, 1 de dano, `pedrinha`) no lugar do Pedregulho: 71% (82/80/50). Runs completas em 300: Caçador 15%, Shinobi 8%, Hacker 12%.
- **Alfa da Matilha (chefe), a pedido de K:** virou meme de "chad": rosto quadrado, queixo partido, olhar semicerrado e topete, sem os óculos escuros. Desenho próprio em `heroi_alfa`, em `lobos.js`. As criaturas dele também viraram chads: Lobo Alfa, Rastreador, Filhote e Lobo Cinzento. Os dois últimos também estão na luta do Lobo Solitário, então têm versão `_chad`, usada só na luta do Alfa (`pele`, em `main.js`); no resto do jogo aparecem normais.

## Rodada 8 (26/12)

- **Aprovada por K:** Lince e Cobra no Barril, 30 de vida e 38 cartas cada. Cartas em `rodada8.js`, desenhos em `lince.js` e `cobra.js`, cenários `vilarejo` e `quartel`, testes em `tests/rodada8.test.js`. O terceiro inimigo está em aberto (Samurai em Negação, em `docs/plano.md`).
- **Pacotes:** 3 cartas em todas as rodadas (`PACK_SIZE`; era 2 a partir da 5), a pedido de K.
- **Arma do chefe:** `heroAttack` serve aos dois lados. Na tela, `#rarma` e `avancaChefe`; na IA, `heroStrike`. `sweep` (passiva) é o dano em volta.
- **Esconderijo:** `side.barrel` é a vida do barril da Cobra; `hitBarrel` (em `effects.js`) recebe todo dano nela e `hidden(b, lado)` diz se está escondida. Desenho: `heroi_cobra_oculta`; vida na tela: `#rbarril`. `onBarrel` avisa as criaturas de que um barril quebrou.
- **Ganchos novos:** `onTurnStart` e `onTurnEnd` em criatura, `drown` (campo), `onStrike` (arma), `g.sleep`, `g.layMine`, `g.oneOf`, `g.me`, `side.lastSpell`, `side.mines`, `side.item` (próximo item do Lince), `g.distract` e `face` (ícone de passiva que muda).
- **Sons (26/12):** 12 do ElevenLabs, no jogo: sete vozes de criatura e `chefe_lince`, `chefe_cobra`, `bote`, `alarme` e `mina`. O Dragão de Bolso e o Herói Atropelado ganharam vozes novas, porque K ouviu um miado e uma buzina.
- **Falta:** `npm run treinar` e as imagens dos dois chefes no brief.

- **Testar loja (26/12), a pedido de K:** botão no menu e tecla L, só com `DEBUG`. Escolhe classe, rodada, moedas e quais opções aparecem (`debugShop`, em `engine/run/debug.js`). Na loja de teste há Repor a loja, Mudar o teste e Ver o que mudou.

## Rodada 9 (26/12)

- **Aprovada por K:** Centauro ao Contrário e Guerreira Blá-Blá-Blá, 36 e 38 de vida, 40 cartas cada. Cartas em `rodada9.js`, desenhos em `contrario.js` e `blabla.js`, cenários `avesso` e `mural`, testes em `tests/rodada9.test.js`. K quer só dois inimigos por enquanto. O corpo do Centauro foi redesenhado a pedido dele.
- **Inverter:** `g.invert`, em `effects.js`. **Calar:** `g.mute` marca `c.mute`, e `def(c)` passa a devolver uma ficha sem efeitos. Por isso, ao ler efeitos de uma criatura em campo, use sempre `def(c)`, nunca `CARDS[c.id]`.
- **Tá, Tá, Tá:** `cardLimit(b, lado)`. `playCard` pode encerrar o turno; quem joga por código precisa conferir `b.active` depois de cada carta.
- **Ganchos novos:** `onFoeCard`, `onWearerAttack`, `onFoeEnd`, `needsFoeCreature`, `dmgOn` e as passivas `mutes` e `cardLimit`. `creature.order` guarda a ordem de entrada. Na IA, `ai: 'inverter' | 'calar' | 'ultima'`.
- **Medição (100 lutas por classe, Caçador/Shinobi/Hacker):** Centauro com 36 de vida 85/82/82 (com 38: 88/74/64), Guerreira com 38 e calando a cada 2 turnos 92/80/88 (a cada 3: 95/86/87). As duas passivas dela caem agora no mesmo turno.
- **Falta:** vozes próprias (hoje são emprestadas), `npm run treinar` e as imagens no brief.

## Herói na luta (26/12)

Pedido de K: Shinobi e Hacker aparecem só da cintura para cima, cortados na tábua; o Caçador aparece inteiro, porque é baixinho. É só CSS (`#eu[data-cls]`, em `jogo.css`); as imagens não mudaram. Desde 29/12 o corte vale também no ataque com arma, a pedido de K.

## Rodada 10 e conclusão (26/12)

- **Rodolf, aprovado por K (27/12):** boss final, no lugar do provisório. Orcs com cara de porco. **Nada dele tem piada**, nem nome nem frase: o contraste com o resto do jogo é a ideia de K, que também quer que ele seja punitivo. Regras em `docs/regras.md`.
- **Código:** cartas e boss nos dois `rodada10.js`, desenhos em `rodolf.js`, cenário `trono`, testes em `tests/rodada10.test.js`. Motor: `g.steal`, `stealWeapon`, `stealCreature`, `spellProof`, `armedKw`, `rise` (em `deaths.js`), `b.cut` e `cutTurn` (o turno do jogador acaba quando ele levanta), `thorns`, `onKill`, `forever`, `g.fetchType`. `validTargets` recebe a carta no quarto argumento. Na tela: `steal`, `fall`, `rise` e `segredo`.
- **Efeito de magia de campo:** o contexto agora leva `field: true`, para a imunidade valer também para ela. Campo novo que fira o herói precisa disso.
- **Ajustes a pedido de K (28/12):** o roubo vai para a mão do Rodolf; as presas do javali não contam como arma (`armed`, em `queries.js`); o jogador compra 2 cartas quando ele levanta. Duas músicas compostas por código, `musica_rodolf` e `musica_javali` (`tools/musica_rodolf_*`). **Medição atual (`npm run classificar`, 240 runs por classe, com os baralhos novos): Caçador 29%, Shinobi 22%, Hacker 37%.** Vale no lugar das outras. Em `vitorias.js`, só a linha do Rodolf mudou.
- **Escolhas nossas, para K avaliar:** a arma roubada também vai para a mão dele e perde os bônus; o javali limpa a mesa sem ativar Ao morrer; nome da secreta (O Rei Não Cai), "Rodolf, a Fera", as frases e os sons emprestados. A Relíquia é um medalhão quebrado em três, e não o triângulo do Zelda.
- **Muito difícil no simulador:** Números de K em 27/12: roubo ao acaso, 40 de vida, javali com 15 de vida e 3 de ataque, 1 Arsenal Real (deck de 40). Simulador, 200 lutas por classe (Caçador, Shinobi, Hacker): 17/2/4%, sem treino novo e sem os baralhos novos. O que pesa é a soma das passivas. O mais leve testado, e não aplicado, está em `docs/plano.md`.
- **Tela de conclusão, a pedido de K:** `TELA.final`, em `main.js`, com turnos, cartas, passivas, as dez lutas e o carimbo "Quitado" (`.quitado` e `.resumo`, no CSS). Textos nossos, para K avaliar.
- **Medição do boss provisório, que saiu (100 lutas por classe, Caçador/Shinobi/Hacker):** 90/45/63. Em runs completas, com a loja da 9: 93/62/71 contra ele, e 35%/21%/21% das 200 runs venceram as 10 rodadas. O simulador não tinha sido treinado de novo nessa medição.

## Ao Vivo reduzido (26/12)

A pedido de K: R.A.I.D invoca 3 criaturas do Hacker de custo 2 ou menos (eram de qualquer custo), Betty reage uma vez por turno e o Avatar de Dragão lança 3 magias (eram 4). Medição (100 runs, mesmos sorteios): original 66% → 57%, novo 25% → 27%. A frase do R.A.I.D agora cita a torradeira no lugar da impressora, aprovado por K (27/12).
- **No Ar (Hacker novo), a pedido de K (27/12):** um segundo React no lugar de um O Chat Decide. O React foi a 3 disparos e voltou a 2 no mesmo dia, depois do teste. Boa Noite, Chat também embaralha um Encerrar a Live (`encerrar`: custo 2, dá 2 magias aleatórias do Hacker), carta que só existe por ele e aparece em Fichas no Compêndio. Escolhas nossas, a confirmar: frase e desenho dela, as magias irem para a mão e ela não sair em pacote, loja nem sorteio. Medição (mesmos sorteios): Slime 58% → 94% e Cogumelo 76% → 94% (200 lutas), runs completas 27% (100) → 50% (200; com 3 disparos, 64%; o original está em 57%). O jogador simulado não foi treinado de novo.

## Reposição do Caçador (26/12)

Correção pedida por K: a redução podia ser usada duas vezes no mesmo turno (uma morte no turno do inimigo e outra no do jogador). Agora vale para uma criatura por turno (`side.turn.descontou`, em `actions.js`). Depois de usada, outra morte no mesmo turno não conta nem guarda redução para o turno seguinte.

## Simulador com estilos de jogo (26/12)

Pedido de K: medir várias formas de jogar, para dar buffs e nerfs sem depender de uma estratégia só. Nenhuma carta ou regra mudou.

- **Comando:** `npm run estrategias` (`tools/estrategias.mjs`). Compara 5 estilos (equilibrado, agressivo, paciente, iniciante, aleatório; `ESTILOS`, em `jogador.mjs`) e a aposta em um tipo só de carta. Quem perde continua, só para medir todos os inimigos. O nível padrão, `rapido`, dá números um pouco menores que o `normal`. 150 runs por combinação levam uns 55 minutos.
- **Treino:** refeito com 6.000 lutas por classe, contra a rodada 9: `npm run treinar -- 6000 --rodada 9`. Contra o boss provisório, o Shinobi sorteado vence 2% e o treino não aprende.
- **Runs completas (200, nível normal, regras atuais, recompensas novas liberadas, margem de 7 pontos):** Caçador original 45% e novo 56%; Shinobi 8% e 13%; Hacker 66% e 29%.
- **Baralho original sem as recompensas novas (200, antes da passiva na rodada 1):** Caçador 33%, Shinobi 25%, Hacker 25%. As recompensas novas parecem ajudar muito o Hacker e atrapalhar o Shinobi.
- **Estilos (150, `rapido`, antes da passiva na rodada 1; equilibrado/agressivo/paciente):** Caçador 20/21/31 e novo 45/33/33; Shinobi 5/1/1 e novo 4/2/3; Hacker 61/44/51 e novo 23/19/25. Iniciante e aleatório: 0% em todos.
- **Por tipo (runs vencidas):** Ao Vivo 43%, Spam 28%, Captura 27%, Brutamontes 26%, Malware e Nuvem 25%, Equipados 22%, Descartáveis e Ligeiros 19%, Bots 15%, Forja e Sombras 5%, Arremesso 3%, Golpe Único e Veneno 1%.
- **Inimigos mais difíceis (equilibrado):** Paladino 63%, Boss Provisório 67% (Shinobi 21%), Feiticeira 70%, Arqueira 72%, Flautista e Lince 73%. O Centauro e a Guerreira (rodada 9, 92% e 93%) são bem mais fáceis que as rodadas 7 e 8.
- **Hacker novo:** acaba o baralho cedo. Nível normal: 56% contra o Slime, e 48% das lutas terminam por fim de baralho.
- **Testes do Shinobi (100 runs, original/novo, antes das mudanças abaixo):** hoje 9%/10%. Rodízio a 2, Marinada a 3 e Vapor com +1 de durabilidade: 8%/13%. Com isso, toda Oferenda dando +1 de durabilidade: 19%/27%; toda Oferenda comprando 1 carta: 41%/38%. Desses, K aplicou só a Oferenda (abaixo); o Veneno fica como está por enquanto.
- **Oferenda compra 1 carta, a pedido de K (26/12):** regra geral da palavra-chave, em `deaths.js`, para compensar a criatura perdida. Vale também por tributo. O texto das cartas não repete a regra. A Raposa de Recados não tem compra própria: só a geral. Medição (100 runs): original 10% → 40%, novo 14% → 35%.
- **Aplicado no Shinobi, a pedido de K (26/12):** Discípulo Empolgado: a Oferenda dá +2 de ataque e +1 de durabilidade (era +3 de ataque). Dragão de Origami: também dá +1 de durabilidade. Carta nova na Forja: arma de custo 2, 1/3, com a qual o herói não sofre dano ao atacar criaturas (`reach`, em `weapons.js`). Escolhas nossas, a confirmar: o nome Espada Comprida Demais (`espada_longa`), a frase e o desenho. Medição curta (100 runs): original 9% → 10%, novo 10% → 14%, dentro da margem.
- **Reforço do Shinobi, a pedido de K (27/12):** a passiva Sempre Tem uma Kunai também faz o herói sofrer 1 de dano a menos ao atacar criaturas com arma (`softAttack`), e a Bomba de Fumaça dá também +1 de durabilidade. Runs completas em 200, original/novo: Shinobi 39%/40% → 53%/50%. Para comparar: Caçador 42%/54%, Hacker 57% (100)/50%. Testados e **não aplicados**: Oferenda que cura 1 (40%/52%), Passo das Sombras com recarga 2 (44%/46%), Clone Malfeito 3/3 (36%/43%), Rodízio 2 com Marinada 3 e +1 de durabilidade no Vapor e na Bomba (37%/38%). O mais fraco agora é o Caçador original.

## Primeira passiva depois da rodada 1 (26/12)

Pedido de K: a primeira passiva vem logo depois da primeira vitória, antes da rodada 2 (era depois da 2). A segunda continua depois do Silverpawn. É só `PASSIVE_ROUNDS`, em `src/data/config.js`. Run salva na rodada 2 sem passiva recebe a dela ao vencer essa rodada.
- **Medição (400 runs por classe, antes e depois, sem treinar de novo):** Esqueletos 81% → 93% (Caçador), 90% → 96% (Shinobi) e 83% → 88% (Hacker). Runs completas: Caçador 34% → 40%, Shinobi 21% → 22%, Hacker 18% → 15%, perto da margem de erro.

## Vozes de invocação (25/12)

- **Regra de K:** todo som do jogo vem do ElevenLabs. Exceção autorizada por ele em 26/12, por enquanto: as três músicas foram compostas por código.
- **Como funciona:** cada criatura tem uma voz em `src/ui/invocacoes.js`; sem o arquivo `inv_...`, toca só o carimbo. Quem tem voz não toca o carimbo (pedido de K, 26/12).
- **Situação:** todas as criaturas estão no mapa de vozes e os 116 sons estão no jogo, com o `inv_drone` refeito. O volume já é igualado por `mede`, em `som.js`. `tools/baixar-sons.mjs` e `.bat` não são mais necessários: K prefere baixar os sons ele mesmo.
- **Músicas por tela (26/12), a pedido de K:** `musica` toca no menu, cartas e missões; `musica_loja` (bossa nova), na loja; `musica_final` (galope com órgão, coro e o tema do menu), na luta da última rodada (`LAST_ROUND`), seja qual for o chefe; `musica_luta`, nas lutas; `musica_silverpawn` (punk rock), na luta dele. `pinta` escolhe com `musica()`. Arquivo `musica_` + id do inimigo vale só para aquela luta. Trocar um arquivo de música exige acertar a duração em `LACO`, em `som.js`.
- **Efeitos novos (26/12), a pedido de K:** 22 sons do ElevenLabs: vitória, derrota, poder de cada classe, dano forte e no herói, redução, bloqueio, golpe de arma, flecha, magia de cada classe e dos inimigos, compra e a habilidade de cinco chefes. A lista de quando cada um toca está em `src/ui/sons/LEIA.md`; volumes em `VOL`, em `som.js`. Fluxo no ElevenLabs: "Guild for Hire - vitoria e poderes". K não gostou dos sons de dano forte e no herói (todo dano usa o `baque`) nem do de derrota (fica a `lampada`, decisão dele). `inv_cobra`, `inv_afiador`, `inv_gato`, `inv_rascunho`, `inv_sapo` e `alarme` vieram com estalo ou corte no fim e foram aparados aqui: não troque pelos originais de Downloads.

## Identidade das classes (26/12)

Pedido de K: saber de que classe é cada carta. Um selo redondo com o símbolo da classe fica no canto de cima, à direita: pata laranja no Caçador, shuriken roxa no Shinobi, `>_` verde no Hacker. O selo é só das cartas, de todos os tipos: K não quis nas criaturas em campo. Neutras e inimigas não têm selo. A gema do custo é a azul em todas as cartas, e a cor do corpo indica o tipo. **K recusou** a faixa colorida no nome e a gema por classe. Código: `dono` e `SELO`, em `main.js`, e `[data-dono]`, no CSS. Ficha nova de classe entra em `FICHAS`.

## Brief de imagens (26/12)

`docs/redesign/GUILD_FOR_HIRE_GPT_ASSET_BRIEF.md` foi atualizado até a rodada 7: 305 imagens novas (números 316 a 620), 26 prompts refeitos, 19 itens cancelados e 8 suspensos (Heroína da Lenda e Dragão Credor). O número de cada item não muda. A ordem dos lotes está na seção 12.
- **Escolhas nossas, para K avaliar:** nomes dos lugares novos, visual detalhado das criaturas que só tinham busto, sala da guilda e as três expressões da atendente.
- **Caçador, a pedido de K (26/12):** visual novo, baixinho e largo, com bigodão, chapéu enorme, casaco arrastando no chão e rede maior que ele. Os prompts 002 e 005 a 007 já mudaram.
- **Entregadora Fantasma, a pedido de K (26/12):** K gosta do desenho atual do jogo. O prompt só melhora o acabamento e usa `docs/redesign/arte-original/entregadora_original.png` como referência.
- **Palco do Silverpawn, a pedido de K (26/12):** o prompt parte do cenário atual do jogo e só melhora o acabamento. Referência: `docs/redesign/arte-original/palco_original.png`.
- **Silverpawn (26/12):** mesmo caso: o prompt parte do desenho atual do jogo. Referência: `docs/redesign/arte-original/silverpawn_original.png`.
- **Artes de K no jogo (26/12):** Caçador novo, Shinobi (a versão sem biombo), Hacker, atendente da loja e Entregadora Fantasma. Heróis em `HER` e criaturas de corpo inteiro em `NOVAS`, os dois em `main.js`. Para pôr outra criatura: salvar o `.webp` em `src/ui/arte`, importar e acrescentar em `NOVAS`; ela sai do pedestal sozinha. Originais em `docs/redesign/arte-original`.
- **Tela inicial, a pedido de K (27/12):** prompt 080 refeito a partir do fundo atual, com lampiões, quadro de avisos e um balcão à direita, para o Orc ficar atrás dele. A imagem vem sem personagens, título e botões. Referência: `docs/redesign/arte-original/tela_inicial_fundo_atual.png`.
- **Tela inicial (27/12), a pedido de K:** fundo novo `src/ui/arte/tela_menu.webp`, só no menu. O balcão foi baixado 80 px em relação ao original (`docs/redesign/arte-original/tela_menu_base.png`) para a personagem caber atrás dele. A luz, o brasão, os objetos do balcão e o baú são SVG em `src/ui/menu.js`. Botões e título não mudaram, por regra dele. Quem atende é a atendente da loja, a pedido dele, no lugar do Orc: `menu_atendente.webp` é um corte da cintura para cima, só para o menu.
- **Tela inicial em telas largas (27/12):** `tela_menu.webp` agora tem 3840×1520 e passa do quadro do jogo: parede, piso e balcão continuam 960 px para cada lado e há uma viga no teto para telas mais quadradas. O quadro de 1920×1080 começa em x 960, y 260. Quem trocar a arte precisa manter essa sobra.
- **Falta no brief:** as 18 cartas dos grupos Arremesso, Equipados e Nuvem, as 12 passivas novas, as 64 cartas dos baralhos novos e a Espada Comprida Demais.
- Carta, chefe, passiva ou cenário novo também precisa entrar no brief.

## Conquistas (27/12)

Pedido de K: implantar só as conquistas da análise de design. Nenhuma regra de luta mudou.

- **Desde 27/12 são 92, contando os patamares.** As desta seção são as 34 avulsas.
- **São 34, em 6 categorias (eram 7):** tabela na seção 7 de `docs/regras.md`. Botão **Conquistas** no menu. Ao cumprir uma, aparece um aviso no topo da tela.
- **Prêmios, só visuais:** título e moldura (placa do herói), verso (baralho) e sineta (cor). Um de cada tipo em uso, com o botão Usar.
- **Código:** lista em `src/data/conquistas.js`; contagem em `src/engine/conquistas.js`, que só lê os eventos da luta; tela, aviso e prêmios em `src/ui/conquistas.js`; testes em `tests/conquistas.test.js`. Fica salvo no navegador (`guild-for-hire.conquistas`). `run.marcas` guarda se a run usou o poder heroico ou gastou moedas.
- **Conquista nova:** uma linha em `CONQUISTAS`. Se ela precisa contar algo novo, some em `olha`.
- **Fora por enquanto:** as 7 que dependem de sistemas que não existem (Rodapé do Rodapé, Sem Pendências, Todos os Carimbos, Doutor em Tudo, Inquilinos Satisfeitos, Li e Aceito, Fiado Só Amanhã).
- **Escolhas nossas, a confirmar:** nomes, frases, cores e desenhos; os prêmios de Contrato Cumprido (título Veterano da Casa), Quadro Completo (verso Folha de Pagamento) e Parede de Retratos (título Cobrador Oficial), que na análise eram modos e telas que não existem.
- **Para testar** (`index.html#teste`): Mostrar todas (teste), na tela Conquistas. Lutas de teste não contam.

## Saída da luta (27/12)

Correção pedida por K: sair e continuar recomeçava a luta com a mesma sorte, e dava para desfazer uma derrota. Agora a luta é salva a cada jogada e volta do mesmo ponto; **Continuar** abre direto nela.

- **Código:** `salvaLuta`, `carregaLuta` e `apagaLuta`, em `storage.js` (`guild-for-hire.luta`); `guarda`, em `main.js`, salva depois de cada ação e **antes** da animação. A conta das conquistas vai junto.
- **O estado da luta precisa continuar sendo só dados** (sem função, `Map` ou `Set`), para poder ser salvo. `tests/salvamento.test.js` confere isso.
- Antes da troca inicial nada é salvo: a mesma mão aparece de novo. Lutas de teste não são salvas. Se uma carta da luta salva saiu do jogo, a luta recomeça.

## Sistemas da guilda (27/12)

Pedido de K: implantar dez propostas da análise de design (documento "Guild for Hire: análise de design e roadmap", em claude.ai), conquistas de estatística e a Descoberta ampliada. Regras em `docs/regras.md` (1.9, 1.11, "Cartas de Descoberta", 7 e 8). Mapa do código em `docs/memoria.md`. Medições em `docs/plano.md`. Ideias não aprovadas em `docs/sugestoes.md`.

- **DEBUG desligado.** `index.html#teste` traz as ferramentas de volta sem mudar o código.
- **Músicas dos chefes (01/01/2027), a pedido de K:** provisórias e compostas por código, em `tools/musica_rodadas.py` (usa o sintetizador `musica_rodolf_syn.c`). Prontas: `musica_escolhas` e todos os chefes. K ouve antes de publicar. Música nova pede linha em `LACO` e `VOL`, em `som.js`; `tests/musicas.test.js` cobra.
- **Ajustes:** botão no topo, com música, efeitos e velocidade das animações. Toda animação passa pelo `Element.prototype.animate` trocado em `ajustes.js`; esperas usam `esp`.
- **Letra da missão, regra de K (29/12):** é a classe do contrato da run (a ascensão), igual em todos os chefes. `src/data/vitorias.js` agora só define as moedas. Depois de mudar carta ou inimigo, rode `npm run classificar`.
- **Características da Guilda:** nome de K para as Notas de Rodapé. Duas regras são substitutas nossas, porque Letras Miúdas e Fiado não existem: Corte de Pessoal (A+, trocado pela Anomalia em 01/01/2027) e Juros sobre Juros (SSS, trocado pelo Chefe Promovido no mesmo dia).
- **Descoberta, regra de K (27/12):** não são cartas especiais. São 21 cartas comuns, cada uma do seu tipo (`arch`), que podem sair nos pacotes, na loja e nos sorteios depois de liberadas (`solta`, em `run/descoberta.js`; `descobertas`, na run e na luta). A primeira versão as punha na oferta de especiais, por engano nosso. Tipos das seis que reagem a passivas são escolha nossa (tabela em `docs/regras.md`). Simulador rápido, 150 runs com todas liberadas: Caçador 32%, Shinobi 49%, Hacker 9%.
- **Poderes:** Entrevista em Grupo, Troca de Mão e Desfazer são da análise; Promoção Relâmpago, Tempero da Casa e Botnet são nossos. A Troca de Mão ganhou +1/+1, porque a versão pura vencia 19% das runs.
- **Preços:** Marmita 2 (era 1), Xerox 3 (era 2), Debaixo do balcão 4 (era 3).
- **Neutras continuam 10.** Nenhuma carta antiga mudou.
- **Hacker inicial segue fraco** (6% no simulador rápido): o que o fortalece é o Ao Vivo, que continua trancado até o Silverpawn. Falta K decidir.
- **Escolhas nossas, a confirmar:** nomes, frases, números, condições e desenhos de tudo que é novo; 50% de chance do Freela; moedas por nota; textos das telas.
- **Falta:** vozes das criaturas novas (hoje tocam o carimbo) e, no brief de imagens, as 31 descobertas e os 6 ícones de poder.
- **Quadro de Missões, a pedido de K (27/12):** sem a frase "Paga só o pacote", porque é o padrão. O pagamento só aparece quando há moedas.
- **Especiais e neutras com desbloqueio, a pedido de K (27/12):** 2 especiais por classe e 4 neutras novas, trancadas até a condição. O limite de 10 neutras, regra dele, vale para as que todos têm desde o começo. Lista em `docs/regras.md`.
- **Poder heroico, a pedido de K (27/12):** nas telas de classe e de baralho, poder já liberado mostra só o efeito. O que ele pede e a recarga aparecem na luta, ao passar o mouse.
- **Moldura e verso, a pedido de K (27/12):** a moldura agora também é a borda das cartas de criatura do jogador (`vesteCartas`; classe `minha`, em `mk`). O verso virou a pilha do baralho e as costas das cartas compradas e do Envelope Lacrado (`costas`). Os dois em `src/ui/conquistas.js`.
- **Conquistas, a pedido de K (27/12):** a categoria Engraçadas saiu, e as seis dela agora são secretas.
- **Ficha da Guilda, a pedido de K (27/12):** saíram do Resumo a linha de totais e os retratos do Funcionário do Mês. O Balcão cabe sem barra de rolagem mesmo com todos os prêmios; prêmio novo não pode criar mais uma linha.
- **Letras no celular, a pedido de K (27/12):** quando o jogo aparece abaixo de 60% do tamanho (`ESC < .6`, em `ajusta`), entra a classe `cel` na raiz. A carta dá mais espaço ao texto e menos ao desenho, a carta em foco cresce e `--t` vai até 1,55. Regras no fim de `jogo.css`. Texto novo de carta ou missão precisa caber também em 844x390.
- **Resolvido por K (29/12):** a letra da missão é a da ascensão. As moedas continuam pela dificuldade, sem mostrar letra (escolha nossa, para não mexer na loja). O anel amarelo do selo ficou só no A+; de S em diante ele aparecia por trás da estrela.
- **Serviço do Dia, a pedido de K (27/12):** as cartas iniciais são sorteadas entre as dos dois baralhos da classe (`baralhoSorteado`, em `dia.js`), iguais para todas as runs do dia. Era um dos dois baralhos prontos. Runs completas com cartas sorteadas (100, nível rápido): Caçador 37%, Shinobi 30%, Hacker 45%.
- **Retrato da Ficha (27/12):** cada classe tem o próprio enquadramento (`.fc .rosto[data-cls]`, no CSS). Arte nova de herói pede acertar o dela.
- **Testes:** `tests/guilda.test.js` e `tests/descobertas.test.js`. Uma run completa e um Serviço do Dia foram jogados no navegador, com a página recarregada a cada luta.

## Versão sempre atual (29/12)

Pedido de K: quem abre o menu principal precisa estar na última versão publicada.

- **Como funciona:** ao entrar no menu, ou voltar para a aba com ele aberto, o jogo lê `dist/versao.json`. Se a versão for outra, recarrega sozinho. Nunca recarrega fora do menu nem com uma janela aberta, e tenta uma vez por versão. Código: `src/ui/lib/versao.js` e `confereVersao`, em `main.js`.
- **Versão:** `npm run montar` calcula a partir do jogo montado e grava em `dist/versao.json` e no `?v=` do `index.html`. Publique os três juntos: `index.html`, `dist/versao.json` e o resto do `dist`.
- **Limites:** aberto com dois cliques ou sem internet, não confere nada. Não foi testado no site publicado nem no artefato.

## PRD evolutivo, Fases 0 e 1 (29/12)

K mandou um PRD com 8 fases. A 0 e a 1 estão prontas no ramo `prd-fases-0-1`. Relatório: `docs/relatorio-fases-0-1.md`. Várias partes das fases 2 a 7 pedem proposta e aprovação antes.

- **Equipamentos somam:** cada criatura leva quantos quiser (`c.equips`, uma lista). Escolha nossa, a confirmar: a mesma maldição não acumula, a nova toma o lugar da igual.
- **Poção Genérica:** cura 5 do herói ou de uma criatura aliada (alvo `aliado`).
- **Slime de Esgoto:** as Gotinhas não contam para a Divisão Celular (`semDivisao`).
- **Origem das cartas:** todo evento que põe carta na mão leva `de` (baralho, descarte, campo, cópia, captura, arma, escolha, gerada). Efeito novo precisa dizer a origem.
- **Verso equipado:** aparece na compra e no embaralhamento.
- **Correção:** `onKill` disparava duas vezes, e o Carrasco do Rei curava 4 em vez de 2.
- **`npm run validar`:** confere os dados e para a montagem se faltar algo. **`npm run referencia`:** retrato do balanceamento.
- **Salvamento:** texto quebrado fica guardado em `<chave>.copia`; `consertaRun` tira da run o que saiu do jogo.
- **Falta:** `npm run treinar` e `npm run classificar`, e testar em Linux, Firefox e celular de verdade.

## Rodolf em fases (29/12)

K escolheu "A coroa se parte", de `docs/rodolf-proposta.md`; cartas, vida e javali ficam como estavam. Tabela das fases em `docs/regras.md`.

- **Decisão de K:** a Investida dos orcs começa com 26 de vida, vale até o fim e depende de ele ter arma. As Presas do Javali valem para isso (pedido de K, 29/12), mas não para o Cavaleiro de Javali nem para o Armeiro.
- **Código:** `side.fase` (0 a 2), que só sobe, em `partem` (`deaths.js`); evento `crown`. Nas passivas: `crown` (avisos), `hordeKw` (era `armedKw`), `spellProof` agora é o número da fase, e `dorme` apaga o ícone. A coroa racha e depois entorta (`heroi_rodolf_1` e `_2`).
- **Medição (192 lutas, nível rápido):** Caçador 48%, Shinobi 48%, Hacker 50% (era 27/22/39 no mesmo teste). Com o roubo e a imunidade valendo a luta toda: 19/25/36, **recusado por K (29/12)**: o roubo e a imunidade ficam em fases. Em `vitorias.js`, só a linha do Rodolf mudou.
- **Javali redesenhado, a pedido de K (29/12):** mais bestial (pelo eriçado, boca aberta com dentes, presas maiores, orelha rasgada) e sem a crina e a capa vermelhas. O fundo e o ícone da passiva também deixaram de ser vermelhos. Os olhos seguem vermelhos, confirmado por K; a pedra da coroa também ficou vermelha. Desenho `javali`, em `rodolf.js`.
- **Escolhas nossas, a confirmar:** os avisos "A coroa se parte!" e "O rei está acuado!" e o desenho da coroa rachada.

## Fase 2 do PRD (29/12)

Proposta aprovada por K (`docs/fase-2-proposta.md`), com as mudanças que ele pediu ao ver cada tela. Relatório: `docs/relatorio-fase-2.md`. Nenhuma regra mudou.

- **Topo da luta:** só "Turno N". Um só controle de volume, dentro de Ajustes; a tecla M continua.
- **Título do jogador:** embaixo do nome da classe, menor.
- **Menu:** Continuar, Jogar, Guilda e Compêndio. **Jogar** troca os botões, no mesmo lugar, por Nova run, Serviço do Dia e Voltar, sem abrir janela. Sem run salva, Continuar não aparece.
- **Guilda e Compêndio:** janelas com abas. Chefes aparece nas duas, com o mesmo código (`listaChefes`).
- **Palavras-chave:** só em negrito, sem sublinhado (pedido de K). `src/data/keywords.js` (`PALAVRAS`) e `src/ui/palavras.js`. Termo novo em carta precisa entrar no catálogo; o teste cobra.
- **Histórico da luta:** `src/ui/diario.js`, botão no topo e tecla H. Uma jogada por linha, com o desenho de quem fez e de quem sofreu; parar o mouse mostra a frase. Salvo em `<luta>.historico`, fora do estado da luta. Evento novo do motor precisa de uma entrada em `FAZ`, ou aparece só com o texto dele.
- **Conclusão:** o selo "Quitado" é o contrato com os dez serviços marcados e a palavra carimbada (`quitado.js`; K recusou o carimbo simples e o lacre de cera). As passivas são só as medalhas. K ainda não viu este selo.
- **Baralhos:** tipo e uma frase de estratégia (`PLANO`, em `src/ui/classes.js`; textos nossos, a confirmar).
- **Escolha de passiva:** mostra as que o jogador já tem.
- **Fontes:** ficam as atuais (Grandstander e Atkinson), decisão de K em 29/12. Não propor Grenze Gotisch nem Bree Serif de novo.
- **Recusado por K:** "Combina com" nas passivas e nas cartas especiais, as três linhas de perfil da classe e o gráfico de custos na caixa do baralho.

## Fase 3 do PRD: idiomas (29/12)

Proposta aprovada por K (`docs/fase-3-proposta.md`). Relatório: `docs/relatorio-fase-3.md`. Nenhuma regra mudou.

- **Decisões de K:** nomes engraçados são adaptados em cada idioma, e não ao pé da letra; Rodolf é sério nos três; palavras desenhadas nas artes ficam em português, menos o selo "Quitado".
- **Carta, passiva ou texto novo precisa entrar em `src/idiomas/en.js` e `es.js`.** Sem isso a montagem para. Texto de tela vai em `t('...')`.
- **Português padronizado:** gerar (carta nova na mão), restaurar (vida), receber (bônus), voltar para a mão. Lista em `docs/fase-3-textos.md`.
- **Escolha:** em Ajustes. A página recarrega e a luta volta do mesmo ponto.
- **Quadro da missão:** subiu um pouco, porque o botão passava da borda em dois chefes.
- **Falta:** revisão por quem fala inglês e espanhol, e comparar o texto de cada carta com o código dela.

## Nerf dos primeiros chefes (29/12)

Pedido de K, aplicado **sem medir no simulador, por escolha dele**. O Lobo Solitário está ok para ele.

- **Slime:** Divisão Celular a cada 5 mortes (era 3). Gosminha custa 2, Slime Médio 3 e Slime Gordo 5 (1 a mais cada).
- **Ratos:** Ratazana Real custa 6 e é 10/9 (era 5, 10/10). Ratazana 2/1 (era 2/2). Leitura nossa: "Razana custa 6" é a Real.
- **Esqueletos:** Esqueleto 1/2 (era 1/3). Mexer o Esqueleto já não invocava Carregadores de Caixão: sorteia Esqueleto, Arqueiro ou Cavaleiro Ossudo, e ficou assim. Quem pode trazer os Carregadores de volta é o Reerguer.
- **Cogumelo:** Esporo 0/4 (era 1/3).
- **Falta:** `npm run treinar` e `npm run classificar`. As moedas pagas por esses chefes ainda seguem a dificuldade antiga.

## Fase 4 do PRD: animações e desempenho (29/12)

Relatório: `docs/relatorio-fase-4.md`. Nenhuma regra mudou. Falas dos chefes e sons do Caçador estão em `docs/fase-4-proposta.md`, **não aprovados**.

- **Efeito para cada carta especial, a pedido de K:** 30, em `src/ui/especiais.js`. Desenhos nossos, que ele vai ajustar. Especial nova precisa de uma entrada em `EFEITOS` ou `CHEGADA`; o teste cobra. Para ver: `index.html#teste`, Testar cartas novas, ou `efeito('fenix')` no console durante a luta.
- **Desfoque atrás das janelas, a pedido de K (29/12):** `#cartas`, `#insp` e `#troca`, em `jogo.css`. Só na qualidade Completa; nas outras fica o fundo escuro.
- **Entrada das especiais:** `destaca`, em `main.js`, só nas cartas do jogador. Toca o som `especial` se ele existir; hoje toca o da magia da classe.
- **Qualidade visual** (Ajustes): Completa, Reduzida e Mínima, em `ajustes.js`; classes `leve` e `minima` na raiz. Efeito novo deve respeitar `seco()` ou `qualidade()`. Contorno azul, dano e alvos aparecem sempre.
- **Carregamento:** os efeitos sonoros ficam em `dist/efeitos.js`, carregado no primeiro toque. A tela da missão já traz a próxima luta (`adianta`).
- **Falta:** K ver os efeitos, e testar em celular de verdade, Firefox, Safari e Linux.

## Ascensão refeita (29/12)

Item 3 da Fase 5, pedido e aprovado por K. Tabela em `docs/regras.md`; medição em `docs/ascensao-proposta.md`.

- **Mudou:** B também paga 1 moeda a menos; A põe uma criatura do chefe em campo nas rodadas 5 e 7 (eram três Fãs no Bis); A+ vale nas rodadas 3, 5 e 8 (eram 4 e 8); S tira 3 de vida (eram 2); S+ tira uma opção das duas ofertas de passiva; SSS tira 1 carta em todas as lutas (era +10 de vida no Rodolf) e não soma com A+.
- **Ids antigos mantidos:** `mao` é a Anomalia, `fas` é a Papelada, `plantao` é o Chefe Enfurecido (trocados em 02/01/2027) e `final` é o Chefe Promovido, por causa das runs salvas.
- **Medição:** lutas vencidas de 87% (F) a 65% (SSS), sem o salto que havia em SS. B e A quase não pesam (menos de 1 ponto, dentro da margem). O Caçador original é o que mais sofre no topo (48%).
- **Falta:** `npm run treinar` e `npm run classificar`. O pagamento em moedas usa pesos nossos para as regras novas.

## Ajustes pontuais (29/12)

Seis etapas de `docs/ajustes-proposta.md`, aprovadas por K. **Sem medir no simulador, por ordem dele.** Testes em `tests/ajustes.test.js`.

- **Ímpeto no lugar do Esquivo, em tudo:** ataca no turno em que entra e pode bater no herói com a mesa cheia. `hasKw(b, c, 'Investida')` já é verdadeiro para quem tem Ímpeto. A palavra Esquivo saiu do jogo; onde este arquivo ainda diz Esquivo, leia Ímpeto. Capanga 3/3 e Avestruz 2/2.
- **Magias de campo juntas:** `side.fields` é uma lista (era `side.field`). Diferentes ficam juntas; igual soma turnos, ou `vezes` no Caixote. Vale para os chefes. Efeito de campo novo deve percorrer a lista, e nunca olhar só o primeiro.
- **Veneno no chefe:** `side.poison`, 1 de dano por turno. `g.poisonAll` pega também o herói; `g.poisonRandom`, só quando não há criatura.
- **Ver as pilhas:** clicar no baralho (na ordem de compra), no descarte ou no baralho do chefe (abre o descarte dele). Só depois da troca inicial. `verPilha`, em `main.js`.
- **Embaralhar:** carta que embaralha algo no baralho embaralha o baralho inteiro (`intoDeck`). Regra de K.
- **Ataque do Shinobi e do Hacker:** o corte na cintura continua durante o golpe.
- **Cartas especiais:** o feixe de luz saiu. Em `especiais.js`, `EFEITOS` toca antes de a criatura, arma ou campo aparecer; `CHEGADA`, depois; `MOMENTOS`, durante a luta (menos de meio segundo). Especial nova precisa estar em `EFEITOS` ou `CHEGADA`. A Espada na Pedra não tem efeito, por decisão de K.
- **Falta:** K jogar e avaliar os desenhos.

## Planilha de 28/12 (29/12)

As 54 mudanças de cartas pedidas por K estão no jogo: `docs/ajustes-planilha-2812.md`. **Sem medir no simulador, por ordem dele.** Os ids não mudaram, por causa das runs salvas. Onde este arquivo ainda usa um nome antigo, a tabela da planilha diz o novo.

- **Baralhos:** Temporada de Caça virou **Pesk Pague** (pesca) e Rodízio Suspeito virou **Clã do Veneno** (ninjas e samurais com veneno).
- **Desenhos:** 41, em `src/ui/art/characters/planilha.js`, todos nossos, para K avaliar. Os antigos dessas cartas saíram (estão no git). As vozes das criaturas que trocaram de tema seguem emprestadas.
- **Código:** `g.nextCaptured` e `side.capNext` (próxima capturada mais barata ou com bônus), `side.dourada` (próxima arma que quebra vira Kunai Dourada, em `breakWeapon`), `side.magias` (magias da luta), ficha `hidra_ficha`. Arma agora também tem `onEnter`, ao ser jogada da mão.
- **Condições:** `aoMorrer` conta os Ao morrer ativados. Uma run só chega a 3 passivas, contando a da classe, então o Plano de Carreira pede **escolher 4 passivas com o Caçador, somando as runs** (`contaPassiva`, em `ui/conquistas.js`). Escolha nossa, a confirmar.
- **Outras escolhas nossas, a confirmar:** as Hidras 2/2 não invocam outras; "Troll" com dois L e "Mapa-Múndi" com hífen e acento.
- **Frases ocultas (`fine`):** não mudaram, e várias ainda falam do tema antigo.
- **Testar cartas novas (C)** agora lista também as cartas de descoberta.
- **Falta:** K jogar e avaliar os desenhos.

## Fase 6: terceiro baralho por classe (29/12)

Cartas revistas por K nas planilhas. **Sem medir no simulador, por ordem dele: primeiro ele joga.** Regras e tabelas na seção 2.5 de `docs/regras.md`.

- **Baralhos:** Safári sem Volta (Caçador, Rastrear), Fuga Planejada (Shinobi, Recuar) e Oficina de Garagem (Hacker, Peças). Cada um traz 10 cartas iniciais, 6 recompensas, 2 especiais e 2 passivas.
- **Regra de K:** as cartas dos baralhos 2 e 3 saem nos pacotes depois de liberadas. O terceiro é liberado ao vencer a última rodada (`LAST_ROUND`) com a classe.
- **Código:** cartas em `src/data/cards/terceiros.js`, desenhos em `characters/terceiros.js`, o que está liberado em `src/data/liberada.js` (`run.novas`, `run.terceiras`), quem não pode ser rastreado em `src/data/rastro.js`, `canRetreat` e `retreat` no motor, testes em `tests/terceiros.test.js`. Criatura nova de chefe que só funcione com ele precisa entrar em `rastro.js`.
- **Ids:** `impressora3d` e `papagaio_tradutor`, porque `impressora` e `papagaio` já existiam. Id repetido apaga a carta antiga sem aviso.
- **Testes do Caldeirão:** separados em `caldeirao1` e `caldeirao2`, para rodarem ao mesmo tempo.
- **Leituras nossas, a confirmar:** a compra do Especialista em Cofres é automática; Curto-Circuito até 6 no total; o J.I.A.D. conta para o Robô de Corda; Rastrear não pode ser recusado e, com a mão cheia, perde a criatura; Chefe do Clã com alvos aleatórios; o Caminhão atira mesmo se morrer; a lista de quem não é rastreado; frases, traduções, desenhos, efeitos das especiais e vozes emprestadas.
- **Falta:** as cartas novas no brief de imagens e as vozes próprias.

## E-Ghoul no jogo, completa (30/12)

Quarta classe, aprovada por K carta por carta. Três baralhos (Visualizou e Sumiu, Recaída e Cemitério de Pets), cinco tipos (Ghosting, Exposed, Red Flag, Recaída e Pets), 8 especiais, 9 passivas e 3 poderes. Regras na seção 2.6 de `docs/regras.md`; decisões e leituras nossas a confirmar em `docs/e-ghoul-decisoes.md`.

- **Arte da heroína:** de K. As cartas têm desenhos provisórios nossos (`characters/eghoul.js` e `eghoul2.js`) e vozes emprestadas. Ideia de K, já seguida nos provisórios: cada Ex é uma criatura diferente (goblin, orc, múmia, esqueleto etc.).
- **Código:** `eghoul.js` em `classes`, `cards` e `passives`. Em `effects.js`: `discard`, `removePile`, `fromPile`, `mill`, `bury`, `pede` e `escolhido`. Ganchos `onDiscard`, `onMyDiscard`, `onRemoved`, `onMyRemove` e `onRevive`, explicados em `helpers.js`. Janelas em `ESCOLHAS`, no `main.js`; a de várias cartas marca e confirma (`marcaEscolha`). Testes em `tests/eghoul.test.js` e `eghoul2.test.js`.
- **Alvo no meio de um efeito, a pedido de K (30/12):** o Bloqueado descartado mira na mesa com a linha rosa, a partir da carta em foco (`miraEscolha`, em `main.js`). Janela é só para escolher cartas; pedido novo de alvo deve usar a mira.
- **Feiticeira:** usa também as magias dela, pela regra de K. Magia nova precisa de uma linha em `USOS`.
- **Textão, a pedido de K (30/12):** perdeu o +1 por descarte e agora embaralha 5 cartas do descarte no baralho, além dos 3 de dano. As 5 serem aleatórias é escolha nossa, a confirmar. Medição (baralho inicial, 100 lutas por chefe, nível normal; antes, com 80): Ratos 85% → 97%, Lobo 93% → 96%, Goblins 73% → 92%, Esqueletos 61% → 82%, Slime 40% → 76%, Cogumelo 3% → 50%. As derrotas que sobram ainda são quase todas por fim de baralho. Testado e **não aplicado**: o Revirar devolver ao baralho as 2 cartas não escolhidas.
- **Medição rápida (30/12, baralho inicial, nível rápido, sem treino, margem de 10 a 15 pontos; Ratos/Lobo/Slime/Goblins/Esqueletos/Cogumelo):** Visualizou e Sumiu 91/92/75/86/80/31 (65 lutas por chefe), Recaída 95/96/85/91/65/41 (78), **Cemitério de Pets 56/92/10/46/33/0 (39), fraco demais**: compra muito, remove cartas e não devolve nenhuma ao baralho, então perde por fim de baralho. Nada foi mudado; falta K decidir. O jogador simulado não conhece a classe e pode jogar pior o Pets.
- **Nerfs, a pedido de K (30/12):** Contatos Antigos devolve à mão uma carta aleatória do descarte a cada 2 turnos (era Revirar ao descartar); invocar do descarte e Descartar mostram só 3 opções sorteadas (`sorteadas`, em `effects.js`). A carta devolvida conta como Revirada e leva os descontos do Contato de Emergência e da Casa Assombrada. Só a Lista de Contatos ficou quase sem uso (depende de Três da Manhã): falta K decidir. As medições acima são de antes disso.
- **Provisório:** classe liberada para todos.
- **Falta:** K jogar; decidir se a classe começa trancada; `npm run treinar` e `npm run classificar`; vozes próprias; cartas de descoberta; tudo dela no brief de imagens.

## Overclock mais forte (30/12)

Pedido de K, no lugar de cartas novas para o No Ar: ativa a cada 2 magias, e não uma vez por turno. A conta passa de um turno para o outro (`side.magias`), escolha nossa a confirmar. O Superaquecimento ficaria sem efeito e virou "Uma vez por turno, Overclock ativa duas vezes", também a confirmar. Passiva do jogador com `conta` agora mostra o contador no ícone (Overclock e Contatos Antigos).

- **React, a pedido de K (30/12):** custa 2 e causa 1 de dano a todas as criaturas inimigas (era custo 1, 1 de dano a um inimigo aleatório, duas vezes). K escreveu "No Ar"; lemos como o React, a confirmar.

- **Pega!, a pedido de K (30/12):** coloca 2 Cachorrinhos no descarte e embaralha 1 no baralho (era descartar até 2 e comprar a mesma quantidade). Não conta como descartar. Segue a 1 de mana.

- **Dragão Possessivo, nerf de K (30/12):** custa 6 e é 7/8 (era 5, 6/6). Segue com Ímpeto, Atropelar e descartando a mão. O nerf é a Saudade não invocá-lo mais, porque ela só pega custo 5 ou menos.

## O baralho recomeça (30/12)

Mudança de mecânica pedida por K, porque perder por fim de baralho não dava sensação de ganho. Regra na seção 1.3 de `docs/regras.md`; leia aqui qualquer "fim de baralho" mais antigo como coisa que não existe mais.

- **Regra:** com o baralho vazio, comprar embaralha o descarte de volta (`recomeca`, em `effects.js`; evento `shuffle` com `reset`; conta em `side.resets`). Vale para os chefes. O Quebra-Galho saiu do jogo; luta salva que tenha um recomeça.
- **Do Além:** palavra-chave das 12 cartas com `onRemoved` ou `onRevive`, que não voltam ao baralho. O teste cobra: carta nova com um desses ganchos precisa dela.
- **Escolhas nossas, a confirmar:** o nome Do Além; as cartas com "Ao descartar" voltam ao baralho; cartas geradas na luta também voltam; descontos se perdem; a conquista Quebrou o Galho agora pede vencer com 2 recomeços.
- **Medição final (30/12, treino refeito, 100 runs por baralho, nível rápido, margem de 10 pontos), runs vencidas por baralho 1/2/3:** Caçador 32/46/67, Shinobi 57/49/60, Hacker 40/46/33, E-Ghoul 40/31/62. Vale no lugar das anteriores. Rodadas 1 e 2: 100% em todos os baralhos. Mais difíceis: Rodolf 69%, Feiticeira 74%, Paladino 83%. Piores casos: E-Ghoul 2 contra Paladino (50%) e Feiticeira (51%), Hacker 3 contra Rodolf (56%).
- **Cuidado com `aprendido.json`:** carta de outra classe só entra pelo Freela, em cerca de 100 das 6.000 lutas. O valor dela é quase ruído.
- **Feito depois:** `npm run classificar`.
- **Patch notes de 30/12:** completas, com a E-Ghoul, o baralho que recomeça e as mudanças do Hacker. A `main` recebeu tudo em 30/12, a pedido de K, inclusive a E-Ghoul.

## Fuga Planejada mais fraca (30/12)

Nerf de K no terceiro baralho do Shinobi, que dominava a mesa desde o começo: Ninja de Meio Período causa 1 de dano ao entrar (era 2) e Batedora de Carteiras dá +1 de ataque à arma (era +2). O Recuar não mudou.

## Pacote de ajustes de 30/12, noite (na main desde 30/12, a pedido de K)

Números de K, depois da listagem de cartas, passivas e chefes.

- **Cartas:** Especialista em Cofres sem a cura; Caçadora de Lendas desconta 2 (era 3); Cerberuszinho causa 2 de dano duas vezes (era 3); Casa Assombrada não tira mais opção; Pacote de Petisco também compra 1 carta; Confra custa 3 (era 4).
- **Passivas:** Segunda Chance volta com 10 (era 1); Capacete de Obra anula 2 danos; Cupom vale para custo 3 ou mais; Café da Guilda começa a luta com 1 de mana máxima a mais, como os chefes, sem passar do limite de 7; Relógio Adiantado dá 1 de mana a mais em todos os turnos (era nos 2 primeiros) e chega a 8; Mira de Fliperama também dá +1 de durabilidade no primeiro arremesso do turno, antes do desgaste; Lista de Contatos faz Contatos Antigos devolver 2 cartas; Treinamento Pesado +2/+2.
- **Chefes:** Slime 18 de vida, Gosminha a 1, Médio 2/3 a 2 e Gordo 4/4 a 4. Esqueletos 24 de vida, Esqueleto 2/2. Cogumelo 22 de vida, Esporo 2/3, Cogumelão 4/5. K aceitou mexer na vida destes três.
- **Outros chefes, pedidos por K:** Troll Demolidor volta a gerar um Pedregulho (a Pedrinha saiu do jogo); Silverpawn bate com a Pata em todo turno, Urso Punk 3/3 e Ex-Baixista 4/4; Medusa com Sátiro 4/5 e Convidado de Pedra 2/5; Guerreira com Papagaio 3/3, Zé Lootinho 2/5 e Sábio 4/6; Disco com Homenzinho Verde 2/1 e Vaca 3/3; Mímico copia em 2/2.
- **Disco e Mímico, decididos por K:** a passiva do Disco virou Clonagem (a cada 3 turnos, a criatura mais forte volta para a mão e fica um clone 3/3 do lado dele; o nome é nosso). O Mímico mantém a Imitação, com Cadeira Mordedora 3/3 e Armário Faminto 4/5. Testes: Disco 83%, Mímico 88% (60 lutas).
- **Baralhos fracos, reforço pedido por K, números nossos:** Rescisão também compra 1 carta (Caçador 1, runs 40%). Hacker 1: Robô Aspirador 2/3, Drone de Café 2/5 e Suporte Técnico 4/4 (48% → 58%). Hacker 3: Robozinho 2/1, R.C. 001 3/2 e Monitoria 2/4 (30% → 53%). 40 runs por opção, margem de 15 pontos. Testados e **não aplicados**: Peça custando 0 (Hacker 3 a 68%), Baixar Mais RAM a 1 (Hacker 1 a 40%).
- **Medusa, decidida por K:** além dos óculos, destrói a cada 3 turnos a criatura do jogador com mais ataque. Teste: 97% → 89% (96 lutas). Mais dano das cobras, olhar em todo turno, pedra na mais forte, Atena e cartas mais baratas não mudaram nada (96 a 100%).
- **Medição com o pacote (60 runs por baralho, nível rápido, sem treinar de novo, margem de 12 pontos), runs vencidas por baralho 1/2/3:** Caçador 25/47/60, Shinobi 48/37/58, Hacker 27/47/27, E-Ghoul 52/38/63. Lutas vencidas: Slime 98, Esqueletos 97, Cogumelo 95, Silverpawn 93, Guerreira 94; Troll, Mímico, Disco e Medusa seguem em 98 a 99. O peso caiu nos baralhos originais: Cogumelo 77% (Caçador 1) e 68% (Hacker 1), Esqueletos 76% (Hacker 1), Silverpawn 70% (Caçador 1).
- **Moeda da rodada, regra de K (na main desde 30/12):** toda rodada, da 1 à 9, paga 1 moeda em qualquer classe (`MOEDA_RODADA`). No quadro, quem paga é o mais difícil para a classe; se um for bem mais difícil na média das classes, é ele para todas (`BEM_MAIS_DIFICIL`, 5 pontos, número nosso). Chefe mais difícil, como a Arqueira, paga mais. Valores aprovados por K, no contrato F e contando a moeda da rodada: Feiticeira 3; Medusa, Paladino e Arqueira 2; os outros 1 (`PAGA` e `pagaMais`, em `contratos.js`, pela média das classes). O Flautista ficou a 0,2 ponto de pagar 2. Ao rodar `npm run classificar` de novo, confira se os quatro continuam.
- **Tabela de dificuldade refeita (30/12, 240 runs por classe, contando quem perde e continua):** `vitorias.js` agora inclui a E-Ghoul medida. Médias mais baixas: Feiticeira 73, Rodolf 74, Medusa e Paladino 84, Arqueira 90.
- **Medição da versão publicada (60 runs por baralho, margem de 12 pontos), baralho 1/2/3:** Caçador 22/28/65, Shinobi 50/38/55, Hacker 33/55/42, E-Ghoul 43/45/58. Medusa 86%, Disco 90%, Mímico 98%. **Caçador 1 e 2 são os mais fracos.**
- **Reforço do Caçador 1 e 2 e do Hacker 1, aprovado por K (na main desde 30/12):** Hora Extra e Ctrl+V também compram 1 carta, com recarga 4 (era 3); Rede de Pesca custa 1 (era 2); Kit de Boas-Vindas também compra 1 carta; Nuvem Ilimitada dá 2 Scripts Prontos na mão (eram 3 no baralho; agora é o dobro do Backup na Nuvem). Medição antes e depois, 60 runs, só com os poderes e a Rede: Caçador 23 → 52, 42 → 65, 63 → 65; Hacker 42 → 63, 37 → 57, 47 → 62. **Testados e não aplicados:** Reposição com +1/+1 (80% ou mais), +1 de vida (Caçador 3 a 80) ou +1 de ataque; Overclock comprando a cada 4 ou 6 magias; subir números de uma carta só quase não muda nada. Captcha e Assinatura Premium seguem fracas: aumentar o número não resolveu.
- **A moeda da rodada parece ter deixado o jogo mais fácil:** baralhos hoje entre 50% e 70% (40 runs), fora esses três. Poderes alternativos (40 runs): Entrevista em Grupo 75% e 63% (Caçador 1 e 2), Desfazer 75% (Hacker 1).
- **Oficina de Garagem:** Caixa de Ferramentas embaralhando 2 Peças piorou de 43% para 18%: não usar.
- **Luta arrastada:** do turno 30 em diante, os dois heróis sofrem 1 de dano por turno (`LONG_FIGHT` e `arrasta`, em `turns.js`). O Cemitério de Pets podia ficar sem baralho e sem descarte e a luta não acabava.

## Medidor de moedas e selo de equipamento (30/12)

Pedidos de K. **Medidor:** moedas da bolsa no canto de cima, à direita, em toda tela entre as lutas (`medidor`, em `main.js`); a loja mantém a bolsa dela. Não aparece durante a luta, escolha nossa. **Equipamento:** passar o mouse no selo mostra a carta dele à esquerda, e o "+N" lista os que não couberam. O texto dos equipamentos saiu da carta da criatura em foco, porque transbordava; continua na janela do botão direito.

## Junção com a main e simulador (30/12)

- **Junção:** a `main` (login, patch notes, luta mais leve, inimigo que desgasta) foi juntada no ramo da E-Ghoul. A `main` ainda não tem a E-Ghoul. Em 30/12 a `main` foi juntada de novo, a pedido de K, no ramo `claude/focused-maxwell-opr5tx`, com a tela Testar cartas novas em páginas, que inclui a E-Ghoul.
- **Ferramentas:** `treinar`, `simular`, `estrategias`, `classificar` e `referencia` agora incluem a E-Ghoul e o terceiro baralho de cada classe. `treinar` e `simular` usam todos os núcleos (`tools/paralelo.mjs`) e repetem o mesmo resultado. Novos: `npm run treinar -- 200 --teste` (não grava) e `npm run simular -- 100 eghoul normal --terceiro`.
- **Treino não rodado, a pedido de K:** `aprendido.json` e `vitorias.js` não mudaram. A E-Ghoul segue sem valores aprendidos.

## Patch notes (29/12)

Pedido de K: botão no menu com as notas da atualização. A primeira traz tudo de 29/12, e as mudanças mostram a carta como era e como ficou.

- **Janela:** abas Novidades, Cartas (por classe e neutras), Chefes (passivas e cartas) e Contrato (ascensão). Clicar em uma carta amplia a versão clicada.
- **Dados:** `src/data/notas.js`, a nota mais nova primeiro. Só guarda como era; o "agora" vem do jogo ou da nota seguinte. **Toda mudança de carta, passiva ou característica precisa entrar na nota do dia.**
- **Nota nova:** `npm run notas -- <commit de antes>` escreve as listas. Depois, escreva as novidades e traduza em `en.js` e `es.js`.
- **Código:** `src/ui/notas.js`; testes em `tests/notas.test.js`. Desenhos que saíram do jogo ficam em `characters/antigas.js`. Ao trocar o desenho de uma carta, leve o antigo para lá e aponte com `arte`.
- **De fora, de propósito:** trocas só de redação e a passiva secreta do Rodolf (com as Presas do Javali), para não estragar a surpresa.
- **Junção:** o ramo `prd-fases-0-1` (Fases 0 a 6) foi juntado aqui com a "Versão sempre atual".

## Tela de baralho com três caixas (30/12)

K achou os botões de poder espremidos ao lado dos três baralhos. As caixas ficaram um pouco mais estreitas e começam mais à direita, e os poderes têm mais espaço entre si e até a primeira caixa (`.poderes` e `.deck`, em `jogo.css`). Conferido em 1920x1080 e 844x390, nos três idiomas.

## Luta mais leve (30/12)

K achou o jogo pesado. Medido no navegador sem placa de vídeo, com 6 criaturas em campo; falta ele confirmar no PC dele. O visual não mudou.

- **Desfoque das janelas:** é uma foto pequena e borrada da mesa, feita ao abrir (`src/ui/nevoa.js`, classe `.nevoa`), e o que está atrás para de se mexer. K ainda achou travado só com a pausa: a carta entrando caía para 9 quadros por segundo, e agora fica em 60. Não volte para `backdrop-filter`, que refaz a tela inteira a cada movimento. Só na qualidade Completa. A foto só leva imagens e fundos de cor.
- **Contorno azul:** a respiração da criatura foi da imagem para a `.fig`, que leva o contorno (`respira`, de 45 para 60). Não ponha animação contínua dentro de um elemento com `filter`: o filtro é refeito a cada quadro.
- **Correção:** `paraGolpe`, em `main.js`, não cancela mais a respiração do chefe que ataca com arma.
- **Se ainda pesar:** o próximo é o efeito do T. Rex (foi de 23 para 37 quadros por segundo) e o do Satélite (de 34 para 54).

## Inimigo não trava mais (30/12)

Pedido de K: o inimigo ficava parado diante de uma criatura grande. Agora ele a desgasta quando ela vale mais que a atacante e pode morrer em 2 turnos, com as mais fracas primeiro; se não der, espera. Código: `cerco` e `bestAttack`, em `src/engine/ai/index.js`; regra na seção 1.10 de `docs/regras.md`.

- **Medição:** a dificuldade não mudou além da margem. `npm run referencia -- 60`, lutas vencidas antes e depois: Caçador 86/86 e 89/90, Shinobi 90/90 e 91/91 (original e novo). Hacker, 130 runs por baralho em outras sementes: 89/90 e 87/88; runs vencidas 32/33 e 25/28. `vitorias.js` não foi refeito.

## Testar cartas novas em páginas (30/12)

Pedido de K: a lista passava da tela. Agora são 18 cartas por página (`POR_PAG`, em `main.js`), com setas dos lados. As escolhidas continuam ao trocar de página e aparecem embaixo, em "Na mão"; clicar em uma tira da lista. Conferido em 1529x998, 1920x1080 e 844x390.

## Login (29/12)

Pedido de K: login simples, com e-mail e senha, para levar o progresso a outro aparelho, de graça. **Ligado em 30/12** no projeto `guildforhire` do Firebase, criado por K (plano grátis). Funcionamento e código em `docs/login.md`.

- **Tela:** botão redondo de conta, só no menu, ao lado de Ajustes. Os botões do menu não mudaram.
- **Testado** no emulador do Firebase com dois aparelhos: junção, queda de internet, conflito de run, troca de conta, apagar conta e acesso à conta alheia. No projeto real (30/12): criar conta, entrar em outro aparelho, regras de acesso e apagar conta. **Falta** ver a chegada do e-mail de Esqueci a senha.
- **Escolhas nossas, a confirmar:** textos e desenho do botão, e o botão Apagar a conta.
- **Junção com as Fases 0 a 6 (29/12):** textos em inglês e espanhol, histórico da luta também na conta e o botão encostado em Ajustes. Conferido no navegador com um servidor de mentira, e não com o Firebase.

## Quadro da missão consertado (30/12)

K viu o informativo do Rodolf e do Lince quebrado. A caixa roxa dos patch notes usava a classe `.par`, a mesma das habilidades na tela da missão, e estragava todo chefe com duas passivas ou mais. Agora ela só vale dentro de `.pares`. Classe nova no CSS: confira antes se o nome já existe. Conferido nos 24 chefes, em 1920x1080 e 844x390, nos três idiomas.

## Tutorial (30/12)

Pedido de K: uma luta simulada que apresenta os conceitos de forma resumida, com o controle do jogador a partir do segundo chefe. Só para jogador novo, e só se ele quiser.

- **Quem vê:** quem nunca jogou (sem run salva, sem Ficha, também na conta) recebe o convite ao clicar em Nova run: Fazer o tutorial ou Já sei jogar. Uma resposta por aparelho (`guild-for-hire.tutorial`); fechar com Esc não conta como resposta.
- **Como funciona:** começa uma run normal do Caçador, baralho original, contra o Rei dos Ratos. A luta se joga sozinha em 4 turnos, com 13 falas da atendente. Dá para pular a qualquer momento. Depois vêm o pagamento, a passiva e o quadro da rodada 2, já com o jogador.
- **Escolhas nossas, a confirmar:** textos, Caçador fixo, chefe começando com 6 de vida para a luta ficar curta, e a vitória da demonstração pagar a recompensa normal. Ela não conta na Ficha nem nas conquistas (`demo` em `run.stats`). Sair no meio recomeça a demonstração.
- **Para testar:** `index.html#teste`, botão Testar tutorial no menu. Não mexe na run salva.
- **Código:** mesa e roteiro em `src/engine/run/tutorial.js`; balão em `src/ui/tutorial.js`; `demonstra`, em `main.js`. **Mudou uma carta do roteiro ou do Rei dos Ratos?** `tests/tutorial.test.js` acusa se a luta não fechar ou se uma fala deixar de ser verdade.

## Pacote de QoL (31/12)

Itens escolhidos por K. Nenhuma regra mudou. Testado no Chromium, em 1280x720 e 844x390 com toque simulado; **falta K conferir no iPhone**.

- **Cartas no toque:** segurar o dedo (0,42 s) abre a inspeção, porque o iPhone não manda `contextmenu`; o código dispara um no elemento tocado, então carta nova só precisa tratar `contextmenu`. Tocar em carta que não dá para jogar mostra a carta em foco. Fim de `main.js`.
- **Sineta, regra de K:** aviso visual quando não resta jogada (balança, halo e placa amarela), sem nunca impedir de encerrar antes. Oferenda e Recuar disponíveis contam como jogada. `.fim`, em `jogo.css`.
- **Nova run:** pede confirmação se há run salva (`contrata`).
- **Ver baralho** também nos pacotes e na passiva. **Sair** também na loja e na carta especial.
- **Ver baralho** também na loja, e filtro **Só o que falta** nas conquistas (`soFalta`, em `conquistas.js`; vale para todas as abas até fechar o jogo).
- **Vozes do ElevenLabs (31/12):** a horda do Rodolf inteira, `chefe_rodolf` e `chefe_javali`, e as 37 criaturas da E-Ghoul. O plano grátis limita gerações por minuto (umas 10 seguidas). Fluxo "Guild for Hire - vozes Rodolf e E-Ghoul", cerca de 5 créditos por som de 1,5 s. Só foram medidas, ninguém ouviu ainda.
- **Recusado por K:** dança do Alfa no ritmo da música (feita e removida em 01/01, commit `3e18fa6`), prévia de dano e falas dos chefes (feitas e removidas em 01/01, antes de publicar; estão no git, commit `f63c0a0`). Não propor de novo.
- **Ainda sem decisão de K:** progresso da descoberta na luta, gráfico de custos em Ver baralho, Fumaça e redução de dano juntas.

## Trava da luta, toque e nome do baralho (01/01/2027)

Pedido de K, depois de uma revisão do projeto. Nenhuma regra mudou.

- **Luta não trava mais:** animação que falha é pulada, a mesa é redesenhada e a jogada segue (`toca`, `pulaAnimacao` e `limpaEfeitos`, em `main.js`). O erro aparece no console. Efeito novo que deixa elemento solto na tela precisa entrar na lista de `limpaEfeitos`.
- **Toque no celular:** Ajustes, Sair, Histórico e Conta têm área de uns 44x37 px em 844x390 (eram 23x23), com o mesmo desenho e mais espaço entre eles. Por isso o medidor de moedas e a esteira foram ajustados. Fim de `jogo.css`, só com `.cel`.
- **Caixa do baralho:** nome longo encolhe (`--l`, o número de letras), e a descrição de três linhas cabe também em 1280x720.

## Testes no GitHub e medição (01/01/2027)

- **Testes automáticos:** `.github/workflows/testes.yml` roda a cada envio: monta, `npm test` e confere se o `dist` corresponde ao `src`.
- **Medição:** `docs/medicao-0101.md`. Treino refeito e gravado. **`vitorias.js` não foi trocado**: a tabela nova muda as moedas de Feiticeira, Medusa, Paladino e Arqueira, aprovadas por K. **Falta K decidir** isso, o começo fácil (rodadas 1 a 3 em 96% ou mais) e o Shinobi, agora a classe mais fraca (47% das runs).

## Troll da Ponte mais forte (01/01/2027)

Opção C, escolhida por K entre as testadas: o Troll quase não feria o jogador (sobrava 97% da vida).

- **Mudou:** Regeneração também causa 2 de dano ao jogador quando o Pedregulho mata; Cabra 3/2 (e as do Rebanho), Trollzinho 2/4, Demolidor 2/4, Ciclope 3/4, Engenheiro 5/5. A vida dele não mudou.
- **Medição (144 lutas, nível rápido):** vitórias 100% → 97%; vida que sobra 97% → 65%, perto da Bruxa (61%) e do Alfa (63%). Só dar corpo às criaturas ou baratear o Pedregulho quase não pesava. K deixou a Bruxa e o Alfa como estão. Praga com 2 de dano fixo: 90% de vitórias, forte demais.
- `vitorias.js` segue sem essa mudança.

## Sem compra no primeiro turno (01/01/2027)

Regra de K: no turno 1 o jogador fica só com as 3 cartas da mão inicial (`startTurn`, em `turns.js`). O chefe compra desde o primeiro. O tutorial começa com 3 cartas.

- **Medição (45 runs por classe, nível rápido, sem treinar de novo; margem de uns 14 pontos), runs vencidas antes e depois:** Caçador 76 → 49, Shinobi 49 → 31, Hacker 56 → 73 (ruído provável), E-Ghoul 53 → 47; total 58 → 50. O Shinobi original é o mais fraco (13%, só 15 runs).

## Anomalias no A+ (01/01/2027)

Pedido de K, como nas Dungeon Runs do Hearthstone: um efeito sorteado por luta, que vale para os dois lados. Troca o Corte de Pessoal (A+), em toda rodada. A lista e os nomes são nossos.

- **Onde fica:** `src/data/anomalias.js` (textos, números e sorteio por `anomaliaDe(run)`, sem mexer em `run.rng`). O motor lê `anomalia(b)`; `b.anomalia` guarda o id. Evento `anomalia` para a tela. Testes em `tests/anomalias.test.js`. O id da característica continua `mao`, por causa das runs salvas.
- **Medição (contrato A, rodadas 3, 5, 7, 8, 9 e 10, 216 lutas cada, margem de uns 6 pontos), vitórias:** sem anomalia 79%; carta a menos 75%. Vidro Fino 63, Hora do Rush 70, Academia Aberta 75, Conta Dividida 75, Queima de Estoque 80, Café Forte 83, Piso Molhado 87, Reunião Geral 88. Dia de Mudança (92) e Substituto Imediato (94) saíram, aprovado por K, e entraram Portas Abertas (68) e Ar-Condicionado Quebrado (74). Média das dez: 76%, um pouco mais difícil que o A. Testadas e descartadas: Corte de Verba, -4 de vida nos dois heróis (76), e Inflação, primeira carta +1 (83).
- **Tela da missão, pedido de K:** com contrato, os três botões cabem dentro do papel (`.acoes.tres`), e a paga foi para o lado do pedido.

## Chefe Promovido no SSS (01/01/2027)

Escolha de K no lugar de Juros sobre Juros: cada chefe ganha também a passiva de outro chefe. Nenhum contrato tira mais carta do jogador. O id continua `final`.

- **Onde fica:** `src/data/promovidas.js` (lista, `serve` e `promovidaDe(run)`). Passiva nova de chefe só entra em `PROMOVIDAS` se funcionar com qualquer baralho e se o texto servir a qualquer chefe ("dele", sem nome próprio). Entra no fim de `sides.enemy.passives`: na tela, o ícone do javali é achado pela classe `secreta`.
- **Medição (216 lutas, mesmas rodadas):** SS 72%, SSS antigo 68%, Chefe Promovido 60%. As mais duras parecem Imitação e Clonagem, mas são só 12 lutas de cada.
- **Tela da missão:** duas etiquetas embaixo do retrato, que fica menor; no Rei dos Ratos elas vão lado a lado, à direita.

## Kunai 1/2 no Shinobi (01/01/2027)

Escolha de K para reforçar o Shinobi, que caiu com o primeiro turno sem compra. A Kunai era 1/1. Vale na passiva da classe e na Colecionadora. O Cinto Cheio continua dando uma Kunai 2/2; com a Kunai Premium, ela fica 2/3.

- **Medição (96 runs, nível rápido, margem de 10 pontos; nela o Cinto dava 2/3), runs vencidas:** hoje 27%, Kunai 1/2 40% (baralhos 34/38/47).
- **Testado e não aplicado:** arma nova herdar ataque e durabilidade da antiga (44%, **recusado por K: muito forte**), herdar só o ataque (36%), no máximo +2 (32%), trocar de arma comprar 1 carta (41%), sofrer 2 a menos ao atacar criaturas (38%), armas iniciais com +1 de durabilidade (27%), +2 de vida (29%), começar com uma Kunai (23%).
- **Pista que fica:** trocar de arma apaga as melhorias, então a segunda arma encalha na mão (Katana jogada em 17% das vezes).
- **Simulador:** em casos raros, o jogador simulado repete uma jogada planejada com um alvo que já saiu e para com "Alvo inválido". É defeito de `tools/jogador.mjs`, não do jogo.

## Mais perfis de jogador no simulador (02/01/2027)

Pedido de K: jogadores simulados mais variados. Nenhuma regra ou carta mudou.

- **Onde fica:** `ESTILOS`, em `tools/jogador.mjs`, agora com 16 perfis. Habilidade: aleatório, iniciante, distraído, casual, mediano, atento, equilibrado. Estratégia: agressivo, paciente, limpa-mesa, enxame, só carta grande, fiel ao tipo, baralho enxuto, colecionador, sem loja. Nomes e números são nossos.
- **Comando:** `npm run estrategias -- 8 todas rapido --perfis=casual,mediano`. O relatório abre com um resumo por perfil.
- **Medição (96 runs por perfil, nível rápido, margem de 10 pontos), runs vencidas / lutas vencidas:** aleatório 0/16, iniciante 0/34, distraído 0/46, casual 1/49, mediano 6/74, atento 19/80, equilibrado 60/95, agressivo 35/89, paciente 58/94, limpa-mesa 40/89, enxame 41/90, só carta grande 46/91, fiel ao tipo 31/88, baralho enxuto 73/97, colecionador 19/83, sem loja 46/93. Falta calibrar com gente jogando.
- **Recusar pacote com 18 cartas ou mais (168 runs por opção, equilibrado):** sempre pegar 56%; recusar e remover a pior carta (regra atual) 71%; recusar sem remover 54%. A remoção grátis vale uns 18 pontos (margem de 9). Virou a mudança da seção seguinte.
- **"Alvo inválido":** o jogador simulado agora confere cada jogada antes de repetir o plano. O erro não foi reproduzido. O `referencia` deu os mesmos números de antes em 36 runs.

## Papelada e Chefe Enfurecido (02/01/2027)

Pedido de K: as regras que punham uma criatura do chefe em campo (Casa Cheia, A; Chefe de Plantão, SS) não davam dificuldade nem graça. K escolheu manter desde a rodada 1, com 2 Formulários. Publicado em 02/01/2027.

- **Papelada (A, id `fas`):** `PAPELADA` Formulários entram no baralho em `mulligan`, depois da troca, para nunca virem na mão inicial. O Formulário é ficha, em `cards/fichas.js`, e aparece nas Neutras do compêndio.
- **Chefe Enfurecido (SS, id `plantao`):** `enfurece`, em `deaths.js`. A mana máxima não passa de 7. Evento `furia`.
- **Medição (144 runs por linha, nível rápido, quem perde continua; lutas vencidas, margem de uns 3 pontos):** F 94%; A sozinha 92 antes, 91 agora; SS sozinha 91 antes, 92 agora. Contrato SS inteiro: 77 antes, **69 agora**; com 1 Formulário 74; com as duas regras só da rodada 4 em diante 74. A queda está nas rodadas 2 e 3 (90→72 e 78→58). Pesos: .4 e .35.

## Recusar por moeda e loja maior (02/01/2027)

Pedidos de K, publicados por ordem dele em 02/01.

- **Recusar os três pacotes dá 1 moeda** (`MOEDA_RECUSA`) e não tira mais carta. Remover carta é só na loja, por 2 moedas (era 1).
- **Loja com 4 opções** (`SHOP_OPTIONS`, eram 3). Remover uma carta aparece sempre com 2 moedas ou mais, menos com o baralho no mínimo; escolha nossa. Estoque Baixo mostra 3.
- **Rolar a loja por 1 moeda** (`rollShop`, em `run/shop.js`), quantas vezes quiser. Escolhas nossas: precisa de 3 moedas, para sobrarem 2; o que já foi usado não volta; saem primeiro as opções que não estavam à mostra; frase da atendente a confirmar.
- **Loja também na rodada 7**, sugestão nossa a pedido de K. Paga 2, e a da 9 caiu de 4 para 2: o total segue 9.
- **Medição (168 runs por opção, equilibrado, nível rápido, sem treinar de novo), runs vencidas, sempre pegar / recusar com 18 cartas ou mais:** regra antiga 56/71; recusa por 1 moeda e remoção a 1, com a loja nova, 51/64; **remoção a 2 (publicada) 48/67**, diferença de 19 pontos (margem de 9). O preço não reduziu a vantagem de recusar. Só a recusa sem prêmio empatou (56/54, na loja antiga). **Falta K decidir** se muda de novo. Shinobi: 29% pegando, 62% recusando (42 runs cada).
- **Perfis:** os números da seção anterior são de antes desta mudança. `vitorias.js` não foi refeito.

## Shinobi: armas encalhadas e Caixa de Kunais (02/01/2027)

- **Caixa de Kunais, a pedido de K:** também compra 1 carta a cada turno, junto com o dano da Kunai (3 no total), e custa 3 (era 2). Medição (660 lutas pareadas, 2 cópias a mais, margem de 5): de -9 para +7.
- **O que puxa o Shinobi para baixo (8.400 lutas, rodadas 6 a 10, recompensas sorteadas):** excesso de armas. 40% delas terminam a luta na mão (criaturas 6%, magias 11%). Vitórias com até 4 armas no baralho 60%; 5 ou 6, 51%; 7 ou 8, 43%; 9 ou 10, 33%.
- **Duas cópias a mais, nas mesmas 660 lutas (margem de 5):** Yari -13, Treino na Cachoeira -11, Nunchaku -11, Garantia Estendida -10, Caixa de Kunais -9 (antes da mudança); Mestre da Furtividade -4, Aprendiz do Clã +4, Acertou, Ganhou +6, Especialista em Cofres +14.
- **Trocar de arma comprar 1 carta: recusado por K** (subia de 37% para 53% das runs).
- **No máximo 1 arma por pacote, aprovado por K e publicado** (`makePacks`, em `run/rewards.js`; 300 runs, antes da Caixa nova: 37% para 45%; pegando tudo, 21% para 33%). Yari e Nunchaku com 2 de ataque somam 3 pontos, dentro da margem.
- **Recusar sem moeda, com a loja nova:** 65% das runs, contra 67% com a moeda. A moeda não é a causa da vantagem de recusar.

## Depois

- **Ajustes pontuais:** feitos.
- **PRD:** Fase 2 concluída. Fase 3 (idiomas) feita, falta K conferir. Fase 4 feita, menos as falas, que K recusou, e os sons do Caçador. Da Fase 5, K pediu só a dificuldade da Ascensão, já feita.
- **Planilha de cartas de 28/12:** feita (seção acima). Próximo na ordem de K: Fase 6 e só então o simulador.
- **Fase 6 (terceiro baralho por classe):** **feita em 29/12, sem medir** (seção "Fase 6"). Falta K jogar e só então treinar, simular e classificar. Cada baralho é liberado ao vencer o último chefe da run com a classe (hoje, o Rodolf). Hacker revisto por K; Shinobi revisto por K na planilha; Caçador refeito com Rastrear (escolhe 1 de 3 criaturas do jogo e leva uma cópia), revisto por K na planilha. K pediu para não rodar o simulador antes de tudo pronto.
- **Fase 7 (quarta classe):** só análise, a pedido de K (29/12), em `docs/fase-7-proposta.md`: Mestre de RPG (dados, nossa recomendação), Viajante do Tempo (cartas adiadas) e Lutador (paga com a vida). Depois K pediu uma classe de descarte: proposta D. **Aprovados: Descartar e Revirar.** Invocar do descarte e remover cartas dele ficam só no texto, sem palavra-chave. Personagem, direção de K: necromante com base em uma e-girl, sem nome de classe comum de RPG. **Nome aprovado: E-Ghoul.** Ordem de K, uma etapa por vez: baralho 1 com passiva e poder (passiva escolhida por K: na primeira vez em cada turno que você descartar uma carta, Revirar; poder com 3 descartes e recarga 5; cartas revistas por K em 29/12, com leituras nossas a confirmar; o Namorado Vampiro fica sem limite e a IA do inimigo deve focar nele, com o plano no documento), baralho 2 (Recaída, revisto por K), baralho 3 (Mapa Astral, tema de signos e tarô, proposto, falta K revisar; ele recusou o tema de quarto e rituais), recompensas de cada tipo, passivas da classe e cartas especiais. K descartou a ideia da Vó.
- A cópia do PRD em Downloads tem uma seção a mais, "Ajustes Pontuais". O que faltava, não comprar no primeiro turno, foi feito em 01/01/2027.
- Achar um lugar para o gráfico de custos do baralho, que K mandou tirar da caixa porque quebrava o texto.

- Ajustar os números do Rodolf com K e dar a ele vozes e imagens próprias (falta no brief).
- Terceiro inimigo das rodadas 8 e 9.
- Gerar o Lote 1 de imagens (`docs/redesign/GUILD_FOR_HIRE_GPT_ASSET_BRIEF.md`), usando as 4 artes do Lote 0 como referência.
- K ainda não disse se a esteira que pediu era mesmo a das rodadas.
