# Proposta da Fase 6: terceiro baralho de cada classe

29/12/2026. **Já está no jogo (29/12), mas ainda não foi medido.** Regras finais na seção 2.5 de `docs/regras.md`. Base: seção 12 de `melhorias q eu vi.txt`. A pedido de K, o simulador só roda depois de tudo pronto. Nomes e números são sugestões. Atributos no formato ataque/vida.

## Decisões de K

| # | Ponto | Decisão |
|---|---|---|
| 1 | Hacker: Peças | **Aprovado e revisto por K** |
| 2 | Shinobi: A, B ou C | **B, escolhido por K.** Cartas revistas por ele em 29/12 |
| 3 | Caçador | **Rastrear, escolhido por K.** Cartas revistas e confirmadas por ele |
| 4 | Como liberar | **Vencer o último chefe da run com a classe (K, 29/12).** Hoje é o Rodolf; vale para os outros chefes finais que vierem |
| 5 | Cartas | **Revistas por K nos três baralhos** |

## O que vale para os três

- 10 cartas iniciais, que também saem em pacotes, loja e sorteios depois do desbloqueio, no tipo novo da classe (decisão de K, 29/12; vale também para o segundo baralho).
- 6 recompensas e 2 passivas por classe. Só aparecem depois do desbloqueio, e então valem para os três baralhos.
- Shinobi e Caçador ganham um sexto tipo de carta. As recompensas do Hacker entram em Bots, que já existe.
- O sexto tipo não vem pelo Freela. O Serviço do Dia passa a sortear entre os três baralhos.
- Nenhuma carta de Descoberta nova. Os baralhos e poderes atuais não mudam.

---

## 1. Hacker: Oficina de Garagem (tipo Bots)

**Ideia:** robôs baratos que você monta durante a luta, empilhando equipamentos.

**Mecânica, Peça:** equipamento de custo 1, +1/+1, criado por outras cartas. Some do jogo quando a criatura sai de campo. Conta como magia, então ativa o Overclock e os Bots atuais.

| Qtd. | Carta | Tipo | Custo | Texto |
|---|---|---|---|---|
| 2 | Robozinho | Criatura | 1 | 1/1. Ao morrer: gere uma Peça na sua mão. |
| 2 | Caixa de Ferramentas | Magia | 1 | Gere uma Peça na sua mão. Compre 1 carta. |
| 2 | R.C. 001 | Criatura | 2 | 2/2. Quando é equipado, cause 1 de dano a uma criatura inimiga aleatória. |
| 1 | Monitoria | Criatura | 2 | 1/4. Ao entrar: gere uma Peça na sua mão. |
| 1 | Chave Estrela | Equipamento | 2 | +2 de ataque e Atropelar. |
| 1 | Curto-Circuito | Magia | 2 | Cause 2 de dano a uma criatura inimiga, mais 1 para cada equipamento nas suas criaturas, até 6. |
| 1 | Robô de Corda | Criatura | 5 | 2/6. Ao entrar: equipa em si uma Peça para cada Peça que você equipou nesta luta. |

**Curva:** quatro de custo 1, cinco de 2, uma de 5.

Nomes do baralho inicial e efeito do Robô de Corda definidos por K em 29/12. Escolhas nossas, a confirmar: ele continua 2/6, e as Peças que ele mesmo traz não contam como magia nem entram na conta de outro Robô de Corda.

| Recompensa | Tipo | Custo | Texto |
|---|---|---|---|
| Bateria Viciada | Equipamento | 1 | +0/+2. No início do seu turno, gere uma Peça na sua mão. |
| Ímã de Geladeira | Criatura | 3 | 2/5. Uma vez por turno, quando uma criatura sua equipada morre, gere uma Peça na sua mão. |
| Drone de Espião | Criatura | 3 | 2/3. Ao entrar: equipe uma Antena Espiã, arma 1/3 com "Ao atacar: gere uma Peça na sua mão". |
| Impressora 3D | Campo | 3 | Por 3 turnos: no início do seu turno, gere uma Peça na sua mão. |
| Juntar as Sucatas | Magia | 4 | Destrua uma criatura sua. Outra criatura sua recebe o ataque, a vida e os equipamentos dela. |
| MecaTraje | Criatura | 5 | 3/5. Quando você joga um equipamento, recebe +1/+1. |

**Cartas especiais** (nomes e efeitos definidos com K em 29/12). Entram na oferta de carta especial depois do desbloqueio.

| Especial | Tipo | Custo | Texto |
|---|---|---|---|
| Caminhão de Brinquedo | Criatura | 5 | 4/4. Ao atacar: cause 1 de dano a um inimigo aleatório para cada equipamento nesta criatura. |
| J.I.A.D. | Magia | 4 | Equipe 2 Peças em cada criatura sua. |

J.I.A.D. quer dizer Jammer de Inteligência Artificial Danificada. No título da carta vai a sigla; o nome completo aparece na carta em foco, se couber.

**Passivas:** Peça Sobrando (comece cada luta com uma Peça na mão); Garantia de Fábrica (a cada 3 magias que você joga na luta, gere uma Peça na sua mão).

Recompensas e passivas revistas por K em 29/12. MecaTraje é referência ao Megazord. Leituras nossas, a confirmar: a Bateria põe a Peça na mão; o Drone de Espião continua criatura 2/3 de custo 3 e perde o efeito antigo; as 3 magias somam entre turnos e equipamento conta.

- **Forte em:** criatura grande cedo, e troca boa contra chefes de criaturas pequenas.
- **Fraco em:** perder a criatura montada. Sofre com Tela Azul, captura e criatura devolvida para a mão.
- **Combina com:** Bots e Spam.
- **Arma no Hacker:** o motor e a tela já aceitam arma em qualquer classe. Falta testar na luta.
- **Risco:** Chatbot Sarcástico recebe +2/+2 por Peça. É o primeiro número a conferir no simulador.

---

## 2. Shinobi: três conceitos

| | A. Alvo Marcado | B. Bate e Volta | C. Infiltrado |
|---|---|---|---|
| Ideia | Marcar uma criatura e ser pago quando ela morre | Criaturas pequenas que fazem um serviço, voltam para a mão e fazem de novo | Criaturas suas que entram na mesa do inimigo e ocupam uma coluna dele |
| Decisão do turno | Quem marcar e quando matar | Quem fica para defender e quem volta | Que coluna bloquear |
| Vantagem | Fácil de entender | Cada carta barata vale várias vezes | Nada parecido no jogo |
| Problema | Rende pouco contra chefe de mesa vazia, e lembra o Veneno | Gasta mana repetindo cartas e deixa a mesa vazia | Mexe na regra de atacar o herói e em toda a IA. Pode travar chefes |
| Trabalho | Médio | Médio | Grande |

**K escolheu o B em 29/12**, com efeitos mais fortes, para não repetir o problema atual do Shinobi: mesa fraca, e herói que perde vida atacando criaturas.

### B em detalhe: Fuga Planejada (tipo Bate e Volta)

**Mecânica, Recuar:** uma vez por turno, sem custo, devolva para a mão uma criatura sua que tenha Recuar. **Ela custa 1 a menos na próxima vez que for jogada.** Perde dano, bônus e equipamentos, e jogá-la repete o Ao entrar. Funciona depois de atacar. O desconto não acumula, e o limite de um por turno impede repetição infinita.

| Qtd. | Carta | Tipo | Custo | Texto |
|---|---|---|---|---|
| 2 | Ninja de Meio Período | Criatura | 1 | 2/2. Recuar. Ao entrar: cause 2 de dano a uma criatura inimiga aleatória. |
| 2 | Batedora de Carteiras | Criatura | 2 | 2/3. Recuar. Ao entrar: sua arma recebe +2 de ataque. |
| 1 | Mestre Ji | Criatura | 2 | 2/4. Recuar. Ao entrar: o ataque de uma criatura inimiga passa a ser 0 até o seu próximo turno. |
| 1 | Shadow | Criatura | 3 | 4/3. Recuar. Investida. |
| 1 | Mestra dos Disfarces | Criatura | 3 | 3/4. Uma vez por turno, quando uma criatura sua volta para a mão, compre 1 carta. |
| 1 | Nunchaku | Arma | 1 | 1/3. Quando uma criatura sua volta para a mão, recebe +1 de ataque. |
| 1 | Saída de Emergência | Magia | 2 | Uma criatura sua volta para a mão e custa 2 a menos neste turno. Compre 1 carta. |
| 1 | Golpe pelas Costas | Magia | 2 | Cause 3 de dano a uma criatura inimiga, mais 2 para cada criatura sua que entrou em campo neste turno. |

**Curva:** três de custo 1, cinco de 2, duas de 3.

| Recompensa | Tipo | Custo | Texto |
|---|---|---|---|
| Dupla de Assalto | Criatura | 2 | 3/3. Recuar. Ao entrar: se outra criatura sua entrou neste turno, cause 3 de dano a um inimigo aleatório. |
| Especialista em Cofres | Criatura | 4 | 2/5. Recuar. Ao entrar: compre 2 cartas e restaure 3 de vida. |
| Chefe do Clã | Criatura | 5 | 4/5. Ao entrar: repete o Ao entrar das suas outras criaturas. |
| Porta dos Fundos | Campo | 2 | Por 3 turnos: a primeira criatura que você joga em cada turno custa 2 a menos. |
| Adaga Cerimonial | Arma | 2 | 2/3. Quando uma criatura sua entra, esta arma recebe +2 de ataque neste turno. |
| Lista de Suspeitos | Magia | 2 | Compre 1 carta. Depois, cause 1 de dano a um inimigo para cada carta na sua mão. |

**Cartas especiais**, revistas por K. Entram na oferta de carta especial depois do desbloqueio.

| Especial | Tipo | Custo | Texto |
|---|---|---|---|
| Mestre Woo | Criatura | 4 | 3/4. Recuar. Ao entrar: roube 3 de ataque de uma criatura inimiga. Sua arma recebe esse ataque. |
| Crime Perfeito | Magia | 3 | Todas as suas criaturas voltam para a mão e custam 0 neste turno. |

**Passivas:** Cortina de Saída (a cada 2 turnos, ao Recuar uma criatura, ganhe 1 Fumaça); Plano B (uma vez por luta, quando uma criatura sua com Recuar morre, ela volta para a mão).

Baralho, recompensas, especiais e passivas revistos por K em 29/12, na planilha. Shadow é nome próprio: um ninja de anime, com desenho nosso, sem copiar personagem existente. O risco de o Especialista em Cofres acabar com o baralho fica por conta do jogador (decisão de K).

- **Forte em:** tirar criaturas da frente sem gastar a vida do herói, e responder a cada turno do inimigo.
- **Fraco em:** mão de 7 cartas e herói exposto quando a mesa esvazia. Efeitos fortes precisam de mana todo turno.
- **Combina com:** Forja e Sombras. A Fumaça cobre a mesa vazia.
- **Risco:** Ninja custa 0 depois de Recuar, ou seja, 2 de dano de graça por turno. Batedora soma +2 na arma todo turno. Especialista em Cofres, voltando por 3 de mana, compra 2 cartas por turno e pode acabar com o baralho. São os primeiros números a conferir quando K jogar.

---

## 3. Caçador: Safári sem Volta (tipo Safári)

**Ideia:** você não depende só do seu baralho. Escolhe na hora a criatura que resolve aquela luta, até as dos chefes.

**Mecânica, Rastrear:** aparecem 3 criaturas sorteadas do jogo inteiro, com o custo máximo que a carta diz. Uma delas é do chefe da luta, se ele tiver alguma nesse custo (aprovado por K). Escolha uma: **uma cópia** vai para a sua mão. Decisão de K: é sempre cópia, e o chefe não perde nada. A cópia só existe naquela luta e é chamada de criatura rastreada.

- **Vantagem:** cada luta sai diferente, e a escolha é do jogador, não só da sorte.
- **Limitação:** gasta mana para achar a carta e mais mana para jogá-la.
- **Fora do sorteio:** criaturas que só funcionam com a passiva do chefe (como Urso Punk e Elfo Flechado no Pé) e as que perdem a desvantagem na sua mão (Guarda Distraído, 4/4 por 1 de mana).
- **Na tela:** usa a mesma escolha de 3 cartas da Entrevista em Grupo.

| Qtd. | Carta | Tipo | Custo | Texto |
|---|---|---|---|---|
| 2 | Binóculo de Brinquedo | Magia | 1 | Rastrear uma criatura de custo 2 ou menos. |
| 2 | Mochileiro | Criatura | 1 | 1/2. Quando você joga uma criatura rastreada, recebe +1 de ataque. |
| 2 | Turista Perdido | Criatura | 2 | 1/3. Ao entrar: Rastrear uma criatura de custo 3 ou menos. |
| 1 | Lanche na Trilha | Magia | 1 | Compre 1 carta. Sua próxima criatura rastreada recebe +1/+2. |
| 1 | Dardo Tranquilizante | Magia | 2 | Cause 3 de dano a uma criatura inimiga. Se ela morrer, Rastrear uma criatura de custo 3 ou menos. |
| 1 | Jipe Alugado | Criatura | 3 | 3/3. Ao entrar: as criaturas rastreadas na sua mão custam 1 a menos. |
| 1 | Gorila Fotogênico | Criatura | 5 | 5/5. Custa 1 a menos para cada criatura rastreada que você jogou nesta luta. |

**Curva:** cinco de custo 1, três de 2, uma de 3, uma de 5.

| Recompensa | Tipo | Custo | Texto |
|---|---|---|---|
| Já Vi Esse Cachorro | Magia | 2 | Invoque uma cópia da última criatura rastreada que você jogou nesta luta. |
| Safári de Férias | Campo | 2 | Por 3 turnos: no início do seu turno, Rastrear uma criatura de custo 3 ou menos. Ela custa 1 a menos. |
| Papagaio Tradutor | Criatura | 1 | 1/1. Ao entrar: Rastrear uma criatura de custo 4 ou menos que tenha Ao entrar. |
| Fotógrafa da Natureza | Criatura | 3 | 2/4. Uma vez por turno, quando você joga uma criatura rastreada, compre 1 carta. |
| Zoológico Clandestino | Magia | 4 | Rastrear duas criaturas de custo 5 ou menos. |
| Empregado Assustado | Criatura | 4 | 3/4. Ao entrar: gere na sua mão uma criatura rastreada aleatória. |

**Cartas especiais**, aprovadas por K. Entram na oferta de carta especial depois do desbloqueio.

| Especial | Tipo | Custo | Texto |
|---|---|---|---|
| Caçadora de Lendas | Criatura | 5 | 4/4. Ao entrar: Rastrear uma criatura de custo 5 ou mais. Ela custa 3 a menos. |
| Parque Quase Seguro | Magia | 6 | Rastrear duas criaturas de custo 5 ou menos. As escolhidas entram direto em campo, sem ativar o Ao entrar. |

**Passivas:** Faro Fino (Rastrear mostra 4 criaturas em vez de 3); Carteirinha do Parque (em cada luta, a primeira criatura rastreada que você joga custa 2 a menos).

Baralho revisto e confirmado por K em 29/12. Todo Rastrear diz "custo N ou menos", menos o da Caçadora de Lendas. Já Vi Esse Cachorro copia a última rastreada jogada. Empregado Assustado dá uma criatura ao acaso, de custo 7 ou menos.

- **Forte em:** responder a qualquer chefe e não ficar sem cartas.
- **Fraco em:** começo lento e turnos em que só dá para procurar, não para jogar.
- **Combina com:** Brutamontes e Ligeiros. Com Captura, enche a mão de criaturas dos chefes.
- **Risco:** criaturas de chefe são mais fortes pelo custo do que as suas. É a primeira coisa a conferir quando K jogar. Já Vi Esse Cachorro põe em campo por 2 de mana até uma criatura de custo 7.

**Ideias que K viu e não escolheu:** Evolução, Montaria, Troféus, Mascote, Cozinha, Contratos, Armadilhas e Briga de Taverna.

---

## 3-A. Recusado: Caravana Improvisada (tipo Companhia)

**Ideia:** um grupo que viaja junto. Cada um vale mais pelo lugar em que está.

**Mecânica, Vizinhos:** são as suas criaturas nas colunas ao lado. A do meio pode ter dois; as das pontas, um. O bônus de quem dá "Vizinhos: ..." vale enquanto os dois estiverem em campo.

- **Vantagem:** hoje a coluna não muda nada. Aqui, escolher o lugar é a jogada.
- **Limitação:** se a do meio morre, o grupo perde quase tudo de uma vez.
- **Com as cartas atuais:** qualquer criatura serve de vizinha, inclusive fichas e capturadas. Tributo abre espaço no lugar certo.
- **Na tela:** ao escolher a coluna, os vizinhos que receberão o bônus se acendem em azul claro.

| Qtd. | Carta | Tipo | Custo | Texto |
|---|---|---|---|---|
| 2 | Escoteiro Veterano | Criatura | 1 | 1/2. Vizinhos: +1 de ataque. |
| 2 | Violeiro da Estrada | Criatura | 2 | 2/2. Ao entrar: os vizinhos recebem +1/+1. |
| 2 | Mula de Carga | Criatura | 2 | 1/4. Vizinhos: o primeiro dano que cada um sofre em cada turno é 1 menor. |
| 1 | Cozinheira do Acampamento | Criatura | 3 | 2/4. No fim do seu turno, restaure 1 de vida dos vizinhos. |
| 1 | Guarda de Carroça | Criatura | 4 | 3/5. Tem +1 de ataque para cada vizinho. |
| 1 | Troca de Lugar | Magia | 1 | Duas criaturas suas trocam de coluna. Compre 1 carta. |
| 1 | Foto da Turma | Magia | 2 | Suas criaturas recebem +1/+1. Se você tiver 3, compre 1 carta. |

**Curva:** três de custo 1, cinco de 2, uma de 3, uma de 4.

| Recompensa | Tipo | Custo | Texto |
|---|---|---|---|
| Guia sem Mapa | Criatura | 3 | 2/3. No fim do seu turno, se você tiver 3 criaturas, compre 1 carta. |
| Veterana da Estrada | Criatura | 3 | 3/3. Quando um vizinho morre, recebe +2/+2. |
| Porta-Estandarte | Criatura | 4 | 2/5. Vizinhos: Atropelar e +1 de ataque. |
| Casal de Ogros | Criatura | 5 | 4/5. Tributo 1. Ao entrar: invoque uma cópia 2/2 em uma coluna vizinha livre. |
| Banco do Meio | Campo | 2 | Por 3 turnos: sua criatura na coluna do meio tem +2 de ataque. |
| Corrente Humana | Magia | 2 | Escolha uma criatura sua. Neste turno, ela recebe o ataque dos vizinhos. |

**Cartas especiais** (nomes e efeitos nossos, a confirmar). Entram na oferta de carta especial depois do desbloqueio.

| Especial | Tipo | Custo | Texto |
|---|---|---|---|
| Ônibus de Turnê | Criatura | 5 | 3/7. Vizinhos: +2 de ataque e Investida. |
| Um por Todos | Magia | 4 | Cada criatura sua recebe +1/+1 para cada vizinho. |

**Passivas:** Lugar na Janela (em cada luta, a primeira criatura sua nas pontas que sofrer dano bloqueia esse dano); Ninguém Fica para Trás (uma vez por luta, quando uma criatura sua morre, os vizinhos dela recebem +2/+2).

- **Forte em:** mesa cheia que fica mais forte a cada turno.
- **Fraco em:** dano em todas as criaturas e remoção da criatura do meio.
- **Combina com:** Brutamontes e Equipados. Briga com Descartáveis, que quer ver a mesa morrer.
- **Risco:** Violeiro e Hora Extra juntos crescem rápido.

---

## Artes necessárias

54 desenhos: 22 cartas iniciais diferentes, 18 recompensas, 2 especiais do Hacker, 2 do Shinobi, 2 do Caçador, 6 passivas, a Peça e a Antena Espiã. Enquanto as suas não chegam, entram desenhos SVG provisórios, como nos outros baralhos. Os prompts vão para o brief depois da aprovação, para não escrever prompt de carta recusada.

## Ordem de trabalho, depois do sim

1. Estrutura para três baralhos: escolha na tela, desbloqueio, pacotes, Serviço do Dia e modo de teste.
2. Hacker, depois Caçador, depois Shinobi: cartas, IA, textos nos três idiomas, desenhos provisórios e testes de cada um.
3. K joga os três.
4. Só então: treino, simulador, comparação e ajuste dos números.
