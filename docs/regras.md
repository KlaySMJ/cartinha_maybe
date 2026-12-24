# Guild for Hire: documento de regras (v0.1)

Nome do jogo e das classes são provisórios.

**Como ler:** tudo que está marcado com **[S1]**, **[S2]** etc. é sugestão minha e depende da sua aprovação. O que não tem marca veio do seu texto ou das nossas conversas. Nenhum número foi testado ainda: vida, custos e atributos são pontos de partida para o protótipo.

**Vocabulário:** "rodada" é cada luta da run (1 a 10). "Turno" é a vez de um dos lados dentro da luta. "Inimigo", no texto de uma carta, pode ser o herói ou uma criatura do outro lado.

## O mundo

Uma guilda de fantasia medieval tentou invocar heróis lendários e errou. Vieram hackers, entregadores e máquinas de refrigerante. Eles ficaram, e o reino se modernizou. Os aventureiros clássicos perderam o emprego, e a guilda agora contrata quem aparecer. O tom é de paródia aberta de gêneros e clichês, com personagens e nomes próprios. O miniboss e o boss são de fantasia comum.

---

# 1. Regras completas

## 1.1 Objetivo e preparação

- Vence quem zerar a vida do oponente. A vida do jogador cresce com a run: 12 na rodada 1 e mais 2 por rodada, até 30 no boss. **[S44]**
- Vida, mana, deck, arma e todos os efeitos voltam ao estado inicial a cada luta. As cartas usadas ou destruídas voltam ao deck.
- Cada lado começa com 3 cartas. O jogador pode trocar quantas quiser, uma única vez. As trocadas voltam ao deck, que é embaralhado.
- O inimigo não troca cartas. **[S1]**
- O jogador sempre começa e já compra uma carta no primeiro turno.
- Cura não passa da vida inicial. **[S2]**

## 1.2 O turno

1. **Início:** a mana máxima sobe 1 (de 1 até 7) e é toda recuperada. O inimigo começa com 1 a mais: tem 2 no primeiro turno e chega a 7 um turno antes. **[S45]** Recargas e durações diminuem 1.
2. **Compra:** 1 carta.
3. **Ação:** jogar cartas, atacar e usar o poder heroico, em qualquer ordem.
4. **Fim:** terminam os efeitos que valem "neste turno".

- Mana não usada não passa para o turno seguinte. **[S3]**
- Descontos nunca reduzem o custo abaixo de 0. **[S4]**

## 1.3 Mão e fim do deck

- A mão tem limite de 7 cartas. Ao comprar com a mão cheia, a carta vai para o descarte.
- Com o deck vazio, cada compra vira um **Quebra-Galho**: criatura 1/1, custo 0.
- Quem comprar o quinto Quebra-Galho perde na hora, mesmo que ele seja descartado por mão cheia.
- A regra vale para os dois lados.
- O descarte não volta para o deck durante a luta. **[S5]**

Sem compras extras, um deck de 10 cartas acaba no turno 7 e causa derrota no turno 12. Cada carta a mais dá um turno a mais.

## 1.4 Ataque

- Uma criatura espera um turno para atacar e depois ataca uma vez por turno.
- O dono escolhe o alvo. Só é possível atacar o herói se **não houver criaturas no lado dele**.
- Isso é verificado a cada ataque: se a primeira criatura limpar a mesa, a segunda já pode atacar o herói.
- Se o herói for o único alvo possível, a criatura o ataca direto, sem precisar escolher.
- Criaturas em combate causam dano uma à outra ao mesmo tempo. O herói atacado não revida.
- O dano em criaturas não se cura no fim do turno. **[S6]**
- Magias ignoram essa restrição: se o texto permitir, atingem o herói com a mesa ocupada. **[S7]**
- Se os dois heróis perderem ao mesmo tempo, o jogador perde.

## 1.5 Palavras-chave

| Palavra | Efeito |
|---|---|
| **Atropelar** | Ao atacar uma criatura, o dano que passar da vida restante dela atinge o herói. Não vale ao se defender. |
| **Esquivo** | Pode atacar o herói mesmo com a mesa inimiga ocupada. Pode ser atacado normalmente. |
| **Investida** | Pode atacar no turno em que entra. |
| **Ao entrar** | Ativa quando a criatura é jogada da mão. Não ativa se ela for invocada por um efeito. **[S8]** |
| **Ao morrer** | Ativa quando a criatura morre, inclusive por tributo ou sacrifício. |

## 1.6 Tipos de carta

**Criatura:** ocupa uma das 3 colunas do seu lado. Você escolhe a coluna livre ao jogá-la, e ela **fica no mesmo lugar** até sair de campo, mesmo que outra morra. Com a mesa cheia, só entram as que exigem tributo.

**Magia comum:** faz efeito e vai para o descarte.

**Equipamento:** ligado a uma criatura de qualquer lado. Em criatura inimiga, funciona como maldição.
- Cada criatura leva 1. Um novo substitui o anterior, seja ele bom ou ruim.
- Ao sair de campo, vai para o descarte de quem o jogou.
- Ao perder um bônus de vida, a vida atual só diminui se estiver acima do novo máximo. **[S9]**

**Magia de campo:** fica ativa indefinidamente ou pelo tempo escrito. Cada lado mantém 1, e uma nova substitui a anterior. A duração conta os turnos de quem a jogou. **[S10]**

**Arma (só do Shinobi):** ver a seção 2.2. Não conta como magia nem como equipamento. **[S11]**

Equipamentos e magias de campo contam como magia para efeitos como "ao jogar uma magia". **[S12]**

**Ficha** é uma criatura criada por efeito. Ela ocupa espaço, pode ser tributada e some do jogo ao morrer, sem ir para o descarte. O Quebra-Galho some da mesma forma. **[S13]**

## 1.7 Tributo

1. Escolha a carta e as suas criaturas que serão tributadas. Até confirmar, dá para cancelar.
2. Pague a mana.
3. As criaturas tributadas morrem, e seus efeitos de Ao morrer ativam.
4. A nova criatura entra na coluna escolhida, que pode estar livre ou ser a de uma das tributadas.

- O tributo é exigido mesmo com espaços livres.
- Valem fichas, Quebra-Galhos e criaturas recém-invocadas. Também valem as que já atacaram no turno. **[S14]**
- **A coluna da nova criatura fica reservada.** Se um Ao morrer invocar fichas, elas só ocupam as colunas restantes. Sem isso, uma ficha poderia bloquear a carta já paga. **[S15]**

## 1.8 Casos especiais

- **Mortes ao mesmo tempo:** ativam primeiro os efeitos do lado de quem está jogando, da esquerda para a direita. **[S16]**
- **Coluna das fichas:** a que surge por Ao morrer entra na coluna de quem morreu, se estiver livre. As outras invocações do jogador usam a coluna livre mais à esquerda. **[S41]**
- **Colunas do inimigo:** ele sorteia a coluna livre de cada criatura que joga ou invoca. **[S45]**
- **Invocar sem espaço:** a criatura que não couber é perdida. **[S17]**
- **Alvo que some antes do efeito:** o efeito não faz nada. **[S18]**
- **Magia que exige alvo:** não pode ser jogada sem um alvo válido. **[S19]**
- **Efeitos "aleatórios":** escolhem só entre alvos válidos, e a escolha aparece na tela. **[S20]**

## 1.9 Poder heroico

- Não custa mana. O requisito é cumprido **uma vez por luta** e o progresso aparece na tela.
- Depois de liberado, pode ser usado já no mesmo turno e entra em recarga. **[S21]**
- Recarga 3 significa: usado no turno 5, volta no turno 8. **[S22]**

## 1.10 O inimigo

O jogador vê a passiva, a mana e o número de cartas na mão do inimigo, mas não quais são. Inimigos podem quebrar regras, desde que isso apareça antes da luta e só a partir da rodada 3. **[S23]**

**Decisão do inimigo, nesta ordem [S24]:**
1. Se puder vencer neste turno, vence.
2. Joga magias que destroem ou enfraquecem a criatura mais forte do jogador.
3. Joga criaturas com Investida.
4. Ataca. Prefere trocas em que destrói sem morrer, depois trocas de igual valor. Ataca o herói sempre que puder, se não houver uma troca melhor. Não faz ataques em que só ele perde.
5. Gasta o resto da mana na carta mais cara possível. Só tributa se a nova criatura valer mais que as perdidas.

**Tamanho do deck inimigo:** sempre maior que o do jogador na mesma rodada: 12, 15 e 18 cartas nas rodadas 1 a 3. **[S25]**

## 1.11 A run

São 10 rodadas, com inimigo sorteado entre pelo menos 3 variações. Perder reinicia a run.

| Rodada | Pacote de cartas | Extra ao vencer | Deck ao entrar* | Sua vida [S44] | Vida do inimigo [S26] | Meta de vitória [S27] |
|---|---|---|---|---|---|---|
| 1 | 3 cartas | | 10 | 12 | 12 a 14 | 98% |
| 2 | 3 cartas | Passiva | 13 | 14 | 16 a 18 | 97% |
| 3 | 3 cartas | Carta especial | 16 | 16 | 20 a 22 | 95% |
| 4 | 3 cartas | | 20 | 18 | 24 | 94% |
| **5 (miniboss)** | 2 cartas | Passiva e loja | 23 | 20 | 32 | 85% |
| 6 | 2 cartas | Carta especial | 25 | 22 | 28 | 94% |
| 7 | 2 cartas | | 28 | 24 | 32 | 92% |
| 8 | 2 cartas | | 30 | 26 | 36 | 90% |
| 9 | 2 cartas | Carta especial | 32 | 28 | 40 | 88% |
| **10 (boss)** | | Fim da run | 35 | 30 | 50 | 68% |

\* Aceitando todos os pacotes e sem usar a loja. As metas multiplicadas dão cerca de 34%, ou 1 vitória em 3 runs.

**Pacotes**
- O jogador escolhe 1 entre 3 pacotes e leva todas as cartas dele.
- Cada pacote segue um arquétipo e pode ter 2 cópias da mesma carta. Os 3 oferecidos são de arquétipos diferentes. **[S28]**
- No máximo 1 carta neutra por pacote. **[S29]**
- O jogador pode recusar os 3 e, em troca, remover 1 carta do deck.
- Não há limite de cópias. Cada carta especial só aparece se ainda não foi obtida na run. **[S30]**
- O deck nunca fica com menos de 8 cartas. **[S31]**

**Passivas:** 1 entre 3, sendo 2 da classe e 1 geral. Valem até o fim da run.

**Cartas especiais:** 1 entre 3, de um conjunto de 8 por classe. **[S32]**

**Loja (após o miniboss):** 3 pontos, válidos só naquela visita. Cada ponto remove uma carta ou adiciona uma carta aleatória da classe, às cegas.

**Ordem das recompensas:** pacote, passiva, carta especial e, por último, loja. **[S33]**

**Salvamento:** é possível sair e continuar a run, recomeçando a luta atual. Desbloqueios entre runs ficam para depois do protótipo e liberam opções novas, sem aumentar a força. **[S34]**

---

# 2. Classes

Todas as cartas, passivas de classe e poderes desta seção são sugestões. **[S35]** Atributos no formato ataque/vida.

## 2.1 Caçador

Um chefe de equipe muquirana que contrata mercenários baratos e troca de pessoal no meio do serviço. **Troca criaturas por mais criaturas.**

- **Passiva, Reposição:** na primeira vez em cada turno que uma criatura sua morre, sua próxima criatura custa 1 a menos. Não acumula.
- **Poder heroico, Hora Extra:** suas criaturas em campo recebem +1/+1. *Requisito:* 5 criaturas suas entraram em campo, contando fichas. *Recarga:* 3.

| Qtd. | Carta | Tipo | Custo | Atributos e texto |
|---|---|---|---|---|
| 2 | Goblin Estagiário | Criatura | 1 | 1/1. Ao morrer: invoque um Substituto 1/1. |
| 2 | Cavaleiro Desempregado | Criatura | 2 | 2/3 |
| 2 | Entregadora Fantasma | Criatura | 2 | 2/1. Esquivo. |
| 1 | Capanga Apressado | Criatura | 3 | 3/2. Investida. |
| 1 | Orc Segurança | Criatura | 4 | 6/5. Tributo 1. Atropelar. |
| 1 | Rescisão | Magia comum | 1 | Destrua uma criatura sua. Cause 3 de dano a uma criatura inimiga. |
| 1 | Adicional de Risco | Equipamento | 1 | +1/+1. Ao morrer: cause 2 de dano a um inimigo aleatório. |

**Arquétipos**
- **Descartáveis:** baratos, com efeitos de Ao morrer. Servem de tributo.
- **Brutamontes:** exigem tributo e usam Atropelar para furar a mesa.
- **Ligeiros:** Investida e Esquivo, para vencer cedo.

## 2.2 Shinobi

Um ninja dramático de um clã que perdeu espaço para câmeras de segurança. **Troca criaturas por dano do herói.**

**Regras próprias**
- **Arma:** tem ataque e durabilidade. O herói ataca uma vez por turno, já no turno em que a equipa, e gasta 1 de durabilidade. Segue a regra da mesa vazia e recebe o dano da criatura atacada.
- Só há 1 arma por vez. Ao quebrar ou ser trocada, suas melhorias somem.
- **Em campo:** bônus pequeno na arma enquanto a criatura vive.
- **Oferenda:** bônus maior quando a criatura é sacrificada. Uma vez por turno, sem custo, o Shinobi pode sacrificar uma criatura com Oferenda. Tributá-la também ativa o efeito. **[S36]**
- **Fumaça:** cada carga anula por completo a próxima vez que o herói receberia dano. Máximo de 3. **[S37]** Era "esquiva" na nossa conversa, e troquei o nome para não confundir com Esquivo.

- **Passiva, Sempre Tem uma Kunai:** se um efeito melhorar sua arma e você não tiver uma, equipe uma Kunai 1/1 (1 de ataque, 1 uso), que já recebe a melhoria. Bônus "Em campo" não criam kunai, senão ela seria infinita. **[S38]**
- **Poder heroico, Passo das Sombras:** neste turno, seu ataque com arma pode atingir o herói mesmo com a mesa ocupada. *Requisito:* melhorar a arma 3 vezes, sem contar "Em campo". *Recarga:* 3.

| Qtd. | Carta | Tipo | Custo | Atributos e texto |
|---|---|---|---|---|
| 2 | Aprendiz do Clã | Criatura | 1 | 2/2. Oferenda: +2 de ataque. |
| 2 | Ferreira Aposentada | Criatura | 2 | 2/4. Em campo: +1 de ataque. Oferenda: +1 de ataque e +1 de durabilidade. |
| 1 | Clone Malfeito | Criatura | 2 | 3/2. Ao entrar: ganhe 1 Fumaça. Oferenda: +2 de ataque. |
| 1 | Sapo Burocrata | Criatura | 3 | 3/5. Em campo: +1 de ataque. Oferenda: +1 de ataque e Atropelar. |
| 1 | Espada de Segunda Mão | Arma | 2 | 3 de ataque, 3 de durabilidade. |
| 1 | Katana da Família | Arma | 3 | 4 de ataque, 3 de durabilidade. |
| 1 | Bomba de Fumaça | Magia comum | 1 | Ganhe 1 Fumaça. Sua arma recebe +1 de ataque. |
| 1 | Shuriken | Magia comum | 1 | Cause 3 de dano a uma criatura. |

**Mudança [S42]:** com os números aprovados antes, a classe vencia 8% das runs com jogador iniciante simulado. A tabela acima já traz os valores novos; custos e efeitos são os mesmos.

**Regras que faltavam [S42]:** trocar de arma não dá um segundo ataque. A Oferenda ativa por sacrifício ou tributo, não por morte em combate. A Fumaça é gasta sozinha e anula qualquer dano ao herói. Atropelar e Esquivo valem em armas.

**Arquétipos**
- **Golpe Único:** muitas Oferendas em uma kunai, para um ataque enorme.
- **Forja:** armas duráveis e criaturas que ficam vivas dando bônus.
- **Sombras:** Fumaça como defesa e como recurso para outros efeitos.

## 2.3 Hacker

Um gênio de pijama que veio de outro mundo por engano. **Transforma várias magias baratas em um turno explosivo.**

- **Passiva, Overclock:** ao jogar sua segunda magia no mesmo turno, cause 1 de dano a um inimigo aleatório.
- **Poder heroico, Ctrl+V:** sua próxima magia comum neste turno, de custo até 3, faz efeito duas vezes. *Requisito:* jogar 4 magias. *Recarga:* 3.

| Qtd. | Carta | Tipo | Custo | Atributos e texto |
|---|---|---|---|---|
| 2 | Ping | Magia comum | 1 | Cause 3 de dano a um inimigo. |
| 1 | Script Pronto | Magia comum | 0 | Cause 1 de dano a uma criatura. |
| 1 | Baixar Mais RAM | Magia comum | 2 | Compre 1 carta. Coloque um Ping na sua mão. |
| 1 | Sobrecarga | Magia comum | 3 | Cause 5 de dano a um inimigo. |
| 1 | Firewall | Magia de campo | 1 | Por 3 turnos: a primeira criatura que atacar você em cada turno causa 2 de dano a menos. |
| 1 | Robô Aspirador | Criatura | 1 | 2/3 |
| 2 | Drone de Café | Criatura | 2 | 3/4. Ao jogar uma magia, recebe +1 de ataque neste turno. |
| 1 | Suporte Técnico | Criatura | 3 | 3/4. Ao entrar: sua próxima magia neste turno custa 2 a menos. |

**Mudança [S43]:** com os números aprovados antes, a classe quase nunca vencia, porque ficava sem deck. A tabela acima já traz os valores novos.

**Regras que faltavam [S43]:** a cópia do Ctrl+V não conta como outra magia e só vale para magia comum de custo até 3. O Firewall não reduz o excesso de Atropelar. Uma carta criada por efeito é perdida se a mão estiver cheia.

**Arquétipos**
- **Spam:** magias de custo 0 e 1 em sequência.
- **Bots:** lacaios que crescem ou agem a cada magia.
- **Malware:** maldições e magias de campo que desgastam o inimigo.

---

# 3. Inimigos das rodadas 1 a 3

Todos são sugestões. **[S39]** Cada um ensina uma parte do jogo.

## Rodada 1: decks de 12 cartas, sem passiva

**Rei dos Ratos (14 de vida).** Ensina a limpar a mesa.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 5 | Rato de Porão | 1 | 1/1 |
| 3 | Ratazana | 2 | 2/2 |
| 2 | Guarda Rato | 3 | 3/3 |
| 2 | Ninhada (magia) | 2 | Invoque dois ratos 1/1. |

**Lobo Solitário (12 de vida).** Ensina a se defender de pressão.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 4 | Filhote | 1 | 2/1 |
| 4 | Lobo Cinzento | 2 | 3/2 |
| 2 | Lobo Veloz | 3 | 3/2. Investida. |
| 2 | Uivo (magia) | 1 | Criaturas aliadas recebem +1 de ataque neste turno. |

**Slime de Esgoto (12 de vida).** Ensina a passar por muros e o valor de Atropelar.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 7 | Gosminha | 1 | 1/1 |
| 3 | Slime Médio | 2 | 1/2. Ao morrer: invoque uma ficha 1/1. |
| 2 | Slime Gordo | 4 | 3/4 |

## Rodada 2: decks de 15 cartas, sem passiva

**Bando de Goblins (17 de vida).** Apresenta Esquivo e Ao morrer.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 4 | Goblin Batedor | 1 | 2/1 |
| 4 | Goblin Ladrão | 2 | 2/1. Esquivo. |
| 3 | Goblin da Dinamite | 2 | 1/2. Ao morrer: cause 2 de dano a um inimigo aleatório. |
| 2 | Chefe Goblin | 4 | 3/4. Ao entrar: seus outros goblins recebem +1/+1. |
| 2 | Faca Enferrujada (equipamento) | 1 | +2 de ataque. |

**Esqueletos do Cemitério (16 de vida).** Apresentam o tributo.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 5 | Esqueleto | 1 | 2/1 |
| 4 | Arqueiro Esqueleto | 2 | 2/2. Ao entrar: cause 1 de dano a uma criatura. |
| 3 | Cavaleiro Ossudo | 3 | 5/4. Tributo 1. |
| 3 | Reerguer (magia) | 2 | Invoque a última criatura sua que morreu, exceto fichas. |

**Cogumelo Tóxico (18 de vida).** Apresenta maldições e magias de campo.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 5 | Esporo | 1 | 1/2 |
| 4 | Cogumelão | 3 | 2/5 |
| 3 | Mofo (maldição) | 1 | A criatura recebe -2 de ataque, até o mínimo de 0. |
| 3 | Nuvem de Esporos (campo) | 3 | Por 2 turnos: no início do turno do inimigo, cause 1 de dano às criaturas do jogador. |

## Rodada 3: decks de 18 cartas, com passiva

**Bruxa do Brejo (20 de vida).** *Passiva:* no fim do turno dela, se ela jogou uma magia, cause 1 de dano ao jogador.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 5 | Sapo | 1 | 1/2 |
| 4 | Corvo | 2 | 2/1. Esquivo. |
| 3 | Golem de Lama | 4 | 4/5 |
| 4 | Raio Verde (magia) | 2 | Cause 3 de dano a uma criatura. |
| 2 | Virou Sapo (maldição) | 3 | O ataque da criatura passa a ser 1. |

**Troll da Ponte (22 de vida).** *Passiva:* no início do turno dele, recupera 2 de vida se tiver uma criatura em campo.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 5 | Cabra | 1 | 1/2 |
| 4 | Trollzinho | 2 | 2/3 |
| 4 | Troll Pai | 5 | 5/6. Atropelar. |
| 3 | Pedregulho (magia) | 3 | Cause 4 de dano a uma criatura. |
| 2 | Pedágio (campo) | 2 | Por 2 turnos: a primeira carta do jogador em cada turno custa 1 a mais. |

**Alfa da Matilha (21 de vida).** *Passiva:* a primeira criatura que ele joga em cada turno recebe Investida.

| Qtd. | Carta | Custo | Texto |
|---|---|---|---|
| 5 | Filhote | 1 | 2/1 |
| 5 | Lobo Cinzento | 2 | 3/2 |
| 3 | Rastreador | 3 | 3/3 |
| 3 | Lobo Alfa | 4 | 6/5. Tributo 1. Atropelar. |
| 2 | Uivo (magia) | 1 | Criaturas aliadas recebem +1 de ataque neste turno. |

---

# 4. Problemas de equilíbrio e design

Em ordem de importância.

**1. A mesa vazia pode travar as lutas.** Qualquer 1/1 bloqueia um ataque inteiro, e a run precisa caber em 30 a 45 minutos, ou seja, 3 a 4,5 minutos por luta com as recompensas.
*Sugestão:* medir no protótipo. Se as lutas passarem de 9 turnos com frequência, reduzir a vida dos inimigos antes de mexer na regra.

**2. O Shinobi pode vencer em um golpe só.** Melhorias sem teto somadas ao Passo das Sombras permitem um ataque enorme que ignora a mesa.
*Sugestão:* se acontecer com frequência, limitar o bônus total da arma a +6.

**3. Esquivo não tem resposta na mesa.** Com o fim de Provocar, a única defesa é destruir a criatura.
*Sugestão:* manter pouca vida nas criaturas com Esquivo e nunca juntar Esquivo e Investida fora das cartas especiais.

**4. Cópias sem limite podem quebrar o jogo.** Com sorte e remoções, o jogador repete a mesma carta forte várias vezes.
*Sugestão:* manter sem limite, mas nenhuma carta comum fica mais forte por ter cópias iguais. Se surgir abuso, limitar a 4.

**5. O deck cresce e as melhores cartas somem.** Com 35 cartas, cada especial aparece em cerca de 1 a cada 3 lutas.
*Sugestão:* incluir em cada classe algumas cartas que buscam outra no deck.

**6. Comprar cartas é perigoso no começo.** Com 10 cartas, cada compra extra adianta a derrota em um turno. Isso pesa mais no Hacker.
*Sugestão:* manter, porque é uma decisão interessante, e mostrar na tela quantas cartas restam.

**7. Começar sempre é uma vantagem.** O jogador está sempre um turno à frente na mana.
*Sugestão:* manter e compensar com vida, decks e passivas dos inimigos.

**8. Perder no fim da run frustra.** Uma derrota na rodada 10 custa até 45 minutos.
*Sugestão:* mostrar um resumo da run e, depois do protótipo, garantir que toda run renda algum desbloqueio.

**9. O volume de cartas é grande.** São cerca de 90 cartas de classe, 24 especiais, 10 neutras, passivas e pelo menos 30 inimigos.
*Sugestão:* completar uma classe por vez e só avançar quando ela estiver divertida.

---

# 5. O que mudou em relação ao seu texto original

Tudo aqui foi decidido nas nossas conversas:

- O Guerreiro virou Shinobi, e o Netrunner se chama Hacker por enquanto.
- O herói só pode ser atacado com a mesa vazia.
- A recompensa é um pacote de 3 cartas, ou de 2 a partir da rodada 5, em vez de 1 carta.
- A vida do jogador cresce por rodada, em vez de ser sempre 30.
- É possível recusar o pacote e remover 1 carta.
- Equipamentos também podem ir em criaturas inimigas.
- Cada classe tem uma passiva própria, e há cerca de 10 cartas neutras.

# 6. Protótipo

Documento aprovado e protótipo criado: as 3 classes, rodadas 1 a 3, no navegador. A run termina ao vencer a rodada 3, então cartas especiais, loja e rodadas seguintes ainda não aparecem.

Para as recompensas funcionarem, foi preciso criar cartas e passivas que não estavam na versão aprovada. **Todas são sugestões. [S40]** As cartas do deck inicial que pertencem a um arquétipo também podem aparecer nos pacotes.

| Arquétipo | Carta | Tipo | Custo | Atributos e texto |
|---|---|---|---|---|
| Descartáveis | Esqueleto Terceirizado | Criatura | 1 | 2/1. Ao morrer: cause 1 de dano a um inimigo aleatório. |
| Descartáveis | Figurante | Criatura | 2 | 2/2. Ao entrar: invoque um Substituto 1/1. |
| Descartáveis | Necromante do RH | Criatura | 3 | 2/4. Quando outra criatura sua morre, recebe +1 de ataque. |
| Descartáveis | Mutirão | Magia comum | 2 | Invoque dois Substitutos 1/1. |
| Descartáveis | Seguro de Vida | Magia de campo | 2 | Por 3 turnos: quando uma criatura sua morre, cause 1 de dano ao herói inimigo. |
| Brutamontes | Ogro da Mudança | Criatura | 3 | 5/4. Tributo 1. Atropelar. |
| Brutamontes | Minotauro Personal | Criatura | 5 | 8/8. Tributo 2. Atropelar. |
| Brutamontes | Escudeiro de Aluguel | Criatura | 2 | 1/2. Ao morrer: a próxima criatura que você jogar recebe +2/+2. |
| Brutamontes | Contrato de Exclusividade | Equipamento | 2 | +2/+2 e Atropelar. |
| Brutamontes | Horário de Pico | Magia comum | 1 | Uma criatura sua recebe +3 de ataque e Atropelar neste turno. |
| Ligeiros | Goblin de Patinete | Criatura | 1 | 2/1. Investida. |
| Ligeiros | Ninja de Aplicativo | Criatura | 3 | 3/2. Esquivo. |
| Ligeiros | Caubói Perdido | Criatura | 4 | 4/3. Investida. Atropelar. |
| Ligeiros | Café Duplo | Magia comum | 2 | Uma criatura sua recebe +1 de ataque neste turno e um ataque extra. |
| Ligeiros | Bandeirada | Magia de campo | 2 | Por 3 turnos: suas criaturas com Investida ou Esquivo têm +1 de ataque. |
| Neutra | Aventureiro Aposentado | Criatura | 3 | 3/4 |
| Neutra | Mochileira | Criatura | 2 | 1/3. Ao entrar: compre 1 carta. |
| Neutra | Poção Genérica | Magia comum | 1 | Recupere 5 de vida. |

| Passiva | Origem | Texto |
|---|---|---|
| Equipe Completa | Caçador | Comece cada luta com um Substituto 1/1 em campo. |
| Taxa de Rescisão | Caçador | Na primeira vez em cada turno que uma criatura sua morre, cause 1 de dano ao herói inimigo. |
| Treinamento Pesado | Caçador | Criaturas com Tributo entram com +1/+1. |
| Frete Expresso | Caçador | Suas criaturas com Investida ou Esquivo têm +1 de ataque. |
| Colete Reforçado | Geral | Comece cada luta com 5 de vida a mais. |
| Mochila Grande | Geral | Comece cada luta com 1 carta a mais. |
| Café da Guilda | Geral | No primeiro turno de cada luta, tenha 1 de mana a mais. |

## Recompensas: Shinobi [S42]

| Arquétipo | Carta | Tipo | Custo | Atributos e texto |
|---|---|---|---|---|
| Golpe Único | Discípulo Empolgado | Criatura | 2 | 2/2. Oferenda: sua arma recebe +3 de ataque. |
| Golpe Único | Raposa de Recados | Criatura | 3 | 3/2. Investida. Oferenda: +2 de ataque para sua arma e compre 1 carta. |
| Golpe Único | Tutorial de Técnica Secreta | Magia comum | 2 | Sua arma recebe +2 de ataque e Atropelar. |
| Golpe Único | Gritar o Nome do Golpe | Magia comum | 1 | Sua arma recebe +3 de ataque neste turno. |
| Golpe Único | Clones em Oferta | Magia comum | 2 | Invoque dois Clones 1/1 com Oferenda: +1 de ataque. |
| Forja | Martelo de Obra | Arma | 4 | 4 de ataque, 4 de durabilidade. Atropelar. |
| Forja | Fita Isolante | Magia comum | 1 | Sua arma recebe +1 de ataque e +1 de durabilidade. |
| Forja | Bigorna Portátil | Magia de campo | 2 | Por 3 turnos: no início do seu turno, sua arma recebe +1 de ataque. |
| Forja | Afiador Ambulante | Criatura | 3 | 2/3. Em campo: sua arma tem +1 de ataque. Ao entrar: +1 de durabilidade. |
| Forja | Samurai de Cosplay | Criatura | 4 | 3/4. Em campo: sua arma tem +2 de ataque. |
| Sombras | Gato das Sombras | Criatura | 2 | 1/2. Esquivo. Ao entrar: ganhe 1 Fumaça. |
| Sombras | Assassina de Agenda Cheia | Criatura | 3 | 3/3. Ao entrar: para cada Fumaça sua, cause 1 de dano a um inimigo aleatório. |
| Sombras | Sumiço Dramático | Magia comum | 2 | Gaste toda a sua Fumaça. Cause 2 de dano ao herói inimigo para cada carga. |
| Sombras | Máquina de Fumaça | Magia de campo | 2 | Por 3 turnos: no início do seu turno, ganhe 1 Fumaça. |
| Sombras | Adaga Discreta | Arma | 3 | 3 de ataque, 2 de durabilidade. Esquivo. |

| Passiva | Texto |
|---|---|
| Bainha Reforçada | As armas do seu deck entram com +1 de durabilidade. |
| Kunai Premium | Sua Kunai entra com +1 de ataque e +1 de durabilidade. |
| Entrada Triunfal | Comece cada luta com 2 de Fumaça. |
| Juramento do Clã | Na primeira vez em cada turno que uma criatura sua morre, sua arma recebe +1 de ataque. |

## Recompensas: Hacker [S43]

| Arquétipo | Carta | Tipo | Custo | Atributos e texto |
|---|---|---|---|---|
| Spam | Corrente da Vovó | Magia comum | 1 | Cause 2 de dano a uma criatura. Compre 1 carta. |
| Spam | Anúncio Pop-up | Magia comum | 0 | Invoque um Pop-up 1/1. |
| Spam | Responder a Todos | Magia comum | 2 | Cause 2 de dano a todas as criaturas inimigas. |
| Spam | Newsletter Eterna | Magia de campo | 1 | Por 3 turnos: ao jogar uma magia, cause 1 de dano a um inimigo aleatório. |
| Spam | Goblin do Marketing | Criatura | 2 | 2/3. Ao entrar: coloque um Script Pronto na sua mão. |
| Bots | Chatbot Sarcástico | Criatura | 2 | 1/3. Ao jogar uma magia, recebe +1/+1. |
| Bots | Drone Desgovernado | Criatura | 3 | 3/4. Ao jogar uma magia, cause 1 de dano a um inimigo aleatório. |
| Bots | Impressora Possuída | Criatura | 3 | 3/4. Ao jogar sua primeira magia no turno, invoque uma Folha Amassada 1/1. |
| Bots | Servidor do Porão | Criatura | 4 | 4/6. Sua primeira magia em cada turno custa 1 a menos. |
| Bots | Atualização Forçada | Equipamento | 1 | +2/+2. |
| Malware | Pendrive Achado no Chão | Equipamento | 1 | Maldição: no início do seu turno, a criatura sofre 2 de dano. |
| Malware | Sequestro de Dados | Equipamento | 2 | Maldição: o ataque da criatura passa a ser 0. |
| Malware | Tela Azul | Magia comum | 4 | Destrua uma criatura inimiga. |
| Malware | Mineração Escondida | Magia de campo | 2 | Por 3 turnos: no início do seu turno, cause 1 de dano a todos os inimigos. |
| Malware | Príncipe Golpista | Criatura | 3 | 3/4. Ao entrar: cause 2 de dano ao herói inimigo e recupere 2 de vida. |

| Passiva | Texto |
|---|---|
| Cooler de Gelo | Overclock causa 2 de dano em vez de 1. |
| Modo Madrugada | Sua terceira magia em cada turno custa 2 a menos. |
| Backup na Nuvem | Comece cada luta com um Script Pronto a mais na mão. |
| Antivírus Vencido | A primeira criatura que atacar você em cada turno causa 1 de dano a menos. |

## O que a simulação mostrou

Foram 200 runs com um jogador automático, que não joga como uma pessoa. Servem para comparar inimigos, não como taxa de vitória real.

- **Vitória nas 3 rodadas:** 88%. A meta do documento para esse trecho é cerca de 90%.
- **Duração:** média de 5 a 7 turnos por luta, dentro do esperado.
- **Mais difícil:** Alfa da Matilha, com 82% de vitória. Os Esqueletos, com 90%, ficaram abaixo da meta de 97% da rodada 2.
- **Ponto de atenção:** nas vitórias, o jogador termina com quase toda a vida, em média de 27 a 31. Quem controla a mesa quase não sofre dano, e quem perde o controle perde a luta. A vida importa pouco como recurso, por causa da regra da mesa vazia.
