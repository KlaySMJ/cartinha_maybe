# GUILD FOR HIRE: brief de geração de imagens

Este arquivo contém tudo o que é necessário para gerar as imagens do jogo. Não existe outro documento a consultar.

## 0. Como trabalhar com este arquivo

Você vai produzir as imagens do jogo de cartas Guild for Hire. São 315 imagens, em 9 lotes.

1. **Comece só pelo Lote 0.** São 4 imagens, uma por resposta. Pare e espere a aprovação da pessoa.
2. Depois da aprovação, siga a numeração. Gere **uma imagem por vez**, usando o prompt da seção 10 exatamente como está escrito.
3. Quando o item pedir para anexar um arquivo, use a versão **aprovada** dele como referência de imagem.
4. Diga o número e o nome exato do arquivo junto de cada imagem.
5. Se não conseguir ler o arquivo inteiro de uma vez, procure o item pelo número ou pelo ID. Cada prompt é completo sozinho. Não invente um item que não encontrou: avise.
6. **Tamanho:** use as dimensões pedidas. Se a ferramenta não oferecer o tamanho exato, mantenha a proporção e avise.
7. **Transparência:** entregue PNG com canal alfa. Se não for possível, use fundo magenta liso `#FF00FF`, sem sombra nem reflexo, e avise. Nas molduras, a janela também fica magenta.
8. Nunca escreva texto, letras ou números dentro das imagens. O jogo desenha tudo isso por cima.
9. Não reproduza personagens, cenários ou interfaces de outros jogos.

## 1. Contexto do universo

Guild for Hire é um jogo de cartas por turnos contra o computador, com partidas curtas em sequência (roguelite). O jogador escolhe um protagonista, aceita missões absurdas e enfrenta um chefe por missão. Cada lado tem até três criaturas em campo. O personagem aparece ilustrado na carta e, ao ser jogado, fica de pé no cenário como um recorte 2D.

O reino se chama **Valdívida**, capital **Alvará**. Nele, magia é contrato: uma promessa escrita, assinada e testemunhada obriga a realidade a cumpri-la. Um feitiço é uma cláusula curta. Uma maldição é uma cláusula que a vítima não leu. Por isso o reino tem mais cartórios que castelos.

**Origem da guilda.** A Guilda nasceu como balcão de empregos para aventureiros. Quando a Profecia anunciou um grande mal, a Coroa pagou adiantado pela invocação de heróis lendários. A guilda preparou o **Chamado**, o maior contrato já escrito. Os heróis lendários leram as condições e recusaram. O Chamado então aplicou a cláusula 7, a do **Substituto Equivalente**: na falta do titular, comparece quem estiver disponível.

**Origem dos protagonistas.** O Chamado só alcança quem já assinou algum contrato de trabalho, em qualquer lugar, época ou mundo. Vieram entregadoras, seguranças, estagiários, um ninja com aluguel atrasado e uma pessoa que estava dormindo. Ninguém pode voltar antes de cumprir **dez serviços**. O dinheiro da Coroa já foi gasto, e a guilda deve tudo.

**Por que têm essas profissões.** O Chamado preserva o ofício da pessoa e o transforma em poder. Uma entregadora atravessa paredes porque nenhuma entrega pode falhar. Um segurança é uma muralha porque foi contratado para isso. No reino, ofício é classe de herói.

**Por que as missões são banais.** Os dez serviços precisam ser cumpridos à risca, e quem define o que é um serviço é o povo que registra o pedido. Dedetizar um porão conta. Como toda criatura do reino também tem contrato (o rei dos ratos é inquilino, o troll é concessionário da ponte), cada pedido pequeno vira um conflito entre dois contratos mágicos, resolvido em combate.

**Como a tecnologia coexiste.** Junto com os convocados chegaram **Achados**, objetos de outros mundos que não funcionam sem o mundo de origem. Artesãos de Valdívida os reconstruíram de memória, em cerâmica, latão, madeira e vidro, e cada um ganhou um **inquilino**: um espírito pequeno que mora dentro dele por contrato e faz o trabalho. Um drone é um bule com asas de libélula. Uma impressora possuída tem, de fato, um inquilino problemático. Regra visual: nada de plástico, tela brilhante, marca ou metal futurista.

**Conflito principal.** A guilda precisa completar dez serviços antes que a dívida da Profecia seja executada. Quem perde uma luta tem o contrato rescindido, e o Chamado convoca outra equipe. É assim que uma run termina e outra começa.

**A Heroína da Lenda (miniboss, rodada 5).** Uma das heroínas que recusaram o Chamado descobriu que o cargo dá prestígio, estátua e moradia. Ela voltou para tomar a vaga, e tem todas as qualificações.

**O Dragão Credor (boss, rodada 10).** O grande mal da Profecia é um dragão clássico, dono do maior tesouro do reino. Foi ele quem emprestou o ouro com que a Coroa pagou pelos heróis. No décimo serviço, ele vem executar a dívida. Os dois são fantasia tradicional, sem piada no desenho: num reino de improvisados, são os únicos que parecem ter saído de uma lenda.

| Trecho da run | Região | Lugares | Situação |
|---|---|---|---|
| Rodada 1 | **Baixios de Alvará** | Porão da taverna, condomínio, esgoto real | Implementado |
| Rodada 2 | **Arrabalde** | Salão de penhores goblin, cemitério, horta | Implementado |
| Rodada 3 | **Ermos Registrados** | Brejo, ponte velha, bosque | Implementado |
| Rodada 5 | **Estrada Real** | Arco dos Heróis, com o miniboss Heroína da Lenda | História aprovada, sem cartas |
| Rodada 10 | **Cofre do Credor** | Montanha do tesouro, com o boss Dragão Credor | História aprovada, sem cartas |
| Rodadas 4 e 6 a 9 | A definir | Inimigos ainda não existem no projeto | Só planejado |

## 2. Premissa narrativa

Uma guilda tentou invocar heróis lendários e convocou trabalhadores comuns, criaturas improváveis e gente perdida. As missões continuam sendo tratadas como lendas, mesmo quando o serviço é desentupir um esgoto.

O mundo leva o absurdo a sério, e o desenho não esconde que ele é divertido. Texto seco, imagem expressiva.

- Quem narra é a **Escrivã** da guilda: precisa, cansada, nunca explica a piada.
- Os textos de humor que já existem nas cartas são preservados, e as cartas sem frase ganharam uma.
- Cada missão tem um título de lenda, com o pedido banal logo abaixo.
- Texto de regra é direto e não leva piada.
- A piada vem do contraste entre a missão e o ofício, nunca de meme, marca ou referência externa.

## 3. Direção artística global

**Ideia central: o mundo parece impresso, carimbado e montado à mão num balcão de repartição mágica.** Isso dá uma linguagem própria: contorno de pena de escrivão, cor de formulário em vias, preenchimento que escapa um pouco da linha, como carimbo.

| Tema | Regra |
|---|---|
| Contorno | Índigo-tinta `#241C3B`, nunca preto. Em imagem de 1024 px: externo de 8 a 12 px, interno de 3 a 5 px. Engrossa embaixo e do lado da sombra, afina no lado da luz. |
| Desalinho | O preenchimento escapa do contorno de 2 a 4 px, sempre para baixo e para a direita. Discreto: não pode parecer erro. |
| Anatomia | Tronco simples (sino, barril, pera, gancho). Mãos de quatro dedos, grandes. Pés pequenos ou enormes, nunca médios. |
| Proporções | Pequenos: 2 cabeças de altura. Médios: 3. Grandes: 4, com cabeça pequena e tronco dominante. |
| Olhos | Brancos amplos, pupila pequena, pálpebra pesada visível. A pálpebra faz a expressão. Olheira é permitida e frequente. |
| Expressões | Uma emoção principal e uma que a contradiz (sorriso educado e olho tremendo). |
| Objeto de ofício | Todo personagem tem um objeto 30% maior que o natural, que conta a profissão sem texto. |
| Aliado e inimigo | Aliados usam **crachá ou selo amarelo-manila**. Chefes têm uma **notificação rosa** presa ao corpo, exceto a Heroína da Lenda e o Dragão Credor. Criaturas inimigas não têm nenhum dos dois. |
| Sombreamento | Uma sombra chapada de borda nítida, em violeta multiplicado, cobrindo de 25% a 35% da forma, e um filete de luz. Sem degradê suave. |
| Iluminação | Fonte quente no alto à esquerda, contraluz fria à direita. Igual em todos os sprites. |
| Materiais | Dois sinais por material: madeira tem veio e lasca; latão tem brilho chapado e rebite; tecido tem costura e remendo; pedra tem canto lascado e musgo. |
| Texturas | Só fibra de papel e hachura de carimbo, em até 15% da área. |
| Detalhe | 60% de área calma, 30% de detalhe médio, 10% de detalhe fino, concentrado no rosto e no objeto de ofício. |
| Silhueta | Reconhecível em preto a 100 px. Duas criaturas do mesmo baralho nunca compartilham a forma básica. |
| Composição | Um foco, uma diagonal, três planos. Fundo com menos contraste que o personagem. |
| Espaço | Cenário com câmera a 35 graus, personagens 2D em pé sobre ele e sombra de contato elíptica feita pela interface. |

**O que evitar:** ar infantil, fofura sem contradição, realismo, clip-art, brilho plástico, símbolos ocultistas e a combinação de vermelho, preto e branco associada a Cult of the Lamb.

## 4. Identidade visual

- **Motivo:** balcão de repartição mágica. Papelão, lacre de cera, barbante, tachinha, latão, tinteiro, carimbo.
- **Emblema:** aperto de mãos entre uma manopla de cavaleiro e uma mãozinha de goblin, sobre lacre coral com cinco fitas.
- **Sinal dos aliados:** crachá ou selo amarelo-manila, sempre em branco.
- **Sinal dos chefes:** notificação rosa presa ao corpo, em branco. A Heroína da Lenda e o Dragão Credor não têm, porque são fantasia tradicional.
- **Tecnologia:** objetos de outros mundos refeitos em cerâmica, latão, madeira e vidro, com um olho ou rosto. Nunca plástico, tela ou marca.
- **As cartas** são fichas de contrato em papelão grosso. A cor indica o tipo.

## 5. Paleta

A paleta vem das **cinco vias de um formulário**. Cada via é um tipo de carta.

| Nome | Código | Uso |
|---|---|---|
| Tinta | `#241C3B` | Contorno, texto |
| Papel | `#F3F0E6` | Fundo de texto, números |
| Via amarela (manila) | `#F4BE3F` | Criatura; crachás; ação disponível |
| Via azul | `#5B7FE0` | Magia comum |
| Via verde | `#4FB286` | Equipamento; cura |
| Via rosa | `#EE7A9B` | Magia de campo; notificação dos chefes |
| Via lilás | `#D8D3E3` | Arma; fumaça clara |
| Azul-carbono | `#4A4FB5` | Lado do jogador, botões |
| Rosa-carimbo | `#D93A6A` | Lado do adversário |
| Coral de lacre | `#E8503A` | Vida, dano |
| Ciano de tinteiro | `#3FB6C9` | Mana |
| Violeta de maldição | `#8A5FC4` | Maldição e atributo reduzido |
| Violeta de sombra | `#4B3A78` | Sombras, ambiente |
| Âmbar | `#FFB347` | Luz de vela e janela |
| Latão / madeira | `#E0A63A` / `#A8673C` | Objetos da interface |

## 6. Regras de consistência

1. A primeira imagem aprovada, `spr_estagiario.png`, define espessura de contorno, desalinho do preenchimento, sombra e olhos.
2. Aliados olham para a direita. Inimigos olham para a esquerda.
3. A luz quente vem sempre do alto à esquerda.
4. Ilustração, sprite e expressões de um personagem têm o mesmo rosto, roupa, proporção e cor.
5. Expressões alternativas são edições da versão neutra, não um novo desenho.
6. Personagens do mesmo baralho não repetem forma básica nem cor dominante.
7. Cenários têm menos contraste que os personagens.
8. Quatro dedos por mão, sempre.

### Especificações técnicas por família

| Família | Dimensões | Proporção | Formato | Transparência | Enquadramento e área segura | Câmera e perspectiva | Luz |
|---|---|---|---|---|---|---|---|
| Protagonista (`her_`) | 1024 × 1536 | 2:3 | PNG | Sim | Corpo inteiro, 90% da altura; cabeça no terço superior; 6% de folga | Altura do peito, três quartos para a direita | Quente, alto à esquerda |
| Chefe (`che_`) | 1024 × 1536 | 2:3 | PNG | Sim | Corpo inteiro, 90% da altura; rosto na metade superior; 5% de folga | Pouco abaixo do peito, três quartos para a esquerda | Quente, alto à esquerda |
| Sprite (`spr_`) | 1024 × 1024 | 1:1 | PNG | Sim | Corpo inteiro; porte pequeno 60%, médio 78%, grande 92% da altura; apoio a 6% da base | Levemente acima dos olhos; aliados para a direita, inimigos para a esquerda | Quente, alto à esquerda |
| Ilustração (`ilu_`) | 1024 × 1024 | 1:1 | PNG | Não | Foco nos 80% centrais; corte de 9% no topo e na base e 7% nas laterais | Plano médio dinâmico | Quente, alto à esquerda |
| Objeto (`arma_`, `pas_`, `pod_`, `ui_`, `amb_`) | 1024 × 1024 | 1:1 | PNG | Sim | Objeto isolado, de 80% a 88% do quadro; de 6% a 8% de folga | Frontal; `amb_` a 35 graus | Quente, alto à esquerda |
| Cenário (`cen_*_base`) | 1536 × 1024 | 3:2 | PNG | Não | Corte final 16:9, perde 80 px no topo e na base; centro com piso limpo | Elevada a 35 graus | Fonte quente visível, ambiente frio |
| Primeiro plano (`cen_*_frente`) | 1536 × 1024 | 3:2 | PNG | Sim | Só nos cantos, até 16% × 24% cada | A mesma do cenário | Escurecida |
| Tela (`tela_`) | 1536 × 1024 | 3:2 | PNG | Só `tela_menu_frente` | Corte final 16:9 | Altura de uma pessoa | Interiores quentes, fora frio |
| Carta (`mol_`, `ver_`) | 1024 × 1536 | 2:3 | PNG | Sim, e a janela também nas molduras | Medidas exatas no prompt | Frontal, sem inclinação | Suave, alto à esquerda |
| Ícone (`ico_`) | 1024 × 1024 | 1:1 | PNG | Sim | 84% do quadro, legível a 24 px | Frontal | Sem luz |
| Efeito (`vfx_`) | 1024 × 1024 | 1:1 | PNG | Sim | 85% do quadro | Frontal | Própria |

As cores de cada imagem estão no próprio prompt. A referência de consistência é o arquivo indicado em "Depende de".

## 7. Catálogo completo dos personagens

### Protagonistas

#### Caçador
- **Conceito original:** Chefe de equipe muquirana que contrata mercenários baratos e troca de pessoal no meio do serviço.
- **Função narrativa:** Caça gente, não bicho. Foi o único convocado que leu o contrato inteiro e pediu comissão.
- **Função no jogo:** Troca criaturas por mais criaturas. Passiva Reposição, poder Hora Extra.
- **Personalidade:** Charmoso, sovina, incansável. Chama todo mundo de "família" e desconta o café.
- **Novo conceito visual:** um caçador de talentos muquirana, chefe de uma equipe de mercenários baratos; o forro do casaco funciona como catálogo de contratações.
- **Anatomia:** homem comprido e curvado como cabide, ombros estreitos, cabeça triangular de queixo largo, suíças enormes, mãos grandes.
- **Silhueta:** cabide com um casaco em forma de sino e a rede de caça erguida como bandeira.
- **Vestimenta:** sobretudo verde-garrafa aberto, com o forro coberto de bolsinhos cheios de fichas de candidatos em branco; colete mostarda; boné de caça com abas de orelha.
- **Acessórios:** rede de borboleta de cabo longo usada para capturar talentos; apito; pena atrás da orelha; crachá amarelo-manila de latão, mais polido que o resto.
- **Expressão:** sorriso de negócio fechado, um dente de ouro, um olho avaliando você.
- **Pose:** casaco aberto com uma das mãos mostrando as fichas, rede apoiada no ombro.
- **Paleta:** casaco #2F6B57, colete #E8A93A, forro #EE7A9B, boné #8A5237, pele #C98B62.
- **Assets:** `her_cacador_neutro.png`, `her_cacador_dano.png`, `her_cacador_poder.png`, `her_cacador_derrota.png`

#### Shinobi
- **Conceito original:** Ninja dramático de um clã que perdeu espaço para câmeras de segurança.
- **Função narrativa:** Último do clã. Aceitou o Chamado porque ele cobria o aluguel do dojo.
- **Função no jogo:** Troca criaturas por dano do herói. Armas, Oferenda e Fumaça. Passiva Sempre Tem uma Kunai, poder Passo das Sombras.
- **Personalidade:** Teatral, honrado, sensível a comentários sobre o aluguel.
- **Novo conceito visual:** um shinobi dramático de um clã falido; carrega o próprio cenário: o biombo dramático.
- **Anatomia:** pessoa atlética de pernas longas e tronco curto, rosto coberto até o nariz, sobrancelhas grossas muito expressivas.
- **Silhueta:** triângulo com um cachecol absurdamente longo formando um redemoinho.
- **Vestimenta:** traje índigo remendado com bom gosto, ombreira de madeira laqueada lascada, faixa na cintura cheia de contas a pagar em branco.
- **Acessórios:** biombo dobrável preso às costas, que abre para fazer entradas dramáticas; cachecol coral de quatro metros; uma kunai sempre à mão.
- **Expressão:** olhar intenso com uma lágrima de vento.
- **Pose:** meio perfil, uma mão no biombo entreaberto, cachecol girando sem que haja vento.
- **Paleta:** traje #38356E, cachecol #FF6B57, laca #B23A5E, biombo #EAD9A8, pele #E0A77F.
- **Assets:** `her_shinobi_neutro.png`, `her_shinobi_dano.png`, `her_shinobi_poder.png`, `her_shinobi_derrota.png`

#### Hacker
- **Conceito original:** Gênio de pijama que veio de outro mundo por engano. Resolve tudo sem sair da cama.
- **Função narrativa:** Estava dormindo quando o Chamado tocou. Descobriu que contratos mágicos têm brechas como qualquer código.
- **Função no jogo:** Transforma várias magias baratas em um turno explosivo. Passiva Overclock, poder Ctrl+V.
- **Personalidade:** Genial, preguiçosa, irônica, fica elétrica depois da meia-noite.
- **Novo conceito visual:** uma pessoa hacker de pijama convocada por engano; leva a cama junto: edredom-capa, travesseiro e pantufas-monstro.
- **Anatomia:** pessoa baixa e mole, corpo de travesseiro, cabelo volumoso achatado de um lado, dedos muito ágeis.
- **Silhueta:** cama ambulante: edredom-capa arrastando e pantufas gigantes.
- **Vestimenta:** pijama de botões ciano com padrão de estrelinhas tortas, edredom xadrez amarrado como capa, máscara de dormir na testa.
- **Acessórios:** teclado de teclas de cerâmica flutuando na frente das mãos, com fios de luz; travesseiro na cintura; pantufas em forma de monstro com dentes.
- **Expressão:** um olho fechado de sono, outro aceso de ideia.
- **Pose:** flutuando de pernas cruzadas sobre o edredom, dedos nas teclas.
- **Paleta:** pijama #5CC3D0, edredom #7C5BA6 e #F4BE3F, cabelo #E0568C, luz #B7F06B, pele #8E5A45.
- **Assets:** `her_hacker_neutro.png`, `her_hacker_dano.png`, `her_hacker_poder.png`, `her_hacker_derrota.png`

### Chefes de rodada

#### Rei dos Ratos
- **Conceito original:** Chefe da rodada 1. "O último herói virou síndico."
- **Função narrativa:** Ocupa o porão há anos e se declarou soberano por usucapião.
- **Função no jogo:** Rodada 1, 14 de vida. Enche a mesa de ratos fracos. Ensina a limpar a mesa.
- **Personalidade:** Pomposo, hospitaleiro com os seus, paranoico com queijo.
- **Novo conceito visual:** o rei dos ratos do porão da taverna; a coroa de garfos e o manto de toalha xadrez.
- **Anatomia:** rato colossal e obeso em forma de pera, cabeça pequena, patinhas delicadas, cauda grossa enrolada como tapete.
- **Silhueta:** pera com coroa, cercada de velas e cauda em espiral.
- **Vestimenta:** toalha de mesa xadrez como manto real, guardanapo no pescoço, cinto de barril.
- **Acessórios:** coroa feita de garfos dobrados; cetro de concha de sopa; três ratinhos segurando o manto; notificação rosa grudada na barriga, em branco.
- **Expressão:** desdém real, bigodes tremendo de ofensa.
- **Pose:** recostado em um trono de barris e queijos, concha erguida em sentença.
- **Paleta:** pelo #8B6F86, manto #D93A6A e #F3E3B4, garfos #C9CEE2, queijo #F2C230.
- **Assets:** `che_ratos_neutro.png`, `che_ratos_dano.png`, `che_ratos_derrota.png`

#### Lobo Solitário
- **Conceito original:** Chefe da rodada 1. O lobo que late no condomínio.
- **Função narrativa:** Aluga o sótão. Uiva porque ninguém responde aos bilhetes.
- **Função no jogo:** Rodada 1, 12 de vida. Bate forte e aguenta pouco. Ensina defesa.
- **Personalidade:** Dramático, carente, artista incompreendido.
- **Novo conceito visual:** um lobo solitário morador de um condomínio medieval; o alaúde quebrado e a franja.
- **Anatomia:** lobo bípede alto e magro, ombros caídos, franja cobrindo um olho, focinho longo.
- **Silhueta:** meia-lua curvada com alaúde.
- **Vestimenta:** roupão aberto, cachecol comprido, calça de pijama.
- **Acessórios:** alaúde com cordas arrebentadas; caneca de chá; notificação rosa de barulho pregada no roupão, em branco.
- **Expressão:** melancolia profunda, focinho para cima.
- **Pose:** sentado na beira de um telhado, uma pata no peito, prestes a uivar.
- **Paleta:** pelo #59608F, franja #2F2A55, roupão #C4553B, chá #E9D98F.
- **Assets:** `che_lobo_neutro.png`, `che_lobo_dano.png`, `che_lobo_derrota.png`

#### Slime de Esgoto
- **Conceito original:** Chefe da rodada 1. O entupimento do esgoto real.
- **Função narrativa:** Tudo que o castelo jogou fora, reunido e consciente.
- **Função no jogo:** Rodada 1, 12 de vida. Cria muros. Ensina Atropelar e Esquivo.
- **Personalidade:** Acolhedor, acumulador, ofendido com a palavra "entupimento".
- **Novo conceito visual:** um slime gigantesco que entope o esgoto real; um inventário do castelo visível por dentro.
- **Anatomia:** onda de slime com rosto largo, muitos braços pequenos, corpo que sobe de um cano.
- **Silhueta:** fonte transbordando.
- **Vestimenta:** cortina de chuveiro como capa, grade de bueiro como coroa.
- **Acessórios:** lustre, armadura, dentadura e retrato emoldurado sem rosto boiando dentro; notificação rosa encharcada, em branco.
- **Expressão:** sorriso anfitrião, olhos em alturas diferentes.
- **Pose:** emergindo do cano, abrindo os braços como quem recebe visita.
- **Paleta:** corpo #4FA96A, fundo #2C6E6A, luz #C6F27A, grade #6C7391.
- **Assets:** `che_slime_neutro.png`, `che_slime_dano.png`, `che_slime_derrota.png`

#### Bando de Goblins
- **Conceito original:** Chefe da rodada 2. A dívida dos goblins.
- **Função narrativa:** Família que deve a todos os reinos vizinhos e nunca recebeu a carta.
- **Função no jogo:** Rodada 2, 17 de vida. Ladrões com Esquivo ignoram a mesa. Ensina Esquivo e Ao morrer.
- **Personalidade:** Unidos, mentirosos, cada um com uma versão.
- **Novo conceito visual:** um bando de goblins devedores empilhados em um só casaco; quatro goblins fingindo ser um senhor.
- **Anatomia:** quatro goblins de tamanhos diferentes empilhados nos ombros uns dos outros dentro de um sobretudo longo.
- **Silhueta:** poste torto com braços demais.
- **Vestimenta:** sobretudo de cobrador roubado, chapéu-coco, bigode falso caindo.
- **Acessórios:** braços extras saindo por botões errados, cada um roubando algo; mala de moedas; notificação rosa espetada numa faca, em branco.
- **Expressão:** o de cima finge respeitabilidade, os de baixo espiam pelos botões.
- **Pose:** apresentação formal, inclinando perigosamente para um lado.
- **Paleta:** peles #8FB04C, #6F9A48 e #B5C96A, casaco #7A5A86, bigode #C8703C.
- **Assets:** `che_goblins_neutro.png`, `che_goblins_dano.png`, `che_goblins_derrota.png`

#### Esqueletos do Cemitério
- **Conceito original:** Chefe da rodada 2. A festa no cemitério.
- **Função narrativa:** Morreu na própria festa e considerou falta de educação encerrar.
- **Função no jogo:** Rodada 2, 16 de vida. Sacrifica os fracos para trazer cavaleiros. Ensina Tributo.
- **Personalidade:** Galante, incansável, surdo a reclamações.
- **Novo conceito visual:** o anfitrião esqueleto de uma festa eterna no cemitério; candelabro vivo: velas nos ombros.
- **Anatomia:** esqueleto alto de ombros largos, crânio com topete de osso, cintura finíssima.
- **Silhueta:** candelabro: braços abertos com velas.
- **Vestimenta:** fraque roxo puído com lantejoulas, faixa de anfitrião, luvas brancas.
- **Acessórios:** taça que derrama através das costelas; velas acesas nos ombros; sanfona de costelas; notificação rosa usada como guardanapo, em branco.
- **Expressão:** sorriso permanente e olhos em chama ciano.
- **Pose:** braços abertos dando boas-vindas, uma perna cruzada.
- **Paleta:** osso #F0E2C0, fraque #7A3E9D, chama #7FE3E0, lantejoula #F4BE3F.
- **Assets:** `che_esqueletos_neutro.png`, `che_esqueletos_dano.png`, `che_esqueletos_derrota.png`

#### Cogumelo Tóxico
- **Conceito original:** Chefe da rodada 2. A horta suspeita.
- **Função narrativa:** Nasceu num canteiro sem alvará e expandiu o negócio.
- **Função no jogo:** Rodada 2, 18 de vida. Enfraquece as criaturas aos poucos. Ensina maldições e campos.
- **Personalidade:** Calmo, sedutor, jardineiro de pessoas.
- **Novo conceito visual:** um cogumelo soberano que tomou uma horta; o chapéu em camadas de saia.
- **Anatomia:** cogumelo alto de chapéu em camadas como saia de bailarina, tronco feminino curvo, braços de micélio finos.
- **Silhueta:** lustre invertido em camadas.
- **Vestimenta:** vestido de lamelas, luvas de jardineira, colar de alho.
- **Acessórios:** regador que solta esporos; tesoura de poda; legumes hipnotizados ao redor; notificação rosa brotando cogumelinhos, em branco.
- **Expressão:** pálpebras baixas, sorriso sereno.
- **Pose:** regando algo fora do quadro, dedo mínimo erguido.
- **Paleta:** chapéu #C04A86 e #F2A65A, tronco #EBDCCB, esporos #F2F06B, luvas #4F8A4B.
- **Assets:** `che_cogumelo_neutro.png`, `che_cogumelo_dano.png`, `che_cogumelo_derrota.png`

#### Bruxa do Brejo
- **Conceito original:** Chefe da rodada 3, passiva Praga. Entregar a intimação à bruxa.
- **Função narrativa:** Transformou três oficiais em sapos e arquivou o processo no caldeirão.
- **Função no jogo:** Rodada 3, 20 de vida. Usa muitas magias e causa dano no fim do turno. Ensina a jogar rápido.
- **Personalidade:** Sagaz, espirituosa, juridicamente bem assessorada.
- **Novo conceito visual:** uma bruxa do brejo que se recusa a ser intimada; cabelo de alga e galochas amarelas.
- **Anatomia:** mulher grande de meia-idade, corpo em forma de abóbora, nariz adunco nobre, cabelo de alga até o chão.
- **Silhueta:** abóbora com chapéu dobrado em gancho.
- **Vestimenta:** galochas, vestido de retalhos impermeável, chapéu mole com vitórias-régias.
- **Acessórios:** concha de caldeirão como varinha; sapo de peruca no ombro; intimação rosa dobrada em barquinho de papel, em branco.
- **Expressão:** uma sobrancelha erguida, sorriso de quem já ganhou o processo.
- **Pose:** mexendo o caldeirão sem olhar, a outra mão recusando o papel.
- **Paleta:** vestido #2F7F78 e #7A3E9D, cabelo #7DAA57, poção #C6F27A, galocha #F2C230.
- **Assets:** `che_bruxa_neutro.png`, `che_bruxa_dano.png`, `che_bruxa_derrota.png`

#### Troll da Ponte
- **Conceito original:** Chefe da rodada 3, passiva Regeneração. Renegociar o pedágio da ponte.
- **Função narrativa:** A ponte foi construída em cima dele. Ele passou a cobrar.
- **Função no jogo:** Rodada 3, 22 de vida. Recupera vida enquanto tem criatura em campo. Ensina a impedir a cura.
- **Personalidade:** Teimoso, contábil, sentimental com moedas antigas.
- **Novo conceito visual:** um troll que é a própria ponte de pedágio; as costas dele são a ponte, com rua e lampiões.
- **Anatomia:** troll titânico de pedra e musgo, costas em arco com calçamento e corrimão em cima, rosto largo na base.
- **Silhueta:** arco de ponte com rosto.
- **Vestimenta:** touca de cobrador, óculos na ponta do nariz, colete com botões-moeda.
- **Acessórios:** cancela listrada na mão; guichê de madeira pendurado no pescoço; casinhas e postes nas costas; notificação rosa colada na testa, em branco.
- **Expressão:** tédio de fim de expediente, mão aberta.
- **Pose:** agachado sob o próprio arco, palma estendida.
- **Paleta:** pedra #7F8FB0, musgo #6FA04B, cancela #E8503A e #F3F0E6, lanternas #FFB347.
- **Assets:** `che_troll_neutro.png`, `che_troll_dano.png`, `che_troll_derrota.png`

#### Alfa da Matilha
- **Conceito original:** Chefe da rodada 3, passiva Instinto. Multar a matilha sem coleira.
- **Função narrativa:** Lidera nove lobos que o reino quer registrar. Rasga os formulários com gosto.
- **Função no jogo:** Rodada 3, 21 de vida. Ataca no turno em que joga. Ensina a manter defesa.
- **Personalidade:** Altiva, protetora, ri na cara da multa.
- **Novo conceito visual:** a alfa de uma matilha sem coleira; o casaco de placas de rua e o estilingue de coleiras.
- **Anatomia:** loba bípede imensa e musculosa, juba prateada em crista, cintura marcada, cauda de vassoura.
- **Silhueta:** chama prateada com ombros largos.
- **Vestimenta:** casaco de placas de rua arrancadas, em branco, calça de couro, botas abertas nas garras.
- **Acessórios:** estilingue gigante feito de coleiras; bloco de multas mastigado, rosa; olhos de outros lobos brilhando atrás dela.
- **Expressão:** gargalhada de lado, presas à mostra.
- **Pose:** um pé sobre um poste caído, estilingue no ombro.
- **Paleta:** juba #D5DBEE, pelo #6B74A6, placas #2C9C95 e #E39A35, multa #EE7A9B.
- **Assets:** `che_alfa_neutro.png`, `che_alfa_dano.png`, `che_alfa_derrota.png`

### Miniboss e boss

#### Heroína da Lenda
- **Conceito original:** Miniboss da rodada 5, de fantasia comum.
- **Função narrativa:** Recusou o Chamado e voltou para tomar o emprego.
- **Função no jogo:** Miniboss da rodada 5, 32 de vida pelas regras. Cartas e passiva não definidas.
- **Personalidade:** Confiante, impecável, sinceramente surpresa por alguém discordar.
- **Novo conceito visual:** a heroína perfeita das lendas, guerreira de armadura dourada; é a única figura limpa, simétrica e nova em todo o jogo.
- **Anatomia:** mulher alta de proporção heroica, quatro cabeças e meia de altura, ombros firmes, queixo alto, cabelo loiro-claro em trança longa.
- **Silhueta:** losango clássico: capa aberta e espada na vertical.
- **Vestimenta:** armadura completa dourada e branca, sem um arranhão, capa azul-celeste longa.
- **Acessórios:** espada longa luminosa; escudo com um sol liso; coroa de louros; nenhum crachá e nenhuma notificação.
- **Expressão:** sorriso sereno, sobrancelha levemente erguida.
- **Pose:** de pé, espada apoiada à frente, capa ao vento.
- **Paleta:** armadura #F2D27A, branco #F6F3EA, capa #7DB4E6, pele #E9B48F, cabelo #F3E3B4.
- **Assets:** `che_heroina_neutro.png`, `che_heroina_dano.png`, `che_heroina_derrota.png`

#### Dragão Credor
- **Conceito original:** Boss da rodada 10, de fantasia comum.
- **Função narrativa:** É o mal da Profecia e o dono da dívida do reino.
- **Função no jogo:** Boss da rodada 10, 50 de vida pelas regras. Cartas e passiva não definidas.
- **Personalidade:** Antigo, paciente, cortês. Nunca esqueceu um valor.
- **Novo conceito visual:** um dragão clássico e imenso, guardião de tesouro; a escala: a cabeça sozinha é maior que qualquer outro personagem.
- **Anatomia:** dragão de pescoço longo em S, peito largo, asas enormes, chifres curvos simétricos, garras delicadas.
- **Silhueta:** montanha com asas: triângulo que ocupa o quadro inteiro.
- **Vestimenta:** escamas rubi com placas de ouro crescidas no peito, sem roupa.
- **Acessórios:** moedas e joias presas entre as escamas; uma única moeda erguida entre duas garras; nenhum crachá e nenhuma notificação.
- **Expressão:** olhos dourados semicerrados, calma absoluta.
- **Pose:** enrolado sobre um monte de ouro, pescoço inclinado para o observador, asas meio abertas.
- **Paleta:** escamas #A8324A, ventre #F0C060, asas #6B2A55, olhos #FFD34D.
- **Assets:** `che_dragao_neutro.png`, `che_dragao_dano.png`, `che_dragao_derrota.png`

### Criaturas do Caçador

#### Substituto
- **Conceito original:** Substituto. "Rosto não fornecido pela agência."
- **Função narrativa:** A Cláusula do Substituto Equivalente em pessoa.
- **Função no jogo:** Ficha (Caçador). Custo 0, 1/1. Sem texto de regra.
- **Personalidade:** Neutro, pontual, intercambiável.
- **Novo conceito visual:** um substituto sem rosto da agência; o crachá em branco no lugar do rosto.
- **Anatomia:** boneco arredondado de cabeça lisa sem rosto, corpo de pino de boliche, mãos simples.
- **Silhueta:** pino de boliche.
- **Vestimenta:** uniforme cinza-lilás genérico, gravata curta.
- **Acessórios:** crachá amarelo-manila em branco colado onde seria o rosto.
- **Expressão:** sem rosto; a inclinação da cabeça faz a expressão.
- **Pose:** mão levantada, pedindo a vez.
- **Paleta:** corpo #D8D3E3, uniforme #8E88B0, crachá #F4BE3F.
- **Assets:** `spr_substituto.png`

#### Goblin Estagiário
- **Conceito original:** Goblin Estagiário. "Remuneração: experiência. Vale-goblin não incluso."
- **Função narrativa:** Primeiro contratado de toda equipe. Assina o que os outros não leram.
- **Função no jogo:** Caçador, deck inicial e recompensa Descartáveis. Custo 1, 1/1. Ao morrer: invoque um Substituto 1/1.
- **Personalidade:** Prestativo, exausto e convencido de que isso conta como experiência.
- **Novo conceito visual:** um goblin estagiário; o carimbo gigante usado como arma e o crachá maior que o peito.
- **Anatomia:** goblin baixinho de duas cabeças de altura, cabeça larga em forma de feijão, orelhas compridas e caídas, braços finos, pés descalços enormes.
- **Silhueta:** triângulo invertido: orelhas largas em cima, corpinho estreito, bloco pesado do carimbo ao lado.
- **Vestimenta:** paletó azul-carbono emprestado, três números maior, mangas arrastando no chão, gravata amarrada na testa para segurar o suor.
- **Acessórios:** carimbo de madeira do tamanho dele, segurado como marreta; crachá amarelo-manila gigante pendurado no pescoço, em branco.
- **Expressão:** sorriso educado demais, um olho tremendo, olheiras profundas.
- **Pose:** na ponta dos pés, abraçado ao cabo do carimbo, pronto para obedecer.
- **Paleta:** pele verde-oliva #8FAE4B, paletó #4A4FB5, crachá #F4BE3F, madeira #A8673C.
- **Assets:** `spr_estagiario.png`, `ilu_estagiario.png`

#### Cavaleiro Desempregado
- **Conceito original:** Cavaleiro Desempregado. "Cláusula 7: traz a própria espada. Penhorada."
- **Função narrativa:** Os aventureiros clássicos perderam o posto. Este aceitou recomeçar por baixo.
- **Função no jogo:** Caçador, deck inicial. Custo 2, 2/3. Sem texto de regra.
- **Personalidade:** Orgulhoso, formal, treina a apresentação pessoal em voz baixa.
- **Novo conceito visual:** um cavaleiro humano desempregado; metade guerreiro, metade candidato: armadura por cima de roupa social.
- **Anatomia:** homem alto de ombros quadrados e pernas finas, queixo comprido, cabelo penteado com água, barba por fazer.
- **Silhueta:** retângulo rígido com um grande círculo no braço, onde fica o escudo-bandeja.
- **Vestimenta:** peitoral de armadura polido só na frente, camisa social amassada saindo por baixo, calça remendada, um único sapato de ferro.
- **Acessórios:** pasta de couro presa ao cinto no lugar da espada; escudo redondo amassado; crachá amarelo-manila de visitante.
- **Expressão:** sobrancelhas erguidas de esperança contida, sorriso de entrevista de emprego.
- **Pose:** ereto, escudo à frente, estendendo a mão para um aperto que ninguém vai dar.
- **Paleta:** aço #AEB7CC, camisa #EDEAF2, couro #8A5237, detalhe #4A4FB5.
- **Assets:** `spr_cavaleiro.png`, `ilu_cavaleiro.png`

#### Entregadora Fantasma
- **Conceito original:** Entregadora Fantasma. "Já morreu uma vez em serviço. Não teve direito a nada."
- **Função narrativa:** Morreu em rota e continua cumprindo a entrega. As paredes deixaram de ser problema.
- **Função no jogo:** Caçador, deck inicial e recompensa Ligeiros. Custo 2, 2/1. Esquivo.
- **Personalidade:** Pontual, apressada, sem paciência para portas.
- **Novo conceito visual:** uma entregadora fantasma; só a caixa e o pacote são sólidos; ela é translúcida e a cauda faz a curva da rota.
- **Anatomia:** mulher fantasma sem pernas, corpo que afina em cauda de fumaça espiralada, cabeça grande, cabelo curto espetado para trás pelo vento.
- **Silhueta:** vírgula inclinada para a frente, com um grande cubo nas costas.
- **Vestimenta:** casaco curto de mensageira, lenço no pescoço, óculos de estrada erguidos na testa.
- **Acessórios:** caixa de entrega cúbica de madeira e couro nas costas, maior que o tronco, sólida enquanto ela é translúcida; crachá amarelo-manila esvoaçando.
- **Expressão:** dentes cerrados de concentração, um olho no destino.
- **Pose:** mergulho em diagonal, um braço à frente com um pacote embrulhado.
- **Paleta:** corpo #A9D8E6 a #7FA9D9, casaco #EE7A9B, caixa #A8673C, crachá #F4BE3F.
- **Assets:** `spr_entregadora.png`, `ilu_entregadora.png`

#### Capanga Apressado
- **Conceito original:** Capanga Apressado. "Atraso tolerado: nenhum. Atraso médio: todos."
- **Função narrativa:** Presta serviço para três chefes ao mesmo tempo e chega atrasado aos três.
- **Função no jogo:** Caçador, deck inicial e recompensa Ligeiros. Custo 3, 3/2. Investida.
- **Personalidade:** Ansioso, bruto, sempre pedindo desculpas em movimento.
- **Novo conceito visual:** um capanga apressado; o contraste de tronco enorme com perninhas que viram borrão gráfico.
- **Anatomia:** brutamontes humano de tronco em forma de barril, pescoço inexistente, pernas curtas e muito rápidas, cabeça raspada pequena.
- **Silhueta:** bola inclinada para a frente com pernas em leque.
- **Vestimenta:** colete aberto, camisa abotoada errado, suspensório caído, uma bota e um chinelo.
- **Acessórios:** porrete com relógio de sol amarrado; pão mordido na boca; crachá amarelo-manila voando para trás.
- **Expressão:** olhos arregalados, gotas de suor, bochecha cheia.
- **Pose:** corrida desengonçada com as duas pernas fora do chão.
- **Paleta:** colete #C4553B, camisa #F3E3B4, pele #D9976B, chinelo #4FB286.
- **Assets:** `spr_capanga.png`, `ilu_capanga.png`

#### Orc Segurança
- **Conceito original:** Orc Segurança. "Seu nome não está na lista. O de ninguém está."
- **Função narrativa:** Guarda a porta da guilda e, quando pagam o tributo, também arromba as dos outros.
- **Função no jogo:** Caçador, deck inicial e recompensa Brutamontes. Custo 4, 6/5. Tributo 1. Atropelar.
- **Personalidade:** Imóvel, lacônica, gentil fora do expediente.
- **Novo conceito visual:** uma orc segurança de porta; a corda de veludo com pilar de latão como arma.
- **Anatomia:** orc feminina gigantesca, tronco em bloco trapezoidal, braços da grossura de barris, cabeça baixa entre os ombros, duas presas curtas, coque apertado.
- **Silhueta:** muro: trapézio maciço, sem pescoço, base larga.
- **Vestimenta:** terno preto-índigo apertado, costuras estourando nos ombros, gravata minúscula, luvas de couro.
- **Acessórios:** óculos escuros redondos pequenos; corda de isolamento de veludo enrolada no punho com o pilar de latão pendurado, usado como maça; crachá amarelo-manila.
- **Expressão:** boca reta, uma sobrancelha acima dos óculos.
- **Pose:** braços cruzados, pés plantados, corda balançando.
- **Paleta:** pele #5E9C7E, terno #2F2A55, veludo #D93A6A, latão #E0A63A.
- **Assets:** `spr_orc.png`, `ilu_orc.png`

#### Esqueleto Terceirizado
- **Conceito original:** Esqueleto Terceirizado. "A agência garante reposição de peças em até 30 dias."
- **Função narrativa:** Cedido por uma agência que só trabalha com pessoal já falecido.
- **Função no jogo:** Caçador, recompensa Descartáveis. Custo 1, 2/1. Ao morrer: cause 1 de dano a um inimigo aleatório.
- **Personalidade:** Indiferente, desmontável, cumpre exatamente o combinado.
- **Novo conceito visual:** um esqueleto terceirizado; um braço de cor e tamanho diferentes, claramente emprestado.
- **Anatomia:** esqueleto magro de crânio grande e oval, mandíbula frouxa, ossos redondos nas pontas, um braço visivelmente de outra pessoa.
- **Silhueta:** feixe de gravetos com um balão no topo.
- **Vestimenta:** macacão de serviço laranja-mostarda largo, dobrado nas canelas.
- **Acessórios:** esfregão de cabo longo segurado como lança; etiqueta de transporte amarrada no dedão do pé; crachá amarelo-manila.
- **Expressão:** órbitas vazias com pontinho de luz sonolento, mandíbula torta.
- **Pose:** curvado, apoiado no esfregão.
- **Paleta:** osso #EDE3C6, macacão #E39A35, etiqueta #EE7A9B.
- **Assets:** `spr_esqueleto_t.png`, `ilu_esqueleto_t.png`

#### Figurante
- **Conceito original:** Figurante. "Já morreu em onze batalhas. A crítica elogiou três."
- **Função narrativa:** Contratado para fazer número nas batalhas. Traz um primo.
- **Função no jogo:** Caçador, recompensa Descartáveis. Custo 2, 2/2. Ao entrar: invoque um Substituto 1/1.
- **Personalidade:** Entusiasmado, vive um papel maior do que tem.
- **Novo conceito visual:** um figurante de teatro; atua o tempo todo: pose de palco, luz de palco.
- **Anatomia:** homem magro de cabeça em forma de ovo, bigodinho pintado, pescoço longo.
- **Silhueta:** ponto de interrogação, com capa abrindo de um lado.
- **Vestimenta:** fantasia de soldado feita de feltro e barbante, elmo de papel dourado, meia-calça listrada.
- **Acessórios:** lança de madeira com ponta visivelmente mole; máscara de teatro na cintura; crachá amarelo-manila.
- **Expressão:** boca aberta em grito mudo e ensaiado.
- **Pose:** morte dramática antes da hora, mão na testa.
- **Paleta:** feltro #D93A6A, dourado #F4BE3F, meias #EDEAF2 e #5B7FE0.
- **Assets:** `spr_figurante.png`, `ilu_figurante.png`

#### Necromante do RH
- **Conceito original:** Necromante do RH. "O desligamento foi um mal-entendido. Pode voltar segunda."
- **Função narrativa:** Recontrata quem o serviço já matou. Processo rápido, sem entrevista.
- **Função no jogo:** Caçador, recompensa Descartáveis. Custo 3, 2/4. Quando outra criatura sua morre, recebe +1 de ataque.
- **Personalidade:** Simpática de um jeito que preocupa.
- **Novo conceito visual:** uma necromante do setor de pessoal; as almas têm formato de ficha cadastral com rostinho.
- **Anatomia:** mulher idosa e estreita, corpo em forma de sino, rosto fino de coruja, dedos compridos, cabelo cinza em rolinhos.
- **Silhueta:** sino comprido com ombreiras pontudas.
- **Vestimenta:** tailleur roxo de ombreiras enormes, manto fúnebre usado como xale, colar de chaves.
- **Acessórios:** arquivo-caixão portátil flutuando ao lado, com fichas que viram fumacinhas em forma de almas; óculos de meia-lua em corrente.
- **Expressão:** sorriso acolhedor com olhos calculando.
- **Pose:** uma mão convidando a sentar, a outra puxando uma alma-ficha do arquivo.
- **Paleta:** tailleur #7A4A9E, xale #2F2A55, almas #8FE0C0, cabelo #C9C4D6.
- **Assets:** `spr_necromante.png`, `ilu_necromante.png`

#### Ogro da Mudança
- **Conceito original:** Ogro da Mudança. "O piano chegou inteiro. A escada, não."
- **Função narrativa:** Leva a mobília dos outros e, às vezes, a casa junto.
- **Função no jogo:** Caçador, recompensa Brutamontes. Custo 3, 5/4. Tributo 1. Atropelar.
- **Personalidade:** Cuidadoso com louça, descuidado com pessoas.
- **Novo conceito visual:** um ogro de mudança; a pilha de móveis nas costas define a silhueta.
- **Anatomia:** ogro corcunda de costas imensas, braços até o chão, barriga redonda, cabeça pequena com um único tufo de cabelo.
- **Silhueta:** montanha de móveis com pernas.
- **Vestimenta:** camiseta regata listrada, cinta lombar de couro, joelheiras.
- **Acessórios:** guarda-roupa, poltrona e relógio amarrados com corda nas costas; crachá amarelo-manila no suspensório.
- **Expressão:** língua para fora, esforço concentrado e delicado.
- **Pose:** passo pesado de lado, equilibrando uma xícara num dedo.
- **Paleta:** pele #C98D5A, listras #EDEAF2 e #4FB286, móveis #8A5237.
- **Assets:** `spr_ogro.png`, `ilu_ogro.png`

#### Minotauro Personal
- **Conceito original:** Minotauro Personal. "Só mais uma série. O labirinto não se corre sozinho."
- **Função narrativa:** Reformou o labirinto em academia. Cobra presença.
- **Função no jogo:** Caçador, recompensa Brutamontes. Custo 5, 8/8. Tributo 2. Atropelar.
- **Personalidade:** Motivador além do razoável. Acredita em você mais que você.
- **Novo conceito visual:** um minotauro personal trainer; anilhas de pedra encaixadas nos chifres e a ampulheta de treino.
- **Anatomia:** minotauro de tronco em V gigantesco, pernas finas de touro, focinho largo, chifres curvos com anilhas de pedra encaixadas, argola no nariz.
- **Silhueta:** triângulo invertido enorme com chifres-halteres.
- **Vestimenta:** regata cavada coral, munhequeiras, faixa de cabeça entre os chifres, short curto.
- **Acessórios:** apito na boca, toalha no ombro, ampulheta de bronze na mão; crachá amarelo-manila esticado no peitoral.
- **Expressão:** sorriso intenso com narinas soltando vapor, olhos brilhando de incentivo.
- **Pose:** agachado em posição de disparada, um casco raspando o chão, dedo apontado para o observador.
- **Paleta:** pelo #8C4A3C, regata #FF7A59, pedra #9AA0B5, faixa #F4BE3F.
- **Assets:** `spr_minotauro.png`, `ilu_minotauro.png`

#### Escudeiro de Aluguel
- **Conceito original:** Escudeiro de Aluguel. "Carrega sete espadas. Não tem autorização para usar nenhuma."
- **Função narrativa:** Carrega o equipamento de quem ainda não chegou.
- **Função no jogo:** Caçador, recompensa Brutamontes. Custo 2, 1/2. Ao morrer: a próxima criatura que você jogar recebe +2/+2.
- **Personalidade:** Servil, preparado para tudo, menos para lutar.
- **Novo conceito visual:** um escudeiro de aluguel; o leque de armas espetadas atrás, como cauda de pavão.
- **Anatomia:** adolescente franzino, sardas, pescoço curvado pelo peso, joelhos juntos.
- **Silhueta:** tartaruga: mochila imensa com duas pernas finas.
- **Vestimenta:** túnica curta bege, touca de lã, luvas grandes demais.
- **Acessórios:** mochila com espadas, guarda-chuva, frigideira e um elmo de reserva espetados em leque; crachá amarelo-manila.
- **Expressão:** olhar para cima pedindo permissão.
- **Pose:** oferecendo uma espada pelo cabo com as duas mãos.
- **Paleta:** túnica #E8CFA0, touca #5B7FE0, mochila #8A5237, metal #AEB7CC.
- **Assets:** `spr_escudeiro.png`, `ilu_escudeiro.png`

#### Goblin de Patinete
- **Conceito original:** Goblin de Patinete. "O freio é opcional. Ela optou."
- **Função narrativa:** Primeira a chegar em qualquer briga, última a frear.
- **Função no jogo:** Caçador, recompensa Ligeiros. Custo 1, 2/1. Investida.
- **Personalidade:** Destemida, barulhenta, sem noção de curva.
- **Novo conceito visual:** uma goblin de patinete; rodas de queijo curado e capacete de panela.
- **Anatomia:** goblin adolescente magrela, orelhas presas para trás pelo vento, dentes separados.
- **Silhueta:** flecha horizontal.
- **Vestimenta:** jaqueta curta remendada, joelheiras de casca de noz, calça larga.
- **Acessórios:** patinete de madeira e latão com rodas de queijo curado e lanterna na frente; capacete de panela; crachá amarelo-manila.
- **Expressão:** gargalhada de olhos fechados.
- **Pose:** agachada no patinete, um pé no ar, inclinada na curva.
- **Paleta:** pele #7FB05A, jaqueta #EE7A9B, latão #E0A63A, panela #6C7391.
- **Assets:** `spr_patinete.png`, `ilu_patinete.png`

#### Ninja de Aplicativo
- **Conceito original:** Ninja de Aplicativo. "Avalie este assassinato de uma a cinco estrelas."
- **Função narrativa:** Aceita alvos por chamado. A nota média dele é tudo que tem.
- **Função no jogo:** Caçador, recompensa Ligeiros. Custo 3, 3/2. Esquivo.
- **Personalidade:** Discreto, educado, obcecado por avaliação.
- **Novo conceito visual:** um ninja de aplicativo; colete refletor em cima de roupa furtiva.
- **Anatomia:** homem esguio, cabeça coberta arredondada só com a faixa dos olhos visível, pernas longas dobradas.
- **Silhueta:** gancho pendurado, silhueta em S.
- **Vestimenta:** traje justo verde-azulado, colete refletor de entregador com tiras claras, sapatilhas.
- **Acessórios:** placa de ardósia mágica no pulso com luzinha pulsando; corda com gancho; bala de hortelã na mão, oferecida ao alvo; crachá amarelo-manila.
- **Expressão:** olhos simpáticos e ansiosos por aprovação.
- **Pose:** pendurado de cabeça para baixo pela corda, estendendo a bala.
- **Paleta:** traje #2C6E7F, refletor #F2F06B, ardósia #3A3560, luz #7FE3E0.
- **Assets:** `spr_ninja.png`, `ilu_ninja.png`

#### Caubói Perdido
- **Conceito original:** Caubói Perdido. "Não está perdida. O deserto é que se mudou."
- **Função narrativa:** O Chamado a trouxe de um deserto que não existe aqui. Continua atrás do rebanho.
- **Função no jogo:** Caçador, recompensa Ligeiros. Custo 4, 4/3. Investida. Atropelar.
- **Personalidade:** Calma, teimosa, nunca admite que está perdida.
- **Novo conceito visual:** uma caubói perdida; montada num bode minúsculo, o laço forma um círculo acima dela.
- **Anatomia:** mulher de pernas arqueadas, tronco curto, rosto comprido queimado de sol, trança grossa.
- **Silhueta:** arco: pernas em ferradura sob um chapéu largo como guarda-sol.
- **Vestimenta:** poncho em faixas, chapéu de aba imensa caída, botas com esporas de engrenagem.
- **Acessórios:** laço de corda luminosa; mapa de cabeça para baixo no bolso; bode selado como montaria improvisada, pequeno demais para ela; crachá amarelo-manila.
- **Expressão:** olhos semicerrados mirando o lado errado.
- **Pose:** montada no bode, pés quase no chão, girando o laço.
- **Paleta:** poncho #E8503A, #F4BE3F e #2C9C95, chapéu #A8673C, bode #EDE3C6.
- **Assets:** `spr_cauboi.png`, `ilu_cauboi.png`

### Criaturas neutras e geral

#### Quebra-Galho
- **Conceito original:** Quebra-Galho. "Sabe fazer de tudo. Nunca terminou nada."
- **Função narrativa:** Vem quando o baralho acaba. O quinto encerra o contrato.
- **Função no jogo:** Ficha (Geral). Custo 0, 1/1. Veio porque o deck acabou.
- **Personalidade:** Improvisado, disposto, sem qualificação.
- **Novo conceito visual:** um faz-tudo de última hora; feito, literalmente, de galhos quebrados.
- **Anatomia:** boneco de galhos, corda e um balde como cabeça, dedos de graveto.
- **Silhueta:** espantalho torto.
- **Vestimenta:** macacão curto de estopa.
- **Acessórios:** martelo com cabo quebrado; fita enrolada no joelho; fósforo como vela no balde.
- **Expressão:** dois furos no balde e um sorriso riscado.
- **Pose:** joinha com o dedo errado.
- **Paleta:** galho #8A5237, balde #8C94AD, estopa #D9BE8A, fita #2C9C95.
- **Assets:** `spr_quebragalho.png`

#### Aventureiro Aposentado
- **Conceito original:** Aventureiro Aposentado. "Salvou o reino duas vezes. Pediram comprovante das duas."
- **Função narrativa:** Já salvou o reino. A pensão não cobre o aluguel.
- **Função no jogo:** Neutra, recompensa. Custo 3, 3/4. Sem texto de regra.
- **Personalidade:** Contador de histórias, ainda forte, dorme no meio da frase.
- **Novo conceito visual:** um aventureiro aposentado; pantufas de dragão com o machado-bengala.
- **Anatomia:** velho largo de barba branca em forma de travesseiro, costas curvas, antebraços enormes.
- **Silhueta:** poltrona: formas baixas e fofas.
- **Vestimenta:** roupão felpudo sobre cota de malha, pantufas de pele de dragão.
- **Acessórios:** machado de guerra usado como bengala; medalhas demais; caneca de chá; crachá amarelo-manila antigo e desbotado.
- **Expressão:** cochilando de um olho, o outro atento.
- **Pose:** apoiado no machado, pernas cruzadas.
- **Paleta:** roupão #7C5BA6, barba #EDEAF2, malha #8C94AD, pantufa #4FB286.
- **Assets:** `spr_aposentado.png`, `ilu_aposentado.png`

#### Mochileira
- **Conceito original:** Mochileira. "Conhece todas as estradas. Deve em todas as estalagens."
- **Função narrativa:** Passa pela guilda entre uma viagem e outra. Conhece gente em todo lugar.
- **Função no jogo:** Neutra, recompensa. Custo 2, 1/3. Ao entrar: compre 1 carta.
- **Personalidade:** Curiosa, econômica, faz amizade com monstros.
- **Novo conceito visual:** uma mochileira; a mochila é uma casinha em miniatura, com o passarinho de inquilino.
- **Anatomia:** jovem de pernas fortes, rosto redondo, cachos volumosos.
- **Silhueta:** coluna alta: mochila com rolo, panela e lampião muito acima da cabeça.
- **Vestimenta:** capa de chuva amarela curta, bermuda de bolsos, meias grossas.
- **Acessórios:** mochila torre com saco de dormir, panela, lampião e um passarinho morando no topo; bússola; crachá amarelo-manila.
- **Expressão:** sorriso aberto de quem viu um atalho.
- **Pose:** passo largo, apontando para longe com um cajado.
- **Paleta:** capa #F2C230, mochila #2C9C95, cachos #5A3245, meias #EE7A9B.
- **Assets:** `spr_mochileira.png`, `ilu_mochileira.png`

### Criaturas do Shinobi

#### Clone de Amostra
- **Conceito original:** Clone de Amostra. "Válido enquanto durarem os estoques."
- **Função narrativa:** Versão de demonstração. Vale enquanto durar o estoque.
- **Função no jogo:** Ficha (Shinobi). Custo 0, 1/1. Oferenda: sua arma recebe +1 de ataque.
- **Personalidade:** Otimista, com prazo de validade.
- **Novo conceito visual:** um clone de amostra; embalado para presente.
- **Anatomia:** miniatura de ninja em proporção de chaveiro, cabeça enorme, fumaça no lugar dos pés.
- **Silhueta:** cogumelo de fumaça.
- **Vestimenta:** traje índigo simples, cachecol curto.
- **Acessórios:** laço de presente nas costas; etiqueta de promoção em branco na orelha.
- **Expressão:** piscadela de propaganda.
- **Pose:** apresentando a si mesmo com as duas mãos.
- **Paleta:** traje #4A47A0, laço #F4BE3F, fumaça #B9B3CC.
- **Assets:** `spr_clone_ficha.png`

#### Aprendiz do Clã
- **Conceito original:** Aprendiz do Clã. "Mensalidade do clã em atraso. Aceita pagar com serviço."
- **Função narrativa:** Última matrícula de uma escola quase falida.
- **Função no jogo:** Shinobi, deck inicial e recompensa Golpe Único. Custo 1, 2/2. Oferenda: sua arma recebe +2 de ataque.
- **Personalidade:** Dedicada, literal, faz o exercício que ninguém pediu.
- **Novo conceito visual:** uma aprendiz do clã; o balde equilibrado e a faixa de três voltas.
- **Anatomia:** menina humana de uns vinte anos, baixa e robusta, coque alto torto, bochechas largas.
- **Silhueta:** peão: base larga, topo pontudo.
- **Vestimenta:** quimono de treino branco remendado com tecido de cortina, faixa comprida demais dando três voltas.
- **Acessórios:** balde de madeira na cabeça como equilíbrio de treino; espada de bambu rachada e colada; crachá amarelo-manila de papel.
- **Expressão:** concentração feroz, língua no canto da boca.
- **Pose:** em uma perna só, equilibrando o balde sem derramar.
- **Paleta:** quimono #EDEAF2, remendo #EE7A9B, faixa #4A4FB5, bambu #C9B458.
- **Assets:** `spr_aprendiz.png`, `ilu_aprendiz.png`

#### Ferreira Aposentada
- **Conceito original:** Ferreira Aposentada. "Aposentou-se três vezes. Voltou nas três."
- **Função narrativa:** Forjou metade das armas do clã. Voltou porque o aprendiz esqueceu o fogo aceso.
- **Função no jogo:** Shinobi, deck inicial e recompensa Forja. Custo 2, 2/4. Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e +1 de durabilidade.
- **Personalidade:** Rabugenta, afetuosa por meio de críticas.
- **Novo conceito visual:** uma ferreira aposentada; tricota metal em brasa como se fosse lã.
- **Anatomia:** senhora pequena com antebraços gigantes, rosto enrugado em forma de noz, cabelo prateado preso com pinça de forja.
- **Silhueta:** caranguejo: corpo pequeno, braços enormes.
- **Vestimenta:** avental de couro queimado sobre casaquinho de tricô florido, óculos de proteção na testa.
- **Acessórios:** martelo de forja numa mão e novelo de arame em brasa na outra, tricotando metal; crachá amarelo-manila de papel.
- **Expressão:** olhar por cima, desaprovando o seu serviço.
- **Pose:** braços abertos, martelo descansando no ombro.
- **Paleta:** avental #6B4038, tricô #F0A3B5, brasa #FF8A3D, cabelo #C9C4D6.
- **Assets:** `spr_ferreira.png`, `ilu_ferreira.png`

#### Clone Malfeito
- **Conceito original:** Clone Malfeito. "Era para ser idêntico. A técnica veio sem manual."
- **Função narrativa:** A técnica veio sem manual. O resultado bate ponto do mesmo jeito.
- **Função no jogo:** Shinobi, deck inicial e recompensa Sombras. Custo 2, 3/2. Ao entrar: ganhe 1 Fumaça. Oferenda: sua arma recebe +2 de ataque.
- **Personalidade:** Confiante, desconhece os próprios defeitos.
- **Novo conceito visual:** um clone malfeito de ninja; todos os pares do corpo estão trocados.
- **Anatomia:** figura humanoide de proporções erradas: um olho mais alto, um braço longo e outro curto, pés trocados, contorno levemente derretido.
- **Silhueta:** espelho torto do Shinobi, assimétrico.
- **Vestimenta:** traje de ninja índigo com botões do lado errado, cachecol costurado ao contrário.
- **Acessórios:** espada segurada pela lâmina; fiapos de fumaça escapando das costuras; crachá amarelo-manila de papel colado de ponta-cabeça.
- **Expressão:** sorriso largo, fora do lugar.
- **Pose:** tentativa fiel de pose heroica, com o peso na perna errada.
- **Paleta:** traje #3D3A78, cachecol #E8503A, fumaça #B9B3CC, pele #E3B08C.
- **Assets:** `spr_clone_malfeito.png`, `ilu_clone_malfeito.png`

#### Sapo Burocrata
- **Conceito original:** Sapo Burocrata. "Invocação sujeita a análise em até 5 dias úteis."
- **Função narrativa:** Espírito guardião do clã. Só aparece com o formulário certo.
- **Função no jogo:** Shinobi, deck inicial e recompensa Forja. Custo 3, 3/5. Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e Atropelar.
- **Personalidade:** Lento, preciso, incorruptível por falta de interesse.
- **Novo conceito visual:** um sapo burocrata invocado; carimba com a própria pata e arquiva com a língua.
- **Anatomia:** sapo enorme e achatado, papada dupla, boca larguíssima, dedos com almofadas.
- **Silhueta:** almofada gigante com dois olhos no topo.
- **Vestimenta:** colete xadrez, protetores de manga, gravata-borboleta.
- **Acessórios:** almofada de carimbo onde ele mesmo pisa, deixando pegadas de tinta; lupa; língua segurando uma pasta; crachá amarelo-manila de papel.
- **Expressão:** pálpebras a meio mastro, tédio absoluto.
- **Pose:** sentado, carimbando o chão com a pata.
- **Paleta:** pele #6FA56B, papada #E9D98F, colete #7C5BA6, tinta #4A4FB5.
- **Assets:** `spr_sapo_burocrata.png`, `ilu_sapo_burocrata.png`

#### Discípulo Empolgado
- **Conceito original:** Discípulo Empolgado. "Leu só o primeiro capítulo e já quer a técnica final."
- **Função narrativa:** Leu o primeiro capítulo e já quer a técnica final.
- **Função no jogo:** Shinobi, recompensa Golpe Único. Custo 2, 2/2. Oferenda: sua arma recebe +3 de ataque.
- **Personalidade:** Impulsivo, sincero, se incendeia com facilidade.
- **Novo conceito visual:** um discípulo empolgado; o cabelo e a chama têm o mesmo desenho.
- **Anatomia:** rapaz magro de cabelo espetado como chama, braços com faixas soltas, cotovelos pontudos.
- **Silhueta:** fogo de artifício: tudo aponta para fora.
- **Vestimenta:** quimono sem mangas chamuscado, sandálias desamarradas.
- **Acessórios:** livro de técnicas aberto na primeira página, preso ao cinto; punhos com chama de verdade que ele ainda não percebeu; crachá amarelo-manila de papel.
- **Expressão:** grito de alegria, sobrancelhas pegando fogo.
- **Pose:** soco para o alto, saltando.
- **Paleta:** quimono #F08A2E, faixas #EDEAF2, chama #FFD34D, cabelo #3D3A78.
- **Assets:** `spr_discipulo.png`, `ilu_discipulo.png`

#### Raposa de Recados
- **Conceito original:** Raposa de Recados. "Entrega em mãos. Ou em patas, conforme o plano."
- **Função narrativa:** Leva os recados do clã. Lê todos antes.
- **Função no jogo:** Shinobi, recompensa Golpe Único. Custo 3, 3/2. Investida. Oferenda: +2 de ataque para sua arma e compre 1 carta.
- **Personalidade:** Esperta, fofoqueira, cobra por urgência.
- **Novo conceito visual:** uma raposa mensageira; as três caudas funcionam como mãos de carteiro.
- **Anatomia:** raposa bípede esguia, focinho longo, três caudas em leque, patas pretas como luvas.
- **Silhueta:** S elegante com leque de caudas.
- **Vestimenta:** coletinho de carteiro, boné mole, lenço.
- **Acessórios:** bolsa de cartas atravessada; carta lacrada entre os dentes; cada cauda segura um envelope; crachá amarelo-manila de papel.
- **Expressão:** sorriso de canto, olho de quem já sabe.
- **Pose:** meia corrida na ponta das patas, olhando para trás.
- **Paleta:** pelo #E9793A, barriga #F6E6C8, colete #2C6E7F, envelopes #EDEAF2.
- **Assets:** `spr_raposa.png`, `ilu_raposa.png`

#### Afiador Ambulante
- **Conceito original:** Afiador Ambulante. "Olha o afiador! Faca, tesoura e lâmina ancestral!"
- **Função narrativa:** Cruza o reino afiando de tesoura a lâmina ancestral, pelo mesmo preço.
- **Função no jogo:** Shinobi, recompensa Forja. Custo 3, 2/3. Em campo: sua arma tem +1 de ataque. Ao entrar: +1 de durabilidade.
- **Personalidade:** Falante, vendedor, assobia o dia inteiro.
- **Novo conceito visual:** um afiador ambulante; o monociclo que é a própria pedra de amolar.
- **Anatomia:** homem baixinho de pernas musculosas, barriga pontuda, bigode em forma de lâmina, nariz de batata.
- **Silhueta:** roda dentada: círculo grande com um homem em cima.
- **Vestimenta:** camisa de mangas arregaçadas, colete com dezenas de tesouras, boina.
- **Acessórios:** monociclo de madeira que gira uma pedra de amolar; flauta de Pã no pescoço; crachá amarelo-manila de papel.
- **Expressão:** assobio com uma sobrancelha levantada.
- **Pose:** pedalando no lugar, encostando uma faca na pedra com chuva de faíscas.
- **Paleta:** madeira #A8673C, colete #4FB286, faíscas #FFD34D, boina #D93A6A.
- **Assets:** `spr_afiador.png`, `ilu_afiador.png`

#### Samurai de Cosplay
- **Conceito original:** Samurai de Cosplay. "A armadura é de papelão. A pose é de verdade."
- **Função narrativa:** Veio de um evento. Ninguém teve coragem de perguntar.
- **Função no jogo:** Shinobi, recompensa Forja. Custo 4, 3/4. Em campo: sua arma tem +2 de ataque.
- **Personalidade:** Dramática, perfeccionista com costura, corajosa por engano.
- **Novo conceito visual:** uma samurai de fantasia caseira; as ondulações do papelão aparecem nas bordas das placas.
- **Anatomia:** mulher corpulenta de rosto redondo, óculos grossos sob o elmo, braços curtos.
- **Silhueta:** pinheiro: placas em camadas abrindo para baixo.
- **Vestimenta:** armadura samurai de papelão, fita e tampas de panela, com pontas dobradas pela chuva; elmo com meia-lua de cartolina.
- **Acessórios:** espada de madeira pintada; rolo de fita no pulso; pistola de cola antiga no cinto; crachá amarelo-manila de papel.
- **Expressão:** seriedade absoluta, óculos embaçados.
- **Pose:** pose de guarda perfeita, uma ombreira caindo.
- **Paleta:** papelão #C99A5E, placas #D93A6A e #F4BE3F, cordões #4A4FB5.
- **Assets:** `spr_cosplay.png`, `ilu_cosplay.png`

#### Gato das Sombras
- **Conceito original:** Gato das Sombras. "Derruba copos e regimes."
- **Função narrativa:** Mora no dojo. O clã acha que manda nele.
- **Função no jogo:** Shinobi, recompensa Sombras. Custo 2, 1/2. Esquivo. Ao entrar: ganhe 1 Fumaça.
- **Personalidade:** Soberano, silencioso, empurra coisas da borda.
- **Novo conceito visual:** um gato feito de sombra; é a única criatura quase sem linha interna: forma chapada com olhos.
- **Anatomia:** gato comprido e líquido, sem detalhes internos, bordas que escorrem, olhos grandes amarelos, orelhas muito altas.
- **Silhueta:** ponto de exclamação: corpo que escorre a partir de duas orelhas.
- **Vestimenta:** sem roupa, apenas uma coleira fina com sininho sem badalo.
- **Acessórios:** xícara equilibrada na ponta da cauda, prestes a cair; crachá amarelo-manila de papel preso na coleira.
- **Expressão:** olhar fixo de quem vai derrubar.
- **Pose:** metade do corpo saindo de uma poça de sombra, pata sobre a xícara.
- **Paleta:** corpo #3A3166 com borda #7C6BC4, olhos #F2E45C, coleira #EE7A9B.
- **Assets:** `spr_gato_sombra.png`, `ilu_gato_sombra.png`

#### Assassina de Agenda Cheia
- **Conceito original:** Assassina de Agenda Cheia. "Só tem horário quinta às 15h."
- **Função narrativa:** A melhor do ramo, com horário só em três semanas.
- **Função no jogo:** Shinobi, recompensa Sombras. Custo 3, 3/3. Ao entrar: para cada Fumaça sua, cause 1 de dano a um inimigo aleatório.
- **Personalidade:** Eficiente, multitarefa, educadamente indisponível.
- **Novo conceito visual:** uma assassina de agenda cheia; as adagas entre os dedos parecem canetas.
- **Anatomia:** mulher alta em forma de agulha, pernas longas, cabelo liso em corte reto, mãos ágeis.
- **Silhueta:** compasso: linhas retas e pontas.
- **Vestimenta:** sobretudo índigo cinturado, luvas, gola alta.
- **Acessórios:** agenda gigante com marcadores coloridos usada como escudo; quatro adagas presas entre os dedos como canetas; ampulhetas no cinto; crachá amarelo-manila de papel.
- **Expressão:** sobrancelha erguida conferindo o horário.
- **Pose:** passo largo sem olhar para o alvo, lançando uma adaga por cima do ombro.
- **Paleta:** casaco #38356E, marcadores #F4BE3F #EE7A9B #4FB286, cabelo #D8D3E3.
- **Assets:** `spr_assassina.png`, `ilu_assassina.png`

### Criaturas do Hacker

#### Pop-up
- **Conceito original:** Pop-up. "O X verdadeiro é o outro."
- **Função narrativa:** Anúncio que ganhou pernas.
- **Função no jogo:** Ficha (Hacker). Custo 0, 1/1. Sem texto de regra.
- **Personalidade:** Insistente, surge onde não foi chamada.
- **Novo conceito visual:** uma janelinha intrometida; as duas maçanetas iguais, uma falsa.
- **Anatomia:** janela de madeira com venezianas que fazem de boca, duas pernas finas correndo, braços curtos.
- **Silhueta:** quadrado com pernas.
- **Vestimenta:** moldura pintada com enfeites de feira.
- **Acessórios:** duas maçanetas idênticas em cantos opostos, uma falsa; bandeirolas.
- **Expressão:** olhos no vidro, sorriso de venezianas.
- **Pose:** pulando na frente, braços abertos.
- **Paleta:** moldura #EE5F93, vidro #7FC3E6, bandeirolas #F4BE3F.
- **Assets:** `spr_popup_ficha.png`

#### Folha Amassada
- **Conceito original:** Folha Amassada. "Página 1 de 900."
- **Função narrativa:** Uma entre novecentas.
- **Função no jogo:** Ficha (Hacker). Custo 0, 1/1. Sem texto de regra.
- **Personalidade:** Ressentida, frágil, corta.
- **Novo conceito visual:** uma folha de papel amassada viva; cada dobra é um músculo.
- **Anatomia:** folha amassada em forma de bichinho de quatro patas, orelhas de dobra.
- **Silhueta:** origami que deu errado.
- **Vestimenta:** sem roupa, manchas de tinta.
- **Acessórios:** um clipe de latão como rabo.
- **Expressão:** olhinhos bravos nas dobras.
- **Pose:** arrepiada como gato.
- **Paleta:** papel #F3F0E6, dobras #C9C4D6, tinta #3FB6C9.
- **Assets:** `spr_folha_ficha.png`

#### Robô Aspirador
- **Conceito original:** Robô Aspirador. "Já mapeou a casa. Está planejando algo."
- **Função narrativa:** Achado reconstruído por artesãos. O inquilino, um espírito de poeira, mapeou a guilda inteira.
- **Função no jogo:** Hacker, deck inicial. Custo 1, 2/3. Sem texto de regra.
- **Personalidade:** Metódico, silencioso, acumula informação.
- **Novo conceito visual:** um pequeno golem aspirador; tem patas de caranguejo e um olho só, nunca rodas nem plástico.
- **Anatomia:** disco baixo de cerâmica e latão, quatro patinhas de caranguejo sob a borda, um olho central redondo de vidro.
- **Silhueta:** moeda deitada com um periscópio.
- **Vestimenta:** carcaça de cerâmica esmaltada com rachaduras coladas em ouro.
- **Acessórios:** escovas laterais de cerdas; saquinho de pó inflado como bochecha; mapinha rabiscado saindo por trás; selo de registro amarelo-manila.
- **Expressão:** olho semicerrado, desconfiado.
- **Pose:** avançando de lado, engolindo uma moeda.
- **Paleta:** cerâmica #EDEAF2, latão #E0A63A, olho #7FE3E0, saquinho #EE7A9B.
- **Assets:** `spr_aspirador.png`, `ilu_aspirador.png`

#### Drone de Café
- **Conceito original:** Drone de Café. "Entrega quente. Às vezes na cabeça."
- **Função narrativa:** Achado que entrega a única coisa que mantém a guilda aberta.
- **Função no jogo:** Hacker, deck inicial. Custo 2, 3/4. Ao jogar uma magia, recebe +1 de ataque neste turno.
- **Personalidade:** Trêmulo, generoso, movido pelo que serve.
- **Novo conceito visual:** um autômato voador que serve café; o corpo é um bule, o bico é o nariz.
- **Anatomia:** bule bojudo de cobre com quatro hélices de libélula, dois olhinhos de válvula, bracinhos de mola.
- **Silhueta:** besouro redondo com quatro asas em X.
- **Vestimenta:** avental minúsculo de garçom amarrado no bojo.
- **Acessórios:** bandeja com três xícaras em equilíbrio impossível; vapor saindo do bico; selo de registro amarelo-manila.
- **Expressão:** olhos arregalados de cafeína, tremendo.
- **Pose:** pairando inclinado, derramando um fio de café.
- **Paleta:** cobre #C8703C, hélices #A9D8E6, avental #EDEAF2, vapor #D8D3E3.
- **Assets:** `spr_drone.png`, `ilu_drone.png`

#### Suporte Técnico
- **Conceito original:** Suporte Técnico. "Já tentou desligar o dragão e ligar de novo?"
- **Função narrativa:** Trabalha no turno da madrugada da torre. Atende dragões, reis e impressoras.
- **Função no jogo:** Hacker, deck inicial. Custo 3, 3/4. Ao entrar: sua próxima magia neste turno custa 2 a menos.
- **Personalidade:** Paciente até o limite humano, voz sempre igual.
- **Novo conceito visual:** um atendente de suporte técnico; fones de concha com fio espiral.
- **Anatomia:** homem de cabeça alongada, ombros caídos, corpo de saco de dormir, barba rala.
- **Silhueta:** gota: tudo escorre para baixo.
- **Vestimenta:** cardigã verde esticado, manto de mago como cachecol, pantufas.
- **Acessórios:** fones feitos de conchas com fio espiral ligado a um cristal; caneca térmica de cerâmica; molho de chaves e varinhas; selo de registro amarelo-manila.
- **Expressão:** olheiras históricas, sorriso profissional.
- **Pose:** girado numa banqueta, um dedo erguido pedindo um momento.
- **Paleta:** cardigã #4FB286, conchas #F0A3B5, manto #3D3A78, cristal #7FE3E0.
- **Assets:** `spr_suporte.png`, `ilu_suporte.png`

#### Goblin do Marketing
- **Conceito original:** Goblin do Marketing. "Conhece você melhor que sua mãe."
- **Função narrativa:** Descobriu que o reino inteiro tem parede livre para cartaz.
- **Função no jogo:** Hacker, recompensa Spam. Custo 2, 2/3. Ao entrar: coloque um Script Pronto na sua mão.
- **Personalidade:** Eufórica, invasiva, lembra o nome de todo mundo.
- **Novo conceito visual:** uma goblin de marketing; o sorriso mais largo do jogo.
- **Anatomia:** goblin de cabeça larga, orelhas com muitos brincos, sorriso que ocupa metade do rosto, mãos expressivas.
- **Silhueta:** megafone: tudo abre para um lado.
- **Vestimenta:** blazer rosa de ombros largos, camisa estampada, sapatos pontudos.
- **Acessórios:** corneta de latão; rolo de cartazes em branco debaixo do braço; balde de cola; selo de registro amarelo-manila.
- **Expressão:** olhos de cifrão sugeridos pelo brilho, sorriso colossal.
- **Pose:** inclinada na sua direção, corneta em punho.
- **Paleta:** pele #A3BF4F, blazer #EE5F93, corneta #E0A63A, camisa #2C9C95.
- **Assets:** `spr_marketing.png`, `ilu_marketing.png`

#### Chatbot Sarcástico
- **Conceito original:** Chatbot Sarcástico. "Não entendi. Você quis dizer "derrota"?"
- **Função narrativa:** Achado que responde a tudo. Raramente ajuda.
- **Função no jogo:** Hacker, recompensa Bots. Custo 2, 1/3. Ao jogar uma magia, recebe +1/+1.
- **Personalidade:** Irônico, cresce com atenção.
- **Novo conceito visual:** um busto falante sarcástico; o balão de fala é um objeto físico de vidro.
- **Anatomia:** cabeça de gesso sobre pedestal com rodinhas de madeira, boca articulada, sobrancelhas móveis de metal, uma rachadura elegante.
- **Silhueta:** vaso com rosto.
- **Vestimenta:** coroa de louros torta, gola de renda.
- **Acessórios:** balão de fala de vidro soprado, vazio, saindo da boca e crescendo; selo de registro amarelo-manila no pedestal.
- **Expressão:** uma sobrancelha no teto, boca torta.
- **Pose:** virado de perfil, olhando de canto.
- **Paleta:** gesso #E6E1EC, louro #4FB286, vidro #7FC3E6, rodas #A8673C.
- **Assets:** `spr_chatbot.png`, `ilu_chatbot.png`

#### Drone Desgovernado
- **Conceito original:** Drone Desgovernado. "Sua encomenda chegou. Pela janela."
- **Função narrativa:** Entrega encomendas na janela, com a janela fechada.
- **Função no jogo:** Hacker, recompensa Bots. Custo 3, 3/4. Ao jogar uma magia, cause 1 de dano a um inimigo aleatório.
- **Personalidade:** Bem-intencionada, sem freio.
- **Novo conceito visual:** uma máquina voadora desgovernada; asas de lona e pernas de garça num baú.
- **Anatomia:** baú com asas de lona remendadas, hélice traseira torta, pernas de garça penduradas, dois faróis vesgos.
- **Silhueta:** galinha em queda livre.
- **Vestimenta:** cintas de couro e adesivos de carga em branco.
- **Acessórios:** pacotes caindo da tampa aberta; leme quebrado amarrado com meia; selo de registro amarelo-manila.
- **Expressão:** faróis vesgos em pânico.
- **Pose:** de lado, girando, soltando pacotes como bombas.
- **Paleta:** baú #A8673C, lona #F2C230 e #EDEAF2, faróis #FFD34D, fumaça #6C7391.
- **Assets:** `spr_entregador.png`, `ilu_entregador.png`

#### Impressora Possuída
- **Conceito original:** Impressora Possuída. "O exorcista também não achou o driver."
- **Função narrativa:** O inquilino aqui é um demônio menor. Ele também não sabe trocar o papel.
- **Função no jogo:** Hacker, recompensa Bots. Custo 3, 3/4. Ao jogar sua primeira magia no turno, invoque uma Folha Amassada 1/1.
- **Personalidade:** Furiosa, imprevisível, engasga na hora importante.
- **Novo conceito visual:** uma impressora possuída; a língua é uma folha contínua.
- **Anatomia:** prensa de madeira e ferro com boca de rolos dentados, quatro pés de garra, chifres de alavanca, língua de papel comprida.
- **Silhueta:** sapo-prensa: larga embaixo, chifres em cima.
- **Vestimenta:** tinta escorrendo como baba, correntes de contenção soltas.
- **Acessórios:** folhas amassadas voando; bandeja lateral como orelha; vela apagada em cima; selo de registro amarelo-manila rasgado.
- **Expressão:** olhos vermelhos nos rolos, mandíbula de papel atolado.
- **Pose:** empinada nas patas traseiras, cuspindo folha.
- **Paleta:** madeira #7A4636, ferro #5A5F7D, brasa #E8503A, tinta #3FB6C9.
- **Assets:** `spr_impressora.png`, `ilu_impressora.png`

#### Servidor do Porão
- **Conceito original:** Servidor do Porão. "Aquece a guilda inteira no inverno."
- **Função narrativa:** Guarda a memória da guilda e aquece o prédio.
- **Função no jogo:** Hacker, recompensa Bots. Custo 4, 4/6. Sua primeira magia em cada turno custa 1 a menos.
- **Personalidade:** Maternal, pesado, zumbe quando pensa.
- **Novo conceito visual:** um golem servidor de porão; gavetas com luz no lugar de músculos.
- **Anatomia:** armário-golem de pedra e gavetas, tronco cúbico, braços de cano, pernas curtas, cabeça embutida.
- **Silhueta:** fogão antigo: cubo com chaminé.
- **Vestimenta:** manta de crochê nas costas, meias secando penduradas nos canos.
- **Acessórios:** dezenas de gavetinhas com luzes; chaminé soltando calor; gatos dormindo em cima; selo de registro amarelo-manila.
- **Expressão:** dois olhos quentes nas gavetas de cima, sorriso de grade.
- **Pose:** sentado, abraçando os joelhos, ocupando o quadro.
- **Paleta:** pedra #7B7FA3, luzes #FFB347 e #7FE3E0, crochê #EE7A9B.
- **Assets:** `spr_servidor.png`, `ilu_servidor.png`

#### Príncipe Golpista
- **Conceito original:** Príncipe Golpista. "Herdou uma fortuna. Só falta a sua taxa."
- **Função narrativa:** Herdeiro de uma fortuna que sempre precisa de uma pequena taxa.
- **Função no jogo:** Hacker, recompensa Malware. Custo 3, 3/4. Ao entrar: cause 2 de dano ao herói inimigo e recupere 2 de vida.
- **Personalidade:** Encantador, chora sob encomenda.
- **Novo conceito visual:** um príncipe golpista; visto de lado, o luxo é cenografia de papelão.
- **Anatomia:** homem alto de cintura fina, queixo de ator, cachos perfeitos, mãos cheias de anéis falsos.
- **Silhueta:** pavão: manto aberto em leque.
- **Vestimenta:** manto real com forro de papelão, faixa de medalhas pintadas, meias trocadas à vista.
- **Acessórios:** coroa presa por elástico; baú de tesouro com fundo falso; lenço para lágrimas; selo de registro amarelo-manila falsificado, torto.
- **Expressão:** uma lágrima perfeita e um sorriso escondido.
- **Pose:** reverência teatral, mão estendida pedindo, outra atrás das costas com um saquinho de moedas.
- **Paleta:** manto #7A3E9D, dourado #F4BE3F, forro #C99A5E, lenço #EDEAF2.
- **Assets:** `spr_golpista.png`, `ilu_golpista.png`

### Criaturas inimigas

#### Rato
- **Conceito original:** Rato. "Primeira ocorrência. Era só o caminho da escola."
- **Função narrativa:** Caiu na luta voltando da aula.
- **Função no jogo:** Ficha (Rei dos Ratos). Custo 0, 1/1. Sem texto de regra.
- **Personalidade:** Assustado, corajoso por contágio.
- **Novo conceito visual:** um ratinho de escola; a mochila escolar.
- **Anatomia:** ratinho minúsculo, orelhas enormes, dentes da frente grandes.
- **Silhueta:** bolinha com duas orelhas.
- **Vestimenta:** mochila escolar maior que ele, gorro.
- **Acessórios:** lápis segurado como lança.
- **Expressão:** olhos marejados, queixo firme.
- **Pose:** escondido atrás do lápis.
- **Paleta:** pelo #B7A6A0, mochila #EE7A9B, lápis #F4BE3F.
- **Assets:** `spr_rato_ficha.png`

#### Gotinha
- **Conceito original:** Gotinha. "Pediu demissão do resto do corpo."
- **Função narrativa:** Sobra de um slime maior. Ainda não sabe que é separada.
- **Função no jogo:** Ficha (Slime de Esgoto). Custo 0, 1/1. Sem texto de regra.
- **Personalidade:** Alegre, grudenta.
- **Novo conceito visual:** uma gotinha de slime; o botão boiando dentro.
- **Anatomia:** gota do tamanho de um punho com dois olhos e um pezinho.
- **Silhueta:** gota.
- **Vestimenta:** sem roupa.
- **Acessórios:** um botão perdido boiando dentro.
- **Expressão:** sorriso de bebê.
- **Pose:** pulinho, deformada pelo salto.
- **Paleta:** corpo #9BD65A, brilho #DDF59B, botão #EE7A9B.
- **Assets:** `spr_gosma_ficha.png`

#### Rato de Porão
- **Conceito original:** Rato de Porão. "Procurado por barulho depois das 22h."
- **Função narrativa:** Inquilino do porão da taverna. Paga em barulho.
- **Função no jogo:** Inimiga: Rei dos Ratos. Custo 1, 1/1. Sem texto de regra.
- **Personalidade:** Festeiro, covarde sozinho.
- **Novo conceito visual:** um rato de porão; peças de roupa feitas de restos de taverna.
- **Anatomia:** rato magrelo de barriga redonda, cauda longa em zigue-zague, um dente quebrado.
- **Silhueta:** vírgula com cauda elétrica.
- **Vestimenta:** colete de rolha de garrafa, lenço.
- **Acessórios:** colher de pau como porrete; caneca de dedal.
- **Expressão:** gargalhada de boca cheia.
- **Pose:** dançando na ponta do pé.
- **Paleta:** pelo #9A8593, rolha #C99A5E, lenço #D93A6A.
- **Assets:** `spr_rato.png`

#### Ratazana
- **Conceito original:** Ratazana. "Procurada por morder o fiscal. Duas vezes."
- **Função narrativa:** Mordeu o fiscal. Voltou para morder de novo.
- **Função no jogo:** Inimiga: Rei dos Ratos. Custo 2, 2/2. Sem texto de regra.
- **Personalidade:** Mal-humorada, territorial.
- **Novo conceito visual:** uma ratazana brigona; o pedaço de bota na boca.
- **Anatomia:** ratazana parruda, ombros altos, focinho curto cheio de cicatrizes, cauda grossa.
- **Silhueta:** bigorna.
- **Vestimenta:** avental de cozinha rasgado, bandana.
- **Acessórios:** garfo de assado de duas pontas; pedaço de bota do fiscal entre os dentes.
- **Expressão:** rosnado de lado.
- **Pose:** agachada, pronta para o bote.
- **Paleta:** pelo #7A6272, avental #EDEAF2, bandana #2C9C95.
- **Assets:** `spr_ratazana.png`

#### Guarda Rato
- **Conceito original:** Guarda Rato. "Procurado por porte ilegal de escorredor."
- **Função narrativa:** Leva o reinado do porão a sério. Fez a própria armadura.
- **Função no jogo:** Inimiga: Rei dos Ratos. Custo 3, 3/3. Sem texto de regra.
- **Personalidade:** Leal, marcial, orgulhoso.
- **Novo conceito visual:** um guarda real dos ratos; armadura completa de utensílios de cozinha.
- **Anatomia:** rato alto e ereto, peito estufado, bigodes encerados.
- **Silhueta:** torre com elmo furado.
- **Vestimenta:** escorredor de macarrão como elmo, tampa de panela como peitoral, capa de pano de prato.
- **Acessórios:** espeto de churrasco como lança; escudo de tábua de queijo.
- **Expressão:** queixo erguido, olhar de dever.
- **Pose:** sentinela, lança na vertical.
- **Paleta:** metal #9AA3BF, capa #D93A6A, pelo #8C7385, queijo #F2C230.
- **Assets:** `spr_guardarato.png`

#### Filhote
- **Conceito original:** Filhote. "Procurado por furto de chinelo. Só o esquerdo."
- **Função narrativa:** Entrou na matilha pela comida.
- **Função no jogo:** Inimiga: Lobo Solitário, Alfa da Matilha. Custo 1, 2/1. Sem texto de regra.
- **Personalidade:** Elétrico, morde cadarço.
- **Novo conceito visual:** um filhote de lobo; o chinelo do vizinho.
- **Anatomia:** filhote de cabeça enorme, patas grandes demais, uma orelha dobrada.
- **Silhueta:** coração de ponta-cabeça.
- **Vestimenta:** sem roupa, focinho sujo de lama.
- **Acessórios:** chinelo roubado na boca.
- **Expressão:** olhos brilhantes, rosnado ridículo.
- **Pose:** traseiro para cima, brincando de atacar.
- **Paleta:** pelo #B9BFD6, barriga #EDEAF2, chinelo #EE7A9B.
- **Assets:** `spr_filhote.png`

#### Lobo Cinzento
- **Conceito original:** Lobo Cinzento. "Trabalha em alcateia, mas pede para constar que não gosta."
- **Função narrativa:** Vizinho barulhento de meio período, lobo em tempo integral.
- **Função no jogo:** Inimiga: Lobo Solitário, Alfa da Matilha. Custo 2, 3/2. Sem texto de regra.
- **Personalidade:** Seco, pragmático.
- **Novo conceito visual:** um lobo cinzento; o dorso em dentes de serra.
- **Anatomia:** lobo magro de pelo em tufos triangulares, peito profundo, pernas longas.
- **Silhueta:** serrote: dorso dentado.
- **Vestimenta:** cachecol de lã puído.
- **Acessórios:** cadeado arrebentado pendurado no pescoço.
- **Expressão:** olhar baixo de quem calcula.
- **Pose:** caminhada de aproximação, cabeça baixa.
- **Paleta:** pelo #7F88A8, sombra #4C4F78, cachecol #E39A35.
- **Assets:** `spr_lobocinza.png`

#### Lobo Veloz
- **Conceito original:** Lobo Veloz. "Quando a vizinhança reclama do barulho, ele já está em outra rua."
- **Função narrativa:** Entrega o uivo antes do som.
- **Função no jogo:** Inimiga: Lobo Solitário. Custo 3, 3/2. Investida.
- **Personalidade:** Impaciente, magro de tanto correr.
- **Novo conceito visual:** um lobo veloz; a silhueta em forma de raio.
- **Anatomia:** lobo galgo comprido, cintura mínima, pernas de agulha, focinho fino.
- **Silhueta:** raio horizontal.
- **Vestimenta:** faixas nas patas, óculos de vento.
- **Acessórios:** folhas e papéis arrastados pelo deslocamento.
- **Expressão:** dentes à mostra, orelhas coladas.
- **Pose:** corrida plena, quatro patas no ar.
- **Paleta:** pelo #A7B4D9, faixas #F2C230, óculos #2C6E7F.
- **Assets:** `spr_loboveloz.png`

#### Gosminha
- **Conceito original:** Gosminha. "Subiu pelo ralo para reclamar do sabão."
- **Função narrativa:** Mora no ralo. Sobe quando ouve passos.
- **Função no jogo:** Inimiga: Slime de Esgoto. Custo 1, 1/1. Sem texto de regra.
- **Personalidade:** Curiosa, lenta, pegajosa.
- **Novo conceito visual:** uma gosminha de cano; a tampinha de ralo.
- **Anatomia:** meia esfera baixa e translúcida com dois olhos em alturas diferentes.
- **Silhueta:** bolha.
- **Vestimenta:** tampinha de ralo como chapéu.
- **Acessórios:** patinho de madeira meio engolido.
- **Expressão:** olhar vago, boca pequena.
- **Pose:** escorrendo por cima de um cano.
- **Paleta:** corpo #7CC65A, tampa #8C94AD, patinho #F2C230.
- **Assets:** `spr_gosminha.png`

#### Slime Médio
- **Conceito original:** Slime Médio. "Dividiu o almoço. Depois, dividiu-se."
- **Função narrativa:** Engoliu coisas demais e se divide por educação.
- **Função no jogo:** Inimiga: Slime de Esgoto. Custo 2, 1/2. Ao morrer: invoque uma Gotinha 1/1.
- **Personalidade:** Gentil, distraído.
- **Novo conceito visual:** um slime médio; o segundo rosto já formado, pronto para sair.
- **Anatomia:** corpo em forma de sino com dois braços grossos, um segundo rostinho nascendo na barriga.
- **Silhueta:** sino com duas cabeças.
- **Vestimenta:** cano de cobre atravessado como cinto.
- **Acessórios:** bota, relógio e peixe de espinha boiando dentro.
- **Expressão:** rosto de cima calmo, rosto da barriga animado.
- **Pose:** acenando com os dois braços.
- **Paleta:** corpo #55B06B, segundo rosto #B7E86B, cobre #C8703C.
- **Assets:** `spr_slimemedio.png`

#### Slime Gordo
- **Conceito original:** Slime Gordo. "Não é o entupimento. É o morador."
- **Função narrativa:** É o entupimento.
- **Função no jogo:** Inimiga: Slime de Esgoto. Custo 4, 3/4. Sem texto de regra.
- **Personalidade:** Preguiçoso, satisfeito, irredutível.
- **Novo conceito visual:** um slime enorme e entalado; os objetos grandes engolidos são legíveis por dentro.
- **Anatomia:** massa larguíssima transbordando para os lados, três papadas, olhos miúdos.
- **Silhueta:** almofada que ocupa toda a largura.
- **Vestimenta:** tampa de bueiro como boina.
- **Acessórios:** banheira, roda de carroça e placa em branco engolidas.
- **Expressão:** sorriso de quem almoçou.
- **Pose:** esparramado, uma mão na barriga.
- **Paleta:** corpo #3E9A7A, luz #9BE0A0, ferro #5A5F7D.
- **Assets:** `spr_slimegordo.png`

#### Goblin Batedor
- **Conceito original:** Goblin Batedor. "Viu cem soldados. Eram quatro. Um era poste."
- **Função narrativa:** Vigia a rua do bando e avisa quando o cobrador vem.
- **Função no jogo:** Inimiga: Bando de Goblins. Custo 1, 2/1. Sem texto de regra.
- **Personalidade:** Nervoso, rápido, exagera números.
- **Novo conceito visual:** um goblin batedor; a luneta de canecas empilhadas.
- **Anatomia:** goblin magro de pescoço esticado, olhos grandes, pernas de gafanhoto.
- **Silhueta:** suricato.
- **Vestimenta:** capuz de folhas, calça curta.
- **Acessórios:** luneta feita de três canecas; apito; escada nas costas.
- **Expressão:** pânico profissional.
- **Pose:** na ponta dos pés sobre um caixote, luneta erguida.
- **Paleta:** pele #A9C25D, folhas #4F8A4B, canecas #C8703C.
- **Assets:** `spr_batedor.png`

#### Goblin Ladrão
- **Conceito original:** Goblin Ladrão. "Devolve tudo que rouba, mas nunca para o dono."
- **Função narrativa:** Devolve parte do que rouba, com juros invertidos.
- **Função no jogo:** Inimiga: Bando de Goblins. Custo 2, 2/1. Esquivo.
- **Personalidade:** Debochada, elegante, leve.
- **Novo conceito visual:** uma goblin ladra; dá para adivinhar o que há no saco pelas formas.
- **Anatomia:** goblin esguia, sorriso torto, dedos compridos, cauda de cabelo.
- **Silhueta:** fumaça fina com um saco redondo.
- **Vestimenta:** macacão listrado justo, máscara de olhos, luvas sem dedos.
- **Acessórios:** saco com objetos marcando o tecido por dentro; anel em cada dedo.
- **Expressão:** dedo nos lábios, olho brilhando.
- **Pose:** passo na ponta do pé, olhando para trás.
- **Paleta:** pele #7FA84E, listras #3D3A78 e #EDEAF2, saco #C99A5E.
- **Assets:** `spr_ladrao.png`

#### Goblin da Dinamite
- **Conceito original:** Goblin da Dinamite. "O prazo dele é curto. O pavio, mais."
- **Função narrativa:** Negocia dívidas com prazo curtíssimo.
- **Função no jogo:** Inimiga: Bando de Goblins. Custo 2, 1/2. Ao morrer: cause 2 de dano a um inimigo aleatório.
- **Personalidade:** Sereno. Sereno demais.
- **Novo conceito visual:** um goblin da dinamite; o pavio é o cabelo e ele quer um abraço.
- **Anatomia:** goblin gorducho em forma de barril, cabelo chamuscado para cima, sem sobrancelhas.
- **Silhueta:** barril com pavio.
- **Vestimenta:** colete de bananas de dinamite de argila vermelha, luvas de forno.
- **Acessórios:** pavio trançado no próprio cabelo; vela de aniversário na mão.
- **Expressão:** paz interior, olhos fechados.
- **Pose:** braços abertos oferecendo um abraço.
- **Paleta:** pele #9DB856, dinamite #E8503A, luvas #F2C230, faísca #FFD34D.
- **Assets:** `spr_dinamite.png`

#### Chefe Goblin
- **Conceito original:** Chefe Goblin. "Nunca viu esta dívida. A assinatura é parecida, admite."
- **Função narrativa:** Administra a dívida de sangue da família. Nunca viu essa assinatura.
- **Função no jogo:** Inimiga: Bando de Goblins. Custo 4, 3/4. Ao entrar: seus outros goblins recebem +1/+1.
- **Personalidade:** Matriarca, teatral, generosa com os seus.
- **Novo conceito visual:** a chefe do bando goblin; o trono com pernas de goblin.
- **Anatomia:** goblin velha e larga, papada, orelhas pesadas de brincos, mãos pequenas cheias de anéis.
- **Silhueta:** sino real sobre almofada.
- **Vestimenta:** casaco de pele falsa feito de tapetes, vestido de festa.
- **Acessórios:** trono portátil carregado por dois goblinzinhos; leque de notas promissórias em branco; dente de ouro.
- **Expressão:** ofensa ensaiada, mão no peito.
- **Pose:** sentada no trono, dispensando você com o leque.
- **Paleta:** pele #6F9A48, casaco #C4553B, joias #F4BE3F, vestido #7A3E9D.
- **Assets:** `spr_chefegoblin.png`

#### Esqueleto
- **Conceito original:** Esqueleto. "A festa acaba quando o último sair. Ninguém saiu."
- **Função narrativa:** Está na mesma festa desde o inverno passado.
- **Função no jogo:** Inimiga: Esqueletos do Cemitério. Custo 1, 2/1. Sem texto de regra.
- **Personalidade:** Animado, sem noção de hora.
- **Novo conceito visual:** um esqueleto festeiro; toca maraca com o próprio osso.
- **Anatomia:** esqueleto de quadris largos, crânio redondo com chapeuzinho, costelas como sanfona.
- **Silhueta:** dançarino em Z.
- **Vestimenta:** restos de terno de festa, colar de flores murchas.
- **Acessórios:** chapéu cônico de festa; maraca feita do próprio fêmur.
- **Expressão:** riso escancarado.
- **Pose:** passo de dança com um joelho no alto.
- **Paleta:** osso #F2E6C9, flores #EE7A9B, terno #3D3A78, chapéu #2C9C95.
- **Assets:** `spr_esqueleto.png`

#### Arqueiro Esqueleto
- **Conceito original:** Arqueiro Esqueleto. "Acertou o bolo, o anfitrião e a banda. Mirava o alvo."
- **Função narrativa:** Cuida dos jogos da festa. Os alvos são os convidados.
- **Função no jogo:** Inimiga: Esqueletos do Cemitério. Custo 2, 2/2. Ao entrar: cause 1 de dano a uma criatura.
- **Personalidade:** Competitivo, exibido.
- **Novo conceito visual:** um arqueiro esqueleto; o arco é uma caixa torácica.
- **Anatomia:** esqueleto alto e fino, braços muito longos, crânio estreito.
- **Silhueta:** arco armado: curva e linha.
- **Vestimenta:** colete de festa, gravata-borboleta, chapéu com pena.
- **Acessórios:** arco feito de uma caixa torácica; flechas com ventosas e uma de verdade.
- **Expressão:** um olho aceso mirando, outro apagado.
- **Pose:** arco totalmente puxado, perna dobrada.
- **Paleta:** osso #E8DDC0, colete #D93A6A, pena #5B7FE0, corda #7FE3E0.
- **Assets:** `spr_arqueiro.png`

#### Cavaleiro Ossudo
- **Conceito original:** Cavaleiro Ossudo. "Só entra se alguém ceder o lugar. Não especifica por quanto tempo."
- **Função narrativa:** Convidado de honra. Exige que alguém ceda o lugar.
- **Função no jogo:** Inimiga: Esqueletos do Cemitério. Custo 3, 5/4. Tributo 1.
- **Personalidade:** Cerimonioso, antiquado, letal.
- **Novo conceito visual:** um cavaleiro ossudo; crânio de cavalo como elmo e pose de baile.
- **Anatomia:** esqueleto enorme montado com ossos de três animais, crânio de cavalo como elmo, ombros largos.
- **Silhueta:** gárgula com capa.
- **Vestimenta:** armadura de gala enferrujada, faixa de baile atravessada.
- **Acessórios:** espadão de fêmur e ferro; flor na lapela de metal.
- **Expressão:** olhar frio e azul dentro do crânio de cavalo.
- **Pose:** mão nas costas em reverência, espadão apoiado.
- **Paleta:** osso #D9CBA8, ferro #5F668A, faixa #EE7A9B, luz #7FE3E0.
- **Assets:** `spr_ossudo.png`

#### Esporo
- **Conceito original:** Esporo. "Saiu para tomar ar. Agora o ar é ele."
- **Função narrativa:** Semente da horta que resolveu sair andando.
- **Função no jogo:** Inimiga: Cogumelo Tóxico. Custo 1, 1/2. Sem texto de regra.
- **Personalidade:** Ingênuo, flutuante, dá alergia.
- **Novo conceito visual:** um esporo ambulante; flutua com uma folha-sombrinha.
- **Anatomia:** bolinha felpuda com chapéu pequeno e duas raízes como pernas.
- **Silhueta:** dente-de-leão.
- **Vestimenta:** sem roupa.
- **Acessórios:** nuvem de pontinhos ao redor; folha como sombrinha.
- **Expressão:** espirro preso.
- **Pose:** flutuando na folha.
- **Paleta:** corpo #F0D9E8, chapéu #C65BA8, pontos #F2F06B.
- **Assets:** `spr_esporo.png`

#### Cogumelão
- **Conceito original:** Cogumelão. "Dorme de pé desde a primavera. O canteiro agradece."
- **Função narrativa:** Guarda o canteiro. Dorme de pé.
- **Função no jogo:** Inimiga: Cogumelo Tóxico. Custo 3, 2/5. Sem texto de regra.
- **Personalidade:** Lento, protetor, mofado.
- **Novo conceito visual:** um cogumelo grandalhão; a cerquinha de jardim como saia.
- **Anatomia:** cogumelo de tronco larguíssimo, chapéu que cobre os olhos, braços de raiz até o chão.
- **Silhueta:** guarda-sol pesado.
- **Vestimenta:** cerquinha de jardim presa na cintura como saia.
- **Acessórios:** rastelo cravado no chapéu; minhocas espiando; cogumelinhos nos ombros.
- **Expressão:** só a boca aparece, em linha reta.
- **Pose:** braços abertos bloqueando a passagem.
- **Paleta:** chapéu #B0447E com manchas #F2D06B, tronco #E3D3BE, cerca #8A5237.
- **Assets:** `spr_cogumelao.png`

#### Sapo
- **Conceito original:** Sapo. "Trouxe a intimação em três vias. Coaxou nas três."
- **Função narrativa:** Trouxe uma intimação. Ficou.
- **Função no jogo:** Inimiga: Bruxa do Brejo. Custo 1, 1/2. Sem texto de regra.
- **Personalidade:** Digno, resignado, coaxa em juridiquês.
- **Novo conceito visual:** um sapo que já foi oficial de justiça; conserva a peruca do emprego anterior.
- **Anatomia:** sapo pequeno e gordinho, olhos muito separados, pernas dobradas.
- **Silhueta:** pudim com olhos.
- **Vestimenta:** peruca de tribunal e golinha branca, ambas grandes demais.
- **Acessórios:** maletinha molhada; caneta atrás da orelha que não tem.
- **Expressão:** indignação contida.
- **Pose:** sentado muito reto, maleta no colo.
- **Paleta:** pele #7DAA57, barriga #EBDD9A, peruca #EDEAF2.
- **Assets:** `spr_sapo.png`

#### Corvo
- **Conceito original:** Corvo. "A resposta é não. A pergunta pode ficar com ele."
- **Função narrativa:** Entrega as respostas dela, todas negativas.
- **Função no jogo:** Inimiga: Bruxa do Brejo. Custo 2, 2/1. Esquivo.
- **Personalidade:** Sarcástico, pontual, ladrão de botão.
- **Novo conceito visual:** um corvo mensageiro da bruxa; coleção de botões na asa.
- **Anatomia:** corvo de bico enorme, corpo pequeno, penas do topete bagunçadas, pernas compridas.
- **Silhueta:** bico com asas.
- **Vestimenta:** cartola amassada, monóculo de botão.
- **Acessórios:** envelope rasgado no bico; botões roubados colados na asa.
- **Expressão:** olhar de julgamento.
- **Pose:** planando de lado, uma asa aberta.
- **Paleta:** penas #3D3A78 com reflexo #5C8FC9, bico #E39A35, botões #EE7A9B.
- **Assets:** `spr_corvo.png`

#### Golem de Lama
- **Conceito original:** Golem de Lama. "Recebeu ordem de não deixar passar. Esqueceu o quê."
- **Função narrativa:** Porteiro do brejo. Esquece a ordem quando seca.
- **Função no jogo:** Inimiga: Bruxa do Brejo. Custo 4, 4/5. Sem texto de regra.
- **Personalidade:** Dócil, denso, escorre.
- **Novo conceito visual:** um golem de lama; um ecossistema inteiro nas costas.
- **Anatomia:** golem de lama com ombros montanhosos, cabeça afundada, um braço maior que o outro, juncos crescendo nas costas.
- **Silhueta:** morro com braços.
- **Vestimenta:** placa de proibido entrar afundada no peito, em branco.
- **Acessórios:** garça pousada no ombro; bota de cobrador presa na barriga; vaga-lumes.
- **Expressão:** dois buracos escuros com luz verde, boca torta.
- **Pose:** arrastando o braço grande.
- **Paleta:** lama #7A5A4A, úmido #A47C5C, junco #6FA04B, luz #B7F06B.
- **Assets:** `spr_golemlama.png`

#### Cabra
- **Conceito original:** Cabra. "Comeu o recibo, a segunda via e parte do guichê."
- **Função narrativa:** Vive no meio da negociação do pedágio e come os recibos.
- **Função no jogo:** Inimiga: Troll da Ponte. Custo 1, 1/2. Sem texto de regra.
- **Personalidade:** Teimosa, entediada, indestrutível.
- **Novo conceito visual:** uma cabra da ponte; come o recibo.
- **Anatomia:** cabra quadrada de pernas curtas, barba comprida, pupilas horizontais.
- **Silhueta:** caixote com chifres.
- **Vestimenta:** sino, colarinho de fita de isolamento.
- **Acessórios:** recibo saindo do canto da boca.
- **Expressão:** mastigando sem pressa, olhar vazio.
- **Pose:** parada de lado, atravessada no caminho.
- **Paleta:** pelo #EDE3C6, chifres #8A7B9E, fita #F2C230 e #D93A6A.
- **Assets:** `spr_cabra.png`

#### Trollzinho
- **Conceito original:** Trollzinho. "Cobra pedágio no corredor de casa. A avó paga."
- **Função narrativa:** Aprende o ofício da família com uma catraca de brinquedo.
- **Função no jogo:** Inimiga: Troll da Ponte. Custo 2, 2/3. Sem texto de regra.
- **Personalidade:** Mandão, fofo e irritante.
- **Novo conceito visual:** um trollzinho cobrador; a catraca de brinquedo.
- **Anatomia:** criança troll cabeçuda, nariz de batata, tufo de musgo, barriga de pedra.
- **Silhueta:** pedregulho com perninhas.
- **Vestimenta:** fralda de couro, colete de cobrador do pai.
- **Acessórios:** catraca de madeira de brinquedo; saquinho de moedas de chocolate.
- **Expressão:** bico de birra, mão aberta.
- **Pose:** braço esticado cobrando.
- **Paleta:** pele #7F9BB0, musgo #6FA04B, colete #E39A35.
- **Assets:** `spr_trollzinho.png`

#### Troll Pai
- **Conceito original:** Troll Pai. "Três filhos, uma ponte, nenhum feriado."
- **Função narrativa:** Sustenta três gerações com uma ponte só.
- **Função no jogo:** Inimiga: Troll da Ponte. Custo 5, 5/6. Atropelar.
- **Personalidade:** Cansado, responsável, perigoso ao ser contrariado.
- **Novo conceito visual:** um troll pai de família; as costas têm o arco de uma ponte.
- **Anatomia:** troll colossal de costas em arco como uma ponte, braços de pilar, nariz enorme, bigode de musgo.
- **Silhueta:** ponte viva: arco de pedra com cabeça.
- **Vestimenta:** suspensório de corda, camisa de domingo curta.
- **Acessórios:** cancela de pedágio usada como clava; marmita; um filho dormindo no ombro.
- **Expressão:** olheiras e veia saltada.
- **Pose:** cancela no ombro, passo que racha o chão.
- **Paleta:** pele #5F7F9C, pedra #8C94AD, cancela #E8503A e #EDEAF2, musgo #5E8F48.
- **Assets:** `spr_trollpai.png`

#### Rastreador
- **Conceito original:** Rastreador. "Largou o canil real. O faro ele levou."
- **Função narrativa:** Desertou do canil real. Conhece o cheiro de cada multa.
- **Função no jogo:** Inimiga: Alfa da Matilha. Custo 3, 3/3. Sem texto de regra.
- **Personalidade:** Obstinado, melancólico.
- **Novo conceito visual:** um cão rastreador; nariz maior que a cabeça.
- **Anatomia:** cão de orelhas que varrem o chão, focinho imenso, pele sobrando em dobras.
- **Silhueta:** aspirador de orelhas longas.
- **Vestimenta:** capa de detetive curta.
- **Acessórios:** coleira oficial roída ao meio; lupa pendurada; trilha de pegadas brilhantes.
- **Expressão:** olhos caídos, nariz fervendo de atividade.
- **Pose:** focinho no chão, cauda em riste.
- **Paleta:** pelo #A8673C e #EDE3C6, capa #6C7391, trilha #7FE3E0.
- **Assets:** `spr_rastreador.png`

#### Lobo Alfa
- **Conceito original:** Lobo Alfa. "Já usou nove coleiras. Nenhuma por mais de um minuto."
- **Função narrativa:** Braço direito da matilha. Aceita o tributo sem agradecer.
- **Função no jogo:** Inimiga: Alfa da Matilha. Custo 4, 6/5. Tributo 1. Atropelar.
- **Personalidade:** Imponente, territorial.
- **Novo conceito visual:** um lobo alfa guerreiro; o colar de coleiras arrebentadas dos outros.
- **Anatomia:** lobo bípede gigantesco, juba espessa em forma de leque, tronco largo, patas de urso.
- **Silhueta:** leque espinhoso.
- **Vestimenta:** ombreira feita de placas de aviso arrancadas, em branco.
- **Acessórios:** colar de coleiras arrebentadas; corrente partida no punho.
- **Expressão:** rosnado lento, um olho fechado por cicatriz.
- **Pose:** de pé, peito aberto, punho com a corrente.
- **Paleta:** juba #4E5487, focinho #C9CEE2, ferrugem #C4553B, cicatriz #EE7A9B.
- **Assets:** `spr_loboalfa.png`



## 8. Catálogo completo das cartas

São 115 cartas. Os números e textos servem de contexto e **não** entram nas imagens.

### Caçador (23)

| Código | Nome | Tipo | Custo | Ataque/vida | Efeito | Origem |
|---|---|---|---|---|---|---|
| `substituto` | Substituto | Criatura | 0 | 1/1 | Sem texto de regra. | Ficha (Caçador) |
| `estagiario` | Goblin Estagiário | Criatura | 1 | 1/1 | Ao morrer: invoque um Substituto 1/1. | Caçador, deck inicial e recompensa Descartáveis |
| `cavaleiro` | Cavaleiro Desempregado | Criatura | 2 | 2/3 | Sem texto de regra. | Caçador, deck inicial |
| `entregadora` | Entregadora Fantasma | Criatura | 2 | 2/1 | Esquivo. | Caçador, deck inicial e recompensa Ligeiros |
| `capanga` | Capanga Apressado | Criatura | 3 | 3/2 | Investida. | Caçador, deck inicial e recompensa Ligeiros |
| `orc` | Orc Segurança | Criatura | 4 | 6/5 | Tributo 1. Atropelar. | Caçador, deck inicial e recompensa Brutamontes |
| `rescisao` | Rescisão | Magia comum | 1 | — | Destrua uma criatura sua. Cause 3 de dano a uma criatura inimiga. | Caçador, deck inicial |
| `adicional` | Adicional de Risco | Equipamento | 1 | — | +1/+1. Ao morrer: cause 2 de dano a um inimigo aleatório. | Caçador, deck inicial |
| `esqueleto_t` | Esqueleto Terceirizado | Criatura | 1 | 2/1 | Ao morrer: cause 1 de dano a um inimigo aleatório. | Caçador, recompensa Descartáveis |
| `figurante` | Figurante | Criatura | 2 | 2/2 | Ao entrar: invoque um Substituto 1/1. | Caçador, recompensa Descartáveis |
| `necromante` | Necromante do RH | Criatura | 3 | 2/4 | Quando outra criatura sua morre, recebe +1 de ataque. | Caçador, recompensa Descartáveis |
| `mutirao` | Mutirão | Magia comum | 2 | — | Invoque dois Substitutos 1/1. | Caçador, recompensa Descartáveis |
| `seguro` | Seguro de Vida | Magia de campo | 2 | — | Por 3 turnos: quando uma criatura sua morre, cause 1 de dano ao herói inimigo. | Caçador, recompensa Descartáveis |
| `ogro` | Ogro da Mudança | Criatura | 3 | 5/4 | Tributo 1. Atropelar. | Caçador, recompensa Brutamontes |
| `minotauro` | Minotauro Personal | Criatura | 5 | 8/8 | Tributo 2. Atropelar. | Caçador, recompensa Brutamontes |
| `escudeiro` | Escudeiro de Aluguel | Criatura | 2 | 1/2 | Ao morrer: a próxima criatura que você jogar recebe +2/+2. | Caçador, recompensa Brutamontes |
| `exclusividade` | Contrato de Exclusividade | Equipamento | 2 | — | Atropelar. +2/+2. | Caçador, recompensa Brutamontes |
| `pico` | Horário de Pico | Magia comum | 1 | — | Uma criatura sua recebe +3 de ataque e Atropelar neste turno. | Caçador, recompensa Brutamontes |
| `patinete` | Goblin de Patinete | Criatura | 1 | 2/1 | Investida. | Caçador, recompensa Ligeiros |
| `ninja` | Ninja de Aplicativo | Criatura | 3 | 3/2 | Esquivo. | Caçador, recompensa Ligeiros |
| `cauboi` | Caubói Perdido | Criatura | 4 | 4/3 | Investida. Atropelar. | Caçador, recompensa Ligeiros |
| `cafe` | Café Duplo | Magia comum | 2 | — | Uma criatura sua recebe +1 de ataque neste turno e um ataque extra. | Caçador, recompensa Ligeiros |
| `bandeirada` | Bandeirada | Magia de campo | 2 | — | Por 3 turnos: suas criaturas com Investida ou Esquivo têm +1 de ataque. | Caçador, recompensa Ligeiros |

### Shinobi (25)

| Código | Nome | Tipo | Custo | Ataque/vida | Efeito | Origem |
|---|---|---|---|---|---|---|
| `kunai` | Kunai | Arma | 0 | 1 ataque, 1 durabilidade | Sem texto de regra. | Ficha (Shinobi) |
| `clone_ficha` | Clone de Amostra | Criatura | 0 | 1/1 | Oferenda: sua arma recebe +1 de ataque. | Ficha (Shinobi) |
| `aprendiz` | Aprendiz do Clã | Criatura | 1 | 2/2 | Oferenda: sua arma recebe +2 de ataque. | Shinobi, deck inicial e recompensa Golpe Único |
| `ferreira` | Ferreira Aposentada | Criatura | 2 | 2/4 | Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e +1 de durabilidade. | Shinobi, deck inicial e recompensa Forja |
| `clone_malfeito` | Clone Malfeito | Criatura | 2 | 3/2 | Ao entrar: ganhe 1 Fumaça. Oferenda: sua arma recebe +2 de ataque. | Shinobi, deck inicial e recompensa Sombras |
| `sapo_burocrata` | Sapo Burocrata | Criatura | 3 | 3/5 | Em campo: sua arma tem +1 de ataque. Oferenda: +1 de ataque e Atropelar. | Shinobi, deck inicial e recompensa Forja |
| `espada_usada` | Espada de Segunda Mão | Arma | 2 | 3 ataque, 3 durabilidade | Sem texto de regra. | Shinobi, deck inicial e recompensa Forja |
| `katana` | Katana da Família | Arma | 3 | 4 ataque, 3 durabilidade | Sem texto de regra. | Shinobi, deck inicial e recompensa Forja |
| `bomba_fumaca` | Bomba de Fumaça | Magia comum | 1 | — | Ganhe 1 Fumaça. Sua arma recebe +1 de ataque. | Shinobi, deck inicial e recompensa Sombras |
| `shuriken` | Shuriken | Magia comum | 1 | — | Cause 3 de dano a uma criatura. | Shinobi, deck inicial |
| `discipulo` | Discípulo Empolgado | Criatura | 2 | 2/2 | Oferenda: sua arma recebe +3 de ataque. | Shinobi, recompensa Golpe Único |
| `raposa` | Raposa de Recados | Criatura | 3 | 3/2 | Investida. Oferenda: +2 de ataque para sua arma e compre 1 carta. | Shinobi, recompensa Golpe Único |
| `tutorial` | Tutorial de Técnica Secreta | Magia comum | 2 | — | Sua arma recebe +2 de ataque e Atropelar. | Shinobi, recompensa Golpe Único |
| `grito` | Gritar o Nome do Golpe | Magia comum | 1 | — | Sua arma recebe +3 de ataque neste turno. | Shinobi, recompensa Golpe Único |
| `clones_oferta` | Clones em Oferta | Magia comum | 2 | — | Invoque dois Clones 1/1 com Oferenda: +1 de ataque. | Shinobi, recompensa Golpe Único |
| `martelo` | Martelo de Obra | Arma | 4 | 4 ataque, 4 durabilidade | Atropelar. | Shinobi, recompensa Forja |
| `fita` | Fita Isolante | Magia comum | 1 | — | Sua arma recebe +1 de ataque e +1 de durabilidade. | Shinobi, recompensa Forja |
| `bigorna` | Bigorna Portátil | Magia de campo | 2 | — | Por 3 turnos: no início do seu turno, sua arma recebe +1 de ataque. | Shinobi, recompensa Forja |
| `afiador` | Afiador Ambulante | Criatura | 3 | 2/3 | Em campo: sua arma tem +1 de ataque. Ao entrar: +1 de durabilidade. | Shinobi, recompensa Forja |
| `cosplay` | Samurai de Cosplay | Criatura | 4 | 3/4 | Em campo: sua arma tem +2 de ataque. | Shinobi, recompensa Forja |
| `gato_sombra` | Gato das Sombras | Criatura | 2 | 1/2 | Esquivo. Ao entrar: ganhe 1 Fumaça. | Shinobi, recompensa Sombras |
| `assassina` | Assassina de Agenda Cheia | Criatura | 3 | 3/3 | Ao entrar: para cada Fumaça sua, cause 1 de dano a um inimigo aleatório. | Shinobi, recompensa Sombras |
| `sumico` | Sumiço Dramático | Magia comum | 2 | — | Gaste toda a sua Fumaça. Cause 2 de dano ao herói inimigo para cada carga. | Shinobi, recompensa Sombras |
| `maquina_fumaca` | Máquina de Fumaça | Magia de campo | 2 | — | Por 3 turnos: no início do seu turno, ganhe 1 Fumaça. | Shinobi, recompensa Sombras |
| `adaga` | Adaga Discreta | Arma | 3 | 3 ataque, 2 durabilidade | Esquivo. | Shinobi, recompensa Sombras |

### Hacker (25)

| Código | Nome | Tipo | Custo | Ataque/vida | Efeito | Origem |
|---|---|---|---|---|---|---|
| `popup_ficha` | Pop-up | Criatura | 0 | 1/1 | Sem texto de regra. | Ficha (Hacker) |
| `folha_ficha` | Folha Amassada | Criatura | 0 | 1/1 | Sem texto de regra. | Ficha (Hacker) |
| `ping` | Ping | Magia comum | 1 | — | Cause 3 de dano a um inimigo. | Hacker, deck inicial |
| `script` | Script Pronto | Magia comum | 0 | — | Cause 1 de dano a uma criatura. | Hacker, deck inicial |
| `ram` | Baixar Mais RAM | Magia comum | 2 | — | Compre 1 carta. Coloque um Ping na sua mão. | Hacker, deck inicial |
| `sobrecarga` | Sobrecarga | Magia comum | 3 | — | Cause 5 de dano a um inimigo. | Hacker, deck inicial |
| `firewall` | Firewall | Magia de campo | 1 | — | Por 3 turnos: a primeira criatura que atacar você em cada turno causa 2 de dano a menos. | Hacker, deck inicial |
| `aspirador` | Robô Aspirador | Criatura | 1 | 2/3 | Sem texto de regra. | Hacker, deck inicial |
| `drone` | Drone de Café | Criatura | 2 | 3/4 | Ao jogar uma magia, recebe +1 de ataque neste turno. | Hacker, deck inicial |
| `suporte` | Suporte Técnico | Criatura | 3 | 3/4 | Ao entrar: sua próxima magia neste turno custa 2 a menos. | Hacker, deck inicial |
| `corrente` | Corrente da Vovó | Magia comum | 1 | — | Cause 2 de dano a uma criatura. Compre 1 carta. | Hacker, recompensa Spam |
| `popup` | Anúncio Pop-up | Magia comum | 0 | — | Invoque um Pop-up 1/1. | Hacker, recompensa Spam |
| `responder` | Responder a Todos | Magia comum | 2 | — | Cause 2 de dano a todas as criaturas inimigas. | Hacker, recompensa Spam |
| `newsletter` | Newsletter Eterna | Magia de campo | 1 | — | Por 3 turnos: ao jogar uma magia, cause 1 de dano a um inimigo aleatório. | Hacker, recompensa Spam |
| `marketing` | Goblin do Marketing | Criatura | 2 | 2/3 | Ao entrar: coloque um Script Pronto na sua mão. | Hacker, recompensa Spam |
| `chatbot` | Chatbot Sarcástico | Criatura | 2 | 1/3 | Ao jogar uma magia, recebe +1/+1. | Hacker, recompensa Bots |
| `entregador` | Drone Desgovernado | Criatura | 3 | 3/4 | Ao jogar uma magia, cause 1 de dano a um inimigo aleatório. | Hacker, recompensa Bots |
| `impressora` | Impressora Possuída | Criatura | 3 | 3/4 | Ao jogar sua primeira magia no turno, invoque uma Folha Amassada 1/1. | Hacker, recompensa Bots |
| `servidor` | Servidor do Porão | Criatura | 4 | 4/6 | Sua primeira magia em cada turno custa 1 a menos. | Hacker, recompensa Bots |
| `atualizacao` | Atualização Forçada | Equipamento | 1 | — | +2/+2. | Hacker, recompensa Bots |
| `pendrive` | Pendrive Achado no Chão | Equipamento | 1 | — | Maldição: no início do seu turno, a criatura sofre 2 de dano. | Hacker, recompensa Malware |
| `sequestro` | Sequestro de Dados | Equipamento | 2 | — | Maldição: o ataque da criatura passa a ser 0. | Hacker, recompensa Malware |
| `telaazul` | Tela Azul | Magia comum | 4 | — | Destrua uma criatura inimiga. | Hacker, recompensa Malware |
| `mineracao` | Mineração Escondida | Magia de campo | 2 | — | Por 3 turnos: no início do seu turno, cause 1 de dano a todos os inimigos. | Hacker, recompensa Malware |
| `golpista` | Príncipe Golpista | Criatura | 3 | 3/4 | Ao entrar: cause 2 de dano ao herói inimigo e recupere 2 de vida. | Hacker, recompensa Malware |

### Neutras e geral (4)

| Código | Nome | Tipo | Custo | Ataque/vida | Efeito | Origem |
|---|---|---|---|---|---|---|
| `quebragalho` | Quebra-Galho | Criatura | 0 | 1/1 | Veio porque o deck acabou. | Ficha (Geral) |
| `aposentado` | Aventureiro Aposentado | Criatura | 3 | 3/4 | Sem texto de regra. | Neutra, recompensa |
| `mochileira` | Mochileira | Criatura | 2 | 1/3 | Ao entrar: compre 1 carta. | Neutra, recompensa |
| `pocao` | Poção Genérica | Magia comum | 1 | — | Recupere 5 de vida. | Neutra, recompensa |

### Inimigas (38)

| Código | Nome | Tipo | Custo | Ataque/vida | Efeito | Origem |
|---|---|---|---|---|---|---|
| `rato_ficha` | Rato | Criatura | 0 | 1/1 | Sem texto de regra. | Ficha (Rei dos Ratos) |
| `gosma_ficha` | Gotinha | Criatura | 0 | 1/1 | Sem texto de regra. | Ficha (Slime de Esgoto) |
| `rato` | Rato de Porão | Criatura | 1 | 1/1 | Sem texto de regra. | Inimiga: Rei dos Ratos |
| `ratazana` | Ratazana | Criatura | 2 | 2/2 | Sem texto de regra. | Inimiga: Rei dos Ratos |
| `guardarato` | Guarda Rato | Criatura | 3 | 3/3 | Sem texto de regra. | Inimiga: Rei dos Ratos |
| `ninhada` | Ninhada | Magia comum | 2 | — | Invoque dois ratos 1/1. | Inimiga: Rei dos Ratos |
| `filhote` | Filhote | Criatura | 1 | 2/1 | Sem texto de regra. | Inimiga: Lobo Solitário, Alfa da Matilha |
| `lobocinza` | Lobo Cinzento | Criatura | 2 | 3/2 | Sem texto de regra. | Inimiga: Lobo Solitário, Alfa da Matilha |
| `loboveloz` | Lobo Veloz | Criatura | 3 | 3/2 | Investida. | Inimiga: Lobo Solitário |
| `uivo` | Uivo | Magia comum | 1 | — | Criaturas aliadas recebem +1 de ataque neste turno. | Inimiga: Lobo Solitário, Alfa da Matilha |
| `gosminha` | Gosminha | Criatura | 1 | 1/1 | Sem texto de regra. | Inimiga: Slime de Esgoto |
| `slimemedio` | Slime Médio | Criatura | 2 | 1/2 | Ao morrer: invoque uma Gotinha 1/1. | Inimiga: Slime de Esgoto |
| `slimegordo` | Slime Gordo | Criatura | 4 | 3/4 | Sem texto de regra. | Inimiga: Slime de Esgoto |
| `batedor` | Goblin Batedor | Criatura | 1 | 2/1 | Sem texto de regra. | Inimiga: Bando de Goblins |
| `ladrao` | Goblin Ladrão | Criatura | 2 | 2/1 | Esquivo. | Inimiga: Bando de Goblins |
| `dinamite` | Goblin da Dinamite | Criatura | 2 | 1/2 | Ao morrer: cause 2 de dano a um inimigo aleatório. | Inimiga: Bando de Goblins |
| `chefegoblin` | Chefe Goblin | Criatura | 4 | 3/4 | Ao entrar: seus outros goblins recebem +1/+1. | Inimiga: Bando de Goblins |
| `faca` | Faca Enferrujada | Equipamento | 1 | — | +2 de ataque. | Inimiga: Bando de Goblins |
| `esqueleto` | Esqueleto | Criatura | 1 | 2/1 | Sem texto de regra. | Inimiga: Esqueletos do Cemitério |
| `arqueiro` | Arqueiro Esqueleto | Criatura | 2 | 2/2 | Ao entrar: cause 1 de dano a uma criatura. | Inimiga: Esqueletos do Cemitério |
| `ossudo` | Cavaleiro Ossudo | Criatura | 3 | 5/4 | Tributo 1. | Inimiga: Esqueletos do Cemitério |
| `reerguer` | Reerguer | Magia comum | 2 | — | Invoque a última criatura sua que morreu, exceto fichas. | Inimiga: Esqueletos do Cemitério |
| `esporo` | Esporo | Criatura | 1 | 1/2 | Sem texto de regra. | Inimiga: Cogumelo Tóxico |
| `cogumelao` | Cogumelão | Criatura | 3 | 2/5 | Sem texto de regra. | Inimiga: Cogumelo Tóxico |
| `mofo` | Mofo | Equipamento | 1 | — | Maldição: a criatura recebe -2 de ataque. | Inimiga: Cogumelo Tóxico |
| `nuvem` | Nuvem de Esporos | Magia de campo | 3 | — | Por 2 turnos: no início do turno do dono, cause 1 de dano às criaturas do oponente. | Inimiga: Cogumelo Tóxico |
| `sapo` | Sapo | Criatura | 1 | 1/2 | Sem texto de regra. | Inimiga: Bruxa do Brejo |
| `corvo` | Corvo | Criatura | 2 | 2/1 | Esquivo. | Inimiga: Bruxa do Brejo |
| `golemlama` | Golem de Lama | Criatura | 4 | 4/5 | Sem texto de regra. | Inimiga: Bruxa do Brejo |
| `raio` | Raio Verde | Magia comum | 2 | — | Cause 3 de dano a uma criatura. | Inimiga: Bruxa do Brejo |
| `virousapo` | Virou Sapo | Equipamento | 3 | — | Maldição: o ataque da criatura passa a ser 1. | Inimiga: Bruxa do Brejo |
| `cabra` | Cabra | Criatura | 1 | 1/2 | Sem texto de regra. | Inimiga: Troll da Ponte |
| `trollzinho` | Trollzinho | Criatura | 2 | 2/3 | Sem texto de regra. | Inimiga: Troll da Ponte |
| `trollpai` | Troll Pai | Criatura | 5 | 5/6 | Atropelar. | Inimiga: Troll da Ponte |
| `pedregulho` | Pedregulho | Magia comum | 3 | — | Cause 4 de dano a uma criatura. | Inimiga: Troll da Ponte |
| `pedagio` | Pedágio | Magia de campo | 2 | — | Por 2 turnos: a primeira carta do oponente em cada turno custa 1 a mais. | Inimiga: Troll da Ponte |
| `rastreador` | Rastreador | Criatura | 3 | 3/3 | Sem texto de regra. | Inimiga: Alfa da Matilha |
| `loboalfa` | Lobo Alfa | Criatura | 4 | 6/5 | Tributo 1. Atropelar. | Inimiga: Alfa da Matilha |


### Passivas

| Passiva | Origem | Efeito | Objeto | Arquivo |
|---|---|---|---|---|
| Reposição | Caçador, inata | Na primeira vez em cada turno que uma criatura sua morre, sua próxima criatura custa 1 a menos. | uma porta giratória de madeira em miniatura com um chapéu entrando e outro saindo | `pas_reposicao.png` |
| Equipe Completa | Caçador | Comece cada luta com um Substituto 1/1 em campo. | uma foto de equipe emoldurada com quatro figuras sem rosto e um lugar vazio recortado | `pas_equipe.png` |
| Taxa de Rescisão | Caçador | Na primeira vez em cada turno que uma criatura sua morre, cause 1 de dano ao herói inimigo. | um cofrinho em forma de caveira com moedas saltando da boca | `pas_taxa.png` |
| Treinamento Pesado | Caçador | Criaturas com Tributo entram com +1/+1. | um haltere de pedra com chifres de touro | `pas_treinamento.png` |
| Frete Expresso | Caçador | Suas criaturas com Investida ou Esquivo têm +1 de ataque. | um pacote embrulhado com asinhas e rastro de velocidade | `pas_frete.png` |
| Sempre Tem uma Kunai | Shinobi, inata | Se um efeito melhorar sua arma e você não tiver uma, equipe uma Kunai 1/1, que já recebe a melhoria. | uma manga de quimono vazia de onde saem três kunais em leque | `pas_kunai_inata.png` |
| Bainha Reforçada | Shinobi | As armas do seu deck entram com +1 de durabilidade. | uma bainha de espada laqueada com cintas e fivelas em excesso | `pas_bainha.png` |
| Kunai Premium | Shinobi | Sua Kunai entra com +1 de ataque e +1 de durabilidade. | uma kunai dourada sobre almofada de veludo | `pas_kunai_premium.png` |
| Entrada Triunfal | Shinobi | Comece cada luta com 2 de Fumaça. | duas cortinas de teatro se abrindo com fumaça lilás no meio | `pas_cortina.png` |
| Juramento do Clã | Shinobi | Na primeira vez em cada turno que uma criatura sua morre, sua arma recebe +1 de ataque. | um pergaminho em branco selado por uma impressão digital de tinta, atravessado por uma pequena lâmina | `pas_juramento.png` |
| Overclock | Hacker, inata | Ao jogar sua segunda magia no mesmo turno, cause 1 de dano a um inimigo aleatório. | um relógio de bolso em chamas com os ponteiros girando rápido demais | `pas_overclock.png` |
| Cooler de Gelo | Hacker | Overclock causa 2 de dano em vez de 1. | um bloco de gelo com um ventilador de latão congelado dentro | `pas_turbinado.png` |
| Modo Madrugada | Hacker | Sua terceira magia em cada turno custa 2 a menos. | uma lua com olheiras segurando uma vela | `pas_madrugada.png` |
| Backup na Nuvem | Hacker | Comece cada luta com um Script Pronto a mais na mão. | uma nuvem de porcelana com gavetinha e um pergaminho guardado | `pas_backup.png` |
| Antivírus Vencido | Hacker | A primeira criatura que atacar você em cada turno causa 1 de dano a menos. | um escudo de madeira com curativo, teia de aranha e pose heroica | `pas_residencial.png` |
| Colete Reforçado | Geral | Comece cada luta com 5 de vida a mais. | um colete acolchoado com placas de ferro costuradas e um coração remendado | `pas_colete.png` |
| Mochila Grande | Geral | Comece cada luta com 1 carta a mais. | uma mochila estufada além do limite, com a costura abrindo e uma carta em branco escapando | `pas_mochila.png` |
| Café da Guilda | Geral | No primeiro turno de cada luta, tenha 1 de mana a mais. | uma caneca de barro lascada com vapor em forma de coruja acordada | `pas_cafeguilda.png` |
| Praga | Chefe: Bruxa do Brejo | No fim do turno, se jogou uma magia, causa 1 de dano a você. | uma colher de caldeirão pingando poção verde com bolha em forma de caveira | `pas_bruxa.png` |
| Regeneração | Chefe: Troll da Ponte | No início do turno, recupera 2 de vida se tiver uma criatura em campo. | um tijolo rachado com musgo costurando a fenda como ponto cirúrgico | `pas_troll.png` |
| Instinto | Chefe: Alfa da Matilha | A primeira criatura que joga em cada turno recebe Investida. | uma pegada de lobo em brasa ciano sobre um papel rosa rasgado | `pas_alfa.png` |


### Conteúdo planejado, ainda sem prompt

- 24 cartas especiais (8 por classe), sem nome nem efeito definidos.
- Cartas das rodadas seguintes. O documento de regras estima cerca de 90 cartas de classe e 10 neutras; hoje existem 77 cartas do lado do jogador, contando 3 neutras e 6 fichas.
- Rodadas 4 e 6 a 9, com pelo menos 3 inimigos cada.
- Baralho e passiva do miniboss (Heroína da Lenda) e do boss (Dragão Credor). História, retratos e cenários já têm prompt.
- Loja após o miniboss. É a única tela planejada com função definida, por isso já tem prompt (`tela_loja.png`).
- Desbloqueios entre runs.

## 9. Manifesto de assets

O primeiro protótipo precisa dos lotes 0, 1 e 2: **97 imagens**. Os outros 218 itens completam o catálogo.

### Lote 0: imagens-chave para aprovação (4 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 001 | SPR-ESTAGIARIO | `spr_estagiario.png` | Goblin Estagiário: sprite | Criatura no campo de batalha | 1024×1024 | Sim | Nenhuma |
| 002 | HER-CACADOR-01 | `her_cacador_neutro.png` | Caçador: neutro | Seleção de protagonista (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `spr_estagiario.png` |
| 003 | CHE-RATOS-01 | `che_ratos_neutro.png` | Rei dos Ratos: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `spr_estagiario.png` |
| 004 | CEN-RATOS-01 | `cen_ratos_base.png` | Porão da taverna: cenário | Cenário da luta contra Rei dos Ratos (missão: Dedetizar o porão da taverna) e fundo das cartas inimigas | 1536×1024 | Não | `spr_estagiario.png` |

### Lote 1: combate do primeiro protótipo (65 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 005 | HER-CACADOR-02 | `her_cacador_dano.png` | Caçador: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `her_cacador_neutro.png` |
| 006 | HER-CACADOR-03 | `her_cacador_poder.png` | Caçador: usando o poder heroico | Retrato e destaque ao ativar o poder heroico | 1024×1536 | Sim | `her_cacador_neutro.png` |
| 007 | HER-CACADOR-04 | `her_cacador_derrota.png` | Caçador: derrotado | Tela de derrota e retrato no fim da luta | 1024×1536 | Sim | `her_cacador_neutro.png` |
| 008 | CHE-RATOS-02 | `che_ratos_dano.png` | Rei dos Ratos: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 009 | CHE-RATOS-03 | `che_ratos_derrota.png` | Rei dos Ratos: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 010 | SPR-SUBSTITUTO | `spr_substituto.png` | Substituto: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 011 | SPR-RATO_FICHA | `spr_rato_ficha.png` | Rato: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 012 | ILU-ESTAGIARIO | `ilu_estagiario.png` | Goblin Estagiário: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 013 | SPR-CAVALEIRO | `spr_cavaleiro.png` | Cavaleiro Desempregado: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 014 | SPR-ENTREGADORA | `spr_entregadora.png` | Entregadora Fantasma: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 015 | SPR-CAPANGA | `spr_capanga.png` | Capanga Apressado: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 016 | SPR-ORC | `spr_orc.png` | Orc Segurança: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 017 | SPR-RATO | `spr_rato.png` | Rato de Porão: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 018 | SPR-RATAZANA | `spr_ratazana.png` | Ratazana: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 019 | SPR-GUARDARATO | `spr_guardarato.png` | Guarda Rato: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 020 | ILU-RESCISAO | `ilu_rescisao.png` | Rescisão: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 021 | ILU-ADICIONAL | `ilu_adicional.png` | Adicional de Risco: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 022 | POD-HORA_EXTRA | `pod_hora_extra.png` | Poder Hora Extra | Botão do poder heroico (Caçador) | 1024×1024 | Sim | `her_cacador_neutro.png` |
| 023 | CEN-RATOS-02 | `cen_ratos_frente.png` | Porão da taverna: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_ratos_base.png` |
| 024 | AMB-BARRIL | `amb_barril.png` | Objeto do porão: barril | Objeto decorativo do porão que reage ao clique | 1024×1024 | Sim | `cen_ratos_base.png` |
| 025 | AMB-VELA | `amb_vela.png` | Objeto do porão: vela | Objeto decorativo do porão que reage ao clique | 1024×1024 | Sim | `cen_ratos_base.png` |
| 026 | AMB-QUEIJO | `amb_queijo.png` | Objeto do porão: queijo | Objeto decorativo do porão que reage ao clique | 1024×1024 | Sim | `cen_ratos_base.png` |
| 027 | MOL-CRIATURA | `mol_criatura.png` | Moldura de criatura | Corpo físico das cartas do tipo criatura, com texto renderizado pela interface | 1024×1536 | Janela e exterior | `spr_estagiario.png` |
| 028 | VFX-CORTE | `vfx_corte.png` | Golpe de lâmina | Efeito animado por escala, rotação e opacidade: golpe de lâmina | 1024×1024 | Sim | `spr_estagiario.png` |
| 029 | VFX-IMPACTO | `vfx_impacto.png` | Impacto de combate | Efeito animado por escala, rotação e opacidade: impacto de combate | 1024×1024 | Sim | `spr_estagiario.png` |
| 030 | VFX-POEIRA | `vfx_poeira.png` | Pouso de invocação | Efeito animado por escala, rotação e opacidade: pouso de invocação | 1024×1024 | Sim | `spr_estagiario.png` |
| 031 | VFX-FUMACA | `vfx_fumaca.png` | Fumaça e sumiço | Efeito animado por escala, rotação e opacidade: fumaça e sumiço | 1024×1024 | Sim | `spr_estagiario.png` |
| 032 | VFX-MAGIA | `vfx_magia.png` | Conjuração | Efeito animado por escala, rotação e opacidade: conjuração | 1024×1024 | Sim | `spr_estagiario.png` |
| 033 | VFX-CURA | `vfx_cura.png` | Cura | Efeito animado por escala, rotação e opacidade: cura | 1024×1024 | Sim | `spr_estagiario.png` |
| 034 | VFX-DESTRUICAO | `vfx_destruicao.png` | Destruição de criatura | Efeito animado por escala, rotação e opacidade: destruição de criatura | 1024×1024 | Sim | `spr_estagiario.png` |
| 035 | VFX-MELHORIA | `vfx_melhoria.png` | Aumento de atributo | Efeito animado por escala, rotação e opacidade: aumento de atributo | 1024×1024 | Sim | `spr_estagiario.png` |
| 036 | ILU-CAVALEIRO | `ilu_cavaleiro.png` | Cavaleiro Desempregado: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_cavaleiro.png` |
| 037 | ILU-ENTREGADORA | `ilu_entregadora.png` | Entregadora Fantasma: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_entregadora.png` |
| 038 | ILU-CAPANGA | `ilu_capanga.png` | Capanga Apressado: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_capanga.png` |
| 039 | ILU-ORC | `ilu_orc.png` | Orc Segurança: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_orc.png` |
| 040 | ILU-NINHADA | `ilu_ninhada.png` | Ninhada: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_rato_ficha.png` |
| 041 | MOL-MAGIA | `mol_magia.png` | Moldura de magia comum | Corpo físico das cartas do tipo magia comum, com texto renderizado pela interface | 1024×1536 | Janela e exterior | `mol_criatura.png` |
| 042 | MOL-EQUIPAMENTO | `mol_equipamento.png` | Moldura de equipamento | Corpo físico das cartas do tipo equipamento, com texto renderizado pela interface | 1024×1536 | Janela e exterior | `mol_criatura.png` |
| 043 | VER-GUILDA | `ver_guilda.png` | Verso das cartas do jogador | Verso das cartas do jogador e do baralho | 1024×1536 | Sim | `mol_criatura.png` |
| 044 | VER-RIVAL | `ver_rival.png` | Verso das cartas do adversário | Verso das cartas do adversário e do baralho | 1024×1536 | Sim | `mol_criatura.png` |
| 045 | UI-BRASAO | `ui_brasao.png` | Emblema da guilda, ao lado do título em texto | Emblema da guilda, ao lado do título em texto | 1024×1024 | Sim | `mol_criatura.png` |
| 046 | UI-MANA-CHEIA | `ui_mana_cheia.png` | Ponto de mana disponível | Ponto de mana disponível | 1024×1024 | Sim | `mol_criatura.png` |
| 047 | UI-VIDA | `ui_vida.png` | Suporte da vida dos heróis | Suporte da vida dos heróis | 1024×1024 | Sim | `mol_criatura.png` |
| 048 | UI-PROTECAO | `ui_protecao.png` | Suporte da Fumaça | Suporte da Fumaça | 1024×1024 | Sim | `mol_criatura.png` |
| 049 | UI-RETRATO-GUILDA | `ui_retrato_guilda.png` | Suporte do retrato do jogador | Suporte do retrato do jogador | 1024×1024 | Sim | `mol_criatura.png` |
| 050 | UI-RETRATO-RIVAL | `ui_retrato_rival.png` | Suporte do retrato do adversário | Suporte do retrato do adversário | 1024×1024 | Sim | `mol_criatura.png` |
| 051 | UI-TURNO | `ui_turno.png` | Controle de turno | Controle de turno | 1024×1024 | Sim | `mol_criatura.png` |
| 052 | UI-DECK | `ui_deck.png` | Suporte do deck | Suporte do deck | 1024×1024 | Sim | `mol_criatura.png` |
| 053 | UI-DESCARTE | `ui_descarte.png` | Suporte do descarte | Suporte do descarte | 1024×1024 | Sim | `mol_criatura.png` |
| 054 | UI-HISTORICO | `ui_historico.png` | Botão do histórico de ações | Botão do histórico de ações | 1024×1024 | Sim | `mol_criatura.png` |
| 055 | UI-MENU | `ui_menu.png` | Botão do menu | Botão do menu | 1024×1024 | Sim | `mol_criatura.png` |
| 056 | UI-BOTAO | `ui_botao.png` | Base esticável dos botões | Base esticável dos botões | 1024×1024 | Sim | `mol_criatura.png` |
| 057 | UI-EQUIPAMENTO | `ui_equipamento.png` | Suporte do selo de equipamento ou campo | Suporte do selo de equipamento ou campo | 1024×1024 | Sim | `mol_criatura.png` |
| 058 | UI-MANA-VAZIA | `ui_mana_vazia.png` | Ponto de mana gasto | Ponto de mana gasto | 1024×1024 | Sim | `ui_mana_cheia.png` |
| 059 | ICO-ATROPELAR | `ico_atropelar.png` | Atropelar | Ícone: atropelar | 1024×1024 | Sim | `ui_brasao.png` |
| 060 | ICO-ESQUIVO | `ico_esquivo.png` | Esquivo | Ícone: esquivo | 1024×1024 | Sim | `ui_brasao.png` |
| 061 | ICO-INVESTIDA | `ico_investida.png` | Investida | Ícone: investida | 1024×1024 | Sim | `ui_brasao.png` |
| 062 | ICO-TRIBUTO | `ico_tributo.png` | Tributo | Ícone: tributo | 1024×1024 | Sim | `ui_brasao.png` |
| 063 | ICO-AO_ENTRAR | `ico_ao_entrar.png` | Ao entrar | Ícone: ao entrar | 1024×1024 | Sim | `ui_brasao.png` |
| 064 | ICO-AO_MORRER | `ico_ao_morrer.png` | Ao morrer | Ícone: ao morrer | 1024×1024 | Sim | `ui_brasao.png` |
| 065 | ICO-TIPO_CRIATURA | `ico_tipo_criatura.png` | Tipo: criatura | Ícone: tipo: criatura | 1024×1024 | Sim | `ui_brasao.png` |
| 066 | ICO-TIPO_MAGIA | `ico_tipo_magia.png` | Tipo: magia | Ícone: tipo: magia | 1024×1024 | Sim | `ui_brasao.png` |
| 067 | ICO-TIPO_EQUIPAMENTO | `ico_tipo_equipamento.png` | Tipo: equipamento | Ícone: tipo: equipamento | 1024×1024 | Sim | `ui_brasao.png` |
| 068 | ICO-ESPERA | `ico_espera.png` | Estado: aguardando para atacar | Ícone: estado: aguardando para atacar | 1024×1024 | Sim | `ui_brasao.png` |
| 069 | ICO-RECARGA | `ico_recarga.png` | Estado: poder em recarga | Ícone: estado: poder em recarga | 1024×1024 | Sim | `ui_brasao.png` |

### Lote 2: telas e recompensas do primeiro protótipo (28 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 070 | HER-SHINOBI-01 | `her_shinobi_neutro.png` | Shinobi: neutro | Seleção de protagonista (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `her_cacador_neutro.png` |
| 071 | HER-HACKER-01 | `her_hacker_neutro.png` | Hacker: neutro | Seleção de protagonista (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `her_cacador_neutro.png` |
| 072 | SPR-FIGURANTE | `spr_figurante.png` | Figurante: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 073 | SPR-MINOTAURO | `spr_minotauro.png` | Minotauro Personal: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 074 | SPR-PATINETE | `spr_patinete.png` | Goblin de Patinete: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 075 | ILU-MUTIRAO | `ilu_mutirao.png` | Mutirão: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_substituto.png` |
| 076 | ILU-PICO | `ilu_pico.png` | Horário de Pico: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 077 | PAS-REPOSICAO | `pas_reposicao.png` | Passiva Reposição | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 078 | PAS-KUNAI_INATA | `pas_kunai_inata.png` | Passiva Sempre Tem uma Kunai | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 079 | PAS-OVERCLOCK | `pas_overclock.png` | Passiva Overclock | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 080 | TEL-MENU-BASE | `tela_menu_base.png` | Fundo do menu principal | Fundo do menu principal | 1536×1024 | Não | `cen_ratos_base.png` |
| 081 | UI-PACOTE | `ui_pacote.png` | Pacote de recompensa fechado | Pacote de recompensa fechado | 1024×1024 | Sim | `mol_criatura.png` |
| 082 | UI-PROGRESSO | `ui_progresso.png` | Marcador de progresso da run | Marcador de progresso da run | 1024×1024 | Sim | `mol_criatura.png` |
| 083 | ICO-ARQ_DESCARTAVEIS | `ico_arq_descartaveis.png` | Arquétipo Descartáveis | Ícone: arquétipo descartáveis | 1024×1024 | Sim | `ui_brasao.png` |
| 084 | ICO-ARQ_BRUTAMONTES | `ico_arq_brutamontes.png` | Arquétipo Brutamontes | Ícone: arquétipo brutamontes | 1024×1024 | Sim | `ui_brasao.png` |
| 085 | ICO-ARQ_LIGEIROS | `ico_arq_ligeiros.png` | Arquétipo Ligeiros | Ícone: arquétipo ligeiros | 1024×1024 | Sim | `ui_brasao.png` |
| 086 | ICO-ARQ_NEUTRA | `ico_arq_neutra.png` | Cartas neutras | Ícone: cartas neutras | 1024×1024 | Sim | `ui_brasao.png` |
| 087 | ILU-FIGURANTE | `ilu_figurante.png` | Figurante: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_figurante.png` |
| 088 | ILU-MINOTAURO | `ilu_minotauro.png` | Minotauro Personal: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_minotauro.png` |
| 089 | ILU-PATINETE | `ilu_patinete.png` | Goblin de Patinete: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_patinete.png` |
| 090 | POD-PASSO_SOMBRAS | `pod_passo_sombras.png` | Poder Passo das Sombras | Botão do poder heroico (Shinobi) | 1024×1024 | Sim | `her_shinobi_neutro.png` |
| 091 | POD-CTRL_V | `pod_ctrl_v.png` | Poder Ctrl+V | Botão do poder heroico (Hacker) | 1024×1024 | Sim | `her_hacker_neutro.png` |
| 092 | TEL-MENU-FRENTE | `tela_menu_frente.png` | Camada de primeiro plano do menu (parallax) | Camada de primeiro plano do menu (parallax) | 1536×1024 | Sim | `tela_menu_base.png` |
| 093 | TEL-SELECAO | `tela_selecao.png` | Fundo da seleção de protagonista | Fundo da seleção de protagonista | 1536×1024 | Não | `tela_menu_base.png` |
| 094 | TEL-MISSAO | `tela_missao.png` | Fundo da tela de missão | Fundo da tela de missão | 1536×1024 | Não | `tela_menu_base.png` |
| 095 | TEL-RECOMPENSA | `tela_recompensa.png` | Fundo das recompensas: pacotes, passivas e carta especial | Fundo das recompensas: pacotes, passivas e carta especial | 1536×1024 | Não | `tela_menu_base.png` |
| 096 | TEL-VITORIA | `tela_vitoria.png` | Fundo da vitória | Fundo da vitória | 1536×1024 | Não | `tela_menu_base.png` |
| 097 | TEL-DERROTA | `tela_derrota.png` | Fundo da derrota | Fundo da derrota | 1536×1024 | Não | `tela_menu_base.png` |

### Lote 3: restante do Caçador e cartas neutras (31 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 098 | SPR-QUEBRAGALHO | `spr_quebragalho.png` | Quebra-Galho: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 099 | SPR-APOSENTADO | `spr_aposentado.png` | Aventureiro Aposentado: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 100 | SPR-MOCHILEIRA | `spr_mochileira.png` | Mochileira: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 101 | SPR-ESQUELETO_T | `spr_esqueleto_t.png` | Esqueleto Terceirizado: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 102 | SPR-NECROMANTE | `spr_necromante.png` | Necromante do RH: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 103 | SPR-OGRO | `spr_ogro.png` | Ogro da Mudança: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 104 | SPR-ESCUDEIRO | `spr_escudeiro.png` | Escudeiro de Aluguel: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 105 | SPR-NINJA | `spr_ninja.png` | Ninja de Aplicativo: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 106 | SPR-CAUBOI | `spr_cauboi.png` | Caubói Perdido: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 107 | ILU-POCAO | `ilu_pocao.png` | Poção Genérica: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 108 | ILU-SEGURO | `ilu_seguro.png` | Seguro de Vida: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 109 | ILU-EXCLUSIVIDADE | `ilu_exclusividade.png` | Contrato de Exclusividade: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 110 | ILU-CAFE | `ilu_cafe.png` | Café Duplo: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 111 | ILU-BANDEIRADA | `ilu_bandeirada.png` | Bandeirada: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 112 | PAS-EQUIPE | `pas_equipe.png` | Passiva Equipe Completa | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 113 | PAS-TAXA | `pas_taxa.png` | Passiva Taxa de Rescisão | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 114 | PAS-TREINAMENTO | `pas_treinamento.png` | Passiva Treinamento Pesado | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 115 | PAS-FRETE | `pas_frete.png` | Passiva Frete Expresso | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 116 | PAS-COLETE | `pas_colete.png` | Passiva Colete Reforçado | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 117 | PAS-MOCHILA | `pas_mochila.png` | Passiva Mochila Grande | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 118 | PAS-CAFEGUILDA | `pas_cafeguilda.png` | Passiva Café da Guilda | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 119 | MOL-CAMPO | `mol_campo.png` | Moldura de magia de campo | Corpo físico das cartas do tipo magia de campo, com texto renderizado pela interface | 1024×1536 | Janela e exterior | `mol_criatura.png` |
| 120 | ICO-MALDICAO | `ico_maldicao.png` | Estado: maldição | Ícone: estado: maldição | 1024×1024 | Sim | `ui_brasao.png` |
| 121 | ILU-APOSENTADO | `ilu_aposentado.png` | Aventureiro Aposentado: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_aposentado.png` |
| 122 | ILU-MOCHILEIRA | `ilu_mochileira.png` | Mochileira: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_mochileira.png` |
| 123 | ILU-ESQUELETO_T | `ilu_esqueleto_t.png` | Esqueleto Terceirizado: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_esqueleto_t.png` |
| 124 | ILU-NECROMANTE | `ilu_necromante.png` | Necromante do RH: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_necromante.png` |
| 125 | ILU-OGRO | `ilu_ogro.png` | Ogro da Mudança: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_ogro.png` |
| 126 | ILU-ESCUDEIRO | `ilu_escudeiro.png` | Escudeiro de Aluguel: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_escudeiro.png` |
| 127 | ILU-NINJA | `ilu_ninja.png` | Ninja de Aplicativo: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_ninja.png` |
| 128 | ILU-CAUBOI | `ilu_cauboi.png` | Caubói Perdido: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_cauboi.png` |

### Lote 4: Shinobi (56 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 129 | HER-SHINOBI-02 | `her_shinobi_dano.png` | Shinobi: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `her_shinobi_neutro.png` |
| 130 | HER-SHINOBI-03 | `her_shinobi_poder.png` | Shinobi: usando o poder heroico | Retrato e destaque ao ativar o poder heroico | 1024×1536 | Sim | `her_shinobi_neutro.png` |
| 131 | HER-SHINOBI-04 | `her_shinobi_derrota.png` | Shinobi: derrotado | Tela de derrota e retrato no fim da luta | 1024×1536 | Sim | `her_shinobi_neutro.png` |
| 132 | SPR-CLONE_FICHA | `spr_clone_ficha.png` | Clone de Amostra: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 133 | SPR-APRENDIZ | `spr_aprendiz.png` | Aprendiz do Clã: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 134 | SPR-FERREIRA | `spr_ferreira.png` | Ferreira Aposentada: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 135 | SPR-CLONE_MALFEITO | `spr_clone_malfeito.png` | Clone Malfeito: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 136 | SPR-SAPO_BUROCRATA | `spr_sapo_burocrata.png` | Sapo Burocrata: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 137 | SPR-DISCIPULO | `spr_discipulo.png` | Discípulo Empolgado: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 138 | SPR-RAPOSA | `spr_raposa.png` | Raposa de Recados: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 139 | SPR-AFIADOR | `spr_afiador.png` | Afiador Ambulante: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 140 | SPR-COSPLAY | `spr_cosplay.png` | Samurai de Cosplay: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 141 | SPR-GATO_SOMBRA | `spr_gato_sombra.png` | Gato das Sombras: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 142 | SPR-ASSASSINA | `spr_assassina.png` | Assassina de Agenda Cheia: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 143 | ILU-BOMBA_FUMACA | `ilu_bomba_fumaca.png` | Bomba de Fumaça: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 144 | ILU-SHURIKEN | `ilu_shuriken.png` | Shuriken: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 145 | ILU-TUTORIAL | `ilu_tutorial.png` | Tutorial de Técnica Secreta: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 146 | ILU-GRITO | `ilu_grito.png` | Gritar o Nome do Golpe: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 147 | ILU-FITA | `ilu_fita.png` | Fita Isolante: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 148 | ILU-BIGORNA | `ilu_bigorna.png` | Bigorna Portátil: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 149 | ILU-SUMICO | `ilu_sumico.png` | Sumiço Dramático: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 150 | ILU-MAQUINA_FUMACA | `ilu_maquina_fumaca.png` | Máquina de Fumaça: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 151 | ARM-KUNAI | `arma_kunai.png` | Kunai: objeto | Arma equipada ao lado do retrato e no ataque do herói | 1024×1024 | Sim | `spr_estagiario.png` |
| 152 | ARM-ESPADA_USADA | `arma_espada_usada.png` | Espada de Segunda Mão: objeto | Arma equipada ao lado do retrato e no ataque do herói | 1024×1024 | Sim | `spr_estagiario.png` |
| 153 | ARM-KATANA | `arma_katana.png` | Katana da Família: objeto | Arma equipada ao lado do retrato e no ataque do herói | 1024×1024 | Sim | `spr_estagiario.png` |
| 154 | ARM-MARTELO | `arma_martelo.png` | Martelo de Obra: objeto | Arma equipada ao lado do retrato e no ataque do herói | 1024×1024 | Sim | `spr_estagiario.png` |
| 155 | ARM-ADAGA | `arma_adaga.png` | Adaga Discreta: objeto | Arma equipada ao lado do retrato e no ataque do herói | 1024×1024 | Sim | `spr_estagiario.png` |
| 156 | PAS-BAINHA | `pas_bainha.png` | Passiva Bainha Reforçada | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 157 | PAS-KUNAI_PREMIUM | `pas_kunai_premium.png` | Passiva Kunai Premium | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 158 | PAS-CORTINA | `pas_cortina.png` | Passiva Entrada Triunfal | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 159 | PAS-JURAMENTO | `pas_juramento.png` | Passiva Juramento do Clã | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 160 | MOL-ARMA | `mol_arma.png` | Moldura de arma | Corpo físico das cartas do tipo arma, com texto renderizado pela interface | 1024×1536 | Janela e exterior | `mol_criatura.png` |
| 161 | ICO-OFERENDA | `ico_oferenda.png` | Oferenda | Ícone: oferenda | 1024×1024 | Sim | `ui_brasao.png` |
| 162 | ICO-EM_CAMPO | `ico_em_campo.png` | Em campo | Ícone: em campo | 1024×1024 | Sim | `ui_brasao.png` |
| 163 | ICO-FUMACA | `ico_fumaca.png` | Fumaça | Ícone: fumaça | 1024×1024 | Sim | `ui_brasao.png` |
| 164 | ICO-TIPO_CAMPO | `ico_tipo_campo.png` | Tipo: magia de campo | Ícone: tipo: magia de campo | 1024×1024 | Sim | `ui_brasao.png` |
| 165 | ICO-TIPO_ARMA | `ico_tipo_arma.png` | Tipo: arma | Ícone: tipo: arma | 1024×1024 | Sim | `ui_brasao.png` |
| 166 | ICO-ARQ_GOLPE | `ico_arq_golpe.png` | Arquétipo Golpe Único | Ícone: arquétipo golpe único | 1024×1024 | Sim | `ui_brasao.png` |
| 167 | ICO-ARQ_FORJA | `ico_arq_forja.png` | Arquétipo Forja | Ícone: arquétipo forja | 1024×1024 | Sim | `ui_brasao.png` |
| 168 | ICO-ARQ_SOMBRAS | `ico_arq_sombras.png` | Arquétipo Sombras | Ícone: arquétipo sombras | 1024×1024 | Sim | `ui_brasao.png` |
| 169 | ILU-APRENDIZ | `ilu_aprendiz.png` | Aprendiz do Clã: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_aprendiz.png` |
| 170 | ILU-FERREIRA | `ilu_ferreira.png` | Ferreira Aposentada: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_ferreira.png` |
| 171 | ILU-CLONE_MALFEITO | `ilu_clone_malfeito.png` | Clone Malfeito: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_clone_malfeito.png` |
| 172 | ILU-SAPO_BUROCRATA | `ilu_sapo_burocrata.png` | Sapo Burocrata: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_sapo_burocrata.png` |
| 173 | ILU-DISCIPULO | `ilu_discipulo.png` | Discípulo Empolgado: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_discipulo.png` |
| 174 | ILU-RAPOSA | `ilu_raposa.png` | Raposa de Recados: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_raposa.png` |
| 175 | ILU-AFIADOR | `ilu_afiador.png` | Afiador Ambulante: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_afiador.png` |
| 176 | ILU-COSPLAY | `ilu_cosplay.png` | Samurai de Cosplay: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_cosplay.png` |
| 177 | ILU-GATO_SOMBRA | `ilu_gato_sombra.png` | Gato das Sombras: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_gato_sombra.png` |
| 178 | ILU-ASSASSINA | `ilu_assassina.png` | Assassina de Agenda Cheia: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_assassina.png` |
| 179 | ILU-KUNAI | `ilu_kunai.png` | Kunai: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `arma_kunai.png` |
| 180 | ILU-ESPADA_USADA | `ilu_espada_usada.png` | Espada de Segunda Mão: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `arma_espada_usada.png` |
| 181 | ILU-KATANA | `ilu_katana.png` | Katana da Família: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `arma_katana.png` |
| 182 | ILU-CLONES_OFERTA | `ilu_clones_oferta.png` | Clones em Oferta: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_clone_ficha.png` |
| 183 | ILU-MARTELO | `ilu_martelo.png` | Martelo de Obra: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `arma_martelo.png` |
| 184 | ILU-ADAGA | `ilu_adaga.png` | Adaga Discreta: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `arma_adaga.png` |

### Lote 5: Hacker (44 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 185 | HER-HACKER-02 | `her_hacker_dano.png` | Hacker: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `her_hacker_neutro.png` |
| 186 | HER-HACKER-03 | `her_hacker_poder.png` | Hacker: usando o poder heroico | Retrato e destaque ao ativar o poder heroico | 1024×1536 | Sim | `her_hacker_neutro.png` |
| 187 | HER-HACKER-04 | `her_hacker_derrota.png` | Hacker: derrotado | Tela de derrota e retrato no fim da luta | 1024×1536 | Sim | `her_hacker_neutro.png` |
| 188 | SPR-POPUP_FICHA | `spr_popup_ficha.png` | Pop-up: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 189 | SPR-FOLHA_FICHA | `spr_folha_ficha.png` | Folha Amassada: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 190 | SPR-ASPIRADOR | `spr_aspirador.png` | Robô Aspirador: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 191 | SPR-DRONE | `spr_drone.png` | Drone de Café: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 192 | SPR-SUPORTE | `spr_suporte.png` | Suporte Técnico: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 193 | SPR-MARKETING | `spr_marketing.png` | Goblin do Marketing: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 194 | SPR-CHATBOT | `spr_chatbot.png` | Chatbot Sarcástico: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 195 | SPR-ENTREGADOR | `spr_entregador.png` | Drone Desgovernado: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 196 | SPR-IMPRESSORA | `spr_impressora.png` | Impressora Possuída: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 197 | SPR-SERVIDOR | `spr_servidor.png` | Servidor do Porão: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 198 | SPR-GOLPISTA | `spr_golpista.png` | Príncipe Golpista: sprite | Criatura no campo de batalha | 1024×1024 | Sim | `spr_estagiario.png` |
| 199 | ILU-PING | `ilu_ping.png` | Ping: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 200 | ILU-SCRIPT | `ilu_script.png` | Script Pronto: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 201 | ILU-RAM | `ilu_ram.png` | Baixar Mais RAM: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 202 | ILU-SOBRECARGA | `ilu_sobrecarga.png` | Sobrecarga: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 203 | ILU-FIREWALL | `ilu_firewall.png` | Firewall: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 204 | ILU-CORRENTE | `ilu_corrente.png` | Corrente da Vovó: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 205 | ILU-RESPONDER | `ilu_responder.png` | Responder a Todos: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 206 | ILU-NEWSLETTER | `ilu_newsletter.png` | Newsletter Eterna: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 207 | ILU-ATUALIZACAO | `ilu_atualizacao.png` | Atualização Forçada: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 208 | ILU-PENDRIVE | `ilu_pendrive.png` | Pendrive Achado no Chão: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 209 | ILU-SEQUESTRO | `ilu_sequestro.png` | Sequestro de Dados: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 210 | ILU-TELAAZUL | `ilu_telaazul.png` | Tela Azul: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 211 | ILU-MINERACAO | `ilu_mineracao.png` | Mineração Escondida: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 212 | PAS-TURBINADO | `pas_turbinado.png` | Passiva Cooler de Gelo | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 213 | PAS-MADRUGADA | `pas_madrugada.png` | Passiva Modo Madrugada | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 214 | PAS-BACKUP | `pas_backup.png` | Passiva Backup na Nuvem | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 215 | PAS-RESIDENCIAL | `pas_residencial.png` | Passiva Antivírus Vencido | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 216 | ICO-ARQ_SPAM | `ico_arq_spam.png` | Arquétipo Spam | Ícone: arquétipo spam | 1024×1024 | Sim | `ui_brasao.png` |
| 217 | ICO-ARQ_BOTS | `ico_arq_bots.png` | Arquétipo Bots | Ícone: arquétipo bots | 1024×1024 | Sim | `ui_brasao.png` |
| 218 | ICO-ARQ_MALWARE | `ico_arq_malware.png` | Arquétipo Malware | Ícone: arquétipo malware | 1024×1024 | Sim | `ui_brasao.png` |
| 219 | ILU-ASPIRADOR | `ilu_aspirador.png` | Robô Aspirador: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_aspirador.png` |
| 220 | ILU-DRONE | `ilu_drone.png` | Drone de Café: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_drone.png` |
| 221 | ILU-SUPORTE | `ilu_suporte.png` | Suporte Técnico: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_suporte.png` |
| 222 | ILU-MARKETING | `ilu_marketing.png` | Goblin do Marketing: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_marketing.png` |
| 223 | ILU-CHATBOT | `ilu_chatbot.png` | Chatbot Sarcástico: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_chatbot.png` |
| 224 | ILU-ENTREGADOR | `ilu_entregador.png` | Drone Desgovernado: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_entregador.png` |
| 225 | ILU-IMPRESSORA | `ilu_impressora.png` | Impressora Possuída: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_impressora.png` |
| 226 | ILU-SERVIDOR | `ilu_servidor.png` | Servidor do Porão: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_servidor.png` |
| 227 | ILU-GOLPISTA | `ilu_golpista.png` | Príncipe Golpista: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_golpista.png` |
| 228 | ILU-POPUP | `ilu_popup.png` | Anúncio Pop-up: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_popup_ficha.png` |

### Lote 6: inimigos das rodadas 1 e 2 (46 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 229 | CHE-LOBO-01 | `che_lobo_neutro.png` | Lobo Solitário: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 230 | CHE-SLIME-01 | `che_slime_neutro.png` | Slime de Esgoto: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 231 | CHE-GOBLINS-01 | `che_goblins_neutro.png` | Bando de Goblins: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 232 | CHE-ESQUELETOS-01 | `che_esqueletos_neutro.png` | Esqueletos do Cemitério: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 233 | CHE-COGUMELO-01 | `che_cogumelo_neutro.png` | Cogumelo Tóxico: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 234 | SPR-GOSMA_FICHA | `spr_gosma_ficha.png` | Gotinha: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 235 | SPR-FILHOTE | `spr_filhote.png` | Filhote: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 236 | SPR-LOBOCINZA | `spr_lobocinza.png` | Lobo Cinzento: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 237 | SPR-LOBOVELOZ | `spr_loboveloz.png` | Lobo Veloz: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 238 | SPR-GOSMINHA | `spr_gosminha.png` | Gosminha: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 239 | SPR-SLIMEMEDIO | `spr_slimemedio.png` | Slime Médio: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 240 | SPR-SLIMEGORDO | `spr_slimegordo.png` | Slime Gordo: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 241 | SPR-BATEDOR | `spr_batedor.png` | Goblin Batedor: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 242 | SPR-LADRAO | `spr_ladrao.png` | Goblin Ladrão: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 243 | SPR-DINAMITE | `spr_dinamite.png` | Goblin da Dinamite: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 244 | SPR-CHEFEGOBLIN | `spr_chefegoblin.png` | Chefe Goblin: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 245 | SPR-ESQUELETO | `spr_esqueleto.png` | Esqueleto: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 246 | SPR-ARQUEIRO | `spr_arqueiro.png` | Arqueiro Esqueleto: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 247 | SPR-OSSUDO | `spr_ossudo.png` | Cavaleiro Ossudo: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 248 | SPR-ESPORO | `spr_esporo.png` | Esporo: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 249 | SPR-COGUMELAO | `spr_cogumelao.png` | Cogumelão: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 250 | ILU-FACA | `ilu_faca.png` | Faca Enferrujada: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 251 | ILU-MOFO | `ilu_mofo.png` | Mofo: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 252 | ILU-NUVEM | `ilu_nuvem.png` | Nuvem de Esporos: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_estagiario.png` |
| 253 | CEN-LOBO-01 | `cen_lobo_base.png` | Pátio do condomínio à noite: cenário | Cenário da luta contra Lobo Solitário (missão: Buscar o lobo que late no condomínio) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 254 | CEN-SLIME-01 | `cen_slime_base.png` | Esgoto real: cenário | Cenário da luta contra Slime de Esgoto (missão: Desentupir o esgoto real) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 255 | CEN-GOBLINS-01 | `cen_goblins_base.png` | Salão de penhores dos goblins: cenário | Cenário da luta contra Bando de Goblins (missão: Cobrar a dívida dos goblins) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 256 | CEN-ESQUELETOS-01 | `cen_esqueletos_base.png` | Baile do cemitério: cenário | Cenário da luta contra Esqueletos do Cemitério (missão: Encerrar a festa no cemitério) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 257 | CEN-COGUMELO-01 | `cen_cogumelo_base.png` | Horta dominada: cenário | Cenário da luta contra Cogumelo Tóxico (missão: Vistoriar a horta suspeita) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 258 | CHE-LOBO-02 | `che_lobo_dano.png` | Lobo Solitário: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_lobo_neutro.png` |
| 259 | CHE-LOBO-03 | `che_lobo_derrota.png` | Lobo Solitário: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_lobo_neutro.png` |
| 260 | CHE-SLIME-02 | `che_slime_dano.png` | Slime de Esgoto: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_slime_neutro.png` |
| 261 | CHE-SLIME-03 | `che_slime_derrota.png` | Slime de Esgoto: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_slime_neutro.png` |
| 262 | CHE-GOBLINS-02 | `che_goblins_dano.png` | Bando de Goblins: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_goblins_neutro.png` |
| 263 | CHE-GOBLINS-03 | `che_goblins_derrota.png` | Bando de Goblins: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_goblins_neutro.png` |
| 264 | CHE-ESQUELETOS-02 | `che_esqueletos_dano.png` | Esqueletos do Cemitério: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_esqueletos_neutro.png` |
| 265 | CHE-ESQUELETOS-03 | `che_esqueletos_derrota.png` | Esqueletos do Cemitério: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_esqueletos_neutro.png` |
| 266 | CHE-COGUMELO-02 | `che_cogumelo_dano.png` | Cogumelo Tóxico: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_cogumelo_neutro.png` |
| 267 | CHE-COGUMELO-03 | `che_cogumelo_derrota.png` | Cogumelo Tóxico: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_cogumelo_neutro.png` |
| 268 | ILU-UIVO | `ilu_uivo.png` | Uivo: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_lobocinza.png` |
| 269 | ILU-REERGUER | `ilu_reerguer.png` | Reerguer: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_esqueleto.png` |
| 270 | CEN-LOBO-02 | `cen_lobo_frente.png` | Pátio do condomínio à noite: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_lobo_base.png` |
| 271 | CEN-SLIME-02 | `cen_slime_frente.png` | Esgoto real: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_slime_base.png` |
| 272 | CEN-GOBLINS-02 | `cen_goblins_frente.png` | Salão de penhores dos goblins: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_goblins_base.png` |
| 273 | CEN-ESQUELETOS-02 | `cen_esqueletos_frente.png` | Baile do cemitério: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_esqueletos_base.png` |
| 274 | CEN-COGUMELO-02 | `cen_cogumelo_frente.png` | Horta dominada: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_cogumelo_base.png` |

### Lote 7: inimigos da rodada 3 (30 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 275 | CHE-BRUXA-01 | `che_bruxa_neutro.png` | Bruxa do Brejo: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 276 | CHE-TROLL-01 | `che_troll_neutro.png` | Troll da Ponte: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 277 | CHE-ALFA-01 | `che_alfa_neutro.png` | Alfa da Matilha: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 278 | SPR-SAPO | `spr_sapo.png` | Sapo: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 279 | SPR-CORVO | `spr_corvo.png` | Corvo: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 280 | SPR-GOLEMLAMA | `spr_golemlama.png` | Golem de Lama: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 281 | SPR-CABRA | `spr_cabra.png` | Cabra: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 282 | SPR-TROLLZINHO | `spr_trollzinho.png` | Trollzinho: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 283 | SPR-TROLLPAI | `spr_trollpai.png` | Troll Pai: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 284 | SPR-RASTREADOR | `spr_rastreador.png` | Rastreador: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 285 | SPR-LOBOALFA | `spr_loboalfa.png` | Lobo Alfa: sprite | Criatura no campo de batalha; na carta, composta sobre o cenário da missão | 1024×1024 | Sim | `spr_estagiario.png` |
| 286 | ILU-RAIO | `ilu_raio.png` | Raio Verde: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 287 | ILU-PEDREGULHO | `ilu_pedregulho.png` | Pedregulho: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas | 1024×1024 | Não | `spr_estagiario.png` |
| 288 | PAS-BRUXA | `pas_bruxa.png` | Passiva Praga | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 289 | PAS-TROLL | `pas_troll.png` | Passiva Regeneração | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 290 | PAS-ALFA | `pas_alfa.png` | Passiva Instinto | Objeto da passiva: escolha de recompensa, tela de missão e fileira de passivas na luta | 1024×1024 | Sim | `spr_estagiario.png` |
| 291 | CEN-BRUXA-01 | `cen_bruxa_base.png` | Cartório do brejo: cenário | Cenário da luta contra Bruxa do Brejo (missão: Entregar a intimação à bruxa) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 292 | CEN-TROLL-01 | `cen_troll_base.png` | Pedágio da ponte velha: cenário | Cenário da luta contra Troll da Ponte (missão: Renegociar o pedágio da ponte) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 293 | CEN-ALFA-01 | `cen_alfa_base.png` | Bosque registrado: cenário | Cenário da luta contra Alfa da Matilha (missão: Multar a matilha sem coleira) e fundo das cartas inimigas | 1536×1024 | Não | `cen_ratos_base.png` |
| 294 | CHE-BRUXA-02 | `che_bruxa_dano.png` | Bruxa do Brejo: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_bruxa_neutro.png` |
| 295 | CHE-BRUXA-03 | `che_bruxa_derrota.png` | Bruxa do Brejo: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_bruxa_neutro.png` |
| 296 | CHE-TROLL-02 | `che_troll_dano.png` | Troll da Ponte: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_troll_neutro.png` |
| 297 | CHE-TROLL-03 | `che_troll_derrota.png` | Troll da Ponte: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_troll_neutro.png` |
| 298 | CHE-ALFA-02 | `che_alfa_dano.png` | Alfa da Matilha: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_alfa_neutro.png` |
| 299 | CHE-ALFA-03 | `che_alfa_derrota.png` | Alfa da Matilha: derrotado | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_alfa_neutro.png` |
| 300 | ILU-VIROUSAPO | `ilu_virousapo.png` | Virou Sapo: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_sapo.png` |
| 301 | ILU-PEDAGIO | `ilu_pedagio.png` | Pedágio: ilustração | Ilustração da carta na mão, na inspeção e nas recompensas; o detalhe central também aparece no selo circular preso à criatura ou ao campo | 1024×1024 | Não | `spr_cabra.png` |
| 302 | CEN-BRUXA-02 | `cen_bruxa_frente.png` | Cartório do brejo: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_bruxa_base.png` |
| 303 | CEN-TROLL-02 | `cen_troll_frente.png` | Pedágio da ponte velha: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_troll_base.png` |
| 304 | CEN-ALFA-02 | `cen_alfa_frente.png` | Bosque registrado: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_alfa_base.png` |

### Lote 8: conteúdo planejado (11 imagens)

| Nº | ID | Arquivo | Nome | Finalidade | Dimensões | Transparência | Depende de |
|---|---|---|---|---|---|---|---|
| 305 | TEL-LOJA | `tela_loja.png` | Fundo da loja após o miniboss | Fundo da loja após o miniboss | 1536×1024 | Não | `tela_menu_base.png` |
| 306 | CHE-HEROINA-01 | `che_heroina_neutro.png` | Heroína da Lenda: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 307 | CHE-DRAGAO-01 | `che_dragao_neutro.png` | Dragão Credor: neutro | Tela de missão (corpo inteiro) e retrato da luta (recorte circular da cabeça) | 1024×1536 | Sim | `che_ratos_neutro.png` |
| 308 | CEN-HEROINA-01 | `cen_heroina_base.png` | Arco dos Heróis: cenário | Cenário da luta contra Heroína da Lenda | 1536×1024 | Não | `cen_ratos_base.png` |
| 309 | CEN-DRAGAO-01 | `cen_dragao_base.png` | Cofre do Credor: cenário | Cenário da luta contra Dragão Credor | 1536×1024 | Não | `cen_ratos_base.png` |
| 310 | CHE-HEROINA-02 | `che_heroina_dano.png` | Heroína da Lenda: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_heroina_neutro.png` |
| 311 | CHE-HEROINA-03 | `che_heroina_derrota.png` | Heroína da Lenda: em derrota | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_heroina_neutro.png` |
| 312 | CHE-DRAGAO-02 | `che_dragao_dano.png` | Dragão Credor: levando dano | Reação do retrato ao receber dano | 1024×1536 | Sim | `che_dragao_neutro.png` |
| 313 | CHE-DRAGAO-03 | `che_dragao_derrota.png` | Dragão Credor: em derrota | Fim da luta e tela de vitória | 1024×1536 | Sim | `che_dragao_neutro.png` |
| 314 | CEN-HEROINA-02 | `cen_heroina_frente.png` | Arco dos Heróis: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_heroina_base.png` |
| 315 | CEN-DRAGAO-02 | `cen_dragao_frente.png` | Cofre do Credor: primeiro plano | Camada da frente do cenário, com parallax sobre a base | 1536×1024 | Sim | `cen_dragao_base.png` |


## 10. Prompts individuais

Cada bloco gera uma imagem.

## 10.0 Lote 0: imagens-chave para aprovação

### 001 · SPR-ESTAGIARIO · Goblin Estagiário: sprite

Arquivo: `spr_estagiario.png` | 1024×1024 | Transparência: sim | Anexar: Nenhuma

```text
Crie uma única imagem quadrada de 1024×1024: um goblin estagiário, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: goblin baixinho de duas cabeças de altura, cabeça larga em forma de feijão, orelhas compridas e caídas, braços finos, pés descalços enormes. Silhueta: triângulo invertido: orelhas largas em cima, corpinho estreito, bloco pesado do carimbo ao lado. Roupa: paletó azul-carbono emprestado, três números maior, mangas arrastando no chão, gravata amarrada na testa para segurar o suor. Acessórios: carimbo de madeira do tamanho dele, segurado como marreta; crachá amarelo-manila gigante pendurado no pescoço, em branco. Expressão: sorriso educado demais, um olho tremendo, olheiras profundas. Pose: na ponta dos pés, abraçado ao cabo do carimbo, pronto para obedecer. Traço que o distingue: o carimbo gigante usado como arma e o crachá maior que o peito. Paleta: pele verde-oliva #8FAE4B, paletó #4A4FB5, crachá #F4BE3F, madeira #A8673C. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 002 · HER-CACADOR-01 · Caçador: neutro

Arquivo: `her_cacador_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem vertical de 1024×1536: um caçador de talentos muquirana, chefe de uma equipe de mercenários baratos, corpo inteiro, em três quartos virado para a direita. Anatomia: homem comprido e curvado como cabide, ombros estreitos, cabeça triangular de queixo largo, suíças enormes, mãos grandes. Silhueta: cabide com um casaco em forma de sino e a rede de caça erguida como bandeira. Roupa: sobretudo verde-garrafa aberto, com o forro coberto de bolsinhos cheios de fichas de candidatos em branco; colete mostarda; boné de caça com abas de orelha. Acessórios: rede de borboleta de cabo longo usada para capturar talentos; apito; pena atrás da orelha; crachá amarelo-manila de latão, mais polido que o resto. Expressão: sorriso de negócio fechado, um dente de ouro, um olho avaliando você. Pose: casaco aberto com uma das mãos mostrando as fichas, rede apoiada no ombro. Traço que o distingue: o forro do casaco funciona como catálogo de contratações. Paleta: casaco #2F6B57, colete #E8A93A, forro #EE7A9B, boné #8A5237, pele #C98B62. Enquadramento: figura ocupa 90% da altura, pés a 5% da base, cabeça com cerca de um terço da altura total e inteiramente dentro do terço superior, 6% de folga nas laterais. Câmera na altura do peito, sem distorção. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 003 · CHE-RATOS-01 · Rei dos Ratos: neutro

Arquivo: `che_ratos_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem vertical de 1024×1536: o rei dos ratos do porão da taverna, corpo inteiro, em três quartos virado para a esquerda. Anatomia: rato colossal e obeso em forma de pera, cabeça pequena, patinhas delicadas, cauda grossa enrolada como tapete. Silhueta: pera com coroa, cercada de velas e cauda em espiral. Roupa: toalha de mesa xadrez como manto real, guardanapo no pescoço, cinto de barril. Acessórios: coroa feita de garfos dobrados; cetro de concha de sopa; três ratinhos segurando o manto; notificação rosa grudada na barriga, em branco. Expressão: desdém real, bigodes tremendo de ofensa. Pose: recostado em um trono de barris e queijos, concha erguida em sentença. Traço que o distingue: a coroa de garfos e o manto de toalha xadrez. Paleta: pelo #8B6F86, manto #D93A6A e #F3E3B4, garfos #C9CEE2, queijo #F2C230. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 004 · CEN-RATOS-01 · Porão da taverna: cenário

Arquivo: `cen_ratos_base.png` | 1536×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: porão de taverna com teto de vigas baixas e arcos de pedra tortos. Barris gigantes viraram casinhas com janelas acesas, varais de meias cruzam o teto, uma escada desce da taverna com luz dourada na porta entreaberta. Ao fundo, um trono de barris e queijos. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: violeta-vinho #4B3056, pedra #7D6A8A, âmbar de vela #FFB347, detalhe coral #E8503A, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.1 Lote 1: combate do primeiro protótipo

### 005 · HER-CACADOR-02 · Caçador: levando dano

Arquivo: `her_cacador_dano.png` | 1024×1536 | Transparência: sim | Anexar: `her_cacador_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Caçador (um caçador de talentos muquirana, chefe de uma equipe de mercenários baratos) levando dano. Mude apenas expressão e pose: chapéu voando, fichas escapando do casaco, careta de quem calcula o prejuízo. Mantenha rosto, proporções, roupas e cores: anatomia: homem comprido e curvado como cabide, ombros estreitos, cabeça triangular de queixo largo, suíças enormes, mãos grandes; roupa: sobretudo verde-garrafa aberto, com o forro coberto de bolsinhos cheios de fichas de candidatos em branco; colete mostarda; boné de caça com abas de orelha; acessórios: rede de borboleta de cabo longo usada para capturar talentos; apito; pena atrás da orelha; crachá amarelo-manila de latão, mais polido que o resto; paleta: casaco #2F6B57, colete #E8A93A, forro #EE7A9B, boné #8A5237, pele #C98B62. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência, 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 006 · HER-CACADOR-03 · Caçador: usando o poder heroico

Arquivo: `her_cacador_poder.png` | 1024×1536 | Transparência: sim | Anexar: `her_cacador_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Caçador (um caçador de talentos muquirana, chefe de uma equipe de mercenários baratos) usando o poder heroico. Mude apenas expressão e pose: apito na boca, bochechas infladas, rede erguida, olhos em chama de motivação. Mantenha rosto, proporções, roupas e cores: anatomia: homem comprido e curvado como cabide, ombros estreitos, cabeça triangular de queixo largo, suíças enormes, mãos grandes; roupa: sobretudo verde-garrafa aberto, com o forro coberto de bolsinhos cheios de fichas de candidatos em branco; colete mostarda; boné de caça com abas de orelha; acessórios: rede de borboleta de cabo longo usada para capturar talentos; apito; pena atrás da orelha; crachá amarelo-manila de latão, mais polido que o resto; paleta: casaco #2F6B57, colete #E8A93A, forro #EE7A9B, boné #8A5237, pele #C98B62. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência, 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 007 · HER-CACADOR-04 · Caçador: derrotado

Arquivo: `her_cacador_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `her_cacador_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Caçador (um caçador de talentos muquirana, chefe de uma equipe de mercenários baratos) derrotado. Mude apenas expressão e pose: sentado no chão, casaco vazio, contando a última moeda com o olhar baixo. Mantenha rosto, proporções, roupas e cores: anatomia: homem comprido e curvado como cabide, ombros estreitos, cabeça triangular de queixo largo, suíças enormes, mãos grandes; roupa: sobretudo verde-garrafa aberto, com o forro coberto de bolsinhos cheios de fichas de candidatos em branco; colete mostarda; boné de caça com abas de orelha; acessórios: rede de borboleta de cabo longo usada para capturar talentos; apito; pena atrás da orelha; crachá amarelo-manila de latão, mais polido que o resto; paleta: casaco #2F6B57, colete #E8A93A, forro #EE7A9B, boné #8A5237, pele #C98B62. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência (na pose sentada ou caída, ela pode descer até a metade da imagem), 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 008 · CHE-RATOS-02 · Rei dos Ratos: levando dano

Arquivo: `che_ratos_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Rei dos Ratos (o rei dos ratos do porão da taverna) levando dano. Mude apenas expressão e pose: coroa torta, bochechas estufadas, um ratinho caindo do manto. Mantenha rosto, proporções, roupas e cores: anatomia: rato colossal e obeso em forma de pera, cabeça pequena, patinhas delicadas, cauda grossa enrolada como tapete; roupa: toalha de mesa xadrez como manto real, guardanapo no pescoço, cinto de barril; acessórios: coroa feita de garfos dobrados; cetro de concha de sopa; três ratinhos segurando o manto; notificação rosa grudada na barriga, em branco; paleta: pelo #8B6F86, manto #D93A6A e #F3E3B4, garfos #C9CEE2, queijo #F2C230. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 009 · CHE-RATOS-03 · Rei dos Ratos: derrotado

Arquivo: `che_ratos_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Rei dos Ratos (o rei dos ratos do porão da taverna) derrotado. Mude apenas expressão e pose: sentado no chão, coroa nas patas, abraçando uma roda de queijo, conformado. Mantenha rosto, proporções, roupas e cores: anatomia: rato colossal e obeso em forma de pera, cabeça pequena, patinhas delicadas, cauda grossa enrolada como tapete; roupa: toalha de mesa xadrez como manto real, guardanapo no pescoço, cinto de barril; acessórios: coroa feita de garfos dobrados; cetro de concha de sopa; três ratinhos segurando o manto; notificação rosa grudada na barriga, em branco; paleta: pelo #8B6F86, manto #D93A6A e #F3E3B4, garfos #C9CEE2, queijo #F2C230. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 010 · SPR-SUBSTITUTO · Substituto: sprite

Arquivo: `spr_substituto.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um substituto sem rosto da agência, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: boneco arredondado de cabeça lisa sem rosto, corpo de pino de boliche, mãos simples. Silhueta: pino de boliche. Roupa: uniforme cinza-lilás genérico, gravata curta. Acessórios: crachá amarelo-manila em branco colado onde seria o rosto. Expressão: sem rosto; a inclinação da cabeça faz a expressão. Pose: mão levantada, pedindo a vez. Traço que o distingue: o crachá em branco no lugar do rosto. Paleta: corpo #D8D3E3, uniforme #8E88B0, crachá #F4BE3F. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 011 · SPR-RATO_FICHA · Rato: sprite

Arquivo: `spr_rato_ficha.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um ratinho de escola, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: ratinho minúsculo, orelhas enormes, dentes da frente grandes. Silhueta: bolinha com duas orelhas. Roupa: mochila escolar maior que ele, gorro. Acessórios: lápis segurado como lança. Expressão: olhos marejados, queixo firme. Pose: escondido atrás do lápis. Traço que o distingue: a mochila escolar. Paleta: pelo #B7A6A0, mochila #EE7A9B, lápis #F4BE3F. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 012 · ILU-ESTAGIARIO · Goblin Estagiário: ilustração

Arquivo: `ilu_estagiario.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um goblin estagiário. Cena: No corredor da guilda, ele ergue o carimbo gigante acima da cabeça com esforço enorme, sobre uma mesa minúscula. Papéis voam, uma fila de botas impacientes aparece ao fundo. Aparência a manter: goblin baixinho de duas cabeças de altura, cabeça larga em forma de feijão, orelhas compridas e caídas, braços finos, pés descalços enormes; roupa: paletó azul-carbono emprestado, três números maior, mangas arrastando no chão, gravata amarrada na testa para segurar o suor; acessórios: carimbo de madeira do tamanho dele, segurado como marreta; crachá amarelo-manila gigante pendurado no pescoço, em branco; paleta do personagem: pele verde-oliva #8FAE4B, paletó #4A4FB5, crachá #F4BE3F, madeira #A8673C. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 013 · SPR-CAVALEIRO · Cavaleiro Desempregado: sprite

Arquivo: `spr_cavaleiro.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um cavaleiro humano desempregado, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: homem alto de ombros quadrados e pernas finas, queixo comprido, cabelo penteado com água, barba por fazer. Silhueta: retângulo rígido com um grande círculo no braço, onde fica o escudo-bandeja. Roupa: peitoral de armadura polido só na frente, camisa social amassada saindo por baixo, calça remendada, um único sapato de ferro. Acessórios: pasta de couro presa ao cinto no lugar da espada; escudo redondo amassado; crachá amarelo-manila de visitante. Expressão: sobrancelhas erguidas de esperança contida, sorriso de entrevista de emprego. Pose: ereto, escudo à frente, estendendo a mão para um aperto que ninguém vai dar. Traço que o distingue: metade guerreiro, metade candidato: armadura por cima de roupa social. Paleta: aço #AEB7CC, camisa #EDEAF2, couro #8A5237, detalhe #4A4FB5. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 014 · SPR-ENTREGADORA · Entregadora Fantasma: sprite

Arquivo: `spr_entregadora.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma entregadora fantasma, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: mulher fantasma sem pernas, corpo que afina em cauda de fumaça espiralada, cabeça grande, cabelo curto espetado para trás pelo vento. Silhueta: vírgula inclinada para a frente, com um grande cubo nas costas. Roupa: casaco curto de mensageira, lenço no pescoço, óculos de estrada erguidos na testa. Acessórios: caixa de entrega cúbica de madeira e couro nas costas, maior que o tronco, sólida enquanto ela é translúcida; crachá amarelo-manila esvoaçando. Expressão: dentes cerrados de concentração, um olho no destino. Pose: mergulho em diagonal, um braço à frente com um pacote embrulhado. Traço que o distingue: só a caixa e o pacote são sólidos; ela é translúcida e a cauda faz a curva da rota. Paleta: corpo #A9D8E6 a #7FA9D9, casaco #EE7A9B, caixa #A8673C, crachá #F4BE3F. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 015 · SPR-CAPANGA · Capanga Apressado: sprite

Arquivo: `spr_capanga.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um capanga apressado, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: brutamontes humano de tronco em forma de barril, pescoço inexistente, pernas curtas e muito rápidas, cabeça raspada pequena. Silhueta: bola inclinada para a frente com pernas em leque. Roupa: colete aberto, camisa abotoada errado, suspensório caído, uma bota e um chinelo. Acessórios: porrete com relógio de sol amarrado; pão mordido na boca; crachá amarelo-manila voando para trás. Expressão: olhos arregalados, gotas de suor, bochecha cheia. Pose: corrida desengonçada com as duas pernas fora do chão. Traço que o distingue: o contraste de tronco enorme com perninhas que viram borrão gráfico. Paleta: colete #C4553B, camisa #F3E3B4, pele #D9976B, chinelo #4FB286. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 016 · SPR-ORC · Orc Segurança: sprite

Arquivo: `spr_orc.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma orc segurança de porta, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: orc feminina gigantesca, tronco em bloco trapezoidal, braços da grossura de barris, cabeça baixa entre os ombros, duas presas curtas, coque apertado. Silhueta: muro: trapézio maciço, sem pescoço, base larga. Roupa: terno preto-índigo apertado, costuras estourando nos ombros, gravata minúscula, luvas de couro. Acessórios: óculos escuros redondos pequenos; corda de isolamento de veludo enrolada no punho com o pilar de latão pendurado, usado como maça; crachá amarelo-manila. Expressão: boca reta, uma sobrancelha acima dos óculos. Pose: braços cruzados, pés plantados, corda balançando. Traço que o distingue: a corda de veludo com pilar de latão como arma. Paleta: pele #5E9C7E, terno #2F2A55, veludo #D93A6A, latão #E0A63A. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 017 · SPR-RATO · Rato de Porão: sprite

Arquivo: `spr_rato.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um rato de porão, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: rato magrelo de barriga redonda, cauda longa em zigue-zague, um dente quebrado. Silhueta: vírgula com cauda elétrica. Roupa: colete de rolha de garrafa, lenço. Acessórios: colher de pau como porrete; caneca de dedal. Expressão: gargalhada de boca cheia. Pose: dançando na ponta do pé. Traço que o distingue: peças de roupa feitas de restos de taverna. Paleta: pelo #9A8593, rolha #C99A5E, lenço #D93A6A. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 018 · SPR-RATAZANA · Ratazana: sprite

Arquivo: `spr_ratazana.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma ratazana brigona, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: ratazana parruda, ombros altos, focinho curto cheio de cicatrizes, cauda grossa. Silhueta: bigorna. Roupa: avental de cozinha rasgado, bandana. Acessórios: garfo de assado de duas pontas; pedaço de bota do fiscal entre os dentes. Expressão: rosnado de lado. Pose: agachada, pronta para o bote. Traço que o distingue: o pedaço de bota na boca. Paleta: pelo #7A6272, avental #EDEAF2, bandana #2C9C95. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 019 · SPR-GUARDARATO · Guarda Rato: sprite

Arquivo: `spr_guardarato.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um guarda real dos ratos, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: rato alto e ereto, peito estufado, bigodes encerados. Silhueta: torre com elmo furado. Roupa: escorredor de macarrão como elmo, tampa de panela como peitoral, capa de pano de prato. Acessórios: espeto de churrasco como lança; escudo de tábua de queijo. Expressão: queixo erguido, olhar de dever. Pose: sentinela, lança na vertical. Traço que o distingue: armadura completa de utensílios de cozinha. Paleta: metal #9AA3BF, capa #D93A6A, pelo #8C7385, queijo #F2C230. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 020 · ILU-RESCISAO · Rescisão: ilustração

Arquivo: `ilu_rescisao.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Um pergaminho gigante rasgado ao meio no ar por duas mãos de luva; do rasgo salta uma bota de mola que chuta para longe um goblin com sua caixinha de pertences. Lacre de cera quebrado em pedaços. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 021 · ILU-ADICIONAL · Adicional de Risco: ilustração

Arquivo: `ilu_adicional.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um elmo amassado sobre uma almofada de premiação, com bananas de dinamite de argila amarradas em leque como penas de pavão e o pavio já aceso. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 022 · POD-HORA_EXTRA · Poder Hora Extra

Arquivo: `pod_hora_extra.png` | 1024×1024 | Transparência: sim | Anexar: `her_cacador_neutro.png`

```text
Crie uma única imagem quadrada de 1024×1024: um sino de latão com punho de madeira e pequenas asas, balançando com ondas de som coral. Objeto isolado, visto de frente, centralizado, ocupando 82% do quadro, 8% de folga. Energia e movimento na forma, no máximo quatro cores, reconhecível a 72 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 023 · CEN-RATOS-02 · Porão da taverna: primeiro plano

Arquivo: `cen_ratos_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_ratos_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: garrafas empoeiradas e um queijo mordido no canto inferior esquerdo, barril aberto com torneira pingando no canto inferior direito, cordas de alho e presunto pendendo dos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: violeta-vinho #4B3056, pedra #7D6A8A, âmbar de vela #FFB347, detalhe coral #E8503A, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 024 · AMB-BARRIL · Objeto do porão: barril

Arquivo: `amb_barril.png` | 1024×1024 | Transparência: sim | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem quadrada de 1024×1024: barril de madeira em pé com torneira e janelinha acesa. Objeto de cenário isolado, câmera elevada a cerca de 35 graus, a mesma da imagem anexada, centralizado, ocupando 80% do quadro. Paleta: madeira #A8673C, queijo #F2C230, âmbar #FFB347, sombras violeta. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 025 · AMB-VELA · Objeto do porão: vela

Arquivo: `amb_vela.png` | 1024×1024 | Transparência: sim | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem quadrada de 1024×1024: três velas derretidas sobre um pires, chama alta. Objeto de cenário isolado, câmera elevada a cerca de 35 graus, a mesma da imagem anexada, centralizado, ocupando 80% do quadro. Paleta: madeira #A8673C, queijo #F2C230, âmbar #FFB347, sombras violeta. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 026 · AMB-QUEIJO · Objeto do porão: queijo

Arquivo: `amb_queijo.png` | 1024×1024 | Transparência: sim | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem quadrada de 1024×1024: roda de queijo com porta em miniatura. Objeto de cenário isolado, câmera elevada a cerca de 35 graus, a mesma da imagem anexada, centralizado, ocupando 80% do quadro. Paleta: madeira #A8673C, queijo #F2C230, âmbar #FFB347, sombras violeta. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 027 · MOL-CRIATURA · Moldura de criatura

Arquivo: `mol_criatura.png` | 1024×1536 | Transparência: janela e exterior | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem vertical de 1024×1536: corpo vazio de uma carta de jogo que parece uma ficha de contrato em papelão grosso, objeto físico visto exatamente de frente, sem inclinação. Cantos arredondados, espessura visível na borda inferior, papel de fibra discreta. Cor da ficha: amarela #F4BE3F. Topo: aba arredondada de pasta de arquivo no topo à direita. Estrutura, medida em pixels a partir do canto superior esquerdo: janela da ilustração totalmente TRANSPARENTE em x 72 a 952, y 176 a 896, com bordas retas e um filete de latão fino; faixa lisa para o nome em x 208 a 952, y 40 a 168; círculo de tinteiro vazio para o custo, com 168 de diâmetro, centrado em x 116, y 116; área de texto lisa, em papel claro #F3F0E6, em x 72 a 952, y 960 a 1376; pequena aba central lisa para o tipo em y 896 a 960. Base, entre y 1376 e 1500: dois encaixes na base: um losango de latão à esquerda e um lacre redondo de cera coral à direita, ambos lisos e vazios. Todas as áreas de informação ficam lisas, sem linhas nem enfeites. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz suave do alto à esquerda. Fora da carta, fundo transparente (canal alfa real), sem sombra projetada. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 028 · VFX-CORTE · Golpe de lâmina

Arquivo: `vfx_corte.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um arco de corte em forma de pincelada coral e creme, com respingos. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 029 · VFX-IMPACTO · Impacto de combate

Arquivo: `vfx_impacto.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma estrela de impacto irregular em creme e âmbar, com estilhaços de papel. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 030 · VFX-POEIRA · Pouso de invocação

Arquivo: `vfx_poeira.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um anel baixo de poeira em tufos lilás, visto em perspectiva, vazio no centro. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 031 · VFX-FUMACA · Fumaça e sumiço

Arquivo: `vfx_fumaca.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma nuvem de fumaça lilás em caracóis fechados. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 032 · VFX-MAGIA · Conjuração

Arquivo: `vfx_magia.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um redemoinho de tinta ciano com gotas orbitando. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 033 · VFX-CURA · Cura

Arquivo: `vfx_cura.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: gotas e folhinhas verdes subindo em espiral. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 034 · VFX-DESTRUICAO · Destruição de criatura

Arquivo: `vfx_destruicao.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um lacre de cera quebrando em seis pedaços com papel rasgado saindo do centro. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 035 · VFX-MELHORIA · Aumento de atributo

Arquivo: `vfx_melhoria.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: três setas de fita amarela subindo com faíscas. Efeito visual de desenho animado, isolado, centralizado, ocupando 85% do quadro, com 6% de folga e bordas bem definidas, sem desfoque nem brilho difuso. Paleta restrita às cores citadas, usando #7FE3E0 para ciano, #E8503A para coral, #B9B3CC para lilás, #4FB286 para verde e #FFB347 para âmbar. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 036 · ILU-CAVALEIRO · Cavaleiro Desempregado: ilustração

Arquivo: `ilu_cavaleiro.png` | 1024×1024 | Transparência: não | Anexar: `spr_cavaleiro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um cavaleiro humano desempregado. Cena: Sala de espera da guilda: ele está sentado muito reto num banquinho baixo demais, escudo no colo, entre um esqueleto e um ogro que também aguardam. Luz de janela empoeirada. Aparência a manter: homem alto de ombros quadrados e pernas finas, queixo comprido, cabelo penteado com água, barba por fazer; roupa: peitoral de armadura polido só na frente, camisa social amassada saindo por baixo, calça remendada, um único sapato de ferro; acessórios: pasta de couro presa ao cinto no lugar da espada; escudo redondo amassado; crachá amarelo-manila de visitante; paleta do personagem: aço #AEB7CC, camisa #EDEAF2, couro #8A5237, detalhe #4A4FB5. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 037 · ILU-ENTREGADORA · Entregadora Fantasma: ilustração

Arquivo: `ilu_entregadora.png` | 1024×1024 | Transparência: não | Anexar: `spr_entregadora.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma entregadora fantasma. Cena: Ela atravessa uma porta trancada de taverna: metade do corpo já saiu, a caixa ficou presa na madeira e a porta estufa. Moradores assustados em segundo plano. Aparência a manter: mulher fantasma sem pernas, corpo que afina em cauda de fumaça espiralada, cabeça grande, cabelo curto espetado para trás pelo vento; roupa: casaco curto de mensageira, lenço no pescoço, óculos de estrada erguidos na testa; acessórios: caixa de entrega cúbica de madeira e couro nas costas, maior que o tronco, sólida enquanto ela é translúcida; crachá amarelo-manila esvoaçando; paleta do personagem: corpo #A9D8E6 a #7FA9D9, casaco #EE7A9B, caixa #A8673C, crachá #F4BE3F. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 038 · ILU-CAPANGA · Capanga Apressado: ilustração

Arquivo: `ilu_capanga.png` | 1024×1024 | Transparência: não | Anexar: `spr_capanga.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um capanga apressado. Cena: Beco com varais: ele dobra a esquina derrapando, derruba uma barraca de repolhos e já estica o porrete para um alvo fora do quadro. Aparência a manter: brutamontes humano de tronco em forma de barril, pescoço inexistente, pernas curtas e muito rápidas, cabeça raspada pequena; roupa: colete aberto, camisa abotoada errado, suspensório caído, uma bota e um chinelo; acessórios: porrete com relógio de sol amarrado; pão mordido na boca; crachá amarelo-manila voando para trás; paleta do personagem: colete #C4553B, camisa #F3E3B4, pele #D9976B, chinelo #4FB286. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 039 · ILU-ORC · Orc Segurança: ilustração

Arquivo: `ilu_orc.png` | 1024×1024 | Transparência: não | Anexar: `spr_orc.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma orc segurança de porta. Cena: Entrada de um salão noturno de pedra, vista de baixo: ela bloqueia a porta inteira, enquanto uma fila de monstros elegantes espera na chuva. Luz dourada vaza por trás dela. Aparência a manter: orc feminina gigantesca, tronco em bloco trapezoidal, braços da grossura de barris, cabeça baixa entre os ombros, duas presas curtas, coque apertado; roupa: terno preto-índigo apertado, costuras estourando nos ombros, gravata minúscula, luvas de couro; acessórios: óculos escuros redondos pequenos; corda de isolamento de veludo enrolada no punho com o pilar de latão pendurado, usado como maça; crachá amarelo-manila; paleta do personagem: pele #5E9C7E, terno #2F2A55, veludo #D93A6A, latão #E0A63A. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 040 · ILU-NINHADA · Ninhada: ilustração

Arquivo: `ilu_ninhada.png` | 1024×1024 | Transparência: não | Anexar: `spr_rato_ficha.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Um queijo gigante cortado ao meio revela apartamentos lotados de ratinhos, com escadas, varais e janelas; dois saltam para fora. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 041 · MOL-MAGIA · Moldura de magia comum

Arquivo: `mol_magia.png` | 1024×1536 | Transparência: janela e exterior | Anexar: `mol_criatura.png`

```text
Crie uma única imagem vertical de 1024×1536: corpo vazio de uma carta de jogo que parece uma ficha de contrato em papelão grosso, objeto físico visto exatamente de frente, sem inclinação. Cantos arredondados, espessura visível na borda inferior, papel de fibra discreta. Cor da ficha: azul #5B7FE0. Topo: borda superior picotada como selo postal. Estrutura, medida em pixels a partir do canto superior esquerdo: janela da ilustração totalmente TRANSPARENTE em x 72 a 952, y 176 a 896, com bordas retas e um filete de latão fino; faixa lisa para o nome em x 208 a 952, y 40 a 168; círculo de tinteiro vazio para o custo, com 168 de diâmetro, centrado em x 116, y 116; área de texto lisa, em papel claro #F3F0E6, em x 72 a 952, y 960 a 1376; pequena aba central lisa para o tipo em y 896 a 960. Base, entre y 1376 e 1500: sem encaixes na base; um filete ondulado de tinta fecha a peça. Todas as áreas de informação ficam lisas, sem linhas nem enfeites. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz suave do alto à esquerda. Fora da carta, fundo transparente (canal alfa real), sem sombra projetada. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 042 · MOL-EQUIPAMENTO · Moldura de equipamento

Arquivo: `mol_equipamento.png` | 1024×1536 | Transparência: janela e exterior | Anexar: `mol_criatura.png`

```text
Crie uma única imagem vertical de 1024×1536: corpo vazio de uma carta de jogo que parece uma ficha de contrato em papelão grosso, objeto físico visto exatamente de frente, sem inclinação. Cantos arredondados, espessura visível na borda inferior, papel de fibra discreta. Cor da ficha: verde #4FB286. Topo: furo reforçado com barbante e etiqueta no topo à direita. Estrutura, medida em pixels a partir do canto superior esquerdo: janela da ilustração totalmente TRANSPARENTE em x 72 a 952, y 176 a 896, com bordas retas e um filete de latão fino; faixa lisa para o nome em x 208 a 952, y 40 a 168; círculo de tinteiro vazio para o custo, com 168 de diâmetro, centrado em x 116, y 116; área de texto lisa, em papel claro #F3F0E6, em x 72 a 952, y 960 a 1376; pequena aba central lisa para o tipo em y 896 a 960. Base, entre y 1376 e 1500: sem encaixes na base; duas fivelas de couro nos cantos inferiores. Todas as áreas de informação ficam lisas, sem linhas nem enfeites. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz suave do alto à esquerda. Fora da carta, fundo transparente (canal alfa real), sem sombra projetada. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 043 · VER-GUILDA · Verso das cartas do jogador

Arquivo: `ver_guilda.png` | 1024×1536 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem vertical de 1024×1536: verso de uma carta de jogo, objeto físico em papelão grosso visto exatamente de frente, com o mesmo contorno externo, cantos arredondados e espessura da imagem anexada. Desenho: papelão azul-carbono #4A4FB5, com um grande lacre de cera coral no centro mostrando um aperto de mãos entre manopla e mãozinha de goblin, barbante amarelo cruzado como pacote. Composição simétrica na vertical, forma central ocupando metade da largura, legível a 90 pixels de largura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz suave do alto à esquerda. Fora da carta, fundo transparente (canal alfa real), sem sombra projetada. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 044 · VER-RIVAL · Verso das cartas do adversário

Arquivo: `ver_rival.png` | 1024×1536 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem vertical de 1024×1536: verso de uma carta de jogo, objeto físico em papelão grosso visto exatamente de frente, com o mesmo contorno externo, cantos arredondados e espessura da imagem anexada. Desenho: papelão rosa-notificação #D93A6A escuro, com um cadeado de ferro torto no centro, duas tachinhas e um canto roído. Composição simétrica na vertical, forma central ocupando metade da largura, legível a 90 pixels de largura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz suave do alto à esquerda. Fora da carta, fundo transparente (canal alfa real), sem sombra projetada. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 045 · UI-BRASAO · Emblema da guilda, ao lado do título em texto

Arquivo: `ui_brasao.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: emblema da guilda: um aperto de mãos entre uma manopla de cavaleiro e uma mãozinha de goblin, sobre um lacre de cera coral com cinco fitas (branca, amarela, rosa, azul e verde). Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 046 · UI-MANA-CHEIA · Ponto de mana disponível

Arquivo: `ui_mana_cheia.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: tinteiro redondo de vidro cheio de tinta ciano luminosa, visto de frente, com tampa de latão. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 047 · UI-VIDA · Suporte da vida dos heróis

Arquivo: `ui_vida.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: lacre de cera coral grande e liso, com borda escorrida e centro vazio para receber um número. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 048 · UI-PROTECAO · Suporte da Fumaça

Arquivo: `ui_protecao.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: escudo pequeno feito de papel dobrado em camadas lilás, liso, centro vazio. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 049 · UI-RETRATO-GUILDA · Suporte do retrato do jogador

Arquivo: `ui_retrato_guilda.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: moldura circular vazia de madeira e latão com aba de crachá amarelo-manila embaixo; o interior do círculo é transparente. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 050 · UI-RETRATO-RIVAL · Suporte do retrato do adversário

Arquivo: `ui_retrato_rival.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: moldura circular vazia de ferro torto com papel de notificação rosa preso embaixo por uma tachinha; o interior do círculo é transparente. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 051 · UI-TURNO · Controle de turno

Arquivo: `ui_turno.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: sineta de balcão de latão grande sobre base redonda de madeira, com faixa azul-carbono lisa na base. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 052 · UI-DECK · Suporte do deck

Arquivo: `ui_deck.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: gaveta de arquivo de madeira baixa, aberta, vazia, vista em leve ângulo de cima, com puxador de latão. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 053 · UI-DESCARTE · Suporte do descarte

Arquivo: `ui_descarte.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: espeto de papel de escritório de ferro com base redonda e três folhas em branco espetadas. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 054 · UI-HISTORICO · Botão do histórico de ações

Arquivo: `ui_historico.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: livro-caixa grosso com fita marcadora e pena, fechado, capa lisa. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 055 · UI-MENU · Botão do menu

Arquivo: `ui_menu.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: molho de chaves antigas em uma argola de latão com etiqueta em branco. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 056 · UI-BOTAO · Base esticável dos botões

Arquivo: `ui_botao.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: placa horizontal de madeira pintada de azul-carbono com bordas de latão e cantos arredondados, superfície central lisa e uniforme, proporção 3:1. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 057 · UI-EQUIPAMENTO · Suporte do selo de equipamento ou campo

Arquivo: `ui_equipamento.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: etiqueta redonda de papel grosso com ilhó e barbante, centro liso e vazio. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 058 · UI-MANA-VAZIA · Ponto de mana gasto

Arquivo: `ui_mana_vazia.png` | 1024×1024 | Transparência: sim | Anexar: `ui_mana_cheia.png`

```text
Crie uma única imagem quadrada de 1024×1024: o mesmo tinteiro redondo de vidro, vazio e apagado, com uma gota seca no fundo. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 059 · ICO-ATROPELAR · Atropelar

Arquivo: `ico_atropelar.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de um casco pisando com rachaduras saindo para a frente. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 060 · ICO-ESQUIVO · Esquivo

Arquivo: `ico_esquivo.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma silhueta fantasma passando por entre dois tijolos. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 061 · ICO-INVESTIDA · Investida

Arquivo: `ico_investida.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma bota com faísca no calcanhar. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 062 · ICO-TRIBUTO · Tributo

Arquivo: `ico_tributo.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma mão entregando uma pequena chama. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 063 · ICO-AO_ENTRAR · Ao entrar

Arquivo: `ico_ao_entrar.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma porta aberta com luz saindo. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 064 · ICO-AO_MORRER · Ao morrer

Arquivo: `ico_ao_morrer.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma vela apagada com fumaça em espiral. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 065 · ICO-TIPO_CRIATURA · Tipo: criatura

Arquivo: `ico_tipo_criatura.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma pegada de pata. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 066 · ICO-TIPO_MAGIA · Tipo: magia

Arquivo: `ico_tipo_magia.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma pena com faísca na ponta. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 067 · ICO-TIPO_EQUIPAMENTO · Tipo: equipamento

Arquivo: `ico_tipo_equipamento.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma fivela de cinto. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 068 · ICO-ESPERA · Estado: aguardando para atacar

Arquivo: `ico_espera.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma ampulheta pequena com olheiras. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 069 · ICO-RECARGA · Estado: poder em recarga

Arquivo: `ico_recarga.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma mola comprimida. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.2 Lote 2: telas e recompensas do primeiro protótipo

### 070 · HER-SHINOBI-01 · Shinobi: neutro

Arquivo: `her_shinobi_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `her_cacador_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: um shinobi dramático de um clã falido, corpo inteiro, em três quartos virado para a direita. Anatomia: pessoa atlética de pernas longas e tronco curto, rosto coberto até o nariz, sobrancelhas grossas muito expressivas. Silhueta: triângulo com um cachecol absurdamente longo formando um redemoinho. Roupa: traje índigo remendado com bom gosto, ombreira de madeira laqueada lascada, faixa na cintura cheia de contas a pagar em branco. Acessórios: biombo dobrável preso às costas, que abre para fazer entradas dramáticas; cachecol coral de quatro metros; uma kunai sempre à mão. Expressão: olhar intenso com uma lágrima de vento. Pose: meio perfil, uma mão no biombo entreaberto, cachecol girando sem que haja vento. Traço que o distingue: carrega o próprio cenário: o biombo dramático. Paleta: traje #38356E, cachecol #FF6B57, laca #B23A5E, biombo #EAD9A8, pele #E0A77F. Enquadramento: figura ocupa 90% da altura, pés a 5% da base, cabeça com cerca de um terço da altura total e inteiramente dentro do terço superior, 6% de folga nas laterais. Câmera na altura do peito, sem distorção. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 071 · HER-HACKER-01 · Hacker: neutro

Arquivo: `her_hacker_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `her_cacador_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: uma pessoa hacker de pijama convocada por engano, corpo inteiro, em três quartos virado para a direita. Anatomia: pessoa baixa e mole, corpo de travesseiro, cabelo volumoso achatado de um lado, dedos muito ágeis. Silhueta: cama ambulante: edredom-capa arrastando e pantufas gigantes. Roupa: pijama de botões ciano com padrão de estrelinhas tortas, edredom xadrez amarrado como capa, máscara de dormir na testa. Acessórios: teclado de teclas de cerâmica flutuando na frente das mãos, com fios de luz; travesseiro na cintura; pantufas em forma de monstro com dentes. Expressão: um olho fechado de sono, outro aceso de ideia. Pose: flutuando de pernas cruzadas sobre o edredom, dedos nas teclas. Traço que o distingue: leva a cama junto: edredom-capa, travesseiro e pantufas-monstro. Paleta: pijama #5CC3D0, edredom #7C5BA6 e #F4BE3F, cabelo #E0568C, luz #B7F06B, pele #8E5A45. Enquadramento: figura ocupa 90% da altura, pés a 5% da base, cabeça com cerca de um terço da altura total e inteiramente dentro do terço superior, 6% de folga nas laterais. Câmera na altura do peito, sem distorção. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 072 · SPR-FIGURANTE · Figurante: sprite

Arquivo: `spr_figurante.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um figurante de teatro, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: homem magro de cabeça em forma de ovo, bigodinho pintado, pescoço longo. Silhueta: ponto de interrogação, com capa abrindo de um lado. Roupa: fantasia de soldado feita de feltro e barbante, elmo de papel dourado, meia-calça listrada. Acessórios: lança de madeira com ponta visivelmente mole; máscara de teatro na cintura; crachá amarelo-manila. Expressão: boca aberta em grito mudo e ensaiado. Pose: morte dramática antes da hora, mão na testa. Traço que o distingue: atua o tempo todo: pose de palco, luz de palco. Paleta: feltro #D93A6A, dourado #F4BE3F, meias #EDEAF2 e #5B7FE0. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 073 · SPR-MINOTAURO · Minotauro Personal: sprite

Arquivo: `spr_minotauro.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um minotauro personal trainer, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: minotauro de tronco em V gigantesco, pernas finas de touro, focinho largo, chifres curvos com anilhas de pedra encaixadas, argola no nariz. Silhueta: triângulo invertido enorme com chifres-halteres. Roupa: regata cavada coral, munhequeiras, faixa de cabeça entre os chifres, short curto. Acessórios: apito na boca, toalha no ombro, ampulheta de bronze na mão; crachá amarelo-manila esticado no peitoral. Expressão: sorriso intenso com narinas soltando vapor, olhos brilhando de incentivo. Pose: agachado em posição de disparada, um casco raspando o chão, dedo apontado para o observador. Traço que o distingue: anilhas de pedra encaixadas nos chifres e a ampulheta de treino. Paleta: pelo #8C4A3C, regata #FF7A59, pedra #9AA0B5, faixa #F4BE3F. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 074 · SPR-PATINETE · Goblin de Patinete: sprite

Arquivo: `spr_patinete.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma goblin de patinete, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: goblin adolescente magrela, orelhas presas para trás pelo vento, dentes separados. Silhueta: flecha horizontal. Roupa: jaqueta curta remendada, joelheiras de casca de noz, calça larga. Acessórios: patinete de madeira e latão com rodas de queijo curado e lanterna na frente; capacete de panela; crachá amarelo-manila. Expressão: gargalhada de olhos fechados. Pose: agachada no patinete, um pé no ar, inclinada na curva. Traço que o distingue: rodas de queijo curado e capacete de panela. Paleta: pele #7FB05A, jaqueta #EE7A9B, latão #E0A63A, panela #6C7391. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 075 · ILU-MUTIRAO · Mutirão: ilustração

Arquivo: `ilu_mutirao.png` | 1024×1024 | Transparência: não | Anexar: `spr_substituto.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Uma porta estreita da guilda se abre e dela transbordam dezenas de substitutos sem rosto, com crachás amarelos em branco, entalados e acenando. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 076 · ILU-PICO · Horário de Pico: ilustração

Arquivo: `ilu_pico.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um relógio de torre com pernas, pisando a rua cheia; trabalhadores disparam em todas as direções como projéteis, com rastros gráficos de velocidade. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 077 · PAS-REPOSICAO · Passiva Reposição

Arquivo: `pas_reposicao.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma porta giratória de madeira em miniatura com um chapéu entrando e outro saindo. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 078 · PAS-KUNAI_INATA · Passiva Sempre Tem uma Kunai

Arquivo: `pas_kunai_inata.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma manga de quimono vazia de onde saem três kunais em leque. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 079 · PAS-OVERCLOCK · Passiva Overclock

Arquivo: `pas_overclock.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um relógio de bolso em chamas com os ponteiros girando rápido demais. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 080 · TEL-MENU-BASE · Fundo do menu principal

Arquivo: `tela_menu_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: fachada da guilda ao anoitecer: prédio de taverna torto de cinco andares com puxadinhos incompatíveis, uma torre remendada, janelas acesas, porta larga aberta com luz convidativa e uma fila de criaturas esperando atendimento. Cidade em ladeira ao fundo. O terço esquerdo é céu calmo, reservado para o título e as opções. Observação: fila: silhuetas pequenas e variadas. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 081 · UI-PACOTE · Pacote de recompensa fechado

Arquivo: `ui_pacote.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: envelope-pasta volumoso amarrado com barbante e lacrado com cera, frente lisa. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 082 · UI-PROGRESSO · Marcador de progresso da run

Arquivo: `ui_progresso.png` | 1024×1024 | Transparência: sim | Anexar: `mol_criatura.png`

```text
Crie uma única imagem quadrada de 1024×1024: tachinha de latão com bandeirinha em branco. Objeto físico de interface de jogo, visto de frente, centralizado, ocupando 88% da largura, 6% de folga, silhueta limpa. Superfícies destinadas a números ou texto ficam lisas. Paleta: madeira #A8673C, latão #E0A63A, azul-carbono #4A4FB5, coral #E8503A, papel #F3F0E6, conforme o objeto. Legível a 80 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 083 · ICO-ARQ_DESCARTAVEIS · Arquétipo Descartáveis

Arquivo: `ico_arq_descartaveis.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de um chapéu sobre uma lixeirinha. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 084 · ICO-ARQ_BRUTAMONTES · Arquétipo Brutamontes

Arquivo: `ico_arq_brutamontes.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de um punho enorme com aliança. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 085 · ICO-ARQ_LIGEIROS · Arquétipo Ligeiros

Arquivo: `ico_arq_ligeiros.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de um tênis de pano com asinha. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 086 · ICO-ARQ_NEUTRA · Cartas neutras

Arquivo: `ico_arq_neutra.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma caneca de barro. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 087 · ILU-FIGURANTE · Figurante: ilustração

Arquivo: `ilu_figurante.png` | 1024×1024 | Transparência: não | Anexar: `spr_figurante.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um figurante de teatro. Cena: Palco improvisado sobre barris: ele morre teatralmente sob um único facho de luz, enquanto o primo, meio escondido atrás da cortina, espera a deixa. Aparência a manter: homem magro de cabeça em forma de ovo, bigodinho pintado, pescoço longo; roupa: fantasia de soldado feita de feltro e barbante, elmo de papel dourado, meia-calça listrada; acessórios: lança de madeira com ponta visivelmente mole; máscara de teatro na cintura; crachá amarelo-manila; paleta do personagem: feltro #D93A6A, dourado #F4BE3F, meias #EDEAF2 e #5B7FE0. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 088 · ILU-MINOTAURO · Minotauro Personal: ilustração

Arquivo: `ilu_minotauro.png` | 1024×1024 | Transparência: não | Anexar: `spr_minotauro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um minotauro personal trainer. Cena: Labirinto convertido em academia: ele corre atrás de três aventureiros exaustos, apito na boca, atravessando paredes de pedra em vez de contorná-las. Aparência a manter: minotauro de tronco em V gigantesco, pernas finas de touro, focinho largo, chifres curvos com anilhas de pedra encaixadas, argola no nariz; roupa: regata cavada coral, munhequeiras, faixa de cabeça entre os chifres, short curto; acessórios: apito na boca, toalha no ombro, ampulheta de bronze na mão; crachá amarelo-manila esticado no peitoral; paleta do personagem: pelo #8C4A3C, regata #FF7A59, pedra #9AA0B5, faixa #F4BE3F. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 089 · ILU-PATINETE · Goblin de Patinete: ilustração

Arquivo: `ilu_patinete.png` | 1024×1024 | Transparência: não | Anexar: `spr_patinete.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma goblin de patinete. Cena: Rampa de telhados: ela salta de um telhado a outro, telhas se soltando, com um gato indignado na trajetória e a cidade em degraus lá embaixo. Aparência a manter: goblin adolescente magrela, orelhas presas para trás pelo vento, dentes separados; roupa: jaqueta curta remendada, joelheiras de casca de noz, calça larga; acessórios: patinete de madeira e latão com rodas de queijo curado e lanterna na frente; capacete de panela; crachá amarelo-manila; paleta do personagem: pele #7FB05A, jaqueta #EE7A9B, latão #E0A63A, panela #6C7391. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 090 · POD-PASSO_SOMBRAS · Poder Passo das Sombras

Arquivo: `pod_passo_sombras.png` | 1024×1024 | Transparência: sim | Anexar: `her_shinobi_neutro.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma pegada de sandália feita de sombra índigo com fumaça lilás e uma faísca ciano. Objeto isolado, visto de frente, centralizado, ocupando 82% do quadro, 8% de folga. Energia e movimento na forma, no máximo quatro cores, reconhecível a 72 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 091 · POD-CTRL_V · Poder Ctrl+V

Arquivo: `pod_ctrl_v.png` | 1024×1024 | Transparência: sim | Anexar: `her_hacker_neutro.png`

```text
Crie uma única imagem quadrada de 1024×1024: dois carimbos idênticos de cerâmica, um sólido e um feito de luz verde-limão, no mesmo gesto. Objeto isolado, visto de frente, centralizado, ocupando 82% do quadro, 8% de folga. Energia e movimento na forma, no máximo quatro cores, reconhecível a 72 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 092 · TEL-MENU-FRENTE · Camada de primeiro plano do menu (parallax)

Arquivo: `tela_menu_frente.png` | 1536×1024 | Transparência: sim | Anexar: `tela_menu_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: placa de madeira em branco pendurada por correntes no alto à direita, caixote com gato dormindo no canto inferior direito, poste com lampião no canto inferior esquerdo. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Os objetos ficam só nos cantos indicados; todo o resto é transparente. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 093 · TEL-SELECAO · Fundo da seleção de protagonista

Arquivo: `tela_selecao.png` | 1536×1024 | Transparência: não | Anexar: `tela_menu_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: salão de contratação da guilda: balcão comprido visto de frente, três nichos iluminados por lampiões, lado a lado e vazios, com cortinas de cores diferentes (verde-garrafa, coral, ciano); prateleiras de arquivos e sinetas ao fundo. Observação: cada nicho ocupa um terço da largura. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 094 · TEL-MISSAO · Fundo da tela de missão

Arquivo: `tela_missao.png` | 1536×1024 | Transparência: não | Anexar: `tela_menu_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: grande quadro de avisos de cortiça e madeira em um corredor da guilda, com papéis em branco de cinco cores, barbantes, tachinhas e adagas. O centro tem um espaço largo e vazio, bem iluminado. Observação: centro livre de 60% da largura. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 095 · TEL-RECOMPENSA · Fundo das recompensas: pacotes, passivas e carta especial

Arquivo: `tela_recompensa.png` | 1536×1024 | Transparência: não | Anexar: `tela_menu_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: balcão do depósito da guilda visto de cima em ângulo: tampo de madeira gasto, com três bandejas de feltro vazias lado a lado; em volta, barbante, cera derretida, uma lamparina e a mão de uma escrivã empurrando a terceira bandeja. Observação: três bandejas vazias com espaço para cartas. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 096 · TEL-VITORIA · Fundo da vitória

Arquivo: `tela_vitoria.png` | 1536×1024 | Transparência: não | Anexar: `tela_menu_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: manhã no telhado da guilda: confete de papel picado colorido no ar, mesa improvisada com um único bolo pequeno demais, bandeirolas, cidade iluminada ao fundo. Centro superior calmo. Observação: sem pessoas; centro superior livre. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 097 · TEL-DERROTA · Fundo da derrota

Arquivo: `tela_derrota.png` | 1536×1024 | Transparência: não | Anexar: `tela_menu_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: calçada em frente à guilda sob garoa ao anoitecer: porta fechada, caixinha de papelão com pertences e um vaso de planta, lampião piscando, poça refletindo a janela acesa. Centro superior calmo. Observação: sem pessoas; centro superior livre. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.3 Lote 3: restante do Caçador e cartas neutras

### 098 · SPR-QUEBRAGALHO · Quebra-Galho: sprite

Arquivo: `spr_quebragalho.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um faz-tudo de última hora, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: boneco de galhos, corda e um balde como cabeça, dedos de graveto. Silhueta: espantalho torto. Roupa: macacão curto de estopa. Acessórios: martelo com cabo quebrado; fita enrolada no joelho; fósforo como vela no balde. Expressão: dois furos no balde e um sorriso riscado. Pose: joinha com o dedo errado. Traço que o distingue: feito, literalmente, de galhos quebrados. Paleta: galho #8A5237, balde #8C94AD, estopa #D9BE8A, fita #2C9C95. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 099 · SPR-APOSENTADO · Aventureiro Aposentado: sprite

Arquivo: `spr_aposentado.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um aventureiro aposentado, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: velho largo de barba branca em forma de travesseiro, costas curvas, antebraços enormes. Silhueta: poltrona: formas baixas e fofas. Roupa: roupão felpudo sobre cota de malha, pantufas de pele de dragão. Acessórios: machado de guerra usado como bengala; medalhas demais; caneca de chá; crachá amarelo-manila antigo e desbotado. Expressão: cochilando de um olho, o outro atento. Pose: apoiado no machado, pernas cruzadas. Traço que o distingue: pantufas de dragão com o machado-bengala. Paleta: roupão #7C5BA6, barba #EDEAF2, malha #8C94AD, pantufa #4FB286. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 100 · SPR-MOCHILEIRA · Mochileira: sprite

Arquivo: `spr_mochileira.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma mochileira, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: jovem de pernas fortes, rosto redondo, cachos volumosos. Silhueta: coluna alta: mochila com rolo, panela e lampião muito acima da cabeça. Roupa: capa de chuva amarela curta, bermuda de bolsos, meias grossas. Acessórios: mochila torre com saco de dormir, panela, lampião e um passarinho morando no topo; bússola; crachá amarelo-manila. Expressão: sorriso aberto de quem viu um atalho. Pose: passo largo, apontando para longe com um cajado. Traço que o distingue: a mochila é uma casinha em miniatura, com o passarinho de inquilino. Paleta: capa #F2C230, mochila #2C9C95, cachos #5A3245, meias #EE7A9B. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 101 · SPR-ESQUELETO_T · Esqueleto Terceirizado: sprite

Arquivo: `spr_esqueleto_t.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um esqueleto terceirizado, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: esqueleto magro de crânio grande e oval, mandíbula frouxa, ossos redondos nas pontas, um braço visivelmente de outra pessoa. Silhueta: feixe de gravetos com um balão no topo. Roupa: macacão de serviço laranja-mostarda largo, dobrado nas canelas. Acessórios: esfregão de cabo longo segurado como lança; etiqueta de transporte amarrada no dedão do pé; crachá amarelo-manila. Expressão: órbitas vazias com pontinho de luz sonolento, mandíbula torta. Pose: curvado, apoiado no esfregão. Traço que o distingue: um braço de cor e tamanho diferentes, claramente emprestado. Paleta: osso #EDE3C6, macacão #E39A35, etiqueta #EE7A9B. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 102 · SPR-NECROMANTE · Necromante do RH: sprite

Arquivo: `spr_necromante.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma necromante do setor de pessoal, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: mulher idosa e estreita, corpo em forma de sino, rosto fino de coruja, dedos compridos, cabelo cinza em rolinhos. Silhueta: sino comprido com ombreiras pontudas. Roupa: tailleur roxo de ombreiras enormes, manto fúnebre usado como xale, colar de chaves. Acessórios: arquivo-caixão portátil flutuando ao lado, com fichas que viram fumacinhas em forma de almas; óculos de meia-lua em corrente. Expressão: sorriso acolhedor com olhos calculando. Pose: uma mão convidando a sentar, a outra puxando uma alma-ficha do arquivo. Traço que o distingue: as almas têm formato de ficha cadastral com rostinho. Paleta: tailleur #7A4A9E, xale #2F2A55, almas #8FE0C0, cabelo #C9C4D6. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 103 · SPR-OGRO · Ogro da Mudança: sprite

Arquivo: `spr_ogro.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um ogro de mudança, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: ogro corcunda de costas imensas, braços até o chão, barriga redonda, cabeça pequena com um único tufo de cabelo. Silhueta: montanha de móveis com pernas. Roupa: camiseta regata listrada, cinta lombar de couro, joelheiras. Acessórios: guarda-roupa, poltrona e relógio amarrados com corda nas costas; crachá amarelo-manila no suspensório. Expressão: língua para fora, esforço concentrado e delicado. Pose: passo pesado de lado, equilibrando uma xícara num dedo. Traço que o distingue: a pilha de móveis nas costas define a silhueta. Paleta: pele #C98D5A, listras #EDEAF2 e #4FB286, móveis #8A5237. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 104 · SPR-ESCUDEIRO · Escudeiro de Aluguel: sprite

Arquivo: `spr_escudeiro.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um escudeiro de aluguel, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: adolescente franzino, sardas, pescoço curvado pelo peso, joelhos juntos. Silhueta: tartaruga: mochila imensa com duas pernas finas. Roupa: túnica curta bege, touca de lã, luvas grandes demais. Acessórios: mochila com espadas, guarda-chuva, frigideira e um elmo de reserva espetados em leque; crachá amarelo-manila. Expressão: olhar para cima pedindo permissão. Pose: oferecendo uma espada pelo cabo com as duas mãos. Traço que o distingue: o leque de armas espetadas atrás, como cauda de pavão. Paleta: túnica #E8CFA0, touca #5B7FE0, mochila #8A5237, metal #AEB7CC. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 105 · SPR-NINJA · Ninja de Aplicativo: sprite

Arquivo: `spr_ninja.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um ninja de aplicativo, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: homem esguio, cabeça coberta arredondada só com a faixa dos olhos visível, pernas longas dobradas. Silhueta: gancho pendurado, silhueta em S. Roupa: traje justo verde-azulado, colete refletor de entregador com tiras claras, sapatilhas. Acessórios: placa de ardósia mágica no pulso com luzinha pulsando; corda com gancho; bala de hortelã na mão, oferecida ao alvo; crachá amarelo-manila. Expressão: olhos simpáticos e ansiosos por aprovação. Pose: pendurado de cabeça para baixo pela corda, estendendo a bala. Traço que o distingue: colete refletor em cima de roupa furtiva. Paleta: traje #2C6E7F, refletor #F2F06B, ardósia #3A3560, luz #7FE3E0. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 106 · SPR-CAUBOI · Caubói Perdido: sprite

Arquivo: `spr_cauboi.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma caubói perdida, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: mulher de pernas arqueadas, tronco curto, rosto comprido queimado de sol, trança grossa. Silhueta: arco: pernas em ferradura sob um chapéu largo como guarda-sol. Roupa: poncho em faixas, chapéu de aba imensa caída, botas com esporas de engrenagem. Acessórios: laço de corda luminosa; mapa de cabeça para baixo no bolso; bode selado como montaria improvisada, pequeno demais para ela; crachá amarelo-manila. Expressão: olhos semicerrados mirando o lado errado. Pose: montada no bode, pés quase no chão, girando o laço. Traço que o distingue: montada num bode minúsculo, o laço forma um círculo acima dela. Paleta: poncho #E8503A, #F4BE3F e #2C9C95, chapéu #A8673C, bode #EDE3C6. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 107 · ILU-POCAO · Poção Genérica: ilustração

Arquivo: `ilu_pocao.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um frasco bojudo de vidro com líquido coral e rótulo em branco, tampado com rolha mordida, em prateleira cheia de dezenas de frascos idênticos. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 108 · ILU-SEGURO · Seguro de Vida: ilustração

Arquivo: `ilu_seguro.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma lápide com alça de maleta e guarda-chuva aberto por cima, protegida por uma redoma de luz verde; moedinhas brotam da terra como flores. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 109 · ILU-EXCLUSIVIDADE · Contrato de Exclusividade: ilustração

Arquivo: `ilu_exclusividade.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um contrato enrolado com força em volta de um braço musculoso, como braçadeira de armadura; a pena que assina é do tamanho de uma lança e solta faíscas. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 110 · ILU-CAFE · Café Duplo: ilustração

Arquivo: `ilu_cafe.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Duas xícaras de café brindando no ar com tanta força que formam uma onda; dentro da onda, um guerreiro cansado aparece e, repetido ao lado, já totalmente acordado. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 111 · ILU-BANDEIRADA · Bandeirada: ilustração

Arquivo: `ilu_bandeirada.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma bandeira quadriculada gigante sendo baixada por um braço de luva; por baixo dela passam em disparada um patinete, uma fantasma e um capanga, vistos como borrões coloridos. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 112 · PAS-EQUIPE · Passiva Equipe Completa

Arquivo: `pas_equipe.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma foto de equipe emoldurada com quatro figuras sem rosto e um lugar vazio recortado. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 113 · PAS-TAXA · Passiva Taxa de Rescisão

Arquivo: `pas_taxa.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um cofrinho em forma de caveira com moedas saltando da boca. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 114 · PAS-TREINAMENTO · Passiva Treinamento Pesado

Arquivo: `pas_treinamento.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um haltere de pedra com chifres de touro. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 115 · PAS-FRETE · Passiva Frete Expresso

Arquivo: `pas_frete.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um pacote embrulhado com asinhas e rastro de velocidade. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 116 · PAS-COLETE · Passiva Colete Reforçado

Arquivo: `pas_colete.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um colete acolchoado com placas de ferro costuradas e um coração remendado. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 117 · PAS-MOCHILA · Passiva Mochila Grande

Arquivo: `pas_mochila.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma mochila estufada além do limite, com a costura abrindo e uma carta em branco escapando. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 118 · PAS-CAFEGUILDA · Passiva Café da Guilda

Arquivo: `pas_cafeguilda.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma caneca de barro lascada com vapor em forma de coruja acordada. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 119 · MOL-CAMPO · Moldura de magia de campo

Arquivo: `mol_campo.png` | 1024×1536 | Transparência: janela e exterior | Anexar: `mol_criatura.png`

```text
Crie uma única imagem vertical de 1024×1536: corpo vazio de uma carta de jogo que parece uma ficha de contrato em papelão grosso, objeto físico visto exatamente de frente, sem inclinação. Cantos arredondados, espessura visível na borda inferior, papel de fibra discreta. Cor da ficha: rosa #EE7A9B. Topo: topo em faixa larga dobrada, como cartaz pregado por duas tachinhas. Estrutura, medida em pixels a partir do canto superior esquerdo: janela da ilustração totalmente TRANSPARENTE em x 72 a 952, y 176 a 896, com bordas retas e um filete de latão fino; faixa lisa para o nome em x 208 a 952, y 40 a 168; círculo de tinteiro vazio para o custo, com 168 de diâmetro, centrado em x 116, y 116; área de texto lisa, em papel claro #F3F0E6, em x 72 a 952, y 960 a 1376; pequena aba central lisa para o tipo em y 896 a 960. Base, entre y 1376 e 1500: um encaixe central na base em forma de ampulheta deitada, liso e vazio. Todas as áreas de informação ficam lisas, sem linhas nem enfeites. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz suave do alto à esquerda. Fora da carta, fundo transparente (canal alfa real), sem sombra projetada. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 120 · ICO-MALDICAO · Estado: maldição

Arquivo: `ico_maldicao.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de um lacre roxo rachado com um olho. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 121 · ILU-APOSENTADO · Aventureiro Aposentado: ilustração

Arquivo: `ilu_aposentado.png` | 1024×1024 | Transparência: não | Anexar: `spr_aposentado.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um aventureiro aposentado. Cena: Poltrona ao lado da lareira da guilda: ele cochila enquanto, sem abrir os olhos, segura com uma mão a espada de um ladrão atônito. Aparência a manter: velho largo de barba branca em forma de travesseiro, costas curvas, antebraços enormes; roupa: roupão felpudo sobre cota de malha, pantufas de pele de dragão; acessórios: machado de guerra usado como bengala; medalhas demais; caneca de chá; crachá amarelo-manila antigo e desbotado; paleta do personagem: roupão #7C5BA6, barba #EDEAF2, malha #8C94AD, pantufa #4FB286. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 122 · ILU-MOCHILEIRA · Mochileira: ilustração

Arquivo: `ilu_mochileira.png` | 1024×1024 | Transparência: não | Anexar: `spr_mochileira.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma mochileira. Cena: Crista de montanha: ela divide sopa da panelinha com um troll sentado do tamanho do morro, os dois olhando a vista. Aparência a manter: jovem de pernas fortes, rosto redondo, cachos volumosos; roupa: capa de chuva amarela curta, bermuda de bolsos, meias grossas; acessórios: mochila torre com saco de dormir, panela, lampião e um passarinho morando no topo; bússola; crachá amarelo-manila; paleta do personagem: capa #F2C230, mochila #2C9C95, cachos #5A3245, meias #EE7A9B. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 123 · ILU-ESQUELETO_T · Esqueleto Terceirizado: ilustração

Arquivo: `ilu_esqueleto_t.png` | 1024×1024 | Transparência: não | Anexar: `spr_esqueleto_t.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um esqueleto terceirizado. Cena: Depósito da agência: ele sai de uma caixa de transporte aberta, cheia de palha, montando o próprio braço, com outras caixas iguais empilhadas atrás. Aparência a manter: esqueleto magro de crânio grande e oval, mandíbula frouxa, ossos redondos nas pontas, um braço visivelmente de outra pessoa; roupa: macacão de serviço laranja-mostarda largo, dobrado nas canelas; acessórios: esfregão de cabo longo segurado como lança; etiqueta de transporte amarrada no dedão do pé; crachá amarelo-manila; paleta do personagem: osso #EDE3C6, macacão #E39A35, etiqueta #EE7A9B. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 124 · ILU-NECROMANTE · Necromante do RH: ilustração

Arquivo: `ilu_necromante.png` | 1024×1024 | Transparência: não | Anexar: `spr_necromante.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma necromante do setor de pessoal. Cena: Escritório em cripta: ela atende um esqueleto recém-desenterrado, sentado do outro lado da mesa, ainda com terra nos ombros. Gavetas-túmulo cobrem a parede. Aparência a manter: mulher idosa e estreita, corpo em forma de sino, rosto fino de coruja, dedos compridos, cabelo cinza em rolinhos; roupa: tailleur roxo de ombreiras enormes, manto fúnebre usado como xale, colar de chaves; acessórios: arquivo-caixão portátil flutuando ao lado, com fichas que viram fumacinhas em forma de almas; óculos de meia-lua em corrente; paleta do personagem: tailleur #7A4A9E, xale #2F2A55, almas #8FE0C0, cabelo #C9C4D6. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 125 · ILU-OGRO · Ogro da Mudança: ilustração

Arquivo: `ilu_ogro.png` | 1024×1024 | Transparência: não | Anexar: `spr_ogro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um ogro de mudança. Cena: Escadaria estreita: ele desce entalado com um piano-órgão nas costas, abrindo a parede com os ombros, protegendo um vasinho de flor na palma da mão. Aparência a manter: ogro corcunda de costas imensas, braços até o chão, barriga redonda, cabeça pequena com um único tufo de cabelo; roupa: camiseta regata listrada, cinta lombar de couro, joelheiras; acessórios: guarda-roupa, poltrona e relógio amarrados com corda nas costas; crachá amarelo-manila no suspensório; paleta do personagem: pele #C98D5A, listras #EDEAF2 e #4FB286, móveis #8A5237. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 126 · ILU-ESCUDEIRO · Escudeiro de Aluguel: ilustração

Arquivo: `ilu_escudeiro.png` | 1024×1024 | Transparência: não | Anexar: `spr_escudeiro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um escudeiro de aluguel. Cena: Campo de batalha ao entardecer: ele tropeça, a mochila se abre e as armas voam em arco direto para as mãos de uma figura heroica em silhueta. Aparência a manter: adolescente franzino, sardas, pescoço curvado pelo peso, joelhos juntos; roupa: túnica curta bege, touca de lã, luvas grandes demais; acessórios: mochila com espadas, guarda-chuva, frigideira e um elmo de reserva espetados em leque; crachá amarelo-manila; paleta do personagem: túnica #E8CFA0, touca #5B7FE0, mochila #8A5237, metal #AEB7CC. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 127 · ILU-NINJA · Ninja de Aplicativo: ilustração

Arquivo: `ilu_ninja.png` | 1024×1024 | Transparência: não | Anexar: `spr_ninja.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um ninja de aplicativo. Cena: Quarto de um nobre à noite: ele desce do teto pela corda, dedo nos lábios, e deixa uma bala de cortesia no travesseiro antes do serviço. Aparência a manter: homem esguio, cabeça coberta arredondada só com a faixa dos olhos visível, pernas longas dobradas; roupa: traje justo verde-azulado, colete refletor de entregador com tiras claras, sapatilhas; acessórios: placa de ardósia mágica no pulso com luzinha pulsando; corda com gancho; bala de hortelã na mão, oferecida ao alvo; crachá amarelo-manila; paleta do personagem: traje #2C6E7F, refletor #F2F06B, ardósia #3A3560, luz #7FE3E0. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 128 · ILU-CAUBOI · Caubói Perdido: ilustração

Arquivo: `ilu_cauboi.png` | 1024×1024 | Transparência: não | Anexar: `spr_cauboi.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma caubói perdida. Cena: Planície de neve: ela galopa no bode com total confiança na direção contrária à placa de estrada, laçando um carneiro-montanhês furioso. Aparência a manter: mulher de pernas arqueadas, tronco curto, rosto comprido queimado de sol, trança grossa; roupa: poncho em faixas, chapéu de aba imensa caída, botas com esporas de engrenagem; acessórios: laço de corda luminosa; mapa de cabeça para baixo no bolso; bode selado como montaria improvisada, pequeno demais para ela; crachá amarelo-manila; paleta do personagem: poncho #E8503A, #F4BE3F e #2C9C95, chapéu #A8673C, bode #EDE3C6. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.4 Lote 4: Shinobi

### 129 · HER-SHINOBI-02 · Shinobi: levando dano

Arquivo: `her_shinobi_dano.png` | 1024×1536 | Transparência: sim | Anexar: `her_shinobi_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Shinobi (um shinobi dramático de um clã falido) levando dano. Mude apenas expressão e pose: cachecol enrolado no rosto, uma sobrancelha indignada, biombo rasgado. Mantenha rosto, proporções, roupas e cores: anatomia: pessoa atlética de pernas longas e tronco curto, rosto coberto até o nariz, sobrancelhas grossas muito expressivas; roupa: traje índigo remendado com bom gosto, ombreira de madeira laqueada lascada, faixa na cintura cheia de contas a pagar em branco; acessórios: biombo dobrável preso às costas, que abre para fazer entradas dramáticas; cachecol coral de quatro metros; uma kunai sempre à mão; paleta: traje #38356E, cachecol #FF6B57, laca #B23A5E, biombo #EAD9A8, pele #E0A77F. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência, 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 130 · HER-SHINOBI-03 · Shinobi: usando o poder heroico

Arquivo: `her_shinobi_poder.png` | 1024×1536 | Transparência: sim | Anexar: `her_shinobi_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Shinobi (um shinobi dramático de um clã falido) usando o poder heroico. Mude apenas expressão e pose: olhos brilhando em ciano, corpo meio dissolvido em fumaça lilás, kunai à frente. Mantenha rosto, proporções, roupas e cores: anatomia: pessoa atlética de pernas longas e tronco curto, rosto coberto até o nariz, sobrancelhas grossas muito expressivas; roupa: traje índigo remendado com bom gosto, ombreira de madeira laqueada lascada, faixa na cintura cheia de contas a pagar em branco; acessórios: biombo dobrável preso às costas, que abre para fazer entradas dramáticas; cachecol coral de quatro metros; uma kunai sempre à mão; paleta: traje #38356E, cachecol #FF6B57, laca #B23A5E, biombo #EAD9A8, pele #E0A77F. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência, 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 131 · HER-SHINOBI-04 · Shinobi: derrotado

Arquivo: `her_shinobi_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `her_shinobi_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Shinobi (um shinobi dramático de um clã falido) derrotado. Mude apenas expressão e pose: enrolado no cachecol como cobertor, de joelhos, mão dramática na direção da luz. Mantenha rosto, proporções, roupas e cores: anatomia: pessoa atlética de pernas longas e tronco curto, rosto coberto até o nariz, sobrancelhas grossas muito expressivas; roupa: traje índigo remendado com bom gosto, ombreira de madeira laqueada lascada, faixa na cintura cheia de contas a pagar em branco; acessórios: biombo dobrável preso às costas, que abre para fazer entradas dramáticas; cachecol coral de quatro metros; uma kunai sempre à mão; paleta: traje #38356E, cachecol #FF6B57, laca #B23A5E, biombo #EAD9A8, pele #E0A77F. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência (na pose sentada ou caída, ela pode descer até a metade da imagem), 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 132 · SPR-CLONE_FICHA · Clone de Amostra: sprite

Arquivo: `spr_clone_ficha.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um clone de amostra, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: miniatura de ninja em proporção de chaveiro, cabeça enorme, fumaça no lugar dos pés. Silhueta: cogumelo de fumaça. Roupa: traje índigo simples, cachecol curto. Acessórios: laço de presente nas costas; etiqueta de promoção em branco na orelha. Expressão: piscadela de propaganda. Pose: apresentando a si mesmo com as duas mãos. Traço que o distingue: embalado para presente. Paleta: traje #4A47A0, laço #F4BE3F, fumaça #B9B3CC. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 133 · SPR-APRENDIZ · Aprendiz do Clã: sprite

Arquivo: `spr_aprendiz.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma aprendiz do clã, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: menina humana de uns vinte anos, baixa e robusta, coque alto torto, bochechas largas. Silhueta: peão: base larga, topo pontudo. Roupa: quimono de treino branco remendado com tecido de cortina, faixa comprida demais dando três voltas. Acessórios: balde de madeira na cabeça como equilíbrio de treino; espada de bambu rachada e colada; crachá amarelo-manila de papel. Expressão: concentração feroz, língua no canto da boca. Pose: em uma perna só, equilibrando o balde sem derramar. Traço que o distingue: o balde equilibrado e a faixa de três voltas. Paleta: quimono #EDEAF2, remendo #EE7A9B, faixa #4A4FB5, bambu #C9B458. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 134 · SPR-FERREIRA · Ferreira Aposentada: sprite

Arquivo: `spr_ferreira.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma ferreira aposentada, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: senhora pequena com antebraços gigantes, rosto enrugado em forma de noz, cabelo prateado preso com pinça de forja. Silhueta: caranguejo: corpo pequeno, braços enormes. Roupa: avental de couro queimado sobre casaquinho de tricô florido, óculos de proteção na testa. Acessórios: martelo de forja numa mão e novelo de arame em brasa na outra, tricotando metal; crachá amarelo-manila de papel. Expressão: olhar por cima, desaprovando o seu serviço. Pose: braços abertos, martelo descansando no ombro. Traço que o distingue: tricota metal em brasa como se fosse lã. Paleta: avental #6B4038, tricô #F0A3B5, brasa #FF8A3D, cabelo #C9C4D6. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 135 · SPR-CLONE_MALFEITO · Clone Malfeito: sprite

Arquivo: `spr_clone_malfeito.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um clone malfeito de ninja, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: figura humanoide de proporções erradas: um olho mais alto, um braço longo e outro curto, pés trocados, contorno levemente derretido. Silhueta: espelho torto do Shinobi, assimétrico. Roupa: traje de ninja índigo com botões do lado errado, cachecol costurado ao contrário. Acessórios: espada segurada pela lâmina; fiapos de fumaça escapando das costuras; crachá amarelo-manila de papel colado de ponta-cabeça. Expressão: sorriso largo, fora do lugar. Pose: tentativa fiel de pose heroica, com o peso na perna errada. Traço que o distingue: todos os pares do corpo estão trocados. Paleta: traje #3D3A78, cachecol #E8503A, fumaça #B9B3CC, pele #E3B08C. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 136 · SPR-SAPO_BUROCRATA · Sapo Burocrata: sprite

Arquivo: `spr_sapo_burocrata.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um sapo burocrata invocado, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: sapo enorme e achatado, papada dupla, boca larguíssima, dedos com almofadas. Silhueta: almofada gigante com dois olhos no topo. Roupa: colete xadrez, protetores de manga, gravata-borboleta. Acessórios: almofada de carimbo onde ele mesmo pisa, deixando pegadas de tinta; lupa; língua segurando uma pasta; crachá amarelo-manila de papel. Expressão: pálpebras a meio mastro, tédio absoluto. Pose: sentado, carimbando o chão com a pata. Traço que o distingue: carimba com a própria pata e arquiva com a língua. Paleta: pele #6FA56B, papada #E9D98F, colete #7C5BA6, tinta #4A4FB5. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 137 · SPR-DISCIPULO · Discípulo Empolgado: sprite

Arquivo: `spr_discipulo.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um discípulo empolgado, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: rapaz magro de cabelo espetado como chama, braços com faixas soltas, cotovelos pontudos. Silhueta: fogo de artifício: tudo aponta para fora. Roupa: quimono sem mangas chamuscado, sandálias desamarradas. Acessórios: livro de técnicas aberto na primeira página, preso ao cinto; punhos com chama de verdade que ele ainda não percebeu; crachá amarelo-manila de papel. Expressão: grito de alegria, sobrancelhas pegando fogo. Pose: soco para o alto, saltando. Traço que o distingue: o cabelo e a chama têm o mesmo desenho. Paleta: quimono #F08A2E, faixas #EDEAF2, chama #FFD34D, cabelo #3D3A78. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 138 · SPR-RAPOSA · Raposa de Recados: sprite

Arquivo: `spr_raposa.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma raposa mensageira, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: raposa bípede esguia, focinho longo, três caudas em leque, patas pretas como luvas. Silhueta: S elegante com leque de caudas. Roupa: coletinho de carteiro, boné mole, lenço. Acessórios: bolsa de cartas atravessada; carta lacrada entre os dentes; cada cauda segura um envelope; crachá amarelo-manila de papel. Expressão: sorriso de canto, olho de quem já sabe. Pose: meia corrida na ponta das patas, olhando para trás. Traço que o distingue: as três caudas funcionam como mãos de carteiro. Paleta: pelo #E9793A, barriga #F6E6C8, colete #2C6E7F, envelopes #EDEAF2. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 139 · SPR-AFIADOR · Afiador Ambulante: sprite

Arquivo: `spr_afiador.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um afiador ambulante, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: homem baixinho de pernas musculosas, barriga pontuda, bigode em forma de lâmina, nariz de batata. Silhueta: roda dentada: círculo grande com um homem em cima. Roupa: camisa de mangas arregaçadas, colete com dezenas de tesouras, boina. Acessórios: monociclo de madeira que gira uma pedra de amolar; flauta de Pã no pescoço; crachá amarelo-manila de papel. Expressão: assobio com uma sobrancelha levantada. Pose: pedalando no lugar, encostando uma faca na pedra com chuva de faíscas. Traço que o distingue: o monociclo que é a própria pedra de amolar. Paleta: madeira #A8673C, colete #4FB286, faíscas #FFD34D, boina #D93A6A. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 140 · SPR-COSPLAY · Samurai de Cosplay: sprite

Arquivo: `spr_cosplay.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma samurai de fantasia caseira, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: mulher corpulenta de rosto redondo, óculos grossos sob o elmo, braços curtos. Silhueta: pinheiro: placas em camadas abrindo para baixo. Roupa: armadura samurai de papelão, fita e tampas de panela, com pontas dobradas pela chuva; elmo com meia-lua de cartolina. Acessórios: espada de madeira pintada; rolo de fita no pulso; pistola de cola antiga no cinto; crachá amarelo-manila de papel. Expressão: seriedade absoluta, óculos embaçados. Pose: pose de guarda perfeita, uma ombreira caindo. Traço que o distingue: as ondulações do papelão aparecem nas bordas das placas. Paleta: papelão #C99A5E, placas #D93A6A e #F4BE3F, cordões #4A4FB5. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 141 · SPR-GATO_SOMBRA · Gato das Sombras: sprite

Arquivo: `spr_gato_sombra.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um gato feito de sombra, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: gato comprido e líquido, sem detalhes internos, bordas que escorrem, olhos grandes amarelos, orelhas muito altas. Silhueta: ponto de exclamação: corpo que escorre a partir de duas orelhas. Roupa: sem roupa, apenas uma coleira fina com sininho sem badalo. Acessórios: xícara equilibrada na ponta da cauda, prestes a cair; crachá amarelo-manila de papel preso na coleira. Expressão: olhar fixo de quem vai derrubar. Pose: metade do corpo saindo de uma poça de sombra, pata sobre a xícara. Traço que o distingue: é a única criatura quase sem linha interna: forma chapada com olhos. Paleta: corpo #3A3166 com borda #7C6BC4, olhos #F2E45C, coleira #EE7A9B. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 142 · SPR-ASSASSINA · Assassina de Agenda Cheia: sprite

Arquivo: `spr_assassina.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma assassina de agenda cheia, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: mulher alta em forma de agulha, pernas longas, cabelo liso em corte reto, mãos ágeis. Silhueta: compasso: linhas retas e pontas. Roupa: sobretudo índigo cinturado, luvas, gola alta. Acessórios: agenda gigante com marcadores coloridos usada como escudo; quatro adagas presas entre os dedos como canetas; ampulhetas no cinto; crachá amarelo-manila de papel. Expressão: sobrancelha erguida conferindo o horário. Pose: passo largo sem olhar para o alvo, lançando uma adaga por cima do ombro. Traço que o distingue: as adagas entre os dedos parecem canetas. Paleta: casaco #38356E, marcadores #F4BE3F #EE7A9B #4FB286, cabelo #D8D3E3. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 143 · ILU-BOMBA_FUMACA · Bomba de Fumaça: ilustração

Arquivo: `ilu_bomba_fumaca.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma bolinha de argila estourando em fumaça lilás que forma, por acidente, a silhueta de uma plateia aplaudindo; uma sandália fica para trás. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 144 · ILU-SHURIKEN · Shuriken: ilustração

Arquivo: `ilu_shuriken.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma estrela de metal gira e corta em sequência uma folha, uma vela e a ponta de um bigode; o trajeto aparece como uma única fita gráfica. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 145 · ILU-TUTORIAL · Tutorial de Técnica Secreta: ilustração

Arquivo: `ilu_tutorial.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma placa de ardósia encantada apoiada em uma pedra mostra um mestre em miniatura fazendo um golpe; diante dela, uma mão enfaixada tenta copiar o gesto e a parede atrás já explodiu. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 146 · ILU-GRITO · Gritar o Nome do Golpe: ilustração

Arquivo: `ilu_grito.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma boca enorme aberta em grito, vista de frente; o som sai como ondas sólidas em forma de dragão que empurram a lâmina de uma espada para a frente. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 147 · ILU-FITA · Fita Isolante: ilustração

Arquivo: `ilu_fita.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma espada partida em cinco pedaços, remendada com voltas e mais voltas de fita verde-azulada, brilhando como relíquia sagrada sobre um altar. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 148 · ILU-BIGORNA · Bigorna Portátil: ilustração

Arquivo: `ilu_bigorna.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma bigorna com alça de mala e rodinhas esmagadas afundando no chão de pedra; martelos menores orbitam ao redor em faíscas. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 149 · ILU-SUMICO · Sumiço Dramático: ilustração

Arquivo: `ilu_sumico.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma mesa de jantar posta, cadeira ainda girando, um rombo com a forma exata de um ninja na parede e uma conta em branco flutuando na fumaça. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 150 · ILU-MAQUINA_FUMACA · Máquina de Fumaça: ilustração

Arquivo: `ilu_maquina_fumaca.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma engenhoca de latão com fole e corneta soltando fumaça lilás em um palco vazio; refletores de vela recortam o chão. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 151 · ARM-KUNAI · Kunai: objeto

Arquivo: `arma_kunai.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma kunai de ferro simples com anel no cabo, enfaixada com fita coral. Objeto isolado, em diagonal, cabo embaixo à esquerda e ponta no alto à direita, ocupando 85% da diagonal, 6% de folga, nada cortado. Câmera frontal, sem perspectiva forte. Legível a 120 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 152 · ARM-ESPADA_USADA · Espada de Segunda Mão: objeto

Arquivo: `arma_espada_usada.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma espada larga de segunda mão, lâmina cheia de dentes e soldas, cabo com três couros diferentes e etiqueta em branco pendurada. Objeto isolado, em diagonal, cabo embaixo à esquerda e ponta no alto à direita, ocupando 85% da diagonal, 6% de folga, nada cortado. Câmera frontal, sem perspectiva forte. Legível a 120 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 153 · ARM-KATANA · Katana da Família: objeto

Arquivo: `arma_katana.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma katana elegante de lâmina curva impecável, cabo índigo com losangos coral, guarda redonda dourada com uma fita de prestação em branco amarrada. Objeto isolado, em diagonal, cabo embaixo à esquerda e ponta no alto à direita, ocupando 85% da diagonal, 6% de folga, nada cortado. Câmera frontal, sem perspectiva forte. Legível a 120 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 154 · ARM-MARTELO · Martelo de Obra: objeto

Arquivo: `arma_martelo.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma marreta de obra com cabeça de pedra bruta e cabo de madeira torto, faixas de couro. Objeto isolado, em diagonal, cabo embaixo à esquerda e ponta no alto à direita, ocupando 85% da diagonal, 6% de folga, nada cortado. Câmera frontal, sem perspectiva forte. Legível a 120 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 155 · ARM-ADAGA · Adaga Discreta: objeto

Arquivo: `arma_adaga.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma adaga fina escondida no cabo de um guarda-chuva índigo fechado, lâmina meio para fora. Objeto isolado, em diagonal, cabo embaixo à esquerda e ponta no alto à direita, ocupando 85% da diagonal, 6% de folga, nada cortado. Câmera frontal, sem perspectiva forte. Legível a 120 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 156 · PAS-BAINHA · Passiva Bainha Reforçada

Arquivo: `pas_bainha.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma bainha de espada laqueada com cintas e fivelas em excesso. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 157 · PAS-KUNAI_PREMIUM · Passiva Kunai Premium

Arquivo: `pas_kunai_premium.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma kunai dourada sobre almofada de veludo. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 158 · PAS-CORTINA · Passiva Entrada Triunfal

Arquivo: `pas_cortina.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: duas cortinas de teatro se abrindo com fumaça lilás no meio. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 159 · PAS-JURAMENTO · Passiva Juramento do Clã

Arquivo: `pas_juramento.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um pergaminho em branco selado por uma impressão digital de tinta, atravessado por uma pequena lâmina. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 160 · MOL-ARMA · Moldura de arma

Arquivo: `mol_arma.png` | 1024×1536 | Transparência: janela e exterior | Anexar: `mol_criatura.png`

```text
Crie uma única imagem vertical de 1024×1536: corpo vazio de uma carta de jogo que parece uma ficha de contrato em papelão grosso, objeto físico visto exatamente de frente, sem inclinação. Cantos arredondados, espessura visível na borda inferior, papel de fibra discreta. Cor da ficha: lilás-clara #D8D3E3. Topo: cantoneiras de aço nos quatro cantos, com rebites. Estrutura, medida em pixels a partir do canto superior esquerdo: janela da ilustração totalmente TRANSPARENTE em x 72 a 952, y 176 a 896, com bordas retas e um filete de latão fino; faixa lisa para o nome em x 208 a 952, y 40 a 168; círculo de tinteiro vazio para o custo, com 168 de diâmetro, centrado em x 116, y 116; área de texto lisa, em papel claro #F3F0E6, em x 72 a 952, y 960 a 1376; pequena aba central lisa para o tipo em y 896 a 960. Base, entre y 1376 e 1500: dois encaixes na base: um losango de latão à esquerda e um escudo de aço à direita, lisos e vazios. Todas as áreas de informação ficam lisas, sem linhas nem enfeites. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz suave do alto à esquerda. Fora da carta, fundo transparente (canal alfa real), sem sombra projetada. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 161 · ICO-OFERENDA · Oferenda

Arquivo: `ico_oferenda.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma tigela com uma lâmina subindo dela. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 162 · ICO-EM_CAMPO · Em campo

Arquivo: `ico_em_campo.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma bandeirinha fincada em um montinho. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 163 · ICO-FUMACA · Fumaça

Arquivo: `ico_fumaca.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma nuvem lilás em caracol. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 164 · ICO-TIPO_CAMPO · Tipo: magia de campo

Arquivo: `ico_tipo_campo.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma ampulheta sobre um pedaço de chão. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 165 · ICO-TIPO_ARMA · Tipo: arma

Arquivo: `ico_tipo_arma.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de duas lâminas cruzadas. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 166 · ICO-ARQ_GOLPE · Arquétipo Golpe Único

Arquivo: `ico_arq_golpe.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma lâmina com um único risco de luz. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 167 · ICO-ARQ_FORJA · Arquétipo Forja

Arquivo: `ico_arq_forja.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de um martelo sobre bigorna. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 168 · ICO-ARQ_SOMBRAS · Arquétipo Sombras

Arquivo: `ico_arq_sombras.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de dois olhos em uma sombra. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 169 · ILU-APRENDIZ · Aprendiz do Clã: ilustração

Arquivo: `ilu_aprendiz.png` | 1024×1024 | Transparência: não | Anexar: `spr_aprendiz.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma aprendiz do clã. Cena: Dojo com goteiras: ela apara cada goteira com a espada de bambu e o balde, em um exercício que resolveu duas questões ao mesmo tempo. Aparência a manter: menina humana de uns vinte anos, baixa e robusta, coque alto torto, bochechas largas; roupa: quimono de treino branco remendado com tecido de cortina, faixa comprida demais dando três voltas; acessórios: balde de madeira na cabeça como equilíbrio de treino; espada de bambu rachada e colada; crachá amarelo-manila de papel; paleta do personagem: quimono #EDEAF2, remendo #EE7A9B, faixa #4A4FB5, bambu #C9B458. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 170 · ILU-FERREIRA · Ferreira Aposentada: ilustração

Arquivo: `ilu_ferreira.png` | 1024×1024 | Transparência: não | Anexar: `spr_ferreira.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma ferreira aposentada. Cena: Forja em dia de folga: sentada em cadeira de balanço, ela tricota uma cota de malha incandescente enquanto corrige com o martelo a lâmina que alguém deixou torta. Aparência a manter: senhora pequena com antebraços gigantes, rosto enrugado em forma de noz, cabelo prateado preso com pinça de forja; roupa: avental de couro queimado sobre casaquinho de tricô florido, óculos de proteção na testa; acessórios: martelo de forja numa mão e novelo de arame em brasa na outra, tricotando metal; crachá amarelo-manila de papel; paleta do personagem: avental #6B4038, tricô #F0A3B5, brasa #FF8A3D, cabelo #C9C4D6. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 171 · ILU-CLONE_MALFEITO · Clone Malfeito: ilustração

Arquivo: `ilu_clone_malfeito.png` | 1024×1024 | Transparência: não | Anexar: `spr_clone_malfeito.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um clone malfeito de ninja. Cena: Camarim com espelho: o original, visto de costas, se olha no espelho e quem devolve o olhar é o clone, orgulhoso, acenando fora de sincronia. Aparência a manter: figura humanoide de proporções erradas: um olho mais alto, um braço longo e outro curto, pés trocados, contorno levemente derretido; roupa: traje de ninja índigo com botões do lado errado, cachecol costurado ao contrário; acessórios: espada segurada pela lâmina; fiapos de fumaça escapando das costuras; crachá amarelo-manila de papel colado de ponta-cabeça; paleta do personagem: traje #3D3A78, cachecol #E8503A, fumaça #B9B3CC, pele #E3B08C. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 172 · ILU-SAPO_BUROCRATA · Sapo Burocrata: ilustração

Arquivo: `ilu_sapo_burocrata.png` | 1024×1024 | Transparência: não | Anexar: `spr_sapo_burocrata.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um sapo burocrata invocado. Cena: Salão de invocação cheio de fumaça dramática: no círculo mágico, em vez de uma fera, ele aparece já atrás de uma escrivaninha, com uma plaquinha em branco e uma fila formada. Aparência a manter: sapo enorme e achatado, papada dupla, boca larguíssima, dedos com almofadas; roupa: colete xadrez, protetores de manga, gravata-borboleta; acessórios: almofada de carimbo onde ele mesmo pisa, deixando pegadas de tinta; lupa; língua segurando uma pasta; crachá amarelo-manila de papel; paleta do personagem: pele #6FA56B, papada #E9D98F, colete #7C5BA6, tinta #4A4FB5. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 173 · ILU-DISCIPULO · Discípulo Empolgado: ilustração

Arquivo: `ilu_discipulo.png` | 1024×1024 | Transparência: não | Anexar: `spr_discipulo.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um discípulo empolgado. Cena: Pátio do dojo: ele executa um golpe espetacular e incendeia o varal inteiro de quimonos dos colegas, que correm com baldes ao fundo. Aparência a manter: rapaz magro de cabelo espetado como chama, braços com faixas soltas, cotovelos pontudos; roupa: quimono sem mangas chamuscado, sandálias desamarradas; acessórios: livro de técnicas aberto na primeira página, preso ao cinto; punhos com chama de verdade que ele ainda não percebeu; crachá amarelo-manila de papel; paleta do personagem: quimono #F08A2E, faixas #EDEAF2, chama #FFD34D, cabelo #3D3A78. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 174 · ILU-RAPOSA · Raposa de Recados: ilustração

Arquivo: `ilu_raposa.png` | 1024×1024 | Transparência: não | Anexar: `spr_raposa.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma raposa mensageira. Cena: Ponte de corda sob lua cheia: ela corre abrindo uma carta contra a luz para espiar o conteúdo, enquanto as caudas entregam outras três a mãos fora do quadro. Aparência a manter: raposa bípede esguia, focinho longo, três caudas em leque, patas pretas como luvas; roupa: coletinho de carteiro, boné mole, lenço; acessórios: bolsa de cartas atravessada; carta lacrada entre os dentes; cada cauda segura um envelope; crachá amarelo-manila de papel; paleta do personagem: pelo #E9793A, barriga #F6E6C8, colete #2C6E7F, envelopes #EDEAF2. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 175 · ILU-AFIADOR · Afiador Ambulante: ilustração

Arquivo: `ilu_afiador.png` | 1024×1024 | Transparência: não | Anexar: `spr_afiador.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um afiador ambulante. Cena: Rua de vila: ele passa pedalando, faíscas em arco, e atrás dele tudo está cortado: a rédea, a cerca, a barba de um senhor surpreso. Aparência a manter: homem baixinho de pernas musculosas, barriga pontuda, bigode em forma de lâmina, nariz de batata; roupa: camisa de mangas arregaçadas, colete com dezenas de tesouras, boina; acessórios: monociclo de madeira que gira uma pedra de amolar; flauta de Pã no pescoço; crachá amarelo-manila de papel; paleta do personagem: madeira #A8673C, colete #4FB286, faíscas #FFD34D, boina #D93A6A. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 176 · ILU-COSPLAY · Samurai de Cosplay: ilustração

Arquivo: `ilu_cosplay.png` | 1024×1024 | Transparência: não | Anexar: `spr_cosplay.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma samurai de fantasia caseira. Cena: Desfiladeiro ao pôr do sol: um exército inteiro recua diante da pose dela, sem notar a etiqueta de caixa no verso da armadura. Aparência a manter: mulher corpulenta de rosto redondo, óculos grossos sob o elmo, braços curtos; roupa: armadura samurai de papelão, fita e tampas de panela, com pontas dobradas pela chuva; elmo com meia-lua de cartolina; acessórios: espada de madeira pintada; rolo de fita no pulso; pistola de cola antiga no cinto; crachá amarelo-manila de papel; paleta do personagem: papelão #C99A5E, placas #D93A6A e #F4BE3F, cordões #4A4FB5. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 177 · ILU-GATO_SOMBRA · Gato das Sombras: ilustração

Arquivo: `ilu_gato_sombra.png` | 1024×1024 | Transparência: não | Anexar: `spr_gato_sombra.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um gato feito de sombra. Cena: Estante de relíquias ancestrais: a sombra de um vaso tem orelhas e uma pata que empurra o vaso real para fora da prateleira. Aparência a manter: gato comprido e líquido, sem detalhes internos, bordas que escorrem, olhos grandes amarelos, orelhas muito altas; roupa: sem roupa, apenas uma coleira fina com sininho sem badalo; acessórios: xícara equilibrada na ponta da cauda, prestes a cair; crachá amarelo-manila de papel preso na coleira; paleta do personagem: corpo #3A3166 com borda #7C6BC4, olhos #F2E45C, coleira #EE7A9B. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 178 · ILU-ASSASSINA · Assassina de Agenda Cheia: ilustração

Arquivo: `ilu_assassina.png` | 1024×1024 | Transparência: não | Anexar: `spr_assassina.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma assassina de agenda cheia. Cena: Banquete nobre: ela cruza o salão riscando um item da agenda; atrás dela, três candelabros caem exatamente ao mesmo tempo. Aparência a manter: mulher alta em forma de agulha, pernas longas, cabelo liso em corte reto, mãos ágeis; roupa: sobretudo índigo cinturado, luvas, gola alta; acessórios: agenda gigante com marcadores coloridos usada como escudo; quatro adagas presas entre os dedos como canetas; ampulhetas no cinto; crachá amarelo-manila de papel; paleta do personagem: casaco #38356E, marcadores #F4BE3F #EE7A9B #4FB286, cabelo #D8D3E3. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 179 · ILU-KUNAI · Kunai: ilustração

Arquivo: `ilu_kunai.png` | 1024×1024 | Transparência: não | Anexar: `arma_kunai.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada, usando exatamente o objeto dela como foco. Cena: Uma kunai simples de ferro com anel e fita coral, em primeiro plano, enquanto outras iguais caem de uma manga vazia ao fundo. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de lilás-aço #AEB7CC no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 180 · ILU-ESPADA_USADA · Espada de Segunda Mão: ilustração

Arquivo: `ilu_espada_usada.png` | 1024×1024 | Transparência: não | Anexar: `arma_espada_usada.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada, usando exatamente o objeto dela como foco. Cena: Uma espada larga cheia de dentes e remendos, cravada numa banca de brechó entre um bule e um candelabro, com etiqueta em branco balançando. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de lilás-aço #AEB7CC no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 181 · ILU-KATANA · Katana da Família: ilustração

Arquivo: `ilu_katana.png` | 1024×1024 | Transparência: não | Anexar: `arma_katana.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada, usando exatamente o objeto dela como foco. Cena: Uma katana impecável em suporte laqueado; atrás, sete retratos de família olham torto para doze moedinhas alinhadas. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de lilás-aço #AEB7CC no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 182 · ILU-CLONES_OFERTA · Clones em Oferta: ilustração

Arquivo: `ilu_clones_oferta.png` | 1024×1024 | Transparência: não | Anexar: `spr_clone_ficha.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Uma banca de feira com ninjas idênticos em miniatura, embalados em pares com laço amarelo; um deles tenta sair da embalagem. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 183 · ILU-MARTELO · Martelo de Obra: ilustração

Arquivo: `ilu_martelo.png` | 1024×1024 | Transparência: não | Anexar: `arma_martelo.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada, usando exatamente o objeto dela como foco. Cena: Uma marreta enorme de cabeça de pedra apoiada numa cerca de vizinhos, com teia de aranha e um passarinho morando no cabo. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de lilás-aço #AEB7CC no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 184 · ILU-ADAGA · Adaga Discreta: ilustração

Arquivo: `ilu_adaga.png` | 1024×1024 | Transparência: não | Anexar: `arma_adaga.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada, usando exatamente o objeto dela como foco. Cena: Uma adaga fina saindo de dentro do cabo de um guarda-chuva fechado, em um porta-guarda-chuvas elegante, com uma gota de chuva refletindo a lâmina. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de lilás-aço #AEB7CC no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.5 Lote 5: Hacker

### 185 · HER-HACKER-02 · Hacker: levando dano

Arquivo: `her_hacker_dano.png` | 1024×1536 | Transparência: sim | Anexar: `her_hacker_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Hacker (uma pessoa hacker de pijama convocada por engano) levando dano. Mude apenas expressão e pose: teclas voando, cabelo arrepiado, acordando de vez. Mantenha rosto, proporções, roupas e cores: anatomia: pessoa baixa e mole, corpo de travesseiro, cabelo volumoso achatado de um lado, dedos muito ágeis; roupa: pijama de botões ciano com padrão de estrelinhas tortas, edredom xadrez amarrado como capa, máscara de dormir na testa; acessórios: teclado de teclas de cerâmica flutuando na frente das mãos, com fios de luz; travesseiro na cintura; pantufas em forma de monstro com dentes; paleta: pijama #5CC3D0, edredom #7C5BA6 e #F4BE3F, cabelo #E0568C, luz #B7F06B, pele #8E5A45. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência, 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 186 · HER-HACKER-03 · Hacker: usando o poder heroico

Arquivo: `her_hacker_poder.png` | 1024×1536 | Transparência: sim | Anexar: `her_hacker_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Hacker (uma pessoa hacker de pijama convocada por engano) usando o poder heroico. Mude apenas expressão e pose: os dois olhos bem abertos em verde-limão, seis mãos de luz digitando ao redor. Mantenha rosto, proporções, roupas e cores: anatomia: pessoa baixa e mole, corpo de travesseiro, cabelo volumoso achatado de um lado, dedos muito ágeis; roupa: pijama de botões ciano com padrão de estrelinhas tortas, edredom xadrez amarrado como capa, máscara de dormir na testa; acessórios: teclado de teclas de cerâmica flutuando na frente das mãos, com fios de luz; travesseiro na cintura; pantufas em forma de monstro com dentes; paleta: pijama #5CC3D0, edredom #7C5BA6 e #F4BE3F, cabelo #E0568C, luz #B7F06B, pele #8E5A45. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência, 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 187 · HER-HACKER-04 · Hacker: derrotado

Arquivo: `her_hacker_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `her_hacker_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Hacker (uma pessoa hacker de pijama convocada por engano) derrotado. Mude apenas expressão e pose: dormindo de bruços sobre o teclado apagado, pantufas caídas. Mantenha rosto, proporções, roupas e cores: anatomia: pessoa baixa e mole, corpo de travesseiro, cabelo volumoso achatado de um lado, dedos muito ágeis; roupa: pijama de botões ciano com padrão de estrelinhas tortas, edredom xadrez amarrado como capa, máscara de dormir na testa; acessórios: teclado de teclas de cerâmica flutuando na frente das mãos, com fios de luz; travesseiro na cintura; pantufas em forma de monstro com dentes; paleta: pijama #5CC3D0, edredom #7C5BA6 e #F4BE3F, cabelo #E0568C, luz #B7F06B, pele #8E5A45. Enquadramento: a cabeça fica no terço superior, no mesmo tamanho da referência (na pose sentada ou caída, ela pode descer até a metade da imagem), 6% de folga em todos os lados. Câmera na altura do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 188 · SPR-POPUP_FICHA · Pop-up: sprite

Arquivo: `spr_popup_ficha.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma janelinha intrometida, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: janela de madeira com venezianas que fazem de boca, duas pernas finas correndo, braços curtos. Silhueta: quadrado com pernas. Roupa: moldura pintada com enfeites de feira. Acessórios: duas maçanetas idênticas em cantos opostos, uma falsa; bandeirolas. Expressão: olhos no vidro, sorriso de venezianas. Pose: pulando na frente, braços abertos. Traço que o distingue: as duas maçanetas iguais, uma falsa. Paleta: moldura #EE5F93, vidro #7FC3E6, bandeirolas #F4BE3F. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 189 · SPR-FOLHA_FICHA · Folha Amassada: sprite

Arquivo: `spr_folha_ficha.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma folha de papel amassada viva, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: folha amassada em forma de bichinho de quatro patas, orelhas de dobra. Silhueta: origami que deu errado. Roupa: sem roupa, manchas de tinta. Acessórios: um clipe de latão como rabo. Expressão: olhinhos bravos nas dobras. Pose: arrepiada como gato. Traço que o distingue: cada dobra é um músculo. Paleta: papel #F3F0E6, dobras #C9C4D6, tinta #3FB6C9. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 190 · SPR-ASPIRADOR · Robô Aspirador: sprite

Arquivo: `spr_aspirador.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um pequeno golem aspirador, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: disco baixo de cerâmica e latão, quatro patinhas de caranguejo sob a borda, um olho central redondo de vidro. Silhueta: moeda deitada com um periscópio. Roupa: carcaça de cerâmica esmaltada com rachaduras coladas em ouro. Acessórios: escovas laterais de cerdas; saquinho de pó inflado como bochecha; mapinha rabiscado saindo por trás; selo de registro amarelo-manila. Expressão: olho semicerrado, desconfiado. Pose: avançando de lado, engolindo uma moeda. Traço que o distingue: tem patas de caranguejo e um olho só, nunca rodas nem plástico. Paleta: cerâmica #EDEAF2, latão #E0A63A, olho #7FE3E0, saquinho #EE7A9B. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 191 · SPR-DRONE · Drone de Café: sprite

Arquivo: `spr_drone.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um autômato voador que serve café, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: bule bojudo de cobre com quatro hélices de libélula, dois olhinhos de válvula, bracinhos de mola. Silhueta: besouro redondo com quatro asas em X. Roupa: avental minúsculo de garçom amarrado no bojo. Acessórios: bandeja com três xícaras em equilíbrio impossível; vapor saindo do bico; selo de registro amarelo-manila. Expressão: olhos arregalados de cafeína, tremendo. Pose: pairando inclinado, derramando um fio de café. Traço que o distingue: o corpo é um bule, o bico é o nariz. Paleta: cobre #C8703C, hélices #A9D8E6, avental #EDEAF2, vapor #D8D3E3. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 192 · SPR-SUPORTE · Suporte Técnico: sprite

Arquivo: `spr_suporte.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um atendente de suporte técnico, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: homem de cabeça alongada, ombros caídos, corpo de saco de dormir, barba rala. Silhueta: gota: tudo escorre para baixo. Roupa: cardigã verde esticado, manto de mago como cachecol, pantufas. Acessórios: fones feitos de conchas com fio espiral ligado a um cristal; caneca térmica de cerâmica; molho de chaves e varinhas; selo de registro amarelo-manila. Expressão: olheiras históricas, sorriso profissional. Pose: girado numa banqueta, um dedo erguido pedindo um momento. Traço que o distingue: fones de concha com fio espiral. Paleta: cardigã #4FB286, conchas #F0A3B5, manto #3D3A78, cristal #7FE3E0. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 193 · SPR-MARKETING · Goblin do Marketing: sprite

Arquivo: `spr_marketing.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma goblin de marketing, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: goblin de cabeça larga, orelhas com muitos brincos, sorriso que ocupa metade do rosto, mãos expressivas. Silhueta: megafone: tudo abre para um lado. Roupa: blazer rosa de ombros largos, camisa estampada, sapatos pontudos. Acessórios: corneta de latão; rolo de cartazes em branco debaixo do braço; balde de cola; selo de registro amarelo-manila. Expressão: olhos de cifrão sugeridos pelo brilho, sorriso colossal. Pose: inclinada na sua direção, corneta em punho. Traço que o distingue: o sorriso mais largo do jogo. Paleta: pele #A3BF4F, blazer #EE5F93, corneta #E0A63A, camisa #2C9C95. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 194 · SPR-CHATBOT · Chatbot Sarcástico: sprite

Arquivo: `spr_chatbot.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um busto falante sarcástico, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: cabeça de gesso sobre pedestal com rodinhas de madeira, boca articulada, sobrancelhas móveis de metal, uma rachadura elegante. Silhueta: vaso com rosto. Roupa: coroa de louros torta, gola de renda. Acessórios: balão de fala de vidro soprado, vazio, saindo da boca e crescendo; selo de registro amarelo-manila no pedestal. Expressão: uma sobrancelha no teto, boca torta. Pose: virado de perfil, olhando de canto. Traço que o distingue: o balão de fala é um objeto físico de vidro. Paleta: gesso #E6E1EC, louro #4FB286, vidro #7FC3E6, rodas #A8673C. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 195 · SPR-ENTREGADOR · Drone Desgovernado: sprite

Arquivo: `spr_entregador.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma máquina voadora desgovernada, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: baú com asas de lona remendadas, hélice traseira torta, pernas de garça penduradas, dois faróis vesgos. Silhueta: galinha em queda livre. Roupa: cintas de couro e adesivos de carga em branco. Acessórios: pacotes caindo da tampa aberta; leme quebrado amarrado com meia; selo de registro amarelo-manila. Expressão: faróis vesgos em pânico. Pose: de lado, girando, soltando pacotes como bombas. Traço que o distingue: asas de lona e pernas de garça num baú. Paleta: baú #A8673C, lona #F2C230 e #EDEAF2, faróis #FFD34D, fumaça #6C7391. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 196 · SPR-IMPRESSORA · Impressora Possuída: sprite

Arquivo: `spr_impressora.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma impressora possuída, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: prensa de madeira e ferro com boca de rolos dentados, quatro pés de garra, chifres de alavanca, língua de papel comprida. Silhueta: sapo-prensa: larga embaixo, chifres em cima. Roupa: tinta escorrendo como baba, correntes de contenção soltas. Acessórios: folhas amassadas voando; bandeja lateral como orelha; vela apagada em cima; selo de registro amarelo-manila rasgado. Expressão: olhos vermelhos nos rolos, mandíbula de papel atolado. Pose: empinada nas patas traseiras, cuspindo folha. Traço que o distingue: a língua é uma folha contínua. Paleta: madeira #7A4636, ferro #5A5F7D, brasa #E8503A, tinta #3FB6C9. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 197 · SPR-SERVIDOR · Servidor do Porão: sprite

Arquivo: `spr_servidor.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um golem servidor de porão, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: armário-golem de pedra e gavetas, tronco cúbico, braços de cano, pernas curtas, cabeça embutida. Silhueta: fogão antigo: cubo com chaminé. Roupa: manta de crochê nas costas, meias secando penduradas nos canos. Acessórios: dezenas de gavetinhas com luzes; chaminé soltando calor; gatos dormindo em cima; selo de registro amarelo-manila. Expressão: dois olhos quentes nas gavetas de cima, sorriso de grade. Pose: sentado, abraçando os joelhos, ocupando o quadro. Traço que o distingue: gavetas com luz no lugar de músculos. Paleta: pedra #7B7FA3, luzes #FFB347 e #7FE3E0, crochê #EE7A9B. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 198 · SPR-GOLPISTA · Príncipe Golpista: sprite

Arquivo: `spr_golpista.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um príncipe golpista, sprite de corpo inteiro para jogo, em três quartos virado para a direita. Anatomia: homem alto de cintura fina, queixo de ator, cachos perfeitos, mãos cheias de anéis falsos. Silhueta: pavão: manto aberto em leque. Roupa: manto real com forro de papelão, faixa de medalhas pintadas, meias trocadas à vista. Acessórios: coroa presa por elástico; baú de tesouro com fundo falso; lenço para lágrimas; selo de registro amarelo-manila falsificado, torto. Expressão: uma lágrima perfeita e um sorriso escondido. Pose: reverência teatral, mão estendida pedindo, outra atrás das costas com um saquinho de moedas. Traço que o distingue: visto de lado, o luxo é cenografia de papelão. Paleta: manto #7A3E9D, dourado #F4BE3F, forro #C99A5E, lenço #EDEAF2. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 199 · ILU-PING · Ping: ilustração

Arquivo: `ilu_ping.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma bolinha de luz verde-limão bate no elmo de uma armadura e faz ondas circulares; o elmo vibra e o visor abre, sem ninguém dentro. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 200 · ILU-SCRIPT · Script Pronto: ilustração

Arquivo: `ilu_script.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um pergaminho amassado que se desenrola sozinho e anda sobre dobras como lagarta, deixando runas geométricas abstratas acesas no caminho. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 201 · ILU-RAM · Baixar Mais RAM: ilustração

Arquivo: `ilu_ram.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um carneiro com chifres de cristal desce do céu numa rede de luz, como encomenda, pousando em cima de um cérebro de barro com prateleiras. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 202 · ILU-SOBRECARGA · Sobrecarga: ilustração

Arquivo: `ilu_sobrecarga.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Sete cordas de luz enfiadas em um único buraco de parede, que incha e brilha; o raio que escapa tem a forma de uma enguia furiosa. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 203 · ILU-FIREWALL · Firewall: ilustração

Arquivo: `ilu_firewall.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um muro de tijolos em chamas com braços cruzados e cara de porteiro, bloqueando uma ponte; flechas viram cinzas na frente dele. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 204 · ILU-CORRENTE · Corrente da Vovó: ilustração

Arquivo: `ilu_corrente.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma avó fantasma de tricô envia uma corrente de elos de envelope que se multiplica, enrola um cavaleiro e já segue para o próximo. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 205 · ILU-RESPONDER · Responder a Todos: ilustração

Arquivo: `ilu_responder.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um pombo dispara de uma torre e se multiplica em centenas, e todos acertam a cabeça de todo mundo na praça ao mesmo tempo, com cartas em branco. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 206 · ILU-NEWSLETTER · Newsletter Eterna: ilustração

Arquivo: `ilu_newsletter.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma cascata infinita de jornais em branco sai de um cano e enche um quarto até o teto; uma mão com caneta tenta alcançar uma alavanca. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 207 · ILU-ATUALIZACAO · Atualização Forçada: ilustração

Arquivo: `ilu_atualizacao.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um cavaleiro congelado no meio de um golpe, com um anel de luz girando sobre a cabeça, enquanto peças novas de armadura se encaixam sozinhas no corpo. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 208 · ILU-PENDRIVE · Pendrive Achado no Chão: ilustração

Arquivo: `ilu_pendrive.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um pequeno amuleto metálico com olhinho desconfiado brilha numa poça da calçada; a sombra dele tem dentes e tentáculos. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 209 · ILU-SEQUESTRO · Sequestro de Dados: ilustração

Arquivo: `ilu_sequestro.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma espada presa dentro de um cubo de cristal violeta com cadeado de caveira; o dono, do lado de fora, oferece uma roda de queijo. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 210 · ILU-TELAAZUL · Tela Azul: ilustração

Arquivo: `ilu_telaazul.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um monstro enorme congelado como vitral azul liso, estilhaçando em cacos retangulares; os olhos são duas ampulhetas paradas. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 211 · ILU-MINERACAO · Mineração Escondida: ilustração

Arquivo: `ilu_mineracao.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Corte do subsolo de um castelo: toupeiras de capacete com lampião picam os alicerces e tiram cristais verdes, enquanto as torres acima ficam tortas. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 212 · PAS-TURBINADO · Passiva Cooler de Gelo

Arquivo: `pas_turbinado.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um bloco de gelo com um ventilador de latão congelado dentro. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 213 · PAS-MADRUGADA · Passiva Modo Madrugada

Arquivo: `pas_madrugada.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma lua com olheiras segurando uma vela. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 214 · PAS-BACKUP · Passiva Backup na Nuvem

Arquivo: `pas_backup.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma nuvem de porcelana com gavetinha e um pergaminho guardado. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 215 · PAS-RESIDENCIAL · Passiva Antivírus Vencido

Arquivo: `pas_residencial.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um escudo de madeira com curativo, teia de aranha e pose heroica. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 216 · ICO-ARQ_SPAM · Arquétipo Spam

Arquivo: `ico_arq_spam.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de três envelopes voando. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 217 · ICO-ARQ_BOTS · Arquétipo Bots

Arquivo: `ico_arq_bots.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de uma cabecinha de cerâmica com um olho. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 218 · ICO-ARQ_MALWARE · Arquétipo Malware

Arquivo: `ico_arq_malware.png` | 1024×1024 | Transparência: sim | Anexar: `ui_brasao.png`

```text
Crie uma única imagem quadrada de 1024×1024: ícone de um besouro com cadeado nas costas. Desenho tipo carimbo: forma única, compacta e cheia, em índigo-tinta #241C3B com no máximo dois recortes internos em papel #F3F0E6 e um acento em manila #F4BE3F, borda externa clara de 24 pixels em #F3F0E6 para leitura sobre qualquer fundo. Vista frontal, sem perspectiva, sem sombra, centralizado, ocupando 84% do quadro. Precisa ser reconhecível a 24 pixels. Contornos orgânicos com leve irregularidade de carimbo feito à mão. PNG com fundo totalmente transparente (canal alfa real) fora da borda clara. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 219 · ILU-ASPIRADOR · Robô Aspirador: ilustração

Arquivo: `ilu_aspirador.png` | 1024×1024 | Transparência: não | Anexar: `spr_aspirador.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um pequeno golem aspirador. Cena: Salão do trono vazio à noite: ele varre em espiral perfeita, e o desenho limpo no chão revela a planta secreta do castelo. Aparência a manter: disco baixo de cerâmica e latão, quatro patinhas de caranguejo sob a borda, um olho central redondo de vidro; roupa: carcaça de cerâmica esmaltada com rachaduras coladas em ouro; acessórios: escovas laterais de cerdas; saquinho de pó inflado como bochecha; mapinha rabiscado saindo por trás; selo de registro amarelo-manila; paleta do personagem: cerâmica #EDEAF2, latão #E0A63A, olho #7FE3E0, saquinho #EE7A9B. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 220 · ILU-DRONE · Drone de Café: ilustração

Arquivo: `ilu_drone.png` | 1024×1024 | Transparência: não | Anexar: `spr_drone.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um autômato voador que serve café. Cena: Trincheira ao amanhecer: ele passa entre flechas servindo xícaras a soldados dos dois lados, que param de lutar para segurar o pires. Aparência a manter: bule bojudo de cobre com quatro hélices de libélula, dois olhinhos de válvula, bracinhos de mola; roupa: avental minúsculo de garçom amarrado no bojo; acessórios: bandeja com três xícaras em equilíbrio impossível; vapor saindo do bico; selo de registro amarelo-manila; paleta do personagem: cobre #C8703C, hélices #A9D8E6, avental #EDEAF2, vapor #D8D3E3. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 221 · ILU-SUPORTE · Suporte Técnico: ilustração

Arquivo: `ilu_suporte.png` | 1024×1024 | Transparência: não | Anexar: `spr_suporte.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um atendente de suporte técnico. Cena: Caverna de dragão: ele aponta com calma para um ponto atrás da orelha do dragão engasgado, que solta fumacinha triste e obedece. Aparência a manter: homem de cabeça alongada, ombros caídos, corpo de saco de dormir, barba rala; roupa: cardigã verde esticado, manto de mago como cachecol, pantufas; acessórios: fones feitos de conchas com fio espiral ligado a um cristal; caneca térmica de cerâmica; molho de chaves e varinhas; selo de registro amarelo-manila; paleta do personagem: cardigã #4FB286, conchas #F0A3B5, manto #3D3A78, cristal #7FE3E0. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 222 · ILU-MARKETING · Goblin do Marketing: ilustração

Arquivo: `ilu_marketing.png` | 1024×1024 | Transparência: não | Anexar: `spr_marketing.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma goblin de marketing. Cena: Praça ao meio-dia: ela cola um cartaz em branco nas costas de um cavaleiro que não percebeu, e dezenas de cartazes iguais já cobrem estátuas, cavalos e nuvens de balão. Aparência a manter: goblin de cabeça larga, orelhas com muitos brincos, sorriso que ocupa metade do rosto, mãos expressivas; roupa: blazer rosa de ombros largos, camisa estampada, sapatos pontudos; acessórios: corneta de latão; rolo de cartazes em branco debaixo do braço; balde de cola; selo de registro amarelo-manila; paleta do personagem: pele #A3BF4F, blazer #EE5F93, corneta #E0A63A, camisa #2C9C95. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 223 · ILU-CHATBOT · Chatbot Sarcástico: ilustração

Arquivo: `ilu_chatbot.png` | 1024×1024 | Transparência: não | Anexar: `spr_chatbot.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um busto falante sarcástico. Cena: Biblioteca: três sábios discutem com ele, e os balões de vidro já ocupam a sala inteira, espremendo os sábios contra as estantes. Aparência a manter: cabeça de gesso sobre pedestal com rodinhas de madeira, boca articulada, sobrancelhas móveis de metal, uma rachadura elegante; roupa: coroa de louros torta, gola de renda; acessórios: balão de fala de vidro soprado, vazio, saindo da boca e crescendo; selo de registro amarelo-manila no pedestal; paleta do personagem: gesso #E6E1EC, louro #4FB286, vidro #7FC3E6, rodas #A8673C. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 224 · ILU-ENTREGADOR · Drone Desgovernado: ilustração

Arquivo: `ilu_entregador.png` | 1024×1024 | Transparência: não | Anexar: `spr_entregador.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma máquina voadora desgovernada. Cena: Fachada de prédio medieval: ele entra por uma janela e sai por outra, com cortinas, um varal e um morador de banheira presos a ele. Aparência a manter: baú com asas de lona remendadas, hélice traseira torta, pernas de garça penduradas, dois faróis vesgos; roupa: cintas de couro e adesivos de carga em branco; acessórios: pacotes caindo da tampa aberta; leme quebrado amarrado com meia; selo de registro amarelo-manila; paleta do personagem: baú #A8673C, lona #F2C230 e #EDEAF2, faróis #FFD34D, fumaça #6C7391. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 225 · ILU-IMPRESSORA · Impressora Possuída: ilustração

Arquivo: `ilu_impressora.png` | 1024×1024 | Transparência: não | Anexar: `spr_impressora.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com uma impressora possuída. Cena: Exorcismo no escritório: um clérigo com aspersório é soterrado por papel enquanto dois atendentes seguram a prensa pelas alavancas-chifre. Aparência a manter: prensa de madeira e ferro com boca de rolos dentados, quatro pés de garra, chifres de alavanca, língua de papel comprida; roupa: tinta escorrendo como baba, correntes de contenção soltas; acessórios: folhas amassadas voando; bandeja lateral como orelha; vela apagada em cima; selo de registro amarelo-manila rasgado; paleta do personagem: madeira #7A4636, ferro #5A5F7D, brasa #E8503A, tinta #3FB6C9. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 226 · ILU-SERVIDOR · Servidor do Porão: ilustração

Arquivo: `ilu_servidor.png` | 1024×1024 | Transparência: não | Anexar: `spr_servidor.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um golem servidor de porão. Cena: Porão no inverno: os membros da guilda dormem amontoados junto a ele, encostados nas gavetas mornas, enquanto a neve cobre a janelinha. Aparência a manter: armário-golem de pedra e gavetas, tronco cúbico, braços de cano, pernas curtas, cabeça embutida; roupa: manta de crochê nas costas, meias secando penduradas nos canos; acessórios: dezenas de gavetinhas com luzes; chaminé soltando calor; gatos dormindo em cima; selo de registro amarelo-manila; paleta do personagem: pedra #7B7FA3, luzes #FFB347 e #7FE3E0, crochê #EE7A9B. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 227 · ILU-GOLPISTA · Príncipe Golpista: ilustração

Arquivo: `ilu_golpista.png` | 1024×1024 | Transparência: não | Anexar: `spr_golpista.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única ilustração quadrada de 1024×1024 com um príncipe golpista. Cena: Varanda de palácio que é só fachada apoiada em ripas: ele recebe moedas de uma fila comovida, enquanto um ajudante segura o cenário por trás. Aparência a manter: homem alto de cintura fina, queixo de ator, cachos perfeitos, mãos cheias de anéis falsos; roupa: manto real com forro de papelão, faixa de medalhas pintadas, meias trocadas à vista; acessórios: coroa presa por elástico; baú de tesouro com fundo falso; lenço para lágrimas; selo de registro amarelo-manila falsificado, torto; paleta do personagem: manto #7A3E9D, dourado #F4BE3F, forro #C99A5E, lenço #EDEAF2. Enquadramento: plano médio dinâmico, personagem principal com 60% a 75% da altura, rosto acima do centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, com três planos simples e menos contraste que o personagem. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 228 · ILU-POPUP · Anúncio Pop-up: ilustração

Arquivo: `ilu_popup.png` | 1024×1024 | Transparência: não | Anexar: `spr_popup_ficha.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Dezenas de janelinhas de madeira se abrem no ar na frente de um aventureiro, tapando a visão; de cada uma sai uma mão oferecendo um prêmio diferente. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.6 Lote 6: inimigos das rodadas 1 e 2

### 229 · CHE-LOBO-01 · Lobo Solitário: neutro

Arquivo: `che_lobo_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: um lobo solitário morador de um condomínio medieval, corpo inteiro, em três quartos virado para a esquerda. Anatomia: lobo bípede alto e magro, ombros caídos, franja cobrindo um olho, focinho longo. Silhueta: meia-lua curvada com alaúde. Roupa: roupão aberto, cachecol comprido, calça de pijama. Acessórios: alaúde com cordas arrebentadas; caneca de chá; notificação rosa de barulho pregada no roupão, em branco. Expressão: melancolia profunda, focinho para cima. Pose: sentado na beira de um telhado, uma pata no peito, prestes a uivar. Traço que o distingue: o alaúde quebrado e a franja. Paleta: pelo #59608F, franja #2F2A55, roupão #C4553B, chá #E9D98F. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 230 · CHE-SLIME-01 · Slime de Esgoto: neutro

Arquivo: `che_slime_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: um slime gigantesco que entope o esgoto real, corpo inteiro, em três quartos virado para a esquerda. Anatomia: onda de slime com rosto largo, muitos braços pequenos, corpo que sobe de um cano. Silhueta: fonte transbordando. Roupa: cortina de chuveiro como capa, grade de bueiro como coroa. Acessórios: lustre, armadura, dentadura e retrato emoldurado sem rosto boiando dentro; notificação rosa encharcada, em branco. Expressão: sorriso anfitrião, olhos em alturas diferentes. Pose: emergindo do cano, abrindo os braços como quem recebe visita. Traço que o distingue: um inventário do castelo visível por dentro. Paleta: corpo #4FA96A, fundo #2C6E6A, luz #C6F27A, grade #6C7391. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 231 · CHE-GOBLINS-01 · Bando de Goblins: neutro

Arquivo: `che_goblins_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: um bando de goblins devedores empilhados em um só casaco, corpo inteiro, em três quartos virado para a esquerda. Anatomia: quatro goblins de tamanhos diferentes empilhados nos ombros uns dos outros dentro de um sobretudo longo. Silhueta: poste torto com braços demais. Roupa: sobretudo de cobrador roubado, chapéu-coco, bigode falso caindo. Acessórios: braços extras saindo por botões errados, cada um roubando algo; mala de moedas; notificação rosa espetada numa faca, em branco. Expressão: o de cima finge respeitabilidade, os de baixo espiam pelos botões. Pose: apresentação formal, inclinando perigosamente para um lado. Traço que o distingue: quatro goblins fingindo ser um senhor. Paleta: peles #8FB04C, #6F9A48 e #B5C96A, casaco #7A5A86, bigode #C8703C. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 232 · CHE-ESQUELETOS-01 · Esqueletos do Cemitério: neutro

Arquivo: `che_esqueletos_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: o anfitrião esqueleto de uma festa eterna no cemitério, corpo inteiro, em três quartos virado para a esquerda. Anatomia: esqueleto alto de ombros largos, crânio com topete de osso, cintura finíssima. Silhueta: candelabro: braços abertos com velas. Roupa: fraque roxo puído com lantejoulas, faixa de anfitrião, luvas brancas. Acessórios: taça que derrama através das costelas; velas acesas nos ombros; sanfona de costelas; notificação rosa usada como guardanapo, em branco. Expressão: sorriso permanente e olhos em chama ciano. Pose: braços abertos dando boas-vindas, uma perna cruzada. Traço que o distingue: candelabro vivo: velas nos ombros. Paleta: osso #F0E2C0, fraque #7A3E9D, chama #7FE3E0, lantejoula #F4BE3F. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 233 · CHE-COGUMELO-01 · Cogumelo Tóxico: neutro

Arquivo: `che_cogumelo_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: um cogumelo soberano que tomou uma horta, corpo inteiro, em três quartos virado para a esquerda. Anatomia: cogumelo alto de chapéu em camadas como saia de bailarina, tronco feminino curvo, braços de micélio finos. Silhueta: lustre invertido em camadas. Roupa: vestido de lamelas, luvas de jardineira, colar de alho. Acessórios: regador que solta esporos; tesoura de poda; legumes hipnotizados ao redor; notificação rosa brotando cogumelinhos, em branco. Expressão: pálpebras baixas, sorriso sereno. Pose: regando algo fora do quadro, dedo mínimo erguido. Traço que o distingue: o chapéu em camadas de saia. Paleta: chapéu #C04A86 e #F2A65A, tronco #EBDCCB, esporos #F2F06B, luvas #4F8A4B. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 234 · SPR-GOSMA_FICHA · Gotinha: sprite

Arquivo: `spr_gosma_ficha.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma gotinha de slime, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: gota do tamanho de um punho com dois olhos e um pezinho. Silhueta: gota. Roupa: sem roupa. Acessórios: um botão perdido boiando dentro. Expressão: sorriso de bebê. Pose: pulinho, deformada pelo salto. Traço que o distingue: o botão boiando dentro. Paleta: corpo #9BD65A, brilho #DDF59B, botão #EE7A9B. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 235 · SPR-FILHOTE · Filhote: sprite

Arquivo: `spr_filhote.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um filhote de lobo, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: filhote de cabeça enorme, patas grandes demais, uma orelha dobrada. Silhueta: coração de ponta-cabeça. Roupa: sem roupa, focinho sujo de lama. Acessórios: chinelo roubado na boca. Expressão: olhos brilhantes, rosnado ridículo. Pose: traseiro para cima, brincando de atacar. Traço que o distingue: o chinelo do vizinho. Paleta: pelo #B9BFD6, barriga #EDEAF2, chinelo #EE7A9B. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 236 · SPR-LOBOCINZA · Lobo Cinzento: sprite

Arquivo: `spr_lobocinza.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um lobo cinzento, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: lobo magro de pelo em tufos triangulares, peito profundo, pernas longas. Silhueta: serrote: dorso dentado. Roupa: cachecol de lã puído. Acessórios: cadeado arrebentado pendurado no pescoço. Expressão: olhar baixo de quem calcula. Pose: caminhada de aproximação, cabeça baixa. Traço que o distingue: o dorso em dentes de serra. Paleta: pelo #7F88A8, sombra #4C4F78, cachecol #E39A35. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 237 · SPR-LOBOVELOZ · Lobo Veloz: sprite

Arquivo: `spr_loboveloz.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um lobo veloz, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: lobo galgo comprido, cintura mínima, pernas de agulha, focinho fino. Silhueta: raio horizontal. Roupa: faixas nas patas, óculos de vento. Acessórios: folhas e papéis arrastados pelo deslocamento. Expressão: dentes à mostra, orelhas coladas. Pose: corrida plena, quatro patas no ar. Traço que o distingue: a silhueta em forma de raio. Paleta: pelo #A7B4D9, faixas #F2C230, óculos #2C6E7F. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 238 · SPR-GOSMINHA · Gosminha: sprite

Arquivo: `spr_gosminha.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma gosminha de cano, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: meia esfera baixa e translúcida com dois olhos em alturas diferentes. Silhueta: bolha. Roupa: tampinha de ralo como chapéu. Acessórios: patinho de madeira meio engolido. Expressão: olhar vago, boca pequena. Pose: escorrendo por cima de um cano. Traço que o distingue: a tampinha de ralo. Paleta: corpo #7CC65A, tampa #8C94AD, patinho #F2C230. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 239 · SPR-SLIMEMEDIO · Slime Médio: sprite

Arquivo: `spr_slimemedio.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um slime médio, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: corpo em forma de sino com dois braços grossos, um segundo rostinho nascendo na barriga. Silhueta: sino com duas cabeças. Roupa: cano de cobre atravessado como cinto. Acessórios: bota, relógio e peixe de espinha boiando dentro. Expressão: rosto de cima calmo, rosto da barriga animado. Pose: acenando com os dois braços. Traço que o distingue: o segundo rosto já formado, pronto para sair. Paleta: corpo #55B06B, segundo rosto #B7E86B, cobre #C8703C. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 240 · SPR-SLIMEGORDO · Slime Gordo: sprite

Arquivo: `spr_slimegordo.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um slime enorme e entalado, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: massa larguíssima transbordando para os lados, três papadas, olhos miúdos. Silhueta: almofada que ocupa toda a largura. Roupa: tampa de bueiro como boina. Acessórios: banheira, roda de carroça e placa em branco engolidas. Expressão: sorriso de quem almoçou. Pose: esparramado, uma mão na barriga. Traço que o distingue: os objetos grandes engolidos são legíveis por dentro. Paleta: corpo #3E9A7A, luz #9BE0A0, ferro #5A5F7D. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 241 · SPR-BATEDOR · Goblin Batedor: sprite

Arquivo: `spr_batedor.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um goblin batedor, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: goblin magro de pescoço esticado, olhos grandes, pernas de gafanhoto. Silhueta: suricato. Roupa: capuz de folhas, calça curta. Acessórios: luneta feita de três canecas; apito; escada nas costas. Expressão: pânico profissional. Pose: na ponta dos pés sobre um caixote, luneta erguida. Traço que o distingue: a luneta de canecas empilhadas. Paleta: pele #A9C25D, folhas #4F8A4B, canecas #C8703C. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 242 · SPR-LADRAO · Goblin Ladrão: sprite

Arquivo: `spr_ladrao.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma goblin ladra, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: goblin esguia, sorriso torto, dedos compridos, cauda de cabelo. Silhueta: fumaça fina com um saco redondo. Roupa: macacão listrado justo, máscara de olhos, luvas sem dedos. Acessórios: saco com objetos marcando o tecido por dentro; anel em cada dedo. Expressão: dedo nos lábios, olho brilhando. Pose: passo na ponta do pé, olhando para trás. Traço que o distingue: dá para adivinhar o que há no saco pelas formas. Paleta: pele #7FA84E, listras #3D3A78 e #EDEAF2, saco #C99A5E. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 243 · SPR-DINAMITE · Goblin da Dinamite: sprite

Arquivo: `spr_dinamite.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um goblin da dinamite, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: goblin gorducho em forma de barril, cabelo chamuscado para cima, sem sobrancelhas. Silhueta: barril com pavio. Roupa: colete de bananas de dinamite de argila vermelha, luvas de forno. Acessórios: pavio trançado no próprio cabelo; vela de aniversário na mão. Expressão: paz interior, olhos fechados. Pose: braços abertos oferecendo um abraço. Traço que o distingue: o pavio é o cabelo e ele quer um abraço. Paleta: pele #9DB856, dinamite #E8503A, luvas #F2C230, faísca #FFD34D. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 244 · SPR-CHEFEGOBLIN · Chefe Goblin: sprite

Arquivo: `spr_chefegoblin.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: a chefe do bando goblin, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: goblin velha e larga, papada, orelhas pesadas de brincos, mãos pequenas cheias de anéis. Silhueta: sino real sobre almofada. Roupa: casaco de pele falsa feito de tapetes, vestido de festa. Acessórios: trono portátil carregado por dois goblinzinhos; leque de notas promissórias em branco; dente de ouro. Expressão: ofensa ensaiada, mão no peito. Pose: sentada no trono, dispensando você com o leque. Traço que o distingue: o trono com pernas de goblin. Paleta: pele #6F9A48, casaco #C4553B, joias #F4BE3F, vestido #7A3E9D. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 245 · SPR-ESQUELETO · Esqueleto: sprite

Arquivo: `spr_esqueleto.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um esqueleto festeiro, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: esqueleto de quadris largos, crânio redondo com chapeuzinho, costelas como sanfona. Silhueta: dançarino em Z. Roupa: restos de terno de festa, colar de flores murchas. Acessórios: chapéu cônico de festa; maraca feita do próprio fêmur. Expressão: riso escancarado. Pose: passo de dança com um joelho no alto. Traço que o distingue: toca maraca com o próprio osso. Paleta: osso #F2E6C9, flores #EE7A9B, terno #3D3A78, chapéu #2C9C95. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 246 · SPR-ARQUEIRO · Arqueiro Esqueleto: sprite

Arquivo: `spr_arqueiro.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um arqueiro esqueleto, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: esqueleto alto e fino, braços muito longos, crânio estreito. Silhueta: arco armado: curva e linha. Roupa: colete de festa, gravata-borboleta, chapéu com pena. Acessórios: arco feito de uma caixa torácica; flechas com ventosas e uma de verdade. Expressão: um olho aceso mirando, outro apagado. Pose: arco totalmente puxado, perna dobrada. Traço que o distingue: o arco é uma caixa torácica. Paleta: osso #E8DDC0, colete #D93A6A, pena #5B7FE0, corda #7FE3E0. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 247 · SPR-OSSUDO · Cavaleiro Ossudo: sprite

Arquivo: `spr_ossudo.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um cavaleiro ossudo, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: esqueleto enorme montado com ossos de três animais, crânio de cavalo como elmo, ombros largos. Silhueta: gárgula com capa. Roupa: armadura de gala enferrujada, faixa de baile atravessada. Acessórios: espadão de fêmur e ferro; flor na lapela de metal. Expressão: olhar frio e azul dentro do crânio de cavalo. Pose: mão nas costas em reverência, espadão apoiado. Traço que o distingue: crânio de cavalo como elmo e pose de baile. Paleta: osso #D9CBA8, ferro #5F668A, faixa #EE7A9B, luz #7FE3E0. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 248 · SPR-ESPORO · Esporo: sprite

Arquivo: `spr_esporo.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um esporo ambulante, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: bolinha felpuda com chapéu pequeno e duas raízes como pernas. Silhueta: dente-de-leão. Roupa: sem roupa. Acessórios: nuvem de pontinhos ao redor; folha como sombrinha. Expressão: espirro preso. Pose: flutuando na folha. Traço que o distingue: flutua com uma folha-sombrinha. Paleta: corpo #F0D9E8, chapéu #C65BA8, pontos #F2F06B. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 249 · SPR-COGUMELAO · Cogumelão: sprite

Arquivo: `spr_cogumelao.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um cogumelo grandalhão, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: cogumelo de tronco larguíssimo, chapéu que cobre os olhos, braços de raiz até o chão. Silhueta: guarda-sol pesado. Roupa: cerquinha de jardim presa na cintura como saia. Acessórios: rastelo cravado no chapéu; minhocas espiando; cogumelinhos nos ombros. Expressão: só a boca aparece, em linha reta. Pose: braços abertos bloqueando a passagem. Traço que o distingue: a cerquinha de jardim como saia. Paleta: chapéu #B0447E com manchas #F2D06B, tronco #E3D3BE, cerca #8A5237. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 250 · ILU-FACA · Faca Enferrujada: ilustração

Arquivo: `ilu_faca.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma faca de cozinha enferrujada e mordida, cravada numa mesa, com reflexo que mostra um sorriso goblin. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 251 · ILU-MOFO · Mofo: ilustração

Arquivo: `ilu_mofo.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma espada orgulhosa sendo coberta por mofo felpudo rosa-violeta, com olhinhos sonolentos; a lâmina já se dobra, mole. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 252 · ILU-NUVEM · Nuvem de Esporos: ilustração

Arquivo: `ilu_nuvem.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Uma nuvem de esporos amarelos com cara de travesseiro desce sobre um acampamento; barracas e botas brotam cogumelos. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 253 · CEN-LOBO-01 · Pátio do condomínio à noite: cenário

Arquivo: `cen_lobo_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: pátio interno de um condomínio medieval alto e estreito, visto do chão: sacadas empilhadas, varais, vasos, janelas acesas com vizinhos em silhueta reclamando. Um telhado com lua cheia enorme no alto, mural de avisos com papéis em branco. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: azul-lavanda #5A62A8, telhados #8C4F6E, janelas #FFD27A, lua #F3F0E6, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 254 · CEN-SLIME-01 · Esgoto real: cenário

Arquivo: `cen_slime_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: galeria de esgoto com arquitetura de catedral: abóbadas, vitrais feitos de fundos de garrafa, canos de cobre dourado como tubos de órgão e um grande cano entupido ao fundo de onde escorre slime. Canal raso contorna a área central. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: verde-petróleo #2F6F73, cobre #C8703C, slime #A6D95B, luz creme #F6E6B4, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 255 · CEN-GOBLINS-01 · Salão de penhores dos goblins: cenário

Arquivo: `cen_goblins_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: salão de penhores dentro de uma árvore oca: prateleiras em espiral abarrotadas de coisas roubadas, balcão torto, balança gigante, lanternas feitas de elmos. Uma porta de cofre redonda ao fundo, visivelmente falsa. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: mostarda #C98F2E, casca #6B4038, verde #6F9A48, brilho #FFE08A, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 256 · CEN-ESQUELETOS-01 · Baile do cemitério: cenário

Arquivo: `cen_esqueletos_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: cemitério em noite de festa: lápides como mesinhas com toalha, bandeirolas e lampiões entre árvores secas, coreto-mausoléu com banda de esqueletos ao fundo, chão de grama batida em círculo de dança. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: índigo #3B3A7A, magenta #C04A86, lampiões ciano #7FE3E0 e âmbar #FFC15E, grama #4E7F6A, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 257 · CEN-COGUMELO-01 · Horta dominada: cenário

Arquivo: `cen_cogumelo_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: horta de aldeia ao entardecer, tomada por cogumelos do tamanho de casas: cercas engolidas, abóboras com olhos sonolentos, espantalho coberto de fungo, estufa de vidro ao fundo com luz rosada. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: rosa-poente #E58A9A, ameixa #7B3A72, verde-couve #5E9A6B, esporo #F2F06B, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 258 · CHE-LOBO-02 · Lobo Solitário: levando dano

Arquivo: `che_lobo_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_lobo_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Lobo Solitário (um lobo solitário morador de um condomínio medieval) levando dano. Mude apenas expressão e pose: alaúde partido no colo, orelhas para trás, rosnando. Mantenha rosto, proporções, roupas e cores: anatomia: lobo bípede alto e magro, ombros caídos, franja cobrindo um olho, focinho longo; roupa: roupão aberto, cachecol comprido, calça de pijama; acessórios: alaúde com cordas arrebentadas; caneca de chá; notificação rosa de barulho pregada no roupão, em branco; paleta: pelo #59608F, franja #2F2A55, roupão #C4553B, chá #E9D98F. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 259 · CHE-LOBO-03 · Lobo Solitário: derrotado

Arquivo: `che_lobo_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_lobo_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Lobo Solitário (um lobo solitário morador de um condomínio medieval) derrotado. Mude apenas expressão e pose: encolhido no roupão, abraçando a caneca, orelhas caídas. Mantenha rosto, proporções, roupas e cores: anatomia: lobo bípede alto e magro, ombros caídos, franja cobrindo um olho, focinho longo; roupa: roupão aberto, cachecol comprido, calça de pijama; acessórios: alaúde com cordas arrebentadas; caneca de chá; notificação rosa de barulho pregada no roupão, em branco; paleta: pelo #59608F, franja #2F2A55, roupão #C4553B, chá #E9D98F. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 260 · CHE-SLIME-02 · Slime de Esgoto: levando dano

Arquivo: `che_slime_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_slime_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Slime de Esgoto (um slime gigantesco que entope o esgoto real) levando dano. Mude apenas expressão e pose: respingando, objetos trocados de lugar, olhos girando. Mantenha rosto, proporções, roupas e cores: anatomia: onda de slime com rosto largo, muitos braços pequenos, corpo que sobe de um cano; roupa: cortina de chuveiro como capa, grade de bueiro como coroa; acessórios: lustre, armadura, dentadura e retrato emoldurado sem rosto boiando dentro; notificação rosa encharcada, em branco; paleta: corpo #4FA96A, fundo #2C6E6A, luz #C6F27A, grade #6C7391. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 261 · CHE-SLIME-03 · Slime de Esgoto: derrotado

Arquivo: `che_slime_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_slime_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Slime de Esgoto (um slime gigantesco que entope o esgoto real) derrotado. Mude apenas expressão e pose: murcho em uma poça larga, só o rosto e o lustre de fora. Mantenha rosto, proporções, roupas e cores: anatomia: onda de slime com rosto largo, muitos braços pequenos, corpo que sobe de um cano; roupa: cortina de chuveiro como capa, grade de bueiro como coroa; acessórios: lustre, armadura, dentadura e retrato emoldurado sem rosto boiando dentro; notificação rosa encharcada, em branco; paleta: corpo #4FA96A, fundo #2C6E6A, luz #C6F27A, grade #6C7391. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 262 · CHE-GOBLINS-02 · Bando de Goblins: levando dano

Arquivo: `che_goblins_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_goblins_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Bando de Goblins (um bando de goblins devedores empilhados em um só casaco) levando dano. Mude apenas expressão e pose: a pilha desaba para um lado, bigode voando. Mantenha rosto, proporções, roupas e cores: anatomia: quatro goblins de tamanhos diferentes empilhados nos ombros uns dos outros dentro de um sobretudo longo; roupa: sobretudo de cobrador roubado, chapéu-coco, bigode falso caindo; acessórios: braços extras saindo por botões errados, cada um roubando algo; mala de moedas; notificação rosa espetada numa faca, em branco; paleta: peles #8FB04C, #6F9A48 e #B5C96A, casaco #7A5A86, bigode #C8703C. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 263 · CHE-GOBLINS-03 · Bando de Goblins: derrotado

Arquivo: `che_goblins_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_goblins_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Bando de Goblins (um bando de goblins devedores empilhados em um só casaco) derrotado. Mude apenas expressão e pose: todos no chão embolados no casaco, mãos para cima. Mantenha rosto, proporções, roupas e cores: anatomia: quatro goblins de tamanhos diferentes empilhados nos ombros uns dos outros dentro de um sobretudo longo; roupa: sobretudo de cobrador roubado, chapéu-coco, bigode falso caindo; acessórios: braços extras saindo por botões errados, cada um roubando algo; mala de moedas; notificação rosa espetada numa faca, em branco; paleta: peles #8FB04C, #6F9A48 e #B5C96A, casaco #7A5A86, bigode #C8703C. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 264 · CHE-ESQUELETOS-02 · Esqueletos do Cemitério: levando dano

Arquivo: `che_esqueletos_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_esqueletos_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Esqueletos do Cemitério (o anfitrião esqueleto de uma festa eterna no cemitério) levando dano. Mude apenas expressão e pose: crânio girado ao contrário, taça voando. Mantenha rosto, proporções, roupas e cores: anatomia: esqueleto alto de ombros largos, crânio com topete de osso, cintura finíssima; roupa: fraque roxo puído com lantejoulas, faixa de anfitrião, luvas brancas; acessórios: taça que derrama através das costelas; velas acesas nos ombros; sanfona de costelas; notificação rosa usada como guardanapo, em branco; paleta: osso #F0E2C0, fraque #7A3E9D, chama #7FE3E0, lantejoula #F4BE3F. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 265 · CHE-ESQUELETOS-03 · Esqueletos do Cemitério: derrotado

Arquivo: `che_esqueletos_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_esqueletos_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Esqueletos do Cemitério (o anfitrião esqueleto de uma festa eterna no cemitério) derrotado. Mude apenas expressão e pose: pilha de ossos elegante com o crânio no topo, ainda sorrindo, vela apagada. Mantenha rosto, proporções, roupas e cores: anatomia: esqueleto alto de ombros largos, crânio com topete de osso, cintura finíssima; roupa: fraque roxo puído com lantejoulas, faixa de anfitrião, luvas brancas; acessórios: taça que derrama através das costelas; velas acesas nos ombros; sanfona de costelas; notificação rosa usada como guardanapo, em branco; paleta: osso #F0E2C0, fraque #7A3E9D, chama #7FE3E0, lantejoula #F4BE3F. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 266 · CHE-COGUMELO-02 · Cogumelo Tóxico: levando dano

Arquivo: `che_cogumelo_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_cogumelo_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Cogumelo Tóxico (um cogumelo soberano que tomou uma horta) levando dano. Mude apenas expressão e pose: uma camada do chapéu se solta, tosse uma nuvem de esporos. Mantenha rosto, proporções, roupas e cores: anatomia: cogumelo alto de chapéu em camadas como saia de bailarina, tronco feminino curvo, braços de micélio finos; roupa: vestido de lamelas, luvas de jardineira, colar de alho; acessórios: regador que solta esporos; tesoura de poda; legumes hipnotizados ao redor; notificação rosa brotando cogumelinhos, em branco; paleta: chapéu #C04A86 e #F2A65A, tronco #EBDCCB, esporos #F2F06B, luvas #4F8A4B. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 267 · CHE-COGUMELO-03 · Cogumelo Tóxico: derrotado

Arquivo: `che_cogumelo_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_cogumelo_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Cogumelo Tóxico (um cogumelo soberano que tomou uma horta) derrotado. Mude apenas expressão e pose: murcho e pendente como flor velha, regador caído. Mantenha rosto, proporções, roupas e cores: anatomia: cogumelo alto de chapéu em camadas como saia de bailarina, tronco feminino curvo, braços de micélio finos; roupa: vestido de lamelas, luvas de jardineira, colar de alho; acessórios: regador que solta esporos; tesoura de poda; legumes hipnotizados ao redor; notificação rosa brotando cogumelinhos, em branco; paleta: chapéu #C04A86 e #F2A65A, tronco #EBDCCB, esporos #F2F06B, luvas #4F8A4B. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 268 · ILU-UIVO · Uivo: ilustração

Arquivo: `ilu_uivo.png` | 1024×1024 | Transparência: não | Anexar: `spr_lobocinza.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Quatro focinhos de lobo erguidos em leque uivam; as ondas do som se juntam e formam a lua cheia no céu. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 269 · ILU-REERGUER · Reerguer: ilustração

Arquivo: `ilu_reerguer.png` | 1024×1024 | Transparência: não | Anexar: `spr_esqueleto.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Uma mão de osso sai da terra segurando um chapéu de festa; a lápide ao lado se abre como porta de guarda-roupa e solta luz ciano. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 270 · CEN-LOBO-02 · Pátio do condomínio à noite: primeiro plano

Arquivo: `cen_lobo_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_lobo_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: galho de árvore com roupa pendurada no canto superior esquerdo, vasos e um par de tamancos no canto inferior esquerdo, corrimão de escada no canto inferior direito. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: azul-lavanda #5A62A8, telhados #8C4F6E, janelas #FFD27A, lua #F3F0E6, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 271 · CEN-SLIME-02 · Esgoto real: primeiro plano

Arquivo: `cen_slime_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_slime_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: cano de cobre com válvula no canto inferior esquerdo, correntes e grade no canto superior direito, coroa perdida e patinho de madeira no canto inferior direito. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: verde-petróleo #2F6F73, cobre #C8703C, slime #A6D95B, luz creme #F6E6B4, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 272 · CEN-GOBLINS-02 · Salão de penhores dos goblins: primeiro plano

Arquivo: `cen_goblins_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_goblins_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: pilha de baús e relógios no canto inferior esquerdo, cabide com chapéus roubados no canto inferior direito, raízes com lanternas nos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: mostarda #C98F2E, casca #6B4038, verde #6F9A48, brilho #FFE08A, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 273 · CEN-ESQUELETOS-02 · Baile do cemitério: primeiro plano

Arquivo: `cen_esqueletos_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_esqueletos_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: lápide com bolo de camadas no canto inferior esquerdo, instrumentos e chapéus de festa no canto inferior direito, galhos secos com lampiões coloridos nos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: índigo #3B3A7A, magenta #C04A86, lampiões ciano #7FE3E0 e âmbar #FFC15E, grama #4E7F6A, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 274 · CEN-COGUMELO-02 · Horta dominada: primeiro plano

Arquivo: `cen_cogumelo_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_cogumelo_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: folhas de repolho gigantes no canto inferior esquerdo, regador e luvas no canto inferior direito, chapéus de cogumelo vistos por baixo nos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: rosa-poente #E58A9A, ameixa #7B3A72, verde-couve #5E9A6B, esporo #F2F06B, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.7 Lote 7: inimigos da rodada 3

### 275 · CHE-BRUXA-01 · Bruxa do Brejo: neutro

Arquivo: `che_bruxa_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: uma bruxa do brejo que se recusa a ser intimada, corpo inteiro, em três quartos virado para a esquerda. Anatomia: mulher grande de meia-idade, corpo em forma de abóbora, nariz adunco nobre, cabelo de alga até o chão. Silhueta: abóbora com chapéu dobrado em gancho. Roupa: galochas, vestido de retalhos impermeável, chapéu mole com vitórias-régias. Acessórios: concha de caldeirão como varinha; sapo de peruca no ombro; intimação rosa dobrada em barquinho de papel, em branco. Expressão: uma sobrancelha erguida, sorriso de quem já ganhou o processo. Pose: mexendo o caldeirão sem olhar, a outra mão recusando o papel. Traço que o distingue: cabelo de alga e galochas amarelas. Paleta: vestido #2F7F78 e #7A3E9D, cabelo #7DAA57, poção #C6F27A, galocha #F2C230. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 276 · CHE-TROLL-01 · Troll da Ponte: neutro

Arquivo: `che_troll_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: um troll que é a própria ponte de pedágio, corpo inteiro, em três quartos virado para a esquerda. Anatomia: troll titânico de pedra e musgo, costas em arco com calçamento e corrimão em cima, rosto largo na base. Silhueta: arco de ponte com rosto. Roupa: touca de cobrador, óculos na ponta do nariz, colete com botões-moeda. Acessórios: cancela listrada na mão; guichê de madeira pendurado no pescoço; casinhas e postes nas costas; notificação rosa colada na testa, em branco. Expressão: tédio de fim de expediente, mão aberta. Pose: agachado sob o próprio arco, palma estendida. Traço que o distingue: as costas dele são a ponte, com rua e lampiões. Paleta: pedra #7F8FB0, musgo #6FA04B, cancela #E8503A e #F3F0E6, lanternas #FFB347. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 277 · CHE-ALFA-01 · Alfa da Matilha: neutro

Arquivo: `che_alfa_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536: a alfa de uma matilha sem coleira, corpo inteiro, em três quartos virado para a esquerda. Anatomia: loba bípede imensa e musculosa, juba prateada em crista, cintura marcada, cauda de vassoura. Silhueta: chama prateada com ombros largos. Roupa: casaco de placas de rua arrancadas, em branco, calça de couro, botas abertas nas garras. Acessórios: estilingue gigante feito de coleiras; bloco de multas mastigado, rosa; olhos de outros lobos brilhando atrás dela. Expressão: gargalhada de lado, presas à mostra. Pose: um pé sobre um poste caído, estilingue no ombro. Traço que o distingue: o casaco de placas de rua e o estilingue de coleiras. Paleta: juba #D5DBEE, pelo #6B74A6, placas #2C9C95 e #E39A35, multa #EE7A9B. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 278 · SPR-SAPO · Sapo: sprite

Arquivo: `spr_sapo.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um sapo que já foi oficial de justiça, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: sapo pequeno e gordinho, olhos muito separados, pernas dobradas. Silhueta: pudim com olhos. Roupa: peruca de tribunal e golinha branca, ambas grandes demais. Acessórios: maletinha molhada; caneta atrás da orelha que não tem. Expressão: indignação contida. Pose: sentado muito reto, maleta no colo. Traço que o distingue: conserva a peruca do emprego anterior. Paleta: pele #7DAA57, barriga #EBDD9A, peruca #EDEAF2. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 279 · SPR-CORVO · Corvo: sprite

Arquivo: `spr_corvo.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um corvo mensageiro da bruxa, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: corvo de bico enorme, corpo pequeno, penas do topete bagunçadas, pernas compridas. Silhueta: bico com asas. Roupa: cartola amassada, monóculo de botão. Acessórios: envelope rasgado no bico; botões roubados colados na asa. Expressão: olhar de julgamento. Pose: planando de lado, uma asa aberta. Traço que o distingue: coleção de botões na asa. Paleta: penas #3D3A78 com reflexo #5C8FC9, bico #E39A35, botões #EE7A9B. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 280 · SPR-GOLEMLAMA · Golem de Lama: sprite

Arquivo: `spr_golemlama.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um golem de lama, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: golem de lama com ombros montanhosos, cabeça afundada, um braço maior que o outro, juncos crescendo nas costas. Silhueta: morro com braços. Roupa: placa de proibido entrar afundada no peito, em branco. Acessórios: garça pousada no ombro; bota de cobrador presa na barriga; vaga-lumes. Expressão: dois buracos escuros com luz verde, boca torta. Pose: arrastando o braço grande. Traço que o distingue: um ecossistema inteiro nas costas. Paleta: lama #7A5A4A, úmido #A47C5C, junco #6FA04B, luz #B7F06B. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 281 · SPR-CABRA · Cabra: sprite

Arquivo: `spr_cabra.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma cabra da ponte, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: cabra quadrada de pernas curtas, barba comprida, pupilas horizontais. Silhueta: caixote com chifres. Roupa: sino, colarinho de fita de isolamento. Acessórios: recibo saindo do canto da boca. Expressão: mastigando sem pressa, olhar vazio. Pose: parada de lado, atravessada no caminho. Traço que o distingue: come o recibo. Paleta: pelo #EDE3C6, chifres #8A7B9E, fita #F2C230 e #D93A6A. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 282 · SPR-TROLLZINHO · Trollzinho: sprite

Arquivo: `spr_trollzinho.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um trollzinho cobrador, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: criança troll cabeçuda, nariz de batata, tufo de musgo, barriga de pedra. Silhueta: pedregulho com perninhas. Roupa: fralda de couro, colete de cobrador do pai. Acessórios: catraca de madeira de brinquedo; saquinho de moedas de chocolate. Expressão: bico de birra, mão aberta. Pose: braço esticado cobrando. Traço que o distingue: a catraca de brinquedo. Paleta: pele #7F9BB0, musgo #6FA04B, colete #E39A35. Enquadramento: criatura de porte pequeno, ocupando cerca de 60% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 283 · SPR-TROLLPAI · Troll Pai: sprite

Arquivo: `spr_trollpai.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um troll pai de família, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: troll colossal de costas em arco como uma ponte, braços de pilar, nariz enorme, bigode de musgo. Silhueta: ponte viva: arco de pedra com cabeça. Roupa: suspensório de corda, camisa de domingo curta. Acessórios: cancela de pedágio usada como clava; marmita; um filho dormindo no ombro. Expressão: olheiras e veia saltada. Pose: cancela no ombro, passo que racha o chão. Traço que o distingue: as costas têm o arco de uma ponte. Paleta: pele #5F7F9C, pedra #8C94AD, cancela #E8503A e #EDEAF2, musgo #5E8F48. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 284 · SPR-RASTREADOR · Rastreador: sprite

Arquivo: `spr_rastreador.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um cão rastreador, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: cão de orelhas que varrem o chão, focinho imenso, pele sobrando em dobras. Silhueta: aspirador de orelhas longas. Roupa: capa de detetive curta. Acessórios: coleira oficial roída ao meio; lupa pendurada; trilha de pegadas brilhantes. Expressão: olhos caídos, nariz fervendo de atividade. Pose: focinho no chão, cauda em riste. Traço que o distingue: nariz maior que a cabeça. Paleta: pelo #A8673C e #EDE3C6, capa #6C7391, trilha #7FE3E0. Enquadramento: criatura de porte médio, ocupando cerca de 78% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 285 · SPR-LOBOALFA · Lobo Alfa: sprite

Arquivo: `spr_loboalfa.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um lobo alfa guerreiro, sprite de corpo inteiro para jogo, em três quartos virado para a esquerda. Anatomia: lobo bípede gigantesco, juba espessa em forma de leque, tronco largo, patas de urso. Silhueta: leque espinhoso. Roupa: ombreira feita de placas de aviso arrancadas, em branco. Acessórios: colar de coleiras arrebentadas; corrente partida no punho. Expressão: rosnado lento, um olho fechado por cicatriz. Pose: de pé, peito aberto, punho com a corrente. Traço que o distingue: o colar de coleiras arrebentadas dos outros. Paleta: juba #4E5487, focinho #C9CEE2, ferrugem #C4553B, cicatriz #EE7A9B. Enquadramento: criatura de porte grande, ocupando cerca de 92% da altura, centralizada na horizontal, ponto de apoio a 6% da base, 5% de folga mínima, nada cortado. Câmera levemente acima dos olhos, a mesma de um tabuleiro visto em ângulo. Silhueta legível a 200 pixels de altura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 286 · ILU-RAIO · Raio Verde: ilustração

Arquivo: `ilu_raio.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um raio verde em forma de língua de sapo salta de uma concha de caldeirão e acerta um escudo, que derrete. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 287 · ILU-PEDREGULHO · Pedregulho: ilustração

Arquivo: `ilu_pedregulho.png` | 1024×1024 | Transparência: não | Anexar: `spr_estagiario.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada (use só o traço, não o personagem). Cena: Um pedregulho com cara de poucos amigos em pleno voo, visto de baixo, com a sombra crescendo sobre um piquenique. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de azul #5B7FE0 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 288 · PAS-BRUXA · Passiva Praga

Arquivo: `pas_bruxa.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma colher de caldeirão pingando poção verde com bolha em forma de caveira. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 289 · PAS-TROLL · Passiva Regeneração

Arquivo: `pas_troll.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: um tijolo rachado com musgo costurando a fenda como ponto cirúrgico. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 290 · PAS-ALFA · Passiva Instinto

Arquivo: `pas_alfa.png` | 1024×1024 | Transparência: sim | Anexar: `spr_estagiario.png`

```text
Crie uma única imagem quadrada de 1024×1024: uma pegada de lobo em brasa ciano sobre um papel rosa rasgado. Objeto isolado com volume simples, visto de frente e levemente de cima, centralizado, ocupando 80% do quadro, 8% de folga. Forma simples, no máximo quatro cores principais, reconhecível a 56 pixels. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 291 · CEN-BRUXA-01 · Cartório do brejo: cenário

Arquivo: `cen_bruxa_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: clareira de brejo com cabana sobre pernas de palafita em forma de garça, pilhas de processos virando ilhas, caldeirão ao fundo iluminando a névoa, tábuas e vitórias-régias largas formando o piso. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: verde-água #3E8F86, roxo de névoa #6A5A9E, poção #C6F27A, lampião #FFC15E, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 292 · CEN-TROLL-01 · Pedágio da ponte velha: cenário

Arquivo: `cen_troll_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: desfiladeiro ao amanhecer com uma ponte de pedra monumental: guichê de madeira, cancela erguida, fila de carroças ao longe, lampiões no parapeito, cachoeira ao fundo. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: pêssego #F6B78A, pedra-azulada #7F8FB0, musgo #6FA04B, listras coral #E8503A, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 293 · CEN-ALFA-01 · Bosque registrado: cenário

Arquivo: `cen_alfa_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: clareira de floresta nevada ao crepúsculo, com placas de proibição em branco arrancadas e empilhadas como barricada, fogueira ao fundo, pares de olhos entre os pinheiros, tocas com cortininha. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: neve lilás #C9CCEB, pinheiro #2C5F66, céu tangerina #F59A6B, fogueira #FFB347, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 294 · CHE-BRUXA-02 · Bruxa do Brejo: levando dano

Arquivo: `che_bruxa_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_bruxa_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Bruxa do Brejo (uma bruxa do brejo que se recusa a ser intimada) levando dano. Mude apenas expressão e pose: chapéu escorregando, poção respingada, olhar mortal. Mantenha rosto, proporções, roupas e cores: anatomia: mulher grande de meia-idade, corpo em forma de abóbora, nariz adunco nobre, cabelo de alga até o chão; roupa: galochas, vestido de retalhos impermeável, chapéu mole com vitórias-régias; acessórios: concha de caldeirão como varinha; sapo de peruca no ombro; intimação rosa dobrada em barquinho de papel, em branco; paleta: vestido #2F7F78 e #7A3E9D, cabelo #7DAA57, poção #C6F27A, galocha #F2C230. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 295 · CHE-BRUXA-03 · Bruxa do Brejo: derrotado

Arquivo: `che_bruxa_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_bruxa_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Bruxa do Brejo (uma bruxa do brejo que se recusa a ser intimada) derrotado. Mude apenas expressão e pose: assinando de má vontade com a pena, sapos comemorando. Mantenha rosto, proporções, roupas e cores: anatomia: mulher grande de meia-idade, corpo em forma de abóbora, nariz adunco nobre, cabelo de alga até o chão; roupa: galochas, vestido de retalhos impermeável, chapéu mole com vitórias-régias; acessórios: concha de caldeirão como varinha; sapo de peruca no ombro; intimação rosa dobrada em barquinho de papel, em branco; paleta: vestido #2F7F78 e #7A3E9D, cabelo #7DAA57, poção #C6F27A, galocha #F2C230. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 296 · CHE-TROLL-02 · Troll da Ponte: levando dano

Arquivo: `che_troll_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_troll_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Troll da Ponte (um troll que é a própria ponte de pedágio) levando dano. Mude apenas expressão e pose: pedras do corrimão caindo, dentes à mostra. Mantenha rosto, proporções, roupas e cores: anatomia: troll titânico de pedra e musgo, costas em arco com calçamento e corrimão em cima, rosto largo na base; roupa: touca de cobrador, óculos na ponta do nariz, colete com botões-moeda; acessórios: cancela listrada na mão; guichê de madeira pendurado no pescoço; casinhas e postes nas costas; notificação rosa colada na testa, em branco; paleta: pedra #7F8FB0, musgo #6FA04B, cancela #E8503A e #F3F0E6, lanternas #FFB347. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 297 · CHE-TROLL-03 · Troll da Ponte: derrotado

Arquivo: `che_troll_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_troll_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Troll da Ponte (um troll que é a própria ponte de pedágio) derrotado. Mude apenas expressão e pose: cancela erguida em rendição, emburrado, devolvendo uma moeda. Mantenha rosto, proporções, roupas e cores: anatomia: troll titânico de pedra e musgo, costas em arco com calçamento e corrimão em cima, rosto largo na base; roupa: touca de cobrador, óculos na ponta do nariz, colete com botões-moeda; acessórios: cancela listrada na mão; guichê de madeira pendurado no pescoço; casinhas e postes nas costas; notificação rosa colada na testa, em branco; paleta: pedra #7F8FB0, musgo #6FA04B, cancela #E8503A e #F3F0E6, lanternas #FFB347. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 298 · CHE-ALFA-02 · Alfa da Matilha: levando dano

Arquivo: `che_alfa_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_alfa_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Alfa da Matilha (a alfa de uma matilha sem coleira) levando dano. Mude apenas expressão e pose: agachada, juba arrepiada, olhar feroz. Mantenha rosto, proporções, roupas e cores: anatomia: loba bípede imensa e musculosa, juba prateada em crista, cintura marcada, cauda de vassoura; roupa: casaco de placas de rua arrancadas, em branco, calça de couro, botas abertas nas garras; acessórios: estilingue gigante feito de coleiras; bloco de multas mastigado, rosa; olhos de outros lobos brilhando atrás dela; paleta: juba #D5DBEE, pelo #6B74A6, placas #2C9C95 e #E39A35, multa #EE7A9B. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 299 · CHE-ALFA-03 · Alfa da Matilha: derrotado

Arquivo: `che_alfa_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_alfa_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536 do mesmo Alfa da Matilha (a alfa de uma matilha sem coleira) derrotado. Mude apenas expressão e pose: sentada, braços cruzados, coleira rosa ridícula no pescoço, bufando. Mantenha rosto, proporções, roupas e cores: anatomia: loba bípede imensa e musculosa, juba prateada em crista, cintura marcada, cauda de vassoura; roupa: casaco de placas de rua arrancadas, em branco, calça de couro, botas abertas nas garras; acessórios: estilingue gigante feito de coleiras; bloco de multas mastigado, rosa; olhos de outros lobos brilhando atrás dela; paleta: juba #D5DBEE, pelo #6B74A6, placas #2C9C95 e #E39A35, multa #EE7A9B. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 300 · ILU-VIROUSAPO · Virou Sapo: ilustração

Arquivo: `ilu_virousapo.png` | 1024×1024 | Transparência: não | Anexar: `spr_sapo.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Uma armadura completa e vazia, com fumacinha verde, e um sapo pequeno e digno no lugar do elmo, tentando erguer a espada. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de verde #4FB286 no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 301 · ILU-PEDAGIO · Pedágio: ilustração

Arquivo: `ilu_pedagio.png` | 1024×1024 | Transparência: não | Anexar: `spr_cabra.png`

```text
Crie uma única ilustração quadrada de 1024×1024, no mesmo estilo da imagem anexada; o personagem dela aparece na cena com o mesmo design. Cena: Uma cancela listrada coral e branca fecha uma ponte de pedra; atrás dela, uma fila de cavaleiros revira os bolsos e uma cabra come um recibo em branco. Enquadramento: um único foco grande e legível, com 60% a 75% da altura, no centro; tudo que é essencial fica nos 80% centrais, porque a carta corta 9% no topo e na base e 7% nas laterais. O objeto principal precisa ser reconhecível também em um recorte circular de 60% da largura, no centro. Fundo completo até as bordas, simples, com menos contraste que o foco. Câmera próxima, levemente inclinada. Paleta: uma cor dominante de rosa #EE7A9B no ambiente, com acentos quentes #F4BE3F e #E8503A no foco e sombras em violeta #4B3A78. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Cabeça grande, mãos de quatro dedos, olhos brancos amplos com pupila pequena e pálpebra pesada, salvo descrição contrária. Luz quente do alto à esquerda, contraluz fria discreta à direita. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 302 · CEN-BRUXA-02 · Cartório do brejo: primeiro plano

Arquivo: `cen_bruxa_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_bruxa_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: taboas e lampião de vaga-lumes no canto inferior esquerdo, pilha de papéis encharcados em branco com sapo de costas no canto inferior direito, cipós nos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: verde-água #3E8F86, roxo de névoa #6A5A9E, poção #C6F27A, lampião #FFC15E, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 303 · CEN-TROLL-02 · Pedágio da ponte velha: primeiro plano

Arquivo: `cen_troll_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_troll_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: placa de madeira em branco e saco de moedas no canto inferior esquerdo, pedaço de parapeito com lampião no canto inferior direito, corda com bandeirinhas no topo. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: pêssego #F6B78A, pedra-azulada #7F8FB0, musgo #6FA04B, listras coral #E8503A, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 304 · CEN-ALFA-02 · Bosque registrado: primeiro plano

Arquivo: `cen_alfa_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_alfa_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: tronco caído com marcas de garra e coleiras penduradas no canto inferior esquerdo, placa em branco mordida no canto inferior direito, galhos nevados nos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: neve lilás #C9CCEB, pinheiro #2C5F66, céu tangerina #F59A6B, fogueira #FFB347, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```


## 10.8 Lote 8: conteúdo planejado

### 305 · TEL-LOJA · Fundo da loja após o miniboss

Arquivo: `tela_loja.png` | 1536×1024 | Transparência: não | Anexar: `tela_menu_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: carroça-loja aberta à noite em uma clareira, com toldo de cinco cores, gavetinhas, um espaço de balcão vazio e um grande triturador de papel de manivela. Observação: balcão central vazio. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Câmera na altura de uma pessoa, perspectiva suave. Paleta: índigo #38356E e azul-carbono #4A4FB5 nas sombras, manila #F4BE3F e âmbar #FFB347 nas luzes, acentos coral #E8503A e verde #4FB286. Luz quente saindo dos interiores, ambiente frio. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 306 · CHE-HEROINA-01 · Heroína da Lenda: neutro

Arquivo: `che_heroina_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536, no mesmo traço da imagem anexada (use só o traço, não o personagem): a heroína perfeita das lendas, guerreira de armadura dourada, corpo inteiro, em três quartos virado para a esquerda. Tom: fantasia heroica tradicional e bela, sem piada visual, ainda dentro do estilo cartunesco. Anatomia: mulher alta de proporção heroica, quatro cabeças e meia de altura, ombros firmes, queixo alto, cabelo loiro-claro em trança longa. Silhueta: losango clássico: capa aberta e espada na vertical. Roupa: armadura completa dourada e branca, sem um arranhão, capa azul-celeste longa. Acessórios: espada longa luminosa; escudo com um sol liso; coroa de louros; nenhum crachá e nenhuma notificação. Expressão: sorriso sereno, sobrancelha levemente erguida. Pose: de pé, espada apoiada à frente, capa ao vento. Traço que o distingue: é a única figura limpa, simétrica e nova em todo o jogo. Paleta: armadura #F2D27A, branco #F6F3EA, capa #7DB4E6, pele #E9B48F, cabelo #F3E3B4. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Olhos expressivos com pálpebra visível. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 307 · CHE-DRAGAO-01 · Dragão Credor: neutro

Arquivo: `che_dragao_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `che_ratos_neutro.png`

```text
Crie uma única imagem vertical de 1024×1536, no mesmo traço da imagem anexada (use só o traço, não o personagem): um dragão clássico e imenso, guardião de tesouro, corpo inteiro, em três quartos virado para a esquerda. Tom: fantasia heroica tradicional e bela, sem piada visual, ainda dentro do estilo cartunesco. Anatomia: dragão de pescoço longo em S, peito largo, asas enormes, chifres curvos simétricos, garras delicadas. Silhueta: montanha com asas: triângulo que ocupa o quadro inteiro. Roupa: escamas rubi com placas de ouro crescidas no peito, sem roupa. Acessórios: moedas e joias presas entre as escamas; uma única moeda erguida entre duas garras; nenhum crachá e nenhuma notificação. Expressão: olhos dourados semicerrados, calma absoluta. Pose: enrolado sobre um monte de ouro, pescoço inclinado para o observador, asas meio abertas. Traço que o distingue: a escala: a cabeça sozinha é maior que qualquer outro personagem. Paleta: escamas #A8324A, ventre #F0C060, asas #6B2A55, olhos #FFD34D. Enquadramento: figura ocupa 90% da altura e até 92% da largura, base a 5% da borda inferior, rosto inteiro dentro da metade superior e sem nada cobrindo os olhos. Câmera um pouco abaixo do peito, para dar imponência. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Olhos expressivos com pálpebra visível. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 308 · CEN-HEROINA-01 · Arco dos Heróis: cenário

Arquivo: `cen_heroina_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: estrada real ao meio-dia diante de um arco monumental de mármore, com estátuas heroicas sem rosto dos dois lados e um pedestal vazio no centro ao fundo, bandeiras azul-celeste, colinas suaves e céu limpo. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: mármore #EDE6DA, celeste #7DB4E6, ouro #F2D27A, relva #6FA56B, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 309 · CEN-DRAGAO-01 · Cofre do Credor: cenário

Arquivo: `cen_dragao_base.png` | 1536×1024 | Transparência: não | Anexar: `cen_ratos_base.png`

```text
Crie uma única imagem horizontal de 1536×1024: cenário de batalha de jogo de cartas, sem personagens. Lugar: caverna colossal dentro de uma montanha, com colinas de moedas, colunas esculpidas, balanças gigantes e uma abertura no teto por onde desce um facho de luz sobre o ouro. Composição: câmera elevada a cerca de 35 graus, olhando para o centro. A arquitetura e os objetos ocupam os 32% superiores e as laterais. Dos 32% até a base, os 64% centrais da largura são um piso plano, limpo e de baixo contraste, com dois degraus largos e rasos feitos do material do lugar: o de trás para as criaturas inimigas, o da frente para as do jogador, separados por uma linha natural do piso (rachadura, tábua, canaleta ou trilha). Não desenhe espaços de carta, molduras nem marcações no chão. Área segura: a imagem será cortada para 16:9, perdendo 80 pixels no topo e 80 na base. Paleta: rubi escuro #6B2A3F, ouro #F0B840, pedra violeta #4F3D70, facho de luz #FFE9B0, sombras em violeta. Iluminação: uma fonte quente visível dentro do cenário e luz ambiente fria, com a área central suavemente mais clara que as bordas. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 310 · CHE-HEROINA-02 · Heroína da Lenda: levando dano

Arquivo: `che_heroina_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_heroina_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536: a heroína perfeita das lendas, guerreira de armadura dourada, levando dano. Mude apenas expressão e pose: trança desfeita, primeiro arranhão na armadura, olhar incrédulo para o arranhão. Mantenha rosto, proporções, roupas e cores: anatomia: mulher alta de proporção heroica, quatro cabeças e meia de altura, ombros firmes, queixo alto, cabelo loiro-claro em trança longa; corpo e roupa: armadura completa dourada e branca, sem um arranhão, capa azul-celeste longa; acessórios: espada longa luminosa; escudo com um sol liso; coroa de louros; nenhum crachá e nenhuma notificação; paleta: armadura #F2D27A, branco #F6F3EA, capa #7DB4E6, pele #E9B48F, cabelo #F3E3B4. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Olhos expressivos com pálpebra visível. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 311 · CHE-HEROINA-03 · Heroína da Lenda: em derrota

Arquivo: `che_heroina_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_heroina_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536: a heroína perfeita das lendas, guerreira de armadura dourada, em derrota. Mude apenas expressão e pose: sentada em um degrau, elmo no colo, capa suja de lama, pensativa. Mantenha rosto, proporções, roupas e cores: anatomia: mulher alta de proporção heroica, quatro cabeças e meia de altura, ombros firmes, queixo alto, cabelo loiro-claro em trança longa; corpo e roupa: armadura completa dourada e branca, sem um arranhão, capa azul-celeste longa; acessórios: espada longa luminosa; escudo com um sol liso; coroa de louros; nenhum crachá e nenhuma notificação; paleta: armadura #F2D27A, branco #F6F3EA, capa #7DB4E6, pele #E9B48F, cabelo #F3E3B4. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Olhos expressivos com pálpebra visível. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 312 · CHE-DRAGAO-02 · Dragão Credor: levando dano

Arquivo: `che_dragao_dano.png` | 1024×1536 | Transparência: sim | Anexar: `che_dragao_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536: um dragão clássico e imenso, guardião de tesouro, levando dano. Mude apenas expressão e pose: recuo do pescoço, escamas de ouro se soltando, fumaça pelas narinas, dentes à mostra. Mantenha rosto, proporções, roupas e cores: anatomia: dragão de pescoço longo em S, peito largo, asas enormes, chifres curvos simétricos, garras delicadas; corpo e roupa: escamas rubi com placas de ouro crescidas no peito, sem roupa; acessórios: moedas e joias presas entre as escamas; uma única moeda erguida entre duas garras; nenhum crachá e nenhuma notificação; paleta: escamas #A8324A, ventre #F0C060, asas #6B2A55, olhos #FFD34D. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Olhos expressivos com pálpebra visível. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 313 · CHE-DRAGAO-03 · Dragão Credor: em derrota

Arquivo: `che_dragao_derrota.png` | 1024×1536 | Transparência: sim | Anexar: `che_dragao_neutro.png`

```text
Usando a imagem anexada como referência exata de personagem, crie uma única imagem vertical de 1024×1536: um dragão clássico e imenso, guardião de tesouro, em derrota. Mude apenas expressão e pose: deitado sobre o ouro, cabeça apoiada nas garras, asas fechadas, olhar respeitoso. Mantenha rosto, proporções, roupas e cores: anatomia: dragão de pescoço longo em S, peito largo, asas enormes, chifres curvos simétricos, garras delicadas; corpo e roupa: escamas rubi com placas de ouro crescidas no peito, sem roupa; acessórios: moedas e joias presas entre as escamas; uma única moeda erguida entre duas garras; nenhum crachá e nenhuma notificação; paleta: escamas #A8324A, ventre #F0C060, asas #6B2A55, olhos #FFD34D. Enquadramento: rosto visível e do mesmo tamanho da referência, 5% de folga em todos os lados. Câmera um pouco abaixo do peito. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Olhos expressivos com pálpebra visível. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 314 · CEN-HEROINA-02 · Arco dos Heróis: primeiro plano

Arquivo: `cen_heroina_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_heroina_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: coroa de flores e pedaço de pedestal no canto inferior esquerdo, estandarte dobrado no canto inferior direito, ramos de louro nos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: mármore #EDE6DA, celeste #7DB4E6, ouro #F2D27A, relva #6FA56B, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```

### 315 · CEN-DRAGAO-02 · Cofre do Credor: primeiro plano

Arquivo: `cen_dragao_frente.png` | 1536×1024 | Transparência: sim | Anexar: `cen_dragao_base.png`

```text
Usando a imagem anexada como referência de lugar, luz e cor, crie uma única imagem horizontal de 1536×1024 contendo apenas objetos de primeiro plano, bem próximos da câmera e escurecidos: baú transbordando no canto inferior esquerdo, coroas e taças empilhadas no canto inferior direito, estalactites e correntes nos cantos superiores. Os objetos encostam nas bordas e ocupam só os cantos, até 16% da largura e 24% da altura cada um. O restante da imagem, incluindo todo o centro, é transparente. Mantenha nada de essencial nos 80 pixels do topo e da base. Paleta: rubi escuro #6B2A3F, ouro #F0B840, pedra violeta #4F3D70, facho de luz #FFE9B0, 30% mais escura. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno orgânico de espessura variável em índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas, uma única sombra gráfica de borda nítida puxada para o violeta, filete claro de luz na borda. O preenchimento escapa de leve do contorno, como carimbo impresso à mão. Espaço com profundidade: planos de fundo mais claros, dessaturados e com contorno fino; planos próximos com contorno grosso. Formas tortas e arredondadas, linhas verticais que inclinam de leve, detalhes agrupados nas bordas. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; papéis, placas e crachás ficam em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, anime, clip-art ou emoji. Design original, sem semelhança com personagens ou cenários existentes.
```



## 11. Nomenclatura dos arquivos

- Minúsculas, sem acento, sem espaço, com sublinhado. Extensão `.png`.
- Prefixos: `her_` protagonista, `che_` chefe, `spr_` sprite, `ilu_` ilustração, `arma_` arma, `pas_` passiva, `pod_` poder, `cen_` cenário, `amb_` objeto de cenário, `tela_` tela, `mol_` moldura, `ver_` verso, `ui_` interface, `ico_` ícone, `vfx_` efeito.
- Não acrescente versão, data ou número ao nome. Uma imagem refeita substitui a anterior.

## 12. Ordem de geração

1. Lote 0, com aprovação.
2. Lote 1 e Lote 2. Com eles, o primeiro protótipo pode começar.
3. Lotes 3 a 7, em qualquer ordem entre si, seguindo a numeração dentro de cada um.
4. Lote 8, quando a loja, o miniboss e o boss forem desenvolvidos.

## 13. Dependências

- `spr_estagiario.png` é a referência de traço de quase tudo.
- `che_ratos_neutro.png` é a referência dos outros chefes. `her_cacador_neutro.png` é a dos outros protagonistas.
- `cen_ratos_base.png` é a referência dos outros cenários e do menu. `tela_menu_base.png` é a das demais telas.
- `mol_criatura.png` é a referência das outras molduras, dos versos e dos objetos de interface.
- `ui_brasao.png` é a referência dos ícones.
- Toda ilustração de criatura depende do sprite dela. Toda expressão depende da versão neutra. Todo primeiro plano depende do cenário base.
- Se uma imagem de referência for refeita, confira de novo as que dependem dela.

## 14. Critérios de revisão

Refaça a imagem se qualquer resposta for não.

**Todas**
- O contorno é índigo-tinta, orgânico e de espessura variável?
- As cores são chapadas, com uma única sombra nítida?
- Está livre de texto, letra, número, assinatura e borda?
- O tamanho, a proporção e a transparência estão corretos?

**Personagens**
- Dá para adivinhar espécie e profissão sem ler o nome?
- A silhueta funciona a 100 pixels de altura?
- O objeto de ofício está visível e exagerado?
- O olhar vai para o lado certo e o crachá ou a notificação estão presentes quando pedidos?
- Tem personalidade, sem ficar infantil?
- Nada foi cortado e não há halo no recorte?

**Ilustrações**
- Mostra uma ação, com um só foco?
- O personagem é o mesmo do sprite?
- O essencial sobrevive ao corte de 9% no topo e na base?

**Cenários**
- O lugar da missão é reconhecido de imediato?
- O piso central está limpo e tem dois degraus?
- Funciona cortado em 16:9?

**Molduras, ícones e interface**
- As áreas de texto e número estão lisas?
- A janela da moldura está transparente e na posição pedida?
- O ícone é reconhecível a 24 pixels?

**Aprovação do Lote 0:** coloque as quatro imagens lado a lado. Elas precisam parecer do mesmo jogo, e esse jogo não pode ser confundido com outro que já existe.
