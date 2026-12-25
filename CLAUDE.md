# Guild for Hire: contexto e progresso

@AGENTS.md

Siga as instruções de `AGENTS.md` antes de qualquer tarefa. Este arquivo guarda o estado do projeto. Atualizado em 25/12/2026.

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
- **Frases de piada:** só aparecem no Compêndio, na carta ampliada. No resto do jogo a carta mostra só o efeito, e a carta sem efeito fica com a caixa vazia.
- **Não aprovado:** `docs/redesign/04_PROPOSTAS_NAO_APROVADAS.md` e os inimigos de `docs/redesign/06_DIRECAO_E_IDEIAS.md`.

## Rodadas 4 a 7 (feito em outra máquina, juntado em 25/12)

O commit "Ajustes" foi feito sem os commits de 24/12 e os dois foram juntados num merge. A run vai até a rodada 7 (`LAST_ROUND = 7`), com loja, cartas especiais, passivas de boss, Compêndio, modo de teste (tecla D) e música. O registro dessas decisões está em `docs/plano.md`.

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
- **Hacker reduzido, a pedido de K:** Drone de Café 2/3 (era 3/3; passou por 1/4) e Robô Aspirador 2/2 (era 2/3). Simulador, 1.000 runs por classe até a rodada 7: Hacker 43% (54% antes), Caçador 33%, Shinobi 33%. Ponto fraco do Hacker: Troll da Ponte (60%) e Cogumelo Tóxico (80%), em parte por acabar o baralho.
- **Neutras:** agora são 10, limite pedido por K. As 7 novas têm desenho próprio (Irmão Gêmeo do Mal, Estátua Viva, Bardo de Uma Música Só, Herói Atropelado, Taverneira de Vassoura, Capa Esvoaçante, Fogueira de Descanso) e esperam ajustes dele. O `aprendido.json` do simulador ainda não as conhece: rode `npm run treinar` antes de medir. K recusou Galinha Vingativa, Chinelo Teleguiado e Dragão Vegetariano, e pediu menos cartas sem efeito.
- **Aventureiro Aposentado:** 3/4 e agora compra 1 carta na primeira vez que sofre dano (gancho `onHurt`). Nenhuma neutra ficou sem efeito.
- **Neutra nos pacotes:** a chance subiu de 30% para 45% por pacote, a pedido de K.

## Cenários das lutas (25/12)

O chão de tábuas com faixas parecia uma esteira parada. K escolheu trocar por um lugar parado para cada inimigo, sem animação. Os 18 cenários novos são SVG, em `src/ui/cenas.js`; o porão do Rei dos Ratos continua com a arte dele. O fundo da guilda (menu e telas entre as lutas) virou um assoalho comum. Na luta, nada de faixas horizontais no chão, para não voltar a parecer esteira. K ainda não avaliou os desenhos.

## Loja (25/12)

- **Regra de K:** 7 opções no total, só 3 aparecem por visita, sorteadas, e cada uma só pode ser usada uma vez. Preços e efeitos em `docs/regras.md`, seção 1.11.
- **Código:** `src/engine/run/shop.js` (regras), `TELA.loja` e `usaLoja` em `main.js`, desenhos em `src/ui/art/characters/loja.js`. Quem atende é uma funcionária com o uniforme da guilda; K não quis o mímico.
- **Escolha nossa, para K avaliar:** sempre vem pelo menos uma opção de 1 moeda.
- **Para testar:** menu, Testar luta, "Abrir a loja".
- **Dados da run:** `run.bonusHp` guarda a vida da Marmita e vai para `createBattle`.

## Leitura das cartas do inimigo (25/12)

K achou rápido demais. Agora toda carta do inimigo para à esquerda pelo tempo de ler (1,1 s mais 20 ms por letra nas magias, até 3 s), uma linha rosa mostra o alvo e a carta voa até ele. Um toque na tela adianta. Código: `apresenta` e `leitura`, em `main.js`.

## Desempenho (25/12)

K achou o jogo pesado e pediu que as imagens carregassem só quando preciso.
- **`dist` agora tem mais arquivos:** `jogo.js`, `jogo-estilo.css`, `musica.js` e a pasta `arte`. Copie todos ao mover o jogo.
- **Imagens:** cada `.webp` fica solto em `dist/arte` e carrega quando aparece. Os desenhos SVG das cartas e os cenários são montados no primeiro uso.
- **Trilha:** carrega depois do primeiro toque e só com o som ligado. O ruído de escritório não entra mais no jogo montado.
- **Fora da luta:** a classe `fora` no `#stage` esconde a mesa, para ela não animar por trás das telas.
- **Cartas da mão:** a sombra é `box-shadow`. Não volte para `filter`, que é caro em carta que se mexe.
- **Fundo parado, a pedido de K:** o cenário não acompanha mais o mouse. Ele só treme nos golpes.
- K ainda não confirmou se ficou leve no PC dele.

## Balanceamento e design das cartas (começou em 25/12)

K manda uma carta por vez, com o que muda. O que ele não citar fica como está.

- **Goblin Estagiário:** a arte agora fica dentro da moldura, sem cobrir o nome. Fundo novo, o balcão da guilda com pilhas de papel, em `src/ui/art/fundos.js`.

- **Caçador, a pedido de K:** Goblin de Patinete custa 2 (era 1), Dragão de Bolso 3/4 (era 4/4), Contrato de Exclusividade custa 3 (era 2). Minotauro Personal perdeu Atropelar e, ao entrar, destrói uma criatura inimiga escolhida (não o chefe). Fênix Teimosa só volta para a mão no fim do turno (`recallLater` e `returning`) e ganhou desenho novo, de pássaro.
- **Shinobi, a pedido de K (armas fortes demais):** Katana da Família 4/2 e Espada de Segunda Mão 3/2 (eram 3 de durabilidade). Clones em Oferta: três Clones 1/1 sem Oferenda. Raposa de Recados: a Oferenda dá só +1 de ataque. Afiador Ambulante virou um tengu, só com o efeito ao entrar e sem frase. Samurai de Cosplay 2/4. Espada que Fala custa 4. Chuva de Shurikens causa 1 de dano a todos os inimigos, inclusive o chefe. Lua de Sangue dura 2 turnos. Dragão de Origami custa 5 e dá o +4 ao entrar. Assassina de Agenda Cheia com desenho novo.
- **Hacker, a pedido de K:** Baixar Mais RAM dá um Script Pronto (era Ping). Atualização Forçada +1/+2 (era +2/+2). Cheat de Mana tira 2 de mana do turno seguinte (`manaDebt`). Satélite em Queda custa 7 (era 6). Suporte Técnico sem a placa no desenho.
- **Neutras, a pedido de K:** só a Taverneira de Vassoura mudou: custa 4 e é 3/3 (era 5, 4/4).
- **Rei dos Ratos, a pedido de K:** ganhou a passiva Ninhada em Fúria (6 ratos mortos: Ratazana Real 10/10 na mão, com contador no ícone). Rato de Porão ganha ataque quando outro rato entra; Ratazana ganha ataque por rato morto; Guarda Rato bloqueia o primeiro dano; a ficha Rato custa 2 e tem +1/+1 por outro rato. O Rato entrou no baralho: 2 cópias no lugar de 2 Ratos de Porão (quantidade escolhida por nós). Código: `tribe`, `horda`, `extraAtk`, `frail` e `onAllyIn`, explicados em `helpers.js`.
- **Demais inimigos das rodadas 1 e 2, a pedido de K:** todos ganharam passiva. Lobo Solitário: Filhote fere ao entrar, Lobo Cinzento ganha ataque acompanhado. Slime: Gosminha traz Gosmícula 0/1, Slime Gordo vira Slime Médio. Goblins: Batedor traz Caixa 0/1, um Goblin K.O. no lugar de um Ladrão. Esqueleto 1/3. Cogumelo: 3 Esporos 1/3 e 2 Cogumelos da Caverna. O Lobo Cinzento também está no baralho do Alfa (rodada 3). Escolhas nossas, para K avaliar: nomes das passivas (menos a do Lobo), custo 2 e 2/1 do Goblin K.O. e as frases das cartas novas. Ganchos novos em `passives/index.js`: `onJoin`, `onAnyDeath` e `onWeaken`; contador em `side.tally`.
- **Inimigos das rodadas 3 e 4, a pedido de K:** baralhos e cartas novas em `docs/regras.md`. O Filhote do Alfa é uma carta própria (`filhote_alfa`), com Esquivo. O Disco tem 21 cartas: K pediu mais uma e escolhemos um terceiro Círculo no Milharal. Escolhas nossas, para K avaliar: custo e números de Gato Preto (2, 2/2), Maldição da Bruxa (4), Ciclope Confuso (3/3), Pré-Treino (3), Loot (2), Hotel (2, 3 turnos), Resort (4, 2 turnos) e Coconut (1); cópias não citadas; todas as frases novas, menos a do Mascarado. Código novo: `transform`, `sampleFoes`, `copyFromDeck`, `passEquip` (`card.gift`), `side.hex` e o Resort em `attack`.
- **Ajustes da rodada 2, a pedido de K:** Cogumelo do Prado no lugar de um Cogumelão, 2 Mexer o Esqueleto no lugar de 2 Esqueletos, segundo Goblin K.O. no lugar de um Batedor, com a piada de K. O Mascarado é um jogador de hóquei perdido no espaço; não usar a máscara do filme.
- **Silverpawn, a pedido de K:** cartas que ativam ou reforçam a Pata de Metal (`g.paw`, `pawBonus`, `pawKill`), Fãs do Bis 2/2, Ex-Baixista de moicano e urso da Voz na Sua Cabeça com as cores do chefe. Escolhas nossas: Estrela do Palco 4/5 e as três frases novas.
- **Rodada 6, a pedido de K:** cartas novas e mudadas da Medusa, do Flautista e do Cavaleiro sem Cabeça (`onAttacked`, `c.attacked`, `side.agenda`, `side.nextHp`, `g.stress`, `g.toDeck`, `g.shuffleIn`). A passiva Sem Pé nem Cabeça agora dá +2 de vida à próxima criatura. Pedra feita no turno do inimigo tira só um turno do jogador. Escolhas nossas, a confirmar: Perseus??? 4 de custo e 3/3, a terceira cópia de Perseus??? e de Tochas e Forquilhas para fechar 30 cartas, o nome Fora do Tom (id `nota_errada`), e as frases novas, menos as duas ditadas por K (Perseus e Tartaruga).
- **Rodada 7, a pedido de K:** cartas novas e mudadas do Paladino, da Feiticeira e da Arqueira (`side.shield`, `spellNull`, `arrows`, `lastHurt`, `saving`, `g.volley`, `CRIATURAS`; a IA usa magias de classe por `feiticoAction`). O Herói Atropelado tem id `isekai`; a magia ISEKAI é `isekai_magia`. Escolhas nossas, a confirmar: Mais uma, Vai com 2 cópias (o baralho passaria de 34), Elfo Charmoso e Competição de Tiro com 3 (faltavam 2), Competição a 2 de custo e 3 turnos e as frases novas, menos "Só que não.". Regra de K: as magias da Feiticeira (`FEITICOS`) são todas as do jogo; magia de classe nova precisa de uma linha em `USOS`, na IA.
- **Limite de cópias, regra de K:** nenhum inimigo tem 4 cópias da mesma carta; o máximo é 3. Para cumprir isso nas rodadas 1 a 3 entraram cartas nossas, a confirmar: Lobo da Bolsa (2), Gelatina de Festa (3), Slime Fominha (1), Carregadores de Caixão (1) e Trago a Pessoa Amada (1).
- **Simulador só no fim:** K pediu para mudar todas as cartas primeiro e simular depois. Nessa hora, rode `npm run treinar` antes. As três classes, as neutras e os inimigos das rodadas 1 a 7 já foram; falta só o que mais ele quiser mudar.
- **Alfa da Matilha (chefe), a pedido de K:** virou meme de "chad": rosto quadrado, queixo partido, olhar semicerrado e topete, sem os óculos escuros. Desenho próprio em `heroi_alfa`, em `lobos.js`. As criaturas dele também viraram chads: Lobo Alfa, Rastreador, Filhote e Lobo Cinzento. Os dois últimos também estão na luta do Lobo Solitário, então têm versão `_chad`, usada só na luta do Alfa (`pele`, em `main.js`); no resto do jogo aparecem normais.

## Vozes de invocação (25/12)

- **Regra de K:** todo som do jogo vem do ElevenLabs. A `musica.mp3` atual foi composta por código e precisa ser trocada por uma do ElevenLabs.
- **Como funciona:** cada criatura tem uma voz em `src/ui/invocacoes.js`; sem o arquivo `inv_...`, toca só o carimbo.
- **Situação:** todas as criaturas estão no mapa de vozes, com 116 sons diferentes; 77 arquivos já estão no jogo. Os outros 39 (rodadas 6 e 7, 4 neutras e 4 de classe) estão sendo gerados no fluxo "Guild for Hire - invocações" e tocam só o carimbo até K baixar o arquivo. `inv_drone` veio quase mudo e foi refeito: falta K baixar o novo. O volume já é igualado por `mede`, em `som.js`. `tools/baixar-sons.mjs` e `.bat` não são mais necessários: K prefere baixar os sons ele mesmo.

## Depois

- Escolher os 3 inimigos da rodada 8 (ideias em andamento, nada aprovado).
- Gerar o Lote 1 de imagens (`docs/redesign/GUILD_FOR_HIRE_GPT_ASSET_BRIEF.md`), usando o goblin novo como referência.
- K ainda não disse se a esteira que pediu era mesmo a das rodadas.
