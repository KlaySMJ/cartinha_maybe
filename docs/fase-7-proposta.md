# Proposta da Fase 7: quarta classe

29/12/2026. **Só análise: nada daqui está no jogo, nem foi aprovado ou medido.** Base: seção 13 de `melhorias q eu vi.txt`. Nomes e números são sugestões. Atributos no formato ataque/vida.

K pediu para ignorar a ideia antiga da Vó.

## O espaço que está livre

| Classe | O que ela gasta | Pergunta do turno |
|---|---|---|
| Caçador | Criaturas | Quem eu sacrifico? |
| Shinobi | A arma | Quando eu bato? |
| Hacker | Muitas magias baratas | Em que ordem eu jogo? |
| **A. Mestre de RPG** | Dados | Em que carta eu uso cada número? |
| **B. Viajante do Tempo** | Turnos | Preciso disso agora ou daqui a pouco? |
| **C. Lutador** | A própria vida | Quanto eu aguento apanhar? |
| **D. E-Ghoul** (pedido de K) | A própria mão | O que vale mais no lixo do que na mão? |

## Comparação das três primeiras

| | A. Mestre de RPG | B. Viajante do Tempo | C. Lutador |
|---|---|---|---|
| Fácil de entender | Muito | Médio | Muito |
| Diferente das atuais | Muito | Muito | Médio: o herói na linha de frente lembra o Shinobi |
| Combina com o mundo | Muito: ele conhece as regras do mundo de fantasia | Bem | Bem |
| Maior risco | Turno de azar | Morrer esperando | Ganhar vantagem de graça, porque a vida volta cheia a cada luta |
| Trabalho no motor | Médio | Grande | Pequeno |
| Trabalho na tela | Médio: dados | Grande: fila de cartas | Pequeno |

**Atualização:** depois de ver as três, K pediu uma classe de descarte. É a D, no fim do documento, e passa a ser a recomendação.

**Entre A, B e C: Mestre de RPG.** A graça aparece no primeiro turno, a sorte vira decisão e o tema é a cara do jogo. O B é o mais original para quem já joga bem, mas custa mais. O C é o mais barato de fazer e o menos novo.

---

## A. Mestre de RPG

**História:** narrava uma aventura na mesa da cozinha quando a guilda o invocou. Agora está dentro do jogo e insiste que o reino inteiro está fazendo errado, porque no livro não é assim.

**Visual:** capa de mago por cima do moletom, escudo de papelão com anotações coladas, saco de dados enorme na cintura e lápis atrás da orelha. O poder é um dado gigante caindo na mesa.

**Mecânica, Dados:** no início do seu turno, você rola 2 dados de seis lados. Eles ficam na mesa, com o número à mostra. Algumas cartas pedem um dado: você escolhe qual gastar ao jogar. O que sobra some no fim do turno.

- **"Dado 4+: ..."** é um bônus opcional: a carta funciona sem ele.
- **"Gaste um dado: ..."** é obrigatório.
- **Por que não é só sorte:** o número sai antes da jogada. No Ao Vivo do Hacker, você joga e depois vê o que veio. Aqui, você vê e depois decide.

| Chance com | 2 dados | 3 dados |
|---|---|---|
| Pelo menos um 4 ou mais | 75% | 88% |
| Pelo menos um 1 ou 2 | 56% | 70% |
| Pelo menos um 6 | 31% | 42% |
| Um par | 17% | 44% |

- **Passiva, Dados na Mesa:** os 2 dados por turno.
- **Poder, Rolar de Novo:** role de novo os dados que você ainda não gastou e ganhe mais um. *Requisito:* gastar 4 dados. *Recarga:* 2.

**Tipos de carta**

| Tipo | Ideia |
|---|---|
| Crítico | Quer números altos: efeitos grandes com 5 ou 6 |
| Falha Crítica | Quer 1 e 2: transforma azar em prêmio |
| Miniaturas | Criaturas pequenas que ganham ataque ou vida com o dado |
| Par | Complementar: guarda dois dados iguais para uma carta forte |
| Regra da Casa | Complementar: muda, soma e ganha dados. Serve a todos os outros |

**Baralhos iniciais**

| Baralho | Tipo | Como joga |
|---|---|---|
| Livro Básico | Miniaturas | Enche a mesa e melhora quem entrou com o dado do turno. É o mais simples |
| Só Tiro Um | Falha Crítica | Os números ruins pagam as melhores cartas |
| Vinte Natural | Crítico | Prepara os dados e resolve a luta em um turno |

**Exemplos de cartas**

| Carta | Tipo | Custo | Texto |
|---|---|---|---|
| Miniatura sem Pintura | Criatura | 1 | 1/2. Ao entrar: Dado 4+: recebe +1/+1. |
| Bola de Fogo de Papel | Magia | 1 | Gaste um dado: cause o número dele a uma criatura. |
| Tropeço Heroico | Magia | 2 | Cause 3 de dano a uma criatura. Dado 1 ou 2: cause 6. |
| Lápis e Borracha | Magia | 0 | Some ou tire 1 de um dado seu. |
| Paladina Nível 1 | Criatura | 3 | 3/4. Ao entrar: Dado 5+: bloqueia o próximo dano que sofrer. |
| Ladino da Mesa ao Lado | Criatura | 2 | 2/3. Uma vez por turno, quando você gasta um 1, compre 1 carta. |
| Mapa Quadriculado | Campo | 2 | Por 3 turnos: role 1 dado a mais. |
| Todo Mundo Junto | Magia | 3 | Gaste dois dados iguais: suas criaturas recebem +2/+2. |
| **Especial:** Dragão da Capa do Livro | Criatura | 6 | 5/6. Ao entrar: Dado 6: cause 3 de dano a todos os inimigos. |

**Passivas:** Dado da Sorte (uma vez por luta, o primeiro 1 que você rolar vira 6); Sessão Zero (no primeiro turno de cada luta, role 1 dado a mais); Ficha Decorada (a cada 2 turnos, você pode guardar um dado para o turno seguinte).

- **Forte em:** adaptar-se. A mesma carta serve para defender ou atacar, conforme o dado.
- **Fraco em:** dois números ruins em um turno decisivo, e cartas que ficam pela metade sem dado.
- **Riscos:** com dados demais, o azar some e tudo vira crítico. Sugiro limite de 4 dados na mesa. Lápis e Borracha custa 0, então é a primeira a conferir.
- **O que muda no jogo:** dados na tela, perto da mana; escolha do dado ao jogar a carta; o inimigo simulado precisa aprender a usá-los. O resultado fica salvo com a luta, para sair e voltar não rolar de novo.

---

## B. Viajante do Tempo

**História:** veio do futuro para salvar o reino, mas errou a data. Chegou atrasada, e até hoje chega atrasada em tudo.

**Visual:** roupa de várias épocas ao mesmo tempo (gola renascentista, jaqueta esportiva, bota de astronauta), um relógio em cada pulso, todos com horas diferentes, e meia torrada na boca, porque saiu correndo.

**Mecânica, Adiar N:** você paga a carta agora e ela vai para a **Agenda**, uma fila de até 3 cartas à vista. Depois de N turnos seus, ela chega sozinha, no início do turno, mais forte do que o custo dela permitiria.

- O alvo é escolhido na chegada.
- Criatura adiada ativa o Ao entrar quando chega. Se a mesa estiver cheia, ela espera na Agenda.
- **Passiva, Só Mais Cinco Minutos:** uma vez por turno, você pode adiar por 1 turno qualquer carta da mão, e ela custa 1 a menos. Isso também aproveita a mana que hoje se perde no fim do turno.
- **Poder, Adiantar o Relógio:** todas as cartas da Agenda avançam 1 turno. *Requisito:* 3 cartas suas chegarem. *Recarga:* 3.

**Tipos de carta**

| Tipo | Ideia |
|---|---|
| Agenda | Cartas adiadas e prêmios por cada uma que chega |
| Paradoxo | Repete cartas já usadas na luta |
| Congelar | Atrasa o inimigo: criaturas que perdem o ataque |
| Épocas | Complementar: criaturas que melhoram a cada turno em campo |
| Spoiler | Complementar: olha e arruma o topo do baralho |

**Baralhos iniciais**

| Baralho | Tipo | Como joga |
|---|---|---|
| Compromisso Marcado | Agenda | Planeja dois turnos à frente e junta tudo em um só |
| Volta Aqui | Paradoxo | Poucas cartas boas, usadas mais de uma vez |
| Era do Gelo | Congelar | Segura o inimigo até as criaturas grandes chegarem |

**Exemplos de cartas**

| Carta | Tipo | Custo | Texto |
|---|---|---|---|
| Entrega para Ontem | Magia | 1 | Adiar 1. Cause 5 de dano a uma criatura. |
| Mamãe Neandertal | Criatura | 2 | 1/4. No início do seu turno, recebe +1 de ataque, até +3. |
| Spoiler do Final | Magia | 1 | Veja as 3 cartas do topo do seu baralho. Uma vai para a mão, e as outras voltam na ordem que você quiser. |
| Cavaleiro Pré-Encomendado | Criatura | 2 | Adiar 2. 5/5. |
| Soneca de Cem Anos | Magia | 2 | Uma criatura inimiga perde o próximo ataque. Compre 1 carta. |
| Eu Mesma, Ontem | Criatura | 3 | 2/4. Ao entrar: a última magia comum que você jogou no turno anterior volta para a sua mão. |
| Micro-ondas Temporal | Campo | 3 | Por 3 turnos: quando uma carta sua chega da Agenda, compre 1 carta. |
| Reunião Remarcada | Magia | 1 | Uma carta da Agenda chega agora. |
| **Especial:** Meteoro com Hora Marcada | Magia | 5 | Adiar 3. Cause 10 de dano a todos os inimigos. |

**Passivas:** Agenda Cheia (a Agenda aceita 4 cartas); Chegou Cedo (em cada luta, a primeira carta adiada chega 1 turno antes); Jet Lag (a primeira criatura do inimigo em cada luta espera 1 turno a mais para atacar).

- **Forte em:** turnos de virada e uso de toda a mana.
- **Fraco em:** chefes agressivos. Mana paga agora só defende depois.
- **Riscos:** lutas rápidas não dão tempo de a Agenda pagar; se a recompensa for alta para compensar, as lutas longas ficam fáceis. O Meteoro é o caso extremo. A repetição do Paradoxo precisa de limite por turno.
- **Cuidado de nome:** o Hacker já tem a especial Voltar no Tempo.
- **O que muda no jogo:** fila nova na mesa, já disputada em celular; escolha de alvo no início do turno; o inimigo simulado precisa planejar turnos à frente, o que é a parte mais difícil. Falta decidir se a carta que chega conta no limite da Guerreira Blá-Blá-Blá (sugiro que não).

---

## C. Lutador

**História:** astro de luta livre de ginásio de bairro. Acha que o reino inteiro é um espetáculo combinado e que os chefes são colegas de elenco. Nunca percebeu que apanha de verdade.

**Visual:** largo, de máscara brilhante remendada com esparadrapo, capa de cortina de banheiro e cinturão de campeão grande demais. Quanto menos vida, mais curativos.

**Mecânica, Garra N:** ao jogar a carta, você pode perder N de vida para ela ficar mais forte. Isso não é dano: escudo não anula, e nunca deixa você com menos de 1.

**Mecânica, Virada:** efeito que só vale com metade da vida ou menos.

- **Passiva, Torcida:** a cada 6 de vida que você perde na luta, compre 1 carta.
- **Poder, Golpe Final:** cause 1 de dano a um inimigo para cada 4 de vida que falta ao seu herói, até 6. *Requisito:* perder 8 de vida na luta. *Recarga:* 3.

**Tipos de carta**

| Tipo | Ideia |
|---|---|
| Garra | Paga vida para ter efeitos acima do custo |
| Virada | Fica perigoso com pouca vida |
| Contragolpe | O herói devolve dano a quem o ataca |
| Fã-Clube | Complementar: criaturas que melhoram quando você perde ou restaura vida |
| Vestiário | Complementar: cura, para poder pagar de novo |

**Baralhos iniciais**

| Baralho | Tipo | Como joga |
|---|---|---|
| Estreia no Ginásio | Garra | Troca vida por mesa desde o primeiro turno |
| Contagem até Três | Virada | Vive no limite e vira a luta no fim |
| Pode Bater | Contragolpe | Deixa o inimigo atacar o herói e devolve |

**Exemplos de cartas**

| Carta | Tipo | Custo | Texto |
|---|---|---|---|
| Fã de Carteirinha | Criatura | 1 | 1/2. Garra 2: entra com +1/+1. |
| Cadeirada | Magia | 1 | Cause 2 de dano a uma criatura. Garra 2: cause 4. |
| Juiz Distraído | Criatura | 2 | 2/3. Virada: tem +2 de ataque. |
| Pose para a Foto | Magia | 1 | Até o seu próximo turno, criaturas que atacarem seu herói sofrem 2 de dano. |
| Parceiro de Dupla | Criatura | 3 | 3/4. Uma vez por turno, quando você usa Garra, recebe +1/+1. |
| Gelo no Joelho | Magia | 2 | Restaure 4 de vida. Virada: compre 1 carta. |
| Ginásio Lotado | Campo | 2 | Por 3 turnos: a primeira Garra de cada turno custa 1 de vida a menos. |
| Voadora da Terceira Corda | Magia | 3 | Cause 4 de dano a um inimigo. Garra 3: cause 7. |
| **Especial:** O Rival Mascarado | Criatura | 5 | 5/5. Virada: tem Ímpeto e +3 de ataque. |

**Passivas:** Joelheira (em cada luta, a primeira Garra não custa vida); Entrada com Música (comece cada luta com um Fã 1/1 em campo); Não Foi Nada (uma vez por luta, ao ficar com metade da vida, restaure 3).

- **Forte em:** pressão desde cedo e lutas quase perdidas.
- **Fraco em:** dano direto no herói, como o da Arqueira e o do Rodolf.
- **Riscos:** como a vida volta cheia depois de cada luta, pagar vida pode sair de graça. Com 36 de vida na rodada 10, a Garra pesa bem menos do que com 18 na rodada 1. A soma com Segunda Chance e Kit de Emergência precisa ser medida.
- **Perto demais do que existe:** o herói que luta lembra o Shinobi. Aqui ele não tem arma, e a graça é apanhar. O Contragolpe é a parte que mais separa os dois.
- **O que muda no jogo:** quase nada na tela. A escolha de pagar ou não a Garra aparece ao jogar a carta.

---

## D. E-Ghoul (classe de descarte)

Pedido de K em 29/12: uma classe que mexa com o descarte (ao descartar, invocar de lá, pegar carta de lá). 

**Decisões de K (29/12):** Descartar e Revirar aprovados. Desenterrar e Devorar **não** são palavras-chave: a carta só diz o que faz, por extenso. **Nome da classe: E-Ghoul.**

**Etapas, na ordem de K:**

| Etapa | O quê | Situação |
|---|---|---|
| 1 | Baralho 1, com passiva e poder | Revisto por K em 29/12, com a passiva nova |
| 2 | Baralho 2 | Revisto por K em 29/12 |
| 3 | Baralho 3 | Tema escolhido por K em 29/12. Falta ele revisar as cartas |
| 4 | Recompensas de cada tipo | Guardada para cá, por K: Indireta |
| 5 | Passivas da classe | |
| 6 | Cartas especiais | |

### Personagem: necromante e-girl

**Direção de K (29/12):** a Necromante serve, mas a classe não pode ter nome de classe comum de RPG. Base: uma e-girl. O resto desta ficha é sugestão nossa.

**Opções de nome (K escolheu E-Ghoul)**

| Opção | Por quê |
|---|---|
| **E-Ghoul** (nossa sugestão) | E-girl com ghoul, o morto-vivo. Funciona igual nos três idiomas |
| Trevosa | Gíria brasileira, curta e clara. Precisa de adaptação em inglês e espanhol |
| E-girl | Direto, mas não diz que ela mexe com mortos |

**História:** tem 22 anos e foi invocada de madrugada, no próprio quarto. Mandou "oi, sumido" para um contato antigo, e quem respondeu foi um morto. Descobriu que, neste reino, isso funciona com todos.

**Personalidade:** fala de morte com a calma de quem escolhe filtro de foto. Some da vida dos outros sem avisar e volta como se nada tivesse acontecido.

**Visual:** adulta, cabelo metade preto e metade cereja, delineador borrado, moletom largo de banda, coturno de plataforma enorme e correntes. Fone com orelhas de gato feitas de osso. Um vampiro apaixonado carrega a bolsa dela.

**Cor e selo:** vermelho-cereja, com uma caveira de laço. Rosa fica de fora, porque é a cor da linha de mira.

**Como as mecânicas entram na história**

| No jogo | Na história |
|---|---|
| Descartar | Dar um ghosting: ela some com a carta, sem explicação |
| Ao descartar | O fantasma de quem levou o ghosting |
| Revirar | Procurar nos contatos antigos |
| Invocar do descarte | Mandar "oi, sumido" |

**Baralhos, com nomes provisórios**

| Baralho | Como joga | Tema |
|---|---|---|
| Visualizou e Sumiu | Cartas que você quer descartar | Ghosting e fantasmas |
| Recaída | Descarta criaturas grandes e traz de volta | Ex-namorados mortos-vivos |
| Cemitério de Pets | Enche o descarte e remove tudo em um efeito grande | Bichinhos ressuscitados que voltam com fome |

- **Passiva:** Contatos Antigos (na primeira vez em cada turno que você descartar uma carta, Revirar).
- **Poder:** Oi, Sumido (invoque do seu descarte uma criatura de custo 3 ou menos).

**Cuidados:** nada de live, chat e doação, que já são do baralho Ao Vivo do Hacker. Mortos dela são ex e fantasmas, para não repetir os Esqueletos do Cemitério. Roupa comum, sem apelo sensual.

### Prompt da imagem: E-Ghoul, neutro

Arquivo: `her_eghoul_neutro.png` | 1024×1536 | Transparência: sim | Anexar: `her_hacker_neutro.png` e `her_shinobi_neutro.png`, de `docs/redesign/arte-original`

```text
Crie uma única imagem vertical de 1024×1536, no mesmo estilo das duas imagens anexadas: mesmo contorno, mesma pintura, mesmas proporções de corpo. Use os anexos só como referência de estilo, sem copiar os personagens. Personagem: uma necromante moderna com visual de e-girl gótica, mulher adulta de 22 anos, corpo inteiro, em três quartos virada para a direita. Anatomia: estatura média, pele muito clara com leve tom arroxeado, rosto adulto e anguloso, olheiras suaves, olhos cor de cereja. Cabelo liso na altura do ombro, com franja reta, dividido exatamente ao meio: metade preta, metade vermelho-cereja, com duas mechas compridas na frente do rosto. Silhueta: cabelo liso e reto em cima, moletom enorme e quadrado no meio, pernas finas e botas gigantes embaixo. Roupa: moletom preto-arroxeado muito largo, que vai até o meio da coxa, com estampa simples de caveira de laço sem nenhuma letra, mangas compridas listradas de preto e cereja cobrindo metade das mãos; calça cargo preta larga com correntes prateadas penduradas; coturnos pretos de plataforma exagerada, com fivelas em forma de osso. Acessórios: fone de ouvido grande com orelhas de gato feitas de osso; gargantilha preta com um pequeno pingente de caveira; unhas pretas; delineador borrado que escorre um pouco sob um dos olhos; dois corações pequenos desenhados na bochecha. Na mão direita, erguida na altura do peito, um celular com capinha de caixão e a tela acesa e em branco, voltada para ela. Da tela sai um fantasminha branco-azulado, pequeno e tímido, subindo em espiral de fumaça e olhando para ela com cara de apaixonado. A outra mão está relaxada, com dois dedos em V para baixo, sem vontade. Expressão: tédio absoluto, pálpebras pesadas, meio sorriso de canto, como quem acabou de mandar mensagem para alguém que não devia. Pose: de pé, peso em uma perna só, um pé virado para dentro, ombros caídos. Traço que a distingue: o cabelo metade preto e metade cereja e o fantasma saindo do celular. O rosto, o fone, o celular e o fantasma ficam todos acima da cintura. Paleta: moletom #2E2440, cereja #C2183F, preto do cabelo #1E1830, osso #EFE3CC, fantasma e luz da tela #A9E8F0, prata #C9CEE2, pele #EBD3DA. Separe bem os tons escuros entre si com sombra violeta e filete claro de luz na borda, para a figura não virar uma mancha preta. Nada de rosa-choque, para não lembrar a personagem de cabelo rosa do anexo. Roupa comum e fechada, sem decote, sem pele à mostra no tronco e sem apelo sensual. Enquadramento: figura ocupa 90% da altura, pés a 5% da base, cabeça inteira dentro do terço superior, 6% de folga nas laterais, nada cortado. Câmera na altura do peito, sem distorção. Estilo: ilustração 2D cartunesca de fantasia para jogo de cartas, humor seco, sem ar infantil. Contorno índigo-tinta #241C3B, grosso por fora e fino por dentro. Cores chapadas com sombra gráfica de borda nítida puxada para o violeta. Mãos com cinco dedos, bem desenhadas. Luz quente do alto à esquerda, contraluz fria discreta à direita. PNG com fundo totalmente transparente (canal alfa real), sem chão, sem sombra projetada, sem brilho espalhado atrás da figura e sem halo claro no recorte. Sem texto, letras, números, logotipo, borda ao redor da imagem, assinatura ou marca-d'água; a tela do celular fica em branco. Sem realismo, óleo, render 3D, degradê suave, brilho plástico, clip-art ou emoji. Design original, sem semelhança com personagens existentes.
```

### Etapa 1: Visualizou e Sumiu (tipo Ghosting)

**Ideia:** cartas que valem jogadas e valem de novo quando você some com elas. É o baralho liberado desde o começo e o mais simples dos três.

- **Passiva, Contatos Antigos:** na primeira vez em cada turno que você descartar uma carta, Revirar. (Opção A, escolhida por K em 29/12.)
- **Poder, Oi, Sumido:** escolha uma criatura de custo 3 ou menos no seu descarte e invoque-a. *Requisito:* descartar 3 cartas (era 4). *Recarga:* 5 (K; era 3).

**Regras da passiva:** a carta que você acabou de descartar não aparece no Revirar. Com o descarte vazio, nada aparece. Primeiro o Ao descartar faz efeito, depois vem o Revirar.

| Qtd. | Carta | Tipo | Custo | Texto |
|---|---|---|---|---|
| 2 | Contatinho | Criatura | 1 | 2/2. Ao entrar: descarte 1 carta. Ao descartar: cause 1 de dano a um inimigo aleatório. |
| 1 | Namorado Vampiro | Criatura | 1 | 1/2. Uma vez por turno, quando você descarta uma carta, recebe +1/+1. |
| 1 | Três da Manhã | Magia | 1 | Revirar. A carta escolhida custa 1 a menos neste turno. |
| 2 | Bloqueado | Magia | 2 | Ao jogar ou descartar: cause 3 de dano a uma criatura e compre 1 carta. |
| 2 | Ex Ghost | Criatura | 2 | 2/3. Ao descartar: invoque um Fantasminha 1/1. |
| 1 | BFF | Criatura | 3 | 3/3. Ao entrar: descarte 1 carta. Compre 1 carta. |
| 1 | Textão | Magia | 3 | Cause 3 de dano a um inimigo aleatório. Embaralhe no seu baralho 5 cartas aleatórias do seu descarte. |

**Curva:** quatro de custo 1, quatro de 2, duas de 3.

Cartas revistas por K em 29/12. **Leituras nossas, a confirmar:** o Contatinho mantém o Ao descartar que já tinha; no Bloqueado descartado, você também escolhe o alvo, e sem criatura em campo ele só compra; o Textão acerta um único inimigo, que pode ser o chefe; o Namorado Vampiro mantém o efeito do Namorado Esqueleto.

- **Forte em:** começo rápido e carta útil na mão até o fim.
- **Fraco em:** só 3 cartas descartam (2 Contatinhos e a BFF). Sem elas, o baralho anda devagar.
- **Risco 1, Bloqueado:** descartado, dá 3 de dano e 1 carta sem custar a mana dele. Agora exige jogar uma carta que descarte, então não se repete de graça.
- **Risco 2, fim de baralho:** o Bloqueado e a BFF compram do baralho. Ficou menor com a passiva nova, mas é o primeiro número a conferir.
- **Risco 3, Namorado Vampiro:** jogado no turno 1, cresce +1/+1 em cada turno com descarte. **Decisão de K (29/12): fica sem limite, e o inimigo aprende a focar nele.**
- **Passiva:** trocada. A versão antiga descartava de graça todo turno. K viu também Revirar no lugar da compra e a antiga a cada 2 turnos.

**Como o inimigo vai focar o Namorado Vampiro** (para quando a classe entrar no jogo)

Hoje o inimigo mede uma criatura só pelo ataque e pela vida do momento. O Namorado recém-jogado, 1/2, vale 3 pontos, e as magias de remoção em geral só miram quem vale 4 ou mais. Ele seria ignorado justamente quando é fácil de matar.

1. **Marca de ameaça na carta** (`ameaca`, um número somado em `value`, em `src/engine/ai/index.js`). Com +4, ele vale 7 desde o turno 1: vira alvo de remoção e o ataque preferido.
2. **Bater mesmo sem matar.** Hoje, um golpe que não mata vale o mesmo em qualquer alvo. Quem tem a marca passa na frente, para o dano se juntar nele.
3. **Não se jogar fora.** O inimigo não perde uma criatura boa só para arranhar o Namorado, e vencer a luta continua vindo primeiro.
4. **Calado, ele perde a marca,** porque para de crescer.

A marca fica só em cartas da E-Ghoul, para não mudar a dificuldade das outras classes. O `npm run treinar` não serve para isso: ele ensina o jogador simulado, e o inimigo segue regras fixas. Testes: remoção vai nele no turno 1; entre dois alvos, o ataque vai nele; dano letal no herói vem antes.

**Limite:** chefe sem remoção e com a mesa vazia não alcança o Namorado nos primeiros turnos. Isso só dá para medir com a classe no jogo.

### Etapa 2: Recaída (tipo Recaída)

**Ideia:** descartar uma criatura grande e trazê-la de volta barata. São os ex dela: ela some com eles, sente falta e manda "oi, sumido".

O nome mudou porque Oi, Sumido já é o poder. A passiva e o poder são os mesmos do baralho 1.

| Qtd. | Carta | Tipo | Custo | Texto |
|---|---|---|---|---|
| 1 | Story Apagado | Magia | 1 | Descarte 1 carta. Compre 1 carta. |
| 2 | Ex Nerd | Criatura | 1 | 1/2. Se for invocado do descarte, gere na sua mão uma magia aleatória da E-Ghoul. |
| 2 | Amiga Falsa | Criatura | 2 | 2/3. Ao entrar: descarte 1 carta. Se for uma criatura, recebe +1/+1. |
| 1 | Crush Zumbi | Criatura | 3 | 3/3. Se for invocado do descarte, recebe +1/+2. |
| 2 | Saudade | Magia | 3 | Invoque do seu descarte uma criatura de custo 5 ou menos. |
| 1 | Ex da Academia | Criatura | 5 | 5/6. Atropelar. Se for invocado do descarte, tem Investida. |
| 1 | Ex Tóxico | Criatura | 5 | 5/5. Se for invocado do descarte, cause 2 de dano a todas as criaturas inimigas. |

**Curva:** três de custo 1, duas de 2, três de 3, duas de 5. Sete criaturas. Três cartas descartam.

Cartas revistas por K em 29/12. A Indireta (magia de custo 1: cause 2 de dano a uma criatura; se você descartou uma carta neste turno, cause 4) saiu daqui e fica guardada para as recompensas. Leitura nossa: "magia de necromante" é qualquer magia da E-Ghoul, sorteada.

**Regras:** a criatura invocada do descarte não ativa o Ao entrar e espera um turno para atacar, a não ser que tenha Investida. Se morrer, volta para o descarte e pode ser chamada de novo. Criatura com Tributo não pode ser invocada do descarte.

**Exemplo:** no turno 1, Story Apagado descarta o Ex da Academia e compra 1 carta. No turno 3, Saudade traz o 5/6 com Atropelar, que ataca no mesmo turno pela Investida.

- **Forte em:** criatura grande no turno 3, e ela volta mesmo depois de morrer.
- **Fraco em:** mão sem uma das três peças (descartar, ex e Saudade), captura e criatura calada, porque o baralho aposta em poucas criaturas.
- **Risco 1, constância:** com 6 cartas vistas até o turno 3, as três peças aparecem juntas em 70% das lutas, sem contar a troca inicial. Decisão de K: Saudade continua a 3.
- **Risco novo:** sem a Indireta, o baralho não tem magia de dano. Quem limpa a mesa é o Ex Tóxico e o que vier do Ex Nerd.
- **Risco 2, repetição:** Revirar pode devolver a própria Saudade. O custo de 3 segura, mas é o segundo número a conferir.

### Etapa 3: Cemitério de Pets (tipo Pets)

**Ideia:** encher o descarte e gastá-lo em efeitos grandes. Ela ressuscita bichinhos de estimação, e eles voltam com fome: remover cartas do descarte é dar comida para eles. **Tema escolhido por K em 29/12**, depois de ver rituais no quarto, signos e evento de anime (recusado porque anime já é do Shinobi).

**Remover** não é palavra-chave: a carta sai do descarte até o fim da luta, e você escolhe quais. No próximo combate, ela está de volta no baralho.

| Qtd. | Carta | Tipo | Custo | Texto |
|---|---|---|---|---|
| 2 | Enterrar no Quintal | Magia | 1 | Descarte até 2 cartas. Compre a mesma quantidade. |
| 1 | Carinho na Barriga | Magia | 1 | Descarte 1 carta. Restaure 4 de vida. |
| 1 | Gato de Sete Mortes | Criatura | 2 | 1/4. Uma vez por turno, quando uma carta sai do seu descarte, recebe +1 de ataque. |
| 2 | Hamster Imortal | Criatura | 2 | 2/3. Ao entrar: remova até 2 cartas do seu descarte. Recebe +1/+1 para cada uma. |
| 1 | Latidos de Madrugada | Campo | 2 | Por 3 turnos: no fim do seu turno, remova 1 carta do seu descarte e cause 2 de dano a um inimigo aleatório. |
| 1 | Vira-Lata Desenterrado | Criatura | 3 | 3/3. Ao entrar: descarte 1 carta. Se for uma magia, cause 2 de dano a uma criatura inimiga aleatória. |
| 1 | Poodle do Inferno | Criatura | 4 | 3/4. Ao entrar: remova até 3 cartas do seu descarte. Cause 1 de dano a todas as criaturas inimigas para cada uma. |
| 1 | Hora da Ração | Magia | 4 | Remova todas as cartas do seu descarte. Cause 1 de dano a um inimigo aleatório para cada uma, até 10. |

**Curva:** três de custo 1, quatro de 2, uma de 3, duas de 4. Quatro cartas descartam.

**A decisão do baralho:** cada carta removida é uma a menos para Revirar. Dar comida agora ou juntar para a Hora da Ração?

**O Gato** conta qualquer saída: Revirar, invocar ou remover. Por isso serve aos três baralhos.

**Exemplo, turno 4:** com 3 cartas no descarte, o Poodle remove as 3 e causa 3 de dano a todas as criaturas inimigas. O Gato, em campo, recebe +1 de ataque.

- **Forte em:** limpar mesas cheias e fechar a luta sem precisar atacar.
- **Fraco em:** primeiros turnos, com o descarte vazio, e lutas longas depois de gastar tudo.
- **Risco 1, fim de baralho:** Enterrar no Quintal compra até 2 cartas, e há duas cópias.
- **Risco 2, Poodle:** 3 de dano em todas no turno 4 pode ser demais. O primeiro corte seria remover até 2.

### Opções que K viu antes

| Opção | Quem é | O descarte é | Defeito que dá para ver | Contra |
|---|---|---|---|---|
| **1. Mágico** (nossa sugestão) | Mágico de festa infantil, invocado no meio do show. Em um reino com magia de verdade, a dele é truque | A cartola | Cartas caindo da manga, pombo no ombro e coelho que não obedece | Precisa ficar longe da Feiticeira Indecisa no visual |
| 2. Duelista | Herói de anime de cartas. Narra cada jogada, e é o único que sabe que está em um jogo de cartas | O cemitério, como nesses jogos | Cabelo enorme e pontudo, braço cheio de cartas, pose para tudo | Um só tipo de piada, e as criaturas ficam sem tema próprio |
| 3. Guaxinim | Puxado da caçamba de um mercado. Para ele, nada é lixo | A lixeira | Tampa de lixeira de escudo e pizza velha na mão | Único herói que não é gente |
| 4. Necromante | Adolescente gótica que só queria assustar os pais e levantou mortos de verdade | O cemitério | Maquiagem borrada, fone de ouvido e esqueleto que a abraça | Tema mais comum, e o jogo já tem muitos esqueletos |
| 5. Acumuladora | Não joga nada fora, porque um dia vai precisar | O quartinho da bagunça | Mochila maior que ela, com um abajur saindo de cima | Perto da sucata do terceiro baralho do Hacker |

**Por que o Mágico:** as mecânicas se explicam sozinhas. Descartar é fazer sumir, Revirar é enfiar a mão na cartola, e trazer uma criatura do descarte é o truque do coelho. Também dá três baralhos com cara própria: truques com cartas, bichos da cartola e números perigosos (serrar ao meio, caixa de espadas). O nome é curto, como os das outras classes.

### Exemplo completo com o Guaxinim (antigo, só como referência)

**História:** a guilda tentou invocar um herói lendário e puxou o que estava na caçamba de trás de um mercado. Para ele, nada é lixo, tudo ainda serve, e o reino joga fora coisas ótimas.

**Visual:** guaxinim baixinho e redondo, com tampa de lixeira de escudo, capa de saco plástico e uma fatia de pizza velha guardada para depois. Atrás dele, uma lixeira que enche conforme o descarte cresce.

### Mecânicas

| Palavra | O que faz |
|---|---|
| **Descartar** | Uma carta da sua mão vai para o descarte. Você escolhe qual, a não ser que a carta diga outra coisa |
| **Ao descartar: ...** | Efeito que ativa quando a carta sai da mão para o descarte |
| **Revirar** | Aparecem 3 cartas sorteadas do seu descarte. Uma vai para a sua mão |

O ciclo é: **descartar enche o descarte, e o resto da classe aproveita o que está lá.** Invocar do descarte e remover cartas dele são efeitos escritos nas cartas, sem palavra própria.

- **Passiva, Nada se Perde:** uma vez por turno, descarte uma carta da mão para Revirar. A carta que você acabou de descartar não aparece.
- **Poder, Virar a Lixeira:** invoque do seu descarte uma criatura de custo 3 ou menos. *Requisito:* descartar 4 cartas. *Recarga:* 3.

**Por que a passiva não compra do baralho:** hoje o baralho de 10 cartas acaba no turno 7. Se a classe comprasse uma carta a mais por turno, perderia por fim de baralho, como aconteceu com o Hacker. Trocar uma carta por outra do descarte melhora a mão sem gastar o baralho.

**Regras que evitam confusão**
- Só conta como descartar o que sai da mão por efeito. Magia usada, criatura morta, carta trocada no começo e compra com a mão cheia vão para o descarte, mas não ativam "Ao descartar".
- Criatura invocada do descarte não ativa o Ao entrar, como já vale para toda invocação, e espera um turno para atacar.
- Ela volta para o descarte se morrer, então pode ser invocada de novo.
- Criatura com Tributo não pode ser invocada do descarte. Sem isso, o T. Rex 9/9 entraria de graça no terceiro turno.
- Fichas e cópias não ficam no descarte.

### Tipos de carta

| Tipo | Ideia |
|---|---|
| Sobras | Cartas que você quer descartar, por causa do Ao descartar |
| Retorno | Descarta uma criatura cara e a traz de volta barata |
| Banquete | Enche a lixeira e remove tudo em um efeito grande |
| Monte | Complementar: fica mais forte quanto maior o descarte |
| Reciclagem | Complementar: devolve cartas ao baralho e à mão. Segura o fim de baralho |

Monte e Banquete se atrapalham de propósito: um quer guardar, o outro quer gastar.

### Baralhos iniciais

| Baralho | Tipo | Como joga |
|---|---|---|
| Saco Rasgado | Sobras | Descarta todo turno e ganha duas vezes com a mesma carta. É o mais simples |
| Móvel na Calçada | Retorno | Joga fora uma criatura enorme e a coloca em campo cedo |
| Rodízio da Madrugada | Banquete | Junta lixo por alguns turnos e resolve a luta de uma vez |

### Exemplos de cartas

| Carta | Grupo | Tipo | Custo | Texto |
|---|---|---|---|---|
| Banana Passada | Sobras | Magia | 1 | Cause 2 de dano a uma criatura. Ao descartar: cause 2 de dano a uma criatura inimiga aleatória. |
| Gambá Dramático | Sobras | Criatura | 2 | 2/3. Ao descartar: finge de morto e entra em campo como 1/1. |
| Pizza de Ontem | Sobras | Magia | 2 | Restaure 4 de vida. Ao descartar: restaure 2. |
| Gaivota Ladra de Batata | Sobras | Criatura | 2 | 2/2. Ao entrar: descarte 1 carta e compre 1. |
| Sofá na Calçada | Retorno | Criatura | 5 | 4/7. |
| Mão na Lixeira | Retorno | Magia | 3 | Invoque do seu descarte uma criatura de custo 5 ou menos. |
| Festa na Caçamba | Banquete | Magia | 3 | Remova até 6 cartas do seu descarte. Cause 1 de dano a um inimigo aleatório para cada uma. |
| Pombo Gourmet | Banquete | Criatura | 3 | 2/4. Ao entrar: remova até 3 cartas do seu descarte. Recebe +1/+1 para cada uma. |
| Montanha de Tralha | Monte | Criatura | 4 | 1/6. Tem +1 de ataque para cada 3 cartas no seu descarte, até +4. |
| Achado Não É Roubado | Reciclagem | Magia | 1 | Revirar. A carta custa 1 a menos neste turno. |
| Dia da Coleta | Reciclagem | Magia | 2 | Embaralhe 4 cartas do seu descarte no baralho. Compre 1 carta. |
| **Especial:** Rei da Caçamba | | Criatura | 6 | 4/5. Ao entrar: invoque do seu descarte duas criaturas de custo 3 ou menos. |
| **Especial:** Caminhão de Lixo | | Magia | 4 | Descarte a sua mão. Compre 3 cartas. |

O Sofá não tem efeito, e K não gosta de carta assim. Se a classe for escolhida, ele ganha um: por exemplo, bloquear o primeiro dano quando vem do descarte.

**Passivas:** Estômago de Aço (em cada luta, o primeiro Ao descartar ativa duas vezes); Lanche Guardado (em cada luta, a primeira carta que você Revirar custa 2 a menos); Faro de Lixeira (Revirar mostra 4 cartas em vez de 3).

### Um turno de exemplo

Turno 3, com Mão na Lixeira, Sofá e Banana na mão. Você usa a passiva e descarta o Sofá, que custa 5 e ainda não dava para jogar. Depois joga Mão na Lixeira por 3 de mana e o Sofá 4/7 entra em campo, dois turnos antes do normal. A Banana fica para o turno seguinte.

### Análise

- **Forte em:** nunca ter carta inútil na mão, e lutas longas, porque o descarte vira uma segunda mão.
- **Fraco em:** começo da luta, com a lixeira vazia, e mão curta: cada descarte custa uma carta.
- **Diferença para as outras:** o Caçador ganha quando a criatura morre em campo. Aqui o prêmio vem de jogar fora o que está na mão. A Nuvem do Hacker embaralha Scripts no baralho e não mexe no descarte.
- **Com as neutras e o Freela:** funciona com qualquer carta, porque a passiva descarta e revira qualquer uma.

| Risco | Como segurar |
|---|---|
| Criatura grande cedo demais | Limite de custo em toda carta que invoca do descarte, e nada de Tributo |
| Repetir a mesma carta boa todo turno | Revirar sorteia 3, e a passiva é uma vez por turno |
| Mão vazia no turno 4 | Cartas que descartam também compram ou põem algo em campo |
| Turno demorado | Um Revirar da passiva por turno, com só 3 cartas para ler |

**O que muda no jogo:** trabalho médio. O motor já guarda o descarte e sabe invocar e pegar cartas de lá, e a tela já mostra a pilha e a escolha entre 3 cartas. Falta escolher uma carta da mão para descartar, os ganchos do Ao descartar e ensinar o inimigo simulado a decidir o que jogar fora.

---

## O que vale para qualquer uma

- **Conteúdo mínimo:** 3 baralhos de 10 cartas, 5 tipos de recompensa, 8 especiais e 7 passivas, como as classes atuais. Dá por volta de 65 a 75 cartas, cada uma com desenho e textos em três idiomas.
- **Também entram:** 2 poderes alternativos, conquistas, Descobertas, símbolo no selo das cartas, sons, Ficha da Guilda e Serviço do Dia.
- **Ordem sugerida:** um baralho e a mecânica primeiro, com desenhos provisórios. Você joga e só então vêm os outros dois.
- **Quando:** o PRD pede que os três baralhos das classes atuais estejam prontos e validados antes.

## O que falta decidir

| # | Pergunta | Sugestão |
|---|---|---|
| 1 | Qual classe? | **Resolvido por K: D, E-Ghoul** |
| 2 | Ela vem liberada ou trancada? | Trancada: vencer uma run com qualquer classe |

Depois da escolha, o próximo passo é detalhar só a escolhida: as 10 cartas de cada baralho, para você revisar na planilha, como na Fase 6.
