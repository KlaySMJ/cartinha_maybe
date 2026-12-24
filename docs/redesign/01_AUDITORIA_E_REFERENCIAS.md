# Guild for Hire: auditoria e referências

## Fontes examinadas

| Fonte | Onde | O que contém |
|---|---|---|
| Repositório `cartinha_maybe` | Branch `prototipo-jogavel` (a `main` só tem um README) | Código, dados, regras, testes |
| `docs/regras.md` | No repositório | Regras v0.1, classes, inimigos, run completa |
| `src/data`, `src/engine` | No repositório | Cartas, classes, passivas, inimigos, motor de luta e de run |
| "Guild for Hire: bíblia do jogo" | Seus documentos no Claude | Premissa, tom e a direção de arte realista, agora descartada |

Nenhum arquivo original foi alterado. A pasta foi lida em modo somente leitura.

**Separação de método.** Dos dados saíram nomes, regras, textos e conceitos. Os desenhos em SVG e as folhas de estilo do protótipo não foram abertos: deles só conferi nomes e tamanhos. O código das telas foi lido para mapear as etapas do jogo, e por isso o layout antigo não é um terreno totalmente desconhecido. Ele não foi usado como ponto de partida.

## O que existe

| Conteúdo | Implementado | Só planejado |
|---|---|---|
| Classes | 3: Caçador, Shinobi, Hacker | |
| Cartas | 115: 68 criaturas, 25 magias comuns, 9 magias de campo, 8 equipamentos, 5 armas | Cerca de 90 de classe no total e 24 especiais |
| Fichas, já incluídas nas 115 | 8 | |
| Inimigos | 9, em 3 rodadas | Pelo menos 21 mais, com miniboss e boss |
| Passivas | 21: 3 inatas, 12 de classe, 3 gerais, 3 de inimigos | |
| Poderes heroicos | 3 | |
| Rodadas | 3 | 10 |
| Recompensas | Pacote de cartas, passiva, remoção de carta | Carta especial, loja |
| Narrativa | Premissa, títulos de missão, frases das cartas | História, regiões, final |
| Telas | Título, classe, missão, troca inicial, luta, pacotes, passivas, resumo | Loja, carta especial, mapa da run |

## Diferenças entre os documentos e o código

1. **Clone de Amostra** no código, "Clone" nas regras. Mantive o nome do código.
2. **Gotinha** no código, "ficha 1/1" nas regras. Mantive o código.
3. **Raridade não existe** no projeto. As molduras não têm indicador de raridade, só espaço reservado para as especiais.
4. **Armadura não existe** nas regras. O lugar pedido no HUD mostra só a Fumaça. A redução de dano aparece no selo do Firewall e no objeto da passiva Antivírus Vencido.
5. O gênero do Hacker varia: "um gênio" nas regras, "arquimaga" na bíblia antiga. O novo design é neutro.
6. A bíblia antiga propõe trocar títulos de missão e frases. Os títulos foram aprovados. As frases que já estavam no código continuam valendo.

## Planejado e ainda sem conteúdo

- 24 cartas especiais (8 por classe), sem nome nem efeito definidos.
- Cartas das rodadas seguintes. O documento de regras estima cerca de 90 cartas de classe e 10 neutras; hoje existem 77 cartas do lado do jogador, contando 3 neutras e 6 fichas.
- Rodadas 4 e 6 a 9, com pelo menos 3 inimigos cada.
- Baralho e passiva do miniboss (Heroína da Lenda) e do boss (Dragão Credor). História, retratos e cenários já têm prompt.
- Loja após o miniboss. É a única tela planejada com função definida, por isso já tem prompt (`tela_loja.png`).
- Desbloqueios entre runs.

Esses itens não têm prompt de imagem, com exceção da loja, do miniboss e do boss, porque desenhar agora seria inventar conteúdo que você ainda não aprovou.

## Pesquisa de referências

Marcação: **[F]** tem fonte consultada nesta pesquisa. **[L]** é leitura de design nossa, sem fonte. Nenhuma imagem, código ou interface foi copiada.

| Jogo | Princípio observado | Solução própria em Guild for Hire |
|---|---|---|
| **Cult of the Lamb** | [F] O contraste entre visual ensolarado e tema sombrio foi decidido cedo, e a fofura deixa o tema pesado mais leve ([Inverse](https://inverse.com/gaming/cult-of-the-lamb-concept-art-interview-massive-monster/amp)). | O contraste aqui é entre desenho exuberante e burocracia seca. Sem tema religioso. |
| | [F] A equipe trocou símbolos religiosos prontos por uma simbologia inventada (Inverse). | Simbologia própria: vias, lacres, crachás, notificações. |
| | [F] Sprites 2D formam estruturas que parecem 3D, com câmera quase fixa e iluminação sob medida ([Unity](https://unity.com/en/blog/games/recipe-behind-smash-hit-cult-of-the-lamb)). | Personagens 2D em pé sobre cenário a 35 graus, com sombra de contato e parallax. |
| | [L] Silhuetas simples, contorno orgânico, poucas linhas internas. | Formas básicas de tronco e regra de silhueta a 100 px. |
| **Legends of Runeterra** | [F] A interface foi pensada como objeto físico, em vez de plana ([Riot](https://riotgames.com/en/news/complementary-visual-design-in-spirit-blossom)). | Cada indicador é um objeto de repartição: tinteiro, sineta, gaveta, espeto de papel. |
| | [F] Prévia do resultado, histórico por turno e contagem do deck ao passar o mouse ([Inven Global](https://www.invenglobal.com/legendsofruneterra/articles/10266/the-legends-of-runeterra-board-explained)). | Livro-caixa com as últimas ações; contagem na gaveta. |
| | [L] Mão em leque que se reorganiza e carta que cresce acima da mão. | Leque com regras numéricas (documento 03). |
| **Hearthstone** | [F] A interface evoluiu de pergaminho plano para algo físico; elementos quicam e giram; complexidade foi cortada em favor da clareza ([resumo da palestra na GDC](https://www.mmo-champion.com/content/4753-Mar-4-Hotfixes-Level-100-Neutral-Pandaren-Hearthstone-at-GDC-Blue-Tweets-NerfNow?p=32597643)). | Peso e quique em toda peça; cenário reage ao clique; só três colunas por lado. |
| | [L] Ataque com recuo, impacto e volta; morte que quebra o objeto. | O ataque recua antes de avançar; a morte quebra um lacre de cera. |
| **Wildfrost** | [F] A crítica aponta o acabamento de animação cara como a maior vantagem do jogo, presente até nos avisos de tutorial ([PC Invasion](https://www.pcinvasion.com/?p=361501)). | O mesmo traço vale para ícone, botão e chefe. |
| **Slay the Spire** | [F] Ícones de intenção substituíram um sistema de "próximo turno" que falhava com vários inimigos ([Wikipedia](https://wikipedia.com/wiki/Slay_the_Spire)). | Estado por ícone junto da criatura, nunca em lista de texto. |
| **Monster Train** | [L] Posição no espaço explica a sinergia. | Colunas fixas e degraus; aura visível entre a criatura "Em campo" e a arma. |
| **Marvel Snap** | [F] Arte, efeito 3D e animação se juntam para dar vida à carta ([Marvel](https://www.marvel.com/articles/games/inside-the-art-of-marvel-snap)). | Na invocação, o personagem sai da janela da carta e a carta vira papel. |
| **Inscryption** | [F] A luta acontece num lugar concreto, à mesa, com objetos que afetam o jogo ([Edge](https://www.pressreader.com/australia/edge/20201231/283944590262789)). | Cada missão acontece no lugar dela, com objetos que reagem. |
| **Gwent** | [F] As cartas mostram personagens fazendo algo, com parallax ([PC Gamer](https://www.pcgamer.com/it-all-started-with-a-gif-of-a-cat-how-gwent-went-from-minigame-to-gorgeous-standalone-ccg)). | Toda ilustração é uma ação, nunca uma pose neutra. |
| **Griftlands** | [F] A crítica põe a história acima de tudo e destaca como os defeitos dos protagonistas os tornam interessantes ([Edge](https://www.pressreader.com/australia/edge/20210715/281535113985597)). | Cada classe tem defeito, dívida e motivo para ficar. |

## Limites desta pesquisa

As fontes são artigos e entrevistas, não os jogos em execução nem os livros de arte. Abri por inteiro as de Cult of the Lamb, Inven Global e a palestra de Hearthstone; as outras foram lidas em trechos de busca. As linhas marcadas com [L] devem ser tratadas como opinião de design.
