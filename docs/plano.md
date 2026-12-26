# Guild for Hire: plano das próximas etapas

Registro da conversa de 24/12/2026. As rodadas 6 e 7, as passivas de boss, a loja, as cartas de compra e o compêndio já estão no jogo. O resto ainda não. O resumo para quem chega agora está em `docs/memoria.md`. Os números são ponto de partida para o simulador.

**Como ler:** *Decidido* veio de você. *Proposta* espera a sua resposta.

## Decidido

- Ordem: decks desbloqueáveis; passiva, loja e rodada 6; depois rodadas 7 a 10.
- Os inimigos são decididos aos poucos, uma rodada por vez. As rodadas 6 e 7 estão fechadas; a próxima é a 8.
- A passiva depois do Silverpawn recompensa mais que a da rodada 2, porque ele é um boss. A primeira versão ficou forte demais.
- O protótipo usa os desenhos atuais até todas as artes ficarem prontas.
- O mundo e os inimigos são de fantasia medieval. Quem vem de fora são os heróis e os aliados. Paródias como o Silverpawn são bem-vindas nos bosses.
- O Hacker terá um boss próprio na rodada 5, porque vence o Silverpawn quase sempre (94% no simulador). A ideia ainda não apareceu; por enquanto ele enfrenta o Silverpawn.

## Em aberto

- A vida volta cheia a cada luta (como hoje) ou o dano passa para a próxima? Sem resposta, segue como hoje.
- O boss da rodada 10 continua sendo o Dragão Credor?
- Dificuldade das rodadas 1 a 5: você vence sempre com o Caçador, e apertado. Shinobi e Hacker foram reduzidos em 24/12 e esperam o seu teste. Simulador: 64% de runs completas com o Caçador, 75% com o Shinobi e 77% com o Hacker. A meta das regras é cerca de 72%.
- Fênix Teimosa parecia forte demais e foi reduzida em 25/12: agora só volta para a mão no fim do turno. Falta medir. Botão Vermelho, Espada na Pedra, Cheat de Mana e Lua de Sangue parecem fracas.

## Proposta: decks desbloqueáveis

| Classe | Deck | Conquista | Cartas |
|---|---|---|---|
| Caçador | Peso-Pesado | Tributar 15 criaturas, somando as runs | 2 Goblin Estagiário, 2 Escudeiro de Aluguel, 2 Ogro da Mudança, Figurante, Minotauro Personal, Mutirão, Horário de Pico |
| Shinobi | Fantasma | Anular 10 danos com Fumaça, somando as runs | 2 Gato das Sombras, 2 Clone Malfeito, 2 Adaga Discreta, Assassina de Agenda Cheia, Bomba de Fumaça, Sumiço Dramático, Máquina de Fumaça |
| Hacker | Vírus | Jogar 6 magias em um só turno | 2 Pendrive Achado no Chão, 2 Ping, 2 Robô Aspirador, Sequestro de Dados, Mineração Escondida, Príncipe Golpista, Corrente da Vovó |

## Decidido: passivas de boss

Aprovadas em 24/12. Depois do Silverpawn, elas são sorteadas junto com as passivas normais que você ainda não tem, para a oferta variar.

Pelo menos 1 das 3 opções é sempre de boss.

| Passiva | Origem | Texto |
|---|---|---|
| Pata Reserva | Geral | A cada 2 turnos seus, no fim do turno, cause 1 de dano à criatura inimiga com mais vida, ou ao chefe se a mesa dele estiver vazia. |
| Segunda Chance | Geral | Uma vez por luta, ao chegar a 0, volte com 1 de vida. |
| Relógio Adiantado | Geral | Tenha 1 de mana a mais nos seus 2 primeiros turnos. |
| Leve Dois | Caçador | A primeira criatura que você joga em cada luta entra com uma cópia 1/1. |
| Sem Descanso | Caçador | A primeira criatura de custo até 2 que você joga em cada turno tem Investida. |
| Volta Amanhã | Caçador | A primeira criatura sua que morre em cada luta volta para a mão. |
| Mão Dupla | Shinobi | Uma vez por luta, ao equipar uma arma, seu herói pode atacar mais uma vez no turno. |
| Herança de Lâmina | Shinobi | Quando sua arma quebra, a próxima entra com +1 de ataque. |
| Contra-ataque de Fumaça | Shinobi | Quando a Fumaça anula um dano, cause 1 a um inimigo aleatório. |
| Eco | Hacker | Uma vez por luta, sua primeira magia comum de custo até 2 faz efeito duas vezes. |
| Superaquecimento | Hacker | Overclock também ativa na sua quarta magia do turno. |
| Combo Infinito | Hacker | Ao jogar a terceira magia no turno, compre 1 carta. |

A primeira versão, recusada por ser forte demais, tinha os mesmos nomes com efeito em todo turno.

## Feito: loja

Refeita em 25/12: 3 moedas e 3 opções sorteadas entre 7, cada uma usável uma vez. Tabela na seção 1.11 de `docs/regras.md`. Em 26/12 K aprovou mais duas: depois da rodada 3, com 2 moedas, e depois da rodada 9, com 4.

## Feito: rodada 6

Medusa de Ressaca, Flautista Desafinado e Cavaleiro sem Cabeça (agora estressado). Pombo e Sereia saíram. Cartas e números em `docs/regras.md`.

Regra nova: da rodada 6 em diante, todo inimigo tem duas passivas. A receita dos inimigos é uma lenda clássica com um problema bem humano.

Vitórias no simulador, para quem chega lá (meta: cerca de 85%):

| Inimigo | Caçador | Shinobi | Hacker |
|---|---|---|---|
| Medusa de Ressaca | 97% | 76% | 97% |
| Flautista Desafinado | 84% | 77% | 97% |
| Cavaleiro sem Cabeça | 89% | 83% | 89% |

A Medusa ainda está fácil para Caçador e Hacker. Deixá-la mais forte derruba o Shinobi, que ataca com o próprio herói.

## Proposta: metas de dificuldade

Vitórias entre quem chega à rodada. As rodadas 1 a 5 serão apertadas depois, uma mudança por vez.

| Rodada | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Meta | 97% | 95% | 90% | 88% | 80% | 85% | 83% | 80% | 78% | 65% |

## Ideias para depois

Nenhuma foi aprovada. São anteriores à receita atual dos inimigos (ver `docs/memoria.md`).

| Rodada | Inimigo | Passiva |
|---|---|---|
| 8 | Morte de Férias | No fim do turno dela, toda criatura com 1 de vida morre, dos dois lados. |
| 8 | Gato de Sete Vidas | Na primeira vez que chegaria a 0, volta com 7 de vida. |
| 8 | Robô de Sucata | A cada turno, a criatura mais forte dele ganha +1/+1. |
| 9 | Seu Reflexo | Usa o deck inicial e a passiva da sua classe, com mais vida. |
| 9 | Zumbi Influencer | A primeira criatura sua que morre em cada turno passa para o lado dele, 1/1. |
| 9 | O Narrador | A cada 3 turnos, anuncia uma regra nova que vale para os dois. |
| 10 | Dragão Credor | Cada carta que você joga põe uma moeda no tesouro. Com 6, ele leva sua criatura mais forte. Com metade da vida, põe duas Pilhas de Ouro 0/4 em campo. |
| 8, para depois | Samurai em Negação (20 de vida). Proposta feita, falta a resposta do dono | Um Golpe Só: a cada 2 turnos, 4 de dano à sua criatura com mais ataque, e a sobra vai em você. Foi Só um Arranhão: na primeira vez que chega a 0, volta com 8 de vida e ataca. |
| 9, aprovado em 26/12 | Centauro ao Contrário: cabeça de cavalo, pernas de gente. Acha que é o único normal. Baralho aprovado, na seção própria abaixo | Ao Contrário: a cada 2 turnos dele, sua criatura com mais vida troca o ataque pela vida. Tá Olhando o Quê?: se ele sofrer dano no seu turno, causa 3 de dano à sua criatura mais forte no turno dele. |
| 9, escolhida em 26/12 | Guerreira Blá-Blá-Blá (nome por enquanto): foi contratada para ajudar você, mas pulou essa parte da conversa. Falta o baralho | Proposta, falta confirmar. Nem Se Apresentou: a primeira criatura que você joga em cada turno sofre 2 de dano ao entrar. Tá, Tá, Tá: a cada 2 turnos dela, no seu turno seguinte, ele acaba quando você joga a terceira carta. |

A Capivara Suprema (se você não atacar, ela também não ataca) ficou de reserva.

## Aprovado: baralho do Centauro ao Contrário, rodada 9 (26/12)

Ainda não está no jogo, e os números não foram testados. São 40 cartas, com no máximo 3 cópias de cada. Vida sugerida: 32. Missão sugerida: De Cabeça para Baixo ("Dizer ao centauro que ele está ao contrário. Com jeitinho.").

**Inverter:** trocar o ataque pela vida. Proposta, falta confirmar: a vida nunca fica abaixo de 1, para criatura com 0 de ataque não morrer.

| Qtd. | Carta | Custo | Efeito | Frase |
|---|---|---|---|---|
| 3 | Peixe com Pernas | 1 | 1/3. No início do turno dele: inverte. | Aprendeu a andar. Não achou para onde. |
| 3 | Potro Confuso | 1 | 2/1. Ao morrer: inverta uma criatura inimiga aleatória. | Relincha com sotaque. |
| 3 | Cambalhota (magia) | 1 | Inverta uma criatura aliada. Compre 1 carta. | Caiu de pé. Nas mãos. |
| 3 | Morcego em Pé | 2 | 2/2. Esquivo. | A família não fala dele. |
| 3 | Tartaruga de Barriga pra Cima | 2 | 1/6. | Está ótima. Não ajude. |
| 3 | Vestiu do Avesso (maldição) | 2 | Quando a criatura ataca, ela sofre 2 de dano. | O espinho era do lado de fora. |
| 3 | Cavalo Montado em Gente | 3 | 4/2. Investida. | Pediu para trocar só um pouquinho. |
| 3 | Ferradura na Testa (magia) | 3 | 3 de dano a uma criatura, ou 6 se ela tiver mais ataque que vida. | Dá sorte. Para quem joga. |
| 3 | Ler de Trás pra Frente (magia) | 3 | Compre 2 cartas. | Já sabe o fim. Agora quer saber o começo. |
| 3 | Lobisomem de Dia | 4 | 3/5. Ao morrer: invoque o Valdir 2/2. | Na lua cheia, vira o Valdir. |
| 3 | Espelho Torto | 4 | 3/4. Ao entrar: inverta todas as criaturas inimigas. | Ele se acha lindo. O espelho também. |
| 3 | Mundo do Avesso (campo) | 4 | Por 3 turnos: no início do turno dele, inverta uma criatura inimiga aleatória. | O teto está precisando de uma varrida. |
| 3 | Centauro Normal | 5 | 5/6. Atropelar. | Jura que o estranho é o outro. |
| 1 | Cavalo de Duas Frentes | 7 | 6/8. Ao entrar: inverta todas as criaturas inimigas e cause 2 de dano a cada uma. | Discutem o caminho. Vão os dois. |

## Feito: rodada 8, com dois inimigos (26/12)

- **Lince** (30 de vida): Achou um Item! e Quebra Tudo em Volta. Primeiro chefe que ataca com arma. Nunca fala.
- **Cobra no Barril** (30): É Só um Barril e Bote.
- Baralhos de 38 cartas. Pacotes voltaram a 3 cartas em todas as rodadas.
- A Espada na Pedra do Lince virou Espada Lendária, porque o Caçador já tem uma carta especial com esse nome.
- Se o Lince já estiver armado, o baú da Espada dá +2 de durabilidade à arma dele.
- **Ajustes do dono no mesmo dia, porque estavam fáceis (89% e 96%):** o baú começa pela Espada e depois sorteia; o barril do esconderijo é a própria Cobra, sem ocupar vaga; Bote causa 4 (era 3); Carroça 3/5 (era 2/5); Guarda Distraído custa 1 (era 2) e só se distrai quando um barril quebra; Barril de Reserva custa 1 (era 2).
- Simulador, 150 lutas por classe (Caçador, Shinobi, Hacker): Lince 87/73/85%, Cobra 97/92/85% com barril de 3 de vida e 96/83/80% com 6, que é o valor atual, a pedido do dono. A meta é 80%. Testado e **não aplicado**: dois guardas no alarme, 94/78/69%.

## Feito: rodada 7 e compra de cartas (24/12)

- **Paladino Vaidoso** (24 de vida): Brilho Próprio e Olhem pra Mim!. A segunda não vale no primeiro turno do jogador.
- **Feiticeira Indecisa** (20): Qual Era Mesmo? e Na Dúvida, as Duas. Começa no segundo turno dela.
- **Arqueira Míope** (20): Atira Primeiro e Acertei?. Começa no segundo turno dela.
- Baralhos inimigos: 30 cartas na rodada 6 e 34 na 7. Cada inimigo dessas rodadas tem cartas de compra.
- Nove cartas de compra para o jogador: quatro do Hacker, três do Caçador e duas do Shinobi.
- Compêndio no menu. As cartas inimigas só aparecem com DEBUG ligado.
- Simulador, 100 lutas por classe (Caçador, Shinobi, Hacker): Paladino 72/60/84%, Feiticeira 66/82/87%, Arqueira 63/70/85%.
